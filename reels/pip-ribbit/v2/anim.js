// Pip & Ribbit animation kit v2: padel court, rigged characters with rackets, ball physics, effects.
const FLOOR=1230, NETX=800, GLASSX=100, OLc="#2B2B2B";
const cl=(x,a,b)=>Math.min(Math.max(x,a),b), lerp=(a,b,s)=>a+(b-a)*s;
const ease=x=>1-Math.pow(1-cl(x,0,1),3);
const eio=x=>{x=cl(x,0,1);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
const backE=x=>{x=cl(x,0,1);const c=1.9,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function track(k,t){if(t<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++){const[a,va]=k[i],[b,vb]=k[i+1];if(t<b)return lerp(va,vb,eio((t-a)/(b-a)));}return k[k.length-1][1];}

// ---- swings: racket-arm angle (deg; 0 = right, -90 = up) around a contact time tc ----
const SW={
 fore:c=>[[c.tc-0.55,c.base??-60],[c.tc-0.22,150],[c.tc,c.ang],[c.tc+0.22,-120],[c.tc+0.75,c.base??-60]],
 smash:c=>[[c.tc-0.6,-60],[c.tc-0.22,-215],[c.tc,c.ang],[c.tc+0.2,15],[c.tc+0.7,-60]],
 back:c=>[[c.tc-0.55,-60],[c.tc-0.22,15],[c.tc,c.ang],[c.tc+0.2,235],[c.tc+0.7,300]],
 whiff:c=>[[c.tc-0.5,-60],[c.tc-0.2,150],[c.tc,c.ang],[c.tc+0.25,-10],[c.tc+0.7,-50]],
 serve:c=>[[c.tc-0.7,300],[c.tc-0.3,190],[c.tc,c.ang],[c.tc+0.25,-70],[c.tc+0.7,-60]],
};
function swingAng(t,cs,base){for(const c of cs){const k=SW[c.type](c);if(t>=k[0][0]&&t<=k[k.length-1][0])return track(k,t);}return base;}

// ---- rig ----
const SHO={pip:{R:[100,-64],L:[-102,-64]},ribbit:{R:[100,-60],L:[-102,-60]}};
const BODY={pip:"#F9C3D8",ribbit:"#CFEA6A"};
const ARM=48,RK=112;
function rig(o){return Object.assign({sc:1.05,sx:1,sy:1,rot:0,expr:'neutral',theta:-60,racket:true,offT:120,item:null,itemAng:0,y:FLOOR},o)}
function sho(st,side){const s=SHO[st.who][side];return[st.x+st.sc*st.sx*s[0],st.y+st.sc*st.sy*s[1]]}
const dirv=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
// the racket never goes through the floor: flatten the angle so the head skims it
function effT(st){const[sx,sy]=sho(st,'R'),L=st.sc*(ARM+RK),d=dirv(st.theta),lim=FLOOR-16;
 if(sy+L*d[1]<=lim)return st.theta;const s=cl((lim-sy)/L,-1,1),a=Math.asin(s)*180/Math.PI;return d[0]>=0?a:180-a}
function handPos(st){const[sx,sy]=sho(st,'R'),d=dirv(effT(st));return[sx+st.sc*ARM*d[0],sy+st.sc*ARM*d[1]]}
function headPos(st){const[sx,sy]=sho(st,'R'),d=dirv(effT(st));return[sx+st.sc*(ARM+RK)*d[0],sy+st.sc*(ARM+RK)*d[1]]}
function offHand(st){if(st.offPos)return st.offPos;const[sx,sy]=sho(st,'L'),d=dirv(st.offT);return[sx+st.sc*ARM*d[0],sy+st.sc*ARM*d[1]]}
function armPath(x1,y1,x2,y2,st){const mx=(x1+x2)/2,my=(y1+y2)/2+7*st.sc;
 return `<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" stroke="${OLc}" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="${9*st.sc}" fill="${BODY[st.who]}" stroke="${OLc}" stroke-width="4"/>`}
function bottleSvg(x,y,sc,ang){return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${sc})"><rect x="-12" y="-52" width="24" height="56" rx="8" fill="#BFE4FF" stroke="${OLc}" stroke-width="3.5"/><rect x="-7" y="-64" width="14" height="14" rx="3" fill="#F59AC0" stroke="${OLc}" stroke-width="3"/></g>`}
function ballSvg(x,y,s=1,sq=1){return `<g transform="translate(${x},${y}) scale(${s*sq},${s/sq})"><circle r="18" fill="#E8F65C" stroke="${OLc}" stroke-width="3.5"/><path d="M-12 -13 q11 13 0 26 M12 -13 q-11 13 0 26" stroke="#fff" stroke-width="3" fill="none"/></g>`}
function racketAt(x,y,rot,sc,col){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">${racketDoodle(col)}</g>`}
function drawRig(st){const fn=st.who==='pip'?pip:ribbit;let s='';
 const[lx,ly]=sho(st,'L'),[ox,oy]=offHand(st),[rx,ry]=sho(st,'R'),[hx,hy]=handPos(st);
 s+=`<g transform="translate(${st.x},${st.y}) rotate(${st.rot}) scale(${st.sc*st.sx},${st.sc*st.sy})">${fn(st.expr,{arms:false})}</g>`;
 if(st.item==='finger') s+=`<rect x="${ox-6.5*st.sc}" y="${oy-44*st.sc}" width="${13*st.sc}" height="${40*st.sc}" rx="${6.5*st.sc}" fill="${BODY[st.who]}" stroke="${OLc}" stroke-width="3.5"/>`;
 if(st.item==='bottle') s+=bottleSvg(ox,oy,st.sc,st.itemAng);
 if(st.offArm!==false) s+=armPath(lx,ly,ox,oy,st);
 if(st.item==='ball') s+=ballSvg(ox,oy-12*st.sc);
 if(st.racket) s+=racketAt(hx,hy,effT(st)+90,st.sc,st.rc);
 if(st.rArm!==false) s+=armPath(rx,ry,hx,hy,st);
 return s;}

// ---- ball ----
function mkPath(ws){return ws.map(w=>w.pt?Object.assign({},w,{x:w.pt[0],y:w.pt[1]}):w)}
function ballPos(p,t){if(t<p[0].t||t>p[p.length-1].t)return null;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];if(t<=b.t){const s=(t-a.t)/(b.t-a.t);return{x:lerp(a.x,b.x,s),y:lerp(a.y,b.y,s)-(a.h||0)*4*s*(1-s)}}}return null}
function burst(x,y,p,col='#fff'){let s='';for(let k=0;k<7;k++){const a=k/7*Math.PI*2+0.3,r1=16+22*p,r2=30+40*p;s+=`<path d="M${x+Math.cos(a)*r1} ${y+Math.sin(a)*r1} L${x+Math.cos(a)*r2} ${y+Math.sin(a)*r2}" stroke="${col==='#fff'?OLc:col}" stroke-width="4" stroke-linecap="round" opacity="${1-p}"/>`}return s}
function ripple(x,y,p){let s='';for(const k of[0,1]){const r=14+50*p+k*18;s+=`<path d="M${x} ${y-r} A${r} ${r} 0 0 1 ${x} ${y+r}" stroke="#fff" stroke-width="5" fill="none" opacity="${(1-p)*(k?0.6:1)}"/>`}return s}
function drawBalls(paths,t,dark){let s='';for(const p of paths){
  for(const w of p){const dt=t-w.t;if(w.k==='glass'&&dt>=0&&dt<0.35)s+=ripple(w.x,w.y,dt/0.35);if(w.k==='hit'&&dt>=0&&dt<0.2)s+=burst(w.x,w.y,dt/0.2);if(w.k==='bonk'&&dt>=0&&dt<0.3)s+=burst(w.x,w.y,dt/0.3,'#F5B800');}
  const q=ballPos(p,t);if(!q)continue;
  let sq=1;for(const w of p)if(w.k==='bounce'&&Math.abs(t-w.t)<0.05)sq=1.35;
  const hg=cl((FLOOR-q.y)/600,0,1);s+=`<ellipse cx="${q.x}" cy="${FLOOR+8}" rx="${17*(1-0.6*hg)}" ry="${5*(1-0.6*hg)}" fill="rgba(0,0,0,${dark?.3:.16})"/>`;
  for(let k=3;k>=1;k--){const r=ballPos(p,t-k*0.025);if(r)s+=`<circle cx="${r.x}" cy="${r.y}" r="${15-k*3}" fill="#E8F65C" opacity="${(0.2*(4-k)/3).toFixed(2)}"/>`}
  s+=ballSvg(q.x,q.y,1,sq);}
 return s;}

// ---- effects ----
function sparkle(x,y,t,s=1){const k=0.7+0.3*Math.sin(t*12);return `<path transform="translate(${x},${y}) scale(${s*k})" d="M0 -16 Q3 -3 16 0 Q3 3 0 16 Q-3 3 -16 0 Q-3 -3 0 -16Z" fill="#FFE45C" stroke="${OLc}" stroke-width="3"/>`}
function zzz(x,y,t,col='#8A90B0'){let s='';for(let k=0;k<3;k++){const z=((t*0.55+k/3)%1);s+=`<text x="${x+z*60}" y="${y-z*150}" font-family="Patrick Hand" font-size="${36+z*26}" fill="${col}" opacity="${(1-z).toFixed(2)}">z</text>`}return s}
function sweat(x,y,t){const d=(t*1.6)%1;return `<path d="M${x} ${y+d*30} q8 13 0 22 q-8 -9 0 -22z" fill="#7CC4FF" stroke="${OLc}" stroke-width="3" opacity="${(1-d).toFixed(2)}"/>`}
function dizzyStars(x,y,t){let s='';for(let k=0;k<3;k++){const a=t*5+k*2.09;s+=sparkle(x+Math.cos(a)*70,y+Math.sin(a)*18,t+k,0.7)}return s}
function label(lb,u){const p=backE((u-lb.at)/0.3);if(p<=0)return '';return `<g transform="translate(${lb.x},${lb.y}) scale(${p}) translate(${-lb.x},${-lb.y})"><text x="${lb.x}" y="${lb.y}" text-anchor="middle" font-family="Patrick Hand" font-size="${lb.size||46}" fill="#222">${lb.text}</text></g>`}

// ---- the court (fixed frame) ----
const SKY={day:['#A9DBFF','#E6F5FF'],sunset:['#FF9B7B','#FFD7A1'],night:['#1A1F3A','#2C335C'],late:['#0F1228','#1C2142'],sunrise:['#FFB59C','#FFEFC6']};
function court(tod,u){const dark=tod==='night'||tod==='late',[c1,c2]=SKY[tod];
 let s=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><clipPath id="fc"><rect x="0" y="640" width="1080" height="${FLOOR-640}"/></clipPath></defs>`;
 s+=`<rect x="0" y="470" width="1080" height="${FLOOR-470}" fill="url(#sky)"/>`;
 if(dark)for(let i=0;i<16;i++)s+=`<circle cx="${(i*173)%1040+30}" cy="${500+((i*97)%120)}" r="${2+(i%3)}" fill="#fff" opacity="${(0.45+0.4*Math.sin(u*3+i)).toFixed(2)}"/>`;
 if(tod==='day')s+=`<circle cx="700" cy="560" r="40" fill="#FFE27A" stroke="${OLc}" stroke-width="4"/>`;
 if(tod==='sunset')s+=`<circle cx="640" cy="${600+u*14}" r="62" fill="#FF8A5B" stroke="${OLc}" stroke-width="4"/>`;
 if(tod==='night')s+=`<circle cx="680" cy="560" r="38" fill="#F4F1DC" stroke="${OLc}" stroke-width="4"/><circle cx="698" cy="548" r="32" fill="${c1}"/>`;
 if(tod==='late')s+=`<circle cx="420" cy="540" r="38" fill="#F4F1DC" stroke="${OLc}" stroke-width="4"/><circle cx="438" cy="528" r="32" fill="${c1}"/>`;
 if(tod==='sunrise')s+=`<circle cx="700" cy="${660-u*24}" r="60" fill="#FFD36E" stroke="${OLc}" stroke-width="4"/>`;
 let mesh='';for(let x=-640;x<1100;x+=46)mesh+=`M${x} 640 L${x+590} ${FLOOR} M${x+590} 640 L${x} ${FLOOR} `;
 s+=`<path d="${mesh}" stroke="${dark?'rgba(200,210,255,.16)':'rgba(50,60,80,.20)'}" stroke-width="2.5" clip-path="url(#fc)"/>`;
 s+=`<rect x="0" y="632" width="1080" height="10" fill="#5B6170"/>`;
 for(const x of[200,460,720])s+=`<rect x="${x-5}" y="590" width="10" height="${FLOOR-590}" fill="#5B6170"/>`;
 for(const x of[200,720]){s+=`<rect x="${x-34}" y="572" width="68" height="28" rx="8" fill="${dark?'#FFF3A8':'#3A3F58'}" stroke="${OLc}" stroke-width="4"/>`;if(dark)s+=`<path d="M${x-28} 600 L${x-180} ${FLOOR} L${x+180} ${FLOOR} L${x+28} 600Z" fill="#FFF3A8" opacity=".14"/>`}
 s+=`<rect x="0" y="${FLOOR}" width="1080" height="700" fill="${dark?'#22426B':'#3E82CC'}"/>`;
 s+=`<path d="M0 ${FLOOR+120} L1080 ${FLOOR+120} M460 ${FLOOR} L430 ${FLOOR+120}" stroke="#fff" stroke-width="7" opacity=".85"/>`;
 s+=`<path d="M0 ${FLOOR} L1080 ${FLOOR}" stroke="${OLc}" stroke-width="5"/>`;
 // back glass wall: the padel tell
 s+=`<rect x="30" y="700" width="${GLASSX-30}" height="${FLOOR-700}" fill="${dark?'rgba(150,180,230,.28)':'rgba(205,235,255,.7)'}" stroke="#6E7B92" stroke-width="5"/>`;
 s+=`<path d="M44 760 L84 720 M44 820 L84 780 M44 1000 L84 960" stroke="#fff" stroke-width="5" opacity=".8" stroke-linecap="round"/>`;
 // net
 let nm='';for(let y=FLOOR-112;y<FLOOR;y+=14)nm+=`M${NETX+7} ${y} L${NETX+70} ${y+6} `;for(let x=NETX+14;x<NETX+70;x+=14)nm+=`M${x} ${FLOOR-114} L${x} ${FLOOR} `;
 s+=`<path d="${nm}" stroke="${dark?'#9AA3C6':'#2B2B2B'}" stroke-width="2" opacity=".7"/><rect x="${NETX+7}" y="${FLOOR-124}" width="63" height="11" fill="#fff" stroke="${OLc}" stroke-width="3"/><rect x="${NETX-7}" y="${FLOOR-140}" width="14" height="140" rx="4" fill="#3A3A3A"/>`;
 return s;}

// ---- the checkered tote (racket pocket, main compartment, side bottle pocket) ----
function totePro(x,o={}){const sc=o.sc||1.35,N="#24305A";let ch='';for(let r=0;r<5;r++)for(let c=0;c<6;c++)if((r+c)%2)ch+=`<rect x="${-72+c*24}" y="${-96+r*19.2}" width="24" height="19.2" fill="#8E9DB8"/>`;
 return `<g transform="translate(${x},${FLOOR}) scale(${sc})"><ellipse cx="0" cy="3" rx="80" ry="8" fill="rgba(0,0,0,.14)"/>
  <path d="M-40 -96 C-40 -150 -6 -150 -6 -96 M6 -96 C6 -150 40 -150 40 -96" stroke="${N}" stroke-width="10" fill="none"/><path d="M-40 -96 C-40 -150 -6 -150 -6 -96 M6 -96 C6 -150 40 -150 40 -96" stroke="#F3EFE6" stroke-width="3.5" fill="none"/>
  ${o.inside||''}
  ${o.racket?`<g transform="translate(-50,-62) rotate(-40)"><rect x="-7" y="-72" width="14" height="56" rx="5" fill="#2B2B2B"/></g>`:''}
  ${o.bottle?bottleSvg(68,-56,0.62,0):''}
  <clipPath id="tcp"><rect x="-72" y="-96" width="144" height="96" rx="14"/></clipPath>
  <rect x="-72" y="-96" width="144" height="96" rx="14" fill="#B8D0EC"/><g clip-path="url(#tcp)">${ch}</g>
  <rect x="-72" y="-96" width="144" height="96" rx="14" fill="none" stroke="${N}" stroke-width="4.5"/>
  ${o.open?`<path d="M-62 -96 Q0 ${-96+16*o.open} 62 -96Z" fill="#3A4466" stroke="${N}" stroke-width="3"/>`:`<path d="M-60 -90 L60 -90" stroke="${N}" stroke-width="2.5" stroke-dasharray="4 3"/>`}
  <path d="M-46 -74 C-6 -84 30 -66 30 -40 C30 -14 2 -4 -22 -6 C-44 -8 -54 -26 -52 -46 C-50 -60 -56 -68 -46 -74Z" fill="#CFE0F3" stroke="${N}" stroke-width="3.5"/>
  <rect x="58" y="-62" width="22" height="54" rx="6" fill="#B8D0EC" stroke="${N}" stroke-width="3.5"/></g>`}
const TOTE_LOCAL=(x,lx,ly,sc=1.35)=>[x+lx*sc,FLOOR+ly*sc];
