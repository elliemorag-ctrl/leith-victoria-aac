# CLAUDE.md — Leith Victoria AAC

> Read this file at the start of every session before writing any code.
> It is the single source of truth for design intent. If a request conflicts
> with it, flag the conflict rather than silently choosing.
> Design lead is a senior, award-winning UI designer — the bar is
> Awwwards / CSSDA / DDR, not "good enough for a local club."

---

## 1. The one job of this site
The moment it loads, a visitor should feel they've arrived at an *established,
trustworthy, historic club that is still throwing big punches in 2026.*
Old enough to trust, sharp enough to respect.

**Organising idea:** oversized editorial type with minimal, boldly-treated imagery.
Type carries the frame; photography is sparing and always treated (b&w + grain,
b&w→colour on hover). Confident, friendly, never unserious; "toughness" as a
concept expressed through restraint, weight and grit — never clichés (no glove
icons as decoration, no aggressive red, no flames, no sepia nostalgia).

If a choice makes the site feel like a template / Wix / corporate SaaS page, it is
wrong — reject it even if technically clean.

---

## 2. Architecture (how the build is wired)
- **`css/site.css`** — the shared system: tokens, type scale, every component, motion.
  `url()` paths are relative to `/css`, so assets are referenced as `../fonts/…`.
- **`js/site.js`** — shared behaviour: stat slider, hero parallax, scroll-reveal.
  Everything is guarded by element presence, so the one file is safe on every page.
- **Each page** (`home.html`, `training.html`, …) links both, carries the inline
  SVG icon sprite, and holds only page-specific structure + minimal page CSS.
- **Change the system, not the instance.** If something needs fixing, fix it in
  `site.css`/`site.js` so every page inherits it. Never hardcode a value that
  exists as a token.

---

## 3. Non-negotiables (hard rules)
1. **No drop shadows, anywhere.** Depth comes from contrast, hairline borders and grain.
2. **Grain is part of the brand.** The animated film-grain overlay stays. It is
   sized 150px past every viewport edge on purpose — if you ever resize it, keep
   that overscan or it flickers a border at the edges.
3. **Tiny, refined UI anchors.** Index numbers, hairline rules, overline labels,
   registration/target marks, the slider progress bar. Use them to structure and
   to balance negative space (e.g. the target mark anchoring an empty hero column).
4. **Generous negative space — but not sterile.** Big vertical rhythm; confident margins.
5. **Every page is composed, not assembled.** Sections are frames, not containers.

---

## 4. Colour — monochrome, warm
- `--ink #0B0B0A` (the single darkest value), `--ink-2 #141413`.
- `--paper #F4F2EC` off-white for text (reserve pure white for nothing — paper is the top).
- `--grey-1 #B7B3AB` secondary body, `--grey-2 #928E86` muted meta/labels (both AA on ink).
- **No gold. No accent colour.** Grain + contrast carry the richness. (Gold was
  tried and cut — it read dated. Do not reintroduce it.)
- The club crest keeps its heritage colour as an identity mark; everything else is mono.

---

## 5. Type system
Two families, maximum contrast:
- **Switzer** (variable) — everything structural. Display at weight **800**; body **400**
  (never 500 on dark — it clogs); labels **500–600**.
- **Redaction 50 Italic** — the display-accent face. Its grade-50 degradation
  (notched, photocopied-document texture) *is* the heritage signature. Files live in
  `/fonts` (`Redaction50-Italic.woff2`). **Note:** free for personal use only — the
  club has sponsors, so a commercial licence (MCKL) may be needed before launch. Flag
  if unresolved.

**Redaction usage rules**
- Use it to accent **one word** in a heading (e.g. *Oldest*, *Sessions*, *Classes*,
  *Training*), or a single word in a lead (*Leith*, *four*, *Amateur*). Never a whole
  heading — readability drops.
- Display sizes only (H1–H4). Do not use it below ~30px.
- It sits high in its line box; it is optically nudged down (`translateY(.06–.075em)`)
  in display contexts. Keep that.

**Heading scale** (defined in `site.css` as `.h1`–`.h4`; semantic tag ≠ visual class):
- `.h1` clamp(2.7rem, 8.2vw, **118px**) / lh .84 / tracking **0** — home hero only.
- `.h2` clamp(2.4rem, 6.4vw, **88px**) / lh .88 — page titles (e.g. Training Sessions).
- `.h3` clamp(2rem, 4.6vw, **64px**) / lh .92 — section headings, home class cards.
- `.h4` clamp(1.5rem, 3vw, **40px**) / lh .98 — session cards, small card titles.
- All 800, uppercase. Labels/eyebrows: 11–12px, 600, uppercase, tracking +.12–.14em, `--grey-2`.

