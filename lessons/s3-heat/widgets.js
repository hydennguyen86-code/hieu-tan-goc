/* [Qoder-dot9] s3-heat widgets: "thermo-lab" = three benches in one widget (same thermometer style as lessons/m3-measure).
 *  1) thermometer: read °C on ice water, the classroom, a warm bowl, a hot pot (the child only reads, never touches hot water)
 *  2) two spoons: a metal spoon and a plastic spoon in hot water - which handle feels hot first
 *  3) hot meets cold: heat moves from the hot cup to the cold one until both cups are the same
 * Pure model: KL.widgets['s3-heat/thermo-lab'].model (no DOM). The draw.* helpers return SVG markup, so lesson.js
 * draws its pictures with exactly the same thermometer and spoons as the lab. Times and steps are illustrative.
 * Counting classes for tests: <rect class="th-col"> liquid column, <circle class="th-bulb"> bulb,
 * <path class="tick big|small"> scale marks, <text class="th-num"> scale numbers, <path class="heat-up"> heat marks,
 * <path class="spoon metal|plastic"> one spoon, <rect class="cup-water"> water in a cup.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function n1(v) { return +v.toFixed(1); }

  /* ---------- thermometer ---------- */
  /** y of a temperature on a tube whose top edge is `top` (MAX °C) and bottom edge is `bottom` (MIN °C). */
  function yOf(t, o) {
    return n1(o.bottom - (t - model.thermo.MIN) * (o.bottom - o.top) / (model.thermo.MAX - model.thermo.MIN));
  }

  /** A thermometer reading `t`. o = { x, top, bottom, mark, labelSize }. Tube 28 wide, bulb under the tube. */
  function thermo(t, o) {
    o = o || {};
    var x = o.x == null ? 70 : o.x, top = o.top == null ? 24 : o.top, bottom = o.bottom == null ? 180 : o.bottom;
    var mark = o.mark || 5, size = o.labelSize || 22, geo = { top: top, bottom: bottom }, s = '';
    s += '<rect class="th-tube" x="' + (x - 14) + '" y="' + (top - 8) + '" width="28" height="' + (bottom - top + 16) + '" rx="14" fill="#ffffff" stroke="#475569" stroke-width="4"/>';
    s += '<circle class="th-bulb" cx="' + x + '" cy="' + (bottom + 18) + '" r="20" fill="#ef4444" stroke="#475569" stroke-width="4"/>';
    s += '<rect class="th-col" x="' + (x - 7) + '" y="' + yOf(t, geo) + '" width="14" height="' + n1(bottom + 10 - yOf(t, geo)) + '" fill="#ef4444"/>';
    for (var v = model.thermo.MIN; v <= model.thermo.MAX; v += mark) {
      var big = v % 20 === 0, y = yOf(v, geo), len = big ? 22 : 12;
      s += '<path class="tick ' + (big ? 'big' : 'small') + '" d="M' + (x + 14) + ',' + y + ' L' + (x + 14 + len) + ',' + y + '" stroke="#334155" stroke-width="' + (big ? 3 : 2) + '"/>';
      if (big) s += '<text class="th-num" x="' + (x + 20 + len) + '" y="' + n1(y + size * 0.35) + '" font-size="' + size + '" font-weight="800" fill="#334155" text-anchor="start">' + v + '</text>';
    }
    s += '<text class="th-unit" x="' + x + '" y="' + (top - 16) + '" font-size="' + size + '" font-weight="800" fill="#334155" text-anchor="middle">°C</text>';
    return s;
  }

  /* ---------- cup, spoons, heat marks ---------- */
  /** A cup: centre x, width w, rim at `top`, floor at `bottom`, water surface at `waterY`. */
  function cup(x, w, top, bottom, waterY) {
    var l = n1(x - w / 2), r = n1(x + w / 2);
    return '<rect class="cup-water" x="' + n1(l + 3) + '" y="' + waterY + '" width="' + n1(w - 6) + '" height="' + n1(bottom - waterY - 3) + '" fill="#bfdbfe"/>' +
      '<path d="M' + l + ',' + top + ' L' + l + ',' + bottom + ' L' + r + ',' + bottom + ' L' + r + ',' + top + '" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M' + l + ',' + waterY + ' L' + r + ',' + waterY + '" stroke="#2563eb" stroke-width="3"/>';
  }
  /** A spoon leaning into a cup: bowl at (bx,by), handle end at (hx,hy). mat: 'metal' | 'plastic' | 'wood'. */
  function spoon(bx, by, hx, hy, mat) {
    var fill = mat === 'metal' ? '#cbd5e1' : mat === 'wood' ? '#d6a35c' : '#f9a8d4';
    var edge = mat === 'metal' ? '#475569' : mat === 'wood' ? '#92400e' : '#9d174d';
    return '<path class="spoon ' + mat + '" d="M' + hx + ',' + hy + ' L' + n1(bx) + ',' + n1(by - 12) + '" fill="none" stroke="' + edge + '" stroke-width="9" stroke-linecap="round"/>' +
      '<ellipse cx="' + bx + '" cy="' + by + '" rx="15" ry="11" fill="' + fill + '" stroke="' + edge + '" stroke-width="3"/>';
  }
  /** k wavy heat marks rising from y at x. Draws exactly k <path class="heat-up">. */
  function heatUp(x, y, k) {
    var s = '';
    for (var i = 0; i < k; i++) s += '<path class="heat-up" d="M' + (x + i * 16) + ',' + y + ' c-7,-9 7,-14 0,-24" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>';
    return s;
  }

  var model = {
    thermo: {
      MIN: 0, MAX: 100,
      scenarios: [
        { id: 'ice', t: 0, vi: 'Nước đá đang tan', en: 'Melting ice water' },
        { id: 'room', t: 30, vi: 'Trong lớp học', en: 'Inside a classroom' },
        { id: 'bath', t: 40, vi: 'Bát nước ấm', en: 'A bowl of warm water' },
        { id: 'pot', t: 90, vi: 'Nồi nước nóng', en: 'The hot pot' }
      ],
      byId: function (id) {
        var found = null;
        model.thermo.scenarios.forEach(function (sc) { if (sc.id === id) found = sc; });
        return found || model.thermo.scenarios[0];
      },
      /** Three readings: the true one, the nearest labelled twenty, and a small step away. */
      options: function (v) {
        var set = [v], cand = [20 * Math.round(v / 20), v + 5, v - 5, v + 10, v - 10], i;
        for (i = 0; i < cand.length && set.length < 3; i++) {
          if (set.indexOf(cand[i]) < 0 && cand[i] >= model.thermo.MIN && cand[i] <= model.thermo.MAX) set.push(cand[i]);
        }
        var r = ((v % 3) + 3) % 3;
        return set.slice(r).concat(set.slice(0, r));
      },
      /** 'hot' can burn a child's hand, 'warm' feels pleasant, 'cool' feels nothing. */
      touch: function (v) { return v >= 45 ? 'hot' : v >= 38 ? 'warm' : 'cool'; }
    },
    spoons: {
      ROOM: 30, WATER: 90, METAL_STEP: 20, PLASTIC_STEP: 5, HOT_TOUCH: 45, MAX_MIN: 6,
      step: function (mat) { return mat === 'metal' ? model.spoons.METAL_STEP : model.spoons.PLASTIC_STEP; },
      /** Handle temperature after `min` whole minutes in hot water (illustrative, never above the water). */
      temp: function (mat, min) {
        var m = Math.max(0, Math.min(model.spoons.MAX_MIN, Math.round(min || 0)));
        return Math.min(model.spoons.WATER, model.spoons.ROOM + model.spoons.step(mat) * m);
      },
      feelsHot: function (mat, min) { return model.spoons.temp(mat, min) >= model.spoons.HOT_TOUCH; },
      /** First whole minute the handle reaches HOT_TOUCH, or null inside the six minutes shown. */
      firstHotMinute: function (mat) {
        for (var m = 0; m <= model.spoons.MAX_MIN; m++) if (model.spoons.feelsHot(mat, m)) return m;
        return null;
      },
      nextMinute: function (min) { return Math.min(model.spoons.MAX_MIN, Math.round(min || 0) + 1); }
    },
    pair: {
      HOT: 90, COLD: 10, STEP: 20,
      start: function () { return { hot: model.pair.HOT, cold: model.pair.COLD }; },
      /** One more minute side by side: heat moves from the hotter cup to the colder one, never the other way. */
      next: function (hot, cold) {
        var h = +hot, c = +cold, mean = (h + c) / 2;
        var d = Math.min(model.pair.STEP, Math.floor(h - mean));
        if (!(d > 0)) return { hot: h, cold: c };
        return { hot: n1(h - d), cold: n1(c + d) };
      },
      /** The same two cups after k presses. */
      after: function (k) {
        var st = model.pair.start();
        for (var i = 0; i < Math.max(0, Math.round(k || 0)); i++) st = model.pair.next(st.hot, st.cold);
        return st;
      }
    },
    draw: { thermo: thermo, cup: cup, spoon: spoon, heatUp: heatUp, yOf: yOf }
  };

  /* ---------- the lab ---------- */
  function thermoLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = {
      view: 'thermo', sc: model.thermo.byId('ice'), okReads: {},
      dipped: false, minute: 0, pair: model.pair.start(), presses: 0
    };
    var bDip, bMin, bStep, drawScenarios, ticked = {};
    /** Tell the lesson about a task only the first time the child earns it, so a repeat press stays quiet. */
    function tick(id) { if (!ticked[id]) { ticked[id] = true; ctx.done(id); } }
    KL.ui.addStyle('s3-heat', '.ht-lab .wk-seg button{min-height:46px}.ht-pane[hidden]{display:none}' +
      '.ht-row{display:flex;flex-wrap:wrap;gap:.5rem .8rem;margin-top:.6rem;align-items:center}' +
      '.ht-row button{min-height:48px;min-width:48px}.ht-note{margin:.3rem 0 0;font-size:.9rem}');
    var wrap = h('div.ht-lab');
    host.appendChild(wrap);
    var panes = {}, tabs = {};
    var tabBox = h('div.wk-seg', { role: 'group', 'data-role': 'tabs' });
    var TABS = [
      { id: 'thermo', vi: 'Nhiệt kế', en: 'Thermometer' },
      { id: 'spoons', vi: 'Hai thìa', en: 'Two spoons' },
      { id: 'pair', vi: 'Nóng gặp lạnh', en: 'Hot meets cold' }
    ];
    /** The three benches and their tab buttons exist before any of them is filled in. */
    TABS.forEach(function (t) {
      tabs[t.id] = h('button', { type: 'button', 'data-role': 'tab-' + t.id, 'data-value': t.id, 'aria-pressed': 'false',
        onclick: function () { st.view = t.id; show(); } }, bi({ vi: t.vi, en: t.en }));
      tabBox.appendChild(tabs[t.id]);
      panes[t.id] = h('div.ht-pane', { 'data-role': 'pane-' + t.id });
    });

    function btn(role, label, fn) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label));
    }
    function paneSvg(w, hh, alt) {
      var svg = S.create(w, hh, { alt: alt });
      svg.appendChild(el('g'));
      return svg;
    }
    function redraw(svg, markup) {
      S.clear(svg);
      var g = el('g');
      g.innerHTML = markup;
      svg.appendChild(g);
    }
    function out(node, lines) {
      KL.ui.clear(node);
      lines.forEach(function (l) { node.appendChild(bi(l, 'span', 'wk-value')); });
    }
    function msg(node, m) { KL.ui.clear(node).appendChild(bi(m)); }
    /** One word for how a handle of `v` °C feels on a child's hand (same thresholds as the model). */
    function feel(v) {
      var words = { cool: { vi: 'vẫn mát', en: 'still cool' }, warm: { vi: 'hơi ấm', en: 'a little warm' }, hot: { vi: 'nóng, chạm tay không nổi', en: 'too hot to touch' } };
      return words[model.thermo.touch(v)];
    }

    /* ---------------- 1) thermometer ---------------- */
    var thSvg, thOut, thMsg, thOpts;
    (function () {
      var pane = panes.thermo, T = model.thermo;
      thSvg = paneSvg(640, 360, { vi: 'Nhiệt kế có vạch °C bên cạnh một cốc nước', en: 'A thermometer with °C marks beside a cup of water' });
      thOut = h('div.wk-readout', { 'data-role': 'thermo-out' });
      thMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'thermo-msg' });
      thOpts = h('div.ht-row', { 'data-role': 'thermo-options' });
      var scBox = h('div.wk-seg', { role: 'group', 'data-role': 'thermo-scenarios' });
      drawScenarios = function () {
        KL.ui.clear(scBox);
        T.scenarios.forEach(function (sc) {
          scBox.appendChild(h('button', { type: 'button', 'data-value': sc.id, 'data-role': 'thermo-s-' + sc.id,
            'aria-pressed': st.sc.id === sc.id ? 'true' : 'false',
            onclick: function () { st.sc = sc; drawThermo(); } }, bi({ vi: sc.vi, en: sc.en })));
        });
      };
      pane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Nhiệt kế đang đo', en: 'The thermometer is measuring' }, 'span', 'wk-label'), scBox])]));
      pane.appendChild(thSvg);
      pane.appendChild(thOut);
      pane.appendChild(h('div.ht-row', null, [bi({ vi: 'Nhiệt kế chỉ bao nhiêu °C?', en: 'What does the thermometer read, in °C?' }, 'span', 'wk-label')]));
      pane.appendChild(thOpts);
      pane.appendChild(thMsg);
      pane.appendChild(h('p.ht-note', null, bi({ vi: 'Con chỉ đọc số. Đừng tự đo nước nóng: nồi nước sôi làm bỏng. Chỉ người lớn được đụng vào.', en: 'Read the number only. Never measure hot water yourself: a boiling pot burns. Only grown-ups touch it.' })));
      drawScenarios();
    })();

    function drawThermo() {
      var T = model.thermo, t = st.sc.t;
      redraw(thSvg, model.draw.thermo(t, { x: 200, top: 40, bottom: 300, mark: 5, labelSize: 30 }) +
        model.draw.cup(470, 170, 150, 310, 190));
      drawScenarios();
      out(thOut, [{ vi: 'Đang đo: ' + st.sc.vi, en: 'Measuring: ' + st.sc.en }]);
      KL.ui.clear(thOpts);
      T.options(t).forEach(function (o) {
        thOpts.appendChild(btn('thermo-opt-' + o, { vi: o + ' °C', en: o + ' °C' }, function () {
          if (o === t) {
            st.okReads[st.sc.id] = true;
            msg(thMsg, { vi: 'Đúng! ' + t + ' °C.', en: 'Yes! ' + t + ' °C.' });
            if (st.okReads.ice) tick('read-ice');
            if (st.okReads.bath) tick('read-bath');
          } else {
            msg(thMsg, { vi: 'Chưa đúng. Tìm vạch số tròn chục ngay dưới đỉnh vạch đỏ, rồi đếm vạch nhỏ: mỗi vạch 5 °C.', en: 'Not yet. Find the numbered mark just below the top of the red column, then count on: each small mark is 5 °C.' });
          }
        }));
      });
      if (!st.okReads[st.sc.id]) msg(thMsg, { vi: 'Nhìn vạch đỏ rồi bấm số.', en: 'Look at the red column, then press a number.' });
    }

    /* ---------------- 2) two spoons ---------------- */
    var spSvg, spOut, spMsg, spAns;
    (function () {
      var pane = panes.spoons;
      spSvg = paneSvg(640, 340, { vi: 'Hai thìa, một kim loại một nhựa, nhúng trong cốc nước nóng', en: 'A metal spoon and a plastic spoon in a cup of hot water' });
      spOut = h('div.wk-readout', { 'data-role': 'spoon-out' });
      spMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'spoon-msg' });
      spAns = h('div.ht-row', { 'data-role': 'spoon-answer' });
      bDip = btn('spoon-dip', { vi: 'Nhúng hai thìa vào nước nóng', en: 'Dip both spoons in hot water' }, function () {
        if (st.dipped) return;
        st.dipped = true; st.minute = 0;
        msg(spMsg, { vi: 'Nước nóng 90 °C. Bấm “Thêm 1 phút” để xem hai tay thìa.', en: 'The water is 90 °C. Press “One more minute” and watch the handles.' });
        drawSpoons();
      });
      bMin = btn('spoon-minute', { vi: 'Thêm 1 phút', en: 'One more minute' }, function () {
        if (!st.dipped) return;
        st.minute = model.spoons.nextMinute(st.minute);
        drawSpoons();
      });
      pane.appendChild(spSvg);
      pane.appendChild(h('div.ht-row', null, [bDip, bMin]));
      pane.appendChild(spOut);
      pane.appendChild(spMsg);
      pane.appendChild(h('div.ht-row', null, [bi({ vi: 'Thìa nào nóng trước?', en: 'Which handle gets hot first?' }, 'span', 'wk-label')]));
      pane.appendChild(spAns);
      pane.appendChild(h('p.ht-note', null, bi({ vi: 'Mô hình dùng nước nóng 90 °C cho dễ thấy. Ở nhà, con chỉ thử với nước ấm, cùng bố mẹ.', en: 'The model uses 90 °C water so the difference is clear. At home, test only warm water, with a parent.' })));
    })();

    function drawSpoons() {
      var SP = model.spoons, m = st.minute;
      var metal = SP.temp('metal', m), plastic = SP.temp('plastic', m);
      redraw(spSvg,
        (st.dipped ? model.draw.spoon(250, 250, 170, 60, 'metal') + model.draw.spoon(390, 250, 470, 60, 'plastic') +
          (SP.feelsHot('metal', m) ? model.draw.heatUp(138, 52, 3) : '') +
          (SP.feelsHot('plastic', m) ? model.draw.heatUp(458, 52, 1) : '')
          : '<text x="320" y="70" font-size="30" font-weight="800" fill="#64748b" text-anchor="middle">90 °C</text>') +
        model.draw.cup(320, 260, 130, 300, 170) +
        '<text x="150" y="332" font-size="30" font-weight="800" fill="#1e293b" text-anchor="middle">' + metal + ' °C</text>' +
        '<text x="490" y="332" font-size="30" font-weight="800" fill="#1e293b" text-anchor="middle">' + plastic + ' °C</text>');
      bDip.disabled = st.dipped;
      bMin.disabled = !st.dipped || m >= SP.MAX_MIN;
      out(spOut, [
        { vi: 'Đã nhúng: ' + m + ' phút', en: 'Time in the water: ' + m + ' min' },
        { vi: 'Tay thìa kim loại: ' + metal + ' °C, ' + feel(metal).vi, en: 'Metal handle: ' + metal + ' °C, ' + feel(metal).en },
        { vi: 'Tay thìa nhựa: ' + plastic + ' °C, ' + feel(plastic).vi, en: 'Plastic handle: ' + plastic + ' °C, ' + feel(plastic).en }
      ]);
      if (!st.dipped) msg(spMsg, { vi: 'Bấm “Nhúng hai thìa” để bắt đầu.', en: 'Press “Dip both spoons” to start.' });
      else if (m === 0) msg(spMsg, { vi: 'Cả hai tay thìa đang 30 °C. Bấm “Thêm 1 phút” đi con.', en: 'Both handles are 30 °C now. Press “One more minute”.' });
      else if (m >= SP.MAX_MIN) msg(spMsg, { vi: 'Hết 6 phút. Kim loại nóng tới ' + metal + ' °C, nhựa mới lên ' + plastic + ' °C.', en: 'Six minutes passed. Metal reached ' + metal + ' °C while plastic only got to ' + plastic + ' °C.' });
      KL.ui.clear(spAns);
      if (st.dipped && m >= 1) {
        spAns.appendChild(btn('spoon-ans-metal', { vi: 'Thìa kim loại', en: 'The metal spoon' }, function () {
          msg(spMsg, { vi: 'Đúng! Nhiệt chạy dọc thìa kim loại nhanh hơn, nên tay thìa nóng trước.', en: 'Right! Heat runs along metal faster, so that handle warms first.' });
          tick('spoons');
        }));
        spAns.appendChild(btn('spoon-ans-plastic', { vi: 'Thìa nhựa', en: 'The plastic spoon' }, function () {
          msg(spMsg, { vi: 'Chưa đúng. Con đọc số °C dưới hai tay thìa rồi chọn lại.', en: 'Not right. Read the two °C numbers under the handles, then choose again.' });
        }));
      }
    }

    /* ---------------- 3) hot meets cold ---------------- */
    var prSvg, prOut, prMsg;
    (function () {
      var pane = panes.pair;
      prSvg = paneSvg(640, 320, { vi: 'Hai cốc đặt cạnh nhau, một cốc nước nóng một cốc nước lạnh', en: 'Two cups side by side, one with hot water and one with cold water' });
      prOut = h('div.wk-readout', { 'data-role': 'pair-out' });
      prMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'pair-msg' });
      bStep = btn('pair-step', { vi: 'Để cạnh nhau thêm 1 phút', en: 'Keep them together 1 more minute' }, function () {
        var before = st.pair;
        st.pair = model.pair.next(before.hot, before.cold);
        st.presses += 1;
        drawPair();
        if (st.pair.hot === st.pair.cold) {
          msg(prMsg, { vi: 'Hai cốc đã bằng nhau, nhiệt không đi thêm được nữa.', en: 'Both cups are the same now, so no more heat moves.' });
        } else {
          msg(prMsg, { vi: 'Nhiệt đi từ cốc nóng sang cốc lạnh: cốc nóng nguội đi, cốc lạnh ấm lên.', en: 'Heat moves from the hot cup into the cold one: the hot cup cools, the cold cup warms.' });
        }
        if (st.presses >= 2) tick('hot-to-cold');
      });
      var bReset = btn('pair-reset', { vi: 'Làm lại', en: 'Start again' }, function () {
        st.pair = model.pair.start(); st.presses = 0;
        drawPair();
        msg(prMsg, { vi: 'Một cốc 90 °C, một cốc 10 °C. Con bấm nút xem số đổi thế nào.', en: 'One cup is 90 °C, the other 10 °C. Press the button and see.' });
      });
      pane.appendChild(prSvg);
      pane.appendChild(h('div.ht-row', null, [bStep, bReset]));
      pane.appendChild(prOut);
      pane.appendChild(prMsg);
      pane.appendChild(h('p.ht-note', null, bi({ vi: 'Số trong mô hình là minh hoạ. Ngoài đời, hai cốc để cạnh nhau sẽ dần bằng nhau.', en: 'The numbers here are illustrative. In real life two cups left together slowly even out.' })));
    })();

    function drawPair() {
      var p = st.pair;
      redraw(prSvg,
        model.draw.cup(180, 200, 120, 290, 160) + model.draw.cup(460, 200, 120, 290, 160) +
        (p.hot > p.cold ? '<g class="heat-arrow">' + KL.svg.arrow(262, 92, 378, 92, '#dc2626') + '</g>' : '') +
        '<text x="180" y="60" font-size="30" font-weight="800" fill="#dc2626" text-anchor="middle">' + p.hot + ' °C</text>' +
        '<text x="460" y="60" font-size="30" font-weight="800" fill="#0369a1" text-anchor="middle">' + p.cold + ' °C</text>');
      bStep.disabled = p.hot === p.cold;
      out(prOut, [{ vi: 'Cốc nóng: ' + p.hot + ' °C · Cốc lạnh: ' + p.cold + ' °C', en: 'Hot cup: ' + p.hot + ' °C · Cold cup: ' + p.cold + ' °C' }]);
      if (!st.presses) msg(prMsg, { vi: 'Một cốc 90 °C, một cốc 10 °C. Con bấm nút xem số đổi thế nào.', en: 'One cup is 90 °C, the other 10 °C. Press the button and see.' });
    }

    function show() {
      TABS.forEach(function (t) {
        panes[t.id].hidden = t.id !== st.view;
        tabs[t.id].setAttribute('aria-pressed', t.id === st.view ? 'true' : 'false');
      });
      if (st.view === 'thermo') drawThermo();
      else if (st.view === 'spoons') drawSpoons();
      else drawPair();
    }
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Bàn thí nghiệm', en: 'Lab bench' }, 'span', 'wk-label'), tabBox])]));
    TABS.forEach(function (t) { wrap.appendChild(panes[t.id]); });

    show();
    return { destroy: function () {} };
  }
  thermoLab.model = model;

  KL.registerWidget('s3-heat/thermo-lab', thermoLab);
})(typeof window !== 'undefined' ? window : globalThis);
