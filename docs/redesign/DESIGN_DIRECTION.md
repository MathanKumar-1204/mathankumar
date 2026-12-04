# Portfolio redesign: audit and design direction

Status: **proposal, awaiting approval.** No application code has been changed.

---

## Phase 1: Audit

### Architecture

| Area | Current state |
|---|---|
| Framework | React 18 + Vite 5, JavaScript (no TS) |
| Routing | react-router-dom v6. Routes: `/` (single landing) and `/project/:id`. `vercel.json` rewrites every path to `/` |
| Styling | Tailwind 3. The palette is in `tailwind.config.js` and `src/index.css` (`:root` vars), but most components hardcode hex values in class strings |
| Animation | Framer Motion throughout. Every section uses `whileInView` fade-up with shared variants from `theme/motionVariants.js`. GSAP is installed but unused |
| Data | Projects come live from Firestore `projects` (17 docs), cached in `localStorage`. Everything else is in `src/data/portfolioData.js` |
| Contact | Form POSTs to formsubmit.co. Mailto, GitHub, LinkedIn and LeetCode links are everywhere |
| External APIs | GitHub REST (repos), ghchart image, leetcode-stats-api (**CORS-blocked on the live site**), leetcard heatmap image |

### Live homepage order (desktop height)

Loader → Hero (908px) → Highlights stats → About → Experience (1589) → Projects (838) → Skills (1675) → Certifications (1175) → Achievements → Education → GitHub → LeetCode → Contact → Footer. That is about 11,900px in total, with nine sections of equal visual weight.

### Visual identity: what the source code says

- A dark plum-black base with warm metallic gold and a dusty violet secondary colour. This is a distinctive pairing and worth keeping. It is not the generic "black + neon" look.
- Currently diluted by: gold gradient text on headline words, glows (`shadow-gold-glow`, `purple-glow`), blurred radial blobs, a grid and noise overlay, rounded-2xl cards with gold-on-hover borders everywhere, mono uppercase eyebrows above every heading, and pill chips. The palette is strong; the treatment around it is generic.
- Type: Space Grotesk + Inter + JetBrains Mono, a very common default stack.

### Issues found (functional)

1. **The loader restarts.** `onComplete` is an inline arrow in `App.jsx`, and `LoaderScreen`'s effect depends on it. When Firestore resolves and `setProjects` re-renders, the 1.85s counter starts again. On mobile I watched it sit for more than 4s, and its letter reveal showed only "M". It also replays on every visit.
2. **Jumping via the nav shows empty screens** until the `whileInView` animations fire. I saw a blank viewport at #experience.
3. **Project "case study" copy is generated filler.** `getProjectDetailsMeta()` builds the problem, solution, challenges and results text from templates, e.g. *"Addressing the core challenge described in BRAIN DOCS: …"*. That conflicts with "don't invent", and it reads as such.
4. Projects open in a modal carousel first. The detail route exists but is secondary, and its URLs use raw Firestore ids with spaces (`/project/BRAIN%20DOCS`).
5. The contact form ignores `res.ok`, so a failed send still shows "Message Sent".
6. The LeetCode stats API is CORS-blocked in production, so that section degrades silently.
7. 27 of 33 certifications are titled "Technical Certification #N". This is placeholder content in production.
8. Canonical/OG URLs point to `mathankumar-henna.vercel.app`, while the live site is `mathankumarg.vercel.app`.
9. **Asset weight.** Skill icons are 0.4–1.2 MB PNGs (`java.png` 1.2 MB, `shopify.png` 1.0 MB). Some project screenshots are 1.4–2.3 MB.
10. Dead code: `src/Pages/*.jsx`, `data/Portofolio.jsx`, `Commentar`, `Certificate` (MUI), `CardProject`, `Modal`, `Background`, `Timeline`, `SocialLinks`, `InputField`, `TechStackIcon`, `LoadingScreen`.
11. About 20 unused dependencies: MUI, emotion, styled-components, Spline, Lottie, AOS, react-spring, typewriter-effect, headlessui, and junk packages such as `add`, `dialog`, `spline`, `shadcn-ui`.

### Reuse vs redesign

- **Keep:** the palette, all `portfolioData.js` content, the Firestore project source plus cache, `resumeDownload`, the scroll-spy nav logic, the Skills → related-projects filter idea, keyboard-accessible cert lightbox logic, and all links.
- **Redesign:** every section's layout, the loader, the project showcase (modal removed), the project detail page, and the motion system.
- **Remove (after the redesign is in place):** dead files, unused deps, SweetAlert (replaced by inline form states), and the template-generated case-study text.

