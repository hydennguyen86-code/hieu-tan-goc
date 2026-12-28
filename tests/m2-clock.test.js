'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 'm2-clock';
const { KL } = load({ lessons: [id] });
const widgetFn = KL.widgets[id + '/hands'];
const model = widgetFn.model;
const lesson = KL.lessons[id];
const { hook, explore, why, summary, practice, apply, review } = lesson.steps;
const checks = why.blocks.filter(b => b.type === 'check').map(b => b.question);
const questions = [...checks, ...practice.questions, ...apply.questions];
const byId = new Map(questions.map(q => [q.id, q]));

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

function degFromLine(x1, y1, x2, y2) {
  const rad = Math.atan2(y2 - y1, x2 - x1);
  return ((rad * 180 / Math.PI) + 90 + 360) % 360;
}

function angleDiff(a, b) {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

test('schema validator passes with zero errors', () => {
  assert.equal(lesson.version, 1);
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
});

test('pure model angles, readings, and 24-hour conversions are exact', () => {
  assert.deepEqual({ ...model.angles(12, 0) }, { hour: 0, minute: 0 });
  assert.deepEqual({ ...model.angles(3, 0) }, { hour: 90, minute: 0 });
  assert.deepEqual({ ...model.angles(4, 30) }, { hour: 135, minute: 180 });
  assert.deepEqual({ ...model.angles(10, 15) }, { hour: 307.5, minute: 90 });
  assert.deepEqual({ ...model.angles(8, 30) }, { hour: 255, minute: 180 });
  assert.deepEqual({ ...model.angles(9, 30) }, { hour: 285, minute: 180 });

  assert.equal(model.readVi(2, 0), '2 giờ');
  assert.equal(model.readVi(2, 15), '2 giờ 15 phút');
  assert.equal(model.readVi(9, 30), '9 giờ 30 phút');
  assert.equal(model.readEn(2, 0), "2 o'clock");
  assert.equal(model.readEn(2, 15), 'Quarter past 2');
  assert.equal(model.readEn(9, 30), 'Half past 9');

  assert.equal(model.to24(2, 'afternoon'), 14);
  assert.equal(model.to24(3, 'afternoon'), 15);
  assert.equal(model.to24(5, 'afternoon'), 17);
  assert.equal(model.to24(7, 'morning'), 7);
  assert.equal(model.to24(12, 'noon'), 12);
});

test('every clock SVG in lesson.js has all 12 numbers and mathematically exact hand angles', () => {
  let clockCount = 0;
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string' && v.svg.includes('class="kl-clock"')) {
      const clocks = v.svg.match(/<g class="kl-clock">[\s\S]*?<\/g>/g) || [];
      for (const clk of clocks) {
        clockCount++;
        // Check all 12 numbers present
        for (let n = 1; n <= 12; n++) {
          assert.ok(clk.includes('>' + n + '</text>'), `${trail}: missing clock number ${n}`);
        }
        // Check hand angles and distinct length/width
        const hourLine = clk.match(/<line[^>]*data-hand="hour"[^>]*>/);
        const minLine = clk.match(/<line[^>]*data-hand="minute"[^>]*>/);
        assert.ok(hourLine && minLine, `${trail}: clock missing hour or minute hand`);
        const h = Number(attr(hourLine[0], 'data-clock-h'));
        const m = Number(attr(hourLine[0], 'data-clock-m'));
        const expected = model.angles(h, m);

        const hx1 = Number(attr(hourLine[0], 'x1')), hy1 = Number(attr(hourLine[0], 'y1'));
        const hx2 = Number(attr(hourLine[0], 'x2')), hy2 = Number(attr(hourLine[0], 'y2'));
        const mx1 = Number(attr(minLine[0], 'x1')), my1 = Number(attr(minLine[0], 'y1'));
        const mx2 = Number(attr(minLine[0], 'x2')), my2 = Number(attr(minLine[0], 'y2'));

        const hDeg = degFromLine(hx1, hy1, hx2, hy2);
        const mDeg = degFromLine(mx1, my1, mx2, my2);
        assert.ok(angleDiff(hDeg, expected.hour) < 1, `${trail}: hour angle ${hDeg.toFixed(1)} vs ${expected.hour}`);
        assert.ok(angleDiff(mDeg, expected.minute) < 1, `${trail}: minute angle ${mDeg.toFixed(1)} vs ${expected.minute}`);

        const hLen = Math.hypot(hx2 - hx1, hy2 - hy1);
        const mLen = Math.hypot(mx2 - mx1, my2 - my1);
        const hW = Number(attr(hourLine[0], 'stroke-width'));
        const mW = Number(attr(minLine[0], 'stroke-width'));
        assert.ok(mLen > hLen * 1.25, `${trail}: minute hand must be clearly longer than hour hand`);
        assert.ok(hW > mW * 1.3, `${trail}: hour hand must be clearly thicker than minute hand`);
      }
    }
    for (const [k, c] of Object.entries(v)) if (k !== 'svg') walk(c, trail + '.' + k);
  })(lesson, 'lesson');
  assert.ok(clockCount >= 10, `expected >= 10 clock drawings, found ${clockCount}`);
});

test('widget DOM interaction completes all 3 explore tasks only on right actions and hides hands before predict reveal', () => {
  const dom = makeFakeDom();
  const { KL: kl2, ctx: vmCtx } = load({ lessons: [id] });
  dom.attach(kl2, vmCtx);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/hands'](host, { done: t => { if (!done.includes(t)) done.push(t); } });
  assert.deepEqual(done, [], 'nothing done initially');

  const byAttr = (k, v) => dom.findAll(host, e => e.getAttribute && e.getAttribute(k) === v)[0];
  const svg = byAttr('data-role', 'ck-svg');

  // Task 1: set 2:15 (starts at 1:00). Wrong time first: 1:30 -> not done
  byAttr('data-min', '30').click();
  assert.deepEqual(done, []);
  byAttr('data-role', 'hour-inc').click(); // 2:30 -> not done
  assert.deepEqual(done, []);
  byAttr('data-min', '15').click(); // 2:15 -> done!
  assert.deepEqual(done, ['set-clock']);

  // Task 2: predict tab -> before reveal, SVG must NOT contain hands
  byAttr('data-tab', 'predict').click();
  assert.ok(!svg.innerHTML.includes('data-hand="hour"'), 'predict mode must hide hands before reveal');
  // Click show without guessing -> still hidden, not done
  byAttr('data-role', 'predict-show').click();
  assert.deepEqual(done, ['set-clock']);
  assert.ok(!svg.innerHTML.includes('data-hand="hour"'));
  // Wrong guess then show -> reveals hands, NOT done
  byAttr('data-guess', 'on9').click();
  byAttr('data-role', 'predict-show').click();
  assert.ok(svg.innerHTML.includes('data-hand="hour"'));
  assert.deepEqual(done, ['set-clock']);
  // Right guess then show -> done!
  byAttr('data-guess', 'between').click();
  byAttr('data-role', 'predict-show').click();
  assert.deepEqual(done, ['set-clock', 'predict-half']);

  // Task 3: afternoon 3 p.m. = 15 hours
  byAttr('data-tab', 'afternoon').click();
  byAttr('data-val', '13').click(); // wrong
  assert.deepEqual(done, ['set-clock', 'predict-half']);
  byAttr('data-val', '15').click(); // right
  assert.deepEqual(done, ['set-clock', 'predict-half', 'match-24h']);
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
