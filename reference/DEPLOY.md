# Deploy + archive (WebP-optimized Vercel, GitHub)

## Assemble a single-site deploy bundle (gallery + all versions under one URL)
```
deploy/
  index.html        gallery (rewrite paths: versions/<slug>/ → <slug>/ ; _renders/verify/ → thumbs/)
  <slug>/           each version (index.html + assets/)
  thumbs/           hero + montage thumbnails
  vercel.json       {"cleanUrls": true, "trailingSlash": false}
```
Build it from the project: `cp -r versions/<slug> deploy/<slug>`, copy thumbs, then
`sed -e 's#versions/##g' -e 's#_renders/verify/#thumbs/#g' index.html > deploy/index.html`.

## Optimize to WebP BEFORE deploy (critical — retina PNGs = 100M+ bundle, slow to share)
For each version's `assets/` + `thumbs/`: convert every PNG → WebP, then rewrite refs.
```bash
find deploy/<slug>/assets -name '*.png' | while read f; do
  cwebp -quiet -q 82 "$f" -o "${f%.png}.webp" && rm "$f"; done
sed -i '' -e 's/\.png"/\.webp"/g' -e 's/\.png)/\.webp)/g' -e "s/\.png'/\.webp'/g" deploy/<slug>/index.html
```
WebP keeps alpha (logos fine) and is universally supported. The canlah bundle went
**108M → 5.1M** with no visible loss. SVGs untouched. ⚠️ cwebp can't encode images
>16383px tall (very long full-page screenshots) — PIL-resize those first or keep as PNG.
**Verify**: render a deploy page headless and Read it — confirm WebP images display.

## Deploy
- One-time auth (interactive — the USER runs it): `!vercel login`.
- `cd <project> && vercel deploy --prod ./deploy --yes` → prints the URL.
- Confirm live: screenshot the URL (`tools/shot_one.mjs`) and Read it.
- Custom domain / project name: `vercel` will prompt or use `--name`; link a domain in dashboard.

## GitHub archive
- `gh repo create <owner>/<name> --public|--private --source . --push` (needs `gh auth status` OK).
- `.gitignore`: `node_modules/`, raw verify frames, `.DS_Store`. Keep the webp deploy/ + montages.
- Commit milestones: foundation → build → enhance → deploy.
- ⚠️ Publishing decisions are the user's: brand assets + **competitor screenshots** going public
  is a real choice. Competitor-screenshot reference galleries are common practice (land-book,
  lapa.ninja, refero) and the gallery links each shot to its live source — but confirm
  public-vs-private and the owner/org with the user before pushing.

## The competitor archive is itself a deployable asset
The `Research/competitor-landing-pages-.../` gallery (index.html + screenshots) deploys the
same way (WebP the screenshots first) → a browsable "UI/UX reference wall" URL for designers.

## ⚠️ Gotcha: trailing-slash breaks relative asset paths (img 404)
A multi-page static deploy where each page lives at `/<slug>/index.html` and references
`./assets/...` will 404 its images when the page is opened WITHOUT a trailing slash
(`/<slug>` → relative `./assets/x` resolves to the site ROOT `/assets/x`, not `/<slug>/assets/x`).
Vercel with `cleanUrls` serves `/<slug>` but does NOT add the slash. FIX: set
`"trailingSlash": true` in vercel.json (308-redirects `/<slug>` → `/<slug>/`). Verify with the
NO-slash URLs (`tools/check_images.mjs https://site/<slug>` without the slash) — testing only the
slashed URL hides the bug.
