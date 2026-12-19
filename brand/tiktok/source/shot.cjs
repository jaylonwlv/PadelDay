const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [f, w, h] of [['bg', 1080, 1920], ['drop', 1080, 1920], ['pfp', 1080, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.goto('file://' + __dirname + '/' + f + '.html', { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    console.log(f, await p.evaluate(() => document.fonts.check('40px Bungee') && document.fonts.check("20px 'Press Start 2P'")));
    await p.screenshot({ path: __dirname + '/' + f + '.png' });
  }
  await b.close();
})();
