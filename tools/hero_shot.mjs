import { chromium } from 'playwright'
const [url, out] = process.argv.slice(2)
const b = await chromium.launch()
const ctx = await b.newContext({ viewport:{width:1440,height:900}, deviceScaleFactor:2 })
const p = await ctx.newPage()
try {
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:45000})
  await p.waitForLoadState('networkidle',{timeout:10000}).catch(()=>{})
  await new Promise(r=>setTimeout(r,3500)) // let load anim + counters settle
  await p.screenshot({ path: out }) // viewport only = hero
  console.log('hero ok', out)
} catch(e){ console.log('FAIL', String(e).split('\n')[0]) }
await b.close()