---

## Phase 2: Design direction

### Concept: "Latent space"

Mathan's actual work is retrieval: embedding documents into vector space and pulling the nearest meaning out of noise (RAG, Pinecone, multimodal pipelines). The site uses that as its organising idea. Content begins as a diffuse field and *resolves* into clear structure as you scroll. The one memorable element is a real 3D point field that behaves like an embedding space. Everything around it stays quiet: typography, generous dark space, gold used only where something is live or selected.

This direction comes from the subject, not a trend. A different engineer would get a different concept.

### Colour system (extracted, unchanged values; roles reassigned)

| Token | Hex | Role in the redesign |
|---|---|---|
| `ink` (obsidian) | `#17151B` | Page base. Stays the only background on the homepage |
| `ink-raised` (charcoal) | `#211D26` | Raised planes: case-study bands, the nav when scrolled |
| `ink-high` (plum) | `#29232F` | Hairlines, image matte, input fields |
| `violet` (dusty purple) | `#76627F` | Inactive points in the 3D field, rules, timeline rail |
| `lavender` | `#A995B8` | Secondary data: dates, stack names, captions (7.0:1 on ink) |
| `gold` | `#C6A76B` | **Signal only:** focus rings, active nav, links, retrieved points in 3D, primary CTA |
| `gold-light` | `#E0C58F` | Hover/active state of gold |
| `ivory` | `#F4F0F5` | Headlines and body text |
| `silver` | `#AAA2AF` | Long-form body on dark (7.2:1) |
| `ash` | `#77717E` | **Decorative or ≥18px only.** About 3.7:1 on ink, which fails AA for small text |

Rules: no gradient text, no glows, no blurred colour blobs. Gold covers under 5% of any viewport. One gradient remains, a violet→gold ramp used solely as the colour scale of the 3D field, where it encodes "distance from the query".

### Typography

| Role | Face | Why |
|---|---|---|
| Display + UI | **Mona Sans** (variable: `wght` 200–900, `wdth` 75–125) | Typeface released by GitHub, which fits an engineer. Its width axis lets headlines *physically transform* on scroll (wide → condensed) rather than fade, which is the brief's "text that transforms" done with type itself |
| Long-form reading | **Newsreader** (variable, `opsz`) | Used only for the About philosophy passage and case-study body text, where people actually read. Gives the editorial register |
| Technical tokens | **JetBrains Mono** (kept from current identity) | Only for things that *are* code or data: stack names, repo paths, years and ranges in the timeline. Never for decorative eyebrows |

Scale (1.333 perfect fourth, fluid with `clamp`): 14 / 16 / 18 (body) / 24 / 32 / 42 / 56 / 75 / 100 / 133, plus the hero name at `clamp(64px, 14vw, 220px)`.
Body measure is 60–72ch, Newsreader at 1.6 line-height and Mona Sans at 1.5. Sentence case everywhere; no all-caps eyebrows. Section names appear as quiet numbered marks only where order is real (the timeline and the case-study sequence).

### Layout and spacing

- **12-column grid** with 24px gutters, outer margin `clamp(20px, 6vw, 112px)`, max content 1440px. The 3D canvas is full-bleed and ignores the grid.
- **8px base spacing**: 8 / 16 / 24 / 40 / 64 / 104 / 168. The large steps separate sections, so the long page reads as chapters.
- **Strong left alignment.** Headlines hang at column 1. Body copy sits at columns 5–11 for an asymmetric editorial tension. Centred text only in the loader.
- **Containers:** almost no cards. Content is separated by space and 1px `#29232F` hairlines. Radius of 2px on images and buttons only; the current rounded-2xl cards go away.

### Homepage structure (wireframe)

