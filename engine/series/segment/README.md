# Why It Does v3 × Segment Zero 1.2.0

Ikuti [profil WID 3.1](../VISUAL.md) untuk semua hasil produksi. Seri harian memakai `--cut short` dan `visual=WID-3.1.0`. Contoh wide hanya untuk edisi panjang terpisah.

Gunakan jalur ini untuk menyutradarai Jules dan Si Oren. Jalankan perintah yang sama dari Muse, agen lain atau terminal. WID menyimpan urutan, properti, pemain, pose, dialog narator dan takarir. Segment Zero menjalankan panggung WebGL, kamera perspektif, bayangan, material dan pascaproses. Rig vektor WID digambar ulang dari kontrol pose setiap frame pada bidang yang menghadap kamera. Set dan benda menggunakan geometri 3D. Wajah dan kostum tetap bersumber dari rilis WID. Studio 2D tetap tersedia untuk membaca naskah dan mengecek durasi.

## Siapkan mesin sekali

Gunakan Python 3.10+, Playwright, Chromium yang bisa menjalankan WebGL2, FFmpeg dengan libx264 dan FFprobe. Jika belum ada Playwright atau browser, siapkan di lingkungan Python proyek.

~~~sh
python3 -m pip install -r engine/series/requirements.txt
python3 -m playwright install chromium
~~~

- Pakai salinan Segment Zero 1.2.0 milik kreator. Taruh ZIP asli di samping folder proyek atau di akarnya. Nama seperti `segment-zero-style-v1.2.0(1).zip` dikenali. Alternatifnya beri `--pack PATH` atau variabel `WID_SZ_PACK` menuju ZIP, folder paket atau direktori engine. Bila ada beberapa salinan, pilih satu secara eksplisit. Jangan mengunggah pack ke Git.
- Paket privat sudah memuat Three.js r170 bersama lisensi MIT. Untuk checkout publik, siapkan `three@0.170.0` di luar repositori dan arahkan `WID_THREE` atau `--three` ke direktori paket. Contohnya gunakan `npm install --prefix private/deps --no-save three@0.170.0` lalu `export WID_THREE="$PWD/private/deps/node_modules/three"` pada shell POSIX. Runtime memeriksa tiga berkas yang dipakai.
- Beri `WID_CHROME` bila perlu memilih executable. Peluncur memakai SwiftShader secara default. Tambahkan `--gpu` untuk membiarkan Chromium memilih perangkat. Jika memakai Playwright dari lingkungan virtual, aktifkan lingkungan tersebut dahulu. Hanya gunakan modul lokal terverifikasi. Jika tahap ini gagal, beri tahu pengguna dan simpan log di ruang privat. Jangan mengganti renderer, menggambar ulang tokoh, atau menandai animatik sebagai hasil Segment Zero.
- `--check` memeriksa data dan berkas. Perhatikan nilai `playwright`, `ffmpeg`, `ffprobe` dan pilihan browser. `--mode stills` menguji render dan perbandingan frame. Tidak ada layanan TTS, unggahan, akses akun atau pengunduhan saat render. Proses ini hanya memerlukan berkas lokal. Page Chromium memakai resource virtual dalam memori tanpa membuka port. Semua permintaan di luar daftar berkas ditolak.

## Demo publik

~~~sh
python3 tools/series.py test
python3 -IB MULAI.py demo --check
python3 -IB MULAI.py demo --mode stills --shots 01A,01B,02C --quality draft
python3 -IB MULAI.py demo --mode preview --seconds 3
~~~

Demo berdurasi 15 detik. Untuk uji lokal dengan modul asli, gunakan `WID_SZ_SMOKE=1 python3 tools/series.py test`. Uji ini memeriksa kedua rasio dan meminta kembali frame awal setelah melompat ke akhir. CI publik memeriksa kontrak dan data sintetis saja.

## Produksi privat

Bekerja dari akar paket privat, atau pindahkan `private/one-cat/S01` lengkap dengan `direction` dan `private/one-cat/runtime/three` ke checkout yang cocok. Ganti kode episode sesuai tugas. Berkas keluaran selalu berada di revisi baru dalam `private/one-cat/runs`. Pakai path `output` dari JSON.

~~~sh
python3 tools/series.py status
python3 tools/series.py check all
python3 tools/series.py build S01E01
python3 -IB MULAI.py S01E01 --check
python3 -IB MULAI.py S01E01 --mode stills --shots 01A,01B,01C,12C
python3 -IB MULAI.py S01E01 --mode preview --cut wide --lang en --start 0 --seconds 3
python3 -IB MULAI.py S01E01 --mode preview --cut short --lang id
~~~

