/* [Qoder-dot9] m3-roman — Số La Mã. Chứng minh: schema sạch, id duy nhất, multi hợp lệ,
 * explore đi tới được từng task, en không dấu Việt, cỡ chữ Việt >= 22, và widget không tự tick
 * trước khi con tương tác. Bài chưa có dòng trong lessons/manifest.js nên test tự thêm Row
 * đúng cách tests/m3-measure.test.js đã làm. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm3-roman', WIDGET = ID + '/numeral-desk';
const ROW = {
  id: ID, grade: 3, subject: 'math', owner: 'Qoder-dot9',
  title: { vi: 'Số La Mã', en: 'Roman numerals' },
  ref: { vi: 'Toán 3 · Số La Mã (I, V, X, L, C)', en: 'Math 3 · Roman numerals (I, V, X, L, C)' },
  prerequisites: [], related: ['m3-clock', 'm3-numbers-10000']
};

const env = load({ lessons: ['m3-clock', 'm3-numbers-10000'] });
const { KL } = env;
if (!KL.nodes[ID]) KL.defineManifest({ version: KL.manifest.version, lessons: KL.manifest.lessons.concat([ROW]) });
env.run('lessons/' + ID + '/widgets.js');
env.run('lessons/' + ID + '/lesson.js');

const lesson = KL.lessons[ID];
const steps = lesson.steps;
const m = KL.widgets[WIDGET].model;
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const words = (s) => String(s).replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const YOUNG = { chain: 14, text: 20, callout: 32, check: 22, keyPoint: 8 };
const allQuestions = [].concat(
  steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
  steps.practice.questions, steps.apply.questions);

/* ============================================================ 1) schema và id */
test('bài qua validator mà không cảnh báo nào', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.deepEqual(env.warnings, [], 'no registration warnings');
  assert.equal(lesson.version, 8, 'nâng cấp NC-NEON-02: sửa luật 43, lộ đáp án, cân phương án (version 8)');
  assert.equal(lesson.owner, 'Qoder-dot9');
});

test('kể cả khi coordinator khai prerequisites, bài vẫn sạch', () => {
  [[], ['m3-clock'], ['m3-clock', 'm3-numbers-10000']].forEach((prerequisites) => {
    const nodes = Object.assign({}, KL.nodes);
    nodes[ID] = Object.assign({}, ROW, { prerequisites });
    assert.deepEqual(Array.from(KL.validate.lesson(lesson, { nodes, widgets: KL.widgets })), [], prerequisites.join(','));
  });
});

test('mọi id duy nhất: câu hỏi, thẻ ôn, nhiệm vụ khám phá', () => {
  const ids = allQuestions.map((q) => q.id)
    .concat(steps.review.cards.map((c) => c.id))
    .concat(steps.explore.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length, 'duplicate id: ' + ids.filter((x, i) => ids.indexOf(x) !== i).join(','));
  ids.forEach((id) => assert.ok(/^[a-z0-9][a-z0-9-]*$/.test(id), id));
});

test('đủ số lượng từng bước, practice có find-error + what-if, <= 2 câu tính', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.ok(steps.explore.tasks.length >= 2 && steps.explore.tasks.length <= 5);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true), 'the widget ticks the tasks itself');
  const blocks = steps.why.blocks;
  assert.ok(blocks.length >= 3 && blocks.length <= 14);
  assert.equal(blocks.filter((b) => b.type === 'chain').length >= 1, true);
  assert.equal(blocks.filter((b) => b.type === 'check').length >= 1, true);
  const kinds = steps.practice.questions.map((q) => q.kind);
  assert.ok(kinds.includes('find-error') && kinds.includes('what-if'));
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2, kinds.join(','));
  const applyGraded = steps.apply.questions.filter((q) => q.type !== 'open');   // + one own-words question
  assert.ok(applyGraded.length >= 2 && applyGraded.length <= 5);
  assert.ok(steps.apply.questions.length - applyGraded.length <= 1);
  assert.ok(steps.apply.mission.vi.length > 10);
  assert.ok(steps.review.cards.length >= 5 && steps.review.cards.length <= 10);
});

