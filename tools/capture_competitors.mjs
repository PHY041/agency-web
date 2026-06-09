// Landing-page screenshot archival for digital-employee competitors.
// Reads _source/roster.json -> { companies: [{ name, region, category, homepage, pages:[{label,url,persona}] }] }
// Captures full-page PNGs into screenshots/<slug>/<label>.png, writes results + index.html gallery.
import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const SHOTS = path.join(ROOT, 'screenshots')
const ROSTER = path.join(ROOT, '_source', 'roster.json')

const CONCURRENCY = 4
const NAV_TIMEOUT = 45_000
const VIEWPORT = { width: 1440, height: 900 }

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'

const slug = (s) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Dismiss the usual cookie / consent / GDPR overlays so they don't pollute the shot.
async function dismissOverlays(page) {
  const texts = [
    'Accept all', 'Accept All', 'Accept all cookies', 'Accept cookies', 'Allow all',
    'I agree', 'Got it', 'Agree', 'Accept', 'OK', 'Close', '同意', '接受', '我知道了', '允许全部',
  ]
  for (const t of texts) {
    try {
      const btn = page.getByRole('button', { name: t, exact: false }).first()
      if (await btn.isVisible({ timeout: 400 })) {
        await btn.click({ timeout: 1500 }).catch(() => {})
        await sleep(300)
      }
    } catch {}
  }
  // common consent containers as fallback
  for (const sel of ['#onetrust-accept-btn-handler', '[aria-label="Accept cookies"]', '.cookie-accept', '#hs-eu-confirmation-button']) {
    try {
      const el = page.locator(sel).first()
      if (await el.isVisible({ timeout: 300 })) { await el.click({ timeout: 1000 }).catch(() => {}); await sleep(250) }
    } catch {}
  }
}

// Scroll to bottom in steps to trigger lazy-loaded images / animations, then back to top.
async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let total = 0
      const step = 600
      const timer = setInterval(() => {
        const h = document.body.scrollHeight
        window.scrollBy(0, step)
        total += step
        if (total >= h - window.innerHeight || total > 40000) { clearInterval(timer); resolve() }
      }, 120)
    })
  }).catch(() => {})
  await sleep(800)
  await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {})
  await sleep(400)
}

async function capturePage(context, company, pg, results) {
  const dir = path.join(SHOTS, slug(company.name))
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, `${slug(pg.label)}.png`)
  const rec = { company: company.name, region: company.region, category: company.category,
    label: pg.label, url: pg.url, persona: !!pg.persona, file: path.relative(ROOT, file), status: 'pending' }

  for (let attempt = 1; attempt <= 2; attempt++) {
    const page = await context.newPage()
    try {
      const resp = await page.goto(pg.url, { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT })
      rec.http = resp ? resp.status() : null
      await page.waitForLoadState('networkidle', { timeout: 12_000 }).catch(() => {})
      await dismissOverlays(page)
      await autoScroll(page)
      await page.screenshot({ path: file, fullPage: true, timeout: 30_000 })
      const dim = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight })).catch(() => null)
      rec.status = 'ok'
      rec.size = dim
      await page.close()
      console.log(`  ok   ${company.name} / ${pg.label}  (${rec.http}, ${dim ? dim.h + 'px' : '?'})`)
      results.push(rec)
      return
    } catch (e) {
      await page.close().catch(() => {})
      if (attempt === 2) {
        rec.status = 'error'
        rec.error = String(e).split('\n')[0].slice(0, 200)
        console.log(`  FAIL ${company.name} / ${pg.label}  ${rec.error}`)
        results.push(rec)
      } else {
        await sleep(1500)
      }
    }
  }
}

// Simple worker-pool over a flat task list.
async function runPool(tasks, worker, n) {
  let i = 0
  const runners = Array.from({ length: n }, async () => {
    while (i < tasks.length) { const idx = i++; await worker(tasks[idx]) }
  })
  await Promise.all(runners)
}

