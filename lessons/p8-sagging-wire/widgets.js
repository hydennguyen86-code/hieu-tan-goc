/* Widget for p8-sagging-wire: (1) change one thing from an assumed sample (noon 35 °C,
 * midpoint 10 m above ground) and predict whether the wire hangs closer to ground,
 * about the same, or farther from ground;
 * (2) read a power-line fact and pick A (wire weight), B (thermal expansion), or C (electric current).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [1, 0, 0, 2, 2, 1]. Game 2 answer sequence: [0, 2, 2, 1, 1, 0]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|kN|°C|phút|lần|bữa|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|kN|°C|min|times?|days?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG string drawing helpers ---------- */
  var INK = '#0f172a', BLUE = '#2563eb', WIRE = '#1d4ed8', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706', SUN = '#f59e0b', PURPLE = '#7c3aed',
    SLATE = '#64748b', POLE = '#94a3b8', LINE = '#334155', GROUND = '#d6c3a5';

  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) +
      '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function span(x1, x2, topY, groundY, sagDepth, wireW) {
    var midX = Math.round((x1 + x2) / 2);
    var ctrlY = topY + Math.round(sagDepth * 2);
    return rect(x1 - 10, groundY, (x2 - x1) + 20, 14, GROUND, '#a16207', 1.4, 3) +
      rect(x1 - 5, topY, 10, groundY - topY, POLE, SLATE, 1.6, 2) +
      rect(x2 - 5, topY, 10, groundY - topY, POLE, SLATE, 1.6, 2) +
      path('M' + x1 + ',' + (topY + 4) + ' Q' + midX + ',' + ctrlY + ' ' + x2 + ',' + (topY + 4), WIRE, wireW || 3.2);
  }
  function gapArrow(cx, y1, y2) {
    return path('M' + cx + ',' + y1 + ' V' + y2, PURPLE, 2.5) +
      path('M' + (cx - 5) + ',' + (y1 + 6) + ' L' + cx + ',' + y1 + ' L' + (cx + 5) + ',' + (y1 + 6), PURPLE, 2.2) +
      path('M' + (cx - 5) + ',' + (y2 - 6) + ' L' + cx + ',' + y2 + ' L' + (cx + 5) + ',' + (y2 - 6), PURPLE, 2.2);
  }
  function sun(cx, cy, r) {
    return circle(cx, cy, r || 12, '#facc15', SUN, 2);
  }

  /* ---------- Game 1: Dây gần đất hay xa đất hơn? [1, 0, 0, 2, 2, 1] ---------- */
  var SAG_OPTS = [
    q('Gần đất hơn', 'Closer to ground'),
    q('Gần như vẫn thế', 'About the same'),
    q('Xa đất hơn', 'Farther from ground')
  ];
  var SAG_RES = [
    q('gần đất hơn', 'closer to ground'),
    q('gần như vẫn thế', 'about the same'),
    q('xa đất hơn', 'farther from ground')
  ];
  var SAG = [
    {
      id: 's1', game: 'sag', kind: 'paint', answer: 1, opts: SAG_OPTS,
      tag: q('sơn lại chân cột', 'repaint pole base'),
      ask: q('So với bữa mẫu giả sử (trưa 35 °C, điểm giữa cách đất 10 m), thợ chỉ sơn lại chân cột điện. Điểm giữa dây sẽ thế nào?',
        'Compared with the assumed sample (noon 35 °C, midpoint 10 m high), workers only repaint the pole base. How does wire height change?'),
      why: q('Giả sử vẫn ~10 m: sơn chân cột không làm dây điện nóng thêm hay dài thêm.',
        'Supposed ~10 m: painting the pole base does not warm or lengthen the wire.')
    },
    {
      id: 's2', game: 'sag', kind: 'hotter', answer: 0, opts: SAG_OPTS,
      tag: q('trời nóng thêm 5 °C', 'air 5 °C hotter'),
      ask: q('So với bữa mẫu giả sử 35 °C, hôm nay trời nắng gắt và nóng thêm 5 °C nữa. Điểm giữa dây sẽ thế nào?',
        'Compared with the 35 °C assumed sample, today is 5 °C hotter in harsh sun. How does wire height change?'),
      why: q('Giả sử còn ~9,8 m: dây nóng thêm nên nở dài thêm và võng gần đất hơn.',
        'Supposed ~9.8 m: the warmer wire expands longer and sags closer to ground.')
    },
    {
      id: 's3', game: 'sag', kind: 'highCur', answer: 0, opts: SAG_OPTS,
      tag: q('dòng điện gấp rưỡi', 'current 1.5x stronger'),
      ask: q('Trời vẫn 35 °C như bữa mẫu giả sử, nhưng dòng điện qua dây mạnh gấp rưỡi. Điểm giữa dây sẽ thế nào?',
        'Air is still 35 °C like the sample, but electric current in the wire is 1.5x stronger. How does wire height change?'),
      why: q('Giả sử còn ~9,7 m: dòng điện mạnh làm dây nóng thêm nên võng gần đất hơn.',
        'Supposed ~9.7 m: stronger current warms the wire more, so it hangs lower.')
    },
    {
      id: 's4', game: 'sag', kind: 'dawn', answer: 2, opts: SAG_OPTS,
      tag: q('sáng sớm 22 °C', 'cool dawn 22 °C'),
      ask: q('Thay vì trưa 35 °C như bữa mẫu giả sử, lúc sáng sớm trời mát chỉ 22 °C. Điểm giữa dây sẽ thế nào?',
        'Instead of 35 °C at noon like the sample, cool dawn air is only 22 °C. How does wire height change?'),
      why: q('Giả sử lên ~10,5 m: trời mát hơn làm dây nguội, co ngắn lại và xa đất hơn.',
        'Supposed ~10.5 m: cooler air shrinks the wire slightly so it sits higher.')
    },
    {
      id: 's5', game: 'sag', kind: 'halfCur', answer: 2, opts: SAG_OPTS,
      tag: q('dòng điện còn một nửa', 'current cut in half'),
      ask: q('Trời vẫn 35 °C như bữa mẫu giả sử, nhưng dòng điện qua dây giảm còn một nửa. Điểm giữa dây sẽ thế nào?',
        'Air is still 35 °C like the sample, but electric current in the wire drops in half. How does wire height change?'),
      why: q('Giả sử lên ~10,3 m: dòng điện nhỏ đi nên dây bớt nóng và xa đất hơn.',
        'Supposed ~10.3 m: smaller current warms the wire less, so it stays higher.')
    },
    {
      id: 's6', game: 'sag', kind: 'bird', answer: 1, opts: SAG_OPTS,
      tag: q('chim sẻ đậu lên dây', 'sparrow perches on wire'),
      ask: q('Trời vẫn 35 °C và dòng điện như bữa mẫu giả sử, chỉ có một con chim sẻ đậu lên dây. Điểm giữa dây sẽ thế nào?',
        'Same 35 °C and current as the sample, only one tiny sparrow perches on the wire. How does wire height change?'),
      why: q('Giả sử vẫn ~10 m: một con chim sẻ quá nhẹ so với cả nhịp dây kim loại nặng.',
        'Supposed ~10 m: one tiny sparrow is negligible compared with a heavy cable.')
    }
  ];

  /* ---------- Game 2: Điều này do đâu? [0, 2, 2, 1, 1, 0] ---------- */
  var CAUSE_OPTS = [
    q('A. Trọng lượng dây', 'A. Wire weight'),
    q('B. Nở vì nhiệt', 'B. Thermal expansion'),
    q('C. Dòng điện', 'C. Electric current')
  ];
  var CAUSE = [
    {
      id: 'd1', game: 'cause', kind: 'pullDown', answer: 0, opts: CAUSE_OPTS,
      tag: q('kéo dây cong ở giữa', 'pulls wire into curve'),
      resTag: q('A. trọng lượng dây', 'A. wire weight'),
      ask: q('Điều gì luôn kéo sợi dây điện cong xuống ở khoảng giữa hai cột?',
        'What always pulls the power line downward into a curve between two poles?'),
      why: q('Trọng lượng của chính sợi dây kim loại luôn kéo dây cong xuống ở giữa.',
        'The weight of the metal cable itself always pulls the middle downward.')
    },
    {
      id: 'd2', game: 'cause', kind: 'heatIn', answer: 2, opts: CAUSE_OPTS,
      tag: q('làm dây nóng bên trong', 'warms wire from inside'),
      resTag: q('C. dòng điện', 'C. electric current'),
      ask: q('Ngoài ánh nắng bên ngoài, điều gì làm sợi dây nóng lên từ bên trong?',
        'Besides sunlight outside, what heats the power line from the inside?'),
      why: q('Dòng điện chạy qua dây có tác dụng nhiệt, làm dây nóng lên từ bên trong.',
        'Electric current has a heating effect that warms the wire from inside.')
    },
    {
      id: 'd3', game: 'cause', kind: 'toHome', answer: 2, opts: CAUSE_OPTS,
      tag: q('đem năng lượng về nhà', 'brings energy to homes'),
      resTag: q('C. dòng điện', 'C. electric current'),
      ask: q('Thứ gì chạy dọc theo đường dây để đem năng lượng điện tới từng nhà?',
        'What flows along the power line to bring electrical energy to homes?'),
      why: q('Dòng điện chạy dọc đường dây truyền năng lượng điện tới các hộ dân.',
        'Electric current flows along the line to deliver electrical energy to homes.')
    },
    {
      id: 'd4', game: 'cause', kind: 'longer', answer: 1, opts: CAUSE_OPTS,
      tag: q('làm dây dài thêm trưa', 'lengthens wire at noon'),
      resTag: q('B. nở vì nhiệt', 'B. thermal expansion'),
      ask: q('Điều gì làm sợi dây kim loại dài thêm một chút vào buổi trưa nắng?',
        'What makes the metal wire grow slightly longer at hot noon?'),
      why: q('Sự nở vì nhiệt làm kim loại nóng lên thì dài thêm một chút.',
        'Thermal expansion makes the heated metal wire become slightly longer.')
    },
    {
      id: 'd5', game: 'cause', kind: 'dropMid', answer: 1, opts: CAUSE_OPTS,
      tag: q('hạ điểm giữa không nới', 'drops midpoint unloosened'),
      resTag: q('B. nở vì nhiệt', 'B. thermal expansion'),
      ask: q('Không ai nới dây trên cột, điều gì làm điểm giữa hạ thấp thêm hẳn?',
        'Nobody loosens the wire on the poles—what still drops the midpoint lower?'),
      why: q('Sự nở vì nhiệt làm dây dài thêm; hai đầu giữ chặt nên điểm giữa hạ sâu.',
        'Thermal expansion lengthens the wire; with ends fixed, the middle drops lower.')
    },
    {
      id: 'd6', game: 'cause', kind: 'sameHotCold', answer: 0, opts: CAUSE_OPTS,
      tag: q('nóng lạnh vẫn như nhau', 'same hot or cold'),
      resTag: q('A. trọng lượng dây', 'A. wire weight'),
      ask: q('Trong ba điều này, yếu tố nào của sợi dây vẫn y như nhau lúc nóng lẫn lúc lạnh?',
        'Among these three, which factor of the wire stays the same hot or cold?'),
      why: q('Dây vẫn là sợi dây cũ, không thêm bớt chất nên trọng lượng dây vẫn như nhau.',
        'It is the same wire with the same matter, so its weight stays unchanged.')
    }
  ];

  var GAMES = [
    {
      id: 'sag', task: 'p8vd-t1',
      name: q('Dây gần đất hay xa đất hơn?', 'Closer or farther from ground?'),
      rule: q('Mỗi ca đổi đúng một thứ so với bữa mẫu giả sử: trưa 35 °C, điểm giữa cách đất 10 m. Đoán trước rồi mới xem kết quả.',
        'Each case changes one thing from an assumed sample: noon 35 °C, midpoint 10 m high. Guess first, then see the result.'),
      cases: SAG
    },
    {
      id: 'cause', task: 'p8vd-t2',
      name: q('Điều này do đâu?', 'What causes this?'),
      rule: q('Đọc từng hiện tượng trên đường dây điện rồi chọn nguyên nhân A, B hay C đúng nhất.',
        'Read each power-line effect and choose the best cause A, B, or C.'),
      cases: CAUSE
    }
  ];

  var NEED = 4;

  function sagBadge(ans) {
    var col = ans === 0 ? RED : ans === 1 ? BLUE : GREEN;
    var bg = ans === 0 ? '#fee2e2' : ans === 1 ? '#dbeafe' : '#dcfce7';
    var s = rect(322, 82, 62, 60, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(353, 94, 353, 130, RED, 4.5);
    else if (ans === 1) s += path('M338,107 H368 M338,117 H368', BLUE, 4);
    else s += KL.svg.arrow(353, 130, 353, 94, GREEN, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'sag') {
      var sagD = done ? (c.answer === 0 ? 36 : c.answer === 2 ? 14 : 24) : 24;
      var wW = c.kind === 'highCur' ? 4.4 : c.kind === 'halfCur' ? 2.2 : 3.2;
      s += span(48, 274, 58, 174, sagD, wW);
      if (done) s += gapArrow(161, 62 + sagD, 170);

      if (c.kind === 'paint') {
        s += rect(43, 148, 10, 26, AMBER, '#92400e', 1.4, 2) +
          rect(269, 148, 10, 26, AMBER, '#92400e', 1.4, 2);
      } else if (c.kind === 'hotter') {
        s += sun(161, 34, 13);
      } else if (c.kind === 'highCur') {
        s += path('M124,78 L146,78 L140,72 M146,78 L140,84', RED, 2.5) +
          path('M164,78 L186,78 L180,72 M186,78 L180,84', RED, 2.5);
      } else if (c.kind === 'dawn') {
        s += circle(240, 34, 11, '#e0f2fe', BLUE, 2);
      } else if (c.kind === 'halfCur') {
        s += path('M144,76 L168,76 L162,71 M168,76 L162,81', GREEN, 2.2);
      } else {
        s += circle(161, 56 + sagD, 6, '#92400e', '#78350f', 1.4) +
          path('M167,' + (55 + sagD) + ' L173,' + (57 + sagD) + ' L167,' + (59 + sagD), AMBER, 1.5);
      }

      if (!done) {
        s += KL.svg.t(353, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 224, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
        s += '<g class="found" data-ans="' + c.answer + '">' + sagBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 224, SAG_RES[c.answer].vi, SAG_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: cause */
    if (c.kind === 'pullDown') {
      s += span(48, 274, 58, 174, 28, 3.2) +
        path('M161,94 V134 M154,126 L161,134 L168,126', SLATE, 3);
    } else if (c.kind === 'heatIn') {
      s += span(48, 274, 58, 174, 24, 4.2) +
        path('M130,62 Q138,50 146,62 M176,62 Q184,50 192,62', RED, 2.4);
    } else if (c.kind === 'toHome') {
      s += span(48, 274, 58, 174, 20, 3) +
        rect(142, 138, 38, 32, '#fef3c7', AMBER, 1.8, 3) +
        path('M136,138 L161,120 L186,138 Z', AMBER, 1.8, '#fde68a');
    } else if (c.kind === 'longer') {
      s += sun(161, 34, 12) + span(48, 274, 62, 174, 34, 3.2);
    } else if (c.kind === 'dropMid') {
      s += span(48, 274, 56, 174, 36, 3.2) + gapArrow(161, 96, 170);
    } else {
      s += span(48, 274, 62, 174, 22, 3) +
        sun(104, 34, 10) + circle(218, 34, 10, '#e0f2fe', BLUE, 2);
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 224, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 224, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-sagging-wire-w', '.p8vd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8vd .wk-seg{flex-wrap:wrap}.p8vd .wk-seg button{min-height:46px;min-width:48px}.p8vd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8vd'), redraw = [];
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
      alt: q('Hình nhịp dây điện giữa hai cột cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Power-line span picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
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
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) {
        if (ctx && ctx.done) ctx.done(GAMES[g].task);
        else if (ctx && ctx.completeTask) ctx.completeTask(GAMES[g].task);
      }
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
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SAG: SAG, CAUSE: CAUSE, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, circle: circle, span: span, gapArrow: gapArrow, sun: sun
    }
  };
  KL.registerWidget('p8-sagging-wire/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
