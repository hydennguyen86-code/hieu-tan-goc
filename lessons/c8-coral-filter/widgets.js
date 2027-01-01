/* Widget c8-coral-filter/lab: two predict-then-see games about crushed coral and tank pH.
 * All cases use made-up numbers/scenarios for practice.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    WATER = '#dbeafe', CORAL = '#fef3c7', BROWN = '#92400e', FISH = '#ea580c',
    ACID = '#be185d', GREEN = '#15803d', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }

  /* ---------- Reusable drawing primitives ---------- */
  function rect(x, y, w, h, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }

  /* Fish tank (rounded rect, dark grey stroke, light blue water) */
  function tank(x, y, w, h) {
    var wy = y + Math.round(h * 0.2);
    return rect(x, y, w, h, '#f8fafc', LINE, 2.2, 8) +
      rect(x + 2, wy, w - 4, h - (wy - y) - 2, WATER, null, 0, 5) +
      path('M' + (x + 3) + ',' + wy + ' H' + (x + w - 3), '#60a5fa', 1.6);
  }

  /* Filter box (white box with grey border hanging on tank side) */
  function filterBox(x, y, w, h) {
    return rect(x, y, w, h, '#ffffff', SLATE, 1.8, 5) +
      path('M' + (x + w) + ',' + (y + 10) + ' H' + (x + w + 10) + ' V' + (y + 22), SLATE, 2.2);
  }

  /* Crushed coral bits (short curved cream pieces with brown stroke) inside mesh bag */
  function coralBag(x, y, s) {
    s = s || 1;
    var r = Math.round(16 * s);
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-18" y="-14" width="36" height="28" rx="8" fill="#ffffff" fill-opacity="0.7" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3,2"/>' +
      '<path d="M-11,-3 C-8,-9 -2,-8 0,-3 C-2,1 -8,2 -11,-3 Z" fill="' + CORAL + '" stroke="' + BROWN + '" stroke-width="1.3"/>' +
      '<path d="M2,-6 C6,-10 12,-7 11,-1 C8,3 3,1 2,-6 Z" fill="' + CORAL + '" stroke="' + BROWN + '" stroke-width="1.3"/>' +
      '<path d="M-8,6 C-4,2 4,3 7,8 C3,11 -5,11 -8,6 Z" fill="' + CORAL + '" stroke="' + BROWN + '" stroke-width="1.3"/>' +
      '</g>';
  }

  /* Orange fish (oval body + triangle tail) */
  function fish(x, y, s, flip) {
    s = s || 1;
    var sx = flip ? -s : s;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + sx + ',' + s + ')">' +
      '<polygon points="-14,0 -23,-7 -23,7" fill="' + FISH + '" stroke="#9a3412" stroke-width="1.2"/>' +
      '<ellipse cx="0" cy="0" rx="14" ry="8" fill="' + FISH + '" stroke="#9a3412" stroke-width="1.2"/>' +
      '<circle cx="7" cy="-2" r="1.8" fill="#ffffff"/>' +
      '<circle cx="7.6" cy="-2" r="0.9" fill="' + INK + '"/>' +
      '</g>';
  }

  /* Acid drop (deep pink) */
  function acidDrop(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<path d="M0,-10 C5,-2 7,2 7,5 A7,7 0 1,1 -7,5 C-7,2 -5,-2 0,-10 Z" fill="' + ACID + '"/>' +
      '</g>';
  }

  /* CO2 bubble (hollow blue circle) */
  function bubble(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="none" stroke="' + BLUE + '" stroke-width="1.8"/>';
  }

  /* Horizontal pH strip (pink -> white -> blue) with pointer */
  function phScale(x, y, w, val) {
    var seg = Math.round(w / 3);
    var frac = Math.max(0, Math.min(1, (val - 5) / 4));
    var px = Math.round(x + frac * w);
    return rect(x, y, seg, 16, '#f472b6', null, 0, 3) +
      rect(x + seg, y, seg, 16, '#f8fafc', null, 0, 0) +
      rect(x + seg * 2, y, w - seg * 2, 16, '#3b82f6', null, 0, 3) +
      rect(x, y, w, 16, 'none', LINE, 1.4, 3) +
      '<polygon points="' + px + ',' + (y - 2) + ' ' + (px - 5) + ',' + (y - 10) + ' ' + (px + 5) + ',' + (y - 10) + '" fill="' + INK + '"/>';
  }

  /* Inert gravel pebbles */
  function gravel(x, y) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      '<ellipse cx="-16" cy="4" rx="10" ry="6" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="1.4"/>' +
      '<ellipse cx="2" cy="6" rx="11" ry="6.5" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.4"/>' +
      '<ellipse cx="18" cy="3" rx="9" ry="5.5" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="1.4"/>' +
      '</g>';
  }

  /* Crushed shell pieces */
  function shells(x, y) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      '<path d="M-16,4 A12,12 0 0,1 0,-6 L-4,8 Z" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="1.4"/>' +
      '<path d="M2,-4 A10,10 0 0,1 18,4 L6,9 Z" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="1.4"/>' +
      '</g>';
  }

  var DRAW = {
    rect: rect, path: path, dot: dot, tank: tank, filterBox: filterBox,
    coralBag: coralBag, fish: fish, acidDrop: acidDrop, bubble: bubble,
    phScale: phScale, gravel: gravel, shells: shells
  };

  /* ---------- Two games ---------- */
  var GAMES = [
    {
      id: 'g1',
      task: 'c8sh-t1',
      name: q('Một tuần sau, pH thấp hơn hay cao hơn?', 'One week later, is pH lower or higher?'),
      picks: [
        q('Thấp hơn', 'Lower'),
        q('Gần như vẫn thế', 'Much the same'),
        q('Cao hơn', 'Higher')
      ],
      cases: [
        {
          id: 'c0', kind: 'poster', answer: 1,
          label: q('Đổi hình dán sau hồ', 'Swap tank backdrop'),
          prompt: q('Hồ mẫu 100 lít, 10 cá, 1 túi san hô nhỏ, pH 7,2. Đổi tấm hình dán phía sau kính hồ.',
            'Base tank: 100 L, 10 fish, 1 small coral bag, pH 7.2. Swap the picture taped behind the tank.'),
          why: q('Hình dán nằm ngoài kính, không đổi lượng acid hay CaCO₃ nên pH gần như vẫn thế.',
            'The poster stays outside the glass, changing neither acid nor CaCO₃, so pH stays similar.')
        },
        {
          id: 'c1', kind: 'remove', answer: 0,
          label: q('Lấy túi san hô ra', 'Remove coral bag'),
          prompt: q('Hồ mẫu 100 lít, 10 cá, pH 7,2. Lấy hẳn túi san hô vụn ra khỏi hộp lọc.',
            'Base tank: 100 L, 10 fish, pH 7.2. Take the crushed coral bag out of the filter box.'),
          why: q('Không còn CaCO₃ trung hoà acid mới sinh nên acid tăng dần và pH thấp hơn.',
            'Without CaCO₃ reacting with new acid, acid builds up and pH drops lower.')
        },
        {
          id: 'c2', kind: 'food', answer: 0,
          label: q('Cho ăn gấp đôi', 'Double the food'),
          prompt: q('Hồ mẫu 100 lít, 10 cá, 1 túi san hô nhỏ, pH 7,2. Cho ăn gấp đôi, đồ ăn dư chìm đáy.',
            'Base tank: 100 L, 10 fish, 1 small coral bag, pH 7.2. Feed twice as much; excess sinks.'),
          why: q('Chất bẩn và đồ ăn dư nhiều hơn làm acid sinh ra nhiều hơn nên pH thấp hơn.',
            'Extra waste and leftover food produce more acid, pushing pH lower.')
        },
        {
          id: 'c3', kind: 'bigbag', answer: 2,
          label: q('Đổi túi lớn gấp đôi', 'Double coral bag'),
          prompt: q('Hồ mẫu 100 lít, 10 cá, pH 7,2. Thay túi san hô nhỏ bằng túi san hô lớn gấp đôi.',
            'Base tank: 100 L, 10 fish, pH 7.2. Replace the small coral bag with one twice as big.'),
          why: q('Có nhiều CaCO₃ phản ứng với acid hơn nên lượng acid giảm và pH cao hơn.',
            'More CaCO₃ reacts with acid, reducing acid in the water so pH rises higher.')
        },
        {
          id: 'c4', kind: 'half', answer: 2,
          label: q('Dời bớt nửa số cá', 'Move half the fish'),
          prompt: q('Hồ mẫu 100 lít, 1 túi san hô nhỏ, pH 7,2. Dời bớt 5 con cá qua hồ khác.',
            'Base tank: 100 L, 1 small coral bag, pH 7.2. Move 5 of the 10 fish to another tank.'),
          why: q('Ít cá hơn nên chất thải và acid sinh ra ít hơn, túi san hô kéo pH cao hơn.',
            'Fewer fish make less waste and less acid, so the coral bag raises pH higher.')
        },
        {
          id: 'c5', kind: 'plant', answer: 1,
          label: q('Dời chậu cây cạnh hồ', 'Move potted plant'),
          prompt: q('Hồ mẫu 100 lít, 10 cá, 1 túi san hô nhỏ, pH 7,2. Đổi chỗ chậu cây kiểng đặt cạnh hồ.',
            'Base tank: 100 L, 10 fish, 1 small coral bag, pH 7.2. Move a potted plant beside the tank.'),
          why: q('Chậu cây ở ngoài hồ, không đổi acid hay CaCO₃ trong nước nên pH gần như vẫn thế.',
            'The plant is outside the tank, changing neither acid nor CaCO₃, so pH stays similar.')
        }
      ]
    },
    {
      id: 'g2',
      task: 'c8sh-t2',
      name: q('Nó làm gì với nước hồ?', 'What does it do to tank water?'),
      picks: [
        q('Làm nước chua thêm', 'Makes water more acidic'),
        q('Làm bớt acid', 'Reduces acid'),
        q('Không đổi pH', 'No pH change')
      ],
      cases: [
        {
          id: 's0', kind: 'bacteria', answer: 0,
          label: q('Vi khuẩn lọc đổi chất thải', 'Filter bacteria on waste'),
          prompt: q('Vi khuẩn trong hộp lọc đổi chất thải của cá thành chất ít độc hơn.',
            'Filter bacteria convert fish waste into less toxic substances.'),
          why: q('Quá trình vi khuẩn đổi chất thải của cá sinh thêm acid nên làm nước chua thêm.',
            'As filter bacteria process fish waste, they release acid, making water more acidic.')
        },
        {
          id: 's1', kind: 'gravel', answer: 2,
          label: q('Sỏi trơ dưới đáy hồ', 'Inert bottom gravel'),
          prompt: q('Lớp sỏi trơ rửa sạch trải dưới đáy hồ cá.',
            'A layer of clean inert gravel spread across the tank bottom.'),
          why: q('Sỏi trơ không phản ứng với acid hay sinh acid nên không đổi pH của nước.',
            'Inert gravel neither reacts with acid nor releases acid, so pH stays unchanged.')
        },
        {
          id: 's2', kind: 'pipe', answer: 2,
          label: q('Ống nhựa máy lọc', 'Plastic filter pipe'),
          prompt: q('Đoạn ống nhựa cứng nối máy lọc dẫn nước chạy quanh hồ.',
            'A rigid plastic pipe carrying water through the filter.'),
          why: q('Nhựa không phản ứng với acid loãng trong hồ nên không đổi pH.',
            'Plastic does not react with dilute acid in the tank, so pH stays unchanged.')
        },
        {
          id: 's3', kind: 'coral', answer: 1,
          label: q('San hô vụn gặp acid', 'Crushed coral in acid'),
          prompt: q('San hô vụn chứa phần lớn CaCO₃ gặp acid trong nước hồ.',
            'Crushed coral made mostly of CaCO₃ meets acid in tank water.'),
          why: q('CaCO₃ trong san hô vụn phản ứng với acid thành muối tan, nước và CO₂ nên làm bớt acid.',
            'CaCO₃ in crushed coral reacts with acid to form soluble salt, water and CO₂, reducing acid.')
        },
        {
          id: 's4', kind: 'shell', answer: 1,
          label: q('Vỏ sò nghiền gặp acid', 'Crushed shells in acid'),
          prompt: q('Vỏ sò nghiền chứa phần lớn CaCO₃ gặp acid trong nước hồ.',
            'Crushed shells made mostly of CaCO₃ meet acid in tank water.'),
          why: q('Vỏ sò nghiền cũng có CaCO₃ phản ứng với acid nên làm bớt acid trong nước.',
            'Crushed shells also contain CaCO₃ that reacts with acid, reducing acid in water.')
        },
        {
          id: 's5', kind: 'co2', answer: 0,
          label: q('CO₂ cá thở ra tan nước', 'Fish CO₂ in water'),
          prompt: q('Khí CO₂ do cá thở ra tan một phần vào nước hồ.',
            'CO₂ gas breathed out by fish dissolves partly into the tank water.'),
          why: q('Khí CO₂ tan vào nước tạo dung dịch có tính acid nhẹ nên làm nước chua thêm.',
            'Dissolved CO₂ forms a mildly acidic solution, making tank water more acidic.')
        }
      ]
    }
  ];

  var NEED = 4;

  function drawScene(gi, c, revealed) {
    var b = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (gi === 0) {
      b += tank(108, 28, 214, 122) + filterBox(60, 38, 46, 66);
      if (c.kind === 'poster') {
        b += rect(120, 42, 190, 50, '#e0e7ff', '#6366f1', 1.4, 4) +
          coralBag(83, 72, 0.72) + fish(172, 110, 0.85, false) + fish(254, 120, 0.85, true);
      } else if (c.kind === 'remove') {
        b += fish(172, 106, 0.85, false) + fish(254, 116, 0.85, true) +
          coralBag(358, 86, 0.85) + path('M108,72 H332', SLATE, 1.4, ' stroke-dasharray="4,3"');
      } else if (c.kind === 'food') {
        b += coralBag(83, 72, 0.72) + fish(172, 96, 0.85, false) + fish(254, 106, 0.85, true) +
          dot(162, 138, 4, BROWN) + dot(184, 140, 4, BROWN) + dot(208, 138, 4, BROWN) +
          dot(232, 140, 4, BROWN) + dot(256, 138, 4, BROWN);
      } else if (c.kind === 'bigbag') {
        b += coralBag(83, 66, 0.72) + coralBag(83, 94, 0.72) +
          fish(172, 112, 0.85, false) + fish(254, 122, 0.85, true);
      } else if (c.kind === 'half') {
        b += coralBag(83, 78, 0.72) + fish(198, 114, 0.85, false) +
          fish(358, 92, 0.72, false);
      } else {
        b += coralBag(83, 78, 0.72) + fish(172, 112, 0.85, false) + fish(254, 122, 0.85, true) +
          rect(344, 124, 34, 36, '#d97706', BROWN, 1.4, 4) +
          '<ellipse cx="361" cy="108" rx="18" ry="18" fill="#86efac" stroke="' + GREEN + '" stroke-width="1.5"/>';
      }
      b += t(200, 192, c.label.vi, c.label.en, { size: 22, weight: 700, fill: INK });
      if (revealed) {
        var phVal = c.answer === 0 ? 6.3 : c.answer === 2 ? 7.7 : 7.2;
        var resVi = c.answer === 0 ? 'pH thấp hơn' : c.answer === 2 ? 'pH cao hơn' : 'pH vẫn ~7,2';
        var resEn = c.answer === 0 ? 'Lower pH' : c.answer === 2 ? 'Higher pH' : 'pH ~7.2';
        var col = c.answer === 0 ? ACID : c.answer === 2 ? BLUE : SLATE;
        b += '<g class="found">' + phScale(66, 236, 136, phVal) +
          t(296, 246, resVi, resEn, { size: 22, weight: 800, fill: col }) + '</g>';
      } else {
        b += t(200, 246, 'pH sau 1 tuần ?', 'pH in 1 week ?', { size: 22, weight: 800, fill: RED });
      }
      return b;
    }

    /* Game 2: What does it do to tank water? */
    b += rect(46, 30, 308, 128, WATER, LINE, 2, 10);
    if (c.kind === 'bacteria') {
      b += filterBox(74, 52, 74, 82) + dot(111, 82, 6, '#f59e0b', BROWN) +
        dot(98, 104, 5, '#f59e0b', BROWN) + dot(124, 106, 5, '#f59e0b', BROWN) +
        fish(258, 94, 1.05, true);
    } else if (c.kind === 'gravel') {
      b += gravel(152, 124) + gravel(248, 124) + fish(200, 76, 1, false);
    } else if (c.kind === 'pipe') {
      b += path('M92,52 H234 V126 H312', '#64748b', 12, ' stroke-linecap="round" stroke-linejoin="round"') +
        path('M92,52 H234 V126 H312', '#e2e8f0', 6, ' stroke-linecap="round" stroke-linejoin="round"');
    } else if (c.kind === 'coral') {
      b += coralBag(146, 94, 1.25) + acidDrop(248, 86, 1.2) + bubble(210, 62, 5);
    } else if (c.kind === 'shell') {
      b += shells(146, 98) + acidDrop(248, 86, 1.2) + bubble(210, 62, 5);
    } else {
      b += fish(156, 96, 1.15, false) + bubble(226, 78, 6) + bubble(248, 62, 8) + bubble(272, 86, 6);
    }
    b += t(200, 192, c.label.vi, c.label.en, { size: 22, weight: 700, fill: INK });
    if (revealed) {
      var rVi = c.answer === 0 ? 'Chua thêm' : c.answer === 1 ? 'Bớt acid' : 'Không đổi pH';
      var rEn = c.answer === 0 ? 'More acidic' : c.answer === 1 ? 'Less acid' : 'No change';
      var rCol = c.answer === 0 ? ACID : c.answer === 1 ? GREEN : SLATE;
      b += '<g class="found">' + t(200, 240, rVi, rEn, { size: 22, weight: 800, fill: rCol }) + '</g>';
    } else {
      b += t(200, 240, 'Đổi pH thế nào ?', 'Effect on pH ?', { size: 22, weight: 800, fill: RED });
    }
    return b;
  }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 0, idx = 0;
    var won = [{}, {}], lock = [{}, {}], shown = [{}, {}];

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var pic = KL.svg.create(400, 280, { alt: q('Phòng thử pH hồ cá với san hô vụn', 'Fish tank pH lab with crushed coral') });
    pic.setAttribute('data-role', 'picture');
    var msg = h('div.wk-msg', { 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { mode = i; idx = 0; render(); } }, [bi(g.name)]);
      modeRow.appendChild(b);
      return b;
    });
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { idx = i; render(); } }, [bi(q('Ca ' + (i + 1), 'Case ' + (i + 1)))]);
      caseRow.appendChild(b);
      return b;
    });
    var pickBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { choose(i); } });
      pickRow.appendChild(b);
      return b;
    });

    host.appendChild(modeRow);
    host.appendChild(caseRow);
    host.appendChild(pic);
    host.appendChild(pickRow);
    host.appendChild(msg);

    function score(g) { return Object.keys(won[g]).length; }

    function marks(g, id, ok) {
      if (ok) {
        won[g][id] = true;
        delete lock[g][id];
      } else {
        lock[g][id] = true;
      }
    }

    function unlockOthers(g, keepId) {
      var any = false;
      Object.keys(lock[g]).forEach(function (k) {
        if (k !== keepId) { delete lock[g][k]; any = true; }
      });
      return any;
    }

    function setMsg(vi, en) {
      clear(msg).appendChild(bi(q(vi, en)));
    }

    function choose(p) {
      var g = GAMES[mode], c = g.cases[idx], id = c.id;
      if (won[mode][id]) {
        setMsg('Ca này đã xong (' + score(mode) + '/' + NEED + '). Chọn ca khác nhé.',
          'Case done (' + score(mode) + '/' + NEED + '). Pick another case.');
        return;
      }
      if (lock[mode][id]) {
        setMsg('Ca này đã hiện kết quả. Thử ca khác trước để mở lại nhé.',
          'Result already shown. Try another case first to reopen this one.');
        return;
      }
      shown[mode][id] = true;
      var ok = (p === c.answer);
      marks(mode, id, ok);
      var reopened = false;
      if (ok) {
        reopened = unlockOthers(mode, id);
      } else {
        var remaining = g.cases.filter(function (x) { return !won[mode][x.id] && !lock[mode][x.id]; });
        if (remaining.length === 0 && score(mode) < NEED) {
          Object.keys(lock[mode]).forEach(function (k) { delete lock[mode][k]; });
          reopened = true;
        }
      }
      if (score(mode) >= NEED && ctx && ctx.done) ctx.done(g.task);
      render();
      if (ok) {
        var extraVi = reopened ? ' Ca sai trước đã mở lại.' : '';
        var extraEn = reopened ? ' Earlier missed cases reopened.' : '';
        setMsg('Chuẩn! (' + score(mode) + '/' + NEED + ') ' + c.why.vi + extraVi,
          'Spot on! (' + score(mode) + '/' + NEED + ') ' + c.why.en + extraEn);
      } else if (reopened) {
        setMsg('Chưa khớp. ' + c.why.vi + ' Các ca chưa trúng đã mở lại, con bấm thử lại nhé.',
          'Not a match. ' + c.why.en + ' Unsolved cases have reopened, try again.');
      } else {
        setMsg('Chưa khớp. ' + c.why.vi + ' Thử ca khác rồi quay lại nhé.',
          'Not a match. ' + c.why.en + ' Try another case then come back.');
      }
    }

    function render() {
      var g = GAMES[mode], c = g.cases[idx], id = c.id;
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === mode ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        var cid = g.cases[i].id;
        b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
        b.setAttribute('data-mark', won[mode][cid] ? 'ok' : lock[mode][cid] ? 'lock' : '');
      });
      pickBtns.forEach(function (b, i) {
        clear(b).appendChild(bi(g.picks[i]));
      });
      var isShown = !!(shown[mode][id] && (won[mode][id] || lock[mode][id]));
      pic.innerHTML = drawScene(mode, c, isShown);
      if (!isShown) {
        setMsg(c.prompt.vi + ' (' + score(mode) + '/' + NEED + ')',
          c.prompt.en + ' (' + score(mode) + '/' + NEED + ')');
      } else if (lock[mode][id]) {
        setMsg('Ca này đã hiện kết quả. ' + c.why.vi,
          'Result already shown. ' + c.why.en);
      }
    }

    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED, draw: DRAW };
  KL.registerWidget('c8-coral-filter/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
