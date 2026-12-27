---
name: why-it-does-series
description: Run Why It Does Engine 3.0 for One Cat, Twelve Owners, S01E01–S01E10, Jules, Si Oren, ensembles, shot handoffs, animatics and ordered playlists. Use in Muse or any file-capable agent.
---

# Mulai produksi dari sesi kosong

1. Temukan akar yang memuat `tools/series.py`. Bila ada ZIP privat lengkap, ekstrak satu kali dan gunakan akar itu. Repo publik membawa perangkat, profil publik, daftar putar dan uji independen. Versi lama untuk EP.29–35 memakai `tools/wid.py`. Jangan pindah dunia AFTER IV.
2. Jalankan perintah di bawah. Periksa versi 3.0.0 dan WID-DUO-1.0.0. `next` pada status menunjukkan serah terima editorial pertama yang belum ada. Belum ada izin publikasi.
3. Tanpa sumber privat jalankan `python3 tools/series.py demo` untuk menguji lalu sampaikan bahwa paket cerita dibutuhkan. Dilarang mengisi naskah hilang dengan dugaan atau mencampur demo dan cerita produksi.

```sh
python3 tools/series.py doctor
python3 tools/series.py status
python3 tools/series.py check all
python3 tools/series.py build S01E01
python3 tools/series.py brief S01E01 01A
```

Ganti kode episode sesuai permintaan. Jika `stale` terisi, cocokkan revisi lama dengan sumber terbaru dan catatan editor sebelum menyatakan sambungan telah benar. Buka folder `output` yang dilaporkan perintah build.

## Kontrak kerja

- Lihat `Studio.html` dan baca `world.json`, `S01E01/Director.md`, `handoff.json`, lalu `wide/jobs.jsonl`. Gunakan nomor shot untuk mengambil satu instruksi per klip. Riwayat di `private/one-cat/handoffs` ikut dipindahkan saat pindah mesin. Keadaan dalam naskah adalah rencana. Catat apa yang benar-benar terlihat di hasil terbaru.
- Utamakan wide 1920 × 1080, 30 fps, VO EN, lalu ID dari data waktu yang sama. Untuk teaser pakai short 1080 × 1920 dengan susunan vertikal sendiri. Keterangan adegan berbahasa Indonesia hanya untuk produksi. SRT adalah panduan awal sebelum sinkronisasi rekaman.
- Gunakan `engine/wid/characters/cast.js` dan `identity.json` tanpa perubahan. Tokoh tambahan memakai kode, warna dan ciri dalam dunia. Jangan membuat wajah baru pada tiap potongan. Satu Si Oren betina, tanpa aksesori. Rekaman lama selalu dibedakan dari kejadian kini.
- Garap gerak berdasarkan sebab, kontak, dampak dan jeda. Penonton perlu bisa mengikuti cerita ketika suara mati. Sampaikan sains sambil peristiwa berlangsung. Baca batas klaim di lembar sutradara. Pertahankan naskah dan jeda yang mendukung lelucon.
- Untuk animasi produksi, buat klip per ID dari jobs.jsonl dalam folder privat terpisah. Animatik berfungsi sebagai acuan kamera dan waktu. Lengkapi gestur, perpindahan, interaksi benda, efek suara dan pencahayaan sesuai shot. Jangan menyebut render animatik sebagai master siap tayang.
- Setelah QC, buat laporan ringkas berisi ID, revisi, format, waktu, jalur audio, masalah, ukuran dan SHA-256. Catat serah terima hanya sesuai hasil yang ditinjau. Jangan mengunggah materi privat, memesan rekaman, mengaktifkan layanan berbayar atau mengubah playlist di platform tanpa izin khusus.

Bila agent hanya bisa membaca, buka paket yang sudah dikompilasi dan ikuti `MUSE.txt`. Nyatakan bagian yang belum dieksekusi. Lihat [panduan perintah](README.md) dan [kontrak](CONTRACT.md) untuk pengujian dan produksi.
