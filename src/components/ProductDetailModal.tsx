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
      className="fixed inset-0 z-50 bg-[#0F296D]/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border-2 border-sky-200 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#EF4444] via-[#FACC15] via-[#22C55E] to-[#0284C7]"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          <div className="aspect-[4/3] md:aspect-auto bg-sky-50">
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
                <p className="text-xs font-bold text-[#0284C7]">
                  {product.category} · {product.compatibility}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar detalhes do produto"
                  className="p-1.5 text-slate-400 hover:text-[#1E3A8A] rounded-lg hover:bg-sky-50 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3
                id="product-modal-title"
                className="text-xl font-bold text-[#1E3A8A] leading-snug mb-3"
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

            <div className="pt-4 border-t border-sky-100">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <span className="text-xs text-slate-400 line-through font-mono-tabular block">
                    De {formatBRL(product.originalPrice)}
                  </span>
                  <span className="text-2xl font-extrabold text-[#0284C7] font-mono-tabular">
                    {formatBRL(product.promoPrice)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-[#D97706] block">
                    -{discount}% de desconto
                  </span>
                  <span className="text-xs text-[#0369A1] font-mono-tabular font-medium">
                    +{product.coinsEarned} Moedas Happy
                  </span>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl transition-colors shadow-xs"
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
