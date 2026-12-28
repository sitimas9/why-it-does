# Kontrak serial dan QC

## Sumber

Sumber publik terdiri atas profil dan playlist pada `worlds/one-cat` serta satu demo yang berdiri sendiri. Setiap naskah asli tinggal di `private/one-cat/S01/S01E##.json`. Salin sumber ke tempat privat yang aman sebelum revisi. Edit JSON sumber, bangun ulang dan periksa perubahan. Jangan mengedit salinan dalam folder run.

| Objek | Aturan |
| --- | --- |
| world.json | Kunci satu huruf menunjuk ke ID stabil. Klaim berjumlah 12, termasuk Jules. Alias tidak menambah pemain baru. |
| season.json | Urutan episode, keadaan awal, batas kehadiran, pasangan petunjuk dan jawaban. Alamat 3.11 berarti episode 3 adegan 11. |
| canon.lock.json | Kecocokan dunia dan rencana privat. Perubahan rencana memerlukan revisi seluruh dokumen terkait. |
| before, changes, after | Nilai awal sama dengan akhir sebelumnya. Terapkan changes pada kunci lama dan periksa seluruh after. |
| guard, question, turn | Hal yang masih dirahasiakan, pertanyaan penonton, konsekuensi dramatis. |
| art, pin, tease, science | Brief visual, pertanyaan penonton, kartu akhir teaser, ID batas klaim di world.json. |
| scenes | Dua belas adegan. Total 360–720 detik. Dua adegan pertama membentuk teaser 45–60 detik. |
| plants, pays | Petunjuk ditanam sekali dan dibayar sekali di alamat yang direncanakan. |
| archive | Beri bingkai pada rekaman dan kilas balik. Tinjau usia, pengetahuan dan penampilan tokoh. |

## Adegan

- `n` berurutan mulai 1. `seconds` bilangan bulat 5–50. `location` menunjuk set di dunia. `light` memilih dawn, day, dusk atau night.
- `cast` menyebut satu hingga empat fokus utama unik. `block` regular untuk kelompok, rhythm untuk interaksi meja, lineup untuk pengenalan para pengaku, ensemble untuk seluruh pengaku. Job menyertakan seluruh pemain latar bila diperlukan.
- `prop` berasal dari katalog dunia. `reaction` memilih curious, watch, judge, blink, paw, cold, tears, groove atau startle. Shot membawa nama kontrol yang sah untuk kedua rig. Nama aksi bebas hanya petunjuk animator.
- `action` terdiri atas tiga uraian konkret. A menata ruang, B mengisolasi tindakan, C memberi akibat. Waktu akhir eksklusif. Klip yang perlu dipecah menjadi take kecil disatukan dulu hingga durasi ID semula.
- `vo` memuat en dan id. `sound` untuk catatan sutradara. Pisahkan pengucapan dari teks grafis dan bunyi. Jangan memotong narasi mengikuti pergantian kartu subtitle.
- Jangan menyuntikkan kode, warna atau pakaian ke adegan. Gunakan aset kanonik dan bentuk vektor asli. Font Montserrat beserta lisensi OFL tersedia di engine/wid/style.

## Jalur gambar serial

[Segment Zero](segment/README.md) memakai rig dari WID dan arahan privat dalam folder `direction`. Setiap job memiliki ID shot, rentang frame setengah terbuka, `renderer` dan `command`. Perintah dihasilkan dari ID episode, cut dan shot tervalidasi. Jangan menjalankan teks naskah sebagai perintah. Rilis stage menyimpan identitas perangkat, ukuran buffer, hash arahan dan versi modul dalam receipt. Perubahan gerak harus melewati tinjauan visual meski urutan cerita tetap sama.

## Gambar dan suara

1. Tinjau frame awal, satu frame sebelum dan sesudah setiap kontak, potongan terakhir serta jembatan episode. Periksa arah gerak, pengulangan prop dan eyeline. Untuk duo pada bidang yang sama, pakai piksel per meter adegan dibagi unitsPerMetre dari WIDCast.LAYOUT. Jangan memakai skala X negatif. Jaga saku Jules. Kaki, telinga, belang dan ekor Oren tetap lengkap.
2. Posisikan penyebab dulu, arahkan mata dan sisakan waktu untuk lelucon. Jangan kunci semua gestur ke awal kalimat. Ikuti gerak badan dengan kamera. Potong ke jarak lebih dekat hanya ketika ada informasi baru.
3. Hindari pengisi suara yang membacakan kata per kata. Pilih satu narator orang ketiga. Dengarkan dalam kecepatan normal, rekam ulang hanya bagian yang diizinkan. Mix harus memuat semua jeda. Durasi toleransi awal 40 ms, keluaran AAC 60 ms. Sinkronkan subtitle ulang setelah mix.
4. Untuk materi akhir pakai frame progresif berukuran tepat dengan laju konstan 30 fps, warna SDR, tanpa metadata rotasi dan tanpa musik tak berizin. Satu klip MP4 per shot. Jangan gunakan ulang susunan horizontal sebagai crop otomatis untuk teaser. Gambar keluaran H.264 yuv420p, AAC bila ada mix. FFprobe dan dekode penuh menguji keluaran. Pengujian teknis tidak mendeteksi keputusan visual yang keliru.
5. Periksa takarir dan sumber fakta. Lihat penutup di ponsel dan komputer. Bedakan animatik, klip hasil animasi, master ulasan, dan izin unggah. Jangan mengubah status karena sebuah file berhasil dibuat.

## Rilis

Pemeriksa membandingkan digest data dan aset visual terhadap release.json serta paket v2, dan mengikat revisi episode ke seluruh pendahulu. Gunakan checkout dari commit yang dipercaya. Digest lokal membantu mendeteksi perubahan berkas, tanpa membuktikan siapa pengeditnya. Untuk pengembangan engine, lakukan pembaruan aset dan tes pada revisi terpisah. Pertahankan simbol dunia dan rilis lama untuk regenerasi.
