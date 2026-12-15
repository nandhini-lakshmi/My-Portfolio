# 04 · Design decisions

**Last updated:** 15 Dec 2026, 10:42 IST

Every decision below records its status, the reason, and the date. Labels: [CONFIRMED] (approved by Nandhini), [PENDING], [SUGGESTION].

## A. Confirmed strategy decisions (approved 15 Dec 2026)

| # | Decision | Reason |
|---|---|---|
| 1 | **Project-first homepage:** projects come straight after a short hero | Recruiters judge the work first. In the reference research, the top-scoring sites (Dharmesh, Lipika) put the work within one screen of the hero. |
| 2 | **About is a separate page** (`/about`) | Nandhini's homepage list left About out while the nav includes it. A separate page keeps the homepage focused on projects. |
| 3 | **Every project gets its own page** (`/work/<slug>`), not a pop-up panel | A page has its own link, can be shared, appears in search and link previews, works with the back button, and needs no pop-up code. Replaces the Phase 2 quick-view-panel idea. |
| 4 | **Homepage section order:** Header · Hero · Featured Projects · All Projects · Design Approach · Expertise · Mentoring & Knowledge Sharing · Contact · Footer | Nandhini's confirmed list. Both project sections come before the supporting sections. |
| 5 | **Featured = 4 large full-width rows** (big visual, then name, domain · type, one-line summary). **All Projects = an editorial index** (one row per project: number, name, domain, type, state; featured rows tagged "Featured"). | The two looks differ, so the featured projects appearing twice reads as an index, not duplication. There is one data entry per project. |
| 6 | **Four link states per project:** Coming soon · Figma · Hosted demo · Case study | Supports Figma links, hosted HTML, case study pages and Coming Soon, as required. |
| 7 | **Typographic covers** (project number, name and domain set in type on a soft tint) until real screenshots exist | Honest: they can't be mistaken for screenshots. No placeholder screens are drawn. |
| 8 | **Non-affiliation note** on the Prediction Market Platform card and page | Required by Nandhini; protects credibility. |
| 9 | **Visual direction table** (section C) | Matches "Modern Product Designer + Minimal Editorial". |
| 10 | **Astro + Netlify** (see `06_TECHNICAL_AND_DEPLOYMENT.md`) | Simplest option that gives central data, a single template and SEO-readable pages. |
| 11 | **Public launch only after the featured four have real visuals.** Until then, the site runs on a private Netlify preview. | A design portfolio without visible design fails its main purpose. |
| 12 | **Hero copy in a plain voice** (text in `05_CONTENT_AND_COPY.md`) | Nandhini asked for natural copy that doesn't read as AI-generated. |

## A2. Structure revision [CONFIRMED, 15 Dec 2026, 08:04 IST]

Nandhini's section list: Hero; About (separate page); Experience (under About); Selected Works (4); Mentorship (separate page); Skills & Tools (under About); Contact (separate page).

- The assistant noted that All Projects and Design Approach were missing from her list. It recommended All Projects on the homepage below Selected Works, and Design Approach on the About page. She agreed ("OK").
- The assistant also recommended keeping the email in the footer of every page, since Contact is now a separate page. Implemented.
- This supersedes decisions A2 (About only) and A4 (the earlier homepage section order with Design Approach, Expertise, Mentoring and Contact on the homepage). "Featured projects" is now titled "Selected works", and "Expertise" is now "Skills and tools".

## B. Other confirmed content and structure decisions

- **Featured four are fixed:** Blume, Gift a Bottle, Robotics Fleet Platform, Prediction Market Platform. Do not re-open the selection. (15 Dec)
- **Six domains only:** Healthcare, Publishing, Enterprise, Web3, Apparel, AgriTech. No Fintech, no SaaS. (15 Dec)
- **Figures:** use "20+ designers mentored" as one sentence. Do not use "10+ digital products" or "200+ creatives". (15 Dec)
- **Robotics project anonymised:** public title "Robotics Fleet Platform", client described as "an agricultural robotics company", no product names. (15 Dec)
- **"Polymarket Clone" retitled "Prediction Market Platform".** Nandhini asked the assistant to choose; reasons: it was the company's own branded product, and this keeps a trademark out of the title. (15 Dec)
- **Mentoring section** follows the structure of her current site: who she mentors, her approach, four areas. It is a dedicated homepage section, lighter in weight than the project rows. (15 Dec)
- **Design Approach and Expertise stay as two separate sections.** The assistant had raised merging them; Nandhini's final structure keeps both. (15 Dec)
- **Design Approach** shows six steps: Understand → Research → Define → Design → Validate / Refine → Handoff, with a caption saying not every project used every step.
- **Expertise:** plain grouped lists (UX / UI / Collaboration). No skill bars or ratings.
- **Contact:** email with a copy button, LinkedIn, resume. No contact form (no spam or backend); a Netlify form can be added later.
- **Voice rules** for all copy (see `05_CONTENT_AND_COPY.md`).

