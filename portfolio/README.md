# Nandhini Lakshmi · UI/UX portfolio

A personal portfolio website built with [Astro](https://astro.build). It produces plain HTML pages and is hosted on Netlify.

- **Home:** hero, selected works (4 featured projects), all projects (8)
- **About:** `/about/`: background, how I work, experience, skills and tools, design approach
- **Mentorship:** `/mentorship/`
- **Contact:** `/contact/`
- **One page per project:** `/work/<project>/`, all generated from a single template
- **404 page**

---

## 1. One-time setup

1. Install **Node.js 22** (LTS) from https://nodejs.org.
2. Open a terminal in this folder (`portfolio`).
3. Install the project's packages:

   ```bash
   npm install
   ```

   This installs Astro and the three fonts (Newsreader, Public Sans, IBM Plex Mono). Nothing else is needed.

## 2. Preview while you work

```bash
npm run dev
```

Open the address it prints (usually http://localhost:4321). The page reloads automatically when you save a file.

## 3. Build the finished site

```bash
npm run build     # creates the finished site in the dist/ folder
npm run preview   # serves dist/ locally so you can check it
```

## 4. Where to change things

| You want to… | Edit |
|---|---|
| Change project text, role, featured status or link | `src/data/projects.js` |
| Change the hero, About, experience, skills, tools, design approach or mentoring text | `src/data/site.js` |
| Add your experience timeline | `about.timeline` in `src/data/site.js` (the section shows "coming soon" until filled) |
| Add software tools | `tools` in `src/data/site.js`, e.g. `['Figma']` |
| Add your resume | Put `resume.pdf` in `public/`, then set `resume: '/resume.pdf'` in `src/data/site.js` |
| Add your photo | Put `photo.jpg` in `public/images/`, then set `photo: '/images/photo.jpg'` in `src/data/site.js` |
| Change colours, spacing or fonts | `src/styles/global.css` (the design tokens at the top) |

### Moving a project from "Coming soon" to Figma

In `src/data/projects.js`, find the project and change:

```js
state: 'figma',
link: 'https://www.figma.com/…your link…',
cover: '/images/projects/blume/cover.jpg',
gallery: [
  { src: '/images/projects/blume/01.jpg', alt: 'Onboarding: choosing a wellness programme' },
],
```

Put the images in `public/images/projects/<project>/`. The homepage card, the All Projects list and the project page all update automatically.

The other states work the same way:

- **Hosted demo:** `state: 'demo'`, `link: '/demos/upzy/'`, with the HTML files in `public/demos/upzy/`.
- **Full case study:** `state: 'caseStudy'`.

### Rules for project content

- Only add confirmed information. Leave a field empty (`''` or `[]`) if it isn't confirmed; empty fields are not shown.
- The robotics client's name and its product names must not appear anywhere, including in screenshots.
- Keep the Prediction Market Platform disclaimer in `notes`.

## 5. Put it online (GitHub + Netlify)

1. Create a repository on GitHub (it can be private) and upload this folder.
   - Don't upload `node_modules/` or `dist/`. The `.gitignore` file already excludes them.
2. On https://app.netlify.com choose **Add new site → Import an existing project → GitHub** and pick the repository.
3. Netlify reads `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 22
4. Click **Deploy**. You get an address like `something.netlify.app`. Keep it private until the featured projects have real screenshots.
5. After that, every push to GitHub rebuilds the site automatically.
6. When the final address is known, put it in `site` in `astro.config.mjs` so link previews use full URLs.

### Preview mode (hidden from search engines)

While the site is a private preview, `hideFromSearch: true` in `src/data/site.js` and the file `public/robots.txt` ask Google not to index it. Anyone with the link can still open it. **When you launch publicly:** set `hideFromSearch: false` and delete `public/robots.txt`.

### Quick option without GitHub: Netlify Drop

If you can't run the site on your computer, a ready-built copy is in `FOLIO\portfolio-dist`. Log in to Netlify, open **Sites → Add new site → Deploy manually**, and drag that folder onto the page. It updates only when you drag a new copy.

## 6. Folder structure

```
portfolio/
├─ public/                  files served as-is (favicon, resume, images, demos)
├─ src/
│  ├─ data/
│  │  ├─ projects.js        all 8 projects (the single source of project info)
│  │  └─ site.js            name, contact, resume, and page text
│  ├─ components/           Header, Footer, Cover, FeaturedProject, ProjectRow
│  ├─ layouts/Base.astro    shared <head>, skip link, header, footer, small scripts
│  ├─ pages/
│  │  ├─ index.astro        homepage
│  │  ├─ about.astro        About page (experience, skills, approach)
│  │  ├─ mentorship.astro   Mentorship page
│  │  ├─ contact.astro      Contact page
│  │  ├─ 404.astro          page not found
│  │  └─ work/[slug].astro  template that generates every project page
│  └─ styles/global.css     design tokens and shared styles
├─ astro.config.mjs
├─ netlify.toml
└─ package.json
```

## 7. What's built in

- **Responsive:** mobile (under 640px), tablet (640–1023px), desktop (1024px and up).
- **Accessibility:** skip-to-content link, visible keyboard focus, semantic headings, AA colour contrast, and all motion turned off when reduced motion is requested.
- **SEO:** a unique title and description on every page, real HTML pages (no JavaScript needed to read them).
- **Performance:** fonts are self-hosted (no Google Fonts requests), and the only JavaScript is two small scripts (scroll reveal and copy email).

Design decisions, content rules and project history are in `../documentation/`.
