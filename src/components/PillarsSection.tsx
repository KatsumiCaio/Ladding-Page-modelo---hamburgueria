import { motion } from 'framer-motion';
import { Beef, Flame, Thermometer, Wheat } from 'lucide-react';
import { PILLARS } from '../data/menuData';
import type { PillarItem } from '../types/order';

function PillarIcon({ icon }: { icon: PillarItem['icon'] }) {
  switch (icon) {
    case 'beef':
      return <Beef className="w-5 h-5" />;
    case 'flame':
      return <Thermometer className="w-5 h-5" />;
    case 'wheat':
      return <Wheat className="w-5 h-5" />;
    case 'smoke':
      return <Flame className="w-5 h-5" />;
  }
}

export function PillarsSection() {
  return (
    <section
      id="pilares"
      className="py-20 bg-brand-charcoal border-y border-zinc-800/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs font-bold tracking-[0.22em] text-brand-amber uppercase">
            Alquimia do Fogo
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase mt-2 mb-4 tracking-tight text-balance">
            Nossos 4 Pilares Inegociáveis
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Não acreditamos em atalhos industriais. Cada hambúrguer é o
            resultado do domínio técnico sobre a brasa, carne nobre e paciência.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
              className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800/90 hover:border-brand-amber/45 transition-colors duration-200 flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-amber/10 border border-brand-amber/30 text-brand-amber flex items-center justify-center mb-5">
                <PillarIcon icon={pillar.icon} />
              </div>
              <span className="text-[11px] font-semibold text-brand-amber uppercase tracking-wider">
                {pillar.kicker}
              </span>
              <h3 className="text-lg font-bold text-white mt-1.5 mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
