# 06 · Technical and deployment

**Last updated:** 15 Dec 2026 (IST)
**Status:** Phase 5 build v1 done on 15 Dec 2026. Source is in `FOLIO\portfolio\`. It builds 11 pages with no errors and was checked at 1280px and 390px (no horizontal scroll, no console errors). Not yet on GitHub or Netlify.

## Requirements [CONFIRMED]

- Responsive: desktop, tablet, mobile.
- Reusable components or templates.
- Clean, maintainable code.
- SEO fundamentals; accessibility; good loading performance.
- Centralised project data and URLs, editable without restructuring the site.
- Avoid unnecessary libraries and dependencies.
- Deploy on **Netlify**; source code on **GitHub**.
- **Not Framer, not Vercel.**
- README covering install, local preview, build and deployment.
- Nandhini has basic web knowledge: explain decisions, don't just generate code.

## Stack decision: Astro [CONFIRMED, 15 Dec 2026]

Astro is a free, open-source static site builder. Pages are written in `.astro` files: HTML and CSS with a small data block at the top. At build time Astro outputs plain HTML files.

| | Plain HTML | React + Vite | Astro |
|---|---|---|---|
| Feels like | HTML | JavaScript components | HTML |
| One template for 8 project pages | No | Yes | Yes |
| Pages readable by Google and LinkedIn previews | Yes | Needs a router and prerender plugin | Yes |
| JavaScript sent to visitors | Little | A lot | Almost none |
| Extra packages | None | React, router, prerender plugin | Astro only |

**Why:** it's the simplest option that meets all three hard needs at once:

- one central data file;
- one template generating every project page;
- real HTML pages for SEO and link previews.

**Trade-off accepted:** one new tool to learn, the smallest step up from HTML and CSS.

## Architecture as built (v1, 15 Dec 2026)

Versions: Astro 7.5.1, Node 22, @fontsource/newsreader, @fontsource/public-sans, @fontsource/ibm-plex-mono. No other dependencies. Actual components: Header, Footer, Cover, FeaturedProject, ProjectRow. Content lives in `src/data/site.js` (site-wide text, contact, `resume` and `photo` set to null until supplied) and `src/data/projects.js`. Full instructions are in `portfolio/README.md`.

The tree below is the original plan; the README has the final tree.

```
portfolio/
├─ public/
│  ├─ resume.pdf              ← Nandhini supplies
│  ├─ images/projects/<slug>/ ← cover + screenshots
│  └─ demos/                  ← later: upzy/, veritaz/ (only with client permission)
├─ src/
│  ├─ data/
│  │  └─ projects.js          ← ALL project info and URLs (single source)
│  ├─ components/
│  │  ├─ Header.astro
│  │  ├─ Footer.astro
│  │  ├─ Section.astro
│  │  ├─ ProjectRow.astro     ← featured rows
│  │  ├─ ProjectIndexRow.astro← All Projects index
│  │  ├─ TypeCover.astro      ← typographic cover
│  │  └─ ...
│  ├─ layouts/
│  │  └─ Base.astro           ← <head>, SEO meta, skip link
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ about.astro
│  │  ├─ 404.astro
│  │  └─ work/[slug].astro    ← generates all 8 project pages
│  └─ styles/
│     ├─ tokens.css           ← design tokens from Phase 4
│     └─ global.css
├─ netlify.toml
├─ package.json
└─ README.md
```

- **Styling:** plain CSS with custom properties (variables). No CSS framework.
- **JavaScript in the browser:** only small scripts for copy-email and reduced-motion handling.

## Project data fields [CONFIRMED structure]

One entry per project in `src/data/projects.js`:

| Field | Meaning |
|---|---|
| `slug` | URL part, for example `blume` |
| `name` | Public title |
| `domain` | For example "Healthcare" |
| `type` | New build / Website redesign / Feature enhancement / … |
| `featured` | true or false (moves the project between Featured and the index only) |
| `order` | Position in lists |
| `summary` | One line for cards |
| `overview` | A paragraph for the project page |
| `role` | Left empty until confirmed, and then not shown |
| `contributions` | Confirmed list only |
| `state` | `comingSoon` / `figma` / `demo` / `caseStudy` |
| `link` | Figma URL or demo path |
| `cover`, `gallery` | Image paths |
| `note` | Optional, for disclaimers |
| `seoTitle`, `seoDescription` | For search and link previews |

Example entry:

```js
{
  slug: "blume",
  name: "Blume",
  domain: "Healthcare",
  type: "New build",
  featured: true,
  role: "UX/UI Designer",
  state: "comingSoon",   // later: "figma"
  link: "",              // later: Figma URL
}
```

**Link states:**

| State | Card shows | Project page shows | Button |
|---|---|---|---|
| comingSoon | Typographic cover, "Details coming soon" | Name, domain, type, overview, confirmed role, "Visuals coming soon" | None |
| figma | Cover image | The above plus screenshots | "Open in Figma ↗" |
| demo | Cover image | The above plus screenshots | "View demo ↗" (never "live website") |
| caseStudy | Cover image | The full case study | "Read case study" |

## Development workflow (for the README)

1. Install **Node.js** (LTS) once.
2. `npm install`: installs Astro.
3. `npm run dev`: local preview at the address shown, usually http://localhost:4321.
4. `npm run build`: builds the finished site into `dist/`.
5. `npm run preview`: checks the built site locally.

## GitHub [PENDING]

The repository hasn't been created yet. Repository name, account and visibility (public or private) are to be decided.

## Netlify [CONFIRMED settings, not yet set up]

- Connect the GitHub repository in Netlify. Every push to the main branch builds automatically.
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** set in `netlify.toml` or the Netlify UI (to be fixed at setup).
- Custom 404: Astro's `404.astro` is picked up automatically.
- Until the featured visuals are ready, share only the Netlify preview URL. No custom domain yet [PENDING: custom domain?].

## Private preview via Netlify Drop [CONFIRMED approach, 15 Dec 2026, 10:03 IST]

Nandhini chose Option A (no local running). Because her laptop can't run Astro, the assistant builds the site and saves the ready-made output in `FOLIO\portfolio-dist\` (58 files).

- **First deploy:** she logs in to Netlify and drags the `portfolio-dist` folder onto https://app.netlify.com/drop (or Projects → Add new project → Deploy manually).
- **Updates:** a fresh `portfolio-dist` is dragged onto the project's Deploys page.
- **No GitHub needed for now.** GitHub with automatic deploys can come later.
- **Preview mode:** `hideFromSearch: true` in `src/data/site.js` adds `noindex, nofollow`, and `public/robots.txt` disallows crawling. Anyone with the link can still open the site. **At public launch:** set `hideFromSearch: false`, delete `robots.txt` and rebuild.

**Live preview (15 Dec 2026, 10:15 IST):** https://nandhini-lakshmi.netlify.app/ (deployed by Netlify Drop). Netlify made the project **private by default**: visitors who aren't signed in see "This site is private". On the Free plan, only the team owner (Nandhini) can view a private project. To let others, or the assistant, see it: Project configuration → General → Visitor access → Project visibility → Public (or the **Make public** button). Preview mode (noindex and robots.txt) still keeps a public site out of Google. Note: Netlify serves its own robots.txt ("Allow: /") while the project is private; ours applies once it's public. **Decision (10:17): stays private until launch.**

**Updating the live site:** Netlify Drop doesn't watch the FOLIO folder. After each change, drag the new `portfolio-dist` folder onto the project's **Deploys** page. To make updates automatic later, connect the project to a GitHub repository; Netlify then rebuilds whenever the code changes.

## Hosted demos (later) [PENDING client permission]

UPZY and Veritaz HTML folders (including their CSS, JS and images) would go in `public/demos/upzy/` and `public/demos/veritaz/`. They're then served as-is at `/demos/...` and labelled as demos. The HTML files aren't in the FOLIO folder yet.

## Quality checklist for Phase 5 [SUGGESTION]

- Semantic HTML, one `h1` per page, a skip link, visible focus states, AA contrast.
- All animation respects `prefers-reduced-motion`.
- Unique title, description and share image on every page; no template text.
- Optimised images (Astro image handling), lazy loading below the fold.
- Lighthouse check on mobile before launch.

## Known technical issues and solutions

| Issue | Solution / status |
|---|---|
| The Figma connector here uses the account `pecilbitztech@gmail.com`, which can't open Nandhini's Figma file, even with "anyone with the link can view". | Dropped. Nandhini decided not to give access. Visuals will be exported as PNG by her. |
| Exporting the online research doc to Markdown dropped its two diagrams. | Text versions are included in `03_REFERENCE_ANALYSIS.md` and `04_DESIGN_DECISIONS.md`. |
| On Nandhini's Windows laptop, `npm run dev` fails (15 Dec 2026, 09:59 IST). The real cause is "An Application Control policy has blocked this file" on `node_modules\@bruits\satteri-win32-x64-msvc\satteri_napi.win32-x64-msvc.node`. Windows Smart App Control (or a company WDAC policy) is blocking Astro 7's native module. The "npm optional dependencies bug" text in the error is misleading; reinstalling won't fix it. `npm install` itself completed. | Not a code problem: the same project builds without errors in a clean Linux environment. **Recommended (Option A):** skip local running and preview through GitHub + Netlify, which builds on Netlify's servers. Option B: turn off Smart App Control (personal PC only; Windows can't turn it back on without a reset). If the laptop is employer-managed, only IT can change it. Decision pending. |
| Astro 7 requires Node.js 22.23.4 or newer. | Use the current Node LTS; Netlify is set to Node 22 in `netlify.toml`. |
| The local FOLIO folder can be written to, but the assistant can't delete files there. | Old copies are marked as superseded (see the README in this folder). |
