/* [Qoder-dot9] m3-km — Ki-lô-mét và mi-li-mét: 1 km = 1 000 m, 1 m = 1 000 mm,
 * ước lượng quãng đường đi bộ / đi xe đạp, đổi đơn vị, chọn đơn vị hợp lý (Toán 3).
 * Bài tự viết, tự vẽ. Không vẽ lại thước kẻ của m3-measure (bài đó đã dạy mm–cm–m, chưa từng có km).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, AR = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', DBLUE = '#1e40af', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function BIG(x, y, s, fill) { return T(x, y, s, s, { size: 26, weight: 800, fill: fill || INK }); }
  function BIGT(x, y, vi, en, fill) { return T(x, y, vi, en, { size: 26, weight: 800, fill: fill || INK }); }
  function NUM(x, y, s, size, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 30) + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>'; }
  /* con đường có k đoạn đều nhau, mỗi đoạn dài label */
  function road(x0, y, len, gaps, label, color) {
    var s = '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + len) + '" y2="' + y + '" stroke="' + (color || TEAL) + '" stroke-width="8" stroke-linecap="round"/>', i;
    for (i = 0; i <= gaps; i++) {
      var px = x0 + len * i / gaps;
      s += '<line x1="' + px + '" y1="' + (y - 14) + '" x2="' + px + '" y2="' + (y + 14) + '" stroke="' + (i === 0 || i === gaps ? INK : color || TEAL) + '" stroke-width="4" stroke-linecap="round"/>';
      /* nhãn độ dài đặt ở GIỮA mỗi khoảng (không đặt trên cột: đặt trên cột thì đọc thành vị trí 1 km, 1 km…) */
      if (i < gaps && label && len / gaps >= 46) s += NUM(px + len / gaps / 2, y - 26, label, 22, MUTED);
    }
    return s;
  }
  /* cái nhà nhỏ */
  function house(x, y, body, roof) {
    return '<rect x="' + (x - 20) + '" y="' + y + '" width="40" height="34" rx="4" fill="' + body + '"/>' +
      '<path d="M' + (x - 26) + ',' + y + ' l26,-20 l26,20 Z" fill="' + (roof || ORANGE) + '"/>';
  }

  /* ---------- các thẻ hình ---------- */
  /* mở đầu: một con đường, hai nhãn độ dài */
  var picHook = pic(house(60, 70, BLUE) +
    '<rect x="306" y="42" width="76" height="92" rx="14" fill="#bfdbfe"/>' +
    '<path d="M316,112 q10,-8 20,0 t20,0 t20,0" fill="none" stroke="' + DBLUE + '" stroke-width="4"/>' +
    '<path d="M316,126 q10,-8 20,0 t20,0 t20,0" fill="none" stroke="' + DBLUE + '" stroke-width="4"/>' +
    T(344, 78, 'sông', 'river', { size: 22, weight: 800, fill: DBLUE }) +
    '<path d="M96,110 Q200,150 304,110" fill="none" stroke="' + MUTED + '" stroke-width="10" stroke-linecap="round"/>' +
    '<path d="M96,110 Q200,150 304,110" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="12 12"/>' +
    BIG(118, 176, '1 km', BLUE) + NUM(196, 178, '=', 32, ORANGE) + BIG(286, 176, '1 000 m', TEAL));

  /* 1 km = 10 đoạn 100 m */
  var picRoad = pic(T(200, 40, 'Hàng cột đèn', 'A row of lampposts', { size: 26, weight: 800, fill: INK }) +
    road(30, 108, 340, 10, '100', TEAL) +
    '<path d="M30,128 L30,146 L64,146 L64,128" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
    NUM(47, 168, '100 m', 22, MUTED) +
    BIGT(200, 200, '10 đoạn 100 m = 1 km', '10 stretches of 100 m = 1 km', TEAL), 240);

  /* bước chân của con */
  var picSteps = pic(T(200, 40, 'Bước chân của con', 'Your own steps', { size: 26, weight: 800, fill: INK }) +
    (function () {
      var s = '', i;
      for (i = 0; i < 10; i++) s += '<ellipse cx="' + (40 + i * 34) + '" cy="' + (i % 2 ? 96 : 118) + '" rx="14" ry="9" fill="' + BLUE + '" opacity="0.85"/>';
      return s;
    })() +
    BIGT(200, 160, '2 000 bước ≈ 1 km', '2 000 steps ≈ 1 km', BLUE));

  /* đi bộ 1 km hết 15 phút */
  var picWalk = pic((function () {
    var s = '<circle cx="90" cy="110" r="56" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>';
    for (var i = 0; i < 12; i++) {
      var a = (i * 30 - 90) * Math.PI / 180;
      s += '<line x1="' + (90 + 48 * Math.cos(a)).toFixed(1) + '" y1="' + (110 + 48 * Math.sin(a)).toFixed(1) + '" x2="' + (90 + 54 * Math.cos(a)).toFixed(1) + '" y2="' + (110 + 54 * Math.sin(a)).toFixed(1) + '" stroke="' + INK + '" stroke-width="3"/>';
    }
    s += '<line x1="90" y1="110" x2="126" y2="110" stroke="' + ORANGE + '" stroke-width="7" stroke-linecap="round"/>';
    return s + '<circle cx="90" cy="110" r="6" fill="' + INK + '"/>';
  })() + AR(160, 110, 220, 110, MUTED) + road(230, 110, 130, 1, '', TEAL) +
    T(295, 150, '1 km', '1 km', { size: 24, weight: 800, fill: TEAL }) +
    BIGT(200, 196, 'đi bộ 1 km: chừng 15 phút', 'walk 1 km: about 15 minutes', ORANGE), 240);

  /* 1 m gồm 1000 mm */
  var picMmBar = pic(T(200, 36, 'Thanh 1 mét chia mm', 'A 1 m strip in mm', { size: 26, weight: 800, fill: INK }) +
    (function () {
      var s = '', i;
      for (i = 0; i < 10; i++) s += '<rect x="' + (26 + i * 36) + '" y="86" width="32" height="56" rx="5" fill="' + (i % 2 ? '#dbeafe' : '#eff6ff') + '" stroke="' + BLUE + '" stroke-width="2"/>';
      return s;
    })() +
    '<rect x="26" y="72" width="356" height="8" rx="4" fill="' + BLUE + '"/>' +
    NUM(354, 62, '1 m', 26, BLUE) +
    NUM(42, 166, '100 mm', 22, MUTED) +
    BIGT(200, 198, '10 ô × 100 mm = 1 000 mm', '10 boxes × 100 mm = 1 000 mm', BLUE), 240);

  /* kính lúp 10 mm */
  var picMmZoom = pic('<circle cx="120" cy="106" r="74" fill="#ffffff" stroke="' + INK + '" stroke-width="5"/>' +
    '<line x1="174" y1="160" x2="202" y2="184" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/>' +
    (function () {
      var s = '', i;
      for (i = 0; i <= 10; i++) s += '<line x1="' + (70 + i * 10) + '" y1="118" x2="' + (70 + i * 10) + '" y2="' + (i % 5 === 0 ? 80 : 94) + '" stroke="' + (i === 10 ? BLUE : INK) + '" stroke-width="3"/>';
      return s;
    })() + '<line x1="70" y1="118" x2="170" y2="118" stroke="' + INK + '" stroke-width="2"/>' + NUM(70, 144, '0', 22, INK) + NUM(170, 144, '10', 24, BLUE) +
    T(200, 216, 'mỗi vạch nhỏ là 1 mm', 'each small mark is 1 mm', { size: 22, weight: 700, fill: MUTED }) +
    T(200, 260, 'từ 0 đến 10 là 10 mm', 'from 0 to 10 is 10 mm', { size: 22, weight: 700, fill: INK }), 292);

  /* 1 m = 100 cm, 1 cm = 10 mm, suy ra 1 m = 1 000 mm */
  var picChain = pic(BIG(200, 52, '1 m = 100 cm', BLUE) + BIG(200, 100, '1 cm = 10 mm', GREEN) +
    '<line x1="80" y1="122" x2="320" y2="122" stroke="' + MUTED + '" stroke-width="3"/>' +
    NUM(200, 158, '100 × 10 = 1 000 mm', 24, INK) + BIG(200, 200, '1 m = 1 000 mm', TEAL));

  /* chọn đơn vị: ba cỡ việc */
  var picUnits = pic((function () {
    var s = '', rows = [
      [52, 'mm', RED, 'con kiến', 'an ant'],
      [118, 'm', GREEN, 'sân trường', 'the school yard'],
      [184, 'km', BLUE, 'hai tỉnh', 'two provinces']
    ];
    rows.forEach(function (r) {
      s += '<rect x="20" y="' + (r[0] - 30) + '" width="70" height="44" rx="10" fill="' + r[2] + '"/>' +
        NUM(55, r[0] - 2, r[1], 26, '#ffffff') +
        T(106, r[0] - 4, r[3], r[4], { size: 26, weight: 700, fill: INK, anchor: 'start' });
    });
    return s;
  })());

  /* biển báo km */
  var picSign = pic('<line x1="200" y1="120" x2="200" y2="150" stroke="' + MUTED + '" stroke-width="8"/>' +
    '<rect x="70" y="40" width="260" height="86" rx="12" fill="#1d4ed8" stroke="#fff" stroke-width="4"/>' +
    NUM(200, 96, 'Hà Nội 24 km', 30, '#ffffff') +
    T(200, 176, 'biển báo ven đường', 'a roadside sign', { size: 22, weight: 700, fill: MUTED }));

  /* 3000 m vẫn là 3 km */
  var picSame = pic(road(24, 66, 352, 3, '1 km', TEAL) + road(24, 150, 352, 4, '750 m', BLUE) +
    BIG(200, 198, '3 km = 3 000 m', ORANGE));

  /* ---------- sơ đồ tổng kết ---------- */
  function cell(x, y, inner, title, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="360" height="172" rx="18" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<g transform="translate(' + x + ' ' + y + ')">' + inner + '</g>' +
      T(x + 180, y + 144, title[0], title[1], { size: 22, weight: 800, fill: stroke });
  }
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 844" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="844" fill="#f8fafc"/>';
    s += '<rect x="40" y="16" width="320" height="66" rx="33" fill="' + TEAL + '"/>' +
      T(200, 44, 'BA ĐƠN VỊ DÀI', 'THREE LENGTH UNITS', { size: 24, weight: 800, fill: '#ffffff' });
    s += cell(20, 98, road(35, 68, 290, 10, '', TEAL) + NUM(180, 114, '10 × 100 m', 24, TEAL), ['1 km = 1 000 m', '1 km = 1 000 m'], '#f0fdfa', TEAL);
    s += cell(20, 284, (function () {
      var i, r = '<rect x="40" y="42" width="280" height="44" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>';
      for (i = 0; i < 10; i++) r += '<rect x="' + (45 + i * 27.5) + '" y="46" width="22.5" height="36" rx="4" fill="' + (i % 2 ? '#dbeafe' : '#bfdbfe') + '"/>';
      return r + NUM(180, 114, '10 × 100 mm', 24, BLUE);
    })(), ['1 m = 1 000 mm', '1 m = 1 000 mm'], '#eff6ff', BLUE);
    s += cell(20, 470, NUM(70, 78, 'mm', 32, RED) + NUM(180, 78, 'm', 32, GREEN) + NUM(290, 78, 'km', 32, BLUE) +
      AR(105, 67, 152, 67, MUTED) + AR(205, 67, 252, 67, MUTED) +
      NUM(180, 116, 'mm &lt; m &lt; km', 26, INK), ['chọn cỡ cho đúng việc', 'match the unit to the job'], '#fef2f2', RED);
    s += cell(20, 656, (function () {
      var s2 = '<circle cx="70" cy="76" r="40" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
      s2 += '<line x1="70" y1="76" x2="100" y2="76" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/>';
      return s2 + AR(124, 76, 170, 76, MUTED) + road(182, 76, 148, 1, '', TEAL) + NUM(256, 114, '1 km', 24, TEAL);
    })(), ['đi bộ 1 km: 15 phút', 'walk 1 km: 15 min'], '#fff7ed', ORANGE);
    return s + '</svg>';
  })();

  function choice(text, feedback, correct) { return { text: text, feedback: feedback, correct: !!correct }; }
  function question(id, type, kind, prompt, rest) {
    var o = { id: id, type: type, kind: kind, prompt: prompt };
    Object.keys(rest).forEach(function (k) { o[k] = rest[k]; });
    return o;
  }
  function search(term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); }

  /* ---------- Thêm 10/12/2026 (ý từ Illustrative Mathematics K–5, Grade 3 Unit 6, CC BY 4.0; chữ và hình tự viết) ---------- */
  var L22 = { size: 22, weight: 800, fill: INK };
  function tickAt(x, y, h, color, w) { return '<line class="nl-tick" x1="' + x + '" y1="' + (y - h) + '" x2="' + x + '" y2="' + (y + h) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/>'; }
  /** tia số x0..x1 ở độ cao y, chia `n` khoảng đều; vạch lớn ở các chỉ số trong `big` */
  function nline(x0, x1, y, n, big) {
    var s = '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="' + TEAL + '" stroke-width="6" stroke-linecap="round"/>';
    for (var i = 0; i <= n; i++) s += big.indexOf(i) >= 0 ? tickAt(f1(x0 + (x1 - x0) * i / n), y, 16, INK, 4) : tickAt(f1(x0 + (x1 - x0) * i / n), y, 9, TEAL, 3);
    return s;
  }
  function f1(n) { return Math.round(n * 10) / 10; }
  /* bước 3, sau chain "1 km dài nhường nào?": tia số kép m / km, 10 khoảng 100 m */
  var picNumberLine = pic(nline(36, 340, 112, 10, [0, 5, 10]) +
    T(36, 70, '0 km', '0 km', { size: 22, weight: 800, fill: BLUE }) + T(188, 52, 'Nửa km', 'Half km', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="306" y="46" width="68" height="34" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' + T(340, 70, '1 km', '1 km', { size: 22, weight: 800, fill: DBLUE }) +
    T(36, 152, '0 m', '0 m', L22) + T(188, 152, '500 m', '500 m', L22) + T(340, 152, '1 000 m', '1 000 m', L22), 180);
  /* bước 3, sau c-km-m: lời An "1 km = 100 m ?" trên tia số 10 đoạn, đoạn đầu tô cam */
  var picErr100 = pic('<rect x="90" y="24" width="220" height="46" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' + NUM(200, 56, '1 km = 100 m ?', 24, ORANGE) +
    nline(36, 340, 148, 10, [0, 10]) + '<line x1="36" y1="148" x2="66.4" y2="148" stroke="#f97316" stroke-width="10" stroke-linecap="round"/>' +
    T(36, 126, '0 m', '0 m', L22) + T(66, 184, '100 m', '100 m', L22) + T(384, 188, '1 km = ? m', '1 km = ? m', { size: 22, weight: 800, fill: BLUE, anchor: 'end' }), 210);
  /* bước 6, sau a-way: hai vòng 500 m trên tia số */
  var picParkLoop = pic(nline(46, 354, 150, 2, [0, 1, 2]) +
    '<path class="lap" d="M48,144 Q123,64 198,144" fill="none" stroke="' + GREEN + '" stroke-width="3.5"/><path class="lap" d="M202,144 Q277,64 352,144" fill="none" stroke="' + GREEN + '" stroke-width="3.5"/>' +
    T(123, 44, 'Vòng 1', 'Lap 1', { size: 22, weight: 800, fill: GREEN }) + T(277, 44, 'Vòng 2', 'Lap 2', { size: 22, weight: 800, fill: GREEN }) +
    T(123, 130, '500 m', '500 m', L22) + T(277, 130, '500 m', '500 m', L22) +
    T(46, 186, '0 m', '0 m', L22) + T(200, 186, '500 m', '500 m', L22) + T(354, 186, '1 000 m', '1 000 m', L22) + T(354, 214, '= ? km', '= ? km', { size: 22, weight: 800, fill: BLUE }), 226);

  KL.registerLesson({
    id: 'm3-km',
    version: 7,
    owner: 'Qoder-dot9',
    minutes: 20,
    summary: q('1 km dài 1 000 m, 1 m dài 1 000 mm. Con học chọn đơn vị, đổi đơn vị và ước lượng quãng đường đi.', 'A kilometre is 1 000 metres, a metre is 1 000 millimetres. Choose units, convert them and estimate journeys.'),

    terms: [
      { vi: 'ki-lô-mét', en: 'kilometre', note: q('viết tắt là km, dài 1 000 m', 'short km, as long as 1 000 m') },
      { vi: 'mi-li-mét', en: 'millimetre', note: q('viết tắt là mm, 1 000 mm mới bằng 1 m', 'short mm; 1 000 of them make 1 m') },
      { vi: 'đổi đơn vị', en: 'changing units', note: q('viết lại độ dài bằng đơn vị khác', 'say the same length in another unit') },
      { vi: 'ước lượng', en: 'estimate', note: q('đoán độ dài mà không cần đo', 'guess a length without measuring') },
      { vi: 'khoảng cách', en: 'distance', note: q('độ dài đường đi giữa hai nơi', 'the length of the way between two places') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Bảng đơn vị đo độ dài từ km đến mm và cách đổi', en: 'The length table from km to mm and converting' },
        url: 'https://www.youtube.com/watch?v=1lH6jACj-W8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quãng đường đo bằng ki-lô-mét: 1 km = 1 000 m', en: 'Distances in kilometres: 1 km = 1 000 m' },
        url: 'https://www.youtube.com/watch?v=FBBcKvis6NY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Mi-li-mét để đo những vật rất nhỏ', en: 'Millimetres for measuring very small things' },
        url: 'https://www.youtube.com/watch?v=BB7zNmDMN0c' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mi-li-mét, xăng-ti-mét, mét, ki-lô-mét', 'Millimetre, centimetre, metre, kilometre'), url: search('mm cm m km units of length for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Ước lượng độ dài trong đời sống', 'Estimating lengths in real life'), url: search('estimating length metric units primary maths') }
    ],

    steps: {
      hook: {
        scenario: q('Nhà Na cách bến sông 1 km. Tú đo lại đúng quãng ấy, được 1 000 m. Na nói: “Tớ xa sông hơn, vì km to hơn m.”', 'Na\'s house is 1 km from the river. Tu measures the very same stretch and gets 1 000 m. Na says: “I am farther, because a km is bigger than a m.”'),
        figure: { svg: picHook, alt: q('Ngôi nhà bên trái nối với dòng sông bên phải bằng một con đường; dưới đường ghi 1 km = 1 000 m.', 'A house on the left joins the river on the right by one road; under it reads 1 km = 1 000 m.'), caption: q('Hai nhãn, một quãng đường.', 'Two labels, one road.') },
        prompt: q('Ai đo được quãng đường dài hơn?', 'Whose measurement is the longer one?'),
        options: [
          { text: q('Hai bạn đo bằng nhau', 'Both lengths are the same') },
          { text: q('Na, vì đơn vị km lớn hơn', 'Na, because km is a bigger unit') },
          { text: q('Tú, vì 1 000 to hơn số 1', 'Tu, because 1 000 is bigger') }
        ],
        answer: 0,
        reveal: q('Bằng nhau. **1 km = 1 000 m** là hai cách nói cùng một độ dài. Đơn vị to thì số nhỏ.', 'They are equal. **1 km = 1 000 m** is two ways to say one length. A bigger unit gives a smaller number.')
      },

      explore: {
        intro: q('Bàn thứ nhất cho con chọn đơn vị. Bàn thứ hai xếp mét thành ki-lô-mét. Bàn thứ ba đổ đầy mi-li-mét.', 'Bench one picks a unit. Bench two stacks metres into kilometres. Bench three fills up millimetres.'),
        widget: 'm3-km/route-lab',
        tasks: [
          { id: 'unit', auto: true, text: q('Ở bàn “Đơn vị”, chọn đúng đơn vị cho ba tình huống.', 'At the Unit bench, choose the right unit in three scenes.') },
          { id: 'road-1km', auto: true, text: q('Sang bàn “Cung đường”, xếp cho đúng 1 km.', 'At the Road bench, reach exactly 1 km.') },
          { id: 'road-1500', auto: true, text: q('Tiếp tục xếp tới đúng 1 km 500 m.', 'Keep going until it shows 1 km 500 m.') },
          { id: 'mm-1000', auto: true, text: q('Bàn “Mi-li-mét”: đổ cho đầy thang 1 000 mm.', 'Millimetre bench: fill the whole 1 000 mm strip.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Ki-lô-mét viết tắt là **km**, **1 km = 1 000 m**. Mi-li-mét là **mm**, **1 m = 1 000 mm**.', 'A kilometre is short for **km**, and **1 km = 1 000 m**. A millimetre is **mm**, and **1 m = 1 000 mm**.') },
          { type: 'chain', title: q('1 km dài nhường nào?', 'How long is a kilometre?'), items: [
            { svg: picRoad, alt: q('Con đường với 11 cột đèn cách đều, tức 10 khoảng; khoảng đầu ghi 100 m.', 'A road with 11 lampposts at equal gaps, so 10 gaps; the first gap is marked 100 m.'),
              text: q('Mười khoảng cột đèn 100 m là 1 km.', 'Ten 100 m lamppost gaps make 1 km.') },
            { svg: picSteps, alt: q('Mười dấu chân so le nhau trên đường; dưới ghi 2 000 bước ≈ 1 km.', 'Ten footprints in two alternating rows; under them reads 2 000 steps ≈ 1 km.'),
              text: q('Con bước 2 000 lần thì được 1 km.', 'You need 2 000 steps to walk 1 km.') },
            { svg: picWalk, alt: q('Đồng hồ có kim phút chỉ số 3, tức 15 phút, bên cạnh đoạn đường 1 km.', 'A clock whose minute hand points at the 3, that is 15 minutes, beside a 1 km road.'),
              text: q('Đi bộ 1 km mất chừng 15 phút.', 'Walking 1 km takes about 15 minutes.') }
          ] },
          { type: 'figure', svg: picNumberLine,
            alt: q('Tia số ngang từ 0 m đến 1 000 m chia 10 vạch, đánh dấu mốc giữa 500 m là nửa ki-lô-mét và 1 000 m bằng 1 km.', 'Number line from 0 m to 1 000 m in 10 steps marking 500 m as half a km and 1 000 m as 1 km.'),
            caption: q('Trên tia số, giữa đường là 500 m, hết đường là 1 000 m.', 'On the number line, halfway is 500 m and the end is 1 000 m.') },
          { type: 'check', question: question('c-km-m', 'mcq', 'explain', q('4 km bằng bao nhiêu mét?', 'How many metres are 4 km?'), {
            options: [
              choice(q('4 000 m', '4 000 m'), q('Đúng: thêm ba chữ số 0 vào sau số 4.', 'Right: add three zeros after 4.'), true),
              choice(q('400 m', '400 m'), q('400 m thiếu mất một chữ 0, chưa tới nửa km.', '400 m drops one zero, less than half a km.')),
              choice(q('40 m', '40 m'), q('40 m thiếu hai chữ số 0. Đổi km ra m phải thêm ba số 0.', '40 m is missing two zeros. Add three zeros when changing km to m.'))
            ],
            explain: q('Đổi km ra m thì thêm ba chữ số 0.', 'Km to m: add three zeros.') }) },
          { type: 'check', question: question('m3-km-check-err-100m', 'mcq', 'find-error', q('An viết vào vở: “1 km = 100 m”. An sai ở đâu?', 'An writes in her notebook: “1 km = 100 m”. What is wrong?'), {
            figure: { svg: picErr100, alt: q('Thẻ ghi câu hỏi 1 km = 100 m bên trên tia số 10 đoạn 100 m dẫn tới mốc 1 km = ? m.', 'Card asking 1 km = 100 m above a 10-step 100 m number line ending at 1 km = ? m.') },
            options: [
              choice(q('Thiếu một chữ số 0: 1 km = 1 000 m', 'Missing a zero: 1 km = 1 000 m'), q('Đúng rồi. 1 km gồm 10 đoạn 100 m, nên 1 km = 1 000 m, không phải 100 m.', 'Right. 1 km is ten 100 m stretches, so 1 km = 1 000 m, not 100 m.'), true),
              choice(q('Thừa một chữ số 0: 1 km = 10 000 m', 'One zero too many: 1 km = 10 000 m'), q('Chưa đúng. 10 000 m là 10 km. Con xem lại 10 đoạn 100 m nhé.', 'Not quite. 10 000 m is 10 km. Count ten 100 m stretches again.')),
              choice(q('An viết đúng, vì 1 km bằng đúng 100 m', 'An is right, 1 km equals 100 m'), q('Chưa đúng. Phải 10 đoạn 100 m mới được 1 km. Con tính lại xem.', 'Not quite. Ten 100 m stretches make 1 km. Work out how many metres that is.'))
            ],
            explain: q('Nhớ mẹo đổi từ km sang m: thêm ba chữ số 0. Vậy 1 km = 1 000 m.', 'To change km to m, add three zeros. So 1 km = 1 000 m.') }) },
          { type: 'chain', title: q('Còn mi-li-mét thì sao?', 'And the millimetre?'), items: [
            { svg: picMmBar, alt: q('Thanh dài 1 m chia thành 10 ô, mỗi ô 100 mm.', 'A 1 m strip split into ten boxes of 100 mm each.'),
              text: q('Thanh 1 m gồm 10 ô, mỗi ô 100 mm.', 'The 1 m strip has ten boxes of 100 mm.') },
            { svg: picMmZoom, alt: q('Kính lúp soi thước từ vạch 0 đến vạch 10, có 11 vạch tất cả.', 'A magnifier over the ruler from mark 0 to mark 10, eleven marks in all.'),
              text: q('Giữa hai vạch là 1 mm.', 'Two marks stand 1 mm apart.') },
            { svg: picChain, alt: q('Ba thẻ: 1 m bằng 100 cm, 1 cm bằng 10 mm, suy ra 1 m bằng 1 000 mm.', 'Three cards: 1 m is 100 cm, 1 cm is 10 mm, so 1 m is 1 000 mm.'),
              text: q('100 cm × 10 = 1 000 mm trong 1 m.', '100 cm × 10 = 1 000 mm in 1 m.') }
          ] },
          { type: 'check', question: question('c-mm', 'mcq', 'explain', q('2 m bằng bao nhiêu mi-li-mét?', 'How many millimetres are 2 m?'), {
            options: [
              choice(q('2 000 mm', '2 000 mm'), q('Đúng! 2 × 1 000 = 2 000.', 'Yes! 2 × 1 000 = 2 000.'), true),
              choice(q('200 mm', '200 mm'), q('200 mm mới bằng 20 cm.', '200 mm is only 20 cm.')),
              choice(q('20 mm', '20 mm'), q('20 mm bằng 2 cm, bé hơn nhiều.', '20 mm is 2 cm, far smaller.'))
            ],
            explain: q('Một mét có 1 000 vạch mi-li-mét.', 'One metre holds 1 000 millimetre ticks.') }) },
          { type: 'callout', kind: 'myth', text: q('**“1 km dài hơn 1 000 m.”** Sai. Hai cách viết chỉ cùng một độ dài: 1 km = 1 000 m. Đơn vị to hơn thì số nhỏ hơn.', '“**1 km is longer than 1 000 m**.” Wrong. Both say one length: 1 km = 1 000 m. A bigger unit gives a smaller number.') },
          { type: 'callout', kind: 'myth', text: q('**“1 m dài 100 mm.”** Sai. 1 m có 100 cm, mà mỗi cm lại dài 10 mm, nên 1 m có 1 000 mm.', '“**1 m is 100 mm long**.” Wrong. A metre holds 100 cm and each cm is 10 mm, so a metre is 1 000 mm.') },
          { type: 'chain', title: q('Lúc nào dùng đơn vị nào?', 'When do we use which unit?'), items: [
            { svg: picUnits, alt: q('Ba dòng: mm đo con kiến, m đo sân trường, km đo quãng đường hai tỉnh.', 'Three lines: mm for an ant, m for the school yard, km for the road between two provinces.'),
              text: q('Vật bé dùng mm, phòng sân dùng m, đường xa dùng km.', 'Tiny things use mm, rooms use m, long roads use km.') },
            { svg: picSign, alt: q('Biển báo xanh ghi “Hà Nội 24 km” trên cột.', 'A blue road sign reading “Hanoi 24 km” on a post.'),
              text: q('Biển báo đường xa lúc nào cũng ghi km.', 'Road signs always use km.') },
            { svg: picSame, alt: q('Hai đoạn đường dài bằng nhau: trên chia 3 khoảng 1 km, dưới chia 4 khoảng 750 m.', 'Two equal roads: the top split into three 1 km parts, the bottom into four 750 m parts.'),
              text: q('3 km và 3 000 m dài bằng nhau.', '3 km and 3 000 m are the same length.') }
          ] },
          { type: 'check', question: question('c-order', 'order', 'explain', q('Xếp ba độ dài từ ngắn nhất đến dài nhất.', 'Sort the three lengths, shortest first.'), {
            items: [ { text: q('1 mm', '1 mm') }, { text: q('1 m', '1 m') }, { text: q('1 km', '1 km') } ],
            wrongFeedback: q('So sánh thế này: 1 mm bé hơn đốt tay, 1 m cao tới ngực con, 1 km dài gấp nghìn lần 1 m.', 'Compare like this: 1 mm is under a fingertip, 1 m reaches your chest, and 1 km is a thousand metres long.'),
            explain: q('1 mm ngắn nhất, rồi 1 m, rồi 1 km.', '1 mm is shortest, then 1 m, then 1 km.') }) },
          { type: 'callout', kind: 'model', text: q('Bài lớp 3 chỉ đổi giữa mm, m, km và giữ số tròn. 1 500 m con viết là 1 km 500 m, chưa cần số thập phân.', 'Grade 3 swaps only mm, m and km with whole numbers. Write 1 500 m as 1 km 500 m; no decimal point yet.') },
          { type: 'callout', kind: 'real', text: q('Ngoài đường, quãng giữa hai tỉnh ghi bằng km, sân bóng và cái bảng ghi bằng m, đồng xu và viên thuốc ghi bằng mm.', 'On the road, intercity distances are written in km, fields and blackboards in m, coins and tablets in mm.') },
          { type: 'callout', kind: 'tip', text: q('Muốn đổi km ra m, thêm ba chữ số 0. Muốn đổi m ra mm, cũng thêm ba chữ số 0. Làm ngược thì bỏ ba chữ 0.', 'Km to m: add three zeros. Metres to millimetres: also three zeros. Going the other way, take three zeros off.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ bốn ô: 10 khoảng 100 m thành 1 km; 10 ô 100 mm thành 1 m; ba đơn vị mm, m, km cho ba cỡ việc; đoạn 1 km đi bộ hết 15 phút. Giữa sơ đồ ghi “Ba đơn vị dài”.', 'A four-cell map: ten 100 m gaps make 1 km; ten 100 mm boxes make 1 m; mm, m and km for three sizes of job; a 1 km walk takes 15 minutes. The middle pill says “Three length units”.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picRoad, alt: q('Con đường 10 khoảng cột đèn.', 'A road of ten lamppost gaps.'), text: q('1 km bằng 1 000 m.', 'A km is 1 000 m.') },
          { svg: picMmBar, alt: q('Thanh 1 m chia 10 ô 100 mm.', 'A 1 m strip of ten 100 mm boxes.'), text: q('1 m bằng 1 000 mm.', 'A metre is 1 000 mm.') },
          { svg: picSign, alt: q('Biển báo xanh ghi số km.', 'A blue sign showing kilometres.'), text: q('Đường xa thì dùng km.', 'Long roads use km.') },
          { svg: picMmZoom, alt: q('Kính lúp soi vạch mm.', 'A magnifier over millimetre ticks.'), text: q('Vật bé thì dùng mm.', 'Tiny things use mm.') },
          { svg: picSame, alt: q('Hai đoạn bằng nhau ghi 3 km và 3 000 m.', 'Two equal roads labelled 3 km and 3 000 m.'), text: q('Đổi đơn vị, dài không đổi.', 'Change units, length stays.') }
        ],
        links: [
          { lesson: 'm3-measure', note: q('Bài đó đã học mm, cm, m; bài này nối thêm 1 km = 1 000 m.', 'That lesson taught mm, cm and m; this one adds 1 km = 1 000 m.') },
          { lesson: 'm3-mul-div', note: q('Đổi km ra m chính là nhân với 1 000.', 'Km to m is multiplying by 1 000.') },
          { lesson: 'm3-clock', note: q('Đi 1 km hết 15 phút: dùng đồng hồ để ước lượng quãng đường.', 'A 1 km walk takes 15 minutes: use the clock to guess distances.') }
        ]
      },

      practice: {
        questions: [
          question('p-km-m', 'numeric', 'compute', q('5 km bằng bao nhiêu mét?', 'How many metres are 5 km?'), {
            answer: 5000, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 500, feedback: q('500 thiếu mất một chữ 0. Mỗi km có 1 000 m.', '500 drops a zero. Each km holds 1 000 m.') },
              { value: 50, feedback: q('50 thiếu hai chữ số 0. 5 km là 5 000 m.', '50 drops two zeros. 5 km is 5 000 m.') }
            ],
            wrongFeedback: q('Lấy số km nhân với 1 000.', 'Multiply the kilometres by 1 000.'),
            explain: q('5 × 1 000 = 5 000 m.', '5 × 1 000 = 5 000 m.') }),

          question('p-error', 'mcq', 'find-error', q('Bạn Bi viết: “1 km > 1 000 m”. Bi sai ở đâu?', 'Bi wrote: “1 km > 1 000 m”. What is wrong?'), {
            options: [
              choice(q('Bằng nhau, phải viết dấu =', 'The lengths are equal: use ='), q('Đúng! 1 km = 1 000 m.', 'Right! 1 km = 1 000 m.'), true),
              choice(q('Sai số 0: 1 km chỉ có 100 m', 'Wrong zeros: 1 km is 100 m'), q('1 km có ba chữ số 0, tức 1 000 m.', 'A km has three zeros, so 1 000 m.')),
              choice(q('Không sai: km luôn dài hơn m', 'Nothing wrong: a km is always longer'), q('Đơn vị to hơn không làm quãng đường dài hơn.', 'A bigger unit does not make the road longer.'))
            ],
            explain: q('So sánh độ dài phải đổi về cùng một đơn vị.', 'To compare lengths, put them in one unit.') }),

          question('p-unit', 'mcq', 'real-world', q('Muốn nói quãng đường Hà Nội – Hải Phòng, dùng đơn vị nào?', 'Which unit names the road from Hanoi to Hai Phong?'), {
            options: [
              choice(q('ki-lô-mét', 'kilometre'), q('Đúng: đường Hà Nội – Hải Phòng dài hơn 100 km.', 'Yes: the Hanoi – Hai Phong road is over 100 km long.'), true),
              choice(q('mi-li-mét', 'millimetre'), q('mm đo vật bé như đồng xu.', 'mm is for tiny things like a coin.')),
              choice(q('mét', 'metre'), q('Viết ra mét thì số dài dằng dai, người ta dùng km.', 'In metres the number gets long, so people use km.'))
            ],
            explain: q('Đường xa thì chọn đơn vị to để số gọn lại.', 'For long roads pick a big unit so the number stays small.') }),

          question('p-whatif', 'mcq', 'what-if', q('Nếu mỗi đoạn đường dài 50 m thay vì 100 m thì 1 km cần bao nhiêu đoạn?', 'If each stretch were 50 m instead of 100 m, how many make 1 km?'), {
            options: [
              choice(q('20 đoạn', '20 stretches'), q('Đúng: 20 × 50 = 1 000.', 'Right: 20 × 50 = 1 000.'), true),
              choice(q('10 đoạn', '10 stretches'), q('10 đoạn 50 m mới được 500 m.', 'Ten 50 m stretches are only 500 m.')),
              choice(q('5 đoạn', '5 stretches'), q('5 × 50 = 250 m, còn thiếu nhiều.', '5 × 50 = 250 m, still far short.'))
            ],
            explain: q('Đoạn ngắn hơn thì cần nhiều đoạn hơn cho cùng 1 km.', 'Shorter stretches mean more stretches for the same 1 km.') }),

          question('p-yes', 'multi', 'real-world', q('Những câu nào **đúng**?', 'Which statements are **correct**?'), {
            options: [
              choice(q('1 km = 1 000 m', '1 km = 1 000 m'), q('Đúng, đây là quy tắc chính.', 'Yes, that is the main rule.'), true),
              choice(q('1 m = 1 000 mm', '1 m = 1 000 mm'), q('Đúng, bằng số vạch trên thanh 1 m.', 'Yes, the ticks on the 1 m strip.'), true),
              choice(q('3 000 m = 3 km', '3 000 m = 3 km'), q('Đúng: bỏ ba chữ 0 là ra km.', 'Right: drop three zeros to get km.'), true),
              choice(q('1 km = 1 000 mm', '1 km = 1 000 mm'), q('1 000 mm mới được 1 m, chưa tới 1 km.', '1 000 mm is only 1 m, not a km.')),
              choice(q('2 m = 20 mm', '2 m = 20 mm'), q('2 m dài gấp trăm lần 20 mm.', '2 m is a hundred times longer than 20 mm.'))
            ],
            explain: q('Cặp km–m và cặp m–mm hơn nhau đúng 1 000 lần.', 'The km–m pair and the m–mm pair each differ by 1 000.') }),

          question('p-mm', 'mcq', 'explain', q('Cục tẩy của con dày chừng 10. Đơn vị nào hợp lý?', 'Your eraser is about 10 thick. Which unit fits?'), {
            options: [
              choice(q('mi-li-mét', 'millimetres'), q('Đúng: 10 mm bằng 1 cm, vừa bề dày cục tẩy.', 'Yes: 10 mm is 1 cm, just an eraser’s thickness.'), true),
              choice(q('mét', 'metres'), q('10 m dài bằng cả lớp học, không phải cục tẩy.', '10 m is as long as a classroom, not an eraser.')),
              choice(q('ki-lô-mét', 'kilometres'), q('10 km là cả một quãng đường đi xe đạp.', '10 km is a whole cycling trip.'))
            ],
            explain: q('Nhìn đồ vật trước, rồi chọn đơn vị cho ra số dễ đọc.', 'Look at the object first, then pick the unit that gives a friendly number.') }),

          Object.assign(question('p-connect', 'mcq', 'connect', q('Mỗi km đi bộ hết 15 phút. Theo bài đồng hồ, 2 km đi bộ hết bao lâu?', 'Each km takes 15 minutes on foot. From the clock lesson, how long for 2 km?'), {
            options: [
              choice(q('30 phút', '30 minutes'), q('Đúng: 15 + 15 = 30.', 'Right: 15 + 15 = 30.'), true),
              choice(q('15 phút', '15 minutes'), q('15 phút mới đi được 1 km.', '15 minutes only covers 1 km.')),
              choice(q('2 giờ', '2 hours'), q('2 giờ là 120 phút, đủ đi 8 km.', 'Two hours is 120 minutes, enough for 8 km.'))
            ],
            explain: q('Quãng đường gấp đôi thì thời gian cũng gấp đôi.', 'Double the distance and the time doubles too.') }), { kind: 'connect', figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối quãng đường km với tính thời gian trên đồng hồ\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài này: Độ dài (km)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Here: Distance (km)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">1 km → 15 phút</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">1 km → 15 minutes</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Đi 2 km gấp đôi 1 km</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">2 km is double 1 km</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Bài Đồng hồ (phút)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Clock lesson (minutes)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">15 × 2 = ? phút</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">15 × 2 = ? minutes</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Gấp đôi thời gian đi 1 km</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Double the time for 1 km</text></g></svg>", alt: {"vi":"Mỗi km đi hết 15 phút, hỏi đi 2 km hết bao nhiêu phút.","en":"At 15 minutes per km, how many minutes does walking 2 km take?"} } })
        ]
      },

      apply: {
        intro: q('Số đo đường ở khắp nơi: biển báo, bản đồ, bước chân, chuyến đi chơi cuối tuần.', 'Road measures are everywhere: signs, maps, footsteps, weekend trips.'),
        figure: { svg: picSign, alt: q('Biển báo xanh “Hà Nội 24 km”.', 'A blue sign reading “Hanoi 24 km”.') },
        questions: [
          question('a-sign', 'mcq', 'real-world', q('Biển báo ghi “Sơn La 120 km”. Câu nào đúng?', 'A sign says “Son La 120 km”. Which sentence is right?'), {
            options: [
              choice(q('Còn 120 km nữa mới tới Sơn La', 'Son La is 120 km still to go'), q('Đúng: biển báo tính từ chỗ đặt biển.', 'Right: a sign counts from where it stands.'), true),
              choice(q('Thành phố Sơn La dài 120 km', 'Son La city is 120 km across'), q('Số ấy là quãng đường đi, không phải chiều dài thành phố.', 'That number is a road, not the size of the city.')),
              choice(q('Từ đây tới Sơn La còn 120 m', 'From here to Son La is 120 m'), q('120 m chỉ bằng một đoạn sân trường.', '120 m is barely part of a school yard.'))
            ],
            explain: q('km trên biển báo đo quãng đường còn phải đi.', 'Kilometres on a sign count the road still to go.') }),

          question('a-est', 'mcq', 'predict', q('Quãng đường nào đi bộ gần hết 1 giờ nhất?', 'Which road takes about one hour of walking?'), {
            options: [
              choice(q('4 km', '4 km'), q('Đúng: 15 phút cho mỗi km, 4 km là 60 phút.', 'Yes: 15 minutes per km, so 4 km is 60 minutes.'), true),
              choice(q('400 m', '400 m'), q('400 m chỉ hết khoảng 6 phút.', '400 m takes about 6 minutes.')),
              choice(q('40 km', '40 km'), q('40 km đi bộ hết 40 × 15 = 600 phút, tức 10 giờ.', '40 km on foot takes 40 × 15 = 600 minutes, that is 10 hours.'))
            ],
            explain: q('Ước lượng: nhân số km với 15 phút.', 'Estimate by multiplying the kilometres by 15 minutes.') }),

          question('a-way', 'numeric', 'compute', q('Nhà tới chợ 2 km, chợ tới bưu điện 600 m. Quãng cả hai đoạn dài bao nhiêu mét?', 'Home to the market is 2 km, market to the post office 600 m. How many metres in all?'), {
            answer: 2600, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 602, feedback: q('602 là 2 + 600. Con phải đổi 2 km thành 2 000 m trước.', '602 came from 2 + 600. Change 2 km into 2 000 m first.') },
              { value: 2060, feedback: q('600 m thêm vào 2 000 m là 2 600 m, không phải 2 060.', '2 000 m plus 600 m is 2 600 m, not 2 060.') }
            ],
            wrongFeedback: q('Đổi tất cả ra mét rồi mới cộng.', 'Convert everything to metres, then add.'),
            explain: q('2 000 + 600 = 2 600 m, tức 2 km 600 m.', '2 000 + 600 = 2 600 m, which is 2 km 600 m.') }),
          question('m3-km-apply-park-loop', 'mcq', 'real-world', q('Đường chạy quanh công viên dài 500 m. Minh chạy hết 2 vòng thì chạy được mấy ki-lô-mét?', 'The park track is 500 m long. Minh runs 2 laps. How many kilometres does he run?'), {
            figure: { svg: picParkLoop, alt: q('Tia số hai bước nhảy 500 m biểu diễn hai vòng chạy công viên tới mốc 1 000 m bằng dấu hỏi km.', 'Number line with two 500 m jumps for two park laps reaching 1 000 m equals ? km.') },
            options: [
              choice(q('1 km', '1 km'), q('Đúng rồi. 2 vòng là 500 + 500 = 1 000 m, mà 1 000 m bằng đúng 1 km.', 'Right. 2 laps is 500 + 500 = 1 000 m, which is exactly 1 km.'), true),
              choice(q('2 km', '2 km'), q('Chưa đúng. Mỗi vòng chỉ 500 m, tức nửa km. Con tính lại 2 vòng nhé.', 'Not quite. Each lap is only 500 m, half a km. Work out 2 laps again.')),
              choice(q('10 km', '10 km'), q('Chưa đúng. Đổi 1 000 m sang km ta bỏ ba chữ số 0, không phải hai chữ số 0.', 'Not quite. To change 1 000 m to km, drop three zeros, not two.'))
            ],
            explain: q('Hai vòng 500 m dài 500 × 2 = 1 000 m. Vì 1 000 m = 1 km nên Minh chạy đúng 1 km.', 'Two laps of 500 m make 500 × 2 = 1 000 m. Since 1 000 m = 1 km, Minh runs 1 km.') }),

          question('a-sort', 'classify', 'real-world', q('Ghép mỗi việc đo vào đơn vị hợp lý nhất.', 'Put each measuring job in the most useful unit.'), {
            buckets: [
              { id: 'mm', label: q('mm', 'mm') },
              { id: 'm', label: q('m', 'm') },
              { id: 'km', label: q('km', 'km') }
            ],
            items: [
              { text: q('bề dày đồng xu', 'a coin’s thickness'), bucket: 'mm', feedback: q('Đồng xu dày vài mm.', 'A coin is a few mm thick.') },
              { text: q('chiều dài bảng lớp', 'the length of the class board'), bucket: 'm', feedback: q('Bảng dài chừng 3 m.', 'A board is about 3 m.') },
              { text: q('quãng đường hai tỉnh', 'the road between two provinces'), bucket: 'km', feedback: q('Đường xa thì ghi km.', 'Long roads use km.') },
              { text: q('con kiến dài bao nhiêu', 'how long an ant is'), bucket: 'mm', feedback: q('Con kiến vài mm.', 'An ant is a few mm.') },
              { text: q('sân bóng đá', 'a football field'), bucket: 'm', feedback: q('Sân bóng dài hàng chục m.', 'A pitch is tens of metres.') },
              { text: q('đi xe đạp cả ngày', 'a whole day of cycling'), bucket: 'km', feedback: q('Một ngày đi xe đạp tính bằng km.', 'A day of cycling counts in km.') }
            ],
            explain: q('Nhìn cỡ việc trước, chọn đơn vị sau.', 'Look at the size of the job first, then choose the unit.') })
        ],
        mission: q('Cùng người lớn xem biển báo quãng đường gần nhà nhất và đọc to số km. Sau đó đếm 20 bước chân, đo xem dài bao nhiêu mét, rồi ước lượng cần bao nhiêu bước cho 1 km. Chỉ đi cùng người lớn, đứng trong sân, không ra lòng đường.', 'With a grown-up, find the nearest road sign and read its kilometres aloud. Then take 20 steps, measure how far that is in metres, and estimate how many steps make 1 km. Stay with an adult, in a yard, never on the road.')
      },

      review: {
        cards: [
          { id: 'r-km', front: q('1 km bằng bao nhiêu mét?', 'How many metres in 1 km?'), back: q('1 000 m. Mười khoảng cột đèn 100 m.', '1 000 m. Ten 100 m lamppost gaps.'), figure: { svg: picRoad, alt: q('Con đường 10 khoảng 100 m.', 'A road of ten 100 m gaps.') } },
          { id: 'r-mm', front: q('1 m bằng bao nhiêu mi-li-mét?', 'How many millimetres in 1 m?'), back: q('1 000 mm, tức 10 ô 100 mm.', '1 000 mm, ten boxes of 100 mm.') },
          { id: 'r-equal', front: q('2 km và 2 000 m, số nào dài hơn?', '2 km or 2 000 m: which is longer?'), back: q('Bằng nhau. Đổi đơn vị không làm độ dài thay đổi.', 'Equal. Changing units never changes the length.') },
          { id: 'r-choose', front: q('Đo quãng đường hai tỉnh thì dùng đơn vị nào?', 'Which unit measures the road between two provinces?'), back: q('km, vì số sẽ gọn: 110 km thay vì 110 000 m.', 'km, so the number stays small: 110 km instead of 110 000 m.') },
          { id: 'r-zero', front: q('Mẹo đổi km ra m là gì?', 'What is the trick to turn km into m?'), back: q('Thêm ba chữ số 0. Ngược lại thì bỏ ba chữ 0.', 'Add three zeros; going back, remove three.') },
          { id: 'r-1500', front: q('1 500 m đọc theo km thế nào?', 'How do you say 1 500 m in km?'), back: q('1 km 500 m.', '1 km 500 m.') },
          { id: 'r-step', front: q('Vì sao 1 km đi bộ hết khoảng 15 phút?', 'Why does a 1 km walk take about 15 minutes?'), back: q('Mỗi phút đi được chừng 65–70 m, nên 1 km hết 15 phút.', 'A minute of walking covers roughly 65–70 m, so 1 km needs 15 minutes.') },
          { id: 'r-small', front: q('Đồ vật nào nên đo bằng mm?', 'Which things should you measure in mm?'), back: q('Vật mỏng hoặc ngắn chưa tới 1 cm: đồng xu, kiến, nét chì.', 'Thin or short things under 1 cm: coins, ants, pencil lines.'), figure: { svg: picMmZoom, alt: q('Kính lúp soi thước từ vạch 0 đến vạch 10.', 'A magnifier over the ruler from mark 0 to mark 10.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* Vị trí trong chương trình (rà 05/12/2026): km = Toán 2 KNTT Bài 55 (ôn lại); mm = Toán 3 KNTT Bài 30 (tập một). */
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-km", {
 "figures": {
  "p-km-m": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"40\" y=\"56\" width=\"120\" height=\"108\" rx=\"18\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"3\"/><rect x=\"40\" y=\"56\" width=\"120\" height=\"32\" rx=\"12\" fill=\"#dc2626\"/><text x=\"100\" y=\"134\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#2563eb\">5 km</text><line x1=\"174\" y1=\"110\" x2=\"224\" y2=\"110\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"232,110 224,113.6 224,106.4\" fill=\"#ea580c\"/><rect x=\"244\" y=\"68\" width=\"120\" height=\"84\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/><text x=\"304\" y=\"120\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">? m</text></svg>",
   "alt": {
    "vi": "Cột mốc 5 km nối mũi tên sang ô ? m",
    "en": "Milestone 5 km arrow to ? m"
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"34\" y=\"42\" width=\"260\" height=\"34\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"164\" y=\"67\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">1 km</text><rect x=\"34\" y=\"92\" width=\"260\" height=\"34\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"164\" y=\"117\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">1 000 m</text><text x=\"190\" y=\"178\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">1 km &gt; 1 000 m ?</text><circle cx=\"350\" cy=\"74\" r=\"22\" fill=\"#ea580c\"/><text x=\"350\" y=\"82\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Hai đoạn đường bằng nhau và lời Bi 1 km > 1 000 m",
    "en": "Two equal road bars with Bi claiming 1 km > 1 000 m"
   }
  },
  "p-unit": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><path d=\"M64,132 Q200,56 336,132\" fill=\"none\" stroke=\"#475569\" stroke-width=\"10\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"132\" r=\"10\" fill=\"#dc2626\"/><circle cx=\"336\" cy=\"132\" r=\"10\" fill=\"#2563eb\"/><text x=\"76\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Hà Nội</text><text x=\"322\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Hải Phòng</text><circle cx=\"200\" cy=\"54\" r=\"22\" fill=\"#ea580c\"/><text x=\"200\" y=\"62\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Con đường nối Hà Nội và Hải Phòng kèm dấu hỏi đơn vị",
    "en": "Road linking Ha Noi and Hai Phong with unit question"
   }
  },
  "p-mm": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"70\" y=\"48\" width=\"84\" height=\"54\" rx=\"8\" fill=\"#fce7f3\" stroke=\"#db2777\" stroke-width=\"2.5\"/><rect x=\"50\" y=\"118\" width=\"300\" height=\"38\" rx=\"4\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"70\" y1=\"118\" x2=\"70\" y2=\"136\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"78\" y1=\"118\" x2=\"78\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"86\" y1=\"118\" x2=\"86\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"94\" y1=\"118\" x2=\"94\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"102\" y1=\"118\" x2=\"102\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"110\" y1=\"118\" x2=\"110\" y2=\"136\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"118\" y1=\"118\" x2=\"118\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"126\" y1=\"118\" x2=\"126\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"134\" y1=\"118\" x2=\"134\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"142\" y1=\"118\" x2=\"142\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"150\" y1=\"118\" x2=\"150\" y2=\"136\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"256\" y=\"86\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">10 ?</text></svg>",
   "alt": {
    "vi": "Cục tẩy cạnh thước chia vạch nhỏ ghi 10 ?",
    "en": "Eraser beside ruler ticks labelled 10 ?"
   }
  },
  "a-sign": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"76\" y=\"32\" width=\"248\" height=\"110\" rx=\"14\" fill=\"#2563eb\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><text x=\"200\" y=\"78\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#fff\">Sơn La</text><text x=\"200\" y=\"120\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fde047\">120 km</text><rect x=\"194\" y=\"142\" width=\"12\" height=\"58\" fill=\"#475569\"/></svg>",
   "alt": {
    "vi": "Biển báo xanh ghi Sơn La 120 km",
    "en": "Blue road sign reading Son La 120 km"
   }
  },
  "a-way": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"40\" y1=\"114\" x2=\"315\" y2=\"114\" stroke=\"#334155\" stroke-width=\"4\"/><circle cx=\"40\" cy=\"114\" r=\"7\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"40\" y=\"144\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nhà</text><text class=\"en\" x=\"40\" y=\"167\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Home</text></g><circle cx=\"250\" cy=\"114\" r=\"7\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"250\" y=\"144\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chợ</text><text class=\"en\" x=\"250\" y=\"167\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Market</text></g><circle cx=\"315\" cy=\"114\" r=\"7\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"336\" y=\"144\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bưu điện</text><text class=\"en\" x=\"336\" y=\"167\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Post office</text></g><text x=\"145\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">2 km</text><text x=\"282\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">600 m</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"194\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Từ Nhà đến Bưu điện: ? m</text><text class=\"en\" x=\"200\" y=\"212\" text-anchor=\"middle\" font-size=\"16\" fill=\"#ea580c\">Home to Post office: ? m</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ Nhà - Chợ 2 km - Bưu điện 600 m hỏi tổng mét",
    "en": "Route Home - Market 2 km - Post 600 m asking total metres"
   }
  }
 },
 "prompts": {
  "p-error": "Bạn Bi viết 1 km > 1 000 m. Bi sai ở đâu?"
 },
 "optionPics": {
  "p-unit": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"24\" width=\"112\" height=\"64\" rx=\"10\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"66\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">km</text><rect x=\"96\" y=\"88\" width=\"8\" height=\"36\" fill=\"#475569\"/></svg>",
    "alt": {
     "vi": "Biển báo giao thông ghi km",
     "en": "Green road sign labelled km"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"22\" y=\"34\" width=\"156\" height=\"68\" rx=\"8\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M36,34V52 M46,34V46 M56,34V46 M66,34V46 M76,34V46 M86,34V52 M96,34V46 M106,34V46 M116,34V46 M126,34V46 M136,34V52 M146,34V46 M156,34V46 M166,34V46\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"100\" y=\"86\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">mm</text></svg>",
    "alt": {
     "vi": "Thước chia vạch nhỏ ghi mm",
     "en": "Ruler zoom showing mm"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"92\" cy=\"70\" r=\"42\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"92\" cy=\"70\" r=\"26\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"92\" y=\"102\" width=\"76\" height=\"12\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M108,102V108 M124,102V108 M140,102V108 M156,102V108\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"92\" y=\"79\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">m</text></svg>",
    "alt": {
     "vi": "Thước cuộn ghi m",
     "en": "Tape measure labelled m"
    }
   }
  ]
 },
 "cards": {
  "r-mm": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"34\" y=\"64\" width=\"332\" height=\"40\" rx=\"6\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"67\" y1=\"64\" x2=\"67\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"100\" y1=\"64\" x2=\"100\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"133\" y1=\"64\" x2=\"133\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"166\" y1=\"64\" x2=\"166\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"199\" y1=\"64\" x2=\"199\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"232\" y1=\"64\" x2=\"232\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"265\" y1=\"64\" x2=\"265\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"298\" y1=\"64\" x2=\"298\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"331\" y1=\"64\" x2=\"331\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"158\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">1 m = 1 000 mm</text></svg>",
   "alt": {
    "vi": "Thước 1 m = 1 000 mm",
    "en": "Metre stick showing 1 m = 1 000 mm"
   }
  },
  "r-equal": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"40\" y=\"42\" width=\"320\" height=\"40\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"200\" y=\"70\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">2 km</text><text x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">=</text><rect x=\"40\" y=\"134\" width=\"320\" height=\"40\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">2 000 m</text></svg>",
   "alt": {
    "vi": "Hai đoạn đường bằng nhau 2 km = 2 000 m",
    "en": "Two equal road bars 2 km = 2 000 m"
   }
  },
  "r-zero": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"32\" y=\"74\" width=\"86\" height=\"72\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"75\" y=\"118\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">km</text><rect x=\"282\" y=\"74\" width=\"86\" height=\"72\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"325\" y=\"118\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">m</text><line x1=\"126\" y1=\"92\" x2=\"266\" y2=\"92\" stroke=\"#94a3b8\" stroke-width=\"3\"/><polygon points=\"274,92 266,95.6 266,88.4\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thêm 000</text><text class=\"en\" x=\"200\" y=\"69\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Add 000</text></g><line x1=\"274\" y1=\"132\" x2=\"134\" y2=\"132\" stroke=\"#94a3b8\" stroke-width=\"3\"/><polygon points=\"126,132 134,128.4 134,135.6\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bỏ 000</text><text class=\"en\" x=\"200\" y=\"199\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Drop 000</text></g></svg>",
   "alt": {
    "vi": "Mũi tên đổi km sang m thêm 000 và ngược lại bỏ 000",
    "en": "Arrows converting km to m (+000) and m to km (-000)"
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-len-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp bốn độ dài sau từ ngắn nhất đến dài nhất.",
     "en": "Order these four lengths from shortest to longest."
    },
    "explain": {
     "vi": "Đổi cùng đơn vị rồi xếp: 8 mm < 500 m < 1 200 m < 2 000 m.",
     "en": "Convert to compare: 8 mm < 500 m < 1 200 m (1 km 200 m) < 2 000 m (2 km)."
    },
    "items": [
     {
      "text": {
       "vi": "8 mm",
       "en": "8 mm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"34\" width=\"172\" height=\"72\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"79\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">8 mm</text></svg>",
      "alt": {
       "vi": "Hạt gạo nhỏ ghi 8 mm",
       "en": "Tiny rice grain labelled 8 mm"
      }
     },
     {
      "text": {
       "vi": "500 m",
       "en": "500 m"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"34\" width=\"172\" height=\"72\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"79\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">500 m</text></svg>",
      "alt": {
       "vi": "Đoạn đường ngắn ghi 500 m",
       "en": "Short road labelled 500 m"
      }
     },
     {
      "text": {
       "vi": "1 km 200 m",
       "en": "1 km 200 m"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"34\" width=\"172\" height=\"72\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"79\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">1 km 200 m</text></svg>",
      "alt": {
       "vi": "Biển chỉ đường ghi 1 km 200 m",
       "en": "Road sign reading 1 km 200 m"
      }
     },
     {
      "text": {
       "vi": "2 km",
       "en": "2 km"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"34\" width=\"172\" height=\"72\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"79\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">2 km</text></svg>",
      "alt": {
       "vi": "Cột mốc đường ghi 2 km",
       "en": "Milestone labelled 2 km"
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Mi-li-mét rất bé, 8 mm nhỏ hơn nhiều so với 1 m.",
     "en": "Millimetres are tiny, so 8 mm is much shorter than 1 m."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Nhà Hà cách trường 1 km 500 m, nhà Khôi cách 1 400 m. Nhà ai gần hơn? Vì sao?",
   "en": "Ha lives 1 km 500 m from school. Khoi lives 1 400 m away. Whose home is closer? Explain how you compare."
  },
  "points": [
   {
    "vi": "Đổi 1 km 500 m thành 1 500 m để cùng đơn vị.",
    "en": "Convert 1 km 500 m into 1 500 m to match units."
   },
   {
    "vi": "Vì 1 400 m < 1 500 m nên nhà Khôi gần trường hơn.",
    "en": "Since 1 400 m < 1 500 m, Khoi lives closer to school."
   }
  ],
  "model": {
   "vi": "Con đổi 1 km 500 m = 1 500 m. So sánh thấy 1 400 m bé hơn 1 500 m. Vậy nhà Khôi gần trường hơn nhà Hà.",
   "en": "Convert 1 km 500 m to 1 500 m. Compare and see 1 400 m is less than 1 500 m. So Khoi lives closer to school."
  },
  "explain": {
   "vi": "Muốn so sánh hai độ dài khác đơn vị, con phải đổi chúng về cùng một đơn vị trước.",
   "en": "To compare two lengths in different units, always convert them to the same unit first."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"148,34 200,10 252,34\" fill=\"#fca5a5\" stroke=\"#b91c1c\" stroke-width=\"2\"/><rect x=\"152\" y=\"34\" width=\"96\" height=\"52\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Trường</text><text class=\"en\" x=\"200\" y=\"81\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">School</text></g><polygon points=\"12,108 64,84 116,108\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"6\" y=\"108\" width=\"116\" height=\"62\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"64\" y=\"132\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Nhà Hà</text><text class=\"en\" x=\"64\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" fill=\"#1e40af\">Ha's home</text></g><polygon points=\"274,108 332,84 390,108\" fill=\"#fdba74\" stroke=\"#ea580c\" stroke-width=\"2\"/><rect x=\"264\" y=\"108\" width=\"132\" height=\"62\" rx=\"6\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"332\" y=\"132\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">Nhà Khôi</text><text class=\"en\" x=\"332\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" fill=\"#9a3412\">Khoi's home</text></g><line x1=\"88\" y1=\"84\" x2=\"148\" y2=\"54\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"152,52 142,51 146,59\" fill=\"#2563eb\"/><line x1=\"308\" y1=\"84\" x2=\"252\" y2=\"54\" stroke=\"#ea580c\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><polygon points=\"248,52 254,59 258,51\" fill=\"#ea580c\"/><text x=\"82\" y=\"200\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">1 km 500 m</text><text x=\"320\" y=\"200\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">1 400 m</text><circle cx=\"200\" cy=\"174\" r=\"22\" fill=\"#ea580c\"/><text x=\"200\" y=\"183\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Trường ở giữa với khoảng cách nhà Hà 1 km 500 m và nhà Khôi 1 400 m",
    "en": "School in centre with Ha 1 km 500 m and Khoi 1 400 m"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
