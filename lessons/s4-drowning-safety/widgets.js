/* s4-drowning-safety/water-safety: 2-screen interactive widget.
 * Screen 1 ("Chọn chỗ bơi"): inspect 4 water spots (unfenced village pond, restricted river,
 * lifeguarded pool, beach with red-over-yellow flag) and decide "Bơi được / Không bơi / Cần thêm gì".
 * Screen 2 ("Thấy bạn chới với"): tap 4 shore-rescue actions in the safe order (4 clicks).
 * Pure model exposed on KL.widgets['s4-drowning-safety/water-safety'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', BLUE = '#0284c7', RED = '#dc2626', GREEN = '#15803d', AMBER = '#b45309';

  var PLACES = [
    {
      id: 'pond',
      name: { vi: 'Ao làng không rào', en: 'Unfenced village pond' },
      cue: { vi: 'Bờ dốc trơn, không người lớn trông', en: 'Slippery bank, no adult watching' },
      answer: 'no',
      feedback: {
        ok: { vi: 'Đúng. Ao sâu, bờ trơn và vắng người lớn nên tuyệt đối không xuống tắm.', en: 'Right. Deep water, slick banks and no adult mean stay out.' },
        wrong: { vi: 'Chưa an toàn. Ao làng không rào, đáy sâu và không có người trông nên không được xuống.', en: 'Unsafe. An unfenced pond with no adult watching is off limits.' }
      }
    },
    {
      id: 'river',
      name: { vi: 'Đoạn sông có biển cấm', en: 'River with a no-swimming sign' },
      cue: { vi: 'Nước chảy xiết, có xoáy ngầm', en: 'Fast current and hidden eddies' },
      answer: 'no',
      feedback: {
        ok: { vi: 'Đúng. Nước chảy xiết và biển cấm báo khu vực rất nguy hiểm, không xuống nước.', en: 'Right. Fast currents and a warning sign mean do not enter.' },
        wrong: { vi: 'Chưa đúng. Có biển cấm và dòng nước mạnh, dù biết bơi cũng không xuống.', en: 'Not safe. Even strong swimmers must obey no-swimming signs.' }
      }
    },
    {
      id: 'pool',
      name: { vi: 'Bể bơi có cứu hộ và bố mẹ', en: 'Pool with lifeguard and parents' },
      cue: { vi: 'Mực nước rõ ràng, có người lớn đi kèm', en: 'Marked depth, adults watching closely' },
      answer: 'ok',
      feedback: {
        ok: { vi: 'Đúng. Nơi được phép bơi, có cứu hộ và bố mẹ trông sát bên thì xuống nước được.', en: 'Right. A lifeguarded pool with parents watching is safe to swim in.' },
        wrong: { vi: 'Nơi này đã đủ điều kiện an toàn: bể có cứu hộ, độ sâu rõ và bố mẹ đi cùng.', en: 'This spot meets safety rules: lifeguards, marked depth and parents present.' }
      }
    },
    {
      id: 'beach',
      name: { vi: 'Bãi biển cắm cờ đỏ–vàng', en: 'Beach with red-yellow flags' },
      cue: { vi: 'Đang đi chơi cùng nhóm bạn, chưa có người lớn đứng trông', en: 'Out with friends, no adult watching yet' },
      answer: 'need',
      feedback: {
        ok: { vi: 'Đúng. Vùng cờ đỏ–vàng có cứu hộ, nhưng con vẫn cần người lớn đi cùng và áo phao vừa người.', en: 'Right. Red-yellow flags mark patrol zones, yet you still need an adult and a fitted vest.' },
        wrong: { vi: 'Thiếu điều kiện. Dù vùng cờ đỏ–vàng được phép bơi, con chưa có người lớn trông nên chưa xuống ngay.', en: 'Missing a condition. Even between red-yellow flags, wait for an adult to watch.' }
      }
    }
  ];

  var RESCUE_STEPS = [
    { id: 'shout', order: 1, text: { vi: 'Đứng trên bờ hô to gọi người lớn', en: 'Stay on shore and shout for adults' } },
    { id: 'throw', order: 2, text: { vi: 'Ném phao hoặc can nhựa rỗng nổi', en: 'Toss a float or sealed empty jug' } },
    { id: 'call', order: 3, text: { vi: 'Báo số 112, 114 hoặc 115', en: 'Dial 112, 114, or 115 for help' } },
    { id: 'wait', order: 4, text: { vi: 'Giữ khoảng cách, chờ lực lượng tới', en: 'Keep back and wait for rescuers' } }
  ];

  var DISPLAY_ORDER = ['throw', 'wait', 'shout', 'call'];

  function placeById(id) {
    for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) return PLACES[i];
    return null;
  }
  function stepById(id) {
    for (var i = 0; i < RESCUE_STEPS.length; i++) if (RESCUE_STEPS[i].id === id) return RESCUE_STEPS[i];
    return null;
  }

  var model = {
    PLACES: PLACES,
    RESCUE_STEPS: RESCUE_STEPS,
    DISPLAY_ORDER: DISPLAY_ORDER,
    placeById: placeById,
    stepById: stepById,
    checkPlace: function (id, choice) {
      var p = placeById(id);
      if (!p) return false;
      return p.answer === choice;
    },
    allPlacesSolved: function (solvedMap) {
      return PLACES.every(function (p) { return Boolean(solvedMap && solvedMap[p.id]); });
    },
    expectedOrder: function () {
      return RESCUE_STEPS.slice().sort(function (a, b) { return a.order - b.order; }).map(function (s) { return s.id; });
    },
    isOrderCorrect: function (picked) {
      var exp = model.expectedOrder();
      if (!Array.isArray(picked) || picked.length !== exp.length) return false;
      for (var i = 0; i < exp.length; i++) if (picked[i] !== exp[i]) return false;
      return true;
    },
    placeSvg: function (id) {
      var S = KL.svg;
      if (id === 'pond') {
        return '<rect x="14" y="14" width="372" height="172" rx="14" fill="#ecfdf5" stroke="#86efac" stroke-width="2.5"/>' +
          '<path d="M14,108 Q110,92 200,108 Q290,124 386,104 L386,186 L14,186 Z" fill="#38bdf8" opacity=".75"/>' +
          '<path d="M14,98 Q84,90 120,124 L14,124 Z" fill="#86efac"/>' +
          '<circle class="spot-warn" cx="342" cy="54" r="22" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
          '<text x="342" y="62" text-anchor="middle" font-size="26" font-weight="900" fill="' + RED + '">!</text>' +
          S.t(170, 56, 'Ao sâu, không rào', 'Deep unfenced pond', { size: 22, weight: 800, fill: INK });
      }
      if (id === 'river') {
        return '<rect x="14" y="14" width="372" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>' +
          '<rect x="14" y="96" width="372" height="90" rx="8" fill="#0284c7" opacity=".78"/>' +
          '<path d="M44,130 Q90,116 136,130 T228,130 T320,130" fill="none" stroke="#e0f2fe" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M74,158 Q120,144 166,158 T258,158 T350,158" fill="none" stroke="#bae6fd" stroke-width="4" stroke-linecap="round"/>' +
          '<circle class="spot-sign" cx="332" cy="56" r="24" fill="#fff" stroke="' + RED + '" stroke-width="4"/>' +
          '<line x1="316" y1="40" x2="348" y2="72" stroke="' + RED + '" stroke-width="4"/>' +
          S.t(162, 56, 'Sông chảy xiết', 'Fast river current', { size: 22, weight: 800, fill: RED });
      }
      if (id === 'pool') {
        return '<rect x="14" y="14" width="372" height="172" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
          '<rect x="28" y="96" width="344" height="76" rx="10" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.5"/>' +
          '<line x1="28" y1="134" x2="372" y2="134" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>' +
          '<circle class="spot-buoy" cx="336" cy="56" r="20" fill="#fff" stroke="' + RED + '" stroke-width="6"/>' +
          S.t(166, 56, 'Bể bơi có cứu hộ', 'Lifeguarded pool', { size: 22, weight: 800, fill: GREEN });
      }
      return '<rect x="14" y="14" width="372" height="172" rx="14" fill="#fffbeb" stroke="#fbbf24" stroke-width="2.5"/>' +
        '<rect x="14" y="106" width="372" height="80" rx="8" fill="#38bdf8" opacity=".75"/>' +
        '<line x1="312" y1="28" x2="312" y2="106" stroke="#475569" stroke-width="5"/>' +
        '<rect class="spot-flag" x="315" y="30" width="46" height="18" fill="' + RED + '"/>' +
        '<rect x="315" y="48" width="46" height="18" fill="#facc15"/>' +
        S.t(156, 56, 'Biển cờ đỏ–vàng', 'Red-yellow flag beach', { size: 22, weight: 800, fill: AMBER });
    }
  };

  function setBi(el, bi) {
    KL.ui.clear(el);
    el.appendChild(KL.i18n.node(bi));
  }

  function waterSafety(host, ctx) {
    var S = KL.svg, h = KL.ui.h;
    var st = { tab: 'places', placeId: 'pond', solved: {}, picked: [], msg: { vi: 'Chọn một nơi rồi bấm quyết định của con.', en: 'Pick a spot, then choose your decision.' } };

    KL.ui.addStyle('s4-drowning-safety',
      '.s4dr-lab .wk-seg{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.6rem}' +
      '.s4dr-lab .wk-btn{min-height:44px;font-weight:700}' +
      '.s4dr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin:.6rem 0}' +
      '.s4dr-choices{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0}' +
      '.s4dr-step-list{display:flex;flex-direction:column;gap:.5rem;margin:.6rem 0}' +
      '.s4dr-picked{background:#f8fafc;border:2px solid #cbd5e1;border-radius:10px;padding:.5rem .75rem;min-height:56px;margin:.5rem 0}' +
      '.s4dr-picked ol{margin:.25rem 0 0;padding-left:1.3rem}' +
      '.s4dr-ok{border-color:#16a34a !important;background:#f0fdf4 !important}');

    var wrap = h('div.s4dr-lab');
    host.appendChild(wrap);

    var tabBar = h('div.wk-seg', { role: 'tablist', 'data-role': 'tabs' });
    var body = h('div', { 'data-role': 'body' });
    var msgEl = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(tabBar);
    wrap.appendChild(body);
    wrap.appendChild(msgEl);

    function renderTabs() {
      KL.ui.clear(tabBar);
      [
        { id: 'places', label: { vi: 'Màn 1: Chọn chỗ bơi', en: 'Screen 1: Pick a spot' } },
        { id: 'rescue', label: { vi: 'Màn 2: Khi bạn chới với', en: 'Screen 2: Rescue order' } }
      ].forEach(function (t) {
        var b = h('button.wk-btn', {
          type: 'button', 'data-tab': t.id, 'aria-pressed': st.tab === t.id ? 'true' : 'false',
          onclick: function () { st.tab = t.id; draw(); }
        });
        setBi(b, t.label);
        tabBar.appendChild(b);
      });
    }

    function renderPlaces() {
      var cur = placeById(st.placeId);
      var svg = S.create(400, 200, { alt: cur.name });
      var g = S.el('g');
      g.innerHTML = model.placeSvg(cur.id);
      svg.appendChild(g);
      body.appendChild(svg);

      var cueBox = h('div.wk-readout');
      setBi(cueBox, cur.cue);
      body.appendChild(cueBox);

      var spotGrid = h('div.s4dr-grid', { 'data-role': 'places' });
      PLACES.forEach(function (p) {
        var btn = h('button.wk-btn' + (st.solved[p.id] ? '.s4dr-ok' : ''), {
          type: 'button', 'data-place': p.id, 'aria-pressed': st.placeId === p.id ? 'true' : 'false',
          onclick: function () { st.placeId = p.id; st.msg = p.cue; draw(); }
        });
        setBi(btn, p.name);
        spotGrid.appendChild(btn);
      });
      body.appendChild(spotGrid);

      var choiceRow = h('div.s4dr-choices', { 'data-role': 'choices' });
      [
        { id: 'ok', label: { vi: 'Bơi được', en: 'Safe to swim' } },
        { id: 'no', label: { vi: 'Không bơi', en: 'Do not swim' } },
        { id: 'need', label: { vi: 'Cần thêm điều kiện', en: 'Needs more first' } }
      ].forEach(function (c) {
        var btn = h('button.wk-btn', {
          type: 'button', 'data-choice': c.id,
          onclick: function () {
            var ok = model.checkPlace(cur.id, c.id);
            if (ok) {
              st.solved[cur.id] = true;
              ctx.done('check-one');
              if (model.allPlacesSolved(st.solved)) ctx.done('check-places');
            }
            st.msg = ok ? cur.feedback.ok : cur.feedback.wrong;
            draw();
          }
        });
        setBi(btn, c.label);
        choiceRow.appendChild(btn);
      });
      body.appendChild(choiceRow);
    }

    function renderRescue() {
      var intro = h('div.wk-readout');
      setBi(intro, { vi: 'Bấm lần lượt 4 việc theo thứ tự an toàn khi thấy bạn chới với:', en: 'Tap the 4 actions in safe order when a friend struggles in water:' });
      body.appendChild(intro);

      var list = h('div.s4dr-step-list', { 'data-role': 'rescue-buttons' });
      DISPLAY_ORDER.forEach(function (sid) {
        var step = stepById(sid);
        var used = st.picked.indexOf(sid) >= 0;
        var btn = h('button.wk-btn', {
          type: 'button', 'data-step': sid, disabled: used,
          onclick: function () {
            if (st.picked.indexOf(sid) >= 0) return;
            st.picked.push(sid);
            if (st.picked.length === RESCUE_STEPS.length) {
              if (model.isOrderCorrect(st.picked)) {
                ctx.done('order-rescue');
                st.msg = { vi: 'Đúng thứ tự! Đứng trên bờ gọi người lớn, ném vật nổi, gọi số khẩn cấp và chờ hỗ trợ.', en: 'Right order! Shout from shore, toss a float, call emergency help and wait safely.' };
              } else {
                st.msg = { vi: 'Thứ tự chưa chuẩn. Con bấm Làm lại: hô to gọi người lớn trước tiên nhé.', en: 'Not quite in order. Tap Reset and shout for an adult first.' };
              }
            } else {
              st.msg = { vi: 'Đã chọn ' + st.picked.length + '/4 bước. Chọn bước tiếp theo.', en: 'Picked ' + st.picked.length + '/4 steps. Pick the next one.' };
            }
            draw();
          }
        });
        setBi(btn, step.text);
        list.appendChild(btn);
      });
      body.appendChild(list);

      var pickedBox = h('div.s4dr-picked', { 'data-role': 'picked' });
      var head = h('div');
      setBi(head, { vi: 'Thứ tự con chọn:', en: 'Your order:' });
      pickedBox.appendChild(head);
      var ol = h('ol');
      st.picked.forEach(function (sid) {
        var li = h('li');
        setBi(li, stepById(sid).text);
        ol.appendChild(li);
      });
      pickedBox.appendChild(ol);
      body.appendChild(pickedBox);

      var resetBtn = h('button.wk-btn', {
        type: 'button', 'data-role': 'reset-rescue',
        onclick: function () {
          st.picked = [];
          st.msg = { vi: 'Đã xoá. Con xếp lại từ bước 1 nhé.', en: 'Cleared. Start again from step 1.' };
          draw();
        }
      });
      setBi(resetBtn, { vi: 'Làm lại', en: 'Reset' });
      body.appendChild(resetBtn);
    }

    function draw() {
      renderTabs();
      KL.ui.clear(body);
      if (st.tab === 'places') renderPlaces();
      else renderRescue();
      setBi(msgEl, st.msg);
    }

    draw();
    return { destroy: function () {} };
  }

  waterSafety.model = model;
  KL.registerWidget('s4-drowning-safety/water-safety', waterSafety);
})(typeof window !== 'undefined' ? window : globalThis);
