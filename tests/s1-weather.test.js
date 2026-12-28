'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's1-weather';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/watch'].model;
const lesson = KL.lessons[id];
const { hook, explore, why, practice, apply, review } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];
const qById = new Map(questions.map(q => [q.id, q]));
const words = s => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

function* entries(val, trail = 'lesson') {
  if (!val || typeof val !== 'object') return;
  yield [trail, val];
  for (const [k, v] of Object.entries(val)) yield* entries(v, `${trail}.${k}`);
}

/* ---------- pure model tests ---------- */
test('model has at least 2 different days and weather changes within each day', () => {
  assert.ok(model.DAYS.length >= 2);
  for (const d of model.DAYS) {
    const seq = model.PARTS.map(p => model.weatherAt(d, p));
    assert.ok(seq.every(Boolean), `every part of ${d} has weather`);
    assert.ok(new Set(seq).size >= 2, `weather changes within ${d}`);
  }
  const d1 = model.PARTS.map(p => model.weatherAt('day1', p)).join(',');
  const d2 = model.PARTS.map(p => model.weatherAt('day2', p)).join(',');
  assert.notEqual(d1, d2, 'day1 and day2 differ');
});

test('model.match accepts exactly one card per (day, part)', () => {
  for (const d of model.DAYS) {
    for (const p of model.PARTS) {
      const ok = model.CARDS.filter(c => model.match(d, p, c));
      assert.equal(ok.length, 1, `${d}/${p} has one matching card`);
      assert.equal(ok[0], model.weatherAt(d, p));
    }
  }
  assert.equal(model.match('day9', 'morning', 'sunny'), false);
  assert.equal(model.predictOutcome(), 'rainy');
});

/* ---------- lesson structure & grade-1 limits ---------- */
test('every question has 2 picture options and 1 correct answer', () => {
  for (const q of [hook, ...questions]) {
    assert.equal(q.options.length, 2, q.id || 'hook');
    for (const o of q.options) {
      assert.match(o.svg, /^<svg\b[\s\S]*<\/svg>$/);
      assert.match(o.svg, /viewBox="0 0 160 120"/);
      assert.ok(o.alt?.vi && o.alt?.en);
      assert.ok(words(o.text.vi) <= 4, `option <= 4 words: ${o.text.vi}`);
    }
  }
  for (const q of questions) {
    assert.equal(q.type, 'mcq', q.id);
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
  }
});

test('expected answers and balanced option positions & lengths', () => {
  const expected = {
    'w-wind': 'Đang có gió',
    'w-clouds': 'Chưa chắc mưa',
    'p-change': 'Cất quần áo phơi',
    'p-forecast': 'Na chưa đúng',
    'p-cloudy-water': 'Uống nước',
    'p-plan': 'Chiếc áo mưa',
    'a-shade': 'Dưới bóng cây',
    'a-thunder': 'Vào nhà ngay'
  };
  let left = 0, right = 0;
  for (const [qid, ans] of Object.entries(expected)) {
    const q = qById.get(qid);
    const idx = q.options.findIndex(o => o.correct);
    assert.equal(q.options[idx].text.vi, ans, qid);
    if (idx === 0) left++; else right++;
  }
  assert.equal(left, 4, '4 correct on left');
  assert.equal(right, 4, '4 correct on right');

  for (const lang of ['vi', 'en']) {
    let longest = 0, shortest = 0;
    for (const q of questions) {
      const cLen = q.options.find(o => o.correct).text[lang].length;
      const wLen = q.options.find(o => !o.correct).text[lang].length;
      if (cLen > wLen) longest++;
      if (cLen < wLen) shortest++;
    }
    assert.ok(longest <= Math.floor(questions.length / 3), `${lang} longest=${longest}`);
    assert.ok(shortest <= Math.floor(questions.length / 3), `${lang} shortest=${shortest}`);
  }
});

test('grade-1 word limits, myth/warning callouts, connect question and pending textbook tag', () => {
  assert.equal(lesson.version, 1);
  assert.ok(why.blocks.length <= 10);
  assert.ok(why.blocks.some(b => b.type === 'callout' && b.kind === 'myth'));
  assert.ok(why.blocks.some(b => b.type === 'callout' && b.kind === 'warning'));
  assert.equal(practice.questions.length, 4);
  assert.ok(practice.questions.some(q => q.kind === 'find-error'));
  assert.ok(practice.questions.some(q => q.kind === 'what-if'));
  assert.ok(practice.questions.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
  assert.equal(apply.questions.length, 2);
  assert.equal(review.cards.length, 5);
  assert.ok(words(hook.scenario.vi) <= 12);
  assert.ok(words(hook.prompt.vi) <= 12);
  assert.ok(words(hook.reveal.vi) <= 20);
  for (const b of why.blocks) {
    if (b.type === 'chain') b.items.forEach(it => assert.ok(words(it.text.vi) <= 8, it.text.vi));
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 20, b.text.vi);
  }
  for (const q of questions) {
    assert.ok(words(q.prompt.vi) <= 12, q.id);
    assert.ok(words(q.explain.vi) <= 20, q.id);
    q.options.forEach(o => assert.ok(words(o.feedback.vi) <= 20, q.id));
  }
  lesson.steps.summary.keyPoints.forEach(kp => assert.ok(words(kp.text.vi) <= 5, kp.text.vi));
  const src = fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8');
  assert.match(src, /CHỜ ĐỐI CHIẾU SGK/);
});

