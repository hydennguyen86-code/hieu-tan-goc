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
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/s3-helmet-fit/widgets.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/s3-helmet-fit/lesson.js'), 'utf8'), ctx);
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
      assert.ok(maxL / minL <= 1.35, `${m.id} (${lang}): option length spread too wide (${minL}..${maxL})`);
      if (ansLen === minL && lens.filter((x) => x === minL).length === 1) shortest++;
      if (ansLen === maxL && lens.filter((x) => x === maxL).length === 1) longest++;
    });
    assert.ok(shortest / mcqs.length <= 0.4, `${lang}: correct is strictly shortest too often (${shortest}/${mcqs.length})`);
    assert.ok(longest / mcqs.length <= 0.4, `${lang}: correct is strictly longest too often (${longest}/${mcqs.length})`);
  });
}

test('s3-helmet-fit: pure model requires 2 brow fingers and 1 chin finger for safe fit', () => {
  const ctx = loadLessonEnv();
  const M = ctx.KL.models['s3-helmet-fit/helmet-fit'];
  const st = M.createModel();
  assert.equal(M.evaluateFit(st).allOk, false);

  M.stepTilt(st, -1);
  M.stepTilt(st, -1);
  assert.equal(st.tilt, 2);
  assert.equal(M.getTaskStates(st)['fix-forehead'], true);
  assert.equal(M.getTaskStates(st)['fix-strap'], false);

  M.stepStrap(st, -1);
  M.stepStrap(st, -1);
  assert.equal(st.strap, 1);
  assert.equal(M.evaluateFit(st).allOk, true);
  assert.equal(M.getTaskStates(st)['fix-strap'], true);
});

test('s3-helmet-fit: widget uses KL.i18n.node (Rule 78) and ctx.done (Rule 81), reaches safe fit via buttons, Rule 77 font', () => {
  const ctx = loadLessonEnv();
  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  const done = {};
  ctx.KL.widgets['s3-helmet-fit/helmet-fit'](host, { done(id) { done[id] = true; } });

  const all = walk(host, []);
  const tiltDown = all.find((e) => e.tagName === 'button' && e.getAttribute('data-action') === 'tilt-down');
  const strapTight = all.find((e) => e.tagName === 'button' && e.getAttribute('data-action') === 'strap-tight');
  const svgEl = all.find((e) => e.tagName === 'svg');

  assert.ok(svgEl.innerHTML.includes('data-fit-ok="0"'));
  tiltDown.dispatch('click');
  tiltDown.dispatch('click');
  assert.equal(done['fix-forehead'], true);

  strapTight.dispatch('click');
  strapTight.dispatch('click');
  assert.equal(done['fix-strap'], true);
  assert.ok(svgEl.innerHTML.includes('data-fit-ok="1"'));
  assertPhoneViFontSize(`<svg viewBox="${svgEl.getAttribute('viewBox')}">${svgEl.innerHTML}</svg>`, 'widget-svg');
});

test('s3-helmet-fit: Grade 3 Rule 43, Rule 72 balance, Rule 76/77 fonts incl. hook/connect/summary/kp, Rule 80 law', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['s3-helmet-fit'];
  assert.ok(L);
  assert.equal(L.steps.hook.answer, 1);

  const textBlob = JSON.stringify({
    summary: L.summary,
    terms: L.terms,
    hook: { s: L.steps.hook.scenario, p: L.steps.hook.prompt, o: L.steps.hook.options, r: L.steps.hook.reveal },
    practice: L.steps.practice.questions.map((x) => ({ p: x.prompt, o: x.options, e: x.explain })),
    apply: L.steps.apply.questions.map((x) => ({ p: x.prompt, o: x.options, e: x.explain }))
  });
  assert.ok(!/%|>=|<=|≥|≤/.test(textBlob), 'Grade 3 text must not use %, >=, <=, ≥, ≤');
  assert.ok(!/\d[.,]\d/.test(textBlob), 'Grade 3 text must not use decimal numbers');

  assertOptionBalance(L);

  const p2 = L.steps.practice.questions.find((x) => x.id === 's3hf-p2');
  const p6 = L.steps.practice.questions.find((x) => x.id === 's3hf-p6');
  assert.equal(p2.type, 'mcq');
  assert.equal(53 - 51, 2);
  assert.equal(p6.answer, 2021 + 5);
  assert.match(p6.prompt.vi, /sản xuất năm 2021.*mua mũ năm 2023.*sau 5 năm kể từ năm sản xuất/);
  assert.deepEqual(Array.from(p6.commonErrors, (e) => e.value), [2023 + 5]);
  assert.doesNotMatch(p6.wrongFeedback.vi + p6.wrongFeedback.en + p6.commonErrors[0].feedback.vi + p6.commonErrors[0].feedback.en, /2026/);

  const svgs = [
    ['hook', L.steps.hook.figure.svg],
    ['why-0', L.steps.why.blocks[0].items[0].svg],
    ['why-1', L.steps.why.blocks[0].items[1].svg],
    ['summary', L.steps.summary.figure.svg],
    ['connect', L.steps.practice.questions.find((x) => x.id === 's3hf-p4').figure.svg]
  ];
  L.steps.summary.keyPoints.forEach((kp, i) => svgs.push(['kp-' + i, kp.svg]));
  svgs.forEach(([name, svg]) => {
    assertMinViFontSize(svg, name, 22);
    assertPhoneViFontSize(svg, name);
  });
  assert.ok(L.videos.every((v) => v.kind === 'search' || (v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url))));
});

