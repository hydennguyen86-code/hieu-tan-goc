'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-kg-litre';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/balance'].model;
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

function weights(svg) {
  return withClass(svg, 'obj-weight').map(([tag]) => Number(attr(tag, 'data-kg')));
}

function firstObjectPart(svg, kind, shape) {
  const [object] = withClass(svg, 'obj-' + kind);
  assert.ok(object, kind);
  const part = svg.slice(object.index + object[0].length).match(/^<[a-z]+\b[^>]*>/)?.[0];
  assert.ok(part?.startsWith('<' + shape + ' '), kind);
  return part;
}

function scaleDirection(svg) {
  const scales = withClass(svg, 'scale');
  const beams = withClass(svg, 'beam');
  assert.equal(scales.length, 1);
  assert.equal(beams.length, 1);
  const angle = Number(attr(scales[0][0], 'data-angle'));
  const beam = beams[0][0];
  const dx = Number(attr(beam, 'x2')) - Number(attr(beam, 'x1'));
  const dy = Number(attr(beam, 'y2')) - Number(attr(beam, 'y1'));
  assert.ok(dx > 0);
  assert.ok(Math.abs(Math.atan2(dy, dx) * 180 / Math.PI - angle) < 0.1, 'drawn beam angle');
  return Math.sign(angle);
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
        if (k === 'class') el.classList.set = new Set(String(v).split(/\s+/).filter(Boolean));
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

test('version is bumped to 2', () => {
  assert.equal(lesson.version, 2);
});

test('tilt is symmetric, level for equal masses and capped for all pairs from 0 to 12 kg', () => {
  assert.ok(model.MAX_DEG > 0 && model.DEG_PER_KG > 0 && 12 * model.DEG_PER_KG > model.MAX_DEG);
  for (let left = 0; left <= 12; left++) {
    for (let right = 0; right <= 12; right++) {
      const dir = Math.sign(right - left);
      const magnitude = Math.abs(right - left) * model.DEG_PER_KG;
      const angle = dir * (magnitude > model.MAX_DEG ? model.MAX_DEG : magnitude);
      const label = left + ' kg left, ' + right + ' kg right';
      const tilt = model.tilt(left, right);
      assert.deepEqual({ ...tilt }, { dir, angle }, label);
      assert.ok(tilt.angle === -model.tilt(right, left).angle, label);
    }
  }
});

test('beam ends rotate about the pivot with fixed arms and lower the heavier side', () => {
  assert.ok(model.ARM > 0);
  for (let left = 0; left <= 12; left++) {
    for (let right = 0; right <= 12; right++) {
      const { angle } = model.tilt(left, right);
      const { left: l, right: r } = model.ends(angle);
      const dx = r.x - l.x;
      const dy = r.y - l.y;
      const label = left + ' kg left, ' + right + ' kg right';
      assert.ok(dx > 0, label);
      assert.equal(Math.sign(dy), Math.sign(right - left), label);
      assert.ok(Math.abs(Math.hypot(dx, dy) - 2 * model.ARM) < 1e-9, label);
      assert.ok(Math.abs((l.x + r.x) / 2 - model.PX) < 1e-9, label);
      assert.ok(Math.abs((l.y + r.y) / 2 - model.PY) < 1e-9, label);
      assert.ok(Math.abs(Math.atan2(dy, dx) * 180 / Math.PI - angle) < 1e-9, label);
    }
  }
});

test('pour conserves the water and level rises by the right fraction until full', () => {
  for (let capacity = 1; capacity <= 12; capacity++) {
    for (let cups = 0; cups <= 13; cups++) {
      const full = cups >= capacity;
      const litres = full ? capacity : cups;
      assert.deepEqual({ ...model.pour(cups, capacity) }, { litres, overflow: cups - litres, full },
        cups + ' jugs into ' + capacity + ' l');
    }
  }

  for (const c of model.CONTAINERS) {
    for (let litres = 0; litres <= c.litres + 1; litres += 0.5) {
      const expected = litres >= c.litres ? c.h : (litres / c.litres) * c.h;
      assert.ok(Math.abs(model.level(c, litres) - expected) < 1e-9, c.id + ' at ' + litres + ' l');
    }
  }
});

test('container areas are proportional to capacity and the taller vessel holds less', () => {
  const { CONTAINERS: containers } = model;
  const tall = containers.find(c => c.id === 'tall');
  const wide = containers.find(c => c.id === 'wide');
  assert.equal(containers.length, 2);
  assert.deepEqual([tall.litres, wide.litres], [3, 5]);
  assert.ok(tall.h > wide.h && tall.w < wide.w);
  assert.ok(tall.litres < wide.litres);
  for (const c of containers) {
    assert.ok(c.w > 0 && c.h > 0);
    assert.equal(c.w * c.h * tall.litres, tall.w * tall.h * c.litres, c.id);
  }
});

test('widget DOM interaction completes tasks only after balancing and filling', () => {
  const dom = makeFakeDom();
  const { KL: kl2, ctx: vmCtx } = load({ lessons: [id] });
  dom.attach(kl2, vmCtx);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/balance'](host, { done: t => { if (!done.includes(t)) done.push(t); } });
  assert.deepEqual(done, [], 'no task done before clicking');

  const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];
  const byAttr = (k, v) => dom.findAll(host, e => e.getAttribute && e.getAttribute(k) === v)[0];

  // Wrong weight (5 kg vs 3 kg melon) does not complete 'balance'
  byRole('add-5').click();
  assert.deepEqual(done, []);
  byRole('clear-weights').click();
  byRole('add-2').click();
  assert.deepEqual(done, []);
  byRole('add-1').click();
  assert.deepEqual(done, ['balance']);

  // Cotton + iron both balanced -> 'cotton-iron'
  byAttr('data-thing', 'cotton').click();
  byRole('add-1').click();
  assert.deepEqual(done, ['balance']);
  byAttr('data-thing', 'iron').click();
  byRole('add-1').click();
  assert.deepEqual(done, ['balance', 'cotton-iron']);

  // Litres: 2 jugs into 3 l tall vase does not finish 'fill'
  byRole('view-litre').click();
  byRole('pour').click();
  byRole('pour').click();
  assert.deepEqual(done, ['balance', 'cotton-iron']);
  byRole('pour').click();
  assert.deepEqual(done, ['balance', 'cotton-iron', 'fill']);

  // Fill wide basin (5 l) -> 'compare'
  byAttr('data-cont', 'wide').click();
  for (let i = 0; i < 4; i++) byRole('pour').click();
  assert.deepEqual(done, ['balance', 'cotton-iron', 'fill']);
  byRole('pour').click();
  assert.deepEqual(done, ['balance', 'cotton-iron', 'fill', 'compare']);
});