test('rule 91: SVG text size >= 26 in 400-wide frames and fits within bounds', () => {
  for (const [trail, entry] of entries(lesson)) {
    if (typeof entry.svg !== 'string') continue;
    const vb = entry.svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    if (!vb) continue;
    const W = +vb[1], H = +vb[2];
    for (const m of entry.svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attr = m[1], raw = m[2].replace(/<[^>]+>/g, '').trim();
      if (!raw) continue;
      const isEn = /\sclass="en"/.test(attr);
      const size = +(attr.match(/\sfont-size="([\d.]+)"/) || [])[1];
      const x = +(attr.match(/\sx="(-?[\d.]+)"/) || [])[1];
      const y = +(attr.match(/\sy="(-?[\d.]+)"/) || [])[1];
      const anchor = (attr.match(/\stext-anchor="([^"]+)"/) || [])[1] || 'start';
      if (!isEn && W >= 400) assert.ok(size >= 26, `${trail}: "${raw}" size ${size}`);
      const w = raw.length * 0.55 * size;
      const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      const right = anchor === 'middle' ? x + w / 2 : anchor === 'end' ? x : x + w;
      assert.ok(left >= 2 && right <= W - 2 && y - size * 0.85 >= 2 && y + size * 0.25 <= H - 2,
        `${trail}: "${raw}" out of [${W}x${H}]`);
    }
  }
});

/* ---------- widget DOM interaction test (strict 3-arg h, real KL APIs only) ---------- */
test('widget DOM interaction completes tasks accurately and handles arbitrary clicks', () => {
  function makeEl(tag) {
    return {
      tagName: tag.toUpperCase(), attrs: {}, children: [], listeners: {},
      className: '', hidden: false, disabled: false, innerHTML: '', textContent: '',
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
  const origUi = KL.ui, origSvg = KL.svg, origSpeak = KL.speak;
  const spoken = [];
  KL.ui = {
    h(spec, attrs, children) {
      assert.ok(arguments.length <= 3, 'KL.ui.h takes at most 3 arguments');
      const parts = spec.split('.');
      const el = makeEl(parts[0] || 'div');
      if (parts.length > 1) el.className = parts.slice(1).join(' ');
      if (attrs) {
        assert.ok(!('className' in attrs), 'Use class, not className in KL.ui.h');
        for (const [k, v] of Object.entries(attrs)) {
          if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
          else el.setAttribute(k, v);
        }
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
  KL.speak = Object.assign({}, origSpeak, { say(b) { spoken.push(b); } });
  try {
    const host = makeEl('div'), done = [];
    KL.widgets[id + '/watch'](host, { done: t => done.push(t) });
    const byRole = r => walk(host).find(n => n.attrs && n.attrs['data-role'] === r);

    assert.deepEqual(done, [], 'no task done on initial load');
    assert.equal(spoken.length, 0, 'no speech on initial load');
    assert.ok(byRole('wt-msg').children.length > 0, 'initial guidance shown');

    // Wrong match does not complete task
    byRole('card-rainy').click();
    assert.deepEqual(done, [], 'wrong card does not complete task');
    assert.ok(spoken.length >= 1, 'tap triggers speak.say');

    // Match all 3 parts of Day 1: morning=sunny, noon=windy, afternoon=rainy
    byRole('card-sunny').click();
    byRole('part-noon').click();
    byRole('card-windy').click();
    byRole('part-afternoon').click();
    byRole('card-rainy').click();
    assert.ok(done.includes('match-day1'), 'matching all 3 parts of Day 1 completes match-day1');

    // Switch to Day 2 and match morning=rainy
    byRole('day-day2').click();
    byRole('card-rainy').click();
    assert.ok(done.includes('switch-day'), 'matching Day 2 completes switch-day');

    // Open Predict tab: check disabled before guess; guess -> check -> guess again hides result
    byRole('tab-predict').click();
    assert.equal(byRole('pred-check').disabled, true, 'check disabled before guess');
    byRole('guess-rainy').click();
    assert.equal(byRole('pred-check').disabled, false);
    byRole('pred-check').click();
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '1');
    assert.ok(done.includes('predict'), 'predict completed');
    byRole('guess-sunny').click();
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '0', 're-guessing hides old result');

    // Extra clicks after completion do not throw
    byRole('tab-watch').click();
    byRole('day-day1').click();
    byRole('part-noon').click();
    byRole('card-windy').click();
  } finally {
    KL.ui = origUi;
    KL.svg = origSvg;
    KL.speak = origSpeak;
  }
});
