/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BagDrawer } from './components/BagDrawer';
import { DishDetailModal } from './components/DishDetailModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InfoModal } from './components/InfoModal';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { PillarsSection } from './components/PillarsSection';
import { ReviewModal } from './components/ReviewModal';
import { TestimonialsSection } from './components/TestimonialsSection';
import { MENU_ITEMS, REVIEWS } from './data/menuData';
import type {
  AddonOption,
  CartItem,
  ConfirmedOrder,
  DonenessOption,
  InfoModalType,
  MenuCategory,
  MenuItem,
  ReviewItem,
} from './types/order';

const STORAGE_KEY = 'brasa_pura_bag_v1';
const FAVORITES_KEY = 'brasa_pura_favorites_v1';
const REVIEWS_KEY = 'brasa_pura_reviews_v1';
const ACTIVE_ORDER_KEY = 'brasa_pura_active_order_v1';

function createInitialBag(): CartItem[] {
  const smash = MENU_ITEMS.find((i) => i.id === 'duplo-smash-trufado');
  const fries = MENU_ITEMS.find((i) => i.id === 'batata-rustica-alecrim');

  const initial: CartItem[] = [];
  if (smash) {
    initial.push({
      cartKey: `${smash.id}__Ao ponto da casa__`,
      itemId: smash.id,
      name: smash.name,
      unitPrice: smash.price,
      quantity: 1,
      image: smash.image,
      doneness: 'Ao ponto da casa',
      addons: [],
    });
  }
  if (fries) {
    initial.push({
      cartKey: `${fries.id}____`,
      itemId: fries.id,
      name: fries.name,
      unitPrice: fries.price,
      quantity: 1,
      image: fries.image,
      addons: [],
      notes: 'Maionese verde extra inclusa',
    });
  }
  return initial;
}

export default function App() {
  const [bagItems, setBagItems] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore
    }
    return createInitialBag();
  });

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(FAVORITES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as string[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore
    }
    return ['duplo-smash-trufado'];
  });

  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(REVIEWS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ReviewItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore
    }
    return REVIEWS;
  });

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [activeOrderForTracker, setActiveOrderForTracker] =
    useState<ConfirmedOrder | null>(() => {
      try {
        const raw = window.localStorage.getItem(ACTIVE_ORDER_KEY);
        if (raw) {
          return JSON.parse(raw) as ConfirmedOrder;
        }
      } catch {
        // Ignore
      }
      return null;
    });
  const [isTrackerModalOpen, setIsTrackerModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore
    }
  }, [reviews]);

  useEffect(() => {
    try {
      if (activeOrderForTracker) {
        window.localStorage.setItem(
          ACTIVE_ORDER_KEY,
          JSON.stringify(activeOrderForTracker)
        );
      } else {
        window.localStorage.removeItem(ACTIVE_ORDER_KEY);
      }
    } catch {
      // Ignore
    }
  }, [activeOrderForTracker]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  function addItemToBag({
    item,
    quantity,
    doneness,
    addons,
    notes,
  }: {
    item: MenuItem;
    quantity: number;
    doneness?: DonenessOption;
    addons: AddonOption[];
    notes: string;
  }) {
    const addonKey = addons
      .map((a) => a.id)
      .sort()
      .join(',');
    const cartKey = `${item.id}__${doneness ?? ''}__${addonKey}__${notes}`;

    setBagItems((prev) => {
      const existing = prev.find((entry) => entry.cartKey === cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [
        ...prev,
        {
          cartKey,
          itemId: item.id,
          name: item.name,
          unitPrice: item.price,
          quantity,
          image: item.image,
          doneness,
          addons,
          notes: notes || undefined,
        },
      ];
    });

    setIsBagOpen(true);
  }

  function handleQuickAdd(item: MenuItem) {
    addItemToBag({
      item,
      quantity: 1,
      doneness: item.customizableDoneness ? 'Ao ponto da casa' : undefined,
      addons: [],
      notes: '',
    });
  }

  function handleUpdateQuantity(cartKey: string, delta: number) {
    setBagItems((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }

  function handleRemoveItem(cartKey: string) {
    setBagItems((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  }

  function handleClearBag() {
    setBagItems([]);
    setAppliedCoupon(null);
  }

  function handleApplyCoupon(code: string): boolean {
    if (code.trim().toUpperCase() === 'BRASA10') {
      setAppliedCoupon('BRASA10');
      return true;
    }
    return false;
  }

  function handleApplyVipCoupon() {
    setAppliedCoupon('BRASA10');
    setIsBagOpen(true);
  }

  function handleToggleFavorite(itemId: string) {
    setFavoriteIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  }

  function handleAddReview(newReview: ReviewItem) {
    setReviews((prev) => [newReview, ...prev]);
  }

  return (
    <div className="min-h-screen bg-brand-obsidian text-zinc-100 flex flex-col">
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
        hasActiveOrder={Boolean(activeOrderForTracker)}
        onOpenTracker={() => setIsTrackerModalOpen(true)}
      />

      <main className="flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <HeroSection
            menuItems={MENU_ITEMS}
            onQuickAdd={handleQuickAdd}
            onSelectDish={setSelectedDish}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <PillarsSection />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <MenuSection
            items={MENU_ITEMS}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onQuickAdd={handleQuickAdd}
            onSelectDish={setSelectedDish}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <TestimonialsSection
            reviews={reviews}
            onOpenReviewModal={() => setIsReviewModalOpen(true)}
          />
        </motion.div>
      </main>

      <Footer
        onApplyVipCoupon={handleApplyVipCoupon}
        onOpenInfoModal={setInfoModal}
      />

      <DishDetailModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
        onConfirmAdd={addItemToBag}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => setAppliedCoupon(null)}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
        onOrderConfirmed={(order) => {
          setActiveOrderForTracker(order);
          setIsTrackerModalOpen(true);
        }}
      />

      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSubmitReview={handleAddReview}
      />

      <OrderTrackerModal
        order={isTrackerModalOpen ? activeOrderForTracker : null}
        onClose={() => setIsTrackerModalOpen(false)}
      />
    </div>
  );
}
