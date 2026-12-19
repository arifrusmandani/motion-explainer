import type { S2Anchor, S2Keyword, S2Segment, S2Shot } from '../s2.schema';

const FPS = 30;
/** prePad yang dipakai scripts/elevenlabs-tts.mjs sebelum ucapan dimulai (±0.06 dtk). */
const PRE_PAD_F = 2;

const findSeg = (segments: S2Segment[], id: string): S2Segment => {
  const seg = segments.find((s) => s.id === id);
  if (!seg) {
    throw new Error(`S2 timing: segmen "${id}" tidak ditemukan`);
  }
  return seg;
};

/** Perkiraan frame saat sebuah frasa diucapkan, berdasarkan posisi karakter di dalam teks segmen. */
const matchFraction = (seg: S2Segment, match: string): number => {
  const idx = seg.text.toLowerCase().indexOf(match.toLowerCase());
  if (idx < 0) {
    throw new Error(`S2 timing: frasa "${match}" tidak ada di segmen ${seg.id}`);
  }
  return idx / Math.max(1, seg.text.length);
};

export const resolveAnchor = (anchor: S2Anchor, segments: S2Segment[]): number => {
  if (typeof anchor === 'string') {
    return findSeg(segments, anchor).startFrame;
  }
  const seg = findSeg(segments, anchor.seg);
  const speechF = seg.speechSec * FPS;
  let frame = seg.startFrame;
  if (anchor.match) {
    frame = seg.startFrame + PRE_PAD_F + matchFraction(seg, anchor.match) * speechF;
  } else if (anchor.at !== undefined) {
    frame = seg.startFrame + PRE_PAD_F + anchor.at * speechF;
  }
  return Math.round(frame + (anchor.offset ?? 0));
};

export interface ResolvedShot {
  shot: S2Shot;
  from: number;
  durationInFrames: number;
  beatFrames: number[];
}

export const resolveShots = (
  shots: S2Shot[],
  segments: S2Segment[],
  totalFrames: number,
): ResolvedShot[] => {
  const starts = shots.map((s) => resolveAnchor(s.start, segments));
  return shots.map((shot, i) => {
    const from = starts[i];
    const end = i < shots.length - 1 ? starts[i + 1] : totalFrames;
    return {
      shot,
      from,
      durationInFrames: Math.max(1, end - from),
      beatFrames: (shot.beats ?? []).map((b) => resolveAnchor(b, segments) - from),
    };
  });
};

export interface ResolvedKeyword {
  keyword: S2Keyword;
  from: number;
  durationInFrames: number;
}

/** Kata kunci tampil ±1.6 dtk, berhenti 2 frame sebelum kata kunci berikutnya muncul. */
export const resolveKeywords = (
  keywords: S2Keyword[],
  segments: S2Segment[],
  totalFrames: number,
  holdFrames = 48,
): ResolvedKeyword[] => {
  const items = keywords
    .map((keyword) => ({
      keyword,
      from: resolveAnchor({ seg: keyword.seg, match: keyword.match }, segments),
    }))
    .sort((a, b) => a.from - b.from);
  return items.map((item, i) => {
    const next = i < items.length - 1 ? items[i + 1].from - 2 : totalFrames;
    return {
      ...item,
      durationInFrames: Math.max(12, Math.min(holdFrames, next - item.from)),
    };
  });
};
