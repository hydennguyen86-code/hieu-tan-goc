/* [Gemini] Tests for m2-points-lines (grade 2, Toán 2 · Điểm, đoạn thẳng, đường thẳng, ba điểm thẳng hàng).
 * Checks: pure model (>= 300 triples, cross product = 0, lineEnds clipping),
 * board non-collinear deviation >= 30 units, interactive widget (strict 3-arg KL.ui.h,
 * no className, keyboard focus retention, wrong-order safety, predict tab done even when wrong),
 * and option length balance.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-points-lines';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/ruler'];
const M = widget.model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [k, v] of Object.entries(value)) {
    if (k !== 'svg') yield* lessonEntries(v, `${path}.${k}`);
  }
}

test('model.collinear agrees with cross product = 0 across >= 300 point triples', () => {
  let count = 0;
  let colCount = 0;
  let nonColCount = 0;
  for (let x1 = 0; x1 <= 90; x1 += 30) {
    for (let y1 = 0; y1 <= 40; y1 += 20) {
      for (let dx = -30; dx <= 30; dx += 15) {
        for (let dy = -20; dy <= 20; dy += 20) {
          if (dx === 0 && dy === 0) continue;
          const a = { x: x1, y: y1 };
          const b = { x: x1 + dx, y: y1 + dy };
          const cCol = { x: x1 + 2 * dx, y: y1 + 2 * dy };
          const cr1 = (b.x - a.x) * (cCol.y - a.y) - (b.y - a.y) * (cCol.x - a.x);
          assert.equal(cr1, 0);
          assert.equal(M.collinear(a, b, cCol), true);
          colCount++;
          count++;

          const cOff = dx !== 0 ? { x: x1 + 2 * dx, y: y1 + 2 * dy + 35 } : { x: x1 + 35, y: y1 + 2 * dy };
          const cr2 = (b.x - a.x) * (cOff.y - a.y) - (b.y - a.y) * (cOff.x - a.x);
          assert.notEqual(cr2, 0);
          assert.equal(M.collinear(a, b, cOff), false);
          nonColCount++;
          count++;
        }
      }
    }
  }
  assert.ok(count >= 300, `Expected >= 300 triples, got ${count}`);
  assert.ok(colCount >= 150);
  assert.ok(nonColCount >= 150);
});

test('model.lineEnds clips horizontal, vertical, and slanted lines to box boundary', () => {
  const box = M.BOX;
  const cases = [
    [{ x: 100, y: 80 }, { x: 250, y: 80 }],
    [{ x: 190, y: 50 }, { x: 190, y: 150 }],
    [{ x: 80, y: 162 }, { x: 200, y: 112 }],
    [{ x: 70, y: 48 }, { x: 310, y: 168 }]
  ];
  for (const [a, b] of cases) {
    const ends = M.lineEnds(a, b, box);
    assert.ok(ends && ends.length === 2);
    for (const p of ends) {
      const onEdge =
        Math.abs(p.x - box.x0) < 0.2 || Math.abs(p.x - box.x1) < 0.2 ||
        Math.abs(p.y - box.y0) < 0.2 || Math.abs(p.y - box.y1) < 0.2;
      assert.ok(onEdge, `Endpoint (${p.x},${p.y}) not on box edge`);
      assert.ok(M.distToLine(a, b, p) < 0.2, 'Clipped endpoint must lie on line');
    }
  }
  assert.equal(M.lineEnds({ x: 50, y: 50 }, { x: 50, y: 50 }, box), null);
});

test('board points have horizontal, vertical, slanted collinear triples and >= 30px deviation for all non-collinear triples', () => {
  const pts = M.BOARD_POINTS;
  let colCount = 0;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      for (let k = j + 1; k < pts.length; k++) {
        const a = pts[i], b = pts[j], c = pts[k];
        if (M.collinear(a, b, c)) {
          colCount++;
        } else {
          const d = M.distToLine(a, b, c);
          assert.ok(d >= 30, `Non-collinear triple ${a.id},${b.id},${c.id} has small deviation ${d}`);
        }
      }
    }
  }
  assert.ok(colCount >= 5, `Expected >= 5 collinear triples on board, got ${colCount}`);
  const pp = M.PREDICT_POINTS;
  assert.equal(M.collinear(pp[0], pp[1], pp[2]), true);
});

test('every question has 3 picture options, balanced VI/EN lengths and spread positions', () => {
  const all = [hook, ...questions];
  assert.equal(all.length, 9);
  let viLong = 0, viShort = 0, enLong = 0, enShort = 0;
  const posCount = [0, 0, 0];
  for (const q of all) {
    const label = q.id || 'hook';
    assert.equal(q.options.length, 3, label);
    const ansIdx = q === hook ? q.answer : q.options.findIndex(o => o.correct);
    assert.ok(ansIdx >= 0 && ansIdx <= 2, label);
    posCount[ansIdx]++;
    for (const o of q.options) {
      assert.match(o.svg, /^<svg\b[\s\S]*<\/svg>$/, label);
      assert.ok(o.alt?.vi?.trim() && o.alt?.en?.trim(), label);
    }
    const viLens = q.options.map(o => o.text.vi.trim().length);
    const enLens = q.options.map(o => o.text.en.trim().length);
    const viA = viLens[ansIdx], enA = enLens[ansIdx];
    if (viA > Math.max(...viLens.filter((_, i) => i !== ansIdx))) viLong++;
    if (viA < Math.min(...viLens.filter((_, i) => i !== ansIdx))) viShort++;
    if (enA > Math.max(...enLens.filter((_, i) => i !== ansIdx))) enLong++;
    if (enA < Math.min(...enLens.filter((_, i) => i !== ansIdx))) enShort++;
  }
  const lim = Math.floor(all.length / 3);
  assert.ok(viLong <= lim, `VI longest ${viLong} > ${lim}`);
  assert.ok(viShort <= lim, `VI shortest ${viShort} > ${lim}`);
  assert.ok(enLong <= lim, `EN longest ${enLong} > ${lim}`);
  assert.ok(enShort <= lim, `EN shortest ${enShort} > ${lim}`);
  assert.equal(posCount.join(','), '3,3,3');
});

test('English text has no Vietnamese diacritics, spoken VI is clean, and out-of-scope terms are absent', () => {
  const viet = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), viet, `${path}.en`);
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[=<>+−×÷]/, path);
    }
  }
  const raw = JSON.stringify(lesson).toLowerCase();
  assert.equal(/\btrung điểm\b/.test(raw), false);
  assert.equal(/\bđiểm ở giữa\b/.test(raw), false);
  assert.equal(/\bmidpoint\b/.test(raw), false);
});

test('strict fake DOM (3-arg h, rejects className) tests ruler widget, focus retention, predict-even-when-wrong & post-done clicks', () => {
  function makeNode(tag) {
    const el = {
      tagName: tag.toUpperCase(),
      attrs: {}, children: [], listeners: {}, textContent: '', hidden: false, disabled: false, _innerHTML: '',
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k] ?? null; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      click() {
        if (this.disabled) return;
        for (const fn of (this.listeners.click || [])) fn({ preventDefault() {}, target: this });
      },
      querySelectorAll(sel) {
        const out = [];
        const walk = n => {
          if (!n || typeof n !== 'object') return;
          const m = sel.match(/\[(data-[\w-]+)="?([^"\]]+)"?\]/);
          if (m && n.attrs?.[m[1]] === m[2]) out.push(n);
          for (const c of (n.children || [])) walk(c);
        };
        walk(this);
        return out;
      },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    };
    Object.defineProperty(el, 'innerHTML', {
      get() { return this._innerHTML; },
      set(html) { this._innerHTML = String(html); }
    });
    return el;
  }

  const prevDoc = globalThis.document, prevUi = KL.ui, prevSvg = KL.svg.create, prevSpeak = KL.speak;
  let spoken = 0;
  const fakeDoc = {
    head: makeNode('head'),
    createElement: t => makeNode(t),
    createElementNS: (_ns, t) => makeNode(t),
    createTextNode: t => ({ nodeType: 3, textContent: String(t) }),
    getElementById: () => null
  };
  globalThis.document = fakeDoc;
  function strictH(tagSpec, attrs, children) {
    assert.ok(arguments.length <= 3, 'KL.ui.h only accepts at most 3 arguments');
    const parts = tagSpec.split('.');
    const el = makeNode(parts[0] || 'div');
    if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
    if (attrs) {
      assert.equal('className' in attrs, false, 'use "class", not "className"');
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'text') el.textContent = String(v);
        else if (k === 'hidden') el.hidden = !!v;
        else if (k.startsWith('on') && k === k.toLowerCase() && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v != null && v !== false) el.setAttribute(k, String(v));
      }
    }
    const list = Array.isArray(children) ? children : (children != null ? [children] : []);
    for (const c of list) el.appendChild(typeof c === 'string' ? fakeDoc.createTextNode(c) : c);
    return el;
  }
  KL.ui = { h: strictH, bi: o => strictH('span', { text: o?.vi || '' }), clear: el => { el.children = []; el.textContent = ''; return el; }, addStyle: () => {} };
  KL.svg.create = (w, h) => { const s = makeNode('svg'); s.setAttribute('viewBox', `0 0 ${w} ${h}`); return s; };
  KL.speak = { say: () => { spoken++; }, textFor: prevSpeak?.textFor };

  try {
    const host = makeNode('div');
    const done = new Set();
    widget(host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'nothing done before clicking');
    assert.equal(spoken, 0, 'opening message not spoken');
    assert.ok(host.querySelector('[data-role="pl-msg"]').children.length > 0);

    const board = host.querySelector('[data-role="pl-board"]');
    const btnPlace = host.querySelector('[data-role="btn-place"]');
    assert.equal(btnPlace.disabled, true);
    btnPlace.click();
    assert.equal(done.size, 0);

    // Persistent button node keeps keyboard focus
    const btnA = host.querySelector('[data-role="pt-A"]');
    btnA.click();
    assert.strictEqual(host.querySelector('[data-role="pt-A"]'), btnA, 'point button must stay same DOM node');
    host.querySelector('[data-role="pt-B"]').click();
    host.querySelector('[data-role="pt-C"]').click();
    assert.equal(btnPlace.disabled, false);
    btnPlace.click();
    assert.equal(board.getAttribute('data-collinear'), '1');
    assert.equal(done.has('find-collinear'), true);
    assert.equal(done.has('find-not-collinear'), false);

    // Reset and pick non-collinear A, B, D
    host.querySelector('[data-role="btn-reset"]').click();
    host.querySelector('[data-role="pt-A"]').click();
    host.querySelector('[data-role="pt-B"]').click();
    host.querySelector('[data-role="pt-D"]').click();
    btnPlace.click();
    assert.equal(board.getAttribute('data-collinear'), '0');
    assert.equal(done.has('find-not-collinear'), true);

    // Predict tab: Place ruler disabled before guess
    host.querySelector('[data-role="tab-predict"]').click();
    const btnPred = host.querySelector('[data-role="btn-pred-check"]');
    assert.equal(btnPred.disabled, true);
    btnPred.click();
    assert.equal(done.has('predict-slanted'), false);

    // Wrong guess ('no') + Place ruler STILL completes predict-slanted
    host.querySelector('[data-role="guess-no"]').click();
    assert.equal(btnPred.disabled, false);
    btnPred.click();
    assert.equal(board.getAttribute('data-pred-checked'), '1');
    assert.equal(done.has('predict-slanted'), true);

    // Re-guessing hides previous ruler result
    host.querySelector('[data-role="guess-yes"]').click();
    assert.equal(board.getAttribute('data-pred-checked'), '0');
    btnPred.click();
    assert.equal(board.getAttribute('data-pred-checked'), '1');

    // Post-completion clicks stay safe
    host.querySelector('[data-role="tab-explore"]').click();
    host.querySelector('[data-role="pt-G"]').click();
    host.querySelector('[data-role="pt-D"]').click();
    host.querySelector('[data-role="pt-C"]').click();
    btnPlace.click();
    assert.ok(spoken >= 10);
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvg;
    KL.speak = prevSpeak;
  }
});
