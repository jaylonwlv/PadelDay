const { chromium } = require('playwright');const fs=require('fs');
const mode=process.argv[2]||'stills';
// Logic layer: refuse to render a spec that fails the checks.
const chk=require('child_process').spawnSync('python3',['-I',process.env.LOGIC_CHECK,__dirname+'/ep01.spec.json'],{encoding:'utf8'});
process.stdout.write(chk.stdout); if(chk.status!==0){console.log('LOGIC CHECK FAILED: not rendering');process.exit(1)}
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/ep.html',{waitUntil:'load'});
await p.evaluate(()=>Promise.all([document.fonts.load("500 40px 'Barlow Condensed'"),document.fonts.load("600 40px 'Barlow Condensed'"),document.fonts.load("30px 'Patrick Hand'")]));
const ok=await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family));
if(!ok.some(f=>f.includes('Barlow'))||!ok.some(f=>f.includes('Patrick'))){console.log('FONTS MISSING',ok);process.exit(1)}
const D=await p.evaluate(()=>DURATION);
if(mode==='stills'){
  const ts=[0,2.6,5.6,8.8,12.2,15.6,17.0,17.9,19.6];
  for(const t of ts){await p.evaluate(([t,f])=>render(t,f),[t,Math.round(t*30)]);await p.screenshot({path:`${__dirname}/still-${t}.png`});}
  console.log('stills',ts.join(' '));
}else{
  fs.mkdirSync(__dirname+'/frames',{recursive:true});const fps=30,n=Math.round(D*fps);
  for(let i=0;i<n;i++){await p.evaluate(([t,f])=>render(t,f),[i/fps,i]);await p.screenshot({path:`${__dirname}/frames/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:93});}
  console.log('frames',n);
}
console.log('errors',errs);await b.close();})();
