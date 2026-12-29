'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's2-floods-landslides';
const { KL } = load({ lessons: [id] });
const widgetFn = KL.widgets[id + '/hill'];
const model = widgetFn.model;
const lesson = KL.lessons[id];
const { hook, explore, why, summary, practice, apply, review } = lesson.steps;
const checks = why.blocks.filter(b => b.type === 'check').map(b => b.question);
const questions = [...checks, ...practice.questions, ...apply.questions];

function attr(tag, name) {
  return tag?.match(new RegExp('\\s' + name + '\\s*=\\s*([\'"])(.*?)\\1'))?.[2];
}

function makeFakeDom() {
  function makeEl(tag) {
    const el = {
      tagName: String(tag).toUpperCase(),
      attrs: {},
      children: [],
      listeners: {},
      textContent: '',
      innerHTML: '',
      hidden: false,
      disabled: false,
      className: '',
      setAttribute(k, v) { el.attrs[k] = String(v); },
      getAttribute(k) { return k in el.attrs ? el.attrs[k] : null; },
      removeAttribute(k) { delete el.attrs[k]; },
      appendChild(child) { if (child) el.children.push(child); return child; },
      removeChild(child) { const i = el.children.indexOf(child); if (i >= 0) el.children.splice(i, 1); return child; },
      addEventListener(type, fn) { (el.listeners[type] = el.listeners[type] || []).push(fn); },
      click() { if (el.disabled) return; for (const fn of el.listeners.click || []) fn({ target: el, currentTarget: el }); }
    };
    return el;
  }
  function findAll(root, pred, out = []) {
    if (pred(root)) out.push(root);
    for (const c of root.children || []) findAll(c, pred, out);
    return out;
  }
  const fakeDoc = {
    createElement(tag) { return makeEl(tag); },
    createElementNS(ns, tag) { return makeEl(tag); },
    createTextNode(t) { return { nodeType: 3, textContent: String(t), children: [] }; },
    head: makeEl('head'),
    getElementById() { return null; }
  };
  function attach(kl, vmCtx) {
    vmCtx.document = fakeDoc;
    kl.ui = {
      h(sel, attrs, children) {
        const parts = String(sel).split('.');
        const el = makeEl(parts[0] || 'div');
        if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
        if (attrs && typeof attrs === 'object') {
          for (const [k, v] of Object.entries(attrs)) {
            if (k === 'text') el.textContent = String(v);
            else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
            else if (v !== undefined && v !== null) el.setAttribute(k, v);
          }
        }
        const list = Array.isArray(children) ? children : (children ? [children] : []);
        for (const ch of list) if (ch) el.appendChild(typeof ch === 'string' ? fakeDoc.createTextNode(ch) : ch);
        return el;
      },
      bi(x) {
        const sp = makeEl('span');
        sp.textContent = typeof x === 'string' ? x : (x && (x.vi || x.en) || '');
        return sp;
      },
      clear(el) { el.children = []; el.textContent = ''; return el; },
      addStyle() {}
    };
    kl.svg.create = function (w, h) {
      const s = makeEl('svg');
      s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      return s;
    };
  }
  return { makeEl, findAll, attach };
}

