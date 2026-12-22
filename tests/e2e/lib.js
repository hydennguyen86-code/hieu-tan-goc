/* [Fable] Playwright helpers shared by e2e scripts. They drive the REAL UI over file:// (double-click scenario).
 * Playwright is not a dependency of the app. Resolution order: local node_modules, then PLAYWRIGHT_PATH,
 * then the global install of the build machine.
 */
'use strict';
/** A wrong numeric answer outside the tolerance. Rounded to 2 decimals so it never looks like "5.001": one separator
 *  followed by exactly 3 digits is ambiguous (5001 or 5,001) and the app asks which number was meant instead of grading. */
function wrongNumber(q) { return String(Math.round((q.answer + 1 + Math.ceil(q.tolerance || 0)) * 100) / 100); }
const path = require('path');
const fs = require('fs');
const ROOT = path.join(__dirname, '..', '..');

function requirePlaywright() {
  const tries = ['playwright', process.env.PLAYWRIGHT_PATH, '/opt/npm-tools/node_modules/playwright', 'playwright-core'].filter(Boolean);
  for (const t of tries) { try { return require(t); } catch (e) { /* next */ } }
  throw new Error('Playwright not found. Run "npm i -D playwright" or set PLAYWRIGHT_PATH.');
}

function browserType() {
  const name = process.env.BROWSER || 'chromium';
  if (!['chromium', 'webkit'].includes(name)) throw new Error('BROWSER must be chromium or webkit.');
  return requirePlaywright()[name];
}

const VIEWPORTS = { desktop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };

/** Opens index.html from disk. Returns { browser, context, page, errors } - errors collects console errors,
 *  page errors and failed LOCAL requests (network failures to phet/youtube are expected offline and ignored). */
async function open(opts) {
  opts = opts || {};
  // CHROME_PATH: drive an installed Chrome with playwright-core (no downloaded browsers needed)
  const browser = await browserType().launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const context = await browser.newContext({
    viewport: VIEWPORTS[opts.viewport || 'desktop'], acceptDownloads: true, ...opts.context
  });
  // Shrink the guard's waiting times (reading bars, blind-click threshold) so runs stay fast; the LOGIC is unchanged.
  await context.addInitScript((scale) => { window.__KL_TIME_SCALE = scale; }, opts.timeScale == null ? 0.01 : opts.timeScale);
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/phet\.colorado\.edu|youtube\.com|net::ERR_(INTERNET|NAME|TUNNEL|PROXY|CONNECTION|CERT)/.test(m.text() + ' ' + (m.location().url || ''))) errors.push('console: ' + m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  // ERR_ABORTED: the page moved on (reload, new hash) while a font was still loading; nothing is missing
  page.on('requestfailed', (r) => { const why = (r.failure() || {}).errorText || ''; if (r.url().startsWith('file:') && !/ERR_ABORTED/.test(why)) errors.push('requestfailed: ' + r.url() + ' ' + why); });
  await page.goto('file://' + path.join(ROOT, 'index.html') + (opts.hash || ''));
  await page.waitForSelector('html[data-ready="1"]');
  return { browser, context, page, errors };
}

async function pickProfile(page, id) {
  await page.click('[data-profile="' + id + '"]');
  await page.waitForSelector('.home');
}

let _defaultShotsDir = null;
/** Output directory for screenshots/reports: honors SHOTS env var (CI/custom), else per-run dir outside worktree. */
function shotsDir(label) {
  if (process.env.SHOTS) return process.env.SHOTS;
  if (!_defaultShotsDir) {
    const outMgr = require(path.join(ROOT, 'tools', 'test-output'));
    _defaultShotsDir = outMgr.createRunDir({ label: label || 'e2e' }).runDir;
  }
  return _defaultShotsDir;
}

async function shot(page, name) {
  const dir = shotsDir('e2e');
  fs.mkdirSync(dir, { recursive: true });
  // full-page captures repeat sticky elements mid-page, so pin the header and hide toasts just for the picture
  const tag = await page.addStyleTag({ content: '.header{position:static!important}.toasts{display:none!important}' });
  await page.screenshot({ path: path.join(dir, name + '.png'), fullPage: true, animations: 'disabled' });
  await tag.evaluate((el) => el.remove());
}