**Signal-paragraph pattern** (reusable, especially on text-heavy pages): key phrase in
`--paper` weight 600 (`.sig`), the rest in `--grey-1`. Draws the eye to the point.

---

## 6. Spacing — 4 / 8 grid
Use the scale tokens, not ad-hoc values: `--s1 4 · s2 8 · s3 12 · s4 16 · s5 24 ·
s6 32 · s7 48 · s8 64 · s9 96 · s10 120 · s11 160`. Page gutter `--pad`; vertical
rhythm between sections `--section` (clamp 72→160). Footer bottom bar sits **140px**
below the main footer block. Heading sizes may sit off-grid — that's fine; spacing
should not.

---

## 7. Components & conventions
- **Buttons/links (`.tlink`):** text-roll on hover (translateY + slight skew) + the
  underline **erase** (scaleX from the right). The **arrow does not move** — static,
  using the supplied `#i-arrow` SVG at ~11px. Squared, never pill.
- **Icons:** inline sprite — `#i-arrow` (nav/links, rotate 180° for right),
  `#i-arrowup` (card corner ↗), `#i-target` (registration mark, replaces any asterisk).
  `stroke:currentColor`; keep them small and balanced.
- **Class cards (home):** hairline border, sharp corners, max-width ~640, generous
  stagger between the two; 4:3 b&w image that warms to colour on hover; 64px heading;
  16px body filling the card; uppercase day/time label.
- **Session cards (training):** compact bordered cards stacked in a column; 40px heading;
  time label + ↗ top row; signal-paragraph body.
- **Coach cards:** role + "registered until" label, name, small b&w headshot (→colour on
  hover), short description.
- **Sponsor block:** registration frame — hairline corner brackets at the four corners,
  target marks **on the internal column dividers only** (not the dead centre). Placeholder
  logos until real assets arrive.
- **Forms:** underline fields on transparent, muted placeholders, paper focus border;
  labels are uppercase micro-labels; submit is a `.tlink`.

---

## 8. Motion — deliberate, refined, never distracting
- **Load-in:** hero heading lines rise from a mask (`.linemask`), staggered.
- **Scroll-reveal:** `[data-reveal]` fades/translates up via IntersectionObserver;
  stagger siblings with inline `--d` (e.g. `.06s`, `.12s`).
- **Hero image parallax:** the `[data-parallax]` band drifts its image ~6% within its
  frame on scroll. Subtle.
- **Stat slider (home):** Monolog-style — a progress bar fills over each 5s slide and
  resets; value + label reveal on change; prev/next arrows; index `01 / 04`.
- **Everything respects `prefers-reduced-motion`** (already wired — extend it to any new motion).

---

## 9. Reference sites — borrow the named element, not the whole thing
- **bymonolog.com** — moving/tactile hero, dark tonality, the stat slider mechanic.
- **rideradian.com** — layout restraint and spacing rhythm.
- **athleticsnyc.com/work/arbroath-amateur-boxing-club** — brand-concept reference.
- **adcker.com** — display-type scale and entrance motion.
- **keanis.co.uk** — the subtle full-width image parallax.

---

## 10. Working agreement
1. **Self-review before handing back.** Run the local server, check the affected pages at
   desktop (1440) *and* mobile (390) against §1–§8. Verify computed values (type sizes,
   colours, no horizontal overflow) — don't assume.
2. **Flag, don't guess.** Ambiguity or conflict with this file → say so, offer the on-brief option.
3. **Accessibility is not optional:** semantic HTML, labelled controls, focus-visible,
   body contrast ≥ 4.5:1, reduced-motion.
4. **Real copy only** — never lorem; use real text or a clearly-flagged `[PLACEHOLDER: …]`.
5. **Watch the small stuff:** optical alignment of the serif, balanced negative space,
   consistent rhythm, a micro-anchor where a section feels unbalanced.

---

## 11. Known follow-ups
- Confirm Redaction 50 commercial licence before launch.
- Real photography for coaches Barry & Andy (currently reuse placeholders); real sponsor logos.
- Card day/time labels must match the copy's actual days (watch for Figma placeholder
  mismatches, e.g. a "Tues" label on a Wednesday session).
