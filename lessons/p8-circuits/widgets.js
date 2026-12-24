/* [GPT] One ideal DC loop, with an incandescent lamp and two distinct ways to break the loop. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, INK = '#334155', BLUE = '#0369a1';
  var LOOP = [[76, 175], [76, 64], [326, 64], [326, 175]];
  function state(closed, connected, reversed) {
    var lit = !!closed && !!connected;
    return {
      lit: lit,
      positive: reversed ? 'right' : 'left',
      direction: lit ? (reversed ? 'anticlockwise' : 'clockwise') : null,
      trace: lit ? (reversed ? LOOP.slice().reverse() : LOOP.slice()).map(function (p) { return p.slice(); }) : []
    };
  }
  function label(x, y, vi, en, fill, size) {
    return S.t(x, y, vi, en || vi, { size: size || 23, fill: fill || INK, weight: 800 });
  }
  function wire(d) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; }
  function contact(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="white" stroke="' + INK + '" stroke-width="2"/>'; }
  /** Cell symbol: long thin line = positive pole, short thick line = negative pole. */
  function symbolCell(x, y, reversed) {
    var plus = reversed ? x + 9 : x - 9, minus = reversed ? x - 9 : x + 9;
    return '<path class="cell-plus" d="M' + plus + ',' + (y - 16) + 'v32" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="cell-minus" d="M' + minus + ',' + (y - 9) + 'v18" fill="none" stroke="' + INK + '" stroke-width="6"/>';
  }
  function symbolSwitch(x, y, closed) {
    return wire('M' + (x - 19) + ',' + y + 'L' + (x + 19) + ',' + (closed ? y : y - 22)) +
      contact(x - 19, y) + contact(x + 19, y);
  }
  function symbolLamp(x, y, lit) {
    var r = 18;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (lit ? '#fde68a' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>' +
      wire('M' + (x - 12) + ',' + (y - 12) + 'l24,24M' + (x + 12) + ',' + (y - 12) + 'l-24,24');
  }
  function schematic(closed, connected, reversed, showCurrent) {
    var result = state(closed, connected, reversed), plus = reversed ? 209 : 191, minus = reversed ? 191 : 209;
    var leftReturn = connected ? wire('M76,175H191') :
      wire('M76,175H114M149,175H191') + contact(114, 175) + contact(149, 175);
    var circuit = wire('M76,175V64H127M165,64H242M278,64H326V175H209') + leftReturn +
      symbolSwitch(146, 64, closed) + symbolLamp(260, 64, result.lit) + symbolCell(200, 175, reversed) +
      label(plus - (reversed ? -12 : 12), 144, '+', '+', '#b91c1c', 24) +
      label(minus - (reversed ? 12 : -12), 144, '−', '−', BLUE, 24);
    if (result.lit && showCurrent) {
      var blueArrow = function (x1, y1, x2, y2) { return reversed ? S.arrow(x2, y2, x1, y1, BLUE, 3) : S.arrow(x1, y1, x2, y2, BLUE, 3); };
      circuit += blueArrow(88, 144, 88, 100) + blueArrow(176, 78, 223, 78) +
        blueArrow(314, 100, 314, 144) + blueArrow(274, 163, 225, 163);
    }
    return S.card(circuit, 207);
  }

  function circuitLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var closed = false, connected = true, reversed = false;
    var reported = {};
    var scene = h('div'), output = h('div.wk-msg', { 'aria-live': 'polite' });

    function markDone(id) {
      if (!reported[id]) {
        reported[id] = true;
        ctx.done(id);
      }
    }

    var seg = h('div.wk-seg', { role: 'group', 'data-role': 'circuit-controls', 'aria-label': KL.i18n.plain({ vi: 'Các nút của mạch điện', en: 'Circuit controls' }) });
    var controls = [
      {
        name: 'switch',
        change: function () { closed = !closed; paint(); if (closed && connected) markDone('light'); }
      },
      {
        name: 'wire',
        change: function () { connected = !connected; paint(); if (closed && !connected) markDone('gap'); }
      },
      {
        name: 'cell',
        pressed: function () { return reversed; },
        change: function () { reversed = !reversed; paint(); if (closed && connected) markDone('reverse'); }
      }
    ].map(function (c) {
      var btn = h('button.wk-btn', { type: 'button', 'data-control': c.name, onclick: c.change });
      btn._pressed = c.pressed;
      seg.appendChild(btn);
      return btn;
    });

    function paint() {
      var result = state(closed, connected, reversed);
      var texts = [
        closed ? { vi: 'Mở công tắc', en: 'Open switch' } : { vi: 'Đóng công tắc', en: 'Close switch' },
        connected ? { vi: 'Ngắt dây nối', en: 'Disconnect wire' } : { vi: 'Nối lại dây', en: 'Reconnect wire' },
        { vi: 'Đổi cực pin', en: 'Reverse the cell' }
      ];
      controls.forEach(function (button, i) {
        // only the button whose words never change tells its state; "Close switch" / "Open switch" say it themselves
        if (button._pressed) button.setAttribute('aria-pressed', String(button._pressed()));
        KL.ui.clear(button).appendChild(bi(texts[i]));
      });
      var msg = result.lit
        ? { vi: 'Đèn sáng. Ở mạch ngoài, dòng điện quy ước đi từ cực dương (+) sang cực âm (−).', en: 'The lamp lights. In the external circuit, conventional current goes from + to −.' }
        : closed
          ? { vi: 'Công tắc đã đóng nhưng dây bị ngắt. Mạch hở nên đèn tắt.', en: 'The switch is closed but a wire is disconnected. The open circuit leaves the lamp off.' }
          : { vi: 'Công tắc đang mở. Mạch chưa kín nên đèn tắt.', en: 'The switch is open. The circuit is not complete, so the lamp is off.' };
      scene.innerHTML = schematic(closed, connected, reversed, true);
      if (scene.firstChild && typeof scene.firstChild.setAttribute === 'function') {
        scene.firstChild.setAttribute('role', 'img');
        scene.firstChild.setAttribute('aria-label', KL.i18n.plain(msg));
      }
      KL.ui.clear(output).appendChild(bi(msg));
    }
    host.appendChild(h('div.wk-control', null, [seg]));
    host.appendChild(scene);
    host.appendChild(output);
    paint();
    return { destroy: function () {} };
  }
  circuitLab.model = { state: state, schematic: schematic, symbolCell: symbolCell, symbolSwitch: symbolSwitch, symbolLamp: symbolLamp };
  KL.registerWidget('p8-circuits/circuit-lab', circuitLab);
})(typeof window !== 'undefined' ? window : globalThis);
