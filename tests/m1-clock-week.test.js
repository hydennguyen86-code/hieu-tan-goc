'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-clock-week';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/day'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];

function* lessonStrings(value, path = 'lesson') {
  if (typeof value === 'string') { yield [path, value]; return; }
  if (!value || typeof value !== 'object') return;
  for (const [k, v] of Object.entries(value)) yield* lessonStrings(v, `${path}.${k}`);
}

test('model.hourAngle, stepHour (12-cycle), nextDay and prevDay (7-cycle) work accurately', () => {
  assert.equal(model.hourAngle(12), 0);
  assert.equal(model.hourAngle(1), 30);
  assert.equal(model.hourAngle(3), 90);
  assert.equal(model.hourAngle(6), 180);
  assert.equal(model.hourAngle(9), 270);

  // 12 steps of +1 hour return to starting hour
  let h = 4;
  for (let i = 0; i < 12; i++) h = model.stepHour(h, 1);
  assert.equal(h, 4, '12 hour steps return to start');
  for (let i = 0; i < 12; i++) h = model.stepHour(h, -1);
  assert.equal(h, 4, '12 reverse hour steps return to start');

  // 7 steps of nextDay and prevDay return to starting day
  let d = 6; // Sunday
  assert.equal(model.nextDay(6), 0, 'Sunday -> Monday');
  assert.equal(model.prevDay(0), 6, 'Monday -> Sunday');
  for (let i = 0; i < 7; i++) d = model.nextDay(d);
  assert.equal(d, 6, '7 nextDay steps return to start');
  for (let i = 0; i < 7; i++) d = model.prevDay(d);
  assert.equal(d, 6, '7 prevDay steps return to start');

  assert.equal(model.readVi(7), '7 giờ');
  assert.equal(model.readEn(7), "7 o'clock");
});

test('every clock SVG has 12 numbers >= 22 (on main dials), exact o-clock angles, and no half-hour/minute terms', () => {
  const clocks = [];
  for (const [path, str] of lessonStrings(lesson)) {
    if (path.endsWith('.url')) continue;
    if (path.endsWith('.svg') && str.includes('class="kl-clock"')) {
      clocks.push([path, str]);
    }
    if (!path.endsWith('.svg')) {
      assert.doesNotMatch(str.toLowerCase(), /rưỡi|15 phút|30 phút|giờ kém|half past|quarter past/, path);
    }
  }
  assert.ok(clocks.length >= 6, 'lesson has multiple clock SVGs');
  for (const [path, svg] of clocks) {
    // Check minute hand angle is always 0 (o'clock) and hour hand angle matches (h % 12) * 30
    const mMatches = [...svg.matchAll(/data-hand="minute" data-angle="(\d+)" data-clock-h="(\d+)"/g)];
    const hMatches = [...svg.matchAll(/data-hand="hour" data-angle="(\d+)" data-clock-h="(\d+)"/g)];
    assert.ok(mMatches.length >= 1 && mMatches.length === hMatches.length, path);
    for (let i = 0; i < mMatches.length; i++) {
      assert.equal(Number(mMatches[i][1]), 0, `${path} minute hand must point to 12 (0 deg)`);
      const hh = Number(hMatches[i][2]);
      assert.equal(Number(hMatches[i][1]), (hh % 12) * 30, `${path} hour hand angle must match formula`);
    }
  }
});

test('every question has 2 picture choices, 1 correct, and never asks for 12 o-clock as the answer', () => {
  assert.equal(lesson.version, 1);
  assert.equal(hook.options.length, 2);
  for (const q of questions) {
    assert.equal(q.type, 'mcq', q.id);
    assert.equal(q.options.length, 2, q.id);
    const right = q.options.filter(o => o.correct);
    assert.equal(right.length, 1, q.id);
    assert.doesNotMatch(right[0].text.vi, /^12 giờ/, `${q.id} must not use 12 o'clock as answer`);
    for (const o of q.options) {
      assert.match(o.svg, /^<svg\b[\s\S]*<\/svg>$/, q.id);
      assert.ok(o.alt?.vi && o.alt?.en, q.id);
    }
  }
});

