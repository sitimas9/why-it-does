# Pasang VO tanpa mengulang gambar

[Status episode](../episode.json) · [Daftar rekaman](rekaman.json) · [Kalimat dan jeda](../../../episodes/after-iv/h01/VO-CUES.md) · [Pesan untuk Dot](../../../PROMPT-DOT.md)

## H01 Indonesia

**WAV penuh masuk di 00:00.000.** Pertanyaan pembuka sudah termasuk. Jangan gabungkan lagi sampel enam detik. Master bisu dan WAV berdurasi 95 detik dengan subtitle tertanam pada master. Salinan bersuara hanya memuat narator, tanpa musik atau efek tambahan.

| Fungsi | Nama di dalam `private/H01-ID/` |
|---|---|
| Master ID bisu | `AFTER-IV-H01-ID.mp4` |
| Narasi Camuy mono, PCM 24 bit, 48 kHz | `AFTER-IV-H01-VO-Camuy-ID.wav` |
| Hasil dengan AAC stereo | `AFTER-IV-H01-ID-Camuy.mp4` |
| Laporan yang dibuat alat | `AFTER-IV-H01-ID-Camuy.mp4.qc.json` |

Pada paket Dot, kedua sumber sudah lengkap. Paket ringan sengaja tidak memuat media privat. Jika memakai paket ringan, ambil master ID dari folder `output/` dalam arsip produksi `AFTER-IV-H01-Air-Terakhir-di-Bengkel.zip` dan WAV yang diberikan kreator. Gunakan ZIP utuh atau gabungan lima bagiannya yang lengkap. Jangan memasang VO pada pratinjau beresolusi rendah.

### Perintah

Dari akar proyek, gunakan Node 22 atau 24 dan FFmpeg dengan FFprobe. Boleh atur lokasi program lewat variabel lingkungan `FFMPEG` dan `FFPROBE`. Perintah ini bebas dependensi npm dan tidak memanggil layanan suara.

```sh
node tools/vo.mjs cek H01-ID
node tools/vo.mjs pasang H01-ID
node tools/vo.mjs qc H01-ID
```

- `cek` menampilkan ketersediaan sumber dan memeriksa hash berkas yang ada. Ia dapat dipakai pada paket ringan.
- `pasang` memerlukan dua sumber yang sesuai. Alat menyalin aliran video dan membuat AAC stereo dari mono dengan tingkat suara yang sama per kanal. Keluaran sementara diperiksa dahulu. Bila MP4 tujuan sudah ada, perintah beralih ke QC. Berkas lama tidak ditimpa.
- `qc` memerlukan ketiga berkas. Gunakan ini bila hanya ingin memeriksa hasil. Tidak perlu mengulangi QC segera setelah `pasang` berhasil.
- Untuk folder lain tambahkan argumen terakhir, misalnya `node tools/vo.mjs pasang H01-ID "./bahan H01"`. Nama berkas tetap mengikuti tabel. Jika hanya MP4 jadi tersedia, cocokkan ukuran dan SHA-256 dengan `verified_copy` di daftar rekaman.
- Jika sumber kurang, mintalah berkas yang disebut. Jika hash berbeda, cari versi yang benar. Jangan mengganti hash hanya agar pemeriksaan lolos.

### Yang diperiksa

Skrip mencocokkan naskah terhadap timing, SHA-256 kedua sumber, jumlah jalur, dimensi, fps, total frame dan sampel WAV. Setelah penggabungan skrip mendekode seluruh hasil, mencocokkan hash video, membandingkan audio dengan WAV dan mencari bagian narasi yang hening. Kode berhenti jika pasangan tidak terdaftar atau tidak sesuai. Periksa lagi pengucapan dan gerak dengan telinga dan mata. [Laporan acuan](../../../episodes/after-iv/h01/QC-VO-ID.md).

### Jika hanya tersedia FFmpeg

Sesudah memeriksa versi, hash, durasi dan bahwa master bisu, jalankan dari folder kedua berkas H01-ID. Ini cara manual untuk sumber mono yang sudah sinkron. Langkah ini tidak menghasilkan laporan otomatis.

