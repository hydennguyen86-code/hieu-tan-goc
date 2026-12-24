/* [Opus] Explore-step drivers for the grade-7 lessons that the generic random explorer (explore-auto.js) or the older
 * sonnet drivers (scratchpad/sonnet-e2e/drivers.js) cannot finish. Loaded by tests/e2e/grade89.js after those, so a key
 * here overrides an older driver for the same lesson.
 * Each driver D[id] = async (page, vp) plays the widget like a child, with REAL input only (clicks and taps on buttons
 * and SVG parts, mouse drags, keyboard on sliders, selectOption); it never sets a task checkbox and never calls widget
 * code. Reading the DOM (positions, text, the widget's pure model) to decide where to click is fine. At the end it waits
 * until every auto task of the lesson is ticked by the widget itself and throws a clear error otherwise.
 * Style follows tests/e2e/drivers-89.js. vp is 'desktop' | 'phone'.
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

/* ---- SVG pointer helpers (as in drivers-89.js). Geometry (viewBox -> screen) is read from the page; every action is a
 * real mouse event at that screen point. The point must be the topmost element there, else it is reported. ---- */
/** Scroll an explore-step SVG to the middle of the screen (as a child would) and return it. */
async function svgOf(page, sel) {
  const loc = page.locator(EX + sel).first();
  await loc.waitFor({ state: 'visible' });
  await loc.evaluate((s) => s.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(50);
  return loc;
}
/** Screen point of viewBox point (x, y) of svg; throws if something else covers it or it is off-screen. */
async function svgXY(svg, x, y, what) {
  const r = await svg.evaluate((s, p) => {
    const m = s.getScreenCTM(), sx = m.a * p.x + m.c * p.y + m.e, sy = m.b * p.x + m.d * p.y + m.f;
    const top = document.elementFromPoint(sx, sy);
    return { x: sx, y: sy, inside: !!top && (top === s || s.contains(top)), vw: innerWidth, vh: innerHeight };
  }, { x, y });
  if (r.x < 0 || r.y < 0 || r.x > r.vw || r.y > r.vh) throw new Error((what || 'point') + ' is off-screen at ' + Math.round(r.x) + ',' + Math.round(r.y));
  if (!r.inside) throw new Error((what || 'point') + ' is covered by another element at ' + Math.round(r.x) + ',' + Math.round(r.y));
  return r;
}
async function svgTap(page, svg, x, y, what) { const p = await svgXY(svg, x, y, what); await page.mouse.click(p.x, p.y); }
async function svgDrag(page, svg, from, to, what) {
  const a = await svgXY(svg, from.x, from.y, what), b = await svgXY(svg, to.x, to.y, what + ' target');
  await page.mouse.move(a.x, a.y); await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 12 }); await page.mouse.up();
}
/** Range input: tap its thumb, then arrow keys until it shows `target` (each key press is a real input event). */
async function slideTo(page, range, target) {
  if (typeof range === 'string') range = page.locator(EX + range).first();
  await range.scrollIntoViewIfNeeded();
  const f = await range.evaluate((r) => (r.value - r.min) / (r.max - r.min));
  const box = await range.boundingBox();
  await page.mouse.click(box.x + 8 + f * (box.width - 16), box.y + box.height / 2);
  for (let k = 0; k < 400; k++) {
    const v = +(await range.inputValue());
    if (Math.abs(v - target) < 1e-9) return;
    await range.press(v < target ? 'ArrowRight' : 'ArrowLeft');
  }
  throw new Error('slider never reached ' + target);
}

/** Sorting game with an "n/total" score: for each card try the answer buttons until the score goes up, then "next". */
async function sortScore(page, answers, lesson) {
  const score = async () => { const m = /(\d+)\s*\/\s*(\d+)/.exec(await page.locator(EX + '[data-role="score"]').first().innerText()); return { n: +m[1], total: +m[2] }; };
  let { n, total } = await score();
  for (let guard = 0; n < total && guard < total * 3; guard++) {
    for (const a of answers) {
      await tap(page, '[data-role="' + a + '"]');
      const now = (await score()).n;
      if (now > n) { n = now; break; }
    }
    if (n < total) await tap(page, '[data-role="next"]');
  }
  if (n < total) throw new Error(lesson + ': sorting stuck at ' + n + '/' + total);
}

const D = {};

/* Probability: bag -> "Draw once" x3 then "Draw 20" x5 (100 draws, bag kept at 3 red / 2 blue); spinner -> 6 parts,
 * "Spin 20" x2; kinds of event -> try each kind until the score goes up, "Next event", until 5 are right. */
D['m7-probability'] = async function (page) {
  await pick(page, 'view', 'bag');
  await taps(page, '[data-role="draw1"]', 3);
  await taps(page, '[data-role="draw20"]', 5);
  await waitTask(page, 'one'); await waitTask(page, 'many');
  await pick(page, 'view', 'spinner'); await pick(page, 'parts', '6');
  await taps(page, '[data-role="spin20"]', 2);
  await waitTask(page, 'spin');
  await pick(page, 'view', 'classify');
  const right = async () => +(/(\d+)/.exec(await page.locator(EX + '[data-role="score"]').innerText()) || [0, 0])[1];
  for (let guard = 0; guard < 30 && await right() < 5; guard++) {
    const before = await right();
    for (const k of ['certain', 'impossible', 'random']) {
      if (await page.locator(EX + '[data-role="kinds"] button[aria-pressed="true"]').count()) break;   // one pick per event
      await pick(page, 'kinds', k);
      if (await right() > before) break;
    }
    await tap(page, '[data-role="next-event"]');
  }
  await waitAll(page, 'm7-probability', ['one', 'many', 'spin', 'classify']);
};

