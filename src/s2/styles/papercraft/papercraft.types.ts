import type { S2ShotBase } from '../../s2.schema';

export type PapercraftSceneKind =
  | 'quizBook'
  | 'dangerZoneBook'
  | 'bacteriaExplosionBook'
  | 'fridgeMythBook'
  | 'sourSoupBook'
  | 'recipeTricksBook'
  | 'bapakTwistBook'
  | 'quizBoard17'
  | 'microscopeScratch17'
  | 'woodAntibac17'
  | 'crossContam17'
  | 'tricksBoard17'
  | 'bapakTwist17'
  // Episode 20: Cara Mencairkan Daging Beku
  | 'quizThaw20'
  | 'dangerOuter20'
  | 'fridgeChiller20'
  | 'dripHazard20'
  | 'tricksThaw20'
  | 'bapakTwist20';

export type PapercraftFocus =
  | 'both'
  | 'fridge'
  | 'table'
  | 'shallowBowl'
  | 'twoHours'
  | 'reheatBoil'
  | 'woodBoard'
  | 'plasticBoard'
  | 'separateBoards'
  | 'lemonSaltScrub'
  | 'replaceScratched'
  // Episode 20 focuses
  | 'sinkThaw'
  | 'chillerThaw'
  | 'chillerOvernight'
  | 'coldWaterBag'
  | 'portionFreeze';

export interface PapercraftRecipeStep {
  id: number;
  title: string;
}

export interface PapercraftHudConfig {
  /** Badge judul buku di pojok kiri atas (default: '📖 BUKU POP-UP • EP 14'). */
  bookBadge?: string;
  pageNumber: string;
  chapterLabel: string;
  overlay?:
    | 'quizAsk'
    | 'quizCountdown'
    | 'quizReveal'
    | 'dangerBadge'
    | 'bacteriaCounter'
    | 'fridgeFact'
    | 'recipeList'
    | 'twistBanner'
    | 'none';
  /** Custom judul banner & daftar trik agar semua episode Gaya A bebas pakai ulang! */
  bannerTitle?: string;
  counterTitle?: string;
  counterUnit?: string;
  recipeTitle?: string;
  recipeSteps?: PapercraftRecipeStep[];
  /** Untuk recipeList: berapa trik (0..3) yang sudah dicentang! */
  recipeDoneCount?: number;
  /** Untuk bacteriaCounter: angka perkalian bakteri (dari -> sampai). */
  bacteriaFrom?: number;
  bacteriaTo?: number;
  /** Label kertas tempel di bawah buku pop-up. */
  tapeNote?: {
    text: string;
    tone: 'good' | 'bad' | 'coin' | 'info';
  };
}

export interface PapercraftShot extends S2ShotBase {
  scene: PapercraftSceneKind;
  /** Suasana warna meja kraft (siang hangat vs malam bintang). */
  deskMood: 'warmDay' | 'nightTable';
  /** Fokus pop-up yang aktif di dalam buku (misal untuk 3 trik resep atau kuis). */
  focus?: PapercraftFocus;
  /** Kunci animasi di akhir shot (dipakai di shot terakhir untuk Seamless Loop). */
  lockFramesAtEnd?: number;
  hud: PapercraftHudConfig;
}
