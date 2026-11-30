import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import type { InfoModalType } from '../types/order';

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

export function InfoModal({ type, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!type) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  return (
    <AnimatePresence>
      {type && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 badge-blur"
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl bg-zinc-950 border border-zinc-800 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <h3 id="info-modal-title" className="text-lg font-bold text-white">
                {type === 'privacy' && 'Política de Privacidade'}
                {type === 'terms' && 'Termos de Atendimento & Entrega'}
                {type === 'nutrition' && 'Alérgicos & Tabela Nutricional'}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 text-xs sm:text-sm text-zinc-300 leading-relaxed space-y-3">
              {type === 'privacy' && (
                <>
                  <p>
                    A Brasa Pura utiliza seus dados de contato e endereço
                    exclusivamente para preparar e entregar seus pedidos com
                    segurança.
                  </p>
                  <p>
                    Não compartilhamos informações pessoais com terceiros fora da
                    operação direta de logística e pagamento solicitada por você.
                  </p>
                </>
              )}

              {type === 'terms' && (
                <>
                  <p>
                    Nossos pedidos são preparados na hora após a confirmação. O
                    tempo médio de entrega na região de Pinheiros e bairros vizinhos
                    é de 28 a 35 minutos.
                  </p>
                  <p>
                    Para alterações ou cancelamentos após o envio para a chapa, entre
                    em contato imediatamente pelo telefone (11) 99404-0599.
                  </p>
                </>
              )}

              {type === 'nutrition' && (
                <div className="space-y-3">
                  <p className="text-zinc-400 text-xs">
                    Todos os hambúrgueres são manipulados em cozinha que utiliza
                    trigo, leite, ovos e mostarda.
                  </p>
                  <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-xl overflow-hidden">
                    {MENU_ITEMS.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 bg-zinc-900/50 flex items-center justify-between gap-4 text-xs"
                      >
                        <div>
                          <p className="font-bold text-white">{item.name}</p>
                          <p className="text-zinc-400 mt-0.5">
                            Alérgicos: {item.allergens.join(', ')}
                          </p>
                        </div>
                        <span className="font-bold text-brand-amber tabular-nums shrink-0">
                          {item.calories}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
