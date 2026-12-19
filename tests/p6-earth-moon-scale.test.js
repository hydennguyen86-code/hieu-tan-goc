'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function loadLessonEnv() {
  const ctx = {
    window: null,
    globalThis: null,
    KL: {
      lessons: {},
      widgets: {},
      models: {},
      registerLesson(l) { this.lessons[l.id] = l; },
      registerWidget(id, fn) { this.widgets[id] = fn; },
      i18n: {
        plain(b) { return typeof b === 'string' ? b : (b && (b.vi || b.en)) || ''; },
        strip(s) { return String(s || ''); },
        node(b) { return { nodeType: 3, textContent: typeof b === 'string' ? b : (b && b.vi) || '' }; }
      }
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  ctx.document = {
    createElementNS(ns, tag) {
      const attrs = {};
      const children = [];
      return {
        tagName: tag,
        attrs,
        children,
        style: {},
        setAttribute(k, v) { attrs[k] = String(v); },
        getAttribute(k) { return attrs[k]; },
        appendChild(c) { children.push(c); return c; }
      };
    }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/svg.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/p6-earth-moon-scale/widgets.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/p6-earth-moon-scale/lesson.js'), 'utf8'), ctx);
  return ctx;
}

function makeFakeDoc() {
  function makeEl(tag) {
    const attrs = {};
    const listeners = {};
    const children = [];
    const cls = new Set();
    return {
      tagName: tag,
      attrs,
      children,
      style: {},
      disabled: false,
      value: '',
      _html: '',
      set innerHTML(v) { this._html = String(v); },
      get innerHTML() { return this._html; },
      set className(v) { cls.clear(); String(v).split(/\s+/).filter(Boolean).forEach((c) => cls.add(c)); },
      get className() { return Array.from(cls).join(' '); },
      classList: { toggle(c, f) { if (f) cls.add(c); else cls.delete(c); } },
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return attrs[k]; },
      appendChild(c) { if (c && c.nodeType === 3) { this.textContent = (this.textContent || '') + c.textContent; } children.push(c); return c; },
      addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      dispatch(ev) { (listeners[ev] || []).forEach((fn) => fn({ target: this })); }
    };
  }
  return {
    createElement: makeEl,
    createElementNS(ns, tag) { return makeEl(tag); }
  };
}

function walkElements(node, out) {
  out.push(node);
  (node.children || []).forEach((c) => walkElements(c, out));
  return out;
}

/* Rule 21 & 76: every VI/plain font-size in static SVG must be >= 18 (EN auto-scaled 0.8x by KL.svg.t) */
function assertMinViFontSize(svg, label, minSize) {
  const re = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let m;
  while ((m = re.exec(svg)) !== null) {
    if (/class="[^"]*\ben\b/.test(m[1])) continue;
    const fm = m[1].match(/font-size="(\d+(?:\.\d+)?)"/);
    if (fm) assert.ok(parseFloat(fm[1]) >= minSize, `${label}: font-size ${fm[1]} < ${minSize}`);
  }
}

/* Rule 77: rendered VI font size on 390px phone (~340px card) must be >= 17.5px */
function assertPhoneViFontSize(svg, label) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, `${label}: missing viewBox`);
  const vbW = parseFloat(vb[1]);
  const re = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let m;
  while ((m = re.exec(svg)) !== null) {
    if (/class="[^"]*\ben\b/.test(m[1])) continue;
    const fm = m[1].match(/font-size="(\d+(?:\.\d+)?)"/);
    if (fm) {
      const rendered = (parseFloat(fm[1]) * 340) / vbW;
      assert.ok(rendered >= 17.5, `${label}: rendered VI font ${rendered.toFixed(2)}px < 17.5px (fs=${fm[1]}, vbW=${vbW}) on "${m[2]}"`);
    }
  }
}

test('p6-earth-moon-scale: pure model checks NASA scale ratios, lime Moon pick, and 8 m classroom fit', () => {
  const ctx = loadLessonEnv();
  const M = ctx.KL.models['p6-earth-moon-scale/scale-lab'];
  assert.ok(M, 'model registered');

  assert.ok(Math.abs(M.SIZE_RATIO - 3474 / 12742) < 1e-6);
  assert.ok(Math.abs(M.DIST_RATIO - 384400 / 12742) < 1e-6);

  const s20 = M.computeScale(20);
  assert.equal(s20.earthCm, 20);
  assert.ok(Math.abs(s20.moonCm - 5.5) <= 0.1);
  assert.ok(Math.abs(s20.distM - 6.0) <= 0.1);
  assert.equal(s20.fitsRoom, true);

  const s32 = M.computeScale(32);
  assert.ok(s32.distM > 8);
  assert.equal(s32.fitsRoom, false);

  const st = M.createModel();
  const wrong = M.submitMoonPick(st, 'orange');
  assert.equal(wrong.correct, false);
  assert.equal(st.predicted, false);
  assert.ok(!/chanh|5,5/.test(wrong.msg.vi), 'Rule 60: wrong pick must not leak lime / 5,5 cm');

  const right = M.submitMoonPick(st, 'lime');
  assert.equal(right.correct, true);
  assert.equal(M.getTaskStates(st)['predict-moon-ball'], true);
  assert.equal(M.getTaskStates(st)['test-sizes'], false);

  M.setEarthCm(st, 12);
  M.setEarthCm(st, 32);
  assert.equal(M.getTaskStates(st)['test-sizes'], true);
});

