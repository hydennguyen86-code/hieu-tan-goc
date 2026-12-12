/* [Qoder-dot9] s3-states: the water-changer model, the explore tasks and the lesson gates.
 * The lesson is not in lessons/manifest.js yet (the coordinator adds the row at merge time), so this test
 * registers its own manifest row before loading the files, exactly like tests/m3-clock.test.js does. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { load, isPhoto } = require('./helpers');

const ID = 's3-states';
const WIDGET = ID + '/water-changer';
const ROW = {
  id: ID, grade: 3, subject: 'science', owner: 'Qoder-dot9',
  title: { vi: 'Ba thể của nước', en: 'The three states of water' },
  ref: { vi: 'TNXH 3 · Chủ đề Nước và ba thể của nước (tên chủ đề, chưa đối chiếu SGK)', en: 'Nature & Society 3 · Water and its three states' },
  prerequisites: [], related: ['s3-plant-parts']
};

const YOUNG = { chain: 14, text: 20, callout: 32, check: 22, keyPoint: 8 };
const words = (s) => String(s).replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const VI_CHARS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
function plain(v) { return JSON.parse(JSON.stringify(v === undefined ? null : v)); }

const env = load({});
const { KL, run } = env;
if (!KL.nodes[ID]) KL.defineManifest({ version: KL.manifest.version, lessons: KL.manifest.lessons.concat([ROW]) });
run('lessons/' + ID + '/widgets.js');
run('lessons/' + ID + '/lesson.js');

const lesson = KL.lessons[ID];
const steps = lesson.steps;
const model = KL.widgets[WIDGET].model;
const TASK_IDS = plain(steps.explore.tasks.map((t) => t.id));

/* ---------- (a) schema, ids, owner ---------- */
test('lesson registers, is version 3, grade 3, owned by Qoder-dot9, and passes the schema validator', () => {
  assert.ok(lesson, 'the lesson loaded');
  assert.equal(lesson.version, 6);   // 10/12: anh AI; 12/12: nguồn mở đợt 3
  assert.equal(lesson.owner, 'Qoder-dot9');
  assert.equal(KL.nodes[ID].grade, 3);
  assert.equal(KL.nodes[ID].subject, 'science');
  assert.deepEqual(plain(KL.validate.lesson(lesson)), [], 'validate finds nothing: ' + JSON.stringify(plain(KL.validate.lesson(lesson))));
  assert.deepEqual(env.warnings, [], 'no registry warnings');
  assert.deepEqual(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
});

test('question ids are unique and every option or item carries feedback', () => {
  const qs = [
    ...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...steps.practice.questions, ...steps.apply.questions
  ];
  const ids = plain(qs.map((q) => q.id));
  assert.equal(new Set(ids).size, ids.length, 'question ids are unique');
  qs.forEach((q) => {
    (q.options || []).forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ': options need feedback'));
    (q.items || []).forEach((it) => {
      if (q.type === 'classify') assert.ok(it.feedback && it.feedback.vi && it.feedback.en, q.id + ': classify items need feedback');
    });
    if (q.type === 'order') assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en, q.id + ': order needs wrongFeedback');
    assert.ok(q.explain.vi && q.explain.en, q.id + ': explain is bilingual');
  });
  const cards = plain(steps.review.cards.map((c) => c.id));
  assert.equal(new Set(cards).size, cards.length, 'review card ids are unique');
});

/* ---------- (b) multi ---------- */
test('the multi question has 4-5 options, at least two correct and at least one wrong', () => {
  const multis = [
    ...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...steps.practice.questions, ...steps.apply.questions
  ].filter((q) => q.type === 'multi');
  assert.ok(multis.length >= 1, 'the lesson uses a multi question');
  multis.forEach((q) => {
    const good = q.options.filter((o) => o.correct).length;
    assert.ok(q.options.length >= 4 && q.options.length <= 5, q.id + ': multi has 4-5 options');
    assert.ok(good >= 2, q.id + ': needs >= 2 correct, has ' + good);
    assert.ok(good < q.options.length, q.id + ': needs a wrong option');
  });
});

test('practice keeps the qualitative mix: find-error, what-if, at most two compute', () => {
  const kinds = plain(steps.practice.questions.map((q) => q.kind));
  assert.ok(kinds.indexOf('find-error') >= 0, 'has find-error');
  assert.ok(kinds.indexOf('what-if') >= 0, 'has what-if');
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2, 'at most two compute');
  const types = plain(steps.practice.questions.map((q) => q.type));
  assert.ok(types.indexOf('order') >= 0 && types.indexOf('classify') >= 0, 'order and classify are both trained');
});

