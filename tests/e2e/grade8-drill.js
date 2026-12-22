/* E2E lớp 8: mở từng bài Toán 8 qua giao diện thật trên iPhone 390px và kiểm bốn cơ chế
 * chống đoán mò của đợt 11 chạy thật trong trình duyệt:
 *   - cửa "vì sao sai" (`option.gate` tự soạn) hiện đúng văn bản tác giả và KHÔNG tha khi chọn sai;
 *   - biến thể (`q.variants`) xoay đề sau khi qua cửa và đáp án đổi chỗ (nên phải đọc đề đang hiển thị);
 *   - gợi ý (`q.hint`) tự hiện sau lần sai đầu;
 *   - kính kỹ năng (`KL.guard.radar`) nhận điểm theo từng kỹ năng và tiến độ sống sau khi tải lại trang.
 * Chạy: PLAYWRIGHT_PATH="$HOME/Documents/Kid learning/source/node_modules/playwright" \
 *        node tests/e2e/grade8-drill.js [<id> ...]     (mặc định: 8 bài của đợt 11)
 * Exit code khác 0 khi có lỗi console, bài không hoàn tất, tràn ngang, hoặc tiến độ không lưu.
 */
'use strict';
const L = require('./lib');
const NAME = 'Do 11 Drill E2E';
const WAVE1 = ['m8-factoring', 'm8-fractions-alg', 'm8-fractions-alg-ops', 'm8-linear-eq',
  'm8-word-problems', 'm8-functions-graphs', 'm8-linear-function', 'm8-slope'];
const PLAIN = (s) => String(s || '').replace(/\s+/g, ' ').trim();
/* Probe o sai CO CUA TU SOAN (neu co): bam o sai dau tien thi cua suy bien cua app bat len,
 * khong chung minh duoc gi cho cua cua tac gia. */
const wIdx = (q) => {
  const gated = q.options.findIndex((o) => !o.correct && o.gate);
  return gated >= 0 ? gated : q.options.findIndex((o) => !o.correct);
};
const rIdx = (q) => q.options.findIndex((o) => o.correct);

const SNAP_SRC = function (lid) {
  const p = KL.store.active(), rec = p.lessons[lid] || {};
  const ms = (p.mistakes || []).filter((m) => m.lesson === lid);
  const radar = KL.guard.radar(p), n = {};
  Object.keys(radar).forEach((k) => { n[k] = radar[k].n; });
  return { status: rec.status, steps: (rec.stepsDone || []).length, runs: rec.runs || 0, passed: !!rec.passed,
    answers: Object.keys(rec.answers || {}).length, checks: Object.keys(rec.checks || {}).length,
    mistakes: ms.length, fixed: ms.filter((m) => m.fixed).length, cards: Object.keys(p.cards || {}).length,
    due: KL.srs.due(p).length, skillN: n };
};

