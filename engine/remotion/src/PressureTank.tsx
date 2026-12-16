import * as React from 'react';
import {CUT_IN, ease, gaugeAngle, innerBottom, innerTop, mix, pressureAt, pumpWindow,
  sealY, tankState, unit, type TankState} from './tankModel';
export {CUT_IN, pressureAt, pressureKeys, tankState, shotKeys} from './tankModel';

type Language = 'ID' | 'EN';
type Props = {time: number; lang: Language; showLabels?: boolean};
type Details = {s: TankState; t: number};
const n = '#10202B', navy = '#12283c', gold = '#F2C14E', cream = '#ffefc4';
const water = '#2FA8D6', steel = '#90b4c5';
const arr = (count: number) => Array.from({length:count},(_, i)=>i);
const tr = (x:number, y:number, z=1) => 'translate('+x+' '+y+') scale('+z+')';
const rot = (degrees:number) => 'rotate('+degrees+')';
const windowAt = (t:number, a:number, b:number, ramp=0.22) => ease(t,a,a+ramp)*(1-ease(t,b-ramp,b));
const ref = (id:string) => 'url(#ivTank'+id+')';

/* Paint is bundled with the illustration. No images, browser animation clock,
   external requests, canvas textures or 3-D helpers are used. */
const Gradient = ({name, colors, reverse=false, diagonal=false}:{
  name:string; colors: string[]; reverse?: boolean; diagonal?:boolean;
}) => <linearGradient id={'ivTank'+name} x1={0} x2={reverse||diagonal?1:0} y1={0} y2={reverse?0:1}>
  {colors.map((c,i)=><stop key={i} offset={i/(colors.length-1)} stopColor={c}/>)}
</linearGradient>;
const Paint = () => <defs>
  <radialGradient id="ivTankNavy" cx=".42" cy=".36" r=".7">
    <stop stopColor="#284862"/><stop offset=".63" stopColor="#142b3b"/><stop offset="1" stopColor={n}/>
  </radialGradient>
  <Gradient name="Blue" colors={['#429dd6','#246cb5','#1F5FA8','#133965']} diagonal/>
  <Gradient name="Water" colors={['#69deee',water,'#1473ad']}/>
  <Gradient name="Air" colors={['#c47e44','#E0A458','#ffd18e']}/>
  <Gradient name="Iron" colors={['#405775','#b3c8c9','#e5ead9','#7796a9','#486480','#2c4058']} reverse/>
  <Gradient name="Brass" colors={['#9a5031','#f9b35e','#ffe9aa','#efae57','#b76431']} reverse/>
  <Gradient name="Red" colors={['#ff9374','#de5037','#b73227']}/>
  <Gradient name="Rim" colors={['#e0ece0','#89a4ae','#627c91','#344c68']} diagonal/>
  <Gradient name="Face" colors={['#ecce9b','#fff6d9','#f7dfb0']} diagonal/>
  <Gradient name="Wall" colors={['#192939','#36505a','#314657','#192737']}/>
  <Gradient name="Plank" colors={['#875243','#4a3940']}/>
  <linearGradient id="ivTankBeam" x1=".1" x2=".6" y1="0" y2="1">
    <stop stopColor="#b8edff" stopOpacity=".35"/><stop offset="1" stopColor="#8cd5f8" stopOpacity="0"/>
  </linearGradient>
  <linearGradient id="ivTankFade" x1="0" x2="0" y1=".03" y2="1">
    <stop stopColor={n} stopOpacity="0"/><stop offset="1" stopColor={n} stopOpacity=".93"/>
  </linearGradient>
  <pattern id="ivTankGrid" width="124" height="124" patternUnits="userSpaceOnUse">
    <path d="M124 0H0V124" fill="none" stroke="#76a8bd" strokeOpacity=".24" strokeWidth="2"/>
    <path d="M0 62H124M62 0V124" fill="none" stroke="#76a8bd" strokeOpacity=".11" strokeWidth="1.1"/>
    <path d="M56 62H68M62 56V68" fill="none" stroke="#9fc8db" opacity=".28" strokeWidth="1.8"/>
  </pattern>
  <pattern id="ivTankHatch" width="12" height="12" patternUnits="userSpaceOnUse">
    <path d="M0 12L12 0" stroke="#bce4ea" strokeWidth="3" opacity=".45"/>
  </pattern>
  <pattern id="ivTankMasonry" width="380" height="168" patternUnits="userSpaceOnUse">
    <path d="M0 84H380M0 168H380M0 0V84M190 84V168" stroke="#122130" strokeWidth="7" fill="none"/>
    <path d="M5 5H368M5 89H181M197 89H370" stroke="#588391" opacity=".48" strokeWidth="3"/>
  </pattern>
  <clipPath id="ivTankCavity"><rect x="144" y={innerTop} width="464" height={innerBottom-innerTop} rx="97"/></clipPath>
  <clipPath id="ivTankCase"><rect x="110" y="389" width="532" height="673" rx="132"/></clipPath>
  <clipPath id="ivTankSplit"><rect x="0" y="0" width="1080" height="734"/></clipPath>
</defs>;

