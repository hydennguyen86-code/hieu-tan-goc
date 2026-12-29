'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-solids';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/sort'];
const model = widget.model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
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

test('model.kind classifies cubes and cuboids and rejects non-positive dims', () => {
  assert.equal(model.kind(50, 50, 50), 'cube');
  assert.equal(model.kind(100, 40, 50), 'cuboid');
  assert.equal(model.kind(50, 50, 100), 'cuboid');
  assert.equal(model.kind(0, 50, 50), null);
  assert.equal(model.kind(-10, 50, 50), null);
});

test('model.rotate swaps length and height and preserves solid kind', () => {
  assert.deepEqual([...model.rotate([52, 38, 94])], [94, 38, 52]);
  assert.deepEqual([...model.rotate([68, 68, 68])], [68, 68, 68]);
  for (const item of model.ITEMS) {
    const k1 = model.kind(...item.dims);
    const k2 = model.kind(...model.rotate(item.dims));
    assert.equal(k1, k2, `rotation must keep kind for ${item.id}`);
  }
});

test('model.joined joins two equal cubes into a cuboid [2a, a, a]', () => {
  const res = model.joined(56);
  assert.deepEqual({ dims: [...res.dims], kind: res.kind }, { dims: [112, 56, 56], kind: 'cuboid' });
  assert.equal(model.joined(0), null);
});

test('widget ITEMS order is non-alternating and cuboids have ratio >= 1.5 with no square faces', () => {
  const kinds = model.ITEMS.map(it => model.kind(...it.dims));
  let alternating = true;
  for (let i = 1; i < kinds.length; i++) if (kinds[i] === kinds[i - 1]) alternating = false;
  assert.equal(alternating, false, 'widget item order must not strictly alternate');
  for (const it of model.ITEMS) {
    if (model.kind(...it.dims) === 'cuboid') {
      const sorted = [...it.dims].sort((a, b) => a - b);
      assert.ok(sorted[2] / sorted[0] >= 1.5, `${it.id} cuboid must be clearly elongated`);
      assert.ok(sorted[0] !== sorted[1] && sorted[1] !== sorted[2], `${it.id} must have no square face`);
    }
  }
});

test('solid3D renders true square front faces for cubes and 3 distinct face shades', () => {
  const cubeSvg = widget.art.solid3D(40, 40, 60, 60, 60, { pal: 'blue' });
  const frontTag = cubeSvg.match(/<rect\b[^>]*data-face="front"[^>]*>/)?.[0];
  assert.ok(frontTag, 'front face rect exists');
  assert.equal(Number(attr(frontTag, 'width')), Number(attr(frontTag, 'height')), 'cube front face is a true square');
  const topFill = attr(cubeSvg.match(/<polygon\b[^>]*data-face="top"[^>]*>/)?.[0], 'fill');
  const sideFill = attr(cubeSvg.match(/<polygon\b[^>]*data-face="side"[^>]*>/)?.[0], 'fill');
  const frontFill = attr(frontTag, 'fill');
  assert.equal(new Set([topFill, sideFill, frontFill]).size, 3, 'three faces must have three distinct shades');
});

test('counted cube figures match exact answers and are <= 8 cubes', () => {
  assert.equal(objects(byId.get('p-count-cubes').figure.svg, 'cube').length, 5);
  assert.equal(objects(byId.get('p-connect-count').figure.svg, 'cube').length, 7);
  assert.equal(objects(summary.figure.svg, 'cube').length, 3);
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

test('sort widget DOM handles real task clicks, wrong guesses, and post-completion clicks safely', () => {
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
    assert.equal(spoken, 0, 'opening message is shown in text, not spoken');
    assert.ok(host.querySelector('[data-role="so-msg"]').children.length > 0, 'initial message visible');

    const pickCube = host.querySelector('[data-role="pick-cube"]');
    const pickCuboid = host.querySelector('[data-role="pick-cuboid"]');
    const btnRot = host.querySelector('[data-role="btn-rotate"]');
    const btnNext = host.querySelector('[data-role="btn-next"]');
    const tabPred = host.querySelector('[data-role="tab-predict"]');
    const guessCube = host.querySelector('[data-role="guess-cube"]');
    const guessCuboid = host.querySelector('[data-role="guess-cuboid"]');
    const btnJoin = host.querySelector('[data-role="btn-join"]');
    const btnReset = host.querySelector('[data-role="btn-reset-pred"]');

    // Wrong sort on item 0 (die = cube) does not advance or complete
    pickCuboid.click();
    assert.equal(done.has('sort-4'), false);
    assert.equal(host.querySelector('[data-role="so-board"]').getAttribute('data-item'), 'die');

    // Turning a cube changes nothing to see: the task needs a cuboid
    btnRot.click();
    assert.equal(done.has('rotate'), false);

    // Sort 4 items correctly: die(cube), rubik(cube), milk(cuboid), gift(cube)
    pickCube.click();
    pickCube.click();
    btnRot.click();
    assert.equal(done.has('rotate'), true);
    pickCuboid.click();
    assert.equal(done.has('sort-4'), false);
    pickCube.click();
    assert.equal(done.has('sort-4'), true);

    // Predict tab: Join disabled before guess
    tabPred.click();
    assert.equal(btnJoin.disabled, true);
    btnJoin.click();
    assert.equal(done.has('predict-join'), false);

    // A wrong guess still completes the task once the child has watched
    guessCube.click();
    assert.equal(btnJoin.disabled, false);
    assert.equal(done.has('predict-join'), false);
    btnJoin.click();
    assert.equal(done.has('predict-join'), true);

    // Reset, guess again
    btnReset.click();
    guessCuboid.click();
    btnJoin.click();
    assert.equal(done.has('predict-join'), true);

    // Keep clicking all buttons after completion: no errors
    btnReset.click();
    host.querySelector('[data-role="tab-sort"]').click();
    btnNext.click();
    btnRot.click();
    pickCuboid.click();
    pickCube.click();
    assert.ok(spoken > 5, 'clicks spoke feedback');
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvg;
    KL.speak = prevSpeak;
  }
});
