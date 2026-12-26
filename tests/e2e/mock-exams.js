/* Thi thử học kỳ 2 trong app thật (file://). Hai hồ sơ GIẢ (lớp 3 và lớp 7) được tạo qua form; không dùng dữ liệu thật.
 *  1. Trang môn học: đề cả 5 tháng đều đã có và bị khóa khi chưa tới tháng (hôm nay là 12/2026), không còn tháng "đang soạn".
 *  2. "Đi tới" 15/1/2027 (đồng hồ của app được dời, thời gian vẫn chạy): đề mở, bé bấm Bắt đầu, làm hết đề
 *     (cố ý sai 2 câu), nộp, thấy điểm thang 10; câu sai vào "Lỗi hay sai"; Huy chương Vàng tăng.
 *  3. Lớp 7: một đề làm quá 45 phút -> kết quả ghi "quá giờ"; tự chấm phần tự luận làm điểm thay đổi.
 *  4. Tháng 2–5 vẫn khóa vào 15/1; bố mẹ bật "Mở sớm" thì các đề mở, bé làm hết đề tháng 2, 3, 4, 5 của cả hai môn và thấy điểm;
 *     câu có bài học liên quan hiện link "Xem lại bài", bấm vào thì mở đúng bài.
 *  5. Đề "Ôn cuối năm" (toan3-hk2, toan7-hk2): hàng riêng sau Tháng 5, khóa đến 1/5/2027; khi đã mở sớm thì bé làm hết đề và thấy điểm.
 *  6. Toán 8, Toán 9, Toán 6: từng đề tháng <môn>-t1 … <môn>-t5 mở đúng tháng, tháng sau vẫn khóa; bé làm hết năm đề và đề cuối năm.
 *  7. KHTN 8: trang Ôn thi KHTN có năm đề tháng khtn8-t1 … t5, đề giữa kỳ và cuối năm; bé làm hết bảy đề đúng tháng.
 *  8. KHTN 6 và KHTN 9 (<môn>-ghk2, <môn>-hk2): trang môn chỉ có hai đề ôn, không có hàng tháng trống.
 *  Desktop 1280×800 và điện thoại 390×844: không lỗi console, không cuộn ngang.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node tests/e2e/mock-exams.js
 * Ảnh chụp: $SHOTS (mặc định docs/screenshots, không đưa vào git).
 */
'use strict';
const L = require('./lib');

const path = require('path');
/** Viewport-only picture (the full-page ones are very long). */
function shotPath(name) { return path.join(L.shotsDir('mock-exams'), name + '.png'); }
function check(cond, msg) { if (!cond) throw new Error(msg); }
const JAN15 = new Date('2027-01-15T08:00:00').getTime();

/** Move the app clock to `at` (ms) while keeping real seconds ticking; then redraw the current route. */
async function travel(page, at) {
  await page.evaluate((target) => {
    const offset = target - Date.now();
    window.KL.now = () => new Date(Date.now() + offset);
    window.KL.app.route();
  }, at);
}
async function addMinutes(page, min) {
  await page.evaluate((m) => { const base = window.KL.now; window.KL.now = () => new Date(base().getTime() + m * 60000); }, min);
}

async function newLearner(page, name, grade) {
  await page.click('[data-act="new-learner"]');
  await page.waitForSelector('[data-view="profile-create"]');
  await page.fill('#learner-name', name);
  await page.selectOption('#learner-grade', String(grade));
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
}

/** Answers every question of the attempt in progress through the real radio buttons; `wrong` = keys to answer wrongly. */
async function answerAll(page, examId, wrong) {
  const plan = await page.evaluate(([id, wrongKeys]) => {
    const M = window.KL.mockExams, exam = M.get(id), p = window.KL.store.active(), cur = M.record(p, id).current;
    return M.items(exam).map((it, i) => {
      const order = M.order(cur, i, it.question), right = it.question.options.findIndex((o) => o.correct);
      const want = wrongKeys.includes(it.key) ? order.findIndex((k) => k !== right) : order.indexOf(right);
      return { n: i + 1, pos: want, key: it.key };
    });
  }, [examId, wrong]);
  for (const a of plan) await page.locator('[data-semester-question="' + a.n + '"] input[type="radio"]').nth(a.pos).check();
  return plan.length;
}

