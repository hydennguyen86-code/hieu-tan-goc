/* p6-weight-gravity/spring-scale — Hang objects of different masses on a spring scale to see P ≈ 10 m.
 * Pure model: weight(massKg) returns approximate weight in Newtons (10 * massKg), or null if invalid.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c';

  var ITEMS = [
    { id: 'apple',  massKg: 0.2, vi: 'Quả táo (0,2 kg)',   en: 'Apple (0.2 kg)' },
    { id: 'book',   massKg: 0.5, vi: 'Quyển sách (0,5 kg)', en: 'Book (0.5 kg)' },
    { id: 'rice',   massKg: 1.0, vi: 'Túi gạo (1 kg)',      en: 'Rice bag (1 kg)' },
    { id: 'melon',  massKg: 2.0, vi: 'Quả dưa (2 kg)',      en: 'Melon (2 kg)' }
  ];

  function weight(massKg) {
    if (typeof massKg !== 'number' || !isFinite(massKg) || massKg < 0) return null;
    return Math.round(massKg * 10 * 100) / 100;
  }

  function fmtVi(n) { return String(n).replace('.', ','); }

  function renderSvg(item) {
    var P = weight(item.massKg);
    var stretch = Math.round(item.massKg * 26);
    var hookY = 72 + stretch;
    var s = '<svg viewBox="0 0 360 198" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="198" rx="14" fill="' + PAPER + '"/>';
    /* Support bar */
    s += '<rect x="52" y="16" width="84" height="8" rx="4" fill="#64748b"/>';
    /* Scale body */
    s += '<rect x="74" y="24" width="40" height="88" rx="8" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    /* Spring zig-zag */
    var topY = 30, botY = Math.min(hookY, 130);
    s += '<line x1="94" y1="' + topY + '" x2="94" y2="' + botY + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6,4"/>';
    /* Hanging weight box */
    s += '<rect x="68" y="' + botY + '" width="52" height="36" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<text x="94" y="' + (botY + 23) + '" text-anchor="middle" font-size="15" font-weight="800" fill="' + BLUE + '">' + fmtVi(item.massKg) + ' kg</text>';
    /* Right readout card */
    s += '<rect x="150" y="24" width="194" height="150" rx="12" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="247" y="52" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Khối lượng: ' + fmtVi(item.massKg) + ' kg</text>' +
      '<text class="en" x="247" y="70" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Mass: ' + item.massKg + ' kg</text>' +
      '</g>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="247" y="106" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">Trọng lượng: ≈ ' + fmtVi(P) + ' N</text>' +
      '<text class="en" x="247" y="125" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Weight: ≈ ' + P + ' N</text>' +
      '</g>';
    s += '<text x="247" y="158" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">P ≈ 10 × m</text>';
    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-wg-scale',
      '.p6wg-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.p6wg-svg svg{display:block;width:100%;max-width:380px}'
    );

    var current = ITEMS[0];
    var tried = {};
    tried[current.id] = true;

    var wrap = h('div.p6wg-wrap');
    var btnRow = h('div.wk-seg');
    var svgHost = h('div.p6wg-svg', { 'data-role': 'canvas' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function draw() {
      var P = weight(current.massKg);
      svgHost.innerHTML = renderSvg(current);
      ui.clear(btnRow);
      ITEMS.forEach(function (it) {
        btnRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'item-' + it.id,
          'aria-pressed': String(current.id === it.id),
          onclick: function () {
            current = it;
            tried[it.id] = true;
            var count = Object.keys(tried).length;
            if (ctx && ctx.done) {
              if (count >= 2) ctx.done('try-two');
              if (count >= 4) ctx.done('try-all');
            }
            draw();
          }
        }, bi({ vi: it.vi, en: it.en })));
      });

      ui.clear(msg);
      msg.appendChild(bi({
        vi: 'Treo vật ' + fmtVi(current.massKg) + ' kg lên lực kế: số chỉ trọng lượng gần bằng ' + fmtVi(P) + ' N (P ≈ 10 × m).',
        en: 'Hanging ' + current.massKg + ' kg on the spring scale gives a weight of about ' + P + ' N (P ≈ 10 × m).'
      }));
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn vật treo vào lực kế để quan sát trọng lượng P:',
      en: 'Pick an object to hang on the spring scale and read weight P:'
    })));
    wrap.appendChild(btnRow);
    wrap.appendChild(svgHost);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { weight: weight, ITEMS: ITEMS, renderSvg: renderSvg };
  KL.registerWidget('p6-weight-gravity/spring-scale', mount);
})(typeof window !== 'undefined' ? window : globalThis);
