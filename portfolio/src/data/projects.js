// ─────────────────────────────────────────────────────────────
// ALL PROJECT INFORMATION LIVES HERE.
// Every card, list row and project page is built from this file.
//
// To change how a project is shown, edit its entry:
//   state: 'comingSoon' → no visuals or link yet (typographic cover)
//          'figma'      → set `link` to the Figma URL and add images
//          'demo'       → set `link` to e.g. '/demos/upzy/' (files in /public/demos/upzy/)
//          'caseStudy'  → full case study on the project page
//   featured: true/false → shows the project in Featured Projects
//   tint: bold cover colour (placeholder set chosen 15 Dec 2026; swap for real brand colours later)
//   ink: 'dark' or 'light' text on that colour (pick whichever reads clearly)
//   cover: image path, e.g. '/images/projects/blume/cover.jpg'
//   gallery: list of { src: '/images/projects/blume/01.jpg', alt: 'What the screen shows' }
//   (put the image files in /public/images/projects/<slug>/)
//
// Only confirmed information goes here. Leave a field empty ('' or [])
// when it isn't confirmed; empty fields are simply not shown.
// ─────────────────────────────────────────────────────────────

export const projects = [
  {
    slug: 'blume',
    number: '01',
    name: 'Blume',
    domain: 'Healthcare',
    type: 'New build',
    featured: true,
    featuredOrder: 1,
    tint: '#F28C6B',
    ink: 'dark',
    state: 'comingSoon',
    link: '',
    cover: '',
    gallery: [],
    role: 'UX/UI Designer',
    duration: '4 months',
    team: 'Product manager, developers and the client',
    status: 'Passed UX review and moved into development',
    summary:
      'A personalised digital healthcare platform for weight management, hair care, skin health and longevity. The designs passed UX review and moved into development.',
    overview: [
      'Blume is a personalised healthcare platform that makes it easier to access wellness programmes, consultations, subscriptions and product deliveries. The aim was an experience that guides people through their healthcare journey with trust, clarity and accessibility.',
    ],
    contributions: [
      'Competitor analysis to understand how similar products work and where there was room to improve.',
      'UI audits of usability, consistency and accessibility across the user flows.',
      'A scalable design system to keep the product consistent.',
      'Complete user journeys, built from the client’s wireframes: onboarding, consultations, subscriptions, deliveries, order history and account management.',
      'Folding in feedback from the product manager, developers and client after each module review.',
    ],
    notes: [],
    seoDescription: 'Blume, a personalised digital healthcare platform. UX/UI design by Nandhini Lakshmi.',
  },
  {
    slug: 'pencil-bitz',
    number: '02',
    name: 'Pencil Bitz',
    domain: 'Publishing',
    type: 'Website redesign',
    featured: false,
    tint: '#F5C542',
    ink: 'dark',
    state: 'comingSoon',
    link: '',
    cover: '',
    gallery: [],
    role: '',
    summary: 'A publishing website redesign: structure, information architecture, content organisation and visual design.',
    overview: [
      'A redesign of a publishing-related website. The work covered the site structure, information architecture, visual design, content organisation and several service pages, including exploring multiple design variations before finalising the layouts.',
    ],
    contributions: [],
    notes: [],
    seoDescription: 'Pencil Bitz, a publishing website redesign. UI/UX work by Nandhini Lakshmi.',
  },
  {
    slug: 'skylark',
    number: '03',
    name: 'Skylark',
    domain: 'Apparel',
    type: 'New build',
    featured: false,
    tint: '#7C96F4',
    ink: 'dark',
    state: 'comingSoon',
    link: '',
    cover: '',
    gallery: [],
    role: '',
    summary: 'A digital experience designed from scratch for a clothing and uniform business in Tiruppur, Tamil Nadu.',
    overview: ['A digital experience designed from scratch for a clothing and uniform business based in Tiruppur, Tamil Nadu.'],
    contributions: [],
    notes: [],
    seoDescription: 'Skylark, a new digital experience for an apparel and uniform business. UI/UX work by Nandhini Lakshmi.',
  },
  {
    slug: 'prediction-market-platform',
    number: '04',
    name: 'Prediction Market Platform',
    domain: 'Web3',
    type: 'New internal product',
    featured: true,
    featuredOrder: 4,
    tint: '#3B2A7A',
    ink: 'light',
    state: 'comingSoon',
    link: '',
    cover: '',
    gallery: [],
    role: 'UI/UX Designer',
    team: 'Another UI/UX designer, a project manager, developers and a colleague from the supporting team',
    status: 'In development when I left the company. Launch not confirmed.',
    summary:
      'A branded prediction market platform, built as an internal product at my previous company. I designed the initial UI with another designer and later owned the design updates.',
    overview: [
      'An internal product at my previous company: a prediction market platform under the company’s own brand. We studied Polymarket and another prediction market platform to understand their features, interaction patterns and product structure.',
      'We kept the core prediction market functionality and built a distinct branded experience, with its own colours, typography, visual style and UI components.',
    ],
    contributions: [
      'Analysed existing prediction market platforms.',
      'Designed the initial UI together with another designer.',
      'Adapted the product structure and functionality to the company’s visual language.',
      'Handled the design corrections, updates and refinements that followed.',
      'Owned the ongoing design updates on my own in a later stage of the project.',
    ],
    notes: [
      'An internal product by my previous company, inspired by existing prediction market platforms. Not affiliated with or endorsed by Polymarket.',
    ],
    seoDescription: 'A branded prediction market platform (Web3). UI/UX design by Nandhini Lakshmi.',
  },
  {
    slug: 'gift-a-bottle',
    number: '05',
    name: 'Gift a Bottle',
    domain: 'Web3',
    type: 'Feature enhancement',
    featured: true,
    featuredOrder: 2,
    tint: '#E86A97',
    ink: 'dark',
    state: 'comingSoon',
    link: '',
    cover: '',
    gallery: [],
    role: 'UX/UI Designer',
    team: 'QA team, project managers and developers',
    status: 'Phase 3 of an existing product',
    summary:
      'Phase 3 feature work on a Web3 gifting platform: new ways to send and claim gifts, gift forwarding and gift management.',
    overview: [
      'Gift a Bottle is a Web3 gifting platform where people share vintage wine gifts through wallet addresses and claim links. I joined in Phase 3, after the first two phases were complete, and designed new features and improvements to the existing product.',
    ],
    contributions: [
      'Gift claim flow: improved the existing wallet-address and shareable claim-link methods, added a new unique claim link option, and added Twitter as another way to send gifts, with separate flows for people who had already connected their account and people who still needed to.',
      'Gifted Forward: a flow that lets recipients forward a gifted bottle to someone else, using the available gifting methods.',
      'Profile: requested profile updates and improvements.',
      'Leaderboard: updates to the existing leaderboard.',
      'Redemption: improvements to the gift redemption experience.',
      'Gift management: increasing or decreasing gift quantities, and better ways to view gifts.',
    ],
    notes: ['I worked on Phase 3. The first two phases were designed before I joined.'],
    seoDescription: 'Gift a Bottle, Phase 3 feature work on a Web3 gifting platform. UX/UI design by Nandhini Lakshmi.',
  },
  {
    slug: 'robotics-fleet-platform',
    number: '06',
    name: 'Robotics Fleet Platform',
    domain: 'AgriTech',
    type: 'Product enhancements + website',
    featured: true,
    featuredOrder: 3,
    tint: '#1F6B4F',
    ink: 'light',
    state: 'comingSoon',
    link: '',
    cover: '',
    gallery: [],
    role: 'UX/UI Designer',
    team: 'Another UI/UX designer and my team lead, with the project stakeholders and development team',
    summary:
      'Fleet management enhancements and a marketing website for an agricultural robotics company: fleet map, geofences, missions and remote robot control.',
    overview: [
      'The client is an agricultural robotics company whose platform lets people track, monitor, manage and optimise fleets of agricultural robots. The work covered the public marketing website and the internal fleet management product, across many pages, modules and connected workflows.',
    ],
    contributions: [
      'Marketing website: home page, product pages for the company’s two robots, About and Contact.',
      'Sign-in screen.',
      'Fleet dashboard: fleet overview, robot locations on an interactive map, and charging point monitoring.',
      'Robot management: adding and managing robots, their details and their operational data.',
      'Geofences: creating and managing geofences for ATVs and robots, with or without a traced path, and updating recent ones.',
      'Mission control: managing and monitoring missions, with robot and mission details.',
      'Remote and manual control: camera views, camera flipping, remote monitoring and gamepad-style controls.',
      'Workflow improvements: colour themes, activity logs and alerts, and bringing missions and camera views together.',
      'Data and insights: calendar views, tracking robots across areas, operational files, exports and session reviews.',
    ],
    notes: [
      'I designed the four pages of the marketing website. On the platform, I worked across all eight modules together with another UI/UX designer, under the guidance of my team lead.',
    ],
    seoDescription: 'Fleet management platform and website for an agricultural robotics company. UX/UI design by Nandhini Lakshmi.',
  },
  {
    slug: 'upzy-portal',
    number: '07',
    name: 'UPZY Portal',
    domain: 'Enterprise / HR Tech',
    type: 'Job portal redesign',
    featured: false,
    tint: '#3CC1AE',
    ink: 'dark',
    state: 'comingSoon',
    link: '',
    cover: '',
    gallery: [],
    role: '',
    summary: 'A redesign of a job portal for both job seekers and employers.',
    overview: [
      'UPZY is a job portal for job seekers and employers. The redesign started with analysing the existing experience and reviewing competitor platforms, then mapping user journeys and improving the information architecture.',
    ],
    contributions: [
      'Login experience improvements.',
      'The job seeker experience and dashboard.',
      'Job discovery and applications.',
      'Employer-side portal improvements.',
      'Overall portal layout and user experience.',
    ],
    notes: [],
    seoDescription: 'UPZY Portal, a job portal redesign for job seekers and employers. UI/UX work by Nandhini Lakshmi.',
  },
  {
    slug: 'veritaz',
    number: '08',
    name: 'Veritaz',
    domain: 'Publishing',
    type: 'Website redesign',
    featured: false,
    tint: '#C7A6F2',
    ink: 'dark',
    state: 'comingSoon',
    link: '',
    cover: '',
    gallery: [],
    role: '',
    summary: 'A publishing website redesign.',
    overview: ['A redesign of a publishing-related website. More details will be added soon.'],
    contributions: [],
    notes: [],
    seoDescription: 'Veritaz, a publishing website redesign. UI/UX work by Nandhini Lakshmi.',
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

export const stateLabel = {
  comingSoon: 'Coming soon',
  figma: 'Figma',
  demo: 'Demo',
  caseStudy: 'Case study',
};