/* ---------- (c) explore tasks are all reachable ---------- */
test('the five explore tasks belong to the widget and are auto-ticked', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.deepEqual(TASK_IDS, ['ice', 'melt', 'boil', 'lid', 'shape']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true));
});

test('model: a fresh world has no completed task', () => {
  assert.deepEqual(plain(model.tasksDone(model.make())), []);
});

test('model: each task needs its own real change, not a guess', () => {
  let w = model.make();
  assert.deepEqual(plain(model.tasksDone(w)), [], 'starting at 25 °C completes nothing');
  w = model.cool(model.cool(w));
  assert.equal(model.stateAt(w.t), 'solid', 'cooling twice freezes the water');
  assert.deepEqual(plain(model.tasksDone(w)), ['ice']);
  w = model.heat(w);
  assert.equal(model.stateAt(w.t), 'liquid', 'one step up melts it');
  assert.deepEqual(plain(model.tasksDone(w)), ['ice', 'melt']);
  w = model.heat(model.heat(model.heat(model.heat(w))));
  assert.equal(model.stateAt(w.t), 'boiling', 'past 100 °C it boils');
  assert.ok(plain(model.tasksDone(w)).indexOf('boil') >= 0);
  const lidless = w;
  w = model.lid(w);
  assert.ok(plain(model.tasksDone(w)).indexOf('lid') >= 0, 'the lid on boiling water makes drops');
  assert.deepEqual(plain(model.tasksDone(lidless)), ['ice', 'melt', 'boil'], 'no lid yet, no lid task');
});

test('model: the shape task needs the water poured into two other things while it is liquid', () => {
  let w = model.make();
  w = model.pour(w, 'bowl');
  assert.deepEqual(plain(model.tasksDone(w)), [], 'one pour is not enough to see a pattern');
  w = model.pour(w, 'plate');
  assert.deepEqual(plain(model.tasksDone(w)), ['shape']);
  let cold = model.cool(model.cool(model.make()));
  cold = model.pour(cold, 'bowl');
  cold = model.pour(cold, 'plate');
  assert.equal(cold.pours, 0, 'ice keeps its shape, so pouring it proves nothing about liquids');
});

test('model: stateAt and the shape facts match the drawings', () => {
  assert.equal(model.stateAt(-15), 'solid');
  assert.equal(model.stateAt(0), 'mixed', 'at 0 °C ice and water sit together');
  assert.equal(model.stateAt(25), 'liquid');
  assert.equal(model.stateAt(99), 'liquid');
  assert.equal(model.stateAt(100), 'boiling');
  assert.equal(model.keepsShape('solid'), true);
  assert.equal(model.keepsShape('liquid'), false);
  assert.equal(model.keepsShape('boiling'), false);
  assert.equal(model.takesVesselShape('liquid'), true);
  assert.equal(model.takesVesselShape('solid'), false);
  assert.equal(model.spreadsEverywhere('boiling'), true);
  assert.equal(model.spreadsEverywhere('liquid'), false);
});

test('model: every state and every vessel is drawn with exactly 24 water dots', () => {
  ['solid', 'mixed', 'liquid', 'boiling'].forEach((st) => {
    ['cup', 'bowl', 'plate'].forEach((vessel) => {
      assert.equal(plain(model.particles(st, vessel)).length, 24, st + ' in ' + vessel + ' needs 24 dots');
    });
  });
  assert.equal(plain(model.particles('boiling', 'cup', true)).length, 24, 'a covered pot keeps all 24 dots inside');
});

