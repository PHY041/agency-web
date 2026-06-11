import { chromium } from 'playwright'
const urls = process.argv.slice(2)
const b = await chromium.launch()
for (const url of urls) {
  const ctx = await b.newContext({ viewport:{width:1440,height:900}, bypassCSP:true })
  const p = await ctx.newPage()
  try {
    await p.goto(url, { waitUntil:'domcontentloaded', timeout:45000 })
    await p.waitForLoadState('networkidle',{timeout:12000}).catch(()=>{})
    // scroll to trigger lazy images
    await p.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,80))} window.scrollTo(0,0) })
    await new Promise(r=>setTimeout(r,1200))
    const res = await p.evaluate(()=>{
      const imgs=[...document.querySelectorAll('img')]
      const broken=imgs.filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.getAttribute('src'))
      return {total:imgs.length, broken}
    })
    const tag = res.broken.length ? `❌ ${res.broken.length} BROKEN` : '✅ all ok'
    console.log(`${tag}  (${res.total} imgs)  ${url}`)
    res.broken.forEach(s=>console.log(`      broken: ${s}`))
  } catch(e){ console.log(`ERROR ${url}: ${String(e).split('\n')[0]}`) }
  await ctx.close()
}
await b.close()
