/* Widget: b8-quail-egg/lab — Phòng thử trứng cút lốm đốm (hai trò đoán trước) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giây|m|cm|trứng|giờ)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (s|m|cm|eggs?|hours?)(?![a-z])/g, '$1\u00a0$2');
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
    RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#ea580c',
    EGG = '#fef3c7', SPOT = '#451a03', SOIL = '#a16207', LEAF = '#c2410c', QUAIL = '#92400e';

  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round"/>';
  }
  function checkMark(x, y) {
    return '<path d="M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7) + '" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function crossMark(x, y) {
    return '<path d="M' + (x - 7) + ',' + (y - 7) + ' L' + (x + 7) + ',' + (y + 7) + ' M' + (x + 7) + ',' + (y - 7) + ' L' + (x - 7) + ',' + (y + 7) + '" fill="none" stroke="' + RED + '" stroke-width="3.6" stroke-linecap="round"/>';
  }

  function quailEgg(cx, cy, rx, ry) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + EGG + '" stroke="' + LINE + '" stroke-width="1.5"/>' +
      '<circle cx="' + (cx - Math.round(rx * 0.35)) + '" cy="' + (cy - Math.round(ry * 0.2)) + '" r="2.6" fill="' + SPOT + '"/>' +
      '<circle cx="' + (cx + Math.round(rx * 0.3)) + '" cy="' + (cy + Math.round(ry * 0.25)) + '" r="2.2" fill="' + SPOT + '"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - Math.round(ry * 0.05)) + '" r="1.8" fill="' + SPOT + '"/>';
  }
  function crowShape(cx, cy) {
    return '<path d="M' + (cx - 20) + ',' + (cy + 2) + ' Q' + (cx - 10) + ',' + (cy - 10) + ' ' + cx + ',' + (cy - 2) +
      ' Q' + (cx + 10) + ',' + (cy - 10) + ' ' + (cx + 20) + ',' + (cy + 2) + ' Q' + (cx + 8) + ',' + (cy - 2) + ' ' + cx + ',' + (cy + 4) +
      ' Q' + (cx - 8) + ',' + (cy - 2) + ' ' + (cx - 20) + ',' + (cy + 2) + ' Z" fill="' + INK + '"/>';
  }

  function comparePic(kind) {
    var sky = kind === 'dusk' ? '#cbd5e1' : '#e0f2fe';
    var s = rect(20, 18, 168, 146, sky, '#94a3b8', 1.4, 8) +
      rect(20, 102, 168, 62, SOIL, null, 0, 0) +
      crowShape(104, 44);
    if (kind === 'hen') {
      s += '<ellipse cx="104" cy="122" rx="34" ry="20" fill="' + QUAIL + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
        '<line x1="84" y1="116" x2="116" y2="116" stroke="' + EGG + '" stroke-width="2"/>' +
        '<line x1="88" y1="126" x2="120" y2="126" stroke="' + EGG + '" stroke-width="2"/>' +
        '<polygon points="138,120 148,124 138,128" fill="' + AMBER + '"/>';
    } else {
      s += quailEgg(82, 130, 12, 9) + quailEgg(106, 134, 12, 9) + quailEgg(128, 128, 12, 9);
    }
    if (kind === 'timer') {
      s += '<circle cx="48" cy="46" r="14" fill="#ffffff" stroke="' + LINE + '" stroke-width="1.8"/>' +
        path('M48,46 V38 M48,46 L55,46', BLUE, 2);
    }
    if (kind === 'shell') {
      s += '<path d="M144,132 Q156,118 168,132 Q156,142 144,132 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="1.6"/>';
    }
    if (kind === 'leaves') {
      s += '<ellipse cx="76" cy="120" rx="14" ry="6" transform="rotate(-18 76 120)" fill="' + LEAF + '"/>' +
        '<ellipse cx="122" cy="118" rx="14" ry="6" transform="rotate(20 122 118)" fill="' + LEAF + '"/>';
    }
    if (kind === 'ruler') {
      s += rect(166, 86, 8, 44, '#fde047', LINE, 1.4, 2);
    }
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'wipe' || kind === 'sameHen' || kind === 'candling') {
      return quailEgg(cx, cy, 11, 8);
    }
    if (kind === 'whiteIn') {
      return '<path d="M' + (cx - 10) + ',' + cy + ' Q' + cx + ',' + (cy - 10) + ' ' + (cx + 10) + ',' + cy + ' Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="1.5"/>';
    }
    if (kind === 'stillHen' || kind === 'runChick') {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="11" ry="8" fill="' + QUAIL + '" stroke="' + LINE + '" stroke-width="1.4"/>';
    }
    return rect(cx - 10, cy - 8, 20, 16, '#e2e8f0', LINE, 1.4, 3);
  }

  var CMP_OPTS = [q('Mau hơn', 'Faster'), q('Gần như vẫn thế', 'Almost the same'), q('Lâu hơn', 'Slower')];
  var CMP_SHORT = [q('Mau hơn', 'Faster'), q('Vẫn thế', 'Same'), q('Lâu hơn', 'Slower')];

  function g1(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'cmp', kind: kind, tag: q(tagVi, tagEn),
      opts: CMP_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var CMP_CASES = [
    g1('c1', 'timer', 'Đổi người đo', 'New timer', 1,
      q('Giả sử đổi người bấm đồng hồ đo giờ nhưng giữ y cách đo và ổ trứng mẫu. Quạ tìm ra trứng mau hơn, vẫn thế, hay lâu hơn?',
        'Suppose a different person clicks the stopwatch using the exact same method on the baseline nest. Faster, same, or slower?'),
      q('Giả sử vẫn khoảng 40 giây: đổi người bấm đồng hồ không đổi ổ trứng.', 'Supposed still ~40 s: changing who clicks the timer changes nothing at the nest.')),
    g1('c2', 'shell', 'Vỏ trắng ngửa', 'White shell', 0,
      q('Giả sử bên cạnh ổ mẫu có miếng vỏ trứng bể, mặt trong trắng tinh lật ngửa lên. Quạ tìm ra trứng mau hơn, vẫn thế, hay lâu hơn?',
        'Suppose a broken eggshell sits beside the baseline nest with its bright white inside facing up. Faster, same, or slower?'),
      q('Giả sử chỉ còn ~15 giây: mảng trắng tinh nổi bật hẳn trên đất nâu.', 'Supposed down to ~15 s: bright white stands out sharply on brown soil.')),
    g1('c3', 'leaves', 'Thêm lá khô', 'More leaves', 2,
      q('Giả sử gió thổi thêm vài chiếc lá khô rơi lác đác che bớt ổ mẫu. Quạ tìm ra trứng mau hơn, vẫn thế, hay lâu hơn?',
        'Suppose dry leaves scatter loosely across the baseline nest. Does the crow spot the eggs faster, same, or slower?'),
      q('Giả sử tăng lên ~70 giây: lá khô che khuất thêm đường viền trứng.', 'Supposed up to ~70 s: dry leaves hide the egg outlines even more.')),
    g1('c4', 'dusk', 'Trời tối dần', 'Dim dusk', 2,
      q('Giả sử trời chuyển sang chạng vạng tối, ánh sáng yếu hẳn so với ổ mẫu ban ngày. Quạ tìm ra trứng mau hơn, vẫn thế, hay lâu hơn?',
        'Suppose dusk falls and light grows dim compared to the bright baseline. Does the crow spot the eggs faster, same, or slower?'),
      q('Giả sử tăng lên ~85 giây: thiếu sáng khiến mắt quạ khó phân biệt đốm.', 'Supposed up to ~85 s: dim light makes it harder for a crow to spot eggs.')),
    g1('c5', 'hen', 'Mẹ nằm ấp', 'Hen sitting', 2,
      q('Giả sử chim mẹ quay về nằm ấp, bộ lông màu đất phủ kín cả ba quả trứng. Quạ tìm ra trứng mau hơn, vẫn thế, hay lâu hơn?',
        'Suppose the mother quail sits on the nest, her soil-brown feathers covering all three eggs. Faster, same, or slower?'),
      q('Giả sử tăng lên ~95 giây: lông màu đất của mẹ lẫn vào nền, che kín trứng.', 'Supposed up to ~95 s: the hen’s earthy feathers blend in and cover the eggs.')),
    g1('c6', 'ruler', 'Mốc ở xa', 'Far marker', 1,
      q('Giả sử người quan sát cắm cây thước nhỏ làm mốc cách ổ mẫu tới mười mét. Quạ tìm ra trứng mau hơn, vẫn thế, hay lâu hơn?',
        'Suppose an observer sticks a small marker ruler ten meters away from the baseline nest. Faster, same, or slower?'),
      q('Giả sử vẫn khoảng 40 giây: cây thước nhỏ cách xa mười mét không làm lộ ổ.', 'Supposed still ~40 s: a tiny stick ten meters away does not give away the nest.'))
  ];

  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function g2(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', rows: rows, opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var CLUE_CASES = [
    g2('s1', [
      ['wipe', 'Sắc tố trong vỏ', 'Pigment in shell'],
      ['other', 'Khăn chưa đủ ướt', 'Cloth not wet'],
      ['other', 'Bùn khô dính chặt', 'Dried mud stuck']
    ], 0,
      q('Lấy khăn ướt chùi kĩ lên vỏ trứng cút mà các đốm nâu vẫn còn nguyên. Dấu này nói gì?',
        'Rubbing a quail egg with a damp cloth leaves all the brown spots intact. What does this clue say?'),
      q('Đốm là sắc tố nằm trong lớp vỏ ngoài, không phải vết bùn bám bên ngoài.', 'Spots are pigment built into the outer shell, not dirt stuck on top.')),
    g2('s2', [
      ['other', 'Trứng cùng ngày', 'Laid same day'],
      ['sameHen', 'Mỗi mái một kiểu', 'Each hen’s pattern'],
      ['other', 'Mẹ vẽ theo mẫu', 'Hen paints pattern']
    ], 1,
      q('Năm quả trứng do cùng một chim cút mái đẻ ra có kiểu đốm na ná nhau. Dấu này nói gì?',
        'Five eggs laid by the same quail hen share a very similar spot pattern. What does this clue say?'),
      q('Mỗi chim mái có kiểu phủ sắc tố tạo đốm gần như riêng của nó.', 'Each quail hen tends to produce its own signature spotting pattern.')),
    g2('s3', [
      ['other', 'Giữ ổ thơm sạch', 'Keeps nest fresh'],
      ['whiteIn', 'Mặt trắng dễ lộ', 'White inside shows'],
      ['other', 'Vỏ cứa rách lông', 'Shells cut feathers']
    ], 1,
      q('Khi trứng vừa nở, mòng biển, một loài chim cũng đẻ trên mặt đất, tha mảnh vỏ bể ra xa ổ. Dấu này nói gì?', 'When eggs hatch, gulls, which also nest on the ground, carry broken shells far from the nest. What does this sign say?'),
      q('Mặt trong vỏ màu trắng tinh rất dễ làm kẻ săn mồi phát hiện ra ổ.', 'The bright white inside of broken shells easily draws predators to the nest.')),
    g2('s4', [
      ['other', 'Trứng sắp bị hư', 'Egg going bad'],
      ['other', 'Đốm thấm vào trong', 'Spots soaked in'],
      ['candling', 'Có phôi đang lớn', 'Embryo growing']
    ], 2,
      q('Soi đèn pin sát quả trứng đang ấp thấy mạng mạch máu đỏ li ti bên trong. Dấu này nói gì?',
        'Shining a flashlight through an incubated egg shows tiny red blood vessels inside. What does this clue say?'),
      q('Mạng mạch máu nhỏ cho thấy bên trong có phôi cút con đang phát triển.', 'Tiny blood vessels show a chick embryo is developing inside the egg.')),
    g2('s5', [
      ['other', 'Chim bị đau cánh', 'Bird hurt wing'],
      ['other', 'Chim ngủ quên', 'Bird fell asleep'],
      ['stillHen', 'Lông giống màu đất', 'Feathers match soil']
    ], 2,
      q('Người đi tới gần sát chân rồi chim cút mẹ mới giật mình bay vụt lên. Dấu này nói gì?',
        'A quail hen stays frozen until someone steps almost right beside it, then bursts up. What does this clue say?'),
      q('Chim nằm im vì bộ lông màu đất giúp nó lẫn vào nền cỏ khô.', 'It freezes because its soil-colored feathers blend into dry grass.')),
    g2('s6', [
      ['runChick', 'Ổ đất hở, đi sớm', 'Open nest, walk soon'],
      ['other', 'Con không cần mẹ', 'Chicks need no hen'],
      ['other', 'Con biết bay ngay', 'Chicks fly at once']
    ], 0,
      q('Cút con mới nở được vài giờ đã đứng dậy chạy theo mẹ đi kiếm ăn. Dấu này nói gì?',
        'Just a few hours after hatching, quail chicks already run after their mother. What does this clue say?'),
      q('Ổ trên mặt đất không kín nên cút con nở ra đã đi được để rời chỗ hở.', 'Ground nests are exposed, so chicks hatch ready to walk away quickly.'))
  ];

  var GAMES = [
    {
      id: 'cmp', task: 'b8tc-t1',
      name: q('Quạ tìm ra trứng mau hơn hay lâu hơn?', 'Does a crow spot eggs faster or slower?'),
      rule: q('Mỗi ca giả sử đổi đúng một thứ so với ổ mẫu (ba trứng đốm trên đất nâu, quạ mất 40 giây). Đoán mau hơn, vẫn thế, hay lâu hơn.',
        'Each supposed case changes one thing from the baseline nest (3 speckled eggs on brown soil, crow takes 40 s). Predict faster, same, or slower.'),
      cases: CMP_CASES
    },
    {
      id: 'clue', task: 'b8tc-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quanh trứng và chim cút rồi chọn một trong ba ý A, B, C.',
        'Read each clue about quail eggs and nests, then pick Option A, B, or C.'),
      cases: CLUE_CASES
    }
  ];

  var NEED = 4;

  function drawCompare(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += comparePic(c.kind) + path('M200,14 V170', '#cbd5e1', 2);
    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var barW = c.answer === 0 ? 34 : c.answer === 1 ? 82 : 138;
      var barCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' +
        crowShape(300, 62) +
        rect(226, 116, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 116, barW, 28, barCol, null, 0, 6) +
        '</g>';
    }
    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Mất bao lâu?', 'How long?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var sh = CMP_SHORT[c.answer];
      var col = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, sh.vi, sh.en, { size: 22, weight: 800, fill: col }) + '</g>';
    }
    return s;
  }

  function drawClue(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(56, yc, row[0]) +
        KL.svg.t(220, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'cmp' ? drawCompare(c, done) : drawClue(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-quail-egg-w', '.b8tc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8tc .wk-seg{flex-wrap:wrap}.b8tc .wk-seg button{min-height:46px;min-width:48px}.b8tc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8tc'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'cmp' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-quail-egg/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
