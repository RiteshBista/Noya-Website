# NOYA × Rosewood: Visual Design Audit

**Date:** 2026-10-12  **Branch audited:** `feature/white_background` (including uncommitted changes to `HlsBackground.tsx`, `Discover.tsx`, `Events.tsx`)
**Reference:** https://www.rosewoodhotels.com/en/default
**Status:** Audit and recommendations only. No production code has been changed.

---

## 0. Method, scope and evidence labels

**Tooling.** Headless Google Chrome, driven by `playwright-core` installed in a temporary scratch folder (it is **not** added to this project). Every viewport was rendered, scrolled top to bottom to trigger lazy loading, screenshotted, and measured with `getComputedStyle`, `getBoundingClientRect`, `document.fonts` and the `HTMLVideoElement` / `HTMLImageElement` APIs.

**Viewports.** 1440×900, 1280×800, 768×1024 and 390×844 for both homepages (plus Home, About and Events locally). Every other NOYA route was captured at 1440×900 and 390×844.

**Sites inspected**

| Target | URL | Notes |
|---|---|---|
| Rosewood | `rosewoodhotels.com/en/default` | Cookie banner hidden with CSS before capture. Not accepted. |
| NOYA production | `https://www.noya.com.np` (from `src/components/Seo.tsx:4`) | **Production is an older build.** It has a dark theme, a fixed transparent header, a three-item nav (Rooms · Restoration · FAQ) and a "Check rates & rooms" CTA. It is **not** this branch. See `audit-screenshots/noya-home-*`. |
| NOYA local | `vite` dev server on port 5199 | The light-theme build in this workspace. **All recommendations target this code.** |

**Pages covered (from `src/App.tsx`):** `/`, `/discover`, `/about`, `/hotel`, `/rooms`, `/events`, `/restaurant`, `/local-artisan`, `/travel-tour`, `/art`, `/history`, `/heritage`, `/reserve`. The legal and 404 pages were not visually audited.

**Evidence labels used throughout**

- **[M] Measured:** taken from computed styles or bounding boxes in the browser.
- **[O] Observed:** seen in a screenshot. This is a factual visual observation, not a measurement.
- **[R] Recommendation:** subjective design judgement.
- **[E] Estimated:** an approximate value read from a screenshot.

**Limitations**

- Rosewood's hero is a carousel, so the slide on screen varied between captures (Southeast Asia, then Rise to the Table). Geometry was identical across slides.
- `performance` resource entries for NOYA's font files were empty, because the dev server floods the 250-entry buffer. Font identity was verified with `document.fonts` and `index.html` instead.
- The captures could not judge the "feel" of video motion, only frames. The colour of Rosewood's Reserve button was observed, not measured.
- Headless Chrome was launched with an autoplay-permissive flag. Real browsers block audible autoplay, which the code then handles by falling back to muted playback (see P0-2).

**Screenshots.** NOYA captures are in `docs/audit-screenshots/`. Rosewood captures are in `docs/audit-screenshots/rosewood-reference/`, which carries a `.gitignore` so that third-party photography is never committed or deployed. Keep it that way.

---

## A. Executive summary

NOYA already has the right ingredients. It has authentic, characterful photography and film of a real heritage house, a refined serif-and-sans pairing (Instrument Serif and Inter), a warm off-white canvas and a restrained green accent. What stops it reading as "premium editorial" is mostly **execution**, not identity.

1. **Heroes are under-scaled and over-darkened.**
   - **[M]** Every NOYA hero headline is 30–36px, at 72% white opacity, over a 55–60% near-black scrim plus a gradient that reaches 100% black at the bottom.
   - **[M]** Rosewood runs a 48px display line and a 32px serif standfirst over **no overlay at all**. It relies on footage graded for text.
   - **[O]** The result is that NOYA's best imagery (the lit façade, the courtyard, the Beirut film) looks murky. The type reads as a caption, not a statement.
2. **Two hero videos are portrait clips in landscape frames.**
   - **[M]** `kumari.mp4` (Events) and `beirut-video.mp4` (Restaurant) are 720×1280.
   - **[M]** At 1440×811 with `object-fit: cover` they are scaled 2.0×, and only about 32% of their height is visible.
   - **[O]** This is the "too zoomed-in, soft, dark" effect. The Events hero renders as near-black.
   - **[O]** Conversely, the "mobile" home loop is 16:9, so phones see only about 29% of its width.
3. **A CSS cascade bug silently disables every eyebrow override.**
   - **[M]** `.eyebrow` in `index.css` is unlayered, so it beats Tailwind v4's layered utilities.
   - **[M]** Every `text-…`, `tracking-…` and colour override on an eyebrow is ignored. This includes the nav: coded at 10.5px with 0.12em tracking, it renders at 11px with 0.36em tracking.
   - **[M]** On dark sections the eyebrow stays `#46583F` on `#171714`, a **2.33:1** contrast ratio, which fails WCAG AA. This hits the footer, every dark CTA band, the "Featured" badge and the Home card labels.
4. **The section rhythm is monotone.**
   - **[M]** Almost every section uses 128px vertical padding, 40px side padding, and the same eyebrow, H2 and 14–15px paragraph formula, with backgrounds alternating `#FDFCF9` / `#F6F5F1`.
   - **[M]** Many sections are text-only blocks 435–490px tall. Restaurant, Local Artisan and Travel & Tour each have three or four.
   - **[O]** Rosewood alternates distinct module types: a portrait card carousel, a 50/50 full-bleed split, a full-bleed image with an overlaid CTA, and a product rail.
5. **Load choreography delays the brand moment.**
   - **[M]** The loader ends at 1.3s, but the header is still at opacity 0 at 2.6s.
   - **[M]** The real H1 replaces "ART · HERITAGE · HISTORY" only after about 6.5s.
   - **[M]** The 12.8 MB home loop has **no poster**, although `/images/noya-loop-poster.jpg` exists in the project.
6. **Audio-first autoplay.**
   - **[M]** All three video components try to start **with sound**.
   - **[M]** After the browser blocks that, `HlsBackground` and `SequencedVideoBackground` turn sound on at the visitor's **first click or keypress anywhere**.
   - This conflicts with WCAG 1.4.2 and with luxury convention. Rosewood starts muted.

