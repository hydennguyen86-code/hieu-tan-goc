/* Toán 3 · Nhân, chia trong phạm vi 100 000 (Bài 70–72), in the real UI (file://), on a 390 px phone.
 * A FAKE grade-3 learner is created through the form. The script opens the Toán 3 subject page, sees the new lesson locked,
 * finishes its prerequisite, opens the new lesson FROM THE SUBJECT PAGE, taps every widget control for real (no checkbox
 * ticking: the explore tasks must tick themselves), answers some questions wrong first (gate, retry on a variant), finishes all
 * 7 steps, reloads to check the progress was saved, then repairs the mistakes in the "Lỗi hay sai" drill.
 * Unlocking: a new profile sees the lesson locked with a button to each direct prerequisite (m3-ops-100000, m3-ops-10000);
 * it stays locked until both are passed. A second new profile gets it from the parent's per-lesson unlock.
 * Checks per step: no horizontal scroll, Vietnamese labels inside pictures ≥ 14 px, no console errors. No real child data.
 *   node tests/e2e/toan3-nhan-chia-100000.js
 *   # without Playwright browsers: PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node tests/e2e/toan3-nhan-chia-100000.js
 * Screenshots go to $SHOTS (default docs/screenshots, git-ignored).
 */
'use strict';
const path = require('path');
const L = require('./lib');

async function check(cond, msg) { if (!cond) throw new Error(msg); }
const tap = async (page, sel) => { await page.locator(sel).first().scrollIntoViewIfNeeded(); await page.click(sel); };
const ticked = (page) => page.$$eval('[data-task]', (cs) => cs.filter((c) => c.checked).map((c) => c.getAttribute('data-task')));

