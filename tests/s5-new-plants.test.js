/* s5-new-plants.test.js — Unit tests for s5-new-plants widget, model & lesson SVG. */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 's5-new-plants';

function makeDoc() {
  function El(tag) {
    this.tag = tag;
    this.attrs = {};
    this.children = [];
    this.className = '';
    this.own = '';
    this.html = '';
    this.parentNode = null;
    this.style = { cssText: '' };
    this.onclick = null;
  }
  El.prototype = {
    get textContent() { return this.own + this.children.map(c => c.textContent).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() { return this.html; },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute(k, v) {
      this.attrs[k] = String(v);
      if (k === 'class') this.className = String(v);
    },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    appendChild(c) {
      if (c.tag === '#frag') { c.children.slice().forEach(ch => this.appendChild(ch)); return c; }
      this.children.push(c);
      c.parentNode = this;
      return c;
    },
    all(pred, out) {
      out = out || [];
      if (pred(this)) out.push(this);
      this.children.forEach(c => c.all(pred, out));
      return out;
    },
    matches(sel) {
      if (sel.startsWith('.')) return this.className.split(/\s+/).includes(sel.slice(1));
      const m = sel.match(/^\[([^=\]]+)="([^"]*)"\]$/);
      if (m) return this.getAttribute(m[1]) === m[2];
      return this.tag.toLowerCase() === sel.toLowerCase();
    },
    querySelectorAll(sel) { return this.all(e => e.matches(sel)); },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  };
  return {
    createElement: t => new El(t),
    createElementNS: (_, t) => new El(t),
    createTextNode: s => { const n = new El('#text'); n.own = String(s); return n; },
    createDocumentFragment: () => new El('#frag'),
    head: new El('head'),
    body: new El('body'),
    documentElement: new El('html')
  };
}

function boot() {
  const env = load({ lessons: [ID] });
  const KL = env.KL;
  const document = makeDoc();
  env.ctx.document = document;
  env.run('js/i18n.js');
  env.run('js/svg.js');
  const origEl = KL.svg.el;
  KL.svg.el = function (tag, attrs, children) {
    if (children !== undefined && !Array.isArray(children)) {
      throw new TypeError('KL.svg.el: third argument must be an array');
    }
    return origEl.call(KL.svg, tag, attrs, children);
  };
  delete KL.widgets['s5-new-plants/garden'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return {
    document,
    KL,
    widget: KL.widgets['s5-new-plants/garden'],
    lesson: JSON.parse(JSON.stringify(KL.lessons[ID]))
  };
}

describe('s5-new-plants', () => {
  it('PLANTS has 8 plants and grow accepts both parts for rau-muong and khoai-lang', () => {
    const { widget } = boot();
    const { PLANTS, grow } = widget.model;
    assert.equal(PLANTS.length, 8);
    assert.equal(grow('dau-xanh', 'hat').ok, true);
    assert.equal(grow('dau-xanh', 'la').ok, false);
    assert.equal(grow('khoai-tay', 'cu').ok, true);
    assert.equal(grow('mia', 'than').ok, true);
    assert.equal(grow('la-bong', 'la').ok, true);
    assert.equal(grow('rau-muong', 'hat').ok, true);
    assert.equal(grow('rau-muong', 'than').ok, true);
    assert.equal(grow('khoai-lang', 'cu').ok, true);
    assert.equal(grow('khoai-lang', 'than').ok, true);
  });

  it('the picture shows only the part that was picked, and says so when a plant has no such part', () => {
    const { widget } = boot();
    const { PLANTS, PARTS, grow, renderGardenSvg } = widget.model;
    for (const p of PLANTS) {
      const seen = PARTS.map((x) => {
        const res = grow(p.id, x.id);
        assert.equal(res.ok, res.stage === 'sprout');
        if (x.id === 'cu') assert.equal(res.stage, p.parts.includes('cu') ? 'sprout' : 'none', p.id);
        const g = renderGardenSvg(p.id, x.id, res.stage).querySelector('.obj-plant');
        assert.equal(g.children.length === 1, res.stage === 'none', p.id + ' ' + x.id);
        return JSON.stringify(g.children.map((c) => c.attrs));
      });
      assert.equal(new Set(seen).size, 4, p.id + ' vẽ bốn bộ phận khác nhau');
      assert.equal(renderGardenSvg(p.id, null, 'ready').querySelector('.obj-plant').children.length, 1);
    }
  });

  it('sprout model grows damp dish best and keeps dry/flooded stunted', () => {
    const { widget } = boot();
    const { sprout } = widget.model;
    const d4 = sprout('damp', 4);
    const dry4 = sprout('dry', 4);
    const fl4 = sprout('flood', 4);
    assert.equal(d4.healthy, true);
    assert.ok(d4.shootLen > 0 && d4.rootLen > 0);
    assert.equal(dry4.shootLen, 0);
    assert.equal(fl4.shootLen, 0);
  });

  it('mounts with real ctx shape, unique data-role >= 44px, and completes all 3 tasks via ctx.done', () => {
    const { document, widget } = boot();
    const host = document.createElement('div');
    const done = [];
    const ctx = {
      lessonId: ID,
      props: {},
      done: id => done.push(id),
      grade: 5,
      lang: 'vi',
      onLang: () => {}
    };
    widget(host, ctx);

    const checkButtons = () => {
      const btns = host.querySelectorAll('button');
      const roles = new Set();
      for (const b of btns) {
        const r = b.getAttribute('data-role');
        assert.ok(r, 'every button needs data-role');
        assert.ok(!roles.has(r), `duplicate data-role ${r}`);
        roles.add(r);
        assert.ok(b.style.cssText.includes('min-height:44px'), `button ${r} >= 44px`);
      }
    };

    checkButtons();
    host.querySelector('[data-role="grow-btn"]').onclick();
    assert.deepEqual(done, [], 'nothing grows before a part is picked');
    for (const p of ['dau-xanh', 'ngo']) {
      for (const r of ['plant-' + p, 'part-hat', 'grow-btn']) host.querySelector(`[data-role="${r}"]`).onclick();
    }
    assert.ok(done.includes('t-seed'));

    host.querySelector('[data-role="plant-khoai-tay"]').onclick();
    host.querySelector('[data-role="part-cu"]').onclick();
    host.querySelector('[data-role="grow-btn"]').onclick();

    host.querySelector('[data-role="plant-la-bong"]').onclick();
    host.querySelector('[data-role="part-la"]').onclick();
    host.querySelector('[data-role="grow-btn"]').onclick();
    assert.ok(done.includes('t-other'));

    host.querySelector('[data-role="tab-predict"]').onclick();
    checkButtons();
    host.querySelector('[data-role="pred-dry"]').onclick();
    for (let i = 0; i < 4; i++) host.querySelector('[data-role="day-next"]').onclick();
    assert.ok(done.includes('t-predict'), 'wrong guess still completes predict task after viewing 4 days');
    assert.equal(host.querySelectorAll('.obj-dish').length, 3);
  });

  it('lesson countable SVGs match expected counts', () => {
    const { lesson } = boot();
    assert.equal((lesson.steps.hook.figure.svg.match(/class="obj-bud"/g) || []).length, 2);
    assert.equal((lesson.steps.why.blocks[0].items[1].svg.match(/class="obj-cond"/g) || []).length, 3);
    assert.equal((lesson.steps.practice.questions[0].figure.svg.match(/class="obj-row"/g) || []).length, 4);
    assert.equal((lesson.steps.practice.questions[2].figure.svg.match(/class="obj-node"/g) || []).length, 2);
  });
});
