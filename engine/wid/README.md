# Why It Does Engine v2.0.0

**Satu sumber gambar untuk Jules dan Si Oren.** Agent menulis data aksi. Studio dan video menggunakan fungsi gambar yang sama. Animasi Canvas 2D berjalan luring dengan geometri, palet, skala dan font lokal. Kode dunia ini berdiri sendiri tanpa instalasi npm, layanan gambar, Segment Zero atau kunci API.

[Mulai dengan agent](SKILL.md) · [Kontrak data](CONTRACT.md) · [JSON Schema](episode.schema.json) · [Demo 11 detik](../../episodes/body-on-autopilot/demo.json) · [Pemeriksaan dan pengembangan](TESTING.md)

## Coba dalam satu menit

Gunakan Python 3.9 atau lebih baru dari akar checkout. Pada Windows, ganti `python3` dengan `py -3` bila perlu.

```sh
python3 tools/wid.py doctor
python3 tools/wid.py check demo
python3 tools/wid.py board demo
```

Buka `Studio.html` di lokasi pada kolom `output`, misalnya `private/wid/runs/EP00/board-001/Studio.html`. Berkas ini mandiri, termasuk font. Tekan **Putar**, ganti **EN / ID**, pilih **Polos**, geser waktu atau langkah **−1 / +1**, dan simpan PNG. Demo memakai empat adegan, 330 frame dan delapan kartu per bahasa. Penonton melihat kaki Si Oren menyenggol gagang, panci jatuh dan Jules bereaksi setelah benturan.

Untuk agent baru, kirim satu instruksi bersama akses ke checkout yang sama.

> Baca AGENTS.md lalu engine/wid/SKILL.md. Gunakan Why It Does Engine v2 dan tokoh WID-DUO-1.0.0. Cek status dan sumber privat yang benar-benar tersedia. Jalankan check dan siapkan board untuk episode yang diminta. Jangan mengubah rig, mengunggah media atau memesan audio.

## Perintah harian

Parameter cerita menerima `demo`, `contact`, nomor episode lokal atau jalur JSON. Perintah dapat dijalankan dari direktori lain dengan jalur lengkap ke `tools/wid.py`. Jalur input kustom mengikuti direktori terminal. Keluaran selalu berada di `private/wid/` dari checkout tersebut.

| Perintah setelah `python3 tools/wid.py` | Kegunaan |
| --- | --- |
| `doctor` | Periksa versi rilis dan laporkan lokasi perangkat yang terdeteksi. |
| `status` | Tampilkan dunia, sumber privat yang tersedia dan catatan sambungan. |
| `catalog` | Ambil daftar ID, pose, aksi, kamera, properti, efek dan diagram sebagai JSON. |
| `check contact` | Validasi satu adegan. Cek juga ketergantungan waktu dan kehadiran benda. |
| `new 36` | Buat kerangka 52 detik, 8 adegan, di `private/wid/episodes/EP36.json`. Isi penanda, kedua bahasa, sumber dan aksi. |
| `import-v1 "Why-It-Does-Muse-v1.0.0.zip" 29` | Baca hanya data episode yang dipilih. Bisa juga memakai folder kerja v1, `story.json` atau ZIP episode. |
| `board 36` | Buat Studio mandiri, salinan naskah, timeline, SRT dan TXT untuk dua bahasa. |
| `refs` | Ekspor 17 PNG transparan untuk membandingkan identitas. |
| `stills demo --shots 1,2,3,4 --lang id` | Ambil PNG pada titik `still`. Tanpa `--shots` semua adegan diambil. |
| `preview demo --seconds 11 --lang en` | Enkode demo, default cuplikan 5 detik. |
| `render 36 --lang en --clean` | Hasil penuh tanpa judul, teks dan label. Video senyap bila tanpa `--vo`. |
| `render 36 --lang id --vo private/VO-ID.wav --offset-ms 120` | Hasil dengan teks dan suara tertunda 120 ms. |
| `audit private/wid/runs/EP00/board-001` | Bandingkan hash, bangun ulang turunan teks, lalu periksa media jika ada. Gunakan folder run aktual. |
| `test` atau `test --browser` | Uji dasar atau lengkap dengan pemeriksaan browser. |

## Pindah dari v1

Jika tersedia paket musim kreator, letakkan di penyimpanan privat. Gunakan nama file aktual dalam perintah berikut.

```sh
python3 tools/wid.py import-v1 "private/Why-It-Does-Muse-v1.0.0.zip" 29
python3 tools/wid.py check 29
python3 tools/wid.py board 29
python3 tools/wid.py stills 29 --lang en --shots 1,2,5,8,10,12
```

