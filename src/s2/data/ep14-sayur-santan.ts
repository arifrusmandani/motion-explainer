import type { S2EpisodeConfig } from '../s2.schema';
import { EP14_SEGMENTS, EP14_TOTAL_FRAMES } from './ep14.timeline';

/**
 * Season 2 — Episode 14 (Gaya A: "Buku Pop-Up Kertas" Papercraft Stop-Motion, VO: Alice eleven_v4, 92.83s = 2785f):
 * "Mana lebih cepat basi: sayur santan dimasukkan kulkas masih hangat, atau didiamkan semalaman di meja?"
 */
export const EP14_SAYUR_SANTAN: S2EpisodeConfig = {
  id: 'Ep14SayurSantan',
  title: 'Mana Lebih Cepat Basi: Sayur Santan Masuk Kulkas Hangat atau Didiamkan Semalaman di Meja?',
  style: 'papercraft',
  fps: 30,
  totalFrames: EP14_TOTAL_FRAMES,
  voSrc: 'assets/ep14-sayur-santan/vo.mp3',
  bgmSrc: 'assets/ep14-sayur-santan/bgm.mp3',
  quiz: {
    question: 'Mana lebih cepat basi?',
    optionA: 'Masuk Kulkas\nMasih Hangat',
    optionB: 'Didiamkan\nSemalaman di Meja',
    answer: 'B',
  },
  segments: EP14_SEGMENTS,
  shots: [
    // 1. TANYA (0..229) — Seamless Loop Anchor!
    {
      id: 'S01_QuizBook',
      start: 'S01',
      scene: 'quizBook',
      deskMood: 'warmDay',
      focus: 'both',
      hud: {
        pageNumber: 'HAL 01',
        chapterLabel: 'TEBAK!',
        overlay: 'quizAsk',
      },
    },
    // 2. TEBAK 3-2-1 (229..399)
    {
      id: 'S02_Countdown',
      start: 'S02',
      scene: 'quizBook',
      deskMood: 'warmDay',
      focus: 'both',
      hud: {
        pageNumber: 'HAL 02',
        chapterLabel: 'WAKTU TEBAK',
        overlay: 'quizCountdown',
      },
    },
    // 3. BONGKAR JAWABAN: B — DI MEJA! (399..701)
    {
      id: 'S03_Reveal',
      start: 'S03',
      beats: [{ seg: 'S03', match: 'didiamkan di meja' }],
      scene: 'quizBook',
      deskMood: 'warmDay',
      focus: 'table',
      hud: {
        pageNumber: 'HAL 03',
        chapterLabel: 'JAWABAN: B!',
        overlay: 'quizReveal',
      },
    },
    // 4. KENAPA — ZONA BAHAYA BAKTERI 5°C–60°C (701..915)
    {
      id: 'S04_DangerZone',
      start: 'S04',
      scene: 'dangerZoneBook',
      deskMood: 'warmDay',
      hud: {
        pageNumber: 'HAL 04',
        chapterLabel: 'SAINS PANGAN',
        overlay: 'dangerBadge',
        tapeNote: { text: '🌡️ Suhu Ruang = Surga Bakteri!', tone: 'bad' },
      },
    },
    // 5. GANDA TIAP 20 MENIT (915..1099)
    {
      id: 'S05_Bacteria20Min',
      start: 'S05',
      scene: 'bacteriaExplosionBook',
      deskMood: 'warmDay',
      hud: {
        pageNumber: 'HAL 05',
        chapterLabel: 'TIAP 20 MENIT',
        overlay: 'bacteriaCounter',
        bacteriaFrom: 1000,
        bacteriaTo: 64000,
        tapeNote: { text: '🦠 1 → 2 → 4 → 8 Tiap 20 Menit!', tone: 'bad' },
      },
    },
    // 6. SEMALAMAN 8 JAM = JUTAAN BAKTERI! (1099..1313)
    {
      id: 'S06_Bacteria8Hours',
      start: 'S06',
      scene: 'bacteriaExplosionBook',
      deskMood: 'nightTable',
      hud: {
        pageNumber: 'HAL 06',
        chapterLabel: '8 JAM DI MEJA',
        overlay: 'bacteriaCounter',
        bacteriaFrom: 64000,
        bacteriaTo: 16777216,
        tapeNote: { text: '🌙 Meledak Jadi Jutaan Sebelum Pagi!', tone: 'bad' },
      },
    },
    // 7. MITOS KULKAS RUSAK DIBANTAH! (1313..1539)
    {
      id: 'S07_FridgeMyth',
      start: 'S07',
      scene: 'fridgeMythBook',
      deskMood: 'warmDay',
      hud: {
        pageNumber: 'HAL 07',
        chapterLabel: 'FAKTA KULKAS',
        overlay: 'fridgeFact',
        tapeNote: { text: '❄️ Kompresor Modern Sudah Otomatis!', tone: 'good' },
      },
    },
    // 8. DAMPAK: SANTAN PECAH & ASAM (1539..1740)
    {
      id: 'S08_SourSoup',
      start: 'S08',
      scene: 'sourSoupBook',
      deskMood: 'warmDay',
      hud: {
        pageNumber: 'HAL 08',
        chapterLabel: 'LEWAT 2 JAM',
        overlay: 'dangerBadge',
        tapeNote: { text: '🤢 Santan Pecah, Asam & Sakit Perut!', tone: 'bad' },
      },
    },
    // 9. SOLUSI INTRO — 3 TRIK DAPUR (1740..1901)
    {
      id: 'S09_RecipeIntro',
      start: 'S09',
      scene: 'recipeTricksBook',
      deskMood: 'warmDay',
      focus: 'shallowBowl',
      hud: {
        pageNumber: 'HAL 09',
        chapterLabel: 'SOLUSI DAPUR',
        overlay: 'recipeList',
        recipeDoneCount: 0,
      },
    },
    // 10. TRIK 1 — WADAH DANGKAL (<30 MENIT) (1901..2079)
    {
      id: 'S10_Recipe1',
      start: 'S10',
      scene: 'recipeTricksBook',
      deskMood: 'warmDay',
      focus: 'shallowBowl',
      hud: {
        pageNumber: 'HAL 10',
        chapterLabel: 'TRIK 1/3',
        overlay: 'recipeList',
        recipeDoneCount: 1,
      },
    },
    // 11. TRIK 2 — MASUK KULKAS MAKS 2 JAM (2079..2261)
    {
      id: 'S11_Recipe2',
      start: 'S11',
      scene: 'recipeTricksBook',
      deskMood: 'warmDay',
      focus: 'twoHours',
      hud: {
        pageNumber: 'HAL 11',
        chapterLabel: 'TRIK 2/3',
        overlay: 'recipeList',
        recipeDoneCount: 2,
      },
    },
    // 12. TRIK 3 — PANASKAN MENDIDIH MERATA (2261..2416)
    {
      id: 'S12_Recipe3',
      start: 'S12',
      scene: 'recipeTricksBook',
      deskMood: 'warmDay',
      focus: 'reheatBoil',
      hud: {
        pageNumber: 'HAL 12',
        chapterLabel: 'TRIK 3/3 ✓',
        overlay: 'recipeList',
        recipeDoneCount: 3,
      },
    },
    // 13. COMIC TWIST — BAPAK LARI KE KAMAR MANDI! (2416..2648)
    {
      id: 'S13_BapakTwist',
      start: 'S13',
      scene: 'bapakTwistBook',
      deskMood: 'warmDay',
      hud: {
        pageNumber: 'HAL 13',
        chapterLabel: 'AWAS BAPAK!',
        overlay: 'twistBanner',
        tapeNote: { text: '🏃💨 KRUK-KRUK... LARI KE WC!!', tone: 'coin' },
      },
    },
    // 14. SEAMLESS LOOP BACK TO HAL 01! (2648..2785)
    {
      id: 'S14_LoopBack',
      start: 'S14',
      scene: 'quizBook',
      deskMood: 'warmDay',
      focus: 'both',
      lockFramesAtEnd: 26,
      hud: {
        pageNumber: 'HAL 01',
        chapterLabel: 'TEBAK!',
        overlay: 'quizAsk',
      },
    },
  ],
  keywords: [
    { seg: 'S01', match: 'kulkas', text: 'MASUK KULKAS?', tone: 'info' },
    { seg: 'S01', match: 'semalaman', text: 'ATAU DI MEJA?', tone: 'coin' },
    { seg: 'S02', match: 'pilih A atau B', text: 'KOMEN A / B!', tone: 'coin' },
    { seg: 'S03', match: 'didiamkan di meja', text: 'B: DI MEJA!', tone: 'bad' },
    { seg: 'S03', match: 'berbahaya', text: 'LEBIH BAHAYA!', tone: 'bad' },
    { seg: 'S04', match: 'Zona Bahaya', text: 'ZONA 5°C–60°C', tone: 'bad' },
    { seg: 'S05', match: 'dua puluh menit', text: 'GANDA TIAP 20 MNT', tone: 'bad' },
    { seg: 'S06', match: 'jutaan', text: 'JADI JUTAAN!!', tone: 'bad' },
    { seg: 'S07', match: 'kompresor otomatis', text: 'KULKAS AMAN ✓', tone: 'good' },
    { seg: 'S08', match: 'santan mulai pecah', text: 'PECAH & ASAM!', tone: 'bad' },
    { seg: 'S09', match: 'tiga trik', text: '3 TRIK DAPUR', tone: 'good' },
    { seg: 'S10', match: 'wadah dangkal', text: '1. WADAH DANGKAL', tone: 'good' },
    { seg: 'S11', match: 'maksimal dua jam', text: '2. MAKS. 2 JAM', tone: 'good' },
    { seg: 'S12', match: 'mendidih merata', text: '3. DIDIHKAN LAGI', tone: 'good' },
    { seg: 'S13', match: 'kamar mandi', text: 'LARI KE WC!!', tone: 'coin' },
  ],
  sfxCues: [
    { id: 's14_s01_pop', src: 'assets/ep14-sayur-santan/sfx/paper_pop.mp3', startFrame: 4, volume: 0.38 },
    { id: 's14_s02_t3', src: 'assets/ep14-sayur-santan/sfx/count_tick.mp3', startFrame: 255, volume: 0.36 },
    { id: 's14_s02_t2', src: 'assets/ep14-sayur-santan/sfx/count_tick.mp3', startFrame: 290, volume: 0.36 },
    { id: 's14_s02_t1', src: 'assets/ep14-sayur-santan/sfx/count_tick.mp3', startFrame: 325, volume: 0.38 },
    { id: 's14_s02_go', src: 'assets/ep14-sayur-santan/sfx/count_go.mp3', startFrame: 360, volume: 0.4 },
    { id: 's14_s03_flip', src: 'assets/ep14-sayur-santan/sfx/page_flip.mp3', startFrame: 394, volume: 0.34 },
    { id: 's14_s03_stamp', src: 'assets/ep14-sayur-santan/sfx/stamp_thud.mp3', startFrame: 418, volume: 0.44 },
    { id: 's14_s03_chime', src: 'assets/ep14-sayur-santan/sfx/correct_chime.mp3', startFrame: 424, volume: 0.38 },
    { id: 's14_s04_flip', src: 'assets/ep14-sayur-santan/sfx/page_flip.mp3', startFrame: 696, volume: 0.34 },
    { id: 's14_s04_therm', src: 'assets/ep14-sayur-santan/sfx/thermometer_ding.mp3', startFrame: 760, volume: 0.36 },
    { id: 's14_s05_bub', src: 'assets/ep14-sayur-santan/sfx/bacteria_bubble.mp3', startFrame: 945, volume: 0.4 },
    { id: 's14_s06_flip', src: 'assets/ep14-sayur-santan/sfx/page_flip.mp3', startFrame: 1094, volume: 0.34 },
    { id: 's14_s06_bub', src: 'assets/ep14-sayur-santan/sfx/bacteria_bubble.mp3', startFrame: 1150, volume: 0.42 },
    { id: 's14_s07_flip', src: 'assets/ep14-sayur-santan/sfx/page_flip.mp3', startFrame: 1308, volume: 0.34 },
    { id: 's14_s07_fridge', src: 'assets/ep14-sayur-santan/sfx/fridge_hum.mp3', startFrame: 1340, volume: 0.38 },
    { id: 's14_s08_flip', src: 'assets/ep14-sayur-santan/sfx/page_flip.mp3', startFrame: 1534, volume: 0.34 },
    { id: 's14_s08_bub', src: 'assets/ep14-sayur-santan/sfx/bacteria_bubble.mp3', startFrame: 1585, volume: 0.36 },
    { id: 's14_s09_flip', src: 'assets/ep14-sayur-santan/sfx/page_flip.mp3', startFrame: 1735, volume: 0.34 },
    { id: 's14_s09_spark', src: 'assets/ep14-sayur-santan/sfx/glock_sparkle.mp3', startFrame: 1760, volume: 0.36 },
    { id: 's14_s10_tape', src: 'assets/ep14-sayur-santan/sfx/tape_rip.mp3', startFrame: 1920, volume: 0.36 },
    { id: 's14_s11_fridge', src: 'assets/ep14-sayur-santan/sfx/fridge_hum.mp3', startFrame: 2100, volume: 0.36 },
    { id: 's14_s12_boil', src: 'assets/ep14-sayur-santan/sfx/pot_boil.mp3', startFrame: 2295, volume: 0.38 },
    { id: 's14_s13_rumble', src: 'assets/ep14-sayur-santan/sfx/stomach_rumble.mp3', startFrame: 2465, volume: 0.42 },
    { id: 's14_s13_run', src: 'assets/ep14-sayur-santan/sfx/door_run.mp3', startFrame: 2540, volume: 0.42 },
    { id: 's14_s14_flip', src: 'assets/ep14-sayur-santan/sfx/page_flip.mp3', startFrame: 2643, volume: 0.34 },
  ],
};
