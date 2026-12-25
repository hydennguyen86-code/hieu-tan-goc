'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-part-whole';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/split'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const questionsById = new Map(questions.map(question => [question.id, question]));
const [splitting, joining, zeroAndTen] = why.blocks.filter(block => block.type === 'chain').map(block => block.items);

function attr(tag, name) {
  return tag?.match(new RegExp(`\\s${name}\\s*=\\s*(['"])(.*?)\\1`))?.[2];
}

function objects(svg, kind) {
  return Array.from(svg.matchAll(/<[a-z][\w:-]*\b[^>]*>/gi)).filter(([tag]) =>
    (attr(tag, 'class') || '').split(/\s+/).includes('obj-' + kind)
  );
}

function numerals(text) {
  return Array.from(text.matchAll(/\d+/g), ([n]) => Number(n));
}

function pictureNumbers(svg) {
  return Array.from(svg.matchAll(/<text\b[^>]*>\s*(\d+)\s*<\/text>/g), ([, n]) => Number(n));
}

function groupedCounts(svg, kind, child, xAttr, boundary) {
  const counts = [0, 0];
  for (const object of objects(svg, kind)) {
    const tag = svg.slice(object.index + object[0].length).match(new RegExp(`^\\s*<${child}\\b[^>]*>`))?.[0];
    const x = Number(attr(tag, xAttr));
    assert.ok(Number.isFinite(x) && x !== boundary, `Missing group position for obj-${kind}`);
    counts[x < boundary ? 0 : 1]++;
  }
  return counts;
}

function frameCells(svg) {
  return [...svg.matchAll(/<rect\b[^>]*>/g)].filter(([tag]) =>
    attr(tag, 'x') !== undefined && Number(attr(tag, 'width')) === Number(attr(tag, 'height'))
  );
}

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [key, child] of Object.entries(value)) yield* lessonEntries(child, `${path}.${key}`);
}

test('splits lists every ordered pair including both zero endpoints', () => {
  for (let n = 0; n <= 10; n++) {
    const expected = Array.from({ length: n + 1 }, (_, right) => [n - right, right]);
    assert.deepEqual(Array.from(model.splits(n), pair => [...pair]), expected, `splits of ${n}`);
  }
});

test('isSplit accepts exactly nonnegative whole-number parts that make the whole', () => {
  for (let n = 0; n <= 10; n++) {
    for (let a = 0; a <= 10; a++) {
      for (let b = 0; b <= 10; b++) {
        assert.equal(model.isSplit(n, a, b), a + b === n, `${n} split into ${a} and ${b}`);
      }
    }
  }
  for (const [n, a, b] of [
    [-1, -1, 0], [7, -1, 8], [7, 8, -1], [7, 3.5, 3.5], [7.5, 7, 0.5],
    ['7', 5, 2], [7, '5', 2], [7, 5, '2'], [0, null, 0], [0, NaN, 0]
  ]) {
    assert.equal(model.isSplit(n, a, b), false, `invalid split ${n}, ${a}, ${b}`);
  }
});

test('bondsOf includes each unordered pair once, including the equal pair for even totals', () => {
  for (let n = 0; n <= 10; n++) {
    const bonds = model.bondsOf(n);
    const smallerParts = [];
    for (const pair of bonds) {
      assert.equal(pair.length, 2, `bond for ${n}`);
      const [a, b] = pair;
      assert.ok(Number.isInteger(a) && a >= 0 && Number.isInteger(b) && b >= 0, `${n}: ${pair}`);
      assert.equal(a + b, n, `bond for ${n}`);
      smallerParts.push(Math.min(a, b));
    }
    assert.deepEqual(smallerParts.sort((a, b) => a - b),
      Array.from({ length: Math.floor(n / 2) + 1 }, (_, i) => i), `bonds for ${n}`);
  }
});

test('move transfers one bead in either direction and stops at either end', () => {
  for (let n = 0; n <= 10; n++) {
    for (let right = 0; right <= n; right++) {
      const label = `${n} beads, ${right} on the right`;
      assert.equal(model.move(n, right, -1), right === 0 ? 0 : right - 1, label);
      assert.equal(model.move(n, right, 1), right === n ? n : right + 1, label);
      assert.equal(model.move(n, right, 0), right, label);
    }
  }
});

