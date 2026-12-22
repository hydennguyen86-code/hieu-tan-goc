'use strict';
/* Toán 7 in hosted family mode (serve-learning.py --family, real server, FAKE learners and PINs), phone 390x844:
 *  1. The 6 skill drills (#22 sets, opened from the Toán 7 subject page by #30): one wrong answer, submit, the
 *     wrong option is explained and "Xem lại bài" opens the lesson. drills/*.js must be served by the server.
 *  2. "Hôm nay học gì?" (#24) with a NEW Toán 7 lesson (#22, skills added by #30): one practice question wrong
 *     -> the card names that question's skill -> the drill fixes it -> a follow-up question is booked.
 *  3. Reload, then a second device signs in: the lesson, the fixed mistake and the follow-up came through the server.
 *   node tests/e2e/toan7-family.js [--lesson=m7-powers]
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const L = require('./lib');

const site = 'https://family.test';
const PINS = 'Kali | 7 | 1111\nBố mẹ | bố mẹ | 9999\n';
const LESSON = ((process.argv.find((a) => a.startsWith('--lesson=')) || '').split('=')[1]) || 'm7-powers';

function freePort(from, to) {
  const net = require('net');
  const tryPort = (p) => new Promise((resolve) => {
    const srv = net.createServer().once('error', () => resolve(false)).once('listening', () => srv.close(() => resolve(true)));
    srv.listen(p, '127.0.0.1');
  });
  return (async () => { for (let p = from; p <= to; p++) if (await tryPort(p)) return String(p); throw new Error('No free port in ' + from + '–' + to); })();
}

async function main() {
  const qa = path.join(os.homedir(), 'smartlearn-qa');
  // a test server left over from an earlier run may still hold 8942: take the first free port of 8942–8949
  const port = process.env.FAMILY_TEST_PORT || await freePort(8942, 8949);
  fs.mkdirSync(qa, { recursive: true });
  const dir = fs.mkdtempSync(path.join(qa, 'kl-t7-'));
  const pinFile = path.join(dir, 'MA-PIN.txt');
  fs.writeFileSync(pinFile, PINS);
  const server = spawn('python3', ['-B', path.join(L.ROOT, 'serve-learning.py'), '--port', port, '--public-origin', site,
    '--gold-config', path.join(dir, 'gold-relay.json'), '--ai-config', path.join(dir, 'ai-providers.json'),
    '--family', '--pin-file', pinFile, '--key-file', path.join(dir, 'API-KEY.txt'), '--state-dir', path.join(dir, 'state')]);
  let log = '', browser;
  server.stderr.on('data', (d) => { log += d; });
  try {
    const origin = await new Promise((resolve, reject) => {
      server.once('exit', (code) => reject(new Error('Test server exited: ' + code + ' ' + log)));
      server.stdout.on('data', (data) => { const m = data.toString().match(/http:\/\/127\.0\.0\.1:\d+/); if (m) resolve(m[0]); });
    });
    browser = await L.browserType().launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
    const missing = [];
    async function device(viewport) {
      const context = await browser.newContext({ viewport });
      await context.addInitScript(() => { window.__KL_TIME_SCALE = 0.01; });
      await context.route(site + '/**', async (route) => {
        const request = route.request(), target = new URL(request.url()), headers = await request.allHeaders();
        if (request.method() !== 'GET') headers.origin = site;
        const response = await L.forward(origin + target.pathname + target.search, { method: request.method(), headers, body: request.postData() ?? undefined });
        if (response.status === 404) missing.push(target.pathname);
        await route.fulfill({ status: response.status, contentType: response.headers.get('content-type') || undefined, body: Buffer.from(await response.arrayBuffer()) });
      });
      const page = await context.newPage();
      // lib.js helpers (runLesson) open file://<repo>/index.html#...: send them to the family site instead
      const goto = page.goto.bind(page), local = 'file://' + path.join(L.ROOT, 'index.html');
      page.goto = (u, o) => goto(u.indexOf(local) === 0 ? site + '/' + u.slice(local.length) : u, o);
      page.errors = [];
      page.on('pageerror', (e) => page.errors.push(e.message));
      await page.goto(site + '/');
      await page.waitForSelector('html[data-ready="1"]');
      return page;
    }
    async function signIn(page) {
      await page.click('[data-profile="p7"]');
      await page.fill('[data-role="family-pin"]', '1111');
      await page.click('[data-act="family-pin-go"]');
      await page.waitForSelector('.home');
    }
    const home = async (page) => { await page.evaluate(() => { location.hash = '#/home'; }); await page.waitForSelector('.home'); };
    const synced = (page) => page.waitForResponse((r) => r.url().endsWith('/api/progress/p7') && r.request().method() === 'PUT' && r.status() === 200);

    const phone = await device({ width: 390, height: 844 });
    await signIn(phone);

    /* 1. the six drills */
    // later batches register more sets after these six (js/drills.js and others); this flow checks the original six
    const all = await phone.evaluate(() => KL.drillSets.toan7.length);
    assert.ok(all >= 6, 'at least six Toán 7 drill sets, found ' + all);
    const sets = await phone.evaluate(() => KL.drillSets.toan7.slice(0, 6).map((id) => ({ id, n: 0 })));  // n is read after the set opens (lazy-loaded sets)
    for (const set of sets) {
      await phone.click('[data-subject-tab="toan7"]');
      await phone.waitForSelector('[data-view="subject"][data-course="toan7"] [data-role="course-drills"]');
      const link = phone.locator('[data-act="open-drill"][data-exam="' + set.id + '"]');
      await link.scrollIntoViewIfNeeded(); await link.click();
      await phone.waitForSelector('[data-view="semester-review"][data-exam="' + set.id + '"]');
      set.n = await phone.evaluate((id) => KL.semesterExams[id].groups.reduce((a, g) => a + g.items.length, 0), set.id);
      assert.ok(set.n > 0, set.id + ' has questions once opened');
      const rightAt = await phone.evaluate((id) => {
        const items = KL.semesterExams[id].groups.flatMap((g) => g.items);
        return Array.from(document.querySelectorAll('[data-semester-question]')).map((f, i) => {
          const shown = Array.from(f.querySelectorAll('label.semester-option')).map((l) => l.textContent.trim());
          const ok = items[i].question.options.find((o) => o.correct).text;
          const hits = shown.map((t, j) => (t === ok.vi || t === ok.vi + ok.en || t === ok.vi + ' ' + ok.en ? j : -1)).filter((j) => j >= 0);
          return hits.length === 1 ? hits[0] : -1;
        });
      }, set.id);
      const qs = phone.locator('[data-semester-question]');
      assert.equal(await qs.count(), set.n, set.id + ' question count');
      for (let i = 0; i < set.n; i++) {
        const labels = qs.nth(i).locator('label.semester-option');
        assert.ok(rightAt[i] >= 0, set.id + ' q' + (i + 1) + ': one correct option on screen');
        await labels.nth(i === 0 ? (rightAt[i] + 1) % (await labels.count()) : rightAt[i]).locator('input').check();
      }
      await L.assertNoHScroll(phone, set.id + ' (family)');
      await phone.click('[data-act="semester-submit"]');
      await phone.waitForSelector('[data-role="semester-result"]:not([hidden])');
      const score = await phone.textContent('[data-role="semester-result"] h2');
      assert.ok(score.includes((set.n - 1) + '/' + set.n), set.id + ' score ' + score);
      const fb = qs.nth(0).locator('.semester-feedback');
      assert.ok(await fb.locator('.semester-why').count(), set.id + ': the wrong option is explained');
      const back = fb.locator('[data-act="review-lesson"]');
      const lesson = await back.getAttribute('data-lesson');
      // a lesson the learner cannot open yet carries a note next to the link, naming what to learn first
      const open = await phone.evaluate((x) => KL.mastery.isUnlocked(KL.store.active(), x), lesson);
      const note = fb.locator('[data-role="review-locked"]');
      assert.equal(await note.count(), open ? 0 : 1, set.id + ': locked note only for a locked lesson');
      if (!open) assert.match(await note.innerText(), /Bài này mở sau khi con học: .+\./, set.id + ' locked note text');
      await back.click();
      await phone.waitForFunction((x) => location.hash.indexOf('#/lesson/' + x) === 0, lesson);
      // a lesson the learner has not reached yet opens on the "learn this first" page, which links its prerequisites
      await phone.waitForSelector('.step-body, [data-view="lesson-locked"] .lesson-list a');
      const locked = !!(await phone.$('[data-view="lesson-locked"]'));
      console.log('family drill ' + set.id + ': ' + (set.n - 1) + '/' + set.n + ', wrong option explained, "Xem lại bài" -> ' + lesson + (locked ? ' (locked for a new learner: the note and the page say what to learn first)' : ''));
      await home(phone);
    }

    /* 2. a new Toán 7 lesson, one question wrong, the card, the drill */
    await phone.evaluate(() => { KL.store.active().unlockAll = true; KL.store.save(); });
    const lessonData = await phone.evaluate(async (x) => { await KL.loader.ensureLesson(x); return JSON.parse(JSON.stringify(KL.lessons[x])); }, LESSON);
    const wrongQ = lessonData.steps.practice.questions.find((q) => q.type === 'mcq');
    const skill = await phone.evaluate((a) => (KL.today.skillOf(a.l, a.q) || {}).id, { l: LESSON, q: wrongQ.id });
    assert.ok(skill && skill !== LESSON, LESSON + '/' + wrongQ.id + ' has a real skill in the table: ' + skill);
    await L.runLesson(phone, LESSON, { wrong: [wrongQ.id] });
    await home(phone);
    const card = await phone.evaluate(() => { const c = document.querySelector('[data-view="today"]'); return c && { kind: c.dataset.kind, skill: c.dataset.skill, text: c.querySelector('.today-reason').innerText.split('\n')[0] }; });
    assert.equal(card && card.kind, 'drill', 'card: ' + JSON.stringify(card));
    assert.equal(card.skill, skill, 'the card names the skill of the wrong question');
    console.log('today card: ' + card.text);
    await phone.click('[data-act="today-go"]');
    await phone.waitForSelector('[data-view="drill"]');
    const q = await phone.evaluate((a) => KL.guard.findQuestion(a.l, a.q).q, { l: LESSON, q: wrongQ.id });
    await L.answer(phone, LESSON, 'drill', q, 'right');
    await phone.waitForSelector('[data-drill-done="1"]');
    const up = synced(phone);
    await home(phone);
    await up;

    /* 3. reload, then a second device */
    await phone.reload(); await phone.waitForSelector('html[data-ready="1"]');
    const after = (page) => page.evaluate((a) => {
      const p = KL.store.active();
      return { state: KL.mastery.state(p, a.l), open: p.mistakes.filter((m) => m.lesson === a.l && m.q === a.q && !m.fixed).length,
        fixed: p.mistakes.filter((m) => m.lesson === a.l && m.q === a.q && m.fixed).length, followups: (p.today.followups || []).filter((f) => f.lesson === a.l).map((f) => f.q) };
    }, { l: LESSON, q: wrongQ.id });
    if (!(await phone.$('.home'))) await signIn(phone);
    const a1 = await after(phone);
    assert.ok(['passed', 'mastered'].includes(a1.state) && a1.open === 0 && a1.fixed >= 1, 'after reload: ' + JSON.stringify(a1));
    assert.ok(a1.followups.length === 1 && a1.followups[0] !== wrongQ.id, 'one follow-up with another question: ' + JSON.stringify(a1));
    const mac = await device({ width: 1280, height: 800 });
    await signIn(mac);
    assert.deepEqual(await after(mac), a1, 'the second device gets the same progress from the server');
    console.log('saved: reload and a second device see ' + JSON.stringify(a1));
    assert.deepEqual(phone.errors.concat(mac.errors), [], 'page errors');
    assert.deepEqual(missing.filter((p) => !/favicon/.test(p)), [], 'files the server did not serve');
    console.log('toan7 family e2e OK');
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
}
main().catch((e) => { console.error('TOAN7 FAMILY E2E FAILED:', e); process.exit(1); });
