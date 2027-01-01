/* Interactive lab for b8-night-cactus:
 * Two predict-before-result games (6 cases x 3 picks each, need 4 first-try hits):
 *  - Game 1 (visits): "Một đêm mấy lượt bướm?" — sample supposed bloom gets 24 moth visits per night.
 *  - Game 2 (part): "Phần nào lo việc này?" — petals vs flower tube vs stamen & pistil.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    NIGHT = '#1e293b', MOON = '#fef08a', STEM = '#16a34a',
    MOTH = '#78716c', POLLEN = '#facc15', SCENT = '#f472b6';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|lượt|cm|lần|ngày|tuần|chậu|bông|câu|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (h|hours?|visits?|cm|times?|days?|weeks?|pots?|blooms?|cases?|°C)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, r, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || INK) + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  /* Shared drawing helpers exported via MODEL.draw */
  function nightBox(x, y, w, h) {
    return rect(x, y, w, h, NIGHT, SLATE, 2, 10) +
      path('M' + (x + w - 22) + ',' + (y + 12) + ' Q' + (x + w - 34) + ',' + (y + 20) + ' ' + (x + w - 22) + ',' + (y + 28) + ' Q' + (x + w - 28) + ',' + (y + 20) + ' ' + (x + w - 22) + ',' + (y + 12) + ' Z', MOON, 1.5, MOON);
  }
  function greenBlade(x, y, h) {
    return path('M' + x + ',' + (y + h) + ' Q' + (x - 10) + ',' + (y + h * 0.72) + ' ' + (x - 6) + ',' + (y + h * 0.45) + ' Q' + (x - 12) + ',' + (y + h * 0.2) + ' ' + x + ',' + y + ' Q' + (x + 12) + ',' + (y + h * 0.2) + ' ' + (x + 6) + ',' + (y + h * 0.45) + ' Q' + (x + 10) + ',' + (y + h * 0.72) + ' ' + x + ',' + (y + h) + ' Z', '#14532d', 1.8, STEM);
  }
  function flower(cx, cy, open) {
    var tube = path('M' + (cx - 26) + ',' + (cy + 26) + ' Q' + (cx - 20) + ',' + (cy + 6) + ' ' + (cx - 6) + ',' + cy, '#86efac', 4.5);
    if (!open) {
      return tube + path('M' + (cx - 6) + ',' + cy + ' Q' + (cx + 10) + ',' + (cy - 10) + ' ' + (cx + 22) + ',' + cy + ' Q' + (cx + 10) + ',' + (cy + 10) + ' ' + (cx - 6) + ',' + cy + ' Z', '#cbd5e1', 1.8, '#f8fafc');
    }
    var petals =
      path('M' + (cx - 6) + ',' + cy + ' L' + (cx + 10) + ',' + (cy - 24) + ' L' + (cx + 14) + ',' + (cy - 6) + ' Z', '#cbd5e1', 1.4, '#ffffff') +
      path('M' + (cx - 6) + ',' + cy + ' L' + (cx + 26) + ',' + (cy - 16) + ' L' + (cx + 16) + ',' + cy + ' Z', '#cbd5e1', 1.4, '#ffffff') +
      path('M' + (cx - 6) + ',' + cy + ' L' + (cx + 30) + ',' + cy + ' L' + (cx + 14) + ',' + (cy + 8) + ' Z', '#cbd5e1', 1.4, '#ffffff') +
      path('M' + (cx - 6) + ',' + cy + ' L' + (cx + 24) + ',' + (cy + 18) + ' L' + (cx + 10) + ',' + (cy + 12) + ' Z', '#cbd5e1', 1.4, '#ffffff') +
      path('M' + (cx - 6) + ',' + cy + ' L' + (cx + 8) + ',' + (cy + 24) + ' L' + (cx + 4) + ',' + (cy + 8) + ' Z', '#cbd5e1', 1.4, '#ffffff');
    var stamen = path('M' + (cx - 2) + ',' + cy + ' Q' + (cx + 10) + ',' + (cy - 2) + ' ' + (cx + 18) + ',' + (cy - 4), '#eab308', 1.6) +
      dot(cx + 19, cy - 4, 2.8, POLLEN, 'none', 0) +
      dot(cx + 17, cy + 4, 2.8, POLLEN, 'none', 0);
    return tube + petals + stamen;
  }
  function moth(cx, cy, longProb) {
    var body = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="9" ry="5" fill="' + MOTH + '" stroke="#44403c" stroke-width="1.4"/>';
    var wings = path('M' + (cx - 2) + ',' + (cy - 4) + ' Q' + (cx - 10) + ',' + (cy - 18) + ' ' + (cx + 8) + ',' + (cy - 12) + ' Z', '#57534e', 1.3, '#a8a29e') +
      path('M' + (cx - 2) + ',' + (cy + 4) + ' Q' + (cx - 10) + ',' + (cy + 18) + ' ' + (cx + 8) + ',' + (cy + 12) + ' Z', '#57534e', 1.3, '#a8a29e');
    var prob = longProb
      ? path('M' + (cx - 9) + ',' + cy + ' Q' + (cx - 22) + ',' + (cy + 4) + ' ' + (cx - 34) + ',' + (cy + 2), '#d6d3d1', 1.6)
      : path('M' + (cx - 9) + ',' + cy + ' L' + (cx - 16) + ',' + (cy + 1), '#d6d3d1', 1.6);
    return wings + body + prob;
  }
  function scentWaves(x, y) {
    return path('M' + x + ',' + y + ' Q' + (x + 8) + ',' + (y - 6) + ' ' + (x + 16) + ',' + y + ' Q' + (x + 24) + ',' + (y + 6) + ' ' + (x + 32) + ',' + y, SCENT, 2) +
      path('M' + (x + 2) + ',' + (y + 10) + ' Q' + (x + 10) + ',' + (y + 4) + ' ' + (x + 18) + ',' + (y + 10) + ' Q' + (x + 26) + ',' + (y + 16) + ' ' + (x + 34) + ',' + (y + 10), SCENT, 2);
  }
  function clayPot(x, y, w, h, fill) {
    return path('M' + x + ',' + y + ' H' + (x + w) + ' L' + (x + w - 6) + ',' + (y + h) + ' H' + (x + 6) + ' Z', LINE, 1.8, fill || '#c2410c');
  }

  var NEED = 4;
  var VISIT_PICKS = [
    q('Ít hơn 24 lượt', 'Fewer than 24'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 24 lượt', 'More than 24')
  ];
  var PART_PICKS = [
    q('Cánh hoa', 'Petals'),
    q('Ống hoa', 'Flower tube'),
    q('Nhị và nhuỵ', 'Stamen & pistil')
  ];

  /* Game 1: exact answer sequence [1, 0, 0, 2, 2, 1] */
  var VISIT_CASES = [
    {
      name: q('Đổi màu cái chậu', 'Swap pot colour'),
      ans: 1,
      res: q('~24 lượt', '~24 visits'),
      note: q('Giả sử vẫn chừng 24 lượt: màu cái chậu ở dưới không đổi bông hoa trắng và mùi thơm.', 'Still ~24 visits (supposed): pot colour below does not alter the white bloom or scent.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + clayPot(44, 108, 42, 26, '#7c3aed') +
          greenBlade(65, 58, 50) + flower(96, 66, true) + moth(148, 64, true);
      }
    },
    {
      name: q('Trùm lưới mịn nửa đêm', 'Fine mesh at midnight'),
      ans: 0,
      res: q('~12 lượt', '~12 visits'),
      note: q('Giả sử giảm còn chừng 12 lượt: lớp lưới mịn chắn lối khiến bướm không bay tới bông được.', 'Down to ~12 visits (supposed): the fine mesh blocks moths from reaching the bloom.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + greenBlade(56, 66, 66) + flower(88, 72, true) +
          rect(68, 44, 58, 56, 'none', '#94a3b8', 1.8, 6, ' stroke-dasharray="4 3"') +
          moth(152, 72, true);
      }
    },
    {
      name: q('Bướm quanh đó giảm nửa', 'Half as many moths'),
      ans: 0,
      res: q('~12 lượt', '~12 visits'),
      note: q('Giả sử giảm còn chừng 12 lượt: ít bướm đêm bay quanh vườn hơn thì số lượt ghé giảm theo.', 'Down to ~12 visits (supposed): fewer moths flying nearby means fewer visits to the bloom.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + greenBlade(54, 66, 66) + flower(86, 74, true) + moth(148, 72, true);
      }
    },
    {
      name: q('Mở lâu thêm hai giờ', 'Open 2 h longer'),
      ans: 2,
      res: q('~30 lượt', '~30 visits'),
      note: q('Giả sử tăng lên chừng 30 lượt: bông mở lâu thêm hai giờ giúp nhiều lượt bướm kịp ghé hơn.', 'Up to ~30 visits (supposed): staying open two extra hours gives more moths time to visit.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + greenBlade(52, 66, 66) + flower(84, 74, true) +
          moth(146, 56, true) + moth(146, 92, true);
      }
    },
    {
      name: q('Bướm quanh đó gấp đôi', 'Twice as many moths'),
      ans: 2,
      res: q('~48 lượt', '~48 visits'),
      note: q('Giả sử tăng lên chừng 48 lượt: bướm đêm quanh vườn đông gấp đôi thì lượt ghé bông cũng nhiều hẳn.', 'Up to ~48 visits (supposed): twice as many moths nearby brings far more visits.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + greenBlade(46, 66, 66) + flower(78, 74, true) +
          moth(142, 46, true) + moth(152, 76, true) + moth(140, 108, true);
      }
    },
    {
      name: q('Cắm bảng tên vô chậu', 'Add name tag to pot'),
      ans: 1,
      res: q('~24 lượt', '~24 visits'),
      note: q('Giả sử vẫn chừng 24 lượt: tấm bảng tên nhỏ cắm đất không ảnh hưởng tới bướm đêm tìm bông.', 'Still ~24 visits (supposed): a tiny plant tag in the soil does not affect visiting moths.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + clayPot(44, 108, 42, 26) +
          rect(76, 90, 12, 18, '#f8fafc', SLATE, 1.4, 2) +
          greenBlade(62, 58, 50) + flower(94, 66, true) + moth(148, 66, true);
      }
    }
  ];

  /* Game 2: exact answer sequence [0, 2, 2, 1, 1, 0] */
  var PART_CASES = [
    {
      name: q('Trắng nổi trong tối', 'White in the dark'),
      ans: 0,
      note: q('Cánh hoa màu trắng to rộng giúp bông nổi bật rõ rệt trên nền đêm tối.', 'Broad white petals make the flower stand out clearly against the dark night.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + greenBlade(62, 66, 66) + flower(98, 74, true);
      }
    },
    {
      name: q('Mang hạt phấn chờ sẵn', 'Holds pollen ready'),
      ans: 2,
      note: q('Nhị mang sẵn hạt phấn vàng để dính lên thân con bướm đêm khi nó ghé hút mật.', 'Stamens hold yellow pollen ready to brush onto a visiting moth’s body.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + flower(90, 74, true) +
          dot(112, 66, 4.5, POLLEN, AMBER, 1) + dot(116, 78, 4.5, POLLEN, AMBER, 1);
      }
    },
    {
      name: q('Nhận phấn từ cây khác', 'Receives pollen'),
      ans: 2,
      note: q('Nhuỵ tiếp nhận hạt phấn mà con bướm mang từ bông của cây quỳnh khác tới.', 'The pistil receives pollen carried by a moth from another queen-of-the-night plant.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + flower(78, 74, true) +
          dot(108, 74, 4.2, POLLEN, AMBER, 1) + moth(144, 74, true);
      }
    },
    {
      name: q('Giữ mật ở tận đáy', 'Holds nectar at base'),
      ans: 1,
      note: q('Ống hoa dài cong giữ giọt mật ngọt ở tận đáy để dành cho khách có vòi dài.', 'The long curved flower tube holds sweet nectar deep at its base.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + flower(96, 64, true) +
          dot(68, 92, 5.5, AMBER, '#fef08a', 1.4);
      }
    },
    {
      name: q('Buộc bướm thò vòi sâu', 'Makes moths reach deep'),
      ans: 1,
      note: q('Ống hoa dài buộc con bướm đêm phải thò vòi thật sâu mới chạm tới mật ở đáy.', 'The long tube forces a moth to reach deep with its proboscis for nectar.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + flower(82, 70, true) + moth(138, 70, true);
      }
    },
    {
      name: q('Toả phần lớn mùi thơm', 'Releases most scent'),
      ans: 0,
      note: q('Các cánh hoa toả ra phần lớn mùi thơm lan xa trong đêm để dẫn đường cho bướm.', 'The petals release most of the night scent that guides moths from afar.'),
      scene: function () {
        return nightBox(14, 18, 166, 122) + flower(78, 76, true) + scentWaves(118, 66);
      }
    }
  ];

  function drawState(mode, idx, revealed) {
    var list = mode === 'visits' ? VISIT_CASES : PART_CASES;
    var c = list[idx];
    var inner = c.scene();
    if (!revealed) {
      inner += rect(206, 22, 174, 62, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
        same(293, 62, '?', RED, 34) +
        lab(293, 114, 'đoán trước đã', 'guess first', BLUE, 22);
    } else if (mode === 'visits') {
      var col = c.ans === 0 ? RED : c.ans === 2 ? GREEN : BLUE;
      var bg = c.ans === 0 ? '#fef2f2' : c.ans === 2 ? '#f0fdf4' : '#eff6ff';
      var vShort = [q('Ít hơn', 'Fewer'), q('Vẫn thế', 'Same'), q('Nhiều hơn', 'More')][c.ans];
      inner += rect(206, 22, 174, 62, bg, col, 2.5, 10) +
        lab(293, 44, c.res.vi, c.res.en, col, 22) +
        lab(293, 114, vShort.vi, vShort.en, col, 22);
    } else {
      var pCol = c.ans === 0 ? INK : c.ans === 1 ? GREEN : AMBER;
      var pBg = c.ans === 0 ? '#f8fafc' : c.ans === 1 ? '#f0fdf4' : '#fff7ed';
      var pShort = [q('A: Cánh hoa', 'A: Petals'), q('B: Ống hoa', 'B: Tube'), q('C: Nhị nhuỵ', 'C: Stamen')][c.ans];
      inner += rect(206, 22, 174, 62, pBg, pCol, 2.5, 10) +
        lab(293, 44, pShort.vi, pShort.en, pCol, 22) +
        lab(293, 114, 'xong câu này', 'case solved', GREEN, 22);
    }
    return S.card(inner, 162);
  }

  var MODEL = {
    need: NEED,
    visitCases: VISIT_CASES,
    partCases: PART_CASES,
    visitPicks: VISIT_PICKS,
    partPicks: PART_PICKS,
    drawState: drawState,
    draw: {
      path: path, rect: rect, dot: dot, nightBox: nightBox, greenBlade: greenBlade,
      flower: flower, moth: moth, scentWaves: scentWaves, clayPot: clayPot
    }
  };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 'visits', idx = 0;
    var lock = { visits: {}, part: {} };
    var hit = { visits: {}, part: {} };
    var done = { visits: false, part: false };

    function score(m) { return Object.keys(hit[m]).length; }

    function stuck() {
      return !done[mode] && Object.keys(lock[mode]).length >= 6;
    }

    /* Every case used but too few hits: open the missed ones again. */
    function reopen() {
      if (!stuck()) return;
      Object.keys(lock[mode]).forEach(function (i) { if (!hit[mode][i]) delete lock[mode][i]; });
    }

    function pick(choice) {
      var list = mode === 'visits' ? VISIT_CASES : PART_CASES;
      var k = String(idx);
      if (!lock[mode][k]) {
        lock[mode][k] = true;
        if (choice === list[idx].ans) hit[mode][k] = true;
      }
      if (!done[mode] && score(mode) >= NEED) {
        done[mode] = true;
        if (ctx && ctx.done) ctx.done(mode === 'visits' ? 'b8hq-t1' : 'b8hq-t2');
      }
      render();
    }

    function render() {
      clear(container);
      var list = mode === 'visits' ? VISIT_CASES : PART_CASES;
      var picks = mode === 'visits' ? VISIT_PICKS : PART_PICKS;
      var k = String(idx);
      var revealed = !!lock[mode][k];
      var c = list[idx];

      var modeRow = h('div', { class: 'wk-seg', 'data-role': 'mode' }, [
        h('button', {
          type: 'button', 'data-mode': 'visits', 'data-value': '0',
          'aria-pressed': String(mode === 'visits'),
          onclick: function () { mode = 'visits'; idx = 0; render(); }
        }, [bi(q('1. Một đêm mấy lượt bướm? (' + score('visits') + '/' + NEED + ')', '1. Moth visits per night? (' + score('visits') + '/' + NEED + ')'))]),
        h('button', {
          type: 'button', 'data-mode': 'part', 'data-value': '1',
          'aria-pressed': String(mode === 'part'),
          onclick: function () { mode = 'part'; idx = 0; render(); }
        }, [bi(q('2. Phần nào lo việc này? (' + score('part') + '/' + NEED + ')', '2. Which part handles this? (' + score('part') + '/' + NEED + ')'))])
      ]);

      var caseRow = h('div', { class: 'wk-seg', 'data-role': 'case' }, list.map(function (it, i) {
        var mark = hit[mode][String(i)] ? ' ✓' : (lock[mode][String(i)] ? ' •' : '');
        return h('button', {
          type: 'button', 'data-case': String(i), 'data-value': String(i),
          'aria-pressed': String(i === idx),
          onclick: function () { idx = i; reopen(); render(); }
        }, [bi(q((i + 1) + '. ' + it.name.vi + mark, (i + 1) + '. ' + it.name.en + mark))]);
      }));

      var pic = h('div', { 'data-role': 'picture' });
      pic.innerHTML = drawState(mode, idx, revealed);

      var pickRow = h('div', { class: 'wk-seg', 'data-role': 'pick' }, picks.map(function (p, i) {
        return h('button', {
          type: 'button', 'data-pick': String(i), 'data-value': String(i),
          'aria-pressed': String(revealed && c.ans === i),
          onclick: function () { pick(i); }
        }, [bi(p)]);
      }));

      var msgText = !revealed
        ? (mode === 'visits'
          ? q('Bông mẫu giả sử có 24 lượt bướm mỗi đêm. Con đoán trước rồi bấm chọn một trong ba mức.', 'Sample bloom gets 24 moth visits per night (supposed). Predict first, then pick one.')
          : q('Đọc mô tả câu ' + (idx + 1) + ', đoán xem phần nào của hoa lo việc này rồi bấm chọn.', 'Read case ' + (idx + 1) + ', predict which flower part handles it, then choose.'))
        : (hit[mode][k]
          ? q('Trúng ngay lần đầu! ' + c.note.vi, 'Right on the first try! ' + c.note.en)
          : q('Chưa khớp lần đầu: ' + c.note.vi, 'Missed first try: ' + c.note.en));
      if (stuck()) msgText = q(msgText.vi + ' Bấm một câu để đoán lại các câu chưa trúng.', msgText.en + ' Tap a case to retry the ones you missed.');

      var msg = h('div', { class: 'wk-msg', 'data-role': 'msg' }, [bi(msgText)]);
      container.appendChild(modeRow);
      container.appendChild(caseRow);
      container.appendChild(pic);
      container.appendChild(pickRow);
      container.appendChild(msg);
    }

    render();
  }

  mount.model = MODEL;
  KL.registerWidget('b8-night-cactus/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
