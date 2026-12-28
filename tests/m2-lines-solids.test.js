'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-lines-solids';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/path'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply } = lesson.steps;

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
      addEventListener(type, fn) { (el.listeners[type] = el.listeners[type] || []).push(fn); },
      click() { if (el.disabled) return; for (const fn of el.listeners.click || []) fn({ target: el, currentTarget: el }); }
    };
    return el;
  }
  function findAll(root, pred, out = []) {
    if (pred(root)) out.push(root);
    for (const c of root.children || []) findAll(c, pred, out);
    return out;
  }
  function attach(kl) {
    const spoken = [];
    kl.speak = { say: x => spoken.push(x), textFor: x => (typeof x === 'string' ? x : (x && x.vi) || '') };
    kl.ui = {
      h(sel, attrs, children) {
        const parts = String(sel).split('.');
        const el = makeEl(parts[0] || 'div');
        if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
        if (attrs && typeof attrs === 'object') {
          for (const [k, v] of Object.entries(attrs)) {
            if (k === 'text') el.textContent = String(v);
            else if (v !== undefined && v !== null) el.setAttribute(k, v);
          }
        }
        const list = Array.isArray(children) ? children : (children ? [children] : []);
        for (const ch of list) if (ch) el.appendChild(typeof ch === 'string' ? { nodeType: 3, textContent: ch, children: [] } : ch);
        return el;
      },
      bi(x) { const sp = makeEl('span'); sp.textContent = typeof x === 'string' ? x : (x && (x.vi || x.en) || ''); return sp; },
      clear(el) { el.children = []; el.textContent = ''; return el; },
      addStyle() {}
    };
    kl.svg.create = function (w, h) {
      const s = makeEl('svg');
      s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      return s;
    };
    return spoken;
  }
  return { makeEl, findAll, attach };
}

test('m2-lines-solids model: length, segments, isQuad, rolls are exact', () => {
  assert.equal(model.length([4, 5, 3]), 12);
  assert.equal(model.length([12, 15, 10]), 37);
  assert.equal(model.segments(4), 3);
  assert.equal(model.segments([1, 2, 3, 4]), 3);
  assert.equal(model.segments(0), 0);
  assert.equal(model.isQuad(4, true), true);
  assert.equal(model.isQuad(4, false), false);
  assert.equal(model.isQuad(3, true), false);
  assert.equal(model.rolls('sphere'), 'all');
  assert.equal(model.rolls('cylinder'), 'one-way');
});

test('m2-lines-solids drawn segments match stated proportions and quads have 4 closed sides', () => {
  // Check p-path-sum (12 cm, 15 cm, 10 cm at scale 8 px/cm)
  const pSumSvg = practice.questions[2].figure.svg;
  const segs = [...pSumSvg.matchAll(/<line[^>]*data-cm="(\d+)"[^>]*x1="([\d.]+)"[^>]*y1="([\d.]+)"[^>]*x2="([\d.]+)"[^>]*y2="([\d.]+)"/g)];
  assert.equal(segs.length, 3);
  for (const m of segs) {
    const cm = Number(m[1]);
    const dist = Math.hypot(Number(m[4]) - Number(m[2]), Number(m[5]) - Number(m[3]));
    assert.ok(Math.abs(dist - cm * 8) < 0.5, 'segment ' + cm + ' cm length matches coordinate distance');
  }

  // Check a-walk-path (24 m, 18 m at scale 6 px/m)
  const walkSvg = apply.questions[0].figure.svg;
  const wSegs = [...walkSvg.matchAll(/<line[^>]*data-m="(\d+)"[^>]*x1="([\d.]+)"[^>]*y1="([\d.]+)"[^>]*x2="([\d.]+)"[^>]*y2="([\d.]+)"/g)];
  assert.equal(wSegs.length, 2);
  for (const m of wSegs) {
    const meters = Number(m[1]);
    const dist = Math.hypot(Number(m[4]) - Number(m[2]), Number(m[5]) - Number(m[3]));
    assert.ok(Math.abs(dist - meters * 6) < 0.5, 'walk segment ' + meters + ' m matches distance');
  }

  // Check p-points-err has 3 segments and 4 red dots
  const ptSvg = practice.questions[0].figure.svg;
  assert.equal((ptSvg.match(/class="obj-seg"/g) || []).length, 3);
  assert.equal((ptSvg.match(/class="obj-pt"/g) || []).length, 4);

  // Check quad polygons have exactly 4 vertices
  for (const svg of [why.blocks[0].items[2].svg, practice.questions[3].figure.svg]) {
    const poly = svg.match(/<polygon[^>]*class="obj-quad"[^>]*points="([^"]+)"/);
    assert.ok(poly, 'closed quad polygon');
    assert.equal(poly[1].trim().split(/\s+/).length, 4, '4 vertices');
  }

  // Check cylinder has two equal circular ends
  const cyl = hook.figure.svg.match(/<g class="obj-cylinder"[^>]*>([\s\S]*?)<\/g>/);
  assert.ok(cyl);
  const ellipses = [...cyl[1].matchAll(/<ellipse[^>]*rx="(\d+)"[^>]*ry="(\d+)"/g)];
  assert.equal(ellipses.length, 2);
  assert.equal(ellipses[0][1], ellipses[1][1]);
  assert.equal(ellipses[0][2], ellipses[1][2]);
});

test('m2-lines-solids widget DOM interaction completes all 3 tasks only on right actions', () => {
  const dom = makeFakeDom();
  const { KL: kl2 } = load({ lessons: [id] });
  const spoken = dom.attach(kl2);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/path'](host, { done: t => { if (!done.includes(t)) done.push(t); } });
  assert.deepEqual(done, [], 'no task done before clicking');

  const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];
  assert.equal(byRole('ps-msg').getAttribute('aria-live'), 'polite');

  // Out-of-order click B first must NOT advance
  byRole('pt-B').click();
  assert.deepEqual(done, []);
  assert.ok(spoken.length > 0);

  // Click A, B, C, D in order -> completes build-path
  ['pt-A', 'pt-B', 'pt-C', 'pt-D'].forEach(r => byRole(r).click());
  assert.deepEqual(done, ['build-path']);
  // A further tap on a finished line must not throw, and Reset starts again
  ['pt-A', 'pt-D'].forEach(r => byRole(r).click());
  assert.match(spoken[spoken.length - 1].vi, /Làm lại/);
  byRole('reset-path').click();
  byRole('pt-A').click();

  // Tab 2: Leave open does NOT complete close-quad; Close shape DOES
  byRole('tab-quad').click();
  byRole('open-quad').click();
  assert.deepEqual(done, ['build-path']);
  byRole('close-quad').click();
  assert.deepEqual(done, ['build-path', 'close-quad']);

  // Tab 3: Roll test without guess does NOT complete roll-solid
  byRole('tab-roll').click();
  byRole('roll-test').click();
  assert.deepEqual(done, ['build-path', 'close-quad']);
  byRole('guess-sphere').click();
  byRole('roll-test').click();
  assert.deepEqual(done, ['build-path', 'close-quad', 'roll-solid']);
});

test('m2-lines-solids all questions have 3 picture options and exact 1 correct answer', () => {
  const qs = [
    ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
    ...practice.questions,
    ...apply.questions
  ];
  assert.equal(hook.options.length, 3);
  for (const q of qs) {
    assert.equal(q.options.length, 3, q.id);
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
  }
});
