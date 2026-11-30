import { useState } from 'react';
import { motion } from 'framer-motion';
import { Grid, Heart, List, Plus, SlidersHorizontal } from 'lucide-react';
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

type ViewMode = 'grid' | 'list';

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
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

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
        {/* Header, Category Tabs & View Mode Toggle */}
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

          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Switcher */}
            <div className="flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-xl">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Visualização em grade"
                className={`p-2 rounded-lg text-xs transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-brand-amber text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="Visualização em lista compacta"
                className={`p-2 rounded-lg text-xs transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-brand-amber text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Filtrar cardápio por categoria"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-zinc-900/90 border border-zinc-800 rounded-xl"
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
          </div>
        </motion.div>

        {/* Menu Skeletons, Grid or List View */}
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
        ) : viewMode === 'grid' ? (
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
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-zinc-900/70 border border-zinc-800/90 rounded-2xl p-5 flex flex-col justify-between hover:border-brand-amber/60 transition-colors duration-200 group relative shadow-lg"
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
        ) : (
          <div className="space-y-4">
            {filteredItems.map((item, idx) => {
              const isFav = favoriteIds.includes(item.id);

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-zinc-900/70 border border-zinc-800/90 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-brand-amber/60 transition-colors shadow-lg"
                >
                  <div className="flex items-center gap-5 w-full sm:w-auto">
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-black/70 shrink-0">
                      <MenuImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-xs text-zinc-400 mb-1">
                        <span>{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.weightLabel}</span>
                      </div>
                      <h3
                        onClick={() => onSelectDish(item)}
                        className="text-base font-bold text-white hover:text-brand-amber cursor-pointer transition-colors"
                      >
                        {item.name}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2 max-w-xl">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end pt-3 sm:pt-0 border-t sm:border-t-0 border-zinc-800">
                    <div>
                      <span className="text-[10px] text-zinc-400 block sm:text-right">
                        Preço
                      </span>
                      <span className="text-lg font-extrabold text-brand-amber tabular-nums">
                        {formatBRL(item.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(item.id)}
                        aria-label="Favoritar"
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer border ${
                          isFav
                            ? 'bg-brand-amber border-brand-amber text-black'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectDish(item)}
                        aria-label="Personalizar"
                        className="w-10 h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center justify-center cursor-pointer"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className="px-4 py-2.5 rounded-xl bg-brand-amber hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-md"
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
