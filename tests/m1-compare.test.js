'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-compare';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/match'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const questionsById = new Map(questions.map(question => [question.id, question]));
const [pairing, signs] = why.blocks.filter(block => block.type === 'chain').map(block => block.items);

function attr(tag, name) {
  return tag?.match(new RegExp(`\\s${name}\\s*=\\s*(['"])(.*?)\\1`))?.[2];
}

function withClass(svg, className) {
  return Array.from(svg.matchAll(/<[a-z][\w:-]*\b[^>]*>/gi)).filter(([tag]) =>
    (attr(tag, 'class') || '').split(/\s+/).includes(className)
  );
}

function objects(svg, kind) {
  return withClass(svg, 'obj-' + kind);
}

function firstChild(svg, object) {
  return svg.slice(object.index + object[0].length).match(/^\s*(<[^>]+>)/)?.[1];
}

function candyBody(svg, candy) {
  const group = svg.slice(candy.index + candy[0].length).split('</g>', 1)[0];
  return group.match(/<ellipse\b[^>]*>/)?.[0];
}

function span(xs) {
  assert.ok(xs.length > 1 && xs.every(Number.isFinite), 'Row must have readable positions');
  return Math.max(...xs) - Math.min(...xs);
}

function rows(tags, yAttr, xAttr) {
  const byY = new Map();
  for (const tag of tags) {
    const x = Number(attr(tag, xAttr));
    const y = Number(attr(tag, yAttr));
    assert.ok(Number.isFinite(x) && Number.isFinite(y), tag);
    if (!byY.has(y)) byY.set(y, []);
    byY.get(y).push(x);
  }
  return [...byY.keys()].sort((a, b) => a - b).map(y => byY.get(y));
}

function numerals(text) {
  return Array.from(text.matchAll(/\d+/g), ([n]) => Number(n));
}

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [key, child] of Object.entries(value)) yield* lessonEntries(child, `${path}.${key}`);
}

test('compare and pairUp account for both rows for every pair from zero to ten', () => {
  for (let a = 0; a <= 10; a++) {
    for (let b = 0; b <= 10; b++) {
      const label = `${a} cups, ${b} spoons`;
      const difference = a - b;
      assert.equal(model.compare(a, b), ['<', '=', '>'][Math.sign(difference) + 1], label);
      const { pairs, leftover, side } = model.pairUp(a, b);
      assert.equal(pairs, Math.min(a, b), label);
      assert.equal(leftover, Math.abs(difference), label);
      assert.equal(side, ['bottom', null, 'top'][Math.sign(difference) + 1], label);
      assert.equal(pairs + (side === 'top' ? leftover : 0), a, label);
      assert.equal(pairs + (side === 'bottom' ? leftover : 0), b, label);
    }
  }
});

test('packed and spread rows keep every object inside the board', () => {
  const { LEFT, RIGHT, TIGHT, W } = model;
  assert.ok(0 <= LEFT && LEFT < RIGHT && RIGHT <= W);
  assert.ok(TIGHT > 0);
  for (let n = 0; n <= 10; n++) {
    const packed = model.layout(n, false);
    const spread = model.layout(n, true);
    for (const row of [packed, spread]) {
      assert.equal(row.length, n, `${n} positions`);
      for (const x of row) assert.ok(x >= LEFT && x <= RIGHT, `x=${x}, n=${n}`);
    }
    if (n === 0) continue;
    assert.equal(packed[0], LEFT);
    for (let i = 1; i < n; i++) assert.equal(packed[i] - packed[i - 1], TIGHT);
    if (n === 1) {
      assert.ok(Math.abs(spread[0] - (LEFT + RIGHT) / 2) <= 0.5);
      continue;
    }
    assert.equal(spread[0], LEFT);
    assert.equal(spread[n - 1], RIGHT);
    const spacing = (RIGHT - LEFT) / (n - 1);
    for (let i = 1; i < n; i++) {
      const gap = spread[i] - spread[i - 1];
      assert.ok(gap > 0 && Math.abs(gap - spacing) <= 1, `n=${n}, gap ${i}=${gap}`);
    }
  }
});

