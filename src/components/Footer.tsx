import { useState } from 'react';
import {
  Check,
  Flame,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import type { InfoModalType } from '../types/order';

interface FooterProps {
  onApplyVipCoupon: () => void;
  onOpenInfoModal: (type: Exclude<InfoModalType, null>) => void;
}

export function Footer({ onApplyVipCoupon, onOpenInfoModal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  }

  return (
    <footer
      id="contato"
      className="bg-black border-t border-zinc-900 text-zinc-400 pt-16 pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-zinc-800/80">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-amber flex items-center justify-center text-black">
                <Flame className="w-4 h-4 fill-current" />
              </div>
              <span className="font-display text-xl font-bold tracking-wider text-white uppercase">
                BRASA PURA
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Hambúrgueres artesanais forjados a 280°C na chapa de ferro e
              cortes nobres maturados e defumados em macieira. Sabor sem
              atalhos.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Brasa Pura"
                className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-brand-amber hover:border-brand-amber transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/5511994040599"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Brasa Pura"
                className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-brand-amber hover:border-brand-amber transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#inicio"
                aria-label="Compartilhar Brasa Pura"
                className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-brand-amber hover:border-brand-amber transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Hours of Operation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Horários da Chapa
            </h3>
            <ul className="text-xs space-y-2.5 tabular-nums">
              <li className="flex justify-between gap-4">
                <span className="text-zinc-400">Terça a Quinta:</span>
                <span className="text-zinc-200 font-medium">18h às 23h30</span>
              </li>
              <li className="flex justify-between gap-4">
                <span className="text-zinc-400">Sexta e Sábado:</span>
                <span className="text-brand-amber font-semibold">
                  18h às 00h30
                </span>
              </li>
              <li className="flex justify-between gap-4">
                <span className="text-zinc-400">Domingo:</span>
                <span className="text-zinc-200 font-medium">18h às 23h00</span>
              </li>
              <li className="flex justify-between gap-4 text-zinc-500">
                <span>Segunda-feira:</span>
                <span>Descanso da Brasa</span>
              </li>
            </ul>
          </div>

          {/* Location and Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Loja Física &amp; Cozinha
            </h3>
            <address className="not-italic text-xs space-y-2.5 text-zinc-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-amber shrink-0 mt-0.5" />
                <span>Rua dos Pinheiros, 1420 — Pinheiros, São Paulo - SP</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="w-4 h-4 text-brand-amber shrink-0" />
                <a
                  href="tel:+5511994040599"
                  className="hover:text-white transition-colors"
                >
                  (11) 99404-0599 / (11) 3042-8811
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-amber shrink-0" />
                <a
                  href="mailto:contato@brasapura.com.br"
                  className="hover:text-white transition-colors"
                >
                  contato@brasapura.com.br
                </a>
              </p>
            </address>
          </div>

          {/* VIP Club / Newsletter */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Clube Brasa VIP
            </h3>
            <p className="text-xs text-zinc-400 mb-3 leading-relaxed">
              Receba convites de degustação e 10% OFF no seu primeiro pedido
              online.
            </p>

            {subscribed ? (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2.5">
                <p className="text-xs text-emerald-300 font-semibold flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" />
                  Cupom liberado: <span className="font-extrabold">BRASA10</span>
                </p>
                <button
                  type="button"
                  onClick={onApplyVipCoupon}
                  className="w-full py-2 rounded-lg bg-brand-amber hover:bg-amber-400 text-black text-[11px] font-extrabold uppercase tracking-wider transition-colors"
                >
                  Aplicar na Minha Sacola
                </button>
              </div>
            ) : (
              <form className="space-y-2" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu melhor e-mail..."
                  aria-label="Seu melhor e-mail"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-amber"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-brand-amber hover:text-black text-xs font-bold uppercase tracking-wider text-white transition-colors"
                >
                  Garantir 10% OFF
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-zinc-400">
          <p className="tabular-nums">
            © 2026 BRASA PURA Hamburgueria &amp; Defumados LTDA. CNPJ:
            42.189.330/0001-90.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => onOpenInfoModal('privacy')}
              className="hover:text-zinc-200 transition-colors"
            >
              Política de Privacidade
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('terms')}
              className="hover:text-zinc-200 transition-colors"
            >
              Termos de Atendimento
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('nutrition')}
              className="hover:text-zinc-200 transition-colors"
            >
              Alérgicos &amp; Tabela Nutricional
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
