/* Learning path under real conditions (lộ trình PR C), FAKE learners and PINs only:
 *  A. Family mode (serve-learning.py --family, temp state dir): a grade-3 learner practises a skill on a phone; reload in the middle
 *     keeps the answered question; the network drops for the rest of the set (work kept on the device, status "offline");
 *     back online it syncs; a second device (desktop) signs in and sees the same evidence, re-check date and start-check skip.
 *  B. Backup: on file:// a learner's work is exported from the Parents page, a fresh browser imports it, and the evidence,
 *     re-check and lesson progress come back.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH=<chrome> node tests/e2e/resilience.js
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const L = require('./lib');

const site = 'https://family-path.test';
const PINS = 'Be Thu Bay | 7 | 1357\nBe Thu Ba | 3 | 2468\nBo me thu | bố mẹ | 8642\n';

async function partA(browser) {
  const qa = path.join(os.homedir(), 'smartlearn-qa');
  fs.mkdirSync(qa, { recursive: true });
  const dir = fs.mkdtempSync(path.join(qa, 'kl-path-'));
  const pinFile = path.join(dir, 'MA-PIN.txt');
  fs.writeFileSync(pinFile, PINS);
  const port = process.env.PATH_TEST_PORT || '8946';
  const server = spawn('python3', ['-B', path.join(L.ROOT, 'serve-learning.py'), '--port', port, '--public-origin', site,
    '--gold-config', path.join(dir, 'gold-relay.json'), '--ai-config', path.join(dir, 'ai-providers.json'),
    '--family', '--pin-file', pinFile, '--key-file', path.join(dir, 'API-KEY.txt'), '--state-dir', path.join(dir, 'state')]);
  let log = '';
  const contexts = [];
  server.stderr.on('data', (d) => { log += d; });
  try {
    const origin = await new Promise((resolve, reject) => {
      server.once('exit', (code) => reject(new Error('Test server exited: ' + code + ' ' + log)));
      server.stdout.on('data', (data) => { const m = data.toString().match(/http:\/\/127\.0\.0\.1:\d+/); if (m) resolve(m[0]); });
    });
    async function device(viewport) {
      const context = await browser.newContext({ viewport });
      await context.addInitScript(() => { window.__KL_TIME_SCALE = 0.01; });
      const net = { up: true };
      await context.route(site + '/**', async (route) => {
        const request = route.request(), target = new URL(request.url()), headers = await request.allHeaders();
        if (!net.up && target.pathname.startsWith('/api/')) return route.abort('internetdisconnected');   // the line is down
        if (request.method() !== 'GET') headers.origin = site;
        let response;
        try { response = await L.forward(origin + target.pathname + target.search, { method: request.method(), headers, body: request.postData() ?? undefined }); }
        catch (e) { return route.abort('connectionrefused').catch(() => {}); }   // server already stopped at the end of the test
        await route.fulfill({ status: response.status, contentType: response.headers.get('content-type') || undefined, body: Buffer.from(await response.arrayBuffer()) });
      });
      contexts.push(context);
      const page = await context.newPage();
      page.errors = [];
      page.on('pageerror', (e) => page.errors.push(e.message));
      page.net = net;
      await page.goto(site + '/');
      await page.waitForSelector('html[data-ready="1"]');
      return page;
    }
    async function signIn(page, pin) {
      const id = await page.evaluate(() => Array.from(document.querySelectorAll('.profile-grid [data-profile]')).find((el) => /Be Thu Ba$/.test(el.innerText.trim().split('\n')[0])).getAttribute('data-profile'));
      await page.click('[data-profile="' + id + '"]');
      await page.fill('[data-role="family-pin"]', pin);
      await page.click('[data-act="family-pin-go"]');
      await page.waitForSelector('.home');
      return id;
    }
    const phone = await device({ width: 390, height: 844 });
    const id = await signIn(phone, '2468');
    await phone.waitForSelector('[data-view="today"][data-kind="where"]');
    await phone.click('[data-act="today-go"]'); await phone.click('[data-act="where-skip"]');
    await phone.waitForSelector('.home');
    await phone.goto(site + '/#/today/skill/n5-compare'); await phone.waitForSelector('[data-view="today-skill"]');
    const items = await phone.evaluate(() => window.KL.store.active().today.session.items);
    const qs = await phone.evaluate((list) => list.map((it) => window.KL.guard.findQuestion(it.lesson, it.q).q), items);
    await L.answer(phone, items[0].lesson, 'skill', qs[0], 'right');
    await phone.reload(); await phone.waitForSelector('[data-q-done="' + items[0].q + '"]');   // reload mid-set
    phone.net.up = false;
    for (let i = 1; i < 3; i++) await L.answer(phone, items[i].lesson, 'skill', qs[i], 'right');
    await phone.waitForSelector('[data-skill-done]');
    await phone.evaluate(() => window.dispatchEvent(new Event('focus')));
    await phone.waitForFunction(() => { const KL = window.KL; return KL.goldSync && document.readyState === 'complete'; });
    const local = await phone.evaluate(() => window.KL.today.evidence(window.KL.store.active())['n5-compare'].length);
    assert.equal(local, 3, 'kept on the device while offline');
    const uploaded = phone.waitForResponse((r) => r.url().endsWith('/api/progress/' + id) && r.request().method() === 'PUT' && r.status() === 200, { timeout: 20000 });
    phone.net.up = true;
    await phone.evaluate(() => window.dispatchEvent(new Event('online')));
    await uploaded;

    const desk = await device({ width: 1280, height: 800 });
    await signIn(desk, '2468');
    const seen = await desk.evaluate(() => { const p = window.KL.store.active(); return { ev: p.today.evidence['n5-compare'].map((e) => e.r), fu: p.today.followups.length, where: !!p.today.where }; });
    assert.deepEqual(seen, { ev: ['solo', 'solo', 'solo'], fu: 1, where: true }, 'the second device has the same path');
    const kind = await desk.getAttribute('[data-view="today"]', 'data-kind');
    assert.notEqual(kind, 'where', 'no start check again on the second device');
    for (const p of [phone, desk]) assert.deepEqual(p.errors, []);
    console.log('resilience A: reload mid-set, offline then back online, second device sees the same evidence: OK');
  } catch (e) {
    e.message += '\n--- serve-learning.py stderr (last 3000 chars) ---\n' + log.slice(-3000);
    throw e;
  } finally {
    for (const c of contexts) await c.close().catch(() => {});
    server.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

async function partB(browser) {
  const url = 'file://' + path.join(L.ROOT, 'index.html');
  const ctx1 = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
  await ctx1.addInitScript(() => { window.__KL_TIME_SCALE = 0.01; });
  const page = await ctx1.newPage();
  await page.goto(url + '#/'); await page.waitForSelector('[data-act="new-learner"]');
  await page.click('[data-act="new-learner"]'); await page.fill('#learner-name', 'Be Thu Sao Luu'); await page.selectOption('#learner-grade', '7');
  await page.click('[data-view="profile-create"] button[type="submit"]'); await page.waitForSelector('.home');
  await page.evaluate(() => {
    const KL = window.KL, p = KL.store.active();
    KL.today.saveWhere(p, 'toan7', KL.today.placementPlan('toan7').map((x, i) => ({ skill: x.skill, cluster: x.cluster, q: x.q, ok: i > 0 })));
    KL.mastery.start(p, 'm7-rational'); KL.mastery.stepDone(p, 'm7-rational', 'hook');
    KL.store.save();
  });
  await L.enterParent(page);
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('[data-act="export"]')]);
  const file = path.join(os.tmpdir(), 'kl-path-backup-' + process.pid + '.json');
  await download.saveAs(file);
  const want = await page.evaluate(() => JSON.stringify(window.KL.store.active().today.evidence));
  await ctx1.close();

  const ctx2 = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx2.addInitScript(() => { window.__KL_TIME_SCALE = 0.01; });
  const fresh = await ctx2.newPage();
  fresh.on('dialog', (d) => d.accept());
  await fresh.goto(url + '#/'); await fresh.waitForSelector('[data-act="new-learner"]');   // a new device: one throwaway learner to reach the Parents page
  await fresh.click('[data-act="new-learner"]'); await fresh.fill('#learner-name', 'Be Thu May Moi'); await fresh.selectOption('#learner-grade', '3');
  await fresh.click('[data-view="profile-create"] button[type="submit"]'); await fresh.waitForSelector('.home');
  await L.enterParent(fresh);
  await fresh.setInputFiles('[data-act="import-file"]', file);
  await fresh.waitForFunction(() => window.KL.store.profiles().some((p) => p.name === 'Be Thu Sao Luu'));
  const back = await fresh.evaluate(() => { const p = window.KL.store.profiles().find((x) => x.name === 'Be Thu Sao Luu'); return { ev: JSON.stringify(p.today.evidence), recs: p.today.where.recs, lesson: p.lessons['m7-rational'].stepsDone }; });
  assert.equal(back.ev, want, 'evidence restored');
  assert.ok(back.recs.length >= 1, 'start-check suggestions restored');
  assert.deepEqual(back.lesson, ['hook'], 'lesson progress restored');
  fs.rmSync(file, { force: true });
  await ctx2.close();
  console.log('resilience B: export from the Parents page, import in a fresh browser, path restored: OK');
}

(async () => {
  const browser = await L.browserType().launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  try { await partA(browser); await partB(browser); } finally { await browser.close(); }
  console.log('resilience e2e OK');
})().catch((e) => { console.error(e); process.exit(1); });
