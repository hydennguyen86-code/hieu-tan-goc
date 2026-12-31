'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-estimate-tens';
const { KL } = load({ lessons: [id] });
const widgetFn = KL.widgets[id + '/jar'];
const model = widgetFn.model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];
const byId = new Map(questions.map(q => [q.id, q]));

function attr(tag, name) {
  return tag?.match(new RegExp('\\s' + name + '\\s*=\\s*([\'"])(.*?)\\1'))?.[2];
}
function hasClass(tag, name) {
  return (attr(tag, 'class') || '').split(/\s+/).includes(name);
}
function withClass(svg, name) {
  return [...svg.matchAll(/<[a-z][\w:-]*\b[^>]*>/gi)].filter(([tag]) => hasClass(tag, name));
}
function pointsOf(svg, cls) {
  return withClass(svg, cls).map(([tag]) => ({
    x: Number(attr(tag, 'data-x')),
    y: Number(attr(tag, 'data-y'))
  }));
}
function insideLoopCount(svg, cls) {
  const [loop] = withClass(svg, 'sample-loop');
  assert.ok(loop, 'missing .sample-loop');
  const cx = Number(attr(loop[0], 'cx'));
  const cy = Number(attr(loop[0], 'cy'));
  const rx = Number(attr(loop[0], 'rx'));
  const ry = Number(attr(loop[0], 'ry'));
  return pointsOf(svg, cls).filter(p => ((p.x - cx) / rx) ** 2 + ((p.y - cy) / ry) ** 2 < 1).length;
}
function minDist(pts) {
  let best = Infinity;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
      if (d < best) best = d;
    }
  }
  return best;
}

function makeFakeDom() {
  function makeEl(tag) {
    const el = {
      tagName: String(tag).toUpperCase(),
      attrs: {},
      children: [],
      listeners: {},
      textContent: '',
      innerHTML: '',
      hidden: false,
      disabled: false,
      setAttribute(k, v) { el.attrs[k] = String(v); },
      getAttribute(k) { return k in el.attrs ? el.attrs[k] : null; },
      appendChild(child) { if (child) el.children.push(child); return child; },
      removeChild(child) { const i = el.children.indexOf(child); if (i >= 0) el.children.splice(i, 1); return child; },
      addEventListener(type, fn) { (el.listeners[type] = el.listeners[type] || []).push(fn); },
      click() { if (el.disabled) return; for (const fn of el.listeners.click || []) fn({ target: el, currentTarget: el }); }
    };
    Object.defineProperty(el, 'firstChild', { get() { return el.children[0] || null; } });
    return el;
  }
  function findAll(root, pred, out = []) {
    if (pred(root)) out.push(root);
    for (const c of root.children || []) findAll(c, pred, out);
    return out;
  }
  const fakeDoc = {
    createElement(tag) { return makeEl(tag); },
    createElementNS(ns, tag) { return makeEl(tag); },
    createTextNode(t) { return { nodeType: 3, textContent: String(t), children: [] }; },
    head: makeEl('head'),
    getElementById() { return null; }
  };
  function attach(kl, vmCtx) {
    vmCtx.document = fakeDoc;
    kl.ui = {
      h(sel, attrs, children) {
        assert.ok(arguments.length <= 3, 'KL.ui.h takes at most 3 arguments');
        const el = makeEl(sel || 'div');
        if (attrs && typeof attrs === 'object') {
          assert.ok(!('className' in attrs), 'use class instead of className');
          for (const [k, v] of Object.entries(attrs)) {
            if (k === 'text') el.textContent = String(v);
            else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
            else if (v !== undefined && v !== null) el.setAttribute(k, v);
          }
        }
        const list = Array.isArray(children) ? children : (children ? [children] : []);
        for (const ch of list) if (ch) el.appendChild(typeof ch === 'string' ? fakeDoc.createTextNode(ch) : ch);
        return el;
      },
      bi(x) {
        const sp = makeEl('span');
        sp.textContent = typeof x === 'string' ? x : (x && (x.vi || x.en) || '');
        return sp;
      },
      clear(el) { el.children = []; el.textContent = ''; return el; },
      addStyle() {}
    };
    kl.svg.create = function (w, h) {
      const s = makeEl('svg');
      s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      return s;
    };
    kl.speak = { say() {} };
  }
  return { makeEl, findAll, attach };
}

test('model tens, rows and near hold for all non-midpoint n from 18 to 80', () => {
  for (let n = 18; n <= 80; n++) {
    if (n % 10 === 5) continue;
    const expectedTen = Math.round(n / 10) * 10;
    assert.equal(model.tens(n), expectedTen, 'tens(' + n + ')');
    assert.deepEqual({ ...model.rows(n) }, { full: Math.floor(n / 10), rem: n % 10 }, 'rows(' + n + ')');
    const exactRes = model.near(expectedTen, n);
    assert.equal(exactRes.exact, true, 'exact ' + n);
    assert.equal(exactRes.close, true, 'close ' + n);
    assert.equal(exactRes.diff, Math.abs(expectedTen - n), 'diff ' + n);
    const farGuess = expectedTen >= 50 ? expectedTen - 20 : expectedTen + 20;
    assert.equal(model.near(farGuess, n).close, false, 'far ' + n);
  }
});

