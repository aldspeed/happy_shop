import React from 'react';
import { MessageCircle } from 'lucide-react';
import { TabId } from '../types';
import { buildWhatsAppLink } from '../utils/validators';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'ofertas', label: 'Ofertas da Semana' },
  { id: 'clube', label: 'Clube Happy' },
  { id: 'cadastro', label: 'Cadastro' },
];

export const Header: React.FC<HeaderProps> = ({ activeTab, onSelectTab }) => {
  const whatsappUrl = buildWhatsAppLink(
    'Olá, Happy Shop! Gostaria de saber mais sobre capinhas e acessórios.',
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b-2 border-sky-200 shadow-xs">
      {/* Faixa arco-íris inspirada no logo da Happy Shop */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-[#EF4444] via-[#FACC15] via-[#22C55E] to-[#0284C7]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Marca (Logo + Nome em uma linha) */}
        <button
          type="button"
          onClick={() => onSelectTab('inicio')}
          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7] rounded-lg"
          aria-label="Ir para a página inicial da Happy Shop"
        >
          <BrandLogo size="md" />
        </button>

        {/* Zona 2: Links de navegação em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7] ${
                  isActive
                    ? 'text-[#0284C7]'
                    : 'text-[#1E3A8A]/75 hover:text-[#0284C7]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-1 rounded-t-full bg-gradient-to-r from-[#0284C7] to-[#FACC15]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zona 3: Ação primária única */}
        <div className="flex items-center shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-[#FACC15] hover:bg-[#FDE047] border border-[#F59E0B]/40 rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
          >
            <MessageCircle className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Navegação mobile compacta */}
      <nav
        aria-label="Navegação mobile"
        className="md:hidden border-t border-sky-100 bg-sky-50/90 px-3 py-1.5 flex items-center justify-between gap-1 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-3 py-2 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-[#1E3A8A] hover:bg-white/80'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
