// ep04 "Pov: you're playing the guy who only lobs" (front view, v3 kit)
CS=110; // characters a little smaller: they run the full depth of the court
const EP=(function(){
 const NETZ=3.5, BACK=8.4, GLASS=9.0, TX=-4.3, TZ=9.3;
 const lob=(t0,x0,bx,hx,side)=>[{t:t0,X:x0,Y:1.6,Z:-1.6,h:5.6},{t:t0+1.3,X:bx,Y:0,Z:9.3,k:'bounce',h:0.3},{t:t0+1.55,X:bx*1.15,Y:1.3,Z:10,k:'glass',h:0.15},{t:t0+1.77,X:hx,Y:0.6,Z:8.5,k:'hit',h:0.9},{t:t0+2.32,X:-x0,Y:2.6,Z:-1.6}];
 const L1=lob(0.3,0.2,-1.8,-1.5,'pip'), L2=lob(4.05,-0.2,1.9,1.5,'ribbit'), L3=lob(7.65,0.15,-1.7,-1.5,'pip');
 const DROP=[{t:14.1,X:0.3,Y:1.5,Z:-1.4,h:0.3},{t:14.6,X:0.4,Y:0,Z:1.7,k:'bounce',h:0.35},{t:15.0,X:0.45,Y:0,Z:2.6,k:'bounce',h:0.12},{t:15.3,X:0.5,Y:0,Z:3.1,k:'bounce',h:0.03},{t:15.9,X:0.55,Y:0,Z:3.5},{t:18.0,X:0.55,Y:0,Z:3.5}];
 const BALLS=[L1,L2,L3,DROP];
 const R0=[112,-70,-8],UP=[100,-120,-10],BK=[60,-120,-70],HIT=[150,-60,80],FT=[110,-150,150];
 function swing(t0){return[[t0-0.35,UP],[t0-0.12,BK],[t0,HIT],[t0+0.2,FT],[t0+0.5,R0]]}
 function chr(who,t){const side=who==='pip'?1:-1,S=v=>v*side,R=who==='ribbit',dl=R?0.05:0;
  const st={who,side,expr:'determined',lx:0,ly:0};
  const ZK=[[0,NETZ],[0.55+dl,NETZ],[1.15+dl,BACK],[2.3,BACK],[2.95,NETZ],[4.0+dl,NETZ],[4.55+dl,BACK],[5.75,BACK],[6.5,NETZ],[7.6+dl,NETZ],[8.4+dl,BACK],[9.55,BACK],[10.4,5.0],[11.4,5.0],[12.6,GLASS]]
   .concat(R?[[15.0,GLASS],[15.3,8.3],[15.7,GLASS]]:[]);
  st.Z=kf(t,ZK);
  st.X=-side*lerp(1.7,2.7,cl((st.Z-NETZ)/(GLASS-NETZ),0,1)); // spread out with depth so they never touch
  const moving=Math.abs(kf(t+0.02,ZK)-kf(t-0.02,ZK))>0.01;
  // run cycle: hop-bob and a rocking tilt; slower and heavier as they tire
  const tired=t>7.4?1:t>3.6?0.5:0, f=lerp(30,18,tired);
  st.lift=moving?0.12*Math.abs(Math.sin(t*f)):0; st.tilt=moving?S(6*Math.sin(t*f)):0;
  st.sy=1; if(t>5.8&&t<14)st.sy=1+0.03*tired*Math.sin(t*16); // panting
  // slide down the glass at the end
  const sl=kf(t,R?[[15.8,0],[16.6,1]]:[[15.6,0],[16.4,1]]);
  if(sl>0){st.sy*=1-0.3*sl;st.sx=1+0.12*sl;st.tilt+=S(-6*sl)}
  // smug little bounce leaning on the glass
  if(t>12.6&&t<14.5)st.lift+=0.05*Math.abs(Math.sin(t*6));
  if(t>11.2&&t<11.5)st.lift+=0.07*Math.abs(Math.sin((t-11.2)*20));
  let H=[[0,R0],[0.4,UP]];
  if(!R)H=H.concat(swing(2.07),[[3.9,R0]],[[7.5,R0]],swing(9.42),[[10.5,R0]]);
  else H=H.concat([[2.4,R0],[3.9,R0]],swing(5.82),[[7.5,R0],[10.5,R0]]);
  H=H.concat([[12.6,R0],[12.8,UP],[14.5,UP],[15.0,R0],[16.4,[140,-10,140]]]);
  const h=kf(t,H);st.hand=[S(h[0]),h[1]];st.rk=S(h[2]);
  if(t>0.5&&t<1.2||t>4.1&&t<4.8||t>7.7&&t<8.5)st.ly=-10;
  st.lookPartner=t>=10.6&&t<11.2;
  st.atCam=t>=16.4;
  const E=[[0,'determined'],[0.5,'shock'],[1.2,'determined'],[3.0,'happy'],[4.1,'shock'],[4.6,'determined'],[6.6,'tired'],[7.7,'shock'],[8.3,'tired'],[11.2,'determined'],[12.6,R?'hype':'happy'],[14.7,'shock'],[16.0,'tired']];
  for(const[a,e]of E)if(t>=a)st.expr=e;
  return st}
 function eyes(st,t,ball){const hd=charHead(st);
  if(st.lookPartner){st.lx=st.side*16;st.ly=2;return}
  if(st.atCam){st.lx=0;st.ly=0;return}
  if(ball){st.lx=cl((ball.x-hd.x)/9,-16,16);st.ly=cl((ball.y-hd.y)/16,-10,10)}}
 function scene(t){let s=frontCourt();
  const items=[];let live=null;
  for(const b of BALLS){const q=ballAt(b,t);if(q){live=q;items.push({Z:q.Z-0.05,svg:q.svg})}}
  let fx='';for(const b of BALLS)fx+=ballFx(b,t);
  const tp=P(TX,0,TZ);items.push({Z:TZ,svg:`<g transform="translate(${tp.x},${tp.y}) scale(${tp.k/90*0.8})">${toteDoodle()}</g>`});
  const ch=[];
  for(const who of['pip','ribbit']){const st=chr(who,t);eyes(st,t,live);ch.push(st);items.push({Z:st.Z+(who==='pip'?0.01:0),svg:frontChar(st),st})}
  items.sort((a,b)=>b.Z-a.Z);
  s+=items.map(i=>i.svg).join('')+fx;
  for(const st of ch){const h=charHead(st);
   if(t>5.9&&t<14.5)s+=sweat(h.x+st.side*-70*h.s,h.y+30*h.s,t+st.side);
   if(t>8.5&&t<10.4)s+=sweat(h.x+st.side*60*h.s,h.y+20*h.s,t*1.3);}
  return s+frontNet()}
 return{scene}})();
