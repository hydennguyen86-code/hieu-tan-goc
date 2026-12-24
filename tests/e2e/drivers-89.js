/* [Opus] Explore-step drivers for 10 grade-8/9 lessons that the generic random explorer (explore-auto.js) cannot finish.
 * Each driver D[id] = async (page, vp) plays the widget like a child, with REAL input only (clicks on buttons and SVG
 * parts); it never sets a task checkbox and never calls widget code. At the end it waits until every auto task of the
 * lesson is ticked by the widget itself and throws a clear error otherwise. vp is 'desktop' | 'phone'.
 * Style follows scratchpad/sonnet-e2e/drivers.js. Usage: open the lesson, reach the explore step, then await D[id](page, vp).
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
/** First "n/total" number found in an element's text (readouts are bilingual; both halves carry the same numbers). */
async function counter(page, sel) {
  const t = await page.locator(EX + sel).first().innerText();
  const m = /(\d+)\s*\/\s*(\d+)/.exec(t);
  if (!m) throw new Error('no n/total counter in ' + sel + ': ' + t);
  return { n: +m[1], total: +m[2] };
}
/** Sorting game: for each card try the answer buttons in turn until the score goes up, then go to the next card. */
async function sortAll(page, answers, lesson) {
  let { n, total } = await counter(page, '[data-role="score"]');
  for (let guard = 0; n < total && guard < total * 2; guard++) {
    for (const a of answers) {
      await tap(page, '[data-role="' + a + '"]');
      const now = (await counter(page, '[data-role="score"]')).n;
      if (now > n) { n = now; break; }
    }
    if (n < total) await tap(page, '[data-role="next"]');
  }
  if (n < total) throw new Error(lesson + ': sorting stuck at ' + n + '/' + total);
}

const D = {};

D['m8-polynomials'] = async function (page) {
  const add = (kind, n) => taps(page, '[data-role="add"][data-kind="' + kind + '"]', n || 1);
  const sign = (s) => pick(page, 'sign', s);
  const clear = () => tap(page, '[data-role="clear"]');
  const collect = () => tap(page, '[data-role="collapse"]');
  // not-like: 3 x tiles + 6 y tiles stay apart after collecting (numbers of the task text)
  await sign(1); await add('x', 3); await add('y', 6); await collect();
  await waitTask(page, 'not-like');
  // zero-pair + degree: x², red −x², x -> the pair vanishes, degree 1 although an x² tile was used
  await clear(); await sign(1); await add('x2'); await sign(-1); await add('x2'); await sign(1); await add('x'); await collect();
  await waitTask(page, 'zero-pair'); await waitTask(page, 'degree');
  // value: x² + 2x + 1 at x = 3
  await clear(); await sign(1); await add('x2'); await add('x', 2); await add('one');
  await pick(page, 'xval', '3');
  await waitAll(page, 'm8-polynomials', ['not-like', 'zero-pair', 'degree', 'value']);
};

D['c8-reactions'] = async function (page) {
  await pick(page, 'mode', 'sort');
  await sortAll(page, ['physical', 'chemical'], 'c8-reactions');
  await waitTask(page, 'sort'); await waitTask(page, 'bubbles');
  await pick(page, 'mode', 'build');
  const run = async (rxn) => {
    await pick(page, 'reaction', rxn);
    for (let k = 0; k < 10 && await page.locator(EX + 'button[data-role="break"]').count(); k++) await tap(page, 'button[data-role="break"]');
    for (let k = 0; k < 10 && await page.locator(EX + 'button[data-role="build"]').count(); k++) await tap(page, 'button[data-role="build"]');
    await page.locator(EX + '[data-role="done"]:not([hidden])').waitFor({ timeout: 3000 });
  };
  await run('water'); await waitTask(page, 'water');
  await run('methane');
  await waitAll(page, 'c8-reactions', ['sort', 'bubbles', 'water', 'more']);
};

D['c8-mole'] = async function (page) {
  for (const s of ['C', 'H2O', 'Fe']) await pick(page, 'substance', s);      // the amount is 1 mol on opening
  await waitTask(page, 'one-mol');
  await pick(page, 'amount', '3'); await waitTask(page, 'double');           // iron from 1 mol up to 3 mol
  await pick(page, 'substance', 'O2'); await pick(page, 'substance', 'N2'); await waitTask(page, 'gas');
  await pick(page, 'mode', 'balloon'); await pick(page, 'gas', 'H2'); await pick(page, 'gas', 'CO2');
  await waitAll(page, 'c8-mole', ['one-mol', 'double', 'gas', 'balloon']);
};

D['c8-solutions'] = async function (page) {
  const slide = async (v) => { await page.locator(EX + 'input[data-role="slider"]').focus(); for (let k = 0; k < 12 && Number(await page.locator(EX + 'input[data-role="slider"]').inputValue()) < v; k++) await page.keyboard.press('ArrowRight'); };
  await pick(page, 'mode', 'percent'); await pick(page, 'solute', 'nacl');
  await slide(16); await waitTask(page, 't-percent');
  await slide(40); await waitTask(page, 't-saturated');   // 40 g is past the 36 g that 100 g of water dissolves at 20 °C
  await pick(page, 'mode', 'molar'); await slide(4);      // 0.4 mol
  await waitAll(page, 'c8-solutions', ['t-percent', 't-saturated', 't-molar']);
};

D['c8-conservation'] = async function (page) {
  const plus = async (term, n) => { for (let k = 0; k < n; k++) await tap(page, 'button[data-term="' + term + '"][data-op="plus"]'); };
  await pick(page, 'equation', 'h2-o2'); await plus('H₂', 1); await plus('H₂O', 1); await waitTask(page, 't-h2o');            // 2 1 2
  await pick(page, 'equation', 'al-o2'); await plus('Al', 3); await plus('O₂', 2); await plus('Al₂O₃', 1); await waitTask(page, 't-al2o3');   // 4 3 2
  await pick(page, 'equation', 'fe-o2'); await plus('Fe', 2); await plus('O₂', 1);                                          // 3 2 1
  await waitAll(page, 'c8-conservation', ['t-h2o', 't-al2o3', 't-fe3o4']);
};

D['m8-poly-ops'] = async function (page) {
  await pick(page, 'mode', 'mul'); await pick(page, 'preset', '0');      // (x + 2)(x + 3)
  await tap(page, '[data-role="fill"]'); await waitTask(page, 'cross');
  await tap(page, '[data-role="collect"]'); await waitTask(page, 'collect');
  await pick(page, 'mode', 'sub'); await tap(page, '[data-role="open"]'); await waitTask(page, 'flip');
  await pick(page, 'mode', 'div'); await pick(page, 'preset', '3');      // (x³ + 2x² + 5) : x², 5 cannot be divided
  for (let k = 0; k < 6 && await page.locator(EX + '[data-role="div-step"]:not([disabled])').count(); k++) await tap(page, '[data-role="div-step"]');
  await waitAll(page, 'm8-poly-ops', ['cross', 'collect', 'flip', 'divide']);
};

