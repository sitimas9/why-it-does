# Dari ide ke episode

Ukuran keberhasilan pertama ialah apakah penonton paham apa yang terjadi dan bisa menjelaskan satu hal yang berguna. Uji gambar dalam keadaan bisu. Kemudian nyalakan VO dan periksa apakah penyebab, batas penjelasan dan manfaatnya menjadi lebih jelas.

## 1. Tetapkan satu masalah

Gunakan [lembar ide](IDE.md). Sebelum membuat visual, catat lima hal berikut.

| Pertanyaan | Contoh H01 |
|---|---|
| Masalah | Listrik padam saat mereka menampung air. |
| Pertanyaan utama | Kenapa keran masih mengalir setelah pompa mati? |
| Jawaban | Udara yang tertekan dalam tangki bermembran mengembang dan mendorong air ketika keran dibuka. |
| Batas kasus | Adegan memakai tangki bermembran. Ketinggian, kondisi sistem dan tekanan memengaruhi aliran nyata. |
| Fakta dan fiksi | Mekanisme digambarkan secara relatif. Sisa air dan temuan pompa ban adalah bagian dari cerita. |

Utamakan masalah sehari-hari yang hasilnya dapat dilihat. Jika suatu solusi belum diuji, jangan menjanjikan keberhasilan. H01 menutup pertanyaan tentang aliran air. Pertanyaan tentang pompa ban tetap terbuka.

## 2. Uji pembuka dan kesederhanaan

Usulkan hingga dua pilihan gambar pembuka. Nilai 0–2 untuk tiap sifat berikut. Apakah kejadian cepat dipahami dalam tiga detik, jelas tanpa suara, menimbulkan rasa ingin tahu, memberi bukti di layar, dan akurat? Jelaskan kekurangan dengan satu perubahan konkret.

Mulai dengan objek yang sedang beraksi. Isi layar dengan benda, tangan dan perubahan yang diperlukan. Rani atau Kakak cukup mengalihkan mata, meraih benda atau bereaksi. Pertahankan sudut kamera untuk percobaan sebelum dan sesudah. Jika gerakan dapat dihilangkan tanpa mengurangi pemahaman, hilangkan.

## 3. Susun urutan dan tempo

| Urutan | Fungsi | Contoh dari H01 V8 |
|---|---|---|
| 0–6 dtk | Tampilkan kejadian ganjil | Lampu padam, air masih mengalir |
| 6–22 dtk | Buat kebutuhan dan keputusan tokoh terlihat | Pulang ke bengkel, meraih ember, menutup keran |
| 22–43 dtk | Beri petunjuk dan uji dugaan | Ikuti pipa, bandingkan jarum saat keran dibuka dan ditutup |
| 43–74 dtk | Jelaskan sebab lewat perubahan yang terlihat | Air, membran dan udara saat tangki diisi dan dikosongkan sebagian |
| 74–85 dtk | Tunjukkan apa yang berubah | Pompa tidak menyala, aliran melemah |
| 85–95 dtk | Akhiri dengan pertanyaan berikut | Katup, tatapan dua saudara, pompa ban |

Untuk episode baru, ukur waktu dari pembacaan naskah dan jeda melihat aksi. Sasaran awal bisa 45–60 detik jika pesannya muat. Bila padat, bawa bagian yang perlu diringkas ke kreator atau ubah timing sebelum render. Pertahankan master H01 pada 95 detik.

## 4. Naskah dan dua bahasa

- Kreator menulis naskah. Beri umpan balik tentang fakta, tempo dan adegan. Adaptasi bahasa hanya saat diminta. Pertahankan isi dan maksud, sesuaikan humor dan jeda ke bahasa sasaran.
- Gunakan satu narator orang ketiga. Rani dan Kakak tidak berbicara. Jaga kehangatan dan ritme percakapan Camuy untuk ID. Narator EN masih perlu dipilih.
- Rekam dari kalimat utuh. Satu kalimat dapat melintasi beberapa kartu. Label, petunjuk akting dan penanda waktu tidak dibaca.
- Subtitle tebal bertepi gelap, 2–4 kata per kartu, pusat sekitar 68–72% tinggi layar. Sisakan ruang untuk tombol di kanan dan bawah. Label kecil mengikuti objek.
- Uji bahasa yang paling padat sebelum mengunci gambar. Catat revisi jika durasi atau kata berubah. Satu WAV hanya cocok dengan bahasa dan versi waktunya.

## 5. Gambar dan mekanisme

Dot membuat subagent di Dots Cloud dan menggunakan GPT-6.3 Astra Persistent tanpa memakai kuota Codex kreator. Buat ilustrasi 2D dengan Remotion, React dan SVG. Uji potongan pendek menurut [pedoman produksi](PRODUKSI.md). Gunakan pengendali yang konsisten untuk hubungan sebab akibat.

Dalam H01, tekanan relatif di [tankModel.ts](../engine/remotion/src/tankModel.ts) menggerakkan membran, ruang udara, permukaan air dan jarum. Waktu menentukan kapan pompa atau keran aktif. Uji apakah jarum turun saat air keluar, tetap saat keran ditutup dalam percobaan, dan naik ketika tangki diisi. Skala ilustratif tidak menunjukkan angka setelan peralatan.

## 6. Catatan fakta dan aset

Catat waktu, klaim, sumber primer atau institusi, lokasi bukti, batas kasus dan status verifikasi. Untuk tindakan berisiko, cek panduan pabrikan atau ahli sebelum merancang demonstrasi. Pisahkan ilustrasi cerita dari prosedur nyata.

Untuk aset catat asal, pemilik, izin edit dan penggunaan komersial, tanggal, bagian yang dipakai dan kewajiban kredit. Buat ilustrasi sendiri. Jangan mengambil karakter, suara atau video dari referensi hiburan. Gunakan VO yang diberikan untuk episode tersebut. Simpan rekaman dan data akun di ruang privat.

## 7. Serah terima dan QC

1. Dot menyerahkan master bisu, SRT, waktu kalimat, lembar VO dan catatan pemeriksaan. Arsipkan kondisi akhir cerita.
2. Kreator membuat dan memasang VO sendiri menggunakan lembar waktu per bahasa. Serahkan master bisu dan petunjuk peralihan bahasa dalam paket privat.
3. Gunakan [panduan VO](../worlds/after-iv/vo/README.md) untuk permintaan pemasangan khusus yang disetujui kreator. Simpan master, WAV, salinan bersuara dan laporan secara terpisah.
4. Periksa format, jumlah frame, dekode, hash video dan jeda. Putar di HP tanpa suara lalu dengan suara. Periksa subtitle, label, kontak benda, zona aman dan kejelasan narator. Gunakan H01 sebagai acuan dengar sekitar −16 LUFS terintegrasi, dengan puncak sejati di bawah −1 dBTP.
5. Tandai bagian yang belum diuji. Tinjauan teknis dan uji dengar manusia punya fungsi masing-masing.

## 8. Keputusan

Catat persetujuan naskah, gambar, VO final dan publikasi secara terpisah. Pertahankan keputusan per versi dan bahasa. Hanya tayangkan versi yang disetujui melalui tujuan yang diizinkan kreator.
