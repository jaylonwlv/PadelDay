// ep03 "Pov: the ball goes down the middle" (front view, v3 kit) - polish pass
const EP=(function(){
 const Z0=7.2, TX=-4.15, TZ=8.3;
 const OUT=-0.6; // balls roll off the front of the court and out of frame
 const B1=[{t:0.3,X:0.02,Y:2.0,Z:-1.6,h:0.6},{t:1.05,X:0.05,Y:0,Z:8.3,k:'bounce',h:0.4},{t:1.4,X:0,Y:1.0,Z:10,k:'glass',h:0.5},{t:2.0,X:0.1,Y:0,Z:7.4,k:'bounce',h:0.3},{t:2.45,X:0.15,Y:0,Z:6.0,k:'bounce',h:0.08},{t:3.3,X:0.3,Y:0,Z:OUT}];
 const B2=[{t:5.85,X:0,Y:2.2,Z:-1.6,h:0.3},{t:6.47,X:0,Y:0,Z:8.5,k:'bounce',h:0.45},{t:6.8,X:0.1,Y:0.9,Z:10,k:'glass',h:0.45},{t:7.3,X:0.2,Y:0,Z:7.6,k:'bounce',h:0.3},{t:7.75,X:0.3,Y:0,Z:6.2,k:'bounce',h:0.06},{t:8.75,X:0.4,Y:0,Z:OUT}];
 const B3=[{t:11.0,X:1.89,Y:0.95,Z:7.15},{t:11.42,X:1.89,Y:0.95,Z:7.15},{t:11.62,X:1.89,Y:0,Z:6.95,k:'bounce'},{t:11.78,X:1.89,Y:0.6,Z:6.9,k:'hit',h:0.5},{t:12.25,X:0.4,Y:2.4,Z:-1.8}];
 const B4=[{t:12.75,X:0.6,Y:2.3,Z:-1.6,h:0.9},{t:13.5,X:3.6,Y:0,Z:7.8,k:'bounce',h:0.35},{t:13.85,X:4.1,Y:1.2,Z:10,k:'glass',h:0.25},{t:14.2,X:4.83,Y:1.3,Z:9.0,k:'sideglass',h:0.3},{t:14.6,X:4.0,Y:0,Z:7.0,k:'bounce',h:0.12},{t:14.95,X:3.8,Y:0,Z:6.2,k:'bounce',h:0.02},{t:15.9,X:3.5,Y:0,Z:OUT}];
 const BALLS=[B1,B2,B3,B4];
 const R0=[112,-55,-8],GO=[142,-38,52],UP=[78,-102,-15],PT=[130,-100,88],SQ=[72,-62,4],DOWN=[150,-20,150];
 function chr(who,t){const side=who==='pip'?1:-1,S=v=>v*side,R=who==='ribbit';
  const st={who,side,Z:Z0,expr:'neutral',lx:0,ly:0};
  // d = distance from the centre line (both mirror each other until the twist)
  const D=[[0,2.4],[0.55,2.4],[0.72,2.12],[0.95,2.4],[1.62,2.4],[1.78,2.15],[2.0,2.4],[5.95,2.4],[6.25,2.05],[6.33,2.05],[6.65,2.55],[8.8,2.55],[9.3,2.4],[9.95,2.4],[10.6,1.35]];
  st.X=-side*kf(t,D.concat(R?[[13.75,1.35],[14.1,2.35],[18.2,2.35],[19.1,2.4]]:[[17.9,1.35],[19.1,2.4]]));
  const T=[[0,0],[0.55,0],[0.72,11],[0.95,-6],[1.15,0],[1.62,0],[1.78,10],[2.0,-6],[2.2,0],[5.95,0],[6.25,12],[6.33,12],[6.65,-22],[8.8,-22],[9.3,0]];
  // Pip was leaning on Ribbit: when he dives she slowly tips into the gap. Ribbit belly-flops outwards.
  st.tilt=S(kf(t,T.concat(R?[[13.75,0],[13.92,-55],[14.1,0]]:[[13.85,0],[14.6,30],[17.9,30],[18.3,0]])));
  const bob=(a,b,f,amp)=>t>a&&t<b?amp*Math.abs(Math.sin((t-a)*f)):0;
  st.lift=kf(t,[[0.08,0],[0.2,0.18],[0.32,0]],ease)+kf(t,[[6.33,0],[6.47,0.4],[6.65,0]])+bob(9.35,9.9,22,0.06)+bob(9.95,10.6,15,0.1)+bob(18.3,19.1,12,0.08)
   +(R&&t>13.75&&t<14.1?0.55*Math.sin((t-13.75)/0.35*Math.PI):0);
  st.sy=kf(t,[[5.7,1],[5.92,0.86],[6.05,1.06],[6.25,1],[6.6,1],[6.66,0.7],[6.8,0.82],[8.8,0.82],[9.3,1]]);
  if(R&&t>=14.1&&t<18.3){const u=kf(t,[[14.1,0],[14.22,1],[17.8,1],[18.3,0]]);st.sy*=1-0.5*u;st.sx*=1+0.3*u}
  st.sx=kf(t,R?[[10.3,1],[10.62,0.84],[13.75,0.84],[13.9,1]]:[[10.3,1],[10.62,0.84],[13.85,0.84],[14.1,1]]);
  let H=[[0,R0],[0.55,R0],[0.72,GO],[0.95,UP],[1.52,UP],[1.62,R0],[1.78,GO],[2.0,UP],[2.9,UP],[3.1,R0],[4.5,R0],[4.65,PT],[5.45,PT],[5.6,R0],[5.95,[90,-120,-50]],[6.25,[98,-130,68]],[6.33,[98,-130,68]],[6.65,DOWN],[8.8,DOWN],[9.3,R0],[10.3,R0],[10.62,SQ]];
  H=H.concat(R?[[11.3,SQ],[11.45,[-110,-30,200]],[11.78,[-60,-60,150]],[12.0,[90,-140,40]],[12.4,SQ],[13.75,SQ],[14.0,[-160,-110,-100]],[17.8,[-160,-60,-100]],[18.3,R0]]
              :[[13.85,SQ],[17.9,SQ],[18.3,R0]]);
  const h=kf(t,H);st.hand=[S(h[0]),h[1]];st.rk=S(h[2]);
  if(t>4.65&&t<5.45)st.rk+=S(Math.max(0,Math.sin((t-4.65)*Math.PI*3.6))*14);
  // the "no, YOU take it" wave with the free hand
  const wave=(a,b)=>t>a&&t<b;
  if(wave(0.85,1.55)||wave(1.95,2.85)){const a=t<1.6?0.85:1.95,u=Math.min(1,(t-a)/0.15);st.off=[S(-lerp(132,150,u)),lerp(-34,-120,u)+3*Math.sin(t*18)];st.sy=(st.sy||1)*(1+0.04*u)}
  if(R&&t>10.9&&t<11.44)st.off=[40,-70];
  const LOOKP=[[3.05,5.6],[9.35,9.9]].concat(R?[]:[[15.6,16.5]]);
  st.lookPartner=LOOKP.some(([a,b])=>t>=a&&t<b);
  st.atCam=(!R&&t>=16.5&&t<18.3)||(R&&t>=15.6&&t<18.3);
  const E=[[0,'neutral'],[0.9,'shock'],[1.2,'neutral'],[1.95,'shock'],[2.3,'neutral'],[3.05,'tired'],[4.5,'determined'],[6.3,'shock'],[6.65,'dizzy'],[9.0,'neutral'],[9.4,'determined'],[10.62,R?'hype':'happy'],[12.0,'determined'],[13.5,'shock']]
   .concat(R?[[13.75,'determined'],[14.1,'dizzy'],[15.6,'tired'],[18.6,'neutral']]:[[14.5,'pleading'],[15.6,'tired'],[18.6,'neutral']]);
  for(const[a,e]of E)if(t>=a)st.expr=e;
  return st}
 function eyes(st,t,ball){const hd=charHead(st);
  if(st.lookPartner){st.lx=st.side*16;st.ly=2;return}
  if(st.atCam){st.lx=0;st.ly=0;return}
  if(ball&&st.tilt>-40&&st.tilt<40){st.lx=cl((ball.x-hd.x)/9,-16,16);st.ly=cl((ball.y-hd.y)/16,-9,10)}}
 function scene(t){let s=frontCourt();
  const items=[];let live=null;
  for(const b of BALLS){const q=ballAt(b,t);if(q){live=q;items.push({Z:q.Z-0.05,svg:q.svg})}}
  let fx='';for(const b of BALLS)fx+=ballFx(b,t);
  const tp=P(TX,0,TZ),ts=tp.k/90*1.1;
  items.push({Z:TZ,svg:`<g transform="translate(${tp.x},${tp.y}) scale(${ts})">${toteDoodle()}</g>`});
  for(const who of['pip','ribbit']){const st=chr(who,t);eyes(st,t,live);items.push({Z:Z0+(who==='pip'?0.01:0),svg:frontChar(st),st})}
  items.sort((a,b)=>b.Z-a.Z);
  s+=items.map(i=>i.svg).join('')+fx;
  const ch=items.filter(i=>i.st).map(i=>i.st);
  if(t>=6.25&&t<6.65){const hs=ch.map(racketHead),c={x:(hs[0].x+hs[1].x)/2,y:(hs[0].y+hs[1].y)/2},u=(t-6.25)/0.4;s+=burst(c.x,c.y,u,'#F5B800')+sparkle(c.x,c.y,t,1.6*(1-u)+0.4)}
  if(t>6.75&&t<8.8)for(const st of ch){const h=charHead(st);s+=dizzyStars(h.x+st.side*-60,h.y+40,t)}
  if(t>14.2&&t<15.6){const st=ch.find(c=>c.who==='ribbit'),h=charHead(st);s+=dizzyStars(h.x,h.y,t)}
  if(t>=5.99&&t<6.25)for(const st of ch){const p=P(st.X-st.side*1.8,1.4,Z0);s+=speedLines(p.x,p.y,st.side,1.2,0.8)}
  if(t>=13.75&&t<14.1){const st=ch.find(c=>c.who==='ribbit'),p=P(st.X-1.2,1.0,Z0);s+=speedLines(p.x,p.y,1,1.3,0.9)}
  if(t>14.5&&t<17.9){const st=ch.find(c=>c.who==='pip'),h=charHead(st);s+=sweat(h.x+60,h.y+40,t)}
  s+=frontNet();
  // closer camera: the pair fills the frame
  return `<g transform="translate(540,1250) scale(1.22) translate(-540,-1250)">${s}</g>`}
 return{scene}})();
