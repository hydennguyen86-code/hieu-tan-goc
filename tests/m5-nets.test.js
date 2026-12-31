'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load, assertVideo } = require('./helpers');

function makeDoc() {
  function El(tag) {
    this.tagName = String(tag || 'div').toUpperCase();
    this.attrs = {};
    this.children = [];
    this.listeners = {};
    this.style = { cssText: '' };
    this.className = '';
    this.textContent = '';
    this.disabled = false;
    this.value = '';
    this.type = '';
    this.min = '';
    this.max = '';
  }
  El.prototype.setAttribute = function (k, v) { this.attrs[k] = String(v); };
  El.prototype.getAttribute = function (k) { return k in this.attrs ? this.attrs[k] : null; };
  El.prototype.appendChild = function (ch) {
    if (ch) this.children.push(ch);
    return ch;
  };
  El.prototype.addEventListener = function (ev, fn) {
    if (!this.listeners[ev]) this.listeners[ev] = [];
    this.listeners[ev].push(fn);
  };
  El.prototype.click = function () {
    if (this.disabled) return;
    const fns = this.listeners.click || [];
    fns.forEach((fn) => fn({ target: this }));
  };
  Object.defineProperty(El.prototype, 'innerHTML', {
    get() { return ''; },
    set() { this.children = []; this.textContent = ''; }
  });
  function walk(node, out) {
    out.push(node);
    (node.children || []).forEach((c) => walk(c, out));
  }
  El.prototype.querySelectorAll = function (sel) {
    const all = [];
    walk(this, all);
    if (sel === 'button') return all.filter((n) => n.tagName === 'BUTTON');
    if (sel === '.vi, .en') return all.filter((n) => n.className === 'vi' || n.className === 'en');
    const m = /^\[data-role="([^"]+)"\]$/.exec(sel);
    if (m) return all.filter((n) => n.attrs['data-role'] === m[1]);
    return [];
  };
  El.prototype.querySelector = function (sel) {
    return this.querySelectorAll(sel)[0] || null;
  };
  return {
    createElement: (tag) => new El(tag),
    createElementNS: (_ns, tag) => new El(tag)
  };
}

