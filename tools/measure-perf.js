#!/usr/bin/env node
/* Automated Cold vs Warm performance benchmark for Hiểu Tận Gốc (file:// vs serve-learning.py HTTP).
 * Usage:
 *   node tools/measure-perf.js [--json <out.json>] [--modes file,http]
 * Safety:
 *   - Uses temporary directories (os.tmpdir()) and ephemeral ports (--port 0) only.
 *   - Uses fake profile p3 in ephemeral browser contexts; never touches real learner data or port 8875.
 */
'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { performance } = require('node:perf_hooks');
const { spawn } = require('node:child_process');
const { fileURLToPath } = require('node:url');

const ROOT = path.resolve(__dirname, '..');
const VALID_MODES = ['file', 'http'];
const DEFAULT_PROFILE = 'p3';
const ROUTES = {
  firstLesson: 'm3-mul-div',
  secondLesson: 'm3-fractions',
  mockExam: 'toan3-t1',
};

function parseArgs(argv) {
  const opts = { modes: ['file', 'http'], jsonPath: null, profile: DEFAULT_PROFILE, help: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--json') {
      if (i + 1 >= argv.length || argv[i + 1].startsWith('--')) {
        throw new Error('Missing output path after --json');
      }
      opts.jsonPath = argv[++i];
    } else if (arg === '--modes') {
      if (i + 1 >= argv.length || argv[i + 1].startsWith('--')) {
        throw new Error('Missing mode list after --modes');
      }
      const list = argv[++i].split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
      if (!list.length) throw new Error('At least one mode is required for --modes');
      for (const m of list) {
        if (!VALID_MODES.includes(m)) {
          throw new Error('Invalid mode "' + m + '". Expected comma-separated values from: ' + VALID_MODES.join(', '));
        }
      }
      opts.modes = Array.from(new Set(list));
    } else if (arg === '--profile') {
      if (i + 1 >= argv.length || argv[i + 1].startsWith('--')) {
        throw new Error('Missing profile id after --profile');
      }
      opts.profile = argv[++i];
    } else {
      throw new Error('Unknown argument: ' + arg);
    }
  }
  return opts;
}

function lowerCaseHeaders(headers) {
  const out = {};
  if (!headers || typeof headers !== 'object') return out;
  for (const [k, v] of Object.entries(headers)) {
    out[String(k).toLowerCase()] = String(v);
  }
  return out;
}

function resolveLocalFile(rootDir, requestUrl, baseOrigin) {
  if (!requestUrl || typeof requestUrl !== 'string') return null;
  const resolvedRoot = path.resolve(rootDir);
  try {
    if (requestUrl.startsWith('file://')) {
      const cleanUrl = requestUrl.split('#')[0].split('?')[0];
      const candidate = path.resolve(fileURLToPath(cleanUrl));
      if (candidate === resolvedRoot || candidate.startsWith(resolvedRoot + path.sep)) {
        return candidate;
      }
      return null;
    }
    if (baseOrigin && requestUrl.startsWith(baseOrigin)) {
      const parsed = new URL(requestUrl);
      const rel = decodeURIComponent(parsed.pathname === '/' ? '/index.html' : parsed.pathname).replace(/^\/+/, '');
      const candidate = path.resolve(resolvedRoot, rel);
      if (candidate.startsWith(resolvedRoot + path.sep)) {
        return candidate;
      }
    }
  } catch (_err) {
    return null;
  }
  return null;
}

