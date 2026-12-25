'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-add-sub-20';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/ten-frames'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const questionsById = new Map(questions.map(question => [question.id, question]));
const chains = why.blocks.filter(block => block.type === 'chain').map(block => block.items);

function attr(tag, name) {
  return tag?.match(new RegExp('\\s' + name + '\\s*=\\s*([\'"])(.*?)\\1'))?.[2];
}

function hasClass(tag, name) {
  return (attr(tag, 'class') || '').split(/\s+/).includes(name);
}

function withClass(svg, name) {
  return [...svg.matchAll(/<[a-z][\w:-]*\b[^>]*>/gi)].filter(([tag]) => hasClass(tag, name));
}

function numerals(text) {
  return [...text.matchAll(/\d+/g)].map(([number]) => Number(number));
}

function labels(svg) {
  return [...svg.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g)].map(([, label]) => label);
}

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [key, child] of Object.entries(value)) {
    if (key !== 'svg') yield* lessonEntries(child, path + '.' + key);
  }
}

function count(svg, kind) {
  return withClass(svg, 'obj-' + kind).length;
}

function horizontalCounts(svg, kind, divider, xOf) {
  const xs = withClass(svg, 'obj-' + kind).map(xOf);
  assert.ok(xs.every(x => Number.isFinite(x) && x !== divider), kind);
  return [xs.filter(x => x < divider).length, xs.filter(x => x > divider).length];
}

test('makeTen and addText account for both addends from 1 to 10', () => {
  for (let a = 1; a <= 10; a++) {
    for (let b = 1; b <= 10; b++) {
      const prefix = a + ' + ' + b + ' = ';
      const sum = a + b;
      const rest = sum > 10 ? sum - 10 : 0;
      const fill = b - rest;
      assert.deepEqual({ ...model.makeTen(a, b) }, { fill, rest, sum }, prefix);
      const split = a < 10 && sum > 10 ? a + ' + ' + (10 - a) + ' + ' + (sum - 10) + ' = ' : '';
      assert.equal(model.addText(a, b), prefix + split + sum, prefix);
    }
  }
});

test('subThroughTen and subText take loose dots first for every valid subtraction', () => {
  for (let a = 10; a <= 19; a++) {
    for (let b = 1; b <= 9 && b <= a; b++) {
      const prefix = a + ' − ' + b + ' = ';
      const diff = a - b;
      const second = diff < 10 ? 10 - diff : 0;
      const first = b - second;
      assert.deepEqual({ ...model.subThroughTen(a, b) }, { first, second, diff }, prefix);
      const split = a > 10 && diff < 10 ? a + ' − ' + (a - 10) + ' − ' + (10 - diff) + ' = ' : '';
      assert.equal(model.subText(a, b), prefix + split + diff, prefix);
    }
  }
});

test('tensOnes gives the two decimal digits from 0 to 20', () => {
  for (let n = 0; n <= 20; n++) {
    const [tens, ones] = String(n).padStart(2, '0').split('').map(Number);
    assert.deepEqual({ ...model.tensOnes(n) }, { tens, ones }, String(n));
  }
});

test('the twenty cell centres are distinct and inside the 400 by 200 board', () => {
  assert.deepEqual([model.W, model.H], [400, 200]);
  const centres = new Set();
  for (const edge of [model.LX, model.RX]) {
    for (let i = 0; i < 10; i++) {
      const { x, y } = model.cell(edge, i);
      assert.ok(0 < x && x < 400 && 0 < y && y < 200, 'frame ' + edge + ', cell ' + i);
      centres.add(x + ',' + y);
    }
  }
  assert.equal(centres.size, 20);
});

test('the hook draws each tray of cookies and the egg picture draws the tray and bowl', () => {
  const { svg } = hook.figure;
  const cookies = horizontalCounts(svg, 'cookie', 200, entry => {
    const body = svg.slice(entry.index + entry[0].length).match(/^<circle\b[^>]*>/)?.[0];
    return Number(attr(body, 'cx'));
  });
  assert.deepEqual(cookies, numerals(hook.scenario.vi));
  assert.deepEqual(numerals(hook.options[hook.answer].text.vi), [cookies[0] + cookies[1]]);

  const eggs = questionsById.get('a-eggs');
  assert.deepEqual(horizontalCounts(eggs.figure.svg, 'egg', 200, ([tag]) => Number(attr(tag, 'cx'))),
    numerals(eggs.prompt.vi));
});

