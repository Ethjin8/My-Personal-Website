# CLAUDE.md

## Commands

```bash
npm run dev      # Start dev server with Turbopack
npm run build    # Production build with Turbopack
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

Next.js 15 personal website using the App Router. Three-page structure with neumorphic bento grid design.

### Pages
- `app/layout.tsx` — root layout with title template (`%s | Ethan Jin`)
- `app/page.tsx` — About / home page (`/`) — **client component** with two layouts: GSAP scrollytelling **desk** layout (zoomed grid, see Homepage Layout) and stacked adaptive layout (everything else)
- `app/experience/page.tsx` — Experience page (`/experience`) — **client component**, stacked expandable neumorphic cards
- `app/projects/page.tsx` — Projects page (`/projects`) — **client component** with flip cards (hover on pointer devices, tap on touch)

### Homepage Components
- `app/components/navbar.tsx` — floating **glassmorphic** navbar with sliding pill indicator (measured offsets via refs, spring animation via framer-motion)
- `app/components/typewriter.tsx` — typewriter effect cycling through interests, `useReducer` phase machine (see State Machines)
- `app/components/tech-stack.tsx` — grid of 16 tech icons (react-icons), neumorphic inset tiles with hover pop. Columns: 4 (<640px), 8 (≥640px), 2 with 8 rows filling the card height (`desk:`)
- `app/components/currently-into.tsx` — fan/stack image gallery (3 images), click-to-rotate, front image centered with back images faded/rotated, front image pops on hover (scale 1.1). The fan area is a size container: photos are at most 100×130 and shrink with its height (`cqh`), side offsets too (`FAN_OFFSET`), so they never overflow a short desk row
- `app/components/currently-building.tsx` — "Currently Building..." card with project screenshot (galaxi-xrd.png, `object-cover object-left-top` so the GALAXI logo is never cropped whatever the frame shape), title + description, screenshot pops on hover (scale 1.1, contained by overflow-hidden)
- `app/components/color-toggle.tsx` — the site's only theme toggle, `NavThemeToggle` (32px navbar button), built on `useTheme()` (`app/lib/theme.ts`), with a private `ThemeSwatch`. The swatch previews the theme you'd switch *to* (red/yellow `#C4362A`/`#FFD700` while on UCLA, blue/gold while on TPHS)
- `app/components/next-stop.tsx` — "Next Stop…" boarding-pass card for the upcoming internship. Content is the private `NEXT_INTERNSHIP` object at the top of the file (`company` = logo alt text, `dates`, optional `location` (bottom-right shows `location ?? "Location TBD"`), optional `logo`). Still placeholder data ("Summer 2027" unconfirmed). Without a logo the slot shows a split-flap departures board (`SplitFlapReveal`): 4 tiles reading "? ? ? ?" + "Revealing soon"; on card hover each tile flips through random A–Z (55ms) and settles back to "?" left to right (420ms + 140ms/tile), skipped with reduced motion; slot is `role="img"`. Once `logo` is set it replaces the board. Perforation line with `.ticket-notch` cut-outs (use the shared `--grain` variable so they read as holes); hovering flies a plane along it (`motion-reduce` disables). Root is a Tailwind `@container`: vertical pass in its desk grid cell, horizontal at ≥420px (adaptive full-width row)
- `app/lib/theme.ts` — theme state machine (client): `useTheme()`, `setTheme()`, `toggleTheme()`. `app/lib/theme-init.ts` — server-safe `THEME_STORAGE_KEY` + `THEME_INIT_SCRIPT` (inlined in layout `<head>`)
- `app/lib/desk-layout.ts` — server-safe desk layout constants: `DESK_REF_W`/`DESK_REF_H` (1440×760 design canvas), `DESK_QUERY`/`NOT_DESK_QUERY` (for GSAP `matchMedia`), and `DESK_SCALE_SCRIPT` (inlined in layout `<head>`, see Homepage Layout)
- `app/components/github-graph.tsx` — live GitHub contribution heatmap fetched from public API (jogruber.de), UCLA blue color scale (hardcoded hex, does **not** change with TPHS theme except level 0), SVG grid with **glassmorphic** hover tooltip pill
- `app/components/currently-learning.tsx` — skill pills with branded icons (tech-tile hover effect), currently: Rust, Kubernetes, TensorFlow, AWS (AWS icon color `#232F3E` has low contrast on TPHS dark background)
- `public/images/` — `homepage/` (headshot, galaxi screenshot, Currently Into photos), `experience/` (logos), `projects/` (screenshots)
- `public/` has no Next.js starter SVGs (removed 2026-12-10)
- `public/resume.pdf` — linked from the profile Resume button (the ML resume; on 2026-12-10 git history was rewritten so every past version is this file, and the old resume is gone from GitHub)

