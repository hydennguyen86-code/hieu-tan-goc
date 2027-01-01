/* [GPT] KNTT Toán 7 tập hai, Bài 36–37. Original diagrams and examples. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, m = KL.widgets['m7-prisms/net-lab'].model;
  var INK = '#1e293b', BLUE = '#0369a1', GOLD = '#92400e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, size, fill) { return S.t(x, y, vi, en || vi, { size: size || 18, fill: fill || INK, weight: 800 }); }
  function pic(svg, vi, en) { return { svg: svg, alt: q(vi, en) }; }
  function tile(svg, altVi, altEn, vi, en) { return { svg: svg, alt: q(altVi, altEn), text: q(vi, en) }; }
  function option(vi, en, fbVi, fbEn, correct) { return { text: q(vi, en), feedback: q(fbVi, fbEn), correct: !!correct }; }
  function ask(id, kind, vi, en, options, explainVi, explainEn, figure) {
    var question = { id: id, type: 'mcq', kind: kind, prompt: q(vi, en), options: options, explain: q(explainVi, explainEn) };
    if (figure) question.figure = figure;
    return question;
  }

  var box = m.bases.box.points, cube = m.bases.cube.points, triangle = m.bases.triangle.points, trapezium = m.bases.trapezoid.points;
  var figHook = m.solid(box, 5, false, false);
  var figBox = m.solid(box, 5, false, true);
  var figCube = m.solid(cube, 3, false, true);
  var figTri = m.solid(triangle, 4, false, true);
  var figTri7 = m.solid(triangle, 7, false, true);
  var figTrap = m.solid(trapezium, 4, false, false);
  var figNet = m.net(triangle, 4);
  var figTriBase = m.baseFigure(triangle);
  var figTrapBase = m.baseFigure(trapezium);
  var figLayers = m.solid(triangle, 4, true, true);
  var figCubeLayers = m.solid(cube, 3, true, true);
  var figDiagonal = S.card((function () {
    var a = [89, 174], b = [254, 174], c = [307, 144], d = [142, 144], rise = 105;
    var bottom = [a, b, c, d], top = bottom.map(function (p) { return [p[0], p[1] - rise]; });
    var vertices = bottom.concat(top);
    function path(points, extra) { return '<polyline points="' + points.join(' ') + '" fill="none" stroke="' + BLUE + '" stroke-width="3"' + (extra || '') + '/>'; }
    return path([a, b, c, top[2], top[3], top[0], a]) + path([top[0], top[1], top[2]]) + path([top[1], b]) +
      path([a, d, c], ' stroke-dasharray="5 4"') + path([d, top[3]], ' stroke-dasharray="5 4"') +
      '<line x1="' + b[0] + '" y1="' + b[1] + '" x2="' + top[3][0] + '" y2="' + top[3][1] + '" stroke="#b45309" stroke-width="4" stroke-dasharray="9 4"/>' +
      vertices.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#0369a1"/>'; }).join('') +
      label(200, 200, '8 đỉnh · 12 cạnh', '8 vertices · 12 edges');
  })(), 240);
  function miniature(svg, x) {
    var drawing = svg.slice(svg.indexOf('>') + 1, -6).replace(/<g class="bi-svg">[\s\S]*?<\/g>/g, '');
    return '<g transform="translate(' + x + ' 100) scale(.31)">' + drawing + '</g>';
  }
  var figMap = S.card(
    label(200, 33, 'Lăng trụ đứng', 'Right prism', 23) +
    '<path d="M200,64V83M85,83H315M85,83V94M200,83V94M315,83V94" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
    miniature(figTriBase, 23) + miniature(figNet, 137) + miniature(m.solid(triangle, 4, true, false), 252) +
    label(85, 195, 'Hai đáy', 'Two bases', 18, GOLD) +
    label(200, 195, 'Mặt bên', 'Side faces', 18, BLUE) +
    label(315, 195, 'Các lớp', 'Layers', 18, BLUE) +
    label(200, 245, 'Sxq = C × h · V = Sđáy × h', 'Lateral area = P × h · Volume = B × h', 18),
    281
  );

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 7 unit 7 "Angles, Triangles, and Prisms", CC BY 4.0; words and pictures our own) ---------- */
  function rect(x, y, w, h, fill, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /* why figure: net of a 4 × 3 × 2 cm box at 24 px/cm; side strip 96 + 72 + 96 + 72 = 336 px = 14 cm, 48 px = 2 cm high */
  var figNetBox = S.card((function () {
    var s = '', x = 32;
    [4, 3, 4, 3].forEach(function (w) { s += rect(x, 92, w * 24, 48, '#dbeafe', 'side') + label(x + w * 12, 123, String(w), String(w), 20, BLUE); x += w * 24; });
    s += rect(32, 20, 96, 72, '#ffedd5', 'base') + rect(32, 140, 96, 72, '#ffedd5', 'base');
    s += label(80, 52, 'Đáy', 'Base', 22, GOLD) + label(80, 172, 'Đáy', 'Base', 22, GOLD);
    s += label(380, 123, '2', '2', 20, BLUE);
    s += label(254, 190, 'Sxq = 14 × 2 = 28 cm²', 'Lateral = 14 × 2 = 28 cm²', 22, INK);
    return s;
  })());
  /* check: right prism, equilateral base 3 cm, height 5 cm; strip of 3 faces at 20 px/cm (180 × 100 px), total length left as ? */
  var figPrismStrip = S.card((function () {
    var s = '<g transform="translate(12 0)"><polygon points="40,60 100,60 100,160 40,160" fill="#e0f2fe" stroke="none"/>' +
      '<path d="M40,160 L100,160 M40,60 L100,60 L70,35 Z M40,60 L40,160 M100,60 L100,160" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M40,160 L70,135 L100,160 M70,135 L70,35" fill="none" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="6 5"/></g>';
    s += label(82, 184, '3 cm', '3 cm', 18, INK) + label(48, 116, '5 cm', '5 cm', 18, INK).replace(/text-anchor="middle"/g, 'text-anchor="end"');
    s += S.arrow(128, 72, 172, 72, '#64748b', 3);
    [0, 1, 2].forEach(function (i) { s += rect(188 + i * 60, 52, 60, 100, '#dbeafe', 'strip') + label(218 + i * 60, 44, '3 cm', '3 cm', 18, INK); });
    s += label(182, 108, '5 cm', '5 cm', 18, INK).replace(/text-anchor="middle"/g, 'text-anchor="end"');
    s += '<path d="M188,164 V172 H368 V164" fill="none" stroke="#c2410c" stroke-width="3"/>' + label(278, 198, '? cm', '? cm', 20, '#c2410c');
    return s;
  })());

  KL.registerLesson({
    id: 'm7-prisms', version: 8, minutes: 36,
    summary: q('Bọc giấy quanh hộp và xếp kín lòng hộp cần hai phép tính khác nhau. Con thử trải mặt bên và xếp các lớp để biết vì sao.', 'Wrapping a box and filling it use different calculations. Unfold the sides and stack layers to see why.'),
    terms: [
      q('hình hộp chữ nhật', 'rectangular prism'), q('hình lập phương', 'cube'), q('hình lăng trụ đứng tam giác', 'right triangular prism'),
      q('hình lăng trụ đứng tứ giác', 'right quadrilateral prism'), q('mặt đáy', 'base face'), q('cạnh bên', 'lateral edge'),
      q('chiều cao của lăng trụ', 'height of a prism'), q('diện tích xung quanh', 'lateral surface area'), q('thể tích', 'volume')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính thể tích lăng trụ: hộp, lều, bể nước', en: 'Volume of a prism: boxes, tents, tanks' },
        url: 'https://www.youtube.com/watch?v=dELWVWQREh8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Diện tích xung quanh = chu vi đáy × chiều cao', en: 'Lateral area = base perimeter × height' },
        url: 'https://www.youtube.com/watch?v=6CkfHT8xjHs' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Mặt đáy, mặt bên, cạnh bên của lăng trụ đứng', en: 'Bases, faces and edges of a right prism' },
        url: 'https://www.youtube.com/watch?v=x4B-4ScoHA0' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mặt bên, hình khai triển và thể tích lăng trụ', 'Prism sides, nets and volume'), url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('right prism lateral surface area nets volume cross section') }
    ],
    steps: {
      hook: {
        scenario: q('Con có một hộp bút dạng hình hộp chữ nhật. Con muốn quấn giấy màu quanh bốn mặt bên và để nguyên hai đáy.', 'You have a rectangular box for pencils. You want to wrap its four side faces in coloured paper and leave its two bases bare.'),
        figure: pic(figHook, 'Hộp chữ nhật có hai đáy và bốn mặt bên. Mặt đáy phía trên tô vàng.', 'A rectangular box with two bases and four side faces. The top base is yellow.'),
        prompt: q('Khi trải bốn mặt bên nối tiếp nhau, chiều dài của dải giấy bằng gì?', 'When the four side faces unfold into a strip, what is its length?'),
        options: [
          { text: q('Chiều dài của một cạnh đáy.', 'The length of one base edge.') },
          { text: q('Chu vi của một mặt đáy.', 'The perimeter of one base.') },
          { text: q('Chiều cao của chiếc hộp.', 'The height of the box.') }
        ],
        answer: 1,
        reveal: q('Mỗi mặt bên tựa trên một cạnh đáy. Nối bốn mặt bên thành dải thì chiều dài là tổng bốn cạnh, tức chu vi đáy.', 'Each side face sits on a base edge. Join all four side faces in a strip and their widths add up to the base perimeter.')
      },
      explore: {
        widget: 'm7-prisms/net-lab',
        intro: q('Con chọn hình và đổi chiều cao. Bấm Trải mặt bên để xem dải hình chữ nhật, hoặc bấm Chia lớp để xem các lớp cao 1 cm.', 'Pick a shape and change its height. Press Unfold side faces to see a strip of rectangles or Show layers to see slices 1 cm high.'),
        tasks: [
          { id: 'net', auto: true, text: q('Chọn Đáy tam giác và Trải mặt bên. Dải có mấy hình chữ nhật?', 'Pick Triangle base and Unfold side faces. How many rectangles are in the strip?') },
          { id: 'layers', auto: true, text: q('Chọn Đáy hình thang rồi bấm Chia lớp. Vì sao các lớp có cùng thể tích?', 'Pick Trapezium base, then Show layers. Why do the layers all have equal volumes?') },
          { id: 'raise', auto: true, text: q('Chọn Hộp chữ nhật và tăng chiều cao lên 6 cm. Phần nào của khối không đổi?', 'Pick Rectangular box and raise the height to 6 cm. What stays the same?') },
          { id: 'cube', auto: true, text: q('Chọn Lập phương ở chế độ Khối. Cạnh bên và cạnh đáy có cùng độ dài không?', 'Pick Cube in Solid view. Are its lateral edges and base edges the same length?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Nhìn mặt và cạnh', 'Find the faces and edges'), items: [
          tile(figBox, 'Hình hộp chữ nhật có mặt đáy tô vàng, cạnh bên cao 5 cm.', 'Rectangular prism, yellow top base and height 5 cm.', 'Hình hộp chữ nhật có sáu mặt chữ nhật. Mặt vuông cũng là hình chữ nhật.', 'A rectangular box has six rectangular faces. A square is a kind of rectangle.'),
          tile(figCube, 'Hình lập phương có cạnh đáy và cạnh bên đều dài 3 cm.', 'Cube with base and lateral edges 3 cm long.', 'Hình lập phương là hình hộp chữ nhật có sáu mặt vuông.', 'A cube is a rectangular prism with six square faces.'),
          tile(figTri, 'Lăng trụ đứng có hai đáy là tam giác và ba mặt bên hình chữ nhật.', 'Right prism with two triangle bases and three rectangular side faces.', 'Đáy tam giác có ba cạnh, nên lăng trụ đứng tam giác có ba mặt bên.', 'A triangle base has three edges, so a right triangular prism has three side faces.'),
          tile(figTrap, 'Lăng trụ đứng có hai đáy là hình thang bằng nhau. Mỗi cạnh đáy ứng với một mặt bên.', 'A right prism with matching trapezium bases. Each base edge matches a side face.', 'Đáy có bốn cạnh thì có bốn mặt bên. Hai đáy bằng nhau và song song.', 'With four base edges, there are four side faces. The bases are equal and parallel.')
        ] },
        { type: 'figure', svg: figDiagonal,
          alt: q('Khung hộp chữ nhật có tám đỉnh xanh. Nét đứt cam nối hai đỉnh đối diện không thuộc cùng một mặt.', 'Wireframe box with eight blue vertices. A dashed orange segment joins opposite corners that share no face.'),
          caption: q('Hình hộp chữ nhật và hình lập phương đều có 8 đỉnh, 12 cạnh, 4 đường chéo đi qua trong khối. Hình tô cam một đường chéo.', 'A rectangular prism and a cube each have 8 vertices, 12 edges and 4 diagonals through the solid. One diagonal is marked in orange.') },
        { type: 'chain', title: q('Từ mặt bên đến thể tích', 'From side faces to volume'), items: [
          tile(figTriBase, 'Đáy tam giác vuông có ba cạnh 4 cm, 3 cm, 5 cm.', 'Right triangular base with sides 4 cm, 3 cm and 5 cm.', 'Hai cạnh góc vuông 4 cm và 3 cm cho diện tích một đáy là 6 cm².', 'Perpendicular sides of 4 cm and 3 cm give one base area of 6 cm².'),
          tile(figNet, 'Ba hình chữ nhật rộng 4, 3, 5 cm cùng cao 4 cm ghép thành dải.', 'Three rectangles of widths 4, 3 and 5 cm and height 4 cm form a strip.', 'Trải mặt bên thành dải. Chiều dài là chu vi đáy, chiều rộng là chiều cao lăng trụ.', 'Unfold the side faces into a strip. Its length is the base perimeter and its width is the prism height.'),
          tile(figLayers, 'Lăng trụ đáy tam giác chia bốn lớp. Mỗi lớp cao 1 cm.', 'Triangular prism split into four layers, each 1 cm high.', 'Mỗi lớp 1 cm có thể tích 6 cm³. Bốn lớp chiếm 24 cm³.', 'Each 1 cm layer has volume 6 cm³. Four layers take up 24 cm³.')
        ] },
        { type: 'figure', svg: figNetBox,
          alt: q('Hình khai triển đúng tỉ lệ của hình hộp chữ nhật 4 × 3 × 2 cm gồm dải bốn mặt bên dài 14 cm, cao 2 cm và hai mặt đáy 4 × 3 cm gắn trên dưới.', 'Proportional net of a 4 × 3 × 2 cm rectangular prism showing the 14 cm by 2 cm lateral strip and two 4 × 3 cm bases.'),
          caption: q('Trải phẳng hộp 4 × 3 × 2 cm: bốn mặt bên thành dải dài 14 cm (chu vi đáy), cao 2 cm, cộng hai mặt đáy.', 'Unfolding a 4 × 3 × 2 cm box turns the four side faces into a 14 cm strip (base perimeter) by 2 cm, plus two bases.') },
        { type: 'text', text: q('Gọi C là chu vi một đáy, Sđáy là diện tích một đáy và h là chiều cao. Khi đó Sxq = C × h, còn V = Sđáy × h.', 'Let P be one base perimeter, B one base area and h the prism height. Then lateral area = P × h, and volume = B × h.') },
        { type: 'text', text: q('Hình hộp chữ nhật đáy a × b, cao h có Sxq = 2(a + b)h và V = abh. Hình lập phương cạnh a có Sxq = 4a² và V = a³.', 'For a box with a × b base and height h, its lateral area is 2(a + b) × h and volume is a × b × h. For a cube of edge a, lateral area is 4a² and volume is a³.') },
        { type: 'callout', kind: 'myth', text: q('**Diện tích xung quanh gồm mọi mặt.** Diện tích xung quanh chỉ tính các mặt bên. Muốn bọc kín khối, con cộng thêm diện tích hai đáy.', '**Lateral area includes all faces.** Lateral area counts the side faces. To cover the solid completely, add both base areas.') },
        { type: 'callout', kind: 'myth', text: q('**Thể tích bằng chu vi đáy nhân chiều cao.** Chu vi đo viền đáy, dùng cho dải mặt bên. Thể tích dùng diện tích của một đáy.', '**Volume is base perimeter times height.** The perimeter measures the base outline and gives the side strip. For volume, use the area of one base.') },
        { type: 'check', question: ask('c-count', 'explain', 'Lăng trụ đứng đáy tam giác có tất cả bao nhiêu mặt?', 'How many faces does a right triangular prism have in total?', [
          option('5 mặt', '5 faces', 'Đúng: 3 mặt bên (mỗi cạnh đáy một mặt) cộng 2 mặt đáy.', 'Right: 3 side faces (one per base edge) plus 2 bases.', true),
          option('3 mặt', '3 faces', 'Con mới đếm 3 mặt bên, quên 2 mặt đáy tam giác.', 'You counted only the 3 side faces and forgot the 2 triangle bases.'),
          option('6 mặt', '6 faces', 'Sáu mặt là của hình hộp chữ nhật (4 mặt bên + 2 đáy). Đáy tam giác chỉ có 3 cạnh.', 'Six faces belong to a rectangular box (4 sides + 2 bases). A triangle base has only 3 edges.')
        ], 'Số mặt bên bằng số cạnh đáy: 3. Cộng thêm 2 mặt đáy được 3 + 2 = 5 mặt.', 'The number of side faces equals the number of base edges: 3. Adding the 2 bases gives 3 + 2 = 5 faces.') },
        { type: 'check', question: ask('m7-pri-chk-net-prism', 'explain', 'Lăng trụ đứng đáy tam giác đều cạnh 3 cm, cao 5 cm. Khi trải phẳng 3 mặt bên nối tiếp thành một dải chữ nhật, dải đó có kích thước bao nhiêu?', 'A right prism has an equilateral triangle base of side 3 cm and height 5 cm. When its 3 side faces unfold into one flat rectangle, what are the strip\'s dimensions?', [
          option('Dài 9 cm, rộng 5 cm (chu vi đáy × chiều cao)', '9 cm long by 5 cm wide (base perimeter × height)', 'Đúng. Ba mặt bên mỗi mặt rộng 3 cm ghép nối tiếp thành dải dài 3 + 3 + 3 = 9 cm (chu vi đáy) và cao 5 cm.', 'Right. Three side faces of width 3 cm unfold into a strip 3 + 3 + 3 = 9 cm long (base perimeter) and 5 cm high.', true),
          option('Dài 3 cm, rộng 5 cm (chỉ tính một mặt bên)', '3 cm long by 5 cm wide (counting just one side)', '3 cm × 5 cm mới là kích thước của một mặt bên. Lăng trụ đứng tam giác có 3 mặt bên nên chiều dài dải là 3 · 3 = 9 cm.', '3 cm by 5 cm is just one side face. A triangular prism has 3 side faces, making the strip 3 · 3 = 9 cm long.'),
          option('Dài 15 cm, rộng 3 cm (lấy cạnh nhân chiều cao)', '15 cm long by 3 cm wide (edge times the height)', 'Con đang nhân 3 · 5 = 15 cm cho chiều dài, nhưng 3 mặt bên nối liền nhau theo cạnh đáy 3 cm (tổng 9 cm), còn chiều cao giữ nguyên 5 cm.', 'You multiplied 3 · 5 = 15 cm; the 3 faces join along their 3 cm base edges (total 9 cm) while the height stays 5 cm.')
        ], 'Dải 3 mặt bên có chiều dài bằng chu vi đáy (3 + 3 + 3 = 9 cm) và chiều rộng bằng chiều cao lăng trụ (5 cm), nên Sxq = 9 · 5 = 45 cm².', 'The 3-face lateral strip has length equal to the base perimeter (3 + 3 + 3 = 9 cm) and width equal to the height (5 cm), giving lateral area 45 cm².',
          pic(figPrismStrip, 'Lăng trụ đứng tam giác đều cạnh đáy 3 cm cao 5 cm có mũi tên trải phẳng thành dải 3 mặt bên liên tiếp với tổng chiều dài đánh dấu hỏi.', 'A right equilateral triangular prism (3 cm base edge, 5 cm height) with an arrow unfolding its 3 side faces into a strip whose total length is marked ?.')) }
      ] },
      summary: {
        figure: pic(figMap, 'Sơ đồ lăng trụ đứng gồm hai đáy, dải mặt bên, các lớp và hai công thức.', 'Right prism map: two bases, side strip, layers and two formulas.'),
        keyPoints: [
          tile(figTrapBase, 'Mặt đáy hình thang có hai cạnh song song dài 6 cm và 3 cm.', 'Trapezium base with parallel sides of 6 cm and 3 cm.', 'Hai mặt đáy của lăng trụ bằng nhau và song song.', 'The prism’s two bases are equal and parallel.'),
          tile(figNet, 'Các hình chữ nhật nối thành một dải.', 'Rectangular side faces unfold into a strip.', 'Diện tích xung quanh = chu vi đáy × chiều cao.', 'Lateral area = base perimeter × height.'),
          tile(figLayers, 'Bốn lớp bằng nhau chồng lên nhau.', 'Four equal layers sit on top of each other.', 'Thể tích = diện tích đáy × chiều cao.', 'Volume = base area × height.'),
          tile(figCube, 'Hình lập phương cạnh 3 cm.', 'Cube with 3 cm edges.', 'Lập phương cạnh a có thể tích a³.', 'A cube with edge a has volume a³.')
        ]
      ,
        links: [{"lesson":"m3-perimeter-area","note":{"vi":"Chu vi và diện tích hình chữ nhật ở lớp 3 là nền tảng để tính diện tích xung quanh và thể tích hình hộp, lăng trụ.","en":"Rectangle perimeter and area from grade 3 are the base for prism lateral area and volume."}},{"lesson":"m3-symmetry","note":{"vi":"Ở lớp 3 con đã nhận diện khối hộp chữ nhật và khối lập phương; bài này mở ra hình khai triển và công thức tính.","en":"In grade 3 you named cuboids and cubes; here you unfold their nets and compute area and volume."}}]
      },
      practice: { questions: [
        ask('p-cube', 'find-error', 'Nam bảo hình lập phương không thuộc nhóm hình hộp chữ nhật. Nam nhầm ở đâu?', 'Nam says a cube is not a rectangular prism. What mistake did he make?', [
          option('Mỗi hình vuông cũng là hình chữ nhật.', 'Every square is a rectangle.', 'Mặt của hình lập phương là hình chữ nhật có các cạnh bằng nhau.', 'Each cube face is a rectangle whose sides are all equal.', true),
          option('Hình lập phương chỉ có bốn mặt.', 'A cube has only four faces.', 'Bốn mặt bên và hai mặt đáy cho sáu mặt.', 'Four sides and two bases give six faces.'),
          option('Hộp chữ nhật luôn có sáu mặt vuông.', 'A rectangular prism always has six square faces.', 'Hộp 4 × 3 × 5 có mặt chữ nhật không vuông.', 'A 4 × 3 × 5 box has rectangular faces that are not square.')
        ], 'Hình lập phương là trường hợp riêng của hình hộp chữ nhật khi ba kích thước bằng nhau.', 'A cube is a special rectangular prism with all three dimensions equal.'),
        ask('p-double', 'what-if', 'Giữ nguyên đáy và tăng gấp đôi chiều cao của lăng trụ đứng. Điều gì xảy ra?', 'Keep the base and double a right prism’s height. What happens?', [
          option('Diện tích xung quanh và thể tích đều gấp đôi.', 'Lateral area and volume both double.', 'Cả hai công thức đều nhân với chiều cao.', 'Both calculations multiply by the height.', true),
          option('Chỉ diện tích xung quanh gấp đôi.', 'Only the lateral area doubles.', 'Số lớp cùng đáy cũng tăng gấp đôi.', 'The number of layers with that base also doubles.'),
          option('Thể tích gấp đôi, diện tích xung quanh giữ nguyên.', 'Volume doubles and lateral area stays the same.', 'Các mặt bên cao gấp đôi, nên diện tích mặt bên cũng gấp đôi.', 'The side faces are twice as tall, so their area doubles too.')
        ], 'Chu vi và diện tích đáy giữ nguyên. Cả Sxq và V tỉ lệ thuận với h.', 'Base perimeter and base area stay fixed. Both lateral area and volume are proportional to height.'),
        ask('p-net', 'explain', 'Vì sao chiều dài của dải mặt bên bằng chu vi đáy?', 'Why is the side strip as long as the base perimeter?', [
          option('Mỗi đoạn của dải ứng với một cạnh đáy.', 'Each part of the strip matches a base edge.', 'Cộng các cạnh của một đáy là tính chu vi đáy.', 'Adding the base edge lengths gives the base perimeter.', true),
          option('Mỗi đoạn bằng chiều cao của lăng trụ.', 'Every part is as long as the prism is tall.', 'Chiều cao lăng trụ là chiều rộng của dải, vuông góc với chiều dài dải.', 'The prism height is shared by all faces across the strip, perpendicular to its length.'),
          option('Phải cộng cả các cạnh của hai đáy.', 'We need to add the edges of both bases.', 'Một đáy đã có đủ một cạnh cho mỗi mặt bên.', 'One base already has one edge for each side face.')
        ], 'Mỗi hình chữ nhật trong dải nằm trên một cạnh khác nhau của cùng một đáy.', 'Each rectangle in the strip sits along a different edge of the same base.', pic(figNet, 'Ba mặt bên của lăng trụ đáy tam giác mở thành dải.', 'Three side faces of a triangular prism open into a strip.')),
        ask('p-lateral-box', 'compute', 'Hộp trong hình có đáy 4 cm × 3 cm, cao 5 cm. Diện tích xung quanh bằng bao nhiêu?', 'The box has a 4 cm × 3 cm base and is 5 cm tall. What is its lateral area?', [
          option('70 cm²', '70 cm²', 'Chu vi đáy 2(4 + 3) = 14 cm, nhân chiều cao 5 cm.', 'Base perimeter 2(4 + 3) = 14 cm, times the 5 cm height.', true),
          option('35 cm²', '35 cm²', 'Con mới cộng 4 + 3 = 7 cm, tức nửa chu vi đáy. Chu vi đáy là 2(4 + 3) = 14 cm.', 'You used 4 + 3 = 7 cm, half the base perimeter. The perimeter is 2(4 + 3) = 14 cm.'),
          option('94 cm²', '94 cm²', 'Con cộng thêm hai đáy (mỗi đáy 12 cm²). Diện tích xung quanh chỉ gồm bốn mặt bên.', 'You added both bases (12 cm² each). Lateral area is only the four side faces.'),
          option('60 cm²', '60 cm²', '4 × 3 × 5 là thể tích, đơn vị cm³.', '4 × 3 × 5 is the volume, in cm³.')
        ], 'Sxq = 2(4 + 3) × 5 = 14 × 5 = 70 cm².', 'Lateral area = 2(4 + 3) × 5 = 14 × 5 = 70 cm².', pic(figBox, 'Hộp chữ nhật có cạnh đáy phía trước 4 cm, chiều cao 5 cm.', 'Rectangular box with a 4 cm front base edge and a height of 5 cm.')),
        ask('p-lateral-err', 'find-error', 'Lan tính diện tích xung quanh của hình lập phương cạnh 3 cm được 54 cm². Lan nhầm ở đâu?', 'Lan finds the lateral area of a 3 cm cube as 54 cm². What went wrong?', [
          option('Lan tính cả sáu mặt. Bốn mặt bên chỉ có 4 × 9 = 36 cm².', 'Lan counted all six faces; four sides give 4 × 9 = 36 cm².', 'Đúng: 6 × 9 = 54 là diện tích toàn phần.', 'Right: 6 × 9 = 54 is the total surface area.', true),
          option('Lan tính đúng vì hình lập phương có đủ 6 mặt bằng nhau.', 'Lan is right because a cube has all six equal square faces.', 'Sáu mặt là diện tích toàn phần. Diện tích xung quanh bỏ hai đáy.', 'Six faces is the total surface area. Lateral area leaves out the two bases.'),
          option('Phải ra 12 cm² vì bốn cạnh đáy dài 4 × 3 = 12 cm.', 'It should be 12 cm² since the four base edges total 12 cm.', '4 × 3 = 12 cm là chu vi đáy, còn phải nhân với chiều cao 3 cm.', '4 × 3 = 12 cm is the base perimeter; it still has to be multiplied by the 3 cm height.')
        ], 'Sxq = 4a² = 4 × 3² = 36 cm². Thêm hai đáy mới được 54 cm².', 'Lateral area = 4a² = 4 × 3² = 36 cm². Adding the two bases gives 54 cm².', pic(figCube, 'Hình lập phương cạnh 3 cm.', 'A cube with 3 cm edges.')),
        ask('p-lateral-shape', 'what-if', 'Hộp đáy 4 cm × 3 cm, cao 5 cm. Đổi đáy thành 5 cm × 2 cm, vẫn cao 5 cm. Diện tích xung quanh thay đổi thế nào?', 'A box has a 4 cm × 3 cm base and is 5 cm tall. Change the base to 5 cm × 2 cm, still 5 cm tall. How does the lateral area change?', [
          option('Không đổi, vẫn 70 cm².', 'It stays the same, 70 cm².', 'Đúng: chu vi đáy vẫn là 14 cm, chiều cao vẫn 5 cm.', 'Right: the base perimeter is still 14 cm and the height is still 5 cm.', true),
          option('Giảm, vì đáy nhỏ hơn.', 'It goes down, because the base is smaller.', 'Diện tích đáy giảm (10 cm² so với 12 cm²) nhưng Sxq chỉ phụ thuộc chu vi đáy: 2(5 + 2) = 14 cm.', 'The base area drops (10 cm² vs 12 cm²), but lateral area depends only on the base perimeter: 2(5 + 2) = 14 cm.'),
          option('Tăng, vì cạnh 5 cm dài hơn.', 'It goes up, because the 5 cm side is longer.', 'Cạnh dài thêm 1 cm nhưng cạnh kia ngắn đi 1 cm, nên chu vi giữ nguyên.', 'One side grows by 1 cm but the other shrinks by 1 cm, so the perimeter stays the same.')
        ], 'Sxq = C × h. Hai đáy cùng chu vi 14 cm và cùng chiều cao 5 cm thì Sxq bằng nhau: 70 cm².', 'Lateral area = P × h. Same 14 cm perimeter and same 5 cm height give the same lateral area: 70 cm².'),
        ask('p-cube-volume', 'compute', 'Hình lập phương có cạnh 3 cm. Thể tích bằng bao nhiêu?', 'A cube has edge 3 cm. What is its volume?', [
          option('27 cm³', '27 cm³', 'Ba lớp, mỗi lớp có 9 khối 1 cm³.', 'There are three layers of nine unit cubes.', true),
          option('9 cm³', '9 cm³', '3 × 3 là diện tích đáy tính bằng cm². Cần nhân thêm chiều cao.', '3 × 3 gives the base area in cm². Multiply by the height as well.'),
          option('36 cm³', '36 cm³', '4 × 3 × 3 là diện tích xung quanh tính bằng cm².', '4 × 3 × 3 gives lateral area in cm².')
        ], 'V = 3 × 3 × 3 = 27 cm³.', 'V = 3 × 3 × 3 = 27 cm³.', pic(figCubeLayers, 'Khối lập phương cạnh 3 cm chia làm ba lớp bằng nhau.', 'A 3 cm cube split into three equal layers.')),
        ask('p-box-parts', 'explain', 'Đường chéo của hình hộp chữ nhật nối hai đỉnh nào, và có mấy đường?', 'Which two vertices does a diagonal of a rectangular prism join, and how many are there?', [
          option('Hai đỉnh đối nhau, không cùng nằm trên mặt nào. Có 4 đường.', 'Two opposite vertices that share no face. There are 4.', 'Mỗi đỉnh có đúng một đỉnh đối nhau qua lòng hộp. 8 đỉnh ghép thành 4 cặp.', 'Each vertex has exactly one opposite vertex through the inside. 8 vertices make 4 pairs.', true),
          option('Hai đỉnh đối nhau nằm trên cùng một mặt hộp. Có 12 đường.', 'Two opposite vertices on the same face. There are 12.', 'Đoạn đó là đường chéo của một mặt, nằm trên mặt hộp. Đường chéo của hình hộp đi xuyên qua lòng hộp.', 'That is a diagonal of one face, lying on the surface. A diagonal of the prism goes through the inside.'),
          option('Hai đỉnh kề nhau nằm trên cùng một cạnh hộp. Có 12 đường.', 'Two neighbouring vertices on one edge. There are 12.', 'Đoạn nối hai đỉnh kề nhau là một cạnh. Hình hộp có 12 cạnh.', 'A segment joining neighbouring vertices is an edge. The prism has 12 edges.')
        ], 'Hình hộp chữ nhật có 8 đỉnh, 12 cạnh và 4 đường chéo. Mỗi đường chéo nối hai đỉnh đối nhau qua lòng hộp.', 'A rectangular prism has 8 vertices, 12 edges and 4 diagonals. Each diagonal joins two opposite vertices through the inside.', pic(figDiagonal, 'Khung hộp chữ nhật, nét đứt cam là một đường chéo.', 'Wireframe box with one diagonal dashed in orange.'))
      ] },
      apply: {
        intro: q('Muốn mua giấy bọc, con chọn đúng các mặt cần bọc. Muốn biết hộp chứa được bao nhiêu, con tính phần không gian trong lòng hộp.', 'To buy wrapping paper, decide which faces need covering. To find how much a box holds, calculate the space inside.'),
        questions: [
          Object.assign(ask('a-cover', 'real-world', 'Con dán giấy kín sáu mặt một hộp quà. Cần cộng gì vào diện tích xung quanh?', 'You cover all six faces of a gift box. What should you add to the lateral area?', [
            option('Diện tích hai mặt đáy.', 'The area of both bases.', 'Dải mặt bên còn thiếu đúng hai đáy.', 'Only the two bases are missing from the side strip.', true),
            option('Diện tích một mặt đáy.', 'The area of one base.', 'Bọc kín thì cả hai đáy đều cần giấy.', 'Covering the whole box requires paper for both bases.'),
            option('Thể tích của chiếc hộp.', 'The volume of the box.', 'Thể tích và diện tích có đơn vị khác nhau nên không cộng được.', 'Volume and area have different units and cannot be added.')
          ], 'Diện tích toàn phần bằng diện tích xung quanh cộng hai lần diện tích một đáy.', 'The total surface area is the lateral area plus twice the area of one base.', pic(figBox, 'Hộp chữ nhật có một đáy tô vàng ở trên.', 'Rectangular box with its top base coloured yellow.')), { kind: 'connect' }),
          ask('a-lateral-prism', 'real-world', 'Khối gỗ trong hình là lăng trụ đứng, đáy là tam giác vuông cạnh 3 cm, 4 cm, 5 cm, cao 7 cm. Con sơn ba mặt bên. Diện tích cần sơn là bao nhiêu?', 'The wooden block is a right prism with a 3-4-5 cm right-triangle base, 7 cm tall. You paint the three side faces. How much area is painted?', [
            option('84 cm²', '84 cm²', 'Chu vi đáy 3 + 4 + 5 = 12 cm, nhân chiều cao 7 cm.', 'Base perimeter 3 + 4 + 5 = 12 cm, times the 7 cm height.', true),
            option('49 cm²', '49 cm²', 'Con quên cạnh 5 cm của đáy: (3 + 4) × 7 = 49. Chu vi đáy là 3 + 4 + 5 = 12 cm.', 'You left out the 5 cm side: (3 + 4) × 7 = 49. The base perimeter is 3 + 4 + 5 = 12 cm.'),
            option('96 cm²', '96 cm²', 'Con cộng thêm hai đáy (mỗi đáy 6 cm²). Đề chỉ sơn ba mặt bên.', 'You added the two bases (6 cm² each). Only the three side faces are painted.'),
            option('42 cm²', '42 cm²', 'Diện tích đáy 6 cm² nhân chiều cao 7 cm là thể tích, đơn vị cm³, không phải diện tích sơn.', 'Base area 6 cm² times the 7 cm height is the volume, in cm³, not the painted area.')
          ], 'Sxq = (3 + 4 + 5) × 7 = 12 × 7 = 84 cm².', 'Lateral area = (3 + 4 + 5) × 7 = 12 × 7 = 84 cm².', pic(figTri7, 'Lăng trụ đứng đáy tam giác, cạnh đáy phía trước 4 cm, chiều cao 7 cm.', 'Right triangular prism with a 4 cm front base edge and a height of 7 cm.')),
          ask('a-lateral-cube', 'real-world', 'Con dán giấy màu quanh bốn mặt bên của một hộp lập phương cạnh 7 cm, không dán nắp và đáy. Cần bao nhiêu xăng-ti-mét vuông giấy?', 'You stick coloured paper on the four side faces of a 7 cm cube box, not the lid or bottom. How many square centimetres of paper do you need?', [
            option('196 cm²', '196 cm²', 'Bốn mặt bên, mỗi mặt 7 × 7 = 49 cm².', 'Four side faces, each 7 × 7 = 49 cm².', true),
            option('294 cm²', '294 cm²', 'Con dán cả sáu mặt. Đề bỏ nắp và đáy.', 'You covered all six faces. The lid and bottom are left out.'),
            option('343 cm²', '343 cm²', '7 × 7 × 7 là thể tích, đơn vị cm³.', '7 × 7 × 7 is the volume, in cm³.'),
            option('28 cm²', '28 cm²', '4 × 7 là chu vi đáy (cm). Còn phải nhân với chiều cao 7 cm.', '4 × 7 is the base perimeter (cm). Multiply by the 7 cm height too.')
          ], 'Sxq = 4a² = 4 × 7² = 196 cm².', 'Lateral area = 4a² = 4 × 7² = 196 cm².'),
          ask('a-trapezium', 'real-world', 'Hộp đặc có đáy hình thang với hai cạnh song song 6 cm và 3 cm, cách nhau 4 cm. Chiều cao lăng trụ là 5 cm. Thể tích hộp là bao nhiêu?', 'A solid prism has a trapezium base with parallel edges 6 cm and 3 cm, 4 cm apart. The prism is 5 cm high. What is its volume?', [
            option('90 cm³', '90 cm³', 'Diện tích đáy là (6 + 3) × 4 : 2 = 18 cm². Nhân 18 với 5.', 'The base area is (6 + 3) × 4 ÷ 2 = 18 cm². Multiply 18 by 5.', true),
            option('72 cm³', '72 cm³', '4 cm là chiều cao của hình thang đáy. Cạnh bên của khối dài 5 cm.', 'The 4 cm is the trapezium’s height. The solid’s lateral edges measure 5 cm.'),
            option('180 cm³', '180 cm³', 'Diện tích hình thang cần chia 2. Thể tích chỉ lấy diện tích một đáy nhân chiều cao.', 'The trapezium area needs division by 2. Volume uses the area of only one base.')
          ], 'Một đáy có diện tích 18 cm². Nhân với chiều cao 5 cm thì V = 18 × 5 = 90 cm³.', 'One base has area 18 cm². Along the height of 5 cm, V = 18 × 5 = 90 cm³.', pic(figTrapBase, 'Hình thang vuông có hai cạnh song song 6 cm và 3 cm, cách nhau 4 cm.', 'Right trapezium with parallel sides of 6 cm and 3 cm, 4 cm apart.')),
          ask('a-box-paper', 'real-world', 'Hộp bánh hình hộp chữ nhật dài 20 cm, rộng 10 cm, cao 8 cm. Dán giấy quanh bốn mặt bên thì cần bao nhiêu giấy?', 'A cake box is a rectangular prism 20 cm long, 10 cm wide and 8 cm high. How much paper covers its four side faces?', [
            option('480 cm²', '480 cm²', 'Chu vi đáy 2 × (20 + 10) = 60 cm, nhân chiều cao 8 cm.', 'The base perimeter is 2 × (20 + 10) = 60 cm; multiply by the 8 cm height.', true),
            option('240 cm²', '240 cm²', '20 + 10 mới là nửa chu vi đáy. Bốn mặt bên đi hết cả vòng đáy.', '20 + 10 is only half the base perimeter. The four side faces go all the way round.'),
            option('880 cm²', '880 cm²', 'Con cộng cả hai đáy 20 × 10. Đề chỉ dán bốn mặt bên.', 'You added both 20 × 10 bases. Only the four side faces are covered.')
          ], 'Sxq = 2 × (20 + 10) × 8 = 60 × 8 = 480 cm².', 'Lateral area = 2 × (20 + 10) × 8 = 60 × 8 = 480 cm².')
        ],
        mission: q('Con tìm một hộp giấy trong nhà. Chỉ ra hai mặt con chọn làm đáy, rồi dùng ngón tay lần theo các mặt bên.', 'Find a cardboard box. Point to your chosen pair of bases, then trace the side faces with your finger.')
      },
      review: { cards: [
        { id: 'box', front: q('Hình hộp chữ nhật có bao nhiêu đỉnh và cạnh?', 'How many vertices and edges are on a rectangular prism?'), back: q('8 đỉnh và 12 cạnh.', '8 vertices and 12 edges.') },
        { id: 'cube', front: q('Khi nào hình hộp chữ nhật là hình lập phương?', 'When is a rectangular prism a cube?'), back: q('Khi chiều dài, chiều rộng và chiều cao bằng nhau. Cả sáu mặt đều vuông.', 'When its length, width and height are equal. All six faces are squares.') },
        { id: 'count', front: q('Vì sao lăng trụ đứng đáy tam giác có ba mặt bên?', 'Why does a right triangular prism have three side faces?'), back: q('Mỗi cạnh đáy góp một mặt bên. Tam giác có ba cạnh.', 'Each base edge contributes one side face. A triangle has three edges.') },
        { id: 'lateral', front: q('Tính diện tích xung quanh bằng cách nào?', 'How do you find lateral area?'), back: q('Nhân chu vi một đáy với chiều cao lăng trụ.', 'Multiply the perimeter of one base by the height of the prism.') },
        { id: 'volume', front: q('Tính thể tích lăng trụ đứng bằng cách nào?', 'How do you find the volume of a right prism?'), back: q('Nhân diện tích một đáy với chiều cao lăng trụ.', 'Multiply the area of one base by the height of the prism.') },
        { id: 'bases', front: q('Diện tích xung quanh đã tính mặt đáy chưa?', 'Does lateral area include the bases?'), back: q('Chưa. Muốn tính diện tích toàn phần, cộng thêm diện tích hai đáy.', 'No. Add the area of both bases for the total surface area.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-prisms", {
 "cards": {
  "box": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"106,68 266,68 266,144 106,144\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"106,68 152,36 312,36 266,68\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"266,68 312,36 312,112 266,144\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"152\" y1=\"36\" x2=\"152\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><line x1=\"152\" y1=\"112\" x2=\"106\" y2=\"144\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><line x1=\"152\" y1=\"112\" x2=\"312\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><circle cx=\"106\" cy=\"68\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"266\" cy=\"68\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"266\" cy=\"144\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"106\" cy=\"144\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"152\" cy=\"36\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"312\" cy=\"36\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"312\" cy=\"112\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"152\" cy=\"112\" r=\"4.5\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">8 đỉnh · 12 cạnh · 6 mặt</text><text class=\"en\" x=\"200\" y=\"199\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">8 vertices · 12 edges · 6 faces</text></g></svg>",
   "alt": {
    "vi": "Hình hộp chữ nhật xanh nhạt chấm đỏ 8 đỉnh, tô đậm 12 cạnh kèm nhãn 6 mặt.",
    "en": "Light blue rectangular prism highlighting 8 red vertices, 12 edges, and 6 faces."
   }
  },
  "cube": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"124,74 218,74 218,168 124,168\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"124,74 164,38 258,38 218,74\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"218,74 258,38 258,132 218,168\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"171\" y1=\"162\" x2=\"171\" y2=\"174\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"130\" y1=\"121\" x2=\"118\" y2=\"121\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"234\" y1=\"145.5\" x2=\"242\" y2=\"154.5\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"171\" y=\"196\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">a</text><text x=\"102\" y=\"126\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">a</text><text x=\"252\" y=\"166\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">a</text></svg>",
   "alt": {
    "vi": "Hình lập phương cạnh a đánh dấu bằng nhau cả ba chiều dài, rộng và cao.",
    "en": "Cube with equal length, width, and height edges each labelled a."
   }
  },
  "lateral": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"44\" width=\"280\" height=\"90\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"114\" y1=\"44\" x2=\"114\" y2=\"134\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><line x1=\"184\" y1=\"44\" x2=\"184\" y2=\"134\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><line x1=\"254\" y1=\"44\" x2=\"254\" y2=\"134\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><line x1=\"50\" y1=\"28\" x2=\"318\" y2=\"28\" stroke=\"#ea580c\" stroke-width=\"2\"/><polygon points=\"44,28 50,30.7 50,25.3\" fill=\"#ea580c\"/><polygon points=\"324,28 318,30.7 318,25.3\" fill=\"#ea580c\"/><text x=\"184\" y=\"22\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">C</text><line x1=\"344\" y1=\"50\" x2=\"344\" y2=\"128\" stroke=\"#059669\" stroke-width=\"2\"/><polygon points=\"344,44 341.3,50 346.7,50\" fill=\"#059669\"/><polygon points=\"344,134 341.3,128 346.7,128\" fill=\"#059669\"/><text x=\"362\" y=\"95\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#059669\">h</text><text x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Sxq = C × h</text></svg>",
   "alt": {
    "vi": "Lăng trụ đứng trải mặt bên thành hình chữ nhật dài C cao h, Sxq = C × h.",
    "en": "Unfolded lateral faces of a prism forming a rectangle of width C and height h."
   }
  },
  "volume": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"74\" y=\"138\" width=\"128\" height=\"24\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"74\" y=\"114\" width=\"128\" height=\"24\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"74\" y=\"90\" width=\"128\" height=\"24\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"74\" y=\"66\" width=\"128\" height=\"24\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"54\" y1=\"72\" x2=\"54\" y2=\"156\" stroke=\"#059669\" stroke-width=\"2\"/><polygon points=\"54,66 51.3,72 56.7,72\" fill=\"#059669\"/><polygon points=\"54,162 51.3,156 56.7,156\" fill=\"#059669\"/><text x=\"36\" y=\"120\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#059669\">h</text><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"96\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">V = Sđáy × h</text><text class=\"en\" x=\"300\" y=\"117\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">V = Base area × h</text></g></svg>",
   "alt": {
    "vi": "Lăng trụ đứng xếp chồng các lớp đáy xanh lên chiều cao h, ghi V = Sđáy × h.",
    "en": "Stacked base layers of a prism reaching height h with formula V = S_base * h."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "what-if",
  "prompt": {
   "vi": "Bể cá đáy 50 cm × 40 cm, cao 30 cm. Bể mới cùng đáy, cao 60 cm. Bể mới chứa thêm bao nhiêu lít?",
   "en": "A fish tank has a 50 cm × 40 cm base and is 30 cm tall. A new tank has the same base and is 60 cm tall. How many more litres does the new tank hold?"
  },
  "points": [
   {
    "vi": "Bể cũ chứa 50 × 40 × 30 = 60 000 cm³ = 60 lít (1 lít = 1 000 cm³).",
    "en": "The old tank holds 50 × 40 × 30 = 60,000 cm³ = 60 litres (1 litre = 1,000 cm³)."
   },
   {
    "vi": "Cùng đáy, cao gấp đôi nên bể mới chứa gấp đôi: 120 lít, tức thêm 60 lít.",
    "en": "Same base and twice the height, so the new tank holds twice as much: 120 litres, that is 60 litres more."
   }
  ],
  "model": {
   "vi": "Bể cũ: 50 × 40 × 30 = 60 000 cm³ = 60 lít. Bể mới: 50 × 40 × 60 = 120 000 cm³ = 120 lít. Bể mới chứa thêm 120 − 60 = 60 lít. Đáy giữ nguyên, chiều cao gấp đôi thì thể tích gấp đôi.",
   "en": "Old tank: 50 × 40 × 30 = 60,000 cm³ = 60 litres. New tank: 50 × 40 × 60 = 120,000 cm³ = 120 litres. The new tank holds 120 − 60 = 60 litres more. Same base and double the height means double the volume."
  },
  "explain": {
   "vi": "Thể tích lăng trụ đứng tỉ lệ thuận với chiều cao khi diện tích đáy không đổi.",
   "en": "A right prism's volume is directly proportional to its height when the base area is fixed."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"106\" width=\"120\" height=\"74\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><line x1=\"28\" y1=\"112\" x2=\"28\" y2=\"174\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"28,106 25.3,112 30.7,112\" fill=\"#2563eb\"/><polygon points=\"28,180 25.3,174 30.7,174\" fill=\"#2563eb\"/><text x=\"16\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">h</text><text x=\"104\" y=\"150\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0284c7\">V</text><rect x=\"224\" y=\"32\" width=\"120\" height=\"148\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><line x1=\"362\" y1=\"38\" x2=\"362\" y2=\"174\" stroke=\"#ea580c\" stroke-width=\"2\"/><polygon points=\"362,32 359.3,38 364.7,38\" fill=\"#ea580c\"/><polygon points=\"362,180 359.3,174 364.7,174\" fill=\"#ea580c\"/><text x=\"382\" y=\"112\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">2h</text><text x=\"284\" y=\"114\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Hai bể cá cùng đáy: bể trái cao h, bể phải cao 2h kèm dấu chấm hỏi.",
    "en": "Two fish tanks with the same base: left height h, right height 2h with question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
