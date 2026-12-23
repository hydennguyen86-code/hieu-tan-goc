'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

/* Luật 78: KL.i18n giả chỉ chứa hàm có thật trong REPO-GOC/js/i18n.js (KHÔNG có set) */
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
      return { tagName: tag, attrs, children: [], style: {}, setAttribute(k, v) { attrs[k] = String(v); }, getAttribute(k) { return attrs[k]; }, appendChild(c) { this.children.push(c); return c; } };
    }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/svg.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/s3-sneeze-cover/widgets.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/s3-sneeze-cover/lesson.js'), 'utf8'), ctx);
  return ctx;
}

function makeFakeDoc() {
  function makeEl(tag) {
    const attrs = {}, listeners = {}, children = [], cls = new Set();
    let _text = '';
    return {
      tagName: tag, attrs, children, style: {}, disabled: false, _html: '',
      set innerHTML(v) { this._html = String(v); },
      get innerHTML() { return this._html; },
      set textContent(v) { _text = String(v); children.length = 0; },
      get textContent() { return children.length ? children.map((c) => c.textContent || '').join('') : _text; },
      set className(v) { cls.clear(); String(v).split(/\s+/).filter(Boolean).forEach((c) => cls.add(c)); },
      get className() { return Array.from(cls).join(' '); },
      classList: { toggle(c, f) { if (f) cls.add(c); else cls.delete(c); } },
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return attrs[k]; },
      appendChild(c) { children.push(c); return c; },
      addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      dispatch(ev) { (listeners[ev] || []).forEach((fn) => fn({ target: this })); }
    };
  }
  return { createElement: makeEl, createElementNS: (ns, tag) => makeEl(tag) };
}

function walk(node, out) {
  out.push(node);
  (node.children || []).forEach((c) => walk(c, out));
  return out;
}

function assertMinViFontSize(svg, label, minSize) {
  const re = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let m;
  while ((m = re.exec(svg)) !== null) {
    if (/class="[^"]*\ben\b/.test(m[1])) continue;
    const fm = m[1].match(/font-size="(\d+(?:\.\d+)?)"/);
    if (fm) assert.ok(parseFloat(fm[1]) >= minSize, `${label}: font-size ${fm[1]} < ${minSize}`);
  }
}

function assertPhoneViFontSize(svg, label) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, `${label}: missing viewBox`);
  const vbW = parseFloat(vb[1]);
  const re = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let m;
  while ((m = re.exec(svg)) !== null) {
    if (/class="[^"]*\ben\b/.test(m[1])) continue;
    const fm = m[1].match(/font-size="(\d+(?:\.\d+)?)"/);
    if (fm) {
      const rendered = (parseFloat(fm[1]) * 340) / vbW;
      assert.ok(rendered >= 17.5, `${label}: rendered VI font ${rendered.toFixed(2)}px < 17.5px (fs=${fm[1]}, vbW=${vbW})`);
    }
  }
}

/* ================= Luật 91: đo chữ trong mọi SVG (hệ số rộng 0,55; mép 2..W-2; khung bên trong cách 8) ================= */
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': &amp;amp; hiện thành chữ &amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const m = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {   // translate / scale / rotate, theo thứ tự viết
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [];
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a));
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;   // khung xoay không phải khung chữ
      const p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a));
      const k = Math.hypot(m[0], m[1]), fs = numOf(a, 'font-size', 18), isEn = /\bclass="[^"]*\ben\b/.test(a);
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = numOf(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y += numOf(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, numOf(s.a, 'x', numOf(a, 'x', 0)), y);
        texts.push({ txt, x: p[0], y: p[1], fs: fs * k, isEn, bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);   // chỉ bỏ nền phủ hết khung
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && !t.isEn), ens = texts.filter((t) => t.bi === id && t.isEn);
    if (!vis.length || !ens.length) continue;
    const v = vis[vis.length - 1], e = ens[0];
    if (Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' < 1.1 x ' + v.fs + ' "' + e.txt + '"');
  }
  texts.forEach(({ txt, x, y, fs, anchor, isEn }) => {
    const min = isEn ? 18 : W < 400 ? 28 : 22;   // EN >= 18; VI >= 22 ở khung 400, >= 28 trong ô 200
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    assert.ok(y - 0.8 * fs >= 2 && y + 0.25 * fs <= +vb[2] - 2, where + ' canvas overflow (vertical) "' + txt + '" y=' + y.toFixed(1) + ' H=' + vb[2]);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 8 && right <= box.x + box.w - 8,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
      assert.ok(y + 0.25 * fs <= box.y + box.h - 2, where + ' box bottom "' + txt + '" y=' + y.toFixed(1) + ' in box to ' + (box.y + box.h));
    }
  });
}

