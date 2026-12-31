/* Widget for p8-basket-boat: (1) whether a supposed sealed basket boat carrying one adult, a wet
 * net coil and a little bilge water on calm sea sits deeper, about the same, or higher after one
 * change: adding a heavy fish basket, handing the wet net coil onto a big boat, bailing out all
 * bilge water, painting the rim red, paddling over twice-as-deep water, letting rain collect
 * without bailing; (2) reading six real-world clues (high white salt line near rim, boat spinning
 * when paddled on one side, scoop and sponge inside, pouring water in a new boat to inspect the
 * outside, bamboo mat pressed in a round sand pit, flaking brown resin revealing bamboo strips).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kg|lít|giờ|năm|tuần|câu|lớp|thanh|người|viên|thúng|bát)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|kg|litres?|hours?|years?|weeks?|cases?|layers?|strips?|people|coins?|boats?|bowls?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#e0f2fe', SEA = '#7dd3fc', SEA_DARK = '#0284c7', BLUE = '#1d4ed8',
    RESIN = '#92400e', RESIN_LT = '#b45309', BAMBOO = '#eab308', RIM = '#78350f',
    VEST = '#f97316', GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.2"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.2"' : '') + tr + '/>';
  }

  /** Side-cut basket boat: round wide bowl shape with thick bamboo rim, glossy brown outer shell
   *  with woven criss-cross lines, dry hollow interior, sitting in blue sea.
   *  opts: { sink (0..1, default 0.45), person, paddle, redRim, fish, waterIn, unsealed, saltLine, flake, narrow } */
  function basketBoat(cx, waterY, w, h, opts) {
    var o = opts || {}, sink = o.sink != null ? o.sink : 0.45;
    var bw = o.narrow ? w * 0.54 : w;
    var rimY = waterY - h * (1 - sink);
    var botY = rimY + h;
    var xL = cx - bw / 2, xR = cx + bw / 2;
    var out = '';
    /* Seated person with orange life jacket inside dry hollow */
    if (o.person) {
      out += (o.people || [-4]).map(function (dx) {
        return dot(cx + dx, rimY - 12, 6, '#fde68a', LINE) + rect(cx + dx - 7, rimY - 5, 14, 14, VEST, INK, 1.3, 4);
      }).join('');
      if (o.paddle) {
        out += path('M' + r1(cx + 2) + ',' + r1(rimY - 2) + ' L' + r1(cx + bw * 0.46) + ',' + r1(waterY + 14), RIM, 2.5, ' stroke-linecap="round"');
      }
    }
    /* Optional cargo fish basket */
    if (o.fish) {
      out += rect(cx + 6, rimY - 6, 18, 12, '#cbd5e1', LINE, 1.4, 3) +
        oval(cx + 15, rimY - 6, 7, 3, '#64748b', INK);
    }
    /* Outer curved bowl body */
    var shellFill = o.unsealed ? '#fef08a' : RESIN_LT;
    var shellStroke = o.unsealed ? AMBER : RIM;
    var dOuter = 'M' + r1(xL) + ',' + r1(rimY) +
      ' C' + r1(xL + 2) + ',' + r1(botY) + ' ' + r1(xR - 2) + ',' + r1(botY) + ' ' + r1(xR) + ',' + r1(rimY) + ' Z';
    out += '<path d="' + dOuter + '" fill="' + shellFill + '" stroke="' + shellStroke + '" stroke-width="2.2"/>';
    /* Inner dry hollow band near rim so child sees hollow cavity */
    var dInner = 'M' + r1(xL + 6) + ',' + r1(rimY + 2) +
      ' C' + r1(xL + 10) + ',' + r1(rimY + h * 0.45) + ' ' + r1(xR - 10) + ',' + r1(rimY + h * 0.45) + ' ' + r1(xR - 6) + ',' + r1(rimY + 2) + ' Z';
    out += '<path d="' + dInner + '" fill="' + (o.waterIn ? '#93c5fd' : '#fef9c3') + '" stroke="' + LINE + '" stroke-width="1"/>';
    /* Woven criss-cross bamboo texture lines on outer shell */
    out += path('M' + r1(xL + 12) + ',' + r1(rimY + h * 0.5) + ' L' + r1(xR - 12) + ',' + r1(rimY + h * 0.72) +
      ' M' + r1(xR - 12) + ',' + r1(rimY + h * 0.5) + ' L' + r1(xL + 12) + ',' + r1(rimY + h * 0.72),
      o.unsealed ? '#a16207' : '#78350f', 1.4);
    if (o.unsealed) {
      out += path('M' + r1(cx - 10) + ',' + r1(rimY + h * 0.55) + ' V' + r1(botY - 6) +
        ' M' + r1(cx + 10) + ',' + r1(rimY + h * 0.55) + ' V' + r1(botY - 6), '#a16207', 1.3, ' stroke-dasharray="3 3"');
    }
    if (o.saltLine) {
      out += path('M' + r1(xL + 4) + ',' + r1(rimY + 8) + ' H' + r1(xR - 4), '#ffffff', 3);
    }
    if (o.flake) {
      out += rect(cx - 10, botY - 16, 20, 10, BAMBOO, AMBER, 1.2, 2);
    }
    /* Thick bound bamboo rim */
    out += path('M' + r1(xL - 2) + ',' + r1(rimY) + ' H' + r1(xR + 2), o.redRim ? RED : RIM, 5.5, ' stroke-linecap="round"');
    return out;
  }

  function seaBox(x, y, w, h, waterFrac, opts) {
    var o = opts || {}, wy = y + h * (waterFrac || 0.54);
    var s = rect(x, y, w, h, SKY, LINE, 2, 10) +
      rect(x + 2, wy, w - 4, y + h - wy - 2, SEA, null, 0, 6) +
      path('M' + (x + 2) + ',' + r1(wy) + ' H' + (x + w - 2), SEA_DARK, 2.2);
    if (o.ship) {
      s += '<polygon points="' + (x + w - 44) + ',' + r1(wy) + ' ' + (x + w - 10) + ',' + r1(wy) + ' ' + (x + w - 16) + ',' + r1(wy - 12) + ' ' + (x + w - 38) + ',' + r1(wy - 12) + '" fill="#475569"/>' +
        rect(x + w - 34, wy - 22, 14, 10, '#f8fafc', LINE, 1.2, 2);
    }
    return { svg: s, waterY: wy };
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Deeper or higher? Sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var DEPTH_OPTS = [
    q('Chìm nông hơn', 'Sits higher'),
    q('Gần như vẫn thế', 'About the same'),
    q('Chìm sâu hơn', 'Sits deeper')
  ];
  function dCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'depth', kind: kind, tag: tag, keys: [0, 1, 2], opts: DEPTH_OPTS, answer: answer, ask: ask, why: why };
  }
  var DEPTH_CASES = [
    dCase('d1', 'addFish', q('thêm rổ cá nặng', 'add heavy fish'), 2,
      q('Giả sử thúng mẫu kín nước đang chở một người lớn, cuộn lưới ướt và ít nước đọng trên biển lặng. Người đó đặt thêm một rổ cá nặng vào lòng thúng. Thúng chìm ra sao?',
        'Suppose the sealed sample boat holds one adult, a wet net coil and a little bilge water on calm sea. They load a heavy fish basket aboard. How does it sit?'),
      q('Tổng trọng lượng tăng nên thúng phải chìm sâu hơn để chiếm chỗ thêm nước cho lực đẩy cân bằng lại.',
        'Total weight increases, so the boat sinks deeper to displace more water until buoyant force balances weight.')),
    dCase('d2', 'dropNet', q('bỏ cuộn lưới lên tàu', 'offload wet net'), 0,
      q('Giả sử thúng mẫu đang chở một người, cuộn lưới ướt và ít nước đọng. Người đó nhấc cuộn lưới ướt bỏ sang tàu lớn bên cạnh. Thúng chìm ra sao?',
        'Suppose the sample boat holds one adult, a wet net coil and a little bilge water. They pass the heavy wet net onto the big boat beside them. How does it sit?'),
      q('Bớt khối lượng trên thúng thì tổng trọng lượng giảm, thúng cần chiếm chỗ ít nước hơn nên chìm nông hơn.',
        'Removing the net lowers total weight, so the boat needs less displaced water and rides higher.')),
    dCase('d3', 'bailOut', q('tát hết nước đọng', 'bail out bilge'), 0,
      q('Giả sử thúng mẫu đang chở một người, cuộn lưới ướt và ít nước đọng dưới chân. Người đó dùng gáo tát sạch chỗ nước đọng ra biển. Thúng chìm ra sao?',
        'Suppose the sample boat holds one adult, a wet net coil and some water at their feet. They bail all that water overboard. How does it sit?'),
      q('Nước đọng trong lòng thúng cũng là sức nặng đè xuống; tát hết ra thì thúng nhẹ bớt nên chìm nông hơn.',
        'Trapped water inside adds downward weight; bailing it out lightens the boat so it floats higher.')),
    dCase('d4', 'paintRim', q('sơn vành màu đỏ', 'paint rim red'), 1,
      q('Giả sử thúng mẫu kín nước chở cùng một người, cuộn lưới và ít nước đọng. Trước khi xuống nước, chủ thúng chỉ sơn lại vành tre từ màu nâu sang màu đỏ. Thúng chìm ra sao?',
        'Suppose the sealed sample boat carries the same person, net and bilge water. Before launching, the owner merely paints the rim red. How does it sit?'),
      q('Đổi màu sơn vành hầu như không làm đổi trọng lượng hay hình dáng thúng nên độ chìm gần như vẫn thế.',
        'Painting the rim barely changes weight or shape, so the boat sits at about the same depth.')),
    dCase('d5', 'deepSea', q('chèo ra chỗ sâu gấp đôi', 'twice-as-deep sea'), 1,
      q('Giả sử thúng mẫu chở nguyên người và đồ, chèo từ chỗ nước biển sâu vừa sang chỗ nước biển sâu gấp đôi. Độ chìm của thúng ra sao?',
        'Suppose the sample boat carries the same load from shallow seawater out to seawater twice as deep. How does its depth in the water change?'),
      q('Miễn thúng nổi tự do không chạm đáy và nước biển vẫn vậy, trọng lượng không đổi nên độ chìm gần như vẫn thế.',
        'As long as the boat floats clear of the seabed in the same seawater, unchanged weight means unchanged depth.')),
    dCase('d6', 'rainIn', q('mưa đọng không tát', 'rain fills boat'), 2,
      q('Giả sử thúng mẫu đang đậu trên biển lặng, trời đổ mưa rào làm nước mưa đọng thêm trong lòng thúng mà chưa kịp tát ra. Thúng chìm ra sao?',
        'Suppose a heavy shower fills the open sample boat with extra rainwater and nobody bails it out. How does the boat sit?'),
      q('Nước mưa đọng trong lòng làm tổng trọng lượng tăng thêm nên thúng phải chìm sâu hơn.',
        'Collected rainwater adds extra weight inside the hull, pushing the boat deeper into the sea.'))
  ];

  /* ---------- Game 2: What does this clue say? Sequence: [1, 0, 0, 2, 2, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['freshPaint', q('thợ mới quét sơn', 'fresh white paint')],
      ['heavyLoad', q('từng chở rất nặng', 'carried heavy load')],
      ['noResin', q('chưa quét dầu rái', 'no resin coat')]
    ], 1,
      q('Mặt ngoài một chiếc thúng úp trên cát có vệt trắng muối nằm ngang cao gần sát vành. Dấu này nói gì?',
        'On the outside of a boat drying on the sand sits a white horizontal salt line close to the rim. What does this clue say?'),
      q('Vệt muối đánh dấu mực nước biển từng dâng sát vành, chứng tỏ thúng đã có lần chở rất nặng nên chìm sâu (Ý B).',
        'The salt line marks how high seawater rose near the rim, showing the boat once carried a very heavy load (Choice B).')),
    cCase('u2', [
      ['roundHull', q('thúng tròn đều', 'round, no bow')],
      ['brokenOar', q('mái dầm bị gãy', 'broken paddle')],
      ['seaHole', q('đáy thúng thủng', 'hole in bottom')]
    ], 0,
      q('Một người mới tập cứ chèo mãi một bên thì chiếc thúng không đi thẳng mà xoay tròn tại chỗ. Dấu này nói gì?',
        'A beginner keeps paddling on one side and the boat spins in circles instead of going straight. What does this clue say?'),
      q('Thúng tròn đều, không có mũi nhọn rẽ nước đi thẳng nên chèo lệch một bên sẽ làm thúng quay tròn (Ý A).',
        'A round boat has no pointed bow to track straight, so paddling on one side spins it in place (Choice A).')),
    cCase('u3', [
      ['bailGear', q('tát nước rỉ vào', 'bail out water')],
      ['cookPot', q('nấu ăn trên biển', 'cook at sea')],
      ['addWeight', q('làm thúng nặng', 'weigh it down')]
    ], 0,
      q('Trong lòng hầu hết thuyền thúng đi biển đều để sẵn một cái gáo nhỏ và miếng xốp. Dấu này nói gì?',
        'Inside nearly every working basket boat sit a small scoop and a sponge. What does this clue say?'),
      q('Sóng tạt hoặc nước rỉ vào làm thúng nặng thêm nên người chèo luôn mang gáo và xốp để tát sạch nước (Ý A).',
        'Splash or small leaks add weight inside, so fishers carry a scoop and sponge to bail water out (Choice A).')),
    cCase('u4', [
      ['washBoat', q('rửa sạch mùi tre', 'rinse smell')],
      ['makeHeavy', q('ngâm cho nặng', 'soak to weigh')],
      ['leakTest', q('tìm chỗ rỉ nước', 'check for leaks')]
    ], 2,
      q('Làm xong một chiếc thúng mới, người thợ đổ nước vào lòng thúng rồi đi chậm quanh mặt ngoài nhìn kĩ. Dấu này nói gì?',
        'After finishing a new boat, the maker pours water inside and walks slowly around the outside inspecting it. What does this clue say?'),
      q('Nếu chỗ nào còn hở, nước sẽ thấm rỉ ra mặt ngoài giúp thợ phát hiện và trét kín lại trước khi ra biển (Ý C).',
        'Any unsealed gap lets water seep to the outside so the maker can patch it before launching (Choice C).')),
    cCase('u5', [
      ['hideMat', q('giấu tre khỏi gió', 'hide from wind')],
      ['dryFish', q('phơi cá dưới cát', 'dry fish in sand')],
      ['shapeCurve', q('uốn dáng cong', 'shape the curve')]
    ], 2,
      q('Trong xưởng làm thúng, một tấm mê tre phẳng đang nằm trong hố tròn có đất cát ép chặt xung quanh. Dấu này nói gì?',
        'In a boat workshop, a flat woven bamboo mat sits pressed inside a round pit packed with sand. What does this clue say?'),
      q('Thợ ép tấm mê phẳng xuống hố tròn để uốn thành dáng lòng bát cong trước khi buộc vành miệng thúng (Ý C).',
        'Makers press the flat mat into a round pit to form its curved bowl shape before binding the rim (Choice C).')),
    cCase('u6', [
      ['brandNew', q('thúng mới đan', 'brand-new boat')],
      ['needPatch', q('cần trét lại kín', 'needs resealing')],
      ['goFaster', q('chạy nhanh hơn', 'makes it faster')]
    ], 1,
      q('Lớp nâu óng ở đáy một chiếc thúng dùng lâu năm bị tróc một mảng, lộ rõ các nan tre bên dưới. Dấu này nói gì?',
        'The glossy brown coat on an old boat’s bottom has flaked off in one patch, exposing bare bamboo strips. What does this clue say?'),
      q('Lớp dầu rái và trét kín đã mòn sau nhiều năm gặp nước biển, cần trét và quét lại kẻo nước rỉ qua khe nan (Ý B).',
        'The waterproof resin and sealing coat have worn away, so it must be resealed before water leaks through (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'depth', task: 'p8tt-t1',
      name: q('Thúng chìm sâu hơn hay nông hơn?', 'Does the boat sit deeper or higher?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với thúng mẫu kín nước đang chở một người, cuộn lưới ướt và ít nước đọng trên biển lặng. Con đoán độ chìm đổi ra sao.',
        'Each case changes one thing on a supposed sealed boat carrying one adult, a wet net coil and a little bilge water on calm sea. Guess how its depth changes.'),
      cases: DEPTH_CASES
    },
    {
      id: 'clue', task: 'p8tt-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế ở làng thuyền thúng rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue from basket-boat villages, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawDepthEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the new depth */
    var b = seaBox(18, 18, 164, 144, 0.56);
    var s = b.svg;
    if (kind === 'addFish') {
      s += basketBoat(100, b.waterY, 82, 46, { sink: 0.45, person: true, fish: true }) +
        KL.svg.arrow(132, 34, 122, 60, AMBER, 3.5);
    } else if (kind === 'dropNet') {
      s += basketBoat(86, b.waterY, 76, 44, { sink: 0.45, person: true }) +
        KL.svg.arrow(110, 62, 152, 46, GREEN, 3.5) +
        oval(160, 44, 10, 7, '#64748b', INK);
    } else if (kind === 'bailOut') {
      s += basketBoat(96, b.waterY, 80, 44, { sink: 0.45, person: true, waterIn: true }) +
        KL.svg.arrow(118, 66, 154, 48, BLUE, 3.5);
    } else if (kind === 'paintRim') {
      s += basketBoat(100, b.waterY, 82, 46, { sink: 0.45, person: true, redRim: true });
    } else if (kind === 'deepSea') {
      var b2 = seaBox(18, 18, 164, 144, 0.42);
      s = b2.svg + basketBoat(100, b2.waterY, 82, 46, { sink: 0.45, person: true }) +
        KL.svg.arrow(164, b2.waterY + 10, 164, 150, BLUE, 3);
    } else {
      s += basketBoat(100, b.waterY, 82, 46, { sink: 0.45, person: true, waterIn: true }) +
        path('M64,28 L58,46 M96,28 L90,46 M128,28 L122,46', BLUE, 2.4);
    }
    return s;
  }

  function drawDepthResult(ans) {
    /* Right panel x=224..382, y=18..162: shows new waterline after guess */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var wy = 104;
    var sink = ans === 0 ? 0.28 : ans === 2 ? 0.72 : 0.46;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      rect(226, wy, 154, 56, SEA, null, 0, 6) +
      path('M226,' + wy + ' H380', SEA_DARK, 2.2) +
      basketBoat(292, wy, 82, 46, { sink: sink, person: true });
    if (ans === 0) {
      s += KL.svg.arrow(356, 108, 356, 52, GREEN, 5);
    } else if (ans === 1) {
      s += path('M340,76 H368 M340,92 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(356, 52, 356, 108, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'heavyLoad') {
      s += basketBoat(cx, cy + 4, 34, 22, { sink: 0.5, saltLine: true });
    } else if (kind === 'freshPaint') {
      s += rect(cx - 10, cy - 10, 20, 20, '#ffffff', LINE, 1.5, 3);
    } else if (kind === 'noResin') {
      s += basketBoat(cx, cy + 4, 34, 22, { sink: 0.4, unsealed: true });
    } else if (kind === 'roundHull') {
      s += dot(cx, cy, 13, RESIN_LT, RIM) + path('M' + (cx - 16) + ',' + cy + ' A16,16 0 1,1 ' + (cx + 12) + ',' + (cy - 10), BLUE, 2);
    } else if (kind === 'brokenOar') {
      s += path('M' + (cx - 14) + ',' + (cy + 10) + ' L' + (cx - 2) + ',' + cy + ' M' + (cx + 4) + ',' + (cy - 4) + ' L' + (cx + 14) + ',' + (cy - 12), RED, 3);
    } else if (kind === 'seaHole') {
      s += basketBoat(cx, cy + 4, 34, 22, { sink: 0.5 }) + dot(cx, cy + 8, 4, RED);
    } else if (kind === 'bailGear') {
      s += rect(cx - 14, cy - 6, 14, 14, '#fde047', AMBER, 1.2, 3) + oval(cx + 9, cy + 2, 8, 6, SEA, BLUE);
    } else if (kind === 'cookPot') {
      s += rect(cx - 12, cy - 4, 24, 14, '#94a3b8', INK, 1.3, 3);
    } else if (kind === 'addWeight') {
      s += KL.svg.arrow(cx, cy - 12, cx, cy + 12, RED, 3.2);
    } else if (kind === 'leakTest') {
      s += basketBoat(cx, cy + 2, 34, 22, { sink: 0.4, waterIn: true }) + dot(cx + 14, cy + 14, 3, BLUE);
    } else if (kind === 'washBoat') {
      s += dot(cx - 8, cy, 4, SEA, BLUE) + dot(cx + 6, cy - 6, 4, SEA, BLUE) + dot(cx + 6, cy + 8, 4, SEA, BLUE);
    } else if (kind === 'makeHeavy') {
      s += rect(cx - 12, cy - 10, 24, 20, '#cbd5e1', INK, 1.4, 2);
    } else if (kind === 'shapeCurve') {
      s += path('M' + (cx - 16) + ',' + (cy - 6) + ' Q' + cx + ',' + (cy + 18) + ' ' + (cx + 16) + ',' + (cy - 6), RESIN, 3.5);
    } else if (kind === 'hideMat') {
      s += rect(cx - 14, cy - 4, 28, 12, BAMBOO, AMBER, 1.4, 2);
    } else if (kind === 'dryFish') {
      s += oval(cx, cy, 13, 6, '#94a3b8', INK);
    } else if (kind === 'needPatch') {
      s += basketBoat(cx, cy + 4, 34, 22, { sink: 0.4, flake: true });
    } else if (kind === 'brandNew') {
      s += basketBoat(cx, cy + 4, 34, 22, { sink: 0.4 });
    } else if (kind === 'goFaster') {
      s += KL.svg.arrow(cx - 14, cy, cx + 14, cy, GREEN, 3.2);
    }
    return s;
  }

  function clueRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      clueIcon(row[0], 72, yc) +
      KL.svg.t(229, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'depth') {
      s += drawDepthEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SEA_DARK, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawDepthResult(c.answer);
      }
      s += KL.svg.t(200, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      s += clueRow(46 + 82 * i, row, 'ABC'[i], i === c.answer, done);
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 46 + 82 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 7);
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
    KL.ui.addStyle('p8-basket-boat-w', '.p8tt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8tt .wk-seg{flex-wrap:wrap}.p8tt .wk-seg button{min-height:46px;min-width:48px}.p8tt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8tt'), redraw = [];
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
    marks: marks, DEPTH_CASES: DEPTH_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval,
      basketBoat: basketBoat, seaBox: seaBox, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-basket-boat/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
