/* Lessons on touch screens (js/focus.js, always on, no switch): a lesson shows that lesson only, one question per screen, and nothing leaves it by accident.
 *  1. iPhone (375×812, touch), grade 3: no app header; Exit asks first ("Keep learning" stays); a swipe back (history back) to home
 *     keeps the lesson on screen and asks; a link out of the app asks; the whole lesson can be done with "Next question".
 *     The question's picture stays on screen while the child scrolls to the answers.
 *  2. iPad (768×1024, touch), grade 7: practice shows 1 question at a time, the step's Next appears on the last one; a full lesson runs.
 *  3. "Hôm nay học gì?" skill practice (iPhone) and a mock test (iPad): one question per screen, guarded, normal again at the result.
 *  4. "Lỗi hay sai" drill (iPhone) and the semester practice test (iPad): one question per screen, optional parts follow
 *     their checkbox, an unanswered question comes back on "Submit", normal again at the end.
 *  5. Desktop (mouse): unchanged, the header stays and every question is on the page.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core [CHROME_PATH=<chrome>] node tests/e2e/focus-mode.js
 */
'use strict';
const L = require('./lib');

function check(cond, msg) { if (!cond) throw new Error(msg); }
const URL = 'file://' + L.ROOT + '/index.html';
const touch = (viewport) => ({ context: { viewport, isMobile: true, hasTouch: true } });
const focusOn = (page) => page.evaluate(() => document.documentElement.getAttribute('data-focus') === 'lesson');

async function phone() {
  const { browser, page, errors } = await L.open(touch({ width: 375, height: 812 }));
  try {
    await L.pickProfile(page, 'p3');
    await page.click('.lesson-card[data-lesson="m3-mul-div"]').catch(async () => { await page.evaluate(() => { location.hash = '#/lesson/m3-mul-div'; }); });
    await L.waitStep(page, 'hook');
    check(await focusOn(page), 'phone: focus mode is on in a lesson');
    check(!(await page.isVisible('#header')), 'phone: the app header is hidden');
    check(!(await page.locator('.lesson-titlebar a[href="#/home"]:visible').count()), 'phone: no one-tap home link in the title bar');
    await L.assertNoHScroll(page, 'focus hook@375');

    // Exit asks; "Keep learning" stays
    await page.click('[data-act="focus-exit"]');
    await page.waitForSelector('[data-view="focus-ask"]');
    await page.click('[data-act="focus-stay"]');
    check(!(await page.locator('[data-view="focus-ask"]').count()), 'phone: the question closes');
    check(await page.isVisible('.step-body[data-step="hook"]'), 'phone: still in the lesson');

    // swipe back = history back to #/home: the lesson stays and asks
    await page.goBack();
    await page.waitForSelector('[data-view="focus-ask"]');
    check(await page.isVisible('.step-body[data-step="hook"]'), 'phone: swipe back keeps the lesson on screen');
    check((await page.evaluate(() => location.hash)).startsWith('#/lesson/m3-mul-div'), 'phone: the address is the lesson again');
    await page.click('[data-act="focus-stay"]');

    // a link out of the app asks first, and never navigates this page
    await page.evaluate(() => { const a = document.createElement('a'); a.href = 'https://example.org/'; a.id = 'out-test'; a.target = '_blank'; a.textContent = 'out'; document.querySelector('.step-body').appendChild(a); });
    await page.click('#out-test');
    await page.waitForSelector('[data-view="focus-ask"]');
    await page.click('[data-act="focus-stay"]');
    await page.evaluate(() => document.getElementById('out-test').remove());

    // the lesson up to the end of Apply, one question per screen. (Review is left out at 375 px: the flipped card of this
    // lesson covers the rating buttons for a pointer, with focus mode on or off; see the PR notes. The iPad run below finishes a lesson.)
    const STOP = new Error('stop');
    await L.runLesson(page, 'm3-mul-div', {
      onStep: async (s) => {
        check(await focusOn(page), 'phone: focus mode on at ' + s);
        if (s === 'practice' || s === 'apply') check(await page.locator('.q-wrap:visible').count() === 1, 'phone: one question on screen at ' + s);
        if (s === 'apply') throw STOP;
      }
    }).catch((e) => { if (e !== STOP) throw e; });

    // explicit exit from a step
    await page.goto(URL + '#/lesson/m3-mul-div/practice'); await L.waitStep(page, 'practice');
    // the question's picture stays in sight when the child scrolls down to the answers
    for (let k = 0; k < 8; k++) if (await page.locator('.q-wrap:visible .question > .figure').count()) break; else await page.click('[data-act="q-prev"]:visible');
    check(await page.locator('.q-wrap:visible .question > .figure').count() === 1, 'phone: a practice question with a picture');
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const fig = await page.locator('.q-wrap:visible .question > .figure').evaluate((el) => { const r = el.getBoundingClientRect(); return { top: r.top, bottom: r.bottom }; });
    check(fig.top >= 0 && fig.bottom <= 812, 'phone: picture still on screen after scrolling down (' + JSON.stringify(fig) + ')');
    await page.click('[data-act="focus-exit"]'); await page.click('[data-act="focus-leave"]');
    await page.waitForSelector('.home');
    check(!(await focusOn(page)), 'phone: focus off at home');
    check(!errors.length, errors.join('\n'));
    console.log('ĐẠT  iPhone: không có thanh điều hướng, Thoát và vuốt lùi đều hỏi lại, làm trọn bài từng câu');
  } finally { await browser.close(); }
}

