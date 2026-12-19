# DESAIN-S2 — Style Bible Season 2 "Tebak Dulu!"

Dokumen ini hanya berlaku untuk Season 2 (`ep013`–`ep024`). Season 1 tetap mengikuti `brief-stickman-explainer/DESAIN.md`.

## Arsitektur Kode (Season 1 tidak disentuh)

```
src/
├─ components/ExplainerComposition.tsx   ← Season 1 (dibekukan)
├─ scene3d/*                              ← Season 1 (dibekukan)
└─ s2/                                    ← Season 2
   ├─ s2.schema.ts                        ← tipe episode S2 + anchor waktu dari segmen VO
   ├─ S2Composition.tsx                   ← pilih gaya, render shot, kata kunci, transisi, audio
   ├─ shared/                             ← komponen dipakai semua gaya (timing, kata kunci)
   ├─ styles/gameIso/                     ← Gaya B: Rumah Sim
   ├─ styles/papercraft/                  ← Gaya A: Buku Pop-Up (menyusul ep014)
   ├─ styles/retroTv/                     ← Gaya C: Acara Minggu Pagi (menyusul ep015)
   └─ data/ep13-*.ts                      ← data episode
```

Dipakai bersama dengan Season 1 (hanya dibaca, tidak diubah): `scripts/elevenlabs-tts.mjs`, `ExplainerAudioMixer`, script mastering `-13.6 LUFS`.

## Aturan Bersama Semua Gaya

- **Timing otomatis dari VO:** shot ditempatkan dengan anchor ke segmen VO (`{ seg: 'S04', at: 0.5 }`), bukan angka frame manual.
- **Kata kunci:** 1–3 kata, muncul tepat saat diucapkan, tampil ±1,6 detik, maksimal 1 di layar. Area aman: 1240–1500 px dari atas (tidak menutupi wajah/HUD).
- **Kuis:** kartu A (kiri) dan B (kanan), hitung mundur 3-2-1, jawaban benar hijau + stempel "BENAR!", jawaban salah abu-abu + goyang.
- **Seamless loop:** frame terakhir = frame pertama (adegan & kamera sama), kalimat VO terakhir menggantung ke pertanyaan awal.
- **Audio:** VO -16.5 LUFS, BGM di bawah VO, master akhir `-13.6 LUFS` / True Peak ≤ -1 dBFS.

---

## Gaya B — "Rumah Sim" (Game Isometrik)

- **Kamera:** ortografis isometrik (tanpa perspektif), rumah dipotong seperti rumah boneka: 2 dinding belakang, tanpa atap.
- **Karakter:** "Voxel Buddy" — kepala & badan kotak, flat shading **tanpa outline tinta** (beda total dari stickman cel-shaded Season 1).
- **Palet:** latar mint `#BFF3E6` → langit `#8FD3FF`, lantai ubin krem/kayu, aksen kuning koin `#FFD43B`, merah boros `#FF5A5F`, hijau hemat `#2BD47D`.
- **HUD game (HTML di atas kanvas):** bar atas berisi Rupiah, kWh, dan hari; font piksel **Press Start 2P**, teks isi **Silkscreen**.
- **Elemen khas:** koin melayang "-Rp", notifikasi "QUEST", layar VERSUS dengan bar statistik, daftar quest dicentang.
- **Kata kunci:** teks piksel pop-up dengan bayangan blok, memantul.
- **Transisi:** pixel wipe 10 frame (grid kotak) di setiap pergantian shot.
- **Musik:** chiptune 8-bit (square + triangle bass) 132 BPM, C mayor.

## Gaya A — "Buku Pop-Up Kertas" (Papercraft) — *menyusul ep014*

- Lapisan kertas guntingan + tekstur karton kraft, gerak patah-patah 12fps, transisi balik halaman, kata kunci berupa label kertas tempel. Musik akustik petik + glockenspiel.

## Gaya C — "Acara Minggu Pagi" (Retro TV 90-an) — *menyusul ep015*

- Studio TV jadul, garis CRT, title card tebal, lower third "TANYA PAKAR", transisi ganti channel. Musik funk jingle TV.
