/*
 * c8-sewer-crown — v1 — Cống bê tông: sao nóc cống bị mục mà đáy ngập nước lại còn tốt?
 * Nguồn đã đọc (2026-12-31, liên kết ngoài YouTube bỏ tiền tố theo quy tắc công cụ):
 *   - EPA, Design Manual: Odor and Corrosion Control in Sanitary Sewerage Systems and Treatment Plants
 *     (nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=20011KMS.TXT [trích]): pH bề mặt bê tông mới ≈ 10; vùng bị ăn mòn pH ≤ 2;
 *     cơ chế vi khuẩn chuyển hoá H₂S thành H₂SO₄ trên màng ẩm vòm cống và phản ứng với Ca(OH)₂ tạo thạch cao CaSO₄ bở.
 *   - EPA, Hydrogen Sulfide Corrosion in Wastewater Collection and Treatment Systems
 *     (nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=200048ZZ.TXT [trích]): tốc độ ăn mòn cống nặng có thể lên tới 5,7 mm/năm;
 *     ảnh hưởng của nước chảy tung toé làm giải phóng H₂S mạnh hơn và lớp lót nhựa chống ăn mòn.
 *   - Chaudhari et al., 2022 (pmc.ncbi.nlm.nih.gov/articles/PMC9228145/ [trích]):
 *     cơ chế ăn mòn vòm cống bê tông do acid sulfuric sinh học và sự suy giảm bền bề mặt.
 *   - An toàn khí H₂S và số khẩn cấp: OSHA (osha.gov/hydrogen-sulfide/hazards);
 *     Quyết định 1166/QĐ-TTg (đầu số cứu nạn cứu hộ 114, cấp cứu 115, công an 113).
 *   - Video kiểm tra 2027-01-01:
 *     1) Quân sự Vũ khí Chiến lược Quốc phòng (https://www.youtube.com/watch?v=cQsGf6YoTt4)
 *     2) Madewell Products Corporation (https://www.youtube.com/watch?v=3ngaq_L_Ntc)
 * Các tình huống đo, bảng số liệu và bài tính trong phần thực hành đều là giả sử phục vụ học tập.
 */
