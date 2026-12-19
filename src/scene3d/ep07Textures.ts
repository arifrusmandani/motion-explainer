import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';

const INK = EXPLAINER_TOKENS.outline.ink;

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

/** Dinding keramik subway dapur Indonesia warna krem cerah + nat hijau mint halus. */
export const createKitchenTileWallTexture = (): THREE.CanvasTexture => {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FBF6EC';
  ctx.fillRect(0, 0, w, h);

  const cols = 4;
  const rows = 8;
  const tw = w / cols;
  const th = h / rows;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (tw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * tw + offset;
      const y = r * th;
      const shade = (r + c) % 3 === 0 ? '#FFFDF7' : (r + c) % 3 === 1 ? '#F7EFE0' : '#FCF7EB';
      ctx.fillStyle = shade;
      ctx.fillRect(x + 3, y + 3, tw - 6, th - 6);

      // Subtle glossy highlight on tile top edge
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillRect(x + 5, y + 5, tw - 10, 6);

      ctx.strokeStyle = '#D5DFD8';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 1.5, y + 1.5, tw - 3, th - 3);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2.2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Tekstur pori-pori spons kuning (bersih cerah, lembap kotor, atau panas mendidih). */
export const createSpongePoreTexture = (
  mode: 'clean' | 'dirty' | 'steaming',
): THREE.CanvasTexture => {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const baseColor =
    mode === 'dirty' ? '#DFBA34' : mode === 'steaming' ? '#FFE247' : '#FFDA33';
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, w, h);

  // Subtle grime patches when dirty
  if (mode === 'dirty') {
    for (let i = 0; i < 14; i++) {
      const gx = ((i * 97 + 43) % 440) + 36;
      const gy = ((i * 131 + 61) % 440) + 36;
      const gr = 38 + (i % 4) * 18;
      const grad = ctx.createRadialGradient(gx, gy, 4, gx, gy, gr);
      grad.addColorStop(0, 'rgba(92, 128, 34, 0.42)');
      grad.addColorStop(1, 'rgba(92, 128, 34, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(gx, gy, gr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Porous oval craters
  for (let i = 0; i < 68; i++) {
    const px = ((i * 73 + 29) % 472) + 20;
    const py = ((i * 113 + 47) % 472) + 20;
    const rx = 8 + (i % 5) * 4.5;
    const ry = 6 + ((i * 3) % 4) * 4;
    const rot = ((i * 37) % 180) * (Math.PI / 180);

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = mode === 'dirty' ? '#8E7318' : '#D99E12';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(rx * 0.18, ry * 0.18, rx * 0.65, ry * 0.65, 0, 0, Math.PI * 2);
    ctx.fillStyle = mode === 'dirty' ? '#4F691A' : '#B87C06';
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Panel HUD Mikroskop 1000x 3D di atas gua pori spons. */
export const createMicroscopeHudTexture = (
  mode: 'hotel5' | 'germany2017' | 'moraxella' | 'soapMyth',
  progress: number,
): THREE.CanvasTexture => {
  const w = 1024;
  const h = 420;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const p = Math.max(0, Math.min(1, progress));

  // Deep emerald microscope screen
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 32);
  ctx.fillStyle = '#0D2F27';
  ctx.fill();
  ctx.strokeStyle = '#7DFF6B';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Top badge bar
  drawRoundedRect(ctx, 42, 38, w - 84, 72, 20);
  ctx.fillStyle = mode === 'soapMyth' ? '#E67E22' : mode === 'moraxella' ? '#9B27AF' : '#1E8254';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 34px Montserrat, Arial Black, sans-serif';

  const topTitle =
    mode === 'hotel5'
      ? 'MIKROSKOP 1000x  •  PORI-PORI SPONS'
      : mode === 'germany2017'
        ? 'RISET ILMIAH JERMAN (2017)'
        : mode === 'moraxella'
          ? 'BIANG BAU APEK DI SPONS'
          : 'MITOS SABUN CUCI PIRING';
  ctx.fillText(topTitle, w / 2, 74);

  if (mode === 'hotel5') {
    ctx.fillStyle = '#FFE247';
    ctx.font = '900 66px Montserrat, Arial Black, sans-serif';
    ctx.fillText('HOTEL BINTANG 5', w / 2, 202);
    ctx.fillStyle = '#9BFF8A';
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('HANGAT  •  LEMBAP  •  SISA MINYAK', w / 2, 286);

    // 5 golden stars
    ctx.fillStyle = '#FFD633';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText('★  ★  ★  ★  ★', w / 2, 352);
  } else if (mode === 'germany2017') {
    const shownBillions = Math.max(1, Math.round(50 * p));
    ctx.fillStyle = '#8CFF5A';
    ctx.font = '900 94px Montserrat, Arial Black, sans-serif';
    ctx.fillText(`${shownBillions} MILIAR`, w / 2, 214);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 38px Montserrat, Arial Black, sans-serif';
    ctx.fillText('BAKTERI PER 1 cm³ SPONS!', w / 2, 314);
    ctx.fillStyle = '#FFE247';
    ctx.font = '700 28px Montserrat, Arial Black, sans-serif';
    ctx.fillText('(Universitas Furtwangen, Jerman)', w / 2, 366);
  } else if (mode === 'moraxella') {
    ctx.fillStyle = '#FF9CFF';
    ctx.font = '900 58px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Moraxella osloensis', w / 2, 204);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('PENYEBAB BAU APEK MENYENGAT', w / 2, 288);
    ctx.fillStyle = '#9BFF8A';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('BERPESTA DI PORI LEMBAP!', w / 2, 350);
  } else {
    ctx.fillStyle = '#FFE247';
    ctx.font = '900 50px Montserrat, Arial Black, sans-serif';
    ctx.fillText('SABUN = ANGKAT LEMAK LUAR', w / 2, 204);
    ctx.fillStyle = '#FF7E6B';
    ctx.font = '900 42px Montserrat, Arial Black, sans-serif';
    ctx.fillText('PORI DALAM TETAP BASAH & AMAN', w / 2, 290);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('UNTUK BAKTERI BERKEMBANG BIAK!', w / 2, 350);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Plakat perbandingan 3D Dudukan Toilet vs Spons Lembap (200.000x!). */
export const createToiletVsSpongePlaqueTexture = (
  kind: 'toilet' | 'sponge',
): THREE.CanvasTexture => {
  const w = 520;
  const h = 360;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  drawRoundedRect(ctx, 12, 12, w - 24, h - 24, 28);
  ctx.fillStyle = kind === 'toilet' ? '#F3FFFA' : '#FFF3F0';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.stroke();

  // Header strip
  drawRoundedRect(ctx, 28, 28, w - 56, 76, 18);
  ctx.fillStyle = kind === 'toilet' ? '#238F6D' : '#D93B2B';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
  ctx.fillText(kind === 'toilet' ? 'DUDUKAN TOILET' : 'SPONS LEMBAP', w / 2, 66);

  if (kind === 'toilet') {
    ctx.fillStyle = '#1E7A5C';
    ctx.font = '900 88px Montserrat, Arial Black, sans-serif';
    ctx.fillText('~50', w / 2, 198);
    ctx.fillStyle = INK;
    ctx.font = '800 34px Montserrat, Arial Black, sans-serif';
    ctx.fillText('KUMAN / cm²', w / 2, 286);
  } else {
    ctx.fillStyle = '#D93B2B';
    ctx.font = '900 74px Montserrat, Arial Black, sans-serif';
    ctx.fillText('200.000x', w / 2, 194);
    ctx.fillStyle = INK;
    ctx.font = '900 34px Montserrat, Arial Black, sans-serif';
    ctx.fillText('LEBIH BANYAK!', w / 2, 286);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Lencana bundar kuning bertuliskan "VS" tebal untuk perbandingan Toilet vs Spons. */
export const createVsBadgeTexture = (): THREE.CanvasTexture => {
  const s = 256;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d')!;

  ctx.beginPath();
  ctx.arc(s / 2, s / 2, s / 2 - 10, 0, Math.PI * 2);
  ctx.fillStyle = '#FFE247';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  ctx.stroke();

  ctx.fillStyle = '#D93B2B';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 116px Montserrat, Arial Black, sans-serif';
  ctx.fillText('VS', s / 2, s / 2 + 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Kartu perbandingan kebiasaan merawat spons di Act 4. */
export const createCareCardTexture = (
  kind: 'badSoak' | 'goodDry' | 'boilReplace' | 'separate',
): THREE.CanvasTexture => {
  const w = 520;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isBad = kind === 'badSoak';
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 30);
  ctx.fillStyle = isBad ? '#FFF1EE' : '#EFFDF5';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.stroke();

  // Top badge
  drawRoundedRect(ctx, 36, 36, w - 72, 96, 22);
  ctx.fillStyle = isBad ? '#D93B2B' : '#238F6D';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 38px Montserrat, Arial Black, sans-serif';
  const badgeText =
    kind === 'badSoak'
      ? '✗ JANGAN DIRENDAM'
      : kind === 'goodDry'
        ? '✓ PERAS & BERDIRI'
        : kind === 'boilReplace'
          ? '✓ AIR MENDIDIH'
          : '✓ PISAHKAN FUNGSI';
  ctx.fillText(badgeText, w / 2, 84);

  // Big visual icon in center
  ctx.save();
  ctx.translate(w / 2, 285);
  if (kind === 'badSoak') {
    // Bowl + soggy sponge + red X
    ctx.fillStyle = '#4BB4D6';
    ctx.beginPath();
    ctx.arc(0, 20, 108, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    drawRoundedRect(ctx, -68, -28, 136, 56, 12);
    ctx.fillStyle = '#DFBA34';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6DC43D';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText('~~~', 0, -56);
  } else if (kind === 'goodDry') {
    // Upright bright yellow sponge on wire rack
    drawRoundedRect(ctx, -38, -88, 76, 152, 16);
    ctx.fillStyle = '#FFDA33';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#2B9348';
    ctx.fillRect(16, -84, 20, 144);
    ctx.strokeStyle = '#58788A';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-95, 72);
    ctx.lineTo(95, 72);
    ctx.stroke();
    ctx.fillStyle = '#24A8D8';
    ctx.font = '900 48px Montserrat, Arial Black, sans-serif';
    ctx.fillText('✦   ✦', 0, -108);
  } else if (kind === 'boilReplace') {
    // 100°C steaming icon + calendar
    ctx.fillStyle = '#FF6B35';
    ctx.font = '900 76px Montserrat, Arial Black, sans-serif';
    ctx.fillText('100°C', 0, -18);
    ctx.fillStyle = '#238F6D';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText('2–4 MINGGU', 0, 62);
  } else {
    // Two separate colored sponges
    drawRoundedRect(ctx, -142, -55, 118, 96, 16);
    ctx.fillStyle = '#FFDA33';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    drawRoundedRect(ctx, 24, -55, 118, 96, 16);
    ctx.fillStyle = '#38B6FF';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = '900 28px Montserrat, Arial Black, sans-serif';
    ctx.fillText('PIRING', -83, -4);
    ctx.fillText('MEJA', 83, -4);
    ctx.fillStyle = '#D93B2B';
    ctx.font = '900 48px Montserrat, Arial Black, sans-serif';
    ctx.fillText('≠', 0, -4);
  }
  ctx.restore();

  // Bottom bold summary lines
  ctx.fillStyle = INK;
  ctx.font = '900 38px Montserrat, Arial Black, sans-serif';
  if (kind === 'badSoak') {
    ctx.fillText('AIR SABUN SEMALAMAN', w / 2, 468);
    ctx.fillStyle = '#D93B2B';
    ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('= SARANG BAKTERI!', w / 2, 534);
  } else if (kind === 'goodDry') {
    ctx.fillText('KERING DI RAK TIRIS', w / 2, 468);
    ctx.fillStyle = '#1D8458';
    ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('= KUMAN STOP!', w / 2, 534);
  } else if (kind === 'boilReplace') {
    ctx.fillText('SIRAM AIR MENDIDIH', w / 2, 468);
    ctx.fillStyle = '#1D8458';
    ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('& GANTI RUTIN!', w / 2, 534);
  } else {
    ctx.fillText('JANGAN CAMPUR', w / 2, 468);
    ctx.fillStyle = '#1D8458';
    ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('PIRING & LAP MEJA!', w / 2, 534);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Papan tulis putih akhir Episode 7 (TRIK SPONS DAPUR HIGIENIS + centang hijau + gelembung pastel!). */
export const createWhiteboardSponsTexture = (localFrame: number): THREE.CanvasTexture => {
  const w = 1024;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FCFBF6';
  ctx.fillRect(0, 0, w, h);

  // Subtle notebook lines
  ctx.strokeStyle = '#ECE6D8';
  ctx.lineWidth = 2;
  for (let y = 176; y < h - 40; y += 64) {
    ctx.beginPath();
    ctx.moveTo(48, y);
    ctx.lineTo(w - 48, y);
    ctx.stroke();
  }

  // Header ribbon
  drawRoundedRect(ctx, 48, 38, w - 96, 108, 26);
  ctx.fillStyle = '#1F8A65';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 46px Montserrat, Arial Black, sans-serif';
  ctx.fillText('TRIK SPONS DAPUR HIGIENIS', w / 2, 92);

  const rules = [
    { num: '1', title: 'PERAS KERING & BERDIRIKAN', sub: 'Jangan rendam di mangkok sabun!', col: '#238F6D' },
    { num: '2', title: 'SIRAM AIR MENDIDIH', sub: 'Wajib ganti tiap 2–4 minggu!', col: '#E67E22' },
    { num: '3', title: 'PISAHKAN FUNGSI SPONS', sub: 'Piring ≠ lap meja ≠ daging mentah!', col: '#2E86DE' },
  ];

  rules.forEach((r, idx) => {
    const ry = 205 + idx * 172;
    const appear = Math.max(0, Math.min(1, (localFrame - idx * 24) / 14));
    ctx.save();
    ctx.globalAlpha = 0.25 + appear * 0.75;

    // Number badge
    drawRoundedRect(ctx, 56, ry, 86, 86, 22);
    ctx.fillStyle = r.col;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = '900 48px Montserrat, Arial Black, sans-serif';
    ctx.fillText(r.num, 99, ry + 45);

    // Rule text
    ctx.textAlign = 'left';
    ctx.fillStyle = INK;
    ctx.font = '900 40px Montserrat, Arial Black, sans-serif';
    ctx.fillText(r.title, 168, ry + 32);
    ctx.fillStyle = '#4A5568';
    ctx.font = '700 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText(r.sub, 168, ry + 78);

    // Animated green check on right
    if (localFrame >= idx * 24 + 14) {
      ctx.beginPath();
      ctx.arc(w - 98, ry + 44, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#27AE60';
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(w - 114, ry + 44);
      ctx.lineTo(w - 102, ry + 57);
      ctx.lineTo(w - 82, ry + 31);
      ctx.stroke();
    }
    ctx.restore();
  });

  // Animated pastel celebratory bubbles
  const bubbleCols = ['#6CE5B1', '#FFE066', '#72DDF7', '#FF9CEE', '#9BF6FF'];
  for (let i = 0; i < 10; i++) {
    const t = Math.max(0, Math.min(1, (localFrame - 40 - i * 4) / 28));
    if (t <= 0) continue;
    const bx = 92 + ((i * 109) % (w - 184));
    const by = h - 42 - t * (120 + (i % 3) * 45);
    ctx.save();
    ctx.globalAlpha = (1 - t * 0.65) * 0.8;
    ctx.beginPath();
    ctx.arc(bx, by, 14 + (i % 3) * 6, 0, Math.PI * 2);
    ctx.fillStyle = bubbleCols[i % bubbleCols.length];
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};
