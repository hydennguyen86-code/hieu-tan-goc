'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const L = require('./lib');

const site = 'https://progress.test';
const tokens = { p3: 'a'.repeat(43), p7: 'b'.repeat(43), parent: 'c'.repeat(43) };
const settings = { origin: site, profile: 'p7', kidToken: tokens.p7 };

async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kl-progress-'));
  const config = path.join(dir, 'gold.json');
  fs.writeFileSync(config, JSON.stringify(tokens), { mode: 0o600 });
  const server = spawn('python3', ['-B', path.join(L.ROOT, 'serve-learning.py'),
    '--port', '0', '--public-origin', site, '--gold-config', config]);
  const browser = await L.requirePlaywright().chromium.launch();
  try {
    const origin = await new Promise((resolve, reject) => {
      server.once('exit', code => reject(new Error('Test server exited: ' + code)));
      server.stdout.once('data', data => resolve(data.toString().match(/http:\/\/127\.0\.0\.1:\d+/)[0]));
    });
    async function device() {
      const context = await browser.newContext();
      await context.route(site + '/**', async route => {
        const request = route.request();
        if (context.progressOffline && new URL(request.url()).pathname.startsWith('/api/progress/')) {
          await route.abort();
          return;
        }
        const target = new URL(request.url());
        const headers = await request.allHeaders();
        if (request.method() === 'PUT') headers.origin = site;
        const response = await L.forward(origin + target.pathname + target.search, {
          method: request.method(), headers, body: request.postData() ?? undefined
        });
        await route.fulfill({ status: response.status, contentType: response.headers.get('content-type') || undefined,
          body: Buffer.from(await response.arrayBuffer()) });
      });
      await context.addInitScript(value => {
        localStorage.setItem('kl.goldSync.v1', JSON.stringify(value));
      }, settings);
      const page = await context.newPage();
      await page.goto(site);
      await L.pickProfile(page, 'p7');
      await page.waitForSelector('[data-view="device-progress"]');
      return page;
    }
    const a = await device();
    const note = '[data-view="device-progress"] [role="status"]';
    const putMark = (page, value) => page.evaluate(value => {
      const rec = KL.store.lessonRec(KL.store.active(), 'p7-magnet');
      rec.status = value.length === 2 ? 'done' : 'started';
      rec.updatedAt = new Date().toISOString();
      rec.stepsDone = value;
      KL.store.save();
    }, value);
    const readMark = page => page.evaluate(() => KL.store.active().lessons['p7-magnet']?.stepsDone || []);
    const uploaded = page => page.waitForResponse(response =>
      response.url().endsWith('/api/progress/p7') && response.request().method() === 'PUT' && response.status() === 200);
    async function waitNote(page, message) {
      await page.locator(note, { hasText: message }).waitFor({ timeout: 6000 }).catch(async error => {
        throw new Error('Expected ' + message + ', received ' + await page.locator(note).innerText(), { cause: error });
      });
    }

    await Promise.all([uploaded(a), putMark(a, ['hook'])]);
    const b = await device();
    assert.deepEqual(await readMark(b), ['hook']);
    await b.locator('[data-view="device-progress"] a[href="#/lesson/p7-magnet"]').waitFor();

    a.context().progressOffline = true;
    await putMark(a, ['hook', 'why']);
    await waitNote(a, 'Đã giữ trên máy.');
    await Promise.all([uploaded(b), putMark(b, ['hook', 'explore'])]);
    a.context().progressOffline = false;
    await a.evaluate(() => dispatchEvent(new Event('online')));
    await waitNote(a, 'Hai máy có tiến độ khác nhau.');
    assert.deepEqual(await readMark(a), ['hook', 'why']);
    a.once('dialog', dialog => dialog.accept());
    await a.locator('[data-progress-recovery]').click();
    await waitNote(a, 'Tiến độ đã đồng bộ.');
    assert.deepEqual(await readMark(a), ['hook', 'explore']);
    const backup = await a.evaluate(() => JSON.parse(localStorage.getItem('kl.goldSync.v1.progress.p7.backup')));
    assert.deepEqual(backup.profiles.p7.lessons['p7-magnet'].stepsDone, ['hook', 'why']);

    // The server copy changed revision but holds nothing this device lacks (a re-send, a copy from another tab):
    // the device sends its own copy instead of stopping at "conflict".
    a.context().progressOffline = true;
    await putMark(a, ['hook', 'explore', 'why']);
    await waitNote(a, 'Đã giữ trên máy.');
    await b.evaluate(async (token) => {
      const r = await fetch('/api/progress/p7', { headers: { Authorization: 'Bearer ' + token } }).then((x) => x.json());
      const summary = KL.gold.snapshot().profiles.find((p) => p.id === 'p7');
      const put = await fetch('/api/progress/p7', { method: 'PUT', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ revision: r.revision, profile: r.profile, summary }) });
      if (!put.ok) throw new Error('re-send ' + put.status);
    }, tokens.p7);
    a.context().progressOffline = false;
    await Promise.all([uploaded(a), a.evaluate(() => dispatchEvent(new Event('online')))]);
    await waitNote(a, 'Tiến độ đã đồng bộ.');
    const onServer = await b.evaluate(async (token) => (await fetch('/api/progress/p7', { headers: { Authorization: 'Bearer ' + token } }).then((x) => x.json())).profile, tokens.p7);
    assert.deepEqual(onServer.lessons['p7-magnet'].stepsDone, ['hook', 'explore', 'why']);

    // A real conflict: "Giữ bản máy này" sends this device's copy and keeps the server copy on the device.
    a.context().progressOffline = true;
    await putMark(a, ['hook', 'mine']);
    await waitNote(a, 'Đã giữ trên máy.');
    await b.evaluate(() => dispatchEvent(new Event('online')));
    await b.waitForFunction(() => (KL.store.active().lessons['p7-magnet']?.stepsDone || []).length === 3);
    await Promise.all([uploaded(b), putMark(b, ['hook', 'theirs'])]);
    a.context().progressOffline = false;
    await a.evaluate(() => dispatchEvent(new Event('online')));
    await waitNote(a, 'Hai máy có tiến độ khác nhau.');
    assert.ok(await a.locator(note + '.progress-warn').count(), 'conflict status is shown as a warning');
    assert.ok(await a.evaluate(() => document.querySelector('.home').firstElementChild.matches('[data-view="device-progress"].progress-warn-card')),
      'on conflict the sync card moves to the top of the home page');
    a.once('dialog', dialog => dialog.accept());
    await Promise.all([uploaded(a), a.locator('[data-progress-keep]').click()]);
    await waitNote(a, 'Tiến độ đã đồng bộ.');
    assert.ok(await a.evaluate(() => { const p = document.querySelector('[data-view="device-progress"]');
      return !p.classList.contains('progress-warn-card') && p.nextElementSibling && p.nextElementSibling.matches('.home-top'); }),
      'once synced the card goes back above Ôn bài / Học bài');
    const kept = await b.evaluate(async (token) => (await fetch('/api/progress/p7', { headers: { Authorization: 'Bearer ' + token } }).then((x) => x.json())).profile, tokens.p7);
    assert.deepEqual(kept.lessons['p7-magnet'].stepsDone, ['hook', 'mine']);
    const old = await a.evaluate(() => JSON.parse(localStorage.getItem('kl.goldSync.v1.progress.p7.server')));
    assert.deepEqual(old.profile.lessons['p7-magnet'].stepsDone, ['hook', 'theirs']);
    // Non-overlapping work must converge without either recovery button.
    await b.evaluate(() => dispatchEvent(new Event('online')));
    await b.waitForFunction(() => KL.store.active().lessons['p7-magnet'].stepsDone.includes('mine'));
    const otherLesson = (page,id) => page.evaluate(id => {
      const p = KL.store.active();
      KL.store.lessonRec(p,id).stepsDone = ['hook'];
      KL.store.logEvent(p,'step',{lesson:id});
      KL.store.save();
    },id);
    a.context().progressOffline = true;
    await otherLesson(a,'p7-sound');
    await waitNote(a,'Đã giữ trên máy.');
    await Promise.all([uploaded(b),otherLesson(b,'c7-atom')]);
    a.context().progressOffline = false;
    await Promise.all([uploaded(a),a.evaluate(() => dispatchEvent(new Event('online')))]);
    await waitNote(a,'Tiến độ đã đồng bộ.');
    await b.evaluate(() => dispatchEvent(new Event('online')));
    for (const page of [a,b]) {
      await page.waitForFunction(() => {
        const p=KL.store.active();
        return p.lessons['p7-sound'] && p.lessons['c7-atom'] && p.log.length===2;
      },null,{timeout:6000});
      assert.equal(await page.evaluate(()=>KL.store.active().days[KL.util.dayKey(KL.now())].steps),2);
    }
    console.log('Two offline branches on different lessons merged with both events and day totals.');
    console.log('Automatic send, refresh-free resume on a second device, offline conflict, local backup, auto-send over a server copy with nothing new, and "keep this copy" passed.');
  } finally {
    await browser.close();
    server.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
