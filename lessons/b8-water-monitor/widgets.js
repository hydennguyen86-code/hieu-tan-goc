/* Widget for b8-water-monitor:
 * (1) Does the bank clear dead fish slower, about the same, or faster after one supposed change
 *     from a sample bank (20 small dead fish, several water monitors, warm weather):
 *     repaint gate benches, 5x more dead fish, cold weather keeps monitors in burrows,
 *     more monitors swim over from a canal, only one small dead fish, rename lake sign.
 *     Answer places: [1, 0, 0, 2, 2, 1].
 * (2) In the park, which group is each organism in (Producer / Consumer / Decomposer):
 *     almond tree, fungi on rotting log, bacteria in lake mud, egret stalking fish,
 *     grasshopper chewing leaves, green pondweed.
 *     Answer places: [0, 2, 2, 1, 1, 0].
 * Every guess comes before its result; only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|ha|m|cm|câu|con|tuần|ngày|tháng|giờ|phút|lượt|khúc|bước|cây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg|ha|m|cm|cases?|monitors?|fish|weeks?|days?|months?|hours?|minutes?|visits?|sections?|steps?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#eff6ff', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', GRASS = '#bbf7d0', BARK = '#78350f', ORANGE = '#ea580c',
    RED = '#dc2626', AMBER = '#d97706';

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
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  function monitor(x, y, s) {
    s = s || 1;
    return (
      '<g transform="translate(' + r1(x) + ',' + r1(y) + ') scale(' + s + ')">' +
      '<path d="M 38 6 Q 68 8 92 2 Q 70 16 38 14 Z" fill="#6b5e4c" stroke="#3e3528" stroke-width="1.6"/>' +
      '<path d="M 24 12 L 32 24 L 38 24" fill="none" stroke="#4d4335" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M -12 12 L -20 24 L -26 24" fill="none" stroke="#4d4335" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M -26 6 Q 6 -4 42 6 Q 42 16 8 16 Q -22 16 -26 6 Z" fill="#7a6c57" stroke="#3e3528" stroke-width="1.8"/>' +
      '<circle cx="-8" cy="6" r="2.2" fill="#f0c84b"/><circle cx="4" cy="5" r="2.4" fill="#f0c84b"/>' +
      '<circle cx="16" cy="6" r="2.2" fill="#f0c84b"/><circle cx="28" cy="8" r="2" fill="#f0c84b"/>' +
      '<path d="M -24 6 Q -38 2 -50 -2 Q -56 -2 -58 3 Q -52 10 -38 10 L -22 12 Z" fill="#7a6c57" stroke="#3e3528" stroke-width="1.6"/>' +
      '<circle cx="-48" cy="2" r="1.8" fill="#1e293b"/>' +
      '<path d="M -58 4 L -68 4 M -68 4 L -73 1 M -68 4 L -73 7" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-linecap="round"/>' +
      '</g>'
    );
  }

  function deadFish(x, y, s) {
    s = s || 1;
    return (
      '<g transform="translate(' + r1(x) + ',' + r1(y) + ') scale(' + s + ') rotate(-12)">' +
      '<ellipse cx="0" cy="0" rx="11" ry="4.5" fill="#94a3b8" stroke="#475569" stroke-width="1.3"/>' +
      '<polygon points="10,0 17,-4 17,4" fill="#94a3b8" stroke="#475569" stroke-width="1.2"/>' +
      '<path d="M -6 -1 L -3 2 M -3 -1 L -6 2" stroke="#334155" stroke-width="1.2"/>' +
      '</g>'
    );
  }

  var SPEED_OPTS = [
    q('Chậm hơn', 'Slower'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Nhanh hơn', 'Faster')
  ];
  function spCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'speed', kind: kind, tag: tag, keys: [0, 1, 2], opts: SPEED_OPTS, answer: answer, ask: ask, why: why };
  }
  var SPEED_CASES = [
    spCase('s1', 'bench', q('sơn ghế ở cổng', 'paint gate bench'), 1,
      q('Giả sử bờ hồ mẫu có 20 con cá chết nhỏ, vài con kì đà và trời ấm. Nếu công viên sơn lại băng ghế ở cổng, bờ hồ sạch cá chết ra sao?',
        'Suppose the sample bank has 20 small dead fish, several monitors, and warm weather. If staff repaint benches at the gate, how does clearing change?'),
      q('Sơn băng ghế ở cổng không đổi số cá chết hay số kì đà ở bờ hồ, nên tốc độ sạch gần như vẫn thế.',
        'Repainting gate benches changes neither dead fish nor monitors at the bank, so clearing stays almost the same.')),
    spCase('s2', 'morefish', q('cá chết gấp năm', '5x dead fish'), 0,
      q('Giả sử trời vẫn ấm và số kì đà như cũ, nhưng cá chết dạt vào bờ nhiều gấp năm lần. Bờ hồ sạch cá chết ra sao?',
        'Suppose weather stays warm and monitor numbers stay the same, but five times as many dead fish wash up. How does clearing change?'),
      q('Số kì đà không đổi mà cá chết tăng gấp năm, nên bờ hồ sạch chậm hơn nhiều.',
        'Monitor numbers stay fixed while dead fish jump fivefold, so the bank clears much slower.')),
    spCase('s3', 'cold', q('trời lạnh nằm hang', 'cold in burrow'), 0,
      q('Giả sử số cá chết vẫn là 20 con nhỏ, nhưng trời trở lạnh làm kì đà nằm yên trong hang. Bờ hồ sạch cá chết ra sao?',
        'Suppose 20 small dead fish still wash up, but cold weather keeps monitors in their burrows. How does clearing change?'),
      q('Kì đà là bò sát, trời lạnh nó ít ra kiếm ăn nên bờ hồ sạch chậm hơn.',
        'Monitors are reptiles; cold weather slows them down, so the bank clears slower.')),
    spCase('s4', 'moremon', q('thêm kì đà bơi qua', 'more monitors'), 2,
      q('Giả sử vẫn có 20 con cá chết nhỏ và trời ấm, nhưng thêm nhiều kì đà từ kinh kế bên bơi qua. Bờ hồ sạch cá chết ra sao?',
        'Suppose 20 small dead fish and warm weather stay the same, but more monitors swim over from a canal. How does clearing change?'),
      q('Thêm kì đà tới nuốt bớt cá chết nên bờ hồ sạch nhanh hơn.',
        'More monitors arrive to swallow dead fish, so the bank clears faster.')),
    spCase('s5', 'onefish', q('chỉ 1 con cá nhỏ', 'only 1 dead fish'), 2,
      q('Giả sử trời ấm và vẫn có vài con kì đà đi kiếm ăn, nhưng chỉ có một con cá chết nhỏ dạt vào bờ. Bờ hồ sạch ra sao?',
        'Suppose weather is warm and several monitors forage as usual, but only one small dead fish washes up. How does clearing change?'),
      q('Lượng cá chết ít hơn hẳn trong khi kì đà vẫn kiếm ăn đều, nên bờ hồ sạch nhanh hơn.',
        'Far less dead fish lies on the bank while monitors still forage, so it clears faster.')),
    spCase('s6', 'sign', q('đổi tên trên bảng', 'rename lake sign'), 1,
      q('Giả sử bờ hồ mẫu giữ nguyên cá chết, kì đà và thời tiết, chỉ đổi tên hồ trên tấm bảng gần cổng. Bờ hồ sạch ra sao?',
        'Suppose dead fish, monitors and weather stay unchanged, and staff only rename the lake on a gate sign. How does clearing change?'),
      q('Đổi chữ trên bảng không tác động gì tới cá chết hay kì đà, nên tốc độ sạch gần như vẫn thế.',
        'Changing letters on a sign does not affect dead fish or monitors, so clearing stays almost the same.'))
  ];

  var ROLE_OPTS = [
    q('A. Sinh vật sản xuất', 'A. Producer'),
    q('B. Sinh vật tiêu thụ', 'B. Consumer'),
    q('C. Sinh vật phân giải', 'C. Decomposer')
  ];
  var ROLE_ROWS = [
    ['prod', q('sinh vật sản xuất', 'producer')],
    ['cons', q('sinh vật tiêu thụ', 'consumer')],
    ['deco', q('sinh vật phân giải', 'decomposer')]
  ];
  function rlCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'role', kind: kind, tag: tag, rows: ROLE_ROWS, keys: [0, 1, 2], opts: ROLE_OPTS, answer: answer, ask: ask, why: why };
  }
  var ROLE_CASES = [
    rlCase('r1', 'tree', q('cây bàng bờ hồ', 'almond tree'), 0,
      q('Cây bàng bên bờ hồ tự tạo chất hữu cơ nhờ ánh nắng. Ở công viên, nó thuộc nhóm nào?',
        'An almond tree by the lake makes its own food using sunlight. Which group is it in?'),
      q('Cây bàng tự quang hợp tạo chất hữu cơ nên thuộc nhóm sinh vật sản xuất (A).',
        'The tree photosynthesises its own food, so it is a producer (A).')),
    rlCase('r2', 'fungi', q('nấm trên gỗ mục', 'log fungi'), 2,
      q('Nấm mọc trên khúc gỗ mục ven hồ, chuyển gỗ mục thành chất khoáng. Ở công viên, nó thuộc nhóm nào?',
        'Fungi grow on a rotting lakeside log, turning dead wood into minerals. Which group are they in?'),
      q('Nấm phân giải xác gỗ mục thành chất khoáng nên thuộc nhóm sinh vật phân giải (C).',
        'Fungi break dead wood into minerals, so they are decomposers (C).')),
    rlCase('r3', 'bact', q('vi khuẩn bùn hồ', 'mud bacteria'), 2,
      q('Vi khuẩn trong bùn đáy hồ phân giải vụn hữu cơ thành chất khoáng. Ở công viên, chúng thuộc nhóm nào?',
        'Bacteria in the lake mud break organic scraps into minerals. Which group are they in?'),
      q('Vi khuẩn chuyển vụn hữu cơ thành chất khoáng cho cây dùng lại nên là sinh vật phân giải (C).',
        'Bacteria turn organic scraps into minerals for plants, so they are decomposers (C).')),
    rlCase('r4', 'egret', q('con cò rình cá', 'stalking egret'), 1,
      q('Con cò trắng rình bắt cá nhỏ ở mép nước công viên. Ở công viên, nó thuộc nhóm nào?',
        'A white egret stalks small fish at the water edge. Which group is it in?'),
      q('Cò ăn sinh vật khác (cá) nên thuộc nhóm sinh vật tiêu thụ (B).',
        'The egret eats another organism (fish), so it is a consumer (B).')),
    rlCase('r5', 'hopper', q('cào cào nhai cỏ', 'grasshopper'), 1,
      q('Con cào cào nhai lá cỏ ven bờ hồ để lấy thức ăn. Ở công viên, nó thuộc nhóm nào?',
        'A grasshopper chews grass leaves along the lake bank for food. Which group is it in?'),
      q('Cào cào ăn thực vật chứ không tự quang hợp nên thuộc nhóm sinh vật tiêu thụ (B).',
        'A grasshopper eats plants instead of photosynthesising, so it is a consumer (B).')),
    rlCase('r6', 'algae', q('rong xanh dưới hồ', 'pondweed'), 0,
      q('Rong xanh mọc dưới hồ tự quang hợp dưới ánh nắng. Ở công viên, nó thuộc nhóm nào?',
        'Green pondweed in the lake photosynthesises in sunlight. Which group is it in?'),
      q('Rong xanh tự tạo chất hữu cơ từ ánh nắng nên thuộc nhóm sinh vật sản xuất (A).',
        'Green pondweed makes its own food from sunlight, so it is a producer (A).'))
  ];

  var GAMES = [
    {
      id: 'speed', task: 'b8cd-t1',
      name: q('Bờ hồ sạch cá chết chậm hơn hay nhanh hơn?', 'Does the bank clear dead fish slower or faster?'),
      rule: q('Mỗi câu giả sử đổi một thứ so với bờ hồ mẫu (20 con cá chết nhỏ, vài con kì đà, trời ấm). Con đoán tốc độ sạch đổi ra sao.',
        'Each case changes one thing from a supposed bank (20 small dead fish, several monitors, warm weather). Guess how clearing speed changes.'),
      cases: SPEED_CASES
    },
    {
      id: 'role', task: 'b8cd-t2',
      name: q('Ở công viên, nó thuộc nhóm nào?', 'In the park, which group is it in?'),
      rule: q('Xem mỗi sinh vật trong công viên lấy thức ăn hay phân giải chất ra sao rồi chọn đúng nhóm A, B hoặc C.',
        'Look at how each park organism gets food or breaks scraps down, then pick group A, B or C.'),
      cases: ROLE_CASES
    }
  ];

  var NEED = 4;

  function drawSpeedEvent(kind) {
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
      rect(20, 64, 160, 34, WATER) +
      rect(20, 98, 160, 62, GRASS, null, 0, 6);
    if (kind === 'bench') {
      s += monitor(118, 122, 0.52) + deadFish(48, 118, 0.72) +
        rect(28, 134, 48, 10, '#2563eb', '#1e3a8a', 1.4, 3);
    } else if (kind === 'morefish') {
      s += monitor(126, 126, 0.5) +
        deadFish(40, 112, 0.68) + deadFish(66, 116, 0.68) + deadFish(92, 112, 0.68) +
        deadFish(46, 136, 0.68) + deadFish(74, 140, 0.68);
    } else if (kind === 'cold') {
      s += rect(20, 20, 160, 44, '#cbd5e1') +
        dot(140, 132, 18, '#78716c', '#44403c') + dot(140, 135, 11, '#292524') +
        deadFish(54, 124, 0.78) + deadFish(84, 132, 0.78);
    } else if (kind === 'moremon') {
      s += monitor(104, 114, 0.46) + monitor(128, 136, 0.46) + monitor(78, 142, 0.42) +
        deadFish(40, 116, 0.72);
    } else if (kind === 'onefish') {
      s += monitor(116, 126, 0.56) + deadFish(48, 126, 0.72);
    } else if (kind === 'sign') {
      s += monitor(122, 126, 0.52) + deadFish(74, 124, 0.72) +
        rect(38, 126, 4, 28, '#64748b') + rect(26, 102, 30, 24, '#fef3c7', '#b45309', 1.6, 3);
    }
    return s;
  }

  function drawSpeedResult(ans) {
    var bg = ans === 2 ? '#f0fdf4' : ans === 0 ? '#fef2f2' : '#ffffff';
    var bd = ans === 2 ? GREEN : ans === 0 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10);
    if (ans === 2) {
      s += KL.svg.arrow(266, 118, 266, 52, GREEN, 5) + checkMark(332, 90);
    } else if (ans === 1) {
      s += path('M264,76 H342 M264,102 H342', BLUE, 5, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(266, 52, 266, 118, RED, 5) + crossMark(332, 90, 9);
    }
    return s + '</g>';
  }

  function roleIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'prod') {
      s += rect(cx - 3, cy + 2, 6, 14, BARK) + dot(cx, cy - 5, 11, GREEN, LINE);
    } else if (kind === 'cons') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="14" ry="8" fill="#64748b" stroke="' + LINE + '" stroke-width="1.3"/>' +
        '<polygon points="' + (cx + 12) + ',' + (cy + 2) + ' ' + (cx + 20) + ',' + (cy - 4) + ' ' + (cx + 20) + ',' + (cy + 8) + '" fill="#64748b"/>';
    } else {
      s += rect(cx - 4, cy + 2, 8, 12, '#fed7aa') +
        '<path d="M ' + (cx - 13) + ' ' + (cy + 4) + ' A 13 13 0 0 1 ' + (cx + 13) + ' ' + (cy + 4) + ' Z" fill="' + ORANGE + '" stroke="#9a3412" stroke-width="1.3"/>';
    }
    return s;
  }

  function roleRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      roleIcon(row[0], 72, yc) +
      KL.svg.t(229, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'speed') {
      s += drawSpeedEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSpeedResult(c.answer);
      }
      s += KL.svg.t(200, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      s += roleRow(46 + 82 * i, row, 'ABC'[i], i === c.answer, done);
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
    KL.ui.addStyle('b8-water-monitor-w', '.b8cd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8cd .wk-seg{flex-wrap:wrap}.b8cd .wk-seg button{min-height:46px;min-width:48px}.b8cd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8cd'), redraw = [];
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
    marks: marks, SPEED_CASES: SPEED_CASES, ROLE_CASES: ROLE_CASES, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, monitor: monitor, deadFish: deadFish, checkMark: checkMark, crossMark: crossMark }
  };
  KL.registerWidget('b8-water-monitor/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
