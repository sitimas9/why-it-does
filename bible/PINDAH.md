# Mengganti latar

## Pilih jenis perubahan

- **Pindah lokasi dalam satu musim.** Saat Rani beranjak dari bengkel ke gudang, keadaan lampu, air dan gerobak ikut berlanjut. Tambahkan lokasi pada episode yang sama.
- **Musim mandiri.** Untuk permintaan seperti “coba Rani dan Kakak terdampar di pulau”, gunakan [profil STRANDED](../worlds/stranded/profil.json) dan [memori pulau](../worlds/stranded/memori.json). Mulai Hari 1 dengan hubungan saudara yang sama. Ketiadaan air, alat dan pakaian perlu alasan yang sesuai dunia baru.
- **Sambungan antarmusim.** Jika diminta kreator, tutup masalah lama dahulu. Sebutkan peristiwa penghubung dan daftar benda yang benar-benar dibawa. Tandai sebagai draf sampai disetujui. Adegan Rani terbangun mendengar ombak setelah kota menyala adalah satu opsi.

## Uji pulau

| Waktu | Gambar | VO dan suara |
|---|---|---|
| 0–3 dtk | Kakak menarik peti di atas papan, kakinya bergeser. Rani menyentuh peti. Peti bergerak. | “Tadi berdua aja susah. Kok sekarang satu tangan cukup?” |
| 3–7 dtk | Kamera rendah. Batang berputar keluar dari belakang peti. Ombak mendekati bekas jejak kaki. | Bunyi kayu, lalu ombak. Narator diam. |
| 7–13 dtk | Perlihatkan keadaan sebelum dan setelah rol dipasang pada papan yang sama. Jaga beban, sudut dan lintasan tetap. | “Lihat bawahnya. Tadi petinya diseret. Sekarang kayunya yang muter.” |
| Sesudahnya | Roda kayu tertahan di pasir lunak. Rani melirik papan kedua. | Uji batas penjelasan sebelum menulis penutup. |

Waktu hanya rancangan. Jika kalimat pertama terasa terburu-buru, pakai “Kok sekarang enteng?” dan sisakan ruang untuk bunyi kayu.

## Menambah dunia ketiga

1. Salin folder contoh ke nama baru, misalnya `red-planet`. Ganti semua identitas, premis, properti dan pertanyaan. Kosongkan kejadian yang disetujui, daftar episode serta hasil render. Gunakan kunci pasangan dunia dan episode untuk membedakan dua H01.
2. Isi jalur profil dan memori pada [daftar dunia](dunia.json). Jalur dihitung dari folder `bible/`. Nama yang berstatus ide belum mempunyai berkas produksi. Uji draf tanpa mengubah dunia aktif.
3. Saat kreator meminta pergantian permanen, ubah `active` dan status kedua entri dalam satu commit. Pertahankan semua memori lama. Saat kembali, lanjutkan dari versi bahasa yang terakhir diperiksa.
4. Catat versi komponen karakter yang dipakai, perubahan kostum, posisi properti sebelum dan sesudah, bukti sains, sumber aset, status VO, pemeriksaan dan langkah selanjutnya. Untuk contoh tanpa hubungan tokoh yang sama, lihat [studi pasar](../worlds/after-iv/GANTI-LATAR.md).

Gunakan [uji penerimaan](UJI.md) sebelum menyerahkan proyek kepada AI lain.