test('mỗi câu multi có >= 2 đáp án đúng và >= 1 đáp án sai, ai cũng có feedback', () => {
  const multis = allQuestions.filter((q) => q.type === 'multi');
  assert.ok(multis.length >= 1, 'bài phải có ít nhất một câu multi');
  multis.forEach((q) => {
    assert.ok(q.options.length >= 4 && q.options.length <= 5, q.id);
    const ok = q.options.filter((o) => o.correct).length;
    assert.ok(ok >= 2 && ok < q.options.length, q.id + ' đúng ' + ok + '/' + q.options.length);
    q.options.forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id));
  });
});

test('mọi phương án sai của mcq/order/classify/numeric có feedback hoặc wrongFeedback', () => {
  allQuestions.forEach((q) => {
    if (q.options) q.options.forEach((o) => assert.ok(String(o.feedback || '').length > 5, q.id + ' option feedback'));
    if (q.items) q.items.forEach((it) => assert.ok(q.type === 'order' ? String(q.wrongFeedback.vi).length > 5 : String(it.feedback.vi).length > 5, q.id));
    if (q.type === 'numeric') {
      assert.ok(String(q.wrongFeedback.vi).length > 5, q.id);
      q.commonErrors.forEach((c) => {
        assert.notEqual(c.value, q.answer, q.id + ' commonError phải khác đáp án');
        assert.ok(String(c.feedback.vi).length > 5, q.id);
      });
    }
  });
});

test('đáp án đúng không thường là phương án dài nhất (audit 30/11, giới hạn 40%)', () => {
  let n = 0, longest = 0; const hits = [];
  allQuestions.forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3 || q.options.filter((o) => o.correct).length !== 1) return;
    n++;
    const len = q.options.map((o) => o.text.vi.length), c = q.options.findIndex((o) => o.correct), max = Math.max(...len);
    if (len[c] === max && len.filter((l) => l === max).length === 1) { longest++; hits.push(q.id); }
  });
  assert.ok(n >= 5, 'bài phải có đủ câu mcq để xét: ' + n);
  assert.ok(longest / n <= 0.4, longest + '/' + n + ' câu có đáp án đúng dài nhất: ' + hits.join(', '));
});

/* ============================================================ 2) chữ ngắn, không in hoa giữa câu */
test('giới hạn chữ lớp 3: chain <= 14, text <= 20, callout <= 32, check <= 22, keyPoint <= 8', () => {
  steps.why.blocks.forEach((b) => {
    if (b.type === 'chain') b.items.forEach((it) => {
      assert.ok(it.svg && it.alt && it.text, 'chain item cần { svg, alt, text }');
      assert.ok(words(it.text.vi) <= YOUNG.chain, 'chain dài: ' + it.text.vi);
    });
    if (b.type === 'text') assert.ok(words(b.text.vi) <= YOUNG.text, 'text dài: ' + b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= YOUNG.callout, 'callout dài: ' + b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= YOUNG.check, 'check dài: ' + b.question.prompt.vi);
  });
  assert.ok(steps.summary.keyPoints.length >= 3 && steps.summary.keyPoints.length <= 6);
  steps.summary.keyPoints.forEach((k) => {
    assert.ok(k.svg && k.alt && k.text, 'keyPoint cần hình');
    assert.ok(words(k.text.vi) <= YOUNG.keyPoint, 'keyPoint dài: ' + k.text.vi);
  });
});

test('không viết IN HOA giữa câu để nhấn mạnh', () => {
  const bad = [];
  (function walk(o, path) {
    if (typeof o === 'string') {
      const clean = o.replace(/\*\*/g, '');
      const runs = clean.match(/\b\p{Lu}{2,}\b/gu) || [];
      runs.forEach((r) => { if (!/^[IVXLCDM]{2,6}$/.test(r)) bad.push(path + ': ' + r + ' trong “' + clean + '”'); });
      return;
    }
    if (Array.isArray(o)) return o.forEach((x, i) => walk(x, path + '[' + i + ']'));
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k !== 'svg' && k !== 'url') walk(o[k], path ? path + '.' + k : k); });
  })(steps, '');
  assert.deepEqual(bad, []);
});