| Opsi | Hasil |
| --- | --- |
| `--cut wide` | Urutan utama 16∶9. Resolusi master 1920 × 1080, 30 fps |
| `--cut short` | Teaser 9∶16. Resolusi master 1080 × 1920, 30 fps. Penataan ulang aktor, jarak, fokus dan area takarir |
| `--quality proof` | Sisi panjang 640 px untuk memeriksa komposisi |
| `--quality draft` | Sisi panjang 960 px. Default preview |
| `--quality master` | Sisi panjang 1920 px, shadow map 2048, PCSS. Default stills, clips dan render |
| `--quality fine` | Keluaran sama dengan master, buffer internal 1,5× dan shadow map 4096. Uji kapasitas GPU dahulu |
| `--start` | Frame pertama preview dari nol. Satuannya frame |
| `--mode stills` | Frame sekitar 60% durasi setiap shot yang dipilih |
| `--lang en` atau `--lang id` | Pilihan bahasa. Takarir aktif di preview, stills dan render. Gunakan `--clean` untuk mematikannya. Klip per shot selalu bersih tanpa CC atau audio |
| `--mix` | WAV atau audio lokal sepanjang cut pada perintah render atau assemble. Tanpa mix, hasilnya bisu |

## Proses klip, lanjut, susun

~~~sh
python3 -IB MULAI.py S01E01 --mode clips --shots 01A,01B,01C
python3 -IB MULAI.py S01E01 --mode clips --reuse private/one-cat/runs/segment-S01E01-wide-clips/v001
python3 -IB MULAI.py S01E01 --mode clips --verify private/one-cat/runs/segment-S01E01-wide-clips/v002
python3 -IB MULAI.py S01E01 --mode assemble --cut wide --from-clips private/one-cat/runs/segment-S01E01-wide-clips/v002
~~~

Pakai nomor revisi yang benar. `--reuse` menerima direktori run lengkap atau terputus. Setiap MP4 yang telah selesai punya catatan di `progress`. Jika episode, data shot, versi engine, profil, format, bahasa, browser dan opsi perangkat cocok, periksa SHA-256, ukuran, durasi serta decode sebelum menggunakan kembali. Klip yang berubah datanya dibuat ulang. File lama selalu dipertahankan. Bila byte klip lama rusak, periksa sumber atau jalankan ulang tanpa `--reuse`. Untuk ekspor tunggal tanpa titik lanjut per shot, gunakan `python3 -IB MULAI.py S01E01 --mode render --cut wide`. Pastikan ada ruang disk dan waktu render yang cukup.

## Revisi tanpa mengubah gaya

Satu berkas `private/one-cat/S01/direction/S01E01.json` berisi seluruh ID wide untuk episode tersebut. Teaser mengikuti ID yang sama. Pilih ID dari `jobs.jsonl` dan cocokkan narasi, blocking dan kontak dengan `Director.md`. Sunting hanya bidang yang sesuai arahan. Bentuk data untuk sebuah shot bisa seperti berikut.

~~~json
{"beats":[0.25,0.52],"reverse":true,"motion":"tap"}
~~~

- `beats` berisi hingga 12 posisi unik berurutan dalam [0, 1] dari awal ke akhir shot. Larik kosong menandai jeda. `reverse` membalik gerak kamera.
- `focus` memilih satu kode pemain pada shot reaksi, `*` untuk properti atau `+` untuk komposisi kelompok. `enter` memilih tokoh manusia yang memasuki frame. `approach` menggerakkan kucing mendekat.
- `motion` mendukung `hold`, `slide`, `drop`, `tap`, `turn` dan `lift`. Respons bergantung properti. `duplicate` menambah cetakan kedua. `headline` memuat teks EN/ID pendek dalam huruf kapital pada lembar cetak. `number` mengatur nomor pada loket. `style` menerima `shelves` untuk variasi interior.
- Paket ini menyediakan gerak dasar dan pengambilan gambar yang dapat diulang. Teks aksi tidak otomatis menjadi koreografi lengkap. Tinjau gerak dan kontak yang memerlukan penyutradaraan khusus. Tandai kebutuhan gerak baru dan buat perubahan teruji pada renderer bersama bila disetujui. Hindari penggantian karakter per episode.
- `lock.json` mematok versi sumber, modul JS integrasi, Three dan modul pack. Rilis WID asli mematok rig dan bahan cerita publik. Stage yang sudah cocok diatur ke ukuran target **sebelum** renderer dan kamera dibuat. ZIP asli dan file terpasang tidak diubah. Jika deteksi gagal, jangan melewati verifikasi. Perbedaan browser dan GPU masih bisa mengubah antialiasing, shader dan hasil enkode.
- Waktu cue adalah panduan sampai VO direkam. Lihat lagi frame kontak dan akhir, periksa 30 fps serta sinkron audio, lalu jalankan `python3 -IB MULAI.py S01E01 --verify RUN` pada folder run yang sesuai. Ikuti [kontrak pemeriksaan](../CONTRACT.md). Hasil berada di tahap review hingga keputusan kreator. Pertahankan naskah, catatan, pemeran privat, salinan pack, video, log dan hash hasil privat di luar Git.

