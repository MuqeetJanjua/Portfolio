/** Scroll lanes inside `#home`: welcome → about → projects intro → each project → skills intro → each skill step → contact */

import { PROJECTS } from './projects';
import { HERO_SKILL_SCROLL_STEP_COUNT } from './skills';

export const HOME_WELCOME_VH = 120;
export const ABOUT_LANE_STEP_VH = 100;
export const ABOUT_LANE_COUNT = 6;
/** Hero headline before per-project lanes */
export const HERO_PROJECT_INTRO_VH = 120;
export const HERO_PROJECT_CARD_VH = 100;
/** “Skills & Craft” headline before per-skill lanes (matches Skills.js flow) */
export const HERO_SKILLS_INTRO_VH = 120;
export const HERO_SKILL_LANE_VH = 100;
/** Contact headline (“Let’s work together”) — separate dot from the form */
export const HERO_CONTACT_INTRO_VH = 120;
/** Contact story + form embed */
export const HERO_CONTACT_FORM_VH = 160;

export function getMergedSegmentsVh() {
  return [
    HOME_WELCOME_VH,
    ...Array(ABOUT_LANE_COUNT).fill(ABOUT_LANE_STEP_VH),
    HERO_PROJECT_INTRO_VH,
    ...Array(PROJECTS.length).fill(HERO_PROJECT_CARD_VH),
    HERO_SKILLS_INTRO_VH,
    ...Array(HERO_SKILL_SCROLL_STEP_COUNT).fill(HERO_SKILL_LANE_VH),
    HERO_CONTACT_INTRO_VH,
    HERO_CONTACT_FORM_VH,
  ];
}

export const HOME_SCROLL_TOTAL_VH = getMergedSegmentsVh().reduce((a, b) => a + b, 0);

export const MERGED_DOT_COUNT = getMergedSegmentsVh().length;

/** Dot index where per-project slides start */
export const DOT_FIRST_PROJECT = 1 + ABOUT_LANE_COUNT + 1;
/** “Skills & Craft” intro dot */
export const DOT_SKILLS = DOT_FIRST_PROJECT + PROJECTS.length;
/** First dot for per-step skill lanes (categories → full tech inventory → full methodology) */
export const DOT_FIRST_SKILL_LANE = DOT_SKILLS + 1;
/** Contact intro dot (headline only) */
export const DOT_CONTACT = DOT_FIRST_SKILL_LANE + HERO_SKILL_SCROLL_STEP_COUNT;
/** Contact form + story embed */
export const DOT_CONTACT_FORM = DOT_CONTACT + 1;

/** Hash / nav: scroll to start of this merged dot’s segment (fraction of #home height, 0..1) */
export function dotStartFraction(dotIndex) {
  const segs = getMergedSegmentsVh();
  const cap = Math.min(Math.max(0, dotIndex), segs.length);
  let acc = 0;
  for (let j = 0; j < cap; j += 1) acc += segs[j];
  return acc / HOME_SCROLL_TOTAL_VH;
}

/** `#projects` / `#skills` / `#contact` map to these hero dots */
export const NAV_DOT_PROJECTS = DOT_FIRST_PROJECT - 1;
export const NAV_DOT_SKILLS = DOT_SKILLS;
export const NAV_DOT_CONTACT = DOT_CONTACT_FORM;

/** Navbar active section on `/` (matches hash targets `#about`, `#projects`, …). */
export function homeNavSectionIdFromMergedDot(dot) {
  if (dot === 0) return 'home';
  if (dot >= 1 && dot <= ABOUT_LANE_COUNT) return 'about';
  if (dot >= NAV_DOT_PROJECTS && dot < DOT_SKILLS) return 'projects';
  if (dot >= DOT_SKILLS && dot < DOT_CONTACT) return 'skills';
  if (dot >= DOT_CONTACT) return 'contact';
  return 'home';
}

export function homeScrollProgress() {
  const home = document.getElementById('home');
  if (!home) return 0;
  const top = home.offsetTop;
  const height = home.offsetHeight;
  const vh = window.innerHeight;
  const range = Math.max(1, height - vh);
  const p = (window.scrollY - top) / range;
  return Math.min(1, Math.max(0, p));
}

/** Map scroll progress 0..1 to dot index using variable segment heights */
export function mergedDotIndexFromProgress(p) {
  const home = document.getElementById('home');
  if (!home) return 0;
  const vh = window.innerHeight || 1;
  const scrollRange = Math.max(1, home.offsetHeight - vh);
  const t = p * scrollRange;
  const segs = getMergedSegmentsVh();
  let acc = 0;
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < segs.length; i++) {
    const segPx = (segs[i] / 100) * vh;
    const mid = acc + segPx / 2;
    const d = Math.abs(t - mid);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
    acc += segPx;
  }
  return bestIdx;
}

export function scrollToMergedDot(dotIndex) {
  const home = document.getElementById('home');
  if (!home) return;
  const vh = window.innerHeight || 1;
  const segs = getMergedSegmentsVh();
  const idx = Math.min(segs.length - 1, Math.max(0, dotIndex));
  let acc = 0;
  for (let j = 0; j < idx; j += 1) {
    acc += (segs[j] / 100) * vh;
  }
  const segPx = (segs[idx] / 100) * vh;
  const targetTop = home.offsetTop + acc + segPx / 2 - vh / 2;
  window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
}

/** Fraction [0,1] along #home where the About anchor sits */
export function aboutAnchorFraction() {
  return HOME_WELCOME_VH / HOME_SCROLL_TOTAL_VH;
}
