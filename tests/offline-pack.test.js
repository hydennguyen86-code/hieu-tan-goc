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
  let putCount = 0;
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
            putCount++;
            if (opts.cacheQuota || (opts.quotaOnSecondPut && putCount === 2)) {
              const e = new Error('QuotaExceededError'); e.name = 'QuotaExceededError'; throw e;
            }
            map.set(req, res);
          },
          delete: async (req) => map.delete(req),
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
    KL: {
      lessons: {},
      lessonMeta: opts.lessonMeta || { 'm3-mul-div': { minutes: 20, qIds: ['q1'] }, 'm7-rational': { minutes: 25, qIds: ['q2'] } },
      nodes: { 'm3-mul-div': { id: 'm3-mul-div', grade: 3, subject: 'math' }, 'm7-rational': { id: 'm7-rational', grade: 7, subject: 'math' } }
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/offline-pack.js'), 'utf8'), ctx);
  return { KL: ctx.KL, cacheStore, ls };
}

test('D6.3-v7: OFF by default, ZERO eval, ZERO new Function, ZERO inline script textContent, ZERO Service Worker', () => {
  const src = fs.readFileSync(path.join(ROOT, 'js/offline-pack.js'), 'utf8');
  assert.ok(!src.includes('serviceWorker.register'), 'must NOT register a Service Worker');
  assert.ok(!/\beval\s*\(/.test(src), 'must NOT use eval()');
  assert.ok(!/new\s+Function\s*\(/.test(src), 'must NOT use new Function()');
  assert.ok(!/\.textContent\s*=\s*code/.test(src), 'must NOT inject inline script textContent');
  const { KL } = loadOfflinePack({ search: '' });
  assert.equal(KL.offlinePack.enabled(), false, 'must be OFF by default');
});

test('D6.3-v7: strict public lesson allowlist blocks /api/*, PIN, tokens, profiles, traversal', () => {
  const { KL } = loadOfflinePack({ search: '?offline=1' });
  assert.equal(KL.offlinePack.enabled(), true);
  assert.equal(KL.offlinePack.isPublicLessonAsset('lessons/m3-mul-div/widgets.js'), true);
  assert.equal(KL.offlinePack.isPublicLessonAsset('lessons/m7-rational/lesson.js'), true);
  assert.equal(KL.offlinePack.isPublicLessonAsset('/api/progress/p3'), false);
  assert.equal(KL.offlinePack.isPublicLessonAsset('MA-PIN.txt'), false);
  assert.equal(KL.offlinePack.isPublicLessonAsset('../lessons/m3-mul-div/lesson.js'), false);
  assert.equal(KL.offlinePack.isPublicLessonAsset('https://evil.test/lessons/m3-mul-div/lesson.js'), false);
});

test('D6.3-v7: partial download (widgets.js OK, lesson.js fails) writes NOTHING to cache or meta', async () => {
  const { KL, cacheStore, ls } = loadOfflinePack({
    search: '?offline=1',
    fetch: async (url) => {
      if (url.endsWith('widgets.js')) return { ok: true, status: 200, text: async () => '/* w */' };
      return { ok: false, status: 500, text: async () => '' };
    }
  });
  const res = await KL.offlinePack.prefetch('m3-mul-div');
  assert.equal(res.ok, false);
  assert.equal(res.reason, 'partial-fetch');
  assert.equal(cacheStore.has('kl-offline-pack-v1'), false, 'partial fetch must not leave half-cached lesson');
  assert.equal(ls['kl.offline.meta.v1'], undefined, 'partial fetch must not save metadata');
});

test('D6.3-v7: QuotaExceededError on 2nd cache.put rolls back 1st cached file cleanly', async () => {
  const { KL, cacheStore, ls } = loadOfflinePack({ search: '?offline=1', quotaOnSecondPut: true });
  const res = await KL.offlinePack.prefetch('m3-mul-div');
  assert.equal(res.ok, false);
  assert.equal(res.reason, 'quota');
  const map = cacheStore.get('kl-offline-pack-v1');
  assert.equal(map ? map.size : 0, 0, 'first written file must be rolled back on 2nd put quota error');
  assert.equal(ls['kl.offline.meta.v1'], undefined);
});

test('D6.3-v7: changing lesson content while VERSION stays v1 invalidates stale cache; tampered content rejected', async () => {
  const { KL, cacheStore } = loadOfflinePack({ search: '?offline=1' });
  cacheStore.set('kl-offline-pack-v0', new Map([['lessons/m3-mul-div/lesson.js', {}]]));

  const r = await KL.offlinePack.prefetch('m3-mul-div');
  assert.equal(r.ok, true);
  assert.equal(cacheStore.has('kl-offline-pack-v0'), false, 'stale v0 cache purged');
  assert.deepEqual(Array.from(KL.offlinePack.listSaved()), ['m3-mul-div']);

  // Simulate lesson content updated in app while VERSION is still 'v1'
  KL.lessonMeta['m3-mul-div'].qIds.push('q-new-2');
  assert.deepEqual(Array.from(KL.offlinePack.listSaved()), [], 'listSaved must drop lesson when metaFingerprint changes');
  const loadedStale = await KL.offlinePack.loadCachedLesson('m3-mul-div');
  assert.equal(loadedStale, false, 'stale content under same VERSION=v1 must be refused and evicted');
  assert.equal(cacheStore.get('kl-offline-pack-v1').size, 0, 'stale cached files must be evicted');

  // Re-prefetch with new metadata, then tamper cached body -> hash verification must refuse!
  const r2 = await KL.offlinePack.prefetch('m3-mul-div');
  assert.equal(r2.ok, true);
  const entry = cacheStore.get('kl-offline-pack-v1').get('lessons/m3-mul-div/lesson.js');
  entry._body = '/* tampered */';
  const loadedTampered = await KL.offlinePack.loadCachedLesson('m3-mul-div');
  assert.equal(loadedTampered, false, 'tampered cached script must fail hash verification');
});