test('place-value pictures show the right number of bundles and loose sticks', () => {
  const [teen] = chains[0];
  const [value, tens, ones] = numerals(teen.text.vi);
  assert.equal(10 * tens + ones, value);
  const countSticks = ({ svg }) => [count(svg, 'ten'), count(svg, 'one')];
  assert.deepEqual(countSticks(teen), [tens, ones]);

  const keyPoint = summary.keyPoints[0];
  const [, fullTen, loose] = numerals(keyPoint.text.vi);
  assert.deepEqual(countSticks(keyPoint), [fullTen / 10, loose]);
  const question = questionsById.get('p-teen');
  assert.deepEqual(countSticks(question.figure), numerals(question.prompt.vi));
});

test('addition pictures keep the red and blue dot counts as blue dots move', () => {
  const [before, move, total] = chains[1];
  const [red, blue] = numerals(before.text.vi);
  const [moved, full] = numerals(move.text.vi);
  const [ten, rest, sum] = numerals(total.text.vi);
  assert.equal(ten + rest, sum);
  const xOf = ([tag]) => Number(attr(tag, 'cx'));
  assert.deepEqual(horizontalCounts(before.svg, 'red', 200, xOf), [red, 0]);
  assert.deepEqual(horizontalCounts(before.svg, 'blue', 200, xOf), [0, blue]);
  for (const figure of [move, total, summary.keyPoints[1]]) {
    assert.deepEqual(horizontalCounts(figure.svg, 'red', 200, xOf), [red, 0]);
    assert.deepEqual(horizontalCounts(figure.svg, 'blue', 200, xOf), [moved, blue - moved]);
    assert.deepEqual(horizontalCounts(figure.svg, 'dot', 200, xOf), [full, rest]);
  }
  for (const questionId of ['w-nine', 'p-split', 'p-nine']) {
    const { figure, prompt } = questionsById.get(questionId);
    const [a, b] = numerals(prompt.vi);
    assert.deepEqual([count(figure.svg, 'red'), count(figure.svg, 'blue')], [a, b], questionId);
  }
});

test('the subtraction pictures show each removal and the dots still left', () => {
  const [start, takeOnes, takeFromTen] = chains[2];
  const [original, removed] = numerals(start.text.vi);
  const [first, afterFirst] = numerals(takeOnes.text.vi);
  const [second, afterSecond] = numerals(takeFromTen.text.vi);
  assert.equal(first + second, removed);
  for (const [figure, gone, left] of [
    [start, 0, original], [takeOnes, first, afterFirst],
    [takeFromTen, removed, afterSecond], [summary.keyPoints[2], removed, afterSecond]
  ]) {
    const dots = withClass(figure.svg, 'obj-dot');
    assert.equal(dots.filter(([tag]) => hasClass(tag, 'obj-gone')).length, gone);
    assert.equal(dots.filter(([tag]) => !hasClass(tag, 'obj-gone')).length, left);
    assert.equal(dots.length, original);
  }
  for (const questionId of ['w-twelve', 'p-sub']) {
    const { figure, prompt } = questionsById.get(questionId);
    const [n] = numerals(prompt.vi);
    assert.equal(count(figure.svg, 'dot'), n, questionId);
    assert.equal(count(figure.svg, 'gone'), 0, questionId);
  }
});

test('the sticker picture shows the starting sheet and loose stickers', () => {
  const { prompt, figure } = questionsById.get('a-stickers');
  const [total] = numerals(prompt.vi);
  const [sheet, loose] = numerals(figure.alt.vi);
  assert.deepEqual(horizontalCounts(figure.svg, 'sticker', 175, ([tag]) =>
    Number(attr(tag, 'points')?.split(',')[0])), [sheet, loose]);
  assert.equal(sheet + loose, total);
});

test('number, dot and number-bond answer pictures agree with their labels', () => {
  for (const question of [hook, ...questions]) {
    for (const option of question.options) {
      const expected = question.id === 'p-split' ? numerals(option.alt.vi) : numerals(option.text.vi);
      assert.deepEqual(labels(option.svg).map(Number), expected, question.id);
      assert.deepEqual(numerals(question.id === 'p-split' ? option.alt.en : option.text.en), expected);
      if (question.id === 'p-nine') assert.equal(count(option.svg, 'dot'), expected[0]);
    }
  }
});

