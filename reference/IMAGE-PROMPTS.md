# BO (gpt-image-2) prompt patterns — the "good pictures" recipes

These are the patterns that produced clean, premium, photoreal imagery with ZERO AI slop
in the canlah run. gpt-image-2 is strong and literal — describe a *photograph/render*, not
a concept.

## Universal rules (put these in EVERY prompt)
- **Reserve a calm zone for text**: e.g. "vast empty negative space on the left/right two-
  thirds", "a large calm dark zone occupying the left half for text overlay". This is what
  makes an image usable as a hero/background instead of just a picture.
- **Ban AI clichés explicitly**: end with "no text, no logo, no UI" and avoid the whole
  glowing-brain / circuit-board / humanoid-robot / hologram family. Never ask for "AI",
  "futuristic", "technology" — ask for real objects, materials, light, architecture.
- **Name the medium + lighting**: "cinematic dark studio photograph", "editorial black-and-
  white fine-art photograph", "warm editorial still life, soft morning daylight", "macro
  product photography, shallow depth of field". Medium words drive realism.
- **Palette-match the page**: state the exact mood/colors (near-black + ice-cyan rim;
  warm bone/cream + terracotta; off-white + hard shadow). One accent only.
- **Sizes**: hero 1536x1024 or 2560x1440 (QHD ≈ practical max; long edge ÷16). texture/plate
  1024–1536. quality `high` for heroes (~60–120s, run batched in background), `medium` for textures.

## HERO patterns (the protagonist, calm zone for headline)
- Cinematic dark: "Cinematic dark studio photograph of a single faceted obsidian monolith
  floating in a near-black void, one thin ice-cyan rim light tracing a single edge, deep
  shadow falloff, museum gallery lighting, a large calm completely empty dark zone on the
  left half for text overlay, ultra-premium product render, subtle film grain, photoreal,
  no text, no logo, no UI"
- Swiss/editorial mono: "Editorial black-and-white fine-art photograph of a single precise
  matte concrete monolith on a seamless bone-white studio backdrop, brutalist minimalism,
  high-key soft lighting, vast empty negative space on the right two-thirds, fine film
  grain, museum quality, no text, no people"
- Warm editorial still life: "Warm editorial still life: an open premium clothbound brand
  book, layered paper swatches and a terracotta-clay ceramic object on warm bone-linen,
  soft morning daylight, generous empty negative space upper-left, magazine art direction,
  tactile analog texture, photoreal, no text"
- Bold graphic (duotone-ready): "High-contrast graphic studio photograph of a single bold
  abstract sculptural form, strong directional light with one hard crisp shadow, stark
  off-white backdrop, composition built for a duotone treatment, photoreal, no text"

## AMBIENT BACKGROUND patterns (sit BEHIND text under a scrim; mostly empty)
The fix for flat/bare mid-sections. Low-contrast, calm, edge-to-edge, no focal subject.
- Dark atmospheric depth: "Abstract very dark atmospheric depth field, deep near-black void
  with a faint cool ice-cyan glow diffusing through soft volumetric haze in one corner, the
  rest vast empty black, low contrast, cinematic, plenty of calm dark space, no objects, no text"
- Deep-space field: "Abstract dark deep-space field of extremely fine faint luminous points
  across a near-black canvas with a soft electric-violet glow toward one edge, vast calm
  empty dark areas for text, premium minimal generative aesthetic, low contrast, no UI, no objects"
- Warm plaster backdrop: "Warm bone plaster wall lit by soft directional afternoon daylight
  casting a gentle gradient and one faint long shadow, vast empty calm surface for text
  overlay, warm minimal gallery mood, photoreal, no objects, no text"
- Architecture band (B&W moment): "Editorial black-and-white architectural photograph of a
  single brutalist concrete plane meeting raking daylight, vast calm low-contrast negative
  space across the upper and left two-thirds for text overlay, fine grain, museum minimalism,
  no people, no text"

## TEXTURE patterns (faint global layer at ~5–10% to kill flat emptiness)
- "Extremely subtle near-white warm bone paper-and-plaster texture, very fine grain, almost
  flat, edge-to-edge seamless, no focal subject, designed to sit faintly behind text, no text"
- "Soft warm cream linen and bone paper texture, gentle daylight, very subtle fold shadows,
  edge-to-edge seamless, calm low-contrast, no focal subject, no text"

## Workflow
- Batch via `tools/bo_image.py --batch jobs.json --workers 4`. See the two example job
  files (`img_jobs-example.json` heroes/plates, `img_jobs_bg-example.json` ambient/texture).
- **Read every output**; re-roll misses (tweak the calm-zone + medium words). gpt-image-2
  also does image edits (`/images/edits`, multipart) for logo-aware composition if needed.
