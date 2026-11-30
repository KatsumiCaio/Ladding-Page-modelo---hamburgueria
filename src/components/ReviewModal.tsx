import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, X } from 'lucide-react';
import type { ReviewItem } from '../types/order';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (review: ReviewItem) => void;
}

export function ReviewModal({ isOpen, onClose, onSubmitReview }: ReviewModalProps) {
  const [author, setAuthor] = useState('');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);
  const [source, setSource] = useState('Cliente Verificado');

  useEffect(() => {
    if (!isOpen) return;
    setAuthor('');
    setQuote('');
    setRating(5);
    setSource('Cliente Verificado');
  }, [isOpen]);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!author.trim() || !quote.trim()) return;

    const initials = author
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      initials,
      author: author.trim(),
      source: `${source} · Brasa Pura`,
      quote: `"${quote.trim()}"`,
      rating,
    };

    onSubmitReview(newReview);
    onClose();
  }

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 badge-blur"
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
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
            <h3 id="review-modal-title" className="text-lg font-bold text-white">
              Deixe sua Avaliação
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar modal de avaliação"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="review-author"
                className="block text-xs font-semibold text-zinc-300 mb-1.5"
              >
                Seu Nome
              </label>
              <input
                id="review-author"
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Ex: Carlos Alberto"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-amber"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Sua Nota
              </label>
              <div className="flex items-center gap-2">
                {Array.from({ length: 5 }).map((_, i) => {
                  const starVal = i + 1;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(starVal)}
                      className="p-1 text-brand-amber hover:scale-110 transition-transform cursor-pointer"
                      aria-label={`Dar nota ${starVal}`}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          starVal <= rating ? 'fill-current' : 'text-zinc-700'
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="ml-2 text-xs font-bold text-white tabular-nums">
                  {rating}.0 / 5.0
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="review-quote"
                className="block text-xs font-semibold text-zinc-300 mb-1.5"
              >
                Seu Depoimento
              </label>
              <textarea
                id="review-quote"
                required
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="O que achou do burger, da crosta e da entrega?"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-amber resize-none"
              />
            </div>

            <div className="pt-4 border-t border-zinc-800">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-brand-amber hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-brand-amber/20 cursor-pointer"
              >
                Publicar Avaliação
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
