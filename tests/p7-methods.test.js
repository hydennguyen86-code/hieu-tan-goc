/* p7-methods (KHTN 7 Bài 1 "Phương pháp và kĩ năng học tập môn Khoa học tự nhiên", SGK k7 007–014).
 * Checks the pure model against the textbook (steps, skills, the timing meter), recomputes every number the
 * questions use, checks the figures against their own labels, and drives the widget in a fake DOM. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-methods';
const WIDGET = ID + '/lab';
const { KL, warnings } = load({ lessons: [ID] });
const L = KL.lessons[ID];
const m = KL.widgets[WIDGET] && KL.widgets[WIDGET].model;
const VI_LETTERS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const plain = (x) => JSON.parse(JSON.stringify(x));
const deepEq = (a, b, msg) => assert.deepEqual(plain(a), plain(b), msg);
const allQuestions = () => [].concat(
  L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
  L.steps.practice.questions, L.steps.apply.questions);
const Q = (id) => allQuestions().find((q) => q.id === id);
const correctText = (q) => q.options.find((o) => o.correct).text.vi;

/* ================================================================ 1. registration */
test('the lesson and its widget register cleanly', () => {
  assert.deepEqual(warnings, [], 'no registry warnings');
  assert.ok(L && KL.nodes[ID], 'lesson and manifest node exist');
  deepEq(KL.validate.lesson(L), [], KL.validate.lesson(L).join(' | '));
  assert.ok(m, 'the widget exposes a pure model');
  assert.equal(L.steps.explore.widget, WIDGET);
  assert.ok(L.version >= 2, 'content changed after review, so the version moved on');
});

/* ================================================================ 2. the model against SGK */
test('the five steps have the SGK names, in the SGK order (tr.6), with the loop back to step 2', () => {
  deepEq(m.STEPS.map((s) => s.vi), [
    'Đề xuất vấn đề cần tìm hiểu',
    'Đưa ra dự đoán khoa học để giải quyết vấn đề',
    'Lập kế hoạch kiểm tra dự đoán',
    'Thực hiện kế hoạch kiểm tra dự đoán',
    'Viết báo cáo. Thảo luận và trình bày báo cáo khi được yêu cầu'
  ]);
  deepEq(m.STEPS.map((s) => s.n), [1, 2, 3, 4, 5]);
  assert.match(m.STEPS[3].detail.vi, /quay lại từ bước 2/, 'step 4 carries the return to step 2');
  const order = L.steps.practice.questions.find((q) => q.id === 'p-order');
  deepEq(order.items.slice(0, 4).map((i) => i.text.vi), m.STEPS.slice(0, 4).map((s) => s.vi), 'the ordering question uses the same names');
  assert.match(order.items[4].text.vi, /^Viết báo cáo/);
});

test('the process skills are the five of SGK tr.6 and tr.8, in that order', () => {
  deepEq(m.SKILLS.map((s) => s.vi), ['quan sát', 'phân loại', 'liên kết', 'đo', 'dự báo']);
  const terms = L.terms.map((t) => t.vi);
  ['quan sát', 'phân loại', 'liên kết', 'đo', 'dự báo'].forEach((k) => assert.ok(terms.includes(k), k + ' is a term'));
  assert.ok(terms.indexOf('quan sát') < terms.indexOf('dự báo'), 'terms keep the SGK order');
  assert.ok(terms.includes('kĩ năng tiến trình'), 'the SGK name of the group is taught');
  assert.notEqual(m.SKILLS[4].en, 'predicting', 'dự báo (forecasting) is kept apart from dự đoán (prediction) in English');
});

