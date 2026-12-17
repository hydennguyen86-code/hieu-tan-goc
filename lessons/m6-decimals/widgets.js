/* Widget: m6-decimals/round-line — Interactive rounding number line explorer. */
(function (root) {
  'use strict';

  /* Round x to a decimal place (e.g. 10, 1, 0.1, 0.01) using SGK half-away-from-zero rule. */
  function roundTo(x, place) {
    if (!place || place <= 0) throw new Error('Invalid rounding place');
    var sign = x < 0 ? -1 : 1;
    var scaled = Math.abs(x) / place;
    var r = Math.floor(scaled + 0.5 + 1e-12) * place;
    var out = sign * r;
    /* Clean floating point noise */
    var decimals = place < 1 ? Math.round(-Math.log10(place)) : 0;
    out = Number(out.toFixed(decimals));
    return Object.is(out, -0) ? 0 : out;
  }

  function compare(a, b) {
    return a < b ? -1 : (a > b ? 1 : 0);
  }

  function tasksDone(state) {
    var done = [];
    if (state.triedDown) done.push('round-down');
    if (state.triedUp) done.push('round-up');
    if (state.triedNeg) done.push('round-neg');
    return done;
  }

  var model = {
    roundTo: roundTo,
    compare: compare,
    tasksDone: tasksDone
  };

  function fmtNum(val, lang) {
    var s = String(val);
    return lang === 'en' ? s : s.replace('.', ',');
  }

  function mount(el, ctx) {
    var st = {
      x: 6.24,
      place: 1,
      triedDown: false,
      triedUp: false,
      triedNeg: false
    };

    function classify(x, place) {
      var scaled = Math.abs(x) / place;
      var frac = scaled - Math.floor(scaled);
      if (frac + 1e-9 >= 0.5) st.triedUp = true;
      else if (frac > 1e-9) st.triedDown = true;
      if (x < 0) st.triedNeg = true;
    }

    function render() {
      var lang = (ctx && ctx.lang) || 'vi';
      var t = function (vi, en) { return lang === 'en' ? en : vi; };
      var r = roundTo(st.x, st.place);
      var low = Math.floor(st.x / st.place) * st.place;
      var high = low + st.place;
      var decimals = st.place < 1 ? Math.round(-Math.log10(st.place)) : 0;
      low = Number(low.toFixed(decimals));
      high = Number(high.toFixed(decimals));
      var mid = Number(((low + high) / 2).toFixed(decimals + 1));
      var ratio = (st.x - low) / (high - low);
      var px = 44 + ratio * 312;
      var rPx = Math.abs(r - low) < Math.abs(r - high) ? 44 : 356;

      var svg = '<svg viewBox="0 0 400 164" width="100%" role="img" aria-label="Rounding number line">' +
        '<rect width="400" height="164" rx="12" fill="#f8fafc"/>' +
        '<line x1="30" y1="88" x2="370" y2="88" stroke="#334155" stroke-width="2.6"/>' +
        '<line x1="44" y1="76" x2="44" y2="100" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<line x1="200" y1="80" x2="200" y2="96" stroke="#94a3b8" stroke-width="2"/>' +
        '<line x1="356" y1="76" x2="356" y2="100" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<circle cx="' + rPx + '" cy="88" r="10" fill="none" stroke="#15803d" stroke-width="3"/>' +
        '<circle cx="' + px.toFixed(1) + '" cy="88" r="7" fill="#dc2626"/>' +
        '<text x="' + px.toFixed(1) + '" y="62" text-anchor="middle" font-size="19" font-weight="700" fill="#dc2626">' + fmtNum(st.x, lang) + '</text>' +
        '<text x="44" y="124" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">' + fmtNum(low, lang) + '</text>' +
        '<text x="200" y="124" text-anchor="middle" font-size="18" fill="#64748b">' + fmtNum(mid, lang) + '</text>' +
        '<text x="356" y="124" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">' + fmtNum(high, lang) + '</text>' +
        '<text x="200" y="152" text-anchor="middle" font-size="19" font-weight="700" fill="#15803d">≈ ' + fmtNum(r, lang) + '</text>' +
        '</svg>';

      el.innerHTML = '<div class="wk-box">' + svg +
        '<div class="wk-controls">' +
          '<label class="wk-label">x: <input type="range" min="-9.95" max="9.95" step="0.05" value="' + st.x + '" data-k="x"> <span class="wk-value">' + fmtNum(st.x, lang) + '</span></label>' +
          '<label class="wk-label">' + t('Hàng làm tròn', 'Round place') + ': <select data-k="place">' +
            '<option value="0.1"' + (st.place === 0.1 ? ' selected' : '') + '>' + t('Phần mười (0,1)', 'Tenths (0.1)') + '</option>' +
            '<option value="1"' + (st.place === 1 ? ' selected' : '') + '>' + t('Đơn vị (1)', 'Ones (1)') + '</option>' +
            '<option value="10"' + (st.place === 10 ? ' selected' : '') + '>' + t('Chục (10)', 'Tens (10)') + '</option>' +
          '</select></label>' +
        '</div></div>';

      el.querySelectorAll('[data-k]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var k = inp.getAttribute('data-k');
          st[k] = Number(inp.value);
          classify(st.x, st.place);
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

  root.KL.registerWidget('m6-decimals/round-line', mount);
})(typeof window === 'undefined' ? globalThis : window);
