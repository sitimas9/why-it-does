/**
 * Compare the red needle in encoded pixels to the pressure curve.
 * The fixed-centre shot is seconds 33–43; update the circular ROI if the
 * camera is redesigned. This supplementary test does not rely on file names
 * or motion thresholds to decide where the needle is pointing.
 *
 *   node --import tsx scripts/verify-gauge.mjs [ID|EN]
 */
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {tankState} from '../src/tankModel.ts';
const list=process.argv[2]?[process.argv[2].toUpperCase()]:['ID','EN'];
for(const lang of list){
  assert(lang==='ID'||lang==='EN');
  const input='output/AFTER-IV-H01-'+lang+'.mp4';
  const side=224;
  const raw=execFileSync(process.env.FFMPEG||'ffmpeg',[
    '-v','error','-nostdin','-ss','33','-i',input,'-frames:v','300','-an',
    '-vf','crop=224:224:372:346,format=rgb24','-f','rawvideo','pipe:1'
  ],{maxBuffer:64*1024*1024});
  const stride=side*side*3;
  assert.equal(raw.length,300*stride);
  const measured=[],errors=[];
  for(let f=0;f<300;f++){
    let sx=0,sy=0,n=0;
    for(let y=0;y<side;y++)for(let x=0;x<side;x++){
      const dx=x+0.5-113,dy=y+0.5-112;
      const dd=dx*dx+dy*dy;
      if(dd<55*55||dd>96*96)continue;
      const i=f*stride+(y*side+x)*3;
      const r=raw[i],g=raw[i+1],b=raw[i+2];
      if(r<145 || g>114 || b>97 || r<1.6*g)continue;
      sx+=dx;sy+=dy;n++;
    }
    assert(n>120,'Needle not visible in '+lang+' f'+(990+f));
    const a=Math.atan2(sx,-sy)*180/Math.PI;
    measured.push(a);
    errors.push(Math.abs(a-tankState(33+f/30).needleDegrees));
  }
  const held=measured.slice(90,165);
  const range=Math.max(...held)-Math.min(...held);
  const maxError=Math.max(...errors);
  assert(maxError<2.5,'Needle geometry is inconsistent with the pressure curve');
  assert(range<.8,'The closed tap shows drift');
  assert(measured[0]-measured[89]>90 && measured[165]-measured[299]>75);
  // Just below the spout, count how many horizontal rows are visibly cyan.
  const water=execFileSync(process.env.FFMPEG||'ffmpeg',[
    '-loglevel','error','-nostdin','-ss','33','-i',input,'-frames:v','300','-an',
    '-vf','crop=72:92:500:914,format=rgb24','-f','rawvideo','pipe:1'
  ],{maxBuffer:10*1024*1024});
  assert.equal(water.length,300*72*92*3);
  const rows=[];
  for(let f=0;f<300;f++){
    let visible=0;
    for(let y=0;y<92;y++){
      let cyan=0;
      for(let x=0;x<72;x++){
        const i=((f*92+y)*72+x)*3;
        const r=water[i],g=water[i+1],b=water[i+2];
        if(r<159 && g>156 && b>197 && b-r>72)cyan++;
      }
      if(cyan>4)visible++;
    }
    rows.push(visible);
  }
  const openRows=Math.min(...rows.slice(15,90));
  const closedRows=Math.max(...rows.slice(90,165));
  const last=rows.slice(195,285);
  const dripRows=[Math.min(...last), Math.max(...last)];
  assert(openRows>82 && closedRows<3,'Missing stream, or water still flowing while closed');
  assert(dripRows[0]<3 && dripRows[1]>18 && dripRows[1]<70,'Expected separated droplets');
  console.log(JSON.stringify({lang,comparedFrames:300,openRows,closedRows,dripRows,maxAngularErrorDeg:+maxError.toFixed(3),closedTapSpreadDeg:+range.toFixed(3),anglesDeg:[0,89,165,299].map(x=>+measured[x].toFixed(1))}));
}