test('measuring steps, report sections and talk parts match SGK tr.9, tr.12 and tr.13', () => {
  deepEq(m.MEASURE_STEPS.map((s) => s.id), ['estimate', 'record', 'judge', 'discuss']);
  assert.match(m.MEASURE_STEPS[0].vi, /^Ước lượng/);
  deepEq(m.REPORT_SECTIONS.map((s) => s.vi.split(':')[0]), ['Mục đích thí nghiệm', 'Chuẩn bị', 'Các bước tiến hành', 'Kết quả', 'Trả lời các câu hỏi']);
  deepEq(m.TALK_PARTS.map((s) => s.vi), ['Mục đích báo cáo, thuyết trình', 'Chuẩn bị và các bước tiến hành', 'Kết quả và thảo luận', 'Kết luận']);
  const talk = L.steps.apply.questions.find((q) => q.id === 'a-talk');
  deepEq(talk.items.map((i) => i.text.vi), m.TALK_PARTS.map((s) => s.vi), 'the ordering question uses the same four parts');
});

test('the digital timer has exactly the two SGK scales (tr.11): 9,999 s – 0,001 s and 99,99 s – 0,01 s', () => {
  deepEq(m.RANGES.map((r) => [r.max, r.div, r.dec]), [[9.999, 0.001, 3], [99.99, 0.01, 2]]);
  deepEq(m.RANGES.map((r) => r.vi), ['9,999 s – 0,001 s', '99,99 s – 0,01 s']);
  deepEq(m.RANGES.map((r) => r.en), ['9.999 s – 0.001 s', '99.99 s – 0.01 s']);
  assert.equal(m.pickRange(12), 'wide', 'more than 10 s needs the 99,99 s scale (SGK question tr.12)');
  assert.equal(m.pickRange(2.84), 'fine');
  assert.equal(m.reading('fine', 12.4), null, 'past the limit nothing can be shown');
  assert.equal(m.reading('wide', 12.4), '12.40');
  assert.equal(m.reading('fine', 2.84), '2.840');
  assert.equal(m.reading('wide', 2.84), '2.84', 'a coarser scale only drops a digit');
  deepEq(m.RANGES.map((r) => m.zeroOf(r.id)), ['0.000', '0.00'], 'after RESET the screen shows zeros (SGK: 0.000)');
  const gate = L.terms.find((t) => t.vi === 'cổng quang điện');
  assert.match(gate.note.vi, /D1.*D2.*hồng ngoại/, 'the light gate is D1 send / D2 receive infra-red');
  assert.ok(L.terms.some((t) => t.vi === 'đồng hồ đo thời gian hiện số'), 'the digital timer is a term');
});

test('isFair: fair exactly when one factor differs and it is the tested one (all 16 × 4 cases)', () => {
  const ids = m.FACTORS.map((f) => f.id);
  deepEq(ids, ['light', 'water', 'soil', 'plant']);
  const A = plain(m.DEFAULT_GROUP);
  for (let mask = 0; mask < 16; mask++) {
    const B = {};
    ids.forEach((id, i) => { B[id] = (mask >> i) & 1; });
    const diff = ids.filter((id) => A[id] !== B[id]);
    ids.forEach((tested) => {
      const r = m.isFair(A, B, tested);
      deepEq(r.changed, diff, 'changed list for mask ' + mask);
      assert.equal(r.fair, diff.length === 1 && diff[0] === tested, 'mask ' + mask + ' tested ' + tested);
    });
  }
});

test('average and the sample timings: recomputed by hand', () => {
  assert.equal(m.average([4.8, 5, 5.2]), 5);
  assert.equal(m.average([]), 0);
  [1, 7, 42].forEach((seed) => {
    const t = m.trialTimes(seed);
    assert.equal(t.length, 3);
    t.forEach((v) => assert.ok(v >= 4.6 && v <= 5.5, 'timing ' + v + ' stays near 5 s'));
    assert.equal(m.average(t), Math.round((t[0] + t[1] + t[2]) / 3 * 100) / 100, 'seed ' + seed);
  });
  assert.equal(m.fmtNum(5, 'vi'), '5,00');
  assert.equal(m.fmtNum(1234.5, 'en', 1), '1 234.5');
});