test('model: the drawn scene keeps all 24 dots and stays inside the 400-wide card', () => {
  let w = model.make();
  [w, model.cool(model.cool(w)), model.heat(model.heat(model.heat(w))), model.lid(model.heat(model.heat(model.heat(model.heat(w)))))].forEach((world, i) => {
    const svg = model.scene(world);
    assert.match(svg, /^<svg viewBox="0 0 400 /, 'scene ' + i + ' uses the shared card frame');
    assert.equal((svg.match(/class="pt"/g) || []).length, 24, 'scene ' + i + ' draws 24 particles');
  });
});

/* ---------- (e) + fake-DOM clicks ---------- */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    append(...cs) { cs.forEach((c) => this.appendChild(c)); }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}
function mount() {
  const e = load({});
  e.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => e.run(f));
  const done = [];
  const host = e.ctx.document.createElement('div');
  const inst = e.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(e.warnings, [], 'no widget warnings');
  const role = (r) => findAll(host, (n) => n.getAttribute('data-role') === r)[0];
  return {
    host, done, role,
    text: (r) => role(r).textContent,
    svg: () => findAll(host, (n) => n._html).map((n) => n._html).join(''),
    press: (r, value) => {
      const box = role(r);
      const btn = value === undefined ? box : findAll(box, (n) => n.tag === 'button' && n.getAttribute('data-value') === String(value))[0];
      assert.ok(btn, 'button ' + r + '/' + value + ' exists');
      click(btn);
    },
    chosen: (r) => findAll(role(r), (n) => n.tag === 'button' && n.getAttribute('aria-pressed') === 'true').map((n) => n.getAttribute('data-value'))
  };
}

test('widget: mounting draws a glass of liquid water and ticks nothing', () => {
  const w = mount();
  assert.deepEqual(w.done, [], 'the widget never completes a task by itself');
  assert.match(w.text('readout'), /25 °C/, 'the thermometer starts at room temperature');
  assert.match(w.text('readout'), /Lỏng/, 'and the water is liquid');
  assert.match(w.text('msg'), /Lạnh hơn/, 'the first hint points at the cooler');
  assert.equal((w.svg().match(/class="pt"/g) || []).length, 24, 'the picture holds 24 dots');
});

test('widget: cooling freezes, warming melts, and only the real change ticks the task', () => {
  const w = mount();
  w.press('cool');
  assert.match(w.text('readout'), /Đá tan dần|0 °C/, '0 °C is the melting point');
  w.press('cool');
  assert.deepEqual(w.done, ['ice'], 'the ice task ticks once the water really froze');
  assert.match(w.text('readout'), /Rắn/, 'solid now');
  w.press('heat');
  assert.deepEqual(w.done, ['ice', 'melt'], 'warming it again proves melting');
});

test('widget: the lid task needs boiling water under a lid', () => {
  const w = mount();
  w.press('lid');
  assert.deepEqual(w.done, [], 'a lid on cold water earns nothing');
  assert.ok(!/class="drop"/.test(w.svg()), 'and the lid stays dry while the water is only 25 °C');
  w.press('lid');
  assert.equal(w.role('lid').getAttribute('aria-pressed'), 'false', 'pressing the lid again takes it off');
  for (let i = 0; i < 4; i++) w.press('heat');
  assert.match(w.text('readout'), /100 °C|120 °C/, 'the water boils');
  assert.ok(w.done.indexOf('boil') >= 0, 'boiling task ticked from liquid water');
  const openBoil = (w.svg().match(/class="pt"/g) || []).length;
  assert.equal(openBoil, 24, 'an open boiling pot still holds all 24 dots');
  w.press('lid');
  assert.equal(w.role('lid').getAttribute('aria-pressed'), 'true', 'the lid is on now');
  assert.deepEqual([...new Set(w.done)].sort(), ['boil', 'lid']);
  assert.match(w.svg(), /class="drop"/, 'drops appear on the inside of the lid');
  assert.equal((w.svg().match(/class="pt"/g) || []).length, openBoil, 'covering the pot moves no dot out of the count');
  assert.ok(!/q12,-12 0,-22/.test(w.svg()), 'the steam curls stop once the lid is on');
});

test('widget: pouring into two other things completes the shape task', () => {
  const w = mount();
  w.press('vessel', 'bowl');
  assert.deepEqual(w.done, [], 'one pour is not a pattern yet');
  w.press('vessel', 'plate');
  assert.deepEqual(w.done, ['shape']);
  assert.match(w.text('readout'), /đĩa/, 'the readout names the plate the water now sits in');
});

test('widget: one session of clicks finishes all five explore tasks', () => {
  const w = mount();
  w.press('cool'); w.press('cool');                 // ice
  w.press('heat');                                  // melt
  for (let i = 0; i < 4; i++) w.press('heat');      // boil
  w.press('lid');                                   // lid on steam
  w.press('cool');                                  // back to liquid
  w.press('vessel', 'bowl'); w.press('vessel', 'plate');   // shape
  assert.deepEqual([...new Set(w.done)].sort(), ['boil', 'ice', 'lid', 'melt', 'shape']);
});

