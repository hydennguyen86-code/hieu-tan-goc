'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-word-problems';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/story'];
const model = widget.model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];
const byId = new Map(questions.map(q => [q.id, q]));

function attr(tag, name) {
  return tag?.match(new RegExp(`\\s${name}\\s*=\\s*(['"])(.*?)\\1`))?.[2];
}

function objects(svg, kind) {
  return Array.from(svg.matchAll(/<[a-z][\w:-]*\b[^>]*>/gi)).filter(([tag]) =>
    (attr(tag, 'class') || '').split(/\s+/).includes('obj-' + kind)
  );
}

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [k, v] of Object.entries(value)) yield* lessonEntries(v, `${path}.${k}`);
}

test('model.op, model.answer, model.isAnswer compute valid results in [0, 20]', () => {
  for (const s of [...model.STORIES, model.PREDICT]) {
    const op = model.op(s);
    assert.ok(op === '+' || op === '-', s.id);
    const ans = model.answer(s);
    assert.ok(Number.isInteger(ans) && ans >= 0 && ans <= 20, `${s.id} answer ${ans}`);
    assert.equal(model.isAnswer(s, ans), true, s.id);
    assert.equal(model.isAnswer(s, ans + 1), false, s.id);
  }
  assert.equal(model.answer({ action: 'sub', a: 3, b: 5 }), null, 'negative result rejected');
  assert.equal(model.answer({ action: 'add', a: 15, b: 8 }), null, 'result > 20 rejected');
  assert.equal(model.op({ action: 'mul', a: 2, b: 3 }), null, 'unknown action rejected');
});

test('widget stories have 4 items with non-alternating operations', () => {
  assert.equal(model.STORIES.length, 4);
  const ops = model.STORIES.map(s => model.op(s));
  let alternating = true;
  for (let i = 1; i < ops.length; i++) if (ops[i] === ops[i - 1]) alternating = false;
  assert.equal(alternating, false, 'story operations must not strictly alternate');
});

test('counted objects in figures match the given quantities in the prompts', () => {
  assert.equal(objects(hook.figure.svg, 'bird').length, 8);
  assert.equal(objects(byId.get('w-what-asked').figure.svg, 'pencil').length, 7);
  assert.equal(objects(byId.get('w-pick-op').figure.svg, 'cake').length, 9);
  assert.equal(objects(byId.get('p-error-answer').figure.svg, 'orange').length, 8);
  assert.equal(objects(byId.get('p-trap-word').figure.svg, 'notebook').length, 5);
  assert.equal(objects(byId.get('p-trap-word').figure.svg, 'slot').length, 3);
  assert.equal(objects(byId.get('p-compute-10').figure.svg, 'flower').length, 9);
  assert.equal(objects(byId.get('p-connect-bond').figure.svg, 'ball').length, 10);
  assert.equal(objects(byId.get('a-books-20').figure.svg, 'stack').length, 1);
  assert.equal(objects(byId.get('a-books-20').figure.svg, 'book').length, 6);
  assert.equal(objects(byId.get('a-stickers-20').figure.svg, 'sheet').length, 1);
  assert.equal(objects(byId.get('a-stickers-20').figure.svg, 'sticker').length, 8);
});

test('every question has 2 picture choices, 1 correct answer, and balanced VI/EN lengths', () => {
  const all = [hook, ...questions];
  let viLong = 0, viShort = 0, enLong = 0, enShort = 0;
  for (const q of all) {
    const label = q.id || 'hook';
    assert.equal(q.options.length, 2, label);
    const ansIdx = q === hook ? q.answer : q.options.findIndex(o => o.correct);
    assert.ok(ansIdx === 0 || ansIdx === 1, label);
    for (const o of q.options) {
      assert.match(o.svg, /^<svg\b[\s\S]*<\/svg>$/, label);
      assert.ok(o.alt?.vi?.trim() && o.alt?.en?.trim(), label);
    }
    const c = q.options[ansIdx], w = q.options[1 - ansIdx];
    if (c.text.vi.length > w.text.vi.length) viLong++;
    if (c.text.vi.length < w.text.vi.length) viShort++;
    if (c.text.en.length > w.text.en.length) enLong++;
    if (c.text.en.length < w.text.en.length) enShort++;
  }
  const lim = Math.floor(all.length / 3);
  assert.ok(viLong <= lim, `VI longest ${viLong} > ${lim}`);
  assert.ok(viShort <= lim, `VI shortest ${viShort} > ${lim}`);
  assert.ok(enLong <= lim, `EN longest ${enLong} > ${lim}`);
  assert.ok(enShort <= lim, `EN shortest ${enShort} > ${lim}`);
});

test('English text has no Vietnamese diacritics and spoken VI has no raw maths signs', () => {
  const viet = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), viet, `${path}.en`);
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[=<>+−×÷]/, path);
    }
  }
});

