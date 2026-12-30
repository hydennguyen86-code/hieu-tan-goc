'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 'm1-make-shapes';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/puzzle'].model;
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

/* ---------- pure geometry model tests ---------- */
test('model.area and model.overlaps verify every puzzle board exactly', () => {
  assert.ok(model.BOARDS.length >= 3);
  for (const b of model.BOARDS) {
    assert.ok(b.slots.length >= 2 && b.slots.length <= 4, b.id);
    const frameArea = model.area(b.frame);
    const sumArea = b.slots.reduce((s, sl) => s + model.area(sl.pts), 0);
    assert.ok(Math.abs(frameArea - sumArea) < 1e-6, `${b.id}: sum ${sumArea} === frame ${frameArea}`);
    for (let i = 0; i < b.slots.length; i++) {
      for (let j = i + 1; j < b.slots.length; j++) {
        assert.equal(model.overlaps(b.slots[i].pts, b.slots[j].pts), false, `${b.id}: slots ${i},${j} do not overlap`);
      }
    }
  }
  // Predict big triangle equals sum of the two square halves and does not overlap
  const P = model.PREDICT;
  const sqArea = model.area(P.squareA) + model.area(P.squareB);
  const bigArea = model.area(P.bigOutline);
  assert.ok(Math.abs(sqArea - bigArea) < 1e-6, 'predict big triangle area matches square');
  assert.equal(model.overlaps(P.bigTriA, P.bigTriB), false);
});

test('model.fits checks every piece, every turn (0..3) and every slot', () => {
  for (const b of model.BOARDS) {
    for (const piece of b.pieces) {
      for (const slot of b.slots) {
        let fitTurns = 0;
        for (let turn = 0; turn < 4; turn++) {
          const ok = model.fits(piece, turn, slot);
          if (piece.kind !== slot.kind) {
            assert.equal(ok, false, `${b.id} ${piece.id} t=${turn} should not fit ${slot.id}`);
          } else if (ok) {
            fitTurns++;
          }
        }
        if (piece.kind === slot.kind) {
          assert.ok(fitTurns >= 1, `${b.id} ${piece.id} fits ${slot.id} at least once`);
        }
      }
    }
  }
  assert.equal(model.fits(null, 0, model.BOARDS[0].slots[0]), false);
});

test('lesson composite figures have exact non-overlapping geometry and countable pieces', () => {
  const G = lesson._geom;
  // cMissFrame = cMissSq + cMissTriPlaced + cMissHole
  assert.equal(
    model.area(G.cMissSq) + model.area(G.cMissTriPlaced) + model.area(G.cMissHole),
    model.area(G.cMissFrame)
  );
  assert.equal(model.overlaps(G.cMissSq, G.cMissTriPlaced), false);
  // cutSq = cutTri1 + cutTri2
  assert.equal(model.area(G.cutTri1) + model.area(G.cutTri2), model.area(G.cutSq));
  assert.equal(model.overlaps(G.cutTri1, G.cutTri2), false);
  // napSq = napHalf1 + napHalf2
  assert.equal(model.area(G.napHalf1) + model.area(G.napHalf2), model.area(G.napSq));
  assert.equal(model.overlaps(G.napHalf1, G.napHalf2), false);
  // p-count fish has 4 non-overlapping pieces and 4 obj-piece elements
  const fishPieces = [G.fishBody, G.fishFinTop, G.fishFinBot, G.fishTail];
  for (let i = 0; i < fishPieces.length; i++) {
    for (let j = i + 1; j < fishPieces.length; j++) {
      assert.equal(model.overlaps(fishPieces[i], fishPieces[j]), false, `fish pieces ${i},${j}`);
    }
  }
  const fishCount = (qById.get('p-count').figure.svg.match(/class="obj-piece"/g) || []).length;
  assert.equal(fishCount, 4);
  // p-error pieces genuinely overlap
  assert.equal(model.overlaps(G.errSq, G.errTri), true);
});

/* ---------- lesson structure & grade-1 limits ---------- */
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
    'w-fit-gap': 'Chưa, còn hở',
    'w-missing': 'Hình tam giác',
    'p-count': '4 miếng',
    'p-error': 'Bị đè nhau',
    'p-rearrange': 'Chữ L',
    'p-cut': 'Hai hình tam giác',
    'a-tile': '3 viên',
    'a-napkin': 'Hình chữ nhật'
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

test('grade-1 limits, structure and pending textbook header', () => {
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
test('widget DOM interaction fits pieces, rotates, predicts and handles extra clicks', () => {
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
    KL.widgets[id + '/puzzle'](host, { done: t => done.push(t) });
    const byRole = r => walk(host).find(n => n.attrs && n.attrs['data-role'] === r);

    assert.deepEqual(done, [], 'no task done on load');
    assert.equal(spoken.length, 0, 'no speech on load');
    assert.ok(byRole('ms-msg').children.length > 0, 'initial guidance shown');
    assert.equal(byRole('puzzle-svg').getAttribute('data-placed'), '0');

    // Place piece 1 in wrong slot s2 (turn 0 does not match s2 turn 2)
    byRole('slot-s2').click();
    assert.equal(byRole('puzzle-svg').getAttribute('data-placed'), '0');
    assert.deepEqual(done, []);

    // Place piece 1 in slot s1
    byRole('slot-s1').click();
    assert.equal(byRole('puzzle-svg').getAttribute('data-placed'), '1');

    // Piece 2 starts at turn 1; rotate once to turn 2 and place in s2
    byRole('btn-rotate').click();
    byRole('slot-s2').click();
    assert.equal(byRole('puzzle-svg').getAttribute('data-placed'), '2');
    assert.ok(done.includes('rotate-fit'));
    assert.ok(done.includes('fit-one'));

    // Switch boards and reset without error
    byRole('board-roof').click();
    byRole('board-boat').click();
    byRole('btn-reset').click();

    // Predict tab: check disabled before guess; guess -> check -> re-guess hides result
    byRole('tab-predict').click();
    assert.equal(byRole('pred-check').disabled, true);
    byRole('guess-yes').click();
    assert.equal(byRole('pred-check').disabled, false);
    byRole('pred-check').click();
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '1');
    assert.ok(done.includes('predict'));
    byRole('guess-no').click();
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '0');
    byRole('pred-check').click();
    byRole('tab-build').click();
  } finally {
    KL.ui = origUi;
    KL.svg = origSvg;
    KL.speak = origSpeak;
  }
});
