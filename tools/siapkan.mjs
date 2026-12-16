// Print one proposed job to stdout. Never writes to the active queue.
import {readFileSync,statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,resolve,relative,basename,sep} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const root=dirname(dirname(fileURLToPath(import.meta.url)));
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const [key,cut,path,video,wav,voice,...extra]=process.argv.slice(2);
try{
  assert.ok(/^H\d{2,}-(ID|EN)(-[a-zA-Z0-9_]+)?$/.test(key) && cut && path && video && wav && voice && !extra.length,
    'Gunakan node tools/siapkan.mjs H02-ID V8 episodes/after-iv/h02/timing.json master.mp4 narasi.wav Camuy');
  const [episode,track]=key.split('-'), id=track==='ID';
  const tp=resolve(root,path), timing=relative(root,tp).split(sep).join('/');
  assert.ok(timing.startsWith('episodes/after-iv/'+episode.toLowerCase()+'/') && timing.endsWith('/timing.json'),'Periksa folder episode.');
  const t=JSON.parse(readFileSync(tp,'utf8')), lang=t.voice[track];
  assert.ok(t.width===1080 && t.height===1920 && t.fps===30 && Math.abs(t.durationInFrames/t.fps-t.durationSec)<.000001);
  const script=lang.sentences.map(q=>q.text).join('\n');
  assert.equal(script.replaceAll('\n',' '),lang.subtitles.map(q=>q.text).join(' '));
  const media=name=>{
    assert.ok(name===basename(name) && !/[\\/]/.test(name));
    const p=resolve(root,'private',key,name);
    const data=JSON.parse(execFileSync(process.env.FFPROBE||'ffprobe',['-v','error','-show_streams','-of','json',p])).streams;
    assert.equal(data.length,1,'Hanya satu jalur per sumber');
    return [{name,bytes:statSync(p).size,sha256:hash(p)},data[0]];
  };
  const [master,v]=media(video), [audio,a]=media(wav);
  assert.ok(/\.mp4$/i.test(video) && v.codec_name==='h264' && v.width===t.width && v.height===t.height &&
    +v.nb_frames===t.durationInFrames && v.avg_frame_rate===t.fps+'/1' && +v.start_time===0,'Periksa master bisu H.264');
  assert.ok(/\.wav$/i.test(wav) && a.codec_name==='pcm_s24le' && a.channels===1 &&
    +a.sample_rate===48000 && +a.duration_ts===t.durationInFrames*1600,'Periksa WAV 24 bit mono 48 kHz dari nol');
  const job={key,world:'after-iv',episode,language:id?'id-ID':'en-US',track,cut,duration_s:t.durationSec,record_from_s:0,
    video,master:{...master,audio:false},timing,timing_sha256:hash(tp),sentences:lang.sentences.length,
    cards:lang.subtitles.length,status:'awaiting_qc',candidate:voice,voice,voice_confirmed:false,script,
    audio:{...audio,sample_rate_hz:48000,channels:1,bit_depth:24,includes_intro:true},offset_s:0,
    alignment:null,output:'AFTER-IV-'+key+'-'+cut.replace(/[^A-Za-z0-9_-]/g,'_')+'-VO.mp4',
    verified_copy:null,final_approved:false,publish_approved:false,published:false};
  console.log(JSON.stringify(job,null,2));
}catch(e){console.error(e.message);process.exitCode=1;}
