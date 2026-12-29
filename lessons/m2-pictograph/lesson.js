/* [Gemini] m2-pictograph · Kiểm đếm và biểu đồ tranh (grade 2, Toán 2).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), mạch Một số yếu tố Thống kê và Xác suất lớp 2.
 * Tên bài, số bài và thuật ngữ chi tiết chưa đối chiếu với sách giáo khoa Toán 2 (Kết nối tri thức với cuộc sống).
 * Học sinh 7–8 tuổi mới đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 3 thẻ đáp án có hình.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', SLATE = '#475569';

  function q(vi, en, sayVi) { return sayVi ? { vi: vi, en: en, say: { vi: sayVi } } : { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function badge(vi, en, stroke) {
    return pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + (stroke || '#64748b') + '" stroke-width="3"/>' +
      T(80, 74, vi, en || vi, { size: 40, weight: 800, fill: INK }));
  }

  // phóng to hình quanh tâm (cx, cy)
  function big(inner, k, cx, cy) {
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + k + ') translate(' + -cx + ' ' + -cy + ')">' + inner + '</g>';
  }

  /* ---------- Small recognisable SVG icon builders (all wrapped in <g class="obj-...">) ---------- */
  function mango(cx, cy) {
    return '<g class="obj-mango">' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="12" ry="9" transform="rotate(-20 ' + cx + ' ' + (cy + 2) + ')" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>' +
      '<path d="M' + (cx + 6) + ',' + (cy - 7) + ' Q' + (cx + 13) + ',' + (cy - 12) + ' ' + (cx + 12) + ',' + (cy - 4) + '" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>' +
      '</g>';
  }
  function guava(cx, cy) {
    return '<g class="obj-guava">' +
      '<circle cx="' + cx + '" cy="' + (cy + 2) + '" r="10" fill="#4ade80" stroke="#15803d" stroke-width="2"/>' +
      '<line x1="' + cx + '" y1="' + (cy - 8) + '" x2="' + (cx + 2) + '" y2="' + (cy - 13) + '" stroke="#78350f" stroke-width="2"/>' +
      '</g>';
  }
  function melon(cx, cy) {
    return '<g class="obj-melon">' +
      '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="10" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
      '<path d="M' + (cx - 4) + ',' + (cy - 8) + ' Q' + (cx - 6) + ',' + (cy + 1) + ' ' + (cx - 4) + ',' + (cy + 10) + '" fill="none" stroke="#86efac" stroke-width="1.8"/>' +
      '<path d="M' + (cx + 4) + ',' + (cy - 8) + ' Q' + (cx + 6) + ',' + (cy + 1) + ' ' + (cx + 4) + ',' + (cy + 10) + '" fill="none" stroke="#86efac" stroke-width="1.8"/>' +
      '</g>';
  }
  function star(cx, cy) {
    return '<g class="obj-star">' +
      '<polygon points="' + cx + ',' + (cy - 11) + ' ' + (cx + 3) + ',' + (cy - 3) + ' ' + (cx + 11) + ',' + (cy - 3) + ' ' + (cx + 5) + ',' + (cy + 2) + ' ' + (cx + 7) + ',' + (cy + 10) + ' ' + cx + ',' + (cy + 5) + ' ' + (cx - 7) + ',' + (cy + 10) + ' ' + (cx - 5) + ',' + (cy + 2) + ' ' + (cx - 11) + ',' + (cy - 3) + ' ' + (cx - 3) + ',' + (cy - 3) + '" fill="#facc15" stroke="#a16207" stroke-width="1.8"/>' +
      '</g>';
  }
  function cup(cx, cy, fill, stroke) {
    return '<g class="obj-cup">' +
      '<polygon points="' + (cx - 9) + ',' + (cy - 9) + ' ' + (cx + 9) + ',' + (cy - 9) + ' ' + (cx + 6) + ',' + (cy + 10) + ' ' + (cx - 6) + ',' + (cy + 10) + '" fill="' + (fill || '#fb923c') + '" stroke="' + (stroke || '#9a3412') + '" stroke-width="2"/>' +
      '<line x1="' + (cx + 2) + '" y1="' + (cy - 9) + '" x2="' + (cx + 5) + '" y2="' + (cy - 15) + '" stroke="#475569" stroke-width="2"/>' +
      '</g>';
  }
  function shoe(cx, cy, fill, stroke) {
    return '<g class="obj-shoe">' +
      '<rect x="' + (cx - 11) + '" y="' + (cy - 3) + '" width="22" height="10" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<path d="M' + (cx - 6) + ',' + (cy - 3) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx + 6) + ',' + (cy - 3) + '" fill="none" stroke="' + stroke + '" stroke-width="2.5"/>' +
      '</g>';
  }
  function cake(cx, cy) {
    return '<g class="obj-cake">' +
      '<rect x="' + (cx - 13) + '" y="' + (cy - 13) + '" width="26" height="26" rx="4" fill="#4ade80" stroke="#166534" stroke-width="2.2"/>' +
      '<line x1="' + (cx - 13) + '" y1="' + cy + '" x2="' + (cx + 13) + '" y2="' + cy + '" stroke="#fef08a" stroke-width="2.2"/>' +
      '<line x1="' + cx + '" y1="' + (cy - 13) + '" x2="' + cx + '" y2="' + (cy + 13) + '" stroke="#fef08a" stroke-width="2.2"/>' +
      '</g>';
  }
  function childIcon(cx, cy, shirt) {
    return '<g class="obj-child">' +
      '<circle cx="' + cx + '" cy="' + (cy - 7) + '" r="6" fill="#fed7aa" stroke="#9a3412" stroke-width="1.6"/>' +
      '<path d="M' + (cx - 6) + ',' + (cy - 9) + ' Q' + cx + ',' + (cy - 15) + ' ' + (cx + 6) + ',' + (cy - 9) + '" fill="#1e293b"/>' +
      '<circle cx="' + (cx - 2) + '" cy="' + (cy - 7) + '" r="1" fill="#1e293b"/>' +
      '<circle cx="' + (cx + 2) + '" cy="' + (cy - 7) + '" r="1" fill="#1e293b"/>' +
      '<rect x="' + (cx - 6) + '" y="' + (cy - 1) + '" width="12" height="10" rx="3" fill="' + shirt + '" stroke="#1e293b" stroke-width="1.5"/>' +
      '<line x1="' + (cx - 6) + '" y1="' + (cy + 2) + '" x2="' + (cx - 10) + '" y2="' + (cy + 6) + '" stroke="#1e293b" stroke-width="1.6"/>' +
      '<line x1="' + (cx + 6) + '" y1="' + (cy + 2) + '" x2="' + (cx + 10) + '" y2="' + (cy + 6) + '" stroke="#1e293b" stroke-width="1.6"/>' +
      '<line x1="' + (cx - 3) + '" y1="' + (cy + 9) + '" x2="' + (cx - 3) + '" y2="' + (cy + 14) + '" stroke="#1e293b" stroke-width="1.8"/>' +
      '<line x1="' + (cx + 3) + '" y1="' + (cy + 9) + '" x2="' + (cx + 3) + '" y2="' + (cy + 14) + '" stroke="#1e293b" stroke-width="1.8"/>' +
      '</g>';
  }
  function hen(cx, cy) {   // gà mái nâu: mào đỏ, đuôi vểnh, mỏ nhọn
    return '<g class="obj-hen">' +
      '<path d="M' + (cx - 5) + ',' + (cy + 1) + ' L' + (cx - 14) + ',' + (cy - 9) + ' L' + (cx - 11) + ',' + (cy + 5) + ' Z" fill="#7c2d12" stroke="#7c2d12" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="' + (cx + 3) + '" cy="' + (cy - 12) + '" r="2.6" fill="#dc2626"/><circle cx="' + (cx + 7) + '" cy="' + (cy - 12) + '" r="2.6" fill="#dc2626"/>' +
      '<ellipse cx="' + (cx - 1) + '" cy="' + (cy + 3) + '" rx="9" ry="7.5" fill="#c2703d" stroke="#7c2d12" stroke-width="1.8"/>' +
      '<circle cx="' + (cx + 5) + '" cy="' + (cy - 5) + '" r="5" fill="#c2703d" stroke="#7c2d12" stroke-width="1.6"/>' +
      '<circle cx="' + (cx + 6) + '" cy="' + (cy - 6) + '" r="1.1" fill="#1e293b"/>' +
      '<polygon points="' + (cx + 10) + ',' + (cy - 7) + ' ' + (cx + 15) + ',' + (cy - 4) + ' ' + (cx + 10) + ',' + (cy - 2) + '" fill="#f59e0b"/>' +
      '<path d="M' + (cx - 3) + ',' + (cy + 10) + ' v6 M' + (cx + 2) + ',' + (cy + 10) + ' v6" stroke="#b45309" stroke-width="1.8"/>' +
      '</g>';
  }
  function duck(cx, cy) {
    return '<g class="obj-duck">' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="9" ry="6.5" fill="#fef08a" stroke="#a16207" stroke-width="1.8"/>' +
      '<circle cx="' + (cx + 6) + '" cy="' + (cy - 5) + '" r="4.5" fill="#fef08a" stroke="#a16207" stroke-width="1.6"/>' +
      '<rect x="' + (cx + 9) + '" y="' + (cy - 6) + '" width="5" height="3" rx="1" fill="#f97316"/>' +
      '</g>';
  }
  function rabbit(cx, cy) {
    return '<g class="obj-rabbit">' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 3) + '" rx="8" ry="7" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>' +
      '<ellipse cx="' + (cx - 3) + '" cy="' + (cy - 8) + '" rx="2.5" ry="6" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>' +
      '<ellipse cx="' + (cx + 3) + '" cy="' + (cy - 8) + '" rx="2.5" ry="6" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>' +
      '</g>';
  }
  function flower(cx, cy, color, stroke) {
    return '<g class="obj-flower">' +
      '<circle cx="' + cx + '" cy="' + (cy - 6) + '" r="4.5" fill="' + color + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 6) + '" r="4.5" fill="' + color + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
      '<circle cx="' + (cx - 6) + '" cy="' + cy + '" r="4.5" fill="' + color + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
      '<circle cx="' + (cx + 6) + '" cy="' + cy + '" r="4.5" fill="' + color + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.8" fill="#facc15" stroke="#a16207" stroke-width="1.2"/>' +
      '</g>';
  }
  function book(cx, cy, fill, stroke) {
    return '<g class="obj-book">' +
      '<rect x="' + (cx - 9) + '" y="' + (cy - 11) + '" width="18" height="22" rx="2.5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<line x1="' + (cx - 4) + '" y1="' + (cy - 11) + '" x2="' + (cx - 4) + '" y2="' + (cy + 11) + '" stroke="#ffffff" stroke-width="1.8"/>' +
      '</g>';
  }
  function tallyGroup(x, y, n, h) {
    var half = h || 18;
    var fives = Math.floor(n / 5), ones = n % 5;
    var out = '', cur = x;
    for (var f = 0; f < fives; f++) {
      for (var k = 0; k < 4; k++) {
        out += '<g class="obj-tally"><line x1="' + (cur + k * 14) + '" y1="' + (y - half) + '" x2="' + (cur + k * 14) + '" y2="' + (y + half) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/></g>';
      }
      out += '<g class="obj-tally"><line x1="' + (cur - 6) + '" y1="' + (y + half - 4) + '" x2="' + (cur + 48) + '" y2="' + (y - half + 4) + '" stroke="' + RED + '" stroke-width="4.2" stroke-linecap="round"/></g>';
      cur += 72;
    }
    for (var o = 0; o < ones; o++) {
      out += '<g class="obj-tally"><line x1="' + (cur + o * 14) + '" y1="' + (y - half) + '" x2="' + (cur + o * 14) + '" y2="' + (y + half) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/></g>';
    }
    return out;
  }

  /* ---------- Main Figures (viewBox width 400, VI text >= 22 / 26, numbers >= 34) ---------- */
  // Hook: 3 rows — Xoài (4, spaced wide to x=356), Ổi (6, spaced tighter to x=356), Dưa (3)
  var figHook = (function () {
    var s = '<rect width="400" height="234" fill="#f8fafc"/>';
    s += '<line x1="112" y1="16" x2="112" y2="218" stroke="#94a3b8" stroke-width="2.5"/>';
    s += T(56, 48, 'Xoài', 'Mango', { size: 24, weight: 800, fill: AMBER });
    for (var i = 0; i < 4; i++) s += mango(140 + i * 72, 52);
    s += '<line x1="14" y1="88" x2="386" y2="88" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(56, 120, 'Ổi', 'Guava', { size: 24, weight: 800, fill: GREEN });
    for (var j = 0; j < 6; j++) s += guava(140 + j * 43.2, 124);
    s += '<line x1="14" y1="160" x2="386" y2="160" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(56, 192, 'Dưa', 'Melon', { size: 24, weight: 800, fill: '#166534' });
    for (var k = 0; k < 3; k++) s += melon(140 + k * 43.2, 196);
    return card(s, 234);
  })();

  // Chain 1: Group, Tally 1-by-1, Bundle of 5
  var figChainGroup = (function () {
    var s = '<rect width="400" height="206" fill="#f8fafc"/>';
    s += '<rect x="18" y="34" width="112" height="140" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += mango(54, 86) + mango(94, 86) + T(74, 144, 'Xoài', 'Mango', { size: 22, weight: 800, fill: INK });
    s += '<rect x="144" y="34" width="112" height="140" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += guava(180, 86) + guava(220, 86) + T(200, 144, 'Ổi', 'Guava', { size: 22, weight: 800, fill: INK });
    s += '<rect x="270" y="34" width="112" height="140" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += star(306, 86) + star(346, 86) + T(326, 144, 'Sao', 'Star', { size: 22, weight: 800, fill: INK });
    return card(s, 206);
  })();

  var figChainMarks = (function () {
    var s = '<rect width="400" height="196" fill="#f8fafc"/>';
    s += star(74, 72) + star(118, 72) + star(162, 72);
    s += '<path d="M196,72 H242" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<polygon points="250,72 236,64 236,80" fill="' + BLUE + '"/>';
    s += tallyGroup(274, 72, 3, 20);
    s += T(200, 152, '3 vật = 3 vạch', '3 items = 3 marks', { size: 26, weight: 800, fill: INK });
    return card(s, 196);
  })();

  var figChainFive = (function () {
    var s = '<rect width="400" height="196" fill="#f8fafc"/>';
    for (var i = 0; i < 5; i++) s += star(46 + i * 32, 72);
    s += '<path d="M204,72 H244" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<polygon points="252,72 238,64 238,80" fill="' + BLUE + '"/>';
    s += tallyGroup(276, 72, 5, 22);
    s += T(200, 152, 'Bó năm vạch', 'Bundle of five', { size: 26, weight: 800, fill: RED });
    return card(s, 196);
  })();

  // Check 1 (w-tally-read): 1 bundle of 5 + 2 single marks = 7
  var figTallySeven = (function () {
    var s = '<rect width="400" height="196" fill="#f8fafc"/>';
    s += '<rect x="52" y="34" width="296" height="120" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
    s += tallyGroup(136, 94, 7, 28);
    return card(s, 196);
  })();

  // Chain 2: 1 picture = 1 item, aligned columns, difference
  var figChainOne = (function () {
    var s = '<rect width="400" height="196" fill="#f8fafc"/>';
    s += '<rect x="34" y="34" width="332" height="122" rx="14" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += cup(102, 92, '#38bdf8', '#0369a1');
    s += T(238, 86, '1 hình = 1 vật', '1 picture = 1 item', { size: 26, weight: 800, fill: BLUE });
    return card(s, 196);
  })();

  var figChainAlign = (function () {
    var s = '<rect width="400" height="230" fill="#f8fafc"/>';
    s += '<line x1="112" y1="20" x2="112" y2="214" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(56, 42, 'Cam', 'Orange', { size: 24, weight: 800, fill: AMBER });
    for (var i = 0; i < 4; i++) s += cup(142 + i * 44, 46, '#fb923c', '#9a3412');
    s += T(56, 114, 'Sữa', 'Milk', { size: 24, weight: 800, fill: BLUE });
    for (var j = 0; j < 2; j++) s += cup(142 + j * 44, 118, '#bae6fd', '#0369a1');
    s += T(56, 186, 'Chanh', 'Lemon', { size: 24, weight: 800, fill: GREEN });
    for (var k = 0; k < 3; k++) s += cup(142 + k * 44, 190, '#fde047', '#a16207');
    return card(s, 230);
  })();

  var figChainDiff = (function () {
    var s = '<rect width="400" height="206" fill="#f8fafc"/>';
    s += '<line x1="100" y1="22" x2="100" y2="146" stroke="#94a3b8" stroke-width="2.5"/>';
    s += T(50, 56, 'Cam', 'Orange', { size: 24, weight: 800, fill: AMBER });
    for (var i = 0; i < 4; i++) s += cup(132 + i * 48, 56, '#fb923c', '#9a3412');
    s += T(50, 118, 'Sữa', 'Milk', { size: 24, weight: 800, fill: BLUE });
    for (var j = 0; j < 2; j++) s += cup(132 + j * 48, 118, '#bae6fd', '#0369a1');
    s += '<line x1="204" y1="26" x2="204" y2="142" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="5 4"/>';
    s += T(200, 174, 'Hơn 2 cốc', '2 more cups', { size: 26, weight: 800, fill: RED });
    return card(s, 206);
  })();

  // Check 2 (w-fewest-row): sandals — Đỏ 3, Xanh 8, Vàng 5
  var figSandals = (function () {
    var s = '<rect width="400" height="234" fill="#f8fafc"/>';
    s += '<line x1="108" y1="16" x2="108" y2="218" stroke="#94a3b8" stroke-width="2.5"/>';
    s += T(54, 48, 'Đỏ', 'Red', { size: 24, weight: 800, fill: RED });
    for (var i = 0; i < 3; i++) s += shoe(134 + i * 32, 52, '#f87171', '#991b1b');
    s += '<line x1="14" y1="88" x2="386" y2="88" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(54, 120, 'Xanh', 'Blue', { size: 24, weight: 800, fill: BLUE });
    for (var j = 0; j < 8; j++) s += shoe(134 + j * 32, 124, '#60a5fa', '#1e40af');
    s += '<line x1="14" y1="160" x2="386" y2="160" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(54, 192, 'Vàng', 'Yellow', { size: 24, weight: 800, fill: AMBER });
    for (var k = 0; k < 5; k++) s += shoe(134 + k * 32, 196, '#facc15', '#a16207');
    return card(s, 234);
  })();

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="148" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + T(104, 66, 'Gom loại', 'Group', { size: 24, weight: 800, fill: BLUE }) + T(104, 118, 'Kiểm đếm', 'Tally', { size: 22, weight: 700, fill: INK });
    s += b(206, 14) + tallyGroup(268, 66, 5, 16) + T(296, 122, 'Bó năm', 'Bundle of 5', { size: 22, weight: 800, fill: RED });
    s += b(14, 174) + cup(104, 218, '#38bdf8', '#0369a1') + T(104, 280, '1 hình = 1', '1 pic = 1', { size: 22, weight: 800, fill: GREEN });
    s += b(206, 174) + T(296, 226, 'Thẳng cột', 'Line up', { size: 24, weight: 800, fill: AMBER }) + T(296, 280, 'Dễ so sánh', 'Easy to compare', { size: 22, weight: 700, fill: INK });
    return card(s, 336);
  })();

  var kpGroup = card(big(mango(120, 80) + mango(160, 80) + guava(240, 80) + guava(280, 80), 1.5, 200, 80), 160);
  var kpFive = card(big(tallyGroup(179, 80, 5, 24), 1.5, 200, 80), 160);
  var kpOne = card(cup(112, 80, '#38bdf8', '#0369a1') + T(246, 74, '1 hình = 1 vật', '1 pic = 1 item', { size: 26, weight: 800, fill: BLUE }), 160);
  var kpAlign = card('<line x1="90" y1="24" x2="90" y2="136" stroke="' + BLUE + '" stroke-width="3"/>' + cup(130, 54, '#fb923c', '#9a3412') + cup(174, 54, '#fb923c', '#9a3412') + cup(218, 54, '#fb923c', '#9a3412') + cup(130, 108, '#bae6fd', '#0369a1') + cup(174, 108, '#bae6fd', '#0369a1'), 160);

  // Practice 1 (find-error): 6 cakes on tray + Minh's 1 bundle of 5 (missing 1)
  var figCakeErr = (function () {
    var s = '<rect width="400" height="236" fill="#f8fafc"/>';
    s += '<rect x="24" y="18" width="352" height="94" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    for (var i = 0; i < 6; i++) s += cake(60 + i * 56, 65);
    s += '<rect x="52" y="130" width="296" height="88" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += T(128, 183, 'Minh:', 'Minh:', { size: 24, weight: 800, fill: INK });
    s += tallyGroup(204, 174, 5, 22);
    return card(s, 236);
  })();

  // Practice 2 (what-if): breaktime games — Nhảy dây 4, Đá cầu 5, Kéo co 3
  var figGames = (function () {
    var s = '<rect width="400" height="234" fill="#f8fafc"/>';
    s += '<line x1="142" y1="16" x2="142" y2="218" stroke="#94a3b8" stroke-width="2.5"/>';
    s += T(70, 46, 'Nhảy dây', 'Skipping', { size: 22, weight: 800, fill: BLUE });
    for (var i = 0; i < 4; i++) s += childIcon(172 + i * 42, 52, '#60a5fa');
    s += '<line x1="14" y1="88" x2="386" y2="88" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(70, 118, 'Đá cầu', 'Shuttle', { size: 22, weight: 800, fill: GREEN });
    for (var j = 0; j < 5; j++) s += childIcon(172 + j * 42, 124, '#4ade80');
    s += '<line x1="14" y1="160" x2="386" y2="160" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(70, 190, 'Kéo co', 'Tug of war', { size: 22, weight: 800, fill: AMBER });
    for (var k = 0; k < 3; k++) s += childIcon(172 + k * 42, 196, '#fbbf24');
    return card(s, 234);
  })();

  // Practice 3 (compute): farm animals — Gà 9, Vịt 4, Thỏ 2
  var figAnimals = (function () {
    var s = '<rect width="400" height="234" fill="#f8fafc"/>';
    s += '<line x1="92" y1="16" x2="92" y2="218" stroke="#94a3b8" stroke-width="2.5"/>';
    s += T(46, 48, 'Gà', 'Hen', { size: 24, weight: 800, fill: AMBER });
    for (var i = 0; i < 9; i++) s += hen(116 + i * 31, 52);
    s += '<line x1="14" y1="88" x2="386" y2="88" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(46, 120, 'Vịt', 'Duck', { size: 24, weight: 800, fill: '#a16207' });
    for (var j = 0; j < 4; j++) s += duck(116 + j * 31, 124);
    s += '<line x1="14" y1="160" x2="386" y2="160" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(46, 192, 'Thỏ', 'Rabbit', { size: 24, weight: 800, fill: SLATE });
    for (var k = 0; k < 2; k++) s += rabbit(116 + k * 31, 196);
    return card(s, 234);
  })();

  // Practice 4 (compute): garden flowers — Cúc 4, Hồng 6, Sen 2 (total 12)
  var figFlowers = (function () {
    var s = '<rect width="400" height="234" fill="#f8fafc"/>';
    s += '<line x1="108" y1="16" x2="108" y2="218" stroke="#94a3b8" stroke-width="2.5"/>';
    s += T(54, 48, 'Cúc', 'Daisy', { size: 24, weight: 800, fill: AMBER });
    for (var i = 0; i < 4; i++) s += flower(138 + i * 40, 52, '#fde047', '#a16207');
    s += '<line x1="14" y1="88" x2="386" y2="88" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(54, 120, 'Hồng', 'Rose', { size: 24, weight: 800, fill: RED });
    for (var j = 0; j < 6; j++) s += flower(138 + j * 40, 124, '#fb7185', '#9f1239');
    s += '<line x1="14" y1="160" x2="386" y2="160" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(54, 192, 'Sen', 'Lotus', { size: 24, weight: 800, fill: '#db2777' });
    for (var k = 0; k < 2; k++) s += flower(138 + k * 40, 196, '#f9a8d4', '#9d174d');
    return card(s, 234);
  })();

  // Apply 1 (real-world): 4 drinks — Nước cam 5, Sữa tươi 3, Trà đào 0, Nước lọc 4
  var figDrinks = (function () {
    var s = '<rect width="400" height="278" fill="#f8fafc"/>';
    s += '<line x1="138" y1="14" x2="138" y2="264" stroke="#94a3b8" stroke-width="2.5"/>';
    s += T(68, 42, 'Nước cam', 'Juice', { size: 22, weight: 800, fill: AMBER });
    for (var i = 0; i < 5; i++) s += cup(168 + i * 44, 46, '#fb923c', '#9a3412');
    s += '<line x1="14" y1="78" x2="386" y2="78" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(68, 108, 'Sữa tươi', 'Milk', { size: 22, weight: 800, fill: BLUE });
    for (var j = 0; j < 3; j++) s += cup(168 + j * 44, 112, '#e0f2fe', '#0369a1');
    s += '<line x1="14" y1="144" x2="386" y2="144" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(68, 174, 'Trà đào', 'Peach', { size: 22, weight: 800, fill: '#db2777' });
    s += '<line x1="14" y1="210" x2="386" y2="210" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(68, 240, 'Nước lọc', 'Water', { size: 22, weight: 800, fill: SLATE });
    for (var k = 0; k < 4; k++) s += cup(168 + k * 44, 244, '#cbd5e1', '#475569');
    return card(s, 278);
  })();

  // Apply 2 (real-world): reading corner books — Truyện 7, Thơ 4, Khoa học 3
  var figBooks = (function () {
    var s = '<rect width="400" height="234" fill="#f8fafc"/>';
    s += '<line x1="138" y1="16" x2="138" y2="218" stroke="#94a3b8" stroke-width="2.5"/>';
    s += T(68, 48, 'Truyện', 'Stories', { size: 22, weight: 800, fill: BLUE });
    for (var i = 0; i < 7; i++) s += book(164 + i * 34, 52, '#60a5fa', '#1e40af');
    s += '<line x1="14" y1="88" x2="386" y2="88" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(68, 120, 'Thơ', 'Poems', { size: 22, weight: 800, fill: GREEN });
    for (var j = 0; j < 4; j++) s += book(164 + j * 34, 124, '#4ade80', '#166534');
    s += '<line x1="14" y1="160" x2="386" y2="160" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(68, 192, 'Khoa học', 'Science', { size: 22, weight: 800, fill: AMBER });
    for (var k = 0; k < 3; k++) s += book(164 + k * 34, 196, '#fbbf24', '#92400e');
    return card(s, 234);
  })();

  /* ---------- Option card icons (uniform style, 160x120) ---------- */
  var optMango = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + AMBER + '" stroke-width="3"/>' + big(mango(80, 60), 1.7, 80, 60));
  var optGuava = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + GREEN + '" stroke-width="3"/>' + big(guava(80, 60), 1.7, 80, 60));
  var optBothFruit = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + big(mango(56, 60) + guava(104, 60), 1.35, 80, 60));
  var optShoeBlue = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>' + big(shoe(80, 60, '#60a5fa', '#1e40af'), 1.7, 80, 60));
  var optShoeYellow = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + AMBER + '" stroke-width="3"/>' + big(shoe(80, 60, '#facc15', '#a16207'), 1.7, 80, 60));
  var optShoeRed = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>' + big(shoe(80, 60, '#f87171', '#991b1b'), 1.7, 80, 60));
  var optGameSkip = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>' + big(childIcon(80, 60, '#60a5fa'), 1.7, 80, 60));
  var optGameShuttle = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + GREEN + '" stroke-width="3"/>' + big(childIcon(80, 60, '#4ade80'), 1.7, 80, 60));
  var optGameTug = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + AMBER + '" stroke-width="3"/>' + big(childIcon(80, 60, '#fbbf24'), 1.7, 80, 60));
  var optCupPeach = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="#db2777" stroke-width="3"/>' + big(cup(80, 62, '#fbcfe8', '#9d174d'), 1.7, 80, 60));
  var optCupMilk = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>' + big(cup(80, 62, '#e0f2fe', '#0369a1'), 1.7, 80, 60));
  var optCupOrange = pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + AMBER + '" stroke-width="3"/>' + big(cup(80, 62, '#fb923c', '#9a3412'), 1.7, 80, 60));

  var lesson = {
    id: 'm2-pictograph',
    version: 1,
    minutes: 15,
    summary: q('Thu thập, kiểm đếm bằng vạch và đọc biểu đồ tranh theo hàng thẳng cột.', 'Collect, count with tally marks and read aligned pictographs.'),
    terms: [
      { vi: 'kiểm đếm', en: 'tallying', note: q('Đếm từng vật rồi gạch vạch ghi lại, cứ năm vạch thành một bó.', 'Counting items with marks where five marks make a bundle.') },
      { vi: 'bó năm vạch', en: 'tally bundle', note: q('Bốn vạch đứng và một vạch chéo gộp lại thành đúng năm vật.', 'Four upright marks and one diagonal mark make five.') },
      { vi: 'biểu đồ tranh', en: 'pictograph', note: q('Bảng dùng hình vẽ xếp thẳng hàng để cho biết số lượng từng loại.', 'A chart using lined-up pictures to show how many of each type.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Thu thập phân loại kiểm đếm biểu đồ tranh toán lớp 2', 'Tally marks and pictographs Grade 2 (Vietnamese)'), url: searchUrl('toán lớp 2 thu thập kiểm đếm biểu đồ tranh') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vạch kiểm đếm và biểu đồ tranh (tiếng Anh)', 'Tally marks and pictographs for Year 2'), url: searchUrl('tally marks pictographs year 2 kids') }
    ],
    steps: {
      hook: {
        scenario: q('Hai hàng xoài và ổi trên bảng trông dài bằng nhau.', 'The mango and guava rows look just as long.'),
        figure: { svg: figHook, alt: q('Biểu đồ quả: hàng xoài 4 quả vẽ thưa, hàng ổi 6 quả vẽ dày nên dài bằng nhau, hàng dưa 3 quả ngắn hơn.', 'Fruit chart: 4 spaced-out mangoes and 6 closer guavas have the same row length, plus 3 melons.') },
        prompt: q('Loại quả nào thực ra có nhiều quả nhất?', 'Which fruit actually has the most pieces?'),
        options: [
          { text: q('Quả xoài nhiều nhất', 'Mangoes have most'), svg: optMango, alt: q('Thẻ hình quả xoài.', 'Card showing a mango.') },
          { text: q('Quả ổi nhiều nhất', 'Guavas have most'), svg: optGuava, alt: q('Thẻ hình quả ổi.', 'Card showing a guava.') },
          { text: q('Xoài và ổi bằng nhau', 'Both are equal'), svg: optBothFruit, alt: q('Thẻ hình quả xoài và quả ổi.', 'Card showing mango and guava.') }
        ],
        answer: 1,
        reveal: q('Hàng xoài vẽ thưa nên dài ra nhưng chỉ có 4 quả, còn hàng ổi có 6 quả. Ổi nhiều nhất.', 'The mango row is stretched out with only 4 pieces, while guavas have 6. Guavas have the most.')
      },
      explore: {
        intro: q('Con đoán loại đồ dùng nhiều nhất khi còn lẫn lộn, rồi tự chạm từng món để xếp biểu đồ tranh.', 'Guess which supply has the most while jumbled, then tap each item to build the pictograph.'),
        widget: 'm2-pictograph/build',
        tasks: [
          { id: 'predict-most', text: q('Mục Đoán trước: đoán loại nhiều nhất rồi bấm Xếp để xem.', 'Predict tab: guess the most common type, then tap Sort to check.'), auto: true },
          { id: 'sort-all', text: q('Mục Tự xếp: chạm lần lượt để xếp đủ cả 10 món vào biểu đồ.', 'Sort items tab: tap to sort all 10 items into the chart.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Kiểm đếm bằng vạch', 'Counting with tally marks'), items: [
            { text: q('Gom các vật cùng loại thành từng nhóm riêng.', 'Group matching items into separate sets.'), svg: figChainGroup, alt: q('Ba nhóm đồ đã tách riêng: xoài, ổi và sao.', 'Three separate groups: mangoes, guavas and stars.') },
            { text: q('Mỗi vật gạch một vạch đứng để khỏi sót.', 'Draw one upright mark for each item.'), svg: figChainMarks, alt: q('Ba ngôi sao ứng với ba vạch kiểm đếm đứng.', 'Three stars matched with three upright tally marks.') },
            { text: q('Đủ năm vật thì gạch chéo thành một bó năm.', 'On the fifth item, cross through to make five.'), svg: figChainFive, alt: q('Năm ngôi sao ứng với bốn vạch đứng và một vạch chéo.', 'Five stars matched with four upright marks and one diagonal mark.') }
          ] },
          { type: 'check', question: {
            id: 'w-tally-read', type: 'mcq',
            prompt: q('Hoa gạch từng này vạch khi đếm bóng bay. Có mấy quả?', 'Hoa drew these tally marks for balloons. How many are there?'),
            figure: { svg: figTallySeven, alt: q('Một bó năm vạch kiểm đếm và thêm hai vạch đứng lẻ bên cạnh.', 'One bundle of five tally marks plus two single upright marks.') },
            options: [
              { text: q('7 quả bóng', '7 balloons'), svg: badge('7', '7', BLUE), alt: q('Thẻ số 7.', 'Card showing 7.'), correct: true, feedback: q('Đúng rồi. Một bó năm vạch thêm 2 vạch lẻ là 7 quả bóng.', 'Right. One bundle of five plus 2 single marks makes 7 balloons.') },
              { text: q('6 quả bóng', '6 balloons'), svg: badge('6', '6', AMBER), alt: q('Thẻ số 6.', 'Card showing 6.'), feedback: q('Bó có vạch chéo gồm mấy vạch? Con đếm cả vạch chéo nhé.', 'How many marks are in the crossed bundle? Count the slanting one too.') },
              { text: q('5 quả bóng', '5 balloons'), svg: badge('5', '5', GREEN), alt: q('Thẻ số 5.', 'Card showing 5.'), feedback: q('5 là riêng bó có vạch chéo. Bên phải còn vạch nào nữa không?', '5 is just the crossed bundle. Are there more marks on the right?') }
            ],
            explain: q('Một bó năm vạch bằng 5, cộng thêm 2 vạch lẻ bằng 7 quả bóng.', 'One bundle of five plus 2 single marks equals 7 balloons.')
          } },
          { type: 'callout', kind: 'myth', text: q('Hàng dài hơn chưa chắc nhiều hơn nếu hình vẽ thưa. Cần xếp đều, thẳng cột rồi đếm kĩ từng hình.', 'A longer row does not always mean more if pictures are spaced out. Line them up evenly and count.') },
          { type: 'chain', title: q('Đọc biểu đồ tranh', 'Reading a pictograph'), items: [
            { text: q('Mỗi hình vẽ trên biểu đồ là đúng một vật.', 'Each picture on the chart stands for one item.'), svg: figChainOne, alt: q('Một chiếc cốc kèm chữ 1 hình bằng 1 vật.', 'One cup showing 1 picture equals 1 item.') },
            { text: q('Xếp các hàng thẳng cột để dễ so sánh.', 'Line rows up straight to compare easily.'), svg: figChainAlign, alt: q('Ba hàng cốc cam, sữa, chanh xếp thẳng cột bên trái.', 'Three rows of orange, milk and lemon cups lined up on the left.') },
            { text: q('Lấy hàng nhiều trừ hàng ít tìm phần hơn.', 'Subtract the shorter row to find how many more.'), svg: figChainDiff, alt: q('Hàng 4 cốc cam và hàng 2 cốc sữa, phần dư ra là 2 cốc.', 'Row of 4 orange cups and 2 milk cups, showing 2 extra cups.') }
          ] },
          { type: 'check', question: {
            id: 'w-fewest-row', type: 'mcq',
            prompt: q('Mỗi hình là một đôi dép. Màu nào có ít đôi nhất?', 'Each picture is one pair of sandals. Which colour has the fewest pairs?'),
            figure: { svg: figSandals, alt: q('Biểu đồ tranh số đôi dép: đỏ 3 đôi, xanh 8 đôi, vàng 5 đôi xếp thẳng cột.', 'Sandal pictograph: 3 red, 8 blue and 5 yellow lined up evenly.') },
            options: [
              { text: q('Dép màu xanh', 'Blue sandals'), svg: optShoeBlue, alt: q('Thẻ hình dép màu xanh.', 'Card showing blue sandals.'), feedback: q('Hàng dép xanh dài nhất bảng. Đề hỏi nhiều nhất hay ít nhất?', 'The blue row is the longest. Does the question ask for most or fewest?') },
              { text: q('Dép màu vàng', 'Yellow sandals'), svg: optShoeYellow, alt: q('Thẻ hình dép màu vàng.', 'Card showing yellow sandals.'), feedback: q('Hàng vàng có mấy đôi? Con đếm thử hai hàng còn lại xem.', 'How many pairs are in the yellow row? Now count the other two rows.') },
              { text: q('Dép màu đỏ', 'Red sandals'), svg: optShoeRed, alt: q('Thẻ hình dép màu đỏ.', 'Card showing red sandals.'), correct: true, feedback: q('Đúng rồi. Hàng dép đỏ chỉ có 3 đôi, ít nhất trong ba màu.', 'Right. The red row has only 3 pairs, the fewest of the three.') }
            ],
            explain: q('Xếp thẳng cột thấy hàng đỏ có 3 đôi, ít hơn vàng 5 đôi và xanh 8 đôi.', 'Lined up, red has 3 pairs, fewer than yellow with 5 and blue with 8.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô tóm tắt: gom theo loại và kiểm đếm, bó năm vạch, mỗi hình là một vật, xếp thẳng cột để so sánh.', 'Four summary boxes: group and tally, bundle of five, one picture equals one item, line up to compare.') },
        keyPoints: [
          { text: q('Gom theo loại rồi kiểm đếm.', 'Group by type, then tally.'), svg: kpGroup, alt: q('Nhóm xoài và nhóm ổi tách riêng.', 'Separate groups of mangoes and guavas.') },
          { text: q('Năm vạch buộc thành một bó.', 'Five marks form one bundle.'), svg: kpFive, alt: q('Một bó năm vạch kiểm đếm.', 'One bundle of five tally marks.') },
          { text: q('Mỗi hình là đúng một vật.', 'Each picture means one item.'), svg: kpOne, alt: q('Một chiếc cốc bằng một vật.', 'One cup equals one item.') },
          { text: q('Xếp thẳng cột để so sánh.', 'Line rows up to compare.'), svg: kpAlign, alt: q('Hai hàng cốc xếp thẳng cột bên trái.', 'Two rows of cups lined up on the left.') }
        ],
        links: [
          { lesson: 'm2-more-less', note: q('Ôn lại cách tìm nhiều hơn, ít hơn bao nhiêu khi so hai hàng trên biểu đồ.', 'Review how to find how many more or fewer when comparing two rows.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-tally-err', type: 'mcq', kind: 'find-error',
            prompt: q('Minh đếm bánh trên khay rồi gạch một bó năm vạch. Minh đúng không?', 'Minh counts the cakes and draws one bundle of five. Is Minh right?'),
            figure: { svg: figCakeErr, alt: q('Khay có 6 chiếc bánh chưng vuông, bên dưới Minh gạch một bó năm vạch.', 'Tray with 6 square cakes, and below it Minh drew one bundle of five tally marks.') },
            options: [
              { text: q('Đúng, đủ năm bánh', 'Yes, five cakes'), svg: badge('5', '5', AMBER), alt: q('Thẻ số 5.', 'Card showing 5.'), feedback: q('Con chỉ tay đếm từng chiếc bánh trên khay xem được mấy cái.', 'Point to each cake on the tray. How many do you count?') },
              { text: q('Sai, thiếu một vạch', 'No, one mark short'), svg: badge('6', '6', BLUE), alt: q('Thẻ số 6.', 'Card showing 6.'), correct: true, feedback: q('Đúng rồi. Trên khay có 6 bánh mà Minh mới gạch 5 vạch nên thiếu 1 vạch.', 'Right. There are 6 cakes on the tray, so Minh is 1 tally mark short.') },
              { text: q('Sai, thừa một vạch', 'No, one extra mark'), svg: badge('4', '4', RED), alt: q('Thẻ số 4.', 'Card showing 4.'), feedback: q('Con đếm lại bánh trên khay rồi so với số 5 của bó vạch nhé.', 'Count the cakes on the tray again and compare with the bundle of 5.') }
            ],
            explain: q('Trên khay có 6 chiếc bánh, nên cần một bó năm vạch và thêm 1 vạch lẻ.', 'There are 6 cakes, so Minh needs a bundle of five plus 1 single mark.') },
          { id: 'p-add-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Có thêm 2 bạn chọn Nhảy dây. Lúc này trò nào đông nhất?', 'Two more children pick Skipping. Which game has the most now?'),
            figure: { svg: figGames, alt: q('Biểu đồ trò chơi: Nhảy dây 4 bạn, Đá cầu 5 bạn, Kéo co 3 bạn.', 'Games pictograph: 4 for Skipping, 5 for Shuttlecock, 3 for Tug of war.') },
            options: [
              { text: q('Trò nhảy dây', 'Skipping game'), svg: optGameSkip, alt: q('Thẻ trò nhảy dây.', 'Card for Skipping.'), correct: true, feedback: q('Đúng rồi. Nhảy dây đang có 4 bạn, thêm 2 bạn thành 6 bạn, đông nhất.', 'Right. Skipping had 4 children; adding 2 makes 6, which is the most.') },
              { text: q('Trò đá cầu', 'Shuttlecock'), svg: optGameShuttle, alt: q('Thẻ trò đá cầu.', 'Card for Shuttlecock.'), feedback: q('Đá cầu có 5 bạn. Hàng Nhảy dây sau khi thêm 2 bạn thì có mấy bạn?', 'Shuttlecock has 5. How many are in Skipping after 2 more join?') },
              { text: q('Trò kéo co', 'Tug of war game'), svg: optGameTug, alt: q('Thẻ trò kéo co.', 'Card for Tug of war.'), feedback: q('Hàng Kéo co chỉ có 3 bạn, ngắn nhất bảng. Con nhìn hai hàng trên nhé.', 'Tug of war only has 3 children. Compare the top two rows.') }
            ],
            explain: q('Nhảy dây có 4 cộng 2 bằng 6 bạn, nhiều hơn Đá cầu 5 bạn và Kéo co 3 bạn.', 'Skipping becomes 4 plus 2, or 6 children, more than 5 and 3.') },
          { id: 'p-diff-more', type: 'mcq', kind: 'connect',
            prompt: q('Số gà nhiều hơn số vịt bao nhiêu con?', 'How many more hens than ducks are there?'),
            figure: { svg: figAnimals, alt: q('Biểu đồ con vật: gà 9 con, vịt 4 con, thỏ 2 con.', 'Animals pictograph: 9 hens, 4 ducks, 2 rabbits.') },
            options: [
              { text: q('9 con', '9 animals'), svg: badge('9', '9', AMBER), alt: q('Thẻ số 9.', 'Card showing 9.'), feedback: q('9 là số gà. Con ghép mỗi vịt với một gà, còn dư mấy con gà?', '9 is all the hens. Pair each duck with a hen: how many hens are left over?') },
              { text: q('13 con', '13 animals'), svg: badge('13', '13', RED), alt: q('Thẻ số 13.', 'Card showing 13.'), feedback: q('13 là gà và vịt gộp lại. Đề hỏi gộp lại hay hỏi nhiều hơn mấy con?', '13 is hens and ducks together. Is the question about together, or how many more?') },
              { text: q('5 con', '5 animals'), svg: badge('5', '5', GREEN), alt: q('Thẻ số 5.', 'Card showing 5.'), correct: true, feedback: q('Đúng rồi. 9 trừ 4 bằng 5, nên số gà nhiều hơn số vịt 5 con.', 'Right. 9 minus 4 equals 5, so there are 5 more hens than ducks.') }
            ],
            explain: q('Gà có 9 con, vịt có 4 con; 9 trừ 4 bằng 5 con.', 'There are 9 hens and 4 ducks; 9 minus 4 equals 5.') },
          { id: 'p-total-all', type: 'mcq', kind: 'compute',
            prompt: q('Trong biểu đồ có tất cả bao nhiêu bông hoa?', 'How many flowers are in the pictograph altogether?'),
            figure: { svg: figFlowers, alt: q('Biểu đồ hoa trong vườn: cúc 4 bông, hồng 6 bông, sen 2 bông.', 'Garden flowers pictograph: 4 daisies, 6 roses, 2 lotuses.') },
            options: [
              { text: q('10 bông hoa', '10 flowers'), svg: badge('10', '10', AMBER), alt: q('Thẻ số 10.', 'Card showing 10.'), feedback: q('10 là hoa cúc và hoa hồng gộp lại. Còn hàng nào chưa tính không?', '10 is daisies and roses together. Is there a row not counted yet?') },
              { text: q('12 bông hoa', '12 flowers'), svg: badge('12', '12', GREEN), alt: q('Thẻ số 12.', 'Card showing 12.'), correct: true, feedback: q('Đúng rồi. 4 cộng 6 cộng 2 bằng 12 bông hoa.', 'Right. 4 plus 6 plus 2 equals 12 flowers.') },
              { text: q('6 bông hoa', '6 flowers'), svg: badge('6', '6', BLUE), alt: q('Thẻ số 6.', 'Card showing 6.'), feedback: q('6 là số hoa hồng thôi. Con cộng cả ba hàng trong biểu đồ nhé.', '6 is just the roses. Add all three rows in the pictograph.') }
            ],
            explain: q('Tổng số hoa của cả ba hàng là 4 cộng 6 cộng 2 bằng 12 bông.', 'Adding all three rows gives 4 plus 6 plus 2, which is 12 flowers.') }
        ]
      },
      apply: {
        intro: q('Dùng biểu đồ tranh để xem đồ uống bàn tiệc và sách ở góc đọc của lớp.', 'Use pictographs to check party drinks and books in the reading corner.'),
        questions: [
          { id: 'a-zero-row', type: 'mcq', kind: 'real-world',
            prompt: q('Nhìn biểu đồ đồ uống. Loại nào chưa có cốc nào?', 'Look at the drinks chart. Which drink has no cups?'),
            figure: { svg: figDrinks, alt: q('Biểu đồ đồ uống: nước cam 5 cốc, sữa tươi 3 cốc, trà đào 0 cốc, nước lọc 4 cốc.', 'Drinks chart: 5 orange juice, 3 milk, 0 peach tea, 4 water.') },
            options: [
              { text: q('Trà đào', 'Peach tea'), svg: optCupPeach, alt: q('Thẻ cốc trà đào.', 'Card for peach tea.'), correct: true, feedback: q('Đúng rồi. Hàng trà đào để trống hoàn toàn, tức là 0 cốc.', 'Right. The peach tea row is completely empty, meaning 0 cups.') },
              { text: q('Sữa tươi', 'Fresh milk'), svg: optCupMilk, alt: q('Thẻ cốc sữa tươi.', 'Card for milk.'), feedback: q('Hàng sữa tươi có 3 cốc. Con tìm hàng nào không có hình cốc nào nhé.', 'The milk row has 3 cups. Look for the row with no cups at all.') },
              { text: q('Nước cam', 'Orange juice'), svg: optCupOrange, alt: q('Thẻ cốc nước cam.', 'Card for orange juice.'), feedback: q('Hàng nước cam có 5 cốc, nhiều nhất bảng. Con tìm hàng đang trống nhé.', 'Orange juice has 5 cups, the most. Look for the empty row.') }
            ],
            explain: q('Hàng trà đào không có hình cốc nào, tức là có 0 cốc trà đào.', 'The peach tea row has no pictures, which means 0 cups.') },
          { id: 'a-more-books', type: 'mcq', kind: 'real-world',
            prompt: q('Lớp muốn sách Khoa học nhiều bằng Truyện. Cần thêm mấy quyển?', 'The class wants as many Science books as Stories. How many more are needed?'),
            figure: { svg: figBooks, alt: q('Biểu đồ sách: Truyện 7 quyển, Thơ 4 quyển, Khoa học 3 quyển.', 'Books pictograph: 7 Stories, 4 Poems, 3 Science.') },
            options: [
              { text: q('3 quyển sách', '3 books'), svg: badge('3', '3', AMBER), alt: q('Thẻ số 3.', 'Card showing 3.'), feedback: q('3 là số sách Khoa học đang có. Hàng Truyện dài hơn mấy quyển?', '3 is the Science books there now. How much longer is the Stories row?') },
              { text: q('7 quyển sách', '7 books'), svg: badge('7', '7', RED), alt: q('Thẻ số 7.', 'Card showing 7.'), feedback: q('7 là số quyển Truyện. Lớp đã có sẵn mấy quyển Khoa học rồi?', '7 is the number of Stories. How many Science books are already there?') },
              { text: q('4 quyển sách', '4 books'), svg: badge('4', '4', GREEN), alt: q('Thẻ số 4.', 'Card showing 4.'), correct: true, feedback: q('Đúng rồi. Có 3 quyển, thêm 4 quyển thì được 7 quyển, bằng số Truyện.', 'Right. 3 books and 4 more make 7, the same as Stories.') }
            ],
            explain: q('Truyện có 7 quyển, Khoa học có 3 quyển; 7 trừ 3 bằng 4 nên cần thêm 4 quyển.', 'There are 7 Stories and 3 Science books; 7 minus 3 equals 4, so 4 more are needed.') }
        ],
        mission: q('Con đếm số đôi dép của cả nhà ở cửa rồi gạch vạch kiểm đếm ra giấy nhé.', 'Count your family shoes by the door and record them with tally marks.')
      },
      review: {
        cards: [
          { id: 'c-bundle', front: q('Một bó vạch kiểm đếm có mấy vạch?', 'How many marks make one tally bundle?'), back: q('Gồm 4 vạch đứng và 1 vạch chéo, tất cả là 5 vạch.', 'Four upright marks and one diagonal mark make 5.'), figure: { svg: kpFive, alt: q('Một bó năm vạch kiểm đếm.', 'One bundle of five tally marks.') } },
          { id: 'c-one-item', front: q('Mỗi hình trong biểu đồ tranh lớp 2 ứng với mấy vật?', 'How many items does each picture mean in Grade 2?'), back: q('Mỗi hình vẽ ứng với đúng 1 vật.', 'Each picture stands for exactly 1 item.'), figure: { svg: kpOne, alt: q('Một hình bằng một vật.', 'One picture equals one item.') } },
          { id: 'c-length', front: q('Hàng vẽ dài hơn có luôn nhiều vật hơn không?', 'Does a longer row always have more items?'), back: q('Không, nếu hình vẽ thưa thì hàng dài ra; phải đếm hoặc xếp thẳng cột.', 'No, wide gaps stretch a row; count or line items up evenly.'), figure: { svg: kpAlign, alt: q('Hai hàng xếp thẳng cột.', 'Two evenly aligned rows.') } },
          { id: 'c-diff', front: q('Muốn biết hàng nhiều hơn hàng ít mấy vật, làm thế nào?', 'How do you find how many more one row has than another?'), back: q('Lấy số vật của hàng nhiều trừ đi số vật của hàng ít.', 'Subtract the smaller row count from the larger row count.') },
          { id: 'c-zero', front: q('Nếu một loại không có vật nào trên biểu đồ thì sao?', 'What if a category has no items on the chart?'), back: q('Vẫn ghi tên loại đó và để trống hàng (tức là 0 vật).', 'Still list its name and leave the row empty for 0 items.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
