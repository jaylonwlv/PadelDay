// ep06 (pickleball test) "Pov: you're playing the guy who only lobs"
CS=150;
// pickleball paddle and ball
window.RACKET_FN=c=>`<g><rect x="-40" y="-176" width="80" height="116" rx="34" fill="${c}" stroke="${OLc}" stroke-width="4"/><path d="M-26 -150 h52" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/><rect x="-8" y="-62" width="16" height="62" rx="6" fill="${OLc}"/></g>`;
window.BALL_FN=(x,y,s=1,sq=1)=>{let h='';for(const[a,b]of[[-7,-7],[7,-7],[0,0],[-7,7],[7,7]])h+=`<circle cx="${a}" cy="${b}" r="2.8" fill="#C9D400"/>`;return `<g transform="translate(${x},${y}) scale(${s*sq},${s/sq})"><circle r="18" fill="#EEF26A" stroke="${OLc}" stroke-width="3.5"/>${h}</g>`};
const EP=(function(){
 const KIT=2.13, BASE=6.7, BACKZ=7.5, MID=4.2, FENCE=9.5;
 function pbCourt(){const pts=a=>a.map(p=>{const q=P(...p);return q.x.toFixed(1)+','+q.y.toFixed(1)}).join(' ');
  let s=`<defs><linearGradient id="skp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD6FF"/><stop offset="1" stop-color="#E9F7FF"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#skp)"/>`;
  s+=`<g transform="translate(250,780)"><circle r="44" fill="#FFF3B0"/><circle r="30" fill="#FFE45C"/></g>`;
  s+=`<path d="M0 905 h1080 v40 H0z" fill="#CFE6C8"/>`;
  // apron (green) and court (blue)
  s+=`<polygon points="${pts([[-8,0,FENCE],[8,0,FENCE],[8,0,0.2],[-8,0,0.2]])}" fill="#5FA37A"/>`;
  s+=`<polygon points="${pts([[-3.05,0,BASE],[3.05,0,BASE],[3.05,0,0.2],[-3.05,0,0.2]])}" fill="#2F7BD8"/>`;
  s+=`<polygon points="${pts([[-3.05,0,KIT],[3.05,0,KIT],[3.05,0,0.2],[-3.05,0,0.2]])}" fill="#4F96E6"/>`;
  const ln=(a,b)=>{const p=P(...a),q=P(...b);return `<path d="M${p.x} ${p.y} L${q.x} ${q.y}" stroke="#fff" stroke-width="${(0.05*(p.k+q.k)/2).toFixed(1)}"/>`};
  s+=ln([-3.05,0,BASE],[3.05,0,BASE])+ln([-3.05,0,KIT],[3.05,0,KIT])+ln([-3.05,0,0.2],[-3.05,0,BASE])+ln([3.05,0,0.2],[3.05,0,BASE])+ln([0,0,KIT],[0,0,BASE]);
  // chain-link fence with a dark windscreen at the bottom
  const fy0=P(0,0,FENCE),fy1=P(0,3,FENCE);let m='';for(let i=-30;i<30;i++)m+=`<path d="M${i*40} ${fy1.y} l${fy0.y-fy1.y} ${fy0.y-fy1.y} M${i*40+(fy0.y-fy1.y)} ${fy1.y} l${-(fy0.y-fy1.y)} ${fy0.y-fy1.y}" stroke="#2C3E50" stroke-width="1.6" opacity=".35"/>`;
  s+=`<clipPath id="fc6"><rect x="0" y="${fy1.y}" width="1080" height="${fy0.y-fy1.y}"/></clipPath><g clip-path="url(#fc6)">${m}</g>`;
  const w=P(0,1.1,FENCE);s+=`<rect x="0" y="${w.y}" width="1080" height="${fy0.y-w.y}" fill="#23523A" opacity=".85"/><text x="540" y="${(w.y+fy0.y)/2+14}" text-anchor="middle" font-family="Barlow Condensed" font-weight="500" font-size="40" fill="#fff" opacity=".8">PICKLEBALL</text>`;
  for(let x=-8;x<=8;x+=2){const a=P(x,0,FENCE),b=P(x,3,FENCE);s+=`<path d="M${a.x} ${a.y} L${b.x} ${b.y}" stroke="#2C3E50" stroke-width="6"/>`}
  s+=`<path d="M0 ${fy1.y} H1080" stroke="#2C3E50" stroke-width="6"/>`;
  return s}
 const lob=(t0,x0,bx,hx)=>[{t:t0,X:x0,Y:1.6,Z:-1.6,h:5.0},{t:t0+1.3,X:bx,Y:0,Z:5.9,k:'bounce',h:0.5},{t:t0+1.62,X:hx,Y:0.5,Z:6.6,k:'hit',h:0.9},{t:t0+2.17,X:-x0,Y:2.6,Z:-1.6}];
 const L1=lob(0.3,0.2,-1.1,-1.0), L2=lob(4.05,-0.2,1.2,1.0), L3=lob(7.65,0.15,-1.0,-1.0);
 const DINK=[{t:14.1,X:0.3,Y:1.2,Z:-1.0,h:0.25},{t:14.6,X:0.35,Y:0,Z:1.2,k:'bounce',h:0.22},{t:14.95,X:0.4,Y:0,Z:1.9,k:'bounce',h:0.08},{t:15.25,X:0.45,Y:0,Z:2.3,k:'bounce',h:0.02},{t:15.9,X:0.5,Y:0,Z:2.6},{t:18.0,X:0.5,Y:0,Z:2.6}];
 const BALLS=[L1,L2,L3,DINK];
 const R0=[112,-70,-8],UP=[100,-120,-10],BK=[60,-120,-70],HIT=[150,-60,80],FT=[110,-150,150];
 function swing(t0){return[[t0-0.35,UP],[t0-0.12,BK],[t0,HIT],[t0+0.2,FT],[t0+0.5,R0]]}
 function chr(who,t){const side=who==='pip'?1:-1,S=v=>v*side,R=who==='ribbit',dl=R?0.05:0;
  const st={who,side,expr:'determined',lx:0,ly:0};
  const ZK=[[0,KIT],[0.55+dl,KIT],[1.15+dl,BACKZ],[2.3,BACKZ],[2.95,KIT],[4.0+dl,KIT],[4.55+dl,BACKZ],[5.75,BACKZ],[6.5,KIT],[7.6+dl,KIT],[8.4+dl,BACKZ],[9.55,BACKZ],[10.4,MID],[11.4,MID],[12.6,BACKZ+0.6]]
   .concat(R?[[15.0,BACKZ+0.6],[15.3,BACKZ],[15.7,BACKZ+0.6]]:[]);
  st.Z=kf(t,ZK);
  st.X=-side*lerp(1.45,1.75,cl((st.Z-KIT)/(BACKZ-KIT),0,1));
  const moving=Math.abs(kf(t+0.02,ZK)-kf(t-0.02,ZK))>0.01;
  const tired=t>7.4?1:t>3.6?0.5:0,f=lerp(30,18,tired);
  st.lift=moving?0.1*Math.abs(Math.sin(t*f)):0;st.tilt=moving?S(6*Math.sin(t*f)):0;
  st.sy=1;if(t>5.8&&t<14)st.sy=1+0.03*tired*Math.sin(t*16);
  // they sit down on the court at the end, defeated
  const sl=kf(t,R?[[15.8,0],[16.6,1]]:[[15.6,0],[16.4,1]]);
  if(sl>0){st.sy*=1-0.3*sl;st.sx=1+0.12*sl;st.tilt+=S(-6*sl)}
  if(t>12.6&&t<14.5)st.lift+=0.05*Math.abs(Math.sin(t*6));
  if(t>11.2&&t<11.5)st.lift+=0.07*Math.abs(Math.sin((t-11.2)*20));
  let H=[[0,R0],[0.4,UP]];
  if(!R)H=H.concat(swing(1.92),[[3.9,R0]],[[7.5,R0]],swing(9.27),[[10.5,R0]]);
  else H=H.concat([[2.4,R0],[3.9,R0]],swing(5.67),[[7.5,R0],[10.5,R0]]);
  H=H.concat([[12.6,R0],[12.8,UP],[14.5,UP],[15.0,R0],[16.4,[140,-10,140]]]);
  const h=kf(t,H);st.hand=[S(h[0]),h[1]];st.rk=S(h[2]);
  if(t>0.5&&t<1.2||t>4.1&&t<4.8||t>7.7&&t<8.5)st.ly=-10;
  st.lookPartner=t>=10.6&&t<11.2;st.atCam=t>=16.4;
  const E=[[0,'determined'],[0.5,'shock'],[1.2,'determined'],[3.0,'happy'],[4.1,'shock'],[4.6,'determined'],[6.6,'tired'],[7.7,'shock'],[8.3,'tired'],[11.2,'determined'],[12.6,R?'hype':'happy'],[14.7,'shock'],[16.0,'tired']];
  for(const[a,e]of E)if(t>=a)st.expr=e;
  return st}
 function eyes(st,t,ball){const hd=charHead(st);
  if(st.lookPartner){st.lx=st.side*16;st.ly=2;return}
  if(st.atCam){st.lx=0;st.ly=0;return}
  if(ball){st.lx=cl((ball.x-hd.x)/9,-16,16);st.ly=cl((ball.y-hd.y)/16,-10,10)}}
 function scene(t){let s=pbCourt();const items=[];let live=null;
  for(const b of BALLS){const q=ballAt(b,t);if(q){live=q;items.push({Z:q.Z-0.05,svg:q.svg})}}
  let fx='';for(const b of BALLS)fx+=ballFx(b,t);
  const ch=[];for(const who of['pip','ribbit']){const st=chr(who,t);eyes(st,t,live);ch.push(st);items.push({Z:st.Z+(who==='pip'?0.01:0),svg:frontChar(st),st})}
  items.sort((a,b)=>b.Z-a.Z);s+=items.map(i=>i.svg).join('')+fx;
  for(const st of ch){const h=charHead(st);
   if(t>5.9&&t<14.5)s+=sweat(h.x+st.side*-70*h.s,h.y+30*h.s,t+st.side);
   if(t>8.5&&t<10.4)s+=sweat(h.x+st.side*60*h.s,h.y+20*h.s,t*1.3)}
  return s+frontNet()}
 return{scene}})();
