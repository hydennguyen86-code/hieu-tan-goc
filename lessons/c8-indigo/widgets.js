/* Widget for c8-indigo: (1) how dark the dyed cloth turns (darker, same, or paler) when changing
 * exactly one thing from a normal dyeing batch; (2) which action works best (Plan A, B, or C) in
 * six everyday craft and safety situations around indigo dyeing.
 * Every guess comes before its result; only the first guess of each case counts. All batch setups
 * and situations are made up (giả sử). Pure SVG drawing helpers are exported on mount.model.draw
 * and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|L|mL|cm|m|%|°C|phút|giờ|ngày|lượt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|L|mL|cm|m|%|°C|minutes?|hours?|days?|turns?)(?![a-z²³])/g, '$1\u00a0$2');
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
    INDIGO = '#1e3a8a', MID_BLUE = '#2563eb', PALE_BLUE = '#93c5fd',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', SURF = '#0284c7',
    VAT_YG = '#bef264', VAT_YG_STROKE = '#65a30d', CLAY = '#b45309', WOOD = '#92400e';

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
  /** Dyeing vat centered at cx, top rim at y, width w, height h. */
  function vat(cx, y, w, h, liquidFill, wallFill, skinFill) {
    var x0 = cx - w / 2, liqY = y + h * 0.24, liqH = h * 0.66;
    var s = rect(x0, y + 6, w, h - 6, wallFill || '#cbd5e1', LINE, 2.2, 8) +
      rect(x0 + 6, liqY, w - 12, liqH, liquidFill || VAT_YG, LINE, 1.5, 4);
    if (skinFill) {
      s += rect(x0 + 6, liqY, w - 12, 8, skinFill, null, 0, 2);
    }
    s += rect(x0 - 4, y, w + 8, 9, wallFill || '#94a3b8', LINE, 2, 4);
    return s;
  }
  /** Cloth sheet with non-colour shade bars (bars: 0 = white/blank, 1 = pale, 2 = normal, 3 = deep, -1 = yellow-green). */
  function cloth(x, y, w, h, fill, stroke, bars) {
    var s = rect(x, y, w, h, fill || '#ffffff', stroke || LINE, 2.2, 5, ' class="cloth" data-bars="' + (bars || 0) + '"');
    var strokeCol = bars === 3 ? '#bfdbfe' : bars === 2 ? '#dbeafe' : bars === -1 ? '#4d7c0f' : '#3b82f6';
    if (bars > 0) {
      var step = h / (bars + 1);
      for (var i = 1; i <= bars; i++) {
        var ly = r1(y + step * i);
        s += path('M' + r1(x + 8) + ',' + ly + ' H' + r1(x + w - 8), strokeCol, 2.5, ' stroke-linecap="round"');
      }
    } else if (bars === -1) {
      s += path('M' + r1(x + 8) + ',' + r1(y + h * 0.35) + ' H' + r1(x + w - 8) +
        ' M' + r1(x + 8) + ',' + r1(y + h * 0.65) + ' H' + r1(x + w - 8),
        strokeCol, 2, ' stroke-dasharray="5 4" stroke-linecap="round"');
    }
    return s;
  }
  function wind(x, y) {
    return path('M' + x + ',' + y + ' Q' + (x + 12) + ',' + (y - 5) + ' ' + (x + 24) + ',' + y, SURF, 2.4, ' stroke-linecap="round"') +
      path('M' + (x + 4) + ',' + (y + 9) + ' Q' + (x + 16) + ',' + (y + 4) + ' ' + (x + 28) + ',' + (y + 9), SURF, 2.4, ' stroke-linecap="round"');
  }
  function sun(cx, cy, r) {
    var s = dot(cx, cy, r, '#fde047', AMBER);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4, x1 = r1(cx + (r + 3) * Math.cos(a)), y1 = r1(cy + (r + 3) * Math.sin(a)),
        x2 = r1(cx + (r + 8) * Math.cos(a)), y2 = r1(cy + (r + 8) * Math.sin(a));
      s += path('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, AMBER, 2, ' stroke-linecap="round"');
    }
    return s;
  }
  function cloud(cx, cy) {
    return '<path d="M' + (cx - 16) + ',' + (cy + 6) + ' Q' + (cx - 18) + ',' + (cy - 4) + ' ' + (cx - 8) + ',' + (cy - 5) +
      ' Q' + (cx - 2) + ',' + (cy - 14) + ' ' + (cx + 8) + ',' + (cy - 6) +
      ' Q' + (cx + 18) + ',' + (cy - 5) + ' ' + (cx + 16) + ',' + (cy + 6) + ' Z" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="2"/>';
  }
  function leaf(cx, cy, r) {
    return '<path d="M' + r1(cx - r) + ',' + r1(cy) + ' Q' + r1(cx) + ',' + r1(cy - r) + ' ' + r1(cx + r) + ',' + r1(cy) +
      ' Q' + r1(cx) + ',' + r1(cy + r) + ' ' + r1(cx - r) + ',' + r1(cy) + ' Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>' +
      path('M' + r1(cx - r + 3) + ',' + r1(cy) + ' H' + r1(cx + r - 3), GREEN, 1.6);
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'tie') {
      return rect(cx - 13, cy - 11, 26, 22, PALE_BLUE, LINE, 1.8, 3) +
        path('M' + (cx - 14) + ',' + cy + ' H' + (cx + 14) + ' M' + cx + ',' + (cy - 12) + ' V' + (cy + 12), AMBER, 3);
    }
    if (kind === 'quick') {
      return rect(cx - 11, cy - 11, 22, 22, '#e2e8f0', LINE, 1.8, 3) +
        path('M' + (cx - 4) + ',' + (cy - 4) + ' L' + (cx + 6) + ',' + (cy + 6), SURF, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'deep') {
      return rect(cx - 12, cy - 10, 24, 22, VAT_YG, LINE, 1.8, 3) +
        path('M' + cx + ',' + (cy - 14) + ' V' + (cy + 6) + ' M' + (cx - 5) + ',' + (cy + 1) + ' L' + cx + ',' + (cy + 6) + ' L' + (cx + 5) + ',' + (cy + 1), LINE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'watch') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.4"/>' +
        dot(cx, cy, 4, GREEN);
    }
    if (kind === 'hand') {
      return rect(cx - 8, cy - 4, 16, 14, '#fed7aa', LINE, 1.8, 4) +
        path('M' + (cx - 6) + ',' + (cy - 4) + ' V' + (cy - 12) + ' M' + cx + ',' + (cy - 4) + ' V' + (cy - 14) + ' M' + (cx + 6) + ',' + (cy - 4) + ' V' + (cy - 12), LINE, 2, ' stroke-linecap="round"');
    }
    if (kind === 'scoop') {
      return dot(cx - 6, cy + 4, 7, '#e2e8f0', LINE) +
        path('M' + (cx + 1) + ',' + (cy + 1) + ' L' + (cx + 14) + ',' + (cy - 10), LINE, 2.8, ' stroke-linecap="round"');
    }
    if (kind === 'equal') {
      return rect(cx - 14, cy - 10, 11, 20, MID_BLUE, LINE, 1.8, 2) +
        rect(cx + 3, cy - 10, 11, 20, MID_BLUE, LINE, 1.8, 2);
    }
    if (kind === 'thickThin') {
      return rect(cx - 14, cy - 10, 14, 20, MID_BLUE, LINE, 1.8, 2) +
        rect(cx + 6, cy - 10, 6, 20, PALE_BLUE, LINE, 1.8, 2);
    }
    if (kind === 'oneThree') {
      return dot(cx - 9, cy, 4, PALE_BLUE, LINE) +
        rect(cx + 2, cy - 10, 12, 5, INDIGO, null, 0, 1) +
        rect(cx + 2, cy - 2, 12, 5, INDIGO, null, 0, 1) +
        rect(cx + 2, cy + 6, 12, 5, INDIGO, null, 0, 1);
    }
    if (kind === 'inVat') {
      return rect(cx - 13, cy - 8, 26, 20, VAT_YG, LINE, 1.8, 3) +
        rect(cx - 7, cy - 2, 14, 10, '#a3e635', LINE, 1.5, 2);
    }
    if (kind === 'fullBlue') {
      return rect(cx - 12, cy - 11, 24, 22, INDIGO, LINE, 1.8, 3) +
        path('M' + (cx - 7) + ',' + (cy - 3) + ' H' + (cx + 7) + ' M' + (cx - 7) + ',' + (cy + 4) + ' H' + (cx + 7), '#bfdbfe', 2, ' stroke-linecap="round"');
    }
    if (kind === 'justOut') {
      return rect(cx - 11, cy - 7, 22, 18, VAT_YG, LINE, 1.8, 3) +
        path('M' + cx + ',' + (cy - 14) + ' V' + (cy - 8) + ' M' + (cx - 4) + ',' + (cy - 11) + ' L' + cx + ',' + (cy - 14) + ' L' + (cx + 4) + ',' + (cy - 11), LINE, 2, ' stroke-linecap="round"');
    }
    if (kind === 'crumple') {
      return '<polygon points="' + (cx - 12) + ',' + (cy + 8) + ' ' + (cx - 10) + ',' + (cy - 8) + ' ' + (cx + 4) + ',' + (cy - 12) + ' ' + (cx + 13) + ',' + (cy - 2) + ' ' + (cx + 8) + ',' + (cy + 11) + '" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2"/>';
    }
    if (kind === 'fold') {
      return rect(cx - 13, cy - 9, 26, 6, '#e2e8f0', LINE, 1.6, 2) +
        rect(cx - 13, cy - 2, 26, 6, '#cbd5e1', LINE, 1.6, 2) +
        rect(cx - 13, cy + 5, 26, 6, '#94a3b8', LINE, 1.6, 2);
    }
    if (kind === 'stir') {
      return rect(cx - 12, cy - 8, 24, 20, '#dbeafe', LINE, 1.8, 3) +
        path('M' + (cx - 4) + ',' + (cy + 8) + ' L' + (cx + 10) + ',' + (cy - 14), CLAY, 3, ' stroke-linecap="round"');
    }
    if (kind === 'decant') {
      return rect(cx - 12, cy - 10, 24, 22, '#e0f2fe', LINE, 1.8, 3) +
        rect(cx - 10, cy + 4, 20, 6, INDIGO, null, 0, 1);
    }
    if (kind === 'boil') {
      return rect(cx - 12, cy - 8, 24, 16, '#e2e8f0', LINE, 1.8, 3) +
        path('M' + (cx - 6) + ',' + (cy + 13) + ' Q' + cx + ',' + (cy + 6) + ' ' + (cx + 6) + ',' + (cy + 13), RED, 2.5);
    }
    if (kind === 'spread') {
      return path('M' + (cx - 16) + ',' + (cy - 10) + ' H' + (cx + 16), LINE, 2) +
        rect(cx - 13, cy - 10, 26, 20, MID_BLUE, LINE, 1.8, 2);
    }
    return rect(cx - 12, cy - 10, 24, 20, MID_BLUE, LINE, 1.8, 3);
  }

  /* ---------- Game 1: How dark is the cloth? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SHADE_OPTS = [q('Đậm hơn', 'Darker'), q('Vẫn thế', 'Same'), q('Nhạt hơn', 'Paler')];
  function dCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'shade', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SHADE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SHADES = [
    dCase('s1', 'wash', 'Giặt sạch hồ', 'Washed clean', 0,
      q('Giả sử trước khi nhuộm, người thợ giặt sạch lớp hồ cứng trên vải để sợi dễ thấm nước vại. So với mẻ vải chưa giặt hồ, màu vải ra sao?',
        'Suppose the dyer washes stiff sizing off the cloth first so fibres soak evenly. Compared with an unwashed batch, how does the colour turn out?'),
      q('Giặt sạch lớp hồ giúp nước vại thấm đều hơn vào các kẽ sợi vải nên màu lên đậm và đều hơn.',
        'Washing off sizing lets vat liquid soak more evenly into fibre gaps, giving darker, more even colour.')),
    dCase('s2', 'wax', 'Bôi sáp ong', 'Beeswax coat', 2,
      q('Giả sử trước khi nhúng vại, người thợ bôi kín lớp sáp ong lên mặt vải. So với mẻ không bôi sáp, chỗ bôi sáp ra màu thế nào?',
        'Suppose the dyer coats the cloth face with beeswax before dipping. Compared with uncoated cloth, how does the waxed area look?'),
      q('Lớp sáp ong chặn nước vại không cho thấm vào sợi vải nên chỗ bôi sáp nhạt hẳn hoặc vẫn giữ màu sáng.',
        'Beeswax blocks vat liquid from reaching the fibres, leaving the waxed area much paler or undyed.')),
    dCase('s3', 'rinse', 'Giũ ngay', 'Rinsed fast', 2,
      q('Giả sử vừa nhấc tấm vải vàng lục khỏi vại, người thợ đem giũ mạnh ngay trong chậu nước lã. Màu vải ra sao?',
        'Suppose right after lifting the yellow-green cloth, the dyer rinses it hard in plain water. How does the colour turn out?'),
      q('Chưa kịp đợi vải đổi sang xanh, nước giũ đã cuốn trôi nhiều chất chàm dạng tan nên vải nhạt hơn nhiều.',
        'Before the cloth had time to turn blue, rinsing washed much of the soluble indigo away, leaving it paler.')),
    dCase('s4', 'split', 'Cắt đôi vải', 'Cut in two', 1,
      q('Giả sử người thợ cắt tấm vải thành hai mảnh rồi nhúng và để gió y như mẻ chuẩn. So với tấm vải nguyên, màu mỗi mảnh thế nào?',
        'Suppose the dyer cuts the cloth into two pieces, then dips and airs them just like the normal batch. Compared with the whole sheet, how dark is each piece?'),
      q('Cắt tấm vải làm hai không đổi chất vải hay nước vại; cùng cách nhúng và để gió thì màu mỗi mảnh vẫn thế.',
        'Cutting the cloth in two changes neither fibres nor vat liquid; dipped and aired the same way, each piece turns the same shade.')),
    dCase('s5', 'clay', 'Đổi vại sành', 'Clay vat', 1,
      q('Giả sử đổ nguyên nước chàm từ vại gỗ sang một chiếc vại sành cùng cỡ, cách nhúng và để gió giữ y nguyên. Màu vải thế nào?',
        'Suppose the exact same vat liquid is moved from a wooden vat to an equal-sized clay vat, keeping dipping and airing identical. How is the colour?'),
      q('Vại gỗ hay vại sành chỉ là đồ đựng; nước chàm và cách nhuộm giữ nguyên nên vải lên màu vẫn thế.',
        'Wood or clay is just the container; with identical vat liquid and steps, the cloth turns out the same shade.')),
    dCase('s6', 'rich', 'Nhiều chàm', 'Richer vat', 0,
      q('Giả sử dùng vại chàm có nhiều chất chàm dạng tan hơn trong cùng lượng nước, số lượt nhúng giữ nguyên. Màu vải ra sao?',
        'Suppose the vat holds more soluble indigo in the same volume of liquid, with the same number of dips. How does the colour turn out?'),
      q('Nước vại giàu chất chàm dạng tan hơn nên mỗi lượt thấm được nhiều chất màu hơn vào sợi, giúp vải đậm hơn.',
        'Richer vat liquid puts more soluble indigo into the fibres on each dip, giving a darker blue.'))
  ];

  /* ---------- Game 2: Which action works? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var PLAN_ABC = [q('Việc A', 'Plan A'), q('Việc B', 'Plan B'), q('Việc C', 'Plan C')];
  function aCase(id, rows, answer, ask, why) {
    return { id: id, game: 'act', rows: rows, keys: [0, 1, 2], opts: PLAN_ABC, answer: answer, ask: ask, why: why };
  }
  var ACTIONS = [
    aCase('a1', [
      ['quick', 'Nhúng lướt qua', 'Quick light dip'],
      ['deep', 'Nhúng sát đáy', 'Dip to bottom'],
      ['tie', 'Gấp, buộc dây', 'Fold and tie']
    ], 2,
      q('Giả sử người thợ muốn giữ lại vài đường hoa văn sáng màu trên tấm vải nhuộm chàm. Chọn việc nào?',
        'Suppose a dyer wants to keep bright pattern lines on indigo-dyed cloth. Which action works?'),
      q('Gấp nếp và buộc chặt dây chặn nước vại thấm vào khe sợi ở chỗ buộc, tạo ra hoa văn sáng màu.',
        'Folding and tying tightly stops vat liquid from soaking into the bound folds, leaving bright patterns.')),
    aCase('a2', [
      ['watch', 'Đứng xem từ xa', 'Watch from afar'],
      ['hand', 'Nhúng tay thử', 'Dip a finger'],
      ['scoop', 'Xúc thêm vôi', 'Scoop more lime']
    ], 0,
      q('Giả sử khi tham quan xưởng nhuộm, con thấy chậu nước vôi và vại nước tro đang mở nắp. Con làm gì?',
        'Suppose while visiting a dye workshop, you see an open tub of lime water and a vat of ash water. What do you do?'),
      q('Nước vôi và nước tro có tính kiềm ăn da, hại mắt; con chỉ đứng xem từ xa, không tự chạm hay pha.',
        'Lime water and alkaline ash water can burn skin and harm eyes; watch from afar without touching or mixing.')),
    aCase('a3', [
      ['equal', 'Cùng vải, số lượt', 'Same cloth, dips'],
      ['thickThin', 'Vải dày và mỏng', 'Thick, thin cloth'],
      ['oneThree', 'Một và ba lượt', 'One vs three dips']
    ], 0,
      q('Giả sử muốn so hai vại chàm xem vại nào cho màu đậm hơn. Nên thử theo cách nào cho công bằng?',
        'Suppose you want to compare two indigo vats to see which dyes darker. Which test is fair?'),
      q('Muốn so hai vại công bằng thì phải dùng cùng loại vải và cùng số lượt, chỉ để nước hai vại khác nhau.',
        'For a fair comparison between two vats, use the same cloth and the same number of dips so only the vat liquid differs.')),
    aCase('a4', [
      ['inVat', 'Còn trong vại', 'Still in the vat'],
      ['fullBlue', 'Đã hoá xanh hẳn', 'Fully blue now'],
      ['justOut', 'Vừa nhấc ra', 'Right when lifted']
    ], 1,
      q('Giả sử người thợ muốn biết tấm vải đã đủ đậm chưa. Nên nhìn so màu vải vào lúc nào?',
        'Suppose the dyer wants to check whether the cloth is dark enough yet. When should they judge the colour?'),
      q('Khi còn trong vại hay vừa nhấc lên vải vẫn vàng lục; phải đợi vải hoá xanh hẳn mới biết độ đậm thật.',
        'In the vat or right when lifted, the cloth is still yellow-green; wait until it turns fully blue to judge its true shade.')),
    aCase('a5', [
      ['stir', 'Khuấy rồi múc', 'Stir and scoop'],
      ['decant', 'Để lắng, gạn', 'Settle, decant'],
      ['boil', 'Đun sôi mạnh', 'Boil it hard']
    ], 1,
      q('Giả sử sau khi đánh vôi, bột chàm đã tạo thành lớp bùn non dưới đáy thùng. Làm sao gom lấy phần bùn chàm đó?',
        'Suppose after stirring with lime, indigo paste forms a soft mud at the bottom of the tub. How do you collect it?'),
      q('Bột chàm lắng xuống đáy; để yên cho lắng hẳn rồi gạn bỏ lớp nước trong phía trên sẽ thu được cao chàm.',
        'Indigo paste settles to the bottom; letting it rest and decanting clear water off the top collects the paste.')),
    aCase('a6', [
      ['crumple', 'Vo thành cục', 'Ball it up'],
      ['fold', 'Gấp dày kín', 'Fold up thick'],
      ['spread', 'Giăng rộng ra', 'Spread it flat']
    ], 2,
      q('Giả sử vừa vớt tấm vải rộng khỏi vại, người thợ muốn cả mặt vải đổi màu đều nhau. Nên làm gì?',
        'Suppose a wide cloth has just left the vat and the dyer wants its whole surface to colour evenly. What should be done?'),
      q('Giăng rộng thì mọi phần của tấm vải đổi màu như nhau, không bị loang.',
        'Spreading it wide lets every part of the cloth change colour evenly, without blotches.'))
  ];

  var GAMES = [
    {
      id: 'shade', task: 'c8in-t1',
      name: q('Vải ra màu gì?', 'How dark is the cloth?'),
      rule: q('Mỗi câu giả sử chỉ đổi đúng một thứ so với mẻ nhuộm chuẩn. Con đoán màu vải đậm hơn, vẫn thế hay nhạt hơn.',
        'Each made-up case changes just one thing from a normal dyeing batch. Guess whether the cloth turns darker, the same, or paler.'),
      cases: SHADES
    },
    {
      id: 'act', task: 'c8in-t2',
      name: q('Chọn việc nào?', 'Which action works?'),
      rule: q('Đọc tình huống giả sử khi làm và xem nhuộm chàm rồi chọn một trong ba việc A, B, C hợp lí nhất.',
        'Read the made-up dyeing or workshop situation and choose the best action among A, B, or C.'),
      cases: ACTIONS
    }
  ];

  var NEED = 4;

  function drawChangeProp(kind) {
    if (kind === 'wash') {
      return dot(240, 40, 5, SURF) + dot(252, 54, 4, SURF) + dot(234, 62, 4, SURF) +
        path('M226,80 Q242,74 258,80', SURF, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'wax') {
      return rect(226, 48, 30, 26, '#fde047', AMBER, 2, 5) +
        path('M232,61 H250', AMBER, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'rinse') {
      return rect(224, 114, 46, 36, '#e0f2fe', SURF, 2, 6) +
        dot(236, 98, 3.5, SURF) + dot(252, 92, 3.5, SURF) + dot(260, 104, 3, SURF);
    }
    if (kind === 'split') {
      return rect(226, 54, 42, 36, '#ffffff', LINE, 2, 4) +
        path('M222,96 H272', RED, 2.2, ' stroke-dasharray="5 4" stroke-linecap="round"') +
        rect(226, 102, 42, 36, '#ffffff', LINE, 2, 4);
    }
    if (kind === 'clay') {
      return vat(246, 94, 48, 54, VAT_YG, CLAY);
    }
    /* rich vat: more solute dots inside */
    return vat(246, 94, 48, 54, VAT_YG, WOOD) +
      dot(236, 116, 3, VAT_YG_STROKE) + dot(246, 118, 3, VAT_YG_STROKE) + dot(256, 115, 3, VAT_YG_STROKE) +
      dot(234, 128, 3, VAT_YG_STROKE) + dot(244, 130, 3, VAT_YG_STROKE) + dot(254, 128, 3, VAT_YG_STROKE) +
      dot(240, 140, 3, VAT_YG_STROKE) + dot(252, 139, 3, VAT_YG_STROKE);
  }

  function drawShade(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="8" width="184" height="164" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    /* Left: normal batch (wood vat + 4 dots + medium blue cloth) */
    s += vat(58, 94, 48, 54, VAT_YG, WOOD) +
      dot(50, 120, 3, VAT_YG_STROKE) + dot(64, 122, 3, VAT_YG_STROKE) +
      dot(52, 136, 3, VAT_YG_STROKE) + dot(66, 134, 3, VAT_YG_STROKE);
    s += cloth(104, 44, 72, 104, MID_BLUE, INDIGO, 2);
    s += path('M200,12 V172', '#cbd5e1', 2);

    /* Right: changed batch */
    s += drawChangeProp(c.kind);
    if (!done) {
      s += rect(286, 44, 80, 104, '#ffffff', SLATE, 2.2, 6, ' stroke-dasharray="6 4"') +
        KL.svg.t(326, 108, '?', '?', { size: 34, weight: 800, fill: RED });
    } else {
      var fill = c.answer === 0 ? INDIGO : c.answer === 1 ? MID_BLUE : PALE_BLUE;
      var bars = c.answer === 0 ? 3 : c.answer === 1 ? 2 : 1;
      s += '<g class="found">' + cloth(286, 44, 80, 104, fill, INDIGO, bars) + '</g>';
    }

    /* Bottom captions cleanly below y = 176 */
    s += KL.svg.t(100, 206, 'Mẻ chuẩn', 'Normal batch', { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SHADE_OPTS[c.answer];
      var rCol = c.answer === 0 ? INDIGO : c.answer === 1 ? GREEN : SLATE;
      s += '<g class="found">' + KL.svg.t(300, 206, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawAct(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(24, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(64, yc, row[0]) +
        KL.svg.t(224, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'shade' ? drawShade(c, done) : drawAct(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-indigo-w', '.c8in .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8in .wk-seg{flex-wrap:wrap}.c8in .wk-seg button{min-height:46px;min-width:48px}.c8in .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8in'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'shade' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SHADES: SHADES, ACTIONS: ACTIONS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, vat: vat, cloth: cloth,
      wind: wind, sun: sun, cloud: cloud, leaf: leaf,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-indigo/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
