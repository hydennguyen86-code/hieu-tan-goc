'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function loadLessonEnv() {
  const ctx = {
    window: null,
    globalThis: null,
    KL: {
      lessons: {},
      widgets: {},
      models: {},
      registerLesson(l) { this.lessons[l.id] = l; },
      registerWidget(id, fn) { this.widgets[id] = fn; },
      i18n: {
        plain(b) { return typeof b === 'string' ? b : (b && (b.vi || b.en)) || ''; },
        strip(s) { return String(s || ''); },
        node(b) { return { nodeType: 3, textContent: typeof b === 'string' ? b : (b && b.vi) || '' }; }
      }
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  ctx.document = {
    createElementNS(ns, tag) {
      const attrs = {};
      const children = [];
      return {
        tagName: tag,
        attrs,
        children,
        style: {},
        setAttribute(k, v) { attrs[k] = String(v); },
        getAttribute(k) { return attrs[k]; },
        appendChild(c) { children.push(c); return c; }
      };
    }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/svg.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/p7-eratosthenes/widgets.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/p7-eratosthenes/lesson.js'), 'utf8'), ctx);
  return ctx;
}

function makeFakeDoc() {
  function makeEl(tag) {
    const attrs = {};
    const listeners = {};
    const children = [];
    const cls = new Set();
    return {
      tagName: tag,
      attrs,
      children,
      style: {},
      disabled: false,
      value: '',
      _html: '',
      set innerHTML(v) { this._html = String(v); if (!v) this.children.length = 0; },
      get innerHTML() { return this._html; },
      set className(v) { cls.clear(); String(v).split(/\s+/).filter(Boolean).forEach((c) => cls.add(c)); },
      get className() { return Array.from(cls).join(' '); },
      classList: { toggle(c, f) { if (f) cls.add(c); else cls.delete(c); } },
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return attrs[k]; },
      appendChild(c) { if (c && c.nodeType === 3) { this.textContent = (this.textContent || '') + c.textContent; } children.push(c); return c; },
      addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      dispatch(ev) { (listeners[ev] || []).forEach((fn) => fn({ target: this })); }
    };
  }
  return {
    createElement: makeEl,
    createElementNS(ns, tag) { return makeEl(tag); }
  };
}

function walkElements(node, out) {
  out.push(node);
  (node.children || []).forEach((c) => walkElements(c, out));
  return out;
}

function assertHorizontalRays(svg, label) {
  const re = /<line[^>]*x1="([\d.]+)"[^>]*y1="([\d.]+)"[^>]*x2="([\d.]+)"[^>]*y2="([\d.]+)"[^>]*data-(?:sun-)?ray=/g;
  let m, count = 0;
  while ((m = re.exec(svg)) !== null) {
    count++;
    assert.equal(parseFloat(m[2]), parseFloat(m[4]), `${label}: sun ray must be strictly horizontal (parallel)`);
  }
  assert.ok(count >= 2, `${label}: expected >= 2 parallel sun rays`);
}

test('p7-eratosthenes: pure model checks 7.2 deg -> 40000 km, 18 deg -> 20 wedges, no 7.2 preset, Rule 60 no-leak', () => {
  const ctx = loadLessonEnv();
  const M = ctx.KL.models['p7-eratosthenes/eratosthenes-lab'];
  assert.ok(M, 'model registered');
  assert.ok(!M.PRESETS.includes(7.2), 'Rule 52: 7.2 preset removed so p1 is not leaked');
  assert.ok(!M.PRESETS.includes(10), 'Rule 74: 10 preset replaced by 12 so p4 is not duplicated');
  assert.ok(M.PRESETS.includes(12));

  const e72 = M.computeFromAngle(7.2);
  assert.equal(e72.wedges, 50);
  assert.equal(e72.distKm, 800);
  assert.equal(e72.circKm, 40000);

  const e9 = M.computeFromAngle(9);
  assert.equal(e9.distKm, 1000);

  const st = M.createModel();
  const wrong = M.submitGuess(st, 10);
  assert.equal(wrong.correct, false);
  assert.ok(!/\b20\b/.test(wrong.msg.vi), 'Rule 60: wrong guess must not leak 20');

  const right = M.submitGuess(st, 20);
  assert.equal(right.correct, true);
  assert.equal(M.getTaskStates(st)['predict-wedges'], true);
  assert.equal(M.getTaskStates(st)['drag-angle'], false);

  M.setAngle(st, 12);
  M.setAngle(st, 24);
  assert.equal(M.getTaskStates(st)['drag-angle'], true);
});

test('p7-eratosthenes: widget never leaks C ≈ 40 000, uses 12 deg preset, draws Z-arcs and strictly horizontal rays', () => {
  const ctx = loadLessonEnv();
  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  const done = {};
  ctx.KL.widgets['p7-eratosthenes/eratosthenes-lab'](host, { onTask(id, ok) { done[id] = ok; } });

  const all = walkElements(host, []);
  const btn20 = all.find((e) => e.tagName === 'button' && e.getAttribute('data-guess') === '20');
  const p12 = all.find((e) => e.tagName === 'button' && e.getAttribute('data-angle') === '12');
  const p24 = all.find((e) => e.tagName === 'button' && e.getAttribute('data-angle') === '24');
  const stats = all.filter((e) => e.className === 'wk-msg').pop();

  assert.equal(p12.disabled, true);
  assert.ok(!/40\s*000/.test(stats.textContent || ''), 'Rule 52: C ≈ 40 000 never leaked');

  btn20.dispatch('click');
  assert.equal(p12.disabled, false);
  assert.equal(done['predict-wedges'], true);
  assert.ok(!/40\s*000/.test(stats.textContent || ''), 'Rule 52: C ≈ 40 000 stays hidden after Step 1 so p1 is not leaked');

  p12.dispatch('click');
  p24.dispatch('click');
  assert.equal(done['drag-angle'], true);

  const svgWrap = all.find((e) => e.className === 'wk-svg-wrap');
  const svgHtml = svgWrap.children[0].innerHTML;
  assertHorizontalRays(svgHtml, 'widget');
  assert.ok(svgHtml.includes('data-z-arc="O"') && svgHtml.includes('data-z-arc="B"'), 'Z-pair arcs rendered');
});

test('p7-eratosthenes: Rule 75 figConnect draws exact 10 deg angle, Vinh 18.7 -> 2.3 deg, arithmetic & checked videos', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['p7-eratosthenes'];
  assert.ok(L);

  const connectSvg = L.steps.practice.questions.find((x) => x.id === 'p7er-p4').figure.svg;
  assertHorizontalRays(L.steps.hook.figure.svg, 'hook');
  assertHorizontalRays(L.steps.why.blocks[0].items[0].svg, 'why-0');
  assertHorizontalRays(connectSvg, 'connect');

  /* Rule 75: verify drawn angle of stick B in figConnect is ≈ 10 deg */
  const mB = connectSvg.match(/<line[^>]*x1="([\d.]+)"[^>]*y1="([\d.]+)"[^>]*x2="([\d.]+)"[^>]*y2="([\d.]+)"[^>]*data-connect-stick="B"/);
  assert.ok(mB, 'figConnect must tag stick B with data-connect-stick="B"');
  const dx = parseFloat(mB[1]) - parseFloat(mB[3]);
  const dy = parseFloat(mB[2]) - parseFloat(mB[4]);
  const deg = Math.atan2(dy, dx) * 180 / Math.PI;
  assert.ok(Math.abs(deg - 10) < 0.5, `figConnect stick B drawn at ${deg.toFixed(2)}° instead of ~10°`);

  /* Check Vinh latitude updated to 18.7° -> 2.3° */
  const a1 = L.steps.apply.questions.find((x) => x.id === 'p7er-a1');
  assert.ok(a1.prompt.vi.includes('18,7°') && a1.options[0].text.vi.includes('2,3°'));
  assert.ok(a1.prompt.en.includes('18.7°') && a1.options[0].text.en.includes('2.3°'));
  assert.equal(Math.round((21 - 18.7) * 10) / 10, 2.3);

  const p1 = L.steps.practice.questions.find((x) => x.id === 'p7er-p1');
  const p2 = L.steps.practice.questions.find((x) => x.id === 'p7er-p2');
  assert.ok(!p1.prompt.vi.includes('= 50'), 'Rule 52: p1 must not leak 360/7.2 = 50');
  assert.equal(p1.answer, Math.round(800 * (360 / 7.2)));
  assert.equal(p2.answer, Math.round(40000 * (9 / 360)));

  assert.ok(L.videos.every((v) => v.kind === 'search' || (v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url))));
});

