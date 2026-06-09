import { chromium } from 'playwright'
const [url, out] = process.argv.slice(2)
const b = await chromium.launch()
const ctx = await b.newContext({ viewport:{width:1440,height:900}, deviceScaleFactor:2 })
const p = await ctx.newPage()
try {
  await p.goto(url, { waitUntil:'domcontentloaded', timeout:45000 })
  await p.waitForLoadState('networkidle',{timeout:12000}).catch(()=>{})
  await p.evaluate(async()=>{await new Promise(r=>{let t=0;const i=setInterval(()=>{window.scrollBy(0,700);t+=700;if(t>document.body.scrollHeight)('clearInterval'in window)&&clearInterval(i),r()},120)})}).catch(()=>{})
  await p.evaluate(()=>window.scrollTo(0,0)); await new Promise(r=>setTimeout(r,800))
  await p.screenshot({ path: out, fullPage: true })
  console.log('shot ok', out)
} catch(e){ console.log('shot FAIL', String(e).split('\n')[0]) }
await b.close()
