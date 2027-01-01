/* Widget for c8-dark-pot: (1) change one thing from an assumed aluminium pot
 * (boiling tap water 30 min -> darkening level 5 of 10) and predict less dark, about the same,
 * or darker; (2) identify the substance as A (aluminium), B (aluminium oxide), or C (acid).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [1, 0, 0, 2, 2, 1]. Game 2 answer sequence: [0, 2, 2, 1, 1, 0]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|g|L|°C|%|phút|bữa|nồi|miếng|tuần|lần|câu|mol|g\/mol)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|g|L|°C|%|min|minutes?|days?|pots?|pieces?|weeks?|times?|cases?|mol|g\/mol)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG string drawing helpers ---------- */
  var INK = '#0f172a', BLUE = '#2563eb', POT_FILL = '#e2e8f0', POT_STROKE = '#475569',
    DARK_BAND = '#475569', WATER = '#bae6fd', SOUP = '#fed7aa', STEAM = '#94a3b8',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) +
      '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }

  /* Vẽ nồi nhôm hình thang lớn màu xám sáng có hai quai; liquid: 'water'|'soup'|'none'; dark: true vẽ dải xám đậm trong lòng nồi; steam: true vẽ nét cong xám */
  function pot(cx, y, w, h, opts) {
    var o = opts || {};
    var x0 = cx - Math.round(w / 2), x1 = cx + Math.round(w / 2);
    var botIn = Math.round(w * 0.08);
    var s = '';
    if (o.steam) {
      s += path('M' + (cx - 18) + ',' + (y - 6) + ' Q' + (cx - 24) + ',' + (y - 18) + ' ' + (cx - 16) + ',' + (y - 28), STEAM, 2.2) +
        path('M' + cx + ',' + (y - 6) + ' Q' + (cx + 6) + ',' + (y - 18) + ' ' + cx + ',' + (y - 30), STEAM, 2.2) +
        path('M' + (cx + 18) + ',' + (y - 6) + ' Q' + (cx + 12) + ',' + (y - 18) + ' ' + (cx + 20) + ',' + (y - 28), STEAM, 2.2);
    }
    /* Hai quai nồi */
    s += path('M' + x0 + ',' + (y + 12) + ' Q' + (x0 - 16) + ',' + (y + 16) + ' ' + (x0 + 2) + ',' + (y + 26), POT_STROKE, 3) +
      path('M' + x1 + ',' + (y + 12) + ' Q' + (x1 + 16) + ',' + (y + 16) + ' ' + (x1 - 2) + ',' + (y + 26), POT_STROKE, 3);
    /* Thân nồi hình thang màu xám sáng */
    s += path('M' + x0 + ',' + y + ' L' + (x0 + botIn) + ',' + (y + h) + ' L' + (x1 - botIn) + ',' + (y + h) + ' L' + x1 + ',' + y + ' Z', POT_STROKE, 2.2, o.bodyFill || POT_FILL);
    /* Chất lỏng hoặc dải sậm trong lòng nồi */
    var ly = y + Math.round(h * 0.36);
    var lx0 = x0 + Math.round(botIn * 0.4) + 4, lx1 = x1 - Math.round(botIn * 0.4) - 4;
    if (o.dark) {
      s += path('M' + lx0 + ',' + ly + ' L' + (x0 + botIn + 4) + ',' + (y + h - 4) + ' L' + (x1 - botIn - 4) + ',' + (y + h - 4) + ' L' + lx1 + ',' + ly + ' Z', DARK_BAND, 1.5, DARK_BAND);
    }
    if (o.liquid === 'water') {
      s += path('M' + lx0 + ',' + ly + ' L' + (x0 + botIn + 4) + ',' + (y + h - 4) + ' L' + (x1 - botIn - 4) + ',' + (y + h - 4) + ' L' + lx1 + ',' + ly + ' Z', '#38bdf8', 1.4, WATER);
    } else if (o.liquid === 'soup') {
      s += path('M' + lx0 + ',' + ly + ' L' + (x0 + botIn + 4) + ',' + (y + h - 4) + ' L' + (x1 - botIn - 4) + ',' + (y + h - 4) + ' L' + lx1 + ',' + ly + ' Z', AMBER, 1.4, SOUP);
    }
    /* Nắp nồi nếu có */
    if (o.lidCol) {
      s += rect(x0 - 4, y - 9, w + 8, 9, o.lidCol, POT_STROKE, 1.8, 4) +
        rect(cx - 10, y - 16, 20, 7, o.lidCol, POT_STROKE, 1.6, 3);
    }
    return s;
  }

  /* ---------- Game 1: Lòng nồi sậm hay sáng hơn? [1, 0, 0, 2, 2, 1] ---------- */
  var DARK_OPTS = [
    q('Ít sậm hơn mức 5', 'Less dark than level 5'),
    q('Gần như vẫn thế', 'About the same'),
    q('Sậm hơn mức 5', 'Darker than level 5')
  ];
  var DARK_RES = [
    q('ít sậm hơn mức 5', 'less dark than level 5'),
    q('gần như vẫn thế', 'about the same'),
    q('sậm hơn mức 5', 'darker than level 5')
  ];
  var DARK = [
    {
      id: 's1', game: 'dark', kind: 'lid', answer: 1, opts: DARK_OPTS,
      tag: q('thay nắp nồi màu khác', 'swap to another lid colour'),
      ask: q('So với nồi mẫu giả sử đun nước máy 30 phút (sậm mức 5), chỉ thay cái nắp nồi màu khác. Lòng nồi sậm thế nào?',
        'Compared with the assumed pot boiled 30 min in tap water (level 5), only the lid colour is swapped. How dark is the inside?'),
      why: q('Giả sử vẫn ~mức 5: màu cái nắp không làm đổi nước hay lớp phủ trong lòng nồi.',
        'Supposed ~level 5: the lid colour does not change the water or the pot lining.')
    },
    {
      id: 's2', game: 'dark', kind: 'short', answer: 0, opts: DARK_OPTS,
      tag: q('chỉ đun 10 phút', 'boil only 10 min'),
      ask: q('So với nồi mẫu giả sử đun nước máy 30 phút (sậm mức 5), lần này chỉ đun nước máy 10 phút. Lòng nồi sậm thế nào?',
        'Compared with the assumed pot boiled 30 min (level 5), this time it boils for only 10 min. How dark is the inside?'),
      why: q('Giả sử còn ~mức 2: đun ngắn hơn nên lớp phủ mới dày lên ít hơn.',
        'Supposed ~level 2: shorter boiling builds a thinner darkened layer.')
    },
    {
      id: 's3', game: 'dark', kind: 'lime', answer: 0, opts: DARK_OPTS,
      tag: q('vắt nửa trái chanh vô nước', 'squeeze half a lime in'),
      ask: q('So với nồi mẫu giả sử đun nước máy 30 phút (sậm mức 5), nước đun có vắt thêm nửa trái chanh. Lòng nồi sậm thế nào?',
        'Compared with the assumed pot boiled 30 min (level 5), half a lime is squeezed into the water. How dark is the inside?'),
      why: q('Giả sử còn ~mức 1: acid trong chanh tác dụng với lớp oxide, giữ lòng nồi sáng.',
        'Supposed ~level 1: acid in lime reacts with the oxide layer, keeping the pot bright.')
    },
    {
      id: 's4', game: 'dark', kind: 'long', answer: 2, opts: DARK_OPTS,
      tag: q('đun tới 60 phút', 'boil up to 60 min'),
      ask: q('So với nồi mẫu giả sử đun nước máy 30 phút (sậm mức 5), lần này đun nước máy tới 60 phút. Lòng nồi sậm thế nào?',
        'Compared with the assumed pot boiled 30 min (level 5), this time it boils for 60 min. How dark is the inside?'),
      why: q('Giả sử lên ~mức 8: đun lâu hơn nên lớp phủ dày lên và bám thêm chất khoáng.',
        'Supposed ~level 8: longer boiling thickens the layer and adds more mineral deposits.')
    },
    {
      id: 's5', game: 'dark', kind: 'repeat', answer: 2, opts: DARK_OPTS,
      tag: q('đun liền 5 bữa', 'boil 5 days in a row'),
      ask: q('So với nồi mẫu giả sử đun nước máy 30 phút (sậm mức 5), nồi đó được đun nước máy liền 5 bữa. Lòng nồi sậm thế nào?',
        'Compared with the assumed pot boiled 30 min (level 5), tap water is boiled in it 5 days in a row. How dark is the inside?'),
      why: q('Giả sử lên ~mức 9: đun lặp lại nhiều bữa làm lớp sậm dày và đậm dần.',
        'Supposed ~level 9: repeated boiling over days makes the dark layer thicker and deeper.')
    },
    {
      id: 's6', game: 'dark', kind: 'ladle', answer: 1, opts: DARK_OPTS,
      tag: q('đổi cái vá múc canh', 'swap the soup ladle'),
      ask: q('So với nồi mẫu giả sử đun nước máy 30 phút (sậm mức 5), người nấu chỉ đổi cái vá múc canh. Lòng nồi sậm thế nào?',
        'Compared with the assumed pot boiled 30 min (level 5), the cook only swaps the soup ladle. How dark is the inside?'),
      why: q('Giả sử vẫn ~mức 5: đổi cái vá múc canh không đổi nước hay thời gian đun.',
        'Supposed ~level 5: changing the ladle does not alter the water or boiling time.')
    }
  ];

  /* ---------- Game 2: Chất nào đây? [0, 2, 2, 1, 1, 0] ---------- */
  var SUB_OPTS = [
    q('A. Nhôm', 'A. Aluminium'),
    q('B. Aluminium oxide', 'B. Aluminium oxide'),
    q('C. Acid', 'C. Acid')
  ];
  var SUB = [
    {
      id: 'd1', game: 'sub', kind: 'metal', answer: 0, opts: SUB_OPTS,
      tag: q('kim loại làm thân nồi', 'metal of pot body'),
      resTag: q('A. nhôm', 'A. aluminium'),
      ask: q('Kim loại màu trắng bạc dùng để gò thành thân cái nồi. Đây là chất nào?',
        'The silvery-white metal shaped into the body of the pot. Which substance is this?'),
      why: q('Thân nồi làm bằng kim loại nhôm.',
        'The pot body is made of aluminium metal.')
    },
    {
      id: 'd2', game: 'sub', kind: 'tamarind', answer: 2, opts: SUB_OPTS,
      tag: q('có trong nước me, chanh', 'in tamarind and lime'),
      resTag: q('C. chất acid', 'C. acid'),
      ask: q('Nhóm chất tạo vị chua có sẵn trong nước me và nước chanh. Đây là chất nào?',
        'The group of sour substances found in tamarind and lime juice. Which substance is this?'),
      why: q('Nước me và nước chanh chứa acid.',
        'Tamarind and lime juice contain acid.')
    },
    {
      id: 'd3', game: 'sub', kind: 'litmus', answer: 2, opts: SUB_OPTS,
      tag: q('làm quỳ tím hoá đỏ', 'turns litmus paper red'),
      resTag: q('C. chất acid', 'C. acid'),
      ask: q('Dung dịch nhúng giấy quỳ tím vào thì giấy chuyển sang màu đỏ. Đây là chất nào?',
        'A solution that turns purple litmus paper red when dipped. Which substance is this?'),
      why: q('Dung dịch acid làm giấy quỳ tím chuyển sang màu đỏ.',
        'Acid solutions turn purple litmus paper red.')
    },
    {
      id: 'd4', game: 'sub', kind: 'film', answer: 1, opts: SUB_OPTS,
      tag: q('lớp mỏng có sẵn trên nồi', 'thin film on pot surface'),
      resTag: q('B. lớp aluminium oxide', 'B. aluminium oxide'),
      ask: q('Lớp mỏng trong suốt lúc nào cũng phủ sẵn trên mặt cái nồi nhôm. Đây là chất nào?',
        'The thin clear layer always covering the surface of an aluminium pot. Which substance is this?'),
      why: q('Mặt nhôm luôn có sẵn lớp mỏng aluminium oxide.',
        'Aluminium surfaces always carry a thin layer of aluminium oxide.')
    },
    {
      id: 'd5', game: 'sub', kind: 'formula', answer: 1, opts: SUB_OPTS,
      tag: q('có công thức Al₂O₃', 'has formula Al₂O₃'),
      resTag: q('B. lớp aluminium oxide', 'B. aluminium oxide'),
      ask: q('Hợp chất của nhôm và oxygen có công thức hoá học Al₂O₃. Đây là chất nào?',
        'The compound of aluminium and oxygen with chemical formula Al₂O₃. Which substance is this?'),
      why: q('Al₂O₃ là công thức hoá học của aluminium oxide.',
        'Al₂O₃ is the chemical formula of aluminium oxide.')
    },
    {
      id: 'd6', game: 'sub', kind: 'symbol', answer: 0, opts: SUB_OPTS,
      tag: q('có kí hiệu hoá học Al', 'has chemical symbol Al'),
      resTag: q('A. nhôm', 'A. aluminium'),
      ask: q('Nguyên tố kim loại có kí hiệu hoá học là Al. Đây là chất nào?',
        'The metallic element with chemical symbol Al. Which substance is this?'),
      why: q('Al là kí hiệu hoá học của nguyên tố nhôm.',
        'Al is the chemical symbol of aluminium.')
    }
  ];

  var GAMES = [
    {
      id: 'dark', task: 'c8nn-t1',
      name: q('Lòng nồi sậm hay sáng hơn?', 'Darker or brighter inside?'),
      rule: q('Mỗi ca đổi đúng một thứ so với nồi mẫu giả sử đun nước máy 30 phút (sậm mức 5 trên 10). Đoán trước rồi mới xem kết quả.',
        'Each case changes one thing from an assumed pot boiled 30 min in tap water (darkness 5 of 10). Guess first, then see the result.'),
      cases: DARK
    },
    {
      id: 'sub', task: 'c8nn-t2',
      name: q('Chất nào đây?', 'Which substance is this?'),
      rule: q('Đọc từng mô tả về chiếc nồi nhôm và nồi canh chua rồi chọn chất A, B hay C.',
        'Read each clue about the aluminium pot and sour soup, then pick A, B, or C.'),
      cases: SUB
    }
  ];

  var NEED = 4;

  function darkBadge(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var bg = ans === 0 ? '#dcfce7' : ans === 1 ? '#dbeafe' : '#fee2e2';
    var s = rect(322, 82, 62, 60, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(353, 94, 353, 130, GREEN, 4.5);
    else if (ans === 1) s += path('M338,107 H368 M338,117 H368', BLUE, 4);
    else s += KL.svg.arrow(353, 130, 353, 94, RED, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'dark') {
      if (c.kind === 'lid') {
        s += pot(156, 86, 130, 82, { liquid: 'water', lidCol: '#f59e0b' });
      } else if (c.kind === 'short') {
        s += pot(130, 86, 120, 82, { liquid: 'water', steam: true }) +
          circle(252, 114, 24, '#ffffff', BLUE, 2) +
          path('M252,114 L252,98 M252,114 L264,114', BLUE, 2.4);
      } else if (c.kind === 'lime') {
        s += pot(134, 86, 124, 82, { liquid: 'water', steam: true }) +
          circle(244, 96, 18, '#86efac', GREEN, 2) +
          path('M232,120 L236,134 M246,122 L248,136', GREEN, 2);
      } else if (c.kind === 'long') {
        s += pot(130, 86, 120, 82, { liquid: 'water', steam: true }) +
          circle(252, 114, 24, '#ffffff', RED, 2) +
          path('M252,114 L252,96 M252,114 L252,132', RED, 2.4);
      } else if (c.kind === 'repeat') {
        s += pot(126, 88, 116, 80, { liquid: 'water', steam: true }) +
          rect(218, 86, 66, 56, '#ffffff', LINE, 1.8, 6) +
          rect(218, 86, 66, 16, RED, LINE, 1.5, 4) +
          KL.svg.t(251, 130, '×5', '×5', { size: 22, weight: 800, fill: INK });
      } else {
        s += pot(134, 86, 122, 82, { liquid: 'water', steam: true }) +
          path('M244,72 L244,142', SLATE, 3.5) +
          circle(244, 148, 11, POT_FILL, POT_STROKE, 2);
      }

      if (!done) {
        s += KL.svg.t(353, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 224, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + darkBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 224, DARK_RES[c.answer].vi, DARK_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: sub */
    if (c.kind === 'metal') {
      s += pot(156, 82, 142, 88, {});
    } else if (c.kind === 'tamarind') {
      s += rect(74, 86, 164, 78, '#fff7ed', AMBER, 2, 10) +
        circle(122, 126, 20, '#86efac', GREEN, 2) +
        circle(188, 126, 20, '#fed7aa', AMBER, 2);
    } else if (c.kind === 'litmus') {
      s += rect(96, 108, 118, 60, '#f8fafc', LINE, 2, 6) +
        rect(144, 62, 22, 56, '#c084fc', '#7e22ce', 1.6, 3) +
        rect(144, 118, 22, 34, '#f87171', RED, 1.6, 2);
    } else if (c.kind === 'film') {
      s += rect(70, 96, 172, 54, POT_FILL, POT_STROKE, 2, 6) +
        rect(70, 86, 172, 10, '#f8fafc', BLUE, 2, 3);
    } else if (c.kind === 'formula') {
      s += rect(76, 82, 160, 74, '#ffffff', LINE, 2, 12) +
        KL.svg.t(156, 130, 'Al₂O₃', 'Al₂O₃', { size: 28, weight: 800, fill: INK });
    } else {
      s += rect(96, 82, 120, 74, '#ffffff', LINE, 2, 12) +
        KL.svg.t(156, 130, 'Al', 'Al', { size: 32, weight: 800, fill: INK });
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 224, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 224, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-dark-pot-w', '.c8nn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8nn .wk-seg{flex-wrap:wrap}.c8nn .wk-seg button{min-height:46px;min-width:48px}.c8nn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8nn'), redraw = [];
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
      var btnsEl = btns.map(function (b) { return b.el; });
      var segEl = role === 'mode'
        ? h('div.wk-seg', { role: 'group', 'data-role': 'mode' }, btnsEl)
        : role === 'case'
          ? h('div.wk-seg', { role: 'group', 'data-role': 'case' }, btnsEl)
          : h('div.wk-seg', { role: 'group', 'data-role': 'pick' }, btnsEl);
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        segEl
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình nồi nhôm và chất liên quan cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Aluminium pot and substance picture for the chosen case. The result shows only after the guess.')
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
      if (book[g].count() >= NEED) {
        if (ctx && ctx.done) ctx.done(GAMES[g].task);
        else if (ctx && ctx.completeTask) ctx.completeTask(GAMES[g].task);
      }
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
    marks: marks, DARK: DARK, SUB: SUB, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, circle: circle, pot: pot }
  };
  KL.registerWidget('c8-dark-pot/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
