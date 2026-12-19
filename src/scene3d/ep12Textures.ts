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

/** 3D Smartphone / Tablet Screen Texture inside Living Room Set. */
export const createPhoneScreenTexture = (
  mode: 'shortVideo' | 'blackOff' | 'countdown5' | 'wifiLost',
): THREE.CanvasTexture => {
  const w = 360;
  const h = 540;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  if (mode === 'shortVideo') {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#FF4D94');
    grad.addColorStop(0.5, '#845EF7');
    grad.addColorStop(1, '#339AF0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Bright playful cartoon burst & play triangle
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(w / 2, h * 0.44, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.fillStyle = '#FF4D6D';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 26, h * 0.44 - 38);
    ctx.lineTo(w / 2 + 44, h * 0.44);
    ctx.lineTo(w / 2 - 26, h * 0.44 + 38);
    ctx.closePath();
    ctx.fill();

    // Like/heart & swipe-up pills
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = '900 32px Montserrat, Arial Black, sans-serif';
    ctx.fillText('VIDEO PENDEK', w / 2, h * 0.78);
    ctx.fillStyle = '#FFE066';
    ctx.font = '900 28px Montserrat, Arial Black, sans-serif';
    ctx.fillText('NEXT! ▶▶', w / 2, h * 0.87);
  } else if (mode === 'blackOff') {
    ctx.fillStyle = '#14171F';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#FF595E';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(w / 2, h * 0.44, 62, 0.35 * Math.PI, 2.65 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(w / 2, h * 0.44 - 72);
    ctx.lineTo(w / 2, h * 0.44 - 16);
    ctx.stroke();
    ctx.fillStyle = '#FF6B6B';
    ctx.textAlign = 'center';
    ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('HP MATI!', w / 2, h * 0.76);
  } else if (mode === 'countdown5') {
    ctx.fillStyle = '#E6FCF5';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#12B886';
    ctx.beginPath();
    ctx.arc(w / 2, h * 0.42, 92, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 52px Montserrat, Arial Black, sans-serif';
    ctx.fillText('05:00', w / 2, h * 0.42);

    drawRoundedRect(ctx, 42, h * 0.68, w - 84, 78, 22);
    ctx.fillStyle = '#FF922B';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('TUTUP SENDIRI', w / 2, h * 0.68 + 39);
  } else {
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#FF595E';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText('WI-FI MATI!', w / 2, h * 0.36);
    ctx.fillStyle = '#FFE066';
    ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('LOADING...', w / 2, h * 0.54);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '800 28px Montserrat, Arial Black, sans-serif';
    ctx.fillText('LIGA BOLA ⚽', w / 2, h * 0.72);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Overhead 3D Dopamine Rollercoaster X-Ray HUD Plaque. */
export const createDopamineHudTexture = (
  mode: 'dopamineSpike' | 'dopamineCrash' | 'childBrainShock' | 'smoothRunway',
): THREE.CanvasTexture => {
  const w = 1024;
  const h = 410;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isSmooth = mode === 'smoothRunway';
  const isSpike = mode === 'dopamineSpike';
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 32);
  ctx.fillStyle = isSmooth ? '#0E2D38' : isSpike ? '#25173B' : '#2C141C';
  ctx.fill();
  ctx.strokeStyle = isSmooth ? '#45E0A8' : isSpike ? '#DA77F2' : '#FF6B6B';
  ctx.lineWidth = 10;
  ctx.stroke();

  drawRoundedRect(ctx, 42, 38, w - 84, 72, 20);
  ctx.fillStyle = isSmooth ? '#12B886' : isSpike ? '#AE3EC9' : '#E03131';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 34px Montserrat, Arial Black, sans-serif';

  const header =
    mode === 'dopamineSpike'
      ? 'X-RAY OTAK ANAK  •  VIDEO PENDEK'
      : mode === 'dopamineCrash'
        ? 'X-RAY OTAK ANAK  •  HP MATI MENDADAK'
        : mode === 'childBrainShock'
          ? 'SAINS EMOSI  •  DOPAMINE CRASH'
          : 'SOLUSI SAINS  •  LANDASAN PACU';
  ctx.fillText(header, w / 2, 74);

  if (mode === 'dopamineSpike') {
    ctx.fillStyle = '#F3D9FA';
    ctx.font = '900 56px Montserrat, Arial Black, sans-serif';
    ctx.fillText('BANJIR HORMON DOPAMIN!', w / 2, 202);
    ctx.fillStyle = '#FFE066';
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('WARNA + SUARA CEPAT → LONJAKAN TINGGI', w / 2, 288);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Jauh Lebih Intens dari Mainan Biasa!', w / 2, 350);
  } else if (mode === 'dopamineCrash') {
    ctx.fillStyle = '#FF8787';
    ctx.font = '900 60px Montserrat, Arial Black, sans-serif';
    ctx.fillText('DOPAMINE CRASH!!', w / 2, 202);
    ctx.fillStyle = '#FFE066';
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('LAYAR MATI MENDADAK → TERJUN BEBAS!', w / 2, 288);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Seperti Jatuh Curam dari Rollercoaster!', w / 2, 350);
  } else if (mode === 'childBrainShock') {
    ctx.fillStyle = '#FFA8A8';
    ctx.font = '900 52px Montserrat, Arial Black, sans-serif';
    ctx.fillText('OTAK KECIL MASIH BERKEMBANG', w / 2, 202);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('REM EMOSI BELUM MATANG → PANIK', w / 2, 288);
    ctx.fillStyle = '#FFE066';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Tangisan Rewel = Sinyal Kaget, Bukan Manja!', w / 2, 350);
  } else {
    ctx.fillStyle = '#6DF2B8';
    ctx.font = '900 56px Montserrat, Arial Black, sans-serif';
    ctx.fillText('LANDASAN PACU TRANSISI', w / 2, 200);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('DOPAMIN TURUN PELAN & MULUS ✓', w / 2, 286);
    ctx.fillStyle = '#A5F3FC';
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Countdown 5 Menit + Aktivitas Fisik!', w / 2, 350);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Label mini gauge level dopamin. */
export const createDopamineMeterLabelTexture = (
  state: 'spike' | 'crash' | 'smooth',
): THREE.CanvasTexture => {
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
  ctx.fillText('DOPAMIN', w / 2, 54);
  ctx.fillStyle = state === 'spike' ? '#AE3EC9' : state === 'crash' ? '#E03131' : '#12B886';
  ctx.font = '900 38px Montserrat, Arial Black, sans-serif';
  ctx.fillText(state === 'spike' ? 'LONJAK!' : state === 'crash' ? 'ANJLOK!' : 'LANDAI ✓', w / 2, 112);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Kartu 3D studio perbandingan Act 3/4. */
export const createGadgetCardTexture = (
  kind: 'abruptOff' | 'smoothRunway' | 'countdownControl' | 'physicalBridge',
): THREE.CanvasTexture => {
  const w = 520;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isBad = kind === 'abruptOff';
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 30);
  ctx.fillStyle = isBad ? '#FFF1F2' : '#EFFDF5';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.stroke();

  drawRoundedRect(ctx, 36, 36, w - 72, 96, 22);
  ctx.fillStyle = isBad ? '#E03131' : '#12B886';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 33px Montserrat, Arial Black, sans-serif';
  const badge =
    kind === 'abruptOff'
      ? '✗ MATIKAN MENDADAK'
      : kind === 'smoothRunway'
        ? '✓ LANDASAN 5 MENIT'
        : kind === 'countdownControl'
          ? '1. ABA-ABA & TOMBOL'
          : '2. JEMBATAN FISIK';
  ctx.fillText(badge, w / 2, 84);

  ctx.save();
  ctx.translate(w / 2, 286);
  ctx.beginPath();
  ctx.arc(0, 0, 96, 0, Math.PI * 2);
  ctx.fillStyle =
    kind === 'abruptOff'
      ? '#FF6B6B'
      : kind === 'smoothRunway'
        ? '#45E0A8'
        : kind === 'countdownControl'
          ? '#FFD43B'
          : '#74C0FC';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.fillStyle = kind === 'abruptOff' ? '#FFFFFF' : INK;
  ctx.font = '900 34px Montserrat, Arial Black, sans-serif';
  ctx.fillText(
    kind === 'abruptOff'
      ? 'CRASH!'
      : kind === 'smoothRunway'
        ? 'MULUS ✓'
        : kind === 'countdownControl'
          ? '5 MNT'
          : 'MAIN!',
    0,
    4,
  );
  ctx.restore();

  ctx.fillStyle = INK;
  ctx.font = '900 34px Montserrat, Arial Black, sans-serif';
  if (kind === 'abruptOff') {
    ctx.fillText('DOPAMIN TERJUN', w / 2, 466);
    ctx.fillStyle = '#E03131';
    ctx.fillText('+ TANTRUM MELEDAK!', w / 2, 532);
  } else if (kind === 'smoothRunway') {
    ctx.fillText('TRANSISI TENANG', w / 2, 466);
    ctx.fillStyle = '#12805C';
    ctx.fillText('+ ANAK KOOPERATIF!', w / 2, 532);
  } else if (kind === 'countdownControl') {
    ctx.fillText('HITUNG MUNDUR', w / 2, 466);
    ctx.fillStyle = '#12805C';
    ctx.fillText('& ANAK TUTUP HP!', w / 2, 532);
  } else {
    ctx.fillText('BALOK / GAMBAR', w / 2, 466);
    ctx.fillStyle = '#12805C';
    ctx.fillText('SERU TANPA LAYAR!', w / 2, 532);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Papan tulis signature Episode 12 (3 Trik Lepas HP Tanpa Drama). */
export const createWhiteboardGadget12Texture = (localFrame: number): THREE.CanvasTexture => {
  const w = 1024;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F7F8FA';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(20, 40, 70, 0.05)';
  ctx.lineWidth = 2;
  for (let y = 170; y < h; y += 54) {
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(w - 40, y);
    ctx.stroke();
  }

  drawRoundedRect(ctx, 48, 36, w - 96, 100, 26);
  ctx.fillStyle = '#12B886';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 42px Montserrat, Arial Black, sans-serif';
  ctx.fillText('TRIK LEPAS HP TANPA DRAMA', w / 2, 86);

  const items = [
    {
      num: '1',
      col: '#339AF0',
      title: 'HITUNG MUNDUR 5 MENIT',
      sub: 'Beri aba-aba visual sebelum layar mati!',
      checkAt: 16,
    },
    {
      num: '2',
      col: '#FF922B',
      title: 'BIAR ANAK PENCET TOMBOL',
      sub: 'Berikan kendali tutup video sendiri!',
      checkAt: 44,
    },
    {
      num: '3',
      col: '#12B886',
      title: 'SIAPKAN JEMBATAN FISIK',
      sub: 'Langsung ajak susun balok atau menggambar!',
      checkAt: 72,
    },
  ];

  items.forEach((it, idx) => {
    const y = 225 + idx * 170;
    drawRoundedRect(ctx, 64, y - 42, 82, 82, 20);
    ctx.fillStyle = it.col;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText(it.num, 105, y + 2);

    ctx.textAlign = 'left';
    ctx.fillStyle = INK;
    ctx.font = '900 35px Montserrat, Arial Black, sans-serif';
    ctx.fillText(it.title, 174, y - 14);
    ctx.fillStyle = '#4A5568';
    ctx.font = '700 26px Montserrat, Arial, sans-serif';
    ctx.fillText(it.sub, 174, y + 28);

    const cx = w - 102;
    ctx.beginPath();
    ctx.arc(cx, y, 36, 0, Math.PI * 2);
    ctx.fillStyle = localFrame >= it.checkAt ? '#2ECC71' : '#E2E8F0';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.stroke();

    if (localFrame >= it.checkAt) {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - 15, y + 2);
      ctx.lineTo(cx - 4, y + 14);
      ctx.lineTo(cx + 16, y - 12);
      ctx.stroke();
    }
  });

  if (localFrame >= 76) {
    const confettiCols = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF9F43'];
    for (let i = 0; i < 10; i++) {
      const px = 110 + ((i * 91) % (w - 220));
      const py = ((localFrame - 76) * 4.5 + i * 73) % (h - 60);
      ctx.fillStyle = confettiCols[i % confettiCols.length];
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.arc(px, py, 16 + (i % 3) * 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};