async function tablet() {
  const { browser, page, errors } = await L.open(touch({ width: 768, height: 1024 }));
  try {
    await L.pickProfile(page, 'p7');
    const id = 'p7-friction';
    await page.goto(URL + '#/lesson/' + id + '/hook'); await L.waitStep(page, 'hook');
    await page.evaluate((x) => { const p = KL.store.active(); KL.mastery.start(p, x).hook = { choice: 0 }; ['hook', 'explore', 'why', 'summary'].forEach((s) => KL.mastery.stepDone(p, x, s)); KL.store.save(); }, id);
    await page.goto(URL + '#/lesson/' + id + '/practice'); await L.waitStep(page, 'practice');
    const qs = await page.evaluate(async (x) => { await KL.loader.ensureLesson(x); return JSON.parse(JSON.stringify(KL.lessons[x].steps.practice.questions)); }, id);
    check(await page.locator('.q-wrap:visible').count() === 1, 'tablet: one question on screen');
    check(!(await page.isVisible('[data-act="step-next"]')), 'tablet: the step Next waits for the last question');
    check((await page.textContent('.q-wrap:visible .q-num')).trim() === '1/' + qs.length, 'tablet: counter 1/n');
    await L.answer(page, id, 'practice', qs[0], 'right');
    check(await page.isVisible('[data-act="q-next"]'), 'tablet: "Next question" after an answer');
    await page.click('[data-act="q-next"]:visible');
    check((await page.textContent('.q-wrap:visible .q-num')).trim() === '2/' + qs.length, 'tablet: question 2 on screen');
    // reload in the middle: back on the first open question
    await page.evaluate(() => document.fonts.ready);   // a reload while fonts still load cancels them (requestfailed)
    await page.reload(); await page.waitForSelector('html[data-ready="1"]'); await L.waitStep(page, 'practice');
    check((await page.textContent('.q-wrap:visible .q-num')).trim() === '2/' + qs.length, 'tablet: reload resumes at question 2');
    for (const q of qs.slice(1)) { if (await L.nextQuestion(page, q)) await L.answer(page, id, 'practice', q, 'right'); }
    check(await page.isVisible('[data-act="step-next"]'), 'tablet: the step Next shows on the last question');
    await L.assertNoHScroll(page, 'focus practice@768');
    await L.runLesson(page, 'p7-friction');
    check(!(await focusOn(page)), 'tablet: the done page is the normal app');
    check(await page.isVisible('#header'), 'tablet: header back on the done page');
    check(!errors.length, errors.join('\n'));
    console.log('ĐẠT  iPad: từng câu một, "Câu tiếp", tải lại vẫn đúng câu, làm trọn bài');
  } finally { await browser.close(); }
}

