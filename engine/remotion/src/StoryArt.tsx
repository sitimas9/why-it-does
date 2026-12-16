import * as React from 'react';
import {ease, mix, Person, PersonPaint, reach} from './StoryPeople';
import {Alley, Bench, BicycleWheel, Boards, CycleSign, Dust, Entrance, Light, SmallMotor, Spanner, WorkshopPaint} from './StoryWorkshop';
import {Bucket,Tap} from './StoryProps';

/** Everything here is artwork. All words, safety margins and translations
 * live in CaptionLayer. Artwork is keyed only to the same absolute clock.
 * The graphics have no media downloads, timers, fonts or random seeds. */
type TimeProps={time:number};
const camera=(x:number,y:number,zoom:number,tx=520,ty=870)=>
  `translate(${tx} ${ty}) scale(${zoom}) translate(${-x} ${-y})`;

function Hook({time:t}:TimeProps){
  // The power cut is told using light, pilot lamp and rotor motion only.
  // The water does not cut out. At the macro a loose bead follows the jet.
  const power=(1-ease(t,.68,.78))+.54*ease(t,.79,.835)*(1-ease(t,.84,.97));
  const a=ease(t,0,3);
  const b=ease(t,3,6);
  const c=ease(t,12.5,15);
  const d=ease(t,17.5,19.8);
  const e=ease(t,19.8,22);
  const cam=t<3?camera(520+a*5,883+24*a,1.03+.072*a)
    :t<6?camera(555+16*b,977+37*b,1.67+.22*b)
    :t<15?camera(558-58*c,778+77*c,1.05+.19*c)
    :t<19.8?camera(481-66*d,871-44*d,1.47+.16*d)
    :camera(574,1080+32*e,1.65+.17*e);
  const bead=ease(t,3.68,4.37);
  return <g transform={cam}>
    <Boards/>
    <g opacity=".68">
      <BicycleWheel x={51} y={817} r={256}/>
      <path d="M-300 1070H1411" stroke="#271c28" strokeWidth="42"/>
      <path d="M-300 1056H1411" stroke="#b36844" strokeWidth="13"/>
    </g>
    <SmallMotor x={850} y={874} time={t} power={power} s={.94}/>
    <path d="M681 366L-300 1591H948L1009 373Z" fill="url(#storyBeam)" opacity={power*.82}/>
    <rect x="-350" y="-400" width="1800" height="2600" fill="#0a2234" opacity={.23+.21*(1-power)}/>
    <Light x={818} y={417} s={1.28} time={t} power={power}/>
    <Bench y={1170}/>
    <Spanner x={198} y={1515} turn={-13} size={1.18}/>
    <path d="M978 1294L1552 1336L1393 1650L880 1545Z" fill="#232a36" stroke="#506373" strokeWidth="26"/>
    <path d="M1059 1313L958 1505" stroke="#dab775" strokeWidth="24"/>
    <Tap time={t} hand={t>=17.5&&t<19.8}/>
    {t>=3&&t<4.38&&<g transform={`translate(611 ${678+bead*470}) scale(${.1+.9*ease(t,3.09,3.66)})`}>
      <path d="M0 -29Q-6 -14 -13 -4A14 14 0 1 0 13 -4Q6 -14 0 -29Z" fill="#2fa8d6" stroke="#c8ffff" strokeWidth="3"/>
      <path d="M-7 0L-4 -10" stroke="#fff" strokeWidth="4"/>
    </g>}
    <rect x="-400" y="-400" width="2020" height="2600" fill="#ffb539" opacity={.1*power}/>
    <Dust time={t}/>
  </g>;
}

function ReturnHome({time:t}:TimeProps){
  const walk=ease(t,5.5,9.71);
  const easeIn=ease(t,6,9.5);
  const steps=(t-6)*6.46;
  return <g transform={camera(540,819,1+.08*easeIn)}>
    <Alley time={t}/>
    <path d="M740 260L-110 1375L86 1396L1014 294Z" fill="url(#storyBeam)" opacity=".62"/>
    <g opacity=".6" fill="#674541">
      <ellipse cx="347" cy={1186+360*walk} rx={90+53*walk} ry={29+9*walk}/>
      <ellipse cx="697" cy={1192+350*walk} rx={96+53*walk} ry={30+6*walk}/>
    </g>
    <Person x={387-97*walk} y={773-246*walk+9*Math.sin(steps)} time={t} scale={.43+.64*walk}
      walk={steps} right={[140-18*Math.sin(steps),502-10*Math.abs(Math.sin(steps))]} lean={1.5} tilt={-7+8*walk} dx={-.1+.58*walk} dy={-.5+.77*walk} mood="wary"/>
    <Person x={666+72*walk} y={780-165*walk+8*Math.sin(steps-1.66)} time={t} scale={.428+.54*walk}
      walk={steps-1.66} right={[141-12*Math.sin(steps-1.66),501-12*Math.abs(Math.sin(steps-1.66))]} girl lean={1.2} tilt={-4+7*walk} dx={.52} dy={-.35+.61*walk}/>
    <Entrance time={t}/>
    <path d="M-52 1480L1142 1647V2048H-60Z" fill="#372632" opacity=".69"/>
    <Bench y={1624}/><Spanner x={843} y={1752} turn={-8}/>
    <Dust time={t} opacity={.62}/>
  </g>
}