/* ================= Đổi ngôn ngữ: css/app.css chỉ ẩn được chữ có lớp vi / en ================= */
function readTexts(svg, where) {   // mọi <text> cùng lớp và nhóm g.bi-svg chứa nó
  const out = [], stack = [0];
  let id = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    if (tok[0] === '</g>') stack.pop();
    else if (tok[1] !== undefined) stack.push(/\sclass="bi-svg[^"]*"/.test(tok[1]) ? ++id : stack[stack.length - 1]);
    else {
      const num = (k) => parseFloat((tok[2].match(new RegExp('\\s' + k + '="([^"]*)"')) || [])[1]);
      out.push({ cls: (tok[2].match(/\sclass="([^"]*)"/) || [, ''])[1], txt: tok[3].replace(/<[^>]+>/g, '').trim(), bi: stack[stack.length - 1],
        x: num('x'), y: num('y'), fs: num('font-size'), anchor: (tok[2].match(/\stext-anchor="([^"]*)"/) || [, 'start'])[1] });
    }
  }
  assert.ok(out.every((t) => ['', 'vi', 'en'].includes(t.cls)), where + ': lớp chữ lạ');
  return out;
}
const NEUTRAL = /^(?:[\d\s+−×=?]|km|m)+$/;   // số đo dùng chung hai ngôn ngữ
function checkSvgLang(svg, where) {
  const texts = readTexts(svg, where);
  texts.forEach((t) => {
    if (t.cls === '') { assert.match(t.txt, NEUTRAL, where + ': chữ «' + t.txt + '» không có lớp vi/en nên không đổi theo ngôn ngữ'); return; }
    assert.ok(t.bi, where + ': «' + t.txt + '» nằm ngoài g.bi-svg');
    assert.equal(texts.filter((o) => o.bi === t.bi && o.cls === 'vi').length, 1, where + ': cặp của «' + t.txt + '» phải có đúng một dòng vi');
    assert.equal(texts.filter((o) => o.bi === t.bi && o.cls === 'en').length, 1, where + ': cặp của «' + t.txt + '» phải có đúng một dòng en');
  });
  return texts;
}
function seen(svg, lang) {   // chữ bé thấy ở chế độ vi hoặc en
  return readTexts(svg, lang).filter((t) => t.cls === '' || t.cls === lang).map((t) => t.txt);
}
function checkSvgOverlap(svg, where) {   // chế độ VI+EN: không hai dòng chữ nào đè nhau
  const b = readTexts(svg, where).map((t) => {
    const w = t.txt.length * 0.55 * t.fs, l = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
    return { txt: t.txt, l, r: l + w, t: t.y - 0.72 * t.fs, b: t.y + 0.2 * t.fs };
  });
  b.forEach((p, i) => b.slice(i + 1).forEach((o) => assert.ok(p.r <= o.l || o.r <= p.l || p.b <= o.t + 0.01 || o.b <= p.t + 0.01, where + ': «' + p.txt + '» đè «' + o.txt + '»')));
}
function checkFigure(svg, where) { checkSvgTextBounds(svg, where); checkSvgLang(svg, where); checkSvgOverlap(svg, where); }
function figuresOf(L) {
  const out = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') { assert.ok(o.alt && o.alt.vi && o.alt.en, p + ': thiếu alt'); out.push({ where: p, svg: o.svg }); }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '/' + k); });
  })(L.steps, L.id);
  return out;
}

