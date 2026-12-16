/**
 * Offline SVG lettering for this project's controlled SVG <text> vocabulary:
 * one centred line, optional coloured tspans (the day marker), no remote fonts.
 * Fontkit uses the same local WOFF2 assets as the browser composition.
 * These are not general-purpose parsers and never accept external XML.
 */
import {openSync} from 'fontkit';
const fonts=Object.fromEntries([800,900].map(w=>[w,
  openSync('./node_modules/@fontsource/nunito-sans/files/nunito-sans-latin-'+w+'-normal.woff2')]));
const unescapeText=x=>x.replaceAll('&#x27;',"'").replaceAll('&quot;','"')
  .replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&');
const cache=new Map();
const attrs=s=>Object.fromEntries([...s.matchAll(/([A-Za-z-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));
const opt=(k,v)=>v===undefined?'':' '+k+'="'+v+'"';
function drawLine(tag,attr,content){
  if(cache.has(tag))return cache.get(tag);
  const a=attrs(attr);
  const font=fonts[Number(a['font-weight']||900)];
  const amount=Number(a['font-size']), scale=amount/font.unitsPerEm;
  const tracking=Number(a['letter-spacing']||0);
  if(!Number.isFinite(scale)||!Number.isFinite(Number(a.x)+Number(a.y)))throw new Error('Unrecognised text attributes: '+tag);
  const spans=[...content.matchAll(/<tspan([^>]*)>(.*?)<\/tspan>/g)];
  const chunks=spans.length?spans.map(s=>[attrs(s[1]).fill,unescapeText(s[2])]):[[undefined,unescapeText(content)]];
  let x=0;
  const segments=[];
  for(const [fill,str] of chunks){
    const {glyphs,positions}=font.layout(str);
    let path='';
    for(let i=0;i<glyphs.length;i++){
      if(glyphs[i].id===0)throw new Error('Missing glyph: '+str);
      const pos=positions[i];
      path+=glyphs[i].path.scale(scale,-scale).translate(x+scale*pos.xOffset,-scale*pos.yOffset).toSVG();
      x+=scale*pos.xAdvance+tracking;
    }
    segments.push('<path'+opt('fill',fill)+' d="'+path+'"/>');
  }
  const width=x-tracking;
  if(amount>=60 && (Number(a.x)-width/2<60 || Number(a.x)+width/2>925)){
    throw new Error('Subtitle violates horizontal safety margin: '+content);
  }
  const html='<g transform="translate('+(Number(a.x)-width/2)+' '+a.y+')"'+
    ['fill','opacity','stroke','stroke-width'].map(k=>opt(k,a[k])).join('')+'>'+segments.join('')+'</g>';
  cache.set(tag,html);return html;
}
export function outlineText(svg){
  return svg.replace(/<text([^>]*)>(.*?)<\/text>/gs,drawLine);
}
