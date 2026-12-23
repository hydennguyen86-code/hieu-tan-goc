/* [Qoder-dot9] s3-materials: model of the material-box widget + the lesson gates for this lesson.
 * The lesson is not in lessons/manifest.js yet (the coordinator adds the row at merge time), so this test
 * registers its own manifest row before loading the files, exactly like tests/m3-clock.test.js does. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { load, isPhoto } = require('./helpers');

const ID = 's3-materials';
const WIDGET = ID + '/material-box';
const ROW = {
  id: ID, grade: 3, subject: 'science', owner: 'Qoder-dot9',
  title: { vi: 'Một số vật liệu phổ biến', en: 'Common materials' },
  ref: { vi: 'TNXH 3 · Chủ đề Vật liệu (tên chủ đề, chưa đối chiếu SGK)', en: 'Nature & Society 3 · Materials topic' },
  prerequisites: [], related: ['s3-circulation']
};

/* ---------- limits from tests/visual-first.test.js (grade 3 / YOUNG) ---------- */
const YOUNG = { chain: 14, text: 20, callout: 32, check: 22, keyPoint: 8 };
const words = (s) => String(s).replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const VI_CHARS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

const env = load({});
const { KL, run } = env;
if (!KL.nodes[ID]) KL.defineManifest({ version: KL.manifest.version, lessons: KL.manifest.lessons.concat([ROW]) });
run('lessons/' + ID + '/widgets.js');
run('lessons/' + ID + '/lesson.js');

const lesson = KL.lessons[ID];
const steps = lesson.steps;
const model = KL.widgets[WIDGET].model;
const TASK_IDS = steps.explore.tasks.map((t) => t.id);

/* ---------- (a) schema, ids, owner ---------- */
test('lesson registers, is version 3, grade 3, owned by Qoder-dot9, and passes the schema validator', () => {
  assert.ok(lesson, 'the lesson loaded');
  assert.equal(lesson.version, 8);   // 10/12: anh AI; 12/12: nguồn mở đợt 3; NC-NEON-09
  assert.equal(lesson.owner, 'Qoder-dot9');
  assert.equal(KL.nodes[ID].grade, 3);
  assert.equal(KL.nodes[ID].subject, 'science');
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.deepEqual(env.warnings, [], 'no registry warnings');
  assert.deepEqual(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
});

test('question ids are unique and every wrong option carries feedback', () => {
  const qs = [
    ...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...steps.practice.questions, ...steps.apply.questions
  ];
  const ids = qs.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'question ids are unique');
  qs.forEach((q) => {
    (q.options || []).forEach((o) => {
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ': every option needs feedback');
    });
    assert.ok(q.explain.vi && q.explain.en, q.id + ': explain is bilingual');
  });
  const cards = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(cards).size, cards.length, 'review card ids are unique');
});

/* ---------- (b) multi questions ---------- */
test('the multi question has at least two correct options and at least one wrong one', () => {
  const multis = [
    ...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...steps.practice.questions, ...steps.apply.questions
  ].filter((q) => q.type === 'multi');
  assert.ok(multis.length >= 1, 'the lesson uses at least one multi question');
  multis.forEach((q) => {
    const good = q.options.filter((o) => o.correct).length;
    assert.ok(good >= 2, q.id + ': needs >= 2 correct, has ' + good);
    assert.ok(good < q.options.length, q.id + ': needs at least one wrong option');
    assert.ok(q.options.length >= 4 && q.options.length <= 5, q.id + ': multi has 4-5 options');
  });
});

/* ---------- (c) explore tasks are all reachable ---------- */
/* Values built inside the vm have that context's prototypes, so they are copied out before comparing. */
function plain(v) { return JSON.parse(JSON.stringify(v === undefined ? null : v)); }

test('the explore tasks are the four tests and every one is auto-ticked', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.deepEqual(plain(TASK_IDS), ['push', 'look', 'drop', 'warm']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true));
});

