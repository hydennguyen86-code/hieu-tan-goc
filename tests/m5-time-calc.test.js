/* Pure model, widget interaction, proportional strip checks, box-fit checks and answers for m5-time-calc (Toán 5). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m5-time-calc'] });
const widgetFactory = KL.widgets['m5-time-calc/time-strip'];
const M = widgetFactory.model;
const lesson = KL.lessons['m5-time-calc'];
const steps = lesson.steps;
const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const checkOf = (id) => whyChecks.find((q) => q.id === id);
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);

/* ---------- pure model ---------- */
test('time-strip model calculates time multiplication, division, and day-hour conversion accurately', () => {
  // Hook: 1 h 20 min x 3 = 4 h
  const hRes = M.mulTime(1, 20, 3);
  assert.deepEqual({ ...hRes }, { rawH: 3, rawM: 60, carryHours: 1, h: 4, m: 0, totalMin: 240 });

  // Chain 1: 1 h 35 min x 2 = 3 h 10 min; 2 min 40 s x 2 = 5 min 20 s
  const c1m = M.mulTime(1, 35, 2);
  assert.equal(c1m.h, 3);
  assert.equal(c1m.m, 10);
  const sRes = M.mulMinSec(2, 40, 2);
  assert.deepEqual({ ...sRes }, { h: 0, m: 5, s: 20, totalSec: 320 });

  // Chain 2: 5 h 24 min : 4 = 1 h 21 min (1 h left = 60 min -> 84 min)
  const c2d = M.divTime(5, 24, 4);
  assert.equal(c2d.qH, 1);
  assert.equal(c2d.remHours, 1);
  assert.equal(c2d.remToMin, 60);
  assert.equal(c2d.poolMin, 84);
  assert.equal(c2d.qM, 21);

  // Questions math
  assert.equal(M.mulTime(1, 45, 3).h, 5);
  assert.equal(M.mulTime(1, 45, 3).m, 15);
  assert.equal(M.divTime(5, 30, 3).qH, 1);
  assert.equal(M.divTime(5, 30, 3).qM, 50);
  assert.equal(M.mulTime(2, 15, 4).h, 9);
  assert.equal(M.mulTime(2, 15, 4).m, 0);
  assert.deepEqual({ ...M.toDaysHours(18 * 3) }, { days: 2, hours: 6 });

  const p3d = M.divTime(11, 16, 4); // treat min:s identically to h:min (both base 60)
  assert.equal(p3d.qH, 2);
  assert.equal(p3d.qM, 49);

  const p4m = M.mulMinSec(38, 45, 2);
  assert.deepEqual({ ...p4m }, { h: 1, m: 17, s: 30, totalSec: 4650 });

  const p5d = M.divTime(7, 40, 4);
  assert.equal(p5d.qH, 1);
  assert.equal(p5d.remHours, 3);
  assert.equal(p5d.poolMin, 220);
  assert.equal(p5d.qM, 55);

  // a1: Plan A vs Plan B
  const planA = M.mulTime(1, 26, 5);
  const planB = M.mulTime(1, 44, 4);
  assert.equal(planA.h, 7); assert.equal(planA.m, 10);
  assert.equal(planB.h, 6); assert.equal(planB.m, 56);
  assert.ok(planA.totalMin > 420 && planB.totalMin < 420);

  // a2: 5 h 50 min x 6 = 35 h = 1 day 11 h
  const a2m = M.mulTime(5, 50, 6);
  assert.equal(a2m.h, 35); assert.equal(a2m.m, 0);
  assert.deepEqual({ ...M.toDaysHours(a2m.h) }, { days: 1, hours: 11 });

  // a3: 3 h 15 min : 5 = 39 min
  const a3d = M.divTime(3, 15, 5);
  assert.equal(a3d.qH, 0); assert.equal(a3d.qM, 39);
  assert.equal(42 - a3d.qM, 3);
});

/* ---------- widget runtime test (real API surface, ctx = { done }) ---------- */
function makeMockDom() {
  class Node {
    constructor(tag) {
      this.tagName = String(tag || 'div').toLowerCase();
      this.attrs = {};
      this.children = [];
      this.listeners = {};
      this.style = {};
      this._text = '';
      this._html = '';
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) { this.children.push(c); return c; }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; }
    get firstChild() { return this.children[0] || null; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this._html = String(v); }
    get innerHTML() { return this._html; }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    click() { (this.listeners.click || []).forEach((fn) => fn({ preventDefault() {} })); }
    findAll(pred, acc) {
      acc = acc || [];
      if (pred(this)) acc.push(this);
      this.children.forEach((c) => { if (c && c.findAll) c.findAll(pred, acc); });
      return acc;
    }
  }
  return {
    doc: {
      head: new Node('head'),
      createElement: (t) => new Node(t),
      createElementNS: (_ns, t) => new Node(t),
      createTextNode: (s) => { const n = new Node('#text'); n._text = String(s); return n; },
      createDocumentFragment: () => new Node('#frag'),
      getElementById: () => null
    }
  };
}

