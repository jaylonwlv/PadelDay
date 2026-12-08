// v3 kit: the "TV angle" seen from the net. Pip & Ribbit face the camera; the back glass is behind them.
// World metres: X across (-5..5), Y up, Z from the net (0) to the back glass (10). Loads after v2/anim.js.
const CAM={F:1100,Z:-3,H:2.6,CY:1050};
function P(X,Y,Z){const k=CAM.F/(Z-CAM.Z);return{x:540+X*k,y:CAM.CY+(CAM.H-Y)*k,k}}
const pts=a=>a.map(p=>{const q=P(...p);return q.x.toFixed(1)+','+q.y.toFixed(1)}).join(' ');
function kf(t,k,e=eio){if(t<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++){const[a,va]=k[i],[b,vb]=k[i+1];if(t<b){const s=e((t-a)/(b-a));return Array.isArray(va)?va.map((v,j)=>lerp(v,vb[j],s)):lerp(va,vb,s)}}return k[k.length-1][1]}
function mesh(poly,clip){let s='';for(let i=-30;i<30;i++)s+=`<path d="M${i*40} 400 l700 1400 M${i*40+700} 400 l-700 1400" stroke="#2C3E50" stroke-width="1.6" opacity=".35"/>`;
 return `<clipPath id="${clip}"><polygon points="${poly}"/></clipPath><g clip-path="url(#${clip})">${s}</g><polygon points="${poly}" fill="none" stroke="#2C3E50" stroke-width="5"/>`}
function frontCourt(tod){let s='';const SK={day:['#9FD6FF','#E9F7FF'],sunrise:['#FFB59C','#FFF0CF']}[tod||'day'];
 s+=`<defs><linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SK[0]}"/><stop offset="1" stop-color="${SK[1]}"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sky3)"/>`;
 // distance: a palm and the club roof line behind the court
 s+=`<path d="M0 905 h1080 v40 H0z" fill="#CFE6C8"/><g transform="translate(880,700)"><path d="M0 0 q-8 120 6 230" stroke="#9A7A55" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M0 0 q-70 -30 -120 20 M0 0 q60 -40 120 0 M0 0 q-30 -60 -90 -60 M0 0 q40 -60 90 -50 M0 0 q-10 40 -60 70" stroke="#4E9E5A" stroke-width="20" fill="none" stroke-linecap="round"/></g>`;
 s+=tod==='sunrise'?`<g transform="translate(250,890)"><circle r="80" fill="#FFD9A0" opacity=".6"/><circle r="52" fill="#FFB347"/></g>`:`<g transform="translate(250,780)"><circle r="44" fill="#FFF3B0"/><circle r="30" fill="#FFE45C"/></g>`;
 // floor
 s+=`<polygon points="${pts([[-5,0,10],[5,0,10],[5,0,0.2],[-5,0,0.2]])}" fill="#2F7BD8"/>`;
 s+=`<polygon points="${pts([[-5,0,10],[5,0,10],[5,0,9.2],[-5,0,9.2]])}" fill="rgba(0,0,0,.06)"/>`;
 const ln=(a,b)=>{const p=P(...a),q=P(...b);return `<path d="M${p.x} ${p.y} L${q.x} ${q.y}" stroke="#fff" stroke-width="${(0.05*(p.k+q.k)/2).toFixed(1)}" stroke-linecap="butt"/>`};
 s+=ln([-5,0,6.95],[5,0,6.95])+ln([0,0,0.2],[0,0,6.95]);
 // back wall: glass to 3m, fence 3m-4m
 s+=mesh(pts([[-5,3,10],[5,3,10],[5,4,10],[-5,4,10]]),'bf');
 s+=`<polygon points="${pts([[-5,0,10],[5,0,10],[5,3,10],[-5,3,10]])}" fill="#DDF1FF" opacity=".55"/>`;
 for(let x=-5;x<=5;x+=2){const a=P(x,0,10),b=P(x,4,10);s+=`<path d="M${a.x} ${a.y} L${b.x} ${b.y}" stroke="#2C3E50" stroke-width="7"/>`}
 for(const x of[-3.6,0.4]){const a=P(x,2.6,10),b=P(x+1.1,1.5,10);s+=`<path d="M${a.x} ${a.y} L${b.x} ${b.y}" stroke="#fff" stroke-width="6" opacity=".7" stroke-linecap="round"/>`}
 const g3=P(-5,3,10),g3r=P(5,3,10);s+=`<path d="M${g3.x} ${g3.y} H${g3r.x}" stroke="#2C3E50" stroke-width="6"/>`;
 // side walls: glass 3m (Z 10-8), glass 2m (Z 8-6), fence beyond
 for(const sx of[-5,5]){
  s+=mesh(pts([[sx,3,10],[sx,3,8],[sx,4,8],[sx,4,10]]),'sf'+sx)+mesh(pts([[sx,2,8],[sx,2,6],[sx,3,6],[sx,3,8]]),'sg'+sx)+mesh(pts([[sx,0,6],[sx,0,0.2],[sx,3,0.2],[sx,3,6]]),'sh'+sx);
  s+=`<polygon points="${pts([[sx,0,10],[sx,0,8],[sx,3,8],[sx,3,10]])}" fill="#DDF1FF" opacity=".5" stroke="#2C3E50" stroke-width="5"/>`;
  s+=`<polygon points="${pts([[sx,0,8],[sx,0,6],[sx,2,6],[sx,2,8]])}" fill="#DDF1FF" opacity=".5" stroke="#2C3E50" stroke-width="5"/>`;
 }
 return s}
