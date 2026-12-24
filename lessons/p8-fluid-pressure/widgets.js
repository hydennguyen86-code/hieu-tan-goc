/* Interactive widget for p8-fluid-pressure:
   Diver Depth & Pascal Hydraulic Press Lab.
   Qualitative depth pressure (no p = d·h formula, faithful to KHTN 8 KNTT),
   ear-popping alert on rapid depth jump, and scaled hydraulic press F2 = F1 * (S2 / S1). */
(function (root) {
  'use strict';

  var MAX_DEPTH = 20;

  function depthLevel(depthM) {
    var d = Math.max(0, Math.min(MAX_DEPTH, Number(depthM) || 0));
    if (d === 0) return { code: 'surface', vi: 'mặt thoáng (chỉ có khí quyển)', en: 'surface (air only)' };
    if (d < 6) return { code: 'low', vi: 'áp suất nhỏ', en: 'low pressure' };
    if (d < 12) return { code: 'medium', vi: 'áp suất trung bình', en: 'medium pressure' };
    return { code: 'high', vi: 'áp suất lớn', en: 'high pressure' };
  }

  /* Pressure arrow with its head, in px: longer the deeper the diver is, never shorter than the head. */
  function arrowLen(depthM) {
    var d = Math.max(0, Math.min(MAX_DEPTH, Number(depthM) || 0));
    return 6 + d * 1.1;
  }

  /* Rapid depth change >= 6 m triggers eardrum imbalance alert (the Eustachian tube has not equalized yet). */
  function earAlert(prevM, nextM) {
    var delta = Math.abs((Number(nextM) || 0) - (Number(prevM) || 0));
    return delta >= 6;
  }

  /* Pascal's principle: p1 = p2 => F2 = F1 * (S2 / S1). */
  function transmit(F1, S1, S2) {
    var f1 = Number(F1);
    var s1 = Number(S1);
    var s2 = Number(S2);
    if (!(f1 >= 0) || !(s1 > 0) || !(s2 > 0)) {
      return { p: 0, F2: 0, ratio: 0 };
    }
    var ratio = s2 / s1;
    var p = f1 / s1;
    var F2 = f1 * ratio;
    return {
      p: Math.round(p * 100) / 100,
      F2: Math.round(F2 * 100) / 100,
      ratio: Math.round(ratio * 100) / 100
    };
  }

  function tasksDone(state) {
    var s = state || {};
    var done = [];
    if (s.reachedDeep) done.push('deep');
    if (s.triggeredEar) done.push('ear');
    if (s.testedPascal) done.push('pascal');
    return done;
  }

  function widget(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;
    var F1 = 100, S1 = 20;   // the small piston never changes
    var state = {
      depth: 0,              // what the picture shows, also while the slider is dragged
      settled: 0,            // depth at the last button press or release of the slider
      earPop: false,
      S2: 40,
      reachedDeep: false,
      triggeredEar: false,
      testedPascal: false
    };
    var reported = {};
    var ALT = KL.i18n.plain({ vi: 'Thợ lặn trong nước và máy nén thuỷ lực', en: 'A diver under water and a hydraulic press' });

    function syncTasks() {
      tasksDone(state).forEach(function (id) {
        if (reported[id]) return;
        reported[id] = true;
        ctx.done(id);
      });
    }

    /* Every change of depth that is really chosen ends here: a button, or letting the slider go. */
    function settle(m) {
      state.earPop = earAlert(state.settled, m);
      state.settled = m;
      state.depth = m;
      slider.value = String(m);
      if (m >= 12) state.reachedDeep = true;
      if (state.earPop) state.triggeredEar = true;
      draw();
      syncTasks();
    }

    function txt(x, y, s, fill, anchor) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="21" font-weight="700" fill="' + fill + '">' + s + '</text>';
    }
    function arrow(cls, x1, y1, x2, y2, color, width) {
      var a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), bx = x2 - 7 * c, by = y2 - 7 * s;
      return '<line class="' + cls + '" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="' + width + '"/>' +
        '<polygon points="' + [[x2, y2], [bx - 5 * s, by + 5 * c], [bx + 5 * s, by - 5 * c]].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="' + color + '"/>';
    }

    /* Left: 8 px = 1 m, surface at y = 50; the top of the diver marker is at the depth shown. Right: 2 px = 4 cm² of piston, 0.1 px = 1 N. */
    function picture() {
      var res = transmit(F1, S1, state.S2), s = '<svg viewBox="0 0 400 290" xmlns="http://www.w3.org/2000/svg" class="kl-svg" role="img" aria-label="' + ALT + '">';
      s += '<rect x="66" y="12" width="124" height="266" rx="8" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/><rect x="67" y="50" width="122" height="227" fill="#e0f2fe"/>' +
        '<line class="surface" x1="66" y1="50" x2="190" y2="50" stroke="#0284c7" stroke-width="2.5"/>';
      [0, 10, 20].forEach(function (m) {
        s += '<line x1="60" y1="' + (50 + 8 * m) + '" x2="74" y2="' + (50 + 8 * m) + '" stroke="#0369a1" stroke-width="2"/>' + txt(57, 57 + 8 * m, m + ' m', '#0369a1', 'end');
      });
      var x = 128, y = 50 + 8 * state.depth + 9, far = 10 + arrowLen(state.depth), red = '#dc2626';
      if (state.depth > 0) {
        s += arrow('water-push', x - far, y, x - 10, y, red, 3) + arrow('water-push', x + far, y, x + 10, y, red, 3) +
          arrow('water-push', x, y - far, x, y - 10, red, 3) + arrow('water-push', x, y + far, x, y + 10, red, 3);
      }
      s += '<circle class="diver" cx="' + x + '" cy="' + y + '" r="9" fill="' + (state.earPop ? '#f59e0b' : '#fde68a') + '" stroke="#0f172a" stroke-width="2"/><rect x="' + (x - 6) + '" y="' + (y - 4) + '" width="12" height="5" rx="2" fill="#0f172a"/>' +
        txt(128, 38, state.depth + ' m', '#0f172a');

      var w1 = S1 / 2, w2 = state.S2 / 2, x1 = 216, x2 = 380 - w2;
      s += '<rect x="200" y="12" width="192" height="266" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
        '<path d="M ' + x1 + ' 162 L ' + x1 + ' 224 L 380 224 L 380 162 L ' + x2 + ' 162 L ' + x2 + ' 200 L ' + (x1 + w1) + ' 200 L ' + (x1 + w1) + ' 162 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>' +
        '<rect class="piston-1" x="' + x1 + '" y="150" width="' + w1 + '" height="12" fill="#475569"/><rect class="piston-2" x="' + x2 + '" y="150" width="' + w2 + '" height="12" fill="#1e293b"/>' +
        arrow('push-1', x1 + w1 / 2, 150 - F1 / 10, x1 + w1 / 2, 150, '#0369a1', 4) + arrow('push-2', 380 - w2 / 2, 150, 380 - w2 / 2, 150 - res.F2 / 10, red, 4) +
        txt(208, 130, 'F₁ = ' + F1 + ' N', '#0369a1', 'start') + txt(386, 44, 'F₂ = ' + res.F2 + ' N', red, 'end') +
        txt(208, 246, 'S₁ = ' + S1 + ' cm²', '#0f172a', 'start') + txt(386, 270, 'S₂ = ' + state.S2 + ' cm²', '#0f172a', 'end');
      return s + '</svg>';
    }

    /* The controls are built once; draw() only refreshes the picture, the messages and the pressed state, so a drag is never cut. */
    var figBox = h('div');
    var depthMsg = h('div.wk-value', { 'aria-live': 'polite' });
    var pressMsg = h('div.wk-value', { 'aria-live': 'polite' });
    var earMsg = h('div.wk-msg', { 'aria-live': 'polite' });
    var slider = h('input.wk-range', {
      type: 'range', min: '0', max: String(MAX_DEPTH), step: '1', value: '0', 'data-role': 'depth-slider',
      'aria-label': KL.i18n.plain({ vi: 'Độ sâu lặn (m)', en: 'Dive depth (m)' }),
      oninput: function () { state.depth = Number(slider.value); state.earPop = false; draw(); },
      onchange: function () { settle(Number(slider.value)); }
    });
    var depthBtns = [0, 6, 14, 20].map(function (m) {
      return { m: m, el: h('button', { type: 'button', 'data-role': 'depth-btn', 'data-value': String(m), onclick: function () { settle(m); } }, m + ' m') };
    });
    var pressBtns = [40, 80, 160].map(function (s2) {
      return { s2: s2, el: h('button', { type: 'button', 'data-role': 's2-btn', 'data-value': String(s2), onclick: function () {
        state.S2 = s2;
        if (transmit(F1, S1, s2).F2 >= 400) state.testedPascal = true;
        draw();
        syncTasks();
      } }, s2 + ' cm²') };
    });

    function say(el, vi, en) { KL.ui.clear(el).appendChild(bi({ vi: vi, en: en })); }

    function draw() {
      var lvl = depthLevel(state.depth), res = transmit(F1, S1, state.S2);
      figBox.innerHTML = picture();
      say(depthMsg, 'Độ sâu ' + state.depth + ' m: ' + lvl.vi, 'Depth ' + state.depth + ' m: ' + lvl.en);
      say(pressMsg, 'S₂ gấp ' + res.ratio + ' lần S₁, F₂ gấp ' + res.ratio + ' lần F₁', 'S₂ is ' + res.ratio + ' times S₁, F₂ is ' + res.ratio + ' times F₁');
      if (state.earPop) say(earMsg, 'Báo ù tai! Độ sâu đổi quá nhanh, vòi tai chưa kịp cân bằng áp suất hai bên màng nhĩ.', 'Ear alert! The depth changed too fast: the Eustachian tube has not yet balanced the pressure on the two sides of the eardrum.');
      else say(earMsg, 'Chưa có báo ù tai.', 'No ear alert.');
      depthBtns.forEach(function (b) { b.el.setAttribute('aria-pressed', b.m === state.depth ? 'true' : 'false'); });
      pressBtns.forEach(function (b) { b.el.setAttribute('aria-pressed', b.s2 === state.S2 ? 'true' : 'false'); });
    }

    host.appendChild(figBox);
    host.appendChild(bi({
      vi: 'Đây là mô phỏng. Ngoài đời, lặn sâu phải có người hướng dẫn và xuống thật từ từ.',
      en: 'This is a simulation. In real life, deep diving needs an instructor and a slow descent.'
    }, 'p', 'muted small'));
    host.appendChild(h('div.wk-readout', null, [depthMsg, pressMsg]));
    host.appendChild(earMsg);
    host.appendChild(h('div.wk-controls', null, [
      h('div.wk-group', { style: 'flex:1 1 100%' }, [bi({ vi: 'Độ sâu lặn', en: 'Dive depth' }, 'div', 'wk-label'), slider, h('div.wk-seg', null, depthBtns.map(function (b) { return b.el; }))]),
      h('div.wk-group', null, [bi({ vi: 'Diện tích pit-tông lớn S₂', en: 'Area of the large piston S₂' }, 'div', 'wk-label'), h('div.wk-seg', null, pressBtns.map(function (b) { return b.el; }))])
    ]));
    draw();
  }

  widget.model = {
    MAX_DEPTH: MAX_DEPTH,
    depthLevel: depthLevel,
    arrowLen: arrowLen,
    earAlert: earAlert,
    transmit: transmit,
    tasksDone: tasksDone
  };

  KL.registerWidget('p8-fluid-pressure/diver-depth', widget);
})(typeof window === 'undefined' ? globalThis : window);
