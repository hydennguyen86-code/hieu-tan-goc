/* Widget for p8-cake-thread: (1) whether a made-up change to a baseline rice-cake cut
 * (0.4 mm thread, cooled cake, 10 N pull) needs a stronger, about the same, or lighter pull;
 * (2) what six observations around thread-and-wire cutting tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|N|ngày|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|N|days?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', LEAF = '#16a34a', RICE = '#fef3c7',
    BEAN = '#facc15', WOOD = '#92400e', ORANGE = '#ea580c';

  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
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

  function cakePic(kind) {
    var h = kind === 'slim' ? 30 : 48;
    var y = 104 - Math.round(h / 2);
    var leafW = kind === 'otherEnd' ? 68 : 68;
    var riceX = kind === 'otherEnd' ? 24 : 92;
    var leafX = kind === 'otherEnd' ? 92 : 24;
    var cutX = kind === 'otherEnd' ? 58 : 126;
    var threadCol = kind === 'redColor' ? RED : kind === 'thick' ? RED : RED;
    var threadW = kind === 'thick' ? 5.5 : kind === 'thin' ? 1.4 : 2.6;

    var s = rect(leafX, y, leafW, h, LEAF, GREEN, 1.5, 6) +
      rect(riceX, y, 76, h, RICE, '#d97706', 1.5, 6) +
      dot(kind === 'otherEnd' ? 24 : 168, 104, Math.round(h / 2), RICE, '#d97706') +
      dot(kind === 'otherEnd' ? 24 : 168, 104, Math.round(h / 4), BEAN, '#ca8a04');

    if (kind === 'redColor') {
      s += path('M' + cutX + ',' + (y - 18) + ' V' + (y + h + 18), '#ffffff', 3.4) +
        path('M' + (cutX + 12) + ',' + (y - 18) + ' V' + (y + h + 18), RED, 3.4);
    } else {
      s += path('M' + cutX + ',' + (y - 22) + ' V' + (y + h + 22), threadCol, threadW);
    }
    if (kind === 'fridge') {
      s += rect(148, 22, 34, 34, '#e0f2fe', '#0284c7', 1.6, 6) +
        path('M165,28 V50 M154,39 H176', '#0284c7', 2);
    }
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'groove') return rect(cx - 12, cy - 6, 24, 14, RICE, '#d97706', 1.4, 3) + path('M' + cx + ',' + (cy - 10) + ' V' + (cy + 2), RED, 2.2);
    if (kind === 'slack') return path('M' + (cx - 11) + ',' + (cy - 2) + ' Q' + cx + ',' + (cy + 10) + ' ' + (cx + 11) + ',' + (cy - 2), RED, 2.4);
    if (kind === 'round') return dot(cx, cy, 10, RICE, '#d97706') + dot(cx, cy, 5, BEAN, '#ca8a04');
    if (kind === 'knife') return rect(cx - 12, cy - 4, 16, 8, '#94a3b8', LINE, 1.4, 2) + rect(cx + 4, cy - 3, 8, 6, WOOD, INK, 1.2, 2);
    if (kind === 'water') return dot(cx, cy + 2, 7, '#38bdf8', '#0284c7');
    if (kind === 'clay') return rect(cx - 11, cy - 5, 22, 12, '#d6a373', WOOD, 1.4, 4) + path('M' + (cx - 13) + ',' + (cy + 6) + ' H' + (cx + 13), RED, 2);
    return dot(cx, cy, 8, '#cbd5e1', LINE);
  }

  /* ---------- Game 1: Stronger or lighter pull? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var PULL_OPTS = [
    q('Mạnh hơn', 'Stronger'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhẹ hơn', 'Lighter')
  ];
  var PULL_SHORT = [
    q('Mạnh hơn', 'Stronger'),
    q('Vẫn thế', 'Unchanged'),
    q('Nhẹ hơn', 'Lighter')
  ];
  function g1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'pull', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: PULL_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var PULL_CASES = [
    g1Case('g1', 'thick', 'Dây 2 mm', '2 mm cord', 0,
      q('Giả sử thay sợi chỉ mẫu bằng dây dày rộng 2 mm để cắt cùng đòn bánh. Phải kéo mạnh hơn hay nhẹ hơn?',
        'Suppose you swap the baseline thread for a thick 2 mm cord on the same cake. Pull stronger or lighter?'),
      q('Giả sử cần khoảng 22 N: dây rộng trải lực ra dải lớn nên phải kéo mạnh hơn.',
        'Supposed: needs about 22 N—a wider cord spreads force, requiring a stronger pull.')),
    g1Case('g2', 'thin', 'Chỉ 0,2 mm', '0.2 mm thread', 2,
      q('Giả sử thay bằng sợi chỉ mảnh hơn, rộng chỉ 0,2 mm, vẫn cắt cùng đòn bánh. Phải kéo mạnh hơn hay nhẹ hơn?',
        'Suppose you switch to a thinner 0.2 mm thread on the same cake. Pull stronger or lighter?'),
      q('Giả sử chỉ cần khoảng 6 N: sợi mảnh dồn lực vào dải hẹp nên kéo nhẹ hơn.',
        'Supposed: needs about 6 N—a thinner thread concentrates force onto a narrower strip.')),
    g1Case('g3', 'slim', 'Đòn bánh ốm', 'Slimmer cake', 2,
      q('Giả sử cắt một đòn bánh ốm có bề ngang chỉ bằng nửa đòn mẫu, vẫn dùng sợi chỉ mẫu. Phải kéo mạnh hơn hay nhẹ hơn?',
        'Suppose you slice a slim cake half as wide using the same baseline thread. Pull stronger or lighter?'),
      q('Giả sử chỉ cần khoảng 5 N: đoạn chỉ chạm bánh ngắn một nửa nên diện tích ép nhỏ hơn.',
        'Supposed: needs about 5 N—half the cake width halves the contact area along the thread.')),
    g1Case('g4', 'redColor', 'Đổi màu chỉ', 'Red thread', 1,
      q('Giả sử đổi chỉ trắng sang chỉ đỏ cùng loại, cùng bề rộng 0,4 mm. Phải kéo mạnh hơn hay nhẹ hơn?',
        'Suppose you switch from white to red thread of the same type and 0.4 mm width. Pull stronger or lighter?'),
      q('Giả sử vẫn khoảng 10 N: màu nhuộm của sợi chỉ không đổi diện tích bị ép.',
        'Supposed: stays around 10 N—thread dye color does not change the contact area.')),
    g1Case('g5', 'otherEnd', 'Đầu bên kia', 'Other end', 1,
      q('Giả sử cắt ở đầu bên kia của đúng đòn bánh mẫu, vẫn dùng sợi chỉ ấy. Phải kéo mạnh hơn hay nhẹ hơn?',
        'Suppose you slice the opposite end of the exact same cake with the same thread. Pull stronger or lighter?'),
      q('Giả sử vẫn khoảng 10 N: hai đầu cùng một đòn bánh có bề ngang và nếp như nhau.',
        'Supposed: stays around 10 N—both ends of one cake share the same width and texture.')),
    g1Case('g6', 'fridge', 'Để tủ lạnh', 'Chilled cake', 0,
      q('Giả sử cắt đòn bánh đã để trong tủ lạnh 3 ngày, vẫn dùng sợi chỉ mẫu. Phải kéo mạnh hơn hay nhẹ hơn?',
        'Suppose you slice a cake chilled in the fridge for 3 days with the same thread. Pull stronger or lighter?'),
      q('Giả sử cần khoảng 18 N: bánh để lạnh lâu khó tách ra hơn bánh nguội ngoài bếp.',
        'Supposed: needs about 18 N—a chilled cake resists separation more than a room-temperature one.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function g2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    g2Case('s1', [
      ['knife', 'Nếp bị khô ở đó', 'Rice dried there'],
      ['groove', 'Ép lún dải hẹp', 'Sinks a thin strip'],
      ['slack', 'Chỉ thấm nước nếp', 'Thread soaks water']
    ], 1,
      q('Chỗ chỉ ôm mặt bánh xuất hiện rãnh lõm hẹp trước khi nếp tách ra. Dấu này nói gì?',
        'A narrow groove sinks into the cake where the thread hugs it before slicing. What does this clue say?'),
      q('Sợi chỉ đang ép nếp lún xuống đúng một dải hẹp trước khi tách rời.',
        'The thread presses the rice down along one narrow strip before separating it.')),
    g2Case('s2', [
      ['slack', 'Chỉ chùng chưa ép', 'Slack lacks pressure'],
      ['groove', 'Chỉ to quá cỡ', 'Thread is too thick'],
      ['clay', 'Chỉ bị trơn tuột', 'Thread is too slick']
    ], 0,
      q('Để sợi chỉ chùng thì kéo hoài đòn bánh vẫn nằm y nguyên. Dấu này nói gì?',
        'Leaving the thread slack leaves the rice cake uncut no matter how you tug. What does this clue say?'),
      q('Chỉ chùng không ôm sát và không ép đủ áp lực lên mặt bánh.',
        'A slack thread cannot hug tightly or press with enough force onto the cake.')),
    g2Case('s3', [
      ['round', 'Ép đều hai bên', 'Even squeeze all round'],
      ['knife', 'Nhân cứng hơn nếp', 'Filling is harder'],
      ['water', 'Chỉ né phần nhân', 'Thread skips filling']
    ], 0,
      q('Nhân đậu xanh ở giữa khoanh bánh vẫn tròn đều sau khi cắt bằng chỉ. Dấu này nói gì?',
        'The yellow mung-bean filling in the center stays round after thread slicing. What does this clue say?'),
      q('Hai bên bị ép đều nhau nên phần nhân ở giữa không bị đẩy lệch.',
        'Even pressure from all sides keeps the center filling from being pushed off-center.')),
    g2Case('s4', [
      ['groove', 'Dao còn dính dầu', 'Knife is oily'],
      ['water', 'Nếp bị lạnh quá', 'Rice is too cold'],
      ['knife', 'Nếp dính mặt dao', 'Rice sticks to metal']
    ], 2,
      q('Con dao vừa rút ra có lớp nếp trắng đục bám đầy trên mặt lưỡi. Dấu này nói gì?',
        'A knife pulled out of the cake carries a thick layer of sticky rice on its blade. What does this clue say?'),
      q('Nếp nấu chín rất dẻo nên dễ bám dính lên mặt kim loại.',
        'Cooked sticky rice readily clings to the flat metal surface.')),
    g2Case('s5', [
      ['knife', 'Nước làm nếp nguội', 'Water cools the rice'],
      ['clay', 'Nước làm nếp nhão', 'Water makes rice mushy'],
      ['water', 'Màng nước bớt dính', 'Water film cuts stick']
    ], 2,
      q('Nhúng lưỡi dao vào nước sạch rồi cắt thử thì nếp bớt bám hơn hẳn. Dấu này nói gì?',
        'Dipping the knife blade in clean water makes far less rice stick. What does this clue say?'),
      q('Lớp nước mỏng xen giữa ngăn nếp chạm và dính thẳng vào mặt dao.',
        'A thin water film sits between the rice and metal, reducing sticking.')),
    g2Case('s6', [
      ['slack', 'Đất sét cũng dính', 'Clay is sticky too'],
      ['clay', 'Hợp nhiều vật mềm', 'Fits many soft solids'],
      ['round', 'Dây chỉ cắt đất sét', 'Wire only cuts clay']
    ], 1,
      q('Thợ gốm dùng sợi dây căng kéo ngang để tách khối đất sét khỏi bàn xoay. Dấu này nói gì?',
        'Potters pull a taut wire across the wheel to slice clay cleanly off the base. What does this clue say?'),
      q('Cách cắt bằng dây căng dùng được cho nhiều vật mềm và dẻo, không riêng gì bánh.',
        'Taut-wire slicing works on many soft, sticky materials, not just rice cake.'))
  ];

  var GAMES = [
    {
      id: 'pull', task: 'p8bx-t1',
      name: q('Phải kéo mạnh hơn hay nhẹ hơn?', 'Stronger or lighter pull?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với lần cắt mẫu (chỉ 0,4 mm, bánh nguội, kéo 10 N). Con đoán mạnh hay nhẹ hơn.',
        'All cases are supposed, changing one thing from baseline (0.4 mm thread, cooled cake, 10 N pull). Predict stronger or lighter.'),
      cases: PULL_CASES
    },
    {
      id: 'sign', task: 'p8bx-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu khi cắt bánh hay đất sét rồi chọn một trong ba ý A, B, C.',
        'Read each clue about slicing cake or clay, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawPull(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += cakePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'more' : c.answer === 1 ? 'same' : 'less';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 82 : 34;
      var barCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
      var arrows = c.answer === 0 ? 3 : c.answer === 1 ? 2 : 1;
      s += '<g class="found" data-state="' + st + '">';
      for (var k = 0; k < arrows; k++) {
        var ay = 46 + k * 24;
        s += KL.svg.arrow(242, ay, 356, ay, ORANGE, 3.2);
      }
      s += rect(226, 126, 148, 26, '#ffffff', SLATE, 2, 6) +
        rect(226, 126, barW, 26, barCol, null, 0, 6, ' class="bx-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Mạnh / nhẹ?', 'More / less?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = PULL_SHORT[c.answer];
      var rCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawSign(c, done) {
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

  function draw(c, done) { return c.game === 'pull' ? drawPull(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-cake-thread-w', '.p8bx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8bx .wk-seg{flex-wrap:wrap}.p8bx .wk-seg button{min-height:46px;min-width:48px}.p8bx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8bx'), redraw = [];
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
        var t = ['I', 'II', 'III', 'IV', 'V', 'VI'][i] + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      pic.setAttribute('viewBox', c.game === 'pull' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, PULL_CASES: PULL_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED
  };
  KL.registerWidget('p8-cake-thread/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
