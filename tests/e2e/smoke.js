/* [Fable] Core smoke test over file://  -  node tests/e2e/smoke.js
 * Covers: boot without console errors, profile pick, home, map, the gold lesson end to end (7 steps, widget
 * auto-tasks, wrong-answer feedback, video hint after 2 misses), review queue after "time travel", parent page
 * (gate, unlock, export), language toggle, and no horizontal scroll at 1280x800 and 390x844.
 */
'use strict';
const assert = require('assert');
const L = require('./lib');
const GOLD = 'p7-friction';

/** A real tap on a locked (disabled) option. click({ force: true }) does not check what lies on top: after a reload the option
 *  can sit right under the sticky header, and the tap then opened "Thử lại" (#/mistakes). So centre it and check it is on top. */
async function tapLocked(page, box, idx) {
  const at = await box.locator('.q-body .opt[data-opt="' + idx + '"]').evaluate((el) => {
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    return { x, y, onTop: el.contains(document.elementFromPoint(x, y)) };
  });
  assert.equal(at.onTop, true, 'the locked option is what the tap lands on');
  await page.mouse.click(at.x, at.y);
}

async function driveFrictionLab(page) {
  const setPull = (v) => page.evaluate((val) => { const s = document.querySelector('[data-role="pull"]'); s.value = val; s.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  const pick = (role, value) => page.click('[data-role="' + role + '"] [data-value="' + value + '"]');
  const checked = (id) => page.locator('[data-task="' + id + '"]').isChecked();
  const waitTask = async (id) => { for (let i = 0; i < 60; i++) { if (await checked(id)) return; await page.waitForTimeout(100); } throw new Error('auto task "' + id + '" never ticked'); };
  await setPull(2); await waitTask('hold');
  assert.match(await page.locator('[data-role="msg"]').innerText(), /đứng yên|at rest/);
  await setPull(4); await waitTask('slip');           // wood, 1 kg: limit 3 N
  await pick('mass', 2); await setPull(7); await waitTask('compare');   // wood, 2 kg: limit 6 N
  await pick('upright', 'true'); await setPull(7); await waitTask('area');
  await pick('wheels', 'true'); await setPull(1); await waitTask('wheels');
  await page.click('[data-role="stop"]');
}

async function main() {
  const results = [];
  const step = async (name, fn) => { await fn(); results.push(name); };

  /* ---------- desktop: full flow ---------- */
  let s = await L.open({ viewport: 'desktop' });
  let page = s.page;
  await step('boot + profile picker', async () => {
    assert.equal(await page.locator('[data-profile]').count(), 2);
    await L.shot(page, 'core-01-profiles-desktop');
    await L.pickProfile(page, 'p7');
    await L.assertNoHScroll(page, 'home');
    await L.shot(page, 'core-02-home-desktop');
  });
  await step('map shows grade-7 nodes and a locked one', async () => {
    await page.click('[data-nav="map"]');
    await page.waitForSelector('.map-node');
    assert.equal(await page.locator('.map-node').count(), await page.evaluate(() => KL.graph.forGrade(7).length));
    assert.equal(await page.locator('.map-node[data-lesson="p7-braking"]').getAttribute('data-state'), 'locked');
    await L.assertNoHScroll(page, 'map');
    await L.shot(page, 'core-03-map-desktop');
  });
  await step('gold lesson: gates block skipping', async () => {
    await page.goto('file://' + L.ROOT + '/index.html#/lesson/' + GOLD + '/practice');
    await L.waitStep(page, 'hook');                       // redirected to first open step
    await L.next(page);                                    // no prediction yet
    await page.waitForSelector('.toast');
    await L.waitStep(page, 'hook');
  });
  await step('gold lesson: all 7 steps through the UI', async () => {
    await L.runLesson(page, GOLD, {
      wrong: ['p-error'], explore: driveFrictionLab,
      onStep: async (name) => { await L.assertNoHScroll(page, GOLD + '/' + name); await L.shot(page, 'core-04-' + GOLD + '-' + name + '-desktop'); }
    });
    const st = await page.evaluate((id) => { const p = KL.store.active(); return { rec: p.lessons[id], cards: Object.keys(p.cards).length, state: KL.mastery.state(p, id) }; }, GOLD);
    assert.equal(st.rec.passed, true);
    assert.equal(st.rec.answers['p-error'].first, false);
    assert.equal(st.cards, 8);
    assert.equal(st.state, 'passed');
    await L.shot(page, 'core-05-done-desktop');
  });
  await step('PhET block degrades gracefully when offline', async () => {
    await page.goto('file://' + L.ROOT + '/index.html#/lesson/' + GOLD + '/explore');
    await L.waitStep(page, 'explore');
    assert.match(await page.locator('.phet a[target="_blank"]').getAttribute('href'), /^https:\/\/phet\.colorado\.edu\/sims\/html\/forces-and-motion-basics\/latest\/forces-and-motion-basics_vi\.html$/);
    await s.context.setOffline(true);
    await page.click('[data-act="phet-open"]');
    await page.waitForSelector('.phet-note .fb-info');
    assert.equal(await page.locator('.phet iframe').count(), 0);
    await s.context.setOffline(false);
    await page.goto('file://' + L.ROOT + '/index.html#/lesson/' + GOLD + '/done');
    await page.waitForSelector('[data-view="lesson-done"]');
  });
  await step('anti-guess: a wrong answer locks, the gate must be passed, then hint/video after 2 misses', async () => {
    await page.click('[data-act="redo"]');
    await L.waitStep(page, 'practice');
    const q = page.locator('.question[data-qid="p-error"]');
    // Observe the analysis before the accelerated reading timer replaces it.
    await q.evaluate((element) => {
      const observer = new MutationObserver(() => {
        if (!element.querySelector('[data-analysis] .fb-no')) return;
        element.dataset.smokeSawAnalysis = '1';
        observer.disconnect();
      });
      observer.observe(element, { subtree: true, childList: true });
    });
    await L.clickOpt(page, q, 1);
    assert.equal(await q.getAttribute('data-locked'), '1');
    assert.equal(await q.locator('.q-body .opt:not([disabled])').count(), 0, 'no option can be clicked right after a wrong answer');
    assert.equal(await q.getAttribute('data-smoke-saw-analysis'), '1');
    await tapLocked(page, q, 0);                                                   // tapping the right answer does nothing while locked
    assert.equal(await q.getAttribute('data-done'), '0');
    await L.passGate(page, q, { wrong: true });                                    // wrong gate answer: back to the analysis, still locked
    await q.locator('[data-gate-fail]').waitFor();
    assert.equal(await q.getAttribute('data-locked'), '1');
    await L.passGate(page, q);                                                     // right gate answer unlocks a reshuffled retry
    assert.equal(await q.getAttribute('data-locked'), '0');
    await L.clickOpt(page, q, 2);                                                  // second miss
    await q.locator('.stuck .video-card').first().waitFor();
    const g = await page.evaluate(() => { const p = KL.store.active(); return { g: p.guard, m: p.mistakes.filter((x) => x.q === 'p-error').map((x) => x.gate) }; });
    assert.ok(g.g.gateFail >= 1 && g.g.gatePass >= 2);
    assert.ok(g.m.length >= 3);
  });
  await step('anti-guess cannot be dodged by reloading or by Home then Back (audit N1)', async () => {
    const q = page.locator('.question[data-qid="p-area"]');
    const wrong = 1, right = 0;                                                     // p-area: option 0 is correct
    await L.clickOpt(page, q, wrong);
    assert.equal(await q.getAttribute('data-locked'), '1');
    await page.reload(); await page.waitForSelector('html[data-ready="1"]'); await L.waitStep(page, 'practice');   // dodge 1: F5
    assert.equal(await q.getAttribute('data-locked'), '1', 'still locked after a reload');
    assert.equal(await q.getAttribute('data-resumed'), '1');
    assert.equal(await q.locator('.q-body .opt:not([disabled])').count(), 0);
    await tapLocked(page, q, right);
    assert.equal(await q.getAttribute('data-done'), '0');
    await page.click('[data-nav="home"]'); await page.waitForSelector('.home');       // dodge 2: Home, then the browser Back button
    await page.goBack(); await L.waitStep(page, 'practice');
    assert.equal(await q.getAttribute('data-locked'), '1', 'still locked after Home then Back');
    assert.equal(await q.locator('.q-body .opt:not([disabled])').count(), 0);
    await L.passGate(page, q);                                                       // the only way on is through the gate
    assert.equal(await q.getAttribute('data-locked'), '0');
    await L.clickOpt(page, q, right);
    assert.equal(await q.getAttribute('data-done'), '1');
    const st = await page.evaluate(() => { const p = KL.store.active(); return { first: p.lessons['p7-friction'].answers['p-area'].first, pend: Object.keys(p.pending).filter((k) => k.endsWith(':p-area')).length }; });
    assert.equal(st.first, false); assert.equal(st.pend, 0);
    // numeric notation: an ambiguous entry asks instead of marking wrong and locking (audit N6)
    const nq = page.locator('.question[data-qid="p-number"]');
    await nq.locator('.num-input').fill('1.234'); await nq.locator('[data-act="check"]').click();
    await nq.locator('[data-num-ask]').waitFor();
    assert.equal(await nq.locator('[data-num-pick]').count(), 2);
    assert.equal(await nq.getAttribute('data-locked'), '0');
    assert.equal(await page.evaluate(() => (KL.store.active().lessons['p7-friction'].answers['p-number'] || null)), null, 'asking is not an attempt');
    await nq.locator('.num-input').fill('5,000'); await nq.locator('[data-act="check"]').click();   // 5 (vi decimal) or 5000: one reading is right
    assert.equal(await nq.getAttribute('data-done'), '1');
  });
  await step('anti-guess: a blind fast click is not marked and brings the confidence tier', async () => {
    const previousFast = await page.evaluate(() => {
      KL.guard.config.timeScale = 1;                                             // real thresholds for this step only
      return KL.store.active().guard.fast;
    });
    const q = page.locator('.question[data-qid="p-slope"]');
    await q.scrollIntoViewIfNeeded();
    await q.locator('.q-body .opt[data-opt="0"]').click();                          // opt 0 is the right answer, clicked instantly
    await q.locator('[data-fast]').waitFor();
    assert.equal(await q.getAttribute('data-done'), '0', 'a blind click is not evaluated, even when it hits the right answer');
    await q.locator('.q-body .opt[data-opt="0"]').click();
    await q.locator('[data-conf-row]').waitFor();
    assert.equal(await q.locator('.q-body .opt:not([disabled])').count(), 0, 'options stay disabled until a confidence level is chosen');
    await page.evaluate(() => { KL.guard.config.timeScale = 0.01; });
    assert.equal(await page.evaluate(() => KL.store.active().guard.fast), previousFast + 2);
  });
  await step('mistakes page, drill session repairs a mistake, skills radar on home', async () => {
    await page.click('[data-nav="mistakes"]');
    await page.waitForSelector('[data-view="mistakes"] [data-mistake="p7-friction:p-error"]');
    assert.equal(await page.locator('[data-mistake="p7-friction:p-error"].mist-item-open').count(), 1);
    await L.assertNoHScroll(page, 'mistakes');
    await L.shot(page, 'core-11-mistakes-desktop');
    await page.click('[data-lesson="p7-friction"] [data-act="drill"]');
    await page.waitForSelector('[data-view="drill"] .question[data-qid="p-error"]');
    const lesson = await page.evaluate(async () => { await KL.loader.ensureLesson('p7-friction'); return JSON.parse(JSON.stringify(KL.lessons['p7-friction'])); });
    await L.shot(page, 'core-12-drill-desktop');
    // drill dodge: miss p-area, leave, come back -> still locked, and the retry is NOT a "first try" (no repair, no contest points)
    const dq = page.locator('.question[data-qid="p-area"]');
    await L.clickOpt(page, dq, 1);
    await page.click('[data-nav="home"]'); await page.waitForSelector('.home'); await page.goBack();
    await page.waitForSelector('[data-view="drill"] .question[data-qid="p-area"][data-locked="1"]');
    await L.passGate(page, dq); await L.clickOpt(page, dq, 0);
    assert.equal(await dq.getAttribute('data-done'), '1');
    assert.equal(await page.evaluate(() => KL.store.active().guard.fixed), 0, 'a guessed-around drill answer repairs nothing');
    await L.answer(page, 'p7-friction', 'drill', lesson.steps.practice.questions.find((q) => q.id === 'p-error'), 'right');
    await page.waitForSelector('[data-drill-done]');
    const gs = await page.evaluate(() => KL.guard.groups(KL.store.active()));
    assert.equal(gs.find((g) => g.q === 'p-error').open, 0, 'right on the first try in the drill marks the old mistakes as fixed');
    assert.ok(gs.find((g) => g.q === 'p-area').open > 0, 'p-area is still open');
    assert.equal(gs.find((g) => g.q === 'p-area').state, 'yellow', 'right after a miss: understood (yellow), asked again tomorrow');
    assert.equal(await page.getAttribute('[data-drill-understood]', 'data-drill-understood'), '1', 'the done card counts the questions worked out');
    assert.equal(await page.evaluate(() => KL.guard.groups(KL.store.active()).filter(KL.guard.isTodo).length), 0, 'nothing red is left: the menu badge would be 0');
    // the lesson itself also repairs: a fresh run of the practice step answered right on the first try clears p-area
    await page.evaluate(() => { const r = KL.store.active().lessons['p7-friction']; delete r.answers['p-area']; KL.store.save(); });
    await page.goto(page.url().split('#')[0] + '#/lesson/p7-friction/practice'); await L.waitStep(page, 'practice');
    await L.answer(page, 'p7-friction', 'practice', lesson.steps.practice.questions.find((q) => q.id === 'p-area'), 'right');
    assert.equal(await page.evaluate(() => KL.guard.groups(KL.store.active()).find((g) => g.q === 'p-area').open), 0, 'right on the first try in the lesson repairs the old mistake');
    assert.equal(await page.evaluate(() => KL.rewards.week(KL.store.active()).raw.fixed), 2, 'one repair in the drill, one in the lesson');
    await page.click('[data-nav="home"]');
    await page.waitForSelector('[data-view="skills-card"] [data-radar]');
    assert.equal(await page.locator('[data-view="skills-card"] [data-skill]').count(), 6);
    await L.shot(page, 'core-13-home-skills-desktop');
  });
  await step('achievements: badges earned, fair board, achievement code import leaves progress alone', async () => {
    await page.click('[data-nav="arena"]');
    await page.waitForSelector('[data-view="board"] [data-board]');
    assert.equal(await page.locator('[data-board]').count(), 2);
    assert.equal(await page.locator('[data-badge="first-solid"]').getAttribute('data-earned'), '1');
    assert.equal(await page.locator('[data-badge="fixer-1"]').getAttribute('data-earned'), '1');
    assert.ok(+(await page.locator('[data-board="p7"]').getAttribute('data-total')) > 0);
    const before = await page.evaluate(() => JSON.stringify(KL.store.state.profiles));
    await page.fill('[data-role="rival-code"]', 'KL-nonsense-000'); await page.click('[data-act="import-code"]');
    await page.waitForSelector('[data-code-error]');
    await page.fill('[data-role="rival-code"]', await page.inputValue('[data-role="my-code"]')); await page.click('[data-act="import-code"]');
    await page.waitForSelector('[data-code-error="own"]');
    const sibling = await page.evaluate(() => { const c = KL.rewards.makeCode(KL.store.profile('p3')).split('-'); const f = c[1].split('.'); f[3] = '77'; const body = f.join('.'); return 'KL-' + body + '-' + KL.rewards.checksum(body); });
    await page.fill('[data-role="rival-code"]', sibling); await page.click('[data-act="import-code"]');
    await page.waitForSelector('[data-board="p3"][data-total="77"]');
    assert.equal(await page.evaluate(() => JSON.stringify(KL.store.state.profiles)), before, 'a code never changes progress');
    await L.assertNoHScroll(page, 'arena');
  });
  await step('progress survives reload (localStorage on file://)', async () => {
    await page.reload(); await page.waitForSelector('html[data-ready="1"]');
    assert.equal(await page.evaluate((id) => KL.store.active().lessons[id].passed, GOLD), true);
  });
  await step('review queue after 4 days + forgot-twice video', async () => {
    await page.evaluate(() => { const real = Date.now(); KL.now = () => new Date(real + 4 * 864e5); location.hash = '#/home'; KL.app.route(); });
    await page.waitForSelector('[data-act="start-review"]');
    await page.click('[data-act="start-review"]');
    await page.waitForSelector('.review-card');
    await L.shot(page, 'core-06-review-desktop');
    await page.click('[data-act="flip"]'); await page.click('[data-rate="again"]');
    for (let i = 0; i < 7; i++) { await page.click('[data-act="flip"]'); await page.click('[data-rate="good"]'); }
    await page.click('[data-act="flip"]'); await page.click('[data-rate="again"]');   // same card again -> 2 in a row
    await page.waitForSelector('[data-view="review-stuck"] .video-card');
    await page.click('[data-act="review-continue"]');
    await page.click('[data-act="flip"]'); await page.click('[data-rate="good"]');
    await page.waitForSelector('[data-view="review-done"]');
  });
  await step('parent page: gate, unlock, export', async () => {
    await page.click('[data-nav="parent"]');
    await page.waitForSelector('[data-view="parent-setup"]');                       // first visit: parents choose a PIN
    await page.fill('[data-role="pin-new"]', '12'); await page.fill('[data-role="pin-again"]', '12'); await page.click('[data-act="pin-save"]');
    await page.waitForSelector('[data-pin-error="pinErr_pin"]');
    assert.equal(await page.locator('[data-view="parent"]').count(), 0);
    await L.enterParent(page);
    const raw = await page.evaluate(() => localStorage.getItem('kl.parent'));
    assert.ok(raw && !raw.includes('2468') && !/sai gon/i.test(raw), 'PIN and recovery answer are stored hashed, never raw');
    assert.ok(!(await page.evaluate(() => KL.store.exportJSON())).includes('answerHash'), 'the PIN record is not part of backups');
    await page.click('[data-nav="home"]'); await page.click('[data-nav="parent"]');   // leaving re-locks
    await page.waitForSelector('[data-view="parent-gate"]');
    await page.fill('[data-role="pin"]', '0000'); await page.click('[data-act="gate-enter"]');
    await page.waitForSelector('[data-pin-error="pinErr_wrong"]');
    assert.equal(await page.locator('[data-view="parent"]').count(), 0, 'a wrong PIN does not open the page');
    await page.click('[data-act="pin-forgot"]');                                      // forgot: the parents' own question
    await page.fill('[data-view="pin-recover"] [data-role="pin-answer"]', 'Ha Noi'); await page.fill('[data-view="pin-recover"] [data-role="pin-new"]', '1357'); await page.click('[data-act="pin-reset"]');
    await page.waitForSelector('[data-pin-error="pinErr_answerWrong"]');
    await page.fill('[data-view="pin-recover"] [data-role="pin-answer"]', '  sai  GON '); await page.click('[data-act="pin-reset"]');
    await page.waitForSelector('[data-view="parent"]');
    await page.click('[data-nav="home"]'); await L.enterParent(page, '1357');           // the new PIN works
    await L.assertNoHScroll(page, 'parent');
    await L.shot(page, 'core-07-parent-desktop');
    assert.equal(await page.locator('[data-view="parent-insights"] [data-insight]').count(), 2);
    await L.reveal(page, '[data-view="parent-insights"]');
    assert.match(await page.locator('[data-insight="p7"] [data-effort="fastRate"] strong').innerText(), /%/);
    await L.reveal(page, '[data-act="export-mistakes"]');
    const [dm] = await Promise.all([page.waitForEvent('download'), page.click('[data-act="export-mistakes"]')]);
    const sum = JSON.parse(require('fs').readFileSync(await dm.path(), 'utf8'));
    assert.equal(sum.kind, 'mistake-summary'); assert.equal(sum.learners.length, 2);
    assert.ok(!JSON.stringify(sum).includes(await page.evaluate(() => KL.store.profile('p7').name)), 'the summary carries no learner name');
    // optional AI layer, with the network mocked (no real API call)
    const calls = [];
    await s.context.route('https://api.anthropic.com/**', (route) => {
      const req = route.request();
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST, OPTIONS' };
      if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      calls.push({ headers: req.headers(), body: req.postData() });
      const text = /ping/.test(req.postData()) ? 'OK' : JSON.stringify({ rootCauses: ['Nhận định thử nghiệm'], actions: ['Việc A', 'Việc B', 'Việc C'], reviewLessons: ['Lực ma sát'], child: 'Lời nhắn thử nghiệm cho con.' });
      return route.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'application/json' }, cors), body: JSON.stringify({ content: [{ type: 'text', text }] }) });
    });
    assert.equal(await page.locator('[data-ai-profile="p7"] [data-ai-source="local"]').count(), 1, 'local analysis is shown without any key');
    assert.equal(await page.locator('[data-act="ai-run"]').count(), 0);
    await L.reveal(page, '[data-role="ai-key"]');
    await page.fill('[data-role="ai-key"]', 'sk-ant-E2E-SECRET-KEY'); await page.click('[data-act="ai-save"]');
    await page.click('[data-act="ai-test"]'); await page.waitForSelector('[data-ai-msg="ok"]');
    await page.click('[data-ai-profile="p7"] [data-act="ai-run"]');
    await page.waitForSelector('[data-ai-profile="p7"] [data-ai-source="ai"]');
    assert.equal(calls.length, 2);
    assert.equal(calls[1].headers['x-api-key'], 'sk-ant-E2E-SECRET-KEY');
    assert.ok(!calls[1].body.includes(await page.evaluate(() => KL.store.profile('p7').name)), 'no learner name leaves the computer');
    assert.ok(!(await page.evaluate(() => KL.store.exportJSON())).includes('E2E-SECRET'), 'the key is not in the backup');
    assert.ok(!(await page.content()).includes('E2E-SECRET'), 'the key is never rendered back into the page');
    await page.locator('[data-view="parent-ai"]').screenshot({ path: L.ROOT + '/docs/screenshots/core-15-parent-ai-desktop.png' });
    await page.click('[data-act="ai-delete"]');
    assert.equal(await page.evaluate(() => KL.ai.configured()), false);
    await L.reveal(page, '[data-view="parent-insights"]');
    await page.locator('[data-view="parent-insights"]').screenshot({ path: L.ROOT + '/docs/screenshots/core-14-parent-insights-desktop.png' });
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('[data-act="export"]')]);
    const json = JSON.parse(require('fs').readFileSync(await dl.path(), 'utf8'));
    assert.equal(json.app, 'kid-learning');
    assert.equal(json.profiles.p7.lessons[GOLD].passed, true);
    await L.reveal(page, '[data-profile="p7"] tr[data-lesson="c7-elements"] [data-act="unlock"]');
    await page.click('[data-profile="p7"] tr[data-lesson="c7-elements"] [data-act="unlock"]');
    assert.equal(await page.evaluate(() => KL.mastery.isUnlocked(KL.store.profile('p7'), 'c7-elements')), true);
  });
  await step('language toggle hides/shows English', async () => {
    await page.click('[data-nav="home"]');
    await page.click('[data-lang-btn="vi"]');
    assert.equal(await page.locator('.home .en:visible').count(), 0);
    await page.click('[data-lang-btn="en"]');
    assert.equal(await page.locator('.home .vi:visible').count(), 0);
    await page.click('[data-lang-btn="both"]');
    assert.ok(await page.locator('.home .en:visible').count() > 0);
  });
  assert.deepEqual(s.errors, [], 'console errors on desktop');
  await s.browser.close();

  /* ---------- phone width: layout must not break ---------- */
  s = await L.open({ viewport: 'phone' }); page = s.page;
  await step('390x844: no horizontal scroll on every core screen', async () => {
    await L.pickProfile(page, 'p7'); await L.assertNoHScroll(page, 'home@390'); await L.shot(page, 'core-08-home-phone');
    await page.click('[data-nav="map"]'); await page.waitForSelector('.map-node'); await L.assertNoHScroll(page, 'map@390'); await L.shot(page, 'core-09-map-phone');
    await L.runLesson(page, GOLD, { onStep: async (name) => { await L.assertNoHScroll(page, GOLD + '/' + name + '@390'); await L.shot(page, 'core-10-' + GOLD + '-' + name + '-phone'); } });
    await L.assertNoHScroll(page, 'done@390');
  });
  await step('grade-3 profile opens and shows its own lessons', async () => {
    await page.click('[data-act="switch-profile"]');
    await L.pickProfile(page, 'p3');
    assert.deepEqual(await page.$$eval('[data-subject-tab]', (e) => e.map((x) => x.getAttribute('data-subject-tab'))), ['toan3', 'tnxh3']);
    await page.click('[data-subject-tab="toan3"]'); await page.waitForSelector('[data-view="subject"]');
    assert.equal(await page.locator('[data-view="subject"] .lesson-card').count() >= 5, true);
    assert.equal(await page.locator('[data-view="subject"] .lesson-card[data-lesson^="s3-"]').count(), 0, 'maths page shows only maths');
    await L.assertNoHScroll(page, 'home-p3@390');
  });
  assert.deepEqual(s.errors, [], 'console errors on phone');
  await s.browser.close();

  console.log('E2E OK (' + results.length + ' steps)\n - ' + results.join('\n - '));
}

main().catch((e) => { console.error('E2E FAILED:', e); process.exit(1); });
