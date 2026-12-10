# WCAG 2.2 A/AA audit — Denim & Patches

**55 criteria: 17 pass, 0 fail, 20 needs you, 18 n/a** (after the fixes on 5 Dec 2026; first run: 15 pass, 2 fail)

Run on 5 December 2026 with `.claude/skills/wcag-audit/audit.mjs` (Playwright 1.65.2 + axe 4.14) and `tests/a11y.spec.ts`.
The spec checks 8 pages × 4 modes (EN/AR × light/dark): 32 of 32 pass on the built site (27 before the fixes).
Pages: `/`, `/about/`, `/projects/`, the three project pages, `/contact/`, `/404`.
Evidence is in `wcag-audit/results.json` and `wcag-audit/shots/`.

> **Fixed: the production build used to ship without CSS.** Building from `…\desktop\…` while the folder is really
> `…\Desktop\…` made Vite drop every page's CSS link. `astro.config.mjs` now sets `root` to the real path.

| Criterion | Who | Verdict | Evidence |
|---|---|---|---|
| 1.1.1 Non-text Content | judge | needs you (draft: pass) | Every content image has an alt (portrait, speaking photo, 7 "Certificate: …", Docker dashboard, flower-shop and LIMU student-portal login screenshots; the Docker image path and its alt were fixed, it pointed at a missing file and described a diagram); stickers and decorative images use `alt=""`. Arabic alts via `data-ar-alt`. |
| 1.2.1 Audio-only and Video-only | you | n/a | `media` is empty on every page. |
| 1.2.2 Captions (Prerecorded) | you | n/a | No video. |
| 1.2.3 Audio Description or Media Alternative | you | n/a | No video. |
| 1.2.4 Captions (Live) | you | n/a | No live media. |
| 1.2.5 Audio Description (Prerecorded) | you | n/a | No video. |
| 1.3.1 Info and Relationships | judge | needs you (draft: pass) | Real headings (one h1 per page), lists for nav, skills (home page), timeline and projects; on About each certificate stack has an h3 note patch beside it, under an sr-only "Certificates" h2; landmarks header/nav/main/footer. |
| 1.3.2 Meaningful Sequence | judge | needs you (draft: pass) | DOM order follows the visual order; in the home hero the photo comes before the name card in both. |
| 1.3.3 Sensory Characteristics | judge | needs you (draft: pass) | No "on the right" or "the round button" instructions. "Drag or tap the top one" names the item, not a position. |
| 1.3.4 Orientation | agent | pass | 844×390 landscape: no sideways scroll, no "rotate your device" (dev server). |
| 1.3.5 Identify Input Purpose | agent | n/a | No form inputs on any page. |
| 1.4.1 Use of Color | judge | needs you (draft: pass) | The active filter chip is a filled patch plus a state for screen readers, not just a colour. Links in text are underlined. |
| 1.4.2 Audio Control | agent | n/a | No audio. |
| 1.4.3 Contrast (Minimum) | agent | pass (fixed) | Fixed: placeholder now `text-denim` (9.15:1), dark `--accent-foreground` now felt #e4d3b4 (8.6:1). Was: **Dark mode** on `/` and `/projects/`: "Being stitched…" placeholder is tan #ab8d6b on cream #fdf8ef = **2.93:1**; the "Coming soon" tag is tan on brown #482b25 = **4.09:1** (both need 4.5:1). Light mode passes everywhere. Nav patches measured by hand: 14.59:1 and 9.15:1. |
| 1.4.4 Resize Text | agent | pass | 640×400 (200% zoom equivalent): no sideways scroll, no clipped text (dev server). |
| 1.4.5 Images of Text | judge | needs you (draft: pass) | The certificate photos are images of text, but they are the documents themselves, and the note patch beside each stack gives the top certificate's title, issuer and a short note as real text (a polite live region, so screen readers hear it change). |
| 1.4.10 Reflow | agent | pass | 320 px: no sideways scroll on all 8 pages (dev server and build). |
| 1.4.11 Non-text Contrast | judge | needs you (draft: pass) | Patch stitching, chip borders (navy on cream) and focus rings look strong; check dark-mode borders by eye. |
| 1.4.12 Text Spacing | agent | pass | With WCAG spacing forced, no text clipped on any page. |
| 1.4.13 Content on Hover or Focus | agent | n/a | No tooltips or `title` attributes. |
| 2.1.1 Keyboard | agent | pass | `keyboard.unreachable` empty on all pages; the photo stack and tray stickers work with Enter/Space. A placed sticker is a Tab stop now: arrow keys move it (Shift for 50 px steps), Delete or Backspace puts it away and returns focus to the folder; each move is saved. |
| 2.1.2 No Keyboard Trap | agent | pass | No trap; Escape closes the sticker tray and returns focus to the folder. |
| 2.1.4 Character Key Shortcuts | judge | n/a | Only Enter, Space and Escape handlers; no single-letter shortcuts. |
| 2.2.1 Timing Adjustable | judge | n/a | No timeouts or timed redirects. |
| 2.2.2 Pause, Stop, Hide | judge | needs you (draft: pass, fixed) | Fixed: the "Try me" arrow nudges 3 times (4.8 s) and then rests, so it stops on its own within 5 s; it is also off under reduced motion. Was: `hint-nudge … infinite` with no pause control. The zipper intro (about 1.3 s) is under 5 s, so it's fine. The hero patch stars loop forever, so they have a round pause patch (`#hero-stars-pause`, `aria-pressed`, remembered in this browser); under reduced motion they stay still and the pause patch is removed. |
| 2.3.1 Three Flashes | you | needs you | Watch the zipper intro and the "Try me" nudge: nothing should flash more than 3 times a second (draft: nothing flashes). |
| 2.4.1 Bypass Blocks | agent | pass | First Tab = "Skip to content", and every page has `<main>`. |
| 2.4.2 Page Titled | judge | needs you (draft: pass) | Every page has "Page — Israa Alawami" titles, Arabic via `titleAr`. Project 3 now has a real title ("LIMU Student Portal"). |
| 2.4.3 Focus Order | judge | needs you (draft: pass) | Skip link → nav → switches → content → folder; see `wcag-audit/shots/*-tab-*.png`. |
| 2.4.4 Link Purpose | judge | needs you (draft: pass) | Link texts are specific ("All work", "Show all projects", GitHub/LinkedIn with "opens in a new tab"). |
| 2.4.5 Multiple Ways | judge | needs you (draft: pass) | Nav on every page plus the projects index linking every project. |
| 2.4.6 Headings and Labels | judge | needs you (draft: pass) | Headings describe their sections (Skills on Home; Certificates, sr-only, and Along the way on About…). |
| 2.4.7 Focus Visible | agent | pass | `keyboard.invisible` empty: every Tab stop changes visibly. |
| 2.4.11 Focus Not Obscured | agent | pass | `keyboard.obscured` empty on the styled site. |
| 2.5.1 Pointer Gestures | judge | needs you (draft: pass) | The only gesture is dragging a certificate stack (About has two), and tapping or Enter does the same thing. |
| 2.5.2 Pointer Cancellation | judge | needs you (draft: pass) | `pointerdown` is used to start a sticker drag (finished on release) and to close the tray when you press outside it; no action completes on press. |
| 2.5.3 Label in Name | agent | pass | `labelInName` empty. |
| 2.5.4 Motion Actuation | judge | n/a | No devicemotion or deviceorientation. |
| 2.5.7 Dragging Movements | judge | needs you (draft: **fail candidate**, smaller) | Keyboard users can now move and remove placed stickers (see 2.1.1). Strictly, 2.5.7 asks for a *single-pointer* alternative (tap or click, no drag) for mouse and touch users too, and a placed sticker still has none. Taking one out has a click alternative; the photo stack is fine (tap). |
| 2.5.8 Target Size (Minimum) | agent | pass | No failing targets on the styled site. On the unstyled build the 7 filter chips are 17 px tall and fail. |
| 3.1.1 Language of Page | agent | pass | `lang="en"`; Arabic sets `lang="ar" dir="rtl"`. |
| 3.1.2 Language of Parts | judge | needs you (draft: pass) | Every `<T>` span carries its own `lang`; the hidden language is `display: none`, so screen readers get one language. |
| 3.2.1 On Focus | agent | pass | Focus never navigated. |
| 3.2.2 On Input | agent | n/a | No form controls. |
| 3.2.3 Consistent Navigation | agent | pass | `navOrder` empty: same nav order on every page. |
| 3.2.4 Consistent Identification | judge | needs you (draft: pass) | Same nav names and switch labels on every page. |
| 3.2.6 Consistent Help | agent | pass | "Contact" sits in the header nav on every page. |
| 3.3.1 Error Identification | judge | n/a | No forms. |
| 3.3.2 Labels or Instructions | judge | n/a | No forms. |
| 3.3.3 Error Suggestion | judge | n/a | No forms. |
| 3.3.4 Error Prevention | judge | n/a | No legal, financial or data forms. |
| 3.3.7 Redundant Entry | judge | n/a | No multi-step forms. |
| 3.3.8 Accessible Authentication | judge | n/a | No login. |
| 4.1.2 Name, Role, Value | agent | pass (fixed) | Fixed: the chips now use `aria-current="page"` (styled with the `current:` variant). Was: `/projects/`: the filter chips are links (`<a>`) carrying `aria-pressed`, which links don't allow (axe `aria-allowed-attr`, critical), in all 4 modes. |
| 4.1.3 Status Messages | judge | needs you (draft: pass) | The projects filter writes "N projects shown" into an `aria-live="polite"` region. |

## What the script cannot see
- How the site sounds in a screen reader (NVDA on Windows): a person has to listen, in English and in Arabic.
- How a disabled visitor actually uses it: ask one to try it.
