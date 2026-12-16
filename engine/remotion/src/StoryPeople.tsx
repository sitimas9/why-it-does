import * as React from 'react';

// Local rig coordinates: origin between the eyes, character faces screen right.
// Mirror the full rig for Rani. All animation is sampled deterministically.
type Point = [number,number];
type Mood = 'quiet'|'wary'|'hope'|'spark'|'startled';
export const clamp=(n:number)=>Math.min(1,Math.max(0,n));
export const ease=(x:number,a:number,b:number)=>{
  const p=clamp((x-a)/(b-a));
  return p*p*(3-2*p);
};
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const ink='#281f30';
const skin='#eaa071', light='#ffbf86', shade='#c16a50';

export const PersonPaint=()=> <defs>
  <linearGradient id="storySkin" x1="0" x2=".65" y1=".18" y2="1">
    <stop stopColor="#ffd397"/><stop offset=".62" stopColor="#f6aa78"/><stop offset="1" stopColor="#df835d"/>
  </linearGradient>
  <linearGradient id="storyHair" x1=".15" x2=".7" y2=".85">
    <stop stopColor="#593447"/><stop offset=".45" stopColor="#302337"/><stop offset="1" stopColor="#201c2f"/>
  </linearGradient>
  <linearGradient id="storyBaju" x1="0" x2=".85" y2=".92">
    <stop stopColor="#258686"/><stop offset=".48" stopColor="#1b7476"/><stop offset="1" stopColor="#0e484f"/>
  </linearGradient>
  <linearGradient id="storyKaos" x1="0" x2=".78" y1="0" y2=".94">
    <stop stopColor="#e96648"/><stop offset=".46" stopColor="#c84936"/><stop offset="1" stopColor="#91322d"/>
  </linearGradient>
</defs>;

function Eye({x,far,dx,dy,blink,mood,girl}:{x:number;far:boolean;dx:number;dy:number;blink:number;mood:Mood;girl:boolean}){
  const sparkle=mood==='spark'||mood==='startled';
  const brow=mood==='wary'?(far?-10:11):mood==='hope'?(far?-3:12):sparkle?-4:4;
  const k=(mood==='wary'?.85:sparkle?1.13:.97)*(1-blink);
  return <g transform={`translate(${x} ${far?-2:0}) scale(${far?.77:1} 1)`}>
    <g transform={`translate(0 ${sparkle?-8:mood==='wary'&&far?5:0}) rotate(${far?-brow:brow} 0 -34)`}>
      <path d={girl?'M-31 -32 Q-9 -55 21 -43 Q32 -38 26 -33 C11 -33 -4 -42 -31 -30Z':'M-33 -35 Q-12 -53 27 -42 L24 -31 Q1 -36 -33 -29Z'} fill={ink}/>
    </g>
    {k>.09 && <g transform={`scale(1 ${k})`}>
      <path d="M-31 0Q-9 -32 19 -16 Q28 -11 31 1 Q6 31 -25 9Z" fill="#fff6e6"/>
      <g transform={`translate(${2+11*dx} ${dy*5-1})`}>
        <ellipse rx="13.4" ry="15.5" fill="#482831"/>
        <ellipse cy="5" rx="10" ry="9.5" fill="#9f4930"/>
        <ellipse cy="-2" rx="9.3" ry="11" fill="#241c27"/>
        <circle cx="4.8" cy="-6" r="4.2" fill="#fff8df"/>
        <circle cx="-3" cy="10" r="2.2" fill="#efbc7e"/>
      </g>
      <path d="M-24 7 Q-13 18 2 16" stroke="#a25446" strokeWidth="2.2" fill="none"/>
      <path d="M-31 1 Q-9 -30 17 -16 Q26 -11 30 0 Q14 -20 -2 -15 Q-16 -14 -28 6Z" fill={ink} stroke={ink} strokeWidth={girl?3:2}/>
      {girl&&<path d="M-19 -9 Q-29 -5 -40 -14 Q-36 -3 -28 1 Q-35 2 -38 0 Q-35 7 -23 5Z" fill={ink}/>}
    </g>}
    {k<=.09&&<path d="M-28 -2Q-6 16 29 -2" stroke={ink} strokeWidth="6" fill="none"/>}
  </g>
}

