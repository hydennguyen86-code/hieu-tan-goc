/* [AD · B1] Unit tests for tools/measure-perf.js pure helpers (no browser launch). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const M = require('../tools/measure-perf');

test('parseArgs handles defaults, modes, json path, profile, and rejects bad flags', () => {
  assert.deepEqual(M.parseArgs([]), { modes: ['file', 'http'], jsonPath: null, profile: 'p3', help: false });
  assert.deepEqual(M.parseArgs(['--modes', 'http,file,http', '--json', '/tmp/a.json', '--profile', 'p7']), {
    modes: ['http', 'file'], jsonPath: '/tmp/a.json', profile: 'p7', help: false
  });
  assert.throws(() => M.parseArgs(['--modes', 'ftp']), /Invalid mode/);
  assert.throws(() => M.parseArgs(['--json']), /Missing output path/);
  assert.throws(() => M.parseArgs(['--bogus']), /Unknown argument/);
});

test('summarizeRequests and formatMarkdownReport distinguish 200 vs 304 transfer bytes cleanly', () => {
  const s = M.summarizeRequests([
    { status: 200, headers: { 'content-length': '1000' }, dataLength: 1000, localFileSize: 1000 },
    { status: 304, headers: {}, dataLength: 0, localFileSize: 2000 },
    { status: 404, headers: { 'content-length': '100' }, dataLength: 100, failed: true }
  ], 'http');
  assert.equal(s.totalRequests, 3);
  assert.equal(s.status200, 1);
  assert.equal(s.status304, 1);
  assert.equal(s.failedRequests, 1);
  assert.equal(s.uncompressedBytes, 3000);
  assert.equal(s.transferBytes, 1000);

  const md = M.formatMarkdownReport({
    timestamp: '2026-12-19T00:00:00.000Z',
    profile: 'p3',
    runs: [
      { mode: 'http', phase: 'cold', network: s, timingsMs: { ready: 420.5 }, consoleErrorCount: 0, usedJSHeapBytes: 1048576 },
      { mode: 'http', phase: 'warm', network: { totalRequests: 2, status200: 0, status304: 2, statusOther: 0, failedRequests: 0, uncompressedBytes: 3000, transferBytes: 0 }, timingsMs: { ready: 180.2 }, consoleErrorCount: 0, usedJSHeapBytes: 1048576 }
    ]
  });
  assert.match(md, /\| http \(cold\) \| http \(warm\) \|/);
  assert.match(md, /0 \/ 2 \/ 0 \/ 0/);
  assert.match(md, /420\.5 ms/);
});

test('resolveLocalFile stays inside repo root and rejects paths outside root', () => {
  const root = path.resolve(__dirname, '..');
  assert.equal(M.resolveLocalFile(root, 'http://127.0.0.1:9999/index.html', 'http://127.0.0.1:9999'), path.join(root, 'index.html'));
  assert.equal(M.resolveLocalFile(root, 'file:///etc/passwd', null), null);
  assert.equal(M.resolveLocalFile(root, 'https://example.com/index.html', 'http://127.0.0.1:9999'), null);
});