```
┌──────────────────────────────────────────────────────────────┐
│ MK                                  Work  About  Contact  CV │ ← nav, minimal (4 items)
│                                                              │
│  · ·  ·    ·  ·   ·    ·   ·  [3D embedding field, full-bleed]│
│     ·   ·    ·      ·   ·        ·    ·     ·   ·            │
│ G. MATHAN                                                    │ ← Mona Sans 125 wdth, 220px
│ KUMAR                                                        │
│                         Software engineer and AI developer,  │
│                         Chennai. Builds RAG systems, full    │
│ ↓ scroll                stack products and 3D web.           │
└──────────────────────────────────────────────────────────────┘
  SIGNATURE 1: pin. Name condenses (wdth 125→75) and docks into nav.
  Points drift into 4 clusters; the camera dollies in.
┌──────────────────────────────────────────────────────────────┐
│ ABOUT                                [field: 4 labelled       │
│ "I like turning messy problems        clusters = focus areas] │
│  into systems that hold up in         • Full stack            │
│  production."  (Newsreader, large,    • Backend               │
│  words resolve from violet→ivory      • Applied AI            │
│  as you scroll)                       • Cloud                 │
│ Paragraphs · portrait (small, b/w→colour on enter) · stats    │
│ (8.9 CGPA, 2 roles, 1st @ Hackintym, from real data)          │
└──────────────────────────────────────────────────────────────┘
  3D canvas unmounts after this point (no GPU cost further down).
┌──────────────────────────────────────────────────────────────┐
│ SELECTED WORK                                                │
│  SIGNATURE 2: pinned depth gallery                           │
│  ┌──────────┐                                                │
│  │  ┌──────────────┐        BRAIN DOCS                       │
│  │  │ ┌──────────────────┐  RAG document assistant          │
│  │  │ │  screenshot      │  Flask · Pinecone · PostgreSQL   │
│  │  │ │  (in perspective)│  2024                             │
│  └──│ └──────────────────┘  [Read case study]               │
│     └──────────────┘        03 / 06 ─────●──────             │
│  Scroll moves the camera through a z-stack of 6 projects.    │
└──────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────┐
│ INDEX: all 17 projects as rows (title · stack · year · ↗)    │
│ Hover (pointer:fine) shows a floating screenshot. Filter by   │
│ Full stack / Mobile / AI (existing categorisation).          │
└──────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────┐
│ EXPERIENCE: git-log style timeline                           │
│ ●─ 2026.04–09  Strategyfox     Software Engineer             │
│ │              summary, expand ▸ highlights + stack          │
│ ●─ 2025.05–26.03 Simplzone     Software Engineering Intern   │
│ ●─ 2022–26     MSEC  B.Tech IT, CGPA 8.9  (education merged) │
│ The rail draws with scroll (scrub). No other motion.         │
└──────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────┐
│ CAPABILITIES (skills)                                        │
│ Languages | Frontend | Backend & data | AI & ML | Cloud      │
│ Typographic list, not icon tiles. Select a skill → the       │
│ projects that use it highlight in a side column (real link   │
│ between skills and work, using the existing filter logic).   │
└──────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────┐
│ RECOGNITION: Achievements (6) + Certifications (33)          │
│ Achievements as a ranked editorial list; certifications as   │
│ a compact grid that opens the existing lightbox.             │
│ Practice: GitHub repos + contribution chart, LeetCode card   │
└──────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────┐
│ CONTACT                                                      │
│ Let's build                                                  │
│ something.            mathanmsecit@gmail.com  (copy button)  │
│ (huge, wdth anim)     GitHub · LinkedIn · LeetCode · Resume  │
│                       Form (name/email/message) inline states │
└──────────────────────────────────────────────────────────────┘
```

### Project detail page (`/work/:slug`) wireframe

```
┌──────────────────────────────────────────────────────────────┐
│ ← Work                                          03 / 17      │
│                                                              │
│ BRAIN DOCS                        (full-bleed screenshot,    │
│ RAG document assistant            arrived via shared-element │
│                                   transition from homepage)  │
│ Role · Year · Stack · [Live ↗] [GitHub ↗]                    │
├──────────────────────────────────────────────────────────────┤
│ 01 Overview & problem       Newsreader body, 65ch            │
│ 02 Screens                  large images, alternating widths │
│ 03 Architecture             SVG diagram: client → API → data │
│                             built from real stack, drawn on   │
│                             scroll                           │
│ 04 Stack                    grouped by layer                 │
│ 05 Features & implementation                                 │
│ 06 Challenges & solutions   (only rendered if real content)  │
│ 07 Results                  (only rendered if real content)  │
├──────────────────────────────────────────────────────────────┤
│ ← Prev: ASTHRA2K25                  Next: INVOBLOCK →         │
│ (next project's image peeks in; scrolling past it navigates)  │
└──────────────────────────────────────────────────────────────┘
```

