/* [Gemini] Tests for s2-home-safety (model, countable SVGs, widget DOM & tasks). */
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

test('s2-home-safety pure model: place(item) and safeShelf(list) rejects any toxic item at any index', () => {
  const { KL } = loadLesson('s2-home-safety');
  const m = KL.widgets['s2-home-safety/sort'].model;

  const toxic = ['medicine', 'cleaner', 'spray'];
  const food = ['rice', 'apple', 'milk'];

  for (const t of toxic) assert.equal(m.place(t), 'locked');
  for (const f of food) assert.equal(m.place(f), 'food');
  assert.equal(m.place('unknown-item'), null);

  assert.equal(m.safeShelf([]), true);
  assert.equal(m.safeShelf(food), true);
  assert.equal(m.safeShelf(['rice', 'milk']), true);

  // Any toxic item at any position in a food shelf must be rejected
  for (const t of toxic) {
    for (let pos = 0; pos <= food.length; pos++) {
      const shelf = food.slice(0, pos).concat([t], food.slice(pos));
      assert.equal(m.safeShelf(shelf), false, 'shelf with ' + t + ' at ' + pos + ' must be unsafe');
    }
    assert.equal(m.safeShelf([t]), false);
  }
  assert.equal(m.safeShelf(['rice', 'unknown']), false);
  assert.equal(m.safeShelf('rice'), false);
});

test('s2-home-safety countable SVGs, safety rules and 3/3/3 answer balance', () => {
  const { lesson } = loadLesson('s2-home-safety');
  const countCls = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;

  assert.equal(countCls(lesson.steps.hook.figure.svg, 'obj-pill'), 3);
  assert.equal(countCls(lesson.steps.why.blocks[0].items[0].svg, 'obj-item'), 4);
  assert.equal(countCls(lesson.steps.why.blocks[3].items[1].svg, 'obj-person'), 3);
  assert.equal(countCls(lesson.steps.practice.questions[1].figure.svg, 'obj-mushroom'), 3);
  assert.equal(countCls(lesson.steps.apply.questions[1].figure.svg, 'obj-person'), 2);

  // Answer positions 3/3/3
  const qs = [
    { answer: lesson.steps.hook.answer },
    ...lesson.steps.why.blocks.filter(b => b.type === 'check').map(b => b.question),
    ...lesson.steps.practice.questions,
    ...lesson.steps.apply.questions
  ];
  assert.equal(qs.length, 9);
  const pos = [0, 0, 0];
  qs.forEach(q => {
    const idx = q.answer !== undefined ? q.answer : q.options.findIndex(o => o.correct);
    pos[idx]++;
  });
  assert.deepEqual(pos, [3, 3, 3]);

  // No emergency phone numbers anywhere in the lesson text (ignore SVG coordinates)
  const textOnly = JSON.stringify(lesson).replace(/<svg[\s\S]*?<\/svg>/g, '');
  assert.equal(/\b(113|114|115|911|999)\b/.test(textOnly), false);
});

test('s2-home-safety/sort widget DOM, wrong-shelf guard, predict tab, re-guess and post-completion', () => {
  const { KL } = loadLesson('s2-home-safety');
  const El = makeFakeDom(KL);
  const spoken = [];
  KL.speak = { say: (x) => spoken.push(x) };

  const done = [];
  const host = new El('div', {}, []);
  KL.widgets['s2-home-safety/sort'](host, { done: (id) => done.push(id) });

  const msg = host.find('hs-msg');
  const board = host.find('hs-board');
  assert.ok(msg.allText().length > 0, 'opening guidance visible');
  assert.equal(spoken.length, 0, 'opening guidance not spoken automatically');
  assert.equal(done.length, 0);

  // Item 1 is medicine -> trying food shelf must be rejected
  host.find('put-food').click();
  assert.equal(board.getAttribute('data-sorted'), '0');
  assert.equal(done.length, 0);
  assert.ok(spoken.length > 0);

  // medicine(L), cleaner(L), rice(F), spray(L), apple(F), milk(F): no simple alternating pattern
  host.find('put-locked').click();
  host.find('put-locked').click();
  // Item 3 is rice -> the locked cabinet is not accepted
  host.find('put-locked').click();
  assert.equal(board.getAttribute('data-sorted'), '2');
  host.find('put-food').click();
  host.find('put-locked').click();
  host.find('put-food').click();
  assert.equal(done.length, 0);
  host.find('put-food').click();
  assert.equal(board.getAttribute('data-sorted'), '6');
  assert.ok(done.includes('sort-home'));

  // Clicking after completion and reset must not throw
  host.find('put-food').click();
  host.find('reset-sort').click();
  assert.equal(board.getAttribute('data-sorted'), '0');

  // Switch to Predict tab
  host.find('tab-predict').click();
  // Clicking Ask Grandma before picking a guess must not complete task
  host.find('ask-grandma').click();
  assert.equal(board.getAttribute('data-predict-shown'), '0');
  assert.equal(done.includes('predict-bottle'), false);

  // Pick guess, reveal, then change guess -> reveal hides
  host.find('guess-sure').click();
  host.find('ask-grandma').click();
  assert.equal(board.getAttribute('data-predict-shown'), '1');
  assert.ok(done.includes('predict-bottle'));

  host.find('guess-unsure').click();
  assert.equal(board.getAttribute('data-predict-shown'), '0', 're-guessing hides previous reveal');
  host.find('ask-grandma').click();
  assert.equal(board.getAttribute('data-predict-shown'), '1');
});
