/* Widget for p8-cart-tyre: (1) whether a made-up change to a baseline iron cart tyre
 * (4 m circumference at 30 °C) makes it slightly narrower, nearly unchanged, or slightly wider;
 * (2) identifying whether six short clues describe the iron band, wooden wheel, or water
 * (Option A, B, or C). Every guess comes before its result; only the first guess of each case
 * counts. Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|kg|g|%|°C|phút|ngày|tháng|câu|vòng|thanh)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|kg|g|%|°C|minutes?|min|days?|months?|cases?|rings?|bars?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', WATER = '#bae6fd', GREEN = '#15803d',
    RED = '#dc2626', IRON_COLD = '#475569', IRON_HOT = '#ea580c',
    WOOD_LIGHT = '#d6a271', WOOD_DARK = '#78350f', FLAME_OUT = '#f97316',
    FLAME_IN = '#facc15';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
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

  /** Wooden cart wheel with spokes and optional iron band (cold dark grey or hot orange-red). */
  function wheel(cx, cy, r, opts) {
    opts = opts || {};
    var s = '';
    if (opts.band) {
      var bCol = opts.hot ? IRON_HOT : IRON_COLD;
      var br = opts.gap ? r + 6 : r;
      s += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(br) + '" fill="none" stroke="' + bCol + '" stroke-width="' + (opts.bw || 6) + '"/>';
    }
    var wr = opts.gap ? r - 4 : r - 3;
    s += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(wr) + '" fill="none" stroke="' + WOOD_LIGHT + '" stroke-width="' + (opts.rimW || 8) + '"/>';
    s += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(wr + 4) + '" fill="none" stroke="' + WOOD_DARK + '" stroke-width="1.6"/>';
    s += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(wr - 4) + '" fill="none" stroke="' + WOOD_DARK + '" stroke-width="1.6"/>';
    var n = opts.spokes || 6;
    for (var i = 0; i < n; i++) {
      var ang = (Math.PI * 2 * i) / n;
      var x2 = cx + Math.cos(ang) * (wr - 4);
      var y2 = cy + Math.sin(ang) * (wr - 4);
      s += path('M' + r1(cx) + ',' + r1(cy) + ' L' + r1(x2) + ',' + r1(y2), WOOD_DARK, 3.2, ' stroke-linecap="round"');
    }
    s += dot(cx, cy, Math.max(5, r * 0.2), WOOD_LIGHT, WOOD_DARK, 2);
    return s;
  }

  /** Iron band ring alone (cold dark grey or hot orange-red, optionally half-hot). */
  function ironBand(cx, cy, r, opts) {
    opts = opts || {};
    var sw = opts.sw || 7;
    if (opts.halfHot) {
      return '<path d="M' + r1(cx) + ',' + r1(cy - r) + ' A' + r1(r) + ',' + r1(r) + ' 0 0,0 ' + r1(cx) + ',' + r1(cy + r) +
        '" fill="none" stroke="' + IRON_COLD + '" stroke-width="' + sw + '" stroke-linecap="round"/>' +
        '<path d="M' + r1(cx) + ',' + r1(cy - r) + ' A' + r1(r) + ',' + r1(r) + ' 0 0,1 ' + r1(cx) + ',' + r1(cy + r) +
        '" fill="none" stroke="' + IRON_HOT + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
    }
    return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="none" stroke="' +
      (opts.hot ? IRON_HOT : opts.color || IRON_COLD) + '" stroke-width="' + sw + '"/>';
  }

  /** Small orange-yellow flame droplet. */
  function flame(cx, baseY, h) {
    var w = h * 0.55;
    return '<path d="M' + r1(cx) + ',' + r1(baseY) + ' Q' + r1(cx - w) + ',' + r1(baseY - h * 0.38) + ' ' +
      r1(cx) + ',' + r1(baseY - h) + ' Q' + r1(cx + w) + ',' + r1(baseY - h * 0.38) + ' ' + r1(cx) + ',' + r1(baseY) +
      ' Z" fill="' + FLAME_OUT + '"/>' +
      '<path d="M' + r1(cx) + ',' + r1(baseY - 2) + ' Q' + r1(cx - w * 0.45) + ',' + r1(baseY - h * 0.32) + ' ' +
      r1(cx) + ',' + r1(baseY - h * 0.62) + ' Q' + r1(cx + w * 0.45) + ',' + r1(baseY - h * 0.32) + ' ' + r1(cx) + ',' + r1(baseY - 2) +
      ' Z" fill="' + FLAME_IN + '"/>';
  }

  /** Blue water droplet. */
  function drop(cx, cy, s) {
    return '<path d="M' + r1(cx) + ',' + r1(cy - s) + ' Q' + r1(cx + s * 0.85) + ',' + r1(cy + s * 0.25) + ' ' +
      r1(cx) + ',' + r1(cy + s) + ' Q' + r1(cx - s * 0.85) + ',' + r1(cy + s * 0.25) + ' ' + r1(cx) + ',' + r1(cy - s) +
      ' Z" fill="' + WATER + '" stroke="' + SURF + '" stroke-width="1.6"/>';
  }

  /** Simple sun icon. */
  function sun(cx, cy, r) {
    var s = dot(cx, cy, r, '#fde047', '#ca8a04', 1.6);
    for (var i = 0; i < 8; i++) {
      var a = (Math.PI * 2 * i) / 8;
      s += path('M' + r1(cx + Math.cos(a) * (r + 3)) + ',' + r1(cy + Math.sin(a) * (r + 3)) +
        ' L' + r1(cx + Math.cos(a) * (r + 8)) + ',' + r1(cy + Math.sin(a) * (r + 8)), '#eab308', 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Simple ice cube. */
  function iceCube(x, y, sz) {
    return rect(x, y, sz, sz, '#e0f2fe', SURF, 1.8, 4) +
      path('M' + r1(x + 4) + ',' + r1(y + 5) + ' L' + r1(x + sz - 5) + ',' + r1(y + 5), '#ffffff', 2);
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function sizeCasePic(kind) {
    if (kind === 'paint') {
      return ironBand(56, 98, 28, { color: IRON_COLD }) +
        path('M92,98 H114 M107,92 L114,98 L107,104', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
        ironBand(148, 98, 28, { color: '#2563eb' });
    }
    if (kind === 'ice') {
      return ironBand(104, 88, 34, {}) +
        iceCube(52, 128, 22) + iceCube(94, 132, 22) + iceCube(136, 128, 22);
    }
    if (kind === 'night') {
      return ironBand(102, 102, 34, {}) +
        '<circle cx="148" cy="48" r="14" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>' +
        '<circle cx="154" cy="44" r="12" fill="#f1f5f9"/>' +
        dot(52, 46, 2.5, '#64748b') + dot(70, 34, 2, '#64748b');
    }
    if (kind === 'sun') {
      return ironBand(102, 112, 34, {}) + sun(102, 48, 12);
    }
    if (kind === 'fire') {
      return ironBand(102, 82, 34, { hot: true }) + flame(64, 152, 24) + flame(102, 156, 28) + flame(140, 152, 24);
    }
    /* move */
    return ironBand(54, 100, 26, {}) +
      path('M88,100 H116 M109,94 L116,100 L109,106', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
      ironBand(150, 100, 26, {});
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'band') return ironBand(cx, cy, 10, { sw: 4 });
    if (kind === 'wood') return wheel(cx, cy, 10, { rimW: 4, spokes: 4 });
    return drop(cx, cy, 9);
  }

  /* ---------- Game 1: Wider or narrower? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var SIZE_OPTS = [
    q('Hẹp lại chút xíu', 'Slightly narrower'),
    q('Gần như vẫn thế', 'Nearly unchanged'),
    q('Rộng ra chút xíu', 'Slightly wider')
  ];
  var SIZE_SHORT = [
    q('Hẹp lại', 'Narrower'),
    q('Vẫn thế', 'Unchanged'),
    q('Rộng ra', 'Wider')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'size', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SIZE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SIZE_CASES = [
    s1Case('z1', 'paint', 'Sơn màu', 'Repaint', 1,
      q('Giả sử thợ sơn vành mẫu 4 m (đang ở 30 °C) sang màu khác, nhiệt độ vẫn vậy. Cỡ vành thay đổi thế nào?',
        'Suppose a smith paints the 4 m sample band (at 30 °C) another colour at the same temperature. How does its size change?'),
      q('Nhiệt độ vành không đổi nên vành gần như vẫn thế.',
        'The band temperature stays the same, so its size is nearly unchanged.')),
    s1Case('z2', 'ice', 'Nhúng đá', 'Ice dip', 0,
      q('Giả sử thợ nhúng vành mẫu từ 30 °C vào nước đá lạnh. Cỡ vành thay đổi thế nào?',
        'Suppose a smith dips the sample band from 30 °C into ice water. How does its size change?'),
      q('Vành lạnh đi nên co lại, làm chu vi hẹp lại chút xíu.',
        'The band cools down and contracts, making it slightly narrower.')),
    s1Case('z3', 'night', 'Đêm lạnh', 'Cold night', 0,
      q('Giả sử đêm lạnh nhiệt độ vành mẫu hạ từ 30 °C xuống 15 °C. Cỡ vành thay đổi thế nào?',
        'Suppose on a cold night the sample band cools from 30 °C down to 15 °C. How does its size change?'),
      q('Nhiệt độ hạ xuống 15 °C làm sắt co lại chút xíu.',
        'Cooling down to 15 °C makes the iron contract slightly.')),
    s1Case('z4', 'sun', 'Phơi nắng', 'Midday sun', 2,
      q('Giả sử phơi nắng trưa làm vành mẫu nóng từ 30 °C lên 55 °C. Cỡ vành thay đổi thế nào?',
        'Suppose midday sun warms the sample band from 30 °C up to 55 °C. How does its size change?'),
      q('Nhiệt độ tăng lên 55 °C làm sắt nở ra, chu vi rộng thêm chút xíu.',
        'Warming up to 55 °C makes the iron expand slightly wider.')),
    s1Case('z5', 'fire', 'Hơ đều lửa', 'Even heat', 2,
      q('Giả sử thợ hơ đều cả vành mẫu trên lửa cho nóng lên cao hơn 30 °C. Cỡ vành thay đổi thế nào?',
        'Suppose a smith heats the whole sample band evenly over a fire well above 30 °C. How does its size change?'),
      q('Cả vành nóng lên nên nở đều, rộng ra thêm chút xíu.',
        'Heating the whole band makes the iron expand slightly wider.')),
    s1Case('z6', 'move', 'Đổi góc sân', 'Move spot', 1,
      q('Giả sử thợ lăn vành mẫu sang góc sân khác, nhiệt độ trời vẫn là 30 °C. Cỡ vành thay đổi thế nào?',
        'Suppose a smith rolls the sample band to another corner of the yard at the same 30 °C. How does its size change?'),
      q('Đổi chỗ đứng mà nhiệt độ không đổi thì vành gần như vẫn thế.',
        'Changing spots at the same temperature leaves the band nearly unchanged.'))
  ];

  /* ---------- Game 2: Which item is it? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var ITEM_ROWS = [
    ['band', 'Vành sắt', 'Iron band'],
    ['wood', 'Bánh gỗ', 'Wooden wheel'],
    ['water', 'Nước', 'Water']
  ];
  function s2Case(id, answer, ask, why) {
    return { id: id, game: 'item', rows: ITEM_ROWS, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var ITEMS = [
    s2Case('i1', 0,
      q('Món nào nở ra khi bị thợ nung nóng lên?',
        'Which item expands when heated by the smith?'),
      q('Vành sắt nóng lên thì nở dài ra để rộng thêm.',
        'The iron band expands when heated so it grows wider.')),
    s2Case('i2', 2,
      q('Thứ nào làm vành sắt nguội mau ngay sau khi tròng vào bánh?',
        'Which one cools the iron band quickly right after fitting?'),
      q('Nước đổ vào giúp vành sắt nguội mau và co lại.',
        'Poured water cools the iron band fast so it contracts.')),
    s2Case('i3', 2,
      q('Thứ nào giữ cho mặt bánh gỗ khỏi bị cháy xém nhiều?',
        'Which one keeps the wooden wheel from charring too much?'),
      q('Nước hạ nhiệt kịp thời nên bánh gỗ chỉ xém nhẹ mặt ngoài.',
        'Water cools the rim in time so the wood only chars lightly.')),
    s2Case('i4', 1,
      q('Món nào do nhiều mảnh ghép khít lại thành vòng tròn?',
        'Which item is built from several pieces joined into a circle?'),
      q('Bánh gỗ gồm nhiều mảnh vành và nan ghép lại với nhau.',
        'The wooden wheel is built from several rim pieces and spokes.')),
    s2Case('i5', 1,
      q('Món nào bị ép khít từ ngoài vô khi vành nguội lại?',
        'Which item gets squeezed tight from the outside in as the band cools?'),
      q('Vành sắt co lại ép chặt quanh bánh gỗ từ ngoài vô.',
        'The cooling iron band squeezes the wooden wheel tight from outside in.')),
    s2Case('i6', 0,
      q('Món nào được thợ uốn nhỏ hơn một chút ngay từ đầu?',
        'Which item is bent slightly smaller than the wheel from the start?'),
      q('Vành sắt được uốn nhỏ hơn bánh gỗ một chút để lúc nguội ôm chặt.',
        'The iron band is bent slightly smaller so it grips tightly once cool.'))
  ];

  var GAMES = [
    {
      id: 'size', task: 'p8wb-t1',
      name: q('Vành rộng ra hay hẹp lại?', 'Wider or narrower?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với vành mẫu sắt 4 m đang ở 30 °C. Con đoán cỡ vành thay đổi thế nào.',
        'All cases are made up, changing one thing from a 4 m iron sample band at 30 °C. Predict how its size changes.'),
      cases: SIZE_CASES
    },
    {
      id: 'item', task: 'p8wb-t2',
      name: q('Đang nói tới cái nào?', 'Which item is it?'),
      rule: q('Đọc từng ý rồi chọn đúng món: A Vành sắt, B Bánh gỗ hay C Nước.',
        'Read each clue and pick the matching item: A Iron band, B Wooden wheel, or C Water.'),
      cases: ITEMS
    }
  ];

  var NEED = 4;

  function drawSize(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += sizeCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'narrow' : c.answer === 1 ? 'same' : 'wide';
      var rr = c.answer === 0 ? 28 : c.answer === 1 ? 36 : 46;
      var col = c.answer === 0 ? SURF : c.answer === 1 ? IRON_COLD : IRON_HOT;
      s += '<g class="found" data-state="' + st + '">';
      s += ironBand(300, 92, rr, { color: col, sw: 6 });
      if (c.answer === 0) {
        s += path('M246,92 H266 M260,86 L266,92 L260,98', SURF, 2.8, ' stroke-linecap="round"') +
          path('M354,92 H334 M340,86 L334,92 L340,98', SURF, 2.8, ' stroke-linecap="round"');
      } else if (c.answer === 2) {
        s += path('M272,92 H242 M248,86 L242,92 L248,98', RED, 2.8, ' stroke-linecap="round"') +
          path('M328,92 H358 M352,86 L358,92 L352,98', RED, 2.8, ' stroke-linecap="round"');
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Cỡ vành?', 'Band size?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SIZE_SHORT[c.answer];
      var rCol = c.answer === 0 ? SURF : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawItem(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'size' ? drawSize(c, done) : drawItem(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-cart-tyre-w', '.p8wb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8wb .wk-seg{flex-wrap:wrap}.p8wb .wk-seg button{min-height:46px;min-width:48px}.p8wb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8wb'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'size' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SIZE_CASES: SIZE_CASES, ITEMS: ITEMS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      wheel: wheel, ironBand: ironBand, flame: flame, drop: drop,
      sun: sun, iceCube: iceCube, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-cart-tyre/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