function frontNet(){const a=P(-5,0.92,0),b=P(5,0.92,0),c=P(0,0.88,0),f=P(0,0,0);let m='';
 for(let i=-14;i<=14;i++){const x=540+i*42;m+=`<path d="M${x} ${c.y} V1920" stroke="#1D2633" stroke-width="2.5" opacity=".55"/>`}
 for(let y=c.y+40;y<1920;y+=40)m+=`<path d="M0 ${y} H1080" stroke="#1D2633" stroke-width="2.5" opacity=".55"/>`;
 return `${m}<path d="M${a.x} ${a.y} Q540 ${c.y+8} ${b.x} ${b.y}" stroke="#fff" stroke-width="26" fill="none"/><path d="M${a.x} ${a.y} Q540 ${c.y+8} ${b.x} ${b.y}" stroke="#1D2633" stroke-width="3" fill="none" transform="translate(0,14)"/>`}
// ---- characters ----
// st: {who,X,Z,tilt,lift,sx,sy,expr,lx,ly,hand:[x,y],rk (racket rot),off:[x,y]|null,side}
var CS=74; // character units per metre (cartoon scale)
const RCOL={pip:'#7CC4FF',ribbit:'#FF9F43'};
function figAt(st,x,y,s){const fn=st.who==='pip'?pip:ribbit,side=st.side,shY=st.who==='pip'?-62:-60;
 const sh=[side*102,shY],os=[-side*102,shY],h=st.hand,o=st.off||[-side*132,-34];
 const arm=(a,b)=>`<path d="M${a[0]} ${a[1]} Q${(a[0]+b[0])/2+side*4} ${(a[1]+b[1])/2+12} ${b[0]} ${b[1]}" stroke="${OLc}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 const body=fn(st.expr,{arms:false,lx:st.lx||0,ly:st.ly||0});
 const racket=st.noRacket?'':`<g transform="translate(${h[0]},${h[1]}) rotate(${st.rk}) scale(.82)">${(window.RACKET_FN||racketDoodle)(RCOL[st.who])}</g>`;
 const hand=`<circle cx="${h[0]}" cy="${h[1]}" r="9" fill="${BODY[st.who]}" stroke="${OLc}" stroke-width="3.5"/>`;
 const offh=`<circle cx="${o[0]}" cy="${o[1]}" r="8" fill="${BODY[st.who]}" stroke="${OLc}" stroke-width="3.5"/>`;
 return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${st.tilt||0}) scale(${(s*(st.sx||1)).toFixed(3)},${(s*(st.sy||1)).toFixed(3)})">${st.under||''}${body}${st.over||''}${arm(os,o)}${offh}${arm(sh,h)}${racket}${hand}</g>`}
