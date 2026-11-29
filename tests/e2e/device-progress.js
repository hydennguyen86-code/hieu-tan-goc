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
        const target = new URL(request.url());
        const headers = await request.allHeaders();
        if (request.method() === 'PUT') headers.origin = site;
        const response = await fetch(origin + target.pathname + target.search, {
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
    const a = await device(), b = await device();
    const note = '[data-view="device-progress"] [role="status"]';
    const putMark = (page, value) => page.evaluate(value => {
      const rec = KL.store.lessonRec(KL.store.active(), 'p7-magnet');
      rec.stepsDone = value;
      KL.store.save();
    }, value);
    const readMark = page => page.evaluate(() => KL.store.active().lessons['p7-magnet']?.stepsDone || []);
    async function clickAndWait(page, action, message) {
      await page.locator('[data-act="progress-' + action + '"]').click();
      await page.locator(note, { hasText: message }).waitFor({ timeout: 4000 }).catch(async error => {
        throw new Error('Expected ' + message + ', received ' + await page.locator(note).innerText(), { cause: error });
      });
    }
    await putMark(a, ['hook']);
    await clickAndWait(a, 'push', 'Đã gửi.');
    await clickAndWait(b, 'pull', 'Đã nhận tiến độ.');
    assert.deepEqual(await readMark(b), ['hook']);
    await putMark(b, ['hook', 'explore']);
    await clickAndWait(b, 'push', 'Đã gửi.');
    await putMark(a, ['hook', 'why']);
    await clickAndWait(a, 'push', 'Máy chủ đã có bản khác.');
    assert.deepEqual(await readMark(a), ['hook', 'why']);
    a.once('dialog', dialog => dialog.accept());
    await clickAndWait(a, 'pull', 'Đã nhận tiến độ.');
    assert.deepEqual(await readMark(a), ['hook', 'explore']);
    const backup = await a.evaluate(() => JSON.parse(localStorage.getItem('kl.goldSync.v1.progress.p7.backup')));
    assert.deepEqual(backup.profiles.p7.lessons['p7-magnet'].stepsDone, ['hook', 'why']);
    console.log('Device transfer, conflict, and local backup passed.');
  } finally {
    await browser.close();
    server.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
