/* Interactive lab for b8-peanut-worm: two predict-then-see games.
 * Game 1: "Bãi nhiều cửa hang hơn hay ít hơn?" (compared with a supposed 40-opening / 100 m² model)
 *   answers [1, 0, 0, 2, 2, 1]
 * Game 2: "Dấu này nói gì?" (field observations on the tidal sandflat)
 *   answers [1, 2, 2, 0, 0, 1]
 * Rule: reveal result and message ONLY after the learner picks; first guess only counts;
 * wrong first guess locks that case until another case is guessed right (or all wrong resets). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', SAND = '#fde68a', SAND_S = '#d97706', SEA = '#bae6fd', SEA_S = '#0284c7',
    WORM = '#e2a39b', WORM_S = '#9f4a41', BURROW = '#78350f', FOOD = '#7c2d12',
    BORDER = '#64748b', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706',
    BLUE = '#1d4ed8', BG = '#f8fafc', LINE = '#334155', ROCK = '#94a3b8';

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
    return S.t(x, y, vi, en, { size: o.size || 22, weight: o.weight || 700, fill: o.fill || INK, anchor: o.anchor || 'middle' });
  }

  /* Sand flat cross-section with vertical burrow */
  function sandFlat(x, y, w, hh, hasSea) {
    var s = '';
    if (hasSea) s += rect(x, y, w, Math.round(hh * 0.35), SEA, SEA_S, 1.5, 4);
    var sy = hasSea ? y + Math.round(hh * 0.35) : y;
    var sh = hasSea ? hh - Math.round(hh * 0.35) : hh;
    s += rect(x, sy, w, sh, SAND, SAND_S, 2, 4);
    return s;
  }
  /* Vertical burrow tube + peanut worm inside */
  function wormInBurrow(cx, topY, depth, wormY, wormLen, tentacles) {
    var s = rect(cx - 8, topY, 16, depth, '#fef3c7', BURROW, 2, 4);
    s += rect(cx - 5, wormY, 10, wormLen, WORM, WORM_S, 1.8, 5);
    if (tentacles) {
      s += path('M' + (cx - 4) + ',' + wormY + ' L' + (cx - 9) + ',' + (wormY - 7) +
        ' M' + cx + ',' + wormY + ' L' + cx + ',' + (wormY - 9) +
        ' M' + (cx + 4) + ',' + wormY + ' L' + (cx + 9) + ',' + (wormY - 7), WORM_S, 2);
    }
    return s;
  }
  /* Flower-like radiating mark around burrow hole on sand surface */
  function flowerMark(cx, cy, r) {
    var R = r || 10;
    var s = dot(cx, cy, 3.2, BURROW, INK, 0.8);
    for (var i = 0; i < 6; i++) {
      var ang = i * Math.PI / 3;
      s += path('M' + (cx + Math.round(Math.cos(ang) * 4)) + ',' + (cy + Math.round(Math.sin(ang) * 4)) +
        ' L' + (cx + Math.round(Math.cos(ang) * R)) + ',' + (cy + Math.round(Math.sin(ang) * R)), BURROW, 1.6);
    }
    return s;
  }

  function meter(openings, col) {
    var bars = '';
    var count = openings === 60 ? 6 : (openings === 40 ? 4 : 2);
    for (var i = 0; i < count; i++) {
      bars += rect(224 + i * 24, 56, 18, 36, col, INK, 1.2, 3);
    }
    return '<g class="found">' +
      rect(210, 16, 174, 114, '#f1f5f9', col, 2.2, 10) +
      bars +
      t(297, 162, openings + '\u00a0cửa hang', openings + '\u00a0openings', { size: 22, weight: 800, fill: col }) +
      '</g>';
  }

  function g1Draw(c, show) {
    var left = rect(14, 16, 184, 114, BG, BORDER, 1.8, 10);
    if (c === 0) {
      left += sandFlat(34, 62, 144, 54, false) + flowerMark(74, 88, 9) + flowerMark(134, 88, 9) +
        rect(56, 26, 24, 28, '#ffffff', LINE, 1.8, 3) + dot(136, 38, 9, '#fde68a', AMBER, 1.8) +
        t(106, 162, 'đổi người', 'new counter', { size: 22, fill: AMBER });
    } else if (c === 1) {
      left += sandFlat(34, 42, 144, 74, true) +
        dot(58, 76, 3.5, FOOD) + dot(82, 82, 3.5, FOOD) + dot(106, 74, 3.5, FOOD) +
        dot(130, 84, 3.5, FOOD) + dot(154, 78, 3.5, FOOD) + dot(96, 94, 3.5, FOOD) +
        t(106, 162, 'nhiều vụn', 'more food', { size: 22, fill: GREEN });
    } else if (c === 2) {
      left += sandFlat(34, 58, 144, 58, false) +
        rect(54, 36, 10, 26, WORM, WORM_S, 1.6, 5) +
        rect(96, 32, 10, 26, WORM, WORM_S, 1.6, 5) +
        rect(138, 38, 10, 26, WORM, WORM_S, 1.6, 5) +
        t(106, 162, 'thả giống', 'seed worms', { size: 22, fill: GREEN });
    } else if (c === 3) {
      left += sandFlat(34, 68, 144, 48, false) +
        path('M56,42 Q68,30 80,42 Q92,30 104,42', LINE, 2.6) +
        path('M114,50 Q126,38 138,50 Q150,38 162,50', LINE, 2.6) +
        flowerMark(106, 92, 9) +
        t(106, 162, 'chim ăn', 'shorebirds', { size: 22, fill: RED });
    } else if (c === 4) {
      left += sandFlat(34, 56, 144, 60, false) +
        poly('106,114 114,72 138,64 166,78 174,114', ROCK, LINE, 1.8) +
        flowerMark(68, 86, 9) +
        t(106, 162, 'đổ đá lấp', 'rock fill', { size: 22, fill: RED });
    } else {
      left += sandFlat(34, 60, 144, 56, false) +
        rect(38, 36, 6, 36, '#a16207', BURROW, 1.4, 2) +
        rect(168, 36, 6, 36, '#a16207', BURROW, 1.4, 2) +
        flowerMark(84, 88, 9) + flowerMark(128, 88, 9) +
        t(106, 162, 'cọc mép', 'edge stakes', { size: 22, fill: AMBER });
    }
    var right;
    if (!show) {
      right = rect(210, 16, 174, 114, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
        t(297, 88, '?', '?', { size: 40, weight: 800, fill: RED });
    } else {
      var os = [40, 60, 60, 20, 20, 40];
      var cols = [AMBER, GREEN, GREEN, RED, RED, AMBER];
      right = meter(os[c], cols[c]);
    }
    return S.card(left + right + t(200, 212, 'Mẫu: 40\u00a0hang (giả sử)', 'Model: 40\u00a0holes (supposed)', { size: 22, fill: BORDER }), 256);
  }

  function g2Draw(c, show) {
    var left = rect(14, 16, 184, 114, BG, BORDER, 1.8, 10);
    if (c === 0) {
      left += sandFlat(34, 68, 144, 48, false) + dot(106, 86, 5, BURROW) +
        dot(98, 56, 4, SEA, SEA_S, 1.4) + dot(108, 44, 5, SEA, SEA_S, 1.4) + dot(116, 58, 3.5, SEA, SEA_S, 1.4) +
        t(106, 162, 'bọt sủi', 'bubbles', { size: 22, fill: SEA_S });
    } else if (c === 1) {
      left += sandFlat(34, 68, 144, 48, false) + dot(134, 88, 5, BURROW) +
        rect(54, 48, 30, 14, LINE, INK, 1.5, 4) +
        path('M64,74 Q74,82 84,74 M92,76 Q102,84 112,76', RED, 2.2) +
        t(106, 162, 'giậm chân', 'stomp', { size: 22, fill: RED });
    } else if (c === 2) {
      left += sandFlat(34, 68, 144, 48, false) + dot(96, 88, 4, BURROW) +
        path('M110,88 Q118,80 124,88 Q130,94 136,86', SAND_S, 5) +
        t(106, 162, 'cuộn cát', 'sand coil', { size: 22, fill: AMBER });
    } else if (c === 3) {
      left += sandFlat(34, 72, 144, 44, false) +
        wormInBurrow(106, 72, 40, 62, 34, true) +
        t(106, 162, 'vòng tua', 'tentacles', { size: 22, fill: WORM_S });
    } else if (c === 4) {
      left += sandFlat(34, 34, 144, 82, false) +
        rect(52, 66, 34, 14, WORM, WORM_S, 1.8, 7) +
        rect(104, 68, 56, 10, WORM, WORM_S, 1.8, 5) +
        t(106, 162, 'co duỗi', 'stretches', { size: 22, fill: WORM_S });
    } else {
      left += sandFlat(34, 64, 144, 52, false) +
        path('M58,64 L154,64', SAND_S, 3) +
        rect(86, 36, 40, 18, ROCK, LINE, 1.8, 3) +
        t(106, 162, 'lấp hố', 'fill hole', { size: 22, fill: BLUE });
    }
    var right;
    if (!show) {
      right = rect(210, 16, 174, 114, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
        t(297, 88, '?', '?', { size: 40, weight: 800, fill: RED });
    } else {
      var box = rect(210, 16, 174, 114, '#f1f5f9', GREEN, 2.2, 10);
      var pic = '';
      if (c === 0) {
        pic = sandFlat(228, 66, 138, 48, false) + wormInBurrow(297, 66, 46, 80, 26, false) +
          S.arrow(297, 62, 297, 34, SEA_S, 3.5) +
          t(297, 162, 'khí thoát', 'air out', { size: 22, fill: GREEN });
      } else if (c === 1) {
        pic = sandFlat(228, 52, 138, 62, false) + wormInBurrow(297, 52, 58, 86, 20, false) +
          S.arrow(297, 58, 297, 82, RED, 3.5) +
          t(297, 162, 'rút sâu', 'pulls down', { size: 22, fill: GREEN });
      } else if (c === 2) {
        pic = sandFlat(228, 60, 138, 54, false) + wormInBurrow(297, 60, 50, 72, 30, false) +
          path('M312,62 Q320,54 328,62', SAND_S, 5) +
          t(297, 162, 'nhả cát', 'cast sand', { size: 22, fill: GREEN });
      } else if (c === 3) {
        pic = sandFlat(228, 68, 138, 46, false) + wormInBurrow(297, 68, 42, 60, 32, true) +
          dot(280, 58, 3.5, FOOD) + dot(314, 58, 3.5, FOOD) +
          t(297, 162, 'gom vụn', 'gathers', { size: 22, fill: GREEN });
      } else if (c === 4) {
        pic = sandFlat(228, 44, 138, 70, false) + wormInBurrow(297, 44, 64, 66, 36, false) +
          t(297, 162, 'chui cát', 'burrows', { size: 22, fill: GREEN });
      } else {
        pic = sandFlat(228, 62, 138, 52, false) + flowerMark(266, 86, 8) + flowerMark(328, 86, 8) +
          t(297, 162, 'bãi phẳng', 'flat sand', { size: 22, fill: GREEN });
      }
      right = '<g class="found">' + box + pic + '</g>';
    }
    return S.card(left + right + t(200, 212, 'Đoán trước khi xem', 'Guess before seeing', { size: 22, fill: BORDER }), 256);
  }

  var GAMES = [
    {
      task: 'b8mt-t1',
      name: { vi: 'Bãi nhiều cửa hang hơn hay ít hơn?', en: 'More burrow openings or fewer?' },
      picks: [
        { vi: 'Nhiều hơn 40', en: 'More than 40' },
        { vi: 'Gần như vẫn thế', en: 'About the same' },
        { vi: 'Ít hơn 40', en: 'Fewer than 40' }
      ],
      cases: [
        { label: { vi: 'Đổi người đếm', en: 'New counter' }, answer: 1,
          ask: { vi: 'Giả sử đổi người cầm sổ đếm cửa hang, bãi giữ y nguyên. Số cửa hang trên 100\u00a0m² ra sao?', en: 'Suppose another person counts the openings on the same flat. What happens per 100\u00a0m²?' },
          why: { vi: 'Giả sử vẫn 40 cửa hang: đổi người ghi sổ không làm đổi số con trên bãi.', en: 'Still 40 openings (model): switching the counter does not change the sandflat.' } },
        { label: { vi: 'Thêm nhiều vụn', en: 'More food bits' }, answer: 0,
          ask: { vi: 'Giả sử vụn thức ăn trôi vô bãi nhiều hơn hẳn so với bãi mẫu. Số cửa hang ra sao?', en: 'Suppose far more food bits wash onto the sandflat than in the model. What happens?' },
          why: { vi: 'Giả sử lên 60 cửa hang: nguồn thức ăn dồi dào giúp bãi nuôi được nhiều con hơn.', en: 'Up to 60 openings (model): richer food lets the flat support more worms.' } },
        { label: { vi: 'Thả con giống', en: 'Seed young worms' }, answer: 0,
          ask: { vi: 'Giả sử người ta thả thêm nhiều con giống xuống bãi mẫu. Số cửa hang ra sao?', en: 'Suppose people seed many young worms onto the model flat. What happens?' },
          why: { vi: 'Giả sử lên 60 cửa hang: thả thêm con giống bổ sung trực tiếp số cá thể trong bãi.', en: 'Up to 60 openings (model): seeding directly adds more individuals to the flat.' } },
        { label: { vi: 'Đàn chim tới ăn', en: 'Hungry shorebirds' }, answer: 2,
          ask: { vi: 'Giả sử đàn chim nước tới ăn suốt mùa trên bãi mẫu. Số cửa hang ra sao?', en: 'Suppose flocks of shorebirds feed on the model flat all season. What happens?' },
          why: { vi: 'Giả sử còn 20 cửa hang: nhiều con bị chim ăn nên số hang trên bãi thưa đi.', en: 'Down to 20 openings (model): predation by birds lowers the number of worms.' } },
        { label: { vi: 'Đổ đá lấp bãi', en: 'Rocks dumped' }, answer: 2,
          ask: { vi: 'Giả sử một nửa bãi bị đổ đá lấp mất chỗ đào hang. Số cửa hang trên bãi ra sao?', en: 'Suppose half the flat is buried under dumped rocks. What happens to openings?' },
          why: { vi: 'Giả sử còn 20 cửa hang: mất một nửa mặt cát khiến bãi hẹp chỗ ở rõ rệt.', en: 'Down to 20 openings (model): burying half the sand removes living space.' } },
        { label: { vi: 'Cắm cọc mép bãi', en: 'Edge stakes' }, answer: 1,
          ask: { vi: 'Giả sử người ta cắm thêm mấy cọc tre nhỏ làm mốc ở mép bãi. Số cửa hang ra sao?', en: 'Suppose people stick a few bamboo marker stakes along the edge. What happens?' },
          why: { vi: 'Giả sử vẫn 40 cửa hang: vài cọc nhỏ ở mép không làm đổi mặt cát trong bãi.', en: 'Still 40 openings (model): a few edge stakes do not change the sandflat.' } }
      ]
    },
    {
      task: 'b8mt-t2',
      name: { vi: 'Dấu này nói gì?', en: 'What does this clue say?' },
      picks: [
        { vi: 'A', en: 'A' },
        { vi: 'B', en: 'B' },
        { vi: 'C', en: 'C' }
      ],
      cases: [
        { label: { vi: 'Bọt sủi li ti', en: 'Tiny bubbles' }, answer: 1,
          ask: { vi: 'Ở lỗ nhỏ trên cát có bọt sủi li ti. A: cát bị nắng hun nóng. B: nước và khí thoát ra ở cửa hang. C: xà bông ai đổ xuống bãi.',
            en: 'Tiny bubbles rise from a sand hole. A: sun-heated sand. B: water and air escape the burrow. C: soap spilled on the flat.' },
          why: { vi: 'Khi con vật cử động trong hang ẩm, nước và chút khí bị đẩy ra cửa hang tạo bọt li ti.', en: 'As the worm moves in its damp burrow, water and air escape through the opening.' } },
        { label: { vi: 'Giậm chân hết sủi', en: 'Stomp stops bubbles' }, answer: 2,
          ask: { vi: 'Giậm chân gần lỗ thì bọt hết sủi ngay. A: bọt gặp gió nên khô mất. B: nước biển vừa cạn hết. C: con vật thấy rung nên rút xuống.',
            en: 'Stomping nearby stops the bubbles at once. A: wind dried the bubbles. B: all seawater vanished. C: the worm felt the shake and pulled down.' },
          why: { vi: 'Sá sùng rất nhạy với rung động trên mặt cát nên rút sâu xuống hang ngay lập tức.', en: 'Sand worms sense vibrations in the sand and pull straight down their burrow.' } },
        { label: { vi: 'Cuộn cát nhỏ', en: 'Tiny sand coil' }, answer: 2,
          ask: { vi: 'Cạnh lỗ có cuộn cát nhỏ xíu. A: gió thổi gom lại thành cuộn. B: vỏ sò bị sóng nghiền nát. C: cát nó nuốt rồi nhả ra.',
            en: 'A tiny sand coil sits beside the hole. A: wind rolled it neatly. B: waves ground up shells. C: sand the worm swallowed and cast out.' },
          why: { vi: 'Nó nuốt cát lẫn vụn thức ăn, giữ phần ăn được rồi nhả cát sạch ra thành cuộn nhỏ.', en: 'It swallows sand with food bits, keeps the food, and casts clean sand back out.' } },
        { label: { vi: 'Vòng tua đầu', en: 'Ring of tentacles' }, answer: 0,
          ask: { vi: 'Quanh miệng sá sùng có vòng tua nhỏ. A: để gom thức ăn trên mặt cát. B: để bơi nhanh như vây cá. C: để cắn vỡ vỏ ốc cứng.',
            en: 'A ring of tiny tentacles surrounds its mouth. A: to gather food on the sand. B: to swim fast like fins. C: to crack hard shells.' },
          why: { vi: 'Vòng tua mềm quanh miệng giúp gom vụn thức ăn và cát mịn quanh cửa hang.', en: 'The soft tentacles around the mouth sweep up food bits and fine sand.' } },
        { label: { vi: 'Mình co duỗi', en: 'Body stretches' }, answer: 0,
          ask: { vi: 'Thân nó co ngắn rồi duỗi dài liên tục. A: nhờ cơ quanh thân mà chui trong cát. B: vì xương sống nó co giãn. C: để đổi màu cho giống cát.',
            en: 'Its body shortens and stretches in turn. A: body muscles push it through sand. B: its backbone stretches. C: to change colour like sand.' },
          why: { vi: 'Sá sùng không có xương; lớp cơ quanh thân co duỗi nhịp nhàng đẩy nó chui sâu trong cát.', en: 'It has no bones; muscles around its soft body contract and stretch to burrow.' } },
        { label: { vi: 'Lấp hố sau đào', en: 'Refill the hole' }, answer: 1,
          ask: { vi: 'Người đào xong gạt cát lấp hố lại. A: để giấu chỗ không ai biết. B: trả mặt bãi bằng để con khác ở tiếp. C: để lần sau dễ tìm lại chỗ cũ.',
            en: 'Diggers smooth sand back over the hole. A: to hide their spot. B: to restore a flat bed for other worms. C: to find the same spot later.' },
          why: { vi: 'Gạt cát lấp hố giữ mặt bãi ổn định để các con khác tiếp tục làm hang và sinh sống.', en: 'Refilling holes keeps the sandflat intact so remaining worms can keep burrowing.' } }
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
    draw: { path: path, rect: rect, dot: dot, poly: poly, sandFlat: sandFlat, wormInBurrow: wormInBurrow, flowerMark: flowerMark }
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
  KL.registerWidget('b8-peanut-worm/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