## C. Visual direction [CONFIRMED at direction level; exact values are Phase 4, PENDING]

| Area | Direction | Reason |
|---|---|---|
| Typography | Display serif for headlines; neutral sans for body and UI; optional mono for small metadata (domain, type, year). **Avoid Instrument Serif/Sans and Bricolage Grotesque.** | The serif gives the editorial feel; the sans keeps product clarity. The avoided fonts appear on 6 of the 11 references. |
| Colour | Warm off-white base, near-black text, one muted accent for links and focus; soft tints only on typographic covers | Colour should come from the project visuals, not the interface. |
| Theme | Light only for the first version | Editorial feel and a simpler build. Dark mode possible later. |
| Grid | 12 columns on desktop, 8 on tablet, 4 on mobile; content width about 1200px; generous vertical spacing | Structured grid and whitespace, per the brief. |
| Hero size | At most about 80% of the first screen, so the first featured project is always partly visible | The work starts early. |
| Motion | Card hover lift, link underline, one gentle fade-up per section (under 300ms), smooth anchor scrolling. All of it off when the visitor's device requests reduced motion. | Subtle micro-interactions; nothing delays content. |
| Personality | At most one small, deliberate human touch | References showed one detail beats a themed site. |

**Font pairing [CONFIRMED, 15 Dec 2026, 07:06 IST]: Option A.**

- Headlines: **Newsreader** (serif; weights 400 and 500, italic 400)
- Body and UI: **Public Sans** (weights 400, 500, 600)
- Small labels and metadata: **IBM Plex Mono** (400)
- Why: closest to "minimal editorial", quiet enough not to compete with project visuals, confident without overstating seniority. Assistant's recommendation, chosen by Nandhini.
- Rejected: B (Source Serif 4 + Source Sans 3, more technical feel) and C (Fraunces + Manrope, rounder, can read as playful next to enterprise and robotics work, and long titles wrap sooner).
- Samples: `FOLIO/design/phase4-fonts/`. Fonts are self-hosted at build time via the free Fontsource npm packages (`@fontsource/newsreader`, `@fontsource/public-sans`, `@fontsource/ibm-plex-mono`).

**Colour [CONFIRMED, 15 Dec 2026, 07:11 IST]: Option 1, warm neutral + ink blue.** Nandhini first said she couldn't see a difference between the options. A close-up comparison (`Colour_comparison.png`) showed that only the accent and cover tint change, and she then accepted the recommendation. Final tokens: background #F6F3EE · cover tint #E8E2D7 · ink #1F1E1C · body text #3B3935 · muted #625E57 · lines #DDD8CF · accent #2F4B6E · accent hover #223A57. All three options shown passed WCAG AA for text, muted text and accent on both the background and the cover tint:

| Option | Background | Text | Muted | Lines | Cover tint | Accent |
|---|---|---|---|---|---|---|
| 1 · Warm neutral + ink blue (recommended) | #F6F3EE | #1F1E1C | #625E57 | #DDD8CF | #E8E2D7 | #2F4B6E |
| 2 · Warm neutral + deep green | #F5F3EE | #1C1F1D | #5A615C | #D9DBD4 | #E1E7E0 | #2E5E4E |
| 3 · Light stone + rust | #F7F6F3 | #1E1D1B | #62605B | #DEDCD6 | #EFE5DC | #A2482A |

Samples: `FOLIO/design/phase4-colours/`.

**Design system v1 [PROPOSED 15 Dec 07:15, PENDING approval]:** full sheet at `FOLIO/design/phase4-system/Design_system_v1.png` (and `.html`).

