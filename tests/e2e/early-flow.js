/* The owner's check list for the grade-1 lessons (two samples, PR #28, and Toán 1 đợt 2), step by step, as a child would do it:
 *   open the lesson from the HOME page -> tap a loudspeaker to hear an answer -> "Nghe lại" -> "Tắt tiếng" (silent)
 *   and back on -> a WRONG answer (the explanation is read) -> "Thử lại" and the right answer -> reload the page in the
 *   middle of the lesson (progress kept) -> finish -> reload again (the lesson stays done).
 * Two ways to run:
 *   node tests/e2e/early-flow.js                      fake speech engine (checks WHAT was read; Chromium)
 *   BROWSER=webkit node tests/e2e/early-flow.js       same on WebKit (Safari's engine)
 *   REAL=1 CHROME_PATH=".../Google Chrome" node tests/e2e/early-flow.js   the device's real voice (checks that the
 *                                                     voice really started and finished; a person judges how it sounds)
 */
'use strict';
const assert = require('assert');
const path = require('path');
const L = require('./lib');
const E = require('./early');

const REAL = !!process.env.REAL;
// In unlock order (m1-compare and m1-part-whole need m1-numbers-10, m1-add-sub-10 needs m1-part-whole; the grade-2
// lessons after m2-add-sub-20 need it). LESSONS=a,b to pick; GRADES=1 or 2 to run one grade. Each grade has its own learner.
const ALL = { 1: ['m1-numbers-10', 's1-senses', 's1-sky', 's1-plants-animals', 's1-road-safety', 's1-family-home', 's1-school', 's1-healthy-body', 's1-community', 's1-weather', 's1-body-parts', 'm1-make-shapes', 's1-senses-care', 'm1-compare', 'm1-part-whole', 'm1-add-sub-10', 'm1-shapes', 'm1-numbers-100', 'm1-add-sub-100', 'm1-clock-week', 'm1-length-cm', 'm1-position', 'm1-solids', 'm1-word-problems'], 2: ['m2-add-sub-20', 'm2-points-lines', 'm2-times-parts', 'm2-estimate-tens', 'm2-left-to-right', 'm2-number-line', 'm2-sum-parts', 'm2-more-less', 'm2-kg-litre', 'm2-add-sub-100', 'm2-times-2-5', 'm2-numbers-1000', 'm2-clock', 'm2-lengths', 'm2-lines-solids', 'm2-pictograph', 'm2-chance', 'm2-add-sub-1000', 'm2-money', 's2-habitats', 's2-seasons', 's2-floods-landslides', 's2-bones-muscles', 's2-breathing', 's2-family-work', 's2-traffic-signs', 's2-urinary', 's2-shopping', 's2-home-safety', 's2-school-events', 's2-habitat-care', 's2-transport'] };
const GRADES = (process.env.GRADES || '1,2').split(',').map(Number);
const PICK = process.env.LESSONS ? process.env.LESSONS.split(',') : null;

async function heardSince(page, n) {   // fake: texts read to the end since log index n; real: [] (see waitVoice)
  return REAL ? [] : page.evaluate((k) => window.__TTS.log.slice(k).filter((x) => x.done).map((x) => x.text), n);
}
async function logLen(page) { return REAL ? 0 : page.evaluate(() => window.__TTS.log.length); }
/** After a tap that should speak: the voice starts and ends by itself ("end"). */
async function waitVoice(page, what) {
  await page.waitForFunction(() => KL.speak.speaking(), null, { timeout: 5000 }).catch(() => {});
  await page.waitForFunction(() => !KL.speak.speaking(), null, { timeout: 60000 });
  const r = await page.evaluate(() => KL.speak.lastReason());
  assert.equal(r, 'end', what + ': the reading ended with "' + r + '"');
}

