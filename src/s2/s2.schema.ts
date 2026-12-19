import type { ExplainerSfxCue } from '../data/episode.schema';
import type { GameIsoShot } from './styles/gameIso/gameIso.types';
import type { PapercraftShot } from './styles/papercraft/papercraft.types';
import type { RetroTvShot } from './styles/retroTv/retroTv.types';

/** Season 2 style packs. Season 1 (diorama3d) lives in src/scene3d + src/components. */
export type S2StyleId = 'gameIso' | 'papercraft' | 'retroTv';

/**
 * Anchor waktu yang menempel ke segmen VO, bukan ke angka frame manual.
 * - 'S04'                    → awal segmen S04
 * - { seg: 'S04', at: 0.5 }  → 50% dari durasi ucapan segmen S04
 * - { seg: 'S04', match: 'tiga ratus' } → saat frasa itu diucapkan (estimasi posisi karakter)
 */
export type S2Anchor = string | { seg: string; at?: number; match?: string; offset?: number };

/** Satu segmen VO hasil scripts/elevenlabs-tts.mjs (timeline.json). */
export interface S2Segment {
  id: string;
  text: string;
  startFrame: number;
  netFrames: number;
  speechSec: number;
}

export type S2KeywordTone = 'good' | 'bad' | 'info' | 'coin';

/** Kata kunci yang muncul satu per satu saat diucapkan (bukan subtitle penuh). */
export interface S2Keyword {
  seg: string;
  match: string;
  text: string;
  tone?: S2KeywordTone;
}

export interface S2Quiz {
  question: string;
  optionA: string;
  optionB: string;
  answer: 'A' | 'B';
}

export interface S2ShotBase {
  id: string;
  /** Kapan shot dimulai. Shot berakhir saat shot berikutnya dimulai. */
  start: S2Anchor;
  /** Momen penting di dalam shot (diubah jadi frame lokal → `beatFrames`). */
  beats?: S2Anchor[];
}

/** Union semua shot Season 2 (semua 3 style pack aktif!). */
export type S2Shot = GameIsoShot | PapercraftShot | RetroTvShot;

export interface S2EpisodeConfig {
  id: string;
  title: string;
  style: S2StyleId;
  fps: 30;
  totalFrames: number;
  voSrc: string;
  bgmSrc?: string;
  quiz: S2Quiz;
  segments: S2Segment[];
  shots: S2Shot[];
  keywords: S2Keyword[];
  sfxCues: ExplainerSfxCue[];
}
