/* ==========================================================================
   Đề ôn cuối học kỳ 1 · Khoa học tự nhiên 9 (Kết nối tri thức)
   Phần chính Vật lí (16 câu, Chương I–IV) + 2 phần tuỳ chọn (4 câu Hoá · Kim loại,
   4 câu Sinh · Di truyền Mendel) + 3 bài tự luận Vật lí · khoảng 60 phút.
   Nguồn tham khảo: SGK Khoa học tự nhiên 9 — Bộ Kết nối tri thức với cuộc sống
   (NXB Giáo dục Việt Nam, CT GDPT 2018), đối chiếu trực tiếp từ SGK-OCR/k9
   (mục lục trang 005–006, Chương I–IV, VI, XI) và các bài học p9/c9/b9 trong lessons/.
   Khuôn mã theo js/semester-review.js và js/semester-toan6.js.
   Bản quyền nội dung: 100% câu hỏi song ngữ, 3 bài tự luận và 4 hình SVG
   tự biên soạn mới cho lô LO-40, không sao chép hay chuyển thể từ nguồn bên ngoài.
   ========================================================================== */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var item = {
      id: id,
      type: 'mcq',
      kind: kind,
      prompt: { vi: pVi, en: pEn },
      options: options,
      explain: { vi: eVi, en: eEn }
    };
    if (figure) item.figure = figure;
    return item;
  }
  function fig(svg, altVi, altEn) {
    return { svg: svg, alt: { vi: altVi, en: altEn } };
  }

  /* Hình 1 (k9-p1-6): Tia sáng truyền từ không khí vào nước (khúc xạ) */
  var figRefract = fig(
    '<svg viewBox="0 0 360 176" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="168" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<rect x="6" y="88" width="348" height="82" rx="10" fill="#dbeafe"/>' +
    '<line x1="16" y1="88" x2="344" y2="88" stroke="#0284c7" stroke-width="2.5"/>' +
    '<line x1="180" y1="18" x2="180" y2="160" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>' +
    '<line x1="88" y1="24" x2="180" y2="88" stroke="#dc2626" stroke-width="3"/>' +
    '<line x1="180" y1="88" x2="224" y2="154" stroke="#dc2626" stroke-width="3"/>' +
    '<text x="72" y="76" font-size="18" font-weight="700" fill="#334155">Không khí</text>' +
    '<text x="72" y="114" font-size="18" font-weight="700" fill="#0369a1">Nước</text>' +
    '<text x="160" y="54" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">i</text>' +
    '<text x="196" y="136" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">r</text>' +
    '<text x="278" y="46" text-anchor="middle" font-size="18" fill="#475569">Pháp tuyến</text>' +
    '</svg>',
    'Tia sáng màu đỏ truyền từ không khí phía trên vào nước phía dưới qua mặt phân cách, có pháp tuyến nét đứt và kí hiệu góc tới i, góc khúc xạ r.',
    'A red light ray travelling from air into water across the boundary, showing dashed normal line, angle of incidence i, and angle of refraction r.'
  );

  /* Hình 2 (k9-p1-9): Thấu kính hội tụ với tia tới song song trục chính */
  var figConvexLens = fig(
    '<svg viewBox="0 0 360 166" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="158" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<line x1="22" y1="90" x2="338" y2="90" stroke="#475569" stroke-width="2"/>' +
    '<line x1="180" y1="24" x2="180" y2="150" stroke="#1d4ed8" stroke-width="3.5"/>' +
    '<polyline points="170,34 180,22 190,34" fill="none" stroke="#1d4ed8" stroke-width="3"/>' +
    '<polyline points="170,140 180,152 190,140" fill="none" stroke="#1d4ed8" stroke-width="3"/>' +
    '<line x1="36" y1="50" x2="180" y2="50" stroke="#dc2626" stroke-width="3"/>' +
    '<polygon points="124,50 112,44 112,56" fill="#dc2626"/>' +
    '<circle cx="100" cy="90" r="4" fill="#0f172a"/>' +
    '<circle cx="260" cy="90" r="4" fill="#0f172a"/>' +
    '<text x="100" y="116" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">F</text>' +
    '<text x="166" y="116" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">O</text>' +
    '<text x="260" y="116" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">F\'</text>' +
    '<text x="262" y="54" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">Tia ló ?</text>' +
    '</svg>',
    'Kí hiệu thấu kính hội tụ đặt tại O trên trục chính có hai tiêu điểm F và F\', tia tới đỏ song song trục chính chiếu vào thấu kính.',
    'Convex lens symbol at O on the principal axis with foci F and F\', and an incoming parallel red ray.'
  );

  /* Hình 3 (k9-p1-12): Mạch điện gồm R1 = 6 Ω nối tiếp R2 = 12 Ω vào nguồn U = 9 V */
  var figSeriesCircuit = fig(
    '<svg viewBox="0 0 360 166" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="158" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<line x1="48" y1="56" x2="94" y2="56" stroke="#0f172a" stroke-width="2.5"/>' +
    '<rect x="94" y="42" width="66" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
    '<line x1="160" y1="56" x2="200" y2="56" stroke="#0f172a" stroke-width="2.5"/>' +
    '<rect x="200" y="42" width="66" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<line x1="266" y1="56" x2="312" y2="56" stroke="#0f172a" stroke-width="2.5"/>' +
    '<line x1="48" y1="56" x2="48" y2="124" stroke="#0f172a" stroke-width="2.5"/>' +
    '<line x1="312" y1="56" x2="312" y2="124" stroke="#0f172a" stroke-width="2.5"/>' +
    '<line x1="48" y1="124" x2="146" y2="124" stroke="#0f172a" stroke-width="2.5"/>' +
    '<line x1="214" y1="124" x2="312" y2="124" stroke="#0f172a" stroke-width="2.5"/>' +
    '<text x="127" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#92400e">R₁ = 6 Ω</text>' +
    '<text x="233" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#1e40af">R₂ = 12 Ω</text>' +
    '<text x="180" y="132" text-anchor="middle" font-size="19" font-weight="700" fill="#dc2626">U = 9 V</text>' +
    '<text x="180" y="96" text-anchor="middle" font-size="18" fill="#334155">Cường độ I = ?</text>' +
    '</svg>',
    'Sơ đồ mạch điện gồm hai điện trở R1 = 6 ôm và R2 = 12 ôm mắc nối tiếp vào nguồn hiệu điện thế U = 9 V.',
    'Circuit diagram with resistors R1 = 6 Ω and R2 = 12 Ω connected in series to a 9 V supply.'
  );

  /* Hình 4 (k9-b1-3): Sơ đồ lai hai cặp tính trạng Mendel AaBb × AaBb */
  var figDihybrid = fig(
    '<svg viewBox="0 0 360 156" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="148" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<rect x="46" y="22" width="268" height="44" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    '<text x="180" y="51" text-anchor="middle" font-size="19" font-weight="700" fill="#14532d">F₁ × F₁: AaBb × AaBb</text>' +
    '<line x1="180" y1="66" x2="180" y2="92" stroke="#334155" stroke-width="2.5"/>' +
    '<polygon points="180,98 173,86 187,86" fill="#334155"/>' +
    '<rect x="46" y="100" width="268" height="42" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    '<text x="180" y="128" text-anchor="middle" font-size="18" font-weight="700" fill="#92400e">Tỉ lệ kiểu hình F₂ = ?</text>' +
    '</svg>',
    'Sơ đồ phép lai hai cặp tính trạng F1 tự thụ phấn AaBb lai AaBb, mũi tên chỉ xuống ô hỏi tỉ lệ kiểu hình F2.',
    'Diagram of a dihybrid cross F1 AaBb × AaBb pointing down to the unknown F2 phenotype ratio.'
  );

  var groups = [
    /* ══════════════════════════════════════════════════════════════════
       PHẦN CHÍNH: VẬT LÍ (Chương I–IV, Bài 1–15) — 16 câu
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần chính · Vật lí (Chương I–IV, Bài 1–15)', en: 'Main part · Physics (Chapters I–IV, Lessons 1–15)' },
      recap: [
        { vi: 'Động năng Wđ = ½mv²; thế năng Wt = P·h; công A = F·s; công suất P = A/t (đơn vị W, J, s).', en: 'Kinetic energy Wk = ½mv²; potential energy Wp = P·h; work A = F·s; power P = A/t.' },
        { vi: 'Chiết suất n = c/v; đo tiêu cự Silbermann f = (d + d\')/4 khi d = d\' = 2f.', en: 'Refractive index n = c/v; Silbermann focal length f = (d + d\')/4 when d = d\' = 2f.' },
        { vi: 'Định luật Ohm I = U/R; nối tiếp R = R₁ + R₂; song song 1/R = 1/R₁ + 1/R₂; điện năng W = U·I·t = P·t.', en: 'Ohm\'s law I = U/R; series R = R₁ + R₂; parallel 1/R = 1/R₁ + 1/R₂; energy W = U·I·t = P·t.' }
      ],
      items: [
        {
          review: 'p9-lab-report',
          question: q('k9-p1-1', 'explain',
            'Trong một bài báo cáo nghiên cứu khoa học, bảng số liệu đo thực nghiệm và biểu đồ thường đặt ở mục nào?',
            'In a scientific report, where are experimental data tables and charts normally placed?',
            [
              o('Kết quả', 'Results', 'Mục Kết quả trình bày khách quan số liệu đo, bảng biểu và đồ thị thu được.', 'The Results section presents measured data, tables, and graphs.', true),
              o('Tiêu đề bài báo cáo', 'Report title', 'Tiêu đề chỉ nêu ngắn gọn tên vấn đề nghiên cứu trong một câu.', 'The title only states the research topic briefly.'),
              o('Tài liệu tham khảo', 'References list', 'Tài liệu tham khảo liệt kê sách báo và nguồn trích dẫn ở cuối bài.', 'References list cited books and articles at the end.'),
              o('Lời giới thiệu mở đầu', 'Opening introduction', 'Phần Giới thiệu nêu lí do chọn đề tài và mục tiêu, chưa đưa bảng đo.', 'The Introduction explains background and aims, not measured tables.')
            ],
            'Bảng số liệu đo đạc và biểu đồ thuộc mục Kết quả trong báo cáo khoa học.',
            'Measured tables and graphs belong in the Results section.')
        },
        {
          review: 'p9-mechanical-energy',
          question: q('k9-p1-2', 'compute',
            'Một xe máy có tổng khối lượng 100 kg đang chạy thẳng đều với tốc độ 10 m/s. Động năng của xe là bao nhiêu?',
            'A motorbike with total mass 100 kg moves at 10 m/s. What is its kinetic energy?',
            [
              o('5 000 J', '5,000 J', 'Áp dụng Wđ = ½·m·v² = ½·100·10² = 5 000 J.', 'Using Wk = ½·m·v² = ½·100·10² = 5,000 J.', true),
              o('10 000 J', '10,000 J', 'Con quên hệ số ½ trong công thức động năng Wđ = ½·m·v².', 'You forgot the ½ factor in Wk = ½·m·v².'),
              o('500 J', '500 J', 'Con quên bình phương tốc độ v = 10 m/s (10² = 100).', 'You forgot to square the speed (10² = 100).'),
              o('1 000 J', '1,000 J', 'Con lấy m·v = 100·10; công thức động năng phải có ½ và v².', 'Use ½·m·v², not m·v.')
            ],
            'Động năng của xe là Wđ = ½ · 100 · 10² = 5 000 J.',
            'Kinetic energy is Wk = ½ · 100 · 10² = 5,000 J.')
        },
        {
          review: 'p9-mechanical-energy',
          question: q('k9-p1-3', 'real-world',
            'Tại nhà máy thuỷ điện Hoà Bình, nước từ hồ chứa trên cao đổ xuống làm quay tua-bin. Có sự chuyển hoá cơ năng chính nào?',
            'At Hoa Binh hydropower plant, water falls from the high reservoir to spin turbines. What main energy conversion occurs?',
            [
              o('Thế năng thành động năng', 'Potential to kinetic energy', 'Nước trên cao tích trữ thế năng trọng trường; khi chảy xuống tốc độ tăng mạnh nên chuyển thành động năng.', 'High water stores gravitational potential energy, which turns into kinetic energy as it falls.', true),
              o('Động năng thành quang năng', 'Kinetic to light energy', 'Dòng nước chảy làm quay tua-bin phát điện, không tự biến trực tiếp thành ánh sáng.', 'Falling water spins turbines rather than directly creating light.'),
              o('Nhiệt năng thành thế năng', 'Thermal to potential energy', 'Nước chảy nhờ trọng lực ở độ cao, không phải nhờ đun nóng.', 'Water flows due to height and gravity, not heating.'),
              o('Hoá năng thành nhiệt năng', 'Chemical to thermal energy', 'Thuỷ điện khai thác cơ năng dòng nước, không đốt cháy nhiên liệu.', 'Hydropower uses mechanical energy of water, not fuel combustion.')
            ],
            'Nước ở độ cao có thế năng trọng trường; khi chảy xuống tua-bin, thế năng chuyển hoá thành động năng.',
            'Gravitational potential energy of stored water converts into kinetic energy as it falls.')
        },
        {
          review: 'p9-work-power',
          question: q('k9-p1-4', 'compute',
            'Một người kéo đều gầu nước nặng 80 N lên cao 5 m trong 10 giây. Công suất của người kéo là bao nhiêu?',
            'A person lifts an 80 N bucket steadily by 5 m in 10 seconds. What is their power output?',
            [
              o('40 W', '40 W', 'Công A = F·s = 80·5 = 400 J; công suất P = A/t = 400/10 = 40 W.', 'Work A = 80·5 = 400 J; power P = 400/10 = 40 W.', true),
              o('400 W', '400 W', '400 J là công thực hiện, còn phải chia cho thời gian 10 s để ra công suất.', '400 J is the work done; divide by 10 s for power.'),
              o('160 W', '160 W', 'Kiểm tra lại: 80 · 5 : 10 = 40 W, không phải 160 W.', 'Recheck: 80 × 5 / 10 = 40 W.'),
              o('4 000 W', '4,000 W', 'Con nhân thêm 10 s thay vì chia cho thời gian t.', 'Divide by time t = 10 s rather than multiplying.')
            ],
            'Công kéo gầu nước A = 80 · 5 = 400 J, nên công suất P = 400 : 10 = 40 W.',
            'Work A = 80 · 5 = 400 J, so power P = 400 / 10 = 40 W.')
        },
        {
          review: 'p9-work-power',
          question: q('k9-p1-5', 'find-error',
            'Một máy bơm sinh công 3 600 J trong 2 phút. Bạn Hùng tính công suất là 3 600 : 2 = 1 800 W. Bạn Hùng sai ở bước nào?',
            'A pump does 3,600 J of work in 2 minutes. Hung computes power as 3,600 / 2 = 1,800 W. What is Hung\'s mistake?',
            [
              o('Chưa đổi 2 phút ra 120 giây', 'Did not convert 2 min to 120 s', 'Trong công thức P = A/t, t phải tính bằng giây: 2 phút = 120 s nên P = 3 600 : 120 = 30 W.', 'Time must be in seconds: 2 min = 120 s, giving P = 3,600 / 120 = 30 W.', true),
              o('Chia nhầm công cho thời gian', 'Divided work by time wrongly', 'Công thức P = A/t đúng là lấy công chia thời gian; lỗi chỉ ở đơn vị phút.', 'Power is indeed work divided by time; the error is using minutes.'),
              o('Đơn vị công suất phải là jun (J)', 'Power unit should be joules (J)', 'Jun là đơn vị của công và năng lượng; đơn vị công suất là oát (W).', 'Joules measure work; watts (W) measure power.'),
              o('Bạn Hùng tính hoàn toàn chính xác', 'Hung calculated everything right', 'Không đổi phút sang giây làm kết quả lớn gấp 60 lần giá trị thật (30 W).', 'Leaving time in minutes makes the answer 60 times too big.')
            ],
            'Phải đổi t = 2 phút = 120 s trước khi chia: P = 3 600 : 120 = 30 W.',
            'Convert t = 2 min = 120 s first: P = 3,600 / 120 = 30 W.')
        },
        {
          review: 'p9-refraction',
          question: q('k9-p1-6', 'explain',
            'Quan sát tia sáng truyền từ không khí vào nước dưới góc tới i > 0°. Mối quan hệ nào giữa góc khúc xạ r và góc tới i là đúng?',
            'Look at the light ray entering water from air at angle i > 0°. How does refraction angle r compare with i?',
            [
              o('Góc r nhỏ hơn góc i', 'Angle r is smaller than i', 'Khi ánh sáng đi từ môi trường chiết suất nhỏ (không khí) sang lớn (nước), tia khúc xạ lệch gần pháp tuyến nên r < i.', 'Going from lower to higher refractive index bends the ray toward the normal, so r < i.', true),
              o('Góc r lớn hơn góc i', 'Angle r is larger than i', 'r > i chỉ xảy ra khi tia sáng truyền từ nước ra không khí.', 'r > i happens when light travels from water out into air.'),
              o('Góc r luôn bằng góc i', 'Angle r always equals i', 'Chỉ khi chiếu vuông góc mặt phân cách (i = 0°) thì r mới bằng i.', 'r equals i only when the ray hits straight on (i = 0°).'),
              o('Không có tia khúc xạ trong nước', 'No refracted ray enters water', 'Từ không khí vào nước luôn có tia khúc xạ; phản xạ toàn phần chỉ xảy ra chiều ngược lại.', 'Light entering water from air always refracts.')
            ],
            'Ánh sáng truyền từ không khí (n₁ ≈ 1) vào nước (n₂ ≈ 1,33) bị khúc xạ gần pháp tuyến hơn nên r < i.',
            'Entering water from air bends the ray toward the normal, so r < i.',
            figRefract)
        },
        {
          review: 'p9-refraction',
          question: q('k9-p1-7', 'compute',
            'Tốc độ ánh sáng trong chân không là c = 3 · 10⁸ m/s, chiết suất của thuỷ tinh là n = 1,5. Tốc độ ánh sáng trong thuỷ tinh là bao nhiêu?',
            'Light speed in vacuum is c = 3 × 10⁸ m/s and glass has refractive index n = 1.5. What is light speed in glass?',
            [
              o('2 · 10⁸ m/s', '2 × 10⁸ m/s', 'Từ n = c/v suy ra v = c/n = (3 · 10⁸) : 1,5 = 2 · 10⁸ m/s.', 'From n = c/v, v = (3 × 10⁸) / 1.5 = 2 × 10⁸ m/s.', true),
              o('4,5 · 10⁸ m/s', '4.5 × 10⁸ m/s', 'Con nhân c · n; ánh sáng trong thuỷ tinh truyền chậm hơn trong chân không nên phải chia.', 'Light travels slower in glass than in vacuum, so divide c by n.'),
              o('1,5 · 10⁸ m/s', '1.5 × 10⁸ m/s', 'Kiểm tra phép chia: 3 : 1,5 = 2, không phải 1,5.', 'Check the division: 3 / 1.5 = 2, not 1.5.'),
              o('3 · 10⁸ m/s', '3 × 10⁸ m/s', '3 · 10⁸ m/s là tốc độ trong chân không; vào thuỷ tinh tốc độ giảm 1,5 lần.', '3 × 10⁸ m/s is the vacuum speed; it slows by a factor of 1.5 in glass.')
            ],
            'Áp dụng công thức n = c/v ta có v = c/n = (3 · 10⁸) / 1,5 = 2 · 10⁸ m/s.',
            'Using n = c/v gives v = (3 × 10⁸) / 1.5 = 2 × 10⁸ m/s.')
        },
        {
          review: 'p9-total-reflection-prism',
          question: q('k9-p1-8', 'explain',
            'Chiếu một chùm ánh sáng trắng hẹp qua lăng kính thuỷ tinh để tán sắc. Tia sáng màu nào bị lệch ít nhất so với phương tia tới?',
            'A narrow beam of white light disperses through a glass prism. Which colour bends the least?',
            [
              o('Tia màu đỏ', 'Red ray', 'Trong dải quang phổ từ đỏ đến tím, tia đỏ bị lệch ít nhất còn tia tím bị lệch nhiều nhất.', 'In the visible spectrum, red light bends the least and violet bends the most.', true),
              o('Tia màu tím', 'Violet ray', 'Tia màu tím bị lệch nhiều nhất về phía đáy lăng kính, không phải ít nhất.', 'Violet light bends the most, not the least.'),
              o('Tia màu lục', 'Green ray', 'Tia màu lục nằm ở giữa dải màu nên độ lệch ở mức trung bình.', 'Green sits near the middle of the spectrum.'),
              o('Các màu lệch góc như nhau', 'All colours bend equally', 'Chính vì mỗi màu lệch một góc khác nhau nên ánh sáng trắng mới tách thành dải màu.', 'Different bending angles are what separate white light into colours.')
            ],
            'Khi tán sắc qua lăng kính, tia đỏ lệch ít nhất và tia tím lệch nhiều nhất.',
            'Through a prism, red light bends the least while violet bends the most.')
        },
        {
          review: 'p9-lenses',
          question: q('k9-p1-9', 'explain',
            'Quan sát thấu kính hội tụ trên hình. Tia tới song song với trục chính sẽ cho tia ló như thế nào?',
            'Look at the convex lens shown. Where does an incoming ray parallel to the principal axis go after the lens?',
            [
              o('Đi qua tiêu điểm F\'', 'Passes through focus F\'', 'Một trong hai tia đặc biệt của thấu kính hội tụ: tia tới song song trục chính cho tia ló đi qua tiêu điểm chính F\'.', 'A parallel incoming ray refracts through the principal focus F\'.', true),
              o('Truyền thẳng không đổi hướng', 'Goes straight without bending', 'Chỉ tia tới đi qua quang tâm O mới truyền thẳng không đổi hướng.', 'Only a ray through optical centre O goes straight on.'),
              o('Bị phản xạ ngược lại nguồn sáng', 'Reflects back toward the source', 'Thấu kính cho ánh sáng khúc xạ đi qua, không phải gương phản xạ.', 'A lens transmits and refracts light rather than reflecting it back.'),
              o('Đi qua quang tâm O của thấu kính', 'Passes through optical centre O', 'Tia tới nằm cách trục chính nên không thể bẻ ngoặt đi qua O.', 'The ray enters above O and bends through F\', not O.')
            ],
            'Với thấu kính hội tụ, tia tới song song trục chính cho tia ló đi qua tiêu điểm chính F\'.',
            'For a convex lens, a ray parallel to the principal axis passes through focus F\'.',
            figConvexLens)
        },
        {
          review: 'p9-lenses',
          question: q('k9-p1-10', 'explain',
            'Đặt một vật sáng trước thấu kính phân kì tại bất kì vị trí nào. Ảnh tạo bởi thấu kính phân kì luôn có đặc điểm gì?',
            'An object is placed anywhere in front of a diverging (concave) lens. What is always true about its image?',
            [
              o('Ảnh ảo, cùng chiều, nhỏ hơn vật', 'Virtual, upright, smaller', 'Mọi vật đặt trước thấu kính phân kì đều cho ảnh ảo, cùng chiều, nhỏ hơn vật và nằm trong khoảng tiêu cự.', 'A diverging lens always produces a virtual, upright, diminished image.', true),
              o('Ảnh thật, ngược chiều, lớn hơn vật', 'Real, inverted, larger', 'Thấu kính phân kì không bao giờ tạo ảnh thật của vật sáng thật.', 'A diverging lens never forms a real image of a real object.'),
              o('Ảnh ảo, cùng chiều, lớn hơn vật', 'Virtual, upright, larger', 'Ảnh ảo lớn hơn vật là đặc điểm của thấu kính hội tụ khi d < f (kính lúp).', 'A larger virtual image comes from a convex lens when d < f.'),
              o('Ảnh thật, cùng chiều, bằng vật', 'Real, upright, same size', 'Ảnh thật của một vật qua thấu kính luôn ngược chiều, không bao giờ cùng chiều.', 'Real images from a single lens are always inverted.')
            ],
            'Thấu kính phân kì luôn cho ảnh ảo, cùng chiều và nhỏ hơn vật.',
            'A diverging lens always forms a virtual, upright, smaller image.')
        },
        {
          review: 'p9-lab-focal-length',
          question: q('k9-p1-11', 'compute',
            'Khi đo tiêu cự thấu kính hội tụ bằng phương pháp Silbermann, ảnh rõ nét cao bằng vật lúc khoảng cách vật–màn d + d\' = 48 cm. Tiêu cự thấu kính là bao nhiêu?',
            'Using Silbermann\'s method, a sharp same-size image forms when object-to-screen distance d + d\' = 48 cm. What is the focal length?',
            [
              o('12 cm', '12 cm', 'Khi ảnh cao bằng vật thì d = d\' = 2f nên d + d\' = 4f, suy ra f = 48 : 4 = 12 cm.', 'At equal size, d = d\' = 2f so f = (d + d\') / 4 = 48 / 4 = 12 cm.', true),
              o('24 cm', '24 cm', '24 cm là khoảng cách d (hoặc d\' = 2f), còn phải chia đôi nữa mới ra f.', '24 cm is 2f (distance d); divide by 2 again to get f.'),
              o('48 cm', '48 cm', '48 cm là tổng khoảng cách từ vật đến màn (4f), không phải tiêu cự f.', '48 cm is 4f, not the focal length f.'),
              o('16 cm', '16 cm', 'Công thức đúng của phương pháp Silbermann là f = (d + d\') : 4 = 12 cm.', 'Silbermann\'s formula is f = (d + d\') / 4 = 12 cm.')
            ],
            'Theo phương pháp đối xứng (Silbermann): f = (d + d\') / 4 = 48 / 4 = 12 cm.',
            'By Silbermann\'s method: f = (d + d\') / 4 = 48 / 4 = 12 cm.')
        },
        {
          review: 'p9-ohm',
          question: q('k9-p1-12', 'compute',
            'Quan sát mạch điện gồm R₁ = 6 Ω nối tiếp R₂ = 12 Ω mắc vào nguồn U = 9 V. Cường độ dòng điện trong mạch là bao nhiêu?',
            'Look at the circuit with R₁ = 6 Ω in series with R₂ = 12 Ω across U = 9 V. What is the current?',
            [
              o('0,5 A', '0.5 A', 'Điện trở tương đương R = 6 + 12 = 18 Ω; cường độ dòng điện I = U/R = 9/18 = 0,5 A.', 'Total resistance R = 6 + 12 = 18 Ω; current I = 9 / 18 = 0.5 A.', true),
              o('2 A', '2 A', 'Con chia ngược R/U = 18/9 = 2; định luật Ohm là I = U/R.', 'You inverted Ohm\'s law (R/U); use I = U/R.'),
              o('1,5 A', '1.5 A', '1,5 A là 9 : 6 (chỉ tính riêng R₁), quên cộng thêm R₂ = 12 Ω.', '9 / 6 = 1.5 A ignores R₂ in series.'),
              o('0,75 A', '0.75 A', '0,75 A là 9 : 12 (chỉ tính riêng R₂), quên cộng thêm R₁ = 6 Ω.', '9 / 12 = 0.75 A ignores R₁ in series.')
            ],
            'Mạch nối tiếp có R = R₁ + R₂ = 18 Ω, nên I = U / R = 9 / 18 = 0,5 A.',
            'In series, R = 6 + 12 = 18 Ω, so I = 9 / 18 = 0.5 A.',
            figSeriesCircuit)
        },
        {
          review: 'p9-ohm',
          question: q('k9-p1-13', 'find-error',
            'Hai điện trở R₁ = 4 Ω và R₂ = 4 Ω mắc song song. Bạn An tính điện trở tương đương là 4 + 4 = 8 Ω. Bạn An sai ở điểm nào?',
            'Two 4 Ω resistors are connected in parallel. An computes the equivalent resistance as 4 + 4 = 8 Ω. What is An\'s error?',
            [
              o('Dùng công thức nối tiếp thay vì song song', 'Used series instead of parallel rule', 'Mắc song song phải dùng 1/R = 1/4 + 1/4 = 1/2 nên R = 2 Ω (nhỏ hơn từng điện trở thành phần).', 'For parallel resistors, 1/R = 1/4 + 1/4 = 1/2, so R = 2 Ω.', true),
              o('Cộng nhầm hai số tự nhiên 4 + 4', 'Added the numbers 4 + 4 wrongly', '4 + 4 = 8 là phép cộng đúng, nhưng mắc song song không cộng trực tiếp điện trở.', '4 + 4 = 8 is right arithmetic, but wrong formula for parallel.'),
              o('Điện trở song song phải bằng 4 · 4 = 16 Ω', 'Parallel resistance should be 4 × 4 = 16 Ω', 'Mắc song song làm điện trở tương đương giảm xuống còn 2 Ω, không tăng lên 16 Ω.', 'Parallel connection lowers resistance to 2 Ω, not 16 Ω.'),
              o('Bạn An áp dụng đúng công thức mạch điện', 'An applied the circuit formula right', 'Điện trở tương đương mạch song song luôn nhỏ hơn mỗi điện trở thành phần.', 'Parallel equivalent resistance is always smaller than each resistor.')
            ],
            'Với mạch song song: 1/R = 1/R₁ + 1/R₂ = 1/4 + 1/4 = 1/2 ⇒ R = 2 Ω.',
            'For parallel resistors: 1/R = 1/4 + 1/4 = 1/2, giving R = 2 Ω.')
        },
        {
          review: 'p9-electric-power',
          question: q('k9-p1-14', 'real-world',
            'Một nồi cơm điện gia đình ghi 220 V – 800 W hoạt động bình thường mỗi ngày 1,5 giờ. Điện năng tiêu thụ trong 1 ngày là bao nhiêu?',
            'A 220 V – 800 W rice cooker runs normally for 1.5 hours each day. How much electrical energy does it use per day?',
            [
              o('1,2 kWh', '1.2 kWh', 'Đổi 800 W = 0,8 kW; điện năng W = P · t = 0,8 · 1,5 = 1,2 kWh.', '800 W = 0.8 kW; energy W = 0.8 × 1.5 = 1.2 kWh.', true),
              o('1 200 kWh', '1,200 kWh', 'Con quên đổi 800 W sang 0,8 kW trước khi nhân với 1,5 giờ.', 'Convert 800 W to 0.8 kW before multiplying by 1.5 h.'),
              o('0,8 kWh', '0.8 kWh', '0,8 kWh là điện năng dùng trong 1 giờ, còn đề cho 1,5 giờ.', '0.8 kWh is for 1 hour, not 1.5 hours.'),
              o('2,3 kWh', '2.3 kWh', 'Con cộng 0,8 + 1,5 = 2,3 thay vì nhân công suất với thời gian.', 'Multiply power by time instead of adding 0.8 + 1.5.')
            ],
            'Đổi P = 800 W = 0,8 kW, suy ra W = P · t = 0,8 · 1,5 = 1,2 kWh.',
            'P = 0.8 kW, so W = 0.8 × 1.5 = 1.2 kWh.')
        },
        {
          review: 'p9-electric-power',
          question: q('k9-p1-15', 'real-world',
            'Chỉ số đếm (số "chữ điện") trên công tơ điện của mỗi gia đình Việt Nam cho biết đại lượng nào?',
            'What quantity does the meter reading on a household electricity meter in Vietnam measure?',
            [
              o('Năng lượng điện tiêu thụ', 'Electrical energy used', 'Mỗi số công tơ điện ứng với 1 kWh năng lượng điện mà gia đình đã sử dụng.', 'Each unit on the meter equals 1 kWh of electrical energy consumed.', true),
              o('Công suất tức thời của mạch', 'Instantaneous circuit power', 'Công suất đo bằng oát (W), còn công tơ đo tổng năng lượng điện tiêu thụ (kWh).', 'Power is in watts; the meter records total energy in kWh.'),
              o('Hiệu điện thế lưới điện nhà', 'Mains supply voltage', 'Hiệu điện thế đo bằng vôn kế (220 V), không phải công tơ điện.', 'Voltage is measured by a voltmeter, not an energy meter.'),
              o('Điện trở tổng của các thiết bị', 'Total appliance resistance', 'Điện trở đo bằng ôm kế; công tơ điện đo năng lượng điện tiêu thụ.', 'Resistance is measured in ohms; the meter measures energy.')
            ],
            'Công tơ điện đo năng lượng điện tiêu thụ, mỗi số tương ứng 1 kWh = 3 600 000 J.',
            'An electricity meter measures electrical energy used in kWh.')
        },
        {
          review: 'p9-induction-ac',
          question: q('k9-p1-16', 'explain',
            'Điều kiện để xuất hiện dòng điện cảm ứng trong một cuộn dây dẫn kín là gì?',
            'What is the condition for an induced electric current to appear in a closed wire coil?',
            [
              o('Số đường sức từ qua cuộn dây biến thiên', 'Magnetic lines through coil change', 'Khi số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín tăng hoặc giảm thì xuất hiện dòng cảm ứng.', 'A current is induced whenever the number of magnetic field lines through the coil changes.', true),
              o('Đặt nam châm đứng yên ngay trong lòng cuộn dây', 'Keep a magnet still inside the coil', 'Nếu nam châm và cuộn dây đều đứng yên thì số đường sức từ không đổi, không có dòng cảm ứng.', 'A stationary magnet causes no change in field lines and no current.'),
              o('Nối hai đầu cuộn dây vào pin một chiều', 'Connect the coil to a DC battery', 'Đó là dòng điện do nguồn pin tạo ra, không phải hiện tượng cảm ứng điện từ.', 'A battery produces a regular DC current, not electromagnetic induction.'),
              o('Đun nóng cuộn dây đồng lên nhiệt độ cao', 'Heat the copper coil to high heat', 'Đun nóng dây dẫn không tạo ra sự biến thiên từ trường qua cuộn dây.', 'Heating the wire does not create a changing magnetic field.')
            ],
            'Dòng điện cảm ứng xuất hiện trong cuộn dây dẫn kín khi số đường sức từ xuyên qua tiết diện của nó biến thiên.',
            'An induced current appears when the magnetic field lines passing through the closed coil change.')
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN TUỲ CHỌN 1: HOÁ HỌC · KIM LOẠI VÀ PHI KIM (Chương VI, Bài 18–21) — 4 câu
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Ôn thêm · Hoá học: Kim loại và phi kim (Chương VI)', en: 'Optional · Chemistry: Metals and non-metals (Chapter VI)' },
      optional: true,
      optionalLabel: {
        vi: 'Thêm 4 câu Hoá (kim loại) nếu trường con đã dạy',
        en: 'Add 4 chemistry questions (metals) if your school taught them'
      },
      recap: [
        { vi: 'Tính chất vật lí chung của kim loại: tính dẻo, dẫn điện, dẫn nhiệt, có ánh kim.', en: 'General metal properties: malleability, electrical/thermal conductivity, metallic lustre.' },
        { vi: 'Dãy hoạt động hoá học: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au.', en: 'Reactivity series: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au.' },
        { vi: 'Gang chứa 2%–5% carbon; thép chứa dưới 2% carbon (cùng hợp kim của sắt).', en: 'Cast iron contains 2%–5% carbon; steel contains under 2% carbon.' }
      ],
      items: [
        {
          review: 'c9-metals',
          question: q('k9-c1-1', 'real-world',
            'Trong mạng lưới điện ở Việt Nam, hai kim loại nào được dùng phổ biến nhất làm lõi dây dẫn điện nhờ dẫn điện tốt và chi phí hợp lí?',
            'In Vietnam\'s power grid, which two metals are most widely used for wire cores due to good conductivity and reasonable cost?',
            [
              o('Đồng và nhôm', 'Copper and aluminium', 'Bạc dẫn điện tốt nhất nhưng quá đắt; đồng và nhôm dẫn điện tốt, dẻo và kinh tế hơn.', 'Copper and aluminium conduct well, are ductile, and cost far less than silver.', true),
              o('Bạc và vàng ròng', 'Silver and pure gold', 'Bạc và vàng quá đắt nên không dùng làm dây dẫn điện dân dụng đại trà.', 'Silver and gold are far too expensive for standard cables.'),
              o('Sắt và chì mềm', 'Iron and soft lead', 'Sắt và chì dẫn điện kém hơn nhiều so với đồng và nhôm.', 'Iron and lead conduct much worse than copper and aluminium.'),
              o('Natri và kali mềm', 'Sodium and soft potassium', 'Natri và kali phản ứng mãnh liệt với hơi ẩm không khí, không thể làm dây điện.', 'Sodium and potassium react violently with moisture in air.')
            ],
            'Đồng và nhôm có tính dẫn điện tốt, dẻo và giá thành phù hợp nên dùng làm lõi dây dẫn điện.',
            'Copper and aluminium are widely used for electrical wires because they conduct well and are affordable.')
        },
        {
          review: 'c9-metals',
          question: q('k9-c1-2', 'explain',
            'Dựa vào dãy hoạt động hoá học, kim loại nào sau đây KHÔNG phản ứng với dung dịch hydrochloric acid (HCl)?',
            'Based on the reactivity series, which metal does NOT react with hydrochloric acid (HCl)?',
            [
              o('Đồng (Cu)', 'Copper (Cu)', 'Đồng đứng sau hydrogen (H) trong dãy hoạt động hoá học nên không đẩy được H ra khỏi dung dịch HCl.', 'Copper lies below hydrogen in the reactivity series, so it does not react with HCl.', true),
              o('Kẽm (Zn)', 'Zinc (Zn)', 'Kẽm đứng trước H nên phản ứng dễ dàng với dung dịch HCl giải phóng khí H₂.', 'Zinc is above H and reacts with HCl to release H₂ gas.'),
              o('Sắt (Fe)', 'Iron (Fe)', 'Sắt đứng trước H nên tác dụng với dung dịch HCl tạo FeCl₂ và H₂.', 'Iron is above H and reacts with HCl to form FeCl₂ and H₂.'),
              o('Magnesium (Mg)', 'Magnesium (Mg)', 'Magnesium đứng trước H nên phản ứng mạnh với dung dịch HCl.', 'Magnesium is above H and reacts vigorously with HCl.')
            ],
            'Các kim loại đứng sau (H) như Cu, Ag, Au không phản ứng với dung dịch HCl.',
            'Metals below hydrogen (Cu, Ag, Au) do not react with HCl solution.')
        },
        {
          review: 'c9-extraction-alloys',
          question: q('k9-c1-3', 'explain',
            'Gang và thép đều là hợp kim của sắt với carbon. Hàm lượng carbon trong gang và thép khác nhau thế nào?',
            'Cast iron and steel are both iron–carbon alloys. How do their carbon contents differ?',
            [
              o('Gang 2–5% C, thép dưới 2% C', 'Cast iron 2–5% C, steel under 2% C', 'Theo SGK, gang chứa 2% đến 5% carbon nên cứng và giòn hơn; thép chứa dưới 2% carbon nên dẻo, bền hơn.', 'Cast iron has 2%–5% carbon (brittle), while steel has under 2% carbon (stronger and tougher).', true),
              o('Gang dưới 2% C, thép từ 2–5% C', 'Cast iron under 2% C, steel 2–5% C', 'Con nhớ ngược tỉ lệ; gang có hàm lượng carbon cao hơn thép.', 'That is reversed; cast iron has more carbon than steel.'),
              o('Cả gang và thép đều không có carbon', 'Neither cast iron nor steel has carbon', 'Cả hai đều có carbon; chính hàm lượng carbon tạo nên sự khác biệt tính chất.', 'Both contain carbon; its percentage controls their properties.'),
              o('Thép chứa trên 10% carbon để tăng độ cứng', 'Steel has over 10% carbon for hardness', 'Hàm lượng carbon trong thép luôn dưới 2%, không vượt quá 10%.', 'Steel always contains less than 2% carbon.')
            ],
            'Gang chứa 2%–5% carbon, còn thép chứa dưới 2% carbon.',
            'Cast iron contains 2%–5% carbon, whereas steel contains less than 2% carbon.')
        },
        {
          review: 'c9-nonmetals',
          question: q('k9-c1-4', 'explain',
            'Tính chất vật lí nào giúp phân biệt đa số phi kim với kim loại ở điều kiện thường?',
            'Which physical property distinguishes most non-metals from metals at room temperature?',
            [
              o('Dẫn điện, dẫn nhiệt kém', 'Poor heat and electric conduction', 'Đa số phi kim không dẫn điện (trừ than chì), dẫn nhiệt kém, không có ánh kim và nhiệt độ nóng chảy thấp hơn kim loại.', 'Most non-metals are poor electrical and thermal conductors without metallic lustre.', true),
              o('Có ánh kim sáng và rất dẻo', 'Shiny lustre and very malleable', 'Ánh kim và tính dẻo là tính chất đặc trưng của kim loại, không phải phi kim.', 'Metallic lustre and malleability are typical of metals.'),
              o('Đều ở thể rắn cứng giống nhau', 'All are hard solids at room temp', 'Phi kim tồn tại ở cả ba thể rắn (lưu huỳnh), lỏng (bromine) và khí (oxygen, chlorine).', 'Non-metals exist as solids, liquids (bromine), and gases.'),
              o('Luôn có khối lượng riêng rất lớn', 'Always have very high density', 'Đa số phi kim có khối lượng riêng nhỏ hơn nhiều so với kim loại.', 'Most non-metals have much lower density than metals.')
            ],
            'Khác với kim loại, đa số phi kim dẫn điện và dẫn nhiệt kém, không có tính dẻo hay ánh kim.',
            'Unlike metals, most non-metals conduct heat and electricity poorly and lack metallic lustre.')
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN TUỲ CHỌN 2: SINH HỌC · DI TRUYỀN MENDEL (Chương XI, Bài 36–37) — 4 câu
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Ôn thêm · Sinh học: Di truyền học Mendel (Chương XI)', en: 'Optional · Biology: Mendelian genetics (Chapter XI)' },
      optional: true,
      optionalLabel: {
        vi: 'Thêm 4 câu Sinh (di truyền Mendel) nếu trường con đã dạy',
        en: 'Add 4 biology questions (Mendel genetics) if your school taught them'
      },
      recap: [
        { vi: 'Quy luật phân li: mỗi cặp allele phân li đồng đều về các giao tử; phép lai Aa × Aa cho tỉ lệ kiểu hình 3 trội : 1 lặn.', en: 'Law of segregation: alleles separate into gametes; Aa × Aa gives a 3 : 1 phenotype ratio.' },
        { vi: 'Quy luật phân li độc lập: phép lai AaBb × AaBb (trội hoàn toàn) cho tỉ lệ kiểu hình F₂ là 9 : 3 : 3 : 1.', en: 'Independent assortment: AaBb × AaBb gives an F₂ phenotype ratio of 9 : 3 : 3 : 1.' }
      ],
      items: [
        {
          review: 'b9-genetics-intro',
          question: q('k9-b1-1', 'explain',
            'Ở đậu Hà Lan, allele A quy định hạt vàng trội hoàn toàn so với allele a quy định hạt xanh. Kiểu gene dị hợp của cây hạt vàng là gì?',
            'In peas, allele A (yellow) is completely dominant over a (green). What is the heterozygous genotype for a yellow-seeded plant?',
            [
              o('Aa', 'Aa', 'Kiểu gene dị hợp gồm hai allele khác nhau của cùng một gene là Aa và biểu hiện kiểu hình trội (hạt vàng).', 'A heterozygous genotype has two different alleles (Aa) and shows the dominant yellow trait.', true),
              o('AA', 'AA', 'AA là kiểu gene đồng hợp trội, không phải dị hợp.', 'AA is homozygous dominant, not heterozygous.'),
              o('aa', 'aa', 'aa là kiểu gene đồng hợp lặn và cho kiểu hình hạt xanh.', 'aa is homozygous recessive and produces green seeds.'),
              o('A', 'A', 'A chỉ là kí hiệu của một allele (hoặc một giao tử), chưa phải cặp allele của kiểu gene.', 'A is a single allele or gamete, not a diploid genotype.')
            ],
            'Cơ thể dị hợp mang hai allele khác nhau là Aa.',
            'A heterozygous individual carries two different alleles: Aa.')
        },
        {
          review: 'b9-mendel',
          question: q('k9-b1-2', 'compute',
            'Ở đậu Hà Lan, thân cao (A) trội hoàn toàn so với thân thấp (a). Cho phép lai Aa × Aa, tỉ lệ kiểu hình ở đời con là bao nhiêu?',
            'In peas, tall (A) is completely dominant over short (a). What is the offspring phenotype ratio from Aa × Aa?',
            [
              o('3 cao : 1 thấp', '3 tall : 1 short', 'Đời con có kiểu gene 1 AA : 2 Aa : 1 aa, trong đó AA và Aa đều thân cao nên tỉ lệ là 3 cao : 1 thấp.', 'Genotypes are 1 AA : 2 Aa : 1 aa, giving 3 tall : 1 short.', true),
              o('1 cao : 1 thấp', '1 tall : 1 short', '1 : 1 là kết quả của phép lai phân tích Aa × aa, không phải Aa × Aa.', '1 : 1 comes from a test cross Aa × aa, not Aa × Aa.'),
              o('100% cây thân cao', '100% tall plants', 'Cả bố và mẹ đều mang allele a nên vẫn xuất hiện 1/4 cây thân thấp (aa).', 'Both parents carry allele a, so 1/4 of offspring are short (aa).'),
              o('1 cao : 2 trung gian : 1 thấp', '1 tall : 2 medium : 1 short', 'Đề cho A trội hoàn toàn nên Aa có kiểu hình thân cao, không có dạng trung gian.', 'Complete dominance means Aa is tall, with no intermediate height.')
            ],
            'Phép lai Aa × Aa cho tỉ lệ kiểu gene 1 AA : 2 Aa : 1 aa, ứng với tỉ lệ kiểu hình 3 cao : 1 thấp.',
            'Aa × Aa gives 1 AA : 2 Aa : 1 aa, so 3 tall : 1 short.')
        },
        {
          review: 'b9-dihybrid',
          question: q('k9-b1-3', 'compute',
            'Trong phép lai hai cặp tính trạng phân li độc lập, trội hoàn toàn AaBb × AaBb, tỉ lệ kiểu hình ở đời F₂ là bao nhiêu?',
            'In a dihybrid cross AaBb × AaBb with independent assortment and complete dominance, what is the F₂ phenotype ratio?',
            [
              o('9 : 3 : 3 : 1', '9 : 3 : 3 : 1', 'Hai cặp tính trạng phân li độc lập nên tỉ lệ kiểu hình là (3 : 1)(3 : 1) = 9 : 3 : 3 : 1.', 'Independent assortment gives (3 : 1)(3 : 1) = 9 : 3 : 3 : 1.', true),
              o('3 : 1', '3 : 1', '3 : 1 là tỉ lệ kiểu hình của phép lai một cặp tính trạng (Aa × Aa).', '3 : 1 is for a single-trait cross (Aa × Aa).'),
              o('1 : 1 : 1 : 1', '1 : 1 : 1 : 1', '1 : 1 : 1 : 1 là kết quả lai phân tích AaBb × aabb.', '1 : 1 : 1 : 1 is the test-cross ratio for AaBb × aabb.'),
              o('1 : 2 : 1', '1 : 2 : 1', '1 : 2 : 1 là tỉ lệ kiểu gene của phép lai một cặp tính trạng Aa × Aa.', '1 : 2 : 1 is the genotype ratio of Aa × Aa.')
            ],
            'Theo quy luật phân li độc lập, phép lai AaBb × AaBb cho tỉ lệ kiểu hình F₂ là 9 : 3 : 3 : 1.',
            'By independent assortment, AaBb × AaBb yields a 9 : 3 : 3 : 1 F₂ phenotype ratio.',
            figDihybrid)
        },
        {
          review: 'b9-dihybrid',
          question: q('k9-b1-4', 'compute',
            'Một cây đậu có kiểu gene AaBb (hai cặp gene phân li độc lập) giảm phân bình thường sẽ tạo ra mấy loại giao tử?',
            'A pea plant with genotype AaBb (independent assortment) undergoes normal meiosis. How many types of gametes can it form?',
            [
              o('4 loại (AB, Ab, aB, ab)', '4 types (AB, Ab, aB, ab)', 'Mỗi cặp dị hợp cho 2 loại allele nên số loại giao tử là 2 × 2 = 4 loại với tỉ lệ ngang nhau.', 'Each heterozygous pair gives 2 alleles, so 2 × 2 = 4 equal gamete types.', true),
              o('2 loại (AB và ab)', '2 types (AB and ab)', 'Nếu phân li độc lập thì A còn kết hợp với b và a kết hợp với B, tạo đủ 4 loại.', 'Independent assortment also produces Ab and aB, making 4 types.'),
              o('1 loại duy nhất (AaBb)', 'Only 1 type (AaBb)', 'Giao tử chỉ mang một allele của mỗi cặp gene, không mang cả bộ AaBb.', 'Each gamete carries only one allele from each gene pair.'),
              o('8 loại giao tử khác nhau', '8 different gamete types', '8 loại giao tử ứng với 3 cặp gene dị hợp (2³ = 8), ở đây chỉ có 2 cặp.', '8 gamete types require 3 heterozygous pairs (2³), not 2.')
            ],
            'Cơ thể có kiểu gene AaBb phân li độc lập tạo ra 2² = 4 loại giao tử: AB, Ab, aB, ab.',
            'An AaBb individual with independent assortment forms 2² = 4 gamete types: AB, Ab, aB, ab.')
        }
      ]
    }
  ];

  var written = [
    {
      id: 'w1',
      prompt: {
        vi: '**Bài 1** (1 điểm). Một cần cẩu ở cảng Hải Phòng nâng đều một thùng hàng có trọng lượng P = 12 000 N lên độ cao h = 8 m trong thời gian t = 20 s.\na) Tính công của lực nâng và công suất của cần cẩu.\nb) Tính thế năng trọng trường của thùng hàng ở độ cao 8 m so với mặt đất.',
        en: '**Problem 1** (1 pt). A crane at Hai Phong port lifts a 12,000 N crate steadily to a height of 8 m in 20 s.\na) Calculate the work done and the crane\'s power.\nb) Calculate the crate\'s gravitational potential energy at 8 m above the ground.'
      },
      solution: {
        vi: '• a) Công của lực nâng (F = P = 12 000 N): A = F · s = 12 000 · 8 = **96 000 J** (0,25 điểm)\n' +
            '• Công suất của cần cẩu: P = A / t = 96 000 / 20 = **4 800 W** (hay 4,8 kW) (0,25 điểm)\n' +
            '• b) Chọn gốc thế năng tại mặt đất, thế năng trọng trường của thùng hàng ở độ cao 8 m là: Wt = P · h = 12 000 · 8 = **96 000 J** (0,5 điểm)',
        en: '• a) Work done (F = P = 12,000 N): A = F · s = 12,000 × 8 = **96,000 J** (0.25 pts)\n' +
            '• Crane power: P = A / t = 96,000 / 20 = **4,800 W** (4.8 kW) (0.25 pts)\n' +
            '• b) Taking ground as zero level, gravitational potential energy: Wp = P · h = 12,000 × 8 = **96,000 J** (0.5 pts)'
      }
    },
    {
      id: 'w2',
      prompt: {
        vi: '**Bài 2** (1 điểm). Đặt một vật sáng AB cao h = 2 cm vuông góc với trục chính của thấu kính hội tụ có tiêu cự f = 12 cm (A nằm trên trục chính), cách thấu kính d = OA = 24 cm.\na) Nêu cách dựng ảnh A\'B\' bằng hai tia sáng đặc biệt và nhận xét tính chất ảnh.\nb) Dùng hai cặp tam giác đồng dạng tính khoảng cách từ ảnh đến thấu kính d\' = OA\' và chiều cao ảnh h\' = A\'B\'.',
        en: '**Problem 2** (1 pt). A 2 cm tall object AB stands perpendicular to the axis of a convex lens of focal length f = 12 cm at distance d = OA = 24 cm.\na) State how to draw image A\'B\' using two special rays and describe the image.\nb) Use similar triangles to find image distance d\' = OA\' and image height h\' = A\'B\'.'
      },
      solution: {
        vi: '• a) Từ B vẽ tia tới BO qua quang tâm O truyền thẳng và tia tới BI song song trục chính cho tia ló qua tiêu điểm F\'; hai tia ló cắt nhau tại B\', hạ B\'A\' ⊥ trục chính. Ảnh A\'B\' là **ảnh thật, ngược chiều vật** (0,4 điểm)\n' +
            '• b) Xét △OAB ∽ △OA\'B\' ⇒ AB / A\'B\' = OA / OA\' = d / d\' (1); xét △F\'OI ∽ △F\'A\'B\' (với OI = AB) ⇒ AB / A\'B\' = OF\' / F\'A\' = f / (d\' − f) (2) (0,3 điểm)\n' +
            '• Từ (1) và (2): d / d\' = f / (d\' − f) ⇒ 24 / d\' = 12 / (d\' − 12) ⇒ 2(d\' − 12) = d\' ⇒ **d\' = 24 cm**; thay vào (1) suy ra **h\' = A\'B\' = 2 cm** (0,3 điểm)',
        en: '• a) Draw ray BO straight through O and ray BI parallel to the axis refracting through F\'; their intersection gives B\', drop perpendicular to A\'. Image A\'B\' is **real and inverted** (0.4 pts)\n' +
            '• b) △OAB ∽ △OA\'B\' ⇒ h / h\' = d / d\' (1); △F\'OI ∽ △F\'A\'B\' ⇒ h / h\' = f / (d\' − f) (2) (0.3 pts)\n' +
            '• Equating (1) and (2): 24 / d\' = 12 / (d\' − 12) ⇒ **d\' = 24 cm**; from (1), **h\' = 2 cm** (0.3 pts)'
      }
    },
    {
      id: 'w3',
      prompt: {
        vi: '**Bài 3** (1 điểm). Một bếp điện có điện trở R₁ = 44 Ω mắc song song với một bóng đèn có điện trở R₂ = 220 Ω vào nguồn điện gia đình U = 220 V.\na) Tính điện trở tương đương của đoạn mạch và cường độ dòng điện mạch chính.\nb) Tính tổng công suất mạch và tiền điện phải trả trong 30 ngày nếu mỗi ngày dùng đồng thời 2 giờ (lấy đơn giá minh hoạ 2 500 đồng/kWh).',
        en: '**Problem 3** (1 pt). An electric stove (R₁ = 44 Ω) is wired in parallel with a lamp (R₂ = 220 Ω) across a 220 V household supply.\na) Find the equivalent resistance and total main current.\nb) Find total power and the 30-day electricity cost if both run 2 hours daily (using an illustrative rate of 2,500 VND/kWh).'
      },
      solution: {
        vi: '• a) Mắc song song: 1/Rtd = 1/44 + 1/220 = 6/220 ⇒ **Rtd = 110/3 Ω ≈ 36,67 Ω** (0,25 điểm). Cường độ mạch chính: I₁ = 220/44 = 5 A, I₂ = 220/220 = 1 A ⇒ **I = 6 A** (0,25 điểm)\n' +
            '• b) Tổng công suất: P = U · I = 220 · 6 = **1 320 W** = 1,32 kW (0,25 điểm). Điện năng 30 ngày: W = 1,32 · 2 · 30 = 79,2 kWh; tiền điện minh hoạ: 79,2 · 2 500 = **198 000 đồng** (0,25 điểm)',
        en: '• a) Parallel: 1/Req = 1/44 + 1/220 = 6/220 ⇒ **Req = 110/3 Ω ≈ 36.67 Ω** (0.25 pts). Currents: I₁ = 5 A, I₂ = 1 A ⇒ **I = 6 A** (0.25 pts)\n' +
            '• b) Total power: P = 220 × 6 = **1,320 W** = 1.32 kW (0.25 pts). Energy in 30 days: W = 1.32 × 2 × 30 = 79.2 kWh; illustrative cost: 79.2 × 2,500 = **198,000 VND** (0.25 pts)'
      }
    }
  ];

  KL.semesterExams = KL.semesterExams || {};
  KL.semesterExams.science9 = {
    id: 'science9',
    grade: 9,
    groups: groups,
    written: written,
    title: { vi: 'Đề ôn học kỳ 1 · Khoa học tự nhiên 9', en: 'Semester 1 practice · Grade 9 science' },
    entry: { vi: 'Làm đề ôn · 16 câu', en: 'Start practice · 16 questions' },
    intro: [
      { vi: 'Phần chính gồm 16 câu Vật lí (Chương I–IV, Bài 1–15) + 3 bài tự luận Vật lí · khoảng 60 phút. Theo sách Khoa học tự nhiên 9 Kết nối tri thức.', en: 'Main part: 16 physics questions (Chapters I–IV, Lessons 1–15) + 3 written physics problems · about 60 minutes. Grade 9 science (KNTT).' },
      { vi: 'Nếu trường con đã dạy song song phần Hoá (Kim loại) hoặc Sinh (Di truyền Mendel) ở học kỳ 1, con đánh dấu chọn thêm ở bên dưới. Bài tự luận con làm ra giấy, nộp xong mới xem lời giải có điểm từng ý để tự chấm.', en: 'If your school taught Chemistry (Metals) or Biology (Mendelian genetics) in semester 1, tick the optional parts below. Solve the written problems on paper and mark yourself after submitting.' }
    ]
  };
})(typeof window === 'undefined' ? globalThis : window);