test('every bead layout keeps the two groups in order and leaves space between centres', () => {
  const { W, R } = model;
  assert.ok(R > 0 && W >= 2 * R);
  for (let n = 0; n <= 10; n++) {
    for (let right = 0; right <= n; right++) {
      const label = `${n} beads, ${right} on the right`;
      const beads = model.layout(n, right);
      assert.equal(beads.length, n, label);
      const ordered = Array.from(beads).sort((a, b) => a.x - b.x);
      for (const [i, { x, side }] of ordered.entries()) {
        assert.equal(side, i < n - right ? 'left' : 'right', label);
        assert.ok(x >= R && x <= W - R, `${label}: x=${x} is outside the string`);
        if (i > 0) assert.ok(x - ordered[i - 1].x >= 2 * R, `${label}: beads overlap`);
      }
    }
  }
});

test('foundAll needs every ordered key and ignores duplicate or unrelated keys', () => {
  const allKeys = new Set();
  for (let a = 0; a <= 10; a++) {
    for (let b = 0; b <= 10; b++) {
      const key = model.key(a, b);
      assert.equal(typeof key, 'string');
      assert.ok(key && !allKeys.has(key), `duplicate key for ${a}, ${b}`);
      allKeys.add(key);
    }
  }
  for (let n = 0; n <= 10; n++) {
    const keys = Array.from({ length: n + 1 }, (_, right) => model.key(n - right, right));
    assert.equal(model.foundAll(n, []), false, `empty search for ${n}`);
    assert.equal(model.foundAll(n, keys), true, `all splits of ${n}`);
    assert.equal(model.foundAll(n, [...keys].reverse().concat(keys[0])), true, `order and duplicates for ${n}`);
    for (const missing of keys) {
      const partial = keys.filter(key => key !== missing);
      partial.push(model.key(n, 1), ...partial);
      assert.equal(model.foundAll(n, partial), false, `missing ${missing}`);
    }
  }
});

test('the split sentence names the whole and both parts in both languages', () => {
  for (let n = 0; n <= 10; n++) {
    for (let b = 0; b <= n; b++) {
      const a = n - b;
      assert.deepEqual({ ...model.sentence(n, a, b) }, { vi: `${n} gồm ${a} và ${b}.`, en: `${n} is ${a} and ${b}.` });
    }
  }
});

test('the hook draws seven flowers and the answer rows show their different splits', () => {
  const flowers = objects(hook.figure.svg, 'flower').length;
  assert.equal(flowers, 7);
  assert.deepEqual(numerals(hook.prompt.vi), [flowers]);
  for (const [i, option] of hook.options.entries()) {
    const dots = [...option.svg.matchAll(/<circle\b[^>]*>/g)].map(([tag]) => tag);
    const dividers = [...option.svg.matchAll(/<line\b[^>]*>/g)].map(([tag]) => tag);
    const splits = dividers.map(tag => {
      const x = Number(attr(tag, 'x1'));
      const y = (Number(attr(tag, 'y1')) + Number(attr(tag, 'y2'))) / 2;
      const row = dots.filter(dot => Number(attr(dot, 'cy')) === y);
      assert.equal(row.length, flowers, `hook option ${i + 1}, row at ${y}`);
      return [row.filter(dot => Number(attr(dot, 'cx')) < x).length,
        row.filter(dot => Number(attr(dot, 'cx')) > x).length];
    });
    assert.deepEqual(splits, i === hook.answer ? [[6, 1], [5, 2], [4, 3]] : [[4, 3]]);
    assert.equal(dots.length, splits.length * flowers);
    if (i === hook.answer) assert.deepEqual(splits.flat(), numerals(hook.reveal.vi));
  }
});

test('why shows the two flower splits of seven and nine dots after joining', () => {
  for (const [item, expected] of [[splitting[0], [5, 2]], [splitting[2], [4, 3]]]) {
    const counts = ['pink', 'yellow'].map(kind => objects(item.svg, kind).length);
    assert.deepEqual(counts, expected);
    const total = objects(item.svg, 'flower').length;
    assert.deepEqual(numerals(item.text.vi), [total, ...counts]);
    assert.equal(total, counts[0] + counts[1]);
    assert.deepEqual(pictureNumbers(item.svg), counts);
  }
  const { svg, text } = joining[0];
  const groups = ['pink', 'yellow', 'joined'].map(kind => objects(svg, kind).length);
  assert.deepEqual(groups, [6, 3, 9]);
  assert.deepEqual(groups, numerals(text.vi));
  assert.equal(objects(svg, 'dot').length, groups.reduce((sum, count) => sum + count, 0));
});

