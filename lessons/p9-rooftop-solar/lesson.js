/* p9-rooftop-solar — Mấy tấm pin cho mái nhà?
 * Liên môn: KHTN 9 (Năng lượng tái tạo, công suất điện — KNTT) × Toán 9 (Bất phương trình bậc nhất).
 * Nguồn tham khảo (đã mở và đối chiếu):
 *   - VietNamNet Global (05/09/2026, tác giả Tam An, https://vietnamnet.vn/en/rooftop-solar-lam-dong-leads-vietnam-in-power-output-hanoi-trails-2552213.html) dẫn bảng PVout lý thuyết 2026 của EVN (nguồn thứ cấp, chưa mở trực tiếp bảng gốc EVN): Lâm Đồng 1 583, Điện Biên 1 431, TP.HCM 1 426, Hà Nội 912, Hưng Yên 901 kWh/kWp/năm; đồng thời bài báo nêu khung giờ phát 08:00–16:00.
 *   - Chỉ mốc cao điểm 10–14 giờ (10:00–14:00) và lưu ý PVout lý thuyết không trực tiếp đo hoàn vốn là phát biểu của ông Nguyễn Hữu Khoa trên VietNamNet Global (05/09/2026), không gán trực tiếp cho EVN.
 *   - NREL (2009), Deline C., "Partially Shaded Operation of a Grid-Tied PV System" (NREL/CP-520-46001).
 *   - NREL & Fraunhofer ISE: chuẩn STC (1 000 W/m², 25 °C) và hệ số nhiệt độ công suất Pmax (−0,3% đến −0,4%/°C).
 * Luật 77: mọi SVG dùng viewBox 400, size 21 (17,85 px >= 17,5 px trên điện thoại 390 px).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#0f172a', PAPER = '#f8fafc', BLUE = '#0284c7', GREEN = '#047857', AMBER = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook (viewBox 400×272, size 21, answer: 2 — không lộ đáp án) */
  function figHook() {
    var s = [
      T(200, 26, 'Tấm pin ghi 550 Wp trên mái', 'A 550 Wp panel on a roof', { size: 21, weight: 800, fill: '#fef08a' }),
      '<polygon points="36,122 200,72 364,122" fill="#1e293b" stroke="#64748b" stroke-width="2"/>',
      '<rect x="128" y="88" width="144" height="28" rx="4" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>',
      '<circle cx="332" cy="74" r="18" fill="#facc15"/>',
      T(200, 158, 'Trời nắng từ 06:00 đến 18:00', 'Daylight from 06:00 to 18:00', { size: 21, weight: 700, fill: '#e2e8f0' }),
      '<rect x="24" y="198" width="352" height="54" rx="10" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>',
      T(200, 222, 'Có phát đủ 550 W suốt 12 giờ?', 'Does it output 550 W all 12 h?', { size: 21, weight: 800, fill: '#fde68a' })
    ];
    return svgWrap(400, 272, s.join(''), '#0f172a');
  }

  /* Why 1 (viewBox 400×286, size 21 — không lộ số 3,9 hay 2,5 hay số tấm) */
  function figWhySun() {
    var s = [
      T(200, 26, 'Từ công suất đỉnh đến điện năng', 'From peak watts to daily kWh', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="64" width="360" height="62" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      T(200, 90, 'kWp đo ở điều kiện chuẩn', 'kWp is a lab standard rating', { size: 21, weight: 700, fill: AMBER }),
      '<rect x="20" y="138" width="360" height="62" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(200, 164, 'kWh ≈ kWp × giờ nắng chuẩn', 'Energy ≈ kWp × peak sun hours', { size: 21, weight: 700, fill: BLUE }),
      '<rect x="20" y="212" width="360" height="62" rx="10" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>',
      T(200, 238, 'Giờ nắng tùy địa phương', 'Sun hours vary by location', { size: 21, weight: 700, fill: GREEN })
    ];
    return svgWrap(400, 286, s.join(''));
  }

  /* Why 2 (viewBox 400×272, size 21 — không lộ chi tiết đáp án câu p2/p5) */
  function figWhyFactors() {
    var s = [
      T(200, 26, 'Hai yếu tố ảnh hưởng sản lượng', 'Two factors affecting output', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="66" width="360" height="86" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>',
      T(200, 102, 'Nhiệt độ mặt pin trên mái', 'Panel surface temperature', { size: 21, weight: 800, fill: RED }),
      '<rect x="20" y="168" width="360" height="86" rx="12" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>',
      T(200, 204, 'Bóng râm từ cây, bồn nước, nhà', 'Shade from trees, tanks, roofs', { size: 21, weight: 800, fill: '#334155' })
    ];
    return svgWrap(400, 272, s.join(''));
  }

  /* Connect p2 (viewBox 400×286, size 21 — hai mái cùng nắng nhưng khác nhiệt độ mặt pin) */
  function figConnectP2() {
    var s = [
      T(200, 26, 'Cùng cường độ nắng 1 000 W/m²', 'Same 1,000 W/m² sunlight', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="66" width="172" height="126" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(106, 104, 'Mái thoáng gió', 'Ventilated', { size: 21, weight: 700, fill: BLUE }),
      T(106, 156, 'Pin 30 °C', 'Cell 30 °C', { size: 21, weight: 800, fill: INK }),
      '<rect x="208" y="66" width="172" height="126" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>',
      T(294, 104, 'Mái áp sát bí', 'Flush roof', { size: 21, weight: 700, fill: RED }),
      T(294, 156, 'Pin 60 °C', 'Cell 60 °C', { size: 21, weight: 800, fill: RED }),
      T(200, 232, 'Hệ số nhiệt ≈ −0,35%/°C trên 25 °C', 'Temp coeff ≈ −0.35%/°C over 25 °C', { size: 21, weight: 700, fill: '#334155' })
    ];
    return svgWrap(400, 286, s.join(''));
  }

  /* Bảng PVout EVN 2026 cho p3 (viewBox 400×328, size 21) */
  function figTableP3() {
    var s = [
      T(200, 26, 'PVout lý thuyết EVN (kWh/kWp/năm)', 'EVN PVout (kWh/kWp/year)', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="64" width="360" height="52" rx="8" fill="#fef3c7"/>',
      T(120, 86, 'Lâm Đồng', 'Lam Dong', { size: 21, weight: 700, fill: INK }),
      T(306, 86, '1 583', '1,583', { size: 21, weight: 800, fill: AMBER }),
      '<rect x="20" y="126" width="360" height="52" rx="8" fill="#e0f2fe"/>',
      T(120, 148, 'Điện Biên', 'Dien Bien', { size: 21, weight: 700, fill: INK }),
      T(306, 148, '1 431', '1,431', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="20" y="188" width="360" height="52" rx="8" fill="#ecfdf5"/>',
      T(120, 210, 'TP.HCM', 'HCMC', { size: 21, weight: 700, fill: INK }),
      T(306, 210, '1 426', '1,426', { size: 21, weight: 800, fill: GREEN }),
      '<rect x="20" y="250" width="360" height="52" rx="8" fill="#f1f5f9"/>',
      T(120, 272, 'Hà Nội', 'Hanoi', { size: 21, weight: 700, fill: INK }),
      T(306, 272, '912', '912', { size: 21, weight: 800, fill: '#475569' })
    ];
    return svgWrap(400, 328, s.join(''));
  }

  /* Summary map riêng của p9-rooftop-solar: 3 bước dọc với vòng tròn bên trái (viewBox 400×296, size 21) */
  function figSummaryMap() {
    var s = [
      T(200, 26, 'Ba bước tính dàn pin áp mái', 'Three rooftop sizing steps', { size: 21, weight: 800, fill: INK }),
      '<circle cx="44" cy="96" r="16" fill="' + AMBER + '"/>',
      '<rect x="72" y="66" width="308" height="60" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      T(226, 92, '1. Tra PVout địa phương', '1. Check local PVout', { size: 21, weight: 800, fill: AMBER }),
      '<circle cx="44" cy="172" r="16" fill="' + BLUE + '"/>',
      '<rect x="72" y="142" width="308" height="60" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(226, 168, '2. Lập bất phương trình', '2. Set up inequality', { size: 21, weight: 800, fill: BLUE }),
      '<circle cx="44" cy="248" r="16" fill="' + GREEN + '"/>',
      '<rect x="72" y="218" width="308" height="60" rx="10" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>',
      T(226, 244, '3. Xét điều kiện mái', '3. Check roof conditions', { size: 21, weight: 800, fill: GREEN })
    ];
    return svgWrap(400, 296, s.join(''));
  }

  /* KeyPoint card riêng của p9-rooftop-solar: thanh nhấn trên + chấm tròn trái (viewBox 400×108, size 21) */
  function figKpSolar(accent, bg, vi, en) {
    return '<svg viewBox="0 0 400 108" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="388" height="96" rx="12" fill="' + bg + '" stroke="' + accent + '" stroke-width="2"/>' +
      '<rect x="6" y="6" width="388" height="10" rx="5" fill="' + accent + '"/>' +
      '<circle cx="38" cy="60" r="14" fill="' + accent + '"/>' +
      T(222, 54, vi, en, { size: 21, weight: 800, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'p9-rooftop-solar',
    version: 1,
    minutes: 25,
    summary: q(
      'Cùng dùng 300 kWh mỗi tháng, vì sao mái nhà ở Hà Nội lại cần nhiều tấm pin mặt trời hơn mái nhà ở TP.HCM?',
      'With the same 300 kWh monthly use, why does a Hanoi roof need more solar panels than one in Ho Chi Minh City?'
    ),
    terms: [
      { vi: 'công suất đỉnh (kWp)', en: 'peak capacity (kWp)', note: q('công suất cực đại của tấm pin đo trong điều kiện chuẩn 1 000 W/m² và 25 °C', 'maximum panel power measured under standard test conditions (1,000 W/m², 25 °C)') },
      { vi: 'PVout', en: 'specific PV output (PVout)', note: q('điện năng lý thuyết phát ra trên mỗi kWp công suất lắp đặt trong một ngày hoặc một năm', 'theoretical electricity generated per kWp of installed capacity per day or per year') },
      { vi: 'hệ số nhiệt độ công suất', en: 'power temperature coefficient', note: q('mức giảm phần trăm công suất cực đại của tấm pin khi nhiệt độ tế bào tăng thêm 1 °C trên 25 °C', 'percent drop in maximum panel power for each 1 °C cell rise above 25 °C') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('VTV24: Điện mặt trời mái nhà giúp tiết kiệm tiền điện thế nào?', 'VTV24: How rooftop solar cuts the power bill (Vietnamese)'), url: 'https://www.youtube.com/watch?v=I-nslTMUxCs' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How peak sun hours determine solar panel count (tiếng Anh)', 'How peak sun hours determine solar panel count (English)'), url: search('peak sun hours calculate how many solar panels needed') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How partial shading and heat affect solar panels (tiếng Anh)', 'How partial shading and heat affect solar panels (English)'), url: search('partial shading bypass diode temperature coefficient solar panel') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giả sử trên nhãn một tấm pin mặt trời ghi 550 Wp. Một ngày có trời sáng khoảng 12 giờ (06:00–18:00). Nếu lấy 0,55 kW × 12 giờ = 6,6 kWh thì có đúng với điện năng tấm pin tạo ra trong ngày không?',
          'Suppose a solar panel is rated 550 Wp on a day with 12 hours of daylight (06:00–18:00). Is 0.55 kW × 12 h = 6.6 kWh a realistic daily energy output?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Tấm pin ghi 550 Wp đặt trên mái nhà trong ngày có ánh sáng từ 06:00 đến 18:00.', 'A 550 Wp solar panel mounted on a roof under daylight from 06:00 to 18:00.')
        },
        prompt: q('Nhận xét nào đúng về công suất phát điện thực tế của tấm pin 550 Wp suốt 12 giờ ban ngày?', 'Which statement best describes the actual output of a 550 Wp panel across 12 daytime hours?'),
        options: [
          { text: q('Tấm pin luôn phát đúng 550 W đều đặn từ lúc mặt trời mọc tới lúc lặn.', 'The panel outputs a steady 550 W continuously from sunrise to sunset.') },
          { text: q('Tấm pin phát vượt xa 550 W vào buổi trưa nắng gắt nên tổng vượt 6,6 kWh.', 'The panel exceeds 550 W in hot midday sun so daily output tops 6.6 kWh.') },
          { text: q('Tấm pin chỉ gần mức đỉnh vài giờ giữa trưa nên điện năng thực tế ít hơn nhiều.', 'It nears peak only around midday, so actual daily energy is much lower.') },
          { text: q('Tấm pin chỉ phát điện đúng lúc đứng bóng, còn lại hoàn toàn bằng 0 W.', 'It generates power only at high noon and outputs exactly 0 W otherwise.') }
        ],
        answer: 2,
        reveal: q(
          'Chính xác! Nắng yếu lúc sáng sớm, chiều muộn và có mây che; tấm pin chỉ gần mức đỉnh vài giờ giữa trưa nên điện năng ngày thực tế ít hơn nhiều so với 0,55 × 12.',
          'Right! Sunlight is weak early and late in the day and clouds pass by; the panel nears peak for only a few midday hours, so daily energy is far below 0.55 × 12.'
        )
      },
      explore: {
        intro: q(
          'Thử chọn địa phương và bấm nút + / − để lắp các tấm pin giả sử loại 400 W (0,40 kWp) sao cho sản lượng tháng đạt mục tiêu 300 kWh/tháng (mô hình PVout EVN 2026).',
          'Pick a city and tap + / − to size sample 400 W (0.40 kWp) panels until monthly output reaches 300 kWh/month (EVN 2026 PVout model).'
        ),
        widget: 'p9-rooftop-solar/roof-sizer',
        tasks: [
          { id: 'size-lam-dong', auto: true, text: q('Ở Lâm Đồng, bấm nút + cho tới khi thanh sản lượng tháng chạm hoặc vượt 300 kWh.', 'In Lam Dong, tap + until the monthly output bar reaches or exceeds 300 kWh.') },
          { id: 'size-hcm', auto: true, text: q('Ở Hà Nội, bấm tới khi đủ 300 kWh.', 'In Hanoi, tap until 300 kWh.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cách ước lượng điện năng và các yếu tố thực tế trên mái nhà', 'Estimating solar yield and real rooftop factors'),
            items: [
              {
                svg: figWhySun(),
                alt: q('Công suất đỉnh kWp đo ở chuẩn phòng thí nghiệm; điện năng thực tế bằng kWp nhân giờ nắng tương đương theo từng địa phương.', 'Peak kWp is a lab rating; real energy equals kWp times local equivalent peak sun hours.'),
                text: q('Điện năng ngày ≈ kWp × giờ nắng tương đương của địa phương.', 'Daily energy ≈ kWp × local equivalent peak sun hours.')
              },
              {
                svg: figWhyFactors(),
                alt: q('Nhiệt độ mặt pin cao và bóng râm cục bộ đều làm giảm công suất phát điện của dàn pin.', 'High panel temperature and partial shading both cut rooftop solar power output.'),
                text: q('Nhiệt độ mặt pin và bóng râm ảnh hưởng rõ tới sản lượng.', 'Panel temperature and shading strongly affect output.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Nguồn: VietNamNet Global (05/09/2026) dẫn bảng PVout lý thuyết EVN 2026 (nguồn thứ cấp), chuyên gia Nguyễn Hữu Khoa trên cùng bài báo, và NREL (2009) / Fraunhofer ISE; nhu cầu điện và công suất tấm pin là giả sử.',
              'Sources: VietNamNet Global (05/09/2026) citing EVN 2026 theoretical PVout (secondary report), expert Nguyen Huu Khoa in that article, and NREL (2009) / Fraunhofer ISE; household demand and panel rating are assumed.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9rs-w1',
              type: 'mcq',
              prompt: q('Vì sao cùng lắp một dàn pin công suất danh định 1 kWp, sản lượng điện trung bình mỗi năm ở TP.HCM lại cao hơn ở Hà Nội?', 'Why does the same 1 kWp rated solar array generate more electricity per year in Ho Chi Minh City than in Hanoi?'),
              options: [
                { text: q('Vì tấm pin bán ở TP.HCM có công suất đỉnh tự động tăng thêm khi trời nóng.', 'Because panels sold in HCMC automatically raise their peak wattage in heat.'), feedback: q('Cùng một tấm pin 1 kWp, nhiệt độ quá cao thậm chí làm giảm hiệu suất; khác biệt nằm ở lượng bức xạ nắng trung bình năm.', 'The same 1 kWp panel actually loses efficiency when too hot; the difference comes from annual solar irradiation.') },
                { text: q('Vì TP.HCM có số giờ nắng tương đương trung bình năm cao hơn Hà Nội.', 'Because HCMC has more annual equivalent peak sun hours than Hanoi.'), correct: true, feedback: q('Chính xác! Theo số liệu PVout lý thuyết của EVN 2026, TP.HCM có bức xạ nắng và số giờ nắng tương đương cao hơn hẳn Hà Nội.', 'Correct! Per EVN 2026 theoretical PVout data, HCMC receives much higher annual solar irradiation than Hanoi.') },
                { text: q('Vì điện lưới ở Hà Nội có hiệu điện thế thấp hơn nên tấm pin phát ít điện.', 'Because Hanoi’s grid voltage is lower so panels produce less electricity.'), feedback: q('Lưới điện sinh hoạt cả nước đều là 220 V; chênh lệch sản lượng do bức xạ Mặt Trời và mây che ở hai miền.', 'Household grid voltage is 220 V nationwide; the yield gap comes from regional sunlight and cloud cover.') },
                { text: q('Vì khí hậu Hà Nội mát hơn nên tấm pin không đủ nhiệt độ để phát điện.', 'Because cooler weather in Hanoi keeps panels too cold to generate power.'), feedback: q('Pin mặt trời dùng ánh sáng chứ không cần nóng để phát điện; trời mát hơn thực ra còn giúp hiệu suất tế bào cao hơn.', 'Solar panels use light, not heat, to generate power; cooler air actually improves cell efficiency.') }
              ],
              explain: q('Sản lượng điện phụ thuộc số giờ nắng tương đương (PVout) tại địa phương; TP.HCM có nhiều nắng quanh năm hơn Hà Nội.', 'Electricity yield depends on local equivalent peak sun hours (PVout); HCMC gets more year-round sunshine than Hanoi.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Ba bước: tra PVout địa phương, lập bất phương trình tìm số tấm, xét điều kiện mái.', 'Three steps: check local PVout, solve the panel inequality, check roof conditions.')
        },
        keyPoints: [
          {
            svg: figKpSolar(AMBER, '#fffbeb', 'kWp khác kWh mỗi ngày', 'kWp differs from daily kWh'),
            alt: q('Công suất đỉnh kWp đo ở điều kiện chuẩn; điện năng ngày phụ thuộc giờ nắng địa phương.', 'Peak kWp is a lab rating; daily kWh depends on local sun hours.'),
            text: q('Nhân kWp với giờ nắng địa phương để ước tính kWh.', 'Multiply kWp by local peak sun hours for kWh.')
          },
          {
            svg: figKpSolar(BLUE, '#f0f9ff', 'Tìm số tấm theo nhu cầu', 'Panel count from demand'),
            alt: q('Lập bất phương trình nối số tấm, kWp, giờ nắng và nhu cầu.', 'Link panels, kWp, sun hours and demand in an inequality.'),
            text: q('Lập n · P · h ≥ W.', 'Set up n · P · h ≥ W.')
          },
          {
            svg: figKpSolar(GREEN, '#ecfdf5', 'Sản lượng còn tùy mái', 'Yield depends on the roof'),
            alt: q('Xét nhiệt độ mặt pin và bóng râm trên mái.', 'Consider cell heat and shade on the roof.'),
            text: q('Xét nhiệt độ mặt pin và bóng râm.', 'Consider cell heat and shade.')
          }
        ],
        links: [
          {
            lesson: 'p9-electric-power',
            note: q('Ôn lại phân biệt công suất điện (W, kW) và năng lượng điện (kWh) trong KHTN 9.', 'Review electric power (W, kW) versus electric energy (kWh) in Science 9.')
          },
          {
            lesson: 'm9-inequalities',
            note: q('Ôn lại cách giải bất phương trình bậc nhất một ẩn và làm tròn nghiệm nguyên (Toán 9).', 'Review solving linear inequalities and rounding integer solutions (Maths 9).')
          }
        ]
      },
      /* Luật 61: thứ tự practice riêng của p9-rooftop-solar: compute -> connect -> real-world -> compute -> what-if -> find-error */
      practice: {
        questions: [
          {
            id: 'p9rs-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Theo số liệu PVout lý thuyết năm 2026 của EVN (VietNamNet, 05/09/2026), TP.HCM đạt 1 426 kWh/kWp/năm. Quy đổi ra số giờ nắng tương đương trung bình mỗi ngày (chia cho 365 ngày, làm tròn đến 1 chữ số thập phân) được bao nhiêu kWh/kWp/ngày?',
              'Per EVN 2026 theoretical PVout data (VietNamNet, 05/09/2026), Ho Chi Minh City reaches 1,426 kWh/kWp/year. Convert this to average daily equivalent sun hours (divide by 365 days, round to 1 decimal place).'
            ),
            answer: 3.9,
            tolerance: 0.05,
            unit: q('kWh/kWp/ngày', 'kWh/kWp/day'),
            wrongFeedback: q('Lấy 1 426 : 365 ≈ 3,907, làm tròn đến 1 chữ số thập phân là 3,9 kWh/kWp/ngày.', 'Compute 1,426 ÷ 365 ≈ 3.907, which rounds to 3.9 kWh/kWp/day.'),
            explain: q('1 426 : 365 ≈ 3,91 → lấy tròn 3,9 kWh/kWp/ngày (tương tự Hà Nội: 912 : 365 ≈ 2,5 kWh/kWp/ngày).', '1,426 ÷ 365 ≈ 3.91 → 3.9 kWh/kWp/day (similarly Hanoi: 912 ÷ 365 ≈ 2.5 kWh/kWp/day).')
          },
          {
            id: 'p9rs-p2',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectP2(),
              alt: q('Hai mái cùng nắng 1 000 W/m²: mái thoáng gió có nhiệt độ pin 30 °C, mái áp sát bí gió có nhiệt độ pin 60 °C; hệ số nhiệt khoảng −0,35%/°C trên 25 °C.', 'Two roofs under 1,000 W/m² sun: ventilated cell at 30 °C vs flush roof cell at 60 °C; temp coeff ≈ −0.35%/°C above 25 °C.')
            },
            prompt: q(
              'Nối KHTN 9 (Công suất điện) và dữ liệu thực tế: hai dàn pin giống hệt nhau cùng nhận nắng 1 000 W/m² nhưng một mái thoáng gió (pin 30 °C) và một mái bí gió (pin 60 °C). Mái nào phát công suất điện cao hơn?',
              'Linking Science 9 (Electric power) and field data: two identical arrays receive 1,000 W/m² sunlight, one ventilated (cell 30 °C) and one flush (cell 60 °C). Which roof outputs more power?'
            ),
            options: [
              { text: q('Mái bí gió 60 °C vì nhiệt độ càng cao thì pin sinh điện càng mạnh.', 'The 60 °C flush roof because hotter panels generate more electricity.'), feedback: q('Hệ số nhiệt độ công suất là số âm (−0,35%/°C): pin càng nóng trên 25 °C thì điện áp và công suất cực đại càng giảm.', 'The power temperature coefficient is negative (−0.35%/°C): hotter cells above 25 °C drop in voltage and power.') },
              { text: q('Mái thoáng gió 30 °C vì nhiệt cao làm giảm hiệu suất mặt pin.', 'The 30 °C ventilated roof because high heat lowers panel efficiency.'), correct: true, feedback: q('Chính xác! Tăng từ 30 °C lên 60 °C (thêm 30 °C) làm công suất giảm khoảng 30 × 0,35% ≈ 10,5%, nên mái thoáng gió phát cao hơn.', 'Correct! Rising 30 °C hotter cuts output by roughly 30 × 0.35% ≈ 10.5%, so the ventilated roof yields more power.') },
              { text: q('Hai mái phát bằng nhau vì cùng nhận cường độ nắng 1 000 W/m².', 'Both roofs output identical power since both get 1,000 W/m² sunlight.'), feedback: q('Cường độ nắng giống nhau nhưng hiệu suất tế bào quang điện giảm khi nhiệt độ mặt pin tăng cao.', 'Sunlight is equal, yet photovoltaic cell efficiency drops as cell temperature climbs.') },
              { text: q('Mái thoáng gió 30 °C nhưng chỉ hơn chưa tới 1% vì nhiệt ít ảnh hưởng.', 'The 30 °C ventilated roof, but by under 1% as heat barely affects output.'), feedback: q('Chênh 30 °C với hệ số −0,35%/°C làm giảm khoảng 10,5% công suất — mức hao hụt rõ rệt, không dưới 1%.', 'A 30 °C rise at −0.35%/°C cuts power by about 10.5% — a sizable drop, not under 1%.') }
            ],
            explain: q('Khi nhiệt độ tế bào pin tăng trên chuẩn 25 °C, hiệu suất và công suất cực đại giảm (khoảng −0,35%/°C), nên mái thoáng mát phát điện cao hơn.', 'Above the 25 °C standard, cell efficiency and peak power fall (around −0.35%/°C), so the cooler ventilated roof produces more.')
          },
          {
            id: 'p9rs-p3',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figTableP3(),
              alt: q('Bảng PVout lý thuyết EVN 2026: Lâm Đồng 1 583, Điện Biên 1 431, TP.HCM 1 426, Hà Nội 912 kWh/kWp/năm.', 'EVN 2026 PVout table: Lam Dong 1,583, Dien Bien 1,431, HCMC 1,426, Hanoi 912 kWh/kWp/year.')
            },
            prompt: q(
              'Đọc bảng PVout lý thuyết năm 2026 của EVN ở hình trên. Nhận xét nào sau đây rút ra ĐÚNG từ dữ liệu bảng?',
              'Read the EVN 2026 theoretical PVout table above. Which conclusion is accurately supported by the data?'
            ),
            options: [
              { text: q('Mọi tỉnh phía Bắc đều có tiềm năng điện mặt trời thấp giống như Hà Nội.', 'Every northern province has low solar potential just like Hanoi.'), feedback: q('Điện Biên thuộc miền Bắc nhưng đạt tới 1 431 kWh/kWp/năm, cao ngang ngửa TP.HCM (1 426).', 'Dien Bien is in the north yet reaches 1,431 kWh/kWp/year, on par with HCMC (1,426).') },
              { text: q('Lâm Đồng cao nhất bảng, còn Điện Biên ở miền Bắc đạt ngang ngửa TP.HCM.', 'Lam Dong leads the table, and northern Dien Bien rivals HCMC.'), correct: true, feedback: q('Chính xác! Lâm Đồng dẫn đầu (1 583), và Điện Biên (1 431) thậm chí nhỉnh hơn nhẹ so với TP.HCM (1 426) dù nằm ở miền Bắc.', 'Correct! Lam Dong leads at 1,583, and Dien Bien (1,431) slightly edges out HCMC (1,426) despite being in the north.') },
              { text: q('TP.HCM luôn có sản lượng lý thuyết cao nhất cả nước nhờ nằm ở miền Nam.', 'HCMC always has the highest theoretical output nationwide since it is south.'), feedback: q('Trong bảng, Lâm Đồng (1 583) và Điện Biên (1 431) đều cao hơn TP.HCM (1 426).', 'In the table, both Lam Dong (1,583) and Dien Bien (1,431) exceed HCMC (1,426).') },
              { text: q('Hà Nội đạt hơn 70% sản lượng của Lâm Đồng nên hai nơi lắp cùng số tấm pin.', 'Hanoi reaches over 70% of Lam Dong’s yield so both use the same panel count.'), feedback: q('912 / 1 583 ≈ 57,6%, thấp hơn nhiều mức 70% nên Hà Nội cần nhiều tấm hơn rõ rệt.', '912 / 1,583 ≈ 57.6%, well below 70%, so Hanoi needs noticeably more panels.') }
            ],
            explain: q('Theo EVN 2026, Lâm Đồng cao nhất (1 583 kWh/kWp/năm), còn Điện Biên ở Tây Bắc đạt 1 431, ngang ngửa TP.HCM (1 426).', 'Per EVN 2026, Lam Dong leads (1,583 kWh/kWp/year), and northwestern Dien Bien reaches 1,431, rivaling HCMC (1,426).')
          },
          {
            id: 'p9rs-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử một tấm pin 550 W (0,55 kWp) lắp ở TP.HCM có PVout = 1 426 kWh/kWp/năm (EVN 2026 qua VietNamNet). Trung bình mỗi ngày một tấm pin này cho bao nhiêu kWh điện? (Tính 0,55 × 1 426 : 365, làm tròn 2 chữ số thập phân.)',
              'Suppose one 550 W (0.55 kWp) panel in HCMC has PVout = 1,426 kWh/kWp/year (EVN 2026 via VietNamNet). How many kWh does one panel generate per day on average? (Compute 0.55 × 1,426 ÷ 365, round to 2 decimal places.)'
            ),
            answer: 2.15,
            tolerance: 0.02,
            unit: q('kWh/ngày', 'kWh/day'),
            wrongFeedback: q('Tính bằng số gốc: 0,55 × 1 426 : 365 ≈ 2,149, làm tròn 2 chữ số thập phân là 2,15 kWh/ngày.', 'Compute with unrounded data: 0.55 × 1,426 ÷ 365 ≈ 2.149, which rounds to 2.15 kWh/day.'),
            explain: q('Mỗi ngày một tấm 0,55 kWp ở TP.HCM tạo trung bình 0,55 × 1 426 : 365 ≈ 2,15 kWh/ngày.', 'One 0.55 kWp panel in HCMC produces on average 0.55 × 1,426 ÷ 365 ≈ 2.15 kWh/day.')
          },
          {
            id: 'p9rs-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Một tấm pin mặt trời mắc nối tiếp các tế bào quang điện (có 3 nhánh diode bypass) bị bóng cột điện che kín một góc nhỏ khoảng 1/10 diện tích tấm. Theo thực nghiệm của NREL (2009), sản lượng điện của tấm sẽ ra sao?',
              'A solar panel with series-wired cells (3 bypass-diode strings) has a pole shadow covering about 1/10 of its area. Per NREL (2009) experiments, what happens to its power output?'
            ),
            options: [
              { text: q('Giảm đúng 1/10 (10%) vì phần diện tích không bị che vẫn phát độc lập.', 'Drops by exactly 1/10 (10%) since unshaded cells work independently.'), feedback: q('Các tế bào mắc nối tiếp bị giới hạn bởi tế bào yếu nhất hoặc kích hoạt diode bypass ngắt cả nhánh, nên mất điện lớn hơn tỉ lệ che.', 'Series-wired cells are limited by the shaded cell or trigger a bypass diode across a whole string, losing far more than 10%.') },
              { text: q('Giảm hơn hẳn 1/10 (tới ~1/3) vì diode bypass ngắt cả một nhánh pin.', 'Drops far past 1/10 (up to ~1/3) as a bypass diode drops a string.'), correct: true, feedback: q('Chính xác! Nghiên cứu NREL (2009) chỉ ra bóng che một phần nhỏ cũng đủ kích hoạt diode bypass, làm mất sản lượng của cả nhánh 1/3 tấm pin.', 'Correct! NREL (2009) showed even small partial shade can trigger a bypass diode, cutting out an entire 1/3 string of the module.') },
              { text: q('Không giảm chút nào vì các tế bào còn lại tự tăng công suất bù phần bị che.', 'Does not drop at all because other cells boost output to compensate.'), feedback: q('Các tế bào còn sáng không thể phát vượt mức bức xạ nắng chúng nhận được để bù cho phần bị che.', 'Sunlit cells cannot exceed their own sunlight limit to make up for shaded cells.') },
              { text: q('Tăng nhẹ sản lượng vì bóng râm làm mát chỗ bị che giúp cả tấm chạy khỏe hơn.', 'Rises slightly because the shadow cools that spot and boosts the panel.'), feedback: q('Mất ánh sáng cục bộ trong mạch nối tiếp gây sụt công suất lớn hơn rất nhiều so với chút lợi ích làm mát.', 'Losing light in a series string causes a huge power drop that far outweighs any local cooling.') }
            ],
            explain: q('Trong mạch pin nối tiếp, bóng râm che một phần nhỏ có thể kích hoạt diode bypass ngắt cả nhánh, làm sụt điện nhiều hơn hẳn tỉ lệ diện tích bị che (NREL, 2009).', 'In series strings, small partial shading can trigger a bypass diode across a whole sub-string, causing disproportionate power loss (NREL, 2009).')
          },
          {
            id: 'p9rs-p6',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Giải bài toán lắp pin 550 W ở TP.HCM cho nhu cầu tối thiểu 10 kWh/ngày, Minh tính được n ≥ 4,65 rồi kết luận: "Lắp 4 tấm cho tiết kiệm chi phí là đủ 10 kWh/ngày." Minh sai ở đâu?',
              'Solving for 550 W panels in HCMC to meet at least 10 kWh/day, Minh gets n ≥ 4.65 and says: "Install 4 panels to save money; that still meets 10 kWh/day." What is Minh’s mistake?'
            ),
            options: [
              { text: q('Minh quên nhân thêm 2 để tính cho cả ban đêm nên phải lắp ít nhất 9 tấm.', 'Minh forgot to double for nighttime, so at least 9 panels are required.'), feedback: q('10 kWh/ngày đã là tổng nhu cầu cả ngày (300 kWh/tháng); lỗi của Minh là làm tròn xuống nghiệm bất phương trình ≥.', '10 kWh/day already covers the whole day (300 kWh/month); Minh’s error is rounding down a ≥ inequality.') },
              { text: q('Minh làm tròn xuống 4 tấm nên chỉ phát khoảng 8,60 kWh/ngày, không đủ 10 kWh.', 'Minh rounded down to 4 panels, yielding ~8.60 kWh/day, short of 10 kWh.'), correct: true, feedback: q('Chính xác! Tính theo số gốc 1 426/365, 4 tấm chỉ cho 4 × 0,55 × (1 426/365) ≈ 8,60 kWh/ngày < 10 kWh; muốn đủ phải làm tròn lên 5 tấm.', 'Correct! Using unrounded 1,426/365, 4 panels give only ~8.60 kWh/day < 10 kWh; you must round up to 5 panels.') },
              { text: q('Minh tính sai phép chia; đúng ra n ≥ 3,65 nên 4 tấm vẫn thừa điện mỗi ngày.', 'Minh misdivided; actually n ≥ 3.65 so 4 panels still give surplus power.'), feedback: q('10 ÷ [0,55 × (1 426/365)] ≈ 4,65 là đúng, nên 4 tấm bị thiếu điện so với yêu cầu tối thiểu.', '10 ÷ [0.55 × (1,426/365)] ≈ 4.65 is right, so 4 panels fall short of the minimum target.') },
              { text: q('Minh dùng sai đơn vị vì tấm 550 W tương ứng 5,5 kWp chứ không phải 0,55 kWp.', 'Minh misconverted units since a 550 W panel equals 5.5 kWp, not 0.55 kWp.'), feedback: q('1 kW = 1 000 W nên 550 W = 0,55 kWp là hoàn toàn đúng; sai ở bước làm tròn xuống.', '1 kW = 1,000 W so 550 W = 0.55 kWp is right; the mistake is rounding down.') }
            ],
            explain: q('Nghiệm n ≥ 4,65 phải làm tròn lên 5 tấm vì 4 tấm chỉ tạo khoảng 8,60 kWh/ngày < 10 kWh/ngày (tính bằng số gốc 1 426/365).', 'Solutions to n ≥ 4.65 must round up to 5 panels because 4 panels yield only ~8.60 kWh/day < 10 kWh/day (using unrounded 1,426/365).')
          }
        ]
      },
      /* Luật 61: thứ tự apply riêng của p9-rooftop-solar: real-world -> real-world -> real-world -> find-error */
      apply: {
        intro: q('Vận dụng kiến thức về PVout, bất phương trình, bóng râm và nhiệt độ pin để đưa ra quyết định lắp đặt thực tế.', 'Apply PVout data, inequalities, shading, and panel heat to real rooftop solar decisions.'),
        questions: [
          {
            id: 'p9rs-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử một nhà ở Hà Nội cũng dùng 10 kWh/ngày (300 kWh/tháng) và lắp loại pin 550 W (0,55 kWp), với PVout = 912 kWh/kWp/năm (EVN 2026 qua VietNamNet). Tính bằng số gốc 912 : 365 trước khi làm tròn, Hà Nội cần ít nhất bao nhiêu tấm pin và nhiều hơn TP.HCM (5 tấm) mấy tấm?',
              'Suppose a Hanoi home also uses 10 kWh/day (300 kWh/month) with 550 W (0.55 kWp) panels at PVout = 912 kWh/kWp/year (EVN 2026 via VietNamNet). Using unrounded 912 ÷ 365, how many panels does Hanoi need, and how many more than HCMC (5 panels)?'
            ),
            options: [
              { text: q('Cần ít nhất 5 tấm, bằng đúng số tấm của nhà ở TP.HCM.', 'Needs at least 5 panels, the exact same count as the HCMC home.'), feedback: q('Ở Hà Nội, 5 tấm chỉ tạo 5 × 0,55 × (912/365) ≈ 6,87 kWh/ngày, thiếu hơn 3 kWh mỗi ngày.', 'In Hanoi, 5 panels produce only 5 × 0.55 × (912/365) ≈ 6.87 kWh/day, over 3 kWh short.') },
              { text: q('Cần ít nhất 7 tấm, nhiều hơn nhà ở TP.HCM 2 tấm pin.', 'Needs at least 7 panels, 2 more panels than the HCMC home.'), feedback: q('7 tấm cho 7 × 0,55 × (912/365) ≈ 9,62 kWh/ngày, vẫn chưa đủ 10 kWh/ngày; cần làm tròn lên 8 tấm.', '7 panels yield 7 × 0.55 × (912/365) ≈ 9.62 kWh/day, still under 10 kWh/day; round up to 8 panels.') },
              { text: q('Cần ít nhất 8 tấm, nhiều hơn nhà ở TP.HCM 3 tấm pin.', 'Needs at least 8 panels, 3 more panels than the HCMC home.'), correct: true, feedback: q('Chính xác! Mỗi tấm cho 0,55 × (912/365) ≈ 1,374 kWh/ngày ⇒ n ≥ 7,28 → làm tròn lên 8 tấm (≈ 10,99 kWh/ngày), nhiều hơn TP.HCM 8 − 5 = 3 tấm.', 'Correct! Each panel yields 0.55 × (912/365) ≈ 1.374 kWh/day ⇒ n ≥ 7.28 → round up to 8 panels (~10.99 kWh/day), 3 more than HCMC.') },
              { text: q('Cần ít nhất 10 tấm, gấp đôi số tấm của nhà ở TP.HCM.', 'Needs at least 10 panels, double the count of the HCMC home.'), feedback: q('8 tấm đã cho ≈ 10,99 kWh/ngày ≥ 10 kWh/ngày nên không cần tới 10 tấm.', '8 panels already produce ~10.99 kWh/day ≥ 10 kWh/day, so 10 panels are unnecessary.') }
            ],
            explain: q('Dùng số gốc 912/365: mỗi tấm phát ≈ 1,374 kWh/ngày ⇒ n ≥ 7,28 → cần tối thiểu 8 tấm tại Hà Nội, nhiều hơn TP.HCM (5 tấm) đúng 3 tấm.', 'Using unrounded 912/365: each panel gives ~1.374 kWh/day ⇒ n ≥ 7.28 → Hanoi needs at least 8 panels, 3 more than HCMC (5 panels).')
          },
          {
            id: 'p9rs-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Mái nhà chú Sơn có hai khoảng trống đủ đặt 6 tấm pin: Vị trí A trống thoáng hoàn toàn từ 08:00 đến 16:00; Vị trí B thuận tiện kéo dây nhưng bị bồn nước hàng xóm đổ bóng che góc 2 tấm từ 10:00 đến 13:00. Chú nên chọn vị trí nào?',
              'Uncle Son’s roof has two spots for 6 panels: Spot A is completely unshaded from 08:00 to 16:00; Spot B has shorter wiring but a neighbor’s water tank shades corners of 2 panels from 10:00 to 13:00. Which spot should he pick?'
            ),
            options: [
              { text: q('Chọn Vị trí A vì bóng che giờ cao điểm trưa làm sụt điện rất mạnh.', 'Pick Spot A because midday shading cuts series panel output sharply.'), correct: true, feedback: q('Chuẩn xác! 10:00–14:00 là khung giờ phát mạnh nhất và bóng che góc trong mạch nối tiếp gây tổn thất lớn hơn hẳn diện tích bị che.', 'Spot on! 10:00–14:00 is peak generation time, and partial shading in series strings cuts output disproportionately.') },
              { text: q('Chọn Vị trí B vì chỉ che góc nhỏ 2 tấm nên mất điện không đáng kể.', 'Pick Spot B since shading small corners of 2 panels loses tiny power.'), feedback: q('Bóng che cục bộ vào khung giờ cao điểm làm giảm mạnh công suất cả nhánh pin nối tiếp.', 'Partial shading during peak midday hours sharply cuts output across the whole series string.') },
              { text: q('Chọn Vị trí B vì bóng bồn nước giúp làm mát pin nên tổng điện vẫn cao hơn.', 'Pick Spot B since the tank’s shadow cools panels for higher output.'), feedback: q('Che ánh sáng trực tiếp làm sụt điện lớn hơn nhiều so với lợi ích làm mát; muốn mát cần khe thoáng gió, không dùng bóng che.', 'Blocking direct sun loses far more power than cooling saves; use rear airflow, never shade, to cool panels.') },
              { text: q('Chọn vị trí nào cũng như nhau miễn tổng công suất ghi trên nhãn là 6 tấm.', 'Either spot works equally well as long as the nameplate has 6 panels.'), feedback: q('Sản lượng thực tế phụ thuộc mạnh vào điều kiện không bị che bóng, không chỉ phụ thuộc nhãn kWp.', 'Real yield strongly depends on avoiding shade, not just the nameplate kWp.') }
            ],
            explain: q('Nên chọn Vị trí A thoáng nắng vì khung 10:00–14:00 là giờ phát cao điểm và bóng che một góc cũng làm sụt điện mạnh.', 'Choose unshaded Spot A since 10:00–14:00 is peak sun and even corner shading heavily cuts series output.')
          },
          {
            id: 'p9rs-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Khi lắp dàn pin áp mái tôn ở vùng nắng nóng, kỹ sư thường nâng khung nhôm tạo khe hở thoáng gió phía dưới tấm pin thay vì dán sát trực tiếp lên mặt tôn. Lý do kỹ thuật chính là gì?',
              'When installing solar panels on a hot metal roof, engineers raise aluminum rails to leave an air gap beneath the panels instead of laying them flat on the metal. What is the main technical reason?'
            ),
            options: [
              { text: q('Để gió đối lưu tản nhiệt, giữ pin mát hơn và đỡ tụt hiệu suất điện.', 'For rear airflow cooling so cells stay cooler and keep high efficiency.'), correct: true, feedback: q('Chính xác! Tản nhiệt tốt giúp nhiệt độ tế bào quang điện gần mức 25 °C hơn, giảm hao hụt công suất do nhiệt.', 'Correct! Airflow keeps cell temperature closer to 25 °C, reducing heat-related power losses.') },
              { text: q('Để tấm pin hấp thu thêm ánh sáng phản chiếu từ mặt dưới mái tôn tối màu.', 'So panels absorb extra light reflected off the dark metal roof underneath.'), feedback: q('Mặt sau tấm pin tiêu chuẩn kín sáng và mái tôn hấp nhiệt mạnh; khe hở chủ yếu giúp đối lưu không khí làm mát pin.', 'Standard panels have opaque backsheets; the air gap mainly cools the panels through convection.') },
              { text: q('Để tăng công suất đỉnh ghi trên nhãn tấm pin từ 550 W lên mức 700 W.', 'To raise the panel’s nameplate peak rating from 550 W up to 700 W.'), feedback: q('Khe thoáng gió không đổi công suất danh định mà giúp pin vận hành gần công suất thiết kế hơn trong ngày nóng.', 'Airflow does not change nameplate wattage; it helps panels stay closer to rated output on hot days.') },
              { text: q('Để mái tôn bên dưới hoàn toàn không cần chống thấm hay bảo dưỡng nữa.', 'So the metal roof beneath never needs waterproofing or maintenance.'), feedback: q('Mái tôn vẫn cần kiểm tra chống thấm; khe thoáng gió phục vụ tản nhiệt cho tấm pin và dễ vệ sinh mái.', 'The roof still needs upkeep; the gap is mainly for cooling panels and roof ventilation.') }
            ],
            explain: q('Khe hở thoáng gió giúp đối lưu tản nhiệt phía sau tấm pin, hạn chế sụt giảm hiệu suất khi trời nắng nóng.', 'An air gap enables convective cooling behind the panels, limiting efficiency drop in hot weather.')
          },
          {
            id: 'p9rs-a4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Đọc bài báo VietNamNet (05/09/2026) dẫn số PVout EVN 2026 thấy Lâm Đồng cao nhất (1 583 kWh/kWp/năm), Hùng kết luận: "Vậy lắp pin ở Lâm Đồng chắc chắn hoàn vốn nhanh hơn mọi nơi khác." Chỗ chưa chặt chẽ trong kết luận của Hùng là gì?',
              'Reading the VietNamNet (05/09/2026) article citing EVN 2026 PVout where Lam Dong leads (1,583 kWh/kWp/year), Hung concludes: "Installing solar in Lam Dong is guaranteed to pay back fastest everywhere." What is flawed in Hung’s conclusion?'
            ),
            options: [
              { text: q('PVout là sản lượng lý thuyết, chưa tính chi phí lắp đặt, giá điện và mức tự dùng.', 'PVout is theoretical yield and omits install cost, tariffs, and self-use.'), correct: true, feedback: q('Chính xác! Như chuyên gia Nguyễn Hữu Khoa lưu ý trên VietNamNet (05/09/2026), PVout chỉ đo điện năng lý thuyết mỗi kWp, không trực tiếp đo hiệu quả kinh tế hay thời gian hoàn vốn.', 'Correct! As expert Nguyen Huu Khoa noted in VietNamNet (05/09/2026), PVout measures theoretical energy per kWp, not direct economic payback.') },
              { text: q('Số 1 583 là sản lượng trung bình cả miền Nam chứ không riêng Lâm Đồng.', '1,583 is the southern regional average rather than Lam Dong’s own figure.'), feedback: q('Trong bảng EVN 2026, 1 583 kWh/kWp/năm là số riêng của Lâm Đồng; chỗ thiếu của Hùng là các yếu tố kinh tế khi tính hoàn vốn.', 'In the EVN 2026 table, 1,583 kWh/kWp/year is Lam Dong’s own value; Hung’s gap is omitting economic payback factors.') },
              { text: q('PVout chỉ đo công suất đỉnh lúc 12 giờ trưa nên không phản ánh cả năm.', 'PVout only measures noon peak power and does not reflect annual output.'), feedback: q('PVout tính theo kWh/kWp/năm nên đã phản ánh sản lượng lý thuyết cả năm, nhưng vẫn chưa tính chi phí lắp đặt và mức tự dùng.', 'PVout is in kWh/kWp/year so it already reflects theoretical annual yield, yet still omits install cost and self-consumption.') },
              { text: q('Thời gian hoàn vốn chỉ phụ thuộc số tấm pin mà không phụ thuộc vị trí lắp.', 'Payback time depends solely on panel count and never on location.'), feedback: q('Vị trí lắp ảnh hưởng lớn tới sản lượng điện, nhưng hoàn vốn còn tùy giá đầu tư, tỷ lệ tự dùng và bóng râm thực tế.', 'Location strongly affects yield, yet payback also depends on upfront cost, self-consumption, and actual shading.') }
            ],
            explain: q('PVout chỉ là sản lượng lý thuyết trên mỗi kWp; thời gian hoàn vốn còn phụ thuộc giá thiết bị, tỷ lệ tự dùng điện và điều kiện mái thực tế.', 'PVout is only theoretical yield per kWp; payback also depends on equipment cost, self-consumption, and real roof conditions.')
          }
        ],
        mission: q(
          'Hôm nay con thử quan sát mái nhà mình lúc 10:00 và 14:00 xem có bị bóng cây hay nhà bên cạnh che không, rồi ước tính khoảng trống thoáng nắng lớn nhất.',
          'Today check your roof at 10:00 and 14:00 to see if nearby trees or buildings cast shadows, and note the largest unshaded area.'
        )
      },
      review: {
        cards: [
          { id: 'p9rs-r1', front: q('Công suất đỉnh kWp trên tấm pin khác gì với điện năng thực tế (kWh) mỗi ngày?', 'How does peak capacity (kWp) differ from actual daily energy (kWh)?'), back: q('kWp đo ở điều kiện chuẩn (1 000 W/m², 25 °C); điện năng ngày thực tế ≈ kWp × số giờ nắng tương đương tại địa phương.', 'kWp is measured at standard test conditions (1,000 W/m², 25 °C); real daily energy ≈ kWp × local peak sun hours.') },
          { id: 'p9rs-r2', front: q('Cách đổi PVout năm (kWh/kWp/năm) sang số giờ nắng tương đương mỗi ngày?', 'How do you convert annual PVout (kWh/kWp/year) to daily equivalent sun hours?'), back: q('Chia PVout năm cho 365 ngày; ví dụ Lâm Đồng đạt 1 583 : 365 ≈ 4,3 kWh/kWp/ngày, còn Hà Nội khoảng 2,5 kWh/kWp/ngày.', 'Divide annual PVout by 365 days; for example Lam Dong gives 1,583 ÷ 365 ≈ 4.3 kWh/kWp/day, while Hanoi is about 2.5 kWh/kWp/day.') },
          { id: 'p9rs-r3', front: q('Khi giải bất phương trình n · P · h ≥ W để chọn số tấm pin đáp ứng đủ nhu cầu tối thiểu, ta làm tròn nghiệm thế nào?', 'When solving n · P · h ≥ W to meet at least a target energy W, how must you round n?'), back: q('Luôn làm tròn lên số nguyên gần nhất (ví dụ n ≥ 6,2 → chọn 7 tấm) để sản lượng không bị hụt so với mục tiêu.', 'Always round up to the next whole integer (e.g., n ≥ 6.2 → 7 panels) so output never falls short of the target.') },
          { id: 'p9rs-r4', front: q('Vì sao ngày trời nóng làm mặt pin lên 60 °C lại cho công suất thấp hơn khi mặt pin mát 30 °C (cùng cường độ nắng)?', 'Why does a hot 60 °C panel output less power than a cool 30 °C panel under the same sunlight?'), back: q('Tế bào quang điện có hệ số nhiệt độ công suất âm (khoảng −0,3% đến −0,4%/°C trên 25 °C), nên nóng quá làm giảm hiệu suất.', 'PV cells have a negative power temperature coefficient (about −0.3% to −0.4%/°C above 25 °C), so heat lowers efficiency.') },
          { id: 'p9rs-r5', front: q('Vì sao bóng râm che chỉ 1/10 diện tích tấm pin nối tiếp lại có thể làm giảm hơn 1/10 sản lượng?', 'Why can shading just 1/10 of a series-wired panel cut output by more than 1/10?'), back: q('Tế bào bị che cản dòng cả chuỗi hoặc kích hoạt diode bypass ngắt cả một nhánh pin (NREL, 2009).', 'A shaded cell limits series current or triggers a bypass diode that drops an entire sub-string (NREL, 2009).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
