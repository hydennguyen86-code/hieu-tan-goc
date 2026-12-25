'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-add-sub-100';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/blocks'].model;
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

function placeValue(n) {
  const digits = String(n);
  return [Number(digits.slice(0, -1)), Number(digits.slice(-1))];
}

// blocks on the mat; cubes already swapped for a rod are drawn faded with "obj-moved" and are not counted
function blockCounts(svg) {
  return ['rod', 'cube'].map(kind => withClass(svg, 'obj-' + kind).filter(([tag]) => !(attr(tag, 'class') || '').split(/\s+/).includes('obj-moved')).length);
}

function groupsBySide(svg, kind, xOf) {
  const xs = withClass(svg, 'obj-' + kind).map(xOf);
  assert.ok(xs.every(x => Number.isFinite(x) && x !== 200), kind);
  return [xs.filter(x => x < 200).length, xs.filter(x => x > 200).length];
}

function xOf([tag]) {
  return Number(attr(tag, 'x'));
}

function firstRectX(svg, match) {
  const rect = svg.slice(match.index + match[0].length).match(/^<rect\b[^>]*>/)?.[0];
  return Number(attr(rect, 'x'));
}

test('toBlocks decomposes every number from 0 to 99', () => {
  for (let n = 0; n < 100; n++) {
    const [tens, ones] = placeValue(n);
    assert.deepEqual({ ...model.toBlocks(n) }, { tens, ones }, String(n));
  }
});

test('column addition works for every two-digit pair with a sum at most 100', () => {
  for (let a = 10; a <= 99; a++) {
    for (let b = 10; b <= 99 && a + b <= 100; b++) {
      const sum = a + b;
      const [tens, ones] = placeValue(sum);
      const carry = tens - placeValue(a)[0] - placeValue(b)[0];
      assert.deepEqual({ ...model.addColumns(a, b) }, { tens, ones, carry, sum }, a + ' + ' + b);
    }
  }
});

test('column subtraction works for every pair of two-digit numbers with a nonnegative difference', () => {
  for (let a = 10; a <= 99; a++) {
    for (let b = 10; b <= a; b++) {
      const diff = a - b;
      const [tens, ones] = placeValue(diff);
      const borrow = placeValue(a)[0] - placeValue(b)[0] - tens;
      assert.deepEqual({ ...model.subColumns(a, b) }, { tens, ones, borrow, diff }, a + ' − ' + b);
    }
  }
});

test('every widget example requires regrouping in the operation it teaches', () => {
  assert.ok(model.ADD.length > 0 && model.SUB.length > 0);
  for (const [a, b] of model.ADD) {
    assert.ok(Number.isInteger(a) && Number.isInteger(b) && a >= 10 && b >= 10 && a + b <= 100);
    assert.ok(placeValue(a)[1] + placeValue(b)[1] >= 10, a + ' + ' + b);
    assert.equal(model.addColumns(a, b).carry, 1);
  }
  for (const [a, b] of model.SUB) {
    assert.ok(Number.isInteger(a) && Number.isInteger(b) && b >= 10 && a <= 99 && a >= b);
    assert.ok(placeValue(a)[1] < placeValue(b)[1], a + ' − ' + b);
    assert.equal(model.subColumns(a, b).borrow, 1);
  }
});

test('the hook shows each addend as bundles and loose sticks', () => {
  const { svg } = hook.figure;
  const [a, b] = numerals(hook.scenario.vi);
  const [aTens, aOnes] = placeValue(a);
  const [bTens, bOnes] = placeValue(b);
  assert.deepEqual(groupsBySide(svg, 'bundle', bundle => firstRectX(svg, bundle)), [aTens, bTens]);
  assert.deepEqual(groupsBySide(svg, 'stick', xOf), [aOnes, bOnes]);
  assert.deepEqual(numerals(hook.options[hook.answer].text.vi), [a + b]);
});

test('the place-value cards show tens rods and ones cubes and the addition chain regroups cubes', () => {
  const [value, tens, ones] = numerals(chains[0][0].text.vi);
  assert.deepEqual([tens, ones], placeValue(value));
  assert.deepEqual(blockCounts(chains[0][0].svg), [tens, ones]);
  assert.deepEqual(blockCounts(summary.keyPoints[0].svg), [tens, ones]);

  const [before, exchanged] = chains[1];
  const [a, b, aOnes, bOnes, combined] = numerals(before.text.vi);
  assert.deepEqual([aOnes, bOnes], [placeValue(a)[1], placeValue(b)[1]]);
  assert.equal(combined, aOnes + bOnes);
  assert.deepEqual(blockCounts(before.svg), [placeValue(a)[0] + placeValue(b)[0], combined]);
  assert.deepEqual(blockCounts(exchanged.svg), placeValue(a + b));
});

