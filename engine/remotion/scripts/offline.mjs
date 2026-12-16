/**
 * Render the very same Stage as src/Root.tsx without a browser/server.
 * React DOM static SVG -> sharp + fontkit (local Nunito Sans) -> FFmpeg RGB pipe.
 * No audio input, no external media, no streaming service.
 */
import {writeFileSync,readFileSync,mkdirSync,statSync,renameSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {resolve} from 'node:path';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import sharp from 'sharp';
import {outlineText} from './outlines.mjs';
import {Stage} from '../src/Stage.tsx';
const timeline = JSON.parse(readFileSync('timing.json','utf8'));
const {width,height,durationInFrames,fps} = timeline;
const opts=process.argv.slice(2);
const arg=(name)=>opts.find(x=>x.startsWith('--'+name+'='))?.split('=')[1];
const languages=arg('lang')?[arg('lang').toUpperCase()]:['ID','EN'];
if(languages.some(x=>!['ID','EN'].includes(x))) throw new Error('Use --lang=ID or --lang=EN');
const isProof=opts.includes('--proof');
const frameList=arg('frames')?.split(',').map(Number) ??
  [0,2,4.5,7.5,11,13.5,16.5,18.6,21,23,25.3,27.3,29.2,31.5,34.9,37.5,40.6,44.2,46.5,48.5,50.6,53.4,57,60,63,65,68,72,75.1,78.5,81.5,83.7,87.5,90,93.25,94].map(t=>Math.round(t*fps));
const queueSize=8;
mkdirSync('output',{recursive:true});
mkdirSync('.render-cache',{recursive:true});
if (isProof) mkdirSync('proof',{recursive:true});
sharp.concurrency(1);
sharp.cache(false);
function raster(lang,frame){
  if(!Number.isInteger(frame) || frame<0 || frame>=durationInFrames)throw new Error('Invalid frame '+frame);
  const svg=renderToStaticMarkup(createElement(Stage,{frame,lang,showText:true}));
  if(/NaN|Infinity/.test(svg))throw new Error('Non-finite SVG geometry at '+frame);
  const svgWithOutlines=outlineText(svg);
  const image=sharp(Buffer.from(svgWithOutlines),{density:72}).ensureAlpha();
  return isProof ? image.png().toBuffer() : image.raw().toBuffer({resolveWithObject:true});
}
for (const lang of languages){
  console.log(lang+' • '+width+'×'+height+' • '+fps+' fps • '+durationInFrames+' frames');
  if(isProof){
    for(const frame of frameList){
      const img=await raster(lang,frame);
      writeFileSync(resolve('proof',lang+'-'+String(frame).padStart(4,'0')+'.png'),img);
    }
    console.log('Proof frames: '+frameList.join(', '));
    continue;
  }
  const file='AFTER-IV-H01-'+lang+'.mp4';
  const out=resolve('output',file);
  const temp=resolve('.render-cache',file);
  const proc=spawn(process.env.FFMPEG || 'ffmpeg',[
    '-hide_banner','-loglevel','error','-nostdin','-y',
    '-f','rawvideo','-pixel_format','rgba','-video_size',width+'x'+height,
    '-framerate',String(fps),'-i','pipe:0','-map','0:v:0','-an','-sn','-dn',
    '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1',
    '-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',
    '-c:v','libx264','-preset','medium','-crf','16','-g',String(2*fps),
    '-movflags','+faststart',temp,
  ],{stdio:['pipe','inherit','inherit']});
  let failure;
  proc.on('error',err=>{failure=err});
  proc.stdin.on('error',err=>{failure=err});
  const finished=new Promise(resolve=>proc.once('close',code=>resolve(code)));
  const start=Date.now(),queue=[];
  try {
    for(let f=0;f<durationInFrames;f++){
      while(queue.length<queueSize && f+queue.length<durationInFrames){
        queue.push(raster(lang,f+queue.length));
      }
      const img=await queue.shift();
      if(failure) throw failure;
      if(img.info.width!==width||img.info.height!==height||img.info.channels!==4)throw new Error('Unexpected raster dimensions');
      if(!proc.stdin.write(img.data))await once(proc.stdin,'drain');
      if((f+1)%150===0) console.log(lang+': '+(f+1)+'/'+durationInFrames+' frames • '+((Date.now()-start)/1000).toFixed(1)+'s');
    }
  } finally {proc.stdin.end()}
  const code=await finished;
  if(failure)throw failure;
  if(code!==0)throw new Error('FFmpeg exited with code '+code);
  renameSync(temp,out);
  console.log('Done: '+file+' ('+statSync(out).size+' bytes)');
}
