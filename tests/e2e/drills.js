/* Skill drills through the real UI (js/drills.js + the review page), phone 390x844:
 * grade-7 profile -> Toán 7 subject page (then Hoá học 7: 17 sets in drills/hoahoc7-tim-loi-1.js, hoahoc7-uoc-luong-1.js, hoahoc7-ket-hop-1.js, drills/hoahoc7-on-tap.js, hoahoc7-ung-dung-1.js and hoahoc7-hai-buoc-1.js) -> "Luyện kỹ năng" -> each of the 68 sets (10 in drills/toan7-tim-loi-1.js, -2.js, 10 in drills/toan7-uoc-luong-1.js, -2.js, 4 in drills/toan7-ket-hop-3.js, 3 in drills/toan7-ket-hop-2.js, 3 in drills/toan7-ket-hop-1.js, 2 in drills/toan7-hai-buoc-3.js, 5 in drills/toan7-hai-buoc-2.js, 5 in drills/toan7-hai-buoc-1.js, 6 in drills/toan7-ung-dung-1.js … -3.js, 3 in drills/toan7-bo-sung.js, 6 in drills/toan7-skills.js, 4 in drills/toan-ky-nang-them.js, 6 in drills/toan7-on-tap.js, 1 in drills/toan7-dinh-li-do-day.js), Sinh học 7 (53 sets, the newest 9 in drills/sinhhoc7-tim-loi-1.js, -2.js),
 * then Vật lý 7 -> its 27 sets (4 in drills/vatly7-tim-loi-1.js, -2.js, 5 in drills/vatly7-uoc-luong-1.js … -3.js, 1 in drills/vatly7-ket-hop-3.js, 1 in drills/vatly7-ket-hop-2.js, 3 in drills/vatly7-ket-hop-1.js, 1 in drills/vatly7-hai-buoc-2.js, 4 in drills/vatly7-hai-buoc-1.js, vatly7-on-tap.js, vatly7-ung-dung-1.js, -2.js),
 * then the grade-3 profile -> Toán 3 -> its 65 sets (toan3-tim-loi-2, toan3-tim-loi-1, toan3-uoc-luong-2, toan3-uoc-luong-1, toan3-ket-hop-3, toan3-ket-hop-2, toan3-ket-hop-1, toan3-hai-buoc-3, toan3-hai-buoc-2, toan3-hai-buoc-1, toan3-ung-dung-1 … -3, toan3-bo-sung, toan-ky-nang-them, toan3-on-cuoi-nam, toan3-bang-so-lieu, toan3-hoc-ki-1), then TNXH 3 -> its 101 sets (tnxh3-tim-loi-4, tnxh3-tim-loi-3, tnxh3-tim-loi-2, tnxh3-tim-loi-1, 19 in drills/tnxh3-uoc-luong-1.js … -4.js, 2 in drills/tnxh3-ket-hop-4.js, 5 in drills/tnxh3-ket-hop-3.js, 5 in drills/tnxh3-ket-hop-2.js, 5 in drills/tnxh3-ket-hop-1.js, 12 in drills/tnxh3-hai-buoc-1.js, -2.js and -3.js, 15 picture sets, 9 in drills/tnxh3-bo-sung-1.js … -3.js, 10 in drills/tnxh3-ung-dung-1.js … -5.js)
 * (drills/tnxh3-on-tap.js: picture answers, and the classify / order picture games solved through the UI): one wrong answer, the rest right,
 * submit, score and per-question explanation shown, "Xem lại bài" opens the lesson; the subject tab stays on the course.
 * and a grade-8 learner made through the form -> Toán 8 -> its 37 sets (drills/toan8-dai-so-1.js, drills/toan8-hinh-1.js, drills/toan8-dai-so.js, drills/toan8-hinh-xac-suat.js, drills/toan8-bai-moi.js, toan8-hai-buoc-1.js … -4.js, toan8-ket-hop-1.js, -2.js), Hoá học 8 -> 5 sets (drills/hoa8-on-tap.js), Vật lí 8 -> 6 sets (drills/vatly8-on-tap.js), Sinh học 8 -> 11 sets (drills/sinh8-co-the.js, drills/sinh8-moi-truong.js), and a grade-9 learner -> Toán 9 -> 12 sets (drills/toan9-hoc-ki-1.js, drills/toan9-hoc-ki-2.js), a grade-6 learner -> Toán 6 -> 31 sets (drills/toan6-hoc-ki-1.js, drills/toan6-hoc-ki-2.js, toan6-ung-dung-1.js, -2.js, toan6-hai-buoc-1.js, -2.js, toan6-ket-hop-1.js, -2.js), then Sinh, Vật lí, Hoá 6 (drills/sinh6-on-tap.js, sinhhoc6-hai-buoc-1.js, sinhhoc6-ket-hop-1.js, vatly6-on-tap.js, vatly6-hai-buoc-1.js, vatly6-ket-hop-1.js, hoa6-on-tap.js, hoahoc6-hai-buoc-1.js, hoahoc6-ket-hop-1.js), then Sinh, Vật lí, Hoá 9 (drills/sinh9-on-tap.js, vatly9-on-tap.js, hoa9-on-tap.js), then a grade-4 and a grade-5 learner -> Toán, Khoa học (drills/toan4-on-tap.js, toan4-hai-buoc-1.js, toan4-ket-hop-1.js, khoahoc4-on-tap.js, khoahoc4-hai-buoc-1.js, khoahoc4-ket-hop-1.js, toan5-on-tap.js, toan5-hai-buoc-1.js, toan5-ket-hop-1.js, khoahoc5-on-tap.js, khoahoc5-ket-hop-1.js), then a grade-1 and a grade-2 learner (toan1/tnxh1/toan2/tnxh2-on-tap.js, -ung-dung-1.js, toan2/tnxh2-hai-buoc-1.js) with a loudspeaker on every question and answer.
 * Run: node tests/e2e/drills.js
 */
