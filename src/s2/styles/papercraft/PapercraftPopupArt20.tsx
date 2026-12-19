import React from 'react';
import { S2_FONTS } from '../../shared/s2Fonts';
import type { PapercraftSceneKind, PapercraftFocus } from './papercraft.types';

/**
 * Ilustrasi Guntingan Kertas Pop-Up Episode 20 (Cara Aman Mencairkan Daging Beku).
 * 100% Fredoka rounded typography, die-cut white border, soft paper shadow, 12fps stop-motion!
 */
export const PapercraftPopupArt20: React.FC<{
  scene: PapercraftSceneKind;
  focus?: PapercraftFocus;
  stepF: number;
  unfoldDeg: number;
  progress: number;
}> = ({ scene, focus = 'both', stepF, unfoldDeg, progress }) => {
  const wiggle = Math.sin(stepF * 0.45) * 1.4;
  const wiggle2 = Math.cos(stepF * 0.38) * 1.6;
  const bob = Math.sin(stepF * 0.35) * 5;

  const popupStyle: React.CSSProperties = {
    transformOrigin: '50% 92%',
    transform: `perspective(1200px) rotateX(${unfoldDeg}deg)`,
    width: 900,
    height: 540,
    overflow: 'visible',
    fontFamily: S2_FONTS.rounded,
  };

  return (
    <svg viewBox="0 0 900 540" style={popupStyle}>
      <defs>
        <filter id="paperShadow20" x="-15%" y="-15%" width="135%" height="140%">
          <feDropShadow dx="0" dy="12" stdDeviation="8" floodColor="#4A2E14" floodOpacity="0.26" />
        </filter>
        <filter id="stickerShadow20" x="-15%" y="-15%" width="135%" height="140%">
          <feDropShadow dx="4" dy="8" stdDeviation="4" floodColor="#3A220D" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* ==================== 1. QUIZ THAW 20: RENDAM WASTAFEL (A) vs KULKAS SEMALAM (B) ==================== */}
      {scene === 'quizThaw20' && (
        <g>
          {/* LEFT PAGE (A): SINK / COUNTERTOP THAWING + GERMS */}
          <g
            transform={`translate(220, 290) rotate(${wiggle * 0.6}) scale(${focus === 'chillerThaw' ? 0.92 : 1})`}
            opacity={focus === 'chillerThaw' ? 0.56 : 1}
            filter="url(#paperShadow20)"
          >
            <rect x="-136" y="-205" width="272" height="360" rx="34" fill="#FFFDF8" />
            <rect x="-112" y="-172" width="224" height="296" rx="24" fill="#FEF2F2" stroke="#EF4444" strokeWidth="5" />
            {/* Sink Bowl */}
            <path d="M-86 12 L86 12 C78 68 46 84 0 84 C-46 84 -78 68 -86 12 Z" fill="#94A3B8" stroke="#475569" strokeWidth="4" />
            <ellipse cx="0" cy="12" rx="82" ry="18" fill="#BAE6FD" stroke="#0284C7" strokeWidth="4" />
            {/* Paper Steak Slab sitting in warm water */}
            <ellipse cx="0" cy="-16" rx="64" ry="38" fill="#E11D48" stroke="#881337" strokeWidth="4" />
            <ellipse cx="-16" cy="-22" rx="18" ry="10" fill="#FFE4E6" />
            {/* Warm wavy lines + green germs */}
            {[-46, 44].map((gx, i) => (
              <g key={i} transform={`translate(${gx}, ${-72 + (i % 2 === 0 ? bob * 0.6 : -bob * 0.6)})`}>
                <circle cx="0" cy="0" r="20" fill="#FFFDF8" />
                <circle cx="0" cy="0" r="16" fill="#84CC16" />
                <circle cx="-5" cy="-2" r="2.8" fill="#1A2E05" />
                <circle cx="5" cy="-2" r="2.8" fill="#1A2E05" />
              </g>
            ))}
            <text x="0" y="112" textAnchor="middle" fontSize="22" fill="#991B1B" fontWeight="700">WASTAFEL (30°C)</text>
            <circle cx="-106" cy="-176" r="28" fill="#EF4444" stroke="#FFFDF8" strokeWidth="5" />
            <text x="-106" y="-166" textAnchor="middle" fontSize="30" fill="#FFFFFF" fontWeight="700">A</text>
          </g>

          {/* RIGHT PAGE (B): CHILLER FRIDGE OVERNIGHT 4°C */}
          <g
            transform={`translate(675, 290) rotate(${wiggle2 * 0.6}) scale(${focus === 'sinkThaw' ? 0.92 : 1})`}
            opacity={focus === 'sinkThaw' ? 0.56 : 1}
            filter="url(#paperShadow20)"
          >
            <rect x="-136" y="-205" width="272" height="360" rx="34" fill="#FFFDF8" />
            <rect x="-112" y="-172" width="224" height="296" rx="24" fill="#ECFEFF" stroke="#0EA5E9" strokeWidth="5" />
            {/* Chiller Fridge Shelves */}
            <line x1="-96" y1="-64" x2="96" y2="-64" stroke="#38BDF8" strokeWidth="5" />
            <line x1="-96" y1="62" x2="96" y2="62" stroke="#38BDF8" strokeWidth="5" />
            {/* Sealed Box with Steak on Bottom Shelf */}
            <rect x="-72" y="-14" width="144" height="72" rx="14" fill="#FFFFFF" stroke="#10B981" strokeWidth="5" />
            <ellipse cx="0" cy="24" rx="46" ry="22" fill="#F43F5E" stroke="#9F1239" strokeWidth="3" />
            <ellipse cx="-14" cy="20" rx="12" ry="6" fill="#FFE4E6" />
            {/* Cool 4°C Badge */}
            <rect x="-56" y="-140" width="112" height="44" rx="14" fill="#0284C7" />
            <text x="0" y="-110" textAnchor="middle" fontSize="24" fill="#FFFFFF" fontWeight="700">4°C ✓</text>
            <text x="0" y="112" textAnchor="middle" fontSize="22" fill="#0369A1" fontWeight="700">KULKAS SEMALAM</text>
            <circle cx="-106" cy="-176" r="28" fill="#10B981" stroke="#FFFDF8" strokeWidth="5" />
            <text x="-106" y="-166" textAnchor="middle" fontSize="30" fill="#FFFFFF" fontWeight="700">B</text>
          </g>
        </g>
      )}

      {/* ==================== 2. DANGER OUTER RING vs FROZEN CORE CROSS-SECTION ==================== */}
      {scene === 'dangerOuter20' && (
        <g transform={`translate(450, 295) rotate(${wiggle * 0.35})`} filter="url(#paperShadow20)">
          <rect x="-365" y="-185" width="730" height="360" rx="34" fill="#FFFDF8" />
          <text x="0" y="-134" textAnchor="middle" fontSize="27" fill="#B91C1C" fontWeight="700">
            LUAR HANGAT (ZONA BAHAYA), TENGAH MASIH ES!
          </text>
          {/* Outer Warm Red Ring (30°C Danger Zone!) */}
          <ellipse cx="0" cy="18" rx="225" ry="126" fill="#FCA5A5" stroke="#DC2626" strokeWidth="7" />
          {/* Inner Frozen Ice-Blue Core (-5°C) */}
          <ellipse cx="0" cy="18" rx="122" ry="64" fill="#BAE6FD" stroke="#0284C7" strokeWidth="6" strokeDasharray="10 6" />
          <text x="0" y="12" textAnchor="middle" fontSize="25" fill="#0369A1" fontWeight="700">TENGAH: -5°C</text>
          <text x="0" y="42" textAnchor="middle" fontSize="20" fill="#0C4A6E" fontWeight="700">MASIH BEKU!</text>
          {/* Outer Ring Labels */}
          <text x="-288" y="-34" textAnchor="middle" fontSize="21" fill="#B91C1C" fontWeight="700">LUAR 30°C</text>
          <text x="288" y="-34" textAnchor="middle" fontSize="21" fill="#B91C1C" fontWeight="700">20 MNT ×2!</text>
          {/* Multiplying Green Salmonella Germs on Outer Surface! */}
          {[
            [-178, -28],
            [178, -24],
            [-162, 68],
            [164, 66],
            [0, -96],
            [0, 128],
          ].map(([gx, gy], i) => {
            const show = progress >= i * 0.12 ? 1 : 0.35;
            return (
              <g key={i} transform={`translate(${gx}, ${(gy as number) + (i % 2 === 0 ? bob * 0.5 : -bob * 0.5)}) scale(${show})`}>
                <circle cx="0" cy="0" r="22" fill="#FFFDF8" />
                <circle cx="0" cy="0" r="18" fill="#65A30D" />
                <circle cx="-5" cy="-3" r="3" fill="#1A2E05" />
                <circle cx="5" cy="-3" r="3" fill="#1A2E05" />
              </g>
            );
          })}
        </g>
      )}

      {/* ==================== 3. FRIDGE CHILLER 4°C: BACTERIA SLEEPING SAFELY ==================== */}
      {scene === 'fridgeChiller20' && (
        <g transform={`translate(450, 295) rotate(${wiggle2 * 0.35})`} filter="url(#paperShadow20)">
          <rect x="-365" y="-185" width="730" height="360" rx="34" fill="#FFFDF8" />
          {/* Cool Chiller Frame */}
          <rect x="-320" y="-145" width="640" height="290" rx="26" fill="#ECFEFF" stroke="#0EA5E9" strokeWidth="6" />
          {/* Left: Safe 4°C Thermometer Pill */}
          <g transform="translate(-185, 0)">
            <rect x="-105" y="-98" width="210" height="196" rx="22" fill="#FFFFFF" stroke="#10B981" strokeWidth="5" />
            <text x="0" y="-32" textAnchor="middle" fontSize="48" fill="#0284C7" fontWeight="700">4°C</text>
            <text x="0" y="16" textAnchor="middle" fontSize="22" fill="#065F46" fontWeight="700">CAIR MERATA</text>
            <text x="0" y="54" textAnchor="middle" fontSize="20" fill="#047857" fontWeight="700">Bakteri Zzz...</text>
          </g>
          {/* Right: Sealed Box on Bottom Shelf */}
          <g transform="translate(125, 0)">
            <rect x="-155" y="-88" width="310" height="176" rx="22" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="5" />
            <ellipse cx="-10" cy="14" rx="76" ry="38" fill="#F43F5E" stroke="#9F1239" strokeWidth="4" />
            <ellipse cx="-30" cy="6" rx="20" ry="10" fill="#FFE4E6" />
            {/* Sleeping calm tiny germ */}
            <g transform={`translate(108, ${18 + bob * 0.4})`}>
              <circle cx="0" cy="0" r="22" fill="#94A3B8" />
              <text x="0" y="7" textAnchor="middle" fontSize="18" fill="#FFFFFF" fontWeight="700">Zzz</text>
            </g>
            <text x="0" y="-50" textAnchor="middle" fontSize="22" fill="#0369A1" fontWeight="700">✓ WADAH TERTUTUP</text>
          </g>
        </g>
      )}

      {/* ==================== 4. DRIP HAZARD: BOTTOM SHELF RULE ==================== */}
      {scene === 'dripHazard20' && (
        <g>
          {/* Left Page: Wrong Top Shelf Dripping onto Veggies! */}
          <g transform={`translate(230, 295) rotate(${wiggle * 0.55})`} filter="url(#paperShadow20)">
            <rect x="-155" y="-175" width="310" height="330" rx="32" fill="#FFFDF8" />
            <rect x="-134" y="-154" width="268" height="288" rx="22" fill="#FEE2E2" stroke="#EF4444" strokeWidth="5" />
            {/* Top meat dripping */}
            <ellipse cx="0" cy="-94" rx="64" ry="26" fill="#E11D48" stroke="#881337" strokeWidth="4" />
            <line x1="-112" y1="-60" x2="112" y2="-60" stroke="#94A3B8" strokeWidth="5" />
            {/* Dripping red drops */}
            {[-24, 18].map((dx, i) => (
              <circle key={i} cx={dx} cy={-46 + ((stepF * 8 + i * 28) % 62)} r="8" fill="#DC2626" />
            ))}
            {/* Veggies below getting dripped on */}
            <circle cx="-30" cy="34" r="26" fill="#22C55E" />
            <circle cx="28" cy="34" r="26" fill="#F97316" />
            <text x="0" y="106" textAnchor="middle" fontSize="23" fill="#991B1B" fontWeight="700">✗ JANGAN DI ATAS!</text>
          </g>

          {/* Right Page: Correct Sealed Container on Bottom Shelf! */}
          <g transform={`translate(670, 295) rotate(${wiggle2 * 0.55})`} filter="url(#paperShadow20)">
            <rect x="-155" y="-175" width="310" height="330" rx="32" fill="#FFFDF8" />
            <rect x="-134" y="-154" width="268" height="288" rx="22" fill="#ECFDF5" stroke="#10B981" strokeWidth="5" />
            {/* Veggies safely on top */}
            <circle cx="-30" cy="-98" r="26" fill="#22C55E" />
            <circle cx="28" cy="-98" r="26" fill="#F97316" />
            <line x1="-112" y1="-58" x2="112" y2="-58" stroke="#10B981" strokeWidth="5" />
            {/* Sealed Meat Box safely on bottom */}
            <rect x="-86" y="-22" width="172" height="78" rx="16" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="5" />
            <ellipse cx="0" cy="18" rx="54" ry="22" fill="#F43F5E" />
            <text x="0" y="106" textAnchor="middle" fontSize="23" fill="#065F46" fontWeight="700">✓ RAK PALING BAWAH</text>
          </g>
        </g>
      )}

      {/* ==================== 5. THREE SAFE THAWING TRICKS ==================== */}
      {scene === 'tricksThaw20' && (
        <g transform={`translate(450, 315) rotate(${wiggle * 0.45})`} filter="url(#paperShadow20)">
          <rect x="-335" y="-150" width="670" height="285" rx="34" fill="#FFFDF8" />
          {focus === 'chillerOvernight' ? (
            <g>
              <rect x="-255" y="-108" width="210" height="158" rx="22" fill="#ECFEFF" stroke="#0EA5E9" strokeWidth="6" />
              <text x="-150" y="-36" textAnchor="middle" fontSize="34" fill="#0369A1" fontWeight="700">CHILLER</text>
              <text x="-150" y="12" textAnchor="middle" fontSize="26" fill="#0284C7" fontWeight="700">4°C • 🌙</text>

              <text x="0" y="-18" textAnchor="middle" fontSize="50" fill="#10B981" fontWeight="700">+</text>

              <rect x="45" y="-108" width="210" height="158" rx="22" fill="#ECFDF5" stroke="#10B981" strokeWidth="6" />
              <text x="150" y="-36" textAnchor="middle" fontSize="28" fill="#065F46" fontWeight="700">WADAH</text>
              <text x="150" y="12" textAnchor="middle" fontSize="24" fill="#047857" fontWeight="700">RAK BAWAH</text>

              <text x="0" y="100" textAnchor="middle" fontSize="25" fill="#3B2314" fontWeight="700">
                TURUNKAN KE KULKAS SEMALAM SEBELUMNYA!
              </text>
            </g>
          ) : focus === 'coldWaterBag' ? (
            <g>
              {/* Sealed Bag in Cool Water Bowl */}
              <rect x="-250" y="-96" width="230" height="145" rx="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="6" />
              <ellipse cx="-135" cy="-24" rx="68" ry="34" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="5" />
              <text x="-135" y="32" textAnchor="middle" fontSize="21" fill="#0369A1" fontWeight="700">PLASTIK + AIR DINGIN</text>

              <rect x="35" y="-96" width="215" height="145" rx="22" fill="#FEF2F2" stroke="#EF4444" strokeWidth="6" />
              <text x="142" y="-36" textAnchor="middle" fontSize="25" fill="#B91C1C" fontWeight="700">✗ AIR PANAS</text>
              <text x="142" y="14" textAnchor="middle" fontSize="22" fill="#047857" fontWeight="700">✓ GANTI 30 MNT</text>

              <text x="0" y="100" textAnchor="middle" fontSize="24" fill="#0C4A6E" fontWeight="700">
                BURU-BURU? RENDAM PLASTIK RAPAT DI AIR DINGIN!
              </text>
            </g>
          ) : (
            <g>
              {/* 3 Portion Boxes + No Re-Freeze */}
              {[-210, -70, 70].map((px, i) => (
                <g key={i} transform={`translate(${px}, -36)`}>
                  <rect x="-56" y="-56" width="112" height="112" rx="18" fill="#ECFDF5" stroke="#10B981" strokeWidth="5" />
                  <ellipse cx="0" cy="-8" rx="34" ry="18" fill="#F43F5E" />
                  <text x="0" y="38" textAnchor="middle" fontSize="19" fill="#065F46" fontWeight="700">PORSI {i + 1}</text>
                </g>
              ))}
              <g transform="translate(215, -36)">
                <rect x="-64" y="-56" width="128" height="112" rx="18" fill="#FEE2E2" stroke="#EF4444" strokeWidth="5" />
                <text x="0" y="-8" textAnchor="middle" fontSize="22" fill="#B91C1C" fontWeight="700">✗ JANGAN</text>
                <text x="0" y="24" textAnchor="middle" fontSize="19" fill="#991B1B" fontWeight="700">BEKU ULANG</text>
              </g>

              <text x="0" y="100" textAnchor="middle" fontSize="24" fill="#3B2314" fontWeight="700">
                POTONG PER PORSI • HINDARI BEKUKAN ULANG!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== 6. BAPAK COMIC TWIST: RENDANG DI KAP MOBIL DIINCAR KUCING! ==================== */}
      {scene === 'bapakTwist20' && (
        <g>
          {/* Left Page: Red Car Hood + Sun + Frozen Meat Slab! */}
          <g transform={`translate(240, 305) rotate(${wiggle * 0.5})`} filter="url(#paperShadow20)">
            <rect x="-158" y="-165" width="316" height="310" rx="32" fill="#FFFDF8" />
            {/* Hot Sun */}
            <circle cx="96" cy="-104" r="34" fill="#FACC15" stroke="#F59E0B" strokeWidth="5" />
            {/* Red Car Hood */}
            <path d="M-130 68 L-105 -26 L105 -26 L130 68 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="5" />
            <circle cx="-92" cy="36" r="18" fill="#FEF08A" />
            <circle cx="92" cy="36" r="18" fill="#FEF08A" />
            {/* Frozen Beef on Car Hood */}
            <ellipse cx="0" cy="-38" rx="64" ry="28" fill="#E11D48" stroke="#FFFFFF" strokeWidth="5" />
            <text x="0" y="122" textAnchor="middle" fontSize="23" fill="#991B1B" fontWeight="700">DIJEMUR DI KAP MOBIL?!</text>
          </g>

          {/* Right Page: Sneaky Orange Tabby Cat Pouncing! */}
          <g transform={`translate(665, 300) rotate(${wiggle2 * 0.7})`} filter="url(#paperShadow20)">
            <rect x="-152" y="-180" width="304" height="340" rx="36" fill="#FFFDF8" />
            {/* Speech bubble */}
            <rect x="-105" y="-154" width="210" height="46" rx="16" fill="#F59E0B" />
            <text x="0" y="-122" textAnchor="middle" fontSize="26" fill="#FFFFFF" fontWeight="700">MEONG!! 😼</text>
            {/* Cute Paper Orange Cat */}
            <g transform={`translate(0, ${10 + bob})`}>
              {/* Ears */}
              <polygon points="-58,-44 -38,-96 -12,-54" fill="#F97316" stroke="#9A3412" strokeWidth="4" />
              <polygon points="58,-44 38,-96 12,-54" fill="#F97316" stroke="#9A3412" strokeWidth="4" />
              {/* Head */}
              <circle cx="0" cy="-20" r="56" fill="#FB923C" stroke="#9A3412" strokeWidth="4" />
              <circle cx="-18" cy="-26" r="7" fill="#18181B" />
              <circle cx="18" cy="-26" r="7" fill="#18181B" />
              <polygon points="-8,-10 8,-10 0,-2" fill="#F43F5E" />
              {/* Whiskers */}
              <line x1="-68" y1="-14" x2="-34" y2="-10" stroke="#7C2D12" strokeWidth="4" />
              <line x1="68" y1="-14" x2="34" y2="-10" stroke="#7C2D12" strokeWidth="4" />
              {/* Paws */}
              <circle cx="-32" cy="48" r="20" fill="#FDBA74" stroke="#9A3412" strokeWidth="4" />
              <circle cx="32" cy="48" r="20" fill="#FDBA74" stroke="#9A3412" strokeWidth="4" />
            </g>
            <text x="0" y="132" textAnchor="middle" fontSize="20.5" fill="#DC2626" fontWeight="700">DIINCAR KUCING KOMPLEK!</text>
          </g>
        </g>
      )}
    </svg>
  );
};
