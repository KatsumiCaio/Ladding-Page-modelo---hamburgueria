import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Plus, SlidersHorizontal } from 'lucide-react';
import { formatBRL } from '../data/menuData';
import type { MenuCategory, MenuItem } from '../types/order';
import { MenuImage } from './MenuImage';
import { SkeletonCard } from './Skeleton';

interface MenuSectionProps {
  items: MenuItem[];
  activeCategory: MenuCategory;
  onCategoryChange: (category: MenuCategory) => void;
  onQuickAdd: (item: MenuItem) => void;
  onSelectDish: (item: MenuItem) => void;
  favoriteIds: string[];
  onToggleFavorite: (itemId: string) => void;
}

const CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'favorites', label: '❤️ Favoritos' },
  { id: 'smash', label: 'Smash Burgers' },
  { id: 'defumados', label: 'Defumados' },
  { id: 'acompanhamentos', label: 'Acompanhamentos' },
  { id: 'bebidas', label: 'Cervejas & Chopp' },
];

export function MenuSection({
  items,
  activeCategory,
  onCategoryChange,
  onQuickAdd,
  onSelectDish,
  favoriteIds,
  onToggleFavorite,
}: MenuSectionProps) {
  const [isLoading, setIsLoading] = useState(false);

  function handleCategoryClick(category: MenuCategory) {
    if (category === activeCategory) return;
    setIsLoading(true);
    onCategoryChange(category);
    window.setTimeout(() => {
      setIsLoading(false);
    }, 280);
  }

  const filteredItems =
    activeCategory === 'all'
      ? items
      : activeCategory === 'favorites'
      ? items.filter((item) => favoriteIds.includes(item.id))
      : items.filter((item) => item.category === activeCategory);

  return (
    <section id="cardapio" className="py-24 bg-brand-obsidian relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-brand-amber uppercase">
              Experiência Gastronômica
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase mt-1 tracking-tight">
              Cardápio Autoral do Chef
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
              Escolha seu hambúrguer ou corte especial defumado no pit smoker.
              Todos os lanches acompanham maionese verde artesanal da casa.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar cardápio por categoria"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-zinc-900/90 border border-zinc-800 rounded-xl self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber cursor-pointer ${
                    isActive
                      ? 'bg-brand-amber text-black shadow-sm'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-800/80'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Menu Grid or Skeletons */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {Array.from({ length: 3 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-12 text-center">
            <p className="text-sm text-zinc-300 font-medium">
              {activeCategory === 'favorites'
                ? 'Você ainda não salvou nenhum item nos favoritos. Clique no coração dos produtos para adicioná-los!'
                : 'Nenhum item disponível nesta categoria no momento.'}
            </p>
            <button
              type="button"
              onClick={() => handleCategoryClick('all')}
              className="mt-4 px-4 py-2 rounded-lg bg-brand-amber text-black text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Ver Todo o Cardápio
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item, idx) => {
              const isFav = favoriteIds.includes(item.id);

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: (idx % 3) * 0.1, ease: 'easeOut' }}
                  className="bg-zinc-900/70 border border-zinc-800/90 rounded-2xl p-5 flex flex-col justify-between hover:border-brand-amber/45 transition-colors duration-200 group relative"
                >
                  <div>
                    <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-black/70 mb-5">
                      <button
                        type="button"
                        onClick={() => onSelectDish(item)}
                        aria-label={`Personalizar ${item.name}`}
                        className="w-full h-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber cursor-pointer"
                      >
                        <MenuImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </button>

                      {item.tag && (
                        <span
                          className={`absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                            item.tagVariant === 'crimson'
                              ? 'bg-red-600 text-white'
                              : item.tagVariant === 'olive'
                              ? 'bg-brand-olive text-black'
                              : 'bg-brand-amber text-black'
                          }`}
                        >
                          {item.tag}
                        </span>
                      )}

                      {/* Favorite Heart Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(item.id);
                        }}
                        aria-label={isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                        className={`absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md ${
                          isFav
                            ? 'bg-brand-amber text-black shadow-lg'
                            : 'bg-black/60 text-white hover:bg-black/80'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-zinc-400 mb-1.5">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.weightLabel}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectDish(item)}
                      className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber rounded cursor-pointer"
                    >
                      <h3 className="text-lg font-bold text-white group-hover:text-brand-amber transition-colors duration-150">
                        {item.name}
                      </h3>
                    </button>

                    <p className="text-xs sm:text-sm text-zinc-400 mt-2 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-5 mt-5 border-t border-zinc-800/80 gap-3">
                    <div>
                      <span className="text-[11px] text-zinc-400 block">
                        Preço unitário
                      </span>
                      <span className="text-lg font-extrabold text-brand-amber tabular-nums">
                        {formatBRL(item.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectDish(item)}
                        aria-label={`Personalizar ${item.name}`}
                        title="Personalizar ponto e adicionais"
                        className="h-10 w-10 rounded-xl bg-zinc-800/90 hover:bg-zinc-700 text-zinc-200 flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber cursor-pointer"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className="h-10 px-4 rounded-xl bg-zinc-800 hover:bg-brand-amber hover:text-black text-zinc-100 font-bold text-xs uppercase tracking-wider transition-colors duration-150 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Adicionar
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
