import type { S2EpisodeConfig } from '../s2.schema';
import { EP15_SEGMENTS, EP15_TOTAL_FRAMES } from './ep15.timeline';

/**
 * Season 2 — Episode 15 (Gaya C: "Acara Minggu Pagi" Retro TV 90-an, VO: Charlie eleven_v4, 93.93s = 2818f):
 * "Panasin motor injeksi tiap pagi: 10 menit, atau 1–2 menit?"
 */
export const EP15_PANASIN_MOTOR: S2EpisodeConfig = {
  id: 'Ep15PanasinMotor',
  title: 'Panasin Motor Injeksi Tiap Pagi: 10 Menit Penuh atau Cukup 1 Sampai 2 Menit?',
  style: 'retroTv',
  fps: 30,
  totalFrames: EP15_TOTAL_FRAMES,
  voSrc: 'assets/ep15-panasin-motor/vo.mp3',
  bgmSrc: 'assets/ep15-panasin-motor/bgm.mp3',
  quiz: {
    question: 'Panasin motor injeksi tiap pagi?',
    optionA: '10 Menit\nPenuh',
    optionB: 'Cukup 1–2\nMenit Saja',
    answer: 'B',
  },
  segments: EP15_SEGMENTS,
  shots: [
    // 1. TANYA (0..249) — Seamless Loop Anchor!
    {
      id: 'S01_TvQuiz',
      start: 'S01',
      scene: 'quizStudio',
      studioTheme: 'purpleTeal',
      focus: 'both',
      hud: {
        channelTag: 'CH-09 • EP 15',
        segmentLabel: 'MINGGU PAGI',
        overlay: 'quizAsk',
      },
    },
    // 2. TEBAK 3-2-1 (249..428)
    {
      id: 'S02_Countdown',
      start: 'S02',
      scene: 'quizStudio',
      studioTheme: 'purpleTeal',
      focus: 'both',
      hud: {
        channelTag: 'CH-09 • EP 15',
        segmentLabel: 'WAKTU TEBAK!',
        overlay: 'quizCountdown',
      },
    },
    // 3. BONGKAR JAWABAN: B (1–2 MENIT)! (428..694)
    {
      id: 'S03_Reveal',
      start: 'S03',
      beats: [{ seg: 'S03', match: 'satu sampai dua menit' }],
      scene: 'quizStudio',
      studioTheme: 'purpleTeal',
      focus: 'optionB',
      hud: {
        channelTag: 'CH-09 • EP 15',
        segmentLabel: 'JAWABAN: B!',
        overlay: 'quizReveal',
      },
    },
    // 4. KENAPA — KARBURATOR ERA 90-AN (694..930)
    {
      id: 'S04_CarbVsEfi',
      start: 'S04',
      scene: 'carbVsInjection',
      studioTheme: 'blueInfo',
      hud: {
        channelTag: 'CH-09 • PAKAR',
        segmentLabel: 'LIVE INFO',
        overlay: 'expertLowerThird',
        lowerThirdTitle: 'KARBURATOR 90-AN vs INJEKSI',
        lowerThirdSub: 'Teknologi mesin sudah berubah total!',
      },
    },
    // 5. OTAK KOMPUTER ECU (930..1180)
    {
      id: 'S05_EcuBrain',
      start: 'S05',
      scene: 'carbVsInjection',
      studioTheme: 'blueInfo',
      hud: {
        channelTag: 'CH-09 • PAKAR',
        segmentLabel: 'TEKNOLOGI ECU',
        overlay: 'expertLowerThird',
        lowerThirdTitle: 'SENSOR ECU SUPER PRESISI',
        lowerThirdSub: 'Semprotan bensin stabil sejak detik 1!',
      },
    },
    // 6. POMPA OLI 30 DETIK MERATA! (1180..1353)
    {
      id: 'S06_Oil30Sec',
      start: 'S06',
      scene: 'ecuEngineDiag',
      studioTheme: 'blueInfo',
      hud: {
        channelTag: 'CH-09 • MESIN',
        segmentLabel: 'DIAGRAM OLI',
        overlay: 'expertLowerThird',
        lowerThirdTitle: '30 DETIK OLI SUDAH MERATA!',
        lowerThirdSub: 'Pelumasan mesin modern bekerja super cepat',
      },
    },
    // 7. DAMPAK 1: BOROS BBM 0 METER (1353..1548)
    {
      id: 'S07_FuelWaste',
      start: 'S07',
      scene: 'wasteMeterTv',
      studioTheme: 'alertRed',
      hud: {
        channelTag: 'CH-09 • ALERT',
        segmentLabel: 'BOROS BBM!',
        overlay: 'wasteAlert',
        lowerThirdTitle: '10 MENIT DIAM = BENSIN PERCUMA!',
        lowerThirdSub: 'Terbakar terus tanpa jalan 1 meter pun',
      },
    },
    // 8. DAMPAK 2: KERAK KARBON BUSI & GARASI PENGAP (1548..1784)
    {
      id: 'S08_CarbonSoot',
      start: 'S08',
      scene: 'wasteMeterTv',
      studioTheme: 'alertRed',
      hud: {
        channelTag: 'CH-09 • ALERT',
        segmentLabel: 'KERAK BUSI!',
        overlay: 'wasteAlert',
        lowerThirdTitle: 'KERAK KARBON & ASAP GARASI!',
        lowerThirdSub: 'Stasioner terlalu lama bikin busi cepat kotor',
      },
    },
    // 9. SOLUSI INTRO — 3 ATURAN EMAS (1784..1940)
    {
      id: 'S09_TipsIntro',
      start: 'S09',
      scene: 'tipsChecklistTv',
      studioTheme: 'blueInfo',
      focus: 'indicatorCheck',
      hud: {
        channelTag: 'CH-09 • TIPS',
        segmentLabel: 'ATURAN EMAS',
        overlay: 'tipsBoard',
        tipsDoneCount: 0,
      },
    },
    // 10. TRIK 1 — TUNGGU LAMPU INJEKSI MATI (1940..2118)
    {
      id: 'S10_Tip1',
      start: 'S10',
      scene: 'tipsChecklistTv',
      studioTheme: 'blueInfo',
      focus: 'indicatorCheck',
      hud: {
        channelTag: 'CH-09 • TIPS',
        segmentLabel: 'ATURAN 1/3',
        overlay: 'tipsBoard',
        tipsDoneCount: 1,
      },
    },
    // 11. TRIK 2 — DIAMKAN 1 MENIT, NO GEBER! (2118..2258)
    {
      id: 'S11_Tip2',
      start: 'S11',
      scene: 'tipsChecklistTv',
      studioTheme: 'blueInfo',
      focus: 'idleOneMin',
      hud: {
        channelTag: 'CH-09 • TIPS',
        segmentLabel: 'ATURAN 2/3',
        overlay: 'tipsBoard',
        tipsDoneCount: 2,
      },
    },
    // 12. TRIK 3 — JALAN PELAN 1 KM PERTAMA! (2258..2435)
    {
      id: 'S12_Tip3',
      start: 'S12',
      scene: 'tipsChecklistTv',
      studioTheme: 'blueInfo',
      focus: 'slowFirstKm',
      hud: {
        channelTag: 'CH-09 • TIPS',
        segmentLabel: 'ATURAN 3/3 ★',
        overlay: 'tipsBoard',
        tipsDoneCount: 3,
      },
    },
    // 13. BLOOPERS TWIST — BAPAK NGOPI 15 MENIT + TETANGGA BATUK! (2435..2696)
    {
      id: 'S13_BapakBlooper',
      start: 'S13',
      scene: 'bapakTwistTv',
      studioTheme: 'blooperGold',
      hud: {
        channelTag: 'CH-09 • REC',
        segmentLabel: 'BLOOPERS!',
        overlay: 'blooperTag',
        lowerThirdTitle: 'PANASIN 15 MENIT SAMBIL NGOPI?!',
        lowerThirdSub: 'Tetangga sebelah auto batuk kena asap garasi!',
      },
    },
    // 14. SEAMLESS LOOP BACK TO S01! (2696..2818)
    {
      id: 'S14_LoopBack',
      start: 'S14',
      scene: 'quizStudio',
      studioTheme: 'purpleTeal',
      focus: 'both',
      lockFramesAtEnd: 26,
      hud: {
        channelTag: 'CH-09 • EP 15',
        segmentLabel: 'MINGGU PAGI',
        overlay: 'quizAsk',
      },
    },
  ],
  keywords: [
    { seg: 'S01', match: 'sepuluh menit', text: '10 MENIT?', tone: 'bad' },
    { seg: 'S01', match: 'satu sampai dua menit', text: 'ATAU 1–2 MENIT?', tone: 'good' },
    { seg: 'S02', match: 'tulis A atau B', text: 'KOMEN A / B!', tone: 'coin' },
    { seg: 'S03', match: 'satu sampai dua menit', text: 'B: 1–2 MENIT!', tone: 'good' },
    { seg: 'S03', match: 'bikin rugi', text: 'MALAH RUGI!', tone: 'bad' },
    { seg: 'S04', match: 'karburator', text: 'ERA 90-AN', tone: 'info' },
    { seg: 'S05', match: 'bernama ECU', text: 'OTAK ECU!', tone: 'info' },
    { seg: 'S06', match: 'tiga puluh detik', text: '30 DETIK MERATA!', tone: 'good' },
    { seg: 'S07', match: 'terbakar percuma', text: 'BBM TERBUANG!', tone: 'bad' },
    { seg: 'S08', match: 'kerak karbon', text: 'KERAK DI BUSI!', tone: 'bad' },
    { seg: 'S09', match: 'tiga aturan emas', text: '3 ATURAN EMAS', tone: 'coin' },
    { seg: 'S10', match: 'lampu indikator', text: '1. CEK LAMPU EFI', tone: 'good' },
    { seg: 'S11', match: 'tanpa digeber', text: '2. NO GEBER!', tone: 'good' },
    { seg: 'S12', match: 'satu kilometer', text: '3. PELAN 1 KM', tone: 'good' },
    { seg: 'S13', match: 'auto batuk', text: 'UHUK-UHUK!!', tone: 'coin' },
  ],
  sfxCues: [
    { id: 's15_s01_bumper', src: 'assets/ep15-panasin-motor/sfx/tv_bumper_chord.mp3', startFrame: 4, volume: 0.36 },
    { id: 's15_s02_b3', src: 'assets/ep15-panasin-motor/sfx/count_beep.mp3', startFrame: 274, volume: 0.34 },
    { id: 's15_s02_b2', src: 'assets/ep15-panasin-motor/sfx/count_beep.mp3', startFrame: 308, volume: 0.34 },
    { id: 's15_s02_b1', src: 'assets/ep15-panasin-motor/sfx/count_beep.mp3', startFrame: 342, volume: 0.36 },
    { id: 's15_s02_go', src: 'assets/ep15-panasin-motor/sfx/count_buzzer.mp3', startFrame: 376, volume: 0.38 },
    { id: 's15_s03_ch', src: 'assets/ep15-panasin-motor/sfx/channel_static.mp3', startFrame: 424, volume: 0.3 },
    { id: 's15_s03_win', src: 'assets/ep15-panasin-motor/sfx/quiz_applause.mp3', startFrame: 444, volume: 0.42 },
    { id: 's15_s04_ch', src: 'assets/ep15-panasin-motor/sfx/channel_static.mp3', startFrame: 690, volume: 0.28 },
    { id: 's15_s04_rev', src: 'assets/ep15-panasin-motor/sfx/motor_idle_rev.mp3', startFrame: 725, volume: 0.34 },
    { id: 's15_s05_ecu', src: 'assets/ep15-panasin-motor/sfx/ecu_scan_beep.mp3', startFrame: 965, volume: 0.38 },
    { id: 's15_s06_ch', src: 'assets/ep15-panasin-motor/sfx/channel_static.mp3', startFrame: 1176, volume: 0.28 },
    { id: 's15_s06_ding', src: 'assets/ep15-panasin-motor/sfx/infomercial_ding.mp3', startFrame: 1210, volume: 0.36 },
    { id: 's15_s07_ch', src: 'assets/ep15-panasin-motor/sfx/channel_static.mp3', startFrame: 1349, volume: 0.28 },
    { id: 's15_s07_glug', src: 'assets/ep15-panasin-motor/sfx/fuel_glug.mp3', startFrame: 1385, volume: 0.4 },
    { id: 's15_s08_cough', src: 'assets/ep15-panasin-motor/sfx/exhaust_cough.mp3', startFrame: 1590, volume: 0.38 },
    { id: 's15_s09_ch', src: 'assets/ep15-panasin-motor/sfx/channel_static.mp3', startFrame: 1780, volume: 0.28 },
    { id: 's15_s09_bumper', src: 'assets/ep15-panasin-motor/sfx/tv_bumper_chord.mp3', startFrame: 1796, volume: 0.34 },
    { id: 's15_s10_start', src: 'assets/ep15-panasin-motor/sfx/motor_starter.mp3', startFrame: 1978, volume: 0.38 },
    { id: 's15_s11_ding', src: 'assets/ep15-panasin-motor/sfx/infomercial_ding.mp3', startFrame: 2145, volume: 0.36 },
    { id: 's15_s12_rev', src: 'assets/ep15-panasin-motor/sfx/motor_idle_rev.mp3', startFrame: 2295, volume: 0.34 },
    { id: 's15_s13_ch', src: 'assets/ep15-panasin-motor/sfx/channel_static.mp3', startFrame: 2431, volume: 0.28 },
    { id: 's15_s13_cough', src: 'assets/ep15-panasin-motor/sfx/exhaust_cough.mp3', startFrame: 2510, volume: 0.38 },
    { id: 's15_s13_honk', src: 'assets/ep15-panasin-motor/sfx/comic_horn.mp3', startFrame: 2585, volume: 0.4 },
    { id: 's15_s14_ch', src: 'assets/ep15-panasin-motor/sfx/channel_static.mp3', startFrame: 2692, volume: 0.28 },
  ],
};
