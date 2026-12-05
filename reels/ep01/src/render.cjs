const { chromium } = require('playwright');const fs=require('fs');
const mode=process.argv[2]||'stills';
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/reel.html',{waitUntil:'load'});
await p.evaluate(()=>Promise.all([document.fonts.load('700 40px Fredoka'),document.fonts.load('700 20px "DM Sans"')]));
const loaded=await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight));
if(!loaded.some(f=>f.includes('Fredoka'))||!loaded.some(f=>f.includes('DM Sans'))){console.log('FONTS MISSING',loaded);process.exit(1)}
const TL=JSON.parse(fs.readFileSync(__dirname+'/timeline.json'));
if(mode==='stills'){
  const ts=[0];TL.scenes.forEach(s=>ts.push(+(s.start+s.dur*0.8).toFixed(2)));
  for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${__dirname}/still-${t}.png`});}
  console.log('stills',ts.join(' '));
}else{
  fs.mkdirSync(__dirname+'/frames',{recursive:true});
  const fps=30,n=Math.round(TL.duration*fps);
  for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/fps);await p.screenshot({path:`${__dirname}/frames/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:93});}
  console.log('frames',n);
}
console.log('errors',errs);
await b.close();})();
