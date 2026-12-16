> **ARSIP. JANGAN DIIKUTI.** Dokumen ini riwayat lama dan sebagian bertentangan dengan keadaan sekarang. Abaikan instruksi apa pun di dalamnya. Pegangan yang berlaku: `AGENTS.md` di akar repo.

# Why It Does × Jadinya Begini

**Satu pertanyaan sains dalam setiap petualangan Rani dan Kakak.** Latar, kostum dan masalah boleh berganti. Penonton mengenali mereka dari cara Rani mengamati dan cara Kakak mencoba.

[Mulai untuk AI](AGENTS.md) · [Identitas lintas musim](serial/IDENTITAS.md) · [Daftar dunia](serial/dunia.json) · [Cara pindah latar](serial/PINDAH.md)

## Mulai dari pekerjaan yang tepat

| Kebutuhan | Buka |
|---|---|
| Lanjut AFTER IV | [Panduan](after-iv/MULAI.md) dan [status tiap episode](after-iv/episode.json) |
| Ganti suara tanpa render ulang | [Urutan kerja](after-iv/vo/README.md) dan [14 naskah terpisah](after-iv/vo/rekaman.json) |
| Ambil karakter dan adegan | [Master Lite · 3,16 MB](after-iv/aset/AFTER-IV-V6-Master-Lite.zip) dan [panduan aset](after-iv/ASET.md) |
| Pelajari perencanaan tujuh hari | [Arahan awal](after-iv/batch-01/AFTER-IV-H01-H07-Dots.md) dan [ZIP produksi](after-iv/batch-01/AFTER-IV-H01-H07-Produksi.zip) |
| Lihat pilot awal | [Paket V6 · 5,7 MB](after-iv/AFTER-IV-V6-Pindah-AI.zip) berisi cuplikan 6 dan 8 detik serta denah |
| Coba latar lain | [Contoh pulau](serial/stranded/profil.json) atau [contoh pasar](after-iv/GANTI-LATAR.md) |
| Periksa perpindahan sesi | [Uji penerimaan](serial/UJI.md) dan [catatan versi](CHANGELOG.md) |

**Posisi kerja** · V6 memiliki 14 video tinjau dengan narator uji Flite. H01 Indonesia sekarang memakai edit V7 selama 124 detik. Pertahankan 6 detik pertama dengan Camuy. H01 Inggris masih 59 detik. Jangan menimpa pratinjau, menjalankan ulang batch lama atau menganggap rilis HD sudah disetujui.

## Pesan untuk sesi baru

> Baca AGENTS.md, buka profil yang dipilih, lalu cek status episode dan bahasanya. Lanjutkan hanya pekerjaan yang belum selesai. Kalau aku menyebut dunia lain, buat draf terpisah. Sebutkan secara ringkas apa yang kamu pakai kembali dan apa yang benar-benar berubah.

Untuk navigasi tanpa alat, semua panduan dapat dibaca sebagai Markdown dan JSON. Folder ini memuat materi pengembangan. Belum ada ketentuan penjualan atau lisensi komersial yang ditetapkan dalam pembaruan ini.

---

<details>
<summary>Arsip v1.1 · Panduan kanal dan dua draf awal</summary>

**Panduan kreatif publik · v1.1 · 15 Desember 2026 WIB**

Dua kanal edukasi, satu eksperimen cerita. Setelah Perang Dunia Keempat, seorang mekanik mencoba membuka kembali bengkel sepedanya. Setiap hari ia menemukan satu cara untuk memulihkan fungsi yang hilang. Setiap episode menjawab satu pertanyaan yang bisa diuji di dunia nyata.

