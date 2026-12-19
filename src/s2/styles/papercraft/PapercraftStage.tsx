import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import type { S2Quiz } from '../../s2.schema';
import type { PapercraftShot } from './papercraft.types';
import { PapercraftHud } from './PapercraftHud';
import { PapercraftPopupArt } from './PapercraftPopupArt';
import { PapercraftPopupArt17 } from './PapercraftPopupArt17';
import { PapercraftPopupArt20 } from './PapercraftPopupArt20';

/**
 * Stage Utama Gaya A: "Buku Pop-Up Kertas" (Papercraft Stop-Motion 12fps).
 * Meja karton kraft hangat + buku terbuka berhalaman krem + ilustrasi guntingan kertas yang terlipat berdiri!
 */
export const PapercraftStage: React.FC<{
  shot: PapercraftShot;
  quiz: S2Quiz;
  durationInFrames: number;
  beatFrames: number[];
}> = ({ shot, quiz, durationInFrames, beatFrames }) => {
  const frame = useCurrentFrame();

  // Kunci frame di akhir shot jika lockFramesAtEnd aktif (Seamless Loop presisi!)
  const lock = shot.lockFramesAtEnd ?? 0;
  const effFrame = lock > 0 && frame >= durationInFrames - lock ? 0 : frame;
  // Gerak stop-motion 12fps (tiap 2.5 frame -> stepped feel khas kerajinan tangan!)
  const stepF = Math.floor(effFrame / 2.5);

  // Efek pop-up berdiri saat halaman baru dibuka (kecuali saat loop-lock di frame 0!)
  const isEp17Scene = shot.scene.endsWith('17');
  const isEp20Scene = shot.scene.endsWith('20');
  const unfoldDeg =
    lock > 0 && frame >= durationInFrames - lock
      ? 0
      : interpolate(effFrame, [0, 12], [shot.id.startsWith('S01_') ? 0 : 42, 0], {
          easing: Easing.out(Easing.back(1.3)),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  const progress = interpolate(effFrame, [0, Math.max(1, durationInFrames - 18)], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isNight = shot.deskMood === 'nightTable';

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: isNight
          ? 'radial-gradient(circle at 50% 45%, #3B3054 0%, #1F1B33 100%)'
          : 'radial-gradient(circle at 50% 42%, #F3DFC1 0%, #D9B68B 100%)',
      }}
    >
      {/* Subtle Kraft Cardboard / Craft Cutting-Mat Grid Pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: isNight ? 0.1 : 0.16,
          backgroundImage:
            'linear-gradient(#784C24 1px, transparent 1px), linear-gradient(90deg, #784C24 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* OPEN HARDCOVER STORYBOOK BASE IN CENTER STAGE */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          right: 48,
          top: 635,
          height: 550,
          borderRadius: 28,
          backgroundColor: '#7C4D25',
          padding: 18,
          boxShadow: '0 24px 48px rgba(42, 22, 8, 0.34), inset 0 4px 0 rgba(255,255,255,0.2)',
          display: 'flex',
        }}
      >
        {/* Left & Right Cream Cardstock Pages with Book Spine Shadow */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#FFF9ED',
            borderRadius: '18px 8px 8px 18px',
            boxShadow: 'inset -18px 0 28px rgba(120, 76, 36, 0.16)',
            borderRight: '2px solid #E2C69E',
          }}
        />
        <div
          style={{
            flex: 1,
            backgroundColor: '#FFFBF2',
            borderRadius: '8px 18px 18px 8px',
            boxShadow: 'inset 18px 0 28px rgba(120, 76, 36, 0.14)',
          }}
        />
      </div>

      {/* STANDING 3D POP-UP PAPER CUTOUT ARTWORK */}
      <div
        style={{
          position: 'absolute',
          left: 90,
          top: 615,
          width: 900,
          height: 540,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {isEp20Scene ? (
          <PapercraftPopupArt20
            scene={shot.scene}
            focus={shot.focus}
            stepF={stepF}
            unfoldDeg={unfoldDeg}
            progress={progress}
          />
        ) : isEp17Scene ? (
          <PapercraftPopupArt17
            scene={shot.scene}
            focus={shot.focus}
            stepF={stepF}
            unfoldDeg={unfoldDeg}
            progress={progress}
          />
        ) : (
          <PapercraftPopupArt
            scene={shot.scene}
            focus={shot.focus as 'both' | 'fridge' | 'table' | 'shallowBowl' | 'twoHours' | 'reheatBoil' | undefined}
            stepF={stepF}
            unfoldDeg={unfoldDeg}
            progress={progress}
          />
        )}
      </div>

      {/* Craft Paper HUD & Quiz / Recipe Cards */}
      <PapercraftHud
        hud={shot.hud}
        quiz={quiz}
        durationInFrames={durationInFrames}
        beatFrames={beatFrames}
      />
    </div>
  );
};
