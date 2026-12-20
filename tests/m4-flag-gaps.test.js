const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function makeStrictDom() {
  class TextNode {
    constructor(text) {
      this.nodeType = 3;
      this.textContent = String(text);
    }
  }
  class Fragment {
    constructor() {
      this.nodeType = 11;
      this.children = [];
    }
    appendChild(c) {
      if (c && c.nodeType === 11) {
        c.children.forEach((ch) => this.children.push(ch));
        c.children = [];
      } else if (c) {
        this.children.push(c);
      }
      return c;
    }
  }
  class El {
    constructor(tag) {
      if (typeof tag !== 'string' || !/^[a-z][a-z0-9-]*$/i.test(tag)) {
        const err = new Error("Failed to execute 'createElement' on 'Document': The tag name provided ('" + tag + "') is not a valid name.");
        err.name = 'InvalidCharacterError';
        throw err;
      }
      this.nodeType = 1;
      this.tagName = tag.toUpperCase();
      this.className = '';
      this.lang = '';
      this.children = [];
      this.attrs = {};
      this.listeners = {};
      this.style = {};
      this.hidden = false;
      this._text = '';
      this._html = '';
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; }
    hasAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k); }
    appendChild(c) {
      if (c && c.nodeType === 11) {
        c.children.forEach((ch) => this.children.push(ch));
        c.children = [];
      } else if (c) {
        this.children.push(c);
      }
      return c;
    }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    click() { (this.listeners.click || []).forEach((fn) => fn({ target: this })); }
    get classList() {
      const self = this;
      return {
        toggle(cls, force) {
          const set = new Set(self.className.split(/\s+/).filter(Boolean));
          if (force === true) set.add(cls);
          else if (force === false) set.delete(cls);
          else if (set.has(cls)) set.delete(cls);
          else set.add(cls);
          self.className = Array.from(set).join(' ');
        },
        contains(cls) { return self.className.split(/\s+/).includes(cls); }
      };
    }
    set innerHTML(v) { this._html = String(v); this.children = []; }
    get innerHTML() { return this._html; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() {
      return this._text + this.children.map((c) => c.textContent).join('');
    }
    querySelectorAll(sel) {
      const out = [];
      const match = (el) => {
        if (el.nodeType !== 1) return false;
        if (sel.startsWith('.')) return el.classList.contains(sel.slice(1));
        const m = sel.match(/^([a-z]+)?(?:\.([a-z0-9_-]+))?(?:\[([^=\]]+)(?:="([^"]+)")?\])?$/i);
        if (!m) return false;
        if (m[1] && el.tagName !== m[1].toUpperCase()) return false;
        if (m[2] && !el.classList.contains(m[2])) return false;
        if (m[3]) {
          const val = el.getAttribute(m[3]);
          if (val === null) return false;
          if (m[4] !== undefined && val !== m[4]) return false;
        }
        return true;
      };
      const walk = (el) => {
        for (const c of el.children) {
          if (match(c)) out.push(c);
          if (c.children) walk(c);
        }
      };
      walk(this);
      return out;
    }
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  }
  const docEl = new El('html');
  const body = new El('body');
  return {
    createElement: (t) => new El(t),
    createDocumentFragment: () => new Fragment(),
    createTextNode: (s) => new TextNode(s),
    documentElement: docEl,
    body,
    addEventListener: () => {},
    El
  };
}