test('widget: the reset button redraws the glass but keeps the tasks already earned', () => {
  const w = mount();
  w.press('cool'); w.press('cool');
  assert.deepEqual(w.done, ['ice']);
  w.press('reset');
  assert.match(w.text('readout'), /25 °C/, 'the world is back at room temperature');
  assert.equal((w.svg().match(/class="pt"/g) || []).length, 24, 'the new picture still draws 24 dots');
  assert.deepEqual(w.done, ['ice'], 'a task once earned stays earned');
});

/* ---------- picture counts in the lesson cards ---------- */
const circles = (svg) => (svg.match(/<circle/g) || []).length;
test('the three-state cards really draw the 24 dots their captions promise', () => {
  const chainA = steps.why.blocks[0].items;
  assert.equal(circles(chainA[0].svg), 24, 'the ice card shows 24 dots');
  assert.equal(circles(chainA[1].svg), 72, 'three containers, 24 dots each');
  assert.equal(circles(chainA[2].svg), 24, 'the vapour card shows 24 dots');
  const melt = steps.why.blocks[3].items[0];
  assert.equal(circles(melt.svg), 48, 'the melting card shows 24 dots twice: nothing is lost');
  assert.match(melt.alt.vi, /24 hạt/, 'and the caption says so');
  assert.match(melt.alt.en, /24 dots/, 'in both languages');
});

/* ---------- (d) language gates ---------- */
function walkBi(node, fn) {
  if (Array.isArray(node)) return node.forEach((x) => walkBi(x, fn));
  if (node && typeof node === 'object') {
    Object.keys(node).forEach((k) => {
      if (k === 'en' && typeof node[k] === 'string') fn(node[k], node);
      else walkBi(node[k], fn);
    });
  }
}
test('no English string carries Vietnamese diacritics and no Vietnamese string an English word', () => {
  const bad = [];
  walkBi(lesson, (en) => { if (VI_CHARS.test(en)) bad.push(en); });
  assert.deepEqual(bad, []);
  const viForeign = [];
  walkBi(lesson, (en, pair) => { if (/\b(openness|木板|change|water)\b/.test(pair.vi || '')) viForeign.push(pair.vi); });
  assert.deepEqual(viForeign, [], 'Vietnamese lines stay Vietnamese');
});

test('numbers follow the house style: en has no digit-comma-digit, vi no decimal point', () => {
  const enBad = [], viBad = [];
  walkBi(lesson, (en) => { if (/\d[,\u00a0]\d/.test(en)) enBad.push(en); });
  Object.keys(steps).forEach((k) => JSON.stringify(steps[k], (key, val) => {
    if (key === 'vi' && typeof val === 'string' && /\d\.\d/.test(val)) viBad.push(val);
    return val;
  }));
  assert.deepEqual(enBad, []);
  assert.deepEqual(viBad, []);
});

test('the lesson never writes a number that its picture cannot show', () => {
  assert.match(steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'model')[0].text.vi, /24 hạt/);
  const svg = steps.summary.figure.svg;
  assert.ok(!/24 hạt/.test(svg), 'the summary map is not claimed to hold 24 dots');
});

/* ---------- visual-first (grade 3 limits) ---------- */
test('every chain step, callout, check and key point is a short bilingual picture card', () => {
  steps.why.blocks.forEach((b, i) => {
    if (b.type === 'chain') {
      assert.ok(b.items.length >= 2 && b.items.length <= 6, 'chain ' + i + ' length');
      b.items.forEach((it, k) => {
        assert.ok(it.svg && it.alt && it.text, 'chain ' + i + '/' + k + ' needs { svg, alt, text }');
        assert.ok(it.alt.vi && it.alt.en && it.text.vi && it.text.en, 'chain ' + i + '/' + k + ' is bilingual');
        assert.ok(words(it.text.vi) <= YOUNG.chain, 'chain ' + i + '/' + k + ' too long (' + words(it.text.vi) + '): ' + it.text.vi);
      });
    }
    if (b.type === 'text') assert.ok(words(b.text.vi) <= YOUNG.text, 'text too long: ' + b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= YOUNG.callout, 'callout too long (' + words(b.text.vi) + '): ' + b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= YOUNG.check, 'check prompt too long: ' + b.question.prompt.vi);
  });
  assert.ok(steps.why.blocks.length >= 3 && steps.why.blocks.length <= 14);
  assert.ok(steps.why.blocks.filter((b) => b.type === 'chain').length === 2, 'two chains: what differs, what happens at home');
  const kp = steps.summary.keyPoints;
  assert.ok(kp.length >= 3 && kp.length <= 6);
  kp.forEach((k) => {
    assert.ok(k.svg && k.alt && k.text, 'key point needs svg, alt and text');
    assert.ok(words(k.text.vi) <= YOUNG.keyPoint, 'key point too long (' + words(k.text.vi) + '): ' + k.text.vi);
  });
  assert.match(steps.summary.figure.svg, /^<svg viewBox="0 0 400 \d+"/, 'the summary map is a drawn picture');
});