'use strict';
const assert = require('assert');
const L = require('./lib');

(async () => {
  const s = await L.open({ viewport: 'phone' });
  const page = s.page;
  let current = null;
  for (const [profile, course, total] of [['p7', 'toan7', 68], ['p7', 'sinhhoc7', 53], ['p7', 'hoahoc7', 17], ['p7', 'vatly7', 30], ['p3', 'toan3', 65], ['p3', 'tnxh3', 101], ['g8', 'toan8', 65], ['g8', 'hoahoc8', 5], ['g8', 'vatly8', 6], ['g8', 'sinhhoc8', 11], ['g9', 'toan9', 12], ['g6', 'toan6', 49], ['g6', 'sinhhoc6', 30], ['g6', 'vatly6', 30], ['g6', 'hoahoc6', 16], ['g9', 'sinhhoc9', 4], ['g9', 'vatly9', 6], ['g9', 'hoahoc9', 5], ['g4', 'toan4', 62], ['g4', 'khoahoc4', 43], ['g5', 'toan5', 54], ['g5', 'khoahoc5', 38], ['g1', 'toan1', 46], ['g1', 'tnxh1', 41], ['g2', 'toan2', 46], ['g2', 'tnxh2', 28]]) {
  if (profile !== current) {
    if (current) await page.click('[data-act="switch-profile"]');
    if (/^g\d$/.test(profile)) {   // grades 1, 2, 4, 5, 6, 8 and 9 have no default learner: add one through the real form
      await page.click('[data-act="new-learner"]');
      await page.waitForSelector('[data-view="profile-create"]');
      await page.fill('#learner-name', 'Be Lop ' + profile[1]);
      await page.selectOption('#learner-grade', profile[1]);
      await page.click('[data-view="profile-create"] button[type="submit"]');
      await page.waitForSelector('.home');
    } else await L.pickProfile(page, profile);
    current = profile;
  }
  const sets = await page.evaluate((c) => KL.drillSets[c].map((id) => ({ id, n: 0 })), course);  // n is read after the set opens: sets load lazily (B6), groups are empty before
  assert.equal(sets.length, total, course + ' drill sets');
  for (let k = 0; k < sets.length; k++) {
    const set = sets[k];
    await page.click('[data-subject-tab="' + course + '"]');
    await page.waitForSelector('[data-view="subject"][data-course="' + course + '"] [data-role="course-drills"]');
    await L.assertNoHScroll(page, course + ' subject page');
    if (k === 0) await L.shot(page, 'drills-01-subject-' + course + '-phone');
    const link = page.locator('[data-act="open-drill"][data-exam="' + set.id + '"]');
    await link.scrollIntoViewIfNeeded(); await link.click();
    await page.waitForSelector('[data-view="semester-review"][data-exam="' + set.id + '"]');
    set.n = await page.evaluate((id) => KL.semesterExams[id].groups.reduce((a, g) => a + g.items.length, 0), set.id);
    assert.ok(set.n > 0, set.id + ' has questions once opened');
    assert.equal(await page.getAttribute('[data-subject-tab="' + course + '"]', 'aria-current'), 'page', 'the ' + course + ' tab stays marked on a drill page');
    const qs = page.locator('[data-semester-question]');
    assert.equal(await qs.count(), set.n, set.id + ' question count');
    // answer the first question wrong, the rest right. On-screen index of the correct option of each question (exact text match; options are shuffled on screen)
    const rightAt = await page.evaluate((id) => {
      const items = KL.semesterExams[id].groups.flatMap((g) => g.items);
      return Array.from(document.querySelectorAll('[data-semester-question]')).map((f, i) => {
        const shown = Array.from(f.querySelectorAll('label.semester-option')).map((l) => { const c = l.cloneNode(true); c.querySelectorAll('svg').forEach((x) => x.remove()); return c.textContent.trim(); });   // words only: a picture answer may hold a number of its own
        const ok = items[i].question.options.find((o) => o.correct).text;
        const hits = shown.map((t, j) => (t === ok.vi || t === ok.vi + ok.en || t === (ok.vi + ' ' + ok.en) ? j : -1)).filter((j) => j >= 0);
        return hits.length === 1 ? hits[0] : -1;
      });
    }, set.id);
    for (let i = 0; i < set.n; i++) {
      const labels = qs.nth(i).locator('label.semester-option');
      let pick = rightAt[i];
      assert.ok(pick >= 0, set.id + ' q' + (i + 1) + ': exactly one option on screen is the correct one');
      const count = await labels.count();
      if (i === 0) pick = (pick + 1) % count;
      await labels.nth(pick).locator('input').check();
    }
    await L.assertNoHScroll(page, set.id);
    const early = profile === 'g1' || profile === 'g2';   // grades 1–2: every question and every answer can be read aloud; other grades have no loudspeaker
    assert.equal(await page.locator('[data-semester-question] [data-act="speak-q"]').count(), early ? set.n : 0, set.id + ' question loudspeakers');
    assert.equal(await page.locator('[data-semester-question] [data-act="speak-opt"]').count(), early ? await page.locator('[data-semester-question] label.semester-option').count() : 0, set.id + ' answer loudspeakers');
    if (early) await L.shot(page, 'drills-04-early-' + set.id + '-phone');
    if (early) {   // the loudspeakers read the question with its answers, or one answer, and never change the choice
      const heard = await page.evaluate((id) => {
        const field = document.querySelector('[data-semester-question]'), before = Array.from(field.querySelectorAll('input')).map((x) => x.checked), say = KL.speak.say, got = [];
        KL.speak.say = (what) => { got.push([].concat(what).map((b) => b.vi)); };
        field.querySelector('[data-act="speak-q"]').click(); field.querySelector('[data-act="speak-opt"]').click();
        KL.speak.say = say;
        const q = KL.semesterExams[id].groups[0].items[0].question;
        return { got, same: Array.from(field.querySelectorAll('input')).every((x, i) => x.checked === before[i]), prompt: q.prompt.vi, options: q.options.map((o) => o.text.vi).sort() };
      }, set.id);
      assert.equal(heard.got.length, 2); assert.equal(heard.got[0][0], heard.prompt);
      assert.deepEqual(heard.got[0].slice(1).sort(), heard.options); assert.ok(heard.options.includes(heard.got[1][0])); assert.ok(heard.same, 'a loudspeaker never answers');
    }
    if (profile === 'g8') {   // figure text stays readable on the phone
      const small = await page.evaluate(() => Array.from(document.querySelectorAll('[data-semester-question] svg[viewBox] text')).filter((x) => x.getClientRects().length).map((x) => {
        const svg = x.ownerSVGElement; return { s: x.textContent.trim(), px: parseFloat(getComputedStyle(x).fontSize) * svg.getBoundingClientRect().width / svg.viewBox.baseVal.width };
      }).filter((x) => x.px < 14));
      assert.deepEqual(small, [], set.id + ' figure text under 14 px');
    }
    const games = await page.evaluate((id) => KL.semesterExams[id].games.map((g) => ({ id: g.id, type: g.type, buckets: g.items.map((it) => it.bucket || null) })), set.id);
    for (const g of games) {   // picture games: solve each through the UI, then it marks itself done
      const box = page.locator('[data-game="' + g.id + '"]');
      await box.scrollIntoViewIfNeeded();
      if (g.type === 'classify') {
        for (let i = 0; i < g.buckets.length; i++) {
          await box.locator('.cl-pool [data-item="' + i + '"]').click();
          await box.locator('[data-bucket="' + g.buckets[i] + '"]').click();
        }
      } else {
        for (let guard = 0; guard < 40; guard++) {   // bubble the cards into order with the up buttons
          const order = await box.locator('.order-item').evaluateAll((els) => els.map((e) => +e.getAttribute('data-item')));
          const at = order.findIndex((v, i) => i > 0 && v < order[i - 1]);
          if (at < 0) break;
          await box.locator('.order-item').nth(at).locator('[data-move="up"]').click();
        }
      }
      if (k === 0 && g === games[0]) await L.shot(page, 'drills-03-game-' + course + '-phone');
      await box.locator('[data-act="check"]').click();
      await page.waitForSelector('[data-game="' + g.id + '"] .question[data-done="1"]');
    }
    if (games.length) console.log(set.id + ': ' + games.length + ' picture game(s) solved');
    if (k === 0 && course === 'tnxh3') await L.shot(page, 'drills-04-pictures-' + course + '-phone');
    await page.click('[data-act="semester-submit"]');
    await page.waitForSelector('[data-role="semester-result"]:not([hidden])');
    const score = await page.textContent('[data-role="semester-result"] h2');
    assert.ok(score.indexOf((set.n - 1) + '/' + set.n) >= 0, set.id + ' score ' + score);
    const first = qs.nth(0).locator('.semester-feedback');
    assert.ok(await first.locator('.semester-why').count(), set.id + ': why the chosen option is wrong');
    const back = first.locator('[data-act="review-lesson"]');
    assert.ok(await back.count(), set.id + ': link back to the lesson');
    if (k === 0) await L.shot(page, 'drills-02-result-' + course + '-phone');
    const lesson = await back.getAttribute('data-lesson');
    await back.click();
    await page.waitForFunction((x) => location.hash.indexOf('#/lesson/' + x) === 0, lesson);
    console.log(set.id + ': ' + score.trim() + ', review link -> ' + lesson);
    await page.goto(page.url().split('#')[0] + '#/home'); await page.waitForSelector('.home');
  }
  }
  assert.deepEqual(s.errors, [], 'console errors');
  await s.browser.close();
  console.log('drills e2e OK');
})().catch((e) => { console.error('DRILLS E2E FAILED:', e); process.exit(1); });