The highest-leverage fixes are the eyebrow cascade bug, the hero scale and overlay system, the video aspect and poster handling, and a richer module vocabulary. None of them requires new photography or a brand change.

---

## B. Side-by-side visual comparison (matching viewports)

| Viewport | Rosewood (reference folder) | NOYA local | Key observations |
|---|---|---|---|
| 1440×900 hero | `rw-home-desktop-hero` | `local-home-desktop-hero` | **[O]** Rosewood: a two-tier light header (204px), then a video with uppercase display type and a large serif standfirst, no scrim, and a solid black CTA. NOYA: an 89px header, a very dark video, and small 72%-opacity serif text. |
| 1280×800 | `rw-home-laptop-hero` | `local-home-laptop-hero` | **[M]** Rosewood's hero is a fixed 764px, so the video runs below the fold. NOYA's is 711px (`100svh − nav`). |
| 768×1024 | `rw-home-tablet-hero` | `local-home-tablet-hero` | **[M]** Rosewood: 61px header, 764px hero. NOYA: 77px header, 947px hero. **[O]** NOYA's tablet video is a heavily cropped centre (a portrait photo frame). |
| 390×844 | `rw-home-mobile-hero` | `local-home-mobile-hero` | **[M]** Rosewood overlays a transparent header on an 846px full-bleed video and adds a sticky bottom "Reserve" bar. NOYA uses a solid 77px header and a 767px hero, and Reserve is only inside the menu. **[O]** NOYA's mobile eyebrow wraps awkwardly ("18th-/Century Home"). |
| Scroll, desktop | `rw-home-desktop-s01…s08` | `local-home-desktop-s01…s10` | **[O]** Rosewood alternates portrait card rails (3:4), a 50/50 split with a tinted panel, a full-bleed image band and a light footer. NOYA alternates boxed 4:3 image/text splits and text blocks, then three dark bands in a row (Guestbook → … → FinalCta → footer). |
| Production NOYA | n/a | `noya-home-desktop-hero`, `noya-home-mobile-hero` | **[O]** The live site's hero typography is *stronger* than this branch's. It pairs an Inter line with a large green serif line under a transparent fixed header. Worth carrying forward. |

---

## C. Typography specification

### C.1 Verified font families

| | Rosewood **[M]** | NOYA local **[M]** |
|---|---|---|
| Loaded faces (`document.fonts`) | Engravers Gothic Bold; Austin Light Web; Austin Light Web Italic; Swiss 721 Black Condensed | Instrument Serif 400 (italic also requested); Inter 300 / 400 / 500 |
| Files | Self-hosted `.otf` under `/etc.clientlibs/rosewood-aem/…/fonts/` | Google Fonts CSS2 (`index.html`: Instrument Serif ital 0/1; Inter 300–600) |
| Display role | Engravers Gothic Bold: **uppercase, wide-tracked display caps** | Instrument Serif: **condensed transitional serif, sentence case** |
| Text role | Austin Light: a light *serif* for body, navigation and standfirsts | Inter Light (300): a *sans* for body, navigation and UI |
| Pairing logic | All-caps grotesque for labels and headlines; serif for reading | Serif for headlines; sans for everything else |

**[R]** Do **not** swap fonts. Instrument Serif and Inter is a credible, distinctive pairing. The gaps are in scale, leading, weight and contrast, not in family. The one transferable idea is Rosewood's **serif standfirst**: a large serif lead paragraph under the headline. NOYA can do that in Instrument Serif.

### C.2 Element comparison (1440×900 unless noted)

| Element | Rosewood **[M]** | NOYA local **[M]** | Visual difference **[O]** | Recommended for NOYA **[R]** |
|---|---|---|---|---|
| Home hero headline | Engravers Gothic Bold 48/48px, 700, ls 4.8px (0.1em), uppercase, #FAFBF5, box 680px wide | Instrument Serif **36**/38.9px, 400, sentence case, `rgba(255,255,255,.72)`, box 291px. **The `<h1>` itself computes as Inter 16px**; the size lives on child spans. | NOYA's headline is about 0.75× the size and dimmed. It reads as secondary text. | `clamp(40px, 5.2vw, 76px)`, leading 1.02, tracking −0.01em, **100% white**, max-width ≈ 14ch per line (≈ 720px). Put the font classes on the `<h1>`. |
| Interior hero H1 (`PageHero`) | n/a (same teaser module) | Instrument Serif **30**/48.75px (leading 1.625), 72% white | Very loose leading on display type. Titles feel like captions. | `clamp(36px, 4.4vw, 64px)`, leading 1.05, 100% white, `max-width: 18ch`. |
| Hero eyebrow | Not used in the hero; the headline itself is in caps | Home: Inter **16px**, 100% white, sentence case. `PageHero`: Inter 16px, 72% white. **Neither uses the `.eyebrow` class.** | It looks like body text floating above the title. It is inconsistent with section eyebrows. | Use the eyebrow style: 11–12px, 500, 0.28em tracking, uppercase, `rgba(255,255,255,.85)`. Shorten the home eyebrow so it doesn't wrap at 390px. |
| Hero standfirst | Austin Light **32/32px**, 616px wide (desktop); 22/26.4px, 345px (mobile) | Inter 300 **15**/24.4px, 72% white, 448px wide | Rosewood's lead paragraph is editorial. NOYA's is UI-sized. | Instrument Serif `clamp(19px, 1.6vw, 24px)`, leading 1.35, `max-width: 34ch`, 90% white. Or keep Inter at 17px/1.6. |
| Section H2 | Austin Light 32px for section titles (e.g. "The *Autumn* Reset", with an italic accent); Engravers caps 18px for card titles | Instrument Serif `clamp(28px, 4vw, 44px)` → 44px. **Leading computes to 66px (1.5)** wherever no leading class is set. `SectionPreview` overrides to 1.1. | Two-line H2s look gappy (e.g. "You don't just stay at NOYA — you discover it." is 132px tall). | Global display leading 1.08. Desktop H2 48px, mobile 32px. Try Instrument Serif *italic* for one emphasised word, as Rosewood does with Austin Italic. The italic face is already requested in `index.html`. |
| H3 / card titles | Engravers 18/21px, ls 3.6px, caps; Austin 20px for experience cards | Instrument Serif 18px (Stumble cards) to 30px (Rooms grid) | Fine. Scale varies by component. | Standardise to 20px for small cards and 28px for feature tiles. |
| Body | Austin Light 16/19.2px (cards); system-ui 16px fallback | Inter **300, 14px**/22.75px for most body copy; 15px in some sections. Colour `#383833`. | Light weight at 14px looks thin and grey on warm white. Rosewood's 16px serif reads larger and calmer. | 16px/1.65 at weight 300, or 15px at 400. Max line length 62ch. |
| Eyebrow / section label | Engravers Gothic Bold 18px, ls 3.6px, caps, black | Inter 500, 11px, ls 0.36em (3.96px), caps, `#46583F`. **Overrides are ignored (see P0-1).** | Very wide tracking at a tiny size looks spidery, especially in the 8-item nav. | 11px, 0.24–0.28em for labels. Nav: 11px at 0.16em. Make sizes reachable by fixing the cascade. |
| Nav links | Austin Light 16px, sentence case, gap ≈ 32px | Inter 500, 11px, ls 3.96px, caps, `#5C5B55`. The "Discover" trigger sits 3px lower than its siblings (`y=37` vs `y=34`). | NOYA's caps nav is busier with eight items. The baseline jump is visible. | Keep caps but drop tracking to 0.16em. Fix the baseline by removing `pb-1`/`h-full` differences. Optionally move to sentence-case Inter 13px for a calmer bar. |
| Primary button | Engravers 12px, ls 2.4px (0.2em), caps, 54px tall, 24px padding, square, black or dark green | Inter 500, 12px, ls 0.22em, caps; 48px tall (nav), 56px (body); `#46583F`; trailing → | Comparable. NOYA's arrow glyph is a nice signature. | Keep. Standardise height at 48px. |
| Footer | Light background; Engravers caps headings; Austin links | Dark `#171714`; eyebrow headings at 2.33:1 contrast; Inter 14px links | Rosewood's footer continues the light canvas. | Optional: a light footer (see §G P2). At minimum, fix heading contrast. |