function Ground({t}: {t:number}) {
  const workshop = t < 33;
  return <>
    <rect width="1080" height="1920" fill={ref(workshop?'Wall':'Navy')}/>
    {workshop && <rect width="1080" height="1920" fill={n} opacity={1-ease(t,28.0,28.63)}/>} 
    {workshop ? <>
      <g opacity={ease(t,28.3,29.35)}>
        <rect width="1080" height="1920" fill={ref('Masonry')} opacity=".56"/>
        <path d="M-15 995V135H279L237 198L245 246L192 292L122 311L142 338L83 440H32L25 595L155 767L78 744L125 810L32 771Z" fill="#527482" opacity=".69"/>
        <path d="M828 -42L867 77L813 169L896 290L846 446L848 326L781 177L712 210L792 139L823 75Z" fill="#0c1b2b"/>
        <path d="M94 0L748 1300H293L-255 112Z" fill={ref('Beam')}/>
        <path d="M202 0L899 1300H791L112 0Z" fill={ref('Beam')}/>
        <path d="M899 740H1120M952 738V0" fill="none" stroke="#0d1e2a" strokeWidth="65"/>
        <path d="M899 731H1120M941 726V0" fill="none" stroke="#243846" strokeWidth="27"/>
        <path d="M898 423H1003M898 440H1003" stroke="#334e5a" strokeWidth="12"/>
      </g>
    </> : <>
      <rect width="1080" height="1920" fill={ref('Grid')} opacity=".77"/>
      <g opacity=".21" stroke="#91bfd2" fill="none">
        <circle cx="482" cy="713" r="594" strokeDasharray="19 9" strokeWidth="1.7"/>
        <circle cx="482" cy="713" r="608" />
        <path d="M40 486V376H152M40 998V1108H152M927 377H1040V489M927 1108H1040V996" strokeWidth="4"/>
      </g>
    </>}
    {arr(25).map(i=><circle key={i} cx={(i*179+29+Math.sin(i+t*.52)*10)%1080}
      cy={90+((i*607+1900-t*(6+i%6))%1700)} r={i%4*.95+1.5} fill="#bef5ff" opacity={.11+(i%5)*.03}/>)}
  </>;
}

/** Red line needle reads counterclockwise at low p; the gold triangle is
    the single automatic-start mark. No units or real operating values. */
function Gauge({s,t,cx=562,cy=365,scale=1,test=false}:Details & {
  cx?:number;cy?:number;scale?:number;test?:boolean;
}) {
  const mark = windowAt(t,74,76.8,.35);
  const pause = test ? windowAt(t,36.12,38.44) : 0;
  const reveal = windowAt(t,31.42,32.95,.34);
  const pulse = .5 + .5*Math.sin((t-74)*Math.PI*2.15);
  const angle = s.needleDegrees;
  const directionCue = test ? windowAt(t,33.28,35.88)+windowAt(t,38.69,42.46) : windowAt(t,61.77,63.93);
  return <g transform={tr(cx,cy,scale)}>
    <circle r="139" cy="8" fill="#071829" opacity=".6"/>
    <circle r="137" fill={ref('Rim')} stroke="#112535" strokeWidth="7"/>
    <path d="M-127 4A127 127 0 0 1 49-117" fill="none" stroke="#f1f9e9" strokeWidth="5" opacity=".78"/>
    <circle r="119" fill={ref('Face')} stroke="#25394d" strokeWidth="8"/>
    <circle r="112" fill="none" stroke="#ac7356" opacity=".34" strokeWidth="3"/>
    <path d="M-86 63A107 107 0 1 1 86 63" fill="none" stroke="#b8965d" strokeOpacity=".6" strokeWidth="1.5"/>
    {arr(31).map(i=><path key={i} transform={rot(gaugeAngle(i/30))} d={'M0 -104v'+(i%5===0?20:9)}
      fill="none" stroke={i<4?'#be5c43':'#213545'} strokeWidth={i%5===0?5:2.9}/>)}
    <g transform={rot(gaugeAngle(CUT_IN))}>
      <circle cy="-93" r={17+9*pulse} fill="none" stroke="#f9b233" opacity={mark*(1-.67*pulse)} strokeWidth="5"/>
      <rect x="-5" y="-110" width="10" height="33" rx="3" fill={gold} stroke="#8d4e1c" strokeWidth="2.4"/>
      <path d="M-9-72H9L0-60Z" fill={gold} stroke="#754521" strokeWidth="2"/>
    </g>
    <path d="M-56-49Q-12-94 53-55Q58-53 55-58Q-5-112-71-64Z" fill="white" opacity=".27"/>
    <g opacity={pause}>
      <rect x="-13" y="47" rx="3" width="9" height="24" fill="#415364"/>
      <rect x="4" y="47" rx="3" width="9" height="24" fill="#415364"/>
    </g>
    <g transform={rot(angle)}>
      <path d="M-7 23L-4-37L0-95L6-40L8 23Z" fill="#873b25" transform="translate(3 3)" opacity=".24"/>
      <path d="M-7 22L-5-41L-1.5-96Q0-100 1.5-96L5-41L7 22Z" fill="#ce3c2b" stroke="#8b3026" strokeWidth="1.6"/>
      <path d="M-3-14L0-83" stroke="#ff8562" strokeWidth="1.8"/>
      {reveal>0 && <circle cy="-88" r={12+7*pulse} fill="none" stroke="#ee962c" strokeWidth="4" opacity={reveal*(.9-.5*pulse)}/>}
    </g>
    <circle r="15" fill="#25384a" stroke="#132334" strokeWidth="2"/>
    <circle r="9" fill={ref('Rim')}/>
    <circle r="3" cx="-2" cy="-3" fill="#fff6cd"/>
    <path d="M-109-17A112 112 0 0 1 0-110" stroke="#fff9df" strokeWidth="4.5" fill="none" opacity=".8"/>
    {directionCue>0 && <g opacity={directionCue} transform={rot(angle)+' scale('+(s.pumpOn?-1:1)+' 1)'}>
      <path d="M94-118A151 151 0 0 0 0-151M10-158L0-151L10-143" stroke="#183044" strokeWidth="9" fill="none"/>
      <path d="M94-118A151 151 0 0 0 0-151M10-158L0-151L10-143" stroke={gold} strokeWidth="5" fill="none"/>
    </g>}
    {mark>0 && <g transform={rot(gaugeAngle(CUT_IN))} opacity={mark}>
      <path d="M0-185V-141M-9-152L0-139L9-152" stroke={gold} fill="none" strokeWidth="5"/>
    </g>}
  </g>;
}


