# 08 · Portable handoff

**For any AI assistant or new Claude account continuing this project.**
**Last updated:** 15 Dec 2026, 10:02 IST. **Current phase:** Phase 5 (build) in progress. Site structure revised at her request (08:04): Home = hero + Selected works (4) + All projects (8); About = background, experience, skills and tools, design approach; separate Mentorship and Contact pages; email in every footer. Design system approved (Newsreader + Public Sans + IBM Plex Mono; ink-blue accent; per-project tints, temporary until brand colours arrive). Source is in `FOLIO\portfolio\` (see its README). Next: her copy review; experience timeline; then GitHub and Netlify private preview; then screenshots, resume and photo.

---

## Read this first

You are continuing an existing project, not starting a new one. Treat this documentation folder as the single source of truth. Don't re-ask anything answered here, don't restart the research, and don't re-open decisions marked confirmed unless Nandhini asks.

Read the files in this order:

1. `08_PORTABLE_HANDOFF.md`: this summary.
2. `01_PROJECT_MASTER_DOCUMENT.md`: objective, background, structure, constraints.
3. `02_PROJECTS_AND_CASE_STUDIES.md`: all 8 projects, with what's confirmed and what's pending.
4. `04_DESIGN_DECISIONS.md`: confirmed and rejected decisions, with reasons.
5. `05_CONTENT_AND_COPY.md`: approved hero, voice rules, draft content.
6. `06_TECHNICAL_AND_DEPLOYMENT.md`: Astro + Netlify plan, data model.
7. `07_PROGRESS_TRACKER.md`: history and pending tasks.
8. `03_REFERENCE_ANALYSIS.md`: full research (read when design questions come up).
9. `sources/existing-portfolio-content.md`: her current site's text, word for word.

## Who she is

**Nandhini Lakshmi M**, a UI/UX designer with about 2 years of practical experience on web and mobile products.

- **Domains used on the site:** Healthcare, Publishing, Enterprise, Web3, Apparel, AgriTech.
- **Work types:** new builds, feature enhancements to existing products, website redesigns.
- **Mentoring:** college students and career switchers (20+ designers mentored).
- **Background:** came into design without a traditional design background.
- **Contact:** nandhinilakshmi6258@gmail.com · linkedin.com/in/nandhini-lakshmi
- **Current site (being replaced):** https://nandhinilakshmi.framer.website/

## What she's building and why

A project-first personal portfolio website, replacing her Framer template site. It's aimed at HR recruiters, UI/UX team leads and design managers. It must show UX thinking, UI craft and project ownership honestly, without exaggeration.

- **Visual direction:** "Modern Product Designer + Minimal Editorial".
- **Stack:** Astro, on Netlify, with code on GitHub.

## Completed

- **Phase 1:** analysis of 11 reference portfolios.
- **Phase 2:** consolidated research (scorecard, patterns, ideas to adopt or skip, opportunities).
- **Phase 3:** strategy, approved:
  - site map;
  - homepage order;
  - one page per project;
  - four link states;
  - typographic covers;
  - visual direction;
  - Astro;
  - launch rule.
- **Featured four confirmed with roles and contributions:** Blume, Gift a Bottle, Robotics Fleet Platform, Prediction Market Platform.
- **Hero copy approved; voice rules agreed.**
- **Mentoring and About source content extracted from her old site.**

## Most important facts and rules

1. **Never invent** features, problems, research, responsibilities, metrics, outcomes or testimonials. Mark anything unknown as pending and ask.
2. **Ask one specific question at a time.** Explain the reasoning behind your recommendations; challenge weak ideas politely.
3. **Do not ask for Figma access or links, and don't analyse Figma URLs.** She'll export screenshots herself.
4. **No placeholder screenshots.** Use typographic covers until real images exist.
5. **Featured four are fixed.** Don't re-open the selection.
6. **Confidentiality:**
   - Robotics project: never name the client (Neural Pilot) or its robots publicly. Say "an agricultural robotics company".
   - Prediction Market Platform: always carry the non-affiliation note. It was an internal product at her previous company, not a client project.
7. **Gift a Bottle:** she worked on Phase 3 only. Say so.
8. **Blume:** the wireframes were client-provided. Don't claim wireframing.
9. **Six domains only.** No Fintech, no SaaS. Use only the figure "20+ designers mentored".
10. **Voice:** natural and plain. No AI-sounding phrases (see the list in `05_CONTENT_AND_COPY.md`).
11. **UPZY and Veritaz** are local HTML files, never "live websites".
12. **Not Framer, not Vercel.**
13. **Keep this documentation updated** after every decision. Don't overwrite confirmed info without checking with her. Keep confirmed, pending and suggested clearly separated.

## Status right now

- Strategy is final. No code written.
- All 8 projects are in "Coming soon" state (no visuals or public links yet).
- 4 non-featured projects still need details.

## Latest change (15 Dec 2026, 10:35 IST)

She found the site dull. Added bold placeholder cover colours, hover motion, a moving facts strip under the hero and coloured project-page headers (see 04, section C2), plus two cursor effects (square trail in the hero, "view" arrow over covers). Real brand colours come later. "Open to opportunities" in the strip needs her confirmation. The new `portfolio-dist` must be dragged onto the Netlify project's Deploys page.

**11:15:** Tools and experience are now on the About page (see 05). Sparkout and BlockchainX are the same venture (confirmed 11:14). She left both in Jul 2026; Prediction Market was at Sparkout (11:25). Codespot mentoring ended (end date Jul 2026 assumed). Current role (11:47): UI/UX Designer and Trainer at Vision Bitz since Sep 2026. Open: whether the Mentorship page's present tense fits (she trains at Vision Bitz); "Volunteer mentor" wording; "Open to opportunities" in the strip.

## Where we stopped (15 Dec 2026, 10:00 IST)

**Latest:** step 1 is blocked. On her Windows laptop `npm install` worked, but `npm run dev` fails. Windows Application Control blocks Astro's native file `satteri_napi.win32-x64-msvc.node` ("An Application Control policy has blocked this file"). This isn't a code bug. Recommended: go straight to step 2 (GitHub + Netlify private preview; Netlify builds on its own servers). The alternative, turning off Smart App Control, only works on a personal PC and can't be undone without a reset. **Update 10:03: she chose Option A.** The assistant builds the site and saves `FOLIO\portfolio-dist\`. She drags it onto Netlify Drop (no GitHub yet). For every later change: edit the source, rebuild, save a new `portfolio-dist`, and she drags it onto the project's Deploys page. **Deployed 10:15:** https://nandhini-lakshmi.netlify.app/. The project is currently private (Netlify's default), so only she can see it while signed in. Decision (10:17): keep it private for now; she checks it herself while signed in. Make it public (Project configuration → General → Visitor access → Project visibility) only at launch. Preview mode (noindex) is on. Guide her click by click: she is not a developer.

Original plan:

The next steps were laid out in this order:

1. Run the site locally: Node.js 22, then `npm install` and `npm run dev` in `FOLIO\portfolio`, then open http://localhost:4321. Nandhini will report whether it works.
2. Private preview: GitHub repository plus Netlify (guide her step by step; she creates the accounts herself).
3. Content and assets as they arrive:
   - featured screenshots;
   - experience timeline;
   - resume PDF;
   - photo;
   - brand colours;
   - details for the other 4 projects;
   - client permissions.
4. Public launch once the featured four have real screenshots.

Still unanswered: the experience timeline (company, role, dates per job).

## What the next assistant should do

1. Briefly confirm to Nandhini that you've read the documentation, and state the current phase in one or two lines.
2. **Phase 4 is done.** Phase 5 site v1 is built: get her feedback on it and on the draft copy (see `05_CONTENT_AND_COPY.md`, "Site copy as built").
   - Then: colour tokens, type scale, spacing scale, grid and breakpoints, components (header, hero, featured project row, index row, typographic cover, tags, buttons, project page, footer), focus states, motion rules.
   - Present decisions for approval and record them in `04_DESIGN_DECISIONS.md`.
3. Alongside, collect details for Pencil Bitz, Skylark, UPZY Portal and Veritaz, one question at a time, using the same questions as for the featured projects (role, what she did, team, status, OK to name the client).
4. **Phase 5, continuing** (v1 built in `FOLIO\portfolio\`):
   - build the Astro site (structure in `06_TECHNICAL_AND_DEPLOYMENT.md`) into her local FOLIO folder;
   - write the README;
   - set up GitHub and Netlify;
   - share a private preview.
5. **Launch publicly** only once the featured four have real screenshots.
6. After every step, update `07_PROGRESS_TRACKER.md` and this file.

## Local folder (on Nandhini's computer)

`C:\Users\hp\Downloads\FOLIO\documentation\` holds this folder. The ZIP backup sits in `C:\Users\hp\Downloads\FOLIO\`. The older `FOLIO\docs\` files are superseded by this folder.
