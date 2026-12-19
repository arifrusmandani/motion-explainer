import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import type { S2Quiz } from '../../s2.schema';
import type { RetroTvShot } from './retroTv.types';
import { RetroTvArt } from './RetroTvArt';
import { RetroTvArt18 } from './RetroTvArt18';
import { RetroTvHud } from './RetroTvHud';

const STUDIO_BG: Record<RetroTvShot['studioTheme'], string> = {
  purpleTeal: 'linear-gradient(160deg, #1E1348 0%, #1B3B6F 52%, #0F5E63 100%)',
  blueInfo: 'linear-gradient(160deg, #0B1E3D 0%, #0C4A6E 55%, #0F766E 100%)',
  alertRed: 'linear-gradient(160deg, #3B0D1D 0%, #7F1D1D 55%, #1E1B4B 100%)',
  blooperGold: 'linear-gradient(160deg, #3B1254 0%, #831843 55%, #78350F 100%)',
};

/**
 * Stage Utama Gaya C — "Acara Minggu Pagi" (Retro TV 90-an):
 * Panggung 90s Memphis + Monitor Siaran Tengah + Efek Garis CRT Halus + Vignette Tabung TV!
 */
export const RetroTvStage: React.FC<{
  shot: RetroTvShot;
  quiz: S2Quiz;
  durationInFrames: number;
  beatFrames: number[];
}> = ({ shot, quiz, durationInFrames, beatFrames }) => {
  const frame = useCurrentFrame();
  const lock = shot.lockFramesAtEnd ?? 0;
  const effFrame = lock > 0 && frame >= durationInFrames - lock ? 0 : frame;

  // Classic 90s TV broadcast snappy zoom-in on shot entry (locked at end for Seamless Loop!)
  const tvZoom =
    lock > 0 && frame >= durationInFrames - lock
      ? 1
      : interpolate(effFrame, [0, 10], [shot.id === 'S01_TvQuiz' ? 1 : 1.045, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  const progress = interpolate(effFrame, [0, Math.max(1, durationInFrames - 18)], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: STUDIO_BG[shot.studioTheme],
      }}
    >
      {/* Subtle 90s Memphis Diagonal Stripe Accent Pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.08,
          backgroundImage:
            'repeating-linear-gradient(-45deg, #FFE066 0px, #FFE066 6px, transparent 6px, transparent 34px)',
        }}
      />

      {/* CENTER RETRO TV BROADCAST STAGE MONITOR */}
      <div
        style={{
          position: 'absolute',
          left: 50,
          right: 50,
          top: 635,
          height: 550,
          borderRadius: 34,
          backgroundColor: '#090E1C',
          border: '10px solid #334155',
          boxShadow: '0 22px 48px rgba(0,0,0,0.48), inset 0 0 0 4px #FFE066',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${tvZoom})`,
          overflow: 'hidden',
        }}
      >
        {shot.scene.endsWith('18') ? (
          <RetroTvArt18
            scene={shot.scene}
            focus={shot.focus}
            frame={effFrame}
            progress={progress}
          />
        ) : (
          <RetroTvArt
            scene={shot.scene}
            focus={shot.focus}
            frame={effFrame}
            progress={progress}
          />
        )}
      </div>

      {/* Retro TV Broadcast HUD (VCR OSD, Quiz Cards, Lower-Third, Golden Rules) */}
      <RetroTvHud
        hud={shot.hud}
        quiz={quiz}
        durationInFrames={durationInFrames}
        beatFrames={beatFrames}
      />

      {/* Subtle CRT Scanlines + Tube Glass Vignette Overlay (Authentic 90s TV Feel, 100% Legible!) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 50,
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.14) 0px, rgba(0,0,0,0.14) 2px, transparent 2px, transparent 6px)',
          boxShadow: 'inset 0 0 90px rgba(0, 0, 0, 0.48)',
        }}
      />
    </div>
  );
};
