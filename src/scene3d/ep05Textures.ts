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

let cachedKitchenWall: THREE.CanvasTexture | null = null;
/** Dinding dapur Indonesia cerah: plester krem atas + keramik backsplash kotak toska-putih bawah! */
export const getKitchenTileWallTexture = (): THREE.CanvasTexture => {
  if (cachedKitchenWall) return cachedKitchenWall;
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Warm upper plaster
  ctx.fillStyle = '#C9BBA9';
  ctx.fillRect(0, 0, w, h);

  // Subtle warm paint blotches
  for (let i = 0; i < 180; i++) {
    const x = ((i * 197) % w);
    const y = ((i * 131) % (h * 0.56));
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,248,234,0.06)' : 'rgba(120,96,74,0.05)';
    ctx.beginPath();
    ctx.arc(x, y, 22 + (i % 26), 0, Math.PI * 2);
    ctx.fill();
  }

  // Lower ceramic kitchen tile backsplash (54% down)
  const tileTop = Math.floor(h * 0.54);
  ctx.fillStyle = '#DFEFE9';
  ctx.fillRect(0, tileTop, w, h - tileTop);

  // Checkerboard subtle teal-mint ceramic tiles
  const tw = 64;
  const th = 48;
  for (let row = 0; tileTop + row * th < h; row++) {
    for (let col = 0; col * tw < w; col++) {
      const tx = col * tw;
      const ty = tileTop + row * th;
      const isAccent = (row + col) % 3 === 0;
      ctx.fillStyle = isAccent ? '#BBE0D5' : '#E7F3EE';
      ctx.fillRect(tx + 2, ty + 2, tw - 4, th - 4);
      ctx.strokeStyle = 'rgba(22, 8, 19, 0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(tx + 1, ty + 1, tw - 2, th - 2);
    }
  }

  // Teal trim border separating plaster & kitchen tiles
  ctx.fillStyle = '#2D8773';
  ctx.fillRect(0, tileTop - 16, w, 20);
  ctx.fillStyle = INK;
  ctx.fillRect(0, tileTop - 18, w, 4);
  ctx.fillRect(0, tileTop + 3, w, 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedKitchenWall = tex;
  return tex;
};