test('p7-eratosthenes: Rule 77 phone-real font size >= 17.5 in why figures and widget SVG', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['p7-eratosthenes'];
  function checkRealSize(svgStr, label) {
    const vb = svgStr.match(/viewBox="0 0 ([\d.]+)/);
    assert.ok(vb, `${label}: missing viewBox`);
    const vbW = Number(vb[1]);
    const tRe = /<text\b([^>]*)>([^<]+)<\/text>/g;
    let tm;
    while ((tm = tRe.exec(svgStr))) {
      if (/class="[^"]*\ben\b/.test(tm[1])) continue;
      const fs = Number((tm[1].match(/\bfont-size="([\d.-]+)"/) || [])[1] || 0);
      assert.ok((fs * 340) / vbW >= 17.5, `${label}: real px ${(fs * 340 / vbW).toFixed(2)} < 17.5 on "${tm[2]}"`);
    }
  }
  L.steps.why.blocks[0].items.forEach((it, i) => checkRealSize(it.svg, 'why-' + i));

  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  ctx.KL.widgets['p7-eratosthenes/eratosthenes-lab'](host, { onTask() {} });
  const all = walkElements(host, []);
  const svgWrap = all.find((e) => e.className === 'wk-svg-wrap');
  const svgEl = svgWrap.children[0];
  const vbW = Number(svgEl.attrs.viewBox.split(/\s+/)[2]);
  const tRe = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let tm;
  while ((tm = tRe.exec(svgEl.innerHTML))) {
    if (/class="[^"]*\ben\b/.test(tm[1])) continue;
    const fs = Number((tm[1].match(/\bfont-size="([\d.-]+)"/) || [])[1] || 0);
    assert.ok((fs * 340) / vbW >= 17.5, `widget: real px ${(fs * 340 / vbW).toFixed(2)} < 17.5 on "${tm[2]}"`);
  }
});