function Look({time:t}:TimeProps){
  const arriving=t<15, final=t>88;
  const start=arriving?9.5:final?88.5:22;
  const inShot=ease(t,start,start+(final?4.1:3));
  const glance=ease(t,89.28,89.72);
  const understanding=ease(t,90.15,90.76);
  const downR=ease(t,91.33,91.8);
  const downK=ease(t,91.8,92.28);
  const extreme=!final&&t>=24.8;
  const blinkLook=ease(t,25.23,25.55);
  const rTilt=arriving?mix(-10,7,ease(t,10.38,11.43)):
     final?(-11+8*glance+10*downR):5+6*ease(t,23.48,24.56)-11*blinkLook;
  const kTilt=arriving?mix(-8,7,ease(t,10,11.02)):
     final?(-10+15*understanding+4*downK):(-7+8*Math.sin(ease(t,22.55,23.23)*Math.PI));
  const cam=extreme?camera(764+13*blinkLook,638+16*blinkLook,2.58+.21*blinkLook,548,831):
    final?camera(512,741+20*downR,1.04+.15*inShot):
      arriving?camera(530,787+36*inShot,1.02+.115*inShot):camera(512,779,1.03+.09*inShot);
  const rMood=final?(t>=90.33?'spark':t>89.3?'wary':'startled'):arriving?(t>=10.75?'startled':'quiet'):'wary';
  const kMood=final?(t>=90.84?'spark':t>89.62?'quiet':'wary'):arriving?(t>=10.64?'startled':'quiet'):'hope';
  const rx=final?.19+.55*glance-.4*downR:arriving?.4:.77-.14*inShot-.91*blinkLook;
  const ry=final?-.68+.55*glance+.98*downR:arriving?-.8+1.65*ease(t,10.3,10.69):.03+blinkLook*.59;
  const kx=final?.13+.71*understanding-.48*downK:arriving?.13+.53*inShot:.91;
  const ky=final?-.63+.77*understanding+.81*downK:arriving?-.76+1.55*ease(t,9.72,10.13):.2;
  return <g transform={cam}>
    {arriving?<><Alley time={t}/><Entrance time={t} compact/><rect x="-300" y="-150" width="1800" height="2600" fill="#162936" opacity=".19"/></>:<>
      <Boards/>
      <BicycleWheel x={-71} y={704} r={425}/>
      <path d="M568 -66L80 1154L406 1244L906 -54Z" fill="url(#storyBeam)" opacity=".53"/>
      <path d="M630 1728L1420 414V998L893 1753Z" fill="url(#storyBeam)" opacity=".47"/>
      <CycleSign x={555} y={26} time={t} s={.75}/>
      <Light x={97} y={166} time={t} s={.72}/>
    </>}
    <Person x={final?204:232} y={548} scale={1.51} time={t} mood={kMood}
      tilt={kTilt} lean={arriving?-1:final?(1.6+understanding*1.2):2}
      dx={kx} dy={ky}
      right={final||arriving?[121,515]:[158+4*inShot,236-51*Math.sin(inShot*Math.PI)]}
      turn={final||arriving?78:-96+8*inShot} open={!arriving&&!final}/>
    <Person x={final?791:761} y={648} scale={1.38} time={t} mood={rMood} girl
      tilt={rTilt} lean={final?1.7+glance*.8:0} right={final?[124,514]:undefined} turn={78}
      dx={rx} dy={ry}/>
    {!final&&<g transform="translate(222 655) scale(.665)">
      <Bench y={1175}/><Tap time={t}/>
    </g>}
    {arriving&&<Light x={886} y={186} time={t} s={.72}/>}
    <Dust time={t}/>
  </g>
}

