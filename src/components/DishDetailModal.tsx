import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Loader2, Minus, Plus, X } from 'lucide-react';
import { ADDON_OPTIONS, formatBRL } from '../data/menuData';
import type { AddonOption, DonenessOption, MenuItem } from '../types/order';
import { MenuImage } from './MenuImage';

interface DishDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onConfirmAdd: (payload: {
    item: MenuItem;
    quantity: number;
    doneness?: DonenessOption;
    addons: AddonOption[];
    notes: string;
  }) => void;
}

const DONENESS_OPTIONS: DonenessOption[] = [
  'Ao ponto da casa',
  'Mal passado',
  'Bem passado',
];

export function DishDetailModal({
  item,
  onClose,
  onConfirmAdd,
}: DishDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [doneness, setDoneness] = useState<DonenessOption>('Ao ponto da casa');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (!item) return;
    setQuantity(1);
    setDoneness('Ao ponto da casa');
    setSelectedAddonIds([]);
    setNotes('');
    setIsAdding(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const selectedAddons = ADDON_OPTIONS.filter((addon) =>
    selectedAddonIds.includes(addon.id)
  );
  const addonsTotal = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
  const unitTotal = (item?.price ?? 0) + addonsTotal;
  const totalPrice = unitTotal * quantity;

  function toggleAddon(addonId: string) {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!item) return;
    setIsAdding(true);
    window.setTimeout(() => {
      onConfirmAdd({
        item,
        quantity,
        doneness: item.customizableDoneness ? doneness : undefined,
        addons: selectedAddons,
        notes: notes.trim(),
      });
      setIsAdding(false);
      onClose();
    }, 350);
  }

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 badge-blur"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Visual Column */}
              <div className="md:col-span-5 bg-black/70 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-zinc-800">
                <div className="aspect-square rounded-xl overflow-hidden bg-black">
                  <MenuImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-4 pt-4 border-t border-zinc-800/80 space-y-1.5 text-xs text-zinc-400">
                  <p>
                    Porção:{' '}
                    <span className="text-zinc-200 font-medium tabular-nums">
                      {item.weightLabel}
                    </span>
                  </p>
                  <p>
                    Valor energético:{' '}
                    <span className="text-zinc-200 font-medium tabular-nums">
                      {item.calories}
                    </span>
                  </p>
                  <p>
                    Alérgicos:{' '}
                    <span className="text-zinc-300">
                      {item.allergens.join(', ')}
                    </span>
                  </p>
                </div>
              </div>

              {/* Right Customization Form */}
              <form
                onSubmit={handleSubmit}
                className="md:col-span-7 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-amber">
                        {item.categoryLabel}
                      </span>
                      <h3
                        id="dish-modal-title"
                        className="text-xl font-bold text-white mt-0.5"
                      >
                        {item.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Fechar detalhes do prato"
                      className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 mt-2.5 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Doneness Selection */}
                  {item.customizableDoneness && (
                    <div className="mt-5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-200 mb-2">
                        Ponto da Carne
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {DONENESS_OPTIONS.map((option) => {
                          const active = doneness === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setDoneness(option)}
                              className={`px-2.5 py-2 rounded-xl text-[11px] font-semibold border transition-colors text-center cursor-pointer ${
                                active
                                  ? 'bg-brand-amber/15 border-brand-amber text-brand-amber'
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Addons Selection */}
                  {item.category !== 'bebidas' && (
                    <div className="mt-5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-200 mb-2">
                        Adicionais da Brasa
                      </label>
                      <div className="space-y-2">
                        {ADDON_OPTIONS.map((addon) => {
                          const checked = selectedAddonIds.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => toggleAddon(addon.id)}
                              aria-pressed={checked}
                              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-left text-xs transition-colors cursor-pointer ${
                                checked
                                  ? 'bg-zinc-900 border-brand-amber text-white'
                                  : 'bg-zinc-900/50 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                <span
                                  className={`w-4 h-4 rounded flex items-center justify-center border ${
                                    checked
                                      ? 'bg-brand-amber border-brand-amber text-black'
                                      : 'border-zinc-600'
                                  }`}
                                >
                                  {checked && (
                                    <Check className="w-3 h-3 stroke-[3]" />
                                  )}
                                </span>
                                <span>{addon.name}</span>
                              </span>
                              <span className="font-bold text-brand-amber tabular-nums">
                                + {formatBRL(addon.price)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Notes */}
                  <div className="mt-5">
                    <label
                      htmlFor="dish-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-zinc-200 mb-2"
                    >
                      Observações para a Cozinha
                    </label>
                    <input
                      id="dish-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      maxLength={120}
                      placeholder="Ex: Sem picles, molho à parte..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-amber"
                    />
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="mt-6 pt-5 border-t border-zinc-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Diminuir quantidade"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-bold text-white tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Aumentar quantidade"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isAdding}
                    className="flex-1 py-3 px-5 rounded-xl bg-brand-amber hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-between gap-2 shadow-lg shadow-brand-amber/20 cursor-pointer disabled:opacity-75"
                  >
                    {isAdding ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                        <span>Adicionando...</span>
                      </>
                    ) : (
                      <>
                        <span>Adicionar à Sacola</span>
                        <span className="tabular-nums">
                          {formatBRL(totalPrice)}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