test('bead counts agree with the left and right numbers printed under the strings', () => {
  for (const [item, expected] of [
    [zeroAndTen[0], [9, 0]], [zeroAndTen[1], [9, 1]],
    [summary.keyPoints[3], [4, 0]], [summary.keyPoints[4], [9, 1]]
  ]) {
    const counts = ['left', 'right'].map(kind => objects(item.svg, kind).length);
    assert.deepEqual(counts, expected, item.text.vi);
    assert.deepEqual(pictureNumbers(item.svg), counts, item.text.vi);
    assert.equal(objects(item.svg, 'bead').length, counts[0] + counts[1], item.text.vi);
  }
});

test('w-hands draws seven raised fingers and the three folded in the prompt', () => {
  const { figure, prompt, options } = questionsById.get('w-hands');
  const counts = ['finger', 'folded'].map(kind => objects(figure.svg, kind).length);
  assert.deepEqual([counts[0], counts[1]], [7, 3]);
  assert.deepEqual(numerals(prompt.vi), [counts[1]]);
  assert.deepEqual(numerals(options.find(option => option.correct).text.vi), [counts[0]]);
});

test('w-ten draws eight dots and two empty cells', () => {
  const { figure, prompt, options } = questionsById.get('w-ten');
  const cells = frameCells(figure.svg).length;
  const dots = objects(figure.svg, 'dot').length;
  assert.deepEqual([cells, dots], [10, 8]);
  assert.deepEqual(numerals(prompt.vi), [cells, dots]);
  assert.deepEqual(numerals(options.find(option => option.correct).text.vi), [dots, cells - dots]);
});

test('the p-one-way and p-zero prompts show all their beads on one side', () => {
  for (const [questionId, count] of [['p-one-way', 6], ['p-zero', 5]]) {
    const { figure, prompt } = questionsById.get(questionId);
    assert.equal(objects(figure.svg, 'bead').length, count, questionId);
    assert.equal(objects(figure.svg, 'left').length, numerals(prompt.vi)[0], questionId);
    assert.equal(objects(figure.svg, 'right').length, 0, questionId);
  }
  const option = questionsById.get('p-zero').options.find(choice => !choice.correct);
  assert.equal(objects(option.svg, 'bead').length, 5, 'Five beads in the answer picture');
  assert.deepEqual(['left', 'right'].map(kind => objects(option.svg, kind).length), [5, 0]);
});

test('p-join-back and p-count draw both groups that are joined', () => {
  const sweets = questionsById.get('p-join-back');
  const plates = ['plate1', 'plate2'].map(kind => objects(sweets.figure.svg, kind).length);
  assert.deepEqual(plates, [5, 3]);
  const total = objects(sweets.figure.svg, 'candy').length;
  assert.equal(total, plates[0] + plates[1]);
  assert.deepEqual(numerals(sweets.prompt.vi), [total]);
  assert.deepEqual(numerals(sweets.options.find(option => !option.correct).feedback.vi), []);
  assert.equal(objects(sweets.options[1].svg, 'candy').length, 5, 'wrong option shows 5 candies instead of < 8');

  const apples = questionsById.get('p-count');
  const counts = groupedCounts(apples.figure.svg, 'apple', 'circle', 'cx', 200);
  assert.deepEqual(counts, [4, 3]);
  assert.deepEqual(numerals(apples.options.find(option => !option.correct).feedback.vi), []);
  assert.deepEqual(numerals(apples.options.find(option => option.correct).text.vi), [counts[0] + counts[1]]);
});

test('a-cakes draws six cakes in the prompt and the two counts named by each choice', () => {
  const { figure, prompt, options } = questionsById.get('a-cakes');
  const total = objects(figure.svg, 'cake').length;
  assert.equal(total, 6);
  assert.deepEqual(numerals(prompt.vi), [total]);
  for (const option of options) {
    const counts = groupedCounts(option.svg, 'cake', 'rect', 'x', 130);
    assert.deepEqual(counts, numerals(option.text.vi));
    assert.deepEqual(counts, numerals(option.text.en));
    assert.equal(counts[0] + counts[1] === total, !!option.correct);
  }
});

test('a-chairs draws ten chairs and six children, leaving four empty seats', () => {
  const { figure, prompt, options } = questionsById.get('a-chairs');
  const chairs = objects(figure.svg, 'chair').length;
  const kids = objects(figure.svg, 'kid').length;
  assert.deepEqual([chairs, kids], [10, 6]);
  assert.deepEqual(numerals(prompt.vi), [chairs, kids]);
  assert.deepEqual(numerals(options.find(option => option.correct).text.vi), [chairs - kids]);
});

