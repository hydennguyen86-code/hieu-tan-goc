/* Widget: c8-salt-crackle/lab — Hai trò đoán trước về muối hột nổ lách tách khi rang. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, NEED = 4;
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d',
    LINE = '#334155', CLAY = '#c2410c', CLAY_DARK = '#7c2d12', WATER = '#3b82f6',
    SALT = '#e2e8f0', FINE = '#f8fafc', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mm|%|°C|phút|lần|câu|giọt)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mm|%|°C|min|times?|sentences?|drops?)(?![a-z])/g, '$1\u00a0$2');
  }
  function bi(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }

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

  function crystal(x, y, sz, drops, clear) {
    var fill = clear ? '#ffffff' : SALT;
    var s = rect(x, y, sz, sz, fill, INK, 1.5, 4);
    if (drops >= 1) s += dot(x + Math.round(sz * 0.35), y + Math.round(sz * 0.4), 2.5, WATER, null);
    if (drops >= 2) s += dot(x + Math.round(sz * 0.65), y + Math.round(sz * 0.62), 2.5, WATER, null);
    if (drops >= 3) s += dot(x + Math.round(sz * 0.52), y + Math.round(sz * 0.3), 2.2, WATER, null);
    return s;
  }

  function potScene(x, y, w, h, opts) {
    opts = opts || {};
    var s = rect(x, y, w, h, '#f8fafc', LINE, 1.5, 8);
    var cx = x + Math.round(w / 2);
    var potY = y + Math.round(h * 0.44), potW = Math.round(w * 0.58), potH = Math.round(h * 0.32);
    s += rect(cx - Math.round(potW * 0.46), potY + potH, Math.round(potW * 0.92), 16, '#94a3b8', INK, 1.3, 3);
    s += dot(cx - 16, potY + potH + 8, 4, AMBER, RED, 1) + dot(cx, potY + potH + 8, 4, AMBER, RED, 1) + dot(cx + 16, potY + potH + 8, 4, AMBER, RED, 1);
    var pFill = opts.blackPot ? '#475569' : CLAY;
    var pStroke = opts.blackPot ? INK : CLAY_DARK;
    s += rect(cx - Math.round(potW / 2), potY, potW, potH, pFill, pStroke, 1.8, 10);
    var sx = cx - Math.round(potW * 0.4);
    if (opts.fine) {
      for (var i = 0; i < 10; i++) s += rect(sx + 4 + (i % 5) * 14, potY + 5 + Math.floor(i / 5) * 8, 6, 6, FINE, LINE, 0.9, 1);
    } else {
      var nC = opts.doubleAmt ? 6 : 4;
      for (var j = 0; j < nC; j++) {
        var rx = sx + 3 + (j % 3) * 24, ry = potY + (j >= 3 ? -6 : 5);
        s += crystal(rx, ry, 16, opts.clear ? 0 : (opts.moreDrops ? 3 : 2), opts.clear);
      }
    }
    if (opts.sun) s += dot(x + w - 22, y + 22, 9, AMBER, CLAY, 1.4);
    if (opts.glass) {
      s += rect(cx - 34, y + 14, 68, 10, '#e0f2fe', BLUE, 1.4, 2);
      s += dot(cx - 14, y + 26, 2.2, WATER, null) + dot(cx, y + 26, 2.2, WATER, null) + dot(cx + 14, y + 26, 2.2, WATER, null);
    }
    if (opts.popcorn) s += dot(cx - 14, y + 28, 7, '#fef3c7', CLAY, 1.4) + dot(cx + 12, y + 26, 8, '#fde68a', CLAY, 1.4);
    if (opts.cracks) s += path('M' + (cx - 18) + ',' + (y + 24) + ' L' + (cx - 6) + ',' + (y + 34) + ' M' + (cx + 10) + ',' + (y + 24) + ' L' + (cx + 22) + ',' + (y + 36), RED, 2.2);
    if (opts.steam) {
      s += path('M' + (cx - 14) + ',' + (potY - 2) + ' Q' + (cx - 18) + ',' + (y + 20) + ' ' + (cx - 10) + ',' + (y + 12), WATER, 2);
      s += path('M' + (cx + 12) + ',' + (potY - 2) + ' Q' + (cx + 8) + ',' + (y + 20) + ' ' + (cx + 16) + ',' + (y + 12), WATER, 2);
    }
    return s;
  }

  var GAMES = [
    {
      id: 'compare',
      task: 'c8mr-t1',
      name: bi('Nồi muối nổ nhiều hơn hay ít hơn?', 'Does the pot crackle more or less?'),
      rule: bi('Mọi ca đều giả sử, đổi đúng một thứ so với nồi mẫu 500 g muối hột trắng đục, hạt vừa, lửa vừa. Con đoán trước rồi xem kết quả.',
        'All cases are supposed, changing one thing from the baseline pot of 500 g cloudy coarse salt, medium grains and heat. Guess first.'),
      choices: [
        bi('Nhiều hơn', 'More'),
        bi('Gần như vẫn thế', 'About the same'),
        bi('Ít hơn', 'Less')
      ],
      cases: [
        {
          id: 'g1-pot',
          ask: bi('Giả sử đổi nồi đất nâu sang nồi đất đen cùng cỡ, cùng độ dày; giữ nguyên muối và lửa.',
            'Suppose we swap the brown clay pot for a black clay pot of equal size and wall thickness; keep salt and fire equal.'),
          answer: 1,
          why: bi('Màu vỏ nồi không đổi lượng nước kín hay mức nóng trong hạt muối nên nổ gần như vẫn thế.',
            'Pot colour does not change trapped water or heating inside the salt, so crackling stays about the same.'),
          before: function () { return potScene(16, 16, 172, 136, {}) + potScene(212, 16, 172, 136, { blackPot: true }) + lab(102, 178, 'nồi nâu', 'brown pot', INK, 22) + lab(298, 178, 'nồi đen', 'black pot', INK, 22); },
          after: function () { return potScene(16, 16, 172, 136, { cracks: true }) + potScene(212, 16, 172, 136, { blackPot: true, cracks: true }) + '<g class="found">' + lab(200, 184, 'gần như vẫn thế', 'about the same', INK, 22) + '</g>'; }
        },
        {
          id: 'g1-fine',
          ask: bi('Giả sử thay 500 g muối hột bằng 500 g muối tinh hạt rất nhỏ, cùng nồi và cùng mức lửa.',
            'Suppose we replace 500 g coarse salt with 500 g fine tiny-grain salt in the same pot and heat.'),
          answer: 2,
          why: bi('Hạt muối tinh rất nhỏ, gần như không bọc giọt nước kín bên trong nên rang êm, nổ ít hơn hẳn.',
            'Fine salt grains are tiny and hold almost no trapped water drops, so crackling is much less.'),
          before: function () { return potScene(16, 16, 172, 136, {}) + potScene(212, 16, 172, 136, { fine: true }) + lab(102, 178, 'muối hột', 'coarse', INK, 22) + lab(298, 178, 'muối tinh', 'fine salt', INK, 22); },
          after: function () { return potScene(16, 16, 172, 136, { cracks: true }) + potScene(212, 16, 172, 136, { fine: true }) + '<g class="found">' + lab(200, 184, 'muối tinh nổ ít hơn', 'fine crackles less', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g1-clear',
          ask: bi('Giả sử chọn riêng những hạt muối hột trong veo, soi không thấy giọt nước kín bên trong.',
            'Suppose we pick only crystal-clear coarse salt grains with no visible trapped water drops inside.'),
          answer: 2,
          why: bi('Hạt trong veo chứa rất ít giọt nước bị nhốt nên khi nóng lên sẽ nổ ít hơn hạt trắng đục.',
            'Clear grains trap far fewer water drops, so they crackle much less than cloudy white grains.'),
          before: function () { return potScene(16, 16, 172, 136, {}) + potScene(212, 16, 172, 136, { clear: true }) + lab(102, 178, 'trắng đục', 'cloudy', INK, 22) + lab(298, 178, 'trong veo', 'clear', BLUE, 22); },
          after: function () { return potScene(16, 16, 172, 136, { cracks: true }) + potScene(212, 16, 172, 136, { clear: true }) + '<g class="found">' + lab(200, 184, 'hạt trong nổ ít hơn', 'clear crackles less', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g1-drops',
          ask: bi('Giả sử đổi sang mẻ muối hột cùng khối lượng nhưng mỗi hạt có nhiều giọt nước kín hơn.',
            'Suppose we switch to coarse salt of equal mass where each grain traps more water drops inside.'),
          answer: 0,
          why: bi('Mỗi hạt có thêm nhiều giọt nước bị nhốt hoá hơi ép thành hạt nên nồi nổ nhiều hơn.',
            'More trapped water drops vaporising inside each grain burst more walls, giving more crackling.'),
          before: function () { return potScene(16, 16, 172, 136, {}) + potScene(212, 16, 172, 136, { moreDrops: true }) + lab(102, 178, 'ít giọt', 'few drops', INK, 22) + lab(298, 178, 'nhiều giọt', 'more drops', BLUE, 22); },
          after: function () { return potScene(16, 16, 172, 136, { cracks: true }) + potScene(212, 16, 172, 136, { moreDrops: true, cracks: true, steam: true }) + '<g class="found">' + lab(200, 184, 'nổ nhiều hơn rõ', 'crackles much more', RED, 22) + '</g>'; }
        },
        {
          id: 'g1-double',
          ask: bi('Giả sử đổ lượng muối hột cùng loại nhiều gấp đôi vào nồi rộng hơn trên bếp lửa tương ứng.',
            'Suppose we pour twice as much of the same coarse salt into a wider pot over matching heat.'),
          answer: 0,
          why: bi('Gấp đôi lượng muối cùng loại nghĩa là gấp đôi số hạt mang giọt nước kín, nên tổng số tiếng nổ nhiều hơn.',
            'Doubling the same coarse salt doubles the grains holding trapped drops, producing more pops overall.'),
          before: function () { return potScene(16, 16, 172, 136, {}) + potScene(212, 16, 172, 136, { doubleAmt: true }) + lab(102, 178, '1 phần', '1x salt', INK, 22) + lab(298, 178, '2 phần', '2x salt', BLUE, 22); },
          after: function () { return potScene(16, 16, 172, 136, { cracks: true }) + potScene(212, 16, 172, 136, { doubleAmt: true, cracks: true, steam: true }) + '<g class="found">' + lab(200, 184, 'gấp đôi → nổ nhiều', '2x → more pops', RED, 22) + '</g>'; }
        },
        {
          id: 'g1-time',
          ask: bi('Giả sử rang mẻ muối hột y hệt vào buổi chiều thay vì buổi sáng, cùng nồi và mức lửa.',
            'Suppose we roast an identical batch of coarse salt in the afternoon instead of the morning, same pot and heat.'),
          answer: 1,
          why: bi('Giờ rang buổi sáng hay buổi chiều không làm đổi lượng giọt nước kín hay độ nóng của nồi.',
            'Morning or afternoon does not change the trapped water inside the salt or the pot heat.'),
          before: function () { return potScene(16, 16, 172, 136, {}) + potScene(212, 16, 172, 136, { sun: true }) + lab(102, 178, 'buổi sáng', 'morning', INK, 22) + lab(298, 178, 'buổi chiều', 'afternoon', INK, 22); },
          after: function () { return potScene(16, 16, 172, 136, { cracks: true }) + potScene(212, 16, 172, 136, { sun: true, cracks: true }) + '<g class="found">' + lab(200, 184, 'gần như vẫn thế', 'about the same', INK, 22) + '</g>'; }
        }
      ]
    },
    {
      id: 'clues',
      task: 'c8mr-t2',
      name: bi('Dấu này nói gì?', 'What does this clue say?'),
      rule: bi('Đọc từng dấu hiệu quanh nồi muối rồi chọn một trong ba ý A, B, C.',
        'Read each observation around the salt pot, then pick Option A, B, or C.'),
      choices: [bi('Ý A', 'Option A'), bi('Ý B', 'Option B'), bi('Ý C', 'Option C')],
      cases: [
        {
          id: 'g2-loupe',
          ask: bi('Soi kính lúp hạt muối hột thấy bọt và giọt nhỏ nằm kín trong lòng hạt. A: Muối đã cháy · B: Hạt không tan · C: Nước bị nhốt lúc hạt lớn lên.',
            'Under a magnifier, tiny bubbles and drops sit sealed inside a coarse grain. A: Salt burned · B: Won’t dissolve · C: Water trapped while growing.'),
          answer: 2,
          why: bi('Khi tinh thể muối kết tinh lớn dần từ nước biển, nó bọc kín luôn các giọt nước mặn bên trong.',
            'As a salt crystal grows from seawater, it seals tiny drops of salty water inside.'),
          before: function () { return rect(18, 16, 364, 134, '#f8fafc', LINE, 1.5, 8) + crystal(166, 48, 68, 3, false) + lab(200, 180, 'giọt nhỏ trong hạt?', 'drops inside?', BLUE, 22); },
          after: function () { return rect(18, 16, 364, 134, '#f8fafc', LINE, 1.5, 8) + crystal(166, 48, 68, 3, false) + '<g class="found">' + lab(200, 184, 'C: nước kín lúc lớn', 'C: trapped growing', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g2-glass',
          ask: bi('Đặt tấm kính nguội phía trên nồi muối đang nóng thì mặt kính mờ hơi nước. A: Nước từ muối bay ra · B: Muối hoá thành kính · C: Nồi tự sinh nước.',
            'A cool glass held above the hot salt pot mists up with moisture. A: Water escapes the salt · B: Salt turns to glass · C: The pot makes water.'),
          answer: 0,
          why: bi('Hơi nước thoát ra từ các hạt muối đang nóng gặp mặt kính nguội liền đọng thành lớp mờ.',
            'Water vapour escaping the heated salt condenses into mist on the cooler glass.'),
          before: function () { return potScene(18, 16, 364, 136, { glass: true, steam: true }) + lab(200, 180, 'kính mờ hơi nước?', 'glass misty?', BLUE, 22); },
          after: function () { return potScene(18, 16, 364, 136, { glass: true, steam: true }) + '<g class="found">' + lab(200, 184, 'A: nước từ muối bay', 'A: water escapes', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g2-recryst',
          ask: bi('Hoà vụn muối sau khi rang vào nước, để bay hơi lại ra hạt vuông vị mặn. A: Vẫn là muối, không chất mới · B: Đã thành tro · C: Mất vị mặn.',
            'Dissolving roasted salt crumbs in water and evaporating yields salty cubes again. A: Still salt, no new substance · B: Turned to ash · C: Lost saltiness.'),
          answer: 0,
          why: bi('Thu lại đúng tinh thể muối vuông mặn chứng tỏ khi rang không sinh chất mới, chỉ biến đổi vật lí.',
            'Recovering salty cubic crystals shows no new substance formed — only a physical change.'),
          before: function () { return rect(18, 16, 364, 134, '#f8fafc', LINE, 1.5, 8) + crystal(110, 56, 38, 0, true) + S.arrow(166, 75, 228, 75, BLUE, 3.2) + crystal(248, 56, 38, 0, true) + lab(200, 180, 'lại ra hạt vuông?', 'cubes again?', BLUE, 22); },
          after: function () { return rect(18, 16, 364, 134, '#f8fafc', LINE, 1.5, 8) + crystal(110, 56, 38, 0, true) + S.arrow(166, 75, 228, 75, GREEN, 3.2) + crystal(248, 56, 38, 0, true) + '<g class="found">' + lab(200, 184, 'A: vẫn là muối mặn', 'A: still salt', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g2-corn',
          ask: bi('Hạt bắp rang đổi mùi, đổi vị, hoà nước không trở lại hạt cũ. A: Chỉ vỡ cơ học · B: Có biến đổi hoá học · C: Không có hơi nước.',
            'Popped corn changes smell and taste and cannot turn back in water. A: Only cracking · B: Chemical change too · C: No water vapour.'),
          answer: 1,
          why: bi('Hạt bắp vừa có hơi nước làm bung vỏ vừa chín tạo chất mới đổi mùi vị, nên có biến đổi hoá học.',
            'Popcorn bursts from steam and cooks into new substances with new smell and taste — a chemical change.'),
          before: function () { return potScene(18, 16, 364, 136, { popcorn: true }) + lab(200, 180, 'bắp đổi mùi, vị?', 'corn smell?', BLUE, 22); },
          after: function () { return potScene(18, 16, 364, 136, { popcorn: true, steam: true }) + '<g class="found">' + lab(200, 184, 'B: biến đổi hoá học', 'B: chemical too', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g2-shards',
          ask: bi('Hạt muối to vỡ thành nhiều vụn nhỏ có góc cạnh sắc. A: Muối đã chảy lỏng · B: Bị ép từ bên trong mà nứt · C: Do muỗng đập vỡ.',
            'A big salt grain breaks into many sharp-edged shards. A: Salt melted · B: Cracked by inside pressure · C: Crushed by a spoon.'),
          answer: 1,
          why: bi('Hơi nước bị nhốt ép mạnh từ trong lòng tinh thể làm hạt muối nứt toác thành nhiều mảnh vụn.',
            'Trapped steam pushes outward from inside the crystal until it cracks into sharp shards.'),
          before: function () { return rect(18, 16, 364, 134, '#f8fafc', LINE, 1.5, 8) + rect(148, 56, 22, 22, SALT, INK, 1.4, 2) + rect(186, 46, 24, 20, SALT, INK, 1.4, 2) + rect(222, 68, 22, 24, SALT, INK, 1.4, 2) + lab(200, 180, 'mảnh góc cạnh?', 'sharp shards?', BLUE, 22); },
          after: function () { return rect(18, 16, 364, 134, '#f8fafc', LINE, 1.5, 8) + rect(148, 56, 22, 22, SALT, INK, 1.4, 2) + rect(186, 46, 24, 20, SALT, INK, 1.4, 2) + rect(222, 68, 22, 24, SALT, INK, 1.4, 2) + path('M186,42 Q192,24 198,18', WATER, 2) + '<g class="found">' + lab(200, 184, 'B: ép từ trong nứt', 'B: inside push', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g2-quiet',
          ask: bi('Tiếng lách tách thưa dần rồi im hẳn dù lửa bếp vẫn giữ nguyên. A: Muối đã chảy hết · B: Bếp tự tắt lạnh · C: Phần lớn giọt nước đã thoát ra.',
            'Crackling slows down and stops even though the fire stays steady. A: Salt melted · B: Fire cooled · C: Most trapped water escaped.'),
          answer: 2,
          why: bi('Khi phần lớn giọt nước kín trong các hạt muối đã hoá hơi thoát ra, không còn sức ép làm nứt hạt nữa.',
            'Once most trapped water drops have escaped as vapour, little pressure remains to crack grains.'),
          before: function () { return potScene(18, 16, 364, 136, { fine: true }) + lab(200, 180, 'lửa giữ mà im?', 'steady yet quiet?', BLUE, 22); },
          after: function () { return potScene(18, 16, 364, 136, { fine: true }) + '<g class="found">' + lab(200, 184, 'C: nước đã thoát', 'C: water escaped', GREEN, 22) + '</g>'; }
        }
      ]
    }
  ];

  var AGAIN = bi(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = bi(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = bi(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? bi(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, biEl = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-salt-crackle-w', '.c8mr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8mr .wk-seg{flex-wrap:wrap}.c8mr .wk-seg button{min-height:46px;min-width:48px}.c8mr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8mr'), redraw = [];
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
          if (b.was !== key) { clear(b.el).appendChild(biEl(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [biEl(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 214, {
      alt: bi('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', bi('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', bi('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: bi(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', bi('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: GAMES[st.game].choices[i] };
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
      if (!s) return bi('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return bi('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(bi('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? bi('Đúng. ', 'Right. ') : bi('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      var c = now();
      clear(rule).appendChild(biEl(GAMES[st.game].rule));
      clear(say).appendChild(biEl(c.ask));
      pic.innerHTML = '<rect width="400" height="214" rx="16" fill="#f1f5f9"/>' + (st.shown[st.game] ? c.after() : c.before());
      clear(msg).appendChild(biEl(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('c8-salt-crackle/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
