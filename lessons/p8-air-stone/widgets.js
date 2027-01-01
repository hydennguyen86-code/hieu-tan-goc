/* Widget for p8-air-stone: (1) change one thing on a supposed model aquarium (air stone at 40 cm
 * depth, pump running steadily) and predict whether bubbles come out weaker, about the same, or
 * stronger; (2) identify whether a short clue describes A. Water pressure, B. Air pressure, or
 * C. Upward push. Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kPa|Pa|dB|N\/m³|phút|tháng|lần|viên|câu|vạch|nhánh)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kPa|Pa|dB|N\/m³|min|months?|times?|stones?|cases?|marks?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', WATER = '#bae6fd', SKY = '#e0f2fe', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706', PUMP = '#1e3a8a', TUBE = '#ea580c',
    STONE = '#94a3b8', FISH = '#f97316';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.6"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** Small orange aquarium fish. */
  function fish(cx, cy, dir) {
    var d = dir || 1;
    var s = '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="9" ry="5" fill="' + FISH + '" stroke="#c2410c" stroke-width="1.2"/>';
    s += '<polygon points="' + r1(cx - 8 * d) + ',' + r1(cy) + ' ' + r1(cx - 15 * d) + ',' + r1(cy - 5) + ' ' + r1(cx - 15 * d) + ',' + r1(cy + 5) + '" fill="' + FISH + '"/>';
    s += dot(cx + 4 * d, cy - 1, 1.3, INK);
    return s;
  }

  /** Aquarium tank with dark-grey frame, light-blue water, optional gravel, pump on upper shelf,
   *  orange air tube, grey air stone, white-blue bubbles and orange fish. */
  function tank(x, y, w, h, opts) {
    opts = opts || {};
    var waterTop = y + (opts.waterOff != null ? opts.waterOff : 26);
    var stoneY = y + (opts.stoneOff != null ? opts.stoneOff : h - 34);
    var stoneX = x + (opts.stoneX != null ? opts.stoneX : w * 0.56);
    var s = '<g class="tank" data-depth="' + (opts.depthTag || '') + '">';
    /* Optional backdrop poster behind tank */
    if (opts.backdrop) {
      s += rect(x + 4, y + 6, w - 8, h - 12, '#fef9c3', '#ca8a04', 1.4, 3);
      s += '<path d="M' + r1(x + 12) + ',' + r1(y + h - 14) + ' Q' + r1(x + w * 0.4) + ',' + r1(y + 34) + ' ' + r1(x + w * 0.7) + ',' + r1(y + h - 14) + ' Z" fill="#86efac" opacity="0.6"/>';
    } else {
      s += rect(x, y, w, h, '#ffffff', null, 0, 4);
    }
    /* Water body */
    s += rect(x + 2, waterTop, w - 4, y + h - waterTop - 2, WATER, null, 0, 2);
    s += path('M' + r1(x + 2) + ',' + r1(waterTop) + ' H' + r1(x + w - 2), SURF, 2);
    /* Gravel strip at bottom */
    var gravelCol = opts.gravel || '#cbd5e1';
    s += rect(x + 2, y + h - 10, w - 4, 8, gravelCol, null, 0, 1);
    /* Tank outline (open top) */
    s += path('M' + r1(x) + ',' + r1(y) + ' V' + r1(y + h) + ' H' + r1(x + w) + ' V' + r1(y), LINE, 2.6, ' stroke-linecap="round" stroke-linejoin="round"');
    /* Fish */
    if (opts.fish !== false) {
      s += fish(x + w * 0.28, waterTop + 20, 1);
    }
    /* Pump on shelf above water if requested */
    if (opts.pump) {
      var px = x - 34, py = y - 8;
      s += path('M' + r1(px - 4) + ',' + r1(py + 22) + ' H' + r1(px + 30), LINE, 2.4);
      s += rect(px, py, 26, 20, PUMP, '#172554', 1.6, 5);
      /* Orange tube from pump up over tank rim down to stone */
      s += path('M' + r1(px + 26) + ',' + r1(py + 10) +
        ' Q' + r1(x + 12) + ',' + r1(py - 4) + ' ' + r1(x + 12) + ',' + r1(y + 10) +
        ' V' + r1(stoneY) + ' H' + r1(stoneX - 8), TUBE, 2.6, ' stroke-linecap="round" stroke-linejoin="round"');
    } else if (opts.tube !== false) {
      /* Tube entering from top-left inside tank */
      s += path('M' + r1(x + 10) + ',' + r1(y - 6) + ' V' + r1(stoneY) + ' H' + r1(stoneX - 8), TUBE, 2.6, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    /* Grey cylindrical air stone */
    s += rect(stoneX - 8, stoneY - 5, 18, 10, STONE, LINE, 1.5, 4);
    /* Bubbles */
    var bMode = opts.bubbles || 'none';
    if (bMode === 'strong') {
      var ptsS = [[0, -12, 4.5], [-5, -22, 4], [5, -26, 4.5], [-2, -36, 5], [6, -42, 4], [-6, -48, 4.5], [2, -56, 5]];
      ptsS.forEach(function (p) {
        if (stoneY + p[1] > waterTop + 5) s += dot(stoneX + p[0], stoneY + p[1], p[2], '#ffffff', BLUE);
      });
    } else if (bMode === 'mid') {
      var ptsM = [[0, -14, 3.8], [4, -28, 4], [-3, -42, 3.8], [2, -54, 4]];
      ptsM.forEach(function (p) {
        if (stoneY + p[1] > waterTop + 5) s += dot(stoneX + p[0], stoneY + p[1], p[2], '#ffffff', BLUE);
      });
    } else if (bMode === 'weak') {
      var ptsW = [[0, -16, 2.6], [2, -38, 2.6]];
      ptsW.forEach(function (p) {
        if (stoneY + p[1] > waterTop + 5) s += dot(stoneX + p[0], stoneY + p[1], p[2], '#ffffff', BLUE);
      });
    }
    s += '</g>';
    return s;
  }

  /* ---------- Game 1: Stronger or weaker bubbles? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var BUB_OPTS = [
    q('Yếu hơn', 'Weaker'),
    q('Gần như vẫn thế', 'About the same'),
    q('Mạnh hơn', 'Stronger')
  ];
  var BUB_SHORT = [
    q('Bọt yếu hơn', 'Weaker'),
    q('Gần như cũ', 'About same'),
    q('Bọt mạnh hơn', 'Stronger')
  ];
  function bCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'bub', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: BUB_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var BUB_CASES = [
    bCase('b1', 'gravel', 'Đổi màu sỏi', 'New gravel', 1,
      q('Giả sử hồ mẫu đổi lớp sỏi dưới đáy từ màu xám sang màu vàng, giữ nguyên độ sâu viên đá 40 cm. Bọt ra thế nào?',
        'Suppose the model tank swaps grey bottom gravel for yellow gravel while the stone stays 40 cm deep. How do bubbles change?'),
      q('Độ sâu viên đá tính từ mặt nước vẫn là 40 cm, màu sỏi không đổi áp suất nước nên bọt gần như vẫn thế.',
        'The stone is still 40 cm below the surface; gravel colour does not change water pressure, so bubbles stay about the same.')),
    bCase('b2', 'deep80', 'Sâu 80 cm', 'Deep 80 cm', 0,
      q('Giả sử thả viên đá từ độ sâu 40 cm xuống sâu 80 cm, máy vẫn chạy đều. Bọt ra thế nào?',
        'Suppose the air stone is lowered from 40 cm down to 80 cm while the pump runs steadily. How do bubbles change?'),
      q('Độ sâu viên đá tăng lên 80 cm nên áp suất nước ép mạnh hơn, khiến bọt ra yếu hơn.',
        'Depth below the surface increases to 80 cm, so water presses harder and bubbles come out weaker.')),
    bCase('b3', 'addWater', 'Thêm 20 cm', 'Add 20 cm', 0,
      q('Giả sử viên đá nằm yên, châm thêm nước cho mực nước cao thêm 20 cm so với hồ mẫu. Bọt ra thế nào?',
        'Suppose the stone stays still while water is added so the surface rises 20 cm higher. How do bubbles change?'),
      q('Mực nước cao thêm 20 cm làm viên đá nằm sâu 60 cm tính từ mặt nước, nước ép mạnh hơn nên bọt yếu hơn.',
        'Raising the surface by 20 cm puts the stone 60 cm below the surface, so water presses harder and bubbles weaken.')),
    bCase('b4', 'lift15', 'Lên 15 cm', 'Lift 15 cm', 2,
      q('Giả sử kéo viên đá từ độ sâu 40 cm lên gần mặt nước, còn sâu 15 cm. Bọt ra thế nào?',
        'Suppose the stone is lifted from 40 cm up closer to the surface, at 15 cm depth. How do bubbles change?'),
      q('Độ sâu viên đá tính từ mặt nước giảm còn 15 cm nên nước ép yếu đi, bọt ra mạnh hơn.',
        'Depth below the surface drops to 15 cm, so water presses less and bubbles come out stronger.')),
    bCase('b5', 'lowerWater', 'Hạ 20 cm', 'Drop 20 cm', 2,
      q('Giả sử viên đá nằm yên, người lớn rút bớt nước cho mực nước hạ xuống 20 cm. Bọt ra thế nào?',
        'Suppose the stone stays still while an adult drains water so the surface drops 20 cm. How do bubbles change?'),
      q('Mực nước hạ 20 cm làm viên đá chỉ còn sâu 20 cm tính từ mặt nước, nước ép yếu đi nên bọt mạnh hơn.',
        'Lowering the surface by 20 cm leaves the stone only 20 cm below the surface, so water presses less and bubbles strengthen.')),
    bCase('b6', 'poster', 'Dán hình hồ', 'Back poster', 1,
      q('Giả sử dán thêm tấm hình cây thuỷ sinh lên mặt ngoài thành sau của hồ mẫu. Bọt ra thế nào?',
        'Suppose a plant poster is taped onto the outside back wall of the model tank. How do bubbles change?'),
      q('Độ sâu viên đá tính từ mặt nước vẫn là 40 cm, tấm hình ngoài hồ không đổi áp suất nước nên bọt gần như vẫn thế.',
        'Depth below the surface is still 40 cm; an outside poster does not change water pressure, so bubbles stay about the same.'))
  ];

  /* ---------- Game 2: Which one is this clue about? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var CLUE_OPTS = [
    q('A. Áp suất nước', 'A. Water pressure'),
    q('B. Áp suất khí', 'B. Air pressure'),
    q('C. Lực đẩy lên', 'C. Upward push')
  ];
  var CLUE_ROWS = [
    ['A', 'Áp suất nước', 'Water pressure'],
    ['B', 'Áp suất khí', 'Air pressure'],
    ['C', 'Lực đẩy lên', 'Upward push']
  ];
  function cCase(id, badgeVi, badgeEn, answer, ask, why) {
    return {
      id: id, game: 'clue', badge: q(badgeVi, badgeEn),
      keys: [0, 1, 2], opts: CLUE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var CLUE_CASES = [
    cCase('f1', 'Tăng khi đá sâu hơn', 'Grows when deeper', 0,
      q('Câu này đang nói tới cái nào: “Tăng lên khi viên đá nằm sâu hơn”?',
        'Which one does this describe: “Increases when the air stone sits deeper”?'),
      q('Nước càng sâu thì ép càng mạnh, đó là áp suất chất lỏng (áp suất nước).',
        'Deeper water presses harder; that is liquid pressure (water pressure).')),
    cCase('f2', 'Làm bọt nổi lên mặt', 'Makes bubbles rise', 2,
      q('Câu này đang nói tới cái nào: “Làm bọt nổi lên mặt nước”?',
        'Which one does this describe: “Makes bubbles rise to the water surface”?'),
      q('Khi đã ra khỏi lỗ viên đá, lực đẩy lên của nước đẩy bọt nổi lên mặt thoáng.',
        'Once free of the stone, the upward push of water lifts bubbles to the surface.')),
    cCase('f3', 'Bọt nhẹ hơn nước', 'Bubbles lighter', 2,
      q('Câu này đang nói tới cái nào: “Có được vì bọt nhẹ hơn nhiều so với phần nước nó chiếm chỗ”?',
        'Which one does this describe: “Comes from bubbles being far lighter than the water they displace”?'),
      q('Vì bọt khí nhẹ hơn phần nước nó chiếm chỗ nên nước tạo ra lực đẩy lên.',
        'Because air bubbles are much lighter than the displaced water, water exerts an upward push.')),
    cCase('f4', 'Máy tạo trong ống', 'Pump makes in tube', 1,
      q('Câu này đang nói tới cái nào: “Do máy tạo ra trong ống”?',
        'Which one does this describe: “Created inside the tube by the pump”?'),
      q('Máy sủi ép không khí vô ống, tạo nên áp suất khí bên trong ống dẫn.',
        'The bubbler pump squeezes air into the tube, creating air pressure inside it.')),
    cCase('f5', 'Đủ lớn thì bọt ra', 'Big enough for bubbles', 1,
      q('Câu này đang nói tới cái nào: “Phải đủ lớn thì bọt mới ra được”?',
        'Which one does this describe: “Must be large enough for bubbles to come out”?'),
      q('Áp suất khí trong ống phải lớn hơn áp suất nước ở viên đá thì bọt mới thoát ra được.',
        'Air pressure in the tube must beat water pressure at the stone for bubbles to exit.')),
    cCase('f6', 'Tính bằng d × h', 'Found by d × h', 0,
      q('Câu này đang nói tới cái nào: “Tính bằng trọng lượng riêng nhân độ sâu”?',
        'Which one does this describe: “Calculated as specific weight times depth”?'),
      q('Công thức p = d × h dùng để tính áp suất nước ở độ sâu h.',
        'The formula p = d × h gives water pressure at depth h.'))
  ];

  var GAMES = [
    {
      id: 'bub', task: 'p8sd-t1',
      name: q('Bọt mạnh hay yếu?', 'Stronger or weaker bubbles?'),
      rule: q('Hồ mẫu giả sử: viên đá ở độ sâu 40 cm, máy chạy đều. Mỗi ca đổi đúng một thứ; đoán bọt ra mạnh hay yếu hơn.',
        'Supposed model tank: air stone at 40 cm depth, steady pump. Each case changes one thing; predict bubble strength.'),
      cases: BUB_CASES
    },
    {
      id: 'clue', task: 'p8sd-t2',
      name: q('Đang nói tới cái nào?', 'Which one is this about?'),
      rule: q('Đọc từng ý về máy sủi hồ cá rồi chọn đúng: A. Áp suất nước, B. Áp suất khí hay C. Lực đẩy lên.',
        'Read each aquarium bubbler clue and pick: A. Water pressure, B. Air pressure, or C. Upward push.'),
      cases: CLUE_CASES
    }
  ];

  var NEED = 4;

  function drawBub(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    /* Left: event picture (NO bubble result shown) */
    var leftOpts = { waterOff: 32, stoneOff: 78, bubbles: 'none' };
    if (c.kind === 'gravel') leftOpts.gravel = '#fde047';
    else if (c.kind === 'deep80') leftOpts.stoneOff = 114;
    else if (c.kind === 'addWater') { leftOpts.waterOff = 12; leftOpts.stoneOff = 96; }
    else if (c.kind === 'lift15') leftOpts.stoneOff = 50;
    else if (c.kind === 'lowerWater') { leftOpts.waterOff = 58; leftOpts.stoneOff = 84; }
    else if (c.kind === 'poster') leftOpts.backdrop = true;
    s += tank(36, 26, 132, 136, leftOpts);
    s += path('M200,14 V170', '#cbd5e1', 2);

    /* Right: ? before guess; tank with result bubbles after guess */
    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'weak' : c.answer === 1 ? 'mid' : 'strong';
      var rightOpts = {
        waterOff: leftOpts.waterOff, stoneOff: leftOpts.stoneOff,
        gravel: leftOpts.gravel, backdrop: leftOpts.backdrop, bubbles: st
      };
      s += '<g class="found" data-state="' + st + '">' + tank(234, 26, 132, 136, rightOpts) + '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Bọt ra sao?', 'Bubbles?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = BUB_SHORT[c.answer];
      var rCol = c.answer === 0 ? RED : c.answer === 1 ? SLATE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawClue(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    s += rect(14, 8, 372, 56, '#ffffff', SURF, 2.2, 10) +
      KL.svg.t(200, 32, c.badge.vi, c.badge.en, { size: 22, weight: 800, fill: BLUE });
    if (done) {
      s += '<rect class="best" x="12" y="' + (74 + 66 * c.answer) + '" width="376" height="60" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    CLUE_ROWS.forEach(function (row, i) {
      var yc = 104 + 66 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += rect(22, yc - 20, 40, 40, SKY, SLATE, 1.8, 8) +
        KL.svg.t(42, yc + 8, row[0], row[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(208, yc - 4, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + CLUE_ROWS.map(function (_, i) {
        var yc = 104 + 66 * i;
        return i === c.answer ? checkMark(364, yc) : crossMark(364, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'bub' ? drawBub(c, done) : drawClue(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-air-stone-w', '.p8sd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8sd .wk-seg{flex-wrap:wrap}.p8sd .wk-seg button{min-height:46px;min-width:48px}.p8sd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8sd'), redraw = [];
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

    var pic = KL.svg.create(400, 280, {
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
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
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
      var c = now();
      pic.setAttribute('viewBox', c.game === 'bub' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, BUB_CASES: BUB_CASES, CLUE_CASES: CLUE_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, fish: fish, tank: tank,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-air-stone/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
