(function (root) {
  'use strict';
  var KL = root.KL;

  var SIGNS = {
    flammable: {
      id: 'flammable',
      title: { vi: 'Chất dễ cháy', en: 'Flammable substance' },
      hazard: {
        vi: 'Chất dễ bắt lửa khi gặp tia lửa hoặc nguồn nhiệt như đèn cồn.',
        en: 'Catches fire easily near sparks or heat sources such as alcohol lamps.'
      },
      action: {
        vi: 'Đặt xa ngọn lửa, đậy kín nắp chai và báo giáo viên ngay nếu bị đổ.',
        en: 'Keep away from flames, cap bottles tightly, and tell the teacher if spilled.'
      },
      bg: '#fef3c7',
      border: '#d97706'
    },
    toxic: {
      id: 'toxic',
      title: { vi: 'Chất độc', en: 'Toxic substance' },
      hazard: {
        vi: 'Gây hại sức khoẻ nếu hít phải, nuốt phải hoặc dính lên da.',
        en: 'Harmful to health if inhaled, swallowed, or absorbed through skin.'
      },
      action: {
        vi: 'Không nếm, không ngửi trực tiếp; đeo găng tay và rửa tay sạch sau thí nghiệm.',
        en: 'Never taste or smell directly; wear gloves and wash hands after the lab.'
      },
      bg: '#fee2e2',
      border: '#dc2626'
    },
    electric: {
      id: 'electric',
      title: { vi: 'Nguồn điện nguy hiểm', en: 'Electrical hazard' },
      hazard: {
        vi: 'Nguy cơ bị điện giật khi chạm dây hở hoặc ổ cắm lúc tay ướt.',
        en: 'Risk of electric shock from bare wires or outlets, especially with wet hands.'
      },
      action: {
        vi: 'Giữ tay khô ráo, không tự cắm rút khi chưa được giáo viên cho phép.',
        en: 'Keep hands dry and never plug or unplug without teacher permission.'
      },
      bg: '#fef9c3',
      border: '#ca8a04'
    },
    sharp: {
      id: 'sharp',
      title: { vi: 'Dụng cụ sắc nhọn', en: 'Sharp objects' },
      hazard: {
        vi: 'Dao, kéo, kim nhọn hoặc mảnh thuỷ tinh vỡ dễ làm đứt tay.',
        en: 'Knives, scissors, needles, or broken glass can easily cut skin.'
      },
      action: {
        vi: 'Cầm chắc tay, hướng mũi nhọn xuống dưới; báo giáo viên nếu làm vỡ thuỷ tinh.',
        en: 'Hold firmly with tips pointed down; report broken glass to the teacher.'
      },
      bg: '#e0f2fe',
      border: '#0284c7'
    },
    hot: {
      id: 'hot',
      title: { vi: 'Nhiệt độ cao', en: 'High temperature' },
      hazard: {
        vi: 'Vật đang đun nóng có thể gây bỏng nặng dù nhìn bề ngoài vẫn bình thường.',
        en: 'Heated objects can cause severe burns even when they look cool.'
      },
      action: {
        vi: 'Không dùng tay trần kiểm tra độ nóng; dùng kẹp gỗ hoặc găng chịu nhiệt.',
        en: 'Never test heat with bare hands; use wooden tongs or heatproof gloves.'
      },
      bg: '#ffedd5',
      border: '#ea580c'
    },
    corrosive: {
      id: 'corrosive',
      title: { vi: 'Chất ăn mòn', en: 'Corrosive substance' },
      hazard: {
        vi: 'Có thể làm hỏng da, mắt, quần áo và bề mặt bàn thí nghiệm.',
        en: 'Can damage skin, eyes, clothing, and lab bench surfaces.'
      },
      action: {
        vi: 'Đeo kính bảo vệ mắt, găng tay, đọc kĩ nhãn lọ và xử lí theo hướng dẫn giáo viên.',
        en: 'Wear safety goggles and gloves, read labels carefully, and follow teacher steps.'
      },
      bg: '#fce7f3',
      border: '#be185d'
    }
  };

  var SIGN_ORDER = ['flammable', 'toxic', 'electric', 'sharp', 'hot', 'corrosive'];

  var model = {
    signIds: function () {
      return SIGN_ORDER.slice();
    },
    meaning: function (sign) {
      var key = String(sign || '').trim().toLowerCase();
      return SIGNS[key] || null;
    }
  };

  function drawSignIcon(svg, signId) {
    var el = KL.svg.el;
    var s = SIGNS[signId] || SIGNS.flammable;
    svg.appendChild(el('polygon', {
      points: '320,26 426,204 214,204',
      fill: s.bg,
      stroke: s.border,
      'stroke-width': 8,
      'stroke-linejoin': 'round'
    }));

    if (signId === 'flammable') {
      svg.appendChild(el('path', {
        d: 'M320 74 C338 104 354 126 350 154 C346 176 334 188 320 188 C302 188 288 172 290 148 C292 128 304 114 306 100 C312 110 314 118 318 118 C320 102 316 88 320 74 Z',
        fill: '#ea580c'
      }));
      svg.appendChild(el('path', {
        d: 'M320 128 C330 146 334 162 326 176 C322 182 314 182 310 174 C306 162 312 146 320 128 Z',
        fill: '#facc15'
      }));
    } else if (signId === 'toxic') {
      svg.appendChild(el('circle', { cx: 320, cy: 122, r: 28, fill: '#1e293b' }));
      svg.appendChild(el('circle', { cx: 310, cy: 118, r: 6, fill: '#ffffff' }));
      svg.appendChild(el('circle', { cx: 330, cy: 118, r: 6, fill: '#ffffff' }));
      svg.appendChild(el('rect', { x: 308, y: 142, width: 24, height: 14, rx: 4, fill: '#1e293b' }));
      svg.appendChild(el('line', { x1: 286, y1: 168, x2: 354, y2: 186, stroke: '#1e293b', 'stroke-width': 7, 'stroke-linecap': 'round' }));
      svg.appendChild(el('line', { x1: 354, y1: 168, x2: 286, y2: 186, stroke: '#1e293b', 'stroke-width': 7, 'stroke-linecap': 'round' }));
    } else if (signId === 'electric') {
      svg.appendChild(el('polygon', {
        points: '332,76 296,134 322,134 306,188 348,122 322,122',
        fill: '#1e293b'
      }));
    } else if (signId === 'sharp') {
      svg.appendChild(el('polygon', {
        points: '320,76 344,146 328,146 328,186 312,186 312,146 296,146',
        fill: '#0f172a'
      }));
    } else if (signId === 'hot') {
      svg.appendChild(el('path', {
        d: 'M292 162 Q284 138 294 116 Q304 94 294 78',
        fill: 'none', stroke: '#c2410c', 'stroke-width': 7, 'stroke-linecap': 'round'
      }));
      svg.appendChild(el('path', {
        d: 'M320 162 Q312 138 322 116 Q332 94 322 78',
        fill: 'none', stroke: '#c2410c', 'stroke-width': 7, 'stroke-linecap': 'round'
      }));
      svg.appendChild(el('path', {
        d: 'M348 162 Q340 138 350 116 Q360 94 350 78',
        fill: 'none', stroke: '#c2410c', 'stroke-width': 7, 'stroke-linecap': 'round'
      }));
      svg.appendChild(el('line', { x1: 278, y1: 180, x2: 362, y2: 180, stroke: '#1e293b', 'stroke-width': 7, 'stroke-linecap': 'round' }));
    } else if (signId === 'corrosive') {
      svg.appendChild(el('rect', { x: 280, y: 172, width: 80, height: 14, rx: 3, fill: '#1e293b' }));
      svg.appendChild(el('line', { x1: 300, y1: 92, x2: 332, y2: 118, stroke: '#9d174d', 'stroke-width': 10, 'stroke-linecap': 'round' }));
      svg.appendChild(el('circle', { cx: 320, cy: 138, r: 7, fill: '#be185d' }));
      svg.appendChild(el('circle', { cx: 320, cy: 158, r: 7, fill: '#be185d' }));
    }
  }

  function safetySigns(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var S = KL.svg;
    var current = 'flammable';
    var visited = { flammable: true };

    var wrap = h('div.wk-wrap');
    var btnBar = h('div.wk-controls', {
      style: 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:10px;'
    });
    var svg = S.create(640, 230, { alt: { vi: 'Biển cảnh báo an toàn phòng thực hành', en: 'Lab safety warning sign' } });
    var infoBox = h('div.wk-msg', { style: 'margin-top:10px;' });

    var btns = {};
    SIGN_ORDER.forEach(function (id) {
      var info = SIGNS[id];
      var b = h('button.wk-btn', {
        type: 'button',
        'data-sign': id,
        onclick: function () {
          current = id;
          visited[id] = true;
          render();
          var count = Object.keys(visited).length;
          if (ctx && ctx.done) {
            if (count >= 3) ctx.done('p6is-t1');
            if (visited.electric && visited.corrosive) ctx.done('p6is-t2');
          }
        }
      }, bi(info.title, 'span'));
      btns[id] = b;
      btnBar.appendChild(b);
    });

    wrap.appendChild(btnBar);
    wrap.appendChild(svg);
    wrap.appendChild(infoBox);
    host.appendChild(wrap);

    function render() {
      SIGN_ORDER.forEach(function (id) {
        btns[id].setAttribute('aria-pressed', id === current ? 'true' : 'false');
      });
      S.clear(svg);
      drawSignIcon(svg, current);

      var data = model.meaning(current);
      ui.clear(infoBox);
      infoBox.appendChild(h('div.wk-value', { style: 'font-weight:700;margin-bottom:6px;' }, bi(data.title, 'span')));
      infoBox.appendChild(h('div.wk-label', { style: 'margin-bottom:4px;' }, bi({
        vi: 'Nguy cơ: ' + data.hazard.vi,
        en: 'Hazard: ' + data.hazard.en
      }, 'span')));
      infoBox.appendChild(h('div.wk-label', null, bi({
        vi: 'Cần làm: ' + data.action.vi,
        en: 'Action: ' + data.action.en
      }, 'span')));
    }

    render();
    return { destroy: function () {} };
  }
  safetySigns.model = model;

  KL.registerWidget('p6-intro-safety/safety-signs', safetySigns);
})(typeof window !== 'undefined' ? window : globalThis);
