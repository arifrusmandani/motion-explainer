import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';

// Deterministic PRNG for procedural grunge textures (consistent across Remotion threads!)
const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

let cachedGradient: THREE.DataTexture | null = null;
/** Bright daylight 4-step toon ramp (DESAIN.md: cerah, bersih, tidak gelap muram). */
export const getExplainerToonGradientMap = (): THREE.DataTexture => {
  if (cachedGradient) return cachedGradient;
  const data = new Uint8Array([152, 196, 232, 255]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  cachedGradient = tex;
  return tex;
};

let cachedPlaster: THREE.CanvasTexture | null = null;
/** Dinding plester krem (#C2B4A4) bertekstur grunge halus + wainscot bawah toska (#369A82). */
export const getPlasterWallTexture = (): THREE.CanvasTexture => {
  if (cachedPlaster) return cachedPlaster;
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(101);

  // Upper plaster
  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.wallPlaster;
  ctx.fillRect(0, 0, w, h);

  // Organic plaster blotches & warm cement grunge
  for (let i = 0; i < 650; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 8 + rand() * 38;
    const dark = rand() > 0.45;
    ctx.fillStyle = dark
      ? `rgba(115, 92, 70, ${0.03 + rand() * 0.05})`
      : `rgba(245, 236, 220, ${0.03 + rand() * 0.05})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lower teal wainscoting (bottom 26%)
  const wainY = Math.floor(h * 0.74);
  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.wainscotTeal;
  ctx.fillRect(0, wainY, w, h - wainY);
  // Subtle grunge over teal
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = `rgba(20, 60, 50, ${0.04 + rand() * 0.05})`;
    ctx.beginPath();
    ctx.arc(rand() * w, wainY + rand() * (h - wainY), 10 + rand() * 25, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wooden dado rail dividing plaster & teal wainscot
  ctx.fillStyle = '#5D361C';
  ctx.fillRect(0, wainY - 10, w, 14);
  ctx.fillStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.fillRect(0, wainY - 12, w, 3);
  ctx.fillRect(0, wainY + 3, w, 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedPlaster = tex;
  return tex;
};

let cachedFloor: THREE.CanvasTexture | null = null;
/** Lantai papan kayu hangat (#A98C6D) dengan garis nat papan. */
export const getWoodFloorTexture = (): THREE.CanvasTexture => {
  if (cachedFloor) return cachedFloor;
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(202);

  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.woodFloor;
  ctx.fillRect(0, 0, w, h);

  const planks = 12;
  const pw = w / planks;
  for (let p = 0; p < planks; p++) {
    const shade = (rand() - 0.5) * 24;
    ctx.fillStyle = `rgb(${Math.round(169 + shade)}, ${Math.round(140 + shade * 0.85)}, ${Math.round(109 + shade * 0.7)})`;
    ctx.fillRect(p * pw, 0, pw, h);

    // Grain streaks
    for (let g = 0; g < 18; g++) {
      ctx.fillStyle = `rgba(88, 56, 30, ${0.06 + rand() * 0.08})`;
      ctx.fillRect(p * pw + rand() * pw, 0, 2 + rand() * 3, h);
    }

    // Plank seam
    ctx.fillStyle = 'rgba(22, 8, 19, 0.35)';
    ctx.fillRect(p * pw, 0, 3, h);
    // Horizontal cross seam
    const cy = Math.floor(rand() * h);
    ctx.fillRect(p * pw, cy, pw, 2.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedFloor = tex;
  return tex;
};

let cachedBatik: THREE.CanvasTexture | null = null;
/** Taplak batik oval emas-cokelat khas DESAIN.md (#CDAB1E / #9C6003). */
export const getBatikGoldTexture = (): THREE.CanvasTexture => {
  if (cachedBatik) return cachedBatik;
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.batikBrown;
  ctx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 6;
  const cw = size / cols;
  const ch = size / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = (c + (r % 2 === 0 ? 0.5 : 0)) * cw;
      const cy = (r + 0.5) * ch;
      ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.batikGold;
      ctx.beginPath();
      ctx.ellipse(cx, cy, cw * 0.38, ch * 0.32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7D4106';
      ctx.beginPath();
      ctx.ellipse(cx, cy, cw * 0.16, ch * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedBatik = tex;
  return tex;
};

let cachedConcrete: THREE.CanvasTexture | null = null;
/** Dinding beton luar rumah (#C5C6DD) untuk set Outdoor AC Unit. */
export const getExteriorConcreteTexture = (): THREE.CanvasTexture => {
  if (cachedConcrete) return cachedConcrete;
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(303);

  ctx.fillStyle = EXPLAINER_TOKENS.worlds.exterior.concreteWall;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 420; i++) {
    ctx.fillStyle =
      rand() > 0.5
        ? `rgba(90, 95, 118, ${0.04 + rand() * 0.05})`
        : `rgba(240, 242, 252, ${0.04 + rand() * 0.05})`;
    ctx.beginPath();
    ctx.arc(rand() * w, rand() * h, 12 + rand() * 40, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle formwork concrete panel lines
  ctx.strokeStyle = 'rgba(22, 8, 19, 0.22)';
  ctx.lineWidth = 3;
  for (let y = 0; y < h; y += 256) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (let x = 0; x < w; x += 256) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedConcrete = tex;
  return tex;
};

let cachedBlueprintBg: THREE.CanvasTexture | null = null;
/** Latar Blueprint X-Ray (#193C66 / #295586) dengan grid teknik presisi. */
export const getBlueprintGridTexture = (): THREE.CanvasTexture => {
  if (cachedBlueprintBg) return cachedBlueprintBg;
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 80, w * 0.5, h * 0.5, 720);
  grad.addColorStop(0, '#2C5E96');
  grad.addColorStop(1, '#16355B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Minor grid
  ctx.strokeStyle = 'rgba(215, 235, 255, 0.13)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i <= w; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(w, i);
    ctx.stroke();
  }

  // Major grid
  ctx.strokeStyle = 'rgba(225, 242, 255, 0.30)';
  ctx.lineWidth = 2.5;
  for (let i = 0; i <= w; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(w, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedBlueprintBg = tex;
  return tex;
};

// ============================================================================
// DYNAMIC DIEGETIC TEXTURES (In-World Typography — ZERO screen-space subtitles)
// ============================================================================

/** Panel LED depan unit AC dinding (misal "16°C" merah panas vs "25°C" hijau adem). */
export const createAcFrontTexture = (
  tempC: number,
  alertHot: boolean,
  blinkOn: boolean,
): THREE.CanvasTexture => {
  const w = 512;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EDEAE2';
  ctx.fillRect(0, 0, w, h);

  // Top & vent trim lines
  ctx.fillStyle = '#D5CFC3';
  ctx.fillRect(0, 114, w, 46);
  ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.lineWidth = 5;
  ctx.strokeRect(3, 3, w - 6, h - 6);
  ctx.beginPath();
  ctx.moveTo(0, 114);
  ctx.lineTo(w, 114);
  ctx.stroke();

  // Brand badge left
  ctx.fillStyle = '#524943';
  ctx.font = '800 22px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SEJUK-PRO 1 PK', 26, 48);

  // Digital LED display box right
  ctx.fillStyle = '#18141B';
  ctx.fillRect(326, 22, 154, 72);
  ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.lineWidth = 4;
  ctx.strokeRect(326, 22, 154, 72);

  // Glowing LED temperature digits
  const ledColor = alertHot ? (blinkOn ? '#FF4B3E' : '#FF8877') : '#38E38B';
  ctx.fillStyle = ledColor;
  ctx.font = '900 46px "Courier Prime", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${tempC}°C`, 403, 73);

  // Status indicator dot
  ctx.fillStyle = alertHot ? '#FF3B30' : '#2ED573';
  ctx.beginPath();
  ctx.arc(302, 58, 9, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Layar LCD + tombol Remote AC raksasa (dipakai di S01/S02/S03/S16/S17). */
export const createAcRemoteTexture = (
  tempC: number,
  pressingDown: boolean,
  isCoolOptimal = false,
): THREE.CanvasTexture => {
  const w = 320;
  const h = 680;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Remote body
  ctx.fillStyle = '#E5DFD3';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, w - 10, h - 10);

  // LCD bezel
  ctx.fillStyle = '#2A2730';
  ctx.fillRect(28, 34, w - 56, 210);
  // LCD green-grey retro screen
  ctx.fillStyle = isCoolOptimal ? '#B9E2C4' : '#B7C7B2';
  ctx.fillRect(42, 48, w - 84, 182);

  ctx.fillStyle = '#141B14';
  ctx.font = '700 20px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(isCoolOptimal ? 'MODE: ECO' : 'MODE: COOL', 56, 82);
  ctx.fillText('FAN: MAX', 56, 214);

  // Giant temperature readout
  ctx.fillStyle = tempC <= 18 ? '#9E141B' : '#124D2E';
  ctx.font = '900 84px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${tempC}°C`, w / 2, 168);

  // Power button (red)
  ctx.fillStyle = '#C92A2A';
  ctx.beginPath();
  ctx.arc(82, 310, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.lineWidth = 5;
  ctx.stroke();

  // Temp UP / DOWN big pill buttons
  const drawBtn = (y: number, label: string, active: boolean) => {
    ctx.fillStyle = active ? '#E8AD4E' : '#C8C1B4';
    ctx.fillRect(142, y, 134, 72);
    ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
    ctx.lineWidth = 5;
    ctx.strokeRect(142, y, 134, 72);
    ctx.fillStyle = EXPLAINER_TOKENS.outline.ink;
    ctx.font = '900 32px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, 209, y + 48);
  };
  drawBtn(286, '▲', false);
  drawBtn(378, '▼', pressingDown);

  // Lower utility buttons
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const bx = 42 + c * 82;
      const by = 492 + r * 68;
      ctx.fillStyle = '#B8B0A2';
      ctx.fillRect(bx, by, 68, 46);
      ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, by, 68, 46);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Meteran Listrik Prabayar PLN khas Indonesia (ikonik!) dengan angka kWh live + stempel BOROS! */
export const createPlnMeterTexture = (
  kwh: number,
  isAlarm: boolean,
  blinkOn: boolean,
  stampProgress = 0,
): THREE.CanvasTexture => {
  const w = 512;
  const h = 720;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Off-white plastic casing
  ctx.fillStyle = '#DDD6C9';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, w - 12, h - 12);

  // PLN Yellow-Blue top stripe
  ctx.fillStyle = '#1C4E94';
  ctx.fillRect(14, 14, w - 28, 76);
  ctx.fillStyle = '#E8C52E';
  ctx.fillRect(14, 78, w - 28, 16);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 32px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('METERAN PLN', 34, 62);
  ctx.fillStyle = '#FFE87A';
  ctx.font = '800 22px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('1300 VA', w - 34, 60);

  // LCD Screen
  ctx.fillStyle = '#242329';
  ctx.fillRect(42, 122, w - 84, 152);
  ctx.fillStyle = isAlarm && blinkOn ? '#F3B4A8' : '#A9BE9E';
  ctx.fillRect(56, 136, w - 112, 124);

  ctx.fillStyle = '#111912';
  ctx.font = '700 22px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(isAlarm ? 'SISA TOKEN RENDAH!' : 'SISA TOKEN OK', 72, 170);

  ctx.fillStyle = isAlarm ? '#9E0E17' : '#133A1E';
  ctx.font = '900 66px "Courier Prime", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`${kwh.toFixed(1)} kWh`, w - 72, 240);

  // Alarm LED (blinking red!)
  ctx.fillStyle = isAlarm ? (blinkOn ? '#FF2424' : '#7A1616') : '#29B866';
  ctx.beginPath();
  ctx.arc(82, 326, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.font = '800 22px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(isAlarm ? 'TIT! TIT! TIT!' : 'DAYA NORMAL', 118, 334);

  // Keypad 3x4 (iconic blue & red enter)
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '←', '0', '↵'];
  for (let i = 0; i < 12; i++) {
    const r = Math.floor(i / 3);
    const c = i % 3;
    const kx = 74 + c * 126;
    const ky = 382 + r * 74;
    ctx.fillStyle = i === 9 ? '#C93A2B' : i === 11 ? '#2A8F5C' : '#2A5A96';
    ctx.fillRect(kx, ky, 102, 56);
    ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
    ctx.lineWidth = 4;
    ctx.strokeRect(kx, ky, 102, 56);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 28px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(keys[i], kx + 51, ky + 38);
  }

  // Distressed Red Rubber Stamp: "BOROS!"
  if (stampProgress > 0.01) {
    const sc = 1.75 - 0.75 * Math.min(1, stampProgress);
    ctx.save();
    ctx.translate(w * 0.52, h * 0.54);
    ctx.rotate(-0.16);
    ctx.scale(sc, sc);
    ctx.globalAlpha = Math.min(0.92, stampProgress * 1.4);
    ctx.strokeStyle = EXPLAINER_TOKENS.diegeticUI.stampRed;
    ctx.lineWidth = 10;
    ctx.strokeRect(-165, -56, 330, 112);
    ctx.lineWidth = 4;
    ctx.strokeRect(-153, -44, 306, 88);
    ctx.fillStyle = EXPLAINER_TOKENS.diegeticUI.stampRed;
    ctx.font = '900 68px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('BOROS!', 0, 24);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Kertas Tagihan Listrik Merah di tangan Bapak (Shot 08). */
export const createPlnBillTexture = (): THREE.CanvasTexture => {
  const w = 420;
  const h = 540;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F2EAD9';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#B83444';
  ctx.fillRect(0, 0, w, 92);
  ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 30px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TAGIHAN LISTRIK', w / 2, 58);

  ctx.fillStyle = '#2B2018';
  ctx.font = '700 24px Inter, Arial, sans-serif';
  ctx.fillText('PEMAKAIAN AC 16°C', w / 2, 165);

  ctx.fillStyle = '#B83444';
  ctx.font = '900 50px Montserrat, Arial, sans-serif';
  ctx.fillText('Rp 1.480.000', w / 2, 245);

  ctx.fillStyle = '#7A6C5C';
  ctx.fillRect(48, 290, w - 96, 5);
  ctx.font = '700 22px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#332922';
  ctx.fillText('KOMPRESOR : 100% ON', 52, 350);
  ctx.fillText('JAM KERJA : NONSTOP', 52, 392);
  ctx.fillText('STATUS    : JEBOL!!', 52, 434);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Jam Dinding Analog yang jarumnya bisa berputar cepat (S01/S02/S05/S15). */
export const createWallClockTexture = (totalMinutes: number): THREE.CanvasTexture => {
  const size = 512;
  const cx = size / 2;
  const cy = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EFE8D8';
  ctx.beginPath();
  ctx.arc(cx, cy, 240, 0, Math.PI * 2);
  ctx.fill();

  // Outer teal-dark rim (DESAIN.md Balai Desa clock vibe)
  ctx.strokeStyle = '#2D7D6D';
  ctx.lineWidth = 26;
  ctx.beginPath();
  ctx.arc(cx, cy, 232, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, 244, 0, Math.PI * 2);
  ctx.stroke();

  // Hour ticks & numbers
  ctx.fillStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.font = '800 34px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const tx = cx + Math.cos(a) * 172;
    const ty = cy + Math.sin(a) * 172;
    ctx.fillText(String(i), tx, ty);
  }

  // Hour hand
  const hourAngle = ((totalMinutes / 60) % 12) * ((Math.PI * 2) / 12) - Math.PI / 2;
  ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hourAngle) * 105, cy + Math.sin(hourAngle) * 105);
  ctx.stroke();

  // Minute hand
  const minAngle = ((totalMinutes % 60) / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minAngle) * 155, cy + Math.sin(minAngle) * 155);
  ctx.stroke();

  // Center cap
  ctx.fillStyle = '#B83444';
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Diagram Teknis Blueprint X-Ray (Act 4: S09–S12, pengganti era 1957 dengan kontras palet total!). */
export const createBlueprintDiagramTexture = (
  mode: 'intro' | 'thermostat' | 'save25' | 'burn16',
  progress: number,
): THREE.CanvasTexture => {
  const w = 960;
  const h = 1120;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const p = Math.min(1, Math.max(0, progress));

  // Technical Blueprint background
  ctx.fillStyle = '#1E4674';
  ctx.fillRect(0, 0, w, h);

  // Fine technical grid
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

  // Double white engineering frame
  ctx.strokeStyle = '#E8F2FF';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, w - 48, h - 48);
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  // Header badge
  ctx.fillStyle = '#DDC39C';
  ctx.fillRect(58, 58, w - 116, 86);
  ctx.fillStyle = '#160813';
  ctx.font = '900 34px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  const titleMap = {
    intro: 'DIAGRAM CARA KERJA AC 1 PK',
    thermostat: 'REMOTE = GARIS FINIS SENSOR',
    save25: 'SETEL 25°C → KOMPRESOR ISTIRAHAT',
    burn16: 'SETEL 16°C → KERJA LEMBUR 100%',
  };
  ctx.fillText(titleMap[mode], w / 2, 114);

  if (mode === 'intro' || mode === 'thermostat') {
    // Draw clean schematic of AC vent blowing constant ~13°C air
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 5;
    ctx.strokeRect(110, 210, 740, 150);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(110, 210, 740, 150);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 32px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LUBANG ANGIN AC INDOOR', w / 2, 275);
    ctx.fillStyle = '#6CE6F5';
    ctx.font = '900 42px "Courier Prime", monospace';
    ctx.fillText('ANGIN KELUAR: ~13°C KONSTAN', w / 2, 332);

    // Animated cool airflow arrows
    const arrowLen = 190 * p;
    ctx.strokeStyle = '#6CE6F5';
    ctx.lineWidth = 8;
    for (const ax of [260, 480, 700]) {
      ctx.beginPath();
      ctx.moveTo(ax, 380);
      ctx.lineTo(ax, 380 + arrowLen);
      ctx.stroke();
      if (arrowLen > 30) {
        ctx.beginPath();
        ctx.moveTo(ax - 18, 380 + arrowLen - 22);
        ctx.lineTo(ax, 380 + arrowLen);
        ctx.lineTo(ax + 18, 380 + arrowLen - 22);
        ctx.stroke();
      }
    }

    // Thermostat finish line box
    ctx.fillStyle = 'rgba(232, 173, 78, 0.22)';
    ctx.fillRect(96, 620, w - 192, 210);
    ctx.strokeStyle = '#E8AD4E';
    ctx.lineWidth = 5;
    ctx.strokeRect(96, 620, w - 192, 210);
    ctx.fillStyle = '#F7D07A';
    ctx.font = '900 38px Montserrat, Arial, sans-serif';
    ctx.fillText(mode === 'intro' ? 'BAGAIMANA SENSOR BEKERJA?' : 'BUKAN PEDAL GAS!', w / 2, 695);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px "Courier Prime", monospace';
    ctx.fillText('16°C & 25°C → ANGIN SAMA DINGIN', w / 2, 755);
    ctx.fillText('BEDANYA: KAPAN KOMPRESOR STOP', w / 2, 798);

    // Footer scale stamp
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.font = '700 22px "Courier Prime", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('SKALA 1:10 | TERMOSTAT RUANGAN | LEMBAR 01/02', 64, h - 66);
  } else {
    // Live Power & Temperature comparison bars (save25 vs burn16)
    const isSave = mode === 'save25';
    // Room temperature curve reaching target (save25) vs failing to reach 16 (burn16)
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(110, 210);
    ctx.lineTo(110, 560);
    ctx.lineTo(860, 560);
    ctx.stroke();

    // Target dashed line
    const targetY = isSave ? 360 : 515;
    ctx.save();
    ctx.setLineDash([14, 10]);
    ctx.strokeStyle = isSave ? '#4FF09E' : '#FF5A52';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(110, targetY);
    ctx.lineTo(860, targetY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = isSave ? '#4FF09E' : '#FF7870';
    ctx.font = '900 28px "Courier Prime", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(isSave ? 'TARGET 25°C (TERCAPAI!)' : 'TARGET 16°C (MUSTAHIL!)', 850, targetY - 12);

    // Animated temperature curve
    ctx.strokeStyle = '#6CE6F5';
    ctx.lineWidth = 9;
    ctx.beginPath();
    const steps = Math.max(2, Math.floor(60 * p));
    for (let s = 0; s <= steps; s++) {
      const t = s / 60;
      const gx = 120 + t * 720;
      // Starts hot (32°C -> y=235), cools down to ~23.5°C (y=385) or flattens at 25°C (y=360)
      const gy = isSave
        ? 235 + 125 * Math.min(1, t * 2.1)
        : 235 + 165 * (1 - Math.exp(-t * 3.2));
      if (s === 0) ctx.moveTo(gx, gy);
      else ctx.lineTo(gx, gy);
    }
    ctx.stroke();

    // Relay status callout box
    const triggered = p > 0.48;
    ctx.fillStyle = isSave
      ? triggered
        ? 'rgba(47, 163, 107, 0.32)'
        : 'rgba(255,255,255,0.1)'
      : 'rgba(212, 58, 58, 0.34)';
    ctx.fillRect(96, 610, w - 192, 165);
    ctx.strokeStyle = isSave ? '#4FF09E' : '#FF5A52';
    ctx.lineWidth = 5;
    ctx.strokeRect(96, 610, w - 192, 165);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 40px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      isSave
        ? triggered
          ? 'KLIK! KOMPRESOR ISTIRAHAT'
          : 'MENDINGINKAN KAMAR...'
        : 'KOMPRESOR 100% NONSTOP!',
      w / 2,
      682,
    );

    ctx.fillStyle = isSave ? '#7CFFBA' : '#FF948C';
    ctx.font = '900 46px "Courier Prime", monospace';
    ctx.fillText(
      isSave ? (triggered ? 'DAYA: 850W → 40W!' : 'DAYA: 850W') : 'DAYA: 850W TERUS!',
      w / 2,
      746,
    );

    // Side-by-side bill comparison bars at bottom
    const bar1H = 195 * p;
    const bar2H = 115 * p;
    // Bar 16°C (Red Tall)
    ctx.fillStyle = '#D43A3A';
    ctx.fillRect(190, 1010 - bar1H, 220, bar1H);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.strokeRect(190, 1010 - bar1H, 220, bar1H);
    // Bar 25°C (Green Short)
    ctx.fillStyle = '#2FA36B';
    ctx.fillRect(550, 1010 - bar2H, 220, bar2H);
    ctx.strokeRect(550, 1010 - bar2H, 220, bar2H);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 28px Montserrat, Arial, sans-serif';
    ctx.fillText('16°C (BOROS)', 300, 1052);
    ctx.fillText('25°C (HEMAT)', 660, 1052);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Signature Papan Tulis DESAIN.md (Shot 14): 1 centang hijau + 10 balon tips pastel meledak beruntun! */
const TIP_BUBBLES: Array<{ text: string; x: number; y: number; color: string; at: number }> = [
  { text: '+ kipas 40W', x: 185, y: 420, color: '#B5D1A8', at: 24 },
  { text: 'adem merata!', x: 470, y: 410, color: '#AEC4DE', at: 30 },
  { text: 'hemat 30%!', x: 745, y: 425, color: '#E3CF8A', at: 35 },
  { text: 'tutup pintu', x: 255, y: 500, color: '#CDB3CC', at: 40 },
  { text: 'cuci filter', x: 560, y: 495, color: '#DBA8A8', at: 44 },
  { text: 'mode sleep', x: 800, y: 508, color: '#B5D1A8', at: 48 },
  { text: 'timer 2 jam', x: 195, y: 582, color: '#E3CF8A', at: 52 },
  { text: 'token awet!', x: 475, y: 580, color: '#B5D1A8', at: 56 },
  { text: 'kompresor awet', x: 735, y: 585, color: '#AEC4DE', at: 60 },
  { text: 'tagihan turun!', x: 475, y: 332, color: '#E3CF8A', at: 64 },
];

export const createWhiteboardTipsTexture = (localFrame: number): THREE.CanvasTexture => {
  const w = 960;
  const h = 680;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Wood frame + board
  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.whiteboardFrame;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.whiteboardBg;
  ctx.fillRect(26, 26, w - 52, h - 52);

  // Inner teal accent border (exact DESAIN.md!)
  ctx.strokeStyle = EXPLAINER_TOKENS.worlds.interior.whiteboardInnerTeal;
  ctx.lineWidth = 8;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  // Header
  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.whiteboardInnerTeal;
  ctx.font = '800 32px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('TIPS HEMAT AC RUMAH TANGGA', 68, 98);

  // Item 1 (Big Bold)
  ctx.fillStyle = EXPLAINER_TOKENS.outline.ink;
  ctx.font = '900 44px Montserrat, Arial, sans-serif';
  ctx.fillText('1. SETEL AC 24–25°C', 68, 174);
  ctx.font = '800 34px Inter, Arial, sans-serif';
  ctx.fillText('Listrik Hemat Hingga 30%', 68, 224);

  // Animated green checkmark (4f draw-on!)
  const ckProg = Math.min(1, Math.max(0, (localFrame - 14) / 5));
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

  // Divider
  ctx.fillStyle = '#B0A38E';
  ctx.fillRect(64, 262, w - 128, 4);

  // Item 2 (Tiny grey text — exact comedic contrast!)
  ctx.fillStyle = '#7A7368';
  ctx.font = '600 22px Inter, Arial, sans-serif';
  ctx.fillText('2. tambah kipas angin 40 watt + kebiasaan kecil di rumah', 68, 304);

  // 10 Pastel Bubbles popping in!
  for (const b of TIP_BUBBLES) {
    if (localFrame < b.at) continue;
    const t = Math.min(1, (localFrame - b.at) / 5);
    // Snappy overshoot spring curve
    const sc = t < 0.7 ? (t / 0.7) * 1.1 : 1.1 - ((t - 0.7) / 0.3) * 0.1;

    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(sc, sc);
    ctx.font = '800 26px Inter, Arial, sans-serif';
    const tw = ctx.measureText(b.text).width;
    const rx = tw / 2 + 28;
    const ry = 30;

    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = EXPLAINER_TOKENS.outline.ink;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = EXPLAINER_TOKENS.outline.ink;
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
