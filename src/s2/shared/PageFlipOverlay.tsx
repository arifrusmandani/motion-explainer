import React from 'react';
import { Easing, interpolate } from 'remotion';

/**
 * Transisi Balik Halaman Buku Pop-Up (12 frame, Gaya A Papercraft).
 * Lembaran kertas krem dengan bayangan lipatan melintas dari kanan ke kiri!
 */
export const PageFlipOverlay: React.FC<{
  localFrame: number;
  duration?: number;
}> = ({ localFrame, duration = 12 }) => {
  if (localFrame < 0 || localFrame >= duration) return null;
  const p = interpolate(localFrame, [0, duration - 1], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Page edge sweeps from right (115%) to left (-25%)
  const edgePct = 115 - p * 140;
  const shadowOpacity = Math.sin(p * Math.PI) * 0.42;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 60, overflow: 'hidden' }}>
      {/* Soft cast shadow on underlying page */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(90deg, transparent ${edgePct - 18}%, rgba(62,38,18,${shadowOpacity}) ${edgePct}%, transparent ${edgePct + 20}%)`,
        }}
      />
      {/* Curled cream cardstock leaf sweeping across */}
      <div
        style={{
          position: 'absolute',
          top: -40,
          bottom: -40,
          left: `${edgePct}%`,
          width: '28%',
          background:
            'linear-gradient(90deg, #E7D4B5 0%, #FFF9ED 28%, #F3E4C8 75%, #C9AD86 100%)',
          boxShadow: '-18px 0 38px rgba(45, 25, 10, 0.34), 12px 0 24px rgba(45, 25, 10, 0.2)',
          transform: `skewX(${(0.5 - p) * 10}deg)`,
          borderLeft: '4px solid #FFFDF9',
        }}
      />
    </div>
  );
};