/* ============================================================ 3) số và dấu tiếng Việt trong en */
test('chuỗi en không chứa dấu tiếng Việt, không dùng phẩy thập phân', () => {
  const bad = [];
  (function walk(o, path) {
    if (typeof o === 'string') return;
    if (o && typeof o === 'object' && typeof o.vi === 'string' && typeof o.en === 'string') {
      if (VI.test(o.en)) bad.push(path + ': en có dấu Việt — ' + o.en);
      if (o.vi === o.en && VI.test(o.vi)) bad.push(path + ': en chép nguyên văn tiếng Việt');
      if (/\d+,\d/.test(o.en)) bad.push(path + ': en dùng phẩy thập phân — ' + o.en);
      if (/\d{5,}/.test(o.vi)) bad.push(path + ': vi chưa nhóm nghìn bằng dấu cách — ' + o.vi);
      return;
    }
    if (Array.isArray(o)) return o.forEach((x, i) => walk(x, path + '[' + i + ']'));
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], path ? path + '.' + k : k); });
  })(Object.assign({}, lesson, { videos: lesson.videos, terms: lesson.terms }), '');
  assert.deepEqual(bad, []);
});

test('bài này không có số thập phân nào, nên không thể sai kiểu viết số', () => {
  const texts = JSON.stringify({ steps, terms: lesson.terms, summary: lesson.summary }).replace(/<svg[\s\S]*?<\/svg>/g, '');
  assert.equal(texts.match(/\d+[.,]\d/g), null, 'không dùng số thập phân ở bài Số La Mã');
});

/* ============================================================ 4) cỡ chữ trong SVG */
test('nhãn tiếng Việt trong mọi SVG của bài >= 22, không có cỡ chữ nhỏ', () => {
  const svgs = [];
  (function walk(o, path) {
    if (o && typeof o === 'object') {
      if (typeof o.svg === 'string') svgs.push([path, o.svg]);
      Object.keys(o).forEach((k) => walk(o[k], path ? path + '.' + k : k));
    }
  })(steps, '');
  assert.ok(svgs.length >= 12, 'bài phải có nhiều hình, thấy ' + svgs.length);
  svgs.forEach(([path, svg]) => {
    assert.ok(/^<svg[\s>]/.test(svg) && /viewBox=/.test(svg), path);
    const small = [];
    svg.replace(/<text([^>]*)>([\s\S]*?)<\/text>/g, (whole, attrs, body) => {
      const size = Number((attrs.match(/font-size="(\d+(?:\.\d+)?)"/) || [])[1]);
      if (VI.test(body) && !(size >= 22)) small.push(body.trim() + ' = ' + size);
      return whole;
    });
    assert.deepEqual(small, [], path + ' có chữ Việt quá nhỏ');
  });
});

/* ============================================================ 5) mô hình số La Mã đúng thật */
test('toRoman/toNumber đảo nhau với mọi số 1..20 (phạm vi lớp 3)', () => {
  assert.equal(m.toRoman(1), 'I');
  assert.deepEqual([1, 4, 5, 9, 10, 14, 15, 19, 20].map((n) => m.toRoman(n)), ['I', 'IV', 'V', 'IX', 'X', 'XIV', 'XV', 'XIX', 'XX']);
  for (let n = 1; n <= 20; n++) {
    const row = m.toRoman(n);
    assert.equal(m.toNumber(row), n, n + ' -> ' + row);
    assert.ok(m.isStandard(n, row), n + ' chuẩn là ' + row);
    assert.equal(row.split('').every((ch) => m.SYMBOLS.includes(ch)), true, row + ' chỉ dùng dấu đã học');
    row.split('').forEach((ch) => assert.ok(m.SYMBOLS.includes(ch), row + ' dùng dấu ngoài bài'));
  }
  assert.equal(m.toNumber(''), 0);
  assert.throws(() => m.toRoman(0), /1–20/);
  assert.throws(() => m.toRoman(21), /1–20/);
  assert.throws(() => m.toRoman(2.5), /1–20/);
});

