/* [Fable] Test harness: loads the plain browser scripts into a Node vm context (no DOM).
 * Usage: const { load } = require('./helpers'); const { KL, ctx } = load({ lessons: true });
 *        load({ lessons: true, exams: true }) also loads the monthly mock exams (exams/*.js); exams: ['toan3-t1'] loads only those.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');

const CORE = ['vendor/ts-fsrs.umd.js', 'js/kl.js', 'js/i18n.js', 'js/store.js', 'js/pin.js', 'js/srs.js', 'js/mastery.js', 'js/guard.js', 'js/speak.js', 'js/rewards.js', 'js/ai.js', 'js/validate.js', 'js/svg.js'];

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

module.exports = { load, memoryStorage, ROOT };
