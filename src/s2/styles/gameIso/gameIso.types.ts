import type { S2ShotBase } from '../../s2.schema';

export type VoxelRole = 'ibu' | 'bapak' | 'anak' | 'bot';
export type VoxelAction = 'idle' | 'point' | 'celebrate' | 'shock' | 'sneak' | 'think';

export interface VoxelActorConfig {
  id: string;
  role: VoxelRole;
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  action?: VoxelAction;
  bubble?: string;
}

export type GameIsoSceneKind =
  | 'quizRoom'
  | 'ironRoom'
  | 'riceRoom'
  | 'versusStats'
  | 'billDrain'
  | 'riceSpoil'
  | 'questBoard'
  | 'midnightTwist'
  | 'bathroom16'
  | 'waterVersus16'
  | 'bedroomAc19'
  | 'acVersus19';

export interface GameIsoQuestItem {
  id: number;
  title: string;
  reward: string;
}

export interface GameIsoHudConfig {
  /** Tag episode di pojok kiri atas (default: 'RUMAH SIM • EP 13'). */
  episodeTag?: string;
  /** Label metrik kanan (default: 'DAYA' & 'kWh'). Episode 16 pakai 'AIR' & 'L'. */
  metricLabel?: string;
  metricUnit?: string;
  rupiahFrom: number;
  rupiahTo: number;
  kwhFrom: number;
  kwhTo: number;
  dayLabel: string;
  /** Banner / mode overlay khusus shot. */
  overlay?:
    | 'quizAsk'
    | 'quizCountdown'
    | 'quizReveal'
    | 'ironStat'
    | 'riceWarmStat'
    | 'versusChart'
    | 'monthlyBill'
    | 'questList'
    | 'midnightAlert'
    | 'none';
  /** Custom teks opsional agar semua episode Gaya B (ep13, ep16, ep19, ep22) bebas kustomisasi! */
  statTitle?: string;
  statFormula?: string;
  versusTitle?: string;
  versusLeft?: string;
  versusRight?: string;
  billTitle?: string;
  billAmount?: string;
  questTitle?: string;
  questItems?: GameIsoQuestItem[];
  alertTitle?: string;
  alertSub?: string;
  /** Untuk questList: berapa item (0..3) yang sudah dicentang selesai. */
  questDoneCount?: number;
  /** Badge melayang di kanvas, misal "-Rp 40.000!" atau "2× LIPAT!" */
  floatingTag?: {
    text: string;
    tone: 'good' | 'bad' | 'coin' | 'info';
  };
}

export interface GameIsoShot extends S2ShotBase {
  scene: GameIsoSceneKind;
  lighting: 'daylightIso' | 'midnightIso';
  camera: {
    zoomFrom: number;
    zoomTo: number;
    targetFrom: [number, number, number];
    targetTo: [number, number, number];
    /** Kunci kamera di ujung shot (dipakai di shot terakhir agar Seamless Loop presisi). */
    lockFramesAtEnd?: number;
  };
  /** State prop interaktif di dalam dapur isometrik. */
  props?: {
    ricePlugged?: boolean;
    riceWarmGlow?: boolean;
    riceSpoiledOpen?: boolean;
    ricePortionSmall?: boolean;
    ironActive?: boolean;
    showFridgeTupperware?: boolean;
    showInstantNoodle?: boolean;
    showCoinDrain?: boolean;
    versusProgress?: [number, number];
    /** Episode 16 (Kamar Mandi — Shower vs Gayung) props */
    showerRunning?: boolean;
    gayungScooping?: boolean;
    tapRunning?: boolean;
    ecoAerator?: boolean;
    showSoapBubbles?: boolean;
    showMeasureBucket?: boolean;
    /** Episode 19 (Kamar Tidur AC — Nyala-Mati vs Stabil 25°C) props */
    acCycling?: boolean;
    acStable25?: boolean;
    acFreeze16?: boolean;
    curtainClosed?: boolean;
    filterDirty?: boolean;
    filterClean?: boolean;
    showThickBlanket?: boolean;
  };
  hud: GameIsoHudConfig;
  actors?: VoxelActorConfig[];
}
