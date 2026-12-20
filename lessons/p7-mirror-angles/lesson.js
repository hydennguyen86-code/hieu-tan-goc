/* p7-mirror-angles — Hai gương ghép góc và kính vạn hoa
 * Liên môn: KHTN 7 (Bài 16: Ảnh của vật tạo bởi gương phẳng) × Toán 6 (Góc, đối xứng).
 * Quy tắc 70 & 75: ảnh phản xạ liên tiếp đặt đúng toạ độ đối xứng qua gương và đúng màu lẻ/chẵn lần phản xạ;
 * nêu rõ điều kiện 360°/θ là số chẵn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', SLATE = '#475569';
  var BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook (Luật 61, 73, 76): Sơ đồ gương mở ở nửa trên + thanh câu hỏi ngang ở đáy */
  function figHook() {
    var s = [
      T(280, 28, 'Hai gương ghép góc với 1 viên bi ở giữa', 'Two angled mirrors with 1 bead between', { size: 19, weight: 800, fill: INK }),
      '<circle cx="280" cy="118" r="62" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>',
      '<line x1="280" y1="118" x2="366" y2="118" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/>',
      '<line x1="280" y1="118" x2="280" y2="42" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/>',
      '<circle cx="324" cy="74" r="9" fill="' + RED + '"/>',
      '<circle cx="324" cy="162" r="7.5" fill="' + BLUE + '"/>',
      '<circle cx="236" cy="74" r="7.5" fill="' + BLUE + '"/>',
      '<circle cx="236" cy="162" r="7.5" fill="' + GREEN + '"/>',
      '<rect x="18" y="200" width="524" height="58" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(280, 228, 'Khép góc nhỏ lại: số ảnh tăng hay giảm?', 'Close the angle: more or fewer images?', { size: 18, weight: 800, fill: BLUE })
    ];
    return svgWrap(560, 276, s.join(''));
  }

  /* Why 1 (Luật 61, 73, 77): viewBox 400, chữ >= 21, hộp công thức trái + sơ đồ chia quạt phải */
  function figWhyWedges() {
    var s = [
      T(200, 26, 'Chia vòng 360° thành phần đều', 'Split 360° into equal wedges', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="54" width="222" height="172" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(123, 90, 'n = 360°/θ − 1', 'n = 360°/θ − 1', { size: 21, weight: 800, fill: BLUE }),
      T(123, 142, '360°/θ là số chẵn', '360°/θ is even', { size: 21, weight: 700, fill: INK }),
      T(123, 194, 'Trừ 1 vật thật', 'Minus 1 object', { size: 21, weight: 700, fill: SLATE }),
      '<circle cx="316" cy="140" r="66" fill="#ffffff" stroke="#93c5fd" stroke-width="2.2"/>',
      '<line x1="316" y1="74" x2="316" y2="206" stroke="#cbd5e1" stroke-width="1.6"/>',
      '<line x1="250" y1="140" x2="382" y2="140" stroke="#cbd5e1" stroke-width="1.6"/>',
      '<circle cx="350" cy="106" r="8.5" fill="' + RED + '"/>',
      '<circle cx="282" cy="106" r="7.5" fill="' + BLUE + '"/>',
      '<circle cx="350" cy="174" r="7.5" fill="' + BLUE + '"/>',
      '<circle cx="282" cy="174" r="7.5" fill="' + GREEN + '"/>'
    ];
    return svgWrap(400, 244, s.join(''));
  }

  /* Why 2 (Luật 52, 61, 73, 77): viewBox 400, chữ >= 21, 2 hàng ngang xếp chồng trung tính */
  function figWhyBounce() {
    var s = [
      T(200, 26, 'Góc 90° và gương song song', '90° and parallel mirrors', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="52" width="376" height="86" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      T(200, 84, 'Góc 90° · Phản xạ 2 lần', '90° corner · 2 bounces', { size: 21, weight: 800, fill: GREEN }),
      T(200, 122, 'Ảnh giữa qua hai mặt gương', 'Center hits both mirrors', { size: 21, weight: 700, fill: INK }),
      '<rect x="12" y="150" width="376" height="86" rx="10" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>',
      T(200, 182, 'Gương song song · Dãy sâu', 'Parallel · Deep chain', { size: 21, weight: 800, fill: AMBER }),
      T(200, 220, 'Ảnh nối tiếp về phía sau', 'Images repeat deeply', { size: 21, weight: 700, fill: INK })
    ];
    return svgWrap(400, 248, s.join(''));
  }

  /* Connect (Luật 61, 70, 75, 76): Bố cục riêng — vòng tròn phản xạ lớn ở giữa trên + 3 thẻ chú giải ngang ở đáy.
   * Tâm (280, 122), R = 58, gương tại 0° và 60°.
   * Vật thật 24° (0 lần, RED): (333.0, 98.4)
   * Ảnh 1 tại 336° (1 lần = lẻ, BLUE): (333.0, 145.6)
   * Ảnh 2 tại 96°  (1 lần = lẻ, BLUE): (273.9, 64.3)
   * Ảnh 3 tại 144° (2 lần = chẵn, GREEN): (233.1, 87.9)
   * Ảnh 4 tại 216° (3 lần = lẻ, BLUE): (233.1, 156.1)
   * Ảnh 5 tại 264° (2 lần = chẵn, GREEN): (273.9, 179.7)
   */
  function figConnect() {
    var s = [
      T(280, 22, 'Sơ đồ phản xạ qua hai gương ghép góc 60°', 'Reflection circle for two 60° mirrors', { size: 19, weight: 800, fill: INK }),
      '<circle cx="280" cy="126" r="82" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>',
      '<circle cx="280" cy="126" r="58" fill="none" stroke="#93c5fd" stroke-width="1.8" stroke-dasharray="4 3"/>',
      '<line x1="198" y1="126" x2="362" y2="126" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>',
      '<line x1="239" y1="55" x2="321" y2="197" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>',
      '<line x1="321" y1="55" x2="239" y2="197" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>',
      '<line x1="280" y1="126" x2="362" y2="126" stroke="#0369a1" stroke-width="4.5"/>',
      '<line x1="280" y1="126" x2="321" y2="55" stroke="#0369a1" stroke-width="4.5"/>',
      '<circle cx="333.0" cy="102.4" r="9" fill="' + RED + '" data-mirror-pt="obj"/>',
      '<circle cx="333.0" cy="149.6" r="7.5" fill="' + BLUE + '" data-mirror-pt="img1"/>',
      '<circle cx="273.9" cy="68.3" r="7.5" fill="' + BLUE + '" data-mirror-pt="img2"/>',
      '<circle cx="233.1" cy="91.9" r="7.5" fill="' + GREEN + '" data-mirror-pt="img3"/>',
      '<circle cx="233.1" cy="160.1" r="7.5" fill="' + BLUE + '" data-mirror-pt="img4"/>',
      '<circle cx="273.9" cy="183.7" r="7.5" fill="' + GREEN + '" data-mirror-pt="img5"/>',
      '<rect x="16" y="222" width="168" height="58" rx="10" fill="#fef2f2" stroke="' + RED + '" stroke-width="1.8"/>',
      T(100, 248, 'Đỏ: vật thật', 'Red: object', { size: 18, weight: 700, fill: RED }),
      '<rect x="196" y="222" width="168" height="58" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.8"/>',
      T(280, 248, 'Lam: lẻ lần', 'Blue: odd', { size: 18, weight: 700, fill: BLUE }),
      '<rect x="376" y="222" width="168" height="58" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="1.8"/>',
      T(460, 248, 'Lục: chẵn lần', 'Green: even', { size: 18, weight: 700, fill: GREEN })
    ];
    return svgWrap(560, 294, s.join(''));
  }

  /* Rule 61, 73, 76: 2-column compare + bottom formula box for p7-mirror-angles */
  function figSummaryMap() {
    var s = [
      T(290, 28, 'Bản đồ: Hai gương ghép góc & Kính vạn hoa', 'Map: Angled mirrors & Kaleidoscopes', { size: 19, weight: 800, fill: INK }),
      '<rect x="16" y="58" width="266" height="126" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>',
      T(149, 98, 'Gương ghép góc θ', 'Angled mirrors θ', { size: 18, weight: 800, fill: BLUE }),
      T(149, 152, 'Góc nhỏ → nhiều ảnh', 'Smaller θ → more', { size: 18, weight: 700, fill: INK }),
      '<rect x="298" y="58" width="266" height="126" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.2"/>',
      T(431, 98, 'Gương song song', 'Parallel mirrors', { size: 18, weight: 800, fill: AMBER }),
      T(431, 152, 'Nhiều ảnh nối tiếp', 'Deep image chain', { size: 18, weight: 700, fill: INK }),
      '<rect x="16" y="200" width="548" height="72" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2.2"/>',
      T(290, 232, 'n = 360° / θ − 1  (khi 360°/θ chẵn)', 'n = 360° / θ − 1  (when 360°/θ is even)', { size: 18, weight: 800, fill: GREEN })
    ];
    return svgWrap(580, 288, s.join(''));
  }

  /* Rule 61, 73, 76: polygon-badge horizontal card for keyPoints */
  function figKpCard(accent, badge, vi, en) {
    return '<svg viewBox="0 0 480 120" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="456" height="96" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>' +
      '<polygon points="56,22 86,38 86,82 56,98 26,82 26,38" fill="' + accent + '"/>' +
      '<text x="56" y="66" text-anchor="middle" font-size="21" font-weight="800" fill="#ffffff">' + badge + '</text>' +
      T(278, 56, vi, en, { size: 21, weight: 700, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'p7-mirror-angles',
    version: 3,
    minutes: 30,
    summary: q(
      'Vì sao chỉ vài hạt cườm đặt giữa hai gương ghép góc lại biến thành bông hoa đối xứng rực rỡ trong kính vạn hoa?',
      'Why do a few beads between two angled mirrors turn into a vivid symmetric flower inside a kaleidoscope?'
    ),
    terms: [
      { vi: 'ảnh của ảnh', en: 'image of an image', note: q('ảnh do gương thứ nhất tạo ra lại đóng vai trò vật cho gương thứ hai phản xạ tiếp', 'an image formed by one mirror acts as a new object reflected by the second mirror') },
      { vi: 'công thức n = 360°/θ − 1', en: 'formula n = 360°/θ − 1', note: q('đúng cho mọi vị trí đặt vật khi 360°/θ là số chẵn (như 90°, 60°, 45°, 30°)', 'holds for every object position whenever 360°/θ is even (e.g., 90°, 60°, 45°, 30°)') },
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
          'Đặt một viên bi đỏ vào giữa hai chiếc gương phẳng dựng đứng ghép góc với nhau. Nếu con từ từ khép hai gương lại để góc giữa chúng nhỏ dần đi, số lượng ảnh của viên bi mà mắt thấy sẽ thay đổi thế nào?',
          'Place a red bead between two upright plane mirrors meeting at an angle. As you slowly close the mirrors so the angle shrinks, how does the number of bead images change?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Hai gương phẳng ghép góc có một viên bi đỏ ở giữa tạo ra các ảnh nằm trên cùng đường tròn quanh đỉnh gương.', 'Two angled mirrors with a red bead between them creating images along a circle around the hinge.')
        },
        prompt: q('Khi khép góc giữa hai gương phẳng nhỏ dần đi, số lượng ảnh sẽ thay đổi ra sao?', 'As the angle between two plane mirrors gets smaller, how does the image count change?'),
        options: [
          { text: q('Số ảnh tăng lên vì tia sáng phản xạ qua lại giữa hai gương nhiều lần hơn.', 'The image count increases because light bounces between mirrors more times.') },
          { text: q('Số ảnh giảm đi vì khe hở giữa hai mặt gương hẹp lại nên che bớt ánh sáng.', 'The image count decreases because the narrower gap blocks incoming light.') },
          { text: q('Số ảnh luôn giữ nguyên bằng hai vì mỗi chiếc gương chỉ tạo đúng một ảnh.', 'The image count always stays at two since each flat mirror makes one image.') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Ảnh do gương này tạo ra lại làm vật cho gương kia. Khi góc ghép nhỏ đi, vòng tròn 360° chia thành nhiều phần quạt đối xứng hơn nên số ảnh tăng lên.',
          'Right! An image from one mirror acts as an object for the other. Shrinking the angle splits 360° into more symmetric wedges, creating more images.'
        )
      },
      explore: {
        intro: q(
          'Hãy dự đoán số ảnh khi hai gương ghép góc 60° để hiện đúng vị trí hình học của các ảnh phản xạ, rồi đổi qua các góc ghép có 360°/θ chẵn (90°, 60°, 45°, 30°) để kiểm chứng quy tắc.',
          'Predict how many images appear at 60° to reveal their exact reflected geometry, then switch across even-divisor angles (90°, 60°, 45°, 30°) to verify the rule.'
        ),
        widget: 'p7-mirror-angles/kaleidoscope-lab',
        tasks: [
          { id: 'predict-images', auto: true, text: q('Dự đoán đúng số ảnh ở góc 60° (không tính vật thật) để mở khóa toàn bộ vị trí ảnh phản xạ.', 'Predict the image count at 60° (excluding the real object) to reveal all reflected image positions.') },
          { id: 'compare-angles', auto: true, text: q('Thử ít nhất 3 góc ghép có 360°/θ chẵn (90°, 60°, 45°, 30°) để so sánh góc và số ảnh.', 'Test at least 3 even-divisor angles (90°, 60°, 45°, 30°) to compare angles and image counts.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hình học chia vòng 360°, phản xạ chẵn lần và gương song song', '360° sector geometry, even reflections, and parallel mirrors'),
            items: [
              {
                svg: figWhyWedges(),
                alt: q('Chia vòng tròn 360 độ thành các phần quạt đều nhau khi 360 chia theta chẵn: 1 phần chứa vật thật, các phần còn lại chứa ảnh.', 'Splitting 360 degrees into equal wedges when 360/theta is even: 1 holds the real object and the rest hold images.'),
                text: q('Khi 360°/θ là số chẵn, số ảnh ở mọi vị trí vật đều bằng n = 360°/θ − 1.', 'When 360°/θ is even, image count everywhere is n = 360°/θ − 1.')
              },
              {
                svg: figWhyBounce(),
                alt: q('Góc vuông 90 độ cho ảnh phản xạ 2 lần ở góc giữa; hai gương song song tạo dãy ảnh nối tiếp về phía sau.', '90-degree mirrors make a 2-bounce corner image; parallel mirrors form a deep chain.'),
                text: q('Ở góc 90° có ảnh phản xạ 2 lần; hai gương song song tạo nhiều ảnh nối tiếp.', 'At 90° a corner image bounces twice; parallel mirrors create deep chains.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Điều kiện công thức: n = 360°/θ − 1 đúng mọi chỗ khi 360°/θ là số chẵn (90°, 60°, 45°, 30°). Nếu 360°/θ lẻ (như 120°), số ảnh còn tùy vật có nằm trên tia phân giác hay không.',
              'Formula condition: n = 360°/θ − 1 holds everywhere when 360°/θ is even (90°, 60°, 45°, 30°). When 360°/θ is odd (like 120°), the count depends on whether the object sits on the angle bisector.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p7ma-w1',
              type: 'mcq',
              prompt: q('Chỉ có 2 mặt gương phẳng ghép góc với nhau, vì sao đặt 1 viên bi ở giữa lại có thể nhìn thấy 3, 5 hoặc nhiều hơn 2 ảnh?', 'With only 2 flat mirror surfaces joined at an angle, why can 1 bead between them produce 3, 5, or even more images?'),
              options: [
                { text: q('Tia sáng phản xạ qua lại liên tiếp, tạo ra ảnh của ảnh trong gương.', 'Light bounces back and forth repeatedly, forming images of images.'), correct: true, feedback: q('Chính xác! Tia sáng phản xạ qua lại nhiều lần giữa hai gương tạo ra "ảnh của ảnh" liên tiếp.', 'Correct! Light bounces back and forth between the mirrors, creating successive "images of images".') },
                { text: q('Mỗi mặt gương phẳng tự chia đôi bề mặt để tạo nhiều ảnh cùng lúc.', 'Each flat mirror splits its own surface to form extra images at once.'), feedback: q('Một gương phẳng đơn chỉ tạo duy nhất 1 ảnh; nhiều ảnh xuất hiện nhờ hai gương phản xạ ảnh của nhau.', 'A single flat mirror forms only 1 image; extra images come from the two mirrors reflecting each other’s images.') },
                { text: q('Bản lề nối hai gương bẻ cong tia sáng làm viên bi tách thành nhiều ảnh.', 'The mirror hinge bends light rays to split the bead into extra images.'), feedback: q('Bản lề không tạo ảnh; chính hai mặt phẳng gương phản xạ qua lại liên tiếp tạo ra thêm ảnh.', 'The hinge does not form images; repeated reflections between the two flat surfaces do.') },
                { text: q('Viên bi phát sáng mạnh hơn khi đặt trong góc nên tự nhân đôi số ảnh.', 'The bead shines brighter inside a corner and doubles its own images.'), feedback: q('Độ sáng không làm tăng số ảnh; số ảnh tăng do ánh sáng phản xạ nhiều lần giữa hai gương.', 'Brightness never multiplies images; repeated bounces between the two mirrors do.') }
              ],
              explain: q('Ảnh tạo bởi gương thứ nhất đóng vai trò vật sáng đối với gương thứ hai, tạo ra các "ảnh của ảnh" liên tiếp.', 'An image formed by the first mirror serves as an object for the second mirror, creating successive images of images.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('So sánh hai gương ghép góc và hai gương song song kèm công thức n bằng 360 độ chia theta trừ 1 khi 360 chia theta chẵn.', 'Comparison of angled mirrors and parallel mirrors with n = 360°/θ − 1 when 360°/θ is even.')
        },
        keyPoints: [
          {
            svg: figKpCard(BLUE, '360°', 'Góc ghép quyết định số ảnh', 'Angle sets image count'),
            alt: q('Số ảnh phụ thuộc vào góc ghép giữa hai gương phẳng.', 'Image count depends on the hinge angle between mirrors.'),
            text: q('Số ảnh phụ thuộc vào góc ghép hai gương.', 'Image count depends on the hinge angle.')
          },
          {
            svg: figKpCard(GREEN, '90°', 'Phản xạ chẵn khác lẻ lần', 'Even vs odd bounces'),
            alt: q('Ảnh phản xạ chẵn lần khác chiều với ảnh phản xạ lẻ lần.', 'Even-bounce images differ in orientation from odd-bounce images.'),
            text: q('Ảnh phản xạ chẵn lần khác phản xạ lẻ lần.', 'Even-bounce and odd-bounce views differ.')
          },
          {
            svg: figKpCard(AMBER, '||', 'Gương song song: dãy ảnh sâu', 'Parallel: deep image chain'),
            alt: q('Hai gương song song tạo nhiều ảnh nối tiếp nhau.', 'Parallel mirrors create a long series of reflections.'),
            text: q('Hai gương song song tạo nhiều ảnh nối tiếp.', 'Parallel mirrors form a deep image chain.')
          }
        ],
        links: [
          {
            lesson: 'p7-reflection',
            note: q('Ôn lại định luật phản xạ ánh sáng và ảnh đảo trước–sau qua gương phẳng đơn (KHTN 7).', 'Review the law of reflection and front–back reversal in a single plane mirror in Science 7.')
          },
          {
            lesson: 'm6-symmetry',
            note: q('Ôn lại trục đối xứng và tâm đối xứng của hình phẳng trong Toán 6.', 'Review axes and centers of symmetry in Maths 6.')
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
              alt: q('Sơ đồ phản xạ qua hai gương ghép góc 60 độ với chấm đỏ vật thật, chấm xanh dương lẻ lần phản xạ và chấm xanh lá chẵn lần phản xạ cùng nằm trên đường tròn bán kính R.', 'Reflection circle for two 60-degree mirrors with a red object dot, blue odd-bounce dots, and green even-bounce dots all on the same circle of radius R.')
            },
            prompt: q(
              'Ghép Vật lí và Toán học từ sơ đồ phản xạ qua hai gương phẳng: đặc điểm hình học nào dưới đây đúng với vị trí của vật thật và mọi ảnh?',
              'Linking Physics and Maths from the two-mirror reflection diagram: which geometric property holds for the real object and every image?'
            ),
            options: [
              { text: q('Vật thật và mọi ảnh đều cách đều đỉnh gương, cùng nằm trên đường tròn R.', 'The object and all images lie equally far (R) from the hinge on one circle.'), correct: true, feedback: q('Chuẩn xác! Mỗi phép đối xứng qua gương giữ nguyên khoảng cách tới đỉnh gương, nên mọi ảnh đều nằm trên cùng đường tròn bán kính R.', 'Spot on! Each reflection across a mirror preserves distance to the hinge, keeping every image on the same circle of radius R.') },
              { text: q('Ảnh sau mỗi lần phản xạ lại lùi xa đỉnh gương gấp đôi so với ảnh trước.', 'Each successive reflection pushes the image twice as far from the hinge.'), feedback: q('Gương phẳng tạo ảnh đối xứng qua mặt gương nên khoảng cách tới đỉnh gương luôn giữ nguyên bằng R.', 'Plane mirrors reflect symmetrically across the mirror line, keeping the distance to the hinge fixed at R.') },
              { text: q('Chỉ các ảnh phản xạ lẻ lần nằm trên đường tròn, còn ảnh chẵn nằm ở tâm.', 'Only odd-bounce images lie on the circle while even-bounce ones hit center.'), feedback: q('Cả ảnh phản xạ lẻ (xanh dương) lẫn phản xạ chẵn (xanh lá) đều nằm đúng trên đường tròn bán kính R.', 'Both odd-bounce (blue) and even-bounce (green) images lie right on the same circle of radius R.') },
              { text: q('Các ảnh xếp dọc một đường thẳng đứng đi qua vật chứ không theo đường tròn.', 'All images line up along a vertical straight line rather than on a circle.'), feedback: q('Vì hai gương ghép góc gặp nhau tại một đỉnh, phép phản xạ liên tiếp xếp các ảnh quanh đường tròn tâm tại đỉnh gương.', 'Because the mirrors meet at a vertex, repeated reflections arrange images around a circle centered at that hinge.') }
            ],
            explain: q('Phép đối xứng qua hai đường gương cắt nhau tại đỉnh bảo toàn khoảng cách R tới đỉnh, nên vật và mọi ảnh đều nằm trên cùng một đường tròn.', 'Reflections across two mirrors meeting at a hinge preserve distance R to the hinge, placing the object and all images on one circle.')
          },
          {
            id: 'p7ma-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một ống kính vạn hoa ghép hai thanh gương phẳng tạo góc nhọn θ = 30° (360°/30° = 12 là số chẵn). Đặt một hạt cườm vào giữa hai gương, em sẽ thấy bao nhiêu ảnh của hạt cườm (không tính hạt cườm thật)?',
              'A kaleidoscope joins two flat mirrors at θ = 30° (360°/30° = 12, even). Placing one bead between them produces how many images of the bead (excluding the real bead)?'
            ),
            answer: 11,
            unit: q('ảnh', 'images'),
            wrongFeedback: q('Tính n = 360 / 30 − 1 = 12 − 1 = 11 ảnh.', 'Calculate n = 360 / 30 − 1 = 12 − 1 = 11 images.'),
            explain: q('360° chia 30° được 12 phần quạt (chẵn); trừ 1 phần chứa hạt cườm thật còn lại 11 ảnh.', '360° divided by 30° gives 12 wedges (even); subtracting 1 for the real bead leaves 11 images.')
          },
          {
            id: 'p7ma-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Đứng giữa hai gương song song trong tiệm cắt tóc, Lan nói: "Các ảnh càng ở sâu càng bé lại chứng tỏ mỗi lần phản xạ gương phẳng đã thu nhỏ vật đi!" Nhận xét của Lan sai ở đâu?',
              'Standing between two parallel barbershop mirrors, Lan says: "Deeper images look smaller, proving each bounce shrinks the image!" Where is Lan mistaken?'
            ),
            options: [
              { text: q('Ảnh qua gương phẳng luôn bằng vật; ảnh sâu trông nhỏ vì nằm ở xa mắt hơn.', 'Plane-mirror images always match true size; deeper ones look smaller due to distance.'), correct: true, feedback: q('Chính xác! Ảnh qua gương phẳng luôn có kích thước bằng vật thật; ảnh càng sâu nằm càng xa mắt nên góc nhìn nhỏ hơn.', 'Correct! Flat mirrors always keep true size; deeper images lie farther from your eyes, so they look smaller.') },
              { text: q('Gương phẳng đúng là thu nhỏ ảnh đi một nửa sau mỗi hai lần phản xạ liên tiếp.', 'Flat mirrors really do shrink each image in half after every two bounces.'), feedback: q('Gương phẳng không bao giờ làm thay đổi kích thước thật của ảnh; ảnh luôn bằng vật.', 'Plane mirrors never alter true image size; every image equals the object’s size.') },
              { text: q('Chỉ ảnh đầu tiên bằng vật thật, còn mọi ảnh phía sau đều nhỏ hơn vật thật.', 'Only the first image matches object size while all deeper images shrink.'), feedback: q('Ảnh của ảnh qua gương phẳng vẫn đối xứng bằng vật trước đó nên mọi ảnh đều bằng kích thước vật thật.', 'Each image of an image keeps equal size across a flat mirror, so every image matches the real object.') },
              { text: q('Ảnh trông nhỏ đi vì hai gương song song tự uốn cong nhẹ về phía sau lưng.', 'Images look smaller because facing parallel mirrors curve slightly backward.'), feedback: q('Hai gương vẫn hoàn toàn phẳng; ảnh trông nhỏ dần thuần túy do khoảng cách từ ảnh tới mắt tăng dần.', 'Both mirrors remain flat; deeper images look smaller simply because their distance from your eye increases.') }
            ],
            explain: q('Ảnh tạo bởi gương phẳng luôn có kích thước bằng vật; các ảnh sâu trông nhỏ dần vì chúng ở xa mắt người quan sát hơn.', 'Plane-mirror images always equal the object’s size; deeper images appear smaller purely because they sit farther away.')
          },
          {
            id: 'p7ma-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Huy muốn ghép hai gương tạo đúng 9 ảnh của một ngôi sao giấy (cộng ngôi sao thật thành hoa 10 cánh đối xứng, 10 là số chẵn). Huy cần đặt góc giữa hai gương bằng bao nhiêu độ?',
              'Huy wants two hinged mirrors to form exactly 9 images of a paper star (making a 10-point symmetric flower with the real star, 10 even). What angle in degrees should he set?'
            ),
            answer: 36,
            unit: q('°', '°'),
            wrongFeedback: q('Tổng số phần quạt là 9 + 1 = 10, nên θ = 360° / 10 = 36°.', 'Total wedges equal 9 + 1 = 10, so θ = 360° / 10 = 36°.'),
            explain: q('Để có 9 ảnh cần 9 + 1 = 10 phần quạt trên vòng tròn 360°, suy ra góc ghép θ = 360° / 10 = 36°.', 'Nine images need 9 + 1 = 10 wedges around 360°, giving hinge angle θ = 360° / 10 = 36°.')
          },
          {
            id: 'p7ma-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Con đứng trước hai gương ghép vuông góc 90° và giơ tay phải lên vẫy chào. Khi nhìn vào ảnh ở chính giữa đường ghép góc, con thấy ảnh đó có đặc điểm gì khác với khi soi một gương phẳng đơn?',
              'Standing before two mirrors joined at 90°, you raise your right hand to wave. Looking at the middle corner image, how does it differ from looking in a single flat mirror?'
            ),
            options: [
              { text: q('Ảnh ở giữa qua 2 lần phản xạ nên không trông như bị đảo trái–phải.', 'It forms via 2 reflections, so it no longer appears left–right reversed.'), correct: true, feedback: q('Tuyệt vời! Phản xạ 2 lần liên tiếp khử sự đảo trước–sau của gương đơn, nên ảnh ở góc 90° cho thấy đúng chiều thuận khi con giơ tay phải.', 'Great! Two successive reflections cancel the single mirror’s front–back reversal, showing a true unreversed view when you raise your right hand.') },
              { text: q('Ảnh ở giữa bị lộn ngược từ trên xuống dưới vì gương vuông góc đảo dọc.', 'The middle image flips upside down because 90° mirrors invert vertically.'), feedback: q('Hai gương dựng thẳng đứng chỉ phản xạ theo phương ngang nên không làm lộn ngược đầu – chân.', 'Vertical mirrors only reflect horizontally and never flip head-to-toe.') },
              { text: q('Ảnh ở giữa vẫn trông như bị đảo trái–phải y hệt khi soi một gương đơn.', 'The middle image still appears left–right reversed like a single mirror.'), feedback: q('Ảnh 1 lần phản xạ mới trông như bị đảo trái–phải; ảnh ở góc giữa qua 2 lần phản xạ nên trở lại thuận chiều.', 'Single-bounce images appear reversed, whereas the 2-bounce corner image returns to normal orientation.') },
              { text: q('Ảnh ở giữa lớn gấp đôi kích thước thật vì cộng gộp từ cả hai gương.', 'The middle image doubles in size because it combines both flat mirrors.'), feedback: q('Ảnh qua hệ gương phẳng luôn giữ nguyên kích thước bằng vật thật.', 'Images formed by flat mirrors always match the true size of the object.') }
            ],
            explain: q('Ảnh ở chính giữa góc gương 90° trải qua 2 lần phản xạ liên tiếp nên khử sự đảo chiều của gương đơn và không trông như bị đảo trái–phải.', 'The corner image in 90° mirrors undergoes 2 reflections, cancelling single-mirror reversal so it does not appear left–right reversed.')
          },
          {
            id: 'p7ma-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Giữa hai tấm gương lớn treo song song đối diện nhau trong tiệm cắt tóc, ta thấy hàng ảnh kéo dài rất sâu nhưng càng vào trong ảnh càng tối và mờ dần. Nguyên nhân vật lí chính là gì?',
              'Between two large parallel facing mirrors in a barbershop, a tunnel of images stretches deep, yet deeper images grow darker and dimmer. What is the main physical cause?'
            ),
            options: [
              { text: q('Mỗi lần phản xạ mặt gương đều hấp thụ một phần ánh sáng nên tối dần.', 'Each bounce absorbs a fraction of the light, so deeper images grow dimmer.'), correct: true, feedback: q('Chính xác! Không có gương thực tế nào phản xạ 100% ánh sáng; hao hụt tích lũy làm các ảnh sâu tối dần.', 'Correct! No real mirror reflects 100% of light; accumulated loss makes deeper images fade.') },
              { text: q('Gương phẳng vẫn phản xạ 100% ánh sáng nhưng ảnh xa tự tối màu dần.', 'Flat mirrors still reflect 100% of light, yet distant images darken alone.'), feedback: q('Trong phòng sáng, sự tối dần rõ rệt của các ảnh nối tiếp chủ yếu do mặt gương hấp thụ một phần ánh sáng ở mỗi lần phản xạ.', 'In a lit room, rapid dimming across successive images happens mainly because the mirror absorbs part of the light at each bounce.') },
              { text: q('Mỗi lần phản xạ làm ảnh nhỏ đi một nửa nên mắt khó phân biệt màu sắc.', 'Each reflection halves image size so eyes lose clear color perception.'), feedback: q('Ảnh qua gương phẳng luôn bằng kích thước vật; trông nhỏ đi là do khoảng cách nhìn xa dần, còn tối đi do hao hụt ánh sáng.', 'Plane-mirror images keep true size; they look smaller only because they are farther, and dimmer due to reflection loss.') },
              { text: q('Ánh sáng bị không khí giữa hai gương chắn hết sau đúng 2 lần phản xạ.', 'Air between the mirrors blocks all remaining light after just 2 bounces.'), feedback: q('Không khí trong phòng rất trong suốt; chính sự hấp thụ tích lũy trên lớp kính và tráng bạc của gương làm ảnh mờ dần.', 'Room air is very transparent; accumulated absorption on the glass and silver coating dims deeper images.') }
            ],
            explain: q('Mỗi lần phản xạ trên mặt gương thực tế đều bị hấp thụ một phần ánh sáng, khiến các ảnh càng sâu càng tối và mờ dần.', 'Every reflection on a real mirror absorbs some light, making deeper reflections progressively dimmer.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức hai gương ghép góc và gương song song vào thiết kế kính vạn hoa và các tình huống thực tế.', 'Apply angled and parallel mirrors to kaleidoscope design and everyday setups.'),
        questions: [
          {
            id: 'p7ma-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Sau khi cắt tóc xong, thợ cắt tóc muốn cho con xem phần tóc phía sau gáy. Với tấm gương lớn treo trước mặt, người thợ cần cầm chiếc gương nhỏ đặt thế nào?',
              'After a haircut, the barber wants to show you the back of your neck. With a large wall mirror in front of you, how should the barber hold a small hand mirror?'
            ),
            options: [
              { text: q('Cầm gương nhỏ phía sau gáy, quay mặt gương hướng về gương lớn trước mặt.', 'Hold the small mirror behind your neck facing toward the front mirror.'), correct: true, feedback: q('Chính xác! Ánh sáng từ sau gáy phản xạ ở gương nhỏ phía sau rồi phản xạ tiếp ở gương lớn trước mặt để đi vào mắt con.', 'Correct! Light from the back of your neck bounces off the rear hand mirror to the front wall mirror and into your eyes.') },
              { text: q('Đặt gương nhỏ sát bên cạnh gương lớn trước mặt và xoay cùng hướng với nó.', 'Hold the small mirror right beside the front mirror facing the same way.'), feedback: q('Cả hai gương cùng nằm trước mặt thì đều chỉ soi phần mặt trước, không hứng được ánh sáng từ sau gáy.', 'If both mirrors sit in front of you, neither catches light coming from behind your neck.') },
              { text: q('Cầm gương nhỏ phía sau gáy nhưng quay mặt gương hướng về bức tường sau.', 'Hold the small mirror behind your neck with its face toward the back wall.'), feedback: q('Mặt phản xạ phải hướng về phía gáy và gương lớn trước mặt mới đưa tia sáng về mắt con được.', 'The reflective face must point toward your neck and the front mirror to send light to your eyes.') },
              { text: q('Đứng lùi thật xa khỏi gương lớn trước mặt để tự nhìn thấy phần sau gáy.', 'Step much farther back from the front mirror to view the back of your neck.'), feedback: q('Với một gương phẳng đơn ở trước mặt, dù đứng xa bao nhiêu tia sáng từ sau gáy vẫn không tới được mặt gương.', 'With only one front mirror, stepping back still cannot send light from behind your head to the mirror.') }
            ],
            explain: q('Đặt gương nhỏ sau gáy hướng về gương lớn trước mặt giúp ánh sáng phản xạ 2 lần liên tiếp (tạo ảnh của ảnh) truyền thẳng tới mắt.', 'Holding a small mirror behind your neck facing the front mirror creates a double-bounce image of the back of your head.')
          },
          {
            id: 'p7ma-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Khi xoay nhẹ ống kính vạn hoa, các hạt cườm bên trong rơi lộn xộn bất kì nhưng nhìn qua lỗ ngắm ta vẫn luôn thấy một bông hoa có tính đối xứng quay rất đều. Vì sao lại như vậy?',
              'When you gently turn a kaleidoscope, the beads tumble into a random pile, yet looking through the eyepiece you still see a neat rotationally symmetric flower. Why?'
            ),
            options: [
              { text: q('Hệ gương ghép góc đều phản xạ lặp cụm cườm thật quanh vòng 360°.', 'The evenly angled mirrors reflect the real bead pile around 360°.'), correct: true, feedback: q('Chuẩn xác! Dù cụm cườm thật xếp ngẫu nhiên trong 1 phần quạt, phép phản xạ qua các gương ghép góc nhân bản nó đều khắp vòng 360°.', 'Spot on! Even though the real beads lie randomly in one wedge, mirror reflections copy them symmetrically around the full 360°.') },
              { text: q('Các hạt cườm tự trượt vào các rãnh đối xứng có sẵn ở đáy ống kính.', 'The beads slide into pre-cut symmetric grooves at the tube bottom.'), feedback: q('Ngăn đựng cườm chỉ là hộp phẳng không chia rãnh; chính các mặt gương ghép góc tạo ra bông hoa đối xứng.', 'The bead chamber is flat without grooves; the angled mirrors create the symmetric flower.') },
              { text: q('Các hạt cườm được dán cố định sẵn thành 6 cụm giống nhau ở đáy ống.', 'The beads are glued down into 6 identical clusters at the bottom.'), feedback: q('Các hạt cườm chuyển động tự do nên mỗi lần xoay lại cho ra một hoa văn mới nhưng vẫn luôn đối xứng.', 'The beads tumble freely, producing a brand-new yet always symmetric pattern on every turn.') },
              { text: q('Đầu ống ngắm dùng kính màu in sẵn họa tiết bông hoa 6 cánh cố định.', 'The eyepiece uses colored glass pre-printed with a 6-petal flower.'), feedback: q('Đầu ngắm chỉ là tấm kính trong bảo vệ mắt; hoa văn đổi liên tục theo hạt cườm và đối xứng nhờ gương ghép góc.', 'The eyepiece is plain clear glass; the changing symmetric flower comes from reflections of the tumbling beads.') }
            ],
            explain: q('Hệ gương ghép góc đều phản xạ lặp lại cụm cườm thật sang mọi phần quạt quanh tâm, biến sắp xếp ngẫu nhiên thành hoa văn đối xứng quay.', 'Angled mirrors repeatedly reflect the single random cluster into every wedge around the center, creating rotational symmetry.')
          },
          {
            id: 'p7ma-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trong giờ STEM, nhóm con dán 3 thanh gương phẳng có bề rộng bằng nhau ghép kín thành một ống lăng trụ tam giác đều để làm kính vạn hoa. Góc trong giữa mỗi cặp gương kề nhau bằng bao nhiêu độ?',
              'In STEM class, your team tapes 3 equal-width flat mirror strips into a closed equilateral triangular prism for a kaleidoscope. What is the interior angle between each pair of adjacent mirrors?'
            ),
            options: [
              { text: q('60°, vì tổng ba góc tam giác bằng 180° nên mỗi góc bằng 180° / 3.', '60°, since triangle angles sum to 180° so each corner is 180° / 3.'), correct: true, feedback: q('Chính xác! Tổng 3 góc tam giác là 180°, chia đều cho 3 góc bằng nhau được 60°, đồng thời 360°/60° = 6 là số chẵn nên họa tiết rất đều.', 'Correct! A triangle’s angles sum to 180°, giving 60° per corner, and 360°/60° = 6 (even) creates crisp symmetry.') },
              { text: q('90°, vì hai thanh gương luôn phải ghép vuông góc mới khép kín ống.', '90°, because flat mirrors must meet at right angles to close a tube.'), feedback: q('Ba góc 90° có tổng 270°, không thể khép kín thành một tam giác (chỉ có tổng 180°).', 'Three 90° angles sum to 270°, which cannot close into a 180° triangle.') },
              { text: q('120°, vì lấy vòng tròn 360° chia đều cho 3 thanh gương được 120°.', '120°, because dividing a 360° circle by 3 mirror strips gives 120°.'), feedback: q('Tổng ba góc trong một tam giác là 180° (chứ không phải 360°), nên mỗi góc tam giác đều là 60°.', 'Interior angles of a triangle sum to 180° (not 360°), so each corner is 60°.') },
              { text: q('45°, vì góc càng nhọn thì ba thanh gương ghép lại càng khít nhau.', '45°, because sharper corners fit the three mirror strips together.'), feedback: q('Ba góc 45° chỉ có tổng 135°, thiếu so với 180° nên không khép thành tam giác.', 'Three 45° angles total only 135°, short of the 180° needed for a closed triangle.') }
            ],
            explain: q('Tam giác đều có mỗi góc trong bằng 180°/3 = 60° (và 360°/60° = 6 chẵn nên tạo hoa văn đối xứng khép kín).', 'An equilateral triangle has 180°/3 = 60° corners (and even 360°/60° = 6 produces seamless symmetry).')
          },
          {
            id: 'p7ma-a4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nam ghi vào báo cáo thí nghiệm hai gương vuông góc 90°: "Ảnh ở chính giữa đường ghép góc vẫn trông như bị đảo trái–phải hệt gương đơn; và khi kéo viên bi ra xa đỉnh gương hơn thì các ảnh lại chạy gần vào đỉnh gương hơn." Nam mắc hai lỗi sai nào?',
              'Nam writes about two 90° mirrors: "The center corner image still appears left–right reversed just like a single mirror; and moving the bead farther from the hinge pulls the images closer to the hinge." Which two errors did Nam make?'
            ),
            options: [
              { text: q('Ảnh góc 90° không trông như đảo trái–phải và luôn cách đỉnh bằng vật thật.', 'The 90° corner image is unreversed and stays at the object’s distance.'), correct: true, feedback: q('Chuẩn không cần chỉnh! Con đã bắt trúng cả tính thuận chiều của ảnh phản xạ chẵn lẫn tính bảo toàn khoảng cách tới đỉnh gương.', 'Spot on! You caught both the unreversed double-bounce corner image and the preserved distance to the hinge.') },
              { text: q('Ảnh góc 90° đúng là vẫn bị đảo trái–phải, chỉ sai ở chỗ ảnh bị biến mất.', 'The 90° corner image really looks reversed; moving only hides images.'), feedback: q('Ảnh ở góc giữa phản xạ 2 lần nên không trông như bị đảo trái–phải, và kéo vật ra xa chỉ làm bán kính đường tròn chứa ảnh lớn hơn.', 'The 2-bounce corner image is unreversed, and moving the bead farther simply enlarges the circle of images.') },
              { text: q('Ảnh góc 90° bị lộn ngược đầu–chân và khoảng cách ảnh tới đỉnh giảm nửa.', 'The 90° corner image flips upside down and its distance halves.'), feedback: q('Hai gương thẳng đứng không lộn ngược đầu–chân, và phép đối xứng giữ nguyên khoảng cách tới đỉnh gương.', 'Vertical mirrors never flip upside down, and reflection symmetry preserves distance to the hinge.') },
              { text: q('Cả hai nhận xét của Nam đều đúng khi viên bi đặt lệch khỏi tia phân giác.', 'Both claims become true whenever the bead sits off the 90° bisector.'), feedback: q('Dù đặt vật ở đâu trong góc 90°, ảnh phản xạ 2 lần vẫn thuận chiều và mọi ảnh vẫn nằm trên cùng đường tròn bán kính bằng khoảng cách vật tới đỉnh.', 'Anywhere inside 90°, the 2-bounce image stays unreversed and all images stay at the object’s exact distance from the hinge.') }
            ],
            explain: q('Ảnh ở góc giữa hệ gương 90° trải qua 2 lần phản xạ nên không trông như bị đảo trái–phải, và phép đối xứng gương luôn giữ khoảng cách từ ảnh tới đỉnh bằng khoảng cách từ vật tới đỉnh.', 'The 90° corner image undergoes 2 reflections so it does not appear left–right reversed, and mirror symmetry keeps every image at the same distance from the hinge as the object.')
          }
        ],
        mission: q(
          'Dựng hai chiếc gương cầm tay vuông góc 90° trên mặt bàn, đặt một cục tẩy nhỏ ở giữa rồi đếm số ảnh; sau đó thử giơ ngón tay trước góc ghép 90° để so ảnh ở giữa với gương đơn.',
          'Stand two hand mirrors at 90° on a desk with a small eraser between them and count the images; then raise a finger before the 90° corner to compare the middle image with a single mirror.'
        )
      },
      review: {
        cards: [
          { id: 'p7ma-r1', front: q('Công thức n = 360° / θ − 1 đúng cho mọi vị trí đặt vật khi nào?', 'When does the formula n = 360° / θ − 1 hold for every object position?'), back: q('Khi 360° / θ là một số chẵn (như 90°, 60°, 45°, 30°); ta trừ 1 vì có 1 phần quạt chứa vật thật.', 'Whenever 360° / θ is an even integer (e.g., 90°, 60°, 45°, 30°); subtract 1 for the real object.') },
          { id: 'p7ma-r2', front: q('Khi khép góc giữa hai gương phẳng nhỏ dần đi, số ảnh thay đổi thế nào?', 'How does image count change as you close the angle between two mirrors?'), back: q('Số ảnh tăng lên vì vòng tròn 360° chia được thành nhiều phần quạt đối xứng hơn.', 'Image count increases because 360° splits into more symmetric wedges.') },
          { id: 'p7ma-r3', front: q('Vì sao vật thật và tất cả các ảnh trong hai gương ghép góc cùng nằm trên một đường tròn?', 'Why do the real object and all images in angled mirrors lie on the same circle?'), back: q('Vì mỗi phép phản xạ qua gương giữ nguyên khoảng cách từ điểm tới đỉnh ghép hai gương.', 'Because each reflection across a mirror preserves distance to the mirror hinge.') },
          { id: 'p7ma-r4', front: q('Ảnh ở giữa trong hệ hai gương vuông góc 90° có trông như bị đảo trái–phải không?', 'Does the center image in a 90° mirror pair appear left–right reversed?'), back: q('Không, vì ảnh đó trải qua 2 lần phản xạ liên tiếp nên khử sự đảo trước–sau của gương đơn.', 'No, because it undergoes 2 reflections, cancelling the single mirror’s front–back reversal.') },
          { id: 'p7ma-r5', front: q('Vì sao dãy ảnh trong hai gương song song càng vào sâu càng tối và mờ dần?', 'Why do deeper images between parallel mirrors grow darker and dimmer?'), back: q('Vì gương thực tế không phản xạ 100% ánh sáng; mỗi lần phản xạ đều hấp thụ và hao hụt một phần.', 'Because real mirrors reflect under 100% of light, losing a bit of brightness at every bounce.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
