import React from 'react';
import { FONTS } from '../../../design/fonts';
import type { RetroTvSceneKind, RetroTvShot } from './retroTv.types';

/**
 * Grafis Panggung & Infomercial Acara TV Minggu Pagi 90-an (Bold Retro Vector SVG).
 * Semua label menggunakan Montserrat bold — kontras total dari Voxel Game & Papercraft!
 */
export const RetroTvArt: React.FC<{
  scene: RetroTvSceneKind;
  focus?: RetroTvShot['focus'];
  frame: number;
  progress: number;
}> = ({ scene, focus = 'both', frame, progress }) => {
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);
  const vibrate = Math.sin(frame * 0.85) * 3;
  const spin = (frame * 14) % 360;

  return (
    <svg
      viewBox="0 0 920 520"
      style={{ width: 920, height: 520, overflow: 'visible', fontFamily: FONTS.signage }}
    >
      {/* ==================== 1. QUIZ STUDIO: 10 MENIT (A) vs 1-2 MENIT (B) ==================== */}
      {scene === 'quizStudio' && (
        <g>
          {/* Retro TV Studio Spotlight Beams */}
          <polygon points="140,0 320,0 410,520 40,520" fill="#FFE066" opacity="0.08" />
          <polygon points="600,0 780,0 880,520 510,520" fill="#38BDF8" opacity="0.08" />

          {/* LEFT PODIUM A: 10 MENIT PENUH (Smoky Exhaust!) */}
          <g transform="translate(230, 275)" opacity={focus === 'optionB' ? 0.52 : 1}>
            <rect x="-185" y="-200" width="370" height="400" rx="22" fill="#2A1A4A" stroke="#F97316" strokeWidth="7" />
            {/* Header Strip A */}
            <rect x="-165" y="-180" width="330" height="54" rx="12" fill="#F97316" />
            <text x="0" y="-144" textAnchor="middle" fontSize="28" fill="#FFFFFF" fontWeight="900">
              A • 10 MENIT
            </text>
            {/* Retro Vector Scooter Vibrating + Gray Smoke Puffs */}
            <g transform={`translate(0, ${22 + vibrate * 0.6})`}>
              {/* Thick exhaust smoke puffs */}
              {[0, 1, 2].map((i) => {
                const t = ((frame * 0.04 + i * 0.33) % 1);
                return (
                  <circle
                    key={i}
                    cx={-105 - t * 55}
                    cy={34 - t * 65}
                    r={14 + t * 22}
                    fill="#94A3B8"
                    opacity={(1 - t) * 0.75}
                  />
                );
              })}
              {/* Wheels */}
              <circle cx="-68" cy="52" r="32" fill="#1E293B" stroke="#CBD5E1" strokeWidth="6" />
              <circle cx="72" cy="52" r="32" fill="#1E293B" stroke="#CBD5E1" strokeWidth="6" />
              {/* Scooter Body */}
              <path d="M-92 38 L-65 -14 L18 -14 L46 -64 L78 -64 L62 38 Z" fill="#FB923C" stroke="#FFFFFF" strokeWidth="5" />
              <rect x="-60" y="-26" width="66" height="18" rx="8" fill="#1E293B" />
              {/* Headlight */}
              <circle cx="80" cy="-48" r="14" fill="#FFE066" />
              {/* Exhaust pipe */}
              <rect x="-112" y="34" width="36" height="12" rx="5" fill="#64748B" />
            </g>
            {/* Red Clock Badge */}
            <rect x="-120" y="128" width="240" height="48" rx="12" fill="#DC2626" />
            <text x="0" y="160" textAnchor="middle" fontSize="24" fill="#FFFFFF" fontWeight="900">
              ⏱ 10:00 DIAM!
            </text>
          </g>

          {/* RIGHT PODIUM B: 1–2 MENIT (Clean EFI Ready!) */}
          <g transform="translate(690, 275)" opacity={focus === 'optionA' ? 0.52 : 1}>
            <rect x="-185" y="-200" width="370" height="400" rx="22" fill="#13384C" stroke="#2BD47D" strokeWidth="7" />
            <rect x="-165" y="-180" width="330" height="54" rx="12" fill="#10B981" />
            <text x="0" y="-144" textAnchor="middle" fontSize="28" fill="#FFFFFF" fontWeight="900">
              B • 1–2 MENIT
            </text>
            {/* Clean Modern Injection Scooter */}
            <g transform="translate(0, 22)">
              {/* Speed sparkles */}
              <circle cx="-112" cy="-22" r={8 + pulse * 4} fill="#FFE066" />
              <circle cx="110" cy="-42" r={7 + (1 - pulse) * 4} fill="#38BDF8" />
              {/* Wheels */}
              <circle cx="-68" cy="52" r="32" fill="#1E293B" stroke="#CBD5E1" strokeWidth="6" />
              <circle cx="72" cy="52" r="32" fill="#1E293B" stroke="#CBD5E1" strokeWidth="6" />
              {/* Sleek Cyan-Teal Scooter Body */}
              <path d="M-92 38 L-65 -14 L18 -14 L46 -64 L78 -64 L62 38 Z" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="5" />
              <rect x="-60" y="-26" width="66" height="18" rx="8" fill="#0F172A" />
              <circle cx="80" cy="-48" r="14" fill="#A5F3FC" />
              {/* EFI Ready Pill */}
              <rect x="-46" y="-82" width="110" height="34" rx="10" fill="#2BD47D" />
              <text x="9" y="-58" textAnchor="middle" fontSize="22" fill="#064E3B" fontWeight="900">
                EFI ✓
              </text>
            </g>
            <rect x="-125" y="128" width="250" height="48" rx="12" fill="#059669" />
            <text x="0" y="160" textAnchor="middle" fontSize="24" fill="#FFFFFF" fontWeight="900">
              ⚡ SIAP JALAN!
            </text>
          </g>
        </g>
      )}

      {/* ==================== 2. CARBURETOR (90s B&W) vs INJECTION ECU (COLOR!) ==================== */}
      {scene === 'carbVsInjection' && (
        <g>
          {/* Left Retro Monochrome Card: 90s Carburetor */}
          <g transform="translate(230, 265)">
            <rect x="-195" y="-205" width="390" height="410" rx="18" fill="#334155" stroke="#94A3B8" strokeWidth="6" />
            <rect x="-175" y="-185" width="350" height="54" rx="10" fill="#475569" />
            <text x="0" y="-149" textAnchor="middle" fontSize="26" fill="#E2E8F0" fontWeight="900">
              ERA 90-AN: KARBURATOR
            </text>
            {/* Vintage Mechanical Gear & Choke Valve */}
            <g transform={`translate(0, -15) rotate(${spin * 0.4})`}>
              <circle cx="0" cy="0" r="68" fill="#64748B" stroke="#E2E8F0" strokeWidth="8" strokeDasharray="18 10" />
              <circle cx="0" cy="0" r="32" fill="#1E293B" />
            </g>
            <text x="0" y="102" textAnchor="middle" fontSize="26" fill="#F1F5F9" fontWeight="800">
              Bensin Masih Manual
            </text>
            <text x="0" y="146" textAnchor="middle" fontSize="24" fill="#CBD5E1" fontWeight="700">
              Butuh Panas Lama
            </text>
          </g>

          {/* Right Neon Modern Card: Injection ECU */}
          <g transform="translate(690, 265)">
            <rect x="-195" y="-205" width="390" height="410" rx="18" fill="#0C2D48" stroke="#22D3EE" strokeWidth="7" />
            <rect x="-175" y="-185" width="350" height="54" rx="10" fill="#0EA5E9" />
            <text x="0" y="-149" textAnchor="middle" fontSize="26" fill="#FFFFFF" fontWeight="900">
              MODERN: INJEKSI (ECU)
            </text>
            {/* Glowing ECU Microchip */}
            <g transform="translate(0, -15)">
              <rect x="-66" y="-66" width="132" height="132" rx="18" fill="#1E293B" stroke="#38BDF8" strokeWidth="6" />
              <rect x="-46" y="-46" width="92" height="92" rx="12" fill="#0284C7" opacity={0.75 + pulse * 0.25} />
              <text x="0" y="10" textAnchor="middle" fontSize="34" fill="#FFE066" fontWeight="900">
                ECU
              </text>
              {/* Microchip pins */}
              {[-36, 0, 36].map((p) => (
                <g key={p}>
                  <rect x={p - 5} y="-84" width="10" height="18" fill="#FFE066" />
                  <rect x={p - 5} y="66" width="10" height="18" fill="#FFE066" />
                  <rect x="-84" y={p - 5} width="18" height="10" fill="#FFE066" />
                  <rect x="66" y={p - 5} width="18" height="10" fill="#FFE066" />
                </g>
              ))}
            </g>
            <text x="0" y="102" textAnchor="middle" fontSize="26" fill="#6DF2B8" fontWeight="900">
              Semprotan Presisi!
            </text>
            <text x="0" y="146" textAnchor="middle" fontSize="24" fill="#E0F2FE" fontWeight="700">
              Stabil Sejak Detik 1 ✓
            </text>
          </g>
        </g>
      )}

      {/* ==================== 3. ECU & 30-SECOND OIL CIRCULATION DIAGRAM ==================== */}
      {scene === 'ecuEngineDiag' && (
        <g transform="translate(460, 260)">
          <rect x="-410" y="-210" width="820" height="420" rx="24" fill="#0B2239" stroke="#38BDF8" strokeWidth="7" />
          {/* Left: Oil Pump Gauge */}
          <g transform="translate(-210, 0)">
            <circle cx="0" cy="-22" r="108" fill="#13384C" stroke="#FFE066" strokeWidth="8" />
            <circle
              cx="0"
              cy="-22"
              r="86"
              fill="none"
              stroke="#2BD47D"
              strokeWidth="16"
              strokeDasharray={`${Math.round(progress * 540)} 540`}
              transform="rotate(-90 0 -22)"
            />
            <text x="0" y="-26" textAnchor="middle" fontSize="38" fill="#FFE066" fontWeight="900">
              30 DTK
            </text>
            <text x="0" y="14" textAnchor="middle" fontSize="18" fill="#A5F3FC" fontWeight="800">
              OLI MERATA!
            </text>
            <text x="0" y="138" textAnchor="middle" fontSize="26" fill="#FFFFFF" fontWeight="900">
              POMPA OLI OTOMATIS
            </text>
          </g>

          {/* Right: Animated Golden Oil Flow Pipes into Engine Cylinder */}
          <g transform="translate(175, 0)">
            <rect x="-150" y="-128" width="300" height="215" rx="18" fill="#1E293B" stroke="#94A3B8" strokeWidth="5" />
            {/* Moving Piston */}
            <rect
              x="-52"
              y={-60 + Math.sin(frame * 0.45) * 32}
              width="104"
              height="68"
              rx="10"
              fill="#CBD5E1"
              stroke="#38BDF8"
              strokeWidth="5"
            />
            {/* Golden oil drops spraying around */}
            {[-95, -55, 55, 95].map((ox, i) => (
              <circle
                key={i}
                cx={ox}
                cy={40 - ((frame * 4 + i * 28) % 130)}
                r="11"
                fill="#FACC15"
              />
            ))}
            <text x="0" y="138" textAnchor="middle" fontSize="26" fill="#6DF2B8" fontWeight="900">
              MESIN SUDAH TERLUMASI ✓
            </text>
          </g>
        </g>
      )}

      {/* ==================== 4. WASTE METER TV (BBM TERBUANG + KERAK BUSI!) ==================== */}
      {scene === 'wasteMeterTv' && (
        <g transform="translate(460, 260)">
          <rect x="-410" y="-210" width="820" height="420" rx="24" fill="#2D1220" stroke="#FF5A5F" strokeWidth="7" />
          {/* Left: Fuel Tank Gauge Dropping */}
          <g transform="translate(-205, 10)">
            <rect x="-150" y="-155" width="300" height="285" rx="18" fill="#18181B" stroke="#F97316" strokeWidth="5" />
            <text x="0" y="-112" textAnchor="middle" fontSize="26" fill="#FFE066" fontWeight="900">
              TANGKI BENSIN
            </text>
            {/* Fuel Bar emptying */}
            <rect x="-112" y="-76" width="224" height="58" rx="10" fill="#334155" />
            <rect
              x="-106"
              y="-70"
              width={Math.max(24, 212 * (1 - progress * 0.72))}
              height="46"
              rx="8"
              fill={progress > 0.5 ? '#EF4444' : '#F97316'}
            />
            <text x="0" y="34" textAnchor="middle" fontSize="27" fill="#FF6B6B" fontWeight="900">
              0 METER JALAN
            </text>
            <text x="0" y="80" textAnchor="middle" fontSize="18" fill="#FCA5A5" fontWeight="800">
              BBM TERBAKAR PERCUMA!
            </text>
          </g>

          {/* Right: Carbon Soot on Spark Plug + Garage Smoke */}
          <g transform="translate(205, 10)">
            <rect x="-150" y="-155" width="300" height="285" rx="18" fill="#18181B" stroke="#94A3B8" strokeWidth="5" />
            <text x="0" y="-112" textAnchor="middle" fontSize="26" fill="#F87171" fontWeight="900">
              KERAK KARBON
            </text>
            {/* Spark Plug Illustration */}
            <rect x="-24" y="-82" width="48" height="92" rx="8" fill="#E2E8F0" />
            <rect x="-34" y="6" width="68" height="28" rx="6" fill="#64748B" />
            <rect x="-18" y="34" width="36" height="32" rx="4" fill="#1C1917" stroke="#EF4444" strokeWidth="4" />
            {/* Dark soot puffs */}
            {[-65, 65].map((sx, i) => (
              <circle
                key={i}
                cx={sx}
                cy={12 - ((frame * 2.5 + i * 35) % 75)}
                r={16 + i * 4}
                fill="#64748B"
                opacity="0.7"
              />
            ))}
            <text x="0" y="102" textAnchor="middle" fontSize="17" fill="#CBD5E1" fontWeight="800">
              BUSI KOTOR &amp; GARASI PENGAP!
            </text>
          </g>
        </g>
      )}

      {/* ==================== 5. TIPS CHECKLIST TV (3 ATURAN EMAS!) ==================== */}
      {scene === 'tipsChecklistTv' && (
        <g transform="translate(460, 265)">
          <rect x="-410" y="-185" width="820" height="360" rx="24" fill="#0F2942" stroke="#FFE066" strokeWidth="7" />
          {focus === 'indicatorCheck' ? (
            <g>
              <circle cx="-185" cy="-15" r="88" fill="#1E293B" stroke="#FACC15" strokeWidth="8" />
              <text x="-185" y="-22" textAnchor="middle" fontSize="34" fill={pulse > 0.5 ? '#FACC15' : '#475569'} fontWeight="900">
                EFI
              </text>
              <text x="-185" y="22" textAnchor="middle" fontSize="22" fill="#94A3B8" fontWeight="800">
                CEK MATI
              </text>
              <text x="0" y="4" textAnchor="middle" fontSize="64" fill="#2BD47D" fontWeight="900">
                ➜
              </text>
              <rect x="85" y="-85" width="240" height="140" rx="22" fill="#10B981" stroke="#FFFFFF" strokeWidth="6" />
              <text x="205" y="-4" textAnchor="middle" fontSize="38" fill="#FFFFFF" fontWeight="900">
                START!
              </text>
              <text x="0" y="128" textAnchor="middle" fontSize="28" fill="#FFE066" fontWeight="900">
                TUNGGU LAMPU INJEKSI MATI DULU!
              </text>
            </g>
          ) : focus === 'idleOneMin' ? (
            <g>
              <circle cx="-185" cy="-15" r="90" fill="#13384C" stroke="#2BD47D" strokeWidth="8" />
              <text x="-185" y="4" textAnchor="middle" fontSize="48" fill="#6DF2B8" fontWeight="900">
                01:00
              </text>
              <rect x="35" y="-82" width="290" height="136" rx="20" fill="#7F1D1D" stroke="#FF5A5F" strokeWidth="6" />
              <text x="180" y="-18" textAnchor="middle" fontSize="30" fill="#FFFFFF" fontWeight="900">
                ✗ NO GEBER!
              </text>
              <text x="180" y="24" textAnchor="middle" fontSize="18" fill="#FCA5A5" fontWeight="800">
                BIARKAN LANGSAM HALUS
              </text>
              <text x="0" y="128" textAnchor="middle" fontSize="28" fill="#FFE066" fontWeight="900">
                CUKUP 1 MENIT TANPA DIGEBER-GEBER!
              </text>
            </g>
          ) : (
            <g>
              {/* Road Line + Cruising Scooter */}
              <rect x="-340" y="42" width="680" height="16" rx="8" fill="#475569" />
              <g transform={`translate(${-200 + progress * 380}, -20)`}>
                <circle cx="-48" cy="42" r="24" fill="#1E293B" stroke="#CBD5E1" strokeWidth="5" />
                <circle cx="52" cy="42" r="24" fill="#1E293B" stroke="#CBD5E1" strokeWidth="5" />
                <path d="M-66 32 L-45 -10 L15 -10 L36 -48 L60 -48 L48 32 Z" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="4" />
              </g>
              <text x="0" y="-108" textAnchor="middle" fontSize="34" fill="#6DF2B8" fontWeight="900">
                1 KM PERTAMA: JALAN PELAN ✓
              </text>
              <text x="0" y="124" textAnchor="middle" fontSize="28" fill="#FFE066" fontWeight="900">
                MESIN PANAS ALAMI, IRIT &amp; AWET!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== 6. BAPAK BLOOPER TWIST TV (15 MENIT NGOPI + TETANGGA BATUK!) ==================== */}
      {scene === 'bapakTwistTv' && (
        <g transform="translate(460, 260)">
          <rect x="-410" y="-210" width="820" height="420" rx="24" fill="#2E1C47" stroke="#FFE066" strokeWidth="7" />
          {/* Left: Bapak calmly sipping coffee beside smoky scooter! */}
          <g transform="translate(-200, 25)">
            {/* Peci + Chill Face */}
            <rect x="-46" y="-155" width="92" height="36" rx="6" fill="#18181B" />
            <circle cx="0" cy="-94" r="42" fill="#E9B18A" />
            <path d="M-20 -100 Q-12 -108 -4 -100 M4 -100 Q12 -108 20 -100" fill="none" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
            <path d="M-12 -78 Q0 -68 12 -78" fill="none" stroke="#18181B" strokeWidth="4" strokeLinecap="round" />
            <rect x="-44" y="-44" width="88" height="92" rx="18" fill="#F59E0B" />
            {/* Coffee Mug */}
            <rect x="46" y="-28" width="44" height="48" rx="8" fill="#FFFFFF" stroke="#18181B" strokeWidth="4" />
            <text x="0" y="96" textAnchor="middle" fontSize="26" fill="#FFE066" fontWeight="900">
              BAPAK: NGOPI 15 MNT
            </text>
          </g>

          {/* Center Giant Exhaust Cloud */}
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx={-20 + i * 38}
              cy={-20 + Math.sin(frame * 0.25 + i * 1.5) * 18}
              r={36 + (i % 2) * 14}
              fill="#94A3B8"
              opacity="0.72"
            />
          ))}

          {/* Right: Neighbor coughing! */}
          <g transform="translate(225, 25)">
            <circle cx="0" cy="-94" r="42" fill="#F4C29F" />
            <circle cx="-14" cy="-100" r="6" fill="#18181B" />
            <circle cx="14" cy="-100" r="6" fill="#18181B" />
            <ellipse cx="0" cy="-74" rx="14" ry="12" fill="#991B1B" />
            <rect x="-44" y="-44" width="88" height="92" rx="18" fill="#EC4899" />
            <rect x="-112" y="-175" width="224" height="46" rx="12" fill="#EF4444" />
            <text x="0" y="-144" textAnchor="middle" fontSize="26" fill="#FFFFFF" fontWeight="900">
              UHUK-UHUK!!
            </text>
            <text x="0" y="96" textAnchor="middle" fontSize="26" fill="#FCA5A5" fontWeight="900">
              TETANGGA PENGAP!
            </text>
          </g>
        </g>
      )}
    </svg>
  );
};
