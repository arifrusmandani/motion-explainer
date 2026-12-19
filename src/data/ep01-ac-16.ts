import type { ExplainerEpisodeConfig } from './episode.schema';

// Pixel-identical Seamless Loop Camera Anchor (S01.camFrom === S17.camTo!)
const LOOP_CAM: [number, number, number] = [-0.25, 2.08, 5.15];
const LOOP_LOOK: [number, number, number] = [-0.15, 2.02, -1.5];

/**
 * Episode 1: Tips Rumah & Hemat Listrik
 * "Kenapa AC 16°C Tidak Bikin Kamar Lebih Cepat Dingin (Malah Bikin Listrik Jebol)?"
 *
 * - 24 Shot 3D Cel-Shaded Diorama (Total exact: 3002 frames = 100.07s @ 30fps)
 * - 23× Micro Cross-Dissolve 5 frame (167ms linear)
 * - 100% Diegetic In-World Typography (AC LED, Remote LCD, Meteran PLN, Tagihan, Diagram Blueprint, Papan Tips)
 * - Seamless Loop Match-Cut: S17 pullback lock (32f diam) menyambung sempurna ke S01 f=0!
 */
export const EP01_AC_16: ExplainerEpisodeConfig = {
  id: 'Ep01Ac16Derajat',
  title: 'Kenapa AC 16°C Tidak Bikin Kamar Lebih Cepat Dingin?',
  fps: 30,
  totalFrames: 3002,
  seamlessLoop: true,
  voSrc: 'assets/ep01-ac/vo.mp3',
  bgmSrc: 'assets/ep01-ac/bgm.mp3',
  shots: [
    // =========================================================================
    // ACT 1: HOOK KONTRAS & SETUP KAMAR (0.00s – 21.03s | f=0..631)
    // =========================================================================
    {
      id: 'S01',
      act: 1,
      sequenceDurationInFrames: 169, // net 164f (0..164)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: LOOP_CAM,
        camTo: [0.65, 2.15, 4.55],
        lookFrom: LOOP_LOOK,
        lookTo: [0.35, 2.05, -1.5],
        fov: 48,
      },
      acTemp: 16,
      acAlertHot: true,
      clockStartMin: 790,
      showHeroRemote: true,
      heroRemoteTempFrom: 16,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'bapak-s01',
          role: 'bapak',
          position: [0.55, 0, -0.35],
          rotationY: -0.25,
          mood: 'sweatHot',
          armPose: 'fanSelf',
          sweatDrop: true,
        },
      ],
      voLine:
        'Makin rendah angka di remote AC, bukan makin cepat kamar kamu dingin, tapi makin cepat token listrikmu habis.',
    },
    {
      id: 'S02a',
      act: 1,
      sequenceDurationInFrames: 105, // net 100f (164..264)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [0.85, 2.35, 5.4],
        camTo: [0.25, 2.1, 4.75],
        lookFrom: [0.2, 1.95, -1.0],
        lookTo: [0.25, 1.85, -0.6],
        fov: 48,
      },
      acTemp: 24,
      acAlertHot: false,
      clockStartMin: 795,
      showHeroRemote: false,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'bapak-s02a',
          role: 'bapak',
          position: [0.25, 0, -0.45],
          rotationY: -0.1,
          mood: 'sweatHot',
          armPose: 'fanSelf',
          sweatDrop: true,
        },
      ],
      voLine: 'Begini. Siang bolong pulang kerja, kamar terasa kayak oven.',
    },
    {
      id: 'S02b',
      act: 1,
      sequenceDurationInFrames: 99, // net 94f (264..358)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.25, 1.95, 3.6],
        camTo: [0.22, 1.88, 2.15],
        lookFrom: [0.25, 1.78, -0.45],
        lookTo: [0.25, 1.72, -0.45],
        fov: 46,
      },
      acTemp: 24,
      acAlertHot: false,
      clockStartMin: 796,
      showHeroRemote: false,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s02b',
          role: 'bapak',
          position: [0.25, 0, -0.45],
          rotationY: 0.05,
          mood: 'smug',
          armPose: 'pointRemote',
        },
      ],
      voLine: 'Refleks pertama hampir semua orang?',
    },
    {
      id: 'S02c',
      act: 1,
      sequenceDurationInFrames: 109, // net 104f (358..462)
      set: 'acRemoteClose',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.0, 2.15, 3.05],
        camTo: [0.0, 2.22, 2.28],
        lookFrom: [0.0, 2.15, -0.65],
        lookTo: [0.0, 2.2, -0.65],
        fov: 46,
      },
      heroRemoteTempFrom: 24,
      heroRemoteTempTo: 16,
      sunbeam: true,
      voLine: 'Langsung tekan tombol turun sampai mentok, enam belas derajat.',
    },
    {
      id: 'S03',
      act: 1,
      sequenceDurationInFrames: 174, // net 169f (462..631)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'craneTilt',
        camFrom: [0.35, 2.35, 3.3],
        camTo: [0.35, 3.45, 2.25],
        lookFrom: [0.35, 2.95, -2.0],
        lookTo: [0.35, 3.42, -2.1],
        fov: 46,
      },
      acTemp: 16,
      acAlertHot: true,
      clockStartMin: 798,
      showHeroRemote: true,
      heroRemoteTempFrom: 16,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s03',
          role: 'bapak',
          position: [0.35, 0, -0.5],
          mood: 'happy',
          armPose: 'pointRemote',
          headPitch: -0.35,
          blush: true,
        },
      ],
      voLine:
        'Logikanya terdengar masuk akal. Angka lebih kecil, berarti angin yang keluar lebih dingin dan lebih ngebut.',
    },

    // =========================================================================
    // ACT 2: KONTRAS FAKTA & KOMPRESOR LEMBUR (21.03s – 39.73s | f=631..1192)
    // =========================================================================
    {
      id: 'S04',
      act: 2,
      sequenceDurationInFrames: 172, // net 167f (631..798)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'whipPanLand',
        camFrom: [-1.4, 2.2, 4.1],
        camTo: [0.45, 1.95, 3.1],
        lookFrom: [-0.8, 2.2, -1.6],
        lookTo: [0.35, 1.75, -0.45],
        fov: 46,
      },
      acTemp: 16,
      acAlertHot: true,
      clockStartMin: 802,
      showHeroRemote: true,
      heroRemoteTempFrom: 16,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s04',
          role: 'bapak',
          position: [0.35, 0, -0.45],
          rotationY: -0.1,
          mood: 'neutral',
          moodAfter: { atLocalFrame: 42, mood: 'shock' },
          armPose: 'pointRemote',
          sweatDrop: true,
        },
      ],
      voLine:
        'Padahal, mau kamu setel enam belas atau dua puluh lima derajat, suhu angin yang keluar dari lubang AC itu sama persis.',
    },
    {
      id: 'S05a',
      act: 2,
      sequenceDurationInFrames: 99, // net 94f (798..892)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-1.15, 3.45, 1.85],
        camTo: [-0.35, 2.25, 4.15],
        lookFrom: [-1.18, 3.55, -2.3],
        lookTo: [0.1, 2.15, -1.2],
        fov: 48,
      },
      acTemp: 16,
      acAlertHot: true,
      clockStartMin: 800,
      clockEndMin: 860, // Jam dinding berputar 1 jam penuh!
      showHeroRemote: true,
      heroRemoteTempFrom: 16,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s05a',
          role: 'bapak',
          position: [0.45, 0, -0.5],
          mood: 'happy',
          armPose: 'idle',
        },
      ],
      voLine: 'Satu jam berlalu. Kamar baru terasa sejuk di sekitar dua puluh empat derajat.',
    },
    {
      id: 'S05b',
      act: 2,
      sequenceDurationInFrames: 109, // net 104f (892..996)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.35, 3.4, 2.6],
        camTo: [0.35, 3.55, 1.2],
        lookFrom: [0.35, 3.52, -2.1],
        lookTo: [0.35, 3.55, -2.1],
        fov: 46,
      },
      acTemp: 16,
      acAlertHot: true,
      acVibrate: true,
      clockStartMin: 860,
      showHeroRemote: false,
      voLine: 'Tapi AC tidak berhenti.',
    },
    {
      id: 'S06a',
      act: 2,
      sequenceDurationInFrames: 103, // net 98f (996..1094)
      set: 'outdoorAc',
      lighting: 'brightExterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.9, 2.35, 4.3],
        camTo: [0.35, 2.45, 3.7],
        lookFrom: [0, 2.35, -0.9],
        lookTo: [0, 2.4, -0.9],
        fov: 48,
      },
      dofLeafCorner: 'bottomRight',
      voLine: 'Di luar rumah, mesin kompresornya terus kerja lembur seratus persen,',
    },
    {
      id: 'S06b',
      act: 2,
      sequenceDurationInFrames: 103, // net 98f (1094..1192)
      set: 'outdoorAc',
      lighting: 'brightExterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.25, 2.45, 3.55],
        camTo: [-0.05, 2.48, 2.15],
        lookFrom: [0, 2.4, -0.9],
        lookTo: [0, 2.42, -0.9],
        fov: 46,
      },
      dofLeafCorner: 'topLeft',
      voLine: 'mengejar angka enam belas yang nyaris mustahil tercapai di iklim tropis.',
    },

    // =========================================================================
    // ACT 3: AKIBAT METERAN NYANYI & TAGIHAN JEBOL (39.73s – 50.67s | f=1192..1520)
    // =========================================================================
    {
      id: 'S07',
      act: 3,
      sequenceDurationInFrames: 155, // net 150f (1192..1342)
      set: 'plnMeterClose',
      lighting: 'daylightInterior',
      camera: {
        preset: 'craneTilt',
        camFrom: [0.0, 2.65, 2.85],
        camTo: [0.0, 2.15, 2.15],
        lookFrom: [0.0, 2.35, -1.35],
        lookTo: [0.0, 2.22, -1.35],
        fov: 46,
      },
      meterKwhFrom: 48.0,
      meterKwhTo: 3.2,
      meterAlarm: true,
      meterStampAtFrame: 92, // Stempel merah BOROS! menghantam!
      sunbeam: true,
      voLine: 'Hasilnya? Belum akhir bulan, meteran listrik di dinding sudah mulai nyanyi duluan.',
    },
    {
      id: 'S08',
      act: 3,
      sequenceDurationInFrames: 183, // net 178f (1342..1520)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.65, 1.95, 3.8],
        camTo: [0.25, 1.9, 2.95],
        lookFrom: [0.0, 1.65, -0.3],
        lookTo: [0.15, 1.68, -0.35],
        fov: 48,
      },
      acTemp: 16,
      acAlertHot: true,
      clockStartMin: 900,
      showHeroRemote: false,
      showPlnMeterOnWall: true,
      meterKwhFrom: 3.2,
      meterAlarm: true,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s08',
          role: 'bapak',
          position: [-0.28, 0, -0.35],
          rotationY: 0.15,
          mood: 'shock',
          moodAfter: { atLocalFrame: 48, mood: 'dizzy' }, // Mata spiral pusing!
          armPose: 'holdBill',
          sweatDrop: true,
        },
        {
          id: 'ibu-s08',
          role: 'ibu',
          position: [0.68, 0, -0.45],
          rotationY: -0.3,
          mood: 'smug',
          armPose: 'idle',
        },
      ],
      voLine:
        'Pas tagihan datang, Bapak langsung pusing tujuh keliling. Lho, kemarin perasaan cuma nyalain AC doang?',
    },

    // =========================================================================
    // ACT 4: MODE BLUEPRINT X-RAY TEKNIS (50.67s – 77.47s | f=1520..2324)
    // =========================================================================
    {
      id: 'S09',
      act: 4,
      sequenceDurationInFrames: 120, // net 115f (1520..1635)
      set: 'blueprintXray',
      lighting: 'blueprintXray',
      blueprintMode: 'intro',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [-0.2, 2.25, 5.2],
        camTo: [0.0, 2.38, 4.15],
        lookFrom: [0.0, 2.3, -1.6],
        lookTo: [0.0, 2.38, -1.6],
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
      voLine: 'Kok bisa begitu? Mari kita intip cara kerja AC yang sebenarnya.',
    },
    {
      id: 'S10',
      act: 4,
      sequenceDurationInFrames: 179, // net 174f (1635..1809)
      set: 'blueprintXray',
      lighting: 'blueprintXray',
      blueprintMode: 'thermostat',
      camera: {
        preset: 'steadyObserve',
        camFrom: [0.05, 2.45, 4.45],
        camTo: [-0.05, 2.48, 3.95],
        lookFrom: [0.0, 2.48, -1.65],
        lookTo: [0.0, 2.48, -1.65],
        fov: 48,
      },
      actors: [
        {
          id: 'teknisi-s10',
          role: 'teknisi',
          position: [-0.92, 0, -0.2],
          rotationY: 0.32,
          scale: 0.82,
          mood: 'neutral',
          armPose: 'pointBoard',
        },
      ],
      voLine:
        'Angka di remote itu bukan pedal gas untuk mendinginkan lebih cepat. Angka itu adalah garis finis buat sensor suhu.',
    },
    {
      id: 'S11a',
      act: 4,
      sequenceDurationInFrames: 131, // net 126f (1809..1935)
      set: 'blueprintXray',
      lighting: 'blueprintXray',
      blueprintMode: 'save25',
      blueprintProgressRange: [0.0, 0.56],
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.25, 2.75, 4.4],
        camTo: [0.1, 2.5, 4.0],
        lookFrom: [0.0, 2.65, -1.65],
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
      voLine:
        'Kalau kamu setel dua puluh lima derajat, begitu kamar menyentuh dua puluh lima, sensor bilang cukup.',
    },
    {
      id: 'S11b',
      act: 4,
      sequenceDurationInFrames: 130, // net 125f (1935..2060)
      set: 'blueprintXray',
      lighting: 'blueprintXray',
      blueprintMode: 'save25',
      blueprintProgressRange: [0.56, 1.0],
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.15, 2.25, 4.25],
        camTo: [0.22, 2.02, 3.35],
        lookFrom: [0.1, 2.05, -1.65],
        lookTo: [0.12, 1.92, -1.65],
        fov: 48,
      },
      voLine: 'Kompresor istirahat, dan listrik langsung turun drastis.',
    },
    {
      id: 'S12a',
      act: 4,
      sequenceDurationInFrames: 137, // net 132f (2060..2192)
      set: 'blueprintXray',
      lighting: 'blueprintXray',
      blueprintMode: 'burn16',
      blueprintProgressRange: [0.0, 0.56],
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.2, 2.65, 4.4],
        camTo: [0.15, 2.45, 4.0],
        lookFrom: [0.0, 2.55, -1.65],
        lookTo: [0.0, 2.42, -1.65],
        fov: 48,
      },
      actors: [
        {
          id: 'teknisi-s12a',
          role: 'teknisi',
          position: [-0.95, 0, -0.25],
          rotationY: 0.35,
          scale: 0.8,
          mood: 'shock',
          armPose: 'pointBoard',
          sweatDrop: true,
        },
      ],
      voLine: 'Sebaliknya, kalau disetel enam belas derajat, garis finisnya kejauhan.',
    },
    {
      id: 'S12b',
      act: 4,
      sequenceDurationInFrames: 137, // net 132f (2192..2324)
      set: 'blueprintXray',
      lighting: 'blueprintXray',
      blueprintMode: 'burn16',
      blueprintProgressRange: [0.56, 1.0],
      camera: {
        preset: 'whipPanLand',
        camFrom: [0.5, 2.55, 4.35],
        camTo: [0.0, 1.85, 3.55],
        lookFrom: [0.25, 2.35, -1.65],
        lookTo: [0.0, 1.78, -1.65],
        fov: 48,
      },
      voLine:
        'Kompresor tidak pernah istirahat sampai pagi, ibarat mobil digas penuh terus di jalan macet.',
    },

    // =========================================================================
    // ACT 5: SOLUSI PRAKTIS, PAPAN TIPS & SEAMLESS LOOP (77.47s – 100.07s)
    // =========================================================================
    {
      id: 'S13',
      act: 5,
      sequenceDurationInFrames: 183, // net 178f (2324..2502)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'craneTilt',
        camFrom: [0.15, 1.55, 5.1],
        camTo: [0.15, 2.35, 4.45],
        lookFrom: [0.15, 1.65, -1.0],
        lookTo: [0.15, 2.25, -1.4],
        fov: 48,
      },
      acTemp: 25,
      acAlertHot: false,
      clockStartMin: 915,
      showHeroRemote: true,
      heroRemoteTempFrom: 25,
      showStandingFan: true,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'bapak-s13',
          role: 'bapak',
          position: [-0.55, 0, -0.55],
          rotationY: 0.25,
          mood: 'happy',
          armPose: 'idle',
          blush: true,
        },
        {
          id: 'ibu-s13',
          role: 'ibu',
          position: [0.95, 0, -0.55],
          rotationY: -0.25,
          mood: 'happy',
          armPose: 'idle',
          blush: true,
        },
      ],
      voLine:
        'Jadi trik paling gampang di rumah, setel saja AC di dua puluh empat atau dua puluh lima derajat, lalu nyalakan kipas angin pelan.',
    },
    {
      id: 'S14a',
      act: 5,
      sequenceDurationInFrames: 85, // net 80f (2502..2582)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [0.15, 1.55, 2.65],
        camTo: [0.15, 1.45, 1.65],
        lookFrom: [0.15, 1.32, -0.55],
        lookTo: [0.15, 1.36, -0.55],
        fov: 46,
      },
      acTemp: 25,
      acAlertHot: false,
      showHeroRemote: false,
      showStandingFan: true,
      sunbeam: true,
      voLine: 'Kipas cuma butuh empat puluh watt, tapi bikin sirkulasi udara dingin merata jauh lebih cepat,',
    },
    {
      id: 'S14b',
      act: 5,
      sequenceDurationInFrames: 116, // net 111f (2582..2693)
      set: 'whiteboardTips',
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
          id: 'bapak-s14b',
          role: 'bapak',
          position: [-0.82, 0, 0.25],
          rotationY: 0.28,
          scale: 0.85,
          mood: 'happy',
          armPose: 'celebrate',
          blush: true,
        },
        {
          id: 'ibu-s14b',
          role: 'ibu',
          position: [0.82, 0, 0.25],
          rotationY: -0.28,
          scale: 0.85,
          mood: 'happy',
          armPose: 'celebrate',
          blush: true,
        },
      ],
      voLine: 'dan listrik bisa hemat sampai tiga puluh persen.',
    },
    {
      id: 'S15',
      act: 5,
      sequenceDurationInFrames: 138, // net 133f (2693..2826)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'smoothTruck',
        camFrom: [-0.55, 2.1, 4.85],
        camTo: [0.45, 2.05, 4.45],
        lookFrom: [0.0, 2.0, -1.2],
        lookTo: [0.15, 1.98, -1.2],
        fov: 48,
      },
      acTemp: 25,
      acAlertHot: false,
      clockStartMin: 930,
      showHeroRemote: true,
      heroRemoteTempFrom: 25,
      showStandingFan: true,
      showPlnMeterOnWall: true,
      meterKwhFrom: 84.5,
      meterAlarm: false,
      sunbeam: true,
      actors: [
        {
          id: 'bapak-s15',
          role: 'bapak',
          position: [-0.4, 0, -0.45],
          rotationY: 0.18,
          mood: 'happy',
          armPose: 'holdTea',
          blush: true,
        },
        {
          id: 'ibu-s15',
          role: 'ibu',
          position: [0.85, 0, -0.5],
          rotationY: -0.22,
          mood: 'happy',
          armPose: 'holdTea',
          blush: true,
        },
      ],
      voLine: 'Sekarang kamar tetap adem, kompresor awet, dan meteran listrik akhirnya diam tenang.',
    },
    {
      id: 'S16',
      act: 5,
      sequenceDurationInFrames: 111, // net 106f (2826..2932)
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'dramaticDollyIn',
        camFrom: [-0.65, 1.85, 3.65],
        camTo: [-0.45, 1.72, 2.25],
        lookFrom: [-0.38, 1.55, -0.25],
        lookTo: [-0.35, 1.58, -0.25],
        fov: 46,
      },
      acTemp: 16,
      acAlertHot: true,
      clockStartMin: 790,
      showHeroRemote: true,
      heroRemoteTempFrom: 25,
      heroRemoteTempTo: 16,
      sunbeam: true,
      actors: [
        {
          id: 'keponakan-s16',
          role: 'keponakan',
          position: [-0.35, 0, -0.25],
          rotationY: 0.18,
          scale: 0.88,
          mood: 'smug',
          armPose: 'sneakyRemote',
          blush: true,
        },
      ],
      voLine: 'Kecuali pas keponakan datang main, terus diam-diam ambil remote lagi.',
    },
    {
      id: 'S17',
      act: 5,
      sequenceDurationInFrames: 70, // net 70f (2932..3002) — NO dissolve out, SEAMLESS LOOP!
      set: 'bedroomMain',
      lighting: 'daylightInterior',
      camera: {
        preset: 'loopPullbackLock',
        camFrom: [-0.45, 1.85, 2.65],
        camTo: LOOP_CAM,       // IDENTIK 100% dengan S01.camFrom!
        lookFrom: [-0.3, 1.75, -0.45],
        lookTo: LOOP_LOOK,     // IDENTIK 100% dengan S01.lookFrom!
        fov: 48,
        lockFramesAtEnd: 32,   // 38f pullback cepat + 32f diam terkunci di match-frame f=0!
      },
      acTemp: 16,
      acAlertHot: true,
      clockStartMin: 790,
      showHeroRemote: true,
      heroRemoteTempFrom: 16,
      sunbeam: true,
      dofLeafCorner: 'bottomRight',
      actors: [
        {
          id: 'bapak-s17',
          role: 'bapak',
          position: [0.55, 0, -0.35],
          rotationY: -0.25,
          mood: 'sweatHot',
          armPose: 'fanSelf',
          sweatDrop: true,
        },
      ],
      voLine: 'Soalnya di rumah ini, aturannya...',
    },
  ],

  // =========================================================================
  // 28 FRAME-EXACT FOLEY & COMIC SFX CUES (Bus 3)
  // =========================================================================
  sfxCues: [
    // Act 1
    { id: 'sfx-s01-hum', src: 'assets/ep01-ac/sfx/ac_hum.mp3', startFrame: 8, durationInFrames: 65, volume: 0.24, fadeOutFrames: 12 },
    { id: 'sfx-s02c-beep1', src: 'assets/ep01-ac/sfx/ac_beep.mp3', startFrame: 374, durationInFrames: 10, volume: 0.36 },
    { id: 'sfx-s02c-beep2', src: 'assets/ep01-ac/sfx/ac_beep.mp3', startFrame: 396, durationInFrames: 10, volume: 0.36 },
    { id: 'sfx-s02c-beep3', src: 'assets/ep01-ac/sfx/ac_beep.mp3', startFrame: 418, durationInFrames: 12, volume: 0.40 },
    { id: 'sfx-s03-hum', src: 'assets/ep01-ac/sfx/ac_hum.mp3', startFrame: 472, durationInFrames: 66, volume: 0.26, fadeOutFrames: 12 },

    // Act 2
    { id: 'sfx-s04-whip', src: 'assets/ep01-ac/sfx/whoosh_whip.mp3', startFrame: 632, durationInFrames: 16, volume: 0.32 },
    { id: 'sfx-s04-pop', src: 'assets/ep01-ac/sfx/thermo_pop.mp3', startFrame: 673, durationInFrames: 12, volume: 0.34 },
    { id: 'sfx-s05a-clock', src: 'assets/ep01-ac/sfx/clock_fast.mp3', startFrame: 804, durationInFrames: 42, volume: 0.34 },
    { id: 'sfx-s05b-hum', src: 'assets/ep01-ac/sfx/fan_spin.mp3', startFrame: 900, durationInFrames: 72, volume: 0.26, fadeOutFrames: 12 },
    { id: 'sfx-s06a-roar', src: 'assets/ep01-ac/sfx/fan_spin.mp3', startFrame: 1002, durationInFrames: 72, volume: 0.38, fadeOutFrames: 10 },
    { id: 'sfx-s06b-roar', src: 'assets/ep01-ac/sfx/fan_spin.mp3', startFrame: 1100, durationInFrames: 72, volume: 0.42, fadeOutFrames: 12 },

    // Act 3 (Iconic PLN Token Alarm + BOROS Stamp + Dizzy Bapak!)
    { id: 'sfx-s07-pln', src: 'assets/ep01-ac/sfx/meteran_beep.mp3', startFrame: 1218, durationInFrames: 50, volume: 0.42 },
    { id: 'sfx-s07-stamp', src: 'assets/ep01-ac/sfx/stamp_slam.mp3', startFrame: 1284, durationInFrames: 15, volume: 0.46 },
    { id: 'sfx-s08-dizzy', src: 'assets/ep01-ac/sfx/dizzy_sting.mp3', startFrame: 1390, durationInFrames: 22, volume: 0.35 },

    // Act 4 (Blueprint X-Ray Physics)
    { id: 'sfx-s09-bp', src: 'assets/ep01-ac/sfx/blueprint_unroll.mp3', startFrame: 1524, durationInFrames: 18, volume: 0.36 },
    { id: 'sfx-s10-pop', src: 'assets/ep01-ac/sfx/thermo_pop.mp3', startFrame: 1685, durationInFrames: 12, volume: 0.30 },
    { id: 'sfx-s11a-click', src: 'assets/ep01-ac/sfx/compressor_click.mp3', startFrame: 1875, durationInFrames: 12, volume: 0.45 },
    { id: 'sfx-s11b-save', src: 'assets/ep01-ac/sfx/coin_save.mp3', startFrame: 1975, durationInFrames: 20, volume: 0.34 },
    { id: 'sfx-s12a-roar', src: 'assets/ep01-ac/sfx/fan_spin.mp3', startFrame: 2078, durationInFrames: 68, volume: 0.28, fadeOutFrames: 10 },
    { id: 'sfx-s12b-whip', src: 'assets/ep01-ac/sfx/whoosh_whip.mp3', startFrame: 2194, durationInFrames: 16, volume: 0.30 },
    { id: 'sfx-s12b-stamp', src: 'assets/ep01-ac/sfx/stamp_slam.mp3', startFrame: 2258, durationInFrames: 15, volume: 0.38 },

    // Act 5 (Solution, Whiteboard 10-Bubble Barrage, Sneaky Kid & Loop Whoosh!)
    { id: 'sfx-s13-beep', src: 'assets/ep01-ac/sfx/ac_beep.mp3', startFrame: 2348, durationInFrames: 10, volume: 0.30 },
    { id: 'sfx-s14a-hum', src: 'assets/ep01-ac/sfx/ac_hum.mp3', startFrame: 2508, durationInFrames: 60, volume: 0.25, fadeOutFrames: 10 },
    { id: 'sfx-s14b-check', src: 'assets/ep01-ac/sfx/marker_check.mp3', startFrame: 2596, durationInFrames: 10, volume: 0.38 },
    { id: 'sfx-s14b-b1', src: 'assets/ep01-ac/sfx/bubble_pop.mp3', startFrame: 2606, durationInFrames: 8, volume: 0.28 },
    { id: 'sfx-s14b-b2', src: 'assets/ep01-ac/sfx/bubble_pop.mp3', startFrame: 2617, durationInFrames: 8, volume: 0.28 },
    { id: 'sfx-s14b-b3', src: 'assets/ep01-ac/sfx/bubble_pop.mp3', startFrame: 2627, durationInFrames: 8, volume: 0.28 },
    { id: 'sfx-s14b-b4', src: 'assets/ep01-ac/sfx/bubble_pop.mp3', startFrame: 2638, durationInFrames: 8, volume: 0.28 },
    { id: 'sfx-s14b-b5', src: 'assets/ep01-ac/sfx/bubble_pop.mp3', startFrame: 2646, durationInFrames: 8, volume: 0.30 },
    { id: 'sfx-s15-save', src: 'assets/ep01-ac/sfx/coin_save.mp3', startFrame: 2710, durationInFrames: 20, volume: 0.32 },
    { id: 'sfx-s16-beep1', src: 'assets/ep01-ac/sfx/ac_beep.mp3', startFrame: 2875, durationInFrames: 10, volume: 0.36 },
    { id: 'sfx-s16-beep2', src: 'assets/ep01-ac/sfx/ac_beep.mp3', startFrame: 2895, durationInFrames: 10, volume: 0.38 },
    { id: 'sfx-s17-loop', src: 'assets/ep01-ac/sfx/whoosh_whip.mp3', startFrame: 2934, durationInFrames: 16, volume: 0.34 },
  ],
};
