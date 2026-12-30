'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeNode(tag) {
  return {
    tagName: String(tag || 'div').toLowerCase(),
    attrs: {},
    children: [],
    textContent: '',
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k]; },
    appendChild(c) {
      if (typeof c === 'string') {
        this.children.push({ tagName: '#text', textContent: c, attrs: {}, children: [] });
      } else if (c) {
        this.children.push(c);
      }
      return c;
    }
  };
}

function findAll(node, pred, out = []) {
  if (!node || typeof node !== 'object') return out;
  if (pred(node)) out.push(node);
  if (Array.isArray(node.children)) {
    for (const c of node.children) findAll(c, pred, out);
  }
  return out;
}

function attachDomMocks(KL) {
  KL.svg.create = (w, h, opts) => {
    const s = makeNode('svg');
    s.setAttribute('viewBox', `0 0 ${w} ${h}`);
    if (opts && opts.role) s.setAttribute('role', opts.role);
    /* Match real js/svg.js: ignore data-* in opts */
    return s;
  };
  KL.svg.el = (tag, attrs, children) => {
    const n = makeNode(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    }
    if (Array.isArray(children)) {
      for (const c of children) n.appendChild(c);
    }
    return n;
  };
  KL.svg.biText = (x, y, txt, opts) => {
    const g = makeNode('g');
    g.setAttribute('class', 'bi-svg');
    const tVi = makeNode('text');
    tVi.setAttribute('class', 'vi');
    tVi.setAttribute('x', x);
    tVi.setAttribute('y', y);
    tVi.textContent = txt.vi;
    const tEn = makeNode('text');
    tEn.setAttribute('class', 'en');
    tEn.setAttribute('x', x);
    tEn.setAttribute('y', y + (opts && opts.size ? opts.size : 18));
    tEn.textContent = txt.en;
    g.appendChild(tVi);
    g.appendChild(tEn);
    return g;
  };
  KL.ui = {
    addStyle() {},
    clear(el) { el.children = []; },
    bi(txt) {
      const s = makeNode('span');
      s.textContent = txt.vi + ' | ' + txt.en;
      return s;
    },
    h(tag, props, children) {
      const n = makeNode(tag);
      if (props) {
        for (const [k, v] of Object.entries(props)) {
          if (typeof v === 'function') n[k] = v;
          else n.setAttribute(k, v);
        }
      }
      if (Array.isArray(children)) {
        for (const c of children) n.appendChild(c);
      }
      return n;
    }
  };
}

test('m5-mixed-numbers model round-trip and position', () => {
  const { KL, warnings } = load({ lessons: ['m5-mixed-numbers'] });
  assert.deepEqual(warnings, []);
  const widget = KL.widgets['m5-mixed-numbers/trays'];
  assert.equal(typeof widget, 'function');
  const M = widget.model;

  assert.ok(M.PUZZLES.length >= 5, 'at least 5 puzzles');
  for (const p of M.PUZZLES) {
    const m = M.toMixed(p.num, p.den);
    assert.ok(m.num > 0, `puzzle ${p.id} must have non-zero remainder`);
    assert.ok(m.whole >= 1 && m.whole <= 5);
    assert.ok(p.den >= 2 && p.den <= 10);
    const back = M.toFraction(m.whole, m.num, m.den);
    assert.equal(back.num, p.num);
    assert.equal(back.den, p.den);
  }

  for (let den = 2; den <= 10; den++) {
    for (let whole = 1; whole <= 5; whole++) {
      for (let num = 1; num < den; num++) {
        const f = M.toFraction(whole, num, den);
        const m = M.toMixed(f.num, f.den);
        assert.equal(m.whole, whole);
        assert.equal(m.num, num);
        assert.equal(m.den, den);
      }
    }
  }

  assert.ok(M.position(3, 1, 5) > M.position(2, 4, 5));
  assert.equal(M.position(2, 1, 4), 2.25);
});

test('m5-mixed-numbers widget renders exact slice counts and validates packing', () => {
  const { KL } = load({ lessons: ['m5-mixed-numbers'] });
  attachDomMocks(KL);
  const widget = KL.widgets['m5-mixed-numbers/trays'];
  const M = widget.model;

  const host = makeNode('div');
  const doneIds = [];
  widget(host, { done: (id) => doneIds.push(id) });

  const svgs = findAll(host, (n) => n.tagName === 'svg');
  assert.equal(svgs.length, 1);
  assert.equal(svgs[0].getAttribute('data-widget'), 'm5-mixed-numbers/trays');

  const slices0 = findAll(svgs[0], (n) => n.attrs.class === 'obj-slice');
  assert.equal(slices0.length, M.PUZZLES[0].num, 'rendered slice count must equal numerator');

  const p0 = M.PUZZLES[0];
  assert.equal(M.checkPack(p0, 1, 2, 3).kind, 'underpacked');
  assert.equal(M.checkPack(p0, 3, 2, 3).kind, 'overpacked');
  assert.equal(M.checkPack(p0, 2, 1, 3).kind, 'whole-wrong');
  assert.equal(M.checkPack(p0, 2, 2, 1).kind, 'rem-wrong');
  assert.equal(M.checkPack(p0, 2, 2, 3).ok, true);
});

test('m5-mixed-numbers lesson structure and countable hook slices', () => {
  const { KL } = load({ lessons: ['m5-mixed-numbers'] });
  const L = KL.lessons['m5-mixed-numbers'];
  assert.ok(L);
  assert.equal(L.version, 1);
  assert.equal(L.steps.hook.options.length, 3);
  assert.equal(L.steps.practice.questions.length, 4);
  assert.equal(L.steps.apply.questions.length, 2);
  assert.equal(L.steps.review.cards.length, 5);

  const hookSlices = (L.steps.hook.figure.svg.match(/class="obj-slice"/g) || []).length;
  assert.equal(hookSlices, 7, '1 and 3/4 cake must render 7 filled slices');
});

test('m5-mixed-numbers: packing stops when there are not enough slices, and no slice is invented', () => {
  const { KL } = load({ lessons: ['m5-mixed-numbers'] });
  attachDomMocks(KL);
  const host = makeNode('div');
  const done = [];
  KL.widgets['m5-mixed-numbers/trays'](host, { done: (id) => done.push(id) });
  const press = (role) => findAll(host, (n) => n.attrs && n.attrs['data-role'] === role)[0].onclick();
  const slices = () => findAll(host, (n) => n.attrs && n.attrs.class === 'obj-slice').length;
  for (let i = 0; i < 4; i++) { press('pack-one'); assert.equal(slices(), 11); }
  press('whole-2'); press('rem-3'); press('check-btn');
  assert.deepEqual(done, ['t-pack']);
  press('tab-predict'); press('pred-b');
  assert.ok(done.includes('t-predict'), 'a wrong guess still finishes the prediction task');
});