test('all countable figures draw exact object counts, non-overlapping, with exact sample loop counts', () => {
  const cases = [
    ['hook', hook.figure.svg, 'obj-shell', 31, null],
    ['w-shells', byId.get('w-shells').figure.svg, 'obj-shell', 41, 10],
    ['w-buttons', byId.get('w-buttons').figure.svg, 'obj-button', 29, null],
    ['p-sample-err', byId.get('p-sample-err').figure.svg, 'obj-bean', 31, 6],
    ['p-connect-tens', byId.get('p-connect-tens').figure.svg, 'obj-stick', 58, 10]
  ];
  for (const [label, svg, cls, expectedTotal, expectedLoop] of cases) {
    const pts = pointsOf(svg, cls);
    assert.equal(pts.length, expectedTotal, label + ' total count');
    assert.ok(minDist(pts) >= 12.4, label + ' objects do not overlap (minDist=' + minDist(pts).toFixed(1) + ')');
    if (expectedLoop !== null) {
      assert.equal(insideLoopCount(svg, cls), expectedLoop, label + ' inside loop count');
    }
  }
  const count = (svg, cls) => svg.split('class="' + cls + '"').length - 1;
  assert.equal(count(byId.get('p-add-ten').figure.svg, 'obj-tray'), 29);
  assert.equal(count(byId.get('p-add-ten').figure.svg, 'obj-cup'), 10);
  assert.equal(count(byId.get('p-shelves').figure.svg, 'obj-book'), 50);
});

test('all estimation questions satisfy |n - target| <= 2 and |wrong - n| >= 15', () => {
  const estCases = [
    ['w-shells', 41, 40],
    ['p-connect-tens', 58, 60]
  ];
  for (const [qid, n, target] of estCases) {
    assert.ok(Math.abs(n - target) <= 2, qid + ' within 2 of round ten');
    const q = byId.get(qid);
    for (const opt of q.options) {
      const m = opt.text.vi.match(/\d+/);
      assert.ok(m, qid + ' option number');
      const val = Number(m[0]);
      if (opt.correct) assert.equal(val, target, qid + ' correct target');
      else assert.ok(Math.abs(val - n) >= 15, qid + ' wrong option at least 15 away: ' + val);
    }
  }
});

test('widget DOM interaction completes tasks strictly in order and handles repeated taps', () => {
  const dom = makeFakeDom();
  const { KL: kl2, ctx: vmCtx } = load({ lessons: [id] });
  dom.attach(kl2, vmCtx);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/jar'](host, { done: t => { if (!done.includes(t)) done.push(t); } });
  const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];

  assert.deepEqual(done, [], 'no task done before clicking');
  assert.ok(byRole('et-msg').children.length > 0, 'initial guidance shown');

  // Guessing before circling does not complete 'circle'
  byRole('guess-20').click();
  assert.deepEqual(done, []);

  // Circle 1 ten, then guess -> completes 'circle'
  byRole('btn-circle').click();
  assert.equal(byRole('jar-board').getAttribute('data-circled'), '1');
  byRole('guess-20').click();
  assert.deepEqual(done, ['circle']);

  // Line up basket 0 only -> not enough for 'count' (needs >= 2 baskets)
  byRole('btn-count').click();
  assert.deepEqual(done, ['circle']);
  byRole('basket-1').click();
  byRole('btn-count').click();
  assert.deepEqual(done, ['circle', 'count']);

  // Predict tab: tapping Line up before guessing does not complete 'predict'
  byRole('tab-predict').click();
  byRole('pred-count').click();
  assert.deepEqual(done, ['circle', 'count']);

  // Even a wrong prediction followed by Line up completes 'predict'
  byRole('pred-left').click();
  byRole('pred-count').click();
  assert.deepEqual(done, ['circle', 'count', 'predict']);
  assert.equal(byRole('jar-board').getAttribute('data-pred-revealed'), '1');

  // Picking another prediction hides old reveal cleanly
  byRole('pred-equal').click();
  assert.equal(byRole('jar-board').getAttribute('data-pred-revealed'), '0');
  byRole('pred-count').click();
  assert.equal(byRole('jar-board').getAttribute('data-pred-revealed'), '1');
});

test('option length balance (rule 17 & 93) in both VI and EN', () => {
  for (const lang of ['vi', 'en']) {
    let longest = 0, shortest = 0;
    for (const q of questions) {
      const lens = q.options.map(o => o.text[lang].length);
      const ci = q.options.findIndex(o => o.correct);
      const cLen = lens[ci];
      if (lens.every((l, i) => i === ci || cLen > l)) longest++;
      if (lens.every((l, i) => i === ci || cLen < l)) shortest++;
    }
    assert.ok(longest <= Math.floor(questions.length / 3), lang + ' longest=' + longest);
    assert.ok(shortest <= Math.floor(questions.length / 3), lang + ' shortest=' + shortest);
  }
});

test('the tray is equally dense inside and outside the guide loop, so an honest look gives the right ten', () => {
  const { layout } = KL.widgets[id + '/jar'].art;
  for (const n of [19, 41, 58, ...model.BASKETS.map(b => b.n)]) {
    const { loop, pts } = layout(n, 10);
    const d = pts.map(p => Math.hypot((p[0] - loop.cx) / loop.rx, (p[1] - loop.cy) / loop.ry));
    assert.equal(d.filter(v => v < 1).length, 10, n + ': ten in the loop');
    assert.ok(d.every(v => Math.abs(v - 1) * Math.min(loop.rx, loop.ry) > 8), n + ': the loop line stays clear of the objects');
    const seen = 10 * 340 * 164 / (Math.PI * loop.rx * loop.ry);
    assert.ok(Math.abs(seen / n - 1) < 0.25, n + ': by area it looks like ' + seen.toFixed(0));
  }
});