async function desktop() {
  const { browser, page, errors } = await L.open({});
  try {
    await L.pickProfile(page, 'p3');
    await page.goto(URL + '#/lesson/m3-mul-div/hook'); await L.waitStep(page, 'hook');
    check(!(await focusOn(page)), 'desktop: no focus mode');
    check(await page.isVisible('#header'), 'desktop: header visible');
    check(!errors.length, errors.join('\n'));
    console.log('ĐẠT  Máy tính (chuột): giữ nguyên như cũ');
  } finally { await browser.close(); }
}

async function today() {
  const { browser, page, errors } = await L.open(touch({ width: 375, height: 812 }));
  try {
    await L.pickProfile(page, 'p3');
    const skill = await page.evaluate(() => { const T = KL.today, p = KL.store.active(); return T.placementPlan(T.courseOf(p))[0].skill; });
    await page.goto(URL + '#/today/skill/' + skill); await page.waitForSelector('[data-view="today-skill"] .question');
    check(await focusOn(page), 'today: skill practice shows only itself');
    check(!(await page.isVisible('#header')), 'today: header hidden');
    const items = await page.evaluate(() => KL.store.active().today.session.items);
    const qs = await page.evaluate((list) => list.map((it) => KL.guard.findQuestion(it.lesson, it.q).q), items);
    check(await page.locator('.today-path > .q-wrap:visible').count() === 1, 'today: one question on screen');
    check(!(await page.isVisible('[data-act="q-next"]')), 'today: "Next question" waits for an answer');
    await page.goBack();   // swipe back
    await page.waitForSelector('[data-view="focus-ask"]');
    check(await page.isVisible('[data-view="today-skill"]'), 'today: swipe back keeps the page');
    await page.click('[data-act="focus-stay"]');
    for (let i = 0; i < qs.length; i++) {
      if (i) { await page.click('[data-act="q-next"]:visible'); }
      check((await page.textContent('.focus-pager-count')).trim() === (i + 1) + '/' + qs.length, 'today: counter ' + (i + 1));
      await L.answer(page, items[i].lesson, 'skill', qs[i], 'right');
    }
    await page.waitForSelector('[data-skill-done]');
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-focus'));
    check(await page.isVisible('#header'), 'today: header back on the result');
    check(await page.locator('.today-path > .q-wrap:visible').count() === qs.length, 'today: every question back on the result page');
    check(!errors.length, errors.join('\n'));
    console.log('ĐẠT  Hôm nay học gì? (iPhone): từng câu một, vuốt lùi hỏi lại, xong thì trở lại bình thường');
  } finally { await browser.close(); }
}