D['b8-movement'] = async function (page) {
  await tap(page, '[data-tab="parts"]');
  for (const p of ['head', 'trunk', 'limbs']) await tap(page, '[data-part="' + p + '"]');
  await waitTask(page, 'parts');
  await tap(page, '[data-tab="arm"]');                    // opens at rest: nothing ticks before a press
  await tap(page, '[data-arm="flex"]'); await waitTask(page, 'flex');
  await tap(page, '[data-arm="extend"]'); await waitTask(page, 'extend');
  await tap(page, '[data-tab="health"]');
  await tap(page, '[data-posture="slouch"]'); await tap(page, '[data-bone="osteoporosis"]');
  await waitAll(page, 'b8-movement', ['parts', 'flex', 'extend', 'health']);
};

D['b8-digestion'] = async function (page) {
  await pick(page, 'view', 'journey');                     // opens with no food picked: "Next stop" is disabled until then
  const go = async (food, stops) => { await pick(page, 'food', food); await taps(page, '[data-role="next"]', stops); };
  await go('rice', 5); await waitTask(page, 'rice');       // mouth, pharynx, oesophagus, stomach, small intestine
  await go('meat', 4); await waitTask(page, 'meat');       // ... stomach
  await go('oil', 5); await waitTask(page, 'oil');         // ... small intestine
  await pick(page, 'view', 'tray');
  for (const d of ['rice', 'fish', 'greens']) await tap(page, '[data-role="dish-' + d + '"]');
  await waitAll(page, 'b8-digestion', ['rice', 'meat', 'oil', 'tray']);
};

D['b8-circulation'] = async function (page) {
  // stage order: rv, pulmonary artery, lungs, pulmonary veins, la, lv, aorta, organs, vena cava, ra; O2-rich when leaving
  const RICH = [false, false, true, true, true, true, true, false, false, false];
  await pick(page, 'mode', 'watch');
  await tap(page, '[data-role="reset"]');
  await taps(page, '[data-role="next"]', 10);
  await waitTask(page, 'lungs');
  await waitTask(page, 'organs');
  await waitTask(page, 'lap');
  // back at the right ventricle: 1 dark red (pulmonary artery) + 4 bright red = 5 right in a row with both colours
  await pick(page, 'mode', 'guess');
  for (let k = 0; k < 5; k++) {
    const { n } = await counter(page, '[data-role="stage"]');   // 1-based stage now, so RICH[n % 10] is the next one
    await tap(page, RICH[n % 10] ? '[data-role="guess-rich"]' : '[data-role="guess-poor"]');
  }
  await waitAll(page, 'b8-circulation', ['lungs', 'organs', 'lap', 'guess']);
};

D['b8-breathing'] = async function (page) {
  // the bell jar first: pulling and releasing the sheet does only "jar"; the chest then starts relaxed again
  await pick(page, 'view', 'jar');
  await tap(page, '[data-role="inhale"]');
  await waitTask(page, 'jar');
  await tap(page, '[data-role="exhale"]');
  await pick(page, 'view', 'chest');
  for (let k = 0; k < 6 && await page.locator(EX + '[data-role="inhale"]:not([disabled])').count(); k++) await tap(page, '[data-role="inhale"]');
  await waitTask(page, 'inhale');
  await tap(page, '[data-role="exhale"]');
  await waitTask(page, 'exhale');
  await pick(page, 'view', 'exchange');
  await tap(page, '[data-role="site-lung"]');
  await tap(page, '[data-role="site-tissue"]');
  await pick(page, 'view', 'air');
  await tap(page, '[data-role="sample-inhaled"]');
  await tap(page, '[data-role="sample-exhaled"]');
  await waitAll(page, 'b8-breathing', ['inhale', 'exhale', 'jar', 'exchange', 'air']);
};

D['b8-ecosystem'] = async function (page) {
  // lesson v7 (12/2026): species -> action -> prediction; the result comes after the prediction and only a right one counts
  await pick(page, 'mode', 'web');
  await pick(page, 'species', 'ran');
  await tap(page, '[data-role="remove"]');
  await pick(page, 'predict', 'up');                                  // no snakes -> frogs and rats may rise
  await waitTask(page, 'snake');
  await pick(page, 'species', 'sau');
  await tap(page, '[data-role="remove"]');
  await pick(page, 'predict', 'down');                                // no caterpillars -> frogs may fall
  await tap(page, '[data-role="ripple"]');
  await waitTask(page, 'pest');
  await tap(page, '[data-role="chain"]');
  const { total } = await counter(page, '[data-role="info"]');        // "Chain 1/N"
  await taps(page, '[data-role="chain"]', total - 1);
  await waitTask(page, 'chains');
  await pick(page, 'mode', 'sort');
  await sortAll(page, ['producer', 'consumer', 'decomposer'], 'b8-ecosystem');
  await waitAll(page, 'b8-ecosystem', ['snake', 'pest', 'chains', 'sort']);
};

/* b8-ecological-factors: at 30, 14 and 2 degrees predict the right zone, then check. */
D['b8-ecological-factors'] = async function (page) {
  const range = page.locator(EX + '[data-role="temp-slider"]').first();
  const at = async (target, zone) => {
    await range.focus();
    for (let i = 0; i < 60 && Number(await range.inputValue()) !== target; i++) {
      await page.keyboard.press(Number(await range.inputValue()) < target ? 'ArrowRight' : 'ArrowLeft');
    }
    await tap(page, '[data-zone="' + zone + '"]');
    await tap(page, '[data-action="check"]');
  };
  await at(30, 'optimal'); await waitTask(page, 'optimal');
  await at(14, 'stress'); await waitTask(page, 'stress');
  await at(2, 'lethal');
  await waitAll(page, 'b8-ecological-factors', ['optimal', 'stress', 'lethal']);
};

/* b8-fish-count: hauls are random. Count the marked fish drawn, enter the count, then choose the estimate 40 x 50 / m. */
D['b8-fish-count'] = async function (page) {
  let m = 0;
  for (let i = 0; i < 20 && m === 0; i++) {   // m = 0 gives no estimate: cast again
    await tap(page, '[data-action="cast-net"]');
    m = await page.locator(EX + '[data-role="picture"] [data-marked="true"]').count();
    await page.locator(EX + '[data-role="count"]').first().fill(String(m));
    await tap(page, '[data-action="count"]');
  }
  await waitTask(page, 'cast-net');
  await tap(page, '[data-choice][data-value="' + Math.round(40 * 50 / m) + '"]');
  await waitAll(page, 'b8-fish-count', ['cast-net', 'predict-total']);
};

