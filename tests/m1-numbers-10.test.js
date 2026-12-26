'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-numbers-10';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/tap-count'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const questionsById = new Map(questions.map(question => [question.id, question]));

function attr(tag, name) {
  return tag?.match(new RegExp(`\\s${name}\\s*=\\s*(['"])(.*?)\\1`))?.[2];
}

function objects(svg, kind) {
  return Array.from(svg.matchAll(/<[a-z][\w:-]*\b[^>]*>/gi)).filter(([tag]) =>
    (attr(tag, 'class') || '').split(/\s+/).includes('obj-' + kind)
  );
}

function objectRows(svg, kind, child, yAttr) {
  const rows = new Map();
  for (const object of objects(svg, kind)) {
    const rest = svg.slice(object.index + object[0].length);
    const firstChild = rest.match(new RegExp(`^\\s*<${child}\\b[^>]*>`))?.[0];
    const y = Number(attr(firstChild, yAttr));
    assert.ok(Number.isFinite(y), `Missing ${yAttr} for obj-${kind}`);
    rows.set(y, (rows.get(y) || 0) + 1);
  }
  return [...rows.keys()].sort((a, b) => a - b).map(y => rows.get(y));
}

function frameCells(svg) {
  return Array.from(svg.matchAll(/<rect\b[^>]*>/g), ([tag]) => ({
    x: Number(attr(tag, 'x')),
    y: Number(attr(tag, 'y')),
    size: Number(attr(tag, 'width')),
    height: Number(attr(tag, 'height'))
  })).filter(cell => Number.isFinite(cell.x) && Number.isFinite(cell.y) && cell.size === cell.height);
}

function pictureNumber(svg, label) {
  const numerals = [...svg.matchAll(/<text\b[^>]*>\s*(\d+)\s*<\/text>/g)];
  assert.equal(numerals.length, 1, `${label} should show one number`);
  return Number(numerals[0][1]);
}

function assertPictureChoices(options, label) {
  assert.equal(options.length, 2, label);
  for (const [i, option] of options.entries()) {
    const choice = `${label} option ${i + 1}`;
    assert.match(option.svg, /^<svg\b[\s\S]*<\/svg>$/, choice);
    for (const lang of ['vi', 'en']) assert.ok(option.alt?.[lang]?.trim(), `${choice} alt.${lang}`);
  }
}

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [key, child] of Object.entries(value)) yield* lessonEntries(child, `${path}.${key}`);
}

test('number words cover zero to ten', () => {
  const vi = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  const en = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  for (let n = 0; n <= 10; n++) {
    assert.equal(model.wordVi(n), vi[n], `Vietnamese ${n}`);
    assert.equal(model.wordEn(n), en[n], `English ${n}`);
  }
});

test('a seed repeats the random sequence', () => {
  for (const seed of [0, 3, 10, 12345]) {
    const first = model.rng(seed);
    const second = model.rng(seed);
    for (let draw = 0; draw < 20; draw++) assert.equal(first(), second(), `seed ${seed}, draw ${draw}`);
  }
});

test('layouts keep all apples inside the board', () => {
  const { W, H, R } = model;
  assert.equal(W, 400);
  assert.equal(H, 260);
  assert.ok(R > 0);
  for (let n = 0; n <= 10; n++) {
    for (let seed = 0; seed < 25; seed++) {
      const points = model.layout(n, seed);
      assert.equal(points.length, n, `${n} apples, seed ${seed}`);
      for (const { x, y } of points) {
        assert.ok(x >= R && x <= W - R && y >= R && y <= H - R,
          `Apple at (${x}, ${y}) is outside the board for seed ${seed}`);
      }
    }
  }
});

test('apples never touch in a layout', () => {
  for (let n = model.MIN; n <= 10; n++) {
    for (let seed = 0; seed < 25; seed++) {
      const points = model.layout(n, seed);
      for (const [i, a] of points.entries()) {
        for (const b of points.slice(i + 1)) {
          assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 2 * model.R,
            `Apples touch with ${n} apples and seed ${seed}`);
        }
      }
    }
  }
});

test('the same seed repeats the layout', () => {
  assert.deepEqual(model.layout(10, 3), model.layout(10, 3));
});

test('mixing changes positions and keeps the number of apples', () => {
  const positions = points => Array.from(points, ({ x, y }) => `${x},${y}`).sort();
  for (let n = model.MIN; n <= 10; n++) {
    const before = model.layout(n, 3);
    const after = model.layout(n, 10);
    assert.equal(after.length, n);
    assert.notDeepEqual(positions(after), positions(before), `${n} apples should move`);
  }
});