async function oneLesson(page, id, out) {
  const lesson = await page.evaluate(async (x) => { await KL.loader.ensureLesson(x); return JSON.parse(JSON.stringify(KL.lessons[x])); }, id);
  const hk = lesson.steps.hook;
  const say = (bi) => bi.vi.replace(/\*\*/g, '');

  // 1. the child opens the lesson from the home page (the lesson link on the subject card)
  await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/home');
  await page.waitForSelector('.home');
  let n = await logLen(page);
  await page.locator('.home a[href="#/lesson/' + id + '"]').first().click();   // the lesson link on its subject card
  await L.waitStep(page, 'hook');
  await page.waitForFunction(() => KL.speak.status() !== 'no-voice', null, { timeout: 5000 }).catch(() => {});
  await E.listen(page);
  if (!REAL) assert.ok((await heardSince(page, n)).join(' ').indexOf(say(hk.prompt).slice(0, 14)) >= 0, id + ': the first screen read itself after the tap');
  out.push(id + ': mở bài từ trang chủ, bước 1 tự đọc');

  // 2. tap a small loudspeaker: that answer is read
  n = await logLen(page);
  await page.click('.step-body [data-act="speak-opt"] >> nth=1');
  if (REAL) await waitVoice(page, 'speaker of answer 2'); else { await E.listen(page); assert.ok((await heardSince(page, n)).join(' ').indexOf(say(hk.options[1].text)) >= 0, 'answer 2 was read'); }
  out.push(id + ': chạm loa cạnh đáp án, nghe đúng đáp án đó');

  // 3. "Nghe lại"
  n = await logLen(page);
  await page.click('[data-act="speak-again"]');
  if (REAL) await waitVoice(page, 'Nghe lại'); else { await E.listen(page); assert.ok((await heardSince(page, n)).join(' ').indexOf(say(hk.prompt).slice(0, 14)) >= 0, 'Listen again read the question'); }
  out.push(id + ': Nghe lại đọc lại câu hỏi');

  // 4. "Tắt tiếng": silent, the answers still work; then sound back on
  await page.click('[data-act="sound-toggle"]');
  assert.equal(await page.getAttribute('[data-role="speak-note"]', 'data-state'), 'muted');
  assert.ok(await page.isDisabled('[data-act="speak-again"]'), 'muted: Listen again is off');
  n = await logLen(page);
  await page.click('.step-body [data-act="speak-opt"] >> nth=0');
  await page.waitForTimeout(300);
  assert.equal(await page.evaluate(() => KL.speak.speaking()), false, 'muted: silent');
  if (!REAL) assert.equal((await logLen(page)) - n, 0, 'muted: nothing reached the engine');
  await page.click('.step-body[data-step="hook"] .opt[data-opt="' + (hk.answer || 0) + '"]');
  await page.click('[data-act="sound-toggle"]');
  assert.notEqual(await page.getAttribute('[data-role="speak-note"]', 'data-state'), 'muted');
  out.push(id + ': Tắt tiếng thì im, vẫn chọn được; bật lại được');
  await L.next(page);

  // explore (the widget ticks the tasks itself)
  await L.waitStep(page, 'explore');
  await E.listen(page);
  await E.explore(page, id);
  await L.next(page);

  // 5 + 6. a WRONG answer at the first check: the explanation is read, "Thử lại", then the right answer
  await L.waitStep(page, 'why');
  let wrongDone = false;
  for (let guard = 0; guard < 60; guard++) {
    await E.listen(page);
    const more = page.locator('[data-act="chain-next"]:visible');
    if (await more.count()) { await more.first().click(); continue; }
    const qid = await page.evaluate(() => { const el = [...document.querySelectorAll('.step-body .question[data-done="0"]')].find((e) => e.offsetParent !== null); return el ? el.getAttribute('data-qid') : null; });
    if (!qid) break;
    const q = lesson.steps.why.blocks.find((b) => b.type === 'check' && b.question.id === qid).question;
    const box = page.locator('.step-body .question[data-qid="' + qid + '"]');
    if (!wrongDone) {
      const wrong = q.options.findIndex((o) => !o.correct);
      n = await logLen(page);
      for (let i = 0; i < 6 && !(await box.locator('[data-analysis]').count()); i++) {   // a too-quick tap is not marked: tap again
        await E.listen(page); await page.waitForTimeout(200);
        await box.locator('.opt[data-opt="' + wrong + '"]').click();
      }
      await box.locator('[data-analysis]').waitFor();
      if (REAL) await waitVoice(page, 'explanation of the wrong answer');
      else { await E.listen(page); assert.ok((await heardSince(page, n)).join(' ').indexOf(say(q.options[wrong].feedback).slice(0, 14)) >= 0, 'the explanation of the wrong answer was read'); }
      await E.retryAfterWrong(page, box);   // grade 1: "Thử lại"; grade 2: the read-aloud gate, then try again
      out.push(id + ((await page.getAttribute('html', 'data-grade')) === '1' ? ': trả lời sai, nghe lời giải thích, bấm Thử lại' : ': trả lời sai, nghe lời giải thích, qua câu hỏi "vì sao sai" (có loa), làm lại'));
      wrongDone = true;
    }
    await E.answerEarly(page, box, q, false);
    if (wrongDone && !out.some((x) => x.indexOf(id + ': làm lại') === 0)) out.push(id + ': làm lại, chọn đúng; lần đầu sai vẫn được ghi (không tính điểm)');
  }
  await L.next(page);
  await L.waitStep(page, 'summary');
  await L.next(page);

  // 7. reload in the middle of practice: the step and the answered question are kept
  await L.waitStep(page, 'practice');
  const pq = lesson.steps.practice.questions;
  await E.answerEarly(page, page.locator('.q-wrap[data-q-index="0"] .question'), pq[0], false);
  await page.reload(); await page.waitForSelector('html[data-ready="1"]');
  await L.waitStep(page, 'practice');
  assert.ok(await page.locator('.q-wrap[data-q-index="1"]').isVisible(), 'after reload: the next unanswered question is on screen');
  const kept = await page.evaluate((x) => { const p = KL.store.active(); const r = p.lessons[x]; return { steps: r.stepsDone, first: r.answers }; }, id);
  assert.ok(['hook', 'explore', 'why', 'summary'].every((s) => kept.steps.indexOf(s) >= 0), 'after reload: steps 1–4 stay done');
  assert.ok(kept.first[pq[0].id] && kept.first[pq[0].id].done, 'after reload: question 1 stays answered');
  out.push(id + ': tải lại trang giữa bước 5, vẫn ở đúng bước và câu đã làm');

  for (let i = 1; i < pq.length; i++) {
    const wrap = page.locator('.q-wrap[data-q-index="' + i + '"]');
    await E.answerEarly(page, wrap.locator('.question'), pq[i], false);
    if (i < pq.length - 1) await wrap.locator('[data-act="q-next"]').click();
  }
  await L.next(page);
  await L.waitStep(page, 'apply');
  const aq = lesson.steps.apply.questions;
  for (let i = 0; i < aq.length; i++) {
    const wrap = page.locator('.q-wrap[data-q-index="' + i + '"]');
    await E.answerEarly(page, wrap.locator('.question'), aq[i], false);
    if (i < aq.length - 1) await wrap.locator('[data-act="q-next"]').click();
  }
  await L.next(page);
  await L.waitStep(page, 'review');
  for (let i = 0; i < lesson.steps.review.cards.length; i++) {
    await page.click('.review-stage [data-act="flip"]');
    await page.click('.review-stage [data-rate="good"]');
  }
  await page.waitForSelector('[data-cards-done="1"]');
  await L.next(page);
  await page.waitForSelector('[data-view="lesson-done"]');

  // 8. reload after finishing: still done, with the score
  await page.reload(); await page.waitForSelector('html[data-ready="1"]');
  const fin = await page.evaluate((x) => { const r = KL.store.active().lessons[x]; return { status: r.status, passed: r.passed, best: r.best }; }, id);
  assert.equal(fin.status, 'done'); assert.ok(fin.passed, id + ' passed');
  out.push(id + ': xong 7 bước, tải lại vẫn "đã xong" (điểm ' + Math.round(fin.best * 100) + '%)');
}

