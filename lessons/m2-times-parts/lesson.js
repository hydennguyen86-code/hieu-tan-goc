/* [Gemini] m2-times-parts · Thừa số, tích; số bị chia, số chia, thương (grade 2, Toán).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT),
 * mạch Số và phép tính lớp 2 (chưa đối chiếu số bài và lời văn trong SGK Toán 2).
 * Scope: bảng nhân 2, bảng nhân 5, bảng chia 2, bảng chia 5; dấu ":" tiếng Việt và "÷" tiếng Anh.
 * Multiplication meaning matches m2-times-2-5: a × b = a taken b times (b equal groups of a).
 * Does NOT state commutativity rule, remainders, division by 0, or finding unknowns.
 * All text, drawings, and code are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', SLATE = '#64748b';

  function q(vi, en, sayVi, sayEn) {
    var o = { vi: vi, en: en };
    if (sayVi || sayEn) o.say = { vi: sayVi || vi, en: sayEn || en };
    return o;
  }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }

  /** Division sign: ":" for Vietnamese and "÷" for English side by side, so neither runs into the label below. */
  function divSign(x, y, size) {
    return '<g class="bi-svg"><text class="vi" x="' + (x - 10) + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + INK + '">:</text>' +
      '<text class="en" x="' + (x + 9) + '" y="' + y + '" text-anchor="middle" font-size="' + Math.round(size * 0.8) + '" font-weight="800" fill="' + INK + '">÷</text></g>';
  }

  function numCard(vi, en) {
    var e = en || vi;
    var two = e !== vi, sz = two ? 36 : (String(vi).length > 5 ? 36 : 46);
    return '<svg viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="160" height="116" rx="14" fill="#f8fafc"/>' +
      '<rect x="10" y="10" width="140" height="96" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>' +
      T(80, two ? 54 : 74, String(vi), String(e), { size: sz, weight: 800, fill: INK }) +
      '</svg>';
  }

  function wordCard(vi, en) {
    return '<svg viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="160" height="116" rx="14" fill="#f8fafc"/>' +
      '<rect x="10" y="10" width="140" height="96" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>' +
      T(80, 52, vi, en, { size: 22, weight: 800, fill: INK }) +
      '</svg>';
  }

  /** Draw n plates in a row, each holding `per` oranges. */
  function platesOfOranges(n, per) {
    var out = '<rect width="400" height="175" rx="16" fill="#fffbeb"/>' +
      '<rect x="14" y="14" width="372" height="147" rx="10" fill="#ffffff" stroke="#fde68a" stroke-width="1.5"/>';
    var pw = Math.min(96, Math.floor(340 / n) - 10);
    var tot = n * pw + (n - 1) * 10;
    var x0 = Math.round((400 - tot) / 2);
    for (var i = 0; i < n; i++) {
      var cx = x0 + i * (pw + 10) + pw / 2;
      out += '<g class="obj-plate">' +
        '<ellipse cx="' + cx + '" cy="112" rx="' + (pw * 0.44).toFixed(1) + '" ry="18" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>';
      for (var j = 0; j < per; j++) {
        var ox = cx + (j - (per - 1) / 2) * 26;
        out += '<g class="obj-orange"><circle cx="' + ox.toFixed(1) + '" cy="92" r="11" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
          '<path d="M' + ox.toFixed(1) + ',81 l3,-6" stroke="' + GREEN + '" stroke-width="2.5" stroke-linecap="round"/></g>';
      }
      out += '</g>';
    }
    return '<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  /** Draw equal groups of dots (groups boxes, each with per dots) + optional equation underneath. */
  function equalGroupsEq(groups, per, eqVi, eqEn, highlightIdx, dotColor) {
    var out = '';
    var colsG = groups <= 5 ? groups : Math.ceil(groups / 2);
    var rowsG = groups <= 5 ? 1 : 2;
    var bw = Math.min(82, Math.floor(356 / colsG) - 8);
    var bh = rowsG === 1 ? 74 : 46;
    var totW = colsG * bw + (colsG - 1) * 8;
    var x0 = Math.round((400 - totW) / 2);
    for (var g = 0; g < groups; g++) {
      var gc = g % colsG;
      var gr = Math.floor(g / colsG);
      var gx = x0 + gc * (bw + 8);
      var gy = 14 + gr * (bh + 8);
      out += '<g class="obj-group">' +
        '<rect x="' + gx + '" y="' + gy + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>';
      var dc = per <= 2 ? per : (per <= 4 ? 2 : 3);
      var dr = Math.ceil(per / dc);
      for (var d = 0; d < per; d++) {
        var c = d % dc;
        var r = Math.floor(d / dc);
        var px = gx + (bw / (dc + 1)) * (c + 1);
        var py = gy + (bh / (dr + 1)) * (r + 1);
        out += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (rowsG === 2 ? 4.5 : 6) + '" fill="' + (dotColor || '#f97316') + '" stroke="#7c2d12" stroke-width="1.2"/>';
      }
      out += '</g>';
    }
    if (eqVi) {
      out += T(200, 152, eqVi, eqEn || eqVi, { size: 32, weight: 800, fill: INK });
    }
    var h = eqVi ? 205 : 28 + rowsG * bh + (rowsG - 1) * 8;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + out + '</svg>';
  }

  /** Equation with one number neutrally circled (no label, no colour hint). */
  function eqWithCircle(a, opVi, opEn, b, res, circlePos) {
    var out = '<rect width="400" height="160" rx="16" fill="#f8fafc"/>' +
      '<rect x="18" y="18" width="364" height="124" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>';
    var xs = [84, 200, 316];
    var vals = [String(a), String(b), String(res)];
    out += (opVi === opEn ? T(142, 92, opVi, opEn, { size: 36, weight: 800, fill: INK }) : divSign(142, 92, 36));
    out += '<text x="258" y="92" text-anchor="middle" font-size="38" font-weight="800" fill="' + INK + '">=</text>';
    for (var i = 0; i < 3; i++) {
      if (i === circlePos) {
        out += '<rect x="' + (xs[i] - 34) + '" y="46" width="68" height="64" rx="14" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-dasharray="7 4"/>';
      }
      out += '<text x="' + xs[i] + '" y="94" text-anchor="middle" font-size="38" font-weight="800" fill="' + INK + '">' + vals[i] + '</text>';
    }
    return '<svg viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  /** Chain figure for multiplication parts. */
  function chainMulFig(stage) {
    var out = '<rect width="400" height="205" rx="16" fill="#f8fafc"/>';
    // 6 groups of 2 dots
    for (var g = 0; g < 6; g++) {
      var gx = 20 + g * 61;
      out += '<g class="obj-group"><rect x="' + gx + '" y="14" width="53" height="50" rx="8" fill="#ffffff" stroke="' + (stage === 0 ? BLUE : '#94a3b8') + '" stroke-width="2"/>' +
        '<circle cx="' + (gx + 17) + '" cy="39" r="6" fill="#fb923c" stroke="#9a3412" stroke-width="1.4"/>' +
        '<circle cx="' + (gx + 36) + '" cy="39" r="6" fill="#fb923c" stroke="#9a3412" stroke-width="1.4"/></g>';
    }
    out += '<text x="86" y="114" text-anchor="middle" font-size="36" font-weight="800" fill="' + (stage === 0 ? BLUE : INK) + '">2</text>' +
      '<text x="142" y="114" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">×</text>' +
      '<text x="198" y="114" text-anchor="middle" font-size="36" font-weight="800" fill="' + (stage === 0 ? BLUE : INK) + '">6</text>' +
      '<text x="254" y="114" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">=</text>' +
      '<text x="314" y="114" text-anchor="middle" font-size="36" font-weight="800" fill="' + (stage === 1 ? GREEN : INK) + '">12</text>';
    if (stage === 0) {
      out += T(142, 152, 'Thừa số', 'Factors', { size: 24, weight: 800, fill: BLUE });
    } else if (stage === 1) {
      out += T(314, 152, 'Tích', 'Product', { size: 24, weight: 800, fill: GREEN });
    } else {
      out += '<rect x="54" y="80" width="176" height="44" rx="10" fill="none" stroke="' + AMBER + '" stroke-width="2.8"/>';
      out += T(142, 152, 'Tích của 2 và 6', 'Product of 2 & 6', { size: 22, weight: 800, fill: AMBER });
    }
    return '<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  /** Chain figure for division parts: 10 : 5 = 2. */
  function chainDivFig(stage) {
    var out = '<rect width="400" height="205" rx="16" fill="#f8fafc"/>';
    // 5 boxes of 2 candies = 10
    for (var g = 0; g < 5; g++) {
      var gx = 24 + g * 72;
      out += '<g class="obj-group"><rect x="' + gx + '" y="14" width="64" height="50" rx="8" fill="#ffffff" stroke="' + (stage === 1 ? BLUE : '#94a3b8') + '" stroke-width="2"/>' +
        '<circle cx="' + (gx + 21) + '" cy="39" r="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.4"/>' +
        '<circle cx="' + (gx + 43) + '" cy="39" r="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.4"/></g>';
    }
    out += '<text x="84" y="114" text-anchor="middle" font-size="36" font-weight="800" fill="' + (stage === 0 ? AMBER : INK) + '">10</text>' +
      divSign(142, 114, 34) +
      '<text x="200" y="114" text-anchor="middle" font-size="36" font-weight="800" fill="' + (stage === 1 ? BLUE : INK) + '">5</text>' +
      '<text x="256" y="114" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">=</text>' +
      '<text x="314" y="114" text-anchor="middle" font-size="36" font-weight="800" fill="' + (stage === 2 ? GREEN : INK) + '">2</text>';
    if (stage === 0) {
      out += T(94, 152, 'Số bị chia', 'Dividend', { size: 22, weight: 800, fill: AMBER });
    } else if (stage === 1) {
      out += T(200, 152, 'Số chia', 'Divisor', { size: 22, weight: 800, fill: BLUE });
    } else {
      out += T(314, 152, 'Thương', 'Quotient', { size: 22, weight: 800, fill: GREEN });
    }
    return '<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  /** Summary figure: 2 clear boxes (Multiplication & Division). */
  function summaryFigure() {
    var out = '<rect width="400" height="250" rx="16" fill="#f8fafc"/>';
    // Box 1: Multiplication 2 x 5 = 10
    out += '<rect x="14" y="12" width="372" height="106" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>' +
      '<text x="82" y="54" text-anchor="middle" font-size="34" font-weight="800" fill="' + BLUE + '">2</text>' +
      '<text x="140" y="54" text-anchor="middle" font-size="30" font-weight="800" fill="' + INK + '">×</text>' +
      '<text x="198" y="54" text-anchor="middle" font-size="34" font-weight="800" fill="' + BLUE + '">5</text>' +
      '<text x="256" y="54" text-anchor="middle" font-size="30" font-weight="800" fill="' + INK + '">=</text>' +
      '<text x="316" y="54" text-anchor="middle" font-size="34" font-weight="800" fill="' + GREEN + '">10</text>' +
      T(140, 82, 'Thừa số', 'Factors', { size: 22, weight: 800, fill: BLUE }) +
      T(316, 82, 'Tích', 'Product', { size: 22, weight: 800, fill: GREEN });
    // Box 2: Division 30 : 5 = 6
    out += '<rect x="14" y="130" width="372" height="108" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>' +
      '<text x="82" y="172" text-anchor="middle" font-size="34" font-weight="800" fill="' + AMBER + '">30</text>' +
      divSign(140, 172, 30) +
      '<text x="198" y="172" text-anchor="middle" font-size="34" font-weight="800" fill="' + BLUE + '">5</text>' +
      '<text x="256" y="172" text-anchor="middle" font-size="30" font-weight="800" fill="' + INK + '">=</text>' +
      '<text x="316" y="172" text-anchor="middle" font-size="34" font-weight="800" fill="' + GREEN + '">6</text>' +
      T(82, 200, 'Số bị chia', 'Dividend', { size: 22, weight: 800, fill: AMBER }) +
      T(198, 200, 'Số chia', 'Divisor', { size: 22, weight: 800, fill: BLUE }) +
      T(316, 200, 'Thương', 'Quotient', { size: 22, weight: 800, fill: GREEN });
    return '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  /** Bundles of 2 pens (9 bundles, last one outlined with dashed box for p4 what-if). */
  function penBundles(n, dashedLast) {
    var out = '<rect width="400" height="185" rx="16" fill="#f8fafc"/>';
    var cols = 5;
    for (var i = 0; i < n; i++) {
      var c = i % cols;
      var r = Math.floor(i / cols);
      var gx = 24 + c * 72;
      var gy = 16 + r * 80;
      var isLast = dashedLast && i === n - 1;
      out += '<g class="obj-bundle">' +
        '<rect x="' + gx + '" y="' + gy + '" width="62" height="68" rx="8" fill="#ffffff" stroke="' + (isLast ? SLATE : '#94a3b8') + '" stroke-width="' + (isLast ? 2.4 : 1.6) + '"' + (isLast ? ' stroke-dasharray="6 4"' : '') + '/>' +
        '<rect x="' + (gx + 16) + '" y="' + (gy + 12) + '" width="9" height="44" rx="3" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.4"/>' +
        '<rect x="' + (gx + 36) + '" y="' + (gy + 12) + '" width="9" height="44" rx="3" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.4"/>' +
        '</g>';
    }
    return '<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  /** 5 stacks of notebooks for a1 (neutral, no highlight on answer). */
  function notebookStacks() {
    var out = '<rect width="400" height="185" rx="16" fill="#f8fafc"/>' +
      '<rect x="14" y="14" width="372" height="157" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    for (var i = 0; i < 5; i++) {
      var sx = 34 + i * 70;
      out += '<g class="obj-stack">';
      for (var k = 0; k < 8; k++) {
        out += '<rect x="' + sx + '" y="' + (108 - k * 8) + '" width="50" height="6.5" rx="2" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.2"/>';
      }
      out += '</g>';
    }
    out += T(200, 144, '40 quyển → 5 chồng', '40 books → 5 stacks', { size: 22, weight: 800, fill: INK });
    return '<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  /** n pairs of socks hung on two washing lines (for a2). */
  function sockPairs(n) {
    var out = '<rect width="400" height="200" rx="16" fill="#eff6ff"/>', C = ['#f472b6', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa'];
    function sock(x, y, c) {
      return '<path class="obj-sock" d="M' + x + ',' + y + ' h14 v30 h10 q6,0 6,7 q0,7 -7,7 h-17 q-6,0 -6,-6 z" fill="' + c + '" stroke="#334155" stroke-width="1.8" stroke-linejoin="round"/>';
    }
    for (var i = 0; i < n; i++) {
      var x = 20 + (i % 5) * 74, y = 26 + Math.floor(i / 5) * 86;
      if (i % 5 === 0) out += '<line x1="10" y1="' + (y - 2) + '" x2="390" y2="' + (y - 2) + '" stroke="#64748b" stroke-width="2.5"/>';
      out += '<g class="obj-pair">' + sock(x, y, C[i % 5]) + sock(x + 32, y, C[i % 5]) + '</g>';
    }
    return '<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  var lesson = {
    id: 'm2-times-parts',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết và dùng tên gọi thừa số, tích, số bị chia, số chia, thương.', 'Know and use factor, product, dividend, divisor and quotient.'),
    terms: [
      { vi: 'thừa số', en: 'factor' },
      { vi: 'tích', en: 'product' },
      { vi: 'số bị chia', en: 'dividend' },
      { vi: 'số chia', en: 'divisor' },
      { vi: 'thương', en: 'quotient' }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: q('Toán lớp 2: Thừa số, tích; số bị chia, số chia, thương', 'Grade 2 Math: Factors, product, dividend, divisor, quotient'),
        url: searchUrl('Toán lớp 2 thừa số tích số bị chia số chia thương')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: q('Tên gọi các thành phần phép nhân và chia (tiếng Anh)', 'Parts of multiplication and division for kids'),
        url: searchUrl('factor product dividend divisor quotient for kids')
      }
    ],
    steps: {
      hook: {
        scenario: q('Có 3 đĩa, mỗi đĩa 2 quả cam.', 'There are 3 plates with 2 oranges on each.'),
        figure: {
          svg: platesOfOranges(3, 2),
          alt: q('Ba chiếc đĩa, trên mỗi đĩa đặt hai quả cam.', 'Three plates with two oranges on each plate.')
        },
        prompt: q('Con đoán xem: tích của 2 và 3 là mấy?', 'Take a guess: what is the product of 2 and 3?'),
        options: [
          {
            text: q('6 quả cam', '6 oranges'),
            svg: numCard('6'),
            alt: q('Thẻ số 6.', 'Number card 6.')
          },
          {
            text: q('5 quả cam', '5 oranges'),
            svg: numCard('5'),
            alt: q('Thẻ số 5.', 'Number card 5.')
          },
          {
            text: q('4 quả cam', '4 oranges'),
            svg: numCard('4'),
            alt: q('Thẻ số 4.', 'Number card 4.')
          }
        ],
        answer: 0,
        reveal: q('Tích là kết quả phép nhân: 2 lấy 3 lần bằng 6 quả cam.', 'Product means the result of multiplying: 2 taken 3 times is 6 oranges.')
      },

      explore: {
        intro: q('Con chạm thẻ tên gọi rồi chạm số đúng chỗ, xem phần hình nhóm sáng lên nhé.', 'Tap a part name, then tap the right number to light up the groups.'),
        widget: 'm2-times-parts/sort',
        tasks: [
          {
            id: 'sort-mul',
            text: q('Gắn đủ tên thừa số và tích cho một phép nhân.', 'Label factors and product on one multiplying equation.'),
            auto: true
          },
          {
            id: 'sort-div',
            text: q('Bấm Phép tính tiếp, gắn đủ tên cho một phép chia.', 'Tap Next equation and label every part of a division.'),
            auto: true
          },
          {
            id: 'predict-group',
            text: q('Mở Đoán trước, đoán thêm 1 nhóm 5 rồi bấm Thêm nhóm.', 'Open Predict, guess adding 1 group of 5, then tap Add group.'),
            auto: true
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phép nhân: thừa số và tích', 'Multiplying: factors and product'),
            items: [
              {
                text: q('Hai số đem nhân với nhau gọi là thừa số.', 'The two numbers multiplied are called factors.'),
                svg: chainMulFig(0),
                alt: q('6 nhóm, mỗi nhóm 2 chấm; phép nhân 2 nhân 6 bằng 12, hai số 2 và 6 là thừa số.', '6 groups of 2 dots; 2 times 6 equals 12, with 2 and 6 marked as factors.')
              },
              {
                text: q('Kết quả của phép nhân gọi là tích.', 'The answer of multiplying is called the product.'),
                svg: chainMulFig(1),
                alt: q('Trong phép nhân 2 nhân 6 bằng 12, số 12 là tích.', 'In 2 times 6 equals 12, 12 is marked as the product.')
              },
              {
                text: q('2 × 6 là tích của 2 và 6.', '2 × 6 is the product of 2 and 6.', '2 nhân 6 là tích của 2 và 6.', '2 times 6 is the product of 2 and 6.'),
                svg: chainMulFig(2),
                alt: q('Cụm 2 nhân 6 được đóng khung là tích của 2 và 6.', 'The expression 2 times 6 framed as the product of 2 and 6.')
              }
            ]
          },
          {
            type: 'check',
            question: {
            id: 'w-mul', type: 'mcq',
            prompt: q('Trong phép tính nào, số 5 là thừa số?', 'In which one is 5 a factor?'),
            options: [
              { text: q('30 : 5', '30 ÷ 5', '30 chia 5', '30 divided by 5'), svg: numCard('30 : 5', '30 ÷ 5'), alt: q('Thẻ phép tính 30 chia 5.', 'Card showing 30 divided by 5.'), feedback: q('Đây là phép chia. Thừa số có trong phép tính nào con nhỉ?', 'This one divides. Which kind of sum has factors?') },
              { text: q('5 + 6', '5 + 6', '5 cộng 6', '5 plus 6'), svg: numCard('5 + 6', '5 + 6'), alt: q('Thẻ phép tính 5 cộng 6.', 'Card showing 5 plus 6.'), feedback: q('Hai số đem cộng gọi là số hạng. Con tìm chỗ khác nhé.', 'Numbers we add are called addends. Look at another card.') },
              { text: q('5 × 6', '5 × 6', '5 nhân 6', '5 times 6'), svg: numCard('5 × 6', '5 × 6'), alt: q('Thẻ phép tính 5 nhân 6.', 'Card showing 5 times 6.'), correct: true, feedback: q('Đúng rồi. 5 được đem nhân với 6 nên 5 là thừa số.', 'Right. 5 is multiplied by 6, so 5 is a factor.') }
            ],
            explain: q('Số được đem nhân mới gọi là thừa số.', 'Only a number being multiplied is called a factor.')
          }
          },
          {
            type: 'chain',
            title: q('Phép chia: số bị chia, số chia, thương', 'Dividing: dividend, divisor, quotient'),
            items: [
              {
                text: q('Số đứng trước dấu chia là số bị chia.', 'The number before the divide sign is the dividend.'),
                svg: chainDivFig(0),
                alt: q('10 chấm chia đều vào 5 hộp, phép chia 10 chia 5 bằng 2, số 10 là số bị chia.', '10 dots shared into 5 boxes; 10 divided by 5 equals 2, with 10 as dividend.')
              },
              {
                text: q('Số đứng ngay sau dấu chia là số chia.', 'The number right after the divide sign is the divisor.'),
                svg: chainDivFig(1),
                alt: q('Trong 10 chia 5 bằng 2, số 5 là số chia.', 'In 10 divided by 5 equals 2, 5 is marked as divisor.')
              },
              {
                text: q('Kết quả là thương. 10 : 5 cũng là thương.', 'The answer is the quotient. 10 ÷ 5 is a quotient too.', 'Kết quả là thương. 10 chia 5 cũng là thương.', 'The answer is the quotient. 10 divided by 5 is a quotient too.'),
                svg: chainDivFig(2),
                alt: q('Trong 10 chia 5 bằng 2, số 2 là thương.', 'In 10 divided by 5 equals 2, 2 is marked as quotient.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Nghe "tích" thì làm phép nhân, nghe "thương" thì làm phép chia; đừng nhầm sang cộng hay trừ nhé!', 'Product means multiply and quotient means divide; do not mix them up with adding or subtracting!')
          },
          {
            type: 'check',
            question: {
            id: 'w-div', type: 'mcq',
            prompt: q('Phép tính nào là thương của 20 và 5?', 'Which one is the quotient of 20 and 5?'),
            options: [
              { text: q('20 − 5', '20 − 5', '20 trừ 5', '20 minus 5'), svg: numCard('20 − 5', '20 − 5'), alt: q('Thẻ phép tính 20 trừ 5.', 'Card showing 20 minus 5.'), feedback: q('Phép trừ cho ta hiệu. Còn thương là của phép nào?', 'Subtracting gives a difference. What gives a quotient?') },
              { text: q('20 : 5', '20 ÷ 5', '20 chia 5', '20 divided by 5'), svg: numCard('20 : 5', '20 ÷ 5'), alt: q('Thẻ phép tính 20 chia 5.', 'Card showing 20 divided by 5.'), correct: true, feedback: q('Đúng rồi. 20 là số đem chia nên đứng trước dấu chia.', 'Right. 20 is the number being shared, so it comes first.') },
              { text: q('5 : 20', '5 ÷ 20', '5 chia 20', '5 divided by 20'), svg: numCard('5 : 20', '5 ÷ 20'), alt: q('Thẻ phép tính 5 chia 20.', 'Card showing 5 divided by 20.'), feedback: q('Đúng là phép chia rồi. Nhưng số nào đem chia thì đứng trước?', 'It does divide. But which number is shared and comes first?') }
            ],
            explain: q('Thương của 20 và 5 là 20 chia 5. Số nói trước là số bị chia.', 'The quotient of 20 and 5 is 20 divided by 5. The first number is the dividend.')
          }
          }
        ]
      },

      summary: {
        figure: {
          svg: summaryFigure(),
          alt: q('Hai khung tóm tắt tên gọi phép nhân 2 nhân 5 bằng 10 và phép chia 30 chia 5 bằng 6.', 'Two summary boxes labelling 2 times 5 equals 10 and 30 divided by 5 equals 6.')
        },
        keyPoints: [
          {
            text: q('Phép nhân có thừa số, tích.', 'Multiplying: factors and product.'),
            svg: chainMulFig(0),
            alt: q('Hai số đem nhân là thừa số.', 'The numbers multiplied are factors.')
          },
          {
            text: q('2 × 6 cũng là tích.', '2 × 6 is also a product.', '2 nhân 6 cũng là tích.', '2 times 6 is also a product.'),
            svg: chainMulFig(2),
            alt: q('Cụm 2 nhân 6 gọi là tích của 2 và 6.', 'Expression 2 times 6 called the product of 2 and 6.')
          },
          {
            text: q('Trước dấu chia: số bị chia.', 'Before divide sign: the dividend.'),
            svg: chainDivFig(0),
            alt: q('Số đứng trước dấu chia là số bị chia.', 'Number before divide sign is the dividend.')
          },
          {
            text: q('Kết quả phép chia: thương.', 'The answer to a division: quotient.'),
            svg: chainDivFig(2),
            alt: q('Số sau dấu chia là số chia, kết quả là thương.', 'Number after divide is divisor, answer is quotient.')
          }
        ],
        links: [
          {
            lesson: 'm2-times-2-5',
            note: q('Tên thừa số, tích, số bị chia, số chia, thương gắn trực tiếp với bảng nhân 2, 5 và bảng chia 2, 5.', 'Factor, product, dividend, divisor and quotient name the parts in the 2 and 5 times and division tables.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p1',
            kind: 'connect',
            type: 'mcq',
            prompt: q('Tìm tích của 5 và 7.', 'Find the product of 5 and 7.'),
            figure: {
              svg: equalGroupsEq(7, 5, null, null, -1, '#f97316'),
              alt: q('7 giỏ bằng nhau, mỗi giỏ có 5 quả đào.', '7 equal baskets with 5 peaches in each.')
            },
            options: [
              {
                text: q('35', '35'),
                svg: numCard('35'),
                alt: q('Thẻ số 35.', 'Number card 35.'),
                correct: true,
                feedback: q('Đúng rồi! Tích của 5 và 7 là 5 nhân 7 bằng 35.', 'Right! The product of 5 and 7 is 5 times 7, which is 35.')
              },
              {
                text: q('12', '12'),
                svg: numCard('12'),
                alt: q('Thẻ số 12.', 'Number card 12.'),
                feedback: q('12 là 5 cộng 7. Nghe chữ tích thì con làm phép gì?', '12 is 5 plus 7. When you hear product, what do you do?')
              },
              {
                text: q('30', '30'),
                svg: numCard('30'),
                alt: q('Thẻ số 30.', 'Number card 30.'),
                feedback: q('30 mới là 6 nhóm 5. Con đếm thêm 1 nhóm 5 nữa trên hình nhé.', '30 is only 6 groups of 5. Count 1 more group of 5 in the picture.')
              }
            ],
            explain: q('Tích của 5 và 7 là 5 lấy 7 lần, bằng 35.', 'The product of 5 and 7 is 5 taken 7 times, which makes 35.')
          },
          {
            id: 'p2',
            kind: 'compute',
            type: 'mcq',
            prompt: q('Số bị chia là 18, số chia là 2. Thương bằng mấy?', 'The dividend is 18 and the divisor is 2. What is the quotient?'),
            figure: {
              svg: equalGroupsEq(2, 9, null, null, -1, '#3b82f6'),
              alt: q('18 chấm chia đều vào 2 khung bằng nhau.', '18 dots shared equally into 2 boxes.')
            },
            options: [
              {
                text: q('16', '16'),
                svg: numCard('16'),
                alt: q('Thẻ số 16.', 'Number card 16.'),
                feedback: q('16 là 18 trừ 2. Nghe chữ thương thì con làm phép gì?', '16 is 18 minus 2. When you hear quotient, what do you do?')
              },
              {
                text: q('8', '8'),
                svg: numCard('8'),
                alt: q('Thẻ số 8.', 'Number card 8.'),
                feedback: q('Con chỉ tay đếm lại từng chấm trong một khung trên hình xem đủ chưa nhé.', 'Point and count every dot inside one box in the picture again.')
              },
              {
                text: q('9', '9'),
                svg: numCard('9'),
                alt: q('Thẻ số 9.', 'Number card 9.'),
                correct: true,
                feedback: q('Chính xác! Chia đều 18 vào 2 phần, mỗi phần có 9 nên thương bằng 9.', 'Spot on! Sharing 18 into 2 equal parts gives 9 each, so the quotient is 9.')
              }
            ],
            explain: q('18 chia 2 bằng 9, nên thương của phép chia là 9.', '18 divided by 2 equals 9, so the quotient is 9.')
          },
          {
            id: 'p3',
            kind: 'find-error',
            type: 'mcq',
            prompt: q('Nam gọi số 2 là số bị chia. Đúng ra 2 là gì?', 'Nam calls 2 the dividend. What is 2 really?'),
            figure: {
              svg: eqWithCircle(14, ':', '÷', 2, 7, 1),
              alt: q('Phép chia 14 chia 2 bằng 7 với số 2 được khoanh nét đứt.', 'Equation 14 divided by 2 equals 7 with 2 inside a dashed box.')
            },
            options: [
              {
                text: q('Số 2 là thương', '2 is the quotient'),
                svg: wordCard('Thương', 'Quotient'),
                alt: q('Thẻ chữ Thương.', 'Word card Quotient.'),
                feedback: q('Thương là kết quả đứng sau dấu bằng. Con nhìn xem số 2 đứng ngay sau dấu nào nhé.', 'Quotient sits after the equals sign. Check which sign 2 sits right after.')
              },
              {
                text: q('Số 2 là số chia', '2 is the divisor'),
                svg: wordCard('Số chia', 'Divisor'),
                alt: q('Thẻ chữ Số chia.', 'Word card Divisor.'),
                correct: true,
                feedback: q('Đúng rồi! 14 đứng trước dấu chia là số bị chia, còn 2 đứng sau dấu chia là số chia.', 'Right! 14 before the divide sign is the dividend, and 2 after it is the divisor.')
              },
              {
                text: q('Số 2 là thừa số', '2 is a factor'),
                svg: wordCard('Thừa số', 'Factor'),
                alt: q('Thẻ chữ Thừa số.', 'Word card Factor.'),
                feedback: q('Thừa số dùng cho phép nhân, còn đây là phép chia con nhé.', 'Factor is for multiplying, while this is a division equation.')
              }
            ],
            explain: q('Trong 14 chia 2 bằng 7, số đứng sau dấu chia là số chia, nên 2 là số chia.', 'In 14 divided by 2 equals 7, the number after the divide sign is the divisor.')
          },
          {
            id: 'p4',
            kind: 'what-if',
            type: 'mcq',
            prompt: q('9 bó, mỗi bó 2 bút. Bớt 1 bó thì tích còn mấy?', '9 bundles of 2 pens. Remove 1 bundle: what is the product?'),
            figure: {
              svg: penBundles(9, true),
              alt: q('9 bó bút, mỗi bó 2 chiếc, bó cuối cùng có khung nét đứt.', '9 bundles of 2 pens each, with the last bundle in a dashed box.')
            },
            options: [
              {
                text: q('16', '16'),
                svg: numCard('16'),
                alt: q('Thẻ số 16.', 'Number card 16.'),
                correct: true,
                feedback: q('Đúng rồi! Bớt 1 bó 2 bút thì tích giảm đi 2, còn 16 chiếc bút.', 'Right! Taking away 1 bundle of 2 pens lowers the product by 2, leaving 16.')
              },
              {
                text: q('17', '17'),
                svg: numCard('17'),
                alt: q('Thẻ số 17.', 'Number card 17.'),
                feedback: q('Mỗi bó có 2 chiếc bút, không phải 1 chiếc. Con bớt đủ cả bó 2 bút nhé.', 'Each bundle holds 2 pens, not 1. Take away both pens in that bundle.')
              },
              {
                text: q('20', '20'),
                svg: numCard('20'),
                alt: q('Thẻ số 20.', 'Number card 20.'),
                feedback: q('Đề nói bớt đi 1 bó bút chứ không thêm vào. Con đếm bớt đi nhé.', 'We are removing 1 bundle, not adding one. Count down instead.')
              }
            ],
            explain: q('Còn 8 bó, mỗi bó 2 bút: 2 nhân 8 bằng 16.', '8 bundles of 2 pens remain: 2 times 8 equals 16.')
          }
        ]
      },

      apply: {
        intro: q('Mình dùng các tên gọi này cho việc ở lớp, ở nhà nhé.', 'Let us use these names for things at school and at home.'),
        questions: [
          {
            id: 'a1',
            kind: 'real-world',
            type: 'mcq',
            prompt: q('Chia đều 40 quyển vở vào 5 chồng. Số nào là số bị chia?', 'Share 40 notebooks into 5 equal stacks. Which number is the dividend?'),
            figure: {
              svg: notebookStacks(),
              alt: q('5 chồng vở bằng nhau, tổng cộng 40 quyển vở.', '5 equal stacks of notebooks totalling 40 notebooks.')
            },
            options: [
              {
                text: q('Số 5', 'Number 5'),
                svg: numCard('5'),
                alt: q('Thẻ số 5.', 'Number card 5.'),
                feedback: q('5 là số chồng. Đó là số đem chia hay số phần được chia?', '5 is the number of stacks. Is that what we share, or how many parts?')
              },
              {
                text: q('Số 40', 'Number 40'),
                svg: numCard('40'),
                alt: q('Thẻ số 40.', 'Number card 40.'),
                correct: true,
                feedback: q('Đúng rồi! 40 quyển vở là tất cả số vở đem chia, nên 40 là số bị chia.', 'Right! 40 is the total number of notebooks being shared, so 40 is the dividend.')
              },
              {
                text: q('Số 8', 'Number 8'),
                svg: numCard('8'),
                alt: q('Thẻ số 8.', 'Number card 8.'),
                feedback: q('8 là số vở mỗi chồng, tính xong mới biết. Đó là tên gì?', '8 is how many are in each stack, found after dividing. What is that called?')
              }
            ],
            explain: q('Số tất cả quyển vở đem chia đều là 40, nên 40 là số bị chia.', 'The total number of notebooks being shared is 40, so 40 is the dividend.')
          },
          {
            id: 'a2', kind: 'real-world', type: 'mcq',
            prompt: q('Mỗi đôi có 2 chiếc tất, bố phơi 10 đôi. Số chiếc tất là gì?', 'Each pair has 2 socks. Dad hangs up 10 pairs. The number of socks is which one?'),
            figure: { svg: sockPairs(10), alt: q('Mười đôi tất phơi trên hai dây, mỗi đôi hai chiếc cùng màu.', 'Ten pairs of socks on two washing lines, two of one colour in each pair.') },
            options: [
              { text: q('Tổng của 2 và 10', 'Sum of 2 and 10'), svg: wordCard('Tổng', 'Sum'), alt: q('Thẻ chữ Tổng.', 'Word card Sum.'), feedback: q('2 cộng 10 là 12. Đếm trên dây có nhiều hơn 12 chiếc không con?', '2 plus 10 is 12. Are there more than 12 on the lines?') },
              { text: q('Thương của 10 và 2', 'Quotient of 10 and 2'), svg: wordCard('Thương', 'Quotient'), alt: q('Thẻ chữ Thương.', 'Word card Quotient.'), feedback: q('Thương là khi chia đều. Ở đây bố có chia tất ra không?', 'A quotient comes from sharing. Is Dad sharing the socks out?') },
              { text: q('Tích của 2 và 10', 'Product of 2 and 10'), svg: wordCard('Tích', 'Product'), alt: q('Thẻ chữ Tích.', 'Word card Product.'), correct: true, feedback: q('Đúng rồi. 2 chiếc được lấy 10 lần, đó là phép nhân.', 'Right. 2 socks taken 10 times means multiplying.') }
            ],
            explain: q('2 chiếc lấy 10 lần là 2 nhân 10, nên số tất là tích của 2 và 10.', '2 socks taken 10 times is 2 times 10, so it is the product of 2 and 10.')
          }
        ],
        mission: q('Con lấy 10 chiếc đũa chia thành 5 đôi rồi nói cho bố mẹ nghe số nào là số bị chia, số chia và thương.', 'Split 10 chopsticks into 5 pairs and tell your parents the dividend, divisor and quotient.')
      },

      review: {
        cards: [
          {
            id: 'r-factor',
            front: q('Trong phép nhân, các số đem nhân gọi là gì?', 'In multiplying, what are the numbers multiplied called?'),
            back: q('Gọi là thừa số.', 'They are called factors.')
          },
          {
            id: 'r-product',
            front: q('Kết quả phép nhân gọi là gì?', 'What is the answer of multiplying called?'),
            back: q('Gọi là tích. Ví dụ 2 nhân 6 cũng gọi là tích của 2 và 6.', 'The product. 2 times 6 is also called the product of 2 and 6.')
          },
          {
            id: 'r-dividend',
            front: q('Trong phép chia, số đứng trước dấu chia là gì?', 'In dividing, what is the number before the divide sign?'),
            back: q('Là số bị chia, tức là tất cả đồ vật đem chia đều.', 'The dividend, the total being shared equally.')
          },
          {
            id: 'r-divisor',
            front: q('Số đứng ngay sau dấu chia gọi là gì?', 'What is the number right after the divide sign?'),
            back: q('Gọi là số chia.', 'It is called the divisor.')
          },
          {
            id: 'r-quotient',
            front: q('Kết quả phép chia gọi là gì?', 'What is the answer of dividing called?'),
            back: q('Gọi là thương. Ví dụ 10 chia 5 cũng là thương của 10 và 5.', 'The quotient. 10 divided by 5 is also the quotient of 10 and 5.')
          }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
