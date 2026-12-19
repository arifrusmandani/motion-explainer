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

/** Layar Smartphone E-Commerce 3D ("KURANG Rp 32rb -> GRATIS ONGKIR!", "TOTAL Rp 73rb!", "INAP 24 JAM", "OBENG BAPAK"). */
export const createCheckoutPhoneTexture = (
  mode: 'needMore' | 'unlockedFree' | 'overnight24h' | 'bapakTools',
  progress: number,
): THREE.CanvasTexture => {
  const w = 560;
  const h = 980;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FFF9F2';
  ctx.fillRect(0, 0, w, h);

  // Header bar
  const headerCol = mode === 'overnight24h' ? '#2FA36B' : '#EB5A28';
  ctx.fillStyle = headerCol;
  ctx.fillRect(0, 0, w, 128);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 42px Montserrat, Arial Black, sans-serif';
  ctx.fillText(
    mode === 'overnight24h' ? 'KERANJANG 24 JAM' : mode === 'bapakTools' ? 'CHECKOUT BAPAK' : 'KERANJANG BELANJA',
    w / 2,
    68,
  );

  const p = Math.max(0, Math.min(1, progress));

  if (mode === 'needMore') {
    // Single item card
    drawRoundedRect(ctx, 36, 168, w - 72, 166, 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText('1x Sabun Cuci Muka', 66, 224);
    ctx.fillStyle = '#2D8773';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Rp 28.000', 66, 286);

    // Glowing Orange Promo Trap Progress Bar!
    drawRoundedRect(ctx, 36, 380, w - 72, 310, 26);
    ctx.fillStyle = '#FFF0D6';
    ctx.fill();
    ctx.strokeStyle = '#EB5A28';
    ctx.lineWidth = 10;
    ctx.stroke();

    ctx.fillStyle = '#D63E26';
    ctx.textAlign = 'center';
    ctx.font = '900 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('KURANG Rp 32.000 LAGI', w / 2, 444);
    ctx.fillStyle = INK;
    ctx.font = '800 28px Montserrat, Arial Black, sans-serif';
    ctx.fillText('untuk GRATIS ONGKIR 12rb!', w / 2, 496);

    // Animated orange bar at ~46%
    drawRoundedRect(ctx, 64, 548, w - 128, 52, 26);
    ctx.fillStyle = '#E5D3BD';
    ctx.fill();
    drawRoundedRect(ctx, 68, 552, Math.max(40, (w - 136) * (0.25 + p * 0.24)), 44, 22);
    ctx.fillStyle = '#EB5A28';
    ctx.fill();

    // Pulsing CTA button
    drawRoundedRect(ctx, 76, 622, w - 152, 52, 18);
    ctx.fillStyle = '#EB5A28';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 28px Montserrat, Arial Black, sans-serif';
    ctx.fillText('+ TAMBAH BARANG LAGI!', w / 2, 649);

    // Bottom Ongkir line
    ctx.fillStyle = INK;
    ctx.font = '800 34px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Ongkir Normal: Rp 12.000', w / 2, 780);
    ctx.fillStyle = '#2FA36B';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText('TOTAL: Rp 40.000', w / 2, 858);
  } else if (mode === 'unlockedFree' || mode === 'bapakTools') {
    const items =
      mode === 'bapakTools'
        ? [
            ['1x Obeng Plus', 'Rp 15.000'],
            ['1x Senter Laser', 'Rp 24.000'],
            ['1x Meteran Mini', 'Rp 21.000'],
            ['1x Stiker Helm', 'Rp 18.000'],
          ]
        : [
            ['1x Sabun Muka', 'Rp 28.000'],
            ['1x Gelas Lucu', 'Rp 18.000'],
            ['1x Casing HP', 'Rp 15.000'],
            ['1x Cemilan Acak', 'Rp 12.000'],
          ];

    items.forEach(([nm, pr], i) => {
      const y = 156 + i * 94;
      drawRoundedRect(ctx, 34, y, w - 68, 80, 16);
      ctx.fillStyle = i === 0 ? '#FFFFFF' : '#FFF1ED';
      ctx.fill();
      ctx.strokeStyle = i === 0 ? INK : '#E05B4F';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.textAlign = 'left';
      ctx.fillStyle = INK;
      ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
      ctx.fillText(nm, 56, y + 42);
      ctx.textAlign = 'right';
      ctx.fillStyle = i === 0 ? '#2D8773' : '#CA2C26';
      ctx.font = '900 30px Montserrat, Arial Black, sans-serif';
      ctx.fillText(pr, w - 56, y + 42);
    });

    // Green GRATIS ONGKIR badge (the bait!)
    drawRoundedRect(ctx, 42, 560, w - 84, 96, 22);
    ctx.fillStyle = '#2FA36B';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#FFE84A';
    ctx.textAlign = 'center';
    ctx.font = '900 32px Montserrat, Arial Black, sans-serif';
    ctx.fillText('✓ GRATIS ONGKIR Rp 0!', w / 2, 608);

    // Giant Red JEBOL Total!
    drawRoundedRect(ctx, 42, 692, w - 84, 210, 24);
    ctx.fillStyle = '#CA2C26';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 34px Montserrat, Arial Black, sans-serif';
    ctx.fillText('TOTAL KELUAR JEBOL:', w / 2, 756);
    ctx.fillStyle = '#FFE84A';
    ctx.font = '900 66px Montserrat, Arial Black, sans-serif';
    ctx.fillText(mode === 'bapakTools' ? 'Rp 78.000!' : 'Rp 73.000!', w / 2, 838);
  } else {
    // Overnight 24h Cart Rule!
    drawRoundedRect(ctx, 44, 180, w - 88, 350, 28);
    ctx.fillStyle = '#E8FAF0';
    ctx.fill();
    ctx.strokeStyle = '#2FA36B';
    ctx.lineWidth = 10;
    ctx.stroke();

    ctx.fillStyle = '#1E7A4D';
    ctx.textAlign = 'center';
    ctx.font = '900 108px Montserrat, Arial Black, sans-serif';
    ctx.fillText('24 JAM', w / 2, 300);
    ctx.fillStyle = INK;
    ctx.font = '900 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('DIAMKAN SEMALAMAN!', w / 2, 412);
    ctx.font = '800 30px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Jangan langsung checkout', w / 2, 468);

    drawRoundedRect(ctx, 44, 586, w - 88, 290, 24);
    ctx.fillStyle = '#FFF9E5';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#2FA36B';
    ctx.font = '900 58px Montserrat, Arial Black, sans-serif';
    ctx.fillText('80% BATAL', w / 2, 680);
    ctx.fillStyle = INK;
    ctx.font = '800 34px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Keinginan impulsif', w / 2, 758);
    ctx.fillText('hilang besok pagi!', w / 2, 808);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Stiker resi paket kardus e-commerce. */
