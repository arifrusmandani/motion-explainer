import type { ExplainerEpisodeConfig } from './episode.schema';

// Pixel-identical Seamless Loop Camera Anchor (S01.camFrom === S18.camTo!)
const EP3_LOOP_CAM: [number, number, number] = [-0.24, 2.1, 5.15];
const EP3_LOOP_LOOK: [number, number, number] = [-0.14, 2.0, -1.4];

/**
 * Episode 3: Tips Desain & Kenyamanan Rumah
 * "Kenapa Rumah Tipe 36 Terasa Pengap Padahal Punya Banyak Jendela?"
 *
 * - 22 Shot 3D Cel-Shaded Diorama (3.092 frames = 103.07s @ 30fps) + 21× Micro Cross-Dissolve 5f
 * - BGM F-Major Pentatonic minimalis + 29 Foley/Comic SFX sinkron frame
 * - Seamless Loop Match-Cut: S18 pullback lock (32f diam) menyambung sempurna ke S01 f=0!
 */
export const EP03_RUMAH_PENGAP: ExplainerEpisodeConfig = {
  id: 'Ep03RumahPengap',
  title: 'Kenapa Rumah Tipe 36 Terasa Pengap Padahal Punya Banyak Jendela?',
  fps: 30,
  totalFrames: 3092,
  seamlessLoop: true,
  voSrc: 'assets/ep03-rumah-pengap/vo.mp3',
  bgmSrc: 'assets/ep03-rumah-pengap/bgm.mp3',
  shots: [
    // =========================================================================
    // ACT 1: HOOK & RUMAH TIPE 36 PENGAP (0.00s – 14.43s | f=0..433)
    // =========================================================================
    {
      id: 'S01',
      act: 1,
      sequenceDurationInFrames: 161, // net 156f (0..156)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: EP3_LOOP_CAM,
        camTo: [0.58, 2.16, 4.55],
        lookFrom: EP3_LOOP_LOOK,
        lookTo: [0.28, 2.02, -1.4],
        fov: 48,
      },
      clockStartMin: 780,
      roomTempFrom: 34,
      roomAlertHot: true,
      rearDoorOpen: false,
      cabinetBlocked: true,
      showHeroThermometer: true,
      showTrappedHeat: true,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'bapak-s01',
          role: 'bapak',
          position: [0.52, 0, -0.35],
          rotationY: -0.22,
          mood: 'sweatHot',
          armPose: 'fanSelf',
          sweatDrop: true,
        },
      ],
      voLine:
        'Makin banyak jendela yang kamu buka di satu sisi rumah, bukan makin adem, malah udaranya cuma diam di tempat.',
    },
    {
      id: 'S02',
      act: 1,
      sequenceDurationInFrames: 170, // net 165f (156..321)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-1.35, 2.35, 3.8],
        camTo: [0.15, 2.18, 4.85],
        lookFrom: [-1.05, 2.25, -2.2],
        lookTo: [0.05, 2.05, -1.5],
        fov: 48,
      },
      clockStartMin: 785,
      roomTempFrom: 32,
      roomAlertHot: true,
      rearDoorOpen: false,
      cabinetBlocked: true,
      showHeroThermometer: true,
      showTrappedHeat: true,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'ibu-s02',
          role: 'ibu',
          position: [0.45, 0, -0.45],
          rotationY: -0.15,
          mood: 'sweatHot',
          armPose: 'fanSelf',
          sweatDrop: true,
        },
      ],
      voLine: 'Begini. Siang terik di rumah tipe tiga puluh enam, semua jendela depan sudah dibuka lebar-lebar.',
    },
    {
      id: 'S03',
      act: 1,
      sequenceDurationInFrames: 117, // net 112f (321..433)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.25, 2.15, 4.3],
        camTo: [0.25, 1.92, 2.75],
        lookFrom: [0.25, 1.85, -0.5],
        lookTo: [0.25, 1.75, -0.45],
        fov: 46,
      },
      clockStartMin: 790,
      roomTempFrom: 33,
      roomAlertHot: true,
      rearDoorOpen: false,
      cabinetBlocked: true,
      showHeroThermometer: false,
      showTrappedHeat: true,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s03',
          role: 'bapak',
          position: [-0.25, 0, -0.45],
          rotationY: 0.15,
          mood: 'sweatHot',
          armPose: 'fanSelf',
          sweatDrop: true,
        },
        {
          id: 'ibu-s03',
          role: 'ibu',
          position: [0.68, 0, -0.45],
          rotationY: -0.2,
          mood: 'sweatHot',
          armPose: 'fanSelf',
          sweatDrop: true,
        },
      ],
      voLine: 'Tapi anehnya, ruang tamu tetap terasa gerah dan pengap kayak di dalam sauna.',
    },

    // =========================================================================
    // ACT 2: ANGIN MENTOK & LEMARI PENGHALANG (14.43s – 31.83s | f=433..955)
    // =========================================================================
    {
      id: 'S04',
      act: 2,
      sequenceDurationInFrames: 164, // net 159f (433..592)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'whipPanLand',
        camFrom: [-1.15, 2.25, 3.65],
        camTo: [0.35, 1.95, 2.85],
        lookFrom: [-0.9, 2.2, -2.0],
        lookTo: [0.35, 1.72, -0.45],
        fov: 46,
      },
      clockStartMin: 795,
      roomTempFrom: 33,
      roomAlertHot: true,
      rearDoorOpen: false,
      cabinetBlocked: true,
      showHeroThermometer: true,
      showTrappedHeat: true,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s04',
          role: 'bapak',
          position: [0.35, 0, -0.45],
          rotationY: -0.1,
          mood: 'sweatHot',
          moodAfter: { atLocalFrame: 62, mood: 'shock' },
          armPose: 'fanSelf',
          sweatDrop: true,
        },
      ],
      voLine: 'Bapak sampai kipas-kipas sambil bingung. Angin di luar kencang, tapi kok nggak mau masuk ke dalam rumah?',
    },
    {
      id: 'S05',
      act: 2,
      sequenceDurationInFrames: 204, // net 199f (592..791)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.35, 2.15, 4.35],
        camTo: [0.55, 1.95, 2.75],
        lookFrom: [0.15, 1.65, -1.65],
        lookTo: [0.45, 1.45, -1.85],
        fov: 48,
      },
      clockStartMin: 800,
      roomTempFrom: 33,
      roomAlertHot: true,
      rearDoorOpen: false,
      cabinetBlocked: true,
      showHeroThermometer: false,
      showTrappedHeat: true,
      sunbeam: true,
      voLine:
        'Lihat bagian belakang ruang tamu. Pintu belakang tertutup rapat, dan tepat di depan jalur angin, berdiri lemari besar.',
    },
    {
      id: 'S06',
      act: 2,
      sequenceDurationInFrames: 169, // net 164f (791..955)
      set: 'thermometerClose',
      lighting: 'daylightInterior',
      roomTempFrom: 31,
      roomTempTo: 34,
      roomAlertHot: true,
      ventStampAtFrame: 78, // Stempel merah ANGIN MENTOK! menghantam!
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.0, 2.28, 3.15],
        camTo: [0.0, 2.18, 2.38],
        lookFrom: [0.0, 2.22, -0.65],
        lookTo: [0.0, 2.18, -0.65],
        fov: 46,
      },
      sunbeam: true,
      voLine: 'Akibatnya, angin segar dari depan langsung mentok, memantul balik, dan panas siang terjebak di langit-langit.',
    },

    // =========================================================================
    // ACT 3: SUHU 34°C & PUNCHLINE GERAH (31.83s – 43.40s | f=955..1302)
    // =========================================================================
    {
      id: 'S07',
      act: 3,
      sequenceDurationInFrames: 162, // net 157f (955..1112)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-1.1, 3.45, 2.05],
        camTo: [-0.25, 2.15, 4.35],
        lookFrom: [-1.12, 3.55, -2.3],
        lookTo: [-0.2, 1.95, -0.8],
        fov: 48,
      },
      clockStartMin: 780,
      clockEndMin: 840, // Jam berputar 1 jam!
      roomTempFrom: 32,
      roomTempTo: 34,
      roomAlertHot: true,
      rearDoorOpen: false,
      cabinetBlocked: true,
      showHeroThermometer: true,
      showTrappedHeat: true,
      sunbeam: true,
      voLine: 'Satu jam kemudian, suhu di dalam ruangan malah tembus tiga puluh empat derajat, lebih panas dari teras luar!',
    },
    {
      id: 'S08',
      act: 3,
      sequenceDurationInFrames: 195, // net 190f (1112..1302)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.45, 2.0, 3.85],
        camTo: [0.35, 1.92, 3.05],
        lookFrom: [0.05, 1.68, -0.45],
        lookTo: [0.15, 1.68, -0.45],
        fov: 48,
      },
      clockStartMin: 845,
      roomTempFrom: 34,
      roomAlertHot: true,
      rearDoorOpen: false,
      cabinetBlocked: true,
      showHeroThermometer: false,
      showTrappedHeat: true,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s08',
          role: 'bapak',
          position: [-0.35, 0, -0.45],
          rotationY: 0.2,
          mood: 'sweatHot',
          moodAfter: { atLocalFrame: 45, mood: 'dizzy' },
          armPose: 'fanSelf',
          sweatDrop: true,
        },
        {
          id: 'ibu-s08',
          role: 'ibu',
          position: [0.62, 0, -0.45],
          rotationY: -0.22,
          mood: 'sweatHot',
          moodAfter: { atLocalFrame: 58, mood: 'dizzy' },
          armPose: 'fanSelf',
          sweatDrop: true,
        },
      ],
      voLine: 'Bapak dan Ibu langsung pusing gerah. Ujung-ujungnya, AC dinyalakan lagi seharian, dan listrik ikut bengkak.',
    },

    // =========================================================================
    // ACT 4: MODE BLUEPRINT X-RAY FISIKA UDARA (43.40s – 72.37s | f=1302..2171)
    // =========================================================================
    {
      id: 'S09',
      act: 4,
      sequenceDurationInFrames: 139, // net 134f (1302..1436)
      set: 'blueprintVent',
      lighting: 'blueprintXray',
      blueprintVentMode: 'intro',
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
          id: 'teknisi-s09',
          role: 'teknisi',
          position: [-0.88, 0, -0.2],
          rotationY: 0.35,
          scale: 0.85,
          mood: 'smug',
          armPose: 'pointBoard',
        },
      ],
      voLine: 'Kok bisa begitu? Mari kita intip fisika udara di dalam rumah tipe tiga puluh enam.',
    },
    {
      id: 'S10a',
      act: 4,
      sequenceDurationInFrames: 122, // net 117f (1436..1553)
      set: 'blueprintVent',
      lighting: 'blueprintXray',
      blueprintVentMode: 'deadEnd',
      blueprintProgressRange: [0.0, 0.5],
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.25, 2.65, 4.35],
        camTo: [0.1, 2.55, 3.95],
        lookFrom: [0.0, 2.6, -1.65],
        lookTo: [0.0, 2.5, -1.65],
        fov: 48,
      },
      actors: [
        {
          id: 'teknisi-s10a',
          role: 'teknisi',
          position: [-0.95, 0, -0.25],
          rotationY: 0.35,
          scale: 0.8,
          mood: 'neutral',
          armPose: 'pointBoard',
        },
      ],
      voLine: 'Bayangkan ruangan seperti kantong plastik. Kalau cuma ada satu lubang di depan,',
    },
    {
      id: 'S10b',
      act: 4,
      sequenceDurationInFrames: 122, // net 117f (1553..1670)
      set: 'blueprintVent',
      lighting: 'blueprintXray',
      blueprintVentMode: 'deadEnd',
      blueprintProgressRange: [0.5, 1.0],
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.1, 2.42, 4.1],
        camTo: [0.0, 2.08, 3.35],
        lookFrom: [0.0, 2.25, -1.65],
        lookTo: [0.0, 2.02, -1.65],
        fov: 48,
      },
      voLine: 'kamu tiup sekuat apa pun, angin tidak bisa mengalir karena tidak ada jalan keluar.',
    },
    {
      id: 'S11a',
      act: 4,
      sequenceDurationInFrames: 137, // net 132f (1670..1802)
      set: 'blueprintVent',
      lighting: 'blueprintXray',
      blueprintVentMode: 'crossVent',
      blueprintProgressRange: [0.0, 0.52],
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.2, 2.68, 4.4],
        camTo: [0.12, 2.52, 4.0],
        lookFrom: [0.0, 2.6, -1.65],
        lookTo: [0.0, 2.48, -1.65],
        fov: 48,
      },
      actors: [
        {
          id: 'teknisi-s11a',
          role: 'teknisi',
          position: [-0.95, 0, -0.25],
          rotationY: 0.35,
          scale: 0.8,
          mood: 'happy',
          armPose: 'pointBoard',
        },
      ],
      voLine: 'Kuncinya bernama ventilasi silang. Begitu ada lubang keluar di sisi berlawanan atau di bagian atas,',
    },
    {
      id: 'S11b',
      act: 4,
      sequenceDurationInFrames: 138, // net 133f (1802..1935)
      set: 'blueprintVent',
      lighting: 'blueprintXray',
      blueprintVentMode: 'crossVent',
      blueprintProgressRange: [0.52, 1.0],
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.1, 2.35, 4.15],
        camTo: [0.0, 2.02, 3.35],
        lookFrom: [0.0, 2.18, -1.65],
        lookTo: [0.0, 1.98, -1.65],
        fov: 48,
      },
      voLine: 'tekanan udara langsung mendorong angin segar masuk dan menyapu udara panas keluar.',
    },
    {
      id: 'S12a',
      act: 4,
      sequenceDurationInFrames: 123, // net 118f (1935..2053)
      set: 'blueprintVent',
      lighting: 'blueprintXray',
      blueprintVentMode: 'stackEffect',
      blueprintProgressRange: [0.0, 0.55],
      camera: {
        preset: 'steadyObserve',
        camFrom: [0.0, 2.55, 4.4],
        camTo: [0.0, 2.45, 3.95],
        lookFrom: [0.0, 2.5, -1.65],
        lookTo: [0.0, 2.4, -1.65],
        fov: 48,
      },
      actors: [
        {
          id: 'teknisi-s12a',
          role: 'teknisi',
          position: [-0.95, 0, -0.25],
          rotationY: 0.35,
          scale: 0.8,
          mood: 'smug',
          armPose: 'pointBoard',
        },
      ],
      voLine: 'Ditambah lagi, udara panas sifatnya selalu naik ke atas.',
    },
    {
      id: 'S12b',
      act: 4,
      sequenceDurationInFrames: 123, // net 118f (2053..2171)
      set: 'blueprintVent',
      lighting: 'blueprintXray',
      blueprintVentMode: 'stackEffect',
      blueprintProgressRange: [0.55, 1.0],
      camera: {
        preset: 'whipPanLand',
        camFrom: [0.55, 2.55, 4.3],
        camTo: [0.0, 2.15, 3.55],
        lookFrom: [0.25, 2.4, -1.65],
        lookTo: [0.0, 2.1, -1.65],
        fov: 48,
      },
      voLine: 'Kalau dinding atas punya lubang angin atau roster, panasnya otomatis kabur lewat atas.',
    },

    // =========================================================================
    // ACT 5: SOLUSI PRAKTIS, PAPAN TIPS & SEAMLESS LOOP (72.37s – 103.07s)
    // =========================================================================
    {
      id: 'S13a',
      act: 5,
      sequenceDurationInFrames: 110, // net 105f (2171..2276)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'craneTilt',
        camFrom: [-0.22, 1.65, 5.25],
        camTo: [-0.15, 2.28, 4.75],
        lookFrom: [-0.08, 1.75, -1.2],
        lookTo: [-0.05, 2.18, -1.6],
        fov: 48,
      },
      clockStartMin: 860,
      roomTempFrom: 32,
      roomTempTo: 27,
      roomAlertHot: false,
      rearDoorOpen: true,
      cabinetBlocked: false, // Lemari sudah digeser rapi ke samping!
      showRosterAndExhaust: true,
      showHeroThermometer: true,
      showCoolBreeze: true,
      showTrappedHeat: false,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'bapak-s13a',
          role: 'bapak',
          position: [-0.42, 0, -0.45],
          rotationY: 0.2,
          mood: 'happy',
          armPose: 'idle',
          blush: true,
        },
      ],
      voLine: 'Jadi trik paling gampang tanpa renovasi mahal: buka jendela di dua sisi berlawanan,',
    },
    {
      id: 'S13b',
      act: 5,
      sequenceDurationInFrames: 111, // net 106f (2276..2382)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.35, 2.15, 4.45],
        camTo: [0.65, 2.05, 3.85],
        lookFrom: [0.15, 1.85, -1.6],
        lookTo: [0.85, 1.75, -1.6],
        fov: 48,
      },
      clockStartMin: 865,
      roomTempFrom: 27,
      roomAlertHot: false,
      rearDoorOpen: true,
      cabinetBlocked: false,
      showRosterAndExhaust: true,
      showHeroThermometer: false,
      showCoolBreeze: true,
      showTrappedHeat: false,
      sunbeam: true,
      actors: [
        {
          id: 'ibu-s13b',
          role: 'ibu',
          position: [-0.15, 0, -0.5],
          rotationY: 0.25,
          mood: 'happy',
          armPose: 'idle',
          blush: true,
        },
      ],
      voLine: 'lalu geser lemari besar ke dinding samping biar jalur angin plong.',
    },
    {
      id: 'S14',
      act: 5,
      sequenceDurationInFrames: 165, // net 160f (2382..2542)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.65, 2.85, 3.65],
        camTo: [1.15, 3.55, 1.55],
        lookFrom: [0.95, 3.45, -2.25],
        lookTo: [1.25, 3.65, -2.28],
        fov: 46,
      },
      clockStartMin: 870,
      roomTempFrom: 27,
      roomAlertHot: false,
      rearDoorOpen: true,
      cabinetBlocked: false,
      showRosterAndExhaust: true,
      showHeroThermometer: false,
      showCoolBreeze: true,
      showTrappedHeat: false,
      sunbeam: true,
      voLine:
        'Kalau bagian belakang mentok tembok tetangga, pasang satu exhaust fan kecil di atas untuk menyedot udara panas keluar.',
    },
    {
      id: 'S15',
      act: 5,
      sequenceDurationInFrames: 181, // net 176f (2542..2718)
      set: 'whiteboardVent',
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
          id: 'bapak-s15',
          role: 'bapak',
          position: [-0.82, 0, 0.25],
          rotationY: 0.28,
          scale: 0.85,
          mood: 'happy',
          armPose: 'celebrate',
          blush: true,
        },
        {
          id: 'ibu-s15',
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
        'Tambah gorden tipis warna terang dan tanaman kecil di depan jendela, suhu ruang bisa turun sampai empat derajat tanpa nyalain AC.',
    },
    {
      id: 'S16',
      act: 5,
      sequenceDurationInFrames: 167, // net 162f (2718..2880)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.55, 2.1, 4.85],
        camTo: [0.42, 2.05, 4.45],
        lookFrom: [0.0, 1.98, -1.2],
        lookTo: [0.15, 1.95, -1.2],
        fov: 48,
      },
      clockStartMin: 890,
      roomTempFrom: 27,
      roomAlertHot: false,
      rearDoorOpen: true,
      cabinetBlocked: false,
      showRosterAndExhaust: true,
      showHeroThermometer: true,
      showCoolBreeze: true,
      showTrappedHeat: false,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s16',
          role: 'bapak',
          position: [-0.32, 0, -0.45],
          rotationY: 0.18,
          mood: 'happy',
          armPose: 'holdTea',
          blush: true,
        },
        {
          id: 'ibu-s16',
          role: 'ibu',
          position: [0.75, 0, -0.48],
          rotationY: -0.22,
          mood: 'happy',
          armPose: 'holdTea',
          blush: true,
        },
      ],
      voLine: 'Sekarang ruang tamu terasa adem, udara mengalir segar, dan sekeluarga bisa santai tanpa kipas-kipas lagi.',
    },
    {
      id: 'S17',
      act: 5,
      sequenceDurationInFrames: 147, // net 142f (2880..3022)
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.35, 1.95, 3.85],
        camTo: [0.55, 1.78, 2.35],
        lookFrom: [0.55, 1.65, -1.1],
        lookTo: [0.62, 1.62, -1.4],
        fov: 46,
      },
      clockStartMin: 1020, // 17:00 sore hari!
      roomTempFrom: 27,
      roomTempTo: 34,
      roomAlertHot: true,
      rearDoorOpen: false, // Pintu belakang ditutup rapat lagi!
      cabinetBlocked: true,
      showHeroThermometer: false,
      showTrappedHeat: true,
      sunbeam: true,
      actors: [
        {
          id: 'keponakan-s17',
          role: 'keponakan',
          position: [0.58, 0, -0.85],
          rotationY: -0.15,
          scale: 0.9,
          mood: 'smug',
          armPose: 'idle',
          blush: true,
        },
      ],
      voLine: 'Kecuali pas sore hari, pintu belakang langsung ditutup rapat lagi, gara-gara takut nyamuk masuk.',
    },
    {
      id: 'S18',
      act: 5,
      sequenceDurationInFrames: 70, // net 70f (3022..3092) — SEAMLESS LOOP LOCK!
      set: 'livingRoom36',
      lighting: 'daylightInterior',
      camera: {
        preset: 'loopPullbackLock',
        camFrom: [0.35, 1.85, 2.75],
        camTo: EP3_LOOP_CAM,       // IDENTIK 100% dengan S01.camFrom!
        lookFrom: [0.25, 1.72, -0.6],
        lookTo: EP3_LOOP_LOOK,     // IDENTIK 100% dengan S01.lookFrom!
        fov: 48,
        lockFramesAtEnd: 32,       // 38f pullback cepat + 32f diam terkunci di f=0!
      },
      clockStartMin: 780,
      roomTempFrom: 34,
      roomAlertHot: true,
      rearDoorOpen: false,
      cabinetBlocked: true,
      showHeroThermometer: true,
      showTrappedHeat: true,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'bapak-s18',
          role: 'bapak',
          position: [0.52, 0, -0.35],
          rotationY: -0.22,
          mood: 'sweatHot',
          armPose: 'fanSelf',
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
    { id: 'e3-s01-heat', src: 'assets/ep03-rumah-pengap/sfx/heat_sizzle.mp3', startFrame: 12, durationInFrames: 26, volume: 0.24 },
    { id: 'e3-s02-creak', src: 'assets/ep03-rumah-pengap/sfx/window_creak.mp3', startFrame: 185, durationInFrames: 18, volume: 0.34 },
    { id: 'e3-s02-wind', src: 'assets/ep03-rumah-pengap/sfx/wind_breeze.mp3', startFrame: 205, durationInFrames: 55, volume: 0.24, fadeOutFrames: 10 },
    { id: 'e3-s03-heat', src: 'assets/ep03-rumah-pengap/sfx/heat_sizzle.mp3', startFrame: 342, durationInFrames: 28, volume: 0.28 },

    // Act 2
    { id: 'e3-s04-whip', src: 'assets/ep03-rumah-pengap/sfx/whoosh_whip.mp3', startFrame: 435, durationInFrames: 15, volume: 0.30 },
    { id: 'e3-s05-door', src: 'assets/ep03-rumah-pengap/sfx/door_slam.mp3', startFrame: 635, durationInFrames: 16, volume: 0.38 },
    { id: 'e3-s05-slide', src: 'assets/ep03-rumah-pengap/sfx/furniture_slide.mp3', startFrame: 715, durationInFrames: 26, volume: 0.34 },
    { id: 'e3-s06-stamp', src: 'assets/ep03-rumah-pengap/sfx/stamp_slam.mp3', startFrame: 869, durationInFrames: 15, volume: 0.46 },

    // Act 3
    { id: 'e3-s07-clock', src: 'assets/ep03-rumah-pengap/sfx/clock_fast.mp3', startFrame: 962, durationInFrames: 36, volume: 0.34 },
    { id: 'e3-s07-heat', src: 'assets/ep03-rumah-pengap/sfx/heat_sizzle.mp3', startFrame: 1035, durationInFrames: 28, volume: 0.30 },
    { id: 'e3-s08-dizzy', src: 'assets/ep03-rumah-pengap/sfx/dizzy_sting.mp3', startFrame: 1160, durationInFrames: 22, volume: 0.35 },

    // Act 4 (Blueprint Physics)
    { id: 'e3-s09-bp', src: 'assets/ep03-rumah-pengap/sfx/blueprint_unroll.mp3', startFrame: 1308, durationInFrames: 18, volume: 0.34 },
    { id: 'e3-s10b-stamp', src: 'assets/ep03-rumah-pengap/sfx/stamp_slam.mp3', startFrame: 1595, durationInFrames: 14, volume: 0.34 },
    { id: 'e3-s11a-wind', src: 'assets/ep03-rumah-pengap/sfx/wind_breeze.mp3', startFrame: 1710, durationInFrames: 60, volume: 0.30, fadeOutFrames: 10 },
    { id: 'e3-s11b-chime', src: 'assets/ep03-rumah-pengap/sfx/cool_chime.mp3', startFrame: 1865, durationInFrames: 20, volume: 0.34 },
    { id: 'e3-s12b-whip', src: 'assets/ep03-rumah-pengap/sfx/whoosh_whip.mp3', startFrame: 2055, durationInFrames: 15, volume: 0.30 },
    { id: 'e3-s12b-exhaust', src: 'assets/ep03-rumah-pengap/sfx/exhaust_hum.mp3', startFrame: 2080, durationInFrames: 52, volume: 0.28, fadeOutFrames: 10 },

    // Act 5 (Solution, Exhaust Fan, Whiteboard 10-Bubbles, Door Slam Twist & Loop!)
    { id: 'e3-s13a-creak', src: 'assets/ep03-rumah-pengap/sfx/window_creak.mp3', startFrame: 2188, durationInFrames: 18, volume: 0.34 },
    { id: 'e3-s13a-wind', src: 'assets/ep03-rumah-pengap/sfx/wind_breeze.mp3', startFrame: 2210, durationInFrames: 55, volume: 0.28, fadeOutFrames: 10 },
    { id: 'e3-s13b-slide', src: 'assets/ep03-rumah-pengap/sfx/furniture_slide.mp3', startFrame: 2296, durationInFrames: 26, volume: 0.36 },
    { id: 'e3-s14-exhaust', src: 'assets/ep03-rumah-pengap/sfx/exhaust_hum.mp3', startFrame: 2410, durationInFrames: 55, volume: 0.32, fadeOutFrames: 10 },
    { id: 'e3-s15-check', src: 'assets/ep03-rumah-pengap/sfx/marker_check.mp3', startFrame: 2552, durationInFrames: 10, volume: 0.38 },
    { id: 'e3-s15-b1', src: 'assets/ep03-rumah-pengap/sfx/bubble_pop.mp3', startFrame: 2560, durationInFrames: 8, volume: 0.28 },
    { id: 'e3-s15-b2', src: 'assets/ep03-rumah-pengap/sfx/bubble_pop.mp3', startFrame: 2572, durationInFrames: 8, volume: 0.28 },
    { id: 'e3-s15-b3', src: 'assets/ep03-rumah-pengap/sfx/bubble_pop.mp3', startFrame: 2582, durationInFrames: 8, volume: 0.28 },
    { id: 'e3-s15-b4', src: 'assets/ep03-rumah-pengap/sfx/bubble_pop.mp3', startFrame: 2594, durationInFrames: 8, volume: 0.28 },
    { id: 'e3-s15-b5', src: 'assets/ep03-rumah-pengap/sfx/bubble_pop.mp3', startFrame: 2602, durationInFrames: 8, volume: 0.30 },
    { id: 'e3-s16-chime', src: 'assets/ep03-rumah-pengap/sfx/cool_chime.mp3', startFrame: 2740, durationInFrames: 20, volume: 0.32 },
    { id: 'e3-s17-slam', src: 'assets/ep03-rumah-pengap/sfx/door_slam.mp3', startFrame: 2925, durationInFrames: 18, volume: 0.48 },
    { id: 'e3-s18-loop', src: 'assets/ep03-rumah-pengap/sfx/whoosh_whip.mp3', startFrame: 3024, durationInFrames: 16, volume: 0.34 },
  ],
};
