/* Toán 3 · Chắc chắn, có thể, không thể, through the real app (file://), with a fake learner.
 *   node tests/e2e/toan3-xac-suat.js
 *   VIEWPORT=desktop node tests/e2e/toan3-xac-suat.js
 * Without Playwright browsers, set PLAYWRIGHT_PATH to playwright-core and CHROME_PATH to installed Chrome.
 * Screenshots go to $SHOTS, or to a temporary directory by default.
 */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const L = require('./lib');
const drivers = require('./drivers-3');

const id = 'm3-chance';
const examId = 'toan3-t5';
const missedExamQuestion = 't3-possible';
const wrong = ['c-kind', 'p-kind', 'p-few', 'p-cards', 'p-make', 'a-self'];
const viewport = process.env.VIEWPORT || 'phone';
const done = '[data-view="lesson-done"]';
process.env.SHOTS ||= fs.mkdtempSync(path.join(os.tmpdir(), 'toan3-xac-suat-'));

const shot = (page, label) => L.shot(page, 'toan3-xac-suat-' + viewport + '-' + label);

async function checkLayout(page, errors, label) {
  await L.assertNoHScroll(page, label);
  if (viewport === 'phone') {
    const small = await page.locator('.step-body svg text:not(.en):visible').evaluateAll((labels) =>
      labels.flatMap((label) => {
        const svg = label.ownerSVGElement;
        const size = parseFloat(getComputedStyle(label).fontSize) *
          svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
        const text = label.textContent.trim();
        return text && size < 14 ? [text + ' (' + size.toFixed(1) + ' px)'] : [];
      }));
    assert.deepEqual(small, [], label + ' SVG labels below 14 px');
  }
  assert.deepEqual(errors, [], label + ' browser errors');
}

async function reload(page) {
  await page.reload();
  await page.waitForSelector('html[data-ready="1"]');
}

function progress(page) {
  return page.evaluate((lessonId) => {
    const profile = KL.store.active();
    const { status, passed, stepsDone, checks, answers, tasks } = profile.lessons[lessonId];
    const open = profile.mistakes.filter((m) => m.lesson === lessonId && !m.fixed && !m.fast).map((m) => m.q);
    return { status, passed, stepsDone, checks, answers, tasks, open };
  }, id);
}

