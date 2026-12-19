import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../design/fonts';
import type { S2KeywordTone, S2StyleId } from '../s2.schema';
import { S2_FONTS } from './s2Fonts';

const GAME_PALETTE: Record<
  S2KeywordTone,
  { bg: string; border: string; text: string; shadow: string }
> = {
  good: { bg: '#2BD47D', border: '#0E5B36', text: '#072A19', shadow: '#0E5B36' },
  bad: { bg: '#FF5A5F', border: '#7A1118', text: '#FFFFFF', shadow: '#7A1118' },
  coin: { bg: '#FFD43B', border: '#7A5400', text: '#1C1400', shadow: '#7A5400' },
  info: { bg: '#38BDF8', border: '#0C4A6E', text: '#082F49', shadow: '#0C4A6E' },
};

const PAPER_PALETTE: Record<
  S2KeywordTone,
  { bg: string; tape: string; text: string; border: string }
> = {
  good: { bg: '#ECFDF5', tape: 'rgba(52, 211, 153, 0.85)', text: '#065F46', border: '#10B981' },
  bad: { bg: '#FEF2F2', tape: 'rgba(248, 113, 113, 0.85)', text: '#991B1B', border: '#EF4444' },
  coin: { bg: '#FFFBEB', tape: 'rgba(251, 191, 36, 0.85)', text: '#92400E', border: '#F59E0B' },
  info: { bg: '#F0F9FF', tape: 'rgba(56, 189, 248, 0.85)', text: '#075985', border: '#0EA5E9' },
};

/**
 * Kata kunci pop-up Season 2 (1–3 kata, bukan subtitle penuh).
 * Diposisikan di area aman bawah (y ≈ 1350px) dan menyesuaikan estetika style pack aktif.
 */
export const KeywordPopup: React.FC<{
  text: string;
  tone?: S2KeywordTone;
  durationInFrames: number;
  styleId: S2StyleId;
}> = ({ text, tone = 'info', durationInFrames, styleId }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.65 },
  });
  const exitStart = Math.max(6, durationInFrames - 6);
  const exitOpacity = interpolate(frame, [exitStart, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(enter, [0, 1], [0.55, 1]);
  const translateY = interpolate(enter, [0, 1], [28, 0]);

  if (styleId === 'retroTv') {
    const tvColors: Record<S2KeywordTone, { bg: string; border: string; text: string; shadow: string }> = {
      good: { bg: '#065F46', border: '#4ADE80', text: '#FFFFFF', shadow: '#022C22' },
      bad: { bg: '#991B1B', border: '#FFE066', text: '#FFFFFF', shadow: '#450A0A' },
      coin: { bg: '#5B21B6', border: '#FFE066', text: '#FFE066', shadow: '#EC4899' },
      info: { bg: '#0C4A6E', border: '#38BDF8', text: '#FFFFFF', shadow: '#020617' },
    };
    const pal = tvColors[tone];
    return (
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1345,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: exitOpacity,
          zIndex: 40,
        }}
      >
        <div
          style={{
            transform: `translateY(${translateY}px) scale(${scale}) skewX(-6deg)`,
            backgroundColor: pal.bg,
            color: pal.text,
            border: `6px solid ${pal.border}`,
            borderRadius: 10,
            padding: '16px 38px',
            boxShadow: `10px 10px 0 ${pal.shadow}`,
            fontFamily: FONTS.signage,
            fontSize: 42,
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            textAlign: 'center',
            maxWidth: 920,
          }}
        >
          {text}
        </div>
      </div>
    );
  }

  if (styleId === 'papercraft') {
    const pal = PAPER_PALETTE[tone];
    return (
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1350,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: exitOpacity,
          zIndex: 40,
        }}
      >
        <div
          style={{
            position: 'relative',
            transform: `translateY(${translateY}px) scale(${scale}) rotate(-1.5deg)`,
            backgroundColor: pal.bg,
            color: pal.text,
            border: `5px solid ${pal.border}`,
            borderRadius: 18,
            padding: '18px 40px',
            boxShadow: '0 12px 24px rgba(58,34,12,0.26), 0 0 0 6px #FFFDF8',
            fontFamily: S2_FONTS.rounded,
            fontSize: 44,
            fontWeight: 700,
            lineHeight: 1.15,
            textTransform: 'uppercase',
            textAlign: 'center',
            maxWidth: 920,
          }}
        >
          {/* Pastel Washi Tape Pin on top */}
          <div
            style={{
              position: 'absolute',
              top: -16,
              left: '50%',
              transform: 'translateX(-50%) rotate(2deg)',
              width: 128,
              height: 26,
              backgroundColor: pal.tape,
              borderRadius: 4,
            }}
          />
          {text}
        </div>
      </div>
    );
  }

  const pal = GAME_PALETTE[tone];
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 1360,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity: exitOpacity,
        zIndex: 40,
      }}
    >
      <div
        style={{
          transform: `translateY(${translateY}px) scale(${scale})`,
          backgroundColor: pal.bg,
          color: pal.text,
          border: `6px solid ${pal.border}`,
          borderRadius: 14,
          padding: '18px 34px',
          boxShadow: `0 10px 0 ${pal.shadow}, 0 18px 32px rgba(10,20,35,0.28)`,
          fontFamily: S2_FONTS.pixel,
          fontSize: 30,
          lineHeight: 1.28,
          letterSpacing: '0.02em',
          textTransform: 'uppercase',
          textAlign: 'center',
          maxWidth: 920,
        }}
      >
        {text}
      </div>
    </div>
  );
};
