/* Event names on elements built with KL.ui.h().
 * The browser fires "click" and "input". An onClick handler used to be attached to "Click", which never fires, so the buttons and
 * sliders of eight grade 8 explore widgets did nothing. h() now lower-cases the name, and widgets are still asked to write onclick.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

/** KL.ui from the real js/components.js, on elements that are true EventTargets (event names are case-sensitive, as in a browser). */
function realUi() {
  const env = load({ manifest: false });
  class El extends EventTarget {
    constructor(tag) { super(); this.tagName = tag; this.attrs = {}; }
    setAttribute(k, v) { this.attrs[k] = v; }
    appendChild(c) { return c; }
  }
  env.ctx.document = { createElement: (tag) => new El(tag), createTextNode: (s) => s };
  env.run('js/components.js');
  return env.KL.ui;
}

test('h() attaches onclick and onClick to the event the browser really fires, once each', () => {
  const { h } = realUi();
  for (const [key, type] of [['onclick', 'click'], ['onClick', 'click'], ['oninput', 'input'], ['onInput', 'input'], ['onKeyDown', 'keydown']]) {
    let calls = 0;
    const el = h('button', { type: 'button', [key]: () => { calls++; } });
    el.dispatchEvent(new Event(type));
    assert.equal(calls, 1, key + ' must react to "' + type + '"');
    assert.equal(el.attrs[key], undefined, key + ' is a listener, not an attribute');
    assert.equal(el.attrs.type, 'button');
  }
});

const DOM_EVENT = /^on(click|dblclick|input|change|submit|reset|focus|blur|focusin|focusout|key(down|up|press)|mouse(down|up|move|over|out|enter|leave)|pointer(down|up|move|over|out|enter|leave|cancel)|touch(start|end|move|cancel)|drag(start|end|enter|leave|over)?|drop|wheel|scroll|toggle)$/;

/** Keys such as onClick: / 'onInput': / attrs.onClick = whose lower-case form is a DOM event.
 *  KL.ui.button() is the one helper whose own option is spelled onClick, so its options are allowed. */
function capitalEvents(src) {
  const out = [];
  for (const m of src.matchAll(/(?:(['"]?)\b(on[A-Za-z]+)\1\s*:|\.(on[A-Za-z]+)\s*=(?!=))/g)) {
    const name = m[2] || m[3];
    if (name === name.toLowerCase() || !DOM_EVENT.test(name.toLowerCase())) continue;
    if (/\bui\.button\((?:(?!\bh\()[^;])*$/.test(src.slice(Math.max(0, m.index - 400), m.index))) continue;
    out.push({ name, line: src.slice(0, m.index).split('\n').length });
  }
  return out;
}

test('the scan reports capital event names and leaves other names alone', () => {
  const names = (s) => capitalEvents(s).map((e) => e.name);
  assert.deepEqual(names("h('button', { onClick: f, 'onInput': g })"), ['onClick', 'onInput']);
  assert.deepEqual(names('attrs.onChange = f;'), ['onChange']);
  assert.deepEqual(names("h('button', { onclick: onClick, oninput: f }); var m = { onLine: f, onCircle: g };"), []);
  assert.deepEqual(names("KL.ui.button(t, { kind: 'ghost', onClick: f })"), []);
  assert.deepEqual(names("KL.ui.button(t, { onClick: f }); h('button', { onClick: f })"), ['onClick']);
});

test('no lesson widget writes a capital event name', () => {
  const dir = path.join(ROOT, 'lessons');
  const files = fs.readdirSync(dir).map((id) => path.join('lessons', id, 'widgets.js')).filter((f) => fs.existsSync(path.join(ROOT, f)));
  assert.ok(files.length > 100, 'found the widgets');
  const bad = files.flatMap((f) => capitalEvents(fs.readFileSync(path.join(ROOT, f), 'utf8')).map((e) => f + ':' + e.line + ' ' + e.name + ' → ' + e.name.toLowerCase()));
  assert.deepEqual(bad, [], 'write event names in lower case:\n' + bad.join('\n'));
});