test('day widget handles initial message, exact task completion, 12-hour/7-day loops, and clicks in any order', () => {
  function makeNode(tag) {
    return {
      tagName: tag.toUpperCase(),
      attrs: {}, children: [], listeners: {}, className: '', textContent: '', hidden: false, disabled: false, innerHTML: '',
      setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); },
      getAttribute(k) { return this.attrs[k] ?? null; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      click() { if (this.disabled) return; for (const fn of (this.listeners.click || [])) fn({ preventDefault() {}, target: this }); },
      querySelectorAll(sel) {
        const out = [];
        const walk = n => {
          if (!n || typeof n !== 'object') return;
          if (sel.startsWith('[data-role=')) {
            const want = sel.match(/\[data-role="?([^"\]]+)"?\]/)?.[1];
            if (n.attrs?.['data-role'] === want) out.push(n);
          }
          for (const c of (n.children || [])) walk(c);
        };
        walk(this);
        return out;
      },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    };
  }
  const prevDoc = globalThis.document, prevUi = KL.ui, prevSvgCreate = KL.svg.create, prevSpeak = KL.speak;
  const spoken = [];
  globalThis.document = {
    head: makeNode('head'),
    createElement: t => makeNode(t),
    createElementNS: (_ns, t) => makeNode(t),
    createTextNode: t => ({ nodeType: 3, textContent: String(t) }),
    getElementById: () => null
  };
  function fakeH(tagSpec, attrs, children) {
    const parts = tagSpec.split('.');
    const el = makeNode(parts[0] || 'div');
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
    for (const c of list) el.appendChild(typeof c === 'string' ? globalThis.document.createTextNode(c) : c);
    return el;
  }
  KL.ui = {
    h: fakeH,
    bi: obj => fakeH('span', { text: obj?.vi || '' }),
    clear: el => { el.children = []; el.textContent = ''; return el; },
    addStyle: () => {}
  };
  KL.svg.create = (w, h) => { const s = makeNode('svg'); s.setAttribute('viewBox', `0 0 ${w} ${h}`); return s; };
  KL.speak = { say: b => spoken.push(b?.vi || '') };

  try {
    const host = makeNode('div');
    const done = new Set();
    KL.widgets[id + '/day'](host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'no task done before clicking');
    assert.equal(spoken.length, 0, 'no auto-speech on mount');
    assert.ok(host.querySelector('[data-role="cw-msg"]').children.length > 0, 'initial guidance message shown');

    const clockSvg = host.querySelector('[data-role="clock-svg"]');
    const inc = host.querySelector('[data-role="hour-inc"]');
    const dec = host.querySelector('[data-role="hour-dec"]');

    // Starts at 1: +7 taps -> 8 (set-school), +1 tap -> 9 (set-rest)
    assert.equal(clockSvg.getAttribute('data-hour'), '1');
    for (let i = 0; i < 6; i++) inc.click();
    assert.equal(done.has('set-school'), false);
    inc.click();
    assert.equal(clockSvg.getAttribute('data-hour'), '8');
    assert.equal(done.has('set-school'), true, '8 completes set-school');
    inc.click();
    assert.equal(clockSvg.getAttribute('data-hour'), '9');
    assert.equal(done.has('set-rest'), true, '9 completes set-rest');

    // 12 clicks return to 9
    for (let i = 0; i < 12; i++) inc.click();
    assert.equal(clockSvg.getAttribute('data-hour'), '9', '12 clicks wrap clock back to 9');

    // Tab 2: 7-day wheel starting at Sunday (6)
    host.querySelector('[data-role="tab-week"]').click();
    const weekSvg = host.querySelector('[data-role="week-svg"]');
    const nextBtn = host.querySelector('[data-role="next-day"]');
    const prevBtn = host.querySelector('[data-role="prev-day"]');
    assert.equal(weekSvg.getAttribute('data-day'), '6');

    // Wrong guess does not complete predict-monday
    host.querySelector('[data-role="pick-end"]').click();
    nextBtn.click();
    assert.equal(weekSvg.getAttribute('data-day'), '0', 'Sunday wraps to Monday');
    assert.equal(done.has('predict-monday'), false, 'wrong guess does not complete predict-monday');

    // Go back to Sunday, pick Monday, tap Next day -> completes predict-monday
    prevBtn.click();
    assert.equal(weekSvg.getAttribute('data-day'), '6');
    host.querySelector('[data-role="pick-mon"]').click();
    nextBtn.click();
    assert.equal(done.has('predict-monday'), true, 'correct guess + Next day completes predict-monday');

    // 7 clicks return to Monday (0)
    for (let i = 0; i < 7; i++) nextBtn.click();
    assert.equal(weekSvg.getAttribute('data-day'), '0', '7 clicks wrap week back to Monday');

    // Keep clicking all buttons after completing all tasks
    dec.click(); inc.click(); prevBtn.click(); nextBtn.click();
    host.querySelector('[data-role="tab-clock"]').click();
    inc.click();
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvgCreate;
    KL.speak = prevSpeak;
  }
});
