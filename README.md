# agency-web

A Claude Code **skill** that remakes any website / landing page into multiple distinct,
animated, design-forward, **no-AI-slop** concepts — the kind that can stand next to top
agency sites (Sierra, Artisan, 11x, Harvey, Jasper, Devin).

It's the recorded, reusable version of a real overnight run that produced 5 redesign
directions, generated all hero + ambient imagery, animated them with GSAP, render-verified
every page, and deployed them to Vercel.

## What it does (full pipeline)
1. **Competitor archive** — screenshot how the best in the category design (a reference wall).
2. **Brand-asset inventory** — real logo, mark, colors, fonts, positioning.
3. **Imagery** — generate hero + ambient background images with a text-to-image model
   (prompt patterns that avoid AI clichés and reserve calm zones for text).
4. **N design directions** — each with a distinct *logic* (5 proven archetypes included).
5. **Build** — self-contained HTML + GSAP pages, full top-to-bottom, real copy.
6. **Enhance** — ambient background imagery (full-bleed moments + scrimmed backdrops +
   subtle textures) for depth, with mandatory legibility scrims and a dense→calm rhythm.
7. **Render-verify** — a faithful scroll-frame montage method (naive `fullPage` under-captures
   scroll-revealed content), eyeballed against a binary anti-slop pre-flight.
8. **Deploy** — WebP-optimize (a 108M bundle → 5.1M) and ship to Vercel.

## Install
Drop this folder into `~/.claude/skills/agency-web/` (or your plugin skills dir). Claude
Code picks it up automatically. Trigger it by asking to "redesign a site / make N design
directions / make it premium not AI not cartoon / deploy these".

## Layout
- `SKILL.md` — the method, step by step, with the hard-won gotchas.
- `reference/` — `DIRECTIONS.md` (5 archetypes) · `ANTI-SLOP.md` (binary rules + pre-flight)
  · `IMAGE-PROMPTS.md` (the image-prompt recipes) · `MOTION.md` (GSAP effect recipes)
  · `DEPLOY.md` · a sanitized example brief + image-job JSONs.
- `tools/` — `bo_image.py` (image generator, key via env), `shot_one.mjs`,
  `verify_montage.mjs`, `hero_shot.mjs`, `capture_competitors.mjs` (need Node + Playwright).
- `workflows/` — `build.js`, `enhance.js` (multi-agent build/enhance; edit `<PROJECT_ROOT>`).

## Notes
- The image generator reads its key from the `BO_API_KEY` env var (never hardcoded).
- The example brief is sanitized — replace the `[placeholders]` with your real brand.
