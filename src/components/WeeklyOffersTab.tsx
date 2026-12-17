import React, { useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WEEKLY_OFFERS } from '../data/storeContent';
import { StoreProduct, TabId } from '../types';
import { buildWhatsAppLink, formatBRL } from '../utils/validators';
import { BrandLogo } from './BrandLogo';
import { SmartImage } from './SmartImage';

interface WeeklyOffersTabProps {
  onSelectProduct: (product: StoreProduct) => void;
  onNavigateTab: (tab: TabId) => void;
}

type CategoryFilter =
  | 'Todas'
  | 'Capinhas'
  | 'Tablets'
  | 'Carregamento & Áudio'
  | 'Películas & Suportes';

const CATEGORIES: CategoryFilter[] = [
  'Todas',
  'Capinhas',
  'Tablets',
  'Carregamento & Áudio',
  'Películas & Suportes',
];

export const WeeklyOffersTab: React.FC<WeeklyOffersTabProps> = ({
  onSelectProduct,
  onNavigateTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Todas');

  const filteredOffers = useMemo(() => {
    if (selectedCategory === 'Todas') return WEEKLY_OFFERS;
    return WEEKLY_OFFERS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Cabeçalho da aba com logo */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-2 border-sky-200">
        <div className="space-y-3">
          <BrandLogo size="sm" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E3A8A] tracking-tight">
            Ofertas da Semana
          </h1>
          <p className="text-sm sm:text-base text-slate-700 max-w-2xl leading-relaxed">
            Seleção semanal de capinhas, películas, carregadores e acessórios para celulares e tablets com condições especiais na Happy Shop.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab('cadastro')}
          className="self-start md:self-auto px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 bg-[#FACC15] hover:bg-[#FDE047] border border-[#F59E0B]/40 rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Acumular Moedas Happy no Cadastro
        </button>
      </div>

      {/* Filtros segmentados */}
      <div
        role="group"
        aria-label="Filtrar ofertas por categoria"
        className="flex items-center gap-1.5 p-1.5 bg-sky-100/90 border border-sky-200 rounded-xl overflow-x-auto w-fit max-w-full"
      >
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-[#1E3A8A] hover:bg-white/80'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Grade uniforme de ofertas */}
      {filteredOffers.length === 0 ? (
        <div className="bg-white border-2 border-sky-200 rounded-2xl p-10 text-center">
          <p className="text-base font-bold text-[#1E3A8A] mb-1">
            Nenhuma oferta nesta categoria esta semana
          </p>
          <p className="text-sm text-slate-600">
            Selecione outra categoria ou fale conosco pelo WhatsApp para consultar o estoque na loja.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOffers.map((offer) => {
            const discount = Math.round(
              ((offer.originalPrice - offer.promoPrice) / offer.originalPrice) * 100,
            );
            const whatsappUrl = buildWhatsAppLink(
              `Olá, Happy Shop! Quero reservar a oferta da semana: ${offer.name} (${formatBRL(
                offer.promoPrice,
              )}).`,
            );

            return (
              <article
                key={offer.id}
                className="group bg-white border-2 border-sky-200 hover:border-[#0EA5E9] rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm transition-all duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="aspect-[4/3] bg-sky-50 overflow-hidden">
                    <SmartImage
                      src={offer.imageUrl}
                      alt={offer.name}
                      fallbackTitle={offer.name}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-bold text-[#0284C7] mb-1.5">
                      {offer.category} ·{' '}
                      <span className="text-[#D97706]">-{discount}% na semana</span>
                    </p>
                    <h2 className="text-base font-bold text-[#1E3A8A] leading-snug mb-1.5">
                      {offer.name}
                    </h2>
                    <p className="text-xs text-slate-500 mb-3">
                      {offer.compatibility}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {offer.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-4 border-t border-sky-100 bg-sky-50/40 space-y-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <span className="text-xs text-slate-400 line-through font-mono-tabular block">
                        {formatBRL(offer.originalPrice)}
                      </span>
                      <span className="text-xl font-extrabold text-[#0284C7] font-mono-tabular">
                        {formatBRL(offer.promoPrice)}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#B45309] font-mono-tabular">
                      +{offer.coinsEarned} moedas
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(offer)}
                      className="px-3 py-2 text-xs font-bold text-[#1E3A8A] bg-white border border-sky-200 hover:bg-sky-50 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Ver detalhes
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Reservar
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