function ReachForBucket({time:t}:TimeProps){
  const approach=ease(t,15.12,16.19);
  const raise=ease(t,16.4,17.38);
  const bob=3*Math.sin(t*3);
  // Cancel the idle breath at the grasp so the grip stays registered.
  const target:[number,number]=[142+159*approach+23*raise,506-166*approach-89*raise-bob*approach];
  const {hx,hy}=reach(301+23*raise,340-89*raise,1);
  const bx=247+1.37*(hx+11),by=478+1.37*hy;
  return <g transform={camera(506+31*approach,762+54*approach-74*raise,1.02+.06*approach)}>
    <Boards/>
    <BicycleWheel x={984} y={522} r={329}/>
    <CycleSign time={t} x={561} y={-64} s={.84}/>
    <path d="M1009 0L-85 1563L390 1657L1349 0Z" fill="url(#storyBeam)" opacity=".38"/>
    <Bench y={1427}/>
    <ellipse cx="691" cy="1548" rx="284" ry="65" fill="#35202b" opacity={.57-.3*raise}/>
    <Bucket x={bx} y={by} turn={8*Math.sin(raise*Math.PI)}/>
    <Person x={247} y={478} time={t} scale={1.37} mood="hope" tilt={5+4*approach-9*raise}
      right={target} turn={-10} open={t<16.12} dx={.76} dy={.84-.88*raise}/>
    <Bench y={1584}/><Spanner x={340} y={1690} turn={8} size={1.08}/>
    <Dust time={t}/>
  </g>
}

function TrackPipe({time:t}:TimeProps){
  const p=ease(t,26.1,28);
  const pan=1660*p;
  return <>
    <rect x="-300" y="-320" width="1700" height="2800" fill="#10202B"/>
    <g transform={`translate(${-pan} 0)`}>
      <g opacity={1-ease(t,26.95,27.9)}>
        <Boards/>
        <path d="M1376 0H1800V452L1678 491V724L1776 777L1766 855L1513 889L1526 1121L1654 1122L1626 1378H1505V1990H1314Z" fill="#784137"/>
        <path d="M1284 0V724L1197 787V957M1326 1873V1275L1381 1235L1362 1128" stroke="#432c36" fill="none" strokeWidth="21"/>
        <path d="M1277 218V643M1324 1308V1660" stroke="#dc8a54" strokeWidth="13"/>
        <g transform="translate(82 -196) scale(.97)"><Tap time={t} pipeOnly/></g>
        <path d="M-55 1125H1280" opacity=".62" stroke="#513137" strokeWidth="45"/>
        <path d="M58 0L510 680L424 986H291L-103 166Z" fill="url(#storyBeam)" opacity=".35"/>
        <path d="M1307 1002A191 191 0 1 0 1689 1002A191 191 0 1 0 1307 1002" fill="#10202b" stroke="#322230" strokeWidth="25"/>
      </g>
      <g fill="none">
        <path d="M312 925V940Q312 1000 375 1000H3393" stroke="#1a2f3e" strokeWidth="114"/>
        <path d="M312 925V940Q312 1000 375 1000H3393" stroke="#527682" strokeWidth="94"/>
        <path d="M331 925V938Q331 972 378 972H3393" stroke="#ffe9a8" strokeWidth="14"/>
        <path d="M355 1029H3154" stroke="#355061" strokeWidth="18"/>
      </g>
      {[658,1118,1524].map((x,i)=><g key={x} transform={`translate(${x} 1000)`}>
        <rect x="-72" y="-83" width="144" height="166" rx="16" fill={i===1?'#8f513b':'#314655'} stroke="#142437" strokeWidth="9"/>
        <path d="M-63 -61H63M-61 62H61" stroke={i===1?'#db995c':'#809eaa'} strokeWidth="16"/>
        <path d="M-48 -78V76M49 -77V76" stroke="#233345" strokeWidth="14"/>
        <circle r="21" fill="#dfaa6b" stroke="#63393b" strokeWidth="7"/>
      </g>)}
      <path d="M-70 710L258 851L176 1061L8 1163H-116Z" fill="#2e212f" opacity=".26"/>
      <path d="M1532 281L1723 291L1754 659L1654 722V868L1561 881L1575 941H1721M1684 1068H1559L1595 1260L1655 1281L1665 1727L1573 1731Z" fill="#432832" opacity={1-ease(t,27.25,27.98)}/>
    </g>
    <g opacity={1-ease(t,27.25,27.96)}>
      <Dust time={t} opacity={.32}/>
      <path transform={`translate(${12*Math.sin(t*8)} 0)`} d="M441 798L478 830L441 862 M503 798L540 830L503 862" fill="none" stroke="#F2C14E" strokeWidth="15" opacity={.65+.29*Math.sin(t*12)}/>
    </g>
  </>
}

