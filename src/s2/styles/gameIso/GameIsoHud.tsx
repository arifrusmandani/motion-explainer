import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { S2Quiz } from '../../s2.schema';
import { S2_FONTS } from '../../shared/s2Fonts';
import type { GameIsoHudConfig } from './gameIso.types';

const fmtRp = (v: number): string =>
  'Rp ' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const QUEST_ITEMS = [
  { id: 1, title: 'MASAK SECUKUPNYA', reward: '+Rp 12rb' },
  { id: 2, title: 'MATIKAN & CABUT (2-3 JAM)', reward: '+Rp 18rb' },
  { id: 3, title: 'SIMPAN KULKAS -> PANASKAN', reward: '+Rp 10rb' },
];

/**
 * Pixel-Art Simulation Game HUD untuk Gaya B ("Rumah Sim").
 * Terpisah rapi di bagian atas & kartu tengah-atas agar tidak bentrok dengan KeywordPopup (y=1360) maupun UI Reels bawah!
 */
export const GameIsoHud: React.FC<{
  hud: GameIsoHudConfig;
  quiz: S2Quiz;
  durationInFrames: number;
  beatFrames: number[];
}> = ({ hud, quiz, durationInFrames, beatFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prog = interpolate(frame, [0, Math.max(1, durationInFrames - 8)], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rupiah = hud.rupiahFrom + (hud.rupiahTo - hud.rupiahFrom) * prog;
  const kwh = hud.kwhFrom + (hud.kwhTo - hud.kwhFrom) * prog;

  const isQuiz =
    hud.overlay === 'quizAsk' || hud.overlay === 'quizCountdown' || hud.overlay === 'quizReveal';
  const revealSpring = spring({
    frame: Math.max(0, frame - (beatFrames[0] ?? 8)),
    fps,
    config: { damping: 10, stiffness: 220 },
  });

  // Countdown number 3 -> 2 -> 1 during quizCountdown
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

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 25 }}>
      {/* TOP GAME STATUS BAR */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 36,
          right: 36,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              backgroundColor: '#132A3E',
              color: '#FFE066',
              border: '4px solid #FFE066',
              borderRadius: 10,
              padding: '8px 16px',
              fontFamily: S2_FONTS.pixel,
              fontSize: 16,
              boxShadow: '0 6px 0 #0B1926',
            }}
          >
            {hud.episodeTag ?? 'RUMAH SIM • EP 13'}
          </div>
          <div
            style={{
              backgroundColor: '#132A3E',
              color: '#A5F3FC',
              border: '4px solid #38BDF8',
              borderRadius: 10,
              padding: '8px 16px',
              fontFamily: S2_FONTS.pixel,
              fontSize: 16,
              boxShadow: '0 6px 0 #0B1926',
            }}
          >
            {hud.dayLabel}
          </div>
        </div>

        {/* Live Counters Bar: Rupiah + kWh */}
        <div style={{ display: 'flex', gap: 14 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: '#132A3E',
              border: '5px solid #0B1926',
              borderRadius: 12,
              padding: '14px 18px',
              boxShadow: '0 6px 0 #0B1926',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontFamily: S2_FONTS.pixelBody, fontSize: 22, color: '#FFD43B', fontWeight: 700 }}>
              BIAYA
            </span>
            <span
              style={{
                fontFamily: S2_FONTS.pixel,
                fontSize: 22,
                color: rupiah > 20000 ? '#FF6B6B' : '#FFD43B',
              }}
            >
              {fmtRp(rupiah)}
            </span>
          </div>
          <div
            style={{
              width: 340,
              backgroundColor: '#132A3E',
              border: '5px solid #0B1926',
              borderRadius: 12,
              padding: '14px 18px',
              boxShadow: '0 6px 0 #0B1926',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontFamily: S2_FONTS.pixelBody, fontSize: 22, color: '#38BDF8', fontWeight: 700 }}>
              {hud.metricLabel ?? 'DAYA'}
            </span>
            <span style={{ fontFamily: S2_FONTS.pixel, fontSize: 21, color: '#FFFFFF' }}>
              {hud.metricUnit === 'L' ? `${Math.round(kwh)} L` : `${kwh.toFixed(1)} ${hud.metricUnit ?? 'kWh'}`}
            </span>
          </div>
        </div>
      </div>

      {/* QUIZ OVERLAY ("TEBAK DULU!" — Question + Cards A & B + Countdown / Reveal Stamp!) */}
      {isQuiz && (
        <div
          style={{
            position: 'absolute',
            top: 225,
            left: 36,
            right: 36,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              backgroundColor: '#FFFDF7',
              border: '6px solid #132A3E',
              borderRadius: 18,
              padding: '20px 24px',
              boxShadow: '0 10px 0 #132A3E',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                backgroundColor: '#FF5A5F',
                color: '#FFFFFF',
                padding: '6px 18px',
                borderRadius: 8,
                fontFamily: S2_FONTS.pixel,
                fontSize: 18,
                marginBottom: 12,
              }}
            >
              TEBAK DULU!
            </div>
            <div
              style={{
                fontFamily: S2_FONTS.rounded,
                fontSize: 34,
                fontWeight: 700,
                color: '#132A3E',
                lineHeight: 1.25,
              }}
            >
              {quiz.question}
            </div>
          </div>

          {/* A vs B Choice Cards */}
          <div style={{ display: 'flex', gap: 18, width: '100%' }}>
            {(['A', 'B'] as const).map((letter) => {
              const isWinner = hud.overlay === 'quizReveal' && quiz.answer === letter;
              const isLoser = hud.overlay === 'quizReveal' && quiz.answer !== letter;
              const label = letter === 'A' ? quiz.optionA : quiz.optionB;
              const shakeX = isLoser ? Math.sin(frame * 1.1) * 5 * Math.max(0, 1 - frame / 25) : 0;
              return (
                <div
                  key={letter}
                  style={{
                    flex: 1,
                    position: 'relative',
                    backgroundColor: isWinner ? '#D3F9D8' : isLoser ? '#E2E8F0' : '#FFFFFF',
                    border: `6px solid ${isWinner ? '#0E5B36' : '#132A3E'}`,
                    borderRadius: 16,
                    padding: '18px 16px',
                    boxShadow: `0 8px 0 ${isWinner ? '#0E5B36' : '#132A3E'}`,
                    opacity: isLoser ? 0.58 : 1,
                    transform: `translateX(${shakeX}px) scale(${isWinner ? 1 + revealSpring * 0.04 : 1})`,
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      backgroundColor: letter === 'A' ? '#FF6B35' : '#2563EB',
                      color: '#FFFFFF',
                      fontFamily: S2_FONTS.pixel,
                      fontSize: 22,
                      padding: '6px 16px',
                      borderRadius: 8,
                      marginBottom: 10,
                    }}
                  >
                    {letter}
                  </div>
                  <div
                    style={{
                      fontFamily: S2_FONTS.pixelBody,
                      fontSize: 24,
                      fontWeight: 700,
                      color: '#132A3E',
                      lineHeight: 1.25,
                    }}
                  >
                    {label}
                  </div>
                  {isWinner && (
                    <div
                      style={{
                        position: 'absolute',
                        top: -18,
                        right: -10,
                        backgroundColor: '#2BD47D',
                        color: '#072A19',
                        border: '4px solid #0E5B36',
                        borderRadius: 10,
                        padding: '6px 14px',
                        fontFamily: S2_FONTS.pixel,
                        fontSize: 18,
                        transform: `rotate(8deg) scale(${revealSpring})`,
                        boxShadow: '0 4px 0 #0E5B36',
                      }}
                    >
                      BENAR!
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 3-2-1 Countdown Badge */}
          {countdownNum && (
            <div
              style={{
                marginTop: 8,
                backgroundColor: '#FFD43B',
                color: '#132A3E',
                border: '6px solid #132A3E',
                borderRadius: 999,
                width: 126,
                height: 126,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: S2_FONTS.pixel,
                fontSize: countdownNum === 'GO!' ? 32 : 54,
                boxShadow: '0 8px 0 #132A3E',
                transform: `scale(${1 + Math.sin(frame * 0.45) * 0.08})`,
              }}
            >
              {countdownNum}
            </div>
          )}
        </div>
      )}

      {/* STAT CARD: SETRIKA vs MAGIC COM */}
      {(hud.overlay === 'ironStat' || hud.overlay === 'riceWarmStat') && (
        <div
          style={{
            position: 'absolute',
            top: 235,
            left: 54,
            right: 54,
            backgroundColor: '#132A3E',
            border: `6px solid ${hud.overlay === 'ironStat' ? '#38BDF8' : '#FF6B35'}`,
            borderRadius: 18,
            padding: '22px 26px',
            boxShadow: '0 10px 0 #0B1926',
            color: '#FFFFFF',
          }}
        >
          <div
            style={{
              fontFamily: S2_FONTS.pixel,
              fontSize: 22,
              color: hud.overlay === 'ironStat' ? '#7DD3FC' : '#FFA94D',
              marginBottom: 12,
            }}
          >
            {hud.statTitle ?? (hud.overlay === 'ironStat' ? 'STATUS: SETRIKA' : 'STATUS: MAGIC COM (WARM)')}
          </div>
          <div style={{ fontFamily: S2_FONTS.pixelBody, fontSize: 30, fontWeight: 700, lineHeight: 1.35 }}>
            {hud.statFormula ??
              (hud.overlay === 'ironStat'
                ? '300 WATT × 1 JAM = 0.3 kWh'
                : '45 WATT × 20 JAM = 0.9 kWh!')}
          </div>
        </div>
      )}

      {/* VERSUS CHART BANNER */}
      {hud.overlay === 'versusChart' && (
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 44,
            right: 44,
            backgroundColor: '#132A3E',
            border: '6px solid #FFD43B',
            borderRadius: 18,
            padding: '20px 24px',
            boxShadow: '0 10px 0 #0B1926',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: S2_FONTS.pixel, fontSize: 24, color: '#FFD43B', marginBottom: 12 }}>
            {hud.versusTitle ?? 'MAGIC COM VS SETRIKA'}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', fontFamily: S2_FONTS.pixelBody, fontSize: 26, fontWeight: 700 }}>
            <span style={{ color: '#FF6B6B' }}>{hud.versusLeft ?? 'MAGIC COM: ~1.0 kWh'}</span>
            <span style={{ color: '#6DF2B8' }}>{hud.versusRight ?? 'SETRIKA: 0.3 kWh'}</span>
          </div>
        </div>
      )}

      {/* MONTHLY BILL WARNING BANNER */}
      {hud.overlay === 'monthlyBill' && (
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 48,
            right: 48,
            backgroundColor: '#7A1118',
            border: '6px solid #FFD43B',
            borderRadius: 18,
            padding: '22px 24px',
            boxShadow: '0 10px 0 #450A0E',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: S2_FONTS.pixel, fontSize: 20, color: '#FFD43B', marginBottom: 10 }}>
            {hud.billTitle ?? 'TAGIHAN 30 HARI (R1)'}
          </div>
          <div style={{ fontFamily: S2_FONTS.pixel, fontSize: 34, color: '#FFFFFF' }}>
            {hud.billAmount ?? '+Rp 40.000 / BLN'}
          </div>
        </div>
      )}

      {/* DAILY QUEST CHECKLIST OVERLAY */}
      {hud.overlay === 'questList' && (
        <div
          style={{
            position: 'absolute',
            top: 225,
            left: 40,
            right: 40,
            backgroundColor: '#FFFDF7',
            border: '6px solid #132A3E',
            borderRadius: 18,
            padding: '20px 22px',
            boxShadow: '0 10px 0 #132A3E',
          }}
        >
          <div
            style={{
              backgroundColor: '#2BD47D',
              color: '#072A19',
              border: '4px solid #0E5B36',
              borderRadius: 10,
              padding: '8px 16px',
              fontFamily: S2_FONTS.pixel,
              fontSize: 19,
              textAlign: 'center',
              marginBottom: 14,
            }}
          >
            {hud.questTitle ?? 'QUEST HEMAT LISTRIK'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(hud.questItems ?? QUEST_ITEMS).map((q) => {
              const done = (hud.questDoneCount ?? 0) >= q.id;
              return (
                <div
                  key={q.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: done ? '#D3F9D8' : '#F1F5F9',
                    border: `4px solid ${done ? '#0E5B36' : '#CBD5E1'}`,
                    borderRadius: 12,
                    padding: '10px 14px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 8,
                        backgroundColor: done ? '#2BD47D' : '#FFFFFF',
                        border: '4px solid #132A3E',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: S2_FONTS.pixel,
                        fontSize: 18,
                        color: '#072A19',
                      }}
                    >
                      {done ? '✓' : q.id}
                    </div>
                    <span
                      style={{
                        fontFamily: S2_FONTS.pixelBody,
                        fontSize: 22,
                        fontWeight: 700,
                        color: '#132A3E',
                      }}
                    >
                      {q.title}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: S2_FONTS.pixel,
                      fontSize: 15,
                      color: done ? '#0E5B36' : '#64748B',
                    }}
                  >
                    {q.reward}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MIDNIGHT TWIST ALERT */}
      {hud.overlay === 'midnightAlert' && (
        <div
          style={{
            position: 'absolute',
            top: 235,
            left: 56,
            right: 56,
            backgroundColor: '#1E1B4B',
            border: '6px solid #FF5A5F',
            borderRadius: 18,
            padding: '18px 24px',
            boxShadow: '0 10px 0 #0F0D29',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: S2_FONTS.pixel, fontSize: 22, color: '#FFD43B' }}>
            {hud.alertTitle ?? '⚠ 00:30 • MODE MALAM!'}
          </div>
          <div style={{ fontFamily: S2_FONTS.pixelBody, fontSize: 26, color: '#FFFFFF', marginTop: 8 }}>
            {hud.alertSub ?? 'BAPAK CARI NASI HANGAT + MIE!'}
          </div>
        </div>
      )}

      {/* FLOATING GAME TAG (misal "-Rp 40.000!" atau "3× LIPAT!") */}
      {hud.floatingTag && (
        <div
          style={{
            position: 'absolute',
            top: 1210 + Math.sin(frame * 0.16) * 8,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              backgroundColor:
                hud.floatingTag.tone === 'bad'
                  ? '#FF5A5F'
                  : hud.floatingTag.tone === 'good'
                    ? '#2BD47D'
                    : hud.floatingTag.tone === 'coin'
                      ? '#FFD43B'
                      : '#38BDF8',
              color: hud.floatingTag.tone === 'bad' ? '#FFFFFF' : '#132A3E',
              border: '5px solid #132A3E',
              borderRadius: 12,
              padding: '10px 22px',
              fontFamily: S2_FONTS.pixel,
              fontSize: 22,
              boxShadow: '0 6px 0 #132A3E',
            }}
          >
            {hud.floatingTag.text}
          </div>
        </div>
      )}
    </div>
  );
};