/* Methods of science. One factor: Test light, set group B light to the other value (fair), then also change water
 * (two rows changed). Measure 3 times: time the cart three times. Light gates: 12 s estimate, run on the 9.999 s scale
 * (over the limit), switch to the 99.99 s scale and run again. */
D['p7-methods'] = async function (page) {
  await pick(page, 'mode', 'plan'); await pick(page, 'tested', 'light');
  await pick(page, 'set-light', '1'); await waitTask(page, 'one-factor');
  await pick(page, 'set-water', '1'); await waitTask(page, 'two-changed');
  await pick(page, 'mode', 'measure');
  await taps(page, '[data-role="trial"] [data-value="next"]', 3); await waitTask(page, 'three-trials');
  await pick(page, 'mode', 'timer'); await pick(page, 'estimate', 'slow');
  await pick(page, 'range', 'fine'); await pick(page, 'run', 'run');
  await pick(page, 'range', 'wide'); await pick(page, 'run', 'run');
  await waitAll(page, 'p7-methods', ['one-factor', 'two-changed', 'three-trials', 'pick-range']);
};

/* Medians and bisectors: drag corner A across the picture (median ratios read 2/3), switch to bisectors (I equally far
 * from the sides), "Compare G and I" on the scalene triangle, then "Make it equilateral" (G = I). */
D['m7-triangle-medians-bisectors'] = async function (page) {
  await tap(page, '[data-role="mode-median"]');
  const svg = await svgOf(page, 'svg:has([data-role="drag-a"])');
  const a = await page.locator(EX + '[data-role="drag-a"]').evaluate((c) => ({ x: +c.getAttribute('cx'), y: +c.getAttribute('cy') }));
  await svgDrag(page, svg, a, { x: a.x + 60, y: a.y + 20 }, 'corner A');
  await waitTask(page, 'medians');
  await tap(page, '[data-role="mode-bisector"]'); await waitTask(page, 'bisector-eq');
  await tap(page, '[data-role="compare"]'); await waitTask(page, 'compare');
  await tap(page, '[data-role="preset-equilateral"]');
  await waitAll(page, 'm7-triangle-medians-bisectors', ['medians', 'bisector-eq', 'compare', 'equal-side']);
};

/* Water transport: sunny + well watered (stomata open), dry windy air (most vapour), night, dry soil; then "Follow one
 * drop" through all 7 stages. */
D['b7-plant-transport'] = async function (page) {
  await pick(page, 'light', '2'); await pick(page, 'soil', '2'); await waitTask(page, 'sun-open');
  await pick(page, 'air', 'dry'); await pick(page, 'wind', 'true'); await waitTask(page, 'most');
  await pick(page, 'light', '0'); await waitTask(page, 'dark-close');
  await pick(page, 'soil', '0'); await waitTask(page, 'dry-wilt');
  await taps(page, '[data-role="next-stage"]', 7);
  await waitAll(page, 'b7-plant-transport', ['sun-open', 'dark-close', 'dry-wilt', 'most', 'path']);
};

/* Field lab, room by room: stake D at DC = 20 m = BC (river); M moved to the foot H (shortest); third bar 80 cm, then
 * "Close the frame" (frame). */
D['m7-geo-real'] = async function (page) {
  await pick(page, 'room', 'river'); await slideTo(page, '[data-role="dc-range"]', 20); await waitTask(page, 'river');
  await pick(page, 'room', 'pipe'); await slideTo(page, '[data-role="m-range"]', 0); await waitTask(page, 'shortest');
  await pick(page, 'room', 'frame'); await slideTo(page, '[data-role="c-range"]', 80); await tap(page, '[data-role="close-frame"]');
  await waitAll(page, 'm7-geo-real', ['river', 'shortest', 'frame']);
};

/* ---- physics ---- */
/* Echo lab: clap at 3 m (near); real sound on and clap at 3 m; distance slider 3 -> 15 -> 30 m crosses all three bands
 * (threshold) and doubles the distance (double); clap at 30 m with sound (listen); curtain at 30 m (surface). */
D['p7-sound-reflection'] = async function (page) {
  await tap(page, '[data-role="clap"]'); await waitTask(page, 'near');
  await tap(page, '[data-role="sound"]'); await tap(page, '[data-role="clap"]');
  await slideTo(page, '[data-role="distance"]', 15);
  await slideTo(page, '[data-role="distance"]', 30);
  await waitTask(page, 'threshold'); await waitTask(page, 'double');
  await tap(page, '[data-role="clap"]');
  await pick(page, 'surface', 'curtain');
  await waitAll(page, 'p7-sound-reflection', ['near', 'threshold', 'double', 'surface', 'listen']);
};

/* Shadow lab, part by part: hole of card 2 moved 20 off and back (straight); the three beam types (beams); source
 * width 0 -> 40 (compare-source); screen near then far with the wide source (compare-screen); lamp on, shield in (energy). */
D['p7-light-shadow'] = async function (page) {
  await slideTo(page, '[data-role="hole-offset"]', 20); await slideTo(page, '[data-role="hole-offset"]', 0);
  await waitTask(page, 'straight');
  await tap(page, '[data-role="lab-part"][data-value="beam"]');
  for (const b of ['parallel', 'convergent', 'divergent']) await tap(page, '[data-role="beam-type"][data-value="' + b + '"]');
  await waitTask(page, 'beams');
  await tap(page, '[data-role="lab-part"][data-value="shadow"]');
  await slideTo(page, '[data-role="source-width"]', 40); await waitTask(page, 'compare-source');
  await slideTo(page, '[data-role="screen-gap"]', 80); await slideTo(page, '[data-role="screen-gap"]', 280);
  await waitTask(page, 'compare-screen');
  await tap(page, '[data-role="lab-part"][data-value="energy"]');
  await tap(page, '[data-role="lamp"][data-value="on"]'); await tap(page, '[data-role="shield"][data-value="in"]');
  await waitAll(page, 'p7-light-shadow', ['straight', 'beams', 'compare-source', 'compare-screen', 'energy']);
};

