const ENV=[0.00,0.00,0.00,0.00,0.00,0.00,1.00,1.00,1.00,1.00,0.64,0.44,1.00,1.00,1.00,1.00,1.00,0.99,1.00,1.00,0.64,0.50,0.49,1.00,0.83,0.79,1.00,1.00,1.00,1.00,1.00,1.00,1.00,1.00,1.00,1.00,1.00,1.00,1.00,1.00,1.00,1.00,1.00,0.50,0.18,0.17,0.18,0.99,1.00,0.95,0.93,0.93,0.70,0.48,1.00,1.00,1.00,1.00,1.00,1.00,1.00,0.65,0.36,0.31,0.43,0.29,0.23,0.20,0.13,0.14,0.11,0.11,0.31,0.36,0.31,0.14,0.12,0.11,0.12,0.16,0.17,0.18,0.19,0.18,0.18,0.21,0.19,0.19,0.18,0.23,0.18,0.11,0.01,0.15,0.45,0.87,0.68,1.00,0.99,0.78,0.50,0.38,0.38,0.14,0.01,0.24,0.21,0.09,0.05,0.71,1.00,0.91,0.78,0.44,0.20,0.03,0.00,0.04,0.12,1.00,1.00,1.00,0.78,0.50,0.24,0.19,0.25,0.59,0.25,0.62,0.61,0.50,0.54,0.48,0.21,0.03,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.10,0.30,0.77,0.88,0.68,0.74,0.76,0.51,0.52,0.52,0.38,0.33,0.18,0.08,0.69,1.00,1.00,0.95,0.56,0.19,0.04,0.03,0.25,0.88,0.84,0.26,0.32,0.38,0.22,0.21,0.09,0.01,0.02,0.02,0.00,0.02,0.71,0.56,0.39,0.08,0.55,1.00,0.88,0.63,0.55,0.57,0.33,0.01,0.09,0.14,0.81,0.83,0.76,0.63,0.45,0.12,0.21,0.08,0.18,0.71,0.44,0.39,0.32,0.11,0.01,0.00,0.00,0.01,0.01,0.01,0.01,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.37,0.96,0.67,0.47,0.11,0.11,0.06,0.58,1.00,1.00,1.00,1.00,1.00,1.00,0.92,0.49,0.37,0.05,0.26,0.19,0.75,0.71,0.64,0.64,0.61,0.57,0.22,0.09,0.06,0.08,0.24,0.73,0.68,0.69,0.47,0.34,0.88,0.78,0.50,0.32,0.41,0.27,0.24,0.24,0.06,0.43,0.50,0.29,0.16,0.01,0.16,0.56,0.61,0.46,0.27,0.21,0.21,0.18,0.06,0.01,0.01,0.01,0.01,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.02,0.08,0.02,0.26,0.92,0.81,0.67,0.45,0.27,0.06,0.24,0.67,1.00,0.86,0.77,0.58,0.14,0.05,0.12,0.82,0.84,0.38,0.17,0.85,0.51,0.06,0.18,0.05,0.77,0.88,0.62,0.14,0.02,0.01,0.00,0.16,0.37,0.74,0.42,0.28,0.46,0.54,0.33,0.11,0.02,0.47,0.83,0.70,0.57,0.48,0.58,0.69,0.55,0.46];
// ep09 meme remake "me after 5 hours of open play": fridge full of pickleballs, then the blank stare (mouth follows the audio)
window.RACKET_FN=c=>`<g><rect x="-40" y="-176" width="80" height="116" rx="34" fill="${c}" stroke="${OLc}" stroke-width="4"/><path d="M-26 -150 h52" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/><rect x="-8" y="-62" width="16" height="62" rx="6" fill="${OLc}"/></g>`;
const EP=(function(){
 const put=(svg,x,y,r=0,s=1)=>`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s.toFixed(3)})">${svg}</g>`;
 const pball=()=>{let h='';for(const[a,b]of[[-7,-7],[7,-7],[0,0],[-7,7],[7,7]])h+=`<circle cx="${a}" cy="${b}" r="2.8" fill="#C9D400"/>`;return `<g><circle r="18" fill="#EEF26A" stroke="${OLc}" stroke-width="3.5"/>${h}</g>`};
 const env=t=>ENV[Math.min(ENV.length-1,Math.max(0,Math.round(t*30)))]||0;
 const CUT=3.0;
 function fridge(t){const o=kf(t,[[0.15,0],[0.6,1]],eio);
  let s=`<rect x="0" y="470" width="1080" height="1450" fill="#4A4766"/><rect x="0" y="1450" width="1080" height="470" fill="#3B3852"/><path d="M0 1450 H1080" stroke="${OLc}" stroke-width="5"/>`;
  // kitchen counter on the left, barely visible in the dark
  s+=`<rect x="0" y="1180" width="220" height="270" fill="#3F3C58" stroke="${OLc}" stroke-width="5"/><rect x="0" y="1160" width="240" height="26" fill="#55516F" stroke="${OLc}" stroke-width="5"/>`;
  // fridge body and its glowing inside, shelves stacked with pickleballs
  s+=`<rect x="590" y="800" width="320" height="650" rx="22" fill="#B7A6C9" stroke="${OLc}" stroke-width="6"/>`;
  s+=`<rect x="608" y="818" width="284" height="614" rx="12" fill="#FFFBEA" stroke="${OLc}" stroke-width="4"/>`;
  for(let r=0;r<4;r++){const y=960+r*130;s+=`<path d="M608 ${y} H892" stroke="#D9D2BF" stroke-width="8"/>`;for(let c=0;c<6;c++)s+=put(pball(),640+c*45+(r%2)*12,y-22,c*40,1.05)+(c<5?put(pball(),660+c*45+(r%2)*12,y-50,c*30,1.0):'')}
  // the door swings out to the right
  const x0=lerp(590,890,o),x1=910+lerp(0,150,o),sk=lerp(0,40,o);
  s+=`<polygon points="${x0},800 ${x1},${800-sk} ${x1},${1450+sk} ${x0},1450" fill="#C5B5D6" stroke="${OLc}" stroke-width="6" stroke-linejoin="round"/>`;
  if(o<0.5)s+=`<rect x="${x0+24}" y="1000" width="18" height="120" rx="9" fill="#8E7DA3" stroke="${OLc}" stroke-width="4"/>`;
  // light pours out
  const fl=o*(0.92+0.08*Math.sin(t*23)*Math.sin(t*7));
  s+=`<defs><radialGradient id="gl" cx="0.62" cy="0.45" r="0.75"><stop offset="0" stop-color="#FFFBEA" stop-opacity="${(0.85*fl).toFixed(2)}"/><stop offset="0.45" stop-color="#FFF6D8" stop-opacity="${(0.45*fl).toFixed(2)}"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></radialGradient></defs>`;
  s+=`<polygon points="600,820 600,1450 0,1920 0,700" fill="url(#gl)"/>`;
  // Pip: sweaty, paddle still in hand, leans into the light, then turns to us
  const lean=kf(t,[[0.5,0],[1.0,1],[1.8,1],[2.3,0.6]],eio);
  const st={who:'pip',side:1,expr:'tired',lx:16,ly:-2,hand:[118,-30],rk:150,tilt:8*lean};
  if(t>1.8){st.lx=kf(t,[[1.8,16],[2.3,0]]);st.expr='blank';window.MOUTH=0}
  s+=figAt(st,440+40*lean,1460,1.3);
  s+=`<rect x="0" y="470" width="1080" height="1450" fill="#1A1830" opacity="${(0.35*(1-o)).toFixed(2)}"/>`;
  if(t<1.8)s+=sweat(330,1110,t)+sweat(560,1090,t*1.3);
  return s}
 function stare(t){const u=(t-CUT)/(12.7-CUT);
  let s=`<defs><radialGradient id="vg" cx="0.5" cy="0.58" r="0.7"><stop offset="0" stop-color="#C8BED0"/><stop offset="0.6" stop-color="#A89CB2"/><stop offset="1" stop-color="#8D8199"/></radialGradient></defs><rect x="0" y="470" width="1080" height="1450" fill="url(#vg)"/>`;
  const sc=lerp(1.6,1.85,eio(u)),x=540,y=1480;
  s+=`<ellipse cx="${x}" cy="${y+6}" rx="${170*sc}" ry="${22*sc}" fill="rgba(0,0,0,.12)"/>`;
  // the paddle slips out of her hand at 8.0 and lies on the floor
  const drop=kf(t,[[8.0,0],[8.35,1]],t=>t*t),bounce=t>8.35&&t<8.6?Math.sin((t-8.35)/0.25*Math.PI)*18:0;
  if(drop>0)s+=put(RACKET_FN(RCOL.pip),x+lerp(150,95,drop)*sc,y+lerp(-40,10,drop)*sc-bounce,lerp(150,80,drop),0.8*sc);
  // a pickleball rolls in and bumps her foot (she doesn't notice)
  if(t>10.9){const bx=kf(t,[[10.9,-80],[12.0,x-150*sc],[12.15,x-180*sc],[12.7,x-185*sc]]);s+=put(pball(),bx,y-18,(bx/18)*57,1.6)}
  window.MOUTH=env(t);
  const st={who:'pip',side:1,expr:'blank',lx:0,ly:0,tilt:2*Math.sin(t*1.4),noRacket:drop>0,hand:drop>0?[110,-20]:[118,-30],rk:150};
  s+=figAt(st,x,y,sc);
  return s}
 function scene(t){return t<CUT?fridge(t):stare(t)}
 return{scene}})();
