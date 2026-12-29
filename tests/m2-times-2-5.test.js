'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-times-2-5';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/plates'].model;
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
function count(svg, kind) {
  return withClass(svg, 'obj-' + kind).length;
}
function* lessonEntries(value, trail = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [trail, value];
  for (const [k, v] of Object.entries(value)) {
    if (k !== 'svg') yield* lessonEntries(v, trail + '.' + k);
  }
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
      removeAttribute(k) { delete el.attrs[k]; },
      appendChild(c) { if (c) el.children.push(c); return c; },
      removeChild(c) { const i = el.children.indexOf(c); if (i >= 0) el.children.splice(i, 1); return c; },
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
        const parts = String(sel).split('.');
        const el = makeEl(parts[0] || 'div');
        if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
        if (attrs && typeof attrs === 'object') {
          for (const [k, v] of Object.entries(attrs)) {
            if (k === 'text') el.textContent = String(v);
            else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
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
  }
  return { makeEl, findAll, attach };
}

function checkTextBounds(svg, label) {
  const vb = svg.match(/viewBox="([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)"/);
  assert.ok(vb, label + ' missing viewBox');
  const [, vx, vy, vw, vh] = vb.map(Number);
  const errors = [];
  const tokens = svg.matchAll(/<(\/?)([a-zA-Z][\w:-]*)\b([^>]*)>|([^<]+)/g);
  let inText = null;
  for (const m of tokens) {
    if (m[4] !== undefined) {
      if (inText) inText.text += m[4];
      continue;
    }
    const closing = m[1] === '/';
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    if (tag === 'text') {
      if (!closing) {
        const x = Number(attr(' ' + attrs, 'x') || 0);
        const y = Number(attr(' ' + attrs, 'y') || 0);
        const size = Number(attr(' ' + attrs, 'font-size') || 16);
        const anchor = attr(' ' + attrs, 'text-anchor') || 'start';
        inText = { x, y, size, anchor, text: '' };
      } else if (inText) {
        const t = inText.text.trim();
        if (t) {
          if (vw === 400 && inText.size < 18) errors.push(`${label}: font-size ${inText.size} < 18 for "${t}"`);
          const w = t.length * 0.55 * inText.size;
          let left = inText.x, right = inText.x + w;
          if (inText.anchor === 'middle') { left = inText.x - w / 2; right = inText.x + w / 2; }
          else if (inText.anchor === 'end') { left = inText.x - w; right = inText.x; }
          const top = inText.y - inText.size * 0.85;
          const bottom = inText.y + inText.size * 0.25;
          if (left < vx + 2 || right > vx + vw - 2) errors.push(`${label}: "${t}" x [${left.toFixed(1)}, ${right.toFixed(1)}] outside [${vx + 2}, ${vx + vw - 2}]`);
          if (top < vy + 2 || bottom > vy + vh - 2) errors.push(`${label}: "${t}" y [${top.toFixed(1)}, ${bottom.toFixed(1)}] outside [${vy + 2}, ${vy + vh - 2}]`);
        }
        inText = null;
      }
    }
  }
  return errors;
}

test('pure model: groups, share, skip match 2 and 5 times tables', () => {
  for (const size of [2, 5]) {
    for (let n = 1; n <= 10; n++) {
      const g = model.groups(size, n);
      assert.equal(g.total, size * n);
      assert.equal(g.sum.split(' + ').length, n);
      const sk = model.skip(size, n);
      assert.equal(sk.length, n);
      assert.equal(sk[n - 1], size * n);
      const sh = model.share(size * n, n);
      assert.deepEqual({ ...sh }, { each: size, left: 0 });
    }
  }
  assert.deepEqual({ ...model.share(11, 2) }, { each: 5, left: 1 });
});

test('widget DOM interaction completes tasks only on exact right actions', () => {
  const dom = makeFakeDom();
  const { KL: kl2, ctx: vmCtx } = load({ lessons: [id] });
  dom.attach(kl2, vmCtx);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/plates'](host, { done: t => { if (!done.includes(t)) done.push(t); } });
  const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];

  assert.deepEqual(done, [], 'no task done before clicking');

  // Wrong mul: 2 per plate x 4 plates does not complete make-mul
  for (let i = 0; i < 3; i++) byRole('add-plate').click();
  assert.deepEqual(done, []);

  // Right mul: 5 per plate x 4 plates -> make-mul
  byRole('size-5').click();
  for (let i = 0; i < 3; i++) byRole('add-plate').click();
  assert.deepEqual(done, ['make-mul']);

  // Predict: wrong guess does not complete predict
  byRole('view-predict').click();
  byRole('reveal').click();
  assert.deepEqual(done, ['make-mul']);
  byRole('guess-8').click();
  byRole('reveal').click();
  assert.deepEqual(done, ['make-mul']);
  byRole('guess-12').click();
  byRole('reveal').click();
  assert.deepEqual(done, ['make-mul', 'predict']);

  // Share: unequal 6 and 4 does not complete share
  byRole('view-share').click();
  for (let i = 0; i < 6; i++) byRole('deal-0').click();
  for (let i = 0; i < 4; i++) byRole('deal-1').click();
  assert.deepEqual(done, ['make-mul', 'predict']);

  // Reset and share 5 and 5 -> share
  byRole('reset-share').click();
  for (let i = 0; i < 5; i++) { byRole('deal-0').click(); byRole('deal-1').click(); }
  assert.deepEqual(done, ['make-mul', 'predict', 'share']);
});

