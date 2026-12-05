/* [GPT] Horizontal lever in an ideal, frictionless model. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var BLUE = '#0369a1', RED = '#b91c1c', INK = '#1e293b';

  // The angle is between the radius to the force's point and its line of action.
  function arm(radius, degrees) { return radius * Math.abs(Math.sin(degrees * Math.PI / 180)); }
  function moment(force, distance) { return force * distance; }
  function needed(load, loadArm, effortArm) { return effortArm > 0 ? moment(load, loadArm) / effortArm : null; }
  function balance(load, loadArm, effort, effortArm) {
    var left = moment(load, loadArm), right = moment(effort, effortArm), net = right - left;
    return { left: left, right: right, turn: Math.abs(net) < 1e-9 ? 'level' : net > 0 ? 'right' : 'left' };
  }
  function decimal(n, lang) {
    var s = String(Math.round(n * 100) / 100);
    return lang === 'vi' ? s.replace('.', ',') : s;
  }
  function label(x, y, vi, en, color) { return S.t(x, y, vi, en, { size: 18, weight: 800, fill: color || INK }); }
  function dimension(x1, x2, y, d) {
    if (x1 === x2) return '';
    return '<path d="M' + x1 + ',' + (y - 5) + 'v10 M' + x1 + ',' + y + 'H' + x2 + ' M' + x2 + ',' + (y - 5) + 'v10" fill="none" stroke="#64748b" stroke-width="2"/>' +
      label((x1 + x2) / 2, y + 26, decimal(d, 'vi') + ' m', decimal(d, 'en') + ' m');
  }
  function beam(leftForce, leftArm, rightForce, rightArm) {
    var pivot = 200, left = pivot - leftArm * 350, right = pivot + rightArm * 350, y = 113;
    return S.card(
      '<path d="M' + pivot + ',118l-16,30h32z" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<path d="M38,113H362" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="200" cy="113" r="5" fill="#f59e0b"/>' +
      S.arrow(left, y - 20 - leftForce * 4, left, y - 6, BLUE, 3) +
      S.arrow(right, y - 20 - rightForce * 4, right, y - 6, RED, 3) +
      label(left, y - 29 - leftForce * 4, leftForce + ' N', leftForce + ' N', BLUE) +
      label(right, y - 29 - rightForce * 4, rightForce + ' N', rightForce + ' N', RED) +
      label(200, 145, 'O', 'O') +
      dimension(left, pivot, 163, leftArm) + dimension(pivot, right, 163, rightArm) +
      (rightArm === 0 ? label(279, 178, 'd = 0', 'd = 0', RED) : ''),
      220
    );
  }

  var STATUS = {
    level: { vi: 'Hai moment cân bằng.', en: 'The two moments balance.' },
    left: { vi: 'Thanh có xu hướng quay xuống bên trái.', en: 'The left side tends to turn down.' },
    right: { vi: 'Thanh có xu hướng quay xuống bên phải.', en: 'The right side tends to turn down.' }
  };
  function leverLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var force = 4, distance = 0.2, leftForce = 6, leftArm = 0.2;
    var scene = h('div'), output = h('div.wk-msg', { 'aria-live': 'polite' });
    function controls(title, attr, values, callback, unit) {
      var buttons = values.map(function (n) {
        var o = { type: 'button', onclick: function () { callback(n); paint(); } };
        o[attr] = String(n);
        return h('button.wk-btn', o, bi({ vi: decimal(n, 'vi') + ' ' + unit, en: decimal(n, 'en') + ' ' + unit }));
      });
      host.appendChild(h('div.wk-control', null, [bi(title, 'span', 'wk-label')].concat(buttons)));
      return buttons;
    }
    var distances = controls({ vi: 'Cánh tay đòn phải', en: 'Right lever arm' }, 'data-arm', [0, 0.1, 0.2, 0.3, 0.4],
      function (n) { distance = n; }, 'm');
    var forces = controls({ vi: 'Lực ấn bên phải', en: 'Downward force on the right' }, 'data-force', [3, 4, 6, 8],
      function (n) { force = n; }, 'N');
    function paint() {
      distances.forEach(function (button) { button.setAttribute('aria-pressed', String(+button.dataset.arm === distance)); });
      forces.forEach(function (button) { button.setAttribute('aria-pressed', String(+button.dataset.force === force)); });
      var state = balance(leftForce, leftArm, force, distance);
      scene.innerHTML = beam(leftForce, leftArm, force, distance);
      scene.firstChild.setAttribute('role', 'img');
      scene.firstChild.setAttribute('aria-label', KL.i18n.plain({ vi: 'Thanh ngang trên điểm tựa, có hai lực hướng xuống.', en: 'A horizontal bar on a pivot with two downward forces.' }));
      var data = {
        vi: 'Moment trái ' + decimal(state.left, 'vi') + ' N·m. Moment phải ' + decimal(state.right, 'vi') + ' N·m.',
        en: 'Left moment ' + decimal(state.left, 'en') + ' N·m. Right moment ' + decimal(state.right, 'en') + ' N·m.'
      };
      KL.ui.clear(output).appendChild(bi(data, 'div', 'wk-value'));
      output.appendChild(bi(STATUS[state.turn]));
      if (distance === 0) ctx.done('zero');
      if (distance === 0.4 && force === 4) ctx.done('far');
      if (state.turn === 'level') ctx.done('balance');
    }
    host.appendChild(scene);
    host.appendChild(output);
    paint();
    return { destroy: function () {} };
  }
  leverLab.model = { arm: arm, moment: moment, needed: needed, balance: balance, beam: beam };
  KL.registerWidget('p8-lever/lever-lab', leverLab);
})(typeof window !== 'undefined' ? window : globalThis);
