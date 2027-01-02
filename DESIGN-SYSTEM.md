# I DJ Events design system (preview)

Lightweight token spec for idj.events. Reuse this file on the owner's other sites: keep the **global** ramps, swap only the **brand** layer.

This preview applies the spec to the home page, public calendar, and contact form. Other routes inherit shared header, footer, and panel tokens where needed for consistency.

## Sources

| Concern | Primary reference |
| --- | --- |
| Usability, tap targets, focus, contrast | Apple Human Interface Guidelines |
| 4px base, global + brand token layers | Microsoft Fluent 2 |
| 8px rhythm, four surface levels | Atlassian Design |
| Spacing tokens, reading type | IBM Carbon |
| Responsive layout | Google Material 3 |
| Grid / max content width | Ant Design |

One spacing scale only: **4px base**, with **8px** as the default rhythm. Do not mix in a second ramp.

## Token layers

1. **Global** (`src/styles/tokens.css`): spacing, type, line height, radius, surfaces, borders, focus, tap size. Site-agnostic.
2. **Brand**: navy, lake, and gold already used on idj.events, plus Cormorant Garamond (display) and Source Sans 3 (UI/body). Brand hues stay; a lighter step is used only when the original shade fails contrast on dark surfaces.

Tokens are plain CSS custom properties, imported into `src/app/globals.css`, and mapped into Tailwind v4 `@theme` so utilities (`bg-surface-2`, `text-gold-400`, `text-base`) resolve to the same values.

## Spacing ramp

| Token | rem | px |
| --- | --- | --- |
| `--ds-space-1` | 0.25 | 4 |
| `--ds-space-2` | 0.5 | 8 |
| `--ds-space-3` | 0.75 | 12 |
| `--ds-space-4` | 1 | 16 |
| `--ds-space-5` | 1.25 | 20 |
| `--ds-space-6` | 1.5 | 24 |
| `--ds-space-8` | 2 | 32 |
| `--ds-space-10` | 2.5 | 40 |
| `--ds-space-12` | 3 | 48 |
| `--ds-space-16` | 4 | 64 |
| `--ds-space-20` | 5 | 80 |
| `--ds-space-24` | 6 | 96 |

Tailwind spacing stays on the same 4px base (`--spacing: 0.25rem`). Prefer 8 / 16 / 24 / 32 / 48 / 64 for stacks and sections.

Content grid: max width `72rem` (Ant-style centered container), page padding 16 / 24 / 32 at default / `sm` / `lg`.

## Type scale

Visible text never goes below **12px**. Body copy and form inputs are **16px**.

| Role | Size | Line height |
| --- | --- | --- |
| Caption / eyebrow / legal | 12px | 1.4 |
| Compact UI / nav | 14px | 1.45 |
| Body, labels, inputs, buttons | 16px | 1.5 |
| Lead | 18px | 1.5 |
| Title sm | 20–24px | 1.35–1.4 |
| Section | 30–36px | 1.25–1.3 |
| Hero | 36–60px | 1.25 |

Display headings use Cormorant Garamond. Everything else uses Source Sans 3.

## Surfaces (dark)

Four levels, separated by lightness and a 1px border. Heavy drop shadows are not used for elevation.

| Level | Token | Hex | Use |
| --- | --- | --- | --- |
| 0 | `--ds-surface-0` | `#0c1929` | Page canvas |
| 1 | `--ds-surface-1` | `#122033` | Header, footer |
| 2 | `--ds-surface-2` | `#18283d` | Cards, panels |
| 3 | `--ds-surface-3` | `#1e3148` | Hover / raised |
| inset | `--ds-surface-input` | `#0e1626` | Form fields |

Panel border: gold at 55% (`rgba(240, 215, 140, 0.55)`), about 4.6:1 on the glass fill.

## Contrast, targets, focus

