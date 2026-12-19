import React from 'react';
import { FONTS } from '../../design/fonts';

/**
 * Transisi Ganti Channel TV Tabung / VHS Static (8 frame, Gaya C Retro TV 90-an).
 * Garis noise horizontal cepat + OSD hijau "CH-09" berkedip sesaat!
 */
export const ChannelSwitchOverlay: React.FC<{
  localFrame: number;
  duration?: number;
}> = ({ localFrame, duration = 8 }) => {
  if (localFrame < 0 || localFrame >= duration) return null;
  const peak = localFrame >= 2 && localFrame <= 5 ? 0.92 : 0.48;
  const seed = localFrame * 37;

  const bars = Array.from({ length: 18 }, (_, i) => {
    const h = 40 + ((seed + i * 29) % 90);
    const y = (i * 112 + (seed % 45)) % 1920;
    const shade = (seed + i * 17) % 3;
    const bg = shade === 0 ? '#E2E8F0' : shade === 1 ? '#64748B' : '#0F172A';
    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: y,
          height: h,
          backgroundColor: bg,
          opacity: 0.55 + ((i * 13) % 35) / 100,
        }}
      />
    );
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: `rgba(18, 24, 38, ${peak})`,
        pointerEvents: 'none',
        zIndex: 60,
        overflow: 'hidden',
      }}
    >
      {bars}
      <div
        style={{
          position: 'absolute',
          top: 90,
          right: 54,
          color: '#4ADE80',
          fontFamily: FONTS.mono,
          fontSize: 44,
          fontWeight: 700,
          textShadow: '0 0 12px rgba(74,222,128,0.85)',
          letterSpacing: '0.08em',
        }}
      >
        CH-09 ▸
      </div>
    </div>
  );
};
