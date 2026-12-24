/* [Qoder-dot11] m8-fractions-alg widgets: "frac-builder" = một máy dựng phân thức.
 *   Tử và mẫu là các HẠNG TỬ; mỗi hạng tử là tích các THẺ NHÂN TỬ (số, x, y, hoặc nhóm (x+1)).
 *   Bấm một thẻ: máy chỉ cắt khi thẻ đó là nhân tử chung của MỌI hạng tử cả tử lẫn mẫu
 *   (cắt theo hạng tử bị từ chối — lỗi hay gặp khi rút gọn phân thức).
 *   Nút "Đặt nhân tử chung" tách nhân tử ra ngoài trước khi cắt (nối bài m8-factoring).
 *   Chế độ Giá trị: thế x, máy kiểm tra mẫu = 0 TRƯỚC rồi mới tính (điều kiện xác định).
 * Pure model: KL.widgets['m8-fractions-alg/frac-builder'].model (no DOM, unit-testable).
 *
 * frac = { T: [term], B: [term] }; term = { s: 1|-1, n: hệ số nguyên dương, v: [token] }.
 * token: 'x' | 'y' | '(nhóm)' với nhóm là tổng các đơn thức, ví dụ '(x+1)', '(x2+x+1)'.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';
  var SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };

  function sup(n) { return String(n).split('').map(function (d) { return SUP[d]; }).join(''); }
  function vnum(v) { return (v < 0 ? MINUS : '') + Math.abs(v); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }

  /* ---------- đơn thức {c, x, y} và đa thức (mảng đơn thức đã thu gọn) ---------- */
  function mon(c, x, y) { return { c: c, x: x || 0, y: y || 0 }; }
  function normPoly(p) {
    var by = {};
    p.forEach(function (m) { if (!m.c) return; var k = m.x + ',' + m.y; by[k] = (by[k] || 0) + m.c; });
    return Object.keys(by).map(function (k) { return mon(by[k], +k.split(',')[0], +k.split(',')[1]); })
      .filter(function (m) { return m.c !== 0; })
      .sort(function (a, b) { return (b.x + b.y) - (a.x + a.y) || b.x - a.x || b.y - a.y; });
  }
  function polyAdd(a, b) { return normPoly(a.concat(b)); }
  function polyNeg(a) { return a.map(function (m) { return mon(-m.c, m.x, m.y); }); }
  function polyMul(a, b) {
    var out = [];
    a.forEach(function (m) { b.forEach(function (n) { out.push(mon(m.c * n.c, m.x + n.x, m.y + n.y)); }); });
    return normPoly(out);
  }
  function polyEval(p, x, y) { var s = 0; p.forEach(function (m) { s += m.c * Math.pow(x, m.x) * Math.pow(y, m.y); }); return s; }
  function polyEq(a, b) { return JSON.stringify(normPoly(a)) === JSON.stringify(normPoly(b)); }
  function polyZero(a) { return normPoly(a).length === 0; }
  function fmtMon(m) {
    var ac = Math.abs(m.c), s = '';
    if (ac !== 1 || (m.x === 0 && m.y === 0)) s += String(ac);
    if (m.x) s += 'x' + (m.x > 1 ? sup(m.x) : '');
    if (m.y) s += 'y' + (m.y > 1 ? sup(m.y) : '');
    return s || '1';
  }
  function fmtPoly(p) {
    p = normPoly(p);
    if (!p.length) return '0';
    var s = '';
    p.forEach(function (m, i) {
      var t = fmtMon(m);
      if (i === 0) s += (m.c < 0 ? MINUS : '') + t;
      else s += (m.c < 0 ? ' ' + MINUS + ' ' : ' + ') + t;
    });
    return s;
  }

  /* ---------- thẻ nhân tử: 'x', 'y', '(x+1)' ... ---------- */
  function parseMon(raw) {
    var c = 1, neg = false;
    if (raw[0] === '-') { neg = true; raw = raw.slice(1); }
    var num = /^\d+/.exec(raw);
    if (num) { c = +num[0]; raw = raw.slice(num[0].length); }
    var x = 0, y = 0;
    if (raw[0] === 'x') { x = raw[1] ? +raw[1] : 1; raw = raw.slice(raw[1] ? 2 : 1); }
    if (raw[0] === 'y') { y = raw[1] ? +raw[1] : 1; raw = raw.slice(raw[1] ? 2 : 1); }
    return mon(neg ? -c : c, x, y);
  }
  function fmtMonRaw(m) {
    var s = m.c < 0 ? '-' : '', ac = Math.abs(m.c);
    if (ac !== 1 || (m.x === 0 && m.y === 0)) s += String(ac);
    if (m.x) s += 'x' + (m.x > 1 ? String(m.x) : '');
    if (m.y) s += 'y' + (m.y > 1 ? String(m.y) : '');
    return s || '1';
  }
  function buildGroup(p) {
    p = normPoly(p);
    if (!p.length) return '(0)';
    return '(' + p.map(fmtMonRaw).join('+').replace(/\+-/g, '-') + ')';
  }
  function parseGroupBody(body) {
    var out = [], re = /[+-]?[^+-]+/g, m;
    while ((m = re.exec(body))) {
      var part = m[0], sign = 1;
      if (part[0] === '-' || part[0] === '+') { sign = part[0] === '-' ? -1 : 1; part = part.slice(1); }
      var mo = parseMon(part);
      out.push(mon(sign * mo.c, mo.x, mo.y));
    }
    return out;
  }
  function parseToken(tok) {
    return tok[0] !== '(' ? [parseMon(tok)] : normPoly(parseGroupBody(tok.slice(1, -1)));
  }
  function normToken(tok) { return tok[0] === '(' ? buildGroup(parseToken(tok)) : tok; }

  /* ---------- phân thức ---------- */
  function termPoly(t) {
    var p = [mon(t.n, 0, 0)];
    t.v.forEach(function (tok) { p = polyMul(p, parseToken(tok)); });
    return t.s < 0 ? polyNeg(p) : p;
  }
  function sidePoly(terms) { var p = []; terms.forEach(function (t) { p = polyAdd(p, termPoly(t)); }); return normPoly(p); }
  function fracPolys(fr) { return { num: sidePoly(fr.T), den: sidePoly(fr.B) }; }
  function showTok(tok) {
    if (tok[0] === '(') return '(' + fmtPoly(parseToken(tok)) + ')';
    return tok.replace(/(\w)(\d)/g, function (m0, a, b) { return a + sup(+b); });
  }
  function termText(t) {
    var parts = [];
    if (t.n !== 1 || !t.v.length) parts.push(String(t.n));
    t.v.forEach(function (tok) { parts.push(showTok(tok)); });
    var out = '';
    parts.forEach(function (p, i) {
      if (i === 0) { out = p; return; }
      var last = out[out.length - 1];
      var digitTail = /[0-9]/.test(last);
      if (digitTail && /^[xy(]/.test(p)) { out += p; return; }
      out += (p[0] === '(' && last === ')') ? p : '·' + p;
    });
    return out || '1';
  }
  function fmtSide(terms) {
    if (!terms.length) return '0';
    var s = '';
    terms.forEach(function (t, i) {
      var body = termText(t);
      if (i === 0) s += (t.s < 0 ? MINUS : '') + body;
      else s += (t.s < 0 ? ' ' + MINUS + ' ' : ' + ') + body;
    });
    return s;
  }
  function fmtFrac(fr) { return { T: fmtSide(fr.T), B: fmtSide(fr.B) }; }
  function isFraction(fr) { return !polyZero(sidePoly(fr.B)); }
  /** hai phân thức bằng nhau khi AD = BC */
  function equalFrac(p, q) {
    var AD = polyMul(fracPolys(p).num, fracPolys(q).den);
    var BC = polyMul(fracPolys(p).den, fracPolys(q).num);
    return { AD: AD, BC: BC, ADs: fmtPoly(AD), BCs: fmtPoly(BC), ok: polyEq(AD, BC) };
  }

  /* ---------- nhân tử chung, cắt, đặt nhân tử chung ---------- */
  function expandTokens(v) {
    var out = [];
    v.forEach(function (tok) {
      var m = /^([xy])(\d)$/.exec(tok);
      if (m) { for (var i = 0; i < +m[2]; i++) out.push(m[1]); }
      else out.push(tok[0] === '(' ? normToken(tok) : tok);
    });
    return out;
  }
  function packTokens(v) {
    var cnt = {}, groups = [], out = [];
    v.forEach(function (t) {
      if (t[0] === '(') groups.push(t);
      else cnt[t] = (cnt[t] || 0) + 1;
    });
    Object.keys(cnt).sort().forEach(function (k) { out.push(cnt[k] === 1 ? k : k + cnt[k]); });
    return out.concat(groups);
  }
  function sideGcd(terms) {
    if (!terms.length) return { n: 0, v: [] };
    var n = 0, common = null;
    terms.forEach(function (t) {
      n = gcd(n, t.n);
      var cnt = {};
      expandTokens(t.v).forEach(function (k) { cnt[k] = (cnt[k] || 0) + 1; });
      if (!common) common = cnt;
      else Object.keys(common).forEach(function (k) { common[k] = Math.min(common[k], cnt[k] || 0); });
    });
    var v = [];
    if (common) Object.keys(common).sort().forEach(function (k) { for (var i = 0; i < common[k]; i++) v.push(k); });
    return { n: n, v: v };
  }
  function commonFactors(fr) {
    var gT = sideGcd(fr.T), gB = sideGcd(fr.B), out = [];
    var g = gcd(gT.n, gB.n);
    if (g > 1) out.push(String(g));
    gT.v.forEach(function (k) { if (gB.v.indexOf(k) >= 0 && out.indexOf(k) < 0) out.push(k); });
    return out;
  }
  function divideSide(terms, k) {
    return terms.map(function (t) {
      var n = t.n, v = expandTokens(t.v);
      if (/^\d+$/.test(k)) n = n / +k;
      else for (var i = 0; i < v.length; i++) { if (v[i] === k) { v.splice(i, 1); break; } }
      return { s: t.s, n: n, v: packTokens(v) };
    });
  }
  /** cắt nhân tử k khỏi cả tử lẫn mẫu; từ chối nếu k chỉ là thừa số của MỘT hạng tử */
  function cross(fr, k) {
    k = normToken(String(k));
    var gT = sideGcd(fr.T), gB = sideGcd(fr.B), isNum = /^\d+$/.test(k);
    if (k === '1') return { ok: false, code: 'one', why: { vi: 'Chia cho 1 thì phân thức không đổi. Thẻ 1 không cần cắt.', en: 'Dividing by 1 changes nothing. There is no need to cross 1.' } };
    var hasT = fr.T.some(function (t) { return isNum ? t.n % +k === 0 : expandTokens(t.v).indexOf(k) >= 0; });
    var hasB = fr.B.some(function (t) { return isNum ? t.n % +k === 0 : expandTokens(t.v).indexOf(k) >= 0; });
    if (!hasT && !hasB) return { ok: false, code: 'absent', why: { vi: 'Không còn thẻ ' + showTok(k) + ' nào để cắt.', en: 'There is no ' + showTok(k) + ' block left to cross.' } };
    var inT = isNum ? +k > 1 && gT.n >= +k && gT.n % +k === 0 : gT.v.indexOf(k) >= 0;
    var inB = isNum ? +k > 1 && gB.n >= +k && gB.n % +k === 0 : gB.v.indexOf(k) >= 0;
    if (!inT || !inB) {
      var side = inT ? 'mẫu' : 'tử', sideEn = inT ? 'denominator' : 'numerator';
      var code = (inT || inB) ? 'term-only' : 'not-common';
      return { ok: false, code: code, why: {
        vi: 'Không phải hạng tử nào của ' + side + ' cũng chia hết cho ' + showTok(k) + '. Chỉ được cắt nhân tử CHUNG của cả tử lẫn mẫu.',
        en: 'Not every term of the ' + sideEn + ' divides by ' + showTok(k) + '. Cross only a common factor of top and bottom.' } };
    }
    return { ok: true, k: k, fr: { T: divideSide(fr.T, k), B: divideSide(fr.B, k) } };
  }
  /** đặt nhân tử chung cho một phía: 2x + 2 -> 2(x + 1) */
  function removeTokens(v, list) {
    var out = v.slice();
    list.forEach(function (k) {
      for (var i = 0; i < out.length; i++) { if (out[i] === k) { out.splice(i, 1); return; } }
    });
    return out;
  }
  function factorOut(fr, side) {
    var terms = fr[side];
    if (terms.length < 2) return { ok: false, code: 'one-term', why: { vi: 'Phía này chỉ có một hạng tử, đã ở dạng tích rồi.', en: 'This side already has one term, a product.' } };
    var g = sideGcd(terms);
    if (g.n === 1 && !g.v.length) return { ok: false, code: 'no-common', why: { vi: 'Các hạng tử không có nhân tử chung để tách ra.', en: 'The terms share no common factor.' } };
    var rest = [];
    terms.forEach(function (t) {
      var nt = { s: t.s, n: t.n / g.n, v: packTokens(removeTokens(expandTokens(t.v), g.v)) };
      rest = polyAdd(rest, termPoly(nt));
    });
    var rm = normPoly(rest), nt2 = { s: 1, n: g.n, v: g.v.slice() };
    if (rm.length === 1 && !rm[0].x && !rm[0].y) nt2.n *= rm[0].c;
    else if (rm.length === 1) {
      var m0 = rm[0];
      if (m0.c < 0) nt2.s = -1;
      nt2.n *= Math.abs(m0.c);
      for (var i = 0; i < m0.x; i++) nt2.v.push('x');
      for (var j = 0; j < m0.y; j++) nt2.v.push('y');
      nt2.v = packTokens(nt2.v);
    } else nt2.v.push(buildGroup(rm));
    var out = { T: fr.T.map(cloneTerm), B: fr.B.map(cloneTerm) };
    out[side] = [nt2];
    return { ok: true, fr: out, g: g };
  }
  function cloneTerm(t) { return { s: t.s, n: t.n, v: t.v.slice() }; }
  function cloneFrac(fr) { return { T: fr.T.map(cloneTerm), B: fr.B.map(cloneTerm) }; }

  /* ---------- giá trị và điều kiện xác định ---------- */
  function valueAt(fr, x, y) {
    y = (y === undefined ? 0 : y);
    var pp = fracPolys(fr), den = polyEval(pp.den, x, y), num = polyEval(pp.num, x, y);
    if (den === 0) return { ok: false, num: num, den: 0, why: {
      vi: 'Tại x = ' + vnum(x) + ' thì mẫu bằng 0, nên phân thức KHÔNG có giá trị. Phải kiểm tra điều kiện xác định trước khi tính.',
      en: 'At x = ' + vnum(x) + ' the denominator is 0, so the fraction has no value. Check the domain before computing.' } };
    var g = gcd(Math.abs(num), Math.abs(den)) || 1;
    var nn = num / g, dd = den / g;
    if (dd < 0) { nn = -nn; dd = -dd; }
    return { ok: true, num: num, den: den, value: num / den,
      str: dd === 1 ? vnum(nn) : vnum(nn) + '/' + dd };
  }
  /** điều kiện xác định: giải từ ĐA THỨC mẫu, mỗi nhân tử bậc nhất cho một điều kiện */
  function rat(v) {
    if (Math.abs(v - Math.round(v)) < 1e-9) return vnum(Math.round(v));
    for (var d = 2; d <= 12; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return vnum(Math.round(v * d)) + '/' + d;
    return String(+v.toFixed(3));
  }
  function domain(fr) {
    var m = sidePoly(fr.B);
    if (!m.length) return [{ tok: '0', cond: 'mẫu bằng 0, đây không phải phân thức', en: 'the bottom is 0, so this is not a fraction', never: true }];
    if (fr.B.length === 1) {   // mẫu là tích: gộp điều kiện của từng nhân tử chứa biến
      var toks = expandTokens(fr.B[0].v).filter(function (k, i, all) { return all.indexOf(k) === i; });
      if (toks.length > 1) {
        var parts = toks.map(function (k) { return domain({ T: fr.T, B: [{ s: 1, n: 1, v: [k] }] })[0]; }).filter(function (d) { return !d.always; });
        if (!parts.length) return [{ tok: fmtPoly(m), cond: fmtPoly(m) + ' luôn khác 0', en: fmtPoly(m) + ' is never 0', always: true }];
        return [{ tok: fmtPoly(m), cond: parts.map(function (d) { return d.cond; }).join(' và '), en: parts.map(function (d) { return d.en; }).join(' and ') }];
      }
    }
    var deg = 0, hasY = false;
    m.forEach(function (z) { deg = Math.max(deg, z.x + z.y); if (z.y) hasY = true; });
    if (deg === 0) return [{ tok: fmtPoly(m), cond: fmtPoly(m) + ' luôn khác 0', en: fmtPoly(m) + ' is never 0', always: true }];
    if (hasY) {
      var xs = 0, ys = 0, cs = 0, plain = m.every(function (z) { return !z.c || (z.x <= 1 && z.y <= 1 && !(z.x && z.y)); });
      m.forEach(function (z) { if (z.x === 1 && !z.y) xs = z.c; else if (z.y === 1 && !z.x) ys = z.c; else if (!z.x && !z.y) cs = z.c; });
      if (plain && xs && ys && !cs && xs === -ys) return [{ tok: fmtPoly(m), cond: 'x ≠ y', en: 'x ≠ y' }];
      return [{ tok: fmtPoly(m), cond: fmtPoly(m) + ' ≠ 0', en: fmtPoly(m) + ' ≠ 0' }];
    }
    var a = 0, b = 0, c = 0;
    m.forEach(function (z) { if (z.x === 2) a = z.c; else if (z.x === 1) b = z.c; else c = z.c; });
    if (deg === 1) return [{ tok: fmtPoly(m), cond: 'x ≠ ' + rat(-c / b), en: 'x ≠ ' + rat(-c / b) }];
    var D = b * b - 4 * a * c;
    if (D < 0) return [{ tok: fmtPoly(m), cond: fmtPoly(m) + ' luôn khác 0', en: fmtPoly(m) + ' is never 0', always: true }];
    var r1 = (-b + Math.sqrt(D)) / (2 * a), r2 = (-b - Math.sqrt(D)) / (2 * a);
    return [{ tok: fmtPoly(m), cond: 'x ≠ ' + rat(r1) + (D === 0 ? '' : ' và x ≠ ' + rat(r2)), en: 'x ≠ ' + rat(r1) + (D === 0 ? '' : ' and x ≠ ' + rat(r2)) }];
  }

  /* ---------- các mẫu dựng sẵn ---------- */
  function TM(s, n, v) { return { s: s, n: n, v: v }; }
  var PRESETS = {
    fac: { label: { vi: '(2x + 2) trên (x + 1)', en: '(2x + 2) over (x + 1)' },
      fr: { T: [TM(1, 2, ['x']), TM(1, 2, [])], B: [TM(1, 1, ['(x+1)'])] } },
    trap: { label: { vi: '(x + 2) trên x', en: '(x + 2) over x' },
      fr: { T: [TM(1, 1, ['x']), TM(1, 2, [])], B: [TM(1, 1, ['x'])] } },
    reduce: { label: { vi: '(x − 1)(x + 1) trên (x − 1)(x² + x + 1)', en: '(x − 1)(x + 1) over (x − 1)(x² + x + 1)' },
      fr: { T: [TM(1, 1, ['(x-1)', '(x+1)'])], B: [TM(1, 1, ['(x-1)', '(x2+x+1)'])] } },
    sq: { label: { vi: '(x − 1)(x + 1) trên (x − 1)(x − 1)', en: '(x − 1)(x + 1) over (x − 1)(x − 1)' },
      fr: { T: [TM(1, 1, ['(x-1)', '(x+1)'])], B: [TM(1, 1, ['(x-1)', '(x-1)'])] } },
    value: { label: { vi: '(2x + 1) trên (x − 3)', en: '(2x + 1) over (x − 3)' },
      fr: { T: [TM(1, 2, ['x']), TM(1, 1, [])], B: [TM(1, 1, ['x']), TM(-1, 3, [])] } }
  };

  var model = {
    mon: mon, normPoly: normPoly, polyAdd: polyAdd, polyMul: polyMul, polyEval: polyEval, polyEq: polyEq, polyZero: polyZero,
    fmtMon: fmtMon, fmtPoly: fmtPoly, fmtFrac: fmtFrac, fmtSide: fmtSide, termText: termText,
    parseMon: parseMon, parseToken: parseToken, buildGroup: buildGroup, normToken: normToken,
    termPoly: termPoly, sidePoly: sidePoly, fracPolys: fracPolys, isFraction: isFraction, equalFrac: equalFrac,
    sideGcd: sideGcd, commonFactors: commonFactors, cross: cross, factorOut: factorOut, cloneFrac: cloneFrac,
    expandTokens: expandTokens, packTokens: packTokens,
    valueAt: valueAt, domain: domain, gcd: gcd, sup: sup, vnum: vnum, rat: rat, showTok: showTok,
    PRESETS: PRESETS
  };

  /* ---------------------------------------------------------------- widget ---------------------------------------------------------------- */
  function fracBuilder(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', AMBER = '#b45309';
    var CUT = ['fac', 'trap', 'reduce', 'sq'], VAL = ['value', 'fac'];
    var st = { mode: 'cut', preset: 'fac', fr: null, x: 2, done: {} };

    function loadFr() { st.fr = model.cloneFrac(model.PRESETS[st.preset].fr); }

    KL.ui.addStyle('m8-fractions-alg', '.fa8 .wk-seg button,.fa8 .wk-btn{min-height:46px}' +
      '.fa8-svg{background:#fff;border:2px solid #e2e8f0;border-radius:14px;margin-top:.5rem}' +
      '.fa8 [hidden]{display:none}');
    var wrap = h('div.fa8');
    host.appendChild(wrap);
    var modeS = h('div.wk-seg', { role: 'group' });
    var presetS = h('div.wk-seg', { role: 'group' });
    var svg = h('div.fa8-svg');
    var msg = h('p.wk-readout', { 'data-role': 'readout' });
    var bFactor = h('button.wk-btn', { type: 'button', 'data-role': 'factor' }, [bi({ vi: 'Đặt nhân tử chung', en: 'Pull out common factor' })]);
    var bReset = h('button.wk-btn', { type: 'button', 'data-role': 'reset' }, [bi({ vi: 'Làm lại', en: 'Reset' })]);
    var bXdown = h('button.wk-btn', { type: 'button', 'data-role': 'x-down' }, [bi({ vi: 'Giảm x', en: 'Lower x' })]);
    var bXup = h('button.wk-btn', { type: 'button', 'data-role': 'x-up' }, [bi({ vi: 'Tăng x', en: 'Raise x' })]);
    var bCalc = h('button.wk-btn', { type: 'button', 'data-role': 'compute' }, [bi({ vi: 'Tính giá trị', en: 'Compute value' })]);
    wrap.appendChild(modeS);
    wrap.appendChild(presetS);
    wrap.appendChild(h('div.po8-row', {}, [bFactor, bReset, bXdown, bXup, bCalc]));
    wrap.appendChild(svg);
    wrap.appendChild(msg);

    function say(m) { KL.ui.clear(msg); msg.appendChild(bi(m)); }
    /* nhãn hai thứ tiếng trong hình: dòng Việt 21, dòng Anh 18 ngay dưới (CSS ẩn từng dòng theo chế độ) */
    function biT(x, y, vi, en, weight, fill) {
      var a = ' x="' + x + '" text-anchor="middle" font-weight="' + weight + '" fill="' + fill + '"';
      return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="21">' + vi + '</text>' +
        '<text class="en"' + a + ' y="' + (y + 26) + '" font-size="18">' + en + '</text></g>';
    }
    function block(tok, side) {
      var d = tok[0] === '(' ? showTok(model.normToken(tok)) : showTok(tok);
      var w = 26 + d.length * 10.5;
      return { w: w, svg: '<g class="fac" data-tok="' + model.normToken(tok) + '" data-side="' + side + '" style="cursor:pointer">' +
        '<rect x="0" y="0" width="' + w + '" height="40" rx="9" fill="' + (side === 'T' ? '#dbeafe' : '#fef3c7') + '" stroke="' + (side === 'T' ? BLUE : AMBER) + '" stroke-width="2.5"/>' +
        '<text x="' + (w / 2).toFixed(1) + '" y="27" text-anchor="middle" font-size="19" font-weight="800" fill="' + INK + '">' + d + '</text></g>' };
    }
    function sideBlocks(terms, side) {
      var s = '', x = 0;
      terms.forEach(function (t, i) {
        if (i) { s += '<text x="' + (x + 9) + '" y="28" font-size="20" font-weight="800" fill="' + INK + '">' + (t.s < 0 ? MINUS : '+') + '</text>'; x += 32; }
        var toks = [];
        if (t.n !== 1 || !t.v.length) toks.push(String(t.n));
        t.v.forEach(function (k) { toks.push(k); });
        toks.forEach(function (tok) {
          var b = block(tok, side);
          s += '<g transform="translate(' + x + ',0)">' + b.svg + '</g>';
          x += b.w + 10;
        });
      });
      return { svg: s, w: x - 10 };
    }
    function drawCut() {
      var fr = st.fr, top = sideBlocks(fr.T, 'T'), bot = sideBlocks(fr.B, 'B');
      var w = Math.max(top.w, bot.w, 120), x0 = Math.max(4, (360 - w) / 2);
      /* điều kiện của phân thức BAN ĐẦU: cắt nhân tử không đổi điều kiện xác định */
      var dom = model.domain(model.PRESETS[st.preset].fr)[0];
      var s = '<g transform="translate(' + x0.toFixed(0) + ',34)">' + top.svg + '</g>' +
        '<rect x="' + (x0 - 12).toFixed(0) + '" y="86" width="' + (w + 24).toFixed(0) + '" height="5" rx="2.5" fill="' + INK + '"/>' +
        '<g transform="translate(' + x0.toFixed(0) + ',100)">' + bot.svg + '</g>' +
        biT(180, 172, 'tử thức / mẫu thức', 'numerator / denominator', '700', MUTED) +
        biT(180, 228, 'ĐKXĐ ban đầu: ' + dom.cond, 'Original domain: ' + dom.en, '700', MUTED);
      return { svg: s, height: 264 };
    }
    function drawVal() {
      var fr = st.fr, lab = model.fmtFrac(fr), v = model.valueAt(fr, st.x, 0);
      var s = '<text x="180" y="40" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">' + lab.T + '</text>' +
        '<rect x="' + (180 - Math.max(40, lab.T.length * 7)) + '" y="52" width="' + Math.max(80, lab.T.length * 14) + '" height="5" rx="2.5" fill="' + INK + '"/>' +
        '<text x="180" y="88" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">' + lab.B + '</text>' +
        '<text x="180" y="126" text-anchor="middle" font-size="19" fill="' + MUTED + '">x = ' + model.vnum(st.x) + '</text>';
      s += v.ok ? '<text x="180" y="164" text-anchor="middle" font-size="21" font-weight="800" fill="' + GREEN + '">' + model.vnum(v.num) + ' / ' + model.vnum(v.den) + ' = ' + v.str + '</text>'
        : biT(180, 160, 'mẫu = 0, không tính được', 'denominator = 0, no value', '800', RED);
      return { svg: s, height: v.ok ? 186 : 200 };
    }

    bFactor.onclick = function () {
      var r = model.factorOut(st.fr, 'T');
      if (!r.ok) r = model.factorOut(st.fr, 'B');
      if (!r.ok) { say({ vi: 'Cả tử lẫn mẫu đều không có nhân tử chung để tách ra ngoài.', en: 'Neither side has a common factor to pull out.' }); return; }
      st.fr = r.fr;
      say({ vi: 'Đã đặt nhân tử chung, tử thành ' + model.fmtFrac(r.fr).T + '. Giờ bấm một thẻ có ở cả tử lẫn mẫu để cắt.', en: 'Common factor pulled out: top is ' + model.fmtFrac(r.fr).T + '. Now tap a block found in both top and bottom.' });
      render();
    };
    bReset.onclick = function () { loadFr(); render(); greet(); };
    bXdown.onclick = function () { st.x = Math.max(-6, st.x - 1); render(); };
    bXup.onclick = function () { st.x = Math.min(8, st.x + 1); render(); };
    bCalc.onclick = function () {
      var v = model.valueAt(st.fr, st.x, 0);
      if (!v.ok) {
        if (st.preset === 'value' && st.x === 3 && !st.done.value) { st.done.value = true; ctx.done('value'); }
        say(v.why); render(); return;
      }
      say({ vi: 'Tử = ' + model.vnum(v.num) + ', mẫu = ' + model.vnum(v.den) + ', giá trị = ' + v.str + '. Máy đã kiểm tra mẫu khác 0 trước khi chia.', en: 'Top = ' + model.vnum(v.num) + ', bottom = ' + model.vnum(v.den) + ', value = ' + v.str + '. The bottom was checked first.' });
      render();
    };
    svg.addEventListener('click', function (e) {
      var g = e.target.closest ? e.target.closest('[data-tok]') : null;
      if (!g || st.mode !== 'cut') return;
      var tok = g.getAttribute('data-tok');
      var r = model.cross(st.fr, tok);
      if (r.ok) {
        st.fr = r.fr;
        say({ vi: 'Đã cắt nhân tử chung ' + showTok(tok) + '. Còn ' + model.fmtFrac(r.fr).T + ' / ' + model.fmtFrac(r.fr).B + '.', en: 'Crossed ' + showTok(tok) + '. Now ' + model.fmtFrac(r.fr).T + ' / ' + model.fmtFrac(r.fr).B + '.' });
        if (!model.commonFactors(r.fr).length && st.preset === 'fac' && !st.done.factor) { st.done.factor = true; ctx.done('factor'); }
      } else {
        if (st.preset === 'trap' && tok === 'x' && !st.done.terms) { st.done.terms = true; ctx.done('terms'); }
        say(r.why);
      }
      render();
    });

    /** Lời mở đầu của mỗi chế độ, nói lại khi con đổi ví dụ để câu báo cũ không nằm lại. */
    function greet() {
      if (st.mode === 'val') say({ vi: 'Chọn x rồi bấm Tính giá trị.', en: 'Choose x, then press Compute value.' });
      else say({ vi: 'Bấm một thẻ rồi xem máy có cắt không. Muốn cắt, thẻ đó phải là nhân tử chung của mọi hạng tử.', en: 'Tap a block and see whether the machine crosses it. A block must be a common factor of every term.' });
    }

    function render() {
      var list = st.mode === 'cut' ? CUT : VAL;
      if (list.indexOf(st.preset) < 0) { st.preset = list[0]; loadFr(); }
      KL.ui.clear(modeS);
      [['cut', { vi: 'Cắt nhân tử', en: 'Cross factors' }], ['val', { vi: 'Giá trị', en: 'Value' }]].forEach(function (m) {
        var b = h('button', { type: 'button', 'data-mode': m[0], onclick: function () { st.mode = m[0]; render(); greet(); } }, [bi(m[1])]);
        if (st.mode === m[0]) b.className = 'on';
        modeS.appendChild(b);
      });
      KL.ui.clear(presetS);
      list.forEach(function (id) {
        var b = h('button', { type: 'button', 'data-preset': id, onclick: function () { st.preset = id; loadFr(); render(); greet(); } }, [bi(model.PRESETS[id].label)]);
        if (st.preset === id) b.className = 'on';
        presetS.appendChild(b);
      });
      bFactor.hidden = bReset.hidden = st.mode !== 'cut';
      bXdown.hidden = bXup.hidden = bCalc.hidden = st.mode !== 'val';
      var d = st.mode === 'cut' ? drawCut() : drawVal();
      svg.innerHTML = '<svg viewBox="0 0 360 ' + d.height + '" xmlns="http://www.w3.org/2000/svg" style="width:100%">' + d.svg + '</svg>';
    }

    loadFr();
    render();
    greet();
    return { destroy: function () {} };
  }
  fracBuilder.model = model;

  KL.registerWidget('m8-fractions-alg/frac-builder', fracBuilder);
})(typeof window !== 'undefined' ? window : globalThis);
