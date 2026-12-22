/* Toán 3 · Các số đến 100 000 and Cộng, trừ trong phạm vi 100 000, in the real UI (file://), on a 390 px phone.
 * A FAKE grade-3 learner is created through the form. The script opens the Toán 3 subject page, sees the new lesson locked,
 * finishes its prerequisite, opens the new lesson FROM THE SUBJECT PAGE, taps every widget control for real (no checkbox
 * ticking: the explore tasks must tick themselves), answers some questions wrong first (gate, retry on a variant), finishes all
 * 7 steps, reloads to check the progress was saved, then repairs the mistakes in the "Lỗi hay sai" drill.
 * Checks per step: no horizontal scroll, Vietnamese labels inside pictures ≥ 14 px, no console errors. No real child data.
 *   node tests/e2e/toan3-100000.js
 *   # without Playwright browsers: PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node tests/e2e/toan3-100000.js
 * Screenshots go to $SHOTS (default docs/screenshots, git-ignored).
 */
'use strict';
const path = require('path');
const L = require('./lib');

async function check(cond, msg) { if (!cond) throw new Error(msg); }
const tap = async (page, sel) => { await page.locator(sel).first().scrollIntoViewIfNeeded(); await page.click(sel); };
const ticked = (page) => page.$$eval('[data-task]', (cs) => cs.filter((c) => c.checked).map((c) => c.getAttribute('data-task')));

/* ---------- widget drivers: real taps only ---------- */
async function exploreNumbers(page) {
  const w = '[data-role="cards-pane"]';
  await tap(page, '[data-role="place"] button[data-value="thousands"]');
  for (let i = 0; i < 10; i++) await tap(page, w + ' [data-role="plus"]');
  await check(await page.isEnabled(w + ' [data-role="trade-up"]'), '10 thousand cards: trade-up should be enabled');
  await tap(page, w + ' [data-role="plus"]');   // an 11th card is refused with a message
  await check(/đã có 10 thẻ/.test(await page.textContent(w + ' [data-role="msg"]')), 'the 11th card should be refused');
  await tap(page, w + ' [data-role="trade-up"]');
  await check((await page.textContent(w + ' [data-role="number"]')).replace(/\s/g, '') === '10000', '10 thousands traded: still 10 000');
  await L.shot(page, 'toan3-100000-widget-cards');
  // build 30 050 from 0
  await tap(page, w + ' [data-role="preset"] button[data-value="0"]');
  await tap(page, '[data-role="place"] button[data-value="tenThousands"]');
  for (let i = 0; i < 3; i++) await tap(page, w + ' [data-role="plus"]');
  await tap(page, '[data-role="place"] button[data-value="tens"]');
  for (let i = 0; i < 5; i++) await tap(page, w + ' [data-role="plus"]');
  await check(/ba mươi nghìn không trăm năm mươi/.test(await page.textContent(w + ' [data-role="read"]')), '30 050 reading');
  // 99 999 + 1 -> four trades -> 100 000
  await tap(page, w + ' [data-role="preset"] button[data-value="99999"]');
  await tap(page, '[data-role="place"] button[data-value="ones"]');
  await tap(page, w + ' [data-role="plus"]');
  for (let i = 0; i < 4; i++) await tap(page, w + ' [data-role="trade-up"]');
  await check((await page.textContent(w + ' [data-role="number"]')).replace(/\s/g, '') === '100000', '99 999 + 1 = 100 000');
  // review of PR #26: 42 357, take away 4 hundreds -> "break a 1 000 first"; break it -> "done, now take one away"
  // (never "trade 10 hundreds back for 1 000", which would undo what the child just did); then the take-away works
  await tap(page, w + ' [data-role="preset"] button[data-value="42357"]');
  await tap(page, '[data-role="place"] button[data-value="hundreds"]');
  for (let i = 0; i < 4; i++) await tap(page, w + ' [data-role="minus"]');
  await check(/hết thẻ rồi.*Đổi 1 thẻ 1 000 lấy 10 thẻ 100|hết thẻ rồi.*đổi 1 thẻ 1 000 lấy 10 thẻ 100/.test(await page.textContent(w + ' [data-role="msg"]')), 'no hundreds left: break a 1 000 card first');
  await tap(page, '[data-role="place"] button[data-value="thousands"]');
  await tap(page, w + ' [data-role="trade-down"]');
  const broke = await page.textContent(w + ' [data-role="msg"]');
  await check(/Đổi xong! 1 thẻ 1 000 thành 10 thẻ 100/.test(broke) && /bớt thẻ 100 được rồi/.test(broke), 'after the break the widget says it is done: ' + broke);
  await check(!/Đổi 10 thẻ 100 lấy 1 thẻ 1 000/.test(broke), 'after the break the widget must not ask to trade back: ' + broke);
  await check((await page.getAttribute('[data-role="place"] button[data-value="hundreds"]', 'aria-pressed')) === 'true', 'the hundreds are chosen after the break');
  await tap(page, w + ' [data-role="minus"]');
  await check((await page.textContent(w + ' [data-role="number"]')).replace(/\s/g, '') === '41957', '42 057 − 100 = 41 957');
  // the same at 100 000: break one 10 000 card
  await tap(page, w + ' [data-role="preset"] button[data-value="99999"]');
  await tap(page, '[data-role="place"] button[data-value="ones"]');
  await tap(page, w + ' [data-role="plus"]');
  for (let i = 0; i < 4; i++) await tap(page, w + ' [data-role="trade-up"]');
  await tap(page, '[data-role="place"] button[data-value="tenThousands"]');
  await tap(page, w + ' [data-role="trade-down"]');
  await check(/Đổi xong! 1 thẻ 10 000 thành 10 thẻ 1 000/.test(await page.textContent(w + ' [data-role="msg"]')), 'break a 10 000 card of 100 000');
  // compare
  await tap(page, '[data-role="view"] button[data-value="compare"]');
  await tap(page, '[data-role="pair"] button[data-value="0"]');
  for (let i = 0; i < 6 && await page.isEnabled('[data-role="cmp-step"]'); i++) await tap(page, '[data-role="cmp-step"]');
  await check(/67\s409\s<\s67\s490/.test(await page.textContent('[data-role="cmp-number"]')), 'compare result 67 409 < 67 490');
  await L.shot(page, 'toan3-100000-widget-compare');
  // rounding
  await tap(page, '[data-role="view"] button[data-value="round"]');
  await tap(page, '[data-role="round-preset"] button[data-value="46700"]');
  await tap(page, '[data-role="to"] button[data-value="10000"]');
  await tap(page, '[data-role="round"]');
  await check(/50\s000/.test(await page.textContent('[data-role="round-number"]')), '46 700 -> 50 000');
  await L.shot(page, 'toan3-100000-widget-round');
}