async function takeExam(page, viewport, examId, opts) {
  await page.goto(page.url().replace(/#.*$/, '') + '#/mock/' + examId);
  await page.waitForSelector('[data-view="mock-intro"]');
  if (opts.shots) await L.shot(page, 'mock-' + examId + '-intro-' + viewport);
  await page.click('[data-act="mock-start"]');
  await page.waitForSelector('[data-role="mock-timer"]');
  const timer = await page.locator('[data-role="mock-timer"]').innerText();
  check(/Còn \d+:\d\d/.test(timer), 'timer should count down: ' + timer);
  const wrong = await page.evaluate((id) => window.KL.mockExams.items(window.KL.mockExams.get(id)).slice(1, 3).map((it) => it.key), examId);
  const n = await answerAll(page, examId, wrong);
  if (opts.shots) {
    await page.locator('[data-semester-question="1"]').scrollIntoViewIfNeeded();
    await page.screenshot({ path: shotPath('mock-' + examId + '-question-' + viewport) });
  }
  if (opts.overtime) {
    await addMinutes(page, opts.overtime);
    await page.waitForFunction(() => /Quá giờ/.test(document.querySelector('[data-role="mock-timer"]').innerText), null, { timeout: 4000 });
    check(await page.locator('.mock-timer-note').innerText().then((t) => /Hết giờ rồi/.test(t)), 'over-time note should show');
  }
  const goldBefore = await page.evaluate(() => window.KL.quickGold.today(window.KL.store.active()));
  await page.click('[data-act="mock-submit"]');
  await page.waitForSelector('[data-role="mock-result"]:not([hidden])');
  const score = await page.locator('[data-role="mock-score"]').innerText();
  const exam = await page.evaluate((id) => { const M = window.KL.mockExams, e = M.get(id); return { mcq: M.points(e).mcq, grade: e.grade }; }, examId);
  const expected = Math.round((n - 2) * exam.mcq / n * 10) / 10;
  check(score.split('\n')[0].trim() === String(expected).replace('.', ',') + '/10', examId + ': score ' + JSON.stringify(score) + ' expected ' + expected);
  check(await page.locator('.mock-wrong').count() === 2, examId + ': two wrong questions are marked');
  check(await page.locator('.semester-feedback:visible').count() >= n, examId + ': every question shows its solution');
  // "Xem lại bài": every question linked to a lesson (own `review` or borrowed) shows a link to it after grading
  const links = await page.evaluate((id) => window.KL.mockExams.items(window.KL.mockExams.get(id)).filter((it) => it.review && window.KL.nodes[it.review]).length, examId);
  check(await page.locator('form [data-act="review-lesson"]').count() === links, examId + ': ' + links + ' review-the-lesson links');
  const over = await page.locator('[data-role="mock-overtime"]').count();
  check(over === (opts.overtime ? 1 : 0), examId + ': over-time tag ' + over);
  const goldAfter = await page.evaluate(() => window.KL.quickGold.today(window.KL.store.active()));
  check(goldAfter - goldBefore === n - 2 + 5, examId + ': gold +' + (goldAfter - goldBefore) + ', expected ' + (n - 2 + 5));
  if (exam.grade >= 6) {
    const before = await page.locator('[data-role="mock-score"]').innerText();
    for (const box of await page.locator('[data-written-marks]').all()) await box.locator('[data-mark="full"]').click();
    const after = await page.locator('[data-role="mock-score"]').innerText();
    check(before !== after && after.startsWith(String(Math.round((expected + 10 - exam.mcq) * 10) / 10).replace('.', ',')), examId + ': self-marking changes the score ' + before + ' -> ' + after);
  }
  await page.waitForTimeout(1600);   // let the medal pop-up finish before the picture
  if (opts.shots) {
    await L.shot(page, 'mock-' + examId + '-result-' + viewport);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: shotPath('mock-' + examId + '-score-' + viewport) });
  }
  await L.assertNoHScroll(page, examId + ' ' + viewport);
  return n;
}

