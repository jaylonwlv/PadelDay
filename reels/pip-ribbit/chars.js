// Pip (pink axolotl) and Ribbit (lime frog): doodle-style SVG characters for Padel Day.
const OL="#2B2B2B";
function wobbleFilter(id,seed){return `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>`}
function face(cx,cy,expr,sp=34){
  const L=cx-sp, R=cx+sp; let e='',m='';
  switch(expr){
    case 'sleepy': e=`<path d="M${L-11} ${cy} q11 7 22 0 M${R-11} ${cy} q11 7 22 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; m=`<path d="M${cx-7} ${cy+24} q7 5 14 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`; break;
    case 'happy': e=`<path d="M${L-10} ${cy+3} q10 -11 20 0 M${R-10} ${cy+3} q10 -11 20 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; m=`<path d="M${cx-12} ${cy+18} q12 14 24 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; break;
    case 'shock': e=`<circle cx="${L}" cy="${cy}" r="7" fill="${OL}"/><circle cx="${R}" cy="${cy}" r="7" fill="${OL}"/>`; m=`<ellipse cx="${cx}" cy="${cy+26}" rx="8" ry="10" fill="${OL}"/>`; break;
    case 'determined': e=`<circle cx="${L}" cy="${cy+2}" r="6.5" fill="${OL}"/><circle cx="${R}" cy="${cy+2}" r="6.5" fill="${OL}"/><path d="M${L-14} ${cy-16} l22 8 M${R+14} ${cy-16} l-22 8" stroke="${OL}" stroke-width="4.5" stroke-linecap="round"/>`; m=`<path d="M${cx-10} ${cy+22} h20" stroke="${OL}" stroke-width="4.5" stroke-linecap="round"/>`; break;
    case 'hype': e=`<path d="M${L-10} ${cy-6} l10 10 l10 -10 M${R-10} ${cy-6} l10 10 l10 -10" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; m=`<path d="M${cx-16} ${cy+14} q16 26 32 0 z" fill="${OL}"/>`; break;
    case 'pleading': e=`<circle cx="${L}" cy="${cy}" r="11" fill="${OL}"/><circle cx="${R}" cy="${cy}" r="11" fill="${OL}"/><circle cx="${L+4}" cy="${cy-4}" r="4" fill="#fff"/><circle cx="${R+4}" cy="${cy-4}" r="4" fill="#fff"/>`; m=`<path d="M${cx-8} ${cy+26} q8 -6 16 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`; break;
    case 'tired': e=`<path d="M${L-11} ${cy-2} h22 M${R-11} ${cy-2} h22" stroke="${OL}" stroke-width="4.5" stroke-linecap="round"/><path d="M${L-8} ${cy} q8 9 16 0 z M${R-8} ${cy} q8 9 16 0 z" fill="${OL}"/>`; m=`<path d="M${cx-11} ${cy+24} q5.5 -6 11 0 q5.5 6 11 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`; break;
    case 'dizzy': e=`<path d="M${L} ${cy} m-2 0 a3 3 0 1 1 5 2 a6 6 0 1 1 -9 -6 a9 9 0 1 1 12 10" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M${R} ${cy} m-2 0 a3 3 0 1 1 5 2 a6 6 0 1 1 -9 -6 a9 9 0 1 1 12 10" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`; m=`<path d="M${cx-11} ${cy+24} q5.5 -6 11 0 q5.5 6 11 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`; break;
    case 'blank': {const mo=(typeof window!=='undefined'&&window.MOUTH)||0;e=`<circle cx="${L}" cy="${cy}" r="15" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="${R}" cy="${cy}" r="15" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="${L}" cy="${cy+1}" r="5" fill="${OL}"/><circle cx="${R}" cy="${cy+1}" r="5" fill="${OL}"/>`; m=mo>0.08?`<ellipse cx="${cx}" cy="${cy+28}" rx="${5+4*mo}" ry="${3+9*mo}" fill="${OL}"/>`:`<path d="M${cx-5} ${cy+28} h10" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`; break;}
    default: e=`<circle cx="${L}" cy="${cy}" r="6.5" fill="${OL}"/><circle cx="${R}" cy="${cy}" r="6.5" fill="${OL}"/>`; m=`<path d="M${cx-9} ${cy+18} q4.5 6 9 0 q4.5 6 9 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  const blush=`<ellipse cx="${L-20}" cy="${cy+18}" rx="13" ry="8" fill="#FF7FA8" opacity=".55"/><ellipse cx="${R+20}" cy="${cy+18}" rx="13" ry="8" fill="#FF7FA8" opacity=".55"/>`;
  return blush+e+m;
}
// Pip: pink axolotl, origin = feet centre (0,0), ~260 wide, ~230 tall
function pip(expr='neutral',o={}){
  const F="#F9C3D8", G="#EE8DB4";
  // feathery frond: a long rounded leaf with little fringe bumps, pointing outwards
  const gill=(x,y,r,f)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${f},1)"><path d="M0 0 C18 -10 44 -12 66 -6 C74 -4 76 6 68 9 C46 14 20 12 0 6 Z" fill="${G}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M24 -8 q4 -9 10 -2 M40 -9 q4 -9 10 -1 M54 -7 q5 -8 9 0" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  return `<g>
   <ellipse cx="0" cy="4" rx="118" ry="16" fill="rgba(0,0,0,.08)"/>
   ${gill(-96,-146,28,-1)}${gill(-104,-118,0,-1)}${gill(-98,-90,-28,-1)}
   ${gill(96,-146,-28,1)}${gill(104,-118,0,1)}${gill(98,-90,28,1)}
   <path d="M96 -20 q60 -10 54 -50 q-14 26 -50 22z" fill="${F}" stroke="${OL}" stroke-width="4"/>
   <path d="M-112 -60 C-118 -150 -60 -186 0 -186 C60 -186 118 -150 112 -60 C108 -10 70 4 0 4 C-70 4 -108 -10 -112 -60 Z" fill="${F}" stroke="${OL}" stroke-width="4.5"/>
   <ellipse cx="-40" cy="-6" rx="22" ry="12" fill="${F}" stroke="${OL}" stroke-width="4"/><ellipse cx="40" cy="-6" rx="22" ry="12" fill="${F}" stroke="${OL}" stroke-width="4"/>
   <circle cx="-30" cy="-60" r="7" fill="#fff" opacity=".7"/><circle cx="46" cy="-44" r="5" fill="#fff" opacity=".7"/>
   ${face(o.lx||0,-112+(o.ly||0),expr,36)}
   ${o.arms!==false?`<path d="M-104 -62 q-26 6 -30 26" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M104 -62 q26 6 30 26" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`:''}
  </g>`;
}
// Ribbit: lime frog with a pink sweatband, origin = feet centre, ~250 wide, ~240 tall
function ribbit(expr='neutral',o={}){
  const F="#CFEA6A", D="#A9C94A";
  return `<g>
   <ellipse cx="0" cy="4" rx="114" ry="16" fill="rgba(0,0,0,.08)"/>
   <path d="M-110 -50 C-114 -140 -64 -170 0 -170 C64 -170 114 -140 110 -50 C106 -6 70 4 0 4 C-70 4 -106 -6 -110 -50 Z" fill="${F}" stroke="${OL}" stroke-width="4.5"/>
   <circle cx="-50" cy="-170" r="34" fill="${F}" stroke="${OL}" stroke-width="4.5"/><circle cx="50" cy="-170" r="34" fill="${F}" stroke="${OL}" stroke-width="4.5"/>
   <path d="M-112 -128 Q0 -150 112 -128 L110 -106 Q0 -128 -110 -106 Z" fill="#F59AC0" stroke="${OL}" stroke-width="4"/>
   <ellipse cx="0" cy="-36" rx="62" ry="30" fill="#E6F5A8"/>
   <circle cx="-56" cy="-64" r="6" fill="${D}"/><circle cx="62" cy="-48" r="5" fill="${D}"/>
   ${face(o.lx||0,-170+(o.ly||0),expr,50).replace(/cy="-152"/g,'cy="-150"')}
   <path d="M-46 -8 q-10 14 -30 10 M46 -8 q10 14 30 10" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>
   ${o.arms!==false?`<path d="M-104 -60 q-26 4 -30 26" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M104 -60 q26 4 30 26" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`:''}
  </g>`;
}
function racketDoodle(c="#7CC4FF"){let h='';for(let r=0;r<3;r++)for(let k=0;k<3;k++)h+=`<circle cx="${-16+k*16}" cy="${-118+r*16}" r="3.5" fill="${OL}" opacity=".5"/>`;
  return `<g><path d="M0 -168 C42 -168 46 -132 42 -104 C38 -78 20 -62 10 -56 L-10 -56 C-20 -62 -38 -78 -42 -104 C-46 -132 -42 -168 0 -168Z" fill="${c}" stroke="${OL}" stroke-width="4"/>${h}<rect x="-8" y="-58" width="16" height="58" rx="6" fill="${OL}"/></g>`}
function ballDoodle(){return `<g><circle r="16" fill="#E4F55A" stroke="${OL}" stroke-width="3.5"/><path d="M-11 -11 q10 11 0 22 M11 -11 q-10 11 0 22" stroke="#fff" stroke-width="3" fill="none"/></g>`}
function toteDoodle(){ // small checkered tote, origin bottom centre, ~150x150
  let ch='';for(let r=0;r<5;r++)for(let c=0;c<6;c++)if((r+c)%2)ch+=`<rect x="${-72+c*24}" y="${-96+r*19}" width="24" height="19" fill="#8E9DB8"/>`;
  return `<g><path d="M-40 -96 C-40 -150 -6 -150 -6 -96 M6 -96 C6 -150 40 -150 40 -96" stroke="#24305A" stroke-width="10" fill="none"/><path d="M-40 -96 C-40 -150 -6 -150 -6 -96 M6 -96 C6 -150 40 -150 40 -96" stroke="#F3EFE6" stroke-width="3.5" fill="none"/>
   <clipPath id="tc"><rect x="-72" y="-96" width="144" height="96" rx="14"/></clipPath><rect x="-72" y="-96" width="144" height="96" rx="14" fill="#B8D0EC"/><g clip-path="url(#tc)">${ch}</g>
   <rect x="-72" y="-96" width="144" height="96" rx="14" fill="none" stroke="#24305A" stroke-width="4.5"/>
   <path d="M-46 -74 C-6 -84 30 -66 30 -40 C30 -14 2 -4 -22 -6 C-44 -8 -54 -26 -52 -46 C-50 -60 -56 -68 -46 -74Z" fill="#CFE0F3" stroke="#24305A" stroke-width="3.5"/></g>`}
