import * as React from 'react';
import {ease} from './StoryPeople';

export const WorkshopPaint=()=> <defs>
  <linearGradient id="storySky" x1="0" x2="0" y1="0" y2="1">
    <stop stopColor="#79b7c8"/><stop offset=".7" stopColor="#f3dfb4"/><stop offset="1" stopColor="#ffd598"/>
  </linearGradient>
  <linearGradient id="storyTint" x1="0" x2="0" y1="0" y2="1">
    <stop stopColor="#112530" stopOpacity=".6"/><stop offset=".3" stopColor="#163243" stopOpacity=".04"/>
    <stop offset=".64" stopColor="#142633" stopOpacity=".03"/><stop offset="1" stopColor="#101a29" stopOpacity=".68"/>
  </linearGradient>
  <linearGradient id="storyDirt" x1=".5" x2=".4" y1="0" y2="1">
    <stop stopColor="#d69d6b"/><stop offset="1" stopColor="#f9d6a2"/>
  </linearGradient>
  <linearGradient id="storyWood" x1=".5" x2=".7" y1="0" y2="1">
    <stop stopColor="#bb6940"/><stop offset=".55" stopColor="#8d4735"/><stop offset="1" stopColor="#673433"/>
  </linearGradient>
  <linearGradient id="storyBoard" x1=".5" x2=".52" y1=".15" y2=".97">
    <stop stopColor="#464046"/><stop offset=".6" stopColor="#71453d"/><stop offset="1" stopColor="#382833"/>
  </linearGradient>
  <linearGradient id="storyIron">
    <stop stopColor="#192d3d"/><stop offset=".15" stopColor="#6a8695"/><stop offset=".26" stopColor="#f8d99a"/>
    <stop offset=".38" stopColor="#d8d7b7"/><stop offset=".42" stopColor="#8aa6b3"/>
    <stop offset=".72" stopColor="#3b586b"/><stop offset=".91" stopColor="#648897"/><stop offset="1" stopColor="#27394d"/>
  </linearGradient>
  <linearGradient id="storyBrass">
    <stop stopColor="#a65729"/><stop offset=".27" stopColor="#ffda88"/><stop offset=".5" stopColor="#ecad50"/><stop offset=".87" stopColor="#975033"/><stop offset="1" stopColor="#cb7c3e"/>
  </linearGradient>
  <radialGradient id="storyLamp">
    <stop stopColor="#ffeda8" stopOpacity=".94"/><stop offset=".44" stopColor="#ffc34e" stopOpacity=".38"/><stop offset="1" stopColor="#ffbd58" stopOpacity="0"/>
  </radialGradient>
  <linearGradient id="storyBeam" x1=".8" y1="0" x2=".2" y2="1">
    <stop stopColor="#ffe2a1" stopOpacity=".55"/><stop offset="1" stopColor="#ffe2a1" stopOpacity="0"/>
  </linearGradient>
  <linearGradient id="storyGlass">
    <stop stopColor="#bbf7ff" stopOpacity=".48"/><stop offset=".12" stopColor="#88dff3" stopOpacity=".19"/>
    <stop offset=".44" stopColor="#cedfd1" stopOpacity=".08"/><stop offset=".86" stopColor="#9ae3f9" stopOpacity=".22"/>
    <stop offset="1" stopColor="#c3f8ff" stopOpacity=".48"/>
  </linearGradient>
  <linearGradient id="storyBlue" x1=".2" y1=".04" x2=".8" y2=".95">
    <stop stopColor="#6ddcf1"/><stop offset=".6" stopColor="#2fa8d6"/><stop offset="1" stopColor="#16779f"/>
  </linearGradient>
</defs>;

export const Dust=({time,opacity=.4}:{time:number;opacity?:number})=><g fill="#ffe5a4" opacity={opacity}>
  {Array.from({length:27},(_,i)=><circle key={i} cx={(i*367+84)%1117-20+26*Math.sin(i+time*.48)} cy={((i*593+2056)-time*8)%1973} r={i%3+1.7} opacity={.5+.46*Math.sin(i*1.6+time*2)}/>)}
</g>;

