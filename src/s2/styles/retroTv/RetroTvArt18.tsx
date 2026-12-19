import React from 'react';
import { FONTS } from '../../../design/fonts';
import type { RetroTvSceneKind } from './retroTv.types';

/**
 * Grafis Panggung & Infomercial Episode 18 — Gaya C "Acara Minggu Pagi" (Retro TV 90-an):
 * "Jemuran Musim Hujan Biar Nggak Bau Apek: Kamar Tertutup vs Dekat Kipas Angin!"
 * Semua teks memakai FONTS.signage (Montserrat bold) agar tajam & 100% bebas overlap.
 */
export const RetroTvArt18: React.FC<{
  scene: RetroTvSceneKind;
  focus?:
    | 'both'
    | 'optionA'
    | 'optionB'
    | 'indicatorCheck'
    | 'idleOneMin'
    | 'slowFirstKm'
    | 'spinGap'
    | 'archFan'
    | 'antibacWash';
  frame: number;
  progress: number;
}> = ({ scene, focus = 'both', frame, progress }) => {
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);
  const fanSpin = (frame * 24) % 360;
  const sway = Math.sin(frame * 0.24) * 7;

  return (
    <svg
      viewBox="0 0 920 520"
      style={{ width: 920, height: 520, overflow: 'visible', fontFamily: FONTS.signage }}
    >
      {/* ==================== 1. QUIZ STUDIO 18: KAMAR TERTUTUP (A) vs DEKAT KIPAS (B) ==================== */}
      {scene === 'quizStudio18' && (
        <g>
          {/* Retro TV Studio Spotlights */}
          <polygon points="140,0 320,0 410,520 40,520" fill="#FFE066" opacity="0.08" />
          <polygon points="600,0 780,0 880,520 510,520" fill="#38BDF8" opacity="0.08" />

          {/* LEFT PODIUM A: KAMAR TERTUTUP (Damp & Stinky!) */}
          <g transform="translate(230, 275)" opacity={focus === 'optionB' ? 0.5 : 1}>
            <rect x="-185" y="-200" width="370" height="400" rx="22" fill="#2A1A4A" stroke="#F97316" strokeWidth="7" />
            <rect x="-165" y="-180" width="330" height="54" rx="12" fill="#F97316" />
            <text x="0" y="-145" textAnchor="middle" fontSize="24" fill="#FFFFFF" fontWeight="900">
              A • KAMAR TERTUTUP
            </text>

            {/* Closed rainy room window in background */}
            <rect x="-132" y="-108" width="94" height="92" rx="8" fill="#1E293B" stroke="#64748B" strokeWidth="4" />
            <line x1="-85" y1="-108" x2="-85" y2="-16" stroke="#64748B" strokeWidth="4" />
            <line x1="-132" y1="-62" x2="-38" y2="-62" stroke="#64748B" strokeWidth="4" />
            {/* Falling rain streaks behind closed glass */}
            {[-112, -96, -68, -54].map((rx, i) => (
              <line
                key={i}
                x1={rx}
                y1={-96 + ((frame * 3 + i * 19) % 52)}
                x2={rx - 6}
                y2={-82 + ((frame * 3 + i * 19) % 52)}
                stroke="#38BDF8"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.7"
              />
            ))}

            {/* Wet heavy hanging shirt + dripping drops + green stink waves */}
            <g transform="translate(36, 12)">
              {/* Hanger */}
              <path d="M-46 -62 L0 -88 L46 -62" fill="none" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
              <circle cx="0" cy="-96" r="8" fill="none" stroke="#CBD5E1" strokeWidth="4" />
              {/* Damp Shirt */}
              <path
                d="M-54 -62 L-78 -26 L-50 -10 L-42 -28 L-42 64 L42 64 L42 -28 L50 -10 L78 -26 L54 -62 Z"
                fill="#64748B"
                stroke="#CBD5E1"
                strokeWidth="4"
              />
              {/* Dripping water drops */}
              {[-22, 0, 22].map((dx, i) => (
                <circle
                  key={i}
                  cx={dx}
                  cy={74 + ((frame * 2.2 + i * 16) % 34)}
                  r="5.5"
                  fill="#38BDF8"
                  opacity="0.85"
                />
              ))}
              {/* Green stink waves rising */}
              {[-28, 0, 28].map((wx, i) => (
                <path
                  key={i}
                  d={`M ${wx} ${-16 - ((frame * 1.4 + i * 18) % 36)} q -8 -10 0 -20 q 8 -10 0 -20`}
                  fill="none"
                  stroke="#A3E635"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              ))}
            </g>

            <rect x="-132" y="128" width="264" height="48" rx="12" fill="#DC2626" />
            <text x="0" y="160" textAnchor="middle" fontSize="22" fill="#FFFFFF" fontWeight="900">
              💧 PENGAP &amp; APEK!
            </text>
          </g>

          {/* RIGHT PODIUM B: DEKAT KIPAS ANGIN (Breezy & Fresh!) */}
          <g transform="translate(690, 275)" opacity={focus === 'optionA' ? 0.5 : 1}>
            <rect x="-185" y="-200" width="370" height="400" rx="22" fill="#13384C" stroke="#2BD47D" strokeWidth="7" />
            <rect x="-165" y="-180" width="330" height="54" rx="12" fill="#10B981" />
            <text x="0" y="-145" textAnchor="middle" fontSize="24" fill="#FFFFFF" fontWeight="900">
              B • DEKAT KIPAS
            </text>

            {/* Spinning Retro Electric Fan on left side */}
            <g transform="translate(-88, 22)">
              <rect x="-10" y="34" width="20" height="42" fill="#94A3B8" />
              <rect x="-36" y="72" width="72" height="14" rx="6" fill="#38BDF8" />
              <circle cx="0" cy="0" r="46" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
              <g transform={`rotate(${fanSpin})`}>
                <ellipse cx="0" cy="-22" rx="10" ry="20" fill="#22D3EE" />
                <ellipse cx="0" cy="22" rx="10" ry="20" fill="#22D3EE" />
                <ellipse cx="-22" cy="0" rx="20" ry="10" fill="#38BDF8" />
                <ellipse cx="22" cy="0" rx="20" ry="10" fill="#38BDF8" />
              </g>
              <circle cx="0" cy="0" r="10" fill="#FFE066" />
            </g>

            {/* Wind streamlines blowing right */}
            {[-26, 2, 30].map((wy, i) => (
              <path
                key={i}
                d={`M ${-26 + ((frame * 3 + i * 16) % 24)} ${wy} L ${24 + ((frame * 3 + i * 16) % 24)} ${wy}`}
                stroke="#67E8F9"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.9"
              />
            ))}

            {/* Fluttering fresh bright shirt */}
            <g transform={`translate(76, 12) rotate(${sway * 0.65})`}>
              <path d="M-40 -62 L0 -86 L40 -62" fill="none" stroke="#FFE066" strokeWidth="5" strokeLinecap="round" />
              <path
                d="M-46 -62 L-66 -28 L-42 -14 L-36 -28 L-36 58 L36 58 L36 -28 L42 -14 L66 -28 L46 -62 Z"
                fill="#34D399"
                stroke="#FFFFFF"
                strokeWidth="4"
              />
              {/* Fresh sparkles */}
              <circle cx="-54" cy="-74" r={6 + pulse * 3} fill="#FFE066" />
              <circle cx="56" cy="48" r={5 + (1 - pulse) * 3} fill="#A5F3FC" />
            </g>

            <rect x="-132" y="128" width="264" height="48" rx="12" fill="#059669" />
            <text x="0" y="160" textAnchor="middle" fontSize="22" fill="#FFFFFF" fontWeight="900">
              💨 CEPAT KERING!
            </text>
          </g>
        </g>
      )}

      {/* ==================== 2. HUMIDITY TRAP (85% RH MORAXELLA) vs FAN AIRFLOW (3× FASTER!) ==================== */}
      {scene === 'humidityTrapTv18' && (
        <g>
          {/* Left Card: Kamar Tertutup = Udara Jenuh >80% RH + Bakteri Moraxella */}
          <g transform="translate(230, 265)">
            <rect x="-195" y="-205" width="390" height="410" rx="18" fill="#2A163B" stroke="#F97316" strokeWidth="6" />
            <rect x="-175" y="-185" width="350" height="54" rx="10" fill="#EA580C" />
            <text x="0" y="-150" textAnchor="middle" fontSize="24" fill="#FFFFFF" fontWeight="900">
              KAMAR TERTUTUP
            </text>

            {/* Hygrometer Meter spiking to 85% */}
            <circle cx="0" cy="-22" r="78" fill="#18181B" stroke="#F97316" strokeWidth="7" />
            <circle
              cx="0"
              cy="-22"
              r="62"
              fill="none"
              stroke="#EF4444"
              strokeWidth="12"
              strokeDasharray={`${Math.round((0.55 + progress * 0.35) * 390)} 390`}
              transform="rotate(-90 0 -22)"
            />
            <text x="0" y="-24" textAnchor="middle" fontSize="30" fill="#FFE066" fontWeight="900">
              &gt;80%
            </text>
            <text x="0" y="6" textAnchor="middle" fontSize="12.5" fill="#FCA5A5" fontWeight="800">
              LEMBAP JENUH!
            </text>

            {/* Cute grumpy green Moraxella bacteria blobs */}
            {[
              [-112, -32],
              [112, -14],
              [96, 48],
            ].map(([bx, by], i) => (
              <g key={i} transform={`translate(${bx}, ${by + Math.sin(frame * 0.25 + i) * 6})`}>
                <circle cx="0" cy="0" r="20" fill="#84CC16" stroke="#ECFCCB" strokeWidth="3" />
                <circle cx="-6" cy="-3" r="3" fill="#1A2E05" />
                <circle cx="6" cy="-3" r="3" fill="#1A2E05" />
              </g>
            ))}

            <text x="0" y="104" textAnchor="middle" fontSize="23" fill="#FFE066" fontWeight="900">
              Uap Air Terperangkap!
            </text>
            <text x="0" y="144" textAnchor="middle" fontSize="20" fill="#FCA5A5" fontWeight="800">
              Bakteri Moraxella Pesta!
            </text>
          </g>

          {/* Right Card: Kipas Angin = Lapisan Uap Disapu 3x Lebih Cepat! */}
          <g transform="translate(690, 265)">
            <rect x="-195" y="-205" width="390" height="410" rx="18" fill="#0C2D48" stroke="#22D3EE" strokeWidth="7" />
            <rect x="-175" y="-185" width="350" height="54" rx="10" fill="#0EA5E9" />
            <text x="0" y="-150" textAnchor="middle" fontSize="24" fill="#FFFFFF" fontWeight="900">
              ALIRAN KIPAS ANGIN
            </text>

            {/* Animated Fan + High-Speed Cyan Air Tunnel */}
            <g transform="translate(-85, -24)">
              <circle cx="0" cy="0" r="52" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
              <g transform={`rotate(${fanSpin})`}>
                <ellipse cx="0" cy="-24" rx="11" ry="22" fill="#22D3EE" />
                <ellipse cx="0" cy="24" rx="11" ry="22" fill="#22D3EE" />
                <ellipse cx="-24" cy="0" rx="22" ry="11" fill="#38BDF8" />
                <ellipse cx="24" cy="0" rx="22" ry="11" fill="#38BDF8" />
              </g>
              <circle cx="0" cy="0" r="10" fill="#FFE066" />
            </g>

            {/* 3x Faster Speed Badge */}
            <rect x="4" y="-76" width="152" height="104" rx="18" fill="#065F46" stroke="#4ADE80" strokeWidth="5" />
            <text x="80" y="-26" textAnchor="middle" fontSize="42" fill="#FFE066" fontWeight="900">
              3×
            </text>
            <text x="80" y="8" textAnchor="middle" fontSize="18" fill="#A7F3D0" fontWeight="900">
              LEBIH CEPAT!
            </text>

            <text x="0" y="104" textAnchor="middle" fontSize="23" fill="#6DF2B8" fontWeight="900">
              Lapisan Uap Disapu!
            </text>
            <text x="0" y="144" textAnchor="middle" fontSize="20" fill="#E0F2FE" fontWeight="800">
              Kering Sebelum Bau Muncul ✓
            </text>
          </g>
        </g>
      )}

      {/* ==================== 3. BACTERIA >5 HOUR TIMER & MULTIPLICATION DIAGRAM ==================== */}
      {scene === 'bacteriaTimerTv18' && (
        <g transform="translate(460, 260)">
          <rect x="-410" y="-210" width="820" height="420" rx="24" fill="#0B2239" stroke="#38BDF8" strokeWidth="7" />

          {/* Left: >5 Jam Damp Clock Gauge */}
          <g transform="translate(-205, 0)">
            <circle cx="0" cy="-22" r="108" fill="#1E1B4B" stroke="#FFE066" strokeWidth="8" />
            <circle
              cx="0"
              cy="-22"
              r="86"
              fill="none"
              stroke="#EF4444"
              strokeWidth="16"
              strokeDasharray={`${Math.round(progress * 540)} 540`}
              transform="rotate(-90 0 -22)"
            />
            <text x="0" y="-24" textAnchor="middle" fontSize="31" fill="#FFE066" fontWeight="900">
              &gt; 5 JAM
            </text>
            <text x="0" y="12" textAnchor="middle" fontSize="14" fill="#FCA5A5" fontWeight="800">
              MASIH LEMBAP!
            </text>
            <text x="0" y="138" textAnchor="middle" fontSize="24" fill="#FFFFFF" fontWeight="900">
              BATAS AMAN KAIN BASAH
            </text>
          </g>

          {/* Right: Fabric Fiber Zoom with Multiplying Moraxella + Stink Gas */}
          <g transform="translate(175, 0)">
            <rect x="-155" y="-128" width="310" height="215" rx="18" fill="#1E293B" stroke="#A3E635" strokeWidth="5" />
            {/* Woven fabric lines */}
            {[-90, -30, 30, 90].map((fx) => (
              <line key={fx} x1={fx} y1="-120" x2={fx} y2="78" stroke="#334155" strokeWidth="8" />
            ))}
            {[-75, -20, 35].map((fy) => (
              <line key={fy} x1="-145" y1={fy} x2="145" y2={fy} stroke="#475569" strokeWidth="8" />
            ))}
            {/* Multiplying lime-green bacteria popping in */}
            {[
              [-95, -55, 0.0],
              [-25, -75, 0.14],
              [55, -62, 0.25],
              [-70, 12, 0.38],
              [12, -8, 0.5],
              [92, 18, 0.62],
              [-15, 48, 0.72],
            ].map(([mx, my, thr], i) => {
              const vis = progress >= thr ? 1 : 0;
              return (
                <g
                  key={i}
                  transform={`translate(${mx}, ${my + Math.sin(frame * 0.3 + i) * 4}) scale(${vis})`}
                >
                  <circle cx="0" cy="0" r="19" fill="#84CC16" stroke="#F7FEE7" strokeWidth="3" />
                  <circle cx="-5" cy="-3" r="3" fill="#1A2E05" />
                  <circle cx="5" cy="-3" r="3" fill="#1A2E05" />
                </g>
              );
            })}
            <text x="0" y="138" textAnchor="middle" fontSize="22" fill="#A3E635" fontWeight="900">
              JUTAAN BAKTERI + GAS APEK!
            </text>
          </g>
        </g>
      )}

      {/* ==================== 4. BREAKING ALERT: JAMUR HITAM TEMBOK & PERNAPASAN ==================== */}
      {scene === 'moldAlertTv18' && (
        <g transform="translate(460, 260)">
          <rect x="-410" y="-210" width="820" height="420" rx="24" fill="#2D1220" stroke="#FF5A5F" strokeWidth="7" />

          {/* Left: Black Mold on Bedroom Wall */}
          <g transform="translate(-205, 10)">
            <rect x="-150" y="-155" width="300" height="285" rx="18" fill="#18181B" stroke="#F97316" strokeWidth="5" />
            <text x="0" y="-114" textAnchor="middle" fontSize="24" fill="#FFE066" fontWeight="900">
              JAMUR TEMBOK
            </text>
            {/* Bedroom wall tile with spreading dark mold patches */}
            <rect x="-108" y="-84" width="216" height="136" rx="12" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="4" />
            {[
              [-55, -38, 22],
              [-28, -50, 16],
              [42, 8, 24],
              [68, -14, 15],
              [-10, 16, 18],
            ].map(([sx, sy, sr], i) => (
              <circle
                key={i}
                cx={sx}
                cy={sy}
                r={sr * (0.65 + progress * 0.45)}
                fill="#1E293B"
                opacity="0.88"
              />
            ))}
            <text x="0" y="96" textAnchor="middle" fontSize="15.5" fill="#FCA5A5" fontWeight="800">
              SPORA TUMBUH DI DINDING!
            </text>
          </g>

          {/* Right: Respiratory / Allergy Risk */}
          <g transform="translate(205, 10)">
            <rect x="-150" y="-155" width="300" height="285" rx="18" fill="#18181B" stroke="#EF4444" strokeWidth="5" />
            <text x="0" y="-114" textAnchor="middle" fontSize="24" fill="#F87171" fontWeight="900">
              PERNAPASAN
            </text>
            {/* Stylized Lungs with warning spores */}
            <g transform="translate(0, -14)">
              <rect x="-8" y="-66" width="16" height="52" rx="6" fill="#CBD5E1" />
              <path d="M-12 -32 C-68 -32 -78 42 -26 52 C-8 56 -10 18 -12 -32 Z" fill="#FB7185" stroke="#FECDD3" strokeWidth="4" />
              <path d="M12 -32 C68 -32 78 42 26 52 C8 56 10 18 12 -32 Z" fill="#FB7185" stroke="#FECDD3" strokeWidth="4" />
              {/* Floating spores */}
              {[-45, 0, 48].map((px, i) => (
                <circle
                  key={i}
                  cx={px}
                  cy={-30 + ((frame * 1.8 + i * 24) % 68)}
                  r="6"
                  fill="#A3E635"
                  opacity={0.7 + pulse * 0.3}
                />
              ))}
            </g>
            <text x="0" y="96" textAnchor="middle" fontSize="15" fill="#CBD5E1" fontWeight="800">
              PICU ALERGI &amp; KAMAR PENGAP!
            </text>
          </g>
        </g>
      )}

      {/* ==================== 5. 3 TRIK ANTI APEK INFOMERCIAL BOARD ==================== */}
      {scene === 'tipsLaundryTv18' && (
        <g transform="translate(460, 265)">
          <rect x="-410" y="-185" width="820" height="360" rx="24" fill="#0F2942" stroke="#FFE066" strokeWidth="7" />

          {focus === 'spinGap' ? (
            <g>
              {/* Washing machine SPIN drum */}
              <g transform="translate(-210, -15)">
                <rect x="-82" y="-88" width="164" height="170" rx="18" fill="#E2E8F0" stroke="#38BDF8" strokeWidth="6" />
                <circle cx="0" cy="8" r="52" fill="#0F172A" stroke="#0EA5E9" strokeWidth="7" />
                <g transform={`rotate(${fanSpin * 1.3})`}>
                  <path d="M-28 0 A28 28 0 0 1 28 0" fill="none" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
                  <path d="M28 0 A28 28 0 0 1 -28 0" fill="none" stroke="#FFE066" strokeWidth="8" strokeLinecap="round" />
                </g>
                <text x="0" y="-56" textAnchor="middle" fontSize="22" fill="#0F172A" fontWeight="900">
                  MODE SPIN
                </text>
              </g>

              <text x="-60" y="4" textAnchor="middle" fontSize="54" fill="#2BD47D" fontWeight="900">
                ➜
              </text>

              {/* Two hangers spaced 5 CM apart */}
              <g transform="translate(155, -18)">
                <line x1="-150" y1="-68" x2="150" y2="-68" stroke="#CBD5E1" strokeWidth="7" strokeLinecap="round" />
                {/* Shirt 1 */}
                <rect x="-126" y="-50" width="84" height="114" rx="12" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="4" />
                {/* 5 CM gap indicator */}
                <line x1="-34" y1="8" x2="34" y2="8" stroke="#FFE066" strokeWidth="6" />
                <rect x="-36" y="-32" width="72" height="32" rx="8" fill="#FFE066" />
                <text x="0" y="-9" textAnchor="middle" fontSize="20" fill="#0F172A" fontWeight="900">
                  5 CM
                </text>
                {/* Shirt 2 */}
                <rect x="42" y="-50" width="84" height="114" rx="12" fill="#34D399" stroke="#FFFFFF" strokeWidth="4" />
              </g>

              <text x="0" y="132" textAnchor="middle" fontSize="25" fill="#FFE066" fontWeight="900">
                PERAS EKSTRA + BERI JARAK MINIMAL 5 CM!
              </text>
            </g>
          ) : focus === 'archFan' ? (
            <g>
              {/* Arch Hanging Pattern (Pola Lengkungan): Long outside, short middle! */}
              <g transform="translate(-75, -24)">
                <line x1="-225" y1="-82" x2="225" y2="-82" stroke="#CBD5E1" strokeWidth="7" strokeLinecap="round" />
                {/* Left Long Pants */}
                <rect x="-200" y="-66" width="66" height="148" rx="10" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="4" />
                {/* Middle-Left Short Shirt */}
                <rect x="-112" y="-66" width="66" height="92" rx="10" fill="#34D399" stroke="#FFFFFF" strokeWidth="4" />
                {/* Center Shortest Tee */}
                <rect x="-24" y="-66" width="66" height="66" rx="10" fill="#FFE066" stroke="#FFFFFF" strokeWidth="4" />
                {/* Middle-Right Short Shirt */}
                <rect x="64" y="-66" width="66" height="92" rx="10" fill="#34D399" stroke="#FFFFFF" strokeWidth="4" />
                {/* Right Long Pants */}
                <rect x="152" y="-66" width="66" height="148" rx="10" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="4" />
                {/* Arch Air Tunnel Arrow */}
                <path
                  d="M-112 64 Q8 14 128 64"
                  fill="none"
                  stroke="#67E8F9"
                  strokeWidth="6"
                  strokeDasharray="12 8"
                />
                <text x="8" y="80" textAnchor="middle" fontSize="19" fill="#67E8F9" fontWeight="900">
                  TEROWONGAN ANGIN ✓
                </text>
              </g>

              {/* Spinning Fan on Right */}
              <g transform="translate(275, -10)">
                <circle cx="0" cy="0" r="56" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
                <g transform={`rotate(${fanSpin})`}>
                  <ellipse cx="0" cy="-26" rx="11" ry="24" fill="#22D3EE" />
                  <ellipse cx="0" cy="26" rx="11" ry="24" fill="#22D3EE" />
                  <ellipse cx="-26" cy="0" rx="24" ry="11" fill="#38BDF8" />
                  <ellipse cx="26" cy="0" rx="24" ry="11" fill="#38BDF8" />
                </g>
                <circle cx="0" cy="0" r="10" fill="#FFE066" />
              </g>

              <text x="0" y="132" textAnchor="middle" fontSize="24" fill="#FFE066" fontWeight="900">
                POLA LENGKUNGAN + KIPAS + JENDELA TERBUKA!
              </text>
            </g>
          ) : (
            <g>
              {/* Antibacterial Detergent + Kitchen Vinegar Reset */}
              <g transform="translate(-155, -18)">
                <rect x="-90" y="-78" width="180" height="148" rx="20" fill="#065F46" stroke="#4ADE80" strokeWidth="6" />
                <text x="0" y="-22" textAnchor="middle" fontSize="24" fill="#FFE066" fontWeight="900">
                  DETERGEN
                </text>
                <text x="0" y="14" textAnchor="middle" fontSize="22" fill="#FFFFFF" fontWeight="900">
                  ANTIBAKTERI
                </text>
                <text x="0" y="50" textAnchor="middle" fontSize="22" fill="#4ADE80" fontWeight="900">
                  ✓ BERSIH
                </text>
              </g>

              <text x="0" y="-4" textAnchor="middle" fontSize="42" fill="#FFE066" fontWeight="900">
                ATAU
              </text>

              <g transform="translate(155, -18)">
                <rect x="-90" y="-78" width="180" height="148" rx="20" fill="#1E3A8A" stroke="#38BDF8" strokeWidth="6" />
                <text x="0" y="-22" textAnchor="middle" fontSize="24" fill="#FFE066" fontWeight="900">
                  RENDAM
                </text>
                <text x="0" y="14" textAnchor="middle" fontSize="22" fill="#FFFFFF" fontWeight="900">
                  CUKA DAPUR
                </text>
                <text x="0" y="50" textAnchor="middle" fontSize="22" fill="#67E8F9" fontWeight="900">
                  ✓ BEBAS BAU
                </text>
              </g>

              <text x="0" y="132" textAnchor="middle" fontSize="24" fill="#FFE066" fontWeight="900">
                BAJU TELANJUR APEK? TUNTASKAN BAKTERINYA!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== 6. BAPAK BLOOPER TWIST TV (KIPAS NO. 3 -> KAUS KAKI DI SOTO IBU!) ==================== */}
      {scene === 'bapakTwistTv18' && (
        <g transform="translate(460, 260)">
          <rect x="-410" y="-210" width="820" height="420" rx="24" fill="#2E1C47" stroke="#FFE066" strokeWidth="7" />

          {/* Left: Bapak + Turbo Fan No. 3 */}
          <g transform="translate(-235, 25)">
            {/* Bapak with peci */}
            <rect x="-86" y="-148" width="76" height="30" rx="6" fill="#18181B" />
            <circle cx="-48" cy="-94" r="36" fill="#E9B18A" />
            <circle cx="-58" cy="-98" r="4.5" fill="#18181B" />
            <circle cx="-38" cy="-98" r="4.5" fill="#18181B" />
            <path d="M-58 -82 Q-48 -72 -38 -82" fill="none" stroke="#18181B" strokeWidth="4" strokeLinecap="round" />
            <rect x="-82" y="-52" width="68" height="82" rx="16" fill="#F59E0B" />

            {/* Turbo Fan No. 3 */}
            <g transform="translate(52, -26)">
              <circle cx="0" cy="0" r="46" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
              <g transform={`rotate(${fanSpin * 2.2})`}>
                <ellipse cx="0" cy="-22" rx="10" ry="20" fill="#22D3EE" />
                <ellipse cx="0" cy="22" rx="10" ry="20" fill="#22D3EE" />
                <ellipse cx="-22" cy="0" rx="20" ry="10" fill="#38BDF8" />
                <ellipse cx="22" cy="0" rx="20" ry="10" fill="#38BDF8" />
              </g>
              <rect x="-34" y="54" width="68" height="28" rx="8" fill="#EF4444" />
              <text x="0" y="74" textAnchor="middle" fontSize="18" fill="#FFFFFF" fontWeight="900">
                NO. 3!
              </text>
            </g>
            <text x="0" y="114" textAnchor="middle" fontSize="22" fill="#FFE066" fontWeight="900">
              BAPAK: GAS KIPAS!
            </text>
          </g>

          {/* Center Flying Striped Sock Trajectory! */}
          <g
            transform={`translate(${-75 + progress * 210}, ${-65 - Math.sin(progress * Math.PI) * 85}) rotate(${progress * 320})`}
          >
            <path
              d="M-24 -28 L8 -28 L8 6 L34 16 C40 24 32 36 20 34 L-24 20 Z"
              fill="#F8FAFC"
              stroke="#EC4899"
              strokeWidth="5"
            />
            <line x1="-22" y1="-12" x2="6" y2="-12" stroke="#3B82F6" strokeWidth="6" />
          </g>

          {/* Right: Ibu's Soto Bowl + Shocked Bubble */}
          <g transform="translate(215, 25)">
            {/* Speech bubble */}
            <rect x="-142" y="-175" width="284" height="50" rx="12" fill="#EF4444" />
            <text x="0" y="-142" textAnchor="middle" fontSize="21" fill="#FFFFFF" fontWeight="900">
              KAUS KAKI DI SOTO?!
            </text>

            {/* Yellow Soto Soup Splash */}
            {[-46, 0, 48].map((sx, i) => (
              <circle
                key={i}
                cx={sx}
                cy={-52 - Math.abs(Math.sin(frame * 0.35 + i)) * 26}
                r="10"
                fill="#FACC15"
              />
            ))}
            {/* Soto Bowl */}
            <path d="M-92 -24 L92 -24 C84 44 48 64 0 64 C-48 64 -84 44 -92 -24 Z" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="6" />
            <ellipse cx="0" cy="-24" rx="88" ry="18" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
            <text x="0" y="28" textAnchor="middle" fontSize="22" fill="#0F172A" fontWeight="900">
              SOTO IBU
            </text>

            <text x="0" y="114" textAnchor="middle" fontSize="22" fill="#FCA5A5" fontWeight="900">
              DRAMA MEJA MAKAN!
            </text>
          </g>
        </g>
      )}
    </svg>
  );
};
