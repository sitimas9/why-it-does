// Two trials, one independent variable. Frame-sampled illustrations, in relative units.
(() => {
  const { kit, smooth } = WIDIllustration;
  const ink = '#132e39', paper = '#fff4dc', teal = '#70d5cc', amber = '#ffad58';
  const captions = {
    drop: ['Sideways speed', 'Laju mendatar'],
    swing: ['String length', 'Panjang tali'],
    lever: ['Distance from pivot', 'Jarak ke tumpuan'],
    pulse: ['Cycles per interval', 'Siklus per selang'],
    echo: ['Distance to wall', 'Jarak ke dinding'],
    shadow: ['Distance from light', 'Jarak dari lampu'],
    wheel: ['Radius', 'Jari-jari'],
    fill: ['Base area', 'Luas alas'],
  };
  function draw(g, s, plain, id) {
    const { rect, line, disk, type, group, grad } = kit(g);
    const e = s.b.experiment;
    const { kind, a, b, phase } = e;
    const high = Math.max(a,b), low = Math.min(a,b);
    const u = phase === 'predict' ? 0 : Math.max(0, Math.min(1, (s.r - 0.13) / 0.7));
    const trace = phase === 'trace';
    const stroke = (x,y,v,w,c = paper,thick = 6) =>
      line('M' + x + ' ' + y + 'L' + v + ' ' + w,c,thick);
    const mark = (x,y,r,c) => {
      disk(x,y,r,r,c,ink,5);
      disk(x-r*.25,y-r*.29,r*.21,r*.15,'#ffffffaa');
    };
    rect(0,0,1080,1920,grad(110,340,890,1540,'#19333f','#224c53','#173040'));
    for(let i=0;i<22;i++) stroke(114,350+42*i,946,350+42*i,'#c9ecd812',2);
    if (!plain) type(captions[kind][Number(id)],510,372,57,paper,0,795);
    const colors = [amber,teal];
    const inputs = [a,b];
    for (let i=0;i<2;i++) {
      const color = colors[i], n=inputs[i], x=310+i*407, y=710+i*370;
      const q=n/high;
      if(!plain){
        rect(x-123,455,246,92,ink,43,color,3);
        type((i?'B  ·  ':'A  ·  ')+n,x,502,53,color,0,216);
      }
      if (kind === 'drop') {
        const pos = p => [x-132+260*p*q,660+460*p*p];
        stroke(x-152,1146,x+155,1146,'#a6c1b9',9);
        stroke(x-155,690,x-103,690,color,9);
        if(trace) for(let j=0;j<=8*u;j++) disk(...pos(j/8),8,8,color);
        mark(...pos(u),26,color);
        if(u>.98) disk(pos(1)[0],1143,45,7,'#fffcdf6a');
      } else if(kind === 'swing'){
        const length = 506*q, period = Math.sqrt(n/low);
        const theta = p => .29*Math.cos(4*Math.PI*p/period);
        const pos = p => [x+length*Math.sin(theta(p)),650+length*Math.cos(theta(p))];
        stroke(x-80,650,x+80,650,paper,12);
        if(trace) for(let j=0;j<26*u;j++) disk(...pos(j/26),4,4,color);
        stroke(x,650,...pos(u),color,5);
        mark(...pos(u),26,color);
      } else if(kind === 'pulse'){
        const amp=88;
        const pos = p => [159+692*p,y-amp*Math.sin(n*p*2*Math.PI)];
        stroke(150,y,880,y,'#bed6ca6e');
        let d='M159 '+y;
        for(let j=1;j<=Math.floor(320*u);j++) d+='L'+pos(j/320).join(' ');
        line(d,color,9);
        if(trace) for(let j=0;j<n*u;j++) stroke(159+(j+.25)*692/n,y-118,159+(j+.25)*692/n,y-102,paper,6);
        mark(...pos(u),17,color);
      } else if(kind === 'echo'){
        const wall=207+630*q, distance=Math.min(2*u,q*2);
        rect(wall+16,y-103,33,206,'#768f8d',8,paper,3);
        stroke(202,y,wall,y,'#97b7aa88',3);
        disk(178,y,29,39,ink,color,7);
        if(trace) stroke(207,y+66,wall,y+66,color,4);
        const p = 207+630*(distance>q?2*q-distance:distance);
        mark(p,y,16,color);
        if(distance>=2*q) disk(178,y,48,56,null,color,5);
      } else if(kind === 'shadow'){
        const lamp=141, plane=880, gap=90+62*n;
        const radius=24, span=radius*(plane-lamp)/gap;
        stroke(plane,y-151,plane,y+151,paper,10);
        mark(lamp,y,17,'#fff9cc');
        const reveal=smooth(0,.72,u);
        if(reveal>0){
          g.save();
          g.globalAlpha=reveal;
          for(const sign of [-1,1]) stroke(lamp,y,plane,y+sign*span,'#ffe9a47d',4);
          stroke(plane,y-span,plane,y+span,color,18);
          g.restore();
        }
        stroke(lamp+gap,y-radius,lamp+gap,y+radius,color,14);
      } else if(kind === 'wheel'){
        const radius = 98*q, angle = Math.PI*2*u, cx=225+radius*angle;
        stroke(119,y+100,939,y+100,'#b6c9c3',7);
        stroke(225,y+100,cx,y+100,color,9);
        disk(cx,y+100-radius,radius,radius,ink,color,7);
        stroke(cx,y+100-radius,cx-radius*Math.sin(angle),y+100-radius+radius*Math.cos(angle),paper,6);
        disk(cx,y+100-radius,6,6,color);
        if(trace) stroke(225,y+118,225,y+143,paper,5);
      } else if (kind === 'fill'){
        const width=280*q, h=489*low/n, v=h*smooth(0,1,u);
        rect(x-width/2,626,width,555,'#143040',8,'#93b8b5',6);
        rect(x-width/2+1,1181-v,width-2,v,color,3);
        if(trace&&u>.94) stroke(x-155,1181-v,x+155,1181-v,paper,4);
      }
    }
    if(kind === 'lever'){
      const pivot=513, angle=.27*Math.sign(b-a)*smooth(.06,.65,u);
      stroke(pivot,875,pivot-53,1040,paper,12);
      stroke(pivot,875,pivot+53,1040,paper,12);
      group(pivot,876,1,()=>{
        rect(-389,-10,778,20,paper,8);
        inputs.forEach((v,i)=>{
          const x=(i?1:-1)*350*v/high;
          stroke(x,-10,x,-56,colors[i],5);
          rect(x-34,-104,68,85,colors[i],13,ink,4);
          if(trace) stroke(0,41+i*14,x,41+i*14,colors[i],4);
        });
      },angle);
      disk(pivot,876,14,14,ink,paper,5);
    }
    if(!plain) type(phase==='predict'?(id?'Tebak dulu':'Make a call'):trace?(id?'Putar ulang':'Replay'):(id?'Bersamaan':'Same start'),510,1250,36,paper,0,726);
  }
  window.WIDCompare = Object.freeze({ draw });
})();