/* ---------- widget driver: real taps only ---------- */
async function exploreMulDiv(page) {
  const out = async () => (await page.textContent('[data-role="calc-pane"] [data-role="out"]')).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ');
  const msg = async () => page.textContent('[data-role="calc-pane"] [data-role="msg"]');
  const pad = async (d) => tap(page, '[data-role="pad"] button[data-digit="' + d + '"]');
  const oops = async () => page.getAttribute('[data-role="calc-pane"] [data-role="msg"] [data-oops]', 'data-oops');
  const ringed = async () => page.$$eval('[data-role="calc"] rect.band[stroke]', (rs) => rs.map((r) => r.getAttribute('data-col')));
  const lineNow = async () => page.$$eval('[data-role="calc"] text.dg-line', (ts) => ts.map((t) => t.textContent).join(''));
  // the machine: 21 427 × 3 step by step, then "Thử lại"
  for (let i = 0; i < 8 && await page.isEnabled('[data-role="step"]'); i++) await tap(page, '[data-role="step"]');
  await check(/21 427 × 3 = 64 281/.test(await out()), '21 427 × 3 = 64 281, got ' + await out());
  await tap(page, '[data-role="check"]');
  await check(/Thử lại: 64 281 : 3 = 21 427/.test((await msg()).replace(/\u00a0/g, ' ')), 'check line for the product');
  // "Con tự làm": × with a forgotten carry
  await tap(page, '[data-role="who"] button[data-value="self"]');
  await check(!(await page.isVisible('[data-role="step"]')), 'self mode hides "Next step"');
  await check((await ringed()).join() === '0', 'self mode rings the ones, the place asked about: ' + await ringed());
  await pad(1);                                                     // 3 × 7 = 21: write 1
  await check((await ringed()).join() === '1', 'self mode rings the tens after the ones: ' + await ringed());
  await pad(6);                                                     // 3 × 2 = 6 without the carried 2
  await check((await oops()) === 'forgot-carry' && /quên cộng 2 đã nhớ/.test(await msg()), 'forgot carry is named');
  for (const d of [8, 2, 4]) await pad(d);
  // the last place (2 × 3 = 6) takes one or two digits, then "Viết"
  await check(await page.isVisible('[data-role="pad"] [data-role="pad-write"]') && await page.isDisabled('[data-role="pad"] [data-role="pad-write"]'), 'last place: "Viết" shown, off until a digit is tapped');
  await pad(6);
  await tap(page, '[data-role="pad"] [data-role="pad-write"]');
  await check(/= 64 281/.test(await out()), 'self mode: 64 281 written by the child');
  // a two-digit last place does not give itself away: 4 263 × 5 = 21 315 (wheel 1 -> 0 on 14 263)
  await tap(page, '[data-role="example"] button[data-value="1"]');  // 14 263 × 5
  await tap(page, '[data-role="a-down-4"]');                        // 04 263
  for (const d of [5, 1, 3]) await pad(d);                          // 15 -> 5, 31 -> 1, 13 -> 3
  await check(!(await page.$('[data-role="pad"] button[data-digit="21"]')), 'no "21" key on the pad gives the answer away');
  await check((await page.$$('[data-role="pad"] button[data-digit]')).length === 10, 'the last place shows the same ten digit keys');
  await pad(1);
  await tap(page, '[data-role="pad"] [data-role="pad-write"]');     // only the ones digit of 21
  await check((await oops()) === 'last-ones' && /viết cả hai chữ số/.test(await msg()), 'writing only 1 of 21 is named');
  await pad(2); await pad(1);
  await check((await page.textContent('[data-role="pad"] [data-role="entry"]')).trim() === '21', 'the entry shows 21');
  await tap(page, '[data-role="pad"] [data-role="pad-write"]');
  await check(/4 263 × 5 = 21 315/.test(await out()), 'self mode: 21 315 written by the child, got ' + await out());
  await L.shot(page, 'toan3-nhan-chia-widget-self-mul');
  // "Con tự làm": ÷ with a too small and a too big quotient digit, and the 0
  await tap(page, '[data-role="op"] button[data-value=":"]');      // 36 248 : 4
  await pad(8);                                                     // 36 : 4, 8 is too small
  await check((await oops()) === 'too-small', 'a too small quotient digit is named');
  await pad(9);
  // 2 : 4: the picture shows the number being divided ("02", ringed), as the pad asks "2 chia 4"
  await check((await lineNow()) === '02' && (await page.$$('[data-role="calc"] rect.hi')).length === 1, 'the picture shows 02 ringed, got ' + await lineNow());
  await pad(6);                                                     // 2 : 4, the 0 forgotten: 6 belongs to 24 : 4
  await check((await oops()) === 'zero' && /2 bé hơn 4 nên không chia được, viết 0 vào thương/.test((await msg()).replace(/\u00a0/g, ' ')), 'the forgotten 0 is named, got ' + await oops());
  await pad(0);
  await check((await lineNow()) === '0224', 'the picture shows 24 under the dividend, got ' + await lineNow());
  await pad(7);                                                     // 24 : 4, 7 × 4 = 28 > 24
  await check((await oops()) === 'too-big', 'a too big quotient digit is named');
  for (const d of [6, 2]) await pad(d);
  await check(/36 248 : 4 = 9 062/.test(await out()), 'self mode: 9 062 written by the child, got ' + await out());
  await L.shot(page, 'toan3-nhan-chia-widget-self-div');
  // the machine: a remainder
  await tap(page, '[data-role="who"] button[data-value="machine"]');
  await tap(page, '[data-role="example"] button[data-value="2"]');  // 17 435 : 4
  await tap(page, '[data-role="all"]');
  await check(/17 435 : 4 = 4 358 \(dư 3\)/.test(await out()), '17 435 : 4 = 4 358 (dư 3), got ' + await out());
  // choose the operation: a wrong pick first on "chia đều"
  await tap(page, '[data-role="view"] button[data-value="story"]');
  await tap(page, '[data-role="story"] button[data-value="share"]');
  await tap(page, '[data-role="pick-times"]');
  await check(/Chưa đúng/.test(await page.textContent('[data-role="story-msg"]')), 'a wrong pick is explained');
  await tap(page, '[data-role="pick-divide"]');
  await check(/24 800 : 4 = 6 200/.test((await page.textContent('[data-role="story-out"]')).replace(/\u00a0/g, ' ')), 'share story answer');
  for (const [id, op] of [['times', 'times'], ['gap', 'times']]) {
    await tap(page, '[data-role="story"] button[data-value="' + id + '"]');
    await tap(page, '[data-role="pick-' + op + '"]');
  }
  await L.shot(page, 'toan3-nhan-chia-widget-story');
}

const LESSONS = [
  { id: 'm3-muldiv-100000', prereq: ['m3-numbers-10000', 'm3-ops-10000', 'm3-numbers-100000', 'm3-ops-100000'], direct: ['m3-ops-100000', 'm3-ops-10000'], explore: exploreMulDiv,
    tasks: ['mul', 'div-zero', 'rem', 'self', 'story'],
    wrong: ['c-zero', 'p-div-error', 'p-choose-sort', 'a-eggs'], variant: { q: 'p-div-error', text: '27 045 : 9' } }
];

