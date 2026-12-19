import type { S2EpisodeConfig } from '../s2.schema';
import type { PapercraftRecipeStep } from '../styles/papercraft/papercraft.types';
import { EP17_SEGMENTS, EP17_TOTAL_FRAMES } from './ep17.timeline';

const BOARD_TRICKS: PapercraftRecipeStep[] = [
  { id: 1, title: 'Pisahkan talenan daging vs sayur' },
  { id: 2, title: 'Gosok garam + jeruk nipis → jemur' },
  { id: 3, title: 'Plastik bergores dalam? Ganti baru!' },
];

/**
 * Season 2 — Episode 17 (Gaya A: "Buku Pop-Up Kertas" Papercraft Stop-Motion, VO: Alice eleven_v4, 105.10s = 3153f):
 * "Talenan Mana Lebih Banyak Kuman: Kayu, atau Plastik Penuh Goresan?"
 */
export const EP17_TALENAN_KAYU: S2EpisodeConfig = {
  id: 'Ep17TalenanKayu',
  title: 'Talenan Mana Lebih Banyak Kuman: Talenan Kayu atau Talenan Plastik Penuh Goresan?',
  style: 'papercraft',
  fps: 30,
  totalFrames: EP17_TOTAL_FRAMES,
  voSrc: 'assets/ep17-talenan-kayu/vo.mp3',
  bgmSrc: 'assets/ep17-talenan-kayu/bgm.mp3',
  quiz: {
    question: 'Talenan mana lebih banyak kuman?',
    optionA: 'Talenan Kayu\nAlami',
    optionB: 'Talenan Plastik\nPenuh Goresan',
    answer: 'B',
  },
  segments: EP17_SEGMENTS,
  shots: [
    // 1. TANYA (0..252) — Seamless Loop Anchor!
    {
      id: 'S01_QuizBoard',
      start: 'S01',
      scene: 'quizBoard17',
      deskMood: 'warmDay',
      focus: 'both',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 01',
        chapterLabel: 'TEBAK!',
        overlay: 'quizAsk',
      },
    },
    // 2. TEBAK 3-2-1 (252..418)
    {
      id: 'S02_Countdown',
      start: 'S02',
      scene: 'quizBoard17',
      deskMood: 'warmDay',
      focus: 'both',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 02',
        chapterLabel: 'WAKTU TEBAK',
        overlay: 'quizCountdown',
      },
    },
    // 3. BONGKAR JAWABAN: B — PLASTIK PENUH GORESAN! (418..745)
    {
      id: 'S03_Reveal',
      start: 'S03',
      beats: [{ seg: 'S03', match: 'plastik penuh goresan' }],
      scene: 'quizBoard17',
      deskMood: 'warmDay',
      focus: 'plasticBoard',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 03',
        chapterLabel: 'JAWABAN: B!',
        overlay: 'quizReveal',
      },
    },
    // 4. KENAPA — PARIT GORESAN PLASTIK SUSAH DIJANGKAU SPONS (745..1008)
    {
      id: 'S04_MicroscopeScratch',
      start: 'S04',
      scene: 'microscopeScratch17',
      deskMood: 'warmDay',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 04',
        chapterLabel: 'ZOOM GORESAN',
        overlay: 'dangerBadge',
        bannerTitle: '⚠ PARIT PISAU DI TALENAN PLASTIK!',
        tapeNote: { text: '🧽 Spons Sabun Tak Sampai ke Dasar Celah!', tone: 'bad' },
      },
    },
    // 5. KUMAN TETAP HIDUP DI CELAH PLASTIK (1008..1214)
    {
      id: 'S05_GermsSurvive',
      start: 'S05',
      scene: 'microscopeScratch17',
      deskMood: 'nightTable',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 05',
        chapterLabel: 'SARANG KUMAN',
        overlay: 'bacteriaCounter',
        counterTitle: 'KUMAN SEMBUNYI DI CELAH PLASTIK',
        counterUnit: 'koloni!',
        bacteriaFrom: 500,
        bacteriaTo: 95000,
        tapeNote: { text: '🦠 Tetap Hidup Meski Sudah Dibilas Sabun!', tone: 'bad' },
      },
    },
    // 6. SERAT KAYU KERAS MENYEDOT & MEMATIKAN BAKTERI (1214..1480)
    {
      id: 'S06_WoodCapillary',
      start: 'S06',
      scene: 'woodAntibac17',
      deskMood: 'warmDay',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 06',
        chapterLabel: 'SAINS KAYU',
        overlay: 'fridgeFact',
        bannerTitle: 'SERAT KAYU = JEBAKAN KERING! ✓',
        tapeNote: { text: '🪵 Cairan Terserap → Bakteri Mengering & Mati!', tone: 'good' },
      },
    },
    // 7. SENYAWA TANIN ALAMI KAYU (1480..1682)
    {
      id: 'S07_WoodTanin',
      start: 'S07',
      scene: 'woodAntibac17',
      deskMood: 'warmDay',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 07',
        chapterLabel: 'TANIN ALAMI',
        overlay: 'fridgeFact',
        bannerTitle: 'SENYAWA TANIN HAMBAT MIKROBA ✓',
        tapeNote: { text: '🌿 Perlindungan Alami di Permukaan Kayu!', tone: 'good' },
      },
    },
    // 8. BAHAYA KONTAMINASI SILANG (AYAM MENTAH -> BUAH!) (1682..1920)
    {
      id: 'S08_CrossContam',
      start: 'S08',
      scene: 'crossContam17',
      deskMood: 'warmDay',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 08',
        chapterLabel: 'BAHAYA SILANG',
        overlay: 'dangerBadge',
        bannerTitle: '⚠ AWAS KONTAMINASI SILANG!',
        tapeNote: { text: '🍗 Ayam Mentah → 🍉 Buah di Talenan Sama!', tone: 'bad' },
      },
    },
    // 9. SOLUSI INTRO — 3 TRIK TALENAN HIGIENIS (1920..2098)
    {
      id: 'S09_TricksIntro',
      start: 'S09',
      scene: 'tricksBoard17',
      deskMood: 'warmDay',
      focus: 'separateBoards',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 09',
        chapterLabel: 'SOLUSI DAPUR',
        overlay: 'recipeList',
        recipeTitle: '🔪 3 TRIK TALENAN BEBAS KUMAN',
        recipeSteps: BOARD_TRICKS,
        recipeDoneCount: 0,
      },
    },
    // 10. TRIK 1 — PISAHKAN 2 TALENAN (2098..2318)
    {
      id: 'S10_Trick1',
      start: 'S10',
      scene: 'tricksBoard17',
      deskMood: 'warmDay',
      focus: 'separateBoards',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 10',
        chapterLabel: 'TRIK 1/3',
        overlay: 'recipeList',
        recipeTitle: '🔪 3 TRIK TALENAN BEBAS KUMAN',
        recipeSteps: BOARD_TRICKS,
        recipeDoneCount: 1,
      },
    },
    // 11. TRIK 2 — GARAM KASAR + JERUK NIPIS -> JEMUR BERDIRI (2318..2543)
    {
      id: 'S11_Trick2',
      start: 'S11',
      scene: 'tricksBoard17',
      deskMood: 'warmDay',
      focus: 'lemonSaltScrub',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 11',
        chapterLabel: 'TRIK 2/3',
        overlay: 'recipeList',
        recipeTitle: '🔪 3 TRIK TALENAN BEBAS KUMAN',
        recipeSteps: BOARD_TRICKS,
        recipeDoneCount: 2,
      },
    },
    // 12. TRIK 3 — GANTI PLASTIK BERGORES DALAM (2543..2749)
    {
      id: 'S12_Trick3',
      start: 'S12',
      scene: 'tricksBoard17',
      deskMood: 'warmDay',
      focus: 'replaceScratched',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 12',
        chapterLabel: 'TRIK 3/3 ✓',
        overlay: 'recipeList',
        recipeTitle: '🔪 3 TRIK TALENAN BEBAS KUMAN',
        recipeSteps: BOARD_TRICKS,
        recipeDoneCount: 3,
      },
    },
    // 13. COMIC TWIST — BAPAK POTONG SEMANGKA DI TALENAN CABAI RAWIT! (2749..3022)
    {
      id: 'S13_BapakTwist',
      start: 'S13',
      scene: 'bapakTwist17',
      deskMood: 'warmDay',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 13',
        chapterLabel: 'AWAS PEDES!',
        overlay: 'twistBanner',
        bannerTitle: '🔥 SEMANGKA RASA CABAI RAWIT!!',
        tapeNote: { text: '🍉 + 🌶️ = BAPAK LANGSUNG KELUAR API!!', tone: 'coin' },
      },
    },
    // 14. SEAMLESS LOOP BACK TO HAL 01! (3022..3153)
    {
      id: 'S14_LoopBack',
      start: 'S14',
      scene: 'quizBoard17',
      deskMood: 'warmDay',
      focus: 'both',
      lockFramesAtEnd: 26,
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 17',
        pageNumber: 'HAL 01',
        chapterLabel: 'TEBAK!',
        overlay: 'quizAsk',
      },
    },
  ],
  keywords: [
    { seg: 'S01', match: 'talenan kayu', text: 'KAYU ALAMI?', tone: 'info' },
    { seg: 'S01', match: 'plastik yang penuh', text: 'ATAU PLASTIK?', tone: 'coin' },
    { seg: 'S02', match: 'pilih A atau B', text: 'KOMEN A / B!', tone: 'coin' },
    { seg: 'S03', match: 'plastik penuh goresan', text: 'B: PLASTIK!', tone: 'bad' },
    { seg: 'S03', match: 'sarang bakteri', text: 'SARANG KUMAN!', tone: 'bad' },
    { seg: 'S04', match: 'parit sempit', text: 'PARIT PISAU!', tone: 'bad' },
    { seg: 'S05', match: 'tetap hidup', text: 'TETAP HIDUP!', tone: 'bad' },
    { seg: 'S06', match: 'mati alami', text: 'MATI ALAMI ✓', tone: 'good' },
    { seg: 'S07', match: 'senyawa tanin', text: 'TANIN ALAMI ✓', tone: 'good' },
    { seg: 'S08', match: 'kontaminasi silang', text: 'KONTAMINASI!', tone: 'bad' },
    { seg: 'S09', match: 'tiga trik', text: '3 TRIK DAPUR', tone: 'good' },
    { seg: 'S10', match: 'dua talenan', text: '1. PISAHKAN 2', tone: 'good' },
    { seg: 'S11', match: 'jeruk nipis', text: '2. GARAM + NIPIS', tone: 'good' },
    { seg: 'S12', match: 'segera ganti baru', text: '3. GANTI BARU!', tone: 'good' },
    { seg: 'S13', match: 'keluar api', text: 'PEDES BANGET!!', tone: 'coin' },
  ],
  sfxCues: [
    { id: 's17_s01_pop', src: 'assets/ep17-talenan-kayu/sfx/paper_pop.mp3', startFrame: 4, volume: 0.38 },
    { id: 's17_s01_chop', src: 'assets/ep17-talenan-kayu/sfx/knife_chop.mp3', startFrame: 65, volume: 0.34 },
    { id: 's17_s02_t3', src: 'assets/ep17-talenan-kayu/sfx/count_tick.mp3', startFrame: 278, volume: 0.36 },
    { id: 's17_s02_t2', src: 'assets/ep17-talenan-kayu/sfx/count_tick.mp3', startFrame: 312, volume: 0.36 },
    { id: 's17_s02_t1', src: 'assets/ep17-talenan-kayu/sfx/count_tick.mp3', startFrame: 346, volume: 0.38 },
    { id: 's17_s02_go', src: 'assets/ep17-talenan-kayu/sfx/count_go.mp3', startFrame: 380, volume: 0.4 },
    { id: 's17_s03_flip', src: 'assets/ep17-talenan-kayu/sfx/page_flip.mp3', startFrame: 413, volume: 0.34 },
    { id: 's17_s03_stamp', src: 'assets/ep17-talenan-kayu/sfx/stamp_thud.mp3', startFrame: 438, volume: 0.44 },
    { id: 's17_s03_chime', src: 'assets/ep17-talenan-kayu/sfx/correct_chime.mp3', startFrame: 444, volume: 0.38 },
    { id: 's17_s04_flip', src: 'assets/ep17-talenan-kayu/sfx/page_flip.mp3', startFrame: 740, volume: 0.34 },
    { id: 's17_s04_scrp', src: 'assets/ep17-talenan-kayu/sfx/knife_scrape.mp3', startFrame: 810, volume: 0.36 },
    { id: 's17_s05_pop', src: 'assets/ep17-talenan-kayu/sfx/microbe_pop.mp3', startFrame: 1045, volume: 0.4 },
    { id: 's17_s06_flip', src: 'assets/ep17-talenan-kayu/sfx/page_flip.mp3', startFrame: 1209, volume: 0.34 },
    { id: 's17_s06_wood', src: 'assets/ep17-talenan-kayu/sfx/wood_knock.mp3', startFrame: 1255, volume: 0.38 },
    { id: 's17_s07_sprk', src: 'assets/ep17-talenan-kayu/sfx/glock_sparkle.mp3', startFrame: 1525, volume: 0.36 },
    { id: 's17_s08_flip', src: 'assets/ep17-talenan-kayu/sfx/page_flip.mp3', startFrame: 1677, volume: 0.34 },
    { id: 's17_s08_pop', src: 'assets/ep17-talenan-kayu/sfx/microbe_pop.mp3', startFrame: 1735, volume: 0.38 },
    { id: 's17_s09_flip', src: 'assets/ep17-talenan-kayu/sfx/page_flip.mp3', startFrame: 1915, volume: 0.34 },
    { id: 's17_s09_sprk', src: 'assets/ep17-talenan-kayu/sfx/glock_sparkle.mp3', startFrame: 1945, volume: 0.36 },
    { id: 's17_s10_chop', src: 'assets/ep17-talenan-kayu/sfx/knife_chop.mp3', startFrame: 2145, volume: 0.36 },
    { id: 's17_s11_scrb', src: 'assets/ep17-talenan-kayu/sfx/sponge_scrub.mp3', startFrame: 2365, volume: 0.38 },
    { id: 's17_s12_pop', src: 'assets/ep17-talenan-kayu/sfx/paper_pop.mp3', startFrame: 2595, volume: 0.38 },
    { id: 's17_s13_fire', src: 'assets/ep17-talenan-kayu/sfx/chili_fire.mp3', startFrame: 2915, volume: 0.42 },
    { id: 's17_s14_flip', src: 'assets/ep17-talenan-kayu/sfx/page_flip.mp3', startFrame: 3017, volume: 0.34 },
  ],
};
