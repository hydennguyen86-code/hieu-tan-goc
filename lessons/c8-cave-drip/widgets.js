/* Widget: c8-cave-drip/lab — Phòng thử nhũ đá trong hang / Cave stalactite lab
 * Hai trò chơi đoán trước:
 * 1. "Đá bám nhiều hay ít?" (6 ca, 3 chọn: 0 ít hơn 10 g, 1 gần như vẫn thế, 2 nhiều hơn 10 g, dãy [2, 0, 0, 1, 1, 2])
 * 2. "Chất nào đây?" (6 ca, 3 chọn A = CaCO₃, B = CO₂, C = Ca(HCO₃)₂, dãy [0, 2, 2, 1, 1, 0])
 * NEED = 4. Helpers exposed on mount.model.draw and reused by lesson.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    ROCK = '#78716c', ROCK_LT = '#d6d3d1', STONE = '#fef3c7', STONE_DK = '#b45309',
    DROP = '#2563eb', SOIL = '#a16207', GRASS = '#16a34a', CO2 = '#ea580c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mm|cm|m³|lít|mol|năm|ngày|phút|câu|lần|giọt|khách|lượt|viên|tấm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|mm|cm|m³|L|mol|years?|days?|min|cases?|times?|drops?|guests?|groups?|pieces?|panes?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (rx || 0) +
      '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  function stalactite(cx, yTop, w, h) {
    return path('M' + (cx - w / 2) + ',' + yTop + ' L' + (cx + w / 2) + ',' + yTop +
      ' L' + cx + ',' + (yTop + h) + ' Z', STONE_DK, 1.8, STONE);
  }
  function stalagmite(cx, yBot, w, h) {
    return path('M' + (cx - w / 2) + ',' + yBot + ' Q' + cx + ',' + (yBot - h * 1.4) + ' ' +
      (cx + w / 2) + ',' + yBot + ' Z', STONE_DK, 1.8, STONE);
  }
  function drop(cx, cy, r, dissolved) {
    var rr = r || 7;
    var s = path('M' + cx + ',' + (cy - rr * 1.5) + ' Q' + (cx + rr) + ',' + cy + ' ' + cx + ',' + (cy + rr) +
      ' Q' + (cx - rr) + ',' + cy + ' ' + cx + ',' + (cy - rr * 1.5) + ' Z', DROP, 1.6, '#93c5fd');
    if (dissolved) {
      s += dot(cx - rr * 0.25, cy + rr * 0.1, 1.6, '#ffffff') +
        dot(cx + rr * 0.28, cy + rr * 0.25, 1.6, '#ffffff');
    }
    return s;
  }

  var GROW_OPTS = [
    q('Ít hơn 10 g', 'Less than 10 g'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 10 g', 'More than 10 g')
  ];
  var GROW_RES = [
    q('ít hơn 10 g', 'less than 10 g'),
    q('gần như vẫn thế', 'about the same'),
    q('nhiều hơn 10 g', 'more than 10 g')
  ];

  var GROW_CASES = [
    { id: 'morecal', game: 'grow', answer: 2, opts: GROW_OPTS,
      tag: q('nước mang nhiều đá tan', 'more dissolved limestone'),
      ask: q('Giả sử khối nhũ mẫu mỗi năm bám thêm 10 g đá. Nếu giọt nước mang theo nhiều đá vôi tan hơn thì sao?',
        'Suppose the model stalactite adds 10 g of stone yearly. If water drops carry more dissolved limestone, what happens?'),
      why: q('Giả sử bám vượt 10 g: mỗi giọt chứa nhiều chất tan hơn nên tách ra nhiều đá hơn.',
        'Suppose it adds over 10 g: each drop carries more dissolved stone to leave behind.') },
    { id: 'dryyear', game: 'grow', answer: 0, opts: GROW_OPTS,
      tag: q('cả năm mưa rất ít', 'very dry year, few drops'),
      ask: q('Giả sử khối nhũ mẫu mỗi năm bám thêm 10 g đá. Nếu cả năm mưa rất ít nên số giọt giảm hẳn thì sao?',
        'Suppose the model adds 10 g yearly. If a very dry year brings far fewer drops, what happens?'),
      why: q('Giả sử giảm dưới 10 g: ít nước nhỏ xuống thì tổng lượng đá mang tới đầu nhũ ít đi.',
        'Suppose it drops under 10 g: fewer drips bring less dissolved stone to the tip.') },
    { id: 'nonlime', game: 'grow', answer: 0, opts: GROW_OPTS,
      tag: q('trần không phải đá vôi', 'rock not limestone'),
      ask: q('Giả sử khối nhũ mẫu mỗi năm bám thêm 10 g đá. Nếu lớp đá phía trên không phải đá vôi thì sao?',
        'Suppose the model adds 10 g yearly. If the rock layer above is not limestone, what happens?'),
      why: q('Giả sử giảm dưới 10 g: không có CaCO₃ để hoà tan nên nước tới trần gần như không để lại đá.',
        'Suppose it drops under 10 g: with no CaCO₃ to dissolve, drips leave almost no stone.') },
    { id: 'sign', game: 'grow', answer: 1, opts: GROW_OPTS,
      tag: q('đổi tấm bảng tên hang', 'swap the cave name sign'),
      ask: q('Giả sử khối nhũ mẫu mỗi năm bám thêm 10 g đá. Nếu ngoài cửa hang đổi tấm bảng tên mới thì sao?',
        'Suppose the model adds 10 g yearly. If the name sign outside the cave entrance is swapped, what happens?'),
      why: q('Vẫn khoảng 10 g: tấm bảng ngoài cửa không đổi lượng nước hay đá vôi tan trong giọt.',
        'Still about 10 g: an entrance sign does not change water drips or dissolved stone.') },
    { id: 'notebook', game: 'grow', answer: 1, opts: GROW_OPTS,
      tag: q('đổi cuốn sổ ghi chép', 'swap the tally notebook'),
      ask: q('Giả sử khối nhũ mẫu mỗi năm bám thêm 10 g đá. Nếu người đo đổi sang cuốn sổ ghi màu khác thì sao?',
        'Suppose the model adds 10 g yearly. If the observer switches to another notebook colour, what happens?'),
      why: q('Vẫn khoảng 10 g: cuốn sổ ghi chép không tác động vào phản ứng tạo đá trên trần hang.',
        'Still about 10 g: changing a notebook does not affect stone deposition on the ceiling.') },
    { id: 'crack', game: 'grow', answer: 2, opts: GROW_OPTS,
      tag: q('thêm khe nước tới nhũ', 'extra crack feeds water'),
      ask: q('Giả sử khối nhũ mẫu mỗi năm bám thêm 10 g đá. Nếu có thêm một khe nứt đưa nước giàu đá tan tới đúng khối nhũ đó thì sao?',
        'Suppose the model adds 10 g yearly. If another crack feeds limestone-rich water to that same stalactite, what happens?'),
      why: q('Giả sử bám vượt 10 g: thêm nguồn nước mang đá tan làm nhiều vòng đá mỏng bám thêm hơn.',
        'Suppose it adds over 10 g: extra mineral-rich water builds more thin stone rings.') }
  ];

  var CHEM_OPTS = [
    q('A. CaCO₃', 'A. CaCO₃'),
    q('B. CO₂', 'B. CO₂'),
    q('C. Ca(HCO₃)₂', 'C. Ca(HCO₃)₂')
  ];

  var CHEM_CASES = [
    { id: 'solid', game: 'chem', answer: 0, opts: CHEM_OPTS,
      tag: q('nhũ đá cứng trên trần', 'hard stalactite on top'),
      resTag: q('A. CaCO₃ (đá không tan)', 'A. CaCO₃ (solid stone)'),
      ask: q('Chất rắn không tan làm nên khối nhũ đá và măng đá cứng trong hang là chất nào?',
        'Which insoluble solid builds the hard stalactites and stalagmites in a cave?'),
      why: q('Nhũ đá và măng đá chủ yếu là muối CaCO₃ rắn, không tan trong nước tinh khiết.',
        'Stalactites and stalagmites are mainly solid CaCO₃, insoluble in pure water.') },
    { id: 'indrop', game: 'chem', answer: 2, opts: CHEM_OPTS,
      tag: q('tan trong giọt trong veo', 'dissolved in clear drop'),
      resTag: q('C. Ca(HCO₃)₂ (tan)', 'C. Ca(HCO₃)₂ (soluble)'),
      ask: q('Chất nào đang tan hẳn bên trong giọt nước trong veo treo ở trần hang?',
        'Which substance is fully dissolved inside the clear water drop on the cave ceiling?'),
      why: q('Muối Ca(HCO₃)₂ tan hẳn trong nước nên giọt nước nhìn vẫn trong veo.',
        'Ca(HCO₃)₂ dissolves completely, leaving the hanging water drop crystal clear.') },
    { id: 'formed', game: 'chem', answer: 2, opts: CHEM_OPTS,
      tag: q('nước + CO₂ gặp đá vôi', 'CO₂ water meets limestone'),
      resTag: q('C. Ca(HCO₃)₂ sinh ra', 'C. Ca(HCO₃)₂ formed'),
      ask: q('Khi nước có nhiều CO₂ đi qua khe đá vôi thì sinh ra chất muối tan nào?',
        'When CO₂-rich water passes through limestone cracks, which soluble salt forms?'),
      why: q('Theo phản ứng CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂, chất muối tan tạo thành là Ca(HCO₃)₂.',
        'In CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂, the soluble salt formed is Ca(HCO₃)₂.') },
    { id: 'soilgas', game: 'chem', answer: 1, opts: CHEM_OPTS,
      tag: q('khí lấy thêm từ lớp đất', 'gas picked up from soil'),
      resTag: q('B. CO₂ từ rễ, lá mục', 'B. CO₂ from soil'),
      ask: q('Khi nước mưa ngấm qua lớp đất có rễ cây và lá mục, nước lấy thêm khí nào?',
        'As rainwater seeps through soil with roots and decaying leaves, which gas does it pick up?'),
      why: q('Rễ cây và lá mục trong đất sinh nhiều khí CO₂ để nước mưa hoà tan thêm.',
        'Plant roots and decaying leaves in soil release CO₂ that dissolves into rainwater.') },
    { id: 'escape', game: 'chem', answer: 1, opts: CHEM_OPTS,
      tag: q('khí bay khỏi giọt nước', 'gas leaving ceiling drop'),
      resTag: q('B. CO₂ thoát ra ngoài', 'B. CO₂ escapes out'),
      ask: q('Khi giọt nước tới trần hang gặp không khí, khí nào thoát khỏi giọt nước trước?',
        'When the water drop reaches cave air on the ceiling, which gas escapes first?'),
      why: q('Khí CO₂ thoát khỏi giọt nước vào không khí hang, khiến phần muối tan tách thành đá.',
        'CO₂ gas escapes into cave air, causing the dissolved salt to turn back into solid stone.') },
    { id: 'ring', game: 'chem', answer: 0, opts: CHEM_OPTS,
      tag: q('vòng đá ở đầu giọt', 'thin stone ring at tip'),
      resTag: q('A. CaCO₃ bám lại', 'A. CaCO₃ left behind'),
      ask: q('Chất không tan nào bám lại thành vòng mỏng quanh đầu giọt nước sau khi CO₂ bay đi?',
        'Which insoluble substance stays behind as a thin ring at the drop tip after CO₂ leaves?'),
      why: q('Khi CO₂ thoát ra, Ca(HCO₃)₂ biến lại thành CaCO₃ không tan bám thành vòng đá mỏng.',
        'Once CO₂ escapes, Ca(HCO₃)₂ turns back into insoluble CaCO₃ forming a thin stone ring.') }
  ];

  var GAMES = [
    {
      id: 'grow', task: 'c8nd-t1',
      name: q('Đá bám nhiều hay ít?', 'More stone deposited or less?'),
      rule: q('Mỗi ca đổi đúng một thứ so với khối nhũ mẫu giả sử mỗi năm bám thêm 10 g đá. Đoán lượng đá bám đổi thế nào.',
        'Each case changes one thing from a supposed stalactite adding 10 g of stone yearly. Predict how deposition changes.'),
      cases: GROW_CASES
    },
    {
      id: 'chem', task: 'c8nd-t2',
      name: q('Chất nào đây?', 'Which substance is this?'),
      rule: q('Đọc mô tả chất trong hành trình giọt nước hang đá rồi chọn A = CaCO₃, B = CO₂ hay C = Ca(HCO₃)₂.',
        'Read the clue from the cave-drop journey and pick A = CaCO₃, B = CO₂ or C = Ca(HCO₃)₂.'),
      cases: CHEM_CASES
    }
  ];

  var NEED = 4;

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'grow') {
      s += rect(18, 22, 286, 36, ROCK_LT, ROCK, 2, 6);
      s += stalactite(156, 58, 34, 62);
      if (c.id === 'morecal') {
        s += drop(156, 138, 11, true) + dot(152, 138, 2, '#ffffff') + dot(160, 141, 2, '#ffffff') + dot(156, 144, 2, '#ffffff');
      } else if (c.id === 'dryyear') {
        s += dot(64, 40, 10, '#fde047', AMBER, 1.8) + drop(156, 134, 5, false);
      } else if (c.id === 'nonlime') {
        s += rect(18, 22, 286, 36, '#94a3b8', LINE, 2, 6) + path('M40,40 H280', LINE, 1.6, 'none', ' stroke-dasharray="8 6"') + drop(156, 136, 8, false);
      } else if (c.id === 'sign') {
        s += drop(156, 136, 8, true) + rect(224, 96, 62, 34, '#fef08a', INK, 2, 4) + path('M255,130 V172', INK, 3);
      } else if (c.id === 'notebook') {
        s += drop(156, 136, 8, true) + rect(226, 98, 44, 56, '#bfdbfe', BLUE, 2, 4) + path('M236,114 H260 M236,126 H260 M236,138 H254', LINE, 1.8);
      } else {
        s += path('M124,22 L152,58 M188,22 L160,58', DROP, 2.8) + drop(156, 136, 9, true) + drop(156, 162, 7, true);
      }
      if (!done) {
        s += KL.svg.t(352, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 222, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var col = c.answer === 2 ? GREEN : c.answer === 1 ? BLUE : RED;
        var bg = c.answer === 2 ? '#dcfce7' : c.answer === 1 ? '#dbeafe' : '#fee2e2';
        s += '<g class="found" data-ans="' + c.answer + '">' +
          rect(322, 84, 60, 58, bg, col, 2.5, 10) +
          (c.answer === 2 ? KL.svg.arrow(352, 130, 352, 96, GREEN, 4.5) :
            c.answer === 1 ? path('M337,108 H367 M337,118 H367', BLUE, 4) :
            KL.svg.arrow(352, 96, 352, 130, RED, 4.5)) +
          '</g>';
        s += KL.svg.t(200, 222, GROW_RES[c.answer].vi, GROW_RES[c.answer].en, { size: 22, weight: 800, fill: col });
      }
      return s;
    }

    if (c.id === 'solid') {
      s += rect(22, 26, 276, 30, ROCK_LT, ROCK, 2, 6) + stalactite(156, 56, 42, 86) + rect(130, 56, 52, 90, 'none', AMBER, 2.5, 8);
    } else if (c.id === 'indrop') {
      s += rect(22, 26, 276, 26, ROCK_LT, ROCK, 2, 6) + stalactite(156, 52, 30, 44) + drop(156, 126, 20, true);
    } else if (c.id === 'formed') {
      s += rect(22, 46, 276, 76, ROCK_LT, ROCK, 2, 6) + path('M156,46 L142,84 L166,122', DROP, 4) +
        dot(148, 72, 4, CO2) + dot(158, 96, 3, '#ffffff');
    } else if (c.id === 'soilgas') {
      s += rect(22, 54, 276, 44, SOIL, '#78350f', 2, 6) +
        path('M60,54 L56,34 M90,54 L94,32 M130,54 L126,34 M190,54 L194,34 M230,54 L226,34', GRASS, 2.5) +
        dot(106, 76, 5, CO2) + dot(154, 72, 5, CO2) + dot(204, 78, 5, CO2) + drop(154, 130, 9, false);
    } else if (c.id === 'escape') {
      s += rect(22, 26, 276, 26, ROCK_LT, ROCK, 2, 6) + stalactite(156, 52, 28, 44) + drop(156, 118, 14, true) +
        dot(190, 102, 5, CO2) + dot(212, 86, 5, CO2) + dot(120, 98, 5, CO2) + KL.svg.arrow(176, 114, 206, 92, CO2, 2.5);
    } else {
      s += rect(22, 26, 276, 26, ROCK_LT, ROCK, 2, 6) + stalactite(156, 52, 34, 62) +
        oval(156, 114, 12, 5, STONE, STONE_DK, 2.4) + drop(156, 134, 10, false);
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 222, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 222, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-cave-drip-w', '.c8nd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8nd .wk-seg{flex-wrap:wrap}.c8nd .wk-seg button{min-height:46px;min-width:48px}.c8nd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8nd'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình nhũ đá giả sử hoặc chặng phản ứng trong hang cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed stalactite or cave-reaction picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, oval: oval, stalactite: stalactite, stalagmite: stalagmite, drop: drop }
  };
  KL.registerWidget('c8-cave-drip/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
