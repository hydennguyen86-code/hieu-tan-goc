/* Root cause → live skill map → parents' five answers, real app over file://, offline. Two FAKE learners on one device:
 *   An Bảy (grade 7, finished the lesson "Tỉ lệ thức") and Bé Ba (grade 3). Run at 390 px and at desktop width.
 *  1. An Bảy misses two DIFFERENT questions of "đại lượng tỉ lệ thuận" (real taps) → the skill page, the map and the report show
 *     "Cần kiểm tra thêm" on the earlier step (tỉ lệ thức), never "weak" without its own answers.
 *  2. Quick check of the earlier step from the map → "Quay lại bài gốc"; the report then sends to the other branch; after both
 *     checks the first skill is retried and done right.
 *  3. Three days later the app asks another question: right → the map says "Vẫn đúng ở lần ôn sau", the report lists the re-check
 *     apart from the redo after a hint.
 *  4. Reload and switch child: Bé Ba has none of An Bảy's data; her grade-3 chain (chia số có năm chữ số) and a locked lesson.
 *  5. English and VI+EN on the report and the map; no horizontal scroll; screenshots in $SHOTS (default docs/screenshots).
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright node tests/e2e/skill-graph.js [phone|desktop]
 */
'use strict';
const path = require('path');
const L = require('./lib');

function check(cond, msg) { if (!cond) throw new Error(msg); }
const URL = 'file://' + path.join(L.ROOT, 'index.html');
async function newLearner(page, name, grade) {
  await page.goto(URL + '#/');
  await page.waitForSelector('[data-act="new-learner"]');
  await page.click('[data-act="new-learner"]');
  await page.fill('#learner-name', name);
  await page.selectOption('#learner-grade', String(grade));
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
  return page.evaluate(() => window.KL.store.active().id);
}
async function go(page, hash, sel) { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForSelector(sel); }
async function reload(page) { await page.reload(); await page.waitForSelector('html[data-ready="1"]'); }
async function sessionItems(page) {
  return page.evaluate(() => {
    const t = window.KL.store.active().today, key = Object.keys(t).find((k) => /^session/.test(k) && t[k]);
    return t[key].items.map((it) => ({ lesson: it.lesson, question: window.KL.guard.findQuestion(it.lesson, it.q).q }));
  });
}
/** One wrong first try, then the child leaves the question (a real miss, not corrected). */
async function wrongOnce(page, q) {
  const box = page.locator('.question[data-qid="' + q.id + '"]');
  if (q.type === 'mcq') await L.clickOpt(page, box, q.options.findIndex((o) => !o.correct));
  else if (q.type === 'numeric') { await box.locator('.num-input').fill(L.wrongNumber(q)); await box.locator('[data-act="check"]').click(); }
  else throw new Error('wrongOnce: ' + q.type);
}
async function trace(page, id) { return page.evaluate((s) => window.KL.skillGraph.trace(window.KL.store.active(), s).kind, id); }
async function answerSession(page) {
  for (const it of await sessionItems(page)) {
    if (await page.locator('.question[data-qid="' + it.question.id + '"][data-done="1"]').count()) continue;
    await L.answer(page, it.lesson, null, it.question, 'right');
  }
  await page.waitForSelector('[data-skill-done]');
}
async function minFont(page, scope) {
  return page.evaluate((sel) => { let m = 99; document.querySelectorAll(sel + ' [lang="vi"], ' + sel + ' .vi').forEach((e) => { if (e.offsetParent && e.innerText.trim()) m = Math.min(m, parseFloat(getComputedStyle(e).fontSize)); }); return m; }, scope);
}
/** Full-page picture of the map with the side panel unrolled (on desktop it scrolls on its own). */
async function mapShot(page, name) {
  const tag = await page.addStyleTag({ content: '#atlas-detail{max-height:none!important;overflow:visible!important;position:static!important}' });
  await L.shot(page, name);
  await tag.evaluate((el) => el.remove());
}
/** Picture of one block only (the parents' page holds every course of every child). */
async function blockShot(page, sel, name) {
  const fs = require('fs'), dir = process.env.SHOTS || path.join(L.ROOT, 'docs', 'screenshots');
  fs.mkdirSync(dir, { recursive: true });
  await page.locator(sel).screenshot({ path: path.join(dir, name + '.png'), animations: 'disabled' });
}
async function openMap(page, lesson) {
  await go(page, '#/map/grade/' + lesson, '[data-skill-web="' + lesson + '"]');
  await page.locator('[data-skill-web="' + lesson + '"]').scrollIntoViewIfNeeded();
}