/* b8-biosphere: hot + rainy, very cold, then the sea: predict first, go below 200 m and let go. */
D['b8-biosphere'] = async function (page) {
  const on = (group, id) => tap(page, '[data-group="' + group + '"][data-id="' + id + '"]');
  await on('zone', 'tropical'); await on('rain', 'wet'); await on('pred', 'wet'); await tap(page, '[data-action="check"]');
  await waitTask(page, 'rainforest');
  await on('zone', 'polar'); await on('pred', 'cold'); await tap(page, '[data-action="check"]');
  await waitTask(page, 'extreme');
  await on('mode', 'marine'); await on('sea', 'yes');
  const range = page.locator(EX + '[data-role="depth-slider"]').first();
  await range.focus();
  for (let i = 0; i < 20 && Number(await range.inputValue()) < 500; i++) await page.keyboard.press('ArrowRight');
  await waitAll(page, 'b8-biosphere', ['rainforest', 'extreme', 'marine']);
};

D['m9-square-roots'] = async function (page) {
  await pick(page, 'mode', 'area');
  const area = async () => Number((/S = (\d+)/.exec(await page.locator(EX + '[data-role="out"]').innerText()) || [])[1]);
  // walk S to 2 with the -5 / -1 / +1 buttons (starts at 7, which is not a perfect square)
  for (let k = 0; k < 20; k++) {
    const s = await area();
    if (s === 2) break;
    await tap(page, '[data-role="area-steps"] [data-step="' + (s - 2 >= 5 ? -5 : s > 2 ? -1 : 1) + '"]');
  }
  await waitTask(page, 'two');
  await taps(page, '[data-role="area-steps"] [data-step="1"]', 2);   // S = 4, a perfect square
  await waitTask(page, 'perfect');
  await pick(page, 'mode', 'abs');
  for (let k = 0; k < 20; k++) {                               // make A negative if it is not already
    const a = await page.locator(EX + '[data-role="a-point"]').getAttribute('data-x');
    if (+a < 0) break;
    await tap(page, '[data-role="a-steps"] [data-step="-1"]');
  }
  await waitTask(page, 'abs-neg');
  await pick(page, 'mode', 'formula'); await pick(page, 'a', '9'); await pick(page, 'b', '16');
  await waitAll(page, 'm9-square-roots', ['perfect', 'two', 'abs-neg', 'formula']);
};

D['p8-fluid-pressure'] = async function (page) {
  await tap(page, '[data-role="depth-btn"][data-value="14"]');       // 0 -> 14 m in one go: at least 12 m, and a jump of at least 6 m
  await waitTask(page, 'deep'); await waitTask(page, 'ear');
  await tap(page, '[data-role="depth-btn"][data-value="0"]');
  await tap(page, '[data-role="s2-btn"][data-value="80"]');          // F₂ = 400 N
  await waitAll(page, 'p8-fluid-pressure', ['deep', 'ear', 'pascal']);
};

D['p8-buoyancy'] = async function (page) {
  const object = (v) => tap(page, '[data-role="object-btn"][data-value="' + v + '"]');
  const liquid = (v) => tap(page, '[data-role="liquid-btn"][data-value="' + v + '"]');
  await liquid('water'); await object('wood'); await waitTask(page, 'float');
  await object('iron'); await waitTask(page, 'sink');
  await liquid('oil'); await object('plastic'); await liquid('water');   // the plastic block in oil first, then in water
  await waitAll(page, 'p8-buoyancy', ['float', 'sink', 'switch']);
};

D['p9-mechanical-energy'] = async function (page) {
  const slideDown = async () => { await tap(page, '[data-role="reset"]'); await taps(page, '[data-role="step"]', 4); };
  await pick(page, 'friction', 'false'); await pick(page, 'mass', '20'); await pick(page, 'height', '1');
  await slideDown(); await waitTask(page, 'bottom');
  await pick(page, 'mass', '30'); await slideDown(); await waitTask(page, 'mass');      // same height, other mass
  await pick(page, 'height', '4'); await slideDown(); await waitTask(page, 'double');   // 4x height -> 2x speed
  await pick(page, 'friction', 'true'); await slideDown();
  await waitAll(page, 'p9-mechanical-energy', ['bottom', 'mass', 'double', 'friction']);
};

D['p8-lever'] = async function (page) {
  const arm = (v) => tap(page, '[data-arm="' + v + '"]');
  const force = (v) => tap(page, '[data-force="' + v + '"]');
  await arm('0'); await waitTask(page, 'zero');
  await force('8'); await arm('0.4'); await waitTask(page, 'far');
  await force('5'); await waitTask(page, 'balance');   // 5 N at 0.4 m against 10 N at 0.2 m
  await waitAll(page, 'p8-lever', ['zero', 'far', 'balance']);
};

D['p8-circuits'] = async function (page) {
  const press = (v) => tap(page, '[data-control="' + v + '"]');
  await press('switch'); await waitTask(page, 'light');
  await press('wire'); await waitTask(page, 'gap');
  await press('wire'); await press('cell'); await waitTask(page, 'reverse');   // reconnect first, then reverse the cell
  await waitAll(page, 'p8-circuits', ['light', 'gap', 'reverse']);
};

D['p8-charges'] = async function (page) {
  const rub = () => tap(page, '[data-role="rub"]');
  await pick(page, 'pair', 'plastic-wool'); await rub(); await waitTask(page, 't-plastic');
  await pick(page, 'pair', 'glass-silk'); await rub(); await waitTask(page, 't-glass');
  await pick(page, 'test', 'same'); await waitTask(page, 't-repel');
  await pick(page, 'test', 'diff');
  await waitAll(page, 'p8-charges', ['t-plastic', 't-glass', 't-repel', 't-attract']);
};

D['p8-current-effects'] = async function (page) {
  for (const [device, task] of [['kettle', 't-thermal'], ['led', 't-light'], ['plating', 't-chemical'], ['therapy', 't-physio']]) {
    await pick(page, 'device', device); await tap(page, '[data-role="switch"]'); await waitTask(page, task);   // choosing a device opens the switch
  }
  await waitAll(page, 'p8-current-effects', ['t-thermal', 't-light', 't-chemical', 't-physio']);
};

D['p8-meters'] = async function (page) {
  const close = () => tap(page, '[data-role="switch"]');                       // any change of the setup opens the switch
  await pick(page, 'meter', 'ammeter'); await pick(page, 'position', 'series'); await close(); await waitTask(page, 't-ammeter-series');
  await pick(page, 'meter', 'voltmeter'); await pick(page, 'position', 'parallel'); await close(); await waitTask(page, 't-voltmeter-parallel');
  await pick(page, 'voltage', '4.5'); await close(); await waitTask(page, 't-voltage-6');      // the id is old, the source is 4.5 V
  await pick(page, 'position', 'series'); await close();                                       // voltmeter in series, simulator only
  await waitAll(page, 'p8-meters', ['t-ammeter-series', 't-voltmeter-parallel', 't-voltage-6', 't-wrong-place']);
};