function computeResponseBytes({ mode, status, headers, dataLength, fromDiskCache, fromMemoryCache, failed, localFileSize }) {
  if (failed) return { uncompressedBytes: 0, transferBytes: 0 };
  const hdrs = lowerCaseHeaders(headers);
  const parsedLen = hdrs['content-length'] != null ? Number(hdrs['content-length']) : NaN;
  const contentLen = Number.isFinite(parsedLen) && parsedLen >= 0 ? parsedLen : null;
  const chunkLen = typeof dataLength === 'number' && dataLength > 0 ? dataLength : 0;
  const diskLen = typeof localFileSize === 'number' && localFileSize >= 0 ? localFileSize : null;

  let uncompressedBytes = 0;
  if (chunkLen > 0) {
    uncompressedBytes = chunkLen;
  } else if (status !== 304 && contentLen != null) {
    uncompressedBytes = contentLen;
  } else if (diskLen != null && (status === 200 || status === 304 || mode === 'file')) {
    uncompressedBytes = diskLen;
  }

  let transferBytes = 0;
  if (mode === 'http') {
    if (status === 304 || fromDiskCache || fromMemoryCache || status == null) {
      transferBytes = 0;
    } else if (contentLen != null) {
      transferBytes = contentLen;
    } else {
      transferBytes = chunkLen;
    }
  }

  return { uncompressedBytes, transferBytes };
}

function summarizeRequests(records, mode) {
  const summary = {
    totalRequests: 0,
    status200: 0,
    status304: 0,
    statusOther: 0,
    failedRequests: 0,
    uncompressedBytes: 0,
    transferBytes: 0,
  };
  for (const rec of records) {
    summary.totalRequests++;
    if (rec.failed) {
      summary.failedRequests++;
    } else if (rec.status === 200) {
      summary.status200++;
    } else if (rec.status === 304) {
      summary.status304++;
    } else {
      summary.statusOther++;
    }
    const bytes = computeResponseBytes({
      mode,
      status: rec.status,
      headers: rec.headers,
      dataLength: rec.dataLength,
      fromDiskCache: rec.fromDiskCache,
      fromMemoryCache: rec.fromMemoryCache,
      failed: rec.failed,
      localFileSize: rec.localFileSize,
    });
    summary.uncompressedBytes += bytes.uncompressedBytes;
    summary.transferBytes += bytes.transferBytes;
  }
  return summary;
}

function formatBytes(bytes) {
  if (bytes == null || !Number.isFinite(bytes)) return 'n/a';
  if (bytes === 0) return '0 B';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB (' + bytes.toLocaleString('en-US') + ' B)';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB (' + bytes.toLocaleString('en-US') + ' B)';
}

function formatMs(ms) {
  if (ms == null || !Number.isFinite(ms)) return 'n/a';
  return ms.toFixed(1) + ' ms';
}

function formatMarkdownReport(report) {
  const runs = report && Array.isArray(report.runs) ? report.runs : [];
  if (!runs.length) return 'No benchmark runs recorded.\n';

  const cols = runs.map((r) => r.mode + ' (' + r.phase + ')');
  const header = '| Metric | ' + cols.join(' | ') + ' |';
  const sep = '| --- | ' + cols.map(() => '---:').join(' | ') + ' |';

  const rows = [
    ['Total requests', (r) => String(r.network.totalRequests)],
    ['Status 200 / 304 / other / failed', (r) => [r.network.status200, r.network.status304, r.network.statusOther, r.network.failedRequests].join(' / ')],
    ['Uncompressed resource bytes', (r) => formatBytes(r.network.uncompressedBytes)],
    ['Estimated response body bytes (0 B for 304; excludes headers/TLS)', (r) => formatBytes(r.network.transferBytes)],
    ['First usable screen (`html[data-ready="1"]`)', (r) => formatMs(r.timingsMs.ready)],
    ['Pick fake profile & render Home (`#/home`)', (r) => formatMs(r.timingsMs.home)],
    ['Open 1st lesson (`#/lesson/' + ROUTES.firstLesson + '`)', (r) => formatMs(r.timingsMs.firstLesson)],
    ['Open 2nd lesson (`#/lesson/' + ROUTES.secondLesson + '`)', (r) => formatMs(r.timingsMs.secondLesson)],
    ['Open knowledge map (`#/map`)', (r) => formatMs(r.timingsMs.map)],
    ['Open exploration / lab (`#/explore/...`)', (r) => formatMs(r.timingsMs.explore)],
    ['Open mock exam (`#/mock/' + ROUTES.mockExam + '`)', (r) => formatMs(r.timingsMs.mockExam)],
    ['Console errors', (r) => String(r.consoleErrorCount)],
    ['Failed requests', (r) => String(r.network.failedRequests)],
    ['JS heap (`usedJSHeapSize`)', (r) => formatBytes(r.usedJSHeapBytes)],
  ];

  const lines = [
    '# Hiểu Tận Gốc — Cold vs Warm Performance Benchmark',
    '',
    '- Timestamp: `' + (report.timestamp || '') + '`',
    '- Profile: `' + (report.profile || DEFAULT_PROFILE) + '` (ephemeral fake context)',
    '',
    header,
    sep,
  ];
  for (const [label, getter] of rows) {
    lines.push('| ' + label + ' | ' + runs.map(getter).join(' | ') + ' |');
  }
  return lines.join('\n') + '\n';
}