test('new rows offer valid counts and include equal and unequal rows', () => {
  for (const pair of model.SETS) {
    assert.equal(pair.length, 2);
    for (const count of pair) assert.ok(Number.isInteger(count) && count >= 1 && count <= 10);
  }
  assert.ok(model.SETS.some(([a, b]) => a === b), 'There must be an equal pair');
  assert.ok(model.SETS.some(([a, b]) => a > b), 'The top row can have more');
  assert.ok(model.SETS.some(([a, b]) => a < b), 'The bottom row can have more');
});

test('comparison sentences say both operands and the relation in both languages', () => {
  const vi = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  const en = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  for (let a = 0; a <= 10; a++) {
    for (let b = 0; b <= 10; b++) {
      const relation = Math.sign(a - b) + 1;
      assert.deepEqual({ ...model.sentence(a, b) }, {
        vi: `${vi[a]} ${['bé hơn', 'bằng', 'lớn hơn'][relation]} ${vi[b]}`,
        en: `${en[a]} ${['is less than', 'equals', 'is greater than'][relation]} ${en[b]}`
      });
    }
  }
});

test('the hook shows more cups even though the spoon row spans farther', () => {
  const { svg } = hook.figure;
  const cups = objects(svg, 'cup');
  const spoons = objects(svg, 'spoon');
  assert.equal(cups.length, 5);
  assert.equal(spoons.length, 4);
  assert.deepEqual(numerals(hook.reveal.vi), [cups.length - spoons.length]);
  const cupXs = cups.map(cup => Number(attr(firstChild(svg, cup), 'd')?.match(/^M(-?\d+(?:\.\d+)?),/)?.[1]));
  const spoonXs = spoons.map(spoon => Number(attr(firstChild(svg, spoon), 'cx')));
  assert.ok(span(spoonXs) > span(cupXs));
  assert.equal(hook.answer, hook.options.findIndex(option => objects(option.svg, 'cup').length === 1));
});

test('the pairing chain shows four pairs with a cup left over, then six equal pairs', () => {
  for (const { svg } of pairing.slice(0, 2)) {
    assert.equal(objects(svg, 'cup').length, 5);
    assert.equal(objects(svg, 'spoon').length, 4);
    assert.equal(withClass(svg, 'pair-line').length, 4);
  }
  assert.deepEqual(numerals(pairing[1].text.vi), [1]);
  const { svg } = pairing[2];
  const candyBodies = objects(svg, 'candy').map(candy => candyBody(svg, candy));
  const [top, bottom] = rows(candyBodies, 'cy', 'cx');
  assert.deepEqual([top.length, bottom.length], [6, 6]);
  const pairs = withClass(svg, 'pair-line');
  const positions = xs => [...xs].sort((a, b) => a - b);
  assert.deepEqual(positions(pairs.map(([tag]) => Number(attr(tag, 'x1')))), positions(top));
  assert.deepEqual(positions(pairs.map(([tag]) => Number(attr(tag, 'x2')))), positions(bottom));
});

test('the signs chain draws the groups used to explain greater than and equals', () => {
  const dots = objects(signs[0].svg, 'dot');
  const left = dots.filter(([tag]) => Number(attr(tag, 'cx')) < 200).length;
  assert.deepEqual([left, dots.length - left], [5, 3]);
  const { svg } = signs[3];
  assert.deepEqual(rows(objects(svg, 'ball').map(([tag]) => tag), 'cy', 'cx').map(row => row.length), [4, 4]);
  assert.equal(withClass(svg, 'pair-line').length, 4);
});

test('w-balls shows five in the longer top row and seven in the shorter bottom row', () => {
  const { figure, options } = questionsById.get('w-balls');
  const [top, bottom] = rows(objects(figure.svg, 'ball').map(([tag]) => tag), 'cy', 'cx');
  assert.deepEqual([top.length, bottom.length], [5, 7]);
  assert.ok(span(top) > span(bottom));
  assert.deepEqual(numerals(options.find(option => option.correct).feedback.vi), [bottom.length, top.length]);
  assert.deepEqual(numerals(options.find(option => !option.correct).feedback.vi), []);
});