### C.3 Responsive scaling

- **[M]** NOYA's hero headline is a fixed `text-4xl` / `text-3xl`, the **same 36/30px from 390px to 1440px**. Rosewood steps from 48px (≥768) to 24px (390).
- **[M]** Rosewood's mobile hero heading has line-height 19px on a 24px font, so its lines collide. **Do not copy that.**
- **[M]** The partner "Discover … through NOYA" H2 uses `clamp(36px, 3vw, 64px)`. 3vw only reaches 64px at a 2133px viewport, so it is effectively 36–43px everywhere. The intent was clearly larger.

---

## D. Hero and media specification

### D.1 Hero geometry

| Property | Rosewood **[M]** | NOYA local **[M]** | Recommendation **[R]** |
|---|---|---|---|
| Header height | 1440: **204** (94 wordmark tier + 109 sticky nav tier; only the 109px tier sticks). 768: 61. 390: overlays the video (0 in flow). | 1440 / 1280: **89** (sticky, in flow, solid `#FDFCF9`, 1px border). 768 / 390: 77. | Keep the solid, in-flow light header; it suits the white rebrand. Drop to about 72px on desktop (`py-4`) and 60–64px on mobile. |
| Hero height | **764px fixed** at 1440, 1280 and 768 (video 724px). **846px** (100vh) at 390. | `calc(100svh − nav)`, min 520 → 811 / 711 / 947 / 767 | Use about `min(100svh − nav, 860px)` on desktop. On tablet portrait, cap near 72svh (947px of mostly cropped video is excessive). Keep near full height on mobile. |
| Width | 100% full bleed | 100% full bleed | No change. |
| Video intrinsic | 1280×720 for all clips, desktop and mobile | Home 1920×1080; home-mobile **1280×720**; Discover 1280×720; Ameya 1276×720; Ananya 1280×720; **Events (Kumari) 720×1280**; **Restaurant (Beirut) 720×1280** | See D.2. |
| `object-fit` / `object-position` | cover / 50% 50% | cover / 50% 50% everywhere | Per-hero focal point props (see D.2). |
| Overlay | **None.** No scrim element, pseudo-element or `filter` on the teaser or media. | Home: 55% `#171714` plus a gradient (top 40% → mid 10% → bottom 100%). Pages: **60%** plus a gradient (top 50% → bottom 100%). Discover: 45% plus a gradient (20% → 0 → 80%). Plus a 5% grain overlay. | Replace the flat scrim with a **directional, text-zone scrim**: about 20–35% max behind the text block, near 0% elsewhere, and a short bottom fade only where the next section needs it. Target ≥ 4.5:1 behind body text and ≥ 3:1 behind 36px+ display type, measured on the brightest frame. |
| Text position | Centred. The content box is anchored to the bottom (`justify-content: flex-end`). The headline starts about 294px below the hero top; the CTA sits about 120px above the hero bottom. | Centred vertically and horizontally | Anchor content to the **lower third** (`justify-end`, `pb-[12vh]`). That keeps faces and architecture in the upper two-thirds clear, and matches how people read cinematic frames. |
| Content width | Headline 680px; standfirst 616px | Headline 291px (36px type); subtitle 448px | Headline ≤ 760px; standfirst ≤ 560px. |
| Edge distance | 23px side gutter (mobile) | 24px side gutter (mobile) | Fine. |
| Controls | Pause and mute at the bottom right, inside the hero; slide counter "2 — 4" at the bottom centre (mobile) | Pause and mute at `bottom-6 right-6`, 40×40 hit areas, 14–16px icons | Keep. Add a soft 30% dark circle behind each icon for bright frames, and a visible focus ring (the global ring is green on dark, about 2.3:1). |
| Poster / loading | Poster attribute is the page URL (effectively none); `preload="auto"` on the active slide only, `none` / `metadata` elsewhere | Home: **no poster** (`noya-loop-poster.jpg` exists, unused); 12.8 MB mp4. Restaurant and Local Artisan: no poster. Events: 12 MB file. | Always set a poster (a frame-matched still). Use `preload="metadata"` for non-home heroes. Target ≤ 4–6 MB for 1080p loops and ≤ 2 MB for mobile cuts. |
| Autoplay | Muted, looping, `playsinline` | Tries **unmuted** first, falls back to muted, then **re-enables sound on the first click or keypress anywhere** (`HlsBackground.tsx:194`, `SequencedVideoBackground.tsx:135`) | Always start muted. Sound only via the explicit control (see P0-2). |
| Reduced motion | Not tested | Home `VideoBackground`: video mounts but stays paused on frame 1, and the control still shows "Pause" (state mismatch). `HlsBackground`: switches to the poster, or to *nothing* when there is no poster. | Show the poster still, and hide or relabel the play control. |
| Intro choreography | Content visible on first paint | Loader 1.3s → header fades in at 2.3–3.1s → H1 shows "ART · HERITAGE · HISTORY" until about 6.5s → real headline | Show the real H1 immediately (it is also the SEO and screen-reader heading). Keep the tagline as an eyebrow. Start the header with no delay. |