function makeFakeDom() {
  function makeNode(tag) {
    const el = {
      tagName: tag.toUpperCase(),
      attrs: {}, children: [], listeners: {}, className: '', textContent: '', hidden: false, disabled: false, _innerHTML: '',
      setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); },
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
          if (sel.startsWith('[data-')) {
            const m = sel.match(/\[(data-[\w-]+)="?([^"\]]+)"?\]/);
            if (m && n.attrs?.[m[1]] === m[2]) out.push(n);
          }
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
  return {
    document: {
      head: makeNode('head'),
      createElement(t) { return makeNode(t); },
      createElementNS(_ns, t) { return makeNode(t); },
      createTextNode(t) { return { nodeType: 3, textContent: String(t) }; },
      getElementById() { return null; }
    },
    makeNode
  };
}

test('story widget DOM completes tasks only on real actions and survives post-completion clicks', () => {
  const dom = makeFakeDom();
  const prevDoc = globalThis.document, prevUi = KL.ui, prevSvg = KL.svg.create, prevSpeak = KL.speak;
  let spoken = 0;
  globalThis.document = dom.document;
  function fakeH(tagSpec, attrs, children) {
    const parts = tagSpec.split('.');
    const el = dom.makeNode(parts[0] || 'div');
    if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'text') el.textContent = String(v);
        else if (k === 'hidden') el.hidden = !!v;
        else if (k.startsWith('on') && k === k.toLowerCase() && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v != null && v !== false) el.setAttribute(k, String(v));
      }
    }
    const list = Array.isArray(children) ? children : (children != null ? [children] : []);
    for (const c of list) el.appendChild(typeof c === 'string' ? dom.document.createTextNode(c) : c);
    return el;
  }
  KL.ui = { h: fakeH, bi: o => fakeH('span', { text: o?.vi || '' }), clear: el => { el.children = []; el.textContent = ''; return el; }, addStyle: () => {} };
  KL.svg.create = (w, h) => { const s = dom.makeNode('svg'); s.setAttribute('viewBox', `0 0 ${w} ${h}`); return s; };
  KL.speak = { say: () => { spoken++; }, textFor: prevSpeak?.textFor };
  try {
    const host = dom.makeNode('div');
    const done = new Set();
    widget(host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'nothing done on open');
    assert.equal(spoken, 0, 'opening message not spoken');
    assert.ok(host.querySelector('[data-role="wp-msg"]').children.length > 0, 'initial message shown');

    const btnAnim = host.querySelector('[data-role="btn-animate"]');
    const btnPlus = host.querySelector('[data-role="pick-plus"]');
    const btnMinus = host.querySelector('[data-role="pick-minus"]');
    const ans0 = host.querySelector('[data-role="ans-0"]');
    const ans1 = host.querySelector('[data-role="ans-1"]');
    const btnNext = host.querySelector('[data-role="btn-next"]');
    const tabPred = host.querySelector('[data-role="tab-predict"]');
    const predPlus = host.querySelector('[data-role="pred-plus"]');
    const predMinus = host.querySelector('[data-role="pred-minus"]');
    const btnWatch = host.querySelector('[data-role="btn-watch"]');
    const btnReset = host.querySelector('[data-role="btn-reset-pred"]');

    // Wrong operation on story 1 (+) does not unlock answers or complete task
    btnAnim.click();
    btnMinus.click();
    assert.equal(host.querySelector('[data-role="wp-board"]').getAttribute('data-op-done'), '0');
    assert.equal(done.size, 0);

    // Solve all 4 stories: ops are +, -, -, +; right slots are 1, 1, 0, 0 (no tapping pattern)
    const seq = [
      { opBtn: btnPlus, okBtn: ans1, badBtn: ans0 },
      { opBtn: btnMinus, okBtn: ans1, badBtn: ans0 },
      { opBtn: btnMinus, okBtn: ans0, badBtn: ans1 },
      { opBtn: btnPlus, okBtn: ans0, badBtn: ans1 }
    ];
    for (let i = 0; i < seq.length; i++) {
      seq[i].opBtn.click();
      // Wrong answer does not advance
      seq[i].badBtn.click();
      assert.equal(host.querySelector('[data-role="wp-board"]').getAttribute('data-story'), model.STORIES[i].id);
      // Right answer advances
      seq[i].okBtn.click();
      if (i === 0) assert.equal(done.has('solve-one'), true);
      if (i < 3) assert.equal(done.has('solve-all'), false);
    }
    assert.equal(done.has('solve-all'), true);

    // Predict tab: Watch disabled before guess; a wrong guess still counts once watched
    tabPred.click();
    assert.equal(btnWatch.disabled, true);
    predMinus.click();
    assert.equal(done.has('predict-birds'), false);
    btnWatch.click();
    assert.equal(done.has('predict-birds'), true);

    // Reset, guess right (+), tap Watch -> completes predict-birds
    btnReset.click();
    predPlus.click();
    btnWatch.click();
    assert.equal(done.has('predict-birds'), true);

    // Post-completion clicks do not throw
    btnReset.click();
    host.querySelector('[data-role="tab-story"]').click();
    btnNext.click();
    btnAnim.click();
    btnPlus.click();
    assert.ok(spoken > 8, 'clicks spoke feedback');
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvg;
    KL.speak = prevSpeak;
  }
});
