# Pemeriksaan dan pemeliharaan

## Urutan uji dari akar repo

```sh
node tools/check.mjs
python3 tools/wid.py test
python3 tools/wid.py test --browser
python3 tools/wid.py check contact
python3 tools/wid.py board demo
python3 tools/wid.py preview demo --seconds 11
```

Setelah langkah terakhir, gunakan `python3 tools/wid.py audit` diikuti jalur folder keluaran aktual. Uji dasar hanya memakai Python. Opsi `--browser` menambah pengujian Playwright dan Chromium. Pemasangan audio dan enkode MP4 diperiksa terpisah menggunakan FFmpeg serta ffprobe. Nomor folder tidak diasumsikan selalu 001.

| Pemeriksaan | Hasil yang diharapkan |
| --- | --- |
| Versi dan kunci | Daftar berkas tepat. Semua SHA-256 sesuai. Skema statis cocok dengan struktur yang dipakai saat jalan. Rig sama persis dengan WID-DUO-1.0.0 dari master v1. |
| Permintaan tidak valid | Ganti warna, pose asing, ID ganda, benturan tanpa dorongan, kartu terlalu pendek dan waktu di luar batas menghasilkan kegagalan. |
| Dua sesi tanpa memori chat | Uji menyalin sumber rilis ke direktori sementara, membuat EP.29, mencatat penutup, dan membuat EP.30. Benda dan penutup aktual ikut diteruskan. |
| Keutuhan file | Ubah warna kaus di salinan tes atau teks SRT hasil tes. `check` atau `audit` menolak perubahan tersebut. Folder produksi tidak disentuh oleh tes. |
| Browser | Buka EN, ID, polos, simpan PNG, pindah frame, putar, jeda. Bandingkan frame yang sama sebelum dan sesudah lompat waktu. Uji 17 pose, semua diagram dan efek. |
| Adegan demo | 330 frame dalam 11 detik. Mulai dari kontak kaki dan panci. Akhiri dengan panci di lantai dan radio di atas meja. |
| Peninjauan kreator | Lihat frame sebelum dan sesudah sentuhan, titik pijak, rambut dan saku Jules, belang dan ujung ekor Si Oren, arah mata, penutup ulang serta keterbacaan subtitle di HP. |
| Video | H.264 1080 × 1920, 30 fps, yuv420p. Jumlah frame dan keberadaan audio cocok dengan permintaan. Seluruh hasil dapat didekode. |

## Sumber kebenaran

- `characters/cast.js` menggambar wajah, anggota tubuh dan pakaian dari parameter pose dan waktu. `characters/identity.json` berasal dari master yang sama. Nama PNG di dalam identitas mengacu pada keluaran perintah `refs`. Aset PNG perantara tidak diperlukan untuk animasi.
- `catalog.json` memuat set, kamera, gaya teks dan konstanta fisika dalam satuan gambar per detik. `lib/story.py` mengubah daftar adegan menjadi interval frame setengah terbuka, menyelesaikan waktu benturan dan memeriksa kesinambungan.
- `studio/motion.js` mengambil sampel gerak langsung dari nomor frame. `studio/stage.js` menggambar set, tokoh, properti dan teks. `studio/illustration.js` menyediakan fungsi gambar serta potongan kulit. `studio/diagrams.js` menggambar efek dan penjelasan lain.
- `lib/media.py` menggabungkan modul, JSON dan font lokal ke Studio serta merekam bingkai dari fungsi yang sama untuk FFmpeg. `lib/import_v1.py` memindahkan data lama. `tools/wid.py` merupakan pintu masuk publik.

## Menambah komponen dengan aman

1. Untuk episode biasa, cukup ubah JSON privat. Perubahan library dibuat dalam revisi pengembangan tersendiri. Simpan contoh perilaku lama untuk perbandingan.
2. Untuk properti baru, tambahkan nama ke katalog dan implementasikan bentuk serta titik kontak di `stage.js`. Jika dapat didorong, daftarkan juga target, uji lintasan sebelum dan sesudah benturan serta letak benda di frame pertama adegan selanjutnya.
3. Untuk aksi baru, susun pose dan kendali yang sudah ada terlebih dahulu. Jika perlu perubahan bentuk asli, mintakan keputusan kreator untuk versi karakter baru dan simpan kompatibilitas episode lama. Jangan memakai nama versi lama untuk geometri yang berubah.
4. Tambahkan pengujian penolakan data, contoh positif dan regresi browser. Saat menyiapkan rilis baru, perbarui versi dalam katalog, pemeriksa, skema dan profil secara konsisten. Bangun `episode.schema.json` menggunakan `schema()`, lalu daftarkan berkas yang benar-benar dimuat di `assets()` dan perbarui `release.json` dalam perubahan yang ditinjau. Jangan membuat pengecualian per episode.
5. Jalankan seluruh rangkaian uji dan periksa hasil frame berdampingan. Catat commit, versi Chromium, variasi font dan FFmpeg untuk membandingkan hasil lintas mesin.

Hash mendeteksi perubahan terhadap daftar rilis lokal. Siapa pun yang dapat mengubah seluruh repo juga dapat mengubah daftar itu. Gunakan commit rilis yang dipercaya dan periksa diff kode sebelum menggabungkan revisi. Pemeriksaan berkas dan dekode video tidak menggantikan pemeriksaan visual, fakta atau hak pakai.