```sh
ffmpeg -n -i AFTER-IV-H01-ID.mp4 -i AFTER-IV-H01-VO-Camuy-ID.wav -map 0:v:0 -map 1:a:0 -map_metadata -1 -c:v copy -c:a aac -b:a 192k -ar 48000 -af "pan=stereo|FL=c0|FR=c0" -metadata:s:a:0 language=ind -metadata:s:a:0 "title=Camuy • Bahasa Indonesia" -metadata "title=AFTER IV • Hari 1 — Air Terakhir di Bengkel" -movflags +faststart AFTER-IV-H01-ID-Camuy.mp4
ffmpeg -v error -i AFTER-IV-H01-ID.mp4 -map 0:v:0 -c:v copy -f hash -hash sha256 -
ffmpeg -v error -i AFTER-IV-H01-ID-Camuy.mp4 -map 0:v:0 -c:v copy -f hash -hash sha256 -
ffmpeg -v error -xerror -i AFTER-IV-H01-ID-Camuy.mp4 -f null -
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration,sample_rate,channels -of compact AFTER-IV-H01-ID-Camuy.mp4
ffmpeg -hide_banner -i AFTER-IV-H01-ID-Camuy.mp4 -vn -af ebur128=peak=true -f null -
```

Kedua hash aliran gambar harus sama. Hash berkas MP4 lengkap bisa berbeda bila metadata atau versi encoder berbeda. Jangan memakai pemotongan otomatis untuk menyamarkan ketidakcocokan durasi.

## Episode atau rekaman berikutnya

1. Kreator memberikan naskah. Dot memeriksa alur bisu dan jumlah kata per bagian sebelum mengunci waktu. Untuk setiap bahasa, simpan master bisu yang berbeda, teks utuh tiap kalimat, waktu dalam frame, SRT dan lembar VO.
2. ChatGPT memeriksa apakah ada take yang bisa dipakai kembali. Bila diminta membuat rekaman, pilih Camuy untuk ID dan cek ketersediaan serta penggunaan kredit. Dot dapat memasang WAV tanpa akun atau kunci ElevenLabs. Jangan merekam EN dengan Camuy secara otomatis.
3. Ambil `voice.ID.sentences` atau `voice.EN.sentences` dari timing yang cocok. Sintesis per kelompok kalimat yang nyambung. Pisahkan arahan ekspresi dari teks. Hindari membaca label dan jeda secara harfiah. Simpan take asli secara privat.
4. Potong di sela kalimat, sesuaikan jeda dan waktu masuk tiap adegan dengan gambar. Sisakan napas saat aksi penting. Jika terlalu padat, bawa perubahan naskah atau waktu ke kreator. Jangan mempercepat seluruh trek. Ekspor WAV mono PCM 24 bit 48 kHz dari nol, termasuk semua jeda. Jumlah sampel per kanal sama dengan jumlah frame × 48.000 / fps.
5. Dot menggunakan `node tools/siapkan.mjs` untuk membuat entri draf dari tiga sumber. Perintah lengkap di bawah. Tinjau teks, bahasa dan sumber secara manual sebelum memasukkannya ke `jobs` pada `rekaman.json`. Nama berkas yang dibaca alat berada di folder media, sedangkan waktu dan data penyelarasan merujuk akar proyek.
6. Untuk episode baru gunakan kunci baru, misalnya `H02-ID`. Untuk revisi simpan versi sebelumnya di riwayat dan gunakan nama keluaran baru. Pertahankan data acuan H01 agar tetap dapat diuji. Gunakan kode bahasa ID atau EN. Saat mengganti entri Inggris yang masih kosong, simpan status versi sebelumnya dan perbarui status terkait.
7. Jalankan `pasang` dengan kunci baru. Catat hash keluaran, hasil pemeriksaan, respons kreator dan pekerjaan tersisa secara terpisah. Izin tayang tidak diwariskan ke revisi atau kanal lain.

Contoh saat H02 sudah tersedia, dijalankan dari akar repositori. Simpan sumber media di `private/H02-ID/`. Nama berkas dan jalur di bawah adalah contoh. Alat menulis draf ke keluaran standar dan membiarkan daftar aktif tetap utuh.

```sh
node tools/siapkan.mjs H02-ID V8 episodes/after-iv/h02/timing.json AFTER-IV-H02-ID.mp4 AFTER-IV-H02-VO-Camuy-ID.wav Camuy
```

Dokumen contoh ini hanya memperbarui bagian VO. Engine gambar yang disertakan masih khusus H01. Buat komposisi tersendiri untuk episode berikutnya.
