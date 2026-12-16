/**
 * Decoder QC. Every frame is decoded. White subtitle cores are sampled in
 * each 4×4 block of a matching vector mask, for every frame of each card.
 * This is an alignment and visibility test, not semantic OCR.
 *
 *   node --import tsx scripts/verify-output.mjs [ID|EN]
 */
import assert from 'node:assert/strict';
import {spawn,execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,statSync} from 'node:fs';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import sharp from 'sharp';
import {CaptionLayer} from '../src/CaptionLayer.tsx';
import {outlineText} from './outlines.mjs';
const t = JSON.parse(readFileSync('timing.json','utf8'));
const W=270,H=480,area=W*H;
const target=process.argv[2] ? [process.argv[2].toUpperCase()] : ['ID','EN'];
assert(target.every(x=>x==='ID'||x==='EN'));
const cmd=process.env.FFMPEG||'ffmpeg';
const probe=process.env.FFPROBE||'ffprobe';

async function whiteSample(lang,frame){
  const svg=outlineText(renderToStaticMarkup(createElement(CaptionLayer,{frame,lang})));
  const data=await sharp(Buffer.from(svg),{density:72}).resize(W,H,{kernel:'lanczos3'}).ensureAlpha().raw().toBuffer();
  const keys=[];
  for(let y=300;y<360;y++) for(let x=0;x<W;x++){
    const index=y*W+x, i=index*4;
    if(data[i]>239 && data[i+1]>239 && data[i+2]>239 && data[i+3]>239)keys.push(index);
  }
  assert(keys.length>20,'Missing reference text at '+frame);
  return keys;
}

for(const lang of target) {
  const file='output/AFTER-IV-H01-'+lang+'.mp4';
  const {streams,format}=JSON.parse(execFileSync(probe,['-v','error','-show_streams','-show_format','-of','json',file],{encoding:'utf8'}));
  assert.equal(streams.length,1);
  const v=streams[0];
  assert.equal(v.codec_type,'video');
  assert.equal(v.codec_name,'h264');
  assert.equal(v.width,t.width);assert.equal(v.height,t.height);
  assert.equal(v.avg_frame_rate,t.fps+'/1');
  assert.equal(v.pix_fmt,'yuv420p');
  assert.equal(Number(v.nb_frames),t.durationInFrames);
  assert(Math.abs(Number(format.duration)-t.durationSec)<.001);
  const samples=new Map();
  for(const cue of t.voice[lang].subtitles){
    const f=Math.floor((cue.startFrame+cue.endFrame)/2);
    const glyphMask=await whiteSample(lang,f);
    for(let index=cue.startFrame;index<cue.endFrame;index++)samples.set(index,glyphMask);
  }
  const proc=spawn(cmd,[
    '-loglevel','error','-nostdin','-xerror','-i',file,
    '-map','0:v:0','-an','-vf','scale=270:480:flags=area:out_range=full,format=gray',
    '-pix_fmt','gray','-f','rawvideo','pipe:1'
  ],{stdio:['ignore','pipe','inherit']});
  const result=new Promise((resolve,reject)=>{proc.on('close',resolve);proc.on('error',reject)});
  const buf=Buffer.alloc(area);
  let used=0,count=0,checked=0,lowestCoverage=1,minRange=255;
  for await(const chunk of proc.stdout) {
    let pos=0;
    while(pos<chunk.length) {
      const n=Math.min(chunk.length-pos,area-used);
      chunk.copy(buf,used,pos,pos+n);pos+=n;used+=n;
      if(used!==area)continue;
      let high=0,low=255;
      for(let x=0;x<area;x+=239){high=Math.max(high,buf[x]);low=Math.min(low,buf[x])}
      minRange=Math.min(minRange,high-low);
      if(samples.has(count)){
        const indices=samples.get(count);
        const coverage=indices.reduce((n,k)=>n+(buf[k]>180?1:0),0)/indices.length;
        lowestCoverage=Math.min(lowestCoverage,coverage);
        checked++;
        if (coverage<.85)console.error('Low subtitle visibility on '+lang+' frame '+count+': '+coverage);
      }
      used=0;count++;
    }
  }
  assert.equal(await result,0);assert.equal(used,0);
  assert.equal(count,t.durationInFrames);assert.equal(checked,samples.size);
  assert(minRange>30,'Possible blank frame');
  assert(lowestCoverage>.85,'Subtitle mask check failed');
  console.log(JSON.stringify({file,bytes:statSync(file).size,
    sha256:createHash('sha256').update(readFileSync(file)).digest('hex'),
    decodedFrames:count,resolution:v.width+'×'+v.height,frameRate:v.avg_frame_rate,seconds:format.duration,
    streams:streams.length,audio:false,codec:v.codec_name,pixelFormat:v.pix_fmt,colors:v.color_space,
    checkedCaptionFrames:checked,captionCards:t.voice[lang].subtitles.length,minWhiteMaskCoverage:+lowestCoverage.toFixed(4),minSampledLumaRange:minRange}));
}