D['p9-refraction'] = async function (page) {
  const angle = async () => +(await page.locator(EX + '[data-role="incident"]').getAttribute('data-deg'));
  const turn = (d) => tap(page, '[data-role="turn"] [data-delta="' + d + '"]');
  await pick(page, 'dir', 'in'); await pick(page, 'medium', 'water');
  if (await angle() === 0) await turn(5);
  await turn(5); await turn(5); await turn(-1);              // at least three different angles from air into water
  await waitTask(page, 'less');
  await pick(page, 'medium', 'glass'); await waitTask(page, 'glass');
  for (let k = 0; k < 40 && await angle() > 0; k++) await turn((await angle()) >= 5 ? -5 : -1);
  await waitTask(page, 'zero');
  await pick(page, 'dir', 'out'); await turn(5); await waitTask(page, 'reverse');   // 5° from glass out into air
  for (let k = 0; k < 20 && !(await checked(page, 'tir')); k++) await turn(5);      // up past the critical angle
  await waitAll(page, 'p9-refraction', ['less', 'zero', 'glass', 'reverse', 'tir']);
};

 D['p8-thermal-energy'] = async function (page) {
   const min = (v) => tap(page, '[data-min="' + v + '"]');
   const mass = (v) => tap(page, '[data-mass="' + v + '"]');
   await mass(100); await min(1); await waitTask(page, 't-heat');
   await min(3); await waitTask(page, 't-hot');
   if (await checked(page, 't-mass')) throw new Error('p8-thermal-energy: mass task ticked before 200 g was heated');
   await mass(200);                                     // still 3 minutes, already seen with 100 g
   await waitAll(page, 'p8-thermal-energy', ['t-heat', 't-hot', 't-mass']);
 };

 D['p8-bath-mix'] = async function (page) {
   await tap(page, '[data-pred-side="mid"]');           // a wrong prediction first
   if (await checked(page, 'predict-side')) throw new Error('p8-bath-mix: wrong prediction ticked the task');
   await tap(page, '[data-pred-side="cold"]'); await waitTask(page, 'predict-side');
   if (await checked(page, 'toggle-loss')) throw new Error('p8-bath-mix: loss ticked before it was switched on');
   await tap(page, '[data-toggle-loss]');               // 1 L of hot water is already in the tub
   await waitAll(page, 'p8-bath-mix', ['predict-side', 'toggle-loss']);
 };

D['p8-heat-transfer'] = async function (page) {
  const pick = (c, w) => tap(page, '[data-case="' + c + '"]').then(() => tap(page, '[data-way="' + w + '"]'));
  await pick('metal-rod', 'convection');           // chọn sai trước: không được tích
  if (await checked(page, 't-conduction')) throw new Error('p8-heat-transfer: wrong way ticked the task');
  await tap(page, '[data-way="conduction"]'); await waitTask(page, 't-conduction');
  await pick('water-pot', 'convection'); await waitTask(page, 't-convection');
  await pick('sun-earth', 'radiation');
  await waitAll(page, 'p8-heat-transfer', ['t-conduction', 't-convection', 't-radiation']);
};

D['p8-thermal-expansion'] = async function (page) {
  const slider = page.locator(EX + '[data-slider="temp"]').first();
  const right = async (n) => { await slider.focus(); for (let i = 0; i < n; i++) await page.keyboard.press('ArrowRight'); };
  await right(8); await waitTask(page, 't-compare');                       // 20 -> 60 °C, mỗi nấc 5
  await tap(page, '[data-mode="bimetallic"]');                             // mở lại từ 20 °C
  if (await checked(page, 't-bimetallic')) throw new Error('p8-thermal-expansion: bimetal ticked on opening');
  await right(8); await waitTask(page, 't-bimetallic');
  await tap(page, '[data-mode="water"]'); await right(3); await tap(page, '[data-check-density]');   // 3 °C: chưa đúng
  if (await checked(page, 't-water4c')) throw new Error('p8-thermal-expansion: 3 °C ticked the densest-water task');
  await right(1); await tap(page, '[data-check-density]');
  await waitAll(page, 'p8-thermal-expansion', ['t-compare', 't-bimetallic', 't-water4c']);
};

/* Toán 8 wave 1 (PR #29). Factor-block board: for each pair, clear, then tap the factors of the smallest common
 * denominator (read from the widget's own model, the clicks are real). */
D['m8-fractions-alg-ops'] = async function (page) {
  const pairs = await page.evaluate(() => { const m = KL.widgets['m8-fractions-alg-ops/mtc-board'].model; return m.PAIRS.map((p) => ({ id: p.id, least: m.mtc(p.den1, p.den2) })); });
  for (const p of pairs) {
    await tap(page, '[data-pair="' + p.id + '"]');
    await tap(page, '[data-role="clear"]');
    for (const f of p.least) await tap(page, '[data-add="' + f + '"]');
  }
  await waitAll(page, 'm8-fractions-alg-ops', ['build', 'extra', 'repeat']);
};

/* Two-pan balance: x2 then :2; try x values until the beam is level; then move chips (numbers left -> right,
 * x-chips right -> left), collect, divide by a, until only x is left. */
D['m8-linear-eq'] = async function (page) {
  await tap(page, '[data-role="scale-x2"]'); await tap(page, '[data-role="scale-:2"]');
  const xs = await page.locator(EX + '[data-role="xval"] [data-value]').count();
  for (let i = 0; i < xs && !(await checked(page, 'level-check')); i++) await page.locator(EX + '[data-role="xval"] [data-value]').nth(i).click();
  for (let k = 0; k < 16 && !(await checked(page, 'solve-x')); k++) {
    const chips = await page.$$eval(EX + 'svg [data-term]', (gs) => gs.map((g) => ({ side: g.getAttribute('data-side'), i: g.getAttribute('data-i'), x: /x/.test(g.textContent) })));
    const c = chips.find((t) => t.side === 'left' && !t.x) || chips.find((t) => t.side === 'right' && t.x);
    const enabled = async (r) => page.locator(EX + '[data-role="' + r + '"]').isEnabled();
    if (c) { await page.locator(EX + 'svg [data-term][data-side="' + c.side + '"][data-i="' + c.i + '"]').click(); await tap(page, '[data-role="move"]'); }
    else if (await enabled('gather')) await tap(page, '[data-role="gather"]');
    else if (await enabled('clear')) await tap(page, '[data-role="clear"]');
    else if (await enabled('divide')) await tap(page, '[data-role="divide"]');
    else break;
  }
  await waitAll(page, 'm8-linear-eq', ['move-term', 'scale-both', 'level-check', 'solve-x']);
};

/* ---- Toán 8 wave 2: shared SVG pointer helpers. Geometry (viewBox -> screen) is read from the page; every action is
 * a real mouse event at that screen point. The point must be the topmost element there, else it is reported. ---- */