test('the row pictures are two empty bars and point to the top or bottom row named by each choice', () => {
  const choices = [...questionsById.get('w-balls').options, questionsById.get('p-plus-one').options[0]];
  for (const option of choices) {
    const { svg } = option;
    // the rows are empty bars (review of PR #42): nothing to count that could contradict "more" / "the same"
    assert.equal((svg.match(/<circle\b/g) || []).length, 0, option.alt.en);
    const bars = Array.from(svg.matchAll(/<rect\b[^>]*>/g), ([tag]) => tag).filter(tag => attr(tag, 'width') !== '160');
    const rowYs = [...new Set(bars.map(tag => Number(attr(tag, 'y')) + Number(attr(tag, 'height')) / 2))].sort((a, b) => a - b);
    assert.equal(rowYs.length, 2, option.alt.en);
    const arrow = svg.match(/<path\b[^>]*>/)?.[0];
    const target = attr(arrow, 'd')?.match(/^M[\d.]+,[\d.]+ L[\d.]+,([\d.]+)/)?.[1];
    const row = option.text.en.toLowerCase().includes('top') ? 0 : 1;
    assert.equal(Number(target), rowYs[row], option.alt.en);
  }
});

for (const [questionId, kind, boundary, counts] of [
  ['w-sign', 'orange', 200, [4, 7]],
  ['p-reverse', 'dot', 200, [6, 8]]
]) {
  test(`${questionId} draws ${counts[0]} objects on the left and ${counts[1]} on the right`, () => {
    const question = questionsById.get(questionId);
    const { svg } = question.figure;
    const xs = objects(svg, kind).map(object => Number(attr(kind === 'orange' ? firstChild(svg, object) : object[0], 'cx')));
    assert.deepEqual([xs.filter(x => x < boundary).length, xs.filter(x => x > boundary).length], counts);
    const displayed = [...svg.matchAll(/<text\b[^>]*>([^<]+)<\/text>/g)].flatMap(([, text]) => numerals(text));
    assert.deepEqual(displayed, counts);
    const claim = questionId === 'w-sign' ? question.options.find(option => option.correct).text.vi : question.prompt.vi;
    assert.deepEqual(numerals(claim), counts);
  });
}

test('p-animals and p-mixed draw each group counted in the feedback', () => {
  const animals = questionsById.get('p-animals');
  const elephants = objects(animals.figure.svg, 'elephant').length;
  const ants = objects(animals.figure.svg, 'ant').length;
  assert.deepEqual([elephants, ants], [3, 5]);
  assert.deepEqual(numerals(animals.options.find(option => option.correct).feedback.vi), [ants, elephants]);

  const mixed = questionsById.get('p-mixed');
  const red = objects(mixed.figure.svg, 'red').length;
  const blue = objects(mixed.figure.svg, 'blue').length;
  assert.deepEqual([red, blue], [7, 5]);
  assert.equal(objects(mixed.figure.svg, 'ball').length, red + blue);
  assert.deepEqual(numerals(mixed.options.find(option => option.correct).feedback.vi), [red, blue, red, blue]);
});

test('p-plus-one draws four candy pairs and one new candy in the top row', () => {
  const { figure, prompt } = questionsById.get('p-plus-one');
  const { svg } = figure;
  const candies = objects(svg, 'candy');
  const additions = objects(svg, 'new');
  assert.equal(additions.length, 1);
  assert.deepEqual(numerals(prompt.vi), [additions.length]);
  const newCandy = candies.find(candy => candy.index === additions[0].index + additions[0][0].length);
  assert.ok(newCandy, 'The extra marker encloses a candy');
  const tops = candies.filter(candy => Number(attr(candyBody(svg, candy), 'cy')) < 100);
  assert.ok(tops.includes(newCandy));
  assert.deepEqual([tops.length - additions.length, candies.length - tops.length], [4, 4]);
  assert.equal(withClass(svg, 'pair-line').length, 4);
});

test('a-chairs draws five children and four chairs mixed together', () => {
  const { figure, options } = questionsById.get('a-chairs');
  const { svg } = figure;
  const kids = objects(svg, 'kid');
  const chairs = objects(svg, 'chair');
  assert.deepEqual([kids.length, chairs.length], [5, 4]);
  const ys = group => new Set(group.map(object => Math.round(Number(attr(firstChild(svg, object), 'y')) / 50)));
  assert.ok(ys(kids).size >= 2 && ys(chairs).size >= 2, 'kids and chairs are mixed across rows');
  assert.deepEqual(numerals(options.find(option => !option.correct).feedback.vi), []);
});

