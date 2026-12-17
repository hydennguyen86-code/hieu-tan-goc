/* m9-cylinder-cone — Hình trụ và hình nón
 * (Toán 9 tập hai, Chương X Bài 31, Kết nối tri thức; trang 93–100).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.92));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + Math.round(sz * 1.08)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. Hook figure (distinct from why figures): Same-base cylinder vs cone pouring 3 cones into 1 cylinder */
  function picHook() {
    var s = T(180, 22, 'Cùng đáy r, cùng cao h: rót mấy phễu?', 'Same base r & height h: how many cones?', { size: 15, weight: 800 });
    /* Cone on left */
    s += '<ellipse cx="84" cy="158" rx="34" ry="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<polygon points="84,74 50,158 118,158" fill="#dcfce7" fill-opacity="0.65" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="84" y="188" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d">× ?</text>';
    /* Arrow */
    s += '<line x1="138" y1="120" x2="206" y2="120" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += '<polygon points="206,113 220,120 206,127" fill="' + ORANGE + '"/>';
    /* Cylinder on right */
    s += '<rect x="236" y="74" width="68" height="84" fill="#dbeafe" fill-opacity="0.6" stroke="none"/>';
    s += '<ellipse cx="270" cy="158" rx="34" ry="10" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<line x1="236" y1="74" x2="236" y2="158" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<line x1="304" y1="74" x2="304" y2="158" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<ellipse cx="270" cy="74" rx="34" ry="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(270, 184, '1 trụ (r, h)', '1 cyl (r, h)', { size: 15, weight: 800, fill: '#1d4ed8' });
    return svgWrap(360, 214, s);
  }

  /* Why step 1: Cylinder net -> rectangle 2πr x h */
  function picCylNet() {
    var s = T(180, 22, 'Khai triển mặt xung quanh hình trụ', 'Cylinder lateral surface net', { size: 15, weight: 800 });
    /* Small 3D cylinder */
    s += '<rect x="28" y="84" width="54" height="72" fill="#dbeafe" fill-opacity="0.55"/>';
    s += '<ellipse cx="55" cy="156" rx="27" ry="8" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<line x1="28" y1="84" x2="28" y2="156" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<line x1="82" y1="84" x2="82" y2="156" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<ellipse cx="55" cy="84" rx="27" ry="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="108" y="126" text-anchor="middle" font-size="20" font-weight="800" fill="' + ORANGE + '">→</text>';
    /* Unrolled rectangle */
    s += '<rect x="134" y="84" width="186" height="72" rx="4" fill="#dbeafe" fill-opacity="0.6" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<text x="227" y="76" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">2πr</text>';
    s += '<text x="334" y="126" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">h</text>';
    s += '<text x="227" y="126" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">Sxq = 2πrh</text>';
    s += '<text x="227" y="186" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">V = πr²h</text>';
    return svgWrap(360, 204, s);
  }

  /* Why step 2: Cone net -> sector of radius l and arc length 2πr */
  function picConeNet() {
    var s = T(180, 22, 'Khai triển mặt xung quanh hình nón', 'Cone lateral surface net (sector)', { size: 15, weight: 800 });
    /* Small 3D cone */
    s += '<ellipse cx="62" cy="156" rx="30" ry="9" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<polygon points="62,76 32,156 92,156" fill="#dcfce7" fill-opacity="0.65" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<line x1="62" y1="76" x2="62" y2="156" stroke="' + ORANGE + '" stroke-width="1.8" stroke-dasharray="4 3"/>';
    s += '<text x="51" y="128" font-size="15" font-weight="800" fill="' + ORANGE + '">h</text>';
    s += '<text x="86" y="114" font-size="15" font-weight="800" fill="#15803d">l</text>';
    s += '<text x="118" y="124" text-anchor="middle" font-size="20" font-weight="800" fill="' + ORANGE + '">→</text>';
    /* Sector */
    s += '<path d="M214 76 L152 154 A98 98 0 0 0 276 154 Z" fill="#dcfce7" fill-opacity="0.7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += '<text x="170" y="114" font-size="15" font-weight="800" fill="#15803d">l</text>';
    s += '<text x="214" y="138" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">Sxq = πrl</text>';
    s += '<text x="214" y="190" text-anchor="middle" font-size="15" font-weight="800" fill="#15803d">l² = r² + h²</text>';
    return svgWrap(360, 206, s);
  }

  /* Why step 3: Right triangle inside cone: l > h */
  function picSlantVsHeight() {
    var s = T(180, 22, 'Đường sinh l luôn lớn hơn chiều cao h', 'Slant height l always exceeds h', { size: 15, weight: 800, fill: RED });
    s += '<polygon points="106,66 106,162 214,162" fill="#ffedd5" fill-opacity="0.6" stroke="' + INK + '" stroke-width="2.2"/>';
    s += '<rect x="106" y="148" width="14" height="14" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
    s += '<text x="88" y="120" font-size="16" font-weight="800" fill="' + ORANGE + '">h</text>';
    s += '<text x="160" y="182" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">r</text>';
    s += '<text x="172" y="106" font-size="16" font-weight="800" fill="#15803d">l</text>';
    s += '<text x="282" y="106" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d">l = √(r² + h²)</text>';
    s += T(282, 136, 'Sxq dùng l!', 'Use slant l!', { size: 15, weight: 800, fill: RED });
    return svgWrap(360, 198, s);
  }

  /* Connect figure: Pyramid vs Cone volume formula (1/3 S_base * h) */
  function picConnectPyramid() {
    var s = T(180, 22, 'Hình chóp đều và hình nón: chung hệ số 1/3', 'Regular pyramid & cone: both use 1/3', { size: 15, weight: 800 });
    /* Square pyramid */
    s += '<polygon points="88,70 46,144 96,158 134,136" fill="#dbeafe" fill-opacity="0.5" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<line x1="88" y1="70" x2="96" y2="158" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<line x1="88" y1="70" x2="88" y2="144" stroke="' + ORANGE + '" stroke-width="1.8" stroke-dasharray="4 3"/>';
    s += T(90, 180, 'V = (1/3)Sđ·h', 'V = (1/3)B·h', { size: 15, weight: 800, fill: '#1d4ed8' });
    /* Cone */
    s += '<ellipse cx="268" cy="148" rx="38" ry="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<polygon points="268,70 230,148 306,148" fill="#dcfce7" fill-opacity="0.6" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<line x1="268" y1="70" x2="268" y2="148" stroke="' + ORANGE + '" stroke-width="1.8" stroke-dasharray="4 3"/>';
    s += '<text x="268" y="186" text-anchor="middle" font-size="15" font-weight="800" fill="#15803d">V = (1/3)πr²h</text>';
    return svgWrap(360, 212, s);
  }

  /* Apply figure: Cylindrical water tank r = 0.5 m, h = 2 m */
  function picApplyTank() {
    var s = T(180, 22, 'Bồn nước inox hình trụ r = 0,5 m, h = 2 m', 'Cylindrical tank r = 0.5 m, h = 2 m', { size: 15, weight: 800 });
    s += '<rect x="128" y="72" width="104" height="92" fill="#dbeafe" fill-opacity="0.6" stroke="none"/>';
    s += '<ellipse cx="180" cy="164" rx="52" ry="13" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<line x1="128" y1="72" x2="128" y2="164" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<line x1="232" y1="72" x2="232" y2="164" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<ellipse cx="180" cy="72" rx="52" ry="13" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<line x1="180" y1="72" x2="232" y2="72" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="206" y="64" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">0,5 m</text>';
    s += '<text x="268" y="122" font-size="15" font-weight="800" fill="' + ORANGE + '">h = 2 m</text>';
    s += T(180, 192, '1 m³ = 1 000 lít', '1 m³ = 1 000 L', { size: 15, weight: 700, fill: '#1d4ed8' });
    return svgWrap(360, 220, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Hình trụ', 'Cylinder'), n: q('Sxq = 2πrh · V = πr²h', 'S_lat = 2πrh · V = πr²h'), c: BLUE },
      { t: q('Hình nón', 'Cone'), n: q('Sxq = πrl · V = πr²h / 3', 'S_lat = πrl · V = πr²h / 3'), c: GREEN },
      { t: q('Đường sinh', 'Slant l'), n: q('trụ: l = h · nón: l² = r² + h²', 'cyl: l = h · cone: l² = r² + h²'), c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ hình trụ và hình nón', 'Cylinders & cones map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(78, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(242, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'm9-cylinder-cone',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao thể tích hình nón chỉ bằng một phần ba hình trụ cùng đáy, cùng chiều cao và mặt xung quanh nón dùng đường sinh l?',
      'Why is a cone’s volume one third of a matching cylinder, and why does its lateral area use slant height l?'
    ),

    terms: [
      { vi: 'hình trụ', en: 'cylinder', note: q('tạo thành khi quay hình chữ nhật một vòng quanh một cạnh cố định', 'formed by rotating a rectangle one full turn about a fixed side') },
      { vi: 'hình nón', en: 'cone', note: q('tạo thành khi quay tam giác vuông một vòng quanh một cạnh góc vuông cố định', 'formed by rotating a right triangle one full turn about a leg') },
      { vi: 'đường sinh (l)', en: 'slant height / generator (l)', note: q('vị trí của cạnh sinh ra mặt xung quanh; ở trụ l = h, ở nón l = √(r² + h²)', 'segment tracing the lateral face; l = h for cylinders, l = √(r² + h²) for cones') },
      { vi: 'hình khai triển', en: 'net', note: q('hình phẳng nhận được khi cắt rời đáy và trải mặt xung quanh (chữ nhật cho trụ, hình quạt cho nón)', 'flat pattern from unrolling the lateral face (rectangle for cylinder, sector for cone)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hình trụ và hình nón', en: 'Cylinders and cones' }, url: 'https://www.youtube.com/watch?v=JLwoiL9eaVQ' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Diện tích, thể tích trụ và nón', en: 'Area and volume of cylinders and cones' }, url: 'https://www.youtube.com/watch?v=kPDCR5SfT6M' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 31 Chương X', en: 'Lesson 31, Chapter X' }, url: 'https://www.youtube.com/watch?v=ruZBTT_0qOo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Volume of a cone vs cylinder (tiếng Anh)', 'Volume of a cone vs cylinder (English)'), url: search('volume of cone is one third of cylinder demonstration') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Surface area of cylinder and cone nets (tiếng Anh)', 'Surface area of cylinder and cone nets (English)'), url: search('surface area of cylinder and cone using nets') }
    ],

    steps: {
      hook: {
        scenario: q('Một chiếc phễu hình nón và một chiếc cốc hình trụ có cùng bán kính đáy r và cùng chiều cao h. Nếu múc đầy nước bằng phễu rồi đổ sang cốc, cần đổ mấy lần thì đầy cốc?',
          'A conical funnel and a cylindrical cup share the same base radius r and height h. How many full funnels of water fill the cup?'),
        figure: { svg: picHook(), alt: q('Phễu hình nón rót nước sang cốc hình trụ cùng đáy r và chiều cao h.', 'Conical funnel pouring into a cylindrical cup of equal r and h.') },
        text: q('Cần rót bao nhiêu lần phễu hình nón để đầy đúng một cốc hình trụ cùng đáy, cùng chiều cao?', 'How many full cones fill a cylinder of the same base and height?'),
        prompt: q('Thể tích hình trụ gấp mấy lần thể tích hình nón cùng đáy, cùng chiều cao?', 'How many times larger is the cylinder’s volume than the matching cone’s?'),
        options: [
          { text: q('Gấp 2 lần', '2 times') },
          { text: q('Gấp 3 lần', '3 times') },
          { text: q('Gấp 4 lần', '4 times') }
        ],
        answer: 1,
        reveal: q('Đúng 3 lần! Với cùng bán kính đáy r và chiều cao h, thể tích hình trụ là πr²h còn thể tích hình nón là (1/3)πr²h.',
          'Exactly 3 times! With equal r and h, V_cylinder = πr²h whereas V_cone = (1/3)πr²h.')
      },

      explore: {
        intro: q('Kéo thanh trượt bán kính r và chiều cao h (hoặc chọn bộ số nhanh) để so sánh diện tích xung quanh và thể tích của hình trụ và hình nón cùng đáy, cùng cao.',
          'Drag radius r and height h (or pick a preset) to compare lateral area and volume of a cylinder and cone with the same base and height.'),
        widget: 'm9-cylinder-cone/spin-shape',
        tasks: [
          { id: 'change-r', auto: true, text: q('Thay đổi bán kính đáy r và quan sát đường sinh l của hình nón thay đổi thế nào.', 'Change base radius r and see how the cone’s slant height l responds.') },
          { id: 'change-h', auto: true, text: q('Thay đổi chiều cao h và kiểm chứng tỉ số V nón : V trụ luôn bằng 1 : 3.', 'Change height h and verify V_cone : V_cylinder stays 1 : 3.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khai triển mặt xung quanh và công thức thể tích', 'Lateral nets and volume formulas'),
            items: [
              {
                svg: picCylNet(),
                alt: q('Khai triển mặt xung quanh hình trụ thành hình chữ nhật kích thước 2πr nhân h.', 'Cylinder lateral surface unrolled into a 2πr by h rectangle.'),
                text: q('Trải mặt xung quanh hình trụ được hình chữ nhật rộng h, dài 2πr nên Sxq = 2πrh và V = πr²h.', 'Unrolling a cylinder gives a 2πr by h rectangle, so S_lat = 2πrh and V = πr²h.')
              },
              {
                svg: picConeNet(),
                alt: q('Khai triển mặt xung quanh hình nón thành hình quạt bán kính l, cung dài 2πr.', 'Cone lateral surface unrolled into a sector of radius l and arc 2πr.'),
                text: q('Trải mặt xung quanh hình nón được hình quạt bán kính l, cung 2πr nên Sxq = πrl và V = πr²h / 3.', 'Unrolling a cone gives a sector of radius l and arc 2πr, so S_lat = πrl and V = πr²h / 3.')
              },
              {
                svg: picSlantVsHeight(),
                alt: q('Tam giác vuông có hai cạnh góc vuông r, h và cạnh huyền là đường sinh l.', 'Right triangle with legs r, h and hypotenuse slant height l.'),
                text: q('Trong hình nón, l là cạnh huyền tam giác vuông cạnh r và h, nên l = √(r² + h²) luôn lớn hơn h.', 'In a cone, l is the hypotenuse of legs r and h, so l = √(r² + h²) > h.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Hai lỗi hay gặp nhất ở hình nón: thay chiều cao h vào chỗ đường sinh l khi tính Sxq = πrl, và quên nhân hệ số 1/3 khi tính thể tích V = (1/3)πr²h.',
              'Two classic cone traps: plugging height h instead of slant height l into S_lat = πrl, and forgetting the 1/3 factor in V = (1/3)πr²h.')
          },
          {
            type: 'check',
            question: {
              id: 'm9cc-w1',
              type: 'mcq',
              kind: 'compute',
              prompt: q('Một hình nón có bán kính đáy r = 3 cm và chiều cao h = 4 cm. Độ dài đường sinh l của hình nón bằng bao nhiêu?',
                'A cone has base radius r = 3 cm and height h = 4 cm. What is its slant height l?'),
              options: [
                { text: q('5 cm', '5 cm'), correct: true, feedback: q('Chính xác! Theo định lí Pythagore: l = √(3² + 4²) = √25 = 5 cm.', 'Correct! By Pythagoras: l = √(3² + 4²) = 5 cm.') },
                { text: q('7 cm', '7 cm'), feedback: q('7 cm là cộng thẳng 3 + 4; phải dùng Pythagore √(3² + 4²) = 5 cm.', 'Do not add 3 + 4; use √(3² + 4²) = 5 cm.') },
                { text: q('6 cm', '6 cm'), feedback: q('6 cm là đường kính đáy 2r, không phải đường sinh.', '6 cm is the base diameter, not slant height.') },
                { text: q('4 cm', '4 cm'), feedback: q('4 cm là chiều cao h; đường sinh l là cạnh huyền nên luôn lớn hơn h.', '4 cm is height h; slant height l must be larger.') }
              ],
              explain: q('l = √(r² + h²) = √(3² + 4²) = 5 cm.', 'l = √(3² + 4²) = 5 cm.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9cc-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Cuộn sát hai cạnh đối của tấm bìa chữ nhật 10 cm × 18 cm thành mặt xung quanh hình trụ cao 10 cm. Chu vi đáy hình trụ bằng bao nhiêu?',
                'Roll a 10 cm × 18 cm rectangular sheet into a cylinder of height 10 cm. What is the base circumference?'),
              options: [
                { text: q('18 cm', '18 cm'), correct: true, feedback: q('Chuẩn xác! Cạnh 10 cm là chiều cao nên cạnh còn lại 18 cm uốn thành đúng chu vi đáy.', 'Spot on! The 10 cm edge is height, so the 18 cm edge forms the base circumference.') },
                { text: q('10 cm', '10 cm'), feedback: q('10 cm là chiều cao hình trụ, không phải chu vi đáy.', '10 cm is the height, not the circumference.') },
                { text: q('36 cm', '36 cm'), feedback: q('Cạnh 18 cm là cả chu vi 2πr, không cần nhân đôi.', '18 cm is already the full circumference.') },
                { text: q('9 cm', '9 cm'), feedback: q('Không chia đôi 18 cm; cả chiều dài cạnh là chu vi đáy.', 'Do not halve 18 cm.') }
              ],
              explain: q('Khai triển mặt xung quanh hình trụ là hình chữ nhật có kích thước h và chu vi đáy 2πr = 18 cm.', 'Unrolling gives a rectangle of height h and base circumference 18 cm.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ công thức hình trụ và hình nón.', 'Cylinder and cone formulas map.') },
        keyPoints: [
          { svg: picCylNet(), alt: q('Khai triển hình trụ.', 'Cylinder net.'), text: q('Hình trụ: Sxq = 2πrh và V = πr²h.', 'Cylinder: S_lat = 2πrh and V = πr²h.') },
          { svg: picConeNet(), alt: q('Khai triển hình nón.', 'Cone net.'), text: q('Hình nón: Sxq = πrl và V = πr²h / 3.', 'Cone: S_lat = πrl and V = πr²h / 3.') },
          { svg: picSlantVsHeight(), alt: q('Đường sinh l và chiều cao h.', 'Slant height l vs height h.'), text: q('Đường sinh hình nón luôn thỏa l² = r² + h².', 'Cone slant height always satisfies l² = r² + h².') }
        ],
        links: [
          { lesson: 'm9-arc-length', note: q('Mặt xung quanh hình nón khi trải phẳng là hình quạt tròn có cung dài 2πr.', 'An unrolled cone lateral face is a circular sector of arc length 2πr.') },
          { lesson: 'm8-pyramids', note: q('Hình nón và hình chóp đều cùng dùng công thức thể tích (1/3) Sđáy · h.', 'Cones and regular pyramids both use V = (1/3) Base · h.') },
          { lesson: 'm7-prisms', note: q('Hình trụ và hình lăng trụ đứng cùng dùng công thức V = Sđáy · h.', 'Cylinders and right prisms both use V = Base · h.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9cc-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Một hình trụ có bán kính đáy r = 4 cm và chiều cao h = 7 cm. Diện tích xung quanh và thể tích của hình trụ lần lượt là bao nhiêu?',
              'A cylinder has base radius r = 4 cm and height h = 7 cm. What are its lateral area and volume?'),
            options: [
              { text: q('56π cm² và 112π cm³', '56π cm² and 112π cm³'), correct: true, feedback: q('Đúng rồi! Sxq = 2π·4·7 = 56π cm² và V = π·4²·7 = 112π cm³.', 'Right! S_lat = 2π·4·7 = 56π cm² and V = π·16·7 = 112π cm³.') },
              { text: q('28π cm² và 112π cm³', '28π cm² and 112π cm³'), feedback: q('Quên nhân 2 trong Sxq = 2πrh (28π chỉ là πrh).', 'Missing factor 2 in S_lat = 2πrh.') },
              { text: q('56π cm² và 56π cm³', '56π cm² and 56π cm³'), feedback: q('V dùng r² = 16 chứ không phải 2r = 8.', 'Volume uses r² = 16, not 2r = 8.') },
              { text: q('112π cm² và 56π cm³', '112π cm² and 56π cm³'), feedback: q('Bị đảo hai kết quả Sxq và V.', 'Swapped lateral area and volume.') }
            ],
            explain: q('Sxq = 2π·4·7 = 56π cm²; V = π·4²·7 = 112π cm³.', 'S_lat = 56π cm²; V = 112π cm³.')
          },
          {
            id: 'm9cc-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Một hình nón có bán kính đáy r = 6 cm và đường sinh l = 10 cm. Diện tích xung quanh và thể tích hình nón lần lượt là bao nhiêu?',
              'A cone has base radius r = 6 cm and slant height l = 10 cm. What are its lateral area and volume?'),
            options: [
              { text: q('60π cm² và 96π cm³', '60π cm² and 96π cm³'), correct: true, feedback: q('Tuyệt vời! Sxq = π·6·10 = 60π cm²; h = √(10² − 6²) = 8 cm nên V = (1/3)π·36·8 = 96π cm³.', 'Great! S_lat = 60π cm²; h = 8 cm gives V = (1/3)π·36·8 = 96π cm³.') },
              { text: q('60π cm² và 288π cm³', '60π cm² and 288π cm³'), feedback: q('288π là thể tích hình trụ; hình nón phải chia 3 còn 96π cm³.', '288π is the cylinder volume; divide by 3 for the cone.') },
              { text: q('48π cm² và 96π cm³', '48π cm² and 96π cm³'), feedback: q('48π = πrh là thay nhầm chiều cao h vào chỗ đường sinh l.', '48π uses height h instead of slant height l.') },
              { text: q('60π cm² và 120π cm³', '60π cm² and 120π cm³'), feedback: q('120π = (1/3)π·6²·10 là thay nhầm đường sinh l vào chỗ chiều cao h.', '120π uses slant height l instead of height h.') }
            ],
            explain: q('h = √(10² − 6²) = 8 cm ⇒ Sxq = π·6·10 = 60π cm², V = (1/3)π·6²·8 = 96π cm³.', 'h = 8 cm ⇒ S_lat = 60π cm², V = 96π cm³.')
          },
          {
            id: 'm9cc-p3',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectPyramid(), alt: q('Hình chóp tứ giác đều và hình nón có cùng diện tích đáy và chiều cao h.', 'Regular square pyramid and cone with equal base area and height h.') },
            prompt: q('Một hình chóp tứ giác đều và một hình nón có cùng diện tích đáy Sđáy = 36 cm² và cùng chiều cao h = 10 cm (xem hình). Thể tích hai hình so với nhau thế nào?',
              'A regular square pyramid and a cone share base area 36 cm² and height 10 cm (see figure). How do their volumes compare?'),
            options: [
              { text: q('Bằng nhau và cùng bằng 120 cm³', 'Equal, both 120 cm³'), correct: true, feedback: q('Chính xác! Cả hình chóp và hình nón đều có V = (1/3)·Sđáy·h = (1/3)·36·10 = 120 cm³.', 'Correct! Both use V = (1/3)·Base·h = 120 cm³.') },
              { text: q('Bằng nhau và cùng bằng 360 cm³', 'Equal, both 360 cm³'), feedback: q('360 cm³ là thể tích lăng trụ hoặc trụ; hình chóp và nón cần nhân 1/3.', '360 cm³ misses the 1/3 factor.') },
              { text: q('Hình nón lớn hơn vì đáy tròn có chu vi nhỏ hơn', 'Cone is larger because a circular base has smaller perimeter'), feedback: q('Thể tích chỉ phụ thuộc diện tích đáy và chiều cao, không phụ thuộc chu vi đáy.', 'Volume depends only on base area and height.') },
              { text: q('Hình chóp lớn hơn vì có bốn mặt bên phẳng', 'Pyramid is larger because it has four flat faces'), feedback: q('Cùng Sđáy và h nên hai thể tích hoàn toàn bằng nhau.', 'Equal base area and height yield equal volumes.') }
            ],
            explain: q('Cả hai đều thỏa V = (1/3) Sđáy · h = (1/3) · 36 · 10 = 120 cm³.', 'Both satisfy V = (1/3) Base · h = 120 cm³.')
          },
          {
            id: 'm9cc-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Cho hình nón có bán kính đáy r = 5 cm và chiều cao h = 12 cm. Minh tính diện tích xung quanh Sxq = π · 5 · 12 = 60π cm². Minh sai ở đâu?',
              'A cone has base radius r = 5 cm and height h = 12 cm. Minh computes S_lat = π · 5 · 12 = 60π cm². What is Minh’s error?'),
            options: [
              { text: q('Dùng chiều cao thay cho đường sinh; đường sinh bằng 13 cm', 'Used height instead of slant height; slant height is 13 cm'), correct: true, feedback: q('Chuẩn xác! Đường sinh l = √(5² + 12²) = 13 cm, nên Sxq = π·5·13 = 65π cm².', 'Spot on! Slant height l = √(5² + 12²) = 13 cm, giving S_lat = 65π cm².') },
              { text: q('Quên nhân thêm hệ số 2 vào công thức diện tích xung quanh', 'Forgot to multiply the lateral area formula by 2'), feedback: q('Công thức Sxq hình nón là πrl (không có số 2), chỉ sai ở chỗ thay h cho l.', 'Cone lateral area is πrl (no factor 2); the error is using h instead of l.') },
              { text: q('Quên chia kết quả diện tích xung quanh cho 3', 'Forgot to divide the lateral area by 3'), feedback: q('Chia 3 chỉ dùng cho thể tích hình nón, không dùng cho Sxq.', 'Dividing by 3 is for volume, not lateral area.') },
              { text: q('Minh tính đúng vì chiều cao hình nón trùng đường sinh', 'Minh is right because height equals slant height'), feedback: q('Chỉ ở hình trụ thì l = h; ở hình nón luôn có l > h.', 'Only cylinders have l = h; cones always have l > h.') }
            ],
            explain: q('l = √(5² + 12²) = 13 cm ⇒ Sxq = π·5·13 = 65π cm².', 'l = 13 cm ⇒ S_lat = 65π cm².')
          },
          {
            id: 'm9cc-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu giữ nguyên chiều cao h của một hình trụ nhưng tăng bán kính đáy r lên gấp đôi thì thể tích hình trụ thay đổi thế nào?',
              'If a cylinder’s height h stays fixed while its base radius r doubles, how does its volume change?'),
            options: [
              { text: q('Tăng gấp 4 lần', 'Quadruples (4×)'), correct: true, feedback: q('Chính xác! V = πr²h tỉ lệ với r², nên khi r tăng 2 lần thì V tăng 2² = 4 lần.', 'Correct! V = πr²h scales with r², so doubling r quadruples V.') },
              { text: q('Tăng gấp 2 lần', 'Doubles (2×)'), feedback: q('Diện tích xung quanh mới tăng 2 lần; thể tích có r² nên tăng 4 lần.', 'Lateral area doubles; volume quadruples because of r².') },
              { text: q('Tăng gấp 8 lần', 'Increases 8×'), feedback: q('Tăng 8 lần khi cả r lẫn h cùng tăng gấp đôi.', '8× happens only if both r and h double.') },
              { text: q('Không thay đổi', 'Stays unchanged'), feedback: q('Đáy mở rộng làm thể tích tăng mạnh.', 'Widening the base greatly increases volume.') }
            ],
            explain: q('V mới = π(2r)²h = 4πr²h = 4V.', 'New V = π(2r)²h = 4V.')
          },
          {
            id: 'm9cc-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Vì sao khi cắt rời đáy và trải mặt xung quanh hình nón theo một đường sinh, ta nhận được một hình quạt tròn chứ không phải hình chữ nhật?',
              'Why does unrolling a cone’s lateral surface along a slant edge yield a circular sector rather than a rectangle?'),
            options: [
              { text: q('Vì mọi điểm trên đường tròn đáy đều cách đỉnh S đúng bằng đường sinh l', 'Because every point on the base circle is at fixed distance l from apex S'), correct: true, feedback: q('Rất sâu sắc! Tập hợp các điểm cách đỉnh S một khoảng không đổi l tạo thành cung tròn tâm S, bán kính l.', 'Insightful! Points at constant distance l from S form a circular arc centered at S.') },
              { text: q('Vì đáy hình nón có hình tam giác thay vì hình tròn', 'Because the cone’s base is triangular'), feedback: q('Đáy hình nón vẫn là hình tròn bán kính r.', 'A cone’s base is circular.') },
              { text: q('Vì mọi đường sinh hình nón đều song song với nhau', 'Because all slant edges are parallel'), feedback: q('Các đường sinh hình trụ mới song song; ở hình nón chúng hội tụ tại đỉnh S.', 'Cylinder generators are parallel; cone generators meet at apex S.') }
            ],
            explain: q('Mọi đường sinh đều chung đỉnh S và có độ dài bằng nhau bằng l nên khi trải phẳng tạo hình quạt tâm S, bán kính l.', 'Equal slant edges meeting at S unfold into a sector of radius l.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng công thức hình trụ và hình nón vào tính dung tích bồn nước inox và diện tích giấy làm chiếc nón lá trang trí.',
          'Apply cylinder and cone formulas to a stainless-steel water tank and a decorative conical hat.'),
        figure: { svg: picApplyTank(), alt: q('Bồn nước inox hình trụ bán kính đáy 0,5 m và chiều cao 2 m.', 'Cylindrical stainless-steel tank with r = 0.5 m and h = 2 m.') },
        mission: q('Đo bán kính đáy và chiều cao một lon nước ngọt hình trụ ở nhà, tính thể tích theo cm³ (mL) rồi so với dung tích in trên vỏ lon.',
          'Measure a soda can’s radius and height, compute its volume in cm³ (mL), and compare with the printed label.'),
        questions: [
          {
            id: 'm9cc-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyTank(), alt: q('Bồn nước inox hình trụ r = 0,5 m, h = 2 m.', 'Cylindrical water tank r = 0.5 m, h = 2 m.') },
            prompt: q('Một bồn nước inox hình trụ có bán kính đáy 0,5 m và chiều cao 2 m (xem hình). Bồn chứa tối đa khoảng bao nhiêu lít nước (lấy π ≈ 3,14, làm tròn hàng đơn vị)?',
              'A cylindrical water tank has radius 0.5 m and height 2 m (see figure). About how many liters does it hold (π ≈ 3.14, nearest liter)?'),
            options: [
              { text: q('1 570 lít', '1 570 liters'), correct: true, feedback: q('Chính xác! V = π·0,5²·2 = 0,5π ≈ 1,57 m³ = 1 570 lít.', 'Correct! V = π·0.25·2 = 0.5π ≈ 1.57 m³ = 1 570 liters.') },
              { text: q('3 140 lít', '3 140 liters'), feedback: q('3 140 lít là tính nhầm 0,5² thành 0,5.', '3 140 liters forgets to square 0.5.') },
              { text: q('6 280 lít', '6 280 liters'), feedback: q('6 280 lít là nhầm bán kính thành 1 m.', '6 280 liters uses r = 1 m instead of 0.5 m.') },
              { text: q('523 lít', '523 liters'), feedback: q('523 lít là chia thêm cho 3 (công thức hình nón).', '523 liters divides by 3 (cone formula).') }
            ],
            explain: q('V = π · 0,5² · 2 = 0,5π ≈ 1,57 m³ = 1 570 lít.', 'V = 0.5π ≈ 1.57 m³ = 1 570 liters.')
          },
          {
            id: 'm9cc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Đội văn nghệ làm mũ giấy hình nón (không có đáy) bán kính đáy 15 cm, đường sinh 25 cm. Diện tích giấy cần cho một chiếc mũ (bỏ qua mép dán, lấy π ≈ 3,14) xấp xỉ bao nhiêu?',
              'A paper party cone hat (open base) has base radius 15 cm and slant height 25 cm. About how much paper is needed (π ≈ 3.14)?'),
            options: [
              { text: q('1 177,5 cm²', '1 177.5 cm²'), correct: true, feedback: q('Hoàn toàn đúng! Sxq = π·15·25 = 375π ≈ 1 177,5 cm².', 'Exact! S_lat = π·15·25 = 375π ≈ 1 177.5 cm².') },
              { text: q('942 cm²', '942 cm²'), feedback: q('942 cm² = 300π là thay nhầm chiều cao 20 cm vào chỗ đường sinh 25 cm.', '942 cm² uses height 20 cm instead of slant height 25 cm.') },
              { text: q('2 355 cm²', '2 355 cm²'), feedback: q('2 355 cm² là nhân thừa 2 (công thức hình trụ 2πrl).', '2 355 cm² multiplies by 2 unnecessarily.') },
              { text: q('706,5 cm²', '706.5 cm²'), feedback: q('706,5 cm² = 225π là diện tích hình tròn đáy, không phải mặt xung quanh.', '706.5 cm² is the base area, not the lateral area.') }
            ],
            explain: q('Sxq = πrl = π · 15 · 25 = 375π ≈ 1 177,5 cm².', 'S_lat = 375π ≈ 1 177.5 cm².')
          },
          {
            id: 'm9cc-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Từ tấm tôn chữ nhật 40 cm × 120 cm, gò thành mặt xung quanh hình trụ cao 40 cm (Cách 1) hay cắt đôi thành hai tấm 40 cm × 60 cm để gò hai hình trụ cao 40 cm (Cách 2) cho tổng thể tích lớn hơn? Giải thích.',
              'From a 40 cm × 120 cm sheet, does rolling one cylinder of height 40 cm (Way 1) or splitting into two 40 cm × 60 cm cylinders (Way 2) give greater total volume? Explain.'),
            points: [
              q('Cách 1: chu vi 120 cm ⇒ bán kính r₁ = 60/π cm, V₁ = 40·3600/π', 'Way 1: circumference 120 cm ⇒ r₁ = 60/π cm'),
              q('Cách 2: mỗi thùng chu vi 60 cm ⇒ r₂ = r₁/2 nên mỗi thùng có V = V₁/4', 'Way 2: each has r₂ = r₁/2 so each volume is V₁/4'),
              q('Tổng hai thùng Cách 2 bằng 2·(V₁/4) = V₁/2 ⇒ Cách 1 lớn gấp đôi Cách 2', 'Two cans give 2·(V₁/4) = V₁/2 ⇒ Way 1 holds twice as much')
            ],
            model: q('Cách 1 cho bán kính r₁ = 60/π cm. Cách 2 cắt đôi chu vi nên mỗi thùng có r₂ = r₁/2; vì V tỉ lệ với r², mỗi thùng nhỏ chỉ bằng V₁/4. Tổng hai thùng Cách 2 chỉ bằng 2·(V₁/4) = V₁/2, nên Cách 1 cho thể tích lớn gấp đôi.',
              'Way 1 gives radius r₁ = 60/π cm. Way 2 halves each radius to r₁/2; since V scales with r², each small cylinder holds V₁/4. Two of them total V₁/2, so Way 1 holds twice the volume.'),
            explain: q('Giảm bán kính một nửa làm thể tích giảm 4 lần; gộp 2 thùng vẫn chỉ bằng một nửa thùng lớn.', 'Halving radius quarters volume, so two small cylinders total only half the big one.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-cc-cyl', front: q('Công thức diện tích xung quanh và thể tích hình trụ bán kính r, cao h?', 'Lateral area and volume of a cylinder (r, h)?'), back: q('Sxq = 2πrh và V = πr²h.', 'S_lat = 2πrh and V = πr²h.'), figure: { svg: picCylNet(), alt: q('Khai triển hình trụ.', 'Cylinder net.') } },
          { id: 'r-cc-cone', front: q('Công thức diện tích xung quanh và thể tích hình nón (r, h, l)?', 'Lateral area and volume of a cone (r, h, l)?'), back: q('Sxq = πrl và V = (1/3)πr²h.', 'S_lat = πrl and V = (1/3)πr²h.'), figure: { svg: picConeNet(), alt: q('Khai triển hình nón.', 'Cone net.') } },
          { id: 'r-cc-slant', front: q('Đường sinh l của hình nón liên hệ gì với bán kính r và chiều cao h?', 'How does cone slant height l relate to r and h?'), back: q('l² = r² + h² (l = √(r² + h²)), nên l luôn lớn hơn cả r và h.', 'l² = r² + h², so l always exceeds both r and h.'), figure: { svg: picSlantVsHeight(), alt: q('Tam giác vuông r, h, l.', 'Right triangle r, h, l.') } },
          { id: 'r-cc-ratio', front: q('Tỉ số thể tích của hình nón và hình trụ cùng bán kính đáy, cùng chiều cao?', 'Volume ratio of a cone to a cylinder with equal r and h?'), back: q('V nón : V trụ = 1 : 3.', 'V_cone : V_cylinder = 1 : 3.'), figure: { svg: picHook(), alt: q('So sánh thể tích nón và trụ.', 'Cone vs cylinder volume.') } },
          { id: 'r-cc-connect', front: q('Hình nón giống hình chóp đều ở điểm nào khi tính thể tích?', 'How is a cone’s volume formula like a regular pyramid’s?'), back: q('Cả hai đều bằng (1/3) · Sđáy · h.', 'Both equal (1/3) · Base area · h.'), figure: { svg: picConnectPyramid(), alt: q('Hình chóp và hình nón.', 'Pyramid and cone.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
