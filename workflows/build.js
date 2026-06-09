export const meta = {
  name: 'canlah-redesign-build-5',
  description: 'Build 5 distinct animated design-forward canlah.ai landing concepts (HTML+GSAP) from the brief, each self-rendered and polished against an anti-slop checklist',
  phases: [
    { title: 'Build+Polish', detail: 'one agent per direction: build self-contained index.html, screenshot, read render, fix slop, re-verify' },
  ],
}

const ROOT = '<PROJECT_ROOT>' // EDIT: absolute path to your redesign project

const SHARED = `
You are building ONE of five competing redesigns of the canlah.ai marketing site. The bar: it must stand next to Sierra, Artisan, 11x, Harvey, Jasper, Devin — design-forward, premium, motion-rich, ZERO AI-slop, and explicitly NOT cartoonish and NOT a generic dark-SaaS template.

STEP 0 — READ FIRST (mandatory, do not skip):
  - Read ${ROOT}/_design/BRIEF.md  (full shared content, positioning, real copy, hard rules, anti-slop pre-flight, and the spec for ALL five directions). USE THE REAL COPY in there — never lorem, never invented metrics.
  - You may glance at the competitor archive at <COMPETITOR_ARCHIVE>/screenshots/ (Read 2-3 relevant company screenshots that match your direction for grounding) but keep it brief.

STEP 1 — BUILD a single self-contained ${ROOT}/versions/<SLUG>/index.html:
  - Inline <style> (no external CSS files). Google Fonts via <link>. GSAP 3.12.5 + ScrollTrigger via cdnjs. A small inline <script> for motion.
  - mkdir ${ROOT}/versions/<SLUG>/assets and COPY into it the logo files you use (from ${ROOT}/assets/logo/) and the generated images you use (from ${ROOT}/assets/img/<VDIR>/). Reference them with relative ./assets/ paths so the page is portable.
  - Logos available in ${ROOT}/assets/logo/: canlah-wordmark.svg (gray/black vector — recolor via CSS path{fill:}), canlah-mark.png (black mark on white), canlah-mark-black.png (black on transparent, for LIGHT bg), canlah-mark-white.png (white on transparent, for DARK bg), canlah-horizontal-on-light.png, canlah-horizontal-on-dark.png. Use the mark SMALL and precise. Keep brand wit, lose the toy energy.
  - Build the FULL page top-to-bottom (nav, hero, client/trust bar, the 3-agent suite funnel CanArt→CanMarket→CanSell, Brand Memory / Style Genome moat, platform-in-action, proof/metrics, team or manifesto, final CTA, footer). Finished, not a stub. EN primary, a few CN accents OK.
  - Motion: wrap in gsap.matchMedia(); honor prefers-reduced-motion (no motion if reduced). Purposeful scroll reveals / parallax / kinetic type per your direction. 60fps, never bouncy.
  - Responsive: desktop-first 1440 but must not break at 390 mobile.

STEP 2 — SELF-RENDER & POLISH (mandatory, iterate at least twice):
  - Screenshot: node ${ROOT}/_tools/shot_one.mjs "file://${ROOT}/versions/<SLUG>/index.html" ${ROOT}/_renders/<SLUG>.png
  - Read that PNG. Judge it like a senior designer: Is the type hierarchy real? Is there an accidental rainbow/pastel/glow-spam? Any emoji? Any broken layout, overlap, empty dead zones, clipped text, images not loading? Does it read premium or templated? Does it look like a game/toy (FAIL) ?
  - Fix issues directly in the HTML, re-screenshot, re-read. Repeat until it genuinely passes the anti-slop pre-flight in BRIEF.md and looks shippable.
  - Above all: it must NOT look AI-generated-generic and must NOT look cartoonish.

Return the structured result.`

