/* Widget: c8-brass-urn/lab — Hai trò đoán trước về chùi lư đồng bằng nước chanh:
 * 1) "Mau sạch hay lâu sạch?" (6 ca giả sử đổi một yếu tố so với miếng đồng thau mẫu 5 phút)
 * 2) "Chất nào đây?" (6 mô tả nhận diện đồng thau, oxide của đồng, muối của đồng)
 * Tất cả hình đều dùng KL.svg (SVG tự vẽ, cỡ chữ >= 22). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    GOLD = '#facc15', GOLD_ST = '#a16207', DULL = '#78350f', DULL_ST = '#451a03',
    LEMON = '#fef08a', LEMON_ST = '#ca8a04', LIME = '#22c55e',
    OXY = '#3b82f6', PATINA = '#14b8a6';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giây|g|mg|%|miếng|câu|lần|giọt|ngày)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|s|g|mg|%|pieces?|cases?|times?|drops?|days?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, ht, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht +
      '" rx="' + (rx || 0) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }

  /* Low brass urn with lid, 2 handles, 3 legs; bright = gold, tarnished = dark brown */
  function urn(cx, cy, bright, scale) {
    var k = scale || 1;
    var fill = bright ? GOLD : DULL, st = bright ? GOLD_ST : DULL_ST;
    var s = '';
    /* 3 legs */
    s += path('M' + (cx - 20 * k) + ',' + (cy + 20 * k) + ' L' + (cx - 26 * k) + ',' + (cy + 36 * k), st, 4.5 * k) +
      path('M' + cx + ',' + (cy + 22 * k) + ' L' + cx + ',' + (cy + 38 * k), st, 4.5 * k) +
      path('M' + (cx + 20 * k) + ',' + (cy + 20 * k) + ' L' + (cx + 26 * k) + ',' + (cy + 36 * k), st, 4.5 * k);
    /* 2 handles */
    s += path('M' + (cx - 32 * k) + ',' + (cy - 8 * k) + ' Q' + (cx - 46 * k) + ',' + cy + ' ' + (cx - 30 * k) + ',' + (cy + 12 * k), st, 3.2 * k) +
      path('M' + (cx + 32 * k) + ',' + (cy - 8 * k) + ' Q' + (cx + 46 * k) + ',' + cy + ' ' + (cx + 30 * k) + ',' + (cy + 12 * k), st, 3.2 * k);
    /* Body */
    s += oval(cx, cy + 4 * k, 32 * k, 22 * k, fill, st, 2);
    /* Lid + knob */
    s += oval(cx, cy - 16 * k, 26 * k, 8 * k, fill, st, 1.8) +
      dot(cx, cy - 26 * k, 5.5 * k, fill, st);
    return s;
  }

  /* Brass strip with thin dark brown oxide coat on top */
  function brassStrip(x, y, w, oxH) {
    return rect(x, y + (oxH || 8), w, 24, GOLD, GOLD_ST, 1.8, 3) +
      rect(x, y, w, oxH || 8, DULL, DULL_ST, 1.6, 2);
  }

  /* Half lemon: green circle with yellow interior */
  function halfLemon(cx, cy, r) {
    return dot(cx, cy, r, LIME, GREEN) +
      dot(cx, cy, r * 0.78, LEMON, LEMON_ST) +
      path('M' + (cx - r * 0.6) + ',' + cy + ' H' + (cx + r * 0.6) +
        ' M' + cx + ',' + (cy - r * 0.6) + ' V' + (cy + r * 0.6), LEMON_ST, 1.2);
  }

  /* Lemon drop */
  function drop(cx, cy, r) {
    var s = r || 7;
    return path('M' + cx + ',' + (cy - s * 1.4) + ' Q' + (cx + s) + ',' + cy + ' ' + cx + ',' + (cy + s) +
      ' Q' + (cx - s) + ',' + cy + ' ' + cx + ',' + (cy - s * 1.4) + ' Z', LEMON_ST, 1.6, LEMON);
  }

  /* Game 1 pictures: BEFORE guess shows only the change; AFTER guess shows cleaning time vs 5 min */
  function g1Pic(ci, revealed) {
    var s = rect(14, 16, 372, 174, '#f8fafc', LINE, 2, 10);
    if (!revealed) {
      if (ci === 0) {
        /* 3x thicker tarnish layer */
        s += brassStrip(100, 108, 200, 24) + drop(200, 74, 8) +
          lab(200, 226, 'lớp xỉn dày gấp ba', 'tarnish 3 times thicker', RED);
      } else if (ci === 1) {
        /* Warmer lemon juice */
        s += brassStrip(100, 124, 200, 9) + drop(200, 88, 9) +
          path('M176,68 Q182,58 176,48 M200,66 Q206,56 200,46 M224,68 Q230,58 224,48', RED, 2.2) +
          lab(200, 226, 'nước chanh ấm hơn', 'warmer lemon juice', AMBER);
      } else if (ci === 2) {
        /* More concentrated lemon juice */
        s += brassStrip(100, 124, 200, 9) +
          halfLemon(148, 66, 20) + halfLemon(252, 66, 20) +
          drop(180, 98, 7) + drop(200, 102, 7) + drop(220, 98, 7) +
          lab(200, 226, 'nước chanh đặc hơn', 'stronger lemon juice', AMBER);
      } else if (ci === 3) {
        /* Different tray colour */
        s += rect(74, 114, 252, 48, '#dbeafe', BLUE, 2.2, 6) +
          brassStrip(112, 122, 176, 9) + drop(200, 84, 8) +
          lab(200, 226, 'đổi màu cái khay đựng', 'switched tray colour', BLUE);
      } else if (ci === 4) {
        /* Different notebook */
        s += brassStrip(68, 122, 150, 9) + drop(143, 86, 8) +
          rect(254, 72, 78, 80, '#fef3c7', AMBER, 2, 5) +
          path('M268,94 H318 M268,112 H318 M268,130 H304', AMBER, 2) +
          lab(200, 226, 'đổi cuốn sổ ghi chép', 'switched the notebook', AMBER);
      } else {
        /* Diluted with lots of plain water */
        s += brassStrip(100, 124, 200, 9) +
          drop(164, 86, 7) +
          dot(208, 76, 8, '#bae6fd', BLUE) + dot(234, 92, 8, '#bae6fd', BLUE) + dot(252, 72, 8, '#bae6fd', BLUE) +
          lab(200, 226, 'pha thêm nhiều nước lã', 'diluted with plain water', BLUE);
      }
      return S.card(s, 260);
    }
    var out = '<g class="found">';
    if (ci === 0) {
      out += brassStrip(100, 108, 200, 24) +
        lab(200, 226, 'lâu hơn 5 phút (~12 phút)', 'slower than 5 min (~12 min)', RED);
    } else if (ci === 1) {
      out += rect(100, 122, 200, 28, GOLD, GOLD_ST, 2, 3) +
        lab(200, 226, 'mau hơn 5 phút (~3 phút)', 'faster than 5 min (~3 min)', GREEN);
    } else if (ci === 2) {
      out += rect(100, 122, 200, 28, GOLD, GOLD_ST, 2, 3) +
        lab(200, 226, 'mau hơn 5 phút (~3 phút)', 'faster than 5 min (~3 min)', GREEN);
    } else if (ci === 3) {
      out += rect(74, 114, 252, 48, '#dbeafe', BLUE, 2.2, 6) +
        rect(112, 124, 176, 26, GOLD, GOLD_ST, 2, 3) +
        lab(200, 226, 'vẫn quanh 5 phút', 'still around 5 min', BLUE);
    } else if (ci === 4) {
      out += rect(68, 124, 150, 26, GOLD, GOLD_ST, 2, 3) +
        rect(254, 72, 78, 80, '#fef3c7', AMBER, 2, 5) +
        lab(200, 226, 'vẫn quanh 5 phút', 'still around 5 min', BLUE);
    } else {
      out += brassStrip(100, 124, 200, 9) +
        lab(200, 226, 'lâu hơn 5 phút (~11 phút)', 'slower than 5 min (~11 min)', RED);
    }
    out += '</g>';
    return S.card(s + out, 260);
  }

  /* Game 2 pictures: identify brass / copper oxide / copper salt */
  function g2Pic(ci, revealed) {
    var s = rect(14, 16, 372, 174, '#f8fafc', LINE, 2, 10);
    if (ci === 0) {
      /* Cut-open old urn showing golden brass inside */
      s += urn(140, 104, false, 0.95) +
        S.arrow(192, 104, 234, 104, AMBER, 3.5) +
        rect(248, 78, 96, 52, GOLD, GOLD_ST, 2.2, 4) +
        rect(248, 74, 96, 8, DULL, DULL_ST, 1.5, 2);
    } else if (ci === 1) {
      /* Acid drop hitting dark brown layer -> soluble product */
      s += brassStrip(92, 122, 216, 12) +
        drop(174, 76, 8) + drop(226, 76, 8) +
        dot(186, 114, 5, '#38bdf8', BLUE) + dot(214, 114, 5, '#38bdf8', BLUE);
    } else if (ci === 2) {
      /* Washed away in rinse water */
      s += rect(92, 130, 216, 26, GOLD, GOLD_ST, 2, 3) +
        path('M110,96 Q155,80 200,96 Q245,112 290,96', '#0ea5e9', 4) +
        dot(164, 92, 5, '#38bdf8', BLUE) + dot(228, 98, 5, '#38bdf8', BLUE);
    } else if (ci === 3) {
      /* Thin dark brown-black outer layer */
      s += brassStrip(92, 112, 216, 12) +
        S.arrow(200, 62, 200, 104, RED, 3.5);
    } else if (ci === 4) {
      /* Blue oxygen dots hitting copper surface */
      s += brassStrip(92, 124, 216, 10) +
        dot(132, 62, 7, OXY, BLUE) + dot(200, 56, 7, OXY, BLUE) + dot(268, 62, 7, OXY, BLUE) +
        S.arrow(132, 76, 132, 114, BLUE, 2.5) + S.arrow(200, 70, 200, 114, BLUE, 2.5) + S.arrow(268, 76, 268, 114, BLUE, 2.5);
    } else {
      /* Mixture of Cu + Zn cast into golden urn */
      s += dot(96, 98, 22, '#ea580c', '#9a3412') + dot(154, 98, 18, '#cbd5e1', SLATE) +
        S.arrow(188, 98, 226, 98, AMBER, 3.5) +
        urn(294, 104, true, 0.95);
    }
    var cap = revealed
      ? '<g class="found">' + lab(200, 226,
        ['đồng thau', 'muối của đồng', 'muối của đồng', 'oxide của đồng', 'oxide của đồng', 'đồng thau'][ci],
        ['brass', 'copper salt', 'copper salt', 'copper oxide', 'copper oxide', 'brass'][ci],
        GREEN) + '</g>'
      : lab(200, 226, 'đây là chất nào?', 'which substance is this?', BLUE);
    return S.card(s + cap, 260);
  }

  var GAMES = [
    {
      name: q('Mau sạch hay lâu sạch?', 'Faster or slower to clean?'),
      picks: [
        q('Mau hơn 5 phút', 'Faster than 5 min'),
        q('Gần như vẫn thế', 'Almost the same'),
        q('Lâu hơn 5 phút', 'Slower than 5 min')
      ],
      cases: [
        { id: 'c0', answer: 2,
          ask: q('Giả sử miếng đồng thau mẫu sạch trong 5 phút. Nếu lớp xỉn dày gấp ba lần thì sao?', 'Suppose the test brass clears in 5 min. What if the tarnish layer is 3 times thicker?'),
          why: q('Giả sử cần quanh 12 phút: lớp oxide dày gấp ba cần nhiều thời gian hơn để acid hoà tan hết.', 'Suppose it takes ~12 min: a layer 3 times thicker needs more time for acid to dissolve.') },
        { id: 'c1', answer: 0,
          ask: q('Giả sử miếng đồng thau mẫu sạch trong 5 phút. Nếu dùng nước chanh ấm hơn thì sao?', 'Suppose the test brass clears in 5 min. What if the lemon juice is warmer?'),
          why: q('Giả sử chỉ mất quanh 3 phút: dung dịch ấm làm phản ứng giữa acid và lớp oxide diễn ra nhanh hơn.', 'Suppose it takes ~3 min: warmer liquid speeds up the reaction between acid and oxide.') },
        { id: 'c2', answer: 0,
          ask: q('Giả sử miếng đồng thau mẫu sạch trong 5 phút. Nếu dùng nước chanh đặc hơn thì sao?', 'Suppose the test brass clears in 5 min. What if the lemon juice is more concentrated?'),
          why: q('Giả sử chỉ mất quanh 3 phút: nước chanh đặc có nhiều acid hơn nên hoà tan lớp xỉn mau hơn.', 'Suppose it takes ~3 min: stronger lemon juice has more acid, clearing tarnish faster.') },
        { id: 'c3', answer: 1,
          ask: q('Giả sử miếng đồng thau mẫu sạch trong 5 phút. Nếu đổi sang đặt miếng đồng trên khay màu xanh thì sao?', 'Suppose the test brass clears in 5 min. What if you switch to a blue tray underneath?'),
          why: q('Giả sử vẫn quanh 5 phút: màu cái khay bên dưới không đổi tốc độ phản ứng trên mặt đồng.', 'Suppose it stays ~5 min: tray colour does not change how fast acid reacts with tarnish.') },
        { id: 'c4', answer: 1,
          ask: q('Giả sử miếng đồng thau mẫu sạch trong 5 phút. Nếu đổi cuốn sổ ghi chép sang cuốn mới thì sao?', 'Suppose the test brass clears in 5 min. What if you switch to a different notebook?'),
          why: q('Giả sử vẫn quanh 5 phút: cuốn sổ ghi chép không tác động gì tới miếng đồng hay nước chanh.', 'Suppose it stays ~5 min: switching notebooks has no effect on the brass or lemon juice.') },
        { id: 'c5', answer: 2,
          ask: q('Giả sử miếng đồng thau mẫu sạch trong 5 phút. Nếu nước chanh bị pha thêm nhiều nước lã thì sao?', 'Suppose the test brass clears in 5 min. What if the lemon juice is diluted with lots of plain water?'),
          why: q('Giả sử phải mất quanh 11 phút: pha loãng làm giảm lượng acid nên lớp xỉn tan chậm hơn nhiều.', 'Suppose it takes ~11 min: adding plain water weakens the acid so tarnish dissolves slower.') }
      ],
      pic: g1Pic
    },
    {
      name: q('Chất nào đây?', 'Which substance is this?'),
      picks: [
        q('A: Đồng thau', 'A: Brass'),
        q('B: Oxide của đồng', 'B: Copper oxide'),
        q('C: Muối của đồng', 'C: Copper salt')
      ],
      cases: [
        { id: 'd0', answer: 0,
          ask: q('Phần kim loại màu vàng kim nằm bên trong khi cưa đôi một cái lư cũ.', 'The golden metal inside when an old tarnished urn is cut in half.'),
          why: q('Bên trong lớp xỉn mỏng vẫn là phần đồng thau màu vàng kim ban đầu.', 'Beneath the thin tarnish sits the original golden brass.') },
        { id: 'd1', answer: 2,
          ask: q('Chất tan trong nước, sinh ra khi acid trong chanh tác dụng với lớp nâu đen.', 'The water-soluble substance formed when acid reacts with the dark brown coat.'),
          why: q('Acid phản ứng với oxide base của đồng tạo thành muối của đồng tan trong nước và nước.', 'Acid reacts with copper oxide to form a water-soluble copper salt and water.') },
        { id: 'd2', answer: 2,
          ask: q('Chất theo nước rửa trôi đi sau khi lau lư bằng nước chanh.', 'The substance carried away in the rinse water after wiping with lemon juice.'),
          why: q('Muối của đồng sinh ra tan được trong nước nên theo khăn và nước rửa trôi đi.', 'The newly formed copper salt dissolves in water and washes off cleanly.') },
        { id: 'd3', answer: 1,
          ask: q('Lớp rất mỏng màu nâu đen phủ bên ngoài làm lư mất vẻ sáng bóng.', 'The very thin dark brown-black outer coat that makes the urn look dull.'),
          why: q('Lớp nâu đen ở mặt ngoài chính là copper(II) oxide (oxide của đồng).', 'That thin dark brown-black surface layer is copper(II) oxide.') },
        { id: 'd4', answer: 1,
          ask: q('Chất tạo ra khi đồng ở mặt lư gặp oxygen trong không khí lâu ngày.', 'The substance formed when surface copper meets oxygen in air over time.'),
          why: q('Đồng tác dụng chậm với oxygen tạo lớp oxide của đồng màu nâu đen.', 'Copper reacts slowly with oxygen in air to form dark brown copper oxide.') },
        { id: 'd5', answer: 0,
          ask: q('Hỗn hợp đồng trộn với kẽm đem đúc thành chiếc lư màu vàng.', 'The mixture of copper and zinc cast together to form the golden urn.'),
          why: q('Đồng thau là hợp kim của đồng và kẽm nên có màu vàng đặc trưng.', 'Brass is an alloy of copper and zinc, giving it its golden colour.') }
      ],
      pic: g2Pic
    }
  ];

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

  var NEED = 4, TASKS = ['c8ld-t1', 'c8ld-t2'];
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-brass-urn-w', '.c8ld .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ld .wk-seg{flex-wrap:wrap}.c8ld .wk-seg button{min-height:46px;min-width:48px}.c8ld .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8ld'), redraw = [];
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

    var pic = KL.svg.create(400, 260, {
      alt: q('Hình minh hoạ miếng đồng thau giả sử hoặc nhận diện chất cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed brass strip or substance identification picture for the chosen case. Result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game], g = GAMES[st.game];
      return { pressed: !!s && s.pick === i, label: g.picks[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(TASKS[g]);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(now().ask));
      var raw = GAMES[st.game].pic(st.at[st.game], !!st.shown[st.game]);
      var inner = raw.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      pic.innerHTML = inner;
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, oval: oval, urn: urn, brassStrip: brassStrip, halfLemon: halfLemon, drop: drop }
  };
  KL.registerWidget('c8-brass-urn/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
