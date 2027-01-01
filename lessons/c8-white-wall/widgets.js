/* Widget: c8-white-wall/lab — Phòng thử tường gạch nổi bột trắng / Brick efflorescence lab
 * Hai trò đoán trước (mỗi trò 6 ca × 3 lựa chọn, cần 4 câu đúng ngay lần đầu):
 * 1) "Tường nổi trắng nhiều hay ít?" (mẫu giả sử: sau 1 tuần nắng cạo được 10 g bột trắng): dãy đúng [1, 0, 0, 2, 2, 1]
 * 2) "Thứ nào lo việc này?" (A nước, B muối tan, C lỗ nhỏ trong gạch): dãy đúng [0, 2, 2, 1, 1, 0]
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    BRICK = '#ea580c', BRICK_S = '#9a3412', MORTAR = '#cbd5e1',
    PORE = '#7c2d12', WATER = '#3b82f6', VAPOR = '#38bdf8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|tuần|ngày|viên|lần|lượt|câu|phút)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|weeks?|days?|bricks?|times?|trials?|cases?|min)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* ===== Shared SVG primitives ===== */
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') +
      '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'none') +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }
  function brickWall(x, y, cols, rows, bw, bh) {
    var s = rect(x, y, cols * bw, rows * bh, MORTAR, SLATE, 1.5, 4);
    for (var r = 0; r < rows; r++) {
      var off = (r % 2) ? Math.round(bw * 0.4) : 0;
      for (var c = 0; c < cols; c++) {
        var bx = x + c * bw + 2;
        var w = bw - 4;
        if (off && c === 0) {
          s += rect(bx, y + r * bh + 2, off - 3, bh - 4, BRICK, BRICK_S, 1.2, 2);
          s += rect(bx + off, y + r * bh + 2, w - off, bh - 4, BRICK, BRICK_S, 1.2, 2);
        } else {
          s += rect(bx, y + r * bh + 2, w, bh - 4, BRICK, BRICK_S, 1.2, 2);
        }
      }
    }
    return s;
  }
  function pores(pts) {
    return pts.map(function (p) { return circle(p[0], p[1], 2.2, PORE); }).join('');
  }
  function saltDots(pts) {
    return pts.map(function (p) { return circle(p[0], p[1], 3.2, '#ffffff', BLUE, 1.4); }).join('');
  }
  function powderPatch(x, y, w, h) {
    return rect(x, y, w, h, '#ffffff', SLATE, 1.6, 8);
  }
  function waterDrop(cx, cy) {
    return path('M' + cx + ',' + (cy - 7) + ' Q' + (cx + 6) + ',' + (cy + 2) + ' ' + cx + ',' + (cy + 6) +
      ' Q' + (cx - 6) + ',' + (cy + 2) + ' ' + cx + ',' + (cy - 7) + ' Z', BLUE, 1.4, WATER);
  }
  function vaporWaves(x, y, n) {
    var s = '';
    for (var i = 0; i < (n || 3); i++) {
      var xi = x + i * 16;
      s += path('M' + xi + ',' + (y + 18) + ' Q' + (xi - 4) + ',' + (y + 12) + ' ' + xi + ',' + (y + 8) +
        ' Q' + (xi + 4) + ',' + (y + 4) + ' ' + xi + ',' + y, VAPOR, 2.2);
    }
    return s;
  }

  var DRAW = {
    path: path, rect: rect, circle: circle, brickWall: brickWall,
    pores: pores, saltDots: saltDots, powderPatch: powderPatch,
    waterDrop: waterDrop, vaporWaves: vaporWaves
  };

  /* ===== Data for Game 1 (amount) and Game 2 (part) ===== */
  var AMT_PICKS = [
    q('Ít hơn 10 g', 'Less than 10 g'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 10 g', 'More than 10 g')
  ];
  var AMT_CASES = [
    {
      name: q('Đổi màu cổng rào', 'Paint yard gate'),
      ans: 1,
      note: q('Đổi màu cổng rào không đổi lượng nước hay muối trong gạch; giả sử vẫn nổi chừng 10 g.',
        'Painting the gate does not change water or salt in the bricks; supposed powder stays around 10 g.'),
      shortVi: 'vẫn ~10 g', shortEn: 'still ~10 g', color: AMBER,
      kind: 'gate'
    },
    {
      name: q('Có mái che mưa', 'Add rain awning'),
      ans: 0,
      note: q('Mái che chặn nước mưa tạt vô gạch nên ít muối bị kéo ra; giả sử chỉ còn chừng 3 g.',
        'An awning blocks rain from soaking bricks so less salt moves out; supposed powder drops to ~3 g.'),
      shortVi: 'còn ~3 g', shortEn: 'drops ~3 g', color: GREEN,
      kind: 'roof'
    },
    {
      name: q('Gạch ít muối tan', 'Low-salt bricks'),
      ans: 0,
      note: q('Gạch chứa ít muối tan hơn nên nước bay hơi để lại ít bột hơn; giả sử còn chừng 5 g.',
        'Bricks with less soluble salt leave less residue after drying; supposed powder drops to ~5 g.'),
      shortVi: 'còn ~5 g', shortEn: 'drops ~5 g', color: GREEN,
      kind: 'lowSalt'
    },
    {
      name: q('Mưa thêm 1 tuần', 'Rain 1 extra week'),
      ans: 2,
      note: q('Mưa tạt lâu hơn giúp nước ngấm sâu hoà tan nhiều muối hơn; giả sử nổi tới chừng 17 g.',
        'Longer rain soaks deeper and dissolves more salt; supposed powder rises to around 17 g.'),
      shortVi: 'tới ~17 g', shortEn: 'rises ~17 g', color: RED,
      kind: 'moreRain'
    },
    {
      name: q('Gạch nhiều muối', 'High-salt bricks'),
      ans: 2,
      note: q('Gạch có sẵn nhiều muối tan hơn nên nước kéo ra nhiều bột trắng hơn; giả sử tới 19 g.',
        'Bricks with extra soluble salt send more white crust to the surface; supposed powder hits ~19 g.'),
      shortVi: 'tới ~19 g', shortEn: 'rises ~19 g', color: RED,
      kind: 'highSalt'
    },
    {
      name: q('Treo lịch trong nhà', 'Hang indoor chart'),
      ans: 1,
      note: q('Treo tờ lịch trong nhà không đổi nước mưa hay muối trong tường; giả sử vẫn chừng 10 g.',
        'Hanging a calendar indoors does not alter rain or brick salt; supposed powder stays around 10 g.'),
      shortVi: 'vẫn ~10 g', shortEn: 'still ~10 g', color: AMBER,
      kind: 'chart'
    }
  ];

  var PART_PICKS = [
    q('A: Nước', 'A: Water'),
    q('B: Muối tan', 'B: Soluble salt'),
    q('C: Lỗ nhỏ gạch', 'C: Brick pores')
  ];
  var PART_CASES = [
    {
      name: q('Hoà tan chở đi', 'Dissolve & carry'),
      ans: 0,
      note: q('Nước là dung môi hoà tan muối trong gạch rồi chở dung dịch đi ra mặt ngoài.',
        'Water is the solvent that dissolves brick salt and carries the solution outward.'),
      shortVi: 'nước', shortEn: 'water', hl: 'water'
    },
    {
      name: q('Đường nước thấm', 'Paths for seeping'),
      ans: 2,
      note: q('Các lỗ nhỏ li ti nối nhau trong viên gạch tạo đường cho nước muối thấm ra mặt tường.',
        'Tiny connected pores inside bricks form pathways for salt water to seep out.'),
      shortVi: 'lỗ nhỏ', shortEn: 'tiny pores', hl: 'pore'
    },
    {
      name: q('Giúp gạch hút nước', 'Let brick soak up'),
      ans: 2,
      note: q('Nhờ có vô số lỗ nhỏ li ti mà viên gạch hút được nước mưa ngấm sâu vô trong.',
        'Countless tiny pores allow bricks to soak rainwater deep inside.'),
      shortVi: 'lỗ nhỏ', shortEn: 'tiny pores', hl: 'pore'
    },
    {
      name: q('Chất tan dung dịch', 'Solute in solution'),
      ans: 1,
      note: q('Muối tan sẵn trong gạch và vữa đóng vai trò chất tan khi gặp nước mưa.',
        'Soluble salts inside bricks and mortar act as the solute in rainwater.'),
      shortVi: 'muối tan', shortEn: 'salt', hl: 'salt'
    },
    {
      name: q('Ở lại thành bột', 'Stays as powder'),
      ans: 1,
      note: q('Khi nước bay hơi hết ở mặt tường, muối tan ở lại và kết tinh thành lớp bột trắng.',
        'Once water evaporates at the surface, soluble salt stays behind as white powder.'),
      shortVi: 'muối tan', shortEn: 'salt', hl: 'salt'
    },
    {
      name: q('Bay đi khi nắng', 'Evaporates in sun'),
      ans: 0,
      note: q('Gặp nắng và gió, chỉ có nước bay hơi vô không khí, bỏ lại chất tan trên gạch.',
        'In sun and breeze, only water evaporates into the air, leaving salt on the brick.'),
      shortVi: 'nước', shortEn: 'water', hl: 'water'
    }
  ];

  function drawState(mode, idx, revealed) {
    var list = mode === 'amt' ? AMT_CASES : PART_CASES;
    var c = list[idx];
    var left = rect(14, 14, 180, 140, '#f8fafc', SLATE, 2, 10) +
      brickWall(40, 62, 3, 3, 42, 24) +
      pores([[54, 72], [96, 98], [136, 76], [78, 122], [122, 120]]);

    if (mode === 'amt') {
      if (c.kind === 'roof') left += path('M28,54 L104,34 L180,54', LINE, 4);
      if (c.kind === 'moreRain') left += waterDrop(60, 36) + waterDrop(102, 34) + waterDrop(144, 38);
      if (c.kind === 'highSalt') left += saltDots([[62, 74], [88, 98], [116, 76], [142, 100], [98, 122]]);
      if (c.kind === 'lowSalt') left += saltDots([[100, 96]]);
      if (c.kind === 'gate') left += rect(22, 76, 12, 54, '#22c55e', GREEN, 1.5, 2);
      if (c.kind === 'chart') left += rect(170, 26, 16, 22, '#ffffff', AMBER, 1.5, 2);
    } else {
      left += waterDrop(64, 38) + saltDots([[82, 98], [124, 98]]) + vaporWaves(112, 26, 2);
    }

    var right = '';
    if (!revealed) {
      right = rect(206, 14, 180, 140, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
        same(296, 96, '?', RED, 40);
    } else if (mode === 'amt') {
      right = rect(206, 22, 174, 62, '#f0fdf4', c.color, 2, 10) +
        lab(293, 44, c.shortVi, c.shortEn, c.color, 22) +
        lab(293, 114, 'lượng giả sử', 'supposed mass', INK, 22);
    } else {
      right = rect(206, 22, 174, 62, '#eff6ff', BLUE, 2, 10) +
        lab(293, 44, c.shortVi, c.shortEn, BLUE, 22) +
        lab(293, 114, 'đúng vai trò', 'right role', GREEN, 22);
    }

    var cap = lab(200, 182, c.name.vi, c.name.en, INK, 22);
    return card(left + right + cap, 220);
  }

  var MODEL = {
    need: 4,
    amtCases: AMT_CASES,
    partCases: PART_CASES,
    drawState: drawState,
    draw: DRAW
  };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 'amt', idx = 0;
    var lock = { amt: {}, part: {} };
    var hits = { amt: 0, part: 0 };
    var done = { amt: false, part: false };
    var shown = { amt: {}, part: {} };
    var good = { amt: {}, part: {} };
    var msg = q('Chọn một tình huống, đoán trước rồi mới xem kết quả.', 'Pick a case, guess first, then see the result.');

    function stuck() {
      return !done[mode] && Object.keys(lock[mode]).length >= 6;
    }

    /* Every case used but too few hits: open the missed ones again. */
    function reopen() {
      if (!stuck()) return;
      Object.keys(lock[mode]).forEach(function (i) {
        if (!good[mode][i]) { delete lock[mode][i]; delete shown[mode][i]; }
      });
    }

    function render() {
      clear(container);
      var isA = mode === 'amt';
      var list = isA ? AMT_CASES : PART_CASES;
      var picks = isA ? AMT_PICKS : PART_PICKS;
      var k = String(idx);

      var modeBar = h('div.wk-seg', { 'data-role': 'mode' }, [
        h('button', {
          type: 'button', 'data-mode': 'amt', 'data-value': '0',
          'aria-pressed': isA ? 'true' : 'false',
          onclick: function () { mode = 'amt'; idx = 0; render(); }
        }, bi(q('1. Nổi trắng nhiều hay ít? (' + hits.amt + '/4)', '1. More or less salt? (' + hits.amt + '/4)'))),
        h('button', {
          type: 'button', 'data-mode': 'part', 'data-value': '1',
          'aria-pressed': !isA ? 'true' : 'false',
          onclick: function () { mode = 'part'; idx = 0; render(); }
        }, bi(q('2. Thứ nào lo việc này? (' + hits.part + '/4)', '2. Which one does this? (' + hits.part + '/4)')))
      ]);

      var caseBar = h('div.wk-seg', { 'data-role': 'case' }, list.map(function (c, i) {
        return h('button', {
          type: 'button', 'data-case': String(i), 'data-value': String(i),
          'aria-pressed': i === idx ? 'true' : 'false',
          onclick: function () {
            idx = i;
            reopen();
            msg = q('Đoán trước rồi chọn một phương án bên dưới.', 'Guess first, then pick one option below.');
            render();
          }
        }, bi(c.name));
      }));

      var pic = h('div', { 'data-role': 'picture' });
      pic.innerHTML = drawState(mode, idx, !!shown[mode][k]);

      var pickBar = h('div.wk-seg', { 'data-role': 'pick' }, picks.map(function (p, i) {
        return h('button', {
          type: 'button', 'data-pick': String(i), 'data-value': String(i),
          onclick: function () {
            var c = list[idx];
            var first = !lock[mode][k];
            lock[mode][k] = true;
            shown[mode][k] = true;
            if (i === c.ans) {
              if (first) { hits[mode] += 1; good[mode][k] = true; }
              msg = q(c.note.vi + ' (' + hits[mode] + '/4)', c.note.en + ' (' + hits[mode] + '/4)');
              if (hits[mode] >= MODEL.need && !done[mode]) {
                done[mode] = true;
                if (ctx && ctx.done) ctx.done(isA ? 'c8tu-t1' : 'c8tu-t2');
              }
            } else {
              msg = q('Chưa trùng kết quả: ' + c.note.vi + ' (' + hits[mode] + '/4)',
                'Not quite: ' + c.note.en + ' (' + hits[mode] + '/4)');
            }
            if (stuck()) msg = q(msg.vi + ' Bấm một câu để đoán lại các câu chưa trúng.', msg.en + ' Tap a case to retry the ones you missed.');
            render();
          }
        }, bi(p));
      }));

      var msgEl = h('div.wk-msg', { 'data-role': 'msg' }, bi(msg));
      container.appendChild(modeBar);
      container.appendChild(caseBar);
      container.appendChild(pic);
      container.appendChild(pickBar);
      container.appendChild(msgEl);
    }

    render();
  }

  mount.model = MODEL;
  KL.registerWidget('c8-white-wall/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
