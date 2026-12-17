/* b6-bacteria/preserve-food — Explore how food preservation methods slow bacterial growth (qualitative).
 * Pure model: slowsGrowth(method) returns { slows, title, why } with no invented temperature thresholds.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var GREEN = '#16a34a', RED = '#dc2626';

  var METHODS = {
    fridge: {
      slows: true,
      vi: 'Để trong tủ lạnh',
      en: 'Keep in fridge',
      shortVi: 'Nhiệt độ thấp',
      shortEn: 'Low temperature',
      why: {
        vi: 'Nhiệt độ lạnh làm vi khuẩn sinh trưởng rất chậm, giúp thức ăn lâu bị ôi thiu.',
        en: 'Cold temperatures greatly slow bacterial growth, keeping food fresh longer.'
      }
    },
    dry: {
      slows: true,
      vi: 'Phơi, sấy khô',
      en: 'Sun-dry / dehydrate',
      shortVi: 'Giảm nước, khô ráo',
      shortEn: 'Removes moisture',
      why: {
        vi: 'Vi khuẩn cần nước để phát triển; làm khô thức ăn giúp ức chế vi khuẩn sinh sôi.',
        en: 'Bacteria need moisture to multiply; drying food limits their growth.'
      }
    },
    salt: {
      slows: true,
      vi: 'Ướp muối / đường',
      en: 'Salt / sugar curing',
      shortVi: 'Môi trường đậm đặc',
      shortEn: 'High salt/sugar',
      why: {
        vi: 'Nồng độ muối hoặc đường cao làm vi khuẩn mất nước, khó phát triển làm hỏng thức ăn.',
        en: 'High salt or sugar draws water out of bacteria, slowing spoilage.'
      }
    },
    warmOpen: {
      slows: false,
      vi: 'Để ngoài trời nóng',
      en: 'Leave warm & open',
      shortVi: 'Vi khuẩn tăng nhanh!',
      shortEn: 'Bacteria multiply fast!',
      why: {
        vi: 'Nơi ấm, ẩm và hở nắp tạo điều kiện thuận lợi cho vi khuẩn sinh sôi nhanh làm thức ăn ôi thiu.',
        en: 'Warm, moist, uncovered air lets bacteria multiply fast and spoil food.'
      }
    }
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function slowsGrowth(method) {
    var m = METHODS[method];
    if (!m) return null;
    return { method: method, slows: m.slows, why: m.why };
  }

  function renderSvg(cur) {
    var m = METHODS[cur];
    var col = m.slows ? GREEN : RED;
    var bg = m.slows ? '#dcfce7' : '#fee2e2';
    var nDots = m.slows ? 2 : 9;

    var s = '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="170" rx="14" fill="' + PAPER + '"/>';

    /* Dish on left */
    s += '<rect x="18" y="28" width="114" height="114" rx="14" fill="' + bg + '" stroke="' + col + '" stroke-width="2.5"/>';
    var pts = [[54, 62], [96, 62], [75, 84], [48, 96], [102, 96], [62, 114], [88, 114], [75, 56], [75, 122]];
    for (var i = 0; i < nDots; i++) {
      s += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="6" fill="' + col + '"/>';
    }

    /* Info card on right */
    s += '<rect x="146" y="28" width="200" height="114" rx="12" fill="#ffffff" stroke="' + col + '" stroke-width="2.5"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="246" y="60" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">' + esc(m.vi) + '</text>' +
      '<text class="en" x="246" y="79" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(m.en) + '</text>' +
      '</g>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="246" y="112" text-anchor="middle" font-size="15" font-weight="800" fill="' + col + '">' + esc(m.shortVi) + '</text>' +
      '<text class="en" x="246" y="131" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(m.shortEn) + '</text>' +
      '</g>';
    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-bac-food',
      '.b6ba-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.b6ba-svg svg{display:block;width:100%;max-width:380px}'
    );

    var cur = 'warmOpen';
    var seenGood = {};
    var wrap = h('div.b6ba-wrap');
    var svgHost = h('div.b6ba-svg', { 'data-role': 'canvas' });
    var row = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function draw() {
      svgHost.innerHTML = renderSvg(cur);
      ui.clear(row);
      Object.keys(METHODS).forEach(function (k) {
        row.appendChild(h('button', {
          type: 'button',
          'data-role': 'm-' + k,
          'aria-pressed': String(cur === k),
          onclick: function () {
            cur = k;
            if (METHODS[k].slows) {
              seenGood[k] = true;
              if (Object.keys(seenGood).length >= 1 && ctx && ctx.done) ctx.done('try-preserve');
              if (Object.keys(seenGood).length >= 3 && ctx && ctx.done) ctx.done('try-all-three');
            }
            draw();
          }
        }, bi({ vi: METHODS[k].vi, en: METHODS[k].en })));
      });
      say(METHODS[cur].why);
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn cách bảo quản thức ăn để xem vi khuẩn phát triển ra sao:',
      en: 'Pick a food-storage method to see how bacterial growth responds:'
    })));
    wrap.appendChild(svgHost);
    wrap.appendChild(row);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { slowsGrowth: slowsGrowth, METHODS: METHODS, renderSvg: renderSvg };
  KL.registerWidget('b6-bacteria/preserve-food', mount);
})(typeof window !== 'undefined' ? window : globalThis);
