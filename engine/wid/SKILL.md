---
name: why-it-does-engine
description: Produce, validate or hand off Why It Does episodes for Jules and Si Oren. Use for Body on Autopilot, One Chaotic Morning, Ginger, JULES_01, OREN_01, WID Engine v2 or EP bernomor. Supports Muse, Dot and other agents with repository access.
---

# Agent produksi Why It Does

Ikuti [profil WID 3.1](../series/VISUAL.md) untuk semua hasil produksi. Seri harian memakai `--cut short` dan `visual=WID-3.1.0`. Contoh wide hanya untuk edisi panjang terpisah.

Gunakan dari akar repo. Baca [profil](../../worlds/body-on-autopilot/PROFIL.md), [memori](../../worlds/body-on-autopilot/memori.json), lalu [panduan operasional](README.md) sesuai tugas. Untuk permintaan AFTER IV gunakan petunjuk Blueprint di akar.

## Mulai dari sesi kosong

```sh
python3 tools/wid.py doctor
python3 tools/wid.py status
python3 tools/wid.py check demo
```

Periksa `engine=2.0.0` dan `canon=WID-DUO-1.0.0`. Jika aset berubah, catat nama berkas dan pulihkan salinan rilis yang cocok. Jangan menulis ulang hash demi meloloskan episode. Untuk pengujian pertama, jalankan `python3 tools/wid.py board demo`. Buka `Studio.html` pada direktori yang dilaporkan. Seluruh arahan terminal menghasilkan JSON di stdout. Baca pesan kesalahan di stderr sebelum melanjutkan.

## Pilih langkah yang cocok

- **Ide** — usulkan satu insiden, pertanyaan, pembuktian dan penutup. Jaga peran kreator sebagai penulis.
- **Gas EP.N** — cek `private/wid/episodes/EPN.json` terlebih dahulu. Bila ada sumber v1 dari kreator, jalankan `import-v1` sekali. Bila episode baru, pakai `new N`. Jika kreator hendak melanjutkan versi lama yang belum terlihat, cari sumber privat atau nyatakan bagian yang hilang. Jangan mengaku telah melanjutkan draf asli melalui kerangka kosong.
- **Lanjut** — periksa sumber terbaru yang dipilih, penutup aktual dan `receipt.json` dari keluaran terkait. Tinjau keterangan dari kreator. Jangan menebak status dari tanggal atau nomor semata.
- **Revisi** — salin JSON episode ke revisi baru, ubah hanya bagian yang diminta. Gunakan `check`, `board`, lalu `stills --shots` untuk momen terkait, termasuk sambungan sebelum dan sesudah. Pertahankan VO serta durasi yang telah dipilih.
- **Render** — periksa [kontrak](CONTRACT.md), naskah, sumber klaim, hasil pratinjau dan hak audio. Pilih satu bahasa per video. Gunakan `render` hanya saat memang diminta. Periksa `audit` sebelum menyerahkan berkas.
- **Pindah agent** — setelah penutup dipilih kreator, simpan keadaan nyata dengan `handoff`. Jika draf selanjutnya sudah ada, jalankan `sync` dan tinjau salinan barunya. Jangan menyalin izin tayang atau izin belanja dari satu proyek ke proyek lain.

## Yang boleh dikirim agent ke renderer

Gunakan `python3 tools/wid.py catalog` serta [JSON Schema](episode.schema.json). Tulis data adegan dengan ID aktor, aksi, durasi, kamera, properti, efek, label dan teks. Gunakan struktur [contoh pendek](../../episodes/body-on-autopilot/contact.json) atau [contoh episode](../../episodes/body-on-autopilot/demo.json). Kolom `note` menjelaskan niat sutradara. Benda dan gerakan yang terlihat harus dipilih melalui kolom terstruktur.

- Gunakan `JULES_01` dan `OREN_01` apa adanya. Selalu pakai rig yang sama. Aset visual, katalog, kode, kunci versi dan lisensi berada di luar ruang edit episode.
- Jangan mengubah desain dengan prompt gambar atau memakai hasil generasi terakhir sebagai acuan. Bila aksi yang diperlukan belum tersedia, nyatakan keterbatasannya dan pisahkan pengembangan komponen baru dari kerja episode.
- Jangan unggah naskah, WAV, token, gambar hasil QC atau MP4 privat ke GitHub. Gunakan sumber yang orisinal atau berizin. Jangan memesan VO, mengeluarkan kredit, atau menerbitkan konten tanpa arahan kreator.

## Jika agent hanya bisa membaca berkas

Baca kontrak, buat satu JSON yang valid dan tulis perintah persis untuk agent eksekusi. Nyatakan bahwa validasi dan render belum dijalankan. Jika ada `Studio.html` yang sudah dibuat, file itu berfungsi sendiri di browser. Akses repo dan lingkungan eksekusi merupakan dua kemampuan terpisah.

## Laporan

Balas singkat dalam bahasa kreator. Sebutkan pekerjaan yang berhasil, nomor episode, status, durasi dan bahasa, versi karakter, pemeriksaan teknis atau visual yang benar-benar dijalankan, temuan yang tersisa dan lokasi hasil. Sertakan ukuran dan SHA-256 untuk MP4. Untuk paket hasil, baca `receipt.json`. Jangan memberi status final kepada demo, draf impor atau hasil tanpa peninjauan visual.
