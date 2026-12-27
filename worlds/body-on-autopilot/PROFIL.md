# Body on Autopilot · One Chaotic Morning

Kanal Why It Does menjelaskan satu kejadian melalui reaksi Jules dan Si Oren. Kode dunia `body-on-autopilot` berdiri sendiri. Latar, tokoh, nomor EP dan persetujuan produksi terpisah dari AFTER IV.

## Tokoh tetap

| ID | Yang harus terlihat | Gerak khas |
| --- | --- | --- |
| `JULES_01` · Jules | Pria dewasa muda berwajah bulat putih hangat. Satu jambul kecil, poni di kiri layar saat frontal, kaus teal dengan pita krem, jingga dan garis kuning. Saku di kanan tubuhnya. Sepatu cokelat. | Badan bereaksi, mata baru mencari penyebab. Sering merasa berhasil sesaat sebelum kejadian kedua. |
| `OREN_01` · Si Oren | Kucing betina tabby jingga bermata mint. Tiga garis dahi, empat belang punggung, tiga kumis tiap pipi, empat gelang ekor dan ujung krem. Ginger adalah alias lama. | Telinga atau mata lebih dulu, satu kaki depan menyusul. Wajah polos, tahan sebentar, kedip lambat. |

Gunakan [definisi bersama](../../engine/wid/characters/identity.json) dan [rig asli](../../engine/wid/characters/cast.js). Versi WID-DUO-1.0.0. Diagram dapat menutup kedua tokoh. Zoom mengubah ukuran tampak. Biarkan siluet, sisi saku, warna dan skala relatif mengikuti kode. Untuk melihat semua pose, jalankan `python3 tools/wid.py refs` dari akar.

## Cara membuat cerita

1. Pastikan ada satu masalah sehari-hari yang terbaca dalam tiga detik pertama bila audio dimatikan. Pilih satu pemicu yang bisa terlihat, titik kontak dan akibat.
2. Ikuti lintasan atau bentuk objek menuju penjelasan. Dahulukan gerak bagian tubuh sebelum memberi label. Tahan satu reaksi untuk komedi. Variasikan siapa yang memulai masalah.
3. Tutup pertanyaan sebelumnya, lalu biarkan satu benda memberi petunjuk untuk episode berikutnya. Periksa apakah awal dan akhir nyaman diputar berulang. Posisi properti, pencahayaan dan arah gerak tetap harus masuk akal.
4. Gunakan narator orang ketiga. Tokoh diam. Untuk YouTube AS pilih EN. Untuk Facebook Indonesia pilih ID. Jaga aksi yang sama pada kedua versi. Pertahankan kalimat kreator dan beri tahu bila waktunya perlu disesuaikan.
5. Periksa klaim terhadap sumber tepercaya sebelum final. Gambar potongan tubuh adalah ilustrasi sederhana. Pisahkan mekanisme nyata, dugaan dan lelucon. Jangan menjadikan kejadian animasi sebagai petunjuk eksperimen berbahaya.

## Serah terima

[Memori publik](memori.json) mencatat identitas dunia. Periksa `python3 tools/wid.py status` untuk berkas yang benar-benar ada di mesin ini. Catatan penutup aktual berada di `private/wid/continuity/`, sumber naskah di `private/wid/episodes/` dan hasil di `private/wid/runs/`. Untuk perpindahan mesin, salin hanya sumber privat yang diperlukan melalui penyimpanan privat milik kreator. Git menyebarkan engine dan contoh teknis. Nomor episode tertinggi belum tentu selesai.

Panduan agent dan contoh perintah tersedia di [Engine v2.0](../../engine/wid/SKILL.md).
