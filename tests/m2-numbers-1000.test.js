'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-numbers-1000';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/blocks'].model;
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

test('pure model: value, trade, compare, readVi and readEn', () => {
  assert.equal(model.value(3, 0, 5), 305);
  assert.equal(model.value(10, 0, 0), 1000);
  assert.deepEqual({ ...model.trade(1, 2, 10) }, { h: 1, t: 3, o: 0, traded: true });
  assert.deepEqual({ ...model.trade(3, 9, 10) }, { h: 4, t: 0, o: 0, traded: true });
  assert.deepEqual({ ...model.trade(2, 3, 4) }, { h: 2, t: 3, o: 4, traded: false });

  assert.deepEqual({ ...model.compare(629, 598) }, { winner: 629, dir: 1, place: 'hundreds' });
  assert.deepEqual({ ...model.compare(427, 472) }, { winner: 472, dir: -1, place: 'tens' });
  assert.deepEqual({ ...model.compare(834, 831) }, { winner: 834, dir: 1, place: 'ones' });
  assert.deepEqual({ ...model.compare(500, 500) }, { winner: null, dir: 0, place: 'equal' });

  const viCases = [
    [105, 'một trăm linh năm'],
    [110, 'một trăm mười'],
    [115, 'một trăm mười lăm'],
    [121, 'một trăm hai mươi mốt'],
    [124, 'một trăm hai mươi tư'],
    [114, 'một trăm mười bốn'],
    [205, 'hai trăm linh năm'],
    [255, 'hai trăm năm mươi lăm'],
    [340, 'ba trăm bốn mươi'],
    [401, 'bốn trăm linh một'],
    [1000, 'một nghìn']
  ];
  for (const [n, expected] of viCases) {
    assert.equal(model.readVi(n), expected, 'readVi(' + n + ')');
  }
  assert.equal(model.readEn(305), 'three hundred and five');
  assert.equal(model.readEn(1000), 'one thousand');
});

test('widget DOM interaction completes tasks only after real regrouping, building 204 and guessing 430', () => {
  const dom = makeFakeDom();
  const { KL: kl2, ctx: vmCtx } = load({ lessons: [id] });
  dom.attach(kl2, vmCtx);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/blocks'](host, { done: t => { if (!done.includes(t)) done.push(t); } });
  const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];

  assert.deepEqual(done, [], 'no task done before clicking');

  // Starts at 112 (h=1, t=1, o=2). Clicking trade before 10 ones does nothing.
  byRole('trade').click();
  assert.deepEqual(done, []);

  // Add 8 ones -> o=10, then click Trade -> h=1, t=2, o=0 -> trade-ten done
  for (let i = 0; i < 8; i++) byRole('add-o').click();
  assert.deepEqual(done, []);
  byRole('trade').click();
  assert.deepEqual(done, ['trade-ten']);

  // Build 204: +1 h (2), -2 t (0), +4 o (4) -> make-zero done
  byRole('add-h').click();
  byRole('sub-t').click();
  byRole('sub-t').click();
  for (let i = 0; i < 3; i++) byRole('add-o').click();
  assert.deepEqual(done, ['trade-ten']);
  byRole('add-o').click();
  assert.deepEqual(done, ['trade-ten', 'make-zero']);

  // Guess mode: wrong guess 403 does not complete guess-read
  byRole('view-guess').click();
  byRole('listen').click();
  assert.deepEqual(done, ['trade-ten', 'make-zero']);
  byRole('guess-403').click();
  byRole('listen').click();
  assert.deepEqual(done, ['trade-ten', 'make-zero']);
  byRole('guess-430').click();
  byRole('listen').click();
  assert.deepEqual(done, ['trade-ten', 'make-zero', 'guess-read']);
});

test('the board never passes 1,000 and Guess mode does not print the digits before a right guess', () => {
  const dom = makeFakeDom();
  const { KL: kl2, ctx: vmCtx } = load({ lessons: [id] });
  dom.attach(kl2, vmCtx);
  const host = dom.makeEl('div');
  kl2.widgets[id + '/blocks'](host, { done() {} });
  const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];
  const value = () => Number(byRole('bk-board').getAttribute('data-value'));
  for (let i = 0; i < 12; i++) for (const r of ['add-h', 'add-t', 'add-o', 'trade']) { byRole(r).click(); assert.ok(value() <= 1000, r + ' ' + value()); }
  assert.ok(value() > 900);
  byRole('view-guess').click();
  const texts = () => [...byRole('bk-board').innerHTML.matchAll(/<text[^>]*>([^<]*)</g)].map(m => m[1]);
  assert.deepEqual(texts(), ['?']);
  byRole('guess-430').click(); byRole('listen').click();
  assert.deepEqual(texts(), ['4', '3', '0', '= 430']);
});

test('SVG object counts match stated quantities', () => {
  const chains = why.blocks.filter(b => b.type === 'chain').map(b => b.items);
  assert.equal(count(chains[0][0].svg, 'cube'), 10);
  assert.equal(count(chains[0][0].svg, 'rod'), 1);
  assert.equal(count(chains[0][1].svg, 'rod'), 10);
  assert.equal(count(chains[0][1].svg, 'flat'), 1);
  assert.equal(count(chains[0][2].svg, 'flat'), 10);

  assert.equal(count(byId.get('w-place-zero').figure.svg, 'flat'), 5);
  assert.equal(count(byId.get('w-place-zero').figure.svg, 'cube'), 6);
  assert.equal(count(byId.get('p-add-hundred').figure.svg, 'bundle'), 1);
  assert.equal(count(byId.get('p-connect-tens').figure.svg, 'box'), 10);
  assert.equal(count(byId.get('a-seats').figure.svg, 'seat'), 3);
});

test('all questions have 3 picture options, clean bilingual text and speech', () => {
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
