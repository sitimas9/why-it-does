# WID 3.1 · Aturan gambar untuk semua agen

Gunakan `python3 -IB MULAI.py --integrity` dari checkout tepercaya. Harus muncul `engine=3.1.0`, `visual=WID-3.1.0` dan 50 berkas terkunci. Semua render yang diterima memakai peluncur ini. Rig Jules dan Oren, warna kostum, posisi saku, pola belang serta format JSON klasik tetap. Profil berada di `engine/wid/catalog.json`. Produksi tidak memiliki opsi untuk mengganti profil. Setiap perubahan gaya memerlukan rilis engine dan tes ulang.

## Jalur kerja

- Untuk seri harian 2027 pilih tanggal sesuai paket privat. Kirim satu perintah dengan ID yang tercantum dan selalu gunakan `--cut short`. Default bahasa Inggris untuk YouTube. ID merupakan alternatif Facebook untuk tanggal itu. Satu hasil per hari.
- EP bernomor memakai data v2 di `private/wid/episodes` dan panggung 2D dengan tampilan 3.1. S01E memakai Segment Zero 1.2.0, Three r170, data privat dan rig yang sama. Mode wide tetap tersedia untuk edisi panjang terpisah.
- Naskah musim lama dengan identitas sumber 3.0.0 tetap diterima apabila hash dunia dan rencana cocok. Bangun ulang jobs dan hasil pada 3.1. Simpan folder run lama tanpa perubahan.
- Integritas mengikat hasil pada satu rilis resmi. Agen yang mengabaikan peluncur tidak bisa dipaksa oleh Git. Verifikasi hasil di salinan bersih dengan data privat yang sama. Laporan teks atau hash dari pihak pembuat saja tidak memverifikasi gambar.

~~~sh
python3 -IB MULAI.py --integrity
python3 -IB MULAI.py EP29 --cut short --lang en --check
python3 -IB MULAI.py EP29 --cut short --lang en --seconds 3
python3 -IB MULAI.py S01E01 --cut short --lang en --check
python3 -IB MULAI.py S01E01 --cut short --lang en --seconds 3
~~~

Untuk verifikasi ulang jalankan `python3 -IB MULAI.py EP29 --mode preview --cut short --lang en --verify RUN`. Ganti ID, tahap, bahasa dan RUN dengan folder keluaran sesuai tugas. Cocokkan profil, runtime, sumber, dimensi, durasi, sampel dan audio. Run yang lulus teknis masih memerlukan tinjauan kreator.

## Cara kerja profil

| Perubahan | Dampak dan batas |
|---|---|
| Tekstur, relief dan kekasaran | Kayu memakai material asli. Lantai jalan mendapat tekstur berulang dengan variasi normal dan kilap yang mengikuti nat. Grain 2D menempel ke latar. |
| Kontak dan bayangan | Occlusion ruang 3D dipadukan dengan bayangan kontak yang melebar dan memudar saat tokoh terangkat. Arah bayangan mengikuti matahari. Di 2D bayangan benda bereaksi terhadap tinggi jatuh dan pantulan. |
| Daun | Simulasi sederhana cahaya dari belakang hanya pada daun. Tidak melakukan simulasi hamburan volumetrik. |
| Air | Kamera cermin beresolusi rendah hanya di set air. Kontribusi pantulan berubah terhadap sudut pandang. Permukaan lain tetap memakai material asal. |
| Siluet | Pencahayaan tepi rig mengikuti arah cahaya dan rotasi bidang kamera. Warna asli karakter dilindungi dari pengaturan saturasi latar. |
| Jarak dan lampu | Kabut ruang dan luar berbeda. Bloom lebih rendah pada siang hari. Takarir ditambahkan sesudah pemrosesan. |
| Rentang tonal | Kurva pendekatan ACES dicampurkan 28% untuk dunia 3D. Transfer asli tetap dipakai pada bidang karakter. Ini bukan alur warna ACES lengkap. |
| Panggung klasik | Lapisan cahaya per set, tekstur tetap, tepi gambar halus dan bayangan kontak digambar sebelum teks. Panggung 2D tidak menjalankan shader 3D. |

## Membuat perbandingan yang dapat diulang

Satu beat klasik boleh menyertakan dua kolom berikut di samping kolom wajib. Pakai pasangan angka yang sama dari tebakan sampai ulang tayang. Nilai relatif merupakan bilangan bulat 1 sampai 9. Warna A jingga dan B teal.

~~~json
{
  "diagram": "compare",
  "experiment": {"kind": "drop", "a": 2, "b": 5, "phase": "run"}
}
~~~

`predict` menahan posisi awal. `run` memperlihatkan perubahan. `trace` menambahkan jejak atau penanda. Teks mengikuti EN atau ID. Gunakan model sesuai batas berikut.

| kind | Nilai A dan B | Hal yang tetap |
|---|---|---|
| drop | Laju mendatar | Ketinggian, kecepatan awal vertikal nol, hambatan udara diabaikan |
| swing | Panjang tali | Sudut awal kecil, gravitasi sama, redaman diabaikan |
| lever | Jarak dari titik tumpu | Gaya sama. Animasi menunjukkan arah putar, bukan besar sudut akhir |
| pulse | Jumlah siklus | Durasi dan amplitudo |
| echo | Jarak ke dinding | Cepat rambat sama, perjalanan pergi pulang |
| shadow | Jarak dari sumber titik | Ukuran penghalang dan jarak layar tetap. Skala jarak ilustratif |
| wheel | Jari-jari | Satu putaran tanpa selip |
| fill | Luas alas | Volume cairan sama, dinding tegak, kedalaman sama |

## Pemeriksaan gambar

1. Arahkan perhatian ke satu kejadian. Putar tiga detik pembuka tanpa suara.
2. Lihat satu frame sebelum, saat, dan sesudah kontak. Periksa apakah karakter berdiri pada permukaan yang benar, wajah terbaca dan benda tidak melayang.
3. Periksa layar ponsel. Takarir harus bebas dari diagram dan sudut yang ditempati tombol platform. Jangan menyerahkan gambar diam sebagai bukti gerak.
4. Jalankan `python3 -IB tools/wid.py test --browser` dan `WID_SZ_SMOKE=1 python3 -IB tools/series.py test` dengan dependensi asli untuk QC rilis. CI publik menguji kontrak tanpa pack privat.
5. Skrip, pack asli, folder run, spoiler dan media tetap privat. Kembalikan MP4, folder run dan laporan JSON. Publikasi dan penggunaan kredit memerlukan permintaan terpisah.
