import type { S2EpisodeConfig } from '../s2.schema';
import { EP18_SEGMENTS, EP18_TOTAL_FRAMES } from './ep18.timeline';

const EP18_TIPS = [
  { id: 1, title: 'Peras spin ekstra + jarak 5 cm antar hanger' },
  { id: 2, title: 'Susun pola lengkungan + kipas & jendela' },
  { id: 3, title: 'Cuci antibakteri / rendam cuka dapur' },
];

/**
 * Season 2 — Episode 18 (Gaya C: "Acara Minggu Pagi" Retro TV 90-an, VO: Charlie eleven_v4, 121.33s = 3640f):
 * "Jemuran musim hujan biar bebas bau apek: kamar tertutup, atau dekat kipas angin?"
 */
export const EP18_JEMURAN_APEK: S2EpisodeConfig = {
  id: 'Ep18JemuranApek',
  title: 'Jemuran Musim Hujan Biar Nggak Bau Apek: Kamar Tertutup atau Dekat Kipas Angin?',
  style: 'retroTv',
  fps: 30,
  totalFrames: EP18_TOTAL_FRAMES,
  voSrc: 'assets/ep18-jemuran-apek/vo.mp3',
  bgmSrc: 'assets/ep18-jemuran-apek/bgm.mp3',
  quiz: {
    question: 'Jemuran musim hujan biar bebas apek?',
    optionA: 'Jemur di Kamar\nTertutup',
    optionB: 'Angin-Anginkan\nDekat Kipas',
    answer: 'B',
  },
  segments: EP18_SEGMENTS,
  shots: [
    // 1. TANYA (0..338) — Seamless Loop Anchor!
    {
      id: 'S01_TvQuiz',
      start: 'S01',
      scene: 'quizStudio18',
      studioTheme: 'purpleTeal',
      focus: 'both',
      hud: {
        channelTag: 'CH-09 • EP 18',
        segmentLabel: 'MINGGU PAGI',
        overlay: 'quizAsk',
      },
    },
    // 2. TEBAK 3-2-1 (338..540)
    {
      id: 'S02_Countdown',
      start: 'S02',
      scene: 'quizStudio18',
      studioTheme: 'purpleTeal',
      focus: 'both',
      hud: {
        channelTag: 'CH-09 • EP 18',
        segmentLabel: 'WAKTU TEBAK!',
        overlay: 'quizCountdown',
      },
    },
    // 3. BONGKAR JAWABAN: B (DEKAT KIPAS)! (540..824)
    {
      id: 'S03_Reveal',
      start: 'S03',
      beats: [{ seg: 'S03', match: 'dekat kipas angin' }],
      scene: 'quizStudio18',
      studioTheme: 'purpleTeal',
      focus: 'optionB',
      hud: {
        channelTag: 'CH-09 • EP 18',
        segmentLabel: 'JAWABAN: B!',
        overlay: 'quizReveal',
      },
    },
    // 4. KENAPA — BIANG KEROK BAKTERI MORAXELLA! (824..1109)
    {
      id: 'S04_Moraxella',
      start: 'S04',
      scene: 'humidityTrapTv18',
      studioTheme: 'blueInfo',
      hud: {
        channelTag: 'CH-09 • SAINS',
        segmentLabel: 'LIVE INFO',
        overlay: 'expertLowerThird',
        bannerBadge: '🎙 TANYA PAKAR RUMAH',
        lowerThirdTitle: 'BIANG KEROK: BAKTERI MORAXELLA',
        lowerThirdSub: 'Pemakan keringat yang doyan kain lembap!',
      },
    },
    // 5. KAMAR TERTUTUP = KELEMBAPAN >80% (1109..1368)
    {
      id: 'S05_Humidity80',
      start: 'S05',
      scene: 'humidityTrapTv18',
      studioTheme: 'blueInfo',
      hud: {
        channelTag: 'CH-09 • SAINS',
        segmentLabel: 'UDARA JENUH',
        overlay: 'expertLowerThird',
        bannerBadge: '🎙 TANYA PAKAR RUMAH',
        lowerThirdTitle: 'KAMAR TERTUTUP = LEMBAP >80%!',
        lowerThirdSub: 'Uap air terperangkap tanpa sirkulasi udara',
      },
    },
    // 6. >5 JAM LEMBAP = PESTA JUTAAN BAKTERI (1368..1669)
    {
      id: 'S06_FiveHourTrap',
      start: 'S06',
      scene: 'bacteriaTimerTv18',
      studioTheme: 'blueInfo',
      hud: {
        channelTag: 'CH-09 • LAB',
        segmentLabel: 'TIMER APEK!',
        overlay: 'expertLowerThird',
        bannerBadge: '🔬 CEK LAB KAIN BASAH',
        lowerThirdTitle: 'LEMBAP > 5 JAM = PESTA BAKTERI!',
        lowerThirdSub: 'Berkembang biak jutaan kali & lepas gas apek',
      },
    },
    // 7. SAINS KIPAS ANGIN = 3× LEBIH CEPAT! (1669..1948)
    {
      id: 'S07_FanPhysics',
      start: 'S07',
      scene: 'humidityTrapTv18',
      studioTheme: 'blueInfo',
      hud: {
        channelTag: 'CH-09 • SAINS',
        segmentLabel: 'EFEK KIPAS',
        overlay: 'expertLowerThird',
        bannerBadge: '💨 FISIKA PENGUAPAN',
        lowerThirdTitle: 'ANGIN KIPAS = 3× LEBIH CEPAT!',
        lowerThirdSub: 'Menyapu lapisan uap jenuh di permukaan kain',
      },
    },
    // 8. BAHAYA TAMBAHAN: JAMUR HITAM TEMBOK & PERNAPASAN (1948..2222)
    {
      id: 'S08_MoldAlert',
      start: 'S08',
      scene: 'moldAlertTv18',
      studioTheme: 'alertRed',
      hud: {
        channelTag: 'CH-09 • ALERT',
        segmentLabel: 'AWAS JAMUR!',
        overlay: 'wasteAlert',
        bannerBadge: '⚠ BREAKING INFO KESEHATAN',
        lowerThirdTitle: 'SPORA JAMUR HITAM & ALERGI!',
        lowerThirdSub: 'Kamar pengap bikin tembok berjamur & sesak',
      },
    },
    // 9. SOLUSI INTRO — 3 TRIK JEMUR ANTI APEK (2222..2357)
    {
      id: 'S09_TipsIntro',
      start: 'S09',
      scene: 'tipsLaundryTv18',
      studioTheme: 'blueInfo',
      focus: 'spinGap',
      hud: {
        channelTag: 'CH-09 • TIPS',
        segmentLabel: '3 TRIK JEMUR',
        overlay: 'tipsBoard',
        tipsTitle: '★ 3 TRIK JEMUR MUSIM HUJAN ANTI APEK',
        tipsList: EP18_TIPS,
        tipsDoneCount: 0,
      },
    },
    // 10. TRIK 1 — MODE SPIN + JARAK 5 CM (2357..2621)
    {
      id: 'S10_Tip1',
      start: 'S10',
      scene: 'tipsLaundryTv18',
      studioTheme: 'blueInfo',
      focus: 'spinGap',
      hud: {
        channelTag: 'CH-09 • TIPS',
        segmentLabel: 'TRIK 1/3',
        overlay: 'tipsBoard',
        tipsTitle: '★ 3 TRIK JEMUR MUSIM HUJAN ANTI APEK',
        tipsList: EP18_TIPS,
        tipsDoneCount: 1,
      },
    },
    // 11. TRIK 2 — POLA LENGKUNGAN + KIPAS + JENDELA (2621..2882)
    {
      id: 'S11_Tip2',
      start: 'S11',
      scene: 'tipsLaundryTv18',
      studioTheme: 'blueInfo',
      focus: 'archFan',
      hud: {
        channelTag: 'CH-09 • TIPS',
        segmentLabel: 'TRIK 2/3',
        overlay: 'tipsBoard',
        tipsTitle: '★ 3 TRIK JEMUR MUSIM HUJAN ANTI APEK',
        tipsList: EP18_TIPS,
        tipsDoneCount: 2,
      },
    },
    // 12. TRIK 3 — DETERGEN ANTIBAKTERI / CUKA DAPUR (2882..3157)
    {
      id: 'S12_Tip3',
      start: 'S12',
      scene: 'tipsLaundryTv18',
      studioTheme: 'blueInfo',
      focus: 'antibacWash',
      hud: {
        channelTag: 'CH-09 • TIPS',
        segmentLabel: 'TRIK 3/3 ★',
        overlay: 'tipsBoard',
        tipsTitle: '★ 3 TRIK JEMUR MUSIM HUJAN ANTI APEK',
        tipsList: EP18_TIPS,
        tipsDoneCount: 3,
      },
    },
    // 13. BLOOPERS TWIST — BAPAK KIPAS NO. 3 -> KAUS KAKI DI SOTO IBU! (3157..3464)
    {
      id: 'S13_BapakBlooper',
      start: 'S13',
      scene: 'bapakTwistTv18',
      studioTheme: 'blooperGold',
      hud: {
        channelTag: 'CH-09 • REC',
        segmentLabel: 'BLOOPERS!',
        overlay: 'blooperTag',
        bannerBadge: '🎬 BLOOPERS MINGGU PAGI',
        lowerThirdTitle: 'KIPAS NO. 3 → KAUS KAKI TERBANG!!',
        lowerThirdSub: 'Mendarat mulus di mangkuk soto Ibu!',
      },
    },
    // 14. SEAMLESS LOOP BACK TO S01! (3464..3640)
    {
      id: 'S14_LoopBack',
      start: 'S14',
      scene: 'quizStudio18',
      studioTheme: 'purpleTeal',
      focus: 'both',
      lockFramesAtEnd: 26,
      hud: {
        channelTag: 'CH-09 • EP 18',
        segmentLabel: 'MINGGU PAGI',
        overlay: 'quizAsk',
      },
    },
  ],
  keywords: [
    { seg: 'S01', match: 'kamar tertutup', text: 'KAMAR TERTUTUP?', tone: 'bad' },
    { seg: 'S01', match: 'dekat kipas angin', text: 'ATAU DEKAT KIPAS?', tone: 'good' },
    { seg: 'S02', match: 'Tulis A atau B', text: 'KOMEN A / B!', tone: 'coin' },
    { seg: 'S03', match: 'dekat kipas angin', text: 'B: DEKAT KIPAS!', tone: 'good' },
    { seg: 'S03', match: 'bau apek menyengat', text: 'MAKIN APEK!', tone: 'bad' },
    { seg: 'S04', match: 'Moraxella', text: 'BAKTERI MORAXELLA!', tone: 'bad' },
    { seg: 'S05', match: 'delapan puluh persen', text: 'LEMBAP >80%!', tone: 'bad' },
    { seg: 'S06', match: 'lima jam', text: '> 5 JAM = APEK!', tone: 'bad' },
    { seg: 'S07', match: 'tiga kali lebih cepat', text: '3× LEBIH CEPAT!', tone: 'good' },
    { seg: 'S08', match: 'jamur hitam', text: 'JAMUR TEMBOK!', tone: 'bad' },
    { seg: 'S09', match: 'tiga trik jemur', text: '3 TRIK ANTI APEK', tone: 'coin' },
    { seg: 'S10', match: 'lima senti', text: '1. SPIN + JARAK 5 CM', tone: 'good' },
    { seg: 'S11', match: 'membentuk lengkungan', text: '2. POLA LENGKUNGAN', tone: 'good' },
    { seg: 'S12', match: 'cuka dapur', text: '3. ANTIBAKTERI / CUKA', tone: 'good' },
    { seg: 'S13', match: 'mangkuk soto', text: 'PLUNG KE SOTO!!', tone: 'coin' },
  ],
  sfxCues: [
    { id: 's18_s01_bumper', src: 'assets/ep18-jemuran-apek/sfx/tv_bumper_chord.mp3', startFrame: 4, volume: 0.36 },
    { id: 's18_s01_rain', src: 'assets/ep18-jemuran-apek/sfx/rain_patter.mp3', startFrame: 36, volume: 0.32 },
    { id: 's18_s02_b3', src: 'assets/ep18-jemuran-apek/sfx/count_beep.mp3', startFrame: 344, volume: 0.34 },
    { id: 's18_s02_b2', src: 'assets/ep18-jemuran-apek/sfx/count_beep.mp3', startFrame: 378, volume: 0.34 },
    { id: 's18_s02_b1', src: 'assets/ep18-jemuran-apek/sfx/count_beep.mp3', startFrame: 412, volume: 0.36 },
    { id: 's18_s02_go', src: 'assets/ep18-jemuran-apek/sfx/count_buzzer.mp3', startFrame: 448, volume: 0.38 },
    { id: 's18_s03_ch', src: 'assets/ep18-jemuran-apek/sfx/channel_static.mp3', startFrame: 536, volume: 0.28 },
    { id: 's18_s03_win', src: 'assets/ep18-jemuran-apek/sfx/quiz_applause.mp3', startFrame: 560, volume: 0.42 },
    { id: 's18_s04_ch', src: 'assets/ep18-jemuran-apek/sfx/channel_static.mp3', startFrame: 820, volume: 0.28 },
    { id: 's18_s04_stink', src: 'assets/ep18-jemuran-apek/sfx/stink_wobble.mp3', startFrame: 920, volume: 0.36 },
    { id: 's18_s05_bubble', src: 'assets/ep18-jemuran-apek/sfx/microbe_bubble.mp3', startFrame: 1215, volume: 0.34 },
    { id: 's18_s06_ch', src: 'assets/ep18-jemuran-apek/sfx/channel_static.mp3', startFrame: 1364, volume: 0.28 },
    { id: 's18_s06_bubble', src: 'assets/ep18-jemuran-apek/sfx/microbe_bubble.mp3', startFrame: 1510, volume: 0.38 },
    { id: 's18_s07_ch', src: 'assets/ep18-jemuran-apek/sfx/channel_static.mp3', startFrame: 1665, volume: 0.28 },
    { id: 's18_s07_fan', src: 'assets/ep18-jemuran-apek/sfx/fan_whoosh.mp3', startFrame: 1715, volume: 0.42 },
    { id: 's18_s08_ch', src: 'assets/ep18-jemuran-apek/sfx/channel_static.mp3', startFrame: 1944, volume: 0.28 },
    { id: 's18_s08_alert', src: 'assets/ep18-jemuran-apek/sfx/mold_alert.mp3', startFrame: 1975, volume: 0.38 },
    { id: 's18_s09_ch', src: 'assets/ep18-jemuran-apek/sfx/channel_static.mp3', startFrame: 2218, volume: 0.28 },
    { id: 's18_s09_bumper', src: 'assets/ep18-jemuran-apek/sfx/tv_bumper_chord.mp3', startFrame: 2236, volume: 0.34 },
    { id: 's18_s10_spin', src: 'assets/ep18-jemuran-apek/sfx/spin_whir.mp3', startFrame: 2425, volume: 0.38 },
    { id: 's18_s11_fan', src: 'assets/ep18-jemuran-apek/sfx/fan_whoosh.mp3', startFrame: 2740, volume: 0.38 },
    { id: 's18_s12_ding', src: 'assets/ep18-jemuran-apek/sfx/infomercial_ding.mp3', startFrame: 2985, volume: 0.38 },
    { id: 's18_s13_ch', src: 'assets/ep18-jemuran-apek/sfx/channel_static.mp3', startFrame: 3153, volume: 0.28 },
    { id: 's18_s13_splash', src: 'assets/ep18-jemuran-apek/sfx/soup_splash.mp3', startFrame: 3348, volume: 0.44 },
    { id: 's18_s14_ch', src: 'assets/ep18-jemuran-apek/sfx/channel_static.mp3', startFrame: 3460, volume: 0.28 },
  ],
};
