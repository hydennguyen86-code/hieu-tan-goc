/* CHỜ ĐỐI CHIẾU SGK
 * Nội dung viết theo Chương trình GDPT 2018 (Toán 5 — Hình học: hình khai triển của hình lập phương,
 * hình hộp chữ nhật và hình trụ).
 * Tự soạn mới 100% (chữ, số liệu, tình huống, hình vẽ SVG và trò chơi tương tác đều tự sáng tác,
 * không sao chép hay chuyển thể từ SGK hay nguồn bên ngoài).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;
  var T = KL.svg.t;
  var card = KL.svg.card;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  // Helper: draw a flat net of unit squares on neutral teal tiles (NO colour-coding of errors!)
  function drawSquareNet(cells, x0, y0, size, labels) {
    var out = '';
    for (var i = 0; i < cells.length; i++) {
      var r = cells[i][0], c = cells[i][1];
      var x = x0 + c * size;
      var y = y0 + r * size;
      out += '<rect x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" fill="#ccfbf1" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 3"/>';
      if (labels && labels[i]) {
        out += '<text x="' + (x + size / 2) + '" y="' + (y + size / 2 + 8) + '" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">' + labels[i] + '</text>';
      }
    }
    return out;
  }

  // Helper: draw dice dots inside a square at (x, y, size)
  function drawDiceDots(x, y, size, n) {
    var cx = x + size / 2, cy = y + size / 2, off = size * 0.26, r = 4.2;
    var pts = [];
    if (n === 1) pts = [[cx, cy]];
    else if (n === 2) pts = [[cx - off, cy - off], [cx + off, cy + off]];
    else if (n === 3) pts = [[cx - off, cy - off], [cx, cy], [cx + off, cy + off]];
    else if (n === 5) pts = [[cx - off, cy - off], [cx + off, cy - off], [cx, cy], [cx - off, cy + off], [cx + off, cy + off]];
    else if (n === 6) pts = [[cx - off, cy - off], [cx + off, cy - off], [cx - off, cy], [cx + off, cy], [cx - off, cy + off], [cx + off, cy + off]];
    var s = '';
    for (var i = 0; i < pts.length; i++) {
      s += '<circle cx="' + pts[i][0].toFixed(1) + '" cy="' + pts[i][1].toFixed(1) + '" r="' + r + '" fill="#0f172a"/>';
    }
    return s;
  }

  // ---- Hook figure: 2x3 block of 6 neutral squares ----
  var figHook = card(
    drawSquareNet([[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], 110, 22, 60) +
    T(200, 174, '6 ô vuông ghép 2 hàng', '6 squares in 2 rows', { size: 22, weight: 700, fill: '#0f172a' }),
    218
  );

  // ---- Chain cards (4 visual cards) ----
  var picChain1 = card(
    '<rect x="14" y="10" width="372" height="162" rx="12" fill="#f0fdfa" stroke="#0f766e" stroke-width="2"/>' +
    '<polygon points="56,56 102,38 148,56 102,74" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
    '<polygon points="56,56 102,74 102,118 56,100" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>' +
    '<polygon points="148,56 102,74 102,118 148,100" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
    '<line x1="102" y1="74" x2="102" y2="118" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3"/>' +
    '<line x1="164" y1="78" x2="196" y2="78" stroke="#0f766e" stroke-width="3"/>' +
    '<polygon points="196,71 208,78 196,85" fill="#0f766e"/>' +
    drawSquareNet([[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0]], 224, 34, 30) +
    T(200, 144, '1. Cắt cạnh, trải phẳng', '1. Cut edges, lay flat', { size: 20, weight: 800, fill: '#0f766e' }),
    184
  );

  var picChain2 = card(
    '<rect x="14" y="10" width="372" height="162" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
    drawSquareNet([[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], 136, 18, 32) +
    T(200, 144, '2. Không chồng, không hở', '2. No overlap, no gap', { size: 20, weight: 800, fill: '#b45309' }),
    184
  );

  var picChain3 = card(
    '<rect x="14" y="10" width="372" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    '<rect x="74" y="50" width="76" height="44" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<rect x="150" y="50" width="44" height="44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
    '<rect x="194" y="50" width="76" height="44" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<rect x="270" y="50" width="44" height="44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
    T(200, 144, '3. Hai mặt đối diện bằng nhau', '3. Opposite faces match', { size: 20, weight: 800, fill: '#1d4ed8' }),
    184
  );

  var picChain4 = card(
    '<rect x="14" y="10" width="372" height="162" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    '<ellipse cx="88" cy="48" rx="32" ry="10" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
    '<rect x="56" y="48" width="64" height="54" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>' +
    '<ellipse cx="88" cy="102" rx="32" ry="10" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
    '<line x1="136" y1="74" x2="168" y2="74" stroke="#15803d" stroke-width="3"/>' +
    '<polygon points="168,67 180,74 168,81" fill="#15803d"/>' +
    '<circle cx="268" cy="34" r="17" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
    '<rect x="214" y="51" width="107" height="30" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>' +
    '<circle cx="268" cy="98" r="17" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
    T(200, 144, '4. Trụ: 2 tròn, 1 chữ nhật', '4. 2 circles, 1 rectangle', { size: 20, weight: 800, fill: '#15803d' }),
    184
  );

  // ---- Check 1 figure: valid 2-2-2 staircase net ----
  var figC1 = card(
    drawSquareNet([[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]], 108, 18, 46) +
    T(200, 184, 'Tờ bìa bậc thang gồm 6 hình vuông', 'Staircase card of 6 squares', { size: 22, weight: 700, fill: '#0f172a' }),
    228
  );

  // ---- Check 2 figure: cylinder net with offset circles ----
  var figC2 = card(   // each base has r = 29, so once around is 182
    '<circle cx="146" cy="40" r="29" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
    '<rect x="109" y="69" width="182" height="52" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>' +
    '<circle cx="250" cy="150" r="29" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
    T(200, 204, 'Hai hình tròn gắn lệch nhau', 'The two circles are not in line', { size: 21, weight: 700, fill: '#0f172a' }),
    240
  );

  // ---- Practice 1 (find-error): 4-strip with 2 flaps on the SAME side (neutral colour!) ----
  var figP1 = card(
    drawSquareNet([[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [1, 3]], 96, 30, 52) +
    T(200, 168, 'Tờ bìa 6 hình vuông của Nam', 'Nam’s 6-square card', { size: 22, weight: 700, fill: '#0f172a' }),
    212
  );

  // ---- Practice 2 (what-if): move flap A at [0,3] down to dashed slot B at [2,3] ----
  var figP2 = (function () {
    var cells = [[0, 0], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3]];
    var labels = ['', 'A', '', '', '', ''];
    var bx = 104 + 3 * 48, by = 18 + 2 * 48;
    var inner = drawSquareNet(cells, 104, 18, 48, labels) +
      '<rect x="' + bx + '" y="' + by + '" width="48" height="48" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<text x="' + (bx + 24) + '" y="' + (by + 31) + '" text-anchor="middle" font-size="22" font-weight="700" fill="#475569">B</text>' +
      '<path d="M 298,42 C 328,62 328,118 298,136" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-dasharray="4 3"/>' +
      '<polygon points="304,132 294,139 305,143" fill="#0f766e"/>' +
      T(200, 192, 'Dời ô A xuống vị trí B', 'Move square A to slot B', { size: 22, weight: 700, fill: '#0f172a' });
    return card(inner, 236);
  })();

  // ---- Practice 3 (compute): Dice net [[0,0],[1,0],[1,1],[1,2],[1,3],[2,2]] ----
  var figP3 = (function () {
    var cells = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 2]], dots = [1, 2, 3, 0, 0, 0], inner = '';
    for (var i = 0; i < cells.length; i++) {
      var x = 100 + cells[i][1] * 50, y = 16 + cells[i][0] * 50;
      inner += '<rect x="' + x + '" y="' + y + '" width="50" height="50" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>';
      if (dots[i]) inner += drawDiceDots(x, y, 50, dots[i]);
      if (i === 4) inner += '<text x="' + (x + 25) + '" y="' + (y + 34) + '" text-anchor="middle" font-size="26" font-weight="800" fill="#0f766e">?</text>';
    }
    return card(inner + T(200, 196, 'Hai mặt đối diện cộng lại bằng 7', 'Opposite faces add up to 7', { size: 21, weight: 700, fill: '#0f172a' }), 232);
  })();

  // ---- Practice 4 (connect Gói hộp quà): true-scale cuboid net ----
  var figP4 = (function () {
    var f = [[72, 48, 92, 64], [164, 48, 36, 64], [200, 48, 92, 64], [292, 48, 36, 64], [72, 12, 92, 36], [200, 112, 92, 36]], inner = '';
    for (var i = 0; i < 6; i++) {
      inner += '<rect x="' + f[i][0] + '" y="' + f[i][1] + '" width="' + f[i][2] + '" height="' + f[i][3] + '" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>' +
        '<text x="' + (f[i][0] + f[i][2] / 2) + '" y="' + (f[i][1] + f[i][3] / 2 + 8) + '" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">' + (i + 1) + '</text>';
    }
    return card(inner + T(200, 186, 'Mặt 1 là mặt trước', 'Face 1 is the front', { size: 22, weight: 700, fill: '#0f172a' }), 222);
  })();

  // ---- Apply 1: Unfolded biscuit box with slanted glue flaps ----
  var figA1 = (function () {   // circles r = 13, so once around is 82
    var circle = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#fde68a" stroke="#b45309" stroke-width="2"/>'; };
    var body = function (x, w) { return '<rect x="' + x + '" y="42" width="' + w + '" height="66" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>'; };
    var s = circle(68, 29) + body(27, 82) + circle(68, 121) + body(159, 82) + circle(200, 121) + body(291, 26) + circle(304, 29) + circle(304, 121) + '<line x1="265" y1="16" x2="265" y2="134" stroke="#cbd5e1" stroke-width="1.5"/><line x1="134" y1="16" x2="134" y2="134" stroke="#cbd5e1" stroke-width="1.5"/>';
    ['Tờ 1', 'Tờ 2', 'Tờ 3'].forEach(function (t, i) { s += T([68, 200, 304][i], 164, t, 'Card ' + (i + 1), { size: 22, weight: 800, fill: '#0f172a' }); });
    return card(s, 200);
  })();

  // ---- Apply 2: Milk tin + peeled label laid flat ----
  var figA2 = card(
    '<ellipse cx="88" cy="46" rx="26" ry="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    '<rect x="62" y="46" width="52" height="84" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>' +
    '<rect x="62" y="64" width="52" height="48" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>' +
    '<ellipse cx="88" cy="130" rx="26" ry="8" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
    '<line x1="142" y1="88" x2="176" y2="88" stroke="#0f766e" stroke-width="3"/>' +
    '<polygon points="176,81 188,88 176,95" fill="#0f766e"/>' +
    '<rect x="200" y="64" width="163" height="48" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    '<path d="M 280,74 C 280,74 290,88 290,94 A 10,10 0 1 1 270,94 C 270,88 280,74 280,74 Z" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.8"/>' +
    T(200, 174, 'Bóc nhãn lon sữa trải phẳng', 'Peel and flatten a milk-tin label', { size: 20, weight: 700, fill: '#0f172a' }),
    218
  );

  // ---- Summary figure: 4 illustrated visual boxes (NO text-only boxes!) ----
  var figSummary = (function () {
    var W = 400, H = 360;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    /* Box 1: Cube unfolded into net */
    s += '<rect x="10" y="12" width="186" height="162" rx="14" fill="#f0fdfa" stroke="#0f766e" stroke-width="2.5"/>';
    s += '<polygon points="28,58 48,48 68,58 48,68" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>';
    s += '<polygon points="28,58 48,68 48,88 28,78" fill="#fcd34d" stroke="#b45309" stroke-width="1.5"/>';
    s += '<polygon points="68,58 48,68 48,88 68,78" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>';
    s += '<line x1="76" y1="68" x2="94" y2="68" stroke="#0f766e" stroke-width="2.2"/>';
    s += drawSquareNet([[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], 100, 36, 20);
    s += T(103, 124, '1. Trải phẳng', '1. Lay flat', { size: 20, weight: 800, fill: '#0f766e' });
    /* Box 2: No overlap, no gap */
    s += '<rect x="204" y="12" width="186" height="162" rx="14" fill="#fefce8" stroke="#ca8a04" stroke-width="2.5"/>';
    s += drawSquareNet([[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]], 256, 36, 20);
    s += T(297, 124, '2. Không chồng', '2. No overlap', { size: 20, weight: 800, fill: '#b45309' });
    /* Box 3: Cuboid opposite faces equal */
    s += '<rect x="10" y="186" width="186" height="162" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>';
    s += '<rect x="30" y="224" width="44" height="32" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>';
    s += '<rect x="74" y="224" width="24" height="32" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>';
    s += '<rect x="98" y="224" width="44" height="32" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>';
    s += '<rect x="142" y="224" width="24" height="32" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>';
    s += T(103, 298, '3. Mặt đối diện', '3. Pairs match', { size: 20, weight: 800, fill: '#1d4ed8' });
    /* Box 4: Cylinder net */
    s += '<rect x="204" y="186" width="186" height="162" rx="14" fill="#f0fdf4" stroke="#15803d" stroke-width="2.5"/>';
    s += '<circle cx="297" cy="214" r="12" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>';
    s += '<rect x="259" y="226" width="75" height="28" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.6"/>';
    s += '<circle cx="297" cy="266" r="12" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>';
    s += T(297, 304, '4. Trụ: 2 tròn', '4. 2 circles', { size: 20, weight: 800, fill: '#15803d' });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm5-nets',
    version: 1,
    minutes: 25,
    summary: q(
      'Cắt phẳng hộp ra thành hình khai triển; nhận biết tờ bìa nào gấp được thành hình lập phương, hình hộp chữ nhật và hình trụ.',
      'Unfold boxes into flat nets; tell which flat cards fold into a cube, cuboid or cylinder.'
    ),
    terms: [
      {
        vi: 'hình khai triển',
        en: 'net',
        note: q('hình phẳng thu được khi cắt theo vài cạnh rồi trải phẳng vỏ một hình khối', 'the flat shape you get by cutting along edges and laying a 3D shape flat')
      },
      {
        vi: 'mặt đối diện',
        en: 'opposite face',
        note: q('hai mặt nằm ở hai phía ngược nhau của hộp khi gấp lại, không có cạnh chung', 'two faces on opposite sides of a folded box with no shared edge')
      },
      {
        vi: 'hình trụ',
        en: 'cylinder',
        note: q('hình khối có hai đáy tròn bằng nhau và mặt xung quanh cong như lon sữa', 'a solid with two equal circular bases and one curved side like a milk tin')
      }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: q('Toán 5: Hình khai triển hình lập phương, hình hộp chữ nhật, hình trụ', 'Grade 5 Maths: Nets of cubes, cuboids and cylinders (Vietnamese)'),
        url: search('Toán 5 hình khai triển hình lập phương hình hộp chữ nhật hình trụ')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: q('Hình khai triển của hộp và hình trụ (tiếng Anh)', 'Nets of cubes, cuboids and cylinders for kids (English)'),
        url: search('nets of cube cuboid and cylinder primary maths')
      }
    ],
    steps: {
      hook: {
        scenario: q('Minh vẽ 6 hình vuông dính liền nhau thành 2 hàng, mỗi hàng 3 ô rồi định gấp thành hộp lập phương kín.', 'Minh drew 6 joined squares in 2 rows of 3 to fold into a closed cube.'),
        figure: { svg: figHook, alt: q('Tờ bìa gồm 6 hình vuông xếp thành 2 hàng, mỗi hàng 3 ô.', 'A flat card of 6 squares arranged in 2 rows of 3.') },
        prompt: q(
          'Gấp theo các đường nét đứt, tờ bìa 6 hình vuông này có thành hộp lập phương kín không?',
          'Folded along the dashed lines, does this 6-square card form a closed cube?'
        ),
        options: [
          { text: q('Có, vì đã đủ đúng 6 hình vuông', 'Yes, because it has all six squares') },
          { text: q('Không, sẽ có ô đè nhau, có mặt hở', 'No, some squares overlap and leave a hole') },
          { text: q('Có, nhưng phải gấp hai hàng trước', 'Yes, if you fold the two rows first') }
        ],
        answer: 1,
        reveal: q(
          'Tờ này có chỗ bốn ô chụm vào một góc nên phải cắt thêm mới gấp lên được. Gấp rồi vẫn có ô đè lên nhau, hộp vẫn hở.',
          'Where four squares meet at a corner, you must cut before you can fold. Even then, some squares overlap and the box stays open.'
        )
      },

      explore: {
        intro: q('**Tự xếp và gấp tờ bìa:** đặt 6 ô vuông lên lưới trống, kéo thanh Gấp, tìm mặt đối diện rồi đoán hình trụ.', '**Build and fold nets:** place 6 squares on the empty grid, drag Fold, find opposite faces, then make a guess about a cylinder.'),
        widget: 'm5-nets/fold',
        tasks: [
          { id: 't-two-nets', auto: true, text: q('Tạo **2 tờ bìa khác nhau** đều gấp thành hộp lập phương (xoay hay lật không tính là khác).', 'Build **2 different nets** that fold into a cube (turns or flips do not count as new).') },
          { id: 't-opposite', auto: true, text: q('Sang thẻ **Mặt đối diện**: tìm đúng ô đối diện dấu sao ở cả 2 tờ bìa.', 'Open **Opposite face**: find the square opposite the star on both nets.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán hình trụ**: đoán hình chữ nhật phải dài bao nhiêu để cuộn vừa quanh đáy rồi bấm **Cuộn xem**.', 'Open **Predict cylinder**: guess how long the rectangle must be to wrap round the base, then press **Roll & check**.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bốn điều cần nhớ về hình khai triển', 'Four key ideas about nets'),
            items: [
              { svg: picChain1, alt: q('Cắt dọc vài cạnh hộp lập phương rồi trải phẳng ra tờ bìa.', 'Cutting along cube edges and laying it flat into a net.'),
                text: q('Cắt vài cạnh hộp rồi trải phẳng ra được hình khai triển.', 'Cut along some box edges and lay it flat to get a net.') },
              { svg: picChain2, alt: q('Tờ bìa 6 hình vuông không chồng mặt và không hở mặt.', 'A 6-square net with no overlapping or missing faces.'),
                text: q('Lập phương cần 6 ô vuông, gấp không chồng mặt, không hở.', 'A cube needs 6 squares that fold with no overlap or gap.') },
              { svg: picChain3, alt: q('Hình khai triển hộp chữ nhật với các cặp mặt đối diện bằng nhau.', 'Cuboid net showing matching opposite pairs of rectangles.'),
                text: q('Ở hộp chữ nhật, các cặp mặt đối diện luôn bằng nhau.', 'In a cuboid, every pair of opposite faces matches in size.') },
              { svg: picChain4, alt: q('Hình trụ trải phẳng gồm 2 hình tròn bằng nhau và 1 hình chữ nhật.', 'Unfolded cylinder showing two equal circles and one rectangle.'),
                text: q('Hình trụ trải ra gồm 2 đáy tròn và 1 thân chữ nhật.', 'A cylinder unfolds into 2 equal circles and 1 rectangle.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**“Chỉ hình chữ thập mới gấp được thành hình lập phương.”** Không phải. Nhiều dáng khác như chữ T hay bậc thang cũng gấp kín được.', '**“Only the cross shape folds into a cube.”** Not so. Many other shapes like a T or staircase fold into a closed cube too.')
          },
          {
            type: 'check',
            question: { id: 'm5ne-c1', type: 'mcq',
            prompt: q('Tờ bìa bậc thang này có gấp thành hình lập phương kín được không?', 'Can this staircase card fold into a closed cube?'),
            figure: { svg: figC1, alt: q('Tờ bìa bậc thang gồm 6 hình vuông nối nhau.', 'A staircase card made of 6 joined squares.') },
            options: [
              { text: q('Không, hai ô đầu và cuối đè nhau', 'No, the first and last squares overlap'), feedback: q('Con giữ một ô ở giữa làm đáy, dựng từng bậc lên. Ô đầu và ô cuối về đâu?', 'Keep a middle square as the base and fold up each step. Where do the first and last squares go?') },
              { text: q('Không, vì thiếu dải bốn ô thẳng', 'No, it lacks a row of four squares'), feedback: q('Nhiều tờ có dải bốn ô, nhưng có bắt buộc không? Con thử gấp từng ô xem.', 'Many nets have a row of four, but is it a must? Try folding square by square.') },
              { text: q('Có, sáu ô thành sáu mặt khác nhau', 'Yes, each square makes its own face'), correct: true, feedback: q('Đúng rồi. Sáu ô về sáu mặt, không ô nào đè lên nhau.', 'Right. The six squares make six faces and none overlap.') }
            ],
            explain: q('Giữ một ô ở giữa làm đáy: các ô khác dựng thành bốn mặt bên và một nắp. Không có mặt nào bị hở.', 'Keep a middle square as the base. The others make four sides and a lid. No face is left open.') }
          },
          {
            type: 'check',
            question: { id: 'm5ne-c2', type: 'mcq',
            prompt: q('Hai hình tròn gắn lệch nhau. Cuộn tờ bìa thành hình trụ thì hai đầu có đóng kín không?', 'The two circles are not in line. When you roll the card into a cylinder, do both ends close?'),
            figure: { svg: figC2, alt: q('Hình chữ nhật có hai hình tròn gắn lệch nhau ở hai cạnh dài.', 'A rectangle with two circles on its long edges, not in line with each other.') },
            options: [
              { text: q('Có, mỗi hình tròn đóng một đầu', 'Yes, each circle closes one end'), correct: true, feedback: q('Đúng rồi. Gắn ở chỗ nào trên cạnh dài cũng đóng được đầu ống ấy.', 'Right. Anywhere along the long edge, the circle still closes that end.') },
              { text: q('Không, hai hình tròn phải thẳng hàng', 'No, the circles must be in line'), feedback: q('Khi cuộn lại, cả cạnh dài thành một vòng tròn. Trên vòng ấy có chỗ nào khác chỗ nào không?', 'When rolled, the whole long edge becomes a ring. Is any spot on the ring different from another?') },
              { text: q('Không, hai hình tròn đóng cùng một đầu', 'No, both circles close the same end'), feedback: q('Con nhìn xem mỗi hình tròn gắn ở cạnh nào của hình chữ nhật.', 'Look at which edge of the rectangle each circle is on.') }
            ],
            explain: q('Cạnh dài cuộn thành miệng ống. Hình tròn gắn ở đâu trên cạnh đó cũng gập vào vừa miệng.', 'The long edge rolls into the rim. A circle fixed anywhere along it folds in to fit.') }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q('**An toàn khi cắt bìa:** khi tự cắt bìa tập gấp ở nhà, con nhớ dùng kéo đầu tròn và cắt khi có người lớn ở gần nhé.', '**Safe paper cutting:** when cutting cardboard nets at home, always use rounded-tip scissors with an adult nearby.')
          }
        ]
      },

      summary: {
        figure: {
          svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Trải hộp ra phẳng; 2. Lập phương không chồng, không hở; 3. Hộp chữ nhật có mặt đối bằng nhau; 4. Hình trụ gồm 2 hình tròn và 1 hình chữ nhật.', '4-box summary: 1. Unfold box flat; 2. Cube has no overlap or gap; 3. Cuboid opposite faces match; 4. Cylinder has 2 circles and 1 rectangle.'),
          caption: q('Bốn điều cần nhớ về hình khai triển của hộp và hình trụ.', 'Four key ideas for box and cylinder nets.')
        },
        keyPoints: [
          { svg: picChain1, alt: q('Chiếc hộp và tờ bìa trải phẳng của nó.', 'A box and the flat card it opens into.'),
            text: q('Trải phẳng vỏ hộp được hình khai triển.', 'Cut edges to unfold a box flat.') },
          { svg: picChain2, alt: q('6 ô vuông gấp không chồng, không hở.', '6 squares fold with no overlap or gap.'),
            text: q('Lập phương: không chồng, không hở mặt nào.', 'Cube: 6 squares, no overlap or gap.') },
          { svg: picChain3, alt: q('Dải bốn mặt của hộp, hai cỡ xen kẽ.', 'A strip of four box faces in two alternating sizes.'),
            text: q('Hộp chữ nhật: mặt đối bằng nhau.', 'Cuboid opposite faces match in size.') },
          { svg: picChain4, alt: q('Hình trụ gồm 2 đáy tròn và 1 thân chữ nhật.', 'Cylinder has 2 circles and 1 rectangle.'),
            text: q('Hình trụ: 2 đáy tròn, 1 chữ nhật.', 'Cylinder: 2 equal circles, 1 rectangle.') }
        ],
        links: [
          { lesson: 'm5-box-surface', note: q('Trải hộp ra thành sáu mặt rồi thì tính được cần bao nhiêu giấy gói.', 'Once a box is laid flat as six faces, you can work out how much paper it needs.') },
          { lesson: 'm5-circle', note: q('Một vòng quanh đáy hình trụ chính là chu vi hình tròn.', 'Once around the base of a cylinder is the circumference of a circle.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm5ne-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Nam nói: “Tờ bìa có dải bốn ô và thêm hai ô, vậy chắc chắn gấp được hộp kín.” Nam quên điều gì?', 'Nam says: “My card has a row of four and two more squares, so it must fold into a closed box.” What has Nam missed?'),
            figure: { svg: figP1, alt: q('Tờ bìa của Nam: dải 4 ô ở dưới, 2 ô cạnh nhau ở phía trên.', 'Nam’s card: a row of 4 squares, with 2 squares side by side above it.') },
            options: [
              { text: q('Dải bốn ô không gấp thành vòng được', 'A row of four cannot fold round'), feedback: q('Con thử gấp một dải giấy bốn ô xem có khép lại thành vòng không.', 'Try folding a paper strip of four squares. Does it close into a ring?') },
              { text: q('Hai ô còn lại phải nằm ở hai phía', 'The other two must be on opposite sides'), correct: true, feedback: q('Đúng rồi. Cả hai cùng gập vào một đầu nên đầu kia bị hở.', 'Right. Both fold over the same end, so the other end stays open.') },
              { text: q('Phải là hình chữ thập mới gấp được', 'Only a cross shape can fold up'), feedback: q('Tờ bậc thang không phải chữ thập. Tờ đó gấp có kín không?', 'The staircase card is not a cross. Did it close?') }
            ],
            explain: q('Dải bốn ô thành bốn mặt bên. Hai ô còn lại phải ở hai phía của dải thì mới đóng được cả hai đầu.', 'The row of four makes the four sides. The other two must be on opposite sides of the row to close both ends.') },
          { id: 'm5ne-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Cắt ô A rồi dán sang chỗ B. Tờ bìa mới gấp lại thì thế nào?', 'Cut off square A and tape it at B. What happens when you fold the new card?'),
            figure: { svg: figP2, alt: q('Dải 4 ô có hai ô ở phía trên; mũi tên chỉ dời ô A xuống chỗ B ở phía dưới.', 'A row of 4 with two squares above; an arrow moves square A down to place B below.') },
            options: [
              { text: q('Vẫn hở, vì hai ô không thẳng hàng', 'Still open: the two are not in line'), feedback: q('Khi dải bốn ô khép thành vòng, ô trên và ô B gập vào những đầu nào?', 'When the row closes into a ring, which ends do the top square and B fold over?') },
              { text: q('Vẫn hở, vì số ô không đổi', 'Still open: the number is the same'), feedback: q('Vẫn là sáu ô. Nhưng chỗ của mỗi ô có quan trọng không?', 'There are still six squares. But does it matter where each one is?') },
              { text: q('Gấp được hộp kín, không mặt nào hở', 'It folds into a closed box'), correct: true, feedback: q('Đúng rồi. Bây giờ mỗi đầu có một ô đóng lại.', 'Right. Now each end has one square to close it.') }
            ],
            explain: q('Hai ô ở hai phía của dải bốn ô, mỗi ô đóng một đầu. Chúng không cần thẳng hàng với nhau.', 'The two squares are on opposite sides of the row, so each closes one end. They do not need to be in line.') },
          { id: 'm5ne-p3', type: 'mcq', kind: 'compute',
            prompt: q('Gấp tờ bìa này thành xúc xắc. Hai mặt đối diện cộng lại bằng 7 chấm. Mặt có dấu hỏi phải vẽ mấy chấm?', 'This card folds into a dice. Opposite faces add up to 7 dots. How many dots go on the face with the question mark?'),
            figure: { svg: figP3, alt: q('Tờ bìa xúc xắc: ba mặt có 1, 2, 3 chấm, hai mặt để trắng, một mặt có dấu hỏi.', 'A dice net: three faces have 1, 2 and 3 dots, two are blank and one has a question mark.') },
            options: [
              { text: q('4 chấm', '4 dots'), correct: true, feedback: q('Đúng rồi. Mặt dấu hỏi đối diện mặt 3 chấm: 7 − 3 = 4.', 'Right. The question mark is opposite the 3-dot face: 7 − 3 = 4.') },
              { text: q('5 chấm', '5 dots'), feedback: q('Số này đi với mặt 2 chấm. Dải bốn ô khép thành vòng thì mặt 2 chấm nằm cạnh hay đối diện dấu hỏi?', 'This goes with the 2-dot face. When the row closes into a ring, is that face next to or opposite the question mark?') },
              { text: q('6 chấm', '6 dots'), feedback: q('Số này đi với mặt 1 chấm. Gấp lại thì mặt 1 chấm là mặt bên hay là một đầu hộp?', 'This goes with the 1-dot face. After folding, is that face a side or an end of the box?') }
            ],
            explain: q('Trên dải bốn ô, hai mặt cách nhau đúng một ô thì đối diện nhau. Mặt dấu hỏi đối diện mặt 3 chấm nên có 4 chấm.', 'In a row of four, faces with one square between them are opposite. The question mark is opposite 3, so it needs 4 dots.') },
          { id: 'm5ne-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Gói hộp quà: hộp có ba cặp mặt bằng nhau. Mặt 1 là mặt trước. Minh muốn dán nơ ở mặt sau thì dán vào mặt nào?', 'Connecting to Wrapping a gift box: a box has three matching pairs of faces. Face 1 is the front. Which face should Minh put a bow on for the back?'),
            figure: { svg: figP4, alt: q('Hình khai triển của hộp chữ nhật: dải mặt 1, 2, 3, 4; mặt 5 ở trên mặt 1, mặt 6 ở dưới mặt 3.', 'Net of a cuboid: a row of faces 1, 2, 3, 4; face 5 above face 1 and face 6 below face 3.') },
            options: [
              { text: q('Mặt 4', 'Face 4'), feedback: q('Mặt 4 ở đầu kia của dải. Khép dải thành vòng thì mặt 4 chạm mặt nào?', 'Face 4 is at the other end of the row. When the row closes, which face does it touch?') },
              { text: q('Mặt 6', 'Face 6'), feedback: q('Mặt 6 nằm chéo xa mặt 1. Gấp lại thì mặt 6 là mặt bên hay là đáy hộp?', 'Face 6 is far across from face 1. After folding, is it a side or the bottom?') },
              { text: q('Mặt 3', 'Face 3'), correct: true, feedback: q('Đúng rồi. Mặt 1 và mặt 3 bằng nhau và nằm đối diện.', 'Right. Faces 1 and 3 are the same size and opposite each other.') }
            ],
            explain: q('Mặt trước và mặt sau là một cặp mặt đối diện nên bằng nhau. Mặt 1 cách mặt 3 đúng một mặt trên dải.', 'The front and back are opposite, so they match. On the row, there is just one face between 1 and 3.') }
        ]
      },

      apply: {
        intro: q('Ở nhà máy bao bì, vỏ hộp bánh và nhãn lon sữa đều bắt đầu từ những tờ giấy phẳng.', 'In packaging factories, biscuit boxes and milk-tin labels all start out as flat sheets.'),
        questions: [
          { id: 'm5ne-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Lan làm ống đựng bút hình trụ, có đáy và hở miệng. Lan nên cắt tờ bìa nào?', 'Lan is making a round pencil pot with a base and an open top. Which card should be cut out?'),
            figure: { svg: figA1, alt: q('Tờ 1: hình chữ nhật và hai hình tròn. Tờ 2: hình chữ nhật và một hình tròn. Tờ 3: hình chữ nhật hẹp và hai hình tròn.', 'Card 1: a rectangle and two circles. Card 2: a rectangle and one circle. Card 3: a narrow rectangle and two circles.') },
            options: [
              { text: q('Tờ 1', 'Card 1'), feedback: q('Cuộn tờ 1 lại thì cả hai đầu đều đóng. Bút cho vào chỗ nào?', 'Rolled up, card 1 has both ends closed. Where would the pencils go in?') },
              { text: q('Tờ 2', 'Card 2'), correct: true, feedback: q('Đúng rồi. Một hình tròn làm đáy, miệng ống để hở.', 'Right. One circle makes the base and the top stays open.') },
              { text: q('Tờ 3', 'Card 3'), feedback: q('Hình chữ nhật của tờ 3 chỉ rộng bằng hình tròn. Có quấn hết một vòng quanh đáy không?', 'The rectangle on card 3 is only as wide as the circle. Will it wrap all the way round?') }
            ],
            explain: q('Hình trụ đủ hai đáy thì có hai hình tròn. Ống bút hở miệng chỉ cần một, còn hình chữ nhật phải dài đúng một vòng quanh đáy.', 'A closed cylinder has two circles. An open pot needs only one, and the rectangle must be long enough to go once around the base.') },
          { id: 'm5ne-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Nhãn giấy quấn vừa kín một vòng quanh lon sữa. Bóc ra trải phẳng thì nhãn có hình gì?', 'A paper label wraps exactly once around a milk tin. Peel it off and lay it flat. What shape is it?'),
            figure: { svg: figA2, alt: q('Lon sữa hình trụ và tờ nhãn đã bóc ra trải phẳng.', 'A round milk tin and its label peeled off and laid flat.') },
            options: [
              { text: q('Hình chữ nhật dài bằng một vòng đáy', 'A rectangle, as long as once around'), correct: true, feedback: q('Đúng rồi. Cạnh dài của nhãn chính là một vòng quanh đáy lon.', 'Right. The long side of the label is once around the base.') },
              { text: q('Hình chữ nhật dài bằng bề ngang lon', 'A rectangle, as long as the tin is wide'), feedback: q('Nhãn dài bằng bề ngang thì có quấn được ra phía sau lon không?', 'If it were only as long as the tin is wide, could it reach round the back?') },
              { text: q('Hình tròn to bằng đáy lon', 'A circle the size of the base'), feedback: q('Hình tròn ấy che phần nào của lon? Nhãn này dán ở đâu?', 'Which part of the tin would that circle cover? Where does this label go?') }
            ],
            explain: q('Thân hình trụ trải phẳng thành hình chữ nhật. Chiều dài của nó bằng một vòng quanh đáy, hơn 3 lần bề ngang.', 'The side of a cylinder opens into a rectangle. Its length is once around the base, more than 3 times the width.') }
        ],
        mission: q(
          '**Thử ở nhà:** tìm một vỏ hộp kem đánh răng cũ, nhẹ nhàng tách theo mép dán để trải phẳng rồi chỉ cho người thân xem 3 cặp mặt đối diện bằng nhau (nếu cần cắt, dùng kéo đầu tròn khi có người lớn ở gần).',
          '**Try at home:** take an empty toothpaste box, gently open its glued seam to lay it flat, and point out the 3 matching pairs of opposite faces to someone at home (if cutting, use rounded-tip scissors with an adult nearby).'
        )
      },

      review: {
        cards: [
          { id: 'r-net', front: q('Hình khai triển của một cái hộp là gì?', 'What is the net of a box?'),
            back: q('Là hình phẳng có được khi cắt theo vài cạnh rồi trải phẳng toàn bộ vỏ hộp.', 'The flat shape you get by cutting along some edges and laying the box flat.') },
          { id: 'r-six', front: q('Đủ 6 hình vuông dính nhau có luôn gấp thành hình lập phương không?', 'Do any 6 joined squares fold into a cube?'),
            back: q('Không. Khi gấp không được có hai mặt chồng lên nhau và không được hở mặt nào.', 'No. When folded, no two faces may overlap and no face may stay open.') },
          { id: 'r-many', front: q('Một hình lập phương có mấy hình khai triển: chỉ một hay nhiều?', 'Does a cube have just one net or many?'),
            back: q('Có nhiều hình khai triển khác nhau như hình chữ thập, chữ T hay bậc thang.', 'Many different nets, such as a cross, a T-shape, or a staircase.') },
          { id: 'r-cuboid', front: q('Ở hình khai triển của hộp chữ nhật, các mặt nào bằng nhau?', 'In a cuboid net, which faces are equal?'),
            back: q('Các cặp mặt đối diện nhau khi gấp lại luôn có kích thước bằng nhau.', 'Pairs of faces that sit opposite each other when folded always match in size.') },
          { id: 'r-cyl', front: q('Hình khai triển của hình trụ gồm những hình phẳng nào?', 'What flat shapes make up a cylinder net?'),
            back: q('Hai hình tròn bằng nhau làm hai đáy và một hình chữ nhật dài đúng một vòng quanh đáy.', 'Two equal circles for the bases and a rectangle as long as one wrap around the base.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