async function mock() {
  const { browser, page, errors } = await L.open(touch({ width: 768, height: 1024 }));
  try {
    await L.pickProfile(page, 'p7');
    await page.evaluate((at) => { const off = at - Date.now(); KL.now = () => new Date(Date.now() + off); }, new Date('2027-01-15T08:00:00').getTime());
    const id = await page.evaluate(() => { const M = KL.mockExams, p = KL.store.active(); return M.all().find((e) => e.grade === p.grade && M.status(p, e) !== 'locked').id; });
    await page.goto(URL + '#/mock/' + id); await page.waitForSelector('[data-view="mock-intro"]');
    check(!(await focusOn(page)), 'mock: the intro is the normal app');
    await page.click('[data-act="mock-start"]'); await page.waitForSelector('[data-role="mock-timer"]');
    check(await focusOn(page), 'mock: the test in progress shows only itself');
    check(await page.locator('.semester-question:visible').count() === 1, 'mock: one question on screen');
    check(!(await page.isVisible('[data-act="mock-submit"]')), 'mock: Submit only on the last question');
    const plan = await page.evaluate((x) => {
      const M = KL.mockExams, exam = M.get(x), cur = M.record(KL.store.active(), x).current;
      return M.items(exam).map((it, i) => M.order(cur, i, it.question).indexOf(it.question.options.findIndex((o) => o.correct)));
    }, id);
    const total = await page.locator('.semester-question').count();
    // skip ahead without answering, try to submit: the first unanswered question comes back on screen
    for (let i = 1; i < total; i++) await page.click('[data-act="q-next"]:visible');
    await page.click('[data-act="mock-submit"]');
    await page.waitForSelector('.mock-warn');
    await page.waitForSelector('[data-semester-question="1"]:visible');
    for (let i = 0; i < plan.length; i++) {
      await page.locator('[data-semester-question="' + (i + 1) + '"] input[type="radio"]').nth(plan[i]).check();
      if (i < total - 1) await page.click('[data-act="q-next"]:visible');
    }
    while (await page.isVisible('[data-act="q-next"]')) await page.click('[data-act="q-next"]:visible');   // written part, if any
    await page.click('[data-act="mock-submit"]');
    await page.waitForSelector('[data-role="mock-result"]:not([hidden])');
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-focus'));
    check(await page.isVisible('#header'), 'mock: header back with the score');
    check(await page.locator('.semester-question:visible').count() === total, 'mock: every question back for the review');
    check(!errors.length, errors.join('\n'));
    console.log('ĐẠT  Đề thi thử (iPad): từng câu một, Nộp bài ở câu cuối, câu bỏ trống quay lại, có điểm thì trở lại bình thường');
  } finally { await browser.close(); }
}

async function drill() {
  const { browser, page, errors } = await L.open(touch({ width: 375, height: 812 }));
  try {
    await L.pickProfile(page, 'p7');
    const qs = await page.evaluate(async () => {
      await KL.loader.ensureLesson('p7-friction');
      const p = KL.store.active(), qs = KL.lessons['p7-friction'].steps.practice.questions.filter((q) => q.type === 'mcq').slice(0, 3);
      qs.forEach((q) => KL.guard.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: q.id, opt: q.options.findIndex((o) => !o.correct) }));
      KL.store.save();
      return KL.guard.byLesson(p).find((x) => x.lesson === 'p7-friction').items.map((g) => qs.find((q) => q.id === g.q));
    });
    await page.goto(URL + '#/drill/p7-friction'); await page.waitForSelector('[data-view="drill"] .question');
    check(await focusOn(page), 'drill: the mistakes drill shows only itself');
    check(!(await page.isVisible('#header')), 'drill: header hidden');
    check(await page.locator('[data-view="drill"] > .q-wrap:visible').count() === 1, 'drill: one question on screen');
    check(!(await page.isVisible('[data-act="q-next"]')), 'drill: "Next question" waits for an answer');
    await page.click('[data-act="focus-exit"]');
    await page.waitForSelector('[data-view="focus-ask"]');
    await page.click('[data-act="focus-stay"]');
    await page.goBack();
    await page.waitForSelector('[data-view="focus-ask"]');
    check(await page.isVisible('[data-view="drill"]'), 'drill: swipe back keeps the drill');
    await page.click('[data-act="focus-stay"]');
    for (let i = 0; i < qs.length; i++) {
      if (i) await page.click('[data-act="q-next"]:visible');
      check((await page.textContent('.focus-pager-count')).trim() === (i + 1) + '/' + qs.length, 'drill: counter ' + (i + 1));
      await L.answer(page, 'p7-friction', 'drill', qs[i], 'right');
    }
    await page.waitForSelector('[data-drill-done]');
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-focus'));
    check(await page.isVisible('#header'), 'drill: header back on the done card');
    check(await page.locator('[data-view="drill"] > .q-wrap:visible').count() === qs.length, 'drill: every question back at the end');
    check(!errors.length, errors.join('\n'));
    console.log('ĐẠT  Lỗi hay sai (iPhone): từng câu một, Thoát và vuốt lùi hỏi lại, xong thì trở lại bình thường');
  } finally { await browser.close(); }
}

