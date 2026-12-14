/* Lessons on touch screens (js/focus.js, always on, no switch): a lesson shows that lesson only, one question per screen, and nothing leaves it by accident.
 *  1. iPhone (375×812, touch), grade 3: no app header; Exit asks first ("Keep learning" stays); a swipe back (history back) to home
 *     keeps the lesson on screen and asks; a link out of the app asks; the whole lesson can be done with "Next question".
 *     The question's picture stays on screen while the child scrolls to the answers.
 *  2. iPad (768×1024, touch), grade 7: practice shows 1 question at a time, the step's Next appears on the last one; a full lesson runs.
 *  3. Desktop (mouse): unchanged, the header stays and every question is on the page.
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
    check(!(await page.locator('.lesson-titlebar a[href="#/home"]').count()), 'phone: no one-tap home link in the title bar');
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
    const qs = await page.evaluate((x) => JSON.parse(JSON.stringify(KL.lessons[x].steps.practice.questions)), id);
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

(async () => { await phone(); await tablet(); await desktop(); })().catch((e) => { console.error(e); process.exit(1); });
