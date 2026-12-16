# Why It Does · Blueprint 2.1

**Satu masalah yang dekat dengan penonton, satu percobaan yang terlihat, satu hal yang bisa mereka pakai.** Kreator mengurus naskah, VO dan publikasi. ChatGPT mencari ide dan meninjau hasil. Dot mengerjakan visual, master bisu, subtitle dan pemeriksaan.

[Pedoman produksi](bible/PRODUKSI.md) memuat pola cerita, gaya visual, aturan dua bahasa dan alur kerja di Dots Cloud. Pembaruan publik terbatas pada aturan yang dapat dipakai lintas episode. Simpan materi produksi dan status terbaru setiap episode secara privat.

[Mulai dengan AI](PROMPT-MULAI.md) · [Kirim instruksi ke Dot](PROMPT-DOT.md) · [Metode](bible/METODE.md) · [Status episode](worlds/after-iv/episode.json)

## Hari 1 · Air Terakhir di Bengkel

Lampu padam. Air dari keran terus mengalir. Rani menutup keran saat Kakak hendak mengambil ember. Jarum pengukur menjadi petunjuk bagi penonton.

| H01 V8 | Indonesia · Jadinya Begini | Inggris AS · Why It Does |
|---|---|---|
| Master bisu | Selesai, 95 detik | Selesai, 95 detik |
| Naskah dan subtitle | 43 kalimat, 81 kartu | 44 kalimat, 85 kartu |
| Narasi | Camuy, WAV lengkap mulai detik 0 | Belum direkam. Lani masih kandidat |
| Salinan bersuara | Sudah lolos pemeriksaan teknis | Belum ada |
| Publikasi | Belum diizinkan | Belum diizinkan |

Kedua master memakai 1080 × 1920, 30 fps, masing-masing 2.850 frame dengan subtitle tertanam. **Pertahankan durasi 95 detik** untuk pasangan ini. Jika diminta versi singkat, buat revisi terpisah dengan waktu narasi baru.

## Memasang VO tanpa merender gambar

Repositori ini berisi kode dan dokumen produksi. Master, rekaman, hasil akhir dan gambar QC H01 V8 tetap di paket privat. Untuk mencatat episode berikutnya gunakan [lembar episode](worlds/after-iv/EPISODE.md).

**Paket Dot privat** menyertakan master Indonesia bisu dan WAV di `private/H01-ID/`. **Paket ringan** menyertakan kode, panduan dan data produksi. Untuk paket ringan, letakkan kedua berkas [sesuai panduan](worlds/after-iv/vo/README.md) di folder itu. MP4 bersuara yang sudah dibuat bisa dipakai langsung. Tidak perlu memasang suara dua kali.

Dari akar folder hasil ekstraksi, gunakan Node.js 22 atau 24. Untuk pemasangan dan QC, sediakan FFmpeg dan FFprobe di PATH. Tidak perlu instalasi npm, akun ElevenLabs atau akses internet untuk langkah ini.

```sh
node tools/check.mjs
node tools/vo.mjs cek H01-ID
node tools/vo.mjs pasang H01-ID
```

Perintah terakhir menghasilkan `private/H01-ID/AFTER-IV-H01-ID-Camuy.mp4` dan laporan `.mp4.qc.json`. Kalau hasil sudah ada, alat memeriksanya tanpa menulis ulang video. Tonton di HP sebelum menyetujui tayang.

## Panduan kerja

| Kebutuhan | Mulai dari |
|---|---|
| Melanjutkan tanpa riwayat obrolan | [Aturan AI](AGENTS.md) dan [uji serah terima](bible/UJI.md) |
| Mengembangkan episode selanjutnya | [Metode](bible/METODE.md), [profil AFTER IV](worlds/after-iv/PROFIL.md) dan [lembar ide](bible/IDE.md) |
| Memeriksa narasi, waktu dan sumber H01 | [Folder episode](episodes/after-iv/h01/README.md) dan [QC suara](episodes/after-iv/h01/QC-VO-ID.md) |
| Menerima WAV baru atau mengganti bahasa | [Panduan VO](worlds/after-iv/vo/README.md) dan [daftar aktif](worlds/after-iv/vo/rekaman.json) |
| Mengubah gambar sesuai arahan kreator | [Proyek Remotion](engine/remotion/README.md) · React, SVG, Sharp, FFmpeg |
| Memindahkan karakter ke dunia baru | [Identitas](bible/IDENTITAS.md), [dunia](bible/dunia.json) dan [prosedur pindah](bible/PINDAH.md) |

Gunakan arahan privat terbaru dari kreator untuk menentukan episode yang sudah disetujui. Acuan lama tidak memberi izin produksi. STRANDED masih draf. Riwayat versi lama disimpan terpisah. Untuk distribusi, periksa [draf lisensi](LICENSE-DRAFT.md) dan keluarkan seluruh media privat. [Catatan perubahan](CHANGELOG.md).
