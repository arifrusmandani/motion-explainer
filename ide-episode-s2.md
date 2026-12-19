# Ide Episode — Season 2 "Tebak Dulu!"

Season 2 serial *Sains & Rahasia Rumah Tangga Indonesia* (`1080×1920 @ 30fps`, seamless loop).
Season 1 (`ep001`–`ep012`, gaya Diorama 3D Cel-Shaded) **tidak diubah** dan tetap bisa dipakai lagi — snapshot ada di `archive/season-1-final-src.zip`, kodenya tetap di `src/scene3d/` + `src/components/ExplainerComposition.tsx`.

Aturan visual lengkap: [`DESAIN-S2.md`](./DESAIN-S2.md).

> **📌 Catatan Progres Terakhir (Update 19 Des 2026):**
> - **Terakhir selesai di-generate:** **`ep020`** (*Cara Mencairkan Daging Beku yang Lebih Aman: Direndam di Wastafel atau Ditaruh di Kulkas Semalam?*).
> - **Progres total:** **20 / 24 episode selesai** (`ep001`–`ep012` Season 1 + `ep013`–`ep020` Season 2).
> - **Episode berikutnya:** **`ep021`** (Gaya C "Acara Minggu Pagi" • VO Charlie — *Baterai HP Lebih Awet: Dicas 100% Semalaman vs Dijaga 20–80%*).

---

## Apa yang Berbeda dari Season 1

| Aspek | Season 1 | Season 2 |
|---|---|---|
| Gaya visual | 1 gaya: Diorama 3D cel-shaded | **3 gaya bergilir**, satu gaya per pilar topik |
| Format cerita | Narator menjelaskan | **"Tebak Dulu!"** — kuis 2 pilihan, hitung mundur, lalu dibongkar |
| Teks di layar | 100% diegetik, tanpa subtitle | Diegetik **+ kata kunci muncul satu per satu** (bukan subtitle penuh) |
| Suara | Liam (ganjil) & Jessica (genap) | Satu suara khas per gaya: **Laura**, **Alice**, **Charlie** |
| Durasi | 98–128 detik | **75–95 detik** (lebih padat untuk Reels) |
| Transisi | Cross-dissolve 5 frame | Transisi khas per gaya (pixel wipe / balik halaman / ganti channel) |

---

## 3 Gaya × 3 Pilar (bergilir B → A → C)

| Gaya | Pilar Topik | Suara ElevenLabs `eleven_v4` | Musik | Episode |
|---|---|---|---|---|
| **B. Rumah Sim** (game isometrik) | Tagihan & Hemat (listrik, air, uang) | **Laura** `FGY2WhTYpPnrIDTdsKH5` | Chiptune 8-bit | 13, 16, 19, 22 |
| **A. Buku Pop-Up Kertas** (papercraft) | Dapur, Makanan & Kesehatan | **Alice** `Xb7hH8MSUJpSbSDYk0k2` | Akustik petik + glockenspiel | 14, 17, 20, 23 |
| **C. Acara Minggu Pagi** (retro TV 90-an) | Rumah, Motor & Mitos Sehari-hari | **Charlie** `IKne3meq5aSn9XLyUdCD` | Funk jingle TV | 15, 18, 21, 24 |

Tidak ada suara yang bentrok dengan Season 1 (Liam/Jessica) maupun `remotion-renungan` (Brian/George/Sarah).

---

## Struktur Episode "Tebak Dulu!" (dipakai semua gaya)

1. **Tanya** (0–5 dtk): pertanyaan + kartu pilihan A dan B.
2. **Tebak** (5–8 dtk): hitung mundur 3-2-1, ajakan "tulis jawabanmu di komentar".
3. **Bongkar** (8–14 dtk): jawaban benar distempel, jawaban salah tersingkir.
4. **Kenapa** (±30 dtk): sains & angka di baliknya.
5. **Solusi** (±20 dtk): 3 trik praktis.
6. **Twist** (±6 dtk): adegan komedi keluarga.
7. **Loop** (±4 dtk): kalimat terakhir menggantung dan menyambung ke pertanyaan di awal.

---

## Daftar Episode Season 2

### Gaya B — Rumah Sim (Tagihan & Hemat)
13. ✅ **`[DONE]` `ep013` — [PILOT]** *Mana lebih boros listrik: magic com mode hangat seharian, atau setrika 1 jam?*
    - **Jawaban:** Magic com. Mode hangat ±40–50 W × 20 jam ≈ 0,8–1 kWh/hari vs setrika ±300 W × 1 jam ≈ 0,3 kWh. Sebulan ≈ +Rp 40 ribu (tarif R1 Rp 1.444,70/kWh).
    - **Solusi:** masak secukupnya · matikan mode hangat setelah 2–3 jam & cabut colokan · simpan nasi sisa di kulkas, panaskan saat makan.
    - **Twist:** Bapak diam-diam menyalakan mode hangat tengah malam demi nasi hangat untuk mie instan.
16. ✅ **`[DONE]` `ep016`** — *Mana lebih boros air: mandi shower 5 menit, atau mandi gayung 1 bak?* (Jawaban: gayung — bisa 60–100 liter vs shower ±40 liter.)
19. ✅ **`[DONE]` `ep019`** — *Mana lebih boros: AC dinyalakan-dimatikan tiap jam, atau nyala terus 8 jam di 25°C?* (Jawaban: nyala-mati — lonjakan kompresor, terutama AC inverter.)
22. ⏳ **`[BELUM]` `ep022`** — *Mana lebih bikin tekor: 5 langganan aplikasi Rp 30 ribuan, atau sekali makan di restoran Rp 150 ribu?* (Jawaban: langganan — tagihan otomatis tiap bulan tanpa terasa.)

### Gaya A — Buku Pop-Up Kertas (Dapur, Makanan & Kesehatan)
14. ✅ **`[DONE]` `ep014`** — *Mana lebih cepat basi: sayur santan dimasukkan kulkas masih hangat, atau didiamkan semalaman di meja?* (Jawaban: di meja — zona bahaya 5–60°C.)
17. ✅ **`[DONE]` `ep017`** — *Talenan mana lebih banyak kuman: kayu, atau plastik penuh goresan?* (Jawaban: plastik bergores.)
20. ✅ **`[DONE]` `ep020`** — *Cara mencairkan daging beku yang lebih aman: direndam di wastafel, atau ditaruh di kulkas semalam?* (Jawaban: kulkas.)
23. ⏳ **`[BELUM]` `ep023`** — *Sarapan mana yang bikin ngantuk jam 10 pagi: roti manis + teh manis, atau telur + nasi sedikit?* (Jawaban: roti manis — gula darah naik lalu anjlok.)

### Gaya C — Acara Minggu Pagi (Rumah, Motor & Mitos)
15. ✅ **`[DONE]` `ep015`** — *Panasin motor injeksi tiap pagi: 10 menit, atau 1–2 menit?* (Jawaban: 1–2 menit cukup; 10 menit buang bensin.)
18. ✅ **`[DONE]` `ep018`** — *Jemuran musim hujan bau apek: dijemur di kamar tertutup, atau diangin-anginkan dekat kipas?* (Jawaban: dekat kipas.)
21. ⏳ **`[BELUM]` `ep021`** — *Baterai HP lebih awet: dicas sampai 100% semalaman, atau dijaga 20–80%?* (Jawaban: 20–80%.)
24. ⏳ **`[BELUM]` `ep024`** — *[FINALE] Kamar mandi lebih cepat berjamur: pintu ditutup rapat habis mandi, atau dibuka + ventilasi?* (Jawaban: ditutup rapat.)
