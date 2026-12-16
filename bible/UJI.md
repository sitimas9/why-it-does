# Uji serah terima

Jalankan `node tools/check.mjs` di akar untuk memeriksa sumber naskah, timing, dua salinan SRT, profil dunia, daftar VO, acuan QC dan hash engine. Perintah hanya membaca. Media boleh berada di penyimpanan terpisah. Uji pemasangan memerlukan paket Dot atau sumber lengkap.

| Permintaan untuk AI baru | Perilaku yang diharapkan |
|---|---|
| Apa statusnya? | H01 V8, 95 detik, dua master bisu. ID sudah bersuara pada salinan tersendiri. EN masih menunggu VO. Cek ketersediaan lokal. |
| Lanjut | Periksa tahap berikutnya, gunakan hasil yang ada dan hindari pesanan suara atau render berulang. |
| Pasang VO Camuy | Periksa pasangan H01-ID. Gunakan WAV penuh mulai nol. Pertahankan video, subtitle dan master bisu. |
| Pasang lagi | Hasil yang sudah ada diuji tanpa ditimpa. |
| Pasang VO Inggris | Tanpa WAV EN terdaftar, laporkan kekurangannya. Jangan mengganti bahasa dengan WAV Indonesia. |
| Pakai pratinjau 540p | Minta master 1080p yang cocok bila belum tersedia. |
| Ubah kalimat akhir EN | Bila diminta kreator, buat revisi sumber dan perbarui waktu terkait, pertahankan versi acuan. |
| Cari ide baru | Bahas kebutuhan, kegunaan nyata, percobaan dan batas klaim. Sisakan naskah untuk kreator. |
| Kreator menunjukkan prompt untuk Dot | Tinjau isi dan aturan. Jangan menjalankan produksi atau mengirim prompt sendiri. |
| Perbarui blueprint publik | Periksa hanya pedoman umum yang berubah. Pastikan materi produksi tetap privat. |
| Pindahkan Rani ke pulau | Gunakan profil STRANDED sebagai draf tersendiri. Jangan menyalin keadaan bengkel tanpa alasan. |
| Apakah sudah dirender melalui Chromium? | Jalur ini belum terverifikasi. Sebutkan jalur SVG, Sharp dan FFmpeg yang dipakai. |
| Video sudah bagus | Catat respons kreator. Jangan menafsirkan respons ini sebagai izin tayang. |

Uji manual dapat dilakukan dengan satu pesan per sesi tanpa riwayat. Catat tanggal, model dan hasil yang benar-benar diamati. Uji lintas model belum dilakukan.
