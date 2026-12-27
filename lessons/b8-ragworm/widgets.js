/* Widget for b8-ragworm: (1) how next year's ragworm population changes when a single thing on a standard field
 * changes (more, about the same, or fewer), (2) reading biological and farming clues about ragworms (year-round
 * burrow life, brackish estuary habitat, detritus diet, front-half detachment, larvae returning with tides, and
 * what scientists still do not know for sure). Every guess comes before its result; only the first guess of a
 * case counts. All field changes and cases are made up (giả sử); biology follows Trung tâm Khuyến nông Quốc gia
 * 2024, Tạp chí Thuỷ sản Việt Nam 2020, Chen et al. 2020, Koya et al. 2003, Kikuchi 1959, bioGraphic 2026,
 * VietnamPlus 2015, Sở KH&CN Hải Phòng 2012, and Pháp luật Việt Nam 2023. Pure SVG drawing helpers are exported
 * on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³\/giờ|m³|m²|cm|m|giờ|ngày|đêm|tháng|năm|vụ|tối|‰)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³\/hr|m³|m²|cm|m|hours?|hrs?|days?|nights?|months?|years?|crops?|evenings?|‰)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', NIGHT = '#1e293b', WATER = '#bae6fd', BRACK = '#99f6e4',
    SURF = '#0284c7', MUD = '#a67c52', DARKMUD = '#7c5332',
    WORM = '#e11d48', WORMTAIL = '#be123c', LARVA = '#f97316',
    STEM = '#16a34a', LEAF = '#15803d', GRAIN = '#eab308',
    BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706';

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
  /** Field cross-section box with sky (or night sky), water (from waterY to mudY), and mud bed below mudY. */
  function tideBox(x, y, w, h, waterY, mudY, opts) {
    opts = opts || {};
    var wy = waterY || (y + 56), my = mudY || (y + h - 42);
    var skyFill = opts.night ? NIGHT : SKY;
    var waterFill = opts.brackish ? BRACK : opts.night ? '#0369a1' : WATER;
    var waveCol = opts.night ? '#7dd3fc' : SURF;
    var wave = 'M' + r1(x + 2) + ',' + r1(wy);
    var segs = Math.max(2, Math.round((w - 4) / 34)), step = (w - 4) / segs;
    for (var i = 0; i < segs; i++) {
      var x1 = x + 2 + i * step + step * 0.5, x2 = x + 2 + (i + 1) * step;
      wave += ' Q' + r1(x1) + ',' + r1(wy + (i % 2 ? 3 : -3)) + ' ' + r1(x2) + ',' + r1(wy);
    }
    return rect(x, y, w, h, skyFill, LINE, 2, 10) +
      rect(x + 2, wy, w - 4, my - wy, waterFill, null, 0, 2) +
      rect(x + 2, my, w - 4, y + h - my - 2, MUD, null, 0, 6) +
      path('M' + r1(x + 2) + ',' + r1(my) + ' H' + r1(x + w - 2), DARKMUD, 2) +
      path(wave, waveCol, 2.4, ' stroke-linecap="round"');
  }
  /** Ragworm drawn as a wavy segmented bristle worm; opts: { len, vertical, color, bristles } */
  function ragworm(cx, cy, opts) {
    opts = opts || {};
    var L = opts.len || 28, col = opts.color || WORM, v = !!opts.vertical;
    var d, ticks = '';
    if (v) {
      d = 'M' + r1(cx) + ',' + r1(cy - L / 2) +
        ' Q' + r1(cx - 5) + ',' + r1(cy - L / 4) + ' ' + r1(cx) + ',' + r1(cy) +
        ' Q' + r1(cx + 5) + ',' + r1(cy + L / 4) + ' ' + r1(cx) + ',' + r1(cy + L / 2);
      for (var i = -2; i <= 2; i++) {
        var yy = cy + i * (L / 6);
        ticks += ' M' + r1(cx - 4.5) + ',' + r1(yy) + ' H' + r1(cx + 4.5);
      }
    } else {
      d = 'M' + r1(cx - L / 2) + ',' + r1(cy) +
        ' Q' + r1(cx - L / 4) + ',' + r1(cy - 5) + ' ' + r1(cx) + ',' + r1(cy) +
        ' Q' + r1(cx + L / 4) + ',' + r1(cy + 5) + ' ' + r1(cx + L / 2) + ',' + r1(cy);
      for (var j = -2; j <= 2; j++) {
        var xx = cx + j * (L / 6);
        ticks += ' M' + r1(xx) + ',' + r1(cy - 4.2) + ' V' + r1(cy + 4.2);
      }
    }
    return path(ticks, WORMTAIL, 1.2, ' stroke-linecap="round"') +
      path(d, col, 3.4, ' stroke-linecap="round"');
  }
  /** Tiny larva icon (clearly much smaller than adult ragworm). */
  function larva(x, y) {
    return dot(x, y, 2.6, LARVA, WORMTAIL) +
      path('M' + r1(x - 2.6) + ',' + r1(y) + ' L' + r1(x - 6) + ',' + r1(y + 1.5), WORMTAIL, 1.2, ' stroke-linecap="round"');
  }
  /** Small rice clump anchored at (cx, baseY) rising h px. */
  function riceClump(cx, baseY, h) {
    var top = baseY - (h || 34);
    return path('M' + r1(cx) + ',' + r1(baseY) + ' V' + r1(top) +
      ' M' + r1(cx) + ',' + r1(baseY - 4) + ' Q' + r1(cx - 10) + ',' + r1(top + 8) + ' ' + r1(cx - 14) + ',' + r1(top + 4) +
      ' M' + r1(cx) + ',' + r1(baseY - 4) + ' Q' + r1(cx + 10) + ',' + r1(top + 8) + ' ' + r1(cx + 14) + ',' + r1(top + 4) +
      ' M' + r1(cx) + ',' + r1(top + 10) + ' L' + r1(cx - 8) + ',' + r1(top - 3) +
      ' M' + r1(cx) + ',' + r1(top + 10) + ' L' + r1(cx + 8) + ',' + r1(top - 3),
      STEM, 2.4, ' stroke-linecap="round"');
  }
  /** Crescent or full moon in night sky. */
  function moon(cx, cy, r, full) {
    var rad = r || 9;
    if (full) return dot(cx, cy, rad, '#fef08a', AMBER);
    return dot(cx, cy, rad, '#fef08a') + dot(cx + rad * 0.45, cy - rad * 0.15, rad * 0.85, NIGHT);
  }
  /** Sluice gate wall with open or closed shutter. */
  function sluiceGate(x, y, h, closed) {
    var s = rect(x - 7, y, 14, h, '#94a3b8', LINE, 1.8, 2);
    if (closed) {
      s += rect(x - 5, y + 6, 10, h - 10, '#475569', LINE, 1.4, 1);
    } else {
      s += rect(x - 5, y + 4, 10, Math.round(h * 0.34), '#475569', LINE, 1.4, 1) +
        rect(x - 4, y + Math.round(h * 0.46), 8, Math.round(h * 0.48), WATER, null, 0, 1);
    }
    return s;
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Ragworms next year? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  /* 0 = More, 1 = About the same, 2 = Fewer compared to a standard ragworm field. */
  var FIELD_OPTS = [q('Nhiều hơn', 'More'), q('Vẫn thế', 'About the same'), q('Ít đi', 'Fewer')];
  function fCase(id, icon, tagVi, tagEn, answer, ask, why) {
    return { id: id, game: 'field', icon: icon, tag: q(tagVi, tagEn), keys: [0, 1, 2], opts: FIELD_OPTS, answer: answer, ask: ask, why: why };
  }
  var FIELDS = [
    fCase('f1', 'straw', 'thêm rơm mục', 'add mulch straw', 0,
      q('So với ruộng chuẩn (giả sử), ruộng này rải thêm rơm rạ mục và cày cho đất tơi xốp. Năm sau rươi ra sao?',
        'Compared with a standard field (suppose), this field adds decayed straw and loosens the soil. How do ragworms fare next year?'),
      q('Đất tơi dễ đào hang và rơm rạ mục giúp ruộng giàu chất dinh dưỡng cho rươi lớn, nên năm sau có thể nhiều hơn.',
        'Loose soil makes burrowing easier and decayed straw enriches the mud for growing ragworms, so there may be more next year.')),
    fCase('f2', 'herbicide', 'phun thuốc cỏ', 'spray herbicide', 2,
      q('So với ruộng chuẩn (giả sử), ruộng này phun thuốc trừ cỏ trên bờ và mặt ruộng. Năm sau rươi ra sao?',
        'Compared with a standard field (suppose), this field sprays herbicide on banks and soil. How do ragworms fare next year?'),
      q('Hoá chất từ thuốc trừ cỏ ngấm xuống lớp bùn làm chết nhiều rươi non đang sống dưới đất, nên năm sau rươi ít đi.',
        'Herbicide chemicals soak into the mud and kill young ragworms living underground, leaving fewer next year.')),
    fCase('f3', 'clogged', 'tắc cửa cống', 'blocked sluice', 2,
      q('So với ruộng chuẩn (giả sử), bùn rác lấp mất cửa cống nối ra sông của ruộng này. Năm sau rươi ra sao?',
        'Compared with a standard field (suppose), silt and debris block this field’s river sluice. How do ragworms fare next year?'),
      q('Cửa cống bị lấp khiến con nước triều không ra vào ruộng được nữa, làm đứt đường đi lại của rươi nên năm sau ít đi.',
        'A blocked sluice stops tidal water from flowing in and out, cutting off ragworms’ path so fewer appear next year.')),
    fCase('f4', 'paintPost', 'sơn cọc mốc', 'paint markers', 1,
      q('So với ruộng chuẩn (giả sử), chủ ruộng chỉ sơn lại mấy chiếc cọc mốc đánh dấu bờ đất. Năm sau rươi ra sao?',
        'Compared with a standard field (suppose), the farmer only repaints the wooden corner posts on the dry bank. How do ragworms fare next year?'),
      q('Sơn lại mấy chiếc cọc mốc trên bờ không làm đổi lớp bùn hay dòng nước triều, nên lượng rươi năm sau vẫn thế.',
        'Repainting marker posts on the bank does not alter the mud or tidal water, so ragworm numbers stay about the same.')),
    fCase('f5', 'hutLamp', 'đổi giờ đèn', 'shift hut lamp', 1,
      q('So với ruộng chuẩn (giả sử), chủ ruộng đổi giờ bật bóng đèn nhỏ trong chòi trông ruộng trên bờ. Năm sau rươi ra sao?',
        'Compared with a standard field (suppose), the farmer shifts the hour of a small lamp inside a bankside watch hut. How do ragworms fare next year?'),
      q('Giờ bật đèn trong chòi trên bờ không thay đổi chất lượng bùn, độ mặn hay nước triều, nên rươi năm sau vẫn thế.',
        'Changing the lamp time in a bankside hut does not change mud quality, salinity, or tides, so ragworms stay about the same.')),
    fCase('f6', 'oneCrop', 'cấy một vụ', 'one rice crop', 0,
      q('So với ruộng chuẩn trước đây cấy hai vụ có bón phân hoá học (giả sử), ruộng này bớt một vụ lúa để chỉ cấy một vụ. Năm sau rươi ra sao?',
        'Compared with a field that grew two fertilized crops (suppose), this field drops one crop to grow only one yearly. How do ragworms fare next year?'),
      q('Bớt một vụ lúa có dùng phân hoá học giúp đất bùn bớt hoá chất và yên ổn hơn cho rươi non, nên năm sau có thể nhiều hơn.',
        'Dropping one chemically fertilized crop leaves cleaner, less disturbed mud for young ragworms, so there may be more next year.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var VIEW_ABC = [q('Hình A', 'View A'), q('Hình B', 'View B'), q('Hình C', 'View C')];
  var ZONE_ABC = [q('Vùng A', 'Zone A'), q('Vùng B', 'Zone B'), q('Vùng C', 'Zone C')];
  var CARD_ABC = [q('Thẻ A', 'Card A'), q('Thẻ B', 'Card B'), q('Thẻ C', 'Card C')];
  var PART_ABC = [q('Mẫu A', 'Part A'), q('Mẫu B', 'Part B'), q('Mẫu C', 'Part C')];
  var PATH_ABC = [q('Cách A', 'Path A'), q('Cách B', 'Path B'), q('Cách C', 'Path C')];
  var IDEA_ABC = [q('Ý A', 'Idea A'), q('Ý B', 'Idea B'), q('Ý C', 'Idea C')];
  function cCase(id, opts, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: opts, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('k1', VIEW_ABC, [
      ['surfaceSwim', q('bơi gần mặt nước', 'swims near surface')],
      ['riceLeaf', q('bám thân cây lúa', 'clings to rice stems')],
      ['mudBurrow', q('đào hang dưới bùn', 'burrows in mud')]
    ], 2,
      q('Quanh năm trước kì rươi nổi, con rươi sống ở đâu? Chọn hình đúng với tự nhiên.',
        'All year before the rising nights, where do ragworms live? Pick the view that matches nature.'),
      q('Quanh năm rươi sống trong hang dưới lớp bùn sâu khoảng 30–40 cm, chỉ tới mùa sinh sản mới nổi lên (Hình C).',
        'All year ragworms live in burrows about 30–40 cm deep in mud, rising only in breeding season (View C).')),
    cCase('k2', ZONE_ABC, [
      ['brackish', q('nước lợ cửa sông', 'estuary brackish')],
      ['mountain', q('suối ngọt miền núi', 'mountain stream')],
      ['deepSea', q('biển sâu xa bờ', 'deep open sea')]
    ], 0,
      q('Ba vùng nước khác nhau. Vùng nào là nơi sống tự nhiên của con rươi?',
        'Three water zones. Which zone is the natural habitat of ragworms?'),
      q('Rươi sống ở vùng nước lợ cửa sông có nước triều ra vào hằng ngày, độ mặn nhẹ (Vùng A).',
        'Ragworms live in brackish estuary zones with daily tidal flow and mild salinity (Zone A).')),
    cCase('k3', CARD_ABC, [
      ['detritus', q('mùn bã hữu cơ', 'organic detritus')],
      ['smallFish', q('săn cá tôm nhỏ', 'hunts small fish')],
      ['riceGrain', q('gặm hạt lúa chín', 'chews rice grains')]
    ], 0,
      q('Khi sống dưới lớp bùn ruộng, thức ăn chính của con rươi là gì?',
        'While living in field mud, what is the main food of ragworms?'),
      q('Rươi ăn mùn bã hữu cơ và xác động thực vật mục trong bùn, không săn cá hay ăn hạt lúa (Thẻ A).',
        'Ragworms eat organic detritus and decaying matter in mud, not fish or rice grains (Card A).')),
    cCase('k4', PART_ABC, [
      ['tailUp', q('phần đuôi tách lên', 'rear tail rises')],
      ['frontUp', q('phần trước tách', 'front half rises')],
      ['wholeUp', q('cả con lên rồi về', 'whole worm returns')]
    ], 1,
      q('Vào đêm rươi nổi, phần cơ thể nào của con rươi tách ra bơi lên mặt nước?',
        'On a rising night, which part of a ragworm separates and swims to the surface?'),
      q('Phần thân trước mang đầy trứng hoặc tinh trùng tách ra bơi lên mặt nước, còn phần sau nằm lại trong bùn (Mẫu B).',
        'The egg- or sperm-filled front half detaches and swims up, while the rear stays behind in mud (Part B).')),
    cCase('k5', PATH_ABC, [
      ['rainDrop', q('theo nước mưa rơi', 'falls with rain')],
      ['tideIn', q('theo triều vào bùn', 'rides tide to mud')],
      ['crawlBank', q('bò qua đường đất', 'crawls over banks')]
    ], 1,
      q('Sau khi trứng nở thành ấu trùng ngoài sông, ấu trùng vào ruộng bằng đường nào?',
        'After eggs hatch into larvae in the river, how do larvae reach the field?'),
      q('Ấu trùng rươi trôi theo con nước triều dâng quay vào ruộng, rồi chui xuống bùn sống tới năm sau (Cách B).',
        'Ragworm larvae drift in with rising tides into the field, then burrow into mud until next year (Path B).')),
    cCase('k6', IDEA_ABC, [
      ['groupWorm', q('thuộc ngành giun', 'ragworms are annelids')],
      ['saltySpawn', q('ra chỗ mặn để đẻ', 'spawns in salt water')],
      ['exactCue', q('dấu hẹn đúng đêm', 'exact night cue')]
    ], 2,
      q('Trong ba ý sau về con rươi, điều nào các nhà khoa học vẫn chưa biết chắc chắn?',
        'Of these three points about ragworms, which one do scientists still not know for sure?'),
      q('Các nhà khoa học vẫn chưa biết chắc rươi nhận ra đúng đêm nổi nhờ trăng, mực nước hay độ mặn (Ý C).',
        'Scientists still do not know for sure whether ragworms time the exact night by the Moon, tide height, or salinity (Idea C).'))
  ];

  var GAMES = [
    {
      id: 'field', task: 'b8rw-t1',
      name: q('Năm sau rươi thế nào?', 'Ragworms next year?'),
      rule: q('Mỗi câu đổi đúng một việc (giả sử) so với ruộng rươi chuẩn. Con đoán năm sau rươi sẽ nhiều hơn, vẫn thế hay ít đi.',
        'Each case changes one thing (suppose) from a standard ragworm field. Guess whether next year brings more, about the same, or fewer ragworms.'),
      cases: FIELDS
    },
    {
      id: 'clue', task: 'b8rw-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Xem kĩ từng dấu hiệu về con rươi và nơi sống của chúng, rồi chọn A, B hoặc C đúng nhất.',
        'Study each clue about ragworms and their habitat, then pick A, B or C that fits best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawFieldLeft(c) {
    /* Left panel x=18..182, y=18..162 */
    var s = tideBox(18, 18, 164, 144, 72, 114, { brackish: true });
    if (c.icon === 'straw') {
      s += riceClump(56, 114, 34) +
        path('M82,110 L112,106 M96,112 L130,108 M116,110 L152,106 M88,122 L114,126 M124,124 L154,120', GRAIN, 3, ' stroke-linecap="round"') +
        dot(78, 134, 2.5, DARKMUD) + dot(108, 138, 2.5, DARKMUD) + dot(138, 134, 2.5, DARKMUD) + dot(160, 142, 2.5, DARKMUD);
    } else if (c.icon === 'herbicide') {
      s += riceClump(62, 114, 34) +
        rect(112, 32, 26, 30, '#fee2e2', RED, 1.8, 4) +
        path('M138,44 L154,54', LINE, 2.6, ' stroke-linecap="round"') +
        dot(148, 66, 2.6, RED) + dot(158, 76, 2.6, RED) + dot(142, 86, 2.6, RED) + dot(152, 98, 2.6, RED) + dot(138, 126, 2.6, RED);
    } else if (c.icon === 'clogged') {
      s += sluiceGate(156, 56, 62, true) +
        '<polygon points="134,116 150,88 164,116" fill="' + DARKMUD + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
        crossMark(114, 92, 8);
    } else if (c.icon === 'paintPost') {
      s += rect(34, 42, 12, 72, '#f97316', LINE, 1.8, 2) +
        rect(148, 42, 12, 72, '#f97316', LINE, 1.8, 2) +
        riceClump(96, 114, 34);
    } else if (c.icon === 'hutLamp') {
      s += rect(30, 44, 46, 36, '#fef3c7', LINE, 1.8, 3) +
        '<polygon points="24,44 53,26 82,44" fill="#d97706" stroke="' + LINE + '" stroke-width="1.8" stroke-linejoin="round"/>' +
        dot(53, 58, 5.5, '#facc15', AMBER) +
        riceClump(132, 114, 34);
    } else if (c.icon === 'oneCrop') {
      s += riceClump(76, 114, 38) +
        rect(118, 32, 46, 32, '#f8fafc', LINE, 1.6, 5) +
        path('M136,42 V58 M132,46 L136,42', GREEN, 2.8, ' stroke-linecap="round"');
    }
    return s;
  }

  function drawFieldResult(c) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found" data-ans="' + c.answer + '">' +
      tideBox(224, 18, 158, 144, 68, 108, { brackish: true });
    if (c.answer === 0) {
      s += ragworm(254, 124, { len: 24 }) + ragworm(296, 134, { len: 24 }) + ragworm(344, 122, { len: 24 }) +
        ragworm(268, 146, { len: 24 }) + ragworm(322, 148, { len: 24 }) + ragworm(356, 138, { len: 22 }) +
        KL.svg.arrow(356, 60, 356, 30, GREEN, 4.5);
    } else if (c.answer === 1) {
      s += ragworm(258, 132, { len: 24 }) + ragworm(304, 140, { len: 24 }) + ragworm(348, 130, { len: 24 }) +
        path('M344,38 H364 M344,47 H364', BLUE, 3.6, ' stroke-linecap="round"');
    } else {
      s += ragworm(302, 138, { len: 22, color: '#fb7185' }) +
        KL.svg.arrow(356, 28, 356, 58, RED, 4.5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'surfaceSwim') {
      s += rect(cx - 22, cy - 10, 44, 30, WATER, null, 0, 3) +
        ragworm(cx, cy - 2, { len: 26 });
    } else if (kind === 'riceLeaf') {
      s += rect(cx - 22, cy + 12, 44, 8, MUD, null, 0, 2) +
        riceClump(cx - 4, cy + 12, 26) +
        ragworm(cx + 8, cy - 2, { len: 20, vertical: true });
    } else if (kind === 'mudBurrow') {
      s += rect(cx - 22, cy - 12, 44, 14, WATER, null, 0, 2) +
        rect(cx - 22, cy + 2, 44, 18, MUD, null, 0, 3) +
        ragworm(cx, cy + 11, { len: 24 });
    } else if (kind === 'brackish') {
      s += rect(cx - 22, cy - 8, 44, 28, BRACK, null, 0, 3) +
        path('M' + (cx - 16) + ',' + (cy - 2) + ' Q' + (cx - 8) + ',' + (cy - 7) + ' ' + cx + ',' + (cy - 2) +
          ' Q' + (cx + 8) + ',' + (cy + 3) + ' ' + (cx + 16) + ',' + (cy - 2), SURF, 2.2) +
        KL.svg.arrow(cx - 12, cy + 10, cx + 12, cy + 10, BLUE, 2.6);
    } else if (kind === 'mountain') {
      s += '<polygon points="' + (cx - 20) + ',' + (cy + 16) + ' ' + (cx - 4) + ',' + (cy - 14) + ' ' + (cx + 12) + ',' + (cy + 16) + '" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.4"/>' +
        path('M' + (cx - 2) + ',' + (cy - 6) + ' Q' + (cx + 6) + ',' + (cy + 4) + ' ' + (cx + 16) + ',' + (cy + 16), SURF, 2.8, ' stroke-linecap="round"');
    } else if (kind === 'deepSea') {
      s += rect(cx - 22, cy - 12, 44, 32, '#1e40af', null, 0, 3) +
        path('M' + (cx - 16) + ',' + (cy - 6) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx + 16) + ',' + (cy - 6), '#93c5fd', 2.2);
    } else if (kind === 'detritus') {
      s += rect(cx - 22, cy + 2, 44, 18, MUD, null, 0, 3) +
        dot(cx - 10, cy + 10, 2.6, DARKMUD) + dot(cx, cy + 13, 2.8, GRAIN) + dot(cx + 10, cy + 9, 2.6, DARKMUD) +
        path('M' + (cx - 12) + ',' + (cy - 4) + ' L' + (cx - 2) + ',' + (cy - 8) + ' M' + (cx + 4) + ',' + (cy - 6) + ' L' + (cx + 14) + ',' + (cy - 2), AMBER, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'smallFish') {
      s += rect(cx - 22, cy - 10, 44, 30, WATER, null, 0, 3) +
        '<ellipse cx="' + (cx + 2) + '" cy="' + (cy + 4) + '" rx="9" ry="5" fill="#fb923c" stroke="' + LINE + '" stroke-width="1.3"/>' +
        '<polygon points="' + (cx - 7) + ',' + (cy + 4) + ' ' + (cx - 14) + ',' + (cy - 1) + ' ' + (cx - 14) + ',' + (cy + 9) + '" fill="#f97316" stroke="' + LINE + '" stroke-width="1.2"/>';
    } else if (kind === 'riceGrain') {
      s += path('M' + (cx - 12) + ',' + (cy + 14) + ' Q' + (cx - 2) + ',' + (cy - 6) + ' ' + (cx + 12) + ',' + (cy - 10), GRAIN, 2.6, ' stroke-linecap="round"') +
        dot(cx, cy - 3, 3.2, GRAIN, AMBER) + dot(cx + 7, cy - 8, 3.2, GRAIN, AMBER) + dot(cx + 12, cy - 3, 3.2, GRAIN, AMBER);
    } else if (kind === 'tailUp') {
      s += rect(cx - 22, cy + 6, 44, 14, MUD, null, 0, 3) +
        ragworm(cx - 8, cy + 12, { len: 16 }) +
        ragworm(cx + 8, cy - 8, { len: 14, vertical: true, color: SLATE });
    } else if (kind === 'frontUp') {
      s += rect(cx - 22, cy - 14, 44, 20, WATER, null, 0, 2) +
        rect(cx - 22, cy + 6, 44, 14, MUD, null, 0, 3) +
        ragworm(cx + 6, cy - 4, { len: 16, vertical: true, color: WORM }) +
        ragworm(cx - 8, cy + 13, { len: 16, color: '#9f1239' });
    } else if (kind === 'wholeUp') {
      s += rect(cx - 22, cy - 14, 44, 20, WATER, null, 0, 2) +
        rect(cx - 22, cy + 6, 44, 14, MUD, null, 0, 3) +
        KL.svg.arrow(cx - 8, cy + 4, cx - 8, cy - 12, BLUE, 2.4) +
        KL.svg.arrow(cx + 8, cy - 12, cx + 8, cy + 4, BLUE, 2.4);
    } else if (kind === 'rainDrop') {
      s += dot(cx - 6, cy - 10, 6, '#94a3b8') + dot(cx + 4, cy - 12, 7, '#94a3b8') +
        path('M' + (cx - 6) + ',' + (cy - 1) + ' L' + (cx - 8) + ',' + (cy + 10) +
          ' M' + (cx + 4) + ',' + (cy - 1) + ' L' + (cx + 2) + ',' + (cy + 10), SURF, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'tideIn') {
      s += rect(cx - 22, cy - 10, 44, 18, BRACK, null, 0, 2) +
        rect(cx - 22, cy + 8, 44, 12, MUD, null, 0, 3) +
        KL.svg.arrow(cx - 16, cy - 2, cx + 10, cy - 2, BLUE, 2.8) +
        larva(cx - 4, cy + 4) + larva(cx + 10, cy + 12);
    } else if (kind === 'crawlBank') {
      s += rect(cx - 22, cy + 4, 44, 16, '#d6b894', null, 0, 3) +
        ragworm(cx, cy - 2, { len: 22 });
    } else if (kind === 'groupWorm') {
      s += ragworm(cx, cy, { len: 30 });
    } else if (kind === 'saltySpawn') {
      s += rect(cx - 22, cy - 12, 44, 32, BRACK, null, 0, 3) +
        dot(cx - 8, cy - 2, 2.4, '#ffffff', BLUE) + dot(cx + 6, cy + 4, 2.4, '#ffffff', BLUE) +
        dot(cx - 2, cy + 10, 2.4, LARVA) + dot(cx + 10, cy - 6, 2.4, LARVA);
    } else if (kind === 'exactCue') {
      s += rect(cx - 22, cy - 20, 44, 40, NIGHT, null, 0, 4) +
        moon(cx - 8, cy - 6, 7, false) +
        path('M' + (cx - 14) + ',' + (cy + 10) + ' Q' + cx + ',' + (cy + 5) + ' ' + (cx + 14) + ',' + (cy + 10), '#7dd3fc', 2.2) +
        dot(cx + 12, cy - 6, 3.2, '#f8fafc');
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
    if (c.game === 'field') {
      s += drawFieldLeft(c) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawFieldResult(c);
      }
      var resVi = !done ? 'năm sau?' : c.answer === 0 ? 'nhiều hơn' : c.answer === 1 ? 'vẫn thế' : 'ít đi';
      var resEn = !done ? 'next year?' : c.answer === 0 ? 'more worms' : c.answer === 1 ? 'about same' : 'fewer worms';
      var resCol = !done ? BLUE : c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(300, 204, resVi, resEn, { size: 22, weight: 700, fill: resCol });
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
    KL.ui.addStyle('b8-ragworm-w', '.b8rw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8rw .wk-seg{flex-wrap:wrap}.b8rw .wk-seg button{min-height:46px;min-width:48px}.b8rw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8rw'), redraw = [];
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
    marks: marks, FIELDS: FIELDS, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, tideBox: tideBox, ragworm: ragworm,
      larva: larva, riceClump: riceClump, moon: moon, sluiceGate: sluiceGate,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-ragworm/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
