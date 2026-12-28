# Why It Does Engine 3.1 · Series Edition

Ikuti [profil WID 3.1](VISUAL.md) untuk semua hasil produksi. Seri harian memakai `--cut short` dan `visual=WID-3.1.0`. Contoh wide hanya untuk edisi panjang terpisah.

Satu paket kerja untuk Jules, Si Oren dan tetangga di Copper Row. Setiap episode memiliki dua bahasa dan dua komposisi. CLI lokal tidak memerlukan layanan AI, token atau jaringan. Hasil selalu ditulis ke revisi baru dalam `private/one-cat/runs/`.

[Segment Zero 16∶9](segment/README.md) · [Instruksi Muse](SKILL.md) · [Kontrak data dan media](CONTRACT.md) · [Playlist](../../worlds/one-cat/README.md) · [Demo](../../episodes/one-cat/demo.json)

## Coba tanpa paket cerita

Dari akar proyek, gunakan Python 3.10 atau lebih baru. Panduan dan kontrol produksi bisa dijalankan tanpa membuka HTML.

```sh
python3 -IB MULAI.py --integrity
python3 tools/series.py doctor
python3 tools/series.py test
python3 tools/series.py demo
python3 tools/series.py playlist
```

Untuk pemutar 2D opsional, buka `Studio.html` dalam folder hasil demo. Copy Cat berdurasi 15 detik dan terpisah dari episode tayang. Pilih bahasa, rasio dan adegan. Tekan spasi untuk memutar, panah untuk maju atau mundur satu frame ketika fokus di halaman. CC menampilkan teks. Tanpa audio, gerak menunjukkan arah pandang, pemain, fokus benda dan ritme secara kasar.

## Buka paket lengkap

Paket privat berisi runtime, sumber dan hasil awal. Ekstrak di luar repositori untuk penggunaan mandiri. Untuk memakai checkout v3, salin hanya pohon `private/one-cat/S01/` dan `private/one-cat/runtime/three/` dari paket ke lokasi yang sama, serta `private/one-cat/handoffs/` bila ada. Jangan tambahkan folder privat ke Git.

```sh
python3 tools/series.py status
python3 tools/series.py check all
python3 tools/series.py build all
python3 tools/series.py build S01E01
python3 tools/series.py brief S01E01 01B --cut wide
python3 tools/series.py audit private/one-cat/runs/build-S01E01/v001
```

Gunakan path revisi yang benar-benar dicetak di `output`. Seluruh perintah memberikan JSON ke stdout. Kegagalan memberikan status nonnol. `audit` hanya menguji isi dan jumlah berkas terhadap receipt. Jalankan `MULAI.py --verify RUN` untuk memeriksa video. Periksa catatan editor secara terpisah.

| Berkas hasil | Pemakaian |
| --- | --- |
| Studio.html, world.json | Pemutar luring, arahan visual, pemain dan panggung |
| playlist.csv, playlist.json | Urutan 01–10 dan metadata dua bahasa |
| Director.md, MUSE.txt | Pembacaan per adegan dan tugas agent |
| source.json, handoff.json | Salinan sumber, keadaan masuk dan keluar, revisi dan catatan pendahulu |
| publish-draft.json | Deskripsi, kalimat teaser, ide sampul dan komentar tersemat |
| wide atau short / jobs.jsonl | Satu tugas per shot termasuk gestur, warna, format, konteks dan sambungan |
| timeline.json, shots.csv | Batas frame, bab, kamera, akting, lokasi dan bunyi |
| VO-en.txt, VO-id.txt, cue-*.csv, *.srt | Naskah bersih, jendela rekaman dan subtitle untuk masing-masing bahasa |

## Render serial dengan Segment Zero

Gunakan [panduan renderer bersama](segment/README.md). Siapkan pack asli secara terpisah dan gunakan direktori produksi privat lengkap untuk semua shot. Perintah ini menguji dependensi dan panggung pada demo 15 detik.

~~~sh
python3 -IB MULAI.py demo --check
python3 -IB MULAI.py demo --mode stills --shots 01A,01B,02C --quality draft
python3 -IB MULAI.py demo --cut wide --lang en
~~~

