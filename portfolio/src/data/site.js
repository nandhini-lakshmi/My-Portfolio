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

// Hero text (approved 15 Dec 2026). Headline in two tones (19 Dec 2026): headline + headlineSoft.
export const hero = {
  headline: "Hi, I'm Nandhini,",
  headlineSoft: 'a UI/UX Designer.',
  lead:
    "I'm naturally curious and like understanding how people think, why things work and how they can be better. For about two years I've been designing web and mobile products in healthcare, Web3, agritech and more, and mentoring people who are new to design.",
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

// Mentoring page (rebuilt 19 Dec 2026). Everything here comes from her old site and her
// LinkedIn (CodeSpot and Vision Bitz entries); nothing is added.
export const mentoring = {
  headline: 'Helping Aspiring Designers',
  headlineSoft: 'Turn Learning Into Real‑World Skills', // non-breaking hyphen keeps "Real‑World" on one line
  intro:
    'I mentor college students and people switching careers into UI/UX. I came into design without a traditional design background, so I remember where it gets confusing, and I try to explain things simply and practically.',
  count: '20+ designers mentored so far.',
  stats: [
    { value: '20+', label: 'Learners guided' },
    { value: '16', label: 'Interns mentored' },
    { value: '3–6', label: 'Month project-based programmes' },
  ],
  audiences: [
    { title: 'College Students', text: 'Preparing for internships, placements, portfolios and final-year UI/UX projects.' },
    { title: 'Career Switchers', text: 'Building design basics, practical skills and a portfolio they can show.' },
  ],
  // "How I mentor": her approach from the old site, plus the session format from LinkedIn.
  steps: [
    { title: 'Understand the Learner', text: 'I start with what each person already knows, their goals and what they want to do next.' },
    { title: 'Why Before How', text: 'Before getting into tools, I explain why design decisions matter, using everyday examples.' },
    { title: 'Learn by Doing', text: 'Project-based learning, with one-on-one and group sessions shaped around each learner.' },
    { title: 'Review and Feedback', text: 'I review assignments and give design feedback, so learners build confidence.' },
  ],
  areas: [
    { title: 'UX Design', text: 'Design thinking, user research, information architecture, user flows, wireframing and UX audits.' },
    { title: 'UI Design', text: 'Visual hierarchy, typography, colour, layout, responsive design and design systems.' },
    { title: 'Figma and AI Tools', text: 'Auto Layout, components, variants, variables, prototyping and AI-assisted workflows.' },
    { title: 'Portfolio and Career', text: 'Case studies, portfolio and resume reviews, and interview preparation.' },
  ],
  where: [
    {
      org: 'CodeSpot Academy',
      note: "Sparkout's learning initiative",
      text: 'Mentored 16 interns through project-based learning over 3–6 months, and guided 20+ learners on UI/UX basics, Figma, design thinking, portfolios and case studies.',
    },
    {
      org: 'Vision Bitz Techno Solutions',
      note: 'Pencil Bitz Group of Companies · Current',
      text: 'Training and mentoring design interns through practical work, and running UI/UX workshops and guest lectures.',
    },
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
  // thumb: the drawing in components/InterestThumb.astro. Crocheting and photography added 19 Dec 2026.
  interests: [
    { label: 'AI tools', thumb: 'ai' },
    { label: 'Emerging technology', thumb: 'tech' },
    { label: 'Design systems', thumb: 'systems' },
    { label: 'Design trends', thumb: 'trends' },
    { label: 'Visual content', thumb: 'visual' },
    { label: 'Mentoring', thumb: 'mentoring' },
    { label: 'Photography', thumb: 'photography' },
    { label: 'Crocheting', thumb: 'crochet' },
  ],
  // Values: the words she used on her old site. The one-line descriptions are drafts for her to check.
  values: [
    { title: 'Curiosity', text: "I want to know how people think and why something works, or doesn't, before I change it." },
    { title: 'Empathy', text: 'I try to see the product from the side of the person using it, not only from the brief.' },
    { title: 'Collaboration', text: 'Good work comes from talking early and often with product managers, developers and clients.' },
    { title: 'Continuous Learning', text: 'Every project, review and mentoring session teaches me something I take into the next one.' },
  ],
};

// Resume page (/resume).
// Experience confirmed by Nandhini on 19 Dec 2026: company entries with nested roles.
// Text is from her LinkedIn, lightly tidied; nothing added. Dates are exactly as she confirmed.
// Each role's own `period` is kept here as a record but no longer shown (her choice, 19 Dec 2026):
// the page shows only the company's overall dates.
// She left Sparkout and BlockchainX (sister concerns) in July 2026; LinkedIn still says Present.
// CodeSpot mentoring sits inside the Sparkout entry as an initiative, not a separate job.
export const resume = {
  experience: [
    {
      org: 'Vision Bitz Techno Solutions',
      descriptor: 'Pencil Bitz Group of Companies',
      period: 'Sep 2026 – Present',
      current: true,
      roles: [
        {
          title: 'UI/UX Designer & Trainer',
          period: 'Sep 2026 – Present',
          type: 'Full-time',
          points: [
            "Redesigned and revamped the group's internal websites, including its publication websites and job portal.",
            'Worked on client website projects, such as school websites and a clothing business website, using Claude and Figma.',
            "Created marketing creatives for school projects and the company's internal marketing needs.",
            'Conducted UI/UX workshops and guest lectures, introducing design concepts and practical workflows.',
            'Trained and mentored design interns through practical work.',
          ],
        },
      ],
    },
    {
      org: 'Sparkout Tech Solutions Inc.',
      period: 'Jul 2024 – Jul 2026',
      location: 'Coimbatore, Tamil Nadu · On-site',
      // Newest role first; the page draws them as a connected progression.
      roles: [
        {
          title: 'Junior UI/UX Designer',
          period: 'Apr 2025 – Jul 2026',
          type: 'Full-time',
          summary: 'Designed digital products across healthcare, fintech, wellness and enterprise, combining research, user-centred thinking and visual design.',
          points: [
            'Designed responsive web and mobile interfaces, from wireframes to high-fidelity prototypes, in Figma and FigJam.',
            'Ran competitor analysis, UX research, user flows and UI audits, and made usability improvements.',
            'Worked with product managers, developers, QA and clients to turn business requirements into user-centred designs.',
            'Built reusable UI components and design systems, and supported developer handoff.',
            'Created marketing assets: landing pages, presentations, whitepapers, business proposals, infographics and social media creatives.',
            'Used AI tools to speed up ideation, content creation and design work.',
            'Recognised as Best Performer (Q1 2026), and appreciated by clients for design quality, collaboration and on-time delivery.',
          ],
        },
        {
          title: 'UI/UX Design Intern',
          period: 'Nov 2024 – Apr 2025',
          type: 'Internship',
          summary: 'Worked on live client projects alongside senior designers.',
          points: [
            'Designed marketing and branding assets for websites, blogs, pitch decks, documentation, brochures and digital campaigns.',
            'Created wireframes, high-fidelity UI screens and reusable components for product work.',
            'Learned design systems, product thinking and real-world workflows from senior designers.',
            'Contributed to client deliverables across several business domains.',
          ],
        },
        {
          title: 'UI/UX Design Trainee',
          period: 'Jul 2024 – Oct 2024',
          type: 'Full-time',
          summary: 'Started my UI/UX journey with design fundamentals, user-centred thinking and industry-standard tools.',
          points: [
            'Learned UX principles, visual design, wireframing, prototyping and Figma.',
            'Solved real-world design problems through guided assignments and internal projects.',
            'Observed senior designers and saw end-to-end product design workflows.',
          ],
        },
      ],
      initiative: {
        label: 'Mentoring initiative',
        title: 'Volunteer Mentor, CodeSpot Academy',
        period: 'Jan 2025 – Jul 2026',
        note: "Run under CodeSpot Foundation, Sparkout's learning initiative.",
        summary: 'Mentored aspiring UI/UX designers, college students and career switchers through structured learning programmes.',
        points: [
          'Mentored 16 interns through project-based learning over 3–6 months.',
          'Guided 20+ learners on UI/UX basics, Figma, design thinking, portfolio building and case studies.',
          "Ran one-on-one and group mentoring sessions shaped around each learner's goals.",
          'Reviewed assignments and gave design feedback, helping learners build confidence and move into UI/UX careers.',
        ],
      },
    },
    {
      org: 'BlockchainX',
      descriptor: 'Sister concern of Sparkout Tech Solutions',
      period: 'Jun 2025 – Jul 2026',
      location: 'Coimbatore, Tamil Nadu · On-site',
      roles: [
        {
          title: 'Junior UI/UX Designer',
          period: 'Jun 2025 – Jul 2026',
          type: 'Full-time',
          summary: 'Designed for Web3, blockchain, fintech and tokenization products, working with cross-functional teams to simplify complex workflows.',
          points: [
            'Designed dashboards, payment flows, wallet experiences and tokenization platforms.',
            'Ran competitor analysis, user flows and UI audits to improve blockchain applications.',
            'Worked directly with clients to gather requirements, present designs and iterate on feedback.',
            'Worked on branding, design systems and responsive, production-ready UI.',
          ],
        },
      ],
    },
  ],
  // Tools (updated 19 Dec 2026: these six only). The "use" notes are drafts for her to check.
  // logo: a file in src/assets/logos/ (official logos; Claude, ChatGPT, Codex and Perplexity from
  // the MIT-licensed @lobehub/icons set, Miro from the simple-icons set). bg: the icon tile's colour.
  tools: [
    { name: 'Figma', use: 'UI design, prototypes, design systems', logo: 'figma', bg: '#1E1E1E' },
    { name: 'Miro', use: 'Workshops, journey mapping', logo: 'miro', bg: '#FFD02F' },
    { name: 'Claude', use: 'Research, ideation, writing', logo: 'claude', bg: '#FFFFFF' },
    { name: 'ChatGPT', use: 'Research, ideation, writing', logo: 'chatgpt', bg: '#FFFFFF' },
    { name: 'Codex', use: 'Quick prototypes', logo: 'codex', bg: '#FFFFFF' },
    { name: 'Perplexity', use: 'Search', logo: 'perplexity', bg: '#13343B' },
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
