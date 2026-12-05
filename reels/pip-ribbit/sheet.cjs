const { chromium } = require('playwright');const fs=require('fs');const vm=require('vm');
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/chars.js','utf8')+';this.pip=pip;this.ribbit=ribbit;this.racketDoodle=racketDoodle;this.toteDoodle=toteDoodle;this.wobbleFilter=wobbleFilter;this.ballDoodle=ballDoodle;',ctx);
let row='';const ex=[['pip','sleepy'],['pip','pleading'],['pip','shock'],['ribbit','determined'],['ribbit','hype'],['ribbit','happy']];
ex.forEach(([c,e],i)=>{const x=110+i*172;row+=`<g transform="translate(${x},1270) scale(.55)">${ctx[c](e,{arms:false})}</g><text x="${x}" y="1310" text-anchor="middle" class="lbl" style="font-size:26px">${e}</text>`});
let h=fs.readFileSync(__dirname+'/sheet.html','utf8').replace('__F__',ctx.wobbleFilter('w1',3)).replace("${'__PIP__'}",ctx.pip('neutral')).replace('__RIB__',ctx.ribbit('determined')).replace('__RAC__',ctx.racketDoodle()).replace('__TOTE__',ctx.toteDoodle()).replace('__ROW__',row);
fs.writeFileSync(__dirname+'/sheet_built.html',h);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/sheet_built.html',{waitUntil:'load'});await p.evaluate(()=>Promise.all([document.fonts.load("500 40px 'Barlow Condensed'"),document.fonts.load("30px 'Patrick Hand'")]));
await p.screenshot({path:__dirname+'/sheet.png'});console.log('errors',errs);await b.close()})();