test('p6-earth-moon-scale: widget locks slider until Moon object pick, uses VI decimal comma, Rule 77 font, tracks tasks', () => {
  const ctx = loadLessonEnv();
  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  const done = {};
  ctx.KL.widgets['p6-earth-moon-scale/scale-lab'](host, { onTask(id, ok) { done[id] = ok; } });

  const all = walkElements(host, []);
  const slider = all.find((e) => e.tagName === 'input');
  const btnLime = all.find((e) => e.tagName === 'button' && e.getAttribute('data-moon-pick') === 'lime');
  assert.equal(slider.disabled, true);
  assert.ok(!done['predict-moon-ball']);

  btnLime.dispatch('click');
  assert.equal(slider.disabled, false);
  assert.equal(done['predict-moon-ball'], true);

  slider.value = '12';
  slider.dispatch('input');
  slider.value = '32';
  slider.dispatch('input');
  assert.equal(done['test-sizes'], true);

  // Rule 77: widget SVG phone-width rendered VI font >= 17.5px
  const svgEl = all.find((e) => e.tagName === 'svg');
  assert.ok(svgEl, 'widget SVG exists');
  assertPhoneViFontSize(`<svg viewBox="${svgEl.getAttribute('viewBox')}">${svgEl.innerHTML}</svg>`, 'widget-svg');

  // Rule 21: VI readout uses decimal comma, not dot
  const stats = all.find((e) => e.className === 'wk-msg' && /Trái Đất: 32 cm/.test(e.textContent || ''));
  assert.ok(stats, 'stats readout updated');
  assert.ok(stats.textContent.includes(','), 'VI readout uses decimal comma');
  assert.ok(!/\d+\.\d+/.test(stats.textContent), 'VI readout has no decimal dot');
});

test('p6-earth-moon-scale: Rule 70 true-scale SVG ratio, Rule 76/77 font sizes, Rule 52 no leaks, independent arithmetic', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['p6-earth-moon-scale'];
  assert.ok(L);

  const distSvg = L.steps.why.blocks[0].items[1].svg;
  const eM = distSvg.match(/<circle cx="([\d.]+)" cy="[\d.]+" r="([\d.]+)"[^>]*data-true-earth="1"/);
  const mM = distSvg.match(/<circle cx="([\d.]+)" cy="[\d.]+" r="([\d.]+)"[^>]*data-true-moon="1"/);
  assert.ok(eM && mM, 'true-scale Earth and Moon markers exist');
  const dPx = parseFloat(eM[2]) * 2;
  const gapPx = parseFloat(mM[1]) - parseFloat(eM[1]);
  const ratio = gapPx / dPx;
  assert.ok(Math.abs(ratio - 384400 / 12742) < 0.1, `distance ratio ${ratio} should match ~30.17`);
  assert.ok(Math.abs(parseFloat(mM[2]) / parseFloat(eM[2]) - 3474 / 12742) < 0.02, 'Moon/Earth radius ratio ~0.273');

  // Rule 52: hook reveal & summary must not leak p4 or p3
  assert.ok(!L.steps.hook.reveal.vi.includes('vẫn vừa trong lớp học dài 8 m'), 'hook reveal must not leak 8 m fit');
  assert.ok(!L.steps.summary.figure.svg.includes('tỉ lệ duy nhất'), 'summary map must not leak p3');

  const svgs = [
    ['hook', L.steps.hook.figure.svg],
    ['why-0', L.steps.why.blocks[0].items[0].svg],
    ['why-1', L.steps.why.blocks[0].items[1].svg],
    ['summary', L.steps.summary.figure.svg],
    ['connect', L.steps.practice.questions.find((x) => x.id === 'p6em-p4').figure.svg]
  ];
  L.steps.summary.keyPoints.forEach((kp, i) => svgs.push(['kp-' + i, kp.svg]));
  svgs.forEach(([name, svg]) => assertMinViFontSize(svg, name, 18));

  // Rule 77: Why figures must keep rendered VI font >= 17.5px at 340px width
  assertPhoneViFontSize(L.steps.why.blocks[0].items[0].svg, 'why-0');
  assertPhoneViFontSize(L.steps.why.blocks[0].items[1].svg, 'why-1');

  const p2 = L.steps.practice.questions.find((x) => x.id === 'p6em-p2');
  assert.equal(p2.answer, Math.round(100 * 0.27));

  assert.ok(L.videos.every((v) => v.kind === 'search' || (v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url))));
});