// Was a LESSON BUG found by this test (empty outline); fixed by drawing the 10 swapped cubes faded inside it.
test('the swap picture draws the ten cubes that its alt text says are circled', () => {
  const { svg, alt } = chains[1][1];
  const outline = [...svg.matchAll(/<rect\b[^>]*>/g)].find(([tag]) => attr(tag, 'stroke-dasharray'));
  assert.ok(outline, 'the dashed outline around the cubes to exchange');
  const [x, y, w, h] = ['x', 'y', 'width', 'height'].map(name => Number(attr(outline[0], name)));
  const inside = withClass(svg, 'obj-cube').filter(([tag]) => {
    const cx = Number(attr(tag, 'x')) + Number(attr(tag, 'width')) / 2;
    const cy = Number(attr(tag, 'y')) + Number(attr(tag, 'height')) / 2;
    return x < cx && cx < x + w && y < cy && cy < y + h;
  });
  assert.equal(inside.length, numerals(alt.vi)[0]);
});

test('the subtraction chain shows the shortage, the borrowed ten, and exactly the pieces crossed out', () => {
  const [start, exchanged, removed] = chains[2];
  const [a, b] = numerals(start.text.vi);
  const [tens, ones] = placeValue(a);
  const [takeTens, takeOnes] = placeValue(b);
  const [removedCubes, removedRods, left] = numerals(removed.text.vi);
  assert.deepEqual(blockCounts(start.svg), [tens, ones]);
  assert.equal(withClass(start.svg, 'missing').length, takeOnes - ones);
  assert.deepEqual(blockCounts(exchanged.svg), [tens - 1, ones + 10]);
  assert.deepEqual(blockCounts(summary.keyPoints[3].svg), [tens - 1, ones + 10]);
  assert.deepEqual([removedRods, removedCubes, left], [takeTens, takeOnes, a - b]);
  const crossed = ['rod', 'cube'].map(kind => withClass(removed.svg, 'obj-' + kind)
    .filter(([tag]) => hasClass(tag, 'obj-gone')).length);
  assert.deepEqual(crossed, [removedRods, removedCubes]);
  assert.deepEqual(blockCounts(removed.svg).map((total, i) => total - crossed[i]), placeValue(left));
});

test('the check and practice figures show the starting blocks for their operations', () => {
  for (const questionId of ['w-carry', 'w-borrow', 'p-no-carry', 'p-sub']) {
    const { prompt, figure } = questionsById.get(questionId);
    const [a, b] = numerals(prompt.vi);
    const blocks = placeValue(a);
    const other = prompt.vi.includes('+') ? placeValue(b) : [0, 0];
    assert.deepEqual(blockCounts(figure.svg), blocks.map((count, i) => count + other[i]), questionId);
  }
});

test('the application figures show the pages and each class’s contribution', () => {
  const pages = questionsById.get('a-pages');
  const printedPages = labels(pages.figure.svg).filter(label => /^\d+$/.test(label)).map(Number);
  assert.deepEqual(printedPages, numerals(pages.prompt.vi));
  const notebooks = questionsById.get('a-notebooks');
  const [a, b] = numerals(notebooks.prompt.vi.replace(/2[AB]/g, ''));
  const { svg } = notebooks.figure;
  const [aTens, aOnes] = placeValue(a);
  const [bTens, bOnes] = placeValue(b);
  assert.deepEqual(groupsBySide(svg, 'rod', rod => firstRectX(svg, rod)), [aTens, bTens]);
  assert.deepEqual(groupsBySide(svg, 'cube', xOf), [aOnes, bOnes]);
});

