/* CHỜ ĐỐI CHIẾU SGK
 * m5-box-surface — Gói hộp quà: cần bao nhiêu giấy? (Toán 5 · Hình học).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#b45309', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /** Draw a 3D isometric-like rectangular box with clear dimensions and 3 visible faces. */
  function box3dSvg(cfg) {
    var s = '';
    var x = cfg.x || 110, y = cfg.y || 76, w = cfg.w || 130, h = cfg.h || 78, dx = cfg.dx || 46, dy = cfg.dy || 28;
    // Top face (A)
    if (!cfg.openTop) {
      s += '<polygon class="obj-face" points="' + x + ',' + y + ' ' + (x + dx) + ',' + (y - dy) + ' ' + (x + w + dx) + ',' + (y - dy) + ' ' + (x + w) + ',' + y + '" fill="' + (cfg.topFill || '#bae6fd') + '" stroke="' + INK + '" stroke-width="2.5"/>';
    } else {
      s += '<polygon points="' + x + ',' + y + ' ' + (x + dx) + ',' + (y - dy) + ' ' + (x + w + dx) + ',' + (y - dy) + ' ' + (x + w) + ',' + y + '" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 3"/>';
    }
    // Front face (B)
    s += '<rect class="obj-face" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (cfg.frontFill || '#fde68a') + '" stroke="' + INK + '" stroke-width="2.5"/>';
    // Right face (C)
    s += '<polygon class="obj-face" points="' + (x + w) + ',' + y + ' ' + (x + w + dx) + ',' + (y - dy) + ' ' + (x + w + dx) + ',' + (y + h - dy) + ' ' + (x + w) + ',' + (y + h) + '" fill="' + (cfg.rightFill || '#bbf7d0') + '" stroke="' + INK + '" stroke-width="2.5"/>';
    if (cfg.dimA) s += '<text x="' + (x + w / 2) + '" y="' + (y + h + 26) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">' + cfg.dimA + '</text>';
    if (cfg.dimB) s += '<text x="' + (x + w + dx / 2 + 22) + '" y="' + (y + h - dy / 2 + 16) + '" text-anchor="start" font-size="22" font-weight="800" fill="' + GREEN + '">' + cfg.dimB + '</text>';
    if (cfg.dimC) s += '<text x="' + (x - 10) + '" y="' + (y + h / 2 + 8) + '" text-anchor="end" font-size="22" font-weight="800" fill="' + AMBER + '">' + cfg.dimC + '</text>';
    if (cfg.titleVi && cfg.titleEn) {
      s += T(200, cfg.titleY || 226, cfg.titleVi, cfg.titleEn, { size: 22, weight: 800, fill: INK, enSize: 18 });
    }
    return card(s, cfg.H || 268);
  }

  /* ---------- Hook: Hộp quà đóng kín (nhìn thấy 3 mặt, thực tế có 6 mặt) ---------- */
  var figHook = box3dSvg({
    x: 112, y: 78, w: 128, h: 76, dx: 48, dy: 28,
    topFill: '#bae6fd', frontFill: '#fde68a', rightFill: '#bbf7d0',
    titleVi: 'Hộp quà đóng kín', titleEn: 'Closed gift box', titleY: 204, H: 244
  });

  /* ---------- Chain (4 items): Hộp diêm 4×3×2 cm (side strip = 14×2 = 28, total = 52) ---------- */
  var picNet6 = (function () {
    // True folding cross-net of 4x3x2 box (unit = 20px -> W=240, H=140, ox=80, oy=22)
    var u = 20, ox = 80, oy = 18;
    var rects = [
      { id: 'B', x: ox + 2 * u, y: oy,         w: 4 * u, h: 2 * u, fill: '#fde68a', col: AMBER },
      { id: 'C', x: ox,         y: oy + 2 * u, w: 2 * u, h: 3 * u, fill: '#bbf7d0', col: GREEN },
      { id: 'A', x: ox + 2 * u, y: oy + 2 * u, w: 4 * u, h: 3 * u, fill: '#bae6fd', col: BLUE },
      { id: 'C', x: ox + 6 * u, y: oy + 2 * u, w: 2 * u, h: 3 * u, fill: '#bbf7d0', col: GREEN },
      { id: 'A', x: ox + 8 * u, y: oy + 2 * u, w: 4 * u, h: 3 * u, fill: '#bae6fd', col: BLUE },
      { id: 'B', x: ox + 2 * u, y: oy + 5 * u, w: 4 * u, h: 2 * u, fill: '#fde68a', col: AMBER }
    ];
    var s = '';
    rects.forEach(function (r) {
      s += '<g class="obj-face"><rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" fill="' + r.fill + '" stroke="' + r.col + '" stroke-width="2.5"/>';
      s += '<text x="' + (r.x + r.w / 2) + '" y="' + (r.y + r.h / 2 + 8) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + r.col + '">' + r.id + '</text></g>';
    });
    s += T(200, 196, '6 mặt: 3 cặp đối bằng nhau', '6 faces: 3 matching pairs', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 238);
  })();

  var picLateral = (function () {
    // Unrolled 4 side faces of 4x3x2 box: widths 4, 3, 4, 3 (unit 22px -> 308px wide, height 44px)
    var ox = 46, oy = 46, u = 22, h = 48;
    var segs = [
      { w: 4 * u, lbl: '4', fill: '#fde68a', col: AMBER },
      { w: 3 * u, lbl: '3', fill: '#bbf7d0', col: GREEN },
      { w: 4 * u, lbl: '4', fill: '#fde68a', col: AMBER },
      { w: 3 * u, lbl: '3', fill: '#bbf7d0', col: GREEN }
    ];
    var s = '', cx = ox;
    segs.forEach(function (sg) {
      s += '<g class="obj-face"><rect x="' + cx + '" y="' + oy + '" width="' + sg.w + '" height="' + h + '" fill="' + sg.fill + '" stroke="' + sg.col + '" stroke-width="2.5"/>';
      s += '<text x="' + (cx + sg.w / 2) + '" y="' + (oy + 32) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + sg.lbl + '</text></g>';
      cx += sg.w;
    });
    s += '<text x="34" y="' + (oy + 32) + '" text-anchor="end" font-size="22" font-weight="800" fill="' + RED + '">2</text>';
    s += T(200, 136, '4 mặt bên: chu vi đáy × cao', '4 sides: base perimeter × height', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 180);
  })();

  var picTotal = (function () {
    var s = '<rect x="18" y="34" width="166" height="84" rx="10" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += T(101, 72, '4 mặt bên', '4 side faces', { size: 22, weight: 800, fill: AMBER, enSize: 18 });
    s += '<text x="200" y="84" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">+</text>';
    s += '<rect x="216" y="34" width="166" height="84" rx="10" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(299, 72, '2 mặt đáy', '2 base faces', { size: 22, weight: 800, fill: BLUE, enSize: 18 });
    s += T(200, 158, 'Toàn phần = xung quanh + 2 đáy', 'Total = side area + 2 bases', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 200);
  })();

  var picCube = (function () {
    // 6 equal squares of a cube (3x2 grid for clean visual or folding cross-net of 6 squares)
    var s = '', u = 38, ox = 112, oy = 18;
    var cells = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
    cells.forEach(function (c) {
      var x = ox + c[0] * u, y = oy + c[1] * u;
      s += '<g class="obj-face"><rect x="' + x + '" y="' + y + '" width="' + u + '" height="' + u + '" fill="#e9d5ff" stroke="' + PURPLE + '" stroke-width="2.5"/>';
      s += '<text x="' + (x + u / 2) + '" y="' + (y + u / 2 + 7) + '" text-anchor="middle" font-size="20" font-weight="800" fill="' + PURPLE + '">A</text></g>';
    });
    s += T(200, 170, 'Lập phương: 6 mặt bằng nhau', 'Cube: 6 equal square faces', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 212);
  })();

  /* ---------- Question figures ---------- */
  // c1: Hộp trà 6×4×5 cm (4 mặt bên -> 100 cm²)
  var figC1 = box3dSvg({
    x: 112, y: 74, w: 120, h: 86, dx: 48, dy: 28,
    dimA: '6 cm', dimB: '4 cm', dimC: '5 cm',
    titleVi: 'Hộp trà (dán 4 mặt bên)', titleEn: 'Tea box (4 side faces)', titleY: 226, H: 268
  });

  // c2: Hộp đồng hồ 8×5×3 cm (toàn phần 6 mặt -> 158 cm²)
  var figC2 = box3dSvg({
    x: 102, y: 82, w: 144, h: 60, dx: 54, dy: 30,
    dimA: '8 cm', dimB: '5 cm', dimC: '3 cm',
    titleVi: 'Hộp đồng hồ (gói 6 mặt)', titleEn: 'Watch box (all 6 faces)', titleY: 214, H: 256
  });

  // p1: Khối gỗ lập phương cạnh 7 cm (6 mặt -> 294 cm²)
  var figP1 = box3dSvg({
    x: 132, y: 76, w: 96, h: 96, dx: 40, dy: 26,
    topFill: '#e9d5ff', frontFill: '#e9d5ff', rightFill: '#d8b4fe',
    dimA: '7 cm', dimB: '7 cm', dimC: '7 cm',
    titleVi: 'Khối gỗ lập phương', titleEn: 'Wooden cube', titleY: 232, H: 274
  });

  // p2: six cards cut for a 6 × 4 × 3 box: two 6 × 4, three 6 × 3, one 4 × 3 (one card is wrong)
  var figP2 = (function () {
    var s = '', u = 17;
    function piece(x, y, a, b, fill, col) {
      s += '<g class="obj-face"><rect x="' + x + '" y="' + y + '" width="' + a * u + '" height="' + b * u + '" fill="' + fill + '" stroke="' + col + '" stroke-width="2.5"/>' +
        '<text x="' + (x + a * u / 2) + '" y="' + (y + b * u / 2 + 8) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + a + ' × ' + b + '</text></g>';
    }
    [36, 154].forEach(function (x) { piece(x, 22, 6, 4, '#bae6fd', BLUE); });
    piece(280, 30, 4, 3, '#bbf7d0', GREEN);
    [31, 149, 267].forEach(function (x) { piece(x, 112, 6, 3, '#fde68a', AMBER); });
    return card(s, 184);
  })();

  // p3: Hộp bút tăng chiều cao thêm 2 cm
  var figP3 = (function () {
    var s = '<rect x="52" y="88" width="90" height="66" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/>';
    s += T(97, 184, 'Ban đầu', 'Original', { size: 22, weight: 700, fill: INK, enSize: 18 });
    s += '<line x1="162" y1="118" x2="216" y2="118" stroke="' + BLUE + '" stroke-width="4"/>';
    s += '<polygon points="224,118 212,111 212,125" fill="' + BLUE + '"/>';
    s += '<rect x="248" y="48" width="90" height="106" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="248" y="48" width="90" height="40" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="5 3"/>';
    s += '<text x="293" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">+2 cm</text>';
    s += T(293, 184, 'Cao thêm', 'Taller', { size: 22, weight: 700, fill: BLUE, enSize: 18 });
    return card(s, 224);
  })();

  // a1: Bể cá kính không nắp 6×3×4 dm -> 90 dm²
  var figA1 = box3dSvg({
    x: 112, y: 78, w: 126, h: 78, dx: 44, dy: 26,
    openTop: true, frontFill: '#e0f2fe', rightFill: '#bae6fd',
    dimA: '6 dm', dimB: '3 dm', dimC: '4 dm',
    titleVi: 'Bể cá kính không nắp', titleEn: 'Open-top glass tank', titleY: 224, H: 266
  });

  // a2: Căn phòng 5×4×3 m (sơn 4 bức tường -> 54 m²)
  var figA2 = box3dSvg({
    x: 112, y: 80, w: 128, h: 72, dx: 48, dy: 28,
    openTop: true, frontFill: '#fef3c7', rightFill: '#fde68a',
    dimA: '5 m', dimB: '4 m', dimC: '3 m',
    titleVi: 'Sơn 4 bức tường phòng', titleEn: 'Painting 4 room walls', titleY: 222, H: 264
  });

  /* ---------- Summary 4-box map & 4 key-point drawings ---------- */
  var kp1Svg = picNet6;
  var kp2Svg = picLateral;
  var kp3Svg = picTotal;
  var kp4Svg = picCube;

  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10, y: 12, col: BLUE, bg: '#e0f2fe', vi: '1. Hộp 6 mặt', en: '1. Six faces', v2: '3 cặp mặt bằng', e2: '3 equal pairs' },
      { x: 204, y: 12, col: AMBER, bg: '#fef3c7', vi: '2. Xung quanh', en: '2. Side area', v2: 'chu vi × cao', e2: 'perimeter × h' },
      { x: 10, y: 214, col: GREEN, bg: '#dcfce7', vi: '3. Toàn phần', en: '3. Total area', v2: '4 bên + 2 đáy', e2: '4 sides + 2 bases' },
      { x: 204, y: 214, col: PURPLE, bg: '#f3e8ff', vi: '4. Lập phương', en: '4. Cube', v2: '6 mặt vuông', e2: '6 equal squares' }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 52, b.vi, b.en, { size: 22, weight: 800, fill: b.col, enSize: 18 });
      s += T(b.x + 93, b.y + 132, b.v2, b.e2, { size: 22, weight: 700, fill: INK, enSize: 18 });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm5-box-surface',
    version: 1,
    minutes: 25,
    summary: q('Tính diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật, hình lập phương qua hình trải phẳng.',
      'Find side area and total surface area of cuboids and cubes by unfolding them into flat nets.'),

    terms: [
      { vi: 'hình trải phẳng', en: 'net', note: q('hình phẳng tạo ra khi mở tất cả các mặt của hộp ra nằm trên mặt bàn', 'the flat shape formed when a box is unfolded onto a table') },
      { vi: 'diện tích xung quanh', en: 'side area', note: q('tổng diện tích 4 mặt bên bao quanh hình hộp', 'the combined area of the 4 side faces around a box') },
      { vi: 'diện tích toàn phần', en: 'total area', note: q('diện tích xung quanh cộng thêm diện tích 2 mặt đáy', 'the side area plus the area of both base faces') },
      { vi: 'hình lập phương', en: 'cube', note: q('hình hộp có 6 mặt đều là hình vuông bằng nhau', 'a box whose 6 faces are all equal squares') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Diện tích xung quanh và toàn phần hình hộp Toán 5', 'Cuboid surface area Grade 5 (Vietnamese)'),
        url: search('Diện tích xung quanh diện tích toàn phần hình hộp chữ nhật Toán lớp 5') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Diện tích bề mặt hình hộp qua hình trải phẳng (tiếng Anh)', 'Surface area of a cuboid using nets (English)'),
        url: search('surface area of cuboid and cube using nets kids maths') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Minh muốn gói kín một hộp quà hình hộp chữ nhật. Nhìn từ phía trước, Minh thấy 3 mặt nên định chỉ cắt 3 mảnh giấy.',
          'Minh wants to wrap a closed gift box. Looking from the front, Minh sees 3 faces and plans to cut just 3 pieces of paper.'),
        figure: { svg: figHook, alt: q('Hình vẽ hộp quà hình hộp chữ nhật đóng kín nhìn nghiêng thấy 3 mặt: nắp trên, mặt trước và mặt phải.', 'Drawing of a closed rectangular gift box seen at an angle showing 3 faces: top, front and right.') },
        prompt: q('Để gói kín cả hộp quà không hở mặt nào, Minh cần bọc mấy mặt?', 'To wrap the entire closed gift box with no gaps, how many faces must Minh cover?'),
        options: [
          { text: q('3 mặt đang nhìn thấy', '3 visible faces') },
          { text: q('6 mặt ngoài của hộp', '6 outer faces of the box') },
          { text: q('4 mặt đứng xung quanh', '4 standing side faces') }
        ],
        answer: 1,
        reveal: q('Hộp chữ nhật có đủ 6 mặt: trên và dưới, trước và sau, trái và phải. Ba mặt bị khuất phía sau vẫn cần giấy gói.',
          'A rectangular box has 6 faces in all: top and bottom, front and back, left and right. The 3 hidden faces need paper too.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Xưởng dán giấy:** bấm từng mặt trên hình trải phẳng để chọn phần cần dán giấy, rồi sang **Đoán trước** so hai hình lập phương.',
          '**Wrapping workshop:** tap faces on the flat net to wrap what each task asks, then open **Predict** to compare two cubes.'),
        widget: 'm5-box-surface/wrap',
        tasks: [
          { id: 't-wrap-all', auto: true, text: q('Chọn đúng các mặt để **gói kín** một hộp rồi bấm **Kiểm tra**.', 'Pick the right faces to **wrap a whole box**, then press **Check**.') },
          { id: 't-wrap-part', auto: true, text: q('Làm đúng một hộp **không có nắp** hoặc hộp chỉ **dán nhãn vòng quanh**.', 'Get one box right that has **no lid** or only needs **a label around it**.') },
          { id: 't-predict', auto: true, text: q('Mở **Đoán trước**, đoán hộp cạnh 4 cm cần giấy gấp mấy lần rồi xem hình.', 'Open **Predict**, guess how many times as much paper the 4 cm cube needs, then look.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Mở hộp ra là thấy ngay lượng giấy', 'Unfold the box to see the paper needed'), items: [
            { svg: picNet6, alt: q('Hình trải phẳng 6 mặt của hình hộp gồm 3 cặp mặt đối diện kí hiệu A, B và C.', 'Flat 6-face net of a cuboid showing 3 matching pairs marked A, B and C.'),
              text: q('Mở hộp ra thành 6 mặt: ba cặp mặt đối diện bằng nhau.', 'Unfolding gives 6 faces: three matching pairs of opposite faces.') },
            { svg: picLateral, alt: q('Bốn mặt bên trải liền thành một dải chữ nhật dài 4, 3, 4, 3 và cao 2.', 'Four side faces unrolled into one long strip of 4, 3, 4, 3 and height 2.'),
              text: q('Bốn mặt bên trải phẳng bằng chu vi đáy nhân chiều cao.', 'Four sides unroll into a strip: base perimeter times height.') },
            { svg: picTotal, alt: q('Sơ đồ cộng: 4 mặt bên cộng 2 mặt đáy tạo thành diện tích toàn phần.', 'Addition diagram: 4 side faces plus 2 base faces make total surface area.'),
              text: q('Diện tích toàn phần bằng diện tích xung quanh cộng hai mặt đáy.', 'Total area equals side area plus the two base faces.') },
            { svg: picCube, alt: q('Hình trải phẳng hình lập phương gồm 6 hình vuông bằng nhau cùng kí hiệu A.', 'Net of a cube made of 6 equal squares all marked A.'),
              text: q('Hình lập phương có 6 mặt vuông bằng nhau, xung quanh 4 mặt.', 'A cube has 6 equal squares, with 4 side faces.') }
          ] },

          { type: 'text', text: q('Nhớ đổi cùng đơn vị đo trước khi tính. Hộp không nắp thì chỉ cộng một mặt đáy.',
            'Use the same unit before calculating. An open-top box adds only one base.') },

          { type: 'check', question: { id: 'm5bs-c1', type: 'mcq',
            prompt: q('Dán nhãn 4 mặt bên hộp trà dài 6 cm, rộng 4 cm, cao 5 cm. Cần bao nhiêu cm² giấy?',
              'A paper label covers all 4 side faces of a tea box (6 cm long, 4 cm wide, 5 cm high). What is the side area?'),
            figure: { svg: figC1, alt: q('Hộp trà hình hộp chữ nhật ghi kích thước dài 6 cm, rộng 4 cm, cao 5 cm.', 'Rectangular tea box marked 6 cm long, 4 cm wide, 5 cm high.') },
            options: [
              { text: q('50 cm²', '50 cm²'), feedback: q('Con mới cộng một chiều dài và một chiều rộng rồi nhân cao. Chu vi đáy có mấy cặp cạnh?', 'You added one length and one width times height. How many pairs of sides make the base perimeter?') },
              { text: q('100 cm²', '100 cm²'), correct: true, feedback: q('Đúng rồi. Chu vi đáy là (6 + 4) × 2 = 20 cm; diện tích 4 mặt bên là 20 × 5 = 100 cm².', 'Right. Base perimeter is (6 + 4) × 2 = 20 cm; side area is 20 × 5 = 100 cm².') },
              { text: q('148 cm²', '148 cm²'), feedback: q('Đề chỉ dán nhãn vòng quanh 4 mặt bên, chưa dán nắp trên và đáy dưới.', 'The label only wraps the 4 side faces, not the top and bottom.') }
            ],
            explain: q('Chu vi đáy bằng (6 + 4) × 2 = 20 cm. Diện tích xung quanh bằng 20 × 5 = 100 cm².',
              'Base perimeter is (6 + 4) × 2 = 20 cm. Side area is 20 × 5 = 100 cm².') } },

          { type: 'callout', kind: 'myth', text: q('**“Cạnh hộp lập phương gấp đôi thì giấy gói cũng gấp đôi.”** Sai rồi! Cạnh gấp đôi làm cả dài và rộng mỗi mặt đều gấp đôi, nên giấy gấp 4 lần.',
            '**“Double a cube’s edge and the paper doubles.”** Wrong! Doubling the edge doubles both length and width of every face, so paper grows 4 times.') },

          { type: 'check', question: { id: 'm5bs-c2', type: 'mcq',
            prompt: q('Gói kín 6 mặt hộp đồng hồ dài 8 cm, rộng 5 cm, cao 3 cm. Cần bao nhiêu cm² giấy?',
              'Wrapping all 6 faces of a watch box (8 cm long, 5 cm wide, 3 cm high), what is the total area?'),
            figure: { svg: figC2, alt: q('Hộp đồng hồ hình hộp chữ nhật ghi kích thước dài 8 cm, rộng 5 cm, cao 3 cm.', 'Rectangular watch box marked 8 cm long, 5 cm wide, 3 cm high.') },
            options: [
              { text: q('158 cm²', '158 cm²'), correct: true, feedback: q('Chính xác. Xung quanh là (8 + 5) × 2 × 3 = 78 cm², cộng hai đáy 8 × 5 × 2 = 80 cm² được 158 cm².', 'Exactly. Side area is (8 + 5) × 2 × 3 = 78 cm², plus two bases 80 cm² gives 158 cm².') },
              { text: q('118 cm²', '118 cm²'), feedback: q('Con kiểm tra lại số mặt đáy: hộp đóng kín có cả đáy dưới lẫn nắp trên.', 'Check the base count: a closed box has both a bottom and a top lid.') },
              { text: q('78 cm²', '78 cm²'), feedback: q('Con mới tính 4 mặt xung quanh. Gói kín hộp cần cộng thêm mặt trên và mặt dưới.', 'You only found the 4 side faces. Wrapping the whole box needs top and bottom too.') }
            ],
            explain: q('Diện tích xung quanh là (8 + 5) × 2 × 3 = 78 cm². Hai đáy là 8 × 5 × 2 = 80 cm². Toàn phần là 78 + 80 = 158 cm².',
              'Side area is (8 + 5) × 2 × 3 = 78 cm². Two bases are 80 cm². Total area is 78 + 80 = 158 cm².') } }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Hộp 6 mặt gồm 3 cặp bằng nhau; 2. Xung quanh bằng chu vi đáy nhân chiều cao; 3. Toàn phần bằng 4 mặt bên cộng 2 đáy; 4. Lập phương có 6 mặt vuông bằng nhau.',
            '4-box summary: 1. Box has 6 faces in 3 equal pairs; 2. Side area is base perimeter times height; 3. Total area is 4 sides plus 2 bases; 4. Cube has 6 equal square faces.'),
          caption: q('Bốn điều cần nhớ khi tính diện tích mặt hộp.', 'Four key ideas for box surface area.') },
        keyPoints: [
          { svg: kp1Svg, alt: q('Hình trải phẳng 6 mặt hộp chữ nhật.', 'Flat 6-face net of a rectangular box.'),
            text: q('Hộp có 6 mặt, 3 cặp bằng nhau.', 'A box has 6 faces in 3 pairs.') },
          { svg: kp2Svg, alt: q('Dải 4 mặt bên trải phẳng.', 'Unrolled strip of 4 side faces.'),
            text: q('Xung quanh bằng chu vi đáy nhân cao.', 'Side area is base perimeter times height.') },
          { svg: kp3Svg, alt: q('Cộng 4 mặt bên và 2 mặt đáy.', 'Adding 4 side faces and 2 bases.'),
            text: q('Toàn phần bằng xung quanh cộng 2 đáy.', 'Total area is side area plus 2 bases.') },
          { svg: kp4Svg, alt: q('Hình trải phẳng 6 mặt vuông của hình lập phương.', 'Flat net of 6 equal squares of a cube.'),
            text: q('Lập phương: 6 mặt vuông bằng nhau.', 'Cube: 6 equal square faces.') }
        ],
        links: [
          { lesson: 'm3-perimeter-area', note: q('Mỗi mặt hộp là một hình chữ nhật; tính diện tích từng mặt dùng đúng quy tắc đã học ở lớp 3.', 'Each box face is a rectangle, using the area rule you learned in grade 3.') },
          { lesson: 'm5-volume', note: q('Bài này tính phần bìa bọc ngoài, bài Thể tích tính phần chứa bên trong.', 'This lesson finds the outside of a box; the volume lesson finds the space inside.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions, 3 options each) */
      practice: {
        questions: [
          { id: 'm5bs-p1', type: 'mcq', kind: 'compute',
            prompt: q('Một khối gỗ lập phương cạnh 7 cm được sơn kín cả 6 mặt. Diện tích phần đã sơn là bao nhiêu?',
              'A wooden cube with 7 cm edges is painted on all 6 faces. What is the painted total area?'),
            figure: { svg: figP1, alt: q('Khối gỗ lập phương ghi cạnh dài 7 cm, rộng 7 cm, cao 7 cm.', 'Wooden cube marked 7 cm on all edges.') },
            options: [
              { text: q('196 cm²', '196 cm²'), feedback: q('Con mới nhân diện tích một mặt với 4. Đề bài sơn kín toàn bộ khối lập phương có mấy mặt?', 'You multiplied one face by 4. How many faces does a painted cube have in total?') },
              { text: q('42 cm²', '42 cm²'), feedback: q('Con xem lại diện tích một mặt vuông cạnh 7 cm là bao nhiêu trước khi nhân số mặt.', 'Check the area of one 7 cm square face before multiplying by the number of faces.') },
              { text: q('294 cm²', '294 cm²'), correct: true, feedback: q('Đúng rồi. Một mặt vuông là 7 × 7 = 49 cm²; cả 6 mặt là 49 × 6 = 294 cm².', 'Right. One square face is 7 × 7 = 49 cm²; all 6 faces give 49 × 6 = 294 cm².') }
            ],
            explain: q('Diện tích một mặt là 7 × 7 = 49 cm². Diện tích toàn phần 6 mặt là 49 × 6 = 294 cm².',
              'One face has area 7 × 7 = 49 cm². All 6 faces give 49 × 6 = 294 cm².') },

          { id: 'm5bs-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Nam cắt 6 tấm bìa như hình để ghép kín một hộp dài 6 cm, rộng 4 cm, cao 3 cm. Nam cắt nhầm ở đâu?', 'Nam cuts the 6 cards shown to make a closed box 6 cm long, 4 cm wide and 3 cm high. Where is the mistake?'),
            figure: { svg: figP2, alt: q('Sáu tấm bìa: hai tấm 6 × 4, một tấm 4 × 3 và ba tấm 6 × 3.', 'Six cards: two are 6 × 4, one is 4 × 3 and three are 6 × 3.') },
            options: [
              { text: q('Thừa tấm 6 × 4, thiếu tấm 6 × 3', 'One 6 × 4 too many, one 6 × 3 too few'), feedback: q('Con đếm lại số tấm 6 × 4. Đáy và nắp cần mấy tấm cỡ này?', 'Count the 6 × 4 cards again. How many do the base and lid need?') },
              { text: q('Thừa tấm 6 × 3, thiếu tấm 4 × 3', 'One 6 × 3 too many, one 4 × 3 too few'), correct: true, feedback: q('Đúng rồi. Mỗi cỡ cần đúng 2 tấm vì hai mặt đối diện bằng nhau. Nam có ba tấm 6 × 3 mà chỉ một tấm 4 × 3.', 'Right. Each size needs exactly 2 cards because opposite faces are equal. Nam has three 6 × 3 cards but only one 4 × 3.') },
              { text: q('Cỡ các tấm đúng, chỉ thừa một tấm', 'The sizes are right, but one card is extra'), feedback: q('Hộp kín có mấy mặt? Con so với số tấm bìa trong hình.', 'How many faces does a closed box have? Compare with the number of cards.') }
            ],
            explain: q('Hộp kín có 3 cặp mặt: hai tấm 6 × 4, hai tấm 6 × 3 và hai tấm 4 × 3. Nam phải đổi một tấm 6 × 3 thành tấm 4 × 3.', 'A closed box has 3 pairs of faces: two 6 × 4, two 6 × 3 and two 4 × 3. Nam must swap one 6 × 3 card for a 4 × 3 card.') },

          { id: 'm5bs-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Một hộp bút giữ nguyên mặt đáy nhưng làm cao thêm 2 cm. Diện tích phần nào của hộp thay đổi?',
              'A pencil box keeps the same base but is made 2 cm taller. Which area of the box changes?'),
            figure: { svg: figP3, alt: q('Hình so sánh hộp bút ban đầu và hộp bút giữ nguyên đáy nhưng cao thêm 2 cm.', 'Comparison of original pencil box and a box with the same base made 2 cm taller.') },
            options: [
              { text: q('Chỉ hai mặt đáy trên và dưới tăng', 'Only the top and bottom faces grow'), feedback: q('Mặt đáy giữ nguyên kích thước. Con nhìn phần tô xanh thêm vào nằm ở các mặt nào.', 'The base keeps its exact size. Look at which faces gain the added blue strip.') },
              { text: q('Xung quanh và toàn phần đều tăng', 'Both side area and total area grow'), correct: true, feedback: q('Đúng rồi. Bốn mặt bên cao thêm nên diện tích xung quanh tăng, kéo theo diện tích toàn phần tăng.', 'Right. The 4 side faces grow taller, so side area grows and total area grows with it.') },
              { text: q('Chỉ xung quanh tăng, toàn phần giữ nguyên', 'Side area grows, total stays the same'), feedback: q('Diện tích toàn phần gồm những phần nào? Con thử cộng lại xem.', 'What makes up the total area? Add the parts again.') }
            ],
            explain: q('Đáy giữ nguyên còn chiều cao tăng làm 4 mặt bên rộng thêm, nên cả diện tích xung quanh và diện tích toàn phần đều tăng.',
              'Keeping the base and raising the height enlarges the 4 side faces, so both side area and total area increase.') },

          { id: 'm5bs-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Thể tích: tính xem hộp chứa được bao nhiêu sữa và tính số bìa làm vỏ hộp khác nhau thế nào?',
              'Linking Volume: how is finding the milk a carton holds different from finding the card for its outside?'),
            options: [
              { text: q('Cả hai đều đo diện tích mặt ngoài', 'Both measure the outside surface area'), feedback: q('Sữa nằm ở khoảng không gian bên trong hộp, còn vỏ bìa chỉ bọc bên ngoài.', 'Milk fills the space inside the carton, while cardboard only covers the outside.') },
              { text: q('Lượng sữa là chu vi, vỏ hộp là đáy', 'Milk is perimeter, carton is base area'), feedback: q('Chu vi chỉ là độ dài viền quanh một hình phẳng, không đo lượng sữa chứa bên trong.', 'Perimeter only measures the edge of a flat shape, not the space filled inside.') },
              { text: q('Lượng sữa là thể tích, vỏ là diện tích', 'Milk is volume, carton is surface area'), correct: true, feedback: q('Đúng rồi. Chứa bên trong là thể tích, còn bọc mặt ngoài là diện tích toàn phần.', 'Right. Space inside is volume, while covering the outside is total surface area.') }
            ],
            explain: q('Lượng sữa chứa bên trong hộp là thể tích, còn lượng bìa bọc kín bên ngoài là diện tích toàn phần.',
              'The milk filling the inside is volume, and the cardboard wrapping the outside is total surface area.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Khi làm bể cá không nắp hay sơn tường phòng, bước quan trọng nhất là đếm đúng những mặt nào thực sự cần tính.',
          'When making an open fish tank or painting walls, the key step is counting which faces are actually covered.'),
        questions: [
          { id: 'm5bs-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Bố làm bể cá kính không nắp dài 6 dm, rộng 3 dm, cao 4 dm. Diện tích kính cần dùng là bao nhiêu?',
              'Dad builds an open-top glass fish tank: 6 dm long, 3 dm wide, 4 dm high. How much glass is needed?'),
            figure: { svg: figA1, alt: q('Bể cá bằng kính không nắp ghi kích thước dài 6 dm, rộng 3 dm, cao 4 dm.', 'Open-top glass fish tank marked 6 dm long, 3 dm wide, 4 dm high.') },
            options: [
              { text: q('90 dm²', '90 dm²'), correct: true, feedback: q('Chính xác. Bốn mặt bên là (6 + 3) × 2 × 4 = 72 dm², cộng 1 đáy 6 × 3 = 18 dm² được 90 dm².', 'Exactly. Four sides are (6 + 3) × 2 × 4 = 72 dm², plus 1 bottom 18 dm² gives 90 dm².') },
              { text: q('108 dm²', '108 dm²'), feedback: q('Con xem lại trên mặt bể: bể cá không có nắp nên chỉ cộng một mặt đáy thôi.', 'Look at the top: an open-top tank has no lid, so add only one base.') },
              { text: q('72 dm²', '72 dm²'), feedback: q('Con mới tính 4 mặt kính xung quanh; bể cá vẫn cần tấm kính đáy để giữ nước.', 'You only found the 4 side panes; the tank still needs its bottom glass pane.') }
            ],
            explain: q('Bể không nắp gồm 4 mặt bên và 1 mặt đáy. Kính cần dùng là (6 + 3) × 2 × 4 + 6 × 3 = 72 + 18 = 90 dm².',
              'An open tank has 4 sides and 1 bottom: (6 + 3) × 2 × 4 + 6 × 3 = 72 + 18 = 90 dm².') },

          { id: 'm5bs-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Chú thợ sơn 4 bức tường quanh căn phòng dài 5 m, rộng 4 m, cao 3 m, không sơn trần và sàn (bỏ qua cửa). Diện tích cần sơn là bao nhiêu?',
              'A painter paints the 4 walls of a room (5 m long, 4 m wide, 3 m high), skipping ceiling, floor and doors. What area is painted?'),
            figure: { svg: figA2, alt: q('Mô hình căn phòng cần sơn 4 bức tường, ghi dài 5 m, rộng 4 m, cao 3 m.', 'Room model showing 4 walls to paint, marked 5 m long, 4 m wide, 3 m high.') },
            options: [
              { text: q('60 m²', '60 m²'), feedback: q('Con đang nhân ba kích thước 5, 4, 3 với nhau. Hãy tính diện tích 4 bức tường bên.', 'You multiplied 5, 4 and 3 together. Find the area of the 4 standing walls.') },
              { text: q('94 m²', '94 m²'), feedback: q('Đề nói rõ không sơn trần và sàn. Con bỏ hai mặt đáy ra khỏi phép tính.', 'The painter skips both ceiling and floor. Leave both bases out of the total.') },
              { text: q('54 m²', '54 m²'), correct: true, feedback: q('Đúng rồi. Bốn bức tường chính là diện tích xung quanh: (5 + 4) × 2 × 3 = 54 m².', 'Right. The 4 walls are the side area: (5 + 4) × 2 × 3 = 54 m².') }
            ],
            explain: q('Sơn 4 bức tường chính là tính diện tích xung quanh: (5 + 4) × 2 × 3 = 54 m².',
              'Painting the 4 walls is the side area: (5 + 4) × 2 × 3 = 54 m².') }
        ],
        mission: q('**Thử ở nhà:** lấy một vỏ hộp kem đánh răng cũ, đo dài, rộng, cao (làm tròn theo cm), tính diện tích xung quanh rồi mở phẳng hộp ra kiểm tra lại.',
          '**Try at home:** take an old toothpaste box, measure its length, width and height to the nearest cm, find its side area, then unfold it to check.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-six', front: q('Hình hộp chữ nhật có mấy mặt và các mặt đối diện có quan hệ gì?', 'How many faces does a cuboid have, and how do opposite faces relate?'),
            back: q('Có 6 mặt, gồm 3 cặp mặt đối diện bằng nhau.', 'It has 6 faces, forming 3 pairs of equal opposite faces.') },
          { id: 'r-lat', front: q('Tính diện tích xung quanh hình hộp chữ nhật thế nào?', 'How do you find the side area of a cuboid?'),
            back: q('Lấy chu vi mặt đáy nhân với chiều cao (cùng một đơn vị đo).', 'Multiply the base perimeter by the height (in the same unit).') },
          { id: 'r-tot', front: q('Diện tích toàn phần khác diện tích xung quanh ở chỗ nào?', 'How does total surface area differ from side area?'),
            back: q('Toàn phần bằng diện tích xung quanh cộng thêm diện tích 2 mặt đáy.', 'Total area adds the area of both base faces to the side area.') },
          { id: 'r-open', front: q('Với hộp không nắp (như bể cá), tính diện tích mặt ngoài cần cộng mấy đáy?', 'For an open-top box (like a fish tank), how many bases do you add?'),
            back: q('Chỉ cộng 1 mặt đáy dưới vào diện tích xung quanh.', 'Add only 1 bottom base to the side area.') },
          { id: 'r-cube', front: q('Cạnh hình lập phương gấp đôi thì diện tích toàn phần gấp mấy lần?', 'If a cube’s edge doubles, how many times larger is its total area?'),
            back: q('Gấp 4 lần, vì mỗi mặt vuông tăng gấp đôi cả chiều dài lẫn chiều rộng.', '4 times larger, since each square face doubles in both length and width.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
