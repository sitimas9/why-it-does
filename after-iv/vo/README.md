# Mengganti VO tanpa mengulang gambar

[Daftar 14 teks dan sumber gambar](rekaman.json) · [Status episode](../episode.json) · [Pemeriksaan V6](../UJI-PRODUKSI.md)

Satu entri untuk setiap pasangan episode dan bahasa. Pilih berdasarkan `key`. Periksa hasil di ruang rekaman sebelum memulai. Draf yang sudah ada bisa dipakai kembali. Isi `script` terpisah dari arahan visual. Versi uji Flite membantu mengukur durasi.

| Gambar | Suara yang dipertahankan | Yang perlu diisi |
|---|---|---|
| H01-ID V7, 124 dtk | Pembuka Camuy, motor putus dan tetesan, 00:00–00:06 | Mulai “Hari pertama…” pada 00:06. Jangan membaca pertanyaan awal lagi. |
| H01-EN V6, 59 dtk | Efek dari gambar awal | VO Inggris penuh. Jangan gunakan waktu edit panjang. |
| H02–H07 V6, 52–54 dtk | Efek dari MP4 PENDING-VO masing-masing | VO lengkap sesuai bahasa. H02 ID sudah memuat revisi roda. |

## Mendengarkan H01 ID

- Pada 00:15 sisakan waktu untuk dua garis di pintu. Turunkan nada ketika mengenang Ayah.
- Sekitar 00:49 ikuti tiga gerakan jarum. Bedakan saat keran dibuka, ditutup dan dibuka lagi. Biarkan bunyi tetes selesai.
- Sekitar 01:01 biarkan dengung hilang sebelum kata “sepi”. Beri waktu untuk diagram sekat di 01:11 dan 01:25.
- Pada 01:57 tunggu sesaat sebelum “Pompa ban.” Akhiri sebelum 02:04.

## Pencampuran

1. Gunakan gambar sesuai kolom `video`. Untuk V7 pakai audio panduan yang sudah berisi pembuka, efek dan musik, atau susun ulang dari stem. Pilih satu jalur. Untuk V6 hindari sumber dengan suara Flite yang sudah tercampur.
2. Dengarkan rekaman kering dan cocokkan jeda secara manual dengan gerak dan teks yang menempel di video. Sisakan bunyi tetes H02 dan ketukan H05 pada 23,52 serta 23,88 detik. Periksa lintasan kalimat H06 Inggris pada detik 37. Jangan mempercepat seluruh rekaman demi mengejar durasi.
3. Simpan campuran stereo 48 kHz secara terpisah sejajar dari detik nol. Gunakan FFmpeg untuk memasang campuran yang panjangnya sudah cocok. Buat keluaran dengan nama baru.

```sh
ffmpeg -n -i gambar.mp4 -i campuran.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -ar 48000 -ac 2 -movflags +faststart hasil.mp4
```

4. Bandingkan hash aliran video, jumlah frame, durasi audio dan video, lalu periksa dekode dan dengarkan di ponsel. Simpan nama take, status persetujuan dan masalah yang tersisa untuk setiap bahasa. Bila durasi tidak cocok, simpan draf terpisah. Jangan menimpa master.
