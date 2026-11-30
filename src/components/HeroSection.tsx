import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Bike, Clock, Plus, Star } from 'lucide-react';
import type { MenuItem } from '../types/order';
import { HERO_FEATURED_IDS, formatBRL } from '../data/menuData';
import { MenuImage } from './MenuImage';

interface HeroSectionProps {
  menuItems: MenuItem[];
  onQuickAdd: (item: MenuItem) => void;
  onSelectDish: (item: MenuItem) => void;
}

export function HeroSection({
  menuItems,
  onQuickAdd,
  onSelectDish,
}: HeroSectionProps) {
  const featuredItems = HERO_FEATURED_IDS.map((id) =>
    menuItems.find((item) => item.id === id)
  ).filter((item): item is MenuItem => Boolean(item));

  const [activeId, setActiveId] = useState<string>(
    featuredItems[0]?.id ?? 'duplo-smash-trufado'
  );
  const [isTransitioning, setIsTransitioning] = useState(false);

  const activeItem =
    featuredItems.find((item) => item.id === activeId) ?? featuredItems[0];

  function handleSelectFeatured(itemId: string) {
    if (itemId === activeId) return;
    setIsTransitioning(true);
    window.setTimeout(() => {
      setActiveId(itemId);
      setIsTransitioning(false);
    }, 140);
  }

  return (
    <section
      id="inicio"
      className="relative min-h-[calc(100vh-5rem)] pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden bg-brand-obsidian"
    >
      {/* Ambient Radial Ember Glow */}
      <div className="absolute inset-0 hero-glow pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column: Proposition & Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-4 text-center lg:text-left order-2 lg:order-1"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber mb-5">
              100% Carne Angus Fresca · Moída no Dia
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white uppercase leading-[1.03] tracking-tight mb-5 text-balance">
              O hambúrguer perfeito existe e é{' '}
              <span className="text-brand-amber underline decoration-brand-amber/40 decoration-4 underline-offset-4">
                forjado no fogo
              </span>
              .
            </h1>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Pão brioche de fermentação natural selado com manteiga clarificada,
              crosta ultra crocante de Maillard a 280°C e queijo fundido com
              defumação lenta a lenha de macieira.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#cardapio"
                className="px-6 py-3.5 rounded-xl bg-brand-amber hover:bg-amber-400 text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-brand-amber/20 transition-colors duration-150 inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Bike className="w-4 h-4" />
                Pedir Agora Delivery
              </a>

              <a
                href="#cardapio"
                className="px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-zinc-200 hover:text-white font-semibold text-xs sm:text-sm tracking-wide transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
              >
                Explorar Cardápio
                <ArrowDown className="w-3.5 h-3.5 text-brand-amber" />
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-zinc-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-zinc-400">
              <div className="flex items-center gap-1 text-brand-amber" aria-label="Avaliação 4.9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-zinc-200 font-bold tabular-nums">4.9 / 5.0</span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span className="tabular-nums">Mais de 18.000 burgers entregues</span>
            </div>
          </motion.div>

          {/* Center Column: Centerpiece Master Burger */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative order-1 lg:order-2"
          >
            <button
              type="button"
              onClick={() => activeItem && onSelectDish(activeItem)}
              aria-label={
                activeItem
                  ? `Ver detalhes e personalizar ${activeItem.name}`
                  : 'Ver detalhes do hambúrguer'
              }
              className="relative w-full max-w-[420px] aspect-square flex items-center justify-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber rounded-3xl cursor-pointer"
            >
              <div className="absolute inset-0 bg-brand-amber/20 rounded-full blur-3xl transform scale-75 group-hover:scale-90 transition-transform duration-500 pointer-events-none" />
              {activeItem && (
                <div
                  className={`relative z-10 w-full h-full transition-all duration-150 ${
                    isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                  }`}
                >
                  <MenuImage
                    src={activeItem.image}
                    alt={activeItem.name}
                    className="w-full h-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.92)] transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              )}
            </button>

            {activeItem && (
              <div className="relative z-20 -mt-2 flex items-center gap-3 bg-zinc-950/95 border border-zinc-800 rounded-xl px-4 py-2.5 badge-blur shadow-2xl max-w-full">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-200 truncate">
                  {activeItem.heroTitle}
                </span>
                <span aria-hidden="true" className="text-zinc-700">
                  ·
                </span>
                <span className="text-xs font-extrabold text-brand-amber tabular-nums whitespace-nowrap shrink-0">
                  {formatBRL(activeItem.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onQuickAdd(activeItem)}
                  aria-label={`Adicionar ${activeItem.name} à sacola`}
                  className="ml-1 px-2.5 py-1.5 rounded-lg bg-brand-amber hover:bg-amber-400 text-black text-[11px] font-extrabold uppercase tracking-wider transition-colors duration-150 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3 h-3 stroke-[2.5]" />
                  Pedir
                </button>
              </div>
            )}
          </motion.div>

          {/* Right Column: Interactive Featured Burger Selector */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="lg:col-span-3 order-3"
          >
            <div className="bg-zinc-900/70 border border-zinc-800/90 rounded-2xl p-5 badge-blur shadow-xl">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Seleção de Destaques
                </span>
                <span className="text-xs text-brand-amber font-medium tabular-nums">
                  {featuredItems.length} Sugestões
                </span>
              </div>

              <div className="space-y-3" role="listbox" aria-label="Destaques do chef">
                {featuredItems.map((item) => {
                  const isActive = item.id === activeItem?.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => handleSelectFeatured(item.id)}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber cursor-pointer ${
                        isActive
                          ? 'bg-zinc-800/95 border border-brand-amber'
                          : 'bg-zinc-950/60 border border-zinc-800 hover:bg-zinc-800/70 hover:border-zinc-700'
                      }`}
                    >
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-black/50 shrink-0">
                        <MenuImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                          {item.shortDesc}
                        </p>
                        <p className="text-xs font-extrabold text-brand-amber tabular-nums mt-1">
                          {formatBRL(item.price)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-brand-amber" />
                  Tempo médio: 28–35 min
                </span>
                <span className="text-emerald-400 font-semibold">
                  Entrega Express
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
