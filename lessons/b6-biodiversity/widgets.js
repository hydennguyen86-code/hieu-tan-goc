/* b6-biodiversity/compare-habitats — So sánh hoang mạc và rừng mưa nhiệt đới (KHTN 6, Bài 38)
 * Pure model: habitat(name) — strictly qualitative (no invented numbers outside SGK)
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var HABITATS = {
    desert: {
      id: 'desert',
      name: { vi: 'Hoang mạc', en: 'Desert' },
      climate: { vi: 'Khô hạn, ít mưa, nắng nóng khắc nghiệt, thiếu nguồn nước.', en: 'Dry, scarce rainfall, harsh heat, very limited water.' },
      diversity: { vi: 'Thấp (ít loài sinh vật hơn do điều kiện sống khắc nghiệt).', en: 'Low (fewer species due to harsh dry conditions).' },
      examples: { vi: 'Cây xương rồng, một số loài bò sát và động vật chịu hạn.', en: 'Cacti and a few drought-adapted reptiles and animals.' },
      level: 'low',
      color: '#d97706'
    },
    rainforest: {
      id: 'rainforest',
      name: { vi: 'Rừng mưa nhiệt đới', en: 'Tropical rainforest' },
      climate: { vi: 'Nóng ẩm quanh năm, mưa nhiều, giàu nguồn nước và ánh sáng.', en: 'Warm and humid year-round with abundant rainfall and sunlight.' },
      diversity: { vi: 'Rất cao (số lượng loài thực vật, động vật, nấm vô cùng phong phú).', en: 'Very high (abundant plant, animal, and fungal species).' },
      examples: { vi: 'Rừng nhiều tầng cây gỗ, dương xỉ, chim, thú, côn trùng, nấm và vi khuẩn phân huỷ.', en: 'Multi-layered trees, ferns, birds, mammals, insects, fungi, and decomposer bacteria.' },
      level: 'high',
      color: '#16a34a'
    }
  };

  function habitat(name) {
    if (typeof name !== 'string') return null;
    return HABITATS[name] || null;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-bd-hab',
      '.b6bd-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.b6bd-row{display:flex;flex-wrap:wrap;gap:8px}' +
      '.b6bd-btn{padding:8px 14px;border-radius:10px;border:1.5px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700}' +
      '.b6bd-btn.on{background:#16a34a;color:#fff;border-color:#15803d}' +
      '.b6bd-card{padding:14px;border-radius:12px;background:#f8fafc;border:2px solid #16a34a;display:flex;flex-direction:column;gap:8px}'
    );

    var cur = 'desert';
    var seen = { desert: true };

    var wrap = h('div.b6bd-wrap');
    var btnRow = h('div.b6bd-row');
    var cardBox = h('div');
    wrap.appendChild(btnRow);
    wrap.appendChild(cardBox);
    host.appendChild(wrap);

    function pick(id) {
      cur = id;
      seen[id] = true;
      if (Object.keys(seen).length >= 2 && ctx && ctx.completeTask) {
        ctx.completeTask('compare-both');
        ctx.completeTask('spot-water-role');
      }
      draw();
    }

    function draw() {
      ui.clear(btnRow);
      ['desert', 'rainforest'].forEach(function (id) {
        var item = HABITATS[id];
        var cls = 'b6bd-btn' + (cur === id ? ' on' : '');
        btnRow.appendChild(h('button.' + cls, {
          type: 'button',
          onClick: function () { pick(id); }
        }, bi(item.name, 'span')));
      });

      var item = HABITATS[cur];
      ui.clear(cardBox);
      var card = h('div.b6bd-card', { style: 'border-color:' + item.color });
      card.appendChild(h('div', { style: 'font-weight:800;font-size:1.08rem;color:' + item.color }, bi(item.name, 'span')));
      card.appendChild(h('div', {}, bi({ vi: 'Khí hậu: ' + item.climate.vi, en: 'Climate: ' + item.climate.en }, 'span')));
      card.appendChild(h('div', { style: 'font-weight:700' }, bi({ vi: 'Đa dạng loài: ' + item.diversity.vi, en: 'Species diversity: ' + item.diversity.en }, 'span')));
      card.appendChild(h('div', { style: 'color:#475569' }, bi({ vi: 'Sinh vật tiêu biểu: ' + item.examples.vi, en: 'Typical life: ' + item.examples.en }, 'span')));
      cardBox.appendChild(card);
    }

    draw();
  }

  mount.model = {
    HABITATS: HABITATS,
    habitat: habitat
  };

  KL.registerWidget('b6-biodiversity/compare-habitats', mount);
})(typeof window !== 'undefined' ? window : globalThis);