async function walk(page, lesson, tr) {
  const checks = tr.checks; let triedGateWrong = 0;
  const mark = (s) => { tr.marks.push(s); };
  await page.goto('file://' + L.ROOT + '/index.html#/lesson/' + lesson.id + '/hook');
  mark('hook'); await L.waitStep(page, 'hook');
  await page.click('.step-body[data-step="hook"] .opt[data-opt="0"]');
  await L.next(page);

  mark('explore'); await L.waitStep(page, 'explore');
  for (const t of lesson.steps.explore.tasks) {
    const cb = page.locator('[data-task="' + t.id + '"]');
    if (await cb.count() && !(await cb.isChecked())) await cb.check();
  }
  await L.next(page);

  mark('why'); await L.waitStep(page, 'why');
  for (let g = 0; g < 40; g++) {
    const more = page.locator('[data-act="chain-next"]:visible');
    if (!(await more.count())) break;
    await more.first().click();
  }
  for (const b of lesson.steps.why.blocks) {
    if (b.type === 'check') await L.answer(page, lesson.id, 'why', b.question, 'wrong-first');
  }
  await L.next(page);

  mark('summary'); await L.waitStep(page, 'summary');
  await L.next(page);

  for (const step of ['practice', 'apply']) {
    mark('step:' + step); await L.waitStep(page, step);
    const list = step === 'practice' ? lesson.steps.practice.questions : (lesson.steps.apply.questions || []);
    const rank = (q) => {
      if (q.type !== 'mcq') return 9;
      const g = (q.options || []).some((o) => o.gate), v = (q.variants || []).length > 0;
      return g && !v ? 0 : g && v ? 1 : v ? 2 : 3;
    };
    const order = list.slice().sort((a, b) => rank(a) - b.rank);
    for (const q of order) {
      const b = page.locator('.question[data-qid="' + q.id + '"]');
      mark('q:' + q.id);
      if ((await b.getAttribute('data-done')) === '1') continue;
      if (q.type !== 'mcq' || checks.length >= 6) {
        const cv = await L.liveVariant(b, q);
        await L.answer(page, lesson.id, step, cv, 'right');
        continue;
      }
      const authored = (q.options || []).some((o) => o.gate);
      const base = PLAIN(await b.locator('.q-prompt').first().innerText());
      await L.clickOpt(page, b, wIdx(q));
      await b.locator('[data-gate]').waitFor();
      const gateText = PLAIN(await b.locator('.gate-prompt').innerText());
      const gObj = (q.options[wIdx(q)] || {}).gate || {};
      const want = PLAIN(gObj.prompt ? gObj.prompt.vi : gObj);
      const rec = { q: q.id, skill: (q.skills || []).join('+'),
        gateUsesAuthoredText: authored && want.length > 3 && gateText.indexOf(want.slice(0, 40)) >= 0,
        confChip: (await b.locator('[data-conf]').count()) > 0,
        hintShownAfterWrong: (await b.locator('.fb-info').count()) > 0 };
      if (authored && !triedGateWrong) {
        triedGateWrong = 1;
        const correct = await b.evaluate((el) => el.klGate.correctIndex);
        const n = await b.locator('.gate-opt').count();
        await b.locator('.gate-opt[data-g="' + (correct + 1) % n + '"]').click();
        await page.waitForTimeout(200);
        rec.gateRejectsWrong = (await b.locator('[data-gate]').count()) > 0;
      }
      if (await b.locator('[data-gate]').count()) await L.passGate(page, b);
      rec.variantShown = rec.gateRejectsWrong === false ? null
        : (q.variants || []).length ? PLAIN(await b.locator('.q-prompt').first().innerText()) !== base : null;
      const cv = await L.liveVariant(b, q);
      rec.correctIndexMoved = rIdx(cv) !== rIdx(q);
      await L.clickOpt(page, b, rIdx(cv));
      checks.push(rec);
    }
    await L.next(page);
  }

  mark('review'); await L.waitStep(page, 'review');
  for (const c of lesson.steps.review.cards) {
    await page.click('.review-stage [data-act="flip"]');
    await page.click('.review-stage [data-rate="good"]');
  }
  await page.waitForSelector('[data-cards-done="1"]');
  await L.next(page);
  await page.waitForSelector('[data-view="lesson-done"]');
  return checks;
}

