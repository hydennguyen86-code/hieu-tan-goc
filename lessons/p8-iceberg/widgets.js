/* Widget for p8-iceberg: (1) where does the water level go when ice changes, (2) which experiment fairly answers the question.
 * Every guess comes before its result; only the first guess of a case counts. All sizes are made up for fresh water.
 * The drawing functions are pure (SVG strings) and are reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg\/m³|g\/cm³|N\/m³|N\/kg|m³|m²|cm³|cm²|cm|mm|m|kg|g|N|L|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg\/m³|g\/cm³|N\/m³|N\/kg|m³|m²|cm³|cm²|cm|mm|m|kg|g|N|L|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', WATER = '#bae6fd', SURF = '#0284c7',
    ICE = '#e0f2fe', ICE_EDGE = '#0369a1', RED = '#dc2626', BLUE = '#1d4ed8',
    GREEN = '#15803d', ORANGE = '#ea580c', ROCK = '#a8a29e', WOOD = '#b45309',
    SUN = '#f59e0b', SHADE = '#cbd5e1';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function poly(points, fill, stroke, sw, extra) {
    return '<polygon points="' + points + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + (extra || '') + '/>';
  }
  function cup(x, y, w, h) {
    return path('M' + r1(x) + ',' + r1(y) + ' V' + r1(y + h) + ' H' + r1(x + w) + ' V' + r1(y), LINE, 3, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function water(x, y, w, h) {
    return rect(x, y, w, h, WATER, null, 0, 2) + path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), SURF, 3);
  }
  function ice(x, y, w, h) {
    return rect(x, y, w, h, ICE, ICE_EDGE, 2, 5) +
      path('M' + r1(x + 7) + ',' + r1(y + 8) + ' L' + r1(x + w * 0.45) + ',' + r1(y + 8), '#ffffff', 3, ' stroke-linecap="round"');
  }
  function markLine(x1, x2, y, color) {
    return path('M' + r1(x1) + ',' + r1(y) + ' H' + r1(x2), color || RED, 2.5, ' stroke-dasharray="6 4"');
  }
  function checkMark(x, y) {
    return path('M' + r1(x - 10) + ',' + r1(y) + ' L' + r1(x - 2) + ',' + r1(y + 9) + ' L' + r1(x + 12) + ',' + r1(y - 9),
      GREEN, 5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y) {
    return path('M' + r1(x - 9) + ',' + r1(y - 9) + ' L' + r1(x + 9) + ',' + r1(y + 9) +
      ' M' + r1(x + 9) + ',' + r1(y - 9) + ' L' + r1(x - 9) + ',' + r1(y + 9),
      RED, 5, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Where does the water go? ----------
   * Options: 0 = Rises, 1 = Stays level, 2 = Drops.
   * Answer sequence: [1, 1, 0, 0, 2, 2] (rhythm-proof for NEED = 4, 2 of each outcome). */
  var DIR_OPTS = [
    q('Dâng lên', 'Rises'),
    q('Giữ nguyên', 'Stays level'),
    q('Hạ xuống', 'Drops')
  ];
  var DIR_KEYS = ['rise', 'same', 'drop'];

  function lvCase(id, scene, answer, afterVi, afterEn, ask, why) {
    return {
      id: id, game: 'level', scene: scene, answer: answer, dir: DIR_KEYS[answer],
      keys: [0, 1, 2], opts: DIR_OPTS,
      afterLabel: q(afterVi, afterEn), ask: ask, why: why
    };
  }

  var LEVEL = [
    lvCase('l1', 'one-float', 1, 'sau khi tan', 'after melting',
      q('Một cục đá nước ngọt lớn đang nổi yên giữa ca nước ngọt. Chờ đá tan hết, mực nước thế nào?',
        'One large freshwater ice block floats at rest in fresh water. After it melts, what happens to the water level?'),
      q('Đá đang nổi chiếm chỗ lượng nước nặng bằng nó, nên tan ra lấp vừa đúng phần chìm và mực nước giữ nguyên.',
        'Floating ice displaces its own weight of water, so its meltwater fills the submerged pocket and the level stays steady.')),
    lvCase('l2', 'three-float', 1, 'sau khi tan', 'after melting',
      q('Ba viên đá nước ngọt nhỏ nổi tự do trong cốc nước ngọt. Chờ cả ba viên tan hết, mực nước đi đâu?',
        'Three small freshwater ice cubes float freely in a cup of fresh water. Once all three melt, where does the level go?'),
      q('Mỗi viên nổi đều đã chiếm sẵn phần nước bằng lượng nước nó tan thành, nên nhiều viên nhỏ tan hết mực vẫn giữ nguyên.',
        'Each floating cube already displaced its own meltwater volume, so melting all three leaves the water level unchanged.')),
    lvCase('l3', 'shelf-land', 0, 'sau khi tan', 'after melting',
      q('Khối đá đặt trên chiếc kệ nhựa khô bắc ngang trên miệng khay nước ngọt. Khi đá tan chảy hết xuống khay, mực nước ra sao?',
        'An ice block sits on a dry plastic rack above a tray of fresh water. When it melts into the tray, what happens?'),
      q('Khối đá nằm hẳn trên kệ nên trước đó chưa chiếm chỗ nước. Nước tan chảy xuống là thêm nước mới nên mực dâng lên.',
        'Ice on the rack displaced no water beforehand. Meltwater dripping down adds new water, so the level rises.')),
    lvCase('l4', 'shallow-grounded', 0, 'sau khi tan', 'after melting',
      q('Một khối đá cao đứng tựa hẳn xuống đáy khay nước ngọt rất nông, nước chỉ ngập chút chân đá. Khi đá tan hết, mực nước đi đâu?',
        'A tall ice block rests firmly on the bottom of a very shallow freshwater tray, barely wetted at the base. Once it melts, what happens?'),
      q('Đáy khay đỡ phần lớn sức nặng nên đá mới chiếm rất ít chỗ nước. Khi tan hết, lượng nước sinh ra nhiều hơn chỗ từng ngập nên mực dâng lên.',
        'The tray bottom held most of its weight, so it displaced little water. Melting produces more water than the wetted slice, so the level rises.')),
    lvCase('l5', 'lift-out', 2, 'sau khi nhấc', 'after lifting',
      q('Một viên đá lớn đang nổi yên trong cốc nước ngọt. Dùng kẹp nhấc hẳn viên đá ra đặt sang chiếc đĩa bên cạnh. Mực nước trong cốc đổi thế nào?',
        'A large ice block floats at rest in a freshwater cup. You lift it completely out onto a plate beside the cup. How does the level change?'),
      q('Nhấc hẳn viên đá ra khỏi cốc làm mất phần nước từng bị nó chiếm chỗ, nên nước tụt xuống bù lại chỗ trống và mực hạ xuống.',
        'Lifting the ice out removes its submerged volume from the cup, so water falls to fill that space and the level drops.')),
    lvCase('l6', 'pinned-under', 2, 'sau khi tan', 'after melting',
      q('Một que mảnh giữ ghìm viên đá nước ngọt chìm ngập hoàn toàn dưới mặt nước ngọt. Chờ viên đá tan hết trong cốc, mực nước thế nào?',
        'A thin pin holds a freshwater ice cube completely underwater in fresh water. Once the ice melts completely, what happens to the water level?'),
      q('Bị ghìm ngập hẳn, đá chiếm thể tích bằng cả khối đá. Khi tan, nước lỏng chiếm ít chỗ hơn nước đá cùng khối lượng nên mực nước hạ xuống.',
        'Held fully submerged, the ice displaced its whole volume. Liquid water takes less space than equal-mass ice, so the water level drops.'))
  ];

  /* ---------- Game 2: Which test answers it? ----------
   * Options: 0 = Test A, 1 = Test B, 2 = Test C.
   * Answer sequence: [0, 1, 1, 2, 2, 0] (rhythm-proof for NEED = 4, different from Game 1). */
  var ABC_OPTS = [
    q('Cách A', 'Test A'),
    q('Cách B', 'Test B'),
    q('Cách C', 'Test C')
  ];

  function frCase(id, rows, answer, ask, why) {
    return { id: id, game: 'fair', rows: rows, keys: [0, 1, 2], opts: ABC_OPTS, answer: answer, ask: ask, why: why };
  }

  var FAIR = [
    frCase('f1', [
      { kind: 'float-ok', vi: 'đá nổi tự do', en: 'free floating' },
      { kind: 'hit-bottom', vi: 'đá chạm đáy', en: 'hits bottom' },
      { kind: 'add-water', vi: 'rót thêm nước', en: 'add water' }
    ], 0,
      q('Câu hỏi: Băng nổi tan trong nước ngọt có làm mực nước đổi không? Cách làm nào trả lời đúng câu hỏi này?',
        'Question: Does melting floating ice change a fresh water level? Which test properly answers this?'),
      q('Cách A để đá nổi tự do và không thêm nước ngoài vào. Cách B để đá chạm đáy, còn cách C rót thêm nước làm hỏng phép đo.',
        'Test A lets ice float freely without adding water. Test B rests ice on the bottom, and test C pours extra water in.')),
    frCase('f2', [
      { kind: 'float-ok', vi: 'thả đá nổi', en: 'floating ice' },
      { kind: 'ledge-mark', vi: 'kệ khô, vạch', en: 'ledge, mark' },
      { kind: 'ledge-nomark', vi: 'không vạch', en: 'no start mark' }
    ], 1,
      q('Câu hỏi: Băng đặt trên đất liền giả tan chảy xuống có làm mực nước dâng không? Chọn cách làm đúng.',
        'Question: Does ice melting off model land raise the water level? Pick the valid test.'),
      q('Cách B đặt đá trên kệ khô cao hơn nước và đánh dấu mực đầu. Cách A lại thả đá nổi, cách C không đánh dấu nên không so được.',
        'Test B puts ice on a dry ledge above water with a start mark. Test A floats the ice, and test C leaves no mark to compare.')),
    frCase('f3', [
      { kind: 'two-diff-trays', vi: 'đổi cả khay', en: 'different trays' },
      { kind: 'one-vs-two', vi: '1 và 2 viên', en: '1 vs 2 cubes' },
      { kind: 'same-ice-diff-tray', vi: 'khác cỡ khay', en: '1 cube each' }
    ], 1,
      q('Câu hỏi: Khối lượng băng trên đất nhiều hơn có làm nước dâng cao hơn không? Cách nào chỉ đổi đúng một thứ?',
        'Question: Does more land ice make water rise higher? Which test changes only that one thing?'),
      q('Cách B dùng hai khay giống nhau, chỉ đổi 1 viên với 2 viên đá. Cách A đổi cả cỡ khay, còn cách C lại giữ nguyên lượng đá.',
        'Test B keeps identical trays and changes only 1 vs 2 cubes. Test A also changes tray size, while test C keeps ice equal.')),
    frCase('f4', [
      { kind: 'narrow-wide-unequal', vi: 'khác lượng đá', en: 'unequal ice' },
      { kind: 'two-equal-trays', vi: 'hai khay bằng', en: 'same trays' },
      { kind: 'narrow-wide-equal', vi: 'khay khác đáy', en: 'narrow vs wide' }
    ], 2,
      q('Câu hỏi: Cùng một viên đá trên kệ tan xuống, khay đáy hẹp hay đáy rộng dâng cao hơn? Chọn cách làm công bằng.',
        'Question: For one ice cube on a ledge, does a narrow or wide tray rise higher? Pick the fair test.'),
      q('Cách C giữ cùng một viên đá bằng nhau, chỉ đổi đáy hẹp với đáy rộng. Cách A đổi cả lượng đá, cách B không đổi đáy khay.',
        'Test C keeps equal ice and changes only tray width. Test A changes ice too, and test B uses two identical trays.')),
    frCase('f5', [
      { kind: 'sun-shade-unequal', vi: 'đá to – nhỏ', en: 'big vs small' },
      { kind: 'both-shade', vi: 'cùng chỗ mát', en: 'both in shade' },
      { kind: 'sun-shade-equal', vi: 'nắng – mát', en: 'sun vs shade' }
    ], 2,
      q('Câu hỏi: Đặt cốc ngoài nắng hay trong mát làm viên đá nổi tan nhanh hơn? Cách nào so công bằng?',
        'Question: Does sun or shade make a floating ice cube melt faster? Which test is fair?'),
      q('Cách C dùng hai viên đá bằng nhau và chỉ đổi chỗ đặt nắng với mát. Cách A đổi cả cỡ đá, còn cách B để cả hai trong mát.',
        'Test C uses equal ice cubes and changes only sun vs shade. Test A changes cube size too, and test B puts both in shade.')),
    frCase('f6', [
      { kind: 'flat-eye', vi: 'phẳng, ngang', en: 'flat, eye level' },
      { kind: 'tilted', vi: 'khay nghiêng', en: 'tilted tray' },
      { kind: 'no-ruler', vi: 'đoán bằng mắt', en: 'guess by eye' }
    ], 0,
      q('Câu hỏi: Khi đo độ dâng mực nước trong khay băng trên đất, cách đo nào cho kết quả tin cậy nhất?',
        'Question: When measuring water rise in a land-ice tray, which measurement is most reliable?'),
      q('Cách A đặt khay trên mặt phẳng và đặt mắt ngang vạch thước. Khay nghiêng làm mực nước lệch, còn ước chừng bằng mắt dễ sai.',
        'Test A sets the tray flat and reads a ruler at eye level. A tilted tray shifts the surface, and eyeballing easily errs.'))
  ];

  var GAMES = [
    {
      id: 'level', task: 'p8ib-t1',
      name: q('Mực nước đi đâu?', 'Where does the water go?'),
      rule: q('Mọi cốc và khay đều đựng nước ngọt (số đo giả sử). Con xem cảnh rồi đoán mực nước dâng, giữ nguyên hay hạ.',
        'All cups and trays hold fresh water (made-up sizes). Look at the setup and guess whether the water rises, stays level or drops.'),
      cases: LEVEL
    },
    {
      id: 'fair', task: 'p8ib-t2',
      name: q('Thí nghiệm nào trả lời được?', 'Which test answers it?'),
      rule: q('Mỗi câu hỏi có ba cách làm A, B, C. Con chọn cách chỉ thay đổi đúng một thứ cần kiểm tra và đo đúng thứ cần đo.',
        'Each question shows three setups A, B, C. Pick the one that changes only the tested factor and measures what is needed.'),
      cases: FAIR
    }
  ];

  var NEED = 4, START_Y = 112, SHALLOW_Y = 152, RISE_Y = 88, SHALLOW_RISE_Y = 122, DROP_Y = 134;

  /* ---------- draw Game 1 scenes ---------- */
  function drawLevel(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    var cx = 82, cw = 196, cy = 36, ch = 146, bot = cy + ch;
    var startY = c.scene === 'shallow-grounded' ? SHALLOW_Y : START_Y;
    var endY = startY;
    if (c.dir === 'rise') endY = c.scene === 'shallow-grounded' ? SHALLOW_RISE_Y : RISE_Y;
    else if (c.dir === 'drop') endY = DROP_Y;

    if (!done) {
      s += water(cx + 2, startY, cw - 4, bot - startY - 2);
      if (c.scene === 'one-float') {
        s += ice(142, startY - 12, 76, 56);
      } else if (c.scene === 'three-float') {
        s += ice(100, startY - 8, 42, 34) + ice(158, startY - 8, 42, 34) + ice(216, startY - 8, 42, 34);
      } else if (c.scene === 'shelf-land') {
        s += rect(cx - 4, 68, cw + 8, 7, WOOD, LINE, 1.5, 2) + ice(142, 26, 76, 42);
      } else if (c.scene === 'shallow-grounded') {
        s += ice(146, 86, 68, bot - 88);
      } else if (c.scene === 'lift-out') {
        s += ice(142, startY - 12, 76, 56);
        s += KL.svg.arrow(180, 92, 180, 44, ORANGE, 4);
      } else if (c.scene === 'pinned-under') {
        s += ice(144, startY + 14, 72, 46);
        s += path('M180,38 V' + (startY + 14), LINE, 3, ' stroke-linecap="round"') +
          path('M162,38 H198', LINE, 3, ' stroke-linecap="round"');
      }
      s += cup(cx, cy, cw, ch);
      s += markLine(cx - 10, cx + cw + 10, startY, RED);
      s += KL.svg.t(344, 118, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(104, 218, 'lúc đầu', 'at start', { size: 22, weight: 700, fill: INK });
      s += KL.svg.t(296, 218, 'mực nước: ?', 'water level: ?', { size: 22, weight: 700, fill: RED });
      return s;
    }

    /* after guess: show final water level against dashed start mark */
    s += '<g class="found" data-dir="' + c.dir + '">';
    s += water(cx + 2, endY, cw - 4, bot - endY - 2);
    if (c.scene === 'shelf-land') s += rect(cx - 4, 68, cw + 8, 7, WOOD, LINE, 1.5, 2);
    if (c.scene === 'lift-out') {
      s += rect(300, 174, 78, 8, '#cbd5e1', LINE, 1.5, 3) + ice(312, 134, 54, 40);
    }
    s += cup(cx, cy, cw, ch);
    s += markLine(cx - 10, cx + cw + 10, startY, RED);
    if (c.dir === 'rise') {
      s += KL.svg.arrow(336, startY + 6, 336, endY - 6, GREEN, 5);
    } else if (c.dir === 'drop') {
      if (c.scene !== 'lift-out') s += KL.svg.arrow(336, startY - 6, 336, endY + 6, ORANGE, 5);
      else s += KL.svg.arrow(50, startY - 6, 50, endY + 6, ORANGE, 5);
    } else {
      s += path('M320,' + (startY - 6) + ' H356 M320,' + (startY + 6) + ' H356', BLUE, 4, ' stroke-linecap="round"');
    }
    s += '</g>';

    var resFill = c.dir === 'rise' ? GREEN : c.dir === 'drop' ? ORANGE : BLUE;
    var resLbl = DIR_OPTS[c.answer];
    s += KL.svg.t(104, 218, c.afterLabel.vi, c.afterLabel.en, { size: 22, weight: 700, fill: INK });
    s += KL.svg.t(296, 218, resLbl.vi, resLbl.en, { size: 22, weight: 800, fill: resFill });
    return s;
  }

  /* ---------- draw Game 2 mini setups (strictly inside x = 44..150, y = yc-28..yc+28) ---------- */
  function miniCup(x, yc, w, h, waterFrac, extra) {
    var top = yc - h / 2, bot = yc + h / 2, wy = bot - h * waterFrac;
    return water(x + 1, wy, w - 2, bot - wy - 1) + (extra || '') +
      path('M' + r1(x) + ',' + r1(top) + ' V' + r1(bot) + ' H' + r1(x + w) + ' V' + r1(top), LINE, 2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function miniFairPic(yc, kind) {
    if (kind === 'float-ok') {
      return miniCup(68, yc, 54, 44, 0.58, ice(82, yc - 10, 26, 18)) + markLine(64, 126, yc - 3, RED);
    }
    if (kind === 'hit-bottom') {
      return miniCup(68, yc, 54, 44, 0.28, ice(84, yc - 14, 22, 34)) + markLine(64, 126, yc + 10, RED);
    }
    if (kind === 'add-water') {
      return miniCup(68, yc, 54, 44, 0.55, ice(82, yc - 8, 22, 16)) +
        KL.svg.arrow(138, yc - 18, 124, yc - 4, BLUE, 3);
    }
    if (kind === 'ledge-mark') {
      return miniCup(68, yc, 54, 44, 0.48, rect(66, yc - 14, 58, 4, WOOD, LINE, 1) + ice(84, yc - 26, 22, 12)) +
        markLine(64, 126, yc + 1, RED);
    }
    if (kind === 'ledge-nomark') {
      return miniCup(68, yc, 54, 44, 0.48, rect(66, yc - 14, 58, 4, WOOD, LINE, 1) + ice(84, yc - 26, 22, 12));
    }
    if (kind === 'two-diff-trays') {
      return miniCup(46, yc + 2, 34, 38, 0.5, rect(44, yc - 10, 38, 3, WOOD) + ice(55, yc - 20, 16, 10)) +
        miniCup(92, yc + 2, 56, 38, 0.5, rect(90, yc - 10, 60, 3, WOOD) + ice(100, yc - 20, 16, 10) + ice(122, yc - 20, 16, 10));
    }
    if (kind === 'one-vs-two') {
      return miniCup(46, yc + 2, 44, 38, 0.5, rect(44, yc - 10, 48, 3, WOOD) + ice(60, yc - 20, 16, 10)) +
        miniCup(102, yc + 2, 44, 38, 0.5, rect(100, yc - 10, 48, 3, WOOD) + ice(106, yc - 20, 16, 10) + ice(126, yc - 20, 16, 10));
    }
    if (kind === 'same-ice-diff-tray') {
      return miniCup(46, yc + 2, 34, 38, 0.5, rect(44, yc - 10, 38, 3, WOOD) + ice(55, yc - 20, 16, 10)) +
        miniCup(92, yc + 2, 56, 38, 0.5, rect(90, yc - 10, 60, 3, WOOD) + ice(112, yc - 20, 16, 10));
    }
    if (kind === 'narrow-wide-unequal') {
      return miniCup(46, yc + 2, 34, 38, 0.5, rect(44, yc - 10, 38, 3, WOOD) + ice(55, yc - 20, 16, 10)) +
        miniCup(92, yc + 2, 56, 38, 0.5, rect(90, yc - 10, 60, 3, WOOD) + ice(100, yc - 20, 16, 10) + ice(122, yc - 20, 16, 10));
    }
    if (kind === 'two-equal-trays') {
      return miniCup(46, yc + 2, 44, 38, 0.5, rect(44, yc - 10, 48, 3, WOOD) + ice(60, yc - 20, 16, 10)) +
        miniCup(102, yc + 2, 44, 38, 0.5, rect(100, yc - 10, 48, 3, WOOD) + ice(116, yc - 20, 16, 10));
    }
    if (kind === 'narrow-wide-equal') {
      return miniCup(46, yc + 2, 34, 38, 0.5, rect(44, yc - 10, 38, 3, WOOD) + ice(55, yc - 20, 16, 10)) +
        miniCup(92, yc + 2, 56, 38, 0.5, rect(90, yc - 10, 60, 3, WOOD) + ice(112, yc - 20, 16, 10));
    }
    if (kind === 'sun-shade-unequal') {
      return dot(54, yc - 20, 7, SUN) + miniCup(48, yc + 6, 40, 34, 0.55, ice(56, yc - 4, 24, 16)) +
        rect(104, yc - 26, 42, 8, SHADE, LINE, 1, 3) + miniCup(104, yc + 6, 40, 34, 0.55, ice(118, yc + 2, 12, 10));
    }
    if (kind === 'both-shade') {
      return rect(48, yc - 26, 42, 8, SHADE, LINE, 1, 3) + miniCup(48, yc + 6, 40, 34, 0.55, ice(60, yc, 16, 12)) +
        rect(104, yc - 26, 42, 8, SHADE, LINE, 1, 3) + miniCup(104, yc + 6, 40, 34, 0.55, ice(116, yc, 16, 12));
    }
    if (kind === 'sun-shade-equal') {
      return dot(54, yc - 20, 7, SUN) + miniCup(48, yc + 6, 40, 34, 0.55, ice(60, yc, 16, 12)) +
        rect(104, yc - 26, 42, 8, SHADE, LINE, 1, 3) + miniCup(104, yc + 6, 40, 34, 0.55, ice(116, yc, 16, 12));
    }
    if (kind === 'flat-eye') {
      return path('M46,' + (yc + 22) + ' H144', LINE, 2.5) +
        miniCup(58, yc, 52, 42, 0.52) +
        rect(116, yc - 20, 10, 42, '#fef08a', LINE, 1.5, 1) +
        dot(138, yc, 5, INK);
    }
    if (kind === 'tilted') {
      return path('M46,' + (yc + 24) + ' L144,' + (yc + 10), LINE, 2.5) +
        '<g transform="rotate(-8 95 ' + yc + ')">' + miniCup(66, yc - 2, 54, 40, 0.5) + '</g>';
    }
    /* no-ruler */
    return path('M46,' + (yc + 22) + ' H144', LINE, 2.5) +
      miniCup(68, yc, 54, 42, 0.52) +
      dot(136, yc - 14, 5, INK);
  }

  function drawFair(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 46 + 82 * i, name = 'ABC'[i];
      s += KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK });
      s += miniFairPic(yc, row.kind);
      s += KL.svg.t(164, yc - 4, row.vi, row.en, { size: 22, weight: 700, fill: INK, anchor: 'start' });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 46 + 82 * i;
        return i === c.answer ? checkMark(368, yc) : crossMark(368, yc);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) {
    return c.game === 'level' ? drawLevel(c, done) : drawFair(c, done);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-iceberg-w', '.p8ib .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ib .wk-seg{flex-wrap:wrap}.p8ib .wk-seg button{min-height:46px;min-width:48px}.p8ib .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8ib'), redraw = [];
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
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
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
    marks: marks, LEVEL: LEVEL, FAIR: FAIR, GAMES: GAMES, NEED: NEED,
    START_Y: START_Y, SHALLOW_Y: SHALLOW_Y, RISE_Y: RISE_Y, SHALLOW_RISE_Y: SHALLOW_RISE_Y, DROP_Y: DROP_Y,
    draw: {
      path: path, rect: rect, poly: poly, dot: dot,
      cup: cup, water: water, ice: ice, markLine: markLine,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-iceberg/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
