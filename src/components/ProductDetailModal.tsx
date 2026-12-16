import React from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import { StoreProduct } from '../types';
import { buildWhatsAppLink, formatBRL } from '../utils/validators';
import { SmartImage } from './SmartImage';

interface ProductDetailModalProps {
  product: StoreProduct | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
}) => {
  if (!product) return null;

  const discount = Math.round(
    ((product.originalPrice - product.promoPrice) / product.originalPrice) * 100,
  );
  const whatsappUrl = buildWhatsAppLink(
    `Olá, Happy Shop! Tenho interesse no produto "${product.name}" por ${formatBRL(
      product.promoPrice,
    )}.`,
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          <div className="aspect-[4/3] md:aspect-auto bg-slate-100">
            <SmartImage
              src={product.imageUrl}
              alt={product.name}
              fallbackTitle={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <p className="text-xs font-medium text-slate-500">
                  {product.category} · {product.compatibility}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar detalhes do produto"
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3
                id="product-modal-title"
                className="text-xl font-bold text-slate-900 leading-snug mb-3"
              >
                {product.name}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {product.description}
              </p>

              <ul className="space-y-2 mb-6">
                {product.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <span className="text-xs text-slate-400 line-through font-mono-tabular block">
                    De {formatBRL(product.originalPrice)}
                  </span>
                  <span className="text-2xl font-bold text-slate-900 font-mono-tabular">
                    {formatBRL(product.promoPrice)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold text-amber-700 block">
                    -{discount}% na semana
                  </span>
                  <span className="text-xs text-slate-500 font-mono-tabular">
                    +{product.coinsEarned} Moedas Happy
                  </span>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Reservar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