test('a-bags places 8 on the smaller bag and 6 on the larger one', () => {
  const { figure, options } = questionsById.get('a-bags');
  const bags = objects(figure.svg, 'bag');
  assert.equal(bags.length, 2);
  const outlines = bags.map(bag => {
    const path = attr(firstChild(figure.svg, bag), 'd');
    return Array.from(path.matchAll(/[ML](-?\d+(?:\.\d+)?),/g), ([, x]) => Number(x));
  });
  assert.ok(span(outlines[0]) < span(outlines[1]));
  const labels = [...figure.svg.matchAll(/(<text\b[^>]*>)(\d+)<\/text>/g)];
  assert.deepEqual(labels.map(([, , n]) => Number(n)), [8, 6]);
  for (const [i, [, tag, n]] of labels.entries()) {
    const x = Number(attr(tag, 'x'));
    assert.ok(x > Math.min(...outlines[i]) && x < Math.max(...outlines[i]), `Label ${n} must sit on its bag`);
  }
  for (const option of options) {
    assert.equal(objects(option.svg, 'bag').length, 1);
    const printed = Array.from(option.svg.matchAll(/<text\b[^>]*>(\d+)<\/text>/g), ([, n]) => Number(n));
    assert.deepEqual(printed, numerals(option.text.vi));
    assert.deepEqual(printed, numerals(option.text.en));
    assert.equal(!!option.correct, printed[0] === 8);
  }
});

test('object icons in the answer pictures show the object named in their alt text', () => {
  const choices = [
    [hook, [{ cup: 1, spoon: 0 }, { cup: 0, spoon: 1 }]],
    [questionsById.get('p-animals'), [{ ant: 1, elephant: 0 }, { ant: 0, elephant: 1 }]],
    [questionsById.get('p-mixed'), [{ ball: 1 }, { ball: 1 }]],
    [questionsById.get('a-chairs'), [{ kid: 3, chair: 2 }, { kid: 3, chair: 3 }]]
  ];
  for (const [question, expected] of choices) {
    for (const [i, option] of question.options.entries()) {
      for (const [kind, count] of Object.entries(expected[i])) {
        assert.equal(objects(option.svg, kind).length, count, `${question.id || 'hook'} option ${i + 1}: ${kind}`);
      }
    }
  }
  const { figure, options } = questionsById.get('p-mixed');
  for (const [i, kind] of ['red', 'blue'].entries()) {
    assert.equal(attr(objects(options[i].svg, 'ball')[0][0], 'fill'), attr(objects(figure.svg, kind)[0][0], 'fill'));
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

test('version is bumped to 2 and sign figures include dots', () => {
  assert.equal(lesson.version, 2);
  assert.equal(objects(signs[1].svg, 'dot').length, 8, '5 > 3 has 5 + 3 dots');
  assert.equal(objects(signs[2].svg, 'dot').length, 8, '3 < 5 has 3 + 5 dots');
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
        for (const m of this._innerHTML.matchAll(/<g\b[^>]*class="([^"]*mc-thing[^"]*)"[^>]*>/g)) {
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

test('match widget DOM tasks complete only on real actions', () => {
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
    KL.widgets[id + '/match'](host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'no task done before clicking');

    const pairBtn = host.querySelector('[data-role="pair"]');
    const spreadBtn = host.querySelector('[data-role="spread"]');
    const newBtn = host.querySelector('[data-role="new-set"]');

    spreadBtn.click();
    assert.equal(done.has('spread'), false);

    pairBtn.click(); pairBtn.click();
    assert.equal(done.has('pair'), false);
    pairBtn.click();
    assert.equal(done.has('pair'), true);

    spreadBtn.click();
    assert.equal(done.has('spread'), true);

    host.querySelector('[data-sign="<"]').click();
    assert.equal(done.has('sign'), false);
    host.querySelector('[data-sign=">"]').click();
    assert.equal(done.has('sign'), true);
    assert.equal(done.has('equal'), false);

    newBtn.click();
    for (let i = 0; i < 6; i++) pairBtn.click();
    host.querySelector('[data-sign="="]').click();
    assert.equal(done.has('equal'), true);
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
