/* [Qoder-dot11] m8-linear-eq widgets: "balance" = cân hai đĩa cho phương trình bậc nhất một ẩn (Chương trình GDPT 2018 lớp 8).
 *   Mỗi vế của phương trình là một đĩa. Mỗi hạng tử là một thẻ (chip) đặt trên đĩa.
 *   - Chuyển vế (quy tắc chuyển vế): bấm một thẻ rồi bấm "Chuyển sang đĩa kia". Thẻ sang đĩa bên kia với DẤU ĐỔI NGƯỢC.
 *   - Nhân hai vế (quy tắc nhân): bấm ×2 / ×3 / ×10 / :2 -> MỌI thẻ ở CẢ HAI đĩa cùng nhân (không nhân một bên).
 *   - Gom hạng tử: cộng các thẻ cùng loại trên cùng một đĩa.
 *   - Khử mẫu: mọi hệ số là phân số có mẫu nhỏ, bấm "Khử mẫu" sẽ nhân hai vế với mẫu chung nhỏ nhất.
 *   Thanh cân nghiêng theo hiệu (giá trị vế trái − giá trị vế phải) tại giá trị của x đang chọn:
 *   hai đĩa ngang bằng đúng khi x là nghiệm. Đó là hình ảnh của "nghiệm của phương trình".
 * Pure model: KL.widgets['m8-linear-eq/balance'].model (no DOM, unit-testable). lesson.js draws its figures from it.
 * A term is { coef: number, x: 0 | 1 }; coef may be a fraction (0.5 = 1/2). An equation is { left: [terms], right: [terms] }.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MINUS = '−';                       // U+2212 everywhere, never a hyphen in formulas

  /** Bỏ sai số máy: số gần một phân số mẫu ≤ 12 thì lấy đúng phân số đó (2/3 cắt ở 9 chữ số từng làm hỏng "Khử mẫu"). */
  function clean(v) {
    for (var d = 1; d <= 12; d++) { var n = Math.round(v * d); if (Math.abs(v * d - n) < 1e-7) return n ? n / d : 0; }
    return +v.toFixed(9);
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function lcm(a, b) { a = Math.abs(a); b = Math.abs(b); if (!a || !b) return a || b || 1; return (a / gcd(a, b)) * b; }
  function T(coef, x) { return { coef: clean(coef), x: x ? 1 : 0 }; }
  function clone(t) { return { coef: t.coef, x: t.x }; }
  function hasX(t) { return t.x === 1; }
  function isConst(t) { return t.x === 0; }

  /** |v| as text: integer -> "6"; fraction with small denominator -> "11/2"; otherwise a decimal (comma in Vietnamese). */
  function numAbs(v, lang) {
    var a = Math.abs(clean(v));
    if (Math.abs(a - Math.round(a)) < 1e-9) return String(Math.round(a));
    for (var d = 2; d <= 12; d++) {
      var n = a * d;
      if (Math.abs(n - Math.round(n)) < 1e-9 && gcd(Math.round(n), d) === 1) return Math.round(n) + '/' + d;
    }
    var s = String(+a.toFixed(4));
    return lang === 'en' ? s : s.replace('.', ',');
  }

  /** |coefficient| + variable part, without any sign: {coef:-2,x:1} -> "2x"; {coef:0.5,x:0} -> "1/2". */
  function body(t, lang) {
    var a = Math.abs(t.coef);
    if (!t.x) return numAbs(a, lang);
    if (Math.abs(a - 1) < 1e-9) return 'x';
    var n = numAbs(a, lang);
    return (n.indexOf('/') >= 0 ? '(' + n + ')' : n) + 'x';
  }

  var model = {
    MINUS: MINUS,
    term: T,
    clean: clean,
    numAbs: numAbs,
    body: body,

    /** One term with its own sign: {coef:-6,x:0} -> "−6"; {coef:1,x:1} -> "x"; {coef:-0.5,x:1} -> "−1/2x". */
    formatTerm: function (t, lang) { return t.coef ? (t.coef < 0 ? MINUS : '') + body(t, lang) : '0'; },
    /** One side written out: [2x, -6] -> "2x − 6"; an empty side is "0". */
    formatSide: function (list, lang) {
      var out = '';
      (list || []).forEach(function (t) {
        if (!t.coef) return;
        out += out ? (t.coef < 0 ? ' ' + MINUS + ' ' : ' + ') + body(t, lang) : (t.coef < 0 ? MINUS : '') + body(t, lang);
      });
      return out || '0';
    },
    /** The whole equation: "3x − 9 = 0". */
    format: function (eq, lang) { return model.formatSide(eq.left, lang) + ' = ' + model.formatSide(eq.right, lang); },
    /** A solution number as text: 6 -> "6"; -5/2 -> "−5/2"; 0.07 -> "0,07". */
    solutionText: function (v, lang) { return (v < 0 ? MINUS : '') + numAbs(v, lang); },

    /* ---------- values: the balance ---------- */
    /** Value of one side at x. */
    value: function (list, x) {
      var s = 0;
      (list || []).forEach(function (t) { s += t.coef * (t.x ? x : 1); });
      return clean(s);
    },
    /** Both sides at x plus the difference (left − right). */
    both: function (eq, x) {
      var l = model.value(eq.left, x), r = model.value(eq.right, x);
      return { left: l, right: r, diff: clean(l - r) };
    },
    /** x is a solution exactly when the two sides have the same value at x. */
    level: function (eq, x) { return Math.abs(model.both(eq, x).diff) < 1e-9; },
    /** Beam angle in degrees: positive = left pan lower. Clamped at ±9 so the picture never becomes unreadable. */
    tiltDeg: function (diff) {
      var k = Math.max(-1, Math.min(1, diff / 6));
      return +(k * 9).toFixed(2);
    },
    /** Beam geometry for the given difference: pivot, the two ends (computed, never eyeballed). */
    geom: function (diff, px, py, arm) {
      var deg = model.tiltDeg(diff), rad = deg * Math.PI / 180;
      var c = Math.cos(rad), s = Math.sin(rad);
      return {
        deg: deg,
        left: { x: +(px - arm * c).toFixed(2), y: +(py + arm * s).toFixed(2) },
        right: { x: +(px + arm * c).toFixed(2), y: +(py - arm * s).toFixed(2) },
        needle: { x: +(px + arm * 0.22 * s).toFixed(2), y: +(py - arm * 0.22 * c).toFixed(2) }
      };
    },

    /* ---------- the two transformation rules ---------- */
    /** Quy tắc chuyển vế: term i of `side` moves to the other side and its sign flips.
     *  -> { eq, moved: { term, from, to, now } } or null when the index is empty. */
    transpose: function (eq, side, i) {
      var list = eq[side];
      if (!list || i < 0 || i >= list.length || !list[i].coef) return null;
      var t = list[i], other = side === 'left' ? 'right' : 'left';
      var out = { left: eq.left.map(clone), right: eq.right.map(clone) };
      out[side].splice(i, 1);
      out[other].push(T(-t.coef, t.x));
      return { eq: out, moved: { term: t, from: side, to: other, now: T(-t.coef, t.x) } };
    },
    /** Quy tắc nhân: BOTH sides times the same non-zero number k. k = 1/2 is "chia hai vế cho 2". */
    scale: function (eq, k) {
      if (!k) return { eq: eq, k: 1, changed: false };
      return {
        eq: { left: eq.left.map(function (t) { return T(t.coef * k, t.x); }), right: eq.right.map(function (t) { return T(t.coef * k, t.x); }) },
        k: clean(k), changed: true
      };
    },
    /** Collect like terms on each side (add coefficients of the same kind, drop zeros).
     *  -> { eq, merged: [{ side, terms, sum }] } listing the groups that really merged. */
    collect: function (eq) {
      var merged = [];
      function oneSide(list, name) {
        var by = {}, order = [];
        list.forEach(function (t) {
          if (!t.coef) return;
          var k = t.x ? 'x' : 'c';
          if (!(k in by)) { by[k] = 0; order.push(k); }
          by[k] += t.coef;
        });
        order.forEach(function (k) {
          var n = list.filter(function (t) { return (t.x ? 'x' : 'c') === k && t.coef; }).length;
          if (n > 1) merged.push({ side: name, kind: k, n: n, sum: clean(by[k]) });
        });
        return order.map(function (k) { return T(clean(by[k]), k === 'x' ? 1 : 0); }).filter(function (t) { return t.coef; });
      }
      return { eq: { left: oneSide(eq.left, 'left'), right: oneSide(eq.right, 'right') }, merged: merged };
    },

    /** The coefficient a when the equation is ready for the last step (all x chips on the left, none on the right); 0 otherwise. */
    leadCoef: function (eq) {
      var c = model.collect(eq).eq;
      if (c.right.some(hasX)) return 0;
      return clean(c.left.reduce(function (s, t) { return s + (t.x ? t.coef : 0); }, 0));
    },

    /* ---------- clearing denominators ---------- */
    /** Denominators of every coefficient (1 for integers, 0 when a coefficient has no small denominator). */
    denominators: function (eq) {
      var out = [];
      [eq.left, eq.right].forEach(function (side) {
        side.forEach(function (t) {
          if (!t.coef) return;
          var a = Math.abs(t.coef);
          if (Math.abs(a - Math.round(a)) < 1e-9) { out.push(1); return; }
          var found = 0;
          for (var d = 2; d <= 12; d++) if (Math.abs(a * d - Math.round(a * d)) < 1e-9) { found = d; break; }
          out.push(found);
        });
      });
      return out;
    },
    /** The smallest positive number that clears every denominator (null when a coefficient has no small denominator). */
    clearFactor: function (eq) {
      var ds = model.denominators(eq), f = 1;
      for (var i = 0; i < ds.length; i++) {
        if (ds[i] === 1) continue;
        if (!ds[i]) return null;
        f = lcm(f, ds[i]);
      }
      return f;
    },
    /** Nhân với k có còn đọc được trên thẻ không: mẫu nhỏ (≤ 12) và số không quá ba chữ số. */
    canScale: function (eq, k) {
      var r = model.scale(eq, k).eq;
      return model.denominators(r).every(function (d) { return d > 0; }) && r.left.concat(r.right).every(function (t) { return Math.abs(t.coef) < 1000; });
    },
    /** Mọi thẻ chứa x ở một đĩa, mọi thẻ số ở đĩa kia. */
    separated: function (eq) {
      return (eq.left.length > 0 && eq.left.every(hasX) && eq.right.every(isConst)) || (eq.right.length > 0 && eq.right.every(hasX) && eq.left.every(isConst));
    },
    /** Khử mẫu: scale both sides by clearFactor. */
    clearDenominators: function (eq) {
      var f = model.clearFactor(eq);
      return { factor: f, res: model.scale(eq, f || 1) };
    },

    /* ---------- solving ---------- */
    /** The value of x when the equation already reads "x = c"; null otherwise. */
    solvedValue: function (eq) {
      var c = model.collect(eq).eq;
      if (c.left.length === 1 && c.left[0].x === 1 && Math.abs(c.left[0].coef - 1) < 1e-9 &&
        c.right.every(isConst)) {
        return clean(c.right.reduce(function (s, t) { return s + t.coef; }, 0));
      }
      return null;
    },
    /** Solve with the two rules and show every step.
     *  -> { ok, x, a, c, steps: [{ key, eq }], verified } ; ok = false when the x terms cancel (a = 0). */
    solve: function (eq0) {
      var steps = [], guard = 0;
      var eq = model.collect(eq0).eq;
      steps.push({ key: 'gom', eq: eq });
      while (guard++ < 12 && eq.right.some(hasX)) eq = model.transpose(eq, 'right', eq.right.findIndex(hasX)).eq;
      while (guard++ < 24 && eq.left.some(isConst)) eq = model.transpose(eq, 'left', eq.left.findIndex(isConst)).eq;
      eq = model.collect(eq).eq;
      steps.push({ key: 'chuyen', eq: eq });
      var a = clean(eq.left.reduce(function (s, t) { return s + (t.x ? t.coef : 0); }, 0));
      var c = clean(eq.right.reduce(function (s, t) { return s + (t.x ? 0 : t.coef); }, 0));
      if (Math.abs(a) < 1e-9) return { ok: false, a: a, c: c, steps: steps, verified: false };
      var x = clean(c / a);
      steps.push({ key: 'chia', eq: { left: [T(1, 1)], right: [T(x, 0)] } });
      return { ok: true, a: a, c: c, x: x, steps: steps, verified: model.level(eq0, x) };
    },

    /* ---------- chips (shared picture language) ---------- */
    FILLS: { x: ['#dbeafe', '#1d4ed8'], c: ['#fef3c7', '#b45309'], neg: ['#fca5a5', '#b91c1c'] },
    chipWidth: function (t, lang) { return model.formatTerm(t, lang).length * 10 + 22; },
    /** A term chip at (px, py): rounded rect + its own formula (the same text in both languages). */
    chip: function (t, px, py, opts) {
      opts = opts || {};
      var size = opts.size || 19, w = opts.w || model.chipWidth(t, opts.lang), h = 32, neg = t.coef < 0;
      var fill = neg ? model.FILLS.neg : (t.x ? model.FILLS.x : model.FILLS.c);
      var s = '<rect class="chip" x="' + px + '" y="' + py + '" width="' + w + '" height="' + h + '" rx="9" fill="' + fill[0] + '" stroke="' + fill[1] +
        '" stroke-width="' + (opts.sel ? 4 : 2.5) + '"/>';
      if (opts.sel || opts.moved) s += '<rect x="' + (px - 5) + '" y="' + (py - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="13" fill="none" stroke="' +
        (opts.moved ? '#f59e0b' : '#7c3aed') + '" stroke-width="3" stroke-dasharray="6 4"/>';
      return s + '<text x="' + (px + w / 2) + '" y="' + (py + h / 2 + size * 0.36) + '" text-anchor="middle" font-size="' + size +
        '" font-weight="800" fill="' + (neg ? '#7f1d1d' : '#1e293b') + '" stroke="#fff" stroke-width="4" paint-order="stroke">' +
        model.formatTerm(t, opts.lang) + '</text>';
    },

    /** Ready-made equations for the widget buttons (each is a real step of the lesson).
     *  `eq` is the equation split into term chips (brackets already removed), `label` is how the lesson writes it. */
    PRESETS: [
      { id: 'base', label: '3x − 9 = 0', left: [T(3, 1), T(-9, 0)], right: [],
        note: { vi: 'Chỉ cần hai quy tắc là tìm ra x. Bấm thẻ "−9" rồi bấm "Chuyển sang đĩa kia".', en: 'The two rules are enough to find x. Tap the "−9" chip, then press "Move to the other pan".' } },
      { id: 'both', label: '4x + 8 = 20', left: [T(4, 1), T(8, 0)], right: [T(20, 0)],
        note: { vi: 'Cả hai vế đều có hạng tử. Bấm ×2 rồi bấm :2 để xem nhân hai vế làm gì.', en: 'Both sides carry terms. Press ×2 and then :2 to see what multiplying both sides does.' } },
      { id: 'brack', label: '6x − (4 − 2x) = 4(x + 5)', left: [T(6, 1), T(-4, 0), T(2, 1)], right: [T(4, 1), T(20, 0)],
        note: { vi: 'Bỏ dấu ngoặc xong: 6x − 4 + 2x = 4x + 20. Bây giờ gom hạng tử rồi chuyển vế.', en: 'Brackets removed: 6x − 4 + 2x = 4x + 20. Now collect terms and transpose.' } },
      { id: 'frac', label: '(x + 1)/2 − (x − 2)/3 = (2x + 1)/6', left: [T(1 / 2, 1), T(1 / 2, 0), T(-1 / 3, 1), T(2 / 3, 0)], right: [T(1 / 3, 1), T(1 / 6, 0)],
        note: { vi: 'Mẫu số còn nguyên. Bấm "Khử mẫu" để nhân cả hai vế với mẫu chung nhỏ nhất, các phân số sẽ biến mất.', en: 'Denominators are still there. Press "Clear denominators" to multiply both sides by the least common denominator.' } },
      { id: 'cancel', label: '3x + 2 = 3x − 5', left: [T(3, 1), T(2, 0)], right: [T(3, 1), T(-5, 0)],
        note: { vi: 'Chuyển hết hạng tử chứa x sang một đĩa: cả hai thẻ 3x khử nhau, chỉ còn 2 = −5. Phương trình vô nghiệm.', en: 'Move every x-chip to one pan: the two 3x chips cancel and only 2 = −5 is left. No solution.' } }
    ]
  };
  model.PRESETS.forEach(function (p) { p.eq = { left: p.left, right: p.right }; });

  /* ------------------------------------------------------------------ widget ------------------------------------------------------------------ */
  function balance(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#c2410c', AMBER = '#f59e0b';
    var W = 400, PX = 200, PY = 40, ARM = 101;
    var st = { preset: 0, eq: null, x: 0, sel: null, steps: [], moved: null, scaled: false, levelFound: false };

    function same(s) { return { vi: s, en: s }; }
    function copySide(list) { return list.map(clone); }
    function snap(key, text, extra) {
      var s = { key: key, text: text, eq: { left: copySide(st.eq.left), right: copySide(st.eq.right) } };
      if (extra) Object.keys(extra).forEach(function (k) { s[k] = extra[k]; });
      st.steps.push(s);
    }
    function loadPreset(i) {
      var p = model.PRESETS[i];
      st.preset = i; st.eq = { left: copySide(p.left), right: copySide(p.right) };
      st.x = 0; st.sel = null; st.moved = null; st.scaled = false; st.levelFound = false;
      st.steps = []; snap('dat', model.format(st.eq));
    }

    KL.ui.addStyle('m8-linear-eq', '.le8 .wk-seg button,.le8 .wk-btn{min-height:46px;min-width:46px}' +
      '.le8-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.le8-svg{background:#fff;border:2px solid #e2e8f0;border-radius:14px;margin-top:.5rem}' +
      '.le8 .wk-btn:disabled,.le8 .wk-seg button:disabled{opacity:.35;cursor:not-allowed}' +
      '.le8 .wk-readout{flex-direction:column;align-items:flex-start}.le8-big{font-size:1.08rem}' +
      '.le8 [hidden]{display:none}');
    var wrap = h('div.le8');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options().forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); render(); } }, bi(o.label)));
        });
      }
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }
    var presetSeg = seg({ vi: 'Phương trình', en: 'Equation' }, function () {
      return model.PRESETS.map(function (p, i) { return { value: i, label: { vi: p.label || model.format(p.eq), en: p.label || model.format(p.eq, 'en') } }; });
    }, function () { return st.preset; }, function (v) { loadPreset(v); }, 'preset');
    wrap.appendChild(h('div.wk-controls', null, [presetSeg]));

    var xSeg = seg({ vi: 'Giá trị của x', en: 'Value of x' }, function () {
      var out = [];
      for (var v = -4; v <= 8; v++) out.push({ value: v, label: same(String(v).replace('-', MINUS)) });
      return out;
    }, function () { return st.x; }, function (v) {
      st.x = v;
      if (model.level(st.eq, v)) st.levelFound = true;
    }, 'xval');
    wrap.appendChild(h('div.le8-row', null, [xSeg]));

    var svg = S.create(W, 280, { class: 'le8-svg', alt: { vi: 'Cân hai đĩa: mỗi đĩa là một vế, mỗi thẻ là một hạng tử; thanh cân nghiêng theo hiệu hai vế', en: 'A two-pan balance: each pan is one side, each chip one term; the beam tilts by the difference of the two sides' } });
    wrap.appendChild(svg);
    svg.addEventListener('click', function (e) {
      var g = e.target && e.target.closest ? e.target.closest('[data-term]') : null;
      if (!g) return;
      var side = g.getAttribute('data-side'), i = +g.getAttribute('data-i');
      if (!st.eq[side] || i < 0 || i >= st.eq[side].length) return;
      st.sel = (st.sel && st.sel.side === side && st.sel.i === i) ? null : { side: side, i: i };
      render();
    });

    var actions = h('div.wk-seg', { 'data-role': 'actions' });
    function act(role, text, fn, get) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': role, onclick: function () { fn(); render(); } }, bi(text));
      b._get = get;
      return b;
    }
    var aMove = act('move', { vi: 'Chuyển sang đĩa kia', en: 'Move to the other pan' }, function () {
      if (!st.sel) return;
      var r = model.transpose(st.eq, st.sel.side, st.sel.i);
      if (!r) return;
      st.eq = r.eq; st.moved = r.moved; st.sel = null;
      snap('chuyen-ve', model.format(st.eq), { moved: r.moved });
    }, function () { return !st.sel; });
    var aGather = act('gather', { vi: 'Gom hạng tử cùng đĩa', en: 'Collect terms on a pan' }, function () {
      var r = model.collect(st.eq);
      st.eq = r.eq; st.sel = null; st.moved = null;
      if (r.merged.length) snap('gom', model.format(st.eq), { merged: r.merged });
    }, function () { return !model.collect(st.eq).merged.length; });
    var ks = [[2, 'x2'], [3, 'x3'], [10, 'x10'], [0.5, ':2']];   // tên data-role giữ x2, x3, x10; chữ trên nút là ×2, ×3, ×10
    var aScale = ks.map(function (k) {
      return act('scale-' + k[1], same(k[1].replace('x', '×')), function () {
        st.eq = model.scale(st.eq, k[0]).eq; st.scaled = true; st.sel = null; st.moved = null;
        snap('nhan', model.format(st.eq), { k: k[0] });
      }, function () { return !model.canScale(st.eq, k[0]); });
    });
    var aDiv = act('divide', { vi: 'Chia hai vế cho a', en: 'Divide both sides by a' }, function () {
      var a = model.leadCoef(st.eq);
      if (!a || Math.abs(Math.abs(a) - 1) < 1e-9) return;
      st.eq = model.scale(st.eq, 1 / a).eq; st.scaled = true; st.sel = null; st.moved = null;
      snap('nhan', model.format(st.eq), { k: 1 / a });
    }, function () {
      var a = model.leadCoef(st.eq);
      return !a || Math.abs(Math.abs(a) - 1) < 1e-9;
    });
    var aClear = act('clear', { vi: 'Khử mẫu', en: 'Clear denominators' }, function () {
      var r = model.clearDenominators(st.eq);
      if (r.factor > 1) {
        st.eq = r.res.eq; st.scaled = true; st.sel = null; st.moved = null;
        snap('khumau', model.format(st.eq), { k: r.factor });
      }
    }, function () { return (model.clearFactor(st.eq) || 1) <= 1; });
    var aUndo = act('undo', { vi: 'Lùi một bước', en: 'One step back' }, function () {
      if (st.steps.length < 2) return;
      st.steps.pop();
      var prev = st.steps[st.steps.length - 1];
      st.eq = { left: copySide(prev.eq.left), right: copySide(prev.eq.right) };
      st.sel = null; st.moved = prev.moved || null;
      st.scaled = st.steps.some(function (s) { return s.key === 'nhan' || s.key === 'khumau'; });
    }, function () { return st.steps.length < 2; });
    var aReset = act('reset', { vi: 'Làm lại', en: 'Start again' }, function () { loadPreset(st.preset); }, function () { return false; });
    [aMove, aGather, aClear, aDiv].concat(aScale, [aUndo, aReset]).forEach(function (b) { actions.appendChild(b); });
    wrap.appendChild(h('div.le8-row', null, [h('div.wk-group', null, [bi({ vi: 'Biến đổi hai vế', en: 'Transform both sides' }, 'span', 'wk-label'), actions])]));

    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    function values(lines) { KL.ui.clear(out); lines.forEach(function (v) { out.appendChild(bi(v, 'span', 'le8-big wk-value')); }); }
    function say(m) { KL.ui.clear(msg).appendChild(bi(m)); }

    /* ---------- drawing ---------- */
    var DROP = 44, ROW = 44, CHIP = 18, PAN_W = 184;   // khay treo cách đầu đòn DROP; mỗi hàng thẻ cao ROW; khay rộng nhất PAN_W
    function txt(x, y, s, fill, size, anchor) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (fill || INK) +
        '" stroke="#fff" stroke-width="4" paint-order="stroke">' + s + '</text>';
    }
    function lab(x, y, vi, en, fill) {
      return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + fill + '">' + vi + '</text>' +
        '<text class="en" x="' + x + '" y="' + (y + 26) + '" text-anchor="middle" font-size="18" font-weight="700" fill="' + fill + '">' + en + '</text></g>';
    }
    /** Xếp thẻ của một vế thành các hàng vừa khay. -> { ws, rows: [{ i0, n, w }] } */
    function rowsOf(list) {
      var ws = list.map(function (t) { return Math.round(model.formatTerm(t).length * CHIP * 0.55) + 14; }), rows = [];
      ws.forEach(function (w, i) {
        var r = rows[rows.length - 1];
        if (r && r.w + 10 + w <= PAN_W - 16) { r.w += 10 + w; r.n++; } else rows.push({ i0: i, n: 1, w: w });
      });
      return { ws: ws, rows: rows };
    }
    /** One pan: a tray hanging from a beam end (it goes up and down with the beam), holding the term chips of one side. */
    function panSide(side, end, lay, trayH) {
      var list = st.eq[side], x0 = end.x, top = end.y + DROP, s = '';
      var widest = lay.rows.reduce(function (a, r) { return Math.max(a, r.w); }, 0), half = Math.max(62, widest / 2 + 8);
      s += '<path d="M' + (x0 - half + 12) + ' ' + top + ' L' + x0 + ' ' + end.y + ' L' + (x0 + half - 12) + ' ' + top + '" fill="none" stroke="' + MUTED + '" stroke-width="2.5"/>' +
        '<rect class="tray" data-side="' + side + '" x="' + (x0 - half) + '" y="' + top + '" width="' + (half * 2) + '" height="' + trayH + '" rx="12" fill="#f8fafc" stroke="' + MUTED + '" stroke-width="2.5"/>';
      lay.rows.forEach(function (r, ri) {
        var x = x0 - r.w / 2, y = top + trayH - 8 - 32 - (lay.rows.length - 1 - ri) * ROW;   // hàng cuối nằm sát đáy khay
        for (var k = r.i0; k < r.i0 + r.n; k++) {
          var t = list[k], sel = st.sel && st.sel.side === side && st.sel.i === k;
          var moved = st.moved && st.moved.to === side && st.moved.now.coef === t.coef && st.moved.now.x === t.x && k === list.length - 1;
          s += '<g class="term" data-term="1" data-side="' + side + '" data-i="' + k + '">' + model.chip(t, x, y, { sel: sel, moved: moved, size: CHIP, w: lay.ws[k] }) + '</g>';
          x += lay.ws[k] + 10;
        }
      });
      if (!list.length) s += txt(x0, top + trayH - 16, '0', MUTED, 20);
      return s;
    }
    /** Phương trình dài thì ngắt dòng trước dấu +, −, =. */
    function wrap2(s, max) {
      return s.split(/ (?=[+=\u2212] )/).reduce(function (out, part) {
        var last = out.length - 1;
        if (last >= 0 && (out[last] + ' ' + part).length <= max) out[last] += ' ' + part; else out.push(part);
        return out;
      }, []);
    }

    function draw() {
      var v = model.both(st.eq, st.x), g = model.geom(v.diff, PX, PY, ARM);
      var lays = { left: rowsOf(st.eq.left), right: rowsOf(st.eq.right) };
      var trayH = Math.max(1, lays.left.rows.length, lays.right.rows.length) * ROW + 6;
      var foot = Math.ceil(PY + ARM * Math.sin(9 * Math.PI / 180) + DROP + trayH + 8), s = '';   // chân cân dưới vị trí thấp nhất của khay
      s += '<line x1="' + g.left.x + '" y1="' + g.left.y + '" x2="' + g.right.x + '" y2="' + g.right.y + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
      s += '<line x1="' + PX + '" y1="' + PY + '" x2="' + g.needle.x + '" y2="' + g.needle.y + '" stroke="' + (v.diff === 0 ? GREEN : ORANGE) + '" stroke-width="4" stroke-linecap="round"/>';
      s += '<circle cx="' + PX + '" cy="' + PY + '" r="6" fill="' + INK + '"/>';
      s += '<line x1="' + PX + '" y1="' + PY + '" x2="' + PX + '" y2="' + foot + '" stroke="' + INK + '" stroke-width="5"/>';
      s += '<rect x="' + (PX - 28) + '" y="' + foot + '" width="56" height="10" rx="5" fill="' + INK + '"/>';
      s += panSide('left', g.left, lays.left, trayH) + panSide('right', g.right, lays.right, trayH);
      s += lab(g.left.x, foot + 26, 'Vế trái', 'Left side', MUTED) + lab(g.right.x, foot + 26, 'Vế phải', 'Right side', MUTED);
      var eq = model.format(st.eq), size = eq.length <= 29 ? 24 : 18, y = foot + 86;
      wrap2(eq, size === 24 ? 29 : 38).forEach(function (line) { s += txt(PX, y, line, INK, size); y += 26; });
      s += txt(PX, y + 2, 'x = ' + model.solutionText(st.x) + '  →  ' + model.solutionText(v.left) + ' ' + (v.diff === 0 ? '=' : '≠') + ' ' + model.solutionText(v.right), v.diff === 0 ? GREEN : RED, 18);
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + (y + 14));
      svg.innerHTML = s;
    }

    /** ×2 rồi (sau đó) :2, hoặc một lần khử mẫu. */
    function scaledAsAsked() {
      var two = false;
      return st.steps.some(function (s) {
        if (s.key === 'khumau') return true;
        if (s.key === 'nhan' && s.k === 2) two = true;
        return two && s.key === 'nhan' && s.k === 0.5;
      });
    }

    function text() {
      if (st.sel && !st.eq[st.sel.side][st.sel.i]) st.sel = null;
      var alone = st.eq.left.length === 1 && st.eq.right.length <= 1, sol = alone ? model.solvedValue(st.eq) : null, a = model.leadCoef(st.eq);
      var lines = [same(st.steps.map(function (s) { return s.text; }).join('  →  '))];
      if (sol !== null) lines.push(same('x = ' + model.solutionText(sol)));
      values(lines);
      var m;
      if (st.steps.length === 1) m = model.PRESETS[st.preset].note;
      else if (sol !== null) {
        var back = model.both(model.PRESETS[st.preset].eq, sol), eqs = back.diff === 0;   // thử lại vào phương trình ban đầu, không phải tại x đang chọn
        m = { vi: 'Đĩa trái chỉ còn thẻ x, đĩa phải là ' + model.solutionText(sol, 'vi') + '. Thay x = ' + model.solutionText(sol, 'vi') + ' vào phương trình ban đầu, hai vế ' +
          (eqs ? 'cùng bằng ' + model.solutionText(back.left, 'vi') + ', nên đây là nghiệm.' : 'khác nhau.'),
          en: 'The left pan holds only the x chip, the right pan ' + model.solutionText(sol, 'en') + '. Put x = ' + model.solutionText(sol, 'en') + ' into the first equation: both sides ' +
            (eqs ? 'equal ' + model.solutionText(back.left, 'en') + ', so this is the solution.' : 'differ.') };
      }
      else if (st.moved) m = { vi: 'Thẻ vừa chuyển sang ' + (st.moved.to === 'left' ? 'đĩa trái' : 'đĩa phải') + ' và đổi dấu thành ' + model.formatTerm(st.moved.now) + '. Đó là quy tắc chuyển vế.', en: 'That chip crossed to the ' + st.moved.to + ' pan and its sign flipped to ' + model.formatTerm(st.moved.now, 'en') + '. This is the transpose rule.' };
      else if (a && Math.abs(Math.abs(a) - 1) > 1e-9) m = { vi: 'Đĩa trái đang có ' + model.solutionText(a, 'vi') + 'x, đĩa phải chỉ toàn số. Bấm "Chia hai vế cho a" (chia cho ' +
        model.solutionText(a, 'vi') + '), cả hai đĩa cùng chia nên cân không đổi.', en: 'The left pan holds ' + model.solutionText(a, 'en') + 'x and the right pan only numbers. Press "Divide both sides by a" (by ' +
          model.solutionText(a, 'en') + '): both sides are divided, so the balance survives.' };
      else if (!st.sel) m = { vi: 'Bấm một thẻ trên đĩa, rồi bấm "Chuyển sang đĩa kia". Còn phân số thì bấm "Khử mẫu".', en: 'Tap a chip on a pan, then press "Move to the other pan". If fractions remain, press "Clear denominators".' };
      else m = { vi: 'Đang chọn thẻ ' + model.formatTerm(st.eq[st.sel.side][st.sel.i]) + ' ở đĩa ' + (st.sel.side === 'left' ? 'trái' : 'phải') + '. Sang đĩa kia, nó đổi dấu.', en: 'Selected chip ' + model.formatTerm(st.eq[st.sel.side][st.sel.i], 'en') + ' on the ' + st.sel.side + ' pan. On the other pan it changes sign.' };
      say(m);
      if (!st.done) st.done = {};
      if (!st.done.move && model.separated(st.eq) && st.steps.some(function (s) { return s.key === 'chuyen-ve'; })) { st.done.move = true; ctx.done('move-term'); }
      if (!st.done.scale && scaledAsAsked()) { st.done.scale = true; ctx.done('scale-both'); }
      if (!st.done.level && st.levelFound) { st.done.level = true; ctx.done('level-check'); }
      if (!st.done.solve && sol !== null) { st.done.solve = true; ctx.done('solve-x'); }
    }

    function render() {
      presetSeg.redraw(); xSeg.redraw();
      [aMove, aGather, aClear, aDiv].concat(aScale, [aUndo, aReset]).forEach(function (b) { b.disabled = b._get(); });
      draw(); text();
    }

    loadPreset(0);
    render();
    return { destroy: function () {} };
  }
  balance.model = model;

  KL.registerWidget('m8-linear-eq/balance', balance);
})(typeof window !== 'undefined' ? window : globalThis);
