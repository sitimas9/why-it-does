# AFTER IV · H01 · Air Terakhir di Bengkel

V8 menggunakan 10 adegan dan 34 shot sepanjang 95 detik. [Proyek Remotion](../../../engine/remotion/README.md) menghasilkan dua master bisu. Penggabungan VO dilakukan secara terpisah. Simpan media privat di luar Git.

| Berkas | Fungsi |
|---|---|
| [VO-CUES.md](VO-CUES.md) | Kalimat ID dan EN serta waktu target editorial |
| [timing.json](timing.json) | Adegan, shot, kalimat, kartu dan kurva tekanan |
| [AFTER-IV-H01-ID.srt](AFTER-IV-H01-ID.srt) dan [AFTER-IV-H01-EN.srt](AFTER-IV-H01-EN.srt) | Subtitle sumber yang sudah terlihat di MP4 |
| [LAPORAN-QC.md](LAPORAN-QC.md) | Pemeriksaan kedua master bisu saat render. Lembar gambar tersedia terpisah dalam ZIP. |
| [VO-Camuy-ID.json](VO-Camuy-ID.json) | Perkiraan awal dan akhir suara pada 43 kalimat, relatif terhadap awal WAV |
| [QC-VO-ID.md](QC-VO-ID.md) dan [hasil-vo-id.json](hasil-vo-id.json) | Pemeriksaan salinan MP4 Indonesia bersuara |

**Camuy ID** sudah dipasang dan diperiksa. Pembuka enam detik yang dipilih kreator dipakai kembali. **EN** memiliki gambar dan teks, belum memiliki VO. Lihat [cara memasang suara](../../../worlds/after-iv/vo/README.md).

Untuk revisi yang diminta, ubah `engine/remotion/scripts/story.mjs` dalam salinan kerja. Jalankan `npm run preflight`, lalu `node scripts/cue-sheet.mjs` di folder engine. Buat snapshot baru berisi timing, dua SRT dan lembar rekaman. Jika gambar, subtitle atau waktu berubah, periksa kembali kecocokan sumber audio dan visual. Simpan snapshot terverifikasi ini.
