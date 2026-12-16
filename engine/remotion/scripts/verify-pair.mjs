/**
 * Compare the two decoded masters on the same frame clock.
 * Exclude only text zones (including the small moving fluid callouts).
 * H.264 quantizes each output independently; use luma error, not byte identity.
 * Run "npm run qc:full" as well for pre-encode SVG geometry equality.
 */
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
const t=JSON.parse(readFileSync('timing.json','utf8'));
const files=['ID','EN'].map(lang=>'output/AFTER-IV-H01-'+lang+'.mp4');
const width=135,height=240,n=width*height;
const graph='[0:v]scale=135:240:flags=area,format=gray[id];[1:v]scale=135:240:flags=area,format=gray[en];[id][en]blend=all_mode=difference:shortest=1[out]';
const diff=execFileSync(process.env.FFMPEG||'ffmpeg',[
  '-loglevel','error','-nostdin','-xerror','-filter_complex_threads','2',
  '-i',files[0],'-i',files[1],'-filter_complex',graph,'-map','[out]',
  '-an','-pix_fmt','gray','-f','rawvideo','pipe:1'
], {maxBuffer:128*1024*1024});
assert.equal(diff.length,t.durationInFrames*n);
function localizedRegions(seconds){
  const boxes=[[34,1224,958,1456]];
  if(seconds<3 || (seconds>=6 && seconds<9) || (seconds>=28 && seconds<88.5))
    boxes.push([40,96,seconds<9?856:546,225]);
  if(seconds>=43 && seconds<45) boxes.push([44,224,432,356]);
  if(seconds>=45 && seconds<47.3) boxes.push([288,1050,765,1180]);
  if(seconds>=47.3 && seconds<49.8) boxes.push([232,488,712,626]);
  if(seconds>=49.8 && seconds<52) boxes.push([362,350,610,1250]);
  if(seconds>=85 && seconds<88.5) boxes.push([312,260,694,395]);
  return boxes;
}
const cache=new Map();
function mask(seconds){
  const boxes=localizedRegions(seconds);
  const key=JSON.stringify(boxes);
  if(!cache.has(key)){
    const indices=[];
    for(let i=0;i<n;i++){
      const x=(i%width)*8+4,y=Math.floor(i/width)*8+4;
      if(!boxes.some(([a,b,c,d])=>x>=a && x<=c && y>=b && y<=d)) indices.push(i);
    }
    cache.set(key,Uint32Array.from(indices));
  }
  return cache.get(key);
}
let checked=0,total=0,worst=0,worstFrame=0;
for(let f=0;f<t.durationInFrames;f++){
  const area=mask(f/t.fps);
  let sum=0;
  const start=n*f;
  for(const offset of area)sum+=diff[start+offset];
  checked+=area.length;
  total+=sum;
  const mean=sum/area.length;
  if(mean>worst){worst=mean;worstFrame=f}
}
const fraction=checked/diff.length;
console.log(JSON.stringify({comparedFrames:t.durationInFrames,sampledPixels:checked,areaFraction:+fraction.toFixed(4),
  meanLumaDifference:+(total/checked).toFixed(4),worstFrame,worstMeanLumaDifference:+worst.toFixed(4)}));
assert(fraction>.78,'Insufficient picture coverage');
assert(total/checked<2 && worst<5,'Unexpected visual difference between language passes');
