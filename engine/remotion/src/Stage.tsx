import React from 'react';
import timing from '../timing.json';
import {CaptionLayer, type TextProps} from './CaptionLayer';
import {StoryArt} from './StoryArt';
import {TankSequence} from './PressureTank';

/**
 * Single SVG tree for Remotion and the browser-free render path.
 * Every pose is deterministic, sampled by frame, not a CSS animation.
 */
export const Stage: React.FC<TextProps & {frame:number}> = ({frame,lang,showText=true}) => {
  if(lang!=='EN' && lang!=='ID') throw new Error('lang must be ID or EN');
  const time=frame/timing.fps;
  return <svg xmlns="http://www.w3.org/2000/svg" width={1080} height={1920}
      viewBox="0 0 1080 1920" fontFamily="Nunito Sans" fontWeight={800} style={{display:'block'}}>
    <rect width={1080} height={1920} fill="#10202B"/>
    {time>=28 && time<88.5
      ? <TankSequence time={time} lang={lang} showLabels={showText}/>
      : <StoryArt time={time}/>}
    {showText && <CaptionLayer frame={frame} lang={lang}/>}
  </svg>;
};