(async () => {
  const VIEW = process.env.VIEWPORT || 'phone';   // VIEWPORT=desktop runs the same script at 1280 × 800
  const { browser, page, errors } = await L.open({ viewport: VIEW });
  await page.click('[data-act="new-learner"]');
  await page.waitForSelector('[data-view="profile-create"]');
  await page.fill('#learner-name', 'Be Thu Lop 3');
  await page.selectOption('#learner-grade', '3');
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
  const done = new Set();
  for (const cfg of LESSONS) {
    // 1. the Toán 3 subject page lists the lesson; locked until its prerequisites are passed
    await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/subject/toan3');
    await page.waitForSelector('[data-view="subject"][data-course="toan3"] [data-lesson="' + cfg.id + '"]');
    const todo = [].concat(cfg.prereq || []).filter((pre) => !done.has(pre));
    const stateOf = () => page.evaluate((x) => KL.mastery.state(KL.store.active(), x), cfg.id);
    const lockedLinks = async () => {
      await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/lesson/' + cfg.id + '/hook');
      await page.waitForSelector('[data-view="lesson-locked"]');
      await L.assertNoHScroll(page, cfg.id + ' locked');
      return page.$$eval('[data-view="lesson-locked"] a[href^="#/lesson/"]', (as) => as.map((a) => a.getAttribute('href').replace('#/lesson/', '')));
    };
    if (todo.length) {
      // a new profile: locked, with a button to every lesson still to learn first (m3-ops-100000 among them)
      const links = await lockedLinks();
      await check(JSON.stringify(links) === JSON.stringify(cfg.direct), cfg.id + ' locked screen should link ' + cfg.direct.join(', ') + ', got ' + links.join(', '));
      await L.shot(page, 'toan3-nhan-chia-' + cfg.id + '-locked');
      // the button opens that lesson (itself still locked here, it has prerequisites of its own)
      await page.click('[data-view="lesson-locked"] a[href="#/lesson/' + cfg.direct[0] + '"]');
      await page.waitForFunction((x) => location.hash.startsWith('#/lesson/' + x), cfg.direct[0]);
      await page.waitForSelector('[data-view="lesson-locked"], .step-body[data-step="hook"]');
    }
    for (const pre of todo) {
      await L.runLesson(page, pre, {});
      done.add(pre);
      console.log('prerequisite ' + pre + ' done');
      const left = cfg.direct.filter((d) => !done.has(d));
      if (left.length) {   // still locked until every direct prerequisite is passed; only the missing ones are offered
        await check((await stateOf()) === 'locked', cfg.id + ' should stay locked after ' + pre + ', state ' + await stateOf());
        const links = await lockedLinks();
        await check(JSON.stringify(links) === JSON.stringify(left), cfg.id + ' after ' + pre + ' should link ' + left.join(', ') + ', got ' + links.join(', '));
      }
    }
    await check((await stateOf()) === 'available', cfg.id + ' should open once its prerequisites are passed, state ' + await stateOf());
    await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/subject/toan3');
    await page.click('[data-view="subject"] [data-lesson="' + cfg.id + '"]');
    await page.waitForSelector('.step-body[data-step="hook"]');
    await L.assertNoHScroll(page, cfg.id + ' opened from the subject page');
    // 2. all 7 steps, real widget taps, some answers wrong first
    await L.runLesson(page, cfg.id, {
      wrong: cfg.wrong,
      explore: async (p) => {
        await cfg.explore(p);
        const got = await ticked(p);
        await check(cfg.tasks.every((t) => got.includes(t)), cfg.id + ': explore tasks should tick themselves from real taps, got ' + got.join(', '));
      },
      onStep: async (step) => {
        await L.assertNoHScroll(page, cfg.id + ' ' + step);
        const small = await page.$$eval('.step-body svg text:not(.en)', (ts) => ts.map((t) => ({ s: t.textContent.trim(), h: t.getBoundingClientRect().height })));
        const bad = small.filter((t) => t.h > 0 && t.s && t.h < 14 && VIEW === 'phone').map((t) => t.s + ' ' + t.h.toFixed(1) + 'px');
        await check(!bad.length, cfg.id + ' ' + step + ': labels under 14px: ' + bad.join(', '));
        if (step === 'practice' && cfg.variant) {
          const box = page.locator('.question[data-qid="' + cfg.variant.q + '"]');
          await check((await box.textContent()).includes(cfg.variant.text), cfg.id + ': the retry after a wrong answer should show the variant "' + cfg.variant.text + '"');
        }
        await L.shot(page, 'toan3-nhan-chia-' + cfg.id + '-' + step);
      }
    });
    done.add(cfg.id);
    // 3. progress survives a reload
    await page.reload();
    await page.waitForSelector('html[data-ready="1"]');
    const rec = await page.evaluate((x) => { const p = KL.store.active(); const r = p.lessons[x]; return { status: r && r.status, passed: r && r.passed, open: p.mistakes.filter((m) => m.lesson === x && !m.fixed && !m.fast).map((m) => m.q) }; }, cfg.id);
    await check(rec.status === 'done' && rec.passed, cfg.id + ' should be saved as done and passed: ' + JSON.stringify(rec));
    const want = cfg.wrong.filter((q) => !q.startsWith('c-'));
    await check(want.every((q) => rec.open.includes(q)), cfg.id + ': wrong answers should wait in "Lỗi hay sai": ' + rec.open.join(', '));
    // 4. "Lỗi hay sai": the drill repairs them
    await page.click('[data-nav="mistakes"]');
    await page.waitForSelector('[data-view="mistakes"] [data-mistake="' + cfg.id + ':' + want[0] + '"]');
    await L.assertNoHScroll(page, cfg.id + ' mistakes');
    await page.click('[data-lesson="' + cfg.id + '"] [data-act="drill"]');
    await page.waitForSelector('[data-view="drill"] .question');
    const lesson = await page.evaluate(async (x) => { await KL.loader.ensureLesson(x); return JSON.parse(JSON.stringify(KL.lessons[x])); }, cfg.id);
    const all = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(lesson.steps.practice.questions, lesson.steps.apply.questions);
    for (let guard = 0; guard < 20 && !(await page.locator('[data-drill-done]').count()); guard++) {
      const qid = await page.locator('[data-view="drill"] .question:not([data-done="1"])').first().getAttribute('data-qid');
      await L.answer(page, cfg.id, 'drill', all.find((q) => q.id === qid), 'right');
    }
    await page.waitForSelector('[data-drill-done]');
    await L.shot(page, 'toan3-nhan-chia-' + cfg.id + '-drill');
    const left = await page.evaluate((x) => KL.store.active().mistakes.filter((m) => m.lesson === x && !m.fixed && !m.fast).length, cfg.id);
    await check(left === 0, cfg.id + ': ' + left + ' mistakes still open after the drill');
    console.log(cfg.id + ': opened from Toán 3, widget tapped, 7 steps, saved, mistakes repaired');
  }
  // a second grade-3 profile: still locked, then the parent unlocks this one lesson by hand
  await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/');   // the profile picker
  await page.click('[data-act="new-learner"]');
  await page.waitForSelector('[data-view="profile-create"]');
  await page.fill('#learner-name', 'Be Thu Mo Khoa');
  await page.selectOption('#learner-grade', '3');
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
  const second = await page.evaluate(() => KL.store.active().id);
  for (const cfg of LESSONS) {
    await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/lesson/' + cfg.id + '/hook');
    await page.waitForSelector('[data-view="lesson-locked"]');
    await L.enterParent(page);
    const row = '[data-profile="' + second + '"] tr[data-lesson="' + cfg.id + '"] [data-act="unlock"]';
    await L.reveal(page, row);   // the lesson table sits in a folded block of the parents' page
    await L.assertNoHScroll(page, 'parent page');
    await page.click(row);
    await page.waitForSelector('[data-view="parent"]');
    const st = await page.evaluate((x) => KL.mastery.state(KL.store.active(), x), cfg.id);
    await check(st === 'available', 'parent unlock should open ' + cfg.id + ' for the second profile, state ' + st);
    await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/lesson/' + cfg.id + '/hook');
    await page.waitForSelector('.step-body[data-step="hook"]');
    await check(!(await page.locator('[data-view="lesson-locked"]').count()), cfg.id + ' still shows the locked screen after the parent unlock');
    // the prerequisite itself stays locked for that profile (unlocking is per lesson)
    const pre = await page.evaluate((x) => KL.mastery.state(KL.store.active(), x), cfg.direct[0]);
    await check(pre === 'locked', cfg.direct[0] + ' should stay locked for the second profile, state ' + pre);
    console.log(cfg.id + ': locked for a new profile, parent unlock opens it');
  }
  await check(!errors.length, 'errors: ' + errors.join(' | '));
  await browser.close();
  console.log('toan3-nhan-chia-100000 e2e OK');
})().catch((e) => { console.error(e); process.exit(1); });