async function exploreOps(page) {
  const out = async () => (await page.textContent('[data-role="calc-pane"] [data-role="out"]')).replace(/\s+/g, ' ');
  // 47 386 + 25 748 step by step: four carries
  for (let i = 0; i < 8 && await page.isEnabled('[data-role="step"]'); i++) await tap(page, '[data-role="step"]');
  await check(/73 134/.test((await out()).replace(/\u00a0/g, ' ')), '47 386 + 25 748 = 73 134, got ' + await out());
  await tap(page, '[data-role="check"]');
  await check(/Thử lại: 73 134 − 25 748 = 47 386/.test(await page.textContent('[data-role="calc-pane"] [data-role="msg"]')), 'check line for the sum');
  await L.shot(page, 'toan3-100000-widget-add');
  // a digit wheel changes the number and starts the calculation again
  await tap(page, '[data-role="a-up-0"]');
  await check(/47 387/.test((await out()).replace(/\u00a0/g, ' ')), 'wheel: 47 386 -> 47 387');
  // 50 000 − 18 735: a 0 on top in four places
  await tap(page, '[data-role="op"] button[data-value="-"]');
  await tap(page, '[data-role="all"]');
  await check(/50 000 − 18 735 = 31 265/.test((await out()).replace(/\u00a0/g, ' ')), '50 000 − 18 735 = 31 265, got ' + await out());
  await L.shot(page, 'toan3-100000-widget-sub');
  // "Con tự làm": the child writes each digit; wrong digits are named (forgot the carry, wrote 13, swapped the digits)
  const pad = async (d) => tap(page, '[data-role="pad"] button[data-digit="' + d + '"]');
  const oops = async () => page.getAttribute('[data-role="calc-pane"] [data-role="msg"] [data-oops]', 'data-oops');
  await tap(page, '[data-role="op"] button[data-value="+"]');
  await tap(page, '[data-role="who"] button[data-value="self"]');
  await check(!(await page.isVisible('[data-role="step"]')), 'self mode hides "Next step"');
  const ringed = async () => page.getAttribute('[data-role="calc"] rect.band[stroke]', 'data-col');
  await check((await ringed()) === '0', 'self mode rings the ones, the column being asked');
  await pad(4);                                                     // ones 6 + 8 = 14: write 4
  await check((await ringed()) === '1', 'after the ones, the ring moves to the tens (asked next), got ' + await ringed());
  await pad(2);                                                     // tens 8 + 4 = 12 without the carried 1
  await check((await oops()) === 'forgot-carry' && /quên cộng 1 đã nhớ/.test(await page.textContent('[data-role="calc-pane"] [data-role="msg"]')), 'forgot carry is named');
  await pad(1);                                                     // the tens digit of 13
  await check((await oops()) === 'wrote-tens', 'writing the tens digit of 13 is named');
  for (const d of [3, 1, 3]) await pad(d);
  await check(!(await page.$('[data-role="pad"] button[data-digit="10"]')), 'last column 4 + 2 + 1: no 10 on the pad');
  await pad(7);                                                     // 73 134
  await check(/73 134/.test((await out()).replace(/\u00a0/g, ' ')), 'self mode: 73 134 written by the child');
  await L.shot(page, 'toan3-100000-widget-self-add');
  // 64 999 + 35 001: the last column writes 10; the 10 button is there because 6 + 3 + 1 can reach 10, and one digit alone is named
  await tap(page, '[data-role="example"] button[data-value="3"]');
  for (const d of [0, 0, 0, 0]) await pad(d);
  await check(!!(await page.$('[data-role="pad"] button[data-digit="10"]')), 'last column 6 + 3 (+ 1): the pad offers 10');
  await pad(0);
  await check((await oops()) === 'whole-last', 'writing only 0 in the last column is named');
  await pad(10);
  await check(/100 000/.test((await out()).replace(/\u00a0/g, ' ')), 'self mode: 64 999 + 35 001 = 100 000');
  await tap(page, '[data-role="op"] button[data-value="-"]');       // 50 000 − 18 735
  await pad(5);
  await pad(4);                                                     // tens: 4 − 0 instead of 10 − 4
  await check((await oops()) === 'reversed' && /lấy số dưới trừ số trên/.test(await page.textContent('[data-role="calc-pane"] [data-role="msg"]')), 'reversed digits are named');
  await pad(7);                                                     // 10 − 3: forgot to add the carried 1 to the 3
  await check((await oops()) === 'forgot-carry', 'forgetting the +1 below is named');
  for (const d of [6, 2, 1, 3]) await pad(d);                       // 31 265
  await check(/31 265/.test((await out()).replace(/\u00a0/g, ' ')), 'self mode: 31 265 written by the child');
  // a four-digit number under a five-digit one: the machine says where it goes
  await tap(page, '[data-role="who"] button[data-value="machine"]');
  await tap(page, '[data-role="op"] button[data-value="+"]');
  await tap(page, '[data-role="example"] button[data-value="2"]');
  await check(/4 120 có ít chữ số hơn nên lùi sang phải/.test((await page.textContent('[data-role="calc-pane"] [data-role="msg"]')).replace(/\u00a0/g, ' ')), 'misalignment hint for 52 345 + 4 120');
  // choose the operation: a wrong pick first on the tricky "more than" problem
  await tap(page, '[data-role="view"] button[data-value="story"]');
  await tap(page, '[data-role="story"] button[data-value="tricky"]');
  await tap(page, '[data-role="pick-plus"]');
  await check(/Chưa đúng/.test(await page.textContent('[data-role="story-msg"]')), 'a wrong pick is explained');
  await tap(page, '[data-role="pick-minus"]');
  await check(/30 000 − 8 000 = 22 000/.test((await page.textContent('[data-role="story-out"]')).replace(/\u00a0/g, ' ')), 'tricky story answer');
  for (const [id, op] of [['join', 'plus'], ['take', 'minus']]) {
    await tap(page, '[data-role="story"] button[data-value="' + id + '"]');
    await tap(page, '[data-role="pick-' + op + '"]');
  }
  await L.shot(page, 'toan3-100000-widget-story');
}

