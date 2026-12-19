# Remotion Stickman Explainer (3D Toon Diorama Template)

Template produksi video vertikal (`1080×1920 @ 30fps`) reusable berbasis **Remotion 4.x + Three.js (`@remotion/three`)**, dibangun langsung dari style bible [`../brief-stickman-explainer/DESAIN.md`](../brief-stickman-explainer/DESAIN.md).

## 📌 Status Produksi Terakhir
- **Terakhir selesai di-generate:** **`ep020`** (*Cara Mencairkan Daging Beku yang Lebih Aman*)
- **Season 1 (`ep001`–`ep012`):** ✅ **12 / 12 selesai** (lihat daftar di [`ide-episode.md`](./ide-episode.md))
- **Season 2 (`ep013`–`ep024`):** ✅ **8 / 12 selesai** (`ep013`–`ep020`), tersisa **`ep021`–`ep024`** (lihat checklist di [`ide-episode-s2.md`](./ide-episode-s2.md))
- **Sample Video di Repo:** `out/ep013 - Mana Lebih Boros Listrik Magic Com Mode Hangat Seharian atau Setrika 1 Jam #shorts #hematlistrik #tipsrumah.mp4`

## Fitur Gaya Utama
- **3D Cel-Shaded Diorama Cerah** + garis tepi *inverted-hull* plum-espresso `#160813` + tekstur prosedural plester semen, papan kayu, batik emas, beton luar, dan grid *Blueprint X-Ray*.
- **100% Teks Diegetik (*In-World Typography*)**: LED Unit AC (`16°C` / `25°C`), layar LCD remote, Meteran Token PLN, kertas tagihan listrik, diagram *Blueprint X-Ray*, hingga Papan Tulis Tips dengan 10 balon pastel beruntun.
- **Universal `5f` Linear Micro Cross-Dissolve** (`167ms`) di setiap pergantian shot + **6 Preset Kamera 3D** (`smoothTruck`, `dramaticDollyIn`, `whipPanLand`, `craneTilt`, `steadyObserve`, `loopPullbackLock`).
- **Seamless Loop Match-Cut**: Shot penutup terkunci diam `32f` tepat pada koordinat kamera `frame 0`.
- **Audio 3-Bus**: VO dominan (`1.0`), BGM pentatonik C-Mayor minimalis (`0.085`), dan 30+ cue Foley/Comic SFX sinkron frame.