**Content rule:** one template, driven by data. Sections 06–07 (and any 01/03 detail beyond what exists) render **only when real content exists**. No template filler.

### Motion storyboard (three signature moments, everything else quiet)

| # | Moment | Trigger | Choreography | Tech |
|---|---|---|---|---|
| 0 | Intro | Load | ≤1.2s total, tied to real readiness (fonts + first paint), **never blocks**. "MK" set in Mona Sans wdth 75 widens to 125 and becomes the hero name (same element, FLIP). Shown once per session; skippable; content is in the DOM underneath | GSAP timeline |
| 1 | **Latent field** | Scroll, hero→about | Hero pinned ~120vh. Name condenses wdth 125→75 and docks as the nav wordmark. ~4k points go from diffuse noise to 4 clusters (focus areas); the camera dollies in. About quote words resolve violet→ivory in scrub | R3F + GSAP ScrollTrigger scrub, Lenis |
| 2 | **Depth gallery** | Scroll in Selected Work | Section pinned for 6 × 80vh. Screenshots sit on a z-axis in CSS 3D (no WebGL needed). Scroll moves the stack toward the viewer; the active project's title swaps with a mask reveal. Snap to each project | GSAP ScrollTrigger pin + snap, CSS `perspective` |
| 3 | **Into the case study** | Click a project | The screenshot expands from its gallery position to the detail hero (GSAP Flip), and the route changes underneath. Back button reverses it. Normal browser navigation and deep links still work (no Flip on direct load) | GSAP Flip + router |

Supporting motion, deliberately small: the timeline rail draws with scroll; nav underline; link hover underlines; form states. **No per-section fade-ups.**

**Reduced motion:** no pinning, no scrub, no Flip, no 3D (a static rendered still of the field instead), no Lenis; content is static and fully visible.
**Mobile/low-power:** the field drops to ~1.2k points at DPR 1, or a static image when `hardwareConcurrency ≤ 4` or WebGL is missing. The depth gallery becomes a horizontal snap-scroll carousel (native touch).

### Component architecture (proposed)

```
src/
  app/            App.jsx (routes + Lenis/ScrollTrigger provider), routes.js
  styles/         tokens.css (CSS vars = single palette source), index.css
  data/           portfolioData.js (kept), caseStudies.js (new, per-slug long-form),
                  projects.js (Firestore fetch + cache + merge + slug)
  motion/         gsap.js (register plugins once), useLenis.js,
                  useReducedMotion.js, useDeviceTier.js
  components/
    layout/       Nav, Footer, SkipLink, PageTransition
    home/         Intro, Hero, LatentField (lazy, R3F), About, WorkGallery,
                  WorkIndex, Experience, Capabilities, Recognition, Practice, Contact
    work/         CaseHero, CaseSection, ArchitectureDiagram, ScreenGallery,
                  ProjectPager
    ui/           Button, TextLink, Lightbox, Media (responsive <img>/AVIF)
  pages/          Home.jsx, CaseStudy.jsx, NotFound.jsx
```

- Routes: `/`, `/work/:slug`, plus a `/project/:id` → `/work/:slug` redirect so old links keep working.
- New deps: `@gsap/react`, `lenis`, `three`, `@react-three/fiber`. The R3F chunk is lazy-loaded only when the hero mounts on capable devices.
- Removed deps: Framer Motion (once migrated), SweetAlert2, and the ~20 unused packages.
- Images: convert screenshots and icons to AVIF/WebP at 1x/2x with `vite-imagetools` (or a one-off script), with explicit width/height.

---

## Self-critique of this plan (what I revised before sending)

- *First instinct:* Three.js "floating particles" in the hero. **Revised:** the particles must *do* something tied to his work (clustering = retrieval), and they leave after About, so it isn't decoration that follows you.
- *First instinct:* a horizontal-scroll project strip. That is now a cliché of creative portfolios. **Revised:** depth on the z-axis, with snap, plus a plain index list for all 17 projects so nothing is hidden behind motion.
- *First instinct:* keep Space Grotesk and refine. **Revised:** a variable-width face makes typography itself the motion, which is cheaper and more distinctive than adding animated elements.
- Removed: stats counters, icon tiles for skills, glows, mono eyebrows, and the code-card hero (the `engineer.config.ts` card is a common developer-portfolio trope).