/* ================================================================ 3. questions recomputed */
test('p-avg: the answer is the mean of the three timings in the prompt; each common error is a named slip', () => {
  const q = Q('p-avg');
  const nums = q.prompt.vi.match(/\d+,\d+/g).map((s) => +s.replace(',', '.'));
  deepEq(nums, [4.8, 5, 5.2]);
  const sum = nums.reduce((a, b) => a + b, 0);
  assert.equal(q.answer, Math.round(sum / 3 * 100) / 100);
  const errs = q.commonErrors.map((e) => e.value);
  assert.ok(errs.includes(Math.round(sum * 100) / 100), 'adding without dividing');
  assert.ok(errs.includes(Math.min(...nums)) && errs.includes(Math.max(...nums)), 'reporting one trial');
  errs.forEach((v) => assert.ok(Math.abs(v - q.answer) > q.tolerance, v + ' is outside the tolerance'));
});

test('c-range and p-whatif agree with the meter model', () => {
  const c = Q('c-range');
  assert.match(c.prompt.vi, /12 giây/);
  assert.match(correctText(c), /99,99 s/);
  assert.equal(m.pickRange(12), 'wide');
  const w = Q('p-whatif');
  assert.match(w.prompt.vi, /2,8 s/);
  assert.ok(m.fits('fine', 2.8) && m.fits('wide', 2.8), '2,8 s is inside both ranges');
  assert.match(correctText(w), /0,01 s/, 'the right answer: still read, to 0,01 s');
  assert.ok(!/OVER/.test(JSON.stringify(L)), 'no invented OVER display: SGK does not describe one');
});

test('fair-test questions: the keyed plan changes exactly one factor', () => {
  assert.match(correctText(Q('p-error')), /hai yếu tố/);
  assert.match(correctText(Q('a-plan')), /cùng sáng, một tưới nhiều/);
  assert.match(correctText(Q('c-back')), /bước 2/);
});

test('p-sort: every item sits in the bucket of the skill SGK names', () => {
  const q = Q('p-sort');
  deepEq(q.buckets.map((b) => b.id), ['observe', 'measure', 'forecast']);
  const by = {};
  q.items.forEach((i) => { by[i.text.vi] = i.bucket; });
  assert.equal(by['Ước lượng 12 s rồi chọn thang đo 99,99 s'], 'measure', 'estimating to choose a tool is step 1 of measuring');
  assert.equal(by['Dùng kính hiển vi để xem tế bào biểu bì'], 'observe', 'a microscope extends observation (SGK tr.8)');
  q.items.forEach((i) => assert.ok(i.feedback.vi && i.feedback.en, 'every item answers back'));
});

test('every multiple-choice question: one keyed option, bilingual feedback, clean English', () => {
  allQuestions().filter((q) => q.type === 'mcq').forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    q.options.forEach((o) => {
      assert.ok(o.feedback.vi && o.feedback.en, q.id + ' option answers back');
      assert.ok(!VI_LETTERS.test(o.text.en) && !VI_LETTERS.test(o.feedback.en), q.id + ' English is clean');
    });
  });
});

/* ================================================================ 4. figures agree with their labels */
const hook = L.steps.hook.figure.svg;
test('hook: the block of SGK Hình 1.1 (12 × 6 × 3 cm) touches the table over 12 × 6 cm and 12 × 3 cm', () => {
  assert.match(hook, /12 × 6 cm/);
  assert.match(hook, /12 × 3 cm/);
  assert.ok(!/6 × 3 cm/.test(hook) && !/6 cm × 3 cm/.test(L.steps.hook.scenario.vi), 'not the 6 × 3 face: SGK uses 12 × 3');
  const blocks = [...hook.matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)" rx="4" fill="#e0a96d"/g)].map((x) => [+x[1], +x[2]]);
  assert.equal(blocks.length, 2, 'two blocks');
  assert.equal(blocks[0][0], blocks[1][0], 'both show the 12 cm length');
  assert.equal(blocks[0][0] / blocks[0][1], 12 / 3, 'lying flat: 12 long, 3 high');
  assert.equal(blocks[1][0] / blocks[1][1], 12 / 6, 'on its side: 12 long, 6 high');
  assert.equal(L.steps.hook.options[L.steps.hook.answer].text.vi, 'Hai lực kế chỉ gần như bằng nhau', 'SGK: friction does not depend on contact area');
});

