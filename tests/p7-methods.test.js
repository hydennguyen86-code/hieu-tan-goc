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
  assert.equal(L.version, 5, 'content upgraded in NC-NEON-26');
});

/* ================================================================ 2. the model against SGK */
/** An ordering question acts out the parts of the model: item i names part i, and no other item does. */
function sameOrder(items, parts, phrase, textOf) {
  deepEq(items.map((it) => parts.filter((p) => phrase[p.id].test(it.text.vi)).map((p) => p.id)), parts.map((p) => [p.id]), 'items follow the model order');
  parts.forEach((p) => assert.match(textOf(p), phrase[p.id], 'the phrase really names model part ' + p.id));
}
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
  /* the items are the five model steps acted out: the phrase naming step i is in model step i and in item i only */
  const phrase = { propose: /đặt câu hỏi/, predict: /dự đoán khoa học|^Dự đoán/, plan: /^Lập kế hoạch/, do: /ghi lại kết quả|ghi bảng số liệu/, report: /viết báo cáo/i };
  sameOrder(order.items, m.STEPS, phrase, (x) => x.vi + ' ' + x.detail.vi);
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
  const phrase = { 1: /mục đích/i, 2: /các bước/, 3: /kết quả và thảo luận|bảng nhịp tim trung bình và thảo luận/i, 4: /^Kết luận/ };
  sameOrder(talk.items, m.TALK_PARTS.map((t) => ({ id: t.n, vi: t.vi })), phrase, (x) => x.vi);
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
const sum0 = (a) => a.reduce((x, y) => x + y, 0);
test('p-avg: the answer is the mean of the three timings in the prompt; each common error is a named slip', () => {
  const q = Q('p-avg');
  const nums = q.prompt.vi.match(/\d+,\d+/g).map((s) => +s.replace(',', '.'));
  deepEq(nums, [4.3, 5.3, 4.5]);
  assert.ok(q.answer <= 5 && Math.max(...nums) > 5, 'picked although one trial was over 5 s');
  assert.equal(q.answer, 4.7);
  assert.ok(q.explain.vi.includes('14,1 : 3 = 4,7 s') && Math.abs(sum0(nums) - 14.1) < 1e-9);
  const fig = q.figure.svg;
  nums.forEach((v, i) => assert.ok(fig.includes('>Lần ' + (i + 1) + ': ' + String(v).replace('.', ',') + ' s<') && fig.includes('>Trial ' + (i + 1) + ': ' + v + ' s<')));
  assert.ok(!/4[.,]7/.test(fig + q.figure.alt.vi + q.figure.alt.en), 'the figure does not print the average');
  const before = JSON.stringify([L.steps.hook, L.steps.explore, L.steps.why, L.steps.summary]);
  assert.ok(!/4[.,]70? ?s/.test(before) && m.average(m.trialTimes(7)) !== q.answer && !m.trialTimes(7).includes(q.answer), 'the average is new to the child');
  const sum = nums.reduce((a, b) => a + b, 0);
  assert.equal(q.answer, Math.round(sum / 3 * 100) / 100);
  const errs = q.commonErrors.map((e) => e.value);
  assert.ok(errs.includes(Math.round(sum * 100) / 100), 'adding without dividing');
  assert.ok(errs.includes(Math.min(...nums)) && errs.includes(Math.max(...nums)), 'reporting one trial');
  errs.forEach((v) => assert.ok(Math.abs(v - q.answer) > q.tolerance, v + ' is outside the tolerance'));
});

