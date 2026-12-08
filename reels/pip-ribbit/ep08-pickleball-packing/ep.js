// ep08 "Pov: packing for 7am pickleball" (cozy). Same ritual as ep05 with a paddle and pickleballs.
CS=90;
const EP=(function(){
 const N="#24305A";
 // ---------- the tote, front view, local units: body x -150..150, y -210..0 ----------
 function toteBody(){let ch='';for(let r=0;r<5;r++)for(let c=0;c<6;c++)if((r+c)%2)ch+=`<rect x="${-150+c*50}" y="${-210+r*42}" width="50" height="42" fill="#8E9DB8"/>`;
  return `<ellipse cx="0" cy="6" rx="165" ry="14" fill="rgba(0,0,0,.14)"/><clipPath id="tbc"><rect x="-150" y="-210" width="300" height="210" rx="26"/></clipPath>
   <rect x="-150" y="-210" width="300" height="210" rx="26" fill="#B8D0EC"/><g clip-path="url(#tbc)">${ch}</g><rect x="-150" y="-210" width="300" height="210" rx="26" fill="none" stroke="${N}" stroke-width="6"/>`}
 const handles=`<path d="M-84 -206 C-84 -320 -16 -320 -16 -206 M16 -206 C16 -320 84 -320 84 -206" stroke="${N}" stroke-width="18" fill="none"/><path d="M-84 -206 C-84 -320 -16 -320 -16 -206 M16 -206 C16 -320 84 -320 84 -206" stroke="#F3EFE6" stroke-width="6" fill="none" stroke-dasharray="14 10"/>`;
 const pocket=`<path d="M-104 -160 C-20 -178 64 -142 64 -86 C64 -30 6 -10 -46 -14 C-94 -18 -116 -56 -112 -98 C-108 -128 -122 -146 -104 -160Z" fill="#CFE0F3" stroke="${N}" stroke-width="5"/><path d="M-98 -150 C-20 -166 54 -134 56 -88" stroke="${N}" stroke-width="3" stroke-dasharray="6 5" fill="none"/>`;
 const sidePocket=`<rect x="138" y="-140" width="44" height="128" rx="12" fill="#B8D0EC" stroke="${N}" stroke-width="5"/><path d="M142 -126 h36" stroke="${N}" stroke-width="3"/>`;
 function zipper(open,zx){return (open>0?`<ellipse cx="0" cy="-208" rx="${132*open}" ry="${16*open}" fill="#2E3656" stroke="${N}" stroke-width="4"/>`:'')
  +`<path d="M-132 -202 H132" stroke="${N}" stroke-width="3" stroke-dasharray="5 4"/><g transform="translate(${zx},-204)"><rect x="-6" y="0" width="12" height="26" rx="4" fill="#F59AC0" stroke="${N}" stroke-width="3"/></g>`}
 const laptop=(w=1)=>`<g><rect x="-110" y="-75" width="220" height="150" rx="12" fill="#C9CED8" stroke="${OLc}" stroke-width="4"/><circle cx="0" cy="0" r="12" fill="#E8EBF0"/></g>`;
 const towel=`<g><rect x="-62" y="-30" width="124" height="60" rx="14" fill="#FFB5CF" stroke="${OLc}" stroke-width="4"/><path d="M-62 -6 h124 M-62 8 h124" stroke="#fff" stroke-width="5"/></g>`;
 const bottle=(c='#BFE4FF')=>`<g><rect x="-22" y="-96" width="44" height="100" rx="14" fill="${c}" stroke="${OLc}" stroke-width="4"/><rect x="-13" y="-118" width="26" height="26" rx="5" fill="#F59AC0" stroke="${OLc}" stroke-width="4"/><path d="M-14 -70 v40" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`;
 const racket=()=>`<g><rect x="-40" y="-176" width="80" height="116" rx="34" fill="${RCOL.pip}" stroke="${OLc}" stroke-width="4"/><path d="M-26 -150 h52" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/><rect x="-8" y="-62" width="16" height="62" rx="6" fill="${OLc}"/></g>`;
 const pball=()=>{let h='';for(const[a,b]of[[-7,-7],[7,-7],[0,0],[-7,7],[7,7]])h+=`<circle cx="${a}" cy="${b}" r="2.8" fill="#C9D400"/>`;return `<g><circle r="18" fill="#EEF26A" stroke="${OLc}" stroke-width="3.5"/>${h}</g>`};
 const balls=`<g>${[[-26,8],[26,8],[0,-14]].map(([x,y])=>`<g transform="translate(${x},${y}) scale(1.4)">${pball()}</g>`).join('')}</g>`;
 const put=(svg,x,y,r=0,s=1)=>`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s.toFixed(3)})">${svg}</g>`;
 // ---------- items in the close-up: keyframes [t, x, y, rot, scale] in screen coords ----------
 const BX=650,BY=1400,BS=1.25,bag=(lx,ly)=>[BX+lx*BS,BY+ly*BS];
 const rkF=bag(-118,-205),rkPre=bag(-206,-314);
 const IT={
  racket:{svg:racket,layer:'pocket',k:[[0,470,1478,-90,0.8],[3.95,470,1478,-90,0.8],[4.25,rkPre[0]-40,rkPre[1]-60,100,1.05],[4.6,rkPre[0],rkPre[1],141,1.15],[5.0,rkF[0],rkF[1],141,1.15]]},
  b1:{svg:()=>bottle(),layer:'side',k:[[0,345,1492,0,0.8],[5.3,345,1492,0,0.8],[5.65,...bag(160,-330),0,1.0],[6.0,...bag(160,-230),0,1.0],[6.35,...bag(160,-150),0,1.0]]},
  laptop:{svg:laptop,layer:'in',k:[[0,170,1500,0,0.55],[7.95,170,1500,0,0.55],[8.3,...bag(0,-420),0,1.05],[8.55,...bag(0,-420),0,1.05],[8.95,...bag(0,-170),0,1.05]]},
  towel:{svg:()=>balls,layer:'in',k:[[0,560,1495,0,0.8],[9.05,560,1495,0,0.8],[9.35,...bag(-40,-320),-10,1.1],[9.7,...bag(-40,-170),0,1.1]]}};
 const CARRY=[[3.95,5.0,'racket'],[5.3,6.35,'b1'],[7.95,8.95,'laptop'],[9.05,9.7,'towel']];
 const at=(it,t)=>kf(t,IT[it].k.map(a=>[a[0],a.slice(1)]));
 // ---------- beat 1: bedroom ----------
 function bedroom(t){let s=`<rect x="0" y="470" width="1080" height="980" fill="#FBE3D2"/><rect x="0" y="1400" width="1080" height="520" fill="#E9C9A5"/>`;
  for(let i=0;i<8;i++)s+=`<path d="M0 ${1440+i*60} H1080" stroke="#D9B48C" stroke-width="3"/>`;
  s+=`<defs><linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB59C"/><stop offset="1" stop-color="#FFF0CF"/></linearGradient></defs>
   <rect x="640" y="560" width="320" height="330" rx="10" fill="url(#win)" stroke="${OLc}" stroke-width="6"/><circle cx="800" cy="860" r="${60+6*Math.sin(t)}" fill="#FFB347"/><rect x="640" y="860" width="320" height="30" fill="#F7C9A8"/>
   <path d="M800 560 V890 M640 725 H960" stroke="${OLc}" stroke-width="6"/><path d="M610 540 q30 200 0 380 M990 540 q-30 200 0 380" stroke="#F59AC0" stroke-width="28" fill="none" stroke-linecap="round"/>
   <polygon points="640,890 960,890 1080,1400 520,1400" fill="#FFE8B0" opacity=".35"/>`;
  // bed
  s+=`<rect x="40" y="930" width="44" height="470" rx="14" fill="#C99A6E" stroke="${OLc}" stroke-width="5"/><rect x="60" y="1200" width="560" height="110" rx="24" fill="#fff" stroke="${OLc}" stroke-width="5"/><rect x="70" y="1305" width="540" height="95" fill="#C99A6E" stroke="${OLc}" stroke-width="5"/>
   <rect x="90" y="1120" width="170" height="90" rx="40" fill="#fff" stroke="${OLc}" stroke-width="5"/>`;
  // Pip: asleep under the blanket, then sits up and stretches
  const up=kf(t,[[1.35,0],[1.85,1]],backE),py=1290+110*(1-up),st={who:'pip',side:1,noRacket:true,expr:'sleepy',tilt:0};
  st.hand=kf(t,[[0,[118,-40]],[0.85,[118,-40]],[1.0,[350,-60]],[1.2,[350,-60]],[1.4,[118,-40]],[1.95,[118,-40]],[2.2,[130,-250]],[2.8,[130,-250]],[3.05,[118,-40]]]);
  st.off=kf(t,[[1.95,[-132,-34]],[2.2,[-130,-250]],[2.8,[-130,-250]],[3.05,[-132,-34]]]);
  if(t>=2.2&&t<2.8){st.sy=1.06;st.expr='tired'} if(t>=2.95)st.expr='happy';
  if(t>=1.0&&t<1.4)st.expr='shock';
  s+=figAt(st,330,py,1.15);
  s+=`<path d="M100 1230 Q340 ${1190+30*(1-up)} 610 1240 L610 1320 Q340 1340 100 1320Z" fill="#9EC9F5" stroke="${OLc}" stroke-width="5"/>`;
  for(let i=0;i<5;i++)s+=`<circle cx="${160+i*100}" cy="${1280-6*(i%2)}" r="9" fill="#fff" opacity=".8"/>`;
  if(t<1.35)s+=zzz(380,1120,t);
  // nightstand + alarm clock that rings until it's tapped
  const ring=t>0.35&&t<1.05,sh=ring?6*Math.sin(t*70):0;
  s+=`<rect x="650" y="1180" width="180" height="220" rx="10" fill="#E8B98A" stroke="${OLc}" stroke-width="5"/><path d="M650 1270 H830" stroke="${OLc}" stroke-width="4"/>
   <g transform="translate(${740+sh},1120) rotate(${sh})"><circle r="62" fill="#fff" stroke="${OLc}" stroke-width="6"/><circle cx="-44" cy="-50" r="18" fill="#F59AC0" stroke="${OLc}" stroke-width="5"/><circle cx="44" cy="-50" r="18" fill="#F59AC0" stroke="${OLc}" stroke-width="5"/>
   <text x="0" y="14" text-anchor="middle" font-family="Barlow Condensed" font-weight="500" font-size="44" fill="${OLc}">6:40</text></g>`;
  if(ring)for(const a of[-1,1])s+=`<path d="M${740+a*85} 1090 q${a*16} 30 0 60 M${740+a*105} 1075 q${a*22} 45 0 90" stroke="${OLc}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${0.6+0.4*Math.sin(t*40)}"/>`;
  // the tote waits on a chair
  s+=`<rect x="880" y="1250" width="160" height="22" rx="8" fill="#C99A6E" stroke="${OLc}" stroke-width="5"/><path d="M895 1272 V1400 M1025 1272 V1400" stroke="${OLc}" stroke-width="8"/>`;
  s+=put(toteDoodle(),960,1252,0,0.95);
  return s}
 // ---------- beats 2-3: packing close-up ----------
 function packing(t){let s=`<rect x="0" y="470" width="1080" height="980" fill="#FBE3D2"/><rect x="0" y="1400" width="1080" height="520" fill="#E9C9A5"/>`;
  for(let i=0;i<8;i++)s+=`<path d="M0 ${1440+i*60} H1080" stroke="#D9B48C" stroke-width="3"/>`;
  s+=`<polygon points="760,470 1080,470 1080,1400 900,1400" fill="#FFE8B0" opacity=".45"/><rect x="120" y="640" width="200" height="150" rx="8" fill="#fff" stroke="${OLc}" stroke-width="5"/><path d="M150 760 l40 -50 l30 30 l30 -45 l40 65z" fill="#9EC9F5"/>`;
  const open=kf(t,[[7.5,0],[7.9,1],[9.8,1],[10.1,0]]),zx=kf(t,[[7.5,-120],[7.9,120],[9.8,120],[10.1,-120]]);
  const pat=t>10.15&&t<10.5?1+0.04*Math.sin((t-10.15)*40):1;
  const layer={in:'',pocket:'',side:'',air:''};
  for(const id in IT){const [x,y,r,sc]=at(id,t),it=IT[id],start=it.k[1][0],end=it.k[it.k.length-1][0];
   const svg=put(it.svg(),x,y,r,sc*(id==='racket'||id.startsWith('b')?1:1));
   // on the floor or flying: drawn in front; going into the bag: drawn in its layer
   if(t<start)layer.air+=svg;else if(t>=end-0.25||(it.layer!=='pocket'&&it.layer!=='side'&&y>BY-215*BS))layer[it.layer]+=svg;else layer.air+=svg}
  // the bag: inside items, body, racket in its pocket, pocket panel, bottle, side pocket, zipper
  s+=`<g transform="translate(${BX},${BY}) scale(${BS},${BS*pat})">${handles}</g>`;
  s+=layer.in;
  s+=`<g transform="translate(${BX},${BY}) scale(${BS},${BS*pat})">${toteBody()}</g>`+layer.pocket;
  s+=`<g transform="translate(${BX},${BY}) scale(${BS},${BS*pat})">${pocket}</g>`+layer.side;
  s+=`<g transform="translate(${BX},${BY}) scale(${BS},${BS*pat})">${sidePocket}${zipper(open,zx)}</g>`;
  // Pip
  const px=300,py=1400,ps=1.2,st={who:'pip',side:1,noRacket:true,expr:'happy'};
  let hand=[118,-40];const c=CARRY.find(([a,b])=>t>=a-0.25&&t<b);
  if(c){const [x,y]=at(c[2],cl(t,c[0],c[1]));hand=[(x-px)/ps,(y-py)/ps];if(t<c[0])hand=[lerp(118,hand[0],(t-c[0]+0.25)/0.25),lerp(-40,hand[1],(t-c[0]+0.25)/0.25)]}
  if(t>7.45&&t<7.95||t>9.75&&t<10.15){const z=bag(zx,-190);hand=[(z[0]-px)/ps,(z[1]-py)/ps]}
  if(t>10.15&&t<10.5){const z=bag(-60,-150+10*Math.sin((t-10.15)*40));hand=[(z[0]-px)/ps,(z[1]-py)/ps]}
  st.hand=hand;st.lx=8;st.ly=4;
  if(t<3.9)st.expr='neutral';
  s+=figAt(st,px,py,ps)+layer.air;
  if(t>10.25&&t<10.6)s+=sparkle(BX+150,BY-300,t,1);
  return s}

 const W0=10.8,END=15.0;
 // ---------- beat 4: the walk ----------
 function walk(t){const u=(t-W0)/(END-W0);let s=`<defs><linearGradient id="sk5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB59C"/><stop offset="1" stop-color="#FFF0CF"/></linearGradient></defs><rect x="0" y="470" width="1080" height="1450" fill="url(#sk5)"/>`;
  s+=`<circle cx="760" cy="${1130-40*u}" r="120" fill="#FFD9A0" opacity=".6"/><circle cx="760" cy="${1130-40*u}" r="80" fill="#FFB347"/>`;
  s+=`<path d="M0 1180 q140 -90 300 -30 q160 -100 330 -10 q170 -80 450 -20 V1300 H0z" fill="#F4C7A6"/><rect x="0" y="1290" width="1080" height="70" fill="#B8D99A"/><rect x="0" y="1360" width="1080" height="560" fill="#E2D6C8"/><path d="M0 1365 H1080" stroke="${OLc}" stroke-width="5"/>`;
  for(let i=0;i<6;i++){const x=((i*230-u*260)%1380+1380)%1380-150;s+=`<path d="M${x} 1500 h120" stroke="#CDBFAF" stroke-width="8" stroke-linecap="round"/>`}
  const tree=x=>`<g transform="translate(${x},1300)"><path d="M0 0 q-6 -150 8 -260" stroke="#9A7A55" stroke-width="16" fill="none" stroke-linecap="round"/><g transform="translate(8,-260)"><path d="M0 0 q-70 -30 -120 20 M0 0 q60 -40 120 0 M0 0 q-30 -60 -90 -60 M0 0 q40 -60 90 -50" stroke="#4E9E5A" stroke-width="20" fill="none" stroke-linecap="round"/></g></g>`;
  s+=tree(170-u*120)+tree(1000-u*120);
  // the court fence comes into view at the end
  s+=`<g opacity="${cl((u-0.45)*2.5,0,1)}"><rect x="${1100-u*260}" y="1060" width="400" height="230" fill="none" stroke="${OLc}" stroke-width="6"/>${[0,1,2,3].map(i=>`<path d="M${1100-u*260+i*100} 1060 V1290" stroke="${OLc}" stroke-width="5"/>`).join('')}<rect x="${1120-u*260}" y="1100" width="230" height="60" rx="8" fill="#2F7BD8" stroke="${OLc}" stroke-width="5"/><text x="${1235-u*260}" y="1144" text-anchor="middle" font-family="Barlow Condensed" font-weight="500" font-size="38" fill="#fff">PICKLEBALL</text></g>`;
  for(let i=0;i<2;i++){const bx=(300+i*280+u*400)%1080,by=760+i*60+10*Math.sin(t*8+i);s+=`<path d="M${bx-18} ${by} q9 -10 18 0 q9 -10 18 0" stroke="${OLc}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
  const x=lerp(-160,1240,u),bob=Math.abs(Math.sin(t*9))*14,st={who:'pip',side:1,noRacket:true,expr:'happy',lx:10,tilt:4*Math.sin(t*9)};
  st.hand=[118+16*Math.sin(t*9),-40];st.off=[-132,-34];
  st.over=`<path d="M92 -150 L-118 -58" stroke="#24305A" stroke-width="9"/>`+put(toteDoodle(),-128,30,8*Math.sin(t*9+1),0.75);
  s+=figAt(st,x,1440-bob,1.15);
  for(let i=0;i<2;i++){const k=((t*0.8+i*0.5)%1);s+=`<text x="${x+90+k*40}" y="${1180-k*120}" font-family="Patrick Hand" font-size="${44+k*10}" fill="${OLc}" opacity="${(1-k).toFixed(2)}">♪</text>`}
  return s}
 // ---------- beats 5-6: sunrise court ----------
 const TOTE_Z=8.4,TXC=0;
 function court(t){let s=frontCourt('sunrise');const items=[];
  const pipX=kf(t,[[14.6,-6.2],[15.5,-2.3]]),walking=t<15.5;
  const ps={who:'pip',side:1,X:pipX,Z:7.2,expr:'happy',lx:10,ly:0,noRacket:true,hand:[118,-40]};
  if(walking){ps.lift=0.1*Math.abs(Math.sin(t*9));ps.tilt=4*Math.sin(t*9)}
  // tote: crossbody until 15.6, then set down between them
  const totePos=P(TXC,0,TOTE_Z),tk=TOTE_Z;
  const setDown=kf(t,[[15.6,0],[15.95,1]]);
  if(setDown<=0)ps.over=`<path d="M92 -150 L-118 -58" stroke="#24305A" stroke-width="9"/>`+put(toteDoodle(),-128,30,0,0.75);
  // Ribbit: half asleep at the net side, racket in his right hand
  const rs={who:'ribbit',side:1,X:2.3,Z:7.2,expr:'sleepy',hand:[118,-50],rk:10,lx:-8};
  rs.sy=1+0.02*Math.sin(t*3);
  if(t>14.8&&t<15.6){rs.expr='tired';rs.sy=1.05} // big yawn
  // bottle: out of the main compartment, offered, taken, drunk
  let bottleAt=null,bottleR=0;
  const pH=kf(t,[[15.95,[118,-40]],[16.15,[190,-10]],[16.45,[150,-40]],[16.75,[230,-90]],[17.0,[230,-90]],[17.2,[118,-40]],[17.35,[190,-10]],[17.7,[130,-80]],[18.0,[170,-60]],[19.6,[170,-60]]]);
  ps.hand=pH;
  if(t>=16.15&&t<16.95){const p=P(pipX,0,7.2),k=p.k/CS;bottleAt=[p.x+pH[0]*k,p.y+pH[1]*k];bottleR=0}
  const rOff=kf(t,[[16.6,[-132,-34]],[16.85,[-210,-90]],[17.05,[-210,-90]],[17.35,[-40,-160]],[17.8,[-40,-160]],[18.0,[-140,-50]]]);
  rs.off=rOff;
  if(t>=16.95){const p=P(2.3,0,7.2),k=p.k/CS;bottleAt=[p.x+rOff[0]*k,p.y+rOff[1]*k];bottleR=t>17.35&&t<17.8?-120:0}
  if(t>16.5)rs.expr='shock'; if(t>16.95)rs.expr='happy'; if(t>17.35&&t<17.8)rs.expr='sleepy';if(t>=17.8)rs.expr='hype';
  rs.lx=t>16.4?-14:-8;
  // racket out of the front pocket into Pip's hand
  let flyRacket='';
  if(t>=17.35&&t<17.7){const a=P(TXC,0,TOTE_Z),k=a.k/90*0.9,from=[a.x-30*k,a.y-110*k],p=P(pipX,0,7.2),pk=p.k/CS,to=[p.x+pH[0]*pk,p.y+pH[1]*pk],u=eio((t-17.35)/0.35);
   flyRacket=put(racketDoodle(RCOL.pip),lerp(from[0],to[0],u),lerp(from[1],to[1],u)-40*Math.sin(u*Math.PI),lerp(150,10,u),0.82*pk)}
  if(t>=17.7){ps.noRacket=false;ps.rk=kf(t,[[17.7,10],[18.0,60],[19.6,60]])}
  if(t>=17.7){rs.hand=kf(t,[[17.7,[118,-50]],[18.0,[-120,-50]],[19.6,[-120,-50]]]);rs.rk=kf(t,[[17.7,10],[18.0,-60],[19.6,-60]])}
  if(t>=15.6&&t<17.0)ps.lx=12;
  if(t>=18.0){ps.lx=0;rs.lx=0;ps.expr='happy'}
  // the tote on the ground (pocket racket shown until she takes it)
  if(setDown>0){const p=P(lerp(pipX-1.4,TXC,setDown),lerp(0.6,0,setDown),TOTE_Z),k=p.k/90*0.9;
   items.push({Z:TOTE_Z,svg:put((t<17.35?`<g transform="translate(-40,-128) rotate(180) scale(.6)">${racketDoodle(RCOL.pip)}</g>`:'')+toteDoodle(),p.x,p.y,0,k)})}
  items.push({Z:7.19,svg:frontChar(ps)},{Z:7.2,svg:frontChar(rs)});
  items.sort((a,b)=>b.Z-a.Z);s+=items.map(i=>i.svg).join('');
  if(bottleAt)s+=put(bottle('#FFE08A'),bottleAt[0],bottleAt[1]+30,bottleR,0.55);
  s+=flyRacket;
  if(t>=18.0&&t<18.6){const h1=racketHead(ps),h2=racketHead(rs),p={x:(h1.x+h2.x)/2,y:(h1.y+h2.y)/2},u=(t-18.0)/0.6;s+=burst(p.x,p.y,u,'#F5B800')+sparkle(p.x,p.y,t,1.4*(1-u)+0.4)}
  if(t>17.0&&t<17.6){const p=P(2.3,0,7.2);s+=sparkle(p.x-60,p.y-330,t,0.9)}
  return `<g transform="translate(540,1250) scale(1.22) translate(-540,-1250)">${s+frontNet()}</g>`}
 function scene(t){if(t<3.4)return bedroom(t);if(t<W0)return packing(t);return walk(t)}
 function dip(t){for(const c of[3.4,W0]){const d=Math.abs(t-c);if(d<0.12)return 1-d/0.12}return 0}
 return{scene,dip}})();
