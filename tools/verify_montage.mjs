// Faithful page capture: scroll in viewport-height steps (firing ScrollTrigger reveals),
// capture each frame, so a vertical stitch reconstructs the TRUE rendered page.
import { chromium } from 'playwright'
import fs from 'node:fs'

const [url, outDir] = process.argv.slice(2)
fs.mkdirSync(outDir, { recursive: true })
const VW = 1440, VH = 900
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1 })
const p = await ctx.newPage()
const frames = []
try {
  await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
  await p.waitForLoadState('networkidle', { timeout: 12000 }).catch(() => {})
  await new Promise(r => setTimeout(r, 600))
  const total = await p.evaluate(() => document.body.scrollHeight)
  let y = 0, i = 0
  while (y < total && i < 24) {
    await p.evaluate((yy) => window.scrollTo(0, yy), y)
    await new Promise(r => setTimeout(r, 550)) // let reveals settle
    const f = `${outDir}/frame-${String(i).padStart(2, '0')}.png`
    await p.screenshot({ path: f })
    frames.push(f)
    y += VH; i++
  }
  console.log(`frames:${frames.length} height:${total}`)
} catch (e) { console.log('FAIL', String(e).split('\n')[0]) }
await b.close()