function resolveRealJs(rel) {
  const candidates = [
    path.resolve(__dirname, '..', rel)
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Real app script not found for ' + rel);
}

function loadLessonEnv() {
  const dom = makeStrictDom();
  const widgets = {};
  let lesson = null;
  const ctxObj = {
    document: dom,
    localStorage: { getItem: () => null, setItem: () => {} },
    location: { search: '' },
    KL: {
      models: {},
      registerWidget(name, fn) { widgets[name] = fn; },
      registerLesson(l) { lesson = l; }
    }
  };
  ctxObj.window = ctxObj;
  ctxObj.globalThis = ctxObj;

  // Load real js/i18n.js and js/svg.js from repo to catch any API signature mismatch
  const i18nPath = resolveRealJs('js/i18n.js');
  const svgPath = resolveRealJs('js/svg.js');
  vm.runInNewContext(fs.readFileSync(i18nPath, 'utf8'), ctxObj, { filename: i18nPath });
  vm.runInNewContext(fs.readFileSync(svgPath, 'utf8'), ctxObj, { filename: svgPath });

  const dir = __dirname;
  const wPath = fs.existsSync(path.join(dir, 'widgets.js'))
    ? path.join(dir, 'widgets.js')
    : path.resolve(dir, '../lessons/m4-flag-gaps/widgets.js');
  const lPath = fs.existsSync(path.join(dir, 'lesson.js'))
    ? path.join(dir, 'lesson.js')
    : path.resolve(dir, '../lessons/m4-flag-gaps/lesson.js');
  vm.runInNewContext(fs.readFileSync(wPath, 'utf8'), ctxObj, { filename: wPath });
  vm.runInNewContext(fs.readFileSync(lPath, 'utf8'), ctxObj, { filename: lPath });
  return { dom, widgets, lesson, models: ctxObj.KL.models, KL: ctxObj.KL };
}

function assertBilingualNode(el, label) {
  const vi = el.querySelector('.vi');
  const en = el.querySelector('.en');
  assert.ok(vi && vi.lang === 'vi' && vi.textContent.trim().length > 0, label + ' must render real .vi span');
  assert.ok(en && en.lang === 'en' && en.textContent.trim().length > 0, label + ' must render real .en span');
}

test('m4-flag-gaps: real i18n.node signature guard catches invalid tag names', () => {
  const { dom, KL } = loadLessonEnv();
  assert.throws(() => dom.createElement('Stage 1 — Predict'), { name: 'InvalidCharacterError' });
  assert.throws(() => KL.i18n.node('Xin chào', 'Hello world'), { name: 'InvalidCharacterError' });
  const okNode = KL.i18n.node({ vi: 'Xin chào', en: 'Hello' });
  assert.equal(okNode.className, 'bi');
  assertBilingualNode(okNode, 'KL.i18n.node({vi,en})');
});

test('m4-flag-gaps: model math, n=1 edge case, and rope fit checks', () => {
  const { models } = loadLessonEnv();
  const { stringLength, fitCheck } = models['m4-flag-gaps/bunting-string'];

  // Edge case: 1 flag has 0 internal gaps
  const one = stringLength(1, 15, 5, 10);
  assert.equal(one.gaps, 0);
  assert.equal(one.gapsTotal, 0);
  assert.equal(one.total, 35);
  assert.equal(stringLength(1, 15, 10, 10).total, 35);

  // Baseline 3 flags
  const base = stringLength(3, 15, 5, 10);
  assert.equal(base.gaps, 2);
  assert.equal(base.total, 75);
  const fBase = fitCheck(base.total, 100);
  assert.equal(fBase.diff, 25);
  assert.equal(fBase.status, 'enough');

  // 5 flags short on 100 cm rope
  const five = stringLength(5, 15, 5, 10);
  assert.equal(five.gaps, 4);
  assert.equal(five.total, 115);
  const fFive = fitCheck(five.total, 100);
  assert.equal(fFive.diff, -15);
  assert.equal(fFive.status, 'short');

  // Stage 4 solve case: 5 flags (w=16, g=6, e=12) vs 120 cm
  const s4 = stringLength(5, 16, 6, 12);
  assert.equal(s4.total, 128);
  const fS4 = fitCheck(s4.total, 120);
  assert.equal(fS4.diff, -8);
  assert.equal(fS4.status, 'short');

  // Practice p1 and p6 verification
  assert.equal(stringLength(6, 14, 4, 11).total, 126);
  assert.equal(stringLength(13, 12, 5, 10).total, 236); // <= 240
  assert.equal(stringLength(14, 12, 5, 10).total, 253); // > 240
  assert.equal(stringLength(8, 18, 6, 10).total, 206); // Apply a1
});

test('m4-flag-gaps: widget mounts with real i18n/svg, completes 4 stages, and renders bilingual captions', () => {
  const { dom, widgets } = loadLessonEnv();
  const host = dom.createElement('div');
  const doneIds = [];
  widgets['m4-flag-gaps/bunting-string'](host, { done: (id) => doneIds.push(id) });

  const s1 = host.querySelector('.w-stage-1');
  const s2 = host.querySelector('.w-stage-2');
  const s3 = host.querySelector('.w-stage-3');
  const s4 = host.querySelector('.w-stage-4');

  // Bilingual titles in all 4 stages rendered via real KL.i18n.node
  assertBilingualNode(s1.querySelector('.w-stage-title'), 'Stage 1 title');
  assertBilingualNode(s2.querySelector('.w-stage-title'), 'Stage 2 title');
  assertBilingualNode(s3.querySelector('.w-stage-title'), 'Stage 3 title');
  assertBilingualNode(s4.querySelector('.w-stage-title'), 'Stage 4 title');

  // Real KL.svg.t bilingual SVG markup inside Stage 2
  const svgMarkup = s2.querySelector('.w-svg-box').innerHTML;
  assert.ok(svgMarkup.includes('<g class="bi-svg">'), 'SVG must use real KL.svg.t bi-svg groups');
  assert.ok(svgMarkup.includes('class="vi"') && svgMarkup.includes('class="en"'), 'SVG must include both VI and EN labels');

  // Initially only Stage 1 is visible
  assert.equal(s1.hidden, false);
  assert.equal(s2.hidden, true);
  assert.equal(s2.getAttribute('aria-hidden'), 'true');
  assert.equal(s2.style.display, 'none');
  assert.equal(s3.hidden, true);
  assert.equal(s4.hidden, true);

  // Premature clicks in Stages 2/3/4 are ignored
  host.querySelector('button[data-n="5"]').click();
  host.querySelector('button[data-exp="n_minus_1"]').click();
  host.querySelector('button[data-solve="128_short"]').click();
  assert.deepEqual(doneIds, []);

  // Stage 1 accepts ANY prediction (even 'enough') and unlocks Stage 2
  host.querySelector('button[data-pred="enough"]').click();
  assert.deepEqual(doneIds, ['predict']);
  assert.equal(s2.hidden, false);
  assert.equal(s3.hidden, true);
  assertBilingualNode(s1.querySelector('.w-feedback'), 'Stage 1 feedback');

  // Stage 2 requires BOTH 5 flags AND 1 flag before unlocking Stage 3
  host.querySelector('button[data-n="5"]').click();
  assert.equal(s3.hidden, true);
  assertBilingualNode(s2.querySelector('.w-readout'), 'Stage 2 readout');
  host.querySelector('button[data-n="1"]').click();
  assert.equal(s3.hidden, false);
  assert.deepEqual(doneIds, ['predict', 'try']);
  assertBilingualNode(s2.querySelector('.w-feedback'), 'Stage 2 hint');

  // Stage 3 wrong explanation keeps Stage 4 hidden
  host.querySelector('button[data-exp="equal_n"]').click();
  assert.equal(s4.hidden, true);

  // Stage 3 right explanation unlocks Stage 4
  host.querySelector('button[data-exp="n_minus_1"]').click();
  assert.equal(s4.hidden, false);
  assert.deepEqual(doneIds, ['predict', 'try', 'explain']);
  assertBilingualNode(s3.querySelector('.w-feedback'), 'Stage 3 feedback');

  // Stage 4 solve completes the widget
  host.querySelector('button[data-solve="128_short"]').click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain', 'solve']);
  assertBilingualNode(s4.querySelector('.w-feedback'), 'Stage 4 feedback');
});

test('m4-flag-gaps: lesson answers, counterexample, and disjoint numeric targets', () => {
  const { lesson } = loadLessonEnv();
  assert.equal(lesson.id, 'm4-flag-gaps');
  assert.equal(lesson.grade, 4);
  const p1 = lesson.steps.practice.questions.find((q) => q.id === 'm4fg-p1');
  const p6 = lesson.steps.practice.questions.find((q) => q.id === 'm4fg-p6');
  assert.equal(p1.answer, 126);
  assert.equal(p6.answer, 13);
  const a2 = lesson.steps.apply.questions.find((q) => q.id === 'm4fg-a2');
  assert.ok(a2.options.some((o) => o.correct && o.text.vi.includes('g = 4 cm')));
});
