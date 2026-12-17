/* [Opus] Explore-step drivers for grade-9 lessons that the generic random explorer (explore-auto.js) cannot finish
 * (lessons not already in drivers-89.js). Same rules as drivers-89.js: REAL input only (clicks on the widget's buttons,
 * click + arrow keys on its sliders), never a task checkbox, never widget code; each driver ends by waiting until every
 * auto task of the lesson is ticked by the widget itself. vp is 'desktop' | 'phone'. Loaded by tests/e2e/grade89.js.
 */
'use strict';

const EX = '.step-body[data-step="explore"] ';
const W = EX + '[data-widget] ';
const checked = (page, id) => page.locator('[data-task="' + id + '"]').isChecked();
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
/** Tap the widget button whose (Vietnamese) label contains text (a string or a RegExp). */
const btn = (page, text) => page.locator(W + 'button', { hasText: text }).first().click();
async function btns(page, texts) { for (const t of texts) await btn(page, t); }
/** Tap every button of the widget once, in page order. */
async function allButtons(page) {
  const n = await page.locator(W + 'button').count();
  for (let i = 0; i < n; i++) await page.locator(W + 'button').nth(i).click();
}
/** Move the i-th slider of the widget like a child: tap it, then a few arrow-key steps. */
async function slide(page, i, key, n) {
  const s = page.locator(W + 'input[type="range"]').nth(i);
  await s.click();
  for (let k = 0; k < (n || 2); k++) await s.press(key || 'ArrowRight');
}

const D = {};

D['m9-sample-space'] = async function (page) {
  await btns(page, ['Tổng hai mặt bằng 7', 'Hai mặt cùng số chấm']);
  await waitAll(page, 'm9-sample-space', ['pick-sum7', 'pick-other']);
};

D['m9-cyclic-quad'] = async function (page) {
  await btns(page, ['D nằm trong (O)', 'D nằm ngoài (O)', 'D nằm trên (O)']);
  await waitAll(page, 'm9-cyclic-quad', ['hit-in', 'hit-out']);
};

D['m9-regular-polygons'] = async function (page) {
  await btn(page, /^\s*144°\s*$/);
  await btn(page, 'Chiều:');            // clockwise -> counterclockwise
  await btn(page, /^\s*72°\s*$/);
  await waitAll(page, 'm9-regular-polygons', ['hit-144', 'flip-dir']);
};

D['m9-cylinder-cone'] = async function (page) {
  await slide(page, 0, 'ArrowRight', 2);   // radius r
  await slide(page, 1, 'ArrowRight', 2);   // height h
  await waitAll(page, 'm9-cylinder-cone', ['change-r', 'change-h']);
};

D['m9-sphere'] = async function (page) {
  await slide(page, 0, 'ArrowRight', 1);   // radius R
  await btn(page, 'Gấp 2 (R = 6)');
  await waitAll(page, 'm9-sphere', ['drag-r', 'hit-double']);
};

D['c9-ethanol'] = async function (page) {
  await slide(page, 0, 'ArrowRight', 3);   // pure ethanol volume up -> degree changes, stays in 60–85 %
  await waitAll(page, 'c9-ethanol', ['c9et-t1', 'c9et-t2']);
};

D['c9-acetic-acid'] = async function (page) {
  await allButtons(page);                  // litmus, metal, base, salt … one test after another
  await waitAll(page, 'c9-acetic-acid', ['c9aa-t1', 'c9aa-t2']);
};

D['c9-lipid-sugars'] = async function (page) {
  // silver mirror with glucose and with sucrose, then sucrose hydrolysis with acid
  await btns(page, ['Glucose', 'AgNO₃', 'Saccharose', 'acid']);
  await waitAll(page, 'c9-lipid-sugars', ['c9ls-t1', 'c9ls-t2']);
};

D['c9-starch-protein'] = async function (page) {
  await allButtons(page);                  // starchy foods turn blue, the others do not
  await waitAll(page, 'c9-starch-protein', ['c9sp-t1', 'c9sp-t2']);
};

D['b9-sex-linkage'] = async function (page) {
  await btns(page, ['22A + X', '22A + Y', 'Xem đủ 4 tổ hợp']);
  await waitAll(page, 'b9-sex-linkage', ['b9sl-t1', 'b9sl-t2', 'b9sl-t3']);
};

D['b9-chromosome-mutation'] = async function (page) {
  await btns(page, ['Lặp đoạn', 'Mất đoạn', 'Đảo đoạn', 'Chuyển đoạn']);
  await waitAll(page, 'b9-chromosome-mutation', ['b9cm-t1', 'b9cm-t2', 'b9cm-t3']);
};

D['b9-evolution'] = async function (page) {
  await btns(page, ['Vỏ cây sẫm', 'Theo dõi bướm sẫm', 'Vỏ cây sáng']);   // mismatch, then dark moth on dark bark
  await waitAll(page, 'b9-evolution', ['b9ev-t1', 'b9ev-t2', 'b9ev-t3']);
};

D['b9-human-genetics'] = async function (page) {
  await btns(page, ['Họ hàng xa', 'Trong phạm vi 3 đời', 'Không cùng huyết thống']);
  await waitAll(page, 'b9-human-genetics', ['b9hg-t1', 'b9hg-t2', 'b9hg-t3']);
};

module.exports = D;
