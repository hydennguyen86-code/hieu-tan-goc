/* CHỜ ĐỐI CHIẾU SGK
 * m5-measure-decimals — 2 m 5 cm là mấy mét? (Toán 5 · Viết số đo bằng số thập phân).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Hook figure: Ribbon of 3 m 7 cm beside a 4-column table (m, dm, cm) ---------- */
  var figHook = (function () {
    var s = '';
    /* Ribbon graphic */
    s += '<path d="M26,46 Q120,24 210,46 T374,46 L362,68 Q270,46 180,68 T26,68 Z" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/>';
    s += T(200, 108, 'Dải ruy-băng dài 3 m 7 cm', 'Ribbon length: 3 m 7 cm', { size: 22, weight: 800, fill: INK });
    /* Place-value boxes with empty dm slot */
    s += '<rect x="52" y="148" width="84" height="50" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="94" y="181" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">3 m</text>';
    s += '<rect x="158" y="148" width="84" height="50" rx="8" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2" stroke-dasharray="5 3"/>';
    s += '<text x="200" y="181" text-anchor="middle" font-size="22" font-weight="800" fill="' + AMBER + '">? dm</text>';
    s += '<rect x="264" y="148" width="84" height="50" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="306" y="181" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">7 cm</text>';
    return card(s, 214);
  })();

  /* ---------- Chain (4 visual cards) ---------- */
  function txt(x, y, s, size, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + fill + '">' + s + '</text>'; }
  /** A bar of 1 metre cut into 10 dm; "full" whole dm are coloured, then "part" tenths of the next dm. */
  function metre(x, y, w, h, full, part, col) {
    var g = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#ffffff"/>';
    g += '<rect x="' + x + '" y="' + y + '" width="' + (w * (full + part) / 10) + '" height="' + h + '" fill="' + col + '"/>';
    for (var i = 1; i < 10; i++) g += '<line x1="' + (x + i * w / 10) + '" y1="' + y + '" x2="' + (x + i * w / 10) + '" y2="' + (y + h) + '" stroke="' + INK + '" stroke-width="1"/>';
    return g + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  function clock(x, y, r) {
    var g = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>';
    for (var i = 0; i < 12; i++) g += '<line x1="' + x + '" y1="' + (y - r + 3) + '" x2="' + x + '" y2="' + (y - r + 9) + '" stroke="' + INK + '" stroke-width="2.5" transform="rotate(' + i * 30 + ' ' + x + ' ' + y + ')"/>';
    return g + '<path d="M' + x + ',' + (y - r * 0.62) + ' V' + y + ' H' + (x + r * 0.42) + '" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>';
  }
  var picChain1 = (function () {
    var s = T(200, 32, '1 m = 100 cm', '1 m = 100 cm', { size: 22, weight: 800, fill: INK }) + metre(30, 46, 340, 34, 0, 0.5, '#60a5fa');
    s += '<path d="M38,104 V86" stroke="' + BLUE + '" stroke-width="3"/>' + '<text x="26" y="126" font-size="22" font-weight="800" fill="' + BLUE + '">5 cm = 5/100 m</text>';
    return card(s, 146);
  })();

  var picChain2 = (function () {
    var s = '';
    s += '<rect x="34" y="22" width="96" height="54" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="82" y="57" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">m: 2</text>';
    s += '<rect x="152" y="22" width="96" height="54" rx="8" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += '<text x="200" y="57" text-anchor="middle" font-size="22" font-weight="800" fill="' + AMBER + '">dm: 0</text>';
    s += '<rect x="270" y="22" width="96" height="54" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="318" y="57" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">cm: 5</text>';
    s += T(200, 114, 'Cột trống giữa phải viết số 0', 'Empty middle column needs 0', { size: 22, weight: 800, fill: AMBER });
    return card(s, 158);
  })();

  var picChain3 = (function () {
    var s = metre(20, 50, 170, 34, 10, 0, '#86efac') + metre(210, 50, 170, 34, 3, 0, '#fbbf24');
    s += T(105, 36, '1 m', '1 m', { size: 22, weight: 800, fill: GREEN }) + T(236, 36, '3 dm', '3 dm', { size: 22, weight: 800, fill: AMBER });
    return card(s + T(200, 122, '1,3 m = 1 m 30 cm', '1.3 m = 1 m 30 cm', { size: 24, weight: 800, fill: INK }), 160);
  })();

  var picChain4 = (function () {
    var s = metre(20, 44, 200, 34, 0, 0, '#ffffff') + T(120, 110, '1 m = 10 dm', '1 m = 10 dm', { size: 22, weight: 800, fill: GREEN });
    s += clock(312, 58, 40) + T(312, 128, '1 giờ = 60 phút', '1 hour = 60 min', { size: 22, weight: 800, fill: RED });
    return card(s, 164);
  })();

  /* ---------- Question figures ---------- */
  var figC1 = (function () {
    var s = '';
    /* Tablecloth illustration */
    s += '<rect x="34" y="28" width="332" height="84" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<line x1="34" y1="92" x2="366" y2="92" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += '<text x="200" y="72" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">2 m 9 cm</text>';
    s += T(200, 146, 'Viết theo đơn vị mét (m)', 'Write in metres (m)', { size: 22, weight: 800, fill: INK });
    return card(s, 190);
  })();

  var figC2 = (function () {
    var s = '';
    /* Sugar bag illustration */
    s += '<path d="M134,34 L266,34 L282,126 L118,126 Z" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += '<rect x="148" y="22" width="104" height="14" rx="4" fill="#d97706"/>';
    s += '<text x="200" y="92" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">3 kg 40 g</text>';
    s += T(200, 158, 'Viết theo đơn vị ki-lô-gam (kg)', 'Write in kilograms (kg)', { size: 21, weight: 800, fill: AMBER });
    return card(s, 200);
  })();

  var figP1 = (function () {
    var s = '<rect x="60" y="24" width="74" height="16" rx="4" fill="' + BLUE + '"/><path d="M72,40 H122 V54 Q144,64 144,84 V164 Q144,174 134,174 H60 Q50,174 50,164 V84 Q50,64 72,54 Z" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<rect x="50" y="96" width="94" height="40" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2"/>' + T(97, 124, '1,35 l', '1.35 l', { size: 22, weight: 800, fill: BLUE });
    s = s.replace('height="40" fill="#ffffff"', 'height="58" fill="#ffffff"');
    return card(s + T(272, 96, '1 l và mấy ml?', '1 l and how many ml?', { size: 22, weight: 800, fill: INK }), 192);
  })();

  var figP2 = (function () {
    var s = T(200, 32, 'Lan viết: 4,05 kg', 'Lan writes: 4.05 kg', { size: 22, weight: 800, fill: RED });
    [['kg', 'kg', '4'], ['trăm g', '100 g', '0'], ['chục g', '10 g', '5'], ['g', 'g', '']].forEach(function (c, i) {
      var x = 14 + i * 95;
      s += '<rect x="' + x + '" y="72" width="87" height="106" rx="8" fill="#ffffff" stroke="' + SLATE + '" stroke-width="2"/>' + T(x + 43, 98, c[0], c[1], { size: 22, weight: 700, fill: SLATE }) + txt(x + 43, 162, c[2], 30, INK);
    });
    return card(s, 192);
  })();

  var figP3 = (function () {
    var s = '';
    /* Rice bag 2,75 kg minus 50 g */
    s += '<rect x="34" y="28" width="160" height="84" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += T(114, 66, '2,75 kg', '2.75 kg', { size: 24, weight: 800, fill: GREEN });
    s += '<rect x="218" y="28" width="148" height="84" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += T(292, 66, 'Bớt 50 g', 'Take away 50 g', { size: 22, weight: 800, fill: AMBER });
    s += T(200, 148, 'Chữ số nào trong số đo thay đổi?', 'Which digit in the number changes?', { size: 20, weight: 800, fill: INK });
    return card(s, 190);
  })();

  var figP4 = (function () {
    var s = '';
    [['1 kg 380 g', '1 kg 380 g', BLUE, '#dbeafe'], ['1,4 kg', '1.4 kg', GREEN, '#dcfce7'], ['1 350 g', '1 350 g', AMBER, '#fef3c7']].forEach(function (b, i) {
      var x = 10 + i * 130;
      s += '<path d="M' + (x + 38) + ',28 H' + (x + 82) + ' L' + (x + 72) + ',44 Q' + (x + 112) + ',70 ' + (x + 108) + ',124 H' + (x + 12) + ' Q' + (x + 8) + ',70 ' + (x + 48) + ',44 Z" fill="' + b[3] + '" stroke="' + b[2] + '" stroke-width="2.5"/>';
      s += T(x + 60, 154, b[0], b[1], { size: 22, weight: 800, fill: b[2] });
    });
    return card(s, 188);
  })();

  var figA1 = (function () {
    var s = '';
    /* Digital market scale showing 0,65 kg */
    s += '<rect x="110" y="20" width="180" height="18" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>';
    s += '<rect x="182" y="38" width="36" height="16" fill="#94a3b8"/>';
    s += '<rect x="86" y="54" width="228" height="74" rx="12" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>';
    s += '<rect x="106" y="66" width="188" height="50" rx="6" fill="#0f766e"/>';
    s += T(200, 92, '0,65 kg', '0.65 kg', { size: 24, weight: 800, fill: '#ffffff' });
    s += T(200, 158, 'Chia đều thành 5 phần ăn', 'Share equally into 5 portions', { size: 21, weight: 800, fill: INK });
    return card(s, 200);
  })();

  var figA2 = (function () {
    var s = '';
    /* Box needing at least 2 m 35 cm rope + 3 coils */
    s += '<rect x="24" y="20" width="352" height="52" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(200, 44, 'Cần ít nhất: 2 m 35 cm', 'Need at least: 2 m 35 cm', { size: 20, weight: 800, fill: BLUE });
    var coils = [
      { cx: 76, vi: '2,3 m', en: '2.3 m', col: AMBER },
      { cx: 200, vi: '2,08 m', en: '2.08 m', col: RED },
      { cx: 324, vi: '2,4 m', en: '2.4 m', col: GREEN }
    ];
    coils.forEach(function (c) {
      s += '<circle cx="' + c.cx + '" cy="116" r="26" fill="none" stroke="' + c.col + '" stroke-width="6"/>';
      s += '<circle cx="' + c.cx + '" cy="116" r="14" fill="none" stroke="' + c.col + '" stroke-width="3"/>';
      s += T(c.cx, 168, c.vi, c.en, { size: 20, weight: 800, fill: INK });
    });
    return card(s, 208);
  })();

  /* ---------- Summary 4-box map ---------- */
  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10, y: 12, col: BLUE, bg: '#e0f2fe', vi: '1. Hai đơn vị', en: '1. Two units', v2: 'gộp thành 1 số', e2: 'write as 1 decimal', pic: txt(103, 92, '2 m 5 cm', 22, INK) + T(103, 120, '= 2,05 m', '= 2.05 m', { size: 24, weight: 800, fill: BLUE }) },
      { x: 204, y: 12, col: AMBER, bg: '#fef3c7', vi: '2. Cột trống', en: '2. Empty slot', v2: 'nhớ viết số 0', e2: 'write a 0 in it', pic: [['2', '#ffffff'], ['0', '#fcd34d'], ['5', '#ffffff']].map(function (d, k) { return '<rect x="' + (222 + k * 52) + '" y="78" width="46" height="52" rx="6" fill="' + d[1] + '" stroke="' + AMBER + '" stroke-width="2.5"/>' + txt(245 + k * 52, 114, d[0], 28, INK); }).join('') },
      { x: 10, y: 214, col: GREEN, bg: '#dcfce7', vi: '3. Đổi ngược', en: '3. Reverse', v2: 'đọc từng hàng', e2: 'read each place', pic: metre(20, 284, 78, 30, 10, 0, '#86efac') + metre(108, 284, 78, 30, 3, 0, '#fbbf24') },
      { x: 204, y: 214, col: RED, bg: '#fee2e2', vi: '4. Tránh bẫy', en: '4. Watch out', v2: '1 giờ = 60 phút', e2: '1 hour = 60 min', pic: clock(297, 304, 32) }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 32, b.vi, b.en, { size: 21, weight: 800, fill: b.col });
      s += T(b.x + 93, b.y + 158, b.v2, b.e2, { size: 20, weight: 700, fill: INK });
      s += b.pic;
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm5-measure-decimals',
    version: 1,
    minutes: 25,
    summary: q('Viết số đo độ dài, khối lượng, dung tích dưới dạng số thập phân, giữ đúng chữ số 0 ở cột trống và đổi ngược.',
      'Write length, mass, and capacity measures as decimals, keep placeholder zeros, and convert back.'),

    terms: [
      { vi: 'số đo thập phân', en: 'decimal measurement', note: q('viết số đo gồm hai đơn vị thành một số theo đơn vị lớn', 'writing a two-unit measurement as one number in the larger unit') },
      { vi: 'chữ số 0 giữ cột', en: 'placeholder zero', note: q('chữ số 0 đặt vào cột đơn vị trống giữa hai đơn vị (như 2 m 5 cm = 2,05 m)', 'the zero placed in an empty middle column (like 2 m 5 cm = 2.05 m)') },
      { vi: 'đổi ngược số đo', en: 'reverse conversion', note: q('tách một số thập phân về lại hai đơn vị (như 1,3 m = 1 m 30 cm)', 'splitting a decimal measure back into two units (like 1.3 m = 1 m 30 cm)') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán 5: Viết số đo độ dài, khối lượng dưới dạng số thập phân', 'Grade 5 Maths: Measures as decimals (Vietnamese)'),
        url: search('Toán lớp 5 viết các số đo độ dài khối lượng dưới dạng số thập phân') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đổi đơn vị đo lường bằng số thập phân (tiếng Anh)', 'Converting metric units with decimals (English)'),
        url: search('converting metric units using decimals primary maths') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Lan đo dải ruy-băng trang trí lớp dài 3 m 7 cm và muốn ghi gọn theo đơn vị mét (m).',
          'Lan measures a classroom ribbon as 3 m 7 cm and wants to record it neatly in metres (m).'),
        figure: { svg: figHook, alt: q('Dải ruy-băng dài 3 m 7 cm phía trên ba ô đơn vị: 3 m, ? dm và 7 cm.', 'A 3 m 7 cm ribbon above three unit boxes: 3 m, ? dm, and 7 cm.') },
        prompt: q('Khi viết 3 m 7 cm thành số thập phân theo đơn vị mét, vì sao phải ghi số 0 ở cột đề-xi-mét?',
          'When writing 3 m 7 cm as a decimal in metres, why must you put a 0 in the decimetre column?'),
        options: [
          { text: q('Vì 7 cm lớn hơn 1 đề-xi-mét', 'Because 7 cm is bigger than 1 dm') },
          { text: q('Vì không có dm lẻ, 7 cm là 7/100 m', 'Because there are 0 dm and 7 cm is 7/100 m') },
          { text: q('Vì mọi số đo mét đều cần số 0', 'Because every metre number needs a 0') }
        ],
        answer: 1,
        reveal: q('Giữa mét và xăng-ti-mét có cột đề-xi-mét đang trống, nên phải đặt số 0 giữ cột: 3 m 7 cm = 3,07 m.',
          'Between metres and centimetres the decimetre column is empty, so 0 holds its place: 3 m 7 cm = 3.07 m.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Thước & Cột đơn vị:** đặt chữ số vào từng cột (nhớ bấm 0 vào cột trống) rồi bấm **Kiểm tra**; sau đó vào **Đoán trước**.',
          '**Ruler & Columns:** enter digits in each column (tap 0 for blanks) then tap **Check**; next open **Predict**.'),
        widget: 'm5-measure-decimals/ruler',
        tasks: [
          { id: 't-forward', auto: true, text: q('Viết đúng ít nhất **1 đề đổi xuôi** sang số thập phân trên thước.', 'Solve at least **1 forward** decimal task on the ruler.') },
          { id: 't-reverse', auto: true, text: q('Làm xong **1 đề đổi ngược** (Đề 5 hoặc Đề 6): điền cột rồi trả lời câu hỏi.', 'Finish **1 reverse** task (Task 5 or Task 6): fill the columns, then answer the question.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán trước**, đoán giữa 2 m 5 cm và 2,5 m rồi xem hai đoạn dây.', 'Open **Predict**, compare 2 m 5 cm and 2.5 m, then view both ropes.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Viết số đo bằng số thập phân', 'Writing measures as decimals'), items: [
            { svg: picChain1, alt: q('Thanh 1 m chia 10 phần; đoạn xanh 5 cm là 5/100 m.', 'A 1 m bar in 10 parts; the blue 5 cm piece is 5/100 m.'),
              text: q('Đổi phần đơn vị nhỏ thành phân số của đơn vị lớn.', 'Turn the smaller unit into a fraction of the larger one.') },
            { svg: picChain2, alt: q('Bảng ba cột m: 2, dm: 0, cm: 5.', 'Three columns showing m: 2, dm: 0, cm: 5.'),
              text: q('Cột đơn vị ở giữa bị trống phải viết chữ số 0.', 'Any empty column in the middle must hold a 0.') },
            { svg: picChain3, alt: q('Đổi ngược 1,3 m bằng 1 m 3 dm bằng 1 m 30 cm.', 'Reversing 1.3 m into 1 m 3 dm or 1 m 30 cm.'),
              text: q('Đổi ngược: 1,3 m là 1 m 3 dm hay 1 m 30 cm.', 'Reverse: 1.3 m is 1 m 3 dm or 1 m 30 cm.') },
            { svg: picChain4, alt: q('Thanh 1 m chia 10 dm cạnh mặt đồng hồ 1 giờ = 60 phút.', 'A 1 m bar cut into 10 dm beside a clock: 1 hour = 60 minutes.'),
              text: q('Mỗi cột gấp cột sau 10 lần. Giờ và phút thì không như vậy.', 'Each column is 10 times the next. Hours and minutes are not like that.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“2 m 5 cm viết thành 2,5 m.”** Sai! Số 5 ở hàng phần mười là 5 dm = 50 cm; đúng phải là 2,05 m.',
            '**“2 m 5 cm is written 2.5 m.”** Wrong! A 5 in the tenths place means 5 dm = 50 cm; it must be 2.05 m.') },

          { type: 'check', question: { id: 'm5md-c1', type: 'mcq',
            prompt: q('Chiếc khăn trải bàn dài 2 m 9 cm. Viết độ dài đó theo đơn vị mét là bao nhiêu?',
              'A tablecloth is 2 m 9 cm long. How is that written in metres?'),
            figure: { svg: figC1, alt: q('Chiếc khăn trải bàn ghi độ dài 2 m 9 cm cần đổi sang mét.', 'A tablecloth labelled 2 m 9 cm to convert into metres.') },
            options: [
              { text: q('2,09 m', '2.09 m'), correct: true, feedback: { vi: 'Đúng rồi. 9 cm = 9/100 m = 0,09 m, nên 2 m 9 cm = 2,09 m.', en: 'Right. 9 cm = 9/100 m = 0.09 m, so 2 m 9 cm = 2.09 m.' } },
              { text: q('2,9 m', '2.9 m'), feedback: { vi: 'Trong 2,9 m, chữ số 9 đứng ở cột dm hay cột cm?', en: 'In 2.9 m, is the 9 in the dm column or the cm column?' } },
              { text: q('2,009 m', '2.009 m'), feedback: { vi: 'Chữ số 9 này ở hàng phần nghìn. Một phần nghìn của mét là đơn vị nào?', en: 'This 9 is in the thousandths place. Which unit is a thousandth of a metre?' } }
            ],
            explain: q('Vì 1 m = 100 cm nên 9 cm = 0,09 m; ghép với 2 m được 2,09 m.',
              'Since 1 m = 100 cm, 9 cm = 0.09 m; together with 2 m that gives 2.09 m.') } },

          { type: 'check', question: { id: 'm5md-c2', type: 'mcq',
            prompt: q('Một túi đường cân nặng 3 kg 40 g. Viết khối lượng đó theo đơn vị ki-lô-gam là bao nhiêu?',
              'A bag of sugar weighs 3 kg 40 g. How is that written in kilograms?'),
            figure: { svg: figC2, alt: q('Túi đường ghi 3 kg 40 g cần đổi sang đơn vị ki-lô-gam.', 'A bag of sugar labelled 3 kg 40 g to convert into kilograms.') },
            options: [
              { text: q('3,4 kg', '3.4 kg'), feedback: { vi: 'Con nhớ 1 kg = 1 000 g: 0,4 kg ứng với 400 g chứ không phải 40 g.', en: 'Remember 1 kg = 1 000 g: 0.4 kg equals 400 g, not 40 g.' } },
              { text: q('3,004 kg', '3.004 kg'), feedback: { vi: 'Chữ số 4 ở hàng phần nghìn chỉ là 4 g; con xem 40 g chiếm cột nào.', en: 'A 4 in the thousandths place is only 4 g; check where 40 g belongs.' } },
              { text: q('3,04 kg', '3.04 kg'), correct: true, feedback: { vi: 'Đúng rồi. 40 g = 40/1 000 kg = 0,04 kg, nên 3 kg 40 g = 3,04 kg.', en: 'Exactly. 40 g = 40/1 000 kg = 0.04 kg, so 3 kg 40 g = 3.04 kg.' } }
            ],
            explain: q('1 kg = 1 000 g nên 40 g = 0,040 kg = 0,04 kg; vậy 3 kg 40 g = 3,04 kg.',
              '1 kg = 1 000 g, so 40 g = 0.040 kg = 0.04 kg; thus 3 kg 40 g = 3.04 kg.') } }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Gộp hai đơn vị thành số thập phân; 2. Viết 0 vào cột trống; 3. Đổi ngược 1,3 m = 1 m 30 cm; 4. Cẩn thận 1 giờ = 60 phút.',
            '4-box summary: 1. Combine two units; 2. Put 0 in empty slots; 3. Reverse 1.3 m = 1 m 30 cm; 4. 1 hour = 60 min.'),
          caption: q('Bốn điều cần nhớ khi viết số đo bằng số thập phân.', 'Four key ideas for decimal measurements.') },
        keyPoints: [
          { svg: picChain1, alt: q('Đổi phần nhỏ ra phân số của đơn vị lớn.', 'Turn small unit into a fraction.'),
            text: q('Đổi phần nhỏ thành phân số.', 'Convert small part to fraction.') },
          { svg: picChain2, alt: q('Cột đơn vị trống đặt chữ số 0.', 'Empty middle column gets a 0.'),
            text: q('Cột trống giữa phải viết số 0.', 'Put 0 in any empty column.') },
          { svg: picChain3, alt: q('Đổi ngược 1,3 m ra 1 m 30 cm.', 'Reverse 1.3 m into 1 m 30 cm.'),
            text: q('Đổi ngược: đọc đúng từng hàng.', 'Reverse by reading each place.') },
          { svg: picChain4, alt: q('1 m = 10 dm, còn 1 giờ = 60 phút.', '1 m = 10 dm, but 1 hour = 60 minutes.'),
            text: q('1 giờ = 60 phút, không phải 100.', '1 hour is 60 min, not 100.') }
        ],
        links: [
          { lesson: 'm5-decimals', note: q('Khi so sánh số đo thập phân, ta so từng hàng từ trái sang phải như ở bài Số thập phân, không đếm xem số nào nhiều chữ số hơn.', 'Compare decimal measures place by place from left to right, just like in Decimals, rather than counting digits.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions) */
      practice: {
        questions: [
          { id: 'm5md-p1', type: 'mcq', kind: 'compute',
            prompt: q('Chai nước ghi 1,35 l. Đó là 1 l và bao nhiêu mi-li-lít?', 'A water bottle says 1.35 l. That is 1 l and how many millilitres?'),
            figure: { svg: figP1, alt: q('Chai nước có nhãn 1,35 l.', 'A water bottle labelled 1.35 l.') },
            options: [
              { text: q('35 ml', '35 ml'), feedback: q('1 l = 1 000 ml. Chữ số 3 ngay sau dấu phẩy là mấy trăm mi-li-lít?', '1 l = 1 000 ml. How many hundred millilitres is the 3 right after the point?') },
              { text: q('350 ml', '350 ml'), correct: true, feedback: q('Đúng rồi. 0,35 l = 0,350 l = 350 ml.', 'Right. 0.35 l = 0.350 l = 350 ml.') },
              { text: q('305 ml', '305 ml'), feedback: q('Con đặt 3 và 5 vào cột trăm ml, chục ml, rồi xem cột nào còn trống.', 'Put 3 and 5 into the 100 ml and 10 ml columns, then see which column is empty.') }
            ],
            explain: q('1 l = 1 000 ml nên sau dấu phẩy có ba cột: 1,35 l = 1,350 l = 1 l 350 ml.', '1 l = 1 000 ml, so there are three columns after the point: 1.35 l = 1.350 l = 1 l 350 ml.') },

          { id: 'm5md-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Bao gạo nặng 4 kg 5 g. Lan viết là 4,05 kg. Lan viết đúng chưa?', 'A sack of rice weighs 4 kg 5 g. Lan writes 4.05 kg. Is Lan right?'),
            figure: { svg: figP2, alt: q('Bốn cột kg, trăm g, chục g, g. Lan đặt 4, 0, 5; cột g còn trống.', 'Four columns: kg, 100 g, 10 g, g. Lan put 4, 0, 5; the g column is empty.') },
            options: [
              { text: q('Chưa, phải là 4,005 kg', 'No, it is 4.005 kg'), correct: true, feedback: q('Đúng rồi. Trăm gam và chục gam đều trống nên cần hai chữ số 0.', 'Right. The 100 g and 10 g columns are both empty, so two zeros are needed.') },
              { text: q('Chưa, phải là 4,5 kg', 'No, it is 4.5 kg'), feedback: q('Trong 4,5 kg, chữ số 5 là 5 trăm gam. Bao gạo lẻ mấy gam?', 'In 4.5 kg, the 5 means 5 hundred grams. How many extra grams does the sack have?') },
              { text: q('Đúng, vì có số 0 ở giữa', 'Yes, it has a 0 inside'), feedback: q('Con nhìn cột Lan đặt chữ số 5. Cột ấy là gam hay chục gam?', 'Look at the column where Lan put the 5. Is it grams or tens of grams?') }
            ],
            explain: q('1 kg = 1 000 g nên 5 g = 5/1 000 kg = 0,005 kg. Vậy 4 kg 5 g = 4,005 kg. Còn 4,05 kg là 4 kg 50 g.', '1 kg = 1 000 g, so 5 g = 5/1 000 kg = 0.005 kg. So 4 kg 5 g = 4.005 kg, while 4.05 kg is 4 kg 50 g.') },

          { id: 'm5md-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Một túi gạo nặng 2,75 kg. Nếu xúc bớt ra 50 g thì chữ số nào trong 2,75 thay đổi?',
              'A bag of rice weighs 2.75 kg. If you scoop out 50 g, which digit in 2.75 changes?'),
            figure: { svg: figP3, alt: q('Túi gạo 2,75 kg đặt cạnh khung bớt 50 g.', 'A 2.75 kg rice bag beside a box saying take away 50 g.') },
            options: [
              { text: q('Chữ số 2 thành 1', 'The 2 becomes 1'), feedback: { vi: '50 g nhỏ hơn 1 kg rất nhiều nên phần nguyên 2 kg chưa thay đổi.', en: '50 g is much less than 1 kg, so the 2 kg whole part stays.' } },
              { text: q('Chữ số 7 thành 2', 'The 7 becomes 2'), feedback: { vi: 'Chữ số 7 đứng ở cột trăm gam. 50 g có đủ một trăm gam không?', en: 'The 7 is in the 100 g column. Does 50 g make a whole 100 g?' } },
              { text: q('Chữ số 5 thành 0', 'The 5 becomes 0'), correct: true, feedback: { vi: 'Đúng rồi. 50 g = 0,05 kg nên 2,75 − 0,05 = 2,70 kg; chữ số 5 đổi thành 0.', en: 'Right. 50 g = 0.05 kg, so 2.75 − 0.05 = 2.70 kg; the digit 5 changes to 0.' } }
            ],
            explain: q('Vì 50 g = 0,05 kg nên trừ 50 g làm giảm 5 ở hàng phần trăm: 2,75 kg còn 2,70 kg.',
              'Since 50 g = 0.05 kg, subtracting 50 g reduces the hundredths digit 5 to 0, leaving 2.70 kg.') },

          { id: 'm5md-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Số thập phân: ba túi đậu nặng 1 kg 380 g; 1,4 kg và 1 350 g. Túi nào nặng nhất?', 'Connecting to Decimals: three bags of beans weigh 1 kg 380 g, 1.4 kg and 1 350 g. Which is heaviest?'),
            figure: { svg: figP4, alt: q('Ba túi đậu ghi 1 kg 380 g, 1,4 kg và 1 350 g.', 'Three bags of beans marked 1 kg 380 g, 1.4 kg and 1 350 g.') },
            options: [
              { text: q('Túi 1 kg 380 g', 'The 1 kg 380 g bag'), feedback: q('Con viết cả ba số đo theo ki-lô-gam rồi so từng hàng từ trái sang.', 'Write all three in kilograms, then compare place by place from the left.') },
              { text: q('Túi 1,4 kg', 'The 1.4 kg bag'), correct: true, feedback: q('Đúng rồi. 1,4 kg = 1 400 g, nặng hơn 1 380 g và 1 350 g.', 'Right. 1.4 kg = 1 400 g, more than 1 380 g and 1 350 g.') },
              { text: q('Túi 1 350 g', 'The 1 350 g bag'), feedback: q('Số 1 350 trông lớn vì tính bằng gam. Con đổi ra ki-lô-gam xem.', '1 350 looks big because it counts grams. Change it into kilograms.') }
            ],
            explain: q('Viết theo ki-lô-gam: 1,38 kg; 1,4 kg; 1,35 kg. Hàng phần mười: 4 lớn hơn 3, nên túi 1,4 kg nặng nhất.', 'In kilograms: 1.38 kg, 1.4 kg, 1.35 kg. In the tenths place 4 is more than 3, so the 1.4 kg bag is heaviest.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Ở chợ hay tiệm vật liệu, số đo thường ghi bằng số thập phân. Biết đổi xuôi, đổi ngược thì con mua đúng thứ mình cần.',
          'At markets and hardware shops, weights and lengths are shown as decimals. Converting both ways helps you shop accurately.'),
        questions: [
          { id: 'm5md-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Cân điện tử ở chợ hiện 0,65 kg thịt bò. Nếu chia đều thành 5 phần ăn thì mỗi phần nặng bao nhiêu gam?',
              'A market digital scale reads 0.65 kg of beef. Shared equally into 5 portions, how many grams is each portion?'),
            figure: { svg: figA1, alt: q('Cân điện tử hiện 0,65 kg và chia đều thành 5 phần ăn.', 'A digital scale reading 0.65 kg to be shared equally into 5 portions.') },
            options: [
              { text: q('130 g', '130 g'), correct: true, feedback: { vi: 'Đúng rồi. Đổi 0,65 kg = 650 g, rồi chia 5 được 130 g mỗi phần.', en: 'Right. Convert 0.65 kg = 650 g, then 650 ÷ 5 = 130 g per portion.' } },
              { text: q('13 g', '13 g'), feedback: { vi: '5 phần, mỗi phần 13 g thì cả miếng thịt nặng bao nhiêu? So với 0,65 kg xem.', en: 'If 5 portions were 13 g each, how heavy is all the beef? Compare it with 0.65 kg.' } },
              { text: q('65 g', '65 g'), feedback: { vi: 'Con thử lại: 5 phần, mỗi phần 65 g, có đủ 0,65 kg không?', en: 'Check: do 5 portions of 65 g make 0.65 kg?' } }
            ],
            explain: q('Đổi 0,65 kg = 650 g. Chia đều 5 phần: 650 : 5 = 130 g mỗi phần.',
              'Convert 0.65 kg = 650 g. Divided into 5 portions: 650 ÷ 5 = 130 g each.') },

          { id: 'm5md-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Cần đoạn dây dài ít nhất 2 m 35 cm để buộc thùng. Tiệm bán ba cuộn 2,3 m; 2,08 m; 2,4 m. Nên chọn cuộn nào?',
              'You need at least 2 m 35 cm of rope to tie a box. The shop sells 2.3 m, 2.08 m, and 2.4 m coils. Which coil fits?'),
            figure: { svg: figA2, alt: q('Yêu cầu ít nhất 2 m 35 cm và ba cuộn dây 2,3 m, 2,08 m, 2,4 m.', 'Requirement of at least 2 m 35 cm and three rope coils: 2.3 m, 2.08 m, 2.4 m.') },
            options: [
              { text: q('Cuộn 2,3 m', 'The 2.3 m coil'), feedback: { vi: 'Con đổi 2,3 m ra mét và xăng-ti-mét rồi so với 2 m 35 cm.', en: 'Change 2.3 m into metres and centimetres, then compare with 2 m 35 cm.' } },
              { text: q('Cuộn 2,08 m', 'The 2.08 m coil'), feedback: { vi: 'Trong 2,08 m, chữ số 8 là 8 dm hay 8 cm?', en: 'In 2.08 m, does the 8 mean 8 dm or 8 cm?' } },
              { text: q('Cuộn 2,4 m', 'The 2.4 m coil'), correct: true, feedback: { vi: 'Chính xác. 2,4 m = 2 m 40 cm, dài hơn 2 m 35 cm nên đủ buộc.', en: 'Exactly. 2.4 m = 2 m 40 cm, which is longer than 2 m 35 cm.' } }
            ],
            explain: q('Đổi 2 m 35 cm = 2,35 m. So sánh ba cuộn: chỉ có 2,4 m (= 2,40 m) lớn hơn 2,35 m.',
              '2 m 35 cm = 2.35 m. Comparing all three coils, only 2.4 m (= 2.40 m) is at least 2.35 m.') }
        ],
        mission: q('**Thử ở nhà:** xem nhãn cân nặng trên 3 gói thực phẩm (như 0,5 kg hay 1,5 l) rồi đọc to xem đó là bao nhiêu gam hoặc mi-li-lít.',
          '**Try at home:** check 3 food packets (like 0.5 kg or 1.5 l) and say how many grams or millilitres each holds.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-frac', front: q('Làm sao đổi 5 cm sang đơn vị mét?', 'How do you convert 5 cm into metres?'),
            back: q('1 m = 100 cm nên 5 cm = 5/100 m = 0,05 m.', '1 m = 100 cm, so 5 cm = 5/100 m = 0.05 m.') },
          { id: 'r-zero', front: q('Khi viết 2 m 5 cm thành mét, vì sao phải có số 0 ở giữa?', 'Why does 2 m 5 cm need a 0 in the middle when written in metres?'),
            back: q('Vì cột đề-xi-mét trống: nếu bỏ số 0 thành 2,5 m sẽ biến thành 2 m 50 cm.', 'The decimetre column is empty: omitting 0 turns it into 2.5 m = 2 m 50 cm.') },
          { id: 'r-kg', front: q('Đổi 4 kg 50 g sang ki-lô-gam bằng mấy?', 'What is 4 kg 50 g in kilograms?'),
            back: q('1 kg = 1 000 g nên 50 g = 0,05 kg; vậy 4 kg 50 g = 4,05 kg.', '1 kg = 1 000 g, so 50 g = 0.05 kg; thus 4 kg 50 g = 4.05 kg.') },
          { id: 'r-rev', front: q('Đổi ngược 1,3 m sang mét và xăng-ti-mét được bao nhiêu?', 'What is 1.3 m in metres and centimetres?'),
            back: q('1,3 m = 1,30 m = 1 m 30 cm (không phải 1 m 3 cm).', '1.3 m = 1.30 m = 1 m 30 cm (not 1 m 3 cm).') },
          { id: 'r-time', front: q('Cách đặt cột thập phân có áp dụng thẳng cho giờ và phút không?', 'Can base-10 decimal columns apply directly to hours and minutes?'),
            back: q('Không: mỗi giờ có 60 phút chứ không phải 100, nên nửa giờ ứng với 0,5 giờ.', 'No: an hour has 60 minutes rather than 100, so half an hour is 0.5 hours.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
