import type { ExplainerEpisodeConfig } from './episode.schema';

// Pixel-identical Seamless Loop Camera Anchor (S01.camFrom === S20.camTo!)
const EP2_LOOP_CAM: [number, number, number] = [-0.22, 2.12, 5.15];
const EP2_LOOP_LOOK: [number, number, number] = [-0.12, 1.98, -1.2];

/**
 * Episode 2: Keuangan Rumah Tangga
 * "Kenapa Uang Belanja Selalu Habis Padahal Tidak Beli Barang Mahal?"
 *
 * - VO BARU: Wanita Indonesia (id-ID-GadisNeural, ~168 WPM, jernih & komunikatif!)
 * - BGM BARU: Minimalist G-Major Pentatonic Kalimba Bed
 * - 25 Shot 3D Diorama (3.329 frames = 110.97s @ 30fps) + 24× Micro Cross-Dissolve 5f
 * - Seamless Loop Match-Cut: S20 pullback lock (32f diam) menyambung sempurna ke S01 f=0!
 */
export const EP02_BOCOR_HALUS: ExplainerEpisodeConfig = {
  id: 'Ep02BocorHalus',
  title: 'Kenapa Uang Belanja Selalu Habis Padahal Tidak Beli Barang Mahal?',
  fps: 30,
  totalFrames: 3329,
  seamlessLoop: true,
  voSrc: 'assets/ep02-bocor-halus/vo.mp3',
  bgmSrc: 'assets/ep02-bocor-halus/bgm.mp3',
  shots: [
    // =========================================================================
    // ACT 1: HOOK KONTRAS & AWAL BULAN GAJIAN (0.00s – 19.80s | f=0..594)
    // =========================================================================
    {
      id: 'S01',
      act: 1,
      sequenceDurationInFrames: 180, // net 175f (0..175)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: EP2_LOOP_CAM,
        camTo: [0.58, 2.18, 4.55],
        lookFrom: EP2_LOOP_LOOK,
        lookTo: [0.28, 2.02, -1.2],
        fov: 48,
      },
      clockStartMin: 540,
      showHeroEnvelope: true,
      envelopeAlert: true,
      envelopeAmount: 'Rp 185.000',
      receiptStackCount: 4,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'ibu-s01',
          role: 'ibu',
          position: [0.55, 0, -0.58],
          rotationY: -0.22,
          mood: 'sweatHot',
          armPose: 'idle',
          sweatDrop: true,
        },
      ],
      voLine:
        'Makin kecil harga sebuah jajan, makin jarang orang menghitungnya, sampai tiba-tiba uang belanja habis di tengah bulan.',
    },
    {
      id: 'S02a',
      act: 1,
      sequenceDurationInFrames: 147, // net 142f (175..317)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [0.75, 2.25, 5.25],
        camTo: [-0.25, 2.15, 4.55],
        lookFrom: [0.1, 1.95, -0.9],
        lookTo: [-0.05, 1.92, -0.8],
        fov: 48,
      },
      clockStartMin: 545,
      showHeroEnvelope: true,
      envelopeAlert: false,
      envelopeAmount: 'Rp 5.000.000',
      receiptStackCount: 0,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'bapak-s02a',
          role: 'bapak',
          position: [-0.35, 0, -0.55],
          rotationY: 0.18,
          mood: 'happy',
          armPose: 'idle',
          blush: true,
        },
        {
          id: 'ibu-s02a',
          role: 'ibu',
          position: [0.68, 0, -0.55],
          rotationY: -0.22,
          mood: 'happy',
          armPose: 'idle',
          blush: true,
        },
      ],
      voLine: 'Begini. Awal bulan pas baru gajian, semua pos besar sudah dicatat rapi.',
    },
    {
      id: 'S02b',
      act: 1,
      sequenceDurationInFrames: 166, // net 161f (317..478)
      set: 'budgetLedgerClose',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.0, 2.22, 3.35],
        camTo: [0.0, 2.12, 2.55],
        lookFrom: [0.0, 2.2, -0.75],
        lookTo: [0.0, 2.14, -0.75],
        fov: 46,
      },
      sunbeam: true,
      voLine: 'Cicilan aman, beras aman, listrik aman. Kelihatannya saldo masih lega banget.',
    },
    {
      id: 'S03',
      act: 1,
      sequenceDurationInFrames: 121, // net 116f (478..594)
      set: 'phoneFinanceClose',
      lighting: 'daylightInterior',
      phoneFinanceMode: 'notif',
      camera: {
        preset: 'craneTilt',
        camFrom: [0.0, 2.48, 3.35],
        camTo: [0.0, 2.18, 2.65],
        lookFrom: [0.0, 2.35, -0.65],
        lookTo: [0.0, 2.18, -0.65],
        fov: 46,
      },
      sunbeam: true,
      voLine: 'Tapi begitu masuk minggu kedua, godaan kecil mulai datang satu per satu.',
    },

    // =========================================================================
    // ACT 2: ESKALASI BELANJA RECEH "CUMA 20 RIBU" (19.80s – 42.77s | f=594..1283)
    // =========================================================================
    {
      id: 'S04',
      act: 2,
      sequenceDurationInFrames: 138, // net 133f (594..727)
      set: 'phoneFinanceClose',
      lighting: 'daylightInterior',
      phoneFinanceMode: 'coffee',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.15, 2.22, 3.25],
        camTo: [0.0, 2.16, 2.52],
        lookFrom: [0.0, 2.2, -0.65],
        lookTo: [0.0, 2.18, -0.65],
        fov: 46,
      },
      sunbeam: true,
      voLine: 'Pagi beli es kopi dua puluh dua ribu. Ah, cuma buat semangat kerja.',
    },
    {
      id: 'S05a',
      act: 2,
      sequenceDurationInFrames: 120, // net 115f (727..842)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'whipPanLand',
        camFrom: [-1.2, 2.05, 3.85],
        camTo: [0.35, 1.92, 3.15],
        lookFrom: [-0.6, 1.65, 0.25],
        lookTo: [0.22, 1.45, 0.25],
        fov: 46,
      },
      clockStartMin: 660,
      showHeroEnvelope: true,
      envelopeAlert: false,
      envelopeAmount: 'Rp 2.280.000',
      receiptStackCount: 3,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s05a',
          role: 'bapak',
          position: [0.45, 0, -0.58],
          mood: 'smug',
          armPose: 'holdTea',
        },
      ],
      voLine: 'Siang jajan camilan dan ongkir lima belas ribu.',
    },
    {
      id: 'S05b',
      act: 2,
      sequenceDurationInFrames: 121, // net 116f (842..958)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [0.55, 1.95, 3.35],
        camTo: [-0.15, 1.88, 2.85],
        lookFrom: [0.25, 1.45, 0.2],
        lookTo: [0.05, 1.38, 0.2],
        fov: 46,
      },
      clockStartMin: 780,
      showHeroEnvelope: true,
      envelopeAlert: false,
      envelopeAmount: 'Rp 1.840.000',
      receiptStackCount: 5,
      sunbeam: true,
      actors: [
        {
          id: 'ibu-s05b',
          role: 'ibu',
          position: [-0.3, 0, -0.58],
          rotationY: 0.2,
          mood: 'happy',
          armPose: 'idle',
          blush: true,
        },
      ],
      voLine: 'Sore mampir minimarket, niatnya beli air, keluarnya bawa belanjaan tiga puluh lima ribu.',
    },
    {
      id: 'S06',
      act: 2,
      sequenceDurationInFrames: 204, // net 199f (958..1157)
      set: 'phoneFinanceClose',
      lighting: 'daylightInterior',
      phoneFinanceMode: 'flashsale',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.0, 2.25, 3.35],
        camTo: [0.0, 2.15, 2.48],
        lookFrom: [0.0, 2.2, -0.65],
        lookTo: [0.0, 2.16, -0.65],
        fov: 46,
      },
      voLine:
        'Malamnya scroll HP sebentar, ketemu flash sale dua puluh sembilan ribu. Langsung checkout, toh nggak sampai tiga puluh ribu.',
    },
    {
      id: 'S07',
      act: 2,
      sequenceDurationInFrames: 131, // net 126f (1157..1283)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.95, 3.45, 2.15],
        camTo: [-0.15, 2.15, 4.35],
        lookFrom: [-0.95, 3.55, -2.3],
        lookTo: [0.0, 1.85, -0.5],
        fov: 48,
      },
      clockStartMin: 540,
      clockEndMin: 900, // Jam berputar kencang!
      showHeroEnvelope: true,
      envelopeAlert: true,
      envelopeAmount: 'Rp 420.000',
      receiptStackCount: 5,
      sunbeam: true,
      voLine: 'Tidak ada satu pun yang terasa mahal. Makanya tidak ada satu pun yang dicatat.',
    },

    // =========================================================================
    // ACT 3: SALDO KERING & PUNCHLINE SPIRAL (42.77s – 58.67s | f=1283..1760)
    // =========================================================================
    {
      id: 'S08',
      act: 3,
      sequenceDurationInFrames: 188, // net 183f (1283..1466)
      set: 'phoneFinanceClose',
      lighting: 'daylightInterior',
      phoneFinanceMode: 'mbanking',
      balanceFrom: 2500000,
      balanceTo: 185000,
      financeStampAtFrame: 112, // Stempel merah BOCOR HALUS! menghantam!
      camera: {
        preset: 'craneTilt',
        camFrom: [0.0, 2.45, 3.18],
        camTo: [0.0, 2.15, 2.48],
        lookFrom: [0.0, 2.28, -0.65],
        lookTo: [0.0, 2.16, -0.65],
        fov: 46,
      },
      sunbeam: true,
      voLine: 'Hasilnya? Tanggal lima belas, pas buka aplikasi bank, saldonya tinggal seratus delapan puluh lima ribu!',
    },
    {
      id: 'S09',
      act: 3,
      sequenceDurationInFrames: 174, // net 169f (1466..1635)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.55, 2.0, 4.1],
        camTo: [0.35, 1.92, 3.25],
        lookFrom: [0.0, 1.72, -0.45],
        lookTo: [0.08, 1.72, -0.45],
        fov: 48,
      },
      clockStartMin: 915,
      showHeroEnvelope: true,
      envelopeAlert: true,
      envelopeAmount: 'Rp 185.000',
      receiptStackCount: 5,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s09',
          role: 'bapak',
          position: [-0.42, 0, -0.52],
          rotationY: 0.22,
          mood: 'shock',
          moodAfter: { atLocalFrame: 42, mood: 'dizzy' },
          armPose: 'idle',
          sweatDrop: true,
        },
        {
          id: 'ibu-s09',
          role: 'ibu',
          position: [0.55, 0, -0.52],
          rotationY: -0.22,
          mood: 'shock',
          moodAfter: { atLocalFrame: 52, mood: 'dizzy' },
          armPose: 'idle',
          sweatDrop: true,
        },
      ],
      voLine: 'Bapak dan Ibu langsung saling tatap pusing. Perasaan bulan ini kita nggak beli TV atau HP baru deh?',
    },
    {
      id: 'S10',
      act: 3,
      sequenceDurationInFrames: 130, // net 125f (1635..1760)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.05, 2.05, 3.55],
        camTo: [0.05, 1.68, 2.25],
        lookFrom: [0.05, 1.45, 0.25],
        lookTo: [0.05, 1.38, 0.25],
        fov: 46,
      },
      clockStartMin: 920,
      showHeroEnvelope: true,
      envelopeAlert: true,
      envelopeAmount: 'Rp 185.000',
      receiptStackCount: 5,
      showWaterDrips: true,
      sunbeam: true,
      voLine: 'Uangnya bukan hilang dicuri. Uangnya bocor lewat lubang-lubang kecil.',
    },

    // =========================================================================
    // ACT 4: MODE BLUEPRINT X-RAY KEUANGAN (58.67s – 81.63s | f=1760..2449)
    // =========================================================================
    {
      id: 'S11',
      act: 4,
      sequenceDurationInFrames: 136, // net 131f (1760..1891)
      set: 'blueprintFinance',
      lighting: 'blueprintXray',
      blueprintFinanceMode: 'intro',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [-0.2, 2.3, 5.15],
        camTo: [0.0, 2.42, 4.15],
        lookFrom: [0.0, 2.35, -1.65],
        lookTo: [0.0, 2.42, -1.65],
        fov: 48,
      },
      actors: [
        {
          id: 'teknisi-s11',
          role: 'teknisi',
          position: [-0.88, 0, -0.2],
          rotationY: 0.35,
          scale: 0.85,
          mood: 'smug',
          armPose: 'pointBoard',
        },
      ],
      voLine: 'Kok bisa begitu? Otak manusia punya jebakan psikologi untuk angka kecil.',
    },
    {
      id: 'S12a',
      act: 4,
      sequenceDurationInFrames: 123, // net 118f (1891..2009)
      set: 'blueprintFinance',
      lighting: 'blueprintXray',
      blueprintFinanceMode: 'psychology',
      blueprintProgressRange: [0.0, 0.45],
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.2, 2.75, 4.35],
        camTo: [0.1, 2.65, 3.95],
        lookFrom: [0.0, 2.68, -1.65],
        lookTo: [0.0, 2.6, -1.65],
        fov: 48,
      },
      actors: [
        {
          id: 'teknisi-s12a',
          role: 'teknisi',
          position: [-0.95, 0, -0.25],
          rotationY: 0.35,
          scale: 0.8,
          mood: 'neutral',
          armPose: 'pointBoard',
        },
      ],
      voLine: 'Kalau mau beli barang dua juta, kita mikir panjang sampai dua minggu.',
    },
    {
      id: 'S12b',
      act: 4,
      sequenceDurationInFrames: 124, // net 119f (2009..2128)
      set: 'blueprintFinance',
      lighting: 'blueprintXray',
      blueprintFinanceMode: 'psychology',
      blueprintProgressRange: [0.45, 1.0],
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.1, 2.38, 4.15],
        camTo: [0.0, 2.08, 3.4],
        lookFrom: [0.0, 2.25, -1.65],
        lookTo: [0.0, 2.02, -1.65],
        fov: 48,
      },
      voLine: 'Tapi kalau cuma dua puluh lima ribu, alarm waspada di otak langsung mati.',
    },
    {
      id: 'S13a',
      act: 4,
      sequenceDurationInFrames: 119, // net 114f (2128..2242)
      set: 'blueprintFinance',
      lighting: 'blueprintXray',
      blueprintFinanceMode: 'math',
      blueprintProgressRange: [0.0, 0.52],
      camera: {
        preset: 'steadyObserve',
        camFrom: [0.0, 2.55, 4.4],
        camTo: [0.0, 2.45, 3.95],
        lookFrom: [0.0, 2.52, -1.65],
        lookTo: [0.0, 2.42, -1.65],
        fov: 48,
      },
      actors: [
        {
          id: 'teknisi-s13a',
          role: 'teknisi',
          position: [-0.95, 0, -0.25],
          rotationY: 0.35,
          scale: 0.8,
          mood: 'shock',
          armPose: 'pointBoard',
          sweatDrop: true,
        },
      ],
      voLine: 'Masalahnya, jajan dua puluh lima ribu, tiga kali sehari, dikali tiga puluh hari,',
    },
    {
      id: 'S13b',
      act: 4,
      sequenceDurationInFrames: 119, // net 114f (2242..2356)
      set: 'blueprintFinance',
      lighting: 'blueprintXray',
      blueprintFinanceMode: 'math',
      blueprintProgressRange: [0.52, 1.0],
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.0, 2.25, 4.1],
        camTo: [0.0, 1.98, 3.3],
        lookFrom: [0.0, 2.08, -1.65],
        lookTo: [0.0, 1.88, -1.65],
        fov: 48,
      },
      voLine: 'totalnya tembus dua juta dua ratus lima puluh ribu sebulan!',
    },
    {
      id: 'S14',
      act: 4,
      sequenceDurationInFrames: 98, // net 93f (2356..2449)
      set: 'blueprintFinance',
      lighting: 'blueprintXray',
      blueprintFinanceMode: 'compare',
      camera: {
        preset: 'whipPanLand',
        camFrom: [0.65, 2.45, 4.45],
        camTo: [0.0, 2.25, 3.95],
        lookFrom: [0.25, 2.35, -1.65],
        lookTo: [0.0, 2.25, -1.65],
        fov: 48,
      },
      voLine: 'Lebih mahal dari barang mewah yang kemarin mati-matian kamu tahan.',
    },

    // =========================================================================
    // ACT 5: SOLUSI 3 POS, PAPAN TIPS & SEAMLESS LOOP (81.63s – 110.97s)
    // =========================================================================
    {
      id: 'S15',
      act: 5,
      sequenceDurationInFrames: 148, // net 143f (2449..2592)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'craneTilt',
        camFrom: [0.08, 1.55, 5.1],
        camTo: [0.08, 2.28, 4.35],
        lookFrom: [0.08, 1.52, 0.1],
        lookTo: [0.08, 1.95, -0.35],
        fov: 48,
      },
      clockStartMin: 560,
      showHeroEnvelope: false,
      showThreeJars: true,
      dropCoins: true,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'bapak-s15',
          role: 'bapak',
          position: [-0.55, 0, -0.62],
          rotationY: 0.22,
          mood: 'happy',
          armPose: 'idle',
          blush: true,
        },
        {
          id: 'ibu-s15',
          role: 'ibu',
          position: [0.62, 0, -0.62],
          rotationY: -0.22,
          mood: 'happy',
          armPose: 'idle',
          blush: true,
        },
      ],
      voLine: 'Jadi solusi paling ampuh buat rumah tangga, pisahkan uang jadi tiga pos begitu gajian masuk.',
    },
    {
      id: 'S16a',
      act: 5,
      sequenceDurationInFrames: 124, // net 119f (2592..2711)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.12, 1.85, 3.4],
        camTo: [0.65, 1.65, 2.35],
        lookFrom: [0.12, 1.38, 0.35],
        lookTo: [0.78, 1.35, 0.4],
        fov: 46,
      },
      showHeroEnvelope: false,
      showThreeJars: true,
      dropCoins: true,
      sunbeam: true,
      voLine: 'Pos wajib, tabungan, dan jajan harian ditaruh di dompet terpisah.',
    },
    {
      id: 'S16b',
      act: 5,
      sequenceDurationInFrames: 125, // net 120f (2711..2831)
      set: 'phoneFinanceClose',
      lighting: 'daylightInterior',
      phoneFinanceMode: 'safeBalance',
      balanceFrom: 1850000,
      balanceTo: 1850000,
      camera: {
        preset: 'steadyObserve',
        camFrom: [0.0, 2.22, 3.15],
        camTo: [0.0, 2.18, 2.68],
        lookFrom: [0.0, 2.2, -0.65],
        lookTo: [0.0, 2.18, -0.65],
        fov: 46,
      },
      sunbeam: true,
      voLine: 'Begitu jatah mingguan habis, stop, tanpa menyentuh tabungan.',
    },
    {
      id: 'S17',
      act: 5,
      sequenceDurationInFrames: 183, // net 178f (2831..3009)
      set: 'whiteboardBudget',
      lighting: 'daylightInterior',
      camera: {
        preset: 'steadyObserve',
        camFrom: [0.0, 2.28, 4.55],
        camTo: [0.0, 2.36, 3.85],
        lookFrom: [0.0, 2.3, -2.08],
        lookTo: [0.0, 2.36, -2.08],
        fov: 48,
      },
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s17',
          role: 'bapak',
          position: [-0.82, 0, 0.25],
          rotationY: 0.28,
          scale: 0.85,
          mood: 'happy',
          armPose: 'celebrate',
          blush: true,
        },
        {
          id: 'ibu-s17',
          role: 'ibu',
          position: [0.82, 0, 0.25],
          rotationY: -0.28,
          scale: 0.85,
          mood: 'happy',
          armPose: 'celebrate',
          blush: true,
        },
      ],
      voLine:
        'Tambah kebiasaan catat pengeluaran receh dan tunda checkout dua puluh empat jam, pengeluaran bulanan bisa langsung hemat seperempatnya.',
    },
    {
      id: 'S18',
      act: 5,
      sequenceDurationInFrames: 142, // net 137f (3009..3146)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.45, 2.1, 4.85],
        camTo: [0.42, 2.05, 4.45],
        lookFrom: [0.0, 1.95, -0.6],
        lookTo: [0.12, 1.92, -0.6],
        fov: 48,
      },
      clockStartMin: 600,
      showHeroEnvelope: false,
      showThreeJars: true,
      dropCoins: false,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s18',
          role: 'bapak',
          position: [-0.45, 0, -0.58],
          rotationY: 0.18,
          mood: 'happy',
          armPose: 'holdTea',
          blush: true,
        },
        {
          id: 'ibu-s18',
          role: 'ibu',
          position: [0.68, 0, -0.58],
          rotationY: -0.22,
          mood: 'happy',
          armPose: 'holdTea',
          blush: true,
        },
      ],
      voLine: 'Sekarang akhir bulan tenang, tabungan utuh, dan nggak ada lagi drama kaget lihat saldo.',
    },
    {
      id: 'S19',
      act: 5,
      sequenceDurationInFrames: 117, // net 112f (3146..3258)
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.25, 1.95, 3.65],
        camTo: [0.48, 1.72, 2.25],
        lookFrom: [0.45, 1.55, 0.35],
        lookTo: [0.52, 1.52, 0.52],
        fov: 46,
      },
      clockStartMin: 0, // 00:00 tengah malam!
      showHeroEnvelope: false,
      tablePhoneMode: 'midnightPromo',
      sunbeam: false,
      actors: [
        {
          id: 'ibu-s19',
          role: 'ibu',
          position: [0.45, 0, -0.45],
          rotationY: -0.1,
          mood: 'smug',
          armPose: 'idle',
          blush: true,
        },
      ],
      voLine: 'Kecuali pas tengah malam, muncul notifikasi gratis ongkir nol rupiah.',
    },
    {
      id: 'S20',
      act: 5,
      sequenceDurationInFrames: 71, // net 71f (3258..3329) — SEAMLESS LOOP LOCK!
      set: 'budgetTable',
      lighting: 'daylightInterior',
      camera: {
        preset: 'loopPullbackLock',
        camFrom: [0.35, 1.85, 2.7],
        camTo: EP2_LOOP_CAM,       // IDENTIK 100% dengan S01.camFrom!
        lookFrom: [0.25, 1.65, -0.2],
        lookTo: EP2_LOOP_LOOK,     // IDENTIK 100% dengan S01.lookFrom!
        fov: 48,
        lockFramesAtEnd: 32,       // 39f pullback cepat + 32f diam terkunci di f=0!
      },
      clockStartMin: 540,
      showHeroEnvelope: true,
      envelopeAlert: true,
      envelopeAmount: 'Rp 185.000',
      receiptStackCount: 4,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'ibu-s20',
          role: 'ibu',
          position: [0.55, 0, -0.58],
          rotationY: -0.22,
          mood: 'sweatHot',
          armPose: 'idle',
          sweatDrop: true,
        },
      ],
      voLine: 'Soalnya di rumah ini, aturannya...',
    },
  ],

  // =========================================================================
  // 29 FRAME-EXACT FOLEY & COMIC SFX CUES (Bus 3)
  // =========================================================================
  sfxCues: [
    // Act 1
    { id: 'e2-s01-rustle', src: 'assets/ep02-bocor-halus/sfx/receipt_rustle.mp3', startFrame: 12, durationInFrames: 16, volume: 0.28 },
    { id: 'e2-s02a-kaching', src: 'assets/ep02-bocor-halus/sfx/cash_register.mp3', startFrame: 192, durationInFrames: 20, volume: 0.34 },
    { id: 'e2-s02b-chk1', src: 'assets/ep02-bocor-halus/sfx/marker_check.mp3', startFrame: 344, durationInFrames: 10, volume: 0.32 },
    { id: 'e2-s02b-chk2', src: 'assets/ep02-bocor-halus/sfx/marker_check.mp3', startFrame: 378, durationInFrames: 10, volume: 0.32 },
    { id: 'e2-s02b-chk3', src: 'assets/ep02-bocor-halus/sfx/marker_check.mp3', startFrame: 414, durationInFrames: 10, volume: 0.32 },
    { id: 'e2-s03-notif', src: 'assets/ep02-bocor-halus/sfx/notif_ping.mp3', startFrame: 505, durationInFrames: 16, volume: 0.38 },

    // Act 2
    { id: 'e2-s04-kaching', src: 'assets/ep02-bocor-halus/sfx/cash_register.mp3', startFrame: 630, durationInFrames: 20, volume: 0.32 },
    { id: 'e2-s05a-whip', src: 'assets/ep02-bocor-halus/sfx/whoosh_whip.mp3', startFrame: 728, durationInFrames: 15, volume: 0.30 },
    { id: 'e2-s05a-beep', src: 'assets/ep02-bocor-halus/sfx/cashier_beep.mp3', startFrame: 752, durationInFrames: 28, volume: 0.36 },
    { id: 'e2-s05b-rustle', src: 'assets/ep02-bocor-halus/sfx/receipt_rustle.mp3', startFrame: 868, durationInFrames: 16, volume: 0.34 },
    { id: 'e2-s06-notif', src: 'assets/ep02-bocor-halus/sfx/notif_ping.mp3', startFrame: 990, durationInFrames: 16, volume: 0.38 },
    { id: 'e2-s06-kaching', src: 'assets/ep02-bocor-halus/sfx/cash_register.mp3', startFrame: 1082, durationInFrames: 20, volume: 0.35 },
    { id: 'e2-s07-clock', src: 'assets/ep02-bocor-halus/sfx/clock_fast.mp3', startFrame: 1164, durationInFrames: 40, volume: 0.34 },

    // Act 3
    { id: 'e2-s08-stamp', src: 'assets/ep02-bocor-halus/sfx/stamp_slam.mp3', startFrame: 1395, durationInFrames: 15, volume: 0.48 },
    { id: 'e2-s09-dizzy', src: 'assets/ep02-bocor-halus/sfx/dizzy_sting.mp3', startFrame: 1510, durationInFrames: 22, volume: 0.35 },
    { id: 'e2-s10-drip', src: 'assets/ep02-bocor-halus/sfx/water_drip.mp3', startFrame: 1660, durationInFrames: 38, volume: 0.38 },

    // Act 4 (Blueprint Finance)
    { id: 'e2-s11-rustle', src: 'assets/ep02-bocor-halus/sfx/receipt_rustle.mp3', startFrame: 1766, durationInFrames: 16, volume: 0.32 },
    { id: 'e2-s12b-alarmoff', src: 'assets/ep02-bocor-halus/sfx/alarm_off.mp3', startFrame: 2065, durationInFrames: 14, volume: 0.40 },
    { id: 'e2-s13b-stamp', src: 'assets/ep02-bocor-halus/sfx/stamp_slam.mp3', startFrame: 2290, durationInFrames: 15, volume: 0.44 },
    { id: 'e2-s14-whip', src: 'assets/ep02-bocor-halus/sfx/whoosh_whip.mp3', startFrame: 2358, durationInFrames: 15, volume: 0.32 },

    // Act 5 (3 Jars, Whiteboard 10-Bubble Barrage, Midnight Flash Sale & Loop!)
    { id: 'e2-s15-coins', src: 'assets/ep02-bocor-halus/sfx/coin_drop.mp3', startFrame: 2480, durationInFrames: 24, volume: 0.36 },
    { id: 'e2-s16a-coins', src: 'assets/ep02-bocor-halus/sfx/coin_drop.mp3', startFrame: 2630, durationInFrames: 24, volume: 0.34 },
    { id: 'e2-s17-check', src: 'assets/ep02-bocor-halus/sfx/marker_check.mp3', startFrame: 2843, durationInFrames: 10, volume: 0.38 },
    { id: 'e2-s17-b1', src: 'assets/ep02-bocor-halus/sfx/bubble_pop.mp3', startFrame: 2851, durationInFrames: 8, volume: 0.28 },
    { id: 'e2-s17-b2', src: 'assets/ep02-bocor-halus/sfx/bubble_pop.mp3', startFrame: 2863, durationInFrames: 8, volume: 0.28 },
    { id: 'e2-s17-b3', src: 'assets/ep02-bocor-halus/sfx/bubble_pop.mp3', startFrame: 2873, durationInFrames: 8, volume: 0.28 },
    { id: 'e2-s17-b4', src: 'assets/ep02-bocor-halus/sfx/bubble_pop.mp3', startFrame: 2885, durationInFrames: 8, volume: 0.28 },
    { id: 'e2-s17-b5', src: 'assets/ep02-bocor-halus/sfx/bubble_pop.mp3', startFrame: 2893, durationInFrames: 8, volume: 0.30 },
    { id: 'e2-s18-coins', src: 'assets/ep02-bocor-halus/sfx/coin_drop.mp3', startFrame: 3035, durationInFrames: 24, volume: 0.32 },
    { id: 'e2-s19-notif1', src: 'assets/ep02-bocor-halus/sfx/notif_ping.mp3', startFrame: 3172, durationInFrames: 16, volume: 0.42 },
    { id: 'e2-s19-notif2', src: 'assets/ep02-bocor-halus/sfx/notif_ping.mp3', startFrame: 3205, durationInFrames: 16, volume: 0.44 },
    { id: 'e2-s20-loop', src: 'assets/ep02-bocor-halus/sfx/whoosh_whip.mp3', startFrame: 3260, durationInFrames: 16, volume: 0.34 },
  ],
};
