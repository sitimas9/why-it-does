# Kontrak adegan v2.0

Dua bentuk masukan diterima. [Satu adegan](../../episodes/body-on-autopilot/contact.json) langsung menjadi tes lima detik. Untuk [cerita lengkap](../../episodes/body-on-autopilot/demo.json), isi informasi dunia dan daftar `beats`. Jika alat agent mendukung structured output, gunakan [episode.schema.json](episode.schema.json). Setelah validasi struktur, selalu jalankan `check` untuk memeriksa hubungan antarbidang.

## Adegan singkat

```json
{
  "scene": "kitchen_morning",
  "characters": [
    {"id":"OREN_01","action":"push_object","target":"pan"},
    {"id":"JULES_01","action":"startle","after":"impact","delay":0.2}
  ],
  "camera": "follow_falling_object"
}
```

`delay` adalah detik relatif terhadap awal aksi yang ditentukan oleh `after`. Nilai `start` mengacu pada awal adegan. Nilai `impact` mengacu pada saat benda hasil `push_object` menyentuh lantai. Pada contoh, kaki mulai menjangkau gagang, menyentuh di 0,45 detik dan melepas di 0,72 detik. Waktu terbang dihitung dari tinggi dan percepatan pada [katalog](catalog.json). Jules mulai bereaksi 0,2 detik sesudah benturan. Itu keputusan dramatik untuk demo, bukan hasil pengukuran refleks.

## Dokumen cerita

| Kunci | Nilai dan perilaku |
| --- | --- |
| `engine`, `canon`, `world` | `2.0.0`, `WID-DUO-1.0.0`, `body-on-autopilot`. |
| `ep` | Bilangan bulat 1–9999. Nol khusus uji. |
| `stage` | `test` untuk percobaan, `draft` untuk proses kreatif, `ready` untuk ekspor penuh. |
| `topic` | Dua judul pendek dengan kunci `en` dan `id`. Gunakan judul yang muat dalam satu baris. |
| `entry`, `exit` | Kondisi pembuka dan rencana penutup. Penutup aktual disimpan tersendiri. |
| `initial` | Peta awal properti. Contoh `{"pan":"counter","spoon":"floor"}`. |
| `carry` | Diisi alat ketika ada catatan penutup aktual. Menautkan revisi catatan terdahulu. |
| `sources`, `fact_check` | Daftar URL publik serta keterangan klaim yang diperiksa. Keduanya harus terisi untuk `ready`. Validator memeriksa bentuk. Akurasi isi dan izin tetap perlu diperiksa manusia. |
| `beats` | 1–96 bagian tanpa celah. Jumlah durasi maksimal 1.800 frame. Untuk `ready` minimal 1.350 frame. |

## Satu bagian dalam beats

| Kunci | Aturan |
| --- | --- |
| `key` | Unik, 1–40 karakter. Awali dengan huruf Latin. Berikutnya huruf, angka, garis bawah atau hubung. |
| `frames` | Durasi dalam frame pada 30 fps. Minimal 15. Contoh 90 frame berarti tiga detik. |
| `still` | Opsional. Nomor frame relatif bagian, dari 0 sampai `frames−1`. Pilih momen kontak paling jelas. Default 46% perjalanan. |
| `scene`, `camera` | Satu nilai dari katalog masing-masing. |
| `characters` | Satu atau dua objek arahan gerak. Tokoh tanpa arahan tetap berada di set dalam keadaan santai. Gunakan kamera untuk memilih subjek. |
| `props` | Perubahan keadaan sebelum bagian dimulai. Nilai `counter`, `floor` dan `hidden`. Maksimal tiga benda per bidang. Kondisi bertahan sampai ada perubahan berikutnya. |
| `effects` | 0–3 efek unik. Efek berada di lapisan sementara. |
| `diagram` | Satu potongan penjelas. Saat tampil penuh, menutupi set dan karakter. |
| `note` | Catatan sutradara berisi antisipasi, kontak, reaksi, penutup dan hal yang harus dicek. |
| `en`, `id` | Kalimat narasi kedua bahasa. Pisahkan kartu subtitle dengan tanda pipa (U+007C). Maksimal lima kata dan 32 karakter per kartu. Minimal 11 frame per kartu. Sisakan tiga frame di ujung bagian. Draf boleh tanpa narasi. |

