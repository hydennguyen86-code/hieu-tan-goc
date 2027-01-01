/* Widget: c8-forge-bellows/lab — Hai trò đoán trước về ống bễ lò rèn */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#d97706',
    RED = '#dc2626', LINE = '#334155', EARTH = '#78350f', WOOD = '#d6b38c',
    PIPE = '#64748b', COAL = '#1e293b', GLOW = '#f97316', YELLOW = '#facc15';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (lít|°C|kg|g|phút|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (L|°C|kg|g|min|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function lab(x, y, vi, en, fill, size) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function ell(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }

  function forgeMini(x, y, opts) {
    var o = opts || {};
    var boxCol = o.paint ? '#38bdf8' : WOOD;
    var glowCol = o.hot ? YELLOW : (o.cool ? '#991b1b' : GLOW);
    var s = rect(x, y + 32, 68, 36, boxCol, INK, 1.5, 5) +
      path('M' + (x - 18) + ',' + (y + 50) + ' H' + x, LINE, 3.2) +
      rect(x + 68, y + 48, 52, 12, PIPE, INK, 1.3, 2);
    if (o.clog) {
      s += rect(x + 86, y + 53, 24, 6, '#94a3b8', INK, 1);
    }
    s += path('M' + (x + 114) + ',' + (y + 84) + ' L' + (x + 132) + ',' + (y + 38) + ' L' + (x + 162) + ',' + (y + 62) + ' L' + (x + 214) + ',' + (y + 62) + ' L' + (x + 240) + ',' + (y + 38) + ' L' + (x + 258) + ',' + (y + 84) + ' Z', EARTH, 1.6, EARTH);
    if (o.bricks) {
      s += rect(x + 124, y + 20, 18, 20, '#b45309', INK, 1.3, 2) +
        rect(x + 230, y + 20, 18, 20, '#b45309', INK, 1.3, 2);
    }
    var coals = [[164, 54], [182, 48], [200, 52], [174, 38], [192, 36], [210, 42]];
    coals.forEach(function (pt) {
      s += ell(x + pt[0], y + pt[1], 11, 8, COAL, glowCol, 2.2);
    });
    if (o.wet) {
      s += path('M' + (x + 174) + ',' + (y + 10) + ' Q' + (x + 169) + ',' + (y + 20) + ' ' + (x + 174) + ',' + (y + 25) + ' Q' + (x + 179) + ',' + (y + 20) + ' ' + (x + 174) + ',' + (y + 10) + ' Z', BLUE, 1.2, '#60a5fa') +
        path('M' + (x + 200) + ',' + (y + 12) + ' Q' + (x + 195) + ',' + (y + 22) + ' ' + (x + 200) + ',' + (y + 27) + ' Q' + (x + 205) + ',' + (y + 22) + ' ' + (x + 200) + ',' + (y + 12) + ' Z', BLUE, 1.2, '#60a5fa');
    }
    if (o.fastAir) {
      s += KL.svg.arrow(x + 74, y + 36, x + 124, y + 36, BLUE, 3.2) +
        KL.svg.arrow(x + 74, y + 24, x + 124, y + 24, BLUE, 3.2);
    } else {
      s += KL.svg.arrow(x + 78, y + 34, x + 120, y + 34, BLUE, 2.8);
    }
    return s;
  }

  function drawChange(c, revealed) {
    var inner = '<rect width="400" height="204" rx="16" fill="#f1f5f9"/>';
    if (c.id === 'g1') {
      inner += forgeMini(68, 22, { paint: true }) +
        (revealed ? '<g class="found">' + lab(200, 166, 'giả sử vẫn 1 100 °C', 'supposed: still 1 100 °C', BLUE, 22) + '</g>'
          : lab(200, 166, 'sơn thân bễ màu xanh mới', 'paint bellows body blue', INK, 22));
    } else if (c.id === 'g2') {
      inner += forgeMini(68, 22, { fastAir: true, hot: revealed }) +
        (revealed ? '<g class="found">' + lab(200, 166, 'giả sử lên 1 250 °C', 'supposed: up to 1 250 °C', RED, 22) + '</g>'
          : lab(200, 166, 'kéo nhanh: 350 lít/phút', 'faster pump: 350 L/min', INK, 22));
    } else if (c.id === 'g3') {
      inner += forgeMini(68, 22, { bricks: true, hot: revealed }) +
        (revealed ? '<g class="found">' + lab(200, 166, 'giả sử lên 1 180 °C', 'supposed: up to 1 180 °C', RED, 22) + '</g>'
          : lab(200, 166, 'xếp gạch chắn quanh lò', 'stack bricks around forge', INK, 22));
    } else if (c.id === 'g4') {
      inner += forgeMini(68, 22, { wet: true, cool: revealed }) +
        (revealed ? '<g class="found">' + lab(200, 166, 'giả sử tụt 850 °C', 'supposed: drops to 850 °C', BLUE, 22) + '</g>'
          : lab(200, 166, 'than còn ẩm sau mưa', 'damp charcoal after rain', INK, 22));
    } else if (c.id === 'g5') {
      inner += forgeMini(68, 22, { clog: true, cool: revealed }) +
        (revealed ? '<g class="found">' + lab(200, 166, 'giả sử tụt 880 °C', 'supposed: drops to 880 °C', BLUE, 22) + '</g>'
          : lab(200, 166, 'ống dẫn bị tro bít một nửa', 'air pipe half blocked by ash', INK, 22));
    } else {
      inner += forgeMini(68, 22, {}) +
        (revealed ? '<g class="found">' + lab(200, 166, 'giả sử vẫn 1 100 °C', 'supposed: still 1 100 °C', BLUE, 22) + '</g>'
          : lab(200, 166, 'đổi tay trái kéo cùng nhịp', 'left hand at same rhythm', INK, 22));
    }
    return inner;
  }

  function drawSign(c, revealed) {
    var inner = '<rect width="400" height="204" rx="16" fill="#f1f5f9"/>';
    if (c.id === 's1') {
      inner += forgeMini(68, 22, { fastAir: true, hot: true }) +
        (revealed ? '<g class="found">' + lab(200, 166, 'mỗi nhịp thêm đợt oxygen', 'each stroke brings oxygen', AMBER, 22) + '</g>'
          : lab(200, 166, 'sáng rồi dịu theo nhịp bễ', 'brightens with each stroke', INK, 22));
    } else if (c.id === 's2') {
      inner += rect(52, 64, 108, 18, '#64748b', INK, 1.5, 4) +
        rect(128, 64, 32, 18, '#dc2626', INK, 1.3, 3) +
        KL.svg.arrow(174, 73, 224, 73, AMBER, 3.2) +
        rect(238, 64, 108, 18, '#64748b', INK, 1.5, 4) +
        rect(314, 64, 32, 18, YELLOW, AMBER, 1.3, 3) +
        (revealed ? '<g class="found">' + lab(200, 166, 'thanh sắt đang nóng thêm', 'iron bar is getting hotter', RED, 22) + '</g>'
          : lab(200, 166, 'đầu sắt đỏ bầm sang vàng', 'bar tip dark red to yellow', INK, 22));
    } else if (c.id === 's3') {
      inner += rect(54, 62, 66, 14, PIPE, INK, 1.3, 2) +
        KL.svg.arrow(66, 46, 114, 46, BLUE, 3) +
        ell(148, 68, 24, 16, YELLOW, GLOW, 2.4) +
        ell(204, 68, 22, 15, COAL, GLOW, 2) +
        ell(260, 68, 22, 15, COAL, '#7f1d1d', 1.8) +
        (revealed ? '<g class="found">' + lab(200, 166, 'gần miệng ống nhiều oxygen', 'more oxygen near nozzle', BLUE, 22) + '</g>'
          : lab(200, 166, 'gần miệng ống sáng hơn rìa', 'brightest right by nozzle', INK, 22));
    } else if (c.id === 's4') {
      inner += ell(106, 86, 42, 24, COAL, GLOW, 1.8) +
        KL.svg.arrow(168, 80, 222, 80, PIPE, 3.2) +
        ell(286, 98, 28, 9, '#cbd5e1', PIPE, 1.5) +
        path('M272,66 Q282,48 272,32 M296,66 Q306,48 296,32', '#94a3b8', 2.2) +
        (revealed ? '<g class="found">' + lab(200, 166, 'carbon thành khí bay đi', 'carbon left as gas', GREEN, 22) + '</g>'
          : lab(200, 166, 'than vơi nhiều, còn chút tro', 'coals shrink to tiny ash', INK, 22));
    } else if (c.id === 's5') {
      inner += rect(74, 44, 72, 68, '#e0f2fe', LINE, 1.6, 6) +
        KL.svg.arrow(162, 78, 228, 78, BLUE, 3.2) +
        rect(246, 44, 72, 68, '#e2e8f0', LINE, 1.6, 6) +
        ell(282, 86, 22, 12, '#ffffff', '#94a3b8', 1.2) +
        (revealed ? '<g class="found">' + lab(200, 166, 'trong khí có carbon dioxide', 'gas holds carbon dioxide', BLUE, 22) + '</g>'
          : lab(200, 166, 'khí lò làm đục nước vôi', 'forge gas clouds limewater', INK, 22));
    } else {
      inner += rect(88, 62, 224, 22, '#64748b', INK, 1.6, 4) +
        path('M130,62 L152,50 L176,62 M214,62 L238,48 L262,62', INK, 2.4, '#1e293b') +
        (revealed ? '<g class="found">' + lab(200, 166, 'sắt nóng tác dụng oxygen', 'hot iron reacted with oxygen', AMBER, 22) + '</g>'
          : lab(200, 166, 'vỏ đen bong trên sắt nguội', 'dark flakes on cooled iron', INK, 22));
    }
    return inner;
  }

  var CHANGE_PICKS = [
    q('Nóng hơn', 'Hotter'),
    q('Gần như vẫn thế', 'About the same'),
    q('Bớt nóng', 'Cooler')
  ];

  var GAMES = [
    {
      id: 'change',
      task: 'c8ob-t1',
      name: q('Lòng than nóng hơn hay bớt nóng?', 'Hotter or cooler coals?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với lò mẫu (than khô, thổi 250 lít mỗi phút, lòng than khoảng 1 100 °C). Đoán nhiệt độ lòng than đổi ra sao.',
        'Each case changes one thing from a supposed baseline forge (dry coals, 250 L/min air, ~1 100 °C). Guess how coal temperature changes.'),
      picks: CHANGE_PICKS,
      draw: drawChange,
      cases: [
        {
          id: 'g1', answer: 1,
          ask: q('Giả sử giữ nguyên lò mẫu (250 lít/phút, 1 100 °C), chỉ sơn lại vỏ ngoài ống bễ sang màu xanh. Lòng than sẽ ra sao?',
            'Keeping the supposed forge (250 L/min, 1 100 °C), paint the outside of the bellows blue. How does the coal bed change?'),
          why: q('Giả sử vẫn 1 100 °C: màu sơn bên ngoài không đổi lượng không khí thổi vào lò.',
            'Supposed still 1 100 °C: outside paint does not change airflow into the coals.')
        },
        {
          id: 'g2', answer: 0,
          ask: q('Giả sử từ lò mẫu (250 lít/phút, 1 100 °C), thợ kéo bễ nhanh hơn để thổi 350 lít mỗi phút. Lòng than sẽ ra sao?',
            'From the supposed forge (250 L/min, 1 100 °C), pump faster to blow 350 L/min. How does the coal bed change?'),
          why: q('Giả sử lên 1 250 °C: thêm không khí mang thêm oxygen nên than cháy mạnh hơn.',
            'Supposed 1 250 °C: extra airflow brings more oxygen so coals burn stronger.')
        },
        {
          id: 'g3', answer: 0,
          ask: q('Giả sử giữ nguyên mức thổi 250 lít/phút của lò mẫu (1 100 °C), xếp thêm vòng gạch chắn quanh ụ than. Lòng than ra sao?',
            'At the same 250 L/min on the supposed forge (1 100 °C), stack bricks around the hearth. How does the coal bed change?'),
          why: q('Giả sử lên 1 180 °C: gạch chắn giữ bớt nhiệt khỏi thất thoát ra xung quanh.',
            'Supposed 1 180 °C: surrounding bricks cut heat loss to the open air.')
        },
        {
          id: 'g4', answer: 2,
          ask: q('Giả sử giữ nguyên mức thổi 250 lít/phút của lò mẫu (1 100 °C), nhưng dùng than củi còn ẩm sau cơn mưa. Lòng than ra sao?',
            'At the same 250 L/min on the supposed forge (1 100 °C), use damp charcoal after rain. How does the coal bed change?'),
          why: q('Giả sử tụt xuống 850 °C: nước ẩm hút bớt nhiệt để bay hơi làm lòng than kém nóng.',
            'Supposed 850 °C: evaporating moisture takes heat away from the burning coals.')
        },
        {
          id: 'g5', answer: 2,
          ask: q('Giả sử kéo bễ đúng nhịp cũ nhưng ống dẫn vào đáy lò bị tro bít mất một nửa. Lòng than sẽ ra sao?',
            'Pumping at the supposed baseline rhythm, ash blocks half of the air pipe into the hearth. How does the coal bed change?'),
          why: q('Giả sử tụt xuống 880 °C: ống bị bít nên lượng oxygen vào lòng than giảm mạnh.',
            'Supposed 880 °C: a half-blocked pipe cuts the oxygen reaching the coals.')
        },
        {
          id: 'g6', answer: 1,
          ask: q('Giả sử trên lò mẫu (250 lít/phút, 1 100 °C), người thợ đổi từ tay phải sang tay trái kéo cùng nhịp. Lòng than ra sao?',
            'On the supposed forge (250 L/min, 1 100 °C), the smith switches from right hand to left at the same rhythm. How does the coal bed change?'),
          why: q('Giả sử vẫn 1 100 °C: đổi tay kéo nhưng giữ nguyên nhịp thì lượng không khí vẫn vậy.',
            'Supposed still 1 100 °C: switching hands at the same rhythm delivers the same air.')
        }
      ]
    },
    {
      id: 'sign',
      task: 'c8ob-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ từng dấu hiệu thực tế quanh lò rèn rồi chọn ý giải thích đúng nhất.',
        'Read each real-world clue around the forge and pick the explanation that fits best.'),
      draw: drawSign,
      cases: [
        {
          id: 's1', answer: 2,
          ask: q('Lòng than sáng rực lên rồi dịu xuống đều đặn theo từng nhịp kéo ống bễ. Dấu này nói gì?',
            'The coals flare bright and dim in step with each stroke of the bellows. What does this clue say?'),
          picks: [
            q('Gió thổi tro bay lên rồi rơi xuống lại', 'Ash is blown up and then settles again'),
            q('Than co giãn theo từng nhịp gió thổi', 'The coals swell and shrink with each puff'),
            q('Mỗi nhịp kéo đem tới một đợt oxygen mới', 'Each stroke brings a fresh burst of oxygen')
          ],
          why: q('Mỗi nhịp bễ đẩy một đợt không khí chứa oxygen mới vào than làm phản ứng cháy rộ lên.',
            'Each stroke pushes fresh oxygen-rich air into the coals, speeding up burning.')
        },
        {
          id: 's2', answer: 0,
          ask: q('Đầu thanh sắt nằm trong lò đổi dần từ màu đỏ bầm sang màu vàng sáng. Dấu này nói gì?',
            'The iron bar tip inside the forge shifts from dark red to bright yellow. What does this clue say?'),
          picks: [
            q('Thanh sắt đang nóng lên mức cao hơn', 'The iron bar is reaching a higher temperature'),
            q('Lớp gỉ trên thanh sắt đang cháy hết', 'The rust on the bar is burning away'),
            q('Thanh sắt đã nguội bớt so với lúc đầu', 'The bar is cooler than at the start')
          ],
          why: q('Màu sáng của sắt nóng đổi từ đỏ bầm sang cam rồi vàng khi nhiệt độ tăng cao hơn.',
            'Heated iron shifts from dark red to orange and yellow as its temperature rises.')
        },
        {
          id: 's3', answer: 0,
          ask: q('Cục than nằm ngay miệng ống dẫn sáng rực nhất, còn các cục ở rìa lò tối màu hơn. Dấu này nói gì?',
            'Coals right at the pipe nozzle glow brightest while coals at the rim stay darker. What does this clue say?'),
          picks: [
            q('Chỗ gần miệng ống nhận nhiều oxygen hơn', 'Coals near the nozzle receive more oxygen'),
            q('Than ở rìa là loại than kém hơn', 'The coals at the rim are of a poorer kind'),
            q('Than ở rìa đã cháy hết từ lâu rồi', 'The coals at the rim burned out long ago')
          ],
          why: q('Không khí từ bễ đổ trực tiếp vào miệng ống nên than ngay đó gặp nhiều oxygen nhất.',
            'Air from the bellows enters at the nozzle, giving those coals the most oxygen.')
        },
        {
          id: 's4', answer: 1,
          ask: q('Đốt cả buổi, đống than lớn vơi đi gần hết mà dưới lò chỉ còn lại chút tro nhẹ. Dấu này nói gì?',
            'After burning for hours, a huge heap of charcoal shrinks to just a little light ash. What does this clue say?'),
          picks: [
            q('Than bị nóng nên co nhỏ lại thành tro', 'The heat shrank the coals down to ash'),
            q('Phần lớn carbon đã thành khí bay đi', 'Most of the carbon turned into gas and escaped'),
            q('Gió đã thổi các cục than văng ra ngoài', 'The wind blew the lumps out of the forge')
          ],
          why: q('Carbon trong than phản ứng với oxygen tạo khí carbon dioxide bay đi, chỉ để lại ít tro.',
            'Carbon reacts with oxygen to form carbon dioxide gas that escapes, leaving little ash.')
        },
        {
          id: 's5', answer: 1,
          ask: q('Dẫn luồng khí thoát ra từ lò than đi qua cốc nước vôi trong thì nước hoá đục. Dấu này nói gì?',
            'Bubbling gas from the charcoal fire through clear limewater turns it milky. What does this clue say?'),
          picks: [
            q('Trong luồng khí có nhiều oxygen', 'The gas holds plenty of oxygen'),
            q('Trong luồng khí có chứa carbon dioxide', 'The gas stream contains carbon dioxide'),
            q('Trong luồng khí có tro màu trắng', 'The gas carries white ash')
          ],
          why: q('Khí carbon dioxide sinh ra khi đốt than làm đục nước vôi trong.',
            'Carbon dioxide produced by burning charcoal turns clear limewater milky.')
        },
        {
          id: 's6', answer: 2,
          ask: q('Thanh sắt nung đỏ rồi để nguội ngoài không khí có lớp vảy đen mỏng dễ bong ra. Dấu này nói gì?',
            'A red-hot iron bar cooled in air forms thin dark flakes that peel off easily. What does this clue say?'),
          picks: [
            q('Đó là bụi than bám vào mặt sắt', 'It is coal dust stuck on the iron'),
            q('Đó là phần sắt bị cháy thành than', 'It is iron that burned into charcoal'),
            q('Mặt sắt nóng đã tác dụng với oxygen', 'The hot iron surface reacted with oxygen')
          ],
          why: q('Ở nhiệt độ cao, lớp sắt ngoài mặt tác dụng với oxygen trong không khí tạo lớp vảy đen.',
            'At high temperature, the outer iron surface reacts with oxygen in air to form dark scale.')
        }
      ]
    }
  ];

  var NEED = 4;
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-forge-bellows-w', '.c8ob .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ob .wk-seg{flex-wrap:wrap}.c8ob .wk-seg button{min-height:46px;min-width:48px}.c8ob .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8ob'), redraw = [];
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

    var pic = KL.svg.create(400, 204, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game], g = GAMES[st.game], c = now();
        var picks = g.picks || c.picks;
        return { pressed: !!s && s.pick === i, label: picks[i] };
      },
      function (i) {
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
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = GAMES[st.game].draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('c8-forge-bellows/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
