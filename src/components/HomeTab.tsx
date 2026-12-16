import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  MapPin,
  MessageCircle,
  Phone,
  Zap,
  X,
} from 'lucide-react';
import {
  FLASH_DEAL,
  getThreeDayHighlight,
  HAPPY_SHOP_INFO,
  NOVELTIES,
} from '../data/storeContent';
import { NewsArticle, StoreProduct, TabId } from '../types';
import { buildWhatsAppLink, formatBRL } from '../utils/validators';
import { BrandLogo } from './BrandLogo';
import { SmartImage } from './SmartImage';

interface HomeTabProps {
  onNavigateTab: (tab: TabId) => void;
  onSelectProduct: (product: StoreProduct) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  onNavigateTab,
  onSelectProduct,
}) => {
  const [activeNews, setActiveNews] = useState<NewsArticle | null>(null);
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());

  useEffect(() => {
    const syncDate = () => setCurrentDate(new Date());
    const intervalId = window.setInterval(syncDate, 60 * 60 * 1000);
    window.addEventListener('focus', syncDate);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', syncDate);
    };
  }, []);

  const flashWhatsApp = buildWhatsAppLink(
    `Olá, Happy Shop! Quero garantir a Oferta Relâmpago: ${FLASH_DEAL.name} por ${formatBRL(
      FLASH_DEAL.promoPrice,
    )}.`,
  );

  const flashSavings = FLASH_DEAL.originalPrice - FLASH_DEAL.promoPrice;
  const { news: featuredNews, tip: featuredTip, daysRemaining } =
    getThreeDayHighlight(currentDate);

  return (
    <div className="space-y-16 pb-0">
      {/* Seção 1: Oferta Relâmpago em grande destaque */}
      <section aria-labelledby="flash-deal-heading" className="pt-6 sm:pt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-400 mb-4">
                    <Zap className="w-4 h-4 fill-amber-400" aria-hidden="true" />
                    <span>Oferta Relâmpago · Estoque promocional em Barueri</span>
                  </div>

                  <h1
                    id="flash-deal-heading"
                    className="font-display font-extrabold text-white tracking-tight leading-[1.1] mb-4 max-w-2xl"
                    style={{
                      fontSize: 'clamp(1.85rem, 3.6vw, 3rem)',
                      textWrap: 'balance',
                    }}
                  >
                    {FLASH_DEAL.name}
                  </h1>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                    {FLASH_DEAL.description}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-400 mb-6">
                    Compatibilidade: {FLASH_DEAL.compatibility}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 pb-6 mb-6 border-b border-slate-800">
                    <div>
                      <span className="text-xs text-slate-400 line-through font-mono-tabular block">
                        De {formatBRL(FLASH_DEAL.originalPrice)}
                      </span>
                      <span className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-mono-tabular">
                        {formatBRL(FLASH_DEAL.promoPrice)}
                      </span>
                    </div>
                    <div className="text-sm text-slate-200">
                      <span className="font-semibold text-white block">
                        Economia imediata de {formatBRL(flashSavings)}
                      </span>
                      <span className="text-xs text-sky-300 font-mono-tabular">
                        Ganhe +{FLASH_DEAL.coinsEarned} Moedas Happy no cadastro
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={flashWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Garantir Oferta Relâmpago
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigateTab('ofertas')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Ver Ofertas da Semana
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-slate-800">
                <SmartImage
                  src={FLASH_DEAL.imageUrl}
                  alt={FLASH_DEAL.name}
                  fallbackTitle={FLASH_DEAL.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 2: Fotos de Novidades */}
      <section aria-labelledby="novelties-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#0284C7] mb-1">
                Vitrine Happy Shop
              </p>
              <h2
                id="novelties-heading"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
              >
                Novidades em Capinhas e Acessórios
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('ofertas')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explorar catálogo completo
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NOVELTIES.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                    <SmartImage
                      src={item.imageUrl}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-slate-500 mb-1.5">
                      {item.category} · {item.compatibility}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 leading-snug mb-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-slate-400 line-through font-mono-tabular block">
                      {formatBRL(item.originalPrice)}
                    </span>
                    <span className="text-lg font-bold text-slate-900 font-mono-tabular">
                      {formatBRL(item.promoPrice)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="px-4 py-2 text-xs font-semibold text-[#0284C7] bg-sky-50 hover:bg-sky-100 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ver detalhes
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Seção 3: 1 Notícia + 1 Dica de Conservação com renovação automática a cada 3 dias */}
      <section aria-labelledby="news-tips-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#0284C7] mb-1">
                Radar Happy Shop
              </p>
              <h2
                id="news-tips-heading"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
              >
                Notícia & Dica de Conservação
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Renovação automática a cada 3 dias · próxima atualização em{' '}
              {daysRemaining === 1 ? '1 dia' : `${daysRemaining} dias`}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Única notícia em destaque */}
            <article className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between">
              <div>
                {featuredNews.imageUrl && (
                  <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                    <SmartImage
                      src={featuredNews.imageUrl}
                      alt={featuredNews.title}
                      fallbackTitle={featuredNews.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs text-slate-500 mb-2">
                    {featuredNews.category} · {featuredNews.readTime}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug mb-3">
                    {featuredNews.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {featuredNews.summary}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => setActiveNews(featuredNews)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
                >
                  Ler matéria completa
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Única dica de conservação */}
            <article className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono-tabular font-semibold text-[#0284C7] mb-2">
                  Dica {featuredTip.index} · Conservação do Aparelho
                </p>
                <h3 className="text-xl font-bold text-slate-900 leading-snug mb-3">
                  {featuredTip.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {featuredTip.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-800 mb-3">
                  Checklist rápido
                </p>
                <ul className="space-y-2.5">
                  {featuredTip.checklist.map((step) => (
                    <li
                      key={step}
                      className="text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2"
                    >
                      <span aria-hidden="true" className="text-[#0284C7] font-bold">
                        ·
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Rodapé da Página Inicial */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <BrandLogo size="lg" darkText={false} />
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Capinhas, películas 3D, carregadores turbo e acessórios selecionados para celulares e tablets no centro de Barueri.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-sm font-bold text-white">
                Onde Estamos & Atendimento
              </h3>
              <p className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <span>{HAPPY_SHOP_INFO.address}</span>
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={HAPPY_SHOP_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-white font-mono-tabular transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>Tel: {HAPPY_SHOP_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppLink('Olá, Happy Shop! Vim pelo aplicativo.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 font-semibold font-mono-tabular transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp: {HAPPY_SHOP_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <h3 className="text-sm font-bold text-white">Navegação</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('ofertas')}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Ofertas da Semana
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('clube')}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Clube Happy de Recompensas
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('cadastro')}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Cadastro & Saldo de Moedas
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} Happy Shop — Todos os direitos reservados.</span>
            <span>{HAPPY_SHOP_INFO.address}</span>
          </div>
        </div>
      </footer>

      {/* Modal de leitura de notícia */}
      {activeNews && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={() => setActiveNews(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <p className="text-xs text-slate-500">
                {activeNews.category} · {activeNews.publishedAt} · {activeNews.readTime}
              </p>
              <button
                type="button"
                onClick={() => setActiveNews(null)}
                aria-label="Fechar notícia"
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3
              id="news-modal-title"
              className="text-2xl font-bold text-slate-900 leading-snug mb-4"
            >
              {activeNews.title}
            </h3>

            {activeNews.imageUrl && (
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 mb-5">
                <SmartImage
                  src={activeNews.imageUrl}
                  alt={activeNews.title}
                  fallbackTitle={activeNews.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {activeNews.fullText.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