export const createCourierBoxLabelTexture = (title: string): THREE.CanvasTexture => {
  const w = 440;
  const h = 280;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#C99B63';
  ctx.fillRect(0, 0, w, h);
  drawRoundedRect(ctx, 28, 24, w - 56, h - 48, 14);
  ctx.fillStyle = '#FAF5EA';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = '#EB5A28';
  ctx.fillRect(36, 32, w - 72, 74);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 34px Montserrat, Arial Black, sans-serif';
  ctx.fillText('GRATIS ONGKIR!', w / 2, 70);

  ctx.fillStyle = INK;
  ctx.font = '900 42px Montserrat, Arial Black, sans-serif';
  ctx.fillText(title, w / 2, 180);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Lencana emas bintang "Rp 0 GRATIS!" untuk Zero-Price Effect. */
export const createZeroPriceHaloTexture = (): THREE.CanvasTexture => {
  const w = 680;
  const h = 260;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F4C95D';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 18;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.fillStyle = '#CA2C26';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 72px Montserrat, Arial Black, sans-serif';
  ctx.fillText('Rp 0 GRATIS!', w / 2, 92);

  drawRoundedRect(ctx, 42, 152, w - 84, 72, 16);
  ctx.fillStyle = '#183760';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 25px Montserrat, Arial Black, sans-serif';
  ctx.fillText('ZERO-PRICE EFFECT (DAN ARIELY)', w / 2, 189);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Label pan timbangan 3D (ONGKIR Rp 12rb vs TAMBAHAN Rp 45rb!). */
export const createScalePanTagTexture = (kind: 'coin12k' | 'extra45k'): THREE.CanvasTexture => {
  const w = 520;
  const h = 210;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isRed = kind === 'extra45k';
  ctx.fillStyle = isRed ? '#CA2C26' : '#2FA36B';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 16;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
  ctx.fillText(isRed ? 'BELANJA EKSTRA' : 'KOIN ONGKIR', w / 2, 68);
  ctx.fillStyle = '#FFE84A';
  ctx.font = '900 62px Montserrat, Arial Black, sans-serif';
  ctx.fillText(isRed ? '+Rp 45.000!' : 'Rp 12.000', w / 2, 144);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Struk Perbandingan 3D: BAYAR ONGKIR (Rp 40rb HEMAT) vs KEJAR GRATIS (Rp 73rb TEKOR!). */
export const createReceiptPedestalTexture = (
  kind: 'payShipping' | 'chaseFree',
  stampProg: number,
): THREE.CanvasTexture => {
  const w = 640;
  const h = 920;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isGood = kind === 'payShipping';
  ctx.fillStyle = isGood ? '#EFFBF3' : '#FFF1F0';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 18;
  ctx.strokeRect(12, 12, w - 24, h - 24);

  // Header
  ctx.fillStyle = isGood ? '#2FA36B' : '#CA2C26';
  ctx.fillRect(22, 22, w - 44, 134);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 46px Montserrat, Arial Black, sans-serif';
  ctx.fillText(isGood ? 'BAYAR ONGKIR ✓' : 'KEJAR GRATIS ✗', w / 2, 90);

  // Rows
  const rows = isGood
    ? [
        ['Sabun Muka', '28.000'],
        ['Ongkir', '12.000'],
        ['Barang Acak', '0'],
      ]
    : [
        ['Sabun Muka', '28.000'],
        ['Ongkir', 'GRATIS!'],
        ['Barang Acak', '+45.000'],
      ];

  rows.forEach(([label, val], i) => {
    const ry = 232 + i * 96;
    ctx.textAlign = 'left';
    ctx.fillStyle = INK;
    ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
    ctx.fillText(label, 52, ry);
    ctx.textAlign = 'right';
    ctx.fillStyle = !isGood && i === 2 ? '#CA2C26' : '#1E6E47';
    ctx.font = '900 38px Montserrat, Arial Black, sans-serif';
    ctx.fillText(val, w - 52, ry);
  });

  // Divider
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(46, 515);
  ctx.lineTo(w - 46, 515);
  ctx.stroke();

  // Total
  ctx.textAlign = 'center';
  ctx.fillStyle = INK;
  ctx.font = '800 34px Montserrat, Arial Black, sans-serif';
  ctx.fillText('TOTAL KELUAR:', w / 2, 578);
  ctx.fillStyle = isGood ? '#1E7A4D' : '#CA2C26';
  ctx.font = '900 84px Montserrat, Arial Black, sans-serif';
  ctx.fillText(isGood ? 'Rp 40rb' : 'Rp 73rb', w / 2, 672);

  // Verdict Pill
  drawRoundedRect(ctx, 56, 756, w - 112, 108, 22);
  ctx.fillStyle = isGood ? '#2FA36B' : '#CA2C26';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.fillStyle = '#FFE84A';
  ctx.font = '900 42px Montserrat, Arial Black, sans-serif';
  ctx.fillText(isGood ? 'HEMAT Rp 33rb!' : 'TEKOR Rp 33rb!', w / 2, 812);

  // Animated Stamp Overlay
  if (stampProg > 0.05) {
    ctx.save();
    ctx.translate(w / 2, 460);
    ctx.rotate(isGood ? -0.18 : 0.18);
    const sc = 1.45 - stampProg * 0.45;
    ctx.scale(sc, sc);
    ctx.globalAlpha = Math.min(1, stampProg * 1.4);
    drawRoundedRect(ctx, -210, -64, 420, 128, 18);
    ctx.fillStyle = isGood ? 'rgba(47,163,107,0.92)' : 'rgba(202,44,38,0.92)';
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText(isGood ? 'LEBIH HEMAT!' : 'JEBAKAN!', 0, 4);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Whiteboard Penutup Episode 6: "TRIK ANTI JEBAKAN ONGKIR" + Checkmark + 10 Pop Bubbles! */
export const createWhiteboardOngkirTexture = (localFrame: number): THREE.CanvasTexture => {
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

  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 48px Montserrat, Arial Black, sans-serif';
  ctx.fillText('TRIK ANTI JEBAKAN ONGKIR', w / 2, 108);

  ctx.strokeStyle = '#2F8A5B';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(130, 152);
  ctx.lineTo(w - 130, 152);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
  const rules = [
    '1. Hitung Total Uang Keluar Akhir',
    '2. Pakai Keranjang Inap 24 Jam',
    '3. Tulis Daftar Sebelum Buka App',
  ];
  rules.forEach((r, i) => {
    const ry = 238 + i * 96;
    ctx.fillStyle = i === 0 ? '#2D8773' : i === 1 ? '#1C4E94' : '#61105E';
    ctx.fillText(r, 76, ry);
  });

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

  if (localFrame >= 36) {
    const bubbles = [
      { x: 112, y: 585, r: 42, c: 0, label: 'TOTAL' },
      { x: 222, y: 655, r: 36, c: 1, label: '24 JAM' },
      { x: 896, y: 580, r: 44, c: 2, label: 'HEMAT' },
      { x: 786, y: 654, r: 38, c: 3, label: 'DAFTAR' },
      { x: 152, y: 494, r: 30, c: 4, label: 'AMAN' },
      { x: 874, y: 486, r: 32, c: 0, label: 'BIJAK' },
      { x: 318, y: 615, r: 28, c: 2, label: 'CUAN' },
      { x: 694, y: 604, r: 30, c: 1, label: 'RAPI' },
      { x: 288, y: 518, r: 24, c: 3, label: 'OK' },
      { x: 732, y: 510, r: 26, c: 4, label: 'TOP!' },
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