(async () => {
  for (const viewport of process.env.VIEWPORT ? [process.env.VIEWPORT] : ['desktop', 'phone']) {   // VIEWPORT=desktop|phone runs one half, so the two can run side by side
    const shots = true;
    for (const grade of [8, 9, 6]) {   // Toán 8, Toán 9, Toán 6: five monthly rows and the end-of-year row; each opens in its own month and can be taken
      const course = 'toan' + grade;
      const { browser, page, errors } = await L.open({ viewport });
      await newLearner(page, 'Be Thu Lop ' + grade, grade);
      await page.goto(page.url().replace(/#.*$/, '') + '#/subject/' + course);
      await page.waitForSelector('[data-view="mock-list"]');
      check(await page.locator('[data-mock-month][data-mock-status="locked"]').count() === 5 && await page.locator('[data-mock-final="1"][data-mock-status="locked"]').count() === 1, course + ': five locked months and the locked end-of-year row');
      check(/Mở từ ngày 1\/3\/2027/.test(await page.locator('[data-mock-final="mid"][data-mock-status="locked"]').innerText()), course + ': the mid-semester row opens on 1/3/2027');
      check(await page.locator('.mock-row-planned').count() === 0, course + ': every month has its test written');
      await page.locator('[data-view="mock-list"]').screenshot({ path: shotPath('mock-subject-locked-' + course + '-' + viewport) });
      for (const m of [1, 2, 3, 4, 5]) {
        await travel(page, new Date(2027, m - 1, 1, 8).getTime());
        await page.waitForSelector('[data-mock-month="' + m + '"][data-mock-status="new"]');
        if (m < 5) check(await page.locator('[data-mock-month="' + (m + 1) + '"][data-mock-status="locked"]').count() === 1, course + ': month ' + (m + 1) + ' is still locked');
        const n = await takeExam(page, viewport, course + '-t' + m, { shots: m === 3 || m === 5 });
        console.log(viewport + ' ' + course + '-t' + m + ': ' + n + ' questions answered, score shown');
        await page.goto(page.url().replace(/#.*$/, '') + '#/subject/' + course);
        await page.waitForSelector('[data-mock-month="' + m + '"][data-mock-status="done"] [data-mock-best]');
        if (m === 3) {
          await page.waitForSelector('[data-mock-final="mid"][data-mock-status="new"]');
          console.log(viewport + ' ' + course + '-ghk2: ' + await takeExam(page, viewport, course + '-ghk2', { shots }) + ' questions answered, score shown');
          await page.goto(page.url().replace(/#.*$/, '') + '#/subject/' + course);
        }
      }
      await page.waitForSelector('[data-mock-final="1"][data-mock-status="new"]');
      const n = await takeExam(page, viewport, course + '-hk2', { shots });
      console.log(viewport + ' ' + course + '-hk2: ' + n + ' questions answered, score shown');
      check(!errors.length, course + ' console errors: ' + errors.join(' | '));
      await browser.close();
    }
    {   // KHTN 8: the exam page "Ôn thi KHTN" has the semester-1 review, five monthly rows and two review rows; each opens in its own month
      const { browser, page, errors } = await L.open({ viewport });
      await newLearner(page, 'Be Thu KHTN 8', 8);
      const home = page.url().replace(/#.*$/, '') + '#/subject/khtn8';
      await page.goto(home);
      await page.waitForSelector('[data-view="mock-list"][data-course="khtn8"]');
      check(await page.locator('.mock-row').count() === 7 && await page.locator('.mock-row[data-mock-status="locked"]').count() === 7, 'khtn8: five monthly rows and two review rows, all locked');
      check(await page.locator('.mock-row-planned').count() === 0, 'khtn8: every month has its test written');
      check(await page.locator('[data-view="semester-entry"][data-exam="science8"]').count() === 1, 'khtn8: the semester-1 review hangs on the exam page');
      await L.assertNoHScroll(page, 'khtn8 exam page ' + viewport);
      await page.screenshot({ path: shotPath('mock-subject-khtn8-' + viewport) });
      const take = async (id, row) => {
        await page.waitForSelector(row + '[data-mock-status="new"]');
        console.log(viewport + ' ' + id + ': ' + await takeExam(page, viewport, id, { shots }) + ' questions answered, score shown');
        await page.goto(home);
        await page.waitForSelector(row + '[data-mock-status="done"] [data-mock-best]');
      };
      for (const m of [1, 2, 3, 4, 5]) {
        await travel(page, new Date(2027, m - 1, 1, 8).getTime());
        if (m < 5) {
          await page.waitForSelector('[data-mock-month="' + (m + 1) + '"][data-mock-status="locked"]');
          check(await page.locator('[data-mock-final="1"][data-mock-status="locked"]').count() === 1, 'khtn8: the end-of-year test is still locked in month ' + m);
        }
        await take('khtn8-t' + m, '[data-mock-month="' + m + '"]');
        if (m === 3) await take('khtn8-ghk2', '[data-mock-final="mid"]');
      }
      await take('khtn8-hk2', '[data-mock-final="1"]');
      check(!errors.length, 'khtn8 console errors: ' + errors.join(' | '));
      await browser.close();
    }
    for (const [subject, grade] of [['khtn', 6], ['khtn', 9]]) {   // KHTN 6 and KHTN 9: no monthly tests, so only the two review rows show; each opens in its own month
      const course = subject + grade;
      const { browser, page, errors } = await L.open({ viewport });
      await newLearner(page, 'Be Thu Lop ' + grade, grade);
      const home = page.url().replace(/#.*$/, '') + '#/subject/' + course;
      await page.goto(home);
      await page.waitForSelector('[data-view="mock-list"][data-course="' + course + '"]');
      check(await page.locator('.mock-row').count() === 2 && await page.locator('.mock-row[data-mock-status="locked"]').count() === 2, course + ': only the two locked review rows');
      for (const [id, kind, month] of [[course + '-ghk2', 'mid', 3], [course + '-hk2', '1', 5]]) {
        await travel(page, new Date(2027, month - 1, 1, 8).getTime());
        await page.waitForSelector('[data-mock-final="' + kind + '"][data-mock-status="new"]');
        if (kind === 'mid') check(await page.locator('[data-mock-final="1"][data-mock-status="locked"]').count() === 1, course + ': the end-of-year test is still locked in March');
        console.log(viewport + ' ' + id + ': ' + await takeExam(page, viewport, id, { shots }) + ' questions answered, score shown');
        await page.goto(home);
        await page.waitForSelector('[data-mock-final="' + kind + '"][data-mock-status="done"] [data-mock-best]');
      }
      check(!errors.length, course + ' console errors: ' + errors.join(' | '));
      await browser.close();
    }
    for (const kid of [{ name: 'Be Thu Lop 3', grade: 3, courses: ['toan3', 'tnxh3'] }, { name: 'Be Thu Lop 7', grade: 7, courses: ['toan7', 'khtn7'] }]) {
      kid.exams = kid.courses.map((c) => [c, c + '-t1']);
      kid.later = [2, 3, 4, 5].flatMap((m) => kid.courses.map((c) => [c, c + '-t' + m, m]));   // opened early by the parent
      const { browser, page, errors } = await L.open({ viewport });
      await newLearner(page, kid.name, kid.grade);
      // 1. December 2026: January test locked, later months planned
      const [course, firstExam] = kid.exams[0];
      await page.click('[data-course="' + course + '"] [data-act="open-course"]');
      await page.waitForSelector('[data-view="mock-list"]');
      check(await page.locator('[data-mock-month="1"][data-mock-status="locked"]').count() === 1, 'January is locked in December');
      check(/Mở từ ngày 1\/1\/2027/.test(await page.locator('[data-mock-month="1"]').innerText()), 'locked row tells the opening date');
      check(await page.locator('.mock-row-planned').count() === 0, 'every month has its test written');
      for (const m of [2, 3, 4, 5]) check(await page.locator('[data-mock-month="' + m + '"][data-mock-status="locked"]').count() === 1, 'month ' + m + ' is locked in December');
      check(await page.locator('[data-mock-final="1"][data-mock-status="locked"]').count() === 1, 'the end-of-year review row is locked in December');
      check(/Ôn cuối năm/.test(await page.locator('[data-mock-final="1"]').innerText()) && /Mở từ ngày 1\/5\/2027/.test(await page.locator('[data-mock-final="1"]').innerText()), 'end-of-year row label and opening date')
      {   // Ôn giữa học kỳ 2 (final: 'mid', exams/<môn>-ghk2.js): its own row before the end-of-year one, opens with March
        const mid = page.locator('[data-mock-final="mid"]');
        check(await mid.count() === 1 && /Ôn giữa học kỳ 2/.test(await mid.innerText()) && /Mở từ ngày 1\/3\/2027/.test(await mid.innerText()), 'mid-semester row label and opening date');
        check(await page.evaluate(() => { const r = [...document.querySelectorAll('[data-mock-final]')].map((e) => e.getAttribute('data-mock-final')); return r.join() === 'mid,1'; }), 'mid-semester row comes before the end-of-year row');
      };
      check(await page.locator('[data-mock-month]').count() === 5, 'still exactly five monthly rows');
      if (shots) await L.shot(page, 'mock-subject-locked-' + kid.grade + '-' + viewport);
      // 2. January 15th 2027: open, take both tests of this grade
      await travel(page, JAN15);
      await page.waitForSelector('[data-mock-month="1"][data-mock-status="new"]');
      if (shots) await L.shot(page, 'mock-subject-open-' + kid.grade + '-' + viewport);
      for (const m of [2, 3, 4, 5]) check(await page.locator('[data-mock-month="' + m + '"][data-mock-status="locked"]').count() === 1, 'month ' + m + ' is still locked on January 15th');
      for (const [c, id] of kid.exams) {
        const n = await takeExam(page, viewport, id, { shots, overtime: id === 'khtn7-t1' ? 46 : 0 });
        console.log(viewport + ' ' + kid.name + ' ' + id + ': ' + n + ' questions answered, score shown');
        // the subject page now shows the best score
        await page.goto(page.url().replace(/#.*$/, '') + '#/subject/' + c);
        await page.waitForSelector('[data-mock-month="1"][data-mock-status="done"] [data-mock-best]');
      }
      // 3. wrong answers are in "My mistakes" of the subject, and the drill opens them
      await page.goto(page.url().replace(/#.*$/, '') + '#/mistakes/' + course);
      await page.waitForSelector('.mist-page');
      const cards = await page.$$eval('.mist-lesson', (els) => els.map((e) => e.getAttribute('data-lesson')));
      check(cards.length >= 1 && cards.some((x) => x === 'exam:' + firstExam || !/^exam:/.test(x)), 'exam mistakes listed: ' + cards);
      if (shots) await L.shot(page, 'mock-mistakes-' + kid.grade + '-' + viewport);
      await page.locator('.mist-lesson [data-act="drill"]').first().click();
      await page.waitForSelector('[data-view="drill"] .q-wrap');
      // home card points at nothing new now (both January tests done)
      await page.goto(page.url().replace(/#.*$/, '') + '#/home');
      await page.waitForSelector('.home');
      check(await page.locator('[data-view="mock-entry"]').count() === 0, 'no pending test button once both are done');
      await L.assertNoHScroll(page, 'home ' + viewport);
      // 4. parent page: mistake summary shows the test, and the "open early" switch is there and works
      await L.enterParent(page);
      await page.waitForSelector('[data-view="parent-insights"]', { state: 'attached' });
      check(await page.locator('[data-act="mock-early"]').count() >= 1, 'parent can open tests early');
      const kidId = await page.evaluate(() => { const st = window.KL.store, me = st.active(); return Object.keys(st.state.profiles).find((k) => st.state.profiles[k] === me); });
      await L.reveal(page, '.parent-profile[data-profile="' + kidId + '"] [data-act="mock-early"]');
      await page.locator('.parent-profile[data-profile="' + kidId + '"] [data-act="mock-early"]').check();
      check(await page.evaluate(() => { const p = window.KL.store.active(); return !!(p.mock && p.mock.early === true); }), 'early switch is saved for this learner');
      // 5. "Mở sớm" is on: the tests of February to May open before their month; take them all and see the score
      for (const [c, id, m] of kid.later) {
        await page.goto(page.url().replace(/#.*$/, '') + '#/subject/' + c);
        await page.waitForSelector('[data-mock-month="' + m + '"][data-mock-status="new"]');
        if (shots && m === 2 && c === kid.courses[0]) await L.shot(page, 'mock-subject-early-' + kid.grade + '-' + viewport);
        const n = await takeExam(page, viewport, id, { shots: shots && m >= 3 });
        console.log(viewport + ' ' + kid.name + ' ' + id + ' (opened early): ' + n + ' questions answered, score shown');
        await page.goto(page.url().replace(/#.*$/, '') + '#/subject/' + c);
        await page.waitForSelector('[data-mock-month="' + m + '"][data-mock-status="done"] [data-mock-best]');
      }
      // 6. "Ôn cuối năm" of the maths course, opened early too
      const finalId = kid.courses[0] + '-hk2';
      await page.goto(page.url().replace(/#.*$/, '') + '#/subject/' + kid.courses[0]);
      await page.waitForSelector('[data-mock-final][data-mock-exam="' + finalId + '"][data-mock-status="new"]');
      const nFinal = await takeExam(page, viewport, finalId, { shots });
      console.log(viewport + ' ' + kid.name + ' ' + finalId + ' (end-of-year review): ' + nFinal + ' questions answered, score shown');
      await page.goto(page.url().replace(/#.*$/, '') + '#/subject/' + kid.courses[0]);
      await page.waitForSelector('[data-mock-final][data-mock-status="done"] [data-mock-best]');
      if (shots) await L.shot(page, 'mock-subject-all-done-' + kid.grade + '-' + viewport);
      // a review link opens its lesson
      await page.goto(page.url().replace(/#.*$/, '') + '#/mock/' + kid.courses[0] + '-t3/1');
      const link = page.locator('form [data-act="review-lesson"]').first();
      const target = await link.getAttribute('data-lesson');
      await link.click();
      await page.waitForFunction((id) => location.hash.indexOf('#/lesson/' + id) === 0, target);
      console.log(viewport + ' ' + kid.name + ': review link opens #/lesson/' + target);
      check(errors.length === 0, 'console errors: ' + errors.join(' | '));
      await browser.close();
    }
  }
  console.log('mock exams e2e: OK');
})().catch((e) => { console.error(e); process.exit(1); });