function Tube({d, width=44}: {d:string;width?:number}) {
  return <g fill="none">
    <path d={d} stroke="#1a2f3e" strokeWidth={width+8}/>
    <path d={d} stroke="#527682" strokeWidth={width}/>
    <path d={d} stroke="#7393a2" strokeWidth={width*.76} transform="translate(-2 -2)"/>
    <path d={d} stroke="#ffe9a8" strokeWidth={width*.17} transform={'translate('+(-width*.19)+' '+(-width*.19)+')'}/>
    <path d={d} stroke="#263f53" strokeWidth={width*.29} transform={'translate('+(width*.19)+' '+(width*.19)+')'}/>
  </g>;
}
function Sleeve({x,y,angle=0}: {x:number;y:number;angle?:number}) {
  return <g transform={tr(x,y)+' '+rot(angle)}>
    <rect x="-31" y="-19" width="62" height="38" rx="6" fill={ref('Brass')} stroke="#412c2b" strokeWidth="4"/>
    <path d="M-25-11H24M-25 10H24" fill="none" stroke="#904a2c" strokeWidth="3.2"/>
    <path d="M-15-6V5" fill="none" stroke="#ffedba" strokeWidth="4"/>
  </g>;
}
function Chevron({x,y,angle,alpha=1,z=1,color=cream}: {
  x:number;y:number;angle:number;alpha?:number;z?:number;color?:string;
}) {
  return <g transform={tr(x,y,z)+' '+rot(angle)} opacity={alpha}>
    <path d="M-10 5L0-6L10 5" stroke="#153754" strokeWidth="12" fill="none" opacity=".48"/>
    <path d="M-10 5L0-6L10 5" stroke={color} strokeWidth="7" fill="none"/>
  </g>;
}

function Pump({t,s}:Details) {
  const [a,b] = pumpWindow;
  const phase = Math.max(0,Math.min(t,b)-a);
  const active = s.pumpOn ? 1 : 0;
  const darkBeat = windowAt(t, 77.2,79.8,.6);
  return <g transform="translate(121 1138)">
    <path d="M-50 34L-63 71H70L52 34Z" fill="#335469" stroke="#102536" strokeWidth="7"/>
    <path d="M-62 66H70" fill="none" stroke="#70989f" strokeWidth="8"/>
    <g transform="translate(0 -101)">
      <rect x="-21" y="5" width="42" height="39" rx="6" fill={ref('Iron')} stroke={n} strokeWidth="5"/>
      <circle r="25" fill="#1c3446" stroke="#081e30" strokeWidth="4"/>
      <circle r="19.5" fill={active?'#7bffbb':'#516572'} stroke={active?'#64be8c':'#2c4656'} strokeWidth="4"/>
      <circle cx="-6" cy="-6" r="6" fill={active?'#ecffcf':'#879bab'}/>
      {active>0 && <circle r={31+4*Math.sin(t*9)} fill="none" opacity=".55" stroke="#9efabb" strokeWidth="4"/>}
      {darkBeat>0 && <path d="M-20-18A27 27 0 0 1 9-25" fill="none" stroke="#a6b4ab" strokeWidth="3" opacity={darkBeat*.7}/>}
    </g>
    <circle r="79" fill={ref('Rim')} stroke="#122439" strokeWidth="6"/>
    <circle r="65" fill="#182d40" stroke="#456377" strokeWidth="4"/>
    <circle r="58" fill={active?'#196d8e':'#233a4e'}/>
    <g transform={rot(phase*400)}>
      {arr(6).map(i=><path key={i} transform={rot(i*60)}
        d="M-8-8Q-15-41 19-51Q5-36 10-12L4 1Z" fill={active?'#ffbd4c':'#b88152'} stroke="#6e4531" strokeWidth="2.3"/>)}
    </g>
    <circle r="17" fill="#ec843c" stroke="#8a4d2b" strokeWidth="2"/>
    <circle r="10" fill="#ffce76"/>
    <circle r="5" fill="#985b3c"/>
    {arr(4).map(i=><g key={i} transform={rot(i*90+45)}>
      <circle cy="-72" r="4.6" fill="#172f43"/><path d="M-2 -74L2 -70" stroke={steel} strokeWidth="1.6"/>
    </g>)}
    {active>0 && [-1,1].map(side=><g key={side} transform={'scale('+side+' 1)'}>
      {arr(2).map(i=><path key={i} transform={tr(i*17+3*Math.sin(12*t),0)}
        d="M84-42Q94-34 95-24M84 42Q94 34 95 24" fill="none" stroke="#94ecd0" strokeWidth="5" opacity=".85"/>)}
    </g>)}
  </g>;
}

function Drop({x,y,z=1,alpha=1}: {x:number;y:number;z?:number;alpha?:number}) {
  return <g transform={tr(x,y,z)} opacity={alpha}>
    <path d="M0-14C-1-8-10 1-10 7C-10 20 10 20 10 7C10 1 1-8 0-14Z" fill="#4abbe4" stroke="#b9f6ff" strokeWidth="2.2"/>
    <path d="M-4 1Q-8 6-3 10" stroke="white" strokeWidth="2.8" fill="none"/>
  </g>;
}

/* The visual jet and the droplets both derive from the same available flow.
   During the explanatory replay the jar begins again at its earlier level. */