### D.2 Per-hero findings

| Page | Media **[M]** | Problem **[O]** | Fix type | Recommendation **[R]** |
|---|---|---|---|---|
| Home | `noya-loop.mp4` 1920×1080 (desktop); `noya-loop-mobile.mp4` **1280×720** (≤767px) | Desktop is fine. On mobile the 16:9 clip covers a 390×767 frame: scale 1.07, **only about 29% of the width visible** (a centre strip). The 55% scrim and gradient flatten the candlelit frames. | Video (mobile cut), overlay, type | Export a true **9:16 or 4:5 mobile cut** (e.g. 720×1280 at about 2 MB) from the same footage. Reduce the scrim to a lower-third gradient. Add `poster="/images/noya-loop-poster.jpg"`. |
| Discover | `discover-loop.mp4` 1280×720, CSS filter `saturate(.92) contrast(1.04) brightness(.97)` | Upscaled 1.125× at 1440 (soft on 2× screens). Without a scrim the subject (a man walking away down the alley) reads well. This is the closest to Rosewood's treatment. | Video (resolution) | Re-export at 1920×1080. Keep the light treatment. Move the text to the lower third so it doesn't sit on the walking figure. |
| About | Still: `about-hero-facade.jpg` **1333×2000 portrait**, `scale: 1.05` | At 1440×811 only about **37% of the image height** shows. The 60% scrim turns a lovely lit façade grey-brown. | Container, overlay, object-position | Lighter scrim. `background-position: 50% 35%`. Remove `scale-105` (it adds crop and softness with no motion). A landscape crop of the façade would be ideal. |
| Hotel | Still: `suite.jpg` **3072×4096, 6.0 MB** | About 42% of the height visible. Heavy file. Title is a logo image at 160px wide (small). | Asset (compress), type | Serve a 2400px-wide, ≤ 400 KB WebP/AVIF. Use a ≥ 240px wordmark or a real H1. |
| Rooms | Still: `courtyard-alley.jpg` 2000×1460 (shows a room) | Image is good. The scrim makes it read as night. | Overlay | Lighter scrim. Text in the lower third, left-aligned over the dark floor area. |
| Events | `kumari.mp4` **720×1280 portrait**, 12 MB, poster `drawing-room-3.jpg` | **2.0× upscale, about 32% of the height visible.** The captured frame is almost black: dark footage times a 60% scrim. | **Video and layout** | On ≥ 1024px, don't use a portrait clip full-bleed. Either (a) use a landscape event clip or still for the hero, or (b) use a **split hero**: portrait video in a 4:5 panel (e.g. 46% width) beside the title on the light canvas, like Rosewood's 50/50 split module. Keep full-bleed portrait on mobile, where it fits (scale 0.6, about 90% of the width visible). |
| Restaurant | `beirut-video.mp4` **720×1280 portrait**, no poster | Same 2.0× upscale. The dish fills the frame as an extreme close-up and is soft. | Video and layout | Same split-hero treatment, or a landscape still (`food.jpg`, `dining-gallery-*`) on desktop. Add a poster. |
| Local Artisan | `ameya-video.mp4` 1276×720, no poster | Soft (1.13×) and very dark. Hands in the frame become silhouettes under the scrim. | Overlay, poster | Scrim ≤ 25%. Add a poster. |
| Travel & Tour | `ananya-holidays-videos.mp4` 1280×720, poster `travel-tour.jpg` | The mountain frame works. The scrim flattens the sky. | Overlay | Light top-to-bottom gradient only. |
| Art | Still: `dining-gallery-2.jpg` **848×1280** | **1.7× upscale**: visibly soft full-bleed. | Asset | Choose a ≥ 2000px landscape source, or use a split hero. |
| History / Heritage | `restoration-kept.jpg` 1600×1200; `residences-detail.jpg` | Acceptable resolution. Same scrim issue. | Overlay | As above. |
| Reserve | Still: `juliet-room.jpg`, **full 811px hero** | The form starts below the fold, at y = 900. A conversion page shouldn't open with a full-screen hero. | Container | Use a short hero (≈ 45–55svh) or a split layout with the form visible on first screen. |

**What Rosewood does that NOYA can adapt without copying [R]:** footage graded for legibility (mid-tone, warm, low contrast) instead of darkened after the fact. Text anchored in the lower half. One large display line plus a short serif standfirst plus one CTA. And a hero that does **not** have to fill 100% of the viewport, so a sliver of the next section signals scroll.

---

## E. Photography and layout analysis

### E.1 Image system

