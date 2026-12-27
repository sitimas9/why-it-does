# One Cat, Twelve Owners · Season 1

Satu poster kucing hilang, sebelas pengunjung di depan pintu Jules, dan seekor kucing yang jadwalnya lebih padat daripada mereka semua.

[Data playlist](playlist.json) · [Profil publik](world.json) · [Panduan agent](../../engine/series/SKILL.md)

| Urutan | YouTube · EN | Adaptasi ID |
| --- | --- | --- |
| S01E01 | That's My Cat! | Itu Kucingku! |
| S01E02 | The Great Food War | Perang Mangkuk |
| S01E03 | The Double Life | Hidup Rangkap |
| S01E04 | Where Does She Go at 3 AM? | Jam Tiga, Dia ke Mana? |
| S01E05 | The Thirteenth Owner | Majikan Ketiga Belas |
| S01E06 | The Day She Didn't Come Home | Hari Si Oren Tak Pulang |
| S01E07 | Twelve Enemies, One Team | Dua Belas Musuh, Satu Tim |
| S01E08 | Before Jules | Sebelum Jules |
| S01E09 | The First Owner | Majikan Pertama |
| S01E10 | Who Does She Choose? | Siapa yang Dia Pilih? |

## Siapkan urutan

Jadikan sepuluh episode utama satu playlist berurutan. Tempatkan teaser vertikal di daftar berbeda agar alur setiap bagian utuh. Pilih bahasa sesuai kanal. Salin judul dan deskripsi dari hasil ekspor dan tinjau sebelum dipakai.

~~~sh
python3 tools/series.py playlist
~~~

Setelah ada ID video nyata, simpan pemetaan kode episode ke ID video dalam JSON lokal, misalnya satu objek dengan kunci S01E01 dan nilai string 11 karakter dari video milik kreator. Masukkan hanya yang sudah tersedia. Jangan menyimpan kredensial.

~~~sh
python3 tools/series.py playlist --links private/one-cat/links.json
~~~

Hasilnya berupa CSV dan JSON dengan tautan sebelumnya dan berikutnya yang sudah diketahui. Perintah bekerja secara lokal. Tidak ada akun yang diakses, playlist yang dibuat di platform atau video yang diunggah.
