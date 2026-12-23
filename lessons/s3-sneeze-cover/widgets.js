/* s3-sneeze-cover/widgets.js — Phòng thử: Sơ đồ lớp học khi hắt hơi (Vòng 4 — NC-NEON-29)
 * Luật 43 (Lớp 3): chỉ dùng số nguyên, không % và không số thập phân.
 * Luật 52: không ghi "1–2 m" trên nút/chú thích; ghi chú trung tính về đồ vật (tránh lộ w1).
 * Luật 60 & 74: bước 1 dự đoán tầm bay của giọt bắn khi KHÔNG che (khác câu hook); sai chỉ gợi ý.
 * Luật 91: viewBox 400×318, mọi nhãn tiếng Việt size >= 22, tiếng Anh size >= 18, khoảng cách dòng >= 1.1x.
 * Đổi ngôn ngữ: mỗi nhãn là một cặp trong <g class="bi-svg">, dòng Việt có lớp vi, dòng Anh có lớp en.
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

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* Cặp nhãn VI (22) / EN (18), hai dòng cách 26 */
  function T(x, y, vi, en, fill) {
    var at = ' x="' + x + '" text-anchor="middle" fill="' + (fill || '#1e293b') + '"';
    return '<g class="bi-svg"><text class="vi"' + at + ' y="' + y + '" font-size="22" font-weight="800">' + esc(vi) + '</text>' +
      '<text class="en"' + at + ' y="' + (y + 26) + '" font-size="18">' + esc(en) + '</text></g>';
  }

  /* Bạn nhỏ nhìn nghiêng, mặt quay sang phải; gốc toạ độ ở giữa đầu.
   * pose: open (không che) · away (quay mặt đi, không che) · hands (hai bàn tay) · elbow (khuỷu tay) · tissue (khăn giấy) · calm (bình thường) */
  function kid(x, y, s, pose, shirt, flip) {
    shirt = shirt || '#38bdf8';
    var SKIN = '#fcd9b6', LINE = '#9a5b2e', HAIR = '#3f2a1d';
    function P(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
    function arm(d) { return P(d, '#0f172a', 19) + P(d, shirt, 16); }
    function hand(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.5"/>'; }
    var calm = pose === 'calm';
    var head = '<path d="M26,-8 Q39,3 28,9 Z" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.5"/>' +
      '<circle cx="0" cy="0" r="30" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.5"/>' +
      '<path d="M-31,6 A31,31 0 0 1 24,-20 Q8,-22 -4,-10 Q-12,-2 -16,16 Q-26,18 -31,6 Z" fill="' + HAIR + '"/>' + hand(-9, 5, 5) +
      (calm ? '<circle cx="15" cy="-4" r="3" fill="' + HAIR + '"/>' + P('M12,14 Q19,20 25,13', LINE, 2.5)
        : P('M9,-3 Q15,-9 21,-3 M8,-13 L20,-11', HAIR, 2.5) + '<ellipse cx="21" cy="16" rx="5.5" ry="4.5" fill="#7f1d1d"/>');
    var out = '<path d="M-34,92 Q-36,40 -4,36 Q28,40 28,92 Z" fill="' + shirt + '" stroke="#0f172a" stroke-width="1.5"/><rect x="-10" y="24" width="18" height="17" rx="6" fill="' + SKIN + '"/>' +
      (pose === 'away' ? '<g transform="scale(-1 1)">' + head + '</g>' : head);
    if (pose === 'hands') out += arm('M0,58 L36,64 L35,34') + '<ellipse cx="26" cy="13" rx="14" ry="16" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.5"/>' + P('M18,6 h17 M16,12 h20 M17,18 h18', LINE, 1.3);
    else if (pose === 'elbow') out += hand(-6, 3, 8) + arm('M-2,62 L42,16 L4,8');
    else if (pose === 'tissue') out += arm('M0,58 L36,64 L36,36') + '<path d="M16,-2 L40,-8 L44,14 L40,30 L22,30 L14,16 Z" fill="#fff" stroke="#64748b" stroke-width="1.5" stroke-linejoin="round"/>' + hand(36, 24, 8);
    else out += arm('M-2,60 L-4,82');
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + out + '</g>';
  }
  function drop(x, y, r, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#ef4444') + '"/>'; }
  function doorHandle(x, y) {
    return '<rect x="' + (x - 26) + '" y="' + (y - 24) + '" width="52" height="48" fill="#d6a56b" stroke="#7c4a1e" stroke-width="2"/><rect x="' + (x + 6) + '" y="' + (y - 14) + '" width="10" height="28" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>' +
      '<path d="M' + (x + 11) + ',' + (y - 4) + ' h-24" fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round"/>';
  }
  function penBox(x, y) {
    return ['#2563eb', '#f59e0b', '#7c3aed', '#0f766e'].map(function (c, i) {
      var px = x - 17 + i * 10;
      return '<path d="M' + px + ',' + (y + 2) + ' v-18 l4,-8 l4,8 v18 z" fill="' + c + '" stroke="#1e293b" stroke-width="1"/>';
    }).join('') + '<rect x="' + (x - 24) + '" y="' + y + '" width="48" height="24" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="2"/>';
  }
  /* Vùng giọt bay: hình quạt từ miệng ra phía trước, bán kính r, kèm vài giọt nằm trong vùng */
  function spray(x, y, r) {
    var a = 30 * Math.PI / 180, dx = (r * Math.cos(a)).toFixed(1), dy = (r * Math.sin(a)).toFixed(1);
    var dots = [[0.42, -12], [0.5, 9], [0.62, -20], [0.68, 2], [0.76, 20], [0.86, -10], [0.92, 12]].map(function (d) {
      var t = d[1] * Math.PI / 180;
      return drop((x + d[0] * r * Math.cos(t)).toFixed(1), (y + d[0] * r * Math.sin(t)).toFixed(1), r > 60 ? 4 : 2, '#dc2626');
    }).join('');
    return '<path d="M' + x + ',' + y + ' l' + dx + ',-' + dy + ' A' + r + ',' + r + ' 0 0 1 ' + (x + +dx).toFixed(1) + ',' + (y + +dy).toFixed(1) + ' Z" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4" data-spray-r="' + r + '"/>' + dots;
  }
  function desk(x, fill) {
    return '<path d="M' + (x - 38) + ',222 v24 M' + (x + 38) + ',222 v24" stroke="#7c4a1e" stroke-width="5"/><rect x="' + (x - 48) + '" y="212" width="96" height="12" rx="3" fill="' + fill + '" stroke="#7c4a1e" stroke-width="2"/>';
  }
  var POSE = { none: 'open', palm: 'hands', elbow: 'elbow', tissue: 'tissue' };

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
      noteVi: 'Vùng giọt bay thu gọn, không tới bàn bạn; hai ô đồ vật vẫn xanh.',
      noteEn: 'The spray stays small and misses the friend; both object boxes stay green.'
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

  /* Bước 1 (Luật 74): dự đoán giọt bắn lớn khi KHÔNG che bay tới đâu (khác câu hook, không lộ số mét) */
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
        vi: 'Chưa đúng. Cơn hắt hơi thổi mạnh ra phía trước, nhưng giọt lớn thì nặng nên rơi xuống dần. Con thử đoán lại nhé.',
        en: 'Not quite. A sneeze blows hard forward, but big drops are heavy and soon fall. Try another guess.'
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
    svg.setAttribute('viewBox', '0 0 400 318');
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Sơ đồ lớp học khi hắt hơi / Classroom map of a sneeze');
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

      var on = st.predicted, friendHit = on && m.id === 'none', itemDirty = on && m.dirtyHand;
      var parts = [
        '<rect width="400" height="318" rx="14" fill="#f8fafc"/>',
        '<rect x="10" y="62" width="380" height="248" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>',
        on ? T(200, 26, 'Cách thử: ' + m.vi, 'Testing: ' + m.en) : T(200, 26, 'Dự đoán để mở sơ đồ', 'Predict to unlock map'),
        kid(204, 148, 0.72, 'calm', '#c4b5fd', true),
        kid(64, 148, 0.72, on ? POSE[m.id] : 'open', '#38bdf8'),
        desk(66, '#e7c08a'), desk(204, friendHit ? '#fecaca' : '#e7c08a')
      ];
      if (on) parts.push(spray(80, 160, m.sprayR));
      if (itemDirty) parts.push(drop(84, 152, 2.5) + drop(88, 160, 2.5) + drop(83, 166, 2.5));
      parts.push(T(66, 268, 'Bé', 'Child', '#1e40af'));
      parts.push(T(204, 268, 'Bàn bạn', 'Friend', friendHit ? '#b91c1c' : '#334155'));

      [{ y: 68, pic: doorHandle, vi: 'Tay cửa', en: 'Door' }, { y: 190, pic: penBox, vi: 'Hộp bút', en: 'Pens' }].forEach(function (it) {
        parts.push('<rect x="276" y="' + it.y + '" width="108" height="114" rx="8" fill="' + (!on ? '#f1f5f9' : itemDirty ? '#fee2e2' : '#f0fdf4') + '" stroke="' + (!on ? '#64748b' : itemDirty ? '#dc2626' : '#15803d') + '" stroke-width="2.5" data-shared-dirty="' + (itemDirty ? '1' : '0') + '"/>');
        parts.push(it.pic(330, it.y + 33));
        if (itemDirty) parts.push(drop(318, it.y + 26, 3) + drop(332, it.y + 34, 3) + drop(345, it.y + 27, 3) + drop(324, it.y + 46, 3));
        parts.push(T(330, it.y + 80, it.vi, it.en, !on ? '#334155' : itemDirty ? '#b91c1c' : '#15803d'));
      });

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