test('the hook and the first two balance pictures show the stated objects and directions', () => {
  assert.deepEqual(['ball', 'orange'].map(kind => count(hook.figure.svg, kind)), [1, 1]);
  for (const [i, kind] of ['ball', 'orange'].entries()) assert.equal(count(hook.options[i].svg, kind), 1);
  const [heavy, level] = chains[0];
  assert.deepEqual(['orange', 'ball'].map(kind => count(heavy.svg, kind)), [1, 1]);
  assert.equal(scaleDirection(heavy.svg), -1);
  assert.equal(scaleDirection(level.svg), 0);
  assert.equal(count(level.svg, 'box'), 2);
});

test('weights and the level watermelon match the stated kilograms', () => {
  const [set, melon, total] = chains[1];
  assert.deepEqual(weights(set.svg), numerals(set.text.vi));
  const keyPoint = summary.keyPoints[2];
  assert.deepEqual(weights(keyPoint.svg), numerals(keyPoint.alt.vi));

  const expected = numerals(melon.text.vi);
  const [kg] = numerals(total.text.vi);
  assert.equal(expected[0] + expected[1], kg);
  for (const figure of [melon, summary.keyPoints[1]]) {
    assert.equal(count(figure.svg, 'melon'), 1);
    assert.deepEqual(weights(figure.svg), expected);
    assert.equal(scaleDirection(figure.svg), 0);
  }
});

test('the pumpkin balance tilts down on the rice side and the option pictures show their claims', () => {
  const { figure, options } = questionsById.get('p-pumpkin');
  assert.deepEqual(['pumpkin', 'rice'].map(kind => count(figure.svg, kind)), [1, 1]);
  assert.equal(scaleDirection(figure.svg), 1);
  const pumpkinX = Number(attr(firstObjectPart(figure.svg, 'pumpkin', 'ellipse'), 'cx'));
  const riceX = Number(attr(firstObjectPart(figure.svg, 'rice', 'path'), 'd')?.match(/^M([\d.]+),/)?.[1]);
  const [[beam]] = withClass(figure.svg, 'beam');
  const pivotX = (Number(attr(beam, 'x1')) + Number(attr(beam, 'x2'))) / 2;
  assert.ok(pumpkinX < pivotX && riceX > pivotX);
  for (const [option, kind] of [[options[0], 'rice'], [options[1], 'pumpkin']]) {
    assert.equal(count(option.svg, kind), 1);
  }
  assert.equal(options.find(option => option.correct), options.find(option => count(option.svg, 'rice') === 1));

  for (const [questionId, expectedDirections] of [['w-cotton', [0, 1, -1]], ['p-add-kg', [1, -1, 0]]]) {
    const question = questionsById.get(questionId);
    const [a, b] = numerals(question.prompt.vi);
    const expected = questionId === 'w-cotton' ? Math.sign(b - a) : Math.sign(b - a);
    assert.deepEqual(Array.from(question.options, option => scaleDirection(option.svg)), expectedDirections);
    for (const option of question.options) {
      assert.equal(Boolean(option.correct), scaleDirection(option.svg) === expected, questionId);
    }
  }

  const extraWeight = questionsById.get('p-add-kg');
  const [oldKg, newKg] = numerals(extraWeight.prompt.vi);
  assert.deepEqual(weights(extraWeight.figure.svg), [...numerals(chains[1][1].text.vi), newKg]);
  assert.equal(scaleDirection(extraWeight.figure.svg), 0);
  const replacedWeights = numerals(chains[1][1].text.vi).map(w => (w === oldKg ? newKg : w));
  for (const option of extraWeight.options) assert.deepEqual(weights(option.svg), replacedWeights);
});