test('the loop figure: five boxes, the dashed return leaves box 4 and comes back down into box 2, above the labels', () => {
  const svg = L.steps.why.blocks.find((b) => b.type === 'figure' && /quay lại/.test(b.svg)).svg;
  const boxes = [...svg.matchAll(/<rect x="(\d+)" y="120" width="104" height="74"/g)].map((x) => +x[1] + 52);
  deepEq(boxes, [70, 194, 318, 442, 566], 'box centres');
  assert.match(svg, new RegExp('x1="' + boxes[3] + '" y1="120" x2="' + boxes[3] + '" y2="94"'), 'the return starts on top of box 4');
  assert.match(svg, new RegExp('<line x1="' + boxes[1] + '" y1="94"'), 'and comes down into box 2');
  assert.match(svg, /<path d="M194,116 /, 'the arrow head points into box 2');
});

test('the stopwatch figure: bars and the average line follow the numbers written on them', () => {
  const list = [4.8, 5, 5.2];
  const svg = m.watchSvg(list);
  assert.match(svg, /TB 5,00 s/);
  ['4,80 s', '5,00 s', '5,20 s'].forEach((t) => assert.ok(svg.includes(t), t));
  const heights = [...svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="74" height="(\d+)" rx="4" fill="#bfdbfe"/g)].map((x) => +x[3]);
  deepEq(heights, list.map((v) => 12 + Math.round((v - 4.4) / 1.3 * 94)), 'bar heights from the values');
  const avgY = 214 - (12 + Math.round((5 - 4.4) / 1.3 * 94));
  assert.match(svg, new RegExp('<line x1="212" y1="' + avgY + '" x2="580" y2="' + avgY + '"'), 'the average line sits at 5,00 s');
});

test('the skills figure lists the five skills in SGK order', () => {
  const fig = L.steps.why.blocks.find((b) => b.type === 'figure' && /quan sát/.test(b.alt.vi) && /dự báo/.test(b.alt.vi));
  assert.ok(fig, 'step 3 shows the five process skills');
  const labels = [...fig.svg.matchAll(/<text[^>]*>([^<]+)<\/text>/g)].map((x) => x[1]);
  const pos = ['quan sát', 'phân loại', 'liên kết', 'đo', 'dự báo'].map((k) => labels.indexOf(k));
  pos.forEach((p) => assert.ok(p >= 0));
  deepEq(pos.slice().sort((a, b) => a - b), pos, 'drawn in order');
});

test('widget pictures: every SVG height fits its content, Vietnamese text ≥ 28 in the 640 frame', () => {
  const pics = [
    m.planSvg(m.DEFAULT_GROUP, { light: 1, water: 1, soil: 0, plant: 1 }),
    m.watchSvg([4.8, 5, 5.2]),
    m.gateSvg({ phase: 'end', shown: '12.40', over: false }),
    m.gateSvg({ phase: 'end', shown: null, over: true })
  ];
  pics.forEach((svg) => {
    const H = +svg.match(/viewBox="0 0 640 (\d+)"/)[1];
    [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
      const y = +t[1].match(/ y="([\d.]+)"/)[1], size = +t[1].match(/font-size="(\d+)"/)[1];
      if (!/class="en"/.test(t[1])) assert.ok(size >= 28, 'drawn label size ' + size);
      assert.ok(y + size * 0.3 <= H, 'text at y=' + y + ' fits the ' + H + ' frame');
    });
  });
});

/* ================================================================ 5. content rules */
test('step 3 stays within 14 blocks and carries myth, model and safety callouts', () => {
  const blocks = L.steps.why.blocks;
  assert.ok(blocks.length <= 14, blocks.length + ' blocks');
  const kinds = blocks.filter((b) => b.type === 'callout').map((b) => b.kind);
  ['myth', 'model', 'warning'].forEach((k) => assert.ok(kinds.includes(k), k + ' callout'));
  const warn = blocks.find((b) => b.kind === 'warning').text.vi;
  assert.match(warn, /bố mẹ hoặc thầy cô/);
  assert.match(L.steps.apply.mission.vi, /bố mẹ/, 'the home mission is done with a parent');
});