function Head({girl,time,mood,dx,dy,tilt=0}:{girl:boolean;time:number;mood:Mood;dx:number;dy:number;tilt?:number}){
  const blinkTime=girl?[7.7,10.24,14.37,17,22.63,25.15,89.23,92.62]:[8.45,10.96,15.78,19.94,23.29,25.45,90.05,92.88];
  const blink=blinkTime.reduce((v,t)=>Math.max(v,clamp(1-Math.abs(time-t)*12)),0);
  const smile=mood==='spark'||mood==='hope';
  return <g transform={`rotate(${tilt} 0 115)`} strokeLinecap="round" strokeLinejoin="round">
    {girl?<g>
      <path d="M-80 6 Q-125 -3 -163 53 C-204 127 -109 173 -71 118 Q11 87 -36 28Z" fill="url(#storyHair)" stroke={ink} strokeWidth="5"/>
      <path d="M-114 37 Q-172 83 -120 133 M-65 79 Q-86 113 -111 105 Q-155 86 -111 53" stroke="#754051" strokeWidth="5" fill="none"/>
      <path d="M-130 36L-91 93" stroke="#ffca49" strokeWidth="13"/><circle cx="-114" cy="72" r="12" fill="#ffdf7f"/>
      <path d="M-75 73C-143 52 -156 -99 -75 -157C-9 -199 90 -158 115 -110Q160 -56 119 35L81 63Z" fill="url(#storyHair)" stroke={ink} strokeWidth="6"/>
    </g>:<path d="M-111 22 Q-159 -17 -133 -61 Q-164 -81 -159 -122 Q-116 -97 -106 -135 Q-60 -206 63 -172 Q104 -168 130 -196 Q133 -164 116 -151 Q167 -154 148 -106 C165 -63 124 -34 105 16L-54 80Z" fill="url(#storyHair)" stroke={ink} strokeWidth="6"/>}
    <path d={girl?'M-78 -70 Q-27 -153 94 -96 Q124 -70 112 3 C113 44 80 92 40 107 Q14 118 -13 103 Q-69 78 -86 23Z':'M-78 -76 Q-40 -130 87 -99 Q128 -75 111 -10 Q120 38 82 91 Q54 125 3 113 Q-53 93 -86 29Z'} stroke="#562d36" strokeWidth="5" fill="url(#storySkin)"/>
    <path d="M-72 -33 Q-37 -70 -15 -83 Q62 -88 100 -75L112 -39Q116 -110 68 -115L-57 -104L-88 -34L-77 45 Q-55 83 -18 95Q-55 56 -54 5Z" fill={shade} opacity=".48"/>
    <path d="M-56 15 C-77 -23 -105 -23 -108 12 Q-105 47 -72 51 Q-56 50 -56 35" fill={skin} stroke="#7a413f" strokeWidth="4.8"/>
    <path d="M-92 19 C-93 -6 -68 3 -72 23 Q-83 16 -79 32" fill="none" stroke={shade} strokeWidth="6"/>
    {girl&&<><circle cx="-83" cy="47" r="11.5" fill="#f4b537" stroke="#8d4537" strokeWidth="3"/><circle cx="-79" cy="43" r="4" fill="#fff1ae"/></>}
    {girl?<g>
      <path d="M-88 -22 Q-121 -147 -55 -178 Q44 -214 114 -134 C139 -118 149 -52 132 -19 Q126 28 144 33 Q107 42 111 -42 Q108 -81 99 -93 C31 -59 -49 -109 -56 -55 L-59 -5 L-68 10L-83 -12Z" fill="url(#storyHair)" stroke={ink} strokeWidth="5"/>
      <path d="M-82 -85 C-36 -133 89 -68 120 -112 M-39 -161Q13 -191 80 -142" stroke="#754351" strokeWidth="6" fill="none"/>
      <path d="M79 -97 Q109 -100 120 -112" stroke="#c77754" strokeWidth="5" fill="none"/>
    </g>:<g>
      <path d="M-121 -21 Q-133 -81 -96 -121 L-4 -152L137 -119 C161 -88 115 -47 59 -58 C84 -65 95 -72 97 -79 C42 -73 8 -119 -48 -75L-58 -14L-68 11L-81 -10Z" fill="url(#storyHair)"/>
      <path d="M-114 -119C-75 -183 50 -97 114 -159 Q95 -107 -8 -127Q-71 -139 -114 -119 M-54 -87Q-29 -112 19 -96 Q82 -76 114 -96" fill="#6b3e4c" opacity=".55"/>
      <path d="M-10 -135 Q71 -122 101 -145" fill="none" stroke="#c97750" strokeWidth="5"/>
      <path d="M-99 -89Q-96 -56 -65 -37" fill="none" stroke="#754351" strokeWidth="5"/>
    </g>}
    <ellipse cx="-21" cy="32" rx="32" ry="12" fill="#df6f58" opacity=".36"/>
    <ellipse cx="90" cy="29" rx="20" ry="9" fill="#df6f58" opacity=".36"/>
    <Eye x={-7} far={false} {...{girl,dx,dy,blink,mood}}/>
    <Eye x={80} far {...{girl,dx,dy,blink,mood}}/>
    <path d="M48 3 Q48 20 58 30 Q56 38 38 36" stroke="#ac5544" strokeWidth="3.8" fill="#ea956b"/>
    <path d="M47 18L51 28L44 29" stroke="#ffd49b" strokeWidth="4" fill="none"/>
    {girl&&<path d="M-41 28h.1M-21 34h.1M-10 29h.1M-29 25h.1M-4 39h.1M79 27h.1M94 31h.1" stroke="#9c5243" strokeWidth="4.2"/>}
    <path d={smile?'M13 57 Q40 75 70 54':mood==='wary'?'M16 64Q32 54 62 62':mood==='startled'?'M30 66Q44 48 58 64':'M18 59Q42 64 63 59'} stroke="#743537" strokeWidth="4.8" fill="none"/>
    <path d={smile?'M34 72Q42 75 50 72':'M31 71L47 72'} stroke="#c76c54" strokeWidth="3" fill="none"/>
    {!girl&&<path d="M-44 53l2 7M-32 64l2 8M-21 68v7M-14 83v6M-1 87l1 6M14 92l1 7M25 95v6M45 93v6M54 87v6M70 80v6M84 69v5" opacity=".45" stroke="#693839" strokeWidth="2.6" fill="none"/>}
  </g>
}