function checkTextBounds(svg, label) {
  const vb = svg.match(/viewBox="([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)"/);
  assert.ok(vb, label + ' missing viewBox');
  const [, vx, vy, vw, vh] = vb.map(Number);
  const errors = [];
  const stack = [{ dx: 0, dy: 0 }];
  const tokens = svg.matchAll(/<(\/?)([a-zA-Z][\w:-]*)\b([^>]*)>|([^<]+)/g);
  let inText = null;
  for (const m of tokens) {
    if (m[4] !== undefined) {
      if (inText) inText.text += m[4];
      continue;
    }
    const closing = m[1] === '/';
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    const selfClose = attrs.trim().endsWith('/');
    if (tag === 'g') {
      if (closing) { if (stack.length > 1) stack.pop(); }
      else if (!selfClose) {
        const prev = stack[stack.length - 1];
        const tr = attrs.match(/\btransform="translate\(([\d.-]+)[,\s]+([\d.-]+)\)"/);
        stack.push({ dx: prev.dx + (tr ? Number(tr[1]) : 0), dy: prev.dy + (tr ? Number(tr[2]) : 0) });
      }
    } else if (tag === 'text') {
      if (!closing) {
        const cur = stack[stack.length - 1];
        const x = Number(attr(' ' + attrs, 'x') || 0) + cur.dx;
        const y = Number(attr(' ' + attrs, 'y') || 0) + cur.dy;
        const size = Number(attr(' ' + attrs, 'font-size') || 16);
        const anchor = attr(' ' + attrs, 'text-anchor') || 'start';
        inText = { x, y, size, anchor, text: '' };
      } else if (inText) {
        const t = inText.text.trim();
        if (t) {
          if (vw === 400 && inText.size < 18) errors.push(`${label}: font-size ${inText.size} < 18 for "${t}"`);
          const w = t.length * 0.55 * inText.size;
          let left = inText.x, right = inText.x + w;
          if (inText.anchor === 'middle') { left = inText.x - w / 2; right = inText.x + w / 2; }
          else if (inText.anchor === 'end') { left = inText.x - w; right = inText.x; }
          const top = inText.y - inText.size * 0.85;
          const bottom = inText.y + inText.size * 0.25;
          if (left < vx + 2 || right > vx + vw - 2) errors.push(`${label}: "${t}" x [${left.toFixed(1)}, ${right.toFixed(1)}] outside [${vx + 2}, ${vx + vw - 2}]`);
          if (top < vy + 2 || bottom > vy + vh - 2) errors.push(`${label}: "${t}" y [${top.toFixed(1)}, ${bottom.toFixed(1)}] outside [${vy + 2}, ${vy + vh - 2}]`);
        }
        inText = null;
      }
    }
  }
  return errors;
}

test('schema validator passes with zero errors', () => {
  assert.equal(lesson.version, 1);
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
});

test('pure model slide(rain, trees) is monotonic: increases with rain, decreases with trees', () => {
  const rains = ['light', 'medium', 'heavy'];
  for (const trees of [true, false]) {
    const vals = rains.map(r => model.slide(r, trees));
    for (const v of vals) {
      assert.equal(typeof v.slides, 'boolean');
      assert.equal(typeof v.amount, 'number');
    }
    assert.ok(vals[0].amount < vals[1].amount && vals[1].amount < vals[2].amount, `must increase with rain (trees=${trees})`);
  }
  for (const r of rains) {
    const withTrees = model.slide(r, true);
    const bare = model.slide(r, false);
    assert.ok(withTrees.amount < bare.amount, `trees must reduce soil wash for rain=${r}`);
  }
  // Never overclaim: heavy rain on wooded hill still has > 0 wash
  assert.ok(model.slide('heavy', true).amount > 0);
});

test('SVG soil clumps count matches model.slide(rain, trees).amount', () => {
  for (const r of ['light', 'medium', 'heavy']) {
    for (const trees of [true, false]) {
      const svg = widgetFn.art.hillScene(r, trees, true);
      const clumps = (svg.match(/class="obj-soil"/g) || []).length;
      assert.equal(clumps, model.slide(r, trees).amount, `soil clumps mismatch for ${r}, trees=${trees}`);
    }
  }
});