test('the warning callout covers adults, the boiling lid, glass and warm water only', () => {
  const warn = steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(warn.length, 1, 'exactly one warning callout');
  const t = warn[0].text;
  assert.match(t.vi, /người lớn/);
  assert.match(t.vi, /thuỷ tinh/);
  assert.match(t.vi, /nước ấm/);
  assert.match(t.en, /adult/);
  assert.match(t.en, /glass/);
  assert.match(t.en, /warm water/);
  assert.ok(!/sôi\b/.test(t.vi) || /đừng|không/i.test(t.vi), 'boiling is only ever mentioned as something to avoid alone');
  assert.match(steps.apply.mission.vi, /người lớn/, 'the at-home mission also asks for an adult');
});

test('the two misconception callouts fix the two ideas this lesson must kill', () => {
  const myths = steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.equal(myths.length, 2, 'two misconceptions');
  assert.match(myths[0].text.vi, /giọt/, 'the white cloud is drops, not vapour');
  assert.match(myths[1].text.vi, /bay hơi/, 'drying water leaves as vapour, it is not destroyed');
});

test('the correct option is not usually the longest one', () => {
  const qs = [
    ...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...steps.practice.questions, ...steps.apply.questions
  ];
  let n = 0, longest = 0;
  const hits = [];
  qs.forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3) return;
    const good = q.options.filter((o) => o.correct);
    if (good.length !== 1) return;
    n++;
    const len = q.options.map((o) => o.text.vi.length);
    const c = q.options.findIndex((o) => o.correct);
    const max = Math.max(...len);
    if (len[c] === max && len.filter((l) => l === max).length === 1) { longest++; hits.push(q.id); }
  });
  assert.ok(n >= 4, 'enough single-answer mcq to judge (' + n + ')');
  assert.ok(longest / n <= 0.4, 'correct option is the unique longest in ' + longest + '/' + n + ': ' + hits.join(', '));
});

test('videos are search links only, never invented watch URLs', () => {
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'search');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/results\?search_query=/);
    assert.ok(!/youtube\.com\/watch/.test(v.url));
  });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

/* ---------- letter size floor ---------- */
function textSizes(svg) {
  const vi = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map((m) => Number(m[1]));
  const plainText = [...svg.matchAll(/<text(?![^>]*class=)[^>]*font-size="(\d+)"/g)].map((m) => Number(m[1]));
  return vi.concat(plainText);
}
function everyFigureSvg() {
  const out = [];
  const add = (f, where) => { if (f && typeof f.svg === 'string') out.push([where, f.svg]); };
  add(steps.hook.figure, 'hook');
  steps.why.blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, k) => add(it, 'why ' + i + '/' + k));
    if (b.type === 'check') add(b.question, 'check ' + b.question.id);
    if (b.type === 'figure') add(b, 'why ' + i);
  });
  add(steps.summary.figure, 'summary map');
  steps.summary.keyPoints.forEach((k, i) => add(k, 'key point ' + i));
  add(steps.apply.figure, 'apply');
  steps.practice.questions.concat(steps.apply.questions).forEach((q) => add(q.figure, 'question ' + q.id));
  steps.review.cards.forEach((c) => add(c.figure, 'card ' + c.id));
  return out;
}
test('every Vietnamese label in a 400-wide card is size 22 or bigger', () => {
  const figs = everyFigureSvg();
  assert.ok(figs.length >= 8, 'the lesson really draws picture cards (' + figs.length + ')');
  figs.forEach(([where, svg]) => {
    assert.match(svg, /viewBox="0 0 400 /, where + ' uses the 400-wide frame');
    textSizes(svg).forEach((s) => assert.ok(s >= 22, where + ' has a label at size ' + s));
  });
});

test('the lesson and widget sources never declare a small font size (no size: 10-21)', () => {
  ['lesson.js', 'widgets.js'].forEach((f) => {
    const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, f), 'utf8');
    assert.ok(!/size:\s*(?:1\d|2[01])\b/.test(src), f + ' declares a size below 22');
  });
});

