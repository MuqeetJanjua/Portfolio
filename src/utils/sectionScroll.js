/** Section ids in DOM order for the home page one-pager. About lives inside #home scroll. */
export const SECTION_CHAIN_IDS = ['home', 'projects', 'skills', 'contact'];

function elementDocumentTop(el) {
  const rect = el.getBoundingClientRect();
  return rect.top + window.scrollY;
}

export function getSectionElements() {
  return SECTION_CHAIN_IDS.map((id) => document.getElementById(id)).filter(Boolean);
}

/**
 * Soft weights (sum ≈ 1) for how much each section "owns" the viewport focal line.
 * Drives global 3D: objects rise/fade per section.
 */
export function computeSectionWeights() {
  const els = getSectionElements();
  const n = els.length;
  if (n === 0) {
    return { weights: [1], focus: 0, elements: [] };
  }
  const vh = window.innerHeight;
  const focal = window.scrollY + vh * 0.36;
  const raw = new Array(n).fill(0);
  for (let i = 0; i < n; i += 1) {
    const el = els[i];
    const top = elementDocumentTop(el);
    const bot = top + el.offsetHeight;
    const mid = (top + bot) * 0.5;
    const span = (bot - top) * 0.5 + vh * 0.22;
    const dist = Math.abs(focal - mid);
    raw[i] = Math.max(0, 1 - dist / span);
  }
  const sum = raw.reduce((a, b) => a + b, 0) || 1;
  const weights = raw.map((w) => w / sum);
  let focus = 0;
  let max = weights[0];
  for (let i = 1; i < n; i += 1) {
    if (weights[i] > max) {
      max = weights[i];
      focus = i;
    }
  }
  return { weights, focus, elements: els };
}