const LESSONS = [
  { id: 'm3-numbers-100000', prereq: 'm3-numbers-10000', explore: exploreNumbers,
    tasks: ['trade', 'build-30050', 'hundred-thousand', 'compare', 'round-46700'],
    wrong: ['c-trade', 'p-expand', 'p-round-sort', 'a-crowd'], variant: { q: 'p-expand', text: '60 000 + 3 000 + 70' } },
  { id: 'm3-ops-100000', prereq: ['m3-numbers-10000', 'm3-numbers-100000', 'm3-ops-10000'], explore: exploreOps,
    tasks: ['add', 'check', 'sub-zero', 'self', 'story'],
    wrong: ['c-zero', 'p-sub-error', 'p-choose-sort', 'a-tickets'], variant: { q: 'p-sub-error', text: '70 400 − 28 150' } }
];
if (process.env.ONLY) LESSONS.splice(0, LESSONS.length, ...LESSONS.filter((x) => x.id === process.env.ONLY));

(async () => {
  const VIEW = process.env.VIEWPORT || 'phone';   // VIEWPORT=desktop runs the same script at 1280 × 800
  const { browser, page, errors } = await L.open({ viewport: VIEW });
  await page.click('[data-act="new-learner"]');
  await page.waitForSelector('[data-view="profile-create"]');
  await page.fill('#learner-name', 'Be Thu Lop 3');
  await page.selectOption('#learner-grade', '3');
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
  const done = new Set();
  for (const cfg of LESSONS) {
    // 1. the Toán 3 subject page lists the lesson; locked until its prerequisites are passed
    await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/subject/toan3');
    await page.waitForSelector('[data-view="subject"][data-course="toan3"] [data-lesson="' + cfg.id + '"]');
    const todo = [].concat(cfg.prereq || []).filter((pre) => !done.has(pre));
    if (todo.length) {
      await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/lesson/' + cfg.id + '/hook');
      await page.waitForSelector('[data-view="lesson-locked"]');
    }
    for (const pre of todo) {
      await L.runLesson(page, pre, {});
      done.add(pre);
      console.log('prerequisite ' + pre + ' done');
    }
    await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/subject/toan3');
    await page.click('[data-view="subject"] [data-lesson="' + cfg.id + '"]');
    await page.waitForSelector('.step-body[data-step="hook"]');
    await L.assertNoHScroll(page, cfg.id + ' opened from the subject page');
    // 2. all 7 steps, real widget taps, some answers wrong first
    await L.runLesson(page, cfg.id, {
      wrong: cfg.wrong,
      explore: async (p) => {
        await cfg.explore(p);
        const got = await ticked(p);
        await check(cfg.tasks.every((t) => got.includes(t)), cfg.id + ': explore tasks should tick themselves from real taps, got ' + got.join(', '));
      },
      onStep: async (step) => {
        await L.assertNoHScroll(page, cfg.id + ' ' + step);
        const small = await page.$$eval('.step-body svg text:not(.en)', (ts) => ts.map((t) => ({ s: t.textContent.trim(), h: t.getBoundingClientRect().height })));
        const bad = small.filter((t) => t.h > 0 && t.s && t.h < 14 && VIEW === 'phone').map((t) => t.s + ' ' + t.h.toFixed(1) + 'px');
        await check(!bad.length, cfg.id + ' ' + step + ': labels under 14px: ' + bad.join(', '));
        if (step === 'practice' && cfg.variant) {
          const box = page.locator('.question[data-qid="' + cfg.variant.q + '"]');
          await check((await box.textContent()).includes(cfg.variant.text), cfg.id + ': the retry after a wrong answer should show the variant "' + cfg.variant.text + '"');
        }
        await L.shot(page, 'toan3-100000-' + cfg.id + '-' + step);
      }
    });
    done.add(cfg.id);
    // 3. progress survives a reload
    await page.reload();
    await page.waitForSelector('html[data-ready="1"]');
    const rec = await page.evaluate((x) => { const p = KL.store.active(); const r = p.lessons[x]; return { status: r && r.status, passed: r && r.passed, open: p.mistakes.filter((m) => m.lesson === x && !m.fixed && !m.fast).map((m) => m.q) }; }, cfg.id);
    await check(rec.status === 'done' && rec.passed, cfg.id + ' should be saved as done and passed: ' + JSON.stringify(rec));
    const want = cfg.wrong.filter((q) => !q.startsWith('c-'));
    await check(want.every((q) => rec.open.includes(q)), cfg.id + ': wrong answers should wait in "Lỗi hay sai": ' + rec.open.join(', '));
    // 4. "Lỗi hay sai": the drill repairs them
    await page.click('[data-nav="mistakes"]');
    await page.waitForSelector('[data-view="mistakes"] [data-mistake="' + cfg.id + ':' + want[0] + '"]');
    await L.assertNoHScroll(page, cfg.id + ' mistakes');
    await page.click('[data-lesson="' + cfg.id + '"] [data-act="drill"]');
    await page.waitForSelector('[data-view="drill"] .question');
    const lesson = await page.evaluate(async (x) => { await KL.loader.ensureLesson(x); return JSON.parse(JSON.stringify(KL.lessons[x])); }, cfg.id);
    const all = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(lesson.steps.practice.questions, lesson.steps.apply.questions);
    for (let guard = 0; guard < 20 && !(await page.locator('[data-drill-done]').count()); guard++) {
      const qid = await page.locator('[data-view="drill"] .question:not([data-done="1"])').first().getAttribute('data-qid');
      await L.answer(page, cfg.id, 'drill', all.find((q) => q.id === qid), 'right');
    }
    await page.waitForSelector('[data-drill-done]');
    await L.shot(page, 'toan3-100000-' + cfg.id + '-drill');
    const left = await page.evaluate((x) => KL.store.active().mistakes.filter((m) => m.lesson === x && !m.fixed && !m.fast).length, cfg.id);
    await check(left === 0, cfg.id + ': ' + left + ' mistakes still open after the drill');
    console.log(cfg.id + ': opened from Toán 3, widget tapped, 7 steps, saved, mistakes repaired');
  }
  await check(!errors.length, 'errors: ' + errors.join(' | '));
  await browser.close();
  console.log('toan3-100000 e2e OK');
})().catch((e) => { console.error(e); process.exit(1); });