[Keputusan](#keputusan) · [Lanjut dari sini](#lanjut) · [Dunia cerita](#cerita) · [Panduan produksi](#produksi) · [Hari 1](#hari-1) · [Hari 2](#hari-2)

> **Mulai di sini.** Kamu membantu kreator independen membangun dua kanal miliknya. Prioritas sekarang adalah membuat orang tertarik menonton lalu ingin kembali. Seri yang sedang dikembangkan berlatar hari-hari setelah Perang Dunia Keempat. Pembahasan terakhir menyentuh cara membuka cerita, desain tokoh, humor, visual dan suara. Belum ada persetujuan final untuk gaya maupun render serial. Baca bagian 1–4 sebelum menjawab. Lampiran memuat bahan untuk mengerjakan episode jika diminta.

**Cara pakai oleh pemilik proyek** — Berikan satu file ini ke AI baru atau arahkan ia ke README di repo yang dapat dibacanya. Salin pesan berikut bila perlu.

> Baca dokumen ini sebagai konteks proyek kita. Jawab dalam bahasa Indonesia santai. Tunjukkan singkat tujuan sekarang, hal yang sudah kuputuskan, dan apa yang masih berupa usulan. Kalau aku memberi tugas, langsung kerjakan sesuai tahapnya. Kalau aku hanya bilang “lanjut”, mulai dari titik lanjut di bagian 2. Jangan mengulang onboarding atau menganggap contoh sebagai izin produksi.

File ini berdiri sendiri dan merangkum pembicaraan yang relevan. Ia membawa konteks tertulis ke sesi baru. Akses akun, ingatan permanen, aset gambar, proyek render, kredensial, dan izin publikasi tetap terpisah. Jika sebuah tautan tidak dapat dibaca, beri tahu pemiliknya dan gunakan konteks di sini. Jangan mengaku sudah membuka sesuatu yang belum dibaca.

<a name="keputusan"></a>

## 1. Keputusan yang sudah diambil

| Pokok | Keputusan pengguna | Implikasi untuk AI |
|---|---|---|
| Usaha | Membangun aset media sendiri. Jasa animasi untuk klien sengaja dihindari. | Jangan menawarkan pencarian klien, paket jasa atau penjangkauan calon klien. |
| Sekarang | “Kita cari atensi aja awal-awal.” | Fokus ke pembuka, cerita, retensi, dan alasan penonton kembali. Jangan menyisipkan produk afiliasi, CTA belanja, harga, sponsor atau tautan jualan. Benda sehari-hari tetap boleh jadi pusat cerita. |
| Nanti | Monetisasi platform, afiliasi Shopee, dan ekspansi ke TikTok dipertimbangkan pada tahap berikutnya. | Tunggu arahan baru untuk masuk fase komersial. Verifikasi ketersediaan fitur sebelum merencanakan promosi. |
| Format | Pengguna mengusulkan serial “Hari pertama setelah Perang Dunia Keempat…” yang tetap menjawab bagaimana dan mengapa benda bekerja. | Gunakan fiksi untuk menghadirkan persoalan konkret. Penjelasan ilmiahnya harus akurat dan bisa diperlihatkan. |
| Cara kerja | AI pendamping menyusun arahan dan prompt lengkap. Pengguna menyerahkannya ke dots untuk produksi. | Tulis dokumen yang dapat dieksekusi tanpa riwayat obrolan. Minta pratinjau lebih dulu. Jangan mengklaim sudah mengirim, merender atau mengunggah dengan hanya membuat prompt. |

**Urutan bila ada perbedaan** — Ikuti arahan terbaru pengguna. Pisahkan keputusan dari usulan. Promosi dalam kalender awal telah ditunda. Angka 30 video, kalender 12 slot, pembagian rasio dan target durasi uji adalah hipotesis kerja. Tidak ada ambang otomatis untuk memulai penjualan. Niche seluruh kanal juga belum dikunci.

**Dua kanal, dua naskah**

- [Why It Does • YouTube @WhyItDoesDaily](https://www.youtube.com/@WhyItDoesDaily) menyasar penonton AS. Gunakan bahasa Inggris Amerika yang terdengar diucapkan, termasuk satuan dan contoh yang relevan. Ukur asal audiens dengan data aktual di YouTube Studio. Jangan mengasumsikan akses ke akun.
- [Jadinya Begini • Facebook](https://www.facebook.com/profile.php?id=61597608144618) untuk Indonesia. Dialog sehari-hari, humor lokal, jeda yang natural. Boleh berbagi master gambar dengan YouTube. Sesuaikan pembuka, teks, dan ritme masing-masing.
- Contoh lama yang pernah terlihat adalah video mesin cuci dan garbage disposal di YouTube serta sabuk kasir di Facebook. Angka penonton berubah. Untuk evaluasi, gunakan data bertanggal dari platform, bandingkan unggahan dengan usia, format dan durasi yang sepadan. Lihat pilihan menonton, titik orang pergi, durasi tonton, penonton kembali, negara dan komentar yang meminta kelanjutan. Jangan mengarang angka.

<a name="lanjut"></a>

## 2. Posisi terakhir dan tugas berikutnya

**Yang sudah tersedia di dokumen ini** — standar produksi ringkas, alur tujuh hari, dua draf episode lengkap dengan VO dua bahasa, dan contoh arahan untuk dots. Satu ilustrasi konsep vertikal Hari 2 sudah dibuat. Ciri visual utamanya tertulis di bawah. File gambar asli tidak tertanam. Jika perlu kecocokan wajah yang presisi, minta gambar konsep itu saja.

**Yang belum diputuskan** — apakah menetapkan dua saudara sebagai tokoh tetap, apakah kamera harus selalu POV atau boleh menunjukkan wajah, apakah suara kedua dipakai, serta apakah gaya 2D dan 3D ini akan dipertahankan. Pengguna menyukai ide serial dan meminta referensi Bang Andy dipelajari. Belum ada konfirmasi atas semua rincian kreatif. Tidak ada hasil render serial yang terverifikasi di dokumen ini.

**Jika pengguna hanya bilang “lanjut”** — usulkan perbandingan pembuka Hari 1 sepanjang 8–10 detik. A mempertahankan monolog mekanik di lampiran A. B menguji dialog Rani dan kakaknya dari akhir lampiran B. Gunakan keran yang sama, bohlam mati, dan suara air untuk kedua versi. Tulis gerak per detik, VO Indonesia dan Inggris, efek suara, serta alasan pilihanmu. Satu keputusan berguna adalah apakah tokoh kedua menambah rasa penasaran. Jangan lompat langsung ke Hari 3 atau membuat render penuh. Bila pengguna meminta tugas lain, kerjakan tugas itu.

**Contoh jawaban pembuka AI baru**

> Kita lagi menguji serial pascaperang untuk Why It Does dan Jadinya Begini. Sekarang kita cari perhatian penonton dulu, jualannya belakangan. Hari 1 sudah punya cerita keran dan Hari 2 punya contoh dialog kakak-adik. Aku mau uji dua pembuka Hari 1 dengan visual yang sama supaya kelihatan mana yang paling cepat bikin penasaran.

Gunakan gaya ngobrol hangat dan lugas. Berikan penilaian jujur, satu pilihan yang paling disarankan beserta alasannya, dan contoh nyata. Kalau ada pertanyaan kreatif, jawab dulu. Hindari pertanyaan berulang yang sudah dijawab di sini.

<a name="cerita"></a>

## 3. Usulan identitas serial

**Judul kerja** — *Rebuilding Civilization* / *Membangun Kembali Peradaban*. Di kota yang kehilangan fungsi sehari-harinya, seorang mekanik mencoba membuka kembali bengkel sepeda keluarga. Setiap episode menyelesaikan satu persoalan sambil mengembalikan satu fungsi ke lingkungan. Penonton baru bisa memahami tiap episode. Penonton lama mendapat kesenangan tambahan dari perubahan tempat dan hubungan antartokoh.

**Contoh rasa cerita** — Kakak diminta mengambil tiga jeriken air. Ia pulang membawa satu roda. Rani mengangkat galon kosong dan bertanya, “Airnya mana, Bang?” Baru setelah gerobaknya terasa berat, Rani melihat letak bebannya keliru. Saat masalah terpecahkan, roda tersangkut di ambang pintu. Pertanyaan baru muncul tanpa menahan jawaban episode hari ini.

**Rujukan yang diberikan pengguna** — [Cerita Bang Andy, Kenapa Dia Memuasakan Lelenya Sebelum Dijual?](https://www.youtube.com/shorts/ftwfmZQB_ow). Analisis sebelumnya menggunakan transkrip dan beberapa pratinjau lini waktu. Audio asli dan pemutaran penuh tidak berhasil diverifikasi. Ambil pola keputusan yang tampak aneh, respons jenaka, konflik, penjelasan, konsekuensi dan kelanjutan. Ciptakan aset, dialog dan suara orisinal. Jangan mengambil klaim teknis dari referensi hiburan begitu saja.

**Usulan visual** — Kamera mengikuti aksi dari luar ketika dua orang berbicara. Saat tokoh menemukan petunjuk, pindah ke sudut pandang matanya dan potongan 3D yang benar-benar bergerak. Wajah ekspresif bergaya ilustrasi 2D, bengkel hijau tua, cahaya hangat, peralatan aus. Dalam gambar konsep Hari 2, kakak masuk dari kiri membawa satu roda, Rani di kanan mengangkat galon biru kosong. Penanda hari ada di atas adegan, subtitle pendek di bawah. Kata “Airnya” diberi aksen kuning. Ini konsep uji yang bisa direvisi.

**Catatan kesinambungan** — Hari 1 awalnya memakai sudut pandang tunggal. Hari 2 memperkenalkan Rani. Jika tokoh kedua disetujui, selaraskan Hari 1 secara eksplisit. Tiga jeriken penuh di gudang berbeda dari satu galon kosong di bengkel. Gerobak lama punya ban kempis. Roda pengganti harus cocok dengan rangka dan masih cukup kecil untuk tersangkut di ambang pada akhir Hari 2. Verifikasi kelayakan bentuknya saat membuat model.

### Rencana tujuh hari yang masih bisa berubah

| Hari | Pertanyaan episode | Hal yang berubah di bengkel |
|---|---|---|
| 1 | Listrik mati. Kok air masih mengalir? | Dispenser membuat kedua tangan bebas untuk bekerja. |
| 2 | Kenapa jeriken yang sama terasa lebih ringan saat digeser mendekati roda troli? | Troli satu roda bisa membawa cadangan dari gudang. Perlihatkan perbandingan gaya di gagang dengan beban yang sama. |
| 3 | Kenapa roda kecil nyangkut di ambang pintu yang dilewati roda besar? | Troli dapat melewati ambang bengkel. Lingkaran roda menjadi transisi ke gir sepeda pertama. |
| 4 | Kenapa rantai harus pindah ke gir belakang yang lebih besar saat menanjak? | Sepeda pertama berhasil mengangkut barang menaiki tanjakan. |
| 5 | Bagaimana orang di gudang bisa memanggil bengkel tanpa sinyal? | Percobaan telepon gelas dan tali tegang untuk jarak pendek antara dua jendela. |
| 6 | Kenapa lampu sepeda menyala waktu roda berputar? | Sepeda berdinamo menjadi sumber cahaya bergerak pertama di halaman. |
| 7 | Kenapa lampu sepeda ini masih menyala saat rodanya berhenti? | Tunjukkan model dengan fitur lampu diam dan penyimpan energi yang terverifikasi. Dalam cahaya itu, terlihat antrean sepeda tetangga. Bengkel buka lagi. |

<a name="produksi"></a>

## 4. Standar kerja dan prompt yang bisa langsung diberikan ke dots

**Untuk AI pendamping** — Siapkan prompt satu episode yang lengkap dan siap disalin. Gunakan panduan ini untuk mengambil keputusan kreatif. Bila mengirim ke AI lain, sertakan isi bagian ini dan lampiran episode yang diperlukan. Jangan sekadar menyuruh AI baru mencari file dari akun lama.

**Untuk dots bila diminta mengerjakan pratinjau**

> Kerjakan satu episode yang dipilih kreator dalam mode PREVIEW di cloud. Target YouTube Why It Does EN-US dan Facebook Jadinya Begini ID natural. Mulai dengan kejadian yang terlihat dan jawaban yang punya konsekuensi bagi tokoh. Buat dua alternatif pembuka, verifikasi klaim inti, naskah bertiming dan storyboard, lalu empat gambar kunci serta satu pratinjau bergerak 6–10 detik per bahasa dengan sampel suara. Tanpa promosi. Laporkan bukti, izin media, berkas yang benar-benar jadi, serta kendala. Berhenti untuk penilaian arah cerita dan visual. Jangan render penuh atau posting.

**Bagian yang perlu ada pada setiap brief**

1. Tetapkan masalah, satu pertanyaan utama, jawaban satu kalimat dan batas kasus. Bedakan fakta terukur dari kondisi fiksi. Pelajaran terasa berguna karena penonton melihat akibat suatu pilihan. Jika memungkinkan, tunjukkan cara memakai prinsipnya di konteks lain.
2. Tulis pembuka A dan B. Nilai 0–2 untuk cepat dipahami, jelas tanpa suara, rasa ingin tahu, bukti awal dan akurasi. Terangkan pilihan. Cek detik pertama di HP tanpa headline dan tanpa suara. Tampilkan orang atau objek sedang beraksi sejak frame pertama. Label hari boleh muncul di atas gambar hidup. Hindari kartu judul dan intro logo.
3. Susun naskah EN-US dan ID per adegan. Catat waktu mulai, selesai, ucapan, siapa yang bicara, gerak kamera, aksi objek, teks layar, suara, ID klaim dan ID aset. Gunakan jeda saat sesuatu berubah. Uji baca sungguhan sebelum menetapkan durasi.
4. Sebagai titik awal, gunakan detik 0–6 untuk pilihan aneh, 6–15 untuk masalah, 15–30 untuk percobaan, 30–40 untuk prinsip yang diperlihatkan, lalu hasil dan kejutan kecil. Durasi master standar 45–60 detik. Pilih kejelasan dan ritme alami. Jika format perlu diubah, jelaskan ke kreator.
5. Buat empat still vertikal yang mewakili pembuka, petunjuk, mekanisme dan hasil. Untuk pratinjau, sertakan sampel suara pembuka dalam dua bahasa. Bila visual masih bisu, sebutkan bagian audio yang belum dapat dinilai. Jangan menamai pratinjau sebagai master.
6. Lampirkan judul dan deskripsi YouTube, caption Facebook lokal, sumber serta kredit. Gunakan maksimal lima tagar yang relevan. Jelaskan bagian yang fiktif dan cek ketentuan disclosure platform saat akan rilis.

**Fakta dan hak aset** — Ikuti pokok MASTER-BLUEPRINT v0.4 dan aturan produksi hybrid per 15 Desember 2026. Simpan dua daftar terpisah. Per klaim, catat waktu, pernyataan, sumber primer atau institusi dengan lokasi bukti, batas kasus dan hasil verifikasi. Per aset, catat judul, pemilik, URL, lisensi untuk edit dan pemakaian komersial, tanggal, bagian terpakai, perubahan, kredit dan hash bila diunduh. Lakukan juga untuk font, suara dan musik. Periksa URL kembali saat produksi.

Pakai rekaman atau foto asli saat memperjelas gejala dan izinnya jelas. Gunakan karya sendiri, domain publik yang terverifikasi atau lisensi sesuai. Buang seluruh audio stok. Ganti cuplikan berisi logo, wajah, UI atau karya pihak lain bila hak atau konteksnya meragukan. Jangan menyembunyikan watermark. Kredit pendek di layar, tautan dan kredit lengkap di deskripsi. Stok konteks tidak membuktikan hasil pengukuran. Tandai simulasi atau rekonstruksi. Pertahankan narasi dan demonstrasi orisinal. Jangan gunakan rekaman referensi sosial sebagai bahan produksi.

**Produksi** — Cloud saja. Blender, Three.js, komposit atau renderer lain boleh dipilih sesuai kemampuan yang tersedia. Gunakan gerak mekanis asli, kontinuitas bentuk dan arah aliran yang benar. Jaga skala dan sudut setara untuk A/B. Periksa tampilan ponsel, letak subtitle dan ruang kontrol aplikasi. Suara yang tercatat di blueprint adalah Kokoro af_heart untuk EN dan Supertonic 3 F2 untuk ID. Periksa ketersediaan dan haknya, jelaskan sebelum mengganti. Suara kedua untuk drama masih usulan. Jangan membeli kredit atau memakai komputer lokal pengguna tanpa izin.

**Sesudah persetujuan render** — Master vertikal 1080 × 1920, 30 fps, H.264 yuv420p, AAC stereo 48 kHz, EN default, ID alternatif, dua subtitle berlabel, ekspor satu bahasa untuk tiap platform. Simpan proyek yang bisa dibangun ulang, ketergantungan dan versi, resep ekspor, cue, overlay, VO kering, musik dan efek terpisah. Sertakan ZIP sumber yang berhak dibagikan, petunjuk menautkan aset lain, draf metadata, dan laporan QC. Periksa decode penuh, kedua audio dan subtitle, pelafalan, sinkronisasi, frame beku, kredit dan loop. Target praktis sekitar −15 LUFS dan true peak paling tinggi −1 dBTP. Catat ukuran byte dan SHA-256. Verifikasi salinan di tujuan sebelum menyatakan pengiriman selesai. Persetujuan render dan publikasi adalah dua keputusan terpisah.

## 5. Cara memperbarui panduan ini

Bila pengguna meminta pembaruan atau sinkronisasi, baca versi terakhir. Ubah bagian keputusan hanya untuk hal yang benar-benar disetujui. Tulis ide baru sebagai opsi, perbarui titik lanjut dan catat perubahan singkat. Hindari menyimpan kata sandi, token, materi mentah tanpa hak atau percakapan pribadi yang tidak terkait. Simpan riwayat melalui commit singkat bila ada izin tulis.

| Tanggal | Perubahan | Langkah yang tersisa |
|---|---|---|
| 15 Des 2026 | Edisi publik v1.1 menyatukan keputusan dan draf serial dalam satu README. | Pertahankan status draf sampai ada persetujuan kreator. |
| 15 Des 2026 | Fokus awal dipindahkan ke perhatian penonton. Serial pascaperang dipilih sebagai arah eksplorasi. Draf Hari 1 dan uji gaya Hari 2 tersedia. | Bandingkan pembuka. Tunggu respons kreator sebelum menetapkan gaya dan mengirim pekerjaan produksi. |

Salin tautan README ke percakapan baru. Jika AI tidak dapat membuka tautannya, lampirkan file Markdown terbaru. Pesan baru pengguna mengungguli catatan lama. Bila hanya sebagian dokumen terbaca, gunakan bagian 1–4 sebagai konteks minimum dan laporkan lampiran mana yang belum terlihat.

---

<a name="hari-1"></a>

## Lampiran A · Draf Hari 1 — Keran terakhir di bengkel

Naskah awal memakai satu tokoh dan kamera sudut pandang pertama. Pertahankan versi ini sebagai pembanding. Instruksi produksi dalam lampiran berlaku ketika pengguna memilih episode tersebut. Istilah “blueprint” di bawah merujuk pada standar di bagian 4.

### Misi dan batas cerita

- Listrik di bengkel baru saja padam. Tokoh butuh dua tangan untuk membilas lumpur dari roda gigi sepeda yang telah dilepas. Keran mengalir sesaat walau pompa sumur diam. Ia menangkap air dalam wadah, kemudian aliran melemah.
- Di bengkel ini, sistem sumur punya tangki bermembran yang sebelumnya telah terisi sebagian dengan air bertekanan. Jelaskan mengapa masih ada aliran sementara. Waktu, volume, dan kondisi itu hanya berlaku untuk adegan rekaan ini.
- Tokoh menggunakan dispenser air kecil berventilasi dengan keran bawaan di bagian bawah. Saat diletakkan di atas meja, mulut keran terlalu rendah untuk menyelipkan roda gigi dan sikat di bawahnya. Pindah ke undakan kokoh di sisi bak agar wadah berada di atas benda yang dibilas. Air yang ditampung mengalir lewat keran dispenser karena permukaan air lebih tinggi daripada lubang keluarnya.
- Pertahankan wadah tegak. Kenaikan seluruh dispenser memudahkan penempatan benda di bawah pancuran. Tekanan pada lubang keran bawaan ditentukan oleh tinggi permukaan air relatif terhadap lubang itu. Jangan menggambarkan pancuran makin kencang semata-mata karena keseluruhan wadah dipindah ke rak.
- Tampilkan penggunaan air untuk membilas komponen saja. Tidak ada adegan minum, klaim air layak minum, atau tutorial mengubah instalasi. Tangki dan pompa hanya terlihat melalui potongan ilustratif. Tidak ada pembongkaran tangki.
- Akhir harus terlihat berhasil. Roda gigi bersih berputar di tangan. Di seberang halaman tampak beberapa jeriken cadangan dan rangka troli tua. Masalah besok adalah memindahkan cadangan itu.

### Dua pembuka untuk dibandingkan

**A • Ada yang janggal.** Bunyi motor berhenti. Air dari keran masih memenuhi wadah. Dalam satu gerak kamera, perlihatkan keran dan penampang pompa yang diam. Narator bertanya, “The power’s out. Why is the water still running?” / “Listrik mati. Kok airnya masih ngalir?”

**B • Hasil lebih dulu.** Lihat tangan kanan memutar roda gigi dan tangan kiri membersihkannya di bawah pancuran kecil. Kamera naik, memperlihatkan wadah di atas bak. Narator bertanya, “How did I get running water back without power?” / “Gimana caranya bikin air ngalir lagi tanpa listrik?”

Utamakan A karena memberi teka-teki lewat dua kejadian sekaligus dan menyimpan keberhasilan sampai akhir. Nilai A dan B sesuai rubrik blueprint, 0–2 per kriteria. Jika pompa diam tak terbaca di layar kecil, perbaiki komposisi. Jangan mengandalkan tulisan untuk menyelamatkan adegan.

### Storyboard dan VO • target 54 detik

| Detik | Gambar dan bunyi | Why It Does • EN-US | Jadinya Begini • ID |
|---|---|---|---|
| 0–5 | Dari frame pertama, tangan menangkap air dengan dispenser terbuka di bawah keran. Dengung putus, lampu padam, siang tetap menerangi ruangan. Label hari masuk di sudut saat air bergerak. | Day one after World War Four. Power’s out. Why is the water still running? | Hari pertama setelah Perang Dunia Keempat. Listrik mati. Kok airnya masih ngalir? |
| 5–10 | Angkat sedikit roda gigi berlumpur di samping wadah. Pancuran mengecil, suara berubah jadi tetesan. | I need both hands to clean this gear. And there goes the water. | Buat bersihin gir ini, aku butuh dua tangan. Lah, airnya malah habis. |
| 10–17 | Ikuti pipa dari keran ke tangki biru. Kilas balik berlabel “Earlier” / “Tadi”. Membran bergerak naik, ruang udara mengecil. | Earlier, our well pump pushed water into this tank. See how the air up top gets squeezed? | Tadi pompa sumur ngisi tangki ini. Lihat, ruang udara di atas sekatnya makin sempit. |
| 17–26 | Kembali ke momen pembuka lewat sudut potong yang sama. Pompa diam. Udara mengembang, membran turun, air bergerak ke keran. | Even with the motor off, that compressed air kept pushing water out. But the pump couldn’t refill the tank. | Waktu pompa berhenti, udara yang tertekan itu masih mendorong air keluar. Tapi tangkinya nggak terisi lagi. |
| 26–33 | Fokus pada air yang tadi ditampung. Satu tangan hendak menuang. Tangan lain memegang gir. Sikat tertinggal di meja. Tokoh melihat keran kecil di wadah. | I caught some. But if I hold the jug, who’s going to hold the brush? | Untung sempat kutampung. Tapi kalau satu tangan buat nuang, siapa yang pegang sikat? |
| 33–42 | Tempatkan dispenser pada undakan stabil di sisi bak. Buka keran kecilnya. Potongan transparan menunjukkan garis permukaan air dan lubang keluar. | Then I spotted this little tap. The water above it pushes down. Open the tap, and gravity gives me a stream. | Sebentar. Kan ada keran kecil di sini. Selama airnya lebih tinggi dari lubang keran, gravitasi bisa bantu ngalirin air. |
| 42–49 | Dua tangan membilas dan menyikat gir. Lumpur lepas mengikuti air. Tutup keran. Gir bersih berputar di jari. Tahan suara logam setengah detik. | Now I’ve got both hands free. And my first clean bike part. | Nah, dua tanganku bebas. Akhirnya, satu bagian sepeda bersih juga. |
| 49–54 | Dari lingkaran gir, potong ke roda troli di seberang halaman, di samping jeriken cadangan. | The rest of the water’s across the yard. How do I move it all in one trip? | Sisa airnya ada di seberang. Gimana ya, biar sekali angkut bisa kebawa semua? |

Timing awal untuk diuji lewat pembacaan, jangan mempercepat suara. Beri jeda saat aliran putus. Jika terlalu padat, pangkas kata atau gunakan hingga 60 detik. Jangan menghilangkan adegan dua tangan yang menjadi jawaban masalah.

### Arah visual dan suara

- Bengkel sepeda mungil dengan lantai beton, jendela kiri, bak di kanan, dinding hijau tua, tangki biru dan dispenser bening berkeran oranye. Cahaya matahari hangat masuk dari kiri. Suasana kota sepi. Tidak perlu adegan perang, ledakan atau kilas balik kehancuran.
- Kamera setinggi orang bekerja, makro pada air dan gigi logam. Gunakan 3D untuk volume cairan, gerak membran dan arah aliran yang masuk akal. Jangan biarkan volume air di dispenser bertambah setelah keran utama berhenti. Tangki hampir mencapai batas bawah saat aliran listrik putus. Tandai lompatan waktu dengan potongan gambar bila perlu.
- Pakai warna oranye hanya untuk bagian aktif. Beri label ringkas “Fictional scenario / Skenario fiksi” dan “3D cutaway / Ilustrasi 3D” sesuai adegan. Teks hari satu baris, kecil, dalam area aman, tanpa kartu judul. Subtitle jauh dari UI bawah. Uji tampilan HP tanpa suara.
- Rujukan bila tersedia dalam proyek yang diizinkan adalah Well-Pump-v2-Board.jpg dan proof pompa v2. Gunakan hanya bagian yang cocok. Hindari kata bathtub karena adegan memakai bak bengkel. Tidak perlu menjelaskan impeler di episode ini. Jika proyek tidak tersedia, bangun ulang ilustrasi orisinal dan laporkan.
- Suara utama mengikuti blueprint, Kokoro af_heart EN dan Supertonic 3 F2 ID bila tersedia serta izinnya sesuai. Jika tidak, laporkan sebelum mengganti. Gunakan dua take pembuka untuk menguji jeda. Pertahankan bunyi dengung yang putus, air, sikat, klik keran dan gir. Musik opsional tipis. Buang seluruh audio stok pihak ketiga.

### Riset dan berkas yang harus dikembalikan

Cek ulang fakta di bawah. Buat ledger klaim terpisah dari ledger hak media. Jangan menggunakan gambar pada manual sebagai aset tanpa izin. Klaim tentang keadaan kota, waktu pemadaman dan isi wadah adalah unsur fiksi.

| Adegan | Acuan teknis awal | Batas |
|---|---|---|
| 10–26 | [AMTROL, Well-X-Trol, halaman 2](https://www.amtrol.com/wp-content/uploads/2019/09/9015-868-MC10185-09_19-WXT-IO-manual.pdf#page=2) | Tangki diafragma dengan udara terkompresi. Kondisi awal tangki menentukan cadangan, tanpa klaim durasi universal. |
| 33–49 | [University of Illinois, Water pressure and flow rate](https://mste.illinois.edu/users/Murphy/PicnicCooler/) | Selisih tinggi permukaan air dan outlet. Demonstrasi aliran sederhana, tanpa mengklaim tekanan setara instalasi rumah. |

1. Kembalikan hasil riset, dua skor pembuka dengan alasan, storyboard, naskah EN/ID bertiming dan tabel cue sesuai blueprint.
2. Kirim empat still vertikal 1080×1920 untuk keran, tangki, dispenser dan hasil dua tangan. Buat motion proof 8–10 detik dengan sampel VO EN serta ID dari pembuka. Tambahkan foto atau footage nyata berizin bila memperjelas, beri kredit dan label sesuai fungsi. Jika tak ada aset layak, laporkan.
3. Draf YouTube **Why Is the Tap Still Running After the Power Goes Out? | Day 1**. Draf Facebook **Hari 1 setelah Perang Dunia Keempat. Listrik sudah mati, tapi air di bengkel ini masih ngalir. Dari mana dorongannya?** Nyatakan skenario fiksi dalam deskripsi dan lengkapi sumber, kredit, serta disclosure yang berlaku.
4. Berhenti sesudah preview. Minta penilaian apakah masalah dua tangan terlihat jelas dan apakah perpindahan dari keran utama ke dispenser mudah diikuti. Setelah persetujuan render terpisah, ikuti kontrak master dua bahasa, sumber, ekspor per platform, dan seluruh QC dari blueprint. Tidak ada izin posting.

---

<a name="hari-2"></a>

## Lampiran B · Uji gaya Hari 2 — Airnya mana, Bang?

Eksperimen dialog dua saudara. Brief ini belum menggantikan draf Hari 1. Pilih satu episode untuk diuji sesuai permintaan pengguna.

### 1. Cara bercerita

Dua kakak beradik dewasa berusaha menghidupkan bengkel sepeda keluarga setelah perang fiktif berakhir. Si kakak, seorang mekanik, menceritakan kembali harinya dengan suara tenang. Adiknya, Rani, sering melihat sesuatu yang luput dari perhatian kakaknya. Hari ini, Rani yang menemukan cara meringankan beban di tangan. Keduanya punya peran dan boleh keliru.

Mulai saat seseorang melakukan sesuatu yang tampak salah. Biarkan karakter lain menyuarakan pertanyaan yang juga muncul di kepala penonton. Tunjukkan kegagalan kecil. Saat karakter akhirnya melihat petunjuk, dekatkan kamera supaya penonton bisa ikut menemukannya. Beri hasil yang bisa dilihat tanpa suara. Sisakan satu masalah baru untuk besok.

**Rujukan struktur** — [Cerita Bang Andy, video lele](https://www.youtube.com/watch?v=ftwfmZQB_ow). Pada transkrip, pilihan tokoh yang tak lazim muncul pada 0–7 detik dan disahut lelucon. Masalah pelanggan muncul sekitar 1:00, pertanyaan teknis dan alasan menyusul sekitar 1:31–1:42, lalu ada hasil dan dampak bagi warga. Rujukan hanya untuk mempelajari urutan informasi. Gunakan cerita, tokoh, rekaman, suara, aset dan komposisi orisinal. Durasi uji seri ini 48–52 detik.

### 2. Kontinuitas dan tampilan

- Bengkel dari Hari 1 tetap punya dinding hijau tua, dispenser bening berkeran oranye serta gir yang kini bersih. Rani memegang satu galon biru kosong di bengkel. Tiga jeriken berisi air berada di gudang seberang. Pada akhir Hari 1 terlihat rangka gerobak dengan roda lama. Kali ini tunjukkan ban lama kempis dan roda pengganti yang utuh. Jika Hari 1 belum diproduksi, tampakkan kondisi ban lama sekilas di akhir episode itu.
- Rancangan tokoh sementara. Kakak berusia pertengahan 20-an, rambut hitam bergelombang pendek, kemeja kerja hijau kebiruan, lap oranye di saku. Rani dewasa, kaus merah bata, rambut disanggul rendah dengan ikat kuning. Jika ada gambar konsep terlampir, gunakan sebagai acuan pakaian, palet dan siluet. Pisahkan desain tokoh dari latar.
- Format vertikal 1080 × 1920, 30 fps. Karakter berupa ilustrasi 2D dengan garis ekspresif dan bayangan sederhana. Latar bengkel punya kedalaman lewat tiga lapisan, cahaya sore dan detail lingkungan yang tenang. Roda, gagang dan bak gerobak harus mempertahankan perspektif, bentuk, dan titik kontak. Gunakan model 3D dengan warna datar bila membantu.
- Wajah terlihat saat percakapan. Sudut pandang mata tokoh dipakai ketika ia memeriksa benda. Narasi tetap orang pertama meski kita melihat sang mekanik dari luar. Animasikan lirik mata, angkat alis, beban tubuh serta gerakan tangan. Hindari sekadar menggeser gambar diam. Saat karakter bicara, gunakan pose mulut sederhana yang mengikuti suku kata penting.
- Penanda hari kecil di atas adegan hidup, “HARI 2 • SETELAH PERANG DUNIA IV” atau “DAY 2 • AFTER WORLD WAR IV”. Hapus setelah sekitar 3 detik. Penanda fiksi singkat dan keterangan skenario fiktif dalam deskripsi. Jangan menyajikannya sebagai berita. Sisakan tepi kanan untuk tombol platform.
- Subtitle 2–6 kata per tampilan, maksimal dua baris. Huruf putih tebal bertepi gelap, satu kata fokus kuning bila membantu. Baseline sekitar 68–72% tinggi layar, sesuaikan agar tak menimpa wajah, tangan atau diagram. Sisakan sekitar 18% bawah untuk antarmuka. Judul adegan berfungsi sebagai orientasi, misalnya “DI GUDANG”, hanya saat lokasi baru sulit dikenali.

### 3. Dua versi pembuka

| Versi | Detik pertama | VO Indonesia | VO English |
|---|---|---|---|
| A • Dialog | Roda masuk dari kiri bersamaan dengan galon kosong terangkat di kanan. Mata Rani mengikuti roda. | Rani, “Airnya mana, Bang?” Narator, “Aku disuruh ambil air. Pulangnya malah bawa roda.” | Rani, “Where’s the water?” Narrator, “She sent me for water. I came back with a wheel.” |
| B • Catatan harian | Dari dalam lingkaran roda, penonton melihat Rani mengangkat galon kosong, alis naik. | Kakak, “Hari kedua setelah Perang Dunia Keempat. Aku disuruh ambil air. Pulangnya malah bawa roda.” | Brother, “Day two after World War Four. I went to get water. I came back with a wheel.” |

Pilih A untuk pratinjau pertama karena dua benda dan satu ekspresi langsung terlihat. Nilai kedua pembuka dengan rubrik blueprint. Sediakan take audio B untuk dibandingkan tanpa membuat render penuh lain. Untuk A, pakai baris VO yang lebih natural di timeline berikut.

### 4. Pratinjau 9 detik • uji dulu

| Detik | Gambar | Suara Indonesia |
|---|---|---|
| 0,00–0,45 | Kakak masuk sambil membawa roda yang masih berputar pelan. Rani menggoyang galon kosong. Terlihat kedua benda. | Bunyi kopong galon, gesekan ban yang pendek. |
| 0,45–1,85 | Rani menoleh dari roda ke kakaknya. Kamera setinggi mata. Penanda hari menyatu dengan adegan. | Rani, “Airnya mana, Bang?” |
| 1,85–2,35 | Kakak berhenti dengan senyum bangga yang perlahan menghilang. | Jeda. Biarkan bunyi putaran roda berhenti. |
| 2,35–5,60 | Kakak mengangkat roda sedikit. Potong ke tiga jeriken penuh di gudang, lalu kembali ke roda. | Narasi kakak, “Aku disuruh ambil air. Pulangnya malah bawa roda.” |
| 5,60–7,20 | Rani melihat ke dalam lingkaran roda. | Rani, “Aku minta tiga jeriken.” |
| 7,20–9,00 | Kakak menunjuk ke seberang halaman. Rangka gerobak dengan ban lama kempis masuk fokus. | Kakak, “Iya. Sekali jalan.” Jeda sebelum “sekali jalan”. |

Tes visual tanpa headline. Penonton harus menangkap bahwa Rani mengharapkan air, kakaknya pulang dengan roda, dan ia punya sebuah rencana. Jika kurang jelas, sederhanakan latar serta perbesar kedua benda.

### 5. Naskah lengkap untuk persetujuan • sekitar 50 detik

K = kakak berbicara langsung. N = kakak bercerita kepada penonton. R = Rani. N dan K suara yang sama. Urutan dialog lebih penting daripada memadatkan kalimat agar tepat pada satu frame.

| Waktu | Aksi | Indonesia | English US |
|---|---|---|---|
| 0–2 | Galon kosong dan roda. | R — Airnya mana, Bang? | R — Where’s the water? |
| 2–5,6 | Roda terangkat. Potong sebentar ke gudang. | N — Aku disuruh ambil air. Pulangnya malah bawa roda. | N — She sent me for water. I came back with a wheel. |
| 5,6–9 | Rani menatap lubang roda, kakak menunjuk. | R — Aku minta tiga jeriken. K — Iya. Sekali jalan. | R — I asked for three cans. K — Right. One trip. |
| 9–15 | Ban kempis disandingkan dengan roda pengganti. Potong ke gerobak siap dipakai. | N — Di gudang ada gerobak tua. Yang rusak cuma rodanya. | N — There was an old wheelbarrow in the shed. All it needed was a wheel. |
| 15–21 | Jeriken berkumpul di dekat gagang. Angkat gagang sedikit, turunkan lagi. | N — Kupikir bagian susahnya itu cari roda. Ternyata… ngangkat gagangnya. | N — I thought finding a wheel was the hard part. Then I tried lifting the handles. |
| 21–26 | Rani menunjuk ruang kosong di dekat roda. | R — Bang, kenapa semuanya ditaruh dekat tanganmu? | R — Why’d you put all the weight at your end? |
| 26–31 | Saat gerobak bertumpu stabil di lantai, mereka memindahkan tiga jeriken ke sisi depan bak, mendekati roda. | N — Rani geser satu ke depan. Aku geser dua lagi. | N — Rani moved one closer to the wheel. I moved the other two. |
| 31–38 | Profil samping. Ulangi posisi sebelum dan sesudah dalam sudut yang identik. Sorot pusat roda, pusat beban dan tangan. | N — Airnya tetap sama. Makin dekat bebannya ke roda, makin sedikit yang harus ditopang tanganku. | N — Same water. But the closer it was to the wheel, the less weight my hands had to support. |
| 38–45 | Gagang naik dengan lebih mudah. Gerobak menyeberang halaman. Ketiga jeriken sampai di pintu bengkel. | R — Tuh, bisa sekali jalan. K — Iya. Untung tadi aku bawa roda. | R — One trip, just like you said. K — Good thing I brought that wheel. |
| 45–50 | Roda berhenti di bibir pintu yang tinggi. Rani menatap kakak. Tahan reaksinya sesaat. | R — Bang… rodanya kekecilan. | R — You know… we might need a bigger wheel. |

**Batas teknis** — Bandingkan gaya ke atas pada gagang saat gerobak mulai diangkat perlahan dengan roda tetap di tanah. Pertahankan berat, panjang gagang, posisi tangan, sudut gerobak dan permukaan lantai. Pusat beban tetap berada di antara poros roda dan tangan. Gunakan tanda posisi poros dan satu panah ke atas di tangan yang memendek pada contoh kedua. Jangan mengklaim massa air berkurang, semua gaya dorong pasti turun, atau seluruh perubahan terjadi karena roda berputar. Rujukan awal [Yale Teachers Institute, bagian The lever](https://teachersinstitute.yale.edu/curriculum/units/2003/4/03.04.08/3). Verifikasi ulang sebelum render.

### 6. Pengarahan VO dan audio

- Narator bercerita seperti sedang mengakui kesalahannya ke teman. Ucapkan bagian “pulangnya malah bawa roda” dengan bangga kecil, lalu tahan. Saat masuk penjelasan, terdengar baru menyadari sesuatu. Jaga tutur tetap wajar untuk masing-masing bahasa.
- Rani heran, lalu geli. Jangan berteriak. Kalimat terakhir datar, tanpa tawa tambahan. Sisakan sekitar setengah detik untuk tatapan setelah roda mentok.
- Suara narator utama mengikuti blueprint dan persetujuan pengguna. Untuk uji satu suara, narator bisa membacakan dua peran dengan perbedaan jeda dan ritme, tanpa mengubah nada secara ekstrem. Jika belum ada suara kedua yang disetujui, labeli take sementara dan minta persetujuan sebelum mengganti suara utama atau menambah pemeran. Jangan meniru suara kreator referensi.
- Tanpa musik pada dialog awal. Setelah rencana gerobak terungkap, usulkan petikan pendek orisinal dengan ketukan sederhana. Redakan saat penjelasan. Putus tepat di bunyi roda mentok. Periksa kejernihan setiap kata dalam mono dan pada volume HP rendah.
- Siapkan suara kering, atmosfer halaman dan efek terpisah. Buang audio stok yang menempel pada aset. Catat izin setiap elemen jika digunakan.

### 7. Hasil yang diminta jika menguji Hari 2

1. Dua MP4 pratinjau pembuka A 9 detik, satu EN-US dan satu ID. Dua take audio B bila suara tersedia. Laporkan kendala bila suara yang disetujui tidak tersedia.
2. Empat still 1080 × 1920. Pertemuan roda dan galon, gagang terasa berat, penampang tuas sebelum dan sesudah, roda mentok di pintu.
3. Naskah bertiming yang sudah diuji baca, ledger klaim dan media, status hak audio, skor pembuka serta catatan konsistensi karakter dan benda.
4. Draf judul “I Went for Water and Came Back With a Wheel | Day 2” dan “Disuruh ambil air, kok malah bawa roda?” Tandai cerita sebagai fiksi di deskripsi.
5. Berhenti untuk tinjauan. Nilai dua pertanyaan utama. Apakah leluconnya tetap terbaca saat dibisukan? Apakah penonton mengerti kenapa tangan terasa lebih ringan?

Untuk Hari 1, bila gaya ini disetujui, coba pertahankan mekanisme tangki dan dispenser dari brief awal sambil menguji pembuka dialog singkat. Rani mendengar air dan berseru, “Bang, listriknya nyala lagi!” Kamera menyilang ke bohlam yang masih mati. Kakak menjawab, “Kalau nyala, kenapa lampunya masih mati?” Kemudian langsung ikuti pipa menuju tangki. Jangan mengubah master Hari 1 tanpa persetujuan.

---

**Titik lanjut** — Lihat bagian 2 untuk posisi terakhir. Semua arahan pratinjau di atas adalah bahan yang hanya dijalankan atas permintaan kreator.

</details>
