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

/** Overhead 3D Neuroscience HUD Plaque inside the Brain Circuit Breaker room. */
export const createBrainHudTexture = (
  mode: 'hijackIntro' | 'alarmOn' | 'logicOff' | 'hideMistake' | 'coRegulate',
): THREE.CanvasTexture => {
  const w = 1024;
  const h = 410;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isCalm = mode === 'coRegulate';
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 32);
  ctx.fillStyle = isCalm ? '#113A34' : '#182442';
  ctx.fill();
  ctx.strokeStyle = isCalm ? '#6DF2B8' : '#FF7675';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Header badge
  drawRoundedRect(ctx, 42, 38, w - 84, 72, 20);
  ctx.fillStyle = isCalm ? '#1FA374' : mode === 'hideMistake' ? '#C0392B' : '#D63031';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 34px Montserrat, Arial Black, sans-serif';

  const header =
    mode === 'hijackIntro'
      ? 'ILMU SARAF OTAK ANAK'
      : mode === 'alarmOn'
        ? 'SAAT MENDENGAR BENTAKAN KERAS'
        : mode === 'logicOff'
          ? 'SAKLAR OTAK LOGIKA PADAM!'
          : mode === 'hideMistake'
            ? 'EFEK SERING DIBENTAK'
            : 'CO-REGULATION  •  TENANGKAN DULU';
  ctx.fillText(header, w / 2, 74);

  if (mode === 'hijackIntro') {
    ctx.fillStyle = '#FFE066';
    ctx.font = '900 68px Montserrat, Arial Black, sans-serif';
    ctx.fillText('AMYGDALA HIJACK', w / 2, 204);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('ALARM BAHAYA MENYALA  •  LOGIKA BLANK!', w / 2, 294);
    ctx.fillStyle = '#FF9F89';
    ctx.font = '700 28px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Nasihat panjang tidak bisa masuk ke memori!', w / 2, 352);
  } else if (mode === 'alarmOn') {
    ctx.fillStyle = '#FF6B6B';
    ctx.font = '900 64px Montserrat, Arial Black, sans-serif';
    ctx.fillText('MODE FIGHT-OR-FLIGHT', w / 2, 204);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('OTAK FOKUS BERTAHAN DARI RASA TAKUT', w / 2, 294);
    ctx.fillStyle = '#FFE066';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('ALARM: ON   |   BELAJAR: OFF', w / 2, 352);
  } else if (mode === 'logicOff') {
    ctx.fillStyle = '#74B9FF';
    ctx.font = '900 58px Montserrat, Arial Black, sans-serif';
    ctx.fillText('KORTEKS PREFRONTAL', w / 2, 198);
    ctx.fillStyle = '#FF7675';
    ctx.font = '900 52px Montserrat, Arial Black, sans-serif';
    ctx.fillText('OTOMATIS PADAM (OFF)', w / 2, 278);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Pusat Logika, Refleksi & Memori Terkunci!', w / 2, 348);
  } else if (mode === 'hideMistake') {
    ctx.fillStyle = '#FFE066';
    ctx.font = '900 54px Montserrat, Arial Black, sans-serif';
    ctx.fillText('BUKAN MAKIN HATI-HATI...', w / 2, 200);
    ctx.fillStyle = '#FF7675';
    ctx.font = '900 46px Montserrat, Arial Black, sans-serif';
    ctx.fillText('TAPI BELAJAR BERBOHONG', w / 2, 282);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('& Menyembunyikan Kesalahan karena Takut!', w / 2, 348);
  } else {
    ctx.fillStyle = '#6DF2B8';
    ctx.font = '900 62px Montserrat, Arial Black, sans-serif';
    ctx.fillText('LAMPU LOGIKA MENYALA!', w / 2, 200);
    ctx.fillStyle = '#FFE066';
    ctx.font = '800 38px Montserrat, Arial Black, sans-serif';
    ctx.fillText('ALARM: OFF   •   LOGIKA & MEMORI: ON', w / 2, 286);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Anak tenang → Siap dengar & belajar!', w / 2, 348);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Label panel saklar MCB 3D di dalam otak (ALARM AMYGDALA vs LOGIKA PREFRONTAL). */
export const createBreakerPlateTexture = (
  kind: 'alarm' | 'logic',
  isOn: boolean,
): THREE.CanvasTexture => {
  const w = 380;
  const h = 210;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 20);
  ctx.fillStyle = '#F8FAFC';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = INK;
  ctx.font = '900 34px Montserrat, Arial Black, sans-serif';
  ctx.fillText(kind === 'alarm' ? 'ALARM OTAK' : 'LOGIKA OTAK', w / 2, 58);

  // Status pill
  drawRoundedRect(ctx, 52, 96, w - 104, 78, 22);
  const bg =
    kind === 'alarm'
      ? isOn
        ? '#E03131'
        : '#64748B'
      : isOn
        ? '#238F6D'
        : '#475569';
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
  ctx.fillText(isOn ? 'ON' : 'OFF', w / 2, 136);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Kartu 3D studio perbandingan Act 4 (Bentak vs Tenangkan / Napas 4 Detik vs Evaluasi). */
export const createParentingCardTexture = (
  kind: 'badShout' | 'goodCalm' | 'breath4s' | 'evalTogether',
): THREE.CanvasTexture => {
  const w = 520;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isBad = kind === 'badShout';
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 30);
  ctx.fillStyle = isBad ? '#FFF1EE' : '#EFFDF5';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.stroke();

  // Top banner
  drawRoundedRect(ctx, 36, 36, w - 72, 96, 22);
  ctx.fillStyle = isBad ? '#D93B2B' : '#238F6D';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
  const badge =
    kind === 'badShout'
      ? '✗ BENTAK SAAT PANIK'
      : kind === 'goodCalm'
        ? '✓ TENANGKAN DULU'
        : kind === 'breath4s'
          ? '1. NAPAS 4 DETIK'
          : '2. EVALUASI BARENG';
  ctx.fillText(badge, w / 2, 84);

  // Center vector emblem
  ctx.save();
  ctx.translate(w / 2, 285);
  if (kind === 'badShout') {
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fillStyle = '#FF6B6B';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 84px Montserrat, Arial Black, sans-serif';
    ctx.fillText('!', 0, 6);
  } else if (kind === 'goodCalm') {
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fillStyle = '#FFE066';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = '900 54px Montserrat, Arial Black, sans-serif';
    ctx.fillText('ON', 0, 4);
  } else if (kind === 'breath4s') {
    ctx.beginPath();
    ctx.arc(0, 0, 98, 0, Math.PI * 2);
    ctx.fillStyle = '#72EFDD';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = '900 72px Montserrat, Arial Black, sans-serif';
    ctx.fillText('4s', 0, 4);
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
  ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
  if (kind === 'badShout') {
    ctx.fillText('ALARM MENYALA', w / 2, 466);
    ctx.fillStyle = '#D93B2B';
    ctx.fillText('= OTAK LOGIKA PADAM!', w / 2, 532);
  } else if (kind === 'goodCalm') {
    ctx.fillText('SUARA LEMBUT + PELUK', w / 2, 466);
    ctx.fillStyle = '#1D8458';
    ctx.fillText('= SIAP BELAJAR!', w / 2, 532);
  } else if (kind === 'breath4s') {
    ctx.fillText('TAHAN REAKSI MARAH', w / 2, 466);
    ctx.fillStyle = '#1D8458';
    ctx.fillText('TARIK NAPAS PELAN!', w / 2, 532);
  } else {
    ctx.fillText('BERESKAN BARENG', w / 2, 466);
    ctx.fillStyle = '#1D8458';
    ctx.fillText('& CARI SOLUSI!', w / 2, 532);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Papan tulis akhir Episode 8 (TRIK HADAPI ANAK SAAT SALAH + 3 aturan + centang hijau + 10 balon pastel!). */
export const createWhiteboardBrain8Texture = (localFrame: number): THREE.CanvasTexture => {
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
  ctx.fillStyle = '#5F3DC4';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
  ctx.fillText('TRIK HADAPI ANAK SAAT SALAH', w / 2, 92);

  const rules = [
    { num: '1', title: 'TAHAN EMOSI 4 DETIK', sub: 'Tarik napas pelan sebelum bicara!', col: '#5F3DC4' },
    { num: '2', title: 'TENANGKAN DULU (CO-REGULATE)', sub: 'Suara lembut biar alarm otaknya mati!', col: '#238F6D' },
    { num: '3', title: 'BERESKAN & EVALUASI BARENG', sub: 'Tanya solusi saat logika menyala ON!', col: '#E67E22' },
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

  // 10 celebratory pastel bubbles
  const cols = ['#B197FC', '#FFE066', '#6CE5B1', '#72DDF7', '#FFA8A8'];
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
