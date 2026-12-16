import * as React from 'react';
import {ease,clamp,mix,Grip} from './StoryPeople';

// Cut to the hand only after the older brother has reached the pail.
// Both the handle and the grasp share the SAME rotating point in space.
export const twist=(time:number)=>ease(time,18.25,18.89);
const glassShape='M-140 920V971Q-140 987 -176 1004Q-200 1018 -200 1058V1244Q-200 1306 0 1306Q200 1306 200 1244V1058Q200 1018 176 1004Q140 987 140 971V920Z';
export function Tap({time,hand=false,pipeOnly=false}:{time:number;hand?:boolean;pipeOnly?:boolean}){
  const close=twist(time);
  const turn=-64*close;
  const phase=1-ease(time,17.49,18.14)+ease(time,19.1,19.88);
  const hx=237+165*Math.cos(turn*Math.PI/180)+684*phase;
  const hy=782+165*Math.sin(turn*Math.PI/180)-25*phase;
  const height=mix(1192,1031,clamp(time/18.99));
  const power=1-ease(time,18.64,18.91);
  const stop=ease(time,18.84,19.08);
  const first=666+stop*(height-666);
  const flow=time<19.08;
  const beat=(time-19.05)/.41;
  const streamWidth=39+3*Math.sin(time*7)-14*close;
  const glassX=575;
  const curve=pipeOnly?'M237 1151 V594 C237 376 575 377 575 595 V651':'M237 1242 V594 C237 376 575 377 575 595 V651';
  return <g strokeLinecap="round" strokeLinejoin="round">
    {!pipeOnly&&<ellipse cx="243" cy="1274" rx="116" ry="28" fill="#2b2028" opacity=".59"/>}
    <g fill="none">
      <path d={curve} stroke="#182738" strokeWidth="96"/>
      <path d={curve} stroke="#547182" strokeWidth="79"/>
      <path d={curve} stroke="#adc1bf" strokeWidth="50" transform="translate(-8 -5)"/>
      <path d={curve} stroke="#345269" strokeWidth="27" transform="translate(6 2)"/>
      <path d={curve} stroke="#fce7ad" strokeWidth="11" transform="translate(-25 -13)"/>
      <path d="M271 1159V870M268 674V586Q277 500 357 486 M604 591V620" stroke="#7ab8c4" strokeWidth="7"/>
    </g>
    {!pipeOnly&&<><rect x="170" y="1185" width="134" height="85" rx="20" fill="url(#storyIron)" stroke="#192835" strokeWidth="8"/>
    <rect x="139" y="1237" width="196" height="45" rx="18" fill="#344359" stroke="#132435" strokeWidth="9"/>
    <path d="M149 1249H319" stroke="#8bb6c0" strokeWidth="9"/>
    <rect x="170" y="1171" width="134" height="31" rx="10" fill="url(#storyBrass)" stroke="#442d30" strokeWidth="6"/>
    </>}
    <rect x="169" y="723" width="136" height="124" rx="20" fill="url(#storyIron)" stroke="#1a2839" strokeWidth="9"/>
    <path d="M174 733H299M173 835H301" stroke="#f7d695" strokeWidth="11"/>
    <g transform={`translate(237 782) rotate(${turn})`}>
      <circle r="44" fill="url(#storyBrass)" stroke="#533637" strokeWidth="7"/>
      <rect x="-16" y="-15" width="196" height="30" rx="10" stroke="#5a3930" strokeWidth="7" fill="#ffbe57"/>
      <rect x="52" y="-27" width="175" height="54" rx="22" fill="#c33f30" stroke="#5e2c31" strokeWidth="7"/>
      <path d="M71 -13H205" stroke="#ff8355" strokeWidth="9"/>
      <path d="M-14 -8L0 -17L16 -8V9L0 17L-14 8Z" stroke="#74513b" strokeWidth="4" fill="#faf0c2"/>
    </g>
    {!pipeOnly&&<g transform={`translate(${glassX} 0)`}>
      <ellipse cy="1289" rx="230" ry="54" fill="#40202b" opacity=".54"/>
      <ellipse cy="920" rx="140" ry="32" fill="#a7e2f3" fillOpacity=".15" stroke="#aaf0fb" strokeWidth="7"/>
      <path d={glassShape} fill="url(#storyGlass)" stroke="#9adcdf" strokeWidth="6"/>
      <clipPath id="storyJar"><path d={glassShape}/></clipPath>
      <g clipPath="url(#storyJar)">
        <path d={`M-201 ${height}H201V1260Q170 1298 0 1294Q-175 1294 -201 1260Z`} fill="url(#storyBlue)" opacity=".84"/>
        <ellipse cy={height} rx="196" ry="42" stroke="#a8f8ff" strokeWidth="6" fill="#7ce4f4" fillOpacity=".65"/>
        {Array.from({length:11},(_,i)=>{
          const phase=(i*.273+time*.52)%1;
          return <circle key={i} cx={Math.sin(i*3.66+phase*.6)*120} cy={height+20+phase*(1244-height)} r={(i%5)+3.5} fill="none" stroke="#c4faff" strokeWidth="3.5" opacity={(1-ease(time,19,20.4))*(1-phase)}/>;
        })}
      </g>
      {flow&&<g>
        <path d={`M${-streamWidth/2} ${first} Q-19 ${first*.6+height*.4} -25 ${height-7}Q-15 ${height+22} 28 ${height+1}Q19 ${(first+height)*.5} ${streamWidth/2} ${first}Z`} fill="#3db9df" stroke="#a9f8ff" strokeWidth="5"/>
        <path d={`M-12 ${first}Q-7 ${(first+height)*.5} -12 ${height}`} fill="none" stroke="#e7ffff" strokeWidth="6" strokeDasharray="60 82 105 49" strokeDashoffset={-time*593}/>
        <path d={`M9 ${first}V${height}`} stroke="#88e7f6" strokeWidth="9" strokeDasharray="34 54 83 58" strokeDashoffset={-time*660}/>
        {Array.from({length:12},(_,i)=>{
          const t=(time*1.97+.312*i)%1;
          return <circle key={i} cx={(i%2===1?-1:1)*t*(110+i%4*13)} cy={height-4*t*(1-t)*(48+i%5*11)} r={2+i%5*1.4} fill="#ecffff" opacity={1-t*.54}/>;
        })}
      </g>}
      {[0,1,2].map(i=>{
        const t=(time*1.44+i*.33)%1;
        return <ellipse key={i} cy={height+3} rx={25+t*152} ry={5+t*30} fill="none" stroke="#d7fdff" strokeWidth={5-t*2} opacity={(1-t)*(1-ease(time,19.1,19.67))}/>;
      })}
      {beat>=0&&beat<1&&<g transform={`translate(0 ${675+beat*beat*(height-675)}) scale(${.3+.7*ease(beat,0,.23)})`}>
        <path d="M0 -37Q-8 -18 -16 -5A18 18 0 1 0 16 -5Q7 -18 0 -37Z" fill="#2fa8d6" stroke="#c3f8ff" strokeWidth="4"/>
        <path d="M-9 -1L-5 -11" stroke="#fff" strokeWidth="5"/>
      </g>}
      {[0,.23].map(d=>{
        const t=clamp((time-19.46-d)/1.35);
        return <ellipse key={d} cy={height} rx={22+157*t} ry={7+30*t} fill="none" stroke="#fffceb" strokeWidth="5" opacity={t>0?(1-t):0}/>;
      })}
      <path d="M-150 920Q-136 956 0 954Q139 955 150 920M-147 940Q-110 977 78 963" stroke="#d8fbf8" strokeWidth="7" fill="none"/>
      <path d="M-121 975L-121 991Q-181 1009 -181 1058V1150M-181 1177V1204M-171 1244Q-145 1273 -75 1270M107 999Q177 1023 177 1060V1235" stroke="#eefff4" strokeWidth="12" opacity=".89" fill="none"/>
      <path d="M-153 1031L-64 1248 M-112 1024L-26 1241" stroke="#d3fcff" strokeWidth="21" opacity=".12"/>
      <path d="M-189 1259Q-118 1318 118 1287" stroke="#b5f8fe" strokeWidth="7" fill="none"/>
    </g>}
    <rect x="516" y="599" width="118" height="69" rx="11" fill="url(#storyBrass)" stroke="#472f2e" strokeWidth="7"/>
    <path d="M522 611H625" stroke="#ffdc82" strokeWidth="10"/>
    <path d="M530 648H620" stroke="#67413d" strokeWidth="6"/>
    <path d="M542 666H609" stroke="#102533" strokeWidth="13"/>
    {hand&&<g>
      <path d={`M${hx+15} ${hy}Q${hx+244} ${hy-53} 1360 920`} stroke="#773935" strokeWidth="127" fill="none"/>
      <path d={`M${hx+15} ${hy}Q${hx+244} ${hy-53} 1360 920`} stroke="#d67b58" strokeWidth="114" fill="none"/>
      <path d={`M${hx+15} ${hy-15}Q${hx+244} ${hy-68} 1360 900`} stroke="#f5ae77" strokeWidth="85" fill="none"/>
      <g transform={`translate(${hx} ${hy}) rotate(${-13*close}) scale(-1.84 1.84)`}>
        <path d="M-72 -24L-76 23" stroke="#a6352b" strokeWidth="6"/>
        <path d="M-80 -24L-84 22" stroke="#df8a45" strokeWidth="4"/>
        <Grip/>
      </g>
    </g>}
    {power>0&&time>=17.5&&<path d="M162 771Q158 724 200 698" stroke="#ffd46c" strokeWidth="7" opacity={ease(time,17.9,18.2)*power} fill="none"/>}
  </g>;
}