test('lớp 3 chỉ học I, V, X (số đến 20): không chuỗi La Mã nào trong bài dùng L, C, D, M', () => {
  ['L', 'C', 'XL', 'M', 'D', 'MM', 'XLIVM', 'm', 'xivM'].forEach((row) => assert.throws(() => m.toNumber(row), /không có trong bài/, row));
  assert.deepEqual(Object.keys(m.VALUE).sort(), ['I', 'V', 'X']);
  const rows = (JSON.stringify(lesson).match(/\b[IVXLCDM]{2,6}\b/g) || []);
  assert.ok(rows.length > 10, 'bài có dùng số La Mã: ' + rows.length);
  assert.deepEqual(rows.filter((r) => /[LCDM]/.test(r)), []);
  rows.filter((r) => r !== 'IIII').forEach((r) => assert.ok(m.toNumber(r) <= 20, r + ' quá 20'));
});

test('quy tắc trừ: IV = 4, IX = 9, XIX = 19; hàng khác vẫn ra đúng giá trị', () => {
  assert.equal(m.toNumber('IV'), 4); assert.equal(m.toNumber('IX'), 9); assert.equal(m.toNumber('XIX'), 19);
  assert.equal(m.toNumber('VI'), 6); assert.equal(m.toNumber('XI'), 11); assert.equal(m.toNumber('XX'), 20);
  assert.equal(m.toNumber('IIII'), 4, 'IIII cũng bằng 4 nhưng không phải cách chuẩn');
  assert.equal(m.judge(4, 'IV').kind, 'ok');
  assert.deepEqual({ ...m.judge(4, 'IIII') }, { ok: false, kind: 'other', value: 4 });
  assert.equal(m.judge(4, 'VI').kind, 'high', 'VI là 6, lớn hơn 4');
  assert.equal(m.judge(9, 'VII').kind, 'low', 'VII là 7, bé hơn 9');
  assert.equal(m.judge(9, 'VIIII').kind, 'other', 'VIIII cũng 9 nhưng người ta viết IX');
  assert.equal(m.judge(14, 'XIV').ok, true);
});

test('so sánh hai hàng dấu: IX khác XI, XIV bé hơn XIX', () => {
  assert.equal(m.compare('IX', 'XI'), -1);
  assert.equal(m.compare('XI', 'IX'), 1);
  assert.equal(m.compare('XIV', 'XIX'), -1);
  assert.equal(m.compare('XIX', 'XX'), -1);
  assert.equal(m.compare('VII', 'VII'), 0);
  assert.equal(m.toNumber('IX') < m.toNumber('XI'), true);
});

test('mặt đồng hồ: 12 nhãn số La Mã, số 4 ghi IIII, không nhãn nào rỗng', () => {
  const labels = [];
  for (let i = 1; i <= 12; i++) labels.push(m.faceLabel(i));
  assert.deepEqual(labels, ['I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']);
  assert.equal(labels.filter((s) => !s).length, 0);
  assert.equal(m.faceLabel(4), 'IIII', 'thói quen thợ đồng hồ');
  assert.equal(m.faceLabel(7), 'VII');
  assert.throws(() => m.faceLabel(0), /1–12/);
  assert.throws(() => m.faceLabel(13), /1–12/);
});

/* ============================================================ 6) mọi task explore đều tới được bằng mô hình */
test('4 task xếp dấu tới được: mỗi số đích có hàng dấu ngắn hơn ô, chỉ dùng I V X', () => {
  const taskIds = [].concat(steps.explore.tasks.map((t) => t.id));
  assert.deepEqual(taskIds, ['four', 'nine', 'fourteen', 'nineteen', 'clock']);
  assert.deepEqual([].concat(m.TARGETS), [4, 9, 14, 19]);
  assert.deepEqual([].concat(m.SYMBOLS), ['I', 'V', 'X']);
  m.TARGETS.forEach((n) => {
    const row = m.toRoman(n);
    assert.ok(row.length <= m.MAX_ROW, n + ' cần ' + row.length + ' dấu');
    assert.equal(m.judge(n, row).ok, true, n + ' xếp bằng ' + row);
  });
});