function JetAndJar({t,s,test}:Details & {test:boolean}) {
  const mouth = test?117:175, bottom = test?238:396;
  const width = test?103:85;
  const half = width*.74;
  const top = mouth+38;
  const before = t<52 ? .76 : .95;
  // No water appears or disappears while the tap is closed. The fill shot at
  // 52 s rewinds; the present-day replay at 64 s starts from that same jar.
  const depth = .17 + (s.pumpOn || (t>=52 && t<64) ? 0 : .62*unit((before-s.pressure)/before));
  const pool = mix(bottom-9,top+12,depth);
  const f=s.flow;
  const stream = ease(f,.42,.525);
  const spurt = ease(s.sinceOpen,0,.18);
  const r = 2.8 + 13*f;
  const length = (pool-5)*spurt;
  const ripple = (t*(1.9+f))%1;
  // Phase advances with displaced water, not the clock alone.
  const dr = ((before-s.pressure)*14.55+t*.77+.56)%1;
  const fall = Math.pow(unit((dr-.21)/.76),1.77);
  // Keep the final impact ripple, but do not form a bead that cannot land.
  const surface = unit((1-stream)*ease(f,.01,.07)*spurt);
  const drop = surface * (f > .082 && (!test || t < 42.56) ? 1 : 0);
  const light = '#dafffb';
  return <>
    <path d={'M'+(-half)+' '+mouth+'v20l-18 18q-6 6-6 18V'+(bottom-19)+'q0 19 19 19H'+(half+5)
      +'q19 0 19-19V'+(mouth+56)+'q0-11-6-18l-18-18V'+mouth+'Z'}
      fill="#5aabc7" fillOpacity=".22" stroke="#bfe5ed" strokeWidth="4.8"/>
    <ellipse cy={mouth} rx={half+3} ry="9" fill="#b6ecff" fillOpacity=".17" stroke="#cbe8e1" strokeWidth="4.2"/>
    <rect x={-half-17} y={pool} width={2*(half+17)} height={bottom-pool-5} rx="9" fill={ref('Water')} opacity=".92"/>
    <ellipse cy={pool} rx={half+17} ry="8.5" fill="#4dcae5" stroke="#b8f8ff" strokeWidth="3.1"/>
    {s.tapOpen && <>
      {stream>0 && <g opacity={stream}>
        <path d={'M'+(-r)+' 0 C'+(-r-2)+' 46 '+(-r*.52+2*Math.sin(t*16))+' '+length*.71+' '+(-r*.64)+' '+(length+5)
          +' Q0 '+(length+11)+' '+r*.64+' '+(length+5)+' C'+(r*.45+2*Math.cos(t*15))+' '+length*.68+' '+r+' 48 '+r+' 0Z'}
          fill="#6edfff" stroke="#c9fffd" strokeWidth="3.2"/>
        <path d={'M'+(-r*.47)+' 5L'+(-r*.35)+' '+(length+2)} stroke="#f2ffff" strokeWidth="3.6" strokeDasharray="21 22 9 16" strokeDashoffset={-t*235}/>
        {spurt>=.9 && arr(5).map(i=>{
          const pulse=(i*.2+t*2.68)%1;
          return <circle key={i} cx={(i%2?1:-1)*pulse*r*2.31} cy={pool-(4+i*1.8)*Math.sin(pulse*Math.PI)}
            r={3.9-i*.36} opacity={1-pulse} fill="#efffff"/>;
        })}
      </g>}
      {drop>0&&<Drop x={0} y={10+fall*(pool-15)}
        z={.65+.7*ease(dr,0,.28)+.12*f} alpha={drop*(1-ease(dr,.96,1))}/>}
      {spurt>=.92 && <ellipse cy={pool} rx={10+56*(stream>.5?ripple:dr)}
        ry={2+4*(stream>.5?ripple:dr)} fill="none" stroke="white" strokeWidth="2.4"
        opacity={stream>.5?(1-ripple)*.92:(1-ease(dr,0,.75))*surface}/>}
    </>}
    <path d={'M'+(-half-11)+' '+(mouth+51)+'V'+(bottom-20)+' M'+(half+13)+' '+(mouth+60)+'V'+(bottom-24)}
      fill="none" stroke={light} strokeWidth="7" opacity=".74"/>
    <path d={'M'+(-half+9)+' '+(bottom-9)+'H'+(half-8)} fill="none" stroke={light} strokeWidth="4" opacity=".83"/>
    <path d={'M'+(-half-2)+' '+(mouth+12)+'h'+2*(half+2)} stroke="#d1f8ff" strokeWidth="2.7" opacity=".74"/>
  </>;
}

function Faucet({t,s,test=false}:Details & {test?:boolean}) {
  const hy = test ? 79 : 103;
  return <>
    <g transform="translate(144 0)"><JetAndJar t={t} s={s} test={test}/></g>
    <Tube width={36} d={'M0 '+(test?240:403)+'V-21C0-118 144-118 144-21V-11'}/>
    <path d="M-8-19C-8-131 151-131 151-19" fill="none" stroke="#fff8cb" strokeWidth="3.2" opacity=".95"/>
    <rect x="120" y="-26" width="48" height="31" rx="6" fill={ref('Brass')} stroke="#4d3630" strokeWidth="4"/>
    <path d="M125-20H163M125-3H163" stroke="#774935" strokeWidth="2.6"/>
    <g transform={tr(0,hy)}>
      <rect x="-27" y="-28" width="54" height="56" rx="9" fill={ref('Iron')} stroke={navy} strokeWidth="4"/>
      <path d="M-24-20H24M-24 20H24" stroke="#f2d599" strokeWidth="4"/>
      <g transform={rot(-64*(1-s.turn))}>
        <circle r="18" fill={ref('Brass')} stroke="#573427" strokeWidth="3.5"/>
        <rect x="-6" y="-7" width="79" height="14" rx="6" fill="#ffbe57" stroke="#64342b" strokeWidth="3"/>
        <rect x="20" y="-13" width="73" height="26" rx="10" fill={ref('Red')} stroke="#61282d" strokeWidth="3.6"/>
        <path d="M30-6H84" stroke="#ffae78" strokeWidth="3"/>
        <path d="M-7-4L0-8L7-4V4L0 8L-7 4Z" fill="#fff3ca" stroke="#714638" strokeWidth="2.8"/>
      </g>
      {test && <g opacity={Math.max(windowAt(t,33,33.77),windowAt(t,35.78,36.66),windowAt(t,38.4,39.13))}>
        <path d="M58-95Q95-78 109-24" stroke={gold} strokeWidth="5" fill="none"/>
        <path d={s.tapOpen?'M96-30L109-18L118-34':'M74-103L54-96L62-81'} stroke={gold} strokeWidth="5" fill="none"/>
      </g>}
    </g>
  </>;
}

