/* Generic explorer for an explore-step widget, used when a lesson has no scripted driver (scratchpad/sonnet-e2e/drivers.js).
 * It only uses real input on the page: mouse clicks on buttons / choice chips / clickable SVG parts, keyboard on sliders
 * (focus + Arrow/Home/End) and selectOption on <select>. It walks the controls in a fixed, seeded order until every
 * auto task of the lesson is ticked or the action budget runs out, and returns what it reached:
 *   { actions, ticked: [task ids ticked by the widget itself], missing: [auto task ids never ticked], kinds: {button, range, select, svg} }
 * It never ticks a task checkbox itself (runLesson does that afterwards for the manual tasks).
 */
'use strict';

/** Mark every usable control inside the explore step with data-e2e-i and describe it. */
const LIST = () => {
  const body = document.querySelector('.step-body[data-step="explore"]');
  if (!body) return [];
  const root = body.querySelector('[data-widget]') || body;
  const vis = (el) => { const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.pointerEvents !== 'none'; };
  root.querySelectorAll('[data-e2e-i]').forEach((el) => el.removeAttribute('data-e2e-i'));
  const out = [];
  const seen = new Set();
  const add = (el, kind) => {
    if (seen.has(el) || !vis(el)) return;
    if (el.closest('[data-task]') || el.matches('[data-task]') || el.closest('.tasks') || el.closest('label.task')) return;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') return;
    seen.add(el);
    el.setAttribute('data-e2e-i', String(out.length));
    const label = (el.getAttribute('data-role') || '') + ':' + (el.getAttribute('data-value') || el.getAttribute('aria-label') || (el.textContent || '').trim().slice(0, 24));
    const o = { i: out.length, kind, label };
    if (kind === 'range') { o.min = +el.min || 0; o.max = el.max === '' ? 100 : +el.max; o.step = el.step === 'any' ? 1 : (+el.step || 1); }
    if (kind === 'select') o.values = [...el.options].map((x) => x.value);
    out.push(o);
  };
  root.querySelectorAll('input[type="range"]').forEach((el) => add(el, 'range'));
  root.querySelectorAll('select').forEach((el) => add(el, 'select'));
  root.querySelectorAll('button, [role="button"], [data-value], [data-role][tabindex]').forEach((el) => { if (!el.matches('input, select')) add(el, el.closest('svg') ? 'svg' : 'button'); });
  /* clickable SVG parts that are not buttons (cursor: pointer) */
  root.querySelectorAll('svg [data-role], svg [data-id], svg g[style*="cursor"], svg [class*="hit"]').forEach((el) => {
    if (getComputedStyle(el).cursor === 'pointer') add(el, 'svg');
  });
  return out;
};

const TICKED = (ids) => ids.filter((id) => { const c = document.querySelector('[data-task="' + id + '"]'); return c && c.checked; });

/** Small deterministic PRNG so a failing run can be replayed. */
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

async function autoExplore(page, lesson, opts) {
  opts = opts || {};
  const auto = lesson.steps.explore.tasks.filter((t) => t.auto).map((t) => t.id);
  const budget = opts.budget || 160;
  const rand = rng(opts.seed || 7);
  const kinds = { button: 0, range: 0, select: 0, svg: 0 };
  const used = new Map();   // label -> times used, to prefer controls not tried yet
  let actions = 0, ticked = await page.evaluate(TICKED, auto);
  for (; actions < budget && ticked.length < auto.length; actions++) {
    const list = await page.evaluate(LIST);
    if (!list.length) break;
    /* least-used first, ties broken by the seeded PRNG */
    const least = Math.min(...list.map((c) => used.get(c.label) || 0));
    const pool = list.filter((c) => (used.get(c.label) || 0) === least);
    const c = pool[Math.floor(rand() * pool.length)];
    used.set(c.label, (used.get(c.label) || 0) + 1);
    const sel = '.step-body[data-step="explore"] [data-e2e-i="' + c.i + '"]';
    try {
      if (c.kind === 'range') {
        const el = page.locator(sel);
        await el.focus();
        const r = rand();
        if (r < 0.25) await page.keyboard.press('Home');
        else if (r < 0.5) await page.keyboard.press('End');
        else { const n = 1 + Math.floor(rand() * Math.max(1, Math.min(12, (c.max - c.min) / c.step))); for (let k = 0; k < n; k++) await page.keyboard.press(rand() < 0.5 ? 'ArrowRight' : 'ArrowLeft'); }
      } else if (c.kind === 'select') {
        await page.selectOption(sel, c.values[Math.floor(rand() * c.values.length)]);
      } else {
        await page.locator(sel).click({ timeout: 2000 });
      }
      kinds[c.kind]++;
    } catch (e) { /* the control went away between listing and clicking: list again */ }
    await page.waitForTimeout(opts.pause || 60);
    ticked = await page.evaluate(TICKED, auto);
  }
  /* animations: give timed tasks a moment to land */
  if (ticked.length < auto.length) { await page.waitForTimeout(1500); ticked = await page.evaluate(TICKED, auto); }
  return { actions, ticked, missing: auto.filter((id) => !ticked.includes(id)), kinds };
}

module.exports = { autoExplore };
