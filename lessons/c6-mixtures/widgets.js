/* c6-mixtures/mix-in-water — Stir substances into water to classify solution, suspension, or emulsion.
 * Pure model: mixType(substance, solubility) returns 'solution' | 'suspension' | 'emulsion'.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';

  var SAMPLES = {
    salt:   { vi: 'Muối ăn (rắn)',        en: 'Table salt (solid)',   sol: 'soluble',   phase: 'solid' },
    sugar:  { vi: 'Đường trắng (rắn)',    en: 'White sugar (solid)',  sol: 'soluble',   phase: 'solid' },
    sand:   { vi: 'Cát mịn (rắn)',        en: 'Fine sand (solid)',    sol: 'insoluble', phase: 'solid' },
    starch: { vi: 'Bột sắn dây (rắn)',    en: 'Starch powder (solid)', sol: 'insoluble', phase: 'solid' },
    oil:    { vi: 'Dầu ăn (lỏng)',        en: 'Cooking oil (liquid)', sol: 'insoluble', phase: 'liquid' }
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function mixType(solid, solubility) {
    var info = SAMPLES[solid];
    var sol = solubility || (info ? info.sol : null);
    var phase = info ? info.phase : (solid === 'oil' ? 'liquid' : 'solid');
    if (sol === 'soluble') {
      return {
        kind: 'solution',
        homogeneous: true,
        label: { vi: 'Dung dịch (đồng nhất)', en: 'Solution (homogeneous)' },
        desc: {
          vi: 'Chất tan hoàn toàn vào nước, tạo hỗn hợp trong suốt và đồng nhất.',
          en: 'Dissolves completely in water, forming a clear homogeneous mixture.'
        }
      };
    }
    if (phase === 'liquid') {
      return {
        kind: 'emulsion',
        homogeneous: false,
        label: { vi: 'Nhũ tương (không đồng nhất)', en: 'Emulsion (heterogeneous)' },
        desc: {
          vi: 'Hai chất lỏng không tan vào nhau: khi khuấy tạo giọt nhỏ lơ lửng, để yên tách lớp.',
          en: 'Two immiscible liquids: stirring makes droplets, resting separates layers.'
        }
      };
    }
    return {
      kind: 'suspension',
      homogeneous: false,
      label: { vi: 'Huyền phù (không đồng nhất)', en: 'Suspension (heterogeneous)' },
      desc: {
        vi: 'Các hạt chất rắn không tan lơ lửng làm đục nước, để yên sẽ lắng xuống đáy.',
        en: 'Insoluble solid particles float making water cloudy, then settle at the bottom.'
      }
    };
  }

  function renderSvg(curKey) {
    var res = mixType(curKey);
    var col = res.kind === 'solution' ? '#2563eb' : (res.kind === 'suspension' ? '#b45309' : '#ea580c');
    var waterFill = res.kind === 'solution' ? '#dbeafe' : (res.kind === 'suspension' ? '#fef3c7' : '#e0f2fe');

    var s = '<svg viewBox="0 0 360 176" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="176" rx="14" fill="' + PAPER + '"/>';

    /* Beaker */
    s += '<rect x="30" y="34" width="100" height="114" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>';
    s += '<rect x="33" y="68" width="94" height="77" rx="4" fill="' + waterFill + '"/>';
    if (res.kind === 'suspension') {
      [[50, 92], [72, 108], [94, 96], [108, 120], [60, 134], [84, 136], [102, 134]].forEach(function (pt) {
        s += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="4" fill="#92400e"/>';
      });
    } else if (res.kind === 'emulsion') {
      s += '<rect x="33" y="68" width="94" height="18" fill="#fde047"/>';
      [[54, 102], [80, 112], [104, 98]].forEach(function (pt) {
        s += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="5" fill="#facc15"/>';
      });
    } else {
      s += '<g class="bi-svg">' +
        '<text class="vi" x="80" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">Trong suốt</text>' +
        '<text class="en" x="80" y="124" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Clear</text>' +
        '</g>';
    }

    /* Info card */
    s += '<rect x="148" y="24" width="198" height="128" rx="12" fill="#ffffff" stroke="' + col + '" stroke-width="2.5"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="247" y="56" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">' + esc(SAMPLES[curKey].vi) + '</text>' +
      '<text class="en" x="247" y="75" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(SAMPLES[curKey].en) + '</text>' +
      '</g>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="247" y="112" text-anchor="middle" font-size="15" font-weight="800" fill="' + col + '">' + esc(res.label.vi) + '</text>' +
      '<text class="en" x="247" y="131" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(res.label.en) + '</text>' +
      '</g>';
    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('c6-mx-mix',
      '.c6mx-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.c6mx-svg svg{display:block;width:100%;max-width:380px}'
    );

    var curKey = 'salt';
    var seenKinds = { solution: true };
    var wrap = h('div.c6mx-wrap');
    var svgHost = h('div.c6mx-svg', { 'data-role': 'canvas' });
    var row = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function draw() {
      svgHost.innerHTML = renderSvg(curKey);
      ui.clear(row);
      Object.keys(SAMPLES).forEach(function (k) {
        row.appendChild(h('button', {
          type: 'button',
          'data-role': 'sample-' + k,
          'aria-pressed': String(curKey === k),
          onclick: function () {
            curKey = k;
            var res = mixType(k);
            seenKinds[res.kind] = true;
            var nKinds = Object.keys(seenKinds).length;
            if (nKinds >= 2 && ctx && ctx.done) ctx.done('try-two');
            if (nKinds >= 3 && ctx && ctx.done) ctx.done('find-all-three');
            draw();
          }
        }, bi({ vi: SAMPLES[k].vi, en: SAMPLES[k].en })));
      });
      say(mixType(curKey).desc);
    }

    wrap.appendChild(h('div.wk-label', null, bi({ vi: 'Chọn chất khuấy vào cốc nước:', en: 'Pick a substance to stir into water:' })));
    wrap.appendChild(svgHost);
    wrap.appendChild(row);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { mixType: mixType, SAMPLES: SAMPLES, renderSvg: renderSvg };
  KL.registerWidget('c6-mixtures/mix-in-water', mount);
})(typeof window !== 'undefined' ? window : globalThis);
