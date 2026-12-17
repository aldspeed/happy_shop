import React, { useMemo } from 'react';

interface StarBalloonProps {
  lines: string[];
  spikes?: number;
  outerRadius?: number;
  innerRadius?: number;
  fillColor?: string;
  strokeColor?: string;
  textColor?: string;
  sizeClass?: string;
  rotateClass?: string;
  animationClass?: string;
  className?: string;
}

export const StarBalloon: React.FC<StarBalloonProps> = ({
  lines,
  spikes = 12,
  outerRadius = 56,
  innerRadius = 42,
  fillColor = '#FACC15',
  strokeColor = '#EF4444',
  textColor = '#0F172A',
  sizeClass = 'w-24 h-24 sm:w-28 sm:h-28',
  rotateClass = '-rotate-6',
  animationClass = 'animate-star-balloon',
  className = '',
}) => {
  const points = useMemo(() => {
    const cx = 60;
    const cy = 60;
    const totalVertices = spikes * 2;
    const coords: string[] = [];

    for (let i = 0; i < totalVertices; i += 1) {
      const angle = ((i * Math.PI) / spikes) - Math.PI / 2;
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const x = (cx + radius * Math.cos(angle)).toFixed(2);
      const y = (cy + radius * Math.sin(angle)).toFixed(2);
      coords.push(`${x},${y}`);
    }

    return coords.join(' ');
  }, [spikes, outerRadius, innerRadius]);

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none pointer-events-none drop-shadow-[0_10px_18px_rgba(15,41,109,0.45)] ${sizeClass} ${rotateClass} ${animationClass} ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <polygon
          points={points}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </svg>

      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-3 leading-none"
        style={{ color: textColor }}
      >
        {lines.map((line, index) => (
          <span
            key={`${line}-${index}`}
            className={`font-display font-extrabold uppercase tracking-tight block ${
              index === 0
                ? 'text-[11px] sm:text-xs'
                : 'text-sm sm:text-base mt-0.5'
            }`}
          >
            {line}
          </span>
        ))}
      </div>
    </div>
  );
};
