# Anti-slop rules + pre-flight (binary, not "use sparingly")

Models ignore soft guidance ("use restraint"). Every rule here is MECHANICAL so it can be
grepped/counted. The build + enhance agents must self-check against this before finishing.

## The binary pre-flight (must all pass per page)
- **0 emoji** anywhere.
- **0 rainbow / multi-hue gradients.** (Single-hue alpha ramps for image scrims/protection are OK — they're not color.)
- **0 pastel decorative palette** (no pastel green/peach/pink/sky as decoration).
- **≤ 1 accent hue family.** Color = meaning (link / one CTA / one stat), never decoration.
- **No `box-shadow` glow-spam.** (Cinematic direction may use rim-light *with intent*, not everywhere.)
- **No default centered-card-stack.** Use a real asymmetric grid / editorial composition.
- **Headlines are statements**, not feature labels ("Run performance marketing without breaking your brand", not "Our Features").
- **≤ 3 type sizes per viewport.** Hierarchy via scale/weight/space.
- **Hairlines, not boxes** (1px, low-opacity rules).
- **Real assets only** — real logo + generated/real imagery. No clip-art, no glowing-brain/robot/circuit AI clichés.
- **Responsive**: no overlap/clipping/overflow at 390px.
- **Legibility**: every text-over-image has a scrim or reserved calm zone; body text passes AA.

## The two failure modes to kill (name them in the brief)
1. **Cartoon / game-company** = rainbow gradients + pastels + bouncy rounded mascots + springy motion.
   Fix: kill the palette, mature the mascot (small/precise/witty, not blown-up-bouncy), restrained motion.
2. **Generic dark-SaaS template** = flat empty black, centered card stacks, glowing-brain hero,
   purple-blue gradient everything, "AI-powered" everywhere.
   Fix: editorial type, one accent, real imagery with depth, asymmetric grid, statement copy.

## Why this works
"More beautiful" ≠ "more stuff." Premium = confident restraint + a few strong moments + real
craft (type, space, one accent, purposeful motion, real imagery). The binary rules force that;
the rhythm rule (dense→calm→dense, half the sections clean) makes the strong moments land.

## Verify it, don't trust it
Render every page (montage method, see SKILL.md §6), Read it, and check this list by eye +
grep (`grep -c emoji/gradient/box-shadow`). Fix in source, re-render, repeat. A self-reported
"passes" from a build agent is not enough — the human-eye render check is the gate.