export function Bucket({x,y,turn=0}:{x:number;y:number;turn?:number}){
  return <g transform={`translate(${x} ${y}) rotate(${turn})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-194 196Q-183 -2 0 -2Q183 -2 194 196" stroke="#1e2e41" strokeWidth="27" fill="none"/>
    <path d="M-194 196Q-183 -2 0 -2Q183 -2 194 196" stroke="#b4beb3" strokeWidth="13" fill="none"/>
    <rect x="-76" y="-22" width="152" height="39" rx="18" fill="#6d3931" stroke="#2a1c29" strokeWidth="6"/>
    <path d="M-58 -11H54" stroke="#b76541" strokeWidth="7"/>
    <path d="M-193 201L-158 552Q-154 607 0 607Q154 607 158 552L193 201Z" fill="url(#storyIron)" stroke="#202939" strokeWidth="9"/>
    <ellipse cy="201" rx="203" ry="57" fill="#1b3443" stroke="#182532" strokeWidth="29"/>
    <ellipse cy="200" rx="203" ry="57" fill="#203947" stroke="#a7b6b0" strokeWidth="17"/>
    <path d="M-180 333Q0 404 180 333 M-166 471Q0 539 166 471" stroke="#243449" opacity=".79" strokeWidth="17" fill="none"/>
    <path d="M-180 327Q0 398 180 327 M-166 465Q0 533 166 465" stroke="#ebd5a2" opacity=".86" strokeWidth="7" fill="none"/>
    <path d="M-168 177Q-87 140 33 152 M-165 283L-161 306" fill="none" stroke="#fff0c4" strokeWidth="9"/>
    {[-184,184].map(x=><circle key={x} cx={x} cy="212" r="18" fill="#c38547" stroke="#252c39" strokeWidth="7"/>)}
  </g>
}

