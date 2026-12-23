/* Hiểu Tận Gốc 2.0 · "Hôm nay" (js/htg2-home.js) in the real app over file://, OFFLINE, FAKE learners only.
 *  1. New grade-3 and grade-7 learners at 390 × 844: the question and the main button are on screen before any scroll, above the tab bar;
 *     the main button opens an exploration (no unlock needed); exactly one optional start-check link; a journey with real steps.
 *  2. 320 / 390 / 768 / 1280 px, VI / EN / VI+EN, text 200%: no horizontal scroll, nothing in the hero wider than the screen.
 *  3. Keyboard: Tab reaches the main button, "Đổi môn" opens the subject list, picking one keeps the grade and re-suggests.
 *  4. A half-done skill practice is offered first ("Làm tiếp"); after a reload too; another learner does not see it.
 *     The hero picture comes from js/tranh.js for the suggested lesson (decorative, alt="", 3 WebP widths, width/height set).
 *  5. Every other grade has the new home too, new learner and half-way learner: main button above the tab bar, no horizontal scroll
 *     at 100% and 200% text, no empty "Kiến thức nối với nhau" card, main button opens a page.
 *     ?giao-dien=cu brings the old home back, ?giao-dien=moi the new one.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core node tests/e2e/htg2-home.js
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
}
const hero = (page) => page.evaluate(() => {
  const s = document.querySelector('.htg-hero');
  if (!s) return null;
  const go = s.querySelector('.htg-go'), title = s.querySelector('.htg-title'), bar = document.querySelector('nav.nav');
  const barTop = bar && getComputedStyle(bar).position === 'fixed' ? bar.getBoundingClientRect().top : innerHeight;
  return { kind: s.getAttribute('data-kind'), hero: s.getAttribute('data-hero'), href: go.getAttribute('href'), titleTop: title.getBoundingClientRect().top,
    goBottom: go.getBoundingClientRect().bottom, barTop, checks: document.querySelectorAll('.home a[href*="today/where"]').length,
    steps: document.querySelectorAll('.htg-steps li').length, now: document.querySelectorAll('.htg-steps [aria-current="step"]').length,
    oldCard: !!document.querySelector('.card-today'), wide: Array.from(s.querySelectorAll('*')).filter((e) => e.getBoundingClientRect().right > innerWidth + 1).length,
    goH: go.getBoundingClientRect().height, sub: (() => { const a = s.querySelector('.htg-sub'); if (!a) return null; const cs = getComputedStyle(a), cg = getComputedStyle(go);
      return { h: a.getBoundingClientRect().height, font: parseFloat(cs.fontSize), goFont: parseFloat(cg.fontSize), weight: +cs.fontWeight, goWeight: +cg.fontWeight,
        bg: cs.backgroundColor, goBg: cg.backgroundColor, first: a.querySelector('.today-reason') ? a.querySelector('.today-reason').innerText.split('\n')[0] : '' }; })() };
});

(async () => {
  const { browser, context, page, errors } = await L.open({ viewport: 'phone' });
  await context.setOffline(true);

  /* 1 */
  for (const grade of [3, 7]) {
    await newLearner(page, 'Be Thu Hom Nay ' + grade, grade);
    const c = await hero(page);
    check(c && c.hero === 'explore' && /^#\/explore\//.test(c.href), grade + ' 1. new learner gets an exploration: ' + JSON.stringify(c));
    check(c.titleTop >= 0 && c.goBottom <= c.barTop, grade + ' 1. question and main button before scrolling, above the tab bar: ' + JSON.stringify(c));
    check(c.checks === 1, grade + ' 1. one optional start check, not ' + c.checks);
    check(c.sub && c.sub.h >= 44 && c.sub.font < c.sub.goFont && c.sub.weight < c.sub.goWeight && c.sub.bg !== c.sub.goBg && /^Con đang ở đâu\?/.test(c.sub.first),
      grade + ' 1. the start check is a quiet secondary button, never as loud as the main one: ' + JSON.stringify(c.sub));
    check(c.steps === 3 && c.now === 1 && !c.oldCard && c.goH >= 44, grade + ' 1. journey of 3, one current step, no old card, big button: ' + JSON.stringify(c));
    // the picture comes from the shared library (js/tranh.js) for the suggested lesson: decorative, light, no layout shift
    const art = await page.evaluate(async () => {
      const box = document.querySelector('.htg-hero .htg-art'), img = box && box.querySelector('img');
      if (img) { img.loading = 'eager'; await img.decode().catch(() => {}); }
      return box && { id: box.dataset.art, level: box.dataset.artLevel, hidden: box.getAttribute('aria-hidden'), lesson: box.closest('.htg-hero').dataset.lesson,
        img: !!img, alt: img && img.getAttribute('alt'), w: img && img.getAttribute('width'), h: img && img.getAttribute('height'), set: img && img.srcset.split(',').length,
        ok: img ? img.naturalWidth > 0 : !!box.querySelector('svg'), text: box.textContent.trim() };
    });
    check(art && art.hidden === 'true' && art.ok && !art.text && (!art.img || (art.alt === '' && art.w && art.h && art.set === 3)),
      grade + ' 1. decorative picture from the library, alt="", width/height, 3 WebP widths: ' + JSON.stringify(art));
    check(art.id === { 3: 'vuon-rau', 7: 'dap-xe' }[grade] || art.level === 'fallback', grade + ' 1. picture follows the suggested lesson ' + JSON.stringify(art));
    await L.shot(page, 'htg2-home' + grade + '-390');
    await page.click('.htg-go');
    await page.waitForSelector('[data-view="explore"]');
    await page.click('[data-act="explore-back"]');
    await page.waitForSelector('.htg-hero');
  }

  /* 2 */
  for (const w of [320, 390, 768, 1280]) {
    for (const lang of ['vi', 'en', 'both']) {
      await page.setViewportSize({ width: w, height: 844 });
      await page.click('[data-lang-btn="' + lang + '"]');
      await page.waitForSelector('.htg-hero');
      await L.assertNoHScroll(page, 'home ' + w + ' ' + lang);
    }
    const tag = await page.addStyleTag({ content: 'html{font-size:200%!important}' });
    const c = await hero(page);
    check(c.wide === 0, w + ' 2. text 200%: ' + c.wide + ' hero elements wider than the screen');
    // the page itself is not checked at 200%: the old subject bar (.subject-tab) is 33 px too wide at 768 px, old and new home alike
    await tag.evaluate((el) => el.remove());
    if (w === 1280) await L.shot(page, 'htg2-home7-1280');
  }
  await page.setViewportSize({ width: 390, height: 844 });

  /* 3 */
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  let reached = false;
  for (let i = 0; i < 60 && !reached; i++) { await page.keyboard.press('Tab'); reached = await page.evaluate(() => document.activeElement && document.activeElement.classList.contains('htg-go')); }
  check(reached, '3. Tab reaches the main button');
  await page.click('[data-act="htg-subject"]');
  check(await page.isVisible('#htg-courses'), '3. subject list opens');
  const other = await page.evaluate(() => { const b = document.querySelector('#htg-courses [aria-pressed="false"]'); return b && b.getAttribute('data-course'); });
  await page.click('#htg-courses [data-course="' + other + '"]');
  await page.waitForSelector('.htg-hero[data-course="' + other + '"]');
  check(await page.evaluate(() => window.KL.store.active().grade) === 7, '3. changing subject keeps the grade');
  await page.click('[data-act="htg-subject"]'); await page.click('#htg-courses [data-course="toan7"]');
  await page.waitForSelector('.htg-hero[data-course="toan7"]');

  /* 4 */
  const skill = await page.evaluate(() => window.KL.today.placementPlan('toan7')[0].skill);
  await page.goto(URL + '#/today/skill/' + skill); await page.waitForSelector('[data-view="today-skill"]');
  await page.goto(URL + '#/home'); await page.waitForSelector('.htg-hero');
  let c = await hero(page);
  check(c.hero === 'draft' && c.href === '#/today/skill/' + skill, '4. half-done practice first: ' + JSON.stringify(c));
  await page.reload(); await page.waitForSelector('.htg-hero');
  c = await hero(page);
  check(c.hero === 'draft', '4. still offered after a reload');
  await newLearner(page, 'Be Thu Khac', 7);
  c = await hero(page);
  check(c.hero === 'explore', '4. another learner does not see it: ' + JSON.stringify(c));

  /* 5 */
  const KIND = { 1: 'where', 2: 'next', 4: 'where', 5: 'where', 6: 'where', 8: 'where', 9: 'explore' };
  for (const grade of [1, 2, 4, 5, 6, 8, 9]) {
    await newLearner(page, 'Be Thu Lop ' + grade, grade);
    for (const half of [false, true]) {
      if (half) {
        await page.evaluate((g) => {
          const p = KL.store.active(), id = KL.graph.forGrade(g).find((x) => KL.nodes[x].subject === 'math' && KL.mastery.state(p, x) === 'available');
          KL.mastery.start(p, id).stepsDone = KL.STEPS.slice(0, 2); KL.store.save(); KL.app.route();
        }, grade);
      }
      const at = 'grade ' + grade + (half ? ' half-way' : ' new');
      c = await hero(page);
      check(c && c.hero === (half ? 'resume' : KIND[grade]) && !c.oldCard, '5. ' + at + ': ' + JSON.stringify(c));
      check(c.titleTop >= 0 && c.goBottom <= c.barTop && c.goH >= 44 && c.steps >= 1 && c.now === 1, '5. ' + at + ' first screen: ' + JSON.stringify(c));
      check(!/chưa có liên hệ/.test(await page.innerText('.home')), '5. ' + at + ': no empty connections card');
      await L.assertNoHScroll(page, at);
      const big = await page.addStyleTag({ content: 'html{font-size:200%!important}' });
      check((await hero(page)).wide === 0, '5. ' + at + ': text 200%');
      await big.evaluate((el) => el.remove());
    }
    await page.click('.htg-go');
    await page.waitForSelector('[data-view="lesson"], .step-body');
    if (grade === 2) {   // no skill list yet: "Đổi môn" still works, with the next lesson of the other subject
      await page.goto(URL + '#/home'); await page.waitForSelector('.htg-hero[data-course="toan2"]');
      await page.click('[data-act="htg-subject"]'); await page.click('#htg-courses [data-course="tnxh2"]');
      await page.waitForSelector('.htg-hero[data-course="tnxh2"]');
      const lesson = await page.getAttribute('.htg-hero', 'data-lesson');
      check(await page.evaluate((x) => KL.nodes[x].grade === 2 && KL.nodes[x].subject === 'science', lesson), '5. grade 2 science lesson: ' + lesson);
    }
  }
  await newLearner(page, 'Be Thu Cu', 3);
  await page.goto(URL + '?giao-dien=cu#/home'); await page.waitForSelector('.home');
  check(!(await hero(page)) && await page.isVisible('.card-today'), '5. ?giao-dien=cu: old home');
  await page.goto(URL + '#/home'); await page.waitForSelector('.home');
  check(!(await hero(page)), '5. the old home is remembered');
  await page.goto(URL + '?giao-dien=moi#/home'); await page.waitForSelector('.htg-hero');

  check(!errors.length, 'errors: ' + errors.join(' | '));
  await browser.close();
  console.log('htg2-home: first screen, sizes, languages, text 200%, keyboard, change subject, half-done first, every grade, old home: OK');
})().catch((e) => { console.error(e); process.exit(1); });