test('model: tasksDone is empty at the start and fires each task only after its samples were tested', () => {
  assert.deepEqual(plain(model.tasksDone({})), []);
  assert.deepEqual(plain(model.tasksDone({ push: { wood: true } })), [], 'one sample is not enough');
  assert.deepEqual(plain(model.tasksDone({ push: { wood: true, rubber: true } })), ['push']);
  assert.deepEqual(plain(model.tasksDone({ look: { glass: true, wood: true } })), ['look']);
  assert.deepEqual(plain(model.tasksDone({ warm: { metal: true, wood: true } })), ['warm']);
  const six = {};
  model.ITEMS.forEach((it) => { six[it.key] = true; });
  assert.deepEqual(plain(model.tasksDone({ drop: six })), ['drop']);
  assert.deepEqual(plain(model.tasksDone({ drop: { wood: true, metal: true } })), [], 'five samples still missing');
});

test('model: every explore task is completed by one real run of the four tests', () => {
  const picked = {};
  const mark = (t, i) => { picked[t] = picked[t] || {}; picked[t][i] = true; };
  mark('push', 'wood'); mark('push', 'rubber');
  mark('look', 'glass'); mark('look', 'wood');
  model.ITEMS.forEach((it) => mark('drop', it.key));
  mark('warm', 'metal'); mark('warm', 'wood');
  assert.deepEqual(plain(model.tasksDone(picked)).sort(), ['drop', 'look', 'push', 'warm']);
});

test('model: the four properties of the six samples agree with what a parent can redo at home', () => {
  assert.equal(model.hard('wood'), 'hard');
  assert.equal(model.hard('metal'), 'hard');
  assert.equal(model.hard('plastic'), 'hard');
  assert.equal(model.hard('glass'), 'hard');
  assert.equal(model.hard('paper'), 'soft');
  assert.equal(model.hard('rubber'), 'soft');
  assert.equal(model.clears('glass'), true, 'glass is the one clear sample');
  ['wood', 'plastic', 'metal', 'paper', 'rubber'].forEach((k) => assert.equal(model.clears(k), false, k));
  assert.deepEqual(['wood', 'plastic', 'paper', 'rubber'].filter((k) => model.floats(k)), ['wood', 'plastic', 'paper', 'rubber']);
  assert.deepEqual(['metal', 'glass'].filter((k) => model.floats(k)), [], 'metal and glass sink');
  assert.deepEqual(plain(model.ITEMS).map((it) => it.key).filter((k) => model.heatsFast(k)), ['metal']);
  assert.deepEqual(plain(model.tally(plain(model.ITEMS).map((it) => it.key))), { float: 4, sink: 2 });
});

test('model: run() returns a bilingual result for every sample and every test', () => {
  model.ITEMS.forEach((it) => {
    model.TESTS.forEach((t) => {
      const r = model.run(it.key, t.key);
      assert.ok(r.res.vi && r.res.en, it.key + '/' + t.key + ' result is bilingual');
      assert.ok(r.why.vi && r.why.en, it.key + '/' + t.key + ' reason is bilingual');
      assert.equal(typeof r.ok, 'boolean');
    });
  });
});

/* ---------- picture counts ---------- */
test('the float card draws exactly four samples above the water line and two below it', () => {
  const svg = steps.why.blocks[0].items[2].svg;
  const line = /<line x1="46" y1="(\d+)"/.exec(svg);
  assert.ok(line, 'the tank shows its water line');
  const surface = Number(line[1]);
  const ys = [...svg.matchAll(/translate\((\d+) (\d+)\)/g)].map((m) => Number(m[2]));
  assert.equal(ys.length, 6, 'six samples are drawn');
  assert.equal(ys.filter((y) => y <= surface).length, 4, 'four float');
  assert.equal(ys.filter((y) => y > surface).length, 2, 'two sink');
});

