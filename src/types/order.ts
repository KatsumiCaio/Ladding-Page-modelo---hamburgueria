export type MenuCategory = 'all' | 'smash' | 'defumados' | 'acompanhamentos' | 'bebidas' | 'favorites';

export type DonenessOption = 'Ao ponto da casa' | 'Mal passado' | 'Bem passado';

export interface AddonOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  heroTitle: string;
  shortDesc: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, 'all' | 'favorites'>;
  categoryLabel: string;
  weightLabel: string;
  tag?: string;
  tagVariant?: 'amber' | 'crimson' | 'olive';
  image: string;
  customizableDoneness?: boolean;
  allergens: string[];
  calories: string;
}

export interface CartItem {
  cartKey: string;
  itemId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  image: string;
  doneness?: DonenessOption;
  addons: AddonOption[];
  notes?: string;
}

export interface PillarItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  icon: 'beef' | 'flame' | 'wheat' | 'smoke';
}

export interface ReviewItem {
  id: string;
  initials: string;
  author: string;
  source: string;
  quote: string;
  rating: number;
}

export type DeliveryMode = 'delivery' | 'pickup';
export type PaymentMethod = 'pix' | 'card' | 'cash';

export interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryMode: DeliveryMode;
  address?: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  estimatedTime: string;
  createdAt: string;
}

export type InfoModalType = 'privacy' | 'terms' | 'nutrition' | null;
