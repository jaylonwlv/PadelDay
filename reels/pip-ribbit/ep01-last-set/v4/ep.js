// ep01 'last set' v4: wordless, fixed frame, they actually play.
const EP=(function(){
 const B=SPEC.beats, beat=t=>B.find(b=>t>=b.start&&t<b.end)||B[B.length-1];
 const PIPX=SPEC.beats[0].positions.pip, RIBX=SPEC.beats[0].positions.ribbit;
 function pipS(t){const st=rig({who:'pip',x:PIPX,rc:'#F59AC0',expr:'happy',offT:125});
  st.theta=swingAng(t,[{tc:1.85,type:'fore',ang:-75},{tc:10.05,type:'whiff',ang:25}],-60);
  st.sy=1+0.015*Math.sin(t*6.9);
  if(t<4.5){if(t>1.3&&t<2.4)st.expr='determined';if(t>=3.9){const n=Math.sin(cl((t-3.9)/0.5,0,1)*Math.PI*2);st.sy*=1-0.06*Math.max(0,n);}}
  else if(t<8.5){st.expr='tired';if(t>7.5)st.sy*=1-0.06*ease((t-7.5)/0.3);}
  else if(t<12.4){st.expr=t<10.35?'tired':(t<10.8?'shock':'dizzy');if(t>=10.35&&t<10.6)st.sy*=0.88;}
  else if(t<16.1){st.expr='sleepy';st.theta=22;st.offT=105;st.rot=3*Math.sin(t*1.7);}
  else{Object.assign(st,{x:140,y:FLOOR-120,sx:1.12,sy:0.7*(1+0.025*Math.sin(t*3.2)),rot:-6,expr:'sleepy',racket:false,theta:25,offT:165});}
  return st;}
 function ribS(t){const st=rig({who:'ribbit',x:RIBX,expr:'determined',offT:125});
  st.theta=swingAng(t,[{tc:3.35,type:'fore',ang:-70},{tc:5.9,type:'smash',ang:-80},{tc:12.9,type:'back',ang:195},{tc:14.15,type:'back',ang:195},{tc:15.4,type:'back',ang:195}],-60);
  st.sy=1+0.015*Math.sin(t*7.3);
  if(t>5.4&&t<6.15)st.y=FLOOR-track([[5.4,0],[5.85,75],[6.15,0]],t);
  if(t>=6.15&&t<6.35)st.sy*=0.9;
  if(t>=16.4)st.y=FLOOR-12*Math.abs(Math.sin((t-16.4)*5));
  let f=0;for(const[a,b]of[[3.7,4.6],[6.8,8.6],[11.0,12.5],[16.4,19.7]])if(t>=a&&t<b)f=Math.max(f,ease((t-a)/0.25));
  st.offT=lerp(125,-95,f);if(f>0.8)st.item='finger';
  if(t>=3.6&&t<4.5)st.expr='hype';else if(t>=6.6&&t<8.5)st.expr='hype';else if(t>=16.1)st.expr=t<16.5?'happy':'hype';
  return st;}
 const H=(f,t)=>headPos(f(t)), GX=GLASSX+4, FY=FLOOR-12;
 const PATHS=[
  [{t:0.4,x:1150,y:700,h:220},{t:1.15,x:470,y:FY,h:110,k:'bounce'},{t:1.55,x:GX,y:840,h:30,k:'glass'},{t:1.85,pt:H(pipS,1.85),h:280,k:'hit'},{t:2.7,x:1180,y:760}],
  [{t:2.75,x:1170,y:900,h:50},{t:3.35,pt:H(ribS,3.35),h:140,k:'hit'},{t:3.9,x:1180,y:780}],
  [{t:4.85,x:1170,y:820,h:380},{t:5.9,pt:H(ribS,5.9),h:0,k:'hit'},{t:6.12,x:870,y:FY,h:220,k:'bounce'},{t:6.6,x:1190,y:800}],
  [{t:8.95,x:1160,y:740,h:220},{t:9.6,x:470,y:FY,h:120,k:'bounce'},{t:10.0,x:GX,y:820,h:40,k:'glass'},{t:10.35,x:280,y:FLOOR-198,h:90,k:'bonk'},{t:10.85,x:205,y:FY,h:40,k:'bounce'},{t:11.4,x:132,y:FY}],
  [{t:12.45,x:760,y:1020,h:40},{t:12.9,pt:H(ribS,12.9),h:120,k:'hit'},{t:13.4,x:GX,y:820,h:110,k:'glass'},{t:13.8,x:470,y:FY,h:120,k:'bounce'},{t:14.15,pt:H(ribS,14.15),h:120,k:'hit'},{t:14.65,x:GX,y:820,h:110,k:'glass'},{t:15.05,x:470,y:FY,h:120,k:'bounce'},{t:15.4,pt:H(ribS,15.4),h:120,k:'hit'},{t:15.95,x:GX,y:820,h:0,k:'glass'}]
 ].map(mkPath);
 function scene(t){const b=beat(t),u=t-b.start,dark=!!b.dark;
  let s=court(b.sky,u)+totePro(b.tote_x,{racket:false});
  if(t>=16.1)s+=racketAt(380,FLOOR-8,-80,1.05,'#F59AC0');
  const P=pipS(t),R=ribS(t);s+=drawRig(P)+drawRig(R);
  const ph=[P.x,P.y-P.sc*P.sy*200];
  if(t>=4.5&&t<10.35)s+=sweat(ph[0]+80,ph[1]+40,t);
  if(t>=10.8&&t<12.4)s+=dizzyStars(ph[0],ph[1]-6,t);
  if(t>=12.4&&t<16.1)s+=zzz(ph[0]+90,ph[1]+10,t,'#C9CEF0');
  if(t>=16.1)s+=zzz(240,FLOOR-210,t,'#8A90B0');
  if(R.item==='finger'){const[fx,fy]=offHand(R);s+=sparkle(fx-30,fy-58,t)+sparkle(fx+26,fy-40,t+1,0.7);}
  s+=drawBalls(PATHS,t,dark);
  return s;}
 function dip(t){let o=0;for(const b of B.slice(1)){const d=Math.abs(t-b.start);if(d<0.15)o=Math.max(o,(1-d/0.15)*0.9);}return o;}
 return {scene,dip};
})();
