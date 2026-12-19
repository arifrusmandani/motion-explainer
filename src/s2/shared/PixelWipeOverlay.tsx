import React from 'react';

const COLS = 6;
const ROWS = 10;

/**
 * Transisi retro pixel-wipe (10 frame: 5f menutup -> 5f membuka) antar shot Gaya B.
 * Dipicu di titik perpindahan shot (bukan di frame 0 atau ujung akhir agar loop tetap mulus).
 */
export const PixelWipeOverlay: React.FC<{
  localFrame: number;
  duration?: number;
  color?: string;
}> = ({ localFrame, duration = 10, color = '#132A3E' }) => {
  if (localFrame < 0 || localFrame >= duration) return null;
  const half = duration / 2;
  const progress = localFrame < half ? localFrame / half : (duration - localFrame) / half;

  const cells: React.ReactNode[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const diag = (r / ROWS + c / COLS) * 0.5;
      const cellScale = Math.max(0, Math.min(1, (progress * 1.45 - diag * 0.65) * 1.6));
      if (cellScale <= 0.02) continue;
      cells.push(
        <div
          key={`${r}-${c}`}
          style={{
            position: 'absolute',
            left: `${(c / COLS) * 100}%`,
            top: `${(r / ROWS) * 100}%`,
            width: `${100 / COLS + 0.4}%`,
            height: `${100 / ROWS + 0.4}%`,
            backgroundColor: (r + c) % 2 === 0 ? color : '#1D3E59',
            transform: `scale(${cellScale})`,
          }}
        />,
      );
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 60,
        overflow: 'hidden',
      }}
    >
      {cells}
    </div>
  );
};