/** No horizontal scrolling: the document must not be wider than the viewport. */
async function assertNoHScroll(page, label) {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (over > 1) throw new Error('Horizontal scroll (' + over + 'px) at ' + label);
}

/** Open the Parents page: sets the PIN on first use (PIN 2468, recovery answer "sai gon"), enters it afterwards. */
async function enterParent(page, pin) {
  pin = pin || '2468';
  await page.click('[data-nav="parent"]');
  await page.waitForSelector('[data-view="parent-setup"], [data-view="parent-gate"], [data-view="parent"]');
  if (await page.locator('[data-view="parent"]').count()) return;
  if (await page.locator('[data-view="parent-setup"]').count()) {
    await page.fill('[data-role="pin-new"]', pin); await page.fill('[data-role="pin-again"]', pin);
    await page.fill('[data-role="pin-question"]', 'Thanh pho noi bo me gap nhau?'); await page.fill('[data-role="pin-answer"]', 'Sai Gon');
    await page.click('[data-act="pin-save"]');
  } else { await page.fill('[data-role="pin"]', pin); await page.click('[data-act="gate-enter"]'); }
  await page.waitForSelector('[data-view="parent"]');
}

/** Parents' page (js/parent-layout.js): show the child that holds `sel` and open every folded section around it, like a parent would. */
async function reveal(page, sel) {
  await page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) return;
    const box = el.closest('.parent-profile[data-profile]');
    if (box && box.hidden) { const tab = document.querySelector('[data-parent-tab="' + box.getAttribute('data-profile') + '"]'); if (tab) tab.click(); }
    for (let d = el.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) d.open = true;
  }, sel);
}

async function next(page) { await page.click('[data-act="step-next"]'); }
async function waitStep(page, step) { await page.waitForSelector('.step-body[data-step="' + step + '"]'); }

/** After a wrong mcq answer: wait for the understanding gate and answer it (rightly by default). */
async function passGate(page, box, opts) {
  opts = opts || {};
  await box.locator('[data-gate]').waitFor();
  const correct = await box.evaluate((el) => el.klGate.correctIndex);
  const n = await box.locator('.gate-opt').count();
  const pick = opts.wrong ? (correct + 1) % n : correct;
  await box.locator('.gate-opt[data-g="' + pick + '"]').click();
  if (!opts.wrong) await box.locator('[data-retry]').waitFor();
}
/** After a wrong answer on other question types: wait out the reading bar and acknowledge. */
async function ackRead(box) { await box.locator('[data-act="read-ack"]').click(); }
/** Click an mcq option like a child who has read the question (waits past the blind-click threshold; retries if flagged). */
async function clickOpt(page, box, idx) {
  await box.scrollIntoViewIfNeeded();
  for (let i = 0; i < 6; i++) {
    await page.waitForTimeout(160);   // comfortably past the (shrunken) blind-click threshold
    if (await box.locator('[data-conf="sure"][aria-pressed="false"]').count()) await box.locator('[data-conf="sure"]').click();   // confidence tier, when the guard asks for it
    await box.locator('.q-body .opt[data-opt="' + idx + '"]').click();
    await page.waitForTimeout(30);
    if (!(await box.locator('[data-fast]').count())) return;
    const state = await box.evaluate((el) => el.getAttribute('data-done') + el.getAttribute('data-locked'));
    if (state !== '00') return;
    if (await box.locator('[data-conf="sure"]').count()) await box.locator('[data-conf="sure"]').click();
  }
}

/** Which wording is on screen right now. Passing the understanding gate swaps in the next q.variants[i]
 *  AND reshuffles, so the correct option index of the base question is no longer valid. */
async function liveVariant(box, q) {
  if (q.type !== 'mcq' || !(q.variants || []).length) return q;
  const plain = (s) => String(s || '').replace(/\s+/g, ' ').trim();
  const p = plain(await box.locator('.q-prompt').first().innerText());
  const cands = [q].concat(q.variants.map((v) => Object.assign({}, q, v)));
  return cands.find((c) => p.indexOf(plain(c.prompt.vi)) === 0) || q;
}

