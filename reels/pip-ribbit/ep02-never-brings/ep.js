// ep02 'never brings anything': everything comes out of Pip's tote, then Ribbit climbs in.
const EP=(function(){
 const B=SPEC.beats, beat=t=>B.find(b=>t>=b.start&&t<b.end)||B[B.length-1];
 const PX=230, RX=560, TX=90, FY=FLOOR-12, GX=GLASSX+4;
 const reach=(t,ws)=>{for(const[a]of ws){const k=[[a,125],[a+0.25,170],[a+0.65,170],[a+0.9,125]];if(t>=a&&t<=a+0.9)return track(k,t);}return 125};
 function pipS(t){const st=rig({who:'pip',x:PX,rc:'#F59AC0',expr:'happy'});
  st.theta=swingAng(t,[{tc:8.35,type:'fore',ang:-75,base:-95}],-95);
  st.offT=reach(t,[[1.95],[4.35],[9.25]]);
  st.sy=1+0.015*Math.sin(t*6.9);
  const E=[[1.7,'tired'],[2.2,'neutral'],[4.3,'tired'],[4.9,'happy'],[7.0,'determined'],[8.6,'neutral'],[9.3,'tired'],[10.6,'happy'],[11.8,'neutral'],[13.4,'shock'],[14.0,'tired']];
  for(const[a,e]of E)if(t>=a)st.expr=e;
  if((t>1.7&&t<2.1)||(t>4.3&&t<4.7)||(t>9.3&&t<9.7))st.sy*=0.95;
  return st;}
 function ribS(t){const st=rig({who:'ribbit',x:RX,expr:'neutral'});
  st.racket=t>=3.3&&t<12.3;
  if(t<3.3){st.theta=70;st.offT=110;if(t>0.5&&t<1.5){st.theta=70+25*Math.sin(t*14);st.offT=110-25*Math.sin(t*14);}if(t>2.8)st.theta=track([[2.8,70],[3.2,-60]],t);}
  else st.theta=swingAng(t,[{tc:6.25,type:'serve',ang:-45}],-60);
  if(t>=6.6&&t<7.1){st.theta=-110;st.offT=-110;}
  else if(t>=3.8&&t<5.15)st.offT=track([[3.8,120],[4.0,-10]],t);
  else if(t>=5.15&&t<5.6){st.offPos=[640,1100];if(t>=5.3)st.item='ball';}
  else if(t>=9.0&&t<10.6){st.offT=track([[9.0,120],[9.4,-30]],t);if(t>=10.4){st.item='bottle';st.itemAng=0;}}
  else if(t>=10.6&&t<11.5){st.offPos=[618,1027+4*Math.sin(t*14)];st.item='bottle';st.itemAng=-135;}
  else if(t>=3.3)st.offT=125;
  const E=[[1.2,'shock'],[1.6,'pleading'],[3.3,'hype'],[3.8,'neutral'],[4.0,'shock'],[4.2,'pleading'],[5.3,'determined'],[6.6,'hype'],[7.2,'determined'],[8.6,'hype'],[9.2,'pleading'],[10.4,'happy'],[11.9,'sleepy']];
  for(const[a,e]of E)if(t>=a)st.expr=e;
  st.sy=1+0.015*Math.sin(t*7.3);
  if(t>=3.3&&t<3.7)st.y=FLOOR-30*Math.sin((t-3.3)/0.4*Math.PI);
  if(t>=8.6&&t<10.4)st.sy*=1+0.035*Math.sin(t*20);
  if(t>=11.9&&t<12.6)st.sy*=1+0.07*Math.sin(cl((t-11.9)/0.7,0,1)*Math.PI);
  return st;}
 const H=(f,t)=>headPos(f(t));
 const PATHS=[
  [{t:4.85,x:TX,y:1100,h:170},{t:5.3,x:640,y:1088}],
  [{t:5.6,x:640,y:1088,h:0},{t:5.95,x:730,y:FY,h:40,k:'bounce'},{t:6.25,pt:H(ribS,6.25),h:200,k:'hit'},{t:6.95,x:1180,y:820}],
  [{t:7.1,x:1170,y:760,h:380},{t:7.75,x:400,y:FY,h:80,k:'bounce'},{t:8.05,x:GX,y:840,h:30,k:'glass'},{t:8.35,pt:H(pipS,8.35),h:280,k:'hit'},{t:9.15,x:1180,y:760}]
 ].map(mkPath);
 const handAt=t=>handPos(ribS(t));
 function scene(t){const b=beat(t),u=t-b.start;
  const inside=t>=13.4?`<g transform="translate(6,-40) scale(.42)">${ribbit('sleepy',{arms:false})}</g>`:'';
  let s=court('day',u)+totePro(TX,{racket:t<2.2,bottle:t<9.5,open:t<4.4?0:ease((t-4.4)/0.4),inside});
  // flying spare racket: out of the racket pocket, then thrown to Ribbit
  if(t>=2.2&&t<3.3){const a=[TX-68,1146],m=[TX+50,960],z=handAt(3.3);let x,y,r;
   if(t<2.6){const s2=ease((t-2.2)/0.4);x=lerp(a[0],m[0],s2);y=lerp(a[1],m[1],s2);r=lerp(-40,20,s2);}
   else{const s2=(t-2.6)/0.7;x=lerp(m[0],z[0],s2);y=lerp(m[1],z[1],s2)-160*4*s2*(1-s2);r=lerp(20,30+720,s2);}
   s+=racketAt(x,y,r,1.05,'#7CC4FF');}
  // flying bottle: out of the side pocket, then thrown
  if(t>=9.5&&t<10.4){const a=[TX+92,1154],m=[TX+150,1000],z=offHand(Object.assign(ribS(10.4)));let x,y,r;
   if(t<9.8){const s2=ease((t-9.5)/0.3);x=lerp(a[0],m[0],s2);y=lerp(a[1],m[1],s2);r=0;}
   else{const s2=(t-9.8)/0.6;x=lerp(m[0],z[0],s2);y=lerp(m[1],z[1],s2)-150*4*s2*(1-s2);r=lerp(0,360,s2);}
   s+=bottleSvg(x,y,1.05,r);}
  if(t>=11.5)s+=bottleSvg(760,FLOOR,1.05,0);
  if(t>=12.3){const f=ease((t-12.3)/0.3);const h=handPos(ribS(12.29));s+=racketAt(lerp(h[0],690,f),lerp(h[1],FLOOR-8,f),lerp(30,-80,f),1.05,'#7CC4FF');}
  s+=drawRig(pipS(t));
  if(t<12.7)s+=drawRig(ribS(t));
  else if(t<13.4){const s2=(t-12.7)/0.7,sc=lerp(1.05,0.57,ease(s2));const st=rig({who:'ribbit',x:lerp(RX,TX+8,s2),y:lerp(FLOOR,FLOOR-54,s2)-260*4*s2*(1-s2),sc,expr:'hype',racket:false,theta:-120,offT:-60,rot:-25*Math.sin(s2*Math.PI)});s+=drawRig(st);}
  const P=pipS(t),ph=[P.x,P.y-P.sc*200];
  if(t>=14.0)s+=sweat(ph[0]+84,ph[1]+40,t);
  if(t>=8.6&&t<10.4)s+=sweat(RX+90,FLOOR-190,t);
  if(t>=13.6)s+=zzz(40,FLOOR-170,t);
  for(const lb of(b.labels||[]))s+=label(lb,u);
  s+=drawBalls(PATHS,t,false);
  return s;}
 return {scene};
})();