(function (root) {
  'use strict';
  const KL = root.KL;

  const bi = (vi, en) => ({ vi, en });
  const tx = (x, y, vi, en, opt) => {
    const o = opt || {};
    return KL.svg.t(x, y, vi, en, {
      size: o.size || 22,
      anchor: o.anchor || 'middle',
      fill: o.fill || '#0f172a',
      weight: o.bold ? 700 : 500
    });
  };

  function figPipe(h, inner) {
    return KL.svg.card(inner, h);
  }

  function pipeCross(cx, cy, rOut, rIn, extraTop, extraBot) {
    return (
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + rOut + '" fill="#cbd5e1" stroke="#64748b" stroke-width="3.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + rIn + '" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="M ' + (cx - rIn) + ' ' + cy + ' A ' + rIn + ' ' + rIn + ' 0 0 0 ' + (cx + rIn) + ' ' + cy + ' Z" fill="#93c5fd"/>' +
      '<line x1="' + (cx - rIn) + '" y1="' + cy + '" x2="' + (cx + rIn) + '" y2="' + cy + '" stroke="#3b82f6" stroke-width="2"/>' +
      (extraTop || '') + (extraBot || '')
    );
  }

  const figHook = figPipe(230,
    pipeCross(116, 118, 76, 58,
      '<path d="M 80 68 L 96 76 L 114 64 L 132 76 L 150 68" fill="none" stroke="#b91c1c" stroke-width="4"/>' +
      '<rect x="94" y="74" width="44" height="12" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>'
    ) +
    '<rect x="212" y="26" width="174" height="66" rx="10" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>' +
    tx(299, 50, 'Nóc mục: ?', 'Roof: ?', { bold: true, fill: '#991b1b' }) +
    '<rect x="212" y="130" width="174" height="66" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
    tx(299, 154, 'Đáy: bền', 'Floor: ok', { bold: true, fill: '#1e3a8a' })
  );

  const figStep1 = figPipe(210,
    pipeCross(126, 108, 72, 56,
      '<circle cx="110" cy="84" r="6" fill="none" stroke="#a16207" stroke-width="2.5"/>' +
      '<circle cx="136" cy="76" r="6" fill="none" stroke="#a16207" stroke-width="2.5"/>',
      '<line x1="88" y1="128" x2="164" y2="128" stroke="#1e3a8a" stroke-width="2.5" stroke-dasharray="6 5"/>'
    ) +
    tx(296, 72, 'Ít oxygen', 'Low oxygen', { bold: true, fill: '#1e3a8a' }) +
    tx(296, 134, 'Sinh khí H₂S', 'H₂S rises', { bold: true, fill: '#a16207' })
  );

  const figStep2 = figPipe(210,
    pipeCross(126, 108, 72, 56,
      '<path d="M 88 64 A 52 52 0 0 1 164 64" fill="none" stroke="#bae6fd" stroke-width="6"/>' +
      '<circle cx="112" cy="86" r="5" fill="none" stroke="#a16207" stroke-width="2.5"/>' +
      '<circle cx="138" cy="74" r="4.5" fill="#db2777"/>' +
      '<circle cx="122" cy="72" r="4.5" fill="#db2777"/>'
    ) +
    tx(296, 72, 'Màng ẩm + O₂', 'Film + O₂', { bold: true, fill: '#0369a1' }) +
    tx(296, 134, 'H₂S → H₂SO₄', 'H₂S to H₂SO₄', { bold: true, fill: '#be185d' })
  );

  const figStep3 = figPipe(210,
    pipeCross(126, 108, 72, 56,
      '<path d="M 92 60 L 108 68 L 126 56 L 144 68 L 160 60" fill="none" stroke="#b91c1c" stroke-width="4"/>' +
      '<rect x="104" y="68" width="44" height="14" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<circle cx="114" cy="75" r="2" fill="#94a3b8"/><circle cx="136" cy="75" r="2" fill="#94a3b8"/>'
    ) +
    tx(296, 72, 'Gặp Ca(OH)₂', 'Meets Ca(OH)₂', { bold: true, fill: '#334155' }) +
    tx(296, 134, 'Thành CaSO₄', 'Soft CaSO₄', { bold: true, fill: '#b91c1c' })
  );

  const figStep4 = figPipe(210,
    pipeCross(126, 108, 72, 56,
      '<path d="M 92 60 L 110 68 L 128 58 L 146 68 L 160 60" fill="none" stroke="#b91c1c" stroke-width="4"/>',
      '<path d="M 86 138 A 48 48 0 0 0 166 138" fill="none" stroke="#1d4ed8" stroke-width="4"/>'
    ) +
    tx(296, 72, 'Nóc: đủ O₂', 'Roof: has O₂', { bold: true, fill: '#b91c1c' }) +
    tx(296, 134, 'Đáy: mòn chậm', 'Floor: slower', { bold: true, fill: '#1d4ed8' })
  );

  const figRealNum = figPipe(208,
    tx(200, 22, 'Số đo thực tế ở cống', 'Real sewer data', { bold: true, fill: '#0f172a' }) +
    '<rect x="12" y="62" width="182" height="58" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
    tx(103, 84, 'Mới: pH 10', 'New: pH 10', { bold: true, fill: '#1e3a8a' }) +
    '<rect x="206" y="62" width="182" height="58" rx="10" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>' +
    tx(297, 84, 'Mục: pH ≤ 2', 'Worn: pH ≤ 2', { bold: true, fill: '#991b1b' }) +
    '<rect x="12" y="132" width="376" height="58" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    tx(200, 154, 'Mòn: tới 5,7 mm/năm', 'Up to 5.7 mm/yr', { bold: true, fill: '#92400e' })
  );

  const figProtect = figPipe(210,
    pipeCross(126, 108, 72, 56,
      '<circle cx="126" cy="108" r="52" fill="none" stroke="#0284c7" stroke-width="5"/>',
      '<circle cx="110" cy="132" r="4.5" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>' +
      '<circle cx="142" cy="132" r="4.5" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>'
    ) +
    tx(296, 72, 'Lót kín ống', 'Seal the wall', { bold: true, fill: '#0369a1' }) +
    tx(296, 134, 'Hoặc sục khí', 'Or aerate', { bold: true, fill: '#1d4ed8' })
  );

  const figSummary = figPipe(220,
    '<rect x="12" y="24" width="108" height="64" rx="10" fill="#fef3c7" stroke="#a16207" stroke-width="2"/>' +
    tx(66, 48, 'H₂S ↑', 'H₂S', { bold: true, fill: '#92400e' }) +
    '<line x1="124" y1="56" x2="142" y2="56" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="146" y="24" width="108" height="64" rx="10" fill="#fce7f3" stroke="#be185d" stroke-width="2"/>' +
    tx(200, 48, 'H₂SO₄', 'Acid', { bold: true, fill: '#9d174d' }) +
    '<line x1="258" y1="56" x2="276" y2="56" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="280" y="24" width="108" height="64" rx="10" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>' +
    tx(334, 48, 'CaSO₄', 'Salt', { bold: true, fill: '#991b1b' }) +
    '<rect x="12" y="122" width="376" height="66" rx="12" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    tx(200, 147, 'Nóc: mòn · Đáy: chậm', 'Roof: worn · Floor: slow', { bold: true, fill: '#1e293b' })
  );

  const figC1 = figPipe(236,
    pipeCross(102, 148, 56, 40) +
    tx(102, 26, 'Đoạn X: êm', 'Sec X: calm', { bold: true, fill: '#334155' }) +
    pipeCross(294, 148, 56, 40,
      '<path d="M 266 112 L 282 120 L 296 110 L 310 120 L 322 112" fill="none" stroke="#b91c1c" stroke-width="3.5"/>',
      '<path d="M 266 148 Q 280 134 294 148 Q 308 134 322 148" fill="none" stroke="#2563eb" stroke-width="3"/>'
    ) +
    tx(294, 26, 'Đoạn Y: ?', 'Sec Y: ?', { bold: true, fill: '#991b1b' })
  );

  const figC2 = figPipe(220,
    '<rect x="16" y="24" width="172" height="172" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(102, 60, '5 tấm phủ', '5 coated', { bold: true, fill: '#1e293b' }) +
    tx(102, 134, '12 tháng: ?', '12 mo: ?', { fill: '#475569' }) +
    '<rect x="212" y="24" width="172" height="172" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(298, 60, '5 tấm trần', '5 bare', { bold: true, fill: '#1e293b' }) +
    tx(298, 134, '12 tháng: ?', '12 mo: ?', { fill: '#475569' })
  );

  const figP1 = figPipe(210,
    '<rect x="34" y="136" width="332" height="44" rx="8" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>' +
    '<circle cx="200" cy="86" r="10" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
    '<circle cx="200" cy="114" r="8" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
    tx(200, 30, 'Giọt chua nhỏ nền: ?', 'Sour drips on floor: ?', { bold: true, fill: '#334155' })
  );

  const figP2 = figPipe(220,
    pipeCross(102, 110, 62, 46,
      '<circle cx="90" cy="90" r="6" fill="none" stroke="#a16207" stroke-width="2.5"/>' +
      '<circle cx="116" cy="82" r="6" fill="none" stroke="#a16207" stroke-width="2.5"/>'
    ) +
    '<rect x="194" y="26" width="194" height="168" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(291, 62, 'Mùi trứng', 'Bad smell', { bold: true, fill: '#334155' }) +
    tx(291, 134, 'Chất nào?', 'Which gas?', { bold: true, fill: '#991b1b' })
  );

  const figP3 = figPipe(220,
    pipeCross(102, 110, 62, 46,
      '<line x1="72" y1="84" x2="132" y2="84" stroke="#0284c7" stroke-width="3" stroke-dasharray="8 6"/>'
    ) +
    '<rect x="194" y="26" width="194" height="168" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(291, 62, 'Gió khô', 'Dry air', { bold: true, fill: '#0369a1' }) +
    tx(291, 134, 'Nóc: ?', 'Roof: ?', { bold: true, fill: '#334155' })
  );

  const figP4 = figPipe(220,
    '<rect x="18" y="34" width="160" height="152" rx="12" fill="#fef3c7" stroke="#a16207" stroke-width="2"/>' +
    tx(98, 66, '68 g H₂S', '68g H₂S', { bold: true, fill: '#92400e' }) +
    tx(98, 132, 'M = 34', '34 g/mol', { fill: '#78350f' }) +
    '<line x1="184" y1="110" x2="216" y2="110" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="222" y="34" width="160" height="152" rx="12" fill="#fce7f3" stroke="#be185d" stroke-width="2"/>' +
    tx(302, 66, '? g H₂SO₄', '?g H₂SO₄', { bold: true, fill: '#9d174d' }) +
    tx(302, 132, 'M = 98', '98 g/mol', { fill: '#831843' })
  );

  const figP5 = figPipe(120,
    [0, 1, 2, 3, 4].map((i) => {
      const x = 18 + i * 74;
      return '<rect x="' + x + '" y="30" width="60" height="60" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
        '<text x="' + (x + 30) + '" y="68" text-anchor="middle" font-size="24" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>';
    }).join('')
  );

  const figP6 = figPipe(348,
    tx(200, 22, 'Loại nào hợp?', 'Which type fits?', { bold: true, fill: '#0f172a' }) +
    '<g class="pipe-row"><rect x="12" y="64" width="376" height="58" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 86, 'A: 0,3 mm/năm · 9 tr', 'A: 0.3 mm/yr · 9M', { fill: '#1e293b' }) + '</g>' +
    '<g class="pipe-row"><rect x="12" y="132" width="376" height="58" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 154, 'B: 3,8 mm/năm · 3,5 tr', 'B: 3.8 mm/yr · 3.5M', { fill: '#1e293b' }) + '</g>' +
    '<g class="pipe-row"><rect x="12" y="200" width="376" height="58" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 222, 'C: 0,7 mm/năm · 4,5 tr', 'C: 0.7 mm/yr · 4.5M', { fill: '#1e293b' }) + '</g>' +
    '<g class="pipe-row"><rect x="12" y="268" width="376" height="58" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 290, 'D: 1,9 mm/năm · 7 tr', 'D: 1.9 mm/yr · 7M', { fill: '#1e293b' }) + '</g>'
  );

  const figA1 = figPipe(220,
    '<rect x="12" y="26" width="164" height="168" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(94, 62, 'Đoạn trên', 'Upstream', { bold: true, fill: '#1e293b' }) +
    tx(94, 134, 'Nóc ổn', 'Fine', { fill: '#475569' }) +
    '<line x1="182" y1="110" x2="218" y2="110" stroke="#475569" stroke-width="3"/>' +
    '<rect x="224" y="26" width="164" height="168" rx="12" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>' +
    tx(306, 62, 'Đoạn dưới', 'Downstream', { bold: true, fill: '#991b1b' }) +
    tx(306, 134, 'Mục, hôi?', 'Worn, smelly?', { fill: '#991b1b' })
  );

  const figA2 = figPipe(220,
    '<rect x="20" y="24" width="168" height="106" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="46" y1="56" x2="162" y2="100" stroke="#2563eb" stroke-width="4"/>' +
    tx(104, 160, 'Dốc trơn: ?', 'Smooth: ?', { bold: true, fill: '#1e293b' }) +
    '<rect x="212" y="24" width="168" height="106" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    '<polyline points="236,52 274,52 274,74 312,74 312,96 350,96" fill="none" stroke="#2563eb" stroke-width="4"/>' +
    tx(296, 160, 'Bậc thang: ?', 'Stepped: ?', { bold: true, fill: '#1e293b' })
  );

  const figA3 = figPipe(210,
    '<rect x="24" y="138" width="352" height="46" rx="8" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
    '<rect x="150" y="134" width="100" height="20" rx="6" fill="#334155" stroke="#0f172a" stroke-width="2"/>' +
    '<circle cx="122" cy="122" r="16" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>' +
    tx(200, 32, 'Bóng sát miệng hố mở: ?', 'Ball by open manhole: ?', { bold: true, fill: '#334155' })
  );

  KL.registerLesson({
    id: 'c8-sewer-crown',
    version: 1,
    subject: 'chemistry',
    grade: 8,
    title: bi(
      'Cống bê tông: sao nóc cống bị mục mà đáy ngập nước lại còn tốt?',
      'Concrete sewers: why does the roof crumble while the wet floor stays sound?'
    ),
    summary: bi(
      'Bài mở rộng: vì sao acid từ khí H₂S làm mục nóc cống bê tông còn đáy ngập nước mòn chậm hơn?',
      'Extension: why does acid from H₂S crumble a concrete sewer roof while the wet floor wears slower?'
    ),
    terms: [
      { vi: 'acid', en: 'acid' },
      { vi: 'base', en: 'base' },
      { vi: 'muối', en: 'salt' },
      { vi: 'pH', en: 'pH' },
      { vi: 'phản ứng hoá học', en: 'chemical reaction' },
      { vi: 'oxygen', en: 'oxygen' },
      { vi: 'mol', en: 'mole' },
      { vi: 'khối lượng mol', en: 'molar mass' }
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        title: bi('Hố sụt ở Nhật và chuyện cống ngầm bị ăn mòn', 'A road collapse in Japan and corroded sewers (in Vietnamese)'),
        source: 'Quân sự Vũ khí Chiến lược Quốc phòng',
        url: 'https://www.youtube.com/watch?v=cQsGf6YoTt4',
        verified: '2027-01-01'
      },
      {
        kind: 'video',
        lang: 'en',
        title: bi('Hố ga bê tông bị ăn mòn ra sao? (tiếng Anh)', 'How corrosion occurs in a manhole'),
        source: 'Madewell Products Corporation',
        url: 'https://www.youtube.com/watch?v=3ngaq_L_Ntc',
        verified: '2027-01-01'
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Khi kĩ sư soi đèn kiểm tra một ống cống bê tông cũ chạy nửa nước, mảng bê tông trên nóc cống đã bở ra và rụng từng lớp. Nhưng phần đáy ngập nước suốt nhiều năm lại vẫn khá chắc.',
          'When engineers inspect an old half-full concrete sewer pipe, the roof concrete is soft and crumbling away. Yet the floor underwater for years is still firm.'
        ),
        figure: {
          svg: figHook,
          alt: bi('Mặt cắt ống cống bê tông: nóc có viền mục ghi dấu hỏi, đáy ngập nước ghi bền.', 'Concrete sewer cross-section: corroded roof with a question mark, wet floor still firm.')
        },
        prompt: bi('Theo con, vì sao phần nóc không chạm nước lại hư nhanh hơn phần đáy ngập nước?', 'Why do you think the roof, which the water never touches, fails faster than the flooded floor?'),
        options: [
          { text: bi('Nước chảy dưới đáy bảo vệ hoàn toàn nên đáy không mòn', 'Flowing water shields the floor completely from any wear') },
          { text: bi('Khí từ nước thải bay lên gặp oxygen tạo acid ăn mòn nóc', 'Wastewater gas rises and turns into acid on the roof') },
          { text: bi('Ánh nắng và xe chạy trên mặt đường làm riêng nóc cống bị mục', 'Sunlight and traffic above crumble only the roof concrete') }
        ],
        answer: 1,
        reveal: bi(
          'Thủ phạm là acid sinh ra ngay trên nóc cống. Nước thải chảy chậm cạn oxygen nên vi khuẩn tạo khí H₂S bay lên màng ẩm ở nóc. Ở đó có oxygen, vi khuẩn khác đổi H₂S thành H₂SO₄ phản ứng với bê tông; còn đáy ngập nước thiếu oxygen nên mòn chậm hơn nhiều.',
          'The culprit is acid formed right on the roof. Slow wastewater loses oxygen, so bacteria release H₂S gas into the moist roof film. With air oxygen there, other bacteria turn H₂S into H₂SO₄ that attacks concrete; the submerged floor lacks oxygen and wears much slower.'
        )
      },
      explore: {
        intro: bi(
          'Hai trò chơi dưới đây dùng tình huống giả sử trên màn hình. Ở mỗi câu, con chọn đáp án trước rồi mới thấy kết quả và hình vẽ; mỗi câu chỉ tính lần đoán đầu tiên.',
          'Both games below use made-up on-screen cases. Guess first to reveal the diagram and explanation; only your first try counts.'
        ),
        widget: 'c8-sewer-crown/lab',
        tasks: [
          {
            id: 'c8bc-t1', auto: true,
            text: bi('Trò “Nóc cống mòn chậm hơn hay nhanh hơn?”: đoán đúng ngay lần đầu ở 4 câu.', 'Game “Does the roof wear slower or faster?”: get 4 cases right on the first try.')
          },
          {
            id: 'c8bc-t2', auto: true,
            text: bi('Trò “Nó là acid, base hay muối?”: đoán đúng ngay lần đầu ở 4 câu.', 'Game “Is it an acid, base or salt?”: get 4 cases right on the first try.')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: bi('Nước thải chảy chậm trong cống nhanh cạn oxygen, nên vi khuẩn dưới nước tạo khí H₂S mùi trứng thối bay lên.', 'Slow wastewater loses dissolved oxygen, so bacteria underwater release rotten-egg-smelling H₂S gas.'),
                svg: figStep1,
                alt: bi('Ống cống nước chảy chậm thiếu oxygen, các vòng tròn rỗng khí H₂S bay lên từ mặt nước.', 'Slow low-oxygen wastewater releasing hollow circles of H₂S gas upward.')
              },
              {
                text: bi('Trên màng ẩm có oxygen, vi khuẩn trên nóc đổi H₂S thành acid: H₂S + 2O₂ → H₂SO₄.', 'In the moist roof film with oxygen, bacteria turn H₂S into acid: H₂S + 2O₂ → H₂SO₄.'),
                svg: figStep2,
                alt: bi('Màng ẩm xanh nhạt trên nóc cống có giọt acid H₂SO₄ hồng đậm tạo từ khí H₂S và oxygen.', 'Pale-blue moist roof film forming dark-pink H₂SO₄ drops from H₂S and oxygen.')
              },
              {
                text: bi('Bê tông có Ca(OH)₂ phản ứng với acid: H₂SO₄ + Ca(OH)₂ → CaSO₄ + 2H₂O, sinh thạch cao bở dễ rụng.', 'Concrete holds Ca(OH)₂ that reacts: H₂SO₄ + Ca(OH)₂ → CaSO₄ + 2H₂O, forming crumbly gypsum.'),
                svg: figStep3,
                alt: bi('Nóc cống có viền đỏ nâu lởm chởm và mảng muối thạch cao CaSO₄ trắng bở.', 'Corroded red-brown jagged roof edge with a speckled white CaSO₄ gypsum patch.')
              },
              {
                text: bi('Đáy ngập nước thiếu oxygen và nước rửa loãng acid nên mòn chậm hơn nhiều, chứ không đứng yên mãi.', 'The wet floor lacks oxygen and water dilutes acid, so it wears much slower rather than never wearing.'),
                svg: figStep4,
                alt: bi('So sánh nóc cống đủ oxygen bị mòn với đáy ngập nước mòn chậm hơn nhiều.', 'Comparison of oxygen-rich corroding roof versus much slower-wearing submerged floor.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: bi('**Nước chảy làm mòn nên đáy phải hư trước?** Không. Ở cống nước thải, phản ứng hoá học do acid trên nóc thường phá bê tông nhanh hơn nhiều.', '**Does flowing water wear the floor out first?** No. In sewers, chemical attack by roof acid usually destroys concrete far faster.')
          },
          {
            type: 'check',
            question: {
              id: 'c8bc-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: bi(
                'Giả sử hai đoạn cống giống hệt nhau: đoạn X chảy êm, đoạn Y có bậc nước đổ tung toé. Nóc đoạn Y mục nhanh hơn dù nước không bắn tới. Vì sao?',
                'Suppose two identical sewer sections have calm flow in X and splashing waterfall flow in Y. The roof in Y crumbles faster even above the splash. Why?'
              ),
              figure: {
                svg: figC1,
                alt: bi('Hai mặt cắt cống X chảy êm và Y có dòng xáo động, nóc Y mòn nhanh ghi dấu hỏi.', 'Two pipe sections: calm flow X and agitated flow Y with faster roof wear and a question mark.')
              },
              options: [
                {
                  text: bi('Nước đổ mạnh làm rung ống nên bê tông trên nóc nứt rồi rụng dần', 'Falling water shakes the pipe, so roof concrete cracks and drops off'),
                  feedback: bi('Rung thì cả thành ống cùng rung. Sao chỉ nóc bị mục bở ra?', 'Shaking would affect the whole pipe. Why does only the roof crumble?')
                },
                {
                  text: bi('Nước đổ cuốn không khí mới vô nên nóc có nhiều oxygen hơn hẳn', 'Falling water drags in fresh air, so the roof gets far more oxygen'),
                  feedback: bi('Nóc đoạn X có thiếu oxygen không? Còn thứ gì phải từ dưới nước bay lên?', 'Does the roof at X lack oxygen? And what has to rise from the water?')
                },
                {
                  text: bi('Nước xáo động giải phóng nhiều khí H₂S hơn nên sinh thêm acid ở nóc', 'Splashing releases more H₂S gas, forming extra acid on the roof'),
                  correct: true,
                  feedback: bi('Mặt nước bị khuấy mạnh đẩy nhiều H₂S lên vùng không khí, cung cấp thêm nguyên liệu tạo H₂SO₄ trên nóc.', 'Agitation strips more H₂S into the air space, feeding more H₂SO₄ formation on the roof.')
                },
                {
                  text: bi('Bọt nước cuốn cát va đập mạnh vào tận mặt trên của nóc cống', 'Water spray hurls sand grains all the way up against the roof'),
                  feedback: bi('Đề có nói nước bắn tới nóc không?', 'Does the question say the water reaches the roof?')
                }
              ],
              explain: bi('Khi nước thải xáo động mạnh, khí H₂S thoát ra khỏi nước nhanh hơn, bay lên màng ẩm nóc cống và chuyển thành nhiều H₂SO₄ hơn.', 'Strong agitation strips H₂S out of the wastewater faster, feeding more H₂SO₄ formation on the moist roof.')
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: bi('Bê tông mới có pH ≈ 10; chỗ nóc bị mục tụt xuống pH ≤ 2 và mòn tới 5,7 mm/năm.', 'Fresh concrete has pH ≈ 10; a corroded roof drops to pH ≤ 2 and wears up to 5.7 mm/yr.'),
                svg: figRealNum,
                alt: bi('Ba khung số đo: bê tông mới pH khoảng 10, chỗ mục pH nhỏ hơn hoặc bằng 2, mòn nặng tới 5,7 mm/năm.', 'Three measurement cards: new concrete pH near 10, corroded pH at most 2, severe wear up to 5.7 mm/yr.')
              },
              {
                text: bi('Kĩ sư lót kín mặt trong ống, hoặc sục khí giữ đủ oxygen để nước ít sinh H₂S.', 'Engineers seal the inner wall or aerate wastewater so less H₂S forms.'),
                svg: figProtect,
                alt: bi('Mặt cắt ống cống có lớp lót xanh kín mặt trong và bọt khí oxygen sục dưới nước.', 'Sewer pipe cross-section with a blue inner liner and oxygen bubbles aerated into water.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: bi('**Khí H₂S tự nó ăn mòn bê tông liền?** Không hẳn. Khí H₂S chỉ là acid rất yếu; phải chuyển thành H₂SO₄ trên màng ẩm có oxygen mới phá mạnh.', '**Does H₂S gas crumble concrete on its own?** Not really. H₂S is a very weak acid; turning into H₂SO₄ on the moist roof causes the heavy damage.')
          },
          {
            type: 'check',
            question: {
              id: 'c8bc-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: bi(
                'Giả sử kĩ sư muốn thử một lớp sơn phủ mới có làm chậm mòn nóc cống không. Cách thí nghiệm nào công bằng nhất?',
                'Suppose engineers want to test whether a new coating slows roof wear. Which trial is the fairest test?'
              ),
              figure: {
                svg: figC2,
                alt: bi('Hai nhóm 5 tấm bê tông phủ và 5 tấm trần treo trong 12 tháng, kết quả ghi dấu hỏi.', 'Two groups of 5 coated and 5 bare concrete slabs hung for 12 months, result marked with a question mark.')
              },
              options: [
                {
                  text: bi('Treo 5 tấm phủ và 5 tấm trần giống nhau cùng độ cao, cân trước và sau 12 tháng', 'Hang 5 coated and 5 bare slabs at the same height and weigh them after 12 months'),
                  correct: true,
                  feedback: bi('Giữ nguyên vật liệu, vị trí, thời gian và lặp 5 mẫu mỗi nhóm giúp so sánh đúng riêng tác dụng của lớp phủ.', 'Matching material, height, time and 5 replicates per group isolates the coating effect fairly.')
                },
                {
                  text: bi('Treo 1 tấm phủ trên nóc cống và đặt 1 tấm trần chìm dưới đáy nước trong 12 tháng', 'Hang 1 coated slab on the roof and place 1 bare slab under water for 12 months'),
                  feedback: bi('Hai tấm ở hai chỗ khác nhau thì biết khác là do sơn hay do chỗ đặt?', 'With slabs in two places, is the difference from the coating or the place?')
                },
                {
                  text: bi('Chỉ treo 10 tấm đã sơn phủ ở nóc cống rồi quan sát màu sơn sau 12 tháng', 'Hang only 10 coated slabs on the roof and inspect the paint colour after 12 months'),
                  feedback: bi('Không có tấm trần thì lấy gì mà so?', 'Without bare slabs, what would you compare with?')
                },
                {
                  text: bi('Ngâm 5 tấm phủ trong nước sạch và treo 5 tấm trần trong cống nước thải 1 tháng', 'Soak 5 coated slabs in clean water and hang 5 bare slabs in a sewer for 1 month'),
                  feedback: bi('Nước sạch với cống nước thải có giống nhau không?', 'Are clean water and a sewer the same place to test in?')
                }
              ],
              explain: bi('Thí nghiệm công bằng cần hai nhóm giống nhau (có phủ và không phủ), đặt cùng độ cao trong cùng đoạn cống và đo khối lượng trước, sau 12 tháng.', 'A fair test compares matching coated and bare groups at the same height in the same sewer, weighing both before and after 12 months.')
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: bi(
              'Không cúi, không chui vô miệng cống: có khí độc. Có người ngất dưới cống: đừng xuống cứu, la to, gọi 114, 115 hoặc 113.',
              'Never lean or climb into a manhole: toxic gas is inside. If someone faints down there, do not enter; shout and call 114, 115 or 113.'
            )
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: bi('Sơ đồ tổng kết: khí H₂S chuyển thành H₂SO₄ tạo CaSO₄ bở; nóc đủ oxygen mòn nhanh, đáy ngập mòn chậm.', 'Summary flow: H₂S turns into H₂SO₄ forming soft CaSO₄; oxygen-rich roof wears fast, wet floor slower.')
        },
        keyPoints: [
          {
            text: bi('Nước thải chảy chậm cạn oxygen sinh khí H₂S bay lên nóc.', 'Slow low-oxygen wastewater releases H₂S gas upward.'),
            svg: figStep1,
            alt: bi('Khí H₂S bay lên từ nước thải thiếu oxygen.', 'H₂S rising from low-oxygen wastewater.')
          },
          {
            text: bi('Trên màng ẩm có oxygen, vi khuẩn đổi H₂S thành H₂SO₄.', 'In the moist roof film with oxygen, bacteria form H₂SO₄.'),
            svg: figStep2,
            alt: bi('Acid H₂SO₄ hình thành trên màng ẩm nóc cống.', 'H₂SO₄ forming in the moist roof film.')
          },
          {
            text: bi('H₂SO₄ tác dụng với Ca(OH)₂ tạo muối thạch cao CaSO₄ bở.', 'H₂SO₄ reacts with Ca(OH)₂ to make soft CaSO₄ gypsum.'),
            svg: figStep3,
            alt: bi('Bê tông nóc cống hoá thành CaSO₄ trắng bở.', 'Roof concrete turning into soft white CaSO₄.')
          },
          {
            text: bi('Đáy ngập nước thiếu oxygen nên mòn chậm hơn nóc rất nhiều.', 'The submerged floor lacks oxygen and wears much slower.'),
            svg: figStep4,
            alt: bi('Đáy ngập nước mòn chậm hơn nóc cống.', 'Wet floor wears slower than the roof.')
          }
        ],
        links: [
          {
            lesson: 'c8-acids-bases',
            note: bi('Phản ứng giữa acid H₂SO₄ và base Ca(OH)₂ trong bê tông chính là phản ứng trung hoà kèm thay đổi pH.', 'The reaction between H₂SO₄ acid and Ca(OH)₂ base in concrete is neutralisation with a sharp pH drop.')
          },
          {
            lesson: 'c8-salts',
            note: bi('Sản phẩm CaSO₄ rụng khỏi nóc cống là một muối ít tan giống thạch cao, không giữ được độ bền của bê tông.', 'The crumbly CaSO₄ product is a slightly soluble gypsum salt that lacks the strength of concrete.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8bc-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: bi(
              'Nối với kiến thức acid và xi măng: nước dưa chua nhỏ lặp đi lặp lại vào một chỗ trên nền xi măng lâu ngày sẽ gây ra hiện tượng gì?',
              'Link to acids and cement: if sour pickle brine drips on the same spot of a cement floor for months, what happens?'
            ),
            figure: {
              svg: figP1,
              alt: bi('Giọt chất lỏng chua nhỏ xuống một điểm trên nền xi măng rỗ có dấu hỏi.', 'Sour liquid drops falling onto one pitted spot of a cement floor with a question mark.')
            },
            options: [
              {
                text: bi('Chỗ đó bám một lớp muối ăn dày, che cho xi măng khỏi hư thêm', 'A thick crust of table salt builds up and shields the cement'),
                feedback: bi('Nước dưa có vị chua là nhờ chất gì? Chất đó gặp base thì sao?', 'What makes pickle brine sour? What happens when that meets a base?')
              },
              {
                text: bi('Chỗ nhỏ giọt bị ăn mòn, rỗ nhám vì acid phản ứng với xi măng', 'That spot pits and roughens as acid reacts with cement'),
                correct: true,
                feedback: bi('Acid trong nước dưa chua phản ứng với thành phần có tính base trong xi măng, làm bề mặt rỗ mòn dần.', 'Acid in pickle brine reacts with the basic cement surface, gradually pitting and roughening it.')
              },
              {
                text: bi('Chỗ đó chỉ ướt rồi khô, nước dưa loãng quá không đụng gì tới xi măng', 'The spot just gets wet and dries, since brine is too weak to act'),
                feedback: bi('Một giọt thì ít, còn nhỏ hoài một chỗ nhiều tháng thì sao?', 'One drop is little, but what about drops on one spot for months?')
              },
              {
                text: bi('Chỉ làm ố màu tạm thời, rửa nước lạnh là nền phẳng y như mới', 'It only stains briefly; rinsing with cold water leaves it smooth'),
                feedback: bi('Ngoài màu, chính lớp xi măng có bị đổi gì không?', 'Besides the colour, does the cement itself change?')
              }
            ],
            explain: bi('Xi măng chứa base Ca(OH)₂ nên khi gặp acid từ nước dưa chua sẽ phản ứng hoá học, làm chỗ nhỏ giọt bị rỗ nhám.', 'Cement contains the base Ca(OH)₂, so acid in pickle brine reacts chemically and pits the surface.')
          },
          {
            id: 'c8bc-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi(
              'Bạn Tú nói: “Mùi trứng thối bay lên từ miệng cống chính là khí H₂SO₄ bốc lên.” Bạn Tú nhầm ở đâu?',
              'Tu says: “The rotten-egg smell rising from a manhole is H₂SO₄ gas.” Where is Tu mistaken?'
            ),
            figure: {
              svg: figP2,
              alt: bi('Khí mùi trứng thối bay lên từ ống cống với khung hỏi đó là chất nào.', 'Rotten-egg-smelling gas rising from a sewer pipe with a box asking which substance it is.')
            },
            options: [
              {
                text: bi('Mùi ấy là của thạch cao CaSO₄ rụng từ nóc xuống rồi tan vô nước thải', 'The smell is gypsum CaSO₄ that fell off the roof into the wastewater'),
                feedback: bi('Thạch cao là chất rắn. Nằm đó thì có bay lên tới mũi mình không?', 'Gypsum is a solid. Could it float up to your nose?')
              },
              {
                text: bi('Mùi ấy đúng là H₂SO₄, nhưng phải gặp hơi nước nóng nó mới bốc lên', 'It is H₂SO₄, but it must meet hot steam before it can rise up'),
                feedback: bi('Vi khuẩn trong nước thải thiếu oxygen sinh ra khí nào?', 'Which gas do bacteria make in wastewater low on oxygen?')
              },
              {
                text: bi('Trong cống không có H₂SO₄ mà chỉ có nước thải chảy qua', 'There is no H₂SO₄ in sewers, only flowing wastewater'),
                feedback: bi('Vậy thứ gì đã làm bê tông trên nóc bở ra?', 'Then what made the roof concrete crumble?')
              },
              {
                text: bi('Mùi trứng thối là khí H₂S; còn H₂SO₄ tạo ra trên màng ẩm vách cống', 'The rotten-egg smell is H₂S gas; H₂SO₄ forms in the moist wall film'),
                correct: true,
                feedback: bi('Khí H₂S mới có mùi trứng thối bay lên từ nước thải, rồi trên màng ẩm vách cống mới chuyển thành acid H₂SO₄.', 'H₂S is the rotten-egg gas rising from wastewater, whereas H₂SO₄ forms inside the moist wall film.')
              }
            ],
            explain: bi('Khí mùi trứng thối là H₂S bay lên từ nước thải; H₂SO₄ là acid hình thành tại màng ẩm trên vách và nóc cống.', 'The rotten-egg smell is H₂S gas from wastewater; H₂SO₄ is the acid formed in the moist wall film.')
          },
          {
            id: 'c8bc-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi(
              'Giả sử kĩ sư lắp quạt gió thổi liên tục trong đường cống để giữ vách trên luôn khô. Điều gì xảy ra với tốc độ mục nóc cống?',
              'Suppose engineers run a continuous ventilation fan in a sewer so the upper wall stays dry. What happens to roof wear?'
            ),
            figure: {
              svg: figP3,
              alt: bi('Ống cống có luồng gió chạy qua giữ khô vách trên, tốc độ mòn ghi dấu hỏi.', 'Sewer pipe with airflow keeping the upper wall dry and a question mark on roof wear.')
            },
            options: [
              {
                text: bi('Mòn chậm hẳn vì H₂S bị thổi loãng và thiếu màng ẩm cho vi khuẩn', 'Wear slows sharply as H₂S is diluted and bacteria lack a moist film'),
                correct: true,
                feedback: bi('Không có màng ẩm và lượng H₂S giảm mạnh nên lượng acid H₂SO₄ tạo ra rất ít, nóc cống bền hơn.', 'Without a moist film and with diluted H₂S, very little H₂SO₄ forms, so the roof lasts much longer.')
              },
              {
                text: bi('Mòn nhanh hơn vì gió đem thêm oxygen tới cho vi khuẩn trên nóc', 'Wear speeds up because the wind brings more oxygen to roof bacteria'),
                feedback: bi('Vi khuẩn trên nóc chỉ cần oxygen thôi, hay còn cần gì nữa?', 'Do the roof bacteria need only oxygen, or something else too?')
              },
              {
                text: bi('Không đổi gì vì khí H₂S tự thấm xuyên bê tông khô mà không cần nước', 'Nothing changes because H₂S eats dry concrete with no water needed'),
                feedback: bi('Vách khô rồi thì vi khuẩn có đổi H₂S thành acid được không?', 'On a dry wall, can bacteria still turn H₂S into acid?')
              },
              {
                text: bi('Đáy sẽ mục nhanh hơn nóc vì gió thổi acid trên nóc rơi xuống nước', 'The floor wears faster as the wind blows roof acid down into the water'),
                feedback: bi('Chút acid rơi vô dòng nước nhiều thì đặc lên hay loãng đi?', 'If a little acid drops into lots of water, does it get stronger or weaker?')
              }
            ],
            explain: bi('Quạt gió đẩy loãng H₂S và làm khô vách trên, khiến vi khuẩn khó tạo H₂SO₄ nên nóc cống mòn chậm hơn nhiều.', 'Ventilation dilutes H₂S and dries the upper wall, starving acid formation so the roof wears much slower.')
          },
          {
            id: 'c8bc-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: bi(
              'Giả sử toàn bộ 68 g H₂S (khối lượng mol 34 g/mol) chuyển thành H₂SO₄ (98 g/mol) theo phương trình H₂S + 2O₂ → H₂SO₄. Tính khối lượng H₂SO₄ tạo thành (g).',
              'Suppose all 68 g of H₂S (molar mass 34 g/mol) turns into H₂SO₄ (98 g/mol) via H₂S + 2O₂ → H₂SO₄. Find the mass of H₂SO₄ formed (g).'
            ),
            figure: {
              svg: figP4,
              alt: bi('Sơ đồ tính: 68 g H₂S với M = 34 mũi tên sang dấu hỏi g H₂SO₄ với M = 98.', 'Calculation card: 68 g H₂S with M = 34 pointing to ? g H₂SO₄ with M = 98.')
            },
            answer: 196,
            tolerance: 0,
            unit: bi('g', 'g'),
            commonErrors: [
              { value: 68, feedback: bi('Một mol H₂S và một mol H₂SO₄ có nặng bằng nhau không?', 'Do one mole of H₂S and one mole of H₂SO₄ weigh the same?') },
              { value: 2, feedback: bi('Đề hỏi số mol hay số gam?', 'Does the question ask for moles or grams?') },
              { value: 98, feedback: bi('Đây là khối lượng của mấy mol H₂SO₄? Lúc đầu có mấy mol H₂S?', 'How many moles of H₂SO₄ is this? How many moles of H₂S were there?') }
            ],
            hint: bi('Con đổi khối lượng H₂S ra số mol trước. Nhìn phương trình thì có mấy mol H₂SO₄ sinh ra?', 'First turn the H₂S mass into moles. From the equation, how many moles of H₂SO₄ form?'),
            wrongFeedback: bi('Đề cho số gam H₂S. Muốn dùng phương trình thì con phải đổi nó ra gì trước?', 'You are given grams of H₂S. What must you change it into before using the equation?'),
            explain: bi('Số mol H₂S là 68 / 34 = 2 mol. Tỉ lệ phương trình 1 : 1 nên có 2 mol H₂SO₄, khối lượng 2 × 98 = 196 g.', 'Moles of H₂S = 68 / 34 = 2 mol. By the 1 : 1 ratio, 2 mol of H₂SO₄ form, weighing 2 × 98 = 196 g.')
          },
          {
            id: 'c8bc-p5',
            type: 'order',
            kind: 'explain',
            prompt: bi(
              'Sắp xếp đúng thứ tự 5 bước khiến nóc cống bê tông bị mục.',
              'Put the 5 steps that cause a concrete sewer roof to crumble in order.'
            ),
            figure: {
              svg: figP5,
              alt: bi('Năm ô trống đánh số 1, 2, 3, 4, 5 để xếp thứ tự năm bước.', 'Five empty numbered boxes 1, 2, 3, 4, 5 for ordering the five steps.')
            },
            items: [
              { id: 's1', text: bi('Nước thải chảy chậm trong cống làm cạn dần oxygen hoà tan', 'Slow wastewater in the sewer loses dissolved oxygen') },
              { id: 's2', text: bi('Vi khuẩn dưới nước sinh khí H₂S mùi trứng thối', 'Bacteria underwater release rotten-egg-smelling H₂S gas') },
              { id: 's3', text: bi('Khí H₂S bay lên bám vào màng ẩm trên nóc cống', 'H₂S gas rises into the moist film on the roof') },
              { id: 's4', text: bi('Vi khuẩn trên nóc dùng oxygen đổi H₂S thành H₂SO₄', 'Roof bacteria use oxygen to turn H₂S into H₂SO₄') },
              { id: 's5', text: bi('Bê tông phản ứng thành muối thạch cao bở rồi rụng dần', 'Concrete reacts into crumbly gypsum salt and flakes off') }
            ],
            wrongFeedback: bi('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: bi('Chuỗi diễn tiến đi từ nước cạn oxygen → sinh H₂S → khí bay lên màng ẩm → chuyển thành H₂SO₄ → bê tông biến thành thạch cao bở rụng xuống.', 'The sequence runs from low-oxygen water → H₂S gas → rising to the moist film → H₂SO₄ formation → concrete turning into crumbly gypsum.')
          },
          {
            id: 'c8bc-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử dự án cần lớp lót mòn nhiều nhất 0,8 mm/năm và giá nhiều nhất 6 triệu/m. Bảng có bốn loại: mòn 0,3 tới 3,8 mm/năm, giá 3,5 tới 9 triệu/m. Nên chọn loại nào?', 'Suppose a project needs a lining that wears at most 0.8 mm/yr and costs at most 6M/m. The four types wear 0.3 to 3.8 mm/yr and cost 3.5M to 9M/m. Which one fits?'
            ),
            figure: {
              svg: figP6,
              alt: bi('Bảng bốn lớp lót: A 0,3 mm/năm giá 9 triệu/m; B 3,8 mm/năm giá 3,5 triệu/m; C 0,7 mm/năm giá 4,5 triệu/m; D 1,9 mm/năm giá 7 triệu/m.', 'Table of four liners: A 0.3 mm/yr 9M/m; B 3.8 mm/yr 3.5M/m; C 0.7 mm/yr 4.5M/m; D 1.9 mm/yr 7M/m.')
            },
            options: [
              {
                text: bi('Loại A vì tốc độ mòn thấp nhất trong bốn loại', 'Type A because it has the lowest wear rate of all four'),
                feedback: bi('Loại A mòn rất chậm nhưng giá 9 triệu/m đã vượt mức 6 triệu/m của dự án.', 'Type A wears slowly, yet 9 million/m exceeds the 6 million/m budget cap.')
              },
              {
                text: bi('Loại B vì giá mỗi mét rẻ nhất trong cả bảng', 'Type B because it has the lowest cost per metre'),
                feedback: bi('Loại B rẻ nhưng mòn tới 3,8 mm/năm, vượt xa mức trần 0,8 mm/năm.', 'Type B is cheap, yet 3.8 mm/yr is far above the 0.8 mm/yr limit.')
              },
              {
                text: bi('Loại C vì đạt cả 0,7 mm/năm và giá 4,5 triệu/m', 'Type C since it meets 0.7 mm/yr wear and 4.5M/m cost'),
                correct: true,
                feedback: bi('Mòn 0,7 mm/năm là dưới 0,8 và giá 4,5 triệu/m là dưới 6: đạt cả hai điều.', 'Wear of 0.7 mm/yr is under 0.8 and 4.5M/m is under 6M: both are met.')
              },
              {
                text: bi('Loại D vì cả độ mòn lẫn giá tiền đều ở mức giữa', 'Type D because both its wear and price sit in the middle'),
                feedback: bi('Loại D vừa mòn trên 0,8 mm/năm vừa đắt hơn 6 triệu/m nên không đạt tiêu chí nào.', 'Type D fails both limits: wear is over 0.8 mm/yr and price is over 6 million/m.')
              }
            ],
            explain: bi('So cả hai điều kiện: A quá đắt, B quá nhanh mòn, D trượt cả hai; chỉ loại C (0,7 mm/năm và 4,5 triệu/m) đạt yêu cầu.', 'Checking both limits: A is too costly, B wears too fast, D fails both; only C (0.7 mm/yr, 4.5M/m) qualifies.')
          }
        ]
      },
      apply: {
        intro: bi(
          'Vận dụng cơ chế ăn mòn cống bê tông vào ba tình huống giả sử về kiểm tra thực địa, thiết kế ống và an toàn quanh miệng cống.',
          'Apply sewer corrosion chemistry to three made-up cases covering field checks, pipe design and manhole safety.'
        ),
        questions: [
          {
            id: 'c8bc-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử một tuyến cống vốn bền bỗng có mùi nặng và mục nóc ngay đoạn hạ nguồn sau cửa xả một xưởng mới, còn thượng nguồn vẫn ổn. Kĩ sư nên nghi ngờ và kiểm tra gì?',
              'Suppose a steady sewer suddenly smells foul and its roof crumbles downstream of a new factory outfall while upstream stays fine. What should engineers suspect and check?'
            ),
            figure: {
              svg: figA1,
              alt: bi('Sơ đồ đoạn thượng nguồn nóc ổn nối sang hạ nguồn bị mục kèm mùi nặng có dấu hỏi.', 'Diagram showing sound upstream pipe flowing into worn, smelly downstream pipe with a question mark.')
            },
            options: [
              {
                text: bi('Nghi xe tải nặng chạy nhiều hơn làm nứt nóc; đếm lượt xe trên hai đoạn trong suốt một tuần', 'Suspect more heavy trucks cracking the roof; count trucks over both sections for one week'),
                feedback: bi('Xe nặng có thể làm nứt, còn mùi nặng thì từ đâu ra?', 'Heavy trucks might crack it, but where would the smell come from?')
              },
              {
                text: bi('Nghi nước thải xưởng làm tăng H₂S; chuyên gia đo H₂S và pH vách hai đoạn, mỗi nơi 3 lần', 'Suspect factory discharge boosts H₂S; experts measure H₂S and wall pH in both parts, 3 times each'),
                correct: true,
                feedback: bi('So sánh trực tiếp H₂S và pH vách giữa thượng nguồn và hạ nguồn, lặp 3 lần mỗi nơi giúp xác minh rõ nguyên nhân.', 'Comparing H₂S and wall pH upstream versus downstream, 3 times each, directly verifies the cause.')
              },
              {
                text: bi('Nghi nước mưa thấm qua vỉa hè làm mục nóc; xem lại gạch lát và các chỗ đọng nước bên trên ống', 'Suspect rain soaking through the sidewalk; inspect the paving and puddles above the pipe'),
                feedback: bi('Mưa rơi xuống cả hai đoạn, sao chỉ một đoạn bị mục?', 'Rain falls on both sections, so why did only one crumble?')
              },
              {
                text: bi('Nghi bê tông đoạn dưới tới tuổi thì cũ; tra sổ coi ống đặt năm nào rồi lên lịch thay ống', 'Suspect the lower pipe is simply old; look up the year it was laid and plan to replace it'),
                feedback: bi('Hai đoạn cùng một tuyến, sao đoạn trên vẫn còn tốt?', 'Both sections are one line, so why is the upper one still sound?')
              }
            ],
            explain: bi('Sự cố xuất hiện đúng từ hạ nguồn cửa xả cho thấy cần nghi ngờ nước thải của xưởng làm tăng H₂S; chuyên gia đo lặp 3 lần H₂S và pH vách ở cả hai đoạn để đối chứng.', 'Damage starting right below the new outfall points to extra H₂S; pros take 3 measurements each of H₂S and wall pH upstream and downstream to verify.')
          },
          {
            id: 'c8bc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử kĩ sư muốn so sánh máng dốc trơn với máng bậc thang xem kiểu nào giải phóng ít H₂S hơn. Cách thử nào đúng?',
              'Suppose engineers want to compare a smooth slope and a stepped chute to see which releases less H₂S. Which test is right?'
            ),
            figure: {
              svg: figA2,
              alt: bi('Hai mô hình máng dốc trơn và máng bậc thang đặt cạnh nhau có dấu hỏi.', 'Side-by-side diagrams of a smooth sloped chute and a stepped chute with question marks.')
            },
            options: [
              {
                text: bi('Chạy nước sạch ở máng dốc trơn rồi chạy nước thải ở máng bậc thang đúng 1 lần duy nhất', 'Run clean water down the smooth slope and wastewater down the steps exactly 1 time'),
                feedback: bi('Hai loại nước khác nhau thì biết khác là do nước hay do máng?', 'With two kinds of water, is the difference from the water or the chute?')
              },
              {
                text: bi('Chạy cùng loại nước thải nhưng tăng lưu lượng mỗi phút gấp đôi ở riêng máng bậc thang', 'Run the same wastewater but double the flow rate on the stepped chute'),
                feedback: bi('Ngoài kiểu máng, còn thứ gì bị đổi nữa?', 'Besides the chute type, what else was changed?')
              },
              {
                text: bi('Đặt máy đo khí sát mặt nước ở máng dốc trơn và treo cao hơn hẳn ở máng bậc thang', 'Place the gas meter near the water on the smooth chute and higher on the steps'),
                feedback: bi('Máy sát nước với máy treo cao có đo được như nhau không?', 'Would a meter near the water read the same as one hung high?')
              },
              {
                text: bi('Chạy mỗi kiểu 5 lần, cùng nước thải, cùng lưu lượng/phút và đặt máy đo cùng độ cao', 'Run each chute 5 times with the same wastewater, flow per minute and meter height'),
                correct: true,
                feedback: bi('Chỉ thay đổi duy nhất kiểu máng và lặp 5 lần giúp kết quả đo lượng H₂S đáng tin cậy.', 'Changing only the chute shape and repeating 5 times yields a reliable H₂S comparison.')
              }
            ],
            explain: bi('Để so công bằng hai thiết kế, cần giữ nguyên loại nước thải, lưu lượng mỗi phút, độ cao đặt máy đo khí và lặp lại 5 lần cho mỗi kiểu.', 'A fair comparison keeps wastewater type, flow per minute and sensor height constant across 5 runs of each design.')
          },
          {
            id: 'c8bc-a3',
            type: 'open',
            kind: 'explain',
            prompt: bi(
              'Quả bóng lăn sát miệng hố ga không nắp, một bạn định cúi xuống với tay lấy. Con sẽ nói gì để ngăn bạn và xử lí tiếp ra sao?',
              'A ball rolls beside an open manhole and a friend starts to lean in to grab it. What would you say to stop them and what should you do next?'
            ),
            figure: {
              svg: figA3,
              alt: bi('Quả bóng nằm sát miệng hố ga mở trên mặt đường, có dấu hỏi xử lí an toàn.', 'A ball resting right beside an open manhole on the pavement, with a safety question mark.')
            },
            points: [
              bi('Ngăn bạn lùi xa miệng hố ga ngay, không cúi hay thò tay xuống.', 'Stop the friend and step back from the open manhole without leaning in.'),
              bi('Nêu rõ nguy cơ khí độc H₂S dễ gây ngất và nguy cơ trượt ngã xuống hố.', 'Explain the danger of toxic H₂S gas and falling into the deep shaft.'),
              bi('Bỏ quả bóng lại, báo người lớn gọi đơn vị quản lí rào chắn và đậy nắp.', 'Leave the ball and tell an adult to report it for barriers and a lid.')
            ],
            model: bi(
              'Lùi ra ngay, đừng cúi xuống! Dưới cống có khí độc H₂S dễ gây ngất và miệng hố sâu rất nguy hiểm. Bỏ quả bóng lại đi, mình đi báo người lớn gần nhất để gọi đơn vị quản lí tới rào chắn và đậy nắp lại.',
              'Step back right now, do not lean in! Sewers hold toxic H₂S gas that can knock you out, and the open shaft is a fall hazard. Leave the ball and let us tell an adult to report it for barriers and a lid.'
            ),
            explain: bi('An toàn tính mạng luôn đứng trước đồ chơi: lùi xa hố ga mở, tránh khí độc và nguy cơ ngã, rồi báo người lớn xử lí nắp cống.', 'Personal safety always comes before a ball: stay back from open manholes, avoid toxic gas and falls, and have an adult report the missing lid.')
          }
        ],
        mission: bi(
          'Hoạt động trên giấy tại nhà (không lại gần cống, không dùng hoá chất): vẽ hình tròn mặt cắt ống chia 12 ô như mặt đồng hồ, tô ô 4 đến 8 là phần ngập nước. Tung 2 viên xúc xắc 30 lần, cộng tổng điểm để chọn ô; bỏ qua ô ngập nước, đánh 1 gạch mòn vào ô phía trên. Đếm tổng gạch rồi viết 2 câu: phần nào mòn nhiều và vì sao phần ngập nước ở cống thật mòn chậm hơn.',
          'Paper-only home activity (stay away from sewers, no chemicals): draw a pipe cross-section split into 12 clock-face cells and shade cells 4 to 8 as underwater. Roll 2 dice 30 times and add the sum to pick a cell; skip underwater cells and mark 1 wear tick on upper cells. Count the ticks and write 2 sentences on which part wears and why the submerged part wears slower in real sewers.'
        )
      },
      review: {
        cards: [
          {
            id: 'c8bc-r1',
            front: bi('Vì sao nước thải chảy chậm trong cống dễ sinh khí H₂S?', 'Why does slow wastewater in a sewer produce H₂S gas?'),
            back: bi('Nước chảy chậm nhanh cạn oxygen hoà tan, tạo điều kiện cho vi khuẩn dưới nước sinh khí H₂S.', 'Slow water loses dissolved oxygen, letting bacteria underwater release H₂S gas.')
          },
          {
            id: 'c8bc-r2',
            front: bi('Acid H₂SO₄ trên nóc cống tạo ra từ đâu?', 'Where does the H₂SO₄ acid on the sewer roof come from?'),
            back: bi('Khí H₂S bay lên màng ẩm gặp oxygen; vi khuẩn trên vách chuyển nó thành acid: H₂S + 2O₂ → H₂SO₄.', 'H₂S rises to the moist film with oxygen; wall bacteria turn it into acid: H₂S + 2O₂ → H₂SO₄.')
          },
          {
            id: 'c8bc-r3',
            front: bi('Bê tông bị mục hoá thành chất gì khi gặp H₂SO₄?', 'What does concrete turn into when H₂SO₄ attacks it?'),
            back: bi('H₂SO₄ phản ứng với base Ca(OH)₂ tạo muối thạch cao CaSO₄ trắng bở và nước, khiến bê tông rụng dần.', 'H₂SO₄ reacts with the base Ca(OH)₂ to make soft white CaSO₄ gypsum and water, so concrete crumbles.')
          },
          {
            id: 'c8bc-r4',
            front: bi('Vì sao đáy cống ngập nước mòn chậm hơn nóc rất nhiều?', 'Why does the submerged sewer floor wear much slower than the roof?'),
            back: bi('Đáy ngập nước thiếu oxygen để tạo H₂SO₄ và nước chảy làm loãng, rửa trôi acid trên bề mặt.', 'The wet floor lacks oxygen to form H₂SO₄, and flowing water dilutes and washes away surface acid.')
          },
          {
            id: 'c8bc-r5',
            front: bi('Quy tắc an toàn bắt buộc quanh miệng cống và khi có người ngất dưới cống là gì?', 'What is the strict safety rule near manholes and if someone faints inside?'),
            back: bi('Không cúi, không chui vô miệng cống: có khí độc. Có người ngất dưới cống: đừng xuống cứu, la to, gọi 114, 115 hoặc 113.', 'Never lean or climb into a manhole: toxic gas is inside. If someone faints down there, do not enter; shout and call 114, 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
