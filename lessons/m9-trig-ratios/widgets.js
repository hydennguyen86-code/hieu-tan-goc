/* m9-trig-ratios widgets (Toán 9 tập một, Chương IV Bài 11, Kết nối tri thức).
 * "scale-triangle": scale a right triangle while keeping acute angle fixed to show ratios stay constant.
 * Pure model: KL.widgets['m9-trig-ratios/scale-triangle'].model (no DOM).
 * All examples and geometry are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', PURPLE = '#7c3aed';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function fmt3(v) { return (Math.round(v * 1000) / 1000).toFixed(3).replace('.', ','); }

  /** Pure function: trigonometric ratios of an acute angle in degrees (0 < deg < 90). */
  function ratios(angleDeg) {
    var d = Number(angleDeg);
    if (!(d > 0 && d < 90)) throw new Error('angleDeg must be in (0, 90)');
    var rad = d * Math.PI / 180;
    var s = Math.sin(rad);
    var c = Math.cos(rad);
    var t = Math.tan(rad);
    return {
      deg: d,
      sin: r4(s),
      cos: r4(c),
      tan: r4(t),
      cot: r4(1 / t)
    };
  }

  /** Pure function: exact pixel coordinates of a right triangle at A with angle B = angleDeg. */
  function triangleCoords(angleDeg, scale) {
    var rad = angleDeg * Math.PI / 180;
    var hyp = 140 * scale;
    var adj = hyp * Math.cos(rad);
    var opp = hyp * Math.sin(rad);
    var ax = 56, ay = 186;
    return {
      A: { x: r2(ax), y: r2(ay) },
      B: { x: r2(ax + adj), y: r2(ay) },
      C: { x: r2(ax), y: r2(ay - opp) },
      adj: r2(adj),
      opp: r2(opp),
      hyp: r2(hyp)
    };
  }

  function tasksDone(state) {
    var s = state || {};
    return {
      scaled: !!s.changedScale,
      changedAngle: !!s.changedAngle
    };
  }

  function renderSvg(angleDeg, scale) {
    var tr = triangleCoords(angleDeg, scale);
    var rt = ratios(angleDeg);
    var A = tr.A, B = tr.B, C = tr.C;
    var s = '<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="250" rx="14" fill="' + PAPER + '"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="180" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">α = ' + angleDeg + '°   |   Tỉ lệ ' + String(scale).replace('.', ',') + '×</text>' +
      '<text class="en" x="180" y="42" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">α = ' + angleDeg + '°   |   Scale ' + scale + '×</text>' +
      '</g>';

    /* Exact right triangle */
    s += '<polygon class="tri-exact" points="' + A.x + ',' + A.y + ' ' + B.x + ',' + B.y + ' ' + C.x + ',' + C.y + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    /* Right-angle mark at A */
    s += '<path d="M' + (A.x + 12) + ',' + A.y + ' V' + (A.y - 12) + ' H' + A.x + '" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';
    /* Highlight opposite & adjacent */
    s += '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + C.x + '" y2="' + C.y + '" stroke="' + ORANGE + '" stroke-width="3.5"/>';
    s += '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + B.x + '" y2="' + B.y + '" stroke="' + GREEN + '" stroke-width="3.5"/>';

    /* Vertex labels */
    s += '<text x="' + (A.x - 14) + '" y="' + (A.y + 6) + '" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">A</text>';
    s += '<text x="' + (B.x + 10) + '" y="' + (B.y + 6) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + INK + '">B</text>';
    s += '<text x="' + (C.x - 12) + '" y="' + (C.y + 4) + '" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">C</text>';

    /* Side lengths (cm units = px / 10) */
    var oppU = r2(tr.opp / 10), adjU = r2(tr.adj / 10), hypU = r2(tr.hyp / 10);
    s += '<text x="' + r2(A.x - 10) + '" y="' + r2((A.y + C.y) / 2 + 5) + '" text-anchor="end" font-size="15" font-weight="700" fill="' + ORANGE + '">' + String(oppU).replace('.', ',') + '</text>';
    s += '<text x="' + r2((A.x + B.x) / 2) + '" y="' + (A.y + 20) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">' + String(adjU).replace('.', ',') + '</text>';
    s += '<text x="' + r2((B.x + C.x) / 2 + 12) + '" y="' + r2((B.y + C.y) / 2 - 6) + '" text-anchor="start" font-size="15" font-weight="700" fill="' + BLUE + '">' + String(hypU).replace('.', ',') + '</text>';

    /* Ratios panel on the right */
    s += '<rect x="218" y="48" width="128" height="122" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<text x="230" y="74" text-anchor="start" font-size="15" font-weight="800" fill="' + ORANGE + '">sin = ' + fmt3(rt.sin) + '</text>';
    s += '<text x="230" y="102" text-anchor="start" font-size="15" font-weight="800" fill="' + GREEN + '">cos = ' + fmt3(rt.cos) + '</text>';
    s += '<text x="230" y="130" text-anchor="start" font-size="15" font-weight="800" fill="' + BLUE + '">tan = ' + fmt3(rt.tan) + '</text>';
    s += '<text x="230" y="158" text-anchor="start" font-size="15" font-weight="800" fill="' + PURPLE + '">cot = ' + fmt3(rt.cot) + '</text>';

    s += '<g class="bi-svg">' +
      '<text class="vi" x="180" y="226" text-anchor="middle" font-size="15" font-weight="700" fill="' + MUTED + '">Phóng to cạnh, tỉ số vẫn giữ nguyên!</text>' +
      '<text class="en" x="180" y="242" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Scale the sides — ratios stay unchanged!</text>' +
      '</g>';
    s += '</svg>';
    return s;
  }

  var model = {
    ratios: ratios,
    triangleCoords: triangleCoords,
    tasksDone: tasksDone,
    renderSvg: renderSvg
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-trig-scale',
      '.m9ts-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.m9ts-svg svg{display:block;width:100%;max-width:380px}'
    );

    var state = { angle: 30, scale: 1.0, changedScale: false, changedAngle: false };
    var wrap = h('div.m9ts-wrap');
    var svgHost = h('div.m9ts-svg', { 'data-role': 'canvas' });
    var scaleRow = h('div.wk-seg');
    var angleRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function setScale(sc) {
      state.scale = sc;
      if (sc !== 1.0) state.changedScale = true;
      var done = tasksDone(state);
      if (done.scaled && ctx && ctx.done) ctx.done('scale-same');
      draw();
      var rt = ratios(state.angle);
      say({
        vi: 'Tam giác phóng tỉ lệ ' + String(sc).replace('.', ',') + '×, ba cạnh đều nhân ' + String(sc).replace('.', ',') + ' nhưng sin ' + state.angle + '° vẫn bằng ' + fmt3(rt.sin) + '!',
        en: 'Triangle scaled by ' + sc + '×: all three sides scale by ' + sc + ', yet sin ' + state.angle + '° stays ' + rt.sin.toFixed(3) + '!'
      });
    }

    function setAngle(ang) {
      state.angle = ang;
      if (ang !== 30) state.changedAngle = true;
      var done = tasksDone(state);
      if (done.changedAngle && ctx && ctx.done) ctx.done('pick-angle');
      draw();
      var rt = ratios(state.angle);
      say({
        vi: 'Góc α = ' + ang + '° cho sin = ' + fmt3(rt.sin) + ', cos = ' + fmt3(rt.cos) + ', tan = ' + fmt3(rt.tan) + ' (làm tròn 3 chữ số thập phân).',
        en: 'Angle α = ' + ang + '° gives sin = ' + rt.sin.toFixed(3) + ', cos = ' + rt.cos.toFixed(3) + ', tan = ' + rt.tan.toFixed(3) + ' (3 d.p.).'
      });
    }

    function draw() {
      svgHost.innerHTML = renderSvg(state.angle, state.scale);
      ui.clear(scaleRow);
      [0.6, 1.0, 1.3].forEach(function (sc) {
        scaleRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'scale-' + sc,
          'aria-pressed': String(state.scale === sc),
          onclick: function () { setScale(sc); }
        }, String(sc).replace('.', ',') + '×'));
      });
      ui.clear(angleRow);
      [30, 45, 60].forEach(function (ang) {
        angleRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'angle-' + ang,
          'aria-pressed': String(state.angle === ang),
          onclick: function () { setAngle(ang); }
        }, ang + '°'));
      });
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: '1. Phóng to hoặc thu nhỏ tam giác vuông (giữ nguyên góc α):',
      en: '1. Scale the right triangle up or down (keeping α fixed):'
    })));
    wrap.appendChild(svgHost);
    wrap.appendChild(scaleRow);
    wrap.appendChild(h('div.wk-label', null, bi({
      vi: '2. Đổi góc nhọn đặc biệt (30°, 45°, 60°):',
      en: '2. Switch special acute angles (30°, 45°, 60°):'
    })));
    wrap.appendChild(angleRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    say({
      vi: 'Bấm 0,6× hoặc 1,3× để kiểm chứng tỉ số lượng giác chỉ phụ thuộc vào góc α, không phụ thuộc kích thước tam giác.',
      en: 'Press 0.6× or 1.3× to see that trig ratios depend only on angle α, not triangle size.'
    });
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-trig-ratios/scale-triangle', mount);
})(typeof window !== 'undefined' ? window : globalThis);
