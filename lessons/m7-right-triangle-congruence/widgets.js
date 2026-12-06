/* [Qoder-dot10] Widget "Đủ chưa?" của bài m7-right-triangle-congruence (Toán 7 KNTT Bài 15).
 *
 * Hai tam giác vuông cùng vuông tại A. Bé bật/tắt tối đa 2 chip dữ kiện (AB, AC, BC, góc B, góc C).
 * Máy DỰNG tam giác thứ hai từ chính số đo của tam giác thứ nhất bằng công thức lượng giác
 * (không kẻ tay), nên mọi đẳng thức đã chọn đều đúng thật và hình luôn khớp nhãn.
 * Model thuần (không DOM) ở KL.widgets['m7-right-triangle-congruence/bench'].model cho test gọi thẳng.
 *
 * Quy ước cạnh (như SGK H.4.45): góc vuông tại A => AB, AC là hai cạnh góc vuông, BC là cạnh huyền.
 * ∠B kề cạnh AB và đối diện cạnh AC; ∠C ngược lại.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, PI = Math.PI, DEG = 180 / PI;

  /* ---------- pure model ---------- */
  var KEYS = ['AB', 'AC', 'BC', 'B', 'C'];
  var NAME = {
    AB: { vi: 'cạnh góc vuông AB', en: 'leg AB' },
    AC: { vi: 'cạnh góc vuông AC', en: 'leg AC' },
    BC: { vi: 'cạnh huyền BC', en: 'hypotenuse BC' },
    B: { vi: 'góc nhọn B', en: 'acute angle B' },
    C: { vi: 'góc nhọn C', en: 'acute angle C' }
  };
  var CASES = {
    ggv: { vi: 'hai cạnh góc vuông', en: 'the two legs' },
    gvKe: { vi: 'cạnh góc vuông và góc nhọn kề', en: 'a leg and its adjacent acute angle' },
    /* not a separate SGK case: the adjacent acute angle = 90° − the opposite one, so it reduces to gvKe */
    gvDoi: { vi: 'cạnh góc vuông và góc nhọn kề (góc kề = 90° − góc nhọn đối diện đã cho)', en: 'a leg and its adjacent acute angle (adjacent = 90° − the given opposite angle)' },
    huyenGon: { vi: 'cạnh huyền – góc nhọn', en: 'hypotenuse–acute angle' },
    huyenGV: { vi: 'cạnh huyền – cạnh góc vuông', en: 'hypotenuse–leg' }
  };
  var LEFT = { AB: 4, AC: 3 };        // cm, bộ số gốc của widget
  var SPAN = 150, RISE = 118, LEFT_X = 52, RIGHT_X = 244, BASE_Y = 182, R12 = 1e-6;

  function near(a, b) { return Math.abs(a - b) < 1e-6; }
  function fromLegs(ab, ac) { return { AB: ab, AC: ac, BC: Math.sqrt(ab * ab + ac * ac) }; }
  function angleB(t) { return Math.atan2(t.AC, t.AB) * DEG; }
  function angleC(t) { return Math.atan2(t.AB, t.AC) * DEG; }
  /** Cạnh góc vuông còn lại khi biết cạnh huyền và một cạnh góc vuông. null khi vô lý (huyền <= cạnh). */
  function otherLeg(hyp, leg) {
    if (!(hyp > 0) || !(leg > 0) || hyp <= leg) return null;
    return Math.sqrt(hyp * hyp - leg * leg);
  }
  /** Tam giác vuông biết cạnh huyền và góc nhọn at 'B' (kề AB) hoặc at 'C' (kề AC). */
  function fromHypAngle(hyp, at, deg) {
    var r = deg * PI / 180;
    return at === 'B' ? fromLegs(hyp * Math.cos(r), hyp * Math.sin(r)) : fromLegs(hyp * Math.sin(r), hyp * Math.cos(r));
  }
  /** Tam giác vuông biết một cạnh góc vuông và một góc nhọn (kề hoặc đối diện cạnh ấy). */
  function fromLegAngle(legKey, leg, at, deg) {
    var r = deg * PI / 180;
    var adjacent = (legKey === 'AB' && at === 'B') || (legKey === 'AC' && at === 'C');
    var other = adjacent ? leg * Math.tan(r) : leg / Math.tan(r);
    return legKey === 'AB' ? fromLegs(leg, other) : fromLegs(other, leg);
  }
  function pick(keys) { return KEYS.filter(function (k) { return keys.indexOf(k) >= 0; }); }
  function decide2(k) {
    var s = k.join('');
    if (s === 'ABAC') return { case: 'ggv', name: CASES.ggv };
    if (s === 'ABBC' || s === 'ACBC') return { case: 'huyenGV', name: CASES.huyenGV };
    if (s === 'BCB' || s === 'BCC') return { case: 'huyenGon', name: CASES.huyenGon };
    if (s === 'ABB' || s === 'ACC') return { case: 'gvKe', name: CASES.gvKe };
    if (s === 'ABC' || s === 'ACB') return { case: 'gvDoi', name: CASES.gvDoi };
    return null;
  }
  /** Bộ dữ kiện có đủ để kết luận hai tam giác vuông bằng nhau không? Trả về tên trường hợp ngắn nhất. */
  function decide(keys) {
    var k = pick(keys), i, j, r;
    if (k.length < 2) return null;
    for (i = 0; i < k.length; i++) for (j = i + 1; j < k.length; j++) {
      r = decide2([k[i], k[j]]);
      if (r) return r;
    }
    return null;
  }
  /** Hai tam giác vuông có bằng nhau không (hai cặp cạnh góc vuông khớp nhau, kể cả đổi chiều). */
  function congruent(t, u) {
    return (near(t.AB, u.AB) && near(t.AC, u.AC)) || (near(t.AB, u.AC) && near(t.AC, u.AB));
  }
  /** Dựng cặp tam giác THỎA đúng bộ dữ kiện đã chọn; khi thiếu dữ kiện, △ thứ hai cố tình khác. */
  function sample(keys) {
    var k = pick(keys), L = fromLegs(LEFT.AB, LEFT.AC);
    var sides = k.filter(function (x) { return x === 'AB' || x === 'AC' || x === 'BC'; });
    var angs = k.filter(function (x) { return x === 'B' || x === 'C'; });
    var R;
    if (!k.length) R = fromLegs(L.AB, L.AC);
    else if (!sides.length) R = fromLegs(L.AB * 2, L.AC * 2);
    else if (sides.length === 1 && !angs.length) {
      if (sides[0] === 'AB') R = fromLegs(L.AB, L.AC + 2);
      else if (sides[0] === 'AC') R = fromLegs(L.AB + 3, L.AC);
      else R = fromHypAngle(L.BC, 'B', 25);
    } else if (sides.indexOf('AB') >= 0 && sides.indexOf('AC') >= 0) R = fromLegs(L.AB, L.AC);
    else if (sides.indexOf('AB') >= 0 && sides.indexOf('BC') >= 0) R = fromLegs(L.AB, otherLeg(L.BC, L.AB));
    else if (sides.indexOf('AC') >= 0 && sides.indexOf('BC') >= 0) R = fromLegs(otherLeg(L.BC, L.AC), L.AC);
    else if (sides.indexOf('BC') >= 0) R = fromHypAngle(L.BC, angs.indexOf('B') >= 0 ? 'B' : 'C', angs.indexOf('B') >= 0 ? angleB(L) : angleC(L));
    else {
      var legKey = sides[0], angKey = angs.indexOf('B') >= 0 ? 'B' : 'C';
      R = fromLegAngle(legKey, L[legKey], angKey, angKey === 'B' ? angleB(L) : angleC(L));
    }
    return { left: L, right: R, keys: k, enough: !!decide(k), congruent: congruent(L, R) };
  }
  /** Tỉ lệ px/cm để cả hai tam giác nằm gọn trong khung. */
  function scale(t, u) {
    var m = Math.max(t.AB, t.AC, u.AB, u.AC);
    return Math.min(SPAN / m, RISE / m);
  }
  /** Toạ độ điểm ảnh. turn = false: AB nằm ngang, AC dựng đứng. turn = true: quay 90° (AB đứng, AC ngang). */
  function place(t, ax, ay, u, turn) {
    var A = { x: ax, y: ay };
    return turn
      ? { A: A, B: { x: ax, y: ay - t.AB * u }, C: { x: ax + t.AC * u, y: ay } }
      : { A: A, B: { x: ax + t.AB * u, y: ay }, C: { x: ax, y: ay - t.AC * u } };
  }

  var model = {
    KEYS: KEYS, NAME: NAME, CASES: CASES, LEFT: LEFT, SPAN: SPAN, RISE: RISE, LEFT_X: LEFT_X, RIGHT_X: RIGHT_X, BASE_Y: BASE_Y,
    fromLegs: fromLegs, otherLeg: otherLeg, fromHypAngle: fromHypAngle, fromLegAngle: fromLegAngle,
    angleB: angleB, angleC: angleC, decide: decide, congruent: congruent, sample: sample, scale: scale, place: place
  };

  /* ---------- drawing ---------- */
  function f(n) { return Math.round(n * 10) / 10; }
  function ln(p, q, color, w, dash) {
    return '<line x1="' + f(p.x) + '" y1="' + f(p.y) + '" x2="' + f(q.x) + '" y2="' + f(q.y) + '" stroke="' + color +
      '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function txt(x, y, vi, en, size, color, anchor) {
    return S.t(x, y, vi, en || vi, { size: size || 22, fill: color || '#1e293b', weight: 800, anchor: anchor || 'middle' });
  }
  /** Vạch dấu cạnh bằng nhau: count vạch, vuông góc với cạnh, giữa cạnh. */
  function tick(p, q, count, color) {
    var dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, s = '';
    for (var j = 0; j < count; j++) {
      var off = (j - (count - 1) / 2) * 8;
      var x = (p.x + q.x) / 2 + off * dx / d, y = (p.y + q.y) / 2 + off * dy / d;
      s += ln({ x: x - 7 * dy / d, y: y + 7 * dx / d }, { x: x + 7 * dy / d, y: y - 7 * dx / d }, color, 3);
    }
    return s;
  }
  /** Ô vuông nhỏ trong góc vuông tại A. */
  function rightMark(A, B, C, size, color) {
    var ux = (B.x - A.x) / (Math.hypot(B.x - A.x, B.y - A.y) || 1), uy = (B.y - A.y) / (Math.hypot(B.x - A.x, B.y - A.y) || 1);
    var vx = (C.x - A.x) / (Math.hypot(C.x - A.x, C.y - A.y) || 1), vy = (C.y - A.y) / (Math.hypot(C.x - A.x, C.y - A.y) || 1);
    var p = { x: A.x + ux * size, y: A.y + uy * size }, q = { x: A.x + (ux + vx) * size, y: A.y + (uy + vy) * size }, r = { x: A.x + vx * size, y: A.y + vy * size };
    return '<path d="M' + f(p.x) + ',' + f(p.y) + ' L' + f(q.x) + ',' + f(q.y) + ' L' + f(r.x) + ',' + f(r.y) + '" fill="none" stroke="' + (color || '#64748b') + '" stroke-width="3"/>';
  }
  /** Vùng tô góc tại V giữa hai tia V->U và V->X (lượng giác, không ước chừng). */
  function wedge(V, U, X, r, color) {
    var a1 = Math.atan2(U.y - V.y, U.x - V.x), a2 = Math.atan2(X.y - V.y, X.x - V.x), d = a2 - a1;
    while (d <= -PI) d += 2 * PI;
    while (d > PI) d -= 2 * PI;
    var s0 = d > 0 ? a1 : a2, s1 = s0 + Math.abs(d);
    return '<path d="M' + f(V.x) + ',' + f(V.y) + ' L' + f(V.x + r * Math.cos(s0)) + ',' + f(V.y + r * Math.sin(s0)) +
      ' A' + r + ',' + r + ' 0 0 1 ' + f(V.x + r * Math.cos(s1)) + ',' + f(V.y + r * Math.sin(s1)) + ' Z" fill="' + color +
      '" fill-opacity=".22" stroke="' + color + '" stroke-width="2"/>';
  }
  var MARK = { AB: 1, AC: 2, BC: 3 }, INK = { AB: '#2563eb', AC: '#ea580c', BC: '#0d9488', B: '#7c3aed', C: '#be123c' };

  /** Vẽ một tam giác vuông tại A với các dấu của bộ dữ kiện keys. */
  function shape(t, pts, keys, dashed) {
    var out = '<polygon points="' + pts.A.x + ',' + pts.A.y + ' ' + pts.B.x + ',' + pts.B.y + ' ' + pts.C.x + ',' + pts.C.y +
      '" fill="' + (dashed ? '#fff7ed' : '#e0f2fe') + '" fill-opacity=".55" stroke="' + (dashed ? '#c2410c' : '#1d4ed8') +
      '" stroke-width="4"' + (dashed ? ' stroke-dasharray="9 5"' : '') + '/>' +
      rightMark(pts.A, pts.B, pts.C, 15, '#475569');
    ['AB', 'AC', 'BC'].forEach(function (k) {
      if (keys.indexOf(k) < 0) return;
      var ends = { AB: [pts.A, pts.B], AC: [pts.A, pts.C], BC: [pts.B, pts.C] }[k];
      out += tick(ends[0], ends[1], MARK[k], INK[k]);
    });
    ['B', 'C'].forEach(function (k) {
      if (keys.indexOf(k) < 0) return;
      var V = pts[k], U = pts.A, X = pts[k === 'B' ? 'C' : 'B'];
      out += wedge(V, U, X, k === 'B' ? 26 : 30, INK[k]);
    });
    return out;
  }

  /** Cặp hình + nhãn đỉnh, dùng chung cho widget và các thẻ hình của lesson. */
  function pairSvg(left, right, keys, turn, h) {
    var u = model.scale(left, right);
    var pl = model.place(left, LEFT_X, BASE_Y, u, false);
    var pr = model.place(right, RIGHT_X, BASE_Y, u, turn);
    var inner = shape(left, pl, keys, false) + shape(right, pr, keys, true) + names(pl, turn, pr);
    return S.card(inner, h || 220);
  }
  function names(pl, turn, pr) {
    var out = '';
    [['A', pl, -16, 24], ['B', pl, 14, 24], ['C', pl, -16, -12]].forEach(function (n) {
      out += txt(n[1][n[0]].x + n[2], n[1][n[0]].y + n[3], n[0], '', 22, '#1e293b');
    });
    [['A', pr, -16, 24], ['B', pr, turn ? -16 : 14, turn ? -12 : 24], ['C', pr, turn ? 16 : -16, turn ? 24 : -12]].forEach(function (n) {
      out += txt(n[1][n[0]].x + n[2], n[1][n[0]].y + n[3], n[0] + "'", '', 22, '#c2410c');
    });
    return out;
  }
  model.shape = shape; model.pairSvg = pairSvg; model.names = names;
  model.wedge = wedge; model.rightMark = rightMark; model.tick = tick; model.ln = ln; model.txt = txt;

  /* ---------- widget ---------- */
  function bench(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var keys = [], turn = false, firstFail = false, firstTwo = false;
    var scene = h('div'), out = h('div.wk-msg', { 'aria-live': 'polite' }), read = h('div.wk-readout');
    var chips = KEYS.map(function (k) {
      return h('button.wk-btn', { type: 'button', 'data-key': k, onclick: function () {
        var i = keys.indexOf(k);
        if (i >= 0) keys.splice(i, 1);
        else { keys.push(k); if (keys.length > 2) keys.shift(); }
        paint();
        if (keys.length === 2 && !firstTwo) { firstTwo = true; ctx.done('two'); }
        if (keys.length >= 1 && !model.decide(keys) && !firstFail) { firstFail = true; ctx.done('fail'); }
      } }, bi(NAME[k]));
    });
    var rot = h('button.wk-btn', { type: 'button', 'data-action': 'turn', onclick: function () { turn = !turn; if (!turned) { turned = true; ctx.done('turn'); } paint(); } });
    var turned = false;

    function cm(v) { var t = (Math.round(v * 10) / 10).toString(); return { vi: t.replace('.', ','), en: t }; }
    function sides(t) { var a = cm(t.AB), b = cm(t.AC), c = cm(t.BC); return { vi: a.vi + ' · ' + b.vi + ' · ' + c.vi, en: a.en + ' · ' + b.en + ' · ' + c.en }; }
    function paint() {
      chips.forEach(function (b) { b.setAttribute('aria-pressed', String(keys.indexOf(b.dataset.key) >= 0)); });
      KL.ui.clear(rot).appendChild(bi({ vi: 'Xoay △A\'B\'C\'', en: "Turn triangle A'B'C'" }));
      rot.setAttribute('aria-pressed', String(turn));
      var s = model.sample(keys);
      scene.innerHTML = pairSvg(s.left, s.right, keys, turn);
      scene.firstChild.setAttribute('role', 'img');
      scene.firstChild.setAttribute('aria-label', KL.i18n.plain(s.enough
        ? { vi: 'Hai tam giác vuông có các dấu dữ kiện đã chọn và trùng nhau khi chồng hình.', en: 'Two right triangles carrying the chosen marks; they match when overlaid.' }
        : { vi: 'Hai tam giác vuông có cùng dữ kiện đã chọn nhưng hình khác nhau.', en: 'Two right triangles with the chosen marks that are still different shapes.' }));
      var verdict = model.decide(keys);
      var msg = !keys.length
        ? { vi: 'Bật hai chip dữ kiện. Hai tam giác vuông này đã có góc vuông bằng nhau.', en: 'Switch on two facts. Both triangles already share a right angle.' }
        : verdict
          ? { vi: '**Đủ:** ' + verdict.name.vi + ' ⇒ △ABC = △A\'B\'C\'.', en: '**Enough:** ' + verdict.name.en + ' ⇒ △ABC = △A\'B\'C\'.' }
          : { vi: '**Chưa đủ:** ' + KEYS.filter(function (k) { return keys.indexOf(k) >= 0; }).map(function (k) { return NAME[k].vi; }).join(', ') + ' chưa cố định hai tam giác.', en: '**Not enough:** ' + KEYS.filter(function (k) { return keys.indexOf(k) >= 0; }).map(function (k) { return NAME[k].en; }).join(', ') + ' do not fix the triangles.' };
      KL.ui.clear(out).appendChild(bi(msg));
      KL.ui.clear(read);
      var sl = sides(s.left), sr = sides(s.right);
      read.appendChild(h('span.wk-value', null, [bi({ vi: '△ABC: ' + sl.vi, en: '△ABC: ' + sl.en })]));
      read.appendChild(h('span.wk-value', null, [bi({ vi: "△A'B'C': " + sr.vi, en: "△A'B'C': " + sr.en })]));
    }

    host.appendChild(h('div.wk-controls', null, chips.concat(rot)));
    host.appendChild(scene);
    host.appendChild(read);
    host.appendChild(out);
    paint();
    return { destroy: function () {} };
  }

  bench.model = model;
  KL.registerWidget('m7-right-triangle-congruence/bench', bench);
})(typeof window !== 'undefined' ? window : globalThis);
