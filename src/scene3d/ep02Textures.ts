import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Amplop Gaji Raksasa (Hero Prop untuk Loop Match-Frame S01 & S20!). */
export const createSalaryEnvelopeTexture = (
  subtitle: string,
  amount: string,
  alertRed = false,
): THREE.CanvasTexture => {
  const w = 420;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Kraft-cream envelope body
  ctx.fillStyle = '#E6D2A2';
  ctx.fillRect(0, 0, w, h);

  // Envelope V-flap at top
  ctx.fillStyle = '#D5BC84';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w / 2, 165);
  ctx.lineTo(w, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.stroke();

  // Outer ink border
  ctx.strokeStyle = INK;
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, w - 12, h - 12);

  // Red wax seal / ribbon band across middle
  ctx.fillStyle = alertRed ? '#B8242C' : '#2D8773';
  ctx.fillRect(12, 235, w - 24, 92);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 235, w - 24, 92);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 32px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(subtitle, w / 2, 292);

  // Big Rupiah amount box
  ctx.fillStyle = '#F7F0DE';
  ctx.fillRect(34, 370, w - 68, 128);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.strokeRect(34, 370, w - 68, 128);

  ctx.fillStyle = alertRed ? '#B8242C' : '#164A37';
  ctx.font = '900 46px Montserrat, Arial, sans-serif';
  ctx.fillText(amount, w / 2, 450);

  // Footer note
  ctx.fillStyle = '#5C4A32';
  ctx.font = '700 22px "Courier Prime", monospace';
  ctx.fillText(alertRed ? 'STATUS: BOCOR HALUS!' : 'ANGGARAN RUMAH TANGGA', w / 2, 560);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Buku Kas Rumah Tangga (Shot 02b — Semua pos besar dicentang rapi!). */
export const createBudgetLedgerTexture = (progress: number): THREE.CanvasTexture => {
  const w = 640;
  const h = 760;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F2EBD9';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#2D8773';
  ctx.fillRect(0, 0, w, 112);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, w - 12, h - 12);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 36px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BUKU KAS AWAL BULAN', w / 2, 70);

  const items = [
    { label: '1. Cicilan Rumah', val: 'Rp 1.500.000', at: 0.15 },
    { label: '2. Beras & Dapur', val: 'Rp   650.000', at: 0.38 },
    { label: '3. Listrik & Air', val: 'Rp   350.000', at: 0.62 },
  ];

  items.forEach((it, idx) => {
    const y = 210 + idx * 118;
    ctx.fillStyle = INK;
    ctx.font = '800 30px Inter, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(it.label, 48, y);
    ctx.fillStyle = '#4B4035';
    ctx.font = '700 28px "Courier Prime", monospace';
    ctx.fillText(it.val, 52, y + 40);

    // Horizontal ruled line
    ctx.fillStyle = '#C8BEA8';
    ctx.fillRect(44, y + 60, w - 88, 3);

    // Animated green checkmark
    if (progress >= it.at) {
      ctx.strokeStyle = EXPLAINER_TOKENS.diegeticUI.checkmarkGreen;
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(520, y + 8);
      ctx.lineTo(542, y + 32);
      ctx.lineTo(582, y - 16);
      ctx.stroke();
    }
  });

  // Safe balance callout box at bottom
  ctx.fillStyle = '#CBE4D2';
  ctx.fillRect(46, 565, w - 92, 130);
  ctx.strokeStyle = '#2D8773';
  ctx.lineWidth = 6;
  ctx.strokeRect(46, 565, w - 92, 130);

  ctx.fillStyle = '#18543F';
  ctx.font = '800 24px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SISA SALDO MASIH LEGA:', w / 2, 612);
  ctx.font = '900 46px Montserrat, Arial, sans-serif';
  ctx.fillText('Rp 2.500.000', w / 2, 670);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Layar Smartphone 3D (Notifikasi / Kopi / Flash Sale / M-Banking Saldo Kering + Stempel BOCOR HALUS!). */