function requirePlaywright() {
  const tries = [
    'playwright',
    process.env.PLAYWRIGHT_PATH,
    '/opt/npm-tools/node_modules/playwright',
    'playwright-core',
  ].filter(Boolean);
  for (const candidate of tries) {
    try {
      return require(candidate);
    } catch (_err) {
      /* try next */
    }
  }
  throw new Error('Playwright not found. Set PLAYWRIGHT_PATH or install playwright.');
}

function getFileSize(filePath, cache) {
  if (!filePath) return null;
  if (cache.has(filePath)) return cache.get(filePath);
  try {
    const size = fs.statSync(filePath).size;
    cache.set(filePath, size);
    return size;
  } catch (_err) {
    cache.set(filePath, null);
    return null;
  }
}

async function startEphemeralHttpServer() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'htg-measure-perf-'));
  const proc = spawn(
    'python3',
    [
      '-B',
      path.join(ROOT, 'serve-learning.py'),
      '--port', '0',
      '--gold-config', path.join(tmpDir, 'gold-relay.json'),
      '--ai-config', path.join(tmpDir, 'ai-providers.json'),
    ],
    { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] }
  );
  let stderr = '';
  proc.stderr.on('data', (chunk) => { stderr += chunk.toString(); });

  try {
    const baseOrigin = await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Timed out waiting for serve-learning.py: ' + stderr)), 10000);
      proc.once('exit', (code) => {
        clearTimeout(timeout);
        reject(new Error('serve-learning.py exited early (' + code + '): ' + stderr));
      });
      proc.stdout.on('data', (data) => {
        const match = data.toString().match(/http:\/\/127\.0\.0\.1:\d+/);
        if (match) {
          clearTimeout(timeout);
          resolve(match[0]);
        }
      });
    });

    return {
      baseOrigin,
      stop: async () => {
        if (!proc.killed && proc.exitCode == null) {
          proc.kill('SIGTERM');
          await new Promise((resolve) => {
            const killTimer = setTimeout(() => {
              try { proc.kill('SIGKILL'); } catch (_e) {}
              resolve();
            }, 2000);
            proc.once('exit', () => { clearTimeout(killTimer); resolve(); });
          });
        }
        fs.rmSync(tmpDir, { recursive: true, force: true });
      },
    };
  } catch (err) {
    try { proc.kill('SIGKILL'); } catch (_e) {}
    fs.rmSync(tmpDir, { recursive: true, force: true });
    throw err;
  }
}

