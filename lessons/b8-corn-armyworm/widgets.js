/* Widget b8-corn-armyworm/lab: two predict-then-see games on fall armyworm cannibalism and ecological relationships.
 * Game 1 uses made-up rearing box cases; Game 2 uses real field relationships.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BOX_STROKE = '#475569',
    LEAF = '#16a34a', WHORL = '#86efac', YOUNG = '#4ade80', BIG = '#78716c',
    HEAD_Y = '#fde047', EGG = '#fef3c7', PUPA = '#9a3412', SOIL = '#d6b892',
    MOTH = '#a8a29e', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d',
    ORANGE = '#ea580c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }

  /* Maize plant: green stem, long curved leaves, pale-green funnel whorl in center */
  function maize(x, y, s) {
    s = s || 1;
    var stem = rect(-5, -10, 10, 52, LEAF, '#14532d', 1.4, 3);
    var leaves = '<path d="M-4,24 Q-36,10 -44,24 Q-22,26 -4,32 Z" fill="' + LEAF + '" stroke="#14532d" stroke-width="1.2"/>' +
      '<path d="M4,20 Q36,6 44,20 Q22,22 4,28 Z" fill="' + LEAF + '" stroke="#14532d" stroke-width="1.2"/>' +
      '<path d="M-4,4 Q-32,-12 -40,2 Q-18,6 -4,12 Z" fill="' + LEAF + '" stroke="#14532d" stroke-width="1.2"/>' +
      '<path d="M4,2 Q32,-14 40,0 Q18,4 4,10 Z" fill="' + LEAF + '" stroke="#14532d" stroke-width="1.2"/>';
    var whorl = '<polygon points="-16,-28 16,-28 7,-4 -7,-4" fill="' + WHORL + '" stroke="#15803d" stroke-width="1.5"/>' +
      path('M-8,-28 L-3,-6 M8,-28 L3,-6', '#15803d', 1.1);
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + leaves + stem + whorl + '</g>';
  }

  /* Newly hatched larva: short pale-green dash */
  function youngWorm(x, y, ang) {
    return '<g transform="translate(' + x + ',' + y + ')' + (ang ? ' rotate(' + ang + ')' : '') + '">' +
      rect(-8, -3, 16, 6, YOUNG, '#15803d', 1.1, 3) +
      dot(6, 0, 2, '#14532d') + '</g>';
  }

  /* Large armyworm: long brown-grey striped body, pale-yellow inverted Y on head */
  function bigWorm(x, y, s, ang) {
    s = s || 1;
    var body = rect(-24, -7, 42, 14, BIG, '#44403c', 1.5, 7) +
      path('M-14,-6 V6 M-4,-6 V6 M6,-6 V6', '#57534e', 1.2) +
      dot(20, 0, 8, '#57534e', '#44403c') +
      path('M20,-4 L20,0 M20,0 L17,4 M20,0 L23,4', HEAD_Y, 1.8, ' stroke-linecap="round"');
    return '<g transform="translate(' + x + ',' + y + ')' + (ang ? ' rotate(' + ang + ')' : '') + ' scale(' + s + ')">' + body + '</g>';
  }

  /* Cream egg mass cluster */
  function eggMass(x, y, s) {
    s = s || 1;
    var pts = [[-8, -4], [-2, -5], [4, -4], [-10, 1], [-4, 1], [2, 1], [8, 1], [-6, 6], [0, 6], [6, 6]];
    var b = pts.map(function (p) { return dot(p[0], p[1], 3.3, EGG, '#b45309'); }).join('');
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + b + '</g>';
  }

  /* Red-brown oval pupa in pale-brown soil strip */
  function pupaSoil(x, y, w) {
    w = w || 96;
    return rect(x - w / 2, y - 14, w, 28, SOIL, '#92400e', 1.5, 6) +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="14" ry="8" fill="' + PUPA + '" stroke="#431407" stroke-width="1.4"/>';
  }

  /* Small grey-brown moth */
  function moth(x, y, s) {
    s = s || 1;
    var b = '<polygon points="0,-6 -22,-14 -16,10 0,4" fill="' + MOTH + '" stroke="#57534e" stroke-width="1.3"/>' +
      '<polygon points="0,-6 22,-14 16,10 0,4" fill="' + MOTH + '" stroke="#57534e" stroke-width="1.3"/>' +
      rect(-3, -10, 6, 20, '#57534e', null, 0, 3);
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + b + '</g>';
  }

  /* Rearing box: grey-bordered rectangle */
  function rearingBox(x, y, w, h) {
    return rect(x, y, w, h, '#ffffff', BOX_STROKE, 2, 8);
  }

  /* Small bird silhouette for Game 2 */
  function bird(x, y) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      '<ellipse cx="0" cy="0" rx="16" ry="11" fill="#64748b" stroke="' + LINE + '" stroke-width="1.4"/>' +
      dot(14, -7, 7, '#64748b', LINE) +
      '<polygon points="20,-8 28,-5 20,-3" fill="' + ORANGE + '"/>' +
      '<polygon points="-14,-2 -26,-8 -22,4" fill="#475569"/>' +
      '</g>';
  }

  /* Earwig / insect predator for Game 2 */
  function earwig(x, y) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      rect(-14, -5, 28, 10, '#92400e', '#451a03', 1.3, 5) +
      path('M14,-3 Q22,-7 24,-2 M14,3 Q22,7 24,2', '#451a03', 1.8) +
      '</g>';
  }

  var DRAW = {
    rect: rect, path: path, dot: dot, maize: maize, youngWorm: youngWorm,
    bigWorm: bigWorm, eggMass: eggMass, pupaSoil: pupaSoil, moth: moth,
    rearingBox: rearingBox, bird: bird, earwig: earwig
  };

  /* ---------- Two games ---------- */
  var GAMES = [
    {
      id: 'g1',
      task: 'b8ns-t1',
      name: q('Sâu ăn nhau ít hơn hay nhiều hơn?', 'Do armyworms eat each other less or more?'),
      picks: [
        q('Ít hơn', 'Less'),
        q('Gần như vẫn thế', 'Much the same'),
        q('Nhiều hơn', 'More')
      ],
      cases: [
        {
          id: 'c0', kind: 'label', answer: 1,
          label: q('Dán nhãn màu lên nắp hộp', 'Stick coloured label on lid'),
          ask: q('Hộp mẫu giả sử: hộp trống trơn, 10 sâu cỡ vừa, lá vừa đủ. Dán thêm nhãn màu lên nắp hộp.',
            'Assumed baseline: bare box, 10 mid-sized worms, enough leaves. Stick a coloured label on the lid.'),
          why: q('Nhãn dán ngoài nắp không đổi số sâu, chỗ núp hay cỡ sâu nên ăn nhau gần như vẫn thế.',
            'A lid label changes neither count, shelter, nor size, so cannibalism stays much the same.')
        },
        {
          id: 'c1', kind: 'grid', answer: 0,
          label: q('Chia hộp thành 10 ngăn', 'Split box into 10 cells'),
          ask: q('Hộp mẫu giả sử: 10 sâu cỡ vừa, lá vừa đủ. Chia hộp thành 10 ngăn riêng, mỗi con một ngăn.',
            'Assumed baseline: 10 mid-sized worms, enough leaves. Divide the box into 10 separate cells, one each.'),
          why: q('Mỗi con ở một ngăn riêng không gặp được nhau nên ăn nhau giảm đi rõ rệt.',
            'Keeping each worm in its own cell stops them meeting, so cannibalism drops sharply.')
        },
        {
          id: 'c2', kind: 'paper', answer: 0,
          label: q('Lót thêm giấy xếp nếp', 'Add folded paper strips'),
          ask: q('Hộp mẫu giả sử: hộp trống, 10 sâu cỡ vừa, lá vừa đủ. Lót thêm giấy xếp nếp cho sâu núp.',
            'Assumed baseline: bare box, 10 mid-sized worms, enough leaves. Add folded paper so worms can hide.'),
          why: q('Giấy xếp nếp tạo nhiều chỗ núp giúp sâu ít chạm mặt nhau hơn nên ăn nhau ít hơn.',
            'Folded paper gives extra hiding spots so worms meet less often and eat each other less.')
        },
        {
          id: 'c3', kind: 'crowd', answer: 2,
          label: q('Thả tới 60 con cùng hộp', 'Put 60 worms in same box'),
          ask: q('Hộp mẫu giả sử: hộp trống, lá vừa đủ. Thay vì 10 con, thả tới 60 con sâu cỡ vừa vô cùng hộp đó.',
            'Assumed baseline: bare box, enough leaves. Instead of 10, put 60 mid-sized worms into the same box.'),
          why: q('Quá đông trong cùng một hộp chật làm sâu đụng nhau liên tục nên ăn nhau nhiều hơn.',
            'Crowding 60 worms into one tight box makes them meet constantly, increasing cannibalism.')
        },
        {
          id: 'c4', kind: 'mix', answer: 2,
          label: q('Bỏ lẫn vài sâu lớn hơn', 'Mix in much larger worms'),
          ask: q('Hộp mẫu giả sử: hộp trống, 10 sâu cỡ vừa, lá vừa đủ. Bỏ lẫn thêm vài con sâu lớn hơn hẳn.',
            'Assumed baseline: bare box, 10 mid-sized worms, enough leaves. Mix in several much larger worms.'),
          why: q('Cỡ sâu chênh lệch lớn trong chỗ chật khiến con lớn dễ ăn con nhỏ hơn nên ăn nhau nhiều hơn.',
            'Mixing much larger worms into a tight box lets big ones eat smaller ones more often.')
        },
        {
          id: 'c5', kind: 'table', answer: 1,
          label: q('Đổi bàn đặt hộp cùng chỗ', 'Move box to matching desk'),
          ask: q('Hộp mẫu giả sử: 10 sâu cỡ vừa, lá vừa đủ. Chuyển hộp sang cái bàn khác ngay cạnh, cùng chỗ mát.',
            'Assumed baseline: 10 mid-sized worms, enough leaves. Move the box to a matching desk in the same shade.'),
          why: q('Đổi bàn đặt cùng chỗ mát không đổi mật độ hay chỗ núp bên trong hộp nên gần như vẫn thế.',
            'Moving to a similar shaded desk leaves crowding and shelter inside unchanged, so results stay similar.')
        }
      ]
    },
    {
      id: 'g2',
      task: 'b8ns-t2',
      name: q('Đây là quan hệ gì?', 'Which relationship is this?'),
      picks: [
        q('Cùng loài giành nhau', 'Same-species compete'),
        q('Khác loài giành nhau', 'Other-species compete'),
        q('Loài này ăn loài kia', 'One eats another')
      ],
      cases: [
        {
          id: 's0', kind: 'twoWorms', answer: 0,
          label: q('Hai sâu keo ở một đọt', 'Two armyworms in one whorl'),
          ask: q('Hai con sâu keo lớn cùng chui vô chung một đọt bắp chật để tìm chỗ ăn và chỗ núp.',
            'Two large fall armyworms share one tight maize whorl for food and shelter.'),
          why: q('Cả hai đều là sâu keo cùng loài giành cùng một đọt bắp nên là cùng loài giành nhau.',
            'Both are the same species competing for one whorl, so it is same-species competition.')
        },
        {
          id: 's1', kind: 'earwig', answer: 2,
          label: q('Bọ đuôi kìm bắt sâu non', 'Earwig catches young worm'),
          ask: q('Bọ đuôi kìm bò trên lá bắp và bắt những con sâu keo non mới nở.',
            'An earwig crawls on a maize leaf and catches newly hatched armyworms.'),
          why: q('Bọ đuôi kìm là thiên địch ăn sâu keo non, nên đây là quan hệ loài này ăn loài kia.',
            'Earwigs are predators that eat young armyworms, so one species eats another.')
        },
        {
          id: 's2', kind: 'bird', answer: 2,
          label: q('Chim sâu mổ sâu trên lá', 'Bird picks worm on leaf'),
          ask: q('Chim sâu đậu xuống tán bắp và mổ bắt con sâu keo đang bò trên lá.',
            'A small bird perches on a maize leaf and picks off an armyworm.'),
          why: q('Chim sâu bắt sâu keo làm thức ăn, nên đây là quan hệ loài này ăn loài kia.',
            'The bird eats the armyworm as prey, so one species eats another.')
        },
        {
          id: 's3', kind: 'weed', answer: 1,
          label: q('Cỏ dại và bắp giành nước', 'Weeds and maize share water'),
          ask: q('Cỏ dại mọc dày quanh gốc bắp, cả hai cùng hút nước trong cùng một luống đất.',
            'Weeds grow thick around maize roots, both drawing water from the same soil row.'),
          why: q('Cỏ dại và bắp là hai loài cây khác nhau cùng giành nước trong luống đất.',
            'Weeds and maize are different plant species competing for soil water.')
        },
        {
          id: 's4', kind: 'graze', answer: 1,
          label: q('Bò và dê ăn một bãi cỏ', 'Cow and goat share pasture'),
          ask: q('Đàn bò và đàn dê cùng gặm cỏ trên một bãi cỏ chung gần rẫy.',
            'Cattle and goats graze together on the same shared grassy pasture.'),
          why: q('Bò và dê là hai loài khác nhau cùng tranh nguồn cỏ trên một bãi.',
            'Cattle and goats are two different species competing for the same grass.')
        },
        {
          id: 's5', kind: 'twoMaize', answer: 0,
          label: q('Hai cây bắp giành nắng', 'Two maize plants vie for sun'),
          ask: q('Hai cây bắp mọc quá sát nhau trong cùng hàng, tán lá che ánh nắng của nhau.',
            'Two maize plants grow right against each other in one row, shading each other.'),
          why: q('Hai cây bắp thuộc cùng một loài, cùng giành ánh nắng ở chỗ mọc quá dày.',
            'Both maize plants belong to the same species competing for sunlight.')
        }
      ]
    }
  ];

  var NEED = 4;

  function drawScene(gi, c, revealed) {
    var b = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (gi === 0) {
      b += rearingBox(96, 30, 208, 114);
      if (c.kind === 'label') {
        b += rect(170, 20, 60, 14, '#facc15', '#854d0e', 1.3, 3) +
          bigWorm(156, 74, 0.72) + bigWorm(236, 108, 0.72);
      } else if (c.kind === 'grid') {
        b += path('M138,30 V144 M180,30 V144 M222,30 V144 M264,30 V144 M96,87 H304', SLATE, 1.4) +
          youngWorm(117, 58) + youngWorm(159, 58) + youngWorm(201, 58) + youngWorm(243, 58) + youngWorm(284, 58) +
          youngWorm(117, 116) + youngWorm(159, 116) + youngWorm(201, 116) + youngWorm(243, 116) + youngWorm(284, 116);
      } else if (c.kind === 'paper') {
        b += path('M114,56 L140,42 L166,56 L192,42 L218,56 L244,42 L270,56', '#cbd5e1', 3) +
          path('M114,116 L140,102 L166,116 L192,102 L218,116 L244,102 L270,116', '#cbd5e1', 3) +
          bigWorm(154, 84, 0.65) + bigWorm(244, 84, 0.65);
      } else if (c.kind === 'crowd') {
        for (var rx = 114; rx <= 284; rx += 28) {
          for (var ry = 48; ry <= 128; ry += 26) {
            b += youngWorm(rx, ry, (rx + ry) % 20 - 10);
          }
        }
      } else if (c.kind === 'mix') {
        b += bigWorm(152, 72, 1.05) + bigWorm(242, 112, 1.0) +
          youngWorm(140, 118) + youngWorm(204, 64) + youngWorm(258, 62);
      } else {
        b += rect(74, 144, 252, 10, '#cbd5e1', LINE, 1.3, 3) +
          bigWorm(156, 76, 0.72) + bigWorm(236, 108, 0.72);
      }
      b += t(200, 192, c.label.vi, c.label.en, { size: 22, weight: 700, fill: INK });
      if (revealed) {
        var rVi = c.answer === 0 ? 'Ăn nhau ít hơn' : c.answer === 2 ? 'Ăn nhau nhiều hơn' : 'Gần như vẫn thế';
        var rEn = c.answer === 0 ? 'Less' : c.answer === 2 ? 'More' : 'Much the same';
        var col = c.answer === 0 ? GREEN : c.answer === 2 ? RED : SLATE;
        b += '<g class="found">' + t(200, 244, rVi, rEn, { size: 22, weight: 800, fill: col }) + '</g>';
      } else {
        b += t(200, 244, 'Ăn nhau ra sao ?', 'Less or more ?', { size: 22, weight: 800, fill: RED });
      }
      return b;
    }

    /* Game 2: ecological relationships */
    if (c.kind === 'twoWorms') {
      b += maize(200, 104, 1.0) + bigWorm(176, 56, 0.7, 25) + bigWorm(226, 58, 0.7, -25);
    } else if (c.kind === 'earwig') {
      b += rect(76, 108, 248, 16, LEAF, '#14532d', 1.4, 8) + earwig(156, 94) + youngWorm(244, 98);
    } else if (c.kind === 'bird') {
      b += rect(76, 114, 248, 16, LEAF, '#14532d', 1.4, 8) + bird(156, 80) + bigWorm(248, 104, 0.7);
    } else if (c.kind === 'weed') {
      b += rect(74, 126, 252, 18, SOIL, '#92400e', 1.4, 4) +
        maize(232, 92, 0.85) +
        path('M136,126 L124,90 M136,126 L138,84 M136,126 L152,92', '#65a30d', 3, ' stroke-linecap="round"') +
        dot(184, 134, 4, '#38bdf8');
    } else if (c.kind === 'graze') {
      b += rect(74, 120, 252, 22, '#bbf7d0', '#15803d', 1.4, 6) +
        rect(116, 76, 54, 30, '#78716c', LINE, 1.5, 8) + dot(172, 82, 9, '#78716c', LINE) +
        rect(226, 86, 40, 22, '#e2e8f0', LINE, 1.5, 6) + dot(222, 88, 7, '#e2e8f0', LINE);
    } else {
      b += dot(200, 34, 14, '#facc15', '#ca8a04') +
        maize(176, 104, 0.88) + maize(224, 104, 0.88);
    }
    b += t(200, 192, c.label.vi, c.label.en, { size: 22, weight: 700, fill: INK });
    if (revealed) {
      var g2Vi = c.answer === 0 ? 'Cùng loài giành nhau' : c.answer === 1 ? 'Khác loài giành nhau' : 'Loài này ăn loài kia';
      var g2En = c.answer === 0 ? 'Same-species compete' : c.answer === 1 ? 'Other-species compete' : 'One eats another';
      var g2Col = c.answer === 0 ? BLUE : c.answer === 1 ? ORANGE : RED;
      b += '<g class="found">' + t(200, 244, g2Vi, g2En, { size: 22, weight: 800, fill: g2Col }) + '</g>';
    } else {
      b += t(200, 244, 'Quan hệ nào ?', 'Which link ?', { size: 22, weight: 800, fill: RED });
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
    var pic = KL.svg.create(400, 280, { alt: q('Phòng thử sâu keo trong đọt bắp', 'Maize armyworm lab') });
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
        setMsg(c.ask.vi + ' (' + score(mode) + '/' + NEED + ')',
          c.ask.en + ' (' + score(mode) + '/' + NEED + ')');
      } else if (lock[mode][id]) {
        setMsg('Ca này đã hiện kết quả. ' + c.why.vi,
          'Result already shown. ' + c.why.en);
      }
    }

    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED, draw: DRAW };
  KL.registerWidget('b8-corn-armyworm/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