function Lines({s,t}:Details) {
  return <>
    <Tube d="M-1910 1138H697Q735 1138 735 1100V1076"/>
    <Tube d="M376 1136V1000"/>
    {[-860,-491,-125,260,516,680].map((x)=><Sleeve key={x} x={x} y={1138} angle={90}/>)}
    <Sleeve x={376} y={1090}/>
    <path d="M338 1138H414M376 1138V1112" stroke="#416581" strokeWidth="37" fill="none"/>
    <path d="M334 1128H416M366 1128V1112" stroke="#aacbd3" strokeWidth="8" fill="none"/>
    <Pump s={s} t={t}/>
    <g transform={tr(735,735)} opacity={1-.72*windowAt(t,58.1,61.7,.25)}><Faucet s={s} t={t}/></g>
    {s.pumpOn && <>
      {arr(3).map(i=>{
        const u=(i/3+(t-pumpWindow[0])*1.48)%1;
        return <Chevron key={i} x={212+158*u} y={1138} angle={90} color="#8af2ff" alpha={Math.sin(u*Math.PI)}/>;
      })}
      <Chevron x={376} y={1126-(t*1.56%1)*57} angle={0} color="#90f9ff" />
    </>}
    {s.flow>.04 && arr(7).map(i=>{
      const f = s.flow;
      const u=(i/7+(1-s.pressure)*3.7)%1;
      const pathLength = u*714;
      const x=376+unit((pathLength-68)/359)*359;
      const y=1070+Math.min(68,pathLength)-Math.max(0,pathLength-427);
      const angle=pathLength<68?180:pathLength<427?90:0;
      return <Chevron key={i} x={x} y={y} angle={angle} alpha={ease(f,.05,.34)} color="#9df9ff" />;
    })}
  </>;
}


function CrownValve({t}:{t:number}) {
  const alpha = windowAt(t,85.8,88.5,.38);
  return <g transform={tr(322,390)}>
    <path d="M-43 3Q-45-10-28-13L-22-24H22L29-13Q45-10 43 3Z" fill={ref('Iron')} stroke={n} strokeWidth="4"/>
    <rect x="-21" y="-67" rx="6" width="42" height="47" fill={ref('Brass')} stroke="#593629" strokeWidth="3.5"/>
    {arr(5).map(i=><path key={i} d={'M-21 '+(-35-i*6)+'l42-3'} stroke="#92572b" strokeWidth="2.2"/>)}
    <path d="M-27-28L-14-33H14L27-28V-16L14-12H-14L-27-16Z" fill={ref('Brass')} stroke="#563427" strokeWidth="3.3"/>
    <path d="M-13-29V-16M14-29V-16" stroke="#a66331" strokeWidth="2"/>
    <ellipse cy="-66" rx="21" ry="8" fill="#f4c77f" stroke="#603624" strokeWidth="3"/>
    <ellipse cy="-66" rx="13.5" ry="4.6" fill="#273240"/>
    <path d="M-4-65V-72Q0-76 4-72V-65Z" fill="#f8c887" stroke="#673d25" strokeWidth="1.6"/>
    {alpha>0&&<g opacity={alpha} transform={tr(0,-57,1+.055*Math.sin(t*5))} fill="none" stroke={gold} strokeWidth="3">
      <path d="M-51-12L-67-22M-34-35L-44-51M3-43V-63M39-34L51-50M54-11L70-21"/>
    </g>}
  </g>;
}

function Housing() {
  return <>
    <rect x="110" y="397" width="532" height="678" rx="132" fill="#0a1721" opacity=".72"/>
    <rect x="110" y="389" width="532" height="673" rx="132" fill={ref('Blue')} stroke="#0c233a" strokeWidth="9"/>
    <g clipPath={ref('Case')}>
      <path d="M129 1001V531Q134 399 274 405H435Q206 432 201 537V1017Z" fill="#76cce4" opacity=".26"/>
      <path d="M443 390Q546 403 550 509V930Q551 1058 436 1062H675V390Z" fill="#103872" opacity=".43"/>
      <path d="M114 837V962Q114 1063 248 1063H557L655 1001V883Q480 999 257 949Q170 925 114 837Z" fill="#083569" opacity=".33"/>
      <path d="M105 523H652M105 912H652" stroke="#103d70" opacity=".46" strokeWidth="12"/>
      <path d="M105 527H652M105 916H652" stroke="#90d8f1" opacity=".66" strokeWidth="5.2"/>
      <path d="M176 480Q191 441 233 441M159 570V779M159 805V854" stroke="#aaeaf5" strokeWidth="10" opacity=".64" fill="none"/>
      <path d="M145 961L184 939M157 957L178 945M504 815L465 854M502 829L478 851M512 820L488 849M399 721L374 744"
        fill="none" stroke="#8bc5e2" strokeWidth="4" opacity=".5"/>
    </g>
    <rect x="96" y="690" width="560" height="42" rx="12" fill={ref('Blue')} stroke="#122f52" strokeWidth="5"/>
    <path d="M110 698H639" fill="none" stroke="#8accdf" strokeWidth="5" opacity=".6"/>
  </>;
}

/** Both fluids share one Bézier boundary. Control points retain the same
 *  distances to each side seal so the whole membrane travels with pressure.
 *  The residual pocket below its lowest centre never disappears. */