async function main() {
  const out = [];
  const { browser, context, page, errors } = await L.open({ timeScale: 0.02, context: { viewport: { width: 820, height: 1180 } } });
  if (!REAL) await context.addInitScript(E.fakeSpeech, 'sound');
  await page.reload(); await page.waitForSelector('html[data-ready="1"]');
  E.setPace(150);
  try {
    for (const g of GRADES) {
      const ids = ALL[g].filter((x) => !PICK || PICK.indexOf(x) >= 0);
      if (!ids.length) continue;
      if (g !== GRADES[0]) { await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/'); await page.waitForSelector('[data-act="new-learner"]'); }
      await E.createLearner(page, g);
      out.push('— lớp ' + g + ' —');
      for (const id of ids) await oneLesson(page, id, out);
    }
    if (errors.length) throw new Error(errors.join('\n'));
    console.log((REAL ? 'REAL voice, ' : 'fake voice, ') + (process.env.CHROME_PATH ? 'Chrome ' : (process.env.BROWSER || 'chromium') + ' ') + (await browser.version()) + '\n' + out.map((x) => '  ok  ' + x).join('\n'));
  } catch (e) {
    console.log(out.map((x) => '  ok  ' + x).join('\n'));
    console.error('FAIL', e.message.split('\n').slice(0, 4).join(' | '));
    process.exitCode = 1;
  } finally { await browser.close(); }
}
main();
