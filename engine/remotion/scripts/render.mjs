/**
 * Render one shared SVG composition twice, changing only the lang prop.
 * Use: npm run render; or npm run render -- --lang=EN
 * Optional: REMOTION_BROWSER_EXECUTABLE=/absolute/path/to/chrome
 *           REMOTION_CONCURRENCY=3
 */
import {resolve} from 'node:path';
import {availableParallelism} from 'node:os';
import {mkdirSync,readFileSync,statSync} from 'node:fs';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const timeline = JSON.parse(readFileSync('timing.json','utf8'));
const opts=process.argv.slice(2);
const arg=(name)=>opts.find(x=>x.startsWith('--'+name+'='))?.split('=')[1];
const languages=arg('lang')?[arg('lang').toUpperCase()]:['ID','EN'];
if(languages.some(x=>!['ID','EN'].includes(x))) throw new Error('Use --lang=ID or --lang=EN');
const isProof=opts.includes('--proof');
const browserExecutable=process.env.REMOTION_BROWSER_EXECUTABLE || null;
const concurrency=Number(process.env.REMOTION_CONCURRENCY || Math.min(5, Math.max(1,availableParallelism()-2)));
const frameList=arg('frames')?.split(',').map(Number) ??
  [0,2,4.5,7.5,11,13.5,16.5,18.6,21,23,25.3,27.3,29.2,31.5,34.9,37.5,40.6,44.2,46.5,48.5,50.6,53.4,57,60,63,65,68,72,75.1,78.5,81.5,83.7,87.5,90,93.25,94].map(t=>Math.round(t*timeline.fps));
mkdirSync('output',{recursive:true});
if(isProof) mkdirSync('proof',{recursive:true});
const serveUrl=await bundle({entryPoint:resolve('src/index.ts'),enableCaching:true});
const puppeteerInstance=await openBrowser('chrome',{browserExecutable});
const shared={serveUrl, puppeteerInstance, browserExecutable, timeoutInMilliseconds:60000};
try {
  for (const lang of languages) {
    const inputProps={lang,showText:true};
    const composition=await selectComposition({...shared, id:'AfterIV-H01',inputProps});
    const common={...shared, composition,inputProps,overwrite:true};
    console.log(lang+' — '+composition.width+'×'+composition.height+' • '+composition.fps+' fps • '+composition.durationInFrames+' frames');
    if (isProof) {
      const queue=[...frameList];
      const worker=async()=>{
        while(queue.length) {
          const frame=queue.shift();
          const output=resolve('proof',lang+'-'+String(frame).padStart(4,'0')+'.png');
          await renderStill({...common,output,frame,imageFormat:'png'});
          console.log(lang+' #'+frame);
        }
      };
      await Promise.all(Array.from({length:Math.min(concurrency,3)},worker));
    } else {
      const outputLocation=resolve('output','AFTER-IV-H01-'+lang+'.mp4');
      let last=-1;
      const start=Date.now();
      await renderMedia({
        ...common, outputLocation, codec:'h264', muted:true, enforceAudioTrack:false,
        imageFormat:'png', pixelFormat:'yuv420p', colorSpace:'bt709',
        crf:16, x264Preset:'medium', concurrency,
        onProgress:({renderedFrames,encodedFrames,progress})=>{
          const value=Math.floor(20*progress);
          if (value<=last) return;
          last=value;
          console.log(lang+' '+(value*5)+'% • '+renderedFrames+' drawn, '+encodedFrames+' encoded • '+((Date.now()-start)/1000).toFixed(1)+'s');
        }
      });
      console.log('Done: '+outputLocation+' (' +statSync(outputLocation).size+' bytes)');
    }
  }
} finally {
  await puppeteerInstance.close({silent:true});
}
