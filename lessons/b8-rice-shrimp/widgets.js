/* Widget for b8-rice-shrimp: (1) where does matter or a seasonal change lead next on a rice-shrimp field,
 * (2) which of three coastal fields is ready for sowing rice or stocking shrimp.
 * Every guess comes before its result; only the first guess of a case counts. All field values are made up;
 * decisions follow Mekong Delta rice-shrimp practice (rice platform 0 ppt & drained; shrimp ditch 10-18 ppt & clean bed, assumed).
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ngày|tháng|năm|ha|m³|m²|cm|m|kg|g|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (days?|months?|years?|ha|m³|m²|cm|m|kg|g|L)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function fmtSalVi(n) { return String(n).replace('.', ',') + '‰'; }
  function fmtSalEn(n) { return String(n) + '‰'; }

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
  var INK = '#0f172a', LINE = '#334155', WATER = '#bae6fd', BRACK = '#7dd3fc', SURF = '#0284c7',
    SOIL = '#d6b38c', MUD = '#854d0e', GREEN = '#16a34a', LEAF = '#22c55e', SHRIMP = '#ea580c',
    STRAW = '#eab308', RED = '#dc2626', CLOUD = '#94a3b8';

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
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  /** Small stylised shrimp facing right, centred near (x, y). */
  function shrimp(x, y, s) {
    var k = s || 1;
    var body = '<path d="M' + r1(x - 16 * k) + ',' + r1(y + 4 * k) +
      ' Q' + r1(x - 4 * k) + ',' + r1(y - 12 * k) + ' ' + r1(x + 14 * k) + ',' + r1(y - 2 * k) +
      ' Q' + r1(x + 4 * k) + ',' + r1(y + 8 * k) + ' ' + r1(x - 10 * k) + ',' + r1(y + 8 * k) + ' Z" fill="' + SHRIMP + '" stroke="' + LINE + '" stroke-width="1.5"/>';
    var feeler = path('M' + r1(x + 12 * k) + ',' + r1(y - 4 * k) + ' Q' + r1(x + 22 * k) + ',' + r1(y - 10 * k) + ' ' + r1(x + 26 * k) + ',' + r1(y - 5 * k), LINE, 1.4);
    var tail = '<polygon points="' + r1(x - 16 * k) + ',' + r1(y + 4 * k) + ' ' + r1(x - 23 * k) + ',' + r1(y) + ' ' + r1(x - 22 * k) + ',' + r1(y + 9 * k) + '" fill="' + SHRIMP + '" stroke="' + LINE + '" stroke-width="1.2"/>';
    return body + feeler + tail + dot(x + 10 * k, y - 3 * k, r1(1.6 * k), INK);
  }
  /** A clump of green rice stalks rooted at (x, y). */
  function rice(x, y, h, col) {
    var c = col || GREEN;
    return path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x - 10) + ',' + r1(y - h * 0.6) + ' ' + r1(x - 14) + ',' + r1(y - h * 0.85), c, 3, ' stroke-linecap="round"') +
      path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x - 2) + ',' + r1(y - h * 0.6) + ' ' + r1(x) + ',' + r1(y - h), c, 3.2, ' stroke-linecap="round"') +
      path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x + 10) + ',' + r1(y - h * 0.6) + ' ' + r1(x + 14) + ',' + r1(y - h * 0.85), c, 3, ' stroke-linecap="round"');
  }
  /** Golden cut stubble tufts rooted at (x, y). */
  function stubble(x, y) {
    return path('M' + r1(x - 8) + ',' + r1(y) + ' L' + r1(x - 11) + ',' + r1(y - 14) +
      ' M' + r1(x) + ',' + r1(y) + ' L' + r1(x) + ',' + r1(y - 16) +
      ' M' + r1(x + 8) + ',' + r1(y) + ' L' + r1(x + 11) + ',' + r1(y - 14), '#ca8a04', 3, ' stroke-linecap="round"');
  }
  /** Rain cloud with falling blue drops centred near (cx, cy). */
  function rainCloud(cx, cy, drops) {
    var s = dot(cx - 18, cy, 13, CLOUD) + dot(cx, cy - 6, 16, CLOUD) + dot(cx + 18, cy, 13, CLOUD) +
      rect(cx - 18, cy, 36, 13, CLOUD);
    var n = drops || 4;
    for (var i = 0; i < n; i++) {
      var dx = cx - 18 + i * (36 / Math.max(1, n - 1));
      s += path('M' + r1(dx) + ',' + r1(cy + 18) + ' L' + r1(dx - 3) + ',' + r1(cy + 29), SURF, 2.5, ' stroke-linecap="round"');
    }
    return s;
  }
  /** Cross-section of a rice-shrimp field: perimeter ditch left & right, raised central platform. */
  function fieldBox(x, y, w, h, waterFill, waterTop) {
    var ditchW = Math.round(w * 0.22), platX = x + ditchW, platW = w - 2 * ditchW;
    var platY = y + Math.round(h * 0.52), bottomY = y + h;
    var wy = waterTop != null ? waterTop : platY + 8;
    var s = rect(x, y, w, h, '#e0f2fe', LINE, 2, 8);
    if (waterFill && wy < bottomY) {
      s += rect(x + 1, wy, w - 2, bottomY - wy - 1, waterFill, null, 0, 6);
      s += path('M' + (x + 2) + ',' + r1(wy) + ' H' + (x + w - 2), SURF, 2.5);
    }
    s += '<polygon points="' + platX + ',' + bottomY + ' ' + (platX + 8) + ',' + platY + ' ' +
      (platX + platW - 8) + ',' + platY + ' ' + (platX + platW) + ',' + bottomY + '" fill="' + SOIL + '" stroke="' + LINE + '" stroke-width="2"/>';
    s += rect(x + 1, bottomY - 10, w - 2, 10, MUD, null, 0, 4);
    return s;
  }
  /** Small cluster of dots representing microbes, salt grains, or plankton. */
  function speckles(cx, cy, n, col) {
    var pts = [[-16, -6], [0, -10], [16, -4], [-10, 6], [8, 8], [-22, 4], [22, 5]];
    var s = '';
    for (var i = 0; i < Math.min(n, pts.length); i++) s += dot(cx + pts[i][0], cy + pts[i][1], 3.2, col);
    return s;
  }

  /* ---------- Game 1: Where does it go next? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var CYCLE = [
    {
      id: 'cy1', game: 'cycle', answer: 2,
      left: q('phân tôm', 'shrimp waste'), right: q('nuôi lúa', 'feeds rice'),
      ask: q('Vụ tôm vừa xong, phân tôm và thức ăn thừa lắng xuống lớp bùn đáy.',
        'The shrimp crop ends; shrimp waste and leftover feed settle in the bottom mud.'),
      opts: [
        q('Bay hơi hết khi trời nắng gắt', 'All evaporates under hot sun'),
        q('Biến thẳng thành hạt lúa mới', 'Turns straight into rice grains'),
        q('Vi sinh vật phân giải thành khoáng cho lúa', 'Microbes turn it into minerals for rice')
      ],
      why: q('Vi sinh vật phân giải phân tôm và thức ăn thừa thành chất khoáng, giúp vụ lúa sau đỡ tốn phân bón.',
        'Microbes break down shrimp waste and leftover feed into minerals, cutting fertiliser needed for rice.'),
      artL: function () {
        return fieldBox(24, 34, 152, 134, BRACK, 92) + shrimp(62, 126, 0.7) + speckles(100, 156, 6, '#713f12');
      },
      artR: function () {
        return fieldBox(224, 34, 152, 134, WATER, 108) + rice(278, 104, 42) + rice(318, 104, 42) + speckles(300, 156, 5, '#16a34a');
      }
    },
    {
      id: 'cy2', game: 'cycle', answer: 0,
      left: q('gốc rạ mục', 'soft stubble'), right: q('nuôi tôm non', 'feeds shrimp'),
      ask: q('Gặt lúa xong, gốc rạ còn lại được xử lí cho mục đều trong bùn ruộng.',
        'After rice harvest, leftover stubble is managed so it rots evenly in the mud.'),
      opts: [
        q('Nuôi sinh vật nhỏ làm thức ăn cho tôm', 'Feeds tiny organisms for shrimp'),
        q('Làm nước trong mương tự mặn lên', 'Makes ditch water turn salty'),
        q('Chặn không cho nước kênh chảy vào', 'Stops canal water entering')
      ],
      why: q('Gốc rạ mục tạo mùn hữu cơ nuôi tảo đáy và động vật nhỏ, góp nguồn thức ăn tự nhiên cho vụ tôm sau.',
        'Rotted stubble makes organic detritus that feeds bottom algae and tiny animals as natural shrimp food.'),
      artL: function () {
        return fieldBox(24, 34, 152, 134, null, 170) + stubble(78, 104) + stubble(120, 104) + speckles(100, 118, 5, '#a16207');
      },
      artR: function () {
        return fieldBox(224, 34, 152, 134, BRACK, 84) + speckles(296, 134, 6, LEAF) + shrimp(276, 116, 0.7) + shrimp(324, 124, 0.7);
      }
    },
    {
      id: 'cy3', game: 'cycle', answer: 0,
      left: q('sang vụ lúa', 'wet rice crop'), right: q('bớt mầm bệnh', 'less disease'),
      ask: q('Hết mùa khô, ruộng chuyển sang nước ngọt, phơi đất rồi trồng một vụ lúa.',
        'After the dry season, the field switches to fresh water, airs the soil and grows rice.'),
      opts: [
        q('Nhiều mầm bệnh ưa mặn của tôm giảm đi', 'Many salt-loving shrimp germs decline'),
        q('Mầm bệnh của tôm tăng mạnh hơn nữa', 'Shrimp pathogens multiply even faster'),
        q('Lớp đất trảng tích thêm nhiều muối hơn', 'The platform builds up even more salt')
      ],
      why: q('Đổi sang môi trường nước ngọt và trồng lúa làm đứt vòng đời nhiều mầm bệnh quen nước mặn của tôm.',
        'Switching to fresh water and growing rice breaks the life cycle of many saltwater shrimp pathogens.'),
      artL: function () {
        return fieldBox(24, 34, 152, 134, WATER, 100) + rice(82, 104, 40) + rice(118, 104, 40);
      },
      artR: function () {
        return rect(238, 44, 124, 114, '#dcfce7', GREEN, 3, 12) +
          dot(280, 92, 9, '#fca5a5', RED) + dot(322, 112, 9, '#fca5a5', RED) +
          path('M272,84 L288,100 M288,84 L272,100 M314,104 L330,120 M330,104 L314,120', RED, 3);
      }
    },
    {
      id: 'cy4', game: 'cycle', answer: 1,
      left: q('chỉ nuôi tôm', 'shrimp only'), right: q('đất mặn dần', 'saltier soil'),
      ask: q('Một mảnh ruộng lấy nước mặn nuôi tôm liên tục suốt nhiều năm, bỏ hẳn vụ lúa.',
        'A field brings in salty water to farm shrimp non-stop for years, skipping rice completely.'),
      opts: [
        q('Đất ruộng tự ngọt dần cho cây ăn quả', 'Soil slowly freshens for fruit trees'),
        q('Muối và mầm bệnh dễ tích tụ dần trong đất', 'Salt and germs slowly build up in soil'),
        q('Không bao giờ phải cải tạo lại đáy ao', 'The pond bed never needs cleaning')
      ],
      why: q('Thiếu vụ lúa nước ngọt rửa mặn và nghỉ nuôi tôm, muối cùng mầm bệnh dễ tích tụ lâu dài trong đất.',
        'Without a freshwater rice crop to flush salt and rest shrimp, salt and pathogens build up in the soil.'),
      artL: function () {
        return fieldBox(24, 34, 152, 134, BRACK, 82) + shrimp(76, 122, 0.7) + shrimp(126, 126, 0.7);
      },
      artR: function () {
        return fieldBox(224, 34, 152, 134, BRACK, 86) +
          speckles(286, 150, 7, '#ffffff') + speckles(320, 148, 5, '#ffffff') +
          path('M352,130 V74 M344,84 L352,74 L360,84', RED, 4, ' stroke-linecap="round"');
      }
    },
    {
      id: 'cy5', game: 'cycle', answer: 1,
      left: q('mưa rào lớn', 'heavy rain'), right: q('tôm dễ sốc', 'shrimp shock'),
      ask: q('Đang mùa nuôi tôm nước lợ thì một trận mưa rào rất lớn trút xuống ao suốt nhiều giờ.',
        'During the brackish shrimp crop, torrential rain pours onto the pond for hours.'),
      opts: [
        q('Nước mặt mặn thêm lên rất nhanh', 'Surface water gets saltier rapidly'),
        q('Độ mặn tụt nhanh khiến tôm dễ bị sốc', 'Salinity drops fast, stressing shrimp'),
        q('Cây lúa lập tức mọc lên dưới đáy mương', 'Rice sprouts at once in the deep ditch')
      ],
      why: q('Lượng lớn nước mưa ngọt đổ xuống làm độ mặn giảm đột ngột, khiến tôm sốc, yếu đi và dễ bệnh.',
        'A rush of fresh rain drops salinity suddenly, shocking shrimp so they weaken and catch disease easily.'),
      artL: function () {
        return rainCloud(100, 52, 5) + fieldBox(24, 90, 152, 78, BRACK, 114);
      },
      artR: function () {
        return fieldBox(224, 34, 152, 134, BRACK, 82) +
          rect(226, 82, 148, 20, '#e0f2fe', null, 0, 2) +
          shrimp(296, 136, 0.75) +
          path('M348,84 V140 M340,130 L348,140 L356,130', RED, 4, ' stroke-linecap="round"');
      }
    },
    {
      id: 'cy6', game: 'cycle', answer: 2,
      left: q('rửa mặn kĩ', 'fresh flush'), right: q('đủ nhạt gieo', 'fit for rice'),
      ask: q('Đầu mùa mưa, bà con đón nước ngọt vào trảng rồi xả đi lặp lại vài lượt.',
        'As rains begin, farmers bring fresh water onto the platform and drain it out repeatedly.'),
      opts: [
        q('Giữ chặt toàn bộ muối ở lại trên trảng', 'Locks all the salt onto the platform'),
        q('Làm nước kênh bên ngoài mặn như biển', 'Turns the canal as salty as the sea'),
        q('Hạ độ mặn đất xuống mức lúa mọc được', 'Drops soil salinity so rice can grow')
      ],
      why: q('Nước ngọt hoà tan muối trên trảng rồi mang theo khi xả ra, giúp đất đủ nhạt để gieo lúa.',
        'Fresh water dissolves platform salt and carries it out when drained, leaving soil fresh enough for rice.'),
      artL: function () {
        return rainCloud(86, 48, 4) + fieldBox(24, 88, 152, 80, WATER, 114) +
          path('M146,126 H174 M166,119 L174,126 L166,133', SURF, 3.5, ' stroke-linecap="round"');
      },
      artR: function () {
        return fieldBox(224, 34, 152, 134, WATER, 110) + rice(278, 104, 38) + rice(322, 104, 38) +
          path('M286,58 L296,68 L314,48', GREEN, 5, ' stroke-linecap="round" stroke-linejoin="round"');
      }
    }
  ];

  /* ---------- Game 2: Which field is ready? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var ABC = [q('Ruộng A', 'Field A'), q('Ruộng B', 'Field B'), q('Ruộng C', 'Field C')];
  var STATE_TXT = {
    drained: q('trảng ráo', 'drained'),
    flooded: q('ngập sâu', 'flooded'),
    clean: q('đáy sạch', 'clean bed'),
    spray: q('có thuốc', 'sprayed'),
    straw: q('rơm tươi', 'raw straw')
  };
  /* rows: [salinityPpt, stateKey] for A, B, C.
   * Rice ready: sal === 0 && state === 'drained'.
   * Shrimp ready (assumed): 10 <= sal <= 18 && state === 'clean'. */
  function rdy(id, crop, rows, answer, ask, why) {
    return { id: id, game: 'ready', crop: crop, rows: rows, keys: [0, 1, 2], opts: ABC, answer: answer, ask: ask, why: why };
  }
  var READY = [
    rdy('r1', 'rice', [[0, 'drained'], [4.2, 'drained'], [3.1, 'drained']], 0,
      q('Ba ruộng đều đã rút ráo trảng để chuẩn bị gieo lúa. Ruộng nào gieo được?',
        'All three platforms are drained for sowing rice. Which field is ready?'),
      q('Ruộng A đo về 0‰ và trảng đã ráo nên gieo lúa an toàn. Ruộng B và C vẫn còn mặn.',
        'Field A reads 0‰ and is drained, safe for rice. Fields B and C are still salty.')),
    rdy('r2', 'shrimp', [[3, 'clean'], [14, 'clean'], [26, 'clean']], 1,
      q('Ba ruộng đều có đáy sạch để chuẩn bị thả tôm. Ruộng nào có độ mặn hợp lí?',
        'All three fields have clean beds for stocking shrimp. Which field has suitable salinity?'),
      q('Ruộng B ở mức 14‰ nằm trong khoảng giả sử 10–18‰. Ruộng A quá nhạt còn ruộng C quá mặn.',
        'Field B is at 14‰, inside the assumed 10–18‰ range. Field A is too fresh and Field C is too salty.')),
    rdy('r3', 'shrimp', [[15, 'spray'], [12, 'clean'], [16, 'straw']], 1,
      q('Cả ba ruộng đều có độ mặn hợp thả tôm (10–18‰). Vậy ruộng nào thật sự sẵn sàng?',
        'All three fields have suitable salinity for shrimp (10–18‰). Which one is truly ready?'),
      q('Ruộng A còn thuốc trừ sâu hại tôm, ruộng C còn rơm tươi dễ thối nước; chỉ ruộng B đạt cả hai.',
        'Field A has pesticide residue and Field C has raw straw; only Field B meets both needs.')),
    rdy('r4', 'rice', [[0, 'flooded'], [3.4, 'drained'], [0, 'drained']], 2,
      q('Cần chọn ruộng gieo lúa ngay. Ruộng A đã về 0‰, vậy ruộng A gieo được chưa?',
        'Choose a field to sow rice now. Field A reads 0‰—is Field A ready?'),
      q('Ruộng A về 0‰ nhưng đang ngập sâu chưa gieo được; ruộng B còn mặn; chỉ ruộng C vừa 0‰ vừa ráo trảng.',
        'Field A is 0‰ but deeply flooded; Field B is still salty; only Field C is both 0‰ and drained.')),
    rdy('r5', 'shrimp', [[14, 'spray'], [24, 'clean'], [11, 'clean']], 2,
      q('Cần chọn ruộng thả tôm. Ruộng A đúng độ mặn, còn ruộng B có đáy sạch. Chọn ruộng nào?',
        'Choose a field to stock shrimp. Field A has suitable salinity and Field B has a clean bed. Which fits?'),
      q('Ruộng A còn thuốc trừ sâu, ruộng B lại quá mặn (24‰). Ruộng C đạt cả hai: 11‰ và đáy sạch.',
        'Field A has pesticide left and Field B is too salty (24‰). Field C meets both: 11‰ and a clean bed.')),
    rdy('r6', 'rice', [[0, 'drained'], [0, 'flooded'], [2.8, 'drained']], 0,
      q('Cần chọn ruộng gieo lúa. Có hai ruộng đã về 0‰, con nhìn kĩ trạng thái trảng nhé.',
        'Choose a field to sow rice. Two fields read 0‰, so check the platform state too.'),
      q('Ruộng B vẫn ngập sâu, ruộng C còn 2,8‰. Ruộng A vừa 0‰ vừa ráo trảng nên gieo được.',
        'Field B is deeply flooded and Field C is still at 2.8‰. Field A is 0‰ and drained, ready to sow.'))
  ];

  var GAMES = [
    {
      id: 'cycle', task: 'b8rs-t1',
      name: q('Chất nào đi tiếp?', 'Where does it go next?'),
      rule: q('Mỗi câu nêu một việc xảy ra trên ruộng tôm – lúa. Con đoán xem nó dẫn tới kết quả nào.',
        'Each case shows one event in a rice-shrimp field. Guess what it leads to next.'),
      cases: CYCLE
    },
    {
      id: 'ready', task: 'b8rs-t2',
      name: q('Ruộng nào sẵn sàng?', 'Which field is ready?'),
      rule: q('Gieo lúa cần nước về 0‰ và trảng ráo; giả sử thả tôm cần 10–18‰ và đáy sạch. Con chọn ruộng đạt đủ cả hai.',
        'Sowing rice needs 0‰ water and a drained bed; suppose stocking shrimp needs 10–18‰ and a clean bed. Pick the ready field.'),
      cases: READY
    }
  ];

  var NEED = 4, BAR = 96, MAX_SAL = 30;

  function readyRow(yc, row, name) {
    var sal = row[0], st = STATE_TXT[row[1]];
    var salVi = fmtSalVi(sal), salEn = fmtSalEn(sal);
    var salLabel = salVi === salEn
      ? KL.svg.t(82, yc + 8, salVi, salVi, { size: 22, weight: 700, fill: INK })
      : KL.svg.t(82, yc - 5, salVi, salEn, { size: 22, weight: 700, fill: INK });
    return KL.svg.t(26, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      salLabel +
      KL.svg.t(196, yc - 5, st.vi, st.en, { size: 22, weight: 700, fill: row[1] === 'spray' ? RED : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'cycle') {
      s += c.artL();
      s += KL.svg.arrow(182, 102, 218, 102, SURF, 5);
      if (!done) {
        s += rect(236, 44, 136, 114, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"');
        s += KL.svg.t(304, 112, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += '<g class="found">' + c.artR() + '</g>';
        s += KL.svg.t(302, 216, c.right.vi, c.right.en, { size: 22, weight: 700, fill: GREEN });
      }
      s += KL.svg.t(102, 216, c.left.vi, c.left.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) { s += readyRow(46 + 82 * i, row, 'ABC'[i]); });
    if (done) {
      var z0 = c.crop === 'rice' ? 0 : 10, z1 = c.crop === 'rice' ? 0 : 18;
      var zx = r1(286 + BAR * z0 / MAX_SAL), zw = c.crop === 'rice' ? 6 : r1(BAR * (z1 - z0) / MAX_SAL);
      s += '<g class="found">' + c.rows.map(function (row, i) {
        var y = 46 + 82 * i - 12, bw = r1(BAR * Math.min(row[0], MAX_SAL) / MAX_SAL);
        var okSal = row[0] >= z0 && row[0] <= z1;
        return rect(286, y, BAR, 24, '#ffffff', '#64748b', 2, 5) +
          rect(zx, y + 1, zw, 22, '#bbf7d0', null, 0, 2) +
          rect(286, y + 4, bw, 16, okSal ? GREEN : RED, null, 0, 4, ' class="salbar"');
      }).join('') + '</g>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-rice-shrimp-w', '.b8rs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8rs .wk-seg{flex-wrap:wrap}.b8rs .wk-seg button{min-height:46px;min-width:48px}.b8rs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8rs'), redraw = [];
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
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, CYCLE: CYCLE, READY: READY, GAMES: GAMES, NEED: NEED, BAR: BAR, MAX_SAL: MAX_SAL,
    draw: { path: path, rect: rect, dot: dot, shrimp: shrimp, rice: rice, stubble: stubble, rainCloud: rainCloud, fieldBox: fieldBox, speckles: speckles }
  };
  KL.registerWidget('b8-rice-shrimp/field-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
