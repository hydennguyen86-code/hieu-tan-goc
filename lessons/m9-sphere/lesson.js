/* m9-sphere — Hình cầu
 * (Toán 9 tập hai, Chương X Bài 32, Kết nối tri thức; trang 101–107).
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

  /* 1. Hook figure (distinct from why figures): Two oranges with radius R and 2R */
  function picHook() {
    var s = T(180, 22, 'Bán kính tăng gấp đôi: nước ép tăng mấy lần?', 'Radius doubled: how much more juice?', { size: 15, weight: 800 });
    /* Small orange */
    s += '<circle cx="88" cy="128" r="28" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += '<line x1="88" y1="128" x2="116" y2="128" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="88" y="182" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">R</text>';
    /* Arrow */
    s += '<text x="158" y="134" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">→</text>';
    /* Big orange (2R) */
    s += '<circle cx="256" cy="122" r="56" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2.4"/>';
    s += '<line x1="256" y1="122" x2="312" y2="122" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="284" y="114" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">2R</text>';
    s += T(256, 194, 'V = ? × V nhỏ', 'V = ? × V small', { size: 15, weight: 800, fill: '#1d4ed8' });
    return svgWrap(360, 224, s);
  }

  /* Why step 1: Plane cutting a sphere -> great circle vs smaller circle */
  function picSection() {
    var cx = 112, cy = 122, R = 58;
    var s = T(180, 22, 'Cắt hình cầu bởi mặt phẳng: mặt cắt tròn', 'Plane section of a sphere is a circle', { size: 15, weight: 800 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#dbeafe" fill-opacity="0.55" stroke="' + BLUE + '" stroke-width="2.2"/>';
    /* Great circle */
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + R + '" ry="16" fill="#bfdbfe" fill-opacity="0.45" stroke="#1d4ed8" stroke-width="2"/>';
    /* Smaller circle above */
    s += '<ellipse cx="' + cx + '" cy="' + (cy - 34) + '" rx="47" ry="11" fill="#dcfce7" fill-opacity="0.6" stroke="' + GREEN + '" stroke-width="1.8"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + INK + '"/>';
    s += '<text x="' + (cx - 14) + '" y="' + (cy + 5) + '" font-size="15" font-weight="800" fill="' + INK + '">O</text>';
    s += T(272, 92, 'Không qua tâm: r < R', 'Off-center: r < R', { size: 15, fill: '#15803d' });
    s += T(272, 142, 'Qua tâm O: r = R', 'Through O: r = R', { size: 15, fill: '#1d4ed8' });
    return svgWrap(360, 198, s);
  }

  /* Why step 2: Surface area S = 4πR² = 4 great circles */
  function picSurface() {
    var s = T(180, 22, 'Diện tích mặt cầu bằng 4 hình tròn lớn', 'Surface area equals 4 great circles', { size: 15, weight: 800 });
    s += '<circle cx="68" cy="116" r="42" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<ellipse cx="68" cy="116" rx="42" ry="12" fill="none" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="4 3"/>';
    s += '<text x="128" y="122" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">=</text>';
    var xs = [174, 232, 290, 232];
    var ys = [96, 96, 96, 148];
    for (var i = 0; i < 4; i++) {
      s += '<circle cx="' + xs[i] + '" cy="' + ys[i] + '" r="22" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
      s += '<text x="' + xs[i] + '" y="' + (ys[i] + 5) + '" text-anchor="middle" font-size="15" font-weight="800" fill="#15803d">πR²</text>';
    }
    s += '<text x="180" y="196" text-anchor="middle" font-size="17" font-weight="800" fill="#1d4ed8">S = 4πR²</text>';
    return svgWrap(360, 210, s);
  }

  /* Why step 3: Volume V = (4/3)πR³ and scaling R -> kR */
  function picVolume() {
    var s = T(180, 22, 'Thể tích hình cầu tỉ lệ với lập phương R³', 'Sphere volume scales with R³', { size: 15, weight: 800 });
    s += '<rect x="28" y="64" width="304" height="62" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<text x="180" y="102" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">V = (4/3)πR³</text>';
    s += T(180, 152, 'R tăng k lần ⇒ S tăng k², V tăng k³', 'Scale R by k ⇒ S × k², V × k³', { size: 15, fill: '#c2410c' });
    return svgWrap(360, 198, s);
  }

  /* Connect figure: Sphere inscribed tightly in cylinder (R, h = 2R) -> V_sphere = 2/3 V_cyl */
  function picConnectCyl() {
    var cx = 104, cy = 122, R = 48;
    var s = T(180, 22, 'Hình cầu nằm khít trong cốc trụ (h = 2R)', 'Sphere fitted in cylinder (h = 2R)', { size: 15, weight: 800 });
    s += '<rect x="' + (cx - R) + '" y="' + (cy - R) + '" width="' + (2 * R) + '" height="' + (2 * R) + '" fill="#dbeafe" fill-opacity="0.35" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<ellipse cx="' + cx + '" cy="' + (cy - R) + '" rx="' + R + '" ry="11" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.8"/>';
    s += '<ellipse cx="' + cx + '" cy="' + (cy + R) + '" rx="' + R + '" ry="11" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="1.8"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fed7aa" fill-opacity="0.65" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(256, 80, 'V trụ = 2πR³', 'V cyl = 2πR³', { size: 15, weight: 800, fill: '#1d4ed8' });
    s += T(256, 122, 'V cầu = (4/3)πR³', 'V sph = (4/3)πR³', { size: 15, weight: 800, fill: '#c2410c' });
    s += T(256, 164, 'V cầu = 2/3 V trụ', 'V sph = 2/3 V cyl', { size: 15, weight: 800, fill: '#15803d' });
    return svgWrap(360, 206, s);
  }

  /* Apply figure: Fuel tank = cylinder + two hemispheres (R = 1 m, cyl h = 4 m) */
  function picApplyTank() {
    var s = T(180, 22, 'Bồn chứa gồm hình trụ và hai nửa cầu', 'Tank: cylinder plus two hemispheres', { size: 15, weight: 800 });
    /* Left hemisphere */
    s += '<path d="M116 84 A36 36 0 0 0 116 156 Z" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    /* Right hemisphere */
    s += '<path d="M244 84 A36 36 0 0 1 244 156 Z" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    /* Cylinder middle */
    s += '<rect x="116" y="84" width="128" height="72" fill="#dbeafe" fill-opacity="0.65" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<text x="180" y="126" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">h = 4 m</text>';
    s += T(180, 182, 'R = 1 m (2 nửa cầu = 1 cầu)', 'R = 1 m (2 halves = 1 sphere)', { size: 15, weight: 800, fill: '#15803d' });
    return svgWrap(360, 212, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Mặt cắt', 'Section'), n: q('hình tròn · qua O: r = R', 'circle · thru O: r = R'), c: BLUE },
      { t: q('Diện tích S', 'Area S'), n: q('S = 4πR² (tỉ lệ R²)', 'S = 4πR² (scales R²)'), c: GREEN },
      { t: q('Thể tích V', 'Volume V'), n: q('V = (4/3)πR³ (tỉ lệ R³)', 'V = (4/3)πR³ (scales R³)'), c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ hình cầu và mặt cầu', 'Spheres overview map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(78, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(242, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'm9-sphere',
    version: 1,
    minutes: 30,
    summary: q(
      'Khi bán kính một quả cam hình cầu tăng gấp đôi, lượng vỏ bọc và lượng nước bên trong tăng gấp mấy lần?',
      'When a spherical orange’s radius doubles, how many times larger do its peel area and juice volume become?'
    ),

    terms: [
      { vi: 'hình cầu / mặt cầu', en: 'sphere (solid / surface)', note: q('tạo thành khi quay nửa hình tròn (hoặc nửa đường tròn) một vòng quanh đường kính cố định', 'formed by rotating a semicircle (disc or arc) one full turn about its diameter') },
      { vi: 'đường tròn lớn', en: 'great circle', note: q('đường tròn tạo thành khi mặt phẳng đi qua tâm O cắt mặt cầu; có bán kính đúng bằng R', 'intersection of a sphere with a plane through center O; has full radius R') },
      { vi: 'diện tích mặt cầu', en: 'surface area of a sphere', note: q('S = 4πR², đúng bằng bốn lần diện tích hình tròn lớn cùng bán kính R', 'S = 4πR², equal to four times the area of a great circle') },
      { vi: 'thể tích hình cầu', en: 'volume of a sphere', note: q('V = (4/3)πR³, bằng 2/3 thể tích hình trụ ngoại tiếp có bán kính R, chiều cao 2R', 'V = (4/3)πR³, equal to 2/3 of the circumscribing cylinder (radius R, height 2R)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hình cầu', en: 'Spheres' }, url: 'https://www.youtube.com/watch?v=wALMRTfck5A' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Diện tích mặt cầu, thể tích', en: 'Sphere area and volume' }, url: 'https://www.youtube.com/watch?v=ggE-5SK7Dak' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 32 Chương X', en: 'Lesson 32, Chapter X' }, url: 'https://www.youtube.com/watch?v=cn6OBzbtHnI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Why is sphere surface area 4πR² (tiếng Anh)', 'Why is sphere surface area 4πR² (English)'), url: search('why is surface area of a sphere 4 pi r squared visual') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Sphere volume compared to cylinder (tiếng Anh)', 'Sphere volume compared to cylinder (English)'), url: search('volume of a sphere is two thirds of cylinder') }
    ],

    steps: {
      hook: {
        scenario: q('Ở chợ có hai quả cam đều tròn như hình cầu: quả to có bán kính gấp đôi quả nhỏ. Có bạn nghĩ quả to chỉ có lượng nước ép gấp đôi quả nhỏ.',
          'At a market, two spherical oranges differ in size: the big one has twice the radius of the small one. A friend guesses it holds twice as much juice.'),
        figure: { svg: picHook(), alt: q('Quả cam nhỏ bán kính R đặt cạnh quả cam to bán kính 2R.', 'Small spherical orange of radius R next to a big one of radius 2R.') },
        text: q('Thật ra thể tích quả cam to gấp mấy lần quả cam nhỏ?', 'How many times larger is the big orange’s volume than the small one’s?'),
        prompt: q('Khi bán kính hình cầu tăng gấp đôi, thể tích tăng gấp mấy lần?', 'When a sphere’s radius doubles, its volume multiplies by what factor?'),
        options: [
          { text: q('Gấp 2 lần', '2 times') },
          { text: q('Gấp 4 lần', '4 times') },
          { text: q('Gấp 8 lần', '8 times') }
        ],
        answer: 2,
        reveal: q('Gấp 8 lần! Vì thể tích hình cầu là V = (4/3)πR³ tỉ lệ với R³, nên khi R tăng 2 lần thì V tăng 2³ = 8 lần (còn diện tích vỏ tăng 2² = 4 lần).',
          '8 times! Since V = (4/3)πR³ scales with R³, doubling R multiplies V by 2³ = 8 (while peel area multiplies by 2² = 4).')
      },

      explore: {
        intro: q('Kéo thanh trượt bán kính R hoặc chọn nhanh nút Gấp 2, Gấp 3 để so sánh tốc độ tăng của diện tích mặt cầu S và thể tích hình cầu V.',
          'Drag radius R or click Double / Triple to compare how surface area S and volume V grow.'),
        widget: 'm9-sphere/inflate-ball',
        tasks: [
          { id: 'drag-r', auto: true, text: q('Thay đổi bán kính R và quan sát giá trị S = 4πR² và V = (4/3)πR³.', 'Adjust radius R and observe S = 4πR² and V = (4/3)πR³.') },
          { id: 'hit-double', auto: true, text: q('Chọn “Gấp 2 (R = 6)” để kiểm chứng S tăng ×4 còn V tăng ×8.', 'Click “Double (R = 6)” to verify S scales ×4 while V scales ×8.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mặt cắt, diện tích mặt cầu và thể tích hình cầu', 'Sections, surface area, and volume of a sphere'),
            items: [
              {
                svg: picSection(),
                alt: q('Mặt phẳng cắt hình cầu tạo hình tròn; mặt phẳng qua tâm O tạo đường tròn lớn bán kính R.', 'Plane cutting a sphere forms a circle; through O gives a great circle of radius R.'),
                text: q('Mặt phẳng cắt hình cầu luôn tạo hình tròn; khi qua tâm O, đó là đường tròn lớn bán kính R.', 'Any plane section of a sphere is a circle; through center O it is a great circle of radius R.')
              },
              {
                svg: picSurface(),
                alt: q('Diện tích mặt cầu bán kính R bằng tổng diện tích bốn hình tròn lớn πR².', 'Surface area of a sphere equals four great-circle discs of area πR².'),
                text: q('Diện tích mặt cầu bằng 4 lần diện tích hình tròn lớn: S = 4πR² (tỉ lệ với R²).', 'Sphere surface area equals 4 great circles: S = 4πR² (scales with R²).')
              },
              {
                svg: picVolume(),
                alt: q('Công thức thể tích V = (4/3)πR³ và quy luật tỉ lệ k², k³.', 'Volume formula V = (4/3)πR³ and k², k³ scaling rule.'),
                text: q('Thể tích hình cầu là V = (4/3)πR³; khi R tăng k lần thì S tăng k² lần và V tăng k³ lần.', 'Volume is V = (4/3)πR³; scaling R by k scales S by k² and V by k³.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng nhầm S với V: diện tích dùng mũ 2 (4πR²), thể tích dùng mũ 3 chia 3 (4πR³/3). Nhớ đổi đường kính sang R = d / 2!',
              'Never mix S and V: area uses R² (4πR²), volume uses R³/3 (4πR³/3). Always convert diameter to R = d / 2!')
          },
          {
            type: 'check',
            question: {
              id: 'm9sp-w1',
              type: 'mcq',
              kind: 'compute',
              prompt: q('Cắt một hình cầu bởi mặt phẳng đi qua tâm được hình tròn có diện tích 36π cm². Bán kính R của hình cầu bằng bao nhiêu?',
                'A plane through a sphere’s center produces a circle of area 36π cm². What is the sphere’s radius R?'),
              options: [
                { text: q('6 cm', '6 cm'), correct: true, feedback: q('Chính xác! Mặt cắt qua tâm là hình tròn lớn diện tích πR² = 36π ⇒ R² = 36 ⇒ R = 6 cm.', 'Correct! Great circle area πR² = 36π gives R = 6 cm.') },
                { text: q('18 cm', '18 cm'), feedback: q('18 là 36 : 2; phải lấy căn bậc hai √36 = 6 cm.', 'Take the square root √36 = 6, not 36 / 2.') },
                { text: q('3 cm', '3 cm'), feedback: q('3 cm ứng với diện tích 9π cm², nhỏ hơn 36π cm².', '3 cm gives area 9π cm², not 36π cm².') },
                { text: q('12 cm', '12 cm'), feedback: q('12 cm là đường kính 2R, không phải bán kính R.', '12 cm is the diameter, not radius R.') }
              ],
              explain: q('πR² = 36π ⇒ R = √36 = 6 cm.', 'πR² = 36π ⇒ R = 6 cm.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9sp-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Đặt quả cầu bán kính R vừa khít trong cốc trụ đầy nước (bán kính R, cao 2R) rồi nhấc ra. Nước còn lại chiếm mấy phần cốc?',
                'Fit a sphere (radius R) inside a full cylindrical cup (radius R, height 2R), then remove it. What fraction of the cup remains filled?'),
              options: [
                { text: q('1/3 thể tích cốc', '1/3 of the cup'), correct: true, feedback: q('Chuẩn xác! Quả cầu chiếm 2/3 thể tích cốc (4/3 πR³ trên 2πR³), nên nước còn lại đúng 1/3.', 'Spot on! The sphere displaces 2/3 of the cup, leaving 1/3 water.') },
                { text: q('1/2 thể tích cốc', '1/2 of the cup'), feedback: q('V cầu / V trụ = (4/3) / 2 = 2/3, nên phần dư là 1 − 2/3 = 1/3.', 'V_sphere / V_cyl = 2/3, leaving 1/3, not 1/2.') },
                { text: q('2/3 thể tích cốc', '2/3 of the cup'), feedback: q('2/3 là phần nước bị tràn ra (thể tích quả cầu), không phải phần còn lại.', '2/3 is the displaced water; 1/3 remains.') },
                { text: q('1/4 thể tích cốc', '1/4 of the cup'), feedback: q('Phần nước còn lại bằng 1 − 2/3 = 1/3 thể tích cốc.', '1 − 2/3 = 1/3, not 1/4.') }
              ],
              explain: q('V trụ = πR²·(2R) = 2πR³; V cầu = (4/3)πR³ = (2/3)V trụ ⇒ phần còn lại là 1/3.', 'V_sphere = (2/3)V_cyl ⇒ 1/3 of the water remains.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt mặt cắt, diện tích và thể tích hình cầu.', 'Sphere sections, area, and volume map.') },
        keyPoints: [
          { svg: picSection(), alt: q('Mặt cắt hình cầu.', 'Plane section of a sphere.'), text: q('Mặt cắt qua tâm O là đường tròn lớn bán kính R.', 'A plane through O cuts a great circle of radius R.') },
          { svg: picSurface(), alt: q('Diện tích mặt cầu.', 'Sphere surface area.'), text: q('Diện tích mặt cầu: S = 4πR².', 'Sphere surface area: S = 4πR².') },
          { svg: picVolume(), alt: q('Thể tích hình cầu.', 'Sphere volume.'), text: q('Thể tích hình cầu: V = (4/3)πR³.', 'Sphere volume: V = (4/3)πR³.') }
        ],
        links: [
          { lesson: 'm9-cylinder-cone', note: q('Hình cầu bán kính R có thể tích đúng bằng 2/3 hình trụ ngoại tiếp bán kính R, cao 2R.', 'A sphere of radius R has volume 2/3 of its circumscribing cylinder (radius R, height 2R).') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9sp-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Một hình cầu có bán kính R = 3 cm. Diện tích mặt cầu và thể tích hình cầu lần lượt là bao nhiêu?',
              'A sphere has radius R = 3 cm. What are its surface area and volume?'),
            options: [
              { text: q('36π cm² và 36π cm³', '36π cm² and 36π cm³'), correct: true, feedback: q('Đúng rồi! Với R = 3 cm, S = 4π·3² = 36π cm² và V = (4/3)π·3³ = 36π cm³ (trùng số đo nhưng khác đơn vị!).', 'Right! At R = 3 cm, S = 4π·9 = 36π cm² and V = (4/3)π·27 = 36π cm³.') },
              { text: q('12π cm² và 36π cm³', '12π cm² and 36π cm³'), feedback: q('12π là 4π·3 (quên bình phương R²).', '12π forgets to square R.') },
              { text: q('36π cm² và 108π cm³', '36π cm² and 108π cm³'), feedback: q('108π là quên chia 3 trong công thức thể tích (4/3)πR³.', '108π forgets to divide by 3.') },
              { text: q('9π cm² và 27π cm³', '9π cm² and 27π cm³'), feedback: q('Thiếu hệ số 4 trong cả S = 4πR² và V = (4/3)πR³.', 'Missing factor 4 in both formulas.') }
            ],
            explain: q('S = 4π·3² = 36π cm²; V = (4/3)π·3³ = 36π cm³.', 'S = 36π cm²; V = 36π cm³.')
          },
          {
            id: 'm9sp-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Một quả bóng rổ hình cầu có đường kính 24 cm. Diện tích mặt cầu của quả bóng bằng bao nhiêu?',
              'A spherical basketball has diameter 24 cm. What is its surface area?'),
            options: [
              { text: q('576π cm²', '576π cm²'), correct: true, feedback: q('Tuyệt vời! Bán kính R = 24 : 2 = 12 cm, nên S = 4π·12² = 576π cm².', 'Great! Radius R = 12 cm gives S = 4π·144 = 576π cm².') },
              { text: q('2 304π cm²', '2 304π cm²'), feedback: q('2 304π = 4π·24² là thay nhầm đường kính 24 cm vào chỗ bán kính R.', '2 304π plugs diameter 24 cm instead of radius 12 cm.') },
              { text: q('144π cm²', '144π cm²'), feedback: q('144π = πR² chỉ là diện tích một hình tròn lớn, cần nhân 4.', '144π is one great circle; multiply by 4.') },
              { text: q('288π cm²', '288π cm²'), feedback: q('288π = 2πR² chỉ là diện tích nửa mặt cầu.', '288π is only a hemisphere.') }
            ],
            explain: q('R = 24 : 2 = 12 cm ⇒ S = 4π · 12² = 576π cm².', 'R = 12 cm ⇒ S = 576π cm².')
          },
          {
            id: 'm9sp-p3',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectCyl(), alt: q('Hình cầu bán kính R nằm khít trong hình trụ bán kính R, chiều cao 2R.', 'Sphere of radius R fitted inside a cylinder of radius R and height 2R.') },
            prompt: q('Một hình cầu nằm khít trong chiếc hộp hình trụ có thể tích 90π cm³ (xem hình). Thể tích của hình cầu đó bằng bao nhiêu?',
              'A sphere fits tightly inside a cylindrical box of volume 90π cm³ (see figure). What is the sphere’s volume?'),
            options: [
              { text: q('60π cm³', '60π cm³'), correct: true, feedback: q('Chính xác! Vì V cầu = (2/3) V trụ nên V cầu = (2/3)·90π = 60π cm³.', 'Correct! V_sphere = (2/3) V_cyl = (2/3)·90π = 60π cm³.') },
              { text: q('30π cm³', '30π cm³'), feedback: q('30π = (1/3)·90π là thể tích hình nón cùng đáy và chiều cao, hoặc phần trống còn lại.', '30π is the empty space (or inscribed cone), not the sphere.') },
              { text: q('45π cm³', '45π cm³'), feedback: q('45π là một nửa hình trụ, nhỏ hơn tỉ số đúng 2/3.', '45π is 1/2 instead of 2/3.') },
              { text: q('75π cm³', '75π cm³'), feedback: q('Tỉ số V cầu : V trụ bằng đúng 2 : 3 ⇒ 60π cm³.', 'The exact ratio is 2 : 3, giving 60π cm³.') }
            ],
            explain: q('V cầu = (2/3) V trụ = (2/3) · 90π = 60π cm³.', 'V_sphere = (2/3) · 90π = 60π cm³.')
          },
          {
            id: 'm9sp-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Cho quả bi-a hình cầu có đường kính 6 cm. Khoa tính thể tích V = (4/3)π · 6³ = 288π cm³. Khoa sai ở đâu?',
              'A billiard ball has diameter 6 cm. Khoa computes V = (4/3)π · 6³ = 288π cm³. What is Khoa’s error?'),
            options: [
              { text: q('Thay đường kính vào chỗ bán kính; thể tích đúng là 36π cm³', 'Used diameter instead of radius; the true volume is 36π cm³'), correct: true, feedback: q('Chuẩn xác! Bán kính R = 6 : 2 = 3 cm, nên V = (4/3)π·3³ = 36π cm³ (nhỏ hơn 8 lần so với 288π).', 'Spot on! R = 3 cm gives V = (4/3)π·27 = 36π cm³.') },
              { text: q('Dùng sai hệ số đầu; công thức thể tích hình cầu phải có hệ số 4π', 'Used wrong leading factor; sphere volume uses 4π without dividing by 3'), feedback: q('Hệ số (4/3)π là đúng; lỗi của Khoa là thay d = 6 thay vì R = 3.', 'The factor (4/3)π is right; Khoa plugged in diameter instead of radius.') },
              { text: q('Dùng sai số mũ; thể tích hình cầu chỉ nâng bán kính lên bình phương', 'Used wrong exponent; sphere volume squares the radius'), feedback: q('Thể tích luôn dùng R³, không dùng R².', 'Volume always uses R³, not R².') },
              { text: q('Khoa tính đúng hoàn toàn vì công thức thể tích dùng đường kính', 'Khoa is completely right because the formula uses diameter'), feedback: q('Công thức V = (4/3)πR³ dùng bán kính R, không dùng đường kính.', 'V = (4/3)πR³ requires radius R, not diameter.') }
            ],
            explain: q('R = 6 : 2 = 3 cm ⇒ V = (4/3)π · 3³ = 36π cm³.', 'R = 3 cm ⇒ V = 36π cm³.')
          },
          {
            id: 'm9sp-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu tăng bán kính của một hình cầu lên gấp 3 lần thì diện tích mặt cầu và thể tích hình cầu tăng lần lượt gấp mấy lần?',
              'If a sphere’s radius triples (3×), by what factors do its surface area and volume multiply?'),
            options: [
              { text: q('9 lần và 27 lần', '9× and 27×'), correct: true, feedback: q('Chính xác! Diện tích tỉ lệ với R² (3² = 9) còn thể tích tỉ lệ với R³ (3³ = 27).', 'Correct! Area scales by 3² = 9 and volume by 3³ = 27.') },
              { text: q('3 lần và 9 lần', '3× and 9×'), feedback: q('Thiếu một bậc mũ: S tăng 3² = 9 lần và V tăng 3³ = 27 lần.', 'One power too low: S × 9 and V × 27.') },
              { text: q('6 lần và 9 lần', '6× and 9×'), feedback: q('Đừng nhân 2 và 3 với 3; phải nâng lũy thừa 3² = 9 và 3³ = 27.', 'Raise to powers 3² and 3³, do not multiply.') },
              { text: q('9 lần và 18 lần', '9× and 18×'), feedback: q('3³ = 27, không phải 18.', '3³ = 27, not 18.') }
            ],
            explain: q('S tỉ lệ với R² ⇒ 3² = 9 lần; V tỉ lệ với R³ ⇒ 3³ = 27 lần.', 'S scales by 3² = 9 and V by 3³ = 27.')
          },
          {
            id: 'm9sp-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Vì sao mọi mặt cắt của một hình cầu bởi mặt phẳng KHÔNG đi qua tâm đều có diện tích nhỏ hơn diện tích hình tròn lớn?',
              'Why does any plane section of a sphere NOT passing through center O have smaller area than a great circle?'),
            options: [
              { text: q('Vì bán kính r của mặt cắt thỏa r² = R² − d² < R² (với d > 0 là khoảng cách từ O tới mặt phẳng)', 'Because section radius satisfies r² = R² − d² < R² (where d > 0 is distance from O to the plane)'), correct: true, feedback: q('Rất chặt chẽ! Theo Pythagore, r = √(R² − d²) < R nên πr² < πR².', 'Rigorous! By Pythagoras r = √(R² − d²) < R, so πr² < πR².') },
              { text: q('Vì mặt cắt không qua tâm biến thành hình elip chứ không phải hình tròn', 'Because off-center cuts become ellipses instead of circles'), feedback: q('Mọi mặt cắt phẳng của hình cầu đều là hình tròn.', 'Every plane section of a sphere is a circle.') },
              { text: q('Vì mặt phẳng không qua tâm chỉ cắt được nửa hình cầu', 'Because it only cuts half of the sphere'), feedback: q('Nó vẫn cắt xuyên qua hình cầu tạo một hình tròn đầy đủ, chỉ nhỏ bán kính hơn.', 'It still forms a full circle, just with smaller radius.') }
            ],
            explain: q('Với khoảng cách d > 0 từ O đến mặt phẳng cắt, bán kính mặt cắt r = √(R² − d²) < R.', 'With distance d > 0 from O, section radius r = √(R² − d²) < R.')
          }
        ]
      },

      apply: {
        intro: q('Áp dụng công thức hình cầu vào tính thể tích bồn chứa công nghiệp (trụ ghép hai nửa cầu) và lượng nước tràn khi thả bi cầu.',
          'Apply sphere formulas to an industrial storage tank (cylinder plus two hemispheres) and water displacement by spheres.'),
        figure: { svg: picApplyTank(), alt: q('Bồn chứa gồm hình trụ dài 4 m bán kính 1 m và hai nửa hình cầu bán kính 1 m ở hai đầu.', 'Storage tank with a 4 m cylinder of radius 1 m capped by two hemispheres of radius 1 m.') },
        mission: q('Đo chu vi đường tròn lớn của một quả bóng đá hoặc bóng chuyền bằng thước dây, suy ra bán kính R rồi tính thể tích không khí bên trong.',
          'Measure a soccer or volleyball’s great-circle circumference with a tape, find R, and compute its volume.'),
        questions: [
          {
            id: 'm9sp-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyTank(), alt: q('Bồn chứa trụ h = 4 m và hai nửa cầu R = 1 m.', 'Cylinder h = 4 m + two hemispheres R = 1 m.') },
            prompt: q('Một bồn chứa khí gồm phần thân hình trụ dài 4 m và hai nắp nửa hình cầu có cùng bán kính R = 1 m (xem hình). Tổng thể tích của bồn chứa bằng bao nhiêu (lấy π ≈ 3,14, làm tròn hàng phần trăm)?',
              'A gas tank consists of a 4 m cylinder and two hemispherical ends of radius R = 1 m (see figure). What is its total volume (π ≈ 3.14, nearest hundredth)?'),
            options: [
              { text: q('16,75 m³', '16.75 m³'), correct: true, feedback: q('Chính xác! V = π·1²·4 + (4/3)π·1³ = (16/3)π ≈ 16,75 m³.', 'Correct! V = 4π + (4/3)π = (16/3)π ≈ 16.75 m³.') },
              { text: q('12,56 m³', '12.56 m³'), feedback: q('12,56 m³ = 4π mới chỉ là phần thân hình trụ, chưa cộng hai nắp nửa cầu.', '12.56 m³ is only the cylinder, omitting the hemispheres.') },
              { text: q('20,93 m³', '20.93 m³'), feedback: q('20,93 m³ là cộng thừa thành 2 hình cầu nguyên thay vì 2 nửa cầu.', '20.93 m³ adds two full spheres instead of two hemispheres.') },
              { text: q('14,65 m³', '14.65 m³'), feedback: q('14,65 m³ chỉ cộng một nửa hình cầu thay vì cả hai nắp.', '14.65 m³ adds only one hemisphere.') }
            ],
            explain: q('Hai nửa cầu ghép thành một hình cầu: V = 4π + (4/3)π = (16/3)π ≈ 16,75 m³.', 'Two hemispheres form one sphere: V = 4π + (4/3)π = (16/3)π ≈ 16.75 m³.')
          },
          {
            id: 'm9sp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Thả chìm hoàn toàn 6 viên bi thủy tinh hình cầu có đường kính 2 cm vào cốc nước đầy. Lượng nước tràn ra khỏi cốc xấp xỉ bao nhiêu (lấy π ≈ 3,14, làm tròn hàng phần trăm)?',
              'Six glass marbles (each 2 cm in diameter) are fully submerged in a full cup of water. About how much water overflows (π ≈ 3.14, nearest hundredth)?'),
            options: [
              { text: q('25,12 cm³', '25.12 cm³'), correct: true, feedback: q('Hoàn toàn đúng! Mỗi viên có R = 1 cm nên V₁ = (4/3)π cm³; 6 viên là 6·(4/3)π = 8π ≈ 25,12 cm³.', 'Exact! Each marble has R = 1 cm, V₁ = (4/3)π; 6 marbles give 8π ≈ 25.12 cm³.') },
              { text: q('200,96 cm³', '200.96 cm³'), feedback: q('200,96 cm³ là thay nhầm đường kính 2 cm vào chỗ bán kính R.', '200.96 cm³ uses diameter 2 cm instead of radius 1 cm.') },
              { text: q('4,19 cm³', '4.19 cm³'), feedback: q('4,19 cm³ mới là thể tích của 1 viên bi; cần nhân với 6 viên.', '4.19 cm³ is just 1 marble; multiply by 6.') },
              { text: q('75,36 cm³', '75.36 cm³'), feedback: q('75,36 cm³ là quên chia 3 trong công thức thể tích hình cầu.', '75.36 cm³ forgets the /3 in (4/3)πR³.') }
            ],
            explain: q('R = 1 cm ⇒ V = 6 · (4/3)π · 1³ = 8π ≈ 25,12 cm³.', 'R = 1 cm ⇒ V = 6 · (4/3)π = 8π ≈ 25.12 cm³.')
          },
          {
            id: 'm9sp-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Xem Trái Đất như hình cầu có đường Xích đạo dài khoảng 40 075 km. Nêu cách tính đường kính Trái Đất từ số liệu đó và giải thích vì sao đường Xích đạo cho biết bán kính Trái Đất.',
              'Model Earth as a sphere whose Equator is about 40 075 km long. Explain how to find Earth’s diameter from this and why the Equator reveals Earth’s radius.'),
            points: [
              q('Đường Xích đạo nằm trên mặt phẳng qua tâm nên là một đường tròn lớn', 'The Equator lies in a plane through Earth’s center, so it is a great circle'),
              q('Bán kính đường tròn lớn bằng đúng bán kính R của hình cầu Trái Đất', 'A great circle’s radius equals Earth’s radius R'),
              q('Chu vi C = 2πR = πd ⇒ đường kính d = 40 075 : π ≈ 12 756 km', 'Circumference C = πd ⇒ diameter d = 40 075 / π ≈ 12 756 km')
            ],
            model: q('Đường Xích đạo là giao của mặt cầu Trái Đất với mặt phẳng qua tâm nên là đường tròn lớn, có bán kính bằng bán kính R của Trái Đất. Từ chu vi C = 2πR = πd = 40 075 km, suy ra đường kính Trái Đất d = 40 075 : π ≈ 12 756 km.',
              'The Equator is a great circle (plane through Earth’s center), so its radius equals Earth’s radius R. From C = πd = 40 075 km, Earth’s diameter is d = 40 075 / π ≈ 12 756 km.'),
            explain: q('Đường tròn lớn có cùng bán kính R với hình cầu ⇒ d = C / π ≈ 12 756 km.', 'A great circle shares radius R with the sphere ⇒ d = C / π ≈ 12 756 km.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-sp-def', front: q('Hình cầu và mặt cầu được tạo thành như thế nào?', 'How are a sphere and spherical surface formed?'), back: q('Quay nửa hình tròn (hoặc nửa đường tròn) một vòng quanh đường kính cố định.', 'Rotate a semicircular disc (or arc) one full turn about its diameter.'), figure: { svg: picSection(), alt: q('Hình cầu tâm O.', 'Sphere centered at O.') } },
          { id: 'r-sp-great', front: q('Khi nào mặt cắt của mặt cầu bởi một mặt phẳng là đường tròn lớn?', 'When is a plane section of a sphere a great circle?'), back: q('Khi mặt phẳng cắt đi qua tâm O của mặt cầu; đường tròn lớn có bán kính bằng R.', 'When the plane passes through center O; its radius equals R.'), figure: { svg: picSection(), alt: q('Đường tròn lớn qua tâm O.', 'Great circle through O.') } },
          { id: 'r-sp-area', front: q('Công thức diện tích mặt cầu bán kính R?', 'Formula for the surface area of a sphere of radius R?'), back: q('S = 4πR² (bằng 4 lần diện tích hình tròn lớn).', 'S = 4πR² (four times the area of a great circle).'), figure: { svg: picSurface(), alt: q('S = 4πR².', 'S = 4πR².') } },
          { id: 'r-sp-vol', front: q('Công thức thể tích hình cầu bán kính R?', 'Formula for the volume of a sphere of radius R?'), back: q('V = (4/3)πR³ (bằng 2/3 thể tích hình trụ ngoại tiếp cao 2R).', 'V = (4/3)πR³ (two-thirds of the circumscribing cylinder).'), figure: { svg: picConnectCyl(), alt: q('V = (4/3)πR³.', 'V = (4/3)πR³.') } },
          { id: 'r-sp-scale', front: q('Khi bán kính hình cầu tăng gấp k lần thì S và V tăng gấp mấy lần?', 'When radius scales by k, how do S and V scale?'), back: q('Diện tích S tăng k² lần, còn thể tích V tăng k³ lần.', 'Surface area S scales by k² and volume V scales by k³.'), figure: { svg: picVolume(), alt: q('Quy luật tỉ lệ k² và k³.', 'k² and k³ scaling rule.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
