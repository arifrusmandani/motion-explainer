import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';

const INK = EXPLAINER_TOKENS.outline.ink;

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

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
};

/** Label toples kue raksasa di ruang tamu (Hero Anchor Loop Ep4!). */
export const createForbiddenCookieJarTexture = (alertRed: boolean): THREE.CanvasTexture => {
  const w = 640;
  const h = 420;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F7EFE0';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  // Header stripe
  ctx.fillStyle = alertRed ? '#CA2C26' : '#2FA36B';
  ctx.fillRect(18, 18, w - 36, 124);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 58px Montserrat, Arial Black, sans-serif';
  ctx.fillText(alertRed ? 'DILARANG!' : 'KUE KELUARGA', w / 2, 82);

  // Sub-label
  ctx.fillStyle = INK;
  ctx.font = '900 50px Montserrat, Arial Black, sans-serif';
  ctx.fillText(alertRed ? 'JANGAN SENTUH' : 'BOLEH AMBIL 1', w / 2, 224);

  // Cute cookie badge bar
  drawRoundedRect(ctx, 84, 286, w - 168, 86, 22);
  ctx.fillStyle = alertRed ? '#F6D155' : '#D5F2E3';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = '800 38px Montserrat, Arial Black, sans-serif';
  ctx.fillText('TOPLES KUE COKLAT', w / 2, 330);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Label kardus paket baru Bapak untuk twist Act 5! */
export const createMysteryParcelTexture = (): THREE.CanvasTexture => {
  const w = 640;
  const h = 440;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#C99B63';
  ctx.fillRect(0, 0, w, h);

  // Cardboard tape
  ctx.fillStyle = '#D9B684';
  ctx.fillRect(0, 180, w, 68);

  // White shipping sticker
  drawRoundedRect(ctx, 48, 36, w - 96, 150, 14);
  ctx.fillStyle = '#FAF5EA';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 38px Montserrat, Arial Black, sans-serif';
  ctx.fillText('PAKET BARU BAPAK', w / 2, 88);
  ctx.font = '700 28px "Courier Prime", monospace';
  ctx.fillText('RESI: #BAPAK-RAHASIA-04', w / 2, 142);

  // Red diagonal warning banner
  ctx.save();
  ctx.translate(w / 2, 316);
  ctx.rotate(-0.07);
  drawRoundedRect(ctx, -268, -66, 536, 132, 18);
  ctx.fillStyle = '#CA2C26';
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.fillStyle = '#FFE84A';
  ctx.font = '900 54px Montserrat, Arial Black, sans-serif';
  ctx.fillText('JANGAN DIBUKA!', 0, 4);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

let cachedVintageWall: THREE.CanvasTexture | null = null;
/** Wallpaper Vintage Lab Psikologi 1966 (DESAIN.md Section 2.4: hijau gelap #144919 + polkadot emas + ochre #B6986A!). */
export const getVintageLabWallTexture = (): THREE.CanvasTexture => {
  if (cachedVintageWall) return cachedVintageWall;
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(1966);

  // Upper warm vintage ochre plaster (#B6986A from DESAIN.md)
  ctx.fillStyle = '#B6986A';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle =
      rand() > 0.5 ? `rgba(82, 54, 24, ${0.04 + rand() * 0.05})` : `rgba(255, 240, 200, ${0.04 + rand() * 0.05})`;
    ctx.beginPath();
    ctx.arc(rand() * w, rand() * h * 0.52, 10 + rand() * 32, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lower classic 1966 deep forest green wallpaper (#144919 from DESAIN.md) with gold dots!
  const splitY = Math.floor(h * 0.48);
  ctx.fillStyle = '#144919';
  ctx.fillRect(0, splitY, w, h - splitY);

  // Vintage vertical stripes
  ctx.fillStyle = 'rgba(255, 224, 150, 0.06)';
  for (let x = 0; x < w; x += 64) {
    ctx.fillRect(x, splitY, 18, h - splitY);
  }
  // Vintage golden polka dots
  ctx.fillStyle = 'rgba(218, 178, 92, 0.28)';
  for (let y = splitY + 36; y < h; y += 72) {
    const offset = ((y - splitY) / 72) % 2 === 0 ? 0 : 36;
    for (let x = offset + 18; x < w; x += 72) {
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Mahogany wooden trim rail
  ctx.fillStyle = '#4A2C1D';
  ctx.fillRect(0, splitY - 14, w, 28);
  ctx.fillStyle = INK;
  ctx.fillRect(0, splitY - 16, w, 4);
  ctx.fillRect(0, splitY + 14, w, 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedVintageWall = tex;
  return tex;
};

/** Kertas mesin tik 1966 Jack Brehm (Courier Prime monospace — DESAIN.md!). */
export const createTypewriter1966PaperTexture = (progress: number): THREE.CanvasTexture => {
  const w = 720;
  const h = 880;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EFE3C8';
  ctx.fillRect(0, 0, w, h);

  // Subtle paper ruled lines
  ctx.strokeStyle = 'rgba(130, 108, 76, 0.22)';
  ctx.lineWidth = 2;
  for (let y = 130; y < h - 60; y += 54) {
    ctx.beginPath();
    ctx.moveTo(46, y);
    ctx.lineTo(w - 46, y);
    ctx.stroke();
  }

  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  // Red archive stamp badge
  drawRoundedRect(ctx, 48, 38, 268, 68, 12);
  ctx.fillStyle = '#B83444';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 36px "Courier Prime", monospace';
  ctx.fillText('ARSIP 1966', 182, 74);

  // Typewriter reveal text
  const p = Math.max(0, Math.min(1, progress));
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.font = '700 44px "Courier Prime", monospace';
  const lines = [
    'PENELITI:',
    'JACK W. BREHM (1966)',
    '',
    'TEORI:',
    'PSYCHOLOGICAL',
    'REACTANCE',
    '',
    'HASIL LAB:',
    'LARANGAN KERAS =>',
    'OTAK MELAWAN!',
  ];
  const totalChars = lines.join('').length;
  let remaining = Math.ceil(p * totalChars);

  lines.forEach((line, idx) => {
    const take = Math.max(0, Math.min(line.length, remaining));
    remaining -= line.length;
    if (take <= 0) return;
    const shown = line.slice(0, take);
    const ly = 168 + idx * 64;
    if (idx === 4 || idx === 5) {
      ctx.fillStyle = '#B83444';
      ctx.font = '900 54px Montserrat, Arial Black, sans-serif';
    } else if (idx === 9) {
      ctx.fillStyle = '#144919';
      ctx.font = '900 48px Montserrat, Arial Black, sans-serif';
    } else {
      ctx.fillStyle = INK;
      ctx.font = '700 40px "Courier Prime", monospace';
    }
    ctx.fillText(shown, 52, ly);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Plakat kuningan di bawah Tombol Merah Raksasa ("DILARANG DITEKAN!"). */
export const createRedButtonPlaqueTexture = (pressed: boolean): THREE.CanvasTexture => {
  const w = 720;
  const h = 300;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = pressed ? '#CA2C26' : '#E8AD4E';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 18;
  ctx.strokeRect(12, 12, w - 24, h - 24);

  // Corner brass rivets
  for (const [rx, ry] of [
    [48, 48],
    [w - 48, 48],
    [48, h - 48],
    [w - 48, h - 48],
  ]) {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(rx, ry, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = pressed ? '#FFE84A' : INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 64px Montserrat, Arial Black, sans-serif';
  ctx.fillText(pressed ? 'TERTEKAN!!' : 'DILARANG', w / 2, 108);
  ctx.font = '900 58px Montserrat, Arial Black, sans-serif';
  ctx.fillText(pressed ? 'ALARM KENDALI!' : 'DITEKAN!', w / 2, 198);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Label pada balok penekan pegas & banner pantulan pegas 3D. */
export const createSpringBadgeTexture = (mode: 'pressBlock' | 'reboundBanner'): THREE.CanvasTexture => {
  const w = 640;
  const h = 240;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = mode === 'pressBlock' ? '#CA2C26' : '#F4C95D';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 16;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.fillStyle = mode === 'pressBlock' ? '#FFFFFF' : INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 52px Montserrat, Arial Black, sans-serif';
  ctx.fillText(mode === 'pressBlock' ? '"JANGAN!"' : 'MAKIN MELAWAN!', w / 2, 92);
  ctx.font = '800 34px Montserrat, Arial Black, sans-serif';
  ctx.fillText(mode === 'pressBlock' ? 'TEKANAN LARANGAN' : 'PANTULAN REAKTANSI!', w / 2, 174);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Layar X-Ray Otak Anak Memfilter Kata Negatif: "JANGAN" pudar -> "LARI!" menyala neon! */
export const createBrainFilterTexture = (
  progress: number,
  mode: 'filterFade' | 'explodeNeon',
): THREE.CanvasTexture => {
  const w = 1024;
  const h = 1320;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Deep blueprint indigo background
  ctx.fillStyle = '#183760';
  ctx.fillRect(0, 0, w, h);

  // Crisp blueprint grid
  ctx.strokeStyle = 'rgba(210, 232, 255, 0.16)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= w; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Outer frame
  ctx.strokeStyle = '#9BC8F5';
  ctx.lineWidth = 10;
  ctx.strokeRect(26, 26, w - 52, h - 52);

  // Header badge
  drawRoundedRect(ctx, 90, 68, w - 180, 108, 22);
  ctx.fillStyle = '#E8AD4E';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
  ctx.fillText('FILTER OTAK ANAK KECIL', w / 2, 124);

  // Stylized cartoon brain cloud silhouette in center
  const bx = w / 2;
  const by = 570;
  ctx.fillStyle = '#F2A2B4';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(bx - 135, by - 40, 145, 0, Math.PI * 2);
  ctx.arc(bx + 135, by - 40, 145, 0, Math.PI * 2);
  ctx.arc(bx, by - 110, 155, 0, Math.PI * 2);
  ctx.arc(bx - 95, by + 85, 125, 0, Math.PI * 2);
  ctx.arc(bx + 95, by + 85, 125, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Inner pale pink glow
  ctx.fillStyle = '#FAC4D0';
  ctx.beginPath();
  ctx.ellipse(bx, by - 10, 220, 150, 0, 0, Math.PI * 2);
  ctx.fill();

  // Word 1: "JANGAN" fading out & crossed out as progress increases!
  const p = Math.max(0, Math.min(1, progress));
  const janganAlpha = mode === 'explodeNeon' ? 0.16 : Math.max(0.18, 1 - p * 0.85);
  ctx.save();
  ctx.globalAlpha = janganAlpha;
  drawRoundedRect(ctx, 130, 405, 764, 118, 20);
  ctx.fillStyle = '#D63E3E';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 68px Montserrat, Arial Black, sans-serif';
  ctx.fillText('JANGAN', w / 2, 466);
  ctx.restore();

  // Red strike-through over "JANGAN"
  if (p > 0.25 || mode === 'explodeNeon') {
    const strikeP = mode === 'explodeNeon' ? 1 : Math.min(1, (p - 0.25) / 0.35);
    ctx.strokeStyle = '#FF4D4D';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(160, 466);
    ctx.lineTo(160 + (w - 320) * strikeP, 466);
    ctx.stroke();
  }

  // Word 2: "LARI!" exploding bright neon yellow!
  const neonScale = mode === 'explodeNeon' ? 1.08 + Math.sin(p * Math.PI * 4) * 0.06 : 0.92 + p * 0.22;
  ctx.save();
  ctx.translate(w / 2, 650);
  ctx.scale(neonScale, neonScale);

  // Radiating neon comic rays
  if (mode === 'explodeNeon' || p > 0.45) {
    ctx.strokeStyle = '#FFE84A';
    ctx.lineWidth = 10;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 235, Math.sin(a) * 100);
      ctx.lineTo(Math.cos(a) * 310, Math.sin(a) * 145);
      ctx.stroke();
    }
  }

  drawRoundedRect(ctx, -230, -82, 460, 164, 28);
  ctx.fillStyle = '#FFE84A';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 12;
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = '900 104px Montserrat, Arial Black, sans-serif';
  ctx.fillText('LARI!', 0, 8);
  ctx.restore();

  // Bottom takeaway footer
  drawRoundedRect(ctx, 84, 940, w - 168, 250, 26);
  ctx.fillStyle = '#EFE6D5';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.stroke();

  ctx.fillStyle = '#B83444';
  ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
  ctx.fillText('KATA NEGATIF SERING LOLOS!', w / 2, 1020);
  ctx.fillStyle = INK;
  ctx.font = '800 40px Montserrat, Arial Black, sans-serif';
  ctx.fillText('Otak langsung membayangkan', w / 2, 1094);
  ctx.fillText('aksi "LARI" yang terlarang!', w / 2, 1148);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Kartu Dialog 3D 180-Degree Flip (Red X Larangan -> Green Check Arahan, atau Pilihan A vs B!). */
export const createFlipCardTexture = (
  kind: 'frontBad' | 'backGood' | 'choiceA' | 'choiceB',
): THREE.CanvasTexture => {
  const w = 720;
  const h = 920;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const palette = {
    frontBad: { bg: '#FFF1F0', header: '#CA2C26', badge: 'X', tag: 'KALIMAT LARANGAN', main1: '"JANGAN', main2: 'LARI!"', sub: 'Picu Alarm Melawan' },
    backGood: { bg: '#EDFBF2', header: '#2FA36B', badge: '✓', tag: 'ARAHAN POSITIF', main1: '"JALAN PELAN', main2: 'YA, BIAR AMAN"', sub: 'Otak Langsung Paham!' },
    choiceA: { bg: '#FFF9E8', header: '#E09F1F', badge: 'A', tag: 'PILIHAN PERTAMA', main1: 'BERESKAN', main2: 'SEKARANG', sub: 'Langsung selesai!' },
    choiceB: { bg: '#EEF6FF', header: '#2667B0', badge: 'B', tag: 'PILIHAN KEDUA', main1: '5 MENIT', main2: 'LAGI YA', sub: 'Anak merasa punya kendali!' },
  }[kind];

  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = INK;
  ctx.lineWidth = 20;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  // Header band
  ctx.fillStyle = palette.header;
  ctx.fillRect(24, 24, w - 48, 136);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
  ctx.fillText(palette.tag, w / 2, 94);

  // Big circular emblem
  ctx.fillStyle = palette.header;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(w / 2, 315, 108, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 128px Montserrat, Arial Black, sans-serif';
  ctx.fillText(palette.badge, w / 2, 326);

  // Main headline
  ctx.fillStyle = INK;
  ctx.font = '900 66px Montserrat, Arial Black, sans-serif';
  ctx.fillText(palette.main1, w / 2, 540);
  ctx.fillText(palette.main2, w / 2, 626);

  // Bottom pill
  drawRoundedRect(ctx, 70, 728, w - 140, 114, 24);
  ctx.fillStyle = palette.header;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 38px Montserrat, Arial Black, sans-serif';
  ctx.fillText(palette.sub, w / 2, 787);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Whiteboard Act 5 Episode 4: "TRIK KOMUNIKASI ANTI DRAMA" + checkmark + 10 exploding pastel bubbles! */
export const createWhiteboardParentingTexture = (localFrame: number): THREE.CanvasTexture => {
  const w = 1024;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = EXPLAINER_TOKENS.worlds.interior.whiteboardBg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = EXPLAINER_TOKENS.worlds.interior.whiteboardInnerTeal;
  ctx.lineWidth = 14;
  ctx.strokeRect(24, 24, w - 48, h - 48);

  // Title
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 54px Montserrat, Arial Black, sans-serif';
  ctx.fillText('TRIK ANTI DRAMA', w / 2, 108);

  ctx.strokeStyle = '#2F8A5B';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(180, 152);
  ctx.lineTo(w - 180, 152);
  ctx.stroke();

  // 3 concise actionable parenting rules
  ctx.textAlign = 'left';
  ctx.font = '800 38px Montserrat, Arial Black, sans-serif';
  const rules = [
    '1. Ganti "JANGAN" -> Arahan Jelas',
    '2. Beri 2 Pilihan Terbatas (A / B)',
    '3. Nada Tenang & Sejajar Mata',
  ];
  rules.forEach((r, i) => {
    const ry = 238 + i * 96;
    ctx.fillStyle = i === 0 ? '#2D8773' : i === 1 ? '#1C4E94' : '#61105E';
    ctx.fillText(r, 76, ry);
  });

  // Animated green checkmark pop (around frame 24+)
  if (localFrame >= 20) {
    const p = Math.min(1, (localFrame - 20) / 14);
    ctx.strokeStyle = EXPLAINER_TOKENS.diegeticUI.checkmarkGreen;
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(418, 578);
    if (p < 0.45) {
      const sp = p / 0.45;
      ctx.lineTo(418 + 64 * sp, 578 + 66 * sp);
    } else {
      ctx.lineTo(482, 644);
      const sp = (p - 0.45) / 0.55;
      ctx.lineTo(482 + 132 * sp, 644 - 134 * sp);
    }
    ctx.stroke();
  }

  // 10 exploding pastel bubbles (DESAIN.md signature visual punch!)
  if (localFrame >= 36) {
    const bubbles = [
      { x: 112, y: 585, r: 42, c: 0, label: 'TENANG' },
      { x: 222, y: 655, r: 36, c: 1, label: 'PAHAM' },
      { x: 896, y: 580, r: 44, c: 2, label: 'PILIHAN' },
      { x: 786, y: 654, r: 38, c: 3, label: 'MANDIRI' },
      { x: 152, y: 494, r: 30, c: 4, label: 'AMAN' },
      { x: 874, y: 486, r: 32, c: 0, label: 'SEJAJAR' },
      { x: 318, y: 615, r: 28, c: 2, label: 'YUK!' },
      { x: 694, y: 604, r: 30, c: 1, label: 'SIAP!' },
      { x: 288, y: 518, r: 24, c: 3, label: 'OK' },
      { x: 732, y: 510, r: 26, c: 4, label: 'AKUR' },
    ];
    bubbles.forEach((b, idx) => {
      const fStart = 36 + idx * 4;
      if (localFrame < fStart) return;
      const t = Math.min(1, (localFrame - fStart) / 6);
      const sc = t < 0.7 ? (t / 0.7) * 1.15 : 1.15 - ((t - 0.7) / 0.3) * 0.15;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.scale(sc, sc);
      ctx.fillStyle = EXPLAINER_TOKENS.diegeticUI.bubbles[b.c];
      ctx.strokeStyle = INK;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 ${b.r > 34 ? 14.5 : 11.5}px Montserrat, Arial Black, sans-serif`;
      ctx.fillText(b.label, 0, 1);
      ctx.restore();
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};
