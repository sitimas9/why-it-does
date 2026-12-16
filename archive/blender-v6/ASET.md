# Memindahkan proyek Blender ke lingkungan lain

Panduan ini membantu AI atau editor membedakan bahan yang bisa dipakai untuk menulis, menyunting dan melanjutkan animasi. [Paket publik](AFTER-IV-V6-Pindah-AI.zip) menyertakan dua cuplikan, gambar pembanding dan denah. [Master Lite](aset/AFTER-IV-V6-Master-Lite.zip) berisi master Blender 4.3.2 yang bisa diedit, dua adegan pilot, panduan rig, pose dan gambar pembanding. Tidak ada foley terpisah atau checkpoint di Lite. Versi ini sudah diuji dengan autoexec mati dan kedua scene aktif secara bergantian. Rujukan “privat” di dalam arsip berasal dari saat ekspor. Master Lite kini disertakan di repo atas permintaan pemilik.

[ZIP produksi](batch-01/AFTER-IV-H01-H07-Produksi.zip) berisi arahan awal, naskah dan SRT draf. [Instruksi asli](batch-01/AFTER-IV-H01-H07-Dots.md) adalah arsip. Jangan menjalankan kembali tugas gambar yang telah selesai. Untuk pekerjaan audio gunakan [naskah terbaru per bahasa](vo/rekaman.json).

Gunakan [prompt Dots](AFTER-IV-Ekspor-Master-Dots.md) untuk mengekspor master secara privat. Mengunggah prompt ke GitHub tidak menjalankan ekspor.

Untuk memeriksa unduhan, cocokkan SHA-256 dengan [daftar checksum](SHA256SUMS). Ekstrak ZIP lalu jalankan `python3 verifikasi.py` di folder AFTER-IV-V6. Pemeriksaan ini hanya menguji integritas berkas paket.

| Bahan | Yang bisa dilanjutkan | Yang harus diperiksa |
|---|---|---|
| Panduan dan catatan episode | Cerita, arahan aksi, lokalisasi | Versi catatan dan keputusan kreator |
| JPG pembanding dan dua MP4 | Uji urutan, tempo, bunyi dan kontinuitas | Durasi, objek yang terlihat dan bagian yang perlu digambar |
| Denah awal Blender | Pemulihan skala, komposisi dan empat kamera uji | Pengecekan awal di Blender 4.3.2 menghasilkan 675 objek dan nol armature. Jangan menggantikan master dengan file ini. |
| Master dan sumber pendukung | Perubahan pose, kamera, properti dan animasi | Buka salinan di lingkungan bersih. Pastikan versi cocok, kedua hari tersedia dan kontrol bekerja. |

## Uji saat menerima master

1. Cocokkan checksum ZIP dengan catatan pengirim. Ekstrak ke folder baru. Baca daftar versi, lisensi, ekstensi, font, cache dan skrip sebelum membuka proyek. Matikan eksekusi otomatis saat pemeriksaan awal.
2. Pastikan jalur aset relatif atau aset tertanam. Cek berkas tertaut, tekstur, efek suara, perpustakaan rig dan sumber terpisah. Laporkan mana yang memang digabung saat penyuntingan.
3. Temukan adegan atau rentang waktu masing-masing hari, kamera aktif, pengaturan warna dan laju frame. Gunakan pemetaan waktu yang disertakan pengirim. Jangan asumsikan nomor frame awal kedua hari sama.
4. Geser waktu di salinan tanpa menyimpan. Periksa hilangnya cahaya lampu di H01 dan pose mengangkat galon di H02. Periksa dua karakter bisa diubah secara independen, termasuk bila kontrolnya prosedural. Jangan menyalakan skrip asing hanya agar uji tampak lolos.
5. Catat bukti yang benar-benar diperiksa dan bagian yang gagal. Jika hanya ada denah atau pratinjau, lanjutkan naskah atau susunan adegan. Jangan membuat ulang wajah dari nol selama sumber asli masih bisa dipulihkan.

Simpan master sumber tanpa perubahan. Buat salinan kerja per episode, pisahkan rekaman narator, efek, subtitle dan ekspor setiap bahasa. Catat versi induk untuk tiap perubahan.

Jalankan `sha256sum -c SHA256-PAKET.txt` dari folder after-iv untuk memeriksa [dua ZIP tambahan](SHA256-PAKET.txt).