test('first taps number apples in tap order', () => {
  for (let n = model.MIN; n <= 10; n++) {
    let marks = {};
    for (let i = n - 1; i >= 0; i--) {
      const result = model.tap(marks, i);
      assert.equal(result.again, false);
      assert.equal(result.number, n - i);
      assert.deepEqual({ ...result.marks }, { ...marks, [i]: n - i });
      marks = result.marks;
    }
  }
});

test('repeat taps keep the existing marks', () => {
  const marks = { 4: 1, 2: 2, 0: 3 };
  for (const [i, number] of Object.entries(marks)) {
    const result = model.tap({ ...marks }, Number(i));
    assert.equal(result.again, true);
    assert.equal(result.number, number);
    assert.deepEqual({ ...result.marks }, marks);
  }
});

test('the count never exceeds the number of apples', () => {
  for (let n = model.MIN; n <= 10; n++) {
    let marks = {};
    assert.equal(model.countMarks(marks), 0);
    for (let i = 0; i < n; i++) {
      marks = model.tap(marks, i).marks;
      assert.equal(model.countMarks(marks), i + 1);
      for (let repeated = 0; repeated <= i; repeated++) {
        marks = model.tap(marks, repeated).marks;
        assert.equal(model.countMarks(marks), i + 1);
      }
    }
  }
});

test('the total appears only after the last apple is counted', () => {
  for (let n = model.MIN; n <= 10; n++) {
    let marks = {};
    for (let i = 0; i < n; i++) {
      assert.equal(model.total(n, marks), null, `${i} of ${n} apples counted`);
      marks = model.tap(marks, i).marks;
    }
    assert.equal(model.total(n, marks), n);
  }
});

test('the ten frame fills two rows of five', () => {
  for (let n = 0; n <= 10; n++) {
    const { rows, filled } = model.tenFrame(n);
    assert.equal(rows.length, 2);
    for (const row of rows) assert.equal(row.length, 5);
    assert.equal(rows.flat().filter(on => on === true).length, n);
    assert.equal(filled, n);
  }
});

test('the ten frame flags ten as full and zero as empty', () => {
  for (let n = 0; n <= 10; n++) {
    const { full, none } = model.tenFrame(n);
    assert.equal(full, n === 10);
    assert.equal(none, n === 0);
  }
});

test('the ten frame clamps to zero and ten', () => {
  assert.deepEqual(model.tenFrame(-1), model.tenFrame(0));
  assert.deepEqual(model.tenFrame(11), model.tenFrame(10));
});

test('the hook shows five apples in a row and five in a pile', () => {
  const svg = hook.figure.svg;
  assert.equal(objects(svg, 'apple').length, 10);
  const [top, ...pile] = objectRows(svg, 'apple', 'circle', 'cy');
  assert.equal(top, 5);
  assert.ok(pile.length > 1, 'The second group is a pile');
  assert.equal(pile.reduce((sum, count) => sum + count, 0), 5);
});

test('the hook marks five apples as the right choice', () => {
  assert.equal(hook.answer, 0);
  assert.deepEqual(Array.from(hook.options, option => objects(option.svg, 'apple').length), [5, 4]);
  assert.deepEqual(Array.from(hook.options, option => pictureNumber(option.svg, 'hook')), [5, 4]);
});

test('number choices show as many frame dots as the printed number', () => {
  const frameQuestions = new Set(['w-six', 'w-eight', 'p-plus-one', 'a-fingers']);
  for (const question of [{ id: 'hook', options: hook.options }, ...questions]) {
    for (const [i, { svg }] of question.options.entries()) {
      const cells = frameCells(svg);
      const dots = objects(svg, 'dot');
      if (!frameQuestions.has(question.id) && cells.length === 0 && dots.length === 0) continue;
      const label = `${question.id} option ${i + 1}`;
      assert.equal(cells.length, 10, label);
      assert.equal(dots.length, pictureNumber(svg, label), label);
    }
  }
});

for (const [questionId, kind, count] of [
  ['w-six', 'apple', 6],
  ['w-eight', 'dot', 8],
  ['p-plus-one', 'apple', 9],
  ['a-fingers', 'finger', 8]
]) {
  test(`${questionId} shows ${count} ${kind}s`, () => {
    assert.equal(objects(questionsById.get(questionId).figure.svg, kind).length, count);
  });
}

test('p-stars shows five stars and labels both choices correctly', () => {
  const question = questionsById.get('p-stars');
  assert.equal(objects(question.figure.svg, 'star').length, 5);
  for (const option of question.options) {
    const count = option.correct ? 5 : 6;
    assert.equal(pictureNumber(option.svg, 'p-stars'), count);
    assert.equal(objects(option.svg, 'star').length, count);
  }
});

