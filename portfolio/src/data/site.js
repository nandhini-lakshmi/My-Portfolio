// ─────────────────────────────────────────────────────────────
// Site-wide details: name, contact links, resume, page text.
// Edit the values here; every page reads from this file.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Nandhini Lakshmi',
  role: 'UI/UX Designer',
  email: 'nandhinilakshmi6258@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nandhini-lakshmi/',

  // Resume: put your PDF in /public/resume.pdf, then change this to '/resume.pdf'.
  // While it is null, the site shows "Resume (soon)" and doesn't link anywhere.
  resume: null,

  // Photo: put a square image in /public/images/photo.jpg, then change this to '/images/photo.jpg'.
  // While it is null, the hero shows an empty placeholder frame.
  photo: null,

  // Preview mode: keeps the site out of Google while it's being prepared.
  // Change to false when you're ready to launch publicly (and delete public/robots.txt).
  hideFromSearch: true,

  seo: {
    title: 'Nandhini Lakshmi · UI/UX Designer',
    description:
      'UI/UX designer with about two years of experience designing web and mobile products in healthcare, Web3, agritech and more. Portfolio, approach and mentoring.',
  },
};

// Hero text (approved 15 Dec 2026).
export const hero = {
  headline: "Hi, I'm Nandhini, a UI/UX designer.",
  lead:
    "I'm naturally curious and like understanding how people think, why things work and how they can be better. For about two years I've been designing web and mobile products in healthcare, Web3, agritech and more, and mentoring people who are new to design.",
};

// Design approach (draft wording; pending approval).
export const approach = {
  caption:
    "Not every project goes through every step. A redesign starts with what's already there; a new product starts with the brief.",
  steps: [
    { title: 'Understand', text: 'What the business needs and what is being asked for.' },
    { title: 'Research', text: 'Competitors, the existing product and UI audits.' },
    { title: 'Define', text: 'User journeys and how the information is organised.' },
    { title: 'Design', text: 'Wireframes, UI, design systems and prototypes.' },
    { title: 'Review and refine', text: 'Design reviews, variations and feedback rounds.' },
    { title: 'Handoff', text: 'Files and specs that developers can build from.' },
  ],
};

// Skills & tools (shown on the About page; from the brief, each item pending confirmation).
// Tools confirmed by Nandhini on 15 Dec 2026.
export const tools = ['Figma', 'FigJam', 'Miro', 'Notion', 'Claude', 'ChatGPT', 'Codex', 'Google AI tools'];
export const expertise = [
  {
    group: 'UX',
    items: ['User research', 'Competitor analysis', 'User journeys', 'Information architecture', 'Wireframing', 'UX analysis'],
  },
  {
    group: 'UI',
    items: ['Visual design', 'Responsive design', 'Design systems', 'Prototyping', 'Interaction design'],
  },
  {
    group: 'Collaboration',
    items: ['Design reviews', 'Developer handoff', 'Mentoring', 'Cross-functional collaboration'],
  },
];

// Mentoring (based on the current portfolio; plain-voice draft, pending approval).
export const mentoring = {
  intro:
    'I mentor college students and people switching careers into UI/UX. I came into design without a traditional design background, so I remember where it gets confusing, and I try to explain things simply and practically.',
  count: '20+ designers mentored so far.',
  approach:
    'I start by understanding what each person already knows and what they want to do next. Before getting into tools, I explain why design decisions matter, using everyday examples.',
  audiences: [
    { title: 'College students', text: 'Preparing for internships, placements, portfolios and final-year UI/UX projects.' },
    { title: 'Career switchers', text: 'Building design basics, practical skills and a portfolio they can show.' },
  ],
  areas: [
    { title: 'UX design', text: 'Design thinking, user research, information architecture, user flows, wireframing and UX audits.' },
    { title: 'UI design', text: 'Visual hierarchy, typography, colour, layout, responsive design and design systems.' },
    { title: 'Figma and AI tools', text: 'Auto Layout, components, variants, variables, prototyping and AI-assisted workflows.' },
    { title: 'Portfolio and career', text: 'Case studies, portfolio and resume reviews, and interview preparation.' },
  ],
};

// About page (plain-voice draft based on the current portfolio; pending approval).
export const about = {
  intro: [
    "I'm Nandhini, a UI/UX designer. I came into design without a traditional design background, and most of what I know comes from real projects, client conversations, design reviews and working closely with product managers and developers.",
    "Over about two years I've designed new products, added features to existing ones and redesigned websites, in healthcare, Web3, agritech, enterprise, publishing and apparel.",
  ],
  howIWork:
    "I like to understand how people think and why something isn't working before I change it. I usually start with research and user journeys, move on to the UI and a design system, and stay involved through reviews and developer handoff.",
  beyond:
    'I follow new tools and technology, make visual content and keep learning from other designers.',
  mentoringShort:
    'Alongside project work I mentor college students and career switchers in UI/UX, from design basics to portfolios and interview preparation.',
  // Experience timeline, from her LinkedIn (pasted 15 Dec 2026). Titles, companies and dates only.
  // She left Sparkout and BlockchainX (same venture) in July 2026; LinkedIn still says Present.
  timeline: [
    { period: 'Sep 2026 – Present', role: 'UI/UX Designer and Trainer', org: 'Vision Bitz', current: true },
    { period: 'Apr 2025 – Jul 2026', role: 'Junior UI/UX Designer', org: 'Sparkout Tech Solutions' },
    { period: 'Jan 2025 – Jul 2026', role: 'Junior UI/UX Designer', org: 'BlockchainX' },
    { period: 'Jan 2025 – Jul 2026', role: 'Volunteer mentor', org: 'Codespot Academy' },
    { period: 'Nov 2024 – Apr 2025', role: 'UI/UX Design Intern', org: 'Sparkout Tech Solutions' },
    { period: 'Jul 2024 – Oct 2024', role: 'Trainee', org: 'Sparkout Tech Solutions' },
  ],
};

// Short facts for the moving strip under the hero. Keep every item true.
// 'Open to opportunities' is a suggestion: confirm or remove.
export const strip = [
  'UI/UX Designer',
  '8 client projects',
  '6 product domains',
  '20+ designers mentored',
  'Open to opportunities',
];
