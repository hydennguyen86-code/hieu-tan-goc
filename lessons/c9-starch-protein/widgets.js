(function (root) {
  'use strict';
  var KL = root.KL;

  var FOODS = [
    {
      id: 'rice',
      vi: 'Cơm gạo',
      en: 'Cooked rice',
      blue: true,
      noteVi: 'Cơm gạo giàu tinh bột nên chuyển màu xanh tím đậm khi nhỏ dung dịch iodine.',
      noteEn: 'Cooked rice is rich in starch and turns deep blue-violet with iodine.'
    },
    {
      id: 'potato',
      vi: 'Lát khoai tây',
      en: 'Potato slice',
      blue: true,
      noteVi: 'Khoai tây chứa nhiều tinh bột, tạo màu xanh tím đặc trưng với iodine.',
      noteEn: 'Potato contains abundant starch and gives a blue-violet color with iodine.'
    },
    {
      id: 'bread',
      vi: 'Bánh mì',
      en: 'Bread',
      blue: true,
      noteVi: 'Bánh mì làm từ bột mì giàu tinh bột nên xuất hiện màu xanh tím.',
      noteEn: 'Bread made from wheat flour is rich in starch and turns blue-violet.'
    },
    {
      id: 'cotton',
      vi: 'Sợi bông',
      en: 'Cotton fiber',
      blue: false,
      noteVi: 'Sợi bông chứa chủ yếu cellulose, không tạo màu xanh tím với iodine.',
      noteEn: 'Cotton is mostly cellulose and does not turn blue-violet with iodine.'
    },
    {
      id: 'egg-white',
      vi: 'Lòng trắng trứng',
      en: 'Egg white',
      blue: false,
      noteVi: 'Lòng trắng trứng giàu protein, không có tinh bột nên giữ màu nâu vàng của iodine.',
      noteEn: 'Egg white is rich in protein with no starch, keeping iodine yellow-brown.'
    },
    {
      id: 'sugar-water',
      vi: 'Nước đường',
      en: 'Sugar water',
      blue: false,
      noteVi: 'Nước đường chứa saccharose, không phải tinh bột nên không đổi sang xanh tím.',
      noteEn: 'Sugar water contains sucrose, not starch, so it does not turn blue-violet.'
    }
  ];

  var model = {
    foods: FOODS,
    iodineBlue: function (food) {
      var key = String(food || '').toLowerCase();
      for (var i = 0; i < FOODS.length; i++) {
        if (FOODS[i].id === key) return FOODS[i].blue;
      }
      return false;
    },
    info: function (food) {
      var key = String(food || '').toLowerCase();
      for (var i = 0; i < FOODS.length; i++) {
        if (FOODS[i].id === key) return FOODS[i];
      }
      return FOODS[0];
    }
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el, biText = KL.svg.biText;
    var current = 'rice';
    var seenBlue = false;
    var seenNoBlue = false;

    var wrap = h('div', { class: 'wk-wrap' });
    var btnRow = h('div', { class: 'wk-controls' });
    var btns = {};

    FOODS.forEach(function (f) {
      var b = h('button', {
        type: 'button',
        class: 'wk-btn',
        onclick: function () {
          current = f.id;
          if (f.blue) seenBlue = true;
          else seenNoBlue = true;
          if (ctx && ctx.done) {
            ctx.done('c9sp-t1');
            if (seenBlue && seenNoBlue) ctx.done('c9sp-t2');
          }
          render();
        }
      }, bi({ vi: f.vi, en: f.en }, 'span'));
      btns[f.id] = b;
      btnRow.appendChild(b);
    });

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Thí nghiệm nhỏ dung dịch iodine lên mẫu thực phẩm để nhận biết tinh bột',
        en: 'Dropping iodine solution on food samples to test for starch'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    wrap.appendChild(btnRow);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    function render() {
      var f = model.info(current);
      Object.keys(btns).forEach(function (k) {
        btns[k].className = k === current ? 'wk-btn is-active' : 'wk-btn';
      });

      while (svg.firstChild) svg.removeChild(svg.firstChild);

      svg.appendChild(el('rect', {
        x: 8, y: 8, width: 384, height: 204, rx: 12,
        fill: '#f8fafc', stroke: f.blue ? '#4338ca' : '#b45309', 'stroke-width': 2.5
      }));

      // Dish + iodine spot on left
      svg.appendChild(el('circle', {
        cx: 72, cy: 124, r: 44,
        fill: '#ffffff', stroke: '#334155', 'stroke-width': 2.5
      }));
      svg.appendChild(el('circle', {
        cx: 72, cy: 124, r: 24,
        fill: f.blue ? '#312e81' : '#d97706'
      }));
      svg.appendChild(biText(72, 34, { vi: 'Nhỏ I₂', en: 'Add I₂' }, { size: 19, weight: 700, fill: '#334155' }));

      // Readout on right
      svg.appendChild(biText(256, 56, { vi: f.vi, en: f.en }, { size: 20, weight: 700, fill: '#0f172a' }));
      svg.appendChild(biText(
        256, 114,
        {
          vi: f.blue ? 'Hoá màu xanh tím' : 'Không hoá xanh tím',
          en: f.blue ? 'Turns blue-violet' : 'No blue-violet color'
        },
        { size: 20, weight: 700, fill: f.blue ? '#3730a3' : '#b45309' }
      ));
      svg.appendChild(biText(
        256, 172,
        {
          vi: f.blue ? 'Có chứa tinh bột' : 'Không phải tinh bột',
          en: f.blue ? 'Contains starch' : 'Not starch'
        },
        { size: 19, fill: '#334155' }
      ));

      while (msg.firstChild) msg.removeChild(msg.firstChild);
      msg.appendChild(bi({ vi: f.noteVi, en: f.noteEn }, 'span'));
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('c9-starch-protein/iodine-test', mount);
})(typeof window !== 'undefined' ? window : globalThis);