- **Type scale (desktop / mobile, px):**
  - hero 68/1.05 · 40/1.1 (Newsreader 400)
  - section title 40 · 30 (Newsreader 400)
  - project title 36 · 28 (Newsreader 500)
  - index name 26 · 22 (Newsreader 400)
  - lead 20/1.6 · 18 (Public Sans 400)
  - body 17/1.7 · 16 (Public Sans 400)
  - UI 15 (Public Sans 500)
  - labels 12, mono, caps, +6% tracking (IBM Plex Mono)
  - body text never below 16px
- **Spacing (4px base):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Between homepage sections: 128 desktop, 96 tablet, 80 mobile.
- **Grid and breakpoints:**
  - mobile under 640px: 4 columns, 16 gutter, 20 margin
  - tablet 640–1023px: 8 columns, 20 gutter, 32 margin
  - desktop 1024px and up: 12 columns, 24 gutter, 40 margin, content max 1200
- **Shape:** 14px radius on covers and panels, round pills on buttons and tags, 8px on small elements, no shadows.
- **Components:**
  - sticky header (no hamburger; name moves above links if space runs short);
  - two button styles (filled ink, outline);
  - accent links;
  - tags (Featured in the accent; Coming soon and Figma ↗ neutral);
  - featured project row (cover left, text right; stacked on tablet and mobile);
  - index row (whole row is a link; stacks on mobile);
  - project page header with a metadata strip (role, domain, type, status) and a disclaimer box;
  - footer.
- **Motion:**
  - hover 200ms (link darkens, cover lifts 4px, index row tint);
  - one-time section reveal 280ms (fade plus 12px rise);
  - smooth anchor scroll;
  - all off when reduced motion is requested.
- **Accessibility:** skip link, one h1 per page, accent focus outline, touch targets at least 44px, alt text, AA contrast.

**Design system v1 feedback and v2 changes [15 Dec 2026, 07:17 IST]:** Nandhini asked whether v1 was too simple. The assistant explained why it looked plain (no real visuals yet, parts shown on their own, motion not visible) and proposed four additions. Her answers:

1. **Italic accent phrase in the hero: REJECTED.** She said it "looks generated".
2. **A colour for each project: CONFIRMED.** Clarified 07:21: the colour should come from each project's own brand or theme colour. The tints below are temporary, derived from each subject, until Nandhini supplies the brand colours (hex codes, or screenshots to sample from). Each brand colour will then be lightened into a soft tint that keeps AA contrast for label text. For confidential projects, check the tint doesn't identify the client.

   | Project | Tint | Theme |
   |---|---|---|
   | Blume | #F0E0D6 | blush, wellness |
   | Pencil Bitz | #ECE5D5 | paper, publishing |
   | Skylark | #DDE0EC | indigo, uniforms |
   | Prediction Market Platform | #DBE2EA | slate, markets |
   | Gift a Bottle | #E8D8DF | wine, gifting |
   | Robotics Fleet Platform | #DFE4D2 | sage, agriculture |
   | UPZY Portal | #D8E6E2 | teal, HR tech |
   | Veritaz | #E5E1D9 | parchment, publishing |

   The same tint shows as a small square beside each row in the All Projects list.
3. **Bigger featured projects: CONFIRMED.**
   - The cover is full content width at a 2:1 ratio (4:3 on mobile), with a large title.
   - Underneath, the info sits in two columns: labels and title on the left, summary and "View project" on the right.
   - "View project" appears once per project, below the cover.
4. **Personal touch: a small photo space in the hero: CONFIRMED.** A 72px rounded square (56px on mobile) next to a "UI/UX Designer" label, above the headline. It's a dashed placeholder until she provides a photo.

Preview: `FOLIO/design/phase4-homepage/Homepage_preview_v2_desktop.png` and `_mobile.png` (plus `.html`). Featured order in the preview: Blume, Gift a Bottle, Robotics Fleet Platform, Prediction Market Platform.

**Phase 4 will define [PENDING]:**

- type scale;
- spacing scale;
- radius;
- components (buttons, project row, index row, tags, nav, footer, project page layout);
- focus states;
- breakpoints;
- motion timings.

## C2. Colour and motion update [CONFIRMED direction, 15 Dec 2026, 10:26 IST]

Nandhini's feedback: the site felt "dull and colourless"; she wants it colourful with minimal animation, and pointed to Lipika Shantharam's portfolio (lipikashantharam.com).