test('p-long-row shows six flowers above seven', () => {
  const svg = questionsById.get('p-long-row').figure.svg;
  assert.equal(objects(svg, 'flower').length, 13);
  assert.deepEqual(objectRows(svg, 'flower', 'line', 'y1'), [6, 7]);
});

test('p-long-row marks seven flowers as correct and six as wrong', () => {
  for (const option of questionsById.get('p-long-row').options) {
    assert.equal(objects(option.svg, 'flower').length, option.correct ? 7 : 6);
  }
});

test('a-spoons shows four spoons and offers four versus three', () => {
  const question = questionsById.get('a-spoons');
  assert.equal(objects(question.figure.svg, 'spoon').length, 4);
  for (const option of question.options) {
    assert.equal(objects(option.svg, 'spoon').length, option.correct ? 4 : 3);
  }
});

test('the summary shows five objects in each group', () => {
  const svg = summary.figure.svg;
  const cells = frameCells(svg);
  assert.equal(cells.length, 10);
  const dots = objects(svg, 'dot').map(([tag]) => ({ x: Number(attr(tag, 'cx')), y: Number(attr(tag, 'cy')) }));
  const inFrame = ({ x, y }) => cells.some(cell =>
    x > cell.x && x < cell.x + cell.size && y > cell.y && y < cell.y + cell.size
  );
  assert.equal(dots.filter(inFrame).length, 5, 'dots in the ten frame');
  const row = dots.filter(dot => !inFrame(dot));
  assert.equal(row.length, 5, 'dots outside the ten frame');
  assert.equal(new Set(row.map(dot => dot.y)).size, 1, 'dots share one row');
  assert.equal(objects(svg, 'finger').length, 5, 'raised fingers');
  assert.equal(objects(svg, 'apple').length, 5, 'apples in the pile');
});

test('every question has two picture choices and one correct answer', () => {
  for (const question of questions) {
    assert.equal(question.type, 'mcq', question.id);
    assertPictureChoices(question.options, question.id);
    assert.equal(question.options.filter(option => option.correct).length, 1, question.id);
  }
});

test('the hook has two picture choices', () => {
  assertPictureChoices(hook.options, 'hook');
});

test('English text has no Vietnamese diacritics', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), vietnamese, `${path}.en`);
    for (const [, label] of (entry.svg || '').matchAll(/<text\b[^>]*\sclass="en"[^>]*>([^<]*)<\/text>/g)) {
      assert.doesNotMatch(label.normalize(), vietnamese, `${path}.svg`);
    }
  }
});

test('Vietnamese read-aloud text has no raw maths signs', () => {
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[=<>+]/, path);
    }
  }
});

test('the textbook reference is marked pending', () => {
  assert.match(KL.nodes[id].ref.vi, /chờ đối chiếu SGK/);
});