function Sack({x,y,flip=false}:{x:number;y:number;flip?:boolean}){
  return <g transform={`translate(${x} ${y}) scale(${flip?-1:1} 1)`}>
    <path d="M-89 17Q-96 -28 -56 -35L42 -36Q85 -37 83 4L107 14L101 37L75 28Q58 41 -54 35Q-77 33 -89 17Z" fill="#bb8355" stroke="#75503a" strokeWidth="5"/>
    <path d="M-84 7Q-84 -28 -55 -30H35Q69 -32 78 -3Q20 23 -44 21Q-76 21 -84 7Z" fill="#e6ad6b"/>
    <path d="M-54 -14L-27 -18M-68 -3L-46 -3M-11 17L2 13M58 10L77 4M56 20L75 10" stroke="#b77746" strokeWidth="5" fill="none"/>
    <path d="M81 4L77 21" stroke="#6b503a" strokeWidth="7"/>
  </g>
}

function Masonry({x,y,n=4}:{x:number;y:number;n?:number}){
  return <g transform={`translate(${x} ${y})`}>{Array.from({length:n},(_,i)=>
    <g key={i} transform={`translate(${(i%2)*-32} ${i*50})`}>
      <rect width="102" height="48" rx="3" fill={i%2?'#a64e39':'#b86045'} stroke="#542f35" strokeWidth="5"/>
      <path d="M5 5H95L88 14L15 12Z" fill="#df8051"/><path d="M4 34L24 31L45 37H100V45H3Z" fill="#703738"/>
    </g>
  )}</g>
}