/** Scroll the explore-step SVG with this viewBox to the middle of the screen (as a child would) and return it. */
async function svgOf(page, viewBox) {
  const loc = page.locator(EX + 'svg[viewBox="' + viewBox + '"]').first();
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
  await range.scrollIntoViewIfNeeded();
  const f = await range.evaluate((r) => (r.value - r.min) / (r.max - r.min));
  const box = await range.boundingBox();
  await page.mouse.click(box.x + 8 + f * (box.width - 16), box.y + box.height / 2);
  for (let k = 0; k < 60; k++) {
    const v = +(await range.inputValue());
    if (v === target) return;
    await range.press(v < target ? 'ArrowRight' : 'ArrowLeft');
  }
  throw new Error('slider never reached ' + target);
}

/* Word problems: car delay slider 1 -> 2; drag the two right distance chips (ids from the widget's pure tray model)
 * into their q cells; Interest tab, money slider to the amount the model's solveInterest gives (200). */
D['m8-word-problems'] = async function (page) {
  const ranges = page.locator(EX + 'input.wk-range');
  await slideTo(page, ranges.nth(0), 2);
  await waitTask(page, 'delay');
  const vCar = +(await ranges.nth(1).inputValue());
  const svg = await svgOf(page, '0 0 400 336');
  const placed = {};
  for (const want of ['bike', 'car']) {
    const g = await page.evaluate((a) => {
      const m = KL.widgets['m8-word-problems/table-lab'].model;
      const left = m.tray(2, a.vCar).filter((e) => !a.placed.includes(e.id));
      return { chips: m.chipBoxes(left), slots: m.slots() };
    }, { vCar, placed: Object.keys(placed) });
    const c = g.chips.find((r) => r.id === want), s = g.slots.find((r) => r.name === want);
    await svgDrag(page, svg, { x: c.x + c.w / 2, y: c.y + c.h / 2 }, { x: s.x + s.w / 2, y: s.y + s.h / 2 }, 'chip ' + want);
    placed[want] = 1;
  }
  await waitTask(page, 'fill');
  await page.locator(EX + '.wk-controls').first().locator('button').nth(1).click();
  const want = await page.evaluate(() => { const m = KL.widgets['m8-word-problems/table-lab'].model; return m.solveInterest(m.WANT, m.RA, m.RB, m.TOTAL); });
  await slideTo(page, ranges.nth(2), want);
  await waitAll(page, 'm8-word-problems', ['delay', 'fill', 'interest']);
};

/* Point lab: tap lattice points (1;0), (−1;0) on y = x² − 1, then (1;2) in the same column but off the graph;
 * Table mode: tap the value the model predicts, "Another one", tap it again. */
D['m8-functions-graphs'] = async function (page) {
  const svg = await svgOf(page, '0 0 400 252');
  const fr = await page.evaluate(() => { const m = KL.widgets['m8-functions-graphs/point-lab'].model, f = m.planeFrame();
    return [[1, 0], [-1, 0], [1, 2]].map((p) => ({ x: f.X(p[0]), y: f.Y(p[1]) })); });
  for (const p of fr) await svgTap(page, svg, p.x, p.y, 'plane point');
  await waitAll(page, 'm8-functions-graphs', ['place', 'on', 'same-x']);
  await pick(page, 'mode', 'table');
  const y = await page.evaluate(() => KL.widgets['m8-functions-graphs/point-lab'].model.predict('sq').y);
  await pick(page, 'options', String(y));
  await tap(page, '[data-role="next"]');
  await pick(page, 'options', String(y));
  await waitAll(page, 'm8-functions-graphs', ['place', 'on', 'same-x', 'predict']);
};

/* m8-thales: D từ 0,50 về 0,40 bằng phím (hai bước 0,05), rồi bấm "Làm nghiêng DE". */
D['m8-thales'] = async (page) => {
  const slider = page.locator(EX + 'input[type="range"]').first();
  await slider.focus();
  await page.keyboard.press('ArrowLeft');
  await waitTask(page, 'slide');
  await page.keyboard.press('ArrowLeft');
  await waitTask(page, 'ratio');
  await page.locator(EX + 'button', { hasText: /Làm nghiêng DE|Tilt DE/ }).first().click();
  await waitAll(page, 'm8-thales', ['slide', 'ratio', 'tilt']);
};

/* Line lab: drag the orange handle Q (tilts the line) onto the row of P, so a = 0; then tap test point A. */
D['m8-linear-function'] = async function (page) {
  const svg = await svgOf(page, '0 0 400 330');
  const q = await page.locator(EX + '[data-role="handle-a"]').evaluate((c) => ({ x: +c.getAttribute('cx'), y: +c.getAttribute('cy') }));
  const pY = +(await page.locator(EX + '[data-role="handle-b"]').getAttribute('cy'));
  await svgDrag(page, svg, q, { x: q.x, y: q.y + 50 }, 'handle Q');        // tilt first (a changes)
  await waitTask(page, 'drag-line');
  const q2 = await page.locator(EX + '[data-role="handle-a"]').evaluate((c) => ({ x: +c.getAttribute('cx'), y: +c.getAttribute('cy') }));
  await svgDrag(page, svg, q2, { x: q2.x, y: pY }, 'handle Q');           // same height as P -> flat
  await waitTask(page, 'flat-line');
  await tap(page, '[data-test="A"]');
  await waitAll(page, 'm8-linear-function', ['drag-line', 'flat-line', 'test-point']);
};

/* Slope lab (A(−3;−1) fixed): drag B to (1;−2) falls, to (1;−1) flat, to (−2;3) a = 4 steeper than slide B. */
D['m8-slope'] = async function (page) {
  const svg = await svgOf(page, '0 0 400 230');
  const pos = (x, y) => ({ x: 80 + (x + 4) * 30, y: 16 + (4 - y) * 30 });   // the widget's own grid: u = 30, X0 = (400 - 240) / 2 = 80, Y0 = 16
  const B = () => page.locator(EX + '[data-role="handle-b"]').evaluate((c) => ({ x: +c.getAttribute('cx'), y: +c.getAttribute('cy') }));
  for (const t of [[1, -2], [1, -1], [-2, 3]]) await svgDrag(page, svg, await B(), pos(t[0], t[1]), 'point B');
  await waitAll(page, 'm8-slope', ['drag', 'down', 'flat', 'steep']);
};

D['m8-data-charts'] = async function (page) {
  for (const [data, chart, task] of [['share', 'pie', 'pick-pie'], ['trend', 'line', 'pick-line'], ['compare', 'double-bar', 'pick-double']]) {
    for (const v of [data, chart, 'lock']) await tap(page, 'button[data-value="' + v + '"]');
    await waitTask(page, task);
  }
  await waitAll(page, 'm8-data-charts', ['pick-pie', 'pick-line', 'pick-double']);
};

