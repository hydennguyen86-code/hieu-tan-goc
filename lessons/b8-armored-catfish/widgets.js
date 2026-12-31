/* Widget for b8-armored-catfish: (1) whether a supposed armored catfish population in a canal
 * grows above 60, stays about the same, or ends up below 60 after one year (starting from 20 fish
 * that normally reach 60): changing the person counting, half the canal drying up all season,
 * monthly netting to remove fish, more sheltered bank hollows for guarding eggs, much richer
 * bottom silt and algae, putting a new name sign at the canal mouth; (2) reading six real-world
 * clues around armored catfish (ventral sucker mouth, bony armour plates, bank holes exposed at
 * low water, male blocking a burrow entrance, still by day and moving all night, winding clean
 * trails across tank algae).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm²|cm|m|km|câu|con|trứng|hạt|lưới|tháng|năm|phút|hang|mẫu|đoạn)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm²|cm|m|km|cases?|fish|eggs?|beans?|nets?|months?|years?|minutes?|burrows?|samples?|stretches?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    FISH_BLUE = '#3b82f6', GREEN = '#15803d', ALGAE = '#4d7c0f',
    ARMOR = '#6b5b4d', ARMOR_DARK = '#443a31', ARMOR_STRIPE = '#332922',
    BANK = '#a16207', BANK_LIGHT = '#d6b38c', BURROW = '#292524',
    EGG = '#f97316', RED = '#dc2626', AMBER = '#d97706', YELLOW = '#facc15', NIGHT = '#1e293b';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + tr + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '" stroke-linejoin="round"' : '') + '/>';
  }

  /** Armored catfish: grey-brown body with armour-plate stripes, big head, ventral sucker mouth, high dorsal fin.
   *  opts: { flip, angle, highlightMouth, highlightPlates } */
  function catfish(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = '';
    var tr = o.angle ? ' transform="rotate(' + r1(o.angle) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    out += '<g' + tr + '>';
    /* High sail-like dorsal fin */
    out += poly(
      r1(cx - dir * 2 * k) + ',' + r1(cy - 6 * k) + ' ' +
      r1(cx + dir * 2 * k) + ',' + r1(cy - 20 * k) + ' ' +
      r1(cx - dir * 14 * k) + ',' + r1(cy - 17 * k) + ' ' +
      r1(cx - dir * 16 * k) + ',' + r1(cy - 5 * k),
      ARMOR_DARK, LINE, r1(1.2 * k)
    );
    /* Forked tail fin */
    out += poly(
      r1(cx - dir * 20 * k) + ',' + r1(cy) + ' ' +
      r1(cx - dir * 31 * k) + ',' + r1(cy - 10 * k) + ' ' +
      r1(cx - dir * 27 * k) + ',' + r1(cy) + ' ' +
      r1(cx - dir * 31 * k) + ',' + r1(cy + 10 * k),
      ARMOR_DARK, LINE, r1(1.2 * k)
    );
    /* Main tapered body + broad head */
    out += '<path d="M' + r1(cx + dir * 22 * k) + ',' + r1(cy + 5 * k) +
      ' Q' + r1(cx + dir * 22 * k) + ',' + r1(cy - 8 * k) + ' ' + r1(cx + dir * 6 * k) + ',' + r1(cy - 9 * k) +
      ' Q' + r1(cx - dir * 10 * k) + ',' + r1(cy - 8 * k) + ' ' + r1(cx - dir * 21 * k) + ',' + r1(cy - 2 * k) +
      ' L' + r1(cx - dir * 21 * k) + ',' + r1(cy + 3 * k) +
      ' Q' + r1(cx - dir * 6 * k) + ',' + r1(cy + 8 * k) + ' ' + r1(cx + dir * 22 * k) + ',' + r1(cy + 5 * k) +
      ' Z" fill="' + ARMOR + '" stroke="' + LINE + '" stroke-width="' + r1(1.4 * k) + '"/>';
    /* Bony armour plate stripes along flanks */
    var plateCol = o.highlightPlates ? AMBER : ARMOR_STRIPE;
    var pw = o.highlightPlates ? 2.1 * k : 1.3 * k;
    [-12, -6, 0, 6].forEach(function (dx) {
      out += path(
        'M' + r1(cx + dir * dx * k) + ',' + r1(cy - 6 * k) + ' L' + r1(cx + dir * (dx - 2) * k) + ',' + r1(cy + 5 * k),
        plateCol, r1(pw), ' stroke-linecap="round"'
      );
    });
    /* Ventral sucker mouth underneath head */
    out += oval(cx + dir * 16 * k, cy + 6.5 * k, 4.8 * k, 2.5 * k, o.highlightMouth ? '#fef08a' : '#d6c7b8', LINE);
    /* Pectoral spine fin */
    out += poly(
      r1(cx + dir * 6 * k) + ',' + r1(cy + 5 * k) + ' ' +
      r1(cx - dir * 3 * k) + ',' + r1(cy + 12 * k) + ' ' +
      r1(cx + dir * 1 * k) + ',' + r1(cy + 5 * k),
      ARMOR_DARK, LINE, r1(1.1 * k)
    );
    /* Eye on upper head */
    out += dot(cx + dir * 13 * k, cy - 2.5 * k, 2.1 * k, '#ffffff', LINE) +
      dot(cx + dir * 13.5 * k, cy - 2.5 * k, 1 * k, INK);
    out += '</g>';
    return out;
  }

  /** Small native blue fish. */
  function smallFish(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    return poly(
      r1(cx - dir * 8 * k) + ',' + r1(cy) + ' ' +
      r1(cx - dir * 14 * k) + ',' + r1(cy - 5 * k) + ' ' +
      r1(cx - dir * 14 * k) + ',' + r1(cy + 5 * k),
      '#60a5fa', LINE, r1(1 * k)
    ) +
      oval(cx, cy, 9 * k, 4.8 * k, FISH_BLUE, LINE) +
      dot(cx + dir * 4.5 * k, cy - 1 * k, 1.3 * k, '#ffffff');
  }

  /** Cluster of orange eggs. */
  function eggCluster(cx, cy, r) {
    var d = r || 3.4;
    return dot(cx - d * 1.1, cy + d * 0.5, d, EGG, BANK) +
      dot(cx + d * 0.9, cy + d * 0.6, d, EGG, BANK) +
      dot(cx, cy - d * 0.7, d, EGG, BANK) +
      dot(cx - d * 0.2, cy + d * 1.1, d, EGG, BANK);
  }

  /** Rising white air bubbles. */
  function bubbles(x, y, count) {
    var n = count || 3, out = '';
    for (var i = 0; i < n; i++) {
      out += dot(x + (i % 2 ? 4 : -2), y - i * 11, 2.6 + (i % 2) * 1.1, '#ffffff', SURF);
    }
    return out;
  }

  /** Canal bank with optional burrow cutout. */
  function canalBank(x, y, w, h, hasBurrow, burrowLeft) {
    var out = rect(x, y, w, h, BANK_LIGHT, BANK, 1.8, 4) +
      path('M' + r1(x) + ',' + r1(y + 4) + ' H' + r1(x + w), GREEN, 4, ' stroke-linecap="round"');
    if (hasBurrow) {
      var bx = burrowLeft ? x : x + w * 0.22;
      var bw = w * 0.78;
      out += rect(bx, y + h * 0.36, bw, h * 0.38, BURROW, LINE, 1.5, 8);
    }
    return out;
  }

  /** Water strip with surface line. */
  function waterBox(x, y, w, h) {
    return rect(x, y, w, h, WATER, null, 0, 4) +
      path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), SURF, 2.2);
  }

  /** Simple fishing net icon. */
  function netIcon(cx, cy, s) {
    var k = s || 1;
    return path('M' + r1(cx - 16 * k) + ',' + r1(cy - 14 * k) + ' L' + r1(cx - 4 * k) + ',' + r1(cy - 2 * k), BANK, r1(3 * k), ' stroke-linecap="round"') +
      oval(cx + 6 * k, cy + 4 * k, 12 * k, 8 * k, '#f8fafc', LINE, 18) +
      path('M' + r1(cx - 2 * k) + ',' + r1(cy + 2 * k) + ' L' + r1(cx + 14 * k) + ',' + r1(cy + 6 * k) +
        ' M' + r1(cx + 4 * k) + ',' + r1(cy - 3 * k) + ' L' + r1(cx + 8 * k) + ',' + r1(cy + 11 * k), SLATE, r1(1.3 * k));
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: More or fewer fish? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var POP_OPTS = [
    q('Đông hơn 60 con', 'More than 60 fish'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít hơn 60 con', 'Fewer than 60 fish')
  ];
  function pCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'pop', kind: kind, tag: tag, keys: [0, 1, 2], opts: POP_OPTS, answer: answer, ask: ask, why: why };
  }
  var POP_CASES = [
    pCase('p1', 'counter', q('đổi người đứng đếm', 'change the counter'), 1,
      q('Giả sử kênh mẫu từ 20 con thường lên 60 con sau 1 năm. Nếu chỉ đổi người đứng trên bờ đếm cá bằng đúng cách cũ, đàn cá sau 1 năm ra sao?',
        'Suppose the model canal grows from 20 to 60 fish in 1 year. If only the person counting on the bank changes using the same method, what happens after 1 year?'),
      q('Đổi người đếm không làm thay đổi thức ăn, chỗ đẻ hay số cá bị bắt, nên đàn cá vẫn gần như 60 con.',
        'Changing the counter does not alter food, nesting holes or removals, so the population stays near 60 fish.')),
    pCase('p2', 'dryCanal', q('nước cạn mất nửa kênh', 'half the canal dries'), 2,
      q('Giả sử kênh mẫu đang có 20 con. Nếu mùa khô kéo dài làm cạn mất hẳn nửa khúc kênh suốt mùa, đàn cá sau 1 năm ra sao?',
        'Suppose the model canal starts with 20 fish. If a long dry spell dries up half the canal all season, what happens after 1 year?'),
      q('Nước cạn mất nửa kênh làm thu hẹp hẳn môi trường sống và chỗ kiếm ăn, nên đàn cá sau 1 năm ít hơn 60 con.',
        'Losing half the canal shrinks habitat and feeding space sharply, so after 1 year there are fewer than 60 fish.')),
    pCase('p3', 'netMonthly', q('tháng nào cũng vớt bớt', 'netted every month'), 2,
      q('Giả sử kênh mẫu đang có 20 con. Nếu tháng nào người dân cũng kéo lưới vớt bớt cá lau kiếng lớn đều đặn, đàn cá sau 1 năm ra sao?',
        'Suppose the model canal starts with 20 fish. If locals net and remove adult armored catfish every month steadily, what happens after 1 year?'),
      q('Vớt đều hằng tháng làm giảm số cá trưởng thành đẻ trứng liên tục, nên đàn cá sau 1 năm ít hơn 60 con.',
        'Monthly removal steadily cuts breeding adults, so after 1 year there are fewer than 60 fish.')),
    pCase('p4', 'moreHoles', q('bờ thêm nhiều hốc kín', 'more bank hollows'), 0,
      q('Giả sử kênh mẫu đang có 20 con. Nếu bờ kênh có thêm nhiều hốc đất kín để cá bố canh trứng yên ổn, đàn cá sau 1 năm ra sao?',
        'Suppose the model canal starts with 20 fish. If the bank gains many sheltered hollows for males to guard eggs safely, what happens after 1 year?'),
      q('Nhiều hốc kín giúp nhiều lứa trứng nở thành cá con an toàn hơn, nên đàn cá sau 1 năm đông hơn 60 con.',
        'More sheltered hollows help more broods hatch safely, so after 1 year there are more than 60 fish.')),
    pCase('p5', 'richBottom', q('đáy nhiều bùn bã, rêu', 'richer silt and algae'), 0,
      q('Giả sử kênh mẫu đang có 20 con. Nếu đáy kênh có thêm nhiều bùn bã hữu cơ và rêu bám hơn hẳn trước kia, đàn cá sau 1 năm ra sao?',
        'Suppose the model canal starts with 20 fish. If the canal bottom gains far more organic silt and algae than before, what happens after 1 year?'),
      q('Thức ăn dưới đáy dồi dào hơn giúp nhiều cá con lớn nhanh và sống sót, nên đàn cá sau 1 năm đông hơn 60 con.',
        'Richer bottom food helps more young fish grow and survive, so after 1 year there are more than 60 fish.')),
    pCase('p6', 'nameSign', q('cắm bảng tên đầu kênh', 'sign at canal mouth'), 1,
      q('Giả sử kênh mẫu đang có 20 con. Nếu người ta cắm thêm một bảng tên khúc kênh ở đầu bờ rồi rời đi, đàn cá sau 1 năm ra sao?',
        'Suppose the model canal starts with 20 fish. If someone places a new canal-name sign on the bank and leaves, what happens after 1 year?'),
      q('Bảng tên cắm trên bờ không chạm tới nước, thức ăn hay sinh sản dưới kênh, nên đàn cá gần như vẫn 60 con.',
        'A sign on the bank does not touch water, food or breeding in the canal, so the population stays near 60 fish.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['suckerMouth', q('bám và nạo rêu', 'cling and scrape algae')],
      ['biteSurface', q('đớp mồi trên mặt', 'snap at surface')],
      ['digWood', q('gặm gỗ làm tổ', 'chew wood nests')]
    ], 0,
      q('Lật xem bụng cá lau kiếng, thấy miệng nằm hẳn ở mặt dưới và tròn rộng như giác bám. Dấu này nói gì?',
        'Looking under an armored catfish, its mouth sits on the underside like a wide round suction disc. What does this clue say?'),
      q('Miệng mặt dưới dạng giác giúp cá bám chắc vào đá, thành kiếng hoặc đáy kênh để nạo rêu và bã hữu cơ (Ý A).',
        'A ventral sucker mouth lets the fish cling to stones, glass or bottom surfaces to scrape algae and detritus (Choice A).')),
    cCase('u2', [
      ['shedSkin', q('da sắp lột vỏ', 'skin about to shed')],
      ['bonyArmor', q('áo giáp bằng xương', 'bony armour plates')],
      ['mudCoat', q('lớp bùn khô bám', 'dried mud layer')]
    ], 1,
      q('Sờ dọc thân cá lau kiếng thấy nhiều hàng tấm cứng xếp nối nhau như vảy giáp chứ không trơn mềm. Dấu này nói gì?',
        'Along an armored catfish’s body run rows of hard overlapping plates instead of soft smooth skin. What does this clue say?'),
      q('Thân cá có các hàng tấm xương cứng như áo giáp, giúp cá lớn khó bị cá dữ nuốt gọn (Ý B).',
        'Rows of hard bony plates act like armour, making adult fish hard for predators to swallow (Choice B).')),
    cCase('u3', [
      ['rainCrack', q('nứt đất do nắng', 'sun-cracked soil')],
      ['bankBurrow', q('hang cá đào ở bờ', 'fish burrows in bank')],
      ['pipeEnd', q('ống nước cũ vỡ', 'broken old pipes')]
    ], 1,
      q('Mùa nước rút ở khúc kênh đông cá lau kiếng, dọc bờ đất sát mép nước lộ ra nhiều lỗ tròn ăn sâu vô bờ. Dấu này nói gì?',
        'At low water in a canal full of armored catfish, round holes tunnel deep into the earth bank near the waterline. What does this clue say?'),
      q('Cá lau kiếng thường đào hang ngang ăn sâu vô bờ đất sát mặt nước để đẻ trứng (Ý B).',
        'Armored catfish dig horizontal burrows into earthen banks near the waterline to lay eggs (Choice B).')),
    cCase('u4', [
      ['stuckFish', q('cá bị kẹt cửa lỗ', 'fish stuck in hole')],
      ['sleepDay', q('cá trốn mưa bão', 'hiding from rain')],
      ['guardEggs', q('cá đực canh trứng', 'male guarding eggs')]
    ], 2,
      q('Một con cá lau kiếng đực cứ nằm lì ngay cửa hang đất và quẫy đuôi đẩy nước vô trong suốt nhiều ngày. Dấu này nói gì?',
        'A male armored catfish stays at a bank burrow entrance for days, fanning water inward with his tail. What does this clue say?'),
      q('Cá đực nằm chặn cửa hang để canh chừng ổ trứng bên trong và giữ nước lưu thông tới khi trứng nở (Ý C).',
        'The male guards the egg clutch inside the burrow and fans water over it until the eggs hatch (Choice C).')),
    cCase('u5', [
      ['sickFish', q('cá yếu sắp bệnh', 'fish getting sick')],
      ['coldTank', q('hồ lạnh buổi sáng', 'tank cold at dawn')],
      ['nightActive', q('quen hoạt động đêm', 'active at night')]
    ], 2,
      q('Theo dõi cá lau kiếng trong hồ: ban ngày nó nằm im góc tối, tới đêm lại bơi đổi chỗ liên tục. Dấu này nói gì?',
        'Watching an armored catfish in a tank: it rests still in a dark corner by day, then moves constantly at night. What does this clue say?'),
      q('Cá lau kiếng hoạt động chủ yếu vào ban đêm; nghiên cứu ghi nhận khoảng 77% tới 83% cử động diễn ra lúc tối (Ý C).',
        'Armored catfish are mainly nocturnal; studies record about 77% to 83% of daily movement at night (Choice C).')),
    cCase('u6', [
      ['eatTrail', q('đường cá vừa ăn', 'feeding trail scraped')],
      ['glassCrack', q('vết nứt mặt kiếng', 'cracks in the glass')],
      ['waterMark', q('vệt nước bốc hơi', 'evaporation marks')]
    ], 0,
      q('Trên tấm kiếng hồ phủ lớp rêu xanh mỏng hiện ra những vệt sạch ngoằn ngoèo uốn lượn rõ rệt. Dấu này nói gì?',
        'Across a tank wall coated in thin green algae, winding clean trails stand out clearly. What does this clue say?'),
      q('Cá lau kiếng bám miệng giác lên kiếng rồi trườn tới đâu nạo sạch rêu tới đó, để lại vệt ngoằn ngoèo (Ý A).',
        'The catfish clings with its sucker mouth and scrapes algae clean wherever it moves, leaving winding trails (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'pop', task: 'b8nn-t1',
      name: q('Đàn cá đông hơn hay thưa hơn?', 'More or fewer fish?'),
      rule: q('Mỗi câu giả sử đổi một yếu tố ở khúc kênh mẫu (20 con thường lên 60 con sau 1 năm). Con đoán đàn cá sau 1 năm ra sao.',
        'Each case changes one factor in a supposed model canal (20 fish normally reach 60 in 1 year). Guess the population after 1 year.'),
      cases: POP_CASES
    },
    {
      id: 'clue', task: 'b8nn-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế về cá lau kiếng rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue about armored catfish, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawPopEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10);
    if (kind === 'counter') {
      s += waterBox(20, 96, 160, 64) +
        catfish(72, 128, 0.72) + catfish(126, 134, 0.66, { flip: true }) +
        dot(66, 52, 9, '#fde68a', LINE) + rect(56, 62, 20, 26, '#38bdf8', LINE, 1.4, 4) +
        KL.svg.arrow(84, 64, 114, 64, BLUE, 3.2) +
        dot(134, 52, 9, '#fde68a', LINE) + rect(124, 62, 20, 26, '#a78bfa', LINE, 1.4, 4);
    } else if (kind === 'dryCanal') {
      s += rect(20, 96, 82, 64, BANK_LIGHT, BANK, 1.4, 4) +
        path('M32,118 L52,130 L42,146 M68,112 L84,128 L72,148', BANK, 2) +
        waterBox(102, 96, 78, 64) +
        catfish(140, 130, 0.68, { flip: true }) +
        dot(60, 50, 13, YELLOW, AMBER);
    } else if (kind === 'netMonthly') {
      s += waterBox(20, 88, 160, 72) +
        catfish(66, 130, 0.7) + catfish(132, 134, 0.68, { flip: true }) +
        netIcon(100, 66, 1.25) +
        KL.svg.arrow(100, 106, 100, 78, BLUE, 3.2);
    } else if (kind === 'moreHoles') {
      s += waterBox(20, 82, 96, 78) +
        canalBank(112, 54, 68, 106, false) +
        rect(112, 76, 50, 22, BURROW, LINE, 1.4, 7) +
        rect(112, 106, 50, 22, BURROW, LINE, 1.4, 7) +
        rect(112, 134, 50, 20, BURROW, LINE, 1.4, 7) +
        eggCluster(146, 87, 2.6) + eggCluster(146, 117, 2.6) +
        catfish(68, 118, 0.72);
    } else if (kind === 'richBottom') {
      s += waterBox(20, 66, 160, 94) +
        rect(20, 128, 160, 32, '#78350f', null, 0, 4) +
        oval(54, 132, 22, 8, ALGAE, GREEN) + oval(106, 134, 26, 9, ALGAE, GREEN) + oval(150, 132, 20, 8, ALGAE, GREEN) +
        catfish(76, 104, 0.72) + catfish(132, 108, 0.64, { flip: true });
    } else if (kind === 'nameSign') {
      s += waterBox(20, 98, 160, 62) +
        catfish(74, 130, 0.7) + catfish(132, 132, 0.66, { flip: true }) +
        path('M100,98 V66', BANK, 3.2) +
        rect(72, 42, 56, 26, '#fef3c7', LINE, 1.6, 4) +
        path('M82,52 H118 M82,60 H110', SLATE, 2.2);
    }
    return s;
  }

  function drawPopResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#fef2f2' : ans === 2 ? '#f0fdf4' : '#ffffff';
    var bd = ans === 0 ? RED : ans === 2 ? GREEN : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      waterBox(228, 56, 150, 102);
    if (ans === 0) {
      s += catfish(268, 86, 0.56) + catfish(316, 86, 0.56, { flip: true }) +
        catfish(268, 118, 0.56) + catfish(316, 118, 0.56, { flip: true }) +
        catfish(292, 144, 0.56) +
        KL.svg.arrow(356, 132, 356, 74, RED, 4.8);
    } else if (ans === 1) {
      s += catfish(274, 96, 0.62) + catfish(314, 128, 0.62, { flip: true }) +
        path('M342,96 H370 M342,110 H370', BLUE, 4.2, ' stroke-linecap="round"');
    } else {
      s += catfish(282, 114, 0.62) +
        KL.svg.arrow(356, 74, 356, 132, GREEN, 4.8);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'suckerMouth') {
      s += oval(cx, cy, 14, 11, '#d6c7b8', LINE) + oval(cx, cy, 7, 5, '#78350f', LINE);
    } else if (kind === 'biteSurface') {
      s += path('M' + (cx - 18) + ',' + (cy - 6) + ' H' + (cx + 18), SURF, 2.2) +
        smallFish(cx, cy + 4, 0.9);
    } else if (kind === 'digWood') {
      s += rect(cx - 16, cy - 6, 32, 14, BANK_LIGHT, BANK, 1.4, 3) +
        path('M' + (cx - 10) + ',' + (cy + 1) + ' H' + (cx + 10), BANK, 1.6);
    } else if (kind === 'shedSkin') {
      s += oval(cx - 4, cy, 12, 7, '#cbd5e1', LINE) + path('M' + (cx + 6) + ',' + (cy - 6) + ' Q' + (cx + 16) + ',' + cy + ' ' + (cx + 8) + ',' + (cy + 8), SLATE, 2);
    } else if (kind === 'bonyArmor') {
      s += catfish(cx, cy + 2, 0.62, { highlightPlates: true });
    } else if (kind === 'mudCoat') {
      s += oval(cx, cy + 4, 15, 9, '#92400e', LINE) + dot(cx - 6, cy - 6, 3, '#92400e') + dot(cx + 6, cy - 8, 2.5, '#92400e');
    } else if (kind === 'rainCrack') {
      s += rect(cx - 16, cy - 10, 32, 22, BANK_LIGHT, BANK, 1.2, 3) +
        path('M' + (cx - 6) + ',' + (cy - 8) + ' L' + (cx + 2) + ',' + (cy + 2) + ' L' + (cx - 4) + ',' + (cy + 10), BANK, 2);
    } else if (kind === 'bankBurrow') {
      s += canalBank(cx - 18, cy - 14, 36, 28, true, true);
    } else if (kind === 'pipeEnd') {
      s += rect(cx - 16, cy - 7, 26, 14, '#94a3b8', LINE, 1.4, 2) + oval(cx + 10, cy, 4, 7, BURROW, LINE);
    } else if (kind === 'stuckFish') {
      s += rect(cx - 16, cy - 10, 32, 20, BANK_LIGHT, BANK, 1.2, 3) + crossMark(cx, cy, 6);
    } else if (kind === 'sleepDay') {
      s += path('M' + (cx - 12) + ',' + (cy - 12) + ' L' + (cx - 15) + ',' + (cy - 2) +
        ' M' + cx + ',' + (cy - 12) + ' L' + (cx - 3) + ',' + (cy - 2) +
        ' M' + (cx + 12) + ',' + (cy - 12) + ' L' + (cx + 9) + ',' + (cy - 2), SURF, 2, ' stroke-linecap="round"') +
        catfish(cx, cy + 10, 0.48);
    } else if (kind === 'guardEggs') {
      s += rect(cx - 18, cy - 12, 36, 24, BURROW, LINE, 1.2, 5) +
        eggCluster(cx + 8, cy, 2.4) + catfish(cx - 6, cy + 2, 0.46);
    } else if (kind === 'sickFish') {
      s += catfish(cx, cy + 2, 0.54) + crossMark(cx + 12, cy - 10, 4.5);
    } else if (kind === 'coldTank') {
      s += rect(cx - 14, cy - 12, 28, 24, SKY, SURF, 1.4, 3) +
        path('M' + cx + ',' + (cy - 8) + ' V' + (cy + 8) + ' M' + (cx - 7) + ',' + cy + ' H' + (cx + 7), BLUE, 2);
    } else if (kind === 'nightActive') {
      s += rect(cx - 18, cy - 14, 36, 28, NIGHT, LINE, 1.2, 4) +
        dot(cx - 9, cy - 6, 4.5, YELLOW) + catfish(cx + 4, cy + 6, 0.46, { flip: true });
    } else if (kind === 'eatTrail') {
      s += rect(cx - 18, cy - 14, 36, 28, '#bbf7d0', GREEN, 1.2, 3) +
        path('M' + (cx - 12) + ',' + (cy + 8) + ' Q' + (cx - 2) + ',' + (cy - 10) + ' ' + (cx + 4) + ',' + (cy + 4) + ' Q' + (cx + 10) + ',' + (cy + 12) + ' ' + (cx + 14) + ',' + (cy - 6), '#f8fafc', 5, ' stroke-linecap="round"');
    } else if (kind === 'glassCrack') {
      s += rect(cx - 16, cy - 14, 32, 28, SKY, LINE, 1.2, 3) +
        path('M' + (cx - 10) + ',' + (cy - 10) + ' L' + cx + ',' + cy + ' L' + (cx + 12) + ',' + (cy - 4) + ' M' + cx + ',' + cy + ' L' + (cx + 4) + ',' + (cy + 12), LINE, 1.8);
    } else if (kind === 'waterMark') {
      s += rect(cx - 16, cy - 14, 32, 28, SKY, LINE, 1.2, 3) +
        path('M' + (cx - 14) + ',' + (cy - 4) + ' H' + (cx + 14) + ' M' + (cx - 14) + ',' + (cy + 4) + ' H' + (cx + 14), SURF, 1.8);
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
    if (c.game === 'pop') {
      s += drawPopEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawPopResult(c.answer);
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
    KL.ui.addStyle('b8-armored-catfish-w', '.b8nn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8nn .wk-seg{flex-wrap:wrap}.b8nn .wk-seg button{min-height:46px;min-width:48px}.b8nn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8nn'), redraw = [];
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
    marks: marks, POP_CASES: POP_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      catfish: catfish, smallFish: smallFish, eggCluster: eggCluster,
      bubbles: bubbles, canalBank: canalBank, waterBox: waterBox,
      netIcon: netIcon, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-armored-catfish/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