function Section({s,t}: Details) {
  const y = s.membraneY;
  const bend = (sealY-y)*.12;
  const membrane = 'M144 '+sealY+' C144 '+(y+bend)+' 192 '+y+' 376 '+y+
    ' C560 '+y+' 608 '+(y+bend)+' 608 '+sealY;
  const movement = Math.sin(5*t);
  const pumpPush = windowAt(t,52.25,58.23,.42);
  const airPush = windowAt(t,65.45,72.61,.34);
  const waterCue = windowAt(t,80.4,82.48,.32);
  const emphasis = windowAt(t,47.6,49.8,.32);
  return <>
    <rect x="122" y="401" width="508" height="649" rx="117" fill="#5194b4" stroke="#122e4a" strokeWidth="6"/>
    <rect x="125" y="405" width="502" height="641" rx="115" fill={ref('Hatch')}/>
    <g clipPath={ref('Cavity')}>
      <rect x="144" y={innerTop} width="464" height={innerBottom-innerTop} fill={ref('Air')}/>
      <path d={membrane+'L615 1028H137Z'} fill={ref('Water')}/>
      <path d="M154 445H608V1027H550V530Q550 483 501 483H154Z" fill="#8d512e" opacity=".105"/>
      {/* A fixed number of dots moves closer together under compression. */}
      {arr(35).map(i=>{
        const col = (i*11)%35 / 34;
        const x = 209+333*col + 6*Math.sin(i*3+t*.8);
        const frac = .14+.71*((i*17%35)/35)+.022*Math.sin(t*1.35+i);
        const margin = Math.pow(Math.abs(2*col-1),4)*.28;
        const localY = mix(y,sealY,margin);
        const py = mix(444,localY-15,frac);
        return <circle key={i} cx={x} cy={py} r={2.7+i%5*.96} fill="#fff2b3" opacity={.52+(i%5)*.09}/>;
      })}
      {/* Bubbles are clipped to each local column, never painted over rubber. */}
      {arr(27).map(i=>{
        const col = ((i*11)%27)/26;
        const margin = Math.pow(Math.abs(2*col-1),4)*.28;
        const x = 203+346*col + 4*Math.cos(i+t*1.32);
        const phase = (i*.473+t*.053+(s.pumpOn?s.pressure*2.74:0))%1;
        const localY = mix(y,sealY,margin);
        const py = mix(1004,localY+25,phase);
        return <circle key={i} cx={x} cy={py} r={2.5+(i%4)*1.21} fill="#e0ffff" fillOpacity=".31" stroke="#e2ffff"
          strokeWidth="1.7" opacity={Math.sin(phase*Math.PI)*.74}/>;
      })}
      <path d="M157 510Q158 451 224 437V1019H165Z" fill="#ffffed" opacity=".09"/>
      <path d={membrane} stroke="#283743" strokeWidth="27" fill="none"/>
      <path d={membrane} stroke="#dc4d3e" strokeWidth="18" fill="none"/>
      <path d={membrane} stroke="#ffddb2" strokeWidth="5.5" fill="none" transform="translate(0 -4)"/>
      {emphasis>0 && <path d={membrane} stroke="#fff1b0" strokeWidth="7" fill="none" strokeDasharray="27 57"
        strokeDashoffset={-140*t} opacity={.84*emphasis}/>}
      {waterCue>0&&<path d="M243 1001Q376 1010 502 1001" stroke="#abfaff" fill="none" strokeWidth="5"
        opacity={waterCue*(.73+.26*movement)}/>}
      {/* Only one set of dynamic push arrows is visible at a time. */}
      {pumpPush>0&&[-1,0,1].map(i=>
        <Chevron key={i} x={376+85*i} y={y+Math.min(s.waterDepth*.63,63)+movement*6} z={1.73} color="#d2fcff" angle={0}
          alpha={pumpPush*(i===0?1:ease(s.waterDepth,75,154))}/>)}
      {airPush>0&&[-1,0,1].map(i=><g key={i} transform={tr(376+106*i,y-55+movement*8)}>
        <path d="M0-46V5M-13-5L0 9L13-5" stroke="#975333" fill="none" opacity={airPush} strokeWidth="9"/>
        <path d="M0-46V5M-13-5L0 9L13-5" stroke={cream} fill="none" opacity={airPush} strokeWidth="5"/>
      </g>)}
    </g>
    <rect x="144" y={innerTop} width="464" height={innerBottom-innerTop} rx="97" stroke="#1e3548" strokeWidth="7" fill="none"/>
    <path d="M351 1012H402V1050H351Z" fill="#1f8cc4"/>
    <path d="M352 1018V1053M401 1018V1053" stroke="#172d42" strokeWidth="5"/>
    <path d="M360 1023V1045" stroke="#9febff" strokeWidth="5"/>
    {(s.pumpOn||s.flow>.16)&&<Chevron x={376} y={1034} z={1} color="#bcf5ff" angle={s.pumpOn?0:180}/>}
    {[144,608].map(x=><g key={x} transform={tr(x,sealY)}>
      <circle r="16" fill="#f5bd64" stroke="#364254" strokeWidth="4"/><circle r="6" fill="#8a4a3b"/>
    </g>)}
    <path d="M166 534Q158 476 219 453M165 568V636M585 788V882" fill="none" stroke="#fffde0" strokeWidth="7" opacity=".49"/>
  </>;
}

