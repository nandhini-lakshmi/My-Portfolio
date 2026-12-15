# 01 · Project master document

**Project:** Personal UI/UX designer portfolio website for Nandhini Lakshmi M
**Last updated:** 15 Dec 2026, 08:10 IST
**Status:** Phase 4 approved. Phase 5 (build) in progress: Astro site in `FOLIO\portfolio\` with the revised page structure.

Labels used throughout this folder:

- **[CONFIRMED]:** stated or approved by Nandhini.
- **[PENDING]:** still needs her input.
- **[SUGGESTION]:** proposed by the assistant, not yet approved.
- **[SOURCE: old site]:** taken from her current Framer portfolio.

---

## 1. Objective [CONFIRMED]

Build a professional, project-first portfolio website that presents Nandhini as a well-rounded UI/UX designer with about 2 years of practical experience. It should:

- create a strong first impression;
- let a visitor understand her experience, explore projects, judge her design approach and get her resume without effort;
- show UX thinking, UI craft and project ownership in balance;
- show genuine skills and experience, not just look attractive.

Final goal, in her words: "a professional, project-first UI/UX portfolio that showcases four strong featured projects, all eight client projects, my design thinking, my professional background and my mentoring experience."

## 2. Who she is [CONFIRMED]

- **Name:** Nandhini Lakshmi M (header may use "Nandhini Lakshmi"; exact form [PENDING]).
- **Role:** UI/UX Designer (role title on Blume, Gift a Bottle and the robotics platform).
- **Experience:** about 2 years of practical UI/UX experience, on web and mobile.
- **Domains for the site (final, six):** Healthcare, Publishing, Enterprise, Web3, Apparel, AgriTech.
  - Fintech and SaaS were listed on the old site and were deliberately dropped. The resume and LinkedIn should be updated to match.
- **Experience areas (from the original brief):** requirements understanding, UX research, user flows, information architecture, wireframing, UI design, prototyping, design systems, responsive layouts, developer handoff; new builds and redesigns.
- **Background [SOURCE: old site]:** came into design without a traditional design background. Learned mostly through real projects, client conversations, design reviews and collaboration.
- **Mentoring [SOURCE: old site]:** mentors college students and career switchers in UI/UX; "20+ designers mentored" is approved for use as one sentence.
- **Recognition [SOURCE: old site]:** Best Performer, Q1 2026. Whether to show it on the new site is [PENDING].
- **Personal line [SOURCE: old site]:** "Curious by nature. Designer by choice. Mentor by passion."
- **Contact [SOURCE: old site]:**
  - Email: nandhinilakshmi6258@gmail.com
  - LinkedIn: https://www.linkedin.com/in/nandhini-lakshmi/
  - Behance: https://www.behance.net/nandhinilakshmi
- **Current portfolio:** https://nandhinilakshmi.framer.website/ (built on a Framer template; being replaced).
- **Current employer or availability:** [PENDING] (needed for an optional "Currently" line). The prediction market project was at a *previous* company.

## 3. Target audience [CONFIRMED]

1. HR recruiters and talent acquisition teams: need to see role, experience, domains, the work and the resume quickly.
2. UI/UX design team leads: need problem framing, decisions, iterations and a clear split between her role and the team's.
3. Design managers and hiring managers: need ownership, collaboration and communication.

## 4. Positioning [CONFIRMED]

A UI/UX designer with about 2 years of practical experience who has worked on new products, feature enhancements to existing products, and website redesigns across several domains. She typically works from research and user journeys through to design systems and developer handoff, and also mentors people who are new to design.

Rules: never exaggerate; never invent responsibilities, metrics, outcomes or testimonials; never use "senior" framing.

## 5. Visual direction [CONFIRMED]

**Modern Product Designer + Minimal Editorial:** clean and contemporary, professional but not boring, strong typography and hierarchy, a structured grid with generous whitespace, large project visuals, restrained accent colour, subtle transitions and micro-interactions, consistent responsive layouts.

**Avoid:** generic templates, excessive animation, 3D decoration, long introductions, fake metrics, skill bars, effects that distract from the work.

Details are in `04_DESIGN_DECISIONS.md`.

## 6. Website structure [CONFIRMED, revised 15 Dec 2026, 08:04 IST]

Nandhini restructured the sections on 15 Dec at 08:00 and approved the result at 08:04. This replaces the earlier single-page homepage with Design Approach, Expertise, Mentoring and Contact sections.

| Page | URL | Contains |
|---|---|---|
| Home | `/` | Hero (introduction, designation, CTA) · Selected works (4 featured projects) · All projects (all 8, as an index) |
| About | `/about` | Background and design philosophy · Experience timeline · Skills and tools · Design approach |
| Mentorship | `/mentorship` | Who she mentors, how, what she mentors (four areas), 20+ designers mentored, contact CTA |
| Contact | `/contact` | Email with copy button, LinkedIn, resume |
| Project pages (8) | `/work/<slug>` | One template; content adapts to each project's state |
| Resume | `/resume.pdf` | Opens in a new tab (shows "soon" until supplied) |
| 404 | any unknown URL | Message plus links back |

- **Navigation:** Work · About · Mentorship · Contact · Resume.
- **Footer on every page:** name, email address (as text), LinkedIn, back to top. The email stays one glance away on every page, even though Contact has its own page.

## 7. Projects at a glance [CONFIRMED]

**Featured (selection fixed by Nandhini; do not change):**

1. Blume
2. Gift a Bottle
3. Robotics Fleet Platform (internally "Neural Pilot" / "Fleet Management")
4. Prediction Market Platform (internally "Polymarket Clone")

**All 8:** Blume · Pencil Bitz · Skylark · Prediction Market Platform · Gift a Bottle · Robotics Fleet Platform · UPZY Portal · Veritaz.

Full records are in `02_PROJECTS_AND_CASE_STUDIES.md`.

## 8. Requirements and constraints [CONFIRMED]

**Content**

- Do not invent features, requirements, user problems, research findings, responsibilities, metrics or outcomes.
- Treat her descriptions as initial summaries, not complete case studies.
- Ask one specific question at a time when information is missing.
- Keep unconfirmed content clearly marked; nothing unconfirmed goes on the live site.
- Do not present placeholder visuals as real screenshots.
- Write in a plain, natural voice, not one that reads as AI-generated (see `05_CONTENT_AND_COPY.md`).

**Files and access**

- **Do not ask for Figma links or view access, and do not try to analyse Figma URLs.** Nandhini decided this on 15 Dec 2026.
- Screenshots, Figma links and hosted previews will be added later.
- UPZY and Veritaz exist only as local HTML files. Never describe them as live websites.

**Projects**

- Every project must support: name, domain, type, short description, role (where confirmed), visuals or a placeholder, and an entry point (Figma link, hosted demo, case study page, or a Coming Soon state).
- All project data and URLs live in one central file.
- Keep the confidentiality choices:
  - The robotics client and its product names are never shown publicly.
  - The Prediction Market Platform carries a non-affiliation note.

**Technical**

- Responsive on desktop, tablet and mobile.
- Accessible, fast, good SEO fundamentals.
- Clean, maintainable code with reusable components.
- Clear README.
- Deploy on Netlify; GitHub for source code.
- **Not** Framer, **not** Vercel.

**Working style**

- Collaborative: explain the reasoning behind decisions and challenge weak ideas.
- No coding until research and direction are approved.
- Keep the local documentation as the single source of truth (see `08_PORTABLE_HANDOFF.md`).

## 9. Phases

| Phase | Description | Status |
|---|---|---|
| 1 | Reference analysis (11 portfolios) | Done |
| 2 | Consolidated research | Done |
| 3 | Portfolio strategy (IA, homepage, content, visual direction, stack) | Done, approved 15 Dec 2026 |
| 4 | Design system (type, colour, spacing, grid, components, motion) | Next, not started |
| 5 | Website design and development in Astro, Netlify deployment | Not started |

Running alongside: collect details for the four non-featured projects, and visuals for all projects.


## Update 15 Dec 2026, 11:47 IST

- Career (confirmed): Sparkout Tech Solutions and BlockchainX (same venture) until Jul 2026; since Sep 2026, UI/UX Designer and Trainer at Vision Bitz. Full timeline in 05_CONTENT_AND_COPY.md.
