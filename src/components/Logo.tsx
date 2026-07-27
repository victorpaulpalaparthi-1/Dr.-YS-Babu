import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'white';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', variant = 'dark', showSubtitle = true }) => {
  const [imgError, setImgError] = useState(false);

  const textColor = variant === 'white' ? 'text-white' : 'text-[#582C83]';
  const subColor = variant === 'white' ? 'text-purple-200' : 'text-gray-500';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {!imgError ? (
        <div className="flex items-center gap-3">
          {/* Original Uploaded Emblem Artwork Image */}
          <img
            src="/clinic-logo.png"
            alt="Dr. Y.S. Babu Trust Clinic Logo"
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
            onError={() => {
              // Try fallback SVG if PNG fails
              const target = event?.target as HTMLImageElement;
              if (target && !target.src.endsWith('.svg')) {
                target.src = '/clinic-logo-emblem.svg';
              } else {
                setImgError(true);
              }
            }}
          />

          {/* Brand Typography */}
          <div className="flex flex-col leading-none">
            <div className={`font-extrabold text-lg sm:text-xl tracking-tight uppercase ${textColor} font-heading`}>
              Dr. Y.S. Babu
            </div>
            {showSubtitle && (
              <div className={`text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase mt-0.5 ${subColor}`}>
                Trust Clinic &amp; Fertility Centre
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#582C83] to-[#7C3AED] shadow-lg shadow-purple-200 p-1 flex-shrink-0 group hover:scale-105 transition-transform duration-300">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full text-white fill-current"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M50 18 C 45 10, 35 12, 35 22 C 35 30, 50 38, 50 38 C 50 38, 65 30, 65 22 C 65 12, 55 10, 50 18 Z"
                fill="#EF4444"
              />
              <path
                d="M25 80 C 22 60, 32 45, 45 40 C 42 38, 38 30, 42 24 C 47 18, 55 20, 55 26 C 55 32, 48 36, 52 40 C 58 35, 65 38, 70 42 C 78 48, 80 65, 78 80 C 70 78, 62 72, 55 60 C 48 70, 38 78, 25 80 Z"
                fill="currentColor"
                opacity="0.95"
              />
              <circle cx="50" cy="48" r="6" fill="#FCE7F3" />
              <path
                d="M45 54 C 45 54, 50 60, 55 54 Z"
                fill="#FCE7F3"
              />
            </svg>
          </div>

          <div className="flex flex-col leading-none">
            <div className={`font-bold text-lg sm:text-xl tracking-tight uppercase ${textColor} font-heading`}>
              Dr. Y.S. Babu
            </div>
            {showSubtitle && (
              <div className={`text-[10px] font-semibold tracking-[0.2em] uppercase mt-0.5 ${subColor}`}>
                Trust Clinic &amp; Fertility Centre
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