/* Luật 72: kiểm cân bằng độ dài lựa chọn và giới hạn < 50 ký tự lớp 3 */
function assertOptionBalance(L) {
  const mcqs = [];
  if (L.steps.hook && L.steps.hook.options) {
    mcqs.push({ id: 'hook', opts: L.steps.hook.options, ans: L.steps.hook.answer });
  }
  L.steps.why.blocks.forEach((b) => {
    if (b.type === 'check' && b.question.type === 'mcq') {
      mcqs.push({ id: b.question.id, opts: b.question.options, ans: b.question.options.findIndex((o) => o.correct) });
    }
  });
  [...L.steps.practice.questions, ...L.steps.apply.questions].forEach((q) => {
    if (q.type === 'mcq') {
      mcqs.push({ id: q.id, opts: q.options, ans: q.options.findIndex((o) => o.correct) });
    }
  });
  ['vi', 'en'].forEach((lang) => {
    let shortest = 0, longest = 0;
    mcqs.forEach((m) => {
      const lens = m.opts.map((o) => o.text[lang].length);
      const ansLen = lens[m.ans];
      const minL = Math.min(...lens), maxL = Math.max(...lens);
      assert.ok(maxL <= 50, `${m.id} (${lang}): option too long (${maxL} > 50)`);
      assert.ok(maxL / minL <= 1.35, `${m.id} (${lang}): option length spread too wide (${minL}..${maxL})`);
      if (ansLen === minL && lens.filter((x) => x === minL).length === 1) shortest++;
      if (ansLen === maxL && lens.filter((x) => x === maxL).length === 1) longest++;
    });
    assert.ok(shortest / mcqs.length <= 0.4, `${lang}: correct is strictly shortest too often (${shortest}/${mcqs.length})`);
    assert.ok(longest / mcqs.length <= 0.4, `${lang}: correct is strictly longest too often (${longest}/${mcqs.length})`);
  });
}

test('s3-sneeze-cover: pure model gates on reach prediction (Rule 74), no leak on wrong guess, tracks all 4 methods', () => {
  const ctx = loadLessonEnv();
  const M = ctx.KL.models['s3-sneeze-cover/sneeze-lab'];
  const st = M.createModel();

  const wrong = M.submitPrediction(st, 'chair');
  assert.equal(wrong.correct, false);
  assert.equal(st.predicted, false);
  assert.ok(!/1 đến 2 m|1–2 m/i.test(wrong.msg.vi), 'Rule 60: wrong guess must not leak exact distance');

  assert.doesNotMatch(wrong.msg.vi + ' ' + wrong.msg.en, /bàn gần|bàn bạn|nearby|desk/i, 'Đoán sai chỉ gợi ý, không đọc đáp án');

  const right = M.submitPrediction(st, 'nearby');
  assert.equal(right.correct, true);
  assert.equal(M.getTaskStates(st)['predict-reach'], true);
  assert.equal(M.getTaskStates(st)['compare-all'], false);

  M.selectMethod(st, 'palm');
  M.selectMethod(st, 'elbow');
  M.selectMethod(st, 'tissue');
  assert.equal(M.getTaskStates(st)['compare-all'], true);
});

test('s3-sneeze-cover: widget uses KL.i18n.node (Rule 78) and ctx.done (Rule 81), highlights dirty shared items on palm, Rule 91 font', () => {
  const ctx = loadLessonEnv();
  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  const done = {};
  ctx.KL.widgets['s3-sneeze-cover/sneeze-lab'](host, { done(id) { done[id] = true; } });

  const all = walk(host, []);
  const modePalm = all.find((e) => e.tagName === 'button' && e.getAttribute('data-mode') === 'palm');
  assert.equal(modePalm.disabled, true);

  // Mọi trạng thái của sơ đồ: chữ vừa khung, mỗi nhãn có cặp vi / en nên đổi đúng ngôn ngữ, không đè nhau
  const svgEl = all.find((e) => e.tagName === 'svg');
  const checkState = (where) => {
    const s = `<svg viewBox="${svgEl.getAttribute('viewBox')}">${svgEl.innerHTML}</svg>`;
    assertPhoneViFontSize(s, 'widget-svg ' + where);
    checkFigure(s, 'widget-svg ' + where);
    const vi = seen(s, 'vi'), en = seen(s, 'en');
    assert.equal(vi.length, 5);
    assert.equal(en.length, 5);
    ['Bé', 'Bàn bạn', 'Tay cửa', 'Hộp bút'].forEach((t) => assert.ok(vi.includes(t) && !en.includes(t), where + ': ' + t));
    ['Child', 'Friend', 'Door', 'Pens'].forEach((t) => assert.ok(en.includes(t) && !vi.includes(t), where + ': ' + t));
    // vùng giọt (tâm ở miệng, quay về phía trước) nằm trọn trong khung 10..390 × 62..310
    const z = s.match(/<path d="M([\d.]+),([\d.]+) l[^"]*"[^>]*data-spray-r="(\d+)"/);
    if (z) assert.ok(+z[1] + +z[3] <= 390 && +z[2] - +z[3] / 2 >= 62 && +z[2] + +z[3] / 2 <= 310, where + ': vùng giọt ra ngoài khung');
    return { s, r: z && +z[3] };
  };
  assert.equal(checkState('chưa đoán').r, null);

  all.find((e) => e.tagName === 'button' && e.getAttribute('data-pred') === 'nearby').dispatch('click');
  assert.equal(modePalm.disabled, false);
  assert.equal(done['predict-reach'], true);

  assert.equal(checkState('không che').r, 135);
  modePalm.dispatch('click');
  assert.equal(svgEl.innerHTML.match(/data-shared-dirty="1"/g).length, 2);
  assert.equal(checkState('bàn tay').r, 28);
  ['elbow', 'tissue'].forEach((id) => {
    all.find((e) => e.tagName === 'button' && e.getAttribute('data-mode') === id).dispatch('click');
    checkState(id);
    assert.ok(!svgEl.innerHTML.includes('data-shared-dirty="1"'));
  });
  assert.equal(done['compare-all'], true);
});

