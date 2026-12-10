# Israa Alawami — portfolio ("Denim & Patches")

My work, sewn onto a white denim jacket: every project is a patch you can open.

Stack: Astro 7, Tailwind 4, React islands (only where behaviour is needed), Base UI behind shadcn-style wrappers, Biome, bun.

## Look — do not change without asking
- Headings use **Stitch Font** (`font-heading`); Arabic headings fall back to **Marhey**. Body uses **Comico** (`font-sans`, self-hosted in public/fonts, regular weight only); Arabic body text falls back to Marhey too. Her name in Arabic is "اسراء العوامي" (her spelling, no hamza).
- Colours are Israa's existing scheme only: navy #18243e, denim #2f446d, light denim #b8c6d7,
  tan #ab8d6b, brown #482b25, felt #e4d3b4, stitch #fdf8ef. Never invent new colours.
- White denim background, stitched patches, stickers, fabric. **No paper**, no pegboard.
- No slop tells: no purple gradients, no glassmorphism, no eyebrow chips, no numbered section labels,
  no bounce easing, no emoji icons.

## Components
- Colours, sizes and radii come from the tokens in src/styles/global.css.
  No hex codes, no raw px, no arbitrary values like text-[17px].
- Every card is a `Patch` (tone: fabric | white | denim, tilt: -2..2).
- Project cards use ProjectCard (src/components/ProjectCard.astro).
  Tags use Tag. Section titles use SectionHeading. Buttons use Button (variants in components/ui/button-variants.ts).
- Stickers use Sticker: decorative only, `alt=""`. Big and visible (hero ~4 large stickers), placed next to the content they belong to.
- Props are typed with `interface Props`. No inline styles.
- A new section reuses these components first.
- Projects live in src/content/projects/, checked by the schema in src/content.config.ts.
- Shared site data (name, role, skills, links, nav) lives in src/lib/site.ts.

## Navigation and language
- Nav = separate patches: vertical column fixed on the right from 1024px (stays right in Arabic), bottom patch strip below that.
- Theme + language switches are round icon patches; they never swap places in Arabic.
- Bilingual text uses `<T en="" ar="" />`; Arabic sets `<html lang="ar" dir="rtl">`.
- Every visible string needs both languages. Attributes use `data-ar-alt` / `data-ar-label` (swapped by `src/lib/i18n.ts`); page tab titles use Base's `titleAr`.
- Projects: Arabic title/summary/imageAlt in frontmatter as one-line `ar: { ... }`; the Arabic write-up is `src/content/projects-ar/<same file name>.md`.
- Tool and tech names (Docker, Laravel…) stay in English in both languages.
- No booking / Cal.com, no Lab page, no mention of the framework on the site.

## Accessibility
- Exactly one h1 per page. Header, nav, main, footer on every page.
- Every page works at 360px wide with no sideways scroll, and with the keyboard only.

## Check
- `bun run check` — Biome (with the no-raw-values GritQL plugin) + check:tokens + check:hex. Must pass.
- `bun run build` must pass.
