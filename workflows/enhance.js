export const meta = {
  name: 'canlah-redesign-enhance-bg',
  description: 'Enhance the 5 redesign pages with ambient BO background imagery (atmospheric layers, full-bleed moments, scrimmed section backdrops) for more visual beauty, without hurting legibility or adding slop',
  phases: [
    { title: 'Enhance+Verify', detail: 'one agent per version: wire ambient backgrounds tastefully, scrim for legibility, re-render and check' },
  ],
}

const ROOT = '<PROJECT_ROOT>' // EDIT: absolute path to your redesign project

const SHARED = `
GOAL: the page currently uses imagery only at the hero + a couple plates; most mid/lower sections are flat color and look a bit bare. Make the page noticeably MORE BEAUTIFUL by weaving in ambient BACKGROUND imagery — WITHOUT making it busy, slop, or hurting text legibility. This is an enhancement of an already-good page, not a rebuild.

STEP 0 — READ:
  - Read ${ROOT}/_design/BRIEF.md (your direction's design logic + hard anti-slop rules — stay true to it).
  - Read your current page: ${ROOT}/versions/<SLUG>/index.html (understand its sections + existing assets).

STEP 1 — ADD AMBIENT BACKGROUND IMAGERY (tasteful, rhythm-aware):
  Techniques to use (pick what fits your direction — do NOT use all everywhere):
  - 1–2 FULL-BLEED image "moments": a section whose background IS one of the wide images, with the heading placed in the image's reserved calm zone (use parallax via background-attachment or a GSAP y-shift).
  - 2–3 SCRIMMED section backdrops: put an ambient image behind a content section UNDER a scrim so text stays crisp, e.g. background: linear-gradient(<bg-color> at 80–94% alpha, same) , url(./assets/<img>) center/cover;  — tune the scrim so body text passes AA contrast.
  - Optional faint GLOBAL page texture (the bg-paper / bg-linen / bg-concrete / bg-haze) at ~4–10% opacity or as a fixed subtle layer, to kill the "flat empty" feel.
  - Optional corner image fragments / thin image bands as section dividers.
  - Use any of YOUR previously-UNUSED generated assets too (don't waste them).
  RHYTHM RULE: do NOT wallpaper every section. Keep ~half the sections clean (color only) so the image moments land. Dense → calm → dense.
  LEGIBILITY RULE (mandatory): no text sits directly on a busy image without a scrim/overlay or a reserved calm zone. Body text must stay easily readable. When unsure, strengthen the scrim.
  Stay on-palette (your direction's ONE accent only). No rainbow, no pastels, no emoji. Keep motion purposeful (gsap.matchMedia + prefers-reduced-motion).
  Copy any newly-used images from ${ROOT}/assets/img/<VDIR>/ into ${ROOT}/versions/<SLUG>/assets/ and reference with ./assets/ relative paths.

STEP 2 — RE-RENDER & VERIFY (mandatory, iterate at least once):
  - Capture faithful frames: node ${ROOT}/_tools/verify_montage.mjs "file://${ROOT}/versions/<SLUG>/index.html" ${ROOT}/_renders/verify/<SLUG>-enh
  - Read 2–3 of the produced frame PNGs (${ROOT}/_renders/verify/<SLUG>-enh/frame-*.png), especially sections where you added backgrounds.
  - Judge: Is it MORE beautiful now? Is every piece of text still clearly legible (scrim strong enough)? Any busy/slop/overlap/clipping? Does the rhythm hold (not wallpapered)? Fix issues in the HTML, re-render, re-read until it genuinely looks better AND stays legible + premium.

Return the structured result.`

const VERSIONS = [
  { slug: 'v1-swiss-terminal', vdir: 'v1', note:
    `V1 Swiss Terminal — STAY RESTRAINED. Light bone/ink, ONE blue accent. Add at most: ONE full-bleed architectural "moment" (assets/img/v1/band-architecture.png, B&W, headline in its calm zone) used as a section break, PLUS a barely-there global paper texture (assets/img/v1/bg-paper.png) at ~5–8% to remove the flat-white emptiness. Keep it 85% type+space — the beauty is precision, not busy imagery. hero-object.png already used.` },
  { slug: 'v2-cinematic-dark', vdir: 'v2', note:
    `V2 Cinematic Dark — go richest. New: assets/img/v2/bg-nebula.png (atmospheric depth behind the Style Genome / metrics / CTA sections, dark, scrimmed lightly), assets/img/v2/bg-atelier.png (full-bleed quiet "moment" for platform or a quote). Already used: hero.png, vault.png, instruments.png. Make the flat dark mid-sections feel like a lit gallery with depth. Cyan accent only.` },
  { slug: 'v3-warm-editorial', vdir: 'v3', note:
    `V3 Warm Editorial — warm & tactile. USE the currently-UNUSED assets/img/v3/plate.png (clay sculptural plate — perfect as an editorial image plate or a full-bleed "moment"). New: assets/img/v3/bg-linen.png (faint global warm linen texture behind sections to kill flat cream), assets/img/v3/bg-plaster.png (scrimmed backdrop for the manifesto or Style Genome section, text in the calm lit area). Clay accent only. Magazine warmth, not busy.` },
  { slug: 'v4-kinetic-bold', vdir: 'v4', note:
    `V4 Kinetic Bold — bold graphic moments. New: assets/img/v4/band-graphic.png (full-bleed high-contrast band behind a big statement — consider an orange duotone/blend so it's on-brand, text in the calm left zone), assets/img/v4/bg-concrete.png (subtle off-white texture behind a section to remove flatness). Already used: plate.png, motion.png. Signal-orange accent only. Energetic, controlled, legible.` },
  { slug: 'v5-living-system', vdir: 'v5', note:
    `V5 Living System — atmospheric depth. New: assets/img/v5/bg-deepfield.png (deep-space field behind the funnel / metrics sections, scrimmed so text reads), assets/img/v5/bg-haze.png (soft violet haze backdrop behind a section or the CTA). Already used: field.png, texture.png + the live genome canvas. Keep the canvas as the star; backgrounds add depth to the flat-dark sections. Violet accent only.` },
]

const SCHEMA = {
  type: 'object',
  required: ['slug', 'passes', 'legible', 'summary'],
  properties: {
    slug: { type: 'string' },
    images_added: { type: 'array', items: { type: 'string' } },
    sections_kept_clean: { type: 'integer' },
    passes: { type: 'boolean', description: 'looks more beautiful + premium, not busy/slop' },
    legible: { type: 'boolean', description: 'all text still clearly readable over backgrounds' },
    iterations: { type: 'integer' },
    summary: { type: 'string' },
  },
}

phase('Enhance+Verify')

const results = await parallel(
  VERSIONS.map((v) => () =>
    agent(`${v.note}\n\nSLUG=${v.slug}  VDIR=${v.vdir}\n${SHARED}`,
      { label: v.slug, phase: 'Enhance+Verify', schema: SCHEMA })
  )
)

return { enhanced: results.filter(Boolean) }
