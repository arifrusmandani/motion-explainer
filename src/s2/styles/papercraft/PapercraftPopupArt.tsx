import React from 'react';
import { S2_FONTS } from '../../shared/s2Fonts';
import type { PapercraftSceneKind } from './papercraft.types';

/**
 * Koleksi Ilustrasi Guntingan Kertas Pop-Up (Layered Paper-Cutout SVG + Die-Cut White Border + Soft Shadow).
 * Semua gerak dikunci pada 12fps stop-motion (`stepF`) dengan efek goyang kertas organik!
 */
export const PapercraftPopupArt: React.FC<{
  scene: PapercraftSceneKind;
  focus?: 'both' | 'fridge' | 'table' | 'shallowBowl' | 'twoHours' | 'reheatBoil';
  stepF: number;
  unfoldDeg: number;
  progress: number;
}> = ({ scene, focus = 'both', stepF, unfoldDeg, progress }) => {
  // Subtle stop-motion paper wiggle (±1.4 deg setiap 3 frame!)
  const wiggle = Math.sin(stepF * 0.45) * 1.4;
  const wiggle2 = Math.cos(stepF * 0.38) * 1.6;
  const bob = Math.sin(stepF * 0.35) * 5;

  const popupStyle: React.CSSProperties = {
    transformOrigin: '50% 92%',
    transform: `perspective(1200px) rotateX(${unfoldDeg}deg)`,
    width: 900,
    height: 540,
    overflow: 'visible',
  };

  return (
    <svg viewBox="0 0 900 540" style={{ ...popupStyle, fontFamily: S2_FONTS.rounded }}>
      <defs>
        <filter id="paperShadow" x="-15%" y="-15%" width="135%" height="140%">
          <feDropShadow dx="0" dy="12" stdDeviation="8" floodColor="#4A2E14" floodOpacity="0.26" />
        </filter>
        <filter id="stickerShadow" x="-15%" y="-15%" width="135%" height="140%">
          <feDropShadow dx="4" dy="8" stdDeviation="4" floodColor="#3A220D" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* ==================== 1. QUIZ BOOK: KULKAS HANGAT (A) vs MEJA SEMALAMAN (B) ==================== */}
      {scene === 'quizBook' && (
        <g>
          {/* LEFT PAGE POP-UP (A): MINT PAPER FRIDGE + WARM SOUP BOWL */}
          <g
            transform={`translate(215, 290) rotate(${wiggle * 0.6}) scale(${focus === 'table' ? 0.92 : 1})`}
            opacity={focus === 'table' ? 0.6 : 1}
            filter="url(#paperShadow)"
          >
            {/* White die-cut sticker backing */}
            <rect x="-125" y="-215" width="250" height="365" rx="34" fill="#FFFDF8" />
            {/* Mint Fridge Body */}
            <rect x="-108" y="-198" width="216" height="332" rx="22" fill="#8CE9D4" stroke="#2D7A6E" strokeWidth="4" />
            <line x1="-108" y1="-58" x2="108" y2="-58" stroke="#2D7A6E" strokeWidth="5" />
            {/* Freezer & Main Handles */}
            <rect x="70" y="-135" width="16" height="52" rx="8" fill="#1F5F5B" />
            <rect x="70" y="-28" width="16" height="74" rx="8" fill="#1F5F5B" />
            {/* Open Shelf Window showing Warm Sayur Santan Bowl inside! */}
            <rect x="-86" y="-24" width="142" height="118" rx="14" fill="#E6FCF5" stroke="#53B8A7" strokeWidth="3" />
            {/* Bowl */}
            <path d="M-64 52 Q-64 84 -15 84 Q34 84 34 52 Z" fill="#F97316" />
            <ellipse cx="-15" cy="52" rx="49" ry="13" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3" />
            {/* Gentle warm steam curls */}
            <path
              d={`M-32 ${30 - (stepF % 6) * 2} Q-38 18 -28 8 M0 ${28 - ((stepF + 3) % 6) * 2} Q6 16 -2 6`}
              fill="none"
              stroke="#FB923C"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Paper Snowflake Cutouts */}
            <circle cx="-68" cy="-124" r="16" fill="#E0F2FE" />
            <text x="-68" y="-116" textAnchor="middle" fontSize="22" fill="#0284C7" fontWeight="900">❄</text>
            {/* Letter Tag A */}
            <circle cx="-94" cy="-184" r="28" fill="#0EA5E9" stroke="#FFFDF8" strokeWidth="5" />
            <text x="-94" y="-174" textAnchor="middle" fontSize="30" fill="#FFFFFF" fontWeight="900">A</text>
          </g>

          {/* RIGHT PAGE POP-UP (B): WOODEN TABLE + OVERNIGHT SOUP + CRESCENT MOON */}
          <g
            transform={`translate(675, 290) rotate(${wiggle2 * 0.6}) scale(${focus === 'fridge' ? 0.92 : 1})`}
            opacity={focus === 'fridge' ? 0.6 : 1}
            filter="url(#paperShadow)"
          >
            {/* White die-cut sticker backing */}
            <rect x="-140" y="-205" width="280" height="355" rx="34" fill="#FFFDF8" />
            {/* Night Sky Cutout Backdrop */}
            <rect x="-124" y="-188" width="248" height="200" rx="20" fill="#23395B" />
            {/* Paper Crescent Moon & Stars */}
            <circle cx="62" cy="-134" r="28" fill="#FFE066" />
            <circle cx="74" cy="-142" r="24" fill="#23395B" />
            <circle cx="-65" cy="-148" r="6" fill="#FFE066" />
            <circle cx="-18" cy="-120" r="5" fill="#FEF08A" />
            <circle cx="-90" cy="-98" r="4" fill="#FFE066" />
            {/* Wooden Craft Table */}
            <rect x="-124" y="42" width="248" height="26" rx="8" fill="#B4723C" />
            <rect x="-102" y="68" width="24" height="72" rx="6" fill="#8C5324" />
            <rect x="78" y="68" width="24" height="72" rx="6" fill="#8C5324" />
            {/* Yellow Coconut Soup Bowl on Table */}
            <path d="M-74 4 Q-74 50 0 50 Q74 50 74 4 Z" fill="#DC2626" />
            <ellipse cx="0" cy="4" rx="74" ry="18" fill="#FDE047" stroke="#A16207" strokeWidth="3" />
            {/* Little green bacteria sneaking out at night! */}
            <g transform={`translate(${-26 + bob * 0.5}, ${-36 - bob * 0.4})`}>
              <circle cx="0" cy="0" r="18" fill="#84CC16" stroke="#FFFDF8" strokeWidth="4" />
              <circle cx="-5" cy="-3" r="3" fill="#1A2E05" />
              <circle cx="6" cy="-3" r="3" fill="#1A2E05" />
            </g>
            <g transform={`translate(${34 - bob * 0.4}, ${-52 + bob * 0.5})`}>
              <circle cx="0" cy="0" r="14" fill="#A3E635" stroke="#FFFDF8" strokeWidth="4" />
              <circle cx="-4" cy="-2" r="2.5" fill="#1A2E05" />
              <circle cx="4" cy="-2" r="2.5" fill="#1A2E05" />
            </g>
            {/* Letter Tag B */}
            <circle cx="-108" cy="-174" r="28" fill="#EF4444" stroke="#FFFDF8" strokeWidth="5" />
            <text x="-108" y="-164" textAnchor="middle" fontSize="30" fill="#FFFFFF" fontWeight="900">B</text>
          </g>
        </g>
      )}

      {/* ==================== 2. DANGER ZONE BOOK: 5°C - 60°C PAPER THERMOMETER ==================== */}
      {scene === 'dangerZoneBook' && (
        <g>
          {/* Giant Paper-Cutout Thermometer */}
          <g transform={`translate(280, 280) rotate(${wiggle * 0.5})`} filter="url(#paperShadow)">
            <rect x="-85" y="-225" width="170" height="430" rx="85" fill="#FFFDF8" />
            <rect x="-66" y="-206" width="132" height="390" rx="66" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="4" />
            {/* Red Danger Zone Band (5°C - 60°C) */}
            <rect x="-32" y="-135" width="64" height="215" rx="20" fill="#EF4444" />
            {/* Thermometer Bulb */}
            <circle cx="0" cy="118" r="48" fill="#DC2626" />
            <circle cx="-14" cy="102" r="12" fill="#FCA5A5" opacity="0.7" />
            {/* Degree ticks */}
            {[-120, -60, 0, 60].map((ty, i) => (
              <line key={i} x1="36" y1={ty} x2="54" y2={ty} stroke="#475569" strokeWidth="5" strokeLinecap="round" />
            ))}
          </g>

          {/* Right Page: Paper Warning Card + Swarms of Die-Cut Microbes */}
          <g transform={`translate(625, 275) rotate(${wiggle2 * 0.5})`} filter="url(#paperShadow)">
            <rect x="-185" y="-185" width="370" height="340" rx="28" fill="#FFFDF8" />
            <rect x="-168" y="-168" width="336" height="306" rx="20" fill="#FEF2F2" stroke="#EF4444" strokeWidth="5" strokeDasharray="14 8" />
            <text x="0" y="-102" textAnchor="middle" fontSize="34" fill="#B91C1C" fontWeight="900">ZONA BAHAYA</text>
            <text x="0" y="-34" textAnchor="middle" fontSize="58" fill="#DC2626" fontWeight="900">5°C – 60°C</text>
            <text x="0" y="22" textAnchor="middle" fontSize="24" fill="#7F1D1D" fontWeight="700">Bakteri Ganda Tiap 20 Menit!</text>
            {/* 3 Cute-Menacing Paper Bacteria Cutouts */}
            {[
              [-95, 86, 26, '#84CC16'],
              [0, 96, 32, '#65A30D'],
              [95, 82, 24, '#A3E635'],
            ].map(([bx, by, r, col], idx) => (
              <g key={idx} transform={`translate(${bx}, ${(by as number) + (idx % 2 === 0 ? bob : -bob)})`}>
                <circle cx="0" cy="0" r={(r as number) + 6} fill="#FFFDF8" />
                <circle cx="0" cy="0" r={r as number} fill={col as string} />
                <circle cx="-7" cy="-4" r="4" fill="#1A2E05" />
                <circle cx="7" cy="-4" r="4" fill="#1A2E05" />
                <path d="M-8 8 Q0 2 8 8" fill="none" stroke="#1A2E05" strokeWidth="3.5" strokeLinecap="round" />
              </g>
            ))}
          </g>
        </g>
      )}

      {/* ==================== 3. BACTERIA EXPLOSION BOOK (0 JAM -> 8 JAM = JUTAAN!) ==================== */}
      {scene === 'bacteriaExplosionBook' && (
        <g>
          {/* Giant Coconut Soup Pot Center Pop-Up */}
          <g transform={`translate(450, 340) rotate(${wiggle * 0.4})`} filter="url(#paperShadow)">
            <rect x="-250" y="-120" width="500" height="250" rx="40" fill="#FFFDF8" />
            {/* Soup Bowl */}
            <path d="M-195 -10 Q-195 105 0 105 Q195 105 195 -10 Z" fill="#EA580C" />
            <ellipse cx="0" cy="-10" rx="195" ry="42" fill="#FEF08A" stroke="#CA8A04" strokeWidth="6" />
            <ellipse cx="0" cy="-10" rx="158" ry="26" fill="#FDE047" />
          </g>

          {/* Multiplying Paper Bacteria Cloud scaling up with progress! */}
          {[
            [240, 195, 28, 0.05],
            [340, 130, 34, 0.15],
            [450, 175, 42, 0.25],
            [565, 135, 32, 0.35],
            [660, 195, 30, 0.45],
            [295, 265, 24, 0.55],
            [410, 245, 28, 0.62],
            [525, 250, 26, 0.7],
            [620, 268, 22, 0.78],
            [450, 95, 36, 0.85],
          ].map(([mx, my, mr, appearAt], idx) => {
            const visible = progress >= (appearAt as number);
            if (!visible) return null;
            const sc = Math.min(1, (progress - (appearAt as number)) * 7);
            return (
              <g
                key={idx}
                transform={`translate(${mx}, ${(my as number) + (idx % 2 === 0 ? bob : -bob)}) scale(${sc}) rotate(${wiggle2 * (idx % 2 === 0 ? 1 : -1)})`}
                filter="url(#stickerShadow)"
              >
                <circle cx="0" cy="0" r={(mr as number) + 7} fill="#FFFDF8" />
                <circle cx="0" cy="0" r={mr as number} fill={idx % 2 === 0 ? '#84CC16' : '#65A30D'} />
                <circle cx="-8" cy="-4" r="4.5" fill="#1A2E05" />
                <circle cx="8" cy="-4" r="4.5" fill="#1A2E05" />
                <path d="M-8 8 Q0 14 8 8" fill="none" stroke="#1A2E05" strokeWidth="3.5" strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      )}

      {/* ==================== 4. FRIDGE MYTH BOOK (KOMPRESOR OTOMATIS AMAN!) ==================== */}
      {scene === 'fridgeMythBook' && (
        <g>
          {/* Modern Mint Paper Fridge Center-Left */}
          <g transform={`translate(310, 285) rotate(${wiggle * 0.45})`} filter="url(#paperShadow)">
            <rect x="-145" y="-215" width="290" height="390" rx="34" fill="#FFFDF8" />
            <rect x="-126" y="-196" width="252" height="352" rx="22" fill="#6EE7B7" stroke="#047857" strokeWidth="5" />
            <line x1="-126" y1="-56" x2="126" y2="-56" stroke="#047857" strokeWidth="5" />
            {/* Spinning Blue Paper Fan (Automatic Compressor!) */}
            <g transform={`translate(0, 44) rotate(${stepF * 18})`}>
              <circle cx="0" cy="0" r="64" fill="#E0F2FE" stroke="#0284C7" strokeWidth="5" />
              {[0, 90, 180, 270].map((deg) => (
                <ellipse key={deg} cx="0" cy="-30" rx="14" ry="26" fill="#0EA5E9" transform={`rotate(${deg})`} />
              ))}
              <circle cx="0" cy="0" r="14" fill="#0369A1" />
            </g>
            {/* Green Checkmark Sticker */}
            <circle cx="102" cy="-168" r="36" fill="#10B981" stroke="#FFFDF8" strokeWidth="6" />
            <text x="102" y="-155" textAnchor="middle" fontSize="42" fill="#FFFFFF" fontWeight="900">✓</text>
          </g>

          {/* Right Paper Card: Warm (OK) vs Boiling Steam (WAIT) */}
          <g transform={`translate(665, 285) rotate(${wiggle2 * 0.5})`} filter="url(#paperShadow)">
            <rect x="-150" y="-175" width="300" height="330" rx="28" fill="#FFFDF8" />
            <rect x="-134" y="-158" width="268" height="136" rx="18" fill="#ECFDF5" stroke="#10B981" strokeWidth="4" />
            <text x="0" y="-100" textAnchor="middle" fontSize="22" fill="#065F46" fontWeight="700">✓ SUAM / HANGAT</text>
            <text x="0" y="-58" textAnchor="middle" fontSize="19" fill="#047857" fontWeight="700">AMAN MASUK KULKAS!</text>

            <rect x="-134" y="2" width="268" height="136" rx="18" fill="#FEF2F2" stroke="#EF4444" strokeWidth="4" />
            <text x="0" y="60" textAnchor="middle" fontSize="22" fill="#991B1B" fontWeight="700">✗ MENDIDIH PANAS</text>
            <text x="0" y="102" textAnchor="middle" fontSize="19" fill="#B91C1C" fontWeight="700">TUNGGU UAP TURUN!</text>
          </g>
        </g>
      )}

      {/* ==================== 5. SOUR SOUP BOOK (SANTAN PECAH & ASAM!) ==================== */}
      {scene === 'sourSoupBook' && (
        <g>
          {/* Curdled Sour Coconut Soup Pot */}
          <g transform={`translate(340, 310) rotate(${wiggle * 0.6})`} filter="url(#paperShadow)">
            <rect x="-175" y="-145" width="350" height="285" rx="34" fill="#FFFDF8" />
            <path d="M-135 -8 Q-135 92 0 92 Q135 92 135 -8 Z" fill="#B91C1C" />
            <ellipse cx="0" cy="-8" rx="135" ry="30" fill="#CA8A04" stroke="#713F12" strokeWidth="5" />
            {/* Curdled spots */}
            <circle cx="-48" cy="-12" r="14" fill="#FEF08A" />
            <circle cx="28" cy="-4" r="18" fill="#FEF08A" />
            <circle cx="-5" cy="-18" r="10" fill="#A3E635" />
            {/* Green Wavy Stink Lines */}
            <path
              d={`M-65 ${-48 - bob} Q-82 -88 -58 -118 M0 ${-54 + bob} Q18 -96 -6 -128 M65 ${-48 - bob} Q80 -88 58 -116`}
              fill="none"
              stroke="#65A30D"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </g>

          {/* Shocked Paper-Cutout Ibu Character */}
          <g transform={`translate(665, 305) rotate(${wiggle2 * 0.7})`} filter="url(#paperShadow)">
            <rect x="-115" y="-175" width="230" height="330" rx="40" fill="#FFFDF8" />
            {/* Cream Hijab Layer */}
            <circle cx="0" cy="-68" r="76" fill="#F3E8D2" />
            <path d="M-74 -32 L74 -32 L64 28 L-64 28 Z" fill="#F3E8D2" />
            {/* Face */}
            <circle cx="0" cy="-64" r="52" fill="#F4C29F" />
            <circle cx="-18" cy="-70" r="7" fill="#1E293B" />
            <circle cx="18" cy="-70" r="7" fill="#1E293B" />
            <ellipse cx="0" cy="-42" rx="14" ry="18" fill="#991B1B" />
            {/* Purple Polka-dot Paper Dress */}
            <rect x="-56" y="24" width="112" height="114" rx="22" fill="#7C3AED" />
            <circle cx="-24" cy="58" r="8" fill="#F5F3FF" />
            <circle cx="22" cy="76" r="8" fill="#F5F3FF" />
            <circle cx="-12" cy="108" r="8" fill="#F5F3FF" />
          </g>
        </g>
      )}

      {/* ==================== 6. RECIPE TRICKS BOOK (3 STEP POP-UPS!) ==================== */}
      {scene === 'recipeTricksBook' && (
        <g>
          {/* Left Page: Focus Pop-Up Illustration */}
          <g transform={`translate(450, 315) rotate(${wiggle * 0.45})`} filter="url(#paperShadow)">
            <rect x="-320" y="-145" width="640" height="275" rx="34" fill="#FFFDF8" />
            {focus === 'shallowBowl' ? (
              <g>
                {/* Wide Shallow Meal-Prep Tray cooling fast! */}
                <rect x="-240" y="-10" width="480" height="74" rx="22" fill="#38BDF8" stroke="#0369A1" strokeWidth="5" />
                <rect x="-215" y="-22" width="430" height="28" rx="12" fill="#FEF08A" />
                <text x="0" y="98" textAnchor="middle" fontSize="24" fill="#0C4A6E" fontWeight="700">
                  WADAH DANGKAL = CEPAT ADEM (&lt;30 MNT!)
                </text>
                {/* Fast escaping steam */}
                {[-140, -45, 45, 140].map((sx, i) => (
                  <path
                    key={i}
                    d={`M${sx} ${-38 - (stepF % 5) * 3} Q${sx - 12} -74 ${sx + 8} -106`}
                    fill="none"
                    stroke="#7DD3FC"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                ))}
              </g>
            ) : focus === 'twoHours' ? (
              <g>
                {/* Paper Clock 2 JAM MAX -> Fridge Arrow */}
                <circle cx="-135" cy="-10" r="82" fill="#FEF3C7" stroke="#D97706" strokeWidth="8" />
                <text x="-135" y="2" textAnchor="middle" fontSize="34" fill="#B45309" fontWeight="700">≤ 2 JAM</text>
                <text x="15" y="8" textAnchor="middle" fontSize="64" fill="#10B981" fontWeight="900">➜</text>
                <rect x="95" y="-92" width="145" height="168" rx="18" fill="#6EE7B7" stroke="#047857" strokeWidth="5" />
                <text x="167" y="4" textAnchor="middle" fontSize="50" fill="#065F46" fontWeight="900">❄</text>
                <text x="0" y="106" textAnchor="middle" fontSize="28" fill="#065F46" fontWeight="900">
                  LANGSUNG MASUK KULKAS!
                </text>
              </g>
            ) : (
              <g>
                {/* Reheat Boiling Pot with bright blue flame! */}
                <rect x="-125" y="-75" width="250" height="122" rx="18" fill="#94A3B8" stroke="#334155" strokeWidth="5" />
                <ellipse cx="0" cy="-75" rx="125" ry="22" fill="#FEF08A" stroke="#CA8A04" strokeWidth="4" />
                {/* Blue flames under pot */}
                {[-75, -25, 25, 75].map((fx, i) => (
                  <path
                    key={i}
                    d={`M${fx - 16} 76 Q${fx} ${36 + (i % 2 === 0 ? bob : -bob)} ${fx + 16} 76 Z`}
                    fill="#3B82F6"
                  />
                ))}
                <text x="0" y="114" textAnchor="middle" fontSize="28" fill="#1D4ED8" fontWeight="900">
                  PANASKAN MENDIDIH MERATA!
                </text>
              </g>
            )}
          </g>
        </g>
      )}

      {/* ==================== 7. BAPAK COMIC TWIST BOOK (LARI KE WC!) ==================== */}
      {scene === 'bapakTwistBook' && (
        <g>
          {/* Running Paper-Cutout Bapak clutching stomach! */}
          <g
            transform={`translate(${240 + progress * 250}, ${300 + Math.abs(bob) * -1.4}) rotate(${8 + wiggle * 1.4})`}
            filter="url(#paperShadow)"
          >
            <rect x="-105" y="-175" width="210" height="325" rx="36" fill="#FFFDF8" />
            {/* Black Paper Peci */}
            <rect x="-56" y="-152" width="112" height="44" rx="6" fill="#18181B" />
            {/* Sweating Shocked Face */}
            <circle cx="0" cy="-78" r="52" fill="#E9B18A" />
            <circle cx="-16" cy="-84" r="7" fill="#18181B" />
            <circle cx="16" cy="-84" r="7" fill="#18181B" />
            {/* Sweat drop */}
            <path d="M40 -104 Q48 -90 40 -82 Q32 -90 40 -104 Z" fill="#38BDF8" />
            <path d="M-16 -56 Q0 -68 16 -56" fill="none" stroke="#7F1D1D" strokeWidth="5" strokeLinecap="round" />
            {/* Mustard Shirt + Swirl on belly */}
            <rect x="-54" y="-18" width="108" height="106" rx="20" fill="#F59E0B" />
            <circle cx="0" cy="36" r="24" fill="none" stroke="#DC2626" strokeWidth="6" strokeDasharray="10 6" />
            {/* Running Legs */}
            <line x1="-22" y1="88" x2={-44 + bob * 3} y2="132" stroke="#1F2937" strokeWidth="18" strokeLinecap="round" />
            <line x1="22" y1="88" x2={44 - bob * 3} y2="132" stroke="#1F2937" strokeWidth="18" strokeLinecap="round" />
          </g>

          {/* Right Page Pop-Up: Paper Bathroom Door ("WC ➜") */}
          <g transform={`translate(725, 290) rotate(${wiggle2 * 0.4})`} filter="url(#paperShadow)">
            <rect x="-112" y="-195" width="224" height="365" rx="28" fill="#FFFDF8" />
            <rect x="-94" y="-178" width="188" height="330" rx="16" fill="#38BDF8" stroke="#0369A1" strokeWidth="5" />
            <rect x="-66" y="-128" width="132" height="72" rx="12" fill="#FFFDF8" stroke="#0369A1" strokeWidth="4" />
            <text x="0" y="-78" textAnchor="middle" fontSize="42" fill="#0369A1" fontWeight="900">WC ➜</text>
            <circle cx="-62" cy="14" r="12" fill="#FFE066" />
          </g>
        </g>
      )}
    </svg>
  );
};
