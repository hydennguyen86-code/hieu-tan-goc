/* p6-friction-drag/push-box — Push a box on ice, wood, or carpet to compare qualitative friction.
 * Pure model: roughness(surface) returns qualitative roughness rank and level (no invented numbers).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', ORANGE = '#ea580c', RED = '#dc2626';

  var SURFACES = {
    ice: {
      id: 'ice',
      level: 'low',
      rank: 1,
      name: { vi: 'Mặt băng trơn', en: 'Smooth ice' },
      forceLabel: { vi: 'Lực đẩy nhỏ', en: 'Small push' },
      desc: { vi: 'Bề mặt rất nhẵn nên lực ma sát rất nhỏ, chỉ cần đẩy nhẹ là hộp trượt ngay.', en: 'Very smooth surface gives very small friction, so a gentle push slides the box easily.' },
      color: BLUE,
      arrowLen: 46,
      floorFill: '#dbeafe'
    },
    wood: {
      id: 'wood',
      level: 'medium',
      rank: 2,
      name: { vi: 'Sàn gỗ', en: 'Wood floor' },
      forceLabel: { vi: 'Lực đẩy vừa', en: 'Medium push' },
      desc: { vi: 'Bề mặt gỗ có độ gồ ghề vừa phải, cần đẩy mạnh hơn mặt băng để thắng ma sát nghỉ.', en: 'Wood has moderate roughness, needing a stronger push than ice to overcome static friction.' },
      color: ORANGE,
      arrowLen: 82,
      floorFill: '#fed7aa'
    },
    carpet: {
      id: 'carpet',
      level: 'high',
      rank: 3,
      name: { vi: 'Thảm dày nhám', en: 'Rough carpet' },
      forceLabel: { vi: 'Lực đẩy lớn', en: 'Large push' },
      desc: { vi: 'Bề mặt thảm rất gồ ghề tạo lực ma sát lớn, phải đẩy rất mạnh hộp mới bắt đầu trượt.', en: 'Thick rough carpet creates large friction, requiring a strong push before the box starts sliding.' },
      color: RED,
      arrowLen: 118,
      floorFill: '#fecaca'
    }
  };

  var ORDER = ['ice', 'wood', 'carpet'];

  function roughness(surface) {
    if (!surface || !SURFACES[surface]) return null;
    return SURFACES[surface];
  }

  function renderSvg(surf) {
    var s = '<svg viewBox="0 0 360 176" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="176" rx="14" fill="' + PAPER + '"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="180" y="24" text-anchor="middle" font-size="15" font-weight="800" fill="' + surf.color + '">' + surf.name.vi + ': ' + surf.forceLabel.vi + '</text>' +
      '<text class="en" x="180" y="42" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + surf.name.en + ': ' + surf.forceLabel.en + '</text>' +
      '</g>';
    /* Floor */
    s += '<rect x="18" y="132" width="324" height="24" rx="6" fill="' + surf.floorFill + '" stroke="' + surf.color + '" stroke-width="1.8"/>';
    /* Box */
    s += '<rect x="158" y="76" width="76" height="56" rx="8" fill="#ffffff" stroke="' + INK + '" stroke-width="2.4"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="196" y="102" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">Hộp</text>' +
      '<text class="en" x="196" y="120" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Box</text>' +
      '</g>';
    /* Push arrow on left */
    var x1 = 152 - surf.arrowLen;
    s += '<line x1="' + x1 + '" y1="104" x2="144" y2="104" stroke="' + surf.color + '" stroke-width="4"/>';
    s += '<polygon points="142,97 156,104 142,111" fill="' + surf.color + '"/>';
    /* Friction arrow on right bottom opposing motion */
    var fx2 = 240 + Math.round(surf.arrowLen * 0.72);
    s += '<line x1="' + fx2 + '" y1="126" x2="246" y2="126" stroke="#475569" stroke-width="3.2"/>';
    s += '<polygon points="248,120 236,126 248,132" fill="#475569"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="292" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#475569">Ma sát</text>' +
      '<text class="en" x="292" y="106" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Friction</text>' +
      '</g>';
    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-fd-box',
      '.p6fd-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.p6fd-svg svg{display:block;width:100%;max-width:380px}'
    );

    var current = 'wood';
    var tried = { wood: true };

    var wrap = h('div.p6fd-wrap');
    var btnRow = h('div.wk-seg');
    var svgHost = h('div.p6fd-svg', { 'data-role': 'canvas' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function draw() {
      var surf = SURFACES[current];
      svgHost.innerHTML = renderSvg(surf);
      ui.clear(btnRow);
      ORDER.forEach(function (id) {
        var s = SURFACES[id];
        btnRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'surf-' + id,
          'aria-pressed': String(current === id),
          onclick: function () {
            current = id;
            tried[id] = true;
            var n = Object.keys(tried).length;
            if (ctx && ctx.done) {
              if (n >= 2) ctx.done('try-two');
              if (n >= 3) ctx.done('try-all');
            }
            draw();
          }
        }, bi(s.name)));
      });

      ui.clear(msg);
      msg.appendChild(bi(surf.desc));
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn bề mặt sàn để so sánh lực đẩy cần thiết giúp hộp bắt đầu trượt:',
      en: 'Pick a floor surface to compare the push needed to start sliding the box:'
    })));
    wrap.appendChild(btnRow);
    wrap.appendChild(svgHost);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { roughness: roughness, SURFACES: SURFACES, renderSvg: renderSvg };
  KL.registerWidget('p6-friction-drag/push-box', mount);
})(typeof window !== 'undefined' ? window : globalThis);
