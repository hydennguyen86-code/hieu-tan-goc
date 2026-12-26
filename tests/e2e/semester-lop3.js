/* Đề ôn học kỳ 1 lớp 3 (Toán 3, TNXH 3), Toán 6, Toán 8, Toán 9, KHTN 6, KHTN 8, KHTN 9: mở từ trang môn, làm đúng hết, nộp, có điểm và link "Xem lại bài";
 * chữ trong hình ≥ 14 px trên điện thoại 390 px. */
'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');

(async () => {
  const { page, browser, errors } = await L.open({ viewport: 'phone' });
  try {
    await L.pickProfile(page, 'p3');
    const N = { math3: 20, tnxh3: 20, math6: 24, math8: 24, math9: 24, science6: 24, science8: 20, science9: 16 };   // science8: Điện and Cơ thể người are optional; science9: Vật lí only, Hoá and Sinh are optional
    for (const [course, exam, grade] of [['toan3', 'math3', 3], ['tnxh3', 'tnxh3', 3], ['toan6', 'math6', 6], ['vatly6', 'science6', 6], ['toan8', 'math8', 8], ['hoahoc8', 'science8', 8], ['toan9', 'math9', 9], ['vatly9', 'science9', 9]]) {
      if (grade !== await page.evaluate(() => KL.store.active().grade)) {   // grades 6, 8, 9 have no default learner: add one through the real form
        await page.goto(page.url().replace(/#.*$/, '') + '#/');
        await page.click('[data-act="new-learner"]');
        await page.waitForSelector('[data-view="profile-create"]');
        await page.fill('#learner-name', 'Be Lop ' + grade);
        await page.selectOption('#learner-grade', String(grade));
        await page.click('[data-view="profile-create"] button[type="submit"]');
        await page.waitForSelector('.home');
      }
      await page.goto(page.url().replace(/#.*$/, '') + '#/subject/' + course);
      await page.locator('[data-view="semester-entry"][data-exam="' + exam + '"]').click();
      await page.waitForSelector('[data-view="semester-review"][data-exam="' + exam + '"]');
      const rows = page.locator('[data-semester-question]:visible');
      assert.equal(await rows.count(), N[exam], exam + ' rows');
      const small = await page.evaluate(() => Array.from(document.querySelectorAll('.semester svg text')).filter((t) => t.getClientRects().length && !t.closest('.en')).map((t) => {
        const svg = t.ownerSVGElement, r = svg.getBoundingClientRect(), vb = svg.viewBox && svg.viewBox.baseVal;
        return { s: t.textContent.trim(), px: parseFloat(getComputedStyle(t).fontSize) * r.width / ((vb && vb.width) || r.width) };
      }).filter((x) => x.px < 14));
      assert.deepEqual(small, [], exam + ' labels under 14 px');
      const answers = await page.evaluate((key) => (typeof KL.semesterExams[key].groups === 'function' ? KL.semesterExams[key].groups() : KL.semesterExams[key].groups).flatMap((g) => g.items).map(({ question }, i) => {
        const pick = i === 0 ? question.options.find((o) => !o.correct) : question.options.find((o) => o.correct);
        return KL.i18n.strip(pick.text.vi) + (pick.text.vi === pick.text.en ? '' : KL.i18n.strip(pick.text.en));
      }), exam);
      for (let i = 0; i < N[exam]; i++) {   // optional parts stay unticked
        const labels = rows.nth(i).locator('label');
        const at = (await labels.allTextContents()).map((t, k) => (t === answers[i] ? k : -1)).filter((k) => k >= 0);
        assert.equal(at.length, 1, exam + ' question ' + (i + 1) + ' has a unique answer label');
        await labels.nth(at[0]).locator('input').check();
      }
      await page.locator('[data-act="semester-submit"]').click();
      await page.waitForSelector('[data-role="semester-result"]:not([hidden])');
      assert.match(await page.locator('[data-role="semester-result"]').innerText(), new RegExp((N[exam] - 1) + '/' + N[exam]));
      const links = await page.locator('[data-act="review-lesson"]').count();
      assert.ok(links >= 1, exam + ' has review links');
      console.log(exam + ': ' + N[exam] + ' câu, nộp được, ' + links + ' link xem lại, chữ hình ≥ 14 px');
    }
    assert.deepEqual(errors, []);
    console.log('semester-lop3 e2e: OK');
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exit(1); });
