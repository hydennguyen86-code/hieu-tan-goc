/* Pure model, widget interaction, coordinate scale checks and answers for m5-map-scale (Toán 5, Tỉ lệ bản đồ). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m5-map-scale'] });
const widgetFactory = KL.widgets['m5-map-scale/scale-map'];
const M = widgetFactory.model;
const lesson = KL.lessons['m5-map-scale'];
const steps = lesson.steps;
const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const checkOf = (id) => whyChecks.find((q) => q.id === id);
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);

/* ---------- pure model ---------- */
test('map-scale model computes exact ground/map conversions and formats decimals in VI and EN', () => {
  assert.equal(M.realCm(2, 50000), 100000);
  assert.equal(M.realMeters(2, 50000), 1000);
  assert.equal(M.realKm(2, 50000), 1);

  assert.equal(M.realKm(8, 25000), 2);
  assert.equal(M.realMeters(4, 20000), 800);
  assert.equal(M.realMeters(2, 6000), 120);

  assert.equal(M.mapCmFromMeters(180, 4000), 4.5);
  assert.equal(M.scaleDenom(3, 90), 3000);
  assert.equal(M.mapCmFromMeters(9000, 30000), 30);
  assert.equal(M.realKm(26, 30000), 7.8);
  assert.equal(M.fitsPaper(5), true);
  assert.equal(M.fitsPaper(12), false);

  // widget trips
  assert.equal(M.mapCmFromMeters(400, 2000), 20);
  assert.equal(M.fitsPaper(20), false);
  assert.equal(M.mapCmFromMeters(400, 5000), 8);
  assert.equal(M.fitsPaper(8), true);
  assert.equal(M.segPx(8), 240);

  assert.equal(M.mapCmFromMeters(1500, 25000), 6);
  assert.equal(M.segPx(6), 180);

  assert.equal(M.mapCmFromMeters(160, 2000), 8);
  assert.equal(M.mapCmFromMeters(160, 5000), 3.2);

  // VI comma, EN dot
  assert.equal(M.fmtVi(3.5), '3,5');
  assert.equal(M.fmtEn(3.5), '3.5');
  assert.equal(M.fmtVi(25000), '25 000');
  assert.equal(M.fmtEn(25000), '25 000');
});

/* ---------- widget runtime test with real API surface and ctx = { done } ---------- */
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

