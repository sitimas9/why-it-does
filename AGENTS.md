# Panduan untuk AI dan Dot

Gunakan bahasa Indonesia yang singkat. Pilih jalur dari nama seri atau tokoh pada permintaan.

- **Why It Does Engine v3, One Cat, Twelve Owners, Satu Kucing Dua Belas Majikan dan S01E01–S01E10** memakai [panduan serial](engine/series/SKILL.md). Dahulukan jalur ini bila nama Jules atau Si Oren muncul bersama episode musim. Baca [MUSE-MULAI.txt](MUSE-MULAI.txt) pada setiap sesi. Jalankan `python3 -IB MULAI.py --integrity` dan `python3 -IB tools/series.py status`. Render serial menggunakan [Segment Zero 1.2.0](engine/series/segment/README.md) lewat `python3 -IB MULAI.py S01E01` dengan rig WID, set 3D dan master 16∶9. Pertahankan renderer bersama dan pakai arahan shot privat. Naskah, kejutan cerita, hasil render, audio dan serah terima produksi tetap privat. Hanya demo terpisah, engine dan materi playlist boleh masuk Git.
- **Why It Does Engine v2, Body on Autopilot, Jules, Si Oren, Ginger atau EP bernomor** memakai [panduan agent WID](engine/wid/SKILL.md). Jalankan `python3 tools/wid.py status` dan `python3 tools/wid.py check demo`. Kerjakan cerita sebagai data JSON. Untuk render dari JSON privat jalankan `python3 -IB MULAI.py EP30` sesuai nomor. Berkas HTML dari luar hanya acuan. Jangan menggambar ulang karakter, mengubah pengunci rilis, menerbitkan media privat, atau menukar dunia aktif untuk menjalankan WID.
- **Semua produksi WID v2 dan v3** memakai `MULAI.py` dari akar rilis tepercaya. Ubah hanya masukan JSON sesuai tugas. Jika dependensi kurang atau verifikasi gagal, hentikan render dan tunjukkan masalah. Jangan membuat program pengganti, mengedit kode, pin, bukti atau hasil lama. Kembalikan folder run asli, MP4 dan JSON keluaran. Periksa ulang dengan `MULAI.py ID --mode TAHAP --verify RUN` dari salinan bersih. Lihat [kontrak](engine/series/CONTRACT.md).
- Untuk permintaan tanpa konteks seri, gunakan dunia aktif. Nomor H01, H02 dan seterusnya tetap mengikuti dunia masing-masing.

## WID 3.1 · Produksi harian

Baca [aturan visual](engine/series/VISUAL.md) sebelum merender. Untuk agenda 2027 dan permintaan Shorts pilih ID dari paket privat, gunakan `--cut short` secara eksplisit dan periksa `visual=WID-3.1.0`. EP bernomor tetap menggunakan data klasik dengan tampilan 3.1. Instruksi ini mendahului contoh wide untuk produksi harian. Jangan menambah opsi gaya atau mengubah kode saat produksi.

## Jalur Blueprint 2.1

Baca `bible/dunia.json` untuk dunia aktif dan ikuti berkas memori yang dirujuk dari folder `bible/`. Pada 2.1 dunia aktifnya AFTER IV. Mulai dari `worlds/after-iv/episode.json` dan cocokkan status dengan berkas yang benar-benar tersedia. Jangan membuka `archive/` atau `worlds/after-iv/riwayat/` kecuali diminta menelusuri versi lama.

## Pembagian kerja

