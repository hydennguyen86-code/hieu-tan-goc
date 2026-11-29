/* [Sonnet-E2E] Explore-step drivers: real pointer/click/slider input on each lesson's widget.
 * Re-assembled from the per-package drivers (read-only reuse). Each driver takes (page, vp) and throws when its own expectation fails. */
'use strict';
const assert = require('assert');
const path = require('path');
const L = require('../../tests/e2e/lib');
const OUT = __dirname;
async function shot(page, name) {
  const tag = await page.addStyleTag({ content: '.header{position:static!important}.toasts{display:none!important}' });
  await page.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true });
  await tag.evaluate((el) => el.remove());
}
const checked = (page, id) => page.locator('[data-task="' + id + '"]').isChecked();
async function waitTask(page, id, ms) { for (let i = 0; i < (ms || 8000) / 100; i++) { if (await checked(page, id)) return; await page.waitForTimeout(100); } throw new Error('auto task "' + id + '" never ticked'); }
const setRange = (page, role, v) => page.evaluate(([r, val]) => { const s = document.querySelector('[data-role="' + r + '"]'); s.value = val; s.dispatchEvent(new Event('input', { bubbles: true })); }, [role, v]);
const pick = (page, role, value) => page.click('[data-role="' + role + '"] [data-value="' + value + '"]');
const helpers = { shot, checked, waitTask, setRange, pick };
const D = {};
D['p7-speed'] = async function (page, vp) {
  const setRange = (role, v) => page.evaluate(([r, val]) => { const s = document.querySelector('[data-role="' + r + '"]'); s.value = val; s.dispatchEvent(new Event('input', { bubbles: true })); }, [role, v]);
  const pick = (role, value) => page.click('[data-role="' + role + '"] [data-value="' + value + '"]');
  // tie: A 10 m/s from 0 s (12 s), B 12 m/s from 2 s (2 + 10 = 12 s)
  await setRange('speed-a', 10); await setRange('speed-b', 12); await pick('delay-b', 2);
  await page.click('[data-role="run"]');
  await waitTask(page, 'run'); await waitTask(page, 'tie');
  const m1 = await page.locator('[data-role="msg"]').innerText();
  if (!/CÙNG LÚC|TOGETHER/.test(m1)) throw new Error('tie message missing: ' + m1);
  // flat: rest for A
  await pick('rest-a', 3); await page.click('[data-role="run"]');
  await waitTask(page, 'flat');
  // read: puzzle mode, guess from graph
  await page.click('[data-role="mystery"]');
  await page.waitForSelector('[data-role="guess"].on', { timeout: 30000 });
  await page.click('[data-role="guess"] [data-value="a"]');
  if (!(await page.locator('[data-task="read"]').isChecked())) await page.click('[data-role="guess"] [data-value="b"]');
  await waitTask(page, 'read', 3000);
};
D['p7-braking'] = async function (page) {
  const pick = (role, value) => page.click('[data-role="' + role + '"] [data-value="' + value + '"]');
  const goAndWait = async () => {
    const n = await page.locator('.bk-log li').count();
    await page.click('[data-role="go"]');
    await page.waitForFunction((k) => document.querySelectorAll('.bk-log li').length > k, n, { timeout: 20000 });
  };
  await pick('road', 'wet'); await pick('react', '1');
  await pick('speed', '50'); await goAndWait();
  const ok = await page.locator('[data-role="msg"]').innerText();
  if (!/Dừng kịp|Stopped in time/.test(ok)) throw new Error('50 km/h wet should stop: ' + ok);
  await pick('speed', '60'); await goAndWait();
  const bad = await page.locator('[data-role="msg"]').innerText();
  if (!/Không dừng kịp|Too late/.test(bad)) throw new Error('60 km/h wet should not stop: ' + bad);
  await waitTask(page, 'wet-max', 2000);
  await pick('speed', '30'); await goAndWait(); await waitTask(page, 'double', 2000);
  await pick('road', 'dry'); await pick('speed', '60'); await goAndWait(); await waitTask(page, 'wet', 2000);
  await pick('react', '2'); await goAndWait(); await waitTask(page, 'phone', 2000);
};
D['p7-sound'] = async function (page, vp) {
  const w = page.locator('[data-widget="p7-sound/air-row"]');
  await w.scrollIntoViewIfNeeded();
  await page.click('[data-role="sound"]');           // real tone on (quiet) ...
  await page.click('[data-role="play"]');
  await waitTask(page, 'reach');
  await page.click('[data-role="sound"]');           // ... and off again
  await page.click('[data-role="amp"] [data-value="large"]');
  await page.click('[data-role="freq"] [data-value="high"]');
  await waitTask(page, 'stay'); await waitTask(page, 'loud'); await waitTask(page, 'pitch');
  assert.match(await page.locator('[data-role="msg"]').innerText(), /nghe thấy|hears/);
  await page.click('[data-role="air"]');
  await waitTask(page, 'vacuum', 6000);
  assert.match(await page.locator('[data-role="msg"]').innerText(), /Chân không|Vacuum/);
};
D['p7-reflection'] = async function (page, vp) {
  const w = page.locator('[data-widget="p7-reflection/mirror-lab"]');
  await w.scrollIntoViewIfNeeded();
  const setRange = (role, v) => helpers.setRange(page, role, v);
  // real pointer drag of the laser handle towards a grazing position
  const box = await page.locator('[data-role="laser"] circle').boundingBox();
  const svgBox = await page.locator('[data-widget="p7-reflection/mirror-lab"] svg').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(svgBox.x + svgBox.width * 0.06, svgBox.y + svgBox.height * 0.78, { steps: 8 });
  await page.mouse.up();
  const after = +(await page.locator('[data-role="angle"]').inputValue());
  assert.ok(after >= 70, 'drag changed the angle (got ' + after + ')');
  await waitTask(page, 'graze', 3000);
  await setRange('angle', 10); await setRange('angle', 40);
  await waitTask(page, 'equal', 3000);
  await page.click('[data-role="mode"] [data-value="rough"]');
  await waitTask(page, 'rough', 3000);
  await page.click('[data-role="surface"] [data-value="smooth"]');
  await page.click('[data-role="mode"] [data-value="image"]');
  await setRange('dist', 0.8); await setRange('dist', 2.2);
  await waitTask(page, 'image', 3000);
  await page.click('[data-role="screen"]');
  await waitTask(page, 'screen', 3000);
  assert.match(await page.locator('[data-role="msg"]').innerText(), /ảnh ảo|virtual/);
};
D['c7-atom'] = async function (page) {
  const press = async (role, times) => { for (let i = 0; i < (times || 1); i++) await page.click('[data-role="' + role + '"]'); };
  const readout = page.locator('.wk-readout');
  assert.equal(await readout.getAttribute('data-element'), 'H');
  await press('reset');
  await press('p-add', 6);                       // 1 -> 2 protons already changes hydrogen into helium
  await waitTask(page, 'proton');
  await press('n-add', 6); await press('e-add', 6);
  await waitTask(page, 'carbon');
  assert.equal(await readout.getAttribute('data-element'), 'C');
  assert.equal(await readout.getAttribute('data-charge'), '0');
  await press('n-add'); await waitTask(page, 'neutron');
  assert.equal(await readout.getAttribute('data-element'), 'C');
  await press('e-add'); await waitTask(page, 'ion');
  assert.equal(await readout.getAttribute('data-element'), 'C');
  assert.equal(await readout.getAttribute('data-charge'), '-1');
  assert.match(await page.locator('[data-role="msg"]').innerText(), /Chưa trung hoà|Not neutral/);
  await press('e-add', 3);                       // 10 electrons: second shell full
  await waitTask(page, 'shell2');
  await press('p-add', 4);                        // neon, neutral again
  assert.equal(await readout.getAttribute('data-element'), 'Ne');
  assert.equal(await readout.getAttribute('data-charge'), '0');
};
D['c7-elements'] = async function (page) {
  const cell = (z) => page.locator('[data-role="cell"][data-z="' + z + '"]');
  await cell(11).click(); await cell(12).click(); await cell(19).click();
  await waitTask(page, 'open'); await waitTask(page, 'family');
  await page.click('[data-role="color"] [data-value="shells"]'); await waitTask(page, 'shells');
  await page.click('[data-role="color"] [data-value="outer"]'); await waitTask(page, 'outer');
  for (let k = 0; k < 3; k++) {
    await page.click('[data-role="mystery"]');
    const ans = +(await page.locator('[data-role="panel"]').getAttribute('data-answer'));
    assert.ok(ans >= 1 && ans <= 20);
    if (k === 0) {
      const wrong = ans === 1 ? 3 : 1;
      await cell(wrong).click();
      assert.match(await page.locator('[data-role="msg"]').innerText(), /sai|wrong|Đúng hàng|Right row/);
    }
    await cell(ans).click();
  }
  await waitTask(page, 'mystery');
  await page.click('[data-role="color"] [data-value="kind"]');
  await cell(2).click();
};
const pickR = pick;
D['c7-molecules'] = async function (page) {
  // noble gas refuses
  await pick(page, 'case', 'ne');
  await page.click('[data-role="give"][data-edge="0"][data-dir="ab"]');
  assert.match(await page.locator('[data-role="msg"]').innerText(), /khí hiếm|noble/);
  await waitTask(page, 'noble');
  // NaCl: wrong way first, then right way
  await pick(page, 'case', 'nacl');
  await page.click('[data-role="give"][data-edge="0"][data-dir="ba"]');
  assert.match(await page.locator('[data-role="msg"]').innerText(), /kim loại|metal/);
  await page.click('[data-role="give"][data-edge="0"][data-dir="ab"]');
  await waitTask(page, 'ionic');
  assert.match(await page.locator('[data-role="done"]').innerText(), /58,5|58\.5/);
  // MgO: two electrons
  await pick(page, 'case', 'mgo');
  await page.click('[data-role="give"][data-edge="0"][data-dir="ab"]');
  assert.equal(await page.locator('[data-role="done"]').isVisible(), false);
  await page.click('[data-role="give"][data-edge="0"][data-dir="ab"]');
  await waitTask(page, 'mgo');
  // H2O: giving is refused, sharing works
  await pick(page, 'case', 'h2o');
  await page.click('[data-role="give"][data-edge="0"][data-dir="ab"]');
  assert.match(await page.locator('[data-role="msg"]').innerText(), /phi kim|non-metal/);
  await pick(page, 'mode', 'share');
  await page.click('[data-role="share"][data-edge="0"]');
  await page.click('[data-role="share"][data-edge="1"]');
  await waitTask(page, 'covalent');
  // H2 by a real pointer drag of an electron into the shared zone
  await pick(page, 'case', 'h2');
  const e = page.locator('[data-role="e-0"]').first();
  await e.scrollIntoViewIfNeeded();
  const eb = await e.boundingBox();
  const a0 = await page.locator('[data-atom="0"] circle').last().boundingBox();
  const a1 = await page.locator('[data-atom="1"] circle').last().boundingBox();
  const mid = { x: (a0.x + a0.width / 2 + a1.x + a1.width / 2) / 2, y: (a0.y + a0.height / 2 + a1.y + a1.height / 2) / 2 };
  await page.mouse.move(eb.x + eb.width / 2, eb.y + eb.height / 2);
  await page.mouse.down();
  await page.mouse.move(mid.x, mid.y, { steps: 8 });
  await page.mouse.up();
  await page.locator('[data-role="done"]').waitFor({ state: 'visible' });
  assert.match(await page.locator('[data-role="done"]').innerText(), /H₂/);
  // N2 needs three pairs; a fourth is refused
  await pick(page, 'case', 'n2');
  for (let i = 0; i < 3; i++) await page.click('[data-role="share"][data-edge="0"]');
  await waitTask(page, 'multiple');
  await page.click('[data-role="share"][data-edge="0"]');
  assert.match(await page.locator('[data-role="msg"]').innerText(), /vượt|overfill/);
  // leave CO2 finished for the screenshot
  await pick(page, 'case', 'co2');
  for (let i = 0; i < 2; i++) await page.click('[data-role="share"][data-edge="0"]');
  for (let i = 0; i < 2; i++) await page.click('[data-role="share"][data-edge="1"]');
  await page.locator('[data-role="done"]').waitFor({ state: 'visible' });
};
D['c7-valence'] = async function (page) {
  const formula = () => page.locator('[data-role="formula"]').innerText();
  await pick(page, 'case', 'ho');
  assert.match(await page.locator('[data-role="result"]').innerText(), /thừa|free/);
  await page.click('[data-role="plus-a"]');
  assert.equal(await formula(), 'H₂O');
  await waitTask(page, 'water');
  await pick(page, 'case', 'co');
  await page.click('[data-role="plus-b"]');
  assert.equal(await formula(), 'CO₂');
  await waitTask(page, 'co2');
  await page.click('[data-role="plus-a"]'); await page.click('[data-role="plus-b"]'); await page.click('[data-role="plus-b"]');
  assert.match(await page.locator('[data-role="result"]').innerText(), /C₂O₄/);
  assert.equal(await formula(), 'CO₂');
  await waitTask(page, 'reduce');
  await pick(page, 'case', 'alo');
  await page.click('[data-role="plus-a"]'); await page.click('[data-role="plus-b"]'); await page.click('[data-role="plus-b"]');
  assert.equal(await formula(), 'Al₂O₃');
  await waitTask(page, 'al2o3');
  await pick(page, 'case', 'feo');
  await page.click('[data-role="plus-a"]'); await page.click('[data-role="plus-b"]'); await page.click('[data-role="plus-b"]');
  assert.equal(await formula(), 'Fe₂O₃');
  await pick(page, 'fe-valence', '2');
  assert.equal(await formula(), 'FeO');
  await waitTask(page, 'iron');
  await pick(page, 'case', 'alo');
  await page.click('[data-role="plus-a"]'); await page.click('[data-role="plus-b"]'); await page.click('[data-role="plus-b"]');
};
D['m7-angles'] = async function (page) {
  assert.equal(await checked(page, 'sum'), false);
  await setRange(page, 'angle', 30); await setRange(page, 'angle', 90); await waitTask(page, 'right');
  await setRange(page, 'angle', 130);
  await pick(page, 'adjpair', 2);
  assert.match(await page.locator('[data-role="sumline"]').textContent(), /= 180°/);
  await waitTask(page, 'sum');
  // real pointer drag on the handle: from its position towards the upper right
  await page.evaluate(() => document.querySelector('[data-role="handle"]').scrollIntoView({ block: 'center' }));
  const h = await page.locator('[data-role="handle"]').boundingBox();
  await page.mouse.move(h.x + h.width / 2, h.y + h.height / 2); await page.mouse.down();
  await page.mouse.move(h.x + h.width / 2 + 60, h.y + h.height / 2 - 5, { steps: 6 }); await page.mouse.up();
  const v = await page.locator('[data-role="angle"]').inputValue(); assert.ok(+v !== 130, 'drag changed the angle');
  await setRange(page, 'angle', 50);
  await page.click('[data-role="spin"]'); await waitTask(page, 'spin');
  assert.match(await page.locator('[data-role="msg"]').textContent(), /nửa vòng|half-turn/);
  // challenge
  await page.click('[data-role="guess-start"]');
  const target = +(await page.locator('[data-role="guess-box"]').getAttribute('data-target'));
  await page.fill('[data-role="guess-boc"]', String(target)); await page.fill('[data-role="guess-cod"]', String(180 - target)); await page.fill('[data-role="guess-doa"]', String(target));
  await page.click('[data-role="guess-check"]');
  assert.equal(await checked(page, 'predict'), false, 'wrong guess must not tick');
  await page.fill('[data-role="guess-boc"]', String(180 - target)); await page.fill('[data-role="guess-cod"]', String(target)); await page.fill('[data-role="guess-doa"]', String(180 - target));
  await page.click('[data-role="guess-check"]'); await waitTask(page, 'predict');
  await page.click('[data-role="guess-stop"]');
  await setRange(page, 'angle', 40);
};
D['m7-parallel'] = (page) => require('./explore-parallel')(page, helpers);
D['m3-mul-div'] = require('./explore-mul-div')(helpers);
D['m3-fractions'] = require('./explore-fractions')(helpers);
D['m3-perimeter-area'] = require('./explore-perimeter')(helpers);
D['s3-plant-parts'] = async function (page) {
  for (const t of ['parts', 'dark', 'dry', 'cut']) assert.equal(await checked(page, t), false, t + ' must start unticked');
  // click two parts straight on the drawing (real pointer), the rest through the big buttons
  await page.locator('g[data-part="leaf"] path').first().click({ force: true });
  assert.match(await page.locator('[data-role="partinfo"]').textContent(), /thức ăn/);
  await page.locator('g[data-part="flower"] circle').first().click({ force: true });
  for (const id of ['root', 'stem', 'fruit']) await pick(page, 'part', id);
  await waitTask(page, 'parts');
  await pick(page, 'light', 'off'); assert.equal(await page.locator('[data-role="msg"]').getAttribute('data-key'), 'dark');
  await waitTask(page, 'dark'); await pick(page, 'light', 'on');
  await pick(page, 'water', 'off'); assert.equal(await page.locator('[data-role="msg"]').getAttribute('data-key'), 'dry');
  await waitTask(page, 'dry'); await pick(page, 'water', 'on');
  await pick(page, 'roots', 'off'); assert.equal(await page.locator('[data-role="msg"]').getAttribute('data-key'), 'cut');
  await waitTask(page, 'cut');
  await page.evaluate(() => document.querySelector('[data-role="roots"]').scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(900); // let the leaves droop for the "after" picture
  await pick(page, 'roots', 'on');
  assert.equal(await page.locator('[data-role="msg"]').getAttribute('data-key'), 'healthy');
};
D['s3-day-night'] = async function (page) {
  for (const t of ['sunrise', 'midnight', 'turn', 'both']) assert.equal(await checked(page, t), false, t + ' must start unticked');
  assert.match(await page.locator('[data-role="both"]').textContent(), /KHÔNG/);
  await pick(page, 'jump', '6'); await waitTask(page, 'sunrise');
  assert.match(await page.locator('[data-role="readout"]').textContent(), /06:00/);
  await pick(page, 'jump', '12');
  assert.match(await page.locator('[data-role="msg"]').textContent(), /ban ngày/);
  await pick(page, 'jump', '0'); await waitTask(page, 'midnight');
  assert.match(await page.locator('[data-role="msg"]').textContent(), /ban đêm/);
  // real pointer drag on the globe: counter-clockwise from the right rim up over the top
  await page.evaluate(() => document.querySelector('[data-role="earth"]').scrollIntoView({ block: 'center' }));
  const box = await page.locator('[data-role="earth"]').boundingBox();
  const cx = box.x + box.width / 2, cy = box.y + box.height / 2, r = box.width * 0.4;
  const before = await page.locator('[data-role="angle"]').inputValue();
  await page.mouse.move(cx + r, cy); await page.mouse.down();
  for (let a = 0; a <= 100; a += 10) await page.mouse.move(cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180));
  await page.mouse.up();
  assert.notEqual(await page.locator('[data-role="angle"]').inputValue(), before, 'dragging the globe turns it');
  // auto spin
  await page.click('[data-role="spin"]'); await page.waitForTimeout(500); await page.click('[data-role="spin"]');
  // two passes of the slider in steps of 30 degrees: a full turn and many hours
  for (let pass = 0; pass < 2; pass++) { for (let a = 0; a < 360; a += 30) await setRange(page, 'angle', a); }
  await setRange(page, 'angle', 0);
  await waitTask(page, 'turn'); await waitTask(page, 'both');
  await pick(page, 'jump', '12');
  await page.evaluate(() => document.querySelector('[data-role="jump"]').scrollIntoView({ block: 'center' }));
  await pick(page, 'jump', '6');
};
D['p7-friction'] = async function (page) {
  const setPull = (v) => setRange(page, 'pull', v);
  await setPull(2); await waitTask(page, 'hold');
  await setPull(4); await waitTask(page, 'slip');
  await pick(page, 'mass', 2); await setPull(7); await waitTask(page, 'compare');
  await pick(page, 'upright', 'true'); await setPull(7); await waitTask(page, 'area');
  await pick(page, 'wheels', 'true'); await setPull(1); await waitTask(page, 'wheels');
  await page.click('[data-role="stop"]');
};
D['p7-magnet'] = async (page) => {
    const click = (role, value) => page.locator('button[data-role="' + role + '"][data-value="' + value + '"]').click();
    await click('flip-pole', 'flip');
    await click('gap', 'near');
    await click('mode', 'field');
    const probes = page.locator('button[data-role="probe"]');
    for (let i = 0; i < 3; i++) await probes.nth(i).click();
    await click('flip-field', 'flip');
  };
D['p7-sound-reflection'] = async (page) => {
    await page.locator('[data-role="echo-distance"][data-value="30"]').click();
    await page.locator('[data-role="echo-surface"][data-value="panel"]').click();
  };
D['p7-light-shadow'] = async (page) => {
    await page.locator('[data-role="light-source"][data-value="wide"]').click();
    await page.locator('[data-role="shadow-screen"][data-value="near"]').click();
  };
D['m3-data-tables'] = async (page) => {
    for (const [fruit, time] of [['apple', 0], ['banana', 0], ['banana', 1]]) {
      await page.locator('[data-role="data-cell"][data-fruit="' + fruit + '"][data-time="' + time + '"]').click();
    }
    await page.locator('[data-role="data-total"][data-time="1"]').click();
  };
module.exports = D;