export const CycleMark=({x,y,size,turn=0}:{x:number;y:number;size:number;turn?:number})=>
 <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`} stroke="#ffd977" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none">
  <circle cx="-67" cy="10" r="45"/><circle cx="67" cy="10" r="45"/>
  <path d="M-67 10L-26 -40H48L-9 10H-67M-9 10L-30 -60M-50 -63L-14 -62 M67 10 L42 -66L66 -72"/>
 </g>;
export const CycleSign=({time,x=260,y=70,s=1}:{time:number;x?:number;y?:number;s?:number})=>
 <g transform={`translate(${x} ${y}) scale(${s}) rotate(${7+1.9*Math.sin(time*2)})`}>
    <path d="M-102 -268V77M100 -268V77" stroke="#39242b" strokeWidth="13"/>
    <rect x="-160" y="59" width="320" height="228" rx="26" fill="#a85c36" stroke="#3a2730" strokeWidth="8"/>
    <rect x="-150" y="67" width="300" height="209" rx="20" fill="#204945" stroke="#e2a855" strokeWidth="4"/>
    <circle cx="-120" cy="90" r="8" fill="#53322c"/><circle cx="118" cy="90" r="8" fill="#53322c"/>
    <CycleMark x={0} y={180} size={1.04}/>
    <path d="M-141 231L-138 177M-129 213L-129 201M-83 262H2" stroke="#578072" strokeWidth="6"/>
 </g>;

export function Alley({time}:{time:number}){
  const breeze=9*Math.sin(time*3);
  const pe=1+ease(time,6,9.5)*.055;
  return <>
    <rect x="-550" y="-550" width="2300" height="3200" fill="url(#storySky)"/>
    <g transform={`translate(540 990) scale(${pe}) translate(-540 -990)`}>
      <path d="M17 355Q48 316 94 320Q154 227 228 319L354 325L380 345Z M490 471Q563 418 589 436L605 419Q658 358 706 420L863 445Z" fill="#fff0c9" opacity=".85"/>
      <path d="M-20 1015V486L177 460L180 702L277 692L295 665L416 650L433 708L582 692L590 532L857 562L858 991Z" fill="#7c9498"/>
      <path d="M-10 936V544L105 543V766L311 741L312 949L409 946V703L558 704V980Z" fill="#9bacae"/>
      <path d="M-50 870H1300V2100H-100Z" fill="url(#storyDirt)"/>
      <path d="M945 1010H713L67 1672H-65V994H260L500 853H945Z" fill="#966957" opacity=".48"/>
      <g>
        <path d="M546 346L749 323L758 366L790 351L804 448L874 445L882 409L941 390L960 262L1214 247V975H538Z" fill="#527b92" stroke="#365361" strokeWidth="8"/>
        <path d="M563 366L752 344L735 510L805 516L841 480L921 482L960 280L1150 274V674H566Z" fill="#82a3af"/>
        <path d="M566 559L652 593L635 652L752 722M632 641L565 680M944 503L915 570L951 596L924 631M916 575L867 552" stroke="#375363" strokeWidth="7" fill="none"/>
        <path d="M723 351L750 366L740 395L764 391L755 423L795 445L793 467L872 460L903 418L935 424L960 271" stroke="#ba6947" strokeWidth="23" fill="none" strokeDasharray="38 8"/>
        <path d={`M743 331Q864 ${413+breeze} 920 ${355+breeze}L991 ${390+breeze}Q871 ${470+breeze} 741 353Z`} fill="#ffe19a" stroke="#ad7045" strokeWidth="3"/>
        <path d={`M749 338Q875 ${424+breeze} 949 ${380+breeze}`} fill="none" stroke="#fff2c7" strokeWidth="10"/>
        {[604,742,881].map(x=><g key={x}>
          <rect x={x} y="509" width="105" height="151" fill="#294455" stroke="#b9b499" strokeWidth="8"/>
          <path d={`M${x+4} 518L${x+71} 514L${x+15} 567V629H${x+4}Z`} fill="#526f80"/>
          <path d={`M${x+47} 514V660M${x} 558H${x+105}`} stroke="#918579" strokeWidth="6"/>
        </g>)}
        <path d="M529 678L1168 656L1168 702L548 707Z" fill="#396478"/>
        <path d="M629 725H1021V973H629Z" fill="#503a3a"/>
        <path d="M600 739H1053 M630 734L630 966 M1024 727V966 M633 886H1048" stroke="#88503f" strokeWidth="19"/>
        <path d="M555 757L625 688L1050 678L1103 739Z" fill="#a45438" stroke="#693c37" strokeWidth="6"/>
        {[622,686,750,814,878,942,1006].map(x=><path key={x} d={`M${x} 701l-37 41`} stroke="#d77c48" strokeWidth="9"/>)}
        {[689,752,815].map(x=><g key={x}>
          <rect x={x} y="806" width="53" height="69" rx="9" fill="#376998" stroke="#273e51" strokeWidth="4"/><rect x={x+25} y="797" width="20" height="12" rx="3" fill="#f18b34"/>
          <path d={`M${x+9} 822l32 39M${x+9} 861l32 -39`} stroke="#6f9cbd" strokeWidth="5"/>
        </g>)}
      </g>
      <path d="M-25 431L279 399L250 536L348 574L356 609L415 614L419 909L-39 996Z" fill="#4a6772"/>
      <path d="M115 502H219V694H115Z M273 672H363V865H273Z" fill="#324651" stroke="#719396" strokeWidth="8"/>
      <path d="M133 590H211M162 505V694M320 678V862M273 731H362" fill="none" stroke="#9d8c6e" strokeWidth="7"/>
      <path d="M46 740Q127 654 207 709C217 679 356 674 350 736L332 766L204 763L216 911H178L185 767H71Z" fill="#455953"/>
      <path d="M43 725Q73 646 146 685Q144 628 227 660Q294 644 306 706L216 687L203 721Q165 690 112 720Z" fill="#718863"/>
      <path d="M-96 146Q400 533 1294 233M-96 242Q394 463 1260 273M26 162Q335 383 459 311L479 343L459 371" fill="none" stroke="#3e4044" strokeWidth="7"/>
      <path d="M39 840L439 884" stroke="#623d35" strokeWidth="34"/>
      <path d="M39 840L434 884" stroke="#e6d8b7" strokeWidth="22"/>
      <path d="M39 840L434 884" stroke="#b95342" strokeWidth="22" strokeDasharray="65 68"/>
      <path d="M119 855V991M392 873V960" stroke="#533438" strokeWidth="16"/>
      <g transform="translate(105 983)">
        <path d="M-66 99L-22 -21L110 -127L183 -96L203 -37L298 -14L331 81L397 103Z" fill="#8c6657"/>
        <path d="M-65 59L96 -119L182 -94L145 -55L246 31L90 25L67 49Z" fill="#b88c6c"/>
        <path d="M34 -34L87 -12L46 55L-5 45Z M237 -49L309 -13L280 17L214 -18Z" fill="#a8553b"/>
      </g>
      <Sack x={801} y={1081}/><Sack x={968} y={1084} flip/><Sack x={882} y={1016}/><Sack x={1000} y={961}/>
      <path d="M696 1090L590 1140L676 1199L553 1262L576 1286 M676 1199L746 1190L809 1256M330 1397L238 1426L257 1471L93 1527M236 1425L165 1398" stroke="#9f664d" fill="none" strokeWidth="7"/>
      {Array.from({length:21},(_,i)=><path key={i} transform={`translate(${(i*311)%1097} ${1035+(i*157)%560}) scale(${(i%5+1)*.35})`} d="M-10 9L-6 -4L11 -8L33 1L36 10Z" fill={i%3?'#b38162':'#94523d'}/>)}
    </g>
  </>
}

export function Entrance({time,compact=false}:{time:number;compact?:boolean}){
  return <g>
    <path d="M-270 -330H1360L1270 106L835 137L730 201L212 221L60 298V1832H-270Z" fill="#352c36"/>
    <path d="M-110 232L731 95L819 105L736 185L209 207L59 275V327L-110 336Z" fill="#78423c"/>
    <path d="M-174 354L103 286L103 671L62 713L59 1050L125 1071L126 1701L-166 1701Z" fill="#984f39"/>
    <Masonry x={45} y={337} n={6}/><Masonry x={17} y={622} n={4}/><Masonry x={55} y={1068} n={8}/>
    <path d="M1059 -250H1260V1846L1040 1604L1024 912L1048 885L1029 429Z" fill="#633630"/>
    <path d="M1033 338V1489" stroke="#c27544" strokeWidth="14"/>
    <CycleSign time={time} x={compact?551:254} y={compact?35:139} s={compact?.70:.85}/>
  </g>
}


export function Boards({x=0,y=0}:{x?:number;y?:number}){
  return <g transform={`translate(${x} ${y})`}>
    <rect x="-600" y="-450" width="2400" height="2750" fill="url(#storyBoard)"/>
    {Array.from({length:12},(_,i)=><g key={i} transform={`translate(${(i-2)*169} -220)`}>
      <path d="M0 0V2516M9 74V689L13 857L8 1808V2430" stroke="#342431" strokeWidth="7" fill="none"/>
      <path d={`M18 ${90+i*73}v753M25 ${1107+i*58}v470M108 ${i*92}v265l-18 136v148M154 911l-8 66v201`} stroke="#a26950" opacity=".59" strokeWidth="4" fill="none"/>
      <circle cx="30" cy={857+i%3*53} r="7" fill="#3e2830"/><circle cx="32" cy={855+i%3*53} r="3" fill="#ae7554"/>
    </g>)}
    <path d="M-100 438H1480V525H-100Z" fill="#4d2b31" stroke="#321e29" strokeWidth="6"/>
    <path d="M-100 450H1450 M120 506H810M988 506H1420" stroke="#a45d43" strokeWidth="5"/>
    <path d="M522 220L426 249L430 277L468 282L504 266L534 282L592 270L578 231Z" fill="#9c604a" opacity=".45"/>
  </g>;
}

export function Bench({y=1250}:{y?:number}){
  return <g transform={`translate(0 ${y})`}>
    <path d="M-560 0H1540V1340H-560Z" fill="url(#storyWood)" stroke="#47242e" strokeWidth="10"/>
    <path d="M-560 6H1540" stroke="#f4ac65" strokeWidth="10"/>
    {[53,138,259,407,591,819,1087].map((v,i)=><g key={v} transform={`translate(0 ${v})`}>
      <path d="M-560 0H1550" stroke="#51272d" strokeWidth={5+i}/>
      <path d="M-350 8H1640 M55 -25H137 M483 -20H722 M-16 -37H30M119 -37L187 -40 M785 -30H806M840 -30H990" stroke="#e29258" opacity=".68" strokeWidth="4"/>
      <path d={`M${i*17} -13h69l74 -9h78 M${335+i*70} -29h102 M861 -9l33 -8h130`} fill="none" stroke="#602c2c" strokeWidth="4"/>
      <ellipse cx={47+i*38} cy="-19" rx="7" ry="5" fill="#401f2d"/>
      <ellipse cx={946-i*32} cy="-30" rx="6" ry="4" fill="#4b2631"/>
    </g>)}
  </g>;
}

export function Spanner({x,y,turn=14,size=1}:{x:number;y:number;turn?:number;size?:number}){
  const outline="M-151 -18Q-180 -60 -217 -31L-181 -17L-181 16L-219 31Q-165 55 -151 18H122Q160 67 206 30L160 17L155 -19L201 -39Q157 -64 121 -18Z";
  return <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
    <path d={outline} fill="#40212c" opacity=".76" transform="translate(3 13)"/>
    <path d={outline} fill="#a5b4b4" stroke="#263448" strokeWidth="7"/>
    <path d="M-156 -12H118L140 -29M-211 -30L-192 -29M173 26L192 28" stroke="#ffe3ae" strokeWidth="6" fill="none"/>
    <path d="M-126 1H106" stroke="#566677" strokeWidth="13"/>
  </g>;
}

export function BicycleWheel({x,y,r=240}:{x:number;y:number;r?:number}){
  return <g transform={`translate(${x} ${y}) scale(${r/240})`}>
    <circle r="219" stroke="#20202c" strokeWidth="46" fill="none"/>
    <circle r="208" stroke="#727785" strokeWidth="6" strokeDasharray="33 11" fill="none"/>
    <circle r="190" stroke="#b1a58a" strokeWidth="13" fill="none"/>
    {Array.from({length:9},(_,i)=><path key={i} d="M0 -190L-7 190" stroke="#989581" strokeWidth="5" transform={`rotate(${20*i})`}/>)}
    <circle r="31" fill="#6e7e85" stroke="#26323b" strokeWidth="6"/><circle r="16" fill="#da9751" stroke="#423237" strokeWidth="5"/>
  </g>;
}

export function Light({x,y,s=1,time,power=0}:{x:number;y:number;s?:number;time:number;power?:number}){
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${1.3*Math.sin(time*2.8)})`}>
    <path d="M-5 -1100 C-28 -520 5 -256 0 -152" fill="none" stroke="#211a2a" strokeWidth="24"/>
    <path d="M-39 -169L34 -169L45 -69H-46Z" fill="#283447" stroke="#111e2a" strokeWidth="8"/>
    {[-151,-127,-103].map(v=><path key={v} d={`M-42 ${v}H42`} stroke="#cb8043" strokeWidth="12"/>)}
    <path d="M-38 -71C-38 -25 -86 -14 -86 36C-86 144 85 146 85 36C85 -6 38 -31 38 -71Z" fill="#35485d" stroke="#d7d1ae" strokeWidth="7"/>
    <path d="M-38 -71C-38 -25 -86 -14 -86 36C-86 144 85 146 85 36C85 -6 38 -31 38 -71Z" fill="#fff8c4" opacity={power}/>
    <path d="M-7 -65L-25 44L-12 36L-3 45L8 37L23 44L8 -65" stroke={power>.1?'#ffc551':'#142539'} strokeWidth="5" fill="none" strokeLinejoin="round"/>
    <path d="M-58 6Q-68 14 -66 44M-63 57L-58 66" fill="none" stroke="#fff4cc" strokeWidth="8"/>
    <circle cy="32" r="430" fill="url(#storyLamp)" opacity={power}/>
    <ellipse cy="32" rx="25" ry="30" fill="#fffbd5" opacity={power}/>
    <path d="M-47 -70H43" stroke="#233042" strokeWidth="15"/>
    <path d="M-46 -80H46" stroke="#ac6844" strokeWidth="7"/>
  </g>;
}

