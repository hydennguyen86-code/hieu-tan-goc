/* Widget for c9-fuels: guess first, then see. Game 1: which outlet of the distillation tower a substance leaves by. Game 2: where a leaking gas goes.
 * Only the first guess of each case counts. The tower is simplified: five outlets split at 30, 190, 270 and 350 °C (real cut points differ between
 * refineries). Boiling points at 1 atm: see the sources at the top of lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var FRACTIONS = [
    {
      level: 1,
      tempLabelVi: 'Mức 1 (Đỉnh tháp)',
      tempLabelEn: 'Level 1 (Top)',
      shortVi: 'Khí hoá lỏng',
      shortEn: 'Liquefied gas',
      nameVi: 'Khí hoá lỏng',
      nameEn: 'Liquefied gas',
      useVi: 'Nhiên liệu cho sưởi ấm, bếp gas',
      useEn: 'Fuel for heating and gas stoves',
      color: '#0284c7'
    },
    {
      level: 2,
      tempLabelVi: 'Mức 2 (Thấp)',
      tempLabelEn: 'Level 2 (Low)',
      shortVi: 'Dầu nhẹ, xăng',
      shortEn: 'Light oil, petrol',
      nameVi: 'Dầu nhẹ, naphtha nhẹ, xăng',
      nameEn: 'Light oil, light naphtha, petrol',
      useVi: 'Dung môi và nhiên liệu động cơ đốt trong (xe máy, ô tô)',
      useEn: 'Solvents and fuel for motorbikes and cars',
      color: '#16a34a'
    },
    {
      level: 3,
      tempLabelVi: 'Mức 3 (Trung bình)',
      tempLabelEn: 'Level 3 (Medium)',
      shortVi: 'Dầu hoả',
      shortEn: 'Kerosene',
      nameVi: 'Dầu hoả',
      nameEn: 'Kerosene',
      useVi: 'Nhiên liệu cho động cơ phản lực',
      useEn: 'Fuel for jet engines',
      color: '#d97706'
    },
    {
      level: 4,
      tempLabelVi: 'Mức 4 (Cao)',
      tempLabelEn: 'Level 4 (High)',
      shortVi: 'Diesel, dầu nhờn',
      shortEn: 'Diesel, lube oil',
      nameVi: 'Dầu diesel và dầu bôi trơn',
      nameEn: 'Diesel oil and lubricating oil',
      useVi: 'Nhiên liệu động cơ diesel, lò nung và chất bôi trơn',
      useEn: 'Diesel engines, furnaces, and lubricants',
      color: '#ea580c'
    },
    {
      level: 5,
      tempLabelVi: 'Mức 5 (Đáy tháp)',
      tempLabelEn: 'Level 5 (Base)',
      shortVi: 'Sáp, nhựa đường',
      shortEn: 'Wax, bitumen',
      nameVi: 'Sáp paraffin và nhựa đường',
      nameEn: 'Paraffin wax and bitumen',
      useVi: 'Sáp bóng, sáp dầu khoáng; bề mặt đường nhựa, giấy dầu lợp mái',
      useEn: 'Polishing wax; road paving and roofing felt',
      color: '#475569'
    }
  ];

  function fraction(temp) {
    var t = Number(temp);
    if (isNaN(t)) return FRACTIONS[0];
    if (t <= 5) return FRACTIONS[Math.max(1, Math.min(5, Math.round(t))) - 1];
    if (t < 50) return FRACTIONS[0];
    if (t < 150) return FRACTIONS[1];
    if (t < 250) return FRACTIONS[2];
    if (t < 350) return FRACTIONS[3];
    return FRACTIONS[4];
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  var NEED = 4;
  function b2(s) { return { vi: s, en: s }; }

  /* ---------- game 1: the tower ---------- */
  var CUTS = [30, 190, 270, 350];
  /** outlet 1 (top) … 5 (bottom) for a boiling point in °C */
  function outlet(boil) { return CUTS.filter(function (c) { return boil >= c; }).length + 1; }
  var PRODUCT = [null, { vi: 'khí hoá lỏng', en: 'LPG' }, { vi: 'xăng và naphtha', en: 'petrol and naphtha' }, { vi: 'dầu hoả', en: 'kerosene' }, { vi: 'dầu diesel', en: 'diesel' }, { vi: 'phần nặng, làm nhựa đường, sáp', en: 'the heavy part, for bitumen and wax' }];
  function door(n) { return { vi: 'Cửa ' + n, en: 'Outlet ' + n }; }
  function deg(n) { return { vi: String(n).replace('.', ',').replace('-', '−') + ' °C', en: String(n).replace('-', '−') + ' °C' }; }
  var TOWER = [
    { id: 't1', name: 'C₄H₁₀', boil: -0.5, picks: [1, 2, 5],
      why: { vi: 'Lên tới đỉnh tháp mà hơi vẫn chưa nguội tới mức hoá lỏng, nên chất này đi ra ở dạng khí.', en: 'Even at the top the vapour is not cold enough to turn liquid, so this substance leaves as a gas.' } },
    { id: 't2', name: 'C₁₇H₃₆', boil: 302, picks: [2, 5, 4],
      why: { vi: 'Từ 350 °C xuống 270 °C, hơi nguội qua mức 302 °C và hoá lỏng ở đoạn đó.', en: 'Between 350 °C and 270 °C the vapour cools past 302 °C and turns liquid there.' } },
    { id: 't3', name: 'C₇H₁₆', boil: 98, picks: [3, 1, 2],
      why: { vi: 'Ở chỗ 190 °C chất này vẫn là hơi. Lên cao hơn, nguội qua 98 °C thì mới hoá lỏng.', en: 'At 190 °C this substance is still vapour. Higher up it cools past 98 °C and turns liquid.' } },
    { id: 't4', name: 'C₂₂H₄₆', boil: 369, picks: [1, 5, 3],
      why: { vi: 'Đáy tháp khoảng 350 °C, chưa đủ nóng để chất này sôi. Nó ở thể lỏng và chảy xuống đáy.', en: 'The bottom is at about 350 °C, not hot enough to boil this substance. It stays liquid and runs down.' } },
    { id: 't5', name: 'C₁₂H₂₆', boil: 216, picks: [4, 3, 2],
      why: { vi: 'Mức 216 °C nằm giữa 270 °C và 190 °C, hơi hoá lỏng ở đoạn này.', en: '216 °C lies between 270 °C and 190 °C, and the vapour turns liquid in that part.' } },
    { id: 't6', out: 3, subs: [['C₁₃H₂₈', 235], ['C₅H₁₂', 36], ['C₁₈H₃₈', 316]],
      why: { vi: 'Cửa 3 nằm giữa hai mức 270 °C và 190 °C, nên chất sôi ở 235 °C ra đây. Chất sôi ở 36 °C bay lên cao hơn, chất sôi ở 316 °C ra thấp hơn.', en: 'Outlet 3 lies between 270 °C and 190 °C, so the one that boils at 235 °C leaves here. The one at 36 °C goes higher, the one at 316 °C leaves lower.' } }
  ];
  TOWER.forEach(function (c) {
    if (c.subs) {
      c.options = c.subs.map(function (s) { return b2(s[0] + ', ' + s[1] + ' °C'); });
      c.answer = c.subs.map(function (s) { return outlet(s[1]); }).indexOf(c.out);
      c.ask = { vi: 'Cửa 3 lấy ra dầu hoả. Chất nào dưới đây có trong đó? Số ghi bên cạnh là nhiệt độ sôi.', en: 'Outlet 3 gives kerosene. Which of these is in it? The number is the boiling point.' };
      c.name = 'Cửa 3';
    } else {
      c.out = outlet(c.boil); c.options = c.picks.map(door); c.answer = c.picks.indexOf(c.out);
      c.ask = { vi: c.name + ' sôi ở ' + deg(c.boil).vi + '. Hơi bay lên và nguội dần. Chất này ra ở cửa nào?', en: c.name + ' boils at ' + deg(c.boil).en + '. Its vapour rises and cools. Which outlet does it leave by?' };
    }
    c.full = { vi: door(c.out).vi + ' (' + PRODUCT[c.out].vi + '). ' + c.why.vi, en: door(c.out).en + ' (' + PRODUCT[c.out].en + '). ' + c.why.en };
  });

  /* ---------- game 2: a leak in a room; air has M of about 29 ---------- */
  var AIR = 29, WHERE = { up: { vi: 'Bay lên trần', en: 'Up to the ceiling' }, down: { vi: 'Chìm xuống sàn', en: 'Down to the floor' }, even: { vi: 'Lan khắp phòng', en: 'All over the room' } };
  function goes(M) { return M > AIR * 1.2 ? 'down' : M < AIR * 0.8 ? 'up' : 'even'; }
  var LEAK = [
    { id: 'g1', gas: 'C₄H₁₀', M: 58, vi: 'butane trong bình gas du lịch', en: 'butane from a camping gas can', picks: ['up', 'down', 'even'],
      why: { vi: '58 lớn gấp đôi 29. Butane dồn vào chỗ thấp như gầm tủ, cống thoát nước.', en: '58 is twice 29. Butane gathers in low places such as under cupboards or in drains.' } },
    { id: 'g2', gas: 'CH₄', M: 16, vi: 'methane trong khí thiên nhiên', en: 'methane from natural gas', picks: ['up', 'even', 'down'],
      why: { vi: '16 nhỏ hơn 29, methane nhẹ hơn không khí.', en: '16 is less than 29, so methane is lighter than air.' } },
    { id: 'g3', gas: 'CO', M: 28, vi: 'CO đã nguội trong phòng kín', en: 'cooled CO in a closed room', picks: ['even', 'down', 'up'],
      why: { vi: '28 gần bằng 29, CO trộn đều với không khí. Nằm thấp hay đứng cao đều hít phải.', en: '28 is close to 29, so CO mixes with the air. You breathe it whether you lie down or stand.' } },
    { id: 'g4', gas: 'C₇H₁₆', M: 100, vi: 'hơi heptane, một chất trong xăng', en: 'vapour of heptane, part of petrol', picks: ['up', 'even', 'down'],
      why: { vi: 'Hơi này nặng hơn không khí hơn ba lần. Nó bò sát đất, tới chỗ có lửa thì bén ngay dù can xăng ở xa.', en: 'This vapour is over three times heavier than air. It creeps along the ground and can reach a flame far from the can.' } },
    { id: 'g5', gas: 'H₂', M: 2, vi: 'hydrogen, nhiên liệu của xe chạy pin nhiên liệu', en: 'hydrogen, the fuel of fuel-cell cars', picks: ['down', 'even', 'up'],
      why: { vi: '2 nhỏ hơn 29 rất nhiều. Hydrogen là khí nhẹ nhất, bay lên rất nhanh.', en: '2 is far below 29. Hydrogen is the lightest gas and rises very fast.' } },
    { id: 'g6', gas: 'C₂H₄', M: 28, vi: 'ethylene trong kho ủ chín hoa quả', en: 'ethylene in a fruit ripening store', picks: ['up', 'even', 'down'],
      why: { vi: '28 gần bằng 29 nên ethylene trộn đều với không khí.', en: '28 is close to 29, so ethylene mixes evenly with the air.' } }
  ];
  LEAK.forEach(function (c) {
    c.name = c.gas; c.out = goes(c.M); c.options = c.picks.map(function (k) { return WHERE[k]; }); c.answer = c.picks.indexOf(c.out);
    c.ask = { vi: 'Khí thoát ra là ' + c.vi + ', ' + c.gas + ' có M = ' + c.M + '. Phòng lặng gió, không khí có M khoảng 29. Lúc đầu khí này đi đâu?', en: 'The gas is ' + c.en + '; ' + c.gas + ' has M = ' + c.M + '. The air is still, with M of about 29. Where does the gas go at first?' };
    c.full = { vi: WHERE[c.out].vi + '. ' + c.why.vi, en: WHERE[c.out].en + '. ' + c.why.en };
  });

  /* ---------- pictures ---------- */
  var INK = '#0f172a', GREY = '#334155', RED = '#b91c1c', AMBER = '#92400e';
  function text(x, y, vi, en, fill, size) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK }); }
  var ZONE = ['#e0f2fe', '#dcfce7', '#fef9c3', '#ffedd5', '#fecaca'], TOP = 20, STEP = 50;
  function drawTower(c, open) {
    var s = '<rect width="400" height="290" rx="16" fill="#f8fafc"/>', i, y;
    for (i = 0; i < 5; i++) {
      y = TOP + STEP * i;
      var hit = i + 1 === c.out && (open || c.subs);
      s += '<rect x="130" y="' + y + '" width="130" height="' + STEP + '" fill="' + ZONE[i] + '" stroke="' + GREY + '" stroke-width="2"/>' +
        '<path d="M260,' + (y + 25) + ' H296" fill="none" stroke="' + GREY + '" stroke-width="4"/>' +
        '<rect class="door' + (hit ? ' hit' : '') + '" x="298" y="' + (y + 6) + '" width="44" height="38" rx="8" fill="' + (hit ? '#fde68a' : '#ffffff') + '" stroke="' + (hit ? '#92400e' : GREY) + '" stroke-width="' + (hit ? 5 : 2) + '"/>' + text(320, y + 33, String(i + 1), String(i + 1));
      if (i) s += text(70, y + 8, CUTS[i - 1] + ' °C', CUTS[i - 1] + ' °C', RED);
    }
    if (open && !c.subs) for (i = 0; i < 6; i++) s += '<circle class="drop" cx="' + (150 + 18 * i) + '" cy="' + (TOP + STEP * (c.out - 1) + 25 + (i % 2 ? 7 : -7)) + '" r="6" fill="#57534e"/>';
    if (open && c.subs) s += text(195, TOP + STEP * 2 + 33, c.subs[c.answer][0], c.subs[c.answer][0]);
    if (!open) s += text(371, TOP + STEP * 2 + 34, '?', '?', AMBER, 28);   // beside the outlets, so it points at none of them
    return s;
  }
  function drawRoom(c, open) {
    var s = '<rect width="400" height="230" rx="16" fill="#f8fafc"/><rect x="60" y="18" width="280" height="194" rx="4" fill="#ffffff" stroke="' + GREY + '" stroke-width="4"/>', r, i;
    if (!open) return s + text(200, 88, c.gas, c.gas, INK, 24) + text(200, 142, '?', '?', AMBER, 32);
    var rows = c.out === 'up' ? [34, 50, 66] : c.out === 'down' ? [164, 180, 196] : [40, 115, 190], step = c.out === 'even' ? 40 : 28;
    for (r = 0; r < 3; r++) for (i = 0; i * step < 244; i++) s += '<circle class="gas" cx="' + (78 + i * step + (r % 2) * 10) + '" cy="' + rows[r] + '" r="6" fill="#fdba74" stroke="' + GREY + '" stroke-width="1.5"/>';
    return s + text(200, c.out === 'even' ? 86 : 122, c.gas, c.gas, INK, 24);
  }

  var GAMES = {
    tower: { task: 'c9fu-t1', list: TOWER, height: 290, draw: drawTower, tab: { vi: 'Tháp chưng cất', en: 'Distillation tower' },
      alt: { vi: 'Tháp chưng cất có năm cửa, mát ở trên, nóng ở dưới; đoán xong mới hiện chỗ chất hoá lỏng', en: 'A distillation tower with five outlets, cool at the top and hot below; the place where the substance turns liquid shows after the guess' } },
    leak: { task: 'c9fu-t2', list: LEAK, height: 230, draw: drawRoom, tab: { vi: 'Khí rò', en: 'Leaking gas' },
      alt: { vi: 'Một căn phòng nhìn ngang; đoán xong mới hiện chỗ khí đọng lại', en: 'A room seen from the side; where the gas gathers shows after the guess' } }
  };
  var model = { fractions: FRACTIONS, fraction: fraction, marks: marks, NEED: NEED, CUTS: CUTS, outlet: outlet, goes: goes, TOWER: TOWER, LEAK: LEAK };

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-fuels-w', '.c9fu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9fu .wk-seg button{min-height:46px;min-width:48px}.c9fu .wk-group{margin-top:.6rem}');
    var wrap = h('div.c9fu', null, []), redraw = [], mode = 'tower';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }, []) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['tower', 'leak'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: false, note: null }, book = marks(g.list.map(function (c) { return c.id; })), was = '';
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      function now() { return g.list[st.at]; }
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': key + '-ask' }, []), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': key + '-msg' }, []);
      g.panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', { vi: 'Chọn câu', en: 'Pick a case' }, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = book.ok[c.id] ? 'ok' : book.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: { vi: (c.subs ? 'Cửa 3' : c.name) + t, en: (c.subs ? 'Outlet 3' : c.name) + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = false;
          if (book.ok[now().id]) { st.seen = true; st.note = now().full; }
          if (book.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: now().options[i] }; }, function (i) {
          var c = now(), right = i === c.answer, res, tail;
          if (book.lock[c.id]) { st.note = WAIT; return; }
          if (book.ok[c.id]) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = book.guess(c.id, right); st.pick = i; st.seen = true;
          tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + c.full.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + c.full.en + tail.en };
          if (book.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(g.panel);
      redraw.push(function () {
        var c = now();
        g.panel.hidden = mode !== key;
        if (was !== c.id) { was = c.id; clear(ask).appendChild(bi(c.ask)); }
        pic.innerHTML = g.draw(c, st.seen);
        clear(msg).appendChild(bi(st.note || { vi: 'Con chọn một ô để đoán. Đã đúng ' + book.count() + ' câu, cần ' + NEED + ' câu.', en: 'Press a box to guess. Right so far: ' + book.count() + ', you need ' + NEED + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
  }

  mount.model = model;
  KL.registerWidget('c9-fuels/distillation-tower', mount);
})(typeof window !== 'undefined' ? window : globalThis);
