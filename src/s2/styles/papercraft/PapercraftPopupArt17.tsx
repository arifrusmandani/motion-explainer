import React from 'react';
import { S2_FONTS } from '../../shared/s2Fonts';
import type { PapercraftSceneKind, PapercraftFocus } from './papercraft.types';

/**
 * Ilustrasi Guntingan Kertas Pop-Up Episode 17 (Talenan Kayu vs Plastik Penuh Goresan).
 * 100% Fredoka rounded typography, die-cut white border, soft shadow, gerak 12fps stop-motion!
 */
export const PapercraftPopupArt17: React.FC<{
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
        <filter id="paperShadow17" x="-15%" y="-15%" width="135%" height="140%">
          <feDropShadow dx="0" dy="12" stdDeviation="8" floodColor="#4A2E14" floodOpacity="0.26" />
        </filter>
        <filter id="stickerShadow17" x="-15%" y="-15%" width="135%" height="140%">
          <feDropShadow dx="4" dy="8" stdDeviation="4" floodColor="#3A220D" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* ==================== 1. QUIZ BOARD: TALENAN KAYU (A) vs PLASTIK BERGORES (B) ==================== */}
      {scene === 'quizBoard17' && (
        <g>
          {/* LEFT PAGE (A): WARM WOODEN CUTTING BOARD */}
          <g
            transform={`translate(220, 290) rotate(${wiggle * 0.6}) scale(${focus === 'plasticBoard' ? 0.92 : 1})`}
            opacity={focus === 'plasticBoard' ? 0.58 : 1}
            filter="url(#paperShadow17)"
          >
            <rect x="-132" y="-205" width="264" height="360" rx="34" fill="#FFFDF8" />
            {/* Wooden Board Cutout */}
            <rect x="-106" y="-168" width="212" height="295" rx="28" fill="#C68B59" stroke="#784421" strokeWidth="5" />
            {/* Handle hole */}
            <rect x="-34" y="-144" width="68" height="20" rx="10" fill="#FFFDF8" stroke="#784421" strokeWidth="4" />
            {/* Natural wood grain lines */}
            <path d="M-76 -92 Q-52 -10 -78 96 M-18 -96 Q8 12 -14 102 M48 -90 Q72 4 44 98" fill="none" stroke="#9A5B2C" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
            {/* Natural Leaf Sparkle (Tanin Antibakteri!) */}
            <g transform={`translate(56, 78) rotate(${wiggle2 * 3})`}>
              <circle cx="0" cy="0" r="30" fill="#ECFDF5" stroke="#10B981" strokeWidth="4" />
              <path d="M-12 8 Q-8 -12 12 -10 Q8 10 -12 8 Z" fill="#10B981" />
            </g>
            <circle cx="-102" cy="-176" r="28" fill="#0EA5E9" stroke="#FFFDF8" strokeWidth="5" />
            <text x="-102" y="-166" textAnchor="middle" fontSize="30" fill="#FFFFFF" fontWeight="700">A</text>
          </g>

          {/* RIGHT PAGE (B): SCRATCHED PLASTIC CUTTING BOARD + GERMS */}
          <g
            transform={`translate(675, 290) rotate(${wiggle2 * 0.6}) scale(${focus === 'woodBoard' ? 0.92 : 1})`}
            opacity={focus === 'woodBoard' ? 0.58 : 1}
            filter="url(#paperShadow17)"
          >
            <rect x="-132" y="-205" width="264" height="360" rx="34" fill="#FFFDF8" />
            {/* White-Blue Plastic Board */}
            <rect x="-106" y="-168" width="212" height="295" rx="26" fill="#E0F2FE" stroke="#0284C7" strokeWidth="5" />
            <rect x="-34" y="-144" width="68" height="20" rx="10" fill="#FFFDF8" stroke="#0284C7" strokeWidth="4" />
            {/* Deep Crisscross Knife Scratches */}
            <g stroke="#475569" strokeWidth="5" strokeLinecap="round">
              <line x1="-78" y1="-62" x2="72" y2="-18" />
              <line x1="-68" y1="6" x2="76" y2="-44" />
              <line x1="-82" y1="36" x2="68" y2="66" />
              <line x1="-55" y1="-84" x2="45" y2="78" />
              <line x1="65" y1="-72" x2="-48" y2="82" />
            </g>
            {/* Green Microbes Peeking Out of Scratches! */}
            {[
              [-48, -30, 18],
              [34, 24, 22],
              [-14, 68, 16],
            ].map(([gx, gy, r], gi) => (
              <g key={gi} transform={`translate(${gx}, ${(gy as number) + (gi % 2 === 0 ? bob * 0.6 : -bob * 0.6)})`}>
                <circle cx="0" cy="0" r={(r as number) + 4} fill="#FFFDF8" />
                <circle cx="0" cy="0" r={r as number} fill="#84CC16" />
                <circle cx="-5" cy="-3" r="3" fill="#1A2E05" />
                <circle cx="5" cy="-3" r="3" fill="#1A2E05" />
              </g>
            ))}
            <circle cx="-102" cy="-176" r="28" fill="#EF4444" stroke="#FFFDF8" strokeWidth="5" />
            <text x="-102" y="-166" textAnchor="middle" fontSize="30" fill="#FFFFFF" fontWeight="700">B</text>
          </g>
        </g>
      )}

      {/* ==================== 2. MICROSCOPE CROSS-SECTION: PLASTIC GROOVES VS SPONGE ==================== */}
      {scene === 'microscopeScratch17' && (
        <g transform={`translate(450, 295) rotate(${wiggle * 0.35})`} filter="url(#paperShadow17)">
          <rect x="-365" y="-185" width="730" height="360" rx="34" fill="#FFFDF8" />
          {/* Blue Plastic Board Cross-Section with 3 Deep V-Canyons! */}
          <path
            d="M-325 10 L-220 10 L-185 112 L-150 10 L-35 10 L0 124 L35 10 L150 10 L185 112 L220 10 L325 10 L325 148 L-325 148 Z"
            fill="#BAE6FD"
            stroke="#0284C7"
            strokeWidth="5"
          />
          {/* Pink/Yellow Sponge Brushing Across the Top — Cannot Reach Inside Grooves! */}
          <g transform={`translate(${-110 + Math.sin(stepF * 0.45) * 165}, -72)`}>
            <rect x="-86" y="-26" width="172" height="46" rx="14" fill="#FDE047" stroke="#CA8A04" strokeWidth="4" />
            <rect x="-86" y="14" width="172" height="18" rx="6" fill="#22C55E" />
            <text x="0" y="6" textAnchor="middle" fontSize="20" fill="#854D0E" fontWeight="700">SPONS SABUN</text>
          </g>
          {/* Green Bacteria Hiding Safely Inside Deep V-Grooves! */}
          {[
            [-185, 76, 17],
            [0, 88, 20],
            [185, 76, 17],
          ].map(([bx, by, r], i) => (
            <g key={i} transform={`translate(${bx}, ${(by as number) + (i % 2 === 0 ? bob * 0.4 : -bob * 0.4)})`}>
              <circle cx="0" cy="0" r={(r as number) + 4} fill="#FFFDF8" />
              <circle cx="0" cy="0" r={r as number} fill="#65A30D" />
              <circle cx="-5" cy="-3" r="3" fill="#1A2E05" />
              <circle cx="5" cy="-3" r="3" fill="#1A2E05" />
            </g>
          ))}
          <text x="0" y="-128" textAnchor="middle" fontSize="28" fill="#B91C1C" fontWeight="700">
            PARIT GORESAN PLASTIK = KUMAN SEMBUNYI!
          </text>
        </g>
      )}

      {/* ==================== 3. WOOD FIBER ANTIBACTERIAL CROSS-SECTION ==================== */}
      {scene === 'woodAntibac17' && (
        <g transform={`translate(450, 295) rotate(${wiggle2 * 0.35})`} filter="url(#paperShadow17)">
          <rect x="-365" y="-185" width="730" height="360" rx="34" fill="#FFFDF8" />
          {/* Warm Hardwood Cross-Section */}
          <rect x="-325" y="-24" width="650" height="168" rx="22" fill="#C68B59" stroke="#784421" strokeWidth="5" />
          {/* Vertical Capillary Pores drawing liquid & trapping bacteria dry! */}
          {[-210, -105, 0, 105, 210].map((px, i) => (
            <g key={i}>
              <rect x={px - 14} y="-20" width="28" height="145" rx="10" fill="#8C5324" opacity="0.65" />
              <text x={px} y={14 + ((stepF * 6 + i * 24) % 90)} textAnchor="middle" fontSize="24" fill="#A5F3FC" fontWeight="700">↓</text>
            </g>
          ))}
          {/* Green Check & Natural Tanin Shield */}
          <rect x="-275" y="-152" width="550" height="92" rx="20" fill="#ECFDF5" stroke="#10B981" strokeWidth="5" />
          <text x="0" y="-110" textAnchor="middle" fontSize="26" fill="#065F46" fontWeight="700">
            ✓ PORI KAYU KERAS + TANIN ALAMI
          </text>
          <text x="0" y="-76" textAnchor="middle" fontSize="22" fill="#047857" fontWeight="700">
            Bakteri Terjebak, Mengering &amp; Mati Alami!
          </text>
        </g>
      )}

      {/* ==================== 4. CROSS CONTAMINATION WARNING ==================== */}
      {scene === 'crossContam17' && (
        <g>
          {/* Left Page: Raw Chicken Drumstick */}
          <g transform={`translate(225, 295) rotate(${wiggle * 0.55})`} filter="url(#paperShadow17)">
            <rect x="-145" y="-175" width="290" height="330" rx="32" fill="#FFFDF8" />
            <rect x="-126" y="-156" width="252" height="292" rx="22" fill="#FEE2E2" stroke="#EF4444" strokeWidth="5" />
            {/* Paper Chicken Drumstick */}
            <circle cx="-18" cy="-22" r="56" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="5" />
            <rect x="28" y="-34" width="62" height="24" rx="10" fill="#FFFDF8" stroke="#94A3B8" strokeWidth="4" />
            <text x="0" y="96" textAnchor="middle" fontSize="26" fill="#991B1B" fontWeight="700">AYAM MENTAH</text>
          </g>

          {/* Animated Jumping Bacteria Arrow from Left to Right! */}
          <g transform={`translate(${450 + Math.sin(stepF * 0.4) * 28}, ${260 - Math.abs(bob) * 2})`} filter="url(#stickerShadow17)">
            <circle cx="0" cy="0" r="38" fill="#FFFDF8" />
            <circle cx="0" cy="0" r="30" fill="#84CC16" />
            <text x="0" y="10" textAnchor="middle" fontSize="34" fill="#1A2E05" fontWeight="700">➜</text>
          </g>

          {/* Right Page: Fresh Fruit/Salad Contaminated! */}
          <g transform={`translate(675, 295) rotate(${wiggle2 * 0.55})`} filter="url(#paperShadow17)">
            <rect x="-145" y="-175" width="290" height="330" rx="32" fill="#FFFDF8" />
            <rect x="-126" y="-156" width="252" height="292" rx="22" fill="#ECFDF5" stroke="#EF4444" strokeWidth="5" strokeDasharray="12 8" />
            {/* Red Watermelon Slice */}
            <path d="M-78 16 Q0 -74 78 16 Z" fill="#10B981" />
            <path d="M-66 12 Q0 -56 66 12 Z" fill="#F43F5E" />
            {/* Germ landing on fruit */}
            <circle cx="14" cy="-26" r="18" fill="#84CC16" stroke="#FFFDF8" strokeWidth="4" />
            <text x="0" y="96" textAnchor="middle" fontSize="26" fill="#991B1B" fontWeight="700">BUAH &amp; SAYUR!</text>
          </g>
        </g>
      )}

      {/* ==================== 5. THREE KITCHEN TRICKS SPREADS ==================== */}
      {scene === 'tricksBoard17' && (
        <g transform={`translate(450, 315) rotate(${wiggle * 0.45})`} filter="url(#paperShadow17)">
          <rect x="-335" y="-150" width="670" height="285" rx="34" fill="#FFFDF8" />
          {focus === 'separateBoards' ? (
            <g>
              {/* Red Meat Board + Green Veggie Board */}
              <rect x="-260" y="-110" width="220" height="165" rx="22" fill="#FEE2E2" stroke="#EF4444" strokeWidth="6" />
              <text x="-150" y="-32" textAnchor="middle" fontSize="30" fill="#991B1B" fontWeight="700">DAGING</text>
              <text x="-150" y="14" textAnchor="middle" fontSize="24" fill="#B91C1C" fontWeight="700">MENTAH</text>

              <rect x="40" y="-110" width="220" height="165" rx="22" fill="#ECFDF5" stroke="#10B981" strokeWidth="6" />
              <text x="150" y="-32" textAnchor="middle" fontSize="30" fill="#065F46" fontWeight="700">SAYUR &amp;</text>
              <text x="150" y="14" textAnchor="middle" fontSize="24" fill="#047857" fontWeight="700">BUAH</text>

              <text x="0" y="102" textAnchor="middle" fontSize="26" fill="#3B2314" fontWeight="700">
                PISAHKAN MINIMAL 2 TALENAN!
              </text>
            </g>
          ) : focus === 'lemonSaltScrub' ? (
            <g>
              {/* Wooden Board + Lime Half + Salt Crystals! */}
              <rect x="-250" y="-44" width="500" height="96" rx="22" fill="#C68B59" stroke="#784421" strokeWidth="5" />
              {/* Green Lime Scrubbing */}
              <g transform={`translate(${-60 + Math.sin(stepF * 0.5) * 120}, -60)`}>
                <circle cx="0" cy="0" r="46" fill="#84CC16" stroke="#FFFDF8" strokeWidth="6" />
                <circle cx="0" cy="0" r="34" fill="#D9F99D" />
                <text x="0" y="8" textAnchor="middle" fontSize="20" fill="#365314" fontWeight="700">NIPIS</text>
              </g>
              {/* Sparkly white salt dots */}
              {[-180, -90, 20, 110, 190].map((sx, si) => (
                <circle key={si} cx={sx} cy={-2 + (si % 2) * 18} r="7" fill="#FFFFFF" />
              ))}
              <text x="0" y="104" textAnchor="middle" fontSize="25" fill="#065F46" fontWeight="700">
                GARAM KASAR + JERUK NIPIS → JEMUR BERDIRI!
              </text>
            </g>
          ) : (
            <g>
              {/* Scratched Old Plastic -> New Smooth Clean Board! */}
              <rect x="-255" y="-98" width="180" height="145" rx="18" fill="#E2E8F0" stroke="#64748B" strokeWidth="5" />
              <line x1="-230" y1="-65" x2="-100" y2="15" stroke="#1E293B" strokeWidth="5" />
              <line x1="-105" y1="-65" x2="-225" y2="18" stroke="#1E293B" strokeWidth="5" />
              <text x="-165" y="14" textAnchor="middle" fontSize="24" fill="#DC2626" fontWeight="700">✗ GANTI!</text>

              <text x="0" y="-12" textAnchor="middle" fontSize="56" fill="#10B981" fontWeight="700">➜</text>

              <rect x="75" y="-98" width="180" height="145" rx="18" fill="#ECFDF5" stroke="#10B981" strokeWidth="6" />
              <text x="165" y="-18" textAnchor="middle" fontSize="28" fill="#065F46" fontWeight="700">BARU ✓</text>
              <text x="165" y="20" textAnchor="middle" fontSize="22" fill="#047857" fontWeight="700">MULUS!</text>

              <text x="0" y="102" textAnchor="middle" fontSize="25" fill="#0C4A6E" fontWeight="700">
                PLASTIK BERGORES DALAM = GANTI BARU!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== 6. BAPAK COMIC TWIST: SEMANGKA RASA CABAI RAWIT! ==================== */}
      {scene === 'bapakTwist17' && (
        <g>
          {/* Left Page: Cutting Board with Chili + Watermelon */}
          <g transform={`translate(245, 305) rotate(${wiggle * 0.5})`} filter="url(#paperShadow17)">
            <rect x="-155" y="-165" width="310" height="310" rx="32" fill="#FFFDF8" />
            <rect x="-132" y="-105" width="264" height="185" rx="22" fill="#C68B59" stroke="#784421" strokeWidth="5" />
            {/* Watermelon Slice + Red Chili Peppers */}
            <path d="M-85 28 Q-10 -64 65 28 Z" fill="#10B981" />
            <path d="M-72 24 Q-10 -46 52 24 Z" fill="#F43F5E" />
            {/* Red Chili Cutouts */}
            <ellipse cx="76" cy="-42" rx="24" ry="11" fill="#DC2626" transform="rotate(-25 76 -42)" />
            <ellipse cx="-78" cy="-56" rx="22" ry="10" fill="#EF4444" transform="rotate(20 -78 -56)" />
            <text x="0" y="122" textAnchor="middle" fontSize="24" fill="#991B1B" fontWeight="700">SEMANGKA + CABAI?!</text>
          </g>

          {/* Right Page: Shocked Bapak Breathing Comic Paper Fire! */}
          <g transform={`translate(665, 300) rotate(${wiggle2 * 0.7})`} filter="url(#paperShadow17)">
            <rect x="-145" y="-180" width="290" height="340" rx="36" fill="#FFFDF8" />
            {/* Peci */}
            <rect x="-56" y="-154" width="112" height="44" rx="6" fill="#18181B" />
            {/* Red Spicy Face! */}
            <circle cx="0" cy="-78" r="54" fill="#F87171" />
            <circle cx="-18" cy="-86" r="7" fill="#18181B" />
            <circle cx="18" cy="-86" r="7" fill="#18181B" />
            <ellipse cx="0" cy="-54" rx="16" ry="18" fill="#7F1D1D" />
            {/* Comic Paper Fire Shooting Out Left! */}
            <path
              d={`M-16 -54 L${-125 - Math.abs(bob) * 4} -88 L-96 -54 L${-138 - Math.abs(bob) * 4} -28 L-16 -44 Z`}
              fill="#F97316"
              stroke="#FFE066"
              strokeWidth="5"
            />
            {/* Mustard Shirt */}
            <rect x="-54" y="-16" width="108" height="106" rx="20" fill="#F59E0B" />
            <text x="0" y="132" textAnchor="middle" fontSize="26" fill="#DC2626" fontWeight="700">PEDES BANGET!!</text>
          </g>
        </g>
      )}
    </svg>
  );
};
