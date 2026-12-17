import React from 'react';

interface SvgClassProps {
  className?: string;
}

/** Raio 3D dourado em destaque (inspirado na referência 1) */
export const HeroLightningBolt3D: React.FC<SvgClassProps> = ({
  className = 'w-14 h-20 sm:w-16 sm:h-24',
}) => (
  <svg
    viewBox="0 0 90 130"
    className={`shrink-0 drop-shadow-[0_10px_22px_rgba(250,204,21,0.55)] ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="bolt3d-gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="45%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
    </defs>
    {/* Extrusão 3D escura */}
    <polygon
      points="50,6 10,70 40,70 25,126 78,56 46,56"
      transform="translate(-4, 4)"
      fill="#1E1B4B"
      stroke="#090D24"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Corpo principal dourado */}
    <polygon
      points="50,6 10,70 40,70 25,126 78,56 46,56"
      fill="url(#bolt3d-gold)"
      stroke="#FEF9C3"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Brilho interno */}
    <polygon
      points="48,14 21,64 43,64 33,108 67,60 44,60"
      fill="#FEF9C3"
      opacity="0.28"
    />
  </svg>
);

/** Raio neon em contorno luminoso (inspirado nas referências 2 e 3) */
export const NeonLightningOutline: React.FC<SvgClassProps> = ({
  className = 'w-16 h-24',
}) => (
  <svg
    viewBox="0 0 100 140"
    className={`pointer-events-none select-none drop-shadow-[0_0_12px_rgba(250,204,21,0.85)] ${className}`}
    aria-hidden="true"
  >
    <polygon
      points="58,6 14,76 46,76 28,134 86,60 52,60"
      fill="none"
      stroke="#FDE047"
      strokeWidth="3.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>
);

/** Descargas elétricas atmosféricas de fundo (inspirado nas referências 1 e 3) */
export const ElectricCracklesSvg: React.FC<SvgClassProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 400 260"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    {/* Raio ramificado superior esquerdo */}
    <path
      d="M15 0 L42 38 L24 46 L58 92 L44 102 L72 142"
      stroke="#FEF08A"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.55"
    />
    <path
      d="M42 38 L78 52 L96 74"
      stroke="#7DD3FC"
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity="0.45"
    />
    {/* Raio ramificado superior direito */}
    <path
      d="M365 0 L338 44 L356 54 L318 104 L334 114 L298 164"
      stroke="#FACC15"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.55"
    />
    <path
      d="M338 44 L298 60 L278 86"
      stroke="#FEF08A"
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity="0.4"
    />
    {/* Faísca inferior */}
    <path
      d="M130 260 L152 222 L138 214 L168 176"
      stroke="#38BDF8"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.35"
    />
  </svg>
);
