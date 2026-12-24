/* [Opus] p6-measuring widgets.
 * "p6-measuring/read-tool": the app shows one measuring tool (a ruler, a dial kitchen scale or a liquid thermometer) with a
 * seeded random range and division, and the end of a strip / the needle / the liquid column stopped exactly on one mark.
 * The child types the GHĐ (largest number written on the tool), the ĐCNN (the size of one division) and the reading.
 * Drawing rule: every mark is drawn at   start + k x (length / number of gaps)   so the gaps are equal, the last number
 * written is the GHĐ, and the reading sits on mark k exactly (the model and the drawing use the same scale object).
 * A tool whose worked answer has been opened ("Xem cách đọc") never counts any more, also after switching tools and coming back:
 * the child has to read another tool alone. "Dụng cụ khác" always brings a tool with another range or division.
 * Pure model: KL.widgets['p6-measuring/read-tool'].model (no DOM, unit-tested).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* The tools. min/max/step/label in the tool unit; label = the gap between two numbers written on the tool.
   * Every option keeps at most 70 gaps so the marks stay at least about 4.4 px apart in the 400-wide drawing,
   * and the written numbers stand at least 7 px apart (the app's bold font: about 0.62 of the type size per character).
   * No option is the ruler, dial or thermometer of a question of the lesson (c-ruler 0–20/0.5/2, c-dial 0–500/10/100, p-dcnn 2 °C in 5 gaps). */
  var TOOLS = {
    ruler: { unit: 'cm', name: { vi: 'Thước', en: 'Ruler' }, end: { vi: 'đầu băng giấy', en: 'the end of the paper strip' },
      options: [
        { min: 0, max: 10, step: 0.2, label: 1 },
        { min: 0, max: 10, step: 0.5, label: 1 },
        { min: 0, max: 15, step: 0.5, label: 5 },
        { min: 0, max: 25, step: 0.5, label: 5 },
        { min: 0, max: 20, step: 1, label: 5 },
        { min: 0, max: 30, step: 1, label: 5 }
      ] },
    scale: { unit: 'g', name: { vi: 'Cân đồng hồ', en: 'Dial scale' }, end: { vi: 'đầu kim', en: 'the tip of the needle' },
      options: [
        { min: 0, max: 3000, step: 100, label: 500 },
        { min: 0, max: 500, step: 20, label: 100 },
        { min: 0, max: 1000, step: 20, label: 200 },
        { min: 0, max: 1000, step: 50, label: 200 },
        { min: 0, max: 2000, step: 50, label: 500 }
      ] },
    thermo: { unit: '°C', name: { vi: 'Nhiệt kế', en: 'Thermometer' }, end: { vi: 'đầu cột chất lỏng', en: 'the top of the liquid column' },
      options: [
        { min: 35, max: 42, step: 0.1, label: 1, medical: true },
        { min: -10, max: 50, step: 1, label: 10 },
        { min: 0, max: 100, step: 5, label: 20 },
        { min: -20, max: 100, step: 5, label: 20 }
      ] }
  };
  var KINDS = ['ruler', 'scale', 'thermo'];

  /* mulberry32, same as KL.util.rng, copied so the model has no outside dependency */
  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s += 0x6D2B79F5; var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function decimals(x) { var s = String(x), i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; }
  function round(x, k) { var p = Math.pow(10, k); return Math.round(x * p) / p; }
  function near(a, b, eps) { return Math.abs(a - b) < (eps || 1e-6); }

  var model = {
    TOOLS: TOOLS, KINDS: KINDS,
    rng: rng,
    decimals: decimals,
    /** Number text: vi uses a decimal comma, en a decimal point; "−" for negatives; groups of 3 with a space from 1 000. */
    fmt: function (x, lang, k) {
      var v = round(x, k == null ? 6 : k), neg = v < 0, s = (k == null ? String(Math.abs(v)) : Math.abs(v).toFixed(k)), parts = s.split('.'), int = parts[0];
      if (int.length >= 4) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return (neg ? '−' : '') + int + (parts.length > 1 ? (lang === 'en' ? '.' : ',') + parts[1] : '');
    },
    /** Text typed by the child -> number (NaN if not a number). Accepts 12,5 / 12.5 / −3 / -3 / 1 000 and a trailing unit. */
    parse: function (str) {
      var s = String(str == null ? '' : str).trim().replace(/[\s  ]/g, '').replace(/[−–]/g, '-')
        .replace(/(°c|°f|cm|mm|kg|g|c)$/i, '');
      if (!/^-?\d+([.,]\d+)?$/.test(s)) return NaN;
      return parseFloat(s.replace(',', '.'));
    },
    /** Number of equal gaps on the scale. */
    gaps: function (sc) { return Math.round((sc.max - sc.min) / sc.step); },
    /** All mark values from min to max (rounded to the step's decimals). */
    ticks: function (sc) {
      var n = model.gaps(sc), k = decimals(sc.step), out = [];
      for (var i = 0; i <= n; i++) out.push(round(sc.min + i * sc.step, k));
      return out;
    },
    /** The numbers written on the tool (every `label`). The last one is the GHĐ. */
    labels: function (sc) {
      var out = [], k = decimals(sc.step);
      for (var v = sc.min; v <= sc.max + 1e-9; v = round(v + sc.label, k)) out.push(round(v, k));
      return out;
    },
    /** Position 0..1 of a value along the scale. */
    frac: function (sc, v) { return (v - sc.min) / (sc.max - sc.min); },
    /** Dial angle in degrees clockwise from 12 o'clock: min at −135°, max at +135°. */
    angle: function (sc, v) { return -135 + 270 * model.frac(sc, v); },
    /** A tool with a seeded range, division and reading: { kind, unit, min, max, step, label, value, mark }. mark = index of the mark the reading sits on. */
    scale: function (kind, seed) {
      var t = TOOLS[kind] || TOOLS.ruler; kind = TOOLS[kind] ? kind : 'ruler';
      var r = rng(((seed | 0) + 1) * 7919 + KINDS.indexOf(kind) * 104729);
      var o = t.options[Math.floor(r() * t.options.length)];
      var sc = { kind: kind, unit: t.unit, min: o.min, max: o.max, step: o.step, label: o.label, medical: !!o.medical };
      var n = model.gaps(sc), per = Math.round(o.label / o.step);
      var lo = Math.ceil(n * (kind === 'thermo' ? 0.05 : 0.25)), hi = Math.floor(n * 0.92);
      var k = lo + Math.floor(r() * (hi - lo + 1));
      if (k % per === 0) k = k + 1 <= hi ? k + 1 : k - 1;   // never exactly on a written number: the child has to count marks
      sc.mark = k;
      sc.value = round(o.min + k * o.step, decimals(o.step));
      return sc;
    },
    /** Name of one drawn tool with its reading: two seeds that draw the very same picture get the same name. */
    toolKey: function (sc) { return [sc.kind, sc.min, sc.max, sc.step, sc.label, sc.mark].join('|'); },
    /** The next seed whose tool has another range or division, and is not one of the tools in `seen` (names from toolKey). */
    nextSeed: function (kind, seed, seen) {
      var a = model.scale(kind, seed), s = seed, b;
      do { s++; b = model.scale(kind, s); } while ((a.min === b.min && a.max === b.max && a.step === b.step) || (seen && seen[model.toolKey(b)] && s < seed + 500));
      return s;
    },
    /** The reading as a number and as text in both languages. */
    readsAs: function (sc) {
      var k = decimals(sc.step);
      return { value: sc.value, vi: model.fmt(sc.value, 'vi', k) + ' ' + sc.unit, en: model.fmt(sc.value, 'en', k) + ' ' + sc.unit };
    },
    /** The written number just below the reading (where the child starts counting) and how many marks after it. */
    countFrom: function (sc) {
      var base = sc.min + Math.floor((sc.value - sc.min) / sc.label + 1e-9) * sc.label;
      base = round(base, decimals(sc.step));
      return { base: base, marks: Math.round((sc.value - base) / sc.step) };
    },
    /** Judge the child's three answers. input = { max, step, value } (numbers or text).
     *  Each part: { ok, why } with why one of
     *   max:   ok | empty | min (gave the smallest number) | span (largest minus smallest) | off
     *   step:  ok | empty | label (gap between two written numbers) | count (number of gaps) | off
     *   value: ok | empty | near (one mark off) | label (stopped at the written number) | sign (forgot the minus) | off */
    checkReading: function (sc, input) {
      input = input || {};
      var eps = sc.step / 1000, P = model.parse;
      var a = P(input.max), b = P(input.step), c = P(input.value), per = Math.round(sc.label / sc.step);
      function part(x, ok, rules) {
        if (isNaN(x)) return { ok: false, why: 'empty' };
        if (ok) return { ok: true, why: 'ok' };
        for (var i = 0; i < rules.length; i++) if (rules[i][1]) return { ok: false, why: rules[i][0] };
        return { ok: false, why: 'off' };
      }
      var cf = model.countFrom(sc);
      var res = {
        max: part(a, near(a, sc.max, eps), [['min', near(a, sc.min, eps)], ['span', sc.min !== 0 && near(a, sc.max - sc.min, eps)]]),
        step: part(b, near(b, sc.step, eps), [['label', near(b, sc.label, eps)], ['count', near(b, per, eps)]]),
        value: part(c, near(c, sc.value, eps), [['sign', sc.value < 0 && near(c, -sc.value, eps)], ['near', Math.abs(Math.abs(c - sc.value) - sc.step) < eps],
          ['label', near(c, cf.base, eps)]])
      };
      res.ok = res.max.ok && res.step.ok && res.value.ok;
      return res;
    },
    /** Worked answer for one tool, both languages. */
    solution: function (sc) {
      var k = decimals(sc.step), f = model.fmt, u = ' ' + sc.unit, per = Math.round(sc.label / sc.step), cf = model.countFrom(sc);
      function line(lang) {
        var L = lang === 'en';
        return (L ? 'Max reading = ' : 'GHĐ = ') + f(sc.max, lang) + u + '. ' +
          (L ? 'Smallest division = ' : 'ĐCNN = ') + f(sc.label, lang) + u + (L ? ' ÷ ' : ' : ') + per + ' = ' + f(sc.step, lang, k) + u + '. ' +
          (L ? 'Reading = ' : 'Số đo = ') + f(cf.base, lang) + ' + ' + cf.marks + ' × ' + f(sc.step, lang, k) + ' = ' + f(sc.value, lang, k) + u + '.';
      }
      return { vi: line('vi'), en: line('en') };
    }
  };

  /* ---------------- the widget ---------------- */
  function readTool(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { kind: 'ruler', seed: { ruler: 0, scale: 0, thermo: 0 }, shown: {}, counted: {} };
    var sc = model.scale(st.kind, 0);
    var W = 400;
    KL.ui.addStyle('p6-measuring', '.ms6 .kl-svg{max-width:520px;display:block;margin:0 auto}' +
      '.ms6-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.6rem;margin-top:.7rem}' +
      '.ms6-field{display:flex;flex-direction:column;gap:.2rem}.ms6-in{display:flex;align-items:center;gap:.35rem}' +
      '.ms6-in input{width:100%;min-width:0;font-size:1.15rem;font-weight:800;padding:.45rem .6rem;border:2px solid var(--line,#cbd5e1);border-radius:12px}' +
      '.ms6-in input.ok{border-color:#16a34a;background:#f0fdf4}.ms6-in input.bad{border-color:#dc2626;background:#fef2f2}' +
      '.ms6-unit{font-weight:800;min-width:2rem}.ms6-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.7rem}' +
      '.ms6 .wk-btn{min-height:46px}.ms6-msg p{margin:.15rem 0}');
    var wrap = h('div.ms6');
    host.appendChild(wrap);

    var svg = S.create(W, 280, { alt: { vi: 'Một dụng cụ đo có các vạch chia', en: 'A measuring tool with marks' } });
    var msg = h('div.wk-msg.ms6-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    var segBox = h('div.wk-seg', { role: 'group', 'data-role': 'kind' });
    var seg = KINDS.map(function (k) {
      return segBox.appendChild(h('button', { type: 'button', 'data-value': k, onclick: function () { st.kind = k; fresh(); } }, bi(TOOLS[k].name)));
    });
    function drawSeg() {   // the buttons stay, so a child using the keyboard keeps the focus
      KINDS.forEach(function (k, i) { seg[i].setAttribute('aria-pressed', st.kind === k ? 'true' : 'false'); });
    }
    function field(role, label) {
      var input = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'data-role': role, 'aria-label': KL.i18n.plain(label),
        onkeydown: function (e) { if (e.key === 'Enter') check(); } });
      var unit = h('span.ms6-unit', { 'data-role': role + '-unit' });
      return { input: input, unit: unit, node: h('label.ms6-field', null, [bi(label, 'span', 'wk-label'), h('div.ms6-in', null, [input, unit])]) };
    }
    var fMax = field('max', { vi: 'GHĐ (số lớn nhất ghi trên dụng cụ)', en: 'Max reading (largest number on the tool)' });
    var fStep = field('step', { vi: 'ĐCNN (một khoảng chia)', en: 'Smallest division (one gap)' });
    var fVal = field('value', { vi: 'Số đo', en: 'Reading' });
    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: check }, bi({ vi: 'Kiểm tra', en: 'Check' }));
    var showBtn = h('button.wk-btn', { type: 'button', 'data-role': 'show', onclick: show }, bi({ vi: 'Xem cách đọc', en: 'Show how to read it' }));
    var newBtn = h('button.wk-btn', { type: 'button', 'data-role': 'new', onclick: function () { st.seed[st.kind] = model.nextSeed(st.kind, st.seed[st.kind], st.shown); fresh(); } }, bi({ vi: 'Dụng cụ khác', en: 'Another tool' }));

    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn dụng cụ', en: 'Pick a tool' }, 'span', 'wk-label'), segBox])]));
    wrap.appendChild(svg);
    wrap.appendChild(h('div.ms6-fields', null, [fMax.node, fStep.node, fVal.node]));
    wrap.appendChild(h('div.ms6-row', null, [checkBtn, showBtn, newBtn]));
    wrap.appendChild(msg);

    function say(lines) {
      KL.ui.clear(msg);
      lines.forEach(function (l) { msg.appendChild(bi(l, 'p')); });
    }
    function fresh() {
      sc = model.scale(st.kind, st.seed[st.kind]);
      [fMax, fStep, fVal].forEach(function (f) { f.input.value = ''; f.input.className = ''; f.unit.textContent = sc.unit; });
      drawSeg(); draw();
      var t = TOOLS[sc.kind];
      say([{ vi: 'Con nhìn ' + t.name.vi.toLowerCase() + ': tìm số lớn nhất ghi trên đó, đếm số khoảng giữa hai số ghi liền nhau, rồi đọc vạch ở ' + t.end.vi + '.',
        en: 'Look at the ' + t.name.en.toLowerCase() + ': find the largest number on it, count the gaps between two numbers next to each other, then read the mark at ' + t.end.en + '.' }]);
    }
    function mark(f, ok) { f.input.className = ok ? 'ok' : 'bad'; }
    var WHY = {
      max: {
        ok: { vi: 'GHĐ đúng.', en: 'Max reading: correct.' },
        empty: { vi: 'Con chưa nhập GHĐ.', en: 'You have not typed the max reading.' },
        min: { vi: 'GHĐ chưa đúng: đó là số nhỏ nhất. GHĐ là số lớn nhất ghi trên dụng cụ.', en: 'Max reading: that is the smallest number. The max reading is the largest number on the tool.' },
        span: { vi: 'GHĐ chưa đúng: con lấy số lớn trừ số nhỏ rồi. GHĐ chỉ là số lớn nhất ghi trên dụng cụ.', en: 'Max reading: you took the largest minus the smallest. It is just the largest number on the tool.' },
        off: { vi: 'GHĐ chưa đúng. Con tìm số lớn nhất ghi trên dụng cụ.', en: 'Max reading: not yet. Find the largest number written on the tool.' }
      },
      step: {
        ok: { vi: 'ĐCNN đúng.', en: 'Smallest division: correct.' },
        empty: { vi: 'Con chưa nhập ĐCNN.', en: 'You have not typed the smallest division.' },
        label: { vi: 'ĐCNN chưa đúng: đó là khoảng giữa hai số ghi. Con chia nó cho số khoảng nhỏ nằm giữa hai số đó.', en: 'Smallest division: that is the gap between two numbers. Divide it by the number of small gaps between them.' },
        count: { vi: 'ĐCNN chưa đúng: đó là số khoảng. ĐCNN là độ lớn của một khoảng.', en: 'Smallest division: that is the number of gaps. The division is the size of one gap.' },
        off: { vi: 'ĐCNN chưa đúng. Lấy hiệu hai số ghi liền nhau chia cho số khoảng giữa chúng.', en: 'Smallest division: not yet. Take the difference of two numbers next to each other and divide by the gaps between them.' }
      },
      value: {
        ok: { vi: 'Số đo đúng.', en: 'Reading: correct.' },
        empty: { vi: 'Con chưa nhập số đo.', en: 'You have not typed the reading.' },
        near: { vi: 'Số đo lệch đúng một vạch. Con đếm lại từng vạch từ số ghi gần nhất.', en: 'Reading: one mark off. Count the marks again from the nearest number.' },
        label: { vi: 'Số đo chưa đúng: con mới đọc số ghi gần nhất. Còn phải đếm thêm các vạch nhỏ sau số đó.', en: 'Reading: you stopped at the nearest number. Count the small marks after it too.' },
        sign: { vi: 'Số đo chưa đúng: cột chất lỏng dừng dưới vạch 0, nên nhiệt độ là số âm, có dấu −.', en: 'Reading: the liquid stops below 0, so the temperature is negative and needs a minus sign.' },
        off: { vi: 'Số đo chưa đúng. Bắt đầu từ số ghi ngay trước vạch cần đọc, rồi cộng số vạch × ĐCNN.', en: 'Reading: not yet. Start from the number just before the mark, then add (number of marks) × division.' }
      }
    };
    function check() {
      var r = model.checkReading(sc, { max: fMax.input.value, step: fStep.input.value, value: fVal.input.value });
      mark(fMax, r.max.ok); mark(fStep, r.step.ok); mark(fVal, r.value.ok);
      if (r.ok) {
        var R = model.readsAs(sc);
        if (st.shown[model.toolKey(sc)]) {   // the answer was on the screen: true, but not the child's own reading
          say([{ vi: 'Ba số khớp với lời giải mẫu nên chưa tính. Bấm “Dụng cụ khác” rồi tự đọc nhé.', en: 'The three numbers match the worked example, so this does not count. Press “Another tool” and read that one yourself.' }]);
          return;
        }
        if (!st.counted[model.toolKey(sc)]) { st.counted[model.toolKey(sc)] = true; if (ctx && ctx.done) ctx.done(sc.kind); }
        say([{ vi: 'Đúng cả ba! Số đo là ' + R.vi + '. Bấm “Dụng cụ khác” để thử tiếp.', en: 'All three right! The reading is ' + R.en + '. Press “Another tool” to try again.' }]);
        return;
      }
      say(['max', 'step', 'value'].map(function (k) { return WHY[k][r[k].why]; }));
    }
    function show() {
      var t = TOOLS[sc.kind];
      st.shown[model.toolKey(sc)] = true;
      say([{ vi: 'Đây là lời giải mẫu. Bấm “Dụng cụ khác” rồi tự đọc nhé.', en: 'This is a worked example. Press “Another tool” and read that one yourself.' }, model.solution(sc), { vi: 'Đọc ở ' + t.end.vi + ', mắt nhìn vuông góc với vạch chia.', en: 'Read at ' + t.end.en + ', with your eye square to the scale.' }]);
    }

    /* ---- drawing ---- */
    var INK = '#1e293b', RED = '#dc2626';
    function text(x, y, s, opts) {
      opts = opts || {};
      return el('text', { x: x, y: y, 'text-anchor': opts.anchor || 'middle', 'font-size': opts.size || 23, 'font-weight': opts.weight || 800, fill: opts.fill || INK, text: s });
    }
    function add(n) { svg.appendChild(n); return n; }
    /* horizontal scale: marks hang down from y, x from x0 to x0 + len */
    function hScale(x0, len, y) {
      var n = model.gaps(sc), per = Math.round(sc.label / sc.step), half = per % 2 === 0 ? per / 2 : 0, k = model.decimals(sc.step);
      for (var i = 0; i <= n; i++) {
        var x = +(x0 + len * i / n).toFixed(2), big = i % per === 0, mid = !big && half && i % half === 0;
        add(el('line', { x1: x, y1: y, x2: x, y2: y + (big ? 26 : mid ? 18 : 11), stroke: INK, 'stroke-width': big ? 2 : 1.4, 'data-v': String(round(sc.min + i * sc.step, k)), class: 'tick' }));
        if (big) add(text(x, y + 50, model.fmt(sc.min + i * sc.step, 'vi')));
      }
    }
    function drawRuler() {
      var x0 = 26, len = 310, n = model.gaps(sc);
      svg.setAttribute('viewBox', '0 0 400 190');
      var xv = +(x0 + len * sc.mark / n).toFixed(2);
      add(el('rect', { x: 0, y: 0, width: 400, height: 190, rx: 16, fill: '#f8fafc' }));
      /* the strip to measure: left end on mark 0, right end on the reading */
      add(el('rect', { x: x0, y: 40, width: +(xv - x0).toFixed(2), height: 26, rx: 3, fill: '#a7f3d0', stroke: '#047857', 'stroke-width': 2, 'data-role': 'strip', 'data-v': String(sc.value) }));
      add(el('line', { x1: xv, y1: 30, x2: xv, y2: 92, stroke: RED, 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      add(el('rect', { x: 8, y: 70, width: 388, height: 80, rx: 6, fill: '#fde68a', stroke: '#a16207', 'stroke-width': 2.5 }));
      hScale(x0, len, 70);
      add(text(373, 120, sc.unit));
    }
    function drawThermo() {
      var x0 = 64, len = 300, n = model.gaps(sc);
      svg.setAttribute('viewBox', '0 0 400 160');
      var xv = +(x0 + len * sc.mark / n).toFixed(2);
      add(el('rect', { x: 0, y: 0, width: 400, height: 160, rx: 16, fill: '#f8fafc' }));
      add(el('rect', { x: 6, y: 8, width: 388, height: 142, rx: 14, fill: '#fff', stroke: '#94a3b8', 'stroke-width': 2 }));
      /* glass tube and bulb, liquid from the bulb to the reading */
      add(el('rect', { x: 34, y: 54, width: 352, height: 14, rx: 7, fill: '#f1f5f9', stroke: '#64748b', 'stroke-width': 2 }));
      add(el('rect', { x: 34, y: 57, width: +(xv - 34).toFixed(2), height: 8, fill: RED, 'data-role': 'liquid', 'data-v': String(sc.value) }));
      add(el('circle', { cx: 32, cy: 61, r: 14, fill: RED, stroke: '#64748b', 'stroke-width': 2 }));
      hScale(x0, len, 72);
      add(text(376, 40, '°C', { anchor: 'end' }));
    }
    /* Centre of a number written outside the dial on the ray of its mark: as near as possible, but clear of the rim. */
    function outside(cx, cy, r, deg, s) {
      var hw = s.length * 0.62 * 23 / 2, hh = 0.47 * 23, a = deg * Math.PI / 180, d = r, x, y;
      do { d++; x = Math.sin(a) * d; y = -Math.cos(a) * d; } while (Math.hypot(Math.max(0, Math.abs(x) - hw), Math.max(0, Math.abs(y) - hh)) < r + 10);
      return { x: round(cx + x, 2), y: round(cy + y + 0.27 * 23, 2) };
    }
    function drawScale() {
      var cx = 200, cy = 184, r = 88;
      svg.setAttribute('viewBox', '0 0 400 304');
      add(el('rect', { x: 0, y: 0, width: 400, height: 304, rx: 16, fill: '#f8fafc' }));
      /* pan with a bag of rice on it, body, dial face; the numbers stand outside the ring so the needle never covers one */
      add(el('path', { d: 'M168,30 Q170,4 200,4 Q230,4 232,30 Z', fill: '#fcd34d', stroke: '#a16207', 'stroke-width': 2 }));
      add(el('rect', { x: 120, y: 30, width: 160, height: 10, rx: 4, fill: '#94a3b8', stroke: '#475569', 'stroke-width': 2 }));
      add(el('rect', { x: 192, y: 40, width: 16, height: 14, fill: '#475569' }));
      add(el('rect', { x: 20, y: 54, width: 360, height: 240, rx: 26, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2.5 }));
      add(el('circle', { cx: cx, cy: cy, r: r + 3, fill: '#fff', stroke: '#475569', 'stroke-width': 2.5 }));
      var n = model.gaps(sc), per = Math.round(sc.label / sc.step), half = per % 2 === 0 ? per / 2 : 0, k = model.decimals(sc.step);
      for (var i = 0; i <= n; i++) {
        var v = round(sc.min + i * sc.step, k), deg = -135 + 270 * i / n, big = i % per === 0, mid = !big && half && i % half === 0;
        var p1 = S.onCircle(cx, cy, r, deg), p2 = S.onCircle(cx, cy, r - (big ? 18 : mid ? 13 : 8), deg);
        add(el('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: INK, 'stroke-width': big ? 2.2 : 1.4, 'data-v': String(v), class: 'tick' }));
        if (big) { var t = model.fmt(v, 'vi'), pl = outside(cx, cy, r, deg, t); add(text(pl.x, pl.y, t)); }
      }
      add(text(cx, cy + 62, 'g'));
      var tip = S.onCircle(cx, cy, r - 4, model.angle(sc, sc.value)), tail = S.onCircle(cx, cy, 14, model.angle(sc, sc.value) + 180);
      add(el('line', { x1: tail.x, y1: tail.y, x2: tip.x, y2: tip.y, stroke: RED, 'stroke-width': 3, 'stroke-linecap': 'round', 'data-role': 'needle', 'data-v': String(sc.value) }));
      add(el('circle', { cx: cx, cy: cy, r: 7, fill: RED }));
    }
    function draw() {
      S.clear(svg);
      if (sc.kind === 'ruler') drawRuler(); else if (sc.kind === 'thermo') drawThermo(); else drawScale();
      svg.setAttribute('aria-label', KL.i18n.plain({ vi: TOOLS[sc.kind].name.vi + ' có vạch chia. Con đọc GHĐ, ĐCNN và số đo.', en: TOOLS[sc.kind].name.en + ' with marks. Read the max reading, the smallest division and the reading.' }));
    }
    fresh();
    return { destroy: function () {} };
  }
  readTool.model = model;

  KL.registerWidget('p6-measuring/read-tool', readTool);
})(typeof window !== 'undefined' ? window : globalThis);
