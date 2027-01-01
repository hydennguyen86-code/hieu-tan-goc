/* Widget: c8-lemon-cell/lab — Phòng thử pin chanh (hai trò đoán trước) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mA|V)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mA|V)(?![a-z])/g, '$1\u00a0$2');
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
    LEMON = '#fde047', RIND = '#65a30d', ZN = '#cbd5e1', CU = '#c2410c';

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

  function lemonBody(cx, cy, rx, ry, fill) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (fill || LEMON) + '" stroke="' + RIND + '" stroke-width="2.6"/>';
  }
  function strips(cx, yTop, depth, wStrip) {
    var w = wStrip || 10;
    return rect(cx - 22 - Math.round(w / 2), yTop, w, depth, ZN, LINE, 1.6, 2) +
      rect(cx + 22 - Math.round(w / 2), yTop, w, depth, CU, LINE, 1.6, 2);
  }
  function ledRed(cx, cy, lit) {
    var s = '<path d="M' + (cx - 10) + ',' + (cy + 12) + ' V' + cy + ' a10,10 0 0,1 20,0 V' + (cy + 12) + ' Z" fill="' + (lit ? RED : '#fca5a5') + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
      '<line x1="' + (cx - 4) + '" y1="' + (cy + 12) + '" x2="' + (cx - 4) + '" y2="' + (cy + 24) + '" stroke="' + INK + '" stroke-width="1.8"/>' +
      '<line x1="' + (cx + 4) + '" y1="' + (cy + 12) + '" x2="' + (cx + 4) + '" y2="' + (cy + 24) + '" stroke="' + INK + '" stroke-width="1.8"/>';
    if (lit) {
      s += '<line x1="' + cx + '" y1="' + (cy - 13) + '" x2="' + cx + '" y2="' + (cy - 20) + '" stroke="' + AMBER + '" stroke-width="2.2"/>' +
        '<line x1="' + (cx - 13) + '" y1="' + (cy - 6) + '" x2="' + (cx - 19) + '" y2="' + (cy - 11) + '" stroke="' + AMBER + '" stroke-width="2.2"/>' +
        '<line x1="' + (cx + 13) + '" y1="' + (cy - 6) + '" x2="' + (cx + 19) + '" y2="' + (cy - 11) + '" stroke="' + AMBER + '" stroke-width="2.2"/>';
    }
    return s;
  }

  /* Left-side scene for Game 1 (inside x in [18..186], y in [22..164]) */
  function comparePic(kind) {
    if (kind === 'cup') {
      return rect(50, 56, 108, 92, '#fef9c3', LINE, 2, 8) +
        rect(54, 84, 100, 60, LEMON, RIND, 1.4, 4) +
        strips(104, 44, 68, 10);
    }
    var fill = kind === 'dry' ? '#fef3c7' : LEMON;
    var dep = kind === 'shallow' ? 32 : 56;
    var w = kind === 'wide' ? 20 : 10;
    var s = lemonBody(104, 104, 64, 38, fill) + strips(104, 48, dep, w);
    if (kind === 'sticker') s += rect(74, 112, 60, 20, '#ffffff', BLUE, 1.6, 4);
    if (kind === 'wire') s += '<path d="M82,48 V28 H126 V48" fill="none" stroke="' + RED + '" stroke-width="3"/>';
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'swap' || kind === 'badFruit' || kind === 'deadMeter') {
      return rect(cx - 11, cy - 9, 22, 18, '#e2e8f0', LINE, 1.4, 3) +
        path('M' + (cx - 6) + ',' + cy + ' H' + (cx + 6), kind === 'swap' ? RED : SLATE, 2.2);
    }
    if (kind === 'tinyI' || kind === 'noDay' || kind === 'airEat') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="' + (kind === 'tinyI' ? RED : '#fca5a5') + '" stroke="' + LINE + '" stroke-width="1.4"/>';
    }
    if (kind === 'aaZn' || kind === 'aaJuice' || kind === 'aaWrap') {
      return rect(cx - 11, cy - 7, 20, 14, '#e2e8f0', LINE, 1.4, 2) + rect(cx + 9, cy - 4, 3, 8, SLATE, LINE, 1.2, 1);
    }
    if (kind === 'boilCell' || kind === 'hotElec' || kind === 'meltCu') {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="11" ry="8" fill="' + (kind === 'boilCell' ? '#fed7aa' : '#fde68a') + '" stroke="#9a3412" stroke-width="1.4"/>';
    }
    if (kind === 'acidNeed' || kind === 'vinLemon' || kind === 'selfLed') {
      return rect(cx - 10, cy - 9, 20, 18, '#fef3c7', LINE, 1.4, 3);
    }
    return rect(cx - 10, cy - 9, 20, 18, '#e0f2fe', BLUE, 1.4, 3);
  }

  var CMP_OPTS = [q('Mạnh hơn', 'Stronger'), q('Gần như vẫn thế', 'Almost the same'), q('Yếu hơn', 'Weaker')];
  var CMP_SHORT = [q('Mạnh hơn', 'Stronger'), q('Vẫn thế', 'Same'), q('Yếu hơn', 'Weaker')];

  function g1(id, kind, tagVi, tagEn, answer, resVi, resEn, ask, why) {
    return {
      id: id, game: 'cmp', kind: kind, tag: q(tagVi, tagEn), res: q(resVi, resEn),
      opts: CMP_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var CMP_CASES = [
    g1('c1', 'sticker', 'Dán nhãn vỏ', 'Peel label', 1, '~0,24 mA', '~0.24 mA',
      q('Giả sử dán thêm nhãn tên nhóm lên vỏ ngoài trái chanh mẫu. Dòng điện mạnh hơn, vẫn thế, hay yếu hơn?',
        'Suppose you stick a group label onto the outside peel of the baseline lemon. Stronger, same, or weaker current?'),
      q('Giả sử vẫn ~0,24 mA: nhãn dán ngoài vỏ không đổi phản ứng bên trong.', 'Supposed ~0.24 mA: a label on the peel changes nothing inside.')),
    g1('c2', 'shallow', 'Cắm cạn 1 cm', '1 cm deep', 2, '~0,09 mA', '~0.09 mA',
      q('Giả sử chỉ cắm hai miếng kim loại sâu 1 cm thay vì 3 cm vào trái chanh mẫu. Dòng điện thay đổi thế nào?',
        'Suppose you push both strips only 1 cm deep instead of 3 cm into the baseline lemon. How does current change?'),
      q('Giả sử còn ~0,09 mA: phần kim loại chạm nước chanh ít đi.', 'Supposed ~0.09 mA: less metal touches the sour juice.')),
    g1('c3', 'dry', 'Chanh khô héo', 'Dried lemon', 2, '~0,05 mA', '~0.05 mA',
      q('Giả sử thay trái chanh tươi bằng trái chanh khô héo, ruột gần cạn nước. Dòng điện thay đổi thế nào?',
        'Suppose you replace the fresh lemon with a dried-out lemon nearly out of juice. How does current change?'),
      q('Giả sử còn ~0,05 mA: quá ít nước chua cho hạt mang điện đi lại.', 'Supposed ~0.05 mA: too little juice for charged particles.')),
    g1('c4', 'wide', 'Rộng gấp đôi', 'Twice wide', 0, '~0,42 mA', '~0.42 mA',
      q('Giả sử dùng hai miếng kim loại rộng gấp đôi nhưng vẫn cắm sâu 3 cm và cách 2 cm. Dòng điện thay đổi thế nào?',
        'Suppose you use metal strips twice as wide, still 3 cm deep and 2 cm apart. How does current change?'),
      q('Giả sử lên ~0,42 mA: mặt kim loại chạm nước chanh lớn hơn.', 'Supposed ~0.42 mA: larger metal area touches the juice.')),
    g1('c5', 'cup', 'Vắt ra li', 'Juice in cup', 0, '~0,85 mA', '~0.85 mA',
      q('Giả sử vắt nước chanh ra li rồi nhúng hai miếng kim loại cùng độ sâu 3 cm, cách 2 cm. Dòng điện thay đổi thế nào?',
        'Suppose you squeeze the juice into a cup and dip both strips 3 cm deep, 2 cm apart. How does current change?'),
      q('Giả sử lên ~0,85 mA: không còn vách múi cản hạt mang điện.', 'Supposed ~0.85 mA: no pulp walls blocking charged particles.')),
    g1('c6', 'wire', 'Đổi màu dây', 'Swap color', 1, '~0,24 mA', '~0.24 mA',
      q('Giả sử đổi dây kẹp màu xanh sang dây kẹp màu đỏ cùng loại, cùng cỡ. Dòng điện thay đổi thế nào?',
        'Suppose you swap a blue clip wire for a red clip wire of the exact same type. How does current change?'),
      q('Giả sử vẫn ~0,24 mA: màu vỏ nhựa không đổi dòng điện.', 'Supposed ~0.24 mA: plastic insulation color does not change current.'))
  ];

  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function g2(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', rows: rows, opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var CLUE_CASES = [
    g2('s1', [
      ['badFruit', 'Chanh hỏng hết acid', 'Lemon lost all acid'],
      ['deadMeter', 'Đồng hồ bị cạn pin', 'Meter battery dead'],
      ['swap', 'Hai dây nối ngược', 'Two leads swapped']
    ], 2,
      q('Số trên đồng hồ đo hiệu điện thế pin chanh hiện dấu trừ (−0,95 V). Dấu này nói gì?',
        'The meter measuring a lemon cell shows a minus sign (−0.95 V). What does this clue say?'),
      q('Dấu trừ báo hai dây nối vào đồng hồ đang gắn ngược chỗ nhau.', 'A minus sign means the two meter leads are connected backwards.')),
    g2('s2', [
      ['tinyI', 'Dòng điện rất nhỏ', 'Current is very small'],
      ['noDay', 'Đèn tắt ban ngày', 'LED never works in day'],
      ['airEat', 'Không khí hút sáng', 'Air blocks LED light']
    ], 0,
      q('Đèn LED đỏ nối bốn trái chanh phải lấy tay che tối mới thấy sáng. Dấu này nói gì?',
        'A red LED on four lemons can only be seen glowing when shaded by hand. What does this clue say?'),
      q('Dòng điện từ pin chanh rất nhỏ nên đèn chỉ phát sáng mờ.', 'Current from lemon cells is very small, so the LED glows dimly.')),
    g2('s3', [
      ['aaZn', 'Pin tiệm có kẽm', 'Store cells use Zn'],
      ['aaJuice', 'Pin có nước chanh', 'AA holds lemon juice'],
      ['aaWrap', 'Tên vỏ nhựa ngoài', 'Just wrap brand']
    ], 0,
      q('Vỏ cục pin tiểu loại rẻ mua ngoài tiệm có ghi chữ kẽm. Dấu này nói gì?',
        'The label on an inexpensive store-bought AA battery mentions zinc. What does this clue say?'),
      q('Pin mua ở tiệm cũng dùng kim loại kẽm giống pin chanh.', 'Store-bought dry cells also use zinc metal on a similar idea.')),
    g2('s4', [
      ['hotElec', 'Nước sôi cấp điện', 'Hot water adds charge'],
      ['boilCell', 'Tế bào vỡ, dễ đi', 'Broken cells help'],
      ['meltCu', 'Nóng làm chảy đồng', 'Heat melts copper']
    ], 1,
      q('Khoai tây luộc chín làm pin mạnh hơn hẳn khoai tây sống. Dấu này nói gì?',
        'A boiled potato makes a much stronger cell than a raw potato. What does this clue say?'),
      q('Luộc làm vỡ tế bào khoai nên hạt mang điện đi lại dễ hơn.', 'Boiling breaks potato cells so charged particles move more easily.')),
    g2('s5', [
      ['vinLemon', 'Giấm có pha chanh', 'Vinegar has lemon'],
      ['acidNeed', 'Cần nước chua', 'Needs sour acid'],
      ['selfLed', 'Đèn tự phát sáng', 'LED lights itself']
    ], 1,
      q('Thay trái chanh bằng li giấm ăn mà đèn LED vẫn sáng. Dấu này nói gì?',
        'Replacing the lemon with a cup of vinegar still lights the LED. What does this clue say?'),
      q('Cái cần là nước chua chứa acid chứ không riêng trái chanh.', 'What is needed is sour acid solution, not specifically lemons.')),
    g2('s6', [
      ['coldW', 'Nước cất quá lạnh', 'Water is too cold'],
      ['burnW', 'Làm cháy bóng đèn', 'Burns out the LED'],
      ['noIon', 'Ít hạt mang điện', 'Few charge ions']
    ], 2,
      q('Thay nước chanh bằng nước cất tinh khiết thì đèn LED tắt hẳn. Dấu này nói gì?',
        'Replacing lemon juice with pure distilled water turns the LED off. What does this clue say?'),
      q('Nước tinh khiết gần như không có hạt mang điện nên mạch không kín.', 'Pure distilled water has almost no charged particles to close the loop.'))
  ];

  var GAMES = [
    {
      id: 'cmp', task: 'c8pc-t1',
      name: q('Dòng điện mạnh hơn hay yếu hơn?', 'Stronger or weaker current?'),
      rule: q('Mỗi ca giả sử đổi đúng một thứ so với pin chanh mẫu (0,24 mA). Đoán dòng điện mạnh hơn, vẫn thế, hay yếu hơn.',
        'Each supposed case changes one thing from the baseline lemon cell (0.24 mA). Predict stronger, same, or weaker current.'),
      cases: CMP_CASES
    },
    {
      id: 'clue', task: 'c8pc-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quanh pin chanh rồi chọn một trong ba ý A, B, C.',
        'Read each clue around a lemon battery, then pick Option A, B, or C.'),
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
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 82 : 30;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' +
        ledRed(300, 62, c.answer !== 2) +
        rect(226, 118, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 118, barW, 28, barCol, null, 0, 6) +
        '</g>';
    }
    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Dòng điện?', 'Current?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var sh = CMP_SHORT[c.answer];
      var col = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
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
        miniIcon(62, yc, row[0]) +
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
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
    KL.ui.addStyle('c8-lemon-cell-w', '.c8pc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8pc .wk-seg{flex-wrap:wrap}.c8pc .wk-seg button{min-height:46px;min-width:48px}.c8pc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8pc'), redraw = [];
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
  KL.registerWidget('c8-lemon-cell/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