/** Layar LED digital di pintu kulkas 3D (Suhu + Status + Bar Beban Kompresor). */
export const createFridgeDoorLedTexture = (
  tempC: number,
  mode: 'emptyWaste' | 'idealSave' | 'blocked100',
): THREE.CanvasTexture => {
  const w = 512;
  const h = 420;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#141B24';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  const accent = mode === 'idealSave' ? '#2FE08B' : '#FF4747';
  const badgeText =
    mode === 'idealSave' ? 'IDEAL 75% • HEMAT!' : mode === 'blocked100' ? 'MAMPET 100%!' : 'KOSONG • BOROS!';

  // Top Status Pill
  drawRoundedRect(ctx, 28, 28, w - 56, 78, 16);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.fillStyle = mode === 'idealSave' ? '#10241A' : '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 36px Montserrat, Arial Black, sans-serif';
  ctx.fillText(badgeText, w / 2, 68);

  // Big Digital Temperature
  ctx.fillStyle = mode === 'idealSave' ? '#6CE6F5' : '#FFE84A';
  ctx.font = '900 128px Montserrat, Arial Black, sans-serif';
  ctx.fillText(`${Math.round(tempC)}°C`, w / 2, 206);

  // Compressor workload bar
  ctx.fillStyle = '#DCE8F5';
  ctx.font = '800 26px Montserrat, Arial Black, sans-serif';
  ctx.fillText('BEBAN KOMPRESOR', w / 2, 304);

  drawRoundedRect(ctx, 44, 332, w - 88, 48, 14);
  ctx.fillStyle = '#293545';
  ctx.fill();
  const fillRatio = mode === 'idealSave' ? 0.34 : 0.94;
  drawRoundedRect(ctx, 48, 336, (w - 96) * fillRatio, 40, 12);
  ctx.fillStyle = accent;
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Kertas catatan magnet tempel di pintu kulkas. */
export const createFridgeMagnetNoteTexture = (line1: string, line2: string, alertRed: boolean): THREE.CanvasTexture => {
  const w = 440;
  const h = 340;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FFF3B8';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  // Red magnet dot at top
  ctx.fillStyle = alertRed ? '#CA2C26' : '#2FA36B';
  ctx.beginPath();
  ctx.arc(w / 2, 46, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 42px Montserrat, Arial Black, sans-serif';
  ctx.fillText(line1, w / 2, 162);
  ctx.fillStyle = alertRed ? '#B83444' : '#1E7A4D';
  ctx.font = '900 30px Montserrat, Arial Black, sans-serif';
  ctx.fillText(line2, w / 2, 240);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Plakat status 3D di atas 2 kulkas perbandingan (KOSONG 10% vs IDEAL 75%). */
export const createComparePlaqueTexture = (kind: 'empty10' | 'ideal75'): THREE.CanvasTexture => {
  const w = 580;
  const h = 240;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const isGood = kind === 'ideal75';
  ctx.fillStyle = isGood ? '#2FA36B' : '#CA2C26';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 16;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 54px Montserrat, Arial Black, sans-serif';
  ctx.fillText(isGood ? 'IDEAL 75%' : 'KOSONG 10%', w / 2, 86);

  drawRoundedRect(ctx, 36, 138, w - 72, 68, 16);
  ctx.fillStyle = isGood ? '#D5F9E6' : '#FFE84A';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = '900 28px Montserrat, Arial Black, sans-serif';
  ctx.fillText(isGood ? 'BATERAI ES • HEMAT!' : 'KOMPRESOR KERJA KERAS!', w / 2, 174);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Diagram Blueprint X-Ray: Thermal Mass vs Bahaya Isi 100% Mampet! */
export const createThermalBlueprintTexture = (
  progress: number,
  mode: 'thermalMass' | 'blocked100',
): THREE.CanvasTexture => {
  const w = 1024;
  const h = 1320;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#183760';
  ctx.fillRect(0, 0, w, h);

  // Blueprint grid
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

  ctx.strokeStyle = '#9BC8F5';
  ctx.lineWidth = 10;
  ctx.strokeRect(26, 26, w - 52, h - 52);

  // Header badge
  drawRoundedRect(ctx, 80, 68, w - 160, 110, 22);
  ctx.fillStyle = mode === 'thermalMass' ? '#3CC6D6' : '#E0433E';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.fillStyle = mode === 'thermalMass' ? INK : '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
  ctx.fillText(
    mode === 'thermalMass' ? 'FISIKA: THERMAL MASS' : 'AWAS: JANGAN 100% SESAK!',
    w / 2,
    125,
  );

  const p = Math.max(0, Math.min(1, progress));

  if (mode === 'thermalMass') {
    // Card 1: Udara Kosong (low thermal capacity)
    drawRoundedRect(ctx, 84, 240, w - 168, 280, 26);
    ctx.fillStyle = '#244A7A';
    ctx.fill();
    ctx.strokeStyle = '#9BC8F5';
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = '#FFE84A';
    ctx.textAlign = 'left';
    ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
    ctx.fillText('UDARA KOSONG', 132, 314);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 32px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Langsung tumpah & cepat panas!', 132, 368);

    // Low bar
    drawRoundedRect(ctx, 132, 412, w - 264, 58, 16);
    ctx.fillStyle = '#122640';
    ctx.fill();
    drawRoundedRect(ctx, 138, 418, Math.max(40, (w - 276) * 0.14 * p), 46, 12);
    ctx.fillStyle = '#FF5959';
    ctx.fill();

    // Card 2: Botol Air / Benda Dingin (huge thermal mass!)
    drawRoundedRect(ctx, 84, 566, w - 168, 320, 26);
    ctx.fillStyle = '#1D596A';
    ctx.fill();
    ctx.strokeStyle = '#6CE6F5';
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.fillStyle = '#6CE6F5';
    ctx.font = '900 46px Montserrat, Arial Black, sans-serif';
    ctx.fillText('BOTOL AIR & ISI 75%', 132, 642);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 34px Montserrat, Arial Black, sans-serif';
    ctx.fillText('Simpan dingin 4.000x lebih kuat!', 132, 698);

    // High bar
    drawRoundedRect(ctx, 132, 748, w - 264, 68, 16);
    ctx.fillStyle = '#102B36';
    ctx.fill();
    drawRoundedRect(ctx, 138, 754, Math.max(40, (w - 276) * 0.94 * p), 56, 12);
    ctx.fillStyle = '#36E29B';
    ctx.fill();

    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.font = '900 34px Montserrat, Arial Black, sans-serif';
    if (p > 0.45) ctx.fillText('BATERAI ES RAKSASA!', w / 2, 784);
  } else {
    // Blocked 100% Airflow Diagram
    drawRoundedRect(ctx, 110, 240, w - 220, 620, 28);
    ctx.fillStyle = '#204572';
    ctx.fill();
    ctx.strokeStyle = '#FF6B6B';
    ctx.lineWidth = 10;
    ctx.stroke();

    // Rear cold vent grilles on left wall of cutaway
    ctx.fillStyle = '#6CE6F5';
    for (let v = 0; v < 4; v++) {
      drawRoundedRect(ctx, 148, 320 + v * 120, 44, 72, 10);
      ctx.fill();
    }
    ctx.fillStyle = '#6CE6F5';
    ctx.textAlign = 'left';
    ctx.font = '900 32px Montserrat, Arial Black, sans-serif';
    ctx.fillText('LUBANG ANGIN', 142, 290);

    // Packed red boxes slamming against the vent
    const shiftX = (1 - p) * 140;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        drawRoundedRect(ctx, 212 + c * 218 + shiftX, 325 + r * 165, 198, 142, 16);
        ctx.fillStyle = c === 0 ? '#D63E3E' : '#E8AD4E';
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 8;
        ctx.stroke();
      }
    }

    // Giant Red X over blocked vent
    if (p > 0.35) {
      ctx.strokeStyle = '#FF3B3B';
      ctx.lineWidth = 24;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(190, 410);
      ctx.lineTo(350, 690);
      ctx.moveTo(350, 410);
      ctx.lineTo(190, 690);
      ctx.stroke();
    }
  }

  // Bottom cream summary card
  drawRoundedRect(ctx, 84, 945, w - 168, 250, 26);
  ctx.fillStyle = '#EFE6D5';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = mode === 'thermalMass' ? '#1E7A4D' : '#B83444';
  ctx.font = '900 44px Montserrat, Arial Black, sans-serif';
  ctx.fillText(
    mode === 'thermalMass' ? 'KOMPRESOR LEBIH SANTAI!' : 'SIRKULASI DINGIN MAMPET!',
    w / 2,
    1024,
  );
  ctx.fillStyle = INK;
  ctx.font = '800 38px Montserrat, Arial Black, sans-serif';
  ctx.fillText(
    mode === 'thermalMass' ? 'Isi ideal ~75% menjaga suhu' : 'Beri celah 5 cm di depan',
    w / 2,
    1098,
  );
  ctx.fillText(
    mode === 'thermalMass' ? 'stabil walau pintu dibuka!' : 'lubang angin belakang kulkas!',
    w / 2,
    1150,
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Whiteboard Penutup Episode 5: "TRIK KULKAS HEMAT" + Checkmark + 10 Exploding Pastel Bubbles! */
export const createWhiteboardFridgeTexture = (localFrame: number): THREE.CanvasTexture => {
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
  ctx.font = '900 54px Montserrat, Arial Black, sans-serif';
  ctx.fillText('TRIK KULKAS HEMAT', w / 2, 108);

  ctx.strokeStyle = '#2F8A5B';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(160, 152);
  ctx.lineTo(w - 160, 152);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = '800 36px Montserrat, Arial Black, sans-serif';
  const rules = [
    '1. Isi Ideal ~75% (Pakai Botol Air)',
    '2. Sisakan Celah Lubang Angin',
    '3. Cek Karet Pintu & Tutup Cepat',
  ];
  rules.forEach((r, i) => {
    const ry = 238 + i * 96;
    ctx.fillStyle = i === 0 ? '#2D8773' : i === 1 ? '#1C4E94' : '#61105E';
    ctx.fillText(r, 76, ry);
  });

  // Animated green checkmark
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

  // 10 exploding pastel bubbles
  if (localFrame >= 36) {
    const bubbles = [
      { x: 112, y: 585, r: 42, c: 0, label: '75%' },
      { x: 222, y: 655, r: 36, c: 1, label: 'BOTOL' },
      { x: 896, y: 580, r: 44, c: 2, label: 'HEMAT' },
      { x: 786, y: 654, r: 38, c: 3, label: 'AWET' },
      { x: 152, y: 494, r: 30, c: 4, label: 'ADEM' },
      { x: 874, y: 486, r: 32, c: 0, label: 'RAPAT' },
      { x: 318, y: 615, r: 28, c: 2, label: 'CELAH' },
      { x: 694, y: 604, r: 30, c: 1, label: 'STABIL' },
      { x: 288, y: 518, r: 24, c: 3, label: 'ES' },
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
      ctx.font = `900 ${b.r > 34 ? 15 : 12}px Montserrat, Arial Black, sans-serif`;
      ctx.fillText(b.label, 0, 1);
      ctx.restore();
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};
