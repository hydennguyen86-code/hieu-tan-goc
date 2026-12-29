/* Tests for s4-food-chains: pure model, unique valid chain per habitat, SVG counts, and strict widget tests. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s4-food-chains'] });
const m = KL.widgets['s4-food-chains/build'].model;
const lesson = KL.lessons['s4-food-chains'];
const steps = lesson.steps;

function perms(arr) {
  if (arr.length <= 1) return [arr];
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = arr.slice(0, i).concat(arr.slice(i + 1));
    for (const p of perms(rest)) out.push([arr[i], ...p]);
  }
  return out;
}

test('model: every habitat has exactly one valid food chain and cards are not pre-sorted', () => {
  assert.ok(m.HABITATS.length >= 4, 'at least 4 habitats');
  for (const hab of m.HABITATS) {
    assert.notDeepEqual([...hab.cards], [...hab.answer], `${hab.id} cards are shuffled`);
    const valid = perms([...hab.cards]).filter((p) => m.isChain(p));
    assert.equal(valid.length, 1, `${hab.id} has exactly one valid order`);
    assert.deepEqual(valid[0], [...hab.answer], `${hab.id} unique order matches answer`);
    /* Reversed chain is never valid */
    assert.equal(m.isChain([...hab.answer].reverse()), false, `${hab.id} reverse is invalid`);
  }
});

test('model: effect() computes prey up and predator down when a link is removed', () => {
  assert.deepEqual(
    { ...m.effect(['lua', 'chuot', 'ran'], 'ran') },
    { removed: 'ran', prey: 'chuot', preyChange: 'up', predator: null, predatorChange: 'same' }
  );
  assert.deepEqual(
    { ...m.effect(['beo', 'tom', 'canho', 'co'], 'canho') },
    { removed: 'canho', prey: 'tom', preyChange: 'up', predator: 'co', predatorChange: 'down' }
  );
});

test('lesson SVG figures draw expected organisms without spoiling answers', () => {
  /* Hook has pondweed and snail, NO arrow */
  assert.match(steps.hook.figure.svg, /class="obj-rong"/);
  assert.match(steps.hook.figure.svg, /class="obj-oc"/);
  assert.doesNotMatch(steps.hook.figure.svg, /marker|→/);
  /* p-first-link has 3 unordered organisms */
  const pFirst = steps.practice.questions.find((q) => q.id === 'p-first-link');
  assert.match(pFirst.figure.svg, /class="obj-catre"/);
  assert.match(pFirst.figure.svg, /class="obj-rong"/);
  assert.match(pFirst.figure.svg, /class="obj-oc"/);
  /* apply jar has jar, plant, bug, fish */
  assert.match(steps.apply.figure.svg, /class="obj-jar"/);
  assert.match(steps.apply.figure.svg, /class="obj-cabay"/);
});

function runStrictWidget() {
  class El {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.kids = []; this.on = {}; this.style = {}; this.own = ''; }
    get firstChild() { return this.kids[0] || null; }
    get textContent() { return this.own + this.kids.map((c) => c.textContent).join(''); }
    set textContent(v) { this.own = String(v); this.kids = []; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) { this.kids.push(c); return c; }
    removeChild(c) { this.kids = this.kids.filter((x) => x !== c); return c; }
    addEventListener(k, fn) { this.on[k] = fn; }
    click() { if (this.on.click) this.on.click({ preventDefault() {} }); }
    all(pred) { return (pred(this) ? [this] : []).concat(this.kids.flatMap((c) => c.all(pred))); }
    role(r) { return this.all((e) => e.attrs['data-role'] === r)[0]; }
  }
  const make = (tag, attrs, kids) => {
    const n = new El(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'className') throw new Error('className is forbidden; use class');
        if (/^on[A-Z]/.test(k)) throw new Error('uppercase event handler forbidden: ' + k);
        if (v == null || v === false) continue;
        if (k === 'text') n.textContent = v;
        else if (k.startsWith('on')) n.on[k.slice(2)] = v;
        else n.setAttribute(k, v === true ? '' : v);
      }
    }
    if (Array.isArray(kids)) {
      kids.forEach((c) => {
        if (c == null || c === false) return;
        n.appendChild(typeof c === 'object' ? c : Object.assign(new El('span'), { own: String(c) }));
      });
    }
    return n;
  };
  const clear = (n) => { n.kids = []; n.own = ''; return n; };
  const { KL: K } = load({ lessons: ['s4-food-chains'] });
  const spoken = [];
  K.speak = { say: (msg) => spoken.push(msg) };
  K.ui = {
    h: function (spec, attrs, kids) {
      assert.ok(arguments.length <= 3, 'KL.ui.h takes at most 3 args');
      return make(spec.split('.')[0], attrs, kids);
    },
    bi: function (t, tag) {
      assert.equal(typeof t, 'object', 'KL.ui.bi takes bilingual object');
      return make(tag || 'span', { text: t.vi });
    },
    clear,
    addStyle() {}
  };
  K.svg = Object.assign({}, K.svg, {
    el: make,
    clear,
    create: function (w, h) {
      assert.equal(typeof w, 'number', 'create w must be number');
      assert.equal(typeof h, 'number', 'create h must be number');
      return make('svg', { viewBox: '0 0 ' + w + ' ' + h, role: 'img' });
    },
    biText: function (x, y, biObj) {
      return make('g', { class: 'bi-svg' }, [make('text', { class: 'vi', x, y, text: biObj.vi })]);
    }
  });
  const host = new El('div');
  const done = [];
  K.widgets['s4-food-chains/build'](host, { done: (id) => done.push(id) });
  return { host, done, spoken };
}

