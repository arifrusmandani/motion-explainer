import type { S2ShotBase } from '../../s2.schema';

export type RetroTvSceneKind =
  | 'quizStudio'
  | 'carbVsInjection'
  | 'ecuEngineDiag'
  | 'wasteMeterTv'
  | 'tipsChecklistTv'
  | 'bapakTwistTv'
  // Episode 18: Jemuran Musim Hujan Anti Apek
  | 'quizStudio18'
  | 'humidityTrapTv18'
  | 'bacteriaTimerTv18'
  | 'moldAlertTv18'
  | 'tipsLaundryTv18'
  | 'bapakTwistTv18';

export interface RetroTvHudConfig {
  channelTag: string;
  segmentLabel: string;
  overlay?:
    | 'quizAsk'
    | 'quizCountdown'
    | 'quizReveal'
    | 'expertLowerThird'
    | 'wasteAlert'
    | 'tipsBoard'
    | 'blooperTag'
    | 'none';
  /** Untuk tipsBoard: berapa tips (0..3) yang sudah menyala. */
  tipsDoneCount?: number;
  /** Opsional: kustom judul & daftar 3 tips (default Ep15 Motor Injeksi). */
  tipsTitle?: string;
  tipsList?: { id: number; title: string }[];
  /** Opsional: badge atas banner lower-third / alert / blooper. */
  bannerBadge?: string;
  /** Lower-third headline untuk segmen TANYA PAKAR / INFO. */
  lowerThirdTitle?: string;
  lowerThirdSub?: string;
}

export interface RetroTvShot extends S2ShotBase {
  scene: RetroTvSceneKind;
  /** Variasi warna panggung TV 90-an. */
  studioTheme: 'purpleTeal' | 'blueInfo' | 'alertRed' | 'blooperGold';
  focus?:
    | 'both'
    | 'optionA'
    | 'optionB'
    | 'indicatorCheck'
    | 'idleOneMin'
    | 'slowFirstKm'
    | 'spinGap'
    | 'archFan'
    | 'antibacWash';
  lockFramesAtEnd?: number;
  hud: RetroTvHudConfig;
}
