/* Widget: b8-remora/lab — hai trò đoán trước về cá ép bám trên mình cá mập */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg;

  var INK = '#0f172a', WATER = '#e0f2fe', SHARK = '#94a3b8', SHARK_DK = '#64748b',
    REMORA = '#78350f', DISC = '#ea580c', CRUST = '#7c3aed', BLUE = '#2563eb',
    GREEN = '#15803d', AMBER = '#d97706', RED = '#dc2626', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mẩu|con|hàng|m|ngày|lần|phút|giây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (scraps?|remoras?|rows?|m|days?|times?|min|s)(?![a-z²³])/g, '$1\u00a0$2');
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

  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h0, fill, stroke, sw0, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw0 || 0) + '"' + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw0, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw0 || 0) + '"' + (extra || '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw0, extra) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw0 || 0) + '"' + (extra || '') + '/>';
  }

  function shark(x, y, s) {
    var k = s || 1;
    return path('M' + x + ',' + (y + 34 * k) +
      ' L' + (x + 76 * k) + ',' + (y + 10 * k) +
      ' L' + (x + 162 * k) + ',' + (y + 34 * k) +
      ' L' + (x + 76 * k) + ',' + (y + 58 * k) + ' Z', SHARK_DK, 2, SHARK) +
      path('M' + (x + 62 * k) + ',' + (y + 15 * k) +
        ' L' + (x + 86 * k) + ',' + (y - 16 * k) +
        ' L' + (x + 102 * k) + ',' + (y + 18 * k) + ' Z', SHARK_DK, 2, SHARK) +
      path('M' + (x + 156 * k) + ',' + (y + 34 * k) +
        ' L' + (x + 186 * k) + ',' + (y + 12 * k) +
        ' L' + (x + 178 * k) + ',' + (y + 34 * k) +
        ' L' + (x + 186 * k) + ',' + (y + 54 * k) + ' Z', SHARK_DK, 2, SHARK) +
      circle(x + 30 * k, y + 28 * k, 3.2 * k, INK, 'none', 0);
  }

  function remora(x, y, s) {
    var k = s || 1;
    return path('M' + x + ',' + (y + 10 * k) +
      ' L' + (x + 22 * k) + ',' + (y + 3 * k) +
      ' L' + (x + 62 * k) + ',' + (y + 10 * k) +
      ' L' + (x + 22 * k) + ',' + (y + 17 * k) + ' Z', '#451a03', 1.6, REMORA) +
      path('M' + (x + 60 * k) + ',' + (y + 10 * k) +
        ' L' + (x + 72 * k) + ',' + (y + 3 * k) +
        ' L' + (x + 72 * k) + ',' + (y + 17 * k) + ' Z', '#451a03', 1.4, REMORA) +
      ellipse(x + 22 * k, y + 4 * k, 12 * k, 4.2 * k, DISC, '#9a3412', 1.3) +
      path('M' + (x + 15 * k) + ',' + (y + 2 * k) + ' V' + (y + 6 * k) +
        ' M' + (x + 20 * k) + ',' + (y + 1.5 * k) + ' V' + (y + 6.5 * k) +
        ' M' + (x + 25 * k) + ',' + (y + 1.5 * k) + ' V' + (y + 6.5 * k) +
        ' M' + (x + 30 * k) + ',' + (y + 2 * k) + ' V' + (y + 6 * k), '#fff7ed', 1.1) +
      circle(x + 10 * k, y + 10 * k, 1.8 * k, '#ffffff', 'none', 0);
  }

  function discBig(cx, cy) {
    var out = ellipse(cx, cy, 46, 22, DISC, '#9a3412', 2.4);
    for (var i = -32; i <= 32; i += 8) {
      out += path('M' + (cx + i) + ',' + (cy - 14) + ' V' + (cy + 14), '#ffedd5', 2);
    }
    return out;
  }

  function crustDots(pts) {
    return pts.map(function (p) {
      return circle(p[0], p[1], p[2] || 4.5, CRUST, '#4c1d95', 1.2);
    }).join('');
  }

  function scraps(pts) {
    return pts.map(function (p) {
      return circle(p[0], p[1], p[2] || 3.5, '#f59e0b', '#b45309', 1);
    }).join('');
  }

  var G1_PICKS = [
    q('Ít hơn 20 mẩu', 'Fewer than 20 scraps'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 20 mẩu', 'More than 20 scraps')
  ];
  var G2_PICKS = [
    q('A. Đĩa bám', 'A. Suction disc'),
    q('B. Cá mập', 'B. Shark'),
    q('C. Giáp xác nhỏ', 'C. Small crustacean')
  ];

  /* Trò 1: dãy [1, 0, 0, 2, 2, 1] */
  var G1_CASES = [
    {
      id: 'f1', answer: 1, opts: G1_PICKS,
      ask: q('Giả sử cá ép đổi chỗ từ bên trái qua bên phải bụng cá mập.', 'Suppose the remora moves from the left side to the right side of the shark’s belly.'),
      why: q('Gần như vẫn khoảng 20 mẩu: đổi bên bụng không làm đổi lượng mồi cá mập kiếm được.', 'Still around 20 scraps: switching sides does not change how much prey the shark catches.'),
      tag: q('đổi từ bên trái qua phải', 'moves left to right side'),
      resTag: q('gần như vẫn ~20 mẩu', 'still about 20 scraps'),
      scene: function (rev) {
        return shark(106, 94, 0.88) + remora(146, 148, 0.88) +
          S.arrow(132, 158, 144, 158, BLUE, 3) +
          (rev ? scraps([[82, 136], [94, 148], [108, 140]]) : '');
      }
    },
    {
      id: 'f2', answer: 0, opts: G1_PICKS,
      ask: q('Giả sử cả ngày hôm đó cá mập không bắt được con mồi nào.', 'Suppose the shark catches no prey at all during the whole day.'),
      why: q('Ít hơn 20 mẩu: cá mập không ăn mồi nên không rơi mẩu vụn cho cá ép.', 'Fewer than 20 scraps: no prey caught means no falling food scraps.'),
      tag: q('cả ngày không bắt được mồi', 'no prey caught all day'),
      resTag: q('ít hơn 20 mẩu', 'fewer than 20 scraps'),
      scene: function (rev) {
        return shark(110, 96, 0.88) + remora(152, 150, 0.88) +
          (rev ? path('M62,128 L82,148 M82,128 L62,148', RED, 3) : '');
      }
    },
    {
      id: 'f3', answer: 0, opts: G1_PICKS,
      ask: q('Giả sử có thêm 5 con cá ép khác cùng bám và tranh ăn mẩu vụn.', 'Suppose 5 more remoras ride along and compete for the scraps.'),
      why: q('Ít hơn 20 mẩu: cùng lượng vụn mà thêm 5 con chia nhau nên mỗi con ăn ít đi.', 'Fewer than 20 scraps: 5 extra remoras share the same scraps, leaving less per fish.'),
      tag: q('thêm 5 con cá ép tranh ăn', '5 more remoras compete'),
      resTag: q('ít hơn 20 mẩu', 'fewer than 20 scraps'),
      scene: function (rev) {
        return shark(106, 90, 0.86) +
          remora(120, 144, 0.68) + remora(176, 144, 0.68) + remora(148, 162, 0.68) +
          remora(204, 162, 0.68) + remora(92, 162, 0.68) + remora(230, 144, 0.68) +
          (rev ? scraps([[82, 138], [94, 146]]) : '');
      }
    },
    {
      id: 'f4', answer: 2, opts: G1_PICKS,
      ask: q('Giả sử hôm đó cá mập bắt được 2 con mồi lớn thay vì chỉ 1 con.', 'Suppose the shark catches 2 large prey that day instead of 1.'),
      why: q('Nhiều hơn 20 mẩu: cá mập ăn nhiều mồi hơn nên rơi ra nhiều mẩu vụn hơn.', 'More than 20 scraps: catching more prey drops more food scraps.'),
      tag: q('cá mập bắt được 2 mồi lớn', 'shark catches 2 big prey'),
      resTag: q('nhiều hơn 20 mẩu', 'more than 20 scraps'),
      scene: function (rev) {
        return shark(124, 94, 0.88) + remora(164, 146, 0.86) +
          ellipse(58, 116, 20, 10, '#64748b', LINE, 1.5) +
          ellipse(64, 146, 20, 10, '#64748b', LINE, 1.5) +
          (rev ? scraps([[88, 114], [98, 130], [92, 148], [108, 136], [102, 156]]) : '');
      }
    },
    {
      id: 'f5', answer: 2, opts: G1_PICKS,
      ask: q('Giả sử trên da con cá mập hôm đó có nhiều giáp xác nhỏ bám hơn.', 'Suppose the shark’s skin carries more small crustaceans that day.'),
      why: q('Nhiều hơn 20 mẩu: ngoài mẩu vụn, cá ép còn ăn thêm giáp xác nhỏ trên da.', 'More than 20 scraps: the remora also eats the extra small crustaceans on the skin.'),
      tag: q('da cá mập thêm giáp xác nhỏ', 'more crustaceans on skin'),
      resTag: q('nhiều hơn 20 mẩu', 'more than 20 scraps'),
      scene: function (rev) {
        return shark(106, 94, 0.88) + remora(154, 148, 0.86) +
          crustDots([[146, 118], [166, 110], [186, 120], [204, 114], [224, 122], [176, 130]]) +
          (rev ? scraps([[110, 150], [126, 158], [140, 148]]) : '');
      }
    },
    {
      id: 'f6', answer: 1, opts: G1_PICKS,
      ask: q('Giả sử một chiếc ghe chạy ngang trên mặt nước ở tít phía xa.', 'Suppose a boat passes on the surface far away in the distance.'),
      why: q('Gần như vẫn khoảng 20 mẩu: ghe ở tít xa không làm đổi thức ăn của cá ép.', 'Still around 20 scraps: a distant boat does not change the remora’s food.'),
      tag: q('ghe chạy ngang tít phía xa', 'boat passes far away'),
      resTag: q('gần như vẫn ~20 mẩu', 'still about 20 scraps'),
      scene: function (rev) {
        return path('M286,68 L344,68 L334,82 L296,82 Z', LINE, 1.8, '#cbd5e1') +
          shark(96, 98, 0.88) + remora(136, 150, 0.86) +
          (rev ? scraps([[74, 140], [84, 152], [96, 144]]) : '');
      }
    }
  ];

  /* Trò 2: dãy [0, 2, 2, 1, 1, 0] */
  var G2_CASES = [
    {
      id: 'p1', answer: 0, opts: G2_PICKS,
      ask: q('Thứ nào do vây lưng của cá ép biến đổi mà thành?', 'Which one formed from a modified dorsal fin of the remora?'),
      why: q('A. Đĩa bám hình bầu dục có nhiều vạch ngang do vây lưng cá ép biến đổi thành.', 'A. The oval ribbed suction disc formed from the remora’s dorsal fin.'),
      tag: q('biến đổi từ vây lưng cá ép', 'formed from dorsal fin'),
      resTag: q('A. đĩa bám', 'A. suction disc'),
      scene: function (rev) {
        return rev ? discBig(200, 122) : (remora(140, 108, 1.6) + S.t(200, 82, '?', '?', { size: 32, weight: 800, fill: RED }));
      }
    },
    {
      id: 'p2', answer: 2, opts: G2_PICKS,
      ask: q('Thứ nào là một món ăn quen thuộc của cá ép trên da vật chủ?', 'Which one is a regular food item of the remora on the host’s skin?'),
      why: q('C. Giáp xác nhỏ bám trên da cá mập là món cá ép hay rỉa ăn.', 'C. Small crustaceans on the shark’s skin are eaten by the remora.'),
      tag: q('một món ăn của cá ép', 'a food item for remoras'),
      resTag: q('C. giáp xác nhỏ', 'C. small crustacean'),
      scene: function (rev) {
        return rev
          ? crustDots([[154, 118, 8], [186, 106, 8], [218, 122, 8], [248, 110, 8]])
          : (remora(108, 112, 1.2) + rect(238, 84, 72, 64, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') + S.t(274, 126, '?', '?', { size: 32, weight: 800, fill: RED }));
      }
    },
    {
      id: 'p3', answer: 2, opts: G2_PICKS,
      ask: q('Thứ nào sống kí sinh trên da con vật lớn dưới biển?', 'Which one lives as a parasite on the skin of large sea animals?'),
      why: q('C. Giáp xác nhỏ sống kí sinh trên da cá mập và bị cá ép ăn bớt.', 'C. Small crustaceans live as parasites on shark skin and get eaten by remoras.'),
      tag: q('sống kí sinh trên da vật lớn', 'parasite on large host skin'),
      resTag: q('C. giáp xác nhỏ', 'C. small crustacean'),
      scene: function (rev) {
        return shark(54, 92, 0.88) + (rev
          ? crustDots([[104, 116, 6], [128, 110, 6], [152, 118, 6], [174, 112, 6]])
          : (rect(268, 86, 76, 64, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') + S.t(306, 128, '?', '?', { size: 32, weight: 800, fill: RED })));
      }
    },
    {
      id: 'p4', answer: 1, opts: G2_PICKS,
      ask: q('Con vật nào chở cá ép đi xa mà cá ép ít phải tự bơi?', 'Which one carries the remora far so it barely has to swim?'),
      why: q('B. Cá mập bơi khoẻ, chở cá ép đi xa khi cá ép bám trên mình nó.', 'B. The shark swims strongly and carries the attached remora long distances.'),
      tag: q('chở cá ép đi xa', 'carries the remora far'),
      resTag: q('B. cá mập', 'B. shark'),
      scene: function (rev) {
        return rev
          ? (shark(104, 96, 0.88) + remora(148, 150, 0.85))
          : (remora(154, 142, 0.9) + rect(120, 72, 152, 54, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') + S.t(196, 110, '?', '?', { size: 32, weight: 800, fill: RED }));
      }
    },
    {
      id: 'p5', answer: 1, opts: G2_PICKS,
      ask: q('Con vật nào làm rơi mẩu vụn thức ăn lúc ăn mồi dưới biển?', 'Which one drops food scraps while eating prey in the sea?'),
      why: q('B. Cá mập xé mồi làm rơi nhiều mẩu vụn để cá ép rời ra ăn.', 'B. The shark drops food scraps when eating prey for the remora to grab.'),
      tag: q('làm rơi mẩu vụn lúc ăn mồi', 'drops food scraps when eating'),
      resTag: q('B. cá mập', 'B. shark'),
      scene: function (rev) {
        return scraps([[86, 128], [98, 140], [110, 124], [118, 144]]) + (rev
          ? shark(132, 96, 0.88)
          : (rect(156, 76, 144, 68, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') + S.t(228, 120, '?', '?', { size: 32, weight: 800, fill: RED })));
      }
    },
    {
      id: 'p6', answer: 0, opts: G2_PICKS,
      ask: q('Bộ phận nào nằm ngay trên đỉnh đầu con cá ép?', 'Which part sits right on top of the remora’s head?'),
      why: q('A. Đĩa bám nằm trên đỉnh đầu cá ép, giúp miệng cá vẫn rảnh để ăn.', 'A. The suction disc sits on top of the remora’s head, leaving its mouth free.'),
      tag: q('nằm trên đỉnh đầu cá ép', 'sits on top of remora head'),
      resTag: q('A. đĩa bám', 'A. suction disc'),
      scene: function (rev) {
        return remora(136, 124, 1.55) + (rev
          ? circle(170, 130, 22, 'none', DISC, 3)
          : S.t(170, 84, '?', '?', { size: 32, weight: 800, fill: RED }));
      }
    }
  ];

  var GAMES = [
    {
      id: 'food', task: 'b8ep-t1',
      name: q('Cá ép kiếm được nhiều hay ít mồi?', 'Does the remora get more or less food?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với bữa mẫu (một cá ép bám một cá mập, ăn 20 mẩu). Con đoán lượng mồi đổi ra sao.',
        'Each case changes one thing from a supposed sample day (1 remora on 1 shark, 20 scraps). Guess how food changes.'),
      cases: G1_CASES
    },
    {
      id: 'part', task: 'b8ep-t2',
      name: q('Đây là thứ nào?', 'Which one is this?'),
      rule: q('Đọc mô tả từng bộ phận hay loài vật rồi chọn đúng A. Đĩa bám, B. Cá mập hay C. Giáp xác nhỏ.',
        'Read each clue and choose A. Suction disc, B. Shark, or C. Small crustacean.'),
      cases: G2_CASES
    }
  ];
  var NEED = 4;

  function draw(c, rev) {
    var out = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
      rect(14, 16, 372, 174, WATER, SLATE, 2, 12) + c.scene(rev);
    if (rev && c.resTag) {
      out += '<g class="found">' + rect(28, 18, 344, 34, '#ffffff', BLUE, 2, 8) +
        S.t(200, 42, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: BLUE }) + '</g>';
    }
    out += S.t(200, 226, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    return out;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-remora-w', '.b8ep .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ep .wk-seg{flex-wrap:wrap}.b8ep .wk-seg button{min-height:46px;min-width:48px}.b8ep .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ep'), redraw = [];
    container.appendChild(wrap);

    function makeBtns(values, look, press) {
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
      return btns.map(function (b) { return b.el; });
    }

    var pic = S.create(400, 256, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(h('div.wk-group', null, [
      h('span.wk-label', null, [bi(q('Con chọn trò nào?', 'Which game?'))]),
      h('div.wk-seg', { role: 'group', 'data-role': 'mode' }, makeBtns([0, 1],
        function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
        function (i) { st.game = i; }))
    ]));
    wrap.appendChild(h('div.wk-group', null, [
      h('span.wk-label', null, [bi(q('Câu số', 'Case'))]),
      h('div.wk-seg', { role: 'group', 'data-role': 'case' }, makeBtns([0, 1, 2, 3, 4, 5],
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
        }))
    ]));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(h('div.wk-group', null, [
      h('span.wk-label', null, [bi(q('Con đoán', 'Your guess'))]),
      h('div.wk-seg', { role: 'group', 'data-role': 'pick' }, makeBtns([0, 1, 2],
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
        }))
    ]));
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
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, circle: circle, ellipse: ellipse, shark: shark, remora: remora, discBig: discBig, crustDots: crustDots, scraps: scraps }
  };
  KL.registerWidget('b8-remora/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
