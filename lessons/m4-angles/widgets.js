/* [Opus] m4-angles widgets: "angle-lab" = turn one side of an angle with buttons (+/- 1, 5, 10 degrees), read its size and its kind
 * (acute, right, obtuse, straight) on a protractor that is already in place; the sides can be made long or short (the size does not change).
 * Pure model: KL.widgets['m4-angles/angle-lab'].model (no DOM). It also holds the STRING drawing kit used by lesson.js, so the lesson
 * pictures and the lab look the same:
 *   pt(cx, cy, r, a)               point at maths angle a (0 = pointing right, counter-clockwise), computed with KL.svg.onCircle
 *   angleSvg(cx, cy, a0, a1, o)    <g class="ang" data-deg="a1-a0"> with two <line class="side"> starting at the vertex (tests can measure them)
 *   protractorSvg(cx, cy, R, o)    half protractor, flat side down, centre at (cx, cy). Inner ring (blue) has 0 on the RIGHT,
 *                                  outer ring (brown) has 0 on the LEFT, numbers every 30 degrees, ticks every 5 degrees.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b';
  var INNER = '#1d4ed8', OUTER = '#9a3412';
  var COLORS = { acute: '#16a34a', right: '#2563eb', obtuse: '#ea580c', straight: '#7c3aed' };
  var NAMES = {
    acute: { vi: 'góc nhọn', en: 'acute angle' },
    right: { vi: 'góc vuông', en: 'right angle' },
    obtuse: { vi: 'góc tù', en: 'obtuse angle' },
    straight: { vi: 'góc bẹt', en: 'straight angle' }
  };
  var ARTICLE = { acute: 'an', right: 'a', obtuse: 'an', straight: 'a' };
  var MIN = 1, MAX = 180;

  function f1(n) { return +(+n).toFixed(1); }
  /** Point at maths angle a (degrees, 0 = right, counter-clockwise), via KL.svg.onCircle (clockwise from 12 o'clock). */
  function pt(cx, cy, r, a) { return KL.svg.onCircle(cx, cy, r, 90 - a); }
  function line(p, q, color, w, extra) {
    return '<line x1="' + f1(p.x) + '" y1="' + f1(p.y) + '" x2="' + f1(q.x) + '" y2="' + f1(q.y) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function sector(cx, cy, r, a0, a1) {
    var p0 = pt(cx, cy, r, a0), p1 = pt(cx, cy, r, a1);
    return 'M' + cx + ',' + cy + ' L' + p0.x + ',' + p0.y + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 0 ' + p1.x + ',' + p1.y + ' Z';
  }
  function arc(cx, cy, r, a0, a1) {
    var p0 = pt(cx, cy, r, a0), p1 = pt(cx, cy, r, a1);
    return 'M' + p0.x + ',' + p0.y + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 0 ' + p1.x + ',' + p1.y;
  }

  /** An angle with its vertex at (cx, cy): sides at maths angles a0 and a1 (a1 > a0).
   *  o: { len (side a0), len2 (side a1), color, r (mark radius), width, dot (vertex dot, default true), fill (sector, default true) }.
   *  A 90 degree angle gets the little square, every other angle an arc. */
  function angleSvg(cx, cy, a0, a1, o) {
    o = o || {};
    var deg = Math.round((a1 - a0) * 10) / 10, len = o.len || 150, len2 = o.len2 || len, r = o.r || 36, w = o.width || 6;
    var color = o.color || COLORS[model.kind(deg)] || INK, s = '<g class="ang" data-deg="' + deg + '">';
    if (deg === 90) {
      var q = r * 0.62, p0 = pt(cx, cy, q, a0), p1 = pt(cx, cy, q, a1), pc = pt(cx, cy, q * Math.SQRT2, a0 + 45);
      s += '<path d="M' + cx + ',' + cy + ' L' + p0.x + ',' + p0.y + ' L' + pc.x + ',' + pc.y + ' L' + p1.x + ',' + p1.y + ' Z" fill="' + color + '" fill-opacity="0.22" stroke="' + color + '" stroke-width="3"/>';
    } else {
      if (o.fill !== false) s += '<path d="' + sector(cx, cy, r, a0, a1) + '" fill="' + color + '" fill-opacity="0.22"/>';
      s += '<path d="' + arc(cx, cy, r, a0, a1) + '" fill="none" stroke="' + color + '" stroke-width="3.5"/>';
    }
    s += line({ x: cx, y: cy }, pt(cx, cy, len, a0), o.sideColor || INK, w, ' class="side"');
    s += line({ x: cx, y: cy }, pt(cx, cy, len2, a1), o.sideColor || INK, w, ' class="side"');
    if (o.dot !== false) s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.max(5, w) + '" fill="' + INK + '"/>';
    return s + '</g>';
  }

  /** Half protractor, flat side on the line y = cy, centre (cx, cy), radius R.
   *  o: { num (number size, default 22), inner/outer (false hides that ring's numbers), mark: { inner: value, outer: value, color, innerColor?, outerColor? } circles a number,
   *       inside: markup drawn over the protractor but UNDER its numbers (the angle), so a side never hides a number }. */
  function protractorSvg(cx, cy, R, o) {
    o = o || {};
    var num = o.num || 22, ro = R - 30 - num * 0.32, ri = ro - num * 1.85, rm = Math.max(0.5, (ro + ri) / 2), s = '<g class="protractor">', d, p, q;   // outer numbers about 4 clear of the ticks; rm = the thin arc between the rings
    s += '<path d="M' + (cx - R) + ',' + cy + ' A' + R + ',' + R + ' 0 0 1 ' + (cx + R) + ',' + cy + ' Z" fill="#e0f2fe" fill-opacity="0.75" stroke="#0369a1" stroke-width="2.5"/>';
    s += '<path d="M' + (cx - rm) + ',' + cy + ' A' + rm + ',' + rm + ' 0 0 1 ' + (cx + rm) + ',' + cy + '" fill="none" stroke="#7dd3fc" stroke-width="1.5"/>';
    for (d = 0; d <= 180; d += 5) {
      p = pt(cx, cy, R, d); q = pt(cx, cy, R - (d % 10 === 0 ? 14 : 8), d);
      s += line(p, q, '#0369a1', d % 30 === 0 ? 2.5 : 1.5);
    }
    function label(r, a, value, color, ring) {
      var c = pt(cx, cy, r, a), y = c.y + num * 0.36;
      if (a === 0 || a === 180) y = cy - num * 0.17;   // keep 0 and 180 above the flat edge, clear of 30 and 150
      var mark = o.mark && o.mark[ring] === value;
      var mc = (o.mark && o.mark[ring + 'Color']) || (o.mark && o.mark.color) || color;
      return (mark ? '<circle class="mark-' + ring + '" cx="' + c.x + '" cy="' + f1(y - num * 0.36) + '" r="' + f1(num * 1.05) + '" fill="#ffffff" stroke="' + mc + '" stroke-width="3.5"/>' : '') +
        '<text x="' + c.x + '" y="' + f1(y) + '" text-anchor="middle" font-size="' + num + '" font-weight="800" fill="' + color + '" stroke="#ffffff" stroke-width="7" paint-order="stroke" stroke-linejoin="round" class="ring-' + ring + '">' + value + '</text>';
    }
    s += o.inside || '';
    for (d = 0; d <= 180; d += 30) {
      if (o.outer !== false) s += label(ro, d, 180 - d, OUTER, 'outer');   // outer ring: 0 on the left
      if (o.inner !== false) s += label(ri, d, d, INNER, 'inner');         // inner ring: 0 on the right
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="none" stroke="#0369a1" stroke-width="2"/>';
    return s + '</g>';
  }

  var model = {
    MIN: MIN, MAX: MAX, COLORS: COLORS, INNER: INNER, OUTER: OUTER,
    /** 'acute' (< 90), 'right' (= 90), 'obtuse' (between 90 and 180), 'straight' (= 180); null outside 0 < deg <= 180. */
    kind: function (deg) {
      if (typeof deg !== 'number' || !(deg > 0) || deg > 180) return null;
      return deg < 90 ? 'acute' : deg === 90 ? 'right' : deg < 180 ? 'obtuse' : 'straight';
    },
    /** Bilingual name of a kind: { vi: 'góc nhọn', en: 'acute angle' }. */
    name: function (kind) { var n = NAMES[kind]; return n ? { vi: n.vi, en: n.en } : null; },
    /** Bilingual label of an angle: read(60) = { vi: '60° là góc nhọn', en: '60° is an acute angle' }. */
    read: function (deg) {
      var k = model.kind(deg);
      if (!k) return null;
      return { vi: deg + '° là ' + NAMES[k].vi, en: deg + '° is ' + ARTICLE[k] + ' ' + NAMES[k].en };
    },
    /** Turn the moving side by delta degrees; the angle stays between MIN and MAX. */
    turn: function (deg, delta) { return Math.max(MIN, Math.min(MAX, deg + delta)); },
    /** The number the OTHER ring shows where the side crosses it (reading the wrong ring): 60 -> 120. */
    otherRing: function (deg) { return 180 - deg; },
    pt: pt, angleSvg: angleSvg, protractorSvg: protractorSvg
  };

  function angleLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { deg: 40, long: true, ruler: true, done: {} };
    var W = 400, H = 250, O = { x: 200, y: 212 }, R = 160;
    KL.ui.addStyle('m4-angles', '.ang4-lab .wk-btn,.ang4-lab .wk-seg button{min-height:48px;font-size:1rem}.ang4-turn .wk-btn{padding:.35rem .15rem}' +
      '.ang4-turn{display:grid;grid-template-columns:repeat(6,1fr);gap:.3rem;margin:.5rem 0}.ang4-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem}' +
      '.ang4-lab .wk-value.big{font-size:1.25rem}');
    var wrap = h('div.ang4-lab');
    host.appendChild(wrap);

    var svg = S.create(W, H, { alt: { vi: 'Một góc đỉnh O, cạnh OA nằm ngang, cạnh OB xoay được, đặt trên thước đo góc', en: 'An angle with vertex O, side OA flat, side OB can turn, on a protractor' } });
    svg.setAttribute('data-role', 'angle');
    wrap.appendChild(svg);

    var turnRow = h('div.ang4-turn', { role: 'group', 'data-role': 'turn' });
    [-10, -5, -1, 1, 5, 10].forEach(function (dlt) {
      var label = (dlt > 0 ? '+' : '−') + Math.abs(dlt) + '°';
      turnRow.appendChild(h('button.wk-btn', { type: 'button', 'data-delta': String(dlt), 'aria-label': KL.i18n.plain({ vi: (dlt > 0 ? 'Mở rộng thêm ' : 'Khép bớt ') + Math.abs(dlt) + ' độ', en: (dlt > 0 ? 'Open by ' : 'Close by ') + Math.abs(dlt) + ' degrees' }),
        onclick: function () { st.deg = model.turn(st.deg, dlt); draw(); } }, bi({ vi: label, en: label })));
    });
    wrap.appendChild(turnRow);

    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function paint() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); paint(); draw(); } }, bi(o.label)));
        });
      }
      paint();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    var sidesChanged = false;
    wrap.appendChild(h('div.ang4-row', null, [
      seg({ vi: 'Hai cạnh của góc', en: 'Sides of the angle' }, [{ value: true, label: { vi: 'Dài', en: 'Long' } }, { value: false, label: { vi: 'Ngắn', en: 'Short' } }],
        function () { return st.long; }, function (v) { if (v !== st.long) sidesChanged = true; st.long = v; }, 'sides'),
      seg({ vi: 'Thước đo góc', en: 'Protractor' }, [{ value: true, label: { vi: 'Đặt thước', en: 'Show' } }, { value: false, label: { vi: 'Cất thước', en: 'Hide' } }],
        function () { return st.ruler; }, function (v) { st.ruler = v; }, 'ruler')
    ]));

    function draw() {
      var d = st.deg, k = model.kind(d), col = COLORS[k], len = st.long ? 180 : 60, s = '';
      var angle = angleSvg(O.x, O.y, 0, d, { len: len, color: col, r: st.long ? 44 : 30 });
      if (st.ruler) {
        var inside = angle;
        if (!st.long) inside += line(pt(O.x, O.y, len, d), pt(O.x, O.y, R + 6, d), col, 3, ' stroke-dasharray="7 6"');   // a short side is extended to reach the scale
        var hit = pt(O.x, O.y, R - 2, d);
        inside += '<circle cx="' + hit.x + '" cy="' + hit.y + '" r="7" fill="' + col + '" stroke="#fff" stroke-width="2"/>';
        s += protractorSvg(O.x, O.y, R, { mark: d % 30 === 0 ? { inner: d, color: col } : null, inside: inside });
      } else {
        s += line({ x: 14, y: O.y }, { x: 386, y: O.y }, '#e2e8f0', 2) + angle;
      }
      var bp = pt(O.x, O.y, len + (st.long ? 20 : 14), d), bx = Math.max(14, Math.min(386, bp.x)), by = Math.max(22, bp.y + 8);
      if (!st.long) { bp = pt(O.x, O.y, 46, d + 26); bx = bp.x; by = bp.y + 8; }   // a short side: B stands beside it, clear of the ring numbers
      else if (d > 160) by = O.y + 30;
      else if (d < 25) by -= 16;
      s += '<text x="' + f1(bx) + '" y="' + f1(by) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">B</text>';
      s += '<text x="' + (O.x + len - 8) + '" y="' + (O.y + 30) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">A</text>';
      s += '<text x="' + (O.x - 4) + '" y="' + (O.y + 30) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">O</text>';
      svg.innerHTML = s;

      var nm = model.name(k);
      KL.ui.clear(out);
      out.appendChild(bi({ vi: 'Góc AOB = ' + d + '°', en: 'Angle AOB = ' + d + '°' }, 'span', 'wk-value big'));
      var kindEl = bi(nm, 'span', 'wk-value big');
      kindEl.style.color = col;
      kindEl.setAttribute('data-role', 'kind');
      out.appendChild(kindEl);

      var m;
      if (k === 'acute') m = { vi: 'Góc ' + d + '° bé hơn góc vuông (90°), nên là góc nhọn.', en: 'A ' + d + '° angle is smaller than a right angle (90°), so it is acute.' };
      else if (k === 'right') m = { vi: 'Đúng 90°, đây là góc vuông, giống góc vuông của thước ê ke.', en: 'Exactly 90°: a right angle, like the square corner of a set square.' };
      else if (k === 'obtuse') m = { vi: 'Góc ' + d + '° lớn hơn góc vuông nhưng bé hơn góc bẹt, nên là góc tù.', en: 'A ' + d + '° angle is bigger than a right angle but smaller than a straight angle, so it is obtuse.' };
      else m = { vi: 'Hai cạnh nằm trên một đường thẳng. Đây vẫn là một góc, gọi là góc bẹt, bằng 180°.', en: 'The two sides lie on one straight line. It is still an angle: a straight angle, 180°.' };
      var extra = null;
      if (st.ruler && d !== 90) extra = { vi: 'Con đọc ở vòng trong màu xanh, vì vòng này có số 0 nằm ở cạnh OA. Vòng ngoài chỉ ' + model.otherRing(d) + ', đọc số đó là nhầm vòng.',
        en: 'Read the blue inner ring: its 0 is on side OA. The outer ring shows ' + model.otherRing(d) + '; reading that is using the wrong ring.' };
      else if (st.ruler) extra = { vi: 'Ở 90°, hai vòng số chỉ cùng một số.', en: 'At 90°, both rings show the same number.' };
      if (!st.long) extra = { vi: 'Hai cạnh ngắn lại mà góc vẫn là ' + d + '°. Số đo góc chỉ tuỳ vào độ mở.', en: 'The sides are shorter, but the angle is still ' + d + '°. Only the opening counts.' };
      KL.ui.clear(msg).appendChild(bi(extra ? { vi: m.vi + ' ' + extra.vi, en: m.en + ' ' + extra.en } : m));

      if (k === 'right' && !st.done['right']) { st.done['right'] = true; ctx.done('right'); }
      if (k === 'obtuse' && !st.done['obtuse']) { st.done['obtuse'] = true; ctx.done('obtuse'); }
      if (k === 'straight' && !st.done['straight']) { st.done['straight'] = true; ctx.done('straight'); }
      if (sidesChanged && !st.done['sides']) { st.done['sides'] = true; ctx.done('sides'); }
    }
    draw();
    return { destroy: function () {} };
  }
  angleLab.model = model;

  KL.registerWidget('m4-angles/angle-lab', angleLab);
})(typeof window !== 'undefined' ? window : globalThis);