async function repairMistakes(page, lesson, errors, open) {
  await page.click('[data-nav="mistakes"]');
  const mistakes = page.locator('[data-view="mistakes"]');
  for (const qid of open) await mistakes.locator('[data-mistake="' + id + ':' + qid + '"]').waitFor();
  await checkLayout(page, errors, 'Lỗi hay sai');
  await mistakes.locator('[data-lesson="' + id + '"] [data-act="drill"]').click();
  const questions = [...lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
  const drill = page.locator('[data-view="drill"]');
  await drill.locator('.question').first().waitFor();
  const ids = await drill.locator('.question').evaluateAll((els) => els.map((el) => el.dataset.qid));
  assert.deepEqual(ids.sort(), [...open].sort(), 'the drill contains every open mistake');
  for (const qid of ids) await L.answer(page, id, 'drill', questions.find((q) => q.id === qid), 'right');
  await drill.locator('[data-drill-done]').waitFor();
  assert.deepEqual((await progress(page)).open, [], 'every open mistake was repaired');
  await checkLayout(page, errors, 'mistakes drill');
  await shot(page, 'drill');
}

async function takeMayExam(page, errors) {
  // Open May on a deterministic exam date, including when this test runs before May.
  await page.evaluate(() => {
    const offset = new Date('2027-05-15T08:00:00').getTime() - Date.now();
    KL.now = () => new Date(Date.now() + offset);
  });
  await page.goto(page.url().replace(/#.*$/, '') + '#/mock/' + examId);
  await page.waitForSelector('[data-view="mock-intro"]');
  await page.click('[data-act="mock-start"]');
  await page.waitForSelector('[data-role="mock-timer"]');
  const plan = await page.evaluate(([examId, wrongKey]) => {
    const M = KL.mockExams;
    const exam = M.get(examId);
    const attempt = M.record(KL.store.active(), examId).current;
    return M.items(exam).map((item, i) => {
      const order = M.order(attempt, i, item.question);
      const right = item.question.options.findIndex((opt) => opt.correct);
      const wrong = item.key === wrongKey;
      return { number: i + 1, index: wrong ? order.findIndex((index) => index !== right) : order.indexOf(right), wrong };
    });
  }, [examId, missedExamQuestion]);
  const missed = plan.filter((item) => item.wrong);
  assert.equal(missed.length, 1, 'the May exam contains ' + missedExamQuestion);
  const field = (number) => page.locator('[data-semester-question="' + number + '"]');
  for (const { number, index } of plan) await field(number).locator('input[type="radio"]').nth(index).check();
  await page.click('[data-act="mock-submit"]');
  await page.waitForSelector('[data-role="mock-result"]:visible');

  assert.equal(await page.locator('.mock-wrong').count(), 1, 'only ' + missedExamQuestion + ' was marked wrong');
  const missedField = field(missed[0].number);
  assert.match(await missedField.getAttribute('class'), /\bmock-wrong\b/);
  const skill = page.locator('[data-role="mock-top-skill"][data-skill="ch-kind"] [data-act="mock-practise-skill"]');
  assert.match(await skill.innerText(), /Luyện phần này/);
  assert.equal(await skill.getAttribute('href'), '#/today/skill/ch-kind');
  await checkLayout(page, errors, 'May exam result');
  await shot(page, 'may-result');

  const review = missedField.locator('[data-act="review-lesson"]');
  assert.equal(await review.getAttribute('href'), '#/lesson/' + id);
  await review.click();
  await page.waitForURL((url) => url.hash === '#/lesson/' + id);
  await L.waitStep(page, 'hook');
  await checkLayout(page, errors, 'lesson opened from May exam');
}

(async () => {
  const { browser, context, page, errors } = await L.open({ viewport });
  try {
    await page.click('[data-act="new-learner"]');
    await page.waitForSelector('[data-view="profile-create"]');
    await page.fill('#learner-name', 'Test Learner Grade 3');
    await page.selectOption('#learner-grade', '3');
    await page.click('[data-view="profile-create"] button[type="submit"]');
    await page.waitForSelector('.home');

    await page.goto(page.url().replace(/#.*$/, '') + '#/subject/toan3');
    const chapter = page.locator('[data-view="subject"][data-course="toan3"] .course-chapter')
      .filter({ hasText: 'Thống kê và xác suất' });
    const card = chapter.locator('[data-lesson="' + id + '"].st-card-available');
    await card.waitFor();
    await chapter.locator('[data-lesson="m3-data-tables"]').waitFor();
    await L.assertNoHScroll(page, 'Toán 3 subject page');
    await card.click();
    await page.waitForURL((url) => url.hash === '#/lesson/' + id);
    await L.waitStep(page, 'hook');

    // runLesson rates each card immediately. Inspect its open back before the rating click.
    const seenCards = new Set();
    const rating = page.locator('.review-stage [data-rate="good"]:visible');
    await page.addLocatorHandler(rating, async () => {
      const cardId = await page.locator('.review-stage [data-card]').getAttribute('data-card');
      await checkLayout(page, errors, 'review ' + cardId);
      seenCards.add(cardId);
    }, { noWaitAfter: true });

    const lesson = await L.runLesson(page, id, {
      wrong,
      explore: async (p) => {
        assert.equal(await p.locator('[data-task]:checked').count(), 0, 'fresh widget tasks');
        await drivers[id](p); // waits for every checkbox before runLesson can advance
        await checkLayout(p, errors, 'explore self');
        await shot(p, 'explore-self');
        await p.locator('[data-role="view"] [data-value="guess"]').click();
      },
      onStep: async (step) => {
        await checkLayout(page, errors, step);
        await shot(page, step);
        if (step !== 'practice') return;

        const pKind = page.locator('.question[data-qid="p-kind"] .q-prompt');
        assert.match(await pKind.innerText(), /bi vàng/, 'the retry asks the yellow-marble variant');
        const before = await progress(page);
        assert.equal(before.status, 'started');
        assert.deepEqual(before.stepsDone, ['hook', 'explore', 'why', 'summary']);
        assert.ok(Object.values(before.answers).every((answer) => answer.done));
        await reload(page);
        await L.waitStep(page, 'practice');
        assert.deepEqual(await progress(page), before, 'reload preserves the step, tasks and all answered questions');
        const visibleAnswers = await page.locator('.step-body .question[data-done="1"]')
          .evaluateAll((questions) => questions.map((q) => q.dataset.qid));
        assert.deepEqual(visibleAnswers.sort(), Object.keys(before.answers).sort());
        await checkLayout(page, errors, 'practice after reload');
      }
    });
    await page.removeLocatorHandler(rating);
    assert.equal(seenCards.size, lesson.steps.review.cards.length, 'checked every flashcard while open');

    // Five scored first-try misses leave 9/14 (64%), below 70%. Since v4 the lesson has 14 scored questions, so four misses passed. Retake through the built-in redo button.
    await page.locator(done + '[data-passed="0"]').waitFor();
    assert.deepEqual((await progress(page)).open.sort(), [...wrong].sort());
    await page.click('[data-act="redo"]');
    for (const step of ['practice', 'apply']) {
      await L.waitStep(page, step);
      for (const q of lesson.steps[step].questions) await L.answer(page, id, step, q, 'right');
      await L.next(page);
    }
    await page.waitForSelector(done + '[data-passed="1"]');

    await reload(page);
    await page.waitForSelector(done + '[data-passed="1"]');
    const completed = await progress(page);
    assert.equal(completed.status, 'done');
    assert.equal(completed.passed, true);
    assert.deepEqual(completed.stepsDone.slice().sort(), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'].sort());
    // The redo answered practice and apply right on the first try, which repairs those mistakes (#115). The why-step
    // check is not part of the redo, so its mistake stays open until the mistakes drill, after a reload too.
    const stillOpen = ['c-kind'];
    assert.deepEqual(completed.open.sort(), stillOpen, 'only the why-step mistake is still queued after the redo and reload');
    await checkLayout(page, errors, 'lesson done after reload');
    await shot(page, 'done');

    await repairMistakes(page, lesson, errors, stillOpen);
    await takeMayExam(page, errors);
    assert.deepEqual(errors, []);
  } finally {
    try {
      await context.close();
    } finally {
      await browser.close();
    }
  }
  console.log('toan3-xac-suat e2e OK (' + viewport + ')');
})().catch((error) => { console.error(error); process.exitCode = 1; });