Tata letak dasar, angka fisika, jumlah anggota tubuh, warna, rasio render dan gaya teks bukan kolom episode. Penambahan kunci yang tidak dikenal, ID ganda, angka di luar rentang dan nama pose yang tidak cocok ditolak.

## Tokoh dan kendali

| ID | Aksi |
| --- | --- |
| `JULES_01` | `idle`, `curious`, `cold`, `startle`, `blink`, `sneeze`, `hiccup`, `tears`, `groove` |
| `OREN_01` | `idle`, `watch`, `cold`, `startle`, `blink`, `paw`, `judge`, `groove`, `push_object`, `tap_radio` |

Semua aksi menerima `id` dan `action`. Kendali tambahan meliputi `delay`, `after`, `amount` serta `blink` antara 0 sampai 1, `gaze` serta `lookY` antara −1 dan 1. `hold: true` menahan pose reaktif lebih lama. Pusat tubuh tidak ikut terbalik saat pandangan berubah.

- `push_object` memerlukan `target` berupa `pan`, `spoon`, `glass`, `onion` atau `toast`. Jika belum tercatat, target ditempatkan di tepi meja. Jika berada di lantai, jelaskan aksi pengembalian dahulu dan ubah `props`. Setelah dorongan, target otomatis pindah ke `floor`. Kamera `follow_falling_object` memerlukan aksi ini.
- `tap_radio` mengaktifkan gerak kaki ke tombol. Gunakan `effects` berisi `notes` untuk nada visual. Untuk bunyi, pasang audio yang berizin.
- Kedua aksi kontak memakai intensitas penuh, `after` bernilai `start` dan tanpa `hold`. Jangan menaruh `target` pada pose biasa.
- Hindari memaksa dua properti bersentuhan lewat catatan teks. Mesin menyediakan titik pijak dan posisi panggung yang terbatas. Periksa occlusion, yakni saat satu bentuk menutup bentuk lain, terutama pada close-up.

## Katalog visual

| Komponen | Pilihan |
| --- | --- |
| Latar | `kitchen_morning`, `living_room`, `workshop_evening` |
| Kamera | `two_shot`, `jules_close`, `oren_close`, `arm`, `counter`, `push_in`, `follow_falling_object` |
| Properti | `pan`, `spoon`, `glass`, `toast`, `onion`, `flour`, `radio`, `toaster`, `towel` |
| Efek | `wind`, `splash`, `sound`, `dust`, `notes`, `toast_pop`, `teardrop`, `steam`, `chills`, `hic`, `spoon_drop` |
| Diagram kulit | `arm`, `follicle`, `nerve`, `pull`, `wave`, `warm_air`, `fine_hair`, `wiring` |
| Diagram tambahan | `sound_path`, `blink_guard`, `sneeze_path`, `diaphragm`, `onion_cells` |

Pertahankan satu set untuk kesan kamera tak terputus. Kamera menginterpolasi akhir bidikan sebelumnya ke target berikut. Menukar `scene` akan mengganti latar pada batas bagian. Urutkan `follicle` → `nerve` → `pull` → `wave` untuk satu pembesaran berkesinambungan. Efek seperti `splash` dan `toast_pop` merupakan aksen visual. Efek tidak mengubah inventaris permanen. Catat perubahan benda yang benar-benar terjadi dengan `props`.

## Contoh pemulihan

| Pesan validasi | Perbaikan |
| --- | --- |
| Aset atau kode berubah | Cocokkan commit dan pulihkan file dari rilis yang dirujuk. |
| Kartu kurang dari 11 frame | Gabungkan dua frasa, pendekkan kalimat sesuai arahan atau tambah durasi. |
| Tidak cukup waktu untuk jatuh | Beri ruang untuk mencapai gagang, melepas, jatuh dan memantul. |
| Reaksi melampaui adegan | Kurangi delay atau tambah frame bagian itu. |
| Sambungan tidak cocok | Jalankan `sync` dan cek pembuka dalam salinan baru. |
| Kolom tidak diizinkan | Periksa skema. Untuk koreografi tambahan gunakan proses pengembangan komponen. |
