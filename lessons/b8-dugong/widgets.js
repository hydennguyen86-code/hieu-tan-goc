/* Widget for b8-dugong: (1) how a seagrass meadow fares when one factor changes (grows thicker, stays the same,
 * or thins out), (2) reading seabed and species clues (seagrass vs seaweed, cropped leaves on hard beds, nursery
 * shelter, grazing trails vs trawl scars, dugong traits, suitable bay habitat).
 * Every guess comes before its result; only the first guess of a case counts. All bay scenarios and observations
 * are made up (giả sử); ecological outcomes follow AIMS, CMS Dugong MOU, and Vietnam biodiversity sources.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km²|km|ha|kg|m|cm|ngày|tháng|năm|giờ|phút|con)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km²|km|ha|kg|m|cm|days?|months?|years?|hours?|minutes?|dugongs?)(?![a-z²³])/g, '$1\u00a0$2');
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
    BLUE = '#1d4ed8', SURF = '#0284c7', WATER = '#bae6fd', MURKY = '#cbd5c0',
    DEEP = '#1e3a8a', SAND = '#fde68a', MUD = '#a8a29e', BROWN = '#92400e',
    GREEN = '#15803d', LEAF = '#16a34a', ALGAE = '#65a30d', RED = '#dc2626',
    AMBER = '#d97706', SUN = '#f59e0b';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  /** Friendly stylised dugong (large herbivorous marine mammal with notched fluke tail), centred at (x, y). */
  function dugong(x, y, s, flip) {
    var k = s || 1, d = flip ? -1 : 1;
    var body = '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(24 * k) + '" ry="' + r1(11 * k) +
      '" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.8"/>';
    var snout = '<ellipse cx="' + r1(x + d * 21 * k) + '" cy="' + r1(y + 3 * k) + '" rx="' + r1(8 * k) + '" ry="' + r1(7 * k) +
      '" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.6"/>';
    var tail = '<polygon points="' + r1(x - d * 22 * k) + ',' + r1(y) + ' ' +
      r1(x - d * 34 * k) + ',' + r1(y - 9 * k) + ' ' + r1(x - d * 30 * k) + ',' + r1(y) + ' ' +
      r1(x - d * 34 * k) + ',' + r1(y + 9 * k) + '" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.6" stroke-linejoin="round"/>';
    var flipper = '<path d="M' + r1(x + d * 6 * k) + ',' + r1(y + 7 * k) +
      ' Q' + r1(x + d * 2 * k) + ',' + r1(y + 17 * k) + ' ' + r1(x - d * 5 * k) + ',' + r1(y + 14 * k) +
      ' Q' + r1(x - d * 2 * k) + ',' + r1(y + 8 * k) + ' ' + r1(x + d * 6 * k) + ',' + r1(y + 7 * k) +
      ' Z" fill="#64748b" stroke="' + LINE + '" stroke-width="1.4"/>';
    var eye = dot(x + d * 18 * k, y - 2 * k, r1(1.8 * k), INK);
    return tail + body + snout + flipper + eye;
  }
  /** Small fish (much smaller than dugong) centred at (x, y). */
  function smallFish(x, y, s, col) {
    var k = s || 1, c = col || '#f97316';
    return '<polygon points="' + r1(x - 6 * k) + ',' + r1(y) + ' ' + r1(x - 11 * k) + ',' + r1(y - 4 * k) +
      ' ' + r1(x - 11 * k) + ',' + r1(y + 4 * k) + '" fill="' + c + '"/>' +
      '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(6.5 * k) + '" ry="' + r1(3.8 * k) +
      '" fill="' + c + '" stroke="' + LINE + '" stroke-width="1.1"/>' +
      dot(x + 3 * k, y - 0.8 * k, r1(1.1 * k), INK);
  }
  /** Small shrimp icon centred at (x, y). */
  function shrimp(x, y, s) {
    var k = s || 1;
    return path('M' + r1(x - 6 * k) + ',' + r1(y + 3 * k) + ' Q' + r1(x) + ',' + r1(y - 5 * k) + ' ' + r1(x + 6 * k) + ',' + r1(y + 1 * k),
      '#ea580c', r1(3.2 * k), ' stroke-linecap="round"') +
      path('M' + r1(x + 6 * k) + ',' + r1(y) + ' L' + r1(x + 11 * k) + ',' + r1(y - 3 * k), '#ea580c', r1(1.2 * k));
  }
  /** Clump of seagrass blades rooted at (x, baseY), with optional rhizome & roots below baseY. */
  function grassClump(x, baseY, h, blades, withRoots, col) {
    var s = '', n = blades || 3, c = col || LEAF;
    if (withRoots) {
      s += path('M' + r1(x - 10) + ',' + r1(baseY + 4) + ' H' + r1(x + 10), '#78350f', 2.4, ' stroke-linecap="round"') +
        path('M' + r1(x - 6) + ',' + r1(baseY + 4) + ' L' + r1(x - 9) + ',' + r1(baseY + 13) +
          ' M' + r1(x) + ',' + r1(baseY + 4) + ' L' + r1(x) + ',' + r1(baseY + 14) +
          ' M' + r1(x + 6) + ',' + r1(baseY + 4) + ' L' + r1(x + 9) + ',' + r1(baseY + 13), '#78350f', 1.6, ' stroke-linecap="round"');
    }
    for (var i = 0; i < n; i++) {
      var off = (i - (n - 1) / 2) * 5;
      var lean = (i - (n - 1) / 2) * 4;
      s += path('M' + r1(x + off) + ',' + r1(baseY) +
        ' Q' + r1(x + off + lean * 0.5) + ',' + r1(baseY - h * 0.55) + ' ' + r1(x + off + lean) + ',' + r1(baseY - h),
        c, 2.8, ' stroke-linecap="round"');
    }
    return s;
  }
  /** Sun icon with rays at (cx, cy). */
  function sunIcon(cx, cy, r) {
    var rad = r || 10, s = dot(cx, cy, rad, SUN, AMBER);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += path('M' + r1(cx + (rad + 3) * Math.cos(a)) + ',' + r1(cy + (rad + 3) * Math.sin(a)) +
        ' L' + r1(cx + (rad + 7) * Math.cos(a)) + ',' + r1(cy + (rad + 7) * Math.sin(a)), AMBER, 2, ' stroke-linecap="round"');
    }
    return s;
  }
  /** Small motorboat icon facing right, waterline at y. */
  function boat(x, y, s) {
    var k = s || 1;
    return '<polygon points="' + r1(x - 24 * k) + ',' + r1(y - 10 * k) + ' ' + r1(x + 26 * k) + ',' + r1(y - 10 * k) +
      ' ' + r1(x + 18 * k) + ',' + r1(y) + ' ' + r1(x - 20 * k) + ',' + r1(y) + '" fill="#f8fafc" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
      rect(x - 10 * k, y - 20 * k, 18 * k, 10 * k, '#38bdf8', LINE, 1.8, 2);
  }
  /** Anchor icon centred at (cx, cy). */
  function anchorIcon(cx, cy, s) {
    var k = s || 1;
    return dot(cx, cy - 9 * k, r1(3 * k), 'none', LINE) +
      path('M' + r1(cx) + ',' + r1(cy - 6 * k) + ' V' + r1(cy + 10 * k) +
        ' M' + r1(cx - 7 * k) + ',' + r1(cy - 2 * k) + ' H' + r1(cx + 7 * k) +
        ' M' + r1(cx - 9 * k) + ',' + r1(cy + 5 * k) + ' Q' + r1(cx) + ',' + r1(cy + 14 * k) + ' ' + r1(cx + 9 * k) + ',' + r1(cy + 5 * k),
        LINE, r1(2.2 * k), ' stroke-linecap="round"');
  }
  /** Tree icon with trunk rooted at (x, baseY). */
  function treeIcon(x, baseY, s) {
    var k = s || 1;
    return rect(x - 3 * k, baseY - 12 * k, 6 * k, 12 * k, BROWN) +
      dot(x, baseY - 19 * k, r1(10 * k), GREEN, LINE);
  }
  /** Silt dots scattered in a box. */
  function siltDots(x0, y0, w, h, n, col) {
    var s = '', c = col || '#78716c';
    for (var i = 0; i < n; i++) {
      var px = x0 + ((i * 37 + 11) % Math.max(10, w));
      var py = y0 + ((i * 23 + 7) % Math.max(10, h));
      s += dot(px, py, 2.2, c);
    }
    return s;
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: How does the seagrass fare? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var MEADOW_OPTS = [q('Dày thêm', 'Grows thicker'), q('Vẫn thế', 'Stays the same'), q('Thưa đi', 'Thins out')];
  function mCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'meadow', kind: kind, tag: tag, keys: [0, 1, 2], opts: MEADOW_OPTS, answer: answer, ask: ask, why: why };
  }
  var MEADOW = [
    mCase('m1', 'trees', q('trồng lại cây trên đồi', 'replant trees on coastal hills'), 0,
      q('Ven vịnh (giả sử), người dân trồng lại cây trên sườn đồi trọc. Sau một thời gian, thảm cỏ biển ra sao?',
        'Beside the bay (suppose), people replant trees on bare hills. After some time, how does the seagrass fare?'),
      q('Rễ cây trên đồi giữ đất nên ít bùn trôi ra vịnh. Nước trong hơn, nhiều ánh sáng xuống đáy giúp cỏ mọc dày thêm.',
        'Hill tree roots hold soil so less mud washes into the bay. Clearer water brings more light, so seagrass grows thicker.')),
    mCase('m2', 'dredge', q('nạo vét cát gần thảm cỏ', 'dredge sand near the meadow'), 2,
      q('Một tàu (giả sử) nạo vét cát bùn ngay sát thảm cỏ biển nông trong nhiều tuần. Thảm cỏ ra sao?',
        'A vessel (suppose) dredges sand and mud right beside a shallow seagrass meadow for weeks. How does the grass fare?'),
      q('Nạo vét khuấy bùn cát lơ lửng làm nước đục, chặn bớt ánh sáng tới đáy nên cỏ biển yếu và thưa đi.',
        'Dredging stirs up silt that clouds the water and blocks light to the seabed, so the seagrass thins out.')),
    mCase('m3', 'fert', q('phân bón chảy ra vịnh', 'fertilizer runs into the bay'), 2,
      q('Nước mưa (giả sử) cuốn nhiều phân bón từ ruộng ven bờ chảy ra vịnh nông. Sau vài tuần, thảm cỏ biển ra sao?',
        'Rainwater (suppose) washes lots of fertilizer from coastal farms into the shallow bay. Weeks later, how does seagrass fare?'),
      q('Thừa chất dinh dưỡng làm tảo sinh sôi dày đặc che mất ánh sáng xuống đáy, khiến thảm cỏ biển thưa đi.',
        'Extra nutrients cause dense algae that shade the seabed, making the seagrass meadow thin out.')),
    mCase('m4', 'flag', q('đổi màu cờ trên bãi cát', 'change flag colour on shore'), 1,
      q('Ban quản lí (giả sử) đổi các lá cờ chỉ đường trên bãi cát khô từ màu vàng sang màu cam. Thảm cỏ dưới nước ra sao?',
        'Managers (suppose) change signpost flags on the dry sandy shore from yellow to orange. How does the seagrass fare?'),
      q('Đổi màu cờ trên bờ không đổi độ trong của nước, ánh sáng hay đáy biển, nên thảm cỏ vẫn thế.',
        'Changing flag colours on dry land alters neither water clarity, sunlight nor the seabed, so seagrass stays the same.')),
    mCase('m5', 'rowboat', q('chèo thuyền tay ở chỗ sâu', 'rowboat glides over deep water'), 1,
      q('Một thuyền chèo tay (giả sử) lướt nhẹ qua vùng nước sâu cạnh bãi cỏ, không chạm đáy, không khuấy bùn. Thảm cỏ ra sao?',
        'A rowboat (suppose) glides gently over deep water beside the meadow without touching the bed or stirring mud. How does the grass fare?'),
      q('Thuyền chèo tay không chạm rễ cỏ và không khuấy bùn đục, ánh sáng xuống đáy y như cũ nên thảm cỏ vẫn thế.',
        'The rowboat touches no roots and stirs no mud, so light reaching the seabed stays unchanged and seagrass stays the same.')),
    mCase('m6', 'trawl', q('ngưng lưới kéo đáy', 'stop bottom trawling here'), 0,
      q('Vùng vịnh nông (giả sử) từng hay bị lưới kéo đáy cào qua; nay đã ngưng hẳn. Sau nhiều tháng, thảm cỏ ra sao?',
        'A shallow bay (suppose) once scraped by bottom trawl nets now bans them completely. Months later, how does seagrass fare?'),
      q('Đáy không còn bị lưới cào bật rễ và khuấy bùn, nước trong hơn nên thảm cỏ biển mọc dày thêm.',
        'With roots no longer torn up or mud stirred by nets, water clears and the seagrass grows thicker.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE_ABC = [q('Mẫu A', 'Sample A'), q('Mẫu B', 'Sample B'), q('Mẫu C', 'Sample C')];
  var SPOT_ABC = [q('Chỗ A', 'Spot A'), q('Chỗ B', 'Spot B'), q('Chỗ C', 'Spot C')];
  var ANIMAL_ABC = [q('Loài A', 'Animal A'), q('Loài B', 'Animal B'), q('Loài C', 'Animal C')];
  var METHOD_ABC = [q('Cách A', 'Method A'), q('Cách B', 'Method B'), q('Cách C', 'Method C')];
  /* rows: [iconKey, labelBi] for A, B, C */
  function cCase(id, opts, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: opts, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('c1', CLUE_ABC, [
      ['seaweed', q('bám đá, không rễ', 'on rock, no roots')],
      ['algae', q('trôi, không hoa', 'floats, no flowers')],
      ['seagrass', q('có rễ, có hoa', 'roots and flowers')]
    ], 2,
      q('Ba mẫu thực vật biển (giả sử). Mẫu nào là cỏ biển thật?',
        'Three marine plant samples (suppose). Which one is true seagrass?'),
      q('Mẫu C có rễ, thân ngầm và hoa nên là cỏ biển. Mẫu A là rong bám đá, mẫu B là tảo nổi.',
        'Sample C has roots, rhizomes and flowers, so it is seagrass. A is rock seaweed and B is floating algae.')),
    cCase('c2', SPOT_ABC, [
      ['cropped', q('lá bị cắt gọn', 'leaves cropped')],
      ['intact', q('lá dài nguyên vẹn', 'long intact leaves')],
      ['rock', q('đá trơ không cỏ', 'bare rock, no grass')]
    ], 0,
      q('Cả ba chỗ đáy cứng đều không có rãnh (giả sử). Chỗ nào có dấu bò biển vừa ăn?',
        'None of these three hard seabed spots have trails (suppose). Which shows signs a dugong just fed?'),
      q('Trên đáy cứng có cỏ dai, bò biển chỉ cắt lá nên không có rãnh; chỗ A có lá bị cắt gọn.',
        'On hard seabeds with tough grass, dugongs only crop leaves without digging trails; Spot A shows cropped leaves.')),
    cCase('c3', SPOT_ABC, [
      ['nursery', q('thảm cỏ dày lá', 'thick leafy grass')],
      ['sand', q('bãi cát trống trơ', 'bare open sand')],
      ['mud', q('đáy bùn không cây', 'bare mud, no plants')]
    ], 0,
      q('Ba vùng đáy nông (giả sử). Chỗ nào dễ có nhiều tôm, cua, cá con trú ẩn nhất?',
        'Three shallow seabed spots (suppose). Which most likely shelters lots of shrimp, crabs and young fish?'),
      q('Thảm cỏ biển dày lá ở chỗ A vừa có thức ăn vừa làm chỗ trốn cho tôm, cua và cá con.',
        'The thick leafy seagrass at Spot A offers food and shelter for shrimp, crabs and young fish.')),
    cCase('c4', SPOT_ABC, [
      ['sand', q('đáy cát trơn láng', 'smooth empty sand')],
      ['trail', q('rãnh hẹp còn cỏ', 'narrow trail, grass')],
      ['scar', q('vệt rộng tróc hết', 'wide stripped scar')]
    ], 1,
      q('Ba vùng đáy mềm (giả sử). Dấu vết ở chỗ nào khớp với rãnh ăn của bò biển?',
        'Three soft seabed spots (suppose). Which mark matches a dugong feeding trail?'),
      q('Chỗ B có rãnh hẹp uốn lượn xen cỏ còn lại. Chỗ C là vệt rộng cào sạch cỏ do lưới kéo đáy.',
        'Spot B shows narrow winding trails with grass remaining. Spot C is a wide stripped scar from bottom trawl gear.')),
    cCase('c5', ANIMAL_ABC, [
      ['predator', q('thở mang, săn cá', 'gills, hunts fish')],
      ['dugong', q('thở phổi, ăn cỏ', 'lungs, eats grass')],
      ['filter', q('thở mang, lọc mồi', 'gills, filters food')]
    ], 1,
      q('Ba loài sống ở biển (giả sử). Loài nào khớp với đặc điểm của bò biển?',
        'Three marine animals (suppose). Which matches the traits of a dugong?'),
      q('Loài B là thú biển nên thở bằng phổi và ăn chủ yếu cỏ biển. Hai loài kia là cá thở bằng mang.',
        'Animal B is a lung-breathing mammal that eats seagrass. The other two are gill-breathing fish.')),
    cCase('c6', METHOD_ABC, [
      ['therm', q('đo nhiệt độ nước', 'check water temp')],
      ['salt', q('đo độ mặn nước', 'check salt level')],
      ['secchi', q('thả đĩa trắng đo', 'lower white disc')]
    ], 2,
      q('Muốn biết nước vịnh (giả sử) đang trong hay đục để ước lượng ánh sáng tới đáy, nên chọn cách đo nào?',
        'To tell whether bay water (suppose) is clear or cloudy and gauge light reaching the seabed, which measurement fits?'),
      q('Thả đĩa trắng xuống và xem tới độ sâu nào thì không còn thấy (cách C) cho biết độ trong của nước; nhiệt độ và độ mặn không đo độ đục.',
        'Lowering a white disc to see where it fades from view (Method C) measures water clarity; temperature and salinity do not.'))
  ];

  var GAMES = [
    {
      id: 'meadow', task: 'b8dg-t1',
      name: q('Cỏ ở đây ra sao?', 'How does the seagrass fare?'),
      rule: q('Mỗi câu đổi đúng một thứ ở vịnh (giả sử). Con đoán thảm cỏ biển sẽ dày thêm, vẫn thế hay thưa đi.',
        'Each case changes just one thing in the bay (suppose). Guess whether seagrass grows thicker, stays the same or thins out.'),
      cases: MEADOW
    },
    {
      id: 'clue', task: 'b8dg-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu vết dưới đáy và đặc điểm sinh vật (giả sử), rồi chọn đáp án A, B hoặc C phù hợp nhất.',
        'Read the seabed clues and traits (suppose), then pick choice A, B or C that fits best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawMeadowChange(kind) {
    /* Left half x=20..182, y=18..162 */
    var s = rect(20, 18, 162, 144, WATER, LINE, 2, 10) +
      rect(22, 134, 158, 26, SAND, null, 0, 6) +
      grassClump(56, 136, 30, 3, true) + grassClump(98, 136, 32, 3, true) + grassClump(140, 136, 30, 3, true);
    if (kind === 'trees') {
      s += '<polygon points="22,68 78,68 50,36" fill="#d9f99d" stroke="' + LINE + '" stroke-width="1.5"/>' +
        treeIcon(42, 62, 0.75) + treeIcon(62, 64, 0.75) + sunIcon(148, 44, 9);
    } else if (kind === 'dredge') {
      s += boat(96, 52, 0.8) + path('M96,52 L96,126', LINE, 3) +
        siltDots(42, 62, 118, 66, 20, '#78716c');
    } else if (kind === 'fert') {
      s += rect(34, 28, 34, 26, '#fef08a', AMBER, 1.8, 4) +
        KL.svg.arrow(72, 42, 106, 58, AMBER, 3.5) +
        siltDots(66, 62, 106, 34, 22, ALGAE);
    } else if (kind === 'flag') {
      s += rect(22, 20, 56, 46, '#fef3c7', LINE, 1.5, 4) +
        path('M44,58 V28', LINE, 2.5) + '<polygon points="44,28 66,35 44,42" fill="#f97316"/>' +
        sunIcon(146, 44, 9);
    } else if (kind === 'rowboat') {
      s += '<polygon points="62,48 118,48 110,58 70,58" fill="#fde68a" stroke="' + LINE + '" stroke-width="1.8" stroke-linejoin="round"/>' +
        path('M82,52 L66,64 M98,52 L114,64', BROWN, 2.4, ' stroke-linecap="round"') +
        sunIcon(150, 40, 8);
    } else if (kind === 'trawl') {
      s += rect(52, 54, 56, 32, '#e2e8f0', LINE, 1.6, 4, ' stroke-dasharray="4 3"') +
        crossMark(80, 70, 11) + sunIcon(148, 42, 8);
    }
    return s;
  }

  function drawMeadowResult(ans) {
    /* Right half x=226..380, y=18..162 */
    var bg = ans === 2 ? MURKY : WATER;
    var s = '<g class="found">' + rect(226, 18, 154, 144, bg, LINE, 2, 10) +
      rect(228, 134, 150, 26, ans === 2 ? MUD : SAND, null, 0, 6);
    if (ans === 0) {
      s += sunIcon(350, 42, 9) +
        grassClump(252, 136, 42, 4, true) + grassClump(286, 136, 46, 4, true) +
        grassClump(320, 136, 44, 4, true) + grassClump(354, 136, 42, 4, true) +
        checkMark(248, 42);
    } else if (ans === 1) {
      s += sunIcon(350, 42, 9) +
        grassClump(260, 136, 30, 3, true) + grassClump(302, 136, 32, 3, true) +
        grassClump(344, 136, 30, 3, true) +
        path('M240,38 H258 M240,46 H258', BLUE, 3.5, ' stroke-linecap="round"');
    } else {
      s += siltDots(236, 30, 134, 96, 24, '#78716c') +
        grassClump(272, 136, 14, 2, false, '#65a30d') + grassClump(332, 136, 12, 2, false, '#65a30d') +
        KL.svg.arrow(248, 30, 248, 56, RED, 4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] (48..96) and y=[cy-24, cy+24] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#e0f2fe', LINE, 1.5, 6);
    if (kind === 'seaweed') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 14) + '" rx="14" ry="6" fill="#64748b"/>' +
        path('M' + (cx - 4) + ',' + (cy + 10) + ' Q' + (cx - 10) + ',' + (cy - 2) + ' ' + (cx - 2) + ',' + (cy - 14) +
          ' M' + (cx + 4) + ',' + (cy + 10) + ' Q' + (cx + 10) + ',' + (cy - 2) + ' ' + (cx + 4) + ',' + (cy - 13), '#854d0e', 3.2, ' stroke-linecap="round"');
    } else if (kind === 'algae') {
      s += dot(cx - 10, cy - 6, 4, ALGAE) + dot(cx + 4, cy - 10, 3.5, ALGAE) +
        dot(cx + 10, cy + 2, 4, ALGAE) + dot(cx - 6, cy + 8, 3.5, ALGAE) + dot(cx + 2, cy + 10, 3, ALGAE);
    } else if (kind === 'seagrass') {
      s += rect(cx - 22, cy + 8, 44, 12, SAND, null, 0, 3) +
        grassClump(cx, cy + 8, 22, 3, true) + dot(cx + 7, cy - 12, 3, '#f43f5e');
    } else if (kind === 'cropped') {
      s += rect(cx - 22, cy + 8, 44, 12, '#94a3b8', null, 0, 3) +
        grassClump(cx - 8, cy + 8, 10, 2, false) + grassClump(cx + 8, cy + 8, 10, 2, false) +
        path('M' + (cx - 16) + ',' + (cy - 4) + ' H' + (cx + 16), SLATE, 1.4, ' stroke-dasharray="3 3"');
    } else if (kind === 'intact') {
      s += rect(cx - 22, cy + 8, 44, 12, '#94a3b8', null, 0, 3) +
        grassClump(cx - 8, cy + 8, 24, 3, false) + grassClump(cx + 8, cy + 8, 24, 3, false);
    } else if (kind === 'rock') {
      s += '<polygon points="' + (cx - 20) + ',' + (cy + 18) + ' ' + (cx - 10) + ',' + (cy + 2) + ' ' +
        (cx + 8) + ',' + (cy) + ' ' + (cx + 20) + ',' + (cy + 18) + '" fill="#64748b" stroke="' + LINE + '" stroke-width="1.4"/>';
    } else if (kind === 'nursery') {
      s += rect(cx - 22, cy + 10, 44, 10, SAND, null, 0, 3) +
        grassClump(cx - 10, cy + 10, 22, 3, false) + grassClump(cx + 10, cy + 10, 22, 3, false) +
        smallFish(cx + 1, cy - 6, 0.7) + shrimp(cx - 4, cy + 3, 0.65);
    } else if (kind === 'sand') {
      s += rect(cx - 22, cy + 6, 44, 14, SAND, null, 0, 3);
    } else if (kind === 'mud') {
      s += rect(cx - 22, cy + 6, 44, 14, MUD, null, 0, 3);
    } else if (kind === 'trail') {
      s += rect(cx - 22, cy - 20, 44, 40, '#bbf7d0', null, 0, 4) +
        path('M' + (cx - 18) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy + 8) + ' ' + (cx + 18) + ',' + (cy - 4), SAND, 7, ' stroke-linecap="round"');
    } else if (kind === 'scar') {
      s += rect(cx - 22, cy - 20, 44, 40, SAND, null, 0, 4) +
        path('M' + (cx - 18) + ',' + (cy - 6) + ' H' + (cx + 18) + ' M' + (cx - 18) + ',' + (cy + 6) + ' H' + (cx + 18), BROWN, 2.5);
    } else if (kind === 'dugong') {
      s += dugong(cx, cy + 2, 0.56, false);
    } else if (kind === 'predator') {
      s += smallFish(cx, cy, 1.4, '#0284c7');
    } else if (kind === 'filter') {
      s += smallFish(cx, cy, 1.2, '#64748b') + dot(cx + 14, cy - 6, 1.5, ALGAE) + dot(cx + 14, cy + 4, 1.5, ALGAE);
    } else if (kind === 'therm') {
      s += rect(cx - 3, cy - 16, 6, 22, '#ffffff', LINE, 1.5, 3) +
        rect(cx - 1.5, cy - 6, 3, 12, RED) + dot(cx, cy + 10, 5.5, RED, LINE) +
        path('M' + (cx + 5) + ',' + (cy - 11) + ' H' + (cx + 10) + ' M' + (cx + 5) + ',' + (cy - 5) + ' H' + (cx + 10) +
          ' M' + (cx + 5) + ',' + (cy + 1) + ' H' + (cx + 10), LINE, 1.4);
    } else if (kind === 'salt') {
      s += '<path d="M' + (cx - 6) + ',' + (cy - 12) + ' Q' + (cx - 16) + ',' + (cy + 4) + ' ' + (cx - 6) + ',' + (cy + 12) +
        ' Q' + (cx + 4) + ',' + (cy + 4) + ' ' + (cx - 6) + ',' + (cy - 12) + ' Z" fill="#38bdf8" stroke="' + LINE + '" stroke-width="1.4"/>' +
        rect(cx + 6, cy - 6, 5, 5, '#ffffff', LINE, 1.2) + rect(cx + 11, cy + 2, 5, 5, '#ffffff', LINE, 1.2) +
        rect(cx + 4, cy + 6, 5, 5, '#ffffff', LINE, 1.2);
    } else if (kind === 'secchi') {
      s += path('M' + cx + ',' + (cy - 18) + ' V' + (cy + 4), LINE, 2) +
        dot(cx, cy + 6, 10, '#ffffff', LINE) +
        '<path d="M' + cx + ',' + (cy + 6) + ' L' + cx + ',' + (cy - 4) + ' A10,10 0 0,1 ' + (cx + 10) + ',' + (cy + 6) + ' Z" fill="' + LINE + '"/>' +
        '<path d="M' + cx + ',' + (cy + 6) + ' L' + cx + ',' + (cy + 16) + ' A10,10 0 0,1 ' + (cx - 10) + ',' + (cy + 6) + ' Z" fill="' + LINE + '"/>';
    }
    return s;
  }

  function clueRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      clueIcon(row[0], 72, yc) +
      KL.svg.t(230, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'meadow') {
      s += drawMeadowChange(c.kind) + KL.svg.arrow(188, 90, 220, 90, SURF, 5);
      if (!done) {
        s += rect(226, 18, 154, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawMeadowResult(c.answer);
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
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 8);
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
    KL.ui.addStyle('b8-dugong-w', '.b8dg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8dg .wk-seg{flex-wrap:wrap}.b8dg .wk-seg button{min-height:46px;min-width:48px}.b8dg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8dg'), redraw = [];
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
    marks: marks, MEADOW: MEADOW, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, dugong: dugong, smallFish: smallFish, shrimp: shrimp,
      grassClump: grassClump, sunIcon: sunIcon, boat: boat, anchorIcon: anchorIcon, treeIcon: treeIcon,
      siltDots: siltDots, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-dugong/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