const VERSIONS = [
  { slug: 'v1-swiss-terminal', vdir: 'v1', spec:
    `DIRECTION = V1 "Swiss Terminal" (see BRIEF). Trust through restraint, light-led. Palette: ink #0B0B0C on bone #F4F2ED, ONE accent electric blue #1F4DFF (links/one CTA/one stat only), grays elsewhere. Type: Space Grotesk (or Inter Tight) huge display + DM Mono uppercase micro-labels + Inter body. Strict 12-col hairline grid, asymmetric, oversized figures (your key stats). Motion: line-draw dividers, mono labels type-in, slow mask-reveal headlines, tracking accent underline. Nothing bounces. Imagery minimal: assets/img/v1/hero-object.png used small. Logo: canlah-mark-black.png + ink wordmark. 90% type+space.` },
  { slug: 'v2-cinematic-dark', vdir: 'v2', spec:
    `DIRECTION = V2 "Cinematic Dark Atelier" (see BRIEF). Premium dark done right (NOT empty black). Palette: near-black #070708, text bone #ECEAE3, ONE accent ice-cyan #46E0E0 as rim-light/lines only. Type: Fraunces (or Newsreader) serif display + Inter body + DM Mono labels. Full-bleed cinematic hero using assets/img/v2/hero.png as canvas (headline sits in its reserved dark left zone), image-as-canvas sections, half-and-half. Other imagery: v2/vault.png, v2/instruments.png. Motion: hero parallax depth, slow image scale, scroll-pinned reveal of the 3-agent funnel, subtle rim-light hover, light grain overlay. Logo: white mark. Cinematic, luxury brand-studio energy.` },
  { slug: 'v3-warm-editorial', vdir: 'v3', spec:
    `DIRECTION = V3 "Warm Editorial / Brand Atelier" (see BRIEF). Reject SaaS entirely — looks like a premium brand publication. Palette: warm bone/cream #F1EBDE, ink #1A1714, ONE accent burnt-clay #C2502E, soft warm grays. Type: Fraunces (or Spectral) serif display + Inter/Mona Sans body + sparse mono. Editorial magazine grid: drop caps, pull-quotes (use the tagline as a manifesto pull-quote), generous margins, image plates from assets/img/v3/ (hero.png, material.png, plate.png). Motion: gentle paper-like settle reveals, a horizontal Brand-Memory gallery scroll, underline draws. Calm, confident, tactile. Logo: ink mark. Nothing in the category looks like this.` },
  { slug: 'v4-kinetic-bold', vdir: 'v4', spec:
    `DIRECTION = V4 "Kinetic Brand-Forward" (see BRIEF). Bold != cartoon. Icon/Jasper confidence. Palette: off-white #FAFAF7 + ink #101012, ONE accent signal red-orange #FF4D1C (one CTA + kinetic accent), mono grays; consider a high-contrast inverse ink hero block. Type: oversized heavy variable display (Anton / Archivo Expanded / Inter Tight Black) for marquee statements, integrate the wordmark; mono labels. Hero statement e.g. "It can be done." with "Can lah." as the kinetic payoff. Imagery: assets/img/v4/plate.png + motion.png treated as high-contrast/duotone graphic plates. Motion: kinetic horizontal marquee, scroll-velocity skew on type, the OK-mark draws once on load (animate the SVG, or scale-in the mark cleanly), bold section wipes, magnetic CTA. Energetic but controlled — confident design, not toy.` },
  { slug: 'v5-living-system', vdir: 'v5', spec:
    `DIRECTION = V5 "Living System / Overdrive" (see BRIEF). Motion IS the story. Palette: deep space #08090C, text #E8EAF0, ONE accent electric-violet #7C5CFF as energy/flow only (subtle). Type: Space Grotesk (or Inter Tight) display + DM Mono + Inter body. Pinned scroll narrative: hero → the funnel CanArt→CanMarket→CanSell drawn as an animated connected flow → Style Genome 768-dim shown as a LIVING lightweight <canvas> particle/vector field (performant, requestAnimationFrame, pause when offscreen) → animated metric counters → CTA. Imagery as texture only: assets/img/v5/field.png, texture.png. Motion: GSAP ScrollTrigger pinned sections + scrubbed funnel diagram + number counters + connective line-draws. The "wow" version — memorable, ownable, clearly not a template.` },
]

const SCHEMA = {
  type: 'object',
  required: ['slug', 'file', 'screenshot', 'passes_preflight', 'summary'],
  properties: {
    slug: { type: 'string' },
    file: { type: 'string' },
    screenshot: { type: 'string' },
    passes_preflight: { type: 'boolean' },
    iterations: { type: 'integer' },
    issues_fixed: { type: 'array', items: { type: 'string' } },
    summary: { type: 'string', description: 'one paragraph: the design logic delivered + honest self-assessment' },
  },
}

phase('Build+Polish')

const results = await parallel(
  VERSIONS.map((v) => () =>
    agent(`${v.spec}\n\nSLUG=${v.slug}  VDIR=${v.vdir}\n${SHARED}`,
      { label: v.slug, phase: 'Build+Polish', schema: SCHEMA })
  )
)

return { built: results.filter(Boolean) }