| Aspect | Rosewood **[M]** | NOYA local **[M]** | Recommendation **[R]** |
|---|---|---|---|
| Dominant ratios | **3:4 portrait** cards (450×600, 390×520), **4:5** experience cards (308×385), 1:1-ish split image (720×710), full-bleed 1440×866 (≈ 5:3) | **4:3** almost everywhere (split images, Beyond cards, Events gallery 1:1); Stumble cards 3:4; Rooms grid tiles free-height | Introduce **portrait 4:5 / 3:4** for interiors and objects (NOYA's photos are largely vertical: doorways, lamps, carvings) and keep 4:3 / 16:9 for architecture. |
| Borders | None; radius 0 | 1px `--color-border` around almost every image | **[R]** Drop the hairline frame on photographs. It makes images look like thumbnails. Keep hairlines for dividers only. |
| Full-bleed moments | Several per page | One (About › Kathmandu, 21:8) plus heroes | Add one full-bleed image band per long page. |
| Responsive sources | Image CDN transforms (`?io=transform:fill,width:450,height:600&focuspoint=…`) | Single full-size files; no `srcset`; `/public` images bypass Vite processing | Add `srcset` / `sizes` with pre-generated widths (e.g. 640 / 1280 / 2048 WebP). No new runtime dependency needed: export once with a CLI and commit. |
| Focal control | Server-side `focuspoint` per crop | Always `object-position: 50% 50%` | Add an optional `focal` prop (e.g. `"50% 35%"`) to `SectionPreview`, `RoomsGrid` and `PageHero`. |

### E.2 Specific image issues

1. **Letterboxed portraits:** Local Artisan › Maker / Craft (`LocalArtisan.tsx:49`, `:71`).
   - **[M]** `designer.webp` (582×1035) and `crafted.webp` (352×627) use `object-contain` inside 4:3 bordered boxes, leaving empty side bars (see `local-local-artisan-desktop-s02`).
   - **[R]** Use a **4:5 portrait container with `object-cover`**. `crafted.webp` is low resolution: it is upscaled 1.79× on the Discover card. Request a ≥ 1200px original from AMEYA.
2. **Discover grid gap** (`Discover.tsx:83`, `:135`).
   - **[M]** The "featured" cards use `aspect-[21/10]` (299px tall) next to 4:3 cards (229px). The first row leaves about 70px of dead space under About and Hotel (see `local-discover-desktop-s01`).
   - **[R]** Give all cards in a row the same height: `grid-auto-rows` with `h-full`, or the same aspect for the featured span.
3. **Card text over bright images** (Discover, Beyond the Room, Rooms grid).
   - **[O]** White captions sit over bright façade lights and white plaster ("About", "Art").
   - **[R]** Use a stronger bottom gradient, confined to the bottom 45%: `from-black/75 via-black/30 to-transparent`.
4. **Grading inconsistency** in Stumble Upon and the Home cards.
   - **[O]** The strip mixes crushed black-and-white (mask, fireplace, tea set), warm colour (lamp) and cool colour (room).
   - **[O]** The night façade has a strong yellow-green cast. The Machhapuchhre mountain shot is saturated blue and looks like stock beside the interiors.
   - **[R]** Apply one consistent grade: warm neutral, gentle contrast, lifted blacks. Decide whether B&W is a deliberate "archive" treatment and use it only for historical material.
5. **Duplicate assets.**
   - **[M]** `dining-gallery-1.jpg` and `library-bar.jpg` are byte-identical (453,857 B), and so are `dining-gallery-2.jpg` and `library-bar-2.jpg` (125,319 B). The same photo can appear under two names.
6. **Weight.**
   - **[M]** `suite.jpg` is 6.0 MB; `corridor-view.jpg`, `dining-gallery-4.jpg`, `bay-room.jpg` and `juliet-room.jpg` are 0.6–0.9 MB each.
   - **[M]** `src/assets/` holds about 20 unused `.HEIC` files (most browsers can't render them) and a git-ignored 172 MB `video2.mp4`.
7. **Logo-as-heading** (Home "NOYA , Kathmandu.", Hotel hero).
   - **[O]** The logo image plus a separate span creates a visible gap before the comma.
   - **[R]** Use text ("NOYA, Kathmandu.") or tighten `gap-0`.

**[R] On authenticity:** do not replace NOYA photography to imitate Rosewood. Every issue above is solved by crop, ratio, grade, resolution or container. The only *new* assets recommended are:

- a portrait mobile cut of the home loop;
- landscape (or split-layout) versions of the Events and Restaurant heroes;
- higher-resolution originals of `crafted.webp`, `designer.webp` and the Art hero (`dining-gallery-2.jpg`).

---

## F. Page-by-page findings

Screens are in `docs/audit-screenshots/`. Rosewood equivalents are named where one exists.

**Home** (`/`). Rosewood equivalent: homepage.
- Hero: see D.2 and the intro-timing problem in D.1.
- Section rhythm **[M]**: 12 sections, mostly 112–144px padding, about 10.4k px tall at 1440.
- "Stumble Upon" rail **[O]**: no visible scroll affordance on desktop (scrollbar hidden, no arrows). The last card is cut at the viewport edge, which reads as a bug rather than an invitation.
- "Three chapters" band **[O]**: a 501px band with three small text links. It is visually weak for an entry point to three content-rich pages. **[R]** Make it three portrait cards (Art, History, Heritage) using existing imagery.
- "Rooms" preview copy says "A place to stay, for now… if a rooms programme takes shape". This contradicts the hero's "Six rooms". Flag for content review (not visual).
- Three consecutive dark bands near the end (Guestbook, then FinalCta and the footer, with FAQ, Culture and Location light between). **[R]** Fine. Consider a lighter footer to end on the brand canvas.

**Discover** (`/discover`). Rosewood equivalent: destination grid.
- Best-balanced hero on the site (lightest scrim).
- Grid row-height gap (E.2.2). Card captions are hard to read over bright images.

**About** (`/about`).
- The hero façade is crushed by the scrim.
- The Story, Philosophy and Founder sections are three text-only blocks.
- **[R]** The founder block uses `Motif` in place of a portrait. Fine. Give the pull quote (28px) more scale (36–40px) and centre it as an editorial moment.
- The full-bleed Kathmandu image (21:8) is the strongest layout on the site. Reuse the pattern elsewhere.

**Hotel** (`/hotel`).
- 6 MB hero. Logo-as-H1 is small (160px).
- The Architecture, Dining and Experiences sections are text-only centred blocks 461–488px tall. **[R]** Merge Dining and Experiences into a two-up image card row (like Rosewood's split cards).

**Rooms** (`/rooms`).
- The page is short (3.5k px).
- The gallery (16:8 + 2× 4:3) works. **[R]** Add room names and captions, and an enquiry CTA band (currently none besides "Explore the hotel").

**Events** (`/events`).
- Black portrait-video hero (D.2).
- Five event types in a hairline grid is fine. **[R]** Pair each with a thumbnail, since the Events gallery images exist.
- The gallery has an eyebrow but no heading (`mb-10` with only "Gallery").

**Restaurant** (Beirut, partner).
- Portrait-video hero.
- Three of four content sections are text-only.
- The closing band stacks a partner logo, "At", the NOYA logo and an H2 (`clamp(36px,3vw,64px)` bug): four identity marks in a row reads busy. **[R]** One logo lockup, then the H2, then the CTA.

**Local Artisan** (AMEYA, partner).
- Letterboxed portraits (E.2.1).
- The Jewellery category grid is plain text cells. **[R]** Use product imagery if AMEYA can supply it; otherwise keep it, but tighten it to a single row of tags.

**Travel & Tour** (Ananya, partner).
- The closing band uses `/images/noya-logo.png` *without* the `brightness-0 invert` filter that Restaurant and Local Artisan apply to `/images/noya_logo.png`. **[O]** The logo lockups differ across the three partner pages.
- **[R]** Unify into one `PartnerVisit` component.

**Art / History / Heritage** (long-form editorial; 10–12k px each).
- Good editorial structure, with a 700px reading column.
- **[M]** Captions use `--color-text-faint` `#A09F98` on `#FDFCF9`, **2.59:1** (fails AA for 12px text) (`Art.tsx:162`, `History.tsx:238`, `History.tsx:241`).
- **[M]** The Art hero image is upscaled 1.7×.

**Reserve** (`/reserve`).
- Full-height hero pushes the form below the fold (D.2).
- Underline-only inputs are elegant, but the 1px `--color-border` (12% black) bottom line is faint as the only field affordance. **[R]** Use about 30% opacity.

---

## G. Prioritised issue list

Complexity: **S** is under 1 hour, **M** is half a day, **L** is a day or more (or needs new assets).

### P0: Critical functionality, accessibility or severe visual defect

| # | Page / component | Evidence | Fix | Benefit | Cx |
|---|---|---|---|---|---|
| P0-1 | Global, `src/index.css:117` `.eyebrow` | **[M]** Unlayered CSS beats Tailwind v4 `@layer utilities`. All eyebrow colour, size and tracking overrides are ignored. Dark-section eyebrows measure **2.33:1**. The nav renders 11px / 0.36em instead of 10.5px / 0.12em. | Move `.eyebrow` (and `.font-display`, `.grain`, `.hairline`) into `@layer components` (or define as `@utility eyebrow`). Then re-check every eyebrow usage, because the nav will visibly tighten and the dark-band labels will turn the intended lighter green. | Fixes contrast failures site-wide and restores intended nav typography | S |
| P0-2 | `HlsBackground.tsx:76,194`, `VideoBackground.tsx:53`, `SequencedVideoBackground.tsx:70,135` | **[M]** Autoplay attempts audible playback, then turns audio on at the first click or keypress anywhere on the page. WCAG 1.4.2 (Audio Control) risk; surprising for visitors. | Start muted (`node.muted = true`). Remove the first-interaction unlock listeners. Sound only via the explicit control. | Accessibility, trust, standard luxury behaviour | S |
| P0-3 | Events, Restaurant heroes | **[M]** Portrait 720×1280 video full-bleed at 1440×811: 2.0× upscale, about 32% of the height visible. The Events hero captures as near-black. | Desktop split-hero or landscape asset. Keep full-bleed portrait ≤ 768px. Lighter scrim. | Removes the most visibly broken heroes | M (layout) / L (new edits) |
| P0-4 | Home `Hero.tsx:13` plus `Nav.tsx:129` | **[M]** The real H1 appears about 6.5s after load; the header is invisible until about 3s. | Render the H1 immediately. Drop the nav delay to 0–0.3s. Keep the tagline as an eyebrow. | Faster perceived load, SEO, screen readers get a meaningful H1 | S |

### P1: High-impact visual improvements

| # | Page / component | Evidence | Fix | Benefit | Cx |
|---|---|---|---|---|---|
| P1-1 | `PageHero.tsx:39-40,53`, `Hero.tsx:24-25,54,62`, `Discover.tsx` hero | **[M]** 30–36px headlines at 72% white; 55–60% scrims plus a full-black bottom gradient | New hero type scale (C.2) and directional scrim (D.1). Content anchored to the lower third. Proper eyebrow. | Biggest single "premium" uplift | M |
| P1-2 | Home hero video | **[M]** No poster; 12.8 MB. The mobile cut is 16:9 (29% of the width visible on phones). | Add `poster`. Re-encode to about 5 MB. New 9:16 mobile cut. | Faster first paint, better mobile composition | S (poster) / L (re-edit) |
| P1-3 | All media | **[M]** No `srcset`; `suite.jpg` 6 MB; Art hero upscaled 1.7× | Export responsive WebP/AVIF sets; `sizes`; compress heroes to ≤ 400 KB | Sharper and faster | M |
| P1-4 | Image frames site-wide | **[O]** A 1px border on every photo; 4:3 everywhere | Remove photo borders. Add 4:5 portrait and full-bleed variants to `SectionPreview`. | Editorial feel, less "template" | M |
| P1-5 | Local Artisan | **[M]** `object-contain` letterboxing | 4:5 `object-cover` containers | Removes an obvious defect | S |
| P1-6 | Discover grid | **[M]** 70px row gap | Equalise row heights | Removes an obvious defect | S |
| P1-7 | Reserve | **[M]** Form below the fold | Short hero or split layout | Conversion | S |
| P1-8 | Display leading | **[M]** H2 leading 1.5 by default (44/66) | Global `h1,h2,h3 { line-height: 1.08 }` for `.font-display`, or a token | Tighter, more editorial headings | S |
| P1-9 | Stumble Upon rail | **[O]** No affordance; card cut off | Add prev/next buttons (desktop) and edge fade or partial-peek padding | Usability, polish | S |

### P2: Medium-impact consistency and layout

| # | Item | Fix | Cx |
|---|---|---|---|
| P2-1 | Monotone section rhythm (128px everywhere; many text-only blocks) | Spacing tokens (H) and three or four module types: split-bleed, full-bleed band, portrait rail, statement. Merge adjacent text-only sections on Hotel and the partner pages. | M |
| P2-2 | Body copy 14px / 300 | 16px / 300 (or 15px / 400), 1.65 leading, 62ch measure | S |
| P2-3 | Nav: 8 caps items at wide tracking; the Discover trigger is 3px low and never shows active state on `/discover` | Tracking 0.16em; align baselines; active state for the panel trigger | S |
| P2-4 | Partner closing bands (3 bespoke copies, inconsistent logo files and filters, `clamp(36px,3vw,64px)`) | One `PartnerVisit` component; `clamp(36px,4.5vw,60px)` | M |
| P2-5 | Faint captions `#A09F98` (2.59:1) | Use `--color-text-muted` `#74736D` (4.64:1) | S |
| P2-6 | Card captions over bright images | Stronger bottom-confined gradient | S |
| P2-7 | Photo grading inconsistency | One grade preset applied in export (not CSS filters) | M |
| P2-8 | Reduced-motion: `VideoBackground` leaves a paused frame with a "Pause" control | Render the poster; hide or adjust the controls | S |
| P2-9 | Video control focus ring (green on dark ≈ 2.3:1) | White or `--color-primary-on-dark` ring on dark surfaces | S |
| P2-10 | Mobile Reserve access (Reserve was intentionally removed from the mobile bar in commit `c2793ef`) | Optional: a slim sticky bottom "Reserve" bar on mobile (Rosewood pattern), shown after the hero. Decision for NOYA. | S |

### P3: Optional refinements

| # | Item | Cx |
|---|---|---|
| P3-1 | Instrument Serif *italic* for one accent word in select H2s (the italic is already requested in `index.html` but unused) | S |
| P3-2 | Remove the static `scale-105` on hero still images (`PageHero.tsx:33`, `HlsBackground.tsx:247`) | S |
| P3-3 | Light footer variant to end pages on the brand canvas | M |
| P3-4 | Clean unused assets (`src/assets/*.HEIC`, duplicate dining/library images) | S |
| P3-5 | Grain overlay: drop on heroes (it reduces clarity on video); keep on flat dark bands | S |
| P3-6 | Production parity: the live site still runs the older dark build. Plan deployment once the staged fixes land. | n/a |

---

## H. Proposed design tokens (not implemented)

These are additions to the existing `@theme` block in `src/index.css`. The NOYA colours are unchanged.

```css
@theme {
  /* --- Type scale (fluid, 390 → 1440) --- */
  --text-display-xl: clamp(40px, 5.2vw, 76px);   /* home hero H1 */
  --text-display-lg: clamp(36px, 4.4vw, 64px);   /* page hero H1 */
  --text-display-md: clamp(30px, 3.4vw, 48px);   /* section H2 */
  --text-display-sm: clamp(22px, 2vw, 28px);     /* feature H3, pull quotes */
  --text-title:      20px;                       /* card titles */
  --text-lead:       clamp(18px, 1.5vw, 22px);   /* standfirst / lead paragraph */
  --text-body:       16px;
  --text-small:      14px;
  --text-caption:    12px;
  --text-label:      11px;                       /* eyebrows, nav */

  --leading-display: 1.06;
  --leading-heading: 1.15;
  --leading-body:    1.65;

  --tracking-display: -0.01em;
  --tracking-label:   0.26em;   /* eyebrows (was 0.36em) */
  --tracking-nav:     0.16em;
  --tracking-button:  0.2em;

  /* --- Measure --- */
  --measure-body:  62ch;
  --measure-lead:  36ch;
  --measure-title: 18ch;

  /* --- Layout --- */
  --container-max:     1320px;  /* content (currently 1280) */
  --container-text:    720px;   /* long-form reading column (Art/History use 700) */
  --gutter-mobile:     24px;
  --gutter-tablet:     40px;
  --gutter-desktop:    56px;    /* currently 40 */

  /* --- Vertical rhythm (choose per module, not one value everywhere) --- */
  --space-section-sm:  clamp(56px, 7vw, 88px);    /* tight follow-on sections */
  --space-section-md:  clamp(80px, 10vw, 128px);  /* default */
  --space-section-lg:  clamp(104px, 13vw, 176px); /* chapter breaks */
  --space-stack-sm:    16px;  /* eyebrow → heading */
  --space-stack-md:    24px;  /* heading → body */
  --space-stack-lg:    40px;  /* body → CTA */

  /* --- Media --- */
  --ratio-portrait:   4 / 5;
  --ratio-tall:       3 / 4;
  --ratio-landscape:  3 / 2;
  --ratio-wide:       16 / 9;
  --ratio-band:       21 / 9;
  --hero-max-h:       860px;
  --hero-min-h:       560px;

  /* --- Hero scrim (directional, text-zone only) --- */
  --scrim-text:   linear-gradient(to top, rgb(23 23 20 / .55) 0%, rgb(23 23 20 / .25) 35%, transparent 65%);
  --scrim-top:    linear-gradient(to bottom, rgb(23 23 20 / .25), transparent 22%);
}
```

The eyebrow must live in a layer so utilities can override it:

```css
@layer components {
  .eyebrow { font-family: var(--font-sans); font-size: var(--text-label);
             letter-spacing: var(--tracking-label); text-transform: uppercase;
             font-weight: 500; color: var(--color-primary); }
}
```

---

## I. Implementation plan (staged, for approval)

Each stage is independently reviewable. Verify each one with the same Playwright capture at 1440 / 1280 / 768 / 390 and compare against `docs/audit-screenshots/`.

### Stage 1: Correctness and accessibility (P0-1, P0-2, P0-4, P2-5, P2-8, P2-9)

| Change | Current → desired | Why | Files | Properties | Regression risk | Verify |
|---|---|---|---|---|---|---|
| Layer `.eyebrow` | Overrides ignored → overrides honoured | 2.33:1 contrast failures; the nav reads too wide | `src/index.css` | `@layer components` | **Visible**: the nav tightens to 10.5px / 0.12em, which may change its fit at 1280px. Dark-band labels turn `#7C9271`. Card eyebrows on the Home "Beyond" cards become 10px. | Computed-style script: every `.eyebrow` ≥ 4.5:1; screenshot the nav at 1280 and 1440 |
| Muted-first autoplay | Audible attempt + unlock on first click → muted until the user unmutes | WCAG 1.4.2, trust | `HlsBackground.tsx`, `VideoBackground.tsx`, `SequencedVideoBackground.tsx` | `muted`, remove listeners | The mute icon's default state flips | Manual: load, click the page, confirm no audio; mute button still works |
| Immediate H1 | 6.5s delay → visible at first paint | Perceived speed, SEO | `Hero.tsx`, `Nav.tsx`, `Loader.tsx` | Framer delays | Loses the intro "reveal", which can be kept as a shorter (≤ 1.2s) fade | Timeline script (§0): H1 text correct at 1000ms |
| Captions and focus | 2.59:1 captions; low-contrast focus on dark | AA | `Art.tsx`, `History.tsx`, video controls | colour tokens | None | Contrast script |

### Stage 2: Hero system (P0-3, P1-1, P1-2, P1-7, P3-2, P3-5)

- **Current:** centred 30–36px, 72%-opacity text; flat 55–60% scrims; portrait clips full-bleed; no posters.
- **Desired:**
  - large white display H1 plus a serif or lead standfirst plus a proper eyebrow;
  - lower-third anchoring and a directional scrim;
  - `focal` and `posterSrc` props;
  - a `layout="split"` variant for portrait media on ≥ 1024px;
  - a short hero for Reserve.
- **Files:** `PageHero.tsx`, `Hero.tsx`, `Discover.tsx` (local hero), `HlsBackground.tsx`, `index.css` (`.hero-viewport` cap); `Events.tsx`, `Restaurant.tsx`, `Reserve.tsx` (props only).
- **Tokens:** `--text-display-*`, `--scrim-text`, `--hero-max-h`.
- **Risks:** light frames (the Discover alley, Travel sky) may need a slightly stronger scrim per page. Allow a `scrim="light|medium"` prop. Check that text never sits on faces (Discover's walking figure, the Home portrait frame).
- **Verify:** hero screenshots at four viewports. Sample text-zone luminance on 5 frames per video (≥ 4.5:1 behind the standfirst).

### Stage 3: Media assets and performance (P1-2 re-edit, P1-3, P2-7, P3-4)

- Export responsive image sets (640 / 1280 / 2048 WebP + JPEG fallback) and a 2400px hero still for Hotel (≤ 400 KB).
- Make a mobile 9:16 home cut. Re-encode loops (1080p ≈ 4–6 MB, CRF ~26, `+faststart`).
- Apply one grade preset in export.
- Request higher-resolution AMEYA images.
- **No runtime dependencies.** Encoding happens offline with existing desktop tools or ffmpeg, then the files are committed.
- **Risk:** visual change to familiar images; storage churn.
- **Verify:** `naturalWidth ≥ 1.0×` displayed CSS width at DPR 1, and ≥ 1.5× for heroes. Check transfer size in DevTools.

### Stage 4: Layout rhythm and modules (P1-4, P1-5, P1-6, P1-8, P1-9, P2-1, P2-2, P2-4, P2-6)

- Add `SectionPreview` variants (`ratio`, `bleed`, `focal`, no border).
- Add a full-bleed band component and a `PartnerVisit` component.
- Equalise the Discover grid rows.
- Use 4:5 cards on Local Artisan.
- Add Stumble rail controls.
- Apply body type at 16px and display leading at 1.06–1.15.
- Apply spacing tokens: merge text-only sections on Hotel and the partner pages into image-paired modules.
- **Risk:** the broadest visual change. Review page by page (Home → Hotel → partner pages → long-form).
- **Verify:** full-page captures; compare section counts and heights against §F; check no horizontal overflow at 390px.

### Stage 5: Navigation and optional refinements (P2-3, P2-10, P3-1, P3-3)

- Nav tracking and baseline fix; Discover active state.
- Optional mobile sticky Reserve bar; optional italic accents; optional light footer.
- **Do not** change routes, the Reserve `mailto` flow, or partner URLs.

---

### Appendix: key measured numbers at a glance

| Property | Rosewood | NOYA local | Recommended |
|---|---|---|---|
| Header height (1440 / 390) | 204 (109 sticky) / overlay | 89 / 77 | ~72 / ~60 |
| Hero height (1440×900) | 764 (fixed) | 811 (100svh − 89) | `min(100svh − nav, 860px)` |
| Hero headline | 48px caps, 680px box | 36px serif at 72% white, 291px box | 40–76px fluid, 100% white, ≤ 760px |
| Hero standfirst | 32px serif, 616px | 15px Inter at 72%, 448px | 18–22px, ≤ 560px |
| Hero overlay | none | 55–60% + gradient to 100% | text-zone gradient ≤ 55% at the darkest point |
| Horizontal padding (desktop) | 40px (footer content inset 100px) | 40px (`md:px-10`); max 1280px | 56px; max 1320px |
| Section spacing | ~64–96px between modules **[E]** | 128px top and bottom (256px between text blocks) | 88 / 128 / 176 by module role |
| Card ratio | 3:4, 4:5 | 4:3 | add 4:5 and 3:4 |
| Body text | 16px Austin Light | 14px Inter 300 | 16px Inter 300 |
| Eyebrow contrast on dark | n/a | 2.33:1 | ≥ 4.5:1 |