/* Magnet lab: gap slider far -> near (distance), flip the right magnet at that gap (poles); compass mode: the four
 * place buttons with an arrow left at each, one more arrow (probe); Earth's field on at the far corner (far);
 * filings mode: tap the card twice, show the field lines (filings). */
D['p7-magnet'] = async function (page) {
  await tap(page, '[data-role="mode"][data-value="force"]');
  await slideTo(page, '[data-role="gap"]', 170); await slideTo(page, '[data-role="gap"]', 50);
  await waitTask(page, 'distance');
  await tap(page, '[data-role="flip-pole"]'); await waitTask(page, 'poles');
  await tap(page, '[data-role="mode"][data-value="compass"]');
  for (const p of ['east', 'above', 'west', 'far']) { await tap(page, '[data-role="probe"][data-value="' + p + '"]'); await tap(page, '[data-role="mark"]'); }
  await tap(page, '[data-role="probe"][data-value="east"]'); await tap(page, '[data-role="mark"]');
  await waitTask(page, 'probe');
  await tap(page, '[data-role="earth"]'); await tap(page, '[data-role="probe"][data-value="far"]');
  await waitTask(page, 'far');
  await tap(page, '[data-role="mode"][data-value="filings"]');
  await taps(page, '[data-role="tap"]', 2); await tap(page, '[data-role="lines"]');
  await waitAll(page, 'p7-magnet', ['poles', 'distance', 'probe', 'far', 'filings']);
};

/* Mirror lab: drag the laser handle on the picture, then the angle slider to 10°, 40°, 80° (equal, graze); part 2 on
 * the smooth then the bumpy surface (rough); part 3 object slider 0.8 m -> 2.2 m (image), then the screen (screen). */
D['p7-reflection'] = async function (page) {
  await pick(page, 'mode', 'ray');
  const svg = await svgOf(page, '[data-widget="p7-reflection/mirror-lab"] svg');
  const c = await page.locator(EX + '[data-widget="p7-reflection/mirror-lab"] svg circle[r="26"]').first().evaluate((e) => ({ x: +e.getAttribute('cx'), y: +e.getAttribute('cy') }));
  await svgDrag(page, svg, c, { x: c.x - 30, y: c.y + 20 }, 'laser');
  for (const a of [10, 40, 80]) await slideTo(page, '[data-role="angle"]', a);
  await waitTask(page, 'equal'); await waitTask(page, 'graze');
  await pick(page, 'mode', 'rough');
  await pick(page, 'surface', 'smooth'); await pick(page, 'surface', 'rough');
  await waitTask(page, 'rough');
  await pick(page, 'mode', 'image');
  await slideTo(page, '[data-role="dist"]', 0.8); await slideTo(page, '[data-role="dist"]', 2.2);
  await waitTask(page, 'image');
  await tap(page, '[data-role="screen"]');
  await waitAll(page, 'p7-reflection', ['equal', 'graze', 'rough', 'image', 'screen']);
};

/* Electromagnet bench: straight wire, switch closed then open (oersted); coil with soft iron, switch closed, turns slider
 * up two notches with the keyboard (turns); cells to the top (cells); wood core then iron again (core); reverse the
 * battery, then open the switch with clips held (current). */
D['p7-electromagnet'] = async function (page) {
  await pick(page, 'shape', 'wire');
  await taps(page, '[data-role="switch"]', 2); await waitTask(page, 'oersted');
  await pick(page, 'shape', 'coil'); await pick(page, 'core', 'iron');
  await tap(page, '[data-role="switch"]');
  const turns = page.locator(EX + 'input[data-role="turns"]');
  await turns.scrollIntoViewIfNeeded();
  for (let k = 0; k < 2; k++) await turns.press('ArrowRight');
  await waitTask(page, 'turns');
  const cells = page.locator(EX + 'input[data-role="cells"]');
  await cells.press('End'); await waitTask(page, 'cells');
  await pick(page, 'core', 'wood'); await pick(page, 'core', 'iron'); await waitTask(page, 'core');
  await tap(page, '[data-role="flip"]'); await tap(page, '[data-role="switch"]');
  await waitAll(page, 'p7-electromagnet', ['oersted', 'turns', 'cells', 'core', 'current']);
};

/* ---- maths ---- */
/* Number line: slide A through −11/6 … −3/2 (a negative point between −2 and −1), past B to 2 (A > B), mirror at 2,
 * slide A back to −3/2 (mirror on a negative A); walk −2 + 5, then 1/2 + 1/3. Sliders are moved with arrow keys. */
D['m7-rational'] = async function (page) {
  await slideTo(page, '[data-role="slider-a"]', -9);
  await waitTask(page, 'place');
  await slideTo(page, '[data-role="slider-a"]', 12);
  await waitTask(page, 'compare');
  await tap(page, '[data-role="mirror"]');
  await slideTo(page, '[data-role="slider-a"]', -9);
  await waitTask(page, 'mirror');
  await tap(page, '[data-role="mirror"]');
  const walk = async (a, b) => {
    await slideTo(page, '[data-role="slider-a"]', a); await slideTo(page, '[data-role="slider-b"]', b);
    await tap(page, '[data-role="walk"]');
    await page.locator(EX + '[data-role="val-sum"]').waitFor({ timeout: 5000 });   // the walking dot landed
  };
  await walk(-12, 30); await walk(3, 2);
  await waitAll(page, 'm7-rational', ['place', 'compare', 'mirror', 'walk']);
};

