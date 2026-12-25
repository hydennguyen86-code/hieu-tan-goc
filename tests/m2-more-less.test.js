'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-more-less';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/bars'].model;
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

function rows(svg, kind) {
  const objects = withClass(svg, 'obj-' + kind);
  const counts = ['obj-top', 'obj-bottom'].map(side => objects.filter(([tag]) => hasClass(tag, side)).length);
  assert.equal(counts[0] + counts[1], objects.length, kind);
  assert.ok(objects.every(([tag]) => !(hasClass(tag, 'obj-top') && hasClass(tag, 'obj-bottom'))), kind);
  return counts;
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
      classList: {
        set: new Set(),
        add(c) { this.set.add(c); el.attrs.class = [...this.set].join(' '); },
        remove(c) { this.set.delete(c); el.attrs.class = [...this.set].join(' '); },
        toggle(c, f) { const on = f === undefined ? !this.set.has(c) : !!f; on ? this.add(c) : this.remove(c); return on; },
        contains(c) { return this.set.has(c); }
      },
      setAttribute(k, v) {
        el.attrs[k] = String(v);
        if (k === 'class') { el.classList.set = new Set(String(v).split(/\s+/).filter(Boolean)); }
      },
      getAttribute(k) { return k in el.attrs ? el.attrs[k] : null; },
      removeAttribute(k) { delete el.attrs[k]; },
      appendChild(child) { if (child) el.children.push(child); return child; },
      removeChild(child) { const i = el.children.indexOf(child); if (i >= 0) el.children.splice(i, 1); return child; },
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
  const origDoc = globalThis.document;
  const fakeDoc = {
    createElement(tag) { return makeEl(tag); },
    createElementNS(ns, tag) { return makeEl(tag); },
    createTextNode(t) { return { nodeType: 3, textContent: String(t), children: [] }; },
    head: makeEl('head'),
    getElementById() { return null; }
  };
  return { makeEl, findAll, fakeDoc, restore() { globalThis.document = origDoc; } };
}

