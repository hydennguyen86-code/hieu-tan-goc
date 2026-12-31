/* Widget for b8-sea-grape: (1) whether sea grapes grow faster, about the same, or slower in a
 * supposed sample pond (30‰ salinity, 29 °C, right shade net, water exchanged every two days)
 * after one change: swapping net rope colour from blue to red, opening the tide gate for fresh
 * 33‰ seawater, a cold snap dropping pond water to 21 °C, stirred mud coating the beads for a
 * week, keeping the gate shut three weeks until minerals run low, changing the pond name sign;
 * (2) reading six real-world clues in sea-grape ponds (tiny gas bubbles on beads mid-morning,
 * meter reading 23‰ after three rainy days, empty ponds in November without damage, long stems
 * with sparse beads in a deeply shaded corner, thin silt coating beads, one seed piece spreading
 * linked upright stems).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|lux|m³|kg|gam|g|cm|m|ngày|tuần|tháng|câu|ao|khay|chậu|lớp|nhánh|hạt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|lux|m³|kg|grams?|g|cm|m|days?|weeks?|months?|cases?|ponds?|trays?|pots?|layers?|stems?|beads?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', GRAPE = '#16a34a', GRAPE_HI = '#4ade80', PALE = '#bef264',
    SAND = '#d6b38c', MUD = '#92400e', NET = '#1e293b',
    RED = '#dc2626', AMBER = '#d97706', YELLOW = '#facc15';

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

  /** Sea-grape frond: horizontal green runner on sand-mud bottom, rhizoid tufts below,
   *  upright stems packed with tiny green round beads (NOT leafy grapevine, NOT floating).
   *  opts: { stems, tall, pale, sparse, mud, bubbles } */
  function seaGrape(x, baseY, w, opts) {
    var o = opts || {}, n = o.stems || 4, h = o.tall ? 34 : 24;
    var stemCol = o.pale ? '#84cc16' : GREEN;
    var beadCol = o.pale ? PALE : GRAPE;
    var out = '';
    /* Horizontal green runner along the bottom */
    out += path('M' + r1(x) + ',' + r1(baseY) + ' H' + r1(x + w), stemCol, 3.2, ' stroke-linecap="round"');
    /* Rhizoid tufts anchoring into sand-mud */
    for (var i = 0; i < n; i++) {
      var sx = x + w * (i + 0.5) / n;
      out += path('M' + r1(sx) + ',' + r1(baseY + 1) + ' L' + r1(sx - 4) + ',' + r1(baseY + 9) +
        ' M' + r1(sx) + ',' + r1(baseY + 1) + ' L' + r1(sx + 4) + ',' + r1(baseY + 9), MUD, 1.4);
      /* Upright stem */
      out += path('M' + r1(sx) + ',' + r1(baseY) + ' V' + r1(baseY - h), stemCol, 2.2);
      /* Cluster of tiny round beads along upright stem */
      var rows = o.sparse ? 3 : 5;
      for (var j = 1; j <= rows; j++) {
        var by = baseY - (h * j / (rows + 0.4));
        var br = o.sparse ? 2.4 : 3.2;
        out += dot(sx - 3.2, by, br, beadCol, GREEN) + dot(sx + 3.2, by, br, beadCol, GREEN);
        if (o.mud) out += dot(sx, by, 2.1, MUD);
      }
      out += dot(sx, baseY - h - 2, o.sparse ? 2.3 : 3, beadCol, GREEN);
      if (o.bubbles) {
        out += dot(sx + 5, baseY - h + 4, 2.2, '#ffffff', SURF) + dot(sx - 4, baseY - h - 7, 1.8, '#ffffff', SURF);
      }
    }
    return out;
  }

  /** Shallow seawater pond with sand-mud bottom, poles and overhead black shade net.
   *  opts: { tornNet, darkNet, ropeRed, gateOpen, gateClosed, mud, cold, sign, pale, stems } */
  function seaPond(x, y, w, h, opts) {
    var o = opts || {}, out = '';
    var waterY = y + h * 0.42, sandY = y + h * 0.8;
    out += rect(x, y, w, h, SKY, LINE, 2, 10);
    /* Water body */
    var wCol = o.mud ? '#d6c3a5' : o.cold ? '#93c5fd' : WATER;
    out += rect(x + 2, waterY, w - 4, sandY - waterY, wCol);
    out += path('M' + (x + 2) + ',' + r1(waterY) + ' H' + (x + w - 2), SURF, 2);
    /* Sand-mud bottom */
    out += rect(x + 2, sandY, w - 4, y + h - sandY - 2, SAND, null, 0, 6);
    /* Posts + black shade net overhead */
    var netY = y + 18;
    out += path('M' + (x + 12) + ',' + r1(sandY) + ' V' + netY + ' M' + (x + w - 12) + ',' + r1(sandY) + ' V' + netY, MUD, 3);
    if (!o.noNet) {
      var netW = o.tornNet ? (w - 24) * 0.45 : (w - 24);
      out += rect(x + 12, netY - 4, netW, o.darkNet ? 10 : 7, NET, INK, 1.2, 2);
      if (o.ropeRed) {
        out += path('M' + (x + 12) + ',' + (netY + 3) + ' L' + (x + 6) + ',' + (netY + 14) +
          ' M' + (x + w - 12) + ',' + (netY + 3) + ' L' + (x + w - 6) + ',' + (netY + 14), RED, 3);
      }
    }
    /* Tide gate on right edge */
    if (o.gateOpen || o.gateClosed) {
      out += rect(x + w - 16, waterY + 4, 14, 24, o.gateClosed ? MUD : '#e0f2fe', INK, 1.6, 2);
      if (o.gateOpen) out += KL.svg.arrow(x + w - 4, waterY + 16, x + w - 34, waterY + 16, BLUE, 3);
    }
    if (o.sign) {
      out += path('M' + (x + w - 30) + ',' + r1(waterY) + ' V' + (y + 34), MUD, 2.5) +
        rect(x + w - 48, y + 26, 36, 16, '#fef3c7', LINE, 1.4, 3) +
        path('M' + (x + w - 42) + ',' + (y + 34) + ' H' + (x + w - 18), SLATE, 2);
    }
    if (!o.empty) {
      out += seaGrape(x + 22, sandY - 1, w - 44, { stems: o.stems || 4, mud: o.mud, pale: o.pale, tall: o.tall, sparse: o.sparse });
    }
    return out;
  }

  function sunIcon(cx, cy, r) {
    return dot(cx, cy, r, YELLOW, AMBER) +
      path('M' + cx + ',' + (cy - r - 5) + ' V' + (cy - r - 2) +
        ' M' + cx + ',' + (cy + r + 2) + ' V' + (cy + r + 5) +
        ' M' + (cx - r - 5) + ',' + cy + ' H' + (cx - r - 2) +
        ' M' + (cx + r + 2) + ',' + cy + ' H' + (cx + r + 5), AMBER, 2, ' stroke-linecap="round"');
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Faster or slower? Sequence: [1, 0, 2, 2, 2, 1] ---------- */
  var GROW_OPTS = [
    q('Lớn nhanh hơn', 'Grows faster'),
    q('Gần như vẫn thế', 'About the same'),
    q('Lớn chậm hơn', 'Grows slower')
  ];
  function gCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'grow', kind: kind, tag: tag, keys: [0, 1, 2], opts: GROW_OPTS, answer: answer, ask: ask, why: why };
  }
  var GROW_CASES = [
    gCase('g1', 'ropeColor', q('đổi màu dây lưới', 'new rope colour'), 1,
      q('Giả sử ao mẫu mặn 30‰, 28 °C, che lưới vừa đủ, hai ngày thay nước một lần. Người nuôi đổi dây buộc lưới từ màu xanh sang màu đỏ. Rong lớn ra sao?',
        'Suppose the sample pond is 30‰, 28 °C, properly shaded, exchanged every two days. The grower swaps blue net ropes for red ones. How do sea grapes grow?'),
      q('Màu dây buộc ở mép cọc không làm đổi độ mặn, nhiệt độ hay lượng ánh sáng xuống ao nên rong lớn gần như vẫn thế.',
        'Rope colour on the poles changes neither salinity, warmth nor shade over the pond, so growth stays about the same.')),
    gCase('g2', 'freshSeawater', q('lấy nước biển 33‰', 'fresh 33‰ tide'), 0,
      q('Giả sử ao mẫu đang 30‰, 28 °C, che lưới vừa đủ. Người nuôi mở cống lấy nước biển mới đưa độ mặn lên 33‰ và thêm muối khoáng. Rong lớn ra sao?',
        'Suppose the sample pond is 30‰, 28 °C and shaded. The grower opens the gate for fresh seawater, raising salinity to 33‰ with new minerals. How do they grow?'),
      q('Độ mặn 33‰ rơi đúng khoảng tốt nhất của rong nho kèm nguồn muối khoáng mới nên rong lớn nhanh hơn.',
        '33‰ sits right in the ideal salinity range with fresh marine minerals, so sea grapes grow faster.')),
    gCase('g3', 'coldWater', q('nước lạnh 21 °C', 'cold water 21 °C'), 2,
      q('Giả sử ao mẫu 30‰, che lưới vừa đủ, thay nước đều. Một đợt gió lạnh kéo nước ao xuống còn 21 °C suốt nhiều ngày. Rong lớn ra sao?',
        'Suppose the sample pond is 30‰, shaded and exchanged regularly. A cold snap cools the water down to 21 °C for days. How do sea grapes grow?'),
      q('Rong nho hợp khoảng 28–30 °C; xuống gần 20 °C thì rong gần như ngừng phát triển nên lớn chậm hơn rõ.',
        'Sea grapes thrive at 28–30 °C; near 20 °C growth almost stops, so they grow much slower.')),
    gCase('g4', 'muddyWater', q('bùn phủ kín hạt', 'mud coats beads'), 2,
      q('Giả sử ao mẫu 30‰, 28 °C, che lưới vừa đủ. Bùn dưới đáy bị khuấy đục suốt tuần rồi lắng phủ kín các hạt rong. Rong lớn ra sao?',
        'Suppose the sample pond is 30‰, 28 °C and shaded. Stirred bottom mud clouds the pond all week and coats the beads. How do sea grapes grow?'),
      q('Lớp bùn phủ kín bề mặt cản ánh sáng và cản rong hút muối khoáng qua bề mặt nên rong lớn chậm hơn.',
        'Mud coating the beads blocks sunlight and slows mineral uptake across the surface, so growth slows.')),
    gCase('g5', 'closedGate', q('3 tuần đóng cống', '3 weeks no change'), 2,
      q('Giả sử ao mẫu 30‰, 28 °C, che lưới vừa đủ. Cống bị đóng suốt 3 tuần không thay nước nên muối khoáng trong ao cạn dần. Rong lớn ra sao?',
        'Suppose the sample pond is 30‰, 28 °C and shaded. The gate stays shut for 3 weeks with no water exchange so minerals run low. How do they grow?'),
      q('Rong hút muối khoáng trực tiếp từ nước biển; đóng cống lâu không bổ sung khiến rong thiếu chất và lớn chậm hơn.',
        'Sea grapes absorb minerals straight from seawater; weeks without exchange starve them so growth slows.')),
    gCase('g6', 'pondSign', q('đổi biển tên ao', 'new pond sign'), 1,
      q('Giả sử ao mẫu 30‰, 28 °C, che lưới vừa đủ, thay nước đều. Chủ ao gắn một biển tên ao mới trên bờ. Rong lớn ra sao?',
        'Suppose the sample pond is 30‰, 28 °C, shaded and exchanged regularly. The grower puts up a new pond name sign on the bank. How do they grow?'),
      q('Biển tên đặt trên bờ không tác động tới nước biển, ánh sáng hay nhiệt độ ao nên rong lớn gần như vẫn thế.',
        'A sign on the bank does not alter seawater, light or warmth, so growth stays about the same.'))
  ];

  /* ---------- Game 2: What does this clue say? Sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['bubbles', q('đang quang hợp', 'photosynthesising')],
      ['boiling', q('nước ao đang sôi', 'pond is boiling')],
      ['fishAir', q('cá thổi bọt lên', 'fish blew air')]
    ], 0,
      q('Giữa buổi sáng có nắng nhẹ qua lưới, nhiều bọt khí li ti bám đều trên các hạt rong nho. Dấu này nói gì?',
        'Mid-morning under filtered sun, tiny gas bubbles cling all over the green sea-grape beads. What does this clue say?'),
      q('Khi có ánh sáng phù hợp, rong nho quang hợp tạo thức ăn và thải khí oxygen thành những bọt li ti bám trên hạt (Ý A).',
        'Under suitable light, sea grapes photosynthesise, releasing oxygen as tiny bubbles on the beads (Choice A).')),
    cCase('u2', [
      ['saltRise', q('muối tăng mạnh', 'salt jumped up')],
      ['meterBad', q('máy đo bị hỏng', 'broken meter')],
      ['rainDrop', q('mưa làm loãng ao', 'rain diluted pond')]
    ], 2,
      q('Sau ba ngày mưa kéo dài, người nuôi đo nước ao thấy độ mặn tụt xuống 23‰. Dấu này nói gì?',
        'After three straight days of rain, the grower measures pond salinity down at 23‰. What does this clue say?'),
      q('Nước mưa là nước ngọt đổ xuống làm loãng nước biển trong ao, kéo độ mặn xuống dưới ngưỡng 25‰ rong ngừng lớn (Ý C).',
        'Fresh rainwater diluted the seawater pond, pulling salinity below the 25‰ growth limit (Choice C).')),
    cCase('u3', [
      ['stolen', q('bị trộm hái hết', 'all stolen away')],
      ['badPond', q('ao bỏ luôn rồi', 'pond abandoned')],
      ['novEmpty', q('mùa mưa nghỉ nuôi', 'rainy season rest')]
    ], 2,
      q('Sang tháng 11, các ao rong nho ven vịnh Vân Phong đều bỏ trống dù bờ ao và lưới vẫn nguyên vẹn. Dấu này nói gì?',
        'In November, sea-grape ponds around Van Phong Bay stand empty even though banks and nets are intact. What does this clue say?'),
      q('Mùa mưa ở Khánh Hoà làm nước biển nhạt và lạnh hơn, nên người nuôi thường chỉ trồng khoảng tháng 3 tới tháng 10 rồi nghỉ (Ý C).',
        'Rainy months bring fresher, cooler water, so growers usually farm from March to October and pause in winter (Choice C).')),
    cCase('u4', [
      ['tooSalty', q('nước quá mặn', 'water too salty')],
      ['lowLight', q('góc đó thiếu sáng', 'too little light')],
      ['oldStem', q('rong đã quá già', 'stems too old')]
    ], 1,
      q('Ở góc ao bị căng chồng nhiều lớp lưới rậm, nhánh rong mọc vươn dài nhưng hạt nhỏ và rất thưa. Dấu này nói gì?',
        'In a pond corner covered by dense overlapping nets, sea-grape stems grow long with sparse tiny beads. What does this clue say?'),
      q('Che quá rậm làm góc ao thiếu ánh sáng, rong không đủ quang hợp nên hạt mọc thưa và nhỏ (Ý B).',
        'Overly dense shade starves that corner of light, limiting photosynthesis so beads stay sparse (Choice B).')),
    cCase('u5', [
      ['newSalt', q('muối mới kết tinh', 'fresh salt crust')],
      ['siltCoat', q('nước đục ít thay', 'silty stale water')],
      ['ripeGrape', q('hạt sắp chín ngọt', 'beads ripening')]
    ], 1,
      q('Nhấc một nhánh rong lên thấy quanh các hạt xanh phủ một lớp bùn mịn màu nâu. Dấu này nói gì?',
        'Lifting a frond reveals a thin brown coat of fine silt clinging to the green beads. What does this clue say?'),
      q('Ao bị khuấy đục hoặc ít thay nước làm bùn lơ lửng bám lên bề mặt hạt rong, cản ánh sáng và muối khoáng (Ý B).',
        'Cloudy water or infrequent exchange lets silt settle onto the beads, blocking light and minerals (Choice B).')),
    cCase('u6', [
      ['runnerGrow', q('lan bằng sợi bò', 'spreads by runner')],
      ['seedDrop', q('hạt rụng nảy mầm', 'seeds sprouted')],
      ['fishPlant', q('cá cắn tách ra', 'fish planted it')]
    ], 0,
      q('Từ một đoạn rong giống gắn xuống khay cát bùn, vài tuần sau mọc ra nhiều nhánh đứng nối liền nhau trên cùng một sợi xanh. Dấu này nói gì?',
        'From one seed piece pinned to sand-mud, many upright stems rise along one linked green strand weeks later. What does this clue say?'),
      q('Rong nho không có hột để gieo mà bò ngang bằng sợi bò bám cát bùn rồi mọc tiếp các nhánh đứng mang hạt (Ý A).',
        'Sea grapes have no seeds; they spread horizontally via a green runner anchored in sand-mud, sending up beaded stems (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'grow', task: 'b8rn-t1',
      name: q('Rong lớn nhanh hơn hay chậm hơn?', 'Faster or slower growth?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với ao mẫu (30‰, 28 °C, che lưới vừa đủ, thay nước hai ngày một lần). Con đoán rong lớn ra sao.',
        'Each case changes one feature from a supposed sample pond (30‰, 28 °C, right shade, water exchanged every two days). Guess how growth changes.'),
      cases: GROW_CASES
    },
    {
      id: 'clue', task: 'b8rn-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế ở ao rong nho rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue from sea-grape ponds, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawGrowEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    if (kind === 'ropeColor') return seaPond(18, 18, 164, 144, { ropeRed: true });
    if (kind === 'freshSeawater') return seaPond(18, 18, 164, 144, { gateOpen: true });
    if (kind === 'coldWater') return seaPond(18, 18, 164, 144, { cold: true }) +
      KL.svg.t(100, 74, '21 °C', '21 °C', { size: 22, weight: 800, fill: BLUE });
    if (kind === 'muddyWater') return seaPond(18, 18, 164, 144, { mud: true });
    if (kind === 'closedGate') return seaPond(18, 18, 164, 144, { gateClosed: true });
    return seaPond(18, 18, 164, 144, { sign: true });
  }

  function drawGrowResult(ans) {
    /* Right panel x=224..382, y=18..162: draws new sea-grape stems after guess */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      rect(226, 128, 154, 32, SAND, null, 0, 6);
    if (ans === 0) {
      s += seaGrape(238, 127, 94, { stems: 5, tall: true }) +
        KL.svg.arrow(356, 114, 356, 56, GREEN, 5) +
        checkMark(356, 142);
    } else if (ans === 1) {
      s += seaGrape(242, 127, 86, { stems: 3 }) +
        path('M336,78 H368 M336,94 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += seaGrape(248, 127, 74, { stems: 2, pale: true, sparse: true }) +
        KL.svg.arrow(356, 56, 356, 114, RED, 5) +
        crossMark(356, 142, 8);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'bubbles') {
      s += seaGrape(cx - 16, cy + 14, 32, { stems: 2, bubbles: true });
    } else if (kind === 'boiling') {
      s += path('M' + (cx - 12) + ',' + (cy + 12) + ' Q' + cx + ',' + cy + ' ' + (cx + 12) + ',' + (cy + 12), RED, 3) + dot(cx, cy - 8, 4, RED);
    } else if (kind === 'fishAir') {
      s += oval(cx - 4, cy + 4, 10, 5, SURF, BLUE) + dot(cx + 10, cy - 8, 3, '#ffffff', SURF);
    } else if (kind === 'saltRise') {
      s += KL.svg.arrow(cx, cy + 12, cx, cy - 12, AMBER, 3.4);
    } else if (kind === 'meterBad') {
      s += rect(cx - 12, cy - 12, 24, 24, '#e2e8f0', LINE, 1.4, 3) + crossMark(cx, cy, 5);
    } else if (kind === 'rainDrop') {
      s += path('M' + (cx - 10) + ',' + (cy - 14) + ' L' + (cx - 14) + ',' + (cy - 2) + ' M' + cx + ',' + (cy - 14) + ' L' + (cx - 4) + ',' + (cy - 2) + ' M' + (cx + 10) + ',' + (cy - 14) + ' L' + (cx + 6) + ',' + (cy - 2), SURF, 2.2) +
        rect(cx - 18, cy + 6, 36, 10, WATER, SURF, 1, 2);
    } else if (kind === 'stolen') {
      s += rect(cx - 16, cy - 10, 32, 20, WATER, SLATE, 1.2, 2) + crossMark(cx, cy, 5);
    } else if (kind === 'badPond') {
      s += rect(cx - 16, cy + 4, 32, 12, SAND, MUD, 1.2, 2);
    } else if (kind === 'novEmpty') {
      s += path('M' + (cx - 10) + ',' + (cy - 14) + ' L' + (cx - 14) + ',' + (cy - 4) + ' M' + (cx + 8) + ',' + (cy - 14) + ' L' + (cx + 4) + ',' + (cy - 4), SURF, 2) +
        rect(cx - 16, cy + 2, 32, 12, WATER, LINE, 1.2, 2);
    } else if (kind === 'tooSalty') {
      s += dot(cx - 8, cy + 4, 3, '#ffffff', SLATE) + dot(cx, cy - 2, 3, '#ffffff', SLATE) + dot(cx + 8, cy + 4, 3, '#ffffff', SLATE);
    } else if (kind === 'lowLight') {
      s += rect(cx - 18, cy - 16, 36, 10, NET) + seaGrape(cx - 14, cy + 14, 28, { stems: 2, sparse: true });
    } else if (kind === 'oldStem') {
      s += seaGrape(cx - 14, cy + 14, 28, { stems: 2, pale: true });
    } else if (kind === 'newSalt') {
      s += rect(cx - 14, cy - 8, 28, 16, '#ffffff', SLATE, 1.4, 3);
    } else if (kind === 'siltCoat') {
      s += seaGrape(cx - 14, cy + 14, 28, { stems: 2, mud: true });
    } else if (kind === 'ripeGrape') {
      s += dot(cx, cy, 8, '#a855f7', LINE);
    } else if (kind === 'runnerGrow') {
      s += seaGrape(cx - 18, cy + 12, 36, { stems: 3 });
    } else if (kind === 'seedDrop') {
      s += dot(cx - 6, cy + 6, 4, MUD) + dot(cx + 6, cy + 6, 4, MUD);
    } else if (kind === 'fishPlant') {
      s += oval(cx, cy, 12, 6, SURF, BLUE);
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
    if (c.game === 'grow') {
      s += drawGrowEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawGrowResult(c.answer);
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
    KL.ui.addStyle('b8-sea-grape-w', '.b8rn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8rn .wk-seg{flex-wrap:wrap}.b8rn .wk-seg button{min-height:46px;min-width:48px}.b8rn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8rn'), redraw = [];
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
    marks: marks, GROW_CASES: GROW_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval,
      seaGrape: seaGrape, seaPond: seaPond, sunIcon: sunIcon,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-sea-grape/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