function Reveal({time:t}:TimeProps){
  const dolly=ease(t,93.46,94.97);
  return <g transform={camera(517,843,1.01+.094*dolly)}>
    <Boards/>
    <BicycleWheel x={957} y={500} r={319}/>
    <path d="M957 500L1179 9" stroke="#132431" strokeWidth="46"/>
    <path d="M957 500L1179 9" stroke="#bc5940" strokeWidth="27"/>
    <circle cx="957" cy="500" r="22" fill="#bc7748" stroke="#292834" strokeWidth="8"/>
    <path d="M1386 15L55 1260L521 1212L1380 374Z" fill="url(#storyBeam)"/>
    <path d="M-229 88L493 1435L808 1425L85 -62Z" fill="url(#storyBeam)" opacity=".65"/>
    <Bench y={1013}/>
    <Spanner x={86} y={1212} turn={-17} size={.86}/>
    <Spanner x={1094} y={1538} turn={-23} size={1.66}/>
    <ellipse cx="562" cy="1167" rx="310" ry="51" fill="#301e2b" opacity=".67"/>
    <g transform="translate(508 1114)">
      <path d="M5 -53Q-219 -11 -221 -179C-226 -401 -141 -644 77 -575Q295 -523 262 -230L242 -120"
        fill="none" stroke="#152333" strokeWidth="48"/>
      <path d="M4 -56Q-211 -16 -212 -179C-221 -401 -145 -638 75 -566Q286 -515 253 -230L234 -128"
        fill="none" stroke="#48606b" strokeWidth="13"/>
      <g transform="translate(243 -120) rotate(10)">
        <rect x="-33" y="-66" width="66" height="104" rx="7" fill="#c88142" stroke="#282832" strokeWidth="8"/>
        <path d="M-46 5L38 4L42 66L-46 64Z" fill="#293946" stroke="#112534" strokeWidth="9"/>
        <path d="M-47 54H-76V26H-49M26 6L78 -47" fill="none" stroke="#192431" strokeWidth="17"/>
        <path d="M28 10L75 -43" stroke="#809294" strokeWidth="6"/>
        <path d="M-23 -34H24M-23 -16H24" stroke="#ffcc6a" strokeWidth="8"/>
      </g>
      <path d="M-191 39L-114 -34H119L191 38V65H-191Z" fill="#1f293b" stroke="#111c2a" strokeWidth="9"/>
      <path d="M-171 35L-116 -18H117L171 35Z" fill="#455162"/>
      <path d="M-169 39H169" stroke="#91a8aa" strokeWidth="10"/>
      <rect x="-30" y="-787" width="60" height="384" fill="url(#storyIron)" stroke="#1d2b3c" strokeWidth="8"/>
      <rect x="-211" y="-811" width="422" height="70" rx="22" fill="#90503a" stroke="#201e2b" strokeWidth="8"/>
      <rect x="-243" y="-833" width="198" height="109" rx="34" fill="#28394a" stroke="#162233" strokeWidth="8"/>
      <rect x="45" y="-833" width="198" height="109" rx="34" fill="#28394a" stroke="#162233" strokeWidth="8"/>
      {[-1,1].map(s=><g key={s} transform={`scale(${s} 1)`}>
        <path d="M73 -810H214" stroke="#899891" strokeWidth="10"/>
        {[83,118,153,188].map(x=><path key={x} d={`M${x} -791l-6 45`} stroke="#152a3d" strokeWidth="12"/>)}
      </g>)}
      <rect x="-73" y="-576" width="146" height="590" rx="18" fill="#9b3129" stroke="#27202b" strokeWidth="10"/>
      <rect x="-63" y="-567" width="98" height="572" rx="15" fill="#e7572e"/>
      <path d="M-44 -522V-152M-44 -123V-87" stroke="#ffb94e" strokeWidth="16"/>
      <rect x="-90" y="-611" width="180" height="73" rx="14" fill="url(#storyBrass)" stroke="#282533" strokeWidth="8"/>
      <path d="M-75 -590H77" stroke="#ffe096" strokeWidth="11"/>
      <rect x="-96" y="-82" width="192" height="99" rx="15" fill="#233447" stroke="#172030" strokeWidth="9"/>
      <path d="M-82 -63H84" stroke="#638999" strokeWidth="10"/>
      <path d="M-65 -41H65" stroke="#354d5c" strokeWidth="5"/>
    </g>
    <Dust time={t} opacity={.66}/>
  </g>
}

export function StoryArt({time}:TimeProps){
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"
    strokeLinejoin="round" strokeLinecap="round" style={{display:'block',background:'#10202B'}}>
    <WorkshopPaint/><PersonPaint/>
    {time<6?<Hook time={time}/>:time<9.5?<ReturnHome time={time}/>:time<12.5?<Look time={time}/>:
      time<15?<Hook time={time}/>:time<17.5?<ReachForBucket time={time}/>:time<22?<Hook time={time}/>:
      time<26.1?<Look time={time}/>:time<28?<TrackPipe time={time}/>:time<2804/30?<Look time={time}/>:<Reveal time={time}/>}
    <rect width="1080" height="1920" fill="url(#storyTint)"/>
  </svg>;
}