test('task đồng hồ tới được: mỗi giờ có phương án đúng, hai giờ khác nhau là đủ tick', () => {
  assert.ok(m.HOURS.length >= 2);
  m.HOURS.forEach((h) => {
    const opts = m.hourOptions(h);
    assert.equal(opts.length, 3, h + ' giờ');
    assert.equal(new Set(opts).size, 3, opts.join(','));
    assert.ok(opts.includes(h), 'đáp án đúng phải có trong phương án');
    opts.forEach((o) => assert.ok(o >= 1 && o <= 12, String(o)));
  });
  assert.equal(m.nextHour(m.HOURS[m.HOURS.length - 1]), m.HOURS[0], 'nút “Giờ sau” quay vòng');
  assert.notEqual(m.nextHour(m.HOURS[0]), m.HOURS[0]);
});

/* ============================================================ 7) widget chạy trong fake DOM */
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
function click(node) { if (node.disabled) return; const ev = { target: node, type: 'click' }; for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev)); }

function mount() {
  const e = load({});
  e.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => e.run(f));
  const done = [];
  const host = e.ctx.document.createElement('div');
  const inst = e.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'widget mount được mà không lỗi');
  assert.deepEqual(e.warnings, [], 'mount không cảnh báo');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const press = (r, value) => {
    const hit = value === undefined ? role(r)
      : findAll(host, (n) => n.attrs['data-role'] === r && n.attrs['data-value'] === String(value))[0];
    assert.ok(hit, 'nút ' + r + '/' + value + ' phải tồn tại');
    click(hit);
  };
  return { host, done, role, press, text: (r) => role(r).textContent, html: () => findAll(host, (n) => n._html).map((n) => n._html).join('') };
}

test('widget không tự tick trước khi con chạm tay vào', () => {
  const w = mount();
  assert.deepEqual(w.done, [], 'vừa mở bảng đã có nhiệm vụ hoàn thành là sai');
  assert.ok(w.html().length > 500, 'có hình vẽ ngay từ đầu');
  assert.equal(/font-size="1[0-9]"/.test(w.html()), false, 'widget không dùng chữ dưới 20: ' + (w.html().match(/font-size="(\d+)"/g) || []).join(' '));
});

test('bàn “Xếp dấu”: hàng sai giá trị thì chưa tick, hàng chuẩn mới tick', () => {
  const w = mount();
  w.press('desk-check');                        // hàng còn trống
  assert.deepEqual(w.done, [], 'chưa xếp gì thì không được tick');
  w.press('target', 4);
  assert.equal(w.text('row'), '—', 'đổi số thì xoá hàng');
  ['I', 'I', 'I', 'I'].forEach(() => w.press('sym', 'I'));
  assert.equal(w.text('row'), 'IIII');
  w.press('desk-check');
  assert.deepEqual(w.done, [], 'IIII vẫn bằng 4 nhưng chưa phải cách chuẩn');
  assert.match(w.text('desk-msg'), /người ta viết IV/);
  w.press('clear');
  w.press('sym', 'I'); w.press('sym', 'V');
  assert.equal(w.text('row'), 'IV');
  w.press('desk-check');
  assert.deepEqual(w.done, ['four']);
  assert.match(w.text('desk-msg'), /Đúng/);
});

test('bàn “Xếp dấu”: đủ 4 số đích, mỗi số tick đúng một lần, và ô đầy thì chặn', () => {
  const w = mount();
  [[4, ['I', 'V'], 'four'], [9, ['I', 'X'], 'nine'], [14, ['X', 'I', 'V'], 'fourteen'], [19, ['X', 'I', 'X'], 'nineteen']].forEach(([n, row, task]) => {
    w.press('target', n);
    row.forEach((s) => w.press('sym', s));
    assert.ok(m.toRoman(n) === row.join(''), n + ' = ' + row.join(''));
    w.press('desk-check');
    assert.ok(w.done.includes(task), task + ' chưa tick');
    assert.deepEqual(w.done.filter((x) => x === task).length, 1, task + ' chỉ tick một lần');
  });
  assert.deepEqual(w.done, ['four', 'nine', 'fourteen', 'nineteen']);
  w.press('target', 19);
  for (let i = 0; i < m.MAX_ROW + 2; i++) w.press('sym', 'I');
  assert.equal(w.text('row').length, m.MAX_ROW, 'chặn ở ' + m.MAX_ROW + ' dấu');
  assert.match(w.text('desk-msg'), /Hàng đã đầy/);
  w.press('undo');
  assert.equal(w.text('row').length, m.MAX_ROW - 1, 'nút “Bỏ dấu cuối” xoá được một dấu');
});

