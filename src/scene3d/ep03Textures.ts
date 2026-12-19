import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Termometer Ruang Raksasa Berdiri (Hero Prop untuk Loop Match-Frame S01 & S18!). */
export const createThermometerStandTexture = (
  tempC: number,
  statusLabel: string,
  alertHot: boolean,
  stampProgress = 0,
): THREE.CanvasTexture => {
  const w = 420;
  const h = 680;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EFE8D8';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, w - 12, h - 12);

  // Header band
  ctx.fillStyle = alertHot ? '#B8242C' : '#23825B';
  ctx.fillRect(12, 12, w - 24, 92);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 30px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SUHU RUANG TAMU', w / 2, 68);

  // Thermometer glass tube on left
  const tx = 104;
  ctx.fillStyle = '#D9D2C4';
  ctx.fillRect(tx - 24, 148, 48, 330);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.strokeRect(tx - 24, 148, 48, 330);

  // Mercury fill level (24..36°C mapped smoothly)
  const fillRatio = Math.min(1, Math.max(0.18, (tempC - 22) / 14));
  const fillH = Math.round(310 * fillRatio);
  const mercColor = alertHot ? '#D93025' : '#29A874';
  ctx.fillStyle = mercColor;
  ctx.fillRect(tx - 16, 470 - fillH, 32, fillH);

  // Thermometer bulb
  ctx.fillStyle = mercColor;
  ctx.beginPath();
  ctx.arc(tx, 510, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.stroke();

  // Scale ticks
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    const ty = 175 + i * 52;
    ctx.beginPath();
    ctx.moveTo(tx + 26, ty);
    ctx.lineTo(tx + 44, ty);
    ctx.stroke();
  }

  // Big digital temperature readout right side
  ctx.fillStyle = alertHot ? '#B81D24' : '#186E4A';
  ctx.font = '900 84px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${Math.round(tempC)}°C`, 284, 295);

  // Status pill
  ctx.fillStyle = alertHot ? '#F4C7C3' : '#C5EBD7';
  ctx.fillRect(178, 345, 212, 74);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.strokeRect(178, 345, 212, 74);
  ctx.fillStyle = alertHot ? '#8E141B' : '#13573A';
  ctx.font = '900 32px Montserrat, Arial, sans-serif';
  ctx.fillText(statusLabel, 284, 394);

  // Footer note
  ctx.fillStyle = '#53473C';
  ctx.font = '700 22px "Courier Prime", monospace';
  ctx.fillText('RUMAH TIPE 36', 284, 482);
  ctx.fillText(alertHot ? 'UDARA TERJEBAK!' : 'VENTILASI LANCAR', 284, 520);

  // Optional distressed red stamp "ANGIN MENTOK!"
  if (stampProgress > 0.01) {
    const sc = 1.8 - 0.8 * Math.min(1, stampProgress);
    ctx.save();
    ctx.translate(w * 0.52, h * 0.58);
    ctx.rotate(-0.16);
    ctx.scale(sc, sc);
    ctx.globalAlpha = Math.min(0.94, stampProgress * 1.4);
    ctx.strokeStyle = EXPLAINER_TOKENS.diegeticUI.stampRed;
    ctx.lineWidth = 10;
    ctx.strokeRect(-168, -54, 336, 108);
    ctx.lineWidth = 4;
    ctx.strokeRect(-156, -42, 312, 84);
    ctx.fillStyle = EXPLAINER_TOKENS.diegeticUI.stampRed;
    ctx.font = '900 38px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ANGIN MENTOK!', 0, 14);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Lubang Angin / Roster Beton Geometris di dinding atas (S13–S16). */
export const createRosterVentTexture = (): THREE.CanvasTexture => {
  const w = 512;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#D7CFC0';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  // 4 concrete breeze-block diamond/circle holes showing bright sky
  for (let i = 0; i < 4; i++) {
    const cx = 64 + i * 128;
    const cy = 80;
    ctx.strokeStyle = '#9E9382';
    ctx.lineWidth = 5;
    ctx.strokeRect(i * 128 + 8, 8, 112, 144);

    ctx.fillStyle = '#B8D8F0';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 42);
    ctx.lineTo(cx + 38, cy);
    ctx.lineTo(cx, cy + 42);
    ctx.lineTo(cx - 38, cy);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Diagram Teknis Blueprint X-Ray Sirkulasi Udara Rumah Tipe 36 (Act 4: S09–S12). */
export const createBlueprintVentTexture = (
  mode: 'intro' | 'deadEnd' | 'crossVent' | 'stackEffect',
  progress: number,
): THREE.CanvasTexture => {
  const w = 960;
  const h = 1120;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const p = Math.min(1, Math.max(0, progress));

  ctx.fillStyle = '#1E4674';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(220, 238, 255, 0.16)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.strokeStyle = '#E8F2FF';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, w - 48, h - 48);
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  // Header badge
  ctx.fillStyle = '#DDC39C';
  ctx.fillRect(58, 58, w - 116, 86);
  ctx.fillStyle = INK;
  ctx.font = '900 32px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  const titles = {
    intro: 'FISIKA UDARA — RUMAH TIPE 36',
    deadEnd: '1 SISI TERBUKA = KANTONG PLASTIK',
    crossVent: 'SOLUSI: VENTILASI SILANG (2 SISI)',
    stackEffect: 'EFEK CEROBONG + ROSTER ATAS',
  };
  ctx.fillText(titles[mode], w / 2, 114);

  if (mode === 'intro' || mode === 'deadEnd') {
    // Top-down room floorplan box
    ctx.fillStyle = mode === 'deadEnd' ? 'rgba(235, 88, 66, 0.28)' : 'rgba(255,255,255,0.08)';
    ctx.fillRect(150, 230, 660, 440);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 10;
    ctx.strokeRect(150, 230, 660, 440);

    // Front open window on LEFT wall (gap painted cyan)
    ctx.strokeStyle = '#6CE6F5';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(150, 355);
    ctx.lineTo(150, 545);
    ctx.stroke();

    // Sealed back wall on RIGHT wall (red danger stripe)
    ctx.strokeStyle = '#FF5A52';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(810, 230);
    ctx.lineTo(810, 670);
    ctx.stroke();

    // Blocking Wardrobe inside room!
    ctx.fillStyle = '#9C6B3B';
    ctx.fillRect(520, 340, 110, 220);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.strokeRect(520, 340, 110, 220);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 22px Montserrat, Arial, sans-serif';
    ctx.fillText('LEMARI', 575, 458);

    // Animated breeze arrow bouncing back!
    const bounceX = p < 0.5 ? 90 + p * 2 * 370 : 460 - (p - 0.5) * 2 * 160;
    ctx.strokeStyle = '#6CE6F5';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(85, 450);
    ctx.lineTo(bounceX, 450);
    ctx.stroke();

    ctx.fillStyle = '#FFE45E';
    ctx.font = '900 32px "Courier Prime", monospace';
    ctx.fillText('JENDELA DEPAN', 250, 725);
    ctx.fillStyle = '#FF867E';
    ctx.fillText('BELAKANG TERTUTUP ✗', 665, 725);

    // Bottom status box
    ctx.fillStyle = 'rgba(212, 58, 58, 0.36)';
    ctx.fillRect(96, 785, w - 192, 190);
    ctx.strokeStyle = '#FF6B63';
    ctx.lineWidth = 6;
    ctx.strokeRect(96, 785, w - 192, 190);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 38px Montserrat, Arial, sans-serif';
    ctx.fillText('ANGIN MENTOK & MEMANTUL!', w / 2, 862);
    ctx.fillStyle = '#FFD980';
    ctx.font = '800 32px "Courier Prime", monospace';
    ctx.fillText('SUHU RUANG TERJEBAK: 34°C', w / 2, 928);
  } else if (mode === 'crossVent') {
    // Top-down Cross-Ventilation flowing smoothly front -> back!
    ctx.fillStyle = 'rgba(60, 198, 214, 0.20)';
    ctx.fillRect(150, 230, 660, 440);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 10;
    ctx.strokeRect(150, 230, 660, 440);

    // Open LEFT (front window) & RIGHT (back door/window)
    ctx.strokeStyle = '#4FF09E';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(150, 345);
    ctx.lineTo(150, 555);
    ctx.moveTo(810, 345);
    ctx.lineTo(810, 555);
    ctx.stroke();

    // Wardrobe moved neatly against TOP wall (out of airflow!)
    ctx.fillStyle = '#9C6B3B';
    ctx.fillRect(410, 244, 210, 82);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.strokeRect(410, 244, 210, 82);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 20px Montserrat, Arial, sans-serif';
    ctx.fillText('LEMARI (DIGESER ✓)', 515, 292);

    // 3 Sweeping Cyan Breeze Ribbons flowing cleanly through!
    for (const ay of [395, 465, 535]) {
      const endX = 100 + 780 * p;
      ctx.strokeStyle = '#6CE6F5';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(90, ay);
      ctx.lineTo(endX, ay);
      ctx.stroke();
      if (endX > 150) {
        ctx.beginPath();
        ctx.moveTo(endX - 24, ay - 16);
        ctx.lineTo(endX, ay);
        ctx.lineTo(endX - 24, ay + 16);
        ctx.stroke();
      }
    }

    ctx.fillStyle = '#7CFFBA';
    ctx.font = '900 30px "Courier Prime", monospace';
    ctx.fillText('INLET (MASUK)', 250, 725);
    ctx.fillText('OUTLET (KELUAR)', 710, 725);

    // Cool temp drop box
    const liveTemp = Math.round(34 - 7 * p);
    ctx.fillStyle = 'rgba(47, 163, 107, 0.34)';
    ctx.fillRect(96, 785, w - 192, 190);
    ctx.strokeStyle = '#4FF09E';
    ctx.lineWidth = 6;
    ctx.strokeRect(96, 785, w - 192, 190);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 38px Montserrat, Arial, sans-serif';
    ctx.fillText('UDARA PANAS LANGSUNG TERSAPU!', w / 2, 860);
    ctx.fillStyle = '#7CFFBA';
    ctx.font = '900 44px "Courier Prime", monospace';
    ctx.fillText(`SUHU RUANG: 34°C → ${liveTemp}°C`, w / 2, 930);
  } else {
    // Side Cross-Section: Stack Effect (Hot Air Rises out Top Roster/Exhaust!)
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 9;
    // House polygon with pitched roof
    ctx.beginPath();
    ctx.moveTo(150, 680);
    ctx.lineTo(150, 390);
    ctx.lineTo(480, 225);
    ctx.lineTo(810, 390);
    ctx.lineTo(810, 680);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fill();

    // Cool air entering low-left
    ctx.strokeStyle = '#6CE6F5';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(75, 580);
    ctx.lineTo(150 + 260 * p, 580);
    ctx.stroke();

    // Hot air rising & exiting high-right through Roster / Exhaust Fan!
    ctx.strokeStyle = '#FF785A';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(450, 560);
    ctx.quadraticCurveTo(540, 410, 825, 410 - 15 * p);
    ctx.stroke();

    // Upper Roster/Exhaust highlight badge
    ctx.fillStyle = '#4FF09E';
    ctx.fillRect(796, 376, 32, 74);
    ctx.fillStyle = '#7CFFBA';
    ctx.font = '900 26px "Courier Prime", monospace';
    ctx.fillText('ROSTER / EXHAUST', 760, 355);

    ctx.fillStyle = '#6CE6F5';
    ctx.fillText('UDARA SEJUK MASUK', 270, 635);
    ctx.fillStyle = '#FF9C8A';
    ctx.fillText('UDARA PANAS NAIK ↑', 485, 470);

    ctx.fillStyle = 'rgba(47, 163, 107, 0.34)';
    ctx.fillRect(96, 775, w - 192, 195);
    ctx.strokeStyle = '#4FF09E';
    ctx.lineWidth = 6;
    ctx.strokeRect(96, 775, w - 192, 195);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 36px Montserrat, Arial, sans-serif';
    ctx.fillText('EFEK CEROBONG ALAMI', w / 2, 850);
    ctx.fillStyle = '#FFE45E';
    ctx.font = '800 30px "Courier Prime", monospace';
    ctx.fillText('PANAS KABUR LEWAT ATAS!', w / 2, 918);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Signature Papan Tulis DESAIN.md Episode 3 (Shot 15): 1 centang hijau + 10 balon tips pastel! */
const HOUSE_BUBBLES: Array<{ text: string; x: number; y: number; color: string; at: number }> = [
  { text: 'buka 2 sisi!', x: 195, y: 418, color: '#AEC4DE', at: 18 },
  { text: 'geser lemari', x: 475, y: 408, color: '#B5D1A8', at: 24 },
  { text: 'roster atas', x: 745, y: 422, color: '#E3CF8A', at: 30 },
  { text: 'exhaust fan', x: 245, y: 500, color: '#CDB3CC', at: 35 },
  { text: 'gorden tipis', x: 545, y: 494, color: '#DBA8A8', at: 40 },
  { text: 'cat terang', x: 785, y: 506, color: '#B5D1A8', at: 44 },
  { text: 'tanaman pot', x: 205, y: 582, color: '#E3CF8A', at: 48 },
  { text: 'udara jalan!', x: 485, y: 580, color: '#AEC4DE', at: 52 },
  { text: 'turun 4–5°C!', x: 755, y: 584, color: '#B5D1A8', at: 56 },
  { text: 'hemat AC!', x: 485, y: 332, color: '#E3CF8A', at: 60 },
];

export const createWhiteboardVentTexture = (localFrame: number): THREE.CanvasTexture => {
  const w = 960;
  const h = 680;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.whiteboardFrame;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.whiteboardBg;
  ctx.fillRect(26, 26, w - 52, h - 52);

  ctx.strokeStyle = EXPLAINER_TOKENS.worlds.interior.whiteboardInnerTeal;
  ctx.lineWidth = 8;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.whiteboardInnerTeal;
  ctx.font = '800 30px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('TRIK RUMAH TIPE 36 ADEM TANPA RENOVASI', 64, 98);

  ctx.fillStyle = INK;
  ctx.font = '900 40px Montserrat, Arial, sans-serif';
  ctx.fillText('1. VENTILASI SILANG 2 SISI', 64, 174);
  ctx.font = '800 32px Inter, Arial, sans-serif';
  ctx.fillText('Suhu Turun 4–5°C Alami!', 64, 224);

  const ckProg = Math.min(1, Math.max(0, (localFrame - 10) / 5));
  if (ckProg > 0) {
    ctx.strokeStyle = EXPLAINER_TOKENS.diegeticUI.checkmarkGreen;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(785, 165);
    const p1 = Math.min(1, ckProg * 2);
    ctx.lineTo(785 + 32 * p1, 165 + 34 * p1);
    if (ckProg > 0.5) {
      const p2 = (ckProg - 0.5) * 2;
      ctx.lineTo(817 + 62 * p2, 199 - 68 * p2);
    }
    ctx.stroke();
  }

  ctx.fillStyle = '#B0A38E';
  ctx.fillRect(64, 262, w - 128, 4);

  ctx.fillStyle = '#7A7368';
  ctx.font = '600 22px Inter, Arial, sans-serif';
  ctx.fillText('2. geser lemari penghalang + tambah roster / exhaust atas', 64, 304);

  for (const b of HOUSE_BUBBLES) {
    if (localFrame < b.at) continue;
    const t = Math.min(1, (localFrame - b.at) / 5);
    const sc = t < 0.7 ? (t / 0.7) * 1.1 : 1.1 - ((t - 0.7) / 0.3) * 0.1;

    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(sc, sc);
    ctx.font = '800 26px Inter, Arial, sans-serif';
    const tw = ctx.measureText(b.text).width;
    const rx = tw / 2 + 26;
    const ry = 30;

    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.text, 0, 2);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};
