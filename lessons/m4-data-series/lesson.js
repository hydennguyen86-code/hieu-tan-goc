/* CHỜ ĐỐI CHIẾU SGK — Chương trình GDPT 2018 (Toán 4: Dãy số liệu).
 * Tự soạn mới 100% nội dung, câu hỏi, đồ hoạ SVG và mô phỏng; không sao chép hay chuyển thể từ nguồn ngoài.
 */
(function (root) {
  'use strict';

  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* 1. Hook SVG: 6-day seedling watering strip (12, 15, 12, 18, 14, 15) */
  var figHook = (function () {
    var days = [
      { vi: 'T2', en: 'Mo', v: '12' }, { vi: 'T3', en: 'Tu', v: '15' },
      { vi: 'T4', en: 'We', v: '12' }, { vi: 'T5', en: 'Th', v: '18' },
      { vi: 'T6', en: 'Fr', v: '14' }, { vi: 'T7', en: 'Sa', v: '15' }
    ];
    var s = ['<rect x="10" y="10" width="380" height="202" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>'];
    // Small watering pot + sprout icon
    s.push('<g class="obj-pot"><rect x="30" y="34" width="30" height="22" rx="4" fill="#d97706" stroke="#78350f" stroke-width="1.6"/><path d="M45 34 Q38 18 30 22" fill="none" stroke="#16a34a" stroke-width="2.5"/><path d="M45 34 Q54 18 62 22" fill="none" stroke="#16a34a" stroke-width="2.5"/></g>');
    s.push(T(224, 34, 'Số chậu cây Nam tưới', 'Pots Nam watered', { size: 20, weight: 800, fill: GREEN }));
    for (var i = 0; i < days.length; i++) {
      var x = 22 + i * 60;
      s.push('<g class="obj-day-card"><rect x="' + x + '" y="84" width="54" height="106" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>');
      s.push(T(x + 27, 108, days[i].vi, days[i].en, { size: 19, weight: 700, fill: '#475569' }));
      s.push('<text x="' + (x + 27) + '" y="172" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">' + days[i].v + '</text></g>');
    }
    return card(s.join(''), 224);
  })();

  /* 2. Chain cards (4 visual cards) */
  var picChain1 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      '<rect x="52" y="32" width="66" height="46" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><text x="85" y="63" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">5</text>',
      '<rect x="167" y="32" width="66" height="46" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><text x="200" y="63" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">8</text>',
      '<rect x="282" y="32" width="66" height="46" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><text x="315" y="63" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">6</text>',
      T(200, 118, '1. Mỗi vị trí là một lượt', '1. Each place is one turn', { size: 21, weight: 800, fill: BLUE }),
    ].join('');
    return card(s, 172);
  })();

  var picChain2 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>',
      '<circle cx="96" cy="56" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="96" y="64" text-anchor="middle" font-size="22" font-weight="800" fill="#14532d">4</text>',
      '<circle cx="166" cy="56" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="166" y="64" text-anchor="middle" font-size="22" font-weight="800" fill="#14532d">4</text>',
      '<circle cx="236" cy="56" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="236" y="64" text-anchor="middle" font-size="22" font-weight="800" fill="#92400e">0</text>',
      '<circle cx="306" cy="56" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="306" y="64" text-anchor="middle" font-size="22" font-weight="800" fill="#14532d">7</text>',
      T(200, 118, '2. Số lặp và số 0 đều đếm', '2. Count repeats and zero', { size: 21, weight: 800, fill: GREEN }),
    ].join('');
    return card(s, 172);
  })();

  var picChain3 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>',
      '<rect x="78" y="62" width="44" height="22" rx="4" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>',
      '<rect x="136" y="50" width="44" height="34" rx="4" fill="#facc15" stroke="#a16207" stroke-width="1.8"/>',
      '<rect x="194" y="38" width="44" height="46" rx="4" fill="#eab308" stroke="#a16207" stroke-width="1.8"/>',
      '<rect x="252" y="26" width="44" height="58" rx="4" fill="#ca8a04" stroke="#713f12" stroke-width="1.8"/>',
      T(200, 118, '3. Sắp lại thì dễ so', '3. Sorted: easy to compare', { size: 21, weight: 800, fill: AMBER }),
    ].join('');
    return card(s, 172);
  })();

  var picChain4 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      '<circle cx="192" cy="54" r="24" fill="#ffffff" stroke="#dc2626" stroke-width="3"/>',
      '<line x1="210" y1="70" x2="230" y2="86" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>',
      '<text x="192" y="62" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">?</text>',
      T(200, 118, '4. Số khác thường phải kiểm', '4. Check unusual numbers', { size: 21, weight: 800, fill: RED }),
    ].join('');
    return card(s, 172);
  })();

  /* 3. Check 1 SVG: Rainwater table with 0 vs blank cell (data ONLY in table) */
  var figZeroBlank = (function () {
    var rows = [
      { vi: 'T2', en: 'Mo', v: '5' }, { vi: 'T3', en: 'Tu', v: '0' },
      { vi: 'T4', en: 'We', v: '8' }, { vi: 'T5', en: 'Th', v: '' },
      { vi: 'T6', en: 'Fr', v: '4' }, { vi: 'T7', en: 'Sa', v: '0' }
    ];
    var s = ['<rect x="10" y="10" width="380" height="206" rx="14" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>'];
    s.push(T(200, 34, 'Lượng mưa đo được (mm)', 'Measured rainfall (mm)', { size: 20, weight: 800, fill: '#0369a1' }));
    for (var i = 0; i < rows.length; i++) {
      var x = 22 + i * 60;
      var fill = rows[i].v === '' ? '#f1f5f9' : '#ffffff';
      var dash = rows[i].v === '' ? ' stroke-dasharray="4 3"' : '';
      s.push('<rect x="' + x + '" y="84" width="54" height="112" rx="10" fill="' + fill + '" stroke="#0284c7" stroke-width="1.8"' + dash + '/>');
      s.push(T(x + 27, 108, rows[i].vi, rows[i].en, { size: 19, weight: 700, fill: '#475569' }));
      if (rows[i].v !== '') {
        s.push('<text x="' + (x + 27) + '" y="176" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">' + rows[i].v + '</text>');
      }
    }
    return card(s.join(''), 228);
  })();

  /* 4. Check 2 SVG: 7 paper-plane throws (6, 8, 6, 9, 8, 6, 10) */
  var figPlanes = (function () {
    var vals = [6, 8, 6, 9, 8, 6, 10];
    var s = ['<rect x="10" y="10" width="380" height="196" rx="14" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>'];
    s.push('<g class="obj-plane"><polygon points="28,46 68,30 56,56 46,48" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/></g>');
    s.push(T(224, 34, 'Độ xa 7 lần phóng (m)', '7 plane throws (m)', { size: 20, weight: 800, fill: BLUE }));
    for (var i = 0; i < vals.length; i++) {
      var x = 22 + i * 52;
      s.push('<g class="obj-throw"><rect x="' + x + '" y="96" width="46" height="68" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.8"/>');
      s.push('<text x="' + (x + 23) + '" y="139" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">' + vals[i] + '</text></g>');
    }
    return card(s.join(''), 218);
  })();

  /* 5. Summary 4-box illustrated overview (real icons in every box) */
  var figSummary = (function () {
    var W = 400, H = 360;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    /* Box 1 */
    s += '<rect x="10" y="12" width="186" height="162" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<rect x="34" y="42" width="38" height="38" rx="6" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/><text x="53" y="68" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">1</text>';
    s += '<rect x="84" y="42" width="38" height="38" rx="6" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/><text x="103" y="68" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">2</text>';
    s += '<rect x="134" y="42" width="38" height="38" rx="6" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/><text x="153" y="68" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">3</text>';
    s += T(103, 122, '1. Giữ thứ tự', '1. Keep order', { size: 20, weight: 800, fill: BLUE });
    /* Box 2 */
    s += '<rect x="204" y="12" width="186" height="162" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<circle cx="250" cy="60" r="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/><text x="250" y="67" text-anchor="middle" font-size="18" font-weight="800" fill="#14532d">5</text>';
    s += '<circle cx="297" cy="60" r="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/><text x="297" y="67" text-anchor="middle" font-size="18" font-weight="800" fill="#14532d">5</text>';
    s += '<circle cx="344" cy="60" r="18" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/><text x="344" y="67" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">0</text>';
    s += T(297, 122, '2. Đếm lặp và số 0', '2. Repeats & zero', { size: 20, weight: 800, fill: GREEN });
    /* Box 3 */
    s += '<rect x="10" y="186" width="186" height="162" rx="14" fill="#fefce8" stroke="#ca8a04" stroke-width="2.5"/>';
    s += '<rect x="44" y="248" width="28" height="18" rx="3" fill="#fde047" stroke="#a16207" stroke-width="1.6"/>';
    s += '<rect x="82" y="234" width="28" height="32" rx="3" fill="#facc15" stroke="#a16207" stroke-width="1.6"/>';
    s += '<rect x="120" y="218" width="28" height="48" rx="3" fill="#eab308" stroke="#a16207" stroke-width="1.6"/>';
    s += T(103, 296, '3. Mất thứ tự', '3. Order is lost', { size: 20, weight: 800, fill: AMBER });
    /* Box 4 */
    s += '<rect x="204" y="186" width="186" height="162" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>';
    s += '<circle cx="292" cy="236" r="20" fill="#ffffff" stroke="' + RED + '" stroke-width="2.6"/><line x1="306" y1="250" x2="322" y2="264" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/><text x="292" y="243" text-anchor="middle" font-size="20" font-weight="800" fill="' + RED + '">?</text>';
    s += T(297, 296, '4. Kiểm tra số lạ', '4. Check odd numbers', { size: 20, weight: 800, fill: RED });
    return s + '</svg>';
  })();

  /* 6. P1 SVG: Apple harvest Mon-Fri + Mai's sorted row */
  var figSortedError = (function () {
    var orig = [
      { vi: 'T2', en: 'Mo', v: 24 }, { vi: 'T3', en: 'Tu', v: 16 },
      { vi: 'T4', en: 'We', v: 30 }, { vi: 'T5', en: 'Th', v: 19 },
      { vi: 'T6', en: 'Fr', v: 27 }
    ];
    var sorted = [16, 19, 24, 27, 30];
    var s = ['<rect x="10" y="10" width="380" height="236" rx="14" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>'];
    s.push(T(200, 32, 'Dãy gốc (số quả táo)', 'Original (apples)', { size: 20, weight: 800, fill: AMBER }));
    for (var i = 0; i < orig.length; i++) {
      var x = 28 + i * 70;
      s.push('<rect x="' + x + '" y="76" width="60" height="72" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>');
      s.push(T(x + 30, 96, orig[i].vi, orig[i].en, { size: 18, weight: 700, fill: '#475569' }));
      s.push('<text x="' + (x + 30) + '" y="138" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">' + orig[i].v + '</text>');
    }
    s.push(T(200, 174, 'Dãy Mai đã sắp:', 'Mai’s sorted row:', { size: 19, weight: 700, fill: INK }));
    s.push('<text x="200" y="232" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + sorted.join(', ') + '</text>');
    return card(s.join(''), 258);
  })();

  /* 7. P2 SVG: Jump-rope strip (32, 45, 38 -> 44, 51, 40, 47) */
  var figEditOne = (function () {
    var vals = [32, 45, 38, 51, 40, 47];
    var s = ['<rect x="10" y="10" width="380" height="196" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>'];
    s.push(T(200, 34, 'Số lần nhảy dây (6 bạn)', 'Jump-rope counts (6 pupils)', { size: 20, weight: 800, fill: GREEN }));
    for (var i = 0; i < vals.length; i++) {
      var x = 22 + i * 60;
      s.push('<rect x="' + x + '" y="94" width="54" height="58" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>');
      s.push('<text x="' + (x + 27) + '" y="132" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + vals[i] + '</text>');
    }
    s.push(T(200, 174, 'Sửa 38 thành 44', 'Change 38 to 44', { size: 20, weight: 800, fill: AMBER }));
    return card(s.join(''), 220);
  })();

  /* 8. P3 SVG: Flower series (11, 14, 11, 16, 14, 11) + 3 candidate tables A, B, C */
  var figMatchTable = (function () {
    var s = [
      '<rect x="10" y="10" width="380" height="248" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>',
      T(200, 32, 'Dãy: 11, 14, 11, 16, 14, 11', 'Series: 11, 14, 11, 16, 14, 11', { size: 20, weight: 800, fill: BLUE }),
      // Table A (wrong: 11->2, 14->2, 16->2)
      '<rect x="20" y="84" width="112" height="156" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>',
      T(76, 106, 'Bảng A', 'Table A', { size: 19, weight: 800, fill: INK }),
      '<text x="76" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">11 → 2</text>',
      '<text x="76" y="192" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">14 → 2</text>',
      '<text x="76" y="224" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">16 → 2</text>',
      // Table B (correct: 11->3, 14->2, 16->1)
      '<rect x="144" y="84" width="112" height="156" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>',
      T(200, 106, 'Bảng B', 'Table B', { size: 19, weight: 800, fill: INK }),
      '<text x="200" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">11 → 3</text>',
      '<text x="200" y="192" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">14 → 2</text>',
      '<text x="200" y="224" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">16 → 1</text>',
      // Table C (wrong: 11->1, 14->1, 16->1)
      '<rect x="268" y="84" width="112" height="156" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>',
      T(324, 106, 'Bảng C', 'Table C', { size: 19, weight: 800, fill: INK }),
      '<text x="324" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">11 → 1</text>',
      '<text x="324" y="192" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">14 → 1</text>',
      '<text x="324" y="224" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">16 → 1</text>',
    ].join('');
    return card(s, 270);
  })();

  /* 9. P4 SVG: Reading pages with outlier 140 */
  var figOutlier = (function () {
    var days = [
      { vi: 'T2', en: 'Mo', v: '12' }, { vi: 'T3', en: 'Tu', v: '15' },
      { vi: 'T4', en: 'We', v: '14' }, { vi: 'T5', en: 'Th', v: '140' },
      { vi: 'T6', en: 'Fr', v: '13' }, { vi: 'T7', en: 'Sa', v: '16' }
    ];
    var s = ['<rect x="10" y="10" width="380" height="202" rx="14" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>'];
    s.push(T(200, 34, 'Số trang sách Bình đọc mỗi ngày', 'Pages Binh read each day', { size: 20, weight: 800, fill: BLUE }));
    for (var i = 0; i < days.length; i++) {
      var x = 22 + i * 60;
      s.push('<rect x="' + x + '" y="84" width="54" height="106" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.8"/>');
      s.push(T(x + 27, 108, days[i].vi, days[i].en, { size: 19, weight: 700, fill: '#475569' }));
      s.push('<text x="' + (x + 27) + '" y="172" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + days[i].v + '</text>');
    }
    return card(s.join(''), 224);
  })();

  /* 10. A1 SVG: Library book loan log */
  var figLibrary = (function () {
    var days = [
      { vi: 'T2', en: 'Mo', v: '28' }, { vi: 'T3', en: 'Tu', v: '35' },
      { vi: 'T4', en: 'We', v: '0' },  { vi: 'T5', en: 'Th', v: '50' },
      { vi: 'T6', en: 'Fr', v: '35' }, { vi: 'T7', en: 'Sa', v: '42' }
    ];
    var s = ['<rect x="10" y="10" width="380" height="202" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>'];
    s.push('<g class="obj-book"><rect x="26" y="28" width="26" height="34" rx="3" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.6"/><line x1="39" y1="28" x2="39" y2="62" stroke="#ffffff" stroke-width="1.5"/></g>');
    s.push(T(220, 34, 'Sổ mượn sách thư viện (quyển)', 'Library loans (books)', { size: 19, weight: 800, fill: BLUE }));
    for (var i = 0; i < days.length; i++) {
      var x = 22 + i * 60;
      s.push('<rect x="' + x + '" y="84" width="54" height="106" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>');
      s.push(T(x + 27, 108, days[i].vi, days[i].en, { size: 19, weight: 700, fill: '#475569' }));
      s.push('<text x="' + (x + 27) + '" y="172" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + days[i].v + '</text>');
    }
    return card(s.join(''), 224);
  })();

  /* 11. A2 SVG: Daily piano practice minutes */
  var figPiano = (function () {
    var days = [
      { vi: 'T2', en: 'Mo', v: '15' }, { vi: 'T3', en: 'Tu', v: '20' },
      { vi: 'T4', en: 'We', v: '25' }, { vi: 'T5', en: 'Th', v: '20' },
      { vi: 'T6', en: 'Fr', v: '30' }, { vi: 'T7', en: 'Sa', v: '25' },
      { vi: 'CN', en: 'Su', v: '35' }
    ];
    var s = ['<rect x="10" y="10" width="380" height="202" rx="14" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>'];
    s.push('<g class="obj-piano"><rect x="24" y="30" width="36" height="26" rx="3" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><rect x="31" y="30" width="6" height="15" fill="#0f172a"/><rect x="44" y="30" width="6" height="15" fill="#0f172a"/></g>');
    s.push(T(224, 34, 'Số phút tập đàn của Hà', 'Ha’s piano minutes', { size: 20, weight: 800, fill: '#7e22ce' }));
    for (var i = 0; i < days.length; i++) {
      var x = 22 + i * 52;
      s.push('<rect x="' + x + '" y="84" width="46" height="106" rx="8" fill="#ffffff" stroke="#d8b4fe" stroke-width="1.8"/>');
      s.push(T(x + 23, 108, days[i].vi, days[i].en, { size: 18, weight: 700, fill: '#475569' }));
      s.push('<text x="' + (x + 23) + '" y="172" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '">' + days[i].v + '</text>');
    }
    return card(s.join(''), 224);
  })();

  KL.registerLesson({
    id: 'm4-data-series',
    version: 1,
    minutes: 25,
    summary: q('Đọc và ghi dãy số liệu theo thứ tự, phân biệt số các số liệu với số giá trị khác nhau, hiểu số 0, sắp xếp và kiểm tra số khác thường.',
      'Read and record ordered data series, distinguish item count from distinct values, understand zero, sort carefully and check unusual numbers.'),

    terms: [
      { vi: 'dãy số liệu', en: 'data series', note: q('các số ghi lại theo một thứ tự nhất định như theo ngày hoặc theo lượt', 'numbers recorded in a specific order such as by day or by turn') },
      { vi: 'số thứ tự trong dãy', en: 'position in a series', note: q('vị trí cho biết số liệu đó thuộc về ai hay ngày nào', 'slot showing which person or day a number belongs to') },
      { vi: 'giá trị khác nhau', en: 'distinct values', note: q('các mức số không trùng nhau có mặt trong dãy', 'different numerical values appearing in the series') },
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán 4: Dãy số liệu', 'Grade 4 Maths: Data series (Vietnamese)'),
        url: search('Toán lớp 4 dãy số liệu') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đọc và sắp xếp dãy số liệu (tiếng Anh)', 'Reading and ordering data lists for kids (English)'),
        url: search('reading and ordering data lists primary maths') },
    ],

    steps: {
      hook: {
        scenario: q('Nam ghi lại số chậu cây tưới được trong 6 ngày từ Thứ Hai đến Thứ Bảy thành một dãy số.',
          'Nam records how many plant pots he watered over 6 days from Monday to Saturday as a number series.'),
        figure: { svg: figHook, alt: q('Dãy số chậu cây Nam tưới trong 6 ngày: 12, 15, 12, 18, 14, 15.', 'Six-day series of pots Nam watered: 12, 15, 12, 18, 14, 15.') },
        prompt: q('Nhìn dãy số chậu cây ở hình trên, dãy này có tất cả bao nhiêu số liệu?',
          'Looking at the series above, how many data items are in this series altogether?'),
        options: [
          { text: q('Có 4 số liệu', '4 data items') },
          { text: q('Có 6 số liệu', '6 data items') },
          { text: q('Có 18 số liệu', '18 data items') },
        ],
        answer: 1,
        reveal: q('Mỗi ngày ghi một số nên có đủ 6 số liệu. Các số bằng nhau (như 12 và 15) vẫn phải đếm từng lần xuất hiện.',
          'Each day adds one measurement, giving 6 data items. Repeated numbers like 12 and 15 are still counted every time.'),
      },

      explore: {
        intro: q('**Người ghi sổ:** đếm bạn qua cổng trường 8 phút, thử sắp xếp một dãy khác rồi làm mục **Đoán trước**.',
          '**Gate recorder:** count pupils passing the gate over 8 minutes, sort another series, then try **Predict**.'),
        widget: 'm4-data-series/strip',
        tasks: [
          { id: 't-record', auto: true, text: q('Ghi đủ và đúng **8 số liệu** ở 8 phút cổng trường (có cả số lặp và số 0).', 'Record all **8 values** accurately across the 8 gate minutes (including repeats and 0).') },
          { id: 't-sort', auto: true, text: q('Sang thẻ **Sắp & chọn**: sắp dãy từ bé đến lớn rồi trả lời 2 câu.', 'Open **Sort & pick**: sort the cards from smallest to largest, then answer 2 questions.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán trước**: đoán xem ghi thêm một số 9 thì điều gì thay đổi rồi bấm **Xem kết quả**.', 'Open **Predict**: guess what changes when one more 9 is added, then tap **Reveal result**.') },
        ],
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Bốn điều cần nhớ khi đọc dãy số liệu', 'Four key habits for reading a data series'), items: [
            { svg: picChain1, alt: q('Ba ô số 5, 8, 6 xếp theo thứ tự.', 'Three ordered number cards 5, 8, 6.'),
              text: q('Mỗi vị trí cho biết số đó của ai hoặc ngày nào.', 'Each position tells whose number or which day it is.') },
            { svg: picChain2, alt: q('Các vòng tròn mang số 4, 4, 0, 7.', 'Circles showing 4, 4, 0, 7.'),
              text: q('Số lặp lại và số 0 đều là số liệu cần đếm đủ.', 'Repeated numbers and zero are all real data items.') },
            { svg: picChain3, alt: q('Bốn cột tăng dần từ bé đến lớn.', 'Four bars arranged from smallest to largest.'),
              text: q('Sắp từ bé đến lớn thì dễ so, nhưng không còn biết ngày nào.', 'Sorting makes comparing easy, but you no longer know which day.') },
            { svg: picChain4, alt: q('Kính lúp soi vào dấu hỏi đỏ.', 'Magnifying glass over a red question mark.'),
              text: q('Số khác thường cần kiểm tra lại, không tự ý xoá.', 'Check unusual numbers carefully instead of deleting them.') },
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Thấy dãy tăng 3 ngày liền thì ngày thứ 4 chắc chắn tăng nữa.”** Chưa chắc. Dãy số chỉ kể những ngày đã ghi.',
            '**“If a series rises for 3 days, day 4 must rise too.”** Not sure at all. A series only tells you about the days on record.') },

          { type: 'check', question: { id: 'm4ds-c1', type: 'mcq',
            prompt: q('Nhìn bảng lượng mưa. Thứ Ba ghi 0, Thứ Năm bỏ trống. Hai ô này khác nhau thế nào?', 'Look at the rainfall table. Tuesday shows 0 and Thursday is blank. How are they different?'),
            figure: { svg: figZeroBlank, alt: q('Bảng lượng mưa 6 ngày: T2 là 5, T3 là 0, T4 là 8, T5 để trống, T6 là 4, T7 là 0.', '6-day rainfall: Mon 5, Tue 0, Wed 8, Thu blank, Fri 4, Sat 0.') },
            options: [
              { text: q('Không khác, hai ngày đều không mưa', 'No difference: both days were dry'), feedback: q('Thứ Năm không ghi gì. Làm sao biết hôm đó có mưa hay không?', 'Nothing is written for Thursday. How can we know if it rained?') },
              { text: q('Thứ Ba đo được 0, Thứ Năm chưa ghi', 'Tuesday measured 0; Thursday has no record'), correct: true, feedback: q('Đúng rồi. Số 0 là một kết quả đo. Ô trống thì ta chưa biết gì.', 'Right. 0 is a measured result. A blank tells us nothing yet.') },
              { text: q('Thứ Ba quên đo, Thứ Năm không mưa', 'Tuesday was missed; Thursday was dry'), feedback: q('Nếu quên đo thì có ghi số được không? Con xem lại từng ô.', 'If someone forgot to measure, could they write a number? Look at each box again.') }
            ],
            explain: q('Số 0 là số liệu thật: đo rồi, không có giọt mưa nào. Ô trống nghĩa là chưa có số đo.', '0 is real data: it was measured and there was no rain. A blank means there is no measurement.') } },

          { type: 'check', question: { id: 'm4ds-c2', type: 'mcq',
            prompt: q('Dãy độ xa của 7 lần phóng có bao nhiêu giá trị khác nhau?', 'How many different values are there in the 7 throws?'),
            figure: { svg: figPlanes, alt: q('Bảy lần phóng máy bay giấy: 6, 8, 6, 9, 8, 6, 10 m.', 'Seven paper-plane throws: 6, 8, 6, 9, 8, 6, 10 m.') },
            options: [
              { text: q('7 giá trị', '7 values'), feedback: q('7 là số lần phóng. Có số nào được ghi lại nhiều lần không?', '7 is the number of throws. Is any number written more than once?') },
              { text: q('4 giá trị', '4 values'), correct: true, feedback: q('Đúng rồi. Các giá trị là 6, 8, 9 và 10.', 'Right. The values are 6, 8, 9 and 10.') },
              { text: q('2 giá trị', '2 values'), feedback: q('Hình như đây là các số bị lặp lại. Những số chỉ có một lần có được tính không?', 'This seems to count only the repeated numbers. Do the ones that appear once count too?') }
            ],
            explain: q('Dãy có 7 số liệu nhưng chỉ có 4 giá trị khác nhau: 6, 8, 9 và 10.', 'There are 7 numbers in the series but only 4 different values: 6, 8, 9 and 10.') } },
        ],
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Giữ đúng thứ tự; 2. Đếm số lặp và số 0; 3. Sắp tăng dần mất vị trí; 4. Kiểm tra số khác thường.',
            '4-box summary: 1. Keep order; 2. Count repeats and 0; 3. Sorting loses positions; 4. Verify unusual values.'),
          caption: q('Bốn điều cần nhớ khi đọc dãy số liệu.', 'Four things to remember when reading a data series.') },
        keyPoints: [
          { svg: picChain1, alt: q('Ba thẻ số 5, 8, 6.', 'Three number cards: 5, 8, 6.'),
            text: q('Vị trí cho biết của ai, lúc nào.', 'The place tells you who or when.') },
          { svg: picChain2, alt: q('Các vòng tròn ghi 4, 4, 0, 7.', 'Circles showing 4, 4, 0, 7.'),
            text: q('Số lặp và số 0 đều được đếm.', 'Repeats and zero are all counted.') },
          { svg: picChain3, alt: q('Bốn cột từ thấp đến cao.', 'Four bars from shortest to tallest.'),
            text: q('Sắp lại dễ so nhưng mất thứ tự.', 'Sorting makes comparing easy but loses the order.') },
          { svg: picChain4, alt: q('Kính lúp soi một dấu hỏi.', 'A magnifying glass over a question mark.'),
            text: q('Số lạ cần kiểm tra, không tự xoá.', 'Check a strange number; do not just delete it.') },
        ],
        links: [
          { lesson: 'm3-data-tables', note: q('Ở bài Bảng số liệu lớp 3, con đã biết ghép số liệu vào từng hàng và cột.', 'From Grade 3 Data tables, you already placed numbers into rows and columns.') },
          { lesson: 'm4-average', note: q('Có dãy số liệu rồi mới tính được số trung bình cộng.', 'You need a data series before you can find an average.') },
        ],
      },

      practice: {
        questions: [
          { id: 'm4ds-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Mai sắp dãy số quả táo từ bé đến lớn. Mai nói: “Số thứ hai là 19, vậy Thứ Ba hái 19 quả.” Mai nhầm ở đâu?', 'Mai sorts the apple counts from smallest to largest. Mai says: “The second number is 19, so 19 apples were picked on Tuesday.” What is the mistake?'),
            figure: { svg: figSortedError, alt: q('Dãy gốc T2: 24, T3: 16, T4: 30, T5: 19, T6: 27 và dãy đã sắp: 16, 19, 24, 27, 30.', 'Original: Mon 24, Tue 16, Wed 30, Thu 19, Fri 27. Sorted: 16, 19, 24, 27, 30.') },
            options: [
              { text: q('Sắp các số chưa đúng thứ tự', 'The numbers are sorted wrongly'), feedback: q('Con đọc dãy đã sắp từ trái sang phải: số sau có lớn hơn số trước không?', 'Read the sorted row from left to right. Is each number bigger than the one before?') },
              { text: q('Đọc ngày trên dãy đã sắp', 'Reading the day from the sorted row'), correct: true, feedback: q('Đúng rồi. Sắp lại rồi thì vị trí thứ hai không còn là Thứ Ba.', 'Right. Once sorted, second place no longer means Tuesday.') },
              { text: q('Phải đếm vị trí từ phải sang', 'Places must be counted from the right'), feedback: q('Con thử đếm từ phải sang. Số tìm được có đúng là của Thứ Ba không?', 'Try counting from the right. Is that number really Tuesday’s?') }
            ],
            explain: q('Muốn biết Thứ Ba hái bao nhiêu phải xem dãy gốc: 16 quả. Dãy đã sắp không còn cho biết ngày.', 'To find Tuesday’s count, look at the original series: 16 apples. The sorted row no longer shows the days.') },

          { id: 'm4ds-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Bạn thứ ba nhảy 44 lần nhưng ghi nhầm là 38. Sửa 38 thành 44 thì số bé nhất và số lớn nhất của dãy thế nào?', 'The third pupil did 44 skips, but 38 was written by mistake. After changing 38 to 44, what happens to the smallest and largest numbers?'),
            figure: { svg: figEditOne, alt: q('Số lần nhảy dây của 6 bạn: 32, 45, 38, 51, 40, 47; sửa 38 thành 44.', 'Skips by 6 pupils: 32, 45, 38, 51, 40, 47; change 38 to 44.') },
            options: [
              { text: q('Số lớn nhất tăng thêm 6', 'The largest goes up by 6'), feedback: q('44 hơn 38 là 6. Nhưng 44 có phải số lớn nhất của dãy không?', '44 is 6 more than 38. But is 44 the largest in the series?') },
              { text: q('Số bé nhất trở thành 44', 'The smallest becomes 44'), feedback: q('Trước khi sửa, 38 có phải số bé nhất không? Con tìm lại trong hình.', 'Before the change, was 38 the smallest? Look at the picture again.') },
              { text: q('Cả hai vẫn như cũ', 'Both stay the same'), correct: true, feedback: q('Đúng rồi. 38 và 44 đều nằm giữa 32 và 51.', 'Right. 38 and 44 are both between 32 and 51.') }
            ],
            explain: q('Số bé nhất vẫn là 32, số lớn nhất vẫn là 51. Sửa một số ở giữa không làm đổi hai số này.', 'The smallest is still 32 and the largest is still 51. Changing a number in between does not affect them.') },

          { id: 'm4ds-p3', type: 'mcq', kind: 'explain',
            prompt: q('Mỗi bảng ghi số bông hoa và số lần nó có trong dãy. Bảng nào khớp với dãy số?', 'Each table lists a number of flowers and how many times it appears. Which table matches the series?'),
            figure: { svg: figMatchTable, alt: q('Dãy 11, 14, 11, 16, 14, 11 và ba bảng A, B, C ghi số lần có của 11, 14, 16.', 'Series 11, 14, 11, 16, 14, 11 and tables A, B, C showing how often 11, 14 and 16 appear.') },
            options: [
              { text: q('Bảng A', 'Table A'), feedback: q('Cộng các số lần trong bảng A được 6, bằng số các số liệu. Nhưng từng số đã khớp chưa?', 'The counts in table A add up to 6, the same as the series. But does each one match?') },
              { text: q('Bảng C', 'Table C'), feedback: q('Cộng các số lần trong bảng C chỉ được 3. Dãy có mấy số liệu?', 'The counts in table C add up to only 3. How many numbers are in the series?') },
              { text: q('Bảng B', 'Table B'), correct: true, feedback: q('Đúng rồi. 11 có 3 lần, 14 có 2 lần, 16 có 1 lần.', 'Right. 11 appears 3 times, 14 twice and 16 once.') }
            ],
            explain: q('3 + 2 + 1 = 6, đúng bằng số các số liệu. Cộng lại như vậy giúp con tự kiểm tra bảng đếm.', '3 + 2 + 1 = 6, the same as the number of entries. Adding like this helps you check a table.') },

          { id: 'm4ds-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Số trung bình cộng: Bình muốn tính trung bình mỗi ngày đọc mấy trang. Dãy có một số khác hẳn. Bình nên làm gì trước?', 'Connecting to Average: Binh wants the average number of pages per day. One number looks very different. What should Binh do first?'),
            figure: { svg: figOutlier, alt: q('Số trang sách Bình đọc 6 ngày: 12, 15, 14, 140, 13, 16.', 'Pages Binh read over 6 days: 12, 15, 14, 140, 13, 16.') },
            options: [
              { text: q('Xem lại sổ và trang sách đã đọc', 'Check the log and the book'), correct: true, feedback: q('Đúng rồi. Có thể ghi thừa số 0, cũng có thể hôm đó đọc thật nhiều.', 'Right. It may have an extra 0, or Binh may really have read a lot that day.') },
              { text: q('Sửa luôn 140 thành 14 cho giống', 'Change 140 to 14 to fit in'), feedback: q('14 nghe hợp lí. Nhưng nếu hôm đó Bình đọc hết cả cuốn truyện thì sao?', '14 sounds likely. But what if Binh read a whole book that day?') },
              { text: q('Bỏ số 140, tính các ngày còn lại', 'Leave out 140 and use the other days'), feedback: q('Nếu 140 là thật thì bỏ đi có còn đúng số trang Bình đọc không?', 'If 140 is real, would the average still be true without it?') }
            ],
            explain: q('Một số khác thường làm trung bình thay đổi nhiều. Phải kiểm tra xem nó đúng hay ghi nhầm rồi mới tính.', 'One unusual number changes the average a lot. Check whether it is right or a mistake before working it out.') },
        ],
      },

      apply: {
        intro: q('Ngoài đời, sổ thư viện hay nhật kí luyện tập đều là những dãy số liệu giúp ta theo dõi từng ngày.',
          'In everyday life, library logs and practice diaries are data series that help us track each day.'),
        questions: [
          { id: 'm4ds-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Cô thủ thư ghi số sách cho mượn mỗi ngày. Ngày nào đông nhất để tuần sau cô nhờ thêm bạn giúp?', 'The librarian records how many books are lent each day. Which day was busiest, so more helpers can come next week?'),
            figure: { svg: figLibrary, alt: q('Sổ mượn sách 6 ngày: T2 là 28, T3 là 35, T4 là 0, T5 là 50, T6 là 35, T7 là 42.', 'Library log for 6 days: Mon 28, Tue 35, Wed 0, Thu 50, Fri 35, Sat 42.') },
            options: [
              { text: q('Thứ Bảy, vì là số cuối dãy', 'Saturday, as it is the last number'), feedback: q('Số đứng cuối có chắc là số lớn nhất không? Dãy này ghi theo ngày.', 'Is the last number always the largest? This series goes by day.') },
              { text: q('Thứ Ba, vì số 35 có hai lần', 'Tuesday, as 35 appears twice'), feedback: q('Hai ngày có số bằng nhau. Như thế có nghĩa là ngày đó đông nhất không?', 'Two days share the same number. Does that make it the busiest?') },
              { text: q('Thứ Năm, vì có số lớn nhất', 'Thursday, as it has the largest number'), correct: true, feedback: q('Đúng rồi. 50 là số lớn nhất, đứng ở vị trí Thứ Năm.', 'Right. 50 is the largest, and it is in Thursday’s place.') }
            ],
            explain: q('Tìm số lớn nhất là 50, rồi nhìn vị trí để biết đó là Thứ Năm.', 'Find the largest number, 50, then use its place to see that it is Thursday.') },

          { id: 'm4ds-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Cô giáo dặn Hà mỗi ngày tập đàn ít nhất 25 phút. Tuần này có mấy ngày Hà tập đủ?', 'The teacher asks Ha to practise at least 25 minutes a day. On how many days did Ha do enough?'),
            figure: { svg: figPiano, alt: q('Số phút tập đàn 7 ngày: T2 15, T3 20, T4 25, T5 20, T6 30, T7 25, CN 35.', 'Piano minutes for 7 days: Mon 15, Tue 20, Wed 25, Thu 20, Fri 30, Sat 25, Sun 35.') },
            options: [
              { text: q('4 ngày', '4 days'), correct: true, feedback: q('Đúng rồi. Thứ Tư, Thứ Sáu, Thứ Bảy và Chủ nhật.', 'Right. Wednesday, Friday, Saturday and Sunday.') },
              { text: q('3 ngày', '3 days'), feedback: q('Có số nào lặp lại mà mới đếm một lần không?', 'Is there a repeated number that was counted only once?') },
              { text: q('2 ngày', '2 days'), feedback: q('“Ít nhất 25 phút” thì ngày tập đúng 25 phút có tính không?', 'For “at least 25 minutes”, does a day of exactly 25 count?') }
            ],
            explain: q('Các ngày đủ là 25, 30, 25 và 35 phút: 4 ngày. Số 25 có hai lần nên phải đếm cả hai.', 'The days with enough are 25, 30, 25 and 35 minutes: 4 days. 25 appears twice, so count both.') },
        ],
        mission: q('**Thử ở nhà:** ghi lại số cốc nước con uống mỗi ngày trong 5 ngày liên tiếp rồi xem ngày nào nhiều nhất và có ngày nào bằng nhau không.',
          '**Try at home:** record how many glasses of water you drink over 5 days in a row, then check your highest day and any repeated numbers.'),
      },

      review: {
        cards: [
          { id: 'r-order', front: q('Thứ tự các số trong một dãy số liệu cho biết điều gì?', 'What does the order of numbers in a data series tell us?'),
            back: q('Mỗi vị trí cho biết số liệu đó thuộc về ai, ngày nào hoặc lượt nào.', 'Each position tells which person, day or turn that number belongs to.') },
          { id: 'r-count', front: q('“Số các số liệu” khác gì với “số giá trị khác nhau”?', 'How does “number of data items” differ from “distinct values”?'),
            back: q('Số các số liệu đếm mọi lần ghi (kể cả số lặp); số giá trị khác nhau chỉ đếm mỗi mức một lần.', 'Data items count every entry including repeats; distinct values count each level once.') },
          { id: 'r-zero', front: q('Số 0 trong dãy số liệu có giống ô bỏ trống không?', 'Is a 0 in a data series the same as a blank cell?'),
            back: q('Không. Số 0 là có đo và kết quả bằng 0; ô trống nghĩa là chưa có số đo.', 'No. Zero means measured as 0; a blank cell means no measurement was taken.') },
          { id: 'r-sort', front: q('Sắp dãy số từ bé đến lớn giúp ích gì và làm mất điều gì?', 'What does sorting ascending help with, and what does it lose?'),
            back: q('Giúp tìm nhanh số bé nhất, lớn nhất, đếm theo mốc; nhưng mất thông tin của ai hay ngày nào.', 'It helps find extremes and count ranges quickly, but loses which person or day each value came from.') },
          { id: 'r-outlier', front: q('Khi thấy một số khác thường hẳn trong dãy, ta nên làm gì?', 'What should you do when one number looks very unusual?'),
            back: q('Kiểm tra lại sổ gốc xem ghi nhầm hay là chuyện thật, không tự ý xoá hay sửa bừa.', 'Check the original record to see if it is a typo or real, never erase or guess.') },
        ],
      },
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
