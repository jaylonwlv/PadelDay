// ep07 (Pilates test) "Pov: your Pilates instructor says 'just 10 more'"
const EP=(function(){
 const put=(svg,x,y,r=0,s=1)=>`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s.toFixed(3)})">${svg}</g>`;
 function studio(t){let s=`<rect x="0" y="470" width="1080" height="980" fill="#F6EEE6"/><rect x="0" y="1440" width="1080" height="480" fill="#E7CFAE"/>`;
  for(let i=0;i<7;i++)s+=`<path d="M0 ${1475+i*65} H1080" stroke="#D8BD98" stroke-width="3"/>`;
  // arched window with morning light
  s+=`<path d="M90 1100 V760 a170 170 0 0 1 340 0 V1100z" fill="#FFF2D6" stroke="${OLc}" stroke-width="6"/><path d="M260 590 V1100 M90 860 H430" stroke="${OLc}" stroke-width="5"/><polygon points="90,1100 430,1100 560,1440 0,1440" fill="#FFE9B8" opacity=".45"/>`;
  // plant, wall shelf with rolled mats, tote with a yoga mat poking out
  s+=`<g transform="translate(980,1440)"><path d="M-40 0 h80 l-10 -90 h-60z" fill="#E8A87C" stroke="${OLc}" stroke-width="5"/><path d="M0 -90 q-60 -120 -20 -230 M0 -90 q50 -110 20 -220 M0 -90 q-90 -60 -110 -130 M0 -90 q90 -50 100 -140" stroke="#4E9E5A" stroke-width="18" fill="none" stroke-linecap="round"/></g>`;
  s+=`<rect x="640" y="760" width="300" height="14" fill="#C99A6E" stroke="${OLc}" stroke-width="4"/>${['#C9B8F0','#F7B6CF','#B8E0C8'].map((c,i)=>`<ellipse cx="${690+i*95}" cy="735" rx="42" ry="26" fill="${c}" stroke="${OLc}" stroke-width="4"/><circle cx="${690+i*95}" cy="735" r="10" fill="none" stroke="${OLc}" stroke-width="3"/>`).join('')}`;
  s+=put(`<rect x="-14" y="-190" width="28" height="120" rx="12" fill="#C9B8F0" stroke="${OLc}" stroke-width="4" transform="rotate(12)"/>`+toteDoodle(),860,1445,0,1.0);
  // mat
  s+=`<path d="M120 1470 L640 1470 L700 1560 L60 1560z" fill="#C9B8F0" stroke="${OLc}" stroke-width="5"/>`;
  return s}
 // a hand with n fingers up
 function fingers(n,col){let f='';const L=n>5?5:n;for(let i=0;i<L;i++){const a=(L===1?0:(-50+100*i/(L-1)))*Math.PI/180;f+=`<path d="M${Math.sin(a)*14} ${-Math.cos(a)*14} L${Math.sin(a)*42} ${-Math.cos(a)*42}" stroke="${OLc}" stroke-width="15" stroke-linecap="round"/><path d="M${Math.sin(a)*14} ${-Math.cos(a)*14} L${Math.sin(a)*42} ${-Math.cos(a)*42}" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`}
  return f+`<circle r="20" fill="${col}" stroke="${OLc}" stroke-width="4"/>`}
 // Ribbit's count over time: 10 = both hands up
 const COUNT=[[0.9,10],[3.4,5],[4.2,4],[5.0,3],[5.8,2],[6.6,1],[8.4,10],[10.6,10],[12.0,9],[13.0,8]];
 const countAt=t=>{let c=0;for(const[a,n]of COUNT)if(t>=a)c=n;return c};
 function scene(t){let s=studio(t);
  // Pip: Pilates squat pulses, arms out, shaking more and more
  const shake=kf(t,[[0,0],[3.4,0.15],[6.6,1],[7.4,0.4],[8.4,0],[8.7,0.6],[10.2,1],[14,1]]),freq=lerp(5,9,shake);
  const relief=kf(t,[[7.0,0],[7.5,1],[8.45,1],[8.7,0]]),melt=kf(t,[[10.2,0],[11.6,1]],eio);
  const st={who:'pip',side:1,noRacket:true,expr:'determined',lx:12,ly:-2};
  st.sy=(1-0.1*Math.abs(Math.sin(t*freq))*(1-relief))*(1-0.5*melt);st.sx=1+0.32*melt;
  const jit=shake*(1-relief)*6*Math.sin(t*61);
  st.tilt=jit*0.6;
  const armY=lerp(-80,-20,relief)+lerp(0,50,melt);st.hand=[lerp(190,150,relief)+jit,armY];st.off=[-lerp(190,150,relief)-jit,armY];
  if(t>2.2)st.expr='tired';if(t>4.8)st.expr='pleading';if(t>=7.0)st.expr='happy';if(t>=8.45)st.expr='shock';if(t>=9.0)st.expr='pleading';if(t>=10.6)st.expr='dizzy';if(t>=12.4){st.expr='tired';st.lx=0;st.ly=0}
  if(t<1.4)st.expr='happy';
  s+=figAt(st,380+jit,1515,1.45);
  const hd={x:380,y:1515-260*1.45*st.sy};
  if(t>2.6&&t<10.4){s+=sweat(hd.x-150,hd.y+60,t);if(t>4.6)s+=sweat(hd.x+150,hd.y+40,t*1.2);if(t>6.0)s+=sweat(hd.x+20,hd.y-20,t*0.9)}
  // shaky legs lines
  if(shake*(1-relief)>0.3)for(const sx of[-1,1])s+=`<path d="M${380+sx*130} ${1500} q${sx*14} -10 0 -22 q${sx*-14} -10 0 -22" stroke="${OLc}" stroke-width="4" fill="none" opacity="${(shake*(1-relief)).toFixed(2)}"/>`;
  // Ribbit, the instructor: bright, bouncy, counting on his fingers
  const n=countAt(t),both=n>5,bounce=Math.abs(Math.sin(t*5))*12;
  const rs={who:'ribbit',side:-1,noRacket:true,expr:'hype',lx:-12,ly:0};
  rs.hand=n>0?[-120,-190]:[-118,-40];rs.off=both?[120,-190]:[132,-34];
  if(t<0.9){const c=Math.abs(Math.sin(t*14));rs.hand=[-20-30*c,-110];rs.off=[20+30*c,-110]} // clap clap
  if(t>=8.4&&t<8.8){rs.hand=[-150,-230];rs.off=[150,-230];rs.expr='hype'}
  if(t>=6.6&&t<8.4)rs.expr='happy';
  rs.sy=1+0.03*Math.sin(t*10);
  const rx=820,ry=1500-bounce;
  s+=figAt(rs,rx,ry,1.2);
  if(n>0){const k=1.2;s+=put(fingers(Math.min(n,5),'#CFEA6A'),rx+rs.hand[0]*k,ry+rs.hand[1]*k,0,1.3);if(both)s+=put(fingers(n-5,'#CFEA6A'),rx+rs.off[0]*k,ry+rs.off[1]*k,0,1.3)}
  if(t>=8.4&&t<9.1){s+=sparkle(rx-200,ry-400,t,1.2)+sparkle(rx+180,ry-420,t+1,1)}
  return s}
 return{scene}})();
