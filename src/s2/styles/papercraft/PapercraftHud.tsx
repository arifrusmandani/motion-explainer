import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { S2Quiz } from '../../s2.schema';
import { S2_FONTS } from '../../shared/s2Fonts';
import type { PapercraftHudConfig } from './papercraft.types';

const RECIPE_STEPS = [
  { id: 1, title: 'Bagi ke wadah dangkal (<30 mnt)' },
  { id: 2, title: 'Masuk kulkas maks. 2 jam' },
  { id: 3, title: 'Panaskan sampai mendidih' },
];

/**
 * Storybook Papercraft HUD (Washi-Tape Headers, Torn-Note Quiz Cards, Wooden Rubber Stamp "BENAR!").
 * Kontras 100% dari pixel HUD GameIso (`ep013`) dan 100% dari Season 1!
 */
export const PapercraftHud: React.FC<{
  hud: PapercraftHudConfig;
  quiz: S2Quiz;
  durationInFrames: number;
  beatFrames: number[];
}> = ({ hud, quiz, durationInFrames, beatFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isQuiz =
    hud.overlay === 'quizAsk' || hud.overlay === 'quizCountdown' || hud.overlay === 'quizReveal';
  const stampScale = spring({
    frame: Math.max(0, frame - (beatFrames[0] ?? 8)),
    fps,
    config: { damping: 9, stiffness: 240 },
  });

  const countdownNum =
    hud.overlay === 'quizCountdown'
      ? frame < Math.round(durationInFrames * 0.28)
        ? '3'
        : frame < Math.round(durationInFrames * 0.56)
          ? '2'
          : frame < Math.round(durationInFrames * 0.82)
            ? '1'
            : 'GO!'
      : null;

  const bactProg = interpolate(frame, [0, Math.max(1, durationInFrames - 15)], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bactVal = Math.round(
    (hud.bacteriaFrom ?? 1000) + ((hud.bacteriaTo ?? 16000000) - (hud.bacteriaFrom ?? 1000)) * bactProg,
  );
  const fmtNum = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 25 }}>
      {/* TOP WASHI-TAPE BOOK HEADER */}
      <div
        style={{
          position: 'absolute',
          top: 58,
          left: 40,
          right: 40,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: '#FFF9ED',
            color: '#5C3A21',
            border: '4px dashed #C08552',
            borderRadius: 16,
            padding: '10px 22px',
            fontFamily: S2_FONTS.rounded,
            fontSize: 24,
            fontWeight: 700,
            boxShadow: '0 6px 14px rgba(60,34,12,0.18)',
            transform: 'rotate(-1.2deg)',
          }}
        >
          {hud.bookBadge ?? '📖 BUKU POP-UP • EP 14'}
        </div>
        <div
          style={{
            backgroundColor: '#FDE68A',
            color: '#78350F',
            border: '4px solid #FFFDF9',
            borderRadius: 14,
            padding: '10px 20px',
            fontFamily: S2_FONTS.rounded,
            fontSize: 22,
            fontWeight: 700,
            boxShadow: '0 6px 14px rgba(60,34,12,0.18)',
            transform: 'rotate(1.4deg)',
          }}
        >
          {hud.pageNumber} • {hud.chapterLabel}
        </div>
      </div>

      {/* QUIZ NOTEBOOK CARDS ("TEBAK DULU!") */}
      {isQuiz && (
        <div
          style={{
            position: 'absolute',
            top: 158,
            left: 42,
            right: 42,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            alignItems: 'center',
          }}
        >
          {/* Main Question Paper Note pinned with Washi Tape */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              backgroundColor: '#FFFDF7',
              border: '5px solid #E2C69E',
              borderRadius: 22,
              padding: '24px 28px 22px',
              boxShadow: '0 12px 24px rgba(58,34,12,0.2)',
              textAlign: 'center',
            }}
          >
            {/* Mint Washi Tape Strip at Top Center */}
            <div
              style={{
                position: 'absolute',
                top: -16,
                left: '50%',
                transform: 'translateX(-50%) rotate(-2deg)',
                width: 190,
                height: 32,
                backgroundColor: 'rgba(110, 231, 183, 0.85)',
                borderRadius: 4,
              }}
            />
            <div
              style={{
                display: 'inline-block',
                backgroundColor: '#EF4444',
                color: '#FFFFFF',
                padding: '4px 18px',
                borderRadius: 99,
                fontFamily: S2_FONTS.rounded,
                fontSize: 22,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              TEBAK DULU!
            </div>
            <div
              style={{
                fontFamily: S2_FONTS.rounded,
                fontSize: 34,
                fontWeight: 700,
                color: '#3B2314',
                lineHeight: 1.24,
              }}
            >
              {quiz.question}
            </div>
          </div>

          {/* A vs B Cutout Notebook Cards */}
          <div style={{ display: 'flex', gap: 18, width: '100%' }}>
            {(['A', 'B'] as const).map((letter) => {
              const isWinner = hud.overlay === 'quizReveal' && quiz.answer === letter;
              const isLoser = hud.overlay === 'quizReveal' && quiz.answer !== letter;
              const label = letter === 'A' ? quiz.optionA : quiz.optionB;
              return (
                <div
                  key={letter}
                  style={{
                    flex: 1,
                    position: 'relative',
                    backgroundColor: isWinner ? '#ECFDF5' : isLoser ? '#F1EFEA' : '#FFFDF7',
                    border: `5px solid ${isWinner ? '#10B981' : '#D8B78E'}`,
                    borderRadius: 20,
                    padding: '18px 16px',
                    boxShadow: '0 10px 20px rgba(58,34,12,0.18)',
                    opacity: isLoser ? 0.56 : 1,
                    transform: `rotate(${letter === 'A' ? -1 : 1}deg) scale(${isWinner ? 1 + stampScale * 0.04 : 1})`,
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      backgroundColor: letter === 'A' ? '#0EA5E9' : '#EF4444',
                      color: '#FFFFFF',
                      fontFamily: S2_FONTS.rounded,
                      fontSize: 26,
                      fontWeight: 700,
                      width: 46,
                      height: 46,
                      lineHeight: '46px',
                      borderRadius: 99,
                      marginBottom: 8,
                    }}
                  >
                    {letter}
                  </div>
                  <div
                    style={{
                      fontFamily: S2_FONTS.rounded,
                      fontSize: 26,
                      fontWeight: 700,
                      color: '#3B2314',
                      lineHeight: 1.22,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {label}
                  </div>
                  {isWinner && (
                    <div
                      style={{
                        position: 'absolute',
                        top: -18,
                        right: -8,
                        backgroundColor: '#10B981',
                        color: '#FFFFFF',
                        border: '4px solid #FFFDF9',
                        borderRadius: 12,
                        padding: '6px 16px',
                        fontFamily: S2_FONTS.rounded,
                        fontSize: 24,
                        fontWeight: 700,
                        transform: `rotate(9deg) scale(${stampScale})`,
                        boxShadow: '0 6px 12px rgba(6,78,59,0.28)',
                      }}
                    >
                      ✓ BENAR!
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Paper Circle Countdown 3-2-1 */}
          {countdownNum && (
            <div
              style={{
                marginTop: 6,
                backgroundColor: '#FDE047',
                color: '#78350F',
                border: '6px solid #FFFDF9',
                borderRadius: 999,
                width: 120,
                height: 120,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: S2_FONTS.rounded,
                fontSize: countdownNum === 'GO!' ? 40 : 62,
                fontWeight: 700,
                boxShadow: '0 10px 22px rgba(60,34,12,0.26)',
              }}
            >
              {countdownNum}
            </div>
          )}
        </div>
      )}

      {/* BACTERIA MULTIPLIER CARD */}
      {hud.overlay === 'bacteriaCounter' && (
        <div
          style={{
            position: 'absolute',
            top: 175,
            left: 56,
            right: 56,
            backgroundColor: '#FFFDF7',
            border: '6px solid #84CC16',
            borderRadius: 24,
            padding: '22px 26px',
            boxShadow: '0 12px 26px rgba(58,34,12,0.22)',
            textAlign: 'center',
            transform: 'rotate(-0.8deg)',
          }}
        >
          <div style={{ fontFamily: S2_FONTS.rounded, fontSize: 26, fontWeight: 700, color: '#3F6212' }}>
            {hud.counterTitle ?? 'PERKIRAAN BAKTERI (8 JAM DI MEJA)'}
          </div>
          <div style={{ fontFamily: S2_FONTS.rounded, fontSize: 56, fontWeight: 700, color: '#DC2626', marginTop: 4 }}>
            {fmtNum(bactVal)} {hud.counterUnit ?? 'sel!'}
          </div>
        </div>
      )}

      {/* DANGER BADGE / FRIDGE FACT / TWIST BANNER */}
      {(hud.overlay === 'dangerBadge' || hud.overlay === 'fridgeFact' || hud.overlay === 'twistBanner') && (
        <div
          style={{
            position: 'absolute',
            top: 175,
            left: 52,
            right: 52,
            backgroundColor:
              hud.overlay === 'fridgeFact'
                ? '#ECFDF5'
                : hud.overlay === 'twistBanner'
                  ? '#FEF3C7'
                  : '#FEF2F2',
            border: `6px solid ${hud.overlay === 'fridgeFact' ? '#10B981' : hud.overlay === 'twistBanner' ? '#F59E0B' : '#EF4444'}`,
            borderRadius: 24,
            padding: '20px 26px',
            boxShadow: '0 12px 24px rgba(58,34,12,0.2)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: S2_FONTS.rounded,
              fontSize: 36,
              fontWeight: 700,
              color:
                hud.overlay === 'fridgeFact'
                  ? '#065F46'
                  : hud.overlay === 'twistBanner'
                    ? '#92400E'
                    : '#991B1B',
            }}
          >
            {hud.bannerTitle ??
              (hud.overlay === 'fridgeFact'
                ? 'KULKAS MODERN AMAN! ✓'
                : hud.overlay === 'twistBanner'
                  ? '⚠ NEKAT CICIPI SEMALAMAN!'
                  : '⚠ ZONA BAHAYA: 5°C – 60°C')}
          </div>
        </div>
      )}

      {/* RECIPE 3-TRICK NOTEBOOK CHECKLIST */}
      {hud.overlay === 'recipeList' && (
        <div
          style={{
            position: 'absolute',
            top: 162,
            left: 44,
            right: 44,
            backgroundColor: '#FFFDF7',
            border: '6px solid #C08552',
            borderRadius: 24,
            padding: '20px 24px',
            boxShadow: '0 12px 26px rgba(58,34,12,0.22)',
          }}
        >
          <div
            style={{
              backgroundColor: '#F59E0B',
              color: '#FFFFFF',
              borderRadius: 14,
              padding: '8px 18px',
              fontFamily: S2_FONTS.rounded,
              fontSize: 28,
              fontWeight: 700,
              textAlign: 'center',
              marginBottom: 14,
            }}
          >
            {hud.recipeTitle ?? '📝 3 TRIK SAYUR SANTAN AWET'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(hud.recipeSteps ?? RECIPE_STEPS).map((st) => {
              const done = (hud.recipeDoneCount ?? 0) >= st.id;
              return (
                <div
                  key={st.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    backgroundColor: done ? '#ECFDF5' : '#FAF6EE',
                    border: `3px solid ${done ? '#10B981' : '#E2D2B8'}`,
                    borderRadius: 14,
                    padding: '10px 16px',
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 99,
                      backgroundColor: done ? '#10B981' : '#E2D2B8',
                      color: '#FFFFFF',
                      fontFamily: S2_FONTS.rounded,
                      fontSize: 24,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {done ? '✓' : st.id}
                  </div>
                  <span
                    style={{
                      fontFamily: S2_FONTS.rounded,
                      fontSize: 27,
                      fontWeight: 700,
                      color: '#3B2314',
                    }}
                  >
                    {st.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* WASHI-TAPE NOTE BELOW OPEN BOOK */}
      {hud.tapeNote && (
        <div
          style={{
            position: 'absolute',
            top: 1215,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              backgroundColor:
                hud.tapeNote.tone === 'bad'
                  ? '#FEE2E2'
                  : hud.tapeNote.tone === 'good'
                    ? '#D1FAE5'
                    : '#FEF3C7',
              color:
                hud.tapeNote.tone === 'bad'
                  ? '#991B1B'
                  : hud.tapeNote.tone === 'good'
                    ? '#065F46'
                    : '#92400E',
              border: '5px solid #FFFDF9',
              borderRadius: 16,
              padding: '10px 28px',
              fontFamily: S2_FONTS.rounded,
              fontSize: 28,
              fontWeight: 700,
              boxShadow: '0 8px 18px rgba(58,34,12,0.2)',
              transform: 'rotate(-1.2deg)',
            }}
          >
            {hud.tapeNote.text}
          </div>
        </div>
      )}
    </div>
  );
};
