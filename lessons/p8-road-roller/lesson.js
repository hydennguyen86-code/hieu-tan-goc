/*
 * p8-road-roller — v1 — Xe lu: sao đất đổ từng lớp mỏng rồi cán, không đổ dày một lần?
 * Nguồn đã đọc (2026-12-31, liên kết ngoài YouTube bỏ tiền tố theo quy tắc công cụ):
 *   - Multiquip, Soil Compaction Handbook (multiquip.com/multiquip/pdfs/Soil_Compaction_Handbook_low_res_0212_DataId_59525_Version_1.pdf [trích]):
 *     đầm là làm tăng khối lượng riêng của đất; lực ép tĩnh chỉ tới các lớp đất phía trên; lớp đổ quá dày thì một phần bên dưới không chặt.
 *   - TCVN 9436:2012 về nền đường ô tô (hethongphapluat.com/national-standard-tcvn-9436-2012-for-highway-embankments-and-cuttings-construction-and-quality-control.html [trích]):
 *     rải từng lớp nằm ngang; mỗi lớp sau khi cán thường không quá 20 tới 30 cm.
 *   - Vật Liệu Số (vatlieuso.com/dam-chat-dat-nen/ [trích]):
 *     sau khi đầm, lớp đất thường giảm 10 tới 20% bề dày; thường cán 4 tới 8 lượt.
 *   - AAPTP Asphalt Paving Handbook, mục 8.3 (handbook.asphaltpavement.org/section/8-3-rollers/ [trích]):
 *     xe lu thép nặng chừng 3 tới 14 tấn Mỹ; thường châm nước vô cho nặng thêm.
 *   - An toàn: NIOSH 2005-101 (stacks.cdc.gov/view/cdc/209860/cdc_209860_DS1.pdf [trích]): xe lu có điểm mù, cần rào ngăn; Quyết định 1166/QĐ-TTg (114, 115, 113).
 *   - Video kiểm tra 2027-01-02:
 *     1) Công ty cổ phần tập đoàn Hồng Lạc (https://www.youtube.com/watch?v=gZJpjJ6oWjI)
 *     2) National Asphalt Pavement Assoc (https://www.youtube.com/watch?v=Pgi3NEVaXTw)
 * Các tình huống thí nghiệm, bảng số liệu và bài tính trong bài đều là giả sử phục vụ học tập.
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
  const figCard = (h, inner) => KL.svg.card(inner, h);

  function miniRoller(x, y) {
    return (
      '<rect x="' + (x - 52) + '" y="' + (y - 34) + '" width="52" height="26" rx="5" fill="#facc15" stroke="#334155" stroke-width="2.5"/>' +
      '<rect x="' + (x - 42) + '" y="' + (y - 50) + '" width="22" height="16" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>' +
      '<circle cx="' + (x - 40) + '" cy="' + (y - 8) + '" r="10" fill="#475569"/>' +
      '<circle cx="' + (x + 12) + '" cy="' + (y - 16) + '" r="20" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>' +
      '<circle cx="' + (x + 12) + '" cy="' + (y - 16) + '" r="6" fill="#475569"/>'
    );
  }

  function soilDots(x, y, w, h, cols, rows) {
    const out = ['<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#e7d5b8" stroke="#92400e" stroke-width="2"/>'];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = x + 14 + Math.round((w - 28) * c / Math.max(1, cols - 1));
        const cy = y + 12 + Math.round((h - 24) * r / Math.max(1, rows - 1));
        out.push('<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#92400e"/>');
      }
    }
    return out.join('');
  }

  const figHook = figCard(230,
    miniRoller(124, 126) +
    '<rect x="20" y="132" width="180" height="24" rx="4" fill="#e7d5b8" stroke="#92400e" stroke-width="2"/>' +
    '<rect x="20" y="160" width="180" height="24" rx="4" fill="#d6c09e" stroke="#92400e" stroke-width="2"/>' +
    '<rect x="20" y="188" width="180" height="24" rx="4" fill="#c4aa82" stroke="#92400e" stroke-width="2"/>' +
    '<rect x="216" y="34" width="170" height="68" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    tx(301, 58, 'Lớp mỏng: ?', 'Thin: ?', { bold: true, fill: '#92400e' }) +
    '<rect x="216" y="128" width="170" height="68" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(301, 152, 'Từng lớp', 'By layer', { bold: true, fill: '#334155' })
  );

  const figStep1 = figCard(210,
    soilDots(26, 62, 168, 96, 4, 3) +
    '<circle cx="96" cy="96" r="10" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    '<circle cx="136" cy="124" r="10" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    tx(292, 74, 'Đất tơi xốp', 'Loose soil', { bold: true, fill: '#92400e' }) +
    tx(292, 134, 'Nhiều kẽ khí', 'Many gaps', { bold: true, fill: '#475569' })
  );

  const figStep2 = figCard(210,
    miniRoller(116, 114) +
    '<line x1="128" y1="118" x2="128" y2="150" stroke="#dc2626" stroke-width="4"/>' +
    '<polygon points="128,154 120,142 136,142" fill="#dc2626"/>' +
    soilDots(24, 156, 172, 38, 7, 2) +
    tx(294, 74, 'Ép đẩy khí', 'Air out', { bold: true, fill: '#dc2626' }) +
    tx(294, 134, 'Hạt xích sát', 'Grains pack', { bold: true, fill: '#92400e' })
  );

  const figStep3 = figCard(210,
    '<rect x="28" y="42" width="144" height="60" rx="6" fill="#e7d5b8" stroke="#92400e" stroke-width="2"/>' +
    '<line x1="184" y1="42" x2="184" y2="102" stroke="#2563eb" stroke-width="3"/>' +
    '<rect x="28" y="130" width="144" height="44" rx="6" fill="#d6c09e" stroke="#92400e" stroke-width="2"/>' +
    '<line x1="184" y1="130" x2="184" y2="174" stroke="#2563eb" stroke-width="3"/>' +
    tx(294, 74, 'V nhỏ lại', 'V shrinks', { bold: true, fill: '#1d4ed8' }) +
    tx(294, 134, 'D = m : V tăng', 'D = m / V up', { bold: true, fill: '#15803d' })
  );

  const figStep4 = figCard(210,
    '<rect x="24" y="46" width="166" height="132" rx="8" fill="#e7d5b8" stroke="#92400e" stroke-width="2"/>' +
    '<line x1="107" y1="54" x2="107" y2="96" stroke="#dc2626" stroke-width="4"/>' +
    '<polygon points="107,100 99,88 115,88" fill="#dc2626"/>' +
    '<line x1="107" y1="104" x2="64" y2="162" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 5"/>' +
    '<line x1="107" y1="104" x2="150" y2="162" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 5"/>' +
    tx(294, 74, 'Xuống sâu yếu', 'Weaker deep', { bold: true, fill: '#dc2626' }) +
    tx(294, 134, 'Lớp mỏng đều', 'Thin is even', { bold: true, fill: '#15803d' })
  );

  const figRealNum = figCard(208,
    tx(200, 22, 'Hai con số thật có nguồn', 'Two sourced facts', { bold: true, fill: '#0f172a' }) +
    '<rect x="16" y="62" width="368" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    tx(200, 86, 'Mỗi lớp: dưới 20–30 cm', 'Layer: under 20–30 cm', { bold: true, fill: '#1d4ed8' }) +
    '<rect x="16" y="132" width="368" height="58" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    tx(200, 154, 'Thấp đi 10–20% bề dày', 'Drops 10–20% thick', { bold: true, fill: '#92400e' })
  );

  const figLimit = figCard(210,
    '<rect x="24" y="48" width="166" height="50" rx="6" fill="#d6c09e" stroke="#92400e" stroke-width="2"/>' +
    '<rect x="24" y="102" width="166" height="74" rx="6" fill="#f5ead6" stroke="#92400e" stroke-width="2"/>' +
    '<circle cx="72" cy="140" r="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    '<circle cx="132" cy="140" r="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    tx(294, 74, 'Mặt trên cứng', 'Top is firm', { bold: true, fill: '#92400e' }) +
    tx(294, 134, 'Đáy vẫn tơi', 'Base loose', { bold: true, fill: '#dc2626' })
  );

  const figSummary = figCard(220,
    '<rect x="10" y="24" width="118" height="64" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    tx(69, 48, 'Mỏng', 'Thin', { bold: true, fill: '#92400e' }) +
    '<line x1="130" y1="56" x2="139" y2="56" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="141" y="24" width="118" height="64" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    tx(200, 48, 'Ép khí', 'Air out', { bold: true, fill: '#991b1b' }) +
    '<line x1="261" y1="56" x2="270" y2="56" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="272" y="24" width="118" height="64" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    tx(331, 48, 'D tăng', 'D rises', { bold: true, fill: '#166534' }) +
    '<rect x="12" y="122" width="376" height="66" rx="12" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    tx(200, 147, 'D = m : V · Chặt tới đáy', 'D = m / V · Firm to base', { bold: true, fill: '#1e293b' })
  );

  const figC1 = figCard(220,
    '<rect x="18" y="28" width="170" height="164" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(103, 62, 'Ô X: 1 lớp', 'Bed X: 1', { bold: true, fill: '#1e293b' }) +
    tx(103, 134, '50 cm: dễ?', '50 cm: easy?', { fill: '#475569' }) +
    '<rect x="212" y="28" width="170" height="164" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(297, 62, 'Ô Y: 3 lớp', 'Bed Y: 3', { bold: true, fill: '#1e293b' }) +
    tx(297, 134, 'Cao 60 cm', '60 cm tall', { fill: '#475569' })
  );

  const figC2 = figCard(220,
    '<rect x="18" y="28" width="170" height="164" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(103, 62, 'Số lượt cán', 'Pass count', { bold: true, fill: '#1e293b' }) +
    tx(103, 134, '2, 4, 6, 8', '2, 4, 6, 8', { fill: '#475569' }) +
    '<rect x="212" y="28" width="170" height="164" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(297, 62, 'Cách thử?', 'How test?', { bold: true, fill: '#1e293b' }) +
    tx(297, 134, 'Đo D: ?', 'Check D: ?', { fill: '#475569' })
  );

  const figP1 = figCard(210,
    '<rect x="20" y="34" width="166" height="142" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(103, 70, 'm cố định', 'Same mass', { bold: true, fill: '#1e293b' }) +
    tx(103, 130, 'V giảm', 'V down', { fill: '#475569' }) +
    '<line x1="190" y1="105" x2="210" y2="105" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="214" y="34" width="166" height="142" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(297, 94, 'Chuyện nào?', 'Which case?', { bold: true, fill: '#334155' })
  );

  const figP2 = figCard(220,
    '<rect x="20" y="34" width="170" height="152" rx="12" fill="#e7d5b8" stroke="#92400e" stroke-width="2"/>' +
    tx(105, 70, 'Cùng đất', 'Same soil', { bold: true, fill: '#92400e' }) +
    tx(105, 130, 'Thấp xuống', 'Lower now', { fill: '#475569' }) +
    '<rect x="210" y="34" width="170" height="152" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(295, 70, 'D y như cũ?', 'Same D?', { bold: true, fill: '#1e293b' }) +
    tx(295, 130, 'Nhầm đâu?', 'Where off?', { fill: '#475569' })
  );

  const figP3 = figCard(220,
    '<rect x="20" y="106" width="170" height="22" rx="4" fill="#475569"/>' +
    soilDots(20, 132, 170, 56, 4, 2) +
    '<rect x="206" y="34" width="176" height="154" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(294, 70, 'Chưa cán', 'Not rolled', { bold: true, fill: '#1e293b' }) +
    tx(294, 132, 'Sau đó: ?', 'Later: ?', { bold: true, fill: '#334155' })
  );

  const figP4 = figCard(234,
    '<rect x="14" y="18" width="372" height="58" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(200, 40, '1 m² · dày 24 cm · 1\u00a0500', '1 m² · 24 cm · 1\u00a0500 kg/m³', { bold: true, fill: '#1e293b' }) +
    '<rect x="14" y="88" width="372" height="58" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(200, 110, 'Cán còn 20 cm (m giữ)', 'Rolled to 20 cm (same m)', { bold: true, fill: '#1e293b' }) +
    '<rect x="14" y="158" width="372" height="58" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    tx(200, 180, 'D mới: ? kg/m³', 'New D: ? kg/m³', { bold: true, fill: '#334155' })
  );

  const figP5 = figCard(120,
    [0, 1, 2, 3, 4].map((i) => {
      const x = 18 + i * 74;
      return '<rect x="' + x + '" y="30" width="60" height="60" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
        '<text x="' + (x + 30) + '" y="68" text-anchor="middle" font-size="24" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>';
    }).join('')
  );

  const figP6 = figCard(348,
    tx(200, 22, 'Ô nào đạt cả hai mức?', 'Which bed meets both?', { bold: true, fill: '#0f172a' }) +
    '<rect class="trow" data-way="A" data-d="1710" data-pass="4" x="12" y="64" width="376" height="58" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 86, 'A: 1\u00a0710 kg/m³ · 4 lượt', 'A: 1\u00a0710 kg/m³ · 4', { fill: '#1e293b' }) +
    '<rect class="trow" data-way="B" data-d="1790" data-pass="14" x="12" y="132" width="376" height="58" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 154, 'B: 1\u00a0790 kg/m³ · 14 lượt', 'B: 1\u00a0790 kg/m³ · 14', { fill: '#1e293b' }) +
    '<rect class="trow" data-way="C" data-d="1770" data-pass="7" x="12" y="200" width="376" height="58" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 222, 'C: 1\u00a0770 kg/m³ · 7 lượt', 'C: 1\u00a0770 kg/m³ · 7', { fill: '#1e293b' }) +
    '<rect class="trow" data-way="D" data-d="1640" data-pass="9" x="12" y="268" width="376" height="58" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 290, 'D: 1\u00a0640 kg/m³ · 9 lượt', 'D: 1\u00a0640 kg/m³ · 9', { fill: '#1e293b' })
  );

  const figA1 = figCard(220,
    '<rect x="14" y="28" width="168" height="164" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(98, 64, 'Tuần trước', 'Last week', { bold: true, fill: '#1e293b' }) +
    tx(98, 134, 'Đạt độ chặt', 'Passed', { fill: '#475569' }) +
    '<rect x="218" y="28" width="168" height="164" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(302, 64, 'Tuần này', 'This week', { bold: true, fill: '#1e293b' }) +
    tx(302, 134, 'Bụi mù: ?', 'Dusty: ?', { fill: '#475569' })
  );

  const figA2 = figCard(220,
    '<rect x="16" y="28" width="170" height="164" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(101, 64, 'Bật rung', 'Vibrate on', { bold: true, fill: '#1e293b' }) +
    tx(101, 134, 'So sao?', 'How test?', { fill: '#475569' }) +
    '<rect x="214" y="28" width="170" height="164" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(299, 64, 'Tắt rung', 'Vibrate off', { bold: true, fill: '#1e293b' }) +
    tx(299, 134, 'Đo đáy: ?', 'At base: ?', { fill: '#475569' })
  );

  const figA3 = figCard(210,
    '<rect x="20" y="160" width="360" height="22" rx="6" fill="#cbd5e1"/>' +
    '<rect x="52" y="96" width="84" height="44" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' +
    '<circle cx="152" cy="134" r="22" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>' +
    '<circle cx="38" cy="146" r="10" fill="#f8fafc" stroke="#475569" stroke-width="2"/>' +
    '<line x1="216" y1="84" x2="216" y2="160" stroke="#475569" stroke-width="3" stroke-dasharray="6 6"/>' +
    tx(200, 32, 'Banh sau xe lu: ?', 'Ball behind roller: ?', { bold: true, fill: '#334155' })
  );

  KL.registerLesson({
    id: 'p8-road-roller',
    version: 1,
    subject: 'physics',
    grade: 8,
    title: bi(
      'Xe lu: sao đất đổ từng lớp mỏng rồi cán, không đổ dày một lần?',
      'Road rollers: why roll soil in thin layers instead of one thick pile?'
    ),
    summary: bi(
      'Bài mở rộng: sao xe lu phải cán đất từng lớp mỏng mà không đổ dày một lần rồi cán luôn?',
      'Extension: why must road rollers pack soil in thin layers instead of rolling one thick pile?'
    ),
    terms: [
      { vi: 'khối lượng riêng', en: 'density' },
      { vi: 'khối lượng', en: 'mass' },
      { vi: 'thể tích', en: 'volume' },
      { vi: 'lực ép', en: 'pressing force' },
      { vi: 'kg/m³', en: 'kg/m³' }
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Công ty cổ phần tập đoàn Hồng Lạc',
        verified: '2027-01-02',
        title: bi('Các bước làm đường nhựa, có bước lu lèn', 'Steps in building an asphalt road, including rolling (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=gZJpjJ6oWjI'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'National Asphalt Pavement Assoc',
        verified: '2027-01-02',
        title: bi('Xe lu cán mặt đường nhựa ra sao (tiếng Anh)', 'Roller operations'),
        url: 'https://www.youtube.com/watch?v=Pgi3NEVaXTw'
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Đoạn đường gần nhà đang làm. Xe tải đổ đất, máy gạt phẳng một lớp mỏng chừng hai gang tay rồi xe lu chạy cán tới lui. Xong thợ mới đổ thêm lớp mỏng nữa rồi lại cán.',
          'A road near home is being built. Trucks dump soil, a grader spreads a thin layer about two handspans deep and a roller packs it before the next layer is added.'
        ),
        figure: {
          svg: figHook,
          alt: bi('Xe lu thân vàng trống xám cán trên từng lớp đất mỏng xếp chồng, kèm dấu hỏi vì sao không đổ dày một lần.', 'Yellow road roller with grey drum rolling thin stacked soil layers, asking why not dump one thick pile.')
        },
        prompt: bi('Theo con, sao thợ không đổ đất dày một lần cho mau rồi cho xe lu cán luôn?', 'Why do workers not dump one thick pile of soil at once and roll it all together?'),
        options: [
          { text: bi('Vì đổ dày một lần thì máy gạt không đủ sức đẩy đất cho bằng mặt', 'Because a grader cannot push a thick pile flat across the road') },
          { text: bi('Vì lực ép yếu dần khi xuống sâu, lớp mỏng mới chặt tới tận đáy', 'Because pressing force weakens with depth, so thin layers pack to the base') },
          { text: bi('Vì xe lu chỉ chạy được trên đất mỏng, gặp lớp dày sẽ bị tắt máy', 'Because rollers only run on thin soil and stall on a thick layer') }
        ],
        answer: 1,
        reveal: bi(
          'Trống thép nặng của xe lu ép các hạt đất xích sát nhau và đẩy bớt không khí ra. Lực ép mạnh nhất sát trống lăn rồi trải rộng và yếu dần khi xuống sâu, nên chỉ lớp mỏng mới chặt đều tới tận đáy.',
          'The heavy steel drum presses soil grains closer and pushes air out. Pressing force is strongest right under the drum and spreads weaker with depth, so only a thin layer packs tightly to its base.'
        )
      },
      explore: {
        intro: bi(
          'Hai trò chơi dưới đây dùng tình huống giả sử trên màn hình. Con đoán đáp án trước rồi mới xem hình kết quả; mỗi câu chỉ tính lần đoán đầu tiên.',
          'Both games below use made-up on-screen cases. Guess first to see the result diagram; only your first try counts.'
        ),
        widget: 'p8-road-roller/lab',
        tasks: [
          {
            id: 'p8xl-t1', auto: true,
            text: bi('Trò “Cán xong, đất chặt ít hơn hay nhiều hơn?”: đoán đúng ngay lần đầu ở 4 câu.', 'Game “After rolling, is the soil packed less or more?”: get 4 cases right on the first try.')
          },
          {
            id: 'p8xl-t2', auto: true,
            text: bi('Trò “Việc này làm lớp đất ra sao?”: đoán đúng ngay lần đầu ở 4 câu.', 'Game “What does this do to the soil layer?”: get 4 cases right on the first try.')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: bi('Đất mới đổ thì tơi: giữa các hạt đất có nhiều khoảng trống chứa không khí.', 'Freshly dumped soil is loose, with many air-filled spaces between the grains.'),
                svg: figStep1,
                alt: bi('Lớp đất nâu nhạt gồm các chấm hạt đất nâu cách xa nhau với nhiều khoảng trắng chứa không khí.', 'Light-brown soil layer showing spaced brown grains with white air gaps between them.')
              },
              {
                text: bi('Trống thép xe lu nặng, ép các hạt xích sát nhau và đẩy bớt khí ra ngoài.', 'The heavy steel drum presses grains closer together and forces air out.'),
                svg: figStep2,
                alt: bi('Xe lu vàng trống xám có mũi tên đỏ hướng xuống ép các hạt đất nâu xích sát nhau.', 'Yellow roller with red downward pressing arrow packing brown soil grains closer.')
              },
              {
                text: bi('Thể tích V nhỏ lại mà khối lượng m gần như giữ nguyên (khí rất nhẹ), nên D tăng.', 'Volume V shrinks while mass m stays almost unchanged (air is tiny), so D rises.'),
                svg: figStep3,
                alt: bi('So sánh lớp đất dày trước khi cán và thấp hơn sau khi cán với vạch đo xanh dương: V nhỏ lại, D tăng.', 'Before-and-after soil thickness with blue gauge bars showing smaller V and larger D.')
              },
              {
                text: bi('Lực ép càng xuống sâu càng trải rộng và yếu dần; lớp mỏng thì lực ép tới tận đáy.', 'Pressing force spreads wider and weakens with depth; a thin layer gets packed to its base.'),
                svg: figStep4,
                alt: bi('Mũi tên đỏ lớn gần mặt đất rồi toả nét đứt yếu dần xuống đáy lớp đất.', 'Strong red arrow near the top spreading into dashed weaker lines deeper in the soil.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: bi('**Đất thấp xuống là vì bị mất bớt đất?** Không. Hạt đất còn đủ, chỉ có không khí rất nhẹ bị đẩy ra ngoài.', '**Does the layer drop because soil is lost?** No. The soil grains remain; only very light air is pushed out.')
          },
          {
            type: 'check',
            question: {
              id: 'p8xl-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: bi(
                'Giả sử hai ô đất cao 60 cm, cùng xe lu. Ô X cán một lần, ô Y cán ba lớp. Ở sâu 50 cm, cọc sắt vô ô X dễ hơn. Vì sao?',
                'Suppose two 60 cm beds use the same soil and roller. Bed X is rolled in one layer, bed Y in three. At 50 cm deep, a rod enters X much easier. Why?'
              ),
              figure: {
                svg: figC1,
                alt: bi('So sánh ô X đổ 1 lớp với ô Y đổ 3 lớp cùng cao 60 cm, hỏi vì sao ở sâu 50 cm ô X dễ đóng cọc.', 'Comparison of 1-layer bed X and 3-layer bed Y both 60 cm tall, asking why 50 cm is softer in X.')
              },
              options: [
                {
                  text: bi('Ô X được đổ ít đất hơn hẳn ô Y, tuy nhìn bên ngoài cả hai ô đều cao 60 cm', 'Bed X started with far less soil than bed Y even though both are 60 cm tall'),
                  feedback: bi('Hai ô chỉ khác nhau ở điều gì?', 'What is the only thing that differs between the two beds?')
                },
                {
                  text: bi('Ở sâu 50 cm của ô X, lực ép đã trải rộng và yếu nên hạt đất còn cách xa nhau', 'At 50 cm deep in bed X, pressing force spread weak so grains stayed far apart'),
                  correct: true,
                  feedback: bi('Xuống tới 50 cm thì lực ép còn yếu, nên phần đáy ô X vẫn tơi.', 'By 50 cm down the push is weak, so the base of bed X stays loose.')
                },
                {
                  text: bi('Đất nằm sâu 50 cm trong ô X mềm ra vì không được nắng chiếu tới cho khô', 'Soil 50 cm down in bed X softens because no sunlight reaches it to dry it'),
                  feedback: bi('Ở cùng độ sâu đó, ô Y có nắng không?', 'At the same depth, does bed Y get any sun?')
                },
                {
                  text: bi('Cọc sắt càng xuống sâu thì càng nặng thêm nên tự trượt vô đất dễ hơn', 'The iron rod grows heavier as it goes deeper so it slides into soil easier'),
                  feedback: bi('Cọc ở ô Y cũng y vậy, sao lại khó vô?', 'The rod in bed Y is the same, so why does it go in harder?')
                }
              ],
              explain: bi('Ô X đổ một lần dày 60 cm nên ở sâu 50 cm lực ép của xe lu đã trải rộng và yếu, hạt đất còn rời rạc. Ô Y cán từng lớp mỏng nên chặt tới đáy.', 'Bed X was rolled in one 60 cm layer, so pressing force spread weak by 50 cm and left grains loose; bed Y rolled thin layers tightly to the base.')
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: bi('Thực tế mỗi lớp đất sau khi cán thường chỉ dày không quá 20 tới 30 cm.', 'In practice, each rolled soil layer is usually no thicker than 20 to 30 cm.'),
                svg: figRealNum,
                alt: bi('Hai khung số thật: mỗi lớp sau khi cán dày không quá 20 đến 30 cm; cán xong thấp đi 10 đến 20 phần trăm.', 'Two sourced-data cards: each rolled layer is at most 20 to 30 cm thick and drops 10 to 20 percent.')
              },
              {
                text: bi('Cán xong, lớp đất thường thấp đi chừng 10 tới 20 phần trăm bề dày nhờ đẩy bớt khí.', 'After rolling, a soil layer typically drops 10 to 20 percent in thickness as air escapes.'),
                svg: figLimit,
                alt: bi('Mặt trên lớp đất đã chặt màu nâu đậm nhưng phần đáy dưới vẫn tơi có khoảng trắng chứa khí.', 'Firm dark-brown upper layer over a loose bottom section still holding white air pockets.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: bi('**Mặt đất cứng rồi thì bên dưới cũng chặt?** Không. Lực ép yếu dần khi xuống sâu, phải đo ở đáy lớp mới biết.', '**If the top is hard, is the bottom tight too?** No. Pressing force fades with depth; you must measure at the layer base.')
          },
          {
            type: 'check',
            question: {
              id: 'p8xl-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: bi(
                'Giả sử muốn biết riêng SỐ LƯỢT CÁN có làm đất chặt hơn không. Cách thử nào chắc chắn nhất?',
                'Suppose you want to test whether the NUMBER OF PASSES alone packs soil tighter. Which test is most reliable?'
              ),
              figure: {
                svg: figC2,
                alt: bi('Khung số lượt cán 2, 4, 6, 8 và khung hỏi cách thử đo khối lượng riêng.', 'Cards showing 2, 4, 6, 8 roller passes and asking how to test density fairly.')
              },
              options: [
                {
                  text: bi('Cùng đất, bề dày, xe lu; chỉ đổi 2, 4, 6, 8 lượt, mỗi mức 3 ô rồi đo D', 'Same soil, thickness and roller; vary only 2, 4, 6, 8 passes, 3 beds each, measure D'),
                  correct: true,
                  feedback: bi('Giữ nguyên đất, bề dày, xe lu và lặp 3 ô mỗi mức giúp thấy riêng tác dụng của số lượt cán.', 'Keeping soil, depth and roller constant with 3 beds per level isolates the effect of pass count.')
                },
                {
                  text: bi('Đổi cùng lúc cả số lượt cán lẫn bề dày mỗi lớp đất để thử một lần cho mau xong', 'Change both pass count and layer thickness together so the trial finishes faster'),
                  feedback: bi('Nếu đất chặt hơn thì là nhờ số lượt hay nhờ bề dày?', 'If the soil packs tighter, is it the passes or the thickness?')
                },
                {
                  text: bi('Cán mỗi ô bằng một loại xe lu nặng nhẹ khác nhau ở số lượt khác nhau rồi so sánh', 'Roll each bed with a different roller weight and pass count, then compare the results'),
                  feedback: bi('Mấy thứ đang đổi cùng lúc giữa các ô?', 'How many things are changing at once between the beds?')
                },
                {
                  text: bi('Cán xong thì đứng nhìn mặt ô đất nào láng mịn hơn rồi kết luận ô đó chặt hơn', 'Look at which soil surface looks smoother after rolling and decide that bed is tighter'),
                  feedback: bi('Nhìn mặt trên có biết bên dưới chặt chưa?', 'Does the top tell you how tight it is underneath?')
                }
              ],
              explain: bi('Muốn thử riêng số lượt cán phải giữ nguyên loại đất, bề dày và xe lu, chỉ đổi 2, 4, 6, 8 lượt, lặp 3 ô mỗi mức rồi đo khối lượng riêng.', 'To isolate pass count, hold soil, thickness and roller steady, vary only 2, 4, 6, 8 passes across 3 beds each and measure density.')
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: bi(
              'Bác tài xe lu không thấy chỗ sát xe: luôn đứng ngoài rào. Thấy người bị xe đè: la to kêu người lớn, gọi 114, 115 hoặc 113.',
              'Roller drivers cannot see right beside the machine: stay outside the barrier. If someone is pinned, shout for adults and call 114, 115 or 113.'
            )
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: bi('Sơ đồ tổng kết: đổ lớp mỏng, xe lu ép khí ra làm V nhỏ lại, D = m chia V tăng và chặt đều tới đáy.', 'Summary diagram: thin layer, pressing air out shrinks V, D = m / V rises evenly to the base.')
        },
        keyPoints: [
          {
            text: bi('Đất mới đổ còn tơi, nhiều khoảng khí giữa các hạt.', 'Fresh soil is loose with many air gaps between grains.'),
            svg: figStep1,
            alt: bi('Lớp đất tơi nhiều khoảng trắng giữa các chấm hạt đất nâu.', 'Loose soil layer with white air spaces between brown grains.')
          },
          {
            text: bi('Xe lu ép đẩy khí ra: V giảm, m giữ, D tăng.', 'Rolling pushes air out: V drops, m stays, D rises.'),
            svg: figStep3,
            alt: bi('Lớp đất thấp xuống sau khi cán với vạch đo xanh dương: V nhỏ, D tăng.', 'Thinner rolled soil layer with blue gauge showing V smaller and D higher.')
          },
          {
            text: bi('Lực ép yếu dần khi xuống sâu nên phải cán lớp mỏng.', 'Pressing force fades with depth, so thin layers are rolled.'),
            svg: figStep4,
            alt: bi('Mũi tên đỏ lực ép trải rộng và yếu dần xuống sâu trong đất.', 'Red pressing arrow spreading weaker deeper into the soil.')
          },
          {
            text: bi('Mỗi lớp cán thường dày không quá 20–30 cm, cán xong thấp đi 10–20%.', 'Each rolled layer is at most 20–30 cm thick and drops 10–20%.'),
            svg: figRealNum,
            alt: bi('Khung số thật 20 đến 30 cm và thấp đi 10 đến 20 phần trăm.', 'Sourced numbers card showing 20 to 30 cm and 10 to 20 percent drop.')
          }
        ],
        links: [
          {
            lesson: 'p8-density',
            note: bi('Cán đất làm giảm thể tích V trong khi khối lượng m giữ nguyên, nên khối lượng riêng D = m : V tăng lên.', 'Rolling shrinks volume V while mass m stays unchanged, raising density D = m / V.')
          },
          {
            lesson: 'p8-pressure',
            note: bi('Trống thép nặng tạo lực ép mạnh lên mặt đất ngay dưới nó, còn xuống sâu lực ép trải rộng nên yếu dần.', 'The heavy steel drum presses hard right beneath it, while deeper down the force spreads and weakens.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8xl-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: bi(
              'Nối với bài Khối lượng riêng: khối lượng m giữ nguyên mà thể tích V nhỏ lại thì D lớn lên. Chuyện nào cũng cùng cách đó?',
              'Link to Density: mass m stays the same while volume V shrinks, so D rises. Which event works the same way?'
            ),
            figure: {
              svg: figP1,
              alt: bi('Khung m giữ nguyên, V nhỏ thì D lên nối sang khung hỏi chuyện nào cùng cách.', 'Box showing same m, smaller V, higher D linked to a box asking which case matches.')
            },
            options: [
              {
                text: bi('Cắt đôi cục phô mai, mỗi nửa nhẹ đi một nửa so với cục ban đầu', 'Cutting a solid block of cheese in half so each half weighs half as much'),
                feedback: bi('Mỗi nửa còn giữ nguyên khối lượng lúc đầu không?', 'Does each half keep the starting mass?')
              },
              {
                text: bi('Rót thêm nước lọc vô ly nước chanh đang có sẵn cho đầy miệng ly', 'Pouring extra plain water into a glass of lemonade until it fills the cup'),
                feedback: bi('Trong ly có còn đúng lượng chất như lúc đầu không?', 'Does the glass still hold the same amount of stuff as before?')
              },
              {
                text: bi('Bóp miếng ruột bánh mì xốp thành viên nhỏ chắc lại trong lòng bàn tay', 'Squeezing a piece of fluffy bread crumb into a small tight ball in your hand'),
                correct: true,
                feedback: bi('Ruột bánh mì vẫn từng ấy khối lượng, khí bị ép ra nên thể tích nhỏ lại và D tăng lên.', 'The bread keeps its mass while air is squeezed out, shrinking volume and raising D.')
              },
              {
                text: bi('Bỏ thêm vài cuốn sách dày vô cặp đi học, làm chiếc cặp nặng hơn hẳn', 'Adding several thick books into a school bag to make the bag much heavier'),
                feedback: bi('Khối lượng của chiếc cặp có giữ nguyên không?', 'Does the mass of the bag stay the same?')
              }
            ],
            explain: bi('Bóp ruột bánh mì xốp đẩy không khí ra ngoài làm thể tích V nhỏ lại trong khi khối lượng m giữ nguyên, nên khối lượng riêng D tăng lên.', 'Squeezing fluffy bread pushes air out, cutting V while m stays constant, so density D rises.')
          },
          {
            id: 'p8xl-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi(
              'Giả sử bạn Khang nói: “Trong ô đất vẫn bấy nhiêu đất, nên cán xong khối lượng riêng vẫn y như cũ.” Bạn Khang nhầm ở đâu?',
              'Suppose Khang says: “The bed still holds the same soil, so after rolling its density stays identical.” Where is Khang wrong?'
            ),
            figure: {
              svg: figP2,
              alt: bi('Khung cùng đất nhưng thấp xuống nối sang khung hỏi D có y như cũ không và nhầm ở đâu.', 'Card showing same soil now lower next to a card asking whether D stays identical.')
            },
            options: [
              {
                text: bi('Xe lu chạy qua làm lớp đất nặng thêm nhiều ki-lô-gam so với lúc mới đổ', 'Rolling adds many extra kilograms of mass to the soil compared with when dumped'),
                feedback: bi('Xe lu có đổ thêm đất vô ô không?', 'Does the roller add any soil to the bed?')
              },
              {
                text: bi('Cán xong lớp đất mất bớt một phần hạt đất nên khối lượng riêng giảm xuống', 'Rolling loses part of the soil grains so the density goes down instead'),
                feedback: bi('Hạt đất rời khỏi ô, hay chỉ nằm sát nhau hơn?', 'Did the grains leave the bed, or just move closer?')
              },
              {
                text: bi('Đất không có thể tích cố định nên không tính được khối lượng riêng bằng D = m : V', 'Soil has no fixed volume so you cannot work out density with D = m / V'),
                feedback: bi('Ô đất vẫn có dài, rộng và cao, vậy tính thể tích được không?', 'The bed still has a length, width and height, so can you find its volume?')
              },
              {
                text: bi('Đất không mất đi nhưng bị nén thấp xuống nên thể tích giảm, làm D tăng lên', 'No soil is lost, yet compaction shrinks the volume so the density D goes up'),
                correct: true,
                feedback: bi('Đất không đổi khối lượng nhưng thấp xuống làm V giảm, nên tỉ số D = m : V tăng lên.', 'Mass stays unchanged while the thinner layer has smaller V, so D = m / V rises.')
              }
            ],
            explain: bi('Khối lượng đất gần như giữ nguyên nhưng thể tích V nhỏ lại sau khi đẩy khí ra, nên khối lượng riêng D = m : V lớn lên.', 'Soil mass stays nearly fixed while volume V shrinks as air escapes, so density D = m / V increases.')
          },
          {
            id: 'p8xl-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi(
              'Giả sử đội thợ bỏ hẳn khâu cán đất, trải nhựa thẳng lên lớp đất còn tơi rồi cho xe tải chạy qua lại. Vài tháng sau dễ xảy ra chuyện gì?',
              'Suppose workers skip rolling, pave asphalt straight over loose soil and let trucks drive across. What is likely after a few months?'
            ),
            figure: {
              svg: figP3,
              alt: bi('Lớp nhựa xám đậm nằm trên lớp đất tơi chưa cán, kèm khung hỏi vài tháng sau ra sao.', 'Dark-grey asphalt over unrolled loose soil with a box asking what happens after months.')
            },
            options: [
              {
                text: bi('Mặt đường tự phồng cao đều lên vì không khí dưới đất đẩy lớp nhựa lên', 'The road surface swells evenly upward as air below pushes the asphalt up'),
                feedback: bi('Xe tải nặng đè lên thì đất bên dưới phồng lên hay xẹp xuống?', 'Under a heavy truck, would the soil swell or sink?')
              },
              {
                text: bi('Bánh xe ép đất chặt lại ngay lối chạy, chỗ đó lún thành rãnh, nứt nhựa', 'Truck tyres pack the soil along their tracks, which sink into ruts and crack the top'),
                correct: true,
                feedback: bi('Đất nền chưa cán sẽ bị bánh xe tải ép xẹp dần đúng vệt bánh, gây lún rãnh và nứt nhựa.', 'Unrolled soil compacts unevenly right under truck tyres, forming sunken ruts and cracks.')
              },
              {
                text: bi('Đất tơi êm như nệm nên lớp nhựa bên trên bền và phẳng hơn đường đã cán kĩ', 'Loose soil cushions like a mattress, so the asphalt stays flatter and lasts longer than usual'),
                feedback: bi('Nệm êm thì người nằm có bị lún xuống không?', 'On a soft mattress, do you sink in?')
              },
              {
                text: bi('Cả con đường giữ phẳng y nguyên vì lớp nhựa mỏng đã đỡ hết sức nặng xe tải', 'The whole road stays perfectly flat because the thin asphalt supports every truck alone'),
                feedback: bi('Lớp nhựa mỏng đang tựa lên cái gì?', 'What is the thin asphalt layer resting on?')
              }
            ],
            explain: bi('Khi bỏ khâu cán, đất nền còn tơi sẽ bị bánh xe tải nặng ép chặt dần ngay theo vệt bánh, khiến chỗ đó lún thành rãnh và làm nứt mặt đường.', 'Skipping compaction leaves loose soil that heavy truck wheels gradually press down along wheel tracks, causing sunken ruts and cracked pavement.')
          },
          {
            id: 'p8xl-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: bi(
              'Giả sử ô đất rộng 1 m², đất tơi dày 24 cm, khối lượng riêng 1\u00a0500 kg/m³. Cán xong còn dày 20 cm, không mất đất. Khối lượng riêng mới là bao nhiêu kg/m³?',
              'Suppose a 1 m² soil bed is 24 cm thick at 1\u00a0500 kg/m³. After rolling it is 20 cm thick with no soil lost. What is the new density in kg/m³?'
            ),
            figure: {
              svg: figP4,
              alt: bi('Ba khung số: 1 mét vuông dày 24 cm khối lượng riêng 1 500 kg/m³; cán còn 20 cm giữ nguyên m; hỏi D mới.', 'Three boxes: 1 m² by 24 cm at 1 500 kg/m³; rolled to 20 cm same mass; asking new density.')
            },
            answer: 1800,
            tolerance: 0,
            unit: bi('kg/m³', 'kg/m³'),
            commonErrors: [
              { value: 1500, feedback: bi('Đất đã thấp xuống rồi, thể tích còn như cũ không?', 'The soil is lower now, so is its volume still the same?') },
              { value: 1250, feedback: bi('Đất bị ép chặt thì khối lượng riêng phải lớn lên hay nhỏ đi?', 'When soil is packed tighter, should its density go up or down?') },
              { value: 360, feedback: bi('Con số này là khối lượng đất hay khối lượng riêng?', 'Is this number the mass of the soil or its density?') }
            ],
            hint: bi('Ô đất nặng bao nhiêu lúc chưa cán? Cán xong, khối đất ấy chiếm bao nhiêu mét khối?', 'What is the mass of the soil before rolling? After rolling, how many cubic metres does it fill?'),
            wrongFeedback: bi('Chưa khớp rồi. Con thử hỏi: cán xong, đại lượng nào giữ nguyên, đại lượng nào đổi?', 'Not quite. Ask yourself: after rolling, which quantity stays the same and which one changes?'),
            explain: bi('Thể tích đầu V₁ = 1 × 0,24 = 0,24 m³ nên khối lượng đất m = 1\u00a0500 × 0,24 = 360 kg. Thể tích mới V₂ = 1 × 0,20 = 0,2 m³, nên D mới = 360 : 0,2 = 1\u00a0800 kg/m³.', 'Initial volume V₁ = 1 × 0.24 = 0.24 m³, so mass m = 1\u00a0500 × 0.24 = 360 kg. New volume V₂ = 1 × 0.20 = 0.2 m³, so new D = 360 / 0.2 = 1\u00a0800 kg/m³.')
          },
          {
            id: 'p8xl-p5',
            type: 'order',
            kind: 'explain',
            prompt: bi(
              'Sắp xếp đúng thứ tự năm chặng làm một lớp nền đất trên công trường.',
              'Put the five stages of building one soil road layer in the right order.'
            ),
            figure: {
              svg: figP5,
              alt: bi('Năm ô trống đánh số 1, 2, 3, 4, 5 để xếp thứ tự năm chặng.', 'Five empty numbered boxes 1, 2, 3, 4, 5 for ordering the five stages.')
            },
            items: [
              { id: 's1', text: bi('Xe tải đổ đống đất tơi xuống đoạn đường đang làm', 'Trucks dump loose soil onto the road section being built') },
              { id: 's2', text: bi('Máy gạt trải đất ra thành một lớp mỏng đều nhau', 'A grader spreads the soil out into one even thin layer') },
              { id: 's3', text: bi('Xe lu chạy cán nhiều lượt để các hạt đất xích sát lại', 'A road roller makes passes to press the soil grains closer') },
              { id: 's4', text: bi('Thợ đo kiểm tra thấy lớp đất đã đạt đủ độ chặt cần thiết', 'Workers measure to confirm the layer has reached the needed density') },
              { id: 's5', text: bi('Đổ tiếp lớp đất kế tiếp lên bên trên lớp vừa đạt', 'Dump the next soil layer on top of the approved layer') }
            ],
            wrongFeedback: bi('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: bi('Quy trình đi từ đổ đất tơi → gạt phẳng thành lớp mỏng → xe lu cán chặt → đo kiểm tra đạt → đổ tiếp lớp kế bên trên.', 'The workflow goes from dumping loose soil → grading a thin layer → rolling tight → measuring approval → adding the next layer on top.')
          },
          {
            id: 'p8xl-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử bốn ô đất có khối lượng riêng 1\u00a0640–1\u00a0790 kg/m³ và 4–14 lượt cán. Đội cần đáy lớp ít nhất 1\u00a0750 kg/m³ và nhiều nhất 8 lượt: chọn ô nào?',
              'Suppose four test beds range 1\u00a0640 to 1\u00a0790 kg/m³ and 4 to 14 passes. The crew needs at least 1\u00a0750 kg/m³ at the base and at most 8 passes: which bed?'
            ),
            figure: {
              svg: figP6,
              alt: bi('Bảng bốn ô đất: A 1 710 kg/m³ và 4 lượt; B 1 790 và 14 lượt; C 1 770 và 7 lượt; D 1 640 và 9 lượt.', 'Table of four beds: A 1 710 and 4 passes; B 1 790 and 14 passes; C 1 770 and 7 passes; D 1 640 and 9 passes.')
            },
            options: [
              {
                text: bi('Ô A vì tốn ít lượt cán nhất trong cả bốn ô thử', 'Bed A because it uses the fewest roller passes of all four beds'),
                feedback: bi('Ô A cán nhanh nhưng khối lượng riêng 1\u00a0710 kg/m³ vẫn thấp hơn mức 1\u00a0750 kg/m³.', 'Bed A takes few passes, yet 1\u00a0710 kg/m³ is still below the 1\u00a0750 kg/m³ target.')
              },
              {
                text: bi('Ô B vì có khối lượng riêng ở đáy lớp cao nhất trong bảng', 'Bed B because it achieves the highest base density in the table'),
                feedback: bi('Ô B chặt nhất nhưng cần tới 14 lượt cán, vượt quá giới hạn 8 lượt.', 'Bed B is densest, yet 14 passes goes far past the 8-pass limit.')
              },
              {
                text: bi('Ô C vì đạt 1\u00a0770 kg/m³ với chỉ 7 lượt cán, khớp cả hai mức', 'Bed C at 1\u00a0770 kg/m³ in 7 passes, meeting both target limits'),
                correct: true,
                feedback: bi('Đáy lớp 1\u00a0770 kg/m³ là đủ chặt và 7 lượt là chưa quá 8: đạt cả hai mức.', 'A base of 1\u00a0770 kg/m³ is dense enough and 7 passes is within 8: both are met.')
              },
              {
                text: bi('Ô D vì số lượt cán chỉ nhỉnh hơn giới hạn đặt ra đúng một lượt', 'Bed D because its pass count is only one pass over the set cap'),
                feedback: bi('Ô D vừa vượt 8 lượt cán vừa chỉ đạt 1\u00a0640 kg/m³, trượt cả hai điều kiện.', 'Bed D exceeds 8 passes and reaches only 1\u00a0640 kg/m³, failing both limits.')
              }
            ],
            explain: bi('So cả hai mức: A chưa đủ 1\u00a0750 kg/m³, B quá 8 lượt (14 lượt), D trượt cả hai; chỉ ô C (1\u00a0770 kg/m³ và 7 lượt) đạt yêu cầu.', 'Checking both caps: A falls short of 1\u00a0750 kg/m³, B takes too many passes (14), D fails both; only C (1\u00a0770 kg/m³ and 7 passes) fits.')
          }
        ]
      },
      apply: {
        intro: bi(
          'Vận dụng hiểu biết về lực ép, khối lượng riêng và an toàn vào ba tình huống giả sử ngoài công trường.',
          'Apply what you learned about pressing force, density and safety to three made-up road-work cases.'
        ),
        questions: [
          {
            id: 'p8xl-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử cùng xe lu, cùng đất, dày 20 cm, cán 8 lượt. Tuần trước đạt; tuần này nắng gắt, đất bụi mù, bóp không dính và chưa đủ chặt. Nghi gì và kiểm sao?',
              'Suppose the same roller, soil, 20 cm depth and 8 passes worked last week, but after hot sun this week soil is dusty, crumbly and loose. What to suspect and test?'
            ),
            figure: {
              svg: figA1,
              alt: bi('So sánh tuần trước đạt độ chặt với tuần này đất bụi mù kèm dấu hỏi.', 'Comparison of last week passing versus this week dusty soil with a question mark.')
            },
            options: [
              {
                text: bi('Nghi đất khô quá; chia hai ô giống nhau, rưới chút nước một ô, cán 8 lượt rồi đo D', 'Suspect soil is too dry; split two equal beds, sprinkle water on one, roll 8 passes, check D'),
                correct: true,
                feedback: bi('So hai ô giống nhau chỉ khác phần rưới ẩm giúp kiểm chứng đúng vai trò của độ ẩm đất.', 'Comparing two matching beds with only one lightly watered isolates the effect of dryness.')
              },
              {
                text: bi('Nghi trống thép bị mòn sau một tuần chạy; thay trống mới rồi cán lại một ô và đo D', 'Suspect the steel drum wore thin over one week; fit a new drum, roll one bed and measure D'),
                feedback: bi('Thép có mòn nhiều chỉ trong một tuần không? Trong đề có gì khác tuần trước?', 'Does steel wear much in one week? What in the question differs from last week?')
              },
              {
                text: bi('Nghi tuần này xe chạy chậm hơn; cho xe chạy thật nhanh 8 lượt rồi nhìn mặt đất', 'Suspect the roller drove too slowly this week; drive much faster for 8 passes and look at the top'),
                feedback: bi('Đề có nói xe đổi tốc độ không? Nhìn mặt đất có biết đáy chặt chưa?', 'Does the question say the speed changed? Can the top show how tight the base is?')
              },
              {
                text: bi('Nghi dụng cụ đo bị sai vì trời nóng; để nó vô bóng râm một giờ rồi đo lại ô cũ', 'Suspect the gauge drifted in the heat; leave it in shade for an hour and measure the same bed again'),
                feedback: bi('Dụng cụ đo sai thì có làm đất đổi khác khi con cầm lên không?', 'Could a faulty gauge change how the soil feels in your hand?')
              }
            ],
            explain: bi('Đất bay bụi và không dính cho thấy đất quá khô làm hạt khó trượt vô sát nhau; chia hai ô giống nhau, rưới chút nước một ô rồi cán 8 lượt và đo D để đối chứng.', 'Dusty crumbly soil suggests excessive dryness stops grains sliding together; comparing one lightly watered bed against a dry control after 8 passes tests this fairly.')
          },
          {
            id: 'p8xl-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử muốn biết xe lu có bật rung nén đất chặt hơn khi tắt rung hay không. So sánh cách nào công bằng nhất?',
              'Suppose you want to know whether turning vibration on packs soil tighter than vibration off. Which comparison is fairest?'
            ),
            figure: {
              svg: figA2,
              alt: bi('Hai khung bật rung và tắt rung đặt cạnh nhau, hỏi cách so sánh và đo ở đáy lớp.', 'Two cards for vibration on and vibration off asking how to compare fairly at the base.')
            },
            options: [
              {
                text: bi('Bật rung cán 8 lượt trên lớp mỏng 15 cm, tắt rung cán 4 lượt trên lớp dày 30 cm rồi so sánh', 'Roll 8 vibrating passes on a 15 cm layer versus 4 non-vibrating passes on 30 cm, then compare'),
                feedback: bi('Hai bên khác nhau mấy thứ ngoài chuyện rung?', 'Besides vibration, how many things differ?')
              },
              {
                text: bi('Dùng xe lu lớn bật rung trên đất cát và xe lu nhỏ tắt rung trên đất sét rồi đo bề mặt', 'Use a large vibrating roller on sand and a small non-vibrating roller on clay, checking the top'),
                feedback: bi('Xe khác, đất khác thì biết nhờ cái nào?', 'With different rollers and soils, which one made the difference?')
              },
              {
                text: bi('Bật rung cán 1 ô đất rồi nhìn thấy mặt đất phẳng thì kết luận ngay bật rung luôn chặt hơn', 'Roll 1 bed with vibration on, see a flat surface and conclude vibration always packs tighter'),
                feedback: bi('Không có ô tắt rung thì lấy gì mà so?', 'Without a bed rolled with vibration off, what would you compare?')
              },
              {
                text: bi('Cùng một xe lu bật và tắt rung; cùng đất, bề dày, số lượt; mỗi kiểu 3 ô rồi đo D ở đáy lớp', 'Same roller with vibration on and off; same soil, depth, passes; 3 beds each, check D at base'),
                correct: true,
                feedback: bi('Giữ nguyên chiếc xe, đất, bề dày, số lượt và lặp 3 ô mỗi kiểu rồi đo đáy lớp cho phép so công bằng.', 'Holding roller, soil, thickness and passes constant across 3 beds each isolates vibration fairly.')
              }
            ],
            explain: bi('So sánh công bằng cần dùng cùng một chiếc xe khi bật và tắt rung, giữ nguyên đất, bề dày, số lượt, lặp 3 ô mỗi kiểu rồi đo D ở đáy lớp.', 'A fair test uses the same roller with vibration on versus off, identical soil, thickness and passes across 3 beds each, measuring D at the base.')
          },
          {
            id: 'p8xl-a3',
            type: 'open',
            kind: 'explain',
            prompt: bi(
              'Em nhỏ đá banh lăn vô phía sau chiếc xe lu đang đậu ở đoạn đường làm dở, định chui qua dây rào để lượm. Con sẽ nói gì và làm gì?',
              'A younger child kicks a ball behind a parked road roller at a road-work zone and starts ducking under the barrier to grab it. What will you say and do?'
            ),
            figure: {
              svg: figA3,
              alt: bi('Quả banh nằm phía sau xe lu bên trong vạch dây rào nét đứt, kèm dấu hỏi cách xử lí.', 'Ball behind a road roller inside a dashed barrier line with a question mark.')
            },
            points: [
              bi('Kêu em đứng lại ngay, không chui qua dây rào vào chỗ làm đường.', 'Tell the child to stop right away and not duck under the barrier.'),
              bi('Giải thích bác tài ngồi trên cao không thấy được chỗ sát sau xe.', 'Explain the driver sits high up and cannot see right behind the roller.'),
              bi('Rủ em đứng ngoài rào, đi kêu người lớn nhờ chú thợ lấy banh giùm.', 'Stay outside the barrier and ask an adult to have a worker fetch the ball.')
            ],
            model: bi(
              'Đứng lại ngay nha em, đừng chui qua dây rào! Bác tài xe lu ngồi trên cao không thấy chỗ sát sau xe đâu, lỡ xe lùi bất ngờ thì rất nguy hiểm. Mình đứng ngoài rào, đi kêu người lớn nhờ chú thợ lấy giùm trái banh.', 'Stop right there, do not duck under the barrier! The driver sits up high and cannot see right behind the roller, and it could back up suddenly. Let us stay outside and ask an adult to have a worker fetch the ball.'
            ),
            explain: bi('Xe lu có điểm mù lớn ở sát thân và phía sau; cần chặn em lại ngoài rào và kêu người lớn nhờ thợ lấy banh giúp.', 'Road rollers have large blind spots close around and behind them; keep the child outside the barrier and ask an adult to have a worker retrieve the ball.')
          }
        ],
        mission: bi(
          'Nhiệm vụ ở nhà (không ra chỗ làm đường): lấy hai li nhựa trong giống nhau và một chén đất chậu hay cát sạch. Li A: đổ đất tới vạch một lần, lấy đáy chai nhỏ ấn 15 cái. Li B: đổ ba lớp, mỗi lớp ấn 5 cái, châm thêm đất tới đúng vạch. Đếm số muỗng đất mỗi li chứa được khi đất vừa tới vạch. Làm 3 lần, ghi bảng; viết 2 câu: li nào chứa nhiều đất hơn, và vì sao. Xong thì rửa tay.',
          'Home task (stay away from road works): take two identical clear plastic cups and a bowl of potting soil or clean sand. Cup A: fill to a line at once and press 15 times with a small bottle base. Cup B: add three layers, pressing 5 times each, topping up to the same line. Count how many spoons each cup holds at the line. Repeat 3 times in a table; write 2 sentences on which cup holds more soil and why. Wash hands afterwards.'
        )
      },
      review: {
        cards: [
          {
            id: 'p8xl-r1',
            front: bi('Vì sao xe lu cán đất lại làm khối lượng riêng của lớp đất tăng lên?', 'Why does rolling soil increase its density?'),
            back: bi('Trống thép ép đẩy bớt không khí ra làm thể tích V nhỏ lại trong khi khối lượng m giữ nguyên, nên D = m : V lớn lên.', 'The heavy drum pushes air out so volume V shrinks while mass m stays unchanged, making D = m / V larger.')
          },
          {
            id: 'p8xl-r2',
            front: bi('Vì sao thợ làm đường phải đổ và cán đất từng lớp mỏng mà không đổ dày một lần?', 'Why must road crews spread and roll soil in thin layers instead of one thick pile?'),
            back: bi('Lực ép của xe lu mạnh nhất sát trống lăn rồi trải rộng và yếu dần khi xuống sâu; lớp mỏng mới chặt đều tới tận đáy.', 'Pressing force is strongest right under the drum and spreads weaker with depth, so only thin layers pack tightly to the base.')
          },
          {
            id: 'p8xl-r3',
            front: bi('Mỗi lớp đất sau khi cán thường dày bao nhiêu và thấp đi chừng nào?', 'How thick is each rolled soil layer usually, and how much does it drop?'),
            back: bi('Mỗi lớp sau khi cán thường không quá 20 tới 30 cm và thấp đi chừng 10 tới 20 phần trăm bề dày.', 'Each rolled layer is usually at most 20 to 30 cm thick and drops about 10 to 20 percent in thickness.')
          },
          {
            id: 'p8xl-r4',
            front: bi('Thấy mặt trên lớp đất đã cứng, có kết luận ngay bên dưới cũng chặt được không?', 'If the top of a soil layer feels hard, can you conclude the bottom is packed too?'),
            back: bi('Không. Lực ép yếu dần khi xuống sâu nên đáy lớp dày vẫn có thể còn tơi; phải đo ở đáy lớp mới biết.', 'No. Pressing force weakens with depth so the bottom of a thick layer can stay loose; you must measure at the base.')
          },
          {
            id: 'p8xl-r5',
            front: bi('Quy tắc an toàn khi đi ngang chỗ có xe lu làm đường là gì?', 'What is the safety rule near a road roller at road works?'),
            back: bi('Bác tài xe lu không thấy chỗ sát xe: luôn đứng ngoài rào. Thấy người bị xe đè: la to kêu người lớn, gọi 114, 115 hoặc 113.', 'Roller drivers cannot see right beside the machine: stay outside the barrier. If someone is pinned, shout for adults and call 114, 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
