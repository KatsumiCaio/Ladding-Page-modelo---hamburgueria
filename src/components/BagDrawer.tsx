import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ChefHat,
  Loader2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { formatBRL } from '../data/menuData';
import type {
  CartItem,
  ConfirmedOrder,
  DeliveryMode,
  PaymentMethod,
} from '../types/order';
import { MenuImage } from './MenuImage';

interface BagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  appliedCoupon: string | null;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearBag: () => void;
  onOrderConfirmed: (order: ConfirmedOrder) => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

export function BagDrawer({
  isOpen,
  items,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onOrderConfirmed,
}: BagDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('delivery');
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length > 0 && step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
  }, [items.length, step]);

  const subtotal = items.reduce((sum, item) => {
    const addonsSum = item.addons.reduce((a, addon) => a + addon.price, 0);
    return sum + (item.unitPrice + addonsSum) * item.quantity;
  }, 0);

  const discount = appliedCoupon === 'BRASA10' ? subtotal * 0.1 : 0;
  const deliveryFee = 0;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  function handleCouponSubmit(e: React.FormEvent) {
    e.preventDefault();
    const normalized = couponInput.trim().toUpperCase();
    if (!normalized) return;
    const valid = onApplyCoupon(normalized);
    if (valid) {
      setCouponFeedback('Cupom BRASA10 aplicado (10% OFF).');
      setCouponInput('');
    } else {
      setCouponFeedback('Cupom inválido. Tente BRASA10.');
    }
  }

  function handleConfirmOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Informe seu nome e telefone para contato.');
      return;
    }
    if (deliveryMode === 'delivery' && !address.trim()) {
      setFormError('Informe o endereço completo para entrega.');
      return;
    }
    setFormError(null);
    setIsSubmitting(true);

    window.setTimeout(() => {
      const orderNum = `BP-${Math.floor(1000 + Math.random() * 9000)}`;
      const newOrder: ConfirmedOrder = {
        orderNumber: orderNum,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        deliveryMode,
        address: deliveryMode === 'delivery' ? address.trim() : undefined,
        paymentMethod,
        items: [...items],
        subtotal,
        discount,
        deliveryFee,
        total,
        estimatedTime: deliveryMode === 'delivery' ? '28–35 min' : '15–20 min',
        createdAt: new Date().toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setConfirmedOrder(newOrder);
      onClearBag();
      setIsSubmitting(false);
      setStep('confirmed');
      onOrderConfirmed(newOrder);
    }, 600);
  }

  function handleResetToMenu() {
    setStep('cart');
    setConfirmedOrder(null);
    onClose();
  }

  function getWhatsAppHref(order: ConfirmedOrder) {
    const itemLines = order.items
      .map((i) => `• ${i.quantity}x ${i.name}`)
      .join('\n');
    const msg = encodeURIComponent(
      `Olá Brasa Pura! Acabei de confirmar o pedido #${order.orderNumber}:\n${itemLines}\nTotal: ${formatBRL(
        order.total
      )}\nCliente: ${order.customerName}`
    );
    return `https://wa.me/5511994040599?text=${msg}`;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/75 badge-blur"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Sacola de Pedidos Brasa Pura"
            className="relative z-10 w-full sm:w-[420px] bg-zinc-950 border-l border-zinc-800 h-full shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    aria-label="Voltar para a sacola"
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <ShoppingBag className="w-5 h-5 text-brand-amber" />
                <h2 className="font-bold text-white text-base">
                  {step === 'cart' && 'Sua Sacola Brasa Pura'}
                  {step === 'checkout' && 'Finalizar Pedido'}
                  {step === 'confirmed' && 'Pedido Confirmado'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar Sacola"
                className="text-zinc-400 hover:text-white p-1.5 rounded-lg hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step 1: Cart Items */}
            {step === 'cart' && (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 mb-4">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                      <p className="text-sm font-bold text-white">
                        Sua sacola está vazia
                      </p>
                      <p className="text-xs text-zinc-400 mt-1 max-w-[240px]">
                        Escolha um smash burger ou defumado no cardápio para acender
                        a chapa.
                      </p>
                      <a
                        href="#cardapio"
                        onClick={onClose}
                        className="mt-5 px-5 py-2.5 rounded-xl bg-brand-amber text-black text-xs font-extrabold uppercase tracking-wider cursor-pointer shadow-lg shadow-brand-amber/20"
                      >
                        Ver Cardápio
                      </a>
                    </div>
                  ) : (
                    <>
                      {/* Delivery vs Pickup Toggle */}
                      <div className="grid grid-cols-2 gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-xl">
                        <button
                          type="button"
                          onClick={() => setDeliveryMode('delivery')}
                          className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                            deliveryMode === 'delivery'
                              ? 'bg-zinc-800 text-white shadow-sm'
                              : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5 text-brand-amber" />
                          Entrega
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeliveryMode('pickup')}
                          className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                            deliveryMode === 'pickup'
                              ? 'bg-zinc-800 text-white shadow-sm'
                              : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          <Store className="w-3.5 h-3.5 text-brand-amber" />
                          Retirada
                        </button>
                      </div>

                      {/* Items List */}
                      <div className="space-y-3">
                        <AnimatePresence>
                          {items.map((item) => {
                            const addonsSum = item.addons.reduce(
                              (s, a) => s + a.price,
                              0
                            );
                            const lineTotal =
                              (item.unitPrice + addonsSum) * item.quantity;

                            return (
                              <motion.div
                                key={item.cartKey}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-start gap-3 overflow-hidden"
                              >
                                <div className="w-14 h-14 rounded-lg overflow-hidden bg-black shrink-0">
                                  <MenuImage
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2">
                                    <h3 className="text-xs font-bold text-white leading-snug">
                                      {item.name}
                                    </h3>
                                    <button
                                      type="button"
                                      onClick={() => onRemoveItem(item.cartKey)}
                                      aria-label={`Remover ${item.name}`}
                                      className="text-zinc-500 hover:text-red-400 p-0.5 transition-colors shrink-0 cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>

                                  {item.doneness && (
                                    <p className="text-[11px] text-zinc-400 mt-0.5">
                                      Ponto: {item.doneness}
                                    </p>
                                  )}
                                  {item.addons.length > 0 && (
                                    <p className="text-[11px] text-zinc-400 mt-0.5">
                                      + {item.addons.map((a) => a.name).join(', ')}
                                    </p>
                                  )}
                                  {item.notes && (
                                    <p className="text-[11px] text-zinc-500 italic mt-0.5 truncate">
                                      Obs: {item.notes}
                                    </p>
                                  )}

                                  <div className="mt-2.5 flex items-center justify-between">
                                    <span className="text-xs font-extrabold text-brand-amber tabular-nums">
                                      {formatBRL(lineTotal)}
                                    </span>

                                    <div className="flex items-center gap-1.5 bg-zinc-950 border border-zinc-800 rounded-lg p-0.5">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onUpdateQuantity(item.cartKey, -1)
                                        }
                                        aria-label="Diminuir quantidade"
                                        className="w-6 h-6 rounded flex items-center justify-center text-zinc-300 hover:text-white hover:bg-zinc-800 cursor-pointer"
                                      >
                                        <Minus className="w-3 h-3" />
                                      </button>
                                      <span className="w-5 text-center text-xs font-bold text-white tabular-nums">
                                        {item.quantity}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onUpdateQuantity(item.cartKey, 1)
                                        }
                                        aria-label="Aumentar quantidade"
                                        className="w-6 h-6 rounded flex items-center justify-center text-zinc-300 hover:text-white hover:bg-zinc-800 cursor-pointer"
                                      >
                                        <Plus className="w-3 h-3" />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </AnimatePresence>
                      </div>

                      {/* Coupon Input */}
                      <div className="pt-2">
                        {appliedCoupon ? (
                          <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs">
                            <span className="flex items-center gap-2 text-emerald-300 font-semibold">
                              <Tag className="w-3.5 h-3.5" />
                              Cupom {appliedCoupon} ativo (10% OFF)
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                onRemoveCoupon();
                                setCouponFeedback(null);
                              }}
                              className="text-zinc-400 hover:text-white text-[11px] underline cursor-pointer"
                            >
                              Remover
                            </button>
                          </div>
                        ) : (
                          <form
                            onSubmit={handleCouponSubmit}
                            className="flex items-center gap-2"
                          >
                            <input
                              type="text"
                              value={couponInput}
                              onChange={(e) => setCouponInput(e.target.value)}
                              placeholder="Cupom (ex: BRASA10)"
                              className="flex-1 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-amber uppercase"
                            />
                            <button
                              type="submit"
                              className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 transition-colors shrink-0 cursor-pointer"
                            >
                              Aplicar
                            </button>
                          </form>
                        )}
                        {couponFeedback && !appliedCoupon && (
                          <p className="text-[11px] text-amber-400 mt-1.5">
                            {couponFeedback}
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {items.length > 0 && (
                  <div className="p-5 border-t border-zinc-800 bg-zinc-900/60">
                    <div className="space-y-2 mb-4 text-xs">
                      <div className="flex justify-between text-zinc-400">
                        <span>Subtotal dos itens</span>
                        <span className="text-zinc-200 tabular-nums">
                          {formatBRL(subtotal)}
                        </span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-emerald-400">
                          <span>Desconto (BRASA10)</span>
                          <span className="tabular-nums">
                            - {formatBRL(discount)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between text-zinc-400">
                        <span>
                          {deliveryMode === 'delivery'
                            ? 'Taxa de Entrega (Região Central)'
                            : 'Retirada no Balcão (Pinheiros)'}
                        </span>
                        <span className="text-emerald-400 font-semibold">
                          Grátis
                        </span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-white pt-2.5 border-t border-zinc-800">
                        <span>Total Estimado</span>
                        <span className="text-brand-amber text-base tabular-nums">
                          {formatBRL(total)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep('checkout')}
                      className="w-full py-3.5 rounded-xl bg-brand-amber hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-brand-amber/20 cursor-pointer"
                    >
                      Continuar para Finalização
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Step 2: Checkout Details */}
            {step === 'checkout' && (
              <form
                onSubmit={handleConfirmOrder}
                className="flex-1 flex flex-col justify-between overflow-y-auto"
              >
                <div className="p-5 space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold text-zinc-300 mb-1.5"
                    >
                      Nome completo
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Seu nome"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-amber"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-semibold text-zinc-300 mb-1.5"
                    >
                      WhatsApp / Telefone
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="(11) 99999-9999"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-amber"
                    />
                  </div>

                  {deliveryMode === 'delivery' ? (
                    <div>
                      <label
                        htmlFor="checkout-address"
                        className="block text-xs font-semibold text-zinc-300 mb-1.5"
                      >
                        Endereço de entrega
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Rua, número, complemento e bairro"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-amber"
                      />
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-300">
                      <p className="font-bold text-white mb-1">
                        Retirada na Cozinha Brasa Pura
                      </p>
                      <p className="text-zinc-400">
                        Rua dos Pinheiros, 1420 — Pinheiros, São Paulo - SP. Previsão
                        de preparo: 15–20 min.
                      </p>
                    </div>
                  )}

                  <div>
                    <span className="block text-xs font-semibold text-zinc-300 mb-2">
                      Forma de pagamento na entrega/retirada
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'pix' as const, label: 'Pix' },
                        { id: 'card' as const, label: 'Cartão' },
                        { id: 'cash' as const, label: 'Dinheiro' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPaymentMethod(opt.id)}
                          className={`py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                            paymentMethod === opt.id
                              ? 'bg-brand-amber/15 border-brand-amber text-brand-amber'
                              : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-3 py-2"
                    >
                      {formError}
                    </p>
                  )}
                </div>

                <div className="p-5 border-t border-zinc-800 bg-zinc-900/60 space-y-3">
                  <div className="flex justify-between items-center text-sm font-bold text-white">
                    <span>Total a pagar</span>
                    <span className="text-brand-amber text-base tabular-nums">
                      {formatBRL(total)}
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-brand-amber hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-brand-amber/20 cursor-pointer disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Acendendo a chapa...</span>
                      </>
                    ) : (
                      <span>Confirmar Pedido Agora</span>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Confirmed Receipt */}
            {step === 'confirmed' && confirmedOrder && (
              <div className="flex-1 overflow-y-auto p-5 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2.5" />
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                      Pedido #{confirmedOrder.orderNumber} Confirmado
                    </p>
                    <h3 className="text-lg font-bold text-white mt-1">
                      Chapa acesa! Já estamos preparando.
                    </h3>
                    <p className="text-xs text-zinc-300 mt-1.5 tabular-nums">
                      Previsão: {confirmedOrder.estimatedTime} · Enviado às{' '}
                      {confirmedOrder.createdAt}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2.5 text-xs">
                    <div className="flex justify-between text-zinc-400">
                      <span>Cliente</span>
                      <span className="text-zinc-200 font-semibold">
                        {confirmedOrder.customerName}
                      </span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Modalidade</span>
                      <span className="text-zinc-200 font-semibold">
                        {confirmedOrder.deliveryMode === 'delivery'
                          ? 'Entrega Express'
                          : 'Retirada no Balcão'}
                      </span>
                    </div>
                    {confirmedOrder.address && (
                      <div className="flex justify-between gap-4 text-zinc-400">
                        <span className="shrink-0">Endereço</span>
                        <span className="text-zinc-200 text-right">
                          {confirmedOrder.address}
                        </span>
                      </div>
                    )}
                    <div className="pt-2.5 border-t border-zinc-800 space-y-1.5">
                      {confirmedOrder.items.map((item) => (
                        <div
                          key={item.cartKey}
                          className="flex justify-between text-zinc-300"
                        >
                          <span>
                            {item.quantity}x {item.name}
                          </span>
                          <span className="tabular-nums">
                            {formatBRL(
                              (item.unitPrice +
                                item.addons.reduce((s, a) => s + a.price, 0)) *
                                item.quantity
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-2.5 border-t border-zinc-800 flex justify-between font-bold text-sm text-white">
                      <span>Total</span>
                      <span className="text-brand-amber tabular-nums">
                        {formatBRL(confirmedOrder.total)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-5 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                    }}
                    className="w-full py-3 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-emerald-500/50 text-emerald-400 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <ChefHat className="w-4 h-4" />
                    Acompanhar Status ao Vivo
                  </button>
                  <a
                    href={getWhatsAppHref(confirmedOrder)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-100 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Acompanhar via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleResetToMenu}
                    className="w-full py-3.5 rounded-xl bg-brand-amber hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Voltar ao Cardápio
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
