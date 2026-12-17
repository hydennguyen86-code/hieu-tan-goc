/* m9-trig-ratios — Tỉ số lượng giác của góc nhọn
 * (Toán 9 tập một, Chương IV Bài 11, Kết nối tri thức; trang 67–74, 79–81).
 * All right triangles are drawn to exact mathematical scale and verified in m9-trig-ratios.test.js.
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', LINE = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 17;
    var enSz = Math.max(15, Math.round(sz * 0.88));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.05)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. HOOK figure (distinct from all why figures): two nested similar right triangles with same slope */
  function picHook() {
    var s = T(180, 24, 'Cùng góc dốc α, kích thước khác nhau', 'Same slope α, different sizes', { size: 16, weight: 800 });
    /* Base at y=184, angle B at (310, 184), tan(α) = 1/2 */
    s += '<polygon points="150,184 310,184 150,104" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<polygon points="230,184 310,184 230,144" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<path d="M162,184 V172 H150" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<path d="M240,184 V174 H230" fill="none" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="138" y="148" text-anchor="end" font-size="16" font-weight="800" fill="' + BLUE + '">4</text>';
    s += '<text x="220" y="168" text-anchor="end" font-size="16" font-weight="800" fill="' + GREEN + '">2</text>';
    s += '<text x="270" y="206" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">4</text>';
    s += T(190, 206, '8 (tổng)', '8 (total)', { size: 15, fill: BLUE });
    s += '<text x="282" y="178" text-anchor="end" font-size="16" font-weight="800" fill="' + ORANGE + '">α</text>';
    s += '<text x="72" y="106" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">2/4 = 4/8</text>';
    return svgWrap(360, 236, s);
  }

  /* Why step 1: Exact 3-4-5 right triangle defining đối, kề, huyền */
  function picTri345() {
    /* A=(84,174), B=(244,174) AB=160 (4u), C=(84,54) AC=120 (3u), BC=200 (5u) */
    var s = T(180, 24, 'Cạnh đối, cạnh kề, cạnh huyền', 'Opposite, adjacent, hypotenuse', { size: 16, weight: 800 });
    s += '<polygon class="tri-exact" data-ax="84" data-ay="174" data-bx="244" data-by="174" data-cx="84" data-cy="54" points="84,174 244,174 84,54" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<line x1="84" y1="174" x2="84" y2="54" stroke="' + ORANGE + '" stroke-width="3.5"/>';
    s += '<line x1="84" y1="174" x2="244" y2="174" stroke="' + GREEN + '" stroke-width="3.5"/>';
    s += '<path d="M98,174 V160 H84" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="70" y="182" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">A</text>';
    s += '<text x="256" y="182" text-anchor="start" font-size="16" font-weight="800" fill="' + INK + '">B (α)</text>';
    s += '<text x="70" y="60" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">C</text>';
    s += T(42, 110, 'đối = 3', 'opp = 3', { size: 15, fill: ORANGE });
    s += T(164, 198, 'kề = 4', 'adj = 4', { size: 15, fill: GREEN });
    s += T(204, 102, 'huyền = 5', 'hyp = 5', { size: 15, fill: BLUE });
    return svgWrap(360, 232, s);
  }

  /* Why step 2: Exact 30°-60°-90° special right triangle */
  function picSpecial30() {
    /* A=(62,172), AC=100 (1u), AB=100*sqrt(3)=173.21 (sqrt3 u), BC=200 (2u) */
    var ax = 62, ay = 172, bx = r2(62 + 100 * Math.sqrt(3)), cy = 72;
    var s = T(180, 24, 'Góc đặc biệt 30° và 60°', 'Special angles 30° and 60°', { size: 17, weight: 800 });
    s += '<polygon class="tri-exact" data-ax="' + ax + '" data-ay="' + ay + '" data-bx="' + bx + '" data-by="' + ay + '" data-cx="' + ax + '" data-cy="' + cy + '" points="' + ax + ',' + ay + ' ' + bx + ',' + ay + ' ' + ax + ',' + cy + '" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<path d="M76,172 V158 H62" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="48" y="126" text-anchor="end" font-size="16" font-weight="800" fill="' + ORANGE + '">1</text>';
    s += '<text x="' + r2((ax + bx) / 2) + '" y="196" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">√3</text>';
    s += '<text x="' + r2((bx + ax) / 2 + 16) + '" y="114" text-anchor="start" font-size="16" font-weight="800" fill="' + BLUE + '">2</text>';
    s += '<text x="' + (bx + 8) + '" y="176" text-anchor="start" font-size="16" font-weight="800" fill="' + PURPLE + '">30°</text>';
    s += '<text x="72" y="96" text-anchor="start" font-size="16" font-weight="800" fill="' + PURPLE + '">60°</text>';
    s += '<text x="294" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">sin 30° = 1/2</text>';
    s += '<text x="294" y="114" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">cos 30° = √3/2</text>';
    return svgWrap(360, 214, s);
  }

  /* Why step 3: Complementary angles α + β = 90° */
  function picComplementary() {
    var s = T(180, 24, 'Hai góc phụ nhau (α + β = 90°)', 'Complementary angles (α + β = 90°)', { size: 16, weight: 800 });
    s += '<rect x="18" y="58" width="324" height="66" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="180" y="82" text-anchor="middle" font-size="17" font-weight="800" fill="' + BLUE + '">sin α = cos β  ;  cos α = sin β</text>';
    s += T(180, 102, 'đối của α là kề của β', 'opp of α is adj of β', { size: 15, fill: MUTED });
    s += '<rect x="18" y="134" width="324" height="66" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="180" y="158" text-anchor="middle" font-size="17" font-weight="800" fill="' + GREEN + '">tan α = cot β  ;  cot α = tan β</text>';
    s += T(180, 178, 'VD: sin 35° = cos 55°', 'e.g. sin 35° = cos 55°', { size: 15, fill: MUTED });
    return svgWrap(360, 214, s);
  }

  /* Practice connect figure: Pythagoras + Similar right triangles -> Trig ratios */
  function picConnectM8() {
    var s = T(180, 24, 'Tam giác đồng dạng → Tỉ số LG', 'Similar triangles → Trig ratios', { size: 17, weight: 800 });
    s += '<polygon points="24,166 136,166 24,96" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<polygon points="184,166 340,166 184,68" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += T(80, 188, '△ABC vuông', 'Right △ABC', { size: 15, fill: BLUE });
    s += T(262, 188, '△A′B′C′ đồng dạng', 'Similar △A′B′C′', { size: 15, fill: GREEN });
    s += '<text x="160" y="130" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">∽</text>';
    s += '<text x="116" y="158" text-anchor="end" font-size="15" font-weight="800" fill="' + ORANGE + '">α</text>';
    s += '<text x="318" y="158" text-anchor="end" font-size="15" font-weight="800" fill="' + ORANGE + '">α</text>';
    return svgWrap(360, 218, s);
  }

  /* Apply figure: wheelchair ramp */
  function picRamp() {
    var s = T(180, 24, 'Dốc xe lăn an toàn (góc α < 6°)', 'Safe wheelchair ramp (α < 6°)', { size: 16, weight: 800 });
    /* Exaggerated slightly visually for clarity with label noting schematic, or true 1:10 ratio: 260px run, 26px rise! Let's use true 1:10 ratio (260px by 26px) so it's exact! */
    s += '<polygon class="tri-exact" data-ax="50" data-ay="150" data-bx="310" data-by="150" data-cx="50" data-cy="124" points="50,150 310,150 50,124" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<path d="M60,150 V140 H50" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="40" y="142" text-anchor="end" font-size="15" font-weight="800" fill="' + ORANGE + '">0,5 m</text>';
    s += '<text x="180" y="176" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">5 m</text>';
    s += '<text x="316" y="154" text-anchor="start" font-size="15" font-weight="800" fill="' + BLUE + '">α</text>';
    s += '<text x="180" y="102" text-anchor="middle" font-size="16" font-weight="800" fill="' + BLUE + '">tan α = 0,5 / 5 = 0,1</text>';
    return svgWrap(360, 198, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('sin α', 'sin α'), n: q('đối / huyền  (0 < sin < 1)', 'opp / hyp  (0 < sin < 1)'), c: ORANGE },
      { t: q('cos α', 'cos α'), n: q('kề / huyền  (0 < cos < 1)', 'adj / hyp  (0 < cos < 1)'), c: GREEN },
      { t: q('tan α', 'tan α'), n: q('đối / kề  (= sin / cos)', 'opp / adj  (= sin / cos)'), c: BLUE },
      { t: q('cot α', 'cot α'), n: q('kề / đối  (= 1 / tan α)', 'adj / opp  (= 1 / tan α)'), c: PURPLE }
    ];
    var s = T(180, 24, '4 tỉ số lượng giác góc nhọn', '4 trigonometric ratios', { size: 18, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 58 + i * 56;
      s += '<rect x="14" y="' + y + '" width="332" height="48" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(64, y + 20, r.t.vi, r.t.en, { size: 16, fill: r.c });
      s += T(226, y + 20, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 290, s);
  }

  KL.registerLesson({
    id: 'm9-trig-ratios',
    version: 1,
    minutes: 35,
    summary: q(
      'Vì sao phóng to tam giác vuông gấp đôi thì độ dài ba cạnh đều tăng, nhưng sin, cos, tan của góc nhọn không hề đổi?',
      'Why do sin, cos, and tan stay unchanged even when you double every side of a right triangle?'
    ),

    terms: [
      { vi: 'sin α (sin góc nhọn)', en: 'sine (sin α)', note: q('tỉ số giữa cạnh đối và cạnh huyền; luôn thỏa 0 < sin α < 1', 'ratio of opposite side to hypotenuse; always 0 < sin α < 1') },
      { vi: 'cos α (côsin góc nhọn)', en: 'cosine (cos α)', note: q('tỉ số giữa cạnh kề và cạnh huyền; luôn thỏa 0 < cos α < 1', 'ratio of adjacent side to hypotenuse; always 0 < cos α < 1') },
      { vi: 'tan α (tang góc nhọn)', en: 'tangent (tan α)', note: q('tỉ số giữa cạnh đối và cạnh kề', 'ratio of opposite side to adjacent side') },
      { vi: 'cot α (côtang góc nhọn)', en: 'cotangent (cot α)', note: q('tỉ số giữa cạnh kề và cạnh đối; cot α = 1 / tan α', 'ratio of adjacent side to opposite side; cot α = 1 / tan α') },
      { vi: 'hai góc phụ nhau', en: 'complementary angles', note: q('hai góc nhọn có tổng 90°: sin góc này bằng cos góc kia, tan góc này bằng cot góc kia', 'two acute angles summing to 90°: sin α = cos β and tan α = cot β') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tỉ số lượng giác', en: 'Trigonometric ratios' }, url: 'https://www.youtube.com/watch?v=hFI8wkqMXCo' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Tỉ số lượng giác góc nhọn', en: 'Ratios of an acute angle' }, url: 'https://www.youtube.com/watch?v=KAazDN0Xmr0' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Sin, cos, tan, cot', en: 'Sin, cos, tan, cot' }, url: 'https://www.youtube.com/watch?v=9MMkBkWVveo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Trigonometric ratios SOH CAH TOA (tiếng Anh)', 'Trigonometric ratios SOH CAH TOA (English)'), url: search('trigonometric ratios sine cosine tangent right triangle') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Special right triangles 30-60-90 and 45-45-90 (tiếng Anh)', 'Special right triangles 30-60-90 and 45-45-90 (English)'), url: search('special right triangles 30 60 90 45 45 90 trig ratios') }
    ],

    steps: {
      hook: {
        scenario: q('Hai con dốc vuông có cùng góc nghiêng α: dốc nhỏ cao 2 m, đáy 4 m; dốc lớn cao 4 m, đáy 8 m.',
          'Two right-angled ramps share the same slope α: the smaller rises 2 m over 4 m; the larger rises 4 m over 8 m.'),
        figure: { svg: picHook(), alt: q('Hai tam giác vuông lồng nhau có cùng góc α: cạnh đối 2 trên kề 4 và cạnh đối 4 trên kề 8, tỉ số đều bằng 1/2.', 'Two nested right triangles sharing angle α: 2/4 and 4/8 give the same ratio 1/2.') },
        text: q('Khi phóng to tam giác gấp đôi mà giữ nguyên góc α, tỉ số (cạnh đối) / (cạnh kề) thay đổi thế nào?', 'When you double the triangle while keeping angle α fixed, how does opposite / adjacent change?'),
        prompt: q('Chọn nhận xét đúng về tỉ số giữa dốc lớn và dốc nhỏ:', 'Pick the right statement comparing the two ramps:'),
        options: [
          { text: q('Tăng gấp đôi vì cạnh cao gấp đôi', 'Doubles because the height doubles') },
          { text: q('Giữ nguyên bằng 1/2 vì cả tử và mẫu cùng nhân 2', 'Stays equal to 1/2 because both sides double') },
          { text: q('Giảm đi một nửa', 'Cuts in half') }
        ],
        answer: 1,
        reveal: q('2/4 = 4/8 = 1/2! Vì mọi tam giác vuông có cùng góc nhọn α đều đồng dạng nên tỉ số giữa hai cạnh tương ứng chỉ phụ thuộc góc α.',
          '2/4 = 4/8 = 1/2! All right triangles with acute angle α are similar, so side ratios depend solely on α.')
      },

      explore: {
        intro: q('Phóng to hoặc thu nhỏ tam giác vuông rồi đổi góc α giữa 30°, 45°, 60° để kiểm chứng bảng tỉ số lượng giác.',
          'Scale the right triangle and switch α among 30°, 45°, 60° to observe the four trigonometric ratios.'),
        widget: 'm9-trig-ratios/scale-triangle',
        tasks: [
          { id: 'scale-same', auto: true, text: q('Đổi tỉ lệ kích thước sang 0,6× hoặc 1,3× và quan sát bốn tỉ số không đổi.', 'Change the scale to 0.6× or 1.3× and watch all four ratios stay fixed.') },
          { id: 'pick-angle', auto: true, text: q('Chuyển góc α sang 45° hoặc 60° để xem giá trị sin, cos, tan, cot tương ứng.', 'Switch α to 45° or 60° to inspect its sin, cos, tan, and cot values.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Định nghĩa, góc đặc biệt và hai góc phụ nhau', 'Definitions, special angles, and complements'),
            items: [
              {
                svg: picTri345(),
                alt: q('Tam giác vuông ABC tại A vẽ đúng tỉ lệ 3–4–5 với cạnh đối AC = 3, cạnh kề AB = 4, cạnh huyền BC = 5.', 'Exact-scale 3-4-5 right triangle ABC at A with opposite AC = 3, adjacent AB = 4, hypotenuse BC = 5.'),
                text: q('Với góc nhọn α: sin = đối/huyền, cos = kề/huyền, tan = đối/kề, cot = kề/đối = 1/tan.', 'For acute α: sin = opp/hyp, cos = adj/hyp, tan = opp/adj, cot = adj/opp = 1/tan.')
              },
              {
                svg: picSpecial30(),
                alt: q('Tam giác vuông 30°–60°–90° đúng tỉ lệ cạnh 1, √3, 2 cho sin 30° = 1/2 và cos 30° = √3/2.', 'Exact 30°-60°-90° right triangle with sides 1, √3, 2 giving sin 30° = 1/2 and cos 30° = √3/2.'),
                text: q('Góc đặc biệt: sin 30° = 1/2, sin 45° = √2/2, tan 45° = 1, sin 60° = √3/2.', 'Special angles: sin 30° = 1/2, sin 45° = √2/2, tan 45° = 1, sin 60° = √3/2.')
              },
              {
                svg: picComplementary(),
                alt: q('Công thức hai góc phụ nhau α + β = 90°: sin α = cos β, cos α = sin β, tan α = cot β, cot α = tan β.', 'Complementary angle identities: sin α = cos β, cos α = sin β, tan α = cot β, cot α = tan β.'),
                text: q('Hai góc phụ nhau (α + β = 90°): sin α = cos β và tan α = cot β.', 'For complementary angles (α + β = 90°): sin α = cos β and tan α = cot β.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q('Trong tam giác vuông, cạnh huyền luôn dài nhất nên 0 < sin α < 1 và 0 < cos α < 1. Khi bấm máy tính nhớ để chế độ độ (DEG/D).',
              'Since the hypotenuse is always longest, 0 < sin α < 1 and 0 < cos α < 1. Always keep your calculator in DEG mode.')
          },
          {
            type: 'check',
            question: {
              id: 'm9tr-w1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picTri345(), alt: q('Tam giác vuông ABC tại A có AC = 3, AB = 4, BC = 5.', 'Right triangle ABC at A with AC = 3, AB = 4, BC = 5.') },
              prompt: q('Quan sát tam giác vuông ABC (vuông tại A, AC = 3, AB = 4, BC = 5). Giá trị sin B bằng bao nhiêu?',
                'In right triangle ABC (right angle at A, AC = 3, AB = 4, BC = 5), what is sin B?'),
              options: [
                { text: q('3/5', '3/5'), correct: true, feedback: q('Đúng: cạnh đối góc B là AC = 3, cạnh huyền là BC = 5 nên sin B = 3/5.', 'Right: opposite B is AC = 3 and hypotenuse is BC = 5, so sin B = 3/5.') },
                { text: q('4/5', '4/5'), feedback: q('4/5 là AB/BC = cos B (cạnh kề chia cạnh huyền).', '4/5 is AB/BC = cos B (adjacent over hypotenuse).') },
                { text: q('3/4', '3/4'), feedback: q('3/4 là AC/AB = tan B (cạnh đối chia cạnh kề).', '3/4 is AC/AB = tan B (opposite over adjacent).') },
                { text: q('5/3', '5/3'), feedback: q('sin góc nhọn luôn nhỏ hơn 1 vì phải chia cạnh đối cho cạnh huyền.', 'Sine of an acute angle is always less than 1: opposite over hypotenuse.') }
              ],
              explain: q('Cạnh đối góc B là AC = 3 và cạnh huyền là BC = 5 → sin B = AC / BC = 3/5.', 'Opposite B is AC = 3 and hypotenuse is BC = 5 → sin B = 3/5.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Bảng tóm tắt 4 tỉ số lượng giác: sin, cos, tan, cot.', 'Summary table of sin, cos, tan, cot.') },
        keyPoints: [
          { svg: picTri345(), alt: q('Định nghĩa đối, kề, huyền.', 'Opposite, adjacent, hypotenuse.'), text: q('sin = đối/huyền, cos = kề/huyền, tan = đối/kề, cot = kề/đối.', 'sin = opp/hyp, cos = adj/hyp, tan = opp/adj, cot = adj/opp.') },
          { svg: picSpecial30(), alt: q('Góc đặc biệt 30°, 60°.', 'Special angles 30°, 60°.'), text: q('Thuộc bộ 30°, 45°, 60°; 0 < sin α, cos α < 1.', 'Know 30°, 45°, 60°; always 0 < sin α, cos α < 1.') },
          { svg: picComplementary(), alt: q('Hai góc phụ nhau.', 'Complementary angles.'), text: q('Phụ nhau: sin α = cos(90° − α), tan α = cot(90° − α).', 'Complements: sin α = cos(90° − α), tan α = cot(90° − α).') }
        ],
        links: [
          { lesson: 'm8-similar-right', note: q('Nhờ tam giác vuông đồng dạng lớp 8 mà tỉ số lượng giác chỉ phụ thuộc góc nhọn.', 'Grade 8 similar right triangles prove why trig ratios depend only on the angle.') },
          { lesson: 'm8-pythagoras', note: q('Thường dùng định lí Pythagore lớp 8 tính cạnh còn thiếu trước khi lập tỉ số.', 'Often use Grade 8 Pythagoras to find a missing side before computing ratios.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9tr-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Với hai góc nhọn phụ nhau (α + β = 90°), đẳng thức nào sau đây ĐÚNG?',
              'For two complementary acute angles (α + β = 90°), which identity is TRUE?'),
            options: [
              { text: q('sin 28° = cos 62°', 'sin 28° = cos 62°'), correct: true, feedback: q('Đúng: 28° + 62° = 90° nên sin 28° = cos 62°.', 'Right: 28° + 62° = 90°, so sin 28° = cos 62°.') },
              { text: q('tan 28° = cos 62°', 'tan 28° = cos 62°'), feedback: q('tan góc này bằng cot góc phụ, không phải cos.', 'tan of an angle equals cot of its complement, not cos.') },
              { text: q('sin 28° = sin 62°', 'sin 28° = sin 62°'), feedback: q('sin 28° đổi sang cos 62°, không phải sin 62°.', 'sin 28° equals cos 62°, not sin 62°.') },
              { text: q('cot 28° = 1 − tan 62°', 'cot 28° = 1 − tan 62°'), feedback: q('cot 28° = tan 62° (bằng nhau trực tiếp).', 'cot 28° = tan 62° directly.') }
            ],
            explain: q('Vì 28° + 62° = 90° nên sin 28° = cos 62° và tan 28° = cot 62°.', 'Since 28° + 62° = 90°, sin 28° = cos 62°.')
          },
          {
            id: 'm9tr-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho tam giác DEF vuông tại D có DE = 5 cm, DF = 12 cm. Tính cos E.',
              'In right triangle DEF (right angle at D) with DE = 5 cm and DF = 12 cm, find cos E.'),
            options: [
              { text: q('5/13', '5/13'), correct: true, feedback: q('Đúng: EF = √(5² + 12²) = 13 cm; cạnh kề góc E là DE = 5 cm nên cos E = 5/13.', 'Right: EF = 13 cm; adjacent to E is DE = 5 cm, so cos E = 5/13.') },
              { text: q('12/13', '12/13'), feedback: q('12/13 là DF/EF = sin E (đối chia huyền).', '12/13 is DF/EF = sin E (opposite over hypotenuse).') },
              { text: q('5/12', '5/12'), feedback: q('5/12 là DE/DF = cot E, chưa chia cho cạnh huyền 13.', '5/12 is DE/DF = cot E, not adjacent over hypotenuse.') },
              { text: q('12/5', '12/5'), feedback: q('12/5 là tan E; nhớ cos luôn nhỏ hơn 1.', '12/5 is tan E; cosine is always less than 1.') }
            ],
            explain: q('Theo Pythagore: EF = √(5² + 12²) = 13 cm. Cạnh kề góc E là DE = 5 → cos E = 5/13.', 'By Pythagoras, EF = 13 cm. Adjacent to E is DE = 5 → cos E = 5/13.')
          },
          {
            id: 'm9tr-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Tính giá trị đúng của biểu thức P = 2 · sin 30° + tan 45°.',
              'Compute the exact value of P = 2 · sin 30° + tan 45°.'),
            options: [
              { text: q('2', '2'), correct: true, feedback: q('Đúng: sin 30° = 1/2 và tan 45° = 1 nên P = 2 · (1/2) + 1 = 2.', 'Right: sin 30° = 1/2 and tan 45° = 1, so P = 2(1/2) + 1 = 2.') },
              { text: q('1', '1'), feedback: q('2 · (1/2) đã bằng 1 rồi, cộng thêm tan 45° = 1 nữa thành 2.', '2 · (1/2) is already 1; adding tan 45° = 1 gives 2.') },
              { text: q('√3 + 1', '√3 + 1'), feedback: q('√3/2 là cos 30°, còn sin 30° = 1/2.', '√3/2 is cos 30°, whereas sin 30° = 1/2.') },
              { text: q('3', '3'), feedback: q('Kiểm tra lại: sin 30° = 1/2 chứ không phải 1.', 'Recheck: sin 30° = 1/2, not 1.') }
            ],
            explain: q('Thay bảng góc đặc biệt: sin 30° = 1/2, tan 45° = 1 ⇒ P = 2 · (1/2) + 1 = 2.', 'Using special values: sin 30° = 1/2, tan 45° = 1 ⇒ P = 1 + 1 = 2.')
          },
          {
            id: 'm9tr-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Minh nói: "Tam giác vuông ABC lớn gấp 3 lần tam giác vuông A′B′C′ (cùng góc nhọn B = B′ = 40°) nên sin B lớn gấp 3 lần sin B′." Minh sai ở đâu?',
              'Minh says: "Right triangle ABC is 3 times larger than A′B′C′ (both have B = B′ = 40°), so sin B is 3 times sin B′." What is Minh’s mistake?'),
            options: [
              { text: q('Cả cạnh đối và cạnh huyền đều tăng 3 lần nên thương của chúng không đổi', 'Both opposite and hypotenuse triple, so their ratio stays unchanged'), correct: true, feedback: q('Đúng: (3a)/(3c) = a/c; tỉ số lượng giác chỉ phụ thuộc số đo góc 40°.', 'Right: (3a)/(3c) = a/c; trig ratios depend only on the 40° angle.') },
              { text: q('sin B chỉ tăng gấp √3 lần', 'sin B only increases by √3'), feedback: q('Tỉ số không tăng thêm chút nào, giữ nguyên bằng sin 40°.', 'The ratio does not increase at all; it stays sin 40°.') },
              { text: q('sin B giảm đi 3 lần', 'sin B decreases by 3 times'), feedback: q('Nhân cả tử và mẫu với 3 thì phân số giữ nguyên giá trị.', 'Multiplying numerator and denominator by 3 leaves the fraction unchanged.') }
            ],
            explain: q('Khi phóng to tam giác k lần, cả cạnh đối và cạnh huyền cùng nhân k nên tỉ số rút gọn k và không đổi.', 'Scaling by k multiplies both opposite and hypotenuse by k, so k cancels and the ratio is unchanged.')
          },
          {
            id: 'm9tr-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu tăng dần góc nhọn α từ 20° lên 70°, giá trị của sin α và cos α thay đổi thế nào?',
              'As an acute angle α increases from 20° to 70°, how do sin α and cos α change?'),
            options: [
              { text: q('sin α tăng dần, còn cos α giảm dần', 'sin α increases, while cos α decreases'), correct: true, feedback: q('Đúng: góc càng lớn thì cạnh đối càng dài (sin tăng) và cạnh kề càng ngắn (cos giảm).', 'Right: as α grows, opposite grows (sin rises) and adjacent shrinks (cos falls).') },
              { text: q('Cả sin α và cos α đều tăng dần', 'Both sin α and cos α increase'), feedback: q('Thử 30° và 60°: cos 30° ≈ 0,866 > cos 60° = 0,5 nên cos giảm.', 'Check 30° vs 60°: cos 30° ≈ 0.866 > cos 60° = 0.5, so cos decreases.') },
              { text: q('sin α giảm dần, còn cos α tăng dần', 'sin α decreases, while cos α increases'), feedback: q('sin 30° = 0,5 < sin 60° ≈ 0,866 nên sin tăng chứ không giảm.', 'sin 30° = 0.5 < sin 60° ≈ 0.866, so sin increases.') }
            ],
            explain: q('Khi α tăng từ 0° đến 90°: sin α và tan α tăng, còn cos α và cot α giảm.', 'From 0° to 90°, sin and tan increase while cos and cot decrease.')
          },
          {
            id: 'm9tr-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectM8(), alt: q('Hai tam giác vuông đồng dạng cùng góc nhọn α.', 'Two similar right triangles sharing acute angle α.') },
            prompt: q('Kiến thức hình học lớp 8 nào đảm bảo rằng mọi tam giác vuông có chung góc nhọn α đều cho đúng một giá trị sin α?',
              'Which Grade 8 geometry fact guarantees every right triangle with acute angle α gives the exact same sin α?'),
            options: [
              { text: q('Trường hợp đồng dạng góc–góc của tam giác vuông (cùng góc 90° và góc α)', 'AA similarity of right triangles (sharing 90° and α)'), correct: true, feedback: q('Đúng: hai tam giác vuông đồng dạng nên các cặp cạnh tương ứng tỉ lệ bằng nhau.', 'Right: similar right triangles have equal corresponding side ratios.') },
              { text: q('Định lí tổng bốn góc của tứ giác bằng 360°', 'Sum of angles in a quadrilateral is 360°'), feedback: q('Định lí tứ giác không giải thích tỉ số cạnh trong tam giác vuông.', 'Quadrilateral angle sums do not explain right-triangle side ratios.') },
              { text: q('Tính chất đường trung bình của tam giác', 'Triangle midsegment theorem'), feedback: q('Đường trung bình chỉ xét riêng tỉ lệ 1/2, còn đồng dạng đúng cho mọi tỉ lệ k.', 'Midsegments only cover ratio 1/2, while AA similarity holds for any scale k.') }
            ],
            explain: q('Mọi tam giác vuông có chung góc nhọn α đều đồng dạng theo trường hợp (g.g), nên tỉ số các cặp cạnh tương ứng luôn không đổi.', 'All right triangles with acute angle α are AA-similar, so corresponding side ratios are constant.')
          }
        ]
      },

      apply: {
        intro: q('Dùng tỉ số lượng giác kiểm tra độ dốc xe lăn chuẩn (< 6°) và tính góc tạo bởi thang dựa tường (ghi rõ mức làm tròn).',
          'Use trig ratios to check wheelchair ramp safety (< 6°) and ladder angles, noting rounding precision.'),
        figure: { svg: picRamp(), alt: q('Tam giác vuông dốc xe lăn đúng tỉ lệ 1:10 với chiều cao 0,5 m và đáy 5 m, tan α = 0,1.', 'Exact 1:10 wheelchair ramp right triangle with 0.5 m rise and 5 m run, tan α = 0.1.') },
        mission: q('Dùng máy tính cầm tay (chế độ DEG) kiểm tra tan 6° ≈ 0,105 và đo thử một bậc dốc quanh nhà em.',
          'Use a calculator in DEG mode to verify tan 6° ≈ 0.105 and check a ramp near your home.'),
        questions: [
          {
            id: 'm9tr-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picRamp(), alt: q('Dốc xe lăn cao 0,5 m và dài đáy ngang 5 m.', 'Wheelchair ramp with 0.5 m rise and 5 m horizontal run.') },
            prompt: q('Quy chuẩn an toàn yêu cầu dốc xe lăn có góc nghiêng α < 6°. Một dốc cao 0,5 m, đáy ngang 5 m có tan α = 0,1. Biết tan 5°43′ ≈ 0,100 (làm tròn đến chữ số thập phân thứ ba), dốc này có đạt chuẩn không?',
              'Safety rules require wheelchair ramp angle α < 6°. A ramp rises 0.5 m over 5 m (tan α = 0.1). Given tan 5°43′ ≈ 0.100 (3 d.p.), does it pass?'),
            options: [
              { text: q('Đạt chuẩn vì α ≈ 5°43′ < 6°', 'Passes because α ≈ 5°43′ < 6°'), correct: true, feedback: q('Đúng: α ≈ 5°43′ nhỏ hơn 6° nên đạt quy chuẩn an toàn.', 'Right: α ≈ 5°43′ is under 6°, so it meets the safety standard.') },
              { text: q('Không đạt vì tan α = 0,1 > 0,06', 'Fails because tan α = 0.1 > 0.06'), feedback: q('Không so sánh trực tiếp tan α với 0,06; phải đổi sang độ: tan 6° ≈ 0,105 > 0,1.', 'Do not compare tan α to 0.06; tan 6° ≈ 0.105 > 0.1.') },
              { text: q('Không đủ dữ kiện vì chưa biết chiều dài mặt dốc', 'Not enough info without the ramp slope length'), feedback: q('Biết cạnh đối (0,5 m) và cạnh kề (5 m) đã đủ tính tan α rồi.', 'Knowing opposite (0.5 m) and adjacent (5 m) already determines tan α.') }
            ],
            explain: q('tan α = 0,5/5 = 0,1 ⇒ α ≈ 5°43′ (làm tròn đến phút) < 6°, nên dốc đạt chuẩn an toàn.', 'tan α = 0.1 ⇒ α ≈ 5°43′ (to nearest minute) < 6°, so the ramp passes.')
          },
          {
            id: 'm9tr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Một chiếc thang dài 4 m tựa vào tường thẳng đứng, chân thang cách chân tường 2 m. Góc tạo bởi thang và mặt đất bằng bao nhiêu độ?',
              'A 4 m ladder leans against a vertical wall with its foot 2 m from the wall. What angle does the ladder make with the ground?'),
            options: [
              { text: q('30°', '30°'), feedback: q('cos 30° = √3/2 ≈ 0,866; ở đây cos α = kề/huyền = 2/4 = 1/2.', 'cos 30° = √3/2; here cos α = 2/4 = 1/2.') },
              { text: q('45°', '45°'), feedback: q('cos 45° = √2/2 ≈ 0,707 ≠ 1/2.', 'cos 45° = √2/2 ≠ 1/2.') },
              { text: q('60°', '60°'), correct: true, feedback: q('Đúng: cos α = 2/4 = 1/2 ⇒ α = 60° (góc đặc biệt, chính xác không cần làm tròn).', 'Right: cos α = 2/4 = 1/2 ⇒ α = 60° (exact special angle).') },
              { text: q('75°', '75°'), feedback: q('cos 75° ≈ 0,259, nhỏ hơn nhiều so với 1/2.', 'cos 75° ≈ 0.259, much less than 1/2.') }
            ],
            explain: q('Cạnh kề = 2 m, cạnh huyền = 4 m ⇒ cos α = 2/4 = 1/2 ⇒ α = 60°.', 'Adjacent = 2 m, hypotenuse = 4 m ⇒ cos α = 1/2 ⇒ α = 60°.')
          },
          {
            id: 'm9tr-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Em hãy nêu nhanh cách phân biệt cạnh đối, cạnh kề và cạnh huyền khi nhìn một tam giác vuông bất kì (kể cả khi tam giác bị xoay nghiêng), rồi viết lại 4 công thức sin, cos, tan, cot.',
              'Explain how to quickly identify opposite, adjacent, and hypotenuse in any rotated right triangle, and list all 4 formulas (sin, cos, tan, cot).'),
            points: [
              q('Cạnh huyền luôn đối diện góc vuông 90° (dài nhất)', 'Hypotenuse is always opposite the 90° angle (longest side)'),
              q('Cạnh đối nhìn sang góc nhọn α; cạnh kề chạm vào α (khác cạnh huyền)', 'Opposite faces acute angle α; adjacent touches α (not hypotenuse)'),
              q('Viết đúng 4 tỉ số: sin = đối/huyền, cos = kề/huyền, tan = đối/kề, cot = kề/đối', 'States all 4 ratios: sin = opp/hyp, cos = adj/hyp, tan = opp/adj, cot = adj/opp')
            ],
            model: q('Bước 1: Tìm góc vuông 90° → cạnh đối diện nó là cạnh huyền. Bước 2: Đứng ở góc nhọn α → cạnh đối diện là cạnh đối, cạnh góc vuông còn lại chạm vào α là cạnh kề. Khi đó: sin α = đối/huyền, cos α = kề/huyền, tan α = đối/kề, cot α = kề/đối.',
              'Step 1: Find 90° → the side across from it is the hypotenuse. Step 2: From acute angle α → across is opposite, the remaining leg touching α is adjacent. Then sin = opp/hyp, cos = adj/hyp, tan = opp/adj, cot = adj/opp.'),
            explain: q('Luôn xác định cạnh huyền trước (đối diện góc vuông) sẽ tránh tuyệt đối nhầm cạnh huyền với cạnh đối hay cạnh kề.', 'Finding the hypotenuse first (opposite 90°) prevents ever confusing it with opposite or adjacent.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-def', front: q('Nêu định nghĩa sin, cos, tan, cot của góc nhọn α trong tam giác vuông.', 'Define sin, cos, tan, and cot of an acute angle α.'), back: q('sin α = đối/huyền; cos α = kề/huyền; tan α = đối/kề; cot α = kề/đối = 1/tan α.', 'sin = opp/hyp; cos = adj/hyp; tan = opp/adj; cot = adj/opp = 1/tan.'), figure: { svg: picMap(), alt: q('Bảng 4 tỉ số lượng giác.', 'Table of 4 trig ratios.') } },
          { id: 'r-bounds', front: q('Vì sao với mọi góc nhọn α ta luôn có 0 < sin α < 1 và 0 < cos α < 1?', 'Why are sin α and cos α always between 0 and 1 for acute α?'), back: q('Vì mọi cạnh đều dương và cạnh góc vuông luôn ngắn hơn cạnh huyền.', 'Because side lengths are positive and each leg is strictly shorter than the hypotenuse.'), figure: { svg: picTri345(), alt: q('Tam giác vuông 3-4-5.', '3-4-5 right triangle.') } },
          { id: 'r-30', front: q('Giá trị sin, cos, tan, cot của góc 30° là bao nhiêu?', 'What are sin, cos, tan, and cot of 30°?'), back: q('sin 30° = 1/2; cos 30° = √3/2; tan 30° = √3/3; cot 30° = √3.', 'sin 30° = 1/2; cos 30° = √3/2; tan 30° = √3/3; cot 30° = √3.'), figure: { svg: picSpecial30(), alt: q('Tam giác vuông 30°-60°-90°.', '30-60-90 right triangle.') } },
          { id: 'r-45', front: q('Giá trị sin, cos, tan, cot của góc 45° là bao nhiêu?', 'What are sin, cos, tan, and cot of 45°?'), back: q('sin 45° = cos 45° = √2/2; tan 45° = cot 45° = 1.', 'sin 45° = cos 45° = √2/2; tan 45° = cot 45° = 1.'), figure: { svg: picSpecial30(), alt: q('Góc đặc biệt.', 'Special angles.') } },
          { id: 'r-comp', front: q('Liên hệ giữa tỉ số lượng giác của hai góc phụ nhau α + β = 90°?', 'How do trig ratios of complementary angles α + β = 90° relate?'), back: q('sin α = cos β, cos α = sin β, tan α = cot β, cot α = tan β.', 'sin α = cos β, cos α = sin β, tan α = cot β, cot α = tan β.'), figure: { svg: picComplementary(), alt: q('Công thức hai góc phụ nhau.', 'Complementary angles identities.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
