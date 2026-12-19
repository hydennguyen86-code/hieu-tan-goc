/* p6-earth-moon-scale — Trái Đất và Mặt Trăng cách nhau bao xa?
 * Liên môn: KHTN 6 (Bài 53 Mặt Trăng, Bài 54 Hệ Mặt Trời — KNTT) × Toán 6 (Số thập phân, làm tròn, tỉ số).
 * Nguồn số liệu: NASA Planetary Fact Sheet - Metric (2026) & NASA Moon Fact Sheet (2024).
 *   Đường kính trung bình Trái Đất ≈ 12 742 km, Mặt Trăng ≈ 3 474 km (≈ 0,27 lần),
 *   Khoảng cách trung bình tâm–tâm ≈ 384 400 km (≈ 30 lần đường kính Trái Đất; biến thiên ~363 300–405 500 km).
 * Bộ vật mẫu thống nhất toàn bài (Luật 69): bóng bàn ≈ 4 cm, quả chanh ≈ 5,5 cm, quả cam ≈ 7,5 cm.
 * Luật 21, 76 & 77: mọi KL.svg.t trong hình dùng size ≥ 18; ảnh khối Vì sao thu viewBox 400 và size ≥ 21.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', SPACE = '#0f172a', SLATE = '#475569';
  var BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="16" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook: Phòng học 8 m với quả cầu Trái Đất 20 cm ở đầu trái và dấu hỏi cho vị trí Mặt Trăng */
  function figHook() {
    var s = [
      T(320, 34, 'Mô hình góc khoa học trong lớp 8 m', 'Science corner model in an 8 m room', { size: 22, weight: 800, fill: '#f8fafc' }),
      '<rect x="28" y="84" width="584" height="126" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="2" stroke-dasharray="8 6"/>',
      '<circle cx="84" cy="148" r="24" fill="#3b82f6" stroke="#bfdbfe" stroke-width="2.5"/>',
      '<line x1="116" y1="148" x2="504" y2="148" stroke="#fde047" stroke-width="3" stroke-dasharray="7 5"/>',
      '<circle cx="536" cy="148" r="14" fill="none" stroke="#fde047" stroke-width="2.5" stroke-dasharray="4 3"/>',
      '<text x="536" y="156" text-anchor="middle" font-size="22" font-weight="800" fill="#fde047">?</text>',
      T(320, 246, 'Trái Đất 20 cm — đặt Mặt Trăng xa bao nhiêu?', '20 cm Earth — how far away is the Moon?', { size: 22, weight: 800, fill: '#7dd3fc' })
    ];
    return svgWrap(640, 290, s.join(''), SPACE);
  }

  /* Why 1 (Luật 77): viewBox 400×278, size 21 (21 * 340 / 400 = 17.85 >= 17.5). Tỉ lệ thật 1 : 0.273 (r 55 vs 15). */
  function figWhySize() {
    var s = [
      T(200, 32, 'Mặt Trăng ≈ 0,27 lần Trái Đất', 'Moon ≈ 0.27 × Earth diameter', { size: 21, weight: 800, fill: INK }),
      '<circle cx="108" cy="146" r="55" fill="#2563eb" stroke="#1e40af" stroke-width="2.5" data-scale-r="earth"/>',
      '<circle cx="298" cy="146" r="15" fill="#cbd5e1" stroke="#475569" stroke-width="2.2" data-scale-r="moon"/>',
      T(108, 232, 'Trái Đất', 'Earth ~12,742 km', { size: 21, weight: 800, fill: BLUE }),
      T(298, 232, 'Mặt Trăng', 'Moon ~3,474 km', { size: 21, weight: 800, fill: SLATE })
    ];
    return svgWrap(400, 278, s.join(''));
  }

  /* Why 2 (Luật 70 & 77): viewBox 400×256, size 21. Thanh khoảng cách đúng tỉ lệ 30.17× đường kính Trái Đất!
   * Earth r = 5 px (D = 10 px) tại x = 48; Moon r = 1.4 px tại x = 48 + 30.17 * 10 = 349.7 px. */
  function figWhyDist() {
    var s = [
      T(200, 32, 'Khoảng cách ≈ 30 lần Trái Đất', 'Gap ≈ 30 Earth diameters', { size: 21, weight: 800, fill: '#f8fafc' }),
      '<line x1="48" y1="126" x2="349.7" y2="126" stroke="#fde047" stroke-width="2.4" stroke-dasharray="6 4" data-scale-gap="true"/>',
      '<circle cx="48" cy="126" r="5" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1.2" data-true-earth="1"/>',
      '<circle cx="349.7" cy="126" r="1.4" fill="#e2e8f0" stroke="#ffffff" stroke-width="0.9" data-true-moon="1"/>',
      T(200, 174, '384 400 km (≈ 30 × 12 742)', '384,400 km (≈ 30 × 12,742)', { size: 21, weight: 800, fill: '#fde047' }),
      T(200, 224, 'Vẽ thật thì hai cầu rất nhỏ', 'At true scale both look tiny', { size: 21, weight: 700, fill: '#94a3b8' })
    ];
    return svgWrap(400, 256, s.join(''), SPACE);
  }

  /* Connect (Vòng 3, Luật 74): So sánh xếp hàng quả cầu Trái Đất (≈ 30 quả) với xếp hàng quả cầu Mặt Trăng (? quả)
   * trên cùng khoảng cách 384 400 km — tách hẳn Bước 2 của widget (vừa phòng học 8 m). */
  function figConnect() {
    var s = [
      T(320, 34, 'Cùng khoảng cách 384 400 km: xếp bao nhiêu quả cầu?', 'Same 384,400 km gap: how many spheres fit?', { size: 22, weight: 800, fill: INK }),
      /* Hàng 1: Xếp nối tiếp Trái Đất (12 742 km) -> ~30 quả */
      '<rect x="36" y="84" width="568" height="84" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      '<line x1="56" y1="112" x2="584" y2="112" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="10 6"/>',
      '<circle cx="72" cy="112" r="12" fill="' + BLUE + '"/>',
      '<circle cx="98" cy="112" r="12" fill="' + BLUE + '"/>',
      '<circle cx="124" cy="112" r="12" fill="' + BLUE + '"/>',
      '<circle cx="568" cy="112" r="12" fill="' + BLUE + '"/>',
      T(320, 148, 'Xếp Trái Đất (12 742 km): khoảng 30 quả', 'Lining up Earths (12,742 km): ~30 spheres', { size: 20, weight: 800, fill: BLUE }),
      /* Hàng 2: Xếp nối tiếp Mặt Trăng (3 474 km) -> ? quả */
      '<rect x="36" y="186" width="568" height="84" rx="12" fill="#f1f5f9" stroke="' + SLATE + '" stroke-width="2"/>',
      '<line x1="56" y1="214" x2="584" y2="214" stroke="' + SLATE + '" stroke-width="2.5" stroke-dasharray="6 4"/>',
      '<circle cx="64" cy="214" r="5" fill="#64748b"/>',
      '<circle cx="76" cy="214" r="5" fill="#64748b"/>',
      '<circle cx="88" cy="214" r="5" fill="#64748b"/>',
      '<circle cx="100" cy="214" r="5" fill="#64748b"/>',
      '<circle cx="574" cy="214" r="5" fill="#64748b"/>',
      T(320, 250, 'Xếp Mặt Trăng (3 474 km): khoảng ? quả', 'Lining up Moons (3,474 km): about ? spheres', { size: 20, weight: 800, fill: INK })
    ];
    return svgWrap(640, 294, s.join(''));
  }

  /* Summary map: 3 dải ngang (Luật 61 & Luật 52 — dải 3 không lộ đáp án p3) */
  function figSummaryMap() {
    var s = [
      T(320, 34, 'Bản đồ: Tỉ lệ Trái Đất – Mặt Trăng', 'Map: Earth – Moon True Scale', { size: 23, weight: 800, fill: INK }),
      '<rect x="24" y="84" width="592" height="84" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(320, 120, 'KHTN 6: Kích thước & khoảng cách thật', 'Science 6: Real sizes & distance', { size: 22, weight: 800, fill: BLUE }),
      '<rect x="24" y="186" width="592" height="84" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(320, 222, 'Toán 6: Tỉ số, số thập phân & làm tròn', 'Maths 6: Ratios, decimals & rounding', { size: 22, weight: 800, fill: GREEN }),
      '<rect x="24" y="288" width="592" height="84" rx="14" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>',
      T(320, 324, 'Chọn vật mẫu phù hợp không gian bày', 'Pick model objects that fit your space', { size: 22, weight: 800, fill: AMBER })
    ];
    return svgWrap(640, 396, s.join(''));
  }

  /* KeyPoint card: viên thuốc màu bên trái + chữ trung tính (Luật 52, 61, 76) */
  function figKpCard(accent, bg, vi, en) {
    return '<svg viewBox="0 0 560 112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="536" height="88" rx="18" fill="' + bg + '" stroke="' + accent + '" stroke-width="2.5"/>' +
      '<rect x="26" y="34" width="16" height="44" rx="8" fill="' + accent + '"/>' +
      T(296, 52, vi, en, { size: 24, weight: 800, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'p6-earth-moon-scale',
    version: 3,
    minutes: 30,
    summary: q(
      'Nếu thu nhỏ Trái Đất thành quả bóng 20 cm đặt ở góc lớp, cần chọn vật nào làm Mặt Trăng và đặt xa bao nhiêu để giữ đúng một tỉ lệ?',
      'If you shrink Earth to a 20 cm classroom ball, which object matches the Moon and how far away must it sit on one true scale?'
    ),
    terms: [
      { vi: 'tỉ lệ mô hình', en: 'model scale', note: q('tỉ số giữa kích thước trong mô hình và kích thước thật', 'ratio of model size to real size') },
      { vi: 'đường kính trung bình', en: 'mean diameter', note: q('Trái Đất ≈ 12 742 km, Mặt Trăng ≈ 3 474 km (bằng khoảng 0,27 hay gần 1/4 Trái Đất)', 'Earth ≈ 12,742 km, Moon ≈ 3,474 km (about 0.27 or roughly 1/4 of Earth)') },
      { vi: 'khoảng cách trung bình', en: 'mean distance', note: q('từ tâm Trái Đất tới tâm Mặt Trăng ≈ 384 400 km (gấp ~30 lần đường kính Trái Đất)', 'center-to-center Earth–Moon gap ≈ 384,400 km (~30 Earth diameters)') },
      { vi: 'hình minh họa không đúng tỉ lệ', en: 'not-to-scale diagram', note: q('hình sách giáo khoa phóng to Trái Đất và Mặt Trăng lại gần nhau để học sinh dễ quan sát hình dạng', 'textbook drawings enlarge and crowd Earth and Moon so their shapes are easy to inspect') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Trái Đất nhìn từ Mặt Trăng', en: 'Earth seen from the Moon' }, url: 'https://www.youtube.com/watch?v=VKOgo9pE0yc' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Các hành tinh có xếp vừa tới Mặt Trăng?', en: 'Do the planets fit between Earth and Moon?' }, url: 'https://www.youtube.com/watch?v=qxQXA8LV4Lg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('To scale: Earth and Moon distance (tiếng Anh)', 'To scale: Earth and Moon distance (English)'), url: search('earth moon distance to scale model classroom') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How far away is the Moon really? (tiếng Anh)', 'How far away is the Moon really? (English)'), url: search('how far away is the moon really scale science kids') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Nhóm con dựng mô hình Trái Đất – Mặt Trăng cho góc khoa học của lớp dài 8 m. Nếu chọn quả bóng đường kính 20 cm làm Trái Đất, cần đặt mô hình Mặt Trăng cách bao xa để giữ đúng một tỉ lệ duy nhất?',
          'Your team builds an Earth–Moon model for an 8 m classroom. If a 20 cm ball represents Earth, how far away must the Moon sit to keep one true scale?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Phòng học dài 8 m có quả cầu Trái Đất 20 cm ở một đầu và dấu hỏi tìm khoảng cách đặt Mặt Trăng.', 'An 8 m classroom with a 20 cm Earth ball at one end and a question mark for the Moon distance.')
        },
        prompt: q('Theo đúng một tỉ lệ duy nhất, quả cầu Mặt Trăng phải đặt cách quả cầu Trái Đất 20 cm khoảng bao nhiêu?', 'On one unified scale, about how far from the 20 cm Earth ball must the Moon sit?'),
        options: [
          { text: q('Khoảng 20 cm — ngay sát cạnh như hình vẽ trong sách giáo khoa.', 'About 20 cm — right next to Earth like in textbook drawings.') },
          { text: q('Khoảng 6 m — gấp khoảng 30 lần đường kính quả bóng Trái Đất.', 'About 6 m — roughly 30 times the diameter of the Earth ball.') },
          { text: q('Khoảng 60 cm — chỉ gấp 3 lần đường kính quả bóng Trái Đất.', 'About 60 cm — just 3 times the diameter of the Earth ball.') }
        ],
        answer: 1,
        reveal: q(
          'Chuẩn xác! Khoảng cách trung bình 384 400 km gấp khoảng 30 lần đường kính Trái Đất (12 742 km), nên quả cầu 20 cm cần đặt Mặt Trăng cách khoảng 6 m.',
          'Spot on! The 384,400 km mean distance is ~30 times Earth’s 12,742 km diameter, so a 20 cm Earth needs about 6 m.'
        )
      },
      explore: {
        intro: q(
          'Với quả địa cầu Trái Đất 20 cm, hãy chọn đúng vật mẫu làm Mặt Trăng (bóng bàn ~4 cm, quả chanh ~5,5 cm hay quả cam ~7,5 cm) để mở khóa mặt bằng lớp học 8 m, rồi đổi cỡ quả cầu Trái Đất (12–36 cm) để xem cỡ nào vượt tường lớp.',
          'For a 20 cm Earth globe, pick which everyday object best represents the Moon (ping-pong ball ~4 cm, lime ~5.5 cm, or orange ~7.5 cm) to unlock the 8 m floor plan, then test Earth globe sizes (12–36 cm) to see which outgrow the room.'
        ),
        widget: 'p6-earth-moon-scale/scale-lab',
        tasks: [
          { id: 'predict-moon-ball', auto: true, text: q('Chọn vật mẫu gần đúng nhất làm Mặt Trăng cho quả cầu Trái Đất 20 cm (bóng bàn ~4 cm, quả chanh ~5,5 cm hay quả cam ~7,5 cm).', 'Pick the closest Moon object for a 20 cm Earth globe (ping-pong ball ~4 cm, lime ~5.5 cm, or orange ~7.5 cm).') },
          { id: 'test-sizes', auto: true, text: q('Thử ít nhất 3 cỡ quả cầu Trái Đất (12–36 cm), trong đó có ít nhất 1 cỡ làm mô hình vượt quá phòng học 8 m.', 'Test at least 3 Earth globe diameters (12–36 cm), including at least one that exceeds the 8 m classroom.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai tỉ số cốt lõi: kích thước và khoảng cách', 'Two core ratios: size and distance'),
            items: [
              {
                svg: figWhySize(),
                alt: q('Trái Đất đường kính 12 742 km và Mặt Trăng đường kính 3 474 km vẽ đúng tỉ lệ 1 chia 0,27.', 'Earth (12,742 km) and Moon (3,474 km) drawn to true 1 : 0.27 diameter scale.'),
                text: q('Đường kính Mặt Trăng bằng 3 474 / 12 742 ≈ 0,27 (gần 1/4) đường kính Trái Đất.', 'Moon diameter is 3,474 / 12,742 ≈ 0.27 (nearly 1/4) of Earth’s diameter.')
              },
              {
                svg: figWhyDist(),
                alt: q('Thanh tỉ lệ đúng 1:1 giữa đường kính Trái Đất, Mặt Trăng và khoảng cách gấp 30 lần.', 'True 1:1 scale strip showing Earth, Moon, and their 30-Earth-diameter gap.'),
                text: q('Khoảng cách trung bình 384 400 km gấp ~30 lần đường kính Trái Đất; hình thật làm hai quả cầu rất nhỏ.', 'The 384,400 km mean gap is ~30 Earth diameters; at true scale both globes look tiny.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Lưu ý số liệu (NASA): 384 400 km là khoảng cách trung bình tâm–tâm; khoảng cách thực tế thay đổi trong tháng.',
              'Data note (NASA): 384,400 km is the mean center-to-center distance; the actual gap changes during the month.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p6em-w1',
              type: 'mcq',
              prompt: q('Vì sao đa số hình vẽ hệ Trái Đất – Mặt Trăng trong sách giáo khoa KHÔNG vẽ đúng tỉ lệ khoảng cách thật?', 'Why do most textbook Earth–Moon diagrams NOT draw the real distance to scale?'),
              options: [
                { text: q('Vì đúng tỉ lệ 30× trên trang giấy thì hai quả cầu bị thu nhỏ thành hai chấm khó nhìn.', 'Because at 30× scale on a page, both spheres shrink to tiny dots hard to inspect.'), correct: true, feedback: q('Chính xác! Nếu giữ đủ khoảng cách gấp 30 lần trong chiều ngang trang sách, Trái Đất chỉ rộng vài milimét nên khó quan sát chi tiết.', 'Correct! Fitting 30 Earth diameters across a page shrinks Earth to a few millimetres, hiding clear details.') },
                { text: q('Vì khoảng cách thật giữa Trái Đất và Mặt Trăng chỉ bằng khoảng 2 lần đường kính Trái Đất.', 'Because the real Earth–Moon gap is only about twice Earth’s diameter.'), feedback: q('Khoảng cách thật (384 400 km) gấp tới khoảng 30 lần đường kính Trái Đất (12 742 km).', 'The real gap (384,400 km) is roughly 30 times Earth’s diameter (12,742 km).') },
                { text: q('Vì các nhà khoa học chưa đo được chính xác khoảng cách từ Trái Đất tới Mặt Trăng.', 'Because scientists have not yet measured how far the Moon is from Earth.'), feedback: q('Khoảng cách tới Mặt Trăng đã được đo rất chính xác (trung bình ~384 400 km), kể cả bằng tia laser.', 'The Moon’s distance is measured with extreme precision (~384,400 km mean), even by laser ranging.') },
                { text: q('Vì Mặt Trăng thực tế to bằng nửa Trái Đất nên không thể vẽ vừa một trang sách.', 'Because the Moon is actually half as wide as Earth and cannot fit on a page.'), feedback: q('Mặt Trăng chỉ rộng bằng khoảng 0,27 lần (gần 1/4) đường kính Trái Đất.', 'The Moon is only about 0.27 times (nearly 1/4) Earth’s diameter.') }
              ],
              explain: q('Trang sách hẹp nên nếu vẽ đúng tỉ lệ khoảng cách 30×, Trái Đất và Mặt Trăng sẽ nhỏ li ti không nhìn rõ chi tiết.', 'On a small page, drawing the 30× distance to scale would shrink Earth and Moon to tiny dots.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Bản đồ 3 dải ngang: kích thước và khoảng cách thật trong KHTN 6, tỉ số số thập phân trong Toán 6, và chọn vật mẫu phù hợp không gian bày.', 'Three-band map: real sizes and distance in Science 6, ratios and decimals in Maths 6, and picking objects that fit your space.')
        },
        keyPoints: [
          {
            svg: figKpCard(BLUE, '#eff6ff', 'So sánh kích thước 2 thiên thể', 'Comparing both body sizes'),
            alt: q('Mặt Trăng nhỏ hơn Trái Đất theo một tỉ số cố định.', 'The Moon is smaller than Earth by a fixed ratio.'),
            text: q('Đường kính Mặt Trăng nhỏ hơn Trái Đất nhiều lần.', 'The Moon’s diameter is much smaller than Earth’s.')
          },
          {
            svg: figKpCard(GREEN, '#f0fdf4', 'Khoảng cách xa hơn hình sách', 'Distance exceeds textbook art'),
            alt: q('Khoảng cách thật lớn hơn rất nhiều so với hình minh họa thông thường.', 'Real separation is far larger than typical drawings.'),
            text: q('Khoảng cách thật lớn hơn nhiều so với đường kính.', 'Real distance is far larger than the diameter.')
          },
          {
            svg: figKpCard(AMBER, '#fffbeb', 'Chọn vật mẫu vừa không gian', 'Pick objects to fit the space'),
            alt: q('Cỡ quả cầu quyết định không gian cần có để bày mô hình.', 'Globe size determines the space needed to display the model.'),
            text: q('Cỡ quả cầu quyết định không gian bày mô hình.', 'Globe size determines the space needed to display it.')
          }
        ],
        links: [
          {
            lesson: 'p6-moon',
            note: q('Ôn lại kiến thức về Mặt Trăng và lưu ý hình minh họa quỹ đạo không vẽ đúng tỉ lệ (KHTN 6 Bài 53).', 'Review Moon topics and why orbit diagrams are not to scale (Science 6 Lesson 53).')
          },
          {
            lesson: 'm6-decimals',
            note: q('Ôn lại nhân chia số thập phân và làm tròn số trong Toán 6.', 'Review decimal operations and rounding in Maths 6.')
          }
        ]
      },
      /* Luật 61: Thứ tự dạng câu luyện khác hẳn p7-eratosthenes (connect -> what-if -> find-error -> compute -> explain -> what-if) */
      practice: {
        questions: [
          {
            id: 'p6em-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Hai hàng minh họa cùng khoảng cách 384 400 km: hàng trên xếp khoảng 30 quả cầu Trái Đất (12 742 km), hàng dưới hỏi xếp được khoảng bao nhiêu quả cầu Mặt Trăng (3 474 km).', 'Two rows spanning the same 384,400 km gap: the top fits ~30 Earths (12,742 km) while the bottom asks how many Moons (3,474 km) fit.')
            },
            prompt: q(
              'Ghép KHTN 6 và Toán 6 từ hình trên: khoảng cách 384 400 km xếp vừa khoảng 30 quả cầu cỡ Trái Đất (12 742 km). Nếu thay bằng các quả cầu cỡ Mặt Trăng (3 474 km) xếp nối tiếp nhau thì vừa khoảng bao nhiêu quả?',
              'Linking Science 6 and Maths 6 from the diagram: the 384,400 km gap fits about 30 Earths (12,742 km) lined up. About how many Moons (3,474 km) lined up side by side fit in the same gap?'
            ),
            options: [
              { text: q('Khoảng 110 quả, vì 384 400 / 3 474 ≈ 110,6 (gấp gần 4 lần số quả Trái Đất).', 'About 110 spheres, since 384,400 / 3,474 ≈ 110.6 (nearly 4 times the Earth count).'), correct: true, feedback: q('Chuẩn xác! Vì Mặt Trăng nhỏ chỉ bằng ~0,27 (gần 1/4) Trái Đất nên trên cùng quãng đường 384 400 km sẽ xếp được nhiều gấp ~3,7 lần: 384 400 / 3 474 ≈ 110 quả.', 'Spot on! Since the Moon is only ~0.27 (nearly 1/4) as wide as Earth, ~3.7× as many fit across 384,400 km: 384,400 / 3,474 ≈ 110.') },
              { text: q('Khoảng 30 quả, vì khoảng cách giữ nguyên nên số quả cầu xếp vào cũng bằng nhau.', 'About 30 spheres, since the distance is unchanged so the sphere count stays equal.'), feedback: q('Mỗi quả Mặt Trăng nhỏ hơn Trái Đất gần 4 lần nên cùng quãng đường 384 400 km sẽ chứa nhiều quả hơn nhiều.', 'Each Moon is nearly 4× narrower than Earth, so far more spheres fit along 384,400 km.') },
              { text: q('Khoảng 8 quả, vì nhân 30 quả Trái Đất với tỉ số kích thước 0,27 ra khoảng 8 quả.', 'About 8 spheres, by multiplying 30 Earths by the 0.27 size ratio to get ~8.'), feedback: q('Vật càng nhỏ thì xếp được càng nhiều quả trên cùng đoạn thẳng — phải chia 30 cho 0,27 (~110), không phải nhân 0,27.', 'Smaller spheres mean MORE fit along the same gap — divide 30 by 0.27 (~110), not multiply.') },
              { text: q('Khoảng 60 quả, vì đường kính Mặt Trăng bằng một nửa đường kính Trái Đất nên gấp đôi.', 'About 60 spheres, because the Moon is half Earth’s width so twice as many fit.'), feedback: q('Đường kính Mặt Trăng (3 474 km) chỉ bằng ~0,27 (gần 1/4) Trái Đất chứ không phải một nửa, nên xếp được ~110 quả.', 'The Moon (3,474 km) is ~0.27 (nearly 1/4) of Earth, not half, so ~110 spheres fit.') }
            ],
            explain: q('Lấy 384 400 / 3 474 ≈ 110,6 (khoảng 110 quả Mặt Trăng), gấp ~3,7 lần số quả Trái Đất (30 quả) vì Mặt Trăng nhỏ hơn ~3,7 lần.', '384,400 / 3,474 ≈ 110.6 (~110 Moons), roughly 3.7× the 30 Earths because the Moon is ~3.7× narrower.')
          },
          {
            id: 'p6em-p1',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Nhóm em đang có mô hình đúng tỉ lệ với quả bóng Trái Đất 20 cm, quả chanh 5,5 cm làm Mặt Trăng và đặt cách nhau 6 m. Nếu thầy giáo đổi sang quả bóng lớn gấp đôi (40 cm) cho Trái Đất, cần thay đổi mô hình thế nào để giữ nguyên đúng một tỉ lệ?',
              'Your team has a true-scale model with a 20 cm Earth ball, a 5.5 cm lime for the Moon, and a 6 m gap. If the teacher switches to a ball twice as wide (40 cm) for Earth, how must the model change to keep one true scale?'
            ),
            options: [
              { text: q('Tăng gấp đôi cả đường kính Mặt Trăng (~11 cm) lẫn khoảng cách đặt (~12 m).', 'Double both the Moon’s diameter (~11 cm) and the separation distance (~12 m).'), correct: true, feedback: q('Chính xác! Đổi tỉ lệ kích thước Trái Đất gấp đôi thì mọi kích thước và khoảng cách khác trong mô hình đều phải tăng gấp đôi.', 'Correct! Doubling Earth’s model size requires doubling both the Moon’s size and the gap between them.') },
              { text: q('Chỉ cần tăng gấp đôi khoảng cách (~12 m), giữ nguyên quả chanh 5,5 cm làm Mặt Trăng.', 'Double only the distance (~12 m) while keeping the same 5.5 cm lime for the Moon.'), feedback: q('Nếu giữ nguyên quả chanh 5,5 cm thì Mặt Trăng sẽ bị nhỏ chỉ bằng 1/2 tỉ lệ thật so với Trái Đất 40 cm.', 'Keeping the 5.5 cm lime makes the Moon half as wide as it should be for a 40 cm Earth.') },
              { text: q('Chỉ cần chọn quả Mặt Trăng to gấp đôi (~11 cm), giữ nguyên khoảng cách 6 m cho gọn.', 'Double only the Moon (~11 cm) while keeping the 6 m distance so it fits the room.'), feedback: q('Giữ nguyên khoảng cách 6 m sẽ phá vỡ tỉ lệ khoảng cách (chỉ còn 15 lần thay vì 30 lần).', 'Keeping 6 m breaks the distance ratio (only 15 Earth diameters instead of 30).') },
              { text: q('Giữ nguyên cả quả chanh lẫn khoảng cách 6 m vì kích thước Trái Đất không ảnh hưởng.', 'Keep both the lime and the 6 m gap unchanged since Earth’s globe size does not matter.'), feedback: q('Trong mô hình một tỉ lệ duy nhất, mọi đại lượng đều tỉ lệ thuận với đường kính quả cầu Trái Đất.', 'In a single-scale model, every size and distance scales directly with Earth’s globe diameter.') }
            ],
            explain: q('Khi giữ chung một tỉ lệ thu nhỏ, tăng đường kính Trái Đất gấp đôi đòi hỏi tăng gấp đôi cả đường kính Mặt Trăng lẫn khoảng cách.', 'Under one shared scale, doubling Earth’s diameter requires doubling both the Moon’s diameter and the distance.')
          },
          {
            id: 'p6em-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Minh làm mô hình trưng bày bằng quả bóng 20 cm cho Trái Đất và quả chanh 5,5 cm cho Mặt Trăng, nhưng lại đặt hai quả chỉ cách nhau 40 cm cho gọn trên bàn. Minh đã sai ở nguyên tắc nào?',
              'Minh models Earth with a 20 cm ball and the Moon with a 5.5 cm lime, then places them just 40 cm apart to fit a table. Which modeling rule did Minh break?'
            ),
            options: [
              { text: q('Minh giữ đúng tỉ lệ kích thước nhưng phá vỡ tỉ lệ khoảng cách (dùng hai tỉ lệ khác nhau).', 'Minh kept the size scale right but broke the distance scale (mixing two scales).'), correct: true, feedback: q('Chính xác! Cỡ hai quả đúng tỉ lệ 1 : 0,27, nhưng khoảng cách 40 cm chỉ bằng 2 lần đường kính thay vì 30 lần (~6 m).', 'Correct! Both spheres match the 1 : 0.27 size ratio, yet 40 cm is only 2 Earth diameters instead of 30 (~6 m).') },
              { text: q('Minh chọn quả Mặt Trăng quá nhỏ vì Mặt Trăng phải rộng bằng một nửa Trái Đất.', 'Minh picked a Moon ball too small because the Moon should be half Earth’s width.'), feedback: q('5,5 cm trên 20 cm là 0,275 — rất khớp tỉ lệ thật 0,27 (gần 1/4), không hề quá nhỏ.', '5.5 cm vs 20 cm is 0.275 — right on the real 0.27 ratio, not too small.') },
              { text: q('Minh đặt hai quả quá xa nhau vì Mặt Trăng chỉ cách Trái Đất đúng bằng 1 đường kính.', 'Minh placed them too far apart since the Moon sits only 1 Earth diameter away.'), feedback: q('Khoảng cách thật gấp khoảng 30 lần đường kính Trái Đất (~6 m), xa hơn 40 cm rất nhiều.', 'The real distance is ~30 Earth diameters (~6 m), far greater than 40 cm.') },
              { text: q('Mô hình đúng luôn phải dùng hai tỉ lệ khác nhau cho kích thước và khoảng cách.', 'A proper model should always use two separate scales for size and distance.'), feedback: q('Ngược lại, để thấy đúng độ lớn khoảng trống vũ trụ, mô hình phải dùng chung một tỉ lệ duy nhất.', 'On the contrary, a true-scale model uses one single scale for both size and distance.') }
            ],
            explain: q('Một mô hình đúng tỉ lệ phải dùng chung một tỉ số thu nhỏ cho cả kích thước lẫn khoảng cách (20 cm → cách ~6 m, không phải 40 cm).', 'A true-scale model must use one shared ratio for both size and distance (20 cm → ~6 m, not 40 cm).')
          },
          {
            id: 'p6em-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một bảo tàng khoa học treo quả địa cầu lớn đường kính 100 cm (1 m) giữa sảnh. Để treo quả cầu Mặt Trăng bên cạnh đúng tỉ lệ kích thước (đường kính Mặt Trăng ≈ 0,27 lần Trái Đất), nghệ nhân cần làm quả cầu Mặt Trăng đường kính khoảng bao nhiêu cm?',
              'A science museum hangs a 100 cm (1 m) Earth globe in its lobby. To craft a matching Moon sphere to true size scale (Moon ≈ 0.27 × Earth), about how many cm wide should the Moon sphere be?'
            ),
            answer: 27,
            tolerance: 1,
            unit: q('cm', 'cm'),
            wrongFeedback: q('Nhân 100 cm với 0,27: 100 × 0,27 = 27 cm.', 'Multiply 100 cm by 0.27: 100 × 0.27 = 27 cm.'),
            explain: q('100 cm × 0,27 = 27 cm (tính chi tiết hơn là 27,3 cm, làm tròn 27 cm).', '100 cm × 0.27 = 27 cm (more precisely 27.3 cm, rounded to 27 cm).')
          },
          {
            id: 'p6em-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Mặt Trời có đường kính lớn gấp khoảng 400 lần Mặt Trăng, nhưng nhìn từ Trái Đất hai thiên thể lại có cỡ biểu kiến trên bầu trời gần bằng nhau. Nguyên nhân chính là gì?',
              'The Sun’s diameter is roughly 400 times larger than the Moon’s, yet from Earth both look nearly the same size in the sky. What is the main reason?'
            ),
            options: [
              { text: q('Vì Mặt Trời cũng ở xa Trái Đất gấp khoảng 400 lần so với Mặt Trăng.', 'Because the Sun is also roughly 400 times farther from Earth than the Moon.'), correct: true, feedback: q('Tuyệt vời! Tỉ số (đường kính / khoảng cách) của Mặt Trời và Mặt Trăng gần bằng nhau nên góc nhìn từ Trái Đất xấp xỉ nhau.', 'Great! Both bodies share nearly the same diameter-to-distance ratio, making them appear almost equal in the sky.') },
              { text: q('Vì khí quyển Trái Đất phóng đại hình ảnh Mặt Trăng lên gấp khoảng 400 lần.', 'Because Earth’s atmosphere magnifies the Moon roughly 400 times in the sky.'), feedback: q('Khí quyển không phóng đại Mặt Trăng 400 lần; sự trùng hợp là do Mặt Trời vừa to hơn ~400 lần vừa xa hơn ~400 lần.', 'The atmosphere does not magnify the Moon 400×; the match comes from the Sun being both ~400× wider and ~400× farther.') },
              { text: q('Vì Mặt Trời chỉ ở xa hơn Mặt Trăng khoảng 2 lần nên hai cỡ bù trừ nhau.', 'Because the Sun is only ~2× farther than the Moon, so the sizes balance out.'), feedback: q('Mặt Trời xa gấp ~400 lần (150 triệu km so với 384 400 km).', 'The Sun is ~400× farther (150 million vs 384,400 km).') },
              { text: q('Vì Mặt Trời và Mặt Trăng nằm ở cùng một khoảng cách 384 400 km tới Trái Đất.', 'Because the Sun and Moon sit at the exact same 384,400 km distance from Earth.'), feedback: q('Mặt Trời cách Trái Đất khoảng 150 triệu km — xa hơn Mặt Trăng gần 400 lần.', 'The Sun is ~150 million km away — almost 400 times farther than the Moon.') }
            ],
            explain: q('Mặt Trời rộng gấp ~400 lần Mặt Trăng nhưng cũng xa Trái Đất gấp ~400 lần, nên cỡ nhìn thấy từ Trái Đất gần như bằng nhau.', 'The Sun is ~400× wider than the Moon and also ~400× farther away, so both have nearly the same apparent size.')
          },
          {
            id: 'p6em-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Vì sao các tài liệu thiên văn ghi 384 400 km là khoảng cách TRUNG BÌNH từ Trái Đất tới Mặt Trăng chứ không phải con số cố định mọi ngày trong tháng?',
              'Why do astronomy tables call 384,400 km the MEAN Earth–Moon distance rather than a fixed number every day of the month?'
            ),
            options: [
              { text: q('Vì quỹ đạo Mặt Trăng hơi dẹt (elip) nên có lúc gần (~363 300 km), lúc xa (~405 500 km).', 'Because the Moon’s orbit is slightly elliptical, shifting between ~363,300 km and ~405,500 km.'), correct: true, feedback: q('Chính xác! Quỹ đạo hơi elip khiến khoảng cách thay đổi đều đặn mỗi tháng quanh mức trung bình 384 400 km.', 'Correct! The elliptical orbit causes the distance to vary smoothly each month around the 384,400 km average.') },
              { text: q('Vì Mặt Trăng tiến lại gần Trái Đất vào mùa đông rồi ra xa hẳn vào mùa hè mỗi năm.', 'Because the Moon moves close to Earth in winter and drifts far away in summer each year.'), feedback: q('Chu kỳ gần–xa của Mặt Trăng lặp lại mỗi tháng theo quỹ đạo elip quanh Trái Đất, không phụ thuộc mùa đông hay mùa hè.', 'The Moon’s near–far cycle repeats monthly along its elliptical orbit, independent of Earth’s seasons.') },
              { text: q('Vì quỹ đạo Mặt Trăng tròn hoàn hảo, khoảng cách đổi do Trái Đất dẹt ở hai cực.', 'Because the Moon’s orbit is a perfect circle and Earth’s flattened poles change the gap.'), feedback: q('Độ dẹt của Trái Đất chỉ khoảng vài chục km; nguyên nhân thay đổi hơn 40 000 km là do quỹ đạo Mặt Trăng hình elip.', 'Earth’s polar flattening is only ~21 km; the >40,000 km swing comes from the Moon’s elliptical orbit.') },
              { text: q('Vì khoảng cách thật chỉ đo ước chừng nên các tài liệu thiên văn lấy một số trung bình.', 'Because the true gap can only be roughly guessed, so astronomy tables pick an average.'), feedback: q('Khoảng cách tới Mặt Trăng đo được rất chính xác tới từng xăng-ti-mét; nó thay đổi thật sự do quỹ đạo elip.', 'Lunar distance is measured to centimetre accuracy; it genuinely varies because the orbit is elliptical.') }
            ],
            explain: q('Mặt Trăng chuyển động theo quỹ đạo hình elip nên khoảng cách tới Trái Đất dao động khoảng 363 300–405 500 km quanh mức trung bình 384 400 km.', 'The Moon follows an elliptical orbit, so its distance ranges from ~363,300 to ~405,500 km around the 384,400 km average.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng tỉ số kích thước (≈ 0,27) và tỉ số khoảng cách (≈ 30×) vào việc chọn vật mẫu và ước lượng thời gian truyền tín hiệu.', 'Apply the size ratio (≈ 0.27) and distance ratio (≈ 30×) to everyday models and signal travel time.'),
        questions: [
          {
            id: 'p6em-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Con chỉ có một chiếc bàn học dài 1,2 m (120 cm) để bày mô hình Trái Đất – Mặt Trăng đúng tỉ lệ cả cỡ lẫn khoảng cách. Quả cầu Trái Đất lớn nhất có thể chọn có đường kính khoảng bao nhiêu?',
              'You only have a 1.2 m (120 cm) study desk for a true-scale Earth–Moon model (both size and distance). About how wide can the largest Earth ball be?'
            ),
            options: [
              { text: q('Khoảng 4 cm (cỡ quả bóng bàn ≈ 4 cm), vì 120 cm / 30 = 4 cm.', 'About 4 cm (ping-pong ball ≈ 4 cm), since 120 cm / 30 = 4 cm.'), correct: true, feedback: q('Chính xác! Với Trái Đất 4 cm (cỡ quả bóng bàn), khoảng cách đúng tỉ lệ là 4 × 30 = 120 cm = 1,2 m, vừa khít chiều dài mặt bàn.', 'Correct! A 4 cm Earth (ping-pong ball) needs 4 × 30 = 120 cm = 1.2 m, fitting right along the desk.') },
              { text: q('Khoảng 12 cm, vì chia chiều dài bàn 120 cm cho 10 được 12 cm.', 'About 12 cm, by dividing the 120 cm desk length by 10.'), feedback: q('Quả cầu 12 cm cần khoảng cách tới 12 × 30 = 360 cm = 3,6 m, dài gấp 3 lần mặt bàn.', 'A 12 cm globe needs 12 × 30 = 360 cm = 3.6 m, three times longer than the desk.') },
              { text: q('Khoảng 30 cm, vì khoảng cách bằng 30 lần nên chọn đúng 30 cm.', 'About 30 cm, because the ratio is 30 so Earth should be 30 cm.'), feedback: q('30 là tỉ số khoảng cách trên đường kính; nếu chọn 30 cm thì cần tới 9 m chứ không phải 1,2 m.', '30 is the distance-to-diameter ratio; a 30 cm globe needs 9 m, not 1.2 m.') },
              { text: q('Khoảng 40 cm, miễn là đặt quả Mặt Trăng nhỏ hơn ở sát cạnh mép bàn.', 'About 40 cm, as long as the smaller Moon sits near the desk edge.'), feedback: q('Đặt sát cạnh sẽ phá vỡ tỉ lệ khoảng cách 30×; muốn giữ một tỉ lệ duy nhất trên bàn 1,2 m phải lấy 120 / 30 = 4 cm.', 'Placing them close breaks the 30× scale; one unified scale on a 1.2 m desk limits Earth to 120 / 30 = 4 cm.') }
            ],
            explain: q('Vì khoảng cách ≈ 30 × đường kính Trái Đất, trên mặt bàn dài 120 cm thì đường kính Trái Đất tối đa là 120 / 30 = 4 cm (cỡ quả bóng bàn).', 'Since distance ≈ 30 × Earth diameter, a 120 cm desk fits an Earth model up to 120 / 30 = 4 cm (ping-pong ball).')
          },
          {
            id: 'p6em-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Bạn Hoa có sẵn một viên bi đường kính 2 cm để làm Mặt Trăng. Nếu giữ đúng tỉ lệ kích thước (Mặt Trăng ≈ 0,27 lần Trái Đất), quả cầu Trái Đất nên chọn vật mẫu nào gần đúng nhất?',
              'Hoa has a 2 cm marble to represent the Moon. Keeping the real size ratio (Moon ≈ 0.27 × Earth), which everyday object matches Earth’s diameter closest?'
            ),
            options: [
              { text: q('Quả cam (đường kính ≈ 7,5 cm), vì 2 / 0,27 ≈ 7,4 cm — gần gấp 4 lần viên bi 2 cm.', 'An orange (≈ 7.5 cm), since 2 / 0.27 ≈ 7.4 cm — nearly 4× the 2 cm marble.'), correct: true, feedback: q('Chuẩn xác! Trái Đất rộng gấp ~3,7 lần (gần 4 lần) Mặt Trăng nên ứng với viên bi 2 cm là quả cam (~7,5 cm).', 'Spot on! Earth is ~3.7× (nearly 4×) wider than the Moon, so a 2 cm marble pairs closest with an orange (~7.5 cm).') },
              { text: q('Quả bóng bàn (đường kính ≈ 4 cm), vì Trái Đất chỉ rộng gấp đôi Mặt Trăng.', 'A ping-pong ball (diameter ≈ 4 cm), since Earth is only twice as wide.'), feedback: q('Đường kính Trái Đất (12 742 km) lớn gấp khoảng 3,7 lần Mặt Trăng (3 474 km), không phải gấp đôi.', 'Earth’s diameter (12,742 km) is ~3.7 times the Moon’s (3,474 km), not double.') },
              { text: q('Quả bóng lớn (60 cm), vì nhân viên bi 2 cm với tỉ số khoảng cách 30 lần.', 'A large 60 cm ball, by multiplying the 2 cm marble by the 30× distance ratio.'), feedback: q('Tỉ số 30× dùng cho khoảng cách so với Trái Đất, còn tỉ số đường kính là 1 / 0,27 ≈ 3,7 lần.', '30× is the distance ratio relative to Earth; the diameter ratio is 1 / 0.27 ≈ 3.7×.') },
              { text: q('Hạt đậu nhỏ (~0,5 cm), vì lấy 2 cm nhân với 0,27 để ra kích thước Trái Đất.', 'A tiny ~0.5 cm pea, by multiplying 2 cm by 0.27 to get Earth’s size.'), feedback: q('Trái Đất lớn hơn Mặt Trăng nên phải chia 2 cho 0,27 (~7,4 cm, cỡ quả cam), không phải nhân 0,27.', 'Earth is larger than the Moon, so divide 2 by 0.27 (~7.4 cm, orange size) instead of multiplying.') }
            ],
            explain: q('Vì đường kính Mặt Trăng ≈ 0,27 × đường kính Trái Đất, nên đường kính Trái Đất ≈ 2 / 0,27 ≈ 7,4 cm — gần nhất với quả cam (≈ 7,5 cm).', 'Since Moon diameter ≈ 0.27 × Earth diameter, Earth diameter ≈ 2 / 0.27 ≈ 7.4 cm — closest to an orange (≈ 7.5 cm).')
          },
          {
            id: 'p6em-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Ánh sáng và sóng vô tuyến truyền trong không gian với tốc độ xấp xỉ 300 000 km/giây. Khi phi hành gia trên Mặt Trăng nói chuyện qua bộ đàm với trạm điều khiển ở Trái Đất (cách ~384 400 km), điều gì xảy ra?',
              'Light and radio waves travel through space at ~300,000 km/s. When astronauts on the Moon speak by radio with Earth (~384,400 km away), what happens?'
            ),
            options: [
              { text: q('Tín hiệu mất hơn 1 giây (~1,3 s) mỗi chiều nên luôn có độ trễ ngắn khi đối thoại.', 'Each signal takes over 1 s (~1.3 s) one way, creating a brief conversation delay.'), correct: true, feedback: q('Đúng rồi! 384 400 / 300 000 ≈ 1,28 giây cho một chiều (hơn 2,5 giây cho cả đi lẫn về), chứng tỏ Mặt Trăng ở rất xa.', 'Right! 384,400 / 300,000 ≈ 1.28 s one way (over 2.5 s round trip), showing how vast the gap truly is.') },
              { text: q('Tín hiệu tới nơi tức thì trong 0 giây vì sóng vô tuyến truyền nhanh vô hạn.', 'The signal arrives instantly in 0 s because radio waves travel at infinite speed.'), feedback: q('Tốc độ ánh sáng rất lớn (~300 000 km/s) nhưng hữu hạn, nên đi hết 384 400 km vẫn mất ~1,3 giây.', 'Light speed is huge (~300,000 km/s) yet finite, taking ~1.3 s to cross 384,400 km.') },
              { text: q('Tín hiệu mất khoảng 10 phút vì Mặt Trăng nằm rất xa bên ngoài khí quyển Trái Đất.', 'The signal takes about 10 minutes because the Moon lies far beyond Earth’s air.'), feedback: q('Lấy 384 400 km chia cho 300 000 km/s chỉ ra khoảng 1,3 giây chứ không tới 10 phút.', 'Dividing 384,400 km by 300,000 km/s gives only ~1.3 s, nowhere near 10 minutes.') },
              { text: q('Tín hiệu mất tới 8 phút mới tới Trái Đất giống hệt thời gian ánh sáng từ Mặt Trời.', 'The signal takes 8 minutes to reach Earth, just like sunlight from the Sun.'), feedback: q('8 phút là thời gian ánh sáng đi từ Mặt Trời (~150 triệu km); từ Mặt Trăng (~384 400 km) chỉ mất khoảng 1,3 giây.', '8 minutes is sunlight’s trip from the Sun (~150 million km); from the Moon (~384,400 km) it takes ~1.3 s.') }
            ],
            explain: q('Thời gian truyền một chiều khoảng 384 400 / 300 000 ≈ 1,3 giây — độ trễ có thật trong mọi cuộc liên lạc Trái Đất – Mặt Trăng.', 'One-way travel time is 384,400 / 300,000 ≈ 1.3 s — a real delay in every Earth–Moon radio call.')
          },
          {
            id: 'p6em-a4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Nam nói: "Trong hình sách giáo khoa mình thấy Mặt Trăng chỉ nhỏ bằng một nửa Trái Đất và đứng cách khoảng 2 lần đường kính Trái Đất là cùng!" Câu chỉnh sửa nào dưới đây chính xác nhất?',
              'Nam says: "In my textbook the Moon looks half as wide as Earth and sits only about 2 Earth diameters away!" Which correction is most accurate?'
            ),
            options: [
              { text: q('Mặt Trăng rộng khoảng 0,27 (gần 1/4) Trái Đất và cách trung bình ~30 lần đường kính Trái Đất.', 'The Moon is ~0.27 (nearly 1/4) Earth’s width and sits ~30 Earth diameters away.'), correct: true, feedback: q('Chính xác! Cả kích thước lẫn khoảng cách trên hình minh họa sách giáo khoa đều không vẽ đúng tỉ lệ thật.', 'Correct! Both sizes and distances in typical textbook diagrams are compressed for clarity.') },
              { text: q('Mặt Trăng đúng là rộng bằng một nửa Trái Đất, chỉ sai ở chỗ khoảng cách là 30 lần.', 'The Moon really is half Earth’s width; only the distance is 30 diameters.'), feedback: q('Đường kính Mặt Trăng (3 474 km) chỉ bằng ~0,27 (gần 1/4) đường kính Trái Đất (12 742 km), không phải một nửa.', 'The Moon’s diameter (3,474 km) is ~0.27 (nearly 1/4) of Earth’s (12,742 km), not half.') },
              { text: q('Mặt Trăng rộng bằng 1/4 Trái Đất, còn khoảng cách đúng là chỉ khoảng 2 lần đường kính.', 'The Moon is 1/4 Earth’s width, and the gap really is only 2 Earth diameters.'), feedback: q('Khoảng cách trung bình 384 400 km gấp ~30 lần đường kính Trái Đất, xa gấp 15 lần ước đoán của Nam.', 'The 384,400 km mean distance is ~30 Earth diameters — 15 times farther than Nam guessed.') },
              { text: q('Hình sách giáo khoa luôn vẽ đúng tỉ lệ 1:1 nên ước đoán của Nam là hoàn toàn chính xác.', 'Textbook diagrams are always drawn 1:1 to scale, so Nam’s estimate is exact.'), feedback: q('Hình minh họa trong sách cố ý vẽ phóng đại và đặt gần nhau để dễ quan sát, không theo tỉ lệ thật.', 'Textbook diagrams intentionally enlarge and crowd the bodies for clarity, not to true scale.') }
            ],
            explain: q('Theo số liệu NASA, đường kính Mặt Trăng ≈ 0,27 lần Trái Đất và khoảng cách trung bình ≈ 30 lần đường kính Trái Đất.', 'By NASA figures, Moon diameter ≈ 0.27 × Earth diameter and mean distance ≈ 30 Earth diameters.')
          }
        ],
        mission: q(
          'Tìm một quả bóng đường kính ~20 cm làm Trái Đất và một quả chanh (~5,5 cm) làm Mặt Trăng, rồi đo khoảng 6 m trong sân nhà hoặc hành lang để cảm nhận khoảng cách thật trên cùng một tỉ lệ.',
          'Grab a ~20 cm ball for Earth and a lime (~5.5 cm) for the Moon, then measure 6 m along a yard or hallway to feel the true distance on one scale.'
        )
      },
      review: {
        cards: [
          { id: 'p6em-r1', front: q('Đường kính Mặt Trăng bằng khoảng bao nhiêu lần đường kính Trái Đất?', 'Roughly what fraction of Earth’s diameter is the Moon’s diameter?'), back: q('Khoảng 0,27 lần (gần bằng 1/4): 3 474 km so với 12 742 km.', 'About 0.27 times (nearly 1/4): 3,474 km vs 12,742 km.') },
          { id: 'p6em-r2', front: q('Khoảng cách trung bình Trái Đất – Mặt Trăng gấp khoảng bao nhiêu lần đường kính Trái Đất?', 'About how many Earth diameters fit in the mean Earth–Moon distance?'), back: q('Khoảng 30 lần: 384 400 km / 12 742 km ≈ 30,2 lần.', 'About 30 times: 384,400 km / 12,742 km ≈ 30.2.') },
          { id: 'p6em-r3', front: q('Nếu Trái Đất là quả bóng 20 cm, Mặt Trăng cỡ vật nào và đặt cách bao xa trên cùng một tỉ lệ?', 'If Earth is a 20 cm ball, which object matches the Moon and how far away is it?'), back: q('Mặt Trăng rộng ~5,5 cm (cỡ quả chanh ≈ 5,5 cm) và đặt cách ~6 m.', 'Moon is ~5.5 cm wide (lime ≈ 5.5 cm) and sits ~6 m away.') },
          { id: 'p6em-r4', front: q('Vì sao hình vẽ Trái Đất – Mặt Trăng trong sách giáo khoa không vẽ đúng tỉ lệ khoảng cách?', 'Why are textbook Earth–Moon diagrams not drawn to true distance scale?'), back: q('Vì nếu vẽ đúng tỉ lệ 30× trên một trang giấy nhỏ, Trái Đất và Mặt Trăng sẽ nhỏ li ti không nhìn rõ chi tiết.', 'Because at 30× scale on a page, both spheres shrink to tiny dots where details cannot be seen.') },
          { id: 'p6em-r5', front: q('Khoảng cách Trái Đất – Mặt Trăng có luôn cố định đúng 384 400 km mỗi ngày không?', 'Does the Earth–Moon distance stay fixed at 384,400 km every single day?'), back: q('Không; quỹ đạo Mặt Trăng hơi elip nên khoảng cách dao động khoảng 363 300–405 500 km quanh mức trung bình 384 400 km.', 'No; the slightly elliptical orbit varies the gap from ~363,300 to ~405,500 km around the 384,400 km mean.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
