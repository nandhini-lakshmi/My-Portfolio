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

// Skills (shown on the Resume page; from the brief, each item pending confirmation).
// Tools live in `resume.tools` below.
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
// Layout follows the reference Nandhini shared (15 Dec 2026): intro, bio, interests, values.
export const about = {
  // Her own line from the old Framer site.
  tagline: 'Curious by nature. Designer by choice. Mentor by passion.',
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
  // "What I'm into right now" (from "Beyond design" on her old site; draft).
  interests: ['AI tools', 'Emerging technology', 'Design systems', 'Design trends', 'Visual content', 'Mentoring'],
  // Values: the words she used on her old site. The one-line descriptions are drafts for her to check.
  values: [
    { title: 'Curiosity', text: "I want to know how people think and why something works, or doesn't, before I change it." },
    { title: 'Empathy', text: 'I try to see the product from the side of the person using it, not only from the brief.' },
    { title: 'Collaboration', text: 'Good work comes from talking early and often with product managers, developers and clients.' },
    { title: 'Continuous learning', text: 'Every project, review and mentoring session teaches me something I take into the next one.' },
  ],
};

// Resume page (/resume). Titles, companies and dates are confirmed from her LinkedIn (15 Dec 2026).
// She left Sparkout and BlockchainX (same venture) in July 2026; LinkedIn still says Present.
// The bullet points are PLACEHOLDERS until she sends her own. While a role has
// `placeholder: true`, the page shows a small "Sample text" tag on it. Replace the
// points, then delete the `placeholder: true` line.
export const resume = {
  experience: [
    {
      period: 'Sep 2026 – Present', role: 'UI/UX Designer and Trainer', org: 'Vision Bitz', current: true,
      placeholder: true,
      points: [
        'Sample point: design work for web and mobile products.',
        'Sample point: train new designers in UI/UX basics and Figma.',
        'Sample point: work with the team on design reviews and handoff.',
      ],
    },
    {
      period: 'Apr 2025 – Jul 2026', role: 'Junior UI/UX Designer', org: 'Sparkout Tech Solutions', location: 'Coimbatore',
      placeholder: true,
      points: [
        'Sample point: designed client products from research to developer handoff.',
        'Sample point: built and maintained design systems.',
        'Sample point: worked with product managers, developers and clients through review rounds.',
      ],
    },
    {
      period: 'Jan 2025 – Jul 2026', role: 'Junior UI/UX Designer', org: 'BlockchainX', location: 'Coimbatore',
      placeholder: true,
      points: [
        'Sample point: designed Web3 product interfaces.',
        'Sample point: adapted product flows to the company’s visual language.',
      ],
    },
    {
      period: 'Jan 2025 – Jul 2026', role: 'Volunteer mentor', org: 'Codespot Academy',
      placeholder: true,
      points: ['Sample point: mentored students in UI/UX basics and portfolios.'],
    },
    {
      period: 'Nov 2024 – Apr 2025', role: 'UI/UX Design Intern', org: 'Sparkout Tech Solutions', location: 'Coimbatore',
      placeholder: true,
      points: ['Sample point: supported designers on wireframes, UI screens and audits.'],
    },
    {
      period: 'Jul 2024 – Oct 2024', role: 'Trainee', org: 'Sparkout Tech Solutions', location: 'Coimbatore',
      placeholder: true,
      points: ['Sample point: learned the team’s design process and tools.'],
    },
  ],
  // Tools (confirmed 15 Dec 2026). The "use" notes are drafts for her to check.
  // icon: a logo name from the simple-icons package (see pages/resume.astro). Tools without
  // a logo there show their initials instead. bg/fg: the icon tile's colours.
  tools: [
    { name: 'Figma', use: 'UI design, prototypes, design systems', icon: 'siFigma', bg: '#1E1E1E', fg: '#FFFFFF' },
    { name: 'FigJam', use: 'User flows, brainstorming', initials: 'FJ', bg: '#9747FF', fg: '#FFFFFF' },
    { name: 'Miro', use: 'Workshops, journey mapping', icon: 'siMiro', bg: '#FFD02F', fg: '#050038' },
    { name: 'Notion', use: 'Notes, documentation', icon: 'siNotion', bg: '#FFFFFF', fg: '#000000' },
    { name: 'Claude', use: 'Research, ideation, writing', icon: 'siClaude', bg: '#FFFFFF', fg: '#D97757' },
    { name: 'ChatGPT', use: 'Research, ideation, writing', initials: 'GPT', bg: '#10A37F', fg: '#FFFFFF' },
    { name: 'Codex', use: 'Quick prototypes', initials: '</>', bg: '#111111', fg: '#FFFFFF' },
    { name: 'Google AI tools', use: 'Research, visual exploration', icon: 'siGooglegemini', bg: '#FFFFFF', fg: '#4285F4' },
  ],
  // Approved to show on 15 Dec 2026. Wording from her old site, in the plain voice.
  recognition: [
    {
      title: 'Best Performer, Q1 2026',
      text: 'Recognised for delivering high-quality work, taking ownership of projects, working across teams, and contributing through mentoring and creative initiatives.',
    },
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
