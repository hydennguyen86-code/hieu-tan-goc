/* Hiểu Tận Gốc 2.0 PR C in the real app over file://, OFFLINE, FAKE learners only.
 *  1. "Kiến thức nối với nhau" on Today: one skill in focus (the one the hero is about), at most 2 branches from js/skill-graph.js,
 *     each with a kind in words ("Cần học trước" / "Liên hệ giúp hiểu" / "Dùng tiếp cho"), status in words and a symbol.
 *  2. Tap (keyboard) a skill: details with one way on; "Đóng" puts the focus back on that same skill. The map link opens the map.
 *  3. 320 px with text 200 %: nothing wider than the screen. VI / EN / VI+EN.
 *  4. Parents page: the lab a child finished shows under that child only (guess, new questions, re-check booked).
 *     4b. Two activities of one lesson are read under their own ids, in either order, after a reload, per child; a re-check
 *     booked by one is shown on the other as the skill's, never as its own.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core node tests/e2e/htg2-map.js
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

(async () => {
  const { browser, context, page, errors } = await L.open({ viewport: 'phone' });
  await context.setOffline(true);
  for (const [grade, skill] of [[7, 'pq-direct'], [3, 'pa-area']]) {
    await newLearner(page, 'Be Thu Ban Do ' + grade, grade);
    /* 1 */
    const c = await page.evaluate(() => {
      const k = document.querySelector('.htg-know');
      return k && { skill: k.getAttribute('data-skill'), branches: k.querySelectorAll('.htg-branch').length,
        kinds: Array.from(k.querySelectorAll('.htg-branch .htg-kind')).map((x) => x.innerText.split('\n')[0]),
        status: Array.from(k.querySelectorAll('.htg-status')).every((x) => x.querySelector('.htg-status-icon') && x.innerText.trim().length > 3) };
    });
    check(c && c.skill === skill, grade + ' 1. focus on the hero skill: ' + JSON.stringify(c));
    check(c.branches >= 1 && c.branches <= 2 && c.kinds.every((k) => /Cần học trước|Liên hệ giúp hiểu|Dùng tiếp cho/.test(k)) && c.status, grade + ' 1. branches: ' + JSON.stringify(c));
    // map7-v1 style: the lesson's picture behind the chain is decoration; real life hangs off the skill itself (parallel to "used next")
    const m = await page.evaluate(() => {
      const k = document.querySelector('.htg-know'), img = k.querySelector('.htg-chain .htg-art img'), ap = k.querySelector('.htg-apply-row a');
      const focus = k.querySelector('.htg-focus'), after = k.querySelector('.htg-row[data-side="after"]');
      return { alt: img && img.getAttribute('alt'), hidden: img && img.closest('.htg-art').getAttribute('aria-hidden'), apply: ap && ap.getAttribute('href'),
        applyAfterFocus: !!(ap && focus && (focus.compareDocumentPosition(ap) & Node.DOCUMENT_POSITION_FOLLOWING)),
        parallel: after ? !!after.querySelector('.htg-apply-row') : null, cross: !!k.querySelector('[data-act="map-cross"]') };
    });
    check(m.alt === '' && m.hidden === 'true' && m.applyAfterFocus && /^#\/explore\//.test(m.apply) && m.parallel !== false, grade + ' 1. chain, picture, real life: ' + JSON.stringify(m));
    check(m.cross === (grade === 7), grade + ' 1. cross-subject branch only where one has grounds: ' + JSON.stringify(m));
    if (grade === 7) {
      check(await page.isHidden('#htg-cross'), '7 1. cross-subject branches folded first');
      await page.click('[data-act="map-cross"]');
      // by skill id, not by count or position (Codex 18/12): the graph may hold more grounded cross-subject links than the lab
      const x = await page.evaluate(() => {
        const items = Array.from(document.querySelectorAll('#htg-cross .htg-cross')).map((li) => ({ id: li.getAttribute('data-skill'), text: li.innerText.replace(/\s+/g, ' ') }));
        const sk = document.querySelector('.htg-know').getAttribute('data-skill'), lab = window.KL.labs.get(window.KL.today.skill(sk).lesson);
        const want = window.KL.htg2.crossOf(sk, lab).map((c) => ({ id: c.other, why: window.KL.htg2.firstSentence(c.why).vi }));
        return { items, want };
      });
      const ids = x.items.map((i) => i.id), byId = (id) => x.items.find((i) => i.id === id);
      check(new Set(ids).size === ids.length, '7 1. no cross-subject skill twice: ' + ids);
      check(ids.slice().sort().join() === x.want.map((w) => w.id).sort().join(), '7 1. every grounded cross-subject link shown, nothing else: ' + ids + ' / ' + x.want.map((w) => w.id));
      check(x.want.every((w) => byId(w.id) && byId(w.id).text.includes(w.why) && /Liên môn · /.test(byId(w.id).text)), '7 1. each with its own reason: ' + JSON.stringify(x.items));
      const speed = byId('p7-speed-calc');
      check(speed && /Liên môn · Vật lý 7/.test(speed.text) && /s = v × t/.test(speed.text), '7 1. Physics 7 speed: s = v × t: ' + JSON.stringify(speed));
      // the motor/electromagnet ratio link (Vật lý 7, added with the lab batches) when the graph has it: its reason, with the condition of the model
      const et = x.want.find((w) => w.id === 'p7-et-ratio');
      if (et) check(byId('p7-et-ratio') && byId('p7-et-ratio').text.includes(et.why), '7 1. p7-et-ratio with its reason: ' + JSON.stringify(byId('p7-et-ratio')));
      check(await page.getAttribute('[data-act="map-cross"]', 'aria-expanded') === 'true', '7 1. expander says it is open');
    }
    /* 2 */
    const sel = '.htg-branch .htg-node';
    await page.focus(sel); await page.keyboard.press('Enter');
    await page.waitForSelector('.htg-detail:not([hidden]) [data-act^="map-"]');
    check(await page.getAttribute(sel, 'aria-expanded') === 'true', grade + ' 2. expanded');
    await page.click('[data-act="map-close"]');
    const back = await page.evaluate((s) => document.activeElement === document.querySelector(s), sel);
    check(back && await page.isHidden('.htg-detail'), grade + ' 2. focus back on the same skill');
    /* 3 */
    for (const lang of ['en', 'both', 'vi']) { await page.click('[data-lang-btn="' + lang + '"]'); await page.waitForSelector('.htg-know'); }
    await page.setViewportSize({ width: 320, height: 800 });
    const tag = await page.addStyleTag({ content: 'html{font-size:200%!important}' });
    const wide = await page.evaluate(() => Array.from(document.querySelectorAll('.htg-know *')).filter((e) => e.getBoundingClientRect().right > innerWidth + 1).length);
    check(wide === 0, grade + ' 3. 320 px, text 200%: ' + wide + ' too wide');
    await tag.evaluate((x) => x.remove());
    await page.setViewportSize({ width: 390, height: 844 });
    if (grade === 3) await L.shot(page, 'htg2-know3-390');
    await page.click('[data-act="map-open"]');
    await page.waitForFunction(() => /^#\/map\//.test(location.hash) && document.querySelector('#view').children.length);
    await page.goto(URL + '#/home'); await page.waitForSelector('.htg-know');
  }
  /* 4: the grade-3 learner finishes the lab, the grade-7 learner did nothing */
  const kid3 = await page.evaluate(() => window.KL.store.active().id);
  await page.goto(URL + '#/explore/m3-perimeter-area'); await page.waitForSelector('[data-lab]');
  await page.click('[data-predict="0"]'); await page.click('[data-inc="w"]');
  await page.click('[data-answer="xp-pa-tiles:0"]'); await page.click('[data-answer="xp-pa-why:0"]');
  await page.waitForSelector('[data-lab-done="solo"]');
  await L.enterParent(page);
  await page.waitForSelector('[data-parent-labs="' + kid3 + '"]');
  const rep = await page.evaluate(() => Array.from(document.querySelectorAll('[data-parent-labs]')).map((x) => x.getAttribute('data-parent-labs') + ' ' + x.innerText.replace(/\s+/g, ' ')));
  check(rep.length === 1 && /đoán .*Vườn A rộng hơn/.test(rep[0]) && /tự làm đúng ngay 2 câu mới/.test(rep[0]) && /hẹn hỏi lại câu khác/.test(rep[0]), '4. parents page: ' + JSON.stringify(rep));
  /* 4b · two activities of one lesson (try-it lab + "Con thử làm thầy cô", Codex 18/12): each is read under its own id.
   *  The second activity here is a copy of the lab with its own id and question ids, played through KL.labs.answer. */
  const twin = () => page.evaluate(() => { const K = window.KL, b = K.labs.get('m3-perimeter-area');
    if (!K.labs.get('tc-e2e-pa')) K.labs.define(Object.assign({}, b, { id: 'tc-e2e-pa', kind: 'teacher', transfer: b.transfer.map((q) => Object.assign({}, q, { id: q.id + '-tc' })) })); });
  const play = (id, hint) => page.evaluate(([id, hint]) => { const K = window.KL, p = K.store.active(), lab = K.labs.get(id), s = K.labs.state(p, id);
    s.predict = 0; lab.transfer.forEach((q, k) => { if (hint && k === 0) K.labs.answer(p, id, q.id, (q.correct + 1) % q.options.length); K.labs.answer(p, id, q.id, q.correct); });
    K.store.save(); return p.id; }, [id, hint]);
  const report = async (pid) => { await page.goto(URL + '#/home'); await page.waitForSelector('.home'); await twin(); await L.enterParent(page);
    await page.waitForSelector('[data-view="parent"]');
    return page.evaluate((pid) => Object.fromEntries(Array.from(document.querySelectorAll('[data-parent-labs="' + pid + '"] [data-lab-report]')).map((li) => [li.getAttribute('data-lab-report'), li.innerText.replace(/\s+/g, ' ')])), pid); };
  // A · only the teacher activity, after a hint: its row alone, no row borrowed from the lab
  await newLearner(page, 'Be Chi Thay Co', 3); await twin();
  const a = await play('tc-e2e-pa', true);
  let r = await report(a);
  check(Object.keys(r).join() === 'tc-e2e-pa' && /Con thử làm thầy cô/.test(r['tc-e2e-pa']) && /sau gợi ý/.test(r['tc-e2e-pa']) && /^(?!.*kỹ năng này).*hẹn hỏi lại câu khác/.test(r['tc-e2e-pa']), '4b A. teacher activity only: ' + JSON.stringify(r));
  // B · then the lab, on its own: two rows; the re-check was booked by the teacher activity, so the lab says it is the skill's
  await page.goto(URL + '#/home'); await twin(); await play('m3-perimeter-area', false);
  r = await report(a);
  check(Object.keys(r).sort().join() === 'm3-perimeter-area,tc-e2e-pa' && /tự làm đúng ngay 2 câu mới/.test(r['m3-perimeter-area']) && /kỹ năng này đã hẹn hỏi lại/.test(r['m3-perimeter-area'])
    && /sau gợi ý/.test(r['tc-e2e-pa']) && !/kỹ năng này/.test(r['tc-e2e-pa']), '4b B. both, teacher first: ' + JSON.stringify(r));
  // C · the other order on another child: the lab owns the re-check, the teacher activity shows it as the skill's
  await newLearner(page, 'Be Chi Bai Truoc', 3); await twin();
  const c = await play('m3-perimeter-area', false); await play('tc-e2e-pa', false);
  r = await report(c);
  check(/^(?!.*kỹ năng này).*hẹn hỏi lại câu khác/.test(r['m3-perimeter-area']) && /tự làm đúng ngay 3 câu mới|tự làm đúng ngay 2 câu mới/.test(r['tc-e2e-pa']) && /kỹ năng này đã hẹn hỏi lại/.test(r['tc-e2e-pa']), '4b C. both, lab first: ' + JSON.stringify(r));
  // D · reload: the same rows come back; E · the first child is untouched by the second
  await page.reload(); r = await report(c);
  check(Object.keys(r).sort().join() === 'm3-perimeter-area,tc-e2e-pa', '4b D. after a reload: ' + JSON.stringify(r));
  const ra = await page.evaluate((pid) => Array.from(document.querySelectorAll('[data-parent-labs="' + pid + '"] [data-lab-report]')).map((li) => li.getAttribute('data-lab-report')).sort().join(), a);
  check(ra === 'm3-perimeter-area,tc-e2e-pa', '4b E. each child keeps their own rows: ' + ra);
  check(!errors.length, 'errors: ' + errors.join(' | '));
  await browser.close();
  console.log('htg2-map: focus skill and 2 branches with kinds and status in words, keyboard and focus return, 320 px at 200 %, parents page per child: OK');
})().catch((e) => { console.error(e); process.exit(1); });
