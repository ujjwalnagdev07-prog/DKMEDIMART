import React, { useEffect, useRef } from 'react';

export const GlobalExportBackdrop: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      videoEl.pause();
    } else {
      videoEl.play().catch(() => {
        // Fallback: dark navy hero background remains visible if autoplay is blocked
      });
    }
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#071A34]"
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
      >
        <source
          src="/assets/aistudio/Map_showing_global_export_lines_12715f88_60ef7701.mp4"
          type="video/mp4"
        />
      </video>

      {/* Measured Contrast Scrim for Crisp Text Legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#071A34]/70 via-[#0B2545]/50 to-[#071A34]/82" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(7,26,52,0.52)_0%,_rgba(7,26,52,0.18)_58%,_rgba(7,26,52,0.68)_100%)]" />
    </div>
  );
};
