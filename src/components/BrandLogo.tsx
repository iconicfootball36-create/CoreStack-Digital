import React, { useState } from 'react';

export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/CoreStack_Digital_Logo_Identity_c85cc163.png';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export function BrandMonogram({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const [imgError, setImgError] = useState(false);

  const dimensions =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-10 h-10';

  if (imgError) {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dimensions} shrink-0`}
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="10" fill="#0866F5" />
        <path
          d="M23.5 14.5C17.9 14.5 13.5 18.75 13.5 24C13.5 29.25 17.9 33.5 23.5 33.5C26.1 33.5 28.4 32.55 30.1 31"
          stroke="#FFFFFF"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M34.2 18.2C33.1 16.5 30.9 15.6 28.5 15.8C25.9 16 24.1 17.6 24.1 19.7C24.1 21.8 25.9 22.9 29 23.6C32.2 24.3 34.4 25.5 34.4 28.1C34.4 30.7 32.1 32.5 28.8 32.6C26.4 32.7 24.4 31.8 23.2 30.3"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <span
      className={`${dimensions} shrink-0 rounded-lg bg-white border border-slate-200/80 overflow-hidden inline-flex items-center justify-center`}
    >
      <img
        src={OFFICIAL_LOGO_URL}
        alt="CoreStack Digital CS monogram"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-top scale-[1.45] origin-[50%_18%]"
      />
    </span>
  );
}

export function BrandLogo({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
}: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#050B24]';
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <BrandMonogram size={size} />
      {showWordmark && (
        <span className={`font-display font-bold tracking-tight ${textSize} ${textColor}`}>
          CoreStack Digital
        </span>
      )}
    </span>
  );
}