/* ================= Luật 91: khung rộng <= 400, cỡ chữ, vừa khung và vừa hộp theo text-anchor (cộng dồn <g transform>), giãn dòng VI/EN >= 1,1 ================= */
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

/** Đổi ngôn ngữ: mọi chữ trong hình là một cặp vi/en trong <g class="bi-svg">, hoặc là số đo / dấu hỏi viết giống nhau ở cả hai thứ tiếng. */
function checkLanguagePairs(svg, where) {
  const pairs = [...svg.matchAll(/<g class="bi-svg"><text\b([^>]*)>([^<]*)<\/text><text\b([^>]*)>([^<]*)<\/text><\/g>/g)];
  pairs.forEach((p) => {
    assert.match(p[1], /\sclass="vi"/, where + ': dòng Việt thiếu class vi');
    assert.match(p[3], /\sclass="en"/, where + ': dòng Anh thiếu class en');
    assert.ok(p[2].trim() && p[4].trim(), where + ': cặp nhãn trống');
    assert.doesNotMatch(p[4], /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i, where + ': dòng Anh có chữ Việt');
  });
  const alone = svg.replace(/<g class="bi-svg"><text\b[^>]*>[^<]*<\/text><text\b[^>]*>[^<]*<\/text><\/g>/g, '');
  [...alone.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].forEach((t) => {
    assert.doesNotMatch(t[1], /\sclass="[^"]*\b(vi|en)\b/, where + ': chữ "' + t[2] + '" có class vi/en mà không có cặp');
    assert.match(t[2], /^(\?|\d+( (cm|mm|m))?)$/, where + ': chữ "' + t[2] + '" không đổi theo ngôn ngữ');
  });
}
/** Các chữ bé thấy trong hình khi chỉ bật một thứ tiếng. */
const seen = (svg, lang) => [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].filter((t) => !new RegExp('\\sclass="' + (lang === 'vi' ? 'en' : 'vi') + '"').test(t[1])).map((t) => t[2]);
function allSvgs(L) {
  const out = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') out.push({ where: p, svg: o.svg });
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '/' + k); });
  })(L, '');
  return out;
}

/** Mọi trạng thái của widget: 5 mức vành mũ x 4 mức quai. */
function widgetStates() {
  const out = [];
  for (let tilt = 0; tilt <= 4; tilt++) for (let strap = 0; strap <= 3; strap++) {
    const ctx = loadLessonEnv(), doc = makeFakeDoc(), host = doc.createElement('div');
    ctx.document = doc;
    host.ownerDocument = doc;
    const said = [];
    ctx.KL.i18n.node = (b) => { said.push(b); return { nodeType: 3, textContent: b.vi }; };
    ctx.KL.widgets['s3-helmet-fit/helmet-fit'](host, { done() {} });
    const all = walk(host, []), press = (id, n) => { for (let i = 0; i < n; i++) all.find((e) => e.getAttribute && e.getAttribute('data-action') === id).dispatch('click'); };
    press('tilt-down', 4 - tilt);
    press('strap-tight', 3 - strap);
    const el = all.find((e) => e.tagName === 'svg');
    out.push({ tilt, strap, where: 'widget trán ' + tilt + ', cằm ' + strap, svg: '<svg viewBox="' + el.getAttribute('viewBox') + '">' + el.innerHTML + '</svg>', stats: said[said.length - 1] });
  }
  return out;
}

test('s3-helmet-fit: version 3 và luật 91, đổi ngôn ngữ ở mọi hình của bài', () => {
  const L = loadLessonEnv().KL.lessons['s3-helmet-fit'];
  assert.equal(L.version, 3);
  const svgs = allSvgs(L);
  assert.equal(svgs.length, 8);
  svgs.forEach(({ where, svg }) => { checkSvgTextBounds(svg, where); checkLanguagePairs(svg, where); });
});

test('s3-helmet-fit: 20 trạng thái widget đúng luật 91, quai luôn vòng dưới cằm, EN "1 finger" / "2 fingers"', () => {
  const states = widgetStates();
  assert.equal(states.length, 20);
  states.forEach(({ tilt, strap, where, svg, stats }) => {
    checkSvgTextBounds(svg, where);
    checkLanguagePairs(svg, where);
    assert.match(svg, new RegExp('data-tilt="' + tilt + '"'));
    const s = svg.match(/data-strap="(\d)" data-low="([\d.]+)" data-chin="([\d.]+)"/).slice(1).map(Number);
    assert.equal(s[0], strap);
    assert.equal(s[1] - s[2], strap * 10 + 3, where + ': quai cách cằm đúng số ngón');
    assert.equal((svg.match(/data-finger="1"/g) || []).length, tilt + strap, where + ': số ngón tay vẽ ra');
    const en = seen(svg, 'en').join(' | ') + ' | ' + stats.en;
    assert.doesNotMatch(en, /(^|\D)1 fingers|[02-9] finger(?!s)/, where);
    const f = (n) => n + (n === 1 ? ' finger' : ' fingers');
    assert.ok(en.includes('Brow: ' + f(tilt)) && en.includes('Chin: ' + f(strap)), where);
    assert.ok(seen(svg, 'vi').includes('Trán: ' + tilt + ' ngón') && seen(svg, 'vi').includes('Cằm: ' + strap + ' ngón'), where);
  });
});

