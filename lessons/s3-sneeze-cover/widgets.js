/* s3-sneeze-cover/widgets.js — Phòng thử: Sơ đồ lớp học khi hắt hơi (Vòng 3)
 * Luật 43 (Lớp 3): chỉ dùng số nguyên, không % và không số thập phân.
 * Luật 52 (Vòng 3): không ghi "1–2 m" trên nút/chú thích (tránh lộ p4); ghi chú trung tính về đồ vật (tránh lộ w1).
 * Luật 60 & 74: bước 1 dự đoán tầm bay của giọt bắn khi KHÔNG che (khác câu hook); sai chỉ gợi ý.
 * Luật 77: viewBox 400×280, mọi nhãn tiếng Việt size >= 21 (17,85 px >= 17,5 px).
 * Luật 78: dùng setBi cục bộ qua KL.i18n.node (KL.i18n không có hàm set).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NS = 'http://www.w3.org/2000/svg';

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  var METHODS = {
    none: {
      id: 'none',
      vi: 'Không che',
      en: 'No cover',
      sprayR: 135,
      dirtyHand: false,
      noteVi: 'Vùng đỏ lan rộng tới bàn bạn ngồi ngay phía trước.',
      noteEn: 'Red spray spreads out to the nearby friend desk.'
    },
    palm: {
      id: 'palm',
      vi: 'Bàn tay',
      en: 'Bare palm',
      sprayR: 28,
      dirtyHand: true,
      noteVi: 'Vùng đỏ trong không khí thu nhỏ, nhưng màu ở hai ô đồ vật đổi sang đỏ.',
      noteEn: 'Air spray shrinks, yet the two object boxes turn red.'
    },
    elbow: {
      id: 'elbow',
      vi: 'Khuỷu tay',
      en: 'Inner elbow',
      sprayR: 22,
      dirtyHand: false,
      noteVi: 'Vùng giọt bay thu gọn và cả bàn bạn lẫn hai ô đồ vật đều xanh.',
      noteEn: 'Air spray stays small and desk plus both objects stay green.'
    },
    tissue: {
      id: 'tissue',
      vi: 'Khăn giấy',
      en: 'Tissue',
      sprayR: 18,
      dirtyHand: false,
      noteVi: 'Vùng giọt bay nhỏ nhất và cả hai ô đồ vật vẫn giữ màu xanh.',
      noteEn: 'Smallest spray zone and both object boxes stay green.'
    }
  };

  function createModel() {
    return {
      predicted: false,
      mode: 'none',
      tried: {}
    };
  }

  /* Bước 1 (Luật 74): dự đoán giọt bắn lớn khi KHÔNG che bay tới đâu (khác câu hook, không lộ số mét của p4) */
  function submitPrediction(st, choice) {
    if (choice === 'nearby') {
      st.predicted = true;
      st.mode = 'none';
      st.tried.none = true;
      return {
        correct: true,
        msg: {
          vi: 'Đúng rồi! Giọt bắn lớn bay tới bàn bạn ngồi gần phía trước. Giờ hãy bấm thử đủ cả 4 cách che.',
          en: 'Right! Big droplets reach the nearby friend desk. Now test all 4 cover methods.'
        }
      };
    }
    return {
      correct: false,
      msg: {
        vi: 'Chưa đúng: cơn hắt hơi đẩy giọt bắn lớn bay ra phía trước tới bàn gần nhất, không rơi thẳng tại chỗ cũng không bay tận cuối sân.',
        en: 'Not quite: a sneeze pushes big drops forward to nearby desks, not straight down and not across the whole yard.'
      }
    };
  }

  function selectMethod(st, id) {
    if (!st.predicted || !METHODS[id]) return st;
    st.mode = id;
    st.tried[id] = true;
    return st;
  }

  function getTaskStates(st) {
    return {
      'predict-reach': !!st.predicted,
      'compare-all': st.predicted && Object.keys(st.tried).length >= 4
    };
  }

  KL.models = KL.models || {};
  KL.models['s3-sneeze-cover/sneeze-lab'] = {
    METHODS: METHODS,
    createModel: createModel,
    submitPrediction: submitPrediction,
    selectMethod: selectMethod,
    getTaskStates: getTaskStates
  };

  KL.registerWidget('s3-sneeze-cover/sneeze-lab', function (host, api) {
    var doc = host.ownerDocument || document;
    var st = createModel();
    var T = KL.svg.t;

    function el(tag, cls, text) {
      var n = doc.createElement(tag);
      if (cls) n.className = cls;
      if (text != null) n.textContent = text;
      return n;
    }

    var wrap = el('div', 'wk-box');
    var predBar = el('div', 'wk-row');
    var predLabel = el('p', 'wk-msg');
    setBi(predLabel, {
      vi: 'Bước 1 — Dự đoán: Nếu bé hắt hơi KHÔNG che, giọt bắn lớn bay tới vị trí nào?',
      en: 'Step 1 — Predict: If a child sneezes UNCOVERED, where do the big droplets reach?'
    });
    wrap.appendChild(predLabel);

    var predOpts = [
      { id: 'chair', vi: 'Chỉ rơi ngay ghế bé', en: 'Only at own chair' },
      { id: 'nearby', vi: 'Tới bàn bạn ngồi gần', en: 'Nearby friend desk' },
      { id: 'yard', vi: 'Bay ra tận cuối sân', en: 'Out across the yard' }
    ];
    var predBtns = [];
    predOpts.forEach(function (o) {
      var b = el('button', 'wk-btn');
      b.type = 'button';
      b.setAttribute('data-pred', o.id);
      setBi(b, { vi: o.vi, en: o.en });
      b.addEventListener('click', function () {
        var r = submitPrediction(st, o.id);
        setBi(feedbackEl, r.msg);
        render();
      });
      predBar.appendChild(b);
      predBtns.push(b);
    });
    wrap.appendChild(predBar);

    var feedbackEl = el('p', 'wk-msg');
    wrap.appendChild(feedbackEl);

    var svg = doc.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 280');
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Sơ đồ lớp học khi hắt hơi');
    wrap.appendChild(svg);

    var modeRow = el('div', 'wk-row');
    var modeBtns = {};
    ['none', 'palm', 'elbow', 'tissue'].forEach(function (id) {
      var b = el('button', 'wk-btn');
      b.type = 'button';
      b.setAttribute('data-mode', id);
      setBi(b, { vi: METHODS[id].vi, en: METHODS[id].en });
      b.addEventListener('click', function () {
        selectMethod(st, id);
        render();
      });
      modeRow.appendChild(b);
      modeBtns[id] = b;
    });
    wrap.appendChild(modeRow);

    var statsEl = el('p', 'wk-msg');
    wrap.appendChild(statsEl);
    host.appendChild(wrap);

    function syncTasks() {
      var ts = getTaskStates(st);
      if (api && typeof api.done === 'function') {
        if (ts['predict-reach']) api.done('predict-reach');
        if (ts['compare-all']) api.done('compare-all');
      }
    }

    function render() {
      var m = METHODS[st.mode];
      Object.keys(modeBtns).forEach(function (id) {
        modeBtns[id].disabled = !st.predicted;
        modeBtns[id].classList.toggle('is-active', st.predicted && st.mode === id);
      });
      predBtns.forEach(function (b) { b.disabled = st.predicted; });

      var parts = [
        '<rect width="400" height="280" rx="14" fill="#f8fafc"/>',
        '<rect x="14" y="54" width="372" height="212" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>',
        T(200, 30, st.predicted ? ('Cách thử: ' + m.vi) : 'Dự đoán để mở sơ đồ', st.predicted ? ('Testing: ' + m.en) : 'Predict to unlock map', { size: 21, weight: 800, fill: '#1e293b' })
      ];

      if (st.predicted) {
        var zoneFill = m.id === 'none' ? 'rgba(220,38,38,0.22)' : 'rgba(21,128,61,0.16)';
        var zoneStroke = m.id === 'none' ? '#dc2626' : '#15803d';
        parts.push('<circle cx="74" cy="156" r="' + m.sprayR + '" fill="' + zoneFill + '" stroke="' + zoneStroke + '" stroke-width="2.5" stroke-dasharray="6 4" data-spray-r="' + m.sprayR + '"/>');
      }
      parts.push('<circle cx="74" cy="156" r="18" fill="#2563eb" stroke="#1e40af" stroke-width="2.5"/>');
      parts.push(T(74, 200, 'Bé', 'Child', { size: 21, weight: 800, fill: '#1e40af' }));

      var friendHit = st.predicted && m.id === 'none';
      parts.push('<rect x="138" y="88" width="112" height="54" rx="8" fill="' + (friendHit ? '#fee2e2' : '#eff6ff') + '" stroke="' + (friendHit ? '#dc2626' : '#64748b') + '" stroke-width="2"/>');
      parts.push(T(194, 112, 'Bàn bạn', 'Friend', { size: 21, weight: 800, fill: friendHit ? '#b91c1c' : '#334155' }));

      var itemDirty = st.predicted && m.dirtyHand;
      parts.push('<rect x="260" y="76" width="116" height="58" rx="8" fill="' + (itemDirty ? '#fee2e2' : '#f0fdf4') + '" stroke="' + (itemDirty ? '#dc2626' : '#15803d') + '" stroke-width="2.5" data-shared-dirty="' + (itemDirty ? '1' : '0') + '"/>');
      parts.push(T(318, 102, 'Tay cửa', 'Door', { size: 21, weight: 800, fill: itemDirty ? '#b91c1c' : '#15803d' }));

      parts.push('<rect x="260" y="168" width="116" height="58" rx="8" fill="' + (itemDirty ? '#fee2e2' : '#f0fdf4') + '" stroke="' + (itemDirty ? '#dc2626' : '#15803d') + '" stroke-width="2.5"/>');
      parts.push(T(318, 194, 'Hộp bút', 'Pens', { size: 21, weight: 800, fill: itemDirty ? '#b91c1c' : '#15803d' }));

      svg.innerHTML = parts.join('');

      if (st.predicted) {
        setBi(statsEl, {
          vi: m.noteVi + ' (Đã thử ' + Object.keys(st.tried).length + '/4 cách)',
          en: m.noteEn + ' (Tested ' + Object.keys(st.tried).length + '/4 methods)'
        });
      } else {
        setBi(statsEl, {
          vi: 'Hoàn thành Bước 1 để so sánh cả 4 cách che trên sơ đồ.',
          en: 'Complete Step 1 to compare all 4 covers on the map.'
        });
      }
      syncTasks();
    }

    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);
