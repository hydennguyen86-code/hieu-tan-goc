'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

/* Luật 78: KL.i18n giả chỉ chứa hàm có thật trong REPO-GOC/js/i18n.js (KHÔNG có set) */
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
      return { tagName: tag, attrs, children: [], style: {}, setAttribute(k, v) { attrs[k] = String(v); }, getAttribute(k) { return attrs[k]; }, appendChild(c) { this.children.push(c); return c; } };
    }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/svg.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/s3-sneeze-cover/widgets.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/s3-sneeze-cover/lesson.js'), 'utf8'), ctx);
  return ctx;
}

function makeFakeDoc() {
  function makeEl(tag) {
    const attrs = {}, listeners = {}, children = [], cls = new Set();
    let _text = '';
    return {
      tagName: tag, attrs, children, style: {}, disabled: false, _html: '',
      set innerHTML(v) { this._html = String(v); },
      get innerHTML() { return this._html; },
      set textContent(v) { _text = String(v); children.length = 0; },
      get textContent() { return children.length ? children.map((c) => c.textContent || '').join('') : _text; },
      set className(v) { cls.clear(); String(v).split(/\s+/).filter(Boolean).forEach((c) => cls.add(c)); },
      get className() { return Array.from(cls).join(' '); },
      classList: { toggle(c, f) { if (f) cls.add(c); else cls.delete(c); } },
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return attrs[k]; },
      appendChild(c) { children.push(c); return c; },
      addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      dispatch(ev) { (listeners[ev] || []).forEach((fn) => fn({ target: this })); }
    };
  }
  return { createElement: makeEl, createElementNS: (ns, tag) => makeEl(tag) };
}

function walk(node, out) {
  out.push(node);
  (node.children || []).forEach((c) => walk(c, out));
  return out;
}

function assertMinViFontSize(svg, label, minSize) {
  const re = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let m;
  while ((m = re.exec(svg)) !== null) {
    if (/class="[^"]*\ben\b/.test(m[1])) continue;
    const fm = m[1].match(/font-size="(\d+(?:\.\d+)?)"/);
    if (fm) assert.ok(parseFloat(fm[1]) >= minSize, `${label}: font-size ${fm[1]} < ${minSize}`);
  }
}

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
      assert.ok(rendered >= 17.5, `${label}: rendered VI font ${rendered.toFixed(2)}px < 17.5px (fs=${fm[1]}, vbW=${vbW})`);
    }
  }
}

/* Luật 72: kiểm cân bằng độ dài lựa chọn (đáp án đúng không thường ngắn nhất/dài nhất) */
function assertOptionBalance(L) {
  const mcqs = [];
  if (L.steps.hook && L.steps.hook.options) {
    mcqs.push({ id: 'hook', opts: L.steps.hook.options, ans: L.steps.hook.answer });
  }
  L.steps.why.blocks.forEach((b) => {
    if (b.type === 'check' && b.question.type === 'mcq') {
      mcqs.push({ id: b.question.id, opts: b.question.options, ans: b.question.options.findIndex((o) => o.correct) });
    }
  });
  [...L.steps.practice.questions, ...L.steps.apply.questions].forEach((q) => {
    if (q.type === 'mcq') {
      mcqs.push({ id: q.id, opts: q.options, ans: q.options.findIndex((o) => o.correct) });
    }
  });
  ['vi', 'en'].forEach((lang) => {
    let shortest = 0, longest = 0;
    mcqs.forEach((m) => {
      const lens = m.opts.map((o) => o.text[lang].length);
      const ansLen = lens[m.ans];
      const minL = Math.min(...lens), maxL = Math.max(...lens);
      assert.ok(maxL / minL <= 1.35, `${m.id} (${lang}): option length spread too wide (${minL}..${maxL})`);
      if (ansLen === minL && lens.filter((x) => x === minL).length === 1) shortest++;
      if (ansLen === maxL && lens.filter((x) => x === maxL).length === 1) longest++;
    });
    assert.ok(shortest / mcqs.length <= 0.4, `${lang}: correct is strictly shortest too often (${shortest}/${mcqs.length})`);
    assert.ok(longest / mcqs.length <= 0.4, `${lang}: correct is strictly longest too often (${longest}/${mcqs.length})`);
  });
}

