/* Widget for b8-crane: (1) Can cranes feed this dry season? (previous dry-season water draw-down -> tubers,
 * plus current dry-season water depth -> feeding access), (2) Change one thing—what follows? (cause-and-effect
 * outcomes of sluice gates, slow drawdown, controlled burning, roosting depth, multi-year sedge recovery).
 * Every guess comes before its result; only the first guess of a case counts. All measurements and scenarios
 * here are made up (giả sử); ecological rules follow the Dong Thap sarus crane conservation plan and the
 * Tram Chim Water and Fire Management Strategy (tubers need groundwater ~30–40 cm below soil; cranes roost
 * standing in ~20–30 cm shallow water; deep year-round water stops tuber formation and blocks feeding/roosting).
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|con|năm|tháng|tuần|ngày|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|cranes?|years?|months?|weeks?|days?|%)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', SOIL = '#d6b588',
    SOIL_DARK = '#b08968', WATER = '#7dd3fc', SURF = '#0284c7', BLUE = '#1d4ed8',
    SEDGE = '#65a30d', SEDGE_DARK = '#4d7c0f', TUBER = '#92400e',
    CRANE_BODY = '#94a3b8', CRANE_HEAD = '#e11d48', FLAME = '#f97316',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706';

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
  /** Stylised sarus crane standing with feet at (x, footY), facing left. pose: 'stand' | 'feed' | 'fly'. */
  function crane(x, footY, s, pose) {
    var k = s || 1, p = pose || 'stand';
    if (p === 'fly') {
      return '<ellipse cx="' + r1(x) + '" cy="' + r1(footY) + '" rx="' + r1(13 * k) + '" ry="' + r1(5 * k) + '" fill="' + CRANE_BODY + '" stroke="' + LINE + '" stroke-width="1.5"/>' +
        path('M' + r1(x - 4 * k) + ',' + r1(footY - 3 * k) + ' Q' + r1(x + 2 * k) + ',' + r1(footY - 19 * k) + ' ' + r1(x + 12 * k) + ',' + r1(footY - 12 * k), LINE, r1(2.2 * k), ' stroke-linecap="round"') +
        path('M' + r1(x - 12 * k) + ',' + r1(footY) + ' L' + r1(x - 24 * k) + ',' + r1(footY - 2 * k), CRANE_BODY, r1(2.4 * k), ' stroke-linecap="round"') +
        dot(x - 25 * k, footY - 2 * k, r1(3.2 * k), CRANE_HEAD) +
        path('M' + r1(x - 28 * k) + ',' + r1(footY - 2 * k) + ' L' + r1(x - 35 * k) + ',' + r1(footY - 1 * k), AMBER, r1(1.8 * k), ' stroke-linecap="round"') +
        path('M' + r1(x + 12 * k) + ',' + r1(footY + 1 * k) + ' L' + r1(x + 26 * k) + ',' + r1(footY + 3 * k), LINE, r1(1.6 * k), ' stroke-linecap="round"');
    }
    var by = footY - 28 * k;
    var legs = path('M' + r1(x - 3 * k) + ',' + r1(by + 6 * k) + ' L' + r1(x - 4 * k) + ',' + r1(footY) +
      ' M' + r1(x + 4 * k) + ',' + r1(by + 6 * k) + ' L' + r1(x + 5 * k) + ',' + r1(footY), LINE, r1(2 * k), ' stroke-linecap="round"');
    var body = '<ellipse cx="' + r1(x) + '" cy="' + r1(by) + '" rx="' + r1(12 * k) + '" ry="' + r1(7.5 * k) + '" fill="' + CRANE_BODY + '" stroke="' + LINE + '" stroke-width="1.6"/>';
    if (p === 'feed') {
      return legs + body +
        path('M' + r1(x - 9 * k) + ',' + r1(by - 2 * k) + ' Q' + r1(x - 19 * k) + ',' + r1(by + 4 * k) + ' ' + r1(x - 18 * k) + ',' + r1(footY - 6 * k), CRANE_BODY, r1(3 * k), ' stroke-linecap="round"') +
        dot(x - 18 * k, footY - 6 * k, r1(3.8 * k), CRANE_HEAD) +
        path('M' + r1(x - 18 * k) + ',' + r1(footY - 3 * k) + ' L' + r1(x - 17 * k) + ',' + r1(footY + 2 * k), AMBER, r1(1.8 * k), ' stroke-linecap="round"');
    }
    return legs + body +
      path('M' + r1(x - 8 * k) + ',' + r1(by - 4 * k) + ' Q' + r1(x - 13 * k) + ',' + r1(by - 15 * k) + ' ' + r1(x - 9 * k) + ',' + r1(by - 24 * k), CRANE_BODY, r1(3 * k), ' stroke-linecap="round"') +
      dot(x - 9 * k, by - 25 * k, r1(3.8 * k), CRANE_HEAD) +
      path('M' + r1(x - 12 * k) + ',' + r1(by - 25 * k) + ' L' + r1(x - 20 * k) + ',' + r1(by - 24 * k), AMBER, r1(1.8 * k), ' stroke-linecap="round"');
  }
  /** Clump of slender spikerush sedge stems rooted at (x, groundY). */
  function sedge(x, groundY, h, count) {
    var n = count || 5, ht = h || 44, s = '';
    for (var i = 0; i < n; i++) {
      var dx = (i - (n - 1) / 2) * 5;
      var tipX = x + dx * 1.9;
      var tipY = groundY - ht + Math.abs(i - (n - 1) / 2) * 4;
      s += path('M' + r1(x + dx * 0.5) + ',' + r1(groundY) + ' Q' + r1(x + dx * 1.1) + ',' + r1(groundY - ht * 0.5) + ' ' + r1(tipX) + ',' + r1(tipY), i % 2 ? SEDGE : SEDGE_DARK, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }
  /** Underground sedge tuber centred at (x, y). */
  function tuber(x, y, s) {
    var k = s || 1;
    return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(6.5 * k) + '" ry="' + r1(4.5 * k) + '" fill="' + TUBER + '" stroke="' + LINE + '" stroke-width="1.3"/>' +
      path('M' + r1(x) + ',' + r1(y + 4.5 * k) + ' L' + r1(x - 3 * k) + ',' + r1(y + 9 * k) +
        ' M' + r1(x + 2 * k) + ',' + r1(y + 4.5 * k) + ' L' + r1(x + 4 * k) + ',' + r1(y + 9 * k), '#78350f', 1.2);
  }
  /** Sluice gate box at (x, y, w, h); open=true lifts the barrier. */
  function gate(x, y, w, h, open) {
    var wallW = Math.round(w * 0.22), barY = open ? y + 4 : y + Math.round(h * 0.42), barH = Math.round(h * 0.54);
    return rect(x, y, wallW, h, '#94a3b8', LINE, 1.8, 2) +
      rect(x + w - wallW, y, wallW, h, '#94a3b8', LINE, 1.8, 2) +
      rect(x + wallW, barY, w - wallW * 2, barH, '#475569', LINE, 1.8, 2) +
      path('M' + r1(x + w / 2) + ',' + r1(y - 6) + ' V' + r1(barY), LINE, 2.5);
  }
  /** Stylised flame centred at (cx, baseY). */
  function flame(cx, baseY, s) {
    var k = s || 1;
    return '<path d="M' + r1(cx) + ',' + r1(baseY - 22 * k) +
      ' Q' + r1(cx + 12 * k) + ',' + r1(baseY - 10 * k) + ' ' + r1(cx + 8 * k) + ',' + r1(baseY) +
      ' Q' + r1(cx) + ',' + r1(baseY + 4 * k) + ' ' + r1(cx - 8 * k) + ',' + r1(baseY) +
      ' Q' + r1(cx - 12 * k) + ',' + r1(baseY - 10 * k) + ' ' + r1(cx) + ',' + r1(baseY - 22 * k) +
      ' Z" fill="' + FLAME + '" stroke="' + AMBER + '" stroke-width="1.5"/>' +
      '<path d="M' + r1(cx) + ',' + r1(baseY - 11 * k) +
      ' Q' + r1(cx + 5 * k) + ',' + r1(baseY - 5 * k) + ' ' + r1(cx + 3 * k) + ',' + r1(baseY) +
      ' Q' + r1(cx) + ',' + r1(baseY + 2 * k) + ' ' + r1(cx - 3 * k) + ',' + r1(baseY) +
      ' Q' + r1(cx - 5 * k) + ',' + r1(baseY - 5 * k) + ' ' + r1(cx) + ',' + r1(baseY - 11 * k) +
      ' Z" fill="#fef08a"/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Can cranes feed this dry season?
   * Rhythm-proof answer sequence: [0, 2, 2, 1, 1, 0] (changed from [1, 0, 2, 0, 1, 2] which matched step +1 four times).
   * Options: 0 = Can feed, 1 = No, water is too deep, 2 = No, no sedge tubers. ---------- */
  var FEED_OPTS = [
    q('Ăn được', 'Can feed'),
    q('Không, vì nước quá sâu', 'No, water is too deep'),
    q('Không, vì không có củ', 'No, no sedge tubers')
  ];
  /* prevCm: negative = groundwater below ground in previous dry seasons (tubers formed); positive = flooded all year (no tubers).
   * nowCm: current dry-season water depth above ground (shallow <= 30 cm lets cranes feed; deep >= 80 cm blocks feeding). */
  function fCase(id, prevCm, nowCm, answer, ask, why) {
    return { id: id, game: 'feed', prevCm: prevCm, nowCm: nowCm, keys: [0, 1, 2], opts: FEED_OPTS, answer: answer, ask: ask, why: why };
  }
  var FEED = [
    fCase('f1', -35, 15, 0,
      q('Giả sử các mùa khô trước nước rút −35 cm dưới mặt đất; mùa khô này nước ngập nông +15 cm trên mặt đất. Sếu có ăn được không?',
        'Suppose previous dry seasons dropped to −35 cm below ground; this dry season water is +15 cm above ground. Can cranes feed?'),
      q('Mùa trước rút −35 cm nên cỏ đã tạo củ, nay nước chỉ +15 cm nên sếu đứng ăn củ năng dễ dàng.',
        'Previous −35 cm dry seasons formed tubers, and +15 cm water is shallow enough for cranes to feed.')),
    fCase('f2', 75, 15, 2,
      q('Giả sử nhiều mùa khô trước nước giữ ngập +75 cm suốt năm; mùa khô này nước rút còn +15 cm. Sếu có ăn được củ năng không?',
        'Suppose past dry seasons stayed flooded at +75 cm all year; this dry season water is +15 cm. Can cranes feed on tubers?'),
      q('Mùa này nước +15 cm đủ nông để sếu đi, nhưng các mùa trước ngập suốt nên cỏ năng không tạo củ.',
        'Water at +15 cm is shallow enough to walk, yet year-round flooding stopped sedge from forming tubers.')),
    fCase('f3', 65, 10, 2,
      q('Giả sử các mùa khô trước đồng bị giữ ngập +65 cm quanh năm; mùa khô này nước chỉ còn +10 cm. Sếu có ăn được không?',
        'Suppose past dry seasons stayed flooded at +65 cm all year; this dry season water is just +10 cm. Can cranes feed?'),
      q('Nước +10 cm rất nông nhưng nhiều mùa trước đất không rút khô nên dưới đất chưa có củ năng cho sếu.',
        'Water at +10 cm is shallow, yet without past dry drawdowns there are no sedge tubers underground.')),
    fCase('f4', -40, 95, 1,
      q('Giả sử các mùa khô trước nước rút −40 cm dưới đất nên có củ; mùa khô này cửa cống giữ nước sâu +95 cm. Sếu có ăn được không?',
        'Suppose past dry seasons dropped to −40 cm below ground so tubers grew; this dry season gates hold +95 cm water. Can cranes feed?'),
      q('Dưới đất có củ năng từ mùa trước, nhưng nước sâu +95 cm làm sếu không thể lội xuống tìm củ.',
        'Tubers grew during past dry seasons, yet +95 cm water is far too deep for cranes to wade and dig.')),
    fCase('f5', -35, 85, 1,
      q('Giả sử nhiều mùa khô trước nước hạ −35 cm dưới mặt đất; mùa khô này nước lại giữ cao +85 cm. Sếu có ăn được không?',
        'Suppose past dry seasons dropped to −35 cm below ground; this dry season water is held at +85 cm. Can cranes feed?'),
      q('Cỏ đã có củ sẵn từ các mùa khô trước, nhưng mực nước +85 cm quá sâu khiến sếu không ăn được.',
        'Tubers are already underground from past dry seasons, but +85 cm water is too deep for cranes to feed.')),
    fCase('f6', -40, 20, 0,
      q('Giả sử các mùa khô trước nước rút −40 cm dưới đất; mùa khô này đồng ngập nông +20 cm trên mặt đất. Sếu có ăn được không?',
        'Suppose past dry seasons dropped to −40 cm below ground; this dry season water is +20 cm above ground. Can cranes feed?'),
      q('Đất đã có mùa khô rút −40 cm để tạo củ, nay nước nông +20 cm vừa tầm chân nên sếu ăn được.',
        'Past −40 cm dry seasons produced tubers, and shallow +20 cm water lets cranes stand and feed.'))
  ];

  /* ---------- Game 2: Change one thing—what follows?
   * Rhythm-proof answer sequence: [2, 0, 0, 1, 1, 2] (changed from [2, 0, 1, 1, 0, 2] which matched step +1 four times). ---------- */
  var ABC = [q('Kết quả A', 'Outcome A'), q('Kết quả B', 'Outcome B'), q('Kết quả C', 'Outcome C')];
  function eCase(id, rows, answer, ask, why) {
    return { id: id, game: 'effect', rows: rows, keys: [0, 1, 2], opts: ABC, answer: answer, ask: ask, why: why };
  }
  /* Each row: [iconKey, viLabel (<=15 chars), enLabel (<=16 chars)] */
  var EFFECT = [
    eCase('e1', [
      ['tuber_up', 'Củ năng to dần', 'Larger tubers'],
      ['crane_up', 'Sếu về đông hơn', 'More cranes come'],
      ['tuber_no', 'Mất củ, sếu đi', 'No tubers, leave']
    ], 2,
      q('Thay đổi (giả sử): đóng kín cống giữ nước sâu suốt nhiều mùa khô. Kết quả nào dễ xảy ra?',
        'Change (suppose): keep sluice gates shut with deep water for several dry seasons. Which outcome follows?'),
      q('Đất ngập suốt mùa khô làm cỏ năng không tạo củ và nước quá sâu, khiến sếu thiếu ăn rồi bỏ đi.',
        'Year-round deep water stops tubers from growing and blocks feeding, so cranes lose food and leave.')),
    eCase('e2', [
      ['tuber_up', 'Cỏ tạo củ dần', 'Tubers form'],
      ['bare', 'Cỏ chết sạch', 'All sedge dies'],
      ['fire', 'Cháy lan ngay', 'Instant wildfire']
    ], 0,
      q('Thay đổi (giả sử): mở cống hạ nước từ từ theo nhịp mùa khô tự nhiên. Kết quả nào dễ xảy ra?',
        'Change (suppose): open gates to lower water slowly in the dry season. Which outcome follows?'),
      q('Hạ nước từ từ giúp đất rút ẩm dần để cỏ năng tạo củ mà không gây sốc đột ngột cho đồng ngập.',
        'Lowering water slowly lets soil dry gradually so sedge forms tubers without shocking the wetland.')),
    eCase('e3', [
      ['sprout', 'Giảm cháy lớn', 'Less wildfire'],
      ['tuber_no', 'Hết sạch củ', 'All tubers die'],
      ['water_hi', 'Nước dâng cao', 'Water rises']
    ], 0,
      q('Thay đổi (giả sử): cán bộ vườn đốt bớt cỏ khô có kiểm soát vào đầu mùa khô. Kết quả nào?',
        'Change (suppose): park staff do controlled burning of dry grass early in the dry season. What follows?'),
      q('Đốt có kiểm soát dọn bớt lớp cỏ khô dày, giảm nguy cơ cháy lớn mà không phải giữ nước quá sâu.',
        'Controlled burning clears thick dry grass, lowering big wildfire risk without holding deep water.')),
    eCase('e4', [
      ['tuber_up', 'Cỏ tạo củ ngay', 'Tubers at once'],
      ['roost_ok', 'Sếu có chỗ ngủ', 'Safe night roost'],
      ['crane_go', 'Sếu không về', 'Cranes stay away']
    ], 1,
      q('Thay đổi (giả sử): giữ bãi đồng cỏ ngập nông 20–30 cm và yên tĩnh ban đêm. Kết quả nào?',
        'Change (suppose): keep a quiet meadow flooded to 20–30 cm at night. Which outcome follows?'),
      q('Sếu đầu đỏ ngủ đứng ở đồng cỏ ngập nông khoảng 20–30 cm, xa người, nên bãi này hợp làm chỗ ngủ.',
        'Sarus cranes roost standing in shallow 20–30 cm water away from people, making this a good roost.')),
    eCase('e5', [
      ['roost_ok', 'Sếu ngủ yên hơn', 'Sleeps safer'],
      ['crane_go', 'Khó ngủ, bay đi', 'Hard to roost'],
      ['water_hi', 'Sếu bơi ngủ nổi', 'Swims to sleep']
    ], 1,
      q('Thay đổi (giả sử): chỗ ngủ ban đêm của sếu bị ngập sâu 80 cm thay vì 20–30 cm. Kết quả nào?',
        'Change (suppose): the cranes’ night roost floods to 80 cm instead of 20–30 cm. What follows?'),
      q('Sếu ngủ đứng ở vùng nước nông 20–30 cm. Nước sâu 80 cm làm sếu không đứng ngủ được nên bỏ đi.',
        'Cranes stand to sleep in 20–30 cm water. At 80 cm deep, they cannot stand to roost and leave.')),
    eCase('e6', [
      ['bare', 'Đất trống trơ', 'Bare dry mud'],
      ['tuber_no', 'Cỏ không ra củ', 'No tubers form'],
      ['crane_up', 'Củ bền, hút sếu', 'Tubers & cranes']
    ], 2,
      q('Thay đổi (giả sử): trồng thêm cỏ năng và giữ nhịp mùa khô – ngập nhiều năm liền. Kết quả nào?',
        'Change (suppose): replant sedge and keep dry–wet seasons for several years. What follows?'),
      q('Giữ nhịp mùa khô qua nhiều năm giúp cỏ năng tạo lớp củ lâu bền, kéo lại nguồn ăn đón sếu về.',
        'Keeping dry seasons for several years builds lasting sedge tubers, bringing back food for cranes.'))
  ];

  var GAMES = [
    {
      id: 'feed', task: 'b8sx-t1',
      name: q('Mùa khô này sếu có ăn được không?', 'Can cranes feed this dry season?'),
      rule: q('Cỏ năng cần mùa khô trước rút 30–40 cm dưới mặt đất mới tạo củ; sếu ăn ở vùng nước nông. Nhìn hình rồi đoán.',
        'Sedge needs past dry seasons 30–40 cm below soil to form tubers; cranes feed in shallow water. Look and guess.'),
      cases: FEED
    },
    {
      id: 'effect', task: 'b8sx-t2',
      name: q('Kéo cái nào thì tới cái nào?', 'Change one thing—what follows?'),
      rule: q('Đọc thay đổi ở cánh đồng rồi chọn kết quả A, B hay C dễ xảy ra nhất.',
        'Read the wetland change, then pick Outcome A, B or C that most likely follows.'),
      cases: EFFECT
    }
  ];

  var NEED = 4;

  function drawFeed(c, done) {
    var prevDry = c.prevCm < 0;
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    /* Left box: previous dry seasons */
    s += rect(10, 14, 142, 176, '#ffffff', SLATE, 2, 10);
    s += KL.svg.t(81, 40, 'mùa trước', 'prev dry', { size: 22, weight: 700, fill: INK });
    /* Mini cross-section inside left box: y = 76..134, ground = 104 */
    s += rect(24, 76, 114, 28, '#e0f2fe', null, 0, 4);
    s += rect(24, 104, 114, 30, SOIL, null, 0, 4);
    if (prevDry) {
      s += rect(24, 120, 114, 14, WATER, null, 0, 2);
      s += path('M24,120 H138', SURF, 2.5, ' stroke-dasharray="5 3"');
    } else {
      s += rect(24, 82, 114, 22, WATER, null, 0, 2);
      s += path('M24,82 H138', SURF, 2.5);
    }
    s += sedge(81, 104, 24, 5);
    s += path('M24,104 H138', '#78350f', 2.5);
    var pStr = nbVi((prevDry ? '−' + Math.abs(c.prevCm) : '+' + c.prevCm) + ' cm');
    s += KL.svg.t(81, 166, pStr, pStr, { size: 22, weight: 800, fill: INK });

    /* Right box: current dry season */
    s += rect(162, 14, 228, 176, '#ffffff', SLATE, 2, 10);
    s += rect(166, 20, 220, 108, '#f0f9ff', null, 0, 6);
    s += rect(166, 128, 220, 58, SOIL, null, 0, 6);
    var wH = c.nowCm <= 30 ? Math.round(12 + c.nowCm * 0.6) : Math.round(48 + c.nowCm * 0.34);
    var waterY = 128 - wH;
    s += rect(166, waterY, 220, wH, WATER, null, 0, 0, ' fill-opacity="0.65"');
    s += sedge(206, 128, 52, 5) + sedge(252, 128, 56, 5);
    s += path('M166,' + waterY + ' H386', SURF, 3);
    s += path('M166,128 H386', '#78350f', 2.5);

    if (!done) {
      s += rect(314, 138, 60, 42, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"');
      s += KL.svg.t(344, 168, '?', '?', { size: 26, weight: 800, fill: LINE });
    } else {
      s += '<g class="found" data-tubers="' + (prevDry ? 'yes' : 'no') + '" data-depth="' + c.nowCm + '">';
      if (prevDry) {
        s += tuber(198, 150, 1) + tuber(222, 162, 1) + tuber(248, 148, 1) + tuber(270, 164, 1);
      } else {
        s += path('M204,128 L196,154 M210,128 L216,152 M250,128 L244,156 M256,128 L264,150', SOIL_DARK, 2);
      }
      s += crane(332, 128, 1.05, c.answer === 0 ? 'feed' : 'stand');
      s += c.answer === 0 ? checkMark(368, 38) : crossMark(368, 38, 8);
      s += '</g>';
    }

    /* Bottom label band (clear of both boxes) */
    s += KL.svg.t(81, 220, 'năm trước', 'past dry', { size: 22, weight: 700, fill: INK });
    s += KL.svg.t(276, 220, nbVi('nay: +' + c.nowCm + ' cm'), nbEn('now: +' + c.nowCm + ' cm'), { size: 22, weight: 700, fill: BLUE });
    return s;
  }

  function effectIcon(kind, cx, cy) {
    if (kind === 'tuber_up') {
      return sedge(cx, cy + 2, 20, 4) + path('M' + (cx - 18) + ',' + (cy + 2) + ' H' + (cx + 18), '#78350f', 2) +
        tuber(cx - 7, cy + 12, 0.85) + tuber(cx + 8, cy + 12, 0.85);
    }
    if (kind === 'tuber_no') {
      return rect(cx - 18, cy - 12, 36, 14, WATER, null, 0, 2) + path('M' + (cx - 18) + ',' + (cy + 2) + ' H' + (cx + 18), '#78350f', 2) +
        path('M' + (cx - 6) + ',' + (cy + 2) + ' L' + (cx - 10) + ',' + (cy + 16) + ' M' + (cx + 6) + ',' + (cy + 2) + ' L' + (cx + 10) + ',' + (cy + 16), SOIL_DARK, 2);
    }
    if (kind === 'crane_up') {
      return crane(cx + 2, cy + 20, 0.65, 'stand') + tuber(cx - 12, cy + 16, 0.75);
    }
    if (kind === 'roost_ok') {
      return rect(cx - 20, cy + 10, 40, 10, WATER, null, 0, 2) + crane(cx + 4, cy + 20, 0.65, 'stand');
    }
    if (kind === 'crane_go') {
      return crane(cx + 2, cy + 2, 0.65, 'fly');
    }
    if (kind === 'fire') {
      return flame(cx - 6, cy + 14, 0.9) + flame(cx + 9, cy + 16, 0.7);
    }
    if (kind === 'sprout') {
      return path('M' + (cx - 18) + ',' + (cy + 14) + ' H' + (cx + 18), '#78350f', 2.5) +
        sedge(cx - 6, cy + 14, 24, 3) + sedge(cx + 8, cy + 14, 20, 3);
    }
    if (kind === 'water_hi') {
      return rect(cx - 18, cy - 14, 36, 30, WATER, SURF, 2, 4) +
        path('M' + (cx - 14) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy - 9) + ' ' + (cx + 14) + ',' + (cy - 4), SURF, 2);
    }
    return rect(cx - 18, cy + 2, 36, 14, SOIL, '#78350f', 1.8, 3) +
      path('M' + (cx - 10) + ',' + (cy + 2) + ' L' + (cx - 6) + ',' + (cy - 6) + ' M' + (cx + 8) + ',' + (cy + 2) + ' L' + (cx + 11) + ',' + (cy - 5), SOIL_DARK, 2);
  }

  function drawEffect(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 46 + 82 * i;
      s += KL.svg.t(24, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK });
      s += effectIcon(row[0], 68, yc);
      s += KL.svg.t(104, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: done && i === c.answer ? GREEN : INK, anchor: 'start' });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 46 + 82 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) {
    return c.game === 'feed' ? drawFeed(c, done) : drawEffect(c, done);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-crane-w', '.b8sx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8sx .wk-seg{flex-wrap:wrap}.b8sx .wk-seg button{min-height:46px;min-width:48px}.b8sx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8sx'), redraw = [];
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
    marks: marks, FEED: FEED, EFFECT: EFFECT, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, crane: crane, sedge: sedge, tuber: tuber, gate: gate, flame: flame, checkMark: checkMark, crossMark: crossMark }
  };
  KL.registerWidget('b8-crane/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