test('bàn “Đồng hồ”: trả lời sai không tick, đúng hai giờ khác nhau thì tick', () => {
  const w = mount();
  w.press('tab-clock');
  assert.ok(/IIII/.test(w.html()), 'mặt đồng hồ ghi IIII ở chỗ số 4');
  const dialLabels = (w.html().match(/font-size="30"[^>]*>([IVX]+)<\/text>/g) || []);
  assert.equal(dialLabels.length, 12, 'đủ 12 nhãn trên mặt số');
  let currentHour = m.HOURS[0];
  const wrongOf = () => {
    const btns = findAll(w.role('clock-opt'), (n) => n.tag === 'button' && n.attrs['data-role'] === 'clock-opt');
    assert.ok(btns.every((b) => b.attrs['data-value'] !== undefined), 'mọi phương án giờ đều mang data-value');
    assert.equal(new Set(btns.map((b) => b.attrs['data-value'])).size, 3, btns.map((b) => b.attrs['data-value']).join(','));
    return btns.filter((b) => Number(b.attrs['data-value']) !== currentHour)[0];
  };
  click(wrongOf());
  assert.deepEqual(w.done, [], 'sai giờ thì không tick');
  assert.match(w.text('clock-msg'), /Chưa đúng/);
  w.press('clock-opt', m.HOURS[0]);
  assert.deepEqual(w.done, [], 'một giờ mới đúng thì chưa đủ');
  w.press('clock-next');
  currentHour = m.nextHour(m.HOURS[0]);
  assert.equal(currentHour, m.HOURS[1], 'nút “Giờ sau” đổi sang giờ khác');
  click(wrongOf());
  assert.deepEqual(w.done, []);
  w.press('clock-opt', currentHour);
  assert.deepEqual(w.done, ['clock'], 'hai giờ khác nhau => hoàn thành task');
});

test('nhiệm vụ explore khớp từng chữ với những gì widget làm', () => {
  const w = mount();
  const taskTexts = steps.explore.tasks.map((t) => t.text.vi);
  assert.equal(taskTexts.length, new Set(steps.explore.tasks.map((t) => t.id)).size);
  taskTexts.forEach((t) => assert.ok(t.length > 12 && words(t) <= 24, t));
  assert.match(taskTexts.join(' '), /Xếp dấu/);
  assert.match(taskTexts.join(' '), /Đồng hồ/);
  assert.match(taskTexts.join(' '), /19/);
  assert.deepEqual(w.done, [], 'chỉ đọc nhiệm vụ thì chưa xong');
});