function checkTextBounds(svg, label) {
  const vb = svg.match(/viewBox="([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)"/);
  assert.ok(vb, label + ' missing viewBox');
  const [, vx, vy, vw, vh] = vb.map(Number);
  const errors = [];
  const stack = [{ dx: 0, dy: 0 }];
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
    const selfClose = attrs.trim().endsWith('/');
    if (tag === 'g') {
      if (closing) { if (stack.length > 1) stack.pop(); }
      else if (!selfClose) {
        const prev = stack[stack.length - 1];
        const tr = attrs.match(/\btransform="translate\(([\d.-]+)[,\s]+([\d.-]+)\)"/);
        stack.push({ dx: prev.dx + (tr ? Number(tr[1]) : 0), dy: prev.dy + (tr ? Number(tr[2]) : 0) });
      }
    } else if (tag === 'text') {
      if (!closing) {
        const cur = stack[stack.length - 1];
        const x = Number(attr(' ' + attrs, 'x') || 0) + cur.dx;
        const y = Number(attr(' ' + attrs, 'y') || 0) + cur.dy;
        const size = Number(attr(' ' + attrs, 'font-size') || 16);
        const anchor = attr(' ' + attrs, 'text-anchor') || 'start';
        const cls = attr(' ' + attrs, 'class') || '';
        inText = { x, y, size, anchor, cls, text: '' };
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

test('version is bumped to 2', () => {
  assert.equal(lesson.version, 2);
});

test('diff and bracket describe both bars for every pair from 0 to 20', () => {
  for (let a = 0; a <= 20; a++) {
    for (let b = 0; b <= 20; b++) {
      const [from, to] = [a, b].sort((x, y) => x - y);
      const side = from === to ? null : to === a ? 'a' : 'b';
      const label = a + ' and ' + b;
      assert.equal(model.diff(a, b), to - from, label);
      assert.deepEqual({ ...model.bracket(a, b) }, { side, from, to, n: to - from }, label);
    }
  }
});

test('every widget problem has the operation, equation and starting bars implied by its wording', () => {
  const stories = {
    more: { wording: /Bin nhiều hơn An/, op: '+' },
    trap: { wording: /An nhiều hơn Bin/, op: '−' },
    less: { wording: /Bin ít hơn An/, op: '−' },
    compare: { wording: /An nhiều hơn Bin mấy/, op: '−' }
  };
  assert.deepEqual(Array.from(model.PROBLEMS, p => p.id).sort(), Object.keys(stories).sort());
  for (const problem of model.PROBLEMS) {
    const { id: key, text } = problem;
    const { wording, op } = stories[key];
    assert.match(text.vi, wording, key);
    const [a, b] = numerals(text.vi);
    assert.deepEqual(numerals(text.en), [a, b], key);
    const comparing = key === 'compare';
    const start = comparing ? [a, b] : [a, a];
    const left = comparing ? Math.max(a, b) : a;
    const right = comparing ? Math.min(a, b) : b;
    const answer = op === '+' ? left + right : left - right;
    assert.equal(model.diff(a, comparing ? b : answer), comparing ? answer : b, key);
    assert.equal(model.solve(problem), answer, key);
    assert.equal(model.opFor(problem), op, key);
    assert.equal(model.sumFor(problem), left + ' ' + op + ' ' + right + ' = ' + answer, key);
    assert.deepEqual([...model.start(problem)], start, key);
  }
});

test('widget DOM interaction completes tasks only after building the bar and picking the right op', () => {
  const dom = makeFakeDom();
  const prevDoc = globalThis.document;
  globalThis.document = dom.fakeDoc;
  try {
    const { KL: kl2, ctx: vmCtx } = load({ lessons: [id] });
    vmCtx.document = dom.fakeDoc;
    kl2.ui = {
      h(sel, attrs, children) {
        const parts = String(sel).split('.');
        const el = dom.makeEl(parts[0] || 'div');
        if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
        if (attrs && typeof attrs === 'object') {
          for (const [k, v] of Object.entries(attrs)) {
            if (k === 'text') el.textContent = String(v);
            else if (v !== undefined && v !== null) el.setAttribute(k, v);
          }
        }
        const list = Array.isArray(children) ? children : (children ? [children] : []);
        for (const ch of list) if (ch) el.appendChild(typeof ch === 'string' ? dom.fakeDoc.createTextNode(ch) : ch);
        return el;
      },
      bi(x) {
        const sp = dom.makeEl('span');
        sp.textContent = typeof x === 'string' ? x : (x && (x.vi || x.en) || '');
        return sp;
      },
      clear(el) { el.children = []; el.textContent = ''; return el; },
      addStyle() {}
    };
    kl2.svg.create = function (w, h) {
      const s = dom.makeEl('svg');
      s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      return s;
    };
    const host = dom.makeEl('div');
    const done = [];
    kl2.widgets[id + '/bars'](host, { done: task => done.push(task) });
    assert.deepEqual(done, [], 'no task done before clicking');

    const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];
    const bPlus = byRole('b-plus'), bMinus = byRole('b-minus');
    const opAdd = byRole('op-add'), opSub = byRole('op-sub'), nextP = byRole('next-problem');

    // Task 1: more (9 + 3 = 12). Clicking + before building bar does not complete
    opAdd.click();
    assert.deepEqual(done, []);
    bPlus.click(); bPlus.click(); bPlus.click();
    // Picking wrong op (−) does not complete
    opSub.click();
    assert.deepEqual(done, []);
    opAdd.click();
    assert.deepEqual(done, ['more']);

    // Task 2: trap (10 − 3 = 7)
    nextP.click();
    bMinus.click(); bMinus.click(); bMinus.click();
    opAdd.click();
    assert.deepEqual(done, ['more']);
    opSub.click();
    assert.deepEqual(done, ['more', 'trap']);

    // Task 3: less (9 − 2 = 7)
    nextP.click();
    bMinus.click(); bMinus.click();
    opSub.click();
    assert.deepEqual(done, ['more', 'trap', 'less']);

    // Task 4: compare (11 − 7 = 4)
    nextP.click();
    opAdd.click();
    assert.deepEqual(done, ['more', 'trap', 'less']);
    opSub.click();
    assert.deepEqual(done, ['more', 'trap', 'less', 'compare']);
  } finally {
    globalThis.document = prevDoc;
  }
});

test('the hook and trap check show the known marbles and ask for the shorter bar', () => {
  const trap = questionsById.get('w-trap');
  for (const [figure, story] of [[hook.figure, hook.scenario], [trap.figure, trap.prompt]]) {
    const [known, gap] = numerals(story.vi);
    assert.equal(count(figure.svg, 'marble'), known);
    assert.equal(count(figure.svg, 'block'), 0);
    assert.deepEqual(numerals(figure.alt.vi), [known, gap]);
  }
  const [known, gap] = numerals(hook.scenario.vi);
  assert.deepEqual(numerals(hook.options[hook.answer].text.vi), [known - gap]);
});

test('the worked bars draw matching blocks for more, fewer and compare chains', () => {
  const [more, less, compare] = chains;
  const [sweets] = numerals(more[0].text.vi);
  assert.equal(count(more[0].svg, 'candy'), sweets);
  assert.deepEqual(rows(more[0].svg, 'block'), [sweets, 0]);
  const [extra] = numerals(more[1].text.vi);
  for (const figure of [more[1], more[2], summary.keyPoints[1]]) {
    assert.deepEqual(rows(figure.svg, 'block'), [sweets, sweets + extra]);
  }
  const [known, fewer] = numerals(less[0].text.vi);
  for (const figure of [...less, summary.keyPoints[2]]) {
    assert.deepEqual(rows(figure.svg, 'block'), [known, known - fewer]);
  }
  const both = numerals(compare[0].text.vi);
  assert.deepEqual(rows(compare[0].svg, 'marble'), both);
  for (const figure of [compare[1], summary.keyPoints[3]]) {
    assert.deepEqual(rows(figure.svg, 'block'), both);
  }
  const keyPoint = summary.keyPoints[0];
  assert.deepEqual(rows(keyPoint.svg, 'block'), numerals(keyPoint.alt.vi));
});

test('the flower and team figures show both given groups', () => {
  const { figure, prompt } = questionsById.get('w-diff');
  const byRow = new Map();
  for (const flower of withClass(figure.svg, 'obj-flower')) {
    const petal = figure.svg.slice(flower.index + flower[0].length).match(/^<circle\b[^>]*>/)?.[0];
    const y = Number(attr(petal, 'cy'));
    assert.ok(Number.isFinite(y));
    byRow.set(y, (byRow.get(y) || 0) + 1);
  }
  const flowerCounts = [...byRow.keys()].sort((a, b) => a - b).map(y => byRow.get(y));
  assert.deepEqual(flowerCounts, numerals(prompt.vi));

  const teams = questionsById.get('p-teams');
  assert.deepEqual(rows(teams.figure.svg, 'kid'), numerals(teams.prompt.vi));
});

test('the pictured oranges, books and hens match the known quantities in the prompts', () => {
  for (const [questionId, kind] of [
    ['p-oranges', 'orange'], ['p-pomelo', 'orange'], ['a-books', 'book'], ['a-ducks', 'hen']
  ]) {
    const { figure, prompt } = questionsById.get(questionId);
    const [known] = numerals(prompt.vi);
    assert.equal(count(figure.svg, kind), known, questionId);
  }
});

test('the shorter-bar options draw the stated relationship and the number options draw their values', () => {
  const { figure, prompt, options } = questionsById.get('p-shorter');
  const [known] = numerals(figure.alt.vi);
  const [fewer] = numerals(prompt.vi);
  assert.deepEqual(rows(figure.svg, 'block'), [known, 0]);
  for (const option of options) {
    const pictured = rows(option.svg, 'block');
    assert.deepEqual(pictured, numerals(option.alt.vi));
    const [, other] = pictured;
    const gap = known - other;
    if (gap === 0) assert.match(option.text.vi, /Dài bằng/);
    else assert.match(option.text.vi, gap > 0 ? /^Ngắn hơn/ : /^Dài hơn/);
    assert.deepEqual(numerals(option.text.vi), gap === 0 ? [] : [Math.abs(gap)]);
    assert.equal(Boolean(option.correct), gap === fewer);
  }
  for (const question of [hook, ...questions]) {
    if (question.id === 'p-shorter') continue;
    for (const option of question.options) {
      const shown = labels(option.svg).map(Number);
      assert.deepEqual(shown, numerals(option.text.vi), question.id);
      assert.deepEqual(shown, numerals(option.text.en), question.id);
    }
  }
});

test('the marked numerical answers use the direction of comparison in the prompts', () => {
  const adding = new Set(['p-pomelo', 'a-ducks']);
  for (const question of questions) {
    if (question.id === 'p-shorter') continue;
    for (const lang of ['vi', 'en']) {
      const [a, b] = numerals(question.prompt[lang]);
      const answer = adding.has(question.id) ? a + b : a - b;
      const matching = question.options.filter(option => numerals(option.text[lang]).join(',') === String(answer));
      assert.equal(matching.length, 1, question.id);
      assert.equal(matching[0].correct, true, question.id);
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
  const required = new Set([]);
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
  const node = KL.nodes[id];
  assert.equal(node.grade, 2);
  assert.match(node.ref.vi, /chờ đối chiếu SGK/);
  assert.deepEqual([...node.prerequisites], ['m2-add-sub-20']);
  assert.deepEqual(Array.from(summary.links, link => link.lesson), [...node.prerequisites]);
  for (const { note } of summary.links) {
    assert.match(note.vi, /cộng, trừ qua 10/);
    assert.match(note.en, /adding or subtracting across 10/);
    assert.ok(questions.some(question => question.kind === 'connect'));
  }
});

test('rule 91: all SVG labels stay inside all 4 edges and font size >= 18 (self-test catches overflow)', () => {
  const bad = '<svg viewBox="0 0 400 200"><text x="390" y="100" text-anchor="middle" font-size="26">Chữ tràn mép phải</text></svg>';
  assert.ok(checkTextBounds(bad, 'self-test').length > 0, 'overflow self-test must fail');

  const allErrors = [];
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.svg === 'string' && entry.svg.includes('<svg')) {
      allErrors.push(...checkTextBounds(entry.svg, trail));
    }
  }
  assert.deepEqual(allErrors, []);
});