(async () => {
  const viewport = process.argv[2] || 'phone', tag = viewport === 'phone' ? '390' : 'desktop';
  const { browser, context, page, errors } = await L.open({ viewport });
  await context.setOffline(true);
  const log = [];
  try {
    const a = await newLearner(page, 'An Bay', 7);
    await page.evaluate(() => {   // fake history: An Bảy finished "Tỉ lệ thức", so "Đại lượng tỉ lệ thuận" is open (not locked)
      const KL = window.KL, p = KL.store.active();
      KL.today.skipWhere(p, 'toan7');
      KL.mastery.start(p, 'm7-proportion'); KL.STEPS.forEach((s) => KL.mastery.stepDone(p, 'm7-proportion', s));
      p.lessons['m7-proportion'].passed = true; p.lessons['m7-proportion'].best = 1; KL.store.save();
    });
    const b = await newLearner(page, 'Be Ba', 3);
    await page.evaluate(() => { window.KL.today.skipWhere(window.KL.store.active(), 'toan3'); window.KL.store.save(); });

    /* 1 */
    await page.goto(URL + '#/'); await page.waitForSelector('[data-profile="' + a + '"]');
    await L.pickProfile(page, a);
    await go(page, '#/today/skill/pq-direct', '[data-view="today-skill"][data-skill="pq-direct"]');
    const items = (await sessionItems(page)).filter((it) => ['mcq', 'numeric'].includes(it.question.type));
    check(items.length >= 2, '1. two questions to miss');
    await wrongOnce(page, items[0].question); await wrongOnce(page, items[1].question);
    await page.waitForFunction(() => window.KL.skillGraph.trace(window.KL.store.active(), 'pq-direct').kind === 'two');
    await reload(page);
    await page.waitForSelector('[data-root-cause="check"][data-target="pq-direct"][data-next="prop-cross"]');
    check(await trace(page, 'prop-cross') === 'none', '1. the earlier step is not judged weak from the later one');
    const chain = await page.locator('[data-root-cause] .root-chain > li').evaluateAll((els) => els.map((e) => e.getAttribute('data-step') + ':' + e.getAttribute('data-verdict')));
    check(chain.join(',') === 'pq-direct:target,prop-cross:check', '1. chain ' + chain);
    check(/Cần kiểm tra thêm/.test(await page.locator('[data-root-cause]').innerText()), '1. "Cần kiểm tra thêm" shown');
    await L.assertNoHScroll(page, 'skill page');
    await L.shot(page, 'goc-' + tag + '-1-sai-hai-cau');
    log.push('1 sai 2 câu khác nhau → ' + chain.join(' ↑ '));

    /* 2 */
    await openMap(page, 'm7-proportional');
    check(await page.locator('[data-web-skill="pq-direct"] [data-chip="pq-direct"][data-kind="two"]').count() === 1, '2. live map: red chip on pq-direct');
    check(await page.locator('[data-web-skill="pq-direct"] .web-edge[data-other="prop-cross"][data-edge-kind="needs"]').count() === 1, '2. map: "Cần học trước" edge');
    check(await page.locator('[data-skill-summary="m7-proportional"]').count() === 1, '2. lesson row summary');
    await L.assertNoHScroll(page, 'map');
    await mapShot(page, 'goc-' + tag + '-2-ban-do');
    await page.locator('[data-skill-web]').locator('xpath=..').locator('[data-root-cause][data-target="pq-direct"] [data-act="root-go"]').click();
    await page.waitForSelector('[data-view="today-skill"][data-skill="prop-cross"]');
    await answerSession(page);
    await page.waitForSelector('[data-act="skill-back"][data-skill="pq-direct"]');
    await L.shot(page, 'goc-' + tag + '-3-quay-lai');
    log.push('2 kiểm tra nhanh tỉ lệ thức: ' + await trace(page, 'prop-cross') + ' → nút Quay lại bài gốc');

    await L.enterParent(page);
    const ins = '[data-parent-insight="' + a + '"][data-course="toan7"]';
    await page.waitForSelector(ins + ' [data-insight-action="check"]');
    check(await page.locator(ins + ' [data-insight="causes"] [data-root-cause][data-next="prop-share"]').count() === 1, '2. report: the other branch next');
    check(await page.locator(ins + ' [data-insight="understood"]').innerText().then((t) => /tự đúng 1 lần|Tự làm được/i.test(t) || /kiểm tra thêm/.test(t)), '2. report Q1');
    await page.click(ins + ' [data-act="insight-go"]');
    await page.waitForSelector('[data-view="today-skill"][data-skill="prop-share"]');
    await answerSession(page);
    await page.click('[data-act="skill-back"][data-skill="pq-direct"]');
    await page.waitForSelector('[data-view="today-skill"][data-skill="pq-direct"] [data-root-cause="ready"]');
    await answerSession(page);
    check(['solo', 'solo-once'].includes(await trace(page, 'pq-direct')), '2. pq-direct right on its own after the retry: ' + await trace(page, 'pq-direct'));
    log.push('2 nhánh tỉ lệ thức + dãy tỉ số → thử lại tỉ lệ thuận: ' + await trace(page, 'pq-direct'));

    /* 3 */
    const f = await page.evaluate(() => window.KL.store.active().today.followups.find((x) => x.skill === 'pq-direct' && !x.result));
    check(f, '3. a re-check with another question is booked');
    await page.evaluate((x) => { window.KL.now = () => new Date(Date.parse(x.dueAt) + 1000); }, f);
    const asked = [];
    for (let i = 0; i < 4; i++) {   // every re-check due that day (the earlier steps were booked too), one new question each
      const due = await page.evaluate(() => window.KL.today.dueFollowup(window.KL.store.active(), null, 'toan7'));
      if (!due) break;
      await go(page, '#/home', '.home');
      await go(page, '#/today/variant', '[data-view="today-variant"] .question');
      const vq = await page.evaluate((x) => window.KL.guard.findQuestion(x.lesson, x.q).q, due);
      await L.answer(page, due.lesson, null, vq, 'right');
      await page.waitForSelector('[data-variant-done="right"]');
      asked.push(due.skill);
    }
    check(asked.includes('pq-direct'), '3. re-checks asked: ' + asked);
    check(await trace(page, 'pq-direct') === 'retained', '3. retained after the later re-check');
    await openMap(page, 'm7-proportional');
    check(await page.locator('[data-web-skill="pq-direct"] [data-chip="pq-direct"][data-kind="retained"]').count() === 1, '3. map: blue chip "Vẫn đúng ở lần ôn sau"');
    check(await page.locator('[data-root-cause][data-target="pq-direct"]').count() === 0, '3. no root cause any more');
    await mapShot(page, 'goc-' + tag + '-4-ban-do-sau-on');
    await L.enterParent(page);
    const rc = await page.locator(ins + ' [data-insight="retention"] [data-recheck="right"][data-skill="pq-direct"]').count();
    check(rc === 1, '3. report Q4 lists the re-check');
    check(await page.locator(ins + ' [data-insight="understood"] [data-skill="pq-direct"][data-certainty="high"]').count() === 1, '3. report Q1: high certainty');
    const px = await minFont(page, ins);
    check(px >= 14, '3. report text ' + px + 'px');
    await L.assertNoHScroll(page, 'report');
    await blockShot(page, '[data-path-report="' + a + '"][data-course="toan7"]', 'goc-' + tag + '-5-bao-cao');
    log.push('3 ôn sau 3 ngày bằng câu khác: retained, báo cáo ghi lần ôn');

    /* 4 */
    await reload(page);
    await L.enterParent(page);
    check(await page.locator(ins + ' [data-recheck="right"][data-skill="pq-direct"]').count() === 1, '4. after reload the report keeps the re-check');
    const bi = '[data-parent-insight="' + b + '"][data-course="toan3"]';
    check(/cần kiểm tra thêm/.test(await page.locator(bi).innerText()) && await page.locator(bi + '[data-empty="1"]').count() === 1, '4. Bé Ba: no data yet');
    await page.goto(URL + '#/'); await page.waitForSelector('[data-profile="' + b + '"]');
    await L.pickProfile(page, b);
    const leak = await page.evaluate(() => Object.keys((window.KL.store.active().today || {}).evidence || {}).length);
    check(leak === 0, '4. Bé Ba has no evidence of An Bảy: ' + leak);
    await openMap(page, 'm3-muldiv-100000');
    check(await page.locator('[data-web-skill="m5-div"] [data-act="web-go"][data-skill="m5-div"][data-mode="unlock"]').count() === 1, '4. locked lesson: "Cách mở bài"');
    check(await page.locator('[data-root-cause]').count() === 0 && await page.locator('[data-chip][data-kind="two"]').count() === 0, '4. no data of the other child on the map');
    await page.evaluate(() => {   // Bé Ba: two different wrong answers in "chia số có năm chữ số", from a monthly test (fake data)
      const KL = window.KL, p = KL.store.active();
      KL.today.addEvidence(p, 'm5-div', { q: 'p-rem', r: 'miss', src: 'exam', lesson: 'm3-muldiv-100000' });
      KL.today.addEvidence(p, 'm5-div', { q: 'p-div-error', r: 'miss', src: 'exam', lesson: 'm3-muldiv-100000' });
      KL.today.addEvidence(p, 'o4-muldiv', { q: 'p-zero', r: 'blank', src: 'exam', lesson: 'm3-ops-10000' });
      KL.store.save();
    });
    await reload(page);
    await openMap(page, 'm3-muldiv-100000');
    await page.waitForSelector('[data-root-cause][data-target="m5-div"]');
    check(await page.locator('[data-web-skill="m5-div"] .web-edge[data-other="md-rem"][data-edge-kind="link"]').count() === 1, '4. grade 3: "Liên hệ" edge to bảng chia');
    await mapShot(page, 'goc-' + tag + '-6-lop3');
    await L.enterParent(page);
    check(/Bỏ trống/.test(await page.locator(bi + ' [data-insight="stuck"]').innerText()), '4. blank listed apart');
    check(await page.locator(bi + ' [data-insight="causes"] [data-root-cause][data-target="m5-div"]').count() === 1, '4. Bé Ba report: cause search');
    check(await page.locator(ins + ' [data-recheck="right"][data-skill="pq-direct"]').count() === 1, '4. An Bảy report unchanged');
    check(await page.locator('[data-parent-tab]').count() === await page.evaluate(() => window.KL.store.profiles().length) && await page.locator('.parent-profile[data-profile]:not([hidden])').count() === 1, '4. one child at a time');
    check(await page.locator('.parent-profile[data-profile="' + b + '"] [data-course-fold="toan3"][open]').count() === 1, '4. the course with a stuck skill is open');
    check(await page.locator('[data-today-parent]').count() === 0, '4. no duplicate old rows');
    await L.assertNoHScroll(page, 'parents page');
    await L.shot(page, 'goc-' + tag + '-9-trang-bo-me');
    log.push('4 tải lại, đổi bé: không lẫn dữ liệu; lớp 3 chia ← nhân chia 4 chữ số / bảng chia; bài khoá → Cách mở bài');

    /* 5 */
    await page.click('[data-lang-btn="en"]');
    check(/Find the tricky step together/.test(await page.locator(bi).innerText()), '5. English report');
    check(/How can parents help today/.test(await page.locator(bi).innerText()), '5. English Q5');
    await L.assertNoHScroll(page, 'report EN');
    await blockShot(page, '[data-path-report="' + b + '"][data-course="toan3"]', 'goc-' + tag + '-7-bao-cao-en');
    await page.click('[data-lang-btn="both"]');
    await L.assertNoHScroll(page, 'report VI+EN');
    await blockShot(page, '[data-path-report="' + b + '"][data-course="toan3"]', 'goc-' + tag + '-8-bao-cao-vi-en');
    await page.click('[data-lang-btn="vi"]');
    log.push('5 Anh, Việt+Anh: không tràn ngang');
    check(!errors.filter((e) => !/fonts\/.*woff2/.test(e)).length, 'errors: ' + errors.join(' | '));
    console.log('skill-graph ' + viewport + ' OK\n  ' + log.join('\n  ') + (errors.length ? '\n  (bỏ qua: ' + errors.join(' | ') + ')' : ''));
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
