// ep03 "Pov: the ball goes down the middle" (front view, v3 kit)
const EP=(function(){
 const Z0=7.2, TX=-4.15, TZ=8.3;
 const B1=[{t:0.3,X:0.02,Y:2.0,Z:-1.6,h:0.6},{t:1.05,X:0.05,Y:0,Z:8.3,k:'bounce',h:0.4},{t:1.4,X:0,Y:1.0,Z:10,k:'glass',h:0.5},{t:2.0,X:0.1,Y:0,Z:7.4,k:'bounce',h:0.3},{t:2.45,X:0.15,Y:0,Z:6.0,k:'bounce',h:0.08},{t:4.1,X:0.3,Y:0,Z:1.0}];
 const B2=[{t:4.5,X:0.0,Y:2.2,Z:-1.6,h:0.3},{t:5.12,X:0,Y:0,Z:8.5,k:'bounce',h:0.45},{t:5.45,X:0.1,Y:0.9,Z:10,k:'glass',h:0.45},{t:5.95,X:0.2,Y:0,Z:7.6,k:'bounce',h:0.3},{t:6.4,X:0.3,Y:0,Z:6.2,k:'bounce',h:0.06},{t:7.6,X:0.4,Y:0,Z:1.0}];
 const B3=[{t:8.95,X:1.89,Y:0.95,Z:7.15},{t:9.3,X:1.89,Y:0.95,Z:7.15},{t:9.5,X:1.89,Y:0,Z:6.95,k:'bounce'},{t:9.68,X:1.89,Y:0.6,Z:6.9,k:'hit',h:0.5},{t:10.15,X:0.4,Y:2.4,Z:-1.8}];
 const B4=[{t:10.75,X:0.6,Y:2.3,Z:-1.6,h:0.9},{t:11.5,X:3.8,Y:0,Z:7.8,k:'bounce',h:0.35},{t:11.85,X:4.2,Y:1.2,Z:10,k:'glass',h:0.25},{t:12.2,X:4.83,Y:1.3,Z:9.0,k:'sideglass',h:0.3},{t:12.6,X:4.1,Y:0,Z:7.0,k:'bounce',h:0.12},{t:12.95,X:3.9,Y:0,Z:6.2,k:'bounce',h:0.02},{t:13.6,X:3.75,Y:0,Z:5.6},{t:14.6,X:3.75,Y:0,Z:5.6}];
 const BALLS=[B1,B2,B3,B4];
 const wob=(t,a,f=30)=>a*Math.sin(t*f);
 function chr(who,t,balls){const side=who==='pip'?1:-1,S=v=>v*side,R=who==='ribbit';
  const st={who,side,Z:Z0,expr:'neutral',lx:0,ly:0};
  st.X=kf(t,[[0,-2.55],[4.62,-2.55],[4.9,-2.2],[4.98,-2.2],[5.3,-2.8],[7.45,-2.8],[7.95,-2.55],[8.25,-2.55],[8.9,-1.35],[13.45,-1.35],[14.25,-2.55]])*side;
  // walk bob into the middle, split-step hop at the start, recoil hop after the clash
  st.lift=kf(t,[[0.08,0],[0.2,0.18],[0.32,0]],ease)+(t>8.25&&t<8.9?0.1*Math.abs(Math.sin((t-8.25)*15)):0)+(t>13.45&&t<14.25?0.08*Math.abs(Math.sin((t-13.45)*12)):0)+kf(t,[[4.98,0],[5.12,0.4],[5.3,0]])+(t>7.95&&t<8.2?0.06*Math.abs(Math.sin((t-7.95)*25)):0);
  const tw=R?1.35:1; // Ribbit twitches harder: he's the competitive one
  st.tilt=S(kf(t,[[0.55,0],[0.72,9*tw],[0.86,-4],[1.0,0],[1.72,0],[1.86,7*tw],[1.98,-3],[2.1,0],[4.62,0],[4.9,10],[4.98,10],[5.3,-22],[7.45,-22],[7.95,0]]));
  st.sy=kf(t,[[4.3,1],[4.58,0.86],[4.72,1.06],[4.9,1],[5.28,1],[5.34,0.7],[5.5,0.82],[7.45,0.82],[7.95,1]]);
  st.sx=kf(t,[[8.6,1],[8.92,0.84],[13.45,0.84],[13.75,1]]);
  if(t>10.6)st.sy=1+0.012*Math.sin(t*6+side);
  // racket hand and angle, in the character's own coordinates
  let H=[[0,[112,-55,-8]],[0.55,[112,-55,-8]],[0.72,[140,-40,50]],[0.86,[80,-95,-15]],[1.6,[80,-95,-15]],[1.72,[112,-55,-8]],[1.86,[138,-42,45]],[1.98,[80,-95,-15]],[2.6,[80,-95,-15]],[3.0,[112,-55,-8]],
   [3.15,[130,-100,88]],[4.15,[130,-100,88]],[4.35,[112,-55,-8]],[4.62,[90,-120,-50]],[4.9,[98,-130,68]],[5.0,[98,-130,68]],[5.3,[150,-20,150]],[7.45,[150,-20,150]],[7.95,[112,-55,-8]],[8.6,[112,-55,-8]],[8.9,[72,-62,4]]];
  if(R)H=H.concat([[9.3,[72,-62,4]],[9.45,[-110,-30,200]],[9.68,[-40,-30,178]],[9.9,[90,-140,40]],[10.3,[72,-62,4]]]);
  H=H.concat([[13.45,[72,-62,4]],[14.25,[112,-55,-8]]]);
  const h=kf(t,H);
  st.hand=[S(h[0]),h[1]];st.rk=S(h[2]);
  if(t>3.15&&t<4.15)st.rk+=S(Math.max(0,Math.sin((t-3.15)*Math.PI*3))*14); // jabbing the racket at each other
  if(R&&t>8.9&&t<9.32)st.off=[40,-70];
  // eyes: follow the live ball; otherwise look at the partner or the camera
  const LOOKP=[[2.65,3.0],[3.0,4.2],[7.95,8.25],[12.95,13.5]];
  const atPartner=LOOKP.some(([a,b])=>t>=a&&t<b);
  st.lookPartner=atPartner;
  const E=R?[[0,'neutral'],[0.9,'shock'],[1.25,'neutral'],[1.92,'shock'],[2.3,'neutral'],[2.7,'tired'],[3.1,'determined'],[4.3,'determined'],[5.0,'shock'],[5.35,'dizzy'],[7.6,'neutral'],[8.0,'determined'],[8.92,'hype'],[10.5,'determined'],[11.5,'shock'],[12.95,'pleading'],[13.5,'tired'],[14.3,'neutral']]
              :[[0,'neutral'],[0.9,'shock'],[1.25,'neutral'],[1.92,'shock'],[2.3,'neutral'],[2.7,'tired'],[3.1,'determined'],[4.3,'determined'],[5.0,'shock'],[5.35,'dizzy'],[7.6,'neutral'],[8.0,'determined'],[8.92,'happy'],[10.5,'determined'],[11.5,'shock'],[12.95,'tired'],[14.3,'neutral']];
  for(const[a,e]of E)if(t>=a)st.expr=e;
  return st}
 function eyes(st,t,ballXY){const hd=charHead(st);
  if(st.lookPartner){st.lx=st.side*15;st.ly=2;return}
  if(t>=13.5){st.lx=0;st.ly=0;return}
  if(ballXY&&st.tilt>-40&&st.tilt<40){st.lx=cl((ballXY.x-hd.x)/9,-16,16);st.ly=cl((ballXY.y-hd.y)/16,-9,10)}}
 function scene(t){let s=frontCourt();
  const items=[];let live=null;
  for(const b of BALLS){const q=ballAt(b,t);if(q){live=q;items.push({Z:q.Z-0.05,svg:q.svg})}}
  let fx='';for(const b of BALLS)fx+=ballFx(b,t);
  const inTote=false;
  // the tote waits in the back-left corner, like everyone's bag does
  const tp=P(TX,0,TZ),ts=tp.k/90*1.1,plop=1;
  let tote=`<g transform="translate(${tp.x},${tp.y}) scale(${ts*(2-plop)},${ts*plop})">${toteDoodle()}</g>`;
  if(inTote){const bp=P(TX+0.1,0.62,TZ);tote=`<g>${ballSvg(bp.x,bp.y-6*(1-plop)*20,BR*bp.k/18)}</g>`+tote;}
  items.push({Z:TZ,svg:tote});
  for(const who of['pip','ribbit']){const st=chr(who,t);eyes(st,t,live);items.push({Z:Z0+(who==='pip'?0.01:0),svg:frontChar(st),st})}
  items.sort((a,b)=>b.Z-a.Z);
  s+=items.map(i=>i.svg).join('')+fx;
  // the racket clash
  if(t>=4.9&&t<5.3){const hs=items.filter(i=>i.st).map(i=>racketHead(i.st)),c={x:(hs[0].x+hs[1].x)/2,y:(hs[0].y+hs[1].y)/2},u=(t-4.9)/0.4;s+=burst(c.x,c.y,u,'#F5B800')+sparkle(c.x,c.y,t,1.6*(1-u)+0.4)}
  for(const it of items)if(it.st&&t>5.35&&t<7.5){const h=charHead(it.st);s+=dizzyStars(h.x+it.st.side*-60,h.y+40,t)}
  // speed lines on the lunge
  if(t>=4.66&&t<4.92)for(const it of items)if(it.st){const p=P(it.st.X-it.st.side*1.8,1.4,Z0);s+=speedLines(p.x,p.y,it.st.side,1.2,0.8)}
  if(t>12.95&&t<13.5)for(const it of items)if(it.st&&it.st.who==='pip')s+=sweat(charHead(it.st).x+70,charHead(it.st).y+40,t);
  s+=frontNet();return s}
 return{scene}})();