test('the marked numerical answers follow from the prompts', () => {
  const expected = {
    'w-nine': (a, b) => [a + b],
    'w-twelve': (a, b) => [a - b],
    'p-split': (a, b) => [b, 10 - a, a + b - 10],
    'p-nine': a => [10 - a],
    'p-teen': (tens, ones) => [10 * tens + ones],
    'p-sub': (a, b) => [a - b],
    'a-eggs': (a, b) => [a + b],
    'a-stickers': (a, b) => [a - b]
  };
  for (const question of questions) {
    const answer = question.options.find(option => option.correct);
    for (const lang of ['vi', 'en']) {
      const value = expected[question.id](...numerals(question.prompt[lang]));
      assert.deepEqual(numerals(answer.text[lang]), value, question.id + ' ' + lang);
      assert.equal(question.options.filter(option =>
        numerals(option.text[lang]).join(',') === value.join(',')).length, 1, question.id);
    }
  }
});

test('each question has two or three bilingual picture options and one correct answer', () => {
  for (const question of [hook, ...questions]) {
    const label = question.id || 'hook';
    assert.ok(question.options.length >= 2 && question.options.length <= 3, label);
    const correct = question.options.filter(option => option.correct);
    if (question === hook) {
      assert.ok(Number.isInteger(hook.answer) && !!hook.options[hook.answer], label);
      assert.ok(correct.every(option => option === hook.options[hook.answer]), label);
    } else {
      assert.equal(question.type, 'mcq', label);
      assert.equal(correct.length, 1, label);
      assert.equal(correct[0].correct, true, label);
    }
    for (const [i, option] of question.options.entries()) {
      const choice = label + ' option ' + (i + 1);
      assert.match(option.svg, /^<svg\b[\s\S]*<\/svg>$/, choice);
      for (const lang of ['vi', 'en']) {
        assert.ok(option.text?.[lang]?.trim(), choice + ' text.' + lang);
        assert.ok(option.alt?.[lang]?.trim(), choice + ' alt.' + lang);
      }
    }
    if (question === hook) continue;
    const wrong = question.options.filter(option => !option.correct);
    for (const lang of ['vi', 'en']) {
      const feedback = wrong.map(option => option.feedback?.[lang]?.normalize().trim());
      assert.ok(feedback.every(Boolean), label + ' feedback.' + lang);
      assert.equal(new Set(feedback).size, wrong.length, label + ' feedback.' + lang);
    }
  }
});

test('English content has no Vietnamese diacritics and Vietnamese speech reads maths as words', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), vietnamese, path + '.en');
    for (const [, label] of (entry.svg || '').matchAll(/<text\b[^>]*\sclass="en"[^>]*>([^<]*)<\/text>/g)) {
      assert.doesNotMatch(label.normalize(), vietnamese, path + '.svg');
    }
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      const spoken = KL.speak.textFor(entry, 'vi');
      assert.doesNotMatch(spoken, /[+=<>×−]|\bchia\b/i, path + '.vi');
    }
  }
});

test('feedback that checks subtraction labels a true inverse addition', () => {
  const inverse = /^Thử lại:\s*(\d+)\s*\+\s*(\d+)\s*=\s*(\d+)(?!\d)/;
  const required = new Set(['w-twelve','p-sub','a-stickers']);
  for (const { id: questionId, prompt, options } of questions) {
    for (const { correct, feedback } of options) {
      const checks = [...feedback.vi.matchAll(/\bThử lại\b/gi)];
      assert.equal(checks.length, [...feedback.en.matchAll(/\bCheck:/gi)].length, questionId);
      if (correct && required.has(questionId)) assert.equal(checks.length, 1, questionId);
      for (const { index } of checks) {
        const match = inverse.exec(feedback.vi.slice(index));
        assert.ok(match, questionId + ' feedback: ' + feedback.vi);
        const [a, b, total] = match.slice(1).map(Number);
        assert.equal(a + b, total, questionId);
        if (required.has(questionId)) {
          const [start, removed] = numerals(prompt.vi);
          assert.deepEqual([a, b, total], [start - removed, removed, start], questionId);
        }
      }
    }
  }
});

