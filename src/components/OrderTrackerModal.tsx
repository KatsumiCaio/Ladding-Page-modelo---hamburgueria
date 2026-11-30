import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChefHat, Clock, PackageCheck, Truck, X } from 'lucide-react';
import type { ConfirmedOrder } from '../types/order';

interface OrderTrackerModalProps {
  order: ConfirmedOrder | null;
  onClose: () => void;
}

export function OrderTrackerModal({ order, onClose }: OrderTrackerModalProps) {
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    if (!order) return;
    // Simulate step progress over time for demo
    const timer1 = window.setTimeout(() => setActiveStep(2), 3000);
    const timer2 = window.setTimeout(() => setActiveStep(3), 7000);
    const timer3 = window.setTimeout(() => setActiveStep(4), 12000);

    return () => {
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
      window.clearTimeout(timer3);
    };
  }, [order]);

  if (!order) return null;

  const steps = [
    { id: 1, label: 'Pedido Recebido', desc: 'Confirmado na cozinha', icon: CheckCircle2 },
    { id: 2, label: 'Na Chapa / Pit Smoker', desc: 'Grelhando com carinho', icon: ChefHat },
    { id: 3, label: 'Embalando', desc: 'Conferência e fechamento', icon: PackageCheck },
    { id: 4, label: order.deliveryMode === 'delivery' ? 'Saiu para Entrega' : 'Pronto para Retirada', desc: order.deliveryMode === 'delivery' ? 'Motoboy a caminho' : 'Aguardando no balcão', icon: Truck },
  ];

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 badge-blur"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tracker-modal-title"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="w-full max-w-lg rounded-2xl bg-zinc-950 border border-zinc-800 p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-amber">
                Rastreamento ao Vivo
              </span>
              <h3 id="tracker-modal-title" className="text-lg font-bold text-white">
                Pedido #{order.orderNumber}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar rastreador"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between text-xs text-zinc-400 bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-800">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-brand-amber" />
                Previsão: <strong className="text-white">{order.estimatedTime}</strong>
              </span>
              <span className="text-emerald-400 font-semibold">Ao vivo</span>
            </div>

            <div className="space-y-6 relative pl-4 before:absolute before:left-7 before:top-3 before:bottom-3 before:w-0.5 before:bg-zinc-800">
              {steps.map((step) => {
                const isCompleted = activeStep > step.id;
                const isCurrent = activeStep === step.id;
                const Icon = step.icon;

                return (
                  <div key={step.id} className="relative flex items-start gap-4">
                    <div
                      className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        isCompleted
                          ? 'bg-emerald-500 text-black'
                          : isCurrent
                          ? 'bg-brand-amber text-black animate-pulse'
                          : 'bg-zinc-800 text-zinc-500'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          isCurrent || isCompleted ? 'text-white' : 'text-zinc-500'
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="text-xs text-zinc-400 mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Fechar Acompanhamento
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