test('number choices show as many dots as the numeral and both option texts', () => {
  const frameChoices = new Set(['w-hands:1', 'w-hands:2', 'p-join-back:1', 'p-count:1', 'p-count:2', 'a-chairs:1', 'a-chairs:2']);
  for (const question of [hook, ...questions]) {
    for (const [i, option] of question.options.entries()) {
      const label = `${question.id || 'hook'}:${i + 1}`;
      const dots = objects(option.svg, 'dot').length;
      if (!frameChoices.has(label) && dots === 0) continue;
      assert.equal(frameCells(option.svg).length, 10, label);
      assert.deepEqual(pictureNumbers(option.svg), [dots], label);
      assert.deepEqual(numerals(option.text.vi), [dots], label);
      assert.deepEqual(numerals(option.text.en), [dots], label);
    }
  }
});

test('every question has two picture choices and one correct answer', () => {
  for (const question of [hook, ...questions]) {
    const label = question.id || 'hook';
    assert.equal(question.options.length, 2, label);
    if (question === hook) {
      assert.ok(Number.isInteger(hook.answer) && hook.answer >= 0 && hook.answer < hook.options.length);
      assert.ok(hook.options.every((option, i) => !option.correct || i === hook.answer));
    } else {
      assert.equal(question.type, 'mcq', label);
      assert.equal(question.options.filter(option => option.correct).length, 1, label);
    }
    for (const [i, option] of question.options.entries()) {
      const choice = `${label} option ${i + 1}`;
      assert.match(option.svg, /^<svg\b[\s\S]*<\/svg>$/, choice);
      for (const lang of ['vi', 'en']) assert.ok(option.alt?.[lang]?.trim(), `${choice} alt.${lang}`);
    }
  }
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
      assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[=<>+−]/, path);
    }
  }
});

test('the pending textbook reference and the link to the counting prerequisite are present', () => {
  const node = KL.nodes[id];
  assert.match(node.ref.vi, /chờ đối chiếu SGK/);
  assert.deepEqual(Array.from(node.prerequisites), ['m1-numbers-10']);
  for (const prerequisite of node.prerequisites) assert.ok(summary.links.some(link => link.lesson === prerequisite));
  assert.ok([...practice.questions, ...apply.questions].some(question => question.kind === 'connect'));
});

test('version is bumped to 3 and p-one-way uses neutral option pictures', () => {
  assert.equal(lesson.version, 3);
  const pOneWay = questionsById.get('p-one-way');
  assert.deepEqual(pictureNumbers(pOneWay.options[0].svg), [6, 3, 3]);
  assert.deepEqual(pictureNumbers(pOneWay.options[1].svg), [6, 3, 3]);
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
          } else if (sel.startsWith('[data-')) {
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
      set(html) {
        this._innerHTML = String(html);
        this.children = [];
        for (const m of this._innerHTML.matchAll(/<circle\b[^>]*class="([^"]*pw-bead[^"]*)"[^>]*>/g)) {
          const c = makeNode('circle');
          c.setAttribute('class', m[1]);
          this.children.push(c);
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

test('split widget DOM tasks complete only on real actions', () => {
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
  KL.svg.create = (w, h) => { const s = dom.makeNode('svg'); s.setAttribute('viewBox', `0 0 ${w} ${h}`); return s; };
  try {
    const host = dom.makeNode('div');
    const done = new Set();
    KL.widgets[id + '/split'](host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'no task done before clicking');

    const toRight = host.querySelector('[data-role="to-right"]');
    const toLeft = host.querySelector('[data-role="to-left"]');
    const plus = host.querySelector('[data-role="n-plus"]');
    const board = host.querySelector('[data-role="pw-board"]');
    assert.equal(board.getAttribute('data-split'), '9-0', 'starts at 9 beads');

    // clicking disabled toLeft does nothing
    toLeft.click();
    assert.equal(done.size, 0);

    toRight.click();
    assert.equal(done.has('split'), true);
    assert.equal(done.has('zero'), false);
    assert.equal(done.has('all'), false);
    assert.equal(done.has('ten'), false);

    // move all 9 beads to the right -> triggers zero and all
    for (let i = 0; i < 8; i++) toRight.click();
    assert.equal(done.has('zero'), true);
    assert.equal(done.has('all'), true);
    assert.equal(done.has('ten'), false);

    // switch to 10 beads and split once -> triggers ten
    plus.click();
    assert.equal(done.has('ten'), false);
    toRight.click();
    assert.equal(done.has('ten'), true);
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
    const txt = m[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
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