test('SVG object counts match stated quantities in figures', () => {
  assert.equal(count(hook.figure.svg, 'plate'), 3);
  assert.equal(count(hook.figure.svg, 'apple'), 6);
  assert.equal(count(byId.get('w-mul-meaning').figure.svg, 'cake'), 15);
  assert.equal(count(byId.get('w-div-share').figure.svg, 'berry'), 18);
  assert.equal(count(byId.get('p-unequal').figure.svg, 'cake'), 13);
  assert.equal(count(byId.get('p-add-plate').figure.svg, 'orange'), 30);
  assert.equal(count(byId.get('p-connect-add').figure.svg, 'tile'), 9);
  assert.equal(count(byId.get('p-div-group').figure.svg, 'cake'), 16, '14 cakes + 2 on sample plate');
  assert.equal(count(byId.get('a-chopsticks').figure.svg, 'stick'), 16);
  assert.equal(count(byId.get('a-notebooks').figure.svg, 'stack'), 4);
});

test('all questions have 3 picture options, balanced lengths and valid bilingual speech', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), vietnamese, trail + '.en');
    for (const [, lbl] of (entry.svg || '').matchAll(/<text\b[^>]*\sclass="en"[^>]*>([^<]*)<\/text>/g)) {
      assert.doesNotMatch(lbl.normalize(), vietnamese, trail + '.svg');
    }
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[+=<>×−÷]/, trail + '.vi');
      assert.doesNotMatch(KL.speak.textFor(entry, 'en'), /[+=<>×−÷]/, trail + '.en');
    }
  }
  for (const q of [hook, ...questions]) {
    assert.equal(q.options.length, 3, q.id || 'hook');
    for (const o of q.options) assert.match(o.svg, /^<svg\b[\s\S]*<\/svg>$/);
  }
  assert.equal(lesson.version, 1);
  assert.deepEqual(Array.from(summary.links, l => l.lesson), ['m2-add-sub-20']);
});

test('rule 91: all SVG text stays within viewBox and font-size >= 18', () => {
  const errs = [];
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.svg === 'string' && entry.svg.includes('<svg')) {
      errs.push(...checkTextBounds(entry.svg, trail));
    }
  }
  assert.deepEqual(errs, []);
});