function Assembly({s,t}:Details) {
  const lift = ease(t,43.06,44.29);
  const sweep = mix(1068,382,lift);
  return <>
    <ellipse cx="393" cy="1193" rx="560" ry="30" fill="#091928" opacity=".61"/>
    <path d="M-2000 1204H2000" stroke="#2f5466" opacity={ease(t,28,28.55)} strokeWidth="9"/>
    {t<33&&<g opacity={ease(t,28,28.6)}>
      <rect x="-2000" y="1205" width="4000" height="92" fill={ref('Plank')} stroke="#1d2530" strokeWidth="4"/>
      <path d="M-1000 1214H1800" stroke="#d49261" strokeWidth="6" opacity=".62"/>
      <path d="M164 1225L121 1247L182 1242M540 1254L681 1239M-440 1254L-85 1229" stroke="#352a31" strokeWidth="5" fill="none"/>
    </g>}
    <path d="M230 978L209 1198H278L307 1004M477 978L507 1198H579L561 973" stroke="#0c2139" strokeWidth="8" fill={ref('Blue')}/>
    <path d="M233 1061L222 1184M504 1070L521 1184" stroke="#6ab4dd" fill="none" strokeWidth="5" opacity=".55"/>
    <Lines t={t} s={s}/>
    <Housing/>
    {lift>0 && <>
      <clipPath id="ivTankOpening"><rect x="80" y={sweep} width="590" height="700"/></clipPath>
      <g clipPath={ref('Opening')}><Section s={s} t={t}/></g>
      {lift<1 && <g clipPath={ref('Case')}>
        <path d={'M110 '+sweep+'H643'} stroke={cream} strokeWidth="8"/>
        <path d={'M110 '+(sweep-4)+'H643'} stroke={gold} strokeWidth="4"/>
      </g>}
    </>}
    <CrownValve t={t}/>
    <Gauge t={t} s={s}/>
  </>;
}


type Camera = [number, number, number]; // world target x/y, zoom
const cam = (t:number, a:number, b:number, from:Camera, to:Camera):Camera => {
  const u = ease(t,a,b);
  return [mix(from[0],to[0],u),mix(from[1],to[1],u),mix(from[2],to[2],u)];
};
function camera(t:number):Camera {
  if(t<28.64) return cam(t,28,28.64,[-800,1005,2.2], [36,1010,2.21]);
  if(t<30.6) return cam(t,28.64,30.32,[36,1010,2.21], [487,705,1.0]);
  if(t<33) return cam(t,30.6,32.36,[487,705,1.0], [557,365,2.44]);
  if(t<45) return cam(t,43,45,[487,712,.955],[489,712,1.0]);
  if(t<47.3) return cam(t,45,47.3,[561,368,1.79],[562,369,2.19]);
  if(t<49.8) return cam(t,47.3,49.8,[376,844,1.44],[376,829,1.61]);
  if(t<52) return cam(t,49.8,52,[376,747,1.32],[376,742,1.42]);
  if(t<55.8) return cam(t,52,55.8,[271,1046,1.69],[322,893,1.37]);
  if(t<58.1) return cam(t,55.8,58.1,[362,771,1.18],[392,701,1.05]);
  if(t<61.7) return cam(t,58.1,61.7,[449,721,1.04],[457,686,1.09]);
  if(t<64) return cam(t,61.7,64,[523,421,1.43],[562,366,2.43]);
  if(t<66.9) return cam(t,64,66.9,[495,721,.97],[486,709,1.019]);
  if(t<70.3) return cam(t,66.9,70.3,[377,612,1.49],[377,764,1.45]);
  if(t<74) return cam(t,70.3,74,[483,801,1.126],[487,700,.996]);
  if(t<76.8) return cam(t,74,76.8,[550,388,2.01],[562,365,2.51]);
  if(t<80) return cam(t,76.8,80,[162,1113,2.06],[136,1094,2.56]);
  if(t<82.5) return cam(t,80,82.5,[481,802,1.033],[497,874,1.085]);
  if(t<85) return cam(t,82.5,85,[797,873,1.79],[839,908,2.03]);
  return cam(t,85,86.66,[492,691,1.02],[322,349,5.15]);
}

function Callout({x,y,w,text,to,opacity=1,size=38,accent=gold}:{
  x:number;y:number;w:number;text:string;to?:[number,number];opacity?:number;size?:number;accent?:string;
}) {
  const path = to?'M'+x+' '+y+'V'+mix(y,to[1],.59)+'L'+to[0]+' '+to[1]:'';
  return <g opacity={opacity}>
    {to&&<g>
      <path d={path} stroke="#122638" strokeWidth="11" fill="none"/>
      <path d={path} stroke={accent} strokeWidth="5.3" fill="none"/>
      <circle cx={to[0]} cy={to[1]} r="11" fill={accent} stroke="#142333" strokeWidth="5"/>
    </g>}
    <rect x={x-w/2} y={y-32} width={w} height="76" rx="17" fill="#06131e" opacity=".37"/>
    <rect x={x-w/2} y={y-38} width={w} height="76" rx="17" fill="#102331" stroke={accent} strokeWidth="3.8"/>
    <text x={x} y={y+size*.33} fill="#fffbeb" fontSize={size} textAnchor="middle" fontWeight="900">{text}</text>
  </g>;
}

/** A side annotation, not an extra part in the vessel. Like the diaphragm,
 *  spring height derives from p; the top plate stays still. */
function Spring({s,t}:Details) {
  const alpha=windowAt(t,58.16,61.67,.26);
  const lower= -151 + 397*s.airHeight/(innerBottom-innerTop);
  const points=arr(15).map(i=>
    [i===0||i===14?0:i%2===0?53:-53,mix(-150,lower,i/14)].join(',')
  ).join(' ');
  const direction=ease(t,59.29,60.75);
  return <g transform="translate(811 715)" opacity={alpha}>
    <path d="M-119-130L-282-184H-390" stroke="#163248" strokeWidth="9" fill="none"/>
    <path d="M-119-130L-282-184H-390" stroke={gold} strokeWidth="4" fill="none"/>
    <circle cx="-390" cy="-184" r="10" fill={gold} stroke="#704936" strokeWidth="4"/>
    <rect x="-137" y="-244" width="274" height="488" rx="114" fill="#102432" stroke="#133449" strokeWidth="13"/>
    <rect x="-137" y="-244" width="274" height="488" rx="114" fill="none" stroke="#b2c8cb" strokeWidth="4"/>
    <path d="M-79 110H79M-79 123H79" stroke="#53738b" strokeWidth="4" strokeDasharray="10 8" opacity=".6"/>
    <polyline points={points} fill="none" stroke="#915b34" strokeWidth="14"/>
    <polyline points={points} fill="none" stroke="#ffd067" strokeWidth="8"/>
    <rect x="-80" y="-180" width="160" height="28" fill={ref('Rim')} rx="6"/>
    <rect x="-80" y={lower-2} width="160" height="28" fill="#77c4e3" rx="6"/>
    <g transform={tr(0,lower+60+7*Math.sin(t*6))}>
      <path d="M0 63V0M-17 17L0 0L17 17" stroke="#90e8ff" strokeWidth="11" fill="none"/>
      {[-1,1].map(i=><path key={i} transform={tr(i*60,0)} d="M0 1V65M-12 49L0 65L12 49" stroke={gold} strokeWidth="8" fill="none" opacity={direction}/>)}
    </g>
  </g>;
}

