---
name: why-it-does-series
description: Run Why It Does Engine 3.1 for One Cat, Twelve Owners, S01E01–S01E10, Jules and Si Oren with the frozen Segment Zero 1.2.0 renderer. Use for production, verification and editorial handoff in Muse and other agents.
---

# Mulai dari sesi baru

Ikuti [profil WID 3.1](VISUAL.md) untuk semua hasil produksi. Seri harian memakai `--cut short` dan `visual=WID-3.1.0`. Contoh wide hanya untuk edisi panjang terpisah.

Gunakan [instruksi Muse](../../MUSE-MULAI.txt) dan `MULAI.py` dari rilis yang sama di setiap sesi. Jika ada ZIP privat, ekstrak ke ruang kerja privat. Jalankan dari folder yang memuat `MULAI.py`. Gunakan kode yang disediakan. Jangan membuat renderer, halaman, skrip pembungkus atau rig sendiri. Jangan mengubah daftar hash, peluncur, engine, tools, receipt atau isi run yang sudah selesai.

1. Cocokkan permintaan kreator dengan ID episode, tahap, bahasa dan format. S01E01–S01E10 memakai WID v3 × Segment Zero 1.2.0, Three r170 dan WID-DUO-1.0.0. EP bernomor klasik memakai JSON v2 dan `python3 -IB MULAI.py EP30` dengan nomor yang benar. H01 dan seterusnya mengikuti proyek AFTER IV.
2. Jalankan perintah berikut. Ganti S01E01 sesuai tugas. Bila diminta melanjutkan, lihat `next` dan `stale`. Jika rilis berubah, sumber tidak lengkap atau tidak ada terminal, laporkan kendala yang bisa diperiksa. Hentikan jalur yang gagal. Demo hanya atas permintaan eksplisit. Jangan menyusun ulang dari HTML, tangkapan layar, atau teks deskripsi.

~~~sh
python3 -IB MULAI.py --integrity
python3 -IB tools/series.py status
python3 -IB MULAI.py S01E01 --check
python3 -IB tools/series.py brief S01E01 01A
~~~

3. Periksa `Director.md`, `handoff.json`, `wide/jobs.jsonl` dan `timeline.json` pada revisi build yang sesuai. Di ZIP awal gunakan `private/one-cat/runs/build-all/v001/S01E01`. Bila sumber direvisi, bangun ulang dengan `python3 -IB tools/series.py build S01E01`. Baca batas klaim, keadaan awal dan akhir serta catatan editor. Tinjau soal gerak lewat ID shot. Jangan mengubah naskah tanpa arahan.
4. Jalankan tahap yang diminta. Untuk tes awal gunakan preview tiga detik saja. Untuk detail lihat [opsi render](segment/README.md).

~~~sh
python3 -IB MULAI.py S01E01 --cut wide --lang en --seconds 3
python3 -IB MULAI.py S01E01 --mode stills --shots 01A,01B,01C,12C
python3 -IB MULAI.py S01E01 --mode render --cut wide --lang en
~~~

Default wide EN, master 1920 × 1080 pada 30 fps. Untuk teaser, pilih `--cut short` dengan tata letak 1080 × 1920. Pilih `--lang id` untuk adaptasi Indonesia. Audio memerlukan mix lokal yang sinkron. Takarir sementara mengikuti naskah. Jalur klip dan perakitan memakai gambar bersih. Untuk membagi pekerjaan gunakan `--mode clips` lalu `--reuse` dan `--mode assemble --from-clips RUN`. Pilih satu run lengkap yang sesuai. Hindari penggabungan manual.

## Tinjau dan serahkan

- Periksa hasil tanpa suara. Ikuti arah tatapan, pose awal, kontak, dampak, jeda dan perpindahan kamera. Pertahankan satu Si Oren betina tanpa aksesori, wajah dan busana Jules, serta identitas pemain lain. Pisahkan rekaman masa lalu dari kejadian kini. Jaga narasi orang ketiga.
- Ubah arahan yang didukung pada salinan kerja `private/one-cat/S01/direction/<episode>.json` hanya sesuai permintaan. Bila gerak belum tersedia, catat kebutuhan per ID shot. Perubahan engine memerlukan rilis tersendiri.
- Cek `verified`, `runtime`, `op`, episode, cut, bahasa, sampel dan SHA-256. Untuk penerimaan, ulangi `python3 -IB MULAI.py S01E01 --mode render --cut wide --lang en --verify RUN` pada rilis bersih. Sesuaikan tahap. Lihat [kontrak pemeriksaan](CONTRACT.md).
- Serahkan MP4 atau PNG, folder run lengkap dengan `receipt.json`, serta laporan JSON di luar run. Sebutkan durasi, audio, ukuran, status REVIEW, kendala dan bagian yang belum diperiksa. Jika belum menjalankan perintah, katakan apa yang tersedia. Pratinjau lama dan animatik tidak memenuhi syarat serah terima.
- Catat serah terima hanya sesudah peninjauan manusia atas video lebar penuh dan sesuai permintaan. Simpan hasil serta catatan di ruang privat. Tahan publikasi, pesanan VO, pemakaian kredit dan perubahan playlist publik sampai ada izin.

Lihat [panduan produksi](README.md) untuk contoh klip, validasi, dan pergantian agen.
