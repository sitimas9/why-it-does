import React, {useEffect,useState} from 'react';
import {AbsoluteFill, Composition, cancelRender, continueRender, delayRender, useCurrentFrame} from 'remotion';
import '@fontsource/nunito-sans/latin-800.css';
import '@fontsource/nunito-sans/latin-900.css';
import timing from '../timing.json';
import type {TextProps} from './CaptionLayer';
import {Stage} from './Stage';

const AwaitFonts: React.FC = () => {
  const [handle] = useState(()=>delayRender('Preparing local Nunito Sans'));
  useEffect(()=>{
    let active=true;
    Promise.all([800,900].map(async weight=>{
      const matched=await document.fonts.load(weight+' 72px "Nunito Sans"', 'Air terakhir • AFTER IV');
      if(!matched.length) throw new Error('Failed to load local Nunito Sans '+weight);
    })).then(()=>{if(active)continueRender(handle)}).catch(cancelRender);
    return ()=>{active=false};
  },[handle]);
  return null;
};

/** The language only drives typesetting; both passes use one frame clock. */
export const AfterIV: React.FC<TextProps> = ({lang,showText=true}) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{background:'#10202B',overflow:'hidden'}}>
    <AwaitFonts/>
    <Stage frame={frame} lang={lang} showText={showText}/>
  </AbsoluteFill>;
};

export const AfterIVRoot: React.FC = ()=> <Composition
  id="AfterIV-H01" component={AfterIV} defaultProps={{lang:'ID',showText:true} satisfies TextProps}
  durationInFrames={timing.durationInFrames}
  fps={timing.fps} width={timing.width} height={timing.height}
/>;