export function SmallMotor({time,power,x,y,s=1}:{time:number;power:number;x:number;y:number;s?:number}){
  const a=520*Math.min(time,.8)+Math.min(1,Math.max(0,(time-.8)/.5))*95;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-341 0H34V163" stroke="#142332" strokeWidth="63" fill="none"/>
    <path d="M-341 0H34V164" stroke="#587b87" strokeWidth="41" fill="none"/>
    <path d="M-20 -198Q-81 -220 -125 -167L-180 -118" stroke="#152534" strokeWidth="12" fill="none"/>
    <rect x="-56" y="-142" width="236" height="278" rx="46" fill="#2d6174" stroke="#142333" strokeWidth="10"/>
    {[-68,-22,24,70].map(v=><path key={v} d={`M-34 ${v}H158`} stroke="#183e54" strokeWidth="23"/>)}
    <rect x="-72" y="-215" width="126" height="72" rx="13" fill="#335764" stroke="#182635" strokeWidth="9"/>
    <circle cx="14" cy="-180" r="18" fill={power>.1?'#93ff91':'#213342'} stroke="#213246" strokeWidth="6"/>
    <circle cx="14" cy="-180" r="31" fill="#b1ffd2" opacity={power*.28}/>
    <circle r="146" fill="#192e41" stroke="#102130" strokeWidth="11"/>
    <circle r="122" fill="#223d51" stroke="#6594a0" strokeWidth="8"/>
    <g transform={`rotate(${a})`}>
      {[0,60,120,180,240,300].map(a=><path key={a} d="M-4 -2Q-42 -56 -9 -108Q4 -56 22 -42Q40 -8 1 7Z" fill="#e39a4e" stroke="#713c30" strokeWidth="4" transform={`rotate(${a})`}/>)}
      <circle r="30" fill="#de8840" stroke="#995035" strokeWidth="6"/><circle r="12" fill="#f9c15a"/>
    </g>
    <path d="M-150 162H174" stroke="#142332" strokeWidth="30"/>
    <path d="M-133 -119Q-207 -30 -169 61M-157 -145Q-234 -42 -199 72M150 -120Q218 -36 203 56" stroke="#8de5ce" strokeWidth="9" fill="none" opacity={power*(.72+.28*Math.sin(time*15))}/>
  </g>
}

