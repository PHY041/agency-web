> NOTE: This is a sanitized EXAMPLE brief. Replace every [placeholder] and the product specifics
> (agent names, Style Genome, tagline) with the real brand you are designing for.

# Canlah.AI Website Redesign — Master Brief & 5 Design Directions
2026-06-08 · overnight build · 5 distinct, animated, design-forward, NO-AI-slop landing concepts

## The problem we're solving
Current canlah.ai reads **cartoonish / like a game company** — the culprit is the
**rainbow gradient signature + pastel palette + bouncy rounded mascots**, plus a 60,000px
dark page that's mostly empty black (unfinished, not premium). We must land somewhere that
can stand next to **Sierra, Artisan, 11x, Harvey, Jasper, Devin** — but ALSO not be a
generic dark SaaS template. Design-forward, motion-rich, no AI flavor.

## Hard rules (apply to ALL 5 versions)
- **NO rainbow gradients. NO pastel green/peach/pink/sky.** That palette is what reads cartoon. Kill it.
- **One accent does the work.** Each version gets ONE accent color (defined per direction). Color = meaning, never decoration.
- **Type carries the design**, not effects. Max 3 type sizes per viewport. Real hierarchy through scale/weight/space.
- **Motion is purposeful and restrained-but-alive**: scroll reveals, parallax, kinetic type, line-draws. GSAP + ScrollTrigger. Never bouncy/springy/cartoon. 60fps. Respect `prefers-reduced-motion`.
- **Hairlines, not boxes.** Borders 1px at low opacity. Generous negative space (the opposite of "empty black" — space with intent, anchored by type/imagery).
- **Real assets only.** Use the real logo (`assets/logo/`) and BO-generated imagery (`assets/img/vN/`). No emoji. No stock-looking clip art. No generic "AI glowing brain" clichés.
- **Anti-slop pre-flight** (mechanical, must pass): 0 emoji · 0 rainbow gradient · ≤1 accent hue family · 0 `box-shadow` glow-spam (cinematic version excepted, used with intent) · no center-everything-stacked-cards default · headlines are statements not feature-labels.
- Single self-contained `index.html` per version (inline `<style>` + GSAP via CDN + a small `<script>`). Desktop-first 1440, but must not break at 390 mobile. Real, finished, top-to-bottom.

## Brand identity (keep — but mature it)
- **Mark**: the "OK-hand 👌 + winking face" gesture (the Singlish *"can lah!"* = "yes, can do"). Monochrome black + 2 grays. Files in `assets/logo/`. Use it SMALL and PRECISE (nav, footer, a single hero accent) — never blown-up-and-bouncy. The wink is wit, delivered with restraint.
- **Wordmark**: `Canlah.AI`, rounded bold sans (in the logo files). Pair with the chosen display face per version.
- **Meaning to lean on**: *"can lah"* = quiet confidence, "it can be done." That's the tone: assured, not hypey.

## Positioning & real content (use this copy across all 5 — same truth, different design voice)
- **Tagline**: "Run performance marketing without breaking your brand."
- **One-liner**: AI agents for commerce that grow your brand instead of eroding it.
- **The enemy**: *Unconstrained Performance* — speed without memory; growth that flattens the brand.
- **The moat**: **Style Genome™** — 768-dimensional Brand Memory vectors. Every agent acts inside your brand, not around it. "Creative intelligence within structure."
- **The product = a team of AI agents / digital employees** organized as a funnel that compounds:
  - **CanArt** — creative & content agent (引流 / attract): on-brand images, listings, video.
  - **CanMarket** — performance marketing agent (转化 / convert): campaigns, GEO/SEO, always on-brand.
  - **CanSell** — sales & retention agent (成交 / close+retain): conversation, follow-up, CRM.
  - Shared **Brand Memory** underneath all three = the compounding loop.