/* ---------- (e) + fake-DOM clicks ---------- */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.attrs.class = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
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
function walk(node, fn) { fn(node); (node.children || []).forEach((c) => walk(c, fn)); }
function findAll(root, pred) { const out = []; walk(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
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
    text: (r) => role(r).textContent.replace(/ /g, ' '),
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

test('widget: nothing is ticked or revealed before the child presses anything', () => {
  const w = mount();
  assert.deepEqual(w.done, [], 'the widget does not complete a task on its own');
  assert.deepEqual(w.chosen('test'), ['push']);
  assert.deepEqual(w.chosen('item'), ['wood']);
  assert.match(w.text('out'), /Chọn mẫu rồi bấm/, 'the result stays hidden until a run');
  assert.doesNotMatch(w.text('out'), /Cứng, bấm không lún/, 'no answer is spoiled before the test');
  assert.match(w.text('tally'), /Chưa thả mẫu nào vào nước/);
});

test('widget: pressing "Thử mẫu này" runs the test, writes the result and ticks the tasks', () => {
  const w = mount();
  w.press('run');
  assert.deepEqual(w.done, [], 'one sample is not the whole push test');
  assert.match(w.text('out'), /muỗng gỗ: Cứng, bấm không lún/);
  assert.match(w.text('out'), /wooden spoon: Hard: no dent/);
  w.press('item', 'rubber');
  assert.doesNotMatch(w.text('out'), /quả bóng cao su/, 'a fresh sample shows no result yet');
  w.press('run');
  assert.deepEqual(w.done, ['push'], 'wood + rubber completes the press task');
  assert.match(w.text('out'), /quả bóng cao su: Mềm, bấm thì lún/);
});

test('widget: the water test counts four floats and two sinks once all six samples are dropped', () => {
  const w = mount();
  w.press('test', 'drop');
  model.ITEMS.forEach((it) => { w.press('item', it.key); w.press('run'); });
  assert.deepEqual(w.done, ['drop']);
  assert.match(w.text('tally'), /Đã thả 6 mẫu vào nước: 4 mẫu nổi, 2 mẫu chìm/);
  assert.match(w.text('tally'), /Dropped 6 samples in water: 4 float, 2 sink/);
});

test('widget: the warm-water test says metal warms fast and wood stays cool', () => {
  const w = mount();
  w.press('test', 'warm');
  w.press('item', 'metal'); w.press('run');
  assert.match(w.text('out'), /thìa inox: Ấm lên nhanh, dẫn nhiệt tốt/);
  w.press('item', 'wood'); w.press('run');
  assert.deepEqual(w.done, ['warm']);
  assert.match(w.text('out'), /muỗng gỗ: Chậm ấm, dẫn nhiệt kém/);
});

test('widget: the light test shows the letter A through glass only', () => {
  const w = mount();
  w.press('test', 'look');
  w.press('item', 'glass'); w.press('run');
  assert.match(w.text('out'), /viên bi kính: Nhìn xuyên qua được/);
  const seenGlass = w.svg();
  w.press('item', 'wood'); w.press('run');
  assert.match(w.text('out'), /muỗng gỗ: Không nhìn xuyên qua được/);
  const seenWood = w.svg();
  assert.match(seenGlass, /fill-opacity="0.3"/, 'the glass swatch is translucent');
  assert.doesNotMatch(seenWood, /rect x="126" y="102"[^/]*fill-opacity="0.3"/, 'the wood swatch is opaque');
});

test('widget: all four explore tasks can be finished with real clicks', () => {
  const w = mount();
  w.press('run');                                                 // push: the wooden spoon
  w.press('item', 'rubber'); w.press('run');                       // push: the rubber ball
  w.press('test', 'look');
  w.press('item', 'glass'); w.press('run');
  w.press('item', 'wood'); w.press('run');                          // look: glass + wood
  w.press('test', 'drop');
  plain(model.ITEMS).forEach((it) => { w.press('item', it.key); w.press('run'); });   // drop: all six
  w.press('test', 'warm');
  w.press('item', 'metal'); w.press('run');
  w.press('item', 'wood'); w.press('run');                          // warm: metal + wood
  assert.deepEqual([...new Set(w.done)].sort(), ['drop', 'look', 'push', 'warm']);
});

test('widget: the reset button clears the board but a task already earned stays earned', () => {
  const w = mount();
  w.press('run');
  w.press('item', 'rubber'); w.press('run');
  assert.deepEqual(w.done, ['push']);
  w.press('reset');
  assert.match(w.text('tally'), /Chưa thả mẫu nào vào nước/, 'the water board is empty again');
  assert.match(w.text('out'), /Chọn mẫu rồi bấm/, 'the result line goes back to the prompt');
  assert.deepEqual(w.done, ['push'], 'a task once earned stays earned');
});

/* ---------- (d) language gates ---------- */
function walkBi(node, fn, key) {
  if (Array.isArray(node)) return node.forEach((x) => walkBi(x, fn));
  if (node && typeof node === 'object') {
    Object.keys(node).forEach((k) => {
      if (k === 'en' && typeof node[k] === 'string') fn(node[k], node);
      else walkBi(node[k], fn, k);
    });
  }
}
test('no English string carries Vietnamese diacritics', () => {
  const bad = [];
  walkBi(lesson, (en) => { if (VI_CHARS.test(en)) bad.push(en); });
  assert.deepEqual(bad, []);
});

test('English strings follow English number style: no digit-comma-digit, no Vietnamese thousand grouping', () => {
  const bad = [];
  walkBi(lesson, (en) => { if (/\d[,\u00a0]\d/.test(en)) bad.push(en); });
  assert.deepEqual(bad, [], 'en never uses a comma or space inside a number');
  const viBad = [];
  Object.keys(steps).forEach((k) => JSON.stringify(steps[k], (key, val) => {
    if (key === 'vi' && typeof val === 'string' && /\d\.\d/.test(val)) viBad.push(val);
    return val;
  }));
  assert.deepEqual(viBad, [], 'vi never writes a decimal with a dot');
});

test('every figure is a picture card with { svg, alt, text } and stays inside the grade 3 word limits', () => {
  steps.why.blocks.forEach((b) => {
    if (b.type === 'chain') {
      assert.ok(b.items.length >= 2 && b.items.length <= 6);
      b.items.forEach((it, i) => {
        assert.ok(it.svg && it.alt && it.text, 'chain item ' + i + ' needs svg, alt and text');
        assert.ok(it.alt.vi && it.alt.en && it.text.vi && it.text.en, 'chain item ' + i + ' is bilingual');
        assert.ok(words(it.text.vi) <= YOUNG.chain, 'chain item too long (' + words(it.text.vi) + '): ' + it.text.vi);
      });
    }
    if (b.type === 'text') assert.ok(words(b.text.vi) <= YOUNG.text, 'text block too long: ' + b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= YOUNG.callout, 'callout too long (' + words(b.text.vi) + '): ' + b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= YOUNG.check, 'check prompt too long: ' + b.question.prompt.vi);
  });
  assert.ok(steps.why.blocks.length >= 3 && steps.why.blocks.length <= 14, 'why step has 3-14 blocks');
  assert.ok(steps.why.blocks.some((b) => b.type === 'chain'), 'the why step has a chain');
  assert.ok(steps.why.blocks.some((b) => b.type === 'check'), 'the why step has a check');
  const kp = steps.summary.keyPoints;
  assert.ok(kp.length >= 3 && kp.length <= 6, 'three to six key points');
  kp.forEach((k) => {
    assert.ok(k.svg && k.alt && k.text, 'key point needs svg, alt and text');
    assert.ok(words(k.text.vi) <= YOUNG.keyPoint, 'key point too long (' + words(k.text.vi) + '): ' + k.text.vi);
  });
  assert.ok(steps.summary.figure.svg.startsWith('<svg'), 'the summary map is a picture');
});

test('the safety callout sits in the why step and covers warm water, adults and glass', () => {
  const warn = steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(warn.length, 1, 'exactly one warning callout');
  const t = warn[0].text;
  assert.match(t.vi, /nước ấm/);
  assert.match(t.vi, /không dùng nước sôi/);
  assert.match(t.vi, /người lớn/);
  assert.match(t.vi, /kính/);
  assert.match(t.en, /warm water/);
  assert.match(t.en, /adult/);
  assert.match(t.en, /glass/);
  assert.ok(!steps.practice.questions.concat(steps.apply.questions).some((q) => /nước sôi/.test(q.prompt.vi)), 'no task asks a child to use boiling water');
});

test('the answers are not padded: the correct option is rarely the longest one', () => {
  const qs = [
    ...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...steps.practice.questions, ...steps.apply.questions
  ];
  let n = 0, longest = 0;
  qs.forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3) return;
    const good = q.options.filter((o) => o.correct);
    if (good.length !== 1) return;
    n++;
    const lens = q.options.map((o) => o.text.vi.length);
    const c = q.options.findIndex((o) => o.correct);
    if (lens[c] === Math.max(...lens) && lens.filter((l) => l === Math.max(...lens)).length === 1) longest++;
  });
  assert.ok(n >= 5, 'enough mcq questions to judge');
  assert.ok(longest / n <= 0.4, 'correct option is the unique longest in ' + longest + '/' + n + ' questions');
});