test('time-strip widget completes explore tasks in <= 3 clicks and draws proportional blocks', () => {
  const { doc } = makeMockDom();
  const prevUi = KL.ui, prevCreate = KL.svg.create, prevNode = KL.i18n.node;
  const host = doc.createElement('div');
  const doneIds = [];

  KL.i18n.node = (bi) => {
    const el = doc.createElement('span');
    el._text = typeof bi === 'string' ? bi : bi.vi;
    return el;
  };
  KL.svg.create = (w, h) => {
    const s = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    return s;
  };
  KL.ui = {
    addStyle() {},
    bi: (bi) => KL.i18n.node(bi),
    clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; },
    h(spec, attrs, children) {
      const el = doc.createElement(spec.split('.')[0] || 'div');
      if (attrs) Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v == null || v === false) return;
        if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v);
      });
      (Array.isArray(children) ? children : children ? [children] : []).forEach((c) => { if (c) el.appendChild(c); });
      return el;
    }
  };

  try {
    const inst = widgetFactory(host, { done: (id) => { if (!doneIds.includes(id)) doneIds.push(id); } });
    assert.equal(typeof inst.destroy, 'function');
    const svgEl = host.findAll((n) => n.tagName === 'svg')[0];
    const btn = (attr, val) => host.findAll((n) => n.tagName === 'button' && n.getAttribute(attr) === String(val))[0];

    // Default: 15 min x 2 = 30 min -> 2 equal blocks of 45 px (in 120-min scale: 15/120*360 = 45)
    assert.deepEqual(doneIds, []);
    const w0 = [...svgEl.innerHTML.matchAll(/class="time-block"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
    assert.deepEqual(w0, [45, 45]);

    // 1 click: factor = 5 -> 15 min x 5 = 75 min = 1 h 15 min -> triggers t-mul-carry
    btn('data-factor', 5).click();
    assert.deepEqual(doneIds, ['t-mul-carry']);
    const wMul = [...svgEl.innerHTML.matchAll(/class="time-block"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
    assert.equal(wMul.length, 5);
    assert.ok(wMul.every((w) => w === 45));
    assert.ok(svgEl.innerHTML.includes('class="carry-band"'));

    // 2 clicks: switch to Divide (default 6 h : 2 = 3 h, no remH), then click divisor 4 -> 1 h 30 min (remH = 2) -> t-div-rem
    btn('data-mode', 'div').click();
    assert.deepEqual(doneIds, ['t-mul-carry']);
    btn('data-div', 4).click();
    assert.deepEqual(doneIds, ['t-mul-carry', 't-div-rem']);
    const wDiv = [...svgEl.innerHTML.matchAll(/class="div-block"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
    assert.deepEqual(wDiv, [90, 90, 90, 90]); // 360 / 4 = 90 px each
    assert.ok(svgEl.innerHTML.includes('class="rem-band"'));
  } finally {
    KL.ui = prevUi;
    KL.svg.create = prevCreate;
    KL.i18n.node = prevNode;
  }

  assert.deepEqual([...doneIds].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});

/* ---------- SVG proportionality, viewBox and font sizes ---------- */
test('all lesson SVG figures have exact bar proportions and readable font sizes >= 22', () => {
  const chains = steps.why.blocks.filter((b) => b.type === 'chain');

  // Hook: 3 equal bars of 80 px
  const hookW = [...steps.hook.figure.svg.matchAll(/class="hook-bar"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(hookW, [80, 80, 80]);

  // Chain 1 item 0: 1 h = 90 px, 35 min = 52.5 px (exact ratio 60 : 35 = 90 : 52.5)
  const mh = [...chains[0].items[0].svg.matchAll(/class="mul-h"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
  const mm = [...chains[0].items[0].svg.matchAll(/class="mul-m"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(mh, [90, 90]);
  assert.deepEqual(mm, [52.5, 52.5]);
  assert.equal(mh[0] / mm[0], 60 / 35);

  // Chain 1 item 1: 60 min (216 px) vs 10 min (36 px) -> exact 6:1 ratio
  const c60 = Number(chains[0].items[1].svg.match(/class="carry-60"[^>]*\swidth="([\d.]+)"/)[1]);
  const c10 = Number(chains[0].items[1].svg.match(/class="carry-10"[^>]*\swidth="([\d.]+)"/)[1]);
  assert.deepEqual([c60, c10], [216, 36]);
  assert.equal(c60 / c10, 6);

  // Chain 2 item 0: 4 equal hour blocks + 1 leftover block all 54 px
  const dh = [...chains[1].items[0].svg.matchAll(/class="dh-blk"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
  const dr = Number(chains[1].items[0].svg.match(/class="dh-rem"[^>]*\swidth="([\d.]+)"/)[1]);
  assert.deepEqual(dh, [54, 54, 54, 54]);
  assert.equal(dr, 54);

  // Chain 2 item 2: 4 equal minute parts of 82 px
  const dm = [...chains[1].items[2].svg.matchAll(/class="dm-part"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(dm, [82, 82, 82, 82]);

  // Connect figure: 2 equal bars of 155 px
  const connW = [...practiceOf('m5tc-p4').figure.svg.matchAll(/class="conn-bar"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(connW, [155, 155]);

  // ViewBox width 400 and all non-en text font-size >= 22
  const svgs = [];
  (function walk(o) {
    if (o && typeof o === 'object') {
      for (const [k, v] of Object.entries(o)) {
        if (k === 'svg' && typeof v === 'string') svgs.push(v);
        else walk(v);
      }
    }
  })(lesson);
  assert.ok(svgs.length >= 10);
  for (const svg of svgs) {
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vb && Number(vb[1]) === 400, 'viewBox width = 400');
    for (const m of svg.matchAll(/<text([^>]*)>/g)) {
      if (/class="en"/.test(m[1])) continue;
      const fs = m[1].match(/font-size="([\d.]+)"/);
      assert.ok(fs && Number(fs[1]) >= 22, 'VI/number font-size >= 22: ' + m[0]);
    }
  }
});

/* ---------- verify every answer and lesson metadata ---------- */
test('every question answer matches independent calculation and lesson structure is complete', () => {
  assert.equal(steps.hook.answer, 2);
  assert.ok(checkOf('m5tc-c1').options.find((o) => o.correct).text.vi === '5 giờ 15 phút');
  assert.ok(checkOf('m5tc-c2').options.find((o) => o.correct).text.vi === '1 giờ 50 phút');
  assert.ok(practiceOf('m5tc-p1').options.find((o) => o.correct).text.vi.includes('2,15'));
  assert.ok(practiceOf('m5tc-p2').options.find((o) => o.correct).text.vi === '2 ngày 6 giờ');
  assert.equal(practiceOf('m5tc-p3').answer, 49);
  assert.equal(practiceOf('m5tc-p4').kind, 'connect');
  assert.ok(practiceOf('m5tc-p4').options.find((o) => o.correct).text.vi === '1 giờ 17 phút 30 giây');
  assert.equal(practiceOf('m5tc-p5').type, 'order');
  assert.equal(practiceOf('m5tc-p5').items.length, 4);
  assert.ok(applyOf('m5tc-a1').options.find((o) => o.correct).text.vi.includes('6 giờ 56 phút'));
  assert.equal(applyOf('m5tc-a2').answer, 11);
  assert.ok(applyOf('m5tc-a3').options.find((o) => o.correct).text.vi.includes('39 phút'));

  const allQs = [...whyChecks, ...steps.practice.questions, ...steps.apply.questions];
  assert.equal(allQs.length, 10);
  assert.equal(new Set(allQs.map((q) => q.id)).size, 10);
  assert.ok(allQs.every((q) => q.type !== 'open'));

  // Rules 17 & 93: neither uniquely longest nor uniquely shortest > 1/3 in VI or EN
  const mcqs = allQs.filter((q) => q.type === 'mcq');
  for (const lang of ['vi', 'en']) {
    let nLong = 0, nShort = 0;
    for (const q of mcqs) {
      const lens = q.options.map((o) => o.text[lang].length);
      const ci = q.options.findIndex((o) => o.correct);
      const mx = Math.max(...lens), mn = Math.min(...lens);
      if (lens[ci] === mx && lens.filter((l) => l === mx).length === 1) nLong++;
      if (lens[ci] === mn && lens.filter((l) => l === mn).length === 1) nShort++;
    }
    assert.ok(nLong / mcqs.length <= 1 / 3 + 1e-9, `${lang}: longest ${nLong}/${mcqs.length}`);
    assert.ok(nShort / mcqs.length <= 1 / 3 + 1e-9, `${lang}: shortest ${nShort}/${mcqs.length}`);
  }

  // Rule 92: no lesson IDs in learner-facing text
  const visible = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') { visible.push(o.vi, o.en); return; }
    for (const [k, v] of Object.entries(o)) {
      if (k === 'lesson' || k === 'id' || k === 'widget' || k === 'url') continue;
      if (k === 'svg' && typeof v === 'string') visible.push(v.replace(/<[^>]+>/g, ' '));
      else walk(v);
    }
  })(steps);
  for (const txt of visible) {
    assert.ok(!/\b[a-z]\d-[a-z0-9-]+\b/.test(txt), 'Rule 92: lesson ID leaked: ' + txt.slice(0, 120));
  }

  const linked = steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-museum-visit') && linked.includes('p6-time'));

  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'm5-time-calc', 'widgets.js'), 'utf8');
  const ticked = [...new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((m) => m[1]))].sort();
  assert.deepEqual(ticked, [...steps.explore.tasks.map((t) => t.id)].sort());
});
