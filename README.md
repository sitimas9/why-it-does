# Why It Does · Blueprint 2.1

## Why It Does Engine v3.1 · One Cat, Twelve Owners

[Aturan gambar untuk semua agen](engine/series/VISUAL.md) · Profil `WID-3.1.0` otomatis aktif di kedua jalur. Untuk Shorts gunakan `--cut short`, misalnya `python3 -IB MULAI.py S01E01 --cut short --lang en --seconds 3`. Masukan EP bernomor tetap memakai skema v2.

[Instruksi siap salin](MUSE-MULAI.txt) · [Render Segment Zero 16∶9](engine/series/segment/README.md) · [Mulai di Muse atau agent lain](engine/series/SKILL.md) · [Panduan produksi](engine/series/README.md) · [Playlist Season 1](worlds/one-cat/README.md) · [Demo](episodes/one-cat/demo.json)

Mulai setiap sesi WID dengan `python3 -IB MULAI.py --integrity`. Gunakan [peluncur yang sama](MULAI.py) di Muse dan agen lain. Untuk mengecek distribusi publik tanpa sumber musim atau pack, jalankan dari akar proyek.

~~~sh
python3 -IB tools/series.py status
python3 tools/series.py demo
python3 tools/series.py playlist
~~~

Untuk musim privat, ekstrak ZIP kreator di luar Git. Taruh paket asli Segment Zero 1.2.0 di sebelah folder hasil ekstraksi. Dari dalam folder itu jalankan `python3 -IB MULAI.py S01E01` untuk preview 16∶9 EN tiga detik. Keluaran berupa MP4, receipt dan JSON hasil pemeriksaan. Tambahkan `--mode render` untuk episode penuh. Gunakan `demo` bila memang ingin menguji demo publik dengan pack dan Three.js r170.

Peluncur memeriksa kode, rig WID-DUO-1.0.0, aset, sumber dan frame hasil render. Masukan untuk agen berbentuk JSON. Syarat penerimaan dan pemeriksaan di mesin terpisah ada di [kontrak produksi](engine/series/CONTRACT.md). Setiap kali memulai ulang, gunakan rilis yang sama. Simpan naskah, audio, laporan dan video di ruang privat.

## Engine v2.0 · Jules & Si Oren

[Mulai untuk Muse dan agent lain](engine/wid/SKILL.md) · [Panduan dan perintah](engine/wid/README.md) · [Demo siap jalan](episodes/body-on-autopilot/demo.json) · [Direktori adegan](engine/wid/catalog.json)

```sh
python3 tools/wid.py check demo
python3 tools/wid.py board demo
```

Untuk episode privat klasik gunakan `python3 -IB MULAI.py EP30` sesuai nomor dan sediakan JSON v2 yang benar. Untuk melihat demo secara opsional, buka `Studio.html` dalam folder yang dicetak. Demo 11 detik memakai karakter terkunci, dua bahasa dan kamera yang mengikuti panci jatuh. Untuk sketsa cukup Python 3.9+ dan browser modern. Proyek ini berdampingan dengan AFTER IV.

## Blueprint AFTER IV

**Satu masalah yang dekat dengan penonton, satu percobaan yang terlihat, satu hal yang bisa mereka pakai.** Kreator menulis naskah. ChatGPT mencari ide, memeriksa klaim dan menyiapkan VO. Dot mengerjakan animasi 2D, pemasangan suara dan pemeriksaan akhir.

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

H02–H07 masih berupa rujukan lama. Jangan memprosesnya sebagai episode gaya baru. STRANDED masih draf. Riwayat versi lama disimpan terpisah. Untuk distribusi, periksa [draf lisensi](LICENSE-DRAFT.md) dan keluarkan seluruh media privat. [Catatan perubahan](CHANGELOG.md).
