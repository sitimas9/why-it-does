// Run from any working directory. Standard Node modules only.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, statSync, writeFileSync, copyFileSync, constants, mkdtempSync, rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve, join, dirname, basename} from 'node:path';
import assert from 'node:assert/strict';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = name => JSON.parse(readFileSync(resolve(root, name), 'utf8'));
const ff = process.env.FFMPEG || 'ffmpeg';
const probe = process.env.FFPROBE || 'ffprobe';
const run = (bin, args) => execFileSync(bin, args, {maxBuffer: 80*1024*1024, windowsHide:true});
const json = p => JSON.parse(run(probe, ['-v','error','-show_streams','-of','json',p])).streams;
const hash = p => createHash('sha256').update(readFileSync(p)).digest('hex');
const videoHash = p => run(ff,['-v','error','-i',p,'-map','0:v:0','-c:v','copy','-f','hash','-hash','sha256','-']).toString().trim().split('=')[1];
const file = (dir,name) => {
  assert.ok(name && basename(name)===name && !/[\\/]/.test(name) && !['.','..'].includes(name),'Nama media harus berupa nama berkas saja.');
  return join(dir,name);
};
function verify(p, ref){
  assert.ok(existsSync(p),'Berkas belum ada di '+p);
  assert.ok(statSync(p).size===ref.bytes && hash(p)===ref.sha256, 'Ukuran atau SHA-256 berbeda pada '+basename(p)+'. Cek versi dan bahasa.');
}
function checkTrack(job){
  const tp=resolve(root,job.timing);
  assert.equal(hash(tp),job.timing_sha256,'Timing berubah. Periksa revisi VO dan render terkait.');
  const time=read(tp);
  const lang=time.voice[job.track];
  assert.equal(job.duration_s,time.durationSec);
  assert.equal(time.durationInFrames,time.durationSec*time.fps);
  assert.equal(job.sentences,lang.sentences.length);
  assert.equal(job.cards,lang.subtitles.length);
  assert.equal(job.script,lang.sentences.map(t=>t.text).join('\n'),'Naskah VO berbeda dari timing');
  assert.equal(job.script.replaceAll('\n',' '),lang.subtitles.map(t=>t.text).join(' '),'Teks subtitle berbeda');
  assert.equal(job.offset_s,0,'Hanya WAV penuh dari nol.');
  assert.equal(job.video,job.master.name);
  if(job.alignment){
    const a=read(job.alignment);
    assert.ok(a.wav_sha256===job.audio?.sha256 && a.cut===job.cut && a.key===job.key);
    assert.equal(a.detected.length,lang.sentences.length);
    a.detected.forEach((x,i)=>{
      const q=lang.sentences[i];
      assert.ok(q.id===x.id && x.start_s>=(a.detected[i-1]?.end_s??0) && x.end_s>x.start_s && x.end_s<=job.duration_s &&
        x.start_s<q.endSec && x.end_s>q.startSec, 'Periksa waktu suara '+x.id);
    });
  }
  return time;
}
function video(p,t,withAudio){
  const streams=json(p);
  const v=streams.filter(s=>s.codec_type==='video'), a=streams.filter(s=>s.codec_type==='audio');
  assert.ok(v.length===1 && a.length===Number(withAudio) && streams.length===1+a.length,'Jumlah jalur salah di '+basename(p));
  const x=v[0];
  assert.ok(x.codec_name==='h264' && x.width===t.width && x.height===t.height &&
    x.avg_frame_rate===t.fps+'/1' && +x.nb_frames===t.durationInFrames &&
    Math.abs(+x.duration-t.durationSec)<0.001 && +x.start_time===0,'Format atau durasi gambar salah');
  if(withAudio){
    const y=a[0];
    assert.ok(y.codec_name==='aac' && +y.sample_rate===48000 && y.channels===2 &&
      Math.abs(+y.duration-t.durationSec)<1/t.fps && Math.abs(+y.start_time)<0.001, 'Format atau durasi AAC salah');
  }
}
function sources(job, dir, t) {
  assert.ok(job.audio,job.key+' belum punya WAV terdaftar. Tunggu VO bahasa ini. Jangan pakai WAV bahasa lain.');
  const mp4=file(dir,job.video), wav=file(dir,job.audio.name);
  verify(mp4,job.master);
  verify(wav,job.audio);
  video(mp4,t,false);
  const [a,...rest]=json(wav);
  assert.ok(a && !rest.length && a.codec_type==='audio' && a.codec_name.startsWith('pcm_') &&
     +a.sample_rate===48000 && a.channels===1 && +a.duration_ts===48000*t.durationSec &&
     a.bits_per_sample===job.audio.bit_depth, 'Butuh WAV PCM mono 48 kHz sepanjang master, tanpa potongan atau tambahan.');
  const stream=videoHash(mp4);
  if(job.master.video_sha256) assert.equal(stream,job.master.video_sha256,'Gambar master berbeda.');
  return {mp4,wav,stream};
}
function audioSamples(p){
  const data=run(ff,['-v','error','-xerror','-i',p,'-map','0:a:0','-af','pan=mono|c0=c0','-ar','48000','-f','s16le','-']);
  return new Int16Array(data.buffer,data.byteOffset,data.byteLength/2);
}
function inspect(dest,src,t,job) {
  video(dest,t,true);
  assert.equal(videoHash(dest),src.stream,'SHA-256 aliran gambar berubah');
  // Read every frame. No image is re-encoded.
  run(ff,['-v','error','-xerror','-i',dest,'-map','0:v:0','-map','0:a:0','-f','null','-']);
  const a=audioSamples(src.wav), b=audioSamples(dest);
  assert.ok(b.length>=a.length && b.length-a.length<1024,'Durasi dekode AAC berbeda');
  let xy=0,xx=0,yy=0;
  for(let i=0;i<a.length;i++){xy+=a[i]*b[i];xx+=a[i]*a[i];yy+=b[i]*b[i];}
  const correlation=xy/Math.sqrt(xx*yy);
  assert.ok(correlation>.99 && Math.abs(10*Math.log10(xx/yy))<.5,'Audio berubah atau bergeser dari WAV');
  const cues=t.voice[job.track].sentences;
  for(const q of cues){
    const onset=Math.round(q.startFrame*48000/t.fps), end=Math.round(q.endFrame*48000/t.fps);
    let sum=0;
    for(let i=onset;i<end;i++)sum+=b[i]**2;
    assert.ok(Math.sqrt(sum/(end-onset))/32768>.003,'Periksa suara di '+q.id);
  }
  const report={key:job.key,cut:job.cut,output:job.output,sha256:hash(dest),video_sha256:src.stream,
    original_image_stream:true,full_decode:true,frames:t.durationInFrames,seconds:t.durationSec,
    sample_rate:48000,channels:2,aac_wav_correlation:+correlation.toFixed(6),non_silent_cues:cues.length,
    manual_review:'Cek pengucapan dan gerak di ponsel. Pemeriksaan ini tidak memberikan izin tayang.'};
  return report;
}
function main(){
  const [mode='cek', key='H01-ID', folder, extra]=process.argv.slice(2);
  assert.ok(['cek','pasang','qc'].includes(mode) && !extra,'Gunakan node tools/vo.mjs cek|pasang|qc H01-ID [folder]');
  const jobs=read('worlds/after-iv/vo/rekaman.json').jobs;
  const job=jobs.find(j=>j.key===key);
  assert.ok(job,'Pasangan tidak terdaftar. Pilih '+jobs.map(x=>x.key).join(', '));
  const t=checkTrack(job);
  const dir=folder?resolve(folder):resolve(root,'private',job.key);
  const out=file(dir,job.output), report=out+'.qc.json';
  if(mode==='cek'){
    console.log(job.key,job.cut,job.duration_s+' detik',job.sentences+' kalimat',job.cards+' kartu',job.status);
    console.log('Folder media:',dir);
    for(const spec of [job.master,job.audio].filter(Boolean)){
      const p=file(dir,spec.name);
      if(!existsSync(p)){console.log('Belum ada di folder ini:',spec.name); continue;}
      verify(p,spec);
      console.log('SHA-256 cocok:',spec.name);
    }
    if(!job.audio) console.log('VO belum tersedia.');
    if(existsSync(out)) console.log('Hasil sudah ada. Jalankan qc untuk menguji:',job.output);
    return;
  }
  const src=sources(job,dir,t);
  const ready=existsSync(out);
  assert.ok(ready || mode==='pasang','Keluaran belum ada. Jalankan pasang.');
  let tmp;
  try{
    let target=out;
    if(!ready){
      tmp=mkdtempSync(join(dir,'.vo-'));
      target=join(tmp,'check.mp4');
      run(ff,['-hide_banner','-nostdin','-loglevel','error','-xerror','-n','-i',src.mp4,'-i',src.wav,
        '-map','0:v:0','-map','1:a:0','-map_metadata','-1','-c:v','copy','-c:a','aac','-b:a','192k',
        '-ar','48000','-af','pan=stereo|FL=c0|FR=c0','-metadata:s:a:0','language='+(job.track==='ID'?'ind':'eng'),
        '-metadata:s:a:0','title='+job.voice+' • '+(job.track==='ID'?'Bahasa Indonesia':'English'),
        '-metadata','title='+(job.output_title||t.title),'-movflags','+faststart',target]);
    }
    const result=inspect(target,src,t,job);
    if(!ready)copyFileSync(target,out,constants.COPYFILE_EXCL);
    let rp=report;
    if(existsSync(rp) && readFileSync(rp,'utf8')!==JSON.stringify(result,null,2)+'\n') rp=out+'.'+result.sha256.slice(0,12)+'.qc.json';
    const payload=JSON.stringify(result,null,2)+'\n';
    if(!existsSync(rp))writeFileSync(rp,payload,{flag:'wx'});
    else assert.equal(readFileSync(rp,'utf8'),payload,'Simpan laporan sebelumnya di lokasi terpisah.');
    console.log(ready?'Hasil lama lolos QC, tidak ditimpa.':'Salinan baru lolos QC.',out);
    console.log('Laporan',rp,JSON.stringify(result));
  }finally{
    if(tmp)rmSync(tmp,{recursive:true,force:true});
  }
}
try{main();} catch(err){console.error('VO •',err.message); process.exitCode=1;}
