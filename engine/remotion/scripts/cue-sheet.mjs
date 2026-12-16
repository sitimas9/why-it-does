/** Readable recording sheet; keeps the complete, unmodified sentences. */
import {readFileSync,writeFileSync} from 'node:fs';
const t=JSON.parse(readFileSync('timing.json','utf8'));
const pad=n=>String(n).padStart(2,'0');
function clock(frame){
  const ms=Math.round(frame/t.fps*1000);
  return pad(Math.floor(ms/60000))+':'+pad(Math.floor(ms/1000)%60)+'.'+String(ms%1000).padStart(3,'0');
}
const lines=[
  '# AFTER IV · H01 / Lembar rekaman VO',
  '',
  '**Air Terakhir di Bengkel** · 01:35 · 30 fps. Naskah Indonesia dan Inggris dibaca terpisah. Rani dan Kakak tidak mengucapkan dialog.',
  '',
  'Kedua master gambar bisu. Untuk H01 ID V8, WAV Camuy sudah memuat pembuka dan dipasang dari detik nol. Versi EN menunggu rekaman.',
  '',
  'Rentang di bawah memakai menit:detik.milidetik sejak awal video. Waktu ini panduan editorial untuk rekaman, bukan pengukuran rekaman asli. Tanda titik-titik memberi ruang bagi jeda. Jangan membaca label gambar.',
  '',
  'Bagian paling padat adalah **01:14–01:25**. Uji bagian tersebut dahulu agar kata “sepi” tetap punya jeda. Diam sejenak di 01:33.000 sampai 01:33.467 sebelum menyebut alat terakhir.',
];
for(const lang of ['ID','EN']){
  const v=t.voice[lang].sentences;
  const words=v.map(x=>x.text).join(' ').split(/\s+/).length;
  lines.push('', '## '+(lang==='ID'?'Bahasa Indonesia':'English')+' · '+words+' kata', '');
  for(const scene of t.scenes){
    const subset=v.filter(x=>x.scene===scene.id);
    lines.push('### '+scene.id+' · '+scene[lang], '', '| Mulai | Akhir | Naskah |','|---:|---:|---|');
    for(const line of subset)lines.push('| '+clock(line.startFrame)+' | '+clock(line.endFrame)+' | '+line.text+' |');
    lines.push('');
  }
}
writeFileSync('VO-CUES.md',lines.join('\n')+'\n');