export function Grip({open=false}:{open?:boolean}){
  return <g fill="url(#storySkin)" stroke="#8d4439" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
    {open?<><path d="M-24 -26Q-12 -35 12 -26L25 -44Q39 -61 50 -47Q56 -37 43 -21L71 -29Q91 -32 88 -16Q105 -15 94 2Q103 14 84 20Q84 34 66 35 Q14 54 -22 31Z"/>
      <path d="M43 -21Q33 -10 21 -9M89 -16L56 -7M94 2L60 10M84 20L56 24" fill="none" stroke="#b65c44"/>
    </>:<>
      <path d="M-35 -19C-18 -31 -8 -47 17 -44Q54 -44 51 -13L46 23Q47 39 19 40 Q-9 48 -33 26Z"/>
      <path d="M-2 -22Q18 -49 37 -39 Q66 -30 55 -14Q65 -1 54 9 Q59 22 43 25Q45 41 23 39 L-4 34 Q-14 27 -8 17Q-26 7 -11 -7Q-14 -16 -2 -22Z" fill={light}/>
      <path d="M-10 -7Q6 -17 29 -10M-8 16Q7 8 24 13M0 33L18 31" stroke="#bd674d" strokeWidth="4" fill="none"/>
      <path d="M-28 1 Q-20 -38 3 -44 L30 -47 Q49 -47 39 -32L14 -20 Q7 -3 -5 -2" stroke="#8d4439" fill={skin}/>
    </>}
  </g>;
}

