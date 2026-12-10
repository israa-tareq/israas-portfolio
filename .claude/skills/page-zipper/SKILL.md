---
name: page-zipper
description: The denim "page zipper" load animation on this portfolio. A pull runs left to right and two denim halves open in a V. Use when changing, tuning, disabling or reusing the page-load zipper, or adding a similar lightweight CSS-only intro.
---

# Page zipper (load animation)

On every page load, two denim halves cover the screen with a closed zipper along the middle.
The brass pull runs **left to right** and the halves open behind it in a V, like a jacket.

## Where it lives
- Markup: `src/components/ZipperIntro.astro`. Four empty divs, `aria-hidden="true"`.
- Mounted once in `src/layouts/Base.astro` (`<ZipperIntro />`), so every page gets it.
- Styles: `src/styles/global.css`, in the block commented **"Page zipper"**.

## How it works (why it's light)
- **CSS only.** No JS, no images, no library. It reuses the `denim-noise.svg` texture the site already loads.
- One registered custom property, `@property --zip` (a percentage), is animated from `0%` to `200%`.
  Everything reads it:
  - `.zip-pull` sits at `left: var(--zip)`.
  - `.zip-teeth` is clipped with `inset(0 0 0 var(--zip))`, so the teeth vanish behind the pull.
  - `.zip-top` / `.zip-bottom` are clip-path polygons whose inner edge goes from the pull
    `(var(--zip) 50%)` back to the left edge at `50% ∓ var(--zip)`, which makes the V.
  - It runs to 200% so the V has completely left the screen by the end.
- The last keyframe sets `visibility: hidden`, so after about 1.3s nothing is left to paint or hit-test.
- `pointer-events: none` the whole time: it never blocks a click, even mid-animation.
- Only clip-path and `left` animate on a fixed layer. There is no layout shift and nothing for CLS to count.

## Rules it follows (from CLAUDE.md)
- Colours are tokens only: `--denim` (halves), `--navy` (tape), `--tan` and `--brown` (teeth and pull),
  `--fabric-stitch` (stitching). `--tan` was added to `:root` for this. Never put hex codes in the component.
- Sizes are in rem. There are no inline styles.
- The ease is `cubic-bezier(0.65, 0, 0.35, 1)`, a smooth in-out with **no bounce**.
- `prefers-reduced-motion: reduce` sets `display: none`, so the page simply appears.
- Decorative: `aria-hidden`, no text, nothing to translate. It still opens left to right in Arabic,
  because it is a physical zipper and not reading order.

## Tuning
| Want | Change in `.zipper-intro` |
|---|---|
| Faster or slower | `animation: zip-open 1.1s …` (keep it between 0.8s and 1.4s) |
| Start sooner | the delay `0.2s` |
| Thicker zipper | `.zip-teeth { height }` plus the tooth sizes in its gradients |
| Bigger pull | `.zip-pull` width/height and `::before` / `::after` |

## Turning it off
- On one page: give `Base` a prop (for example `zipper={false}`) and render `<ZipperIntro />` only when it is true.
- Everywhere: remove `<ZipperIntro />` from `Base.astro`. The CSS is inert without the markup.

## Fallback
Browsers without `@property` can't interpolate `--zip`, so it flips straight from 0% to 200% halfway
through: the visitor sees a short denim cover and then the page.
Nothing ever gets stuck covering the content.

## Checking a change
`bun run check` and `bun run build`. Then load a page and confirm:
- the pull travels left to right and the V opens cleanly;
- clicks work during the animation;
- it doesn't show with reduced motion;
- there is no sideways scroll at 360px.
