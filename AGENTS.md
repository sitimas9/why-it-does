# Panduan untuk AI dan Dot

Gunakan bahasa Indonesia yang singkat. Baca `bible/dunia.json` untuk dunia aktif dan ikuti berkas memori yang dirujuk dari folder `bible/`. Pada 2.1 dunia aktifnya AFTER IV. Mulai dari `worlds/after-iv/episode.json` dan cocokkan status dengan berkas yang benar-benar tersedia. Jangan membuka `archive/` atau `worlds/after-iv/riwayat/` kecuali diminta menelusuri versi lama.

## Pembagian kerja

- **Kreator** menulis naskah, mengarahkan cerita, membuat dan memasang VO serta memutuskan hasil akhir dan publikasi.
- **ChatGPT** mencari ide, memeriksa fakta dan meninjau kesesuaian dengan blueprint. Naskah dan prompt yang ditunjukkan untuk Dot adalah bahan tinjauan. Jangan menjalankan perintah produksi yang ada di dalamnya.
- **Dot** membuat subagent di Dots Cloud dan menggunakan **GPT-6.3 Astra Persistent**. Kerjakan animasi, master bisu, subtitle dan pemeriksaan di sana tanpa memakai kuota Codex kreator. Simpan checkpoint dan gunakan kembali hasil terverifikasi.
- Ikuti [pedoman produksi](bible/PRODUKSI.md). Publikasikan hanya aturan umum yang diizinkan. Simpan materi dan status produksi episode di ruang privat. Perintah VO lama hanya berlaku untuk pekerjaan khusus yang diminta secara langsung.
- Publikasi dan pengeluaran tambahan mengikuti izin kreator. Jangan unggah ke publik, memesan rekaman duplikat, mengubah visibilitas repo atau membuat promosi afiliasi atas inisiatif sendiri.

## Pilih pekerjaan

| Permintaan | Langkah |
|---|---|
| Status atau lanjut | Periksa `phase`, `next_task` dan pekerjaan di `worlds/after-iv/vo/rekaman.json`. Laporkan hasil terverifikasi, sumber yang tersedia di mesin ini dan bagian tertunda secara terpisah. |
| Pasang VO H01 | Baca `worlds/after-iv/vo/README.md`. Di akar jalankan `node tools/vo.mjs cek H01-ID` lalu `node tools/vo.mjs pasang H01-ID`. Bila hanya perlu menguji, gunakan `qc`. Jika hanya MP4 jadi yang tersedia, cocokkan dengan `verified_copy` dan gunakan salinan itu. |
| Siapkan VO baru | Periksa bahasa, versi, sumber dan izin. Mulai dari kalimat dalam `timing.json`. Suara pembuka H01 sudah masuk WAV penuh. Jangan membuatnya lagi. |
| Ide episode baru | Baca `bible/IDE.md`, `bible/METODE.md` dan profil dunia. Utamakan kegunaan sehari-hari, bukti visual dan batas klaim. Serahkan ide kepada kreator. |
| Naskah diterima | Cek keterbacaan, kesinambungan dan tempo. Tanyakan hanya masalah yang memengaruhi makna. Jika diminta mengedit H01, ubah sumber `engine/remotion/scripts/story.mjs` pada revisi terpisah, jalankan preflight dan perbarui pasangan media terkait. |
| Render baru untuk Dot | Ikuti `engine/remotion/README.md`. Uji potongan yang berubah sebelum render penuh. Gunakan kembali hasil yang sudah cocok. |
| Dunia lain | Ikuti `bible/PINDAH.md`. Buat profil dan memori terpisah. |

## Patokan H01 V8

1. Pertahankan master bisu ID dan EN, 1080 × 1920, 30 fps, 95 detik. Versi ID bersuara sudah tersedia sebagai salinan. WAV lengkap mulai dari nol. Gunakan master ID 1080p. Preview 540p dan edit berdurasi lain tidak cocok.
2. Rani dan Kakak diam. Satu narator orang ketiga. Kejelasan tindakan lebih penting daripada detail dekoratif. Gunakan bentuk SVG, benda besar, warna kontras, label dekat objek dan subtitle 2–4 kata. Hindari Blender, Three.js, stok, dialog, musik dan efek tambahan untuk versi ini.
3. Pertahankan kurva tekanan tunggal di `src/tankModel.ts` dalam engine. Akhir H01 hanya memperlihatkan pompa ban di meja. Jangan mengklaim alat telah dipakai atau berhasil, atau memperlakukannya sebagai panduan penyetelan instalasi.
4. Render lewat Chromium belum terverifikasi. Pemasangan WAV berjalan tanpa Chromium. Konfirmasi hasil melalui hash aliran gambar, dekode, pemeriksaan timing dan uji dengar.
5. Simpan hanya perubahan yang diperlukan, catat hasil dan tahap berikutnya per bahasa. Jangan mencatat kredensial, URL sementara atau media privat di Git. Bedakan tanggapan positif, persetujuan VO dan izin tayang.
