/* [Gemini] s2-school-events/plan · Sắp việc hội chợ sách (Trước/Trong/Sau) và Đoán trước qua cửa hẹp.
 * Pure model exposed at KL.widgets['s2-school-events/plan'].model:
 *   TASKS, phase(task), isPlan(map), pairs(n).
 * Dùng KL.ui.h (3 đối số), KL.ui.bi, KL.svg.t, KL.svg.create bên trong hàm widget (không đọc KL.ui ở mức đỉnh).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TASKS = [
    { id: 'read', phase: 'during', vi: 'Đọc sách cùng bạn', en: 'Read books together', hintVi: 'Đọc sách cùng bạn diễn ra khi hội chợ đang mở hay đã tan?', hintEn: 'Does reading together happen while the fair is open or over?' },
    { id: 'tables', phase: 'before', vi: 'Bày bàn và ghế', en: 'Set up tables', hintVi: 'Khách đã đến chưa? Bàn ghế phải bày lúc nào?', hintEn: 'Have guests arrived yet? When must tables be set up?' },
    { id: 'litter', phase: 'after', vi: 'Nhặt rác quanh sân', en: 'Pick up litter', hintVi: 'Hội chợ đã kết thúc chưa? Dọn rác quanh sân là việc lúc nào?', hintEn: 'Has the fair ended? When do we clear litter across the yard?' },
    { id: 'swap', phase: 'during', vi: 'Xếp hàng đổi sách', en: 'Queue to swap books', hintVi: 'Hội chợ chưa mở hay đã tan thì đổi sách được với ai?', hintEn: 'Who could you swap with if the fair is not open or is already over?' },
    { id: 'signs', phase: 'before', vi: 'Dán tên gian sách', en: 'Put up stall signs', hintVi: 'Khách tìm gian sách nhờ đâu? Vậy nên dán tên lúc nào?', hintEn: 'How will visitors find each stall? So when should signs go up?' },
    { id: 'pack', phase: 'after', vi: 'Cất bàn và sách', en: 'Pack away tables', hintVi: 'Mọi người đã về chưa mà cất bàn ghế và sách đi nhỉ?', hintEn: 'Have visitors left yet? Only pack tables after the fair ends.' }
  ];

  var BY_ID = {};
  for (var i = 0; i < TASKS.length; i++) BY_ID[TASKS[i].id] = TASKS[i];

  function phase(task) {
    if (!task) return null;
    var id = typeof task === 'string' ? task : task.id;
    return BY_ID[id] ? BY_ID[id].phase : null;
  }

  function isPlan(map) {
    if (!map || typeof map !== 'object') return false;
    var keys = Object.keys(map);
    if (keys.length !== TASKS.length) return false;
    for (var j = 0; j < TASKS.length; j++) {
      if (map[TASKS[j].id] !== TASKS[j].phase) return false;
    }
    return true;
  }

  function pairs(n) {
    if (typeof n !== 'number' || !isFinite(n) || n < 0 || Math.floor(n) !== n) {
      throw new RangeError('pairs expects a non-negative integer');
    }
    return Math.ceil(n / 2);
  }

  var model = {
    W: 400,
    H: 274,
    TASKS: TASKS,
    phase: phase,
    isPlan: isPlan,
    pairs: pairs
  };

  /* ---------- Reusable SVG Art Helpers ---------- */
  function studentArt(x, y, s, opts) {
    var sc = s || 1, o = opts || {};
    var shirt = o.shirt || '#2563eb';
    var cls = o.cls ? ' class="' + o.cls + '"' : '';
    var hair = o.longHair
      ? '<path d="M-12,-24 Q0,-36 12,-24 L13,-12 L-13,-12 Z" fill="#1e293b"/>'
      : '<path d="M-11,-24 Q0,-34 11,-24 Z" fill="#1e293b"/>';
    return '<g' + cls + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      hair +
      '<circle cx="0" cy="-18" r="10" fill="#fde68a" stroke="#92400e" stroke-width="1.8"/>' +
      '<circle cx="-3.5" cy="-19" r="1.4" fill="#1e293b"/><circle cx="3.5" cy="-19" r="1.4" fill="#1e293b"/>' +
      '<path d="M-3.5,-13.5 Q0,-10.5 3.5,-13.5" fill="none" stroke="#92400e" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M-12,-6 Q0,-10 12,-6 L15,18 L-15,18 Z" fill="' + shirt + '" stroke="#1e293b" stroke-width="1.8"/>' +
      '</g>';
  }

  function wheelchairStudentArt(x, y, s, opts) {
    var sc = s || 1, o = opts || {};
    var shirt = o.shirt || '#0d9488';
    var cls = o.cls ? ' class="' + o.cls + '"' : '';
    return '<g' + cls + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-10,-26 Q0,-35 10,-26 Z" fill="#1e293b"/>' +
      '<circle cx="0" cy="-20" r="9.5" fill="#fde68a" stroke="#92400e" stroke-width="1.8"/>' +
      '<circle cx="-3" cy="-21" r="1.3" fill="#1e293b"/><circle cx="3" cy="-21" r="1.3" fill="#1e293b"/>' +
      '<path d="M-3,-15.5 Q0,-12.5 3,-15.5" fill="none" stroke="#92400e" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M-10,-8 Q0,-12 10,-8 L11,10 L-10,10 Z" fill="' + shirt + '" stroke="#1e293b" stroke-width="1.8"/>' +
      '<path d="M-12,-4 L-12,12 L10,12 L14,22" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="-4" cy="18" r="11" fill="none" stroke="#334155" stroke-width="3"/>' +
      '<circle cx="-4" cy="18" r="3" fill="#64748b"/>' +
      '<circle cx="14" cy="24" r="4.5" fill="none" stroke="#334155" stroke-width="2.4"/>' +
      '</g>';
  }

  function bookArt(x, y, s, fill) {
    var sc = s || 1, f = fill || '#38bdf8';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-14" y="-10" width="28" height="20" rx="3" fill="' + f + '" stroke="#0f172a" stroke-width="1.8"/>' +
      '<line x1="0" y1="-10" x2="0" y2="10" stroke="#0f172a" stroke-width="1.6"/>' +
      '<line x1="-10" y1="-4" x2="-3" y2="-4" stroke="#ffffff" stroke-width="1.6"/>' +
      '<line x1="3" y1="-4" x2="10" y2="-4" stroke="#ffffff" stroke-width="1.6"/>' +
      '</g>';
  }

  function taskArt(id, x, y, s) {
    var sc = s || 1;
    var body = '';
    if (id === 'tables') {
      body = '<rect x="-24" y="-8" width="48" height="10" rx="3" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
        '<rect x="-20" y="2" width="6" height="18" rx="2" fill="#9a3412"/><rect x="14" y="2" width="6" height="18" rx="2" fill="#9a3412"/>';
    } else if (id === 'signs') {
      body = '<rect x="-22" y="-14" width="44" height="24" rx="5" fill="#fef08a" stroke="#a16207" stroke-width="2"/>' +
        '<line x1="-12" y1="-4" x2="12" y2="-4" stroke="#a16207" stroke-width="2.4"/><line x1="-8" y1="3" x2="8" y2="3" stroke="#a16207" stroke-width="2"/>';
    } else if (id === 'read') {
      body = bookArt(0, 0, 1.15, '#38bdf8');
    } else if (id === 'swap') {
      body = bookArt(-11, -2, 0.85, '#38bdf8') + bookArt(11, 2, 0.85, '#fb923c');
    } else if (id === 'litter') {
      body = '<rect x="-14" y="-12" width="28" height="30" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
        '<line x1="-16" y1="-12" x2="16" y2="-12" stroke="#15803d" stroke-width="3"/>' +
        '<circle cx="-5" cy="-19" r="3.5" fill="#94a3b8"/><circle cx="6" cy="-21" r="3" fill="#94a3b8"/>';
    } else {
      body = '<rect x="-20" y="-8" width="40" height="24" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
        bookArt(0, -10, 0.7, '#60a5fa');
    }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' + body + '</g>';
  }

  function renderBoardInner(st, activeId) {
    var T = KL.svg.t;
    var s = '<rect width="400" height="274" rx="14" fill="#f8fafc"/>';
    if (st.tab === 'sort') {
      var cols = [
        { id: 'before', x: 10, vi: 'Trước', en: 'Before', bg: '#eff6ff', bd: '#2563eb', tx: '#1e40af' },
        { id: 'during', x: 140, vi: 'Trong', en: 'During', bg: '#f0fdf4', bd: '#15803d', tx: '#166534' },
        { id: 'after', x: 270, vi: 'Sau', en: 'After', bg: '#fff7ed', bd: '#ea580c', tx: '#9a3412' }
      ];
      for (var c = 0; c < cols.length; c++) {
        var col = cols[c];
        s += '<rect x="' + col.x + '" y="12" width="120" height="172" rx="12" fill="' + col.bg + '" stroke="' + col.bd + '" stroke-width="2.2"/>' +
          T(col.x + 60, 38, col.vi, col.en, { size: 24, weight: 800, fill: col.tx });
        var list = [];
        for (var k = 0; k < TASKS.length; k++) {
          if (st.placed[TASKS[k].id] === col.id) list.push(TASKS[k]);
        }
        for (var m = 0; m < list.length; m++) {
          s += taskArt(list[m].id, col.x + 60, 102 + m * 54, 0.8);
        }
      }
      if (activeId) {
        s += '<rect x="14" y="196" width="372" height="66" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2.4"/>' +
          taskArt(activeId, 68, 230, 0.9) +
          T(236, 224, BY_ID[activeId].vi, BY_ID[activeId].en, { size: 24, weight: 800, fill: '#0f172a' });
      } else {
        s += '<rect x="14" y="196" width="372" height="66" rx="12" fill="#ffffff" stroke="#15803d" stroke-width="2.4"/>' +
          wheelchairStudentArt(64, 226, 0.68, { shirt: '#0d9488' }) +
          studentArt(116, 230, 0.68, { shirt: '#2563eb', longHair: true }) +
          T(256, 226, 'Đã xếp đủ 6 việc!', 'All 6 tasks sorted!', { size: 24, weight: 800, fill: '#15803d' });
      }
      return s;
    }

    // Predict tab: 20 pupils passing narrow doorway
    s += '<rect x="16" y="14" width="368" height="244" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="194" y="74" width="12" height="22" fill="#64748b"/>' +
      '<rect x="194" y="176" width="12" height="22" fill="#64748b"/>' +
      '<rect x="192" y="96" width="16" height="80" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4 3"/>';
    if (!st.revealed) {
      for (var r = 0; r < 4; r++) {
        for (var colIdx = 0; colIdx < 5; colIdx++) {
          s += '<circle cx="' + (48 + colIdx * 28) + '" cy="' + (100 + r * 28) + '" r="8.5" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.6"/>';
        }
      }
      s += T(200, 44, '20 bạn chờ qua cửa', '20 pupils waiting', { size: 24, weight: 800, fill: '#0f172a' }) +
        T(298, 136, 'Cửa hẹp', 'Narrow door', { size: 24, weight: 800, fill: '#0369a1' });
    } else {
      for (var p = 0; p < pairs(20); p++) {
        var x = 42 + p * 33;
        s += '<circle cx="' + x + '" cy="122" r="8" fill="#16a34a" stroke="#14532d" stroke-width="1.6"/>' +
          '<circle cx="' + x + '" cy="150" r="8" fill="#16a34a" stroke="#14532d" stroke-width="1.6"/>';
      }
      s += T(200, 44, '10 cặp đi nối nhau gọn', '10 pairs pass smoothly', { size: 24, weight: 800, fill: '#15803d' }) +
        T(200, 226, 'Không bị kẹt ở cửa', 'No doorway jam', { size: 24, weight: 700, fill: '#0f172a' });
    }
    return s;
  }

  function planWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s2-school-events',
      '.se{display:flex;flex-direction:column;gap:.65rem}.se svg{width:100%;height:auto;display:block}' +
      '.se-row{display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;align-items:center}' +
      '.se .wk-btn{min-height:56px;min-width:56px;font-size:1rem;font-weight:800;padding:.4rem .8rem}' +
      '.se .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = { tab: 'sort', placed: {}, guess: null, revealed: false };

    function nextUnplaced() {
      for (var k = 0; k < TASKS.length; k++) {
        if (!st.placed[TASKS[k].id]) return TASKS[k].id;
      }
      return null;
    }

    var wrap = h('div', { 'class': 'se' }, []);
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'se-msg' }, []);

    function showMsg(x, shouldSpeak) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (shouldSpeak && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, {
      alt: { vi: 'Bảng sắp xếp 6 việc hội chợ sách vào 3 cột Trước, Trong và Sau', en: 'Board for sorting 6 book-fair tasks into Before, During and After' }
    });
    svg.setAttribute('data-role', 'se-board');

    function makeBtn(label, attrs, onClick) {
      var a = Object.assign({ type: 'button', 'class': 'wk-btn', onclick: onClick }, attrs || {});
      return h('button', a, [bi(label)]);
    }

    var tabSort = makeBtn({ vi: 'Xếp việc', en: 'Sort tasks' }, { 'data-role': 'tab-sort' }, function () {
      st.tab = 'sort';
      draw();
      var curId = nextUnplaced();
      if (curId) {
        showMsg({ vi: 'Việc đang hiện là: ' + BY_ID[curId].vi + '. Con chọn Trước, Trong hay Sau nhé.', en: 'Current task: ' + BY_ID[curId].en + '. Pick Before, During or After.' }, true);
      } else {
        showMsg({ vi: 'Cả 6 việc đã xếp đúng rồi. Bấm Xếp lại nếu muốn thử lại nhé.', en: 'All 6 tasks are sorted. Tap Reset to try again.' }, true);
      }
    });

    var tabPredict = makeBtn({ vi: 'Đoán trước', en: 'Predict' }, { 'data-role': 'tab-predict' }, function () {
      st.tab = 'predict';
      draw();
      showMsg({ vi: '20 bạn đi hai hàng hay chen một cụm thì qua cửa hẹp gọn hơn? Con chọn dự đoán rồi bấm Xem thử nhé.', en: 'Which gets 20 pupils through a narrow doorway smoothly: two lines or one crowd? Pick a guess then tap See what happens.' }, true);
    });

    function placeCurrent(col) {
      var curId = nextUnplaced();
      if (!curId) {
        showMsg({ vi: 'Đã xếp xong cả 6 việc rồi. Con bấm Xếp lại nếu muốn chơi thêm nhé.', en: 'All 6 tasks are sorted. Tap Reset to play again.' }, true);
        return;
      }
      var cur = BY_ID[curId];
      if (phase(curId) !== col) {
        showMsg({ vi: cur.hintVi, en: cur.hintEn }, true);
        return;
      }
      st.placed[curId] = col;
      draw();
      if (isPlan(st.placed)) {
        showMsg({ vi: 'Giỏi lắm! Cả 6 việc hội chợ sách đã xếp đúng vào Trước, Trong và Sau.', en: 'Well done! All 6 book-fair tasks are in Before, During and After.' }, true);
        ctx.done('plan-fair');
      } else {
        var nxt = BY_ID[nextUnplaced()];
        showMsg({ vi: 'Đúng rồi! Việc tiếp theo là: ' + nxt.vi + '. Con xếp vào cột nào?', en: 'Right! Next task: ' + nxt.en + '. Which column?' }, true);
      }
    }

    var btnBefore = makeBtn({ vi: 'Trước', en: 'Before' }, { 'data-role': 'col-before' }, function () { placeCurrent('before'); });
    var btnDuring = makeBtn({ vi: 'Trong', en: 'During' }, { 'data-role': 'col-during' }, function () { placeCurrent('during'); });
    var btnAfter = makeBtn({ vi: 'Sau', en: 'After' }, { 'data-role': 'col-after' }, function () { placeCurrent('after'); });
    var btnReset = makeBtn({ vi: 'Xếp lại', en: 'Reset' }, { 'data-role': 'reset-sort' }, function () {
      st.placed = {};
      draw();
      showMsg({ vi: 'Đã làm mới. Con xếp việc đầu tiên (' + TASKS[0].vi + ') vào đúng cột nhé.', en: 'Reset done. Place the first task (' + TASKS[0].en + ') in the right column.' }, true);
    });

    var guessLines = makeBtn({ vi: 'Đi hai hàng nối nhau', en: 'Walk in two lines' }, { 'data-role': 'guess-lines' }, function () {
      st.guess = 'lines';
      st.revealed = false;
      draw();
      showMsg({ vi: 'Con đoán đi hai hàng nối nhau. Bấm Xem thử để kiểm tra nhé.', en: 'You guessed two lines. Tap See what happens to check.' }, true);
    });

    var guessCrowd = makeBtn({ vi: 'Chen một cụm đi nhanh', en: 'Crowd in one rush' }, { 'data-role': 'guess-crowd' }, function () {
      st.guess = 'crowd';
      st.revealed = false;
      draw();
      showMsg({ vi: 'Con đoán chen một cụm. Bấm Xem thử để kiểm tra nhé.', en: 'You guessed crowding together. Tap See what happens to check.' }, true);
    });

    var revealBtn = makeBtn({ vi: 'Xem thử', en: 'See what happens' }, { 'data-role': 'reveal-door' }, function () {
      if (!st.guess) {
        showMsg({ vi: 'Con chọn một dự đoán trước rồi hãy bấm Xem thử nhé.', en: 'Choose a prediction first, then tap See what happens.' }, true);
        return;
      }
      st.revealed = true;
      draw();
      if (st.guess === 'lines') {
        showMsg({ vi: 'Con đoán đúng rồi! 20 bạn xếp hai hàng thành 10 cặp đi nối nhau qua cửa hẹp rất gọn, không bị kẹt.', en: 'Spot on! 20 pupils in two lines form 10 pairs and pass through smoothly without jamming.' }, true);
      } else {
        showMsg({ vi: 'Thử rồi mới thấy: chen một cụm làm kẹt ngay cửa hẹp, còn 10 cặp đi hai hàng lại qua đều và gọn hơn.', en: 'Surprise! Crowding jams the doorway, while 10 pairs in two lines move through smoothly.' }, true);
      }
      ctx.done('predict-door');
    });

    var tabRow = h('div', { 'class': 'se-row' }, [tabSort, tabPredict]);
    var sortRow = h('div', { 'class': 'se-row' }, [btnBefore, btnDuring, btnAfter, btnReset]);
    var predictRow = h('div', { 'class': 'se-row' }, [guessLines, guessCrowd, revealBtn]);

    function draw() {
      var curId = nextUnplaced();
      svg.innerHTML = renderBoardInner(st, curId);
      svg.setAttribute('data-placed', String(Object.keys(st.placed).length));
      svg.setAttribute('data-revealed', st.revealed ? '1' : '0');
      tabSort.setAttribute('aria-pressed', st.tab === 'sort' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      guessLines.setAttribute('aria-pressed', st.guess === 'lines' ? 'true' : 'false');
      guessCrowd.setAttribute('aria-pressed', st.guess === 'crowd' ? 'true' : 'false');
      sortRow.hidden = st.tab !== 'sort';
      predictRow.hidden = st.tab !== 'predict';
    }

    wrap.appendChild(tabRow);
    wrap.appendChild(svg);
    wrap.appendChild(sortRow);
    wrap.appendChild(predictRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    showMsg({ vi: 'Con xem việc đang hiện (' + TASKS[0].vi + ') rồi chọn Trước, Trong hay Sau nhé.', en: 'Look at the task (' + TASKS[0].en + ') and tap Before, During or After.' }, false);

    return { destroy: function () {} };
  }

  planWidget.model = model;
  planWidget.art = { studentArt: studentArt, wheelchairStudentArt: wheelchairStudentArt, bookArt: bookArt, taskArt: taskArt };
  KL.registerWidget('s2-school-events/plan', planWidget);
})(typeof window !== 'undefined' ? window : globalThis);
