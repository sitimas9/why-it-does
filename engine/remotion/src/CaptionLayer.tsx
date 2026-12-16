import React from 'react';
import timing from '../timing.json';

export type Language = 'ID' | 'EN';
export type TextProps = {lang: Language; showText?: boolean};
const ink = '#0A1924';
const sun = '#F2C14E';

/** No per-language shifts of the underlying illustration. */
export const CaptionLayer: React.FC<{frame:number; lang:Language}> = ({frame,lang}) => {
  const live = (cue:{startFrame:number;endFrame:number}) =>
    frame >= cue.startFrame && frame < cue.endFrame;
  const cue = timing.voice[lang].subtitles.find(live);
  const tag = timing.labels.find(x => live(x) && x.type !== 'time-jump');
  const isDay = tag?.type === 'day';
  const tagWidth = isDay ? 748 : tag?.type === 'fiction' ? 328 : 235;
  return <svg viewBox="0 0 1080 1920" width={1080} height={1920}
      style={{position:'absolute',inset:0,pointerEvents:'none'}} aria-hidden>
    {tag && <g transform="translate(64 124)">
      <rect x={0} y={3} width={tagWidth} height={isDay?78:66}
         fill="#061018" opacity={0.28} rx={14}/>
      <rect width={tagWidth} height={isDay?78:66} fill={ink} opacity={0.94} rx={14}/>
      <path d={isDay?'M18 18 v42':'M18 16 v34'} stroke={sun} strokeWidth={6} strokeLinecap="round"/>
      {isDay ? <text textAnchor="middle" x={tagWidth/2+11} y={51} fontSize={34} fontWeight={900} letterSpacing={0.65} fill="#FFFDF6">
        <tspan fill={sun}>{tag[lang].split(' • ')[0]}</tspan>
        <tspan> • {tag[lang].split(' • ')[1]}</tspan>
      </text> : <text textAnchor="middle" x={tagWidth/2+11} y={45} fontWeight={800} fontSize={33} fill="#FFFDF6">{tag[lang]}</text>}
    </g>}
    {cue && <g fill="white" textAnchor="middle" fontSize={cue.fontSize}
      fontWeight={900} letterSpacing={-1.1} strokeLinejoin="round" strokeLinecap="round"
      paintOrder="stroke fill">
      {cue.rows.map((row,i)=>{
        const y=1340 + cue.fontSize*.335 + (i-(cue.rows.length-1)/2)*77;
        return <g key={i}>
          <text fontSize={cue.fontSize} letterSpacing={-1.1} x={491} y={y+4} stroke={ink} strokeWidth={14} opacity={.52}>{row}</text>
          <text fontSize={cue.fontSize} letterSpacing={-1.1} x={490} y={y} stroke={ink} strokeWidth={12}>{row}</text>
          <text fontSize={cue.fontSize} letterSpacing={-1.1} x={490} y={y} stroke="none" fill="#fff">{row}</text>
        </g>;
      })}
    </g>}
  </svg>;
};
