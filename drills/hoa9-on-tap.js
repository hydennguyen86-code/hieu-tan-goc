/* Ôn tập kĩ năng Hoá học 9 (KHTN 9): 26 kĩ năng c9-*, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 52 câu, 5 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 13 bài lessons/c9-*. Số liệu tự đặt đều ghi “giả sử”.
 * Nhiệt độ nóng chảy, sôi của chlorine và bromine (câu c9-nm-compare-de2) làm tròn theo Royal Society of Chemistry và Wikipedia.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/sinh9-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-hoa9-on-tap.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-de\d$/, ''), review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu thông hiểu, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };

  /* ---------- bộ vẽ (chuỗi SVG, khung rộng 400) ---------- */
  var INK = '#0f172a', SOFT = '#475569', LINE = '#94a3b8';
  function r1(n) { return Math.round(n * 10) / 10; }
  function tx(x, y, s, a, fill, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || 'middle') + '" font-size="20" font-weight="700" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** Nhãn song ngữ, dòng tiếng Anh ở dưới 23. */
  function t2(x, y, vi, en, a) { return '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y + 23, en, a, SOFT, 'en') + '</g>'; }
  /** Nhãn trong ô: một dòng nằm giữa ô ở cả ba chế độ. Tiếng Anh cùng chỗ, chỉ hiện ở chế độ EN (như sw() của drills/vatly6-on-tap.js). */
  function sw(x, y, vi, en, a) { return vi === en ? tx(x, y, vi, a) : '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y, en, a, INK, 'en en-swap') + '</g>'; }
  /** Số thập phân: tiếng Việt dấu phẩy, tiếng Anh dấu chấm, cùng một chỗ. */
  function num(x, y, s, a) {
    if (s.indexOf(',') < 0) return tx(x, y, s, a);
    return '<g class="bi-svg">' + tx(x, y, s, a, INK, 'vi') + tx(x, y, s.replace(',', '.'), a, INK, 'en en-swap') + '</g>';
  }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (ex || '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, rx, ex) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"' + (ex || '') + '/>'; }
  function fig(h, inner, vi, en) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + (h - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Bảng: heads [[vi, en], …], rows [[ô, …], …]; ô là chuỗi hoặc cặp [vi, en]; edges = mép trái các cột và mép phải cuối; top = mép trên. */
  function table(edges, heads, rows, top) {
    var H = 42, x0 = edges[0], x1 = edges[edges.length - 1], y0 = top || 14, s = box(x0, y0, x1 - x0, H, '#e0f2fe', LINE, 0, ' data-mid="head"');
    var mid = function (i) { return (edges[i] + edges[i + 1]) / 2; };
    heads.forEach(function (h, i) { s += sw(mid(i), y0 + H / 2 + 7, h[0], h[1]); });
    rows.forEach(function (row, k) {
      var y = y0 + (k + 1) * H;
      s += box(x0, y, x1 - x0, H, '#ffffff', LINE, 0, ' data-mid="row"');
      row.forEach(function (c, i) { s += Array.isArray(c) ? sw(mid(i), y + H / 2 + 7, c[0], c[1]) : num(mid(i), y + H / 2 + 7, c); });
    });
    edges.slice(1, -1).forEach(function (x) { s += ln(x, y0, x, y0 + (rows.length + 1) * H, LINE, 2); });
    return s;
  }

  var FIG = {};

  var HEAD = '#e2e8f0';
  /** Mũi tên thẳng có đầu nhọn. */
  function arr(x1, y1, x2, y2, c) {
    var a = Math.atan2(y2 - y1, x2 - x1), p = function (t) { return r1(x2 - 11 * Math.cos(a + t)) + ' ' + r1(y2 - 11 * Math.sin(a + t)); };
    return ln(x1, y1, x2, y2, c || SOFT, 3.5) + path('M' + p(0.5) + ' L' + r1(x2) + ' ' + r1(y2) + ' L' + p(-0.5), 'none', c || SOFT, 3.5);
  }
  /** Số trong vòng tròn. */
  function tag(x, y, s) { return dot(x, y, 17, '#fef08a', INK, ' data-tag="' + s + '"') + tx(x, y + 7, s); }
  /** Ô có nhãn song ngữ, hoặc ô dấu hỏi khi vi = '?'. */
  function cell(x, y, w, h, vi, en, fill) {
    return vi === '?' ? box(x, y, w, h, HEAD, INK, 10, ' stroke-dasharray="6 5" data-mid="cell"') + tx(x + w / 2, y + h / 2 + 7, '?') : box(x, y, w, h, fill || '#ffffff', INK, 10, ' data-mid="cell"') + sw(x + w / 2, y + h / 2 + 7, vi, en);
  }
  /** Tờ ghi: mỗi dòng một cặp vi/en. */
  function note(lines) {
    return box(20, 16, 360, lines.length * 54 + 14, '#fefce8', '#a16207', 10) + lines.map(function (l, i) { return t2(36, 46 + i * 54, l[0], l[1], 'start'); }).join('');
  }
  function axes(x0, y0, x1, y1) { return ln(x0, y0, x1, y0, INK, 2.5) + ln(x0, y0, x0, y1, INK, 2.5) + path('M' + (x1 - 9) + ' ' + (y0 - 6) + ' L' + x1 + ' ' + y0 + ' L' + (x1 - 9) + ' ' + (y0 + 6) + ' M' + (x0 - 6) + ' ' + (y1 + 9) + ' L' + x0 + ' ' + y1 + ' L' + (x0 + 6) + ' ' + (y1 + 9), 'none', INK, 2.5); }
  function poly(pts, c, part) { return '<polyline data-part="' + part + '" points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linejoin="round"/>'; }
  function bar(x, y0, w, h, fill, key) { return box(x, y0 - h, w, h, fill, INK, 0, ' data-bar="' + key + '"'); }
  function swatch(x, y, fill, vi, en) { return box(x, y, 24, 24, fill) + sw(x + 34, y + 19, vi, en, 'start'); }
  function up(x0, x1, y) { return ln(x0, y, x1, y, '#cbd5e1', 1.5); }

  FIG.trio = fig(196, table([14, 110, 248, 386], [['Kim loại', 'Metal'], ['Nước nguội', 'Cold water'], ['HCl loãng', 'Dilute HCl']],
    [['X', ['không bọt', 'no fizz'], ['có bọt', 'fizzes']], ['Y', ['không bọt', 'no fizz'], ['không bọt', 'no fizz']], ['Z', ['có bọt', 'fizzes'], ['có bọt', 'fizzes']]]),
    'Bảng thử ba kim loại. X: nước nguội không bọt, HCl loãng có bọt. Y: cả hai đều không bọt. Z: cả hai đều có bọt.',
    'Table of tests on three metals. X: no fizz in cold water, fizzes in dilute HCl. Y: no fizz in either. Z: fizzes in both.');

  /* Hai lần cân bột, số cân chỉ tính phần bột. */
  FIG.scales = (function () {
    var s = '';
    [[106, 'Trước khi nung', 'Before heating', '12,8 g', '#c2703d'], [294, 'Sau khi nung', 'After heating', '15,2 g', '#334155']].forEach(function (c) {
      s += sw(c[0], 40, c[1], c[2]) + path('M' + (c[0] - 40) + ' 92 Q' + c[0] + ' 42 ' + (c[0] + 40) + ' 92 Z', c[4]) + box(c[0] - 62, 92, 124, 10, '#cbd5e1', INK, 3) + box(c[0] - 6, 102, 12, 14, '#94a3b8');
      s += box(c[0] - 62, 116, 124, 46, '#ffffff', INK, 8, ' data-mid="cell"') + num(c[0], 146, c[3]);
    });
    return fig(180, s, 'Hai lần cân bột. Trước khi nung: 12,8 g. Sau khi nung: 15,2 g.', 'The powder weighed twice. Before heating: 12.8 g. After heating: 15.2 g.');
  })();

  FIG.methods = fig(238, table([14, 82, 170, 386], [['Dòng', 'Row'], ['Kim loại', 'Metal'], ['Cách tách', 'Method']],
    [['1', 'Na', ['Điện phân nóng chảy', 'Molten electrolysis']], ['2', 'Fe', ['Nung với khí CO', 'Heat with CO gas']], ['3', 'Mg', ['Nung với than', 'Heat with carbon']], ['4', 'Ag', ['Dùng kẽm đẩy ra', 'Displace with zinc']]]),
    'Bảng của Việt. Dòng 1: Na, điện phân nóng chảy. Dòng 2: Fe, nung với khí CO. Dòng 3: Mg, nung với than. Dòng 4: Ag, dùng kẽm đẩy ra khỏi dung dịch muối.',
    'Viet’s table. Row 1: Na, molten electrolysis. Row 2: Fe, heat with CO gas. Row 3: Mg, heat with carbon. Row 4: Ag, displace with zinc from a salt solution.');

  FIG.samples = fig(238, table([14, 100, 170, 258, 386], [['Mẫu', 'Sample'], ['Nền', 'Base'], ['Carbon', 'Carbon'], ['Thêm', 'Added']],
    [['P', 'Fe', '3,8%', '–'], ['Q', 'Fe', '0,4%', '–'], ['R', 'Fe', '0,1%', ['Cr, Ni', 'Cr, Ni']], ['S', 'Al', '0%', ['Cu, Mg, Mn', 'Cu, Mg, Mn']]]),
    'Bảng thành phần bốn hợp kim. P: nền Fe, 3,8% carbon. Q: nền Fe, 0,4% carbon. R: nền Fe, 0,1% carbon, thêm Cr và Ni. S: nền Al, không có carbon, thêm Cu, Mg, Mn.',
    'Table of four alloys. P: Fe base, 3.8% carbon. Q: Fe base, 0.4% carbon. R: Fe base, 0.1% carbon, with Cr and Ni added. S: Al base, no carbon, with Cu, Mg and Mn added.');

  FIG.solids = fig(196, table([14, 104, 252, 386], [['Mẫu', 'Sample'], ['Dẫn điện', 'Conducts'], ['Loại oxide', 'Oxide type']],
    [['X', ['không', 'no'], ['oxide acid', 'acidic']], ['Y', ['rất tốt', 'very well'], ['oxide base', 'basic']], ['Z', ['có, kém Y', 'less than Y'], ['oxide acid', 'acidic']]]),
    'Bảng tính chất ba mẫu rắn. X: không dẫn điện, tạo oxide acid. Y: dẫn điện rất tốt, tạo oxide base. Z: có dẫn điện nhưng kém Y, tạo oxide acid.',
    'Table of three solid samples. X: does not conduct, forms an acidic oxide. Y: conducts very well, forms a basic oxide. Z: conducts, but less than Y, and forms an acidic oxide.');

  /* Trục nhiệt độ: 1,6 đơn vị vẽ cho 1 °C, −120 °C ở x = 52. */
  FIG.halogens = (function () {
    var X = function (t) { return 52 + (t + 120) * 1.6; }, s = '', t, C = ['#cbd5e1', '#7dd3fc', '#fef08a'];
    [['Chlorine', -102, -34, 24, 384, 'end'], ['Bromine', -7, 59, 98, 16, 'start']].forEach(function (b) {
      [-120, b[1], b[2], 80].slice(0, 3).forEach(function (a, i) { var e = [b[1], b[2], 80][i]; s += box(X(a), b[3] + 20, X(e) - X(a), 28, C[i], INK, 0, ' data-sub="' + b[0] + '" data-state="' + i + '"'); });
      s += tx(b[4], b[3] + 12, b[0], b[5]) + tx(X(b[1]), b[3] + 12, String(b[1]).replace('-', '−')) + tx(X(b[2]), b[3] + 12, String(b[2]).replace('-', '−'));
    });
    s += ln(X(-120), 162, X(80), 162, INK, 2.5);
    for (t = -120; t <= 80; t += 20) { s += ln(X(t), 156, X(t), t % 40 ? 168 : 172, INK, 2, ' data-tick="' + t + '"'); if (t % 40 === 0) s += tx(X(t), 192, String(t).replace('-', '−')); }
    s += sw(212, 220, 'Nhiệt độ (°C)', 'Temperature (°C)') + swatch(40, 236, C[0], 'Rắn', 'Solid') + swatch(156, 236, C[1], 'Lỏng', 'Liquid') + swatch(280, 236, C[2], 'Khí', 'Gas');
    return fig(274, s, 'Hai thanh cho biết thể rắn, lỏng, khí theo nhiệt độ. Chlorine nóng chảy ở −102 °C, sôi ở −34 °C. Bromine nóng chảy ở −7 °C, sôi ở 59 °C.',
      'Two bars show solid, liquid and gas against temperature. Chlorine melts at −102 °C and boils at −34 °C. Bromine melts at −7 °C and boils at 59 °C.');
  })();

  /* Phần chất màu còn trong nước: 5,4 đơn vị vẽ cho 1 phút, 1,6 cho 1%. */
  FIG.dye = (function () {
    var s = t2(16, 30, 'Chất màu còn lại (%)', 'Dye left (%)', 'start'), i;
    for (i = 0; i <= 100; i += 20) s += (i ? up(74, 350, 236 - i * 1.6) : '') + tx(64, 243 - i * 1.6, String(i), 'end');
    for (i = 0; i <= 50; i += 10) s += tx(74 + i * 5.4, 262, String(i));
    s += axes(74, 236, 372, 62) + poly([[0, 100], [10, 60], [20, 38], [30, 30], [40, 30], [50, 30]].map(function (p) { return [74 + p[0] * 5.4, 236 - p[1] * 1.6]; }), '#7c3aed', 'dye');
    return fig(318, s + t2(209, 286, 'Thời gian (phút)', 'Time (minutes)'), 'Đồ thị phần chất màu còn trong nước. Lúc đầu 100%, phút 10 còn 60%, phút 20 còn 38%, phút 30 còn 30%, rồi đi ngang tới phút 50.',
      'Graph of the dye left in the water. 100% at first, 60% at 10 minutes, 38% at 20, 30% at 30, then flat until 50 minutes.');
  })();

  /* Phân tử vẽ đủ nguyên tử: [chữ, x, y]; gạch nối: [i, j, số gạch]. */
  FIG.molecule = (function () {
    var A = [['C', 126, 130], ['C', 200, 130], ['C', 274, 130], ['O', 200, 50], ['H', 52, 130], ['H', 126, 50], ['H', 126, 210], ['H', 348, 130], ['H', 274, 50], ['H', 274, 210]],
      B = [[0, 1, 1], [1, 2, 1], [1, 3, 2], [0, 4, 1], [0, 5, 1], [0, 6, 1], [2, 7, 1], [2, 8, 1], [2, 9, 1]], C = { C: '#cbd5e1', O: '#fecaca', H: '#ffffff' }, s = '';
    B.forEach(function (b) { var p = A[b[0]], r = A[b[1]]; (b[2] === 2 ? [-5, 5] : [0]).forEach(function (d) { s += ln(p[1] + (p[1] === r[1] ? d : 0), p[2], r[1] + (p[1] === r[1] ? d : 0), r[2], INK, 3, ' data-bond="' + b[0] + '-' + b[1] + '"'); }); });
    A.forEach(function (a) { s += dot(a[1], a[2], 20, C[a[0]], INK, ' data-atom="' + a[0] + '"') + tx(a[1], a[2] + 7, a[0]); });
    return fig(250, s, 'Mô hình một phân tử vẽ đủ các nguyên tử C, H, O và mọi gạch nối.', 'A model of a molecule with all its C, H and O atoms and every bond drawn.');
  })();

  FIG.hcount = fig(196, table([14, 118, 252, 386], [['Số C', 'C atoms'], ['H ở alkane', 'H in alkane'], ['H ở alkene', 'H in alkene']], [['3', '8', '6'], ['4', '10', '8'], ['5', '12', '10']]),
    'Bảng số nguyên tử H. Có 3 C: alkane 8 H, alkene 6 H. Có 4 C: alkane 10 H, alkene 8 H. Có 5 C: alkane 12 H, alkene 10 H.',
    'Table of H atoms. With 3 C: alkane 8 H, alkene 6 H. With 4 C: alkane 10 H, alkene 8 H. With 5 C: alkane 12 H, alkene 10 H.');

  FIG.drawings = fig(238, table([14, 84, 386], [['Hình', 'No.'], ['Công thức cấu tạo', 'Structural formula']], [['P', 'CH₂=CH–CH₂–CH₃'], ['Q', 'CH₃–CH=CH–CH₃'], ['R', 'CH₃–CH₂–CH=CH₂'], ['S', 'CH₂=C(CH₃)₂']]),
    'Bốn công thức cấu tạo của C₄H₈. P: CH₂=CH–CH₂–CH₃. Q: CH₃–CH=CH–CH₃. R: CH₃–CH₂–CH=CH₂. S: CH₂=C(CH₃)₂.',
    'Four structural formulas of C₄H₈. P: CH₂=CH–CH₂–CH₃. Q: CH₃–CH=CH–CH₃. R: CH₃–CH₂–CH=CH₂. S: CH₂=C(CH₃)₂.');

  /* Thành phần 100 kg dầu thô, 3,1 đơn vị vẽ cho 1 kg. */
  FIG.crudes = (function () {
    var C = ['#fef08a', '#fdba74', '#94a3b8'], s = '';
    [['A', [18, 30, 52]], ['B', [40, 38, 22]]].forEach(function (d, k) {
      var x = 62, y = 20 + k * 58;
      s += tx(36, y + 28, d[0]);
      d[1].forEach(function (v, i) { s += box(x, y, v * 3.1, 42, C[i], INK, 0, ' data-mid="cell" data-oil="' + d[0] + '" data-part="' + i + '"') + tx(x + v * 1.55, y + 28, String(v)); x += v * 3.1; });
    });
    return fig(248, s + swatch(62, 138, C[0], 'Gas và xăng', 'Gas and petrol') + swatch(62, 172, C[1], 'Dầu hoả, dầu diesel', 'Kerosene, diesel') + swatch(62, 206, C[2], 'Nhựa đường, phần nặng', 'Bitumen, heavy part'),
      'Hai thanh cho biết chưng cất 100 kg dầu thô được bao nhiêu kilôgam mỗi phần. Dầu A: gas và xăng 18, dầu hoả và diesel 30, nhựa đường và phần nặng 52. Dầu B: 40, 38, 22.',
      'Two bars show how many kilograms of each part come from 100 kg of crude oil. Oil A: gas and petrol 18, kerosene and diesel 30, bitumen and heavy part 52. Oil B: 40, 38, 22.');
  })();

  FIG.service = fig(154, table([14, 174, 386], [['Bảo dưỡng', 'Service'], ['Xăng cho 100 km', 'Petrol per 100 km']], [[['Trước', 'Before'], '2,5 L'], [['Sau', 'After'], '2,1 L']]),
    'Bảng lượng xăng cho 100 km. Trước bảo dưỡng: 2,5 L. Sau bảo dưỡng: 2,1 L.', 'Table of petrol per 100 km. Before service: 2.5 L. After service: 2.1 L.');

  FIG.liquids = fig(154, table([14, 130, 258, 386], [['Chất lỏng', 'Liquid'], ['Với nước', 'Water'], ['Với natri', 'Sodium']], [['P', ['tan hết', 'mixes'], ['sủi bọt', 'fizzes']], ['Q', ['nổi lên', 'floats'], ['không bọt', 'no fizz']]]),
    'Bảng thử hai chất lỏng. P: tan hết trong nước, sủi bọt với natri. Q: nổi trên nước, không có bọt với natri.', 'Table of tests on two liquids. P: mixes with water, fizzes with sodium. Q: floats on water, no fizz with sodium.');

  /* Thang pH 0–14: 23 đơn vị vẽ cho 1. */
  FIG.ph = (function () {
    var X = function (p) { return 39 + p * 23; }, s = box(X(0), 88, 161, 28, '#fecaca', INK) + box(X(7), 88, 161, 28, '#bfdbfe', INK), i;
    for (i = 0; i <= 14; i++) { s += ln(X(i), 116, X(i), i % 2 ? 122 : 128, INK, 2, ' data-ph="' + i + '"'); if (i % 2 === 0) s += tx(X(i), 148, String(i)); }
    [['A', 3], ['B', 1]].forEach(function (c) { s += ln(X(c[1]), 48, X(c[1]), 86, INK, 2.5, ' data-cup="' + c[0] + '"') + path('M' + (X(c[1]) - 6) + ' 78 L' + X(c[1]) + ' 87 L' + (X(c[1]) + 6) + ' 78', 'none', INK, 2.5) + tag(X(c[1]), 32, c[0]); });
    return fig(186, s + tx(200, 174, 'pH'), 'Thang pH từ 0 đến 14. Cốc A chỉ vào vạch 3, cốc B chỉ vào vạch 1.', 'A pH scale from 0 to 14. Cup A points to 3 and cup B points to 1.');
  })();

  FIG.jars = fig(196, table([14, 84, 238, 386], [['Lọ', 'Jar'], ['Vi khuẩn', 'Bacteria'], ['Không khí', 'Air']], [['1', ['có', 'yes'], ['có', 'yes']], ['2', ['không', 'no'], ['có', 'yes']], ['3', ['có', 'yes'], ['không', 'no']]]),
    'Bảng ba lọ rượu loãng. Lọ 1: có vi khuẩn giấm, có không khí. Lọ 2: không có vi khuẩn giấm, có không khí. Lọ 3: có vi khuẩn giấm, không có không khí.',
    'Table of three jars of dilute alcohol. Jar 1: vinegar bacteria and air. Jar 2: no vinegar bacteria, air. Jar 3: vinegar bacteria, no air.');

  FIG.silver = fig(196, table([14, 84, 214, 386], [['Ống', 'Tube'], ['Lúc đầu', 'At first'], ['Đun với acid', 'Heated with acid']], [['X', ['có bạc', 'silver'], ['có bạc', 'silver']], ['Y', ['không', 'none'], ['có bạc', 'silver']], ['Z', ['không', 'none'], ['không', 'none']]]),
    'Bảng thử phản ứng tráng bạc. Ống X: lúc đầu có lớp bạc, sau khi đun với acid có lớp bạc. Ống Y: lúc đầu không, sau khi đun với acid có. Ống Z: cả hai lần đều không.',
    'Table of silver mirror tests. Tube X: silver at first, silver after heating with acid. Tube Y: none at first, silver after heating with acid. Tube Z: none both times.');

  FIG.can = fig(186, box(82, 16, 236, 154, '#e0f2fe', INK, 22) + box(98, 34, 204, 38, '#ffffff', INK, 6, ' data-mid="cell"') + sw(200, 60, 'Cả lon: 300 mL', 'Can: 300 mL') +
    box(98, 82, 204, 38, '#ffffff', INK, 6, ' data-mid="cell"') + sw(200, 108, 'Trong 100 mL có', 'Per 100 mL') + box(98, 120, 204, 38, '#ffffff', INK, 6, ' data-mid="cell"') + sw(200, 146, 'đường: 11 g', 'sugar: 11 g'),
    'Nhãn lon nước ngọt: cả lon 300 mL, trong 100 mL có 11 g đường.', 'Label of a soft drink can: 300 mL in the can, 11 g of sugar per 100 mL.');

  /* Hai mảnh vải bông, vết iodine tô màu và ghi tên màu. */
  FIG.cloth = (function () {
    var s = '';
    [[106, 'Vải mới', 'New cloth', '#3730a3', 'xanh tím', 'blue-violet'], [294, 'Đã giặt nhiều', 'Washed often', '#ca8a04', 'nâu vàng', 'yellow-brown']].forEach(function (c) {
      s += sw(c[0], 38, c[1], c[2]) + box(c[0] - 62, 52, 124, 92, '#ffffff', SOFT, 4, ' stroke-dasharray="4 3"') + dot(c[0], 98, 28, c[3], c[3], ' data-spot="' + c[4] + '"') + sw(c[0], 172, c[4], c[5]);
    });
    return fig(190, s, 'Hai mảnh vải bông có nhỏ iodine. Vải mới: vết xanh tím. Vải đã giặt nhiều lần: vết nâu vàng.', 'Two pieces of cotton cloth with a drop of iodine. New cloth: blue-violet spot. Cloth washed often: yellow-brown spot.');
  })();

  FIG.bonds = fig(196, table([14, 110, 386], [['Ống', 'Tube'], ['Liên kết peptide còn lại', 'Peptide bonds left']], [['A', '100%'], ['B', '40%'], ['C', '0%']]),
    'Bảng phần liên kết peptide còn lại. Ống A: 100%. Ống B: 40%. Ống C: 0%.', 'Table of peptide bonds left. Tube A: 100%. Tube B: 40%. Tube C: 0%.');

  /* Chuỗi 10 amino acid, mỗi hình một loại. */
  FIG.chain = (function () {
    var K = 'ctsstctsct', s = arr(110, 88, 290, 88, SOFT) + sw(200, 118, 'Chiều của chuỗi', 'Chain direction'), i, x;
    for (i = 0; i < 9; i++) s += ln(38 + i * 36, 42, 74 + i * 36, 42, '#dc2626', 4, ' data-link="' + i + '"');
    for (i = 0; i < 10; i++) {
      x = 38 + i * 36;
      s += K[i] === 'c' ? dot(x, 42, 12, '#bfdbfe', INK, ' data-aa="c"') : K[i] === 's' ? box(x - 11, 31, 22, 22, '#fde68a', INK, 0, ' data-aa="s"') : path('M' + x + ' 27 L' + (x + 14) + ' 53 L' + (x - 14) + ' 53 Z', '#86efac', INK, 2, ' data-aa="t"');
    }
    return fig(134, s, 'Chuỗi mười amino acid, đọc từ trái sang phải: tròn, tam giác, vuông, vuông, tam giác, tròn, tam giác, vuông, tròn, tam giác.',
      'A chain of ten amino acids, read from left to right: circle, triangle, square, square, triangle, circle, triangle, square, circle, triangle.');
  })();

  /* Hai chai cùng bề ngang, chiều cao phần nước mắm tỉ lệ với thể tích: 0,28 đơn vị vẽ cho 1 mL. */
  FIG.bottles = (function () {
    var s = '';
    [[116, 'A', 40, 250], [284, 'B', 25, 500]].forEach(function (b) {
      var h = b[3] * 0.28, y = 190 - h;
      s += box(b[0] - 14, y - 26, 28, 26, '#e2e8f0') + box(b[0] - 56, y, 112, h, '#fdba74', INK, 6, ' data-bottle="' + b[1] + '"') + tx(b[0], y + h / 2 - 5, b[2] + '°N') + tx(b[0], y + h / 2 + 21, b[3] + ' mL') + tx(b[0], 216, b[1]);
    });
    return fig(230, s, 'Hai chai nước mắm. Chai A: 40°N, 250 mL. Chai B: 25°N, 500 mL.', 'Two bottles of fish sauce. Bottle A: 40°N, 250 mL. Bottle B: 25°N, 500 mL.');
  })();

  FIG.mixing = fig(238, table([14, 82, 284, 386], [['Dòng', 'Row'], ['Việc tính', 'Step'], ['Kết quả', 'Result']],
    [['1', ['Đạm từ loại 12°N', 'N from 12°N sauce'], '3,6 g'], ['2', ['Đạm từ loại 36°N', 'N from 36°N sauce'], '3,6 g'], ['3', ['Thể tích chung', 'Total volume'], '0,4 L'], ['4', ['Độ đạm chung', 'Final grade'], '24°N']]),
    'Bảng tính của Chi. Dòng 1: nitrogen từ loại 12°N là 3,6 g. Dòng 2: nitrogen từ loại 36°N là 3,6 g. Dòng 3: thể tích chung 0,4 L. Dòng 4: độ đạm chung 24°N.',
    'Chi’s working. Row 1: nitrogen from the 12°N sauce is 3.6 g. Row 2: nitrogen from the 36°N sauce is 3.6 g. Row 3: total volume 0.4 L. Row 4: final grade 24°N.');

  /* Đoạn mạch ba mắt xích, vẽ đủ nguyên tử. */
  FIG.ps = (function () {
    var s = ln(22, 92, 378, 92, INK, 3), i, x;
    for (i = 0; i < 6; i++) {
      x = 60 + i * 56;
      s += ln(x, 46, x, 138, INK, 3) + box(x - 13, 78, 26, 28, '#f8fafc', '#f8fafc') + tx(x, 99, 'C') + box(x - 11, 24, 22, 24, '#f8fafc', '#f8fafc') + tx(x, 43, 'H');
      s += i % 2 ? box(x - 28, 136, 56, 26, '#dcfce7', '#dcfce7') + tx(x, 156, 'C₆H₅') : box(x - 11, 136, 22, 24, '#f8fafc', '#f8fafc') + tx(x, 156, 'H');
    }
    return fig(178, s, 'Một đoạn mạch polymer có sáu nguyên tử C nối đơn trên mạch chính. Lần lượt, một C gắn hai H, C kế tiếp gắn một H và một nhóm C₆H₅, rồi lặp lại.',
      'A piece of polymer chain with six singly bonded C atoms in the main chain. In turn, one C carries two H, the next carries one H and one C₆H₅ group, and so on.');
  })();

  /* Nhiệt độ hai cốc, 1,6 đơn vị vẽ cho 1 °C. */
  FIG.powders = (function () {
    var s = sw(200, 36, 'Nhiệt độ trong cốc (°C)', 'Temperature in the cup (°C)');
    [['A', 25, 78], ['B', 25, 25]].forEach(function (c, i) {
      var x = 62 + i * 160;
      s += bar(x, 206, 54, c[1] * 1.6, '#bfdbfe', c[0] + '0') + tx(x + 27, 198 - c[1] * 1.6, String(c[1])) + bar(x + 60, 206, 54, c[2] * 1.6, '#fca5a5', c[0] + '1') + tx(x + 87, 198 - c[2] * 1.6, String(c[2])) + sw(x + 57, 232, 'Bột ' + c[0], 'Powder ' + c[0]);
    });
    return fig(290, s + ln(30, 206, 370, 206, INK, 2.5) + swatch(40, 250, '#bfdbfe', 'Lúc đầu', 'At first') + swatch(200, 250, '#fca5a5', 'Có thêm nước', 'Water added'),
      'Biểu đồ nhiệt độ hai cốc bột. Bột A: lúc đầu 25 °C, thêm nước thì 78 °C. Bột B: lúc đầu 25 °C, thêm nước vẫn 25 °C.',
      'Bar chart of temperatures in two cups of powder. Powder A: 25 °C at first, 78 °C with water added. Powder B: 25 °C at first, still 25 °C with water added.');
  })();

  /* Phần CO₂ trong nhà kính: 12 đơn vị vẽ cho 1 giờ, 2 000 cho 1%. */
  FIG.greenhouse = (function () {
    var s = t2(16, 30, 'CO₂ trong nhà kính (%)', 'CO₂ in the greenhouse (%)', 'start'), i;
    [0, 2, 4, 6, 8].forEach(function (v) { s += (v ? up(74, 362, 236 - v * 20) : '') + num(64, 243 - v * 20, v ? '0,0' + v : '0', 'end'); });
    for (i = 0; i <= 24; i += 6) s += up(74 + i * 12, 74 + i * 12, 236) + tx(74 + i * 12, 262, String(i));
    s += axes(74, 236, 382, 62) + poly([[0, 0.06], [6, 0.07], [12, 0.04], [18, 0.03], [24, 0.06]].map(function (p) { return [74 + p[0] * 12, 236 - p[1] * 2000]; }), '#15803d', 'co2');
    return fig(318, s + t2(218, 286, 'Giờ trong ngày', 'Hour of the day'), 'Đồ thị phần CO₂ trong không khí của nhà kính. Lúc 0 giờ 0,06%, 6 giờ 0,07%, 12 giờ 0,04%, 18 giờ 0,03%, 24 giờ 0,06%.',
      'Graph of the share of CO₂ in the greenhouse air. 0.06% at hour 0, 0.07% at hour 6, 0.04% at hour 12, 0.03% at hour 18, 0.06% at hour 24.');
  })();

  KL.hoa9OnTapDrills = [
    {
      id: 'hoa9-ot-kim-loai-phi-kim', title: { vi: 'Hoá học 9 · Kim loại và phi kim', en: 'Chemistry 9 · Metals and non-metals' }, goal: GOAL,
      levels: [
        lv('c9-mt-series', 'Dãy hoạt động hoá học', 'The reactivity series'),
        lv('c9-mt-apply', 'Tính chất và oxide của kim loại', 'Metal properties and oxides'),
        lv('c9-ea-extract', 'Tách kim loại', 'Extracting metals'),
        lv('c9-ea-alloys', 'Gang, thép và hợp kim', 'Cast iron, steel and alloys'),
        lv('c9-nm-compare', 'So sánh phi kim với kim loại', 'Comparing non-metals and metals'),
        lv('c9-nm-uses', 'Ứng dụng của phi kim', 'Uses of non-metals')
      ],
      questions: [
        q('c9-mt-series-de1', 'explain', 'c9-metals', 2,
          'Cô thử ba kim loại X, Y, Z trong phòng thí nghiệm rồi ghi bảng như hình. Xếp từ hoạt động mạnh nhất đến yếu nhất, thứ tự nào đúng?', 'A teacher tests three metals X, Y and Z in the lab and fills in the table shown. Which order goes from most to least reactive?',
          [
            o('Z, X, Y', 'Z, X, Y', 'Z phản ứng ngay với nước nguội. X chỉ phản ứng với acid. Y không phản ứng với cả hai.', 'Z reacts at once with cold water. X reacts only with the acid. Y reacts with neither.'),
            o('X, Z, Y', 'X, Z, Y', 'X và Z đều sủi bọt trong acid. Con so tiếp cột nước nguội.', 'X and Z both fizz in acid. Now compare the cold water column.'), // lỗi: chỉ nhìn cột acid
            o('Y, X, Z', 'Y, X, Z', 'Cách này xếp ngược chiều. Kim loại càng mạnh thì càng dễ có bọt khí.', 'This order runs backwards. The more reactive the metal, the more easily it fizzes.'), // lỗi: xếp ngược
            o('Z, Y, X', 'Z, Y, X', 'Con xem lại cột acid của X và Y. Kim loại nào đẩy được hydrogen ra?', 'Look at the acid column for X and Y again. Which one pushes hydrogen out?')], // lỗi: đọc nhầm hai dòng
          'Phản ứng với nước nguội là nhóm mạnh nhất như K, Na, Ca. Chỉ phản ứng với acid loãng là nhóm ở giữa, đứng trước H. Không phản ứng với acid là nhóm đứng sau H.', 'Metals that react with cold water, like K, Na and Ca, are the strongest. Those that react only with dilute acid are in the middle, before H. Those that do not react with the acid come after H.', FIG.trio),
        q('c9-mt-series-de2', 'compute', 'c9-metals', 0,
          'Cô nhúng lá kẽm vào dung dịch AgNO₃ dư: Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag. Có 6,5 g kẽm tan ra. Bao nhiêu gam bạc tách ra? (Zn = 65, Ag = 108)', 'A teacher dips a zinc strip into excess AgNO₃ solution: Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag. 6.5 g of zinc dissolves. How many grams of silver come out? (Zn = 65, Ag = 108)',
          [
            o('21,6 g', '21.6 g', 'Có 6,5 : 65 = 0,1 mol Zn, cho 0,2 mol Ag: 0,2 · 108 = 21,6.', '6.5 ÷ 65 = 0.1 mol Zn gives 0.2 mol Ag: 0.2 · 108 = 21.6.'),
            o('10,8 g', '10.8 g', 'Cách này cho 1 mol Zn đổi lấy 1 mol Ag. Con xem lại hệ số trước Ag.', 'This swaps 1 mol Zn for 1 mol Ag. Check the number in front of Ag.'), // lỗi: bỏ hệ số 2
            o('13,0 g', '13.0 g', 'Cách này nhân thẳng khối lượng kẽm với hệ số. Hệ số nói về số mol, con đổi ra mol trước.', 'This multiplies the mass of zinc by the coefficient. Coefficients are about moles, so change to moles first.'), // lỗi: hệ số nhân với gam
            o('5,4 g', '5.4 g', 'Cách này chia đôi số mol thay vì nhân đôi. Con đọc lại: 1 Zn đẩy ra mấy Ag?', 'This halves the moles instead of doubling them. How many Ag does 1 Zn push out?')], // lỗi: đảo tỉ lệ mol
          'Zn đứng trước Ag nên đẩy được bạc ra khỏi muối. Khi tính, con đổi gam ra mol, dùng hệ số, rồi đổi lại ra gam.', 'Zn comes before Ag, so it pushes silver out of its salt. To calculate, change grams to moles, use the coefficients, then change back to grams.'),
        q('c9-mt-apply-de1', 'real-world', 'c9-metals', 3,
          'Cửa sắt để ngoài mưa phải sơn. Khung cửa nhôm không sơn, dùng nhiều năm vẫn bền. Vì sao nhôm bền được như vậy?', 'An iron gate left in the rain needs paint. An unpainted aluminium window frame lasts for years. Why does the aluminium last?',
          [
            o('Lớp Al₂O₃ mỏng và bền che kín bên trong', 'A thin, tough layer of Al₂O₃ seals the inside', 'Nhôm tự tạo lớp oxide ấy khi gặp oxygen trong không khí.', 'Aluminium forms this oxide layer by itself when it meets oxygen in the air.'),
            o('Nhôm không phản ứng với oxygen trong không khí', 'Aluminium does not react with oxygen in the air', 'Vàng mới như vậy. Con xem nhôm đứng ở đâu trong dãy hoạt động.', 'That is true of gold. See where aluminium sits in the reactivity series.'), // lỗi: khó gỉ là không phản ứng
            o('Nhôm hoạt động hoá học yếu hơn sắt rất nhiều', 'Aluminium is much less reactive than iron', 'Con đọc lại dãy: Mg, Al, Zn, Fe. Nhôm đứng trước hay sau sắt?', 'Read the series again: Mg, Al, Zn, Fe. Is aluminium before or after iron?'), // lỗi: bền ngoài đời là hoạt động yếu
            o('Nhôm nhẹ nên nước mưa trôi đi, không bám lại', 'Aluminium is light, so rain runs off it', 'Nặng hay nhẹ không ngăn được nước và oxygen. Con nghĩ xem trên mặt nhôm có gì.', 'Being light does not keep out water and oxygen. Think about what covers the surface.')], // lỗi: gán tính chất vật lí không liên quan
          '4Al + 3O₂ → 2Al₂O₃. Nhôm phản ứng với oxygen rất dễ, nhưng lớp oxide tạo ra lại bảo vệ phần kim loại bên trong.', '4Al + 3O₂ → 2Al₂O₃. Aluminium reacts with oxygen very easily, but the oxide it forms protects the metal underneath.'),
        q('c9-mt-apply-de2', 'compute', 'c9-metals', 1,
          'Cô nung bột đồng trong không khí: 2Cu + O₂ → 2CuO. Hình ghi khối lượng bột ở hai lần cân. Bao nhiêu gam đồng đã thành CuO? (Cu = 64, O = 16)', 'A teacher heats copper powder in air: 2Cu + O₂ → 2CuO. The picture shows the mass of the powder both times. How many grams of copper have turned into CuO? (Cu = 64, O = 16)',
          [
            o('9,6 g', '9.6 g', 'Bột nặng thêm 2,4 g oxygen. Cứ 16 g O đi với 64 g Cu: 2,4 · 64 : 16 = 9,6.', 'The powder gained 2.4 g of oxygen. Every 16 g of O goes with 64 g of Cu: 2.4 · 64 ÷ 16 = 9.6.'),
            o('12,8 g', '12.8 g', 'Đây là toàn bộ đồng ban đầu. Nếu tất cả đều phản ứng thì bột phải nặng 16 g.', 'This is all the copper at the start. If all of it had reacted, the powder would weigh 16 g.'), // lỗi: coi đồng phản ứng hết
            o('4,8 g', '4.8 g', 'Cách này đổi 2,4 g ra số mol O₂ rồi cho 1 Cu đi với 1 O₂. Con xem lại hệ số.', 'This turns 2.4 g into moles of O₂ and pairs 1 Cu with 1 O₂. Check the coefficients.'), // lỗi: tỉ lệ 1 : 1
            o('2,4 g', '2.4 g', 'Đây là phần nặng thêm, tức là khối lượng oxygen. Con tính tiếp ra đồng.', 'This is the gain in mass, which is oxygen. Go on to find the copper.')], // lỗi: lấy phần tăng làm khối lượng đồng
          'Khối lượng tăng thêm chính là oxygen lấy từ không khí. Từ số gam oxygen, con tìm được số gam đồng đã phản ứng, phần còn lại vẫn là đồng.', 'The extra mass is oxygen taken from the air. From the grams of oxygen you find the copper that reacted; the rest is still copper.', FIG.scales),
        q('c9-ea-extract-de1', 'find-error', 'c9-extraction-alloys', 2,
          'Việt ghép mỗi kim loại với cách tách nó ra khỏi hợp chất. Dòng nào trong bảng ghép sai?', 'Viet matches each metal with the way to get it out of its compound. Which row of the table is wrong?',
          [
            o('Dòng 3', 'Row 3', 'Mg hoạt động rất mạnh nên than không lấy được oxygen của nó. Phải điện phân nóng chảy.', 'Mg is very reactive, so carbon cannot take its oxygen. It needs molten electrolysis.'),
            o('Dòng 1', 'Row 1', 'Na đứng gần đầu dãy, giữ nguyên tố khác rất chặt. Con xem nhóm ấy cần cách nào.', 'Na is near the top of the series and holds on tightly. Which method does that group need?'), // lỗi: tưởng Na dễ tách
            o('Dòng 2', 'Row 2', 'Con nhớ lại lò cao: khí nào lấy oxygen của Fe₂O₃?', 'Think of the blast furnace. Which gas takes oxygen from Fe₂O₃?'), // lỗi: quên vai trò CO
            o('Dòng 4', 'Row 4', 'Ag hoạt động yếu. Con xem một kim loại đứng trước có đẩy được nó ra khỏi muối không.', 'Ag is unreactive. Could a metal before it push it out of a salt?')], // lỗi: quên thuỷ luyện
          'Kim loại từ Al trở lên phải điện phân nóng chảy. Zn, Fe thì nung với C hoặc CO. Ag, Au thì hoà thành muối tan rồi đẩy ra.', 'Metals from Al upwards need molten electrolysis. Zn and Fe are heated with C or CO. Ag and Au are dissolved as salts and then displaced.', FIG.methods),
        q('c9-ea-extract-de2', 'compute', 'c9-extraction-alloys', 0,
          'Nhà máy tách kẽm qua hai bước: 2ZnS + 3O₂ → 2ZnO + 2SO₂, rồi ZnO + C → Zn + CO. Coi như không hao hụt, 194 kg ZnS cho bao nhiêu kilôgam kẽm? (Zn = 65, S = 32)', 'A factory gets zinc in two steps: 2ZnS + 3O₂ → 2ZnO + 2SO₂, then ZnO + C → Zn + CO. With no losses, how many kilograms of zinc come from 194 kg of ZnS? (Zn = 65, S = 32)',
          [
            o('130 kg', '130 kg', 'Mỗi ZnS cho một Zn. Cứ 97 kg ZnS có 65 kg Zn: 194 · 65 : 97 = 130.', 'Each ZnS gives one Zn. Every 97 kg of ZnS holds 65 kg of Zn: 194 · 65 ÷ 97 = 130.'),
            o('65 kg', '65 kg', 'Số này ứng với 97 kg ZnS. Con xem 194 kg gấp mấy lần.', 'This goes with 97 kg of ZnS. How many times bigger is 194 kg?'), // lỗi: chỉ tính cho một mol
            o('162 kg', '162 kg', 'Đây là khối lượng ZnO sau bước một. Con làm tiếp bước hai.', 'This is the mass of ZnO after step one. Go on to step two.'), // lỗi: dừng ở ZnO
            o('260 kg', '260 kg', 'Kẽm lại nặng hơn cả quặng ban đầu. Con xem lại: 2 ZnS cho mấy ZnO?', 'The zinc would weigh more than the starting ore. Check: how many ZnO do 2 ZnS give?')], // lỗi: nhân thêm hệ số 2
          'Kẽm đi từ ZnS sang ZnO rồi thành Zn, không mất nguyên tử nào. Vì vậy con có thể tính thẳng từ ZnS ra Zn.', 'Zinc goes from ZnS to ZnO and then to Zn without losing any atoms. So you can go straight from ZnS to Zn.'),
        q('c9-ea-alloys-de1', 'real-world', 'c9-extraction-alloys', 2,
          'Bảng ghi thành phần bốn hợp kim (giả sử). Thợ cần vật liệu nền sắt làm bồn rửa: không giòn, luôn ướt mà khó gỉ. Nên chọn mẫu nào?', 'The table shows four alloys (made-up data). A worker needs an iron-based material for a sink: not brittle, and hard to rust even when always wet. Which sample is best?',
          [
            o('Mẫu R', 'Sample R', 'Đây là thép có thêm Cr và Ni, tức là inox.', 'This is steel with Cr and Ni added, that is, stainless steel.'),
            o('Mẫu P', 'Sample P', 'Con so 3,8% với mốc 2% carbon. Loại này bị va mạnh thì sao?', 'Compare 3.8% with the 2% carbon mark. What happens to this kind when it is hit hard?'), // lỗi: chọn gang vì cứng
            o('Mẫu Q', 'Sample Q', 'Mẫu này là thép thường nên không giòn. Con xét thêm chuyện luôn bị ướt.', 'This is ordinary steel, so it is not brittle. Now think about being wet all the time.'), // lỗi: bỏ sót yêu cầu khó gỉ
            o('Mẫu S', 'Sample S', 'Con xem lại cột nền. Thợ cần nền là kim loại nào?', 'Look at the base column again. Which base metal is needed?')], // lỗi: bỏ sót yêu cầu nền sắt
          'Dưới 2% carbon là thép, chịu lực tốt mà không giòn. Có thêm Cr, Ni thì thép khó gỉ hơn nhiều.', 'With under 2% carbon it is steel, strong but not brittle. Adding Cr and Ni makes steel much harder to rust.', FIG.samples),
        q('c9-ea-alloys-de2', 'compute', 'c9-extraction-alloys', 1,
          'Giả sử có 50 tấn gang lỏng chứa 4% carbon. Lò thổi oxygen đốt đi 1,5 tấn carbon, coi như các chất khác không đổi. Sản phẩm thu được là gì?', 'Suppose there are 50 tonnes of liquid cast iron with 4% carbon. The oxygen furnace burns off 1.5 tonnes of carbon, and nothing else changes. What is the product?',
          [
            o('Thép, vì chỉ còn khoảng 1% carbon', 'Steel, because only about 1% carbon is left', 'Lúc đầu có 50 · 4% = 2 tấn C, còn 0,5 tấn trong 48,5 tấn, khoảng 1%.', 'At first there are 50 · 4% = 2 tonnes of C. 0.5 tonnes stay in 48.5 tonnes, about 1%.'),
            o('Gang, vì vẫn còn 2,5% carbon', 'Cast iron, because 2.5% carbon is left', 'Cách này lấy 4% trừ 1,5 tấn. Hai số khác đơn vị, con đổi 4% ra tấn trước.', 'This takes 1.5 tonnes away from 4%. The units differ, so change 4% into tonnes first.'), // lỗi: trừ tấn vào phần trăm
            o('Gang, vì gang nấu mãi vẫn là gang', 'Cast iron, because it stays cast iron', 'Tên gọi tuỳ vào phần trăm carbon. Con tính xem sau khi thổi còn bao nhiêu.', 'The name depends on the percentage of carbon. Work out how much is left.'), // lỗi: thành phần không đổi được
            o('Sắt nguyên chất, vì carbon cháy hết', 'Pure iron, because all the carbon burned', 'Con tính lượng carbon lúc đầu rồi so với 1,5 tấn đã cháy.', 'Work out the carbon at the start and compare it with the 1.5 tonnes burned.')], // lỗi: coi carbon cháy hết
          'Muốn biết là gang hay thép, con tính phần trăm carbon còn lại rồi so với mốc 2%.', 'To tell cast iron from steel, work out the percentage of carbon left and compare it with 2%.'),
        q('c9-nm-compare-de1', 'explain', 'c9-nonmetals', 3,
          'Ba mẫu rắn là đồng, lưu huỳnh và than chì nhưng bị mất nhãn. Dựa vào bảng, nhãn nào dán đúng?', 'Three solid samples are copper, sulfur and graphite, but the labels are lost. Going by the table, which labelling is right?',
          [
            o('X lưu huỳnh, Y đồng, Z than chì', 'X sulfur, Y copper, Z graphite', 'Y dẫn điện rất tốt và cho oxide base nên là kim loại. Z là phi kim mà vẫn dẫn điện.', 'Y conducts very well and gives a basic oxide, so it is a metal. Z is a non-metal that still conducts.'),
            o('X lưu huỳnh, Y than chì, Z đồng', 'X sulfur, Y graphite, Z copper', 'Con so Y với Z ở cả hai cột. Oxide của kim loại thường thuộc loại nào?', 'Compare Y and Z in both columns. Which type of oxide do metals usually form?'), // lỗi: chỉ biết cả hai dẫn điện
            o('X than chì, Y đồng, Z lưu huỳnh', 'X graphite, Y copper, Z sulfur', 'Con nhớ lại ruột bút chì trong mạch điện: đèn có sáng không?', 'Think of the pencil lead in the circuit. Did the lamp light up?'), // lỗi: phi kim nào cũng không dẫn điện
            o('X đồng, Y lưu huỳnh, Z than chì', 'X copper, Y sulfur, Z graphite', 'X không dẫn điện. Một kim loại có như vậy không?', 'X does not conduct. Would a metal be like that?')], // lỗi: nhầm kim loại với phi kim
          'Kim loại dẫn điện tốt và thường tạo oxide base. Phi kim thường không dẫn điện và tạo oxide acid, riêng than chì dẫn được điện.', 'Metals conduct well and usually form basic oxides. Non-metals usually do not conduct and form acidic oxides, but graphite does conduct.', FIG.solids),
        q('c9-nm-compare-de2', 'explain', 'c9-nonmetals', 0,
          'Hình cho biết thể của chlorine và bromine theo nhiệt độ. Trong phòng thí nghiệm có kho lạnh −20 °C. Ở nhiệt độ ấy, hai phi kim này ở thể nào?', 'The picture shows the state of chlorine and bromine at different temperatures. A laboratory has a cold store at −20 °C. What state is each non-metal in there?',
          [
            o('Chlorine khí, bromine rắn', 'Chlorine gas, bromine solid', '−20 °C cao hơn mức sôi −34 °C của chlorine và thấp hơn mức nóng chảy −7 °C của bromine.', '−20 °C is above chlorine’s boiling point of −34 °C and below bromine’s melting point of −7 °C.'),
            o('Chlorine khí, bromine lỏng', 'Chlorine gas, bromine liquid', 'Đó là lúc ở nhiệt độ phòng. Con dóng lại vạch −20 trên thanh bromine.', 'That is at room temperature. Follow −20 up to the bromine bar again.'), // lỗi: dùng thể ở nhiệt độ phòng
            o('Chlorine lỏng, bromine rắn', 'Chlorine liquid, bromine solid', 'Con so −20 với −34 trên trục. Số nào ở bên phải, tức là nóng hơn?', 'Compare −20 with −34 on the axis. Which is further right, that is, warmer?'), // lỗi: so sánh số âm ngược
            o('Chlorine rắn, bromine khí', 'Chlorine solid, bromine gas', 'Cách này đọc ngược màu của các ô. Càng nóng thì chất càng dễ thành khí.', 'This reads the colours backwards. The warmer it is, the more easily a substance turns to gas.')], // lỗi: đảo rắn với khí
          'Phi kim có cả thể rắn, lỏng và khí. Dưới nhiệt độ nóng chảy là rắn, trên nhiệt độ sôi là khí, ở giữa là lỏng. Hai chất này đều độc nên phải cất kín.', 'Non-metals can be solids, liquids or gases. Below the melting point it is solid, above the boiling point it is gas, and in between it is liquid. Both are toxic, so they are kept sealed.', FIG.halogens),
        q('c9-nm-uses-de1', 'explain', 'c9-nonmetals', 1,
          'Cô khuấy một thìa than hoạt tính vào cốc nước màu rồi đo phần chất màu còn trong nước (giả sử). Vì sao từ phút 30 đồ thị đi ngang?', 'A teacher stirs a spoonful of activated carbon into coloured water and measures the dye left in the water (made-up data). Why is the graph flat from minute 30?',
          [
            o('Các chỗ bám trên than đã kín chất màu', 'The places on the carbon are full of dye', 'Than giữ chất màu trên bề mặt. Hết chỗ bám thì màu trong nước không giảm nữa.', 'Carbon holds dye on its surface. With no places left, the colour stops fading.'),
            o('Trong nước không còn chất màu nào nữa', 'There is no dye left in the water', 'Con đọc trục đứng ở phút 30. Số ấy đã về 0 chưa?', 'Read the vertical axis at minute 30. Has it reached 0?'), // lỗi: đi ngang là hết chất màu
            o('Than đã tan hết vào trong cốc nước', 'The carbon has all dissolved in the water', 'Than không tan trong nước. Lọc đi vẫn thu lại được than.', 'Carbon does not dissolve in water. You could filter it out again.'), // lỗi: hấp phụ là hoà tan
            o('Than đã đốt cháy hết các chất màu', 'The carbon has burned up all the dye', 'Ở đây không có phản ứng cháy. Con nhớ lại chất màu nằm ở đâu trên hạt than.', 'Nothing burns here. Where on a carbon grain does the dye go?')], // lỗi: hấp phụ là phản ứng hoá học
          'Đó là tính hấp phụ: chất màu, chất mùi bám trên thành các lỗ nhỏ. Vì vậy lõi lọc bằng than phải thay đúng hạn.', 'This is adsorption: colours and smells stick to the walls of tiny pores. That is why carbon filters must be changed on time.', FIG.dye),
        q('c9-nm-uses-de2', 'compute', 'c9-nonmetals', 3,
          'Giả sử nước của một bể bơi cần có 1,5 g chlorine trong mỗi mét khối. Bể chứa 120 m³, thợ đo thấy mỗi mét khối còn 0,6 g. Thợ phải bổ sung bao nhiêu gam chlorine?', 'Suppose pool water needs 1.5 g of chlorine in each cubic metre. The pool holds 120 m³, and the technician measures 0.6 g left in each cubic metre. How many grams of chlorine must be added?',
          [
            o('108 g', '108 g', 'Mỗi mét khối thiếu 1,5 − 0,6 = 0,9 g. Cả bể: 0,9 · 120 = 108.', 'Each cubic metre is short of 1.5 − 0.6 = 0.9 g. The whole pool: 0.9 · 120 = 108.'),
            o('180 g', '180 g', 'Đây là lượng cho bể chưa có chút chlorine nào. Con bớt phần đang còn.', 'This is for a pool with no chlorine at all. Take away what is still there.'), // lỗi: quên phần còn lại
            o('72 g', '72 g', 'Đây là lượng đang có sẵn trong bể. Đề hỏi phần còn thiếu.', 'This is how much the pool already has. The question asks for what is missing.'), // lỗi: tính phần đang có
            o('252 g', '252 g', 'Cách này cộng hai mức lại. Nước đang có 0,6 g thì chỉ cần thêm cho đủ.', 'This adds the two levels. The water already has 0.6 g, so it only needs topping up.')], // lỗi: cộng thay vì trừ
          'Chlorine diệt vi khuẩn, nhưng nhiều quá thì hại mắt và phổi. Vì vậy thợ có chuyên môn phải đo trước rồi mới bổ sung.', 'Chlorine kills bacteria, but too much harms eyes and lungs. So a trained technician measures first and then tops it up.')
      ]
    },
    {
      id: 'hoa9-ot-hydrocarbon-nhien-lieu', title: { vi: 'Hoá học 9 · Hydrocarbon và nhiên liệu', en: 'Chemistry 9 · Hydrocarbons and fuels' }, goal: GOAL,
      levels: [
        lv('c9-oa-organic', 'Hợp chất hữu cơ', 'Organic compounds'),
        lv('c9-oa-alkanes', 'Alkane', 'Alkanes'),
        lv('c9-al-structure', 'Cấu tạo của alkene', 'The structure of alkenes'),
        lv('c9-al-reactions', 'Phản ứng của alkene', 'Reactions of alkenes'),
        lv('c9-fu-sources', 'Dầu mỏ và khí thiên nhiên', 'Petroleum and natural gas'),
        lv('c9-fu-use', 'Dùng nhiên liệu', 'Using fuels')
      ],
      questions: [
        q('c9-oa-organic-de1', 'explain', 'c9-organic-alkanes', 0,
          'Con đếm các nguyên tử trong mô hình phân tử ở hình. Chất này có công thức gì và thuộc loại nào?', 'Count the atoms in the model shown. What is the formula, and which type of compound is it?',
          [
            o('C₃H₆O, dẫn xuất của hydrocarbon', 'C₃H₆O, a hydrocarbon derivative', 'Có 3 C, 6 H và 1 O. Vì có thêm O nên đây là dẫn xuất.', 'There are 3 C, 6 H and 1 O. The extra O makes it a derivative.'),
            o('C₃H₆O, thuộc loại hydrocarbon', 'C₃H₆O, a hydrocarbon', 'Công thức đã khớp với mô hình. Con xem lại: hydrocarbon chỉ gồm những nguyên tố nào?', 'The formula fits the model. But which elements may a hydrocarbon contain?'), // lỗi: hữu cơ là hydrocarbon
            o('C₃H₆O₂, dẫn xuất của hydrocarbon', 'C₃H₆O₂, a hydrocarbon derivative', 'Hai gạch nối là liên kết đôi, không phải hai nguyên tử. Con đếm lại số O.', 'Two lines mean a double bond, not two atoms. Count the O again.'), // lỗi: nối đôi tính thành hai O
            o('C₃H₆O, thuộc loại chất vô cơ', 'C₃H₆O, an inorganic compound', 'Con xem khung của phân tử được dựng từ nguyên tố nào.', 'Look at which element builds the frame of the molecule.')], // lỗi: có O là vô cơ
          'Hydrocarbon chỉ gồm C và H. Khi phân tử có thêm O, N, Cl… thì gọi là dẫn xuất của hydrocarbon. Cả hai loại đều là chất hữu cơ.', 'Hydrocarbons contain only C and H. With O, N, Cl and so on added, it is a hydrocarbon derivative. Both types are organic.', FIG.molecule),
        q('c9-oa-organic-de2', 'compute', 'c9-organic-alkanes', 2,
          'An vẽ khung một phân tử là C–C–O–C, toàn liên kết đơn, nhưng chưa ghi H. C có hoá trị IV, O có hoá trị II. Phải thêm bao nhiêu nguyên tử H?', 'An draws the frame of a molecule as C–C–O–C, all single bonds, but has not added the H atoms. C has valence IV and O has valence II. How many H atoms are needed?',
          [
            o('8', '8', 'Ba C lần lượt cần 3, 2, 3 nguyên tử H. O đã đủ hai liên kết.', 'The three C atoms need 3, 2 and 3 H atoms. The O already has its two bonds.'),
            o('10', '10', 'Cách này coi O cũng có hoá trị IV. Con đọc lại hoá trị của O.', 'This gives O a valence of IV too. Read its valence again.'), // lỗi: coi O hoá trị IV
            o('9', '9', 'Cách này cho mỗi C giữ ba H. C ở giữa đã dùng mấy liên kết rồi?', 'This gives every C three H atoms. How many bonds has the middle C already used?'), // lỗi: C nào cũng 3 H
            o('6', '6', 'Cách này cho mỗi C giữ hai H. Hai C ở đầu còn thừa liên kết không?', 'This gives every C two H atoms. Do the end C atoms have bonds left over?')], // lỗi: C nào cũng 2 H
          'Mỗi C phải có đủ 4 liên kết, mỗi O đủ 2. Con đếm số gạch đã có ở từng nguyên tử rồi điền H vào chỗ còn thiếu.', 'Each C needs 4 bonds and each O needs 2. Count the bonds each atom already has, then fill the gaps with H.'),
        q('c9-oa-alkanes-de1', 'compute', 'c9-organic-alkanes', 1,
          'Một alkane trong dầu hoả có 20 nguyên tử H trong mỗi phân tử. Phân tử ấy có bao nhiêu nguyên tử C?', 'An alkane in kerosene has 20 H atoms in each molecule. How many C atoms does the molecule have?',
          [
            o('9', '9', 'Công thức chung CₙH₂ₙ₊₂: 2n + 2 = 20 nên n = 9.', 'General formula CₙH₂ₙ₊₂: 2n + 2 = 20, so n = 9.'),
            o('10', '10', 'Cách này chia đôi số H, quên hai H ở hai đầu mạch.', 'This halves the H atoms and forgets the two H at the ends of the chain.'), // lỗi: dùng CnH2n
            o('18', '18', 'Cách này mới bớt đi hai H ở đầu mạch. Con làm tiếp: mỗi C giữ mấy H?', 'This only takes away the two end H atoms. Go on: how many H does each C hold?'), // lỗi: quên chia đôi
            o('11', '11', 'Cách này cộng thêm hai H thay vì bớt đi. Con thử lại vào CₙH₂ₙ₊₂.', 'This adds two H instead of taking them away. Test it in CₙH₂ₙ₊₂.')], // lỗi: đổi dấu
          'Trong alkane, mỗi C giữ hai H, hai đầu mạch thêm hai H nữa. Con bớt 2 rồi chia đôi.', 'In an alkane each C holds two H, and the chain ends hold two more. Take away 2, then halve.'),
        q('c9-oa-alkanes-de2', 'compute', 'c9-organic-alkanes', 3,
          'Ethane cháy: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O. Đốt hết 3 mol ethane trong lò của nhà máy cần bao nhiêu mol O₂?', 'Ethane burns: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O. How many moles of O₂ are needed to burn 3 mol of ethane in a factory furnace?',
          [
            o('10,5 mol', '10.5 mol', 'Cứ 2 mol ethane cần 7 mol O₂: 3 · 7 : 2 = 10,5.', 'Every 2 mol of ethane needs 7 mol of O₂: 3 · 7 ÷ 2 = 10.5.'),
            o('21 mol', '21 mol', 'Số này ứng với 1 mol ethane cần 7 mol O₂. Con xem lại hệ số trước C₂H₆.', 'This takes 7 mol of O₂ for 1 mol of ethane. Check the number in front of C₂H₆.'), // lỗi: bỏ hệ số 2
            o('7 mol', '7 mol', 'Đây là hệ số trong phương trình, ứng với 2 mol ethane.', 'This is the coefficient in the equation, which goes with 2 mol of ethane.'), // lỗi: chép hệ số
            o('9 mol', '9 mol', 'Số này là mol H₂O tạo ra. Con xem hệ số trước O₂.', 'This is the moles of H₂O formed. Look at the number in front of O₂.')], // lỗi: dùng hệ số H₂O
          'Hệ số cho tỉ lệ số mol. Con lập tỉ lệ giữa C₂H₆ và O₂ trước rồi mới tính.', 'Coefficients give the ratio of moles. Set up the ratio of C₂H₆ to O₂ first, then calculate.'),
        q('c9-al-structure-de1', 'compute', 'c9-alkenes', 2,
          'Bảng ghi số nguyên tử H của alkane và alkene có cùng số C. Theo quy luật ấy, alkene có 8 nguyên tử C thì có bao nhiêu nguyên tử H?', 'The table gives the H atoms in alkanes and alkenes with the same number of C atoms. Following the pattern, how many H atoms does an alkene with 8 C atoms have?',
          [
            o('16', '16', 'Trong cột alkene, số H luôn gấp đôi số C: 8 · 2 = 16.', 'In the alkene column, H is always twice C: 8 · 2 = 16.'),
            o('18', '18', 'Số này theo quy luật của cột alkane. Con dóng sang cột bên phải.', 'This follows the alkane column. Move across to the right-hand column.'), // lỗi: dùng cột alkane
            o('14', '14', 'Cách này bớt hai H tới hai lần. Con thử lại với dòng 5 C.', 'This takes away two H twice. Test it on the row with 5 C.'), // lỗi: bớt 2 hai lần
            o('13', '13', 'Cách này cộng 3 vào 10 vì thêm 3 C. Mỗi lần thêm một C thì số H tăng mấy?', 'This adds 3 to 10 because there are 3 more C. How much does H grow for each extra C?')], // lỗi: thêm 1 C chỉ thêm 1 H
          'Nối đôi dùng thêm một liên kết giữa hai C, nên alkene kém alkane cùng số C đúng hai H. Công thức chung là CₙH₂ₙ.', 'The double bond uses an extra bond between two C atoms, so an alkene has two H fewer than the alkane with the same number of C. The general formula is CₙH₂ₙ.', FIG.hcount),
        q('c9-al-structure-de2', 'find-error', 'c9-alkenes', 0,
          'Lan nói bốn hình là bốn chất khác nhau. Lan nhầm, vì có hai hình vẽ cùng một chất. Đó là hai hình nào?', 'Lan says the four drawings are four different substances. That is not so: two of them show the same substance. Which two?',
          [
            o('Hình P và hình R', 'Drawings P and R', 'Đọc R từ phải sang trái thì được đúng P. Nối đôi đều nằm ở đầu mạch.', 'Read R from right to left and you get P. Both have the double bond at the end of the chain.'),
            o('Hình P và hình Q', 'Drawings P and Q', 'Con xem nối đôi nằm ở đầu mạch hay ở giữa mạch.', 'Is the double bond at the end of the chain or in the middle?'), // lỗi: bỏ qua vị trí nối đôi
            o('Hình Q và hình R', 'Drawings Q and R', 'Con thử đọc Q theo chiều ngược lại. Nối đôi có chuyển ra đầu mạch không?', 'Read Q backwards. Does the double bond move to the end?'), // lỗi: tưởng đọc ngược đổi được Q
            o('Hình P và hình S', 'Drawings P and S', 'Con đếm số C nằm trên mạch dài nhất của mỗi hình.', 'Count the C atoms in the longest chain of each drawing.')], // lỗi: bỏ qua mạch nhánh
          'Viết xuôi hay viết ngược thì thứ tự nối vẫn như cũ, nên vẫn là một chất. Khác chỗ nối đôi hoặc khác mạch nhánh mới là chất khác.', 'Written forwards or backwards, the bonding order stays the same, so it is one substance. A different place for the double bond, or a branch, makes a different substance.', FIG.drawings),
        q('c9-al-reactions-de1', 'explain', 'c9-alkenes', 3,
          'Cô dẫn từ từ một khí vào ống nước bromine. Màu nâu đỏ nhạt dần rồi mất hẳn. Khí ấy có thể là khí nào?', 'A teacher slowly bubbles a gas into a tube of bromine water. The brown colour fades and then goes. Which gas could it be?',
          [
            o('Propylene CH₂=CH–CH₃', 'Propylene CH₂=CH–CH₃', 'Phân tử có nối đôi C=C nên cộng được bromine.', 'The molecule has a C=C double bond, so it adds bromine.'),
            o('Propane CH₃–CH₂–CH₃', 'Propane CH₃–CH₂–CH₃', 'Con xem các gạch giữa hai C. Có chỗ nào mở ra để nhận Br không?', 'Look at the lines between the C atoms. Can any open up to take Br?'), // lỗi: hydrocarbon nào cũng cộng bromine
            o('Methane CH₄', 'Methane CH₄', 'Phân tử này chỉ có một C với toàn liên kết đơn. Con tìm chất có liên kết khác loại.', 'This molecule has one C with only single bonds. Look for a different kind of bond.'), // lỗi: khí cháy được là làm mất màu
            o('Carbon dioxide CO₂', 'Carbon dioxide CO₂', 'Khí này làm đục nước vôi trong. Đó là phép thử khác.', 'This gas turns limewater cloudy. That is a different test.')], // lỗi: nhầm với phép thử nước vôi
          'CH₂=CH–CH₃ + Br₂ → CH₂Br–CHBr–CH₃. Nối đôi mở ra, mỗi C nhận một Br, nên màu của bromine mất đi.', 'CH₂=CH–CH₃ + Br₂ → CH₂Br–CHBr–CH₃. The double bond opens and each C takes one Br, so the bromine colour goes.'),
        q('c9-al-reactions-de2', 'compute', 'c9-alkenes', 1,
          'Cô cho 0,15 mol ethylene phản ứng hết với nước bromine chứa 0,4 mol Br₂: C₂H₄ + Br₂ → C₂H₄Br₂. Còn lại bao nhiêu mol Br₂?', 'A teacher lets 0.15 mol of ethylene react fully with bromine water holding 0.4 mol of Br₂: C₂H₄ + Br₂ → C₂H₄Br₂. How many moles of Br₂ are left?',
          [
            o('0,25 mol', '0.25 mol', 'Phản ứng theo tỉ lệ 1 : 1, nên dùng 0,15 mol Br₂: 0,4 − 0,15 = 0,25.', 'The ratio is 1 : 1, so 0.15 mol of Br₂ is used: 0.4 − 0.15 = 0.25.'),
            o('0,15 mol', '0.15 mol', 'Đây là lượng Br₂ đã phản ứng. Đề hỏi phần còn lại.', 'This is the Br₂ that reacted. The question asks what is left.'), // lỗi: trả lời phần đã dùng
            o('0,1 mol', '0.1 mol', 'Cách này cho mỗi ethylene lấy hai Br₂. Con xem lại hệ số trước Br₂.', 'This lets each ethylene take two Br₂. Check the number in front of Br₂.'), // lỗi: nhầm 2 Br thành 2 Br₂
            o('0,4 mol', '0.4 mol', 'Đây là lượng ban đầu. Khi màu nhạt đi thì lượng Br₂ có đổi không?', 'This is the starting amount. When the colour fades, does the Br₂ change?')], // lỗi: coi Br₂ không mất đi
          'Mỗi nối đôi nhận một phân tử Br₂. Con so số mol hai chất để biết chất nào còn dư.', 'Each double bond takes one Br₂ molecule. Compare the moles of the two substances to see which is left over.'),
        q('c9-fu-sources-de1', 'real-world', 'c9-fuels', 2,
          'Hình cho biết chưng cất 100 kg mỗi loại dầu thô thì được các phần nào (giả sử). Công ti làm đường cần nhiều nhựa đường, trạm xăng cần nhiều xăng. Mỗi nơi nên lấy từ dầu nào?', 'The picture shows the parts from distilling 100 kg of each crude oil (made-up data). A road builder needs lots of bitumen, and a filling station needs lots of petrol. Which oil suits each?',
          [
            o('Làm đường: dầu A, trạm xăng: dầu B', 'Roads: oil A, petrol: oil B', 'Dầu A có 52 kg phần nặng. Dầu B có 40 kg gas và xăng.', 'Oil A has 52 kg of heavy part. Oil B has 40 kg of gas and petrol.'),
            o('Làm đường: dầu B, trạm xăng: dầu A', 'Roads: oil B, petrol: oil A', 'Cách này đọc ngược chú thích màu. Con dò lại màu của nhựa đường.', 'This reads the colour key backwards. Check the colour for bitumen again.'), // lỗi: đọc ngược chú thích
            o('Cả hai nơi đều nên lấy từ dầu A', 'Both should use oil A', 'Con so ô gas và xăng ở hai thanh. Thanh nào dài hơn?', 'Compare the gas and petrol part of the two bars. Which is longer?'), // lỗi: chỉ xét nhựa đường
            o('Cả hai nơi đều nên lấy từ dầu B', 'Both should use oil B', 'Con so ô nhựa đường ở hai thanh. Thanh nào dài hơn?', 'Compare the bitumen part of the two bars. Which is longer?')], // lỗi: chỉ xét xăng
          'Dầu thô là hỗn hợp nhiều hydrocarbon. Mỗi mỏ có thành phần riêng, nên khi chưng cất, lượng từng phần thu được cũng khác nhau.', 'Crude oil is a mixture of many hydrocarbons. Each field has its own make-up, so distilling gives different amounts of each part.', FIG.crudes),
        q('c9-fu-sources-de2', 'compute', 'c9-fuels', 0,
          'Khí thiên nhiên có khoảng 95% thể tích là methane, khí mỏ dầu có khoảng 75%. Cùng lấy 200 m³, khí thiên nhiên có nhiều hơn khoảng bao nhiêu mét khối methane?', 'Natural gas is about 95% methane by volume, and oil field gas about 75%. In 200 m³ of each, about how many more cubic metres of methane does natural gas hold?',
          [
            o('40 m³', '40 m³', '200 · 95% − 200 · 75% = 190 − 150 = 40.', '200 · 95% − 200 · 75% = 190 − 150 = 40.'),
            o('20 m³', '20 m³', 'Cách này lấy hiệu hai số phần trăm làm mét khối. Con tính phần trăm của 200.', 'This uses the difference of the percentages as cubic metres. Work out the percentage of 200.'), // lỗi: hiệu phần trăm là thể tích
            o('190 m³', '190 m³', 'Đây là methane trong khí thiên nhiên. Con còn phải so với khí mỏ dầu.', 'This is the methane in natural gas. You still have to compare with oil field gas.'), // lỗi: chưa trừ
            o('340 m³', '340 m³', 'Cách này cộng methane của hai loại khí. Đề hỏi nhiều hơn bao nhiêu.', 'This adds the methane in both gases. The question asks how much more.')], // lỗi: cộng thay vì trừ
          'Cả hai khí đều có methane là chính. Phần còn lại của khí mỏ dầu có ethane, propane, butane.', 'Both gases are mostly methane. The rest of oil field gas includes ethane, propane and butane.'),
        q('c9-fu-use-de1', 'real-world', 'c9-fuels', 3,
          'Một người nổ máy xe trong gara đóng kín cửa để sửa. Mùi khói không nhiều nên người ấy nghĩ là an toàn. Vì sao như vậy vẫn nguy hiểm?', 'Someone runs a car engine in a closed garage while fixing it. There is little smell of smoke, so they think it is safe. Why is it still dangerous?',
          [
            o('Thiếu oxygen, xăng cháy sinh CO độc, không mùi', 'With little oxygen, petrol gives toxic CO, which has no smell', 'CO không màu, không mùi nên người ở trong không hay biết.', 'CO has no colour or smell, so people inside do not notice it.'),
            o('Xăng cháy hết nên trong gara chỉ còn hơi nước', 'The petrol burns fully, so only water vapour is left', 'Con xem trong gara kín lượng oxygen thay đổi ra sao, và carbon của xăng đi đâu.', 'Think how the oxygen changes in a closed garage, and where the carbon in petrol goes.'), // lỗi: cháy chỉ sinh nước
            o('Khói xe có CO₂, mà khí này luôn có mùi rất hắc', 'Exhaust has CO₂, which always smells sharp', 'Con thở ra CO₂ hằng ngày. Khí ấy có mùi không?', 'You breathe out CO₂ every day. Does it smell?'), // lỗi: CO₂ có mùi
            o('Động cơ chạy lâu làm oxygen trong gara tăng lên', 'A running engine raises the oxygen in the garage', 'Nhiên liệu cháy thì lấy thêm hay thải ra oxygen?', 'Does burning fuel take in oxygen or give it out?')], // lỗi: đảo vai trò oxygen
          'Chỉ nổ máy ở nơi thoáng. Trong chỗ kín, nhiên liệu cháy thiếu oxygen và sinh khí CO rất độc.', 'Only run engines in the open air. In a closed space fuel burns with too little oxygen and makes very toxic CO.'),
        q('c9-fu-use-de2', 'compute', 'c9-fuels', 1,
          'Bảng ghi lượng xăng một xe máy dùng cho 100 km, trước và sau khi bảo dưỡng (giả sử). Mỗi tháng xe đi 1 500 km. Sau bảo dưỡng, mỗi tháng bớt được bao nhiêu lít xăng?', 'The table shows how much petrol a motorbike uses per 100 km, before and after a service (made-up data). It travels 1 500 km a month. How many litres of petrol does the service save each month?',
          [
            o('6 L', '6 L', 'Mỗi 100 km bớt 0,4 L. 1 500 km có 15 lần 100 km: 0,4 · 15 = 6.', 'Each 100 km saves 0.4 L. 1 500 km is 15 lots of 100 km: 0.4 · 15 = 6.'),
            o('0,4 L', '0.4 L', 'Đây là phần bớt được cho 100 km. Con tính cho cả tháng.', 'This is the saving for 100 km. Work it out for the whole month.'), // lỗi: chỉ tính 100 km
            o('31,5 L', '31.5 L', 'Đây là lượng xăng vẫn dùng sau bảo dưỡng. Đề hỏi phần bớt đi.', 'This is the petrol still used after the service. The question asks for the saving.'), // lỗi: tính lượng còn dùng
            o('60 L', '60 L', 'Con đếm lại: 1 500 km có bao nhiêu lần 100 km?', 'Count again: how many lots of 100 km are in 1 500 km?')], // lỗi: nhầm số lần 100 km
          'Máy móc được chăm sóc thì nhiên liệu cháy tốt hơn, vừa đỡ tốn vừa bớt khí thải.', 'A well-kept engine burns fuel better, which saves money and cuts exhaust gas.', FIG.service)
      ]
    },
    {
      id: 'hoa9-ot-ethylic-alcohol-acetic-acid', title: { vi: 'Hoá học 9 · Ethylic alcohol và acetic acid', en: 'Chemistry 9 · Ethanol and acetic acid' }, goal: GOAL,
      levels: [
        lv('c9-et-props', 'Tính chất của ethylic alcohol', 'Properties of ethanol'),
        lv('c9-et-uses', 'Điều chế và sử dụng ethylic alcohol', 'Making and using ethanol'),
        lv('c9-aa-props', 'Tính chất của acetic acid', 'Properties of acetic acid'),
        lv('c9-aa-uses', 'Giấm ăn và acetic acid', 'Vinegar and acetic acid')
      ],
      questions: [
        q('c9-et-props-de1', 'explain', 'c9-ethanol', 1,
          'Cô thử hai chất lỏng không màu P và Q rồi ghi bảng. P và Q có thể là hai chất nào?', 'A teacher tests two colourless liquids, P and Q, and fills in the table. What could P and Q be?',
          [
            o('P là ethylic alcohol, Q là dầu hoả', 'P is ethanol, Q is kerosene', 'Ethylic alcohol tan hết trong nước, nhóm –OH phản ứng với natri. Dầu hoả không có hai điều ấy.', 'Ethanol mixes fully with water and its –OH group reacts with sodium. Kerosene does neither.'),
            o('P là dầu hoả, Q là ethylic alcohol', 'P is kerosene, Q is ethanol', 'Phòng thí nghiệm cất natri trong dầu hoả. Con nghĩ xem vì sao làm vậy được.', 'Laboratories keep sodium under kerosene. Think why that works.'), // lỗi: đảo hai chất
            o('P là ethylic alcohol, Q là acetic acid', 'P is ethanol, Q is acetic acid', 'Giấm là acetic acid tan trong nước. Con so với dòng của Q.', 'Vinegar is acetic acid dissolved in water. Compare that with the row for Q.'), // lỗi: quên acetic acid tan trong nước
            o('P là nước cất, Q là ethylic alcohol', 'P is distilled water, Q is ethanol', 'Con nhớ lại chai cồn: cồn và nước có tách thành hai lớp không?', 'Think of a bottle of rubbing alcohol. Do the alcohol and water form two layers?')], // lỗi: tưởng cồn nổi trên nước
          '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂. Bọt khí là hydrogen. Natri phản ứng mạnh nên chỉ thầy cô làm trong phòng thí nghiệm.', '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂. The bubbles are hydrogen. Sodium reacts violently, so only teachers do this in the lab.', FIG.liquids),
        q('c9-et-props-de2', 'compute', 'c9-ethanol', 3,
          'Nhà máy cần 480 L cồn 70° để sát khuẩn, pha từ cồn 96° và nước. Phải dùng bao nhiêu lít cồn 96°?', 'A factory needs 480 L of 70° alcohol for disinfecting, made from 96° alcohol and water. How many litres of the 96° alcohol are used?',
          [
            o('350 L', '350 L', 'Cồn 70° cần 480 · 70 : 100 = 336 L ethylic alcohol. Lấy 336 · 100 : 96 = 350.', 'The 70° alcohol needs 480 · 70 ÷ 100 = 336 L of ethanol. Take 336 · 100 ÷ 96 = 350.'),
            o('336 L', '336 L', 'Đây là thể tích ethylic alcohol nguyên chất. Cồn 96° vẫn có một phần nước.', 'This is the volume of pure ethanol. The 96° alcohol still has some water in it.'), // lỗi: coi cồn 96° là nguyên chất
            o('130 L', '130 L', 'Cách này lấy 480 L trừ đi phần cồn 96°. Con đọc lại xem đề hỏi gì.', 'This takes the 96° alcohol away from 480 L. Read the question again.'), // lỗi: lấy phần còn lại
            o('454 L', '454 L', 'Cách này trừ hiệu hai độ cồn vào thể tích. Con tính lượng ethylic alcohol trước.', 'This subtracts the difference in degrees from the volume. Work out the ethanol first.')], // lỗi: trừ độ vào lít
          'Độ cồn là số mililit ethylic alcohol trong 100 mL dung dịch ở 20 °C. Khi thêm nước, lượng ethylic alcohol giữ nguyên.', 'The degree is the millilitres of ethanol in 100 mL of solution at 20 °C. Adding water does not change the amount of ethanol.'),
        q('c9-et-uses-de1', 'explain', 'c9-ethanol', 0,
          'Nhà máy làm cồn nhiên liệu từ sắn theo hai bước: tinh bột biến thành chất X, rồi men biến X thành ethylic alcohol và khí Y. X và Y là gì?', 'A factory makes fuel alcohol from cassava in two steps: starch turns into X, then yeast turns X into ethanol and a gas Y. What are X and Y?',
          [
            o('X là glucose, Y là carbon dioxide', 'X is glucose, Y is carbon dioxide', 'Tinh bột thuỷ phân thành glucose. Men biến glucose thành ethylic alcohol và CO₂.', 'Starch is hydrolysed to glucose. Yeast turns glucose into ethanol and CO₂.'),
            o('X là glucose, Y là khí hydrogen', 'X is glucose, Y is hydrogen', 'Khí hydrogen thoát ra khi có natri. Con nhớ lại khí làm bột bánh nở.', 'Hydrogen comes off when sodium is present. Think of the gas that makes dough rise.'), // lỗi: nhầm với phản ứng của Na
            o('X là ethylene, Y là carbon dioxide', 'X is ethylene, Y is carbon dioxide', 'Ethylene làm ra ethylic alcohol bằng cách cộng nước, không cần men. Con xem lại chất mà men ăn.', 'Ethylene makes ethanol by adding water, with no yeast. What does yeast feed on?'), // lỗi: nhầm hai cách điều chế
            o('X là acetic acid, Y là khí oxygen', 'X is acetic acid, Y is oxygen', 'Acetic acid sinh ra sau ethylic alcohol, khi làm giấm. Con xem lại thứ tự.', 'Acetic acid comes after ethanol, when making vinegar. Check the order.')], // lỗi: nhầm với lên men giấm
          'Bước lên men: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Cồn làm từ cây trồng có thể pha vào xăng để chạy xe.', 'The fermentation step: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Alcohol made from crops can be blended into petrol for cars.'),
        q('c9-et-uses-de2', 'find-error', 'c9-ethanol', 2,
          'Nhóm con làm áp phích về rượu bia. Dòng nào viết sai, phải bỏ đi?', 'Your group makes a poster about alcoholic drinks. Which line is wrong and must go?',
          [
            o('Uống một ít rượu bia thì vẫn lái xe an toàn', 'After just a little alcohol, driving is still safe', 'Chỉ một ít cũng làm phản xạ chậm đi. Đã uống thì không lái xe.', 'Even a little slows your reactions. Anyone who has drunk must not drive.'),
            o('Người chưa đủ 18 tuổi không được uống rượu bia', 'People under 18 must not drink alcohol', 'Đây là quy định của pháp luật nên giữ lại. Con tìm dòng làm người đọc chủ quan.', 'This is the law, so keep it. Look for the line that makes readers careless.'), // lỗi: không biết quy định tuổi
            o('Uống nhiều rượu bia có hại cho gan và dạ dày', 'Heavy drinking harms the liver and stomach', 'Điều này đúng nên giữ lại. Con đọc kĩ các dòng về lái xe.', 'This is true, so keep it. Read the line about driving carefully.'), // lỗi: không biết tác hại
            o('Rượu bia làm hại thần kinh, khiến phản xạ chậm', 'Alcohol harms the nerves and slows reactions', 'Điều này đúng. Con dùng nó để xét các dòng còn lại.', 'This is true. Use it to check the other lines.')], // lỗi: không nối phản xạ với lái xe
          'Cồn có ích khi làm nhiên liệu, dung môi, chất sát khuẩn. Còn uống rượu bia thì có hại, và trẻ em không được uống.', 'Alcohol is useful as a fuel, a solvent and a disinfectant. Drinking it is harmful, and children must not drink it.'),
        q('c9-aa-props-de1', 'explain', 'c9-acetic-acid', 3,
          'Cô có hai cốc cùng nồng độ 0,1 mol/L, một cốc HCl và một cốc acetic acid, rồi đo pH như hình. Kết luận nào đúng?', 'A teacher has two cups of the same concentration, 0.1 mol/L, one of HCl and one of acetic acid. The pH values are shown. Which conclusion is right?',
          [
            o('Cốc A là acetic acid, vì có ít H⁺ hơn', 'Cup A is acetic acid, because it has less H⁺', 'pH lớn hơn nghĩa là ít H⁺ hơn. Acid yếu chỉ có ít phân tử tách ra H⁺.', 'A higher pH means less H⁺. In a weak acid only a few molecules give off H⁺.'),
            o('Cốc A là HCl, vì số pH của nó lớn hơn', 'Cup A is HCl, because its pH number is bigger', 'pH càng lớn thì dung dịch càng acid hay càng ít acid?', 'Does a bigger pH mean more acidic or less acidic?'), // lỗi: pH lớn là acid mạnh
            o('Cốc B là acetic acid, vì đó là acid yếu hơn', 'Cup B is acetic acid, because it is the weaker acid', 'Acetic acid đúng là yếu hơn HCl. Con xem acid yếu thì pH cao hay thấp hơn.', 'Acetic acid is indeed weaker than HCl. Would a weaker acid have a higher or a lower pH?'), // lỗi: acid yếu có pH nhỏ
            o('Cốc A loãng hơn cốc B, vì có pH lớn hơn', 'Cup A is more dilute than cup B, because its pH is higher', 'Đề cho hai cốc cùng nồng độ. Con nghĩ tới số phân tử tách ra H⁺.', 'The two cups have the same concentration. Think about how many molecules give off H⁺.')], // lỗi: yếu là loãng
          'Mạnh hay yếu là do phần phân tử tách ra H⁺, không phải do đặc hay loãng. Vì cùng nồng độ nên mới so được bằng pH.', 'Strong or weak depends on the share of molecules that give off H⁺, not on concentration. The pH values can be compared because the concentrations are equal.', FIG.ph),
        q('c9-aa-props-de2', 'compute', 'c9-acetic-acid', 1,
          'Cô cho 4,8 g magnesium tan vừa hết trong dung dịch acetic acid: 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂. Đã dùng bao nhiêu mol acetic acid? (Mg = 24)', 'A teacher dissolves 4.8 g of magnesium in just enough acetic acid solution: 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂. How many moles of acetic acid are used? (Mg = 24)',
          [
            o('0,4 mol', '0.4 mol', 'Có 4,8 : 24 = 0,2 mol Mg, mỗi mol cần 2 mol acid: 0,2 · 2 = 0,4.', '4.8 ÷ 24 = 0.2 mol of Mg, and each mole needs 2 mol of acid: 0.2 · 2 = 0.4.'),
            o('0,2 mol', '0.2 mol', 'Đây là số mol Mg. Con xem hệ số trước CH₃COOH.', 'This is the moles of Mg. Look at the number in front of CH₃COOH.'), // lỗi: tỉ lệ 1 : 1
            o('0,1 mol', '0.1 mol', 'Cách này chia đôi số mol Mg. Con đọc lại: một Mg cần mấy phân tử acid?', 'This halves the moles of Mg. How many acid molecules does one Mg need?'), // lỗi: đảo tỉ lệ
            o('9,6 mol', '9.6 mol', 'Cách này nhân hệ số với số gam. Con đổi gam ra mol trước.', 'This multiplies the coefficient by grams. Change grams to moles first.')], // lỗi: dùng gam thay mol
          'Mg có hoá trị II nên cần hai nhóm CH₃COO. Vì vậy số mol acid gấp đôi số mol Mg.', 'Mg has valence II, so it needs two CH₃COO groups. That is why the moles of acid are twice the moles of Mg.'),
        q('c9-aa-uses-de1', 'what-if', 'c9-acetic-acid', 0,
          'Xưởng giấm thử ba lọ rượu loãng giống nhau, chỉ khác những điều ghi trong bảng. Muốn biết vi khuẩn giấm có cần cho việc này không, nên so hai lọ nào?', 'A vinegar workshop tests three identical jars of dilute alcohol that differ only as the table shows. To find out if vinegar bacteria are needed, which two jars should be compared?',
          [
            o('Lọ 1 và lọ 2', 'Jars 1 and 2', 'Hai lọ đều có không khí, chỉ khác ở vi khuẩn giấm.', 'Both jars have air and differ only in the bacteria.'),
            o('Lọ 1 và lọ 3', 'Jars 1 and 3', 'Hai lọ này đều có vi khuẩn. Cặp này cho biết vai trò của không khí.', 'Both of these have bacteria. This pair shows what air does.'), // lỗi: so cặp thử không khí
            o('Lọ 2 và lọ 3', 'Jars 2 and 3', 'Hai lọ này khác nhau tới hai điều, nên không biết điều nào gây ra kết quả.', 'These differ in two ways, so you cannot tell which one causes the result.'), // lỗi: đổi hai điều một lúc
            o('Chỉ cần xem lọ 1', 'Jar 1 alone is enough', 'Một lọ thì chưa có gì để so. Con tìm thêm một lọ chỉ khác một điều.', 'One jar gives nothing to compare with. Find another that differs in just one thing.')], // lỗi: không cần đối chứng
          'So sánh công bằng là chỉ đổi một điều. Phản ứng làm giấm cần cả vi khuẩn giấm lẫn oxygen: C₂H₅OH + O₂ → CH₃COOH + H₂O.', 'A fair test changes only one thing. Making vinegar needs both the bacteria and oxygen: C₂H₅OH + O₂ → CH₃COOH + H₂O.', FIG.jars),
        q('c9-aa-uses-de2', 'compute', 'c9-acetic-acid', 2,
          'Một chai chứa 250 g giấm ăn 4% về khối lượng. Trong chai có bao nhiêu gam acetic acid?', 'A bottle holds 250 g of vinegar that is 4% acetic acid by mass. How many grams of acetic acid are in the bottle?',
          [
            o('10 g', '10 g', 'Cứ 100 g giấm có 4 g acid: 250 · 4 : 100 = 10.', 'Every 100 g of vinegar has 4 g of acid: 250 · 4 ÷ 100 = 10.'),
            o('4 g', '4 g', 'Đây là lượng acid trong 100 g giấm. Chai này nặng hơn thế.', 'This is the acid in 100 g of vinegar. This bottle holds more.'), // lỗi: chép số phần trăm
            o('62,5 g', '62.5 g', 'Cách này lấy 250 chia cho 4. Con nhớ 4% là 4 phần trong 100 phần.', 'This divides 250 by 4. Remember that 4% means 4 parts out of 100.'), // lỗi: chia cho 4
            o('240 g', '240 g', 'Đây là phần không phải acid, chủ yếu là nước.', 'This is the part that is not acid, mostly water.')], // lỗi: tính phần nước
          'Giấm ăn là dung dịch acetic acid 2–5%. Acetic acid đặc thì làm bỏng da, nên không dùng thay giấm.', 'Vinegar is a 2–5% solution of acetic acid. Concentrated acetic acid burns skin, so it never replaces vinegar.')
      ]
    },
    {
      id: 'hoa9-ot-chat-dinh-duong', title: { vi: 'Hoá học 9 · Chất béo, đường, tinh bột và protein', en: 'Chemistry 9 · Fats, sugars, starch and proteins' }, goal: GOAL,
      levels: [
        lv('c9-ls-lipid', 'Lipid và chất béo', 'Lipids and fats'),
        lv('c9-ls-sugars', 'Glucose và saccharose', 'Glucose and sucrose'),
        lv('c9-sp-starch', 'Tinh bột và cellulose', 'Starch and cellulose'),
        lv('c9-sp-protein', 'Protein', 'Proteins'),
        lv('c9-fs-unit', 'Độ đạm của nước mắm', 'The nitrogen grade of fish sauce'),
        lv('c9-fs-mix', 'Pha nước mắm', 'Mixing fish sauce')
      ],
      questions: [
        q('c9-ls-lipid-de1', 'what-if', 'c9-lipid-sugars', 2,
          'Cô nhỏ dầu ăn vào ống 1 đựng nước và ống 2 đựng dầu hoả, lắc đều rồi để yên. Hai ống sẽ trông thế nào?', 'A teacher drops cooking oil into tube 1 of water and tube 2 of kerosene, shakes both and lets them stand. What will they look like?',
          [
            o('Ống 1 tách hai lớp, ống 2 chỉ một lớp', 'Tube 1 has two layers, tube 2 only one', 'Dầu ăn là chất béo, không tan trong nước nhưng tan trong dầu hoả.', 'Cooking oil is a fat. It does not dissolve in water but dissolves in kerosene.'),
            o('Ống 1 chỉ một lớp, ống 2 tách hai lớp', 'Tube 1 has only one layer, tube 2 has two', 'Con nhớ lại váng dầu trên mặt bát canh. Dầu có tan trong nước không?', 'Think of oil floating on soup. Does oil dissolve in water?'), // lỗi: đảo tính tan
            o('Cả hai ống đều tách thành hai lớp', 'Both tubes separate into two layers', 'Ống nước thì hợp lí. Con xem dầu ăn và dầu hoả có giống nhau ở tính tan không.', 'That fits the water tube. Think about how cooking oil behaves in kerosene.'), // lỗi: chất béo không tan trong gì cả
            o('Cả hai ống đều chỉ còn một lớp', 'Both tubes have only one layer', 'Lắc mạnh làm dầu tách thành giọt nhỏ. Để yên một lúc thì các giọt đi đâu?', 'Shaking breaks oil into droplets. Where do they go when it stands?')], // lỗi: lắc mạnh là tan
          'Lipid không tan trong nước, tan trong xăng, dầu hoả. Vì vậy rửa bát dính mỡ chỉ bằng nước lã thì khó sạch.', 'Lipids do not dissolve in water but dissolve in petrol and kerosene. That is why greasy dishes are hard to clean with water alone.'),
        q('c9-ls-lipid-de2', 'compute', 'c9-lipid-sugars', 0,
          'Xưởng xà phòng đun 890 kg chất béo với 120 kg NaOH, phản ứng vừa đủ, thu được xà phòng và 92 kg glycerol. Có bao nhiêu kilôgam xà phòng (tính riêng muối của acid béo)?', 'A soap factory heats 890 kg of fat with 120 kg of NaOH, which react completely, giving soap and 92 kg of glycerol. How many kilograms of soap form (fatty acid salts only)?',
          [
            o('918 kg', '918 kg', 'Bảo toàn khối lượng: 890 + 120 − 92 = 918.', 'Mass is conserved: 890 + 120 − 92 = 918.'),
            o('1 010 kg', '1 010 kg', 'Đây là tổng hai chất ban đầu. Sản phẩm còn có glycerol nữa.', 'This is the total of the two starting substances. The products also include glycerol.'), // lỗi: quên glycerol
            o('798 kg', '798 kg', 'Cách này quên khối lượng NaOH đã đi vào sản phẩm.', 'This leaves out the NaOH that went into the products.'), // lỗi: quên NaOH
            o('1 102 kg', '1 102 kg', 'Cách này cộng cả glycerol. Glycerol là sản phẩm nên con đổi lại phép tính.', 'This adds the glycerol too. Glycerol is a product, so change the operation.')], // lỗi: cộng glycerol
          'Chất béo + NaOH → muối của acid béo (xà phòng) + glycerol. Tổng khối lượng trước và sau phản ứng bằng nhau.', 'Fat + NaOH → fatty acid salts (soap) + glycerol. The total mass is the same before and after.'),
        q('c9-ls-sugars-de1', 'explain', 'c9-lipid-sugars', 3,
          'Ba ống X, Y, Z đựng dung dịch glucose, dung dịch saccharose và nước cất. Cô thử tráng bạc hai lần: lúc đầu, và sau khi đun với acid rồi trung hoà. Ghép thế nào là đúng?', 'Tubes X, Y and Z hold glucose solution, sucrose solution and distilled water. A teacher does the silver mirror test twice: at first, and after heating with acid and neutralising. Which match is right?',
          [
            o('X glucose, Y saccharose, Z nước cất', 'X glucose, Y sucrose, Z water', 'Glucose cho bạc ngay. Saccharose phải bị thuỷ phân ra glucose mới cho bạc.', 'Glucose gives silver at once. Sucrose must first be hydrolysed to glucose.'),
            o('X saccharose, Y glucose, Z nước cất', 'X sucrose, Y glucose, Z water', 'Con xem đường nào tráng bạc được mà không cần đun với acid.', 'Which sugar gives silver without being heated with acid?'), // lỗi: đảo hai đường
            o('X glucose, Y nước cất, Z saccharose', 'X glucose, Y water, Z sucrose', 'Đun nước cất với acid có sinh ra glucose không? Con xem lại ống Y.', 'Does heating water with acid make glucose? Look at tube Y again.'), // lỗi: quên thuỷ phân saccharose
            o('X nước cất, Y saccharose, Z glucose', 'X water, Y sucrose, Z glucose', 'Ống Z không có bạc ở cả hai lần. Glucose có như vậy không?', 'Tube Z gives no silver either time. Would glucose do that?')], // lỗi: đọc ngược kết quả
          'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆, cần acid và đun nóng. Một chất là glucose, chất kia là fructose.', 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆, with acid and heat. One product is glucose and the other is fructose.', FIG.silver),
        q('c9-ls-sugars-de2', 'compute', 'c9-lipid-sugars', 1,
          'Hình là nhãn của một lon nước ngọt (giả sử). Một người uống hết hai lon thì nạp bao nhiêu gam đường?', 'The picture shows the label of a soft drink can (made-up data). How many grams of sugar does someone take in by drinking two full cans?',
          [
            o('66 g', '66 g', 'Hai lon có 600 mL, tức 6 lần 100 mL: 6 · 11 = 66.', 'Two cans hold 600 mL, which is 6 lots of 100 mL: 6 · 11 = 66.'),
            o('33 g', '33 g', 'Đây là đường trong một lon. Con đọc lại số lon.', 'This is the sugar in one can. Read the number of cans again.'), // lỗi: chỉ tính một lon
            o('22 g', '22 g', 'Cách này coi mỗi lon có 11 g. Số 11 g ứng với bao nhiêu mililit?', 'This takes 11 g for each can. How many millilitres does the 11 g go with?'), // lỗi: 11 g cho cả lon
            o('11 g', '11 g', 'Con số này chỉ ứng với 100 mL. Con xem cả lon có bao nhiêu mililit.', 'This number is only for 100 mL. See how many millilitres the can holds.')], // lỗi: chép số trên nhãn
          'Nhãn thường ghi lượng đường trong 100 mL. Con nhân lên theo thể tích thật sự uống mới biết mình nạp bao nhiêu.', 'Labels often give the sugar in 100 mL. Multiply by the volume you really drink to know how much you take in.', FIG.can),
        q('c9-sp-starch-de1', 'real-world', 'c9-starch-protein', 1,
          'Xưởng dệt hồ sợi bông bằng tinh bột cho vải mới cứng cáp. Cô nhỏ dung dịch iodine lên hai mảnh vải bông như hình. Vì sao màu hai vết khác nhau?', 'A textile mill stiffens new cotton cloth with starch. A teacher puts a drop of iodine solution on two pieces of cotton, as shown. Why are the two spots different colours?',
          [
            o('Giặt nhiều lần đã làm trôi lớp hồ tinh bột', 'Washing has carried the starch away', 'Tinh bột làm iodine đổi màu. Hết hồ, chỉ còn cellulose thì iodine giữ màu cũ.', 'Starch makes iodine change colour. With only cellulose left, iodine keeps its own colour.'),
            o('Giặt nhiều lần đã làm mất hết cellulose', 'Washing has removed all the cellulose', 'Sợi bông chính là cellulose. Mất hết thì có còn mảnh vải không?', 'Cotton fibre is cellulose. If it were all gone, would there be any cloth?'), // lỗi: cellulose tan khi giặt
            o('Cellulose trong vải mới làm iodine đổi màu', 'Cellulose in the new cloth changes the iodine', 'Mảnh vải đã giặt cũng là cellulose. Màu iodine ở đó có đổi không?', 'The washed cloth is cellulose too. Did the iodine change there?'), // lỗi: cellulose tác dụng với iodine
            o('Vải đã giặt có nhiều tinh bột hơn vải mới', 'Washed cloth has more starch than new cloth', 'Con nhớ lại: tinh bột gặp iodine thì ra màu gì?', 'Remember: what colour does starch turn with iodine?')], // lỗi: đọc ngược phép thử
          'Iodine dùng để nhận ra tinh bột. Cellulose cũng ghép từ glucose, nhưng mạch thẳng nên không cho màu ấy.', 'Iodine is used to spot starch. Cellulose is also built from glucose, but its chains are straight, so it does not give that colour.', FIG.cloth),
        q('c9-sp-starch-de2', 'compute', 'c9-starch-protein', 3,
          'Giả sử sắn tươi chứa 20% tinh bột. Nhà máy thuỷ phân hết tinh bột trong 810 kg sắn: (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆. Thu được bao nhiêu kilôgam glucose? (C = 12, H = 1, O = 16)', 'Suppose fresh cassava is 20% starch. A factory hydrolyses all the starch in 810 kg of cassava: (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆. How many kilograms of glucose form? (C = 12, H = 1, O = 16)',
          [
            o('180 kg', '180 kg', 'Có 810 · 20% = 162 kg tinh bột. Cứ 162 kg tinh bột cho 180 kg glucose.', 'There are 810 · 20% = 162 kg of starch. Every 162 kg of starch gives 180 kg of glucose.'),
            o('162 kg', '162 kg', 'Đây là khối lượng tinh bột. Khi thuỷ phân, nước có đi vào sản phẩm không?', 'This is the mass of starch. Does water go into the product during hydrolysis?'), // lỗi: quên nước
            o('900 kg', '900 kg', 'Cách này coi cả củ sắn là tinh bột. Con dùng số 20% trước.', 'This treats all the cassava as starch. Use the 20% first.'), // lỗi: bỏ phần trăm
            o('144 kg', '144 kg', 'Cách này bớt nước đi. Con xem nước nằm ở vế nào của phương trình.', 'This takes water away. Which side of the equation is water on?')], // lỗi: trừ nước thay vì cộng
          'Mỗi mắt xích 162 amu nhận thêm một H₂O 18 amu thành glucose 180 amu. Vì vậy glucose nặng hơn tinh bột ban đầu.', 'Each 162 amu unit takes in one H₂O of 18 amu to become glucose, 180 amu. So the glucose is heavier than the starting starch.'),
        q('c9-sp-protein-de1', 'explain', 'c9-starch-protein', 0,
          'Cô có ba ống protein giống nhau. Một ống chỉ đun nóng cho đông tụ, hai ống kia có thêm enzyme cắt protein. Dựa vào bảng, ống nào chỉ đông tụ?', 'A teacher has three identical tubes of protein. One was only heated until it coagulated. The other two had a protein-cutting enzyme added. Going by the table, which tube only coagulated?',
          [
            o('Ống A, vì các chuỗi còn nguyên', 'Tube A, because the chains are whole', 'Đông tụ làm chuỗi bung ra rồi rối vào nhau, không cắt liên kết peptide.', 'Coagulation unfolds and tangles the chains without cutting the peptide bonds.'),
            o('Ống B, vì chuỗi bị cắt một phần', 'Tube B, because the chains are partly cut', 'Chuỗi bị cắt là dấu hiệu của thuỷ phân. Ống chỉ đun nóng không có enzyme.', 'Cut chains are a sign of hydrolysis. The heated tube had no enzyme.'), // lỗi: đông tụ là cắt một phần
            o('Ống C, vì nóng làm đứt hết liên kết', 'Tube C, because heat broke all the bonds', 'Trứng luộc đông lại chứ không thành nước amino acid. Con xem lại điều gì xảy ra với chuỗi.', 'A boiled egg sets; it does not turn into an amino acid solution. What happens to the chains?'), // lỗi: đông tụ là thuỷ phân hết
            o('Cả ba ống, vì protein nào cũng như nhau', 'All three, because all proteins act alike', 'Ba ống có phần liên kết còn lại rất khác nhau. Con so từng dòng.', 'The share of bonds left is very different in the three tubes. Compare the rows.')], // lỗi: không đọc bảng
          'Đông tụ làm protein mất hình dạng, còn thuỷ phân cắt chuỗi. Cắt hết liên kết peptide thì chỉ còn các amino acid.', 'Coagulation makes protein lose its shape, while hydrolysis cuts the chain. When every peptide bond is cut, only amino acids remain.', FIG.bonds),
        q('c9-sp-protein-de2', 'compute', 'c9-starch-protein', 2,
          'Mỗi hình trong chuỗi là một amino acid. Giả sử một enzyme chỉ cắt liên kết ngay sau hình tròn, tính theo chiều mũi tên. Khi cắt xong thì có bao nhiêu mảnh?', 'Each shape in the chain is an amino acid. Suppose an enzyme cuts only the bond right after a circle, following the arrow. How many pieces are there once it has finished?',
          [
            o('4 mảnh', '4 pieces', 'Có 3 hình tròn, sau mỗi hình đều còn liên kết nên có 3 vết cắt, thành 4 mảnh.', 'There are 3 circles, each followed by a bond, so 3 cuts make 4 pieces.'),
            o('3 mảnh', '3 pieces', 'Đây là số vết cắt. Con thử cắt một sợi dây một lần xem được mấy đoạn.', 'This is the number of cuts. Cut a string once and see how many parts you get.'), // lỗi: số vết cắt là số mảnh
            o('10 mảnh', '10 pieces', 'Đây là khi mọi liên kết đều bị cắt. Enzyme này chỉ cắt ở một số chỗ.', 'This is when every bond is cut. This enzyme cuts only in some places.'), // lỗi: thuỷ phân hoàn toàn
            o('6 mảnh', '6 pieces', 'Cách này cắt cả trước lẫn sau hình tròn. Con xem lại điều kiện của enzyme.', 'This cuts both before and after the circles. Check the rule for the enzyme.')], // lỗi: cắt cả hai bên
          'Enzyme giúp nước cắt liên kết peptide. Thật ra nhiều enzyme tiêu hoá cũng chỉ cắt ở những chỗ nhất định, nên cần nhiều loại cùng làm.', 'Enzymes help water cut peptide bonds. Many real digestive enzymes also cut only at certain places, so several kinds work together.', FIG.chain),
        q('c9-fs-unit-de1', 'explain', 'c9-fish-sauce-grade', 1,
          'Hai chai nước mắm A và B có nhãn như hình. Chai nào có độ đạm cao hơn, và chai nào chứa nhiều gam nitrogen hơn?', 'Two bottles of fish sauce, A and B, are labelled as shown. Which has the higher grade, and which holds more grams of nitrogen?',
          [
            o('Độ đạm cao hơn: A, nhiều nitrogen hơn: B', 'Higher grade: A, more nitrogen: B', 'A có 40 · 0,25 = 10 g. B có 25 · 0,5 = 12,5 g.', 'A has 40 · 0.25 = 10 g. B has 25 · 0.5 = 12.5 g.'),
            o('Độ đạm cao hơn: B, nhiều nitrogen hơn: A', 'Higher grade: B, more nitrogen: A', 'Độ đạm là số ghi trước °N. Con đọc lại hai nhãn.', 'The grade is the number before °N. Read the two labels again.'), // lỗi: nhầm độ đạm với lượng
            o('Chai A hơn chai B ở cả hai điều', 'A beats B on both counts', 'Con tính số gam nitrogen: độ đạm nhân với số lít trong từng chai.', 'Work out the grams of nitrogen: grade times litres in each bottle.'), // lỗi: độ đạm cao là nhiều gam
            o('Chai B hơn chai A ở cả hai điều', 'B beats A on both counts', 'Chai to hơn thì chứa nhiều hơn, còn độ đạm có tuỳ vào cỡ chai không?', 'A bigger bottle holds more, but does the grade depend on its size?')], // lỗi: chai to là độ đạm cao
          'Độ đạm cho biết số gam nitrogen trong 1 L. Muốn biết cả chai có bao nhiêu, con phải nhân với thể tích.', 'The grade gives the grams of nitrogen in 1 L. To find how much a whole bottle holds, multiply by its volume.', FIG.bottles),
        q('c9-fs-unit-de2', 'compute', 'c9-fish-sauce-grade', 3,
          'Phòng kiểm nghiệm đo được 14 g nitrogen trong 400 mL nước mắm. Loại này có độ đạm là bao nhiêu?', 'A laboratory measures 14 g of nitrogen in 400 mL of fish sauce. What is its grade?',
          [
            o('35°N', '35°N', 'Đổi 400 mL = 0,4 L rồi lấy 14 : 0,4 = 35.', 'Change 400 mL to 0.4 L, then 14 ÷ 0.4 = 35.'),
            o('14°N', '14°N', 'Đây là số gam trong 400 mL. Độ đạm tính cho 1 L.', 'This is the grams in 400 mL. The grade is for 1 L.'), // lỗi: không quy về 1 L
            o('5,6°N', '5.6°N', 'Cách này nhân 14 với 0,4. Một lít phải có nhiều hay ít nitrogen hơn 400 mL?', 'This multiplies 14 by 0.4. Should a litre hold more or less nitrogen than 400 mL?'), // lỗi: nhân thay vì chia
            o('56°N', '56°N', 'Cách này nhân 14 với 4. Con xem 1 L gấp 400 mL mấy lần.', 'This multiplies 14 by 4. How many times 400 mL is 1 L?')], // lỗi: nhân với 4
          'Độ đạm là số gam nitrogen có trong 1 L nước mắm. Con đổi mililit ra lít trước khi chia.', 'The grade is the grams of nitrogen in 1 L of fish sauce. Change millilitres to litres before dividing.'),
        q('c9-fs-mix-de1', 'find-error', 'c9-fish-sauce-grade', 2,
          'Chi trộn 300 mL nước mắm 12°N với 100 mL nước mắm 36°N rồi tính độ đạm chung như trong bảng. Dòng nào sai?', 'Chi mixes 300 mL of 12°N fish sauce with 100 mL of 36°N and works out the final grade in the table. Which row is wrong?',
          [
            o('Dòng 4', 'Row 4', 'Chi lấy trung bình cộng của 12 và 36. Phải lấy tổng nitrogen chia cho tổng thể tích.', 'Chi took the average of 12 and 36. The total nitrogen must be divided by the total volume.'),
            o('Dòng 1', 'Row 1', 'Con tính lại: 12 g trong 1 L thì 0,3 L có bao nhiêu gam?', 'Try it: with 12 g in 1 L, how many grams are in 0.3 L?'), // lỗi: không kiểm phép nhân
            o('Dòng 2', 'Row 2', 'Con tính lại: 36 g trong 1 L thì 0,1 L có bao nhiêu gam? Hai kết quả có thể trùng nhau.', 'Try it: with 36 g in 1 L, how many grams are in 0.1 L? Two results can be the same.'), // lỗi: thấy trùng số là sai
            o('Dòng 3', 'Row 3', 'Con cộng hai thể tích rồi đổi ra lít để kiểm lại.', 'Add the two volumes and change to litres to check.')], // lỗi: đổi đơn vị nhầm
          'Tổng nitrogen là 7,2 g trong 0,4 L, nên độ đạm chung là 18°N. Chỉ khi hai thể tích bằng nhau mới lấy trung bình cộng.', 'The total is 7.2 g of nitrogen in 0.4 L, so the final grade is 18°N. You may average the grades only when the volumes are equal.', FIG.mixing),
        q('c9-fs-mix-de2', 'compute', 'c9-fish-sauce-grade', 0,
          'Xưởng cần 800 mL nước mắm mẫu 23°N, pha từ loại 32°N và loại 12°N. Phải lấy bao nhiêu mililit loại 32°N?', 'A factory needs an 800 mL sample of 23°N fish sauce, mixed from 32°N and 12°N. How many millilitres of the 32°N are needed?',
          [
            o('440 mL', '440 mL', 'Toàn loại 12°N có 9,6 g, cần 18,4 g, thiếu 8,8 g. Mỗi lít thay vào thêm 20 g: 8,8 : 20 = 0,44 L.', 'All 12°N would give 9.6 g; 18.4 g is needed, so 8.8 g is missing. Each litre swapped in adds 20 g: 8.8 ÷ 20 = 0.44 L.'),
            o('360 mL', '360 mL', 'Đây là phần của loại 12°N. Con tính độ đạm của cách trộn này để kiểm lại.', 'This is the share of the 12°N sauce. Test what grade this mix would give.'), // lỗi: đảo hai phần
            o('400 mL', '400 mL', 'Cách này lấy mỗi loại một nửa. Khi ấy độ đạm là 22°N, con chỉnh thêm một chút.', 'This takes half of each. That gives 22°N, so adjust a little.'), // lỗi: chia đôi
            o('575 mL', '575 mL', 'Cách này coi loại kia là nước lã. Loại 12°N cũng góp nitrogen.', 'This treats the other one as plain water. The 12°N sauce adds nitrogen too.')], // lỗi: quên nitrogen của loại nhạt
          'Tổng nitrogen của hai loại phải bằng nitrogen trong nước mắm cần pha. Con có thể đặt x lít loại đậm rồi lập phương trình.', 'The nitrogen from the two sauces must add up to the nitrogen in the final sauce. You can call the strong sauce x litres and write an equation.')
      ]
    },
    {
      id: 'hoa9-ot-polymer-trai-dat', title: { vi: 'Hoá học 9 · Polymer và tài nguyên Trái Đất', en: 'Chemistry 9 · Polymers and Earth’s resources' }, goal: GOAL,
      levels: [
        lv('c9-po-what', 'Monomer và polymer', 'Monomers and polymers'),
        lv('c9-po-use', 'Dùng đồ nhựa', 'Using plastics'),
        lv('c9-er-crust', 'Khai thác đá vôi', 'Using limestone'),
        lv('c9-er-carbon', 'Chu trình carbon và tái chế', 'The carbon cycle and recycling')
      ],
      questions: [
        q('c9-po-what-de1', 'explain', 'c9-polymers', 1,
          'Hình là một đoạn mạch polystyrene, nhựa làm hộp xốp. Monomer nào ghép lại thành mạch này?', 'The picture shows a piece of a polystyrene chain, the plastic in foam boxes. Which monomer joins up to make it?',
          [
            o('CH₂=CH–C₆H₅', 'CH₂=CH–C₆H₅', 'Mắt xích là –CH₂–CH(C₆H₅)–. Trước khi ghép, hai C ấy nối đôi với nhau.', 'The repeating unit is –CH₂–CH(C₆H₅)–. Before joining, those two C atoms share a double bond.'),
            o('CH₃–CH₂–C₆H₅', 'CH₃–CH₂–C₆H₅', 'Chất này đủ C và nhóm bên. Con tìm xem chỗ nào mở ra để nối được với phân tử bên cạnh.', 'This has the right C atoms and side group. Where could it open up to join its neighbour?'), // lỗi: monomer không có nối đôi
            o('CH₂=CH–CH₃', 'CH₂=CH–CH₃', 'Con xem nhóm treo bên mạch chính là nhóm nào.', 'Look at which group hangs from the main chain.'), // lỗi: nhầm với propylene
            o('CH₂=CH₂', 'CH₂=CH₂', 'Monomer này cho mạch chỉ có H ở hai bên. Con so với hình.', 'This monomer gives a chain with only H on the sides. Compare it with the picture.')], // lỗi: nhựa nào cũng từ ethylene
          'Khi trùng hợp, nối đôi mở ra để các phân tử nối tay nhau. Nhóm bên cạnh không đổi, vẫn treo ngoài mạch chính.', 'In polymerisation the double bonds open so the molecules can join hands. The side group does not change and still hangs off the main chain.', FIG.ps),
        q('c9-po-what-de2', 'compute', 'c9-polymers', 3,
          'Một mạch PP gồm 1 500 mắt xích –CH₂–CH(CH₃)–. Mạch này nặng bao nhiêu amu? (C = 12, H = 1)', 'A PP chain has 1 500 repeating units –CH₂–CH(CH₃)–. How heavy is it in amu? (C = 12, H = 1)',
          [
            o('63 000 amu', '63 000 amu', 'Mỗi mắt xích là C₃H₆, nặng 42 amu: 42 · 1 500 = 63 000.', 'Each unit is C₃H₆, 42 amu: 42 · 1 500 = 63 000.'),
            o('42 000 amu', '42 000 amu', 'Cách này lấy mắt xích 28 amu, tức là bỏ sót nhóm treo bên mạch.', 'This uses a unit of 28 amu, which leaves out the group on the side.'), // lỗi: dùng mắt xích PE
            o('40 500 amu', '40 500 amu', 'Cách này chỉ đếm hai C trên mạch chính và ba H. Con đếm lại mọi nguyên tử trong mắt xích.', 'This counts only the two main-chain C atoms and three H. Count every atom in the unit.'), // lỗi: bỏ nhóm CH₃
            o('64 500 amu', '64 500 amu', 'Cách này tính thừa một H ở mỗi mắt xích. C giữa mang nhóm CH₃ thì còn mấy H?', 'This counts one H too many in each unit. How many H does the C with the CH₃ group hold?')], // lỗi: đếm thừa H
          'Khối lượng mạch bằng khối lượng một mắt xích nhân với số mắt xích n. Con phải đếm cả nhóm treo bên mạch.', 'The mass of a chain is the mass of one unit times the number of units, n. Remember to count the side group.'),
        q('c9-po-use-de1', 'find-error', 'c9-polymers', 0,
          'Lớp con xếp bốn việc vào các chữ R để bớt rác nhựa. Việc nào bị xếp nhầm?', 'Your class sorts four actions under the R words to cut plastic waste. Which one is in the wrong place?',
          [
            o('Kéo chai cũ thành sợi dệt áo: Reduce', 'Spinning old bottles into clothing fibre: Reduce', 'Làm vật liệu cũ thành vật liệu mới là Recycle, tái chế.', 'Turning old material into new material is Recycle.'),
            o('Không lấy ống hút khi mua nước: Refuse', 'Saying no to a straw with a drink: Refuse', 'Con nhớ nghĩa của Refuse là từ chối. Việc này khớp không?', 'Refuse means saying no. Does this action fit?'), // lỗi: không rõ Refuse
            o('Rửa hộp kem để đựng bút: Reuse', 'Washing an ice cream tub to hold pens: Reuse', 'Cái hộp vẫn là cái hộp, chỉ được dùng thêm lần nữa. Con xem chữ R nào nói điều đó.', 'The tub stays a tub and is used once more. Which R says that?'), // lỗi: nhầm Reuse với Recycle
            o('Mua gói to thay cho nhiều gói nhỏ: Reduce', 'Buying one big pack, not many small ones: Reduce', 'Làm vậy thì lượng vỏ nhựa tăng hay giảm? Con so với nghĩa của chữ Reduce.', 'Does this raise or lower the amount of wrapping? Compare with what Reduce means.')], // lỗi: không rõ Reduce
          'Reduce là dùng ít đi, Reuse là dùng lại đồ cũ, Recycle là biến đồ cũ thành vật liệu mới. Refuse và Reduce giúp bớt rác ngay từ đầu.', 'Reduce means using less, Reuse means using the item again, and Recycle means making new material from it. Refuse and Reduce cut waste from the start.'),
        q('c9-po-use-de2', 'real-world', 'c9-polymers', 2,
          'Nhà con định đựng canh nóng trong một hộp nhựa không rõ loại. Cần biết thêm điều gì nhất trước khi dùng?', 'Your family wants to put hot soup in a plastic box of unknown type. What is the most important thing to find out first?',
          [
            o('Hộp chịu được nóng bao nhiêu độ', 'How hot the box can safely get', 'Mỗi loại nhựa chịu nóng khác nhau. Con xem kí hiệu và nhiệt độ ghi trên hộp.', 'Different plastics stand different heat. Look for the symbol and temperature on the box.'),
            o('Hộp đựng được bao nhiêu mililit', 'How many millilitres the box holds', 'Điều này cho biết có đủ chỗ không. Con nghĩ tới lúc canh đang nóng.', 'This tells you if there is room. Think about the soup being hot.'), // lỗi: quan tâm sức chứa
            o('Hộp có màu trong hay màu đục', 'Whether the box is clear or cloudy', 'Nhựa cùng màu có thể thuộc nhiều loại khác nhau. Con tìm thông tin chắc chắn hơn.', 'Plastics of the same colour can be different types. Look for surer information.'), // lỗi: nhìn màu đoán loại
            o('Hộp dày hay mỏng, nặng hay nhẹ', 'Whether the box is thick or thin, heavy or light', 'Hộp dày chưa chắc đã hợp với đồ nóng. Con tìm thông tin do nơi sản xuất ghi.', 'A thick box is not always fit for hot food. Look for what the maker has printed.')], // lỗi: dày là chịu nóng
          'Nếu hộp không ghi rõ dùng được với đồ nóng thì nhà con nên chọn hộp thuỷ tinh, sứ hoặc inox.', 'If the box does not say it is fit for hot food, choose glass, china or stainless steel instead.'),
        q('c9-er-crust-de1', 'explain', 'c9-earth-resources', 3,
          'Hai bột trắng A và B, một là đá vôi nghiền, một là vôi sống. Thầy đeo kính và găng, thêm ít nước vào từng cốc rồi đo nhiệt độ (số giả sử). Kết luận nào đúng?', 'Of two white powders, A and B, one is ground limestone and the other is quicklime. Wearing goggles and gloves, a teacher adds a little water to each and measures the temperature (made-up numbers). Which conclusion is right?',
          [
            o('A là vôi sống, vì nó phản ứng với nước và toả nhiệt', 'A is quicklime, because it reacts with water and gives out heat', 'CaO gặp nước thành Ca(OH)₂ và toả nhiều nhiệt. CaCO₃ thì hầu như không tan.', 'CaO turns to Ca(OH)₂ with water and gives out a lot of heat. CaCO₃ hardly dissolves.'),
            o('A là đá vôi, vì đá vôi gặp nước thì nóng lên', 'A is limestone, because limestone heats up in water', 'Núi đá vôi gặp mưa hằng năm. Đá có nóng lên không?', 'Limestone hills get rain every year. Does the rock heat up?'), // lỗi: đảo hai chất
            o('B là vôi sống, vì vôi sống không phản ứng với nước', 'B is quicklime, because quicklime does not react with water', 'Con nhớ lại vì sao thợ tôi vôi phải đứng xa hố vôi.', 'Remember why workers stand back from a lime pit.'), // lỗi: quên phản ứng tôi vôi
            o('A và B là một chất, vì cả hai đều là bột trắng', 'A and B are the same, because both are white powders', 'Màu giống nhau chưa đủ. Con so hai cặp cột trên biểu đồ.', 'The same colour is not enough. Compare the two pairs of bars.')], // lỗi: dựa vào màu
          'CaO + H₂O → Ca(OH)₂. Vôi sống gặp nước rất nóng và có thể bắn ra gây bỏng, nên con không tự làm thử.', 'CaO + H₂O → Ca(OH)₂. Quicklime gets very hot with water and can spit and burn, so never try this yourself.', FIG.powders),
        q('c9-er-crust-de2', 'compute', 'c9-earth-resources', 1,
          'Xưởng tôi 112 kg vôi sống với nước vừa đủ: CaO + H₂O → Ca(OH)₂. Thu được bao nhiêu kilôgam Ca(OH)₂? (Ca = 40, O = 16, H = 1)', 'A factory slakes 112 kg of quicklime with just enough water: CaO + H₂O → Ca(OH)₂. How many kilograms of Ca(OH)₂ form? (Ca = 40, O = 16, H = 1)',
          [
            o('148 kg', '148 kg', 'Cứ 56 kg CaO cho 74 kg Ca(OH)₂: 112 · 74 : 56 = 148.', 'Every 56 kg of CaO gives 74 kg of Ca(OH)₂: 112 · 74 ÷ 56 = 148.'),
            o('112 kg', '112 kg', 'Đây là khối lượng CaO. Nước cũng đi vào sản phẩm.', 'This is the mass of CaO. The water goes into the product too.'), // lỗi: quên nước
            o('130 kg', '130 kg', 'Cách này chỉ cộng 18 kg nước. Lượng CaO ở đây ứng với mấy phần 56 kg?', 'This adds only 18 kg of water. How many lots of 56 kg of CaO are there?'), // lỗi: chỉ một phần nước
            o('74 kg', '74 kg', 'Số này ứng với 56 kg CaO. Con xem 112 kg gấp mấy lần.', 'This goes with 56 kg of CaO. How many times bigger is 112 kg?')], // lỗi: chỉ tính một mol
          'Vôi tôi gồm cả CaO và nước đã phản ứng, nên nặng hơn vôi sống ban đầu.', 'Slaked lime is made of the CaO and the water that reacted, so it is heavier than the quicklime.'),
        q('c9-er-carbon-de1', 'explain', 'c9-earth-resources', 2,
          'Đồ thị cho biết lượng CO₂ trong một nhà kính trồng rau đóng kín suốt một ngày (giả sử). Vì sao từ 6 giờ đến 18 giờ lượng CO₂ giảm?', 'The graph shows the CO₂ in a closed greenhouse of vegetables over a day (made-up data). Why does it fall between hour 6 and hour 18?',
          [
            o('Cây quang hợp lấy CO₂ nhanh hơn thải ra', 'Plants take in CO₂ by photosynthesis faster than they release it', 'Có ánh sáng thì cây quang hợp mạnh, lấy CO₂ từ không khí.', 'In the light plants photosynthesise strongly and take CO₂ from the air.'),
            o('Ban ngày cây ngừng hô hấp nên hết CO₂', 'Plants stop respiring by day, so the CO₂ runs out', 'Cây hô hấp cả ngày lẫn đêm. Con tìm quá trình lấy CO₂ vào.', 'Plants respire day and night. Look for the process that takes CO₂ in.'), // lỗi: cây chỉ hô hấp ban đêm
            o('Ban ngày cây hô hấp mạnh, lấy bớt CO₂', 'Plants respire more by day and take in CO₂', 'Hô hấp lấy vào khí nào và thải ra khí nào? Con xem lại.', 'Which gas does respiration take in, and which does it give out?'), // lỗi: hô hấp lấy CO₂
            o('Nắng nóng làm CO₂ phân huỷ hết thành carbon', 'The hot sun breaks all the CO₂ down into carbon', 'Nắng không làm CO₂ tự phân huỷ. Con xem trong nhà kính có gì dùng CO₂.', 'Sunshine does not break CO₂ down by itself. What in the greenhouse uses CO₂?')], // lỗi: CO₂ tự mất
          'Quang hợp lấy CO₂ ra khỏi không khí, hô hấp trả CO₂ lại. Ban đêm không có ánh sáng, chỉ còn hô hấp nên CO₂ tăng lên.', 'Photosynthesis takes CO₂ out of the air and respiration gives it back. At night there is no light, only respiration, so CO₂ rises.', FIG.greenhouse),
        q('c9-er-carbon-de2', 'compute', 'c9-earth-resources', 0,
          'Giả sử làm 1 kg nhôm từ quặng tốn 200 MJ, còn nấu lại lon cũ chỉ tốn 5% số đó. Tái chế 30 kg lon nhôm thì tiết kiệm được bao nhiêu megajun?', 'Suppose making 1 kg of aluminium from ore takes 200 MJ, and remelting old cans takes only 5% of that. How many megajoules does recycling 30 kg of cans save?',
          [
            o('5 700 MJ', '5 700 MJ', 'Mỗi kilôgam bớt 200 − 10 = 190 MJ: 190 · 30 = 5 700.', 'Each kilogram saves 200 − 10 = 190 MJ: 190 · 30 = 5 700.'),
            o('300 MJ', '300 MJ', 'Đây là năng lượng để nấu lại 30 kg lon. Đề hỏi phần tiết kiệm.', 'This is the energy to remelt 30 kg of cans. The question asks for the saving.'), // lỗi: lấy phần đã tốn
            o('6 000 MJ', '6 000 MJ', 'Cách này coi nấu lại lon không tốn năng lượng nào.', 'This assumes remelting cans takes no energy at all.'), // lỗi: quên 5%
            o('190 MJ', '190 MJ', 'Đây là phần bớt được cho 1 kg. Con tính tiếp cho cả số lon.', 'This is the saving for 1 kg. Go on to the full amount of cans.')], // lỗi: chỉ tính 1 kg
          'Tái chế nhôm vừa đỡ tốn năng lượng vừa đỡ phải đào quặng. Con thu gom lon sạch để riêng là đã góp phần rồi.', 'Recycling aluminium saves energy and means digging up less ore. Collecting clean cans separately already helps.')
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { hoahoc9: KL.hoa9OnTapDrills };
})(typeof window === 'undefined' ? globalThis : window);
