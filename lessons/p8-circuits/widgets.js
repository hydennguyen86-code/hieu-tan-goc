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
    return S.t(x, y, vi, en || vi, { size: size || 18, fill: fill || INK, weight: 800 });
  }
  function wire(d) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; }
  function contact(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="white" stroke="' + INK + '" stroke-width="2"/>'; }
  function symbolCell(x, y, reversed) {
    return wire('M' + (x - 9) + ',' + (y - (reversed ? 9 : 16)) + 'v' + (reversed ? 18 : 32) +
      ' M' + (x + 9) + ',' + (y - (reversed ? 16 : 9)) + 'v' + (reversed ? 32 : 18));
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
      var blueArrow = (x1, y1, x2, y2) => reversed ? S.arrow(x2, y2, x1, y1, BLUE, 3) : S.arrow(x1, y1, x2, y2, BLUE, 3);
      circuit += blueArrow(88, 144, 88, 100) + blueArrow(176, 78, 223, 78) +
        blueArrow(314, 100, 314, 144) + blueArrow(274, 163, 225, 163);
    }
    return S.card(circuit, 207);
  }

  function circuitLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var closed = false, connected = true, reversed = false;
    var scene = h('div'), output = h('div.wk-msg', { 'aria-live': 'polite' });
    var controls = [
      { name: 'switch', change: function () { closed = !closed; paint(); if (closed && connected) ctx.done('light'); } },
      { name: 'wire', change: function () { connected = !connected; paint(); if (closed && !connected) ctx.done('gap'); } },
      { name: 'cell', change: function () { reversed = !reversed; paint(); if (closed && connected && reversed) ctx.done('reverse'); } }
    ].map(function (c) { return h('button.wk-btn', { type: 'button', 'data-control': c.name, onclick: c.change }); });
    function paint() {
      var result = state(closed, connected, reversed);
      var texts = [
        closed ? { vi: 'Mở công tắc', en: 'Open switch' } : { vi: 'Đóng công tắc', en: 'Close switch' },
        connected ? { vi: 'Ngắt dây nối', en: 'Disconnect wire' } : { vi: 'Nối lại dây', en: 'Reconnect wire' },
        { vi: 'Đổi cực pin', en: 'Reverse the cell' }
      ];
      controls.forEach(function (button, i) { KL.ui.clear(button).appendChild(bi(texts[i])); });
      var msg = result.lit
        ? { vi: 'Đèn sáng. Trong mạch ngoài, mũi tên đi từ cực dương đến cực âm.', en: 'The lamp lights. In the external circuit, arrows go from positive to negative.' }
        : closed
          ? { vi: 'Công tắc đã đóng nhưng dây bị ngắt. Mạch hở nên đèn tắt.', en: 'The switch is closed but a wire is disconnected. The open circuit leaves the lamp off.' }
          : { vi: 'Công tắc đang mở. Mạch chưa kín nên đèn tắt.', en: 'The switch is open. The circuit is not complete, so the lamp is off.' };
      scene.innerHTML = schematic(closed, connected, reversed, true);
      scene.firstChild.setAttribute('role', 'img');
      scene.firstChild.setAttribute('aria-label', KL.i18n.plain(msg));
      KL.ui.clear(output).appendChild(bi(msg));
    }
    host.appendChild(h('div.wk-control', null, controls));
    host.appendChild(scene);
    host.appendChild(output);
    paint();
    return { destroy: function () {} };
  }
  circuitLab.model = { state: state, schematic: schematic, symbolCell: symbolCell, symbolSwitch: symbolSwitch, symbolLamp: symbolLamp };
  KL.registerWidget('p8-circuits/circuit-lab', circuitLab);
})(typeof window !== 'undefined' ? window : globalThis);