/* Tile bench: 2 x + 3 x² collected; x³ with its red twin + x² collected (degree 2); x² + x + 1 sorted descending;
 * x² − x − 2 tried at x = −1 and x = 2. */
D['m7-polynomial'] = async function (page) {
  const add = (kind, n) => taps(page, '[data-role="add"][data-kind="' + kind + '"]', n || 1);
  const sign = (s) => pick(page, 'sign', s);
  const clear = () => tap(page, '[data-role="clear"]');
  await sign(1); await add('x', 2); await add('x2', 3); await tap(page, '[data-role="collapse"]');
  await waitTask(page, 'not-like');
  await clear(); await add('x3'); await sign(-1); await add('x3'); await sign(1); await add('x2'); await tap(page, '[data-role="collapse"]');
  await waitTask(page, 'degree');
  await clear(); await add('x2'); await add('x'); await add('one'); await tap(page, '[data-role="sort-desc"]');
  await waitTask(page, 'sort');
  await clear(); await add('x2'); await sign(-1); await add('x'); await add('one', 2); await sign(1);
  await pick(page, 'xval', '-1'); await pick(page, 'xval', '2');
  await waitAll(page, 'm7-polynomial', ['not-like', 'degree', 'sort', 'root']);
};

/* Add/subtract A − B (flip row), P + Q (degree drops to 1); Multiply (x + 2)(x − 3): open all 4 cells;
 * Check panel: the correct product at x = 1 and x = 2. */
D['m7-polynomial-operations'] = async function (page) {
  await pick(page, 'mode', 'addsub');
  await pick(page, 'polyA', 'A'); await pick(page, 'polyB', 'B'); await pick(page, 'op', 'sub');
  await waitTask(page, 'flip');
  await pick(page, 'polyA', 'P'); await pick(page, 'polyB', 'Q'); await pick(page, 'op', 'add');
  await waitTask(page, 'drop');
  await pick(page, 'mode', 'mul'); await pick(page, 'factorP', 'M'); await pick(page, 'factorQ', 'N');
  const keys = await page.locator(EX + '[data-role="cell"]').evaluateAll((els) => els.map((e) => e.getAttribute('data-key')));
  for (const k of keys) await tap(page, '[data-role="cell"][data-key="' + k + '"]');
  await waitTask(page, 'cells');
  await pick(page, 'mode', 'check'); await pick(page, 'candidate', 'ok');
  await tap(page, '[data-role="quick"][data-x="1"]'); await tap(page, '[data-role="quick"][data-x="2"]');
  await waitAll(page, 'm7-polynomial-operations', ['flip', 'drop', 'cells', 'match']);
};

/* Powers: base −2 with exponent 2 (even, +), "Compare brackets" there, exponent up to 3 (odd, −), base −2/3 at 3. */
D['m7-powers'] = async function (page) {
  const base = (i) => pick(page, 'bases', String(i));
  const exp = async (k) => {
    for (let g = 0; g < 8; g++) {
      const cur = +(/(\d+)/.exec(await page.locator(EX + '[data-role="ro-exp"]').innerText()) || [])[1];
      if (cur === k) return;
      await tap(page, cur < k ? '[data-role="exp-up"]' : '[data-role="exp-down"]');
    }
    throw new Error('exponent never reached ' + k);
  };
  await base(3); await exp(2);                 // (−2)²
  await waitTask(page, 'even-sign');
  await tap(page, '[data-role="paren"]');
  await waitTask(page, 'brackets');
  await tap(page, '[data-role="paren"]');
  await exp(3); await waitTask(page, 'odd-sign');
  await base(0); await waitTask(page, 'expand');   // (−2/3)³
  await waitAll(page, 'm7-powers', ['expand', 'even-sign', 'odd-sign', 'brackets']);
};

/* Real-number lab: a terminating division stepped to its last digit, a repeating one stepped until the period is
 * underlined; root clamp at 20 tightened once; a rounding case whose next digit is 5 (found from the pure model). */