- Body and muted/placeholder text: **at least 4.5:1**. Muted token `#c5d0e0` is 11.35:1 on surface 0.
- Input borders and other UI boundaries: **at least 3:1**. `--ds-border-ui` `#6b84a3` is 4.70:1 on the input fill (was `#3a4d68` at 2.10:1).
- Text on dark glass that used `lake-700` (`#1d4ed8`, 2.80:1) uses `--ds-brand-lake-on-dark` (`#93c5fd`, 10.40:1).
- Gold labels on dark glass use `--ds-brand-gold-on-dark` (`#f0d78c`).
- Tap targets: **44×44px** minimum, **48×48px** preferred below 768px.
- Every interactive element has a visible `:focus-visible` ring: 2px gold (`#d4af37`) with 2px offset.
- Form fields define hover, focus, disabled, and error (`:user-invalid` / `aria-invalid`) states.

## Motion

Motion tokens live in the global layer and are applied through shared classes, not per-element one-offs.

| Token | Value | Use |
| --- | --- | --- |
| `--ds-duration-press` | 120ms | Press scale |
| `--ds-duration-fast` | 150ms | Quick UI feedback |
| `--ds-duration-base` | 200ms | Hover lift, color |
| `--ds-duration-sparkle` | 600ms | Primary CTA sparkle fade |
| `--ds-ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Transform / shadow |
| `--ds-ease-standard` | `ease-out` | Color |
| `--ds-ease-sparkle` | `ease-out` | Sparkle drift and fade |
| `--ds-press-scale` | 0.98 | `:active` press |
| `--ds-lift-y` | -2px | Pointer hover lift |
| `--ds-sparkle-count` | 8 | Particles per primary press |
| `--ds-shadow-lift` | `0 8px 20px rgba(0,0,0,0.28)` | Hover elevation |

Rules:

- Animate only `transform`, `opacity`, `box-shadow`, and `color`. Never layout properties.
- `.btn` and `.card-interactive`: press to 0.98, then ease back. Pointer hover (`@media (hover: hover)`) lifts 2px with the lift shadow over 200ms. Existing hover color changes stay.
- Calendar day cells and Prev/Next use `.press-feedback` / `.btn-press-only`: press only, no lift.
- Primary gold CTAs (`.btn-primary`) emit 6–10 gold and white sparkles from the press point. Particles use transform and opacity only, `pointer-events: none`, `aria-hidden`, and are removed after the animation. Clicks and `tel:` links are not delayed.
- `@media (prefers-reduced-motion: reduce)`: no transforms, lift, sparkle, hero entrance, shimmer, zoom, scroll reveal, today pulse, check draw, or seasonal particles. Content appears immediately. Focus rings stay visible and unchanged.
- Touch: `touch-action: manipulation` on buttons and cards. Press scale uses `.is-pressed` from `pointerdown` / `pointerup` because `:active` is unreliable on iOS Safari. Hover lift stays inside `@media (hover: hover)`.

### Page motion

These effects are layout-level and run site-wide where the element exists. Content stays visible if JavaScript fails: hidden/entrance states apply only after `html.motion-ready` is set. Nothing delays clicks or navigation.

| Token | Value | Use |
| --- | --- | --- |
| `--ds-duration-hero` | 520ms | Hero fade/slide |
| `--ds-hero-stagger` | 100ms | Headline, then subtext, then CTAs |
| `--ds-hero-rise` | 16px | Hero entrance distance |
| `--ds-duration-shimmer` | 700ms | One gold CTA light sweep |
| `--ds-shimmer-delay` | 800ms | Delay after the CTA appears |
| `--ds-duration-zoom` | 10s | Hero image 1.0 → 1.05, once |
| `--ds-duration-reveal` | 560ms | Scroll fade-up |
| `--ds-reveal-rise` | 20px | Scroll reveal distance |
| `--ds-reveal-stagger` | 70ms | Card stagger, capped at 420ms |
| `--ds-duration-header` | 200ms | Header glass |
| `--ds-duration-check` | 480ms | Success check draw |

- Hero entrance runs once per page load and finishes in under 1s.
- One shimmer only, on the primary gold hero CTA. It never loops.
- Hero zoom is clipped inside the fixed background so it cannot create scrollbars.
- Scroll reveal uses one `MotionRoot` IntersectionObserver (`threshold: 0`, `rootMargin: 64px 0px 18% 0px`) plus scroll, resize, orientation, and visualViewport listeners. A 2.5s fallback reveals anything still hidden. If `IntersectionObserver` is missing, content stays visible.
- After about 80px of scroll, the sticky header keeps a constant outer height. Only background, blur, border, and shadow change. Header glass sets both `backdrop-filter` and `-webkit-backdrop-filter`.
- Text links get a gold underline that scales in from the left on keyboard focus, and on hover only for pointer devices. Links that already use an underline for meaning keep that underline.
- The calendar’s current day gets a gold ring and a soft glow that pulses at most twice, then stays static.
- Contact success keeps the existing thank-you text and adds a drawn check plus the shared sparkle helper.
- Numeric count-up is skipped: the site has no existing numeric stats such as years in business or events played. Do not invent any.

## Seasonal theme

Season is computed on the client from the visitor’s local date. Config lives in `src/lib/seasons.ts`. A blocking boot script sets `data-season` before paint so only the active season’s photo is requested.

| Season | Window | Particles (desktop / mobile) | Background |
| --- | --- | --- | --- |
| Winter | Black Friday until the spring switch | 36 / 18 snow | Cool icy tint `rgba(168, 206, 230, 0.14)` |
| Spring | 14 days before Western Easter through May 31 | 16 / 9 petals | Soft green/blush tint `rgba(180, 215, 170, 0.12)` |
| Summer | June 1 through August 31 | 14 / 8 bokeh glints | Warm golden tint `rgba(232, 184, 109, 0.12)` |
| Fall | September 1 through US Thanksgiving, inclusive | 12 / 7 leaves | Warm amber tint `rgba(180, 92, 42, 0.14)` |

- Easter uses the Anonymous Gregorian algorithm. 2027 spring starts March 14 (Easter March 28). 2028 spring starts April 2 (Easter April 16). 2029 spring starts March 18 (Easter April 1).
- May 31 stays in spring. June 1 starts summer.
- Thanksgiving is the 4th Thursday of November. Fall includes that day. Winter starts the next day, Black Friday. 2027: Thanksgiving November 25, winter starts November 26. 2028: Thanksgiving November 23, winter starts November 24.
- Change `springLeadDays`, `springEnd`, `summerStart`, `summerEnd`, `fallStart`, the Thanksgiving month/weekday/nth rule, and `winterStartOffsetDays` in `src/lib/seasons.ts`.
- `?season=winter|spring|summer|fall` is a visual QA override. Canonical URLs stay unchanged, so the override is not indexed as different content.
- One canvas overlay, `pointer-events: none`, `aria-hidden`, DPR capped, paused when the tab is hidden. Particles fade in about 1s after the hero entrance. If `prefers-reduced-motion` switches to reduce, the loop stops and the canvas is cleared.
- Each page loads one Lake Tahoe photo for the active season only. Heroes serve AVIF through `image-set()` with a WebP fallback, and viewports at 768px or narrower use the `-mobile` variants. Credits live in the footer, `/photo-credits`, and `PHOTO-CREDITS.md`. `/photo-credits` uses the About photo.
- Brand colors, copy, prices, links, gold CTAs, and sparkle stay the same in every season.
- Reduced motion turns the particles off. Static tints may remain.

## Brand layer

Keep:

- Navy `#0c1929` / `#152a45` / `#1e3a5f`
- Lake `#93c5fd` / `#3b82f6` / `#1d4ed8`
- Gold `#f0d78c` / `#d4af37` / `#c9a227` / `#a8841e`
- Wordmark, photography, and “Call for price” copy

On another site, replace the `--ds-brand-*` values and fonts. Leave the global spacing, type, surface, contrast, and focus rules unchanged.

## How to apply

1. Import `src/styles/tokens.css` before Tailwind.
2. Map tokens in `@theme inline`.
3. Use the ramp and the shared classes `.btn`, `.btn-primary`, `.field`, `.glass-panel`, `.card-interactive`, `.press-feedback`, `.tap-target`. Mount `MotionRoot`, `SparkleLayer`, and `SeasonTheme` once in the root layout.
4. Do not add a component library for this pass.