function Labels({t,s,lang,view}:Details & {lang:Language; view:Camera}) {
  const [x,y,z]=view;
  const point = (a:number,b:number):[number,number]=>[485+(a-x)*z,707+(b-y)*z];
  const id = lang==='ID';
  if(t>=43 && t<45) return <Callout x={238} y={289} w={334} text={id?'Tangki tekan':'Pressure tank'}
    to={point(185,436)} opacity={windowAt(t,43.05,45)}/>;
  if(t>=45 && t<47.3) return <Callout x={524} y={1117} w={431} text={id?'Pengukur tekanan':'Pressure gauge'}
    to={point(567,492)} opacity={windowAt(t,45.06,47.3)}/>;
  if(t>=47.3 && t<49.8) return <Callout x={471} y={556} w={426} text={id?'Membran karet':'Rubber membrane'}
    to={point(394,s.membraneY)} accent="#ff987b" opacity={windowAt(t,47.34,49.8)}/>;
  if(t>=49.8 && t<52) return <>
    <Callout x={485} y={point(376,mix(s.membraneY,innerBottom,.52))[1]} w={192} size={34} text={id?'Air':'Water'}
      accent="#b9f6ff" opacity={windowAt(t,49.89,52)}/>
    <Callout x={485} y={point(376,mix(s.membraneY,innerTop,.48))[1]} w={192} size={34} text={id?'Udara':'Air'}
      opacity={windowAt(t,50.69,52)}/>
  </>;
  if(t>=52 && t<64) return <g transform="translate(320 124)">
    <rect width="188" y="3" height="66" rx="14" fill="#061018" opacity=".35"/>
    <rect width="188" height="66" rx="14" fill={gold}/>
    <path d="M35 21L21 33L35 45ZM50 21L36 33L50 45Z" fill="#152635"/>
    <text textAnchor="middle" x={115} y={45} fontSize="33" fill={n} fontWeight="900">{id?'Tadi':'Earlier'}</text>
  </g>;
  if(t>=85 && t<88.5) return <Callout x={502} y={325} w={312} text={id?'Katup udara':'Air valve'}
    to={point(322,305)} opacity={windowAt(t,86.59,88.43,.27)}/>;
  return null;
}

function ValveTest({s,t}:Details) {
  const push=windowAt(t,33.35,36,.45)*.038 + windowAt(t,38.5,42.93,.76)*.05;
  const faucetZoom=1.34+.045*ease(t,38.55,42.95);
  return <>
    <g clipPath={ref('Split')}>
      <path d="M-93 773V618Q-93 494 46 485L1128 444V776Z" fill={ref('Blue')} stroke="#143551" strokeWidth="9"/>
      <path d="M-40 708Q457 685 1141 606" fill="none" stroke="#173c68" strokeWidth="11"/>
      <path d="M-40 700Q457 677 1141 598" fill="none" stroke="#8edbeb" strokeWidth="7"/>
      <path d="M-36 570Q44 478 240 497" stroke="#b8eff8" strokeWidth="9" opacity=".38" fill="none"/>
      <Gauge s={s} t={t} cx={485} cy={458} scale={1.67+push} test/>
    </g>
    <path d="M0 737H1080" stroke="#071828" strokeWidth="13"/>
    <path d="M0 735H1080" stroke="#6998b1" strokeWidth="3.5"/>
    <g transform={tr(340,899,faucetZoom)}>
      <path d="M-410 240H602" stroke="#122738" strokeWidth="11"/>
      <path d="M-410 237H602" stroke="#82a9bd" strokeWidth="4"/>
      <Faucet s={s} t={t} test/>
    </g>
  </>;
}

/**
 * Reusable single-input diagram: <PressureTank pressure={0.7}/>.
 * Optional time selects a story cut and its binary tap / power state. There
 * are deliberately no independent level, needle, air, or flow properties.
 */
export function PressureTank({pressure, time=71.8, lang='ID', showLabels=false}:Partial<Props> & {pressure:number}) {
  const s = tankState(time,pressure);
  const view=camera(time);
  const [x,y,z] = view;
  const test = time>=33 && time<43;
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920"
    xmlns="http://www.w3.org/2000/svg" style={{display:'block',fontFamily:'"Nunito Sans", sans-serif'}}
    strokeLinecap="round" strokeLinejoin="round">
    <Paint/>
    <Ground t={time}/>
    {test ? <ValveTest t={time} s={s}/> : <>
      <g transform={tr(485,707,z)+' translate('+(-x)+' '+(-y)+')'}>
        <Assembly t={time} s={s}/>
      </g>
      {time>=58.1&&time<61.7&&<Spring s={s} t={time}/>}
    </>}
    <rect x="0" y="1200" width="1080" height="720" fill={ref('Fade')}/>
    {showLabels && <Labels t={time} s={s} lang={lang} view={view}/>}
  </svg>;
}

export function TankSequence({time, lang, showLabels=true}:Props) {
  return <PressureTank pressure={pressureAt(time)} time={time} lang={lang} showLabels={showLabels}/>;
}