## Episode Tersedia
- **`Ep01Ac16Derajat`** — *Tips Rumah & Hemat Listrik: "Kenapa AC 16°C Tidak Bikin Kamar Lebih Cepat Dingin (Malah Bikin Listrik Jebol)?"* (`24 shot`, `100.07s / 3002f`, VO pria `id-ID-ArdiNeural`, *seamless loop*).
- **`Ep02BocorHalus`** — *Keuangan Rumah Tangga: "Kenapa Uang Belanja Selalu Habis Padahal Tidak Beli Barang Mahal?"* (`25 shot`, `110.97s / 3329f`, VO wanita `id-ID-GadisNeural`, *seamless loop*).
- **`Ep03RumahPengap`** — *Desain & Kenyamanan Rumah: "Kenapa Rumah Tipe 36 Terasa Pengap Padahal Punya Banyak Jendela?"* (`22 shot`, `103.07s / 3092f`, VO pria `id-ID-ArdiNeural`, *seamless loop*).
- **`Ep04AnakMelawan`** — *Keluarga & Parenting (Dynamic Motion Edition): "Kenapa Makin Sering Dilarang, Anak Justru Makin Melawan?"* (`21 shot`, `91.87s / 2756f`, VO wanita `id-ID-GadisNeural`, locomotion aktif + polar 3D orbit + Dutch-angle POV + Vintage 1966 Lab + pegas 3D + kartu flip 180°, *seamless loop*).
- **`Ep05KulkasKosong`** — *Dapur & Hemat Listrik (ElevenLabs `eleven_v4` Liam Edition): "Kenapa Kulkas Kosong Justru Lebih Boros Listrik daripada Kulkas Terisi Penuh?"* (`23 shot`, `107.60s / 3228f`, VO pria energik ElevenLabs **Liam**, kamera POV dari dalam kulkas + pintu berengsel 3D + air terjun kabut dingin + komparasi 3D *Kosong 10% vs Ideal 75%* + twist tengah malam, *seamless loop*).
- **`Ep06GratisOngkir`** — *Keuangan Rumah Tangga (ElevenLabs `eleven_v4` Jessica Edition): "Kenapa Promo Gratis Ongkir Justru Bikin Belanja Bulanan Membengkak 2 Kali Lipat?"* (`22 shot`, `109.13s / 3274f`, VO wanita ceria ElevenLabs **Jessica**, timbangan kuningan 3D menghentak + kereta belanja 3D menggelinding di bawah halo `Rp 0 GRATIS!` + perbandingan struk 3D + twist obeng Bapak, *seamless loop*).
- **`Ep07SponsDapur`** — *Dapur & Kebersihan Rumah (ElevenLabs `eleven_v4` Liam Edition): "Kenapa Spons Cuci Piring di Dapur Lebih Kotor daripada Dudukan Toilet?"* (`21 shot`, `113.20s / 3396f`, VO pria energik ElevenLabs **Liam**, wastafel dapur keramik 3D + zoom mikroskop 1000× gua pori spons dengan 10 bakteri kartun 3D + komparasi Toilet vs Spons 200.000× + uap 100°C + twist helm motor Bapak, *seamless loop*).
- **`Ep08MembentakAnak`** — *Parenting & Psikologi Keluarga (ElevenLabs `eleven_v4` Jessica Edition): "Kenapa Membentak Anak Saat Salah Justru Bikin Dia Susah Belajar dari Kesalahannya?"* (`21 shot`, `112.63s / 3379f`, VO wanita ceria ElevenLabs **Jessica**, ruang belajar tumpahan jus + saklar listrik otak 3D *Alarm Amygdala ON / Logika Prefrontal OFF* + bola napas 4 detik *Co-Regulation* + twist kopi tumpah Bapak, *seamless loop*).
- **`Ep09ColokanTumpuk`** — *Keamanan Listrik Rumah (ElevenLabs `eleven_v4` Liam Edition): "Kenapa Colokan Tumpuk di Satu Stopkontak Bisa Memicu Kebakaran Meski Listrik Tidak Jeglek?"* (`21 shot`, `121.50s / 3645f`, VO pria energik ElevenLabs **Liam**, menara T-steker bergoyang + X-Ray kabel tembaga membara >300°C & MCB 10A diam ON + stopkontak SNI terminal kuningan + twist 3 adapter Bapak, *seamless loop*).
- **`Ep10TidurTerang`** — *Kesehatan & Tidur Keluarga (ElevenLabs `eleven_v4` Jessica Edition): "Kenapa Tidur 8 Jam di Kamar Terang Tetap Bikin Bangun Badan Remuk?"* (`22 shot`, `120.77s / 3623f`, VO wanita ceria ElevenLabs **Jessica**, transisi pencahayaan kamar *Cool White LED → Warm Amber*, tangki Melatonin 3D & grafik ombak *Light vs Deep Sleep* + twist cahaya HP 100% Bapak di balik selimut, *seamless loop*).
- **`Ep11ApiKompor`** — *Dapur & Gas/Memasak (ElevenLabs `eleven_v4` Liam Edition): "Kenapa Api Kompor Warna Oranye Bikin Gas Cepat Habis dan Panci Gosong?"* (`22 shot`, `128.77s / 3863f`, VO pria energik ElevenLabs **Liam**, dapur kompor gas + tabung gas melon 3kg + nyala api 3D Oranye vs Biru tajam + X-Ray lubang burner mampet ~1000°C vs ~1900°C + twist telur gosong Bapak, *seamless loop*).

## Perintah Utama
```bash
# Jalankan preview interaktif Remotion Studio
npm start

# Cek TypeScript
npm run typecheck

# Render frame preview
npm run still:ep1

# Render video final MP4 1080x1920 @ 30fps
npm run render:ep1
```

## Cara Menambah Episode Baru
1. Buat file baru di `src/data/ep02-<topik>.ts` mengikuti interface `ExplainerEpisodeConfig` di `src/data/episode.schema.ts`.
2. Simpan `vo.mp3`, `bgm.mp3`, dan `sfx/*.mp3` di `public/assets/ep02-<topik>/`.
3. Daftarkan `<Composition>` baru di `src/Root.tsx`.
