import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';
import { HAPPY_SHOP_INFO } from '../data/storeContent';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
  darkText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showName = true,
  darkText = true,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const dimensionClasses = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
  }[size];

  const textClasses = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  }[size];

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <span
        className={`${dimensionClasses} rounded-full overflow-hidden border-2 border-[#0284C7] ring-2 ring-[#FACC15]/80 bg-[#0EA5E9]/15 flex items-center justify-center shrink-0 shadow-xs`}
      >
        {!imgFailed ? (
          <img
            src={HAPPY_SHOP_INFO.logoUrl}
            alt="Logo Happy Shop"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <Smartphone className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
        )}
      </span>
      {showName && (
        <span
          className={`font-display font-extrabold tracking-tight ${textClasses} ${
            darkText ? 'text-[#1E3A8A]' : 'text-white'
          }`}
        >
          Happy <span className={darkText ? 'text-[#0284C7]' : 'text-[#FDE047]'}>Shop</span>
        </span>
      )}
    </span>
  );
};