test('SVG figures stay free of scripts, event handlers and outside links', () => {
  everyFigureSvg().forEach(([where, svg]) => {
    if (isPhoto(svg)) return;
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(svg), where + ' is plain SVG');
  });
});

test('the lesson says where it sits (extension, Khoa học 4) and nothing claims a textbook match', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src, /Khoa học 4 \(KNTT\) Bài 2/);
  assert.ok(!/khớp SGK/gi.test(src), 'no "matches the textbook" claim');
  assert.ok(!/^[^]*KHÔNG\b/.test(src), 'no ALL-CAPS emphasis in Vietnamese text');
});

test('model: open-pot water never goes above 100 °C', () => {
  let w = model.make();
  for (let i = 0; i < 10; i++) w = model.heat(w);
  assert.equal(w.t, 100);
  assert.equal(model.stateAt(w.t), 'boiling');
});

/* Đợt nguồn mở 3 (tự soạn; TN&XH 3 không có bài này, nội dung theo Khoa học 4 Kết nối tri thức, Bài 2):
 * s3-st-whatif-sun-shade (bước 5, đổi dữ kiện so với p-cup: đậy/hở thành nắng/râm) và s3-st-apply-ice-tray (bước 6). */
test('nguồn mở đợt 3: sun vs shade and the ice tray; the pictures only ask', () => {
  const P = steps.practice.questions, A = steps.apply.questions;
  const sun = P.find((x) => x.id === 's3-st-whatif-sun-shade');
  const tray = A.find((x) => x.id === 's3-st-apply-ice-tray');
  assert.ok(sun && sun.kind === 'what-if');
  assert.ok(tray && tray.kind === 'real-world');
  assert.equal(P.indexOf(sun), P.findIndex((x) => x.id === 'p-count') + 1);
  assert.equal(A.indexOf(tray), A.findIndex((x) => x.id === 'a-leaf') + 1);
  assert.ok(P.length >= 4 && P.length <= 8);
  assert.ok(A.filter((x) => x.type !== 'open').length <= 5 && A[A.length - 1].type === 'open');
  const right = (qn) => qn.options.filter((o) => o.correct);
  assert.equal(right(sun).length, 1); assert.equal(right(sun)[0].text.vi, 'Cốc ngoài nắng');
  assert.equal(right(tray).length, 1); assert.equal(right(tray)[0].text.vi, 'Thành đá rắn, giữ hình ô khay');
  assert.doesNotMatch(tray.prompt.vi + tray.explain.vi, /đóng băng/, 'the lesson says "đóng đá"');
  [sun, tray].forEach((qn) => {
    assert.ok(words(qn.prompt.vi) <= 22, qn.id);
    qn.options.forEach((o) => { assert.ok(words(o.text.vi) <= 10, o.text.vi); assert.ok(words(o.feedback.vi) <= 25, o.feedback.vi); });
    assert.doesNotMatch(qn.prompt.en + qn.explain.en + qn.options.map((o) => o.text.en + o.feedback.en).join(' ') + qn.figure.alt.en, VI_CHARS);
    [...qn.figure.svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
      if (/class="en"/.test(t[1])) return;
      assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, qn.id + ' ' + t[0]);
    });
    assert.match(qn.figure.svg, />\?</);
  });
  /* sun/shade: two cups, both water tops at the same height (no answer drawn) */
  const s = sun.figure.svg;
  const levels = [...s.matchAll(/class="level" x1="[\d.]+" y1="([\d.]+)"/g)].map((m) => +m[1]);
  assert.equal(levels.length, 2); assert.equal(levels[0], levels[1], 'equal starting levels');
  assert.match(s, /class="sun"/); assert.match(s, /class="tree"/);
  assert.match(s, />Ngoài nắng</); assert.match(s, />Trong râm</);
  /* tray: exactly 6 cells of liquid water, nothing frozen, "Qua đêm" on the arrow */
  const t = tray.figure.svg;
  assert.equal((t.match(/class="cell"/g) || []).length, 6);
  assert.equal((t.match(/class="water"/g) || []).length, 6);
  assert.match(t, />Qua đêm</);
  assert.doesNotMatch(t, /Đá|đá|ice|Ice|class="ice/, 'no ice drawn or named');
});
