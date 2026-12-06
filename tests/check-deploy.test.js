/* tools/check-deploy.js against a local copy of the app served from this checkout (no network, no live site):
 * a complete copy of HEAD passes and names HEAD; a missing lesson file and a stale file are both reported. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const http = require('http');
const path = require('path');
const { execFileSync } = require('child_process');
const { check, blobHash } = require('../tools/check-deploy.js');
const ROOT = path.join(__dirname, '..');

/** Serves the files of HEAD (git show), with overrides: { path: null (404) | Buffer (served instead) }. */
function serve(over) {
  const cache = {};
  const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\//, '') || 'index.html';
    if (Object.prototype.hasOwnProperty.call(over, rel) && over[rel] === null) { res.writeHead(404); return res.end(); }
    let body = over[rel];
    if (!body) {
      try { body = cache[rel] || (cache[rel] = execFileSync('git', ['-C', ROOT, 'show', 'HEAD:' + rel], { maxBuffer: 64 << 20 })); }
      catch (e) { res.writeHead(404); return res.end(); }
    }
    res.writeHead(200); res.end(body);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}
const url = (s) => 'http://127.0.0.1:' + s.address().port;

test('a complete copy of HEAD passes and is recognised as HEAD', async () => {
  const s = await serve({});
  try {
    const r = await check(url(s), {});
    assert.equal(r.ok, true, JSON.stringify(r.missing.concat(r.differ)));
    assert.ok(r.lessons > 50 && r.exams >= 20);
    assert.equal(r.running.sha, execFileSync('git', ['-C', ROOT, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim());
  } finally { s.close(); }
});

test('manifest lists a lesson whose file is missing, and a stale file is served: both reported', async () => {
  const s = await serve({ 'lessons/m3-numbers-100000/lesson.js': null, 'js/today.js': Buffer.from('/* old copy */\n') });
  try {
    const r = await check(url(s), {});
    assert.equal(r.ok, false);
    assert.deepEqual(r.missing, ['lessons/m3-numbers-100000/lesson.js (HTTP 404)']);
    assert.deepEqual(r.differ, ['js/today.js']);
    assert.equal(r.running, null, 'no commit of the branch has that today.js');
  } finally { s.close(); }
});

test('blobHash matches git hash-object', () => {
  const f = path.join(ROOT, 'package.json');
  assert.equal(blobHash(fs.readFileSync(f)), execFileSync('git', ['-C', ROOT, 'hash-object', f], { encoding: 'utf8' }).trim());
});
