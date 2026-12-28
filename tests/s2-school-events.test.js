/* [Gemini] Tests for s2-school-events (pure model, countable SVGs, widget DOM & tasks). */
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const loadLesson = (id) => {
  const env = load({ lessons: [id] });
  return { ...env, lesson: env.KL.lessons[id] };
};

function makeFakeDom(KL) {
  function El(tag, attrs, kids) {
    this.tagName = tag.toUpperCase();
    this.attrs = {};
    this.children = [];
    this.hidden = false;
    this.innerHTML = '';
    this.textContent = '';
    this._listeners = {};
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        if (k === 'className') throw new Error('Do not use className; use "class"');
        if (k === 'onClick') throw new Error('Do not use onClick; use lowercase "onclick"');
        if (k.startsWith('on') && typeof attrs[k] === 'function') this._listeners[k.slice(2)] = attrs[k];
        else this.attrs[k] = String(attrs[k]);
      }
    }
    if (Array.isArray(kids)) {
      for (const c of kids) this.appendChild(c);
    } else if (kids !== undefined && kids !== null) {
      throw new Error('KL.ui.h children must be passed as an array');
    }
  }
  El.prototype.appendChild = function (c) {
    if (typeof c === 'string') { this.textContent += c; return c; }
    if (c) this.children.push(c);
    return c;
  };
  El.prototype.setAttribute = function (k, v) { this.attrs[k] = String(v); };
  El.prototype.getAttribute = function (k) { return this.attrs[k] === undefined ? null : this.attrs[k]; };
  El.prototype.click = function () { if (this._listeners.click) this._listeners.click(); };
  El.prototype.find = function (role) {
    if (this.attrs['data-role'] === role) return this;
    for (const c of this.children) {
      if (c && typeof c.find === 'function') {
        const hit = c.find(role);
        if (hit) return hit;
      }
    }
    return null;
  };
  El.prototype.allText = function () {
    let t = this.textContent || '';
    for (const c of this.children) if (c && typeof c.allText === 'function') t += ' ' + c.allText();
    return t.trim();
  };

  KL.ui = {
    h: function (tag, attrs, kids) {
      if (arguments.length > 3) throw new Error('KL.ui.h takes at most 3 arguments (tag, attrs, [children])');
      return new El(tag, attrs, kids);
    },
    bi: function (x) {
      const s = new El('span', {}, []);
      s.textContent = (x && x.vi ? x.vi : '') + ' | ' + (x && x.en ? x.en : '');
      return s;
    },
    clear: function (el) { el.children = []; el.textContent = ''; return el; },
    addStyle: function () {}
  };
  KL.svg.create = function (w, h, opts) {
    const e = new El('svg', { viewBox: '0 0 ' + w + ' ' + h }, []);
    if (opts && opts.alt) e.attrs['aria-label'] = opts.alt.vi;
    return e;
  };
  return El;
}

test('s2-school-events pure model: every task belongs to exactly one phase, isPlan and pairs(n)', () => {
  const { KL } = loadLesson('s2-school-events');
  const { TASKS, phase, isPlan, pairs } = KL.widgets['s2-school-events/plan'].model;

  assert.equal(TASKS.length, 6);
  const counts = { before: 0, during: 0, after: 0 };
  const validPlan = {};
  for (const t of TASKS) {
    const p = phase(t.id);
    assert.ok(['before', 'during', 'after'].includes(p));
    assert.equal(phase(t), p);
    counts[p]++;
    validPlan[t.id] = p;
  }
  assert.deepEqual(counts, { before: 2, during: 2, after: 2 });
  assert.equal(phase('unknown-task'), null);
  assert.equal(isPlan(validPlan), true);
  assert.equal(isPlan({ ...validPlan, tables: 'after' }), false);
  assert.equal(isPlan({ tables: 'before' }), false);
  assert.equal(pairs(20), 10);
  assert.equal(pairs(0), 0);
  assert.equal(pairs(7), 4);
  assert.throws(() => pairs(-2), { name: 'RangeError' });
  assert.throws(() => pairs(2.5), { name: 'RangeError' });
});

test('s2-school-events countable SVGs, inclusivity & 3/3/3 answer balance', () => {
  const { lesson } = loadLesson('s2-school-events');
  const countCls = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;

  assert.equal(countCls(lesson.steps.hook.figure.svg, 'obj-pupil'), 2);
  assert.equal(countCls(lesson.steps.why.blocks[3].items[0].svg, 'obj-pupil'), 4);
  assert.equal(countCls(lesson.steps.apply.questions[0].figure.svg, 'obj-pupil'), 3);

  const qs = [
    { answer: lesson.steps.hook.answer, options: lesson.steps.hook.options },
    ...lesson.steps.why.blocks.filter(b => b.type === 'check').map(b => b.question),
    ...lesson.steps.practice.questions,
    ...lesson.steps.apply.questions
  ];
  assert.equal(qs.length, 9);
  const pos = [0, 0, 0];
  qs.forEach(q => {
    assert.equal(q.options.length, 3);
    q.options.forEach(o => assert.ok(o.text && o.svg && o.alt));
    const idx = q.answer !== undefined ? q.answer : q.options.findIndex(o => o.correct);
    pos[idx]++;
  });
  assert.deepEqual(pos, [3, 3, 3]);

  // Never say "trường nào cũng có"
  assert.equal(/trường nào cũng có/i.test(JSON.stringify(lesson)), false);
});

test('s2-school-events/plan widget DOM: wrong-column guard, predict doorway, re-guess & post-completion', () => {
  const { KL } = loadLesson('s2-school-events');
  const El = makeFakeDom(KL);
  const spoken = [];
  KL.speak = { say: (x) => spoken.push(x) };

  const done = [];
  const host = new El('div', {}, []);
  KL.widgets['s2-school-events/plan'](host, { done: (id) => done.push(id) });

  const board = host.find('se-board');
  const msg = host.find('se-msg');
  assert.ok(msg.allText().length > 0);
  assert.equal(spoken.length, 0, 'opening guidance not spoken automatically');

  // Task 1 ('read') belongs in 'during' -> clicking 'after' must be rejected
  host.find('col-after').click();
  assert.equal(board.getAttribute('data-placed'), '0');
  assert.equal(done.length, 0);
  assert.ok(msg.allText().includes('đang mở hay đã tan'));

  // Place all 6 tasks in their exact phase
  const tasks = KL.widgets['s2-school-events/plan'].model.TASKS;
  for (const t of tasks) {
    host.find('col-' + t.phase).click();
  }
  assert.equal(board.getAttribute('data-placed'), '6');
  assert.ok(done.includes('plan-fair'));

  // Clicking after completion and reset must not throw
  host.find('col-before').click();
  host.find('reset-sort').click();
  assert.equal(board.getAttribute('data-placed'), '0');

  // Switch to Predict tab
  host.find('tab-predict').click();
  host.find('reveal-door').click();
  assert.equal(board.getAttribute('data-revealed'), '0');
  assert.equal(done.includes('predict-door'), false);

  // Pick guess, reveal, then change guess -> reveal hides, re-reveal
  host.find('guess-crowd').click();
  host.find('reveal-door').click();
  assert.equal(board.getAttribute('data-revealed'), '1');
  assert.ok(done.includes('predict-door'));

  host.find('guess-lines').click();
  assert.equal(board.getAttribute('data-revealed'), '0', 're-guessing hides previous reveal');
  host.find('reveal-door').click();
  assert.equal(board.getAttribute('data-revealed'), '1');
});
