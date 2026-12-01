// Crop each authentic exported event stack for readable classroom close-ups.
// First run the progressive-coding skill's render-blocks.cjs with coding-stages.json.
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const {chromium} = require('playwright-core');
(async () => {
  const dir = path.resolve('src/assets/field-goal/code/rendered');
  const manifest = JSON.parse(await fs.readFile('src/lessons/field-goal/coding-stages.json', 'utf8'));
  const browser = await chromium.launch({headless: true, executablePath: process.env.CHROME_EXECUTABLE || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page = await browser.newPage({viewport: {width: 10000, height: 10000}});
    for (let level = 1; level <= manifest.stages.length; level++) {
      await page.setContent(await fs.readFile(path.join(dir, `full-${level}.svg`), 'utf8'));
      const boxes = await page.evaluate(() => {
        const svg = document.querySelector('svg');
        const origin = svg.viewBox.baseVal;
        return [...svg.querySelectorAll('.blocklyBlockCanvas > g')].map(g => {
          const rect = g.getBBox();
          const transform = g.transform.baseVal.consolidate().matrix;
          const canvas = g.parentNode.transform.baseVal.consolidate().matrix;
          return {kind: g.classList.contains('pxt-on-start') ? 'start' : g.classList.contains('device_forever') ? (g.textContent.replace(/\s/g, '').includes('Gameover') ? 'ending' : 'forever') : 'button', x: rect.x + transform.e + canvas.e, y: rect.y + transform.f + canvas.f, width: rect.width, height: rect.height, svgWidth: origin.width};
        });
      });
      const source = path.join(dir, `full-${level}.png`);
      const meta = await sharp(source).metadata();
      for (const box of boxes) {
        const scale = meta.width / box.svgWidth;
        const left = Math.max(0, Math.floor(box.x * scale));
        const top = Math.max(0, Math.floor(box.y * scale));
        const width = Math.min(meta.width - left, Math.ceil(box.width * scale));
        const height = Math.min(meta.height - top, Math.ceil(box.height * scale));
        await sharp(source).extract({left, top, width, height}).png().toFile(path.join(dir, `${box.kind}-${level}.png`));
      }
      console.log(`Prepared Level ${level}: ${boxes.map(box => box.kind).join(', ')}`);
    }
  } finally {await browser.close();}
})().catch(error => {console.error(error); process.exitCode = 1;});