D['b8-excretion'] = async function (page) {
  await pick(page, 'view', 'filter');
  await tap(page, '[data-role="pred-no"]');
  await waitTask(page, 'predict');
  await tap(page, '[data-role="run-filter"]');
  await waitTask(page, 'filter');
  await pick(page, 'view', 'pathway');
  for (const s of ['kidney', 'ureter', 'bladder', 'urethra']) await tap(page, '[data-role="step-' + s + '"]');
  await waitTask(page, 'pathway');
  await pick(page, 'view', 'water');
  await tap(page, '[data-role="water-low"]');
  await tap(page, '[data-role="water-enough"]');
  await waitAll(page, 'b8-excretion', ['predict', 'filter', 'pathway', 'water']);
};

/* Lab report: fasting glucose inside the band, then 7.4 (7.0 or more), then a female uric acid reading above the band. */
D['b8-homeostasis'] = async function (page) {
  const range = page.locator(EX + '[data-role="value-slider"]');
  await tap(page, '[data-role="test-glucose"]');
  await slideTo(page, range, 5);
  await waitTask(page, 'normal-glucose');
  await slideTo(page, range, 7.4);
  await waitTask(page, 'high-glucose');
  await tap(page, '[data-role="test-uric"]');
  await tap(page, '[data-role="sex-female"]');
  await slideTo(page, range, 400);
  await waitAll(page, 'b8-homeostasis', ['normal-glucose', 'high-glucose', 'female-uric']);
};

D['b8-nerves-senses'] = async function (page) {
  await pick(page, 'view', 'signal');
  await tap(page, '[data-role="pred-cns"]');
  await waitTask(page, 'predict');
  await taps(page, '[data-role="sig-next"]', 4);
  await tap(page, '[data-role="sig-stim"]');
  await taps(page, '[data-role="sig-next"]', 4);
  await waitTask(page, 'signal');
  await pick(page, 'view', 'eye');
  await tap(page, '[data-role="eye-myopia"]');
  await tap(page, '[data-role="eye-myopia_fix"]');
  await waitTask(page, 'eye');
  await pick(page, 'view', 'ear');
  for (const s of ['outer', 'middle', 'inner', 'brain']) await tap(page, '[data-role="ear-' + s + '"]');
  await waitAll(page, 'b8-nerves-senses', ['predict', 'signal', 'eye', 'ear']);
};

D['c8-stoichiometry'] = async function (page) {
  const ranges = page.locator(EX + 'input.wk-range');
  await slideTo(page, ranges.nth(0), 9); await waitTask(page, 't-zn');      // 0.9 mol of Zn
  await pick(page, 'reaction', 'fe2o3-h2');
  if (await checked(page, 't-fe')) throw new Error('t-fe ticked by switching the reaction only');
  await slideTo(page, ranges.nth(0), 12); await waitTask(page, 't-fe');     // 1.2 mol of Fe₂O₃
  await slideTo(page, ranges.nth(1), 80); await waitTask(page, 't-yield');  // yield 80%
  await waitAll(page, 'c8-stoichiometry', ['t-zn', 't-fe', 't-yield']);
};

D['c8-reaction-rate'] = async function (page) {
  const press = (factor) => tap(page, 'button[data-factor="' + factor + '"]');
  await press('temp');                                                       // the temperature button belongs to no task
  for (const t of ['t-conc', 't-surface', 't-cat']) if (await checked(page, t)) throw new Error('c8-reaction-rate: ' + t + ' ticked by the temperature button');
  await press('conc'); await waitTask(page, 't-conc');
  await press('surface'); await waitTask(page, 't-surface');
  await press('catalyst');
  await waitAll(page, 'c8-reaction-rate', ['t-conc', 't-surface', 't-cat']);
};

D['c8-acids-bases'] = async function (page) {
  await pick(page, 'solution', 'Limewater');      // no task names limewater
  await pick(page, 'solution', 'Vinegar'); await waitTask(page, 'acid');
  await pick(page, 'solution', 'Pure water'); await waitTask(page, 'neutral');
  await pick(page, 'solution', 'Soapy water'); await waitTask(page, 'base');
  await waitAll(page, 'c8-acids-bases', ['acid', 'neutral', 'base']);
};

D['c8-lab-safety'] = async function (page) {
  const judge = async (id, choice) => { await tap(page, 'button[data-case="' + id + '"]'); await tap(page, 'button[data-choice="' + choice + '"]'); };
  await judge('pour-label-up', 'safe'); await waitTask(page, 'chemical');
  await judge('return-leftover', 'unsafe');
  await judge('dc-led-resistor', 'safe'); await waitTask(page, 'electric');
  await judge('wet-hands-plug', 'unsafe');                                   // the fourth right answer
  await waitAll(page, 'c8-lab-safety', ['chemical', 'electric', 'four']);
};

D['b8-hormones'] = async function (page) {
  await pick(page, 'view', 'compare');
  await tap(page, '[data-role="pred-nerve"]');
  await waitTask(page, 'predict');
  await tap(page, '[data-role="fire-signals"]');
  await waitTask(page, 'compare');
  await pick(page, 'view', 'glands');
  for (const g of ['pituitary', 'thyroid', 'adrenal', 'pancreas']) await tap(page, '[data-role="gland-' + g + '"]');
  await waitTask(page, 'glands');
  await pick(page, 'view', 'glucose');
  await tap(page, '[data-role="glucose-high"]');
  await tap(page, '[data-role="glucose-low"]');
  await waitAll(page, 'b8-hormones', ['predict', 'compare', 'glands', 'glucose']);
};

D['b8-skin-temperature'] = async function (page) {
  await pick(page, 'view', 'thermo');
  await tap(page, '[data-role="pred-dilate"]');
  await waitTask(page, 'predict');
  await tap(page, '[data-role="env-hot"]');
  await tap(page, '[data-role="env-cold"]');
  await waitTask(page, 'thermo');
  await pick(page, 'view', 'layers');
  for (const l of ['epidermis', 'dermis', 'fat']) await tap(page, '[data-role="layer-' + l + '"]');
  await waitTask(page, 'layers');
  await pick(page, 'view', 'care');
  await tap(page, '[data-role="care-clean"]');
  await tap(page, '[data-role="care-dirty"]');
  await waitAll(page, 'b8-skin-temperature', ['predict', 'thermo', 'layers', 'care']);
};

