/* [Claude] Explore-step drivers for four grade-5 maths lessons whose widgets ask the child to predict first.
 * Same rules and helpers as drivers-89.js: real clicks only, it never sets a task checkbox and never calls widget code.
 * grade89.js loads every drivers-*.js file by itself (run it with --grade=5).
 */
'use strict';

const EX = '.step-body[data-step="explore"] ';
const checked = (page, id) => page.locator('[data-task="' + id + '"]').isChecked();
async function waitTask(page, id, ms) {
  for (let i = 0; i < (ms || 8000) / 100; i++) { if (await checked(page, id)) return; await page.waitForTimeout(100); }
  throw new Error('auto task "' + id + '" never ticked');
}
/** Wait (up to ~8 s in all) for every listed auto task; one error naming all the missing ones. */
async function waitAll(page, lesson, ids, ms) {
  const end = Date.now() + (ms || 8000);
  let missing = ids;
  while (Date.now() < end) {
    missing = [];
    for (const id of ids) if (!(await checked(page, id))) missing.push(id);
    if (!missing.length) return;
    await page.waitForTimeout(100);
  }
  throw new Error(lesson + ': auto task(s) never ticked by the widget: ' + missing.join(', '));
}
/** Click an element inside the explore step (Playwright scrolls it into view first). */
const tap = (page, sel) => page.locator(EX + sel).first().click();
const pick = (page, role, value) => tap(page, '[data-role="' + role + '"] [data-value="' + value + '"]');
async function taps(page, sel, n) { for (let i = 0; i < n; i++) await tap(page, sel); }
const D = {};

// Only the first guess of a case counts. Multiply: 40 min x 4 = 160 min, 2 hours; divide: 5 h into 4 parts, 15 min more each
D['m5-time-calc'] = async function (page) {
  await tap(page, '[data-mode="mul"]');
  await taps(page, '[data-act="m-plus"]', 2);
  await tap(page, '[data-factor="4"]');
  await tap(page, '[data-guess="2"]');
  await waitTask(page, 't-mul-carry');
  await tap(page, '[data-mode="div"]');
  await tap(page, '[data-total="300"]');
  await tap(page, '[data-div="4"]');
  await tap(page, '[data-guess="15"]');
  await waitAll(page, 'm5-time-calc', ['t-mul-carry', 't-div-rem']);
};

// Opens at 1 : 4. Build 2 : 5, then the first guess of 1 part for gap 30 and for gap 42 has to be right
D['m5-difference-ratio'] = async function (page) {
  await tap(page, '[data-act="small-plus"]');
  await tap(page, '[data-act="big-plus"]');
  await tap(page, '[data-diff="30"]');
  await tap(page, '[data-guess="10"]');
  await waitTask(page, 't-build-2-5');
  await tap(page, '[data-diff="42"]');
  await tap(page, '[data-guess="14"]');
  await waitAll(page, 'm5-difference-ratio', ['t-build-2-5', 't-change-diff']);
};

// Fix 12 × 300 with DEL; guess 5 + 3 × 4 right at the first try on both machines (32, then 17); type a calculation, then AC
D['m5-calculator'] = async function (page) {
  const keys = async (list) => { for (const k of list) await tap(page, '[data-key="' + k + '"]'); };
  await keys(['DEL', '=']);
  await waitTask(page, 't-fix-del');
  await tap(page, '[data-preset="guess"]');
  await tap(page, '[data-guess="1"]');
  await tap(page, '[data-mode="sci"]');
  await tap(page, '[data-guess="0"]');
  await waitTask(page, 't-switch-mode');
  await keys(['7', '+', '8', 'AC']);
  await waitAll(page, 'm5-calculator', ['t-fix-del', 't-switch-mode', 't-clear-ac']);
};

// Start 65 km apart. Towards each other for 2 h: 15 km (second button); following for 2 h: 55 km (first button). Only the first guess counts
D['m5-speed'] = async function (page) {
  await tap(page, '[data-dir="meet"]');
  await tap(page, '[data-hours="2"]');
  await tap(page, '[data-guess="1"]');
  await waitTask(page, 'longer');
  await tap(page, '[data-dir="follow"]');
  await tap(page, '[data-guess="0"]');
  await waitAll(page, 'm5-speed', ['longer', 'follow']);
};

module.exports = D;
