/**
 * AFTER IV • H01 — Air Terakhir di Bengkel
 * One editorial clock. Seconds here; exported timecodes are snapped to 30fps.
 * [start, end, Indonesian, English]. | separates subtitle cards.
 * ~ denotes a sentence boundary *inside* a card (e.g. “Wait.”).
 * No voices or sound effects are generated. The .SRTs are the burnt cards.
 */
export const fps = 30;
export const scenes = [
  [0, 6, "Keran masih mengalir", "The running tap"],
  [6, 15, "Kembali ke bengkel Ayah", "Back at the workshop"],
  [15, 22, "Ember dan setoples air", "A bucket and a jar"],
  [22, 33, "Mengikuti pipa", "Follow the pipe"],
  [33, 43, "Buka, tutup, buka lagi", "Open, close, open again"],
  [43, 52, "Di dalam tangki tekan", "Inside the pressure tank"],
  [52, 64, "Tadi • mengisi tangki", "Earlier • filling the tank"],
  [64, 74, "Sekarang • udara mendorong air", "Now • air pushes water out"],
  [74, 85, "Diam di garis tanda", "Silence at the mark"],
  [85, 95, "Katup dan pompa ban", "The valve and the bike pump"],
];

export const shots = [
  [0, 'Lampu padam. Aliran belum berhenti.'],
  [3, 'Air mengenai permukaan kaca.'],
  [6, 'Tampak luar bengkel. Kakak dan Rani pulang.'],
  [9.5, 'Keduanya menyadari listrik padam.'],
  [12.5, 'Keran dan toples.'],
  [15, 'Kakak hendak mengambil ember.'],
  [17.5, 'Rani menutup keran.'],
  [19.8, 'Satu toples. Riak mereda.'],
  [22, 'Kakak yakin. Rani ragu.'],
  [24.8, 'Tatapan Rani mengarah ke pipa.'],
  [26.1, 'Ikuti pipa ke balik tembok.'],
  [28, 'Pipa terhubung ke tangki biru.'],
  [30.6, 'Fokus pada pengukur tekanan.'],
  [33, 'Keran terbuka. Jarum turun.'],
  [36, 'Keran ditutup. Jarum tertahan.'],
  [38.5, 'Keran dibuka kembali. Debit melemah.'],
  [43, 'Penampang tangki.'],
  [45, 'Perhatikan pengukur.'],
  [47.3, 'Sorot membran karet.'],
  [49.8, 'Bedakan air dan udara.'],
  [52, 'Kilas balik: pompa mengisi dari bawah.'],
  [55.8, 'Membran naik. Udara terjepit.'],
  [58.1, 'Analogi pegas.'],
  [61.7, 'Jarum naik.'],
  [64, 'Kini: listrik padam. Keran terbuka.'],
  [66.9, 'Membran turun.'],
  [70.3, 'Air keluar. Jarum turun.'],
  [74, 'Melewati garis tanda.'],
  [76.8, 'Pompa tetap mati.'],
  [80, 'Masih ada air di dasar.'],
  [82.5, 'Tetes terakhir.'],
  [85, 'Katup udara.'],
  [88.5, 'Rani dan Kakak saling pandang. Jeda.'],
  [93.45, 'Pompa ban di meja.'],
];