test('the one-litre jug, full bucket, tank and poured-out water show the stated jug counts', () => {
  const [jug, bucket] = chains[2];
  const [one] = numerals(jug.text.vi);
  assert.equal(count(jug.svg, 'jug'), one);
  assert.equal(count(summary.keyPoints[3].svg, 'jug'), one);
  const [jugs, capacity] = numerals(bucket.text.vi);
  assert.equal(count(bucket.svg, 'jug'), jugs);
  assert.equal(Number(attr(withClass(bucket.svg, 'vessel')[0]?.[0], 'data-litres')), capacity);
  for (const [questionId, index] of [['w-tank', 0], ['a-water', 1]]) {
    const { figure, prompt } = questionsById.get(questionId);
    assert.equal(count(figure.svg, 'jug'), numerals(prompt.vi)[index], questionId);
  }
  const vase = questionsById.get('p-vase');
  assert.equal(count(vase.figure.svg, 'jug'), 8, 'p-vase draws 3 + 5 jugs for counting');
});

test('the illustrated vessels match their labelled capacities and areas', () => {
  const equal = chains[2][2];
  const [same] = numerals(equal.text.vi);
  const unequal = questionsById.get('p-vase');
  for (const [figure, litres] of [[equal, [same, same]], [unequal.figure, numerals(unequal.figure.alt.vi)]]) {
    const vessels = withClass(figure.svg, 'vessel');
    assert.deepEqual(vessels.map(([tag]) => Number(attr(tag, 'data-litres'))), litres);
    const [tall, wide] = vessels.map(([tag], i) => {
      const outline = /^M([\d.]+),([\d.]+) V([\d.]+) H([\d.]+) V[\d.]+$/.exec(attr(tag, 'd'));
      assert.ok(outline);
      const [, x, y, bottom, right] = outline.map(Number);
      const width = right - x;
      const height = bottom - y;
      return { height, width, areaPerLitre: width * height / litres[i] };
    });
    assert.ok(tall.height > wide.height && tall.width < wide.width);
    assert.ok(Math.abs(tall.areaPerLitre - wide.areaPerLitre) < 2, 'areas agree to SVG rounding');
  }
  const litres = numerals(unequal.figure.alt.vi);
  const correct = unequal.options.find(option => option.correct);
  assert.equal(Number(attr(withClass(correct.svg, 'vessel')[0]?.[0], 'data-litres')), Math.max(...litres));
});

test('the bag figures show the stated kg values and all numeric choices show their units', () => {
  for (const [questionId, kinds] of [['p-bags', ['rice', 'sugar']], ['a-shopping', ['oranges', 'rice']]]) {
    const { figure, prompt } = questionsById.get(questionId);
    assert.deepEqual(kinds.map(kind => count(figure.svg, kind)), [1, 1], questionId);
    const printedKg = labels(figure.svg).filter(label => /^\d+ kg$/.test(label)).map(label => numerals(label)[0]);
    assert.deepEqual(printedKg, numerals(prompt.vi), questionId);
  }
  for (const { id: questionId, options } of questions) {
    for (const option of options) {
      if (!/^\d+ (?:kg|l)$/.test(option.text.vi)) continue;
      assert.deepEqual(labels(option.svg), [option.text.vi], questionId);
      assert.equal(option.text.en, option.text.vi, questionId);
    }
  }
});

test('the marked numerical answers use the amounts and units in the prompts', () => {
  const expected = {
    'w-tank': (a, b) => a * b + ' l',
    'p-bags': (a, b) => a + b + ' kg',
    'a-shopping': (a, b) => a + b + ' kg',
    'a-water': (a, b) => a - b + ' l'
  };
  for (const [questionId, solve] of Object.entries(expected)) {
    const { prompt, options } = questionsById.get(questionId);
    for (const lang of ['vi', 'en']) {
      const answer = solve(...numerals(prompt[lang].replace(/\bone-litre\b/, '1-litre')));
      const matches = options.filter(option => option.text[lang] === answer);
      assert.equal(matches.length, 1, questionId + ' ' + lang);
      assert.equal(matches[0].correct, true, questionId + ' ' + lang);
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
  const required = new Set(['a-water']);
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
    assert.match(note.vi, /Cộng, trừ số ki-lô-gam, số lít/);
    assert.match(note.en, /Adding and subtracting kilograms or litres/);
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