test('scale-map widget completes all explore tasks via clicks and draws segments to exact pixel scale', () => {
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

  function segLengthPx(svgHtml) {
    const m = svgHtml.match(/<line[^>]*class="map-seg"[^>]*>/)[0];
    const x1 = Number(m.match(/x1="([\d.]+)"/)[1]);
    const x2 = Number(m.match(/x2="([\d.]+)"/)[1]);
    return +(x2 - x1).toFixed(2);
  }

  try {
    const inst = widgetFactory(host, { done: (id) => { if (!doneIds.includes(id)) doneIds.push(id); } });
    assert.equal(typeof inst.destroy, 'function');
    const scaleBtn = (sc) => host.findAll((n) => n.tagName === 'button' && n.getAttribute('data-scale') === String(sc))[0];
    const tripBtn = (id) => host.findAll((n) => n.tagName === 'button' && n.getAttribute('data-trip') === id)[0];
    const svgEl = host.findAll((n) => n.tagName === 'svg')[0];

    // Default: stadium (400 m) at 1 : 2 000 -> overflows 10 cm paper
    assert.deepEqual(doneIds, []);
    assert.ok(svgEl.innerHTML.includes('class="overflow-mark"'));

    // 1 click: switch scale to 1 : 5 000 -> 8 cm = 240 px -> t-fit-stadium
    scaleBtn(5000).click();
    assert.deepEqual(doneIds, ['t-fit-stadium']);
    assert.equal(segLengthPx(svgEl.innerHTML), 8 * M.PX_PER_CM);

    // 2 clicks: select museum (1 500 m) then 1 : 25 000 -> 6 cm = 180 px -> t-fit-museum
    tripBtn('museum').click();
    assert.ok(svgEl.innerHTML.includes('class="overflow-mark"'));
    scaleBtn(25000).click();
    assert.deepEqual(doneIds, ['t-fit-stadium', 't-fit-museum']);
    assert.equal(segLengthPx(svgEl.innerHTML), 6 * M.PX_PER_CM);

    // 2 clicks: select park (160 m) then 1 : 2 000 -> 8 cm = 240 px -> t-detail-park
    tripBtn('park').click();
    scaleBtn(2000).click();
    assert.deepEqual(doneIds, ['t-fit-stadium', 't-fit-museum', 't-detail-park']);
    assert.equal(segLengthPx(svgEl.innerHTML), 8 * M.PX_PER_CM);
  } finally {
    KL.ui = prevUi;
    KL.svg.create = prevCreate;
    KL.i18n.node = prevNode;
  }

  assert.deepEqual([...doneIds].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});

/* ---------- SVG scale proportionality, route coordinates and font sizes ---------- */
test('all lesson figures draw exact scaled bar/route lengths and readable font sizes', () => {
  const chains = steps.why.blocks.filter((b) => b.type === 'chain');
  // chain 1 bars share exact 40 px = 1 cm scale: 1 cm = 40, 2 cm = 80, 4 cm = 160
  const w1 = Number(chains[0].items[0].svg.match(/class="cm-bar-1"[^>]*\swidth="(\d+)"/)[1]);
  const w2 = Number(chains[0].items[1].svg.match(/class="cm-bar-2"[^>]*\swidth="(\d+)"/)[1]);
  const w4 = Number(chains[0].items[2].svg.match(/class="cm-bar-4"[^>]*\swidth="(\d+)"/)[1]);
  assert.deepEqual([w1, w2, w4], [40, 80, 160]);
  assert.equal(w2 / w1, 2);
  assert.equal(w4 / w1, 4);

  // chain 2 scale bar: 4 equal segments of width 72, and picScaleZoom bars 80 px (2 cm) vs 40 px (1 cm)
  const sbWidths = [...chains[1].items[0].svg.matchAll(/class="sb-seg"[^>]*\swidth="(\d+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(sbWidths, [72, 72, 72, 72]);
  const z2 = Number(chains[1].items[1].svg.match(/class="zoom-bar-2"[^>]*\swidth="(\d+)"/)[1]);
  const z1 = Number(chains[1].items[1].svg.match(/class="zoom-bar-1"[^>]*\swidth="(\d+)"/)[1]);
  assert.deepEqual([z2, z1], [80, 40]);
  assert.equal(z2 / z1, 2);

  // check 2 scale bar: 3 equal segments of width 90
  const sb350 = [...checkOf('m5sc-c2').figure.svg.matchAll(/class="sb350-seg"[^>]*\swidth="(\d+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(sb350, [90, 90, 90]);

  // p4 connect routes: computed from exact <line> coordinates at 40 px = 1 cm
  function sumRoutePx(svg, cls) {
    let total = 0;
    const re = new RegExp('<line[^>]*class="' + cls + '"[^>]*>', 'g');
    for (const m of svg.matchAll(re)) {
      const tag = m[0];
      const num = (a) => Number(tag.match(new RegExp(a + '="([-\\d.]+)"'))[1]);
      total += Math.hypot(num('x2') - num('x1'), num('y2') - num('y1'));
    }
    return total;
  }
  const connSvg = practiceOf('m5sc-p4').figure.svg;
  assert.equal(sumRoutePx(connSvg, 'route-blue') / 40, 7, 'blue route = 7 cm');
  assert.equal(sumRoutePx(connSvg, 'route-orange') / 40, 9, 'orange route = 9 cm');

  // summary hub has 4 quadrant cards
  assert.equal((steps.summary.figure.svg.match(/class="hub-card"/g) || []).length, 4);

  // viewBox width 400 and VI/number font-size >= 22 everywhere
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
      const fsMatch = m[1].match(/font-size="([\d.]+)"/);
      assert.ok(fsMatch && Number(fsMatch[1]) >= 22, 'VI/number font-size >= 22: ' + m[0]);
    }
  }
});

/* ---------- verify every answer from pure model ---------- */
test('every answer matches independent calculations and lesson structure is valid', () => {
  assert.equal(steps.hook.answer, 0);

  assert.equal(M.realKm(2, 50000), 1);
  assert.ok(checkOf('m5sc-c1').options.find((o) => o.correct).text.vi.startsWith('1 km'));

  assert.equal(checkOf('m5sc-c2').answer, 350 * 4);
  assert.equal(checkOf('m5sc-c2').answer, 1400);

  assert.equal(M.realMeters(4, 20000), 800);
  assert.ok(practiceOf('m5sc-p1').options.find((o) => o.correct).text.vi.includes('nhân 4'));

  assert.equal(M.scaleDenom(3, 90), 3000);
  assert.ok(practiceOf('m5sc-p2').options.find((o) => o.correct).text.vi.includes('1 : 3 000'));

  assert.equal(practiceOf('m5sc-p3').answer, M.mapCmFromMeters(180, 4000));
  assert.equal(practiceOf('m5sc-p3').answer, 4.5);

  assert.equal(practiceOf('m5sc-p4').kind, 'connect');
  assert.equal(M.realMeters(9 - 7, 6000), 120);
  assert.ok(practiceOf('m5sc-p4').options.find((o) => o.correct).text.vi.startsWith('120 m'));

  assert.ok(applyOf('m5sc-a1').options.find((o) => o.correct).text.vi.includes('sợi chỉ'));

  assert.equal(M.mapCmFromMeters(9000, 30000), 30);
  assert.ok(M.mapCmFromMeters(9000, 30000) > 26);
  assert.ok(applyOf('m5sc-a2').options.find((o) => o.correct).text.vi.includes('30 cm'));

  assert.equal(applyOf('m5sc-a3').type, 'classify');
  assert.equal(applyOf('m5sc-a3').items.length, 4);

  // a4: 8 cm at 1 : 25 000 = 2 km -> cycling 2 * 5 = 10 min <= 15 min
  const distKm = M.realKm(8, 25000);
  assert.equal(distKm, 2);
  assert.equal(distKm * 5, 10);
  assert.equal(distKm * 15, 30);
  assert.ok(applyOf('m5sc-a4').options.find((o) => o.correct).text.vi.includes('2 km'));

  const allQs = [...whyChecks, ...steps.practice.questions, ...steps.apply.questions];
  assert.equal(allQs.length, 10);
  assert.equal(new Set(allQs.map((q) => q.id)).size, 10);
  assert.ok(allQs.every((q) => q.type !== 'open'));

  const linked = steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('m5-decimals') && linked.includes('m3-km') && linked.includes('s3-school-route'));

  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'm5-map-scale', 'widgets.js'), 'utf8');
  const ticked = [...new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((m) => m[1]))].sort();
  assert.deepEqual(ticked, [...steps.explore.tasks.map((t) => t.id)].sort());
});
