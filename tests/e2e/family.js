'use strict';
/* Hosted family mode end to end, real browser + real server (serve-learning.py --family):
 * PIN sign-in once per device, progress follows the learner to a second device, the parent sees it read-only,
 * the API key status comes from the server file, a changed PIN signs that learner out, a new friend can join. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const L = require('./lib');

const site = 'https://family.test';
const PINS = 'Kali | 7 | 1111\nSoda | 3 | 2222\nBố mẹ | bố mẹ | 9999\n';

async function main() {
  const qa = path.join(os.homedir(), 'smartlearn-qa');
  const port = process.env.FAMILY_TEST_PORT || '8941';
  if (!/^894[1-9]$/.test(port)) throw new Error('FAMILY_TEST_PORT must be between 8941 and 8949.');
  fs.mkdirSync(qa, { recursive: true });
  const dir = fs.mkdtempSync(path.join(qa, 'kl-family-'));
  const pinFile = path.join(dir, 'MA-PIN.txt'), keyFile = path.join(dir, 'API-KEY.txt');
  fs.writeFileSync(pinFile, PINS);
  const server = spawn('python3', ['-B', path.join(L.ROOT, 'serve-learning.py'), '--port', port, '--public-origin', site,
    '--gold-config', path.join(dir, 'gold-relay.json'), '--ai-config', path.join(dir, 'ai-providers.json'),
    '--family', '--pin-file', pinFile, '--key-file', keyFile, '--state-dir', path.join(dir, 'state')]);
  let log = '';
  server.stderr.on('data', d => { log += d; });
  let browser;
  const pages = [];
  try {
    const origin = await new Promise((resolve, reject) => {
      server.once('exit', code => reject(new Error('Test server exited: ' + code + ' ' + log)));
      server.stdout.on('data', data => { const m = data.toString().match(/http:\/\/127\.0\.0\.1:\d+/); if (m) resolve(m[0]); });
    });
    browser = await L.browserType().launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
    async function device(viewport) {
      const context = await browser.newContext({ viewport });
      await context.addInitScript(() => { window.__KL_TIME_SCALE = 0.01; });
      await context.route(site + '/**', async route => {
        const request = route.request(), target = new URL(request.url()), headers = await request.allHeaders();
        if (request.method() !== 'GET') headers.origin = site;
        const response = await L.forward(origin + target.pathname + target.search, { method: request.method(), headers, body: request.postData() ?? undefined });
        await route.fulfill({ status: response.status, contentType: response.headers.get('content-type') || undefined, body: Buffer.from(await response.arrayBuffer()) });
      });
      const page = await context.newPage();
      page.errors = [];
      page.on('pageerror', e => page.errors.push(e.message));
      pages.push(page);
      await page.goto(site + '/');
      await page.waitForSelector('html[data-ready="1"]');
      return page;
    }
    async function enterPin(page, pin) {
      await page.fill('[data-role="family-pin"]', pin);
      await page.click('[data-act="family-pin-go"]');
    }
    const names = page => page.$$eval('.profile-name', els => els.map(e => e.textContent));

    // 1) Kali on the Mac: roster from the server, a wrong PIN is refused, the right one opens home.
    const mac = await device({ width: 1280, height: 800 });
    assert.deepEqual(await names(mac), ['Kali', 'Soda']);
    await mac.click('[data-profile="p7"]');
    await enterPin(mac, '0000');
    await mac.waitForSelector('[data-pin-error="wrong"]');
    await enterPin(mac, '1111');
    await mac.waitForSelector('.home');
    const uploaded = mac.waitForResponse(r => r.url().endsWith('/api/progress/p7') && r.request().method() === 'PUT' && r.status() === 200);
    await mac.evaluate(() => {
      const p = KL.store.active(), rec = KL.store.lessonRec(p, 'p7-friction');
      rec.status = 'started'; rec.stepsDone = ['hook']; rec.updatedAt = new Date().toISOString();
      p.mistakes.push({ lesson: 'p7-friction', q: 'p-test', t: new Date().toISOString() });
      // A monthly mock exam (exams/*.js served by the origin) is part of the synced progress (profile.mock).
      p.mock.early = true;
      const M = KL.mockExams, exam = M.get('toan7-t1');
      M.start(p, exam);
      M.items(exam).forEach((it) => M.pick(p, exam, it.key, it.question.options.findIndex((o) => o.correct)));   // all right: no new mistakes
      M.submit(p, exam);
      KL.store.save();
    });
    await uploaded;
    // Second visit on the same Mac: no PIN asked again.
    await mac.goto(site + '/');
    await mac.waitForSelector('html[data-ready="1"]');
    await mac.click('[data-profile="p7"]');
    await mac.waitForSelector('.home');

    // 2) Kali on a phone: one PIN, and the Mac's work is already there.
    const phone = await device({ width: 390, height: 844 });
    await phone.click('[data-profile="p7"]');
    await enterPin(phone, '1111');
    await phone.waitForSelector('.home');
    assert.deepEqual(await phone.evaluate(() => KL.store.active().lessons['p7-friction'].stepsDone), ['hook']);
    assert.deepEqual(await phone.evaluate(() => { const m = KL.store.active().mock; return [m.early, m.exams['toan7-t1'].attempts.length]; }), [true, 1]);
    assert.equal(await phone.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
    // Kali's parents look inside Kali's own account: the Parents tab shows Kali only, no parent PIN, no admin tools.
    await phone.click('.nav [href="#/parent"], .nav [data-nav="parent"]').catch(() => phone.evaluate(() => { location.hash = '#/parent'; }));
    await phone.waitForSelector('[data-view="parent-child"][data-profile="p7"]');
    assert.equal(await phone.locator('[data-view="family-pin"]').count(), 0, 'no parent PIN inside the child account');
    assert.equal(await phone.locator('[data-profile="p3"], [data-parent-tab], [data-act="unlock"], [data-act="unlock-all"], .btn-danger, [data-role="ai-key"], [data-act="export"]').count(), 0, 'only Kali, no admin tools');
    assert.ok(!(await phone.locator('#view').innerText()).includes('Soda'), "no other child's name");
    assert.ok(await phone.locator('[data-view="parent-child"] [data-course-fold]').count() >= 1, 'Kali has course reports');
    assert.equal(await phone.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
    if (process.env.SHOTS) await phone.waitForTimeout(600), await phone.screenshot({ path: process.env.SHOTS + '/parent-child.png', fullPage: true });
    // The manager can still open the full page from here with the parent PIN.
    await phone.click('[data-act="parent-admin"]');
    await phone.waitForSelector('[data-view="family-pin"][data-who="parent"]');
    await phone.evaluate(() => { location.hash = '#/home'; });
    await phone.waitForSelector('.home');
    // Soda's card on Kali's phone still asks for Soda's PIN.
    await phone.goto(site + '/');
    await phone.waitForSelector('html[data-ready="1"]');
    await phone.click('[data-profile="p3"]');
    await phone.waitForSelector('[data-view="family-pin"][data-who="p3"]');
    if (process.env.SHOTS) await phone.waitForTimeout(900), await phone.screenshot({ path: process.env.SHOTS + '/pin.png' });

    // 3) Parent phone: "Bố mẹ" + parent PIN opens the Parents page with Kali's progress, read-only.
    const mom = await device({ width: 390, height: 844 });
    await mom.click('[data-act="family-parent"]');
    await enterPin(mom, '9999');
    await mom.waitForSelector('[data-view="parent"]');
    assert.equal(await mom.evaluate(() => KL.store.profile('p7').mistakes.length), 1);
    await mom.waitForSelector('[data-ai-server="missing"]', { state: 'attached' });   // inside the folded "Phân tích thêm bằng AI"
    if (process.env.SHOTS) await mom.waitForTimeout(900), await mom.screenshot({ path: process.env.SHOTS + '/parent.png' });
    // Leaving and coming back asks the parent PIN again.
    await mom.evaluate(() => { location.hash = '#/'; });
    await mom.waitForSelector('.profile-grid');
    await mom.evaluate(() => { location.hash = '#/parent'; });
    await mom.waitForSelector('[data-view="family-pin"][data-who="parent"]');

    // 4) The parent pastes a key into the text file: after a reload the page shows it is ready.
    fs.writeFileSync(keyFile, 'Dán key:\nsk-ant-api03-' + 'k'.repeat(40) + '\n');
    await mom.goto(site + '/');
    await mom.waitForSelector('html[data-ready="1"]');
    await mom.click('[data-act="family-parent"]');
    await enterPin(mom, '9999');
    await mom.waitForSelector('[data-ai-server="ready"]', { state: 'attached' });
    assert.equal(await mom.evaluate(() => KL.ai.configured()), true);
    assert.ok(!(await mom.content()).includes('k'.repeat(40)), 'the key never reaches the browser');

    // 5) Changing Kali's PIN in the file signs Kali's devices out at their next sync.
    fs.writeFileSync(pinFile, PINS.replace('1111', '4444'));
    await mac.goto(site + '/');
    await mac.waitForSelector('html[data-ready="1"]');
    // The first sync after opening is refused (old session): the device forgets it and asks Kali's PIN again.
    await mac.click('[data-profile="p7"]');
    await mac.waitForFunction(() => document.querySelector('[data-view="family-pin"][data-who="p7"]') || (!KL.store.active() && document.querySelector('.profile-grid')), null, { timeout: 8000 });
    if (!(await mac.$('[data-view="family-pin"]'))) await mac.click('[data-profile="p7"]');
    await mac.waitForSelector('[data-view="family-pin"][data-who="p7"]');
    assert.equal(await mac.evaluate(() => KL.family.token('p7')), null);
    await enterPin(mac, '4444');
    await mac.waitForSelector('.home');

    // 6) A friend added as a new line joins with their own PIN and gets grade-3 lessons.
    fs.writeFileSync(pinFile, PINS.replace('1111', '4444') + 'Bin | 3 | 5555\n');
    const friend = await device({ width: 390, height: 844 });
    assert.deepEqual(await names(friend), ['Kali', 'Soda', 'Bin']);
    const bin = await friend.$eval('.profile-card:nth-child(3)', e => e.getAttribute('data-profile'));
    await friend.click('[data-profile="' + bin + '"]');
    await enterPin(friend, '5555');
    await friend.waitForSelector('.home');
    assert.equal(await friend.evaluate(() => KL.store.active().grade), 3);
    assert.equal(await friend.locator('[data-act="learner-change-pin"]:visible').count(), 1, 'the home page offers "Đổi PIN của con"');
    await friend.click('[data-subject-tab="toan3"]'); await friend.waitForSelector('[data-view="subject"]');
    assert.ok(await friend.$('[data-lesson="m3-fractions"]'), 'grade-3 lessons are listed');
    assert.equal(await friend.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);

    const waiting = await device({width:390,height:844});
    await waiting.waitForSelector('[data-act="refresh-roster"]:enabled');
    assert.ok(!(await names(waiting)).includes('Minh'));
    // 7) Only the parent can add a learner using the profile picker.
    const status = await friend.evaluate(async pid => {
      const response = await fetch('/api/learners', { method: 'POST',
        headers: { Authorization: 'Bearer ' + KL.family.token(pid), 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Blocked', grade: 3, pin: '6688' }) });
      return response.status;
    }, bin);
    assert.equal(status, 403);
    await friend.click('[data-act="switch-profile"]');
    await friend.click('[data-act="family-new-learner"]');
    await friend.waitForSelector('[data-view="family-pin"][data-who="parent"]');
    const gateText = await friend.textContent('[data-view="family-pin"][data-who="parent"]');
    assert.match(gateText, /Nhập mã PIN của Bố mẹ/, 'the create-learner gate says it wants the parent PIN');
    assert.match(gateText, /Bước 2: đặt tên, lớp và mã PIN mới cho bé/, 'and that the child PIN comes next');
    await enterPin(friend, '9999');
    await friend.fill('#family-new-name', 'Minh');
    const gradeOptions = await friend.$$eval('#family-new-grade option', os => os.map(o => o.value).filter(Boolean));
    assert.deepEqual(gradeOptions, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], 'the parent can create a learner in any grade 1 to 12');
    await friend.selectOption('#family-new-grade', '9');
    await friend.fill('#family-new-pin', '6688');
    await friend.click('[data-view="family-create"] button[type="submit"]');
    const minh = friend.locator('.profile-card').filter({ hasText: 'Minh' });
    await minh.waitFor();
    await minh.click();
    await enterPin(friend, '6688');
    await friend.waitForSelector('.home');
    assert.equal(await friend.evaluate(() => KL.store.active().grade), 9);
    const homeText = await friend.textContent('.home');
    assert.match(homeText, /Toán 9/, 'a grade 9 learner sees the grade 9 courses');

    await waiting.evaluate(()=>window.dispatchEvent(new Event('online')));
    const refreshed = waiting.locator('.profile-card').filter({hasText:'Minh'});
    await refreshed.waitFor({timeout:5000});
    await friend.click('[data-act="learner-change-pin"]');
    await friend.fill('#pin-old','6688');
    await friend.fill('#pin-new','017234');
    await friend.fill('#pin-repeat','017234');
    await friend.click('[data-view="change-pin"] button[type="submit"]');
    await friend.waitForSelector('.home',{timeout:5000});
    await refreshed.click();
    await enterPin(waiting,'6688');
    await waiting.waitForSelector('[data-pin-error="wrong"]',{timeout:5000});
    await enterPin(waiting,'017234');
    await waiting.waitForSelector('.home',{timeout:5000});
    assert.equal(await waiting.evaluate(()=>KL.store.active().id),await friend.evaluate(()=>KL.store.active().id));
    await L.assertNoHScroll(waiting,'learner PIN');
    assert.deepEqual(pages.map(p => p.errors).flat(), []);
    console.log('Family mode passed: PIN sign-in, cross-device sync, parent read-only view, server key status, PIN change sign-out, new friend, parent-created learner.');
  } finally {
    if (browser) await browser.close();
    server.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