export const lines = [
  [0, 2.8, 'Lho, pompanya|udah mati.', "Wait.~The pump's dead."],
  [2.8, 6, 'Kok airnya|masih ngalir?', 'So why is|the water still running?'],

  [6, 8.8, 'Hari pertama setelah|Perang Dunia Keempat.', 'Day one after|World War Four.'],
  [8.8, 12.25, 'Rani sama kakaknya|pulang ke bengkel Ayah.', "Rani and her brother|are back at|their father's workshop."],
  [12.25, 13.26, 'Listrik mati.', 'No power.'],
  [13.26, 15, 'Tapi keran|masih ngalir.', 'But the tap|still runs.'],

  [15, 17.5, 'Kakaknya mau|ngambil ember.', 'Her brother reaches|for a bucket.'],
  [17.5, 19.8, 'Rani malah|nutup keran.', 'Rani shuts|the tap.'],
  [19.8, 22, 'Padahal baru setoples|yang ketampung.', "They've barely|filled a jar."],

  [22, 24.95, 'Kakaknya yakin|kalau dibuka lagi,|airnya tetap deras.', "Her brother's sure|it'll keep flowing hard."],
  [24.95, 25.87, 'Rani nggak.', "Rani isn't."],
  [25.87, 27.7, 'Coba ikutin|pipa ini.', 'Follow this pipe.'],
  [27.7, 30.91, 'Ujungnya ke tangki biru|di balik tembok.', 'It leads to|a blue tank|behind the wall.'],
  [30.91, 33, 'Perhatiin jarum|di atasnya.', 'Watch the needle|on top.'],

  [33, 35.8, 'Dibuka... jarumnya turun.', 'Open... the needle drops.'],
  [36, 38.26, 'Ditutup... berhenti.', 'Close... it stops.'],
  [38.5, 40.53, 'Dibuka lagi...|turun lagi.', 'Open again...|it drops again.'],
  [40.53, 43, 'Dan kali ini,|airnya cuma netes.', 'And this time,|just a trickle.'],

  [43, 45.1, 'Ini namanya|tangki tekan.', 'This is a|pressure tank.'],
  [45.1, 47.4, 'Jarum itu|pengukur tekanan.', 'That needle is|a pressure gauge.'],
  [47.4, 49.8, 'Di dalamnya ada|membran karet.', 'Inside, a rubber membrane.'],
  [49.8, 52, 'Bawahnya air,|atasnya udara.', 'Water below,|air above.'],

  [52, 55.55, 'Waktu listrik nyala,|pompa ngisi air|dari bawah.', "When the power's on,|the pump pushes water|in from below."],
  [55.55, 58.45, 'Membrannya terdorong naik,|dan udara|di atas kejepit.', 'The membrane rises|and squeezes|the air above it.'],
  [58.45, 59.98, 'Kayak pegas|yang ditekan.', 'Like pressing down|a spring.'],
  [59.98, 62.88, 'Makin ditekan,|makin kuat dorongannya.', "The more it's squeezed,|the harder|it pushes back."],
  [62.88, 64, 'Jarum naik.', 'The needle climbs.'],

  [64, 67.05, 'Pompa mati,|keran dibuka...|udara balik ngembang.', "Pump's off,|tap's open...|the air expands|back out."],
  [67.05, 70.47, 'Dia dorong|membrannya turun,|dan air keluar.', 'It pushes the|membrane down,|and the water|goes out with it.'],
  [70.47, 72.68, 'Tiap air keluar,|tekanannya turun.', 'Every drop that leaves,|the pressure falls.'],
  [72.68, 74, 'Jarumnya ikut turun.', 'The needle falls too.'],

  [74, 77.65, 'Biasanya, jarum|sampai garis ini,|pompa nyala sendiri.', 'Normally, when the needle|hits this line,|the pump kicks|in by itself.'],
  [77.65, 79.25, 'Suara yang|Rani hafal banget.', 'A sound Rani|knows by heart.'],
  [79.25, 80.48, 'Tapi hari itu... sepi.', 'But today... silence.'],
  [80.58, 81.65, 'Tangkinya belum kosong.', "The tank isn't empty."],
  [81.65, 82.71, 'Tekanannya yang habis.', 'The pressure is.'],
  [82.71, 85, 'Sisa air di dalam|nggak ada yang ngedorong.', "Nothing's left|to push the water|that remains."],

  [85, 88.0, 'Eh, bentar.|Tangki ini punya|katup udara|di atasnya.', 'Wait.~This tank has|an air valve|on top.'],
  [88, 89.46, 'Airnya masih ada.', "The water's|still in there."],
  [89.46, 90.82, 'Yang kurang|cuma tekanan.', "All it's missing|is pressure."],
  [90.82, 93.0, 'Dan mereka tahu|alat yang bisa nambahin...', 'And they know|something that|can add it...'],
  [93.45, 95, 'Pompa ban.', 'A bike pump.'],
];
