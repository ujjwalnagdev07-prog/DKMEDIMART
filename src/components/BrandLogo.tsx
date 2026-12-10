import React, { useId } from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-8 h-8' }) => {
  const uid = useId();
  const shieldGradId = `dk-shield-${uid}`;
  const crossGradId = `dk-cross-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={shieldGradId} x1="8" y1="6" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="55%" stopColor="#0E3A6D" />
          <stop offset="100%" stopColor="#081F3D" />
        </linearGradient>
        <linearGradient id={crossGradId} x1="20" y1="18" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>

      {/* Outer Clinical Shield */}
      <path
        d="M32 4.5L54 12.2V30.4C54 44.3 44.6 54.4 32 59.5C19.4 54.4 10 44.3 10 30.4V12.2L32 4.5Z"
        fill={`url(#${shieldGradId})`}
        stroke="#38BDF8"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Subtle Global Export Arc */}
      <path
        d="M16.5 34.5C21.5 41.2 42.5 41.2 47.5 34.5"
        stroke="#38BDF8"
        strokeOpacity="0.45"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Precision Medical Cross */}
      <rect x="27.5" y="17.5" width="9" height="26" rx="2.4" fill={`url(#${crossGradId})`} />
      <rect x="19" y="26" width="26" height="9" rx="2.4" fill={`url(#${crossGradId})`} />

      {/* Center Accent Core */}
      <rect x="29.5" y="28" width="5" height="5" rx="1.2" fill="#0284C7" />
    </svg>
  );
};
