/* Widget: p8-hovercraft/lab — Phòng thử tàu đệm khí / Hovercraft lab
 * Hai trò đoán trước (mỗi trò 6 ca × 3 lựa chọn, cần 4 câu đúng ngay lần đầu):
 * 1) "Tàu nhấc cao hay thấp?" (mẫu giả sử: khe hở dưới mép váy 10 cm): dãy đúng [1, 0, 0, 2, 2, 1]
 * 2) "Phần nào lo việc này?" (A quạt nâng, B tấm váy, C chân vịt gió): dãy đúng [0, 2, 2, 1, 1, 0]
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    HULL = '#f97316', HULL_S = '#c2410c', SKIRT = '#334155', AIR = '#7dd3fc',
    MUD = '#92400e', WATER = '#3b82f6';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|kPa|Pa|kg|tấn|lần|lượt|câu|phút|m)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m²|kPa|Pa|kg|tonnes?|times?|trials?|cases?|min|m)(?![a-z²³])/g, '$1\u00a0$2');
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
  function fan(cx, cy, r, color) {
    var c = color || LINE;
    return circle(cx, cy, r, '#ffffff', c, 2) +
      path('M' + (cx - r + 3) + ',' + cy + ' L' + (cx + r - 3) + ',' + cy +
        ' M' + cx + ',' + (cy - r + 3) + ' L' + cx + ',' + (cy + r - 3), c, 2) +
      circle(cx, cy, 3, c);
  }
  function airDots(pts) {
    return pts.map(function (p) {
      return circle(p[0], p[1], 3.2, AIR, '#0284c7', 1);
    }).join('');
  }
  function groundStrip(x, y, w, h, kind) {
    var fill = kind === 'water' ? WATER : (kind === 'mud' ? MUD : '#cbd5e1');
    return rect(x, y, w, h, fill, 'none', 0, 4);
  }
  function hovercraft(x, y, w, opts) {
    opts = opts || {};
    var hullColor = opts.hullColor || HULL;
    var hullStroke = opts.hullStroke || HULL_S;
    var skirtH = opts.skirtH || 14;
    var hullH = 18;
    var cabW = Math.round(w * 0.42);
    var cabH = 18;
    var s = '';
    /* Skirt (dark grey inflated rim) */
    s += rect(x + 2, y + hullH - 2, w - 4, skirtH, SKIRT, INK, 1.8, 7);
    if (opts.tear) {
      s += path('M' + (x + Math.round(w * 0.65)) + ',' + (y + hullH) + ' L' + (x + Math.round(w * 0.72)) + ',' + (y + hullH + skirtH - 2) +
        ' L' + (x + Math.round(w * 0.78)) + ',' + (y + hullH + 2), RED, 2.5, '#fef2f2');
    }
    /* Hull (flat orange body) */
    s += rect(x, y, w, hullH, hullColor, hullStroke, 2, 6);
    /* White cabin */
    s += rect(x + Math.round(w * 0.24), y - cabH + 2, cabW, cabH, '#ffffff', '#475569', 1.8, 5);
    /* Lift fan in middle */
    if (!opts.noLiftFan) {
      s += fan(x + Math.round(w * 0.50), y + 9, 7, opts.hlLift ? BLUE : LINE);
    }
    /* Air propeller at rear (left) */
    if (!opts.noProp) {
      s += fan(x + 12, y - 10, 9, opts.hlProp ? BLUE : LINE);
    }
    /* Highlight skirt if requested */
    if (opts.hlSkirt) {
      s += rect(x, y + hullH - 4, w, skirtH + 4, 'none', BLUE, 2.6, 8);
    }
    /* Flag on roof if requested */
    if (opts.flag) {
      s += path('M' + (x + Math.round(w * 0.45)) + ',' + (y - cabH + 2) + ' V' + (y - cabH - 14), LINE, 2) +
        path('M' + (x + Math.round(w * 0.45)) + ',' + (y - cabH - 14) + ' L' + (x + Math.round(w * 0.45) + 14) + ',' + (y - cabH - 9) +
          ' L' + (x + Math.round(w * 0.45)) + ',' + (y - cabH - 4) + ' Z', opts.flag, 1.4, opts.flag);
    }
    /* Extra cargo boxes if requested */
    if (opts.cargo) {
      s += rect(x + Math.round(w * 0.68), y - 12, 16, 12, '#78350f', INK, 1.4, 2) +
        rect(x + Math.round(w * 0.68) + 4, y - 22, 12, 10, '#a16207', INK, 1.4, 2);
    }
    return s;
  }

  var DRAW = {
    path: path, rect: rect, circle: circle, fan: fan, airDots: airDots,
    groundStrip: groundStrip, hovercraft: hovercraft
  };

  /* ===== Data for Game 1 (height) and Game 2 (part) ===== */
  var HEIGHT_PICKS = [
    q('Thấp hơn 10 cm', 'Lower than 10 cm'),
    q('Gần như vẫn thế', 'About the same'),
    q('Cao hơn 10 cm', 'Higher than 10 cm')
  ];
  var HEIGHT_CASES = [
    {
      name: q('Sơn màu khác', 'New paint'),
      ans: 1, gap: '10',
      note: q('Đổi màu sơn không đổi trọng lượng hay lực nâng; khe hở giả sử vẫn khoảng 10 cm.',
        'New paint does not change weight or lift; the supposed gap stays around 10 cm.'),
      shortVi: 'vẫn ~10 cm', shortEn: 'still ~10 cm', badgeColor: AMBER,
      opts: { hullColor: '#f59e0b', hullStroke: '#b45309' }, craftY: 70
    },
    {
      name: q('Chở thêm hàng', 'Add cargo'),
      ans: 0, gap: '6',
      note: q('Thêm hàng làm trọng lượng tăng trong khi quạt giữ nguyên; khe hở giả sử tụt còn 6 cm.',
        'Extra cargo raises weight while the fan stays the same; the supposed gap drops to 6 cm.'),
      shortVi: 'tụt ~6 cm', shortEn: 'drops ~6 cm', badgeColor: RED,
      opts: { cargo: true }, craftY: 84
    },
    {
      name: q('Quạt quay chậm', 'Slower fan'),
      ans: 0, gap: '7',
      note: q('Quạt nâng quay chậm dồn ít khí hơn, áp suất dưới gầm giảm; khe hở giả sử còn 7 cm.',
        'A slower lift fan pushes less air, lowering cushion pressure; the supposed gap drops to 7 cm.'),
      shortVi: 'còn ~7 cm', shortEn: 'drops ~7 cm', badgeColor: RED,
      opts: { slowFan: true }, craftY: 82
    },
    {
      name: q('Khách xuống hết', 'All exit'),
      ans: 2, gap: '14',
      note: q('Tàu nhẹ đi hẳn trong khi quạt giữ nguyên; khe hở giả sử nhấc lên khoảng 14 cm.',
        'The craft becomes much lighter while the fan stays steady; the supposed gap rises to 14 cm.'),
      shortVi: 'lên ~14 cm', shortEn: 'rises ~14 cm', badgeColor: GREEN,
      opts: { light: true }, craftY: 54
    },
    {
      name: q('Quạt quay nhanh', 'Faster fan'),
      ans: 2, gap: '15',
      note: q('Quạt nâng quay nhanh dồn nhiều khí hơn, lực nâng tăng; khe hở giả sử lên 15 cm.',
        'A faster lift fan pushes more air, raising lift; the supposed gap climbs to 15 cm.'),
      shortVi: 'lên ~15 cm', shortEn: 'rises ~15 cm', badgeColor: GREEN,
      opts: { fastFan: true }, craftY: 52
    },
    {
      name: q('Đổi lá cờ nóc', 'Swap flag'),
      ans: 1, gap: '10',
      note: q('Lá cờ nhỏ trên nóc không đổi đáng kể trọng lượng hay lớp khí; khe hở giả sử vẫn 10 cm.',
        'A tiny roof flag barely changes weight or air cushion; the supposed gap stays 10 cm.'),
      shortVi: 'vẫn ~10 cm', shortEn: 'still ~10 cm', badgeColor: AMBER,
      opts: { flag: '#16a34a' }, craftY: 70
    }
  ];

  var PART_PICKS = [
    q('A: Quạt nâng', 'A: Lift fan'),
    q('B: Tấm váy', 'B: Skirt'),
    q('C: Chân vịt gió', 'C: Air propeller')
  ];
  var PART_CASES = [
    {
      name: q('Dồn khí xuống gầm', 'Push air down'),
      ans: 0,
      note: q('Quạt nâng hút không khí phía trên rồi dồn mạnh xuống khoang dưới gầm tàu.',
        'The lift fan draws air from above and pushes it into the chamber beneath the hull.'),
      shortVi: 'quạt nâng', shortEn: 'lift fan', hl: 'lift'
    },
    {
      name: q('Đẩy tàu đi tới', 'Push craft forward'),
      ans: 2,
      note: q('Khi thân tàu đã nhấc lên, chân vịt gió ở đuôi tạo lực đẩy đưa tàu lướt tới.',
        'Once the hull rises, the rear air propeller pushes the craft forward.'),
      shortVi: 'chân vịt', shortEn: 'propeller', hl: 'prop'
    },
    {
      name: q('Thổi gió về đuôi', 'Blow air backward'),
      ans: 2,
      note: q('Chân vịt gió ở đuôi quay để thổi luồng gió mạnh về phía sau thân tàu.',
        'The rear air propeller spins to blow a strong stream of air backward.'),
      shortVi: 'chân vịt', shortEn: 'propeller', hl: 'prop'
    },
    {
      name: q('Giữ khí khó thoát', 'Hold air inside'),
      ans: 1,
      note: q('Tấm váy cao su quanh mép gầm giữ lớp khí khỏi thoát ra ngoài quá nhanh.',
        'The rubber skirt around the rim keeps the air cushion from escaping too quickly.'),
      shortVi: 'tấm váy', shortEn: 'skirt', hl: 'skirt'
    },
    {
      name: q('Uốn theo mặt lồi', 'Flex over bumps'),
      ans: 1,
      note: q('Tấm váy mềm nên uốn theo mặt bùn hay gờ nhỏ mà vẫn ôm kín lớp khí dưới gầm.',
        'The flexible skirt bends over bumps and mud while still trapping air underneath.'),
      shortVi: 'tấm váy', shortEn: 'skirt', hl: 'skirt'
    },
    {
      name: q('Ngừng là tàu hạ', 'Stops, craft drops'),
      ans: 0,
      note: q('Quạt nâng ngừng quay thì không còn khí dồn xuống gầm, nên thân tàu hạ xuống.',
        'When the lift fan stops, no air feeds the cushion, so the hull settles down.'),
      shortVi: 'quạt nâng', shortEn: 'lift fan', hl: 'lift'
    }
  ];

  function drawState(mode, idx, revealed) {
    var list = mode === 'height' ? HEIGHT_CASES : PART_CASES;
    var c = list[idx];
    var left = rect(14, 14, 180, 140, '#f8fafc', SLATE, 2, 10);
    if (mode === 'height') {
      left += groundStrip(24, 134, 160, 12, 'mud') +
        hovercraft(40, 70, 128, c.opts) +
        airDots([[68, 118], [104, 118], [140, 118]]);
      if (c.opts.slowFan) {
        left += S.arrow(104, 30, 104, 46, SLATE, 2.5);
      } else if (c.opts.fastFan) {
        left += S.arrow(92, 26, 92, 46, BLUE, 3) + S.arrow(116, 26, 116, 46, BLUE, 3);
      }
    } else {
      var craftOpts = {};
      if (revealed) {
        if (c.hl === 'lift') craftOpts.hlLift = true;
        if (c.hl === 'skirt') craftOpts.hlSkirt = true;
        if (c.hl === 'prop') craftOpts.hlProp = true;
      }
      left += groundStrip(24, 134, 160, 12, 'water') +
        hovercraft(40, 72, 128, craftOpts) +
        airDots([[68, 118], [104, 118], [140, 118]]);
    }

    var right = '';
    if (!revealed) {
      right = rect(206, 14, 180, 140, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
        same(296, 96, '?', RED, 40);
    } else if (mode === 'height') {
      right = rect(206, 22, 174, 62, '#f0fdf4', c.badgeColor, 2, 10) +
        lab(293, 44, c.shortVi, c.shortEn, c.badgeColor, 22) +
        lab(293, 114, 'khe hở giả sử', 'supposed gap', INK, 22);
    } else {
      right = rect(206, 22, 174, 62, '#eff6ff', BLUE, 2, 10) +
        lab(293, 44, c.shortVi, c.shortEn, BLUE, 22) +
        lab(293, 114, 'đúng bộ phận', 'right part', GREEN, 22);
    }

    var cap = lab(200, 182, c.name.vi, c.name.en, INK, 22);
    return card(left + right + cap, 220);
  }

  var MODEL = {
    need: 4,
    heightCases: HEIGHT_CASES,
    partCases: PART_CASES,
    drawState: drawState,
    draw: DRAW
  };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 'height', idx = 0;
    var lock = { height: {}, part: {} };
    var hits = { height: 0, part: 0 };
    var done = { height: false, part: false };
    var shown = { height: {}, part: {} };
    var good = { height: {}, part: {} };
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
      var isH = mode === 'height';
      var list = isH ? HEIGHT_CASES : PART_CASES;
      var picks = isH ? HEIGHT_PICKS : PART_PICKS;
      var k = String(idx);

      var modeBar = h('div.wk-seg', { 'data-role': 'mode' }, [
        h('button', {
          type: 'button', 'data-mode': 'height', 'data-value': '0',
          'aria-pressed': isH ? 'true' : 'false',
          onclick: function () { mode = 'height'; idx = 0; render(); }
        }, bi(q('1. Tàu nhấc cao hay thấp? (' + hits.height + '/4)', '1. Higher or lower? (' + hits.height + '/4)'))),
        h('button', {
          type: 'button', 'data-mode': 'part', 'data-value': '1',
          'aria-pressed': !isH ? 'true' : 'false',
          onclick: function () { mode = 'part'; idx = 0; render(); }
        }, bi(q('2. Phần nào lo việc này? (' + hits.part + '/4)', '2. Which part? (' + hits.part + '/4)')))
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
                if (ctx && ctx.done) ctx.done(isH ? 'p8ng-t1' : 'p8ng-t2');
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
  KL.registerWidget('p8-hovercraft/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