### Key Libraries
- **GSAP** + `@gsap/react` — scrollytelling animations on homepage (ScrollTrigger, pinned hero, scrubbed timeline), mobile scroll-reveal animations, SplitText bio card reveal
- **framer-motion** — navbar pill spring animation
- **react-icons** — tech stack and learning skill icons

## Styling

- Tailwind v4 via `@import "tailwindcss"` in `globals.css` and `@tailwindcss/postcss`. `tailwind.config.js` exists (defines an unused `desktop: 1280px` screen) but isn't loaded via `@config`, so it has no effect.
- Main breakpoint is the custom variant `desk:` / `not-desk:` (`@custom-variant` in `globals.css`: `(min-width: 1280px) and (min-height: 740px) and (min-aspect-ratio: 13/10)`, mirrored by `DESK_QUERY` in `app/lib/desk-layout.ts` — keep the two in sync). Plain CSS uses it via `@variant desk { … }`. Plus `min-[900px]:` in the adaptive homepage grid
- Neumorphic bento grid design system with glassmorphic accents

## Typography

- **Display font:** Libre Baskerville (Google Fonts) — used for headings, navbar links, bento card titles, Experience/Projects page headings. Applied via CSS variable `--font-display` and utility class `.font-display`.
- **Body font:** DM Sans (Google Fonts) — used for all body text, bio card, typewriter, descriptions. Applied via CSS variable `--font-body` on `html, body`.
- Both fonts loaded via `next/font` in `app/layout.tsx` with `display: "swap"` and CSS variable strategy.

## Design System

- **Background:** Soft silver `#E5E5EA` with fixed SVG grain texture overlay (feTurbulence fractalNoise, tiling 256px, opacity 0.7 UCLA / 0.35 TPHS) — gives a paper-like feel that breaks up flat digital surfaces
- **Neumorphic shadows:** dark `#c2c2c7`, light `#ffffff` (light source: top-left)
- **Brand colors:** UCLA Blue `#2774AE`, UCLA Gold `#FFD100` — used for headings, buttons, accents
- **Text:** Primary `#1C1C1E`, Secondary `#3C3C43`
- **UCLA palette (extended):** Darkest Blue `#003B5C`, Darker Blue `#005587`, Lightest Blue `#8BB8E8`, Darkest Gold `#FFB81C`
- **Gradient mid:** `#7CB850` (yellowish-green) — bridges blue-to-gold in typewriter and name gradients
- **GitHub graph levels:** shadow-dark (0), `#8BB8E8` (1), `#2774AE` (2), `#005587` (3), `#003B5C` (4)
- All CSS variables defined in `app/globals.css` under `:root`
- **TPHS theme** (alternate): activated via `[data-theme="tphs"]` on `<html>`, overrides all CSS variables
  - Background: `#1C1C1E`, Shadow dark: `#000000`, Shadow light: `#353537`
  - Warm Red `#C4362A` (replaces UCLA Blue), Yellow `#FFD700` (replaces UCLA Gold)
  - Gradient mid: `#FF6B35` (warm orange bridge)
  - Text Primary: `#F2F2F7`, Text Secondary: `#AEAEB2`
  - Nav active color: `--nav-active: #C4362A` (matches `--ucla-blue` in TPHS; UCLA uses `--nav-active: #2774AE`)
  - Toggled by the navbar toggle; see State Machines → Theme

### Glassmorphism Classes

Hybrid design hierarchy: neumorphic cards as the base "solid" layer, glassmorphic elements as the "floating" layer. All glass classes have TPHS theme variants in `globals.css`.

