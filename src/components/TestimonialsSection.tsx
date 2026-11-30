import { motion } from 'framer-motion';
import { MessageSquarePlus, Star } from 'lucide-react';
import type { ReviewItem } from '../types/order';

interface TestimonialsSectionProps {
  reviews: ReviewItem[];
  onOpenReviewModal: () => void;
}

export function TestimonialsSection({
  reviews,
  onOpenReviewModal,
}: TestimonialsSectionProps) {
  return (
    <section
      id="avaliacoes"
      className="py-20 bg-brand-charcoal border-t border-zinc-800 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Founder Quote & Manifesto */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 p-8 lg:p-12 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-black border border-zinc-800"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase text-brand-amber tracking-widest mb-3">
              Manifesto do Pitmaster
            </p>
            <blockquote className="text-xl lg:text-2xl font-semibold text-zinc-100 italic leading-snug">
              &ldquo;Um hambúrguer de verdade não precisa de truques ou aditivos
              químicos. Ele precisa de calor violento, ponto correto, gordura de
              qualidade e fumaça de madeira nobre. Quando o cliente morde, ele
              entende a diferença.&rdquo;
            </blockquote>
            <div className="mt-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-amber/15 border border-brand-amber/40 flex items-center justify-center font-extrabold text-brand-amber text-base">
                RS
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Chef Rodrigo Sampaio
                </p>
                <p className="text-xs text-zinc-400">
                  Fundador &amp; Mestre Churrasqueiro da Brasa Pura
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Verified Reviews Header & Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h2 className="text-2xl font-bold text-white">
              Voz de quem já provou
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Classificação média 4.9 baseada em mais de {1420 + reviews.length} avaliações no
              Google
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenReviewModal}
              className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer shadow-md"
            >
              <MessageSquarePlus className="w-4 h-4 text-brand-amber" />
              Deixar Avaliação
            </button>

            <div className="hidden md:flex items-center gap-2 text-brand-amber">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-bold text-white tabular-nums">
                4.9 / 5.0
              </span>
            </div>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
              className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-brand-amber mb-3"
                  aria-label={`${review.rating} de 5 estrelas`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-5">
                  {review.quote}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-zinc-800/70">
                <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-200 shrink-0">
                  {review.initials}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">
                    {review.author}
                  </p>
                  <p className="text-[11px] text-zinc-400">{review.source}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