function buildGallery(companies, results) {
  const byCompany = new Map()
  for (const r of results) {
    if (!byCompany.has(r.company)) byCompany.set(r.company, [])
    byCompany.get(r.company).push(r)
  }
  const meta = new Map(companies.map((c) => [c.name, c]))
  const ok = results.filter((r) => r.status === 'ok').length
  const fail = results.filter((r) => r.status !== 'ok').length
  const card = (r) =>
    r.status === 'ok'
      ? `<figure><a href="${r.file}" target="_blank"><img loading="lazy" src="${r.file}"></a>
         <figcaption>${r.label}${r.persona ? ' 🧑‍💼' : ''} <span class="u"><a href="${r.url}" target="_blank">↗ live</a></span></figcaption></figure>`
      : `<figure class="err"><div class="ph">✕ ${r.label}<br><small>${(r.error || r.http || 'failed')}</small></div>
         <figcaption>${r.label} <span class="u"><a href="${r.url}" target="_blank">↗</a></span></figcaption></figure>`
  const section = (name) => {
    const c = meta.get(name) || {}
    const rs = (byCompany.get(name) || []).sort((a, b) => a.label.localeCompare(b.label))
    return `<section><h2>${name} <span class="tag ${c.region}">${c.region || ''}</span> <span class="tag cat">${c.category || ''}</span></h2>
      ${c.one_liner ? `<p class="ol">${c.one_liner}</p>` : ''}
      <p class="hp"><a href="${c.homepage || '#'}" target="_blank">${c.homepage || ''}</a></p>
      <div class="grid">${rs.map(card).join('')}</div></section>`
  }
  const order = companies.map((c) => c.name).filter((n) => byCompany.has(n))
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Digital-Employee Competitors · Landing-Page Archive</title>
<style>
  :root{color-scheme:dark}
  body{margin:0;background:#0A1220;color:#E5EAF2;font:15px/1.5 -apple-system,Inter,Segoe UI,sans-serif}
  header{padding:32px 40px;border-bottom:1px solid #ffffff14}
  h1{margin:0 0 6px;font-size:24px}
  .sub{color:#94A3B8;font-size:14px}
  section{padding:28px 40px;border-bottom:1px solid #ffffff0d}
  h2{font-size:19px;margin:0 0 4px;display:flex;gap:8px;align-items:center}
  .ol{color:#94A3B8;margin:2px 0 2px}
  .hp{margin:0 0 16px;font-size:13px}
  .hp a,.u a{color:#22D3EE;text-decoration:none}
  .tag{font-size:11px;padding:2px 8px;border-radius:99px;font-weight:600}
  .tag.west{background:#1E3A5F;color:#7DD3FC}.tag.china{background:#3B2540;color:#F0ABFC}
  .tag.cat{background:#1E293B;color:#94A3B8}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}
  figure{margin:0;background:#0F1A2E;border:1px solid #ffffff12;border-radius:10px;overflow:hidden}
  figure img{width:100%;display:block;max-height:520px;object-fit:cover;object-position:top;background:#fff}
  figcaption{padding:9px 12px;font-size:13px;display:flex;justify-content:space-between;gap:8px;color:#CBD5E1}
  figure.err .ph{height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#F87171;text-align:center;gap:6px}
</style></head><body>
<header><h1>Digital-Employee / AI-Worker Competitors — Landing-Page Archive</h1>
<div class="sub">${companies.length} companies · ${ok} pages captured · ${fail} failed · 🧑‍💼 = named AI-worker persona page · click any shot for full-res</div></header>
${order.map(section).join('')}
</body></html>`
  fs.writeFileSync(path.join(ROOT, 'index.html'), html)
}

async function main() {
  if (!fs.existsSync(ROSTER)) { console.error(`missing roster: ${ROSTER}`); process.exit(1) }
  const { companies } = JSON.parse(fs.readFileSync(ROSTER, 'utf8'))
  const retry = process.argv.includes('--retry')
  const resultsPath = path.join(ROOT, '_source', 'results.json')
  let prior = []
  if (retry && fs.existsSync(resultsPath)) prior = JSON.parse(fs.readFileSync(resultsPath, 'utf8'))
  const failedKeys = new Set(prior.filter((r) => r.status !== 'ok').map((r) => r.company + '|' + r.label))

  const tasks = []
  for (const c of companies) for (const p of c.pages || []) {
    if (retry && !failedKeys.has(c.name + '|' + p.label)) continue
    tasks.push({ company: c, page: p })
  }
  console.log(`${retry ? 'RETRY: ' : ''}Capturing ${tasks.length} pages across ${companies.length} companies (concurrency ${CONCURRENCY})`)

  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'] })
  const results = []
  await runPool(
    tasks,
    async ({ company, page }) => {
      const context = await browser.newContext({
        viewport: VIEWPORT, deviceScaleFactor: 2, userAgent: UA, locale: 'en-US',
        ignoreHTTPSErrors: true,
      })
      context.setDefaultTimeout(NAV_TIMEOUT)
      try { await capturePage(context, company, page, results) }
      finally { await context.close() }
    },
    CONCURRENCY
  )
  await browser.close()

  // merge with prior results on retry (keep prior ok rows, replace retried rows)
  let merged = results
  if (retry) {
    const retried = new Set(results.map((r) => r.company + '|' + r.label))
    merged = prior.filter((r) => !retried.has(r.company + '|' + r.label)).concat(results)
  }
  fs.writeFileSync(resultsPath, JSON.stringify(merged, null, 2))
  buildGallery(companies, merged)
  const ok = merged.filter((r) => r.status === 'ok').length
  console.log(`\nDone: ${ok}/${merged.length} ok. Gallery: index.html`)
}

main()
