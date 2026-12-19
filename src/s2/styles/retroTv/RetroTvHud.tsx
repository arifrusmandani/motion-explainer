import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../../design/fonts';
import type { S2Quiz } from '../../s2.schema';
import type { RetroTvHudConfig } from './retroTv.types';

const GOLDEN_RULES = [
  { id: 1, title: 'Tunggu lampu EFI mati → Starter' },
  { id: 2, title: 'Diamkan 1 menit, jangan digeber!' },
  { id: 3, title: 'Jalan pelan di 1 km pertama' },
];

/**
 * Broadcast HUD Gaya C — "Acara Minggu Pagi" (Retro TV 90-an):
 * VCR green OSD di pojok atas, Kartu Kuis TV 90-an, Lower-Third "TANYA PAKAR", & 3 Aturan Emas!
 */
export const RetroTvHud: React.FC<{
  hud: RetroTvHudConfig;
  quiz: S2Quiz;
  durationInFrames: number;
  beatFrames: number[];
}> = ({ hud, quiz, durationInFrames, beatFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isQuiz =
    hud.overlay === 'quizAsk' || hud.overlay === 'quizCountdown' || hud.overlay === 'quizReveal';
  const revealSpring = spring({
    frame: Math.max(0, frame - (beatFrames[0] ?? 8)),
    fps,
    config: { damping: 10, stiffness: 230 },
  });

  const countdownNum =
    hud.overlay === 'quizCountdown'
      ? frame < Math.round(durationInFrames * 0.28)
        ? '03'
        : frame < Math.round(durationInFrames * 0.56)
          ? '02'
          : frame < Math.round(durationInFrames * 0.82)
            ? '01'
            : 'GO!'
      : null;

  const blinkLive = Math.floor(frame / 12) % 2 === 0;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 25 }}>
      {/* TOP VCR / CRT GREEN OSD BAR */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 44,
          right: 44,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: 'rgba(9, 14, 28, 0.86)',
            border: '3px solid #4ADE80',
            borderRadius: 8,
            padding: '8px 18px',
            fontFamily: FONTS.mono,
            fontSize: 24,
            fontWeight: 700,
            color: '#4ADE80',
            textShadow: '0 0 8px rgba(74,222,128,0.65)',
          }}
        >
          <span>▶ PLAY</span>
          <span style={{ color: '#FFE066' }}>{hud.channelTag}</span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: 'rgba(9, 14, 28, 0.86)',
            border: '3px solid #EC4899',
            borderRadius: 8,
            padding: '8px 18px',
            fontFamily: FONTS.signage,
            fontSize: 20,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '0.04em',
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: 99,
              backgroundColor: blinkLive ? '#EF4444' : '#7F1D1D',
              display: 'inline-block',
            }}
          />
          <span>{hud.segmentLabel}</span>
        </div>
      </div>

      {/* 90s TV QUIZ OVERLAY ("TEBAK DULU!") */}
      {isQuiz && (
        <div
          style={{
            position: 'absolute',
            top: 150,
            left: 40,
            right: 40,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            alignItems: 'center',
          }}
        >
          {/* Retro TV Show Question Bumper */}
          <div
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #311068 0%, #5B21B6 100%)',
              border: '6px solid #FFE066',
              borderRadius: 16,
              padding: '20px 24px',
              boxShadow: '10px 10px 0 #EC4899',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                backgroundColor: '#EC4899',
                color: '#FFFFFF',
                padding: '5px 20px',
                borderRadius: 6,
                fontFamily: FONTS.signage,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: '0.06em',
                transform: 'skewX(-8deg)',
                marginBottom: 10,
              }}
            >
              KUIS MINGGU PAGI • TEBAK DULU!
            </div>
            <div
              style={{
                fontFamily: FONTS.signage,
                fontSize: 33,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.24,
              }}
            >
              {quiz.question}
            </div>
          </div>

          {/* Side-by-Side 90s TV Quiz Cards A vs B */}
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
                    backgroundColor: isWinner ? '#064E3B' : isLoser ? '#1E293B' : '#0F172A',
                    border: `6px solid ${isWinner ? '#4ADE80' : letter === 'A' ? '#F97316' : '#38BDF8'}`,
                    borderRadius: 14,
                    padding: '16px 14px',
                    boxShadow: `6px 6px 0 ${isWinner ? '#10B981' : '#020617'}`,
                    opacity: isLoser ? 0.5 : 1,
                    transform: `scale(${isWinner ? 1 + revealSpring * 0.04 : 1})`,
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      backgroundColor: letter === 'A' ? '#F97316' : '#0EA5E9',
                      color: '#FFFFFF',
                      fontFamily: FONTS.signage,
                      fontSize: 24,
                      fontWeight: 900,
                      padding: '4px 18px',
                      borderRadius: 6,
                      marginBottom: 8,
                    }}
                  >
                    PILIHAN {letter}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.signage,
                      fontSize: 25,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      lineHeight: 1.24,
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
                        backgroundColor: '#4ADE80',
                        color: '#052E16',
                        border: '4px solid #FFFFFF',
                        borderRadius: 8,
                        padding: '5px 14px',
                        fontFamily: FONTS.signage,
                        fontSize: 22,
                        fontWeight: 900,
                        transform: `rotate(8deg) scale(${revealSpring})`,
                      }}
                    >
                      ✓ BENAR!
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Retro Digital TV Countdown */}
          {countdownNum && (
            <div
              style={{
                marginTop: 6,
                backgroundColor: '#090E1C',
                color: '#FFE066',
                border: '6px solid #EC4899',
                borderRadius: 18,
                padding: '10px 36px',
                fontFamily: FONTS.mono,
                fontSize: 58,
                fontWeight: 700,
                boxShadow: '8px 8px 0 #FFE066',
              }}
            >
              {countdownNum}
            </div>
          )}
        </div>
      )}

      {/* TANYA PAKAR / WASTE / BLOOPER TV TOP SHOW BANNER */}
      {(hud.overlay === 'expertLowerThird' || hud.overlay === 'wasteAlert' || hud.overlay === 'blooperTag') && (
        <div
          style={{
            position: 'absolute',
            top: 158,
            left: 44,
            right: 44,
            background:
              hud.overlay === 'wasteAlert'
                ? 'linear-gradient(90deg, #991B1B 0%, #DC2626 100%)'
                : hud.overlay === 'blooperTag'
                  ? 'linear-gradient(90deg, #B45309 0%, #EC4899 100%)'
                  : 'linear-gradient(90deg, #0369A1 0%, #0F766E 100%)',
            border: '5px solid #FFE066',
            borderRadius: 14,
            padding: '18px 26px',
            boxShadow: '8px 8px 0 #090E1C',
          }}
        >
          <div
            style={{
              display: 'inline-block',
              backgroundColor: '#FFE066',
              color: '#090E1C',
              fontFamily: FONTS.signage,
              fontSize: 19,
              fontWeight: 900,
              padding: '4px 14px',
              borderRadius: 6,
              marginBottom: 8,
              transform: 'skewX(-8deg)',
            }}
          >
            {hud.bannerBadge ??
              (hud.overlay === 'wasteAlert'
                ? '⚠ BREAKING INFO OTOMOTIF'
                : hud.overlay === 'blooperTag'
                  ? '🎬 BLOOPERS MINGGU PAGI'
                  : '🎙 TANYA PAKAR MESIN')}
          </div>
          <div style={{ fontFamily: FONTS.signage, fontSize: 34, fontWeight: 900, color: '#FFFFFF' }}>
            {hud.lowerThirdTitle ?? 'SAINS MOTOR INJEKSI'}
          </div>
          {hud.lowerThirdSub && (
            <div style={{ fontFamily: FONTS.technical, fontSize: 24, fontWeight: 700, color: '#E0F2FE', marginTop: 4 }}>
              {hud.lowerThirdSub}
            </div>
          )}
        </div>
      )}

      {/* 3 ATURAN EMAS TV INFOMERCIAL CHECKLIST */}
      {hud.overlay === 'tipsBoard' && (
        <div
          style={{
            position: 'absolute',
            top: 152,
            left: 42,
            right: 42,
            backgroundColor: '#0B192C',
            border: '6px solid #FFE066',
            borderRadius: 18,
            padding: '18px 22px',
            boxShadow: '8px 8px 0 #EC4899',
          }}
        >
          <div
            style={{
              backgroundColor: '#FFE066',
              color: '#0B192C',
              borderRadius: 8,
              padding: '8px 16px',
              fontFamily: FONTS.signage,
              fontSize: 25,
              fontWeight: 900,
              textAlign: 'center',
              marginBottom: 12,
            }}
          >
            {hud.tipsTitle ?? '★ 3 ATURAN EMAS MOTOR INJEKSI'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(hud.tipsList ?? GOLDEN_RULES).map((r) => {
              const done = (hud.tipsDoneCount ?? 0) >= r.id;
              return (
                <div
                  key={r.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    backgroundColor: done ? '#064E3B' : '#162A45',
                    border: `3px solid ${done ? '#4ADE80' : '#334155'}`,
                    borderRadius: 12,
                    padding: '10px 16px',
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      backgroundColor: done ? '#4ADE80' : '#FFE066',
                      color: '#090E1C',
                      fontFamily: FONTS.signage,
                      fontSize: 22,
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {done ? '✓' : r.id}
                  </div>
                  <span style={{ fontFamily: FONTS.signage, fontSize: 24, fontWeight: 800, color: '#FFFFFF' }}>
                    {r.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