test('s3-sneeze-cover: Grade 3 Rule 43, Rule 72 option balance, Rule 91 SVG check, language switch, version 4', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['s3-sneeze-cover'];
  assert.ok(L);
  assert.equal(L.version, 4);
  assert.equal(L.steps.hook.answer, 2);

  const textBlob = JSON.stringify({
    summary: L.summary,
    terms: L.terms,
    hook: { s: L.steps.hook.scenario, p: L.steps.hook.prompt, o: L.steps.hook.options, r: L.steps.hook.reveal },
    practice: L.steps.practice.questions.map((x) => ({ p: x.prompt, o: x.options, e: x.explain })),
    apply: L.steps.apply.questions.map((x) => ({ p: x.prompt, o: x.options, e: x.explain }))
  });
  assert.ok(!/%|>=|<=|≥|≤/.test(textBlob), 'Grade 3 text must not use %, >=, <=, ≥, ≤');
  assert.ok(!/\d[.,]\d/.test(textBlob), 'Grade 3 text must not use decimal numbers');
  assert.ok(!/sạch hết mầm bệnh/i.test(textBlob), 'Calibrated wording: never claim 100% germ elimination');
  assert.ok(!/1–2 m|1-2 m/i.test(L.steps.why.blocks[0].items[0].svg), 'Rule 52: figWhyDroplets must not leak 1–2 m');

  assertOptionBalance(L);

  const p2 = L.steps.practice.questions.find((x) => x.id === 's3sc-p2');
  const p6 = L.steps.practice.questions.find((x) => x.id === 's3sc-p6');
  assert.equal(p2.type, 'mcq');
  assert.equal(p6.type, 'mcq');
  assert.equal(4 * 5 - 2 * 8, 4);

  const right = (id) => {
    const q = [L.steps.why.blocks[2].question, ...L.steps.practice.questions, ...L.steps.apply.questions].find((x) => x.id === id);
    const ok = q.options.filter((o) => o.correct);
    assert.equal(ok.length, 1, id + ': đúng một đáp án');
    return { q, vi: ok[0].text.vi, en: ok[0].text.en };
  };
  ['s3sc-w1', 's3sc-p1', 's3sc-p3', 's3sc-p5', 's3sc-p6', 's3sc-a1', 's3sc-a2', 's3sc-a3', 's3sc-a4'].forEach((id) => assert.equal(right(id).q.options.findIndex((o) => o.correct), 0));
  assert.equal(right('s3sc-p2').q.options.findIndex((o) => o.correct), 1);

  // p4: ghế cách nhau 1 m, bạn ho ngồi ghế 2, giọt lớn rơi trong khoảng 2 m → chỉ một ghế xa hơn 2 m
  const far = [1, 2, 3, 4, 5].filter((c) => Math.abs(c - 2) * 1 > 2);
  assert.deepEqual(far, [5]);
  assert.equal(right('s3sc-p4').vi, 'Ghế ' + far[0]);
  assert.equal(right('s3sc-p4').en, 'Chair ' + far[0]);
  const chairs = right('s3sc-p4').q.figure.svg;
  ['vi', 'en'].forEach((lang) => {   // chỉ xem một ngôn ngữ vẫn đủ số ghế và khoảng cách
    const t = seen(chairs, lang);
    assert.deepEqual(t.filter((x) => /^\d$/.test(x)), ['1', '2', '3', '4', '5']);
    assert.equal(t.filter((x) => x === '1 m').length, 4);
    assert.ok(!t.some((x) => /[23] m/.test(x)), 'hình không cộng sẵn khoảng cách');
  });
  const xs = [...chairs.matchAll(/<text x="(\d+)"[^>]*>([1-5])<\/text>/g)].map((x) => +x[1]);
  assert.deepEqual(xs.slice(1).map((x, i) => x - xs[i]), [80, 80, 80, 80], '1 m = 80 px');
  const seats = [...chairs.matchAll(/<rect x="[\d.]+" y="166" width="42"[^>]*fill="([^"]+)"/g)].map((x) => x[1]);
  assert.equal(seats.length, 5);
  assert.equal(new Set(seats).size, 1, 'năm ghế cùng một màu, không gợi ý');

  // 38 °C là số đo của Minh, không phải ngưỡng sốt
  assert.doesNotMatch(JSON.stringify(L), /từ 38 °C trở lên|38 °C or higher/i);

  // hình mở bài không có chữ và ba ô cùng màu
  assert.equal(readTexts(L.steps.hook.figure.svg, 'hook').length, 0);
  assert.equal(new Set([...L.steps.hook.figure.svg.matchAll(/<rect [^>]*width="124"[^>]*fill="([^"]+)" stroke="([^"]+)"/g)].map((x) => x[1] + x[2])).size, 1);

  const svgs = figuresOf(L);
  assert.equal(svgs.length, 8);
  svgs.forEach(({ where, svg }) => {
    assertMinViFontSize(svg, where, 22);
    assertPhoneViFontSize(svg, where);
    checkFigure(svg, where);
  });
  assert.ok(L.videos.every((v) => v.kind === 'search' || (v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url))));
});

