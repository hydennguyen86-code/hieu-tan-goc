/* c6-fuels-food/coal-stove — Adjust air supply on a coal stove (qualitative only).
 * Pure model: burnState(air) classifies 'low' | 'good' | 'excess' with no invented temperatures.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function burnState(air) {
    if (air === 'low' || air === 0) {
      return {
        level: 'low',
        complete: false,
        title: { vi: 'Thiếu không khí', en: 'Too little air' },
        flame: { vi: 'Lửa yếu, nhiều khói đen', en: 'Weak flame, heavy smoke' },
        note: {
          vi: 'Than cháy không hoàn toàn, sinh nhiều khí độc và gây lãng phí nhiên liệu.',
          en: 'Coal burns incompletely, making harmful smoke and wasting fuel.'
        }
      };
    }
    if (air === 'excess' || air === 2) {
      return {
        level: 'excess',
        complete: true,
        title: { vi: 'Quá nhiều gió', en: 'Too much air' },
        flame: { vi: 'Gió thổi mạnh, thất thoát nhiệt', en: 'Strong draft wastes heat' },
        note: {
          vi: 'Gió quá lớn mang nhiệt bay đi nhanh, làm tốn nhiên liệu hơn.',
          en: 'Excess air blows heat away quickly and wastes fuel.'
        }
      };
    }
    return {
      level: 'good',
      complete: true,
      title: { vi: 'Đủ không khí', en: 'Enough air' },
      flame: { vi: 'Cháy hoàn toàn, tỏa nhiệt đều', en: 'Complete burn, steady heat' },
      note: {
        vi: 'Cung cấp vừa đủ không khí (oxygen) giúp than cháy hoàn toàn, ít khói và tiết kiệm nhiên liệu.',
        en: 'Supplying just enough air (oxygen) gives clean, complete burning and saves fuel.'
      }
    };
  }

  function renderSvg(curAir) {
    var st = burnState(curAir);
    var col = st.level === 'good' ? '#16a34a' : (st.level === 'low' ? '#dc2626' : '#ea580c');
    var flameH = st.level === 'good' ? 54 : (st.level === 'low' ? 28 : 42);
    var flameCol = st.level === 'good' ? '#f97316' : (st.level === 'low' ? '#b91c1c' : '#f59e0b');
    var ventW = st.level === 'low' ? 16 : (st.level === 'good' ? 38 : 66);

    var s = '<svg viewBox="0 0 360 176" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="176" rx="14" fill="' + PAPER + '"/>';

    /* Stove body */
    s += '<rect x="28" y="96" width="110" height="62" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>';
    s += '<rect x="' + (83 - ventW / 2) + '" y="136" width="' + ventW + '" height="16" rx="4" fill="#1e293b"/>';

    /* Coal bed */
    [54, 74, 94, 112].forEach(function (cx) {
      s += '<circle cx="' + cx + '" cy="96" r="10" fill="#334155"/>';
    });

    /* Flame */
    s += '<polygon points="62,92 83,' + (92 - flameH) + ' 104,92" fill="' + flameCol + '"/>';
    if (st.level === 'low') {
      s += '<circle cx="83" cy="40" r="12" fill="#64748b" opacity="0.7"/>';
      s += '<circle cx="98" cy="28" r="10" fill="#94a3b8" opacity="0.6"/>';
    }

    /* Status card on right */
    s += '<rect x="156" y="24" width="190" height="128" rx="12" fill="#ffffff" stroke="' + col + '" stroke-width="2.5"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="251" y="58" text-anchor="middle" font-size="16" font-weight="800" fill="' + col + '">' + esc(st.title.vi) + '</text>' +
      '<text class="en" x="251" y="78" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(st.title.en) + '</text>' +
      '</g>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="251" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">' + esc(st.flame.vi) + '</text>' +
      '<text class="en" x="251" y="134" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(st.flame.en) + '</text>' +
      '</g>';
    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('c6-ff-stove',
      '.c6ff-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.c6ff-svg svg{display:block;width:100%;max-width:380px}'
    );

    var curAir = 'good';
    var wrap = h('div.c6ff-wrap');
    var svgHost = h('div.c6ff-svg', { 'data-role': 'canvas' });
    var row = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    var opts = [
      { id: 'low',    vi: 'Đóng nhỏ (thiếu khí)', en: 'Low (too little air)' },
      { id: 'good',   vi: 'Mở vừa (đủ khí)',      en: 'Medium (enough air)' },
      { id: 'excess', vi: 'Mở quá lớn (nhiều gió)', en: 'High (too much air)' }
    ];

    function draw() {
      svgHost.innerHTML = renderSvg(curAir);
      ui.clear(row);
      opts.forEach(function (o) {
        row.appendChild(h('button', {
          type: 'button',
          'data-role': 'air-' + o.id,
          'aria-pressed': String(curAir === o.id),
          onclick: function () {
            curAir = o.id;
            if (o.id === 'low' && ctx && ctx.done) ctx.done('test-low');
            if (o.id === 'good' && ctx && ctx.done) ctx.done('test-good');
            draw();
          }
        }, bi({ vi: o.vi, en: o.en })));
      });
      say(burnState(curAir).note);
    }

    wrap.appendChild(h('div.wk-label', null, bi({ vi: 'Chỉnh cửa gió bếp than:', en: 'Adjust the stove air vent:' })));
    wrap.appendChild(svgHost);
    wrap.appendChild(row);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { burnState: burnState, renderSvg: renderSvg };
  KL.registerWidget('c6-fuels-food/coal-stove', mount);
})(typeof window !== 'undefined' ? window : globalThis);