describe('m5-nets', () => {
  const { KL, ctx, run } = load({ lessons: ['m5-nets'] });
  const lesson = KL.lessons['m5-nets'];
  const widgetFn = KL.widgets['m5-nets/fold'];
  const M = widgetFn.model;

  it('registers valid lesson and widget', () => {
    assert.ok(lesson, 'lesson registered');
    assert.ok(widgetFn, 'widget registered');
    assert.ok(M, 'pure model attached');
    const errs = KL.validateLesson ? KL.validateLesson(lesson) : [];
    assert.equal(errs.length, 0, 'validateLesson errors: ' + errs.join('; '));
    lesson.videos.forEach(assertVideo);
  });

  it('connected, fold, isCubeNet, canon, and opposite work accurately', () => {
    const cross = [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]];
    const crossRot90 = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
    const staircase = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]];
    const block2x3 = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]];
    const sameSide = [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [1, 3]];
    const disjoint = [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]];

    assert.equal(M.connected(cross), true);
    assert.equal(M.connected(disjoint), false);
    assert.equal(M.connected([]), false);

    assert.equal(M.isCubeNet(cross), true);
    assert.equal(M.isCubeNet(staircase), true);
    assert.equal(M.isCubeNet(block2x3), false);
    assert.equal(M.isCubeNet(sameSide), false);
    assert.equal(M.isCubeNet(disjoint), false);

    assert.equal(M.canon(cross), M.canon(crossRot90));
    assert.notEqual(M.canon(cross), M.canon(staircase));

    // Opposite checks
    assert.equal(M.opposite(cross, 0), 5);
    assert.equal(M.opposite(cross, 1), 3);
    assert.equal(M.opposite(block2x3, 0), -1);

    // Dice net from practice question p3: [[0,0],[1,0],[1,1],[1,2],[1,3],[2,2]]
    const diceNet = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 2]];
    assert.equal(M.isCubeNet(diceNet), true);
    assert.equal(M.opposite(diceNet, 4), 2); // ? at [1,3] is opposite 3-dots at [1,1]
  });

  it('proves there are exactly 11 canonical cube nets among all connected 6-square polyominoes', () => {
    const seenHex = new Set();
    const validNets = new Set();
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    function dfs(cells, cellSet) {
      if (cells.length === 6) {
        const key = M.canon(cells);
        if (!seenHex.has(key)) {
          seenHex.add(key);
          if (M.isCubeNet(cells)) validNets.add(key);
        }
        return;
      }
      const candidates = new Set();
      for (const [r, c] of cells) {
        for (const [dr, dc] of dirs) {
          const k = (r + dr) + ',' + (c + dc);
          if (!cellSet.has(k)) candidates.add(k);
        }
      }
      for (const k of candidates) {
        const [nr, nc] = k.split(',').map(Number);
        cellSet.add(k);
        cells.push([nr, nc]);
        dfs(cells, cellSet);
        cells.pop();
        cellSet.delete(k);
      }
    }

    dfs([[0, 0]], new Set(['0,0']));
    assert.equal(seenHex.size, 35, 'there are 35 free hexominoes');
    assert.equal(validNets.size, 11, 'there are exactly 11 canonical cube nets');
  });

  it('mounts widget, enforces empty start, button roles/heights, and completes all 3 tasks', () => {
    const doc = makeDoc();
    ctx.document = doc;
    run('js/svg.js');
    const container = doc.createElement('div');
    const doneIds = [];
    const wCtx = {
      lessonId: 'm5-nets',
      props: {},
      done: (id) => doneIds.push(id),
      grade: 5,
      lang: 'both',
      onLang: () => {}
    };

    widgetFn(container, wCtx);

    // Check unique data-role and min-height >= 44px on all buttons
    const btns = container.querySelectorAll('button');
    const roles = new Set();
    for (const b of btns) {
      const role = b.getAttribute('data-role');
      assert.ok(role, 'every button must have data-role');
      assert.equal(roles.has(role), false, 'duplicate data-role: ' + role);
      roles.add(role);
      assert.match(b.style.cssText, /min-height:\s*44px/, 'button height >= 44px: ' + role);
    }

    // Empty start: clicking check-net reminds without marking done
    container.querySelector('[data-role="check-net"]').click();
    assert.ok(container.querySelector('[data-role="build-status"]'), 'shows reminder status');
    assert.equal(doneIds.includes('t-two-nets'), false);

    // Build Net 1 (cross)
    const net1 = [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]];
    net1.forEach(([r, c]) => container.querySelector('[data-role="cell-' + r + '-' + c + '"]').click());
    container.querySelector('[data-role="check-net"]').click();
    assert.equal(doneIds.includes('t-two-nets'), false, 'need 2 different nets');

    // Clear and build rotated Net 1 -> should NOT count as 2nd net
    container.querySelector('[data-role="clear-grid"]').click();
    const net1Rot = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
    net1Rot.forEach(([r, c]) => container.querySelector('[data-role="cell-' + r + '-' + c + '"]').click());
    container.querySelector('[data-role="check-net"]').click();
    assert.equal(doneIds.includes('t-two-nets'), false, 'rotation does not count as different');

    // Clear and build Net 2 (staircase) -> completes t-two-nets
    container.querySelector('[data-role="clear-grid"]').click();
    const net2 = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]];
    net2.forEach(([r, c]) => container.querySelector('[data-role="cell-' + r + '-' + c + '"]').click());
    container.querySelector('[data-role="check-net"]').click();
    assert.equal(doneIds.includes('t-two-nets'), true, 't-two-nets completed');

    // Task 2: Opposite face on both nets
    container.querySelector('[data-role="tab-opposite"]').click();
    container.querySelector('[data-role="fold-check"]').click();
    assert.ok(container.querySelector('[data-role="opp-status"]'), 'reminds to pick a face');

    // Net 0: star is 1, opposite is 3
    container.querySelector('[data-role="opp-face-3"]').click();
    assert.equal(container.querySelector('[data-role="opp-status"]'), null, 'old status cleared on change');
    container.querySelector('[data-role="fold-check"]').click();
    assert.equal(doneIds.includes('t-opposite'), false, 'need both nets solved');

    // Switch to Net 1: star is 2, opposite is 5
    container.querySelector('[data-role="opp-net-1"]').click();
    container.querySelector('[data-role="opp-face-5"]').click();
    container.querySelector('[data-role="fold-check"]').click();
    assert.equal(doneIds.includes('t-opposite'), true, 't-opposite completed');

    // Task 3: Predict cylinder
    container.querySelector('[data-role="tab-predict"]').click();
    container.querySelector('[data-role="pred-reveal"]').click();
    assert.equal(doneIds.includes('t-predict'), false, 'must pick before reveal');

    container.querySelector('[data-role="pred-opt-0"]').click(); // wrong guess still completes
    container.querySelector('[data-role="pred-reveal"]').click();
    assert.equal(doneIds.includes('t-predict'), true, 't-predict completed even on wrong guess');
    assert.equal(container.querySelector('[data-role="pred-opt-0"]').disabled, true, 'predict buttons lock after reveal');
    assert.equal(container.querySelector('[data-role="pred-opt-2"]').disabled, true, 'predict buttons lock after reveal');
    assert.equal(container.querySelector('[data-role="pred-reveal"]').disabled, true, 'reveal button locks after reveal');
  });
});
