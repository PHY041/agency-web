# GSAP motion recipes — the "good effects"

All motion is **purposeful, restrained-but-alive, 60fps**, and ALWAYS wrapped so it
degrades safely. Load GSAP + ScrollTrigger via cdnjs. Never bouncy/springy (that reads toy).

## The wrapper (mandatory)
```js
gsap.registerPlugin(ScrollTrigger);
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  // ALL motion goes here — reduced-motion users get the static, fully-visible page
});
// Safety net: if GSAP fails to load, reveal everything (never leave opacity:0 stuck)
window.addEventListener('load', () => {
  if (!window.gsap) document.querySelectorAll('.rev,[data-reveal]').forEach(e=>e.style.opacity=1);
});
```
Reveal elements start at `opacity:0` in CSS, but add a `requestAnimationFrame` pass that
reveals anything already in the fold so synthetic captures + no-JS users see content.

## Core recipes (used across the 5 directions)
- **Mask-reveal headline** (load): wrap lines in a clip; `gsap.from(lines,{yPercent:110,
  duration:1,stagger:.08,ease:'power4.out'})`. The signature "settle".
- **Scroll reveal**: `ScrollTrigger.batch('.rev',{onEnter:b=>gsap.to(b,{opacity:1,y:0,
  stagger:.08}),start:'top 85%'})`. Elements start `opacity:0; y:24`.
- **Hairline draw-in**: animate `scaleX:0→1` (transform-origin left) on 1px rules; or an
  accent underline that draws under a headline word.
- **Background parallax** (the depth on ambient images): put the image in its own layer,
  `gsap.to(layer,{yPercent:-12, scrollTrigger:{trigger:section,scrub:true}})`. Keep range
  small; image must stay covering (scale 1.1) so no edge gap.
- **Pinned funnel / scrollytelling** (V2/V5 — the 3-agent CanArt→CanMarket→CanSell): 
  `ScrollTrigger.create({trigger:sec,pin:true,start:'top top',end:'+=200%',scrub:true,
  onUpdate:self=>{const i=Math.min(2,Math.floor(self.progress*3)); setStage(i);}})` — cross-fade
  the image, fill progress segments, swap the index label. Desktop-only; stacks on mobile.
- **Number counters**: `gsap.to({v:0},{v:target, duration:1.6, snap:{v:1}, onUpdate, 
  scrollTrigger:{start:'top 85%',once:true}})`. Use `data-count` targets (e.g. 2, 768, 7).
  ⚠️ a counter caught mid-animation looks like a wrong number in a static frame — verify the target.
- **Kinetic marquee** (V4): a horizontal track translated infinitely; optionally
  scroll-velocity skew: `ScrollTrigger` `onUpdate` sets `skewX` from `self.getVelocity()`.
- **Living canvas field** (V5 Style Genome): a lightweight `<canvas>` particle/vector field,
  `requestAnimationFrame`, **pause when offscreen** (IntersectionObserver) for 60fps. Points
  drift + connect within a radius; the accent color only. This is the "wow" centerpiece.
- **Grain overlay** (cinematic): a fixed SVG/`feTurbulence` or tiny PNG at ~3-5% opacity.
- **Magnetic CTA** (subtle): translate the button a few px toward the cursor on mousemove.

## Legibility scrim for text over imagery (do this every time)
```css
.bg-section{
  background: linear-gradient(100deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 88%, transparent) 55%, transparent 100%),
              url(./assets/bg.webp) center/cover;
}
```
Tune the alpha stops until body text passes AA. Text lives in the opaque side; the image
breathes on the other. On mobile, strengthen to a top-down scrim so nothing collides.

## Rhythm (so motion + imagery land)
Dense moment → calm section → dense moment. Keep ~half the sections clean color-only.
If every section moves and has a background, it reads busy = slop. Restraint makes the
big moments hit.
