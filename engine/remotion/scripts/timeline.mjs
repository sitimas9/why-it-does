import {openSync} from 'fontkit';
import assert from 'node:assert/strict';
import {mkdirSync, writeFileSync} from 'node:fs';
import {scenes, shots, lines, fps} from './story.mjs';
import {pressureKeys, shotKeys, faucetWindows, pumpWindow, CUT_IN} from '../src/tankModel.ts';

/**
 * Generate the sole ID/EN animation timing sheet, usable without code by a
 * VO editor. Card line breaks are measured in the actual bundled font.
 * All ranges are half-open frames; never use a float as a frame index.
 */
const font = openSync('./node_modules/@fontsource/nunito-sans/files/nunito-sans-latin-900-normal.woff2');
const frame = sec => Math.round(sec * fps);
const sec = frame => +(frame / fps).toFixed(6);
const i2 = n => (n < 10 ? '0' : '') + n;
const interval = (a,b) => ({startFrame:a, endFrame:b, startSec:sec(a),endSec:sec(b)});
const span = (a,b) => interval(frame(a), frame(b));
const end = scenes.at(-1)[1];
const langs = ['ID','EN'];
const timeline = {
  title:'AFTER IV • H01 — Air Terakhir di Bengkel',
  fps, width:1080, height:1920, durationSec:end, durationInFrames:frame(end),
  timing:'[startFrame, endFrame); startSec/endSec are rounded to six decimals. Start inclusive, end exclusive. 30 fps, non-drop.',
  audio:'No audio stream. VO alignment targets are editorial, not measured from a recording.',
  scenes:scenes.map(([a,b,ID,EN],i)=>({id:'S'+i2(i+1),...span(a,b),ID,EN})),
  shots:shots.map(([a,description],i)=>({id:'P'+i2(i+1),...span(a,shots[i+1]?.[0]??end),description})),
  labels:[
    {...span(0,3), ID:'Skenario fiksi', EN:'Fictional scenario', type:'fiction'},
    {...span(6,9), ID:'HARI 1 • SETELAH PERANG DUNIA IV', EN:'DAY 1 • AFTER WORLD WAR IV', type:'day'},
    {...span(28,88.5), ID:'Ilustrasi', EN:'Illustration', type:'diagram'},
    {...span(52,64), ID:'Tadi', EN:'Earlier', type:'time-jump'},
  ],
  pressure:{
    units:'Normalized visual curve only, not actual pressure settings',
    interpolation:'Monotone cubic; see src/tankModel.ts',
    cutInMark:CUT_IN, knots:pressureKeys.map(([timeSec,pressure])=>({timeSec,pressure})),
    openIntervals:faucetWindows.map(pair=>span(...pair)),pumpOn:span(...pumpWindow),
    views:shotKeys.map(([timeSec,view])=>({timeSec,view})),
  },
  voice:{},
};
const measure=(s,size=73)=>font.layout(s).advanceWidth/font.unitsPerEm*size - (s.length-1)*1.1;
const wrap=(s)=>{
  if(s==='Open... the needle drops.') return ['Open...','the needle drops.'];
  if(s==='Inside, a rubber membrane.') return ['Inside,','a rubber membrane.'];
  if(measure(s) <= 826) return [s];
  if (measure(s,68)<=826 && s.split(' ').length<=3) return [s];
  const w=s.split(' ');
  const options = w.slice(1).map((_,i)=>{
    const a=w.slice(0,i+1).join(' '), b=w.slice(i+1).join(' ');
    const x=measure(a),y=measure(b);
    const weak=/(?:^| )(?:a|the|an|and|at|to|in|for|on|of|di|ke|dan|yang|dari)$/i.test(a);
    return {rows:[a,b],score:Math.max(x,y)+Math.abs(x-y)*.25+(weak?155:0)};
  });
  return options.sort((a,b)=>a.score-b.score)[0].rows;
};
const srtTime = fr => {
  const ms=Math.round(fr*1000/fps);
  return [i2(Math.floor(ms/3600000)),i2(Math.floor(ms/60000)%60),i2(Math.floor(ms/1000)%60)].join(':')+','+String(ms%1000).padStart(3,'0');
};
mkdirSync('output',{recursive:true});
for(const [li,lang] of langs.entries()) {
  const sentences=[], subtitles=[];
  const appendSentence = (text,start,end,scene)=>{
    sentences.push({id:lang+'-V'+i2(sentences.length+1),scene,...interval(start,end),text});
  };
  for (const line of lines) {
    const a=frame(line[0]),b=frame(line[1]),s=line[2+li];
    const scene=timeline.scenes.find(x=>a>=x.startFrame && b<=x.endFrame);
    assert(scene, 'Outside scene: '+s);
    const cards=s.split('|');
    const W=cards.map(x=> 5 + x.replace(/[~.,?]/g,'').length*.43 + x.replaceAll('~',' ').split(' ').length*2.5);
    const total=W.reduce((x,y)=>x+y,0);
    let accumulated=0, cursor=a, sentenceStart=a, text='';
    for (const [j,raw] of cards.entries()) {
      accumulated+=W[j];
      const end=j===cards.length-1?b:Math.round(a + accumulated / total * (b-a));
      const visible=raw.replaceAll('~',' ');
      const wc=visible.split(' ').length;
      assert(wc>=2 && wc<=4, '2–4 words required: '+visible);
      assert(end-cursor>=15, 'Card shorter than half a second: '+visible);
      const rows=wrap(visible);
      const maxWidth=Math.max(...rows.map(x=>measure(x)));
      const size=maxWidth<=826?73:Math.floor(73*826/maxWidth);
      assert(size>=64 && rows.length<=2, 'Card too large: '+visible);
      subtitles.push({id:lang+'-C'+i2(subtitles.length+1),scene:scene.id,...interval(cursor,end),text:visible,rows,fontSize:size});
      // One-word English interjections share a card, but keep separate VO slots.
      let [prefix,suffix]=raw.split('~');
      if (suffix) {
        const split=cursor+Math.min(15,Math.floor((end-cursor)*.4));
        appendSentence((text+' '+prefix).trim(),sentenceStart,split,scene.id);
        sentenceStart=split;
        text=suffix;
      } else if (prefix.endsWith('.') && !prefix.endsWith('...') && j<cards.length-1) {
        appendSentence((text+' '+prefix).trim(),sentenceStart,end,scene.id);
        sentenceStart=end;
        text='';
      } else {
        text=(text+' '+prefix).trim();
      }
      cursor=end;
    }
    appendSentence(text,sentenceStart,b,scene.id);
  }
  const original=lines.map(row=>row[2+li].replace(/[~|]/g,' ')).join(' ');
  for (const set of [sentences,subtitles]) {
    assert.equal(set.map(x=>x.text).join(' '),original);
    assert.equal(set.at(-1).endFrame,timeline.durationInFrames);
    for(const [i,it] of set.entries()) {
      assert(it.endFrame > it.startFrame && it.startFrame >= (set[i-1]?.endFrame??0));
    }
  }
  timeline.voice[lang]={sentences,subtitles};
  const srt=subtitles.map(({startFrame,endFrame,rows},i)=>
    [i+1, srtTime(startFrame)+' --> '+srtTime(endFrame), ...rows].join('\n')+'\n').join('\n');
  writeFileSync('output/AFTER-IV-H01-'+lang+'.srt',srt);
  console.log(lang+':',sentences.length,'sentences;',subtitles.length,'cards;',original.split(' ').length,'words; shortest card:',Math.min(...subtitles.map(s=>s.endFrame-s.startFrame)),'frames.');
}
writeFileSync('timing.json',JSON.stringify(timeline,null,2)+'\n');
