'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function loadOfflinePack(opts) {
  opts = opts || {};
  const ls = {};
  const cacheStore = new Map();
  const ctx = {
    window: null,
    location: { search: opts.search || '', protocol: opts.protocol || 'https:' },
    localStorage: {
      getItem: (k) => (k in ls ? ls[k] : null),
      setItem: (k, v) => { if (opts.lsQuota) { const e = new Error('QuotaExceededError'); e.name = 'QuotaExceededError'; throw e; } ls[k] = String(v); },
      removeItem: (k) => { delete ls[k]; }
    },
    caches: {
      keys: async () => Array.from(cacheStore.keys()),
      delete: async (k) => cacheStore.delete(k),
      open: async (name) => {
        if (!cacheStore.has(name)) cacheStore.set(name, new Map());
        const map = cacheStore.get(name);
        return {
          put: async (req, res) => {
            if (opts.cacheQuota) { const e = new Error('QuotaExceededError'); e.name = 'QuotaExceededError'; throw e; }
            map.set(req, res);
          },
          match: async (req) => map.get(req) || null
        };
      }
    },
    Response: class MockResponse {
      constructor(body, init) { this._body = body; this._headers = (init && init.headers) || {}; this.ok = true; this.status = 200; }
      async text() { return this._body; }
      get headers() { const h = this._headers; return { get: (k) => h[k] || null }; }
    },
    fetch: opts.fetch || (async (url) => ({ ok: true, status: 200, text: async () => '/* ' + url + ' */' })),
    KL: { lessons: {} }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/offline-pack.js'), 'utf8'), ctx);
  return { KL: ctx.KL, cacheStore, ls };
}

test('D6.3: offlinePack is OFF by default and never registers a Service Worker', () => {
  const src = fs.readFileSync(path.join(ROOT, 'js/offline-pack.js'), 'utf8');
  assert.ok(!src.includes('serviceWorker.register'), 'D6.3 prototype must NOT register a Service Worker');
  const { KL } = loadOfflinePack({ search: '' });
  assert.equal(KL.offlinePack.enabled(), false, 'must be disabled by default');
});

test('D6.3: strict public lesson asset allowlist blocks /api/*, PIN, tokens, profiles, traversal', () => {
  const { KL } = loadOfflinePack({ search: '?offline=1' });
  assert.equal(KL.offlinePack.enabled(), true);
  assert.equal(KL.offlinePack.isPublicLessonAsset('lessons/m3-mul-div/widgets.js'), true);
  assert.equal(KL.offlinePack.isPublicLessonAsset('lessons/m7-rational/lesson.js'), true);
  assert.equal(KL.offlinePack.isPublicLessonAsset('/api/progress/p3'), false);
  assert.equal(KL.offlinePack.isPublicLessonAsset('/api/family/roster'), false);
  assert.equal(KL.offlinePack.isPublicLessonAsset('MA-PIN.txt'), false);
  assert.equal(KL.offlinePack.isPublicLessonAsset('../lessons/m3-mul-div/lesson.js'), false);
  assert.equal(KL.offlinePack.isPublicLessonAsset('https://evil.test/lessons/m3-mul-div/lesson.js'), false);
});

test('D6.3: prefetch caches m3-mul-div & m7-rational, purges stale versions, and handles QuotaExceededError', async () => {
  const { KL, cacheStore } = loadOfflinePack({ search: '?offline=1' });
  // Seed a stale v0 cache
  cacheStore.set('kl-offline-pack-v0', new Map([['lessons/m3-mul-div/lesson.js', {}]]));

  const r3 = await KL.offlinePack.prefetch('m3-mul-div');
  const r7 = await KL.offlinePack.prefetch('m7-rational');
  assert.equal(r3.ok, true);
  assert.equal(r7.ok, true);
  assert.equal(cacheStore.has('kl-offline-pack-v0'), false, 'stale v0 cache must be purged');
  assert.deepEqual(Array.from(KL.offlinePack.listSaved()).sort(), ['m3-mul-div', 'm7-rational']);

  // QuotaExceededError handling
  const qEnv = loadOfflinePack({ search: '?offline=1', cacheQuota: true });
  const rq = await qEnv.KL.offlinePack.prefetch('m3-mul-div');
  assert.equal(rq.ok, false);
  assert.equal(rq.reason, 'quota');
  assert.ok(rq.message && rq.message.vi && rq.message.en);
});
