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

/** Overhead 3D Electrical X-Ray HUD Plaque (MCB Blindspot, Loose Contact, >300°C Heat, Kuningan SNI). */
export const createElectricHudTexture = (
  mode: 'mcbBlindspot' | 'looseContact' | 'resistiveHeat' | 'brassVsThin',
  tempC = 320,
): THREE.CanvasTexture => {
  const w = 1024;
  const h = 410;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isSafe = mode === 'brassVsThin';
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 32);
  ctx.fillStyle = isSafe ? '#10352D' : '#1E1B3A';
  ctx.fill();
  ctx.strokeStyle = isSafe ? '#6DF2B8' : '#FF9F43';
  ctx.lineWidth = 10;
  ctx.stroke();

  drawRoundedRect(ctx, 42, 38, w - 84, 72, 20);
  ctx.fillStyle = isSafe ? '#1FA374' : mode === 'resistiveHeat' ? '#D63031' : '#E67E22';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 34px Montserrat, Arial Black, sans-serif';

  const header =
    mode === 'mcbBlindspot'
      ? 'CARA KERJA MCB RUMAH (10A)'
      : mode === 'looseContact'
        ? 'X-RAY LUBANG STOPKONTAK'
        : mode === 'resistiveHeat'
          ? 'EFEK PANAS RESISTIF EKSTREM'
          : 'TERMINAL KUNINGAN SNI vs PELAT TIPIS';
  ctx.fillText(header, w / 2, 74);

  if (mode === 'mcbBlindspot') {
    ctx.fillStyle = '#FFE066';
    ctx.font = '900 60px Montserrat, Arial Black, sans-serif';
    ctx.fillText('BATAS 2200W • BEBAN 1500W', w / 2, 202);
    ctx.fillStyle = '#FF7675';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText('MCB DIAM (TIDAK JEGLEK!)', w / 2, 286);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Padahal di dalam colokan sudah membara!', w / 2, 350);
  } else if (mode === 'looseContact') {
    ctx.fillStyle = '#FF9F43';
    ctx.font = '900 68px Montserrat, Arial Black, sans-serif';
    ctx.fillText('LOOSE CONTACT!', w / 2, 202);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('T-STEKER BERAT → KAKI MIRING & LONGGAR', w / 2, 290);
    ctx.fillStyle = '#FFE066';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Timbul celah udara & loncatan listrik!', w / 2, 350);
  } else if (mode === 'resistiveHeat') {
    ctx.fillStyle = '#FF5252';
    ctx.font = '900 84px Montserrat, Arial Black, sans-serif';
    ctx.fillText(`SUHU > ${Math.round(tempC)}°C!`, w / 2, 206);
    ctx.fillStyle = '#FFE066';
    ctx.font = '900 38px Montserrat, Arial Black, sans-serif';
    ctx.fillText('PLASTIK MELELEH & MEMICU API', w / 2, 294);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 28px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Sebelum MCB sempat mendeteksi korsleting!', w / 2, 352);
  } else {
    ctx.fillStyle = '#6DF2B8';
    ctx.font = '900 54px Montserrat, Arial Black, sans-serif';
    ctx.fillText('KUNINGAN TEBAL SNI = RAPAT', w / 2, 200);
    ctx.fillStyle = '#FF7675';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText('PELAT TIPIS MURAHAN = MEKAR!', w / 2, 286);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Pilih kabel SNI asli + terminal kuningan!', w / 2, 350);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Label mini MCB box (MCB 10A - 2200W - ON!). */
export const createMcbMiniLabelTexture = (): THREE.CanvasTexture => {
  const w = 320;
  const h = 240;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 18);
  ctx.fillStyle = '#F8FAFC';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = INK;
  ctx.font = '900 38px Montserrat, Arial Black, sans-serif';
  ctx.fillText('MCB 10A', w / 2, 58);
  ctx.fillStyle = '#475569';
  ctx.font = '800 26px Montserrat, Arial Black, sans-serif';
  ctx.fillText('2200 WATT', w / 2, 106);

  drawRoundedRect(ctx, 56, 140, w - 112, 68, 16);
  ctx.fillStyle = '#238F6D';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
  ctx.fillText('ON (DIAM)', w / 2, 175);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Kartu 3D studio perbandingan Act 4 (T-Steker Tumpuk vs Stopkontak SNI / Alat Watt Besar). */
export const createSafetyCardTexture = (
  kind: 'badTower' | 'goodSni' | 'highWattDirect' | 'checkPlug',
): THREE.CanvasTexture => {
  const w = 520;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isBad = kind === 'badTower';
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 30);
  ctx.fillStyle = isBad ? '#FFF1EE' : '#EFFDF5';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.stroke();

  drawRoundedRect(ctx, 36, 36, w - 72, 96, 22);
  ctx.fillStyle = isBad ? '#D93B2B' : '#238F6D';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 35px Montserrat, Arial Black, sans-serif';
  const badge =
    kind === 'badTower'
      ? '✗ TUMPUK T-STEKER'
      : kind === 'goodSni'
        ? '✓ STOPKONTAK SNI'
        : kind === 'highWattDirect'
          ? '✓ ALAT WATT BESAR'
          : '✓ CEK KONTAK RAPAT';
  ctx.fillText(badge, w / 2, 84);

  // Big clean graphic badge
  ctx.save();
  ctx.translate(w / 2, 286);
  if (kind === 'badTower') {
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fillStyle = '#FF6B6B';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 76px Montserrat, Arial Black, sans-serif';
    ctx.fillText('⚡!', 0, 6);
  } else if (kind === 'goodSni') {
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fillStyle = '#FFE066';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = '900 66px Montserrat, Arial Black, sans-serif';
    ctx.fillText('SNI', 0, 4);
  } else if (kind === 'highWattDirect') {
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fillStyle = '#FF9F43';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 64px Montserrat, Arial Black, sans-serif';
    ctx.fillText('1 : 1', 0, 4);
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fillStyle = '#6CE5B1';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 78px Montserrat, Arial Black, sans-serif';
    ctx.fillText('✓', 0, 6);
  }
  ctx.restore();

  ctx.fillStyle = INK;
  ctx.font = '900 35px Montserrat, Arial Black, sans-serif';
  if (kind === 'badTower') {
    ctx.fillText('GANTUNG & LONGGAR', w / 2, 466);
    ctx.fillStyle = '#D93B2B';
    ctx.fillText('= PANAS & MELELEH!', w / 2, 532);
  } else if (kind === 'goodSni') {
    ctx.fillText('TERMINAL KUNINGAN', w / 2, 466);
    ctx.fillStyle = '#1D8458';
    ctx.fillText('= RATA & ADEM!', w / 2, 532);
  } else if (kind === 'highWattDirect') {
    ctx.fillText('SETRIKA / TEKO / RICE', w / 2, 466);
    ctx.fillStyle = '#1D8458';
    ctx.fillText('= 1 LUBANG DINDING!', w / 2, 532);
  } else {
    ctx.fillText('COLOKAN RAPAT & PAS', w / 2, 466);
    ctx.fillStyle = '#1D8458';
    ctx.fillText('= BEBAS ARCING!', w / 2, 532);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Papan tulis akhir Episode 9 (TRIK AMAN LISTRIK RUMAH + 3 aturan + centang hijau + 10 balon pastel!). */
export const createWhiteboardSafety9Texture = (localFrame: number): THREE.CanvasTexture => {
  const w = 1024;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FCFBF6';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#ECE6D8';
  ctx.lineWidth = 2;
  for (let y = 176; y < h - 40; y += 64) {
    ctx.beginPath();
    ctx.moveTo(48, y);
    ctx.lineTo(w - 48, y);
    ctx.stroke();
  }

  drawRoundedRect(ctx, 48, 38, w - 96, 108, 26);
  ctx.fillStyle = '#D9480F';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 46px Montserrat, Arial Black, sans-serif';
  ctx.fillText('TRIK AMAN LISTRIK RUMAH', w / 2, 92);

  const rules = [
    { num: '1', title: 'STOP TUMPUK T-STEKER', sub: 'Jangan gantung cabang berat di 1 lubang!', col: '#D9480F' },
    { num: '2', title: 'WAJIB STOPKONTAK SNI', sub: 'Terminal kuningan tebal & letakkan rata!', col: '#238F6D' },
    { num: '3', title: 'WATT BESAR = 1 LUBANG KHUSUS', sub: 'Setrika, teko, microwave langsung dinding!', col: '#2E86DE' },
  ];

  rules.forEach((r, idx) => {
    const ry = 205 + idx * 172;
    const appear = Math.max(0, Math.min(1, (localFrame - idx * 24) / 14));
    ctx.save();
    ctx.globalAlpha = 0.25 + appear * 0.75;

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

    ctx.textAlign = 'left';
    ctx.fillStyle = INK;
    ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText(r.title, 168, ry + 32);
    ctx.fillStyle = '#4A5568';
    ctx.font = '700 29px Montserrat, Arial Black, sans-serif';
    ctx.fillText(r.sub, 168, ry + 78);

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

  const cols = ['#FF9F43', '#FFE066', '#6CE5B1', '#72DDF7', '#FF6B6B'];
  for (let i = 0; i < 10; i++) {
    const t = Math.max(0, Math.min(1, (localFrame - 40 - i * 4) / 28));
    if (t <= 0) continue;
    const bx = 92 + ((i * 109) % (w - 184));
    const by = h - 42 - t * (120 + (i % 3) * 45);
    ctx.save();
    ctx.globalAlpha = (1 - t * 0.65) * 0.8;
    ctx.beginPath();
    ctx.arc(bx, by, 14 + (i % 3) * 6, 0, Math.PI * 2);
    ctx.fillStyle = cols[i % cols.length];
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
