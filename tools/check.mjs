// Validate active files only. Does not traverse old projects or process media.
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {lines} from '../engine/remotion/scripts/story.mjs';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const text=p=>readFileSync(resolve(root,p),'utf8');
const read=p=>JSON.parse(text(p));
const world=read('bible/dunia.json');
const active=world.worlds.filter(w=>w.status==='active');
assert.equal(active.length,1);
assert.equal(active[0].id,world.active);
for(const w of world.worlds){
  for(const k of ['profile','memory']) if(w[k]) assert.ok(existsSync(resolve(root,'bible',w[k])),w[k]);
}
const base='worlds/after-iv/';
const state=read(base+'episode.json');
const jobs=read(base+state.vo_manifest).jobs;
assert.equal(new Set(jobs.map(q=>q.key)).size,jobs.length);
const ep='episodes/after-iv/h01/';
const engine='engine/remotion/';
for(const [out,source] of [['timing.json','timing.json'],['VO-CUES.md','VO-CUES.md'],['AFTER-IV-H01-ID.srt','output/AFTER-IV-H01-ID.srt'],['AFTER-IV-H01-EN.srt','output/AFTER-IV-H01-EN.srt']]){
  assert.ok(text(ep+out)===text(engine+source),'Salinan tidak cocok '+out);
}
const time=read(ep+'timing.json');
assert.equal(time.durationInFrames,2850);
assert.equal(time.durationSec,95);
assert.equal(time.fps,30);
const snap=state.episodes.find(e=>e.id==='H01').edit_v8;
assert.ok(snap.seconds===time.durationSec && snap.frames===time.durationInFrames && snap.fps===time.fps);
for(const [i,key] of snap.vo_manifest_keys.entries()){
  const job=jobs.find(x=>x.key===key);
  assert.ok(job && job.cut==='V8' && job.track===['ID','EN'][i]);
  const q=time.voice[job.track];
  assert.equal(lines.map(row=>row[i+2].replace(/[~|]/g,' ')).join(' '),q.sentences.map(s=>s.text).join(' '));
  const srt=text(ep+job.video.replace('.mp4','.srt')).trim().split(/\r?\n\r?\n/);
  assert.equal(srt.length,job.cards);
  for(const [index,c] of q.subtitles.entries()){
    assert.equal(srt[index].split(/\r?\n/).slice(2).join(' '),c.text);
    const len=c.text.split(' ').length;
    assert.ok(len>=2 && len<=4);
  }
  assert.equal(!!job.audio,state.review.tracks[job.track].vo_ready);
  assert.equal(job.sentences,state.review.tracks[job.track].cues);
  assert.equal(job.cards,state.review.tracks[job.track].cards);
  assert.ok(text(engine+'SHA256SUMS.txt').includes(job.master.sha256+'  output/'+job.video));
}
const result=read(ep+'hasil-vo-id.json');
const ref=jobs.find(j=>j.key==='H01-ID');
assert.equal(ref.verified_copy.sha256,result.sha256);
assert.equal(result.video_sha256,ref.master.video_sha256);
assert.ok(result.full_decode && result.non_silent_cues===ref.sentences);
for(const j of jobs){
  const r=spawnSync(process.execPath,[resolve(root,'tools/vo.mjs'),'cek',j.key],{encoding:'utf8'});
  assert.equal(r.status,0,r.stderr);
  console.log(r.stdout.trim());
}
const list=text(engine+'SHA256SUMS.txt').trim().split(/\r?\n/);
for(const row of list){
  const [h,p]=row.split('  ');
  if(p.endsWith('.mp4') && !existsSync(resolve(root,engine,p)))continue;
  const data=readFileSync(resolve(root,engine,p));
  assert.equal(createHash('sha256').update(data).digest('hex'),h,'Periksa sumber '+p);
}
console.log('OK • Sumber, metadata, naskah, subtitle dan acuan QC H01 konsisten. Ketersediaan media terpisah dari QC.');