export const createPhoneFinanceTexture = (
  mode: 'notif' | 'coffee' | 'flashsale' | 'mbanking' | 'safeBalance' | 'midnightPromo',
  balanceRupiah: number,
  stampProgress = 0,
  blinkOn = true,
): THREE.CanvasTexture => {
  const w = 440;
  const h = 780;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Phone bezel
  ctx.fillStyle = '#1F1B24';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = mode === 'midnightPromo' || mode === 'flashsale' ? '#2B111A' : '#F4F0E6';
  ctx.fillRect(22, 48, w - 44, h - 96);

  // Top status bar
  ctx.fillStyle = '#160813';
  ctx.fillRect(22, 48, w - 44, 44);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 20px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(mode === 'midnightPromo' ? '00:01' : '14:25', 38, 77);
  ctx.textAlign = 'right';
  ctx.fillText('4G 88%', w - 38, 77);

  if (mode === 'notif') {
    ctx.fillStyle = '#2D8773';
    ctx.fillRect(22, 92, w - 44, 72);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 26px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NOTIFIKASI MASUK', w / 2, 137);

    const cards = [
      { bg: '#E3CF8A', title: 'PROMO ES KOPI!', sub: 'Cuma Rp 22.000 aja' },
      { bg: '#DBA8A8', title: 'VOUCHER ONGKIR', sub: 'Tinggal 10 menit lagi!' },
      { bg: '#AEC4DE', title: 'FLASH SALE 99%', sub: 'Diskon mulai Rp 15rb' },
    ];
    cards.forEach((c, idx) => {
      const y = 198 + idx * 165;
      ctx.fillStyle = c.bg;
      ctx.fillRect(44, y, w - 88, 134);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 6;
      ctx.strokeRect(44, y, w - 88, 134);
      ctx.fillStyle = INK;
      ctx.font = '900 26px Montserrat, Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(c.title, 66, y + 54);
      ctx.font = '700 22px Inter, Arial, sans-serif';
      ctx.fillText(c.sub, 66, y + 98);
    });
  } else if (mode === 'coffee') {
    ctx.fillStyle = '#7A4928';
    ctx.fillRect(22, 92, w - 44, 82);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 28px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PEMBAYARAN QRIS', w / 2, 143);

    ctx.fillStyle = '#E8D5B7';
    ctx.fillRect(54, 215, w - 108, 250);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.strokeRect(54, 215, w - 108, 250);
    ctx.fillStyle = INK;
    ctx.font = '900 30px Montserrat, Arial, sans-serif';
    ctx.fillText('ES KOPI SUSU', w / 2, 295);
    ctx.fillStyle = '#2D8773';
    ctx.font = '900 48px Montserrat, Arial, sans-serif';
    ctx.fillText('Rp 22.000', w / 2, 375);
    ctx.fillStyle = '#554A40';
    ctx.font = '700 21px Inter, Arial, sans-serif';
    ctx.fillText('"Ah, cuma 22 ribu..."', w / 2, 430);

    // Pay button
    ctx.fillStyle = '#2FA36B';
    ctx.fillRect(72, 525, w - 144, 84);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.strokeRect(72, 525, w - 144, 84);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 32px Montserrat, Arial, sans-serif';
    ctx.fillText('BAYAR ✓', w / 2, 578);
  } else if (mode === 'flashsale' || mode === 'midnightPromo') {
    const isMid = mode === 'midnightPromo';
    ctx.fillStyle = blinkOn ? '#D92B2B' : '#A61A1A';
    ctx.fillRect(22, 92, w - 44, 120);
    ctx.fillStyle = '#FFE45E';
    ctx.font = '900 34px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isMid ? '00:00 TENGAH MALAM!' : '⚡ FLASH SALE!', w / 2, 146);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 22px Montserrat, Arial, sans-serif';
    ctx.fillText(isMid ? 'GRATIS ONGKIR Rp 0!!' : 'CUMA HARI INI!', w / 2, 188);

    ctx.fillStyle = '#FFF5DC';
    ctx.fillRect(46, 252, w - 92, 240);
    ctx.strokeStyle = '#FFE45E';
    ctx.lineWidth = 6;
    ctx.strokeRect(46, 252, w - 92, 240);

    ctx.fillStyle = INK;
    ctx.font = '800 26px Inter, Arial, sans-serif';
    ctx.fillText(isMid ? 'VOUCHER SPESIAL' : 'GADGET LUCU VIRAL', w / 2, 322);
    ctx.fillStyle = '#C92424';
    ctx.font = '900 54px Montserrat, Arial, sans-serif';
    ctx.fillText(isMid ? 'ONGKIR Rp 0' : 'Rp 29.000', w / 2, 405);
    ctx.fillStyle = '#554A40';
    ctx.font = '700 22px Inter, Arial, sans-serif';
    ctx.fillText(isMid ? 'Cuma 5 menit lagi!' : 'Nggak sampai 30 ribu!', w / 2, 460);

    ctx.fillStyle = '#F2B705';
    ctx.fillRect(62, 540, w - 124, 92);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.strokeRect(62, 540, w - 124, 92);
    ctx.fillStyle = INK;
    ctx.font = '900 32px Montserrat, Arial, sans-serif';
    ctx.fillText('CHECKOUT!', w / 2, 598);
  } else {
    // mbanking or safeBalance
    const isSafe = mode === 'safeBalance';
    ctx.fillStyle = isSafe ? '#1F7A54' : '#1C4E94';
    ctx.fillRect(22, 92, w - 44, 86);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 28px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('M-BANKING RUMAH', w / 2, 145);

    ctx.fillStyle = isSafe ? '#D2EFE0' : blinkOn ? '#F7D2CC' : '#F4E5DF';
    ctx.fillRect(42, 212, w - 84, 210);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.strokeRect(42, 212, w - 84, 210);

    ctx.fillStyle = '#4A3F35';
    ctx.font = '800 22px Inter, Arial, sans-serif';
    ctx.fillText(isSafe ? 'TANGGAL 28 — SALDO AMAN' : 'TANGGAL 15 — SISA SALDO', w / 2, 268);

    const formatted = Math.max(0, Math.round(balanceRupiah)).toLocaleString('id-ID');
    ctx.fillStyle = isSafe ? '#146642' : '#B81D24';
    ctx.font = '900 46px "Courier Prime", monospace';
    ctx.fillText(`Rp ${formatted}`, w / 2, 352);

    // Recent micro-transactions list
    ctx.textAlign = 'left';
    ctx.font = '700 21px "Courier Prime", monospace';
    const txns = isSafe
      ? ['+ POS WAJIB   : AMAN', '+ TABUNGAN    : UTUH', '+ JAJAN HARIAN: TERKONTROL']
      : ['- Es Kopi     :  -22.000', '- Ongkir+Jajan:  -35.000', '- Minimarket  :  -48.000', '- Flash Sale  :  -29.000'];
    txns.forEach((line, i) => {
      ctx.fillStyle = isSafe ? '#1A5E3E' : '#8A1C22';
      ctx.fillText(line, 50, 474 + i * 48);
    });

    // Heavy red rubber stamp "BOCOR HALUS!"
    if (stampProgress > 0.01) {
      const sc = 1.8 - 0.8 * Math.min(1, stampProgress);
      ctx.save();
      ctx.translate(w * 0.5, h * 0.56);
      ctx.rotate(-0.18);
      ctx.scale(sc, sc);
      ctx.globalAlpha = Math.min(0.94, stampProgress * 1.4);
      ctx.strokeStyle = EXPLAINER_TOKENS.diegeticUI.stampRed;
      ctx.lineWidth = 10;
      ctx.strokeRect(-165, -56, 330, 112);
      ctx.lineWidth = 4;
      ctx.strokeRect(-153, -44, 306, 88);
      ctx.fillStyle = EXPLAINER_TOKENS.diegeticUI.stampRed;
      ctx.font = '900 42px Montserrat, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BOCOR HALUS!', 0, 15);
      ctx.restore();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Struk Belanja Mini / Struk Panjang untuk tumpukan receh di meja (S05, S07, S09, S10). */
export const createReceiptStripTexture = (title: string, items: string[]): THREE.CanvasTexture => {
  const w = 320;
  const h = 560;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F7F3E8';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  ctx.fillStyle = INK;
  ctx.font = '900 26px "Courier Prime", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title, w / 2, 52);
  ctx.fillText('----------------', w / 2, 82);

  ctx.textAlign = 'left';
  ctx.font = '700 22px "Courier Prime", monospace';
  items.forEach((line, i) => {
    ctx.fillStyle = line.includes('TOTAL') ? '#B81D24' : '#26201B';
    ctx.fillText(line, 24, 130 + i * 52);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Diagram Teknis Blueprint X-Ray Keuangan (Act 4: S11–S14). */
export const createBlueprintFinanceTexture = (
  mode: 'intro' | 'psychology' | 'math' | 'compare',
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
  ctx.font = '900 33px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  const titles = {
    intro: 'PSIKOLOGI EFEK BOCOR HALUS',
    psychology: 'ALARM OTAK: MAHAL VS RECEH',
    math: 'HITUNGAN NYATA JAJAN RECEH',
    compare: 'RECEH VS BARANG MAHAL',
  };
  ctx.fillText(titles[mode], w / 2, 114);

  if (mode === 'intro' || mode === 'psychology') {
    // Card 1: Big Purchase -> Alarm ON
    ctx.fillStyle = 'rgba(79, 240, 158, 0.20)';
    ctx.fillRect(84, 210, w - 168, 260);
    ctx.strokeStyle = '#4FF09E';
    ctx.lineWidth = 6;
    ctx.strokeRect(84, 210, w - 168, 260);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 38px Montserrat, Arial, sans-serif';
    ctx.fillText('BARANG Rp 2.000.000', w / 2, 290);
    ctx.fillStyle = '#7CFFBA';
    ctx.font = '800 32px "Courier Prime", monospace';
    ctx.fillText('ALARM OTAK: NYALA TERANG!', w / 2, 355);
    ctx.fillStyle = '#DCEEFF';
    ctx.font = '700 28px Inter, Arial, sans-serif';
    ctx.fillText('Mikir panjang sampai 14 hari → AMAN', w / 2, 420);

    // Card 2: Micro Spend -> Alarm OFF
    const alpha2 = Math.min(1, p * 1.8);
    ctx.save();
    ctx.globalAlpha = mode === 'intro' ? 0.9 : alpha2;
    ctx.fillStyle = 'rgba(255, 90, 82, 0.28)';
    ctx.fillRect(84, 540, w - 168, 290);
    ctx.strokeStyle = '#FF6B63';
    ctx.lineWidth = 6;
    ctx.strokeRect(84, 540, w - 168, 290);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 40px Montserrat, Arial, sans-serif';
    ctx.fillText('JAJAN "CUMA" Rp 25.000', w / 2, 628);
    ctx.fillStyle = '#FF9C96';
    ctx.font = '900 34px "Courier Prime", monospace';
    ctx.fillText('ALARM OTAK: MATI TOTAL!', w / 2, 700);
    ctx.fillStyle = '#FFF0DC';
    ctx.font = '800 30px Inter, Arial, sans-serif';
    ctx.fillText('Checkout dalam 3 detik tanpa mikir!', w / 2, 772);
    ctx.restore();
  } else if (mode === 'math') {
    // Live multiplying equation
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fillRect(84, 210, w - 168, 430);
    ctx.strokeStyle = '#E8AD4E';
    ctx.lineWidth = 6;
    ctx.strokeRect(84, 210, w - 168, 430);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 44px "Courier Prime", monospace';
    ctx.fillText('Rp 25.000  ×  3 / HARI', w / 2, 310);

    if (p > 0.25) {
      ctx.fillStyle = '#F7D07A';
      ctx.fillText('= Rp 75.000 / HARI', w / 2, 395);
    }
    if (p > 0.5) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('× 30 HARI SEBULAN', w / 2, 480);
    }

    // Explosive total box
    const totalShown = Math.round(2250000 * Math.min(1, p * 1.35)).toLocaleString('id-ID');
    ctx.fillStyle = 'rgba(212, 58, 58, 0.42)';
    ctx.fillRect(84, 700, w - 168, 250);
    ctx.strokeStyle = '#FF6B63';
    ctx.lineWidth = 7;
    ctx.strokeRect(84, 700, w - 168, 250);

    ctx.fillStyle = '#FFE45E';
    ctx.font = '900 34px Montserrat, Arial, sans-serif';
    ctx.fillText('TOTAL BOCOR HALUS / BULAN:', w / 2, 775);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 66px Montserrat, Arial, sans-serif';
    ctx.fillText(`Rp ${totalShown}`, w / 2, 882);
  } else {
    // Compare bars: Jajan Receh Rp 2,25 Jt vs Barang Mahal Rp 1,5 Jt
    const barRedH = 470 * p;
    const barBlueH = 310 * p;

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(110, 880);
    ctx.lineTo(860, 880);
    ctx.stroke();

    // Red Giant Bar (Jajan Receh)
    ctx.fillStyle = '#D43A3A';
    ctx.fillRect(175, 880 - barRedH, 240, barRedH);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 5;
    ctx.strokeRect(175, 880 - barRedH, 240, barRedH);

    // Blue Smaller Bar (Barang Mahal)
    ctx.fillStyle = '#3CC6D6';
    ctx.fillRect(545, 880 - barBlueH, 240, barBlueH);
    ctx.strokeRect(545, 880 - barBlueH, 240, barBlueH);

    ctx.fillStyle = '#FFE45E';
    ctx.font = '900 38px Montserrat, Arial, sans-serif';
    ctx.fillText('Rp 2,25 JT', 295, 855 - barRedH);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('Rp 1,50 JT', 665, 855 - barBlueH);

    ctx.font = '800 30px Montserrat, Arial, sans-serif';
    ctx.fillText('JAJAN RECEH', 295, 945);
    ctx.fillText('BARANG MAHAL', 665, 945);
    ctx.fillStyle = '#FF9C96';
    ctx.font = '700 24px Inter, Arial, sans-serif';
    ctx.fillText('(Nggak berasa!)', 295, 988);
    ctx.fillStyle = '#A8EBF5';
    ctx.fillText('(Ditahan mati-matian)', 665, 988);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Signature Papan Tulis DESAIN.md Episode 2 (Shot 17): 1 centang hijau + 10 balon tips pastel! */
const BUDGET_BUBBLES: Array<{ text: string; x: number; y: number; color: string; at: number }> = [
  { text: 'pos wajib 50%', x: 205, y: 418, color: '#AEC4DE', at: 20 },
  { text: 'tabungan 20%', x: 485, y: 408, color: '#B5D1A8', at: 26 },
  { text: 'jajan 30%', x: 755, y: 422, color: '#E3CF8A', at: 32 },
  { text: 'dompet pisah', x: 245, y: 500, color: '#CDB3CC', at: 37 },
  { text: 'catat receh', x: 545, y: 494, color: '#DBA8A8', at: 42 },
  { text: 'tunda 24 jam', x: 785, y: 506, color: '#B5D1A8', at: 46 },
  { text: 'batas ongkir', x: 200, y: 582, color: '#E3CF8A', at: 50 },
  { text: 'auto-transfer', x: 485, y: 580, color: '#AEC4DE', at: 54 },
  { text: 'hemat 25%!', x: 755, y: 584, color: '#B5D1A8', at: 58 },
  { text: 'saldo aman!', x: 485, y: 332, color: '#E3CF8A', at: 62 },
];

export const createWhiteboardBudgetTexture = (localFrame: number): THREE.CanvasTexture => {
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
  ctx.font = '800 32px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('TRIK 3 POS ANTI BOCOR HALUS', 68, 98);

  ctx.fillStyle = INK;
  ctx.font = '900 40px Montserrat, Arial, sans-serif';
  ctx.fillText('1. PISAHKAN 3 POS GAJIAN', 68, 174);
  ctx.font = '800 32px Inter, Arial, sans-serif';
  ctx.fillText('Pengeluaran Hemat Hingga 25%', 68, 224);

  const ckProg = Math.min(1, Math.max(0, (localFrame - 12) / 5));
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
  ctx.fillText('2. catat jajan receh & tunda checkout 24 jam', 68, 304);

  for (const b of BUDGET_BUBBLES) {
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

/** Label Toples Pos Keuangan 3D (WAJIB 50% / TABUNGAN 20% / JAJAN 30%). */
export const createJarLabelTexture = (title: string, pct: string, bg: string): THREE.CanvasTexture => {
  const w = 320;
  const h = 240;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, w - 10, h - 10);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 36px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, w / 2, 95);
  ctx.fillStyle = '#FFE87A';
  ctx.font = '900 62px Montserrat, Arial, sans-serif';
  ctx.fillText(pct, w / 2, 180);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};