test('the lesson has a video search for each language and never invents a watch URL', () => {
  lesson.videos.forEach((v) => {
    require('./helpers').assertVideo(v);
  });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

/* ---------- letter size floor (the host reads on an iPhone) ---------- */
function textSizes(svg) {
  const vi = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map((m) => Number(m[1]));
  const plain = [...svg.matchAll(/<text(?![^>]*class=)[^>]*font-size="(\d+)"/g)].map((m) => Number(m[1]));
  return vi.concat(plain);
}
function everyFigureSvg() {
  const out = [];
  const add = (f, where) => { if (f && typeof f.svg === 'string') out.push([where, f.svg]); };
  add(steps.hook.figure, 'hook');
  steps.why.blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, k) => add(it, 'why ' + i + '/' + k));
    if (b.type === 'check') add(b.question, 'why check ' + b.question.id);
    if (b.type === 'figure') add(b, 'why ' + i);
  });
  add(steps.summary.figure, 'summary map');
  steps.summary.keyPoints.forEach((k, i) => add(k, 'key point ' + i));
  add(steps.apply.figure, 'apply');
  steps.practice.questions.concat(steps.apply.questions).forEach((q) => add(q.figure, 'question ' + q.id));
  steps.review.cards.forEach((c) => add(c.figure, 'card ' + c.id));
  return out;
}
test('every Vietnamese label drawn in a 400-wide card is size 22 or bigger', () => {
  const figs = everyFigureSvg();
  assert.ok(figs.length >= 8, 'the lesson really draws picture cards');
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

test('widget: paper in the press test bends instead of denting', () => {
  const r = model.run('paper', 'push');
  assert.equal(r.ok, false);
  assert.match(r.res.vi, /uốn cong/);
  assert.match(r.res.en, /bends/);
  assert.match(model.scene('push', 'paper'), /cong/);
});

/* Đợt nguồn mở 3 (tự soạn; TN&XH 3 không có bài này, nội dung theo Khoa học 4 Kết nối tri thức, Bài 13):
 * s3-mt-whatif-ball-wood (bước 5, đổi cao su thành gỗ) và s3-mt-apply-wipe-table (bước 6, vật liệu thấm nước). */
test('nguồn mở đợt 3: a wooden ball bounces low; a cotton cloth wipes the spill; the pictures only ask', () => {
  const P = steps.practice.questions, A = steps.apply.questions;
  const ball = P.find((x) => x.id === 's3-mt-whatif-ball-wood');
  const wipe = A.find((x) => x.id === 's3-mt-apply-wipe-table');
  assert.ok(ball && ball.kind === 'what-if');
  assert.ok(wipe && wipe.kind === 'real-world');
  assert.equal(P.indexOf(ball), P.findIndex((x) => x.id === 'p-count') + 1);
  assert.equal(A.indexOf(wipe), A.findIndex((x) => x.id === 'a-box') + 1);
  assert.ok(P.length >= 4 && P.length <= 8);
  assert.ok(A.filter((x) => x.type !== 'open').length <= 5 && A[A.length - 1].type === 'open');
  const right = (qn) => qn.options.filter((o) => o.correct);
  assert.equal(right(ball).length, 1); assert.match(right(ball)[0].text.vi, /nảy thấp/);
  assert.doesNotMatch(JSON.stringify(ball), /không nảy/, 'a wooden ball still bounces a little');
  assert.equal(right(wipe).length, 1); assert.match(right(wipe)[0].text.vi, /^Khăn vải bông/);
  [ball, wipe].forEach((qn) => {
    assert.ok(words(qn.prompt.vi) <= 22, qn.id);
    qn.options.forEach((o) => { assert.ok(words(o.text.vi) <= 10, o.text.vi); assert.ok(words(o.feedback.vi) <= 25, o.feedback.vi); });
    assert.doesNotMatch(qn.prompt.en + qn.explain.en + qn.options.map((o) => o.text.en + o.feedback.en).join(' ') + qn.figure.alt.en, VI_CHARS);
    [...qn.figure.svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
      if (/class="en"/.test(t[1])) return;
      assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, qn.id + ' ' + t[0]);
    });
    assert.match(qn.figure.svg, />\?</);
  });
  const b = ball.figure.svg;
  assert.match(b, /class="rubber-ball"/); assert.match(b, /class="wood-ball"/);
  assert.match(b, />Gỗ: \?</);
  const w = wipe.figure.svg;
  assert.match(w, /class="puddle"/); assert.match(w, /class="cup"/);
  assert.doesNotMatch(w, /Khăn|vải|ni-lông|cloth|bag/i, 'no cloth or bag in the picture');
});