// Fixed-length two-bone reach. Points outside the arc are clamped,
// never stretched to the target. Tilt/lean belongs on the torso.
const ARM_1=172, ARM_2=164;
export function reach(x:number,y:number,side:1|-1){
  const sx=side*103,sy=188;
  const d=Math.max(8,Math.min(Math.hypot(x-sx,y-sy),ARM_1+ARM_2-.001));
  const theta=Math.atan2(y-sy,x-sx);
  const phi=theta+side*Math.acos(Math.min(1,(d*d+ARM_1**2-ARM_2**2)/(2*d*ARM_1)));
  return {sx,sy,ex:sx+ARM_1*Math.cos(phi),ey:sy+ARM_1*Math.sin(phi),
    hx:sx+d*Math.cos(theta),hy:sy+d*Math.sin(theta),phi:phi*180/Math.PI-90};
}
function Sleeve({hand,side,girl,open=false,turn=0}:{hand:Point;side:1|-1;girl:boolean;open?:boolean;turn?:number}){
  const {sx,sy,ex,ey,hx,hy,phi}=reach(hand[0],hand[1],side);
  const path=`M${sx} ${sy}L${ex} ${ey}L${hx} ${hy}`;
  const width=girl?54:62;
  return <g strokeLinecap="round" strokeLinejoin="round">
    <g fill="none">
      <path d={path} stroke="#733d37" strokeWidth={width+8}/>
      <path d={path} stroke="#cb7553" strokeWidth={width}/>
      <path d={path} stroke={girl?'#f4ad7b':'#eea272'} strokeWidth={width-11} transform="translate(2 -5)"/>
      <path d={`M${ex} ${ey+4}l${(hx-ex)*.26} ${(hy-ey)*.26}`} stroke="#d17b57" strokeWidth="4"/>
    </g>
    <g transform={`translate(${sx} ${sy}) rotate(${phi})`}>
      <path d="M-45 94L-45 -2 Q-40 -46 5 -44 Q47 -42 48 13 L48 97 Q-3 110 -45 94Z" stroke={girl?'#792b31':'#123d46'} strokeWidth="5" fill={girl?'url(#storyKaos)':'url(#storyBaju)'}/>
      <path d="M-43 69 Q-19 93 47 79L46 98 Q-4 113 -42 96Z" fill={girl?'#922c2d':'#10454d'}/>
      <path d="M-39 82Q1 99 42 87" stroke={girl?'#f57350':'#4f9d90'} strokeWidth="3" fill="none"/>
      {!girl&&<g transform="rotate(-9 1 29)">
        <rect x="-25" y="3" width="49" height="55" rx="4" fill="#32505c" stroke="#173d48" strokeWidth="3"/>
        <rect x="-20" y="8" width="39" height="45" rx="3" fill="none" stroke="#cbaa79" strokeDasharray="6 6" strokeWidth="2"/>
      </g>}
    </g>
    <g transform={`translate(${hx} ${hy}) scale(${side} 1) rotate(${turn})`}><Grip open={open}/></g>
  </g>
}

