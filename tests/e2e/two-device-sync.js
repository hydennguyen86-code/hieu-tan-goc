'use strict';
/* [AD · D6.2] Two-device synchronization E2E test (isolated serve-learning.py --family + 2 browser contexts):
 *  1. Same child concurrent writes on different lessons & different today.labs -> auto-merge cleanly, 0 double-counting
 *  2. Different children (u1 & u2) concurrent writes -> 100% isolated
 *  3. Same child concurrent edits on SAME lesson -> conflict preserved (both local & server copies + parent note), no silent overwrite
 *  4. Delayed / out-of-order responses + duplicate sync calls -> server revision protects data, idempotent
 *  5. Offline -> study -> reconnect -> syncs cleanly without losing progress or double-counting
 *  6. Skewed device clocks (Device 1 +2h, Device 2 -2h) -> server revision wins, NOT wall clock
 *  7. Sign-out mid-sync -> no state corruption or cross-profile leakage
 *  8. Intentional resetLesson on Device 1 -> stays deleted on Device 2 (not resurrected)
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const L = require('./lib');

const SITE = 'https://two-device-d62.test';
const PINS = 'An | 7 | 1111\nBinh | 3 | 2222\nBo me | bố mẹ | 9999\n';

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
    s.on('error', reject);
  });
}

async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kl-d62-devices-'));
  const port = String(await freePort());
  const pinFile = path.join(dir, 'MA-PIN.txt');
  const keyFile = path.join(dir, 'API-KEY.txt');
  fs.writeFileSync(pinFile, PINS);

  const server = spawn('python3', [
    '-B', path.join(L.ROOT, 'serve-learning.py'),
    '--port', port,
    '--public-origin', SITE,
    '--gold-config', path.join(dir, 'gold-relay.json'),
    '--ai-config', path.join(dir, 'ai-providers.json'),
    '--family',
    '--pin-file', pinFile,
    '--key-file', keyFile,
    '--state-dir', path.join(dir, 'state')
  ]);
  let log = '';
  server.stderr.on('data', d => { log += d; });

  let browser;
  const latencies = [];
  try {
    const origin = await new Promise((resolve, reject) => {
      server.once('exit', code => reject(new Error('serve-learning exited ' + code + ': ' + log)));
      server.stdout.on('data', d => { const m = d.toString().match(/http:\/\/127\.0\.0\.1:\d+/); if (m) resolve(m[0]); });
    });

    browser = await L.browserType().launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

    async function makeDevice(clockSkewMs) {
      const netState = { offline: false, delayPutMs: 0, putCount: 0 };
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      await ctx.addInitScript((skew) => {
        window.__KL_TIME_SCALE = 0.01;
        if (skew) {
          const OrigDate = Date;
          window.KL = window.KL || {};
          window.KL.now = () => new OrigDate(OrigDate.now() + skew);
        }
      }, clockSkewMs || 0);
      await ctx.route(SITE + '/**', async route => {
        const req = route.request();
        const url = new URL(req.url());
        if (netState.offline && url.pathname.startsWith('/api/')) return route.abort('internetdisconnected');
        if (netState.delayPutMs > 0 && req.method() === 'PUT' && url.pathname.startsWith('/api/progress/')) {
          await new Promise(r => setTimeout(r, netState.delayPutMs));
        }
        if (req.method() === 'PUT' && url.pathname.startsWith('/api/progress/')) netState.putCount++;
        const headers = await req.allHeaders();
        if (req.method() !== 'GET') headers.origin = SITE;
        const res = await L.forward(origin + url.pathname + url.search, {
          method: req.method(), headers, body: req.postData() ?? undefined
        });
        await route.fulfill({
          status: res.status,
          contentType: res.headers.get('content-type') || undefined,
          body: Buffer.from(await res.arrayBuffer())
        });
      });
      const page = await ctx.newPage();
      page.setDefaultTimeout(15000);
      page.errors = [];
      page.on('pageerror', e => page.errors.push(e.message));
      await page.goto(SITE + '/?load=lazy');
      await page.waitForSelector('html[data-ready="1"]');
      return { ctx, page, net: netState };
    }

    async function signIn(page, pid, pin) {
      await page.waitForSelector('[data-profile="' + pid + '"]');
      await page.click('[data-profile="' + pid + '"]');
      await page.fill('[data-role="family-pin"]', pin);
      await page.click('[data-act="family-pin-go"]');
      await page.waitForSelector('.home, .today-card');
    }

    async function syncNow(page) {
      const t0 = Date.now();
      await page.evaluate(async () => {
        if (KL.goldSync && KL.goldSync.syncNow) await KL.goldSync.syncNow();
      });
      latencies.push(Date.now() - t0);
    }

    // Device 1 (+2h skewed clock) and Device 2 (-2h skewed clock)
    const d1 = await makeDevice(+2 * 3600 * 1000);
    const d2 = await makeDevice(-2 * 3600 * 1000);

    await signIn(d1.page, 'u2', '2222'); // Binh (grade 3)
    await signIn(d2.page, 'u2', '2222'); // Same child on Device 2!
    await syncNow(d1.page);
    await syncNow(d2.page);

    // 1. Concurrent disjoint writes (different lessons + different today.labs) while offline + skewed clocks
    d1.net.offline = true;
    d2.net.offline = true;

    await d1.page.evaluate(() => {
      const p = KL.store.active();
      p.lessons['m3-mul-div'] = { status: 'in_progress', passed: false, best: 0, stepsDone: ['hook'], checks: { d1: true }, answers: {}, history: {}, tasks: {} };
      p.today = p.today || {};
      p.today.labs = Object.assign({}, p.today.labs, { 'm3-measure': { done: true } });
      KL.store.logEvent(p, 'step', { lesson: 'm3-mul-div' });
      KL.store.save();
    });
    await d2.page.evaluate(() => {
      const p = KL.store.active();
      p.lessons['m3-clock'] = { status: 'in_progress', passed: false, best: 0, stepsDone: ['hook'], checks: { d2: true }, answers: {}, history: {}, tasks: {} };
      p.today = p.today || {};
      p.today.labs = Object.assign({}, p.today.labs, { 'tc-m3-measure': { done: true } });
      KL.store.logEvent(p, 'step', { lesson: 'm3-clock' });
      KL.store.save();
    });

    // Reconnect both; Device 1 syncs first, then Device 2 syncs -> auto-merges cleanly despite skewed clocks!
    d1.net.offline = false;
    d2.net.offline = false;
    await syncNow(d1.page);
    // Duplicate concurrent sync calls on Device 1 (idempotency check)
    await d1.page.evaluate(async () => {
      await Promise.all([KL.goldSync.syncNow(), KL.goldSync.syncNow()]);
    });
    await syncNow(d2.page);
    await syncNow(d2.page); // push merged result
    await syncNow(d1.page); // pull merged result

    const checkMerged = async (page) => page.evaluate(() => {
      const p = KL.store.active();
      const totalSteps = Object.values(p.days || {}).reduce((s, d) => s + (d.steps || 0), 0);
      return {
        hasMul: !!(p.lessons['m3-mul-div'] && p.lessons['m3-mul-div'].checks.d1),
        hasClk: !!(p.lessons['m3-clock'] && p.lessons['m3-clock'].checks.d2),
        hasLab1: !!(p.today && p.today.labs && p.today.labs['m3-measure']),
        hasLab2: !!(p.today && p.today.labs && p.today.labs['tc-m3-measure']),
        totalSteps
      };
    });
    const m1 = await checkMerged(d1.page);
    const m2 = await checkMerged(d2.page);
    assert.equal(m1.hasMul && m1.hasClk && m1.hasLab1 && m1.hasLab2, true, 'D1 must hold merged lessons + both labs: ' + JSON.stringify(m1));
    assert.equal(m2.hasMul && m2.hasClk && m2.hasLab1 && m2.hasLab2, true, 'D2 must hold merged lessons + both labs: ' + JSON.stringify(m2));
    assert.equal(m1.totalSteps, 2, 'No double-counting steps across sync/duplicates (expected 2, got ' + m1.totalSteps + ')');
    assert.equal(m2.totalSteps, 2, 'D2 steps must also be 2');

    // 2. Intentional resetLesson on Device 1 -> propagates to Device 2 and stays deleted!
    //    Assert deterministic server revision bump (no sleep, no retry masking!)
    const revBeforeReset = await d1.page.evaluate(() => KL.goldSync.status().revision);
    await d1.page.evaluate(() => {
      KL.store.resetLesson(KL.store.active(), 'm3-clock');
    });
    await syncNow(d1.page);
    const d1AfterReset = await d1.page.evaluate(() => ({
      rev: KL.goldSync.status().revision,
      queued: KL.goldSync.status().queued,
      inProgress: KL.goldSync.status().inProgress,
      hasClk: !!KL.store.active().lessons['m3-clock']
    }));
    assert.ok(d1AfterReset.rev > revBeforeReset, 'D1 resetLesson must advance server revision (' + revBeforeReset + ' -> ' + d1AfterReset.rev + ')');
    assert.equal(d1AfterReset.inProgress, false, 'D1 sync must be fully drained');
    assert.equal(d1AfterReset.queued, false, 'D1 sync queue must be empty');
    assert.equal(d1AfterReset.hasClk, false, 'D1 must not have m3-clock locally');

    await syncNow(d2.page);
    const d2AfterReset = await d2.page.evaluate(() => ({
      rev: KL.goldSync.status().revision,
      hasClk: !!KL.store.active().lessons['m3-clock']
    }));
    assert.equal(d2AfterReset.rev, d1AfterReset.rev, 'D2 must reach exact reset revision');
    assert.equal(d2AfterReset.hasClk, false, 'Intentional resetLesson on D1 must stay deleted on D2 (never resurrected)');

    // 3. True conflict: both devices edit the SAME lesson (m3-mul-div) differently while offline
    d1.net.offline = true;
    d2.net.offline = true;
    await d1.page.evaluate(() => {
      const p = KL.store.active();
      p.lessons['m3-mul-div'].best = 0.9;
      p.lessons['m3-mul-div'].checks.conflictA = true;
      KL.store.save();
    });
    await d2.page.evaluate(() => {
      const p = KL.store.active();
      p.lessons['m3-mul-div'].best = 0.4;
      p.lessons['m3-mul-div'].checks.conflictB = true;
      KL.store.save();
    });
    d1.net.offline = false;
    d2.net.offline = false;
    await syncNow(d1.page); // server now has conflictA
    await syncNow(d2.page); // D2 detects conflict -> MUST keep both copies & write parent conflict note!

    const conflictInfo = await d2.page.evaluate(() => {
      const rawServer = localStorage.getItem('kl.goldSync.v1.progress.u2.server');
      const rawNote = localStorage.getItem('kl.goldSync.v1.progress.u2.conflict');
      const p = KL.store.active();
      return {
        keptLocal: !!(p.lessons['m3-mul-div'] && p.lessons['m3-mul-div'].checks.conflictB),
        keptServerCopy: !!(rawServer && rawServer.includes('conflictA')),
        hasParentNote: !!(rawNote && JSON.parse(rawNote).note && JSON.parse(rawNote).note.vi)
      };
    });
    assert.equal(conflictInfo.keptLocal, true, 'Conflict must keep local copy');
    assert.equal(conflictInfo.keptServerCopy, true, 'Conflict must keep server copy for parents');
    assert.equal(conflictInfo.hasParentNote, true, 'Conflict must record parent-facing explanation');

    // 3b. Fail-closed backup protection under QuotaExceededError (only backup keys fail; kl.v1 still writable; old backup already present!)
    //     1) Conflict sync with .server write blocked -> must report 'backupFailed', NEVER 'conflict' claiming both copies saved
    //     2) "Nhận bản máy chủ" (force:true) with .backup write blocked -> RAM, disk kl.v1, and revision MUST remain unchanged
    //     3) "Giữ bản máy này" (keepLocal:true) with .server write blocked -> MUST block PUT to server (0 PUTs), status 'backupFailed'
    //     4) Once space is freed -> retry succeeds cleanly!
    const preQuota = await d2.page.evaluate(() => {
      localStorage.setItem('kl.goldSync.v1.progress.u2.backup', '{"old":"backup"}');
      localStorage.removeItem('kl.goldSync.v1.progress.u2.server');
      return {
        disk: localStorage.getItem('kl.v1'),
        rev: KL.goldSync.status().revision
      };
    });
    d2.net.putCount = 0;
    const quotaChecks = await d2.page.evaluate(async () => {
      const origSet = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) {
        if (String(k).endsWith('.server') || String(k).endsWith('.backup') || String(k).endsWith('.conflict')) {
          const e = new Error('QuotaExceededError'); e.name = 'QuotaExceededError'; throw e;
        }
        return origSet.apply(this, arguments);
      };
      try {
        await KL.goldSync.syncNow();
        const stConflict = KL.goldSync.status().state;

        await KL.goldSync.syncNow({ force: true });
        const stForce = KL.goldSync.status().state;
        const ramAfterForce = !!(KL.store.active().lessons['m3-mul-div'] && KL.store.active().lessons['m3-mul-div'].checks.conflictB);
        const diskAfterForce = localStorage.getItem('kl.v1');
        const revAfterForce = KL.goldSync.status().revision;

        await KL.goldSync.syncNow({ keepLocal: true });
        const stKeep = KL.goldSync.status().state;
        return { stConflict, stForce, ramAfterForce, diskAfterForce, revAfterForce, stKeep };
      } finally {
        Storage.prototype.setItem = origSet;
      }
    });
    assert.equal(quotaChecks.stConflict, 'backupFailed', 'Conflict with .server quota error must report backupFailed, not conflict');
    assert.equal(quotaChecks.stForce, 'backupFailed', 'force accept server with .backup quota error must abort with backupFailed');
    assert.equal(quotaChecks.ramAfterForce, true, 'force abort must keep RAM intact');
    assert.equal(quotaChecks.diskAfterForce, preQuota.disk, 'force abort must keep kl.v1 on disk intact');
    assert.equal(quotaChecks.revAfterForce, preQuota.rev, 'force abort must keep revision unchanged');
    assert.equal(quotaChecks.stKeep, 'backupFailed', 'keepLocal with .server quota error must abort with backupFailed');
    assert.equal(d2.net.putCount, 0, 'keepLocal abort must send 0 PUT requests to server');

    // Retry after space is freed -> force accept server succeeds cleanly!
    await d2.page.evaluate(async () => { await KL.goldSync.syncNow({ force: true }); });
    const afterRetry = await d2.page.evaluate(() => ({
      state: KL.goldSync.status().state,
      hasServerA: !!(KL.store.active().lessons['m3-mul-div'] && KL.store.active().lessons['m3-mul-div'].checks.conflictA),
      backupUpdated: (localStorage.getItem('kl.goldSync.v1.progress.u2.backup') || '').includes('conflictB')
    }));
    assert.equal(afterRetry.state, 'saved', 'Retry after freeing space must succeed and paint saved');
    assert.equal(afterRetry.hasServerA, true, 'Retry force accept server must apply server copy');
    assert.equal(afterRetry.backupUpdated, true, 'Retry force accept server must persist local copy into .backup');

    // 4. Switch account / sign-out mid-sync with delayed API response:
    //    - u2's PUT still succeeds on server -> u2's stamp MUST advance (no false conflict next time!)
    //    - u1 must NEVER receive u2's lesson data, and 0 pageerrors!
    const u2RevBeforeSwitch = await d1.page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('kl.goldSync.v1.progress.u2') || '{}');
      return s.revision || 0;
    });
    d1.net.delayPutMs = 250;
    await d1.page.evaluate(async () => {
      const p = KL.store.active();
      p.lessons['m3-measure'] = { status: 'in_progress', passed: false, best: 0, stepsDone: ['hook'], checks: { preSignout: true }, answers: {}, history: {}, tasks: {} };
      KL.store.save();
      const syncP = KL.goldSync.syncNow();
      await new Promise(r => setTimeout(r, 60));
      KL.store.setActive('u1');
      if (KL.family && KL.family.forget) KL.family.forget('u2');
      await syncP;
    });
    const switchCheck = await d1.page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('kl.goldSync.v1.progress.u2') || '{}');
      return {
        u2RevAfter: s.revision || 0,
        u1Leak: !!(KL.store.profile('u1') && KL.store.profile('u1').lessons['m3-measure'])
      };
    });
    assert.ok(switchCheck.u2RevAfter > u2RevBeforeSwitch, 'Successful u2 PUT before signout/switch must still advance u2 stamp (' + u2RevBeforeSwitch + ' -> ' + switchCheck.u2RevAfter + ')');
    assert.equal(switchCheck.u1Leak, false, 'Switching account mid-sync must never leak u2 lesson into u1');
    assert.deepEqual(d1.page.errors, [], 'Sign-out / account switch mid-sync must produce 0 pageerrors');
    assert.deepEqual(d2.page.errors, [], 'D2 must produce 0 pageerrors');

    // 5. Different children isolation (u1 An on D3 while u2 Binh exists on server)
    const d3 = await makeDevice(0);
    await signIn(d3.page, 'u1', '1111');
    await syncNow(d3.page);
    const anHasBinh = await d3.page.evaluate(() => !!KL.store.active().lessons['m3-mul-div']);
    assert.equal(anHasBinh, false, 'Different child u1 must never receive u2 progress');
    await d3.ctx.close();

    await d1.ctx.close();
    await d2.ctx.close();

    latencies.sort((a, b) => a - b);
    const medMs = latencies[Math.floor(latencies.length / 2)] || 0;
    const maxMs = latencies[latencies.length - 1] || 0;
    console.log('two-device-sync: all D6.2 scenarios passed (sync latency median=' + medMs + 'ms, max=' + maxMs + 'ms, n=' + latencies.length + ')');
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().catch(err => {
  console.error('two-device-sync FAILED:', err && err.stack || err);
  process.exit(1);
});
