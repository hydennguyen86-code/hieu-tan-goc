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
  function label(x, y, vi, en, color) { return S.t(x, y, vi, en, { size: 23, weight: 800, fill: color || INK }); }
  /** Dimension line under the bar. A long one has its label in the middle; next to O a short one keeps the label on its own side. */
  function dimension(x1, x2, y, d) {
    if (x1 === x2) return '';
    var left = x2 <= 200, x = left ? Math.min((x1 + x2) / 2, 162) : Math.max((x1 + x2) / 2, 238);
    return '<path d="M' + x1 + ',' + (y - 5) + 'v10 M' + x1 + ',' + y + 'H' + x2 + ' M' + x2 + ',' + (y - 5) + 'v10" fill="none" stroke="#64748b" stroke-width="2"/>' +
      label(x, y + 27, decimal(d, 'vi') + ' m', decimal(d, 'en') + ' m');
  }
  var PX_PER_N = 4;   // every force arrow: 4 px for 1 N, its tip on the bar at y = 107
  function beam(leftForce, leftArm, rightForce, rightArm) {
    var pivot = 200, left = Math.round(pivot - leftArm * 350), right = Math.round(pivot + rightArm * 350), tip = 107;
    var leftTail = tip - PX_PER_N * leftForce, rightTail = tip - PX_PER_N * rightForce;
    return S.card(
      '<path d="M' + pivot + ',118l-16,30h32z" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<path d="M38,113H362" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="200" cy="113" r="5" fill="#f59e0b"/>' +
      S.arrow(left, leftTail, left, tip, BLUE, 3) +
      S.arrow(right, rightTail, right, tip, RED, 3) +
      label(left, leftTail - 12, leftForce + ' N', leftForce + ' N', BLUE) +
      label(right, rightTail - 12, rightForce + ' N', rightForce + ' N', RED) +
      label(168, 146, 'O', 'O') +
      dimension(left, pivot, 163, leftArm) + dimension(pivot, right, 163, rightArm) +
      (rightArm === 0 ? label(250, 190, 'd = 0', 'd = 0', RED) : ''),
      222
    );
  }

  var STATUS = {
    level: { vi: 'Hai moment cân bằng.', en: 'The two moments balance.' },
    left: { vi: 'Thanh có xu hướng quay ngược chiều kim đồng hồ (bên trái hạ).', en: 'The bar tends to turn anticlockwise (left side down).' },
    right: { vi: 'Thanh có xu hướng quay cùng chiều kim đồng hồ (bên phải hạ).', en: 'The bar tends to turn clockwise (right side down).' }
  };

  function leverLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    /* Left fixed at 10 N × 0.2 m = 2.0 N·m (avoids leaking 6 × 0.2 = 4 × 0.3 in p-balance) */
    var leftForce = 10, leftArm = 0.2;
    var force = 5, distance = 0.2;   // moment 1 N·m: no task is done, and every task still needs its own taps
    var reported = {};
    var scene = h('div'), output = h('div.wk-msg', { 'aria-live': 'polite' });

    function markDone(id) {
      if (!reported[id]) {
        reported[id] = true;
        ctx.done(id);
      }
    }

    function controls(title, name, role, attr, values, callback, unit) {
      var seg = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(name) });
      var buttons = values.map(function (n) {
        var o = { type: 'button', onclick: function () { callback(n); paint(true); } };
        o[attr] = String(n);
        var btn = h('button.wk-btn', o, [bi({ vi: decimal(n, 'vi') + ' ' + unit, en: decimal(n, 'en') + ' ' + unit })]);
        seg.appendChild(btn);
        return btn;
      });
      host.appendChild(h('div.wk-control', null, [bi(title, 'span', 'wk-label'), seg]));
      return buttons;
    }

    var distances = controls({ vi: 'Cánh tay đòn phải', en: 'Right lever arm' }, { vi: 'Cánh tay đòn bên phải', en: 'Right-hand lever arm' }, 'arm', 'data-arm', [0, 0.1, 0.2, 0.25, 0.4],
      function (n) { distance = n; }, 'm');
    var forces = controls({ vi: 'Lực ấn bên phải', en: 'Downward force on the right' }, { vi: 'Lực bên phải', en: 'Right-hand force' }, 'force', 'data-force', [5, 8, 10],
      function (n) { force = n; }, 'N');

    function paint(fromUser) {
      distances.forEach(function (button) {
        var val = button.dataset ? +button.dataset.arm : +button.getAttribute('data-arm');
        button.setAttribute('aria-pressed', String(val === distance));
      });
      forces.forEach(function (button) {
        var val = button.dataset ? +button.dataset.force : +button.getAttribute('data-force');
        button.setAttribute('aria-pressed', String(val === force));
      });
      var state = balance(leftForce, leftArm, force, distance);
      scene.innerHTML = beam(leftForce, leftArm, force, distance);
      if (scene.firstChild && typeof scene.firstChild.setAttribute === 'function') {
        scene.firstChild.setAttribute('role', 'img');
        scene.firstChild.setAttribute('aria-label', KL.i18n.plain({ vi: 'Thanh ngang trên điểm tựa, có hai lực hướng xuống.', en: 'A horizontal bar on a pivot with two downward forces.' }));
      }
      var data = {
        vi: 'Moment bên trái ' + decimal(state.left, 'vi') + ' N·m. Moment bên phải ' + decimal(state.right, 'vi') + ' N·m.',
        en: 'Left moment ' + decimal(state.left, 'en') + ' N·m. Right moment ' + decimal(state.right, 'en') + ' N·m.'
      };
      KL.ui.clear(output).appendChild(bi(data, 'div', 'wk-value'));
      output.appendChild(bi(STATUS[state.turn]));
      if (fromUser) {
        if (distance === 0) markDone('zero');
        if (distance === 0.4 && force === 8) markDone('far');
        if (state.turn === 'level') markDone('balance');
      }
    }
    host.appendChild(scene);
    host.appendChild(output);
    paint(false);
    return { destroy: function () {} };
  }
  leverLab.model = { arm: arm, moment: moment, needed: needed, balance: balance, beam: beam };
  KL.registerWidget('p8-lever/lever-lab', leverLab);
})(typeof window !== 'undefined' ? window : globalThis);