test('widget: wrong order is rejected, 2 habitats complete build-two, predict-snake works', () => {
  const w = runStrictWidget();
  assert.equal(w.done.length, 0);
  assert.equal(w.spoken.length, 0);

  /* Wrong order in rice field: ran -> chuot -> lua */
  w.host.role('card-ran').click();
  w.host.role('card-chuot').click();
  w.host.role('card-lua').click();
  assert.equal(w.host.role('chain-svg').getAttribute('data-valid'), '0');
  assert.equal(w.done.length, 0);

  /* Reset and solve rice field */
  w.host.role('reset-chain').click();
  w.host.role('card-lua').click();
  w.host.role('card-chuot').click();
  w.host.role('card-ran').click();
  assert.equal(w.host.role('chain-svg').getAttribute('data-valid'), '1');
  assert.equal(w.done.length, 0, 'need 2 habitats');

  /* Switch to garden and solve */
  w.host.role('hab-garden').click();
  w.host.role('card-rau').click();
  w.host.role('card-sau').click();
  w.host.role('card-chimse').click();
  assert.ok(w.done.includes('build-two'), 'build-two done after 2 habitats');

  /* Switch to Predict first */
  w.host.role('tab-predict').click();
  w.host.role('pred-view').click();
  assert.ok(!w.done.includes('predict-snake'), 'must pick before viewing');

  /* Wrong guess still completes predict-snake once viewed */
  w.host.role('pred-down').click();
  w.host.role('pred-view').click();
  assert.ok(w.done.includes('predict-snake'));
  assert.ok(w.host.role('pred-svg'));

  /* Picking again hides old result */
  w.host.role('pred-up').click();
  assert.ok(!w.host.role('pred-svg'));
  w.host.role('pred-view').click();
  assert.ok(w.host.role('pred-svg'));
});

test('every organism has its own picture, shared by the lesson and the game', () => {
  const fs = require('node:fs'), path = require('node:path');
  const cut = (f) => { const t = fs.readFileSync(path.join(__dirname, '..', 'lessons', 's4-food-chains', f), 'utf8'); const i = t.indexOf('  var ICONS = '); return t.slice(i, t.indexOf('\n  })();', i)); };
  assert.equal(cut('lesson.js'), cut('widgets.js'), 'same icon set in both files');
  const seen = new Set(Object.values(m.ICONS).map((o) => JSON.stringify(o)));
  assert.equal(seen.size, Object.keys(m.ICONS).length, 'no two organisms look the same');
  m.HABITATS.forEach((h) => h.cards.forEach((id) => assert.ok(m.ICONS[id], id + ' has a picture')));
  const w = runStrictWidget();
  ['lua', 'chuot', 'ran'].forEach((id) => w.host.role('card-' + id).click());
  const svg = w.host.role('chain-svg');
  assert.deepEqual(svg.all((e) => e.attrs['data-org']).map((e) => e.attrs['data-org']), ['lua', 'chuot', 'ran']);
  assert.equal(svg.all((e) => e.attrs.class === 'food-arrow').length, 2);
});