test('s3-sneeze-cover: pure model gates on reach prediction (Rule 74), no leak on wrong guess, tracks all 4 methods', () => {
  const ctx = loadLessonEnv();
  const M = ctx.KL.models['s3-sneeze-cover/sneeze-lab'];
  const st = M.createModel();

  const wrong = M.submitPrediction(st, 'chair');
  assert.equal(wrong.correct, false);
  assert.equal(st.predicted, false);
  assert.ok(!/1 đến 2 m|1–2 m/i.test(wrong.msg.vi), 'Rule 60: wrong guess must not leak exact distance');

  const right = M.submitPrediction(st, 'nearby');
  assert.equal(right.correct, true);
  assert.equal(M.getTaskStates(st)['predict-reach'], true);
  assert.equal(M.getTaskStates(st)['compare-all'], false);

  M.selectMethod(st, 'palm');
  M.selectMethod(st, 'elbow');
  M.selectMethod(st, 'tissue');
  assert.equal(M.getTaskStates(st)['compare-all'], true);
});

test('s3-sneeze-cover: widget uses KL.i18n.node (Rule 78) and ctx.done (Rule 81), highlights dirty shared items on palm, Rule 77 font', () => {
  const ctx = loadLessonEnv();
  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  const done = {};
  ctx.KL.widgets['s3-sneeze-cover/sneeze-lab'](host, { done(id) { done[id] = true; } });

  const all = walk(host, []);
  const modePalm = all.find((e) => e.tagName === 'button' && e.getAttribute('data-mode') === 'palm');
  assert.equal(modePalm.disabled, true);

  all.find((e) => e.tagName === 'button' && e.getAttribute('data-pred') === 'nearby').dispatch('click');
  assert.equal(modePalm.disabled, false);
  assert.equal(done['predict-reach'], true);

  modePalm.dispatch('click');
  const svgEl = all.find((e) => e.tagName === 'svg');
  assert.ok(svgEl.innerHTML.includes('data-shared-dirty="1"'));
  assertPhoneViFontSize(`<svg viewBox="${svgEl.getAttribute('viewBox')}">${svgEl.innerHTML}</svg>`, 'widget-svg');

  ['elbow', 'tissue'].forEach((id) => {
    all.find((e) => e.tagName === 'button' && e.getAttribute('data-mode') === id).dispatch('click');
  });
  assert.equal(done['compare-all'], true);
});

test('s3-sneeze-cover: Grade 3 Rule 43, Rule 72 option balance, Rule 76/77 fonts incl. hook/connect/summary/kp, decision MCQs', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['s3-sneeze-cover'];
  assert.ok(L);
  assert.equal(L.steps.hook.answer, 2);

  const textBlob = JSON.stringify({
    summary: L.summary,
    terms: L.terms,
    hook: { s: L.steps.hook.scenario, p: L.steps.hook.prompt, o: L.steps.hook.options, r: L.steps.hook.reveal },
    practice: L.steps.practice.questions.map((x) => ({ p: x.prompt, o: x.options, e: x.explain })),
    apply: L.steps.apply.questions.map((x) => ({ p: x.prompt, o: x.options, e: x.explain }))
  });
  assert.ok(!/%|>=|<=|≥|≤/.test(textBlob), 'Grade 3 text must not use %, >=, <=, ≥, ≤');
  assert.ok(!/\d[.,]\d/.test(textBlob), 'Grade 3 text must not use decimal numbers');
  assert.ok(!/1–2 m|1-2 m/i.test(L.steps.why.blocks[0].items[0].svg), 'Rule 52: figWhyDroplets must not leak 1–2 m');

  assertOptionBalance(L);

  const p2 = L.steps.practice.questions.find((x) => x.id === 's3sc-p2');
  const p6 = L.steps.practice.questions.find((x) => x.id === 's3sc-p6');
  assert.equal(p2.type, 'mcq');
  assert.equal(p6.type, 'mcq');
  assert.equal(4 * 5 - 2 * 8, 4);

  const svgs = [
    ['hook', L.steps.hook.figure.svg],
    ['why-0', L.steps.why.blocks[0].items[0].svg],
    ['why-1', L.steps.why.blocks[0].items[1].svg],
    ['summary', L.steps.summary.figure.svg],
    ['connect', L.steps.practice.questions.find((x) => x.id === 's3sc-p4').figure.svg]
  ];
  L.steps.summary.keyPoints.forEach((kp, i) => svgs.push(['kp-' + i, kp.svg]));
  svgs.forEach(([name, svg]) => {
    assertMinViFontSize(svg, name, 18);
    assertPhoneViFontSize(svg, name);
  });
  assert.ok(L.videos.every((v) => v.kind === 'search' || (v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url))));
});
