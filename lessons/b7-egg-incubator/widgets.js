/* b7-egg-incubator/widgets.js — Phòng thử: Bàn soi & phân loại trứng ngày 7 và ngày 14 (Vòng 2)
 * Luật 61 & 74: khuôn trực tiếp (không khóa Bước 1 như s3) — bé tự soi từng quả rồi tự bấm "Giữ lại" hoặc "Loại bỏ"
 *   trước khi thấy nhận xét; không lộ chữ mô tả trứng ngày 14 của câu a1.
 * Luật 77: viewBox 400×288, mọi nhãn tiếng Việt size >= 21 (17,85 px >= 17,5 px).
 * Luật 78: dùng setBi cục bộ qua KL.i18n.node (KL.i18n không có hàm set).
 * Không dùng % (tách hẳn b7-seed-germination).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NS = 'http://www.w3.org/2000/svg';

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  /* 6 trứng trong khay: 4 trứng phôi sống (healthy), 1 trứng trong veo (clear), 1 trứng vòng máu chết (ring) */
  var EGGS = [
    { id: 1, type: 'healthy', x: 78, y: 122 },
    { id: 2, type: 'clear', x: 200, y: 122 },
    { id: 3, type: 'healthy', x: 322, y: 122 },
    { id: 4, type: 'healthy', x: 78, y: 218 },
    { id: 5, type: 'ring', x: 200, y: 218 },
    { id: 6, type: 'healthy', x: 322, y: 218 }
  ];

  function createModel() {
    return {
      day: 7,
      selected: 1,
      candled: {},
      decisions: {}, /* id -> 'keep' | 'remove' */
      switchedDay: false
    };
  }

  function setDay(st, day) {
    if (day === 7 || day === 14) {
      if (st.day !== day) st.switchedDay = true;
      st.day = day;
    }
    return st;
  }

  function candleEgg(st, id) {
    var egg = EGGS.find(function (e) { return e.id === id; });
    if (!egg) return st;
    st.selected = id;
    st.candled[id] = true;
    return st;
  }

  function decideEgg(st, id, action) {
    var egg = EGGS.find(function (e) { return e.id === id; });
    if (!egg || (action !== 'keep' && action !== 'remove')) return { correct: false, msg: null };
    st.selected = id;
    st.candled[id] = true;
    var shouldRemove = egg.type !== 'healthy';
    var ok = (action === 'remove') === shouldRemove;
    if (ok) {
      st.decisions[id] = action;
      return {
        correct: true,
        msg: action === 'remove'
          ? {
              vi: 'Chính xác! Trứng #' + id + ' không có phôi sống nên đã loại khỏi khay.',
              en: 'Correct! Egg #' + id + ' has no live embryo and has been removed.'
            }
          : {
              vi: 'Chính xác! Trứng #' + id + ' đang phát triển tốt nên giữ lại ấp tiếp.',
              en: 'Correct! Egg #' + id + ' is developing normally and stays in the tray.'
            }
      };
    }
    return {
      correct: false,
      msg: {
        vi: 'Chưa chuẩn cho trứng #' + id + ': hãy nhìn kỹ hình ảnh bên trong vỏ rồi chọn lại Giữ hay Bỏ.',
        en: 'Not quite for egg #' + id + ': inspect the image inside the shell closely and try again.'
      }
    };
  }

  function getTaskStates(st) {
    var badRemoved = st.decisions[2] === 'remove' && st.decisions[5] === 'remove';
    var healthyKept = [1, 3, 4, 6].filter(function (id) { return st.decisions[id] === 'keep'; }).length >= 2;
    return {
      'inspect-days': Object.keys(st.candled).length >= 4 && st.switchedDay,
      'sort-bad-eggs': badRemoved && healthyKept
    };
  }

  KL.models = KL.models || {};
  KL.models['b7-egg-incubator/candling-lab'] = {
    EGGS: EGGS,
    createModel: createModel,
    setDay: setDay,
    candleEgg: candleEgg,
    decideEgg: decideEgg,
    getTaskStates: getTaskStates
  };

  KL.registerWidget('b7-egg-incubator/candling-lab', function (host, api) {
    var doc = host.ownerDocument || document;
    var st = createModel();
    function T(x, y, vi, en, opt) {
      opt = opt || {};
      var vs = Math.max(21, opt.size || 21);
      var es = Math.max(18, Math.round(vs * 0.86));
      var gap = Math.max(Math.ceil(vs * 1.15), 25);
      var fill = opt.fill || '#0f172a';
      var anchor = opt.anchor || 'middle';
      var weight = opt.weight || 700;
      return '<g class="bi-svg"><text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + vs + '" font-weight="' + weight + '" fill="' + fill + '" class="vi">' + vi + '</text>' +
        '<text x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + es + '" font-weight="600" fill="' + fill + '" class="en">' + en + '</text></g>';
    }

    function el(tag, cls, text) {
      var n = doc.createElement(tag);
      if (cls) n.className = cls;
      if (text != null) n.textContent = text;
      return n;
    }

    var wrap = el('div', 'wk-box');
    var topNote = el('p', 'wk-msg');
    setBi(topNote, {
      vi: 'Chọn Ngày 7 hoặc Ngày 14, bấm soi từng quả trứng rồi tự quyết định Giữ lại hay Loại bỏ.',
      en: 'Pick Day 7 or Day 14, candle each egg, then decide whether to Keep or Remove it.'
    });
    wrap.appendChild(topNote);

    var dayRow = el('div', 'wk-row');
    var dayBtns = {};
    [7, 14].forEach(function (d) {
      var b = el('button', 'wk-btn');
      b.type = 'button';
      b.setAttribute('data-day', String(d));
      setBi(b, { vi: 'Sau ' + d + ' ngày', en: 'After ' + d + ' days' });
      b.addEventListener('click', function () {
        setDay(st, d);
        render();
      });
      dayRow.appendChild(b);
      dayBtns[d] = b;
    });
    wrap.appendChild(dayRow);

    var svg = doc.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 288');
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Khay 6 trứng soi đèn sau 7 ngày và 14 ngày');
    wrap.appendChild(svg);

    var eggRow = el('div', 'wk-row');
    var eggBtns = {};
    EGGS.forEach(function (egg) {
      var b = el('button', 'wk-btn');
      b.type = 'button';
      b.setAttribute('data-egg', String(egg.id));
      setBi(b, { vi: 'Soi #' + egg.id, en: 'Egg #' + egg.id });
      b.addEventListener('click', function () {
        candleEgg(st, egg.id);
        setBi(feedbackEl, {
          vi: 'Đang chiếu đèn vào trứng #' + egg.id + '. Quan sát hình trong vỏ rồi bấm Giữ lại hoặc Loại bỏ.',
          en: 'Candling egg #' + egg.id + '. Observe the image inside the shell, then choose Keep or Remove.'
        });
        render();
      });
      eggRow.appendChild(b);
      eggBtns[egg.id] = b;
    });
    wrap.appendChild(eggRow);

    var actionRow = el('div', 'wk-row');
    var keepBtn = el('button', 'wk-btn');
    keepBtn.type = 'button';
    keepBtn.setAttribute('data-action', 'keep');
    setBi(keepBtn, { vi: 'Giữ lại ấp tiếp', en: 'Keep incubating' });
    keepBtn.addEventListener('click', function () {
      var r = decideEgg(st, st.selected, 'keep');
      if (r.msg) setBi(feedbackEl, r.msg);
      render();
    });
    var removeBtn = el('button', 'wk-btn');
    removeBtn.type = 'button';
    removeBtn.setAttribute('data-action', 'remove');
    setBi(removeBtn, { vi: 'Loại bỏ trứng hỏng', en: 'Remove bad egg' });
    removeBtn.addEventListener('click', function () {
      var r = decideEgg(st, st.selected, 'remove');
      if (r.msg) setBi(feedbackEl, r.msg);
      render();
    });
    actionRow.appendChild(keepBtn);
    actionRow.appendChild(removeBtn);
    wrap.appendChild(actionRow);

    var feedbackEl = el('p', 'wk-msg');
    wrap.appendChild(feedbackEl);

    var statsEl = el('p', 'wk-msg');
    wrap.appendChild(statsEl);
    host.appendChild(wrap);

    function syncTasks() {
      var ts = getTaskStates(st);
      if (api && typeof api.done === 'function') {
        if (ts['inspect-days']) api.done('inspect-days');
        if (ts['sort-bad-eggs']) api.done('sort-bad-eggs');
      }
    }

    function drawEgg(egg) {
      var x = egg.x, y = egg.y;
      var isLit = !!st.candled[egg.id];
      var isOut = st.decisions[egg.id] === 'remove';
      var isKept = st.decisions[egg.id] === 'keep';
      var isSel = st.selected === egg.id;
      var out = [];
      if (isOut) {
        out.push('<rect x="' + (x - 52) + '" y="' + (y - 32) + '" width="104" height="64" rx="14" fill="#f1f5f9" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4" data-removed="1"/>');
        out.push(T(x, y - 5, 'Đã bỏ', 'Removed', { size: 21, weight: 800, fill: '#475569' }));
        return out.join('');
      }
      var fill = !isLit ? '#cbd5e1' : egg.type === 'clear' ? '#fef08a' : egg.type === 'ring' ? '#fecaca' : (st.day === 14 ? '#7c2d12' : '#fed7aa');
      var stroke = isSel ? '#38bdf8' : isKept ? '#16a34a' : '#64748b';
      var sw = isSel ? '4' : '2.5';
      out.push('<ellipse cx="' + x + '" cy="' + y + '" rx="30" ry="38" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '" data-egg-state="' + (isLit ? egg.type : 'dark') + '"/>');
      if (isLit && egg.type === 'healthy') {
        if (st.day === 7) {
          out.push('<circle cx="' + x + '" cy="' + (y - 12) + '" r="7" fill="#991b1b"/>');
          out.push('<path d="M ' + (x - 16) + ' ' + (y - 20) + ' Q ' + x + ' ' + (y - 12) + ' ' + (x + 18) + ' ' + (y + 2) + '" fill="none" stroke="#dc2626" stroke-width="2"/>');
          out.push('<path d="M ' + (x - 14) + ' ' + (y + 4) + ' Q ' + x + ' ' + (y - 10) + ' ' + (x + 15) + ' ' + (y - 22) + '" fill="none" stroke="#dc2626" stroke-width="2"/>');
        } else {
          out.push('<ellipse cx="' + x + '" cy="' + (y - 24) + '" rx="18" ry="8" fill="#fef3c7"/>');
        }
      } else if (isLit && egg.type === 'ring') {
        out.push('<circle cx="' + x + '" cy="' + (y - 11) + '" r="16" fill="none" stroke="#b91c1c" stroke-width="3.5"/>');
      }
      out.push('<text x="' + x + '" y="' + (y + 28) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + (isLit && st.day === 14 && egg.type === 'healthy' ? '#ffffff' : '#0f172a') + '">#' + egg.id + '</text>');
      return out.join('');
    }

    function render() {
      [7, 14].forEach(function (d) {
        dayBtns[d].classList.toggle('is-active', st.day === d);
      });
      EGGS.forEach(function (egg) {
        eggBtns[egg.id].classList.toggle('is-active', st.selected === egg.id);
      });
      var hasLitSelected = !!st.candled[st.selected];
      keepBtn.disabled = !hasLitSelected;
      removeBtn.disabled = !hasLitSelected;

      var parts = [
        '<rect width="400" height="288" rx="14" fill="#f8fafc"/>',
        T(200, 30, 'Soi khay 6 trứng — Sau ' + st.day + ' ngày', 'Candling 6 eggs — After ' + st.day + ' days', { size: 21, weight: 800, fill: '#0f172a' })
      ];
      EGGS.forEach(function (egg) { parts.push(drawEgg(egg)); });
      svg.innerHTML = parts.join('');

      var removedCount = Object.keys(st.decisions).filter(function (k) { return st.decisions[k] === 'remove'; }).length;
      setBi(statsEl, {
        vi: 'Đã soi: ' + Object.keys(st.candled).length + '/6 trứng | Đã loại: ' + removedCount + '/2 trứng hỏng.',
        en: 'Candled: ' + Object.keys(st.candled).length + '/6 eggs | Removed: ' + removedCount + '/2 bad eggs.'
      });
      syncTasks();
    }

    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);
