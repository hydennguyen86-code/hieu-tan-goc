/* Widget for c8-dyed-aluminium: (1) whether a made-up change to a baseline anodised
 * aluminium piece (medium oxide layer, dipped 5 min in dye bath) gives lighter, nearly
 * unchanged, or darker colour; (2) where the colour comes from on six everyday metal objects
 * (inside oxide pores, paint on the outside, or the metal's own colour). Every guess comes
 * before its result; only the first guess of each case counts. Pure SVG drawing helpers are
 * exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (nm|µm|g|kg|%|°C|cm|phút|giây|ngày|tuần|năm|câu|lần|giọt|miếng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (nm|µm|g|kg|%|°C|cm|minutes?|min|seconds?|s|days?|weeks?|years?|cases?|times?|drops?|pieces?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SURF = '#0284c7', GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706',
    ORANGE = '#ea580c', AL_GREY = '#cbd5e1', OX_BLUE = '#bae6fd',
    DYE_GOLD = '#f59e0b', HOT_WATER = '#e0f2fe', PAINT_RED = '#ef4444',
    COPPER = '#c2410c', GOLD = '#eab308', BRONZE = '#b45309';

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
  function oval(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
  }

  /** Cross-section of aluminium slab + oxide layer + vertical pores (never touching aluminium) + optional dye & seal. */
  function oxideSection(x, y, w, opts) {
    opts = opts || {};
    var alH = opts.alH || 34;
    var oxH = opts.oxH !== undefined ? opts.oxH : 44;
    var alY = y + oxH;
    var s = rect(x, alY, w, alH, AL_GREY, LINE, 2, 4);
    if (oxH > 0) {
      s += rect(x, y, w, oxH, OX_BLUE, BLUE, 2, 3);
      var pores = opts.pores || 0;
      if (pores > 0 && oxH >= 16) {
        var step = w / (pores + 1);
        var pw = Math.min(11, Math.max(6, step * 0.38));
        var ph = oxH - 9; /* bottom of pore stays above aluminium */
        for (var i = 1; i <= pores; i++) {
          var px = x + step * i - pw / 2;
          s += rect(px, y + 1, pw, ph, '#ffffff', BLUE, 1.3, 2);
          var dots = opts.dye || 0;
          for (var d = 0; d < dots; d++) {
            var dy = y + ph - 5 - d * 9;
            if (dy > y + 4) s += dot(px + pw / 2, dy, 3.2, DYE_GOLD, ORANGE);
          }
          if (opts.sealed) {
            s += rect(px - 2, y - 1, pw + 4, 8, OX_BLUE, BLUE, 1.4, 2);
          }
        }
      }
    }
    if (opts.paint) {
      var py = opts.peel ? y - 12 : y - 16;
      s += rect(x, py, w * (opts.peel ? 0.56 : 1), 14, PAINT_RED, '#991b1b', 1.8, 2);
      if (opts.peel) {
        s += path('M' + r1(x + w * 0.56) + ',' + r1(py + 7) + ' Q' + r1(x + w * 0.78) + ',' + r1(py - 8) + ' ' + r1(x + w * 0.94) + ',' + r1(py - 16), PAINT_RED, 6, ' stroke-linecap="round"');
      }
    }
    if (opts.steam) {
      s += rect(x - 6, y - 38, w + 12, 34, HOT_WATER, SURF, 1.4, 6);
      [0.25, 0.5, 0.75].forEach(function (f) {
        var sx = x + w * f;
        s += path('M' + r1(sx) + ',' + r1(y - 10) + ' Q' + r1(sx - 5) + ',' + r1(y - 20) + ' ' + r1(sx) + ',' + r1(y - 30), SURF, 2.2, ' stroke-linecap="round"');
      });
    }
    return s;
  }

  /** Dye tank with aluminium strip dipping in. */
  function dyeTank(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var liqCol = opts.conc === 'dilute' ? '#fef3c7' : opts.conc === 'strong' ? '#f59e0b' : '#fcd34d';
    var s = rect(lx, ty, w, h, '#ffffff', LINE, 2.2, 6) +
      rect(lx + 2, ty + h * 0.28, w - 4, h * 0.72 - 2, liqCol, null, 0, 4) +
      path('M' + r1(lx + 2) + ',' + r1(ty + h * 0.28) + ' H' + r1(lx + w - 2), ORANGE, 2);
    /* Hanging aluminium strip */
    var sw = 20, sh = h * 0.62;
    s += path('M' + r1(cx) + ',' + r1(ty - 14) + ' V' + r1(ty + 10), LINE, 2.2) +
      rect(cx - sw / 2, ty + 10, sw, sh, AL_GREY, LINE, 1.8, 3);
    if (opts.flip) {
      s += path('M' + r1(cx - 16) + ',' + r1(ty - 6) + ' A16,16 0 1,1 ' + r1(cx + 16) + ',' + r1(ty - 6), SURF, 2.4, ' stroke-linecap="round"') +
        path('M' + r1(cx + 12) + ',' + r1(ty - 12) + ' L' + r1(cx + 17) + ',' + r1(ty - 5) + ' L' + r1(cx + 9) + ',' + r1(ty - 3), SURF, 2.2, ' stroke-linecap="round"');
    }
    if (opts.dots) {
      var pts = opts.dots === 'many'
        ? [[-0.32, 0.45], [-0.26, 0.68], [-0.28, 0.85], [0.28, 0.46], [0.32, 0.7], [0.26, 0.86], [0, 0.88]]
        : [[-0.28, 0.52], [0.28, 0.74]];
      pts.forEach(function (p) { s += dot(cx + w * p[0], ty + h * p[1], 3.2, ORANGE); });
    }
    if (opts.labelTag) {
      s += rect(lx + 10, baseY - 26, w - 20, 18, '#ffffff', SLATE, 1.4, 4);
    }
    return s;
  }

  /** Simple clock dial showing relative dip time. */
  function dial(cx, cy, r, frac) {
    var ang = -Math.PI / 2 + frac * Math.PI * 2;
    return dot(cx, cy, r, '#ffffff', LINE) +
      path('M' + r1(cx) + ',' + r1(cy) + ' L' + r1(cx) + ',' + r1(cy - r * 0.65), LINE, 2.2, ' stroke-linecap="round"') +
      path('M' + r1(cx) + ',' + r1(cy) + ' L' + r1(cx + Math.cos(ang) * r * 0.65) + ',' + r1(cy + Math.sin(ang) * r * 0.65), RED, 2.4, ' stroke-linecap="round"');
  }

  /** Left-side scene for Game 1 (x in [18..184], y in [22..166]): ONLY the change, never the result. */
  function shadeCasePic(kind) {
    if (kind === 'rename') {
      return dyeTank(100, 154, 108, 96, { labelTag: true }) +
        rect(62, 128, 76, 18, '#dbeafe', BLUE, 1.5, 4);
    }
    if (kind === 'shortTime') {
      return dyeTank(78, 154, 86, 94, {}) + dial(152, 74, 24, 0.12);
    }
    if (kind === 'dilute') {
      return dyeTank(100, 154, 108, 94, { conc: 'dilute', dots: 'few' }) +
        dot(86, 36, 5, OX_BLUE, SURF) + dot(112, 46, 5, OX_BLUE, SURF);
    }
    if (kind === 'longTime') {
      return dyeTank(78, 154, 86, 94, {}) + dial(152, 74, 24, 0.72);
    }
    if (kind === 'strong') {
      return dyeTank(100, 154, 108, 94, { conc: 'strong', dots: 'many' });
    }
    /* flip */
    return dyeTank(100, 154, 108, 94, { flip: true });
  }

  /** Left-side object drawing for Game 2 (x in [18..184], y in [22..166]). */
  function objPic(kind) {
    if (kind === 'keyring') {
      return dot(100, 56, 16, 'none', SLATE) +
        path('M100,72 V84', SLATE, 3) +
        rect(64, 84, 72, 68, '#ef4444', '#991b1b', 2.2, 14) +
        dot(100, 98, 5, '#ffffff', '#991b1b');
    }
    if (kind === 'copperWire') {
      return path('M36,136 C56,64 96,64 106,104 C116,144 152,144 168,72', COPPER, 12, ' stroke-linecap="round"') +
        path('M36,136 C56,64 96,64 106,104 C116,144 152,144 168,72', '#fb923c', 4, ' stroke-linecap="round"');
    }
    if (kind === 'goldRing') {
      return oval(100, 102, 46, 38, 'none', GOLD, 14) +
        oval(100, 102, 46, 38, 'none', '#a16207', 2);
    }
    if (kind === 'ironDoor') {
      return rect(54, 34, 92, 126, '#16a34a', LINE, 2.2, 4) +
        rect(66, 48, 68, 44, '#22c55e', '#14532d', 1.6, 3) +
        dot(132, 108, 5, '#fef08a', LINE);
    }
    if (kind === 'ironFence') {
      var s = rect(30, 68, 140, 12, '#ffffff', LINE, 2, 2) +
        rect(30, 124, 140, 12, '#ffffff', LINE, 2, 2);
      [44, 72, 100, 128, 156].forEach(function (x) {
        s += rect(x - 6, 42, 12, 114, '#ffffff', LINE, 2, 2);
      });
      return s;
    }
    /* bronzeFrame */
    return rect(44, 36, 112, 122, BRONZE, '#78350f', 2.2, 6) +
      rect(62, 54, 76, 86, '#e0f2fe', '#78350f', 2, 3) +
      path('M100,54 V140 M62,97 H138', BRONZE, 6);
  }

  /* ---------- Game 1: Lighter or darker colour? Exact answers: [1, 0, 0, 2, 2, 1] ---------- */
  var SHADE_OPTS = [
    q('Nhạt hơn', 'Lighter'),
    q('Gần như vẫn thế', 'Nearly unchanged'),
    q('Đậm hơn', 'Darker')
  ];
  var SHADE_SHORT = [
    q('Nhạt hơn', 'Lighter'),
    q('Vẫn thế', 'Unchanged'),
    q('Đậm hơn', 'Darker')
  ];
  function g1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'shade', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SHADE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SHADE_CASES = [
    g1Case('s1', 'rename', 'Đổi nhãn bể', 'Rename tank', 1,
      q('Giả sử chỉ đổi tờ nhãn ghi tên bên ngoài bể màu, còn dung dịch và 5 phút nhúng giữ nguyên. Màu miếng nhôm ra sao?',
        'Suppose you only change the name label outside the dye tank, keeping the bath and 5 min dip the same. How does the colour change?'),
      q('Đổi tên nhãn không đổi lượng hạt màu hay thời gian nhúng, nên hạt màu vô lỗ gần như vẫn thế.',
        'Changing the label alters neither dye strength nor dip time, so particles entering pores stay nearly unchanged.')),
    g1Case('s2', 'shortTime', 'Nhúng 1 phút', 'Dip 1 min', 0,
      q('Giả sử chỉ nhúng miếng nhôm vô bể màu 1 phút thay vì 5 phút. Màu miếng nhôm ra sao?',
        'Suppose you dip the aluminium piece in the dye bath for only 1 min instead of 5 min. How does the colour change?'),
      q('Nhúng ngắn hơn nên ít hạt màu kịp chui vô lỗ oxide, làm màu nhạt hơn.',
        'A shorter dip gives fewer dye particles time to enter the oxide pores, making the colour lighter.')),
    g1Case('s3', 'dilute', 'Pha loãng đôi', 'Half strength', 0,
      q('Giả sử pha loãng bể màu ra gấp đôi rồi vẫn nhúng 5 phút như mẫu. Màu miếng nhôm ra sao?',
        'Suppose you dilute the dye bath to half strength and still dip for 5 min. How does the colour change?'),
      q('Bể loãng hơn có ít hạt màu hơn quanh miệng lỗ, nên hạt màu vô lỗ ít đi và màu nhạt hơn.',
        'A diluted bath has fewer dye particles near the pore mouths, so fewer enter and the colour is lighter.')),
    g1Case('s4', 'longTime', 'Nhúng 10 phút', 'Dip 10 min', 2,
      q('Giả sử nhúng miếng nhôm vô bể màu 10 phút thay vì 5 phút. Màu miếng nhôm ra sao?',
        'Suppose you dip the aluminium piece in the dye bath for 10 min instead of 5 min. How does the colour change?'),
      q('Nhúng lâu hơn giúp thêm nhiều hạt màu kịp chui sâu vô lỗ oxide, làm màu đậm hơn.',
        'A longer dip lets more dye particles move into the oxide pores, making the colour darker.')),
    g1Case('s5', 'strong', 'Đậm đặc đôi', 'Double dye', 2,
      q('Giả sử bể màu đậm đặc gấp đôi mẫu và vẫn nhúng 5 phút. Màu miếng nhôm ra sao?',
        'Suppose the dye bath is twice as concentrated and the dip stays at 5 min. How does the colour change?'),
      q('Bể đặc hơn có nhiều hạt màu hơn, nên nhiều hạt màu vô lỗ trong cùng 5 phút và màu đậm hơn.',
        'A stronger bath holds more dye particles, so more enter the pores in 5 min and the colour is darker.')),
    g1Case('s6', 'flip', 'Lật ngược đầu', 'Flip piece', 1,
      q('Giả sử treo miếng nhôm lật ngược đầu rồi vẫn nhúng ngập trọn 5 phút trong cùng bể màu. Màu ra sao?',
        'Suppose you hang the aluminium piece upside down while still dipping it fully for 5 min. How does the colour change?'),
      q('Miếng nhôm vẫn ngập trọn trong cùng bể và cùng 5 phút, nên hạt màu vô lỗ gần như vẫn thế.',
        'The piece is still fully submerged in the same bath for 5 min, so dye entering pores stays nearly unchanged.'))
  ];

  /* ---------- Game 2: Where does this colour come from? Exact answers: [0, 2, 2, 1, 1, 0] ---------- */
  var WHERE_OPTS = [
    q('Nằm trong lỗ oxide', 'Inside oxide pores'),
    q('Sơn đắp bên ngoài', 'Paint on the outside'),
    q('Màu của chính kim loại', 'Metal’s own colour')
  ];
  var WHERE_SHORT = [
    q('Lỗ oxide', 'In pores'),
    q('Sơn ngoài', 'Outer paint'),
    q('Chính nó', 'Own metal')
  ];
  function g2Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'where', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: WHERE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var WHERE_CASES = [
    g2Case('w1', 'keyring', 'Móc khoá nhôm', 'Al keyring', 0,
      q('Chiếc móc khoá nhôm nhuộm đỏ có màu mịn, không thấy lớp sơn dày. Màu này ở đâu ra?',
        'A red dyed aluminium keyring has a smooth colour with no thick paint film. Where does this colour come from?'),
      q('Màu đỏ là hạt màu nằm gọn trong các lỗ li ti của lớp aluminium oxide đã khép miệng.',
        'The red colour comes from dye particles held inside tiny sealed pores of the aluminium oxide layer.')),
    g2Case('w2', 'copperWire', 'Dây đồng', 'Copper wire', 2,
      q('Sợi dây đồng trần mới tuốt vỏ có màu đỏ cam sáng. Màu này ở đâu ra?',
        'A freshly stripped bare copper wire looks bright reddish-orange. Where does this colour come from?'),
      q('Đỏ cam là màu vốn có của chính kim loại đồng, không cần sơn hay nhuộm.',
        'Reddish-orange is the natural colour of copper metal itself, without paint or dye.')),
    g2Case('w3', 'goldRing', 'Nhẫn vàng', 'Gold ring', 2,
      q('Chiếc nhẫn vàng có màu vàng ánh kim dù dùng nhiều năm. Màu này ở đâu ra?',
        'A gold ring keeps its shiny yellow colour for years. Where does this colour come from?'),
      q('Đó là màu tự nhiên của chính kim loại vàng, không phải lớp sơn hay thuốc nhuộm.',
        'That yellow is the natural colour of gold metal itself, not paint or dye.')),
    g2Case('w4', 'ironDoor', 'Cửa sắt xanh', 'Iron door', 1,
      q('Cánh cửa sắt màu xanh lá có chỗ tróc mảng để lộ mặt sắt xám bên dưới. Màu này ở đâu ra?',
        'A green iron door peels in spots, showing grey iron underneath. Where does this colour come from?'),
      q('Màu xanh là lớp sơn đắp bên ngoài mặt sắt nên có thể bong tróc từng mảng.',
        'The green is a coat of paint laid on top of the iron, which is why it can peel off.')),
    g2Case('w5', 'ironFence', 'Hàng rào sắt', 'Iron fence', 1,
      q('Hàng rào sắt sơn trắng trước sân dùng vài năm bị tróc vảy sơn ở chỗ gỉ. Màu này ở đâu ra?',
        'A white-painted iron fence flakes where rust forms after a few years. Where does this colour come from?'),
      q('Màu trắng là lớp sơn phủ đắp bên ngoài thanh sắt, không mọc ra từ kim loại.',
        'The white is an outer coat of paint laid over the iron bar, not grown from the metal.')),
    g2Case('w6', 'bronzeFrame', 'Khung nhôm', 'Bronze frame', 0,
      q('Khung cửa sổ nhôm nhuộm vàng đồng lau chùi nhiều năm vẫn không tróc mảng. Màu này ở đâu ra?',
        'A bronze dyed aluminium window frame never peels after years of wiping. Where does this colour come from?'),
      q('Hạt màu vàng đồng nằm trong các lỗ li ti của lớp oxide mọc từ mặt nhôm và đã khép miệng.',
        'Bronze dye particles sit inside tiny sealed pores of the oxide layer grown from the aluminium.'))
  ];

  var GAMES = [
    {
      id: 'shade', task: 'c8ok-t1',
      name: q('Màu nhạt hơn hay đậm hơn?', 'Lighter or darker colour?'),
      rule: q('Mọi ca đều giả sử, đổi đúng một thứ so với mẫu: miếng nhôm có lớp oxide dày vừa, nhúng bể màu 5 phút.',
        'All cases are supposed models, changing one thing from a baseline: medium oxide layer dipped 5 min in dye.'),
      cases: SHADE_CASES
    },
    {
      id: 'where', task: 'c8ok-t2',
      name: q('Màu này ở đâu ra?', 'Where does this colour come from?'),
      rule: q('Xem từng đồ vật quen thuộc rồi đoán màu nằm trong lỗ oxide, là sơn bên ngoài, hay là màu của chính kim loại.',
        'Look at each everyday item and decide whether the colour sits in oxide pores, is outer paint, or is the metal’s own colour.'),
      cases: WHERE_CASES
    }
  ];

  var NEED = 4;

  function drawShade(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += shadeCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var dyeDots = c.answer === 0 ? 1 : c.answer === 1 ? 2 : 3;
      var stripCol = c.answer === 0 ? '#fde68a' : c.answer === 1 ? '#f59e0b' : '#b45309';
      s += '<g class="found">';
      s += oxideSection(236, 36, 128, { oxH: 46, alH: 26, pores: 4, dye: dyeDots });
      s += rect(236, 124, 128, 30, stripCol, LINE, 2, 6);
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Đậm hay nhạt?', 'Dark or light?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SHADE_SHORT[c.answer];
      var rCol = c.answer === 0 ? AMBER : c.answer === 1 ? BLUE : BROWN_TXT;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  var BROWN_TXT = '#92400e';

  function drawWhere(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += objPic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      s += '<g class="found">';
      if (c.answer === 0) {
        s += oxideSection(232, 56, 136, { oxH: 48, alH: 36, pores: 4, dye: 3, sealed: true });
      } else if (c.answer === 1) {
        s += oxideSection(232, 76, 136, { oxH: 0, alH: 52, paint: true, peel: true });
      } else {
        var mCol = c.kind === 'copperWire' ? COPPER : GOLD;
        s += rect(232, 66, 136, 62, mCol, LINE, 2.2, 6) +
          path('M248,84 H352 M248,108 H352', '#fef3c7', 2, ' stroke-dasharray="8 6"');
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Màu ở đâu?', 'Where from?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = WHERE_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? RED : AMBER;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'shade' ? drawShade(c, done) : drawWhere(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-dyed-aluminium-w', '.c8ok .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ok .wk-seg{flex-wrap:wrap}.c8ok .wk-seg button{min-height:46px;min-width:48px}.c8ok .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8ok'), redraw = [];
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
      alt: q('Hình của câu đang chọn (hình phóng to, không đúng tỉ lệ). Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case (magnified, not to scale). The result shows only after the guess.')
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
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SHADE_CASES: SHADE_CASES, WHERE_CASES: WHERE_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      oxideSection: oxideSection, dyeTank: dyeTank, dial: dial
    }
  };
  KL.registerWidget('c8-dyed-aluminium/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
