/** Frames are the clock. Sample the pressure curve at every displayed frame. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {tankState, CUT_IN, shotKeys} from '../src/tankModel';
import {TankSequence} from '../src/PressureTank';
import {StoryArt} from '../src/StoryArt';

const project = JSON.parse(readFileSync('timing.json','utf8'));
const N = project.durationInFrames;
assert.equal(project.width,1080);
assert.equal(project.height,1920);
assert.equal(project.fps,30);
assert.equal(project.scenes.length,10);
for(const key of ['scenes','shots']){
  let cursor=0;
  for(const {startFrame,endFrame} of project[key]){
    assert.equal(startFrame,cursor);
    assert(endFrame>startFrame);
    cursor=endFrame;
  }
  assert.equal(cursor,N);
}
for (const [time] of shotKeys) assert(project.shots.some((s:{startFrame:number})=>s.startFrame===Math.round(time*project.fps)));
for (const lang of ['ID','EN']){
  const track=project.voice[lang];
  assert.equal(track.sentences.map((x:{text:string})=>x.text).join(' '),track.subtitles.map((x:{text:string})=>x.text).join(' '));
  for (const c of track.subtitles) {
    const n=c.text.split(' ').length;
    assert(n>=2 && n<=4 && c.rows.join(' ')===c.text);
  }
}
const from=28*project.fps, until=88.5*project.fps;
let fall=0,rise=0,hold=0;
for(let frame=from;frame<until;frame++){
  const x=tankState(frame/project.fps);
  const y=tankState((frame-1)/project.fps);
  assert(x.pressure>=0 && x.pressure<=1 && x.waterDepth>0 && x.airHeight>0);
  if(!x.tapOpen) assert(x.flow===0);
  if(x.pressure>y.pressure) {
    rise++;assert(x.pumpOn && !x.tapOpen);
    assert(x.needleDegrees>y.needleDegrees && x.membraneY<y.membraneY);
    assert(x.waterDepth>y.waterDepth && x.airHeight<y.airHeight);
  } else if(x.pressure<y.pressure) {
    fall++;assert(!x.pumpOn && x.tapOpen);
    assert(x.needleDegrees<y.needleDegrees && x.membraneY>y.membraneY);
    assert(x.waterDepth<y.waterDepth && x.airHeight>y.airHeight);
    assert(x.flow<=y.flow+1e-9);
  } else {
    hold++;assert.equal(x.needleDegrees,y.needleDegrees);
  }
}
assert(fall>0 && rise>0 && hold>0);
assert.equal(tankState(36.1).pressure,tankState(38.4).pressure);
assert(tankState(74).pressure>CUT_IN && tankState(76).pressure<CUT_IN);
assert(tankState(85).waterDepth>0 && tankState(85).pressure===0);
console.log('Pressure checks:',{fall,rise,hold});
/** These geometry checks are before encoding, not a claim of MP4 byte identity. */
const all=process.argv.includes('--every-frame');
let compared=0,stories=0;
const frames:number[]=all?Array.from({length:N},(_,i)=>i):project.shots.map((s:{startFrame:number;endFrame:number})=>Math.floor((s.startFrame+s.endFrame)/2));
for (const f of frames){
  const time=f/project.fps;
  if(f>=from && f<until){
    const render=(lang:'ID'|'EN')=>renderToStaticMarkup(createElement(TankSequence,{time,lang,showLabels:false}));
    if (render('ID')!==render('EN')) throw new Error('Geometry differs at '+f);
    const withLabels=(lang:'ID'|'EN')=>renderToStaticMarkup(createElement(TankSequence,{time,lang,showLabels:true}))
      .replace(/<text\b[^>]*>.*?<\/text>/gs,'');
    if(withLabels('ID')!==withLabels('EN'))throw new Error('Label graphic differs at '+f);
    compared++;
  } else {
    const svg=renderToStaticMarkup(createElement(StoryArt,{time}));
    assert(svg.includes('<svg') && !svg.includes('NaN') && !svg.includes('Infinity'));
    stories++;
  }
}
console.log('Language-independent SVG: '+compared+' tank frames compared; '+stories+' workshop frames sampled (no lang prop).');