test('c-range and p-whatif agree with measurement tool selection and meter model', () => {
  const c = Q('c-range');
  assert.match(c.prompt.vi, /450 g/);
  assert.equal(m.pickRange(12), 'wide');
  /* each balance is read back from its own text: only the keyed one holds 450 g and is fine enough */
  const gram = (n, u) => +n.replace(',', '.') * (u === 'kg' ? 1000 : 1);
  const spec = c.options.map((o) => { const x = o.text.vi.match(/GHĐ ([\d,]+) (k?g) và ĐCNN ([\d,]+) (k?g)/); return { max: gram(x[1], x[2]), div: gram(x[3], x[4]), correct: o.correct }; });
  deepEq(spec, [{ max: 500, div: 1, correct: true }, { max: 200, div: 0.1, correct: false }, { max: 100000, div: 100, correct: false }]);
  spec.forEach((x) => assert.equal(x.max >= 450 && x.div <= 1, x.correct));
  assert.ok(m.fits('fine', 2.8) && m.fits('wide', 2.8), '2,8 s is inside both ranges');
  const w = Q('p-whatif');
  assert.match(w.prompt.vi, /24 cm.*milimét.*30 cm có ĐCNN 1 cm/);
  assert.match(correctText(w), /cùng ghi 24 cm, không biết lệch bao nhiêu/);
  assert.match(w.options[0].feedback.vi, /ĐCNN 1 mm/, 'the plan is repaired with a finer ruler');
  [23.6, 24.3].forEach((len) => assert.equal(Math.round(len), 24, 'two chopsticks a few millimetres apart both read 24 cm'));
  const wf = w.figure.svg, ticks = [...wf.matchAll(/<line x1="([\d.]+)" y1="112" x2="\1"/g)].map((x) => +x[1]);
  assert.equal(ticks.length, 31, 'a 30 cm ruler with one mark per centimetre');
  const sticks = [...wf.matchAll(/<polygon points="([\d.]+),[\d.]+ ([\d.]+),/g)].map((x) => Math.round((x[2] - x[1]) / 12 * 10) / 10);
  deepEq(sticks, [24.3, 24], 'chopsticks drawn at 12 px per cm');
  assert.ok(!/OVER/.test(JSON.stringify(L)), 'no invented OVER display: SGK does not describe one');
});

test('fair-test and reliable-measurement questions have keyed answers', () => {
  assert.match(correctText(Q('p-error')), /một cây/);
  assert.match(Q('p-error').prompt.vi, /tưới như nhau/, 'one factor only: the flaw is the single plant');
  assert.match(correctText(Q('a-plan')), /3 ngọn.*cùng thước mm.*trung bình/);
  assert.match(correctText(Q('c-back')), /Đất thịt giữ nước nhiều hơn vì hạt nhỏ và sít/);
  assert.match(correctText(Q('c-avg')), /Bớt ảnh hưởng của sai lệch/);
  assert.match(correctText(Q('p-myth')), /^Giữ lại, vì người đọc/);
  assert.match(correctText(Q('a-gate')), /chính xác tới đâu/);
});

test('p-sort: every item sits in the bucket of the skill SGK names', () => {
  const q = Q('p-sort');
  deepEq(q.buckets.map((b) => b.id), ['observe', 'measure', 'forecast']);
  const by = {};
  q.items.forEach((i) => { by[i.text.vi] = i.bucket; });
  assert.equal(by['Ước lượng bàn dài khoảng 1 m rồi chọn thước 1,5 m'], 'measure', 'estimating to choose a tool is step 1 of measuring');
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
  const boxes = [...svg.matchAll(/<rect x="(\d+)" y="92" width="60" height="54"/g)].map((x) => +x[1] + 30);
  deepEq(boxes, [48, 124, 200, 276, 352], 'box centres');
  assert.match(svg, new RegExp('x1="' + boxes[3] + '" y1="92" x2="' + boxes[3] + '" y2="68"'), 'the return starts on top of box 4');
  assert.match(svg, new RegExp('<line x1="' + boxes[1] + '" y1="68"'), 'and comes down into box 2');
  assert.match(svg, /<path d="M124,88 /, 'the arrow head points into box 2');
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

test('widget pictures: every SVG height fits its content, text ≥ 29 in the 640 frame', () => {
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
      assert.ok(size >= 29, 'drawn label size ' + size + ' (29 of 640 is 18 on a 400-wide screen), English too');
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

/* ================= Luật 91: cỡ chữ VI/EN, mép khung theo text-anchor (cộng dồn <g transform>), giãn dòng, không đè nhau ================= */
function svgTextErrors(svg) {
  const errs = [], attr = (tag, k) => { const m = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return ['viewBox'];
  const W = +vb[1], H = +vb[2], minSize = W <= 200 ? 28 : 18 * Math.max(1, W / 400);
  if (/&amp;amp;/.test(svg)) errs.push('amp');
  if (W > 400) errs.push('width ' + W);
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrix = (tag) => {
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else errs.push('transform ' + t[1]);
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }], rects = [], texts = [];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); if (!stack.length) return errs.concat('</g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrix(tok[1])), bi: /bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrix(a));
      if (Math.abs(m[1]) > 1e-6) continue;
      const p = at(m, num(a, 'x', 0), num(a, 'y', 0)), w = num(a, 'width', 0) * m[0], h = num(a, 'height', 0) * m[3];
      if (w > 40 && h >= 24 && w < W - 1) rects.push({ x: p[0], y: p[1], w, h });
    } else {
      const a = tok[3], m = mul(top.m, matrix(a)), k = Math.hypot(m[0], m[1]), fs = num(a, 'font-size', 16) * k;
      let y = num(a, 'y', 0);
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => [s[1], s[2]]);
      (spans.length ? spans : [['', tok[4]]]).forEach((s) => {
        y += num(s[0], 'dy', 0);
        const txt = plain(s[1]); if (!txt) return;
        const p = at(m, num(s[0], 'x', num(a, 'x', 0)), y), w = txt.length * 0.55 * fs, an = attr(a, 'text-anchor') || 'start';
        const l = an === 'middle' ? p[0] - w / 2 : an === 'end' ? p[0] - w : p[0];
        texts.push({ txt, x: p[0], y: p[1], fs, l, r: l + w, en: /class="[^"]*\ben\b/.test(a), vi: /class="[^"]*\bvi\b/.test(a), bi: top.bi });
      });
    }
  }
  if (stack.length !== 1) errs.push('<g>');
  texts.forEach((t) => {
    if (t.fs < minSize - 1e-6) errs.push('font-size ' + t.fs.toFixed(1) + ' "' + t.txt + '"');
    if (t.l < 2 || t.r > W - 2 || t.y - 0.72 * t.fs < 0 || t.y + 0.22 * t.fs > H) errs.push('canvas "' + t.txt + '" ' + t.l.toFixed(0) + '..' + t.r.toFixed(0) + ' y' + t.y);
    const box = rects.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y - 0.4 * t.fs <= r.y + r.h).sort((p, q) => p.w * p.h - q.w * q.h)[0];
    if (box && (t.l < box.x + 6 || t.r > box.x + box.w - 6 || t.y + 0.22 * t.fs > box.y + box.h)) errs.push('box "' + t.txt + '" ' + t.l.toFixed(0) + '..' + t.r.toFixed(0) + ' y' + t.y + ' in ' + box.x + '..' + (box.x + box.w) + ' y..' + (box.y + box.h));
  });
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const p = texts[i], q = texts[j];
    if (p.bi && p.bi === q.bi && p.vi && q.en && Math.abs(p.x - q.x) < 40 && q.y - p.y < 1.1 * p.fs - 1e-6 ) errs.push('gap "' + p.txt + '" ' + (q.y - p.y));
    if (p.r > q.l + 1 && q.r > p.l + 1 && p.y + 0.18 * p.fs > q.y - 0.72 * q.fs && q.y + 0.18 * q.fs > p.y - 0.72 * p.fs) errs.push('overlap "' + p.txt + '" / "' + q.txt + '"');
  }
  return errs;
}
/** Mọi hình của bài: cả hình trong khối <hinh-tro-choi> đang bị ảnh che. */
function allFigures() {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string' && !/<image\b/.test(v.svg)) figs.push([trail, v.svg]);
    Object.keys(v).forEach((k) => walk(v[k], trail + '.' + k));
  })(L.steps, ID);
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  assert.ok(!/&amp;amp;/.test(src), '&amp;amp; hiện thành chữ');
  const block = JSON.parse(src.match(/KL\.extendLesson\("[^"]+", (\{[\s\S]*?\n\})\); \}\)/)[1]);
  Object.keys(block.figures).forEach((k) => { if (!figs.some((f) => f[1] === block.figures[k].svg)) figs.push(['block.' + k, block.figures[k].svg]); });
  return figs;
}
test('luật 91: chữ của mọi hình đủ cỡ, nằm trong khung, không đè nhau (+ các ca phủ định)', () => {
  const figs = allFigures();
  assert.equal(figs.length, 38, 'every drawn figure of the lesson');
  /* ba bảng của mô hình (kế hoạch, đồng hồ bấm, cổng quang) dùng chung với widget, rộng 640: chữ phải >= 28,8 */
  const wide = figs.filter(([, svg]) => /viewBox="0 0 640 /.test(svg));
  assert.equal(wide.length, 3, 'only the three lab boards are wider than 400');
  figs.forEach(([where, svg]) => deepEq(svgTextErrors(svg).filter((e) => e !== 'width 640'), [], where));
  figs.forEach(([where, svg]) => [...svg.matchAll(/<text([^>]*)>([^<]*)</g)].forEach((t) => {
    if (t[2] === '2.840') return;   // màn hình máy thật dùng dấu chấm ở cả hai ngôn ngữ (SGK tr.11)
    if (!/class="en"/.test(t[1])) assert.ok(!/\d\.\d/.test(t[2]), where + ' VI decimal comma: ' + t[2]);
    if (!/class="vi"/.test(t[1])) assert.ok(!/\d,\d/.test(t[2]), where + ' EN decimal point: ' + t[2]);
  }));
  const frame = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (en, y) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="20">Rừng</text><text class="en" x="100" y="' + y + '" text-anchor="middle" font-size="' + en + '">Forest</text></g>';
  deepEq(svgTextErrors(frame(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 63) + '</g>')), [], 'a good label passes');
  const bad = (w, inner, re) => assert.match(svgTextErrors(frame(w, inner)).join(' | '), re);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="20">Lệch phải</text>', /canvas/);
  bad(400, '<text x="390" y="56" text-anchor="start" font-size="20">Mép</text>', /canvas/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="20">Rừng xanh</text></g></g>', /canvas/);
  bad(400, '<text x="200" y="118" text-anchor="middle" font-size="20">Sát đáy</text>', /canvas/);
  bad(400, '<rect x="20" y="20" width="220" height="60"/><text x="200" y="56" text-anchor="middle" font-size="20">Lệch phải</text>', /box/);
  bad(400, pair(17, 63), /font-size 17/);
  bad(400, pair(18, 60), /gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="20">Rừng</text></g>', /font-size 10/);
  bad(400, '<text x="200" y="56" font-size="20">Rừng</text><text x="210" y="60" font-size="20">Cây</text>', /overlap/);
  bad(400, '<text x="100" y="40" font-size="20"><tspan x="380" dy="20">Rừng</tspan></text>', /canvas/);
  bad(640, '<text x="200" y="56" font-size="28">Rừng</text>', /width 640.*font-size 28/);
  bad(400, '<text x="200" y="56" font-size="20">Cơm &amp;amp; rau</text>', /amp/);
});
