'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

test('D3: KL.ui.onUnmount registers cleanups drained by destroyWidgets() and calls speak.stop()', () => {
  let stopped = 0;
  const ctx = {
    window: null,
    document: { createElement: () => ({}), createTextNode: () => ({}) },
    KL: {
      t: () => ({ vi: '', en: '' }),
      i18n: { getMode: () => 'both', plain: () => '', node: () => ({}), onChange: () => () => {} },
      speak: { stop: () => { stopped++; } }
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/components.js'), 'utf8'), ctx);

  let called = [];
  ctx.KL.ui.onUnmount(() => called.push('a'));
  ctx.KL.ui.onUnmount(() => { called.push('b'); throw new Error('boom'); });
  ctx.KL.ui.onUnmount(() => called.push('c'));

  ctx.KL.ui.destroyWidgets();
  assert.deepEqual(called, ['a', 'b', 'c'], 'all registered unmount hooks must run even if one throws');
  assert.equal(stopped, 1, 'destroyWidgets must stop active speech');

  // Second destroy must not re-run already drained hooks
  ctx.KL.ui.destroyWidgets();
  assert.deepEqual(called, ['a', 'b', 'c'], 'drained hooks must not run twice');
});

test('D3: views & observers register cleanup via onUnmount (no lingering observers/listeners)', () => {
  const checks = [
    ['js/lesson-view.js', 'ui.onUnmount(offSub)'],
    ['js/lesson-view.js', 'ui.onUnmount(off1)'],
    ['js/views.js', 'ui.onUnmount(off)'],
    ['js/atlas.js', 'ro.disconnect()'],
    ['js/atlas-synthesis.js', 'observer.disconnect()'],
    ['js/components.js', 'removeEventListener(\'offline\', onOff)'],
    ['js/components.js', 'io.disconnect()']
  ];
  for (const [rel, needle] of checks) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.ok(src.includes(needle), rel + ' must contain cleanup: ' + needle);
  }
});
