// ─────────────────────────────────────────────────────────────
// ABOUT PAGE DATA — bio, skills, experience, recognition, education.
// Add a new job by copying one { ... } block and editing it.
// ─────────────────────────────────────────────────────────────

// Each item is a paragraph on the About page.
export const bio = [
  'I’m Badal Ranjan, a UI/UX Designer with 5+ years of experience (4+ in UI/UX) across enterprise software, travel and digital products.',
  'I enjoy problems where the details matter: complex workflows, information-heavy interfaces, multi-step interactions, and systems that need to stay consistent as they grow.',
  'At Coforge, I’m the lead designer on a global invoicing platform for Pacific International Lines (PIL), a Singapore-based shipping line. Before that, I designed dealer service-operations tools for Toyota across two projects. My work spans requirement workshops, workflow design, design systems and prototypes that move into working front ends.',
  'AI is part of how I work. I use Claude and Claude Code to vibe-code working prototypes, so ideas can be clicked through and reviewed early instead of argued over in static mockups. I built this portfolio the same way.',
  'Earlier work in travel and digital products taught me to approach design from different perspectives, understand varied user needs, and adapt solutions to each product’s context.',
  'My approach is practical and collaborative. I ask questions, challenge unclear assumptions, consider edge cases, and look for ways to make an experience easier to understand without adding complexity.',
  'For me, good UX comes from clear thinking, deliberate decisions, and attention to the details that make a product feel coherent.',
];

export const skills = [
  { group: 'Product & UX', items: ['User journeys', 'Workflow mapping', 'Information architecture', 'Interaction design'] },
  { group: 'Interface design', items: ['Wireframing', 'Prototyping', 'AI-assisted prototyping (vibe coding)', 'Responsive layouts', 'Complex tables and dashboards'] },
  { group: 'Design systems', items: ['Reusable components', 'Variants', 'Design patterns', 'Visual consistency'] },
  { group: 'Product delivery', items: ['Requirements analysis', 'Stakeholder collaboration', 'Design reviews', 'Design specifications', 'Developer handoff'] },
];

export const tools = [
  { group: 'Design', items: 'Figma, FigJam, Framer, Sketch' },
  { group: 'Research and analytics', items: 'Google Analytics 4, Hotjar, Mixpanel, Notion' },
  { group: 'AI and vibe coding', items: 'Claude, Claude Code, ChatGPT' },
  { group: 'Prototyping in code', items: 'HTML/CSS, React + TypeScript + Tailwind CSS, Astro (built with AI)' },
  { group: 'Motion and visual', items: 'After Effects, Premiere Pro, Illustrator, Photoshop' },
];

export const experience = [
  {
    period: 'Sept 2025 to now',
    role: 'Senior UX Designer',
    company: 'Coforge',
    summary: '',
    points: [],
    // Each project is shown under the job, newest first.
    projects: [
      {
        name: 'PIL project',
        client: 'Pacific International Lines (PIL), Singapore',
        summary:
          'Lead and only designer for a global invoicing platform for Pacific International Lines (PIL), a Singapore-based shipping line, designing it from scratch.',
        points: [
          'Ran UI/UX for requirement-gathering workshops with PIL stakeholders in Singapore, and refined the workshop plan.',
          'Built the product’s design language on the IBM Carbon Design System, adapted to PIL’s brand colours, for desktop dashboards and data-heavy screens.',
          'Designed invoice management, master data and business-rule-engine screens, including country-specific invoicing rules across regions.',
          'Vibe-coded HTML/CSS prototypes with Claude for quick client reviews, then moved approved screens into a working React + TypeScript + Tailwind CSS front end.',
        ],
      },
      {
        name: 'Toyota projects',
        client: 'Toyota',
        summary: 'Designed enterprise products for Toyota across two projects, focused on dealer service operations.',
        points: [
          'Redesigned service workshop tools, including a service-bay scheduling timeline with job cards and status colours, built from stakeholder feedback.',
          'Designed iPad screens for daily appointment tracking and a parts-preparation status board, working from client specifications.',
          'Redesigned the package selection flow in the parts catalogue used for issuing repair orders.',
          'Worked directly with Toyota stakeholders to review prototypes and refine the designs.',
        ],
      },
    ],
  },
  {
    period: 'Oct 2022 to Sept 2025',
    role: 'Senior UI/UX Designer',
    company: 'WanderOn',
    summary:
      'Designed for a backpacking travel company: the customer website, ad landing pages, internal dashboards and email journeys.',
    points: [
      'Redesigned the website based on user research. Site traffic grew 112%.',
      'Designed landing pages for Google and Facebook campaigns. Leads grew 127% and revenue 2.3x.',
      'Designed internal dashboards for the Sales, Ops and Lead Management teams. Process efficiency improved 50%.',
      'Used A/B tests, heatmaps and analytics to check design changes, and kept a design system consistent across platforms.',
    ],
  },
  {
    period: 'June 2021 to July 2022',
    role: 'Motion Graphics Designer',
    company: 'Bestie Inc.',
    summary:
      'Made motion graphics for a Canada-based YouTube channel with over 4 million subscribers, in After Effects, Premiere Pro, Illustrator and Photoshop.',
    points: [],
  },
];

export const recognition = [
  { year: '2025', text: '“Imagination in Action” award, WanderOn annual general meeting' },
  { year: '2023', text: '“Brilliant Beginner” award, WanderOn, February 2023' },
];

export const education = [
  { year: '2017 to 2021', text: 'B.Tech, Computer Science and Engineering, Rajasthan Technical University, Kota' },
  { year: '2022', text: 'Foundations of UX Design, Coursera' },
  { year: '2021', text: 'User Experience Design Essentials, Udemy' },
];
