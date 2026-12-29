import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const VeloraCrownLogo: React.FC<LogoProps> = ({ className = '', size = 'md', showText = true }) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* V Crown Monogram Icon */}
      <div className={`relative ${iconSizes[size]} shrink-0 flex items-center justify-center`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_2px_8px_rgba(185,111,72,0.4)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="veloraGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F4EBDD" />
              <stop offset="45%" stopColor="#D69A72" />
              <stop offset="85%" stopColor="#B96F48" />
              <stop offset="100%" stopColor="#8E4A28" />
            </linearGradient>
            <filter id="copperGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#B96F48" floodOpacity="0.5" />
            </filter>
          </defs>

          {/* Crown on top of V */}
          <path
            d="M26 30 L34 38 L50 20 L66 38 L74 30 L70 45 L30 45 Z"
            fill="url(#veloraGoldGrad)"
            filter="url(#copperGlow)"
          />
          {/* Small crown jewels */}
          <circle cx="26" cy="28" r="2.5" fill="#F4EBDD" />
          <circle cx="50" cy="18" r="3" fill="#F4EBDD" />
          <circle cx="74" cy="28" r="2.5" fill="#F4EBDD" />

          {/* Stylized Serif V */}
          <path
            d="M22 47 L36 47 L50 82 L64 47 L78 47 L53 92 L47 92 Z"
            fill="url(#veloraGoldGrad)"
          />
          {/* Inner accent line */}
          <path
            d="M48 85 L35 52 L38 52 L49.5 80 L61 52 L64 52 Z"
            fill="#061C20"
            opacity="0.75"
          />
          <path
            d="M49 84 L50 84 L60 56 L58 56 Z"
            fill="#F4EBDD"
            opacity="0.9"
          />
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col tracking-wider">
          <span className="font-brand text-lg md:text-xl font-bold tracking-[0.25em] text-[#F4EBDD] leading-none">
            VELORA
          </span>
          <span className="text-[9px] md:text-[10px] tracking-[0.38em] text-[#D69A72] uppercase font-medium mt-1">
            J A C K E T S
          </span>
        </div>
      )}
    </div>
  );
};
