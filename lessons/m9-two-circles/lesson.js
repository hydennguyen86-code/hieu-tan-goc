/* m9-two-circles — Vị trí tương đối của hai đường tròn
 * (Toán 9 tập một, Chương V Bài 17, Kết nối tri thức; trang 104–108; manifest ghi Bài 18).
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
  function r2(v) { return Math.round(v * 100) / 100; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.92));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.08)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. HOOK figure (distinct from all why figures): two meshing gears */
  function picHook() {
    var s = T(180, 24, 'Hai bánh răng ăn khớp ngoài tại A', 'Two gears meshing externally at A', { size: 16, weight: 800 });
    s += '<circle cx="122" cy="116" r="52" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="10 5"/>';
    s += '<circle cx="216" cy="116" r="42" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="9 5"/>';
    s += '<line x1="122" y1="116" x2="216" y2="116" stroke="' + INK + '" stroke-width="2.4"/>';
    s += '<circle cx="122" cy="116" r="4.5" fill="' + BLUE + '"/>';
    s += '<circle cx="216" cy="116" r="4.5" fill="' + ORANGE + '"/>';
    s += '<circle cx="174" cy="116" r="5.5" fill="' + GREEN + '"/>';
    s += '<text x="112" y="106" text-anchor="end" font-size="16" font-weight="800" fill="' + BLUE + '">O</text>';
    s += '<text x="226" y="106" text-anchor="start" font-size="16" font-weight="800" fill="' + ORANGE + '">O′</text>';
    s += '<text x="174" y="138" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">A</text>';
    s += T(180, 188, 'Khoảng cách trục OO′ = ?', 'Shaft distance OO′ = ?', { size: 15, fill: INK });
    return svgWrap(360, 214, s);
  }

  /* Why step 1: 3 outer cases (outside, ext tangent, intersecting) */
  function picOuterCases() {
    var s = T(180, 24, 'Ngoài nhau, tiếp xúc ngoài và cắt nhau', 'Outside, ext. tangent, intersecting', { size: 16, weight: 800 });
    /* Outside */
    s += '<circle cx="38" cy="102" r="24" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<circle cx="92" cy="102" r="16" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += '<text x="64" y="150" text-anchor="middle" font-size="15" font-weight="800" fill="' + RED + '">d &gt; R + r</text>';
    s += T(64, 170, 'Ngoài (0)', 'Outside (0)', { size: 15, fill: INK });
    /* Ext tangent */
    s += '<circle cx="154" cy="102" r="24" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<circle cx="194" cy="102" r="16" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += '<circle cx="178" cy="102" r="4" fill="' + ORANGE + '"/>';
    s += '<text x="178" y="150" text-anchor="middle" font-size="15" font-weight="800" fill="' + ORANGE + '">d = R + r</text>';
    s += T(178, 170, 'TX ngoài (1)', 'Ext. tan (1)', { size: 15, fill: INK });
    /* Intersecting */
    s += '<circle cx="276" cy="102" r="24" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<circle cx="302" cy="102" r="16" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += '<text x="294" y="150" text-anchor="middle" font-size="15" font-weight="800" fill="' + GREEN + '">R−r&lt;d&lt;R+r</text>';
    s += T(294, 170, 'Cắt (2)', 'Cut (2)', { size: 15, fill: INK });
    return svgWrap(360, 206, s);
  }

  /* Why step 2: 2 inner cases (int tangent, containing/concentric) */
  function picInnerCases() {
    var s = T(180, 24, 'Tiếp xúc trong và đựng nhau (R > r)', 'Internal tangency & containment', { size: 16, weight: 800 });
    /* Internal tangent */
    s += '<circle cx="94" cy="104" r="38" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.4"/>';
    s += '<circle cx="112" cy="104" r="20" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.4"/>';
    s += '<circle cx="132" cy="104" r="4.5" fill="' + ORANGE + '"/>';
    s += '<circle cx="94" cy="104" r="3.5" fill="' + BLUE + '"/><circle cx="112" cy="104" r="3.5" fill="' + ORANGE + '"/>';
    s += '<text x="94" y="164" text-anchor="middle" font-size="15" font-weight="800" fill="' + ORANGE + '">d = R − r</text>';
    s += T(94, 184, 'TX trong (1)', 'Int. tan (1)', { size: 15, fill: INK });
    /* Containing */
    s += '<circle cx="266" cy="104" r="38" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.4"/>';
    s += '<circle cx="272" cy="104" r="18" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.4"/>';
    s += '<circle cx="266" cy="104" r="3.5" fill="' + BLUE + '"/><circle cx="272" cy="104" r="3.5" fill="' + RED + '"/>';
    s += '<text x="266" y="164" text-anchor="middle" font-size="15" font-weight="800" fill="' + RED + '">d &lt; R − r</text>';
    s += T(266, 184, 'Đựng nhau (0)', 'Inside (0)', { size: 15, fill: INK });
    return svgWrap(360, 220, s);
  }

  /* Why step 3: Number line of d with thresholds R-r and R+r */
  function picNumberLine() {
    var s = T(180, 24, 'Trục số phân loại nhanh theo d = OO′', 'Number line classification by d', { size: 16, weight: 800 });
    s += '<line x1="22" y1="112" x2="338" y2="112" stroke="' + INK + '" stroke-width="2.8"/>';
    s += '<circle cx="28" cy="112" r="4.5" fill="' + INK + '"/>';
    s += '<circle cx="118" cy="112" r="6" fill="' + ORANGE + '"/>';
    s += '<circle cx="242" cy="112" r="6" fill="' + ORANGE + '"/>';
    s += '<text x="28" y="136" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">0</text>';
    s += '<text x="118" y="136" text-anchor="middle" font-size="15" font-weight="800" fill="' + ORANGE + '">R − r</text>';
    s += '<text x="242" y="136" text-anchor="middle" font-size="15" font-weight="800" fill="' + ORANGE + '">R + r</text>';
    s += '<text x="332" y="136" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">d</text>';
    s += T(72, 76, 'Đựng (0)', 'Inside', { size: 15, fill: RED });
    s += T(180, 76, 'Cắt nhau (2)', 'Intersect', { size: 15, fill: GREEN });
    s += T(292, 76, 'Ngoài (0)', 'Outside', { size: 15, fill: RED });
    s += T(180, 166, 'Hai mốc cam là tiếp xúc (1 điểm)', 'Orange dots = tangent (1 pt)', { size: 15, fill: ORANGE });
    return svgWrap(360, 200, s);
  }

  /* Practice connect figure: internal tangency R=8, r=3 */
  function picConnectIntTan() {
    var s = T(180, 24, 'Tiếp xúc trong tại A (R = 8, r = 3)', 'Internally tangent at A (R = 8, r = 3)', { size: 16, weight: 800 });
    s += '<circle cx="148" cy="118" r="56" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.6"/>';
    s += '<circle cx="172" cy="118" r="32" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.6"/>';
    s += '<line x1="148" y1="118" x2="204" y2="118" stroke="' + INK + '" stroke-width="2.2"/>';
    s += '<circle cx="148" cy="118" r="4.5" fill="' + BLUE + '"/>';
    s += '<circle cx="172" cy="118" r="4.5" fill="' + ORANGE + '"/>';
    s += '<circle cx="204" cy="118" r="5" fill="' + GREEN + '"/>';
    s += '<text x="134" y="122" text-anchor="end" font-size="16" font-weight="800" fill="' + BLUE + '">O</text>';
    s += '<text x="172" y="106" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">O′</text>';
    s += '<text x="216" y="122" text-anchor="start" font-size="16" font-weight="800" fill="' + GREEN + '">A</text>';
    s += T(180, 194, 'O, O′, A thẳng hàng ⇒ OO′ = ?', 'O, O′, A collinear ⇒ OO′ = ?', { size: 15, fill: INK });
    return svgWrap(360, 224, s);
  }

  /* Apply figure: two Wi-Fi coverage circles overlapping */
  function picWifiOverlap() {
    var s = T(180, 24, 'Hai trạm Wi-Fi cách nhau 25 m', 'Two Wi-Fi zones 25 m apart', { size: 16, weight: 800 });
    s += '<circle cx="122" cy="116" r="56" fill="rgba(37,99,235,0.12)" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<circle cx="222" cy="116" r="40" fill="rgba(234,88,12,0.12)" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += '<line x1="122" y1="116" x2="222" y2="116" stroke="' + INK + '" stroke-width="2.2" stroke-dasharray="5 3"/>';
    s += '<circle cx="122" cy="116" r="4.5" fill="' + BLUE + '"/>';
    s += '<circle cx="222" cy="116" r="4.5" fill="' + ORANGE + '"/>';
    s += '<text x="110" y="112" text-anchor="end" font-size="15" font-weight="800" fill="' + BLUE + '">18 m</text>';
    s += '<text x="234" y="112" text-anchor="start" font-size="15" font-weight="800" fill="' + ORANGE + '">12 m</text>';
    s += '<text x="172" y="138" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">d = 25 m</text>';
    return svgWrap(360, 186, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('2 điểm', '2 points'), n: q('R − r < d < R + r (cắt nhau)', 'R − r < d < R + r (intersect)'), c: GREEN },
      { t: q('1 điểm', '1 point'), n: q('d = R + r (ngoài) | d = R − r (trong)', 'd = R + r (ext) | d = R − r (int)'), c: ORANGE },
      { t: q('0 điểm', '0 points'), n: q('d > R + r (ngoài) | d < R − r (đựng)', 'd > R + r (out) | d < R − r (in)'), c: RED }
    ];
    var s = T(180, 24, 'Sơ đồ 5 vị trí hai đường tròn', 'Two-circle positions overview', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 60 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(64, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(232, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 250, s);
  }

  KL.registerLesson({
    id: 'm9-two-circles',
    version: 1,
    minutes: 30,
    summary: q(
      'So sánh khoảng cách hai tâm d = OO′ với R + r và R − r để phân biệt đủ năm vị trí tương đối của hai đường tròn.',
      'Compare center distance d = OO′ with R + r and R − r to classify all five positions of two circles.'
    ),

    terms: [
      { vi: 'tiếp xúc ngoài', en: 'externally tangent', note: q('hai đường tròn có 1 điểm chung nằm giữa hai tâm: d = R + r', 'circles share 1 point between centers: d = R + r') },
      { vi: 'tiếp xúc trong', en: 'internally tangent', note: q('đường tròn nhỏ nằm trong và chạm đường tròn lớn tại 1 điểm: d = R − r > 0', 'smaller circle touches inside the larger at 1 point: d = R − r > 0') },
      { vi: 'đựng nhau', en: 'one circle inside another', note: q('đường tròn nhỏ nằm hoàn toàn trong đường tròn lớn, 0 điểm chung: d < R − r', 'smaller circle lies strictly inside the larger, 0 shared points: d < R − r') },
      { vi: 'hai đường tròn đồng tâm', en: 'concentric circles', note: q('trường hợp đặc biệt của đựng nhau khi d = 0 và R ≠ r', 'special case of containment when d = 0 and R ≠ r') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Vị trí của hai đường tròn', en: 'Two circles' }, url: 'https://www.youtube.com/watch?v=VWRIqVg5XHA' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Cắt nhau, tiếp xúc, đựng nhau', en: 'Intersecting, tangent, nested' }, url: 'https://www.youtube.com/watch?v=ekYcVmzz8Lc' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 17 Chương V', en: 'Lesson 17, Chapter V' }, url: 'https://www.youtube.com/watch?v=XOaoEWs2PfQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Relative positions of two circles (tiếng Anh)', 'Relative positions of two circles (English)'), url: search('relative positions of two circles tangent intersecting concentric') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Internally and externally tangent circles (tiếng Anh)', 'Internally and externally tangent circles (English)'), url: search('internally and externally tangent circles distance between centers') }
    ],

    steps: {
      hook: {
        scenario: q('Trong hộp số xe máy, hai bánh răng tròn bán kính vòng chia R và r cần ăn khớp ngoài mượt mà tại đúng một điểm A thẳng hàng với hai tâm O, O′.',
          'In a gearbox, two circular gears of pitch radii R and r must mesh externally at one point A collinear with centers O and O′.'),
        figure: { svg: picHook(), alt: q('Hai bánh răng tròn tâm O và O′ tiếp xúc ngoài tại điểm A thẳng hàng với hai tâm.', 'Two gears centered at O and O′ touching externally at point A on line OO′.') },
        text: q('Khoảng cách giữa hai trục bánh răng OO′ phải thiết kế bằng công thức nào?', 'What formula gives the exact shaft distance OO′?'),
        prompt: q('Để hai bánh răng ăn khớp ngoài tại A, khoảng cách OO′ bằng:', 'For two gears to mesh externally at A, shaft distance OO′ equals:'),
        options: [
          { text: q('Hiệu hai bán kính R − r', 'The difference of radii R − r') },
          { text: q('Tổng hai bán kính R + r', 'The sum of radii R + r') },
          { text: q('Lớn hơn tổng R + r', 'Greater than R + r') }
        ],
        answer: 1,
        reveal: q('Vì tiếp điểm A nằm giữa O và O′ nên OO′ = OA + O′A = R + r — đó chính là điều kiện tiếp xúc ngoài!',
          'Because contact point A lies between O and O′, OO′ = OA + O′A = R + r — the external tangency condition!')
      },

      explore: {
        intro: q('Kéo thanh trượt để thay đổi khoảng cách hai tâm d = OO′ cùng hai bán kính R, r, rồi đối chiếu với hai mốc R − r và R + r.',
          'Drag the sliders to vary center distance d = OO′ and radii R, r, comparing d with thresholds R − r and R + r.'),
        widget: 'm9-two-circles/drag-center',
        tasks: [
          { id: 'hit-ext', auto: true, text: q('Đặt d = R + r để hai đường tròn tiếp xúc ngoài tại 1 điểm.', 'Set d = R + r for external tangency at 1 point.') },
          { id: 'hit-int', auto: true, text: q('Đặt d = R − r (với R > r) để thấy tiếp xúc trong tại 1 điểm.', 'Set d = R − r (with R > r) to see internal tangency at 1 point.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('So sánh d = OO′ với hai mốc R − r và R + r', 'Comparing d = OO′ with R − r and R + r'),
            items: [
              {
                svg: picOuterCases(),
                alt: q('Ba trường hợp phía ngoài: d > R + r ở ngoài nhau, d = R + r tiếp xúc ngoài, R − r < d < R + r cắt nhau.', 'Three cases: d > R + r disjoint, d = R + r externally tangent, R − r < d < R + r intersecting.'),
                text: q('Ngoài: d > R+r; tiếp xúc ngoài: d = R+r; cắt: R−r < d < R+r.', 'With R ≥ r: d > R + r outside; d = R + r ext. tangent; R − r < d < R + r intersect at 2 points.')
              },
              {
                svg: picInnerCases(),
                alt: q('Hai trường hợp bên trong: d = R − r tiếp xúc trong 1 điểm, d < R − r đựng nhau 0 điểm.', 'Two inner cases: d = R − r internally tangent (1 point), d < R − r containing (0 points).'),
                text: q('Tiếp xúc trong: d = R−r (1 điểm); đựng nhau: d < R−r (0 điểm).', 'When d = R − r > 0: internally tangent (1 pt); when d < R − r: containing (0 pts; d = 0 concentric).')
              },
              {
                svg: picNumberLine(),
                alt: q('Trục số của d chia thành 3 khoảng Đựng, Cắt nhau, Ngoài bởi hai mốc R − r và R + r.', 'Number line for d split into Inside, Intersect, and Outside by R − r and R + r.'),
                text: q('Đặt d lên trục số với hai mốc R−r và R+r để phân loại cả năm vị trí.', 'Placing d on the number line against R − r and R + r classifies all five cases at once.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Đừng chỉ so d với R + r mà quên kiểm tra R − r! Cũng đừng nhầm tiếp xúc trong (1 điểm chung) với đựng nhau (0 điểm chung), hay nghĩ "không cắt nhau" là "không giao nhau".',
              'Never check only R + r and forget R − r! Do not confuse internal tangency (1 point) with containment (0 points), or assume "not intersecting" excludes tangency.')
          },
          {
            type: 'check',
            question: {
              id: 'm9tc-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Cho (O; 7 cm) và (O′; 3 cm) có khoảng cách hai tâm OO′ = 4 cm. Vị trí tương đối của chúng là gì?',
                'Circles (O; 7 cm) and (O′; 3 cm) have OO′ = 4 cm. What is their relative position?'),
              options: [
                { text: q('Tiếp xúc trong tại một điểm', 'Internally tangent at one point'), correct: true, feedback: q('Đúng: R − r = 7 − 3 = 4 cm = d nên hai đường tròn tiếp xúc trong.', 'Right: R − r = 7 − 3 = 4 cm = d means internally tangent.') },
                { text: q('Đựng nhau và không giao nhau', 'One inside another with no intersection'), feedback: q('Đựng nhau cần d < R − r = 4 cm; ở đây d bằng đúng 4 cm.', 'Containment requires d < R − r = 4 cm; here d equals 4 cm.') },
                { text: q('Cắt nhau tại hai điểm', 'Intersecting at two points'), feedback: q('Cắt nhau cần 4 < d < 10; ở đây d = 4 cm.', 'Intersection requires 4 < d < 10; here d = 4 cm.') }
              ],
              explain: q('Vì R − r = 7 − 3 = 4 cm = OO′ nên hai đường tròn tiếp xúc trong.', 'Since R − r = 4 cm = OO′, the circles are internally tangent.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9tc-w2',
              type: 'mcq',
              kind: 'compute',
              prompt: q('Hai đường tròn (O; 6 cm) và (O′; 2 cm) có OO′ = 3 cm. Chúng có bao nhiêu điểm chung?',
                'Circles (O; 6 cm) and (O′; 2 cm) have OO′ = 3 cm. How many common points do they share?'),
              options: [
                { text: q('0 điểm chung (đựng nhau)', '0 common points (containing)'), correct: true, feedback: q('Đúng: R − r = 4 cm và d = 3 < 4 nên đường tròn lớn đựng đường tròn nhỏ.', 'Right: R − r = 4 cm and d = 3 < 4, so one contains the other.') },
                { text: q('1 điểm chung (tiếp xúc trong)', '1 common point (internally tangent)'), feedback: q('Tiếp xúc trong cần d = R − r = 4 cm, không phải 3 cm.', 'Internal tangency requires d = 4 cm, not 3 cm.') },
                { text: q('2 điểm chung (cắt nhau)', '2 common points (intersecting)'), feedback: q('Cắt nhau cần 4 < d < 8; ở đây d = 3 < 4.', 'Intersection requires 4 < d < 8; here d = 3 < 4.') }
              ],
              explain: q('Vì d = 3 cm < R − r = 4 cm nên hai đường tròn đựng nhau, có 0 điểm chung.', 'Since d = 3 < R − r = 4, one contains the other with 0 common points.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ 5 vị trí hai đường tròn theo số điểm chung 2, 1, 0.', 'Summary map of two-circle positions by 2, 1, or 0 common points.') },
        keyPoints: [
          { svg: picOuterCases(), alt: q('Cắt nhau, tiếp xúc ngoài, ngoài nhau.', 'Intersecting, ext. tangent, outside.'), text: q('R−r < d < R+r: cắt nhau tại 2 điểm.', 'R − r < d < R + r: intersect at 2 points.') },
          { svg: picInnerCases(), alt: q('Tiếp xúc trong và đựng nhau.', 'Internal tangent and containing.'), text: q('d = R+r tiếp xúc ngoài; d = R−r tiếp xúc trong.', 'd = R + r ext. tangent; d = R − r int. tangent.') },
          { svg: picNumberLine(), alt: q('Trục số của d.', 'Number line of d.'), text: q('d > R+r ở ngoài nhau; d < R−r đựng nhau.', 'd > R + r outside; d < R − r containing.') }
        ],
        links: [
          { lesson: 'm9-line-circle', note: q('Cùng tư duy so sánh khoảng cách d với các mốc bán kính như ở bài Đường thẳng và đường tròn.', 'Same distance-comparison strategy as in the Line & Circle lesson.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9tc-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho (O; 8 cm) và (O′; 5 cm) với OO′ = 10 cm. Xác định vị trí tương đối của hai đường tròn.',
              'Given (O; 8 cm) and (O′; 5 cm) with OO′ = 10 cm, find their relative position.'),
            options: [
              { text: q('Cắt nhau tại 2 điểm', 'Intersecting at 2 points'), correct: true, feedback: q('Đúng: R − r = 3 cm, R + r = 13 cm và 3 < 10 < 13 nên chúng cắt nhau.', 'Right: R − r = 3, R + r = 13, and 3 < 10 < 13 means intersecting.') },
              { text: q('Ở ngoài nhau', 'Externally disjoint'), feedback: q('Ở ngoài nhau cần d > 13 cm; ở đây d = 10 cm.', 'Outside requires d > 13 cm; here d = 10 cm.') },
              { text: q('Tiếp xúc ngoài', 'Externally tangent'), feedback: q('Tiếp xúc ngoài cần d = 13 cm.', 'External tangency requires d = 13 cm.') },
              { text: q('Đựng nhau', 'One inside another'), feedback: q('Đựng nhau cần d < 3 cm.', 'Containment requires d < 3 cm.') }
            ],
            explain: q('Ta có R − r = 3 cm < d = 10 cm < R + r = 13 cm nên hai đường tròn cắt nhau tại 2 điểm.', 'Since 3 < 10 < 13, the two circles intersect at 2 points.')
          },
          {
            id: 'm9tc-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectIntTan(), alt: q('Hai đường tròn (O; 8) và (O′; 3) tiếp xúc trong tại A, ba điểm O, O′, A thẳng hàng.', 'Circles (O; 8) and (O′; 3) internally tangent at A with O, O′, A collinear.') },
            prompt: q('Hai đường tròn (O; 8 cm) và (O′; 3 cm) tiếp xúc trong tại A như hình bên. Tính khoảng cách giữa hai tâm OO′.',
              'Circles (O; 8 cm) and (O′; 3 cm) are internally tangent at A as shown. Find center distance OO′.'),
            options: [
              { text: q('5 cm', '5 cm'), correct: true, feedback: q('Đúng: O, O′, A thẳng hàng nên OO′ = OA − O′A = 8 − 3 = 5 cm.', 'Right: O, O′, A are collinear, so OO′ = 8 − 3 = 5 cm.') },
              { text: q('11 cm', '11 cm'), feedback: q('11 cm = 8 + 3 là khoảng cách khi tiếp xúc ngoài, không phải tiếp xúc trong.', '11 cm = 8 + 3 is for external tangency, not internal.') },
              { text: q('3 cm', '3 cm'), feedback: q('3 cm là bán kính O′A, còn OO′ = R − r = 5 cm.', '3 cm is radius O′A; OO′ = R − r = 5 cm.') }
            ],
            explain: q('Khi tiếp xúc trong, tiếp điểm A thẳng hàng với O, O′ và OO′ = R − r = 8 − 3 = 5 cm.', 'For internal tangency, OO′ = R − r = 8 − 3 = 5 cm.')
          },
          {
            id: 'm9tc-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Cho (O; 9 cm), (O′; 4 cm) và OO′ = 3 cm. Lan tính R + r = 13 cm, thấy 3 < 13 nên kết luận hai đường tròn cắt nhau. Lan sai ở đâu?',
              'Given (O; 9 cm), (O′; 4 cm), OO′ = 3 cm, Lan sees 3 < 9 + 4 and concludes they intersect. What is Lan’s error?'),
            options: [
              { text: q('Lan quên kiểm tra R − r = 5 cm; vì 3 < 5 nên chúng đựng nhau chứ không cắt nhau', 'Lan forgot to check R − r = 5 cm; since 3 < 5, one contains the other'), correct: true, feedback: q('Đúng: điều kiện cắt nhau phải đủ cả hai vế R − r < d < R + r.', 'Right: intersection requires both bounds R − r < d < R + r.') },
              { text: q('Lan cộng sai tổng hai bán kính 9 + 4', 'Lan miscalculated 9 + 4'), feedback: q('9 + 4 = 13 đúng rồi; lỗi là bỏ sót mốc hiệu R − r = 5.', '9 + 4 = 13 is fine; the mistake is ignoring R − r = 5.') },
              { text: q('Hai đường tròn này tiếp xúc trong tại một điểm', 'These circles are internally tangent'), feedback: q('Tiếp xúc trong cần d = 5 cm; ở đây d = 3 cm < 5 cm nên là đựng nhau.', 'Internal tangency requires d = 5 cm; here d = 3 cm < 5 cm.') }
            ],
            explain: q('Vì d = 3 cm < R − r = 5 cm nên hai đường tròn đựng nhau (0 điểm chung), không cắt nhau.', 'Since d = 3 < R − r = 5, one contains the other (0 points), not intersecting.')
          },
          {
            id: 'm9tc-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Hai đường tròn (O; 6 cm) và (O′; 4 cm) đang tiếp xúc ngoài. Nếu kéo hai tâm xa nhau thêm 2 cm nữa, chúng sẽ ở vị trí nào?',
              'Circles (O; 6 cm) and (O′; 4 cm) are externally tangent. If we move their centers 2 cm farther apart, what is their new position?'),
            options: [
              { text: q('Ở ngoài nhau và không có điểm chung', 'Externally disjoint with no common points'), correct: true, feedback: q('Đúng: ban đầu d = 10 cm, tăng thêm 2 cm thành d = 12 cm > R + r nên ở ngoài nhau.', 'Right: d increases from 10 cm to 12 cm > R + r, becoming disjoint.') },
              { text: q('Cắt nhau tại hai điểm', 'Intersecting at two points'), feedback: q('Kéo hai tâm ra xa làm d lớn hơn R + r, không nhỏ đi.', 'Pulling centers farther makes d > R + r, not smaller.') },
              { text: q('Tiếp xúc trong', 'Internally tangent'), feedback: q('Tiếp xúc trong cần d = 2 cm, tức đẩy lại rất gần chứ không kéo xa.', 'Internal tangency requires d = 2 cm, much closer.') }
            ],
            explain: q('Ban đầu d = 6 + 4 = 10 cm; tăng 2 cm thành d = 12 cm > 10 cm ⇒ hai đường tròn ở ngoài nhau.', 'd changes from 10 cm to 12 cm > R + r, so they become externally disjoint.')
          },
          {
            id: 'm9tc-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Hai đường tròn (O; R) và (O′; 3 cm) tiếp xúc ngoài, biết OO′ = 11 cm. Tính bán kính R.',
              'Circles (O; R) and (O′; 3 cm) are externally tangent with OO′ = 11 cm. Find radius R.'),
            options: [
              { text: q('8 cm', '8 cm'), correct: true, feedback: q('Đúng: tiếp xúc ngoài nên R + 3 = 11 ⇒ R = 8 cm.', 'Right: external tangency gives R + 3 = 11, so R = 8 cm.') },
              { text: q('14 cm', '14 cm'), feedback: q('Nếu R = 14 cm thì R + r = 17 ≠ 11; 14 cm chỉ đúng nếu tiếp xúc trong.', 'R = 14 cm gives R + r = 17 ≠ 11.') },
              { text: q('7 cm', '7 cm'), feedback: q('7 + 3 = 10 ≠ 11; hãy tính 11 − 3 = 8 cm.', '7 + 3 = 10 ≠ 11; compute 11 − 3 = 8 cm.') }
            ],
            explain: q('Tiếp xúc ngoài cho R + r = OO′ ⇒ R = 11 − 3 = 8 cm.', 'External tangency gives R + r = OO′, so R = 11 − 3 = 8 cm.')
          },
          {
            id: 'm9tc-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Khi nào hai đường tròn có bán kính khác nhau (R > r) được gọi là hai đường tròn đồng tâm?',
              'When are two circles of different radii (R > r) called concentric?'),
            options: [
              { text: q('Khi khoảng cách hai tâm d = 0', 'When center distance d = 0'), correct: true, feedback: q('Đúng: hai tâm trùng nhau (O ≡ O′) nên d = 0 và bán kính khác nhau.', 'Right: both centers coincide (d = 0) with different radii.') },
              { text: q('Khi khoảng cách hai tâm d = R − r', 'When center distance d = R − r'), feedback: q('d = R − r > 0 là tiếp xúc trong, hai tâm không trùng nhau.', 'd = R − r > 0 is internal tangency, not concentric.') },
              { text: q('Khi khoảng cách hai tâm d = R + r', 'When center distance d = R + r'), feedback: q('d = R + r là tiếp xúc ngoài.', 'd = R + r is external tangency.') }
            ],
            explain: q('Hai đường tròn đồng tâm có cùng tâm O ≡ O′ (d = 0) và R ≠ r; là trường hợp đặc biệt của đựng nhau.', 'Concentric circles share the same center (d = 0) with R ≠ r.')
          }
        ]
      },

      apply: {
        intro: q('Dùng hai mốc R − r và R + r để kiểm tra vùng phủ sóng Wi-Fi và thiết kế khoảng cách trục bánh răng.',
          'Use thresholds R − r and R + r to check Wi-Fi overlap and design gear shaft spacing.'),
        figure: { svg: picWifiOverlap(), alt: q('Hai vùng phủ sóng Wi-Fi bán kính 18 m và 12 m đặt cách nhau 25 m, cắt nhau tại 2 điểm.', 'Two Wi-Fi coverage circles of radii 18 m and 12 m placed 25 m apart, intersecting at 2 points.') },
        mission: q('Dùng com-pa vẽ hai đường tròn bán kính 4 cm và 2,5 cm với 3 khoảng cách tâm d = 1 cm, d = 5 cm, d = 6,5 cm để tự kiểm chứng số điểm chung.',
          'Use a compass to draw circles of radii 4 cm and 2.5 cm with center distances 1 cm, 5 cm, and 6.5 cm to verify intersection counts.'),
        questions: [
          {
            id: 'm9tc-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picWifiOverlap(), alt: q('Hai trạm Wi-Fi bán kính 18 m và 12 m cách nhau 25 m.', 'Two Wi-Fi towers of radii 18 m and 12 m placed 25 m apart.') },
            prompt: q('Hai trạm Wi-Fi đặt cách nhau 25 m có bán kính phủ sóng lần lượt 18 m và 12 m. Hai vùng phủ sóng có chồng lấn lên nhau không?',
              'Two Wi-Fi routers 25 m apart have coverage radii 18 m and 12 m. Do their coverage zones overlap?'),
            options: [
              { text: q('Có, hai đường biên cắt nhau tại hai điểm tạo vùng phủ chung', 'Yes, their boundaries intersect at two points forming an overlap'), correct: true, feedback: q('Đúng: R − r = 6 m < 25 m < R + r = 30 m nên hai đường tròn cắt nhau.', 'Right: 6 m < 25 m < 30 m means the circles intersect and overlap.') },
              { text: q('Không, hai vùng phủ tách rời hoàn toàn', 'No, the two zones are completely separate'), feedback: q('Chỉ tách rời khi d > 18 + 12 = 30 m; ở đây d = 25 m.', 'They separate only when d > 30 m; here d = 25 m.') },
              { text: q('Vùng nhỏ nằm trọn trong vùng lớn', 'The smaller zone lies inside the larger'), feedback: q('Chỉ nằm trọn bên trong khi d < 18 − 12 = 6 m.', 'Containment requires d < 6 m.') }
            ],
            explain: q('Ta có R − r = 6 m và R + r = 30 m. Vì 6 < 25 < 30 nên hai đường tròn cắt nhau, tạo vùng chồng lấn.', 'Since R − r = 6 m < 25 m < 30 m = R + r, the circles intersect and overlap.')
          },
          {
            id: 'm9tc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Hai đường tròn (O; 5 cm) và (O′; 2 cm) có bao nhiêu giá trị nguyên dương của d = OO′ để chúng cắt nhau?',
              'For circles (O; 5 cm) and (O′; 2 cm), how many positive integer values of d = OO′ make them intersect?'),
            options: [
              { text: q('3 giá trị (d ∈ {4; 5; 6})', '3 values (d ∈ {4, 5, 6})'), correct: true, feedback: q('Đúng: 5 − 2 < d < 5 + 2 ⇒ 3 < d < 7 nên có 3 số nguyên là 4, 5, 6.', 'Right: 3 < d < 7 gives 3 integers: 4, 5, and 6.') },
              { text: q('5 giá trị (d ∈ {3; 4; 5; 6; 7})', '5 values (d ∈ {3, 4, 5, 6, 7})'), feedback: q('Tại d = 3 (tiếp xúc trong) và d = 7 (tiếp xúc ngoài), chúng chỉ có 1 điểm chung.', 'At d = 3 and d = 7, the circles are tangent, not intersecting.') },
              { text: q('6 giá trị (d từ 1 đến 6)', '6 values (1 through 6)'), feedback: q('Khi d = 1 hoặc d = 2 thì d < 3 nên hai đường tròn đựng nhau.', 'For d = 1 or 2, d < 3 so one contains the other.') }
            ],
            explain: q('Điều kiện cắt nhau là R − r < d < R + r ⇔ 3 < d < 7 ⇒ d ∈ {4; 5; 6} (3 giá trị).', 'Intersection needs 3 < d < 7, giving 3 integer values: 4, 5, 6.')
          },
          {
            id: 'm9tc-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Giải thích ngắn gọn vì sao chỉ biết d < R + r là chưa đủ để kết luận hai đường tròn cắt nhau.',
              'Briefly explain why knowing d < R + r alone is not enough to conclude two circles intersect.'),
            points: [
              q('Nếu d = R − r (với R > r) thì hai đường tròn chỉ tiếp xúc trong (1 điểm chung)', 'If d = R − r (R > r), they are internally tangent (1 point)'),
              q('Nếu d < R − r thì đường tròn lớn đựng đường tròn nhỏ (0 điểm chung)', 'If d < R − r, one circle contains the other (0 points)'),
              q('Cần đủ cả hai vế R − r < d < R + r mới chắc chắn chúng cắt nhau', 'Both bounds R − r < d < R + r are required for intersection')
            ],
            model: q('Khi d < R + r vẫn còn hai trường hợp không cắt nhau: nếu d = R − r > 0 thì hai đường tròn tiếp xúc trong (1 điểm chung), còn nếu d < R − r thì đường tròn lớn đựng đường tròn nhỏ (0 điểm chung). Do đó phải kiểm tra đủ cả hai vế R − r < d < R + r.',
              'Even when d < R + r, two non-intersecting cases remain: d = R − r > 0 gives internal tangency (1 point), and d < R − r gives containment (0 points). Hence both R − r < d < R + r must hold.'),
            explain: q('Hai mốc R − r và R + r luôn đi đôi với nhau khi xét vị trí hai đường tròn.', 'Both thresholds R − r and R + r must be checked together.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-tc-cut', front: q('Điều kiện để hai đường tròn (O; R) và (O′; r) cắt nhau (R ≥ r)?', 'Condition for circles (O; R) and (O′; r) to intersect (R ≥ r)?'), back: q('R − r < d < R + r (có 2 điểm chung).', 'R − r < d < R + r (2 common points).'), figure: { svg: picOuterCases(), alt: q('Ba trường hợp ngoài.', 'Three outer cases.') } },
          { id: 'r-tc-ext', front: q('Điều kiện để hai đường tròn tiếp xúc ngoài?', 'Condition for external tangency?'), back: q('d = R + r (1 điểm chung nằm giữa hai tâm O và O′).', 'd = R + r (1 point between centers O and O′).'), figure: { svg: picOuterCases(), alt: q('Tiếp xúc ngoài.', 'External tangency.') } },
          { id: 'r-tc-int', front: q('Điều kiện để hai đường tròn tiếp xúc trong?', 'Condition for internal tangency?'), back: q('d = R − r > 0 (1 điểm chung thẳng hàng với O, O′).', 'd = R − r > 0 (1 point collinear with O, O′).'), figure: { svg: picInnerCases(), alt: q('Tiếp xúc trong.', 'Internal tangency.') } },
          { id: 'r-tc-disj', front: q('Điều kiện ở ngoài nhau và đựng nhau (0 điểm chung)?', 'Conditions for outside and containing (0 common points)?'), back: q('Ở ngoài nhau: d > R + r; Đựng nhau: d < R − r (đồng tâm khi d = 0, R ≠ r).', 'Outside: d > R + r; Containing: d < R − r (concentric when d = 0, R ≠ r).'), figure: { svg: picNumberLine(), alt: q('Trục số của d.', 'Number line of d.') } },
          { id: 'r-tc-collinear', front: q('Tính chất tiếp điểm khi hai đường tròn tiếp xúc nhau?', 'Property of the tangency point of two tangent circles?'), back: q('Tiếp điểm luôn thẳng hàng với hai tâm O và O′ (nằm trên đường nối tâm OO′).', 'The point of tangency is always collinear with centers O and O′.'), figure: { svg: picConnectIntTan(), alt: q('Tiếp điểm thẳng hàng với hai tâm.', 'Contact point collinear with centers.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
