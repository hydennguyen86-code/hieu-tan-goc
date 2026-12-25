'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT, isPhoto } = require('./helpers');

const id = 's2-habitats';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/sort'];
const model = widget.model;
const lesson = KL.lessons[id];
const { hook, explore, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const byId = new Map(questions.map(question => [question.id, question]));

const EXPECTED = {
  fish: 'water', shrimp: 'water', crab: 'water', lotus: 'water', hyacinth: 'water',
  hen: 'land', cat: 'land', tree: 'land',
  frog: 'both', duck: 'both'
};

function* entries(value, trail = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [trail, value];
  for (const [key, child] of Object.entries(value)) yield* entries(child, `${trail}.${key}`);
}

test('the widget sorts all ten animals and plants', () => {
  assert.deepEqual(Array.from(model.ITEMS, it => it.id).sort(), Object.keys(EXPECTED).sort());
});

for (const [item, zone] of Object.entries(EXPECTED)) {
  test(`${item} lives ${zone}`, () => {
    assert.equal(model.habitatOf(item), zone);
    assert.equal(model.check(item, zone), true);
    for (const other of model.ZONES.filter(z => z !== zone)) {
      assert.equal(model.check(item, other), false, `${item} must not fit ${other}`);
      const hint = model.hintOf(item, other);
      assert.ok(hint && hint.vi.trim() && hint.en.trim(), `${item} hint for ${other}`);
    }
    const reason = model.reasonOf(item);
    assert.ok(reason && reason.vi.trim() && reason.en.trim(), `${item} reason`);
  });
}

test('unknown items and zones are rejected', () => {
  assert.equal(model.habitatOf('whale'), null);
  assert.equal(model.check('whale', 'water'), false);
  assert.equal(model.check('fish', 'sky'), false);
});

test('shrimp and crab hints say they are not fish', () => {
  for (const item of ['shrimp', 'crab']) assert.match(model.hintOf(item, 'land').vi, /không phải cá/);
});

test('the wrong-home hints for the duck name the other place', () => {
  assert.match(model.hintOf('duck', 'land').vi, /bơi/);
  assert.match(model.hintOf('duck', 'water').vi, /bờ/);
});

test('each zoomed picture exists and has labels', () => {
  for (const item of Object.keys(EXPECTED)) {
    const svg = widget.draw.zoom[item]();
    assert.match(svg, /<text\b/, item);
  }
});

test('the hook says a shrimp is not a fish, with two picture options', () => {
  assert.equal(hook.options.length, 2);
  assert.equal(hook.options[hook.answer].text.vi, 'Không phải cá');
  for (const option of hook.options) {
    assert.match(option.svg, /^<svg\b[\s\S]*<\/svg>$/);
    assert.ok(option.alt.vi.trim() && option.alt.en.trim());
  }
});

test('every question has 2–3 picture options with alt text and one right answer', () => {
  for (const question of questions) {
    assert.equal(question.type, 'mcq', question.id);
    assert.ok(question.options.length >= 2 && question.options.length <= 3, question.id);
    for (const option of question.options) {
      if (!isPhoto(option.svg)) assert.match(option.svg, /^<svg\b[^>]*viewBox="0 0 160 120"[\s\S]*<\/svg>$/, question.id);
      assert.ok(option.alt?.vi?.trim() && option.alt?.en?.trim(), `${question.id} alt`);
    }
    assert.equal(question.options.filter(option => option.correct).length, 1, question.id);
  }
});

for (const [questionId, answer] of [
  ['w-duck-feet', 'Chân có màng'],
  ['p-water-plant', 'Cây sen'],
  ['p-crab', 'Nam nói sai'],
  ['p-fish-grass', 'Cá không sống được'],
  ['p-both', 'Con ếch'],
  ['a-trash', 'Nhờ người lớn vớt rác'],
  ['a-nest', 'Đứng xa nhìn nhẹ nhàng']
]) {
  test(`${questionId}: the right answer is "${answer}"`, () => {
    assert.deepEqual(Array.from(byId.get(questionId).options.filter(o => o.correct), o => o.text.vi), [answer]);
  });
}

test('practice has a find-error and a what-if question, and four questions', () => {
  assert.equal(practice.questions.length, 4);
  assert.ok(practice.questions.some(q => q.kind === 'find-error'));
  assert.ok(practice.questions.some(q => q.kind === 'what-if'));
});

test('answer pictures use no red or green marks for right/wrong (find-error uses grey)', () => {
  for (const option of byId.get('p-crab').options) assert.doesNotMatch(option.svg, /#dc2626|#15803d|#16a34a|#22c55e/);
});

test('the why step has a myth callout about water plants', () => {
  const myths = why.blocks.filter(b => b.type === 'callout' && b.kind === 'myth');
  assert.ok(myths.some(b => /bèo tây/.test(b.text.vi) && /dưới nước/.test(b.text.vi)));
  assert.ok(why.blocks.length >= 3 && why.blocks.length <= 12);
});

test('lesson version is 3 and tired fish uses curved closed eye without X', () => {
  assert.equal(lesson.version, 3);
  const tiredFish = widget.draw.fish('#fb923c', '#9a3412', 'tired');
  assert.doesNotMatch(tiredFish, /M-38,-9 L-30,-1/);
});

test('English text has no Vietnamese diacritics', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [trail, entry] of entries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), vietnamese, `${trail}.en`);
    for (const [, label] of (entry.svg || '').matchAll(/<text\b[^>]*\sclass="en"[^>]*>([^<]*)<\/text>/g)) {
      assert.doesNotMatch(label.normalize(), vietnamese, `${trail}.svg`);
    }
  }
  for (const item of model.ITEMS) for (const b of [item.label, item.reason, item.hint]) assert.doesNotMatch(b.en, vietnamese, item.id);
});

