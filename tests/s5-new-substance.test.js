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

test('s5-new-substance model CASES, non-alternating order, check and rust monotonicity', () => {
  const { KL, warnings } = load({ lessons: ['s5-new-substance'] });
  assert.deepEqual(warnings, []);
  const widget = KL.widgets['s5-new-substance/sort'];
  assert.equal(typeof widget, 'function');
  const M = widget.model;

  assert.ok(M.CASES.length >= 8, 'at least 8 cases');
  const kinds = M.CASES.map((c) => c.kind);
  assert.ok(kinds.includes('same') && kinds.includes('new'));

  let alwaysAlternates = true;
  for (let i = 1; i < kinds.length; i++) {
    if (kinds[i] === kinds[i - 1]) { alwaysAlternates = false; break; }
  }
  assert.equal(alwaysAlternates, false, 'case order must not alternate evenly');

  for (const c of M.CASES) {
    assert.equal(M.check(c.id, c.kind).ok, true);
    const other = c.kind === 'same' ? 'new' : 'same';
    assert.equal(M.check(c.id, other).ok, false);
  }

  for (const [place, painted] of [['dry', false], ['damp', false], ['damp', true]]) {
    let prev = -1;
    for (let d = 0; d <= 20; d++) {
      const val = M.rust(place, painted, d);
      assert.ok(Number.isInteger(val), 'rust() must return an integer');
      assert.ok(val >= prev, `rust(${place}, ${painted}, ${d}) must be non-decreasing`);
      prev = val;
    }
  }
  assert.ok(M.rust('damp', false, 20) > M.rust('dry', false, 20));
  assert.ok(M.rust('damp', false, 20) > M.rust('damp', true, 20));
});

test('s5-new-substance widget mounts and renders before/after scenes', () => {
  const { KL } = load({ lessons: ['s5-new-substance'] });
  attachDomMocks(KL);
  const widget = KL.widgets['s5-new-substance/sort'];

  const host = makeNode('div');
  widget(host, { done() {} });

  const svgs = findAll(host, (n) => n.tagName === 'svg');
  assert.equal(svgs.length, 1);
  assert.equal(svgs[0].getAttribute('data-widget'), 's5-new-substance/sort');

  const scenes = findAll(svgs[0], (n) => n.attrs.class === 'obj-scene');
  assert.equal(scenes.length, 2, 'must render distinct before and after scenes');
});

test('s5-new-substance: clues do not name the answer, and a wrong nail guess still finishes the task', () => {
  const { KL } = load({ lessons: ['s5-new-substance'] });
  attachDomMocks(KL);
  const widget = KL.widgets['s5-new-substance/sort'];
  for (const c of widget.model.CASES) assert.doesNotMatch(c.clue.vi, /chất mới|chất cũ|vẫn là/i, c.id);
  const host = makeNode('div');
  const done = [];
  widget(host, { done: (id) => done.push(id) });
  const press = (role) => findAll(host, (n) => n.attrs && n.attrs['data-role'] === role)[0].onclick();
  press('tab-predict'); press('nail-A');
  assert.deepEqual(done, ['t-rust-predict']);
});

test('s5-new-substance lesson structure and countable chalk pieces', () => {
  const { KL } = load({ lessons: ['s5-new-substance'] });
  const L = KL.lessons['s5-new-substance'];
  assert.ok(L);
  assert.equal(L.version, 1);
  assert.equal(L.steps.hook.options.length, 3);
  assert.equal(L.steps.practice.questions.length, 4);
  assert.equal(L.steps.apply.questions.length, 2);
  assert.equal(L.steps.review.cards.length, 5);

  const pieces = (L.steps.hook.figure.svg.match(/class="obj-chalk-piece"/g) || []).length;
  assert.equal(pieces, 3, 'hook figure must show 3 chalk pieces');
});