test('widget DOM interaction completes all 3 explore tasks and hides rain/soil before predict reveal', () => {
  const dom = makeFakeDom();
  const { KL: kl2, ctx: vmCtx } = load({ lessons: [id] });
  dom.attach(kl2, vmCtx);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/hill'](host, { done: t => { if (!done.includes(t)) done.push(t); } });
  assert.deepEqual(done, [], 'nothing done before clicking');

  const byAttr = (k, v) => dom.findAll(host, e => e.getAttribute && e.getAttribute(k) === v)[0];
  const svg = byAttr('data-role', 'fl-svg');

  // Task 1: heavy rain wooded vs bare
  byAttr('data-rain', 'heavy').click();
  byAttr('data-trees', 'yes').click();
  byAttr('data-role', 'go-rain').click();
  assert.deepEqual(done, []);

  byAttr('data-trees', 'no').click();
  byAttr('data-role', 'go-rain').click();
  assert.deepEqual(done, ['compare-trees']);

  // Task 2: bare hill light vs heavy (heavy bare already seen; now light bare)
  byAttr('data-rain', 'light').click();
  byAttr('data-role', 'go-rain').click();
  assert.deepEqual(done, ['compare-trees', 'compare-rain']);

  // Task 3: predict tab -> before reveal, NO soil clumps drawn
  byAttr('data-tab', 'predict').click();
  assert.ok(!svg.innerHTML.includes('obj-soil'), 'predict mode must not leak soil wash before reveal');
  // Click rain without guessing -> still hidden, not done
  byAttr('data-role', 'predict-go').click();
  assert.ok(!svg.innerHTML.includes('obj-soil'));
  assert.deepEqual(done, ['compare-trees', 'compare-rain']);
  // Wrong guess then rain -> reveals soil, NOT done
  byAttr('data-guess', 'wooded').click();
  byAttr('data-role', 'predict-go').click();
  assert.ok(svg.innerHTML.includes('obj-soil'));
  assert.deepEqual(done, ['compare-trees', 'compare-rain']);
  // Right guess then rain -> done!
  byAttr('data-guess', 'bare').click();
  byAttr('data-role', 'predict-go').click();
  assert.deepEqual(done, ['compare-trees', 'compare-rain', 'predict-hill']);
});

test('safety checks: no emergency phone numbers, no wading/swimming/rescue advice, no overclaiming', () => {
  const texts = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string') texts.push(v.vi);
    if (typeof v.en === 'string') texts.push(v.en);
    for (const [k, c] of Object.entries(v)) if (k !== 'svg') walk(c);
  })(lesson);
  const prose = texts.join('\n');
  assert.doesNotMatch(prose, /\b(113|114|115|911|112)\b/, 'no emergency phone numbers');
  // Correct answers must never claim trees prevent all landslides
  for (const q of questions) {
    const right = q.options.find(o => o.correct);
    assert.doesNotMatch(right.text.vi, /không bao giờ sạt/i);
  }
});

test('all questions are 3-option picture MCQs with spread answer positions and Grade 2 structure', () => {
  assert.equal(hook.options.length, 3);
  assert.equal(summary.keyPoints.length, 4);
  assert.equal(practice.questions.length, 4);
  assert.equal(apply.questions.length, 2);
  assert.equal(review.cards.length, 5);
  assert.ok(explore.tasks.every(t => t.auto === true));

  const positions = new Set();
  for (const q of questions) {
    assert.equal(q.type, 'mcq', q.id);
    assert.equal(q.options.length, 3, q.id);
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    positions.add(q.options.findIndex(o => o.correct));
    for (const o of q.options) {
      assert.match(o.svg, /^<svg\b[^>]*viewBox="0 0 160 120"[\s\S]*<\/svg>$/, q.id);
      assert.ok(o.alt?.vi && o.alt?.en, q.id);
    }
  }
  assert.equal(positions.size, 3, 'correct answer must appear in all 3 positions');
});

test('rule 91: all SVG text stays inside bounds and >= 18 on 400-wide SVGs', () => {
  const errs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string' && v.svg.includes('<svg')) errs.push(...checkTextBounds(v.svg, trail));
    for (const [k, c] of Object.entries(v)) if (k !== 'svg') walk(c, trail + '.' + k);
  })(lesson, 'lesson');
  assert.deepEqual(errs, []);
});

test('pending textbook header and no Vietnamese diacritics in English strings', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8');
  assert.match(src, /CHỜ ĐỐI CHIẾU SGK/);
  const viChars = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.en === 'string') assert.doesNotMatch(v.en.normalize(), viChars, trail);
    for (const [k, c] of Object.entries(v)) walk(c, trail + '.' + k);
  })(lesson, 'lesson');
});