test('s3-sneeze-cover: các ca âm của bộ đo chữ, đổi ngôn ngữ và đè chữ', () => {
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="22">Rừng</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Forest</text></g>';
  // nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg'), re);
  bad(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="22">Chuỗi chữ rất dài</text>', /box overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="190" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="22">Tràn mép</text>', /canvas overflow/);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">Rừng xanh</text></g></g>', /canvas overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="130" y="78" text-anchor="middle" font-size="22">Chạm đáy</text>', /box bottom/);
  bad(400, '<text x="200" y="117" text-anchor="middle" font-size="22">Chạm đáy</text>', /vertical/);
  bad(400, pair(17, 65), /font-size 17 < 18/);
  bad(400, pair(18, 63), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="22">Rừng</text></g>', /font-size 11 < 22/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">Rừng</text>', /font-size 22 < 28/);
  bad(480, '<text x="200" y="56" text-anchor="middle" font-size="22">Rừng</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="22">Cơm &amp;amp; rau</text>', /amp/);
  // đổi ngôn ngữ
  const lang = (inner) => checkSvgLang(svg(400, inner), 'neg');
  lang(pair(18, 65) + '<text x="200" y="100" font-size="22">250 + 350 m</text>');
  assert.throws(() => lang('<text x="100" y="40" font-size="22">Rừng</text><text class="en" x="100" y="65" font-size="18">Forest</text>'), /không có lớp vi\/en/);
  assert.throws(() => lang('<text class="vi" x="100" y="40" font-size="22">Rừng</text><text class="en" x="100" y="65" font-size="18">Forest</text>'), /ngoài g.bi-svg/);
  assert.throws(() => lang('<g class="bi-svg"><text class="vi" x="100" y="40" font-size="22">Rừng</text></g>'), /đúng một dòng en/);
  assert.throws(() => checkSvgOverlap(svg(400, pair(18, 65) + '<text x="110" y="62" text-anchor="middle" font-size="22">1 m</text>'), 'neg'), /đè/);
});