test('the manifest marks the textbook reference pending and explains every prerequisite', () => {
  assert.equal(lesson.version, 2);
  const node = KL.nodes[id];
  assert.equal(node.grade, 2);
  assert.match(node.ref.vi, /chờ đối chiếu SGK/);
  assert.deepEqual([...node.prerequisites], []);
  assert.deepEqual(Array.from(summary.links, link => link.lesson), [...node.prerequisites]);
});

test('ten-frames widget completes all three explore tasks on real clicks', () => {
  function makeEl(tag) {
    return {
      tagName: tag.toUpperCase(), attrs: {}, children: [], listeners: {},
      className: '', hidden: false, disabled: false, innerHTML: '', textContent: '',
      classList: { add() {}, remove() {} },
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k]; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); },
      click() { if (this.disabled) return; (this.listeners.click || []).forEach(fn => fn({ target: this })); }
    };
  }
  function walk(node, out = []) {
    if (!node || typeof node !== 'object') return out;
    out.push(node);
    for (const c of node.children || []) walk(c, out);
    return out;
  }
  const origUi = KL.ui, origSvg = KL.svg, origI18n = KL.i18n;
  KL.ui = {
    h(spec, attrs, children) {
      const parts = spec.split('.');
      const el = makeEl(parts[0] || 'div');
      if (parts.length > 1) el.className = parts.slice(1).join(' ');
      if (attrs) for (const [k, v] of Object.entries(attrs)) {
        if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v != null) el.setAttribute(k, v);
      }
      const list = Array.isArray(children) ? children : children != null ? [children] : [];
      for (const c of list) el.appendChild(typeof c === 'string' ? { textContent: c } : c);
      return el;
    },
    bi(b) { return { textContent: b?.vi || '' }; },
    clear(el) { el.children = []; return el; },
    addStyle() {}
  };
  KL.svg = Object.assign({}, origSvg, { create() { return makeEl('svg'); } });
  KL.i18n = origI18n || { plain: x => x?.vi || '' };
  try {
    const host = makeEl('div'), done = new Set();
    KL.widgets[id + '/ten-frames'](host, { done: taskId => done.add(taskId) });
    const byRole = r => walk(host).find(n => n.attrs && n.attrs['data-role'] === r);
    assert.equal(done.size, 0);
    // Default 7 + 5: move 3 dots -> make-ten
    for (let i = 0; i < 3; i++) byRole('move').click();
    assert.equal(done.has('make-ten'), true);
    assert.equal(done.has('two-sums'), false);
    // Change second number +1 -> 7 + 6: move 3 dots -> two-sums
    byRole('b-plus').click();
    for (let i = 0; i < 3; i++) byRole('move').click();
    assert.equal(done.has('two-sums'), true);
    // Switch to sub (12 - 7): take 7 dots -> sub
    byRole('mode-sub').click();
    for (let i = 0; i < 7; i++) byRole('take').click();
    assert.equal(done.has('sub'), true);
  } finally {
    KL.ui = origUi; KL.svg = origSvg; KL.i18n = origI18n;
  }
});

function checkSvgBounds(svg, label) {
  const vb = svg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
  assert.ok(vb, label + ': viewBox');
  const W = Number(vb[1]), H = Number(vb[2]);
  const decode = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  for (const [, tag, raw] of svg.matchAll(/(<text\b[^>]*>)([^<]*)<\/text>/g)) {
    const txt = decode(raw).trim();
    if (!txt) continue;
    const x = Number(attr(tag, 'x') || 0), y = Number(attr(tag, 'y') || 0);
    const fs = Number(attr(tag, 'font-size') || 16);
    const anchor = attr(tag, 'text-anchor') || 'start';
    const w = txt.length * fs * 0.56;
    const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    const right = anchor === 'middle' ? x + w / 2 : anchor === 'end' ? x : x + w;
    assert.ok(left >= 2, label + ' left overflow: ' + txt);
    assert.ok(right <= W - 2, label + ' right overflow: ' + txt);
    assert.ok(y - fs * 0.85 >= 0, label + ' top overflow: ' + txt);
    assert.ok(y + fs * 0.25 <= H, label + ' bottom overflow: ' + txt);
  }
}

test('all SVG text labels stay inside the 4 edges of their viewBox (Rule 91)', () => {
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.svg === 'string') checkSvgBounds(entry.svg, path);
  }
  assert.throws(() => checkSvgBounds('<svg viewBox="0 0 100 100"><text x="95" y="50" font-size="24">OVERFLOW</text></svg>', 'bad'));
});