/* Luật 91: không chữ SVG nào tràn hộp chứa hoặc đè nhau */
test('rule 91: every SVG text inside a rect stays within box width (with negative self-test)', () => {
  function checkSvgBoxFit(svg, where) {
    const numAttr = (tag, k) => { const m = tag.match(new RegExp(k + '="([\\d.]+)"')); return m ? Number(m[1]) : null; };
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map(([t]) => ({
      x: numAttr(t, 'x') || 0, y: numAttr(t, 'y') || 0, w: numAttr(t, 'width') || 0, h: numAttr(t, 'height') || 0
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 380);
    const bad = [];
    for (const m of svg.matchAll(/(<text\b[^>]*>)([\s\S]*?)<\/text>/g)) {
      const tag = m[1];
      const raw = m[2].replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!raw) continue;
      const x = numAttr(tag, 'x'), y = numAttr(tag, 'y'), fs = numAttr(tag, 'font-size');
      if (x == null || y == null || fs == null) continue;
      const isEn = /class="[^"]*\ben\b/.test(tag);
      const est = raw.length * 0.55 * fs * (isEn ? 0.8 : 1);
      const boxes = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 6);
      if (!boxes.length) continue;
      boxes.sort((a, b) => a.w * a.h - b.w * b.h);
      const box = boxes[0];
      if (est >= box.w - 16) bad.push(where + ': "' + raw + '" est=' + est.toFixed(1) + ' >= ' + (box.w - 16).toFixed(1));
    }
    return bad;
  }
  const bad = [];
  everyFigureSvg().forEach(([where, svg]) => { bad.push(...checkSvgBoxFit(svg, where)); });
  assert.deepEqual(bad, []);
  const fakeOverflow = '<svg viewBox="0 0 400 200"><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="22">Chữ rất dài tràn khung</text></svg>';
  assert.ok(checkSvgBoxFit(fakeOverflow, 'self-test').length > 0, 'negative self-test must catch overflowing text');
});