async function createNetworkTracker(context, page, baseOrigin, fileSizeCache) {
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');

  let requests = new Map();
  let consoleErrors = [];
  let capturing = false;

  const ensureEntry = (requestId, url) => {
    let rec = requests.get(requestId);
    if (!rec) {
      const localFile = resolveLocalFile(ROOT, url, baseOrigin);
      rec = {
        requestId,
        url: url || '',
        status: null,
        headers: {},
        fromDiskCache: false,
        fromMemoryCache: false,
        dataLength: 0,
        failed: false,
        errorText: null,
        localFileSize: getFileSize(localFile, fileSizeCache),
      };
      requests.set(requestId, rec);
    } else if (url && !rec.url) {
      rec.url = url;
      const localFile = resolveLocalFile(ROOT, url, baseOrigin);
      rec.localFileSize = getFileSize(localFile, fileSizeCache);
    }
    return rec;
  };

  cdp.on('Network.requestWillBeSent', (e) => {
    if (!capturing) return;
    const url = (e.request && e.request.url) || '';
    if (/^(?:data:|blob:|about:)/.test(url)) return;
    ensureEntry(e.requestId, url);
  });

  cdp.on('Network.responseReceived', (e) => {
    if (!capturing) return;
    const url = (e.response && e.response.url) || '';
    if (/^(?:data:|blob:|about:)/.test(url)) return;
    const rec = ensureEntry(e.requestId, url);
    rec.status = e.response.status;
    rec.headers = lowerCaseHeaders(e.response.headers);
    rec.fromDiskCache = Boolean(e.response.fromDiskCache);
    rec.fromMemoryCache = Boolean(e.response.fromMemoryCache);
  });

  cdp.on('Network.dataReceived', (e) => {
    if (!capturing) return;
    const rec = requests.get(e.requestId);
    if (rec) rec.dataLength += e.dataLength || 0;
  });

  cdp.on('Network.loadingFailed', (e) => {
    if (!capturing) return;
    const rec = requests.get(e.requestId);
    if (rec) {
      rec.failed = true;
      rec.errorText = e.errorText || 'loadingFailed';
    }
  });

  page.on('console', (msg) => {
    if (!capturing || msg.type() !== 'error') return;
    consoleErrors.push('console: ' + msg.text());
  });
  page.on('pageerror', (err) => {
    if (!capturing) return;
    consoleErrors.push('pageerror: ' + err.message);
  });

  return {
    start() {
      requests = new Map();
      consoleErrors = [];
      capturing = true;
    },
    stop() {
      capturing = false;
      return {
        records: Array.from(requests.values()),
        consoleErrors: consoleErrors.slice(),
      };
    },
  };
}

async function exerciseFlow(page, { targetUrl, phase, profile, tracker, mode }) {
  if (phase === 'warm') {
    await page.evaluate(() => {
      try { localStorage.clear(); } catch (_e) {}
      history.replaceState(null, '', location.pathname + location.search);
    });
  }

  tracker.start();

  const tBoot = performance.now();
  if (phase === 'cold') {
    await page.goto(targetUrl);
  } else {
    await page.reload();
  }
  await page.waitForSelector('html[data-ready="1"]');
  const ready = performance.now() - tBoot;

  const tHome = performance.now();
  await page.click('[data-profile="' + profile + '"]');
  await page.waitForSelector('.home');
  const home = performance.now() - tHome;

  // Unlock fake profile lessons & early mock exams so subsequent route benchmarks render full lesson/exam views.
  await page.evaluate(() => {
    const p = window.KL && window.KL.store && window.KL.store.active();
    if (p) {
      p.unlockAll = true;
      p.mock = p.mock || {};
      p.mock.early = true;
      window.KL.store.save();
    }
  });

  const tFirstLesson = performance.now();
  await page.evaluate((id) => { location.hash = '#/lesson/' + id; }, ROUTES.firstLesson);
  await page.waitForSelector('.lesson[data-lesson="' + ROUTES.firstLesson + '"] .step-body');
  const firstLesson = performance.now() - tFirstLesson;

  const tSecondLesson = performance.now();
  await page.evaluate((id) => { location.hash = '#/lesson/' + id; }, ROUTES.secondLesson);
  await page.waitForSelector('.lesson[data-lesson="' + ROUTES.secondLesson + '"] .step-body');
  const secondLesson = performance.now() - tSecondLesson;

  const tMap = performance.now();
  await page.evaluate(() => { location.hash = '#/map'; });
  await page.waitForSelector('html[data-route="map"] .map-page');
  const map = performance.now() - tMap;

  const exploreSupport = await page.evaluate(() => {
    const supported = Boolean(window.KL && window.KL.views && typeof window.KL.views.explore === 'function');
    if (!supported) return { supported: false, id: null };
    const ids = (window.KL && window.KL.nodeOrder) || [];
    const id = ids.find((k) => window.KL.lessons && window.KL.lessons[k] && window.KL.lessons[k].exploration) || 'm3-mul-div';
    return { supported: true, id };
  });

  let explore = null;
  if (exploreSupport.supported) {
    const tExplore = performance.now();
    await page.evaluate((id) => { location.hash = '#/explore/' + id; }, exploreSupport.id);
    await page.waitForFunction(() => document.documentElement.getAttribute('data-route') === 'explore');
    explore = performance.now() - tExplore;
  }

  const tMock = performance.now();
  await page.evaluate((id) => { location.hash = '#/mock/' + id; }, ROUTES.mockExam);
  await page.waitForSelector('[data-view="mock-exam"][data-exam="' + ROUTES.mockExam + '"]');
  const mockExam = performance.now() - tMock;

  await page.evaluate(() => (document.fonts && document.fonts.ready ? document.fonts.ready : null));

  const usedJSHeapBytes = await page.evaluate(() => (
    window.performance && window.performance.memory
      ? window.performance.memory.usedJSHeapSize
      : null
  ));

  const captured = tracker.stop();
  const network = summarizeRequests(captured.records, mode);

  return {
    mode,
    phase,
    timingsMs: {
      ready: Number(ready.toFixed(2)),
      home: Number(home.toFixed(2)),
      firstLesson: Number(firstLesson.toFixed(2)),
      secondLesson: Number(secondLesson.toFixed(2)),
      map: Number(map.toFixed(2)),
      explore: explore == null ? null : Number(explore.toFixed(2)),
      mockExam: Number(mockExam.toFixed(2)),
    },
    network,
    consoleErrorCount: captured.consoleErrors.length,
    consoleErrors: captured.consoleErrors,
    usedJSHeapBytes,
  };
}

