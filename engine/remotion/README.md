# AFTER IV · Hari 1
## Air Terakhir di Bengkel

Dua film vertikal dengan ilustrasi dan gerak yang sama. Hanya teks pada layar yang berganti bahasa. **Kedua master tidak memiliki jalur audio.** Salinan H01 ID dengan Camuy sudah dibuat secara terpisah. Untuk memasang WAV saja, ikuti [panduan VO](../../worlds/after-iv/vo/README.md). Jalankan perintah dari akar blueprint. Tidak perlu npm atau render baru untuk memasang VO.

| Berkas | Isi |
|---|---|
| `output/AFTER-IV-H01-ID.mp4` | Subtitle dan label Indonesia tertanam |
| `output/AFTER-IV-H01-EN.mp4` | Subtitle dan label Inggris tertanam |
| `output/*.srt` | Salinan kartu subtitle untuk editor. Jangan dibakar ulang di atas MP4. |
| `VO-CUES.md` | Naskah dan waktu siap baca untuk pengisi suara, tanpa perlu membuka JSON |
| `timing.json` | Posisi adegan, shot, kalimat VO, kartu subtitle dan kurva tekanan |
| `LAPORAN-QC.md` | Hasil pemeriksaan, catatan renderer, dan keterbatasan |
| Lembar gambar QC | Disertakan terpisah dalam paket ZIP privat. |

**Durasi 01:35 · 1080 × 1920 · 30 fps · H.264.** Durasi mengikuti akhir naskah rinci, bukan perkiraan 85 detik. Katup, tatapan Rani dan Kakak, jeda, lalu pompa ban ada dalam sepuluh detik terakhir.

### Render visual baru di Dot Cloud

Perintah di bawah merender ulang visual. Gunakan hanya untuk revisi yang diminta dan simpan hasil dalam salinan kerja terpisah. Gunakan Node.js 22 atau 24 dengan npm, serta FFmpeg dan FFprobe di PATH. FFmpeg perlu encoder libx264. Dari folder yang memuat `package.json`, jalankan:

```sh
npm ci && npm start
```

Perintah ini memasang paket sesuai lockfile, membuat ulang timing dan SRT, memeriksa TypeScript serta animasi, lalu merender ID dan EN ke `output/`. Simpan salinan hasil awal sebelum merender ulang. Setelah instalasi, jalur ini tidak membutuhkan server, Chromium, API key, ataupun koneksi ke layanan suara. Jika lokasi FFmpeg/FFprobe tidak ada di PATH, tentukan variabel lingkungan `FFMPEG` dan `FFPROBE` dengan path absolut.

| Tujuan | Perintah setelah instalasi |
|---|---|
| Buka Remotion Studio | `npm run studio` |
| Hanya Indonesia | `npm run render -- --lang=ID` |
| Beberapa still, kedua bahasa | `npm run proof -- --frames=0,540,1035,1790,2822` |
| Seluruh uji geometri tanpa menghasilkan video | `npm run qc:full` |
| Verifikasi dua MP4 yang ada | `node --import tsx scripts/verify-output.mjs` |
| Bandingkan visual dua MP4 di luar area tulisan | `node scripts/verify-pair.mjs` |
| Ukur jarum dan aliran air pada 33–43 detik | `node --import tsx scripts/verify-gauge.mjs` |
| Render native Remotion dengan Chromium | `npm run render:chrome` |

Kedua jalur render memakai komponen yang sama di `src/Stage.tsx`. Jalur baku mereproduksi produksi paket ini: React membuat SVG per frame, Fontkit mengubah tulisan menjadi garis vektor dari Nunito Sans, Sharp merasterkan gambar, lalu FFmpeg mengodekan H.264. Jalur native membuka komposisi `AfterIV-H01` melalui renderer Remotion. Jalur native dan Studio membutuhkan akses localhost. Jika perlu, atur `REMOTION_BROWSER_EXECUTABLE` ke Chrome/Chromium dan `REMOTION_CONCURRENCY` untuk jumlah pekerja. Hasil antar-renderer bisa berbeda tipis di antialiasing dan teks.

### Sinkronisasi VO

WAV H01 ID lengkap mulai detik nol. Buka `VO-CUES.md` untuk membaca naskah per kalimat. Waktu perkiraan ucapan Camuy ada di [data suara](../../episodes/after-iv/h01/VO-Camuy-ID.json). Jika mengubah timing, buat ulang lembar ini dengan `node scripts/cue-sheet.mjs` setelah preflight.

- Gunakan **`voice.ID.sentences`** atau **`voice.EN.sentences`** di `timing.json` untuk mengarahkan rekaman. Gunakan `subtitles` untuk kartu pendeknya, bukan sebagai daftar potongan audio.
- Acuan waktu adalah video 30 fps. Rentang mencakup `startFrame`, tidak mencakup `endFrame`. `startSec` dan `endSec` dibulatkan enam desimal. Nomor frame pertama 0, terakhir 2849.
- Misalnya, kartu pertama Inggris menggabungkan “Wait.” dan “The pump's dead.” agar tak ada kartu satu kata. Pada data VO, keduanya punya waktu masing-masing.
- Pertahankan jeda tanpa tulisan pada frame 2790–2803. Pompa ban muncul di frame 2804, bertepatan dengan kalimat penutup.
- Untuk versi tanpa tulisan di Remotion Studio, ubah props menjadi `{"lang":"ID","showText":false}`. Untuk Inggris gunakan `{"lang":"EN","showText":true}`. Versi tanpa tulisan bukan salah satu dari dua MP4 yang dikirim.

### Bagian yang bisa diedit

1. **Naskah dan cue:** edit `scripts/story.mjs`, bukan berkas hasil. Pemisah `|` membuat kartu baru, dan `~` memisahkan kalimat di dalam satu kartu. Jalankan `npm run preflight` untuk memperbarui `timing.json` dan kedua SRT. Subtitle dibatasi 2–4 kata per kartu.
2. **Karakter dan bengkel:** `src/StoryArt.tsx`, `StoryPeople.tsx`, `StoryProps.tsx`, `StoryWorkshop.tsx`. Patokan koordinat SVG 1080 × 1920. Tidak ada video stok atau gambar eksternal.
3. **Tekanan:** `src/tankModel.ts` memuat `pressureKeys`, `pumpWindow`, dan `faucetWindows`. `<PressureTank pressure={0.7} />` di `src/PressureTank.tsx` menerima satu masukan kontinu, tanpa kontrol terpisah untuk jarum, membran, volume atau debit. Waktu menentukan shot dan status buka/tutup. Angka 0–1 hanya ilustrasi relatif, bukan setelan alat.
4. **Ganti durasi adegan:** sesuaikan penanda naskah, kamera dan aksi terkait, lalu jalankan uji. Waktu visual memakai detik absolut agar mudah ditelusuri. Menggeser teks tidak otomatis menggeser tangan atau katup.
5. **Komposisi:** `src/Root.tsx` memakai `useCurrentFrame()`. `src/CaptionLayer.tsx` menempatkan subtitle dan penanda skenario. Komponen tangki menempatkan label objek serta kilas balik.

Font Nunito Sans disediakan oleh paket Fontsource lokal. Lisensinya ada di `OFL-NunitoSans.txt`. Remotion memiliki [ketentuan penggunaan sendiri](https://www.remotion.dev/license).
