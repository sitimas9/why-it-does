# Why It Does Engine 3.0 · Series Edition

Satu paket kerja untuk Jules, Si Oren dan tetangga di Copper Row. Setiap episode memiliki dua bahasa dan dua komposisi. CLI lokal tidak memerlukan layanan AI, token atau jaringan. Hasil selalu ditulis ke revisi baru dalam `private/one-cat/runs/`.

[Segment Zero 16∶9](segment/README.md) · [Instruksi Muse](SKILL.md) · [Kontrak data dan media](CONTRACT.md) · [Playlist](../../worlds/one-cat/README.md) · [Demo](../../episodes/one-cat/demo.json)

## Coba tanpa paket cerita

Dari akar proyek, gunakan Python 3.10 atau lebih baru. Studio bisa dibuka langsung di browser modern dengan JavaScript aktif.

```sh
python3 tools/series.py doctor
python3 tools/series.py test
python3 tools/series.py demo
python3 tools/series.py playlist
```

Buka `Studio.html` dalam folder hasil demo. Copy Cat berdurasi 15 detik dan terpisah dari episode tayang. Pilih bahasa, rasio dan adegan. Tekan spasi untuk memutar, panah untuk maju atau mundur satu frame ketika fokus di halaman. CC menampilkan teks. Tanpa audio, gerak menunjukkan arah pandang, pemain, fokus benda dan ritme secara kasar.

## Buka paket lengkap

Paket privat berisi runtime, sumber dan hasil awal. Ekstrak di luar repositori untuk penggunaan mandiri. Untuk memakai checkout v3, salin hanya pohon `private/one-cat/S01/` dari paket ke lokasi yang sama, serta `private/one-cat/handoffs/` bila ada. Jangan tambahkan folder privat ke Git.

```sh
python3 tools/series.py status
python3 tools/series.py check all
python3 tools/series.py build all
python3 tools/series.py build S01E01
python3 tools/series.py brief S01E01 01B --cut wide
python3 tools/series.py audit private/one-cat/runs/build-S01E01/v001
```

Gunakan path revisi yang benar-benar dicetak di `output`. Seluruh perintah memberikan JSON ke stdout. Kegagalan memberikan status nonnol. Audit menguji isi dan jumlah berkas terhadap receipt. Periksa catatan editor secara terpisah.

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
python3 tools/segment.py check demo
python3 tools/segment.py stills demo --shots 01A,01B,02C --quality draft
python3 tools/segment.py preview demo --cut wide --lang en --captions
~~~

Untuk produksi, ganti demo dengan ID episode. Gunakan `clips` untuk menyimpan per shot dan `--reuse` untuk melanjutkan. Perintah `render` pada tools/segment.py menjalankan gambar 3D dan rig vektor. Jalur di bawah tetap tersedia untuk animatik 2D.

## Ekspor animatik 2D

Untuk ekspor animatik gunakan Playwright Python dengan Chromium, FFmpeg dan FFprobe yang mendukung libx264 dan AAC. Python dan browser biasa cukup untuk build. Pada lingkungan baru dengan akses instalasi paket, jalankan perintah berikut jika dibutuhkan.

```sh
python3 -m pip install -r engine/series/requirements.txt
python3 -m playwright install chromium
python3 tools/series.py doctor
python3 tools/series.py preview demo --seconds 3
python3 tools/series.py stills S01E01
python3 tools/series.py preview S01E01 --lang id --start 4 --seconds 6
python3 tools/series.py render S01E01 --cut short --lang en
python3 tools/series.py render S01E01 --cut wide --clean
```

Setel `WID_CHROME` ke executable Chromium yang berfungsi jika deteksi sistem salah. Ekspor memakai renderer yang sama dengan Studio. Stills wide menyertakan dua sketsa sampul. Render membaca frame secara berurutan. Hasil yang gagal tidak diberi receipt selesai. Ulangi bagian yang gagal dengan perintah preview atau perbaiki klip sumber secara individu.

## Menyatukan klip dari Muse

Simpan klip `S01E01-01A.mp4` dan seterusnya dalam satu folder per cut. Pastikan ukuran, jumlah frame dan urutan sama dengan jobs.jsonl. Perintah memeriksa semua klip sebelum enkode. Audio dari klip dibuang. Pilih satu mix lokal yang telah disinkronkan sepanjang cut atau hapus opsi `--mix` untuk master bisu.

```sh
python3 tools/series.py assemble S01E01 --cut wide --lang en --shots private/takes/S01E01/wide --mix private/audio/S01E01-en.wav
python3 tools/series.py audit private/one-cat/runs/S01E01-assemble/v001
```

Assemble mengekspor gambar bersih. Gunakan SRT hasil koreksi sebagai berkas pendamping. Hasil belum disetujui tayang sampai ditinjau manusia. Lihat [pemeriksaan akhir](CONTRACT.md).

## Pindah agent

Contoh setelah editor betul-betul meninjau penutup. Ganti catatan dengan hasil nyata dan pakai revisi build yang cocok.

```sh
python3 tools/series.py handoff S01E01 private/one-cat/runs/build-S01E01/v001 --note "Catatan editor tentang pose akhir, lokasi properti dan pekerjaan tersisa"
python3 tools/series.py status
python3 tools/series.py build S01E02
```

Serah terima bersifat berurutan, tidak menimpa entri sebelumnya, dan tidak mengirim data keluar. Jika episode awal diubah, status menandai rantai lama. Simpan arsip privat salinan handoff terdampak sebelum memulai ulasan baru dari revisi pertama yang berubah. Untuk bekerja paralel, bagikan job, jangan merekam ulasan sebelum pekerjaan selesai.

## Batas versi

Rilis 3.0 mengompilasi satu format musim berisi sepuluh bagian. File publik tidak dapat merekonstruksi naskah privat. Kontinuitas diperiksa dari data eksplisit. Tinjau sendiri implikasi dialog, arah layar, emosi, kesesuaian audio dan gambar. Pembuatan episode, render klip final dan unggahan eksternal adalah tahap yang berbeda.