type RigProps={x:number;y:number;scale?:number;girl?:boolean;time:number;tilt?:number;lean?:number;mood?:Mood;dx?:number;dy?:number;walk?:number;right?:Point;left?:Point;open?:boolean;turn?:number;hideArms?:boolean};
export function Person({x,y,scale=1,girl=false,time,tilt=0,lean=0,mood='quiet',dx=.36,dy=0,walk=0,right,left,open=false,turn=0,hideArms=false}:RigProps){
  const stride=Math.sin(walk);
  const bob=walk?7*Math.cos(walk*2):3*Math.sin(time*3+(girl?1:0));
  const body=girl?'url(#storyKaos)':'url(#storyBaju)';
  const line=girl?'#7d2f32':'#123847';
  const armR=right??[162-43*stride,506-18*Math.abs(stride)];
  const armL=left??[-145+40*stride,509-18*Math.abs(stride)];
  return <g transform={`translate(${x} ${y}) scale(${girl?-scale:scale} ${scale})`} strokeLinecap="round" strokeLinejoin="round">
    {[1,-1].map((sg,i)=>{
      const v=stride*sg;
      const toe=sg*70+56*v;
      const lift=walk?24*Math.max(0,sg*Math.cos(walk)):0;
      return <g key={i}>
        <path d={`M${sg*59} 498 L${sg*64+24*v} ${702-lift*.3} L${toe} ${899-lift}`} stroke="#1a2433" strokeWidth="114" fill="none"/>
        <path d={`M${sg*59} 498 L${sg*64+24*v} ${702-lift*.3} L${toe} ${899-lift}`} stroke={i?'#273044':'#303952'} strokeWidth="104" fill="none"/>
        <path d={`M${sg*59-35} 552 l${sg*5+24*v} 140l43 13l-47 10l${sg*6+32*v} ${164-lift}`} stroke="#485065" strokeWidth="6" fill="none"/>
        <g transform={`translate(${toe} ${900-lift})`}>
          <path d="M-44 -4L42 -6L70 16Q110 25 93 55H-48Q-55 35 -44 -4Z" stroke="#1e2030" fill="#6b3830" strokeWidth="6"/>
          <path d="M-46 43H95 M26 -5L15 14 M40 5L25 23" stroke="#e5ac68" strokeWidth="8" fill="none"/>
        </g>
      </g>;
    })}
    <g transform={`translate(0 ${bob}) rotate(${lean} 0 455)`}>
      {!hideArms&&<Sleeve hand={armL} girl={girl} side={-1} turn={62}/>}
      <path d="M-125 396 H128 L132 493Q65 551 -128 498Z" fill="#2f3449" stroke="#191c2e" strokeWidth="5"/>
      <path d="M-126 430L127 435L124 471L-125 463Z" fill="#623b36" stroke="#261d26" strokeWidth="4"/>
      <rect x="-19" y="434" width="55" height="32" rx="4" fill="none" stroke="#da9662" strokeWidth="7"/>
      <path d="M-121 142Q-70 118 5 121Q99 121 125 148L134 211L118 339L134 427Q36 454 -130 423L-119 352L-136 219Z" fill={body} stroke={line} strokeWidth="6"/>
      <path d="M-128 197Q-113 270 -76 303L-101 294L-91 339L-54 378L-104 365L-95 394L-61 431L-128 421L-118 347Z" fill={line} opacity=".5"/>
      <path d="M92 367L117 338L117 373L65 408Z" fill={line} opacity=".46"/>
      <path d="M-47 65L49 64L57 138Q13 214 -59 136Z" stroke="#693b38" fill={skin} strokeWidth="5"/>
      <path d="M-46 73L49 64L52 125Q20 150 -45 111Z" fill="#b25a48"/>
      {girl?<g>
        <path d="M-58 129Q-8 195 60 128" fill="none" stroke="#852c2d" strokeWidth="19"/>
        <path d="M-60 136 Q-5 201 60 135" fill="none" stroke="#f8805b" strokeWidth="6"/>
        <path d="M-82 133Q-71 190 -21 272T119 438" stroke="#552e31" strokeWidth="45" fill="none"/>
        <path d="M-82 133Q-71 190 -21 272T119 438" stroke="#ae653c" strokeWidth="34" fill="none"/>
        <path d="M-91 138Q-80 196 -32 275T110 444" stroke="#e49353" strokeWidth="5" fill="none"/>
        <rect x="-30" y="251" width="51" height="34" rx="5" fill="none" stroke="#fbc755" strokeWidth="7" transform="rotate(-35 -22 284)"/>
        <g transform="rotate(15 90 483)">
          <rect x="16" y="416" width="175" height="149" rx="30" fill="#7d4034" stroke="#432431" strokeWidth="7"/>
          <path d="M18 433Q22 409 45 409H165Q184 412 187 437V474L107 498L16 473Z" stroke="#51282b" fill="#b9653e" strokeWidth="6"/>
          <rect x="89" y="471" width="34" height="47" rx="7" fill="#edab4a" stroke="#6c4130" strokeWidth="4"/>
        </g>
      </g>:<g>
        <path d="M-47 118L-88 134L-109 212L-56 194L6 251ZM54 117L103 138L108 211L71 192L6 251Z" fill="#10515a" stroke="#143f46" strokeWidth="5"/>
        <path d="M-48 136L6 242L55 136L6 159Z" fill="#dbb38c"/>
        <path d="M6 246V431" stroke="#123b44" strokeWidth="5"/>
        {[277,335,394].map(o=><circle key={o} cx="19" cy={o} r="6.5" fill="#e5a555" stroke="#1c4354" strokeWidth="2"/>)}
        <path d="M-100 266L-69 213L-49 236L-36 223L-25 263Z" fill="#f59439" stroke="#6b432e" strokeWidth="4"/>
        <path d="M-90 256L-70 230L-53 261L-40 247" fill="none" stroke="#ffc65b" strokeWidth="4"/>
        <path d="M-108 262L-24 263L-24 329L-66 353L-103 332Z" fill="#1c676c" stroke="#12474f" strokeWidth="4"/>
        <path d="M-100 271H-31" stroke="#58948e" strokeWidth="3" strokeDasharray="5 6"/>
      </g>}
      {!hideArms&&<Sleeve hand={armR} girl={girl} side={1} open={open} turn={right?turn:78}/>}
      <Head {...{girl,time,mood,dx,dy,tilt}}/>
    </g>
  </g>;
}

