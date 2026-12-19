import type { S2EpisodeConfig } from '../s2.schema';
import type { PapercraftRecipeStep } from '../styles/papercraft/papercraft.types';
import { EP20_SEGMENTS, EP20_TOTAL_FRAMES } from './ep20.timeline';

const THAW_STEPS: PapercraftRecipeStep[] = [
  { id: 1, title: 'Turunkan ke chiller semalam (wadah rak bawah)' },
  { id: 2, title: 'Buru-buru? Plastik rapat + air dingin 30 mnt' },
  { id: 3, title: 'Potong per porsi, jangan bekukan ulang!' },
];

/**
 * Season 2 — Episode 20 (Gaya A: "Buku Pop-Up Kertas", VO: Alice eleven_v4, 103.53s = 3106f):
 * "Cara Mencairkan Daging Beku yang Lebih Aman: Direndam di Wastafel, atau Ditaruh di Kulkas Semalam?"
 */
export const EP20_DAGING_BEKU: S2EpisodeConfig = {
  id: 'Ep20DagingBeku',
  title: 'Cara Mencairkan Daging Beku yang Lebih Aman: Direndam di Wastafel atau Ditaruh di Kulkas Semalam?',
  style: 'papercraft',
  fps: 30,
  totalFrames: EP20_TOTAL_FRAMES,
  voSrc: 'assets/ep20-daging-beku/vo.mp3',
  bgmSrc: 'assets/ep20-daging-beku/bgm.mp3',
  quiz: {
    question: 'Cara cairkan daging beku yang aman?',
    optionA: 'Rendam / Biarkan\ndi Wastafel',
    optionB: 'Taruh di Kulkas\nSemalam (Chiller)',
    answer: 'B',
  },
  segments: EP20_SEGMENTS,
  shots: [
    // 1. TANYA (0..310) — Seamless Loop Anchor!
    {
      id: 'S01_QuizThaw',
      start: 'S01',
      scene: 'quizThaw20',
      deskMood: 'warmDay',
      focus: 'both',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 01',
        chapterLabel: 'TEBAK!',
        overlay: 'quizAsk',
      },
    },
    // 2. TEBAK 3-2-1 (310..468)
    {
      id: 'S02_Countdown',
      start: 'S02',
      scene: 'quizThaw20',
      deskMood: 'warmDay',
      focus: 'both',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 02',
        chapterLabel: 'WAKTU TEBAK',
        overlay: 'quizCountdown',
      },
    },
    // 3. BONGKAR JAWABAN: B (KULKAS SEMALAM!) (468..721)
    {
      id: 'S03_Reveal',
      start: 'S03',
      beats: [{ seg: 'S03', match: 'rak kulkas semalam' }],
      scene: 'quizThaw20',
      deskMood: 'warmDay',
      focus: 'chillerThaw',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 03',
        chapterLabel: 'JAWABAN: B!',
        overlay: 'quizReveal',
      },
    },
    // 4. KENAPA — LUAR HANGAT ZONA BAHAYA, TENGAH MASIH ES! (721..983)
    {
      id: 'S04_OuterDanger',
      start: 'S04',
      scene: 'dangerOuter20',
      deskMood: 'warmDay',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 04',
        chapterLabel: 'ZONA BAHAYA',
        overlay: 'dangerBadge',
        bannerTitle: '⚠ ZONA BAHAYA 5°C–60°C DI LUAR!',
        tapeNote: { text: '🧊 Tengah Masih Beku, Luar Sudah Hangat!', tone: 'bad' },
      },
    },
    // 5. SALMONELLA & E. COLI GANDA TIAP 20 MENIT! (983..1216)
    {
      id: 'S05_BacteriaCount',
      start: 'S05',
      scene: 'dangerOuter20',
      deskMood: 'nightTable',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 05',
        chapterLabel: 'BAKTERI ×2',
        overlay: 'bacteriaCounter',
        counterTitle: 'SALMONELLA & E. COLI DI PERMUKAAN',
        counterUnit: 'koloni!',
        bacteriaFrom: 200,
        bacteriaTo: 16384,
        tapeNote: { text: '🦠 Membelah Diri Tiap 20 Menit di Suhu Ruang!', tone: 'bad' },
      },
    },
    // 6. RACUN BAKTERI TAK SELALU HILANG SAAT DIMASAK! (1216..1453)
    {
      id: 'S06_ToxinWarning',
      start: 'S06',
      scene: 'dangerOuter20',
      deskMood: 'nightTable',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 06',
        chapterLabel: 'AWAS RACUN',
        overlay: 'dangerBadge',
        bannerTitle: '⚠ RACUN BAKTERI BISA TAHAN PANAS!',
        tapeNote: { text: '🔥 Tidak Selalu Hilang Meski Dimasak Matang!', tone: 'bad' },
      },
    },
    // 7. SAINS CHILLER KULKAS 4°C — CAIR MERATA & AMAN! (1453..1690)
    {
      id: 'S07_ChillerSafe',
      start: 'S07',
      scene: 'fridgeChiller20',
      deskMood: 'warmDay',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 07',
        chapterLabel: 'CHILLER 4°C',
        overlay: 'fridgeFact',
        bannerTitle: 'RAK KULKAS 4°C = CAIR MERATA! ✓',
        tapeNote: { text: '❄️ Suhu Dingin Bikin Bakteri Tetap Tertidur!', tone: 'good' },
      },
    },
    // 8. BAHAYA TETESAN CAIRAN DAGING DI KULKAS! (1690..1899)
    {
      id: 'S08_DripHazard',
      start: 'S08',
      scene: 'dripHazard20',
      deskMood: 'warmDay',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 08',
        chapterLabel: 'RAK BAWAH',
        overlay: 'dangerBadge',
        bannerTitle: '⚠ CEGAH TETESAN KE SAYUR & BUAH!',
        tapeNote: { text: '📦 Wajib Wadah Tertutup di Rak Paling Bawah!', tone: 'info' },
      },
    },
    // 9. SOLUSI INTRO — 3 TRIK CAIRKAN DAGING (1899..2064)
    {
      id: 'S09_TricksIntro',
      start: 'S09',
      scene: 'tricksThaw20',
      deskMood: 'warmDay',
      focus: 'chillerOvernight',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 09',
        chapterLabel: '3 TRIK AMAN',
        overlay: 'recipeList',
        recipeTitle: '🥩 3 TRIK CAIRKAN DAGING BEKU',
        recipeSteps: THAW_STEPS,
        recipeDoneCount: 0,
      },
    },
    // 10. TRIK 1 — CHILLER SEMALAM + WADAH RAK BAWAH (2064..2246)
    {
      id: 'S10_Trick1',
      start: 'S10',
      scene: 'tricksThaw20',
      deskMood: 'warmDay',
      focus: 'chillerOvernight',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 10',
        chapterLabel: 'TRIK 1/3',
        overlay: 'recipeList',
        recipeTitle: '🥩 3 TRIK CAIRKAN DAGING BEKU',
        recipeSteps: THAW_STEPS,
        recipeDoneCount: 1,
      },
    },
    // 11. TRIK 2 — BURU-BURU? PLASTIK RAPAT + AIR DINGIN 30 MNT (2246..2489)
    {
      id: 'S11_Trick2',
      start: 'S11',
      scene: 'tricksThaw20',
      deskMood: 'warmDay',
      focus: 'coldWaterBag',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 11',
        chapterLabel: 'TRIK 2/3',
        overlay: 'recipeList',
        recipeTitle: '🥩 3 TRIK CAIRKAN DAGING BEKU',
        recipeSteps: THAW_STEPS,
        recipeDoneCount: 2,
      },
    },
    // 12. TRIK 3 — POTONG PER PORSI & JANGAN BEKUKAN ULANG! (2489..2721)
    {
      id: 'S12_Trick3',
      start: 'S12',
      scene: 'tricksThaw20',
      deskMood: 'warmDay',
      focus: 'portionFreeze',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 12',
        chapterLabel: 'TRIK 3/3 ★',
        overlay: 'recipeList',
        recipeTitle: '🥩 3 TRIK CAIRKAN DAGING BEKU',
        recipeSteps: THAW_STEPS,
        recipeDoneCount: 3,
      },
    },
    // 13. COMIC TWIST — BAPAK JEMUR DAGING DI KAP MOBIL DIINCAR KUCING! (2721..2965)
    {
      id: 'S13_BapakCarCat',
      start: 'S13',
      scene: 'bapakTwist20',
      deskMood: 'warmDay',
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 13',
        chapterLabel: 'AWAS KUCING!',
        overlay: 'twistBanner',
        bannerTitle: '😼 RENDANG DIJEMUR DI KAP MOBIL?!',
        tapeNote: { text: '🚗 + 🥩 = LANGSUNG DIINCAR KUCING KOMPLEK!!', tone: 'coin' },
      },
    },
    // 14. SEAMLESS LOOP BACK TO S01! (2965..3106)
    {
      id: 'S14_LoopBack',
      start: 'S14',
      scene: 'quizThaw20',
      deskMood: 'warmDay',
      focus: 'both',
      lockFramesAtEnd: 26,
      hud: {
        bookBadge: '📖 BUKU POP-UP • EP 20',
        pageNumber: 'HAL 01',
        chapterLabel: 'TEBAK!',
        overlay: 'quizAsk',
      },
    },
  ],
  keywords: [
    { seg: 'S01', match: 'wastafel', text: 'RENDAM WASTAFEL?', tone: 'bad' },
    { seg: 'S01', match: 'rak kulkas semalam', text: 'KULKAS SEMALAM?', tone: 'good' },
    { seg: 'S02', match: 'pilih A atau B', text: 'KOMEN A / B!', tone: 'coin' },
    { seg: 'S03', match: 'rak kulkas semalam', text: 'B: KULKAS!', tone: 'good' },
    { seg: 'S04', match: 'zona bahaya', text: 'ZONA 5°C–60°C!', tone: 'bad' },
    { seg: 'S05', match: 'dua puluh menit', text: 'GANDA TIAP 20 MNT!', tone: 'bad' },
    { seg: 'S06', match: 'racun bakteri', text: 'RACUN TAHAN PANAS!', tone: 'bad' },
    { seg: 'S07', match: 'empat derajat', text: '4°C = AMAN ✓', tone: 'good' },
    { seg: 'S08', match: 'rak paling bawah', text: 'TARUH RAK BAWAH!', tone: 'info' },
    { seg: 'S09', match: 'tiga trik', text: '3 TRIK AMAN', tone: 'coin' },
    { seg: 'S10', match: 'chiller semalam', text: '1. CHILLER SEMALAM', tone: 'good' },
    { seg: 'S11', match: 'air dingin', text: '2. AIR DINGIN 30 MNT', tone: 'good' },
    { seg: 'S12', match: 'bekukan ulang', text: '3. NO BEKU ULANG!', tone: 'good' },
    { seg: 'S13', match: 'kucing komplek', text: 'MEONG!! 😼', tone: 'coin' },
  ],
  sfxCues: [
    { id: 's20_s01_pop', src: 'assets/ep20-daging-beku/sfx/paper_pop.mp3', startFrame: 6, volume: 0.36 },
    { id: 's20_s01_ice', src: 'assets/ep20-daging-beku/sfx/ice_clink.mp3', startFrame: 92, volume: 0.36 },
    { id: 's20_s02_t3', src: 'assets/ep20-daging-beku/sfx/count_tick.mp3', startFrame: 332, volume: 0.36 },
    { id: 's20_s02_t2', src: 'assets/ep20-daging-beku/sfx/count_tick.mp3', startFrame: 362, volume: 0.36 },
    { id: 's20_s02_t1', src: 'assets/ep20-daging-beku/sfx/count_tick.mp3', startFrame: 392, volume: 0.38 },
    { id: 's20_s02_go', src: 'assets/ep20-daging-beku/sfx/count_go.mp3', startFrame: 422, volume: 0.4 },
    { id: 's20_s03_flip', src: 'assets/ep20-daging-beku/sfx/page_flip.mp3', startFrame: 464, volume: 0.34 },
    { id: 's20_s03_win', src: 'assets/ep20-daging-beku/sfx/correct_chime.mp3', startFrame: 488, volume: 0.42 },
    { id: 's20_s04_flip', src: 'assets/ep20-daging-beku/sfx/page_flip.mp3', startFrame: 717, volume: 0.32 },
    { id: 's20_s04_ice', src: 'assets/ep20-daging-beku/sfx/ice_clink.mp3', startFrame: 865, volume: 0.36 },
    { id: 's20_s05_flip', src: 'assets/ep20-daging-beku/sfx/page_flip.mp3', startFrame: 979, volume: 0.32 },
    { id: 's20_s05_mic', src: 'assets/ep20-daging-beku/sfx/microbe_pop.mp3', startFrame: 1055, volume: 0.4 },
    { id: 's20_s06_thud', src: 'assets/ep20-daging-beku/sfx/stamp_thud.mp3', startFrame: 1255, volume: 0.38 },
    { id: 's20_s07_flip', src: 'assets/ep20-daging-beku/sfx/page_flip.mp3', startFrame: 1449, volume: 0.32 },
    { id: 's20_s07_frdg', src: 'assets/ep20-daging-beku/sfx/fridge_hum_open.mp3', startFrame: 1490, volume: 0.4 },
    { id: 's20_s08_flip', src: 'assets/ep20-daging-beku/sfx/page_flip.mp3', startFrame: 1686, volume: 0.32 },
    { id: 's20_s08_drip', src: 'assets/ep20-daging-beku/sfx/water_drip.mp3', startFrame: 1755, volume: 0.38 },
    { id: 's20_s09_flip', src: 'assets/ep20-daging-beku/sfx/page_flip.mp3', startFrame: 1895, volume: 0.32 },
    { id: 's20_s09_spkl', src: 'assets/ep20-daging-beku/sfx/glock_sparkle.mp3', startFrame: 1920, volume: 0.38 },
    { id: 's20_s10_frdg', src: 'assets/ep20-daging-beku/sfx/fridge_hum_open.mp3', startFrame: 2105, volume: 0.36 },
    { id: 's20_s11_spl', src: 'assets/ep20-daging-beku/sfx/cold_splash.mp3', startFrame: 2315, volume: 0.38 },
    { id: 's20_s12_spkl', src: 'assets/ep20-daging-beku/sfx/glock_sparkle.mp3', startFrame: 2560, volume: 0.4 },
    { id: 's20_s13_flip', src: 'assets/ep20-daging-beku/sfx/page_flip.mp3', startFrame: 2717, volume: 0.32 },
    { id: 's20_s13_cat', src: 'assets/ep20-daging-beku/sfx/cat_meow.mp3', startFrame: 2885, volume: 0.44 },
    { id: 's20_s14_flip', src: 'assets/ep20-daging-beku/sfx/page_flip.mp3', startFrame: 2961, volume: 0.32 },
  ],
};