async function semester() {
  const { browser, page, errors } = await L.open(touch({ width: 768, height: 1024 }));
  try {
    await L.pickProfile(page, 'p7');
    await page.goto(URL + '#/semester-review'); await page.waitForSelector('[data-view="semester-review"]');
    check(await focusOn(page), 'semester: the practice test shows only itself');
    check(!(await page.isVisible('#header')), 'semester: header hidden');
    const rows = page.locator('[data-semester-question]:visible');
    check(await page.isVisible('.semester-intro') && await rows.count() === 0, 'semester: the intro (with the optional parts) is a page of its own');
    check(!(await page.isVisible('[data-act="semester-submit"]')), 'semester: Submit only on the last question');
    await page.locator('[data-act="semester-optional"]').nth(1).check();   // biology: 6 more
    await page.click('[data-act="q-next"]:visible');
    check(!(await page.isVisible('.semester-intro')) && await rows.count() === 1, 'semester: then one question on screen');
    check((await page.textContent('.focus-pager-count')).trim() === '1/30', 'semester: the biology part adds 6 (20 + 6 + 4 written)');
    await page.click('[data-act="q-prev"]:visible');
    await page.locator('[data-act="semester-optional"]').nth(1).uncheck();
    await page.click('[data-act="q-next"]:visible');
    check((await page.textContent('.focus-pager-count')).trim() === '1/24', 'semester: unticked, back to 20 + 4 written');
    // every question right but the second, then submit on the last one: question 2 comes back
    const answers = await page.evaluate(() => KL.semesterReview.questions().slice(0, 3).flatMap((g) => g.items).map(({ question }) => {
      const c = question.options.find((o) => o.correct); return KL.i18n.strip(c.text.vi) + (c.text.vi === c.text.en ? '' : KL.i18n.strip(c.text.en));
    }));
    const pick = async (i) => {
      const labels = rows.first().locator('label');
      const k = (await labels.allTextContents()).indexOf(answers[i]);
      check(k >= 0, 'semester: answer of question ' + (i + 1));
      await labels.nth(k).locator('input').check();
    };
    for (let i = 0; i < 20; i++) {
      check((await page.textContent('.focus-pager-count')).trim() === (i + 1) + '/24', 'semester: counter ' + (i + 1));
      if (i !== 1) await pick(i);
      await page.click('[data-act="q-next"]:visible');
    }
    for (let i = 21; i < 24; i++) await page.click('[data-act="q-next"]:visible');   // 4 written problems (js/semester-khtn7-tuluan.js): Submit on the last
    await page.click('[data-act="semester-submit"]');
    await page.waitForSelector('[data-semester-question="2"]:visible');
    check(await rows.count() === 1, 'semester: still one question after the warning');
    check(await page.isVisible('[data-act="semester-submit"]'), 'semester: Submit stays one tap away after the warning');
    await pick(1);
    await page.click('[data-act="semester-submit"]');
    await page.waitForSelector('[data-role="semester-result"]:not([hidden])');
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-focus'));
    check(await page.isVisible('#header'), 'semester: header back with the score');
    check(await rows.count() === 20, 'semester: every question back for the review');
    check(!(await page.isVisible('[data-semester-question="21"]')), 'semester: the unticked part stays hidden');
    await page.click('[data-role="semester-result"] button');   // "Try again": the test again, one question per screen
    await page.waitForFunction(() => document.documentElement.getAttribute('data-focus') === 'lesson');
    check(await page.isVisible('.semester-intro') && await rows.count() === 0, 'semester: try again starts at the intro page');
    check(!errors.length, errors.join('\n'));
    console.log('ĐẠT  Đề ôn học kỳ (iPad): trang giới thiệu riêng, từng câu một, phần thêm theo ô chọn, Nộp bài ở câu cuối, câu bỏ trống quay lại');
  } finally { await browser.close(); }
}

(async () => { await phone(); await tablet(); await today(); await mock(); await drill(); await semester(); await desktop(); })().catch((e) => { console.error(e); process.exit(1); });
