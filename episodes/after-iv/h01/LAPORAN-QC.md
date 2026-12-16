# AFTER IV · Hari 1 / Laporan render dan pemeriksaan

**Air Terakhir di Bengkel** · 01:35 · 1080 × 1920 · 30 fps · H.264 / yuv420p · tanpa jalur audio

| Bahasa | Kalimat VO | Kartu subtitle | Frame terdekode | Ukuran MP4 (byte) |
|---|---:|---:|---:|---:|
| ID | 43 | 81 | 2.850 | 43.256.660 |
| EN | 44 | 85 | 2.850 | 43.268.979 |

## Yang sudah dirender

Dua pass penuh dengan props bahasa berbeda dari satu komposisi React/SVG. Dari ketukan pertama, aliran air dan lampu yang padam menceritakan keganjilan tanpa suara. Tiga percobaan keran, penampang, kilas balik, gerak membran, garis nyala pompa, sisa air, katup dan pompa ban tampil dalam sepuluh adegan. Tidak ada shot yang diganti kartu teks sementara.

Patokan durasi adalah seluruh naskah hingga **01:35**. Berhenti pada 01:25 akan memotong adegan terakhir. Ada 34 shot, termasuk sisipan reaksi singkat. Tidak ada penguluran rekaman lama. Semua ilustrasi pada layar dibuat dari bentuk vektor, tanpa model 3D atau stok.

## Pemeriksaan yang dilakukan

- **Instalasi dan sumber.** Instalasi bersih dari lockfile, TypeScript, bundling native Remotion dan sepuluh uji still dari salinan baru berhasil. Salinan uji menghasilkan timing JSON yang identik.
- **Gerak dan kesinambungan.** Bentuk tangan saat meraih ember, titik kontak, arah tatapan, posisi tuas dan tetesan penutup diperiksa dan direvisi. Pemeriksaan kode mencakup 1.035 frame bengkel tanpa parameter bahasa. Untuk 1.815 frame tangki, perbandingan SVG ID dan EN menghasilkan geometri identik baik saat label disembunyikan maupun saat hanya isi elemen teks disisihkan. MP4 tidak identik per byte karena tulisan dan kompresi berbeda.
- **Perbandingan video.** Semua 2.850 pasang frame dibandingkan pada 135 × 240 piksel setelah area tulisan disisihkan. Cakupannya 86,77% dari gambar. Selisih rata-rata kecerahan ID dan EN adalah 0,0819 pada skala 0–255. Uji ini melengkapi pemeriksaan geometri sebelum kompresi.
- **Kurva tekanan.** Dari seluruh frame panel tangki, tekanan turun pada 818 frame saat keran terbuka, naik pada 353 frame saat pompa aktif, dan tetap pada 644 frame. Jarum berhenti saat keran ditutup. Pada titik akhir, posisi membran masih menyisakan air. Katup diperlihatkan tersendiri dan pompa ban hanya terlihat di meja.
- **Uji dari piksel MP4.** Arah jarum diukur pada seluruh 300 frame uji keran tiap bahasa (00:33–00:43). Tiga kondisi terlihat sesuai urutan: aliran utuh, aliran terhenti dengan jarum tetap, lalu aliran melemah menjadi tetes terpisah. Pada interval tutup, tidak ada pancaran air yang terdeteksi di bawah mulut keran. Jeda ini disengaja, bukan render yang terhenti.
- **Keterbacaan.** Sebanyak 166 kartu menggunakan 2–4 kata. Posisi pusat subtitle sekitar 70% tinggi video. Uji masker putih mencakup 2.820 frame yang memuat subtitle di setiap versi. Tiga puluh frame lainnya sengaja tanpa teks bawah, termasuk jeda 14 frame menjelang penutup. Uji ini memeriksa letak dan kontras tulisan terhadap pola yang dirancang, bukan transkripsi OCR.
- **File final.** FFprobe memeriksa format. FFmpeg mendekode 5.700 frame tanpa galat, dan setiap MP4 hanya memuat satu stream video. Pemeriksaan visual memakai 36 sampel per versi dari file final, mencakup awal, pertengahan tiap shot dan akhir. Gambar QC-KONTAK.jpg merangkum 16 cuplikan, dua baris teratas ID dan dua baris terbawah EN. SHA-256 berkas paket ada di SHA256SUMS.txt.

## Kendala dan batas hasil

Remotion 4.0.550 berhasil membangun bundle. Unduhan Chrome bawaannya mengalami timeout. Chromium headless terpisah bisa dibuka, tetapi server lokal renderer berhenti dengan `uv_interface_addresses returned Unknown system error 1`. Satu percobaan rasterisasi pengganti menggunakan resvg gagal pada shot tangki. Tidak ada frame dari percobaan tersebut yang dipakai.

**MP4 final tidak dibuat lewat renderer Chromium.** Keduanya memakai komponen Stage milik proyek Remotion yang sama, dijalankan per frame melalui React DOM, Fontkit, Sharp/librsvg dan FFmpeg 7.1.6 di cloud. Tidak ada pemrosesan di komputer lokal. Jalur alternatif Chromium disertakan untuk mesin yang mendukungnya, tetapi render penuh melalui jalur itu belum terverifikasi.

Gerak tokoh adalah animasi pose 2D dengan transform, bukan akting bibir atau animasi gambar-ulang setiap frame. Panel tekanan adalah ilustrasi untuk skenario fiksi, bukan instruksi penyetelan instalasi sesungguhnya. VO, musik dan efek suara tidak dibuat. Timing kalimat masih berupa panduan editorial, belum diselaraskan dengan rekaman VO.
