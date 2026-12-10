# Reverse-engineering `animejs.com`

Notes taken from the live homepage (view-source + `core.css`, `home.css`, `home.js`),
then re-applied to a different subject: the Kawasaki Ninja H2R.

## 1. Stack

| Layer | animejs.com | Why it matters |
| --- | --- | --- |
| Markup | Hand-written HTML, no SPA | Every section is a real document section. Scroll = document scroll. |
| Styling | 2 stylesheets: `core.css` (design system) + `home.css` (page) | Hard split between reusable primitives and page composition. |
| JS | ES modules, `type="module"`, one entry (`home.js`) | No framework runtime. |
| Animation | **anime.js v4** (`animate`, `createTimeline`, `createScope`, `createAnimatable`, `onScroll`, `stagger`, `splitText`, `scrambleText`) | The site is its own demo. |
| 3D | **Three.js** + `CSS3DRenderer` + a custom labels renderer | Only for the pinned "engine" HUD. |
| Extras | Web components (`<docs-search>`, `<learn-more-button>`, `<funding-level>`) | Small behaviour islands, not a component framework. |

**Conclusion:** vanilla ES modules + Vite + anime.js v4 is the faithful stack. React/Vue
would add a runtime the original deliberately avoids.

## 2. Design system extracted

**Colour** — a dark "ground" (`#1a1a19`) with a light theme (`#dfd9d4`) swapped by
`.theme-light`. Foreground and background are *generated* from two anchors with
`color-mix(in oklab, …)`, so there is one place to tune contrast:

```css
--hex-fg-1 … -8  = mix(--ink-floor N%, --ink)     /* N = 0,16,32,48,72,84,92,100 */
--hex-bg-1 … -8  = mix(--ink N%, --surface)       /* N = 21,18,15,12,9,6,3,0 */
```

Each feature owns a hue (`color-timeline`, `color-text`, `color-layout`…) exposed as
`--hex-current-1…8`; components only ever read `--hex-current-*`. Swapping a section's
accent is one class.

**Type** — two families, strict jobs:
- `DINish` variable (width 125%) for headlines/body. Headlines are huge (up to 4rem),
  `line-height: .865`, `letter-spacing: -.025em`.
- `Ioskeley Mono` for *all* UI text: 11–12px, uppercase, `letter-spacing: .01em`.

**Space** — 4px scale, but layout rhythm comes from `100lvh` spacer divs. Scroll distance
*is* the timing function.

**Surfaces** — `border-radius: .75rem`, 2rem padding, `contour` = `box-shadow: 0 0 0 1px`
ring rather than a border (so it never affects layout). Inset card heads use negative
margins to bleed to the card edge.

**Interaction** — instant colour on hover-in (`--duration-hover-in: 0s`), 125ms on
hover-out. Arrow icons nudge 2px on hover. Everything has a `:focus-visible` state.

## 3. Scroll architecture

```
<section data-chapter="clockwork" data-label="CLOCKWORK"
         data-enter-offset="-135lvh" data-leave-offset="-70lvh">
```

- `[data-chapter]` registers an `onScroll` observer. On enter/leave it toggles
  `.is-in-view`, fades the 400×400 demo, and reveals the feature link list with a
  scaleX line + staggered items.
- The active chapter writes a fixed HUD label (`01 / CLOCKWORK`) and pushes a
  matching code card into the fixed bottom-right `sub-nav`.
- The `sub-nav` also holds a 65-step scroll bar whose red cursor is animated with
  `createAnimatable` and a ghost cursor that lerps behind it.
- `[data-scene="light"]` flips the whole world to the light theme for one section.

## 4. Section grammar

1. `#intro` — headline, npm command, two fixed corner clusters.
2. `#toolbox` — pinned "editor dock" (a fake browser window) + two CTAs.
3. `#features-gallery` — 8 × 100lvh sticky panels, each: heading bottom-left,
   demo dead-centre, three doc links.
4. `#modules` — pinned headline + a "bundle size" stacked bar card that counts up.
5. `#sponsors` — light card grid.
6. `#engine` — a 10000lvh track with a sticky 100lvh HUD, driven by scroll.
7. `#get-started` — a band of falling screenshots behind one card.
8. Footer.

## 5. What we keep vs. change

**Kept:** token architecture, mono-UI/huge-display type pairing, contour cards, 100lvh
spacers, chapter HUD, fixed sub-nav card, sticky feature panels, pinned instrument
section, falling-plate band, arrow-nudge hovers, light-theme inversion.

**Changed:** the subject. Where anime.js shows code cards, the H2R shows telemetry.
Where it has a Three.js HUD, we render a 2D canvas + SVG instrument cluster (no 3D
asset to load, same visual language). Added a procedural engine-sound toggle and a
rider-mode switch, because a motorcycle site can do something a docs site cannot.