D['m7-real'] = async function (page) {
  const m = await page.evaluate(() => {
    const md = KL.widgets['m7-real/lab'] ? KL.widgets['m7-real/lab'].model : Object.keys(KL.widgets).filter((k) => /^m7-real\//.test(k)).map((k) => KL.widgets[k].model)[0];
    const term = md.DIVISIONS.find((d) => md.isTerminating(d.p, d.q));
    const cyc = md.DIVISIONS.find((d) => !md.isTerminating(d.p, d.q));
    const places = ['hundreds', 'ones', 'tenths', 'hundredths', 'thousandths'];
    let five = null;
    md.VALUES.forEach((v) => places.forEach((p) => { if (!five && md.roundInfo(v.value, p).digitAfter === 5) five = { v: v.id, p }; }));
    return { term: term.id, cyc: cyc.id, five };
  });
  const stepUntil = async (task) => { for (let k = 0; k < 12 && !(await checked(page, task)); k++) await tap(page, '[data-role="step"]'); };
  await pick(page, 'mode', 'divide');
  await pick(page, 'frac', m.term); await stepUntil('chia-dung');
  await pick(page, 'frac', m.cyc); await stepUntil('chu-ki');
  await pick(page, 'mode', 'sqrt'); await pick(page, 'n', '20'); await tap(page, '[data-role="tighten"]');
  await pick(page, 'mode', 'round'); await pick(page, 'val', m.five.v); await pick(page, 'place', m.five.p);
  await waitAll(page, 'm7-real', ['chia-dung', 'chu-ki', 'chen-giua', 'nam-len']);
};

/* ---- biology ---- */
/* Leaf factory: water Short; temperature −5 °C four times (30 -> 10 °C); starch test with all three steps "Yes", then the
 * iodine test; An's claim: one test where it holds (extra CO2, enough water), one where it fails (low CO2), then the rule. */
D['b7-photosynthesis'] = async function (page) {
  await pick(page, 'water', '0'); await waitTask(page, 'dry');
  await pick(page, 'water', '2');
  await taps(page, '[data-role="temp-down"]', 4); await waitTask(page, 'temp');
  await pick(page, 'view', 'iodine');
  for (const s of ['dark', 'cover', 'sun']) await pick(page, s, 'true');
  await tap(page, '[data-role="test"]');
  await pick(page, 'view', 'claim');
  await tap(page, '[data-role="measure"]'); await tap(page, '[data-role="says-yes"]');
  await pick(page, 'claim-co2', '0');
  await tap(page, '[data-role="measure"]'); await tap(page, '[data-role="says-no"]'); await waitTask(page, 'claim');
  await tap(page, '[data-role="rule"][data-value="shortest"]');
  await waitAll(page, 'b7-photosynthesis', ['dry', 'temp', 'iodine', 'claim', 'rule']);
};

/* Stimulus box: light on the left, water on the right, stake on the left, five days pass; then sort all 8 cards. */
D['b7-responses'] = async function (page) {
  await pick(page, 'mode', 'grow');
  await pick(page, 'light', 'left'); await pick(page, 'water', 'right'); await pick(page, 'support', 'left');
  await taps(page, '[data-role="day-next"]', 5);
  await waitAll(page, 'b7-responses', ['light', 'water', 'support']);
  await pick(page, 'mode', 'sort');
  await sortScore(page, ['innate', 'learned'], 'b7-responses');
  await waitAll(page, 'b7-responses', ['light', 'water', 'support', 'sort']);
};

/* Nursery: all three just right, 4 weeks (4 -> 28 cm: ribbon, flowers), then too hot for one more week (limit);
 * life cycles: tap the butterfly's stages in order, then the frog's (order read from the widget's pure model). */
D['b7-growth'] = async function (page) {
  await pick(page, 'mode', 'grow');
  await taps(page, '[data-role="week-next"]', 4);
  await waitTask(page, 'ribbon'); await waitTask(page, 'flower');
  await pick(page, 'temp', 'high'); await tap(page, '[data-role="week-next"]'); await waitTask(page, 'limit');
  await pick(page, 'mode', 'order');
  for (const animal of ['butterfly', 'frog']) {
    await pick(page, 'animal', animal);
    const ids = await page.evaluate((a) => KL.widgets['b7-growth/nursery'].model.lifeCycle(a).map((s) => s.id), animal);
    for (const id of ids) await tap(page, '[data-role="pick"][data-value="' + id + '"]');
  }
  await waitAll(page, 'b7-growth', ['ribbon', 'flower', 'limit', 'cycle', 'cycle2']);
};

/* Propagate: chrysanthemum by cutting, rose by grafting, pomelo by layering (same + 3 suited plants), then sowing seeds
 * (mixed); flower game: answer the 9 jobs in the order the widget asks them, pressing "Next job" after each. */
D['b7-reproduction'] = async function (page) {
  await pick(page, 'mode', 'grow');
  for (const [p, m] of [['cuc', 'cutting'], ['hong', 'grafting'], ['buoi', 'layering'], ['buoi', 'seed']]) {
    await pick(page, 'plant', p); await pick(page, 'method', m); await tap(page, '[data-role="go"]');
  }
  await waitAll(page, 'b7-reproduction', ['same', 'mixed', 'suit']);
  await pick(page, 'mode', 'flower');
  const order = await page.evaluate(() => KL.widgets['b7-reproduction/propagate'].model.FLOWER_ORDER.slice());
  for (const part of order) { await tap(page, '[data-part="' + part + '"]'); await tap(page, '[data-role="next"]'); }
  await waitAll(page, 'b7-reproduction', ['same', 'mixed', 'suit', 'flower']);
};

/* Bell jar: sprouting seeds wait 1 h, lamp off and wait, boiled seeds wait; store: cabbage at −18 °C (frozen), then the
 * temperature and air with the best keeping score (read from the pure model; buttons pressed for real). */
D['b7-respiration'] = async function (page) {
  await pick(page, 'view', 'jar');
  await pick(page, 'contents', 'sprouting'); await tap(page, '[data-role="wait"]'); await waitTask(page, 'sprout');
  await pick(page, 'light', 'off'); await tap(page, '[data-role="wait"]'); await waitTask(page, 'dark');
  await pick(page, 'contents', 'boiled'); await tap(page, '[data-role="wait"]'); await waitTask(page, 'control');
  await pick(page, 'view', 'store');
  await pick(page, 'product', 'cabbage');
  await pick(page, 'temp', '-18'); await waitTask(page, 'freeze');
  const best = await page.evaluate(() => {
    const m = KL.widgets['b7-respiration/resp-lab'].model; let top = null;
    m.TEMPS.forEach((t) => ['air', 'co2'].forEach((a) => { const s = m.keepScore('cabbage', { temp: t, water: 'dry', co2: a === 'co2' ? 'high' : 'normal' }); if (!top || s > top.s) top = { t, a, s }; }));
    return top;
  });
  await pick(page, 'temp', String(best.t)); await pick(page, 'air', best.a);
  await waitAll(page, 'b7-respiration', ['sprout', 'control', 'dark', 'freeze', 'best']);
};

/* Long division: for each problem, read the right quotient term from the pure model and press the matching candidate,
 * then "multiply" and "subtract" (real taps). exact -> rest -> two x checks on the finished rest division -> gap. */
D['m7-polynomial-division'] = async function (page) {
  async function play(id) {
    await pick(page, 'problem', id);
    const terms = await page.evaluate((pid) => {
      const m = KL.widgets['m7-polynomial-division/long-div'].model, p = m.problem(pid);
      return m.divide(p.A, p.B).steps.map((s) => m.termText(s.term.c, s.term.e, 'vi'));
    }, id);
    for (const t of terms) {
      await page.locator(EX + '[data-role="cand"][data-value="' + t + '"]').first().click();
      await tap(page, '[data-role="mul"]'); await tap(page, '[data-role="sub"]');
    }
  }
  await play('exact'); await waitTask(page, 'exact');
  await play('rest'); await waitTask(page, 'rest');
  await tap(page, '[data-role="xval"][data-x="2"]'); await tap(page, '[data-role="xval"][data-x="-1"]');
  await waitTask(page, 'check');
  await play('gap');
  await waitAll(page, 'm7-polynomial-division', ['exact', 'rest', 'gap', 'check']);
};

/* Expression lab: in each scene choose a candidate and change a value with +, so the right expression matches the
 * counted total at two settings; in the ticket scene first try the 80 000(x + y) trap. */
D['m7-algebraic-expressions'] = async function (page) {
  await pick(page, 'scene', 'rect');
  await pick(page, 'cands', '0'); await tap(page, '[data-role="inc"][data-var="a"]');
  await waitTask(page, 'perim');
  await pick(page, 'scene', 'tickets');
  await pick(page, 'cands', '1'); await waitTask(page, 'trap');
  await pick(page, 'cands', '0'); await tap(page, '[data-role="inc"][data-var="y"]');
  await waitTask(page, 'tickets');
  await pick(page, 'scene', 'words');
  await pick(page, 'cands', '1'); await tap(page, '[data-role="inc"][data-var="x"]');
  await waitAll(page, 'm7-algebraic-expressions', ['perim', 'trap', 'tickets', 'words']);
};
for (const id of ['c7-valence-read', 'c7-formula-write', 'c7-formula-check']) {
  D[id] = async function (page) {
    const choices = await page.evaluate((lessonId) => {
      const step = KL.lessons[lessonId].steps.explore;
      const model = KL.widgets[step.widget].model;
      return step.props.cases.map((item) => ({
        id: item.id,
        wrong: item.options.findIndex((choice) => !model.balance(item, choice).ok),
        right: item.options.findIndex((choice) => model.balance(item, choice).ok)
      }));
    }, id);
    for (const choice of choices) {
      const scope = '[data-balance-case="' + choice.id + '"] ';
      await tap(page, scope + '[data-choice="' + choice.wrong + '"]');
      await page.waitForSelector(EX + scope + '[data-correct="0"]');
      if (await checked(page, choice.id)) throw new Error(id + '/' + choice.id + ': accepted a wrong choice');
      await tap(page, scope + '[data-choice="' + choice.right + '"]');
      await waitTask(page, choice.id);
    }
  };
}


/* Metabolism lab: Human, then Plant, each card tapped "In" first and "Out" when the message says it was wrong (the
 * widget only ticks a sort when every card sits on its right side); then Energy chain, runner: tap the forms of energy
 * in order, after one tap out of order (refused). */
D['b7-metabolism'] = async function (page) {
  for (const organism of ['human', 'plant']) {
    await pick(page, 'organism', organism);
    const n = await page.locator(EX + '[data-role="cards"] .b7m-card').count();
    for (let i = 0; i < n; i++) {
      const card = page.locator(EX + '[data-role="cards"] .b7m-card').nth(i);
      await card.locator('button').nth(0).click();
      if (/Chưa đúng|Not quite/.test(await page.locator(EX + '[data-role="sort-msg"]').innerText())) await card.locator('button').nth(1).click();
    }
    await waitTask(page, organism === 'human' ? 'sort-human' : 'sort-plant');
  }
  await pick(page, 'mode', 'chain'); await pick(page, 'example', 'runner');
  const steps = await page.evaluate(() => KL.widgets['b7-metabolism/exchange-lab'].model.CHAINS.runner.steps.map((s) => s.label.vi));
  const btn = (vi) => page.locator(EX + '[data-role="chain-picks"] button', { hasText: vi }).first();
  await btn(steps[steps.length - 1]).click();   // out of order: refused, nothing placed
  if (!/Chưa đúng|Not in order/.test(await page.locator(EX + '[data-role="chain-msg"]').innerText())) throw new Error('b7-metabolism: a wrong chain step was accepted');
  for (const vi of steps) await btn(vi).click();
  await waitAll(page, 'b7-metabolism', ['sort-human', 'sort-plant', 'chain']);
};

/* Transposing: tap the 5,1 box on the left (it lands on the right as −5,1 and x is alone); "New equation" gives
 * a + 6 = −9: tap the −9 box (it arrives as +9); then "Evaluate both sides". The boxes are SVG groups placed by the
 * widget's fixed grid (left pan from x 18, right pan from x 352; box 128 × 50 at y 92). */
D['m7-order-transpose'] = async function (page) {
  const svg = await svgOf(page, 'svg');
  const box = (side, i) => ({ x: (side === 'left' ? 18 : 352) + 14 + (i % 2) * 138 + 64, y: 92 + Math.floor(i / 2) * 58 + 25 });
  const eq = async () => (await page.locator(EX + '[data-role="eqline"]').innerText()).trim();
  if (!/^5,1 \+ x = 7$/.test(await eq())) throw new Error('m7-order-transpose: first equation is "' + await eq() + '"');
  await svgTap(page, svg, box('left', 0).x, box('left', 0).y, 'term 5,1');
  await waitTask(page, 'move-plus'); await waitTask(page, 'isolate');
  await tap(page, '[data-role="new"]');
  if (!/= −9$/.test(await eq())) throw new Error('m7-order-transpose: second equation is "' + await eq() + '"');
  await svgTap(page, await svgOf(page, 'svg'), box('right', 0).x, box('right', 0).y, 'term −9');
  await waitTask(page, 'move-minus');
  await tap(page, '[data-role="check"]');
  await waitAll(page, 'm7-order-transpose', ['move-plus', 'move-minus', 'isolate', 'both-sides']);
};

/* Altitudes and perpendicular bisectors: altitude mode, drag corner A to (3; 5) (the task waits for a real drag);
 * "Obtuse at A" (two feet outside, H outside); "Right at A" (H on A); bisector mode (OA = OB = OC). */
D['m7-triangle-perpendicular-altitudes'] = async function (page) {
  await tap(page, '[data-role="mode-altitude"]');
  const svg = await svgOf(page, 'svg:has([data-role="drag-a"])');
  const a = await page.locator(EX + '[data-role="drag-a"]').evaluate((c) => ({ x: +c.getAttribute('cx'), y: +c.getAttribute('cy') }));
  const to = await page.evaluate(() => { const m = KL.widgets['m7-triangle-perpendicular-altitudes/altitude-lab'].model; return { x: m.ORG.x + 3.5 * m.UNIT, y: m.ORG.y - 5 * m.UNIT }; });
  await svgDrag(page, svg, a, to, 'corner A');
  await waitTask(page, 'altitudes');
  await tap(page, '[data-role="preset-obtuse"]'); await waitTask(page, 'outside');
  await tap(page, '[data-role="preset-right"]'); await waitTask(page, 'right');
  await tap(page, '[data-role="mode-bisector"]');
  await waitAll(page, 'm7-triangle-perpendicular-altitudes', ['altitudes', 'outside', 'right', 'circum']);
};

/* Journeys of substances: for each of the five lanes tap the organs in the order the substance really moves. On the
 * first lane one organ is tapped out of place first: the lane shows "one is wrong", then "Undo last" removes it. */
D['b7-animal-exchange'] = async function (page) {
  const lanes = await page.evaluate(() => { const m = KL.widgets['b7-animal-exchange/journey'].model; return m.trackIds().map((id) => ({ id, steps: m.track(id).steps })); });
  let first = true;
  for (const lane of lanes) {
    await tap(page, '[data-track="' + lane.id + '"]');
    if (first) {
      await tap(page, '[data-station="' + lane.steps[1] + '"]');
      if (!/sai|wrong/.test(await page.locator(EX + '[data-role="progress"]').innerText())) throw new Error('b7-animal-exchange: an out-of-place organ was not marked');
      await tap(page, '[data-role="undo"]');
      first = false;
    }
    for (const sid of lane.steps) await tap(page, '[data-station="' + sid + '"]');
    await waitTask(page, lane.id);
  }
  await waitAll(page, 'b7-animal-exchange', lanes.map((l) => l.id));
};

/* Organ team: Running (tiles change), Kidneys tile while running; then "Who tells whom": one card out of order
 * (refused), then the five cards in cause -> effect order. */
D['b7-whole-body'] = async function (page) {
  await tap(page, '[data-role="level-run"]'); await waitTask(page, 'watch-levels');
  await tap(page, '[data-role="organ-kidney"]'); await waitTask(page, 'kidney-why');
  await pick(page, 'mode', 'chain');
  const ids = await page.evaluate(() => KL.widgets['b7-whole-body/organ-team'].model.STEPS.map((s) => s.id));
  await tap(page, '[data-role="card-' + ids[ids.length - 1] + '"]');
  if (!/0\s*\/\s*5/.test(await page.locator(EX + '[data-role="chain-count"]').innerText())) throw new Error('b7-whole-body: a card out of order was placed');
  for (const id of ids) await tap(page, '[data-role="card-' + id + '"]');
  await waitAll(page, 'b7-whole-body', ['watch-levels', 'kidney-why', 'chain']);
};

/* Data problems: drag the axis-start slider from 96 to 0 (arrow keys on the real slider), then "Spot bad data":
 * tap the −10 cell and press −5 twice on the 35% slice (110% -> 100%). */
D['m7-data-problems'] = async function (page) {
  await slideTo(page, '[data-role="axis-start"]', 0);
  await waitTask(page, 'axis-zero');
  await pick(page, 'tab', 'fix');
  await pick(page, 'cells', '2');
  await waitTask(page, 'bad-cell');
  await taps(page, '[data-role="pct-down"][data-value="0"]', 2);
  await waitAll(page, 'm7-data-problems', ['axis-zero', 'bad-cell', 'pie-100']);
};

/* Nutrient lab: plate -> press rice, fish, cooking oil, greens (all five groups have points; oil is the fatty food that
 * shows the role of fat); water -> + on "Drinking water" and + on "Urine" (100 mL in, 100 mL out). */
D['b7-water-nutrients'] = async function (page) {
  for (const f of ['com', 'ca', 'dauho', 'rai']) await tap(page, '[data-role="food"][data-value="' + f + '"]');
  await waitTask(page, 'fat-role'); await waitTask(page, 'plate-full');
  await tap(page, '[data-role="mode"][data-value="water"]');
  await tap(page, '[data-role="plus"][data-value="drink"]');
  await tap(page, '[data-role="plus"][data-value="urine"]');
  await waitAll(page, 'b7-water-nutrients', ['plate-full', 'fat-role', 'water-even']);
};

/* Braking: wet road, 1 s reaction; 50 km/h stops, 60 km/h does not (wet-max); 30 km/h after (double: 30 vs 60 on wet);
 * dry road 60 (wet vs dry at the same speed); reaction 2 s (phone) at the same speed and road. */
D['p7-braking'] = async function (page) {
  const go = async () => {
    const n = await page.locator(EX + '.bk-log li').count();
    await tap(page, '[data-role="go"]');
    await page.waitForFunction((k) => document.querySelectorAll('.step-body[data-step="explore"] .bk-log li').length > k, n, { timeout: 20000 });
  };
  await pick(page, 'road', 'wet'); await pick(page, 'react', '1');
  await pick(page, 'speed', '50'); await go();
  await pick(page, 'speed', '60'); await go();
  await waitTask(page, 'wet-max');
  await pick(page, 'speed', '30'); await go(); await waitTask(page, 'double');
  await pick(page, 'road', 'dry'); await pick(page, 'speed', '60'); await go(); await waitTask(page, 'wet');
  await pick(page, 'react', '2'); await go();
  await waitAll(page, 'p7-braking', ['wet-max', 'double', 'wet', 'phone']);
};

/* Friction: pull is the real slider, raised with arrow keys. Hold at 2 N for >1.2 s; keep raising until the block slides
 * (slip); mass 2 kg and find the slide again (compare); upright at 2 kg and again (area); wheels and pull until it rolls. */
D['p7-friction'] = async function (page) {
  const slider = page.locator(EX + '[data-role="pull"]').first();
  const raiseUntil = async (task, from) => {
    await slider.scrollIntoViewIfNeeded();
    const box = await slider.boundingBox();
    await page.mouse.click(box.x + 8, box.y + box.height / 2);   // focus at the left end (pull 0)
    for (let k = 0; k < 80 && !(await checked(page, task)); k++) {
      await slider.press('ArrowRight');
      await page.waitForTimeout(from && +(await slider.inputValue()) === from ? 1600 : 120);
    }
    if (!(await checked(page, task))) throw new Error('p7-friction: "' + task + '" never ticked while raising the pull');
  };
  await slideTo(page, slider, 2); await page.waitForTimeout(1600); await waitTask(page, 'hold');
  await raiseUntil('slip');
  await pick(page, 'mass', '2'); await raiseUntil('compare');
  await pick(page, 'upright', 'true'); await raiseUntil('area');
  await pick(page, 'wheels', 'true'); await raiseUntil('wheels');
  await waitAll(page, 'p7-friction', ['hold', 'slip', 'compare', 'area', 'wheels']);
};

/* Sound in air: "Start the speaker" and wait until the ear hears it (reach) and the red particle has shaken three times
 * (stay); amplitude large and frequency high, each waited out until the ear hears it (loud, pitch); then pump out the air. */
D['p7-sound'] = async function (page) {
  await tap(page, '[data-role="play"]');
  await waitTask(page, 'reach', 20000); await waitTask(page, 'stay', 20000);
  await pick(page, 'amp', 'large');
  await pick(page, 'freq', 'high');
  await waitTask(page, 'loud', 20000); await waitTask(page, 'pitch', 20000);
  await tap(page, '[data-role="air"]');
  await waitAll(page, 'p7-sound', ['reach', 'stay', 'loud', 'pitch', 'vacuum'], 20000);
};

/* Race graph: A 10 m/s from 0 s and B 12 m/s from 2 s (arrive together: run, tie), A rests 3 s at 60 m (flat), then the
 * puzzle: wait for the guess buttons and pick a runner (read). */
D['p7-speed'] = async function (page) {
  await slideTo(page, '[data-role="speed-a"]', 10); await slideTo(page, '[data-role="speed-b"]', 12);
  await pick(page, 'delay-b', '2'); await tap(page, '[data-role="run"]');
  await waitTask(page, 'run', 30000); await waitTask(page, 'tie', 30000);
  await pick(page, 'rest-a', '3'); await tap(page, '[data-role="run"]');
  await waitTask(page, 'flat', 30000);
  await tap(page, '[data-role="mystery"]');
  await page.locator(EX + '[data-role="guess"].on').waitFor({ timeout: 30000 });
  await pick(page, 'guess', 'a');
  if (!(await checked(page, 'read'))) await pick(page, 'guess', 'b');
  await waitAll(page, 'p7-speed', ['run', 'tie', 'flat', 'read'], 30000);
};

// Bài liên môn b7-fish-tank (lô L37-1/2): chỉnh bể 5 × 3 × 3 dm, rồi kéo dài 6 dm, rồi trả lời hai câu kiểm.
D['b7-fish-tank'] = async function (page) {
  await tap(page, '[data-dim="l-5"]');
  await tap(page, '[data-dim="w-3"]');
  await tap(page, '[data-dim="h-3"]');
  await waitTask(page, 'set-45l');
  await tap(page, '[data-dim="l-6"]');
  await tap(page, '[data-vol="45"]');
  await tap(page, '[data-surf="a"]');
  await waitAll(page, 'b7-fish-tank', ['set-45l', 'widen-surface', 'check-vol', 'check-surf']);
};

module.exports = D;
