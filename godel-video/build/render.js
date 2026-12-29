// node render.js <timeline.json> <framesDir> <fps> [workers] [onlyFrame]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const [tlPath, outDir, fpsS, workersS, only] = process.argv.slice(2);
  const tl = JSON.parse(fs.readFileSync(tlPath, 'utf8'));
  const fps = +fpsS, W = +(workersS || 4);
  fs.mkdirSync(outDir, { recursive: true });
  const N = Math.ceil(tl.total * fps);
  const browser = await chromium.launch();
  const url = 'file://' + path.join(__dirname, 'render.html');
  const frames = only !== undefined ? only.split(',').map(Number) : [...Array(N).keys()];
  let next = 0, done = 0;
  const work = async () => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    await page.goto(url);
    await page.evaluate(async (d) => { await window.setup(d); }, tl);
    while (next < frames.length) {
      const f = frames[next++];
      await page.evaluate((t) => window.render(t), f / fps);
      await page.screenshot({ path: path.join(outDir, String(f).padStart(6, '0') + '.jpg'), type: 'jpeg', quality: 82 });
      if (++done % 500 === 0) console.log(done, '/', frames.length);
    }
    await page.close();
  };
  await Promise.all(Array.from({ length: W }, work));
  await browser.close();
  console.log('frames', frames.length);
})();