test('number options draw their values and the alignment options put the digit in the stated column', () => {
  for (const question of [hook, ...questions]) {
    for (const option of question.options) {
      if (!/^\d+(?: \p{L}+)?$/u.test(option.text.vi)) continue;
      const shown = labels(option.svg).map(Number);
      assert.deepEqual(shown, numerals(option.text.vi), question.id);
      assert.deepEqual(shown, numerals(option.text.en), question.id);
    }
  }
  const { prompt, options } = questionsById.get('p-align');
  const [a, digit] = numerals(prompt.vi);
  const [tens, ones] = placeValue(a);
  for (const option of options) {
    const positions = new Map([...option.svg.matchAll(/(<text\b[^>]*>)([^<]*)<\/text>/g)]
      .map(([, tag, text]) => [text, Number(attr(tag, 'x'))]));
    const [under] = numerals(option.text.vi);
    if (under === undefined) {
      assert.ok(positions.has('?'));
      assert.ok(!positions.has(String(digit)));
    } else {
      assert.equal(positions.get(String(digit)), positions.get(String(under)));
    }
    assert.ok(positions.get(String(tens)) < positions.get(String(ones)));
    assert.equal(Boolean(option.correct), under === ones);
  }
});

test('the marked numerical answers and carry decisions follow from the prompts', () => {
  for (const questionId of ['w-carry', 'w-borrow', 'p-sub', 'a-pages', 'a-notebooks']) {
    const { prompt, options } = questionsById.get(questionId);
    for (const lang of ['vi', 'en']) {
      const [a, b] = numerals(prompt[lang].replace(/2[AB]/g, ''));
      const adds = questionId === 'w-carry' || questionId === 'a-notebooks';
      const expected = [adds ? a + b : a - b];
      const matches = options.filter(option => numerals(option.text[lang]).join(',') === expected.join(','));
      assert.equal(matches.length, 1, questionId);
      assert.equal(matches[0].correct, true, questionId);
    }
  }

  const forgotten = questionsById.get('p-forget');
  const [a, b, claimed] = numerals(forgotten.prompt.vi);
  const missingCarry = (a + b - claimed) / 10;
  assert.equal(missingCarry, 1);
  const corrected = forgotten.options.find(option => option.correct);
  assert.deepEqual(numerals(corrected.text.vi), [missingCarry]);
  assert.deepEqual(numerals(corrected.text.en), [missingCarry]);
  assert.equal(labels(corrected.svg)[0], String(missingCarry));
  assert.notEqual(labels(corrected.svg).slice(-2).join(''), String(a + b));

  const noCarry = questionsById.get('p-no-carry');
  const [left, right] = numerals(noCarry.prompt.vi);
  assert.ok(placeValue(left)[1] + placeValue(right)[1] < 10);
  const answer = noCarry.options.find(option => option.correct);
  assert.match(answer.text.vi, /^Không phải nhớ$/);
  assert.match(answer.text.en, /^No carry$/);
  assert.deepEqual(labels(answer.svg).map(Number), [left + right]);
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
  const required = new Set(['a-pages']);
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
  assert.equal(lesson.version, 4);
  const node = KL.nodes[id];
  assert.equal(node.grade, 2);
  assert.match(node.ref.vi, /chờ đối chiếu SGK/);
  assert.deepEqual([...node.prerequisites], ['m2-add-sub-20']);
  assert.deepEqual(Array.from(summary.links, link => link.lesson), [...node.prerequisites]);
  for (const { note } of summary.links) {
    assert.match(note.vi, /hàng đơn vị.*cộng, trừ qua 10/);
    assert.match(note.en, /ones column.*adding and subtracting across 10/);
    assert.ok(questions.some(question => question.kind === 'connect'));
  }
});

test('blocks widget completes all three explore tasks on real clicks', () => {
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
  const origUi = KL.ui, origSvg = KL.svg;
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
  try {
    const host = makeEl('div'), done = new Set();
    KL.widgets[id + '/blocks'](host, { done: taskId => done.add(taskId) });
    const byRole = r => walk(host).find(n => n.attrs && n.attrs['data-role'] === r);
    assert.equal(done.size, 0);
    // 38 + 24 -> swap -> carry
    byRole('swap').click();
    assert.equal(done.has('carry'), true);
    // Next sum (48 + 26) -> swap
    byRole('next-sum').click();
    byRole('swap').click();
    // Switch to sub (61 - 23) -> break -> take -> borrow & three
    byRole('mode-sub').click();
    byRole('break').click();
    byRole('take').click();
    assert.equal(done.has('borrow'), true);
    assert.equal(done.has('three'), true);
  } finally {
    KL.ui = origUi; KL.svg = origSvg;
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
