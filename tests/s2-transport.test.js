/* [Gemini] Unit tests for s2-transport (grade 2, TN&XH). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeStrictDom(KL) {
  function createEl(tag, attrs, children) {
    const el = {
      tag: String(tag).toLowerCase(),
      attrs: Object.assign({}, attrs || {}),
      children: [],
      _innerHTML: '',
      focused: false,
      focus() { this.focused = true; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      querySelector(sel) {
        const m = sel.match(/^\[data-k="([^"]+)"\]$/);
        if (!m) return null;
        const target = m[1];
        function walk(node) {
          if (!node || typeof node !== 'object') return null;
          if (node.attrs && node.attrs['data-k'] === target) return node;
          for (const ch of (node.children || [])) {
            const found = walk(ch);
            if (found) return found;
          }
          return null;
        }
        return walk(this);
      }
    };
    Object.defineProperty(el, 'innerHTML', {
      get() { return el._innerHTML; },
      set(v) { el._innerHTML = String(v); el.children = []; }
    });
    if (Array.isArray(children)) children.forEach((c) => el.appendChild(c));
    else if (children !== undefined && children !== null) el.appendChild(children);
    return el;
  }

  KL.ui = {
    h(tag, attrs, children) {
      assert.ok(arguments.length <= 3, 'KL.ui.h only accepts 3 arguments; wrap multiple children in an array');
      if (attrs) {
        assert.equal('className' in attrs, false, 'use "class", not "className"');
        assert.equal('onClick' in attrs, false, 'use lowercase "onclick", not "onClick"');
      }
      return createEl(tag, attrs, children);
    }
  };
  KL.ui.bi = function (o) { return o.vi + ' / ' + o.en; };
  const spoken = [];
  KL.speak = { say(o) { spoken.push(o); } };
  return { rootEl: createEl('div', {}, []), spoken };
}

test('s2-transport model: every destination has >= 1 reachable and >= 1 unreachable vehicle, and routeType matches all 5 vehicles', () => {
  const { KL } = load({ lessons: true });
  const w = KL.widgets['s2-transport/route'];
  assert.ok(w && w.model, 'route widget model registered');
  const { routeType, canGo, VEHICLES, DESTS } = w.model;

  assert.equal(routeType('bike'), 'road');
  assert.equal(routeType('coach'), 'road');
  assert.equal(routeType('train'), 'railway');
  assert.equal(routeType('boat'), 'waterway');
  assert.equal(routeType('plane'), 'airway');

  for (const d of DESTS) {
    let yes = 0, no = 0;
    for (const v of VEHICLES) {
      if (canGo(v.id, 'village', d.id)) yes++;
      else no++;
    }
    assert.ok(yes >= 1, d.id + ' must have at least one reachable vehicle');
    assert.ok(no >= 1, d.id + ' must have at least one unreachable vehicle');
  }
  assert.equal(canGo('train', 'village', 'island'), false);
  assert.equal(canGo('boat', 'village', 'island'), true);
  assert.equal(canGo('boat', 'village', 'town'), false);
  assert.equal(canGo('plane', 'village', 'town'), false);
  assert.equal(canGo('coach', 'village', 'mountain'), true);
  assert.equal(canGo('boat', 'village', 'mountain'), false);
});

test('s2-transport widget: strict 3-arg DOM, real clicks, focus retention, wrong attempts do not complete tasks, predict completes even when wrong', () => {
  const { KL } = load({ lessons: true });
  const w = KL.widgets['s2-transport/route'];
  const { rootEl, spoken } = makeStrictDom(KL);
  const done = new Set();
  w(rootEl, { done(id) { done.add(id); } });

  assert.equal(done.size, 0);
  assert.equal(spoken.length, 0);

  // 1. Default destination is town: plane cannot go -> go-town NOT done
  rootEl.querySelector('[data-k="veh-plane"]').attrs.onclick();
  assert.equal(done.has('go-town'), false);
  assert.equal(rootEl.querySelector('[data-k="veh-plane"]').focused, true, 'focus preserved on button');

  // 2. Train can go to town -> go-town done
  rootEl.querySelector('[data-k="veh-train"]').attrs.onclick();
  assert.ok(done.has('go-town'));

  // 3. Switch to island: train cannot go -> go-island NOT done
  rootEl.querySelector('[data-k="dest-island"]').attrs.onclick();
  rootEl.querySelector('[data-k="veh-train"]').attrs.onclick();
  assert.equal(done.has('go-island'), false);

  // 4. Boat can go to island -> go-island done
  rootEl.querySelector('[data-k="veh-boat"]').attrs.onclick();
  assert.ok(done.has('go-island'));

  // 5. Switch to Predict: clicking Run ferry before guessing does NOT complete predict-ferry
  rootEl.querySelector('[data-k="tab-predict"]').attrs.onclick();
  rootEl.querySelector('[data-k="pred-run"]').attrs.onclick();
  assert.equal(done.has('predict-ferry'), false);

  // 6. Guessing wrong (road) + Run ferry STILL completes predict-ferry
  rootEl.querySelector('[data-k="pred-road"]').attrs.onclick();
  rootEl.querySelector('[data-k="pred-run"]').attrs.onclick();
  assert.ok(done.has('predict-ferry'));

  // 7. Re-guessing and switching back survives arbitrary clicks
  rootEl.querySelector('[data-k="pred-waterway"]').attrs.onclick();
  rootEl.querySelector('[data-k="pred-run"]').attrs.onclick();
  rootEl.querySelector('[data-k="tab-map"]').attrs.onclick();
  rootEl.querySelector('[data-k="dest-mountain"]').attrs.onclick();
  rootEl.querySelector('[data-k="veh-coach"]').attrs.onclick();
  assert.equal(done.size, 3);
  assert.ok(spoken.length >= 6);
});

test('s2-transport lesson: 9 mcq questions, 3 picture options each, balanced answer positions', () => {
  const { KL } = load({ lessons: true });
  const l = KL.lessons['s2-transport'];
  assert.ok(l);
  const qs = [l.steps.hook]
    .concat(l.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
    .concat(l.steps.practice.questions)
    .concat(l.steps.apply.questions);
  assert.equal(qs.length, 9);
  const posCount = [0, 0, 0];
  for (const q of qs) {
    assert.equal(q.options.length, 3);
    const ans = typeof q.answer === 'number' ? q.answer : q.options.findIndex((o) => o.correct);
    assert.ok(ans >= 0 && ans <= 2);
    posCount[ans]++;
    for (const o of q.options) {
      assert.ok(o.svg && o.alt && o.text, 'every option is a picture button with alt and text');
    }
  }
  assert.deepEqual(posCount, [3, 3, 3]);
});
