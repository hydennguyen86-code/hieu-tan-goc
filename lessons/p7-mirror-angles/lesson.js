/* p7-mirror-angles — Hai gương ghép góc và kính vạn hoa
 * Liên môn: KHTN 7 (Bài 16: Ảnh của vật tạo bởi gương phẳng) × Toán 6 (Góc, đối xứng).
 * Luật 70, 75 & 91: ảnh phản xạ đặt đúng toạ độ đối xứng qua gương, đúng màu lẻ/chẵn;
 * nêu rõ điều kiện 360°/θ là số chẵn; toàn bộ SVG chuẩn khung 400, chữ VI ≥ 21, EN ≥ 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', PAPER = '#f8fafc', SLATE = '#475569';
  var BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }
  function T(x, y, vi, en, opts) {
    var fs = (opts && opts.size) || 21;
    var anchor = (opts && opts.anchor) || 'middle';
    var weight = (opts && opts.weight) || 700;
    var fill = (opts && opts.fill) || INK;
    var enFs = Math.max(18, fs - 3);
    var gap = Math.max(25, Math.ceil(fs * 1.15));
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="' + weight + '" fill="' + fill + '">' + en + '</text>' +
      '</g>';
  }

  /* One line that is the same in both languages: no vi/en class, so it stays visible in every mode. */
  function F(x, y, s, fill, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 21) + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  /* Two hinged mirrors (0° and theta) with the bead at theta/2 and all its images, computed by reflection.
   * Only for even 360°/theta: images at 2k·theta + a (even number of bounces) and 2k·theta − a (odd). */
  function hinge(cx, cy, r, len, theta, dot, key, numbered) {
    var s = '', a = theta / 2, k, deg, odd, n, x, y;
    for (k = 0; k < 360 / theta; k++) {
      deg = k * theta + a; odd = k % 2 === 1; n = Math.min(k, 360 / theta - k);
      x = r1(cx + r * Math.cos(deg * Math.PI / 180)); y = r1(cy - r * Math.sin(deg * Math.PI / 180));
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + dot + '" fill="' + (k === 0 ? RED : odd ? BLUE : GREEN) + '" data-' + key + '="' + n + '"/>';
      if (numbered && k) s += F(x, y + 7.5, n, '#ffffff');
    }
    [0, theta].forEach(function (d) {
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + r1(cx + len * Math.cos(d * Math.PI / 180)) + '" y2="' + r1(cy - len * Math.sin(d * Math.PI / 180)) + '" stroke="#0369a1" stroke-width="4" stroke-linecap="round" data-' + key + '-mirror="' + d + '"/>';
    });
    return s;
  }
  /* Two parallel mirrors 28 apart, bead 10 from the left one; images by repeated reflection, all the same size. */
  function parallel(x, y, half, key) {
    var s = '', a = x, b = x + 28;
    [[x + 10, RED, 0], [x - 10, BLUE, 1], [x + 46, BLUE, 1], [x + 66, GREEN, 2], [x - 46, GREEN, 2], [x - 66, BLUE, 3]].forEach(function (d) {
      s += '<circle cx="' + d[0] + '" cy="' + y + '" r="6" fill="' + d[1] + '" data-' + key + '="' + d[2] + '"/>';
    });
    [a, b].forEach(function (m) { s += '<line x1="' + m + '" y1="' + (y - half) + '" x2="' + m + '" y2="' + (y + half) + '" stroke="#0369a1" stroke-width="4" stroke-linecap="round" data-' + key + '-mirror="1"/>'; });
    return s;
  }
  function arrow(x1, x2, y) {
    return '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 8) + '" y2="' + y + '" stroke="' + SLATE + '" stroke-width="3"/><polygon points="' + x2 + ',' + y + ' ' + (x2 - 11) + ',' + (y - 7) + ' ' + (x2 - 11) + ',' + (y + 7) + '" fill="' + SLATE + '"/>';
  }

  /* Hook (Luật 70, 91): viewBox 400x294; 2 gương 90° tâm (200, 126), R = 52;
   * Vật tại 40°: (239.8, 92.6); ảnh đối xứng chính xác:
   * 320° (lẻ, BLUE): (239.8, 159.4); 140° (lẻ, BLUE): (160.2, 92.6); 220° (chẵn, GREEN): (160.2, 159.4)
   */
  function figHook() {
    var s = [
      T(200, 26, 'Hai gương ghép góc, 1 viên bi', 'Two mirrors, 1 red bead', { size: 21, weight: 800, fill: INK }),
      '<line x1="200" y1="126" x2="258" y2="126" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/>',
      '<line x1="200" y1="126" x2="200" y2="68" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/>',
      '<circle cx="239.8" cy="92.6" r="9" fill="' + RED + '" data-hook-pt="obj"/>',
      '<circle cx="239.8" cy="159.4" r="7.5" fill="' + BLUE + '" data-hook-pt="img1"/>',
      '<circle cx="160.2" cy="92.6" r="7.5" fill="' + BLUE + '" data-hook-pt="img2"/>',
      '<circle cx="160.2" cy="159.4" r="7.5" fill="' + GREEN + '" data-hook-pt="img3"/>',
      '<rect x="14" y="200" width="372" height="78" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(200, 232, 'Khép góc: nhiều hay ít ảnh?', 'Smaller angle: more or fewer?', { size: 21, weight: 800, fill: BLUE })
    ];
    return svgWrap(400, 292, s.join(''));
  }

  /* Why 1 (Luật 91): viewBox 400x268, chữ VI=21, EN=18 */
  function figWhyWedges() {
    var s = [
      T(200, 26, 'Chia vòng 360° thành phần đều', 'Split 360° into equal wedges', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="64" width="224" height="190" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      F(124, 106, 'n = 360°/θ − 1', BLUE),
      T(124, 152, '360°/θ là số chẵn', '360°/θ is even', { size: 21, weight: 700, fill: INK }),
      T(124, 208, 'Trừ 1 vật thật', 'Minus 1 object', { size: 21, weight: 700, fill: SLATE }),
      '<circle cx="318" cy="159" r="64" fill="#ffffff" stroke="#93c5fd" stroke-width="2.2"/>',
      '<line x1="318" y1="95" x2="318" y2="223" stroke="#cbd5e1" stroke-width="1.6"/>',
      '<line x1="254" y1="159" x2="382" y2="159" stroke="#cbd5e1" stroke-width="1.6"/>',
      '<path d="M318 95 V159 H382" fill="none" stroke="#0369a1" stroke-width="4"/>',
      '<circle cx="350" cy="127" r="8.5" fill="' + RED + '"/>',
      '<circle cx="286" cy="127" r="7.5" fill="' + BLUE + '"/>',
      '<circle cx="350" cy="191" r="7.5" fill="' + BLUE + '"/>',
      '<circle cx="286" cy="191" r="7.5" fill="' + GREEN + '"/>'
    ];
    return svgWrap(400, 268, s.join(''));
  }

  /* Why 2: viewBox 400x316; left: a real double-reflection path (rays of slope 0.45), right: images between parallel mirrors */
  function figWhyBounce() {
    function seg(x1, y1, x2, y2, n) {
      var c = x2 - x1, d = y2 - y1, l = Math.sqrt(c * c + d * d), hx = x1 + c * 0.6, hy = y1 + d * 0.6;
      c /= l; d /= l;
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + AMBER + '" stroke-width="3" data-bounce="' + n + '"/>' +
        '<polygon points="' + r1(hx + 7 * c) + ',' + r1(hy + 7 * d) + ' ' + r1(hx - 5 * c - 5 * d) + ',' + r1(hy - 5 * d + 5 * c) + ' ' + r1(hx - 5 * c + 5 * d) + ',' + r1(hy - 5 * d - 5 * c) + '" fill="' + AMBER + '"/>';
    }
    var s = [
      T(200, 26, 'Góc 90° và gương song song', '90° and parallel mirrors', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="64" width="182" height="240" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      seg(150, 94, 40, 143.5, 1), seg(40, 143.5, 121.1, 180, 2), seg(121.1, 180, 176, 155.3, 3),
      '<path d="M40 80 V180 H182" fill="none" stroke="#0369a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
      T(103, 212, 'Góc 90°', '90° corner', { size: 21, weight: 800, fill: GREEN }),
      T(103, 266, 'Phản xạ 2 lần', '2 bounces', { size: 21, weight: 700, fill: INK }),
      '<rect x="206" y="64" width="182" height="240" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>',
      parallel(284, 130, 46, 'par'),
      T(297, 212, 'Song song', 'Parallel', { size: 21, weight: 800, fill: AMBER }),
      T(297, 266, 'Dãy ảnh sâu', 'Deep chain', { size: 21, weight: 700, fill: INK })
    ];
    return svgWrap(400, 316, s.join(''));
  }

  /* Connect (Luật 70, 75, 91): viewBox 400x336; tâm (200, 142), R = 52, gương tại 0° và 60°.
   * Vật thật 24° (0 lần, RED): (247.5, 120.8)
   * Ảnh 1 tại 336° (1 lần = lẻ, BLUE): (247.5, 163.2)
   * Ảnh 2 tại 96°  (1 lần = lẻ, BLUE): (194.6, 90.3)
   * Ảnh 3 tại 144° (2 lần = chẵn, GREEN): (157.9, 111.4)
   * Ảnh 4 tại 216° (3 lần = lẻ, BLUE): (157.9, 172.6)
   * Ảnh 5 tại 264° (2 lần = chẵn, GREEN): (194.6, 193.7)
   */
  function figConnect() {
    var s = [
      T(200, 26, 'Hai gương ghép góc 60°', 'Two mirrors at 60°', { size: 21, weight: 800, fill: INK }),
      '<line x1="126" y1="142" x2="274" y2="142" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>',
      '<line x1="163" y1="78" x2="237" y2="206" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>',
      '<line x1="237" y1="78" x2="163" y2="206" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>',
      '<line x1="200" y1="142" x2="274" y2="142" stroke="#0369a1" stroke-width="4.5"/>',
      '<line x1="200" y1="142" x2="237" y2="78" stroke="#0369a1" stroke-width="4.5"/>',
      '<circle cx="247.5" cy="120.8" r="9" fill="' + RED + '" data-mirror-pt="obj"/>',
      '<circle cx="247.5" cy="163.2" r="7.5" fill="' + BLUE + '" data-mirror-pt="img1"/>',
      '<circle cx="194.6" cy="90.3" r="7.5" fill="' + BLUE + '" data-mirror-pt="img2"/>',
      '<circle cx="157.9" cy="111.4" r="7.5" fill="' + GREEN + '" data-mirror-pt="img3"/>',
      '<circle cx="157.9" cy="172.6" r="7.5" fill="' + BLUE + '" data-mirror-pt="img4"/>',
      '<circle cx="194.6" cy="193.7" r="7.5" fill="' + GREEN + '" data-mirror-pt="img5"/>',
      '<rect x="10" y="232" width="120" height="92" rx="10" fill="#fef2f2" stroke="' + RED + '" stroke-width="1.8"/>',
      '<circle cx="70" cy="250" r="9" fill="' + RED + '"/>',
      T(70, 284, 'Vật thật', 'Object', { size: 21, weight: 700, fill: RED }),
      '<rect x="140" y="232" width="120" height="92" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.8"/>',
      '<circle cx="200" cy="250" r="7.5" fill="' + BLUE + '"/>',
      T(200, 284, 'Lẻ lần', 'Odd', { size: 21, weight: 700, fill: BLUE }),
      '<rect x="270" y="232" width="120" height="92" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="1.8"/>',
      '<circle cx="330" cy="250" r="7.5" fill="' + GREEN + '"/>',
      T(330, 284, 'Chẵn lần', 'Even', { size: 21, weight: 700, fill: GREEN })
    ];
    return svgWrap(400, 336, s.join(''));
  }

  /* Summary map: viewBox 400x366 */
  function figSummaryMap() {
    var s = [
      T(200, 26, 'Bản đồ: Gương ghép góc', 'Map: Angled mirrors', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="64" width="182" height="186" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      hinge(52, 114, 26, 34, 90, 5.5, 'h90'), arrow(90, 110, 114), hinge(150, 114, 26, 34, 45, 5.5, 'h45'),
      F(52, 172, '90°', BLUE), F(150, 172, '45°', BLUE),
      T(103, 212, 'Nhiều ảnh hơn', 'More images', { size: 21, weight: 700, fill: INK }),
      '<rect x="206" y="64" width="182" height="186" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>',
      parallel(284, 104, 30, 'par'),
      T(297, 160, 'Song song', 'Parallel', { size: 21, weight: 800, fill: AMBER }),
      T(297, 212, 'Dãy ảnh sâu', 'Deep chain', { size: 21, weight: 700, fill: INK }),
      '<rect x="12" y="262" width="376" height="92" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>',
      F(200, 290, 'n = 360°/θ − 1', GREEN),
      T(200, 317, 'khi 360°/θ là số chẵn', 'when 360°/θ is even', { size: 21, weight: 700, fill: GREEN })
    ];
    return svgWrap(400, 366, s.join(''));
  }

  /* Key point card: viewBox 400x212, one picture and one short line */
  function figKpCard(accent, pic, vi, en) {
    return '<svg viewBox="0 0 400 212" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="8" y="8" width="384" height="196" rx="12" fill="#ffffff" stroke="' + accent + '" stroke-width="2"/>' + pic +
      T(200, 164, vi, en, { size: 21, weight: 700, fill: accent }) + '</svg>';
  }

  KL.registerLesson({
    id: 'p7-mirror-angles',
    version: 4,
    minutes: 30,
    summary: q(
      'Vì sao vài hạt cườm giữa hai gương ghép góc tạo thành bông hoa đối xứng trong kính vạn hoa?',
      'Why do a few beads between two angled mirrors form a symmetric flower inside a kaleidoscope?'
    ),
    terms: [
      { vi: 'ảnh của ảnh', en: 'image of an image', note: q('ảnh do gương thứ nhất tạo ra lại làm vật cho gương thứ hai phản xạ tiếp', 'an image formed by one mirror acts as an object reflected by the second mirror') },
      { vi: 'công thức n = 360°/θ − 1', en: 'formula n = 360°/θ − 1', note: q('chỉ dùng mọi vị trí vật khi 360°/θ là số chẵn (như 90°, 60°, 45°, 30°)', 'holds for every object position only when 360°/θ is even (e.g., 90°, 60°, 45°, 30°)') },
      { vi: 'phản xạ chẵn lần', en: 'even-bounce reflection', note: q('ảnh tạo bởi 2 lần phản xạ liên tiếp, lần lượt qua cả hai gương', 'an image formed by 2 successive reflections, one on each mirror') },
      { vi: 'gương song song', en: 'parallel mirrors', note: q('hai gương đối diện nhau tạo dãy ảnh nối tiếp kéo sâu vào trong', 'facing mirrors form a tunnel of images stretching into the depth') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Thí nghiệm hai gương phẳng tạo góc và số ảnh quan sát được', 'Two angled plane mirrors image-count experiment (Vietnamese)'), url: 'https://www.youtube.com/watch?v=5iKt2Oj6RZs' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Cách làm kính vạn hoa và nguyên lí phản xạ ánh sáng', 'How a kaleidoscope works with angled mirrors (Vietnamese)'), url: 'https://www.youtube.com/watch?v=mI8SnGxL2SA' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How kaleidoscopes and angled mirrors work (tiếng Anh)', 'Angled mirrors and kaleidoscopes for kids (English)'), url: search('how kaleidoscopes work angled mirrors reflection kids') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Đặt một viên bi đỏ giữa hai gương phẳng ghép góc. Khi từ từ khép hai gương cho góc giữa chúng nhỏ dần, số ảnh nhìn thấy đổi ra sao?',
          'Place a red bead between two upright plane mirrors at an angle. As you slowly close the mirrors to shrink the angle, how does the image count change?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Hai gương phẳng ghép góc 90 độ có 1 viên bi đỏ; quanh đỉnh gương còn thấy 3 ảnh của viên bi.', 'Two 90-degree plane mirrors with 1 red bead; 3 images of the bead are seen around the hinge.')
        },
        prompt: q('Khi khép góc giữa hai gương phẳng nhỏ dần, số ảnh của viên bi đổi thế nào?', 'As the angle between two plane mirrors shrinks, how does the image count change?'),
        options: [
          { text: q('Tăng lên vì tia sáng phản xạ qua lại giữa hai gương nhiều lần hơn.', 'Increases because light bounces between the two mirrors more times.') },
          { text: q('Giảm đi vì khe giữa hai mặt gương hẹp lại nên che bớt ánh sáng.', 'Decreases because the narrower gap blocks incoming light rays.') },
          { text: q('Giữ nguyên bằng hai vì mỗi chiếc gương phẳng chỉ tạo đúng một ảnh.', 'Stays fixed at two since each flat mirror makes only one image.') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Ảnh của gương này làm vật cho gương kia. Góc càng nhỏ, vòng 360° chia thành càng nhiều phần quạt đối xứng.',
          'Right! An image from one mirror acts as an object for the other. Smaller angles split 360° into more symmetric wedges.'
        )
      },
      explore: {
        intro: q(
          'Dự đoán số ảnh ở góc 60° để mở vị trí hình học của các ảnh, rồi thử các góc có 360°/θ chẵn (90°, 60°, 45°, 20°) để kiểm chứng quy tắc.',
          'Predict the image count at 60° to reveal exact reflected positions, then test even-divisor angles (90°, 60°, 45°, 20°) to verify the rule.'
        ),
        widget: 'p7-mirror-angles/kaleidoscope-lab',
        tasks: [
          { id: 'predict-images', auto: true, text: q('Dự đoán đúng số ảnh ở góc 60° (không tính vật thật) để hiện các ảnh phản xạ.', 'Predict the image count at 60° (excluding the real object) to reveal reflected images.') },
          { id: 'compare-angles', auto: true, text: q('Thử ít nhất 3 góc ghép có 360°/θ chẵn (90°, 60°, 45°, 20°) để so sánh.', 'Test at least 3 even-divisor angles (90°, 60°, 45°, 20°) to compare.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chia vòng 360°, phản xạ chẵn lần và gương song song', '360° wedges, even bounces, and parallel mirrors'),
            items: [
              {
                svg: figWhyWedges(),
                alt: q('Chia vòng 360 độ thành phần đều khi 360 chia theta chẵn: 1 phần chứa vật thật, phần còn lại chứa ảnh.', 'Splitting 360 degrees into equal wedges when 360/theta is even: 1 holds the object and the rest hold images.'),
                text: q('Chỉ khi 360°/θ chẵn, số ảnh ở mọi vị trí vật mới luôn là 360°/θ − 1.', 'Only when 360°/θ is even does n = 360°/θ − 1 hold everywhere.')
              },
              {
                svg: figWhyBounce(),
                alt: q('Bên trái: tia sáng phản xạ lần lượt trên hai gương vuông góc. Bên phải: viên bi giữa hai gương song song và dãy ảnh ở hai phía.', 'Left: a ray reflects off two perpendicular mirrors in turn. Right: a bead between two parallel mirrors with a row of images on both sides.'),
                text: q('Góc 90° tạo ảnh phản xạ 2 lần; hai gương song song tạo dãy ảnh sâu.', '90° mirrors make a 2-bounce image; parallel mirrors form a deep chain.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Điều kiện bắt buộc: công thức n = 360°/θ − 1 chỉ áp dụng cho mọi vị trí vật khi 360°/θ là số chẵn (như 90°, 60°, 45°, 30°). Khi 360°/θ lẻ (như 120°), số ảnh còn phụ thuộc vị trí đặt vật.',
              'Required condition: n = 360°/θ − 1 holds for every object position only when 360°/θ is even (e.g., 90°, 60°, 45°, 30°). When 360°/θ is odd (like 120°), the count depends on object placement.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p7ma-w1',
              type: 'mcq',
              prompt: q('Góc ghép 45° cho 7 ảnh. An muốn kính vạn hoa hiện đúng 19 ảnh thì phải ghép hai gương ở góc nào?', 'A 45° hinge gives 7 images. An wants a kaleidoscope with exactly 19 images. Which hinge angle is needed?'),
              options: [
              { text: q('18°', '18°'), correct: true, feedback: q('Đúng! 19 ảnh và hạt thật chiếm 20 phần bằng nhau của vòng tròn.', 'Right! 19 images plus the real bead fill 20 equal parts of the circle.') },
              { text: q('19°', '19°'), feedback: q('Góc ghép không bằng số ảnh. Vòng tròn phải có bao nhiêu phần?', 'The angle is not the number of images. How many parts must the circle have?') },
              { text: q('20°', '20°'), feedback: q('Góc này cho ít ảnh hơn mức An cần. Nhớ tính cả phần của hạt thật.', 'This gives fewer images than An needs. Remember the part with the real bead.') },
              { text: q('12°', '12°'), feedback: q('Góc này cho nhiều ảnh hơn mức An cần. Đếm lại số phần nhé.', 'This gives more images than An needs. Count the parts again.') }
            ],
              explain: q('Cần 19 ảnh, thêm hạt thật là 20 phần. Mỗi phần rộng 360° : 20 = 18°.', 'An needs 19 images; with the real bead that is 20 parts. Each part is 360° ÷ 20 = 18°.')}
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Hai gương khép từ 90 độ xuống 45 độ thì quanh đỉnh có nhiều ảnh hơn; hai gương song song cho dãy ảnh sâu; bên dưới là công thức số ảnh khi 360 chia theta chẵn.', 'Closing two mirrors from 90 to 45 degrees gives more images around the hinge; two parallel mirrors give a deep row; below is the image formula for even 360/theta.')
        },
        keyPoints: [
          {
            svg: figKpCard(BLUE, F(48, 82, '90°', BLUE) + hinge(126, 76, 38, 50, 90, 7.5, 'h90') + arrow(186, 218, 76) + hinge(272, 76, 38, 50, 45, 7.5, 'h45') + F(352, 82, '45°', BLUE), 'Góc nhỏ hơn, nhiều ảnh hơn', 'Smaller angle, more images'),
            alt: q('Hai gương góc 90 độ có 3 ảnh, khép còn 45 độ có 7 ảnh.', 'Two mirrors at 90 degrees show 3 images; closed to 45 degrees they show 7.'),
            text: q('Khi 360°/θ chẵn: n = 360°/θ − 1.', 'When 360°/θ is even: n = 360°/θ − 1.')
          },
          {
            svg: figKpCard(GREEN, hinge(200, 78, 62, 56, 90, 14, 'h90', true) + F(100, 85, '90°', GREEN), 'Đếm số lần phản xạ', 'Count the bounces'),
            alt: q('Hai gương góc 90 độ: hai ảnh ghi số 1 là phản xạ một lần, ảnh ở giữa ghi số 2 là phản xạ hai lần.', 'Mirrors at 90 degrees: two images marked 1 are single reflections, the middle one marked 2 is a double reflection.'),
            text: q('Ảnh phản xạ chẵn lần khác phản xạ lẻ lần.', 'Even-bounce and odd-bounce views differ.')
          },
          {
            svg: figKpCard(AMBER, '<g transform="translate(-228.8 -36) scale(1.45)">' + parallel(284, 78, 34, 'par') + '</g>', 'Gương song song: dãy ảnh sâu', 'Parallel: deep image chain'),
            alt: q('Hai gương song song tạo dãy ảnh nối tiếp nhau.', 'Parallel mirrors create a long series of reflections.'),
            text: q('Hai gương song song tạo dãy ảnh sâu.', 'Parallel mirrors form a deep image chain.')
          }
        ],
        links: [
          {
            lesson: 'p7-reflection',
            note: q('Ôn lại định luật phản xạ ánh sáng và ảnh qua gương phẳng đơn (KHTN 7).', 'Review the law of reflection and single plane-mirror images in Science 7.')
          },
          {
            lesson: 'm6-symmetry',
            note: q('Ôn lại trục đối xứng và tâm đối xứng của hình phẳng (Toán 6).', 'Review axes and centers of symmetry in Maths 6.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p7ma-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Hai gương ghép góc 60 độ: một chấm đỏ là vật thật, ba chấm lam là ảnh phản xạ lẻ lần, hai chấm lục là ảnh phản xạ chẵn lần.', 'Two mirrors at 60 degrees: a red dot for the object, three blue dots for odd-bounce images and two green dots for even-bounce images.')
            },
            prompt: q(
              'Từ sơ đồ phản xạ qua hai gương phẳng trên, đặc điểm hình học nào đúng với vật thật và mọi ảnh?',
              'From the two-mirror reflection diagram above, which geometric property holds for the object and all images?'
            ),
            options: [
              { text: q('Vật và mọi ảnh cách đều đỉnh gương, cùng nằm trên đường tròn R.', 'Object and all images lie equally far (R) from the hinge on one circle.'), correct: true, feedback: q('Chính xác! Mỗi phép đối xứng qua gương giữ nguyên khoảng cách R tới đỉnh gương.', 'Correct! Each reflection preserves distance R to the hinge.') },
              { text: q('Mỗi lần phản xạ đẩy ảnh ra xa đỉnh gương gấp đôi ảnh trước đó.', 'Each reflection pushes the next image twice as far from the hinge.'), feedback: q('Gương phẳng đối xứng giữ nguyên khoảng cách tới đỉnh gương bằng R.', 'Plane mirrors reflect symmetrically, keeping distance fixed at R.') },
              { text: q('Chỉ ảnh phản xạ lẻ nằm trên đường tròn, ảnh chẵn nằm tại đỉnh.', 'Only odd-bounce images sit on the circle while even ones hit center.'), feedback: q('Cả chấm lam (lẻ) và chấm lục (chẵn) đều nằm trên cùng đường tròn R.', 'Both blue (odd) and green (even) dots lie on the same circle R.') },
              { text: q('Các ảnh xếp dọc một đường thẳng đứng đi qua vật thật ban đầu.', 'All images line up along one vertical straight line through the object.'), feedback: q('Hai gương gặp nhau tại đỉnh nên ảnh xếp quanh đường tròn tâm tại đỉnh.', 'Mirrors meet at a hinge, arranging images around a hinge-centered circle.') }
            ],
            explain: q('Phép đối xứng qua hai gương cắt nhau tại đỉnh bảo toàn khoảng cách R tới đỉnh, nên vật và mọi ảnh nằm trên cùng đường tròn.', 'Reflections across hinged mirrors preserve distance R to the hinge, placing object and all images on one circle.')
          },
          {
            id: 'p7ma-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Lan ghép hai gương góc 30° làm kính vạn hoa. Để kiểm tra, Lan đếm ảnh của một hạt cườm, không tính hạt thật. Lan phải đếm được bao nhiêu ảnh?', 'Lan sets two mirrors at 30° to make a kaleidoscope. To check it, she counts the images of one bead, not the real bead. How many images should she count?'),
            answer: 11,
            unit: q('ảnh', 'images'),
            wrongFeedback: q('Cả vòng tròn chia được mấy phần? Có phần nào không phải là ảnh?', 'How many parts does the full circle make? Is any part not an image?'),
            explain: q('Vì 360°/30° = 12 là số chẵn nên số ảnh bằng 12 − 1 = 11 ảnh.', 'Since 360°/30° = 12 is even, the image count is 12 − 1 = 11 images.')
          },
          {
            id: 'p7ma-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Trong phòng tập múa có hai gương song song đối diện nhau, Lan nói: "Ảnh càng sâu càng bé nên gương phẳng đã thu nhỏ ảnh!" Lan sai ở đâu?',
              'Between two parallel facing mirrors in a dance studio, Lan says: "Deeper images look smaller, so flat mirrors shrink images!" Where is Lan wrong?'
            ),
            options: [
              { text: q('Ảnh gương phẳng luôn bằng vật; ảnh sâu trông bé vì ở xa mắt hơn.', 'Flat-mirror images match true size; deeper ones look smaller by distance.'), correct: true, feedback: q('Đúng rồi! Kích thước thật không đổi; ảnh càng sâu nằm càng xa mắt nên góc nhìn nhỏ hơn.', 'Correct! True size never changes; deeper images sit farther away, looking smaller.') },
              { text: q('Gương phẳng thu nhỏ ảnh đi một nửa sau mỗi hai lần phản xạ liên tiếp.', 'Flat mirrors shrink each image by half after every two bounces.'), feedback: q('Gương phẳng luôn tạo ảnh có kích thước bằng đúng vật thật.', 'Plane mirrors always create images equal in size to the real object.') },
              { text: q('Chỉ ảnh đầu tiên bằng vật thật, còn mọi ảnh sâu hơn đều bị thu nhỏ.', 'Only the first image matches true size while deeper ones shrink.'), feedback: q('Ảnh của ảnh qua gương phẳng vẫn giữ nguyên kích thước bằng vật trước đó.', 'Each image of an image keeps equal size across a flat mirror.') },
              { text: q('Ảnh bé dần vì hai gương song song tự cong nhẹ về phía tường sau.', 'Images look smaller because facing parallel mirrors curve backward.'), feedback: q('Hai gương vẫn phẳng; ảnh trông nhỏ dần do khoảng cách tới mắt tăng dần.', 'Both mirrors stay flat; deeper images look smaller solely due to greater distance.') }
            ],
            explain: q('Ảnh qua gương phẳng luôn bằng vật thật; ảnh sâu trông nhỏ dần vì khoảng cách từ ảnh tới mắt tăng dần.', 'Plane-mirror images always match object size; deeper images look smaller purely because they are farther away.')
          },
          {
            id: 'p7ma-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Nhóm STEM muốn kính vạn hoa hiện một ngôi sao thật và 9 ảnh, xếp đều quanh vòng tròn. Hai gương phải ghép góc bao nhiêu độ?', 'A STEM team wants a kaleidoscope to show one real star and 9 images, evenly spaced around a circle. What angle in degrees must the mirrors make?'),
            answer: 36,
            unit: q('°', '°'),
            wrongFeedback: q('Ngôi sao thật cũng chiếm một phần của vòng tròn. Vậy có tất cả mấy phần?', 'The real star takes up a part of the circle too. So how many parts are there in all?'),
            explain: q('10 phần quạt đều (chẵn) quanh vòng 360° cần góc ghép θ = 360° / 10 = 36°.', '10 equal wedges (even) around 360° require hinge angle θ = 360° / 10 = 36°.')
          },
          {
            id: 'p7ma-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Đứng trước hai gương vuông góc 90° và giơ tay phải vẫy chào, ảnh ở chính giữa đường ghép góc khác gì ảnh trong một gương phẳng đơn?',
              'Standing before two 90° mirrors and waving your right hand, how does the middle corner image differ from a single flat mirror?'
            ),
            options: [
              { text: q('Qua 2 lần phản xạ nên ảnh ở giữa không trông như đảo trái–phải.', 'After 2 reflections, the center image no longer looks reversed.'), correct: true, feedback: q('Chuẩn xác! Hai lần phản xạ khử sự đảo trước–sau của gương đơn.', 'Spot on! Two reflections cancel the single mirror’s front–back reversal.') },
              { text: q('Gương vuông góc đảo phương đứng nên ảnh ở giữa bị lộn ngược đầu–chân.', 'Right-angle mirrors invert vertically, flipping the center upside down.'), feedback: q('Hai gương dựng thẳng đứng chỉ phản xạ theo phương ngang, không lộn ngược đầu–chân.', 'Vertical mirrors reflect horizontally and never flip head-to-toe.') },
              { text: q('Ảnh ở giữa vẫn trông như đảo trái–phải y hệt khi soi một gương đơn.', 'The center image still appears left–right reversed like one mirror.'), feedback: q('Ảnh 1 lần phản xạ mới trông như đảo; ảnh góc giữa qua 2 lần nên thuận chiều.', 'Single-bounce images appear reversed; the 2-bounce corner image is unreversed.') },
              { text: q('Ảnh ở giữa phóng to gấp đôi kích thước thật nhờ ghép hai gương phẳng.', 'The center image doubles in true size by combining two flat mirrors.'), feedback: q('Gương phẳng không phóng đại ảnh; mọi ảnh đều bằng vật thật.', 'Flat mirrors never magnify; every image keeps the object’s true size.') }
            ],
            explain: q('Ảnh ở chính giữa góc 90° qua 2 lần phản xạ liên tiếp nên khử sự đảo chiều của gương đơn.', 'The 90° corner image bounces twice, cancelling single-mirror reversal.')
          },
          {
            id: 'p7ma-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Trong thang máy có hai gương song song đối diện nhau, dãy ảnh kéo sâu vào trong nhưng càng sâu càng tối và mờ dần. Nguyên nhân chính là gì?',
              'In an elevator with two parallel facing mirrors, a deep tunnel of images grows darker and dimmer further in. What is the main cause?'
            ),
            options: [
              { text: q('Mỗi lần phản xạ mặt gương hấp thụ một phần ánh sáng nên tối dần.', 'Each bounce absorbs part of the light, making deeper images dimmer.'), correct: true, feedback: q('Đúng rồi! Gương thật không phản xạ 100%; hao hụt tích lũy làm ảnh sâu tối dần.', 'Correct! Real mirrors reflect under 100%; accumulated loss dims deeper images.') },
              { text: q('Gương phản xạ đủ 100% ánh sáng nhưng ảnh ở xa tự tối màu đi.', 'Mirrors reflect 100% of light, yet distant images darken on their own.'), feedback: q('Sự tối dần chủ yếu do mặt gương và lớp kính hấp thụ một phần ánh sáng mỗi lần phản xạ.', 'Dimming comes mainly from light absorbed by the glass and coating on each bounce.') },
              { text: q('Mỗi lần phản xạ làm ảnh nhỏ đi nửa nên mắt không nhận ra màu sắc.', 'Each bounce halves image size so human eyes lose color detail.'), feedback: q('Gương phẳng giữ nguyên kích thước ảnh; ảnh tối đi là do hao hụt ánh sáng.', 'Plane mirrors preserve size; dimming is caused by reflection light loss.') },
              { text: q('Không khí trong thang máy chặn hết ánh sáng sau đúng 2 lần phản xạ.', 'Air inside the elevator blocks all light after just two bounces.'), feedback: q('Không khí rất trong suốt; hao hụt xảy ra ngay trên mặt phản xạ của gương.', 'Air is very clear; light loss occurs on the mirror surfaces at each bounce.') }
            ],
            explain: q('Mỗi lần phản xạ trên gương thực tế đều bị hấp thụ một phần ánh sáng, làm các ảnh sâu tối và mờ dần.', 'Every bounce on a real mirror absorbs some light, making deeper reflections progressively dimmer.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng quy tắc hai gương ghép góc và gương song song vào thiết kế kính vạn hoa và thực tế.', 'Apply angled and parallel mirror rules to kaleidoscope design and everyday setups.'),
        questions: [
          {
            id: 'p7ma-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Ở tiệm cắt tóc có gương lớn trước mặt, người thợ cần cầm gương nhỏ thế nào để con nhìn thấy phần tóc sau gáy?',
              'At a barbershop with a large front mirror, how should the barber hold a hand mirror so you can see the back of your neck?'
            ),
            options: [
              { text: q('Cầm sau gáy, quay mặt gương hướng về phía gương lớn trước mặt.', 'Hold it behind your neck, facing toward the large front mirror.'), correct: true, feedback: q('Chính xác! Ánh sáng từ sau gáy phản xạ qua gương nhỏ rồi qua gương lớn tới mắt.', 'Correct! Light from your neck bounces off the hand mirror to the front mirror and your eyes.') },
              { text: q('Đặt sát bên cạnh gương lớn trước mặt và quay mặt cùng hướng nó.', 'Hold it right beside the front mirror facing the exact same way.'), feedback: q('Cả hai gương ở trước mặt đều không hứng được ánh sáng từ sau gáy.', 'Two mirrors in front cannot catch light coming from behind your neck.') },
              { text: q('Cầm sau gáy nhưng quay mặt gương hướng về bức tường phía sau.', 'Hold it behind your neck with its face pointing at the back wall.'), feedback: q('Mặt phản xạ phải hướng về gáy và gương lớn mới đưa tia sáng về mắt.', 'The reflective side must face your neck and front mirror to reach your eyes.') },
              { text: q('Đứng lùi thật xa gương lớn trước mặt để tự nhìn thấy sau gáy.', 'Step far back from the front mirror to view the back of your neck.'), feedback: q('Một gương trước mặt không thể phản xạ tia sáng từ phía sau đầu tới mắt.', 'A single front mirror cannot bounce light from behind your head to your eyes.') }
            ],
            explain: q('Gương nhỏ sau gáy hướng về gương lớn tạo phản xạ 2 lần liên tiếp đưa ảnh sau gáy vào mắt.', 'A rear hand mirror facing the front mirror creates a double reflection showing the back of your neck.')
          },
          {
            id: 'p7ma-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Khi xoay kính vạn hoa, các hạt cườm rơi lộn xộn nhưng qua lỗ ngắm vẫn thấy bông hoa đối xứng quay rất đều. Vì sao?',
              'When turning a kaleidoscope, beads tumble randomly yet the eyepiece always shows a neat symmetric flower. Why?'
            ),
            options: [
              { text: q('Hệ gương ghép góc đều phản xạ lặp cụm cườm thật quanh 360°.', 'Evenly angled mirrors reflect the real bead pile around 360°.'), correct: true, feedback: q('Đúng rồi! Cụm cườm ngẫu nhiên được nhân bản đối xứng sang mọi phần quạt quanh tâm.', 'Correct! Reflections copy the single random cluster symmetrically around the center.') },
              { text: q('Các hạt cườm tự trượt vào các rãnh đối xứng khắc sẵn ở đáy ống.', 'The beads slide into symmetric grooves pre-cut at the tube base.'), feedback: q('Ngăn đựng cườm phẳng không có rãnh; chính hệ gương tạo ra sự đối xứng.', 'The chamber has no grooves; the angled mirrors create the symmetry.') },
              { text: q('Hạt cườm được dán cố định sẵn thành 6 cụm giống nhau ở đáy ống.', 'Beads are glued down into 6 identical clusters at the bottom.'), feedback: q('Hạt cườm rơi tự do nên mỗi lần xoay lại tạo ra một hoa văn mới.', 'Beads move freely, forming a new symmetric pattern on every turn.') },
              { text: q('Đầu ống ngắm dùng tấm kính màu in sẵn họa tiết 6 cánh cố định.', 'The eyepiece uses colored glass pre-printed with 6 fixed petals.'), feedback: q('Đầu ngắm chỉ là kính trong; hoa văn đổi theo hạt cườm nhờ phản xạ gương.', 'The eyepiece is clear glass; reflections of moving beads make the changing flower.') }
            ],
            explain: q('Hệ gương ghép góc đều phản xạ lặp lại cụm cườm thật sang mọi phần quạt quanh 360°.', 'Angled mirrors reflect the single random cluster into every wedge around 360°.')
          },
          {
            id: 'p7ma-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Ghép góc 120°: hạt cườm ở chính giữa cho 2 ảnh, dịch sang bên lại cho 3 ảnh. Góc nào giữ số ảnh không đổi dù hạt nằm ở đâu?', 'At 120°, a centered bead gives 2 images, but 3 when it moves aside. Which angle keeps the count the same wherever the bead sits?'),
            options: [
              { text: q('15°', '15°'), correct: true, feedback: q('Đúng! 360° chia cho 15° được 24, là số chẵn nên số ảnh không đổi.', 'Right! 360° ÷ 15° = 24, an even number, so the count stays the same.') },
              { text: q('24°', '24°'), feedback: q('Chia 360° cho 24° rồi xem thương là số chẵn hay số lẻ.', 'Divide 360° by 24° and check whether the result is even or odd.') },
              { text: q('40°', '40°'), feedback: q('Chia hết thôi chưa đủ. Thương ở đây là số chẵn hay số lẻ?', 'Dividing exactly is not enough. Is the result here even or odd?') },
              { text: q('72°', '72°'), feedback: q('Góc này chia vòng tròn thành mấy phần? Số ấy chẵn hay lẻ?', 'How many parts does this angle make? Is that number even or odd?') }
            ],
            explain: q('360° : 15° = 24 là số chẵn. Ba góc kia cho 15, 9 và 5, đều là số lẻ, nên số ảnh có thể đổi theo vị trí hạt.', '360° ÷ 15° = 24 is even. The other angles give 15, 9 and 5, all odd, so the count can change with the bead’s position.')},
          {
            id: 'p7ma-a4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Nam soi một tấm biển chữ và nói: “Hai gương làm chữ đọc xuôi lại, nên thêm gương thứ ba thì chữ càng dễ đọc.” Nam sai ở đâu?', 'Nam views a sign in mirrors and says: “Two mirrors make the text readable again, so a third mirror makes it even easier.” Where is Nam wrong?'),
            options: [
              { text: q('Gương thứ ba lại đảo chữ, vì ba là số lần lẻ', 'The third mirror reverses it, as three is odd'), correct: true, feedback: q('Đúng! Mỗi lần phản xạ đảo một lần. Đảo ba lần thì chữ lại ngược.', 'Right! Each reflection reverses once. Three reversals leave the text backwards again.') },
              { text: q('Gương thứ hai mới là gương làm chữ bị ngược', 'The second mirror is the one that reverses it'), feedback: q('Soi một gương thì chữ đã ngược chưa? Gương thứ hai làm gì tiếp theo?', 'Is the text already backwards in one mirror? What does the second mirror do next?') },
              { text: q('Gương thứ ba làm chữ nhỏ đi nên khó đọc hơn', 'The third mirror shrinks it, so it is hard to read'), feedback: q('Ảnh qua gương phẳng luôn to bằng vật, dù phản xạ mấy lần.', 'A flat-mirror image is always the size of the object, however many reflections.') },
              { text: q('Gương thứ ba làm chữ lộn từ trên xuống dưới', 'The third mirror turns the text upside down'), feedback: q('Các gương dựng đứng thì đầu chữ vẫn ở trên. Hãy đếm số lần đảo.', 'With upright mirrors the top of the text stays on top. Count the reversals.') }
            ],
            explain: q('Một lần phản xạ: chữ ngược. Hai lần: chữ xuôi. Ba lần: chữ lại ngược, vì số lần đảo là số lẻ.', 'One reflection: backwards. Two: readable. Three: backwards again, because the number of reversals is odd.')}
        ],
        mission: q(
          'Dựng hai gương cầm tay vuông góc 90° trên bàn với một cục tẩy ở giữa để đếm ảnh, rồi giơ ngón tay trước góc ghép so ảnh giữa với gương đơn. Đừng soi Mặt Trời hay hắt nắng vào mắt ai.',
          'Stand two hand mirrors at 90° on a desk with an eraser between them to count images, then raise a finger before the corner to compare with one mirror. Never aim a mirror at the Sun or flash sunlight into anyone’s eyes.'
        )
      },
      review: {
        cards: [
          { id: 'p7ma-r1', front: q('Công thức n = 360° / θ − 1 đúng cho mọi vị trí vật khi nào?', 'When does n = 360° / θ − 1 hold for every object position?'), back: q('Chỉ khi 360° / θ là số chẵn (90°, 60°, 45°, 30°); trừ 1 phần chứa vật thật.', 'Only when 360° / θ is an even integer (90°, 60°, 45°, 30°); minus 1 for the object.') },
          { id: 'p7ma-r2', front: q('Khép góc hai gương phẳng nhỏ dần thì số ảnh đổi thế nào?', 'How does image count change as you close two flat mirrors?'), back: q('Số ảnh tăng lên vì vòng 360° chia được nhiều phần quạt đối xứng hơn.', 'Image count increases as 360° splits into more symmetric wedges.') },
          { id: 'p7ma-r3', front: q('Vì sao vật thật và mọi ảnh trong hai gương ghép góc cùng nằm trên một đường tròn?', 'Why do the object and all images in angled mirrors lie on one circle?'), back: q('Vì mỗi phép đối xứng qua gương giữ nguyên khoảng cách tới đỉnh ghép gương.', 'Because each reflection across a mirror preserves distance to the hinge.') },
          { id: 'p7ma-r4', front: q('Ảnh ở giữa trong hai gương vuông góc 90° có trông như đảo trái–phải không?', 'Does the center image in 90° mirrors appear left–right reversed?'), back: q('Không, vì qua 2 lần phản xạ liên tiếp nên khử sự đảo chiều của gương đơn.', 'No, because 2 successive reflections cancel the single mirror’s reversal.') },
          { id: 'p7ma-r5', front: q('Vì sao dãy ảnh trong hai gương song song càng sâu càng tối dần?', 'Why do deeper images between parallel mirrors grow dimmer?'), back: q('Vì mỗi lần phản xạ mặt gương thực tế đều hấp thụ một phần ánh sáng.', 'Because real mirrors absorb part of the light at every reflection.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