async function runMode(browser, mode, profile, fileSizeCache) {
  let server = null;
  let context = null;
  try {
    let targetUrl;
    let baseOrigin = null;
    if (mode === 'file') {
      targetUrl = 'file://' + path.join(ROOT, 'index.html');
    } else if (mode === 'http') {
      server = await startEphemeralHttpServer();
      baseOrigin = server.baseOrigin;
      targetUrl = baseOrigin + '/';
    } else {
      throw new Error('Unsupported mode: ' + mode);
    }

    context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const tracker = await createNetworkTracker(context, page, baseOrigin, fileSizeCache);

    const cold = await exerciseFlow(page, { targetUrl, phase: 'cold', profile, tracker, mode });
    const warm = await exerciseFlow(page, { targetUrl, phase: 'warm', profile, tracker, mode });
    return [cold, warm];
  } finally {
    if (context) await context.close().catch(() => {});
    if (server) await server.stop().catch(() => {});
  }
}

async function runBenchmark(options) {
  const opts = Object.assign({ modes: ['file', 'http'], profile: DEFAULT_PROFILE }, options);
  const pw = requirePlaywright();
  const launchOpts = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {};
  const browser = await pw.chromium.launch(launchOpts);
  const fileSizeCache = new Map();
  const runs = [];

  try {
    for (const mode of opts.modes) {
      const pair = await runMode(browser, mode, opts.profile, fileSizeCache);
      runs.push(...pair);
    }
  } finally {
    await browser.close().catch(() => {});
  }

  return {
    timestamp: new Date().toISOString(),
    profile: opts.profile,
    routes: Object.assign({}, ROUTES),
    runs,
  };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    process.stdout.write('Usage: node tools/measure-perf.js [--json <out.json>] [--modes file,http] [--profile p3]\n');
    return;
  }
  const report = await runBenchmark(opts);
  const markdown = formatMarkdownReport(report);
  process.stdout.write(markdown);
  if (opts.jsonPath) {
    const outPath = path.resolve(opts.jsonPath);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + '\n', 'utf8');
  }
}

module.exports = {
  ROUTES,
  VALID_MODES,
  parseArgs,
  resolveLocalFile,
  computeResponseBytes,
  summarizeRequests,
  formatBytes,
  formatMs,
  formatMarkdownReport,
  runBenchmark,
};

if (require.main === module) {
  main().catch((err) => {
    process.stderr.write((err && err.stack ? err.stack : String(err)) + '\n');
    process.exit(1);
  });
}