/* ============================================================ 8) không có tiết học "chết": nội dung thật */
test('video chỉ dùng tìm kiếm, không bịa link watch', () => {
  lesson.videos.forEach((v) => {
    require('./helpers').assertVideo(v);
    assert.ok(v.source.length > 0);
  });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

test('bài không hứa “khớp SGK” trong nội dung; vị trí chương trình ghi ở chú thích cuối tệp', () => {
  const fs = require('fs'), path = require('path');
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  assert.equal(/SGK|sách giáo khoa|Kết nối tri thức|Cánh diều|Chân trời sáng tạo/i.test(JSON.stringify(lesson)), false, 'nội dung không được tuyên bố khớp SGK');
  assert.match(src, /Toán 3 KNTT tập hai, Bài 47/);
  assert.match(src, /m3-roman/);
});

test('giữ luật file:// : không fetch, không module, không emoji, chỉ link YouTube', () => {
  const fs = require('fs'), path = require('path');
  const src = ['lesson.js', 'widgets.js'].map((f) => fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, f), 'utf8')).join('\n');
  assert.equal(/\bfetch\s*\(|XMLHttpRequest|\bimport\s*\(|^\s*import\s|^\s*export\s/m.test(src), false, 'no fetch / XHR / ES modules');
  assert.equal(/https?:\/\/(?!www\.youtube\.com|youtu\.be|phet\.colorado\.edu|www\.w3\.org)/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')), false, 'chỉ được nhắc YouTube / PhET / w3.org');
  assert.equal(/[\u{1F300}-\u{1FAFF}]/u.test(src), false, 'không emoji');
  assert.deepEqual((src.match(/size: (1[0-9]|2[01])\b/g) || []), [], 'mọi cỡ chữ khai báo phải >= 22');
});

test('mở đầu có câu dự đoán với đáp án sai điển hình, kết luận chỉ ra vì sao', () => {
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12);
  lesson.terms.forEach((t) => assert.ok(t.note && t.note.vi && t.note.en, t.vi));
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 0);
  assert.ok(steps.hook.options.some((o, i) => i !== steps.hook.answer && /1 \+ 5 = 6/.test(o.text.vi)), 'phải có phương án cộng nhầm');
  assert.match(steps.hook.reveal.vi, /5 − 1 = 4/);
  assert.match(steps.hook.reveal.en, /5 - 1 = 4|5 − 1 = 4/);
  assert.ok(words(steps.hook.prompt.vi) <= 12);
});

test('rà 05/12: hình IX vẽ đúng 10 que (một que bị gạch), p-sum và p-error tính lại bằng mô hình', () => {
  const ix = steps.why.blocks[1].items[3];
  assert.match(ix.alt.vi, /10 que/);
  assert.equal((ix.svg.match(/width="9" height="34"/g) || []).length, 10, 'IX = 10 − 1: phải vẽ 10 que');
  const sum = KL.lessons[ID].steps.practice.questions.find((x) => x.id === 'p-sum');
  assert.equal(sum.answer, m.toNumber('XIV') + m.toNumber('VI'));
  assert.deepEqual([].concat(sum.commonErrors.map((e) => e.value)), [(10 + 1 + 5) + 6, 14 + 4], '22: đọc XIV thành 16; 18: đọc VI thành 4');
  const err = KL.lessons[ID].steps.practice.questions.find((x) => x.id === 'p-error');
  assert.equal(m.toNumber('VIIII'), 9, 'VIIII là 9, nên phản hồi phải nói 9 chứ không phải 8');
  assert.match(err.options[2].feedback.vi, /9/);
});

test('luật 91: mọi chữ nằm trong ô chữ nhật SVG đều vừa bề rộng ô', () => {
  const svgs = [];
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push({ p, svg: v.svg });
    Object.keys(v).forEach((k) => walk(v[k], p + '.' + k));
  })(lesson, 'lesson');
  assert.ok(svgs.length > 0);
  const num = (tag, k) => { const mm = tag.match(new RegExp(k + '="([\\d.]+)"')); return mm ? +mm[1] : null; };
  const bad = [];
  svgs.forEach(({ p, svg }) => {
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((x) => ({
      x: num(x[0], 'x') || 0, y: num(x[0], 'y') || 0, w: num(x[0], 'width') || 0, h: num(x[0], 'height') || 0,
      fill: (x[0].match(/fill="([^"]+)"/) || [])[1] || ''
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 380 && r.fill !== 'none');
    [...svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].forEach((x) => {
      const attrs = x[1], txt = x[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) return;
      const tx = num(attrs, 'x'), ty = num(attrs, 'y'), fs = num(attrs, 'font-size');
      if (tx === null || ty === null || fs === null) return;
      const isEn = /\bclass="[^"]*\ben\b/.test(attrs);
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h)
        .sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (!box) return;
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) bad.push(p + ': "' + txt + '" est=' + est.toFixed(1) + ' >= ' + (box.w - 16));
    });
  });
  assert.deepEqual(bad, [], bad.join('\n'));
});
