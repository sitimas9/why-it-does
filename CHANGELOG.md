# Catatan perubahan

## 2026-12-16 · Pedoman produksi dan privasi

- Memperjelas peran kreator, ChatGPT dan Dot serta penggunaan subagent di Dots Cloud.
- Menyatukan pedoman cerita, ilustrasi, tempo dua bahasa, uji gerak dan serah terima.
- Membatasi pembaruan publik pada pedoman umum dan menyimpan materi produksi secara privat.

## 2026-12-16 · Blueprint 2.1 · H01 V8 dan alur VO

- Memisahkan peran kreator, ChatGPT dan Dot. Menambahkan lembar ide, contoh kesinambungan dan pesan siap kirim.
- Menyatukan status H01 pada master V8 berdurasi 95 detik. Memindahkan status usang dan 14 draf rekaman terdahulu ke riwayat.
- Menambahkan data perkiraan waktu bicara Camuy, acuan hash media, pemeriksaan sumber, pemasangan WAV dan laporan QC. Tidak mengubah gambar, naskah atau subtitle.
- Menyediakan pilihan paket ringan tanpa media kerja dan paket Dot yang membawa dua sumber privat Indonesia.
- Memperbarui checksum engine agar cocok dengan berkas aktual, termasuk pengabaian keluaran MP4 oleh Git. Kedua hash master bisu tetap sama.

## 2026-12-16 · Struktur baru untuk Remotion

- Repo ditata ulang jadi `bible/` (metode dan identitas), `worlds/` (dunia dan status), `episodes/` (hasil per episode), `engine/remotion/` (proyek video) dan `archive/` (riwayat).
- Tambah proyek Remotion H01 V8: 95 detik, ID dan EN, ilustrasi 2D vektor, tanpa audio.
- Tambah `bible/METODE.md` yang merangkum cara membuat episode.
- `AGENTS.md` ditulis ulang untuk struktur baru. Versi lama ada di `archive/AGENTS-lama.md`.
- `worlds/after-iv/episode.json` diperbarui ke V8. Status V6 asli disimpan di `archive/blender-v6/episode-v6.json`.
- Master Blender, paket V6, README v1.1 dan perintah lama dipindah ke `archive/`.
- Ditambah `LICENSE-DRAFT.md`: daftar keputusan lisensi, belum menjadi lisensi.

Riwayat sebelumnya (V6, H01 ID V7, Master Lite) ada di `archive/CHANGELOG-lama.md`.
