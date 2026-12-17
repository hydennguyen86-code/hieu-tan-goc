/* Widget: m6-angles/protractor-lab — Interactive protractor angle explorer. */
(function (root) {
  'use strict';

  function angleKind(deg) {
    if (deg < 0 || deg > 180) throw new Error('Angle must be in [0, 180]');
    if (deg === 0) return 'zero';
    if (deg < 90) return 'acute';
    if (deg === 90) return 'right';
    if (deg < 180) return 'obtuse';
    return 'straight';
  }

  function rayEnd(cx, cy, r, deg) {
    var rad = (deg * Math.PI) / 180;
    return { x: +(cx + r * Math.cos(rad)).toFixed(1), y: +(cy - r * Math.sin(rad)).toFixed(1) };
  }

  function tasksDone(state) {
    var done = [];
    if (state.triedRight) done.push('make-right');
    if (state.triedObtuse) done.push('make-obtuse');
    if (state.triedStraight) done.push('make-straight');
    return done;
  }

  var model = {
    angleKind: angleKind,
    rayEnd: rayEnd,
    tasksDone: tasksDone
  };

  function mount(el, ctx) {
    var st = {
      deg: 45,
      triedRight: false,
      triedObtuse: false,
      triedStraight: false
    };

    function labelKind(k, lang) {
      var map = {
        zero: lang === 'en' ? 'Zero angle (0°)' : 'Góc không (0°)',
        acute: lang === 'en' ? 'Acute angle (0° < α < 90°)' : 'Góc nhọn (0° < α < 90°)',
        right: lang === 'en' ? 'Right angle (90°)' : 'Góc vuông (90°)',
        obtuse: lang === 'en' ? 'Obtuse angle (90° < α < 180°)' : 'Góc tù (90° < α < 180°)',
        straight: lang === 'en' ? 'Straight angle (180°)' : 'Góc bẹt (180°)'
      };
      return map[k];
    }

    function render() {
      var lang = (ctx && ctx.lang) || 'vi';
      var t = function (vi, en) { return lang === 'en' ? en : vi; };
      var k = angleKind(st.deg);
      var cx = 200, cy = 148, r = 104;
      var end = rayEnd(cx, cy, r, st.deg);
      var arcEnd = rayEnd(cx, cy, 34, st.deg);
      var color = k === 'right' ? '#0f766e' : (k === 'obtuse' ? '#d97706' : (k === 'straight' ? '#dc2626' : '#1d4ed8'));

      var marker = k === 'right'
        ? '<rect x="200" y="128" width="20" height="20" fill="none" stroke="#0f766e" stroke-width="2.2"/>'
        : (st.deg > 0
          ? '<path d="M 234 148 A 34 34 0 0 0 ' + arcEnd.x + ' ' + arcEnd.y + '" fill="none" stroke="' + color + '" stroke-width="2.6"/>'
          : '');

      var svg = '<svg viewBox="0 0 400 184" width="100%" role="img" aria-label="Interactive protractor">' +
        '<rect width="400" height="184" rx="12" fill="#f8fafc"/>' +
        '<path d="M 96 148 A 104 104 0 0 1 304 148 Z" fill="#fef3c7" fill-opacity="0.4" stroke="#cbd5e1" stroke-width="2"/>' +
        '<line x1="200" y1="148" x2="316" y2="148" stroke="#1d4ed8" stroke-width="3"/>' +
        '<line x1="200" y1="148" x2="' + end.x + '" y2="' + end.y + '" stroke="' + color + '" stroke-width="3.2"/>' +
        marker +
        '<circle cx="200" cy="148" r="5" fill="#0f172a"/>' +
        '<text x="322" y="154" font-size="18" font-weight="700" fill="#1d4ed8">0°</text>' +
        '<text x="200" y="34" text-anchor="middle" font-size="18" fill="#64748b">90°</text>' +
        '<text x="68" y="154" text-anchor="middle" font-size="18" fill="#64748b">180°</text>' +
        '<text x="200" y="176" text-anchor="middle" font-size="19" font-weight="700" fill="' + color + '">xOy = ' + st.deg + '°</text>' +
        '</svg>';

      el.innerHTML = '<div class="wk-box">' + svg +
        '<div class="wk-msg" style="color:' + color + ';font-weight:700">' + labelKind(k, lang) + '</div>' +
        '<div class="wk-controls">' +
          '<label class="wk-label">' + t('Số đo góc', 'Angle measure') + ': <input type="range" min="10" max="180" step="5" value="' + st.deg + '" data-k="deg"> <span class="wk-value">' + st.deg + '°</span></label>' +
        '</div></div>';

      el.querySelector('[data-k="deg"]').addEventListener('input', function (ev) {
        st.deg = Number(ev.target.value);
        var kind = angleKind(st.deg);
        if (kind === 'right') st.triedRight = true;
        if (kind === 'obtuse') st.triedObtuse = true;
        if (kind === 'straight') st.triedStraight = true;
        var done = tasksDone(st);
        if (ctx && ctx.done) done.forEach(function (id) { ctx.done(id); });
        if (ctx && ctx.onTasks) ctx.onTasks(done);
        render();
      });
    }

    render();
    return { update: render, destroy: function () {} };
  }
  mount.model = model;

  root.KL.registerWidget('m6-angles/protractor-lab', mount);
})(typeof window === 'undefined' ? globalThis : window);
