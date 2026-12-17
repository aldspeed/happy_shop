import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronsLeft,
  ChevronsRight,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  X,
  Zap,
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
import {
  ElectricCracklesSvg,
  HeroLightningBolt3D,
  NeonLightningOutline,
} from './LightningEffects';
import { SmartImage } from './SmartImage';
import { StarBalloon } from './StarBalloon';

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
  const flashDiscount = Math.round(
    (flashSavings / FLASH_DEAL.originalPrice) * 100,
  );
  const { news: featuredNews, tip: featuredTip, daysRemaining } =
    getThreeDayHighlight(currentDate);

  return (
    <div className="space-y-16 pb-0">
      {/* Seção 1: Oferta Relâmpago inspirada nas referências (raios 3D/neon, borda dourada, balões estrela e setas) */}
      <section aria-labelledby="flash-deal-heading" className="pt-6 sm:pt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden border-[3px] border-[#FACC15] bg-gradient-to-br from-[#070B1E] via-[#0B173D] to-[#0A2C6B] shadow-[0_0_45px_rgba(250,204,21,0.38),0_26px_60px_-15px_rgba(7,11,30,0.75)]">
            {/* Faixa arco-íris superior da Happy Shop */}
            <div
              aria-hidden="true"
              className="h-2 w-full bg-gradient-to-r from-[#EF4444] via-[#FACC15] via-[#22C55E] to-[#38BDF8]"
            />

            {/* Moldura interna neon dourada (como na referência 3) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 sm:inset-4 rounded-2xl border border-[#FDE047]/55 shadow-[inset_0_0_24px_rgba(250,204,21,0.12)] z-0"
            />

            {/* Descargas elétricas, raios neon e estrelas brilhantes no fundo */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
              <div className="absolute -top-20 -right-12 w-80 h-80 rounded-full bg-[#FACC15]/15 blur-3xl" />
              <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-[#0EA5E9]/20 blur-3xl" />
              <ElectricCracklesSvg className="w-full h-full opacity-75" />

              {/* Raios neon contornados nos cantos (referência 2) */}
              <NeonLightningOutline className="w-16 h-24 sm:w-20 sm:h-28 absolute top-6 right-5 rotate-12 animate-bolt-pulse opacity-85" />
              <NeonLightningOutline className="w-12 h-16 absolute bottom-8 left-5 -rotate-12 animate-bolt-pulse opacity-70" />
              <NeonLightningOutline className="w-10 h-14 absolute top-10 left-1/2 -translate-x-1/2 rotate-6 animate-bolt-pulse opacity-55 hidden md:block" />

              {/* Raio neon gigante atrás do conteúdo */}
              <NeonLightningOutline className="w-44 h-60 absolute top-1/2 left-1/3 -translate-y-1/2 opacity-20 hidden lg:block" />

              {/* Estrelas cintilantes */}
              <Star className="w-6 h-6 text-[#FDE047] fill-[#FDE047] absolute top-8 right-24 animate-star-twinkle drop-shadow" />
              <Sparkles className="w-6 h-6 text-[#FEF08A] absolute bottom-8 left-24 animate-star-float hidden sm:block" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch relative z-10">
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  {/* Bloco principal OFERTA RELÂMPAGO com raio 3D gigante + texto 3D inclinado + balão estrela */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-5 mb-6">
                    <div className="flex items-center gap-2.5 sm:gap-3 -rotate-2">
                      <HeroLightningBolt3D className="w-14 h-20 sm:w-16 sm:h-24" />
                      <div className="leading-[0.88] select-none">
                        <span className="block font-display font-extrabold uppercase tracking-tight text-white text-3xl sm:text-5xl text-3d-white">
                          OFERTA
                        </span>
                        <span className="block font-display font-extrabold uppercase tracking-tight text-[#FACC15] text-2xl sm:text-4xl text-3d-gold mt-0.5">
                          RELÂMPAGO
                        </span>
                      </div>
                    </div>

                    <StarBalloon
                      lines={['SÓ HOJE!', 'CORRE!']}
                      spikes={10}
                      outerRadius={56}
                      innerRadius={41}
                      fillColor="#EF4444"
                      strokeColor="#FEF08A"
                      textColor="#FFFFFF"
                      sizeClass="w-20 h-20 sm:w-22 sm:h-22"
                      rotateClass="rotate-6"
                    />
                  </div>

                  <h1
                    id="flash-deal-heading"
                    className="font-display font-extrabold text-white tracking-tight leading-[1.12] mb-3 max-w-2xl"
                    style={{
                      fontSize: 'clamp(1.45rem, 2.6vw, 2.15rem)',
                      textWrap: 'balance',
                    }}
                  >
                    {FLASH_DEAL.name}
                  </h1>

                  <p className="text-sky-100/90 text-sm sm:text-base leading-relaxed max-w-xl mb-3">
                    {FLASH_DEAL.description}
                  </p>

                  <p className="text-xs sm:text-sm text-[#FEF08A] font-semibold mb-6">
                    Compatibilidade: {FLASH_DEAL.compatibility}
                  </p>
                </div>

                <div>
                  {/* Bloco de preço neon + setas animadas + balão estrela */}
                  <div className="relative flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 mb-6 rounded-2xl bg-[#091436]/85 border-2 border-[#FACC15]/80 shadow-[0_0_24px_rgba(250,204,21,0.2)]">
                    <div className="flex items-center gap-2.5">
                      <ChevronsRight
                        className="w-8 h-8 text-[#FACC15] animate-arrow-nudge shrink-0 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="text-xs sm:text-sm text-sky-200 line-through font-mono-tabular block">
                          De {formatBRL(FLASH_DEAL.originalPrice)}
                        </span>
                        <span className="text-4xl sm:text-5xl font-extrabold text-[#FDE047] font-mono-tabular tracking-tight text-3d-gold block">
                          {formatBRL(FLASH_DEAL.promoPrice)}
                        </span>
                        <span className="text-xs text-sky-200 font-mono-tabular block mt-1">
                          Ganhe +{FLASH_DEAL.coinsEarned} Moedas Happy no cadastro
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-auto">
                      <ChevronsLeft
                        className="w-6 h-6 text-[#38BDF8] animate-arrow-nudge-left hidden sm:block"
                        aria-hidden="true"
                      />
                      <StarBalloon
                        lines={['ECONOMIZE', formatBRL(flashSavings)]}
                        spikes={12}
                        outerRadius={57}
                        innerRadius={43}
                        fillColor="#FDE047"
                        strokeColor="#0284C7"
                        textColor="#0F296D"
                        sizeClass="w-24 h-24 sm:w-28 sm:h-28"
                        rotateClass="-rotate-6"
                      />
                    </div>
                  </div>

                  {/* CTA brilhante estilo faixa amarela da referência 3 com setas e estrela */}
                  <div className="flex flex-wrap items-center gap-3.5">
                    <a
                      href={flashWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-extrabold text-slate-950 bg-gradient-to-r from-[#FACC15] via-[#FEF08A] to-[#FACC15] hover:from-[#FDE047] hover:to-[#FEF9C3] rounded-2xl ring-4 ring-[#FACC15]/35 shadow-[0_0_28px_rgba(250,204,21,0.55)] transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                    >
                      <Zap className="w-4 h-4 fill-[#EF4444] text-[#EF4444]" aria-hidden="true" />
                      <MessageCircle className="w-5 h-5 text-[#0F296D]" aria-hidden="true" />
                      <span>Garantir Oferta Relâmpago</span>
                      <ChevronsRight className="w-5 h-5 text-[#0F296D] animate-arrow-nudge" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(FLASH_DEAL)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-[#FDE047]/45 rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Ver detalhes do kit
                      <ArrowRight className="w-4 h-4 text-[#FDE047]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Direita: foto do produto com moldura neon dourada, raio atrás e balões estrela */}
              <div className="lg:col-span-5 relative p-7 sm:p-9 flex items-center justify-center">
                <div className="relative w-full h-full min-h-[290px]">
                  <div className="w-full h-full rounded-2xl overflow-hidden border-[3px] border-[#FACC15] shadow-[0_0_32px_rgba(250,204,21,0.4)] bg-slate-900">
                    <SmartImage
                      src={FLASH_DEAL.imageUrl}
                      alt={FLASH_DEAL.name}
                      fallbackTitle={FLASH_DEAL.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Balão estrela superior direito: percentual de desconto */}
                  <div className="absolute -top-4 -right-3 sm:-top-5 sm:-right-4 z-20">
                    <StarBalloon
                      lines={[`-${flashDiscount}%`, 'OFF!']}
                      spikes={14}
                      outerRadius={57}
                      innerRadius={43}
                      fillColor="#FACC15"
                      strokeColor="#EF4444"
                      textColor="#0F172A"
                      sizeClass="w-24 h-24 sm:w-28 sm:h-28"
                      rotateClass="rotate-6"
                    />
                  </div>

                  {/* Balão estrela inferior esquerdo: Moedas Happy */}
                  <div className="absolute -bottom-4 -left-3 sm:-bottom-5 sm:-left-4 z-20">
                    <StarBalloon
                      lines={[`+${FLASH_DEAL.coinsEarned}`, 'MOEDAS!']}
                      spikes={10}
                      outerRadius={56}
                      innerRadius={41}
                      fillColor="#0EA5E9"
                      strokeColor="#FDE047"
                      textColor="#FFFFFF"
                      sizeClass="w-20 h-20 sm:w-24 sm:h-24"
                      rotateClass="-rotate-6"
                      animationClass="animate-star-float"
                    />
                  </div>

                  {/* Chamada inferior apontando com seta */}
                  <div className="absolute right-3 bottom-3 z-10 rounded-xl bg-[#070B1E]/90 border border-[#FACC15] px-3.5 py-2 flex items-center gap-2 backdrop-blur-xs shadow-lg">
                    <ChevronsLeft className="w-4 h-4 text-[#FACC15] animate-arrow-nudge-left" aria-hidden="true" />
                    <span className="text-xs font-extrabold text-[#FDE047] uppercase tracking-wide">
                      Estoque limitado
                    </span>
                  </div>
                </div>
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
              <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-1">
                Vitrine Happy Shop
              </p>
              <h2
                id="novelties-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] tracking-tight"
              >
                Novidades em Capinhas e Acessórios
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#0369A1]">
              Lançamentos selecionados na loja de Barueri
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NOVELTIES.map((item) => (
              <article
                key={item.id}
                className="group bg-white border-2 border-sky-200 hover:border-[#0EA5E9] rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm transition-all duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="aspect-[4/3] bg-sky-50 overflow-hidden">
                    <SmartImage
                      src={item.imageUrl}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold text-[#0284C7] mb-1.5">
                      {item.category} · {item.compatibility}
                    </p>
                    <h3 className="text-base font-bold text-[#1E3A8A] leading-snug mb-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-sky-100 flex items-center justify-between gap-3 bg-sky-50/40">
                  <div>
                    <span className="text-xs text-slate-400 line-through font-mono-tabular block">
                      {formatBRL(item.originalPrice)}
                    </span>
                    <span className="text-lg font-extrabold text-[#0284C7] font-mono-tabular">
                      {formatBRL(item.promoPrice)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="px-4 py-2 text-xs font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
              <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-1">
                Radar Happy Shop
              </p>
              <h2
                id="news-tips-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] tracking-tight"
              >
                Notícia & Dica de Conservação
              </h2>
            </div>
            <p className="text-xs font-medium text-[#0369A1]">
              Renovação automática a cada 3 dias · próxima atualização em{' '}
              {daysRemaining === 1 ? '1 dia' : `${daysRemaining} dias`}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Única notícia em destaque */}
            <article className="lg:col-span-7 bg-white border-2 border-sky-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm">
              <div>
                {featuredNews.imageUrl && (
                  <div className="aspect-[16/9] bg-sky-50 overflow-hidden">
                    <SmartImage
                      src={featuredNews.imageUrl}
                      alt={featuredNews.title}
                      fallbackTitle={featuredNews.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs font-semibold text-[#0284C7] mb-2">
                    {featuredNews.category} · {featuredNews.readTime}
                  </p>
                  <h3 className="text-xl font-bold text-[#1E3A8A] leading-snug mb-3">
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
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0284C7] hover:text-[#1E3A8A] cursor-pointer"
                >
                  Ler matéria completa
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Única dica de conservação */}
            <article className="lg:col-span-5 bg-gradient-to-br from-[#FEF9C3]/75 via-white to-[#E0F2FE]/80 border-2 border-[#FACC15] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <p className="text-xs font-mono-tabular font-bold text-[#B45309] mb-2">
                  Dica {featuredTip.index} · Conservação do Aparelho
                </p>
                <h3 className="text-xl font-bold text-[#1E3A8A] leading-snug mb-3">
                  {featuredTip.title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-6">
                  {featuredTip.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-amber-200/80">
                <p className="text-xs font-bold text-[#1E3A8A] mb-3">
                  Checklist rápido
                </p>
                <ul className="space-y-2.5">
                  {featuredTip.checklist.map((step) => (
                    <li
                      key={step}
                      className="text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2"
                    >
                      <span aria-hidden="true" className="text-[#0284C7] font-extrabold">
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

      {/* Rodapé da Página Inicial com as cores do logo */}
      <footer className="bg-gradient-to-br from-[#0F296D] via-[#0369A1] to-[#0284C7] text-sky-50 mt-12">
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#EF4444] via-[#FACC15] via-[#22C55E] to-[#38BDF8]"
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <BrandLogo size="lg" darkText={false} />
              <p className="text-sm text-sky-100 leading-relaxed max-w-sm">
                Capinhas, películas 3D, carregadores turbo e acessórios selecionados para celulares e tablets no centro de Barueri.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-sm font-bold text-[#FDE047]">
                Onde Estamos & Atendimento
              </h3>
              <p className="flex items-start gap-2.5 text-sm text-white leading-relaxed">
                <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" aria-hidden="true" />
                <span>{HAPPY_SHOP_INFO.address}</span>
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={HAPPY_SHOP_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm text-sky-100 hover:text-white font-mono-tabular transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                  <span>Tel: {HAPPY_SHOP_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppLink('Olá, Happy Shop! Vim pelo aplicativo.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#FDE047] hover:text-[#FEF08A] font-bold font-mono-tabular transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp: {HAPPY_SHOP_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <h3 className="text-sm font-bold text-[#FDE047]">Navegação</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('clube')}
                    className="text-sky-100 hover:text-[#FDE047] transition-colors cursor-pointer"
                  >
                    Clube Happy de Recompensas
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('cadastro')}
                    className="text-sky-100 hover:text-[#FDE047] transition-colors cursor-pointer"
                  >
                    Cadastro & Saldo de Moedas
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-sky-400/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-sky-200">
            <span>© {new Date().getFullYear()} Happy Shop — Todos os direitos reservados.</span>
            <span>{HAPPY_SHOP_INFO.address}</span>
          </div>
        </div>
      </footer>

      {/* Modal de leitura de notícia */}
      {activeNews && (
        <div
          className="fixed inset-0 z-50 bg-[#0F296D]/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={() => setActiveNews(null)}
        >
          <div
            className="bg-white border-2 border-sky-200 rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <p className="text-xs font-semibold text-[#0284C7]">
                {activeNews.category} · {activeNews.publishedAt} · {activeNews.readTime}
              </p>
              <button
                type="button"
                onClick={() => setActiveNews(null)}
                aria-label="Fechar notícia"
                className="p-1.5 text-slate-400 hover:text-[#1E3A8A] rounded-lg hover:bg-sky-50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3
              id="news-modal-title"
              className="text-2xl font-bold text-[#1E3A8A] leading-snug mb-4"
            >
              {activeNews.title}
            </h3>

            {activeNews.imageUrl && (
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-sky-50 mb-5">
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