- **Kreator** menulis naskah, mengarahkan cerita dan memberi keputusan akhir. Pertahankan kata-katanya. Jangan menawarkan naskah penuh atau mengubah kalimat kecuali diminta.
- **ChatGPT** mencari ide, memeriksa fakta dan batas klaim, serta menyiapkan rekaman sesuai permintaan. Bahasa Indonesia memakai satu narator Camuy dari ElevenLabs. Bahasa Inggris menunggu pilihan kreator.
- **Dot** memakai Remotion dan SVG 2D di Dot Cloud untuk gambar, menyiapkan master bisu dan waktu per bahasa, lalu memasang WAV dengan FFmpeg. Untuk produksi panjang, gunakan eksekusi persisten dan simpan kemajuan. Komputer kreator hanya untuk membaca atau menyimpan hasil. Jika akses cloud tidak ada, kerjakan bagian editorial dan siapkan paket serah terima.
- Publikasi dan pengeluaran tambahan mengikuti izin kreator. Jangan unggah ke publik, memesan rekaman duplikat, mengubah visibilitas repo atau membuat promosi afiliasi atas inisiatif sendiri.

## Pilih pekerjaan

| Permintaan | Langkah |
|---|---|
| Status atau lanjut | Periksa `phase`, `next_task` dan pekerjaan di `worlds/after-iv/vo/rekaman.json`. Laporkan hasil terverifikasi, sumber yang tersedia di mesin ini dan bagian tertunda secara terpisah. |
| Pasang VO H01 | Baca `worlds/after-iv/vo/README.md`. Di akar jalankan `node tools/vo.mjs cek H01-ID` lalu `node tools/vo.mjs pasang H01-ID`. Bila hanya perlu menguji, gunakan `qc`. Jika hanya MP4 jadi yang tersedia, cocokkan dengan `verified_copy` dan gunakan salinan itu. |
| Siapkan VO baru | Periksa bahasa, versi, sumber dan izin. Mulai dari kalimat dalam `timing.json`. Suara pembuka H01 sudah masuk WAV penuh. Jangan membuatnya lagi. |
| Ide H02 dan seterusnya | Baca `bible/IDE.md`, `bible/METODE.md` dan profil dunia. Utamakan kegunaan sehari-hari, bukti visual dan batas klaim. Serahkan ide kepada kreator. |
| Naskah diterima | Cek keterbacaan, kesinambungan dan tempo. Tanyakan hanya masalah yang memengaruhi makna. Jika diminta mengedit H01, ubah sumber `engine/remotion/scripts/story.mjs` pada revisi terpisah, jalankan preflight dan perbarui pasangan media terkait. |
| Render baru | Ikuti `engine/remotion/README.md`. Uji potongan yang berubah sebelum render penuh. Gunakan kembali hasil yang sudah cocok. |
| Dunia lain | Ikuti `bible/PINDAH.md`. Buat profil dan memori terpisah. |

## Patokan H01 V8

1. Pertahankan master bisu ID dan EN, 1080 × 1920, 30 fps, 95 detik. Versi ID bersuara sudah tersedia sebagai salinan. WAV lengkap mulai dari nol. Gunakan master ID 1080p. Preview 540p dan edit berdurasi lain tidak cocok.
2. Rani dan Kakak diam. Satu narator orang ketiga. Kejelasan tindakan lebih penting daripada detail dekoratif. Gunakan bentuk SVG, benda besar, warna kontras, label dekat objek dan subtitle 2–4 kata. Hindari Blender, Three.js, stok, dialog, musik dan efek tambahan untuk versi ini.
3. Pertahankan kurva tekanan tunggal di `src/tankModel.ts` dalam engine. Akhir H01 hanya memperlihatkan pompa ban di meja. Jangan mengklaim alat telah dipakai atau berhasil, atau memperlakukannya sebagai panduan penyetelan instalasi.
4. Render lewat Chromium belum terverifikasi. Pemasangan WAV berjalan tanpa Chromium. Konfirmasi hasil melalui hash aliran gambar, dekode, pemeriksaan timing dan uji dengar.
5. Simpan hanya perubahan yang diperlukan, catat hasil dan tahap berikutnya per bahasa. Jangan mencatat kredensial, URL sementara atau media privat di Git. Bedakan tanggapan positif, persetujuan VO dan izin tayang.