test('summary links point at real lessons', () => {
  L.steps.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], l.lesson + ' exists'));
  assert.ok(!/cùng lực kéo/.test(JSON.stringify(L.steps.summary.links)), 'the pull is what is measured, not held fixed');
});

test('Vietnamese numbers use the decimal comma; English has no Vietnamese letters', () => {
  const walk = (x, key) => {
    if (typeof x === 'string') {
      /* figure and table numbers (Hình 1.1, Bảng 1.1) keep the SGK dot */
      if (key === 'vi') assert.ok(!/\d\.\d/.test(x.replace(/<[^>]*>/g, '').replace(/(Hình|Bảng) \d+\.\d+/g, '')), 'vi decimal comma: ' + x.slice(0, 60));
      if (key === 'en') assert.ok(!VI_LETTERS.test(x), 'clean English: ' + x.slice(0, 60));
    } else if (Array.isArray(x)) x.forEach((y) => walk(y, key));
    else if (x && typeof x === 'object') Object.keys(x).forEach((k) => walk(x[k], k));
  };
  walk(L, 'root');
});

/* ================================================================ 6. the widget in a fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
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
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; return origAppend(c); };
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  assert.ok(node && !node.disabled, 'the button is pressable');
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn({ target: node, type: 'click' }));
}
function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach(env.run);
  const done = new Set();
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.add(id) });
  assert.ok(inst, 'the widget mounts');
  assert.deepEqual(env.warnings, [], 'mounting warns about nothing');
  const row = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const btn = (r, v) => {
    const b = findAll(row(r), (n) => n.tag === 'button' && n.attrs['data-value'] === String(v))[0];
    assert.ok(b, 'button ' + r + '/' + v);
    return b;
  };
  const text = (r) => row(r).textContent.replace(/ /g, ' ');
  const svg = findAll(host, (n) => n.tag === 'svg')[0];
  return { host, done, row, btn, text, svg, press: (r, v) => click(btn(r, v)) };
}

test('widget: nothing ticks before a press; the plan mode reports fair and unfair tests', () => {
  const w = mount();
  assert.deepEqual([...w.done], [], 'no task before the child acts');
  assert.match(w.text('observation'), /giống hệt nhau/, 'two identical groups compare nothing');
  w.press('set-water', 1);
  assert.match(w.text('observation'), /đổi nước tưới nhưng câu hỏi lại về ánh sáng/i, 'changing the wrong factor is named');
  assert.ok(!w.done.has('one-factor'));
  w.press('set-water', 0);
  w.press('set-light', 1);
  assert.ok(w.done.has('one-factor'), 'only light differs and light is tested: fair');
  assert.match(w.text('observation'), /^Công bằng/);
  assert.equal(w.row('set-light').attrs['data-diff'], 'true');
  w.press('set-water', 1);
  assert.ok(w.done.has('two-changed'));
  assert.match(w.text('observation'), /2 ô \(Ánh sáng, Nước tưới\)/);
  w.press('tested', 'water');
  assert.match(w.text('observation'), /Chưa công bằng/, 'two rows differ whatever the question');
  assert.equal(w.svg.attrs.viewBox, '0 0 640 360', 'the plan board is 360 high and is not clipped');
});

test('widget: three timings, the average recomputed, then the button stops', () => {
  const w = mount();
  w.press('mode', 'measure');
  assert.equal(w.svg.attrs.viewBox, '0 0 640 326', 'the stopwatch board is not clipped');
  const t = m.trialTimes(7);
  w.press('trial', 'next'); w.press('trial', 'next');
  assert.ok(!w.done.has('three-trials'));
  w.press('trial', 'next');
  assert.ok(w.done.has('three-trials'));
  const avg = m.average(t);
  assert.equal(avg, Math.round((t[0] + t[1] + t[2]) / 3 * 100) / 100);
  assert.ok(w.text('readout').includes('trung bình ' + m.fmtNum(avg, 'vi', 2) + ' s'), 'the readout shows the mean of the three values');
  assert.ok(w.btn('trial', 'next').disabled, 'no fourth reading');
  w.press('trial', 'reset');
  assert.match(w.text('readout'), /còn trống/);
});

test('widget: the 12 s run cannot be read on the 9,999 s scale, and reads 12.40 on the 99,99 s scale', () => {
  const w = mount();
  w.press('mode', 'timer');
  assert.equal(w.svg.attrs.viewBox, '0 0 640 330');
  assert.match(w.text('readout'), /0\.000 \(chưa đo\)/, 'the screen starts at 0.000 like SGK says after RESET');
  w.press('run', 'run');
  assert.match(w.text('observation'), /không hiện được số đo/);
  assert.ok(!w.done.has('pick-range'));
  w.press('range', 'wide');
  w.press('run', 'run');
  assert.match(w.text('readout'), /12\.40 s/);
  assert.ok(w.done.has('pick-range'), 'the task ticks only on the right scale');
  w.press('estimate', 'fast');
  w.press('range', 'fine');
  w.press('run', 'run');
  assert.match(w.text('readout'), /2\.840 s/, 'a short run reads to 0,001 s on the fine scale');
  const tasks = L.steps.explore.tasks.map((x) => x.id);
  deepEq(tasks, ['one-factor', 'two-changed', 'three-trials', 'pick-range']);
});

/* Đợt nguồn mở 3 (OpenSciEd MS v2.0, chỉ lấy ý): hai câu luyện tập (đổi hai yếu tố, quan sát/kết luận) và hai câu thực tế (cốc có nắp, đá bọc giấy bạc). */
const viFontsAtLeast18 = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: blocks 12 × 6 and 12 × 3 at 12 px/cm, cups 52 °C > 45 °C, answers stay out of figures', () => {
  assert.ok(L.version >= 4);
  const two = Q('p7-mth-whatif-two-factors');
  assert.ok(two && two.kind === 'what-if');
  assert.match(correctText(two), /hai yếu tố/);
  const blk = (cls) => two.figure.svg.match(new RegExp('class="' + cls + '"><g[^>]*><rect x="[\\d.]+" y="[\\d.]+" width="([\\d.]+)" height="([\\d.]+)"')).slice(1).map(Number);
  assert.deepEqual(blk('mth-flat'), [12 * 12, 3 * 12]);
  assert.deepEqual(blk('mth-side'), [12 * 12, 6 * 12]);
  const err = Q('p7-mth-err-obs-vs-concl');
  assert.ok(err && err.kind === 'find-error');
  assert.ok(L.steps.practice.questions.includes(err), 'find-error lives in practice');
  assert.match(correctText(err), /kết luận/);
  const cups = Q('p7-mth-apply-right-concl');
  assert.ok(cups && cups.kind === 'real-world');
  assert.match(correctText(cups), /Với cốc và nước này/);
  assert.ok(52 > 45); assert.match(cups.figure.svg, />52 °C</); assert.match(cups.figure.svg, />45 °C</); assert.match(cups.figure.svg, />10 phút</);
  const ice = Q('p7-mth-apply-ice-fair');
  assert.ok(ice && ice.kind === 'real-world');
  assert.match(correctText(ice), /chỉ bọc giấy bạc một viên/);
  assert.equal((ice.figure.svg.match(/Đá lạnh/g) || []).length, 1, 'one cube only: the fair set-up is not drawn');
  [two, err, cups, ice].forEach((q) => assert.equal(q.options.filter((o) => o.correct).length, 1, q.id));
  [two, err, cups, ice].forEach((q) => viFontsAtLeast18(q.figure.svg));
  assert.equal(L.steps.practice.questions.length, 8);
  assert.equal(L.steps.apply.questions.filter((q) => q.type !== 'open').length, 5);
});
