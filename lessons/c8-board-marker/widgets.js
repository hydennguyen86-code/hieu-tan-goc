/* Interactive lab for c8-board-marker: two predict-then-see games.
 * Game 1: "Lau ít lượt hơn hay nhiều lượt hơn?" (compared with a supposed 4-wipe baseline line)
 *   answers [1, 2, 2, 0, 0, 1]
 * Game 2: "Dấu này nói gì?" (daily marker observations)
 *   answers [0, 1, 1, 2, 2, 0]
 * Rule: reveal result and message ONLY after the learner picks; first guess only counts;
 * wrong first guess locks that case until another case is guessed right (or all wrong resets). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', ALC = '#38bdf8', RESIN = '#92400e',
    SLIP = '#facc15', SLIP_S = '#ca8a04', CLOTH = '#94a3b8', CLOTH_S = '#475569',
    BOARD = '#ffffff', BORDER = '#64748b', RED = '#dc2626', GREEN = '#15803d',
    AMBER = '#d97706', BG = '#f8fafc', LINE = '#334155';

  function path(d, stroke, sw, ex) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + sw +
      '" stroke-linecap="round" stroke-linejoin="round"' + (ex || '') + '/>';
  }
  function rect(x, y, w, hh, f, s, sw, rx, ex) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" fill="' + f +
      '" stroke="' + s + '" stroke-width="' + sw + '"' + (rx ? ' rx="' + rx + '"' : '') + (ex || '') + '/>';
  }
  function dot(cx, cy, r, f, s, sw, ex) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f +
      '" stroke="' + (s || 'none') + '" stroke-width="' + (sw || 0) + '"' + (ex || '') + '/>';
  }
  function poly(pts, f, s, sw) {
    return '<polygon points="' + pts + '" fill="' + f + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
  }
  function t(x, y, vi, en, opts) {
    var o = opts || {};
    return S.t(x, y, vi, en, { size: o.size || 20, weight: o.weight || 700, fill: o.fill || INK, anchor: o.anchor || 'middle' });
  }

  /* Whiteboard slab with optional colored frame */
  function board(x, y, w, hh, frameCol) {
    return rect(x, y, w, hh, BOARD, frameCol || BORDER, 3, 6);
  }
  /* Marker pen icon */
  function marker(x, y, bodyCol, capOpen) {
    var s = rect(x, y, 52, 16, '#f1f5f9', LINE, 1.8, 3) +
      rect(x + 12, y + 3, 24, 10, bodyCol || BLUE, 'none', 0, 2) +
      poly((x + 52) + ',' + (y + 2) + ' ' + (x + 64) + ',' + (y + 6) + ' ' + (x + 64) + ',' + (y + 10) + ' ' + (x + 52) + ',' + (y + 14), bodyCol || BLUE, LINE, 1.4);
    if (!capOpen) s += rect(x + 50, y - 1, 18, 18, bodyCol || BLUE, LINE, 1.6, 3);
    return s;
  }
  /* Cloth wiper block */
  function cloth(x, y, w, hh) {
    return rect(x, y, w || 34, hh || 24, CLOTH, CLOTH_S, 2, 5) +
      path('M' + (x + 6) + ',' + (y + 8) + ' H' + (x + (w || 34) - 6) +
        ' M' + (x + 6) + ',' + (y + 15) + ' H' + (x + (w || 34) - 6), '#e2e8f0', 1.6);
  }
  /* Microscopic board layer: board surface + optional slip strip + pigment dots with resin rings */
  function inkLayer(x, y, w, opts) {
    var o = opts || {};
    var s = rect(x, y + 34, w, 14, BOARD, BORDER, 2, 2);
    if (o.slip) s += rect(x + 4, y + 26, w - 8, 8, SLIP, SLIP_S, 1.4, 2);
    var topY = o.slip ? y + 18 : y + 24;
    var count = o.count || 4;
    var step = (w - 28) / Math.max(count - 1, 1);
    for (var i = 0; i < count; i++) {
      var cx = x + 14 + i * step;
      if (o.resin !== false) s += dot(cx, topY, 8, 'none', RESIN, 2.2);
      s += dot(cx, topY, 4.5, BLUE, INK, 0.8);
    }
    if (o.alcohol) {
      for (var j = 0; j < count; j++) {
        var ax = x + 18 + j * step;
        s += dot(ax, topY - 14, 3.2, ALC, '#0284c7', 1);
      }
    }
    return s;
  }

  function meter(wipes, col) {
    var bars = '';
    for (var i = 0; i < wipes; i++) {
      bars += rect(220 + i * 22, 62, 16, 30, col, INK, 1.2, 3);
    }
    return '<g class="found">' +
      rect(210, 16, 174, 114, '#f1f5f9', col, 2.2, 10) +
      bars +
      t(297, 162, wipes + '\u00a0lượt', wipes + '\u00a0wipes', { size: 22, weight: 800, fill: col }) +
      '</g>';
  }

  function g1Draw(c, show) {
    var left = rect(14, 16, 184, 114, BG, BORDER, 1.8, 10);
    if (c === 0) {
      left += board(36, 34, 140, 74, '#ea580c') + path('M58,71 H154', BLUE, 6) +
        t(106, 162, 'đổi khung', 'new frame', { size: 22, fill: AMBER });
    } else if (c === 1) {
      left += board(36, 34, 140, 74) + path('M58,62 H154 M58,70 H154 M58,78 H154', BLUE, 7) +
        t(106, 162, 'tô 5 lớp', '5 layers', { size: 22, fill: BLUE });
    } else if (c === 2) {
      left += board(36, 52, 140, 62) + path('M58,83 H154', BLUE, 6) +
        cloth(88, 22, 36, 20) +
        t(106, 162, 'lau phớt', 'light', { size: 22, fill: CLOTH_S });
    } else if (c === 3) {
      left += board(36, 52, 140, 62) + path('M58,83 H154', BLUE, 6) +
        cloth(88, 42, 36, 24) + S.arrow(106, 20, 106, 40, RED, 4) +
        t(106, 162, 'ép chắc', 'firm', { size: 22, fill: RED });
    } else if (c === 4) {
      left += board(36, 34, 140, 74) + path('M58,71 H154', BLUE, 2.5) +
        t(106, 162, 'nét mảnh', 'thin', { size: 22, fill: BLUE });
    } else {
      left += board(36, 34, 140, 74) + path('M58,71 H154', BLUE, 6) +
        dot(36, 118, 6, '#cbd5e1', LINE, 1.6) + dot(176, 118, 6, '#fde68a', AMBER, 1.6) +
        t(106, 162, 'đổi bạn', 'counter', { size: 22, fill: INK });
    }
    var right;
    if (!show) {
      right = rect(210, 16, 174, 114, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
        t(297, 88, '?', '?', { size: 40, weight: 800, fill: RED });
    } else {
      var ws = [4, 7, 7, 2, 2, 4];
      var cols = [AMBER, RED, RED, GREEN, GREEN, AMBER];
      right = meter(ws[c], cols[c]);
    }
    return S.card(left + right + t(200, 212, 'Mẫu: 4\u00a0lượt (giả sử)', 'Model: 4\u00a0wipes (supposed)', { size: 22, fill: BORDER }), 256);
  }

  function g2Draw(c, show) {
    var left = rect(14, 16, 184, 114, BG, BORDER, 1.8, 10);
    if (c === 0) {
      left += marker(52, 68, BLUE, true) +
        path('M124,64 Q134,50 124,38 M138,68 Q148,54 138,42', ALC, 3) +
        t(106, 162, 'mở nắp', 'cap off', { size: 22, fill: BLUE });
    } else if (c === 1) {
      left += cloth(68, 48, 76, 48) +
        dot(86, 72, 3, BLUE) + dot(102, 64, 3, BLUE) + dot(116, 78, 3, BLUE) + dot(126, 66, 3, BLUE) +
        t(106, 162, 'bụi màu', 'ink dust', { size: 22, fill: BLUE });
    } else if (c === 2) {
      left += board(36, 34, 140, 74) +
        path('M56,70 Q88,58 114,74 Q132,82 154,66', '#60a5fa', 12) +
        path('M56,70 H146', BLUE, 4) +
        t(106, 162, 'lau lem', 'smears', { size: 22, fill: BLUE });
    } else if (c === 3) {
      left += board(36, 32, 140, 32) + path('M56,48 H152', '#38bdf8', 7) +
        board(36, 74, 140, 32) + path('M56,90 H152', '#1e40af', 5) +
        t(106, 162, 'bóng → mờ', 'dulls', { size: 22, fill: INK });
    } else if (c === 4) {
      left += marker(72, 54, BLUE, false) +
        path('M42,86 H170', BORDER, 2, ' stroke-dasharray="5 4"') +
        t(106, 162, 'nằm ngang', 'flat', { size: 22, fill: INK });
    } else {
      left += rect(42, 34, 128, 74, '#e0f2fe', '#0284c7', 2.4, 6) +
        path('M58,52 L78,42 M136,100 L156,90', '#ffffff', 2.5) +
        path('M66,74 H144', BLUE, 5) +
        t(106, 162, 'lên gương', 'mirror', { size: 22, fill: '#0284c7' });
    }
    var right;
    if (!show) {
      right = rect(210, 16, 174, 114, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
        t(297, 88, '?', '?', { size: 40, weight: 800, fill: RED });
    } else {
      var box = rect(210, 16, 174, 114, '#f1f5f9', GREEN, 2.2, 10);
      var pic = '';
      if (c === 0) {
        pic = dot(258, 74, 5, ALC, '#0284c7', 1) + dot(296, 56, 5, ALC, '#0284c7', 1) + dot(336, 72, 5, ALC, '#0284c7', 1) +
          t(297, 162, 'cồn bay', 'dries', { size: 22, fill: GREEN });
      } else if (c === 1) {
        pic = inkLayer(224, 52, 146, { slip: true, count: 4 }) +
          t(297, 162, 'màu rời', 'loose', { size: 22, fill: GREEN });
      } else if (c === 2) {
        pic = inkLayer(224, 52, 146, { slip: true, alcohol: true, count: 3 }) +
          t(297, 162, 'còn ướt', 'still wet', { size: 22, fill: GREEN });
      } else if (c === 3) {
        pic = S.arrow(297, 74, 297, 36, ALC, 4) + inkLayer(224, 62, 146, { slip: true, count: 3 }) +
          t(297, 162, 'lỏng bay', 'dried', { size: 22, fill: GREEN });
      } else if (c === 4) {
        pic = rect(234, 60, 126, 26, '#e2e8f0', LINE, 1.8, 4) +
          dot(256, 73, 4, BLUE) + dot(284, 73, 4, BLUE) + dot(312, 73, 4, BLUE) + dot(340, 73, 4, BLUE) +
          t(297, 162, 'màu đều', 'even', { size: 22, fill: GREEN });
      } else {
        pic = rect(226, 82, 142, 14, '#e0f2fe', '#0284c7', 2, 2) +
          rect(230, 74, 134, 7, SLIP, SLIP_S, 1.2, 2) +
          t(297, 162, 'mặt nhẵn', 'smooth', { size: 22, fill: GREEN });
      }
      right = '<g class="found">' + box + pic + '</g>';
    }
    return S.card(left + right + t(200, 212, 'Đoán trước khi xem', 'Guess before seeing', { size: 22, fill: BORDER }), 256);
  }

  var GAMES = [
    {
      task: 'c8gn-t1',
      name: { vi: 'Lau ít lượt hơn hay nhiều lượt hơn?', en: 'Fewer wipes or more wipes?' },
      picks: [
        { vi: 'Ít hơn 4\u00a0lượt', en: 'Fewer than 4' },
        { vi: 'Gần như vẫn thế', en: 'About the same' },
        { vi: 'Nhiều hơn 4\u00a0lượt', en: 'More than 4' }
      ],
      cases: [
        { label: { vi: 'Đổi khung bảng', en: 'New board frame' }, answer: 1,
          ask: { vi: 'Đổi viền khung bảng sang màu khác. Lau sạch nét mẫu cần ít hay nhiều lượt hơn?', en: 'Change the board frame colour. Will wiping the model line take fewer or more passes?' },
          why: { vi: 'Giả sử vẫn 4\u00a0lượt: khung nằm ở mép ngoài, không đụng tới lớp mực hay mặt bảng.', en: 'Still 4\u00a0wipes (model): the frame sits at the edge and does not touch the ink.' } },
        { label: { vi: 'Tô 5 lớp dày', en: '5 thick layers' }, answer: 2,
          ask: { vi: 'Tô chồng năm lớp mực dày lên cùng một nét rồi chờ khô. Cần mấy lượt lau?', en: 'Draw five thick layers on the same line and let it dry. Fewer or more wipes?' },
          why: { vi: 'Giả sử lên 7\u00a0lượt: lớp màu khô dày hơn nhiều nên khăn phải quét nhiều lần hơn.', en: 'Up to 7\u00a0wipes (model): far more dry pigment sits there, needing extra passes.' } },
        { label: { vi: 'Lau phớt nhẹ', en: 'Barely press' }, answer: 2,
          ask: { vi: 'Chỉ quét khăn phớt nhẹ, gần như không ép xuống mặt bảng. Cần mấy lượt?', en: 'Brush the cloth very lightly, barely pressing down. Fewer or more wipes?' },
          why: { vi: 'Giả sử lên 7\u00a0lượt: ép quá nhẹ nên mỗi lượt khăn chỉ kéo đi được rất ít màu.', en: 'Up to 7\u00a0wipes (model): barely pressing lifts only a tiny bit of pigment per pass.' } },
        { label: { vi: 'Ép khăn chắc', en: 'Press firmly' }, answer: 0,
          ask: { vi: 'Ép khăn chắc tay hơn khi kéo dọc nét mực đã khô. Cần ít hay nhiều lượt?', en: 'Press the cloth firmly along the dried line. Fewer or more wipes?' },
          why: { vi: 'Giả sử còn 2\u00a0lượt: khăn ép đều giúp cuốn gọn lớp màu nằm rời trên lớp trơn nhanh hơn.', en: 'Down to 2\u00a0wipes (model): firm contact sweeps loose pigment off the slip layer faster.' } },
        { label: { vi: 'Nét mảnh 1/2', en: 'Half-width line' }, answer: 0,
          ask: { vi: 'Kẻ nét mảnh chỉ bằng một nửa bề rộng nét mẫu rồi chờ khô. Cần mấy lượt?', en: 'Draw a line half as wide as the model line and let it dry. Fewer or more wipes?' },
          why: { vi: 'Giả sử còn 2\u00a0lượt: lượng màu khô trên mặt bảng ít hẳn nên khăn quét sạch mau hơn.', en: 'Down to 2\u00a0wipes (model): far less dried pigment sits on the board to sweep away.' } },
        { label: { vi: 'Đổi bạn đếm', en: 'New counter' }, answer: 1,
          ask: { vi: 'Đổi người đứng cạnh đếm số lượt lau, còn lại giữ y nguyên. Kết quả ra sao?', en: 'Switch who stands nearby counting the passes, keeping all else equal. What happens?' },
          why: { vi: 'Giả sử vẫn 4\u00a0lượt: người đếm không làm thay đổi lớp mực hay lực lau của khăn.', en: 'Still 4\u00a0wipes (model): who counts does not change the ink layer or the wipe.' } }
      ]
    },
    {
      task: 'c8gn-t2',
      name: { vi: 'Dấu này nói gì?', en: 'What does this clue say?' },
      picks: [
        { vi: 'A', en: 'A' },
        { vi: 'B', en: 'B' },
        { vi: 'C', en: 'C' }
      ],
      cases: [
        { label: { vi: 'Mùi hắc', en: 'Sharp smell' }, answer: 0,
          ask: { vi: 'Vừa mở nắp bút lông bảng đã nghe mùi hắc. A: cồn đang bay hơi ra không khí. B: hạt màu xanh rơi ra ngoài. C: nhựa chảy lỏng vì trời nóng.',
            en: 'A sharp smell hits right when you uncap the marker. A: alcohol is evaporating into air. B: blue pigment drops out. C: resin melted in room heat.' },
          why: { vi: 'Mùi hắc đến từ hơi cồn dễ bay hơi thoát ra khỏi đầu bút ngay khi mở nắp.', en: 'The sharp smell comes from fast-evaporating alcohol vapour leaving the tip.' } },
        { label: { vi: 'Bụi màu mịn', en: 'Fine ink dust' }, answer: 1,
          ask: { vi: 'Lau xong thấy khăn dính lớp bụi màu mịn. A: mặt bảng bị mài mòn ra bụi xanh. B: màu khô nằm rời trên lớp trơn. C: cồn đông thành bột.',
            en: 'After wiping, fine blue dust coats the cloth. A: the board wore into blue dust. B: dry pigment sat loose on the slip layer. C: alcohol froze into powder.' },
          why: { vi: 'Nhờ lớp chống dính ngăn mực bám bảng, hạt màu khô rời ra thành bụi mịn bám vào khăn.', en: 'The slip layer kept pigment from sticking, so dry pigment lifted off as fine dust.' } },
        { label: { vi: 'Lau liền bị lem', en: 'Smears if wet' }, answer: 1,
          ask: { vi: 'Vừa viết xong lau liền thì nét bị lem nhoè. A: khăn làm mặt bảng nóng chảy. B: cồn chưa bay hết, mực còn ướt. C: chất chống dính chưa ra kịp.',
            en: 'Wiping right after writing smears the mark. A: the cloth melted the board. B: alcohol has not dried yet, ink is wet. C: slip agent is still inside the pen.' },
          why: { vi: 'Cồn chưa kịp bay hơi nên mực vẫn là chất lỏng, khăn kéo nó loang ra thay vì cuốn bụi khô.', en: 'The alcohol has not evaporated yet, so the cloth spreads liquid ink instead of lifting dry pigment.' } },
        { label: { vi: 'Bóng rồi mờ', en: 'Glossy to matte' }, answer: 2,
          ask: { vi: 'Nét mực mới kẻ nhìn bóng, lát sau mờ đi. A: đèn phòng tự giảm sáng. B: hạt màu bay hơi theo gió. C: phần lỏng đã bay hơi, còn lớp khô.',
            en: 'A fresh stroke looks glossy, then turns matte. A: room lights dimmed. B: pigment grains evaporated. C: the liquid evaporated, leaving a dry layer.' },
          why: { vi: 'Lúc ướt có mặt chất lỏng phẳng phản chiếu bóng; khi cồn bay hết chỉ còn lớp màu khô mờ.', en: 'Wet liquid reflects smoothly; once alcohol evaporates, only the matte dry pigment remains.' } },
        { label: { vi: 'Cất nằm ngang', en: 'Store flat' }, answer: 2,
          ask: { vi: 'Thân bút dặn cất nằm ngang. A: để cồn khỏi chảy vô nắp. B: để nhựa khỏi cứng lại. C: để hạt màu khỏi lắng dồn về một đầu.',
            en: 'The barrel says store horizontally. A: to keep alcohol out of the cap. B: to keep resin soft. C: so pigment will not settle at one end.' },
          why: { vi: 'Đặt nằm ngang giúp chất lỏng và hạt màu dàn đều dọc ruột bút, ngòi luôn đủ mực.', en: 'Storing flat keeps liquid and pigment evenly spread along the core so the tip stays fed.' } },
        { label: { vi: 'Viết lên gương', en: 'On a mirror' }, answer: 0,
          ask: { vi: 'Kẻ bút lông bảng lên tấm gương cũng lau sạch. A: gương nhẵn, không có lỗ cho mực chui. B: gương tự đẩy mọi loại mực. C: gương làm cồn khô chậm.',
            en: 'A board marker wipes cleanly off a mirror too. A: glass is smooth with no pores for ink. B: mirrors repel all inks. C: glass slows alcohol drying.' },
          why: { vi: 'Mặt gương phẳng nhẵn giống mặt bảng nên chất chống dính lót kín và mực không chui sâu.', en: 'Smooth glass has no tiny pores, so the slip layer coats it cleanly and pigment lifts right off.' } }
      ]
    }
  ];

  function setBi(el, obj) {
    var h = KL.ui.h;
    el.innerHTML = '';
    el.appendChild(h('span', { class: 'vi' }, obj.vi));
    el.appendChild(h('span', { class: 'en' }, obj.en));
  }

  var model = {
    NEED: 4,
    GAMES: GAMES,
    draw: { path: path, rect: rect, dot: dot, poly: poly, board: board, marker: marker, cloth: cloth, inkLayer: inkLayer }
  };

  function mount(el, ctx) {
    var h = KL.ui.h;
    var mode = 0, cur = 0;
    var right = [{}, {}], lock = [{}, {}], seen = [{}, {}];
    var done = [false, false];

    var modeBar = h('div.wk-seg', { 'data-role': 'mode' });
    var caseBar = h('div.wk-seg', { 'data-role': 'case' });
    var pic = h('div', { 'data-role': 'picture' });
    var msg = h('div.wk-msg', { 'data-role': 'msg' });
    var pickBar = h('div.wk-seg', { 'data-role': 'pick' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { mode = i; cur = 0; render(); } });
      setBi(b, g.name);
      modeBar.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { cur = i; render(); } });
      caseBar.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { onPick(i); } });
      pickBar.appendChild(b);
      return b;
    });

    el.appendChild(modeBar);
    el.appendChild(caseBar);
    el.appendChild(pic);
    el.appendChild(msg);
    el.appendChild(pickBar);

    var note = null;

    function unlockAll(m) {
      var unlocked = false;
      Object.keys(lock[m]).forEach(function (k) {
        if (lock[m][k]) { lock[m][k] = false; seen[m][k] = false; unlocked = true; }
      });
      return unlocked;
    }

    function onPick(p) {
      var g = GAMES[mode], c = g.cases[cur], id = cur;
      if (seen[mode][id]) {
        note = {
          vi: 'Câu này đã hiện kết quả rồi: ' + c.why.vi + ' Con chọn câu khác để đoán nhé.',
          en: 'This case already showed its result: ' + c.why.en + ' Pick another case to guess.'
        };
        render(true);
        return;
      }
      seen[mode][id] = true;
      if (p === c.answer) {
        right[mode][id] = true;
        var reopened = unlockAll(mode);
        var cnt = Object.keys(right[mode]).length;
        if (cnt >= model.NEED && !done[mode]) {
          done[mode] = true;
          if (ctx && ctx.done) ctx.done(g.task);
        }
        note = {
          vi: c.why.vi + (reopened ? ' Các câu sai trước đã mở lại để con đoán lại.' : ''),
          en: c.why.en + (reopened ? ' Earlier missed cases are open again.' : '')
        };
      } else {
        lock[mode][id] = true;
        var allDoneOrLocked = g.cases.every(function (_, idx) { return right[mode][idx] || lock[mode][idx]; });
        if (allDoneOrLocked) {
          unlockAll(mode);
          note = {
            vi: 'Chưa khớp. ' + c.why.vi + ' Mọi câu đã mở lại, con bấm thử lại nhé.',
            en: 'Not a match. ' + c.why.en + ' All cases are open again—try once more.'
          };
        } else {
          note = {
            vi: 'Chưa khớp. ' + c.why.vi + ' Câu này tạm khoá; đoán đúng một câu khác để mở lại.',
            en: 'Not a match. ' + c.why.en + ' This case is locked; get another right to reopen it.'
          };
        }
      }
      render(true);
    }

    function render(keepNote) {
      var g = GAMES[mode], c = g.cases[cur];
      if (!keepNote) note = null;
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === mode)); });
      caseBtns.forEach(function (b, i) {
        setBi(b, g.cases[i].label);
        b.setAttribute('aria-pressed', String(i === cur));
        b.setAttribute('data-mark', right[mode][i] ? 'ok' : (lock[mode][i] ? 'lock' : ''));
      });
      pickBtns.forEach(function (b, i) { setBi(b, g.picks[i]); });
      var show = !!seen[mode][cur];
      pic.innerHTML = mode === 0 ? g1Draw(cur, show) : g2Draw(cur, show);
      if (note) {
        setBi(msg, note);
      } else if (show) {
        setBi(msg, c.why);
      } else {
        setBi(msg, c.ask);
      }
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('c8-board-marker/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
