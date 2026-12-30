/* m4-average · Trung bình mỗi lần là bao nhiêu? (Chương trình GDPT 2018 lớp 4).
 * Original Vietnamese-English lesson, inline SVGs via KL.svg, widget m4-average/level-bars.
 * Grounded in Chương trình GDPT 2018 môn Toán lớp 4 (Thông tư 32/2018/TT-BGDĐT): finding the arithmetic mean
 * of whole numbers and solving real-world comparison problems without decimals or percentages.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', VIOLET = '#7c3aed', GREEN = '#15803d', BLUE = '#0284c7', AMBER = '#b45309', RED = '#dc2626';

  function b(vi, en) { return { vi: vi, en: en }; }
  function f1(v) { return +(+v).toFixed(1); }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    var fs = o.size || 21;
    var anchor = o.anchor || 'middle';
    var weight = o.weight || 800;
    var fill = o.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + S.esc(String(en)) + '</text>' +
      '</g>';
  }
  function search(lang, title, q) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) };
  }
  function vid(source, title, id) {
    return { kind: 'video', lang: 'vi', source: source, verified: '2026-12-21', title: title,
      url: 'https://www.youtube.com/watch?v=' + id };
  }
  function opt(vi, en, fbVi, fbEn, ok) {
    var r = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (ok) r.correct = true;
    return r;
  }

  /* ---------- SVG figures (viewBox 400 wide, font >= 21, Rule 91 box-fit verified) ---------- */
  /** One child: head (class cls) and shoulders, head centre (x, y). */
  function kid(x, y, cls, shirt) {
    return '<path d="M' + (x - 14) + ',' + (y + 30) + ' V' + (y + 25) + ' Q' + (x - 14) + ',' + (y + 14) + ' ' + x + ',' + (y + 14) + ' Q' + (x + 14) + ',' + (y + 14) + ' ' + (x + 14) + ',' + (y + 25) + ' V' + (y + 30) + ' Z" fill="' + shirt + '" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="11" fill="#fcd9b6" stroke="' + INK + '" stroke-width="1.8"/>' +
      '<path d="M' + (x - 11) + ',' + (y - 2) + ' A11,11 0 0 1 ' + (x + 11) + ',' + (y - 2) + ' Z" fill="#3f2a1d"/>' +
      '<circle cx="' + (x - 4) + '" cy="' + (y + 3) + '" r="1.5" fill="' + INK + '"/><circle cx="' + (x + 4) + '" cy="' + (y + 3) + '" r="1.5" fill="' + INK + '"/>';
  }
  /** One greeting card with a heart, top left corner (x, y). */
  function wish(x, y, cls) {
    return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="16" height="21" rx="2" fill="#fff" stroke="#be185d" stroke-width="1.6"/>' +
      '<path d="M' + (x + 8) + ',' + (y + 15) + ' L' + (x + 4) + ',' + (y + 10) + ' Q' + (x + 5) + ',' + (y + 6) + ' ' + (x + 8) + ',' + (y + 9) + ' Q' + (x + 11) + ',' + (y + 6) + ' ' + (x + 12) + ',' + (y + 10) + ' Z" fill="#f472b6"/>';
  }
  /** A stack of n blocks standing on baseY. */
  function stack(cx, baseY, n, w, h, cls, fill, stroke) {
    var s = '';
    for (var k = 0; k < n; k++) s += '<rect class="' + cls + '" x="' + (cx - w / 2) + '" y="' + (baseY - (k + 1) * h) + '" width="' + w + '" height="' + (h - 2) + '" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>';
    return s;
  }
  function floor(x1, x2, y) { return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#94a3b8" stroke-width="2.5"/>'; }

  /* hook: the cards lie in rows of 8, never one row or pile per child */
  var figHook = (function () {
    function team(x0, kids, cards, k, title, total, fill, line, ink, shirt) {
      var cx = x0 + 89, s = '<rect x="' + x0 + '" y="14" width="178" height="262" rx="14" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>', i;
      s += lbl(cx, 42, title[0], title[1], { size: 21, fill: ink });
      for (i = 0; i < kids; i++) s += kid(cx + (i - (kids - 1) / 2) * 33, 97, 'obj-kid-' + k, shirt);
      for (i = 0; i < cards; i++) s += wish(x0 + 10 + (i % 8) * 20, 140 + Math.floor(i / 8) * 26, 'obj-card-' + k);
      return s + lbl(cx, 241, total[0], total[1], { size: 21, fill: INK });
    }
    return {
      svg: S.card(team(14, 3, 15, 'a', ['Tổ A (3 bạn)', 'Team A (3)'], ['15 thiệp', '15 cards'], '#f5f3ff', '#a78bfa', VIOLET, '#c4b5fd') +
        team(208, 5, 20, 'b', ['Tổ B (5 bạn)', 'Team B (5)'], ['20 thiệp', '20 cards'], '#ecfdf5', '#86efac', GREEN, '#86efac'), 290),
      alt: b('Tổ A có 3 bạn, phía dưới là 15 tấm thiệp. Tổ B có 5 bạn, phía dưới là 20 tấm thiệp.', 'Team A has 3 students with 15 cards below them. Team B has 5 students with 20 cards below them.')
    };
  })();

  /* leveling: 2, 3, 4 blocks -> 3, 3, 3 (9 blocks on both sides) */
  var figLevelIdea = {
    svg: S.card(
      '<rect x="14" y="14" width="168" height="196" rx="12" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2.5"/>' + floor(26, 170, 192) +
      stack(48, 191, 2, 32, 26, 'lv-before', '#8b5cf6', '#5b21b6') + stack(98, 191, 3, 32, 26, 'lv-before', '#8b5cf6', '#5b21b6') + stack(148, 191, 4, 32, 26, 'lv-before', '#8b5cf6', '#5b21b6') +
      lbl(98, 42, 'Chưa đều', 'Uneven', { size: 21, fill: VIOLET }) +
      S.arrow(188, 112, 211, 112, GREEN, 4) +
      '<rect x="218" y="14" width="168" height="196" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' + floor(230, 374, 192) +
      stack(252, 191, 3, 32, 26, 'lv-after', '#22c55e', '#15803d') + stack(302, 191, 3, 32, 26, 'lv-after', '#22c55e', '#15803d') + stack(352, 191, 3, 32, 26, 'lv-after', '#22c55e', '#15803d') +
      lbl(302, 42, 'San cho đều', 'Leveled out', { size: 21, fill: GREEN }), 226),
    alt: b('Ba cột 2, 3 và 4 khối. Chuyển 1 khối từ cột cao nhất sang cột thấp nhất thì ba cột đều có 3 khối, tổng vẫn là 9 khối.', 'Stacks of 2, 3 and 4 blocks. Moving 1 block from the tallest to the shortest gives three stacks of 3; the total is still 9.')
  };

  /* the method: 3, 5, 7 blocks -> one stack of 15 -> 5, 5, 5 (other numbers than check c1) */
  var figFormula = (function () {
    var y = 226, s = lbl(80, 32, 'Cộng tổng', 'Add total', { size: 21, fill: BLUE }) + lbl(286, 32, 'Chia cho số cột', 'Divide by the stacks', { size: 21, fill: GREEN });
    s += floor(16, 118, y) + floor(172, 228, y) + floor(282, 384, y);
    [3, 5, 7].forEach(function (n, i) { s += stack(34 + i * 33, y - 1, n, 26, 10, 'fm-parts', '#8b5cf6', '#5b21b6') + lbl(34 + i * 33, y + 25, n, n, { size: 22 }); });
    s += S.arrow(128, 160, 162, 160, BLUE, 4) + stack(200, y - 1, 15, 30, 10, 'fm-total', '#38bdf8', '#0369a1') + lbl(200, y + 25, 15, 15, { size: 22, fill: BLUE }) + S.arrow(238, 160, 272, 160, GREEN, 4);
    [0, 1, 2].forEach(function (i) { s += stack(300 + i * 33, y - 1, 5, 26, 10, 'fm-equal', '#22c55e', '#15803d') + lbl(300 + i * 33, y + 25, 5, 5, { size: 22, fill: GREEN }); });
    return {
      svg: S.card(s + lbl(200, 284, 'Tổng các số : Số các số hạng', 'Sum ÷ Number of items', { size: 21, fill: INK }), 326),
      alt: b('Ba cột 3, 5 và 7 khối dồn thành một chồng 15 khối, rồi chia thành ba cột, mỗi cột 5 khối.', 'Stacks of 3, 5 and 7 blocks go into one stack of 15, then are shared into three stacks of 5.')
    };
  })();

  /* a zero still counts: coins saved on five school days, nothing on Wednesday */
  var figZeroCounts = (function () {
    var coins = [3, 2, 0, 4, 1], days = [['T2', 'Mon'], ['T3', 'Tue'], ['T4', 'Wed'], ['T5', 'Thu'], ['T6', 'Fri']];
    var s = '<rect x="14" y="14" width="372" height="262" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="2.5"/>' + lbl(200, 42, 'Lần bằng 0 vẫn tính 1 lần', 'A zero still counts as 1', { size: 21, fill: RED });
    coins.forEach(function (n, i) {
      var x = 28 + i * 70, zero = n === 0;
      s += '<rect class="obj-slot" x="' + x + '" y="84" width="64" height="66" rx="10" fill="' + (zero ? '#fee2e2' : '#fef3c7') + '" stroke="' + (zero ? RED : AMBER) + '" stroke-width="2.5"/>';
      if (zero) s += lbl(x + 32, 126, 0, 0, { size: 26, fill: RED });
      for (var k = 0; k < n; k++) s += '<circle class="obj-coin" cx="' + (x + 20 + (k % 2) * 24) + '" cy="' + (133 - Math.floor(k / 2) * 24) + '" r="10" fill="#facc15" stroke="#a16207" stroke-width="2"/>';
      s += lbl(x + 32, 176, days[i][0], days[i][1], { size: 21, fill: zero ? RED : INK });
    });
    return {
      svg: S.card(s + lbl(200, 234, 'Đếm đủ 5 ngày → chia cho 5', 'Count all 5 days → ÷ 5', { size: 21, fill: INK }), 290),
      alt: b('Năm ngày bỏ xu vào hộp: 3 xu, 2 xu, 0 xu, 4 xu và 1 xu. Ngày thứ tư không có xu nào nhưng vẫn tính, nên chia cho 5.', 'Coins put in a box on five days: 3, 2, 0, 4 and 1. Wednesday has none but still counts, so divide by 5.')
    };
  })();

  /* two teams of different sizes: 6 cards for 2 children, 8 cards for 4 children */
  var figCompare = (function () {
    function team(x0, kids, each, title, calc, fill, ink, shirt) {
      var cx = x0 + 83, s = '<rect x="' + x0 + '" y="82" width="166" height="244" rx="12" fill="' + fill + '" stroke="' + ink + '" stroke-width="2.5"/>' + lbl(cx, 108, title[0], title[1], { size: 21, fill: ink });
      for (var i = 0; i < kids; i++) {
        var x = cx + (i - (kids - 1) / 2) * 36;
        for (var k = 0; k < each; k++) s += wish(x - 8, 196 - k * 25, 'cmp-card');
        s += kid(x, 234, 'cmp-kid', shirt);
      }
      return s + lbl(cx, 291, calc[0], calc[1], { size: 21, fill: INK });
    }
    return {
      svg: S.card(lbl(200, 34, 'Khác số người → So từng bạn', 'Different sizes → Per kid', { size: 21, fill: GREEN }) +
        team(24, 2, 3, ['Nhóm ít bạn', 'Smaller team'], ['6 : 2 = 3', '6 ÷ 2 = 3'], '#ede9fe', VIOLET, '#c4b5fd') +
        team(210, 4, 2, ['Nhóm đông', 'Larger team'], ['8 : 4 = 2', '8 ÷ 4 = 2'], '#dbeafe', '#1d4ed8', '#93c5fd'), 340),
      alt: b('Nhóm ít bạn có 2 bạn làm 6 thiệp, mỗi bạn 3 thiệp. Nhóm đông có 4 bạn làm 8 thiệp, mỗi bạn 2 thiệp.', 'The smaller team has 2 students and 6 cards, 3 each. The larger team has 4 students and 8 cards, 2 each.')
    };
  })();

  /* 3-bar block chart for c2: 6, 7, 11 blocks (total 24, mean 8 — matches NO bar!) */
  var figC2Blocks = (function () {
    var vals = [6, 7, 11];
    var baseY = 180, unitH = 12, boxW = 46;
    var xs = [86, 200, 314];
    var s = '<rect x="14" y="14" width="372" height="202" rx="14" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2.5"/>';
    s += '<line x1="32" y1="' + baseY + '" x2="368" y2="' + baseY + '" stroke="#94a3b8" stroke-width="2.5"/>';
    for (var i = 0; i < vals.length; i++) {
      var x = xs[i] - boxW / 2;
      for (var k = 0; k < vals[i]; k++) {
        var y = baseY - (k + 1) * unitH + 2;
        s += '<rect class="c2-block" x="' + x + '" y="' + y + '" width="' + boxW + '" height="' + (unitH - 2) + '" rx="3" fill="#8b5cf6" stroke="#5b21b6" stroke-width="1.4"/>';
      }
      s += '<text x="' + xs[i] + '" y="206" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + vals[i] + '</text>';
    }
    return {
      svg: S.card(s, 230),
      alt: b('Biểu đồ 3 cột khối gồm 6 khối, 7 khối và 11 khối (tổng 24 khối).', 'Bar chart of 3 stacks with 6, 7, and 11 blocks (24 blocks total).')
    };
  })();

  var figConnectTable = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="196" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' +
      lbl(200, 40, 'Bánh chưng bán 3 ngày', 'Cakes sold in 3 days', { size: 21, fill: VIOLET }) +
      '<rect x="28" y="80" width="110" height="58" fill="#ede9fe" stroke="#a78bfa" stroke-width="2"/>' +
      '<rect x="145" y="80" width="110" height="58" fill="#ede9fe" stroke="#a78bfa" stroke-width="2"/>' +
      '<rect x="262" y="80" width="110" height="58" fill="#ede9fe" stroke="#a78bfa" stroke-width="2"/>' +
      lbl(83, 104, 'Ngày 1', 'Day 1', { size: 21, fill: INK }) +
      lbl(200, 104, 'Ngày 2', 'Day 2', { size: 21, fill: INK }) +
      lbl(317, 104, 'Ngày 3', 'Day 3', { size: 21, fill: INK }) +
      '<rect x="28" y="138" width="110" height="54" fill="#fff" stroke="#a78bfa" stroke-width="2"/>' +
      '<rect x="145" y="138" width="110" height="54" fill="#fff" stroke="#a78bfa" stroke-width="2"/>' +
      '<rect x="262" y="138" width="110" height="54" fill="#fff" stroke="#a78bfa" stroke-width="2"/>' +
      lbl(83, 174, '13', '13', { size: 24, fill: BLUE }) +
      lbl(200, 174, '21', '21', { size: 24, fill: BLUE }) +
      lbl(317, 174, 'a', 'a', { size: 24, fill: VIOLET }), 224),
    alt: b('Bảng số liệu 3 ngày bán bánh chưng: Ngày 1 bán 13 chiếc, Ngày 2 bán 21 chiếc, Ngày 3 bán a chiếc.', 'Table of cakes sold over 3 days: Day 1 sold 13, Day 2 sold 21, Day 3 sold a.')
  };

  /* Summary map: 2, 0 and 4 blocks -> one stack of 6 -> 2, 2, 2 */
  var figSummary = (function () {
    function box(i, title, a, c, ink, fill) {
      var x = 14 + i * 129, cx = x + 57;
      return '<rect x="' + x + '" y="14" width="114" height="258" rx="14" fill="' + fill + '" stroke="' + ink + '" stroke-width="3"/>' +
        lbl(cx, 42, title[0], title[1], { size: 21, fill: ink }) + floor(x + 14, x + 100, 158) +
        lbl(cx, 184, a[0], a[1], { size: 21, fill: INK }) + lbl(cx, 238, c[0], c[1], { size: 21, fill: i ? INK : RED });
    }
    var s = box(0, ['1. DỒN', '1. ADD'], ['Cộng hết', 'Add all'], ['cả số 0', 'keep 0s'], VIOLET, '#f5f3ff') +
      box(1, ['2. CHIA', '2. DIVIDE'], ['Chia đủ', 'by how'], ['số lần', 'many'], BLUE, '#eff6ff') +
      box(2, ['3. SO', '3. SHARE'], ['Mức đều', 'Same'], ['mỗi phần', 'for all'], GREEN, '#f0fdf4');
    s += stack(43, 157, 2, 22, 11, 'sum-parts', '#8b5cf6', '#5b21b6') + lbl(71, 154, 0, 0, { size: 22, fill: RED }) + stack(99, 157, 4, 22, 11, 'sum-parts', '#8b5cf6', '#5b21b6');
    s += stack(200, 157, 6, 26, 11, 'sum-total', '#38bdf8', '#0369a1');
    [301, 329, 357].forEach(function (x) { s += stack(x, 157, 2, 22, 11, 'sum-equal', '#22c55e', '#15803d'); });
    return {
      svg: S.card(s, 286),
      alt: b('Ba bước tìm trung bình cộng: 1. Dồn hết lại, cả số 0: 2, 0 và 4 khối. 2. Có 6 khối, chia đủ cho 3 lần. 3. So mức đều: mỗi phần 2 khối.', 'Three steps for the average: 1. Add all, zeros too: 2, 0 and 4 blocks. 2. There are 6 blocks; divide by all 3 entries. 3. Share: 2 blocks for each.')
    };
  })();

  KL.registerLesson({
    id: 'm4-average',
    version: 2,
    minutes: 22,
    summary: b(
      'Tổ A 3 bạn làm 15 thiệp, tổ B 5 bạn làm 20 thiệp. Tổ nào làm nhanh hơn tính theo mỗi bạn?',
      'Team A (3 kids) makes 15 cards; Team B (5 kids) makes 20. Which team works faster per child?'
    ),
    terms: [
      { vi: 'trung bình cộng', en: 'average (mean)', note: b('Kết quả khi cộng tổng các số rồi chia đều cho số các số hạng.', 'The equal share found by adding all values and dividing by the count.') },
      { vi: 'số các số hạng', en: 'number of items', note: b('Tổng số lần hoặc số phần tham gia tính, kể cả lần bằng 0.', 'Total count of entries included in the mean, including zeros.') },
      { vi: 'san đều', en: 'levelling out', note: b('Chuyển phần hơn từ nhóm nhiều sang nhóm ít mà tổng không đổi.', 'Moving extras from larger piles to smaller ones without changing the total.') }
    ],
    videos: [
      vid('Học trực tuyến OLM', b('Tìm số trung bình cộng Toán 4 (OLM)', 'Finding the average Grade 4 (OLM)'), 'wOiGKO_vri8'),
      vid('VietJack Tiểu học & THCS', b('Toán 4: Tìm số trung bình cộng (VietJack)', 'Grade 4 Math: Average (VietJack)'), 'Kxy4SKvgKe4'),
      vid('VietJack Tiểu học & THCS', b('Luyện tập tìm số trung bình cộng (VietJack)', 'Average practice (VietJack)'), 'L8lJVzuPbjw'),
      search('en', b('Tìm trung bình cộng bằng cách chia đều', 'Finding the mean by sharing equally'), 'finding the mean average sharing equally elementary math'),
      search('en', b('Hiểu trung bình cộng qua san cột', 'Understanding mean by levelling bars'), 'finding the mean average leveling blocks grade 4 math')
    ],
    steps: {
      hook: {
        scenario: b(
          'Cả lớp thi làm thiệp tặng cô. Tổ A có 3 bạn làm tổng cộng 15 thiệp. Tổ B có 5 bạn làm tổng cộng 20 thiệp.',
          'The class makes greeting cards. Team A has 3 students making 15 cards total. Team B has 5 students making 20 cards total.'
        ),
        figure: figHook,
        prompt: b('Tính trung bình theo từng bạn, tổ nào làm nhanh hơn?', 'Per student on average, which team made cards faster?'),
        options: [
          { text: b('Tổ B', 'Team B') },
          { text: b('Hai tổ như nhau', 'Both the same') },
          { text: b('Tổ A', 'Team A') }
        ],
        answer: 2,
        reveal: b(
          'Tổ A có 15 : 3 = 5 thiệp/bạn, còn tổ B có 20 : 5 = 4 thiệp/bạn. Khi hai nhóm khác số người, phải chia đều cho từng người mới so công bằng được.',
          'Team A made 15 ÷ 3 = 5 cards per student while Team B made 20 ÷ 5 = 4. Compare per person when group sizes differ.'
        )
      },
      explore: {
        widget: 'm4-average/level-bars',
        intro: b(
          'Chơi "San cột": bấm "Chuyển 1 khối" để dời khối từ cột cao nhất sang cột thấp nhất và nhìn tổng số khối.',
          'Play "Level bars": tap "Move 1 block" from tallest to shortest and watch the total blocks.'
        ),
        tasks: [
          { id: 'move-one', auto: true, text: b('Bấm "Chuyển 1 khối" ít nhất 1 lần và xem tổng khối.', 'Tap "Move 1 block" once and watch the total.') },
          { id: 'level-one', auto: true, text: b('San đều xong 1 bài cho mọi cột cao bằng nhau.', 'Level 1 puzzle so every bar has the same height.') },
          { id: 'level-two', auto: true, text: b('Đổi sang mức khác số cột và san đều thêm 1 bài.', 'Switch to another bar count and level a second puzzle.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Từ san đều đến phép chia', 'From levelling to division'),
            items: [
              { svg: figLevelIdea.svg, alt: figLevelIdea.alt, text: b('San cột cao sang cột thấp giúp mọi cột bằng nhau, tổng giữ nguyên.', 'Levelling tall bars into short ones makes them equal with the same total.') },
              { svg: figFormula.svg, alt: figFormula.alt, text: b('Tìm trung bình cộng: cộng tổng các số rồi chia số các số hạng.', 'To find the average: add all values, then divide by how many there are.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'm4av-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Có 3 rổ na đựng 4 quả, 6 quả và 8 quả. Khi san đều cho 3 rổ, điều gì đúng?', 'Three baskets hold 4, 6 and 8 custard apples. When levelled across all 3, what is true?'),
              options: [
                opt('Tổng còn 12, mỗi rổ 4 quả', 'Total is 12, 4 per basket', 'San từ rổ này sang rổ kia không làm mất quả nào; tổng vẫn giữ 4 + 6 + 8 = 18 quả.', 'Moving fruit between baskets keeps the total at 4 + 6 + 8 = 18.'),
                opt('Tổng vẫn 18, mỗi rổ 6 quả', 'Total stays 18, 6 a basket', 'Đúng. Chuyển 2 quả từ rổ 8 sang rổ 4: tổng giữ 18 quả, mỗi rổ có 18 : 3 = 6 quả.', 'Right. Move 2 from 8 to 4: total stays 18, and 18 ÷ 3 = 6 per basket.', true),
                opt('Tổng lên 24, mỗi rổ 8 quả', 'Total hits 24, 8 per basket', 'San đều không tạo thêm quả mới; tổng phải giữ nguyên là 18 quả.', 'Levelling does not create new fruit; the total must stay 18.')
              ],
              explain: b('San đều giữ nguyên tổng (4 + 6 + 8 = 18 quả) rồi chia đều cho 3 rổ nên mỗi rổ có 6 quả.', 'Levelling keeps the total (4 + 6 + 8 = 18) and shares it across 3 baskets, giving 6 each.')
            }
          },
          {
            type: 'chain',
            title: b('Tránh hai bẫy hay gặp', 'Avoid two common traps'),
            items: [
              { svg: figZeroCounts.svg, alt: figZeroCounts.alt, text: b('Lần có số 0 vẫn đếm đủ vào số các số hạng khi chia.', 'An entry of 0 still counts in the total number of items.') },
              { svg: figCompare.svg, alt: figCompare.alt, text: b('Hai nhóm khác số người thì so trung bình mỗi người, không so tổng.', 'For groups of different sizes, compare per person rather than total.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: b(
              '“Tìm trung bình lúc nào cũng chia 2.” Sai. Có 3 số thì chia 3, 4 số thì chia 4; kết quả không nhất thiết trùng số đã cho.',
              '“Always divide by 2 for an average.” Wrong. Divide by the count of numbers—3 for three, 4 for four—and the mean need not match any given value.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'm4av-c2',
              type: 'numeric',
              kind: 'compute',
              figure: figC2Blocks,
              prompt: b('Nhìn 3 cột khối (6, 7 và 11 khối): đoán rồi tính xem san đều mỗi cột cao mấy khối?', 'Look at the 3 stacks (6, 7 and 11 blocks): estimate and find the equal height of each stack.'),
              answer: 8,
              unit: b('khối', 'blocks'),
              wrongFeedback: b('Con dời khối từ cột cao nhất sang hai cột thấp cho đến khi ba cột bằng nhau.', 'Move blocks from the tallest stack to the two short ones until all three match.'),
              explain: b('Tổng 3 cột là 6 + 7 + 11 = 24 khối; san đều mỗi cột có 24 : 3 = 8 khối (không trùng số nào trong 6, 7, 11).', 'Total is 6 + 7 + 11 = 24 blocks; levelled height is 24 ÷ 3 = 8 blocks (matching none of 6, 7, 11).')
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figLevelIdea.svg, alt: figLevelIdea.alt, text: b('San đều không làm đổi tổng.', 'Levelling keeps the total unchanged.') },
          { svg: figFormula.svg, alt: figFormula.alt, text: b('Lấy tổng chia số các số hạng.', 'Divide the sum by item count.') },
          { svg: figCompare.svg, alt: figCompare.alt, text: b('So trung bình mỗi người, không so tổng.', 'Compare per person, not totals.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: b('Bài Nhân và chia: tìm trung bình cộng chính là chia đều tổng thành các phần bằng nhau.', 'Multiply and divide: finding an average shares the total into equal parts.') },
          { lesson: 'm3-data-tables', note: b('Bài Bảng số liệu: đọc đúng số liệu từng ngày/nhóm trong bảng rồi mới cộng tổng để tính trung bình.', 'Data tables: read each day or group from the table first, then add and divide.') },
          { lesson: 'm4-expressions', note: b('Bài Biểu thức: muốn tính trung bình bằng một biểu thức, phải đặt dấu ngoặc quanh tổng trước dấu chia.', 'Expressions: put parentheses around the sum before dividing to write an average.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm4av-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Bốn số có trung bình cộng là 9. Ba số trong đó là 8, 10 và 7. Số còn lại là bao nhiêu?', 'Four numbers have an average of 9. Three of them are 8, 10 and 7. What is the other number?'),
            options: [
              opt('11', '11', 'Đúng rồi. Bốn số cộng lại là 9 × 4 = 36, ba số đã biết cộng lại là 25, nên số còn lại là 36 − 25 = 11.', 'Yes. The four numbers add to 9 × 4 = 36 and the three known ones to 25, so the other is 36 − 25 = 11.', true),
              opt('10', '10', 'Con thử lại: 8 + 10 + 7 + 10 = 35. Bốn số phải cộng lại được 9 × 4.', 'Test it: 8 + 10 + 7 + 10 = 35. The four numbers must add to 9 × 4.'),
              opt('25', '25', '25 là tổng của ba số đã biết. Con tìm tiếp tổng của cả bốn số.', '25 is the sum of the three known numbers. Now find the sum of all four.')
            ],
            explain: b('Tổng bốn số là 9 × 4 = 36. Số còn lại là 36 − (8 + 10 + 7) = 11.', 'The four numbers add to 9 × 4 = 36. The other number is 36 − (8 + 10 + 7) = 11.')
          },
          {
            id: 'm4av-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: b('Ba ngày đầu, lớp 4A gom trung bình 12 kg giấy mỗi ngày. Ngày thứ tư gom 16 kg. Trung bình bốn ngày là mấy kg?', 'For three days Class 4A collects 12 kg of paper a day on average. On day four, 16 kg. What is the four-day average?'),
            answer: 13,
            unit: b('kg', 'kg'),
            wrongFeedback: b('Ba ngày đầu có tất cả bao nhiêu kg? Con không lấy trung bình của 12 và 16 được đâu.', 'How many kg in the first three days? You cannot just average 12 and 16.'),
            explain: b('Ba ngày đầu có 12 × 3 = 36 kg. Bốn ngày có 36 + 16 = 52 kg, trung bình 52 : 4 = 13 kg.', 'The first three days total 12 × 3 = 36 kg. Four days total 36 + 16 = 52 kg, so the average is 52 ÷ 4 = 13 kg.')
          },
          {
            id: 'm4av-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Bốn tuần Mai để dành 20, 0, 16 và 24 nghìn đồng. Mai tính trung bình: 60 : 3 = 20. Mai sai ở đâu?', 'In four weeks Mai saves 20, 0, 16 and 24 thousand dong. For the weekly average she writes 60 ÷ 3 = 20. What is wrong?'),
            options: [
              opt('Tính sai tổng', 'The total is wrong', 'Con cộng lại: 20 + 0 + 16 + 24 đúng bằng 60.', 'Add again: 20 + 0 + 16 + 24 is 60.'),
              opt('Chọn sai số chia', 'The divisor is wrong', 'Đúng rồi. Có 4 tuần nên phải lấy 60 : 4 = 15 nghìn đồng.', 'Yes. There are 4 weeks, so it is 60 ÷ 4 = 15 thousand dong.', true),
              opt('Chia nhầm, 60 : 3 không bằng 20', '60 ÷ 3 is not 20', '60 : 3 = 20 là đúng. Con xem số 3 ở đâu ra.', '60 ÷ 3 = 20 is correct. Where did the 3 come from?')
            ],
            explain: b('Tuần để dành 0 đồng vẫn là một tuần. Trung bình là 60 : 4 = 15 nghìn đồng.', 'A week with 0 saved is still a week. The average is 60 ÷ 4 = 15 thousand dong.')
          },
          {
            id: 'm4av-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Ba ngày Nam đọc trung bình 7 trang mỗi ngày. Nếu ngày thứ ba đọc thêm 6 trang thì trung bình là bao nhiêu?', 'Over 3 days Nam reads 7 pages a day on average. If he reads 6 more on Day 3, what is the average?'),
            options: [
              opt('13 trang', '13 pages', '6 trang đọc thêm phải san đều cho cả 3 ngày, không phải ngày nào cũng thêm 6.', 'The 6 extra pages are shared over all 3 days; not every day gets 6 more.'),
              opt('7 trang', '7 pages', 'Con tính lại tổng số trang: đọc thêm thì tổng có đổi không?', 'Work out the total again: does it change when he reads more?'),
              opt('9 trang', '9 pages', 'Đúng rồi. Tổng cũ là 7 × 3 = 21, tổng mới là 27, và 27 : 3 = 9.', 'Yes. The old total is 7 × 3 = 21, the new one is 27, and 27 ÷ 3 = 9.', true)
            ],
            explain: b('Thêm 6 trang san đều cho 3 ngày thì mỗi ngày thêm 6 : 3 = 2 trang, trung bình là 7 + 2 = 9 trang.', 'Six more pages shared over 3 days add 6 ÷ 3 = 2 to each day, so the average is 7 + 2 = 9 pages.')
          }
        ]
      },
      apply: {
        intro: b('Dùng số trung bình cộng để lên kế hoạch và tìm mức cần đạt cho chặng tiếp theo.', 'Use averages to plan ahead and find the target for the next step.'),
        questions: [
          {
            id: 'm4av-a1',
            type: 'numeric',
            kind: 'real-world',
            prompt: b('Trong 3 ngày, Bình đọc 12, 9 và 9 trang sách. Giữ đúng mức trung bình mỗi ngày đó, Bình cần mấy ngày để đọc xong truyện 70 trang?', 'Over 3 days Binh read 12, 9 and 9 pages. At that daily average, how many days does he need to finish a 70-page book?'),
            answer: 7,
            unit: b('ngày', 'days'),
            wrongFeedback: b('Mỗi ngày Bình đọc trung bình mấy trang? Đọc như thế thì 70 trang cần mấy ngày?', 'How many pages a day is that on average? At that pace, how many days for 70 pages?'),
            explain: b('Trung bình mỗi ngày Bình đọc (12 + 9 + 9) : 3 = 10 trang (không trùng số nào trong 3 ngày). Để đọc 70 trang cần 70 : 10 = 7 ngày.', 'Daily mean is (12 + 9 + 9) ÷ 3 = 10 pages (matching none of the 3 days). Reading 70 pages takes 70 ÷ 10 = 7 days.')
          },
          {
            id: 'm4av-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Đội bóng rổ muốn đạt trung bình 18 điểm mỗi trận. Bốn trận ghi 14, 19, 11, 16 điểm. Cả bốn trận thiếu mấy điểm?', 'A team wants 18 points a game on average. Four games: 14, 19, 11, 16. How many points short is it in all?'),
            options: [
              opt('3 điểm', '3 points', '3 điểm là phần thiếu tính theo mỗi trận. Đề hỏi cả bốn trận.', '3 points is the shortfall per game. The question asks about all four games.'),
              opt('12 điểm', '12 points', 'Đúng rồi. Cần 18 × 4 = 72 điểm, đội mới có 60 điểm.', 'Yes. The team needs 18 × 4 = 72 points and has 60.', true),
              opt('Không thiếu', 'None', 'Con cộng điểm bốn trận rồi so với 18 × 4.', 'Add the four scores and compare with 18 × 4.')
            ],
            explain: b('Muốn trung bình 18 thì bốn trận phải có 18 × 4 = 72 điểm. Đội ghi 60 điểm, còn thiếu 12 điểm.', 'To average 18, four games need 18 × 4 = 72 points. The team has 60, so it is 12 short.')
          },
          {
            id: 'm4av-a3',
            type: 'mcq',
            kind: 'connect',
            figure: figConnectTable,
            prompt: b('Bảng ghi số bánh bán 3 ngày là 13, 21 và a chiếc. Khi a = 23, trung bình mỗi ngày bán mấy chiếc?', 'The 3-day table shows 13, 21 and a cakes sold. When a = 23, what is the daily mean?'),
            options: [
              opt('19 chiếc/ngày', '19 cakes/day', 'Đúng. Thay a = 23 vào (13 + 21 + a) : 3 được (13 + 21 + 23) : 3 = 57 : 3 = 19 chiếc/ngày.', 'Right. Substituting a = 23 into (13 + 21 + a) ÷ 3 gives 57 ÷ 3 = 19 cakes/day.', true),
              opt('57 chiếc/ngày', '57 cakes/day', '57 mới là tổng 3 ngày; còn phải chia đều cho 3 ngày nữa.', '57 is the 3-day total; you still divide by 3 days.'),
              opt('17 chiếc/ngày', '17 cakes/day', '17 là kết quả khi bỏ quên ngày thứ ba (chỉ tính (13 + 21) : 2). Phải cộng cả a rồi chia 3.', '17 comes from skipping Day 3 ((13 + 21) ÷ 2). Include a and divide by 3.')
            ],
            explain: b('Thay a = 23 vào biểu thức chứa chữ (13 + 21 + a) : 3 được (13 + 21 + 23) : 3 = 57 : 3 = 19 chiếc/ngày.', 'Substitute a = 23 into (13 + 21 + a) ÷ 3 to get 57 ÷ 3 = 19 cakes/day.')
          },
          {
            id: 'm4av-a4',
            type: 'open',
            kind: 'real-world',
            prompt: b('Bốn ngày Hà đọc trung bình 12 trang mỗi ngày, nhưng không ngày nào đọc đúng 12 trang. Bốn ngày đó Hà có thể đọc bao nhiêu trang? Giải thích.', 'Over four days Ha reads 12 pages a day on average, but never exactly 12. What could the four numbers be? Explain.'),
            points: [
              b('Tổng bốn ngày phải là 12 × 4 = 48 trang.', 'The four days must total 12 × 4 = 48 pages.'),
              b('Bốn số cộng lại đúng 48, không số nào là 12.', 'The four numbers add to 48 and none is 12.'),
              b('Giải thích: ngày thừa bù cho ngày thiếu.', 'Explains that extra pages on some days make up for fewer on others.')
            ],
            model: b('Tổng phải là 48 trang. Ví dụ 10, 14, 11 và 13 trang: 10 + 14 + 11 + 13 = 48. Ngày 14 trang bù cho ngày 10 trang, ngày 13 bù cho ngày 11.', 'The total must be 48 pages. For example 10, 14, 11 and 13: 10 + 14 + 11 + 13 = 48. The 14 makes up for the 10, and the 13 for the 11.'),
            explain: b('Có nhiều đáp án đúng. Chỉ cần tổng bằng 48 và không ngày nào là 12 trang.', 'Many answers are right, as long as the total is 48 and no day is 12.')
          }
        ],
        mission: b(
          'Ghi lại số phút con đọc sách trong 3 ngày tới rồi cùng bố mẹ cộng tổng và chia 3 để xem trung bình mỗi ngày.',
          'Record your reading minutes for 3 days, then add them and divide by 3 with your parents.'
        )
      },
      review: {
        cards: [
          { id: 'm4av-r1', front: b('Muốn tìm số trung bình cộng của nhiều số, ta làm gì?', 'How do you find the average of several numbers?'), back: b('Cộng tổng các số rồi chia cho số các số hạng.', 'Add all the numbers, then divide by how many numbers there are.') },
          { id: 'm4av-r2', front: b('Khi san đều các cột bằng nhau, tổng số khối có đổi không?', 'When you level bars to the same height, does the total change?'), back: b('Không đổi. Chỉ dời phần hơn từ cột cao sang cột thấp.', 'No. You only move extra blocks from tall bars to short bars.') },
          { id: 'm4av-r3', front: b('Nếu một tuần tiết kiệm 0 đồng, có bỏ tuần đó khi tính trung bình không?', 'If one week has 0 saved, do you drop it from the average?'), back: b('Không. Tuần bằng 0 vẫn phải đếm vào số các số hạng.', 'No. A zero week still counts in the number of items.') },
          { id: 'm4av-r4', front: b('Hai nhóm khác số người, so bằng tổng hay trung bình mỗi người?', 'For two groups of different sizes, compare totals or per-person averages?'), back: b('So bằng trung bình mỗi người (tổng chia số người) mới công bằng.', 'Compare per-person averages (total divided by members) to be fair.') },
          { id: 'm4av-r5', front: b('Viết biểu thức tìm trung bình của 3 số a, b, c cần nhớ dấu gì?', 'What symbols are essential when writing the average of a, b, c as one expression?'), back: b('Đặt dấu ngoặc quanh tổng trước dấu chia: (a + b + c) : 3.', 'Put parentheses around the sum before dividing: (a + b + c) ÷ 3.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