What we took from that reference: Lipika's colour comes mainly from bright project covers in each product's colours, plus a scrolling strip of short facts with small coloured shapes under the hero. We did **not** copy her dark background (it relies on bright project images, which we don't have yet).

Built:
- **Bold cover colours** (placeholder set chosen by the assistant at her request: "set now will modify later"). Replaces the pale tints. Each project also has `ink` ('dark' or 'light') for readable text. All pairs pass 4.5:1 contrast.
  - Blume #F28C6B coral (dark text); Pencil Bitz #F5C542 yellow (dark); Skylark #7C96F4 periwinkle (dark); Prediction Market #3B2A7A deep purple (white); Gift a Bottle #E86A97 pink (dark); Robotics #1F6B4F deep green (white); UPZY #3CC1AE teal (dark); Veritaz #C7A6F2 lilac (dark).
  - [PENDING] Swap for real brand colours later (in `src/data/projects.js`).
- Two soft shapes on each cover that drift a little on hover; covers lift with a shadow on hover; real images zoom 3% on hover.
- Small colour dot beside each featured project's labels.
- Project page header is now a coloured panel in the project's colour.
- **Moving strip** under the hero (dark band, mono caps, yellow star / coral dot / blue diamond / teal dot). Scrolls slowly (38s loop), pauses on hover, and stops completely when the visitor has reduced motion turned on.
- Existing fade-up on scroll kept.
- **Cursor effects** (added 10:40, her request, after Lipika's site): (1) a trail of small coloured squares (16px grid, project colours) that follows the mouse in the hero and fades out in 0.7s; (2) a round dark "view" arrow that follows the cursor over the featured project covers. Both work only with a mouse or trackpad (not on phones) and are switched off when reduced motion is on. Code is in `src/layouts/Base.astro` and `src/styles/global.css`.

## D. Rejected or replaced ideas (kept for the record)

| Idea | Status | Why |
|---|---|---|
| Pale per-project tints (#F0E0D6 etc.) | Replaced 15 Dec, 10:26 | Felt dull and colourless; replaced by bold colours (C2). |
| Dark page background like Lipika's | Not adopted | Needs bright project images to work; revisit once screenshots exist. |
| Pop-up quick-view panel for Figma-only projects (Phase 2) | Replaced | Each project has its own page instead (decision A3). |
| Merging Design Approach and Expertise into one section | Not adopted | Nandhini kept both. |
| Choosing the featured four after a file review | Not used | Nandhini fixed the selection herself. |
| Reviewing projects through Figma (invite or link sharing) | Dropped | The Figma connector couldn't open the file; Nandhini chose not to give access. Do not ask again. |
| Hero headline A: "I design clear, usable products, from first research to developer handoff." | Rejected | Read like a tagline. |
| Hero headline B: "New products and thoughtful redesigns across healthcare, Web3, enterprise and beyond." | Rejected | Same reason; also listed too many domains. |
| First plain draft that listed all six domains in the hero | Revised | Nandhini: no need to list every domain. Now "healthcare, Web3, agritech and more". |
| Generic mentoring cards (workshops, reviews, etc.) | Replaced | Her real mentoring structure from the current site is used instead. |
| Fintech / SaaS as domains | Dropped | Not backed by the projects shown; keeps the site, resume and LinkedIn consistent. |
| "10+ digital products" and "200+ creatives" | Dropped | Invites comparison with the 8 projects shown / describes work outside this portfolio. |
| "Polymarket Clone" as the public title | Replaced | Undersold her work and put a trademark in the title. |
| Naming Neural Pilot and its robots publicly | Declined by Nandhini | Kept private. |
| React + Vite | Not chosen | Needs a router and prerendering for SEO; more dependencies than an 11-page site needs. |
| Plain HTML/CSS/JS | Not chosen | Forces either 8 hand-copied pages or JavaScript-filled pages that previews may not read. |
| Framer, Vercel | Excluded by Nandhini | Her instruction. |
| Stats bands, skill bars, preloaders, 3D, custom cursors, chatbots, music, autoplay carousels | Rejected | Her avoid list plus reference findings. |
| Placeholder or mock screenshots | Rejected | Can't be presented as real work. |
| Contact form at launch | Deferred | Adds spam and backend handling; email plus LinkedIn is enough. |