test('version is bumped to 3 and visual upgrades hold', () => {
  assert.equal(lesson.version, 3);
  const starsSvg = questionsById.get('p-stars').figure.svg;
  assert.doesNotMatch(starsSvg, /3,\s*4/, 'p-stars should separate 3 and 4');
  assert.doesNotMatch(starsSvg, /fill="#dc2626"/, 'p-stars numbers should share one colour');
  const spoonsSvg = questionsById.get('a-spoons').figure.svg;
  const angles = new Set([...spoonsSvg.matchAll(/class="obj-spoon"\s+transform="rotate\((-?\d+)/g)].map(m => m[1]));
  assert.ok(angles.size >= 3, 'a-spoons should have varied spoon angles');
  const plusOneSvg = questionsById.get('p-plus-one').figure.svg;
  assert.match(plusOneSvg, /class="obj-apple-new"><circle cx="340" cy="150"/, '10th apple aligns in row 2');
});

function makeFakeDom() {
  function makeNode(tag) {
    const el = {
      tagName: tag.toUpperCase(),
      attrs: {},
      children: [],
      listeners: {},
      className: '',
      textContent: '',
      hidden: false,
      disabled: false,
      _innerHTML: '',
      setAttribute(k, v) {
        this.attrs[k] = String(v);
        if (k === 'class') this.className = String(v);
      },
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
          if (sel.startsWith('.')) {
            if ((n.className || '').split(/\s+/).includes(sel.slice(1))) out.push(n);
          } else if (sel.startsWith('[data-role=')) {
            const want = sel.match(/\[data-role="?([^"\]]+)"?\]/)?.[1];
            if (n.attrs?.['data-role'] === want) out.push(n);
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
      set(html) {
        this._innerHTML = String(html);
        this.children = [];
        for (const m of this._innerHTML.matchAll(/<g\b[^>]*class="([^"]*tc-apple[^"]*)"[^>]*>/g)) {
          const g = makeNode('g');
          g.setAttribute('class', m[1]);
          this.children.push(g);
        }
      }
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

test('tap-count widget DOM tasks complete only on real actions', () => {
  const dom = makeFakeDom();
  const prevDoc = globalThis.document;
  const prevUi = KL.ui;
  const prevSvgCreate = KL.svg.create;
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
  KL.ui = {
    h: fakeH,
    bi: obj => fakeH('span', { text: obj?.vi || '' }),
    clear: el => { el.children = []; el.textContent = ''; return el; },
    addStyle: () => {}
  };
  KL.svg.create = (w, h) => {
    const s = dom.makeNode('svg');
    s.setAttribute('viewBox', `0 0 ${w} ${h}`);
    return s;
  };
  try {
    const host = dom.makeNode('div');
    const done = new Set();
    KL.widgets[id + '/tap-count'](host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'no task done before clicking');

    let apples = host.querySelectorAll('.tc-apple');
    assert.equal(apples.length, 3, 'default starts with 3 apples');
    apples[0].click();
    host.querySelectorAll('.tc-apple')[0].click();
    assert.equal(done.has('count'), false, 'repeat tap does not finish count');

    host.querySelectorAll('.tc-apple')[1].click();
    assert.equal(done.has('count'), false, 'partial count does not finish');
    host.querySelectorAll('.tc-apple')[2].click();
    assert.equal(done.has('count'), true, 'counting all apples finishes count');
    assert.equal(done.has('shuffle'), false, 'shuffle not done yet');

    host.querySelector('[data-role="shuffle"]').click();
    assert.equal(done.has('shuffle'), false, 'clicking Mix up alone does not finish shuffle');
    for (let i = 0; i < 3; i++) host.querySelectorAll('.tc-apple')[i].click();
    assert.equal(done.has('shuffle'), true, 'recounting after Mix up finishes shuffle');

    host.querySelector('[data-role="view-frame"]').click();
    const plus = host.querySelector('[data-role="frame-plus"]');
    const minus = host.querySelector('[data-role="frame-minus"]');
    for (let i = 0; i < 6; i++) plus.click();
    assert.equal(done.has('ten'), false, '9 dots does not finish ten');
    plus.click();
    assert.equal(done.has('ten'), true, '10 dots finishes ten');
    for (let i = 0; i < 9; i++) minus.click();
    assert.equal(done.has('zero'), false, '1 dot does not finish zero');
    minus.click();
    assert.equal(done.has('zero'), true, '0 dots finishes zero');
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvgCreate;
  }
});

function checkSvgBounds(svg, label) {
  const vb = svg.match(/viewBox="([^"]+)"/)?.[1]?.split(/\s+/).map(Number);
  if (!vb || vb.length !== 4) return [];
  const [vx, vy, vw, vh] = vb;
  const issues = [];
  for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = ' ' + m[1];
    const txt = m[2].replace(/<[^>]+>/g, '').trim();
    if (!txt) continue;
    const x = Number(a.match(/\sx="([^"]+)"/)?.[1]);
    const y = Number(a.match(/\sy="([^"]+)"/)?.[1]);
    const size = Number(a.match(/\sfont-size="([^"]+)"/)?.[1] || 16);
    const anchor = a.match(/\stext-anchor="([^"]+)"/)?.[1] || 'start';
    const cls = a.match(/\sclass="([^"]+)"/)?.[1] || '';
    if (size < 18) issues.push(`${label}: "${txt}" font-size ${size} < 18`);
    if (cls.includes('vi') && size < 22) issues.push(`${label}: "${txt}" vi font-size ${size} < 22`);
    const estW = txt.length * 0.55 * size;
    const left = anchor === 'middle' ? x - estW / 2 : anchor === 'end' ? x - estW : x;
    const right = left + estW;
    const top = y - size * 0.85;
    const bottom = y + size * 0.2;
    if (left < vx + 2 || right > vx + vw - 2) issues.push(`${label}: "${txt}" horizontal overflow [${left.toFixed(1)}, ${right.toFixed(1)}] in [${vx}, ${vx + vw}]`);
    if (top < vy + 2 || bottom > vy + vh - 2) issues.push(`${label}: "${txt}" vertical overflow [${top.toFixed(1)}, ${bottom.toFixed(1)}] in [${vy}, ${vy + vh}]`);
  }
  return issues;
}

test('rule 91: all SVG labels fit all four edges and respect minimum font sizes', () => {
  const overflowSample = '<svg viewBox="0 0 400 100"><text x="390" y="50" text-anchor="middle" font-size="26" class="vi">chữ tràn mép phải</text></svg>';
  assert.ok(checkSvgBounds(overflowSample, 'self-test').length > 0, 'self-test must catch overflow');
  const issues = [];
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.svg === 'string') issues.push(...checkSvgBounds(entry.svg, path));
  }
  assert.deepEqual(issues, []);
});

