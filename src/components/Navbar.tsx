import { useState } from 'react';
import { ChefHat, Flame, Menu, ShoppingBag, X, Zap } from 'lucide-react';
import { getStoreStatus } from '../data/menuData';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  hasActiveOrder: boolean;
  onOpenTracker: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#pilares', label: 'Segredos' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#contato', label: 'Onde Estamos' },
];

export function Navbar({
  bagCount,
  onOpenBag,
  hasActiveOrder,
  onOpenTracker,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const storeStatus = getStoreStatus();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#09090b]/92 border-b border-zinc-800/70 badge-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 sm:gap-8 h-20">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#inicio"
            className="flex items-center gap-2.5 sm:gap-3 group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber rounded-lg"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-amber to-amber-700 flex items-center justify-center text-black shadow-lg shadow-brand-amber/20 transition-transform duration-200 group-hover:rotate-6">
              <Flame className="w-5 h-5 fill-current" />
            </span>
            <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-white uppercase">
              BRASA <span className="text-brand-amber">PURA</span>
            </span>
          </a>

          {/* Zone 2: 5 Clean Single-Line Text Navigation Links */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7 text-sm font-medium tracking-wide"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-zinc-300 hover:text-brand-amber transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-brand-amber/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Active Order Tracker Button */}
            {hasActiveOrder && (
              <button
                type="button"
                onClick={onOpenTracker}
                className="animate-bounce px-3 py-2 rounded-xl bg-emerald-500/25 border border-emerald-500 text-emerald-300 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer shadow-lg"
                title="Ver Rastreamento do Pedido"
              >
                <ChefHat className="w-4 h-4" />
                <span className="hidden sm:inline">Rastrear Pedido</span>
              </button>
            )}

            {/* Live Status Indicator (Issue #103) */}
            <div className="hidden sm:flex flex-col text-right pr-2 sm:pr-3 border-r border-zinc-800">
              <span
                className={`inline-flex items-center justify-end gap-1.5 text-[11px] font-semibold tracking-wider uppercase ${
                  storeStatus.isOpen ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                <span className="relative flex h-2 w-2">
                  {storeStatus.isOpen && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span
                    className={`relative inline-flex rounded-full h-2 w-2 ${
                      storeStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                  />
                </span>
                {storeStatus.label}
              </span>
              <a
                href="tel:+5511994040599"
                className="text-xs font-bold text-zinc-300 hover:text-brand-amber transition-colors"
              >
                (11) 99404-0599
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Abrir sacola de pedidos com ${bagCount} itens`}
              className="relative h-10 w-10 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-brand-amber hover:border-brand-amber/60 transition-colors duration-150 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              {bagCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-brand-amber text-black text-[11px] font-extrabold tabular-nums flex items-center justify-center shadow-md">
                  {bagCount}
                </span>
              )}
            </button>

            <a
              href="#cardapio"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-amber hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-brand-amber/20 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              Fazer Pedido
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden h-10 w-10 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-brand-amber flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação mobile"
          className="lg:hidden border-t border-zinc-800/80 bg-[#09090b] px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-200 hover:text-brand-amber hover:bg-zinc-900 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#cardapio"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-brand-amber text-black font-bold text-xs uppercase tracking-wider"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              Fazer Pedido Online
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
