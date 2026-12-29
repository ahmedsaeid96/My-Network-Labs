// node render2.js <timeline.json> <framesDir> <fps> [workers] [times(sec, comma) | from-to]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const [tlPath, outDir, fpsS, workersS, only] = process.argv.slice(2);
  const tl = JSON.parse(fs.readFileSync(tlPath, 'utf8'));
  const fps = +fpsS, W = +(workersS || 4);
  fs.mkdirSync(outDir, { recursive: true });
  let frames;
  if (only && only.includes(',')) frames = only.split(',').map(x => Math.round(+x * fps));
  else if (only && only.includes('-')) { const [a, b] = only.split('-').map(Number); frames = []; for (let f = Math.round(a * fps); f < Math.round(b * fps); f++) frames.push(f); }
  else { const a = Math.round(tl.t0 * fps), b = Math.round(tl.t1 * fps); frames = []; for (let f = a; f < b; f++) frames.push(f); }
  const base = frames[0];
  const browser = await chromium.launch();
  const url = 'file://' + path.join(__dirname, 'engine.html');
  let next = 0, done = 0;
  const work = async () => {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    page.on('console', m => { if (m.text().startsWith('CUE')) console.log(m.text()); });
    await page.goto(url); await page.evaluate(() => document.fonts.ready);
    await page.evaluate(d => window.setup(d), tl);
    while (next < frames.length) {
      const f = frames[next++];
      await page.evaluate(t => window.render(t), f / fps);
      const name = only && only.includes(',') ? String(f) : String(f - base).padStart(6, '0');
      await page.screenshot({ path: path.join(outDir, name + '.jpg'), type: 'jpeg', quality: 90 });
      if (++done % 300 === 0) console.log(done, '/', frames.length);
    }
    await page.close();
  };
  await Promise.all(Array.from({ length: W }, work));
  await browser.close();
  console.log('frames', frames.length);
})();
