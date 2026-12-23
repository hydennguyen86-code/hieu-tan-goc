/* [Qoder-dot11] m8-factoring widgets — "factor-lab": bàn thí nghiệm phân tích đa thức thành
 * nhân tử. Ba cách làm (đặt nhân tử chung · nhóm hạng tử · hằng đẳng thức) chạy trên cùng một
 * model số học đa thức, nên hình và số không bao giờ cãi nhau: mỗi ô hình mang data-c / data-left
 * khớp đúng hệ số trong model, dải nhân tử chung rộng như nhau trên mọi ô, và mọi đẳng thức đều
 * được model khai triển lại trước khi vẽ. Model thuần, không chạm DOM -> tests đọc thẳng model.
 * Thuật ngữ theo Chương trình GDPT 2018 lớp 8. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '\u2212';                       /* '−' dấu trừ thật, không dùng gạch nối */
  var SUP = ['', '', '\u00b2', '\u00b3', '\u2074', '\u2075', '\u2076'];
  /* p, q là biến-cả-ngoặc: cho con thấy nhân tử chung có thể là một đa thức. */
  var SHOW = { x: 'x', y: 'y', z: 'z', a: 'a', b: 'b', c: 'c', p: '(x ' + MINUS + ' y)', q: '(x + y)' };

  /* ---------- đa thức: hạng tử = { c: hệ số, v: { tên biến: số mũ } } ---------- */
  function T(c, v) { return { c: c, v: v || {} }; }
  function keys(v) {
    var out = [], k;
    for (k in v) if (v[k]) out.push(k);
    out.sort(function (a, b) {
      var ia = RANK.indexOf(a), ib = RANK.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || (a < b ? -1 : (a > b ? 1 : 0));
    });
    return out;
  }
  function vMul(u, v) { var o = {}, k; for (k in u) o[k] = u[k]; for (k in v) o[k] = (o[k] || 0) + v[k]; return o; }
  function vDiv(u, v) {
    var o = {}, k;
    for (k in u) o[k] = u[k];
    for (k in v) o[k] = (o[k] || 0) - v[k];
    for (k in o) if (!o[k]) delete o[k];
    return o;
  }
  function deg(v) { var d = 0, k; for (k in v) d += v[k]; return d; }
  var RANK = ['x', 'y', 'z', 'a', 'b', 'c', 'p', 'q'];
  function expList(v) { return RANK.map(function (k) { return v[k] || 0; }); }
  function cmpExp(u, v) {
    var a = expList(u), b = expList(v);
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return b[i] - a[i];
    return 0;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function numText(n) { return (n < 0 ? MINUS : '') + Math.abs(n); }

  /** hạng tử viết không dấu: {c:6, v:{y:3}} -> '6y³'; {c:1, v:{y:1}} -> 'y'. */
  function mono(t) {
    var n = Math.abs(t.c);
    if (!keys(t.v).length) return String(n);
    return (n === 1 ? '' : String(n)) + vTxt(t.v);
  }
  function vTxt(v) { return keys(v).map(function (k) { return SHOW[k] + (v[k] > 1 ? SUP[v[k]] : ''); }).join(''); }
  function termText(t) { return (t.c < 0 ? MINUS : '') + mono(t); }
  /** giữ đúng thứ tự hạng tử tác giả viết (nhóm cặp cần theo thứ tự sách). */
  function polyText(ts) {
    var s = '';
    ts.forEach(function (t) {
      if (!t.c) return;
      s += s === '' ? termText(t) : (t.c < 0 ? ' ' + MINUS + ' ' : ' + ') + mono(t);
    });
    return s === '' ? '0' : s;
  }
  /** nhân tử chung { c, v } viết thành chữ: {1, {}} -> '1'; {2, {y:1}} -> '2y'. */
  function factorText(f) {
    var s = (Math.abs(f.c) === 1 ? (f.c < 0 ? MINUS : '') : numText(f.c)) + vTxt(f.v);
    return s || '1';
  }
  /** một thừa số: một hạng tử thì không ngoặc, nhiều hạng tử thì đóng ngoặc. */
  function factorBody(ts) {
    var live = ts.filter(function (t) { return t.c; });
    if (live.length === 1) return termText(live[0]);
    return '(' + polyText(live) + ')';
  }
  function productText(fs) { return fs.map(factorBody).join(''); }

  /** gom hạng tử đồng dạng, bỏ hạng tử 0, sắp bậc giảm dần rồi theo tên biến. */
  function norm(ts) {
    var map = {};
    ts.forEach(function (t) {
      if (!t.c) return;
      var k = vTxt(t.v);
      if (!map[k]) map[k] = T(t.c, t.v); else map[k].c += t.c;
    });
    var out = Object.keys(map).filter(function (k) { return map[k].c; }).map(function (k) { return map[k]; });
    out.sort(function (p, q) {
      if (deg(q.v) !== deg(p.v)) return deg(q.v) - deg(p.v);
      var byExp = cmpExp(p.v, q.v);
      if (byExp) return byExp;
      var a = vTxt(p.v), b = vTxt(q.v);
      return a < b ? -1 : (a > b ? 1 : 0);
    });
    return out;
  }
  function equal(A, B) {
    var a = norm(A), b = norm(B);
    if (a.length !== b.length) return false;
    return a.every(function (t, i) { return t.c === b[i].c && vTxt(t.v) === vTxt(b[i].v); });
  }
  function add(A, B) { return norm(A.concat(B)); }
  function neg(A) { return A.map(function (t) { return T(-t.c, t.v); }); }
  function sub(A, B) { return add(A, neg(B)); }
  function mul(A, B) {
    var out = [];
    A.forEach(function (p) { B.forEach(function (q) { out.push(T(p.c * q.c, vMul(p.v, q.v))); }); });
    return norm(out);
  }
  function powT(A, n) { var out = A.slice(); for (var i = 1; i < n; i++) out = mul(out, A); return out; }
  function expandAll(fs) { return fs.reduce(function (acc, f) { return mul(acc, f); }, [T(1, {})]); }
  /** giá trị đa thức tại một bộ số: value([{2,x²},{1,x}], {x:-0.5}) -> 0. */
  function value(ts, subs) {
    return norm(ts).reduce(function (tot, t) {
      var v = t.c;
      keys(t.v).forEach(function (k) { v *= Math.pow(subs[k], t.v[k]); });
      return tot + v;
    }, 0);
  }
  /* ---------- cách 1: đặt nhân tử chung ---------- */
  function commonFactor(ts) {
    var n = norm(ts);
    if (!n.length) return { c: 1, v: {} };
    var c = 0;
    n.forEach(function (t) { c = gcd(c, Math.abs(t.c)); });
    if (!c) c = 1;
    var mins = null;
    n.forEach(function (t) {
      if (mins === null) { mins = {}; for (var k in t.v) mins[k] = t.v[k]; return; }
      Object.keys(mins).forEach(function (k) { mins[k] = Math.min(mins[k], t.v[k] || 0); });
    });
    var v = {};
    Object.keys(mins || {}).forEach(function (k) { if (mins[k] > 0) v[k] = mins[k]; });
    return { c: c, v: v };
  }
  function divideTerm(t, f) { return T(t.c / f.c, vDiv(t.v, f.v)); }
  function divide(ts, f) { return ts.map(function (t) { return divideTerm(t, f); }); }
  function isTrivial(f) { return Math.abs(f.c) === 1 && !keys(f.v).length; }
  function pullOut(ts) {
    var f = commonFactor(ts), parts = divide(ts, f), ft = T(f.c, f.v);
    return {
      terms: ts, factor: f, parts: parts, trivial: isTrivial(f),
      text: polyText(ts) + ' = ' + factorText(f) + factorBody(parts),
      back: factorText(f) + factorBody(parts) + ' = ' + polyText(mul([ft], parts)),
      ok: equal(mul([ft], parts), norm(ts))
    };
  }

  /* ---------- cách 3: nhóm các hạng tử (pairs = chỉ số hạng tử trong hai cặp) ---------- */
  function groupPair(ts, pairs, label) {
    var left = label || polyText(ts);
    var groups = pairs.map(function (pr) {
      var sel = pr.map(function (i) { return ts[i]; });
      var f = commonFactor(sel);
      return { terms: sel, factor: f, parts: divide(sel, f), rest: norm(divide(sel, f)) };
    });
    var shared = null, flipped = false, second = null;
    if (groups.length === 2) {
      if (equal(groups[0].rest, groups[1].rest)) { shared = groups[0].parts; second = groups[1].factor; }
      else if (equal(groups[0].rest, neg(groups[1].rest))) {
        shared = groups[0].parts; flipped = true; second = T(-groups[1].factor.c, groups[1].factor.v);
      }
    }
    var g1 = [T(groups[0].factor.c, groups[0].factor.v)];
    var g2 = second ? [T(second.c, second.v)] : [T(groups[1].factor.c, groups[1].factor.v)];
    var outer = shared ? add(g1, g2) : [];
    var product = shared ? [outer, shared] : [];
    var check = shared ? mul(outer, shared) : [];
    var rawStep = groups.map(function (g) { return factorText(g.factor) + factorBody(g.parts); }).join(' + ');
    return {
      terms: ts, groups: groups, shared: shared, outer: outer, product: product, check: check, flipped: flipped,
      raw: left + ' = ' + rawStep,
      step: shared ? left + ' = ' + groups.map(function (g, i) {
        var f = i === 0 ? g.factor : T(Math.abs(g.factor.c), g.factor.v);
        return (i ? (flipped ? ' ' + MINUS + ' ' : ' + ') : '') + factorText(f) + factorBody(shared);
      }).join('') : '',
      text: shared ? left + ' = ' + productText(product) : left + ' (hai ngoặc khác nhau)',
      back: shared ? productText(product) + ' = ' + polyText(check) : '',
      ok: shared ? equal(check, norm(ts)) : false
    };
  }
  /** groupWays(entry, i): mỗi "cách" là hai cặp hạng tử viết liền nhau. */
  function groupWays(e, wi) {
    wi = wi || 0;
    var gs = e.ways[wi], ts = gs[0].concat(gs[1]);
    var r = groupPair(ts, [[0, 1], [2, 3]], e.name);
    r.id = e.id;
    r.way = wi;
    return r;
  }

  /* ---------- cách 2: hằng đẳng thức ---------- */
  var FORMS = {
    'a2-b2': { vi: 'a² ' + MINUS + ' b² = (a + b)(a ' + MINUS + ' b)', en: 'a² ' + MINUS + ' b² = (a + b)(a ' + MINUS + ' b)' },
    'a+b2': { vi: '(a + b)² = a² + 2ab + b²', en: '(a + b)² = a² + 2ab + b²' },
    'a-b2': { vi: '(a ' + MINUS + ' b)² = a² ' + MINUS + ' 2ab + b²', en: '(a ' + MINUS + ' b)² = a² ' + MINUS + ' 2ab + b²' },
    'a3-b3': { vi: 'a³ ' + MINUS + ' b³ = (a ' + MINUS + ' b)(a² + ab + b²)', en: 'a³ ' + MINUS + ' b³ = (a ' + MINUS + ' b)(a² + ab + b²)' },
    'a3+b3': { vi: 'a³ + b³ = (a + b)(a² ' + MINUS + ' ab + b²)', en: 'a³ + b³ = (a + b)(a² ' + MINUS + ' ab + b²)' }
  };
  function rootTerm(t, n) {
    var c = Math.abs(t.c), r = n === 2 ? Math.round(Math.sqrt(c)) : Math.round(Math.cbrt(c));
    if (Math.pow(r, n) !== c) return null;
    var half = {}, k;
    for (k in t.v) { if (t.v[k] % n) return null; half[k] = t.v[k] / n; }
    return T(r, half);
  }
  /** nhìn đa thức thuộc mẫu nào: trả về { kind, A, B } hoặc null. */
  function matchForm(ts) {
    var n = norm(ts), A, B;
    if (n.length === 2 && n[0].c > 0) {
      A = rootTerm(n[0], 2); B = rootTerm(n[1], 2);
      if (A && B && n[1].c < 0) return { kind: 'a2-b2', A: [A], B: [B] };
      A = rootTerm(n[0], 3); B = rootTerm(n[1], 3);
      if (A && B) return { kind: n[1].c < 0 ? 'a3-b3' : 'a3+b3', A: [A], B: [B] };
    }
    if (n.length === 3 && n[0].c > 0 && n[2].c > 0) {
      A = rootTerm(n[0], 2); B = rootTerm(n[2], 2);
      if (A && B) {
        var mid = mul([T(2, {})], mul([A], [B]));
        if (equal(mid, [n[1]])) return { kind: 'a+b2', A: [A], B: [B] };
        if (equal(neg(mid), [n[1]])) return { kind: 'a-b2', A: [A], B: [B] };
      }
    }
    return null;
  }
  /** form() không chép đa thức từ sách: nó SINH đa thức bằng cách khai triển tích nên luôn đúng. */
  function form(kind, A, B) {
    var poly, product;
    if (kind === 'a2-b2') { poly = sub(mul(A, A), mul(B, B)); product = [add(A, B), sub(A, B)]; }
    else if (kind === 'a3-b3') { poly = sub(powT(A, 3), powT(B, 3)); product = [sub(A, B), add(add(mul(A, A), mul(A, B)), mul(B, B))]; }
    else if (kind === 'a3+b3') { poly = add(powT(A, 3), powT(B, 3)); product = [add(A, B), sub(sub(mul(A, A), mul(A, B)), mul(B, B))]; }
    else if (kind === 'a+b2') { poly = mul(add(A, B), add(A, B)); product = [add(A, B), add(A, B)]; }
    else if (kind === 'a-b2') { poly = mul(sub(A, B), sub(A, B)); product = [sub(A, B), sub(A, B)]; }
    else return null;
    var check = mul(product[0], product[1]);
    return {
      kind: kind, A: norm(A), B: norm(B), poly: norm(poly), product: product, check: check,
      ok: equal(check, poly), pattern: FORMS[kind].vi,
      aText: polyText(norm(A)), bText: polyText(norm(B)),
      text: polyText(norm(poly)) + ' = ' + productText(product),
      back: productText(product) + ' = ' + polyText(check)
    };
  }
  /** phối hợp: rút nhân tử chung trước, hãy nghĩ tới hằng đẳng thức sau. */
  function mix(ts) {
    var s1 = pullOut(ts);
    var found = s1.trivial ? matchForm(ts) : matchForm(s1.parts);
    var step2 = found ? form(found.kind, found.A, found.B) : null;
    var factors = [];
    if (!s1.trivial) factors.push([T(s1.factor.c, s1.factor.v)]);
    if (step2) factors = factors.concat(step2.product);
    else factors.push(norm(s1.trivial ? ts : s1.parts));
    var check = expandAll(factors);
    return {
      step1: s1, step2: step2, factors: factors, check: check, poly: norm(ts),
      ok: equal(check, norm(ts)),
      text: polyText(ts) + ' = ' + productText(factors),
      back: productText(factors) + ' = ' + polyText(check)
    };
  }
  function pattern(e) { return e.terms ? mix(e.terms) : form(e.kind, e.A, e.B); }

  /* ---------- hình ---------- */
  /** Bề rộng ô tỉ lệ với |hệ số phần còn lại|; dải nhân tử chung rộng bằng nhau mọi ô. */
  function tileLayout(ts, o) {
    o = o || {};
    var band = o.band || 0, gap = o.gap == null ? 8 : o.gap, x0 = o.x0 || 20, y0 = o.y0 || 20,
      hgt = o.h || 42, u = o.u || 20, factor = o.factor || null;
    var one = { c: 1, v: {} };
    var lefts = ts.map(function (t) { return Math.abs(divideTerm(t, factor || one).c); });
    var sum = lefts.reduce(function (a, b) { return a + b; }, 0) || 1;
    if (o.maxW) {
      var avail = o.maxW - (ts.length - 1) * gap - ts.length * band;
      if (u * sum > avail) u = Math.max(6, Math.floor(avail / sum));
    }
    var x = x0, items = [];
    ts.forEach(function (t, i) {
      var lf = factor ? divideTerm(t, factor) : t;
      var w = band + lefts[i] * u;
      items.push({
        i: i, x: Math.round(x * 10) / 10, y: y0, w: Math.round(w * 10) / 10, h: hgt, u: u, band: band,
        coef: Math.abs(t.c), left: lefts[i], sign: t.c < 0 ? -1 : 1,
        label: termText(t), bandLabel: factor ? factorText(factor) : '', leftLabel: mono(lf),
        term: t, leftover: lf
      });
      x += w + gap;
    });
    return { items: items, x0: x0, y0: y0, h: hgt, u: u, band: band, end: x - gap, width: Math.round((x - gap - x0) * 10) / 10 };
  }
  /** vuông cạnh a khoét góc vuông cạnh b -> chữ nhật (a + b)(a − b). */
  function squareCut(a, b) {
    return {
      a: a, b: b, area: a * a - b * b,
      before: [
        { id: 'a2', x: 0, y: 0, w: a, h: a, area: a * a },
        { id: 'b2', x: a - b, y: a - b, w: b, h: b, area: b * b, hole: true }
      ],
      after: [
        { id: 'keep', x: 0, y: 0, w: a, h: a - b, area: a * (a - b) },
        { id: 'move', x: a, y: 0, w: b, h: a - b, area: b * (a - b) }
      ],
      rect: { w: a + b, h: a - b, area: (a + b) * (a - b) },
      ok: a * a - b * b === (a + b) * (a - b)
    };
  }
  /** khung vuông cạnh a, lỗ vuông cạnh b: diện tích = (a + b)(a − b). */
  function frame(a, b) {
    return { a: a, b: b, band: (a - b) / 2, area: a * a - b * b, strip: (a + b) * (a - b),
      ok: a * a - b * b === (a + b) * (a - b) };
  }

  /* ---------- kho đa thức của thí nghiệm ---------- */
  var LAB = {
    common: [
      { id: 'six-y', terms: [T(6, { y: 3 }), T(2, { y: 1 })] },
      { id: 'x-cube', terms: [T(1, { x: 3 }), T(1, { x: 1 })] },
      { id: 'four-p', terms: [T(4, { p: 1 }), T(-3, { x: 1, p: 1 })] },
      { id: 'two-q', terms: [T(2, { q: 1 }), T(-2, { y: 1, q: 1 })] },
      { id: 'ten-a', terms: [T(9, { a: 3 }), T(-12, { a: 2 })] }   /* khác câu c-common (10a³ − 6a²) */
    ],
    group: [
      { id: 'xy-four', name: 'x² ' + MINUS + ' xy ' + MINUS + ' 2y + 2x', ways: [
        [ [T(1, { x: 2 }), T(-1, { x: 1, y: 1 })], [T(2, { x: 1 }), T(-2, { y: 1 })] ],
        [ [T(1, { x: 2 }), T(2, { x: 1 })], [T(-1, { x: 1, y: 1 }), T(-2, { y: 1 })] ]
      ] },
      { id: 'mix-four', name: '3x² + 6x ' + MINUS + ' 4x ' + MINUS + ' 8', ways: [
        [ [T(3, { x: 2 }), T(6, { x: 1 })], [T(-4, { x: 1 }), T(-8, {})] ],
        [ [T(3, { x: 2 }), T(-4, { x: 1 })], [T(6, { x: 1 }), T(-8, {})] ]
      ] },
      { id: 'abc-four', name: 'a² + ab + ac + bc', ways: [
        [ [T(1, { a: 2 }), T(1, { a: 1, b: 1 })], [T(1, { a: 1, c: 1 }), T(1, { b: 1, c: 1 })] ],
        [ [T(1, { a: 2 }), T(1, { a: 1, c: 1 })], [T(1, { a: 1, b: 1 }), T(1, { b: 1, c: 1 })] ]
      ] }
    ],
    pattern: [
      { id: 'p-x2-4', kind: 'a2-b2', A: [T(1, { x: 1 })], B: [T(2, {})] },
      { id: 'p-x3-8', kind: 'a3-b3', A: [T(1, { x: 1 })], B: [T(2, {})] },
      { id: 'p-four-9', kind: 'a2-b2', A: [T(1, { x: 1 }), T(-1, { y: 1 })], B: [T(3, {})] },
      { id: 'm-x3-x', terms: [T(1, { x: 3 }), T(-1, { x: 1 })] },
      { id: 'm-3x3', terms: [T(3, { x: 3 }), T(-12, { x: 1 })] },
      { id: 'm-2x2', terms: [T(3, { x: 2 }), T(1, { x: 1 })] }    /* đa thức của phần mở đầu; không dùng 2x + 1 để giữ đáp số p-roots */
    ]
  };

  function fmt(n) {
    var p = String(Math.abs(Math.round(n * 1e6) / 1e6)).split('.');
    if (p[0].length >= 4) p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (n < 0 ? MINUS : '') + p.join(',');
  }

  var model = {
    MINUS: MINUS, SUP: SUP, SHOW: SHOW, T: T, keys: keys, deg: deg, gcd: gcd, numText: numText,
    mono: mono, vTxt: vTxt, termText: termText, polyText: polyText, factorText: factorText,
    factorBody: factorBody, productText: productText,
    norm: norm, equal: equal, add: add, sub: sub, neg: neg, mul: mul, powT: powT,
    expandAll: expandAll, value: value,
    commonFactor: commonFactor, divideTerm: divideTerm, divide: divide, isTrivial: isTrivial, pullOut: pullOut,
    groupPair: groupPair, groupWays: groupWays, matchForm: matchForm, form: form, mix: mix, pattern: pattern, FORMS: FORMS,
    tileLayout: tileLayout, squareCut: squareCut, frame: frame,
    LAB: LAB, fmt: fmt
  };

  /* =========================================================== widget =========================================================== */
  function factorLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8';
    var TEAL = '#0f766e', ORANGE = '#c2410c', PURPLE = '#6d28d9';
    var FILL = { pos: '#dbeafe', neg: '#fee2e2', band: '#99f6e4' };
    var st = { mode: 'common', ex: 0, pulled: false, pair: 0, step: 0 };
    var seenPull = {}, seenPair = {}, seenForm = {}, seenCheck = {}, doneTasks = {};
    KL.ui.addStyle('m8-factoring', '.m8f-lab .wk-seg button{min-height:46px}' +
      '.m8f-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem}' +
      '.m8f-lab .wk-readout{flex-direction:column;align-items:flex-start}' +
      '.m8f-lab .wk-btn{min-height:48px;padding:.5rem 1rem;font-weight:800}' +
      '.m8f-big{font-size:1.12rem}');
    var wrap = h('div.m8f-lab');
    host.appendChild(wrap);

    function same(s) { return { vi: s, en: s }; }
    function vs(vi, en) { return { vi: vi, en: en }; }
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false',
            'data-value': String(o.value), onclick: function () { set(o.value); redrawAll(); } }, bi(o.label)));
        });
      }
      draw();
      var group = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      group.redraw = draw;
      return group;
    }

    var segMode = seg(vs('Chọn cách làm', 'Pick a method'), [
      { value: 'common', label: vs('Nhân tử chung', 'Common factor') },
      { value: 'group', label: vs('Nhóm hạng tử', 'Grouping') },
      { value: 'pattern', label: vs('Mẫu hằng đẳng thức', 'Identity pattern') }
    ], function () { return st.mode; }, function (v) {
      st.mode = v; st.ex = 0; st.pulled = false; st.pair = 0; st.step = 0; syncExamples();
    }, 'mode');
    var exSeg = h('div.wk-seg', { role: 'group', 'data-role': 'example' });
    var actBtn = h('button.wk-btn', { type: 'button', 'data-role': 'act', onclick: act });
    var svg = S.create(400, 268, { alt: {
      vi: 'Hàng ô chữ nhật biểu diễn các hạng tử; dải xanh cổ vịt giống nhau trên mọi ô là nhân tử chung được rút ra',
      en: 'A row of rectangles for the terms; the identical teal strip on each tile is the common factor taken out'
    } });
    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(h('div.wk-controls', null, [segMode]));
    wrap.appendChild(h('div.m8f-row', null, [
      h('div.wk-group', null, [bi(vs('Chọn đa thức', 'Pick a polynomial'), 'span', 'wk-label'), exSeg]),
      h('div.wk-group', null, [bi(vs('Làm thí nghiệm', 'Run the lab'), 'span', 'wk-label'), actBtn])
    ]));
    wrap.appendChild(svg);
    wrap.appendChild(out);
    wrap.appendChild(msg);

    function list() { return st.mode === 'common' ? LAB.common : (st.mode === 'group' ? LAB.group : LAB.pattern); }
    function current() { return list()[st.ex]; }
    function title(e) {
      if (e.name) return e.name;
      if (e.terms) return model.polyText(e.terms);
      return model.pattern(e).text.split(' = ')[0];
    }

    function syncExamples() {
      KL.ui.clear(exSeg);
      list().forEach(function (e, i) {
        exSeg.appendChild(h('button', { type: 'button', 'aria-pressed': st.ex === i ? 'true' : 'false',
          'data-value': String(i), onclick: function () {
            st.ex = i; st.pulled = false; st.pair = 0; st.step = 0; redrawAll();
          } }, bi(same(title(e)))));
      });
    }
    function act() {
      if (st.mode === 'common') st.pulled = !st.pulled;
      else if (st.mode === 'group') st.pair = (st.pair + 1) % current().ways.length;
      else st.step = (st.step + 1) % 3;
      redrawAll();
    }
    function values(list2) {
      KL.ui.clear(out);
      list2.forEach(function (v) { out.appendChild(bi(v, 'span', 'wk-value m8f-big')); });
    }
    function say(m) { KL.ui.clear(msg).appendChild(bi(m)); }
    function text(x, y, s, fill, size, anchor) {
      svg.appendChild(el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 18,
        'font-weight': 800, fill: fill || INK, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', text: s }));
    }
    /** một đẳng thức cỡ 18; dài quá bề rộng khung thì xuống dòng trước dấu bằng. Trả về y của dòng cuối. */
    function eqLine(y, s, fill) {
      var p = s.split(' = ');
      if (p.length !== 2 || s.length * 18 * 0.55 <= 388) { text(200, y, s, fill, 18); return y; }
      text(200, y, p[0], fill, 18);
      text(200, y + 24, '= ' + p[1], fill, 18);
      return y + 24;
    }
    /** một hàng ô theo layout của model: dải nhân tử chung + phần còn lại rộng theo hệ số. */
    function drawRow(items) {
      items.forEach(function (it) {
        svg.appendChild(el('rect', { x: it.x, y: it.y, width: it.w, height: it.h, rx: 8,
          fill: it.sign < 0 ? FILL.neg : FILL.pos, stroke: it.sign < 0 ? RED : BLUE, 'stroke-width': 2.5,
          'data-role': 'tile', 'data-c': it.coef, 'data-left': it.left, 'data-u': it.u }));
        if (it.band) {
          svg.appendChild(el('rect', { x: it.x, y: it.y, width: it.band, height: it.h, rx: 8,
            fill: FILL.band, stroke: TEAL, 'stroke-width': 2.5, 'data-role': 'band', 'data-band': it.band }));
          text(it.x + it.band / 2, it.y + it.h / 2 + 6, it.bandLabel, TEAL, 18);
          text(it.x + it.band + (it.w - it.band) / 2, it.y + it.h / 2 + 6, termText(it.leftover), INK, 18);
        } else {
          text(it.x + it.w / 2, it.y + it.h / 2 + 6, it.label, INK, 18);
        }
      });
    }

    function paintCommon() {
      var e = current(), po = model.pullOut(e.terms);
      var band = 10 * model.factorText(po.factor).length + 14;
      drawRow(model.tileLayout(e.terms, { x0: 20, y0: 22, u: 54, h: 40, maxW: 360 }).items);
      if (st.pulled) drawRow(model.tileLayout(e.terms, { x0: 20, y0: 82, u: 30, band: band, factor: po.factor, h: 44, maxW: 360 }).items);
      /* chưa bấm thì chỉ hỏi, không in sẵn kết quả */
      var y = eqLine(162, st.pulled ? po.text : model.polyText(e.terms) + ' = ?', INK);
      if (st.pulled) {
        eqLine(y + 34, po.back, GREEN);
        values([same(po.text), same(po.back)]);
        say(vs('Dải xanh cổ vịt rộng như nhau trên mọi ô: đó là nhân tử chung ' + model.factorText(po.factor) +
            '. Phần còn lại của hai ô là ' + model.polyText(po.parts) + '. Muốn chắc, nhân ngược lại: ' + po.back + '.',
          'The teal strip is the same width on every tile: that is the common factor ' + model.factorText(po.factor) +
            '. What is left over is ' + model.polyText(po.parts) + '. Multiply back to be sure: ' + po.back + '.'));
        seenPull[e.id] = true;
        if (Object.keys(seenPull).length >= 2 && !doneTasks['pull-common']) { doneTasks['pull-common'] = true; ctx.done('pull-common'); }
      } else {
        values([same(po.text.split(' = ')[0])]);
        say(vs('Đa thức có ' + e.terms.length + ' hạng tử. Hãy tìm chỗ chung giữa các hệ số và các luỹ thừa trước.',
          'The polynomial has ' + e.terms.length + ' terms. Look first for what the coefficients and the powers share.'));
      }
    }

    function paintGroup() {
      var e = current(), gp = model.groupWays(e, st.pair);
      var lay = model.tileLayout(gp.terms, { x0: 14, y0: 22, u: 44, h: 40, maxW: 372 });
      drawRow(lay.items);
      [[0, 1], [2, 3]].forEach(function (pr, gi) {
        var a = lay.items[pr[0]], b = lay.items[pr[1]];
        var col = gi ? ORANGE : PURPLE;
        svg.appendChild(el('path', { d: 'M' + a.x + ' ' + (a.y + a.h + 4) + ' v10 h' + (b.x + b.w - a.x) + ' v-10',
          fill: 'none', stroke: col, 'stroke-width': 3, 'data-role': 'brace' }));
        text((a.x + b.x + b.w) / 2, a.y + a.h + 34, model.factorText(gp.groups[gi].factor), col, 18);
      });
      text(200, 138, gp.raw.split(' = ')[1], INK, 18);
      if (gp.flipped) text(200, 170, gp.step.split(' = ')[1], ORANGE, 18);
      text(200, gp.flipped ? 206 : 174, gp.ok ? gp.text.split(' = ')[1] : '?', GREEN, 20);
      values(gp.ok ? [same(gp.text), same(gp.back)] : [same(gp.raw),
        vs('Nhóm này chưa cho nhân tử chung', 'This pairing gives no common bracket')]);
      say(gp.flipped
        ? vs('Cặp thứ hai để lại ' + model.polyText(gp.groups[1].parts) + ', ngược dấu với ' + model.polyText(gp.shared) +
              '. Phải đổi dấu cả ngoặc rồi mới đặt chung: ' + MINUS +
              model.factorText(T(Math.abs(gp.groups[1].factor.c), gp.groups[1].factor.v)) + '(' + model.polyText(gp.shared) + ').',
          'The second pair leaves ' + model.polyText(gp.groups[1].parts) + ', the opposite sign of ' + model.polyText(gp.shared) +
            '. Flip the whole bracket first: ' + MINUS +
            model.factorText(T(Math.abs(gp.groups[1].factor.c), gp.groups[1].factor.v)) + '(' + model.polyText(gp.shared) + ').')
        : vs('Cả hai cặp đều để lại ' + model.polyText(gp.shared) + ', nên ngoặc đó trở thành một thừa số.',
          'Both pairs leave ' + model.polyText(gp.shared) + ', so that bracket becomes one factor.'));
      seenPair[e.id + ':' + st.pair] = true;
      if (e.ways.every(function (_, i) { return seenPair[e.id + ':' + i]; }) && !doneTasks['pair-group']) { doneTasks['pair-group'] = true; ctx.done('pair-group'); }
    }

    function paintPattern() {
      var e = current(), r = model.pattern(e);
      var isMix = !!e.terms;
      var s1 = isMix ? r.step1 : null;
      var split = st.step > 0 && isMix && !s1.trivial;
      var band = split ? 10 * model.factorText(s1.factor).length + 14 : 0;
      drawRow(model.tileLayout(split ? s1.terms : r.poly, { x0: 12, y0: 22, u: 30, h: 42, maxW: 376,
        factor: split ? s1.factor : null, band: band }).items);
      var kind = e.kind ? r.kind : (r.step2 ? r.step2.kind : null);
      if (st.step > 0 && kind) text(200, 104, model.FORMS[kind].vi, PURPLE, 18);
      var y = kind ? 104 : 70;   // không có mẫu thì không in dòng mẫu
      if (st.step > 0) y = eqLine(y + 34, r.text, INK);
      if (st.step > 1) eqLine(y + 34, r.back, GREEN);
      values(st.step > 1 ? [same(r.text), same(r.back),
          vs(r.ok ? 'Khai triển tích ra được lại đa thức ban đầu' : 'Hai vế khác nhau',
            r.ok ? 'Expanding the product gives the original polynomial back' : 'The two sides differ')]
        : [st.step > 0 ? same(r.text) : same(r.poly ? model.polyText(r.poly) : '')]);
      say(st.step > 1
        ? vs('Nhân ngược lại thì ra đúng ' + model.polyText(r.poly) + ', nên phép phân tích này không sai. ' +
              (split ? 'Nhớ thứ tự: rút ' + model.factorText(s1.factor) + ' trước, hằng đẳng thức sau.' : 'Không có nhân tử chung nên thử hằng đẳng thức ngay.'),
          'Multiplying back gives ' + model.polyText(r.poly) + ', so the factoring holds. ' +
            (split ? 'Order matters: common factor first, identity second.' : 'No common factor, so try an identity at once.'))
        : st.step > 0
          ? vs(kind ? 'Đúng mẫu ' + model.FORMS[kind].vi + '. Bấm lần nữa để khai triển tích mà kiểm tra.'
              : 'Rút nhân tử chung xong, ngoặc còn lại chưa rơi vào mẫu nào. Bấm lần nữa để xem.',
            kind ? 'It matches ' + model.FORMS[kind].vi + '. Press again to expand and check.'
              : 'After the common factor, the bracket fits no pattern. Press again.')
          : vs('Đa thức này rơi vào mẫu nào trong năm hằng đẳng thức đã học?',
            'Which of the five identities you learned does this fit?'));
      if (st.step > 0) {
        seenForm[e.id] = true;
        if (Object.keys(seenForm).length >= 2 && !doneTasks['find-pattern']) { doneTasks['find-pattern'] = true; ctx.done('find-pattern'); }
      }
      if (st.step > 1) {
        seenCheck[e.id] = true;
        if (Object.keys(seenCheck).length >= 2 && !doneTasks['check-product']) { doneTasks['check-product'] = true; ctx.done('check-product'); }
      }
    }

    function redrawAll() {
      if (segMode.redraw) segMode.redraw();
      syncExamples();
      KL.ui.clear(svg);
      var label = st.mode === 'common' ? (st.pulled ? vs('Đặt lại', 'Reset') : vs('Rút nhân tử chung', 'Take out the common factor'))
        : st.mode === 'group' ? vs('Đổi cách nhóm', 'Change grouping')
          : (st.step === 0 ? vs('Tìm mẫu', 'Find the pattern') : (st.step === 1 ? vs('Kiểm tra tích', 'Check the product') : vs('Đặt lại', 'Reset')));
      KL.ui.clear(actBtn).appendChild(bi(label));
      if (st.mode === 'common') paintCommon();
      else if (st.mode === 'group') paintGroup();
      else paintPattern();
    }
    redrawAll();
  }

  factorLab.model = model;
  KL.registerWidget('m8-factoring/factor-lab', factorLab);
})(typeof window !== 'undefined' ? window : globalThis);