/** Answer one rendered question through the UI. mode 'right' | 'wrong-first' (one wrong try, gate/acknowledge, then right). */
async function answer(page, lessonId, where, q, mode) {
  const box = page.locator('.question[data-qid="' + q.id + '"]');
  await box.scrollIntoViewIfNeeded();
  if (await box.locator('[data-conf="sure"]').count()) await box.locator('[data-conf="sure"]').click();
  if (q.type === 'mcq') {
    if (mode === 'wrong-first') { await clickOpt(page, box, q.options.findIndex((o) => !o.correct)); await passGate(page, box); q = await liveVariant(box, q); }
    await clickOpt(page, box, q.options.findIndex((o) => o.correct));
  } else if (q.type === 'multi') {
    if (mode === 'wrong-first') {
      const w = q.options.findIndex((o) => !o.correct);
      await box.locator('.opt[data-opt="' + w + '"]').click();
      await box.locator('[data-act="check"]').click();
      await ackRead(box);
      await box.locator('.opt[data-opt="' + w + '"]').click();
    }
    for (let i = 0; i < q.options.length; i++) if (q.options[i].correct) await box.locator('.opt[data-opt="' + i + '"]').click();
    await box.locator('[data-act="check"]').click();
  } else if (q.type === 'order') {
    // shuffled order is never the solved one. On the retry, items already in their right place stay fixed ([data-kept], no arrows)
    // and the arrows of the others jump over them, so bubbling each item up to its place still works.
    if (mode === 'wrong-first') { await box.locator('[data-act="check"]').click(); await ackRead(box); }
    for (let target = 0; target < q.items.length; target++) {
      for (let guard = 0; guard < 20; guard++) {
        const order = await box.locator('.order-item').evaluateAll((els) => els.map((e) => +e.getAttribute('data-item')));
        const pos = order.indexOf(target);
        if (pos === target) break;
        await box.locator('.order-item').nth(pos).locator('[data-move="up"]').click();
      }
    }
    await box.locator('[data-act="check"]').click();
  } else if (q.type === 'numeric') {
    if (mode === 'wrong-first') { await box.locator('.num-input').fill(wrongNumber(q)); await box.locator('[data-act="check"]').click(); await ackRead(box); }
    await box.locator('.num-input').fill(String(q.answer).replace('.', ','));
    await box.locator('[data-act="check"]').click();
  } else if (q.type === 'classify') {
    const place = async (i, bucket) => {
      await box.locator('.cl-pool .cl-item[data-item="' + i + '"]').click();
      await box.locator('.cl-zone[data-bucket="' + bucket + '"] .cl-zone-title').click();
    };
    if (mode === 'wrong-first') {
      const other = q.buckets.find((b) => b.id !== q.items[0].bucket).id;
      await place(0, other);
      for (let i = 1; i < q.items.length; i++) await place(i, q.items[i].bucket);
      await box.locator('[data-act="check"]').click();
      await ackRead(box);
      // the retry keeps the cards that were already in the right group (locked, [data-kept]); only the misplaced ones are back in the pool
      const back = await box.locator('.cl-pool .cl-item').evaluateAll((els) => els.map((e) => +e.getAttribute('data-item')));
      for (const i of back) await place(i, q.items[i].bucket);
    } else {
      for (let i = 0; i < q.items.length; i++) await place(i, q.items[i].bucket);
    }
    await box.locator('[data-act="check"]').click();
  } else if (q.type === 'open') {
    // own words: write the model answer, show the key points, tick them all, finish (same flow as tests/e2e/open-question.js)
    await box.locator('[data-role="open-input"]').fill((q.model && (q.model.vi || q.model.en)) || 'Con nghĩ là vì lý do này, và con giải thích như vậy.');
    await box.locator('[data-act="open-show"]').click();
    const n = await box.locator('[data-point]').count();
    for (let i = 0; i < n; i++) await box.locator('[data-point="' + i + '"]').check();
    await box.locator('[data-act="open-done"]').click();
  } else throw new Error('Unknown question type ' + q.type);
  await page.waitForSelector('.question[data-qid="' + q.id + '"][data-done="1"]');
  void lessonId; void where;
}

/** One question per screen (focus mode on touch screens, grades 1–2): "Next question" brings q on screen.
 *  False when q is already answered (a step the learner comes back to opens on its last question): nothing to do. */
async function nextQuestion(page, q) {
  const box = page.locator('.question[data-qid="' + q.id + '"]');
  if ((await box.getAttribute('data-done')) === '1') return false;
  if (await box.isVisible()) return true;
  const btn = page.locator('[data-act="q-next"]:visible');
  if (await btn.count()) await btn.first().click();
  await box.waitFor({ state: 'visible' });
  return true;
}

