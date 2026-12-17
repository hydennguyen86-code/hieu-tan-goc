/* Widget: m6-lines/midpoint-lab — Interactive segment and midpoint tester. */
(function (root) {
  'use strict';

  function dist(P, Q) {
    var dx = Q.x - P.x;
    var dy = Q.y - P.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function isBetween(A, B, C) {
    var dAB = dist(A, B);
    var dBC = dist(B, C);
    var dAC = dist(A, C);
    return Math.abs((dAB + dBC) - dAC) < 1e-6;
  }

  function isMidpoint(A, B, M) {
    return isBetween(A, M, B) && Math.abs(dist(A, M) - dist(M, B)) < 1e-6;
  }

  function tasksDone(state) {
    var done = [];
    if (state.triedOnSeg) done.push('on-segment');
    if (state.triedMid) done.push('find-midpoint');
    if (state.triedOff) done.push('off-line');
    return done;
  }

  var model = {
    dist: dist,
    isBetween: isBetween,
    isMidpoint: isMidpoint,
    tasksDone: tasksDone
  };

  function mount(el, ctx) {
    /* Segment AB from x=0 to x=10 cm (y=0). */
    var A = { x: 0, y: 0 };
    var B = { x: 10, y: 0 };
    var st = {
      mx: 3,
      my: 0,
      triedOnSeg: false,
      triedMid: false,
      triedOff: false
    };

    function fmt(n, lang) {
      var s = Number(n.toFixed(1)).toString();
      return lang === 'en' ? s : s.replace('.', ',');
    }

    function render() {
      var lang = (ctx && ctx.lang) || 'vi';
      var t = function (vi, en) { return lang === 'en' ? en : vi; };
      var M = { x: st.mx, y: st.my };
      var ma = dist(A, M);
      var mb = dist(M, B);
      var mid = isMidpoint(A, B, M);
      var onSeg = isBetween(A, M, B);

      /* Map x in [0,10] -> px [50,350] (30 px/cm), y in [0,4] -> py [126, 26] (25 px/cm). */
      var px = 50 + st.mx * 30;
      var py = 126 - st.my * 25;
      var status = mid
        ? t('M là TRUNG ĐIỂM của AB!', 'M is the MIDPOINT of AB!')
        : (onSeg
          ? t('M nằm giữa A, B nhưng MA ≠ MB', 'M is between A, B, but MA ≠ MB')
          : t('M không nằm trên đoạn AB!', 'M is NOT on segment AB!'));
      var statusColor = mid ? '#15803d' : (onSeg ? '#1d4ed8' : '#dc2626');

      var svg = '<svg viewBox="0 0 400 176" width="100%" role="img" aria-label="Midpoint explorer">' +
        '<rect width="400" height="176" rx="12" fill="#f8fafc"/>' +
        '<line x1="50" y1="126" x2="350" y2="126" stroke="#1d4ed8" stroke-width="3.2"/>' +
        (st.my > 0
          ? '<line x1="50" y1="126" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3"/>' +
            '<line x1="350" y1="126" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3"/>'
          : '') +
        '<circle cx="50" cy="126" r="6" fill="#1d4ed8"/>' +
        '<circle cx="350" cy="126" r="6" fill="#1d4ed8"/>' +
        '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="7" fill="' + statusColor + '"/>' +
        '<text x="50" y="152" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">A</text>' +
        '<text x="350" y="152" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">B</text>' +
        '<text x="' + px.toFixed(1) + '" y="' + (py - 12).toFixed(1) + '" text-anchor="middle" font-size="18" font-weight="700" fill="' + statusColor + '">M</text>' +
        '<text x="200" y="168" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">MA = ' + fmt(ma, lang) + ' cm · MB = ' + fmt(mb, lang) + ' cm</text>' +
        '</svg>';

      el.innerHTML = '<div class="wk-box">' + svg +
        '<div class="wk-msg" style="color:' + statusColor + ';font-weight:700">' + status + '</div>' +
        '<div class="wk-controls">' +
          '<label class="wk-label">' + t('Vị trí ngang M', 'Horizontal M') + ': <input type="range" min="1" max="9" step="0.5" value="' + st.mx + '" data-k="mx"> <span class="wk-value">' + fmt(st.mx, lang) + ' cm</span></label>' +
          '<label class="wk-label">' + t('Độ lệch khỏi AB', 'Height off AB') + ': <input type="range" min="0" max="3" step="0.5" value="' + st.my + '" data-k="my"> <span class="wk-value">' + fmt(st.my, lang) + ' cm</span></label>' +
        '</div></div>';

      el.querySelectorAll('[data-k]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var k = inp.getAttribute('data-k');
          st[k] = Number(inp.value);
          var curM = { x: st.mx, y: st.my };
          if (isMidpoint(A, B, curM)) st.triedMid = true;
          else if (isBetween(A, curM, B)) st.triedOnSeg = true;
          else if (Math.abs(dist(A, curM) - dist(curM, B)) < 1e-6) st.triedOff = true;
          var done = tasksDone(st);
          if (ctx && ctx.done) done.forEach(function (id) { ctx.done(id); });
          if (ctx && ctx.onTasks) ctx.onTasks(done);
          render();
        });
      });
    }

    render();
    return { update: render, destroy: function () {} };
  }
  mount.model = model;

  root.KL.registerWidget('m6-lines/midpoint-lab', mount);
})(typeof window === 'undefined' ? globalThis : window);
