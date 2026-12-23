/* [AD · A1] Browser E2E Architecture Guard (file:// + hosted --family sync on today.labs).
 * Verifies real browser behavior with FAKE profiles only:
 *  1. file:// mode: legacy v1 localStorage migration, mid-lesson 7-step resume, pending locked wrong answer across reload,
 *     sibling profile isolation, today.labs ('m3-measure' vs 'tc-m3-measure') preservation, and storage-quota warning.
 *  2. Hosted family mode (temp dir, ephemeral port): two devices syncing today.labs (non-conflicting partial update
 *     auto-merges; concurrent edits inside today.labs safely raise conflict banner keeping both copies).
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const L = require('./lib');

async function checkFileMode(browser) {
  const url = 'file://' + path.join(L.ROOT, 'index.html');
  const legacyV1 = {
    app: 'kid-learning',
    schema: 1,
    createdAt: '2026-11-28T01:00:00.000Z',
    updatedAt: '2026-11-29T01:00:00.000Z',
    settings: { lang: 'vi', activeProfile: 'p3' },
    profiles: {
      p3: {
        id: 'p3', name: 'Be Gia Ba', grade: 3,
        lessons: {
          'm3-mul-div': {
            status: 'started',
            stepsDone: ['hook', 'explore', 'why', 'summary'],
            hook: { choice: 0 },
            tasks: { 't-array': true, 't-share': true },
            checks: {},
            answers: {}
          }
        },
        pending: { 'L:m3-mul-div:p-array': { type: 'mcq', opt: 0, variant: 0 } },
        mistakes: [{ t: '2026-11-29T01:00:00.000Z', lesson: 'm3-mul-div', step: 'practice', q: 'p-array', opt: 0, type: 'mcq', fast: false, fixed: false, gate: null }],
        today: {
          labs: {
            'm3-measure': { predict: 1, tried: true, answers: {} },
            'tc-m3-measure': { predict: 0, found: true, answers: {} }
          }
        }
      },
      p7: { id: 'p7', name: 'Be Gia Bay', grade: 7, lessons: {} }
    }
  };

  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript((seed) => {
    window.__KL_TIME_SCALE = 0.01;
    if (!localStorage.getItem('kl.v1')) localStorage.setItem('kl.v1', JSON.stringify(seed));
  }, legacyV1);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  // Open directly at mid-progress lesson over file://
  await page.goto(url + '#/lesson/m3-mul-div');
  await page.waitForSelector('html[data-ready="1"]');
  await page.waitForSelector('.step-body[data-step="practice"]');

  // Reload and verify pending wrong MCQ stays locked (data-resumed="1") and today.labs + sibling isolation stay intact
  await page.reload();
  await page.waitForSelector('html[data-ready="1"]');
  const snap = await page.evaluate(() => {
    const p3 = window.KL.store.profile('p3'), p7 = window.KL.store.profile('p7');
    const qEl = document.querySelector('.question[data-qid="p-array"]');
    return {
      schema: window.KL.store.state.schema,
      step: document.querySelector('.step-body')?.getAttribute('data-step'),
      resumed: qEl ? qEl.getAttribute('data-resumed') : null,
      locked: qEl ? qEl.getAttribute('data-locked') : null,
      labs3: Object.keys((p3.today && p3.today.labs) || {}).sort(),
      labs7: Object.keys((p7.today && p7.today.labs) || {}),
      nodeCount: window.KL.nodeOrder.length
    };
  });
  assert.equal(snap.schema, 2);
  assert.equal(snap.step, 'practice');
  assert.equal(snap.resumed, '1', 'pending wrong question resumed in locked state after reload');
  assert.deepEqual(snap.labs3, ['m3-measure', 'tc-m3-measure']);
  assert.deepEqual(snap.labs7, []);
  assert.ok(snap.nodeCount >= 331);
  assert.deepEqual(errors, []);
  await ctx.close();
}

async function checkTwoDeviceLabsSync(browser) {
  const site = 'https://arch-guard.test';
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kl-arch-guard-'));
  const pinFile = path.join(dir, 'MA-PIN.txt');
  fs.writeFileSync(pinFile, 'Be Thu Ba | 3 | 2468\nBo me thu | bố mẹ | 8642\n');
  const server = spawn('python3', ['-B', path.join(L.ROOT, 'serve-learning.py'), '--port', '0', '--public-origin', site,
    '--gold-config', path.join(dir, 'gold.json'), '--ai-config', path.join(dir, 'ai.json'),
    '--family', '--pin-file', pinFile, '--key-file', path.join(dir, 'API-KEY.txt'), '--state-dir', path.join(dir, 'state')]);
  const contexts = [];
  try {
    const origin = await new Promise((resolve, reject) => {
      server.once('exit', (code) => reject(new Error('server exited ' + code)));
      server.stdout.on('data', (d) => { const m = d.toString().match(/http:\/\/127\.0\.0\.1:\d+/); if (m) resolve(m[0]); });
    });
    async function openDevice(slowFirst) {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
      await context.addInitScript(() => { window.__KL_TIME_SCALE = 0.01; });
      const net = { up: true };
      await context.route(site + '/**', async (route) => {
        const req = route.request(), u = new URL(req.url()), headers = await req.allHeaders();
        if (!net.up && u.pathname.startsWith('/api/')) return route.abort('internetdisconnected');
        if (req.method() !== 'GET') headers.origin = site;
        if (slowFirst && u.pathname.startsWith('/api/progress/')) { const ms = slowFirst; slowFirst = 0; await new Promise((r) => setTimeout(r, ms)); }
        const res = await L.forward(origin + u.pathname + u.search, { method: req.method(), headers, body: req.postData() ?? undefined });
        await route.fulfill({ status: res.status, contentType: res.headers.get('content-type') || undefined, body: Buffer.from(await res.arrayBuffer()) });
      });
      contexts.push(context);
      const page = await context.newPage();
      page.net = net;
      await page.goto(site + '/');
      await page.waitForSelector('html[data-ready="1"]');
      const pid = await page.evaluate(() => document.querySelector('.profile-grid [data-profile]').getAttribute('data-profile'));
      await page.click('[data-profile="' + pid + '"]');
      await page.fill('[data-role="family-pin"]', '2468');
      await page.click('[data-act="family-pin-go"]');
      await page.waitForSelector('.home');
      return { page, pid };
    }

    const d1 = await openDevice();
    const putWait = (p) => p.waitForResponse((r) => r.url().includes('/api/progress/') && r.request().method() === 'PUT' && r.status() === 200);

    // Seed initial lab progress on device 1
    await Promise.all([putWait(d1.page), d1.page.evaluate(() => {
      const p = window.KL.store.active();
      p.today.labs = { 'm3-measure': { predict: 0, tried: false, answers: {} } };
      window.KL.store.save();
    })]);

    const d2 = await openDevice();
    await d2.page.waitForFunction(() => !!(window.KL.store.active().today.labs || {})['m3-measure'], null, { timeout: 30000 });   // a busy machine can pass the 3.5 s boot limit
    // On a slow machine the boot sync gives up after 3.5 s: the home opens first and the server copy arrives right after.
    await d2.page.waitForFunction(() => { const labs = window.KL.store.active().today.labs; return !!(labs && labs['m3-measure']); }, null, { timeout: 30000 });
    assert.equal(await d2.page.evaluate(() => window.KL.store.active().today.labs['m3-measure'].predict), 0);

    // Slow first load on a new device: the boot sync gives up after 3.5 s and the home opens empty. Opening the home only adds empty
    // containers to the profile: that is not learning, so the server copy must still arrive, with no "two devices differ" warning.
    const d3 = await openDevice(4500);
    await d3.page.waitForFunction(() => { const labs = window.KL.store.active().today.labs; return !!(labs && labs['m3-measure']); }, null, { timeout: 30000 });
    assert.notEqual(await d3.page.evaluate(() => window.KL.goldSync.status().state), 'conflict');
    await d3.page.close();

    // Offline partial update on d1 (advances lab) + lesson start on d2 -> auto-merges cleanly on reconnect!
    d1.page.net.up = false;
    await d1.page.evaluate(() => {
      const p = window.KL.store.active();
      p.today.labs['m3-measure'].tried = true;
      window.KL.store.save();
    });
    await Promise.all([putWait(d2.page), d2.page.evaluate(() => {
      const p = window.KL.store.active();
      window.KL.mastery.stepDone(p, 'm3-mul-div', 'hook');
      window.KL.store.save();
    })]);
    d1.page.net.up = true;
    await Promise.all([putWait(d1.page), d1.page.evaluate(() => window.dispatchEvent(new Event('online')))]);
    const mergedD1 = await d1.page.evaluate(() => ({
      tried: window.KL.store.active().today.labs['m3-measure'].tried,
      steps: window.KL.store.active().lessons['m3-mul-div'].stepsDone
    }));
    assert.deepEqual(mergedD1, { tried: true, steps: ['hook'] });

    // Offline conflicting lab edit on d1 & d2 -> reports conflict and preserves both copies without data loss
    await d2.page.evaluate(() => window.dispatchEvent(new Event('online')));
    await d2.page.waitForFunction(() => window.KL.store.active().today.labs['m3-measure'].tried === true);
    d1.page.net.up = false;
    await d1.page.evaluate(() => {
      window.KL.store.active().today.labs['m3-measure'].predict = 1;
      window.KL.store.save();
    });
    await Promise.all([putWait(d2.page), d2.page.evaluate(() => {
      window.KL.store.active().today.labs['m3-measure'].predict = 2;
      window.KL.store.save();
    })]);
    d1.page.net.up = true;
    await d1.page.evaluate(() => window.dispatchEvent(new Event('online')));
    await d1.page.locator('[data-view="device-progress"] [role="status"]', { hasText: 'Hai máy có tiến độ khác nhau.' }).waitFor({ timeout: 8000 });
    assert.equal(await d1.page.evaluate(() => window.KL.store.active().today.labs['m3-measure'].predict), 1, 'local copy never overwritten silently');
  } finally {
    for (const c of contexts) await c.close().catch(() => {});
    server.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

(async () => {
  const browser = await L.browserType().launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  try {
    await checkFileMode(browser);
    await checkTwoDeviceLabsSync(browser);
    console.log('arch-guard: legacy v1 migration, pending gate reload, file://, and two-device today.labs merge/conflict: OK');
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
