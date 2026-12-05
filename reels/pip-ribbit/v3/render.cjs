// Pip & Ribbit renderer v3 (front view). Usage: node render.cjs <episodeDir> [stills|frames]
// Refuses to render if the episode's spec fails the logic layer.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const cp = require('child_process');
const epDir = path.resolve(process.argv[2]); const mode = process.argv[3] || 'stills';
const ROOT = path.resolve(__dirname, '..');
const chk = cp.spawnSync('python3', ['-I', ROOT + '/logic_check.py', epDir + '/spec.json'], { encoding: 'utf8' });
process.stdout.write(chk.stdout); if (chk.status !== 0) { console.log('LOGIC CHECK FAILED: not rendering'); process.exit(1); }
const spec = JSON.parse(fs.readFileSync(epDir + '/spec.json', 'utf8'));
const css = `*{margin:0}html,body{width:1080px;height:1920px;overflow:hidden;background:#fff}
#cap{position:absolute;left:60px;right:60px;top:290px;text-align:center;font-family:'Barlow Condensed';font-weight:500;font-size:76px;line-height:1.05;color:#111;z-index:3}
#band{position:absolute;left:0;right:0;top:0;height:470px;background:#fff;z-index:2}
#s{position:absolute;inset:0;z-index:0}#dip{position:absolute;inset:0;background:#fff;opacity:0;z-index:1}
#tag{position:absolute;right:70px;top:1450px;font-family:'Patrick Hand';font-size:30px;z-index:3;color:#fff;opacity:.85}`;
const runtime = `const FILT=[1,2,3].map(s=>wobbleFilter('w'+s,s*7).replace('scale="7"','scale="4.5"')).join('');
window.DURATION=SPEC.beats[SPEC.beats.length-1].end;
window.render=function(t,frame){const fid='w'+(1+Math.floor((frame||0)/4)%3);
 document.getElementById('s').innerHTML='<defs>'+FILT+'</defs><g filter="url(#'+fid+')">'+EP.scene(t)+'</g>';
 document.getElementById('dip').style.opacity=EP.dip?EP.dip(t):0;};`;
const html = `<!doctype html><html><head><meta charset="utf-8"><link href="file://${ROOT}/fonts/fonts.css" rel="stylesheet"><style>${css}</style></head><body>
<div id="band"></div><div id="cap">${spec.caption_html || spec.caption}</div>
<svg id="s" width="1080" height="1920" viewBox="0 0 1080 1920"></svg><div id="dip"></div><div id="tag">padel day</div>
<script>window.SPEC=${JSON.stringify(spec)};</script>
<script>${fs.readFileSync(ROOT + '/chars.js', 'utf8')}</script><script>${fs.readFileSync(ROOT + '/v2/anim.js', 'utf8')}</script><script>${fs.readFileSync(__dirname + '/front.js', 'utf8')}</script>
<script>${fs.readFileSync(epDir + '/ep.js', 'utf8')}</script><script>${runtime}</script></body></html>`;
fs.writeFileSync(epDir + '/build.html', html);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + epDir + '/build.html', { waitUntil: 'load' });
  await p.evaluate(() => Promise.all([document.fonts.load("500 40px 'Barlow Condensed'"), document.fonts.load("30px 'Patrick Hand'")]));
  const ok = await p.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family));
  if (!ok.some(f => f.includes('Barlow')) || !ok.some(f => f.includes('Patrick'))) { console.log('FONTS MISSING', ok); process.exit(1); }
  const D = await p.evaluate(() => DURATION); const out = epDir + '/out'; fs.mkdirSync(out + '/frames', { recursive: true });
  if (mode === 'stills') {
    for (const t of spec.preview_times) { await p.evaluate(([t, f]) => render(t, f), [t, Math.round(t * 30)]); await p.screenshot({ path: `${out}/still-${t}.png` }); }
    console.log('stills', spec.preview_times.join(' '));
  } else {
    fs.rmSync(out + '/frames', { recursive: true, force: true }); fs.mkdirSync(out + '/frames', { recursive: true });
    const n = Math.round(D * 30);
    for (let i = 0; i < n; i++) { await p.evaluate(([t, f]) => render(t, f), [i / 30, i]); await p.screenshot({ path: `${out}/frames/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 93 }); }
    console.log('frames', n);
  }
  console.log('errors', errs); await b.close();
})();
