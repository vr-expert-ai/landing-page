# AI Glasses for Business — Landing Page Prototype

Static, self-contained prototype of the VR Expert AI enterprise landing page
(`ai.vr-expert.com/ai-glasses-for-business`), built from
`Enterprise-Landing-Page-Plan.md`.

## Open it

Double-click `index.html`, or serve the folder:

```powershell
# from this folder
python -m http.server 8000   # then open http://localhost:8000
```

No build step, no dependencies. Fonts (Poppins/Inter) load from Google Fonts.

## What's here

```
index.html        all 16 sections, semantic + server-rendered text/links, JSON-LD
css/styles.css    brand tokens (locked) + every section style, responsive
js/main.js        data + interactive modules (progressive enhancement)
assets/hero.mp4   hero video (scroll-scrubbed)
```

## Theme

Clean **all-white** theme. The hero, stats, CTA and footer are light (not the
plan's dark cinematic treatment) — chosen for a modern, minimal feel. Accents
stay orange/teal. A gradient scroll-progress bar sits at the very top.

## Hero video

`assets/hero.mp4` sits on the right of the hero and **scrubs with scroll** —
the clip plays forward across roughly the first 1.2 viewports of scrolling, with
smoothing (lerp) for a fluid feel. Respects `prefers-reduced-motion` (shows a
static first frame). To swap the clip, replace `assets/hero.mp4`.

## Sections (per plan §3)

Hero (dark) · TrustStrip · Annotated hotspot hero · What are AI glasses ·
Types (filter tabs) · Shop by brand · Use-case explorer · Benefit stats (dark,
count-up) · With-vs-without chart + spec compare · Guided selector wizard ·
Recommended products · Why VR Expert · Success stories · FAQ (accordion) ·
Final CTA (dark) · Footer.

## Interactive modules (plan §4)

Hotspot explorer, type filter, use-case explorer (deep-linkable `#remote-support`),
animated count-ups (respects `prefers-reduced-motion`), with/without SVG chart with
metric toggle, 3-step selector wizard, FAQ accordion (+ FAQPage JSON-LD), cart
counter with toast.

## Brand tokens

Orange `#FF9057`, teal `#00BABF`, charcoal `#363636`, page `#FFFFFF`.
Poppins headings / Inter body. **4px radius** default. All in CSS `:root`
variables at the top of `styles.css`.

## Before this becomes real (from plan §11)

- Replace **placeholder stats & success stories** with attributed VR Expert
  deployment data (flagged on-page in the stats section).
- Swap SVG glasses placeholders for real product/lifestyle imagery.
- Confirm slug `/ai-glasses-for-business` vs `/enterprise`.
- Port to the production stack: Next.js (schema/SSR) + Strapi (SEO/content) +
  Medusa (product tiles, real Product+Offer schema).
- Fix legacy footer copy in the live site; add to sitemap + hreflang set.
