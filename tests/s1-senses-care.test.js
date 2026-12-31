'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's1-senses-care';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/help'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, review } = lesson.steps;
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
test('model.better validates every scene and choice accurately', () => {
  assert.equal(model.SCENES.length, 4);
  for (const sc of model.SCENES) {
    assert.equal(sc.choices.length, 2, sc.id);
    const goodCount = sc.choices.filter(c => model.better(sc.id, c.id)).length;
    assert.equal(goodCount, 1, `${sc.id} has exactly 1 good choice`);
  }
  assert.equal(model.better('read', 'lamp'), true);
  assert.equal(model.better('read', 'close'), false);
  assert.equal(model.better('sound', 'lower'), true);
  assert.equal(model.better('hot', 'cool'), true);
  assert.equal(model.better('sun', 'hat'), true);
  assert.equal(model.better('unknown', 'lamp'), false);
});

test('model.loudAt decreases strictly as steps away increase', () => {
  let prev = model.loudAt(0);
  for (let step = 1; step <= 5; step++) {
    const cur = model.loudAt(step);
    assert.ok(cur < prev && cur > 0, `loudAt(${step})=${cur} < ${prev}`);
    prev = cur;
  }
});

/* ---------- lesson structure, safety & grade-1 limits ---------- */
test('every question has 2 picture options and balanced answers', () => {
  for (const q of [hook, ...questions]) {
    assert.equal(q.options.length, 2, q.id || 'hook');
    for (const o of q.options) {
      assert.match(o.svg, /^<svg\b[\s\S]*<\/svg>$/);
      assert.match(o.svg, /viewBox="0 0 160 120"/);
      assert.ok(o.alt?.vi && o.alt?.en);
      assert.ok(words(o.text.vi) <= 4, `option <= 4 words: ${o.text.vi}`);
    }
  }
  const expected = {
    'w-tissue': 'Bỏ thùng rác',
    'w-ear-stuck': 'Báo người lớn',
    'p-glasses': 'Sai, giúp nhìn rõ',
    'p-soup-test': 'Thổi rồi nếm ít',
    'p-ear-why': 'Dễ đau tai',
    'p-skin-sun': 'Áo dài tay',
    'a-blurry': 'Nói người lớn',
    'a-eye-rest': 'Nhìn xa, nghỉ mắt'
  };
  let left = 0, right = 0;
  for (const [qid, ans] of Object.entries(expected)) {
    const q = qById.get(qid);
    const idx = q.options.findIndex(o => o.correct);
    assert.equal(q.options[idx].text.vi, ans, qid);
    if (idx === 0) left++; else right++;
  }
  assert.equal(left, 4);
  assert.equal(right, 4);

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

test('grade-1 limits, safety rules (no cm/minutes/scare words) and pending textbook tag', () => {
  assert.equal(lesson.version, 1);
  assert.ok(why.blocks.length <= 10);
  assert.ok(why.blocks.some(b => b.type === 'callout' && b.kind === 'myth'));
  assert.equal(practice.questions.length, 4);
  assert.ok(practice.questions.some(q => q.kind === 'find-error'));
  assert.ok(practice.questions.some(q => q.kind === 'what-if'));
  assert.equal(apply.questions.length, 2);
  assert.equal(review.cards.length, 5);

  const src = fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8');
  assert.match(src, /CHỜ ĐỐI CHIẾU SGK/);
  // No measurements (cm, phút, độ C) or scare words (mù, điếc)
  const textBlob = JSON.stringify(lesson.steps);
  assert.doesNotMatch(textBlob, /\b(cm|xăng-ti-mét|phút|mù|điếc|blind|deaf)\b/i);
});

test('SVG text stays inside bounds with readable grade-1 size', () => {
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
      if (!isEn && W >= 400) assert.ok(size >= 22, `${trail}: "${raw}" size ${size}`);
      const w = raw.length * 0.55 * size;
      const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      const right = anchor === 'middle' ? x + w / 2 : anchor === 'end' ? x : x + w;
      assert.ok(left >= 2 && right <= W - 2 && y - size * 0.85 >= 2 && y + size * 0.25 <= H - 2,
        `${trail}: "${raw}" out of [${W}x${H}]`);
    }
  }
});

/* ---------- widget DOM interaction test (strict 3-arg h, real KL APIs only) ---------- */
test('widget DOM runs all 4 scenes, rejects wrong choices, runs predict and tolerates extra clicks', () => {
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
        assert.ok(!('onClick' in attrs), 'Use lowercase onclick in KL.ui.h');
        for (const [k, v] of Object.entries(attrs)) {
          if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
          else if (v != null) el.setAttribute(k, v);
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
    KL.widgets[id + '/help'](host, { done: t => done.push(t) });
    const byRole = r => walk(host).find(n => n.attrs && n.attrs['data-role'] === r);

    assert.deepEqual(done, [], 'no task done on initial load');
    assert.equal(spoken.length, 0, 'no speech on initial load');
    assert.ok(byRole('sc-msg').children.length > 0, 'initial prompt shown');
    assert.equal(byRole('room-svg').getAttribute('data-fixed'), '0');

    // Wrong choice in scene 1 does not fix scene or complete task
    byRole('choice-close').click();
    assert.equal(byRole('room-svg').getAttribute('data-fixed'), '0');
    assert.deepEqual(done, []);

    // Solve all 4 scenes
    byRole('choice-lamp').click();
    assert.equal(byRole('room-svg').getAttribute('data-fixed'), '1');
    assert.ok(done.includes('help-one'));

    byRole('scene-sound').click();
    byRole('choice-near').click();
    assert.equal(byRole('room-svg').getAttribute('data-fixed'), '0');
    byRole('choice-lower').click();
    assert.equal(byRole('room-svg').getAttribute('data-fixed'), '1');

    byRole('scene-hot').click();
    byRole('choice-cool').click();

    byRole('scene-sun').click();
    byRole('choice-hat').click();
    assert.equal(byRole('room-svg').getAttribute('data-solved'), '4');
    assert.ok(done.includes('help-all'));

    // Predict tab: check disabled before guess; guess -> check -> re-guess hides result
    byRole('tab-predict').click();
    assert.equal(byRole('pred-check').disabled, true);
    byRole('guess-quieter').click();
    assert.equal(byRole('pred-check').disabled, false);
    byRole('pred-check').click();
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '1');
    assert.ok(done.includes('predict'));
    byRole('guess-louder').click();
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '0');

    // Extra clicks after completion never throw
    byRole('pred-check').click();
    byRole('tab-room').click();
    byRole('scene-read').click();
    byRole('choice-lamp').click();
  } finally {
    KL.ui = origUi;
    KL.svg = origSvg;
    KL.speak = origSpeak;
  }
});