function frontChar(st){const p=P(st.X,0,st.Z);return figAt(st,p.x,p.y-(st.lift||0)*p.k,p.k/CS)}
function charHead(st){const p=P(st.X,0,st.Z),s=p.k/CS,hy=st.who==='pip'?-190:-215,a=(st.tilt||0)*Math.PI/180;return{x:p.x+Math.sin(a)*-hy*s,y:p.y-(st.lift||0)*p.k+Math.cos(a)*hy*s,s}}
// ---- ball in 3D: waypoints {t,X,Y,Z,h,k} with k = bounce|glass|sideglass|hit|plop ----
function ball3(path,t){if(t<path[0].t||t>path[path.length-1].t)return null;for(let i=0;i<path.length-1;i++){const a=path[i],b=path[i+1];if(t<=b.t){const u=(t-a.t)/(b.t-a.t);return{X:lerp(a.X,b.X,u),Y:lerp(a.Y,b.Y,u)+(a.h||0)*4*u*(1-u),Z:lerp(a.Z,b.Z,u)}}}return null}
const BR=0.22;
function ballFx(path,t){let s='';for(const w of path){const d=t-w.t;if(d<0)continue;const p=P(w.X,w.Y,w.Z);
 if(w.k==='glass'&&d<0.45){const u=d/0.45;for(const j of[0,1]){const r=(0.15+0.7*u+j*0.2)*p.k;s+=`<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="none" stroke="#fff" stroke-width="${6*(1-u)+1}" opacity="${(1-u)*(j?0.5:0.9)}"/>`}}
 if(w.k==='sideglass'&&d<0.45){const u=d/0.45,r=(0.15+0.6*u)*p.k;s+=`<ellipse cx="${p.x}" cy="${p.y}" rx="${r*0.35}" ry="${r}" fill="none" stroke="#fff" stroke-width="${6*(1-u)+1}" opacity="${1-u}"/>`}
 if(w.k==='bounce'&&d<0.35){const u=d/0.35,r=(0.15+0.5*u)*p.k;s+=`<ellipse cx="${p.x}" cy="${p.y}" rx="${r}" ry="${r*0.28}" fill="none" stroke="#fff" stroke-width="${4*(1-u)+1}" opacity="${1-u}"/>`}
 if(w.k==='hit'&&d<0.2)s+=burst(p.x,p.y,d/0.2)}return s}
function ballAt(path,t){const q=ball3(path,t);if(!q)return null;const p=P(q.X,q.Y,q.Z),sh=P(q.X,0,q.Z);let sq=1;for(const w of path)if(w.k==='bounce'&&Math.abs(t-w.t)<0.04)sq=1.3;
 const r=BR*p.k;let s=`<ellipse cx="${sh.x}" cy="${sh.y}" rx="${r*1.1*(1-Math.min(q.Y,2)/4)}" ry="${r*0.3}" fill="rgba(0,0,0,.18)"/>`;
 for(let k=4;k>=1;k--){const o=ball3(path,t-k*0.022);if(o){const pp=P(o.X,o.Y,o.Z);s+=`<circle cx="${pp.x}" cy="${pp.y}" r="${BR*pp.k*(1-k*0.15)}" fill="#E8F65C" opacity="${(0.22*(5-k)/4).toFixed(2)}"/>`}}
 s+=(window.BALL_FN||ballSvg)(p.x,p.y,r/18,sq);return{Z:q.Z,svg:s,x:p.x,y:p.y}}
function speedLines(x,y,dir,s,op){let o='';for(let i=0;i<3;i++)o+=`<path d="M${x-dir*(40+i*8)*s} ${y+(i-1)*30*s} h${-dir*60*s}" stroke="${OLc}" stroke-width="4" stroke-linecap="round" opacity="${op}"/>`;return o}
function racketHead(st){const p=P(st.X,0,st.Z),s=p.k/CS,a=(st.rk)*Math.PI/180,h=st.hand,lx=h[0]+Math.sin(a)*92,ly=h[1]-Math.cos(a)*92,t=(st.tilt||0)*Math.PI/180,X=lx*s*(st.sx||1),Y=ly*s*(st.sy||1);
 return{x:p.x+X*Math.cos(t)-Y*Math.sin(t),y:p.y-(st.lift||0)*p.k+X*Math.sin(t)+Y*Math.cos(t)}}