Importir mempertahankan naskah v1, membulatkan penanda waktu ke frame terdekat dan menyusun kembali tindakan yang didukung v2. Urutan 13 bagian EP.29 menggerakkan ilustrasi pilot. EP.30–35 mendapat pemetaan awal untuk kamera, reaksi dan diagram. Semua hasil impor berstatus `draft`. Tinjau ulang kontak, alur benda, waktu, pelafalan dan peralihan visual. Tidak ada eksekusi skrip dari ZIP. Tampilan latar menggunakan set v2 sehingga dapat berbeda dari produksi dapur 3D sebelumnya.

## Sambungan episode dan pekerjaan lintas perangkat

Catatan aktual dibuat saat penutup telah dipilih. Contoh untuk cerita 29 apabila gambar terakhirnya sesuai.

```sh
python3 tools/wid.py handoff 29 --actual "Jules melirik bangku. Sendok masih di lantai." --props '{"spoon":"floor"}'
python3 tools/wid.py new 30
```

- Tanpa `--props`, program mengambil keadaan akhir benda dari timeline. Periksa posisi sebenarnya sebelum mencatat. `handoff` menulis berkas baru. Perintah ini tidak menimpa catatan terdahulu atau mempublikasikan hasil.
- Saat membuat EP.30 setelah EP.29, sumber baru membawa `entry`, `initial` dan sidik catatan `carry`. Jika draf 30 sudah dibuat, jalankan `python3 tools/wid.py sync 30`. Tinjau file `EP30-sync-….json` lalu gunakan jalur lengkap revisi itu. Revisi lama tetap ada.
- Tanpa penutup aktual, naskah boleh berdiri sendiri. Jika JSON mereferensikan catatan yang hilang atau berbeda, cek dihentikan agar agent tidak melanjutkan keputusan yang sudah usang.
- Saat berpindah agent, siapkan **checkout pada commit yang sama** serta berkas privat yang memang dibutuhkan. Gunakan penyimpanan bersama milik kreator untuk `private/wid/episodes/` dan `private/wid/continuity/`. Repo publik tidak dapat menyinkronkan berkas yang sengaja diabaikan Git. Jangan pernah menerbitkan WAV, MP4, naskah privat atau kredensial.

## Kebutuhan render

Studio dan pemeriksaan data memakai pustaka bawaan Python. Ekspor frame memerlukan Playwright Python serta Chromium. Video memerlukan FFmpeg dengan libx264 dan ffprobe di PATH. Siapkan di mesin render pilihan kreator.

```sh
python3 -m venv private/wid-venv
. private/wid-venv/bin/activate
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tools/wid.py test --browser
```

Pada Windows aktifkan `private\wid-venv\Scripts\Activate.ps1`. Jika mesin memiliki pilihan browser sendiri, set `WID_CHROME` ke jalur executable. Program memilih variabel itu, Chromium sistem yang berfungsi atau Chromium dari Playwright. Instalasi pertama mungkin memerlukan jaringan. Eksekusi board dan render berjalan lokal.

Video H.264 yuv420p 1080 × 1920, 30 fps. Satu audio opsional AAC 48 kHz. Panjang VO ditambah offset harus muat dalam cerita. Untuk video penuh gunakan `stage: ready` hanya setelah aksi dan isi diperiksa. Subtitle dihitung dari panjang frasa, sehingga perlu dicocokkan dengan rekaman. Offset menggeser audio saja. Cuplikan pendek memakai bagian awal audio. SRT, TXT, timeline dan Studio di folder cuplikan tetap meliputi cerita lengkap.

Setiap proses menambah folder bernomor. `receipt.json` ditulis paling akhir setelah pemeriksaan berhasil. Di dalamnya ada versi engine, sidik naskah, ukuran dan SHA-256 masing-masing berkas, hasil dekode dan metadata media yang relevan. Folder tanpa receipt belum selesai. Perintah sukses mengirim JSON ke stdout. Diagnostik ada di stderr. Kode keluar 1 berarti kesalahan. Kode 2 meliputi argumen tidak valid atau sumber tujuan sudah ada.

## Batas yang perlu diketahui

- Renderer menyediakan pustaka gerak terbatas. Teks bebas tidak otomatis menjadi koreografi baru. Pilih aksi dari katalog atau tambahkan implementasi yang diuji pada rilis selanjutnya.
- Satu versi sumber menjaga geometri. Versi Chromium, rasterisasi font dan FFmpeg dapat mengubah piksel atau bita hasil lintas mesin. Catat lingkungan bila membutuhkan reproduksi ketat.
- Studio menggambar dua tokoh dengan rig asli. Pemeriksa tidak dapat memastikan kemiripan hasil eksternal yang dibuat menggunakan generator gambar lain. Lakukan review visual sebelum menyatakan siap.
- Berkas Montserrat menggunakan [SIL Open Font License](style/OFL-Montserrat.txt). Sertakan lisensi bersama font dan distribusi Studio. Hak atas sumber seri dan materi kreator mengikuti keputusan pemilik repo.