/** Walk a whole lesson through the UI. opts: { wrong: [question ids answered wrong first], rating: 'good', onStep(step) async hook, explore(page) async custom driver }.
 *  Ends on the "done" screen. Returns the lesson data read from the page. */
async function runLesson(page, id, opts) {
  opts = opts || {};
  const lesson = await page.evaluate(async (x) => { await KL.loader.ensureLesson(x); return JSON.parse(JSON.stringify(KL.lessons[x])); }, id);
  const mode = (q) => ((opts.wrong || []).includes(q.id) ? 'wrong-first' : 'right');
  const hookFn = async (s) => { if (opts.onStep) await opts.onStep(s); };
  await page.goto('file://' + path.join(ROOT, 'index.html') + '#/lesson/' + id + '/hook');
  await waitStep(page, 'hook');
  const hookOpt = page.locator('.step-body[data-step="hook"] .opt[data-opt="0"]');
  if (await hookOpt.isEnabled()) await hookOpt.click();   // already answered when the learner comes back to a started lesson
  await hookFn('hook'); await next(page);

  await waitStep(page, 'explore');
  if (opts.explore) await opts.explore(page);
  for (const t of lesson.steps.explore.tasks) {
    const cb = page.locator('[data-task="' + t.id + '"]');
    if (!(await cb.isChecked())) await cb.check();
  }
  await hookFn('explore'); await next(page);

  await waitStep(page, 'why');
  // Focus mode and grades 1–2 open the chain piece by piece: a check appears once the chain before it is read, so open and answer in turn.
  const checks = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), answered = new Set();
  for (let guard = 0; guard < 80; guard++) {
    const more = page.locator('[data-act="chain-next"]:visible');
    if (await more.count()) { await more.first().click(); continue; }
    const q = checks.find((c) => !answered.has(c.id));
    if (!q || !(await page.locator('.question[data-qid="' + q.id + '"]').isVisible())) break;
    await answer(page, id, 'why', q, mode(q)); answered.add(q.id);
  }
  for (const q of checks) if (!answered.has(q.id)) await answer(page, id, 'why', q, mode(q));
  await hookFn('why'); await next(page);

  await waitStep(page, 'summary');
  await hookFn('summary'); await next(page);

  await waitStep(page, 'practice');
  for (const q of lesson.steps.practice.questions) { if (await nextQuestion(page, q)) await answer(page, id, 'practice', q, mode(q)); }
  await hookFn('practice'); await next(page);

  await waitStep(page, 'apply');
  for (const q of lesson.steps.apply.questions) { if (await nextQuestion(page, q)) await answer(page, id, 'apply', q, mode(q)); }
  await hookFn('apply'); await next(page);

  await waitStep(page, 'review');
  for (let i = 0; i < lesson.steps.review.cards.length; i++) {
    await page.click('.review-stage [data-act="flip"]');
    await page.click('.review-stage [data-rate="' + (opts.rating || 'good') + '"]');
  }
  await page.waitForSelector('[data-cards-done="1"]');
  await hookFn('review'); await next(page);
  await page.waitForSelector('[data-view="lesson-done"]');
  return lesson;
}

/** Forward one request of the fake https site to the local test server (family, resilience, device tests).
 *  Under the burst of a few hundred script loads at once, a CI runner sometimes resets a connection to the Python
 *  server (ECONNRESET) before it answers. GET and PUT are safe to send again, so they are retried a few times;
 *  other methods are sent once. */
async function forward(url, init, tries = 4) {
  const again = ['GET', 'HEAD', 'PUT'].includes(String((init && init.method) || 'GET').toUpperCase());
  for (let i = 1; ; i++) {
    try { return await fetch(url, init); }
    catch (e) { if (!again || i >= tries) throw e; await new Promise((r) => setTimeout(r, 150 * i)); }
  }
}
module.exports = { nextQuestion, reveal, forward, wrongNumber, enterParent, passGate, ackRead, clickOpt, liveVariant, ROOT, VIEWPORTS, open, pickProfile, shot, shotsDir, assertNoHScroll, next, waitStep, answer, runLesson, requirePlaywright, browserType };