test('no text in the lesson pictures is smaller than 26 in a 400-wide frame', () => {
  for (const [trail, entry] of entries(lesson)) {
    if (typeof entry.svg !== 'string' || !/viewBox="0 0 400 /.test(entry.svg)) continue;
    for (const [, size] of entry.svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)) assert.ok(+size >= 26, `${trail}: size ${size}`);
  }
});

test('rule 91: all SVG text fits within 4 edges and font size >= 18', () => {
  function checkSvg(svg, label) {
    const vb = svg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
    if (!vb) return [];
    const W = +vb[1], H = +vb[2];
    const errs = [];
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attrs = m[1], inner = m[2].replace(/<[^>]+>/g, '');
      const x = +(attrs.match(/\sx="(-?[\d.]+)"/) || [0, 0])[1];
      const y = +(attrs.match(/\sy="(-?[\d.]+)"/) || [0, 0])[1];
      const sz = +(attrs.match(/\sfont-size="([\d.]+)"/) || [0, 0])[1];
      const anc = (attrs.match(/\stext-anchor="([^"]+)"/) || [0, 'start'])[1];
      if (sz < 18) errs.push(`${label}: font-size ${sz} < 18 ("${inner}")`);
      const estW = inner.length * 0.55 * sz;
      const left = anc === 'middle' ? x - estW / 2 : anc === 'end' ? x - estW : x;
      const right = anc === 'middle' ? x + estW / 2 : anc === 'end' ? x : x + estW;
      const top = y - sz * 0.85, bottom = y + sz * 0.25;
      if (left < 2) errs.push(`${label}: left ${left.toFixed(1)} < 2 ("${inner}")`);
      if (right > W - 2) errs.push(`${label}: right ${right.toFixed(1)} > ${W - 2} ("${inner}")`);
      if (top < 2) errs.push(`${label}: top ${top.toFixed(1)} < 2 ("${inner}")`);
      if (bottom > H - 2) errs.push(`${label}: bottom ${bottom.toFixed(1)} > ${H - 2} ("${inner}")`);
    }
    return errs;
  }
  for (const [trail, entry] of entries(lesson)) {
    if (typeof entry.svg === 'string' && !isPhoto(entry.svg)) {
      assert.deepEqual(checkSvg(entry.svg, trail), []);
    }
  }
  for (const [name, fn] of Object.entries(widget.draw.zoom)) {
    const svg = `<svg viewBox="0 0 400 220">${fn()}</svg>`;
    assert.deepEqual(checkSvg(svg, `zoom.${name}`), []);
  }
  const bad = '<svg viewBox="0 0 400 220"><text x="390" y="40" font-size="26" text-anchor="middle">Chữ quá dài bị tràn mép phải</text></svg>';
  assert.ok(checkSvg(bad, 'self-test').length > 0);
});

