/* Every class-named button a widget makes must be painted by a stylesheet: css/*.css or a rule the widget brings along.
 * A made-up class ("kl-btn") left 25 lessons with the browser's own tiny grey buttons on phones; nothing failed, so nobody saw it. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { ROOT } = require('./helpers');

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const CSS = fs.readdirSync(path.join(ROOT, 'css')).filter((f) => f.endsWith('.css'))
  .map((f) => stripComments(fs.readFileSync(path.join(ROOT, 'css', f), 'utf8'))).join('\n');
/** ".name" as a whole class: ".kl-btn" is not found inside ".kl-btn-row". */
const styled = (text, name) => new RegExp('\\.' + name + '(?![\\w-])').test(text);

/** A CSS rule for .name inside the widget source; querySelector('.name') or h('button.name') is not one. */
const ownRule = (src, name) => new RegExp('\\.' + name + '(?![\\w-])(?:\\[[^\\]]*\\]|[^{}\'"`;[])*\\{').test(src);

/** Class strings of the buttons written in a widget source: [{ cls, line }]. */
function buttonClasses(src) {
  const out = [];
  const add = (cls, at) => out.push({ cls: cls.trim(), line: src.slice(0, at).split('\n').length });
  let m;
  // el(doc, 'button', 'a b')
  const byArg = /['"]button['"]\s*,\s*(['"])([^'"]*)\1\s*[,)]/g;
  while ((m = byArg.exec(src))) if (!/setAttribute\(\s*$/.test(src.slice(0, m.index)) && !/^(aria|data)-/.test(m[2])) add(m[2], m.index);
  // h('button', { class: 'a b' + ... }) or className
  const byProps = /['"]button['"]\s*,\s*\{/g;
  while ((m = byProps.exec(src))) {
    let i = byProps.lastIndex;
    for (let depth = 1; depth && i < src.length; i++) { if (src[i] === '{') depth++; else if (src[i] === '}') depth--; }
    const c = /['"]?\bclass(?:Name)?['"]?\s*:\s*(['"])([^'"]*)\1/.exec(src.slice(byProps.lastIndex, i));
    if (c) add(c[2], m.index);
  }
  // h('button.a.b', ...)
  const bySpec = /['"]button((?:\.[\w-]+)+)['"]/g;
  while ((m = bySpec.exec(src))) add(m[1].split('.').join(' '), m.index);
  // <button class="a b">
  const byHtml = /<button\b[^>]*?\bclass=\\?(["'])([^"'\\]*)/g;
  while ((m = byHtml.exec(src))) add(m[2], m.index);
  // b = createElement('button'); b.className = 'a b'
  const byDom = /([\w$]+)\s*=\s*[\w.]*createElement\(\s*['"]button['"]\s*\)/g;
  while ((m = byDom.exec(src))) {
    const c = new RegExp('\\b' + m[1].replace(/\$/g, '\\$') + '\\.className\\s*=\\s*([\'"])([^\'"]*)\\1').exec(src.slice(m.index, m.index + 600));
    if (c) add(c[2], m.index);
  }
  return out.filter((b) => b.cls);
}
const unstyled = (src) => buttonClasses(src).filter((b) => !b.cls.split(/\s+/).some((c) => styled(CSS, c) || ownRule(src, c)));

test('the reader finds buttons in every way the widgets write them, and flags a class nobody styles', () => {
  const ways = ["el(doc, 'button', 'zz-btn')", "ui.h('button', { type: 'button', class: 'zz-btn' + (on ? ' is-on' : ''), onclick: function () { go(); } })",
    "h('button', { type: 'button', className: 'zz-btn' })", "h('button.zz-btn', {})", '<button type="button" class="zz-btn">', "var b = document.createElement('button');\nb.type = 'button';\nb.className = 'zz-btn';"];
  ways.forEach((w) => assert.deepEqual(unstyled(w).map((b) => b.cls), ['zz-btn'], w));
  ways.forEach((w) => assert.deepEqual(unstyled(w + "\nvar css = '.zz-btn { min-height: 44px; }';"), [], 'own rule: ' + w));
  assert.equal(unstyled(ways[0] + "; root.querySelector('.zz-btn');").length, 1);
  assert.equal(styled('.kl-btn-row {}', 'kl-btn'), false);
});

test('every widget button has a class with a style in css/ or in the widget itself', () => {
  const bad = [];
  let seen = 0;
  fs.readdirSync(path.join(ROOT, 'lessons')).forEach((id) => {
    const file = path.join(ROOT, 'lessons', id, 'widgets.js');
    if (!fs.existsSync(file)) return;
    const src = fs.readFileSync(file, 'utf8');
    seen += buttonClasses(src).length;
    unstyled(src).forEach((b) => bad.push(id + '/widgets.js:' + b.line + ' "' + b.cls + '"'));
  });
  assert.ok(seen > 100, 'only ' + seen + ' buttons read: the reader no longer matches how widgets are written');
  assert.deepEqual(bad, []);
});

test('shared widget buttons are at least 44px tall and show the picked and locked states', () => {
  ['kl-btn', 'kl-btn--sm', 'widget-btn', 'w-btn'].forEach((c) => {
    const rule = [...CSS.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find((r) => r[1].split(',').some((s) => s.trim() === '.' + c) && /min-height/.test(r[2]));
    assert.ok(rule, '.' + c + ' sets no min-height');
    assert.ok(parseFloat(/min-height:\s*([\d.]+)px/.exec(rule[2])[1]) >= 44, '.' + c + ' is lower than 44px');
  });
  ['is-on', 'is-active', '[aria-pressed="true"]', ':disabled'].forEach((s) =>
    assert.ok(CSS.split('}').some((r) => r.includes('.kl-btn') && r.includes(s)), '.kl-btn has no ' + s + ' style'));
});

test("KL.ui.h takes className like class, so a widget that writes className is painted too", () => {
  const made = [];
  const el = (tag) => { const a = {}; return { tag, a, set className(v) { a.class = v; }, setAttribute(k, v) { a[k] = v; }, appendChild() {}, addEventListener() {} }; };
  const doc = { createElement: (t) => { const e = el(t); made.push(e); return e; }, createTextNode: (t) => t };
  const src = fs.readFileSync(path.join(ROOT, 'js/components.js'), 'utf8');
  const body = src.slice(src.indexOf('function h(spec'), src.indexOf('function bi('));
  const h = new Function('doc', body + '; return h;')(doc);
  h('button', { type: 'button', className: 'kl-btn is-active' });
  h('button', { class: 'kl-btn' });
  h('div.card', {});
  assert.deepEqual(made.map((e) => e.a), [{ type: 'button', class: 'kl-btn is-active' }, { class: 'kl-btn' }, { class: 'card' }]);
});
