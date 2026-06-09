---
name: agency-web
description: >
  Remake any website / landing page into multiple distinct, animated, design-forward,
  NO-AI-slop concepts that can stand next to top agency sites (Sierra, Artisan, 11x,
  Harvey, Jasper, Devin). Full pipeline: competitor screenshot archive → brand-asset
  inventory → BO-model (gpt-image-2) hero + ambient background imagery → 5 design
  directions with real logic → self-contained HTML+GSAP builds → ambient-background
  enhancement → faithful render-verify → WebP-optimized Vercel deploy. Use when asked
  to "redesign a site", "remake our landing page", "make N design directions", "make
  it look like a real agency / not AI / not cartoon / not generic SaaS", "make the page
  more beautiful with backgrounds", or to deploy static design concepts.
  Triggers: "redesign website", "remake landing page", "design directions", "make it
  premium / not AI / not cartoon", "agency-grade site", "deploy these to vercel",
  "改版网站", "重做官网", "几个设计方向", "不要 AI 味", "部署到 vercel".
---

# agency-web — design-forward website concepts, end to end

This skill reproduces the method that produced the canlah.ai 5-direction redesign
(2026-06-09): premium, animated, NO-AI-slop landing concepts grounded in real brand
assets + real generated imagery + GSAP motion, render-verified and deployed. It is the
recorded, reusable version of that run. **Read the reference/ files — they hold the
exact image prompts, motion recipes, anti-slop rules, and the 5 direction archetypes
that made the output good.**

## What "good" means here (the bar)
- Stands next to Sierra / Artisan / 11x / Harvey / Jasper / Devin.
- Escapes the two failure modes EVERY time: **(a) cartoon / game-company** (rainbow
  gradients + pastels + bouncy mascots) and **(b) generic dark-SaaS template** (flat,
  empty, centered-card-stacks, glowing-brain clichés).
- Type carries the design; ONE accent does the work; motion is purposeful; imagery is
  real and palette-matched; every page is finished top-to-bottom and render-verified.

## Prerequisites (check / set once)
- **BO image model key**: `export BO_API_KEY="bce-v3/ALTAK-.../..."` (the gpt-image-2 key;
  it's in the user's memory note `bo-model-gpt-image-2` / `gpt-image-2-baidu-bo-model`).
  `tools/bo_image.py` reads it from env (never hardcode it).
- **Node + Playwright** for screenshots: `npm i playwright` in a working dir (chromium is
  usually already cached on this machine). The `tools/*.mjs` import a bare `playwright`.
- **cwebp** for deploy optimization (`brew install webp` if missing). **vercel** CLI for deploy.
- **GSAP** is loaded per-page via CDN (no install).

## The pipeline (run in order; each step has a tool/workflow)

### 0. Frame the job — do these FOUR foundations yourself, verify them, before building
The build is only as good as these. Nail them first (this is where the last run spent its
front half), because they are hard to fix later:
1. **Image engine works** — smoke-test `bo_image.py` and *Read the output image* before
   committing the whole build to it. (`python3 tools/bo_image.py "a glossy dark navy sphere, cyan rim light, studio render, black bg" smoke.png --size 1024x1024 --quality low`)
2. **Brand assets inventory** — find the real logo (SVG ideally), the mark, any IP/mascot,
   colors, fonts, positioning. Stage clean copies into `assets/logo/`. Make white/black
   transparent variants of the mark (PIL: luminance→alpha) so it works on light AND dark.
3. **Current baseline** — screenshot the live current site; articulate *why* it falls
   short (e.g. "rainbow+pastels read cartoon", "60k px of empty black"). That diagnosis
   becomes the brief's "problem we're solving".
4. **Competitor design language** — archive how the best in the category design (step 1),
   distill the patterns into the brief.

### 1. Competitor screenshot archive (optional but grounding)
- Discover the roster + real page URLs (a discovery Workflow; see the canlah run for the
  pattern — parallel agents by region/category returning structured `{company, pages[]}`).
- Capture full-page: `node tools/capture_competitors.mjs` (reads `_source/roster.json`;
  supports `--retry`). Builds an `index.html` gallery + `ROSTER.md` notes.
- Use it as a reference wall; Read 2-3 per direction when building.

### 2. Write the BRIEF (the creative core — do this yourself)
Copy `reference/BRIEF-example.md` and adapt. It MUST contain: the problem being solved,
the **hard rules** (reference/ANTI-SLOP.md), the real positioning/copy/proof (so builds
use truth not lorem), what to apply from competitors, and **N design directions each with
a distinct LOGIC** (palette, type, motion thesis, why-it-wins). See reference/DIRECTIONS.md
for the 5 proven archetypes — reuse/remix them.

### 3. Generate imagery with BO (gpt-image-2) — the "good pictures"
- Define a jobs JSON (see `reference/img_jobs-example.json`), one tuned prompt per image,
  palette-matched, **with a reserved calm zone for text** and **zero AI clichés**.
  `python3 tools/bo_image.py --batch jobs.json --workers 4`
