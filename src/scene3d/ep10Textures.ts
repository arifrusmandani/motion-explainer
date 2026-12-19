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

/** Overhead 3D Circadian / Sleep Wave HUD Plaque. */
export const createSleepHudTexture = (
  mode: 'blueLightTrick' | 'melatoninDrop' | 'deepSleepCut' | 'amberRestore',
  melatoninPct = 30,
): THREE.CanvasTexture => {
  const w = 1024;
  const h = 410;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isGood = mode === 'amberRestore';
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 32);
  ctx.fillStyle = isGood ? '#10352D' : '#131D3B';
  ctx.fill();
  ctx.strokeStyle = isGood ? '#FFE066' : '#74C0FC';
  ctx.lineWidth = 10;
  ctx.stroke();

  drawRoundedRect(ctx, 42, 38, w - 84, 72, 20);
  ctx.fillStyle = isGood ? '#1FA374' : mode === 'melatoninDrop' ? '#D63031' : '#1C7ED6';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 34px Montserrat, Arial Black, sans-serif';

  const header =
    mode === 'blueLightTrick'
      ? 'JAM BIOLOGIS  •  RITME SIRKADIAN'
      : mode === 'melatoninDrop'
        ? 'HORMON TIDUR (MELATONIN)'
        : mode === 'deepSleepCut'
          ? 'GRAFIK FASE TIDUR MALAM'
          : 'KAMAR GELAP / AMBER HANGAT (<2700K)';
  ctx.fillText(header, w / 2, 74);

  if (mode === 'blueLightTrick') {
    ctx.fillStyle = '#74C0FC';
    ctx.font = '900 58px Montserrat, Arial Black, sans-serif';
    ctx.fillText('CAHAYA BIRU LED = SIANG!', w / 2, 202);
    ctx.fillStyle = '#FFE066';
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('TEMBUS KELOPAK MATA → KE SENSOR RETINA', w / 2, 288);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Otak tertipu, gagal masuk mode malam!', w / 2, 350);
  } else if (mode === 'melatoninDrop') {
    ctx.fillStyle = '#FF6B6B';
    ctx.font = '900 84px Montserrat, Arial Black, sans-serif';
    ctx.fillText(`ANJLOK ${Math.round(melatoninPct)}%!`, w / 2, 204);
    ctx.fillStyle = '#FFE066';
    ctx.font = '900 38px Montserrat, Arial Black, sans-serif';
    ctx.fillText('PRODUKSI MELATONIN TERHAMBAT', w / 2, 294);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 28px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Karena tidur di bawah lampu putih terang!', w / 2, 352);
  } else if (mode === 'deepSleepCut') {
    ctx.fillStyle = '#FF8787';
    ctx.font = '900 56px Montserrat, Arial Black, sans-serif';
    ctx.fillText('DEEP SLEEP TERPANGKAS!', w / 2, 200);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('TERJEBAK LIGHT SLEEP (TIDUR DANGKAL)', w / 2, 286);
    ctx.fillStyle = '#FFE066';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('8 Jam Tidur → Otot & Otak Gagal Recovery!', w / 2, 350);
  } else {
    ctx.fillStyle = '#6DF2B8';
    ctx.font = '900 58px Montserrat, Arial Black, sans-serif';
    ctx.fillText('MELATONIN PENUH 100%!', w / 2, 200);
    ctx.fillStyle = '#FFE066';
    ctx.font = '900 38px Montserrat, Arial Black, sans-serif';
    ctx.fillText('DEEP SLEEP MAKSIMAL → BANGUN SEGAR', w / 2, 286);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Sel tubuh & energi pulih sempurna!', w / 2, 350);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Label mini tank Melatonin 3D. */
export const createMelatoninLabelTexture = (isHigh: boolean): THREE.CanvasTexture => {
  const w = 320;
  const h = 160;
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
  ctx.font = '900 32px Montserrat, Arial Black, sans-serif';
  ctx.fillText('MELATONIN', w / 2, 54);
  ctx.fillStyle = isHigh ? '#1FA374' : '#D63031';
  ctx.font = '900 38px Montserrat, Arial Black, sans-serif';
  ctx.fillText(isHigh ? 'PENUH ✓' : 'ANJLOK ↓', w / 2, 112);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Kartu 3D studio perbandingan Act 4 (Lampu Putih vs Amber / Tirai & Jauhkan HP). */
export const createSleepCardTexture = (
  kind: 'badWhiteLed' | 'goodAmberDark' | 'blackoutCurtain' | 'noPhone30m',
): THREE.CanvasTexture => {
  const w = 520;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isBad = kind === 'badWhiteLed';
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
    kind === 'badWhiteLed'
      ? '✗ LAMPU PUTIH 6500K'
      : kind === 'goodAmberDark'
        ? '✓ GELAP / AMBER'
        : kind === 'blackoutCurtain'
          ? '✓ TUTUP TIRAI'
          : '✓ STOP HP 30 MENIT';
  ctx.fillText(badge, w / 2, 84);

  ctx.save();
  ctx.translate(w / 2, 286);
  if (kind === 'badWhiteLed') {
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fillStyle = '#74C0FC';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 56px Montserrat, Arial Black, sans-serif';
    ctx.fillText('LED', 0, 6);
  } else if (kind === 'goodAmberDark') {
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fillStyle = '#FFB703';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#1E1B4B';
    ctx.font = '900 66px Montserrat, Arial Black, sans-serif';
    ctx.fillText('☾', 0, 6);
  } else if (kind === 'blackoutCurtain') {
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fillStyle = '#5F3DC4';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#FFE066';
    ctx.font = '900 58px Montserrat, Arial Black, sans-serif';
    ctx.fillText('★☾', 0, 6);
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fillStyle = '#6CE5B1';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = '900 54px Montserrat, Arial Black, sans-serif';
    ctx.fillText('30m', 0, 4);
  }
  ctx.restore();

  ctx.fillStyle = INK;
  ctx.font = '900 35px Montserrat, Arial Black, sans-serif';
  if (kind === 'badWhiteLed') {
    ctx.fillText('MELATONIN ANJLOK', w / 2, 466);
    ctx.fillStyle = '#D93B2B';
    ctx.fillText('= BANGUN REMUK!', w / 2, 532);
  } else if (kind === 'goodAmberDark') {
    ctx.fillText('KUNING REDUP <2700K', w / 2, 466);
    ctx.fillStyle = '#1D8458';
    ctx.fillText('= DEEP SLEEP FULL!', w / 2, 532);
  } else if (kind === 'blackoutCurtain') {
    ctx.fillText('BLOKIR LAMPU JALAN', w / 2, 466);
    ctx.fillStyle = '#1D8458';
    ctx.fillText('= TIDUR NYENYAK!', w / 2, 532);
  } else {
    ctx.fillText('JAUHKAN LAYAR HP', w / 2, 466);
    ctx.fillStyle = '#1D8458';
    ctx.fillText('SEBELUM MEREM!', w / 2, 532);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Papan tulis akhir Episode 10 (TRIK TIDUR BERKUALITAS & SEGAR + 3 aturan + centang hijau + 10 balon pastel!). */
export const createWhiteboardSleep10Texture = (localFrame: number): THREE.CanvasTexture => {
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
  ctx.fillStyle = '#364FC7';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
  ctx.fillText('TRIK TIDUR BERKUALITAS & SEGAR', w / 2, 92);

  const rules = [
    { num: '1', title: 'MATIKAN LAMPU PUTIH UTAMA', sub: 'Cahaya biru bikin melatonin anjlok!', col: '#364FC7' },
    { num: '2', title: 'PAKAI LAMPU AMBER REDUP', sub: 'Kuning hangat <2700K di sudut bawah!', col: '#E67E22' },
    { num: '3', title: 'TUTUP TIRAI & STOP HP 30M', sub: 'Jauhkan layar sebelum jam tidur!', col: '#238F6D' },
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

  const cols = ['#74C0FC', '#FFE066', '#6CE5B1', '#B197FC', '#FFA8A8'];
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
