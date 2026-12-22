/* [Fable] Test harness: loads the plain browser scripts into a Node vm context (no DOM).
 * Usage: const { load } = require('./helpers'); const { KL, ctx } = load({ lessons: true });
 *        load({ lessons: true, exams: true }) also loads the monthly mock exams (exams/*.js); exams: ['toan3-t1'] loads only those.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');

const CORE = ['vendor/ts-fsrs.umd.js', 'js/kl.js', 'js/i18n.js', 'js/store.js', 'js/pin.js', 'js/srs.js', 'js/mastery.js', 'js/guard.js', 'js/speak.js', 'js/rewards.js', 'js/ai.js', 'js/validate.js', 'js/svg.js', 'js/valence-balance.js'];

function memoryStorage(initial) {
  const data = Object.assign({}, initial || {});
  return { data, getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); }, removeItem: (k) => { delete data[k]; } };
}

function load(opts) {
  opts = opts || {};
  const warnings = [];
  const ctx = { console: { log() {}, warn: (m) => warnings.push(String(m)), error: (m) => warnings.push(String(m)) }, Math, JSON, Date, Object, Array, String, Number, Promise, setTimeout, clearTimeout };
  ctx.globalThis = ctx; ctx.self = ctx;
  vm.createContext(ctx);
  const run = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  CORE.forEach(run);
  const KL = ctx.KL;
  KL.store.backend = opts.storage || memoryStorage();
  KL.ai.backend = opts.aiStorage || memoryStorage();
  KL.pin.backend = opts.pinStorage || memoryStorage();
  // widgets register through KL.ui-free code paths; give them a registry-only environment
  if (opts.manifest !== false) run('lessons/manifest.js');
  if (opts.lessons) {
    const only = Array.isArray(opts.lessons) ? opts.lessons : KL.nodeOrder;
    only.forEach((id) => { run('lessons/' + id + '/widgets.js'); run('lessons/' + id + '/lesson.js'); });
  }
  if (opts.exams) {   // monthly mock exams (js/mock-exams.js) + the reward and course code they use
    ['js/quick-gold.js', 'js/courses.js', 'js/mock-exams.js'].forEach(run);
    const only = Array.isArray(opts.exams) ? opts.exams : KL.mockExams.FILES;
    only.forEach((f) => run('exams/' + f + '.js'));
  }
  if (opts.now) { const fixed = new Date(opts.now); KL.now = () => new Date(fixed.getTime()); }
  KL.store.load();
  return { KL, ctx, warnings, run, ROOT };
}

/** The learning-path scripts in the order index.html loads them: js/skill-map.js … js/today.js (skill data, yêu cầu cần đạt,
 *  generated-question templates). Read from index.html so tests and tools never miss a newly added file. */
function pathScripts() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const all = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map((m) => m[1]);
  const a = all.indexOf('js/skill-map.js'), b = all.indexOf('js/today.js');
  if (a < 0 || b < a) throw new Error('index.html: js/skill-map.js … js/today.js not found in order');
  return all.slice(a, b + 1);
}

/** A whole-card AI picture written by KL.photoLesson (tools/anh-ai.js): one <image> of img/ai/<lesson>/<name>.jpg, nothing else.
 *  Lesson tests that demand drawn labels, counts or plain SVG skip these; tests/lesson-images.test.js checks them instead. */
const PHOTO_SVG = /^<svg viewBox="0 0 400 (?:225|400)" xmlns="http:\/\/www\.w3\.org\/2000\/svg"><image href="img\/ai\/[a-z0-9-]+\/[a-z0-9-]+\.jpg" x="0" y="0" width="400" height="(?:225|400)" preserveAspectRatio="xMidYMid meet"\/><\/svg>$/;
const isPhoto = (svg) => typeof svg === 'string' && PHOTO_SVG.test(svg);

/** A lesson video is either a YouTube search link, or (from 2026-12-16) a single watch link checked by oEmbed with its check date. */
function assertVideo(v) {
  const assert = require('assert');
  if (v.kind === 'video') {
    assert.match(v.verified || '', /^\d{4}-\d{2}-\d{2}$/, 'video needs verified date');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/, 'checked video is one watch link');
  } else {
    assert.equal(v.kind, 'search');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/results\?search_query=[^\s]+$/);
  }
}

module.exports = { load, memoryStorage, ROOT, pathScripts, isPhoto, assertVideo };