- **`.glass-card`** — semi-transparent background (`rgba(255,255,255,0.25)`), `backdrop-filter: blur(20px)`, subtle border + shadow. Used for navbar, project flip card backs. TPHS variant uses darker glass (`rgba(255,255,255,0.08)`) for contrast against dark background. The navbar adds **`.glass-nav`**: a mostly opaque fill, `color-mix(in srgb, var(--background) 85%, transparent)`, the same in both themes.
- **`.glass-pill`** — prominent glass (`rgba(255,255,255,0.55)`), `blur(12px)`, subtle shadow. Used for navbar pill indicator, project tech stack pills, project link buttons.
- **`.glass-tooltip`** — medium glass (`rgba(255,255,255,0.4)`), `blur(16px)`. Used for GitHub graph hover tooltip.

### Profile Overlay Buttons

Three square icon buttons (Resume, LinkedIn, GitHub, in that order) centered at the bottom of the profile picture, rendered from the `PROFILE_LINKS` array in `app/page.tsx` (each opens in a new tab with `rel="noopener noreferrer"`, has `aria-label` + `title`). Base class `.profile-overlay-btn`: near-opaque white `rgba(255,255,255,0.95)` so the photo doesn't show through, `blur(16px)`, scales to 1.1 on hover. Theme-identical across UCLA and TPHS.

- **`.resume-btn`** — paper-sheet icon (`HiDocumentText`) linking to `/resume.pdf`. Dark-gold icon (`#B8860B`), hover fills bright yellow (`#FFD700`) with dark icon.
- **`.linkedin-btn`** — LinkedIn blue text (`#0A66C2`), hover fills solid blue with white text.
- **`.github-btn`** — dark text (`#333`), hover fills solid dark (`#24292e`) with white text.

## Homepage Scrollytelling

The homepage uses GSAP ScrollTrigger for Apple-style scrollytelling. The page is 300vh tall with the hero section pinned.

**Initial view (no scroll):** Navbar, heading (Libre Baskerville, with "Ethan" in animated flowing gradient + italic), profile picture, bio card (SplitText line-by-line reveal, key phrases highlighted in UCLA Blue via `.bio-highlight`), typewriter (4-stop gradient: darkest-blue → blue → green-yellow → gold), and a bobbing "Scroll down" indicator.

**Hidden initially (CSS `.bento-reveal`):** Tech Stack, Currently Into, Currently Building, Next Stop, GitHub Graph, Currently Learning — these are hidden via CSS (`visibility: hidden; opacity: 0`) to prevent FOUC, then revealed by GSAP.

**Scroll reveal order (scrubbed timeline):**
1. Scroll indicator fades out
2. Currently Into drops in, then Tech Stack slides from left
3. Currently Building drops from top
4. Next Stop slides from right
5. GitHub Graph rises from below
6. Currently Learning rises from bottom-right

**Adaptive scroll reveal (CSS `.adaptive-reveal`, `not-desk`):** the stacked layout (`desk:hidden`): heading → profile (180px) → grid (1 col, 2 cols at ≥900px) of bio, typewriter, Currently Into, Currently Building, then full-width Next Stop (horizontal pass), Tech Stack, GitHub, Currently Learning. Each `.adaptive-reveal` card fades up from 28px via its own ScrollTrigger (`start: "top 85%"`, 0.6s, `toggleActions: "play none none reverse"`). `.adaptive-reveal` is hidden by CSS on `not-desk` to prevent FOUC; below 768px it's also capped at `calc(100vw - 2rem)` wide. Heading and profile are always visible.

Both layouts are set up in one `useGSAP` via `gsap.matchMedia()` (`NOT_DESK_QUERY` vs `DESK_QUERY`). The bio reveal (`revealBio`) runs inside the desk branch.

**Desktop architecture:** grid items are the `.bento-reveal` wrappers themselves (GSAP animation targets); nothing else sets transforms on them, so there are no Tailwind/GSAP transform conflicts.

## Bio Card Text

The desk bio card uses GSAP SplitText for a line-by-line reveal (~0.9s total). Split lines are frozen at split width, so `onComplete` reverts the splits and the text re-wraps normally on resize. Key phrases ("Computer Science", "social good", "applied AI/ML", "reach out") are highlighted with `.bio-highlight` (UCLA Blue, font-weight 600). Text is hidden initially via `.bio-text-hidden` CSS class to prevent FOUC; GSAP removes the class and runs `fromTo` with explicit start/end states.