D['b8-populations-communities'] = async function (page) {
  // lesson v5 (12/2026): the child answers first; only the first answer of each case counts, so every tap here is a right first answer
  await pick(page, 'view', 'classify');
  await tap(page, '[data-role="pred-comm"]');                         // stream with many species -> community
  await waitTask(page, 'predict');
  // scenarios in order: lotus (population), pond_fish (community), forest (community), cabbage (population); 3 of 4 are enough
  await tap(page, '[data-role="pick-population"]');
  await tap(page, '[data-role="next-card"]');
  await tap(page, '[data-role="pick-community"]');
  await tap(page, '[data-role="next-card"]');
  await tap(page, '[data-role="pick-community"]');
  await waitTask(page, 'classify');
  await pick(page, 'view', 'density');
  // first round: A declining, B growing, C stable
  for (const [letter, trend] of [['A', 'declining'], ['B', 'growing'], ['C', 'stable']]) { await pick(page, 'pyramid', letter); await pick(page, 'trend', trend); }
  await waitTask(page, 'pyramids');
  await pick(page, 'view', 'diversity');
  // [first place, second place, which one has more species (0 or 1)]
  for (const [a, b, more] of [['grassland', 'tropical', '1'], ['desert', 'tropical', '1'], ['temperate', 'desert', '0']]) {
    await pick(page, 'biome', a); await pick(page, 'biome', b); await pick(page, 'more', more);
  }
  await waitAll(page, 'b8-populations-communities', ['predict', 'classify', 'pyramids', 'diversity']);
};

D['c8-oxides'] = async function (page) {
  const next = async (n) => { for (let i = 0; i < n; i++) await tap(page, '[data-role="next"]'); };
  await pick(page, 'class', 'acid'); await pick(page, 'class', 'base');                               // CaO: wrong first, so it does not count
  await next(1); await pick(page, 'class', 'base'); await waitTask(page, 't-base');                   // CuO
  await next(2); await pick(page, 'class', 'acid'); await waitTask(page, 't-acid');                   // CO₂
  await next(3); await pick(page, 'class', 'amphoteric'); await waitTask(page, 't-special');          // Al₂O₃
  await waitAll(page, 'c8-oxides', ['t-base', 't-acid', 't-special']);
};

D['c8-salts'] = async function (page) {
  await pick(page, 'cation', 'Ca'); await pick(page, 'anion', 'CO3'); await waitTask(page, 't-agcl');   // CaCO₃
  await pick(page, 'anion', 'SO4'); await waitTask(page, 't-baso4');                                    // CaSO₄
  await pick(page, 'cation', 'Na'); await pick(page, 'anion', 'CO3'); await waitTask(page, 't-naco3');  // Na₂CO₃
  await waitAll(page, 'c8-salts', ['t-agcl', 't-baso4', 't-naco3']);
};

D['c8-fertilizers'] = async function (page) {
  await pick(page, 'mass', '50'); await pick(page, 'blend', '16-16-8'); await waitTask(page, 't-16168');
  await pick(page, 'blend', '6-12-24'); await tap(page, '[data-role="claim"]'); await waitTask(page, 't-highk');   // 24% K₂O is the highest
  await pick(page, 'mass', '25');                                            // the same blend was just seen at 50 kg
  await waitAll(page, 'c8-fertilizers', ['t-16168', 't-highk', 't-25kg']);
};

D['b8-environment'] = async function (page) {
  // lesson v5 (12/2026): the child answers first; only the first answer of each case counts, so every tap here is a right first answer
  await pick(page, 'view', 'control');
  await tap(page, '[data-role="pred-spike"]');                         // no lynx left: hares shoot up, then drop
  await tap(page, '[data-role="mode-no-pred"]');
  await tap(page, '[data-role="mode-balanced"]');
  await tap(page, '[data-role="read-range"]');                         // the sentence appears after both graphs
  await waitTask(page, 'predict');
  await waitTask(page, 'control');
  await pick(page, 'view', 'impact');
  // first round: place of the right consequence for each impact (model.optionOrder(0, i))
  for (const [id, place] of [['forest', 2], ['water', 0], ['air', 1]]) {
    await tap(page, '[data-role="imp-' + id + '"]');
    await tap(page, '[data-role="guess-' + place + '"]');
  }
  await waitTask(page, 'impact');
  await pick(page, 'view', 'action');
  await tap(page, '[data-role="act-treat"]');
  await tap(page, '[data-role="act-next"]');
  await tap(page, '[data-role="act-solar"]');                          // 2 of 3 right at the first try is enough
  await waitAll(page, 'b8-environment', ['predict', 'control', 'impact', 'action']);
};

D['m8-similar'] = async function (page) {
  const k = page.locator(EX + 'input[type="range"]').first();
  await k.focus();
  await page.keyboard.press('Home');                 // k = 0.5
  await page.keyboard.press('ArrowRight');           // 0.75
  await page.keyboard.press('ArrowRight');           // 1 (each key also sends "change", which t-k1 needs)
  await page.locator(EX + 'button', { hasText: 'c.g.c' }).first().click();
  await page.locator(EX + 'button', { hasText: 'g.g' }).last().click();
  await waitAll(page, 'm8-similar', ['t-scale', 't-k1', 't-cgc', 't-gg']);
};

/* Hình chóp đều: đổi sang chóp tam giác, đổi a, TĂNG h (giảm h không được tính), mở khai triển. */
D['m8-pyramids'] = async function (page) {
  await page.locator(EX + 'button', { hasText: 'Chóp tam giác đều' }).first().click();
  const r = page.locator(EX + 'input[type="range"]');
  await r.nth(0).focus(); await page.keyboard.press('ArrowRight');   // a: 9 -> 11
  await r.nth(1).focus(); await page.keyboard.press('ArrowRight');   // h: 6 -> 7
  await page.locator(EX + 'button', { hasText: 'Khai triển' }).first().click();
  await waitAll(page, 'm8-pyramids', ['t-switch', 't-edge', 't-height', 't-net']);
};

// Day A: 15h is the lowest reading (70), 21h the highest (180, band 151–200).
D['b8-air-quality'] = async function (page) {
  await tap(page, '[data-hour="15"]');
  await waitTask(page, 'pick-run');
  await pick(page, 'view', 'peak');
  await tap(page, '[data-hour="21"]');
  await tap(page, '[data-level="bad"]');
  await waitAll(page, 'b8-air-quality', ['pick-run', 'pick-peak']);
};

// Day A: UV is highest and the shadow shortest at 12h; the complete protection includes shade.
D['b8-uv-index'] = async function (page) {
  await tap(page, '[data-hour="12"]');
  await waitTask(page, 'pick-shadow-warn');
  await pick(page, 'view', 'cover');
  await tap(page, '[data-cover="shade-full"]');
  await waitAll(page, 'b8-uv-index', ['pick-shadow-warn', 'pick-cover']);
};

D['m9-radical-simplify'] = async function (page) {
  // two numbers through all steps of "factor out", then one simple and one conjugate rationalisation
  await pick(page, 'mode', 'outside');
  for (const n of ['12', '45']) { await pick(page, 'outside-pick', n); await taps(page, '[data-role="next-step"]', 2); }
  await waitAll(page, 'm9-radical-simplify', ['out-step', 'out-second']);
  await pick(page, 'mode', 'rat');
  for (const r of ['r2', 'r3']) { await pick(page, 'rat-pick', r); await taps(page, '[data-role="next-step"]', 2); }
  await waitAll(page, 'm9-radical-simplify', ['out-step', 'out-second', 'rat-simple', 'rat-conj']);
};

