/**
 * Portfolio projects — used on the grid and on /projects/:slug detail pages.
 */

export const ACCENTS = ['#e8ff47', '#47d4ff', '#ff6b9d', '#a855f7', '#22d3ee', '#f472b6'];

export const PROJECTS = [
  {
    slug: 'ganarpro',
    title: 'GanarPro',
    role: 'Full-Stack Developer',
    year: '2024',
    summary:
      'Construction project management platform with real-time tracking, payments, and AI-assisted bid analysis.',
    overview:
      'Joined this startup when the team needed to scale beyond a monolithic codebase and slow releases. I focused on reliable background processing, observability, and payment flows so contractors could run jobs without infrastructure surprises.',
    contributions: [
      'Integrated AI-powered bid analysis to help contractors prioritize opportunities',
      'Built real-time notifications and project tracking dashboards',
      'Migrated billing to Stripe with clearer failure handling and reconciliation',
      'Introduced Celery-based jobs for heavy work (reports, imports, webhooks)',
      'Set up PostHog analytics to find UX bottlenecks in the field workflow',
    ],
    technologies: [
      'Django',
      'React',
      'PostgreSQL',
      'PostHog',
      'Heroku',
      'Cloudinary',
      'Celery',
      'Redis',
      'Stripe',
      'SendGrid',
      'OpenAI',
      'Gemini',
    ],
    impact: '500+ active projects managed through the platform.',
    links: { live: 'https://app.ganarpro.com/' },
  },
  {
    slug: 'movsentry',
    title: 'MovSentry',
    role: 'Lead Backend Developer',
    year: '2024',
    summary:
      'Cybersecurity training platform with realistic phishing simulations and measurable behavior change.',
    overview:
      'Built from the ground up with multi-tenancy in mind: each organization gets isolated data, branding, and reporting. The core challenge was realistic phishing simulations that train employees without breaking trust—tracking opens, clicks, and credential submissions safely.',
    contributions: [
      'Designed the phishing simulation engine with granular event tracking',
      'Shipped an Outlook add-in for one-click suspicious-email reporting',
      'Implemented adaptive training paths based on user risk scores',
      'Integrated AWS SES for reliable campaign delivery at scale',
    ],
    technologies: [
      'Django',
      'React',
      'PostgreSQL',
      'PostHog',
      'Redis',
      'Celery',
      'AWS SES',
      'Outlook Add-in',
      'OpenAI',
    ],
    impact: '10,000+ users trained; strong reduction in risky click behavior on assessments.',
    links: { live: 'http://admin.movsentry.com/' },
  },
  {
    slug: 'craftpositions',
    title: 'CraftPositions',
    role: 'Full-Stack Developer',
    year: '2024',
    summary:
      'Marketplace connecting skilled tradespeople with employers—matching, interviews, and escrow in one flow.',
    overview:
      'Employers were drowning in irrelevant applications. I worked on matching (skills, location, availability), trust (escrow milestones), and speed (video interviews, notifications) so both sides could hire with confidence.',
    contributions: [
      'Implemented matching logic weighing skills, geography, experience, and availability',
      'Integrated Jitsi for in-app video interviews',
      'Built milestone-based escrow payments with Stripe',
      'Added Firebase push notifications for job alerts',
    ],
    technologies: [
      'Django',
      'React',
      'PostgreSQL',
      'Redis',
      'Celery',
      'Stripe',
      'SendGrid',
      'Jitsi',
      'Render',
      'Firebase',
    ],
    impact: 'Faster time-to-hire and 10,000+ registered craftsmen on the network.',
    links: { live: 'https://craftpositions.com/' },
  },
  {
    slug: 'businessmajlis',
    title: 'BusinessMajlis',
    role: 'Full-Stack Developer',
    year: '2024',
    summary:
      'Platform helping Middle Eastern businesses adopt practical AI—guides, tools, and community.',
    overview:
      'Balanced education with action: recommendation flows by industry, discussion spaces, and a CMS for publishing case studies. Analytics tied content to engagement so the team could double down on what worked.',
    contributions: [
      'Built the AI tools recommendation engine by business profile',
      'Community forums with moderation and notification hooks',
      'Content CMS for guides and case studies',
      'PostHog funnels for engagement insights',
    ],
    technologies: ['Django', 'React', 'PostgreSQL', 'VPS', 'Vercel', 'Cloudinary', 'SendGrid', 'PostHog'],
    impact: 'Growing professional community exploring AI adoption.',
    links: { live: 'https://businessmajlis.ai/' },
  },
  {
    slug: 'la-beau-pos',
    title: 'La Beau POS',
    role: 'Full-Stack Developer',
    year: '2023',
    summary:
      'Point-of-sale and operations software tailored to beauty salons—appointments, inventory, and reporting.',
    overview:
      'Salons needed overlapping appointments, multiple providers, and retail in one system. I focused on scheduling conflict detection, inventory with low-stock signals, and day-end reporting that matched how staff actually work.',
    contributions: [
      'Calendar with drag-drop rescheduling and conflict detection',
      'Inventory with alerts and reorder workflows',
      'Customer profiles with visit and purchase history',
      'End-of-day reporting and cash drawer reconciliation',
    ],
    technologies: ['Ruby on Rails', 'React', 'PostgreSQL', 'Heroku', 'AWS S3', 'Bitbucket'],
    impact: 'Fewer scheduling conflicts and faster checkout for daily operations.',
    links: { live: 'https://labeaupos.com/' },
  },
  {
    slug: 'e-medical',
    title: 'E-Medical',
    role: 'Full-Stack Developer',
    year: '2023',
    summary:
      'Digital medical certificates for Pakistan with QR verification and tamper-aware issuance.',
    overview:
      'Trust required verifiable artifacts: unique QR codes, doctor workflows, and an employer verification portal. Mobile-first flows mattered because most users access healthcare workflows on phones.',
    contributions: [
      'Certificate issuance pipeline with unique QR verification',
      'Doctor verification and digital signature flows',
      'Employer portal for authenticity checks',
      'Mobile-first UX across the patient journey',
    ],
    technologies: ['Django', 'React', 'PostgreSQL', 'VPS', 'Vercel', 'Cloudinary', 'PostHog'],
    impact: 'Streamlined trusted medical documentation for patients and employers.',
    links: { live: 'https://e-medicalcertificate.com/' },
  },
].map((p, i) => ({
  ...p,
  color: ACCENTS[i % ACCENTS.length],
  tags: p.technologies.slice(0, 4),
}));

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