test('s3-helmet-fit: hình p4 có đủ ba số ở từng thứ tiếng, xốp vẽ đúng tỉ lệ 2 px cho 1 mm, một màu, không gợi ý', () => {
  const L = loadLessonEnv().KL.lessons['s3-helmet-fit'];
  const p4 = L.steps.practice.questions.find((x) => x.id === 's3hf-p4'), svg = p4.figure.svg;
  ['vi', 'en'].forEach((lang) => assert.deepEqual(seen(svg, lang), ['24 mm', '24 mm', '16 mm'], lang));
  const labels = [...svg.matchAll(/<text\b([^>]*)>/g)].map((t) => t[1].match(/fill="([^"]+)"/)[1]);
  assert.equal(new Set(labels).size, 1, 'ba số cùng một màu');
  const gaps = [...svg.matchAll(/<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"[^>]*stroke="([^"]+)"[^>]*data-mm="(\d+)" data-deg="(\d+)"/g)];
  assert.deepEqual(gaps.map((g) => [+g[7], +g[6]]), [[150, 24], [90, 24], [30, 16]]);
  gaps.forEach((g) => assert.ok(Math.abs(Math.hypot(g[1] - g[3], g[2] - g[4]) + 2 - g[6] * 2) < 0.3, 'mũi đo ' + g[6] + ' mm'));
  assert.equal(new Set(gaps.map((g) => g[5])).size, 1, 'ba mũi đo cùng một màu');
  // đường viền xốp: bề dày tại góc 150, 90, 30 độ đúng 24, 24, 16 mm
  const foam = svg.match(/<path d="([^"]+)"[^>]*data-part="foam"/)[1], pts = foam.split(' L').slice(1).map((p) => p.replace(' Z', '').split(',').map(Number));
  assert.equal(pts.length, 37);
  const top = pts[18], cx = top[0], cy = pts[0][1], R = (Number(foam.match(/ A([\d.]+),/)[1]));
  [[30, 24], [18, 24], [6, 16]].forEach(([i, mm]) => assert.ok(Math.abs(R - Math.hypot(pts[i][0] - cx, pts[i][1] - cy) - mm * 2) < 0.3, 'xốp ở điểm ' + i));
  assert.doesNotMatch(p4.figure.alt.vi + p4.prompt.vi, /lún|mỏng|8 mm/);
  const right = p4.options.filter((o) => o.correct);
  assert.deepEqual(Array.from(right, (o) => o.text.vi), ['Phía sau, vì xốp mỏng đi ' + (24 - 16) + ' mm']);
});

test('s3-helmet-fit: mở bài có người lớn đưa đi khám, hình không nói trước đáp án', () => {
  const L = loadLessonEnv().KL.lessons['s3-helmet-fit'], h = L.steps.hook;
  assert.match(h.scenario.vi, /đưa An đi khám/);
  assert.match(h.reveal.vi, /Bị va đầu thì con báo người lớn ngay/);
  assert.deepEqual(seen(h.figure.svg, 'vi'), ['?']);
  assert.doesNotMatch(h.scenario.vi + h.prompt.vi + h.figure.alt.vi, /xốp|lún|thay|đổi/);
  assert.doesNotMatch(JSON.stringify(L.steps.summary), /mát|khô|kệ|cool|dry|shelf/, 'a4 chưa được nói trước');
  assert.doesNotMatch(L.steps.apply.intro.vi, /tem|CR|kính|cài quai/);
});

test('s3-helmet-fit: các phép đo hình bắt được lỗi cài sẵn', () => {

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
  // bộ lọc ngôn ngữ
  checkLanguagePairs(svg(400, pair(18, 65) + '<text x="50" y="50" font-size="22">24 mm</text>'), 'pos');
  assert.throws(() => checkLanguagePairs(svg(400, '<text x="50" y="50" font-size="22">Rừng</text>'), 'neg'), /không đổi theo ngôn ngữ/);
  assert.throws(() => checkLanguagePairs(svg(400, '<text class="vi" x="50" y="50" font-size="22">Rừng</text>'), 'neg'), /không có cặp/);
  assert.throws(() => checkLanguagePairs(svg(400, '<g class="bi-svg"><text x="50" y="50" font-size="22">Rừng</text><text class="en" x="50" y="75" font-size="18">Forest</text></g>'), 'neg'), /thiếu class vi/);
});