- **Proof**: [headline revenue/traction figure] · [notable award] · clients incl. [Client A, Client B, Client C] *(use the brand's real proof here)*.
- **Team**: [Founder name, credential] · [Co-founder, credential] *(use the brand's real team here)*.
- **Section skeleton** (each version arranges/names to taste): Nav → Hero → trust/client bar → the 3-agent suite (funnel) → Brand Memory / Style Genome (the moat) → platform-in-action → proof/metrics → team or manifesto → final CTA → footer. EN primary; a few CN accents welcome (bilingual brand).

## What we learned from the competitor archive (apply, don't copy)
- **Sierra / Harvey** = trust through restraint: editorial type, near-mono, huge whitespace, almost no effects. Premium = confidence to leave space empty *with* a strong type anchor.
- **Artisan (Ava) / 11x (Alice/Julian) / Qualified (Piper)** = the digital employee gets a NAME, a FACE, a dedicated page. Persona pages convert. Our CanArt/CanMarket/CanSell can be characters — but rendered as credible "colleagues," not cartoons.
- **Devin / Artisan dark** = cinematic dark done right: depth, one electric accent, real product imagery, glow used with intent (not spammed).
- **Jasper / Icon** = bold brand-forward: giant confident statements, limited palette, the brand device as hero.
- **Across all premium sites**: real screenshots/product UI shots build credibility; tasteful motion on scroll; tight grid; mono micro-labels as "instrumentation."

---

# THE 5 DIRECTIONS (each has a distinct LOGIC, palette, type, motion thesis)

## V1 — "Swiss Terminal"  ·  trust through restraint
**Logic**: Beat the cartoon read by going maximally disciplined — the Harvey/Sierra move. The brand earns trust by *withholding*. Mostly monochrome, type-led, the OK-mark appears once, tiny and perfect.
- **Palette**: ink `#0B0B0C` on bone `#F4F2ED` (light-led, inverts the dark cliché), single accent **electric blue `#1F4DFF`** used only on links/one CTA/one stat. Grays for everything else.
- **Type**: a tight grotesk display (e.g. `Söhne`-like → use `Inter Tight`/`Space Grotesk` via Google) at huge sizes; `DM Mono` uppercase micro-labels as section instrumentation; body `Inter`.
- **Layout**: strict 12-col hairline grid, asymmetric. Big editorial headlines. Numbers (your key stats) set as oversized figures.
- **Motion**: line-draw dividers on scroll, mono labels type-in, slow mask-reveal of headlines, a thin accent underline that tracks. Nothing bounces.
- **Imagery**: minimal — one monochrome high-contrast abstract (a precise studio object), used small. The page is 90% type+space.
- **Why it wins**: instantly "serious software company," zero toy energy.

## V2 — "Cinematic Dark Atelier"  ·  premium dark, done right
**Logic**: Keep dark (brand-aligned) but transform "empty black SaaS" into a cinematic, gallery-lit canvas. Devin/Artisan-dark energy. Imagery is the protagonist.
- **Palette**: near-black `#070708` → deep ink, text bone `#ECEAE3`, single accent **cyan-ice `#46E0E0`** (cool, restrained) as rim-light/lines only. Deep shadow for depth.
- **Type**: editorial serif display (e.g. `Fraunces`/`Newsreader`) for headlines (gives "atelier/maison" gravitas, anti-tech-bro) + `Inter` body + `DM Mono` labels.
- **Layout**: full-bleed cinematic hero (BO image as canvas, calm dark zone reserved for headline), image-as-canvas narrative sections, half-and-half image+text.
- **Motion**: parallax depth on hero, slow scale on imagery, scroll-pinned reveal of the 3-agent funnel, soft rim-light pulses on hover (intentional, not spam), grain overlay.
- **Imagery**: BO-generated cinematic dark renders — sculptural objects, a "brand vault," lit product stills. The richest imagery of the 5.
- **Why it wins**: feels like a luxury brand studio that happens to run on AI; premium, not playful.

## V3 — "Warm Editorial / Brand Atelier"  ·  reject SaaS entirely
**Logic**: The boldest reframing — Canlah is a *Brand* company, so the site looks like a premium brand/consultancy publication, not a tool. Warm, paper, magazine. Directly answers "not simple SaaS." (Sierra's warmth, pushed further.)
- **Palette**: warm bone/cream `#F1EBDE`, ink `#1A1714`, single accent **burnt sienna/clay `#C2502E`** (warm, human, anti-tech). Soft warm grays.
- **Type**: large serif (`Fraunces`/`Spectral`) display + humanist sans body (`Inter`/`Mona Sans`) + mono labels sparingly.
- **Layout**: editorial magazine grid — drop caps, pull-quotes (the manifesto: "Run performance marketing without breaking your brand"), generous margins, image plates.
- **Motion**: gentle paper-like reveals, text that settles, a horizontal "brand memory" gallery scroll, underline draws. Calm and confident.
- **Imagery**: BO-generated warm, tactile, editorial stills (materials, swatches, a physical "brand book" motif) — makes "Brand Memory" feel tangible.
- **Why it wins**: nothing else in the category looks like this; reads as taste & authority, the opposite of a game.

## V4 — "Kinetic Brand-Forward"  ·  confident, the mark as hero device
**Logic**: Bold ≠ cartoon. Take the Icon/Jasper confidence — giant statements, the *"can lah"* wordplay and the OK-mark become a sophisticated hero device (not a bouncy mascot). High contrast, kinetic type.
- **Palette**: off-white `#FAFAF7` + ink `#101012`, single accent **signal red-orange `#FF4D1C`** for one CTA + kinetic accent. Mono grays. (Or a high-contrast inverse hero block.)
- **Type**: oversized variable display (`Anton`/`Archivo Expanded`/`Inter Tight` heavy) for marquee statements; the wordmark integrated. Mono labels.
- **Layout**: big hero statement ("It can be done. **Can lah.**"), kinetic marquee of capabilities, bold section dividers, the 3 agents as bold numbered chapters.
- **Motion**: kinetic horizontal marquee, scroll-velocity-skew type, the OK-mark draws/animates once on load (SVG path), big section wipes, magnetic CTA. Energetic but controlled.
- **Imagery**: graphic, high-contrast — BO renders treated as duotone/graphic plates; the mark as a recurring graphic motif.
- **Why it wins**: keeps Canlah's wit and energy but expresses it as *confident design*, not toy.

## V5 — "Living System / Overdrive"  ·  motion-as-the-story
**Logic**: Push the technical ceiling — the differentiator IS the interaction. Tell the Brand-Memory compounding loop as a scroll-driven, animated journey. The 768-dim Style Genome becomes a living visual.
- **Palette**: deep space `#08090C`, text `#E8EAF0`, single accent **violet-electric `#7C5CFF`** (the one brand color we keep, matured) used as energy/flow only. Subtle.
- **Type**: `Space Grotesk`/`Inter Tight` display + `DM Mono` + `Inter` body.
- **Layout**: pinned scroll narrative: hero → the funnel (CanArt→CanMarket→CanSell) drawn as an animated flow → Style Genome as a living particle/vector field → metrics counter → CTA.
- **Motion**: GSAP ScrollTrigger pinned sections, an animated canvas/SVG "brand genome" field (lightweight, performant), scroll-scrubbed funnel diagram, number counters, connective line-draws between agents. The "wow" version.
- **Imagery**: mostly generative/canvas + a couple BO renders as texture. Motion does the heavy lifting.
- **Why it wins**: demonstrates the product's intelligence through the medium itself; memorable, ownable, clearly not a template.

---

## Build notes for each version agent
- Folder: `versions/vN-<slug>/index.html` (self-contained). Copy needed logo files into `versions/vN-<slug>/assets/`. Reference BO imagery from `../../assets/img/vN/` (already generated) — copy what you use into local `assets/`.
- GSAP: `<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>` + ScrollTrigger plugin CDN. Wrap motion in `gsap.matchMedia()` + honor `prefers-reduced-motion`.
- Fonts via Google Fonts `<link>`. Pick faces named in the direction.
- Use the REAL copy/positioning above. Full page, all sections. Finished, not a stub.
- Footer: small mono, the mark, "© 2026 Canlah.AI", the tagline.
- Self-check against the anti-slop pre-flight before finishing.
