/**
 * Skills / technologies — categories with proficiency and grouped tech inventory.
 */

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend & UI',
    blurb:
      'Component-driven UIs, performance-aware rendering, and design systems that stay consistent across products.',
    skills: [
      { name: 'React / Next.js', level: 92, detail: 'App Router, client patterns, streaming & suspense where it pays off.' },
      { name: 'TypeScript / JavaScript', level: 90, detail: 'Strict typing, shared contracts with APIs, safer refactors.' },
      { name: 'HTML / CSS / Tailwind', level: 88, detail: 'Responsive layouts, accessibility basics, dark-first themes.' },
      { name: 'State & data fetching', level: 85, detail: 'TanStack Query–style caching, optimistic UI, error boundaries.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    blurb:
      'REST and async-heavy services: auth, webhooks, background jobs, and integrations that fail gracefully.',
    skills: [
      { name: 'Django / Python', level: 90, detail: 'ORM, admin, DRF-style APIs, Celery tasks, multi-tenant patterns.' },
      { name: 'Node.js / Express', level: 82, detail: 'Middleware stacks, JWT sessions, file uploads, rate limits.' },
      { name: 'Ruby on Rails', level: 78, detail: 'MVC apps, ActiveRecord, Sidekiq-style job wiring.' },
      { name: 'API design', level: 86, detail: 'Versioning, pagination, idempotency for payments & webhooks.' },
    ],
  },
  {
    id: 'data',
    title: 'Data & persistence',
    blurb:
      'Relational modeling, caching, and search-friendly schemas for reporting and growth analytics.',
    skills: [
      { name: 'PostgreSQL', level: 88, detail: 'Migrations, indexes, JSON fields, row-level patterns.' },
      { name: 'MongoDB', level: 72, detail: 'Document modeling for flexible catalog-style data.' },
      { name: 'Redis', level: 80, detail: 'Caching, Celery broker, rate limiting, ephemeral locks.' },
      { name: 'Prisma / SQL tooling', level: 75, detail: 'Type-safe queries where the stack allows.' },
    ],
  },
  {
    id: 'platform',
    title: 'Platform, DevOps & delivery',
    blurb:
      'Shipping safely: CI/CD, observability, and cloud primitives so releases are boring.',
    skills: [
      { name: 'Git / CI workflows', level: 88, detail: 'Branching, PR review, automated tests on merge.' },
      { name: 'Docker & containers', level: 78, detail: 'Local parity, deployable images, env isolation.' },
      { name: 'Cloud (AWS / Heroku / Render)', level: 82, detail: 'Deploy pipelines, env vars, scaling workers & web.' },
      { name: 'Monitoring & analytics', level: 80, detail: 'PostHog, logging, error tracking, product metrics.' },
    ],
  },
];

export const TECHNOLOGY_GROUPS = [
  {
    title: 'Languages & runtimes',
    items: ['TypeScript', 'JavaScript (ESNext)', 'Python', 'Ruby', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frameworks & libraries',
    items: ['React', 'Next.js', 'Django', 'Django REST patterns', 'Express', 'Ruby on Rails', 'Tailwind CSS'],
  },
  {
    title: 'Data & messaging',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Celery', 'Sidekiq', 'Stripe webhooks', 'REST', 'GraphQL basics'],
  },
  {
    title: 'Infra & tooling',
    items: ['Git', 'Docker', 'GitHub', 'Heroku', 'Vercel', 'Render', 'AWS (SES, S3)', 'PostHog', 'SendGrid'],
  },
  {
    title: 'Integrations',
    items: ['Stripe', 'OpenAI / Gemini APIs', 'Shopify API', 'Outlook add-ins', 'Jitsi', 'Firebase Cloud Messaging', 'Cloudinary'],
  },
  {
    title: 'Design & collaboration',
    items: ['Figma', 'UI prototyping', 'Design tokens', 'Accessible forms & focus states'],
  },
];

export const METHODOLOGY = [
  {
    title: 'Product-first engineering',
    text: 'Clarify outcomes before abstraction—ship thin vertical slices, measure, then harden.',
  },
  {
    title: 'Reliable async work',
    text: 'Long tasks off the request path (queues), retries with backoff, idempotent handlers.',
  },
  {
    title: 'Clear ownership',
    text: 'Document boundaries between services, env-specific config, and runbooks for on-call-style issues.',
  },
];

/** Accent for hero scroll dots + 3D tint (matches expertise lane) */
const HERO_SKILL_DOT_PALETTE = ['#ff6b9d', '#47d4ff', '#e8ff47', '#a855f7', '#22d3ee', '#f472b6'];

/**
 * Hero scroll after “Skills & Craft”: one slide per category, then all methodology (no separate tech-inventory dot).
 */
function buildHeroSkillScrollSteps() {
  const steps = [];
  let i = 0;
  SKILL_CATEGORIES.forEach((c) => {
    steps.push({
      kind: 'category',
      key: c.id,
      label: c.title,
      category: c,
      dotColor: HERO_SKILL_DOT_PALETTE[i % HERO_SKILL_DOT_PALETTE.length],
    });
    i += 1;
  });
  steps.push({
    kind: 'methodologyAll',
    key: 'methodology',
    label: 'How I work',
    items: METHODOLOGY,
    dotColor: HERO_SKILL_DOT_PALETTE[i % HERO_SKILL_DOT_PALETTE.length],
  });
  return steps;
}

export const HERO_SKILL_SCROLL_STEPS = buildHeroSkillScrollSteps();
export const HERO_SKILL_SCROLL_STEP_COUNT = HERO_SKILL_SCROLL_STEPS.length;