D['p6-time'] = async function (page) {
  const FINISH = 348;   // x of the red line in the drawn track; data-front is the front of the blue dot
  const front = async () => +(await page.locator(EX + '[data-role="track-wrap"] .runner').first().getAttribute('data-front'));
  /** set to 0, start, watch the dot, stop when it touches the line */
  const run = async (reset) => {
    if (reset) await tap(page, '[data-role="reset"]');
    await tap(page, '[data-role="start"]');
    const end = Date.now() + 30000;
    while (Date.now() < end && await front() < FINISH) await page.waitForTimeout(20);
    await tap(page, '[data-role="stop"]');
  };
  const tool = async (task, clock) => { await pick(page, 'tool-row', task); await tap(page, '[data-role="tool-choice"] [data-tool="' + clock + '"]'); };

  await pick(page, 'dist-row', '30');
  await pick(page, 'speed-row', '10');
  await tap(page, '[data-role="sim"]');   // the sample does not count, nor does a run started from its time
  await run(false);
  for (const id of ['run-once', 'change-dist', 'close-stop']) if (await checked(page, id)) throw new Error('p6-time: "' + id + '" ticked by a run that did not start at 0');
  for (let i = 0; i < 4 && !(await checked(page, 'close-stop')); i++) await run(true);   // a slow machine may stop late once
  await waitTask(page, 'change-dist');

  await tool('sprint60', 'stopwatch');
  if (await checked(page, 'pick-tool')) throw new Error('p6-time: one clock was enough for pick-tool');
  await tool('classPeriod', 'wall-clock');
  await waitAll(page, 'p6-time', ['run-once', 'change-dist', 'close-stop', 'pick-tool']);
};

D['c6-substances'] = async function (page) {
  const board = {
    origin: { bamboo: 'natural', pebble: 'natural', 'glass-cup': 'manmade', bowl: 'manmade', fish: 'natural' },
    living: { jumper: 'nonliving', cloud: 'nonliving', key: 'nonliving', moss: 'living', earthworm: 'living' },
    props: { 'sugar-dissolve': 'physical', 'copper-conduct': 'physical', 'sugar-burn': 'chemical', 'choco-melt': 'physical', 'iron-rust': 'chemical' }
  };
  const sort = async (mode) => { for (const [card, bucket] of Object.entries(board[mode])) await tap(page, '[data-card="' + card + '"][data-bucket="' + bucket + '"]'); };
  await pick(page, 'tabs', 'origin'); await sort('origin');
  await waitTask(page, 'sort-origin');
  await pick(page, 'tabs', 'living'); await tap(page, '[data-role="other-set"]'); await sort('living');   // the second set of cards
  await waitTask(page, 'sort-living');
  await pick(page, 'tabs', 'props'); await sort('props');
  await waitAll(page, 'c6-substances', ['sort-origin', 'sort-living', 'sort-props', 'full-board']);
};

D['b8-body-overview'] = async function (page) {
  const match = async (organ, system) => { await tap(page, '[data-role="organ-' + organ + '"]'); await tap(page, '[data-role="sys-' + system + '"]'); };
  await match('heart', 'circulation');
  await waitTask(page, 'thoracic');
  await match('stomach', 'digestion');
  await waitTask(page, 'abdominal');
  await match('brain', 'nervous');
  await match('kidneys', 'excretion');
  await waitAll(page, 'b8-body-overview', ['thoracic', 'abdominal', 'four']);
};

/* b8-herd-immunity: predict, then let the slider go exactly at the lowest level where the chain fades out (84%, 94%). */
D['b8-herd-immunity'] = async function (page) {
  const range = page.locator(EX + '[data-role="cov-slider"]').first();
  const letGoAt = async (target) => {
    await range.focus();
    for (let i = 0; i < 60; i++) {
      const now = Number(await range.inputValue());
      if (now === target) return;
      await page.keyboard.press(now < target ? 'ArrowRight' : 'ArrowLeft');
    }
    throw new Error('b8-herd-immunity: slider never reached ' + target);
  };
  await tap(page, '[data-role="pred-higher"]');
  await tap(page, '[data-disease="r6"]');
  await letGoAt(84);
  await waitTask(page, 'herd-r6');
  await tap(page, '[data-disease="r15"]');
  await letGoAt(94);
  await waitAll(page, 'b8-herd-immunity', ['herd-r6', 'herd-r15']);
};

/* b8-blood-donation: predict, look at an early day, then count 84 days from the donation date shown and confirm. */
D['b8-blood-donation'] = async function (page) {
  await tap(page, '[data-predict="plasma"]');
  await page.locator(EX + '[data-date]').first().click();
  await waitTask(page, 'compare-speeds');
  const given = await page.locator(EX + '[data-donated]').first().getAttribute('data-donated');
  const [d, m] = given.split('/').map(Number);
  const day = new Date(Date.UTC(2027, m - 1, d + 84));
  await tap(page, '[data-date="' + day.getUTCDate() + '/' + (day.getUTCMonth() + 1) + '"]');
  await tap(page, '[data-action="confirm"]');
  await waitAll(page, 'b8-blood-donation', ['compare-speeds', 'confirm-eligible']);
};

D['b8-reproduction'] = async function (page) {
  await tap(page, '[data-pred-organs="gonads"]');
  await tap(page, '[data-sex="female"]');
  await tap(page, '[data-sex="male"]');
  await waitTask(page, 'organs');
  await tap(page, '[data-tab="fert"]');
  await tap(page, '[data-pred-fert="oviduct"]');
  await tap(page, '[data-stage="fertilization"]');
  await waitTask(page, 'fert');
  await tap(page, '[data-stage="implantation"]');
  await waitTask(page, 'implant');
  await tap(page, '[data-tab="cycle"]');
  await tap(page, '[data-pred-cycle="sheds"]');
  await tap(page, '[data-cycle="unfertilized"]');
  await tap(page, '[data-cycle="fertilized"]');
  await waitAll(page, 'b8-reproduction', ['organs', 'fert', 'implant', 'cycle']);
};

/* p9-rooftop-solar (L89-LM8): pick a city, then tap + until the monthly bar reaches 300 kWh (task ticks itself). */
D['p9-rooftop-solar'] = async function (page) {
  for (const [city, task] of [['lamdong', 'size-lam-dong'], ['hanoi', 'size-hcm']]) {
    await tap(page, '[data-city="' + city + '"]');
    for (let i = 0; i < 12 && !(await checked(page, task)); i++) await tap(page, '[data-action="plus"]');
    await waitTask(page, task);
  }
  await waitAll(page, 'p9-rooftop-solar', ['size-lam-dong', 'size-hcm']);
};

module.exports = D;