- **Read every generated image** and re-roll any that miss. Prompt patterns that work are
  in **reference/IMAGE-PROMPTS.md** (this is treasure — heroes, ambient backgrounds,
  textures, the "reserve a calm dark/light zone" + "no glowing brain/robot/circuit" rules).
- Sizes: heroes 1536x1024 or 2560x1440 (QHD = practical max), textures 1024–1536, quality
  `high` for heroes (~60–120s each, run in background), `medium` for textures.

### 4. Build the pages (parallel Workflow)
- `workflows/build.js` — one agent per direction builds a **self-contained**
  `versions/<slug>/index.html` (inline CSS, GSAP via CDN, local `assets/`), full page
  top-to-bottom, then **self-renders + polishes against the anti-slop pre-flight**.
- Edit the VERSIONS array + SHARED block + ROOT path for your project. Agents must Read
  the BRIEF first and use real copy.

### 5. Enhance with ambient backgrounds (parallel Workflow) — the "good effects" depth
- The first build uses imagery mostly at heroes; mid/lower sections come out flat. This
  step fixes that. Generate ambient backgrounds (`reference/img_jobs_bg-example.json`
  patterns: atmospheric haze, warm plaster/linen, architecture bands, deep-space fields).
- `workflows/enhance.js` — one agent per version wires them in as **full-bleed "moments"
  + scrimmed section backdrops + faint global textures**, with **mandatory legibility
  scrims** and the **rhythm rule** (keep ~half the sections clean). Re-renders + verifies.
- The scrim recipe (keeps text crisp over imagery):
  `background: linear-gradient(<bg> 80–94% alpha, <bg> 94%), url(./assets/bg.webp) center/cover;`

### 6. Render-verify (MANDATORY — never trust `fullPage` alone)
GSAP/ScrollTrigger content is under-captured by a naive `fullPage` screenshot. Instead:
- `node tools/verify_montage.mjs "file://<abs>/index.html" out_dir` scrolls in viewport
  steps (firing reveals) and dumps frames; stitch them vertically (PIL) into ONE montage
  you Read. `tools/hero_shot.mjs` makes a settled hero thumbnail (waits 3.5s for counters).
- Read every montage. Check: more beautiful? text legible over backgrounds? no busy/slop/
  overlap/clipping? rhythm holds? single accent? Fix in HTML, re-render, repeat.
- Watch for false alarms: animated **counters caught mid-count** look like wrong numbers
  (verify the `data-count` target, not the frame); SVG path coords (`M150 200`) aren't metrics.

### 7. Build the comparison gallery + README
A dark gallery `index.html` (hero thumb + logic + palette swatches + "Open live →" +
"Full page" montage per card) and a README (start-here + folder map + next step).

### 8. Deploy to Vercel (WebP-optimized) — see reference/DEPLOY.md
- Assemble `deploy/` = gallery at root + each version at `/<slug>/` (rewrite gallery paths
  `versions/<slug>/`→`<slug>/`, thumbs→`thumbs/`).
- **Optimize**: convert every PNG → WebP (`cwebp -q 82`, keeps alpha) and sed-rewrite refs
  `.png`→`.webp`. This took the canlah bundle 108M → 5.1M with no visible loss. Verify by
  rendering a deploy page and Reading it.
- `vercel deploy --prod ./deploy --yes` (needs `vercel login` once — interactive, the user
  runs `!vercel login`). Then fetch/screenshot the live URL to confirm.

## Folder convention (per project)
```
<project>/
  index.html            gallery (start here)
  README.md
  versions/<slug>/       self-contained pages (index.html + assets/)
  deploy/                webp-optimized deploy bundle (+ vercel.json cleanUrls)
  assets/logo/ assets/img/<vN>/   real logo + BO imagery (source)
  _design/BRIEF.md  _design/*jobs*.json
  _tools/  _renders/verify/ (montages+thumbs = verification evidence)
```
Keep top level user-facing; process files under underscore folders. Local git commit at
each milestone (foundation → build → enhance → deploy). Don't push to a remote without
asking — these hold brand assets + competitor screenshots.

## Hard-won gotchas (don't relearn these)
- **Anti-slop must be MECHANICAL/binary**, not "use sparingly" — models ignore soft limits.
  0 emoji · 0 rainbow gradient · 0 pastels · ≤1 accent hue · no centered-card-stack default.
- **Restraint ≠ zero imagery.** A page can be too bare. One full-bleed "moment" + faint
  global texture fixes "flat empty" without going busy. Rhythm: dense → calm → dense.
- **Legibility first** when adding background images: scrim or reserved calm zone, always.
- **Every BO prompt reserves a calm zone** where text will sit, and bans AI clichés.
- **`fullPage` lies** with scroll-reveal sites → use the montage method.
- **WebP before deploy** or retina PNGs make a 100M+ bundle that loads slowly when shared.
- bo_image.py key is **env-only** (no hardcoded keys, ever).

See: reference/DIRECTIONS.md · reference/ANTI-SLOP.md · reference/IMAGE-PROMPTS.md ·
reference/MOTION.md · reference/DEPLOY.md · the example BRIEF + jobs JSON.