## Name Gradient

The italicized "Ethan" in the heading uses `.name-gradient` — a 6-stop animated gradient (`background-size: 300%`) that cycles via `background-position` animation (6s ease-in-out infinite), creating a flowing color shift effect. Uses `display: inline-block` with padding/negative-margin to prevent italic glyph clipping from `background-clip: text`.

## Homepage Layout (desk)

**Zoomed design canvas.** The desk layout is drawn on a design canvas of at least `DESK_REF_W × DESK_REF_H` (1440×760) design px, then uniformly CSS-`zoom`ed to fill the viewport, so cards, their contents and the gaps between them scale together on any screen (up on big monitors, down to ~0.89 on the smallest desk screens). `DESK_SCALE_SCRIPT` (inline in `<head>`, runs before first paint, on `resize`, and via `ResizeObserver` for scrollbar changes) sets on `<html>`:
- `--desk-scale` = `min(viewportW / 1440, viewportH / 760)`
- `--desk-w` / `--desk-h` = viewport size ÷ scale (canvas size in design px; one dimension equals the reference, the other is ≥ it)

The grid element uses `width: var(--desk-w); height: var(--desk-h); zoom: var(--desk-scale)`. **Everything inside is in design px.** `.site-zoom` (navbar + Experience/Projects `<main>`) applies the same zoom on desk screens, so every page matches the homepage's scale. A head-script change only takes effect on a full page reload.

**Grid** (`p-6 gap-5`, i.e. 24px padding, 20px gaps):

```
columns: 170fr 280fr 340px 280fr 170fr   (mirrored around a fixed center column)
rows:    1fr minmax(45px, auto) 190px minmax(45px, auto) 1fr

"tech into hero  build build"
"tech bio  hero  build build"
"tech bio  hero  tw    next"
"tech bio  hero  learn learn"
"tech gh   gh    learn learn"
```

- **Columns** mirror around the center, so the center column is always horizontally centered. It's a fixed 340px: ≥ the 300px profile ring (keeps bio/typewriter snug against the photo) and wide enough that the ~357px navbar clears Currently Into/Building by ~10px. Any navbar width increase must be re-checked against this. The fr columns absorb extra width from the viewport's aspect ratio.
- **Rows** interlock differently per side. Left: Into / Bio / GitHub. Right: Building (reaches down into the middle band) / typewriter + Next Stop strip (190px) / Learning (reaches up). Rows 2 and 4 are equal auto tracks that grow to fit the bio text, so the typewriter strip stays level with the bio's center and the pre-scroll view (bio | photo | typewriter) is balanced. Equal top/bottom `1fr` rows keep the middle band vertically centered. Bio min height = 45+45+190+40 = 320.
- **Hero** (heading + profile + scroll indicator) is one flex column spanning the center column's rows 1–4, vertically centered between the navbar's bottom and GitHub's top: `pt-[74px]` = navbar height (~54) + grid gap. Profile = 260px image + p-2 inset + p-3 raised = **300px ring**. The scroll indicator hangs just below the profile (`absolute top-full`).
- **Bio card** padding is `pl-[31px] pr-[25px]`: the extra left padding offsets the ragged right edge so the left-aligned text reads as centered.

## Navbar

The navbar uses `glass-card glass-nav` (outer, mostly opaque) and `glass-pill` (sliding indicator) for a glassmorphic floating appearance. The pill indicator uses **measured offsets** (not framer-motion `layoutId`) to avoid GSAP/scroll layout interference. Each nav link's `offsetLeft`/`offsetWidth` is measured via refs in `useLayoutEffect`, and the pill animates to those values with a spring transition. Re-measures on window resize for responsive adaptation. The pill only renders once measurements exist (`initial={false}`), preventing mount animation flash, and is hidden (`pill = null`) on pages that aren't nav items (e.g. 404).

**Theme toggle:** `NavThemeToggle` (32px) sits after the links, separated by a thin divider, on every page and screen size; it's the only theme toggle. Links use `px-3 sm:px-4` so the navbar (~357 design px) fits the desk grid's 340px center column with ~10px clearance to Currently Into / Currently Building. Any navbar width increase must be re-checked against those cards. Because the toggle is after the links, it doesn't affect pill measurements.

