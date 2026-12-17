/* p6-energy-saving/energy-flow — Pick a household device to see input energy -> useful + waste energy.
 * Pure model: flow(device) returns input/useful/waste breakdown (exact SGK Fig. 49.3 numbers for lamps; qualitative for fan/stove).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', RED = '#dc2626';

  var DEVICES = {
    ledLamp: {
      id: 'ledLamp',
      name: { vi: 'Đèn LED', en: 'LED lamp' },
      input: { vi: 'Điện năng (100 J)', en: 'Electricity (100 J)' },
      useful: { vi: 'Ánh sáng (80 J)', en: 'Light (80 J)' },
      waste: { vi: 'Nhiệt năng (20 J)', en: 'Heat (20 J)' },
      note: { vi: 'Theo SGK Hình 49.3: đèn LED biến phần lớn điện năng (80 J/100 J) thành ánh sáng có ích, tỏa nhiệt ít.', en: 'Per Textbook Fig. 49.3: an LED converts most electricity (80 J of 100 J) into useful light with little wasted heat.' }
    },
    incandescent: {
      id: 'incandescent',
      name: { vi: 'Đèn sợi đốt', en: 'Incandescent bulb' },
      input: { vi: 'Điện năng (100 J)', en: 'Electricity (100 J)' },
      useful: { vi: 'Ánh sáng (5 J)', en: 'Light (5 J)' },
      waste: { vi: 'Nhiệt năng (95 J)', en: 'Heat (95 J)' },
      note: { vi: 'Theo SGK Hình 49.3: đèn sợi đốt hao phí tới 95 J nhiệt cho mỗi 100 J điện, rất nóng và tốn điện.', en: 'Per Textbook Fig. 49.3: an incandescent bulb wastes 95 J as heat out of 100 J, getting very hot and wasting electricity.' }
    },
    fan: {
      id: 'fan',
      name: { vi: 'Quạt điện', en: 'Electric fan' },
      input: { vi: 'Điện năng', en: 'Electrical energy' },
      useful: { vi: 'Động năng quay', en: 'Kinetic (spinning)' },
      waste: { vi: 'Nhiệt & âm thanh', en: 'Heat & sound' },
      note: { vi: 'Quạt điện chuyển hóa điện năng chủ yếu thành động năng làm quay cánh quạt; một phần hao phí thành nhiệt làm ấm động cơ và tiếng ồn.', en: 'An electric fan turns electricity mainly into kinetic energy of the blades; some energy is wasted as motor heat and sound.' }
    },
    electricStove: {
      id: 'electricStove',
      name: { vi: 'Bếp điện', en: 'Electric stove' },
      input: { vi: 'Điện năng', en: 'Electrical energy' },
      useful: { vi: 'Nhiệt làm nóng nồi', en: 'Heat to pot' },
      waste: { vi: 'Nhiệt tỏa ra ngoài', en: 'Heat to air' },
      note: { vi: 'Bếp điện chuyển hóa điện năng thành nhiệt năng đun chín thức ăn; một phần nhiệt tỏa ra không khí xung quanh là hao phí.', en: 'An electric stove converts electricity into useful cooking heat; heat escaping into surrounding air is waste.' }
    }
  };

  var ORDER = ['ledLamp', 'incandescent', 'fan', 'electricStove'];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function flow(device) {
    if (!device || !DEVICES[device]) return null;
    return DEVICES[device];
  }

  function renderSvg(dev) {
    var s = '<svg viewBox="0 0 360 184" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="184" rx="14" fill="' + PAPER + '"/>';
    /* Input box on left */
    s += '<rect x="12" y="54" width="132" height="76" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="78" y="84" text-anchor="middle" font-size="15" font-weight="800" fill="' + BLUE + '">' + esc(dev.input.vi) + '</text>' +
      '<text class="en" x="78" y="104" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(dev.input.en) + '</text>' +
      '</g>';
    /* Arrows */
    s += '<line x1="146" y1="80" x2="188" y2="50" stroke="' + GREEN + '" stroke-width="3"/>';
    s += '<polygon points="184,45 196,46 190,56" fill="' + GREEN + '"/>';
    s += '<line x1="146" y1="104" x2="188" y2="134" stroke="' + RED + '" stroke-width="3"/>';
    s += '<polygon points="190,128 196,138 184,139" fill="' + RED + '"/>';
    /* Useful box top right */
    s += '<rect x="198" y="16" width="150" height="68" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="273" y="42" text-anchor="middle" font-size="15" font-weight="800" fill="#15803d">' + esc(dev.useful.vi) + '</text>' +
      '<text class="en" x="273" y="62" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(dev.useful.en) + '</text>' +
      '</g>';
    /* Waste box bottom right */
    s += '<rect x="198" y="100" width="150" height="68" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="273" y="126" text-anchor="middle" font-size="15" font-weight="800" fill="' + RED + '">' + esc(dev.waste.vi) + '</text>' +
      '<text class="en" x="273" y="146" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(dev.waste.en) + '</text>' +
      '</g>';
    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-es-flow',
      '.p6es-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.p6es-svg svg{display:block;width:100%;max-width:380px}'
    );

    var current = 'ledLamp';
    var tried = { ledLamp: true };

    var wrap = h('div.p6es-wrap');
    var btnRow = h('div.wk-seg');
    var svgHost = h('div.p6es-svg', { 'data-role': 'canvas' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function draw() {
      var dev = DEVICES[current];
      svgHost.innerHTML = renderSvg(dev);
      ui.clear(btnRow);
      ORDER.forEach(function (id) {
        var d = DEVICES[id];
        btnRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'dev-' + id,
          'aria-pressed': String(current === id),
          onclick: function () {
            current = id;
            tried[id] = true;
            var n = Object.keys(tried).length;
            if (ctx && ctx.done) {
              if (n >= 2) ctx.done('try-two');
              if (n >= 4) ctx.done('try-all');
            }
            draw();
          }
        }, bi(d.name)));
      });

      ui.clear(msg);
      msg.appendChild(bi(dev.note));
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn thiết bị để xem sơ đồ năng lượng vào → có ích + hao phí:',
      en: 'Pick a device to see input energy → useful + waste energy:'
    })));
    wrap.appendChild(btnRow);
    wrap.appendChild(svgHost);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { flow: flow, DEVICES: DEVICES, renderSvg: renderSvg };
  KL.registerWidget('p6-energy-saving/energy-flow', mount);
})(typeof window !== 'undefined' ? window : globalThis);