Untuk produksi, ganti demo dengan ID episode. Gunakan `clips` untuk menyimpan per shot dan `--reuse` untuk melanjutkan. Perintah `python3 -IB MULAI.py S01E01 --mode render` menjalankan panggung 3D dan rig vektor hingga akhir cut dan menguji video. Jalur di bawah tetap tersedia untuk animatik 2D.

## Ekspor animatik 2D

Untuk ekspor animatik gunakan Playwright Python dengan Chromium, FFmpeg dan FFprobe yang mendukung libx264 dan AAC. Python dan browser biasa cukup untuk build. Pada lingkungan baru dengan akses instalasi paket, jalankan perintah berikut jika dibutuhkan.

```sh
python3 -m pip install -r engine/series/requirements.txt
python3 -m playwright install chromium
python3 tools/series.py doctor
python3 tools/series.py preview demo --seconds 3
python3 tools/series.py stills S01E01 --animatic
python3 tools/series.py preview S01E01 --animatic --lang id --start 4 --seconds 6
python3 tools/series.py render S01E01 --animatic --cut short --lang en
python3 tools/series.py render S01E01 --animatic --cut wide --clean
```

Setel `WID_CHROME` ke executable Chromium yang berfungsi jika deteksi sistem salah. Ekspor memakai renderer yang sama dengan Studio. Stills wide menyertakan dua sketsa sampul. Render membaca frame secara berurutan. Hasil yang gagal tidak diberi receipt selesai. Ulangi bagian yang gagal dengan perintah preview atau perbaiki klip sumber secara individu.

## Menyatukan klip

Gunakan satu run lengkap dari engine dengan folder `clips`, `progress` dan `receipt.json`. Jika bekerja bertahap, hasilkan keseluruhan cut dengan `--reuse` dari run sebelumnya. Ikuti path keluaran sebenarnya. Untuk master bersih dengan mix, tambahkan `--mix private/audio/S01E01-en.wav` pada assemble. Tanpa mix hasilnya bisu.

~~~sh
python3 -IB MULAI.py S01E01 --mode clips --cut wide --lang en
python3 -IB MULAI.py S01E01 --mode assemble --cut wide --lang en --from-clips private/one-cat/runs/segment-S01E01-wide-clips/v001
python3 -IB MULAI.py S01E01 --mode assemble --cut wide --lang en --verify private/one-cat/runs/S01E01-assemble/v001
~~~

Setiap klip harus cocok dengan shot dan sampel dari renderer. Gunakan SRT hasil koreksi sebagai pendamping. Periksa kembali lebar, audio dan jeda. Lihat [pemeriksaan akhir](CONTRACT.md).

## Pindah agent

Gunakan folder build yang sesuai dan folder run video wide yang sudah ditinjau dari `--mode render` atau `--mode assemble`. Handoff memverifikasi ulang video secara lokal. Ganti catatan dengan hasil nyata dan pakai revisi build yang cocok.

```sh
python3 tools/series.py handoff S01E01 private/one-cat/runs/build-S01E01/v001 --video private/one-cat/runs/S01E01-assemble/v001 --note "Catatan editor tentang pose akhir, lokasi properti dan pekerjaan tersisa"
python3 tools/series.py status
python3 tools/series.py build S01E02
```

Serah terima bersifat berurutan, tidak menimpa entri sebelumnya, dan tidak mengirim data keluar. Jika revisi, arahan gerak atau rilis berubah, status menandai rantai lama. Catatan lama tanpa data pemeriksaan video juga perlu ditinjau lagi. Simpan arsip privat salinan handoff terdampak sebelum memulai ulasan baru dari revisi pertama yang berubah. Untuk bekerja paralel, bagikan job, jangan merekam ulasan sebelum pekerjaan selesai.

## Batas versi

Rilis 3.0 mengompilasi satu format musim berisi sepuluh bagian. File publik tidak dapat merekonstruksi naskah privat. Kontinuitas diperiksa dari data eksplisit. Tinjau sendiri implikasi dialog, arah layar, emosi, kesesuaian audio dan gambar. Pembuatan episode, render klip final dan unggahan eksternal adalah tahap yang berbeda.