**Scale:** the navbar has `.site-zoom`, so on desk screens it zooms with `--desk-scale` on every page (same size everywhere).

## Experience Page

`max-w-[900px]` `.site-zoom` column, `pt-24`, italic display-font heading. Five stacked neumorphic cards (`neu-raised rounded-2xl`, click anywhere to toggle), **in the same order as `public/resume.pdf`** (the source of truth for this content): MDD Lab @ UCLA (Machine Learning Engineer Intern), Meta x Major League Hacking (Software Engineering Fellow), San Diego Supercomputer Center (Software Engineering Intern), ACM @ UCLA (Software Engineer), then the site-only UCSD Mentor Assistance Program (IT Services Intern, restored 2026-12-10). Data lives in the `experiences` array at the top of the file. Each card has:
- Logo in a fixed 52x52 container. `logo` is either an image `{ src, alt, size }` (MDD Lab 80px, SDSC 48px, ACM 48px, MAP 80px) or, for orgs without a logo file, a react-icons brand icon `{ icon, color, label, badge? }`. Meta x MLH uses `SiMeta` (`#0866FF`, 40px) with a 22px **partner badge** in the bottom-right: `/images/experience/mlh-fellowship-mark.svg` (MLH Fellowship's three gold squares on MLH blue `#1E539F`, traced from the official banner), separated by a 2px `var(--background)` ring. The wrapper is `role="img"` labeled "Meta and MLH Fellowship"
- Company name (bold), role (UCLA Blue), date pill (`neu-inset rounded-full`)
- Collapsed: one-line `summary`. Expanded: bullet points with UCLA Blue dots; `**bold**` markers in bullet text render as `<strong>`; optional `link: { text, href }` appends a link
- Logos in `public/images/experience/`, rendered by `ExperienceLogo`. UCSD MAP uses `map_logo.png`
- **Expand/collapse:** see State Machines → Experience card. Animation uses two independent `grid-template-rows: 0fr/1fr` sections (summary collapses, bullets expands) for proper height-based animation. Expand: 500ms, collapse: 400ms.

## Projects Page

`max-w-[900px]` `.site-zoom` column, `pt-24`, italic display-font heading. Grid of flip cards (`grid-cols-1 sm:grid-cols-2 gap-6`, cards `h-[420px] sm:h-[480px]`). Data lives in the `projects` array at the top of the file. Projects: resume projects first, in `public/resume.pdf` order (**GALAXI**: reuses `/images/homepage/galaxi-xrd.png`, links to live site + arXiv paper; **Rewind**: `/images/projects/rewind.png`; projects without a screenshot show their name in italic display type instead), then **Inner Circle**, **LegalEase**. Projects not on the resume stay on the site unless the user removes them (Cartelligence and ClassTime were removed at the user's request on 2026-12-10). No modal.
- **Front:** neumorphic (`neu-raised`) with screenshot in a `neu-inset` frame + name + caption. Screenshot framing picks itself from the optional `screenshot: { src, width, height }`: landscape → `BrowserMockup` (traffic-light title bar), portrait → `PhoneMockup` (`aspect-[9/19]`, notch bar). Screenshots in `public/images/projects/`.
- **Back:** glassmorphic (`glass-card`) with three sections: name + description + bullets (scrolls if overflowing) → link buttons (`glass-pill`, icon types `github` / `devpost` / `site` / `paper`) → tech stack pills (`glass-pill`)
- **Flip trigger:** see State Machines → Project card
- Card flip uses CSS `transform: rotateY(180deg)` with `backface-visibility: hidden`, `preserve-3d`, `perspective-[1000px]`, 500ms

## State Machines

Each interactive piece has explicitly named states, and the current state is exposed on the DOM (`data-*` attributes) so tests, CSS, and agents can read it.

| Machine | File | States → transitions | DOM |
|---|---|---|---|
| **Theme** | `app/lib/theme.ts` | `ucla` ⇄ `tphs` (toggle) | `data-theme="tphs"` on `<html>` (absent = UCLA); `data-theme-state` on toggle buttons |
| **GitHub fetch** | `github-graph.tsx` | `loading` → `ready` \| `error` | `data-status` on the card |
| **Typewriter** | `typewriter.tsx` | `typing` → (word complete) `holding` → `deleting` → (empty) `waiting` → `typing` next word | `data-phase` |
| **Project card** | `projects/page.tsx` | `front` ⇄ `back` | `data-state` on the card |
| **Experience card** | `experience/page.tsx` | `collapsed` ⇄ `expanded` | `data-state` on the card, `aria-expanded` on the chevron button |
| **Navbar pill** | `navbar.tsx` | hidden (`null`) ⇄ measured `{left,width}` | `data-active-page` on the navbar |
| **Currently Into** | `currently-into.tsx` | `activeIndex` (0–2) + `hoveredIndex`; each card's position (front/left/right) is derived | — |
| **Homepage reveal** | `app/page.tsx` | owned by GSAP (`matchMedia`, scrubbed timeline, ScrollTriggers) — don't mirror in React state | `.bento-reveal`, `.adaptive-reveal`, `.bio-text-hidden` |

**Theme:** the `data-theme` attribute on `<html>` is the **single source of truth**. `THEME_INIT_SCRIPT` (inline in `<head>`, `<html suppressHydrationWarning>`) applies the saved localStorage value before first paint, so every page (including a direct load of `/experience`) starts in the right theme with no flash. `useTheme()` subscribes to the attribute via `useSyncExternalStore` + `MutationObserver` (server snapshot `"ucla"`), so all toggles stay in sync. Never keep theme in component state or read localStorage elsewhere — call `setTheme()`/`toggleTheme()`.

**GitHub fetch:** a `useContributions()` hook returning a discriminated union `FetchState`. `GITHUB_USER` is the single source for the username (API + profile URLs); responses are validated by the `isContributionData` type guard (contributions array + numeric `total.lastYear`). Non-OK responses or a malformed body → `error`, which shows "Couldn't load contributions" + a "View on GitHub" link (instead of loading forever). The fetch is aborted on unmount; aborts aren't errors.

**Typewriter:** `useReducer(tick)` with no action payload; one `setTimeout(dispatch, DELAYS[phase])` per state. Delays: typing 80ms/char, holding 2000ms, deleting 40ms/char, waiting 400ms. The animated text is `aria-hidden`; screen readers get the full list once via an `sr-only` paragraph.

**Project card:** `useCanHover()` (`useSyncExternalStore` on `(hover: hover)`, server snapshot `false`). Hover devices: mouse enter → back, leave → front; clicks don't toggle. Touch: tap toggles, but taps on links inside the card don't. Keyboard: focusing a link on the back (`:focus-visible`) flips to back; focus leaving the card flips to front unless the mouse is over it.

**Experience card:** clicking anywhere on the card toggles, except on links (`closest("a")`). The chevron is a real `<button>` (`aria-expanded`, `aria-controls`) with **no onClick** — its click bubbles to the card, so keyboard Enter/Space work without double-toggling. Whichever section is hidden (summary or bullets) is `inert`, so collapsed links aren't tabbable.

## Layout Constraints

These apply to the desk layout; the stacked adaptive layout is used everywhere else.

- **Profile anchor** — always exactly centered horizontally. Vertically, heading + profile are centered in the strip between the navbar's bottom and GitHub's top (not the viewport center)
- **Nothing exceeds navbar top** — the navbar sits at the canvas padding (24 design px); no card goes above it
- **Puzzle-piece fit** — cards interlock on shared edges with uniform 20px gaps and 24px outer margins at every screen size; fill the screen rather than leave dead space
- **Scale, don't squeeze** — the canvas zooms as a unit; never let the grid squeeze below the design canvas (narrow columns make text wrap badly and rows overflow)
- **Consistency across pages** — the navbar and page content share one scale (`.site-zoom`)
- **Spacing over size** — when overflow or spacing issues arise, shrink internal content (images, tiles, padding) rather than breaking gaps or boundaries

## GitHub Integration

- Uses public API: `https://github-contributions-api.jogruber.de/v4/Ethjin8?y=last`
- No auth token needed — only counts public contributions (shows ~261 vs GitHub's ~314 which includes private)
- Label reads "X Contributions (Public)" to clarify
- SVG is height-constrained (`h-full w-auto`) on desk, width-constrained (`not-desk:h-auto not-desk:w-full`) in the stacked layout, to prevent clipping