(async () => {
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : WAVE1;
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  await page.click('[data-act="new-learner"]');
  await page.waitForSelector('[data-view="profile-create"]');
  await page.fill('#learner-name', NAME);
  await page.selectOption('#learner-grade', '8');
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home', { timeout: 30000 });
  await page.evaluate(() => { KL.store.active().unlockAll = true; KL.store.save(); });

  const rows = [];
  for (const id of ids) {
    const errAt = errors.length;
    const row = { id, fail: [] };
    try {
      const lesson = await page.evaluate(async (x) => { await KL.loader.ensureLesson(x); return JSON.parse(JSON.stringify(KL.lessons[x])); }, id);
      const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions || []);
      row.nQ = all.length;
      row.tagged = all.filter((q) => (q.skills || []).length).length + '/' + all.length;
      row.variantQs = all.filter((q) => (q.variants || []).length).length;
      row.gateOpts = all.reduce((a, q) => a + (q.options || []).filter((o) => o.gate).length, 0);
      row.hinted = all.filter((q) => q.hint).length;
      row.tr = { marks: [], checks: [] };
      await walk(page, lesson, row.tr);
      row.checks = row.tr.checks;
      row.authoredGates = row.checks.filter((c) => c.gateUsesAuthoredText).length;
      row.rotations = row.checks.filter((c) => c.variantShown === true).length;
      row.hintsSeen = row.checks.filter((c) => c.hintShownAfterWrong).length;
      row.noHScroll = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
      row.progress = await page.evaluate(SNAP_SRC, id);

      await page.goto('file://' + L.ROOT + '/index.html');
      await page.waitForSelector('html[data-ready="1"]');
      const card = page.locator('[data-profile]', { hasText: NAME });
      if (await card.count()) { await card.first().click(); await page.waitForSelector('.home', { timeout: 30000 }); }
      row.afterReload = await page.evaluate(SNAP_SRC, id);
      row.persisted = JSON.stringify(row.progress) === JSON.stringify(row.afterReload);

      await page.evaluate((lid) => { KL.store.resetLesson(KL.store.active(), lid); KL.store.save(); }, id);
      await page.goto('file://' + L.ROOT + '/index.html#/home');
      await page.waitForSelector('.home', { timeout: 20000 });
      await L.runLesson(page, id, { wrong: all.filter((q) => q.type === 'mcq').slice(0, 2).map((q) => q.id) });
      row.replay = await page.evaluate(SNAP_SRC, id);
      row.replayDone = row.replay.status === 'done' && row.replay.mistakes > 0;
    } catch (e) {
      row.FAIL = String((e && e.message) || e).split('\n').slice(0, 4).join(' | ').slice(0, 200);
      row.trace = (row.tr && row.tr.marks || []).slice(-4);
    }
    row.errors = errors.slice(errAt);
    if (row.errors.length) row.fail.push('console/page errors: ' + row.errors[0].slice(0, 90));
    if (row.FAIL) row.fail.push('khong chay duoc toan bai: ' + row.FAIL);
    if (!row.noHScroll) row.fail.push('tran ngang 390px');
    if (!row.persisted) row.fail.push('tien do khong luu');
    if (!row.replayDone) row.fail.push('lam lai khong dat');
    if (row.tagged && row.tagged.indexOf(String(row.nQ)) !== 0) row.fail.push('co cau thieu q.skills');
    if (!row.gateOpts) row.fail.push('khong co cua tu soan');
    if (!row.variantQs) row.fail.push('khong co q.variants');
    rows.push(row);
  }
  await browser.close();

  const pad = (s, n) => (String(s) + '                ').slice(0, n);
  console.log(pad('id', 22) + pad('câu', 6) + pad('skills', 9) + pad('var', 5) + pad('gate', 5) + pad('hint', 5) +
    pad('cửa TK', 8) + pad('xoay', 5) + pad('gợi ý', 6) + pad('luu', 5) + pad('make lai', 8) + 'kiem');
  for (const r of rows) {
    console.log(pad(r.id, 22) + pad(r.nQ, 6) + pad(r.tagged, 9) + pad(r.variantQs, 5) + pad(r.gateOpts, 5) +
      pad(r.hinted, 5) + pad(r.authoredGates, 8) + pad(r.rotations, 5) + pad(r.hintsSeen, 6) +
      pad(r.persisted ? 'ok' : 'LOI', 5) + pad(r.replayDone ? 'done' : 'LOI', 8) +
      (r.fail.length ? 'FAIL: ' + r.fail.join('; ') : 'ok'));
  }
  const bad = rows.filter((r) => r.fail.length);
  console.log(bad.length ? '\n' + bad.length + '/' + rows.length + ' bai RED' : '\ntat ca ' + rows.length + ' bai xanh');
  process.exit(bad.length ? 1 : 0);
})();
