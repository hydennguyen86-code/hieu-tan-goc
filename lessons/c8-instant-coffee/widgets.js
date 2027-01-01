/* Widget for c8-instant-coffee: (1) whether a made-up change to a baseline cup of
 * instant coffee (2 g medium granules in 150 mL warm water, unstirred) dissolves slower,
 * nearly the same, or faster; (2) classifying six coffee-making clues as solute, solvent,
 * or insoluble part (Option A, B, or C). Every guess comes before its result; only the
 * first guess of each case counts. Pure SVG drawing helpers are exported on mount.model.draw
 * for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|mg|mL|%|°C|cm|giây|phút|ngày|câu|hũ|li)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|mg|mL|%|°C|cm|s|sec|seconds?|min|minutes?|days?|cases?|jars?|cups?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SURF = '#0284c7', WATER = '#bae6fd', MIST = '#e0f2fe', GREEN = '#15803d',
    RED = '#dc2626', COFFEE_LIGHT = '#d6a271', COFFEE_MID = '#9a5b25',
    COFFEE_DARK = '#451a03', GROUNDS = '#29170b', GRANULE = '#c26d2d',
    PHIN = '#cbd5e1', PHIN_DARK = '#64748b', JAR_LID = '#1e3a8a';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + '/>';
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

  /** Trapezoid glass/cup (outer outline dark grey) with optional liquid, grounds, granules, spoon, steam, coaster. */
  function cup(cx, baseY, w, h, opts) {
    opts = opts || {};
    var tw = w, bw = w * 0.78, ty = baseY - h;
    var tl = cx - tw / 2, tr = cx + tw / 2, bl = cx - bw / 2, br = cx + bw / 2;
    var shell = opts.shell || '#ffffff';
    var s = '';
    if (opts.coaster) {
      s += rect(cx - bw * 0.75, baseY, bw * 1.5, 8, opts.coaster, LINE, 1.6, 3);
    }
    s += poly(r1(tl) + ',' + r1(ty) + ' ' + r1(tr) + ',' + r1(ty) + ' ' +
      r1(br) + ',' + r1(baseY) + ' ' + r1(bl) + ',' + r1(baseY), shell, LINE, 2.2);
    var lv = opts.level || 0.65;
    if (opts.liq && opts.liq !== 'none') {
      var ly = baseY - h * lv;
      var frac = 1 - lv;
      var ll = tl + (bl - tl) * frac + 2.5;
      var lr = tr - (tr - br) * frac - 2.5;
      var fill = opts.liq === 'water' ? WATER
        : opts.liq === 'paleCoffee' ? '#e7c39c'
        : opts.liq === 'darkCoffee' ? COFFEE_MID
        : opts.liq === 'cloudy' ? '#e2e8f0'
        : COFFEE_LIGHT;
      s += poly(r1(ll) + ',' + r1(ly) + ' ' + r1(lr) + ',' + r1(ly) + ' ' +
        r1(br - 2) + ',' + r1(baseY - 2) + ' ' + r1(bl + 2) + ',' + r1(baseY - 2), fill, null, 0);
      s += path('M' + r1(ll) + ',' + r1(ly) + ' H' + r1(lr),
        opts.liq === 'water' ? SURF : COFFEE_MID, 1.8);
    }
    if (opts.grounds) {
      [[-0.22, -6], [-0.08, -9], [0.06, -6], [0.2, -8], [-0.14, -4], [0.12, -4]].forEach(function (p) {
        s += dot(cx + bw * p[0], baseY + p[1], 3, GROUNDS);
      });
    }
    if (opts.granules) {
      s += granule(cx - 10, baseY - 12, 6) + granule(cx + 8, baseY - 14, 5.5) + granule(cx, baseY - 8, 5);
    }
    if (opts.lump) {
      s += rect(cx - 12, baseY - 18, 24, 14, GRANULE, COFFEE_DARK, 1.6, 5) +
        dot(cx - 4, baseY - 11, 1.6, COFFEE_DARK) + dot(cx + 5, baseY - 10, 1.6, COFFEE_DARK);
    }
    if (opts.tablet) {
      s += rect(cx - 13, baseY - 14, 26, 10, COFFEE_DARK, INK, 1.6, 2);
    }
    if (opts.fine) {
      [-14, -8, -2, 4, 10, 14].forEach(function (dx, idx) {
        s += dot(cx + dx, baseY - 7 - (idx % 2) * 5, 2.2, GRANULE);
      });
    }
    if (opts.spoon) {
      s += path('M' + r1(cx - 4) + ',' + r1(baseY - 8) + ' L' + r1(cx + w * 0.28) + ',' + r1(ty - 16),
        SLATE, 4, ' stroke-linecap="round"') +
        path('M' + r1(cx - 16) + ',' + r1(ty + h * 0.42) + ' Q' + r1(cx) + ',' + r1(ty + h * 0.34) + ' ' + r1(cx + 16) + ',' + r1(ty + h * 0.42),
          SURF, 2.2, ' stroke-linecap="round"');
    }
    if (opts.steam) {
      s += steam(cx - 10, ty - 6, 18) + steam(cx + 8, ty - 8, 20);
    }
    return s;
  }

  /** Angular orange-brown instant coffee granule with tiny holes. */
  function granule(cx, cy, r) {
    var pts = r1(cx - r) + ',' + r1(cy - r * 0.3) + ' ' + r1(cx - r * 0.3) + ',' + r1(cy - r) + ' ' +
      r1(cx + r * 0.8) + ',' + r1(cy - r * 0.7) + ' ' + r1(cx + r) + ',' + r1(cy + r * 0.4) + ' ' +
      r1(cx + r * 0.1) + ',' + r1(cy + r) + ' ' + r1(cx - r * 0.8) + ',' + r1(cy + r * 0.6);
    return poly(pts, GRANULE, COFFEE_DARK, 1.4) +
      dot(cx - r * 0.25, cy - r * 0.15, 1.2, COFFEE_DARK) +
      dot(cx + r * 0.3, cy + r * 0.2, 1.2, COFFEE_DARK);
  }

  /** Grey phin filter box with lid and optional grounds inside. */
  function phin(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var s = rect(lx - 6, baseY - 5, w + 12, 5, PHIN, LINE, 1.8, 2) +
      rect(lx, ty + 6, w, h - 11, PHIN, LINE, 2, 3) +
      rect(lx - 3, ty, w + 6, 7, '#e2e8f0', LINE, 1.8, 2) +
      dot(cx, ty - 3, 3.2, PHIN_DARK, LINE);
    if (opts.grounds) {
      s += rect(lx + 3, baseY - 17, w - 6, 11, GROUNDS, null, 0, 2);
    }
    if (opts.drip) {
      s += dot(cx, baseY + 8, 3, COFFEE_MID) + dot(cx, baseY + 18, 2.5, COFFEE_MID);
    }
    return s;
  }

  /** Blue wavy steam curve going up from (x, y). */
  function steam(x, y, h) {
    var top = y - h;
    return path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x - 6) + ',' + r1(y - h * 0.28) + ' ' + r1(x) + ',' + r1(y - h * 0.5) +
      ' Q' + r1(x + 6) + ',' + r1(y - h * 0.72) + ' ' + r1(x) + ',' + r1(top), SURF, 2.4, ' stroke-linecap="round"');
  }

  /** Rounded glass jar with dark-blue lid and instant coffee granules inside. */
  function jar(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var s = rect(lx, ty + 14, w, h - 14, '#ffffff', LINE, 2.2, 10) +
      rect(lx + 4, ty + 4, w - 8, 12, JAR_LID, INK, 1.8, 4);
    if (!opts.empty) {
      var gh = (h - 22) * 0.58;
      s += rect(lx + 4, baseY - gh - 4, w - 8, gh, '#f5d0a9', null, 0, 6);
      s += granule(cx - w * 0.18, baseY - gh * 0.55, 5.5) +
        granule(cx + w * 0.16, baseY - gh * 0.45, 5.5) +
        granule(cx, baseY - gh * 0.25, 5);
    }
    return s;
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..184], y in [18..164]): shows ONLY the change */
  function speedCasePic(kind) {
    if (kind === 'swapColor') {
      return cup(54, 146, 54, 72, { liq: 'coffee', shell: '#ffffff' }) +
        path('M88,110 H112 M105,104 L112,110 L105,116', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
        cup(148, 146, 54, 72, { liq: 'coffee', shell: '#bfdbfe' });
    }
    if (kind === 'bigLump') {
      return cup(102, 150, 74, 86, { liq: 'water', lump: true, steam: true });
    }
    if (kind === 'pressedTab') {
      return cup(102, 150, 74, 86, { liq: 'water', tablet: true, steam: true });
    }
    if (kind === 'stir') {
      return cup(102, 150, 74, 86, { liq: 'coffee', granules: true, spoon: true });
    }
    if (kind === 'crush') {
      return cup(102, 150, 74, 86, { liq: 'water', fine: true, steam: true });
    }
    /* coaster */
    return cup(54, 142, 52, 68, { liq: 'coffee', coaster: '#fca5a5' }) +
      path('M88,108 H112 M105,102 L112,108 L105,114', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
      cup(148, 142, 52, 68, { liq: 'coffee', coaster: '#93c5fd' });
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'solute') {
      return granule(cx - 4, cy + 2, 5.5) + granule(cx + 6, cy - 3, 5);
    }
    if (kind === 'solvent') {
      return path('M' + cx + ',' + (cy - 11) + ' Q' + (cx + 10) + ',' + (cy + 2) + ' ' + cx + ',' + (cy + 11) +
        ' Q' + (cx - 10) + ',' + (cy + 2) + ' ' + cx + ',' + (cy - 11), SURF, 2) +
        dot(cx, cy + 3, 5, WATER);
    }
    /* insol */
    return rect(cx - 10, cy - 4, 20, 12, PHIN, LINE, 1.4, 2) +
      dot(cx - 4, cy + 2, 2.5, GROUNDS) + dot(cx + 3, cy + 3, 2.5, GROUNDS) + dot(cx, cy - 1, 2.2, GROUNDS);
  }

  /* ---------- Game 1: Faster or slower to dissolve? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var SPEED_OPTS = [
    q('Tan chậm hơn', 'Slower'),
    q('Gần như vẫn thế', 'Nearly the same'),
    q('Tan mau hơn', 'Faster')
  ];
  var SPEED_SHORT = [
    q('Chậm hơn', 'Slower'),
    q('Vẫn thế', 'Same'),
    q('Mau hơn', 'Faster')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'speed', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SPEED_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SPEED_CASES = [
    s1Case('d1', 'swapColor', 'Đổi màu li', 'Swap cup', 1,
      q('Giả sử đổi li trắng sang li xanh cùng cỡ, vẫn dùng 2 g hạt và 150 mL nước ấm không khuấy. Bột tan nhanh hay chậm hơn?',
        'Suppose you swap a white cup for a blue cup of the same size, keeping 2 g granules and 150 mL warm water unstirred. Does it dissolve faster or slower?'),
      q('Màu vỏ li không làm đổi mặt tiếp xúc giữa hạt và nước, nên bột tan gần như vẫn thế.',
        'Cup colour does not change contact between granules and water, so it dissolves at nearly the same speed.')),
    s1Case('d2', 'bigLump', 'Vón cục to', 'Big lump', 0,
      q('Giả sử 2 g hạt cà phê hoà tan bị ẩm nên dính chặt thành một cục to rồi thả vào li mẫu. Bột tan nhanh hay chậm hơn?',
        'Suppose the 2 g instant granules stick into one big lump before entering the sample cup. Does it dissolve faster or slower?'),
      q('Cục to có phần mặt tiếp xúc với nước ít hơn nhiều hạt rời, nên nước thấm vào lâu hơn và bột tan chậm hơn.',
        'One big lump exposes less surface to water than loose granules, so water reaches inside slower and it dissolves slower.')),
    s1Case('d3', 'pressedTab', 'Nén viên đặc', 'Dense tablet', 0,
      q('Giả sử ép chặt 2 g hạt cà phê hoà tan thành một viên đặc cứng rồi thả vào li mẫu. Bột tan nhanh hay chậm hơn?',
        'Suppose you press the 2 g instant granules into one tight, dense tablet in the sample cup. Does it dissolve faster or slower?'),
      q('Viên nén đặc ít khe hở để nước len vào, mặt tiếp xúc nhỏ lại nên tan chậm hơn nhiều so với hạt rời.',
        'A dense tablet leaves few openings for water and less contact surface, so it dissolves much slower than loose granules.')),
    s1Case('d4', 'stir', 'Khuấy đều', 'Stir evenly', 2,
      q('Giả sử người lớn khuấy đều li mẫu ngay khi vừa thả 2 g hạt cà phê hoà tan vào nước ấm. Bột tan nhanh hay chậm hơn?',
        'Suppose an adult stirs the sample cup evenly right after adding the 2 g granules to warm water. Does it dissolve faster or slower?'),
      q('Khuấy đều đưa lớp nước mới liên tục chạm vào mặt hạt và tách chất tan ra xung quanh, giúp bột tan mau hơn.',
        'Stirring keeps fresh water touching the granule surface and moves dissolved solute away, so it dissolves faster.')),
    s1Case('d5', 'crush', 'Nghiền nhỏ', 'Crush smaller', 2,
      q('Giả sử nghiền 2 g hạt cà phê hoà tan thành nhiều mảnh nhỏ hơn rồi thả vào li mẫu. Bột tan nhanh hay chậm hơn?',
        'Suppose you crush the 2 g instant granules into smaller bits before dropping them into the sample cup. Does it dissolve faster or slower?'),
      q('Nghiền nhỏ tăng tổng diện tích mặt hạt chạm nước nên nước hoà tan chất tan vào nhanh hơn.',
        'Crushing into smaller bits increases the total surface touching water, so the granules dissolve faster.')),
    s1Case('d6', 'coaster', 'Đổi đế lót', 'Swap coaster', 1,
      q('Giả sử đặt li mẫu lên miếng lót khác màu trên bàn, còn hạt và nước ấm bên trong giữ nguyên. Bột tan nhanh hay chậm hơn?',
        'Suppose you place the sample cup on a different coaster while keeping the granules and warm water inside unchanged. Does it dissolve faster or slower?'),
      q('Miếng lót dưới đáy li không tác động đến hạt hay nước bên trong, nên tốc độ tan gần như vẫn thế.',
        'The coaster under the cup does not change the granules or water inside, so dissolving speed stays nearly the same.'))
  ];

  /* ---------- Game 2: Which part is it? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var PART_ROWS = [
    ['solute', 'Chất tan', 'Solute'],
    ['solvent', 'Dung môi', 'Solvent'],
    ['insol', 'Phần không tan', 'Insoluble part']
  ];
  function s2Case(id, answer, ask, why) {
    return { id: id, game: 'part', rows: PART_ROWS, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var PARTS = [
    s2Case('p1', 0,
      q('Phần làm nước trong li có màu nâu và vị đắng là phần nào?',
        'Which part gives the water in the cup its brown colour and bitter taste?'),
      q('Phần hoà vào nước tạo màu nâu và vị đắng chính là chất tan của cà phê.',
        'The part that dissolves into water to give brown colour and bitter taste is the coffee solute.')),
    s2Case('p2', 2,
      q('Phần bã đen nằm lại trên phin sau khi nước đã chảy hết xuống li là phần nào?',
        'Which part stays behind as dark grounds in the phin filter after the water drains?'),
      q('Bã còn lại trên phin không hoà vào nước được nên đó là phần không tan.',
        'Grounds left in the phin cannot dissolve in water, so they are the insoluble part.')),
    s2Case('p3', 2,
      q('Phần vẫn nằm nguyên trong phin dù người lớn có rót thêm nước nóng là phần nào?',
        'Which part stays intact in the phin even if an adult pours in more hot water?'),
      q('Dù rót thêm nước nóng, phần không tan vẫn không hoà vào nước mà nằm nguyên trong phin.',
        'Even with more hot water poured in, the insoluble part does not dissolve and stays in the phin.')),
    s2Case('p4', 1,
      q('Nước nóng được người lớn rót vào phin để hoà tan các chất trong bột cà phê là phần nào?',
        'Which part is the hot water an adult pours into the phin to dissolve substances from coffee grounds?'),
      q('Nước nóng làm nhiệm vụ hoà tan chất tan từ bột cà phê nên nước là dung môi.',
        'Hot water dissolves the soluble substances from the grounds, so water is the solvent.')),
    s2Case('p5', 1,
      q('Phần bay hơi mất khi nhà máy làm khô dung dịch cà phê thành hạt rời là phần nào?',
        'Which part evaporates away when the factory dries coffee solution into loose granules?'),
      q('Khi sấy khô dung dịch, nước — tức dung môi — bay hơi đi, để lại chất tan khô.',
        'During drying, water — the solvent — evaporates away, leaving dry solute behind.')),
    s2Case('p6', 0,
      q('Phần còn lại thành hạt khô nâu cam đóng trong hũ cà phê hoà tan là phần nào?',
        'Which part remains as dry orange-brown granules sealed inside the instant coffee jar?'),
      q('Hạt khô trong hũ chính là phần chất tan đã tách khỏi bã và làm bay hơi nước.',
        'The dry granules in the jar are the coffee solute left after filtering grounds and removing water.'))
  ];

  var GAMES = [
    {
      id: 'speed', task: 'c8dd-t1',
      name: q('Tan mau hay tan chậm?', 'Faster or slower to dissolve?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với li mẫu gồm 2 g hạt cà phê hoà tan cỡ vừa trong 150 mL nước ấm không khuấy.',
        'All cases are made up, changing one thing from a sample cup of 2 g medium instant coffee granules in 150 mL warm water, unstirred.'),
      cases: SPEED_CASES
    },
    {
      id: 'part', task: 'c8dd-t2',
      name: q('Nó là phần nào?', 'Which part is it?'),
      rule: q('Đọc từng mô tả trong quá trình pha cà phê rồi chọn đúng vai trò: A Chất tan, B Dung môi hay C Phần không tan.',
        'Read each description from coffee brewing and pick its role: A Solute, B Solvent, or C Insoluble part.'),
      cases: PARTS
    }
  ];

  var NEED = 4;

  function drawSpeed(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += speedCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'slow' : c.answer === 1 ? 'same' : 'fast';
      var barW = c.answer === 0 ? 34 : c.answer === 1 ? 86 : 140;
      var barCol = c.answer === 0 ? RED : c.answer === 1 ? SLATE : GREEN;
      var liqKind = c.answer === 0 ? 'paleCoffee' : c.answer === 1 ? 'coffee' : 'darkCoffee';
      s += '<g class="found" data-state="' + st + '">';
      s += cup(300, 106, 60, 72, { liq: liqKind, level: 0.66 });
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="spd-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Tốc độ tan?', 'Speed?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SPEED_SHORT[c.answer];
      var rCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawPart(c, done) {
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

  function draw(c, done) { return c.game === 'speed' ? drawSpeed(c, done) : drawPart(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-instant-coffee-w', '.c8dd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8dd .wk-seg{flex-wrap:wrap}.c8dd .wk-seg button{min-height:46px;min-width:48px}.c8dd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8dd'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'speed' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SPEED_CASES: SPEED_CASES, PARTS: PARTS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      cup: cup, granule: granule, phin: phin, steam: steam, jar: jar,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-instant-coffee/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