test('the textbook reference is marked pending', () => {
  assert.match(KL.nodes[id].ref.vi, /chờ đối chiếu SGK/);
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8');
  assert.match(source, /CHỜ ĐỐI CHIẾU SGK/);
  assert.match(source, /\bCK-12\b/);
});

test('the widget ticks every explore task (fish, lotus, frog)', () => {
  assert.deepEqual(Array.from(explore.tasks, t => t.id), ['fish', 'lotus', 'frog']);
  assert.ok(explore.tasks.every(t => t.auto));
  assert.deepEqual(Array.from(model.TASKS), ['fish', 'lotus', 'frog']);
  assert.equal(model.habitatOf('fish'), 'water');
  assert.equal(model.habitatOf('lotus'), 'water');
  assert.equal(model.habitatOf('frog'), 'both');
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'widgets.js'), 'utf8');
  assert.match(source, /ctx\.done\(id\)/);
});

test('fake DOM widget interaction: wrong drops never tick done; exact drops tick all 3 tasks', () => {
  function makeEl(tag) {
    return {
      tagName: tag.toUpperCase(), attrs: {}, children: [], listeners: {},
      classList: { _s: new Set(), add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); }, toggle(c, v) { if (v) this._s.add(c); else this._s.delete(c); } },
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k] ?? null; },
      removeAttribute(k) { delete this.attrs[k]; },
      appendChild(c) { this.children.push(c); return c; },
      addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); },
      click() { for (const fn of this.listeners.click || []) fn({}); }
    };
  }
  function findRole(el, role) {
    if (el.attrs && el.attrs['data-role'] === role) return el;
    for (const c of el.children || []) { const f = findRole(c, role); if (f) return f; }
    return null;
  }
  const { KL: kl } = load({ lessons: [id] });
  kl.ui = {
    addStyle() {},
    clear(el) { el.children = []; return el; },
    bi(b) { return { text: b }; },
    h(spec, attrs, children) {
      const el = makeEl(spec.split('.')[0]);
      if (attrs && typeof attrs === 'object' && !Array.isArray(attrs)) {
        for (const [k, v] of Object.entries(attrs)) {
          if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
          else el.setAttribute(k, v);
        }
      }
      const list = Array.isArray(children) ? children : children ? [children] : [];
      for (const c of list) if (c) el.appendChild(c);
      return el;
    }
  };
  const host = makeEl('div');
  const done = [];
  kl.widgets[id + '/sort'](host, { done: t => done.push(t) });
  assert.deepEqual(done, []);

  // Wrong drop: fish -> land must not tick done
  findRole(host, 'item-fish').click();
  findRole(host, 'zone-land').click();
  assert.deepEqual(done, []);
  assert.equal(findRole(host, 'hb-board').getAttribute('data-last'), 'wrong');

  // Right drops: fish -> water, lotus -> water, frog -> both
  findRole(host, 'item-fish').click();
  findRole(host, 'zone-water').click();
  findRole(host, 'item-lotus').click();
  findRole(host, 'zone-water').click();
  findRole(host, 'item-frog').click();
  findRole(host, 'zone-both').click();
  assert.deepEqual(done, ['fish', 'lotus', 'frog']);
});
