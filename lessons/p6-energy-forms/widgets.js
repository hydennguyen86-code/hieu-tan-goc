/* p6-energy-forms/identify-form — Select everyday situations to identify the main form of energy.
 * Pure model: formOf(caseId) returns structured form info ('kinetic', 'potential', 'chemical', 'electrical', 'light', 'thermal', 'sound') or null.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626', PURPLE = '#7c3aed', TEAL = '#0d9488';

  var CASES = {
    windFan: {
      id: 'windFan',
      form: 'kinetic',
      name: { vi: 'Cánh quạt quay', en: 'Spinning fan' },
      formName: { vi: 'Động năng', en: 'Kinetic energy' },
      desc: { vi: 'Mọi vật đang chuyển động (cánh quạt quay, bóng lăn, gió thổi) đều có động năng.', en: 'Every moving object (spinning fan, rolling ball, wind) has kinetic energy.' },
      color: BLUE
    },
    damWater: {
      id: 'damWater',
      form: 'potential',
      name: { vi: 'Nước hồ trên cao', en: 'High dam water' },
      formName: { vi: 'Thế năng hấp dẫn', en: 'Gravitational potential' },
      desc: { vi: 'Vật ở trên cao so với mặt đất (dù đứng yên như lọ hoa trên bàn, nước hồ thủy điện) đều có thế năng hấp dẫn.', en: 'Objects above the ground (even at rest, like dam water or a vase on a table) store gravitational potential energy.' },
      color: TEAL
    },
    foodFuel: {
      id: 'foodFuel',
      form: 'chemical',
      name: { vi: 'Thức ăn & que diêm', en: 'Food & matches' },
      formName: { vi: 'Hóa năng', en: 'Chemical energy' },
      desc: { vi: 'Năng lượng dự trữ trong thức ăn, pin, que diêm, xăng dầu được giải phóng khi có phản ứng hóa học.', en: 'Energy stored in food, batteries, matches, and fuels is released during chemical reactions.' },
      color: GREEN
    },
    battery: {
      id: 'battery',
      form: 'electrical',
      name: { vi: 'Dòng điện từ pin', en: 'Electric current' },
      formName: { vi: 'Điện năng', en: 'Electrical energy' },
      desc: { vi: 'Dòng điện do pin hoặc máy phát điện tạo ra cung cấp điện năng vận hành đèn, quạt, máy tính.', en: 'Electric current from batteries or generators supplies electrical energy to run lamps, fans, and computers.' },
      color: ORANGE
    },
    sunLamp: {
      id: 'sunLamp',
      form: 'light',
      name: { vi: 'Ánh sáng Mặt Trời', en: 'Sunlight' },
      formName: { vi: 'Quang năng', en: 'Light energy' },
      desc: { vi: 'Năng lượng ánh sáng phát ra từ Mặt Trời hay bóng đèn giúp ta nhìn thấy và cây xanh quang hợp.', en: 'Light energy from the Sun or lamps lets us see and powers plant photosynthesis.' },
      color: '#ca8a04'
    },
    stove: {
      id: 'stove',
      form: 'thermal',
      name: { vi: 'Ngọn lửa bếp nấu', en: 'Cooking flame' },
      formName: { vi: 'Nhiệt năng', en: 'Thermal energy' },
      desc: { vi: 'Nhiệt năng tỏa ra từ ngọn lửa bếp, Mặt Trời hay dây nung giúp làm nóng nước và chín thức ăn.', en: 'Thermal energy from flames, the Sun, or heaters warms water and cooks food.' },
      color: RED
    },
    speaker: {
      id: 'speaker',
      form: 'sound',
      name: { vi: 'Màng loa rung', en: 'Vibrating speaker' },
      formName: { vi: 'Năng lượng âm', en: 'Sound energy' },
      desc: { vi: 'Các nguồn âm rung động (màng loa, mặt trống, chuông) tạo ra năng lượng âm lan truyền đến tai ta.', en: 'Vibrating sound sources (speakers, drums, bells) emit sound energy that travels to our ears.' },
      color: PURPLE
    }
  };

  var ORDER = ['windFan', 'damWater', 'foodFuel', 'battery', 'sunLamp', 'stove', 'speaker'];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function formOf(caseId) {
    if (!caseId || !CASES[caseId]) return null;
    return CASES[caseId];
  }

  function renderSvg(item) {
    return '<svg viewBox="0 0 360 156" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="360" height="156" rx="14" fill="' + PAPER + '"/>' +
      '<rect x="14" y="16" width="332" height="124" rx="12" fill="#ffffff" stroke="' + item.color + '" stroke-width="2.4"/>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="180" y="48" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">' + esc(item.name.vi) + '</text>' +
      '<text class="en" x="180" y="66" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(item.name.en) + '</text>' +
      '</g>' +
      '<line x1="70" y1="80" x2="290" y2="80" stroke="#e2e8f0" stroke-width="1.5"/>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="180" y="106" text-anchor="middle" font-size="17" font-weight="800" fill="' + item.color + '">' + esc(item.formName.vi) + '</text>' +
      '<text class="en" x="180" y="126" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(item.formName.en) + '</text>' +
      '</g>' +
      '</svg>';
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-ef-form',
      '.p6ef-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.p6ef-svg svg{display:block;width:100%;max-width:380px}'
    );

    var current = 'windFan';
    var tried = { windFan: true };

    var wrap = h('div.p6ef-wrap');
    var btnRow = h('div.wk-seg');
    var svgHost = h('div.p6ef-svg', { 'data-role': 'canvas' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function draw() {
      var item = CASES[current];
      svgHost.innerHTML = renderSvg(item);
      ui.clear(btnRow);
      ORDER.forEach(function (id) {
        var c = CASES[id];
        btnRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'case-' + id,
          'aria-pressed': String(current === id),
          onclick: function () {
            current = id;
            tried[id] = true;
            var n = Object.keys(tried).length;
            if (ctx && ctx.done) {
              if (n >= 2) ctx.done('try-two');
              if (n >= 5) ctx.done('try-five');
            }
            draw();
          }
        }, bi(c.name)));
      });

      ui.clear(msg);
      msg.appendChild(bi(item.desc));
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn từng tình huống để nhận biết dạng năng lượng chính:',
      en: 'Select each situation to identify its main form of energy:'
    })));
    wrap.appendChild(btnRow);
    wrap.appendChild(svgHost);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { formOf: formOf, CASES: CASES, renderSvg: renderSvg };
  KL.registerWidget('p6-energy-forms/identify-form', mount);
})(typeof window !== 'undefined' ? window : globalThis);
