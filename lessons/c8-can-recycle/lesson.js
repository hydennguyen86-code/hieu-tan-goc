/*
 * c8-can-recycle — Lon nhôm cũ: sao nấu lại đỡ tốn hơn làm mới?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Viện Nhôm Quốc tế (International Aluminium Institute, số liệu 2019), https://international-aluminium.org/landing/aluminium-recycling-saves-95-of-the-energy-needed-for-primary-aluminium-production/ [trích]: 186 GJ cho một tấn nhôm từ quặng, 8,3 GJ cho một tấn nhôm tái chế, bớt 95,5%; nhôm tinh khiết nóng chảy ở 660 °C.
 * - Raabe và cộng sự, Progress in Materials Science 2022, https://repositum.tuwien.at/bitstream/20.500.12708/158251/1/Raabe-2022-Progress%20in%20Materials%20Science-vor.pdf [trích]: nấu lại chỉ cần khoảng 5% năng lượng so với làm từ quặng; phế liệu lẫn tạp chất phải phân loại trước khi nấu.
 * - Mun ham học, https://www.youtube.com/watch?v=NfUxRNz8aLw [đọc lời thoại, tiếng Việt, 1:23]: lon ép khối, nghiền, qua nam châm, nung ở 730 °C, vớt xỉ, đúc thỏi rồi cán mỏng.
 * - GreenTechBit, https://www.youtube.com/watch?v=sL4BbMovgnw [đọc lời thoại, tiếng Anh, 15:03]: cả chặng đường từ thùng tái chế tới lon mới.
 * Số 186 GJ và 8,3 GJ là số trung bình toàn cầu do ngành nhôm công bố; các con số trong trò chơi và đề bài là số giả sử để luyện tập.
 */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc, card } = KL.svg;
  const attrs = (o) => o ? Object.keys(o).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, h, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });
  const q = (vi, en) => ({ vi, en });

  function drawCan(x, y, w, h) {
    let s = '';
    s += rect(x, y, w, h, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
    s += path('M ' + (x + 2) + ' ' + (y + h * 0.4) + ' L ' + (x + w * 0.35) + ' ' + (y + h * 0.54) + ' L ' + (x + 2) + ' ' + (y + h * 0.68), {
      fill: 'none', stroke: '#64748b', 'stroke-width': 1.8
    });
    return s;
  }

  function drawFurnace(x, y, w, h, withDross) {
    let s = '';
    s += rect(x, y, w, h, { rx: 8, fill: '#c2410c', stroke: '#7c2d12', 'stroke-width': 2.2 });
    s += rect(x + 12, y + 20, w - 24, h - 32, { rx: 5, fill: '#fbbf24', stroke: '#d97706', 'stroke-width': 1.6 });
    if (withDross) {
      s += rect(x + 12, y + 20, w - 24, 12, { rx: 3, fill: '#e2e8f0', stroke: '#94a3b8', 'stroke-width': 1.2 });
    }
    return s;
  }

  function drawBale(x, y, w, h) {
    let s = '';
    s += rect(x, y, w, h, { rx: 4, fill: '#94a3b8', stroke: '#475569', 'stroke-width': 2 });
    s += line(x + 8, y + h * 0.35, x + w - 8, y + h * 0.35, { stroke: '#64748b', 'stroke-width': 1.8 });
    s += line(x + 8, y + h * 0.68, x + w - 8, y + h * 0.68, { stroke: '#64748b', 'stroke-width': 1.8 });
    return s;
  }

  function drawO2(cx, cy) {
    return circle(cx - 7, cy, 6.5, { fill: '#dc2626', stroke: '#991b1b', 'stroke-width': 1.4 }) +
      circle(cx + 7, cy, 6.5, { fill: '#dc2626', stroke: '#991b1b', 'stroke-width': 1.4 });
  }

  const D = {
    hook() {
      let s = '';
      s += drawCan(64, 42, 48, 76);
      s += line(128, 80, 160, 80, { stroke: '#475569', 'stroke-width': 3 });
      s += drawFurnace(172, 34, 88, 88, false);
      s += same(306, 86, '?', '#dc2626', 28);
      s += lab(200, 192, 'Sao chuộng lon cũ?', 'Why melt old cans?', '#334155');
      return card(s, 240);
    },

    ch1a() {
      let s = '';
      s += path('M 84 126 L 132 42 L 210 52 L 256 38 L 316 126 Z', { fill: '#b45309', stroke: '#78350f', 'stroke-width': 2 });
      s += circle(168, 88, 10, { fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.5 });
      s += drawO2(204, 88);
      s += lab(200, 192, 'Quặng giữ chặt O', 'Ore binds oxygen', '#334155');
      return card(s, 240);
    },

    ch1b() {
      let s = '';
      s += rect(60, 34, 106, 88, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2 });
      s += path('M 118 46 L 98 80 L 116 80 L 106 112 L 134 74 L 116 74 Z', { fill: '#eab308', stroke: '#a16207', 'stroke-width': 1.5 });
      s += line(178, 78, 214, 78, { stroke: '#475569', 'stroke-width': 3 });
      s += rect(226, 48, 110, 58, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += lab(200, 192, 'Tách quặng tốn điện', 'Ore needs power', '#334155');
      return card(s, 240);
    },

    ch1c() {
      let s = '';
      s += drawCan(48, 42, 44, 72);
      s += line(106, 78, 138, 78, { stroke: '#475569', 'stroke-width': 3 });
      s += drawFurnace(150, 34, 90, 86, false);
      s += line(252, 78, 282, 78, { stroke: '#475569', 'stroke-width': 3 });
      s += rect(292, 54, 76, 48, { rx: 5, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += lab(200, 192, 'Chỉ đổi rắn–lỏng', 'Just melt & cool', '#334155');
      return card(s, 240);
    },

    ch1d() {
      let s = '';
      s += rect(46, 22, 62, 96, { rx: 6, fill: '#f97316', stroke: '#9a3412', 'stroke-width': 2 });
      s += same(77, 148, '186', '#9a3412', 22);
      s += rect(286, 104, 62, 14, { rx: 4, fill: '#22c55e', stroke: '#166534', 'stroke-width': 2 });
      s += lab(317, 140, '8,3', '8.3', '#166534', 22);
      s += lab(200, 196, 'Chênh năng lượng', 'Huge energy gap', '#334155');
      return card(s, 240);
    },

    realNum() {
      let s = '';
      s += lab(200, 30, 'Hai con số thật', 'Two real numbers', '#0f172a');
      s += rect(16, 62, 368, 58, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.8 });
      s += lab(200, 86, 'Quặng ~186 · Cũ ~8,3 GJ', 'Ore ~186 · Old ~8.3 GJ', '#166534');
      s += rect(16, 132, 368, 58, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 154, 'Nhôm chảy ở 660 °C', 'Al melts at 660 °C', '#92400e');
      return card(s, 208);
    },

    ch2a() {
      let s = '';
      s += rect(18, 22, 364, 124, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(200, 62, '4Al + 3O₂ → 2Al₂O₃', '#0f172a', 22);
      s += lab(200, 102, 'Tìm mol rồi ra gam', 'Moles then grams', '#1d4ed8');
      s += lab(200, 188, 'Tính khối lượng oxide', 'Find oxide mass', '#334155');
      return card(s, 236);
    },

    ch2b() {
      let s = '';
      s += rect(16, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(103, 82, 'Lẫn tạp (%)', 'Impurity (%)', '#0f172a');
      s += rect(210, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(297, 82, 'Nặng (kg)', 'Mass (kg)', '#0f172a');
      s += lab(200, 186, 'Xét đủ hai cột', 'Check both rules', '#334155');
      return card(s, 236);
    },

    summary() {
      let s = '';
      s += rect(8, 26, 98, 110, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += drawCan(36, 44, 42, 72);
      s += rect(112, 26, 134, 110, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.8 });
      s += lab(179, 82, '~8,3 GJ', '~8.3 GJ', '#166534');
      s += rect(252, 26, 140, 110, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += same(322, 86, '660 °C', '#92400e', 22);
      s += lab(200, 186, 'Nấu lại tiết kiệm', 'Remelting saves', '#334155');
      return card(s, 236);
    },

    figC1() {
      let s = '';
      s += rect(18, 28, 140, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(88, 66, '120', '#0f172a', 24);
      s += lab(88, 100, 'kg đầu', 'kg in', '#334155', 22);
      s += line(168, 79, 198, 79, { stroke: '#475569', 'stroke-width': 3 });
      s += rect(208, 28, 174, 102, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += same(295, 64, '114 + 11', '#0f172a', 22);
      s += lab(295, 98, '125 kg sau', '125 kg out', '#b45309', 22);
      s += lab(200, 192, 'Sao lại nặng thêm?', 'Why heavier now?', '#1d4ed8');
      return card(s, 240);
    },

    figC2() {
      let s = '';
      s += drawBale(58, 36, 92, 84);
      s += drawCan(240, 36, 32, 42) + drawCan(280, 48, 32, 42) + drawCan(256, 82, 32, 38);
      s += lab(200, 192, 'Cách thử nào chắc?', 'Which test fits?', '#1d4ed8');
      return card(s, 240);
    },

    figP1() {
      let s = '';
      s += drawFurnace(140, 48, 120, 92, false);
      s += circle(184, 28, 10, { fill: '#94a3b8' });
      s += circle(206, 22, 12, { fill: '#64748b' });
      s += lab(200, 192, 'Cái nào hoá học?', 'Which is chemical?', '#1d4ed8');
      return card(s, 240);
    },

    figP2() {
      let s = '';
      s += drawCan(48, 42, 42, 72);
      s += line(102, 78, 134, 78, { stroke: '#475569', 'stroke-width': 3 });
      s += drawCan(146, 42, 42, 72);
      s += rect(206, 36, 174, 88, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(293, 80, 'Hạt bị mòn?', 'Atoms wear?', '#334155');
      s += lab(200, 192, 'Duy nhầm ở đâu?', 'Where is error?', '#1d4ed8');
      return card(s, 240);
    },

    figP3() {
      let s = '';
      s += drawFurnace(136, 30, 128, 104, false);
      s += rect(176, 68, 48, 36, { rx: 4, fill: '#64748b', stroke: '#1e293b', 'stroke-width': 2 });
      s += same(200, 152, '730 °C', '#9a3412', 22);
      s += lab(200, 192, 'Thỏi nhôm ra sao?', 'What happens?', '#1d4ed8');
      return card(s, 240);
    },

    figP4() {
      let s = '';
      s += rect(8, 26, 126, 108, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(71, 62, 'Al', '#0f172a', 22);
      s += lab(71, 100, '10,8 g', '10.8 g', '#475569', 22);
      s += rect(142, 26, 132, 108, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(208, 62, 'Al = 27', '#0f172a', 22);
      s += same(208, 106, 'O = 16', '#475569', 22);
      s += rect(282, 26, 110, 108, { rx: 8, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 1.8 });
      s += same(337, 86, '? g', '#1d4ed8', 22);
      s += lab(200, 184, 'Bao nhiêu gam oxide?', 'How many grams?', '#334155');
      return card(s, 234);
    },

    figP5() {
      let s = '';
      [1, 2, 3, 4, 5].forEach((n, i) => {
        const x = 18 + i * 74;
        s += rect(x, 42, 62, 58, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
        s += same(x + 31, 80, String(n), '#334155', 24);
      });
      return card(s, 142);
    },

    figP6() {
      let s = '';
      s += rect(12, 14, 376, 56, { rx: 6, fill: '#e2e8f0' });
      s += lab(58, 38, 'Mẻ', 'Lot', '#0f172a');
      s += lab(176, 38, 'Lẫn (%)', 'Dirt (%)', '#0f172a');
      s += lab(308, 38, 'Nặng (kg)', 'Mass (kg)', '#0f172a');
      const rows = [
        ['A', '1', '20'],
        ['B', '25', '150'],
        ['C', '3', '80'],
        ['D', '18', '40']
      ];
      rows.forEach((r, i) => {
        const y = 78 + i * 44;
        s += rect(12, y, 376, 38, { rx: 5, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.4, class: 'lot-row' });
        s += same(58, y + 27, r[0], '#0f172a', 22);
        s += same(176, y + 27, r[1], '#334155', 22);
        s += same(308, y + 27, r[2], '#334155', 22);
      });
      s += lab(200, 286, 'Chọn mẻ lon nào?', 'Which lot fits?', '#1d4ed8');
      return card(s, 336);
    },

    figA1() {
      let s = '';
      s += rect(22, 24, 158, 108, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(101, 62, '50 → 47', '#0f172a', 22);
      s += lab(101, 98, 'Mẻ trái', 'Left lot', '#334155');
      s += rect(220, 24, 158, 108, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += same(299, 62, '50 → 39', '#92400e', 22);
      s += lab(299, 98, 'Mẻ phải', 'Right lot', '#92400e');
      s += lab(200, 192, 'Nghi gì, kiểm sao?', 'How to test?', '#1d4ed8');
      return card(s, 240);
    },

    figA2() {
      let s = '';
      ['30', '60', '90'].forEach((m, i) => {
        const x = 22 + i * 124;
        s += drawFurnace(x, 26, 104, 86, true);
        s += same(x + 52, 146, m + ' p', '#334155', 22);
      });
      s += lab(200, 192, 'So sao công bằng?', 'Fair test?', '#1d4ed8');
      return card(s, 240);
    },

    figA3() {
      let s = '';
      s += rect(20, 30, 164, 108, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += drawCan(82, 48, 40, 70);
      s += rect(216, 30, 164, 108, { rx: 8, fill: '#ffedd5', stroke: '#ea580c', 'stroke-width': 1.8 });
      s += lab(298, 82, 'Bếp nhà', 'Stove', '#9a3412');
      s += lab(200, 192, 'Con nói gì với em?', 'What to say?', '#1d4ed8');
      return card(s, 240);
    },

    kp1() {
      let s = '';
      s += drawFurnace(148, 22, 104, 96, false);
      s += lab(200, 180, 'Nấu lon là vật lí', 'Melting is physical', '#334155');
      return card(s, 228);
    },

    kp2() {
      let s = '';
      s += rect(28, 32, 344, 100, { rx: 10, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.8 });
      s += lab(200, 78, '~8,3 vs ~186 GJ', '~8.3 vs ~186 GJ', '#166534');
      s += lab(200, 174, 'Đỡ tốn năng lượng', 'Saves energy', '#334155');
      return card(s, 224);
    },

    kp3() {
      let s = '';
      s += same(200, 68, '4Al + 3O₂ → 2Al₂O₃', '#0f172a', 22);
      s += lab(200, 134, 'Tính mol ra gam', 'Moles to grams', '#475569');
      return card(s, 184);
    }
  };

  KL.registerLesson({
    id: 'c8-can-recycle',
    version: 1,
    minutes: 30,
    subject: 'chemistry',
    grade: 8,
    title: q('Lon nhôm cũ: sao nấu lại đỡ tốn hơn làm mới?', 'Old cans: why is remelting so much cheaper?'),
    summary: q(
      'Bài mở rộng Biến đổi hoá học và Bảo toàn khối lượng: sao nấu lại lon nhôm cũ đỡ tốn năng lượng hơn làm nhôm từ quặng?',
      'Chemical Change & Conservation of Mass extension: why does remelting old aluminum cans take far less energy than ore?'
    ),
    terms: [
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change'),
      q('oxide', 'oxide'),
      q('nóng chảy', 'melting')
    ],
    steps: {
      hook: {
        scenario: q(
          'Cô Ba ve chai đạp xe ngang, mua mớ lon nhà con để dành. Cô nói lon nhôm bán được giá hơn vỏ chai nhiều vì chở về nấu ra nhôm làm lon mới. Con cầm cái lon móp trên tay thắc mắc.',
          'Aunt Ba rides by buying the empty cans your family saved. She says aluminum cans pay far more than bottles because factories remelt them into new cans. Holding a dented can, you wonder why.'
        ),
        prompt: q('Cái lon móp này nấu lên thì vẫn là nhôm thật sao, mà sao người ta chuộng nó hơn đào quặng?', 'Does this dented can stay real aluminum when melted, and why prefer it over mining ore?'),
        figure: { svg: D.hook(), alt: q('Lon nhôm móp bên cạnh lò nấu nhôm và dấu chấm hỏi', 'Dented aluminum can next to a melting furnace and a question mark') },
        options: [
          { text: q('Quặng nhôm trên Trái Đất đã hết sạch nên bắt buộc phải gom lon', 'Aluminum ore on Earth has completely run out so cans are mandatory') },
          { text: q('Lon đã là nhôm, chỉ nấu chảy nên đỡ tốn điện tách quặng', 'Cans are already metal, so remelting avoids costly ore separation') },
          { text: q('Nấu lon cũ tự tạo ra kim loại mới cứng gấp đôi nhôm làm từ quặng', 'Melting old cans creates a brand-new metal twice as hard as ore metal') },
          { text: q('Lon nhôm dễ tan trong nước nóng nên không cần đến lò nhiệt độ cao', 'Aluminum cans dissolve in hot water without needing a hot furnace') }
        ],
        answer: 1,
        reveal: q(
          'Trong quặng, nhôm bám chặt vào oxygen nên tách ra tốn rất nhiều điện. Lon cũ đã là kim loại nhôm rồi, chỉ cần nấu chảy thành lỏng rồi đổ khuôn đông đặc lại nên tiết kiệm năng lượng hơn nhiều.',
          'In ore, aluminum is tightly bound to oxygen, so separating it takes huge electricity. Old cans are already aluminum metal, so simply melting and cooling them saves vast amounts of energy.'
        )
      },

      explore: {
        intro: q(
          'Thử đoán trước khi xem kết quả ở hai trò nhỏ dưới đây. Các con số khối lượng trong trò 1 là số giả sử để con luyện so sánh.',
          'Predict before checking results in the two mini-games below. Batch masses in Game 1 are assumed values for practice.'
        ),
        widget: 'c8-can-recycle/lab',
        tasks: [
          { id: 'c8nl-t1', auto: true, text: q('Trò "Nhôm thu được nhiều hơn hay ít hơn?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "More or less aluminum?": get 4 cases right on the first try.') },
          { id: 'c8nl-t2', auto: true, text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "What does this clue say?": get 4 cases right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao nấu lon nhôm cũ đỡ tốn năng lượng hơn làm từ quặng?', 'Why does remelting cans save so much energy over ore?'),
            items: [
              { svg: D.ch1a(), alt: q('Quặng chứa nhôm liên kết chặt với các cặp chấm đỏ oxygen', 'Ore showing aluminum bound tightly to red oxygen pairs'), text: q('Trong quặng, nhôm liên kết rất chặt với oxygen tạo thành hợp chất aluminium oxide.', 'In ore, aluminum is tightly bound to oxygen as the compound aluminium oxide.') },
              { svg: D.ch1b(), alt: q('Biểu tượng tia điện lớn dùng để tách nhôm ra khỏi quặng', 'Large electric bolt separating aluminum metal from ore'), text: q('Tách nhôm ra khỏi oxygen là biến đổi hoá học và phải dùng rất nhiều điện.', 'Separating aluminum from oxygen is a chemical change that uses huge electricity.') },
              { svg: D.ch1c(), alt: q('Lon nhôm cũ qua lò nóng chảy rồi đúc lại thành thỏi nhôm', 'Old aluminum can melted in a furnace and cast back into an ingot'), text: q('Lon cũ đã là kim loại nhôm; nấu chảy rồi để nguội đông đặc chỉ là biến đổi vật lí.', 'Old cans are already metal; melting and solidifying them is a physical change.') },
              { svg: D.ch1d(), alt: q('Cột năng lượng 186 GJ từ quặng cao vượt trội so với 8,3 GJ từ nhôm cũ', 'Energy bar of 186 GJ from ore towering over 8.3 GJ from recycled aluminum'), text: q('Theo Viện Nhôm Quốc tế, làm 1 tấn từ quặng tốn khoảng 186\u00A0GJ, nấu lại chỉ khoảng 8,3\u00A0GJ.', 'Per the International Aluminium Institute, 1 tonne takes ~186\u00A0GJ from ore vs ~8.3\u00A0GJ recycled.') }
            ]
          },
          {
            type: 'figure',
            svg: D.realNum(),
            alt: q('Hai số thật từ Viện Nhôm Quốc tế: từ quặng khoảng 186 GJ so với nấu lại khoảng 8,3 GJ mỗi tấn; nhôm tinh khiết nóng chảy ở 660 độ C', 'Two real numbers from International Aluminium Institute: ore about 186 GJ vs recycled about 8.3 GJ per tonne; pure aluminum melts at 660 C')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Nấu lon là tạo ra chất mới?” Không: nhôm nóng chảy rồi đông đặc lại vẫn là nhôm, không tạo chất mới.', '“Does melting cans make a new substance?” No: liquid aluminum cooled back down is still aluminum.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Nhôm chảy ra là do lon bị cháy?” Không: nóng tới 660\u00A0°C thì nhôm tinh khiết hoá lỏng, giống nước đá tan.', '“Does aluminum melt because it burns?” No: at 660\u00A0°C pure aluminum turns liquid, just like melting ice.')
          },
          {
            type: 'check',
            question: {
              id: 'c8nl-c1',
              type: 'mcq',
              kind: 'explain',
              skill: 'c8-nl-why',
              prompt: q(
                'Giả sử một mẻ 120\u00A0kg nhôm sạch nấu trong lò có không khí; thu 114\u00A0kg nhôm và 11\u00A0kg xỉ trắng, cộng lại 125\u00A0kg; vì sao nặng hơn lúc đầu?',
                'Suppose 120\u00A0kg of clean aluminum melts in air; workers recover 114\u00A0kg aluminum and 11\u00A0kg white dross, totaling 125\u00A0kg; why heavier?'
              ),
              figure: { svg: D.figC1(), alt: q('Sơ đồ 120 kg nhôm ban đầu sau khi nấu thành 114 kg nhôm cộng 11 kg xỉ bằng 125 kg', 'Diagram of 120 kg starting aluminum becoming 114 kg metal plus 11 kg dross totaling 125 kg') },
              options: [
                {
                  text: q('Nhôm lỏng nóng nở thể tích ra nên khối lượng tự tăng thêm 5\u00A0kg so với lúc nguội', 'Hot liquid aluminum expands in volume so its mass rises by 5\u00A0kg over cold metal'),
                  correct: false,
                  feedback: q('Khi vật nóng lên và nở to ra thì số hạt bên trong có tăng thêm không?', 'When matter heats up and expands, does the number of particles increase?')
                },
                {
                  text: q('Một phần nhôm kết hợp với oxygen không khí thành oxide, cộng thêm khối lượng oxygen', 'Some aluminum joined oxygen from air to form oxide, adding the oxygen mass'),
                  correct: true,
                  feedback: q('Theo bảo toàn khối lượng, phần nặng thêm chính là khối lượng oxygen từ không khí đã tham gia phản ứng.', 'By conservation of mass, the extra mass comes from oxygen in air that reacted with aluminum.')
                },
                {
                  text: q('Gạch thành lò bị nóng chảy rớt vào tạo thành lớp xỉ trắng nổi trên mặt nhôm lỏng', 'Brick furnace walls melted down into the bath to form the floating white dross'),
                  correct: false,
                  feedback: q('Nếu gạch lò rớt vô thì lòng lò phải ra sao sau mỗi mẻ? Đề có nói vậy không?', 'If bricks fell in, how would the furnace wall look after each batch? Does the question say so?')
                },
                {
                  text: q('Cân bị sai lệch do hơi nóng bốc lên đẩy đĩa cân xuống mạnh hơn bình thường', 'Rising heat pushes the scale pan downward harder than usual and skews the weight'),
                  correct: false,
                  feedback: q('Hơi nóng bay lên thì đĩa cân bị đè xuống hay không? Nhôm và xỉ được cân lúc nào?', 'When hot air rises, does it press the pan down? When were the metal and dross weighed?')
                }
              ],
              hint: q('Trong lò, ngoài nhôm còn có gì? Theo bảo toàn khối lượng, 5\u00A0kg thêm phải từ đâu tới?', 'What is in the furnace besides aluminum? By conservation of mass, where must the extra 5\u00A0kg come from?'),
              explain: q(
                'Một phần nhôm nóng đã phản ứng với oxygen trong không khí tạo ra lớp xỉ trắng (aluminium oxide). Theo bảo toàn khối lượng, tổng khối lượng sản phẩm bằng khối lượng nhôm cộng thêm khối lượng oxygen đã kết hợp.',
                'Part of the hot aluminum reacted with oxygen in air to form white aluminium oxide dross. By conservation of mass, the total equals the starting aluminum plus the combined oxygen.'
              )
            }
          },
          {
            type: 'chain',
            title: q('Tính khối lượng oxide theo mol và chọn mẻ lon trên bảng', 'Computing oxide mass via moles and picking a can lot'),
            items: [
              { svg: D.ch2a(), alt: q('Phương trình 4Al cộng 3O2 tạo 2Al2O3 và bước tính mol ra gam', 'Equation 4Al plus 3O2 yields 2Al2O3 and converting moles to grams'), text: q('Tính gam oxide: đổi gam nhôm sang mol, dùng tỉ lệ phương trình ra mol oxide rồi nhân khối lượng mol.', 'For oxide mass: convert Al grams to moles, use the equation ratio for oxide moles, then multiply molar mass.') },
              { svg: D.ch2b(), alt: q('Hai cột chọn mẻ lon: phần trăm lẫn tạp và khối lượng tính bằng kg', 'Two lot-table rules: impurity percentage and batch mass in kg'), text: q('Khi chọn mẻ lon từ bảng, cần kiểm đồng thời tỉ lệ lẫn tạp và khối lượng tối thiểu.', 'When choosing a can lot from a table, check both impurity percent and minimum mass.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Mép lon cắt rất bén, đừng thò tay vô lon; không đốt, không nấu lon ở nhà; gom ve chai cần có người lớn và mang găng.', 'Cut can edges are razor-sharp—never reach inside; never burn or melt cans at home; wear gloves with an adult.')
          },
          {
            type: 'check',
            question: {
              id: 'c8nl-c2',
              type: 'mcq',
              kind: 'real-world',
              skill: 'c8-nl-act',
              prompt: q(
                'Giả sử nhóm kĩ sư muốn biết lon ép thành khối có hao ít nhôm hơn lon băm vụn không. Cách thử nào chắc chắn nhất?',
                'Suppose engineers want to test whether baled cans lose less aluminum than shredded cans. Which test is most reliable?'
              ),
              figure: { svg: D.figC2(), alt: q('Khối lon ép chặt bên trái so với mớ lon băm nhỏ bên phải', 'Compressed can bale on the left compared to shredded can pieces on the right') },
              options: [
                {
                  text: q('Nấu một mẻ lon ép khối thấy nhiều nhôm là đủ', 'Melt one baled batch and seeing lots is enough'),
                  correct: false,
                  feedback: q('Không nấu mẻ lon băm vụn để đối chiếu thì sao biết cách nào hao ít hơn?', 'Without melting a shredded batch to compare against, how can you tell which loses less?')
                },
                {
                  text: q('Cho mẻ lon ép khối nấu 30 phút còn mẻ lon băm vụn nấu 90 phút rồi cân so sánh', 'Melt the baled batch for 30 minutes and the shredded batch for 90 minutes, then weigh'),
                  correct: false,
                  feedback: q('Hai mẻ nấu trong hai khoảng thời gian khác nhau thì có còn so công bằng giữa ép khối và băm vụn không?', 'If the two batches stay in the furnace for different times, is the comparison still fair?')
                },
                {
                  text: q('Đứng ngoài nhìn xem mẻ nào bốc khói ít hơn thì kết luận mẻ đó hao ít nhôm hơn', 'Watch from outside to see which batch gives less smoke and conclude it loses less metal'),
                  correct: false,
                  feedback: q('Nhìn lượng khói có cho biết chính xác bao nhiêu kilôgam nhôm thu được không?', 'Does watching smoke measure how many kilograms of aluminum you actually recover?')
                },
                {
                  text: q('Chia 6 phần 50\u00A0kg: 3 ép khối, 3 băm vụn, cùng lò, nhiệt, giờ, cân nhôm', 'Split 6 lots of 50\u00A0kg: 3 baled, 3 shredded, same furnace and time, weigh yield'),
                  correct: true,
                  feedback: q('Cùng nguồn lon, cùng 50\u00A0kg, cùng lò, nhiệt độ và thời gian, lặp 3 mẻ mỗi kiểu giúp so sánh chính xác.', 'Matching source pile, 50\u00A0kg mass, furnace, heat, and time across 3 trials each gives a fair test.')
                }
              ],
              hint: q('Muốn chỉ kiểm sự khác biệt giữa ép khối và băm vụn, cần giữ nguyên những điều kiện nào và đo trực tiếp cái gì?', 'To isolate baled vs shredded cans, which conditions must stay identical and what should you weigh?'),
              explain: q(
                'Cách chắc chắn nhất là chia cùng một đống lon thành 6 phần 50\u00A0kg (3 phần ép khối, 3 phần băm vụn), nấu cùng lò, cùng nhiệt độ và thời gian rồi cân lượng nhôm thu được.',
                'The reliable test splits one pile into 6 lots of 50\u00A0kg (3 baled, 3 shredded), melts them in the same furnace at the same temperature and time, and weighs the aluminum recovered.'
              )
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c8nl-p1',
            type: 'mcq',
            kind: 'connect',
            skill: 'c8-nl-why',
            prompt: q(
              'Giả sử trong lò cùng lúc có hai chuyện: lớp sơn ngoài lon thành khói và muội đen, còn nhôm hoá lỏng. Chuyện nào là biến đổi hoá học, vì sao?',
              'Suppose two things happen in the furnace at once: outer paint turns into smoke and black soot, while aluminum melts. Which is a chemical change, and why?'
            ),
            figure: { svg: D.figP1(), alt: q('Lò nung có nhôm lỏng màu cam vàng bên trong và khói xám bốc lên trên', 'Furnace with golden molten aluminum inside and gray smoke rising above') },
            options: [
              {
                text: q('Lớp sơn thành khói và muội đen vì có chất mới sinh ra, còn nhôm vẫn là nhôm', 'Paint turning into smoke and soot because new substances form, while aluminum stays aluminum'),
                correct: true,
                feedback: q('Sơn cháy tạo thành khói và muội là chất mới, còn nhôm chỉ đổi từ rắn sang lỏng.', 'Burning paint creates new substances like smoke and soot, whereas aluminum only changes state.')
              },
              {
                text: q('Nhôm hoá lỏng vì kim loại cứng đã mất hình dạng chiếc lon nên thành chất khác', 'Aluminum melting because the solid can loses its shape and becomes another substance'),
                correct: false,
                feedback: q('Đổi hình dạng và trạng thái từ rắn sang lỏng có làm nhôm biến thành chất khác không?', 'Does changing shape and state from solid to liquid turn aluminum into a different substance?')
              },
              {
                text: q('Cả hai đều là biến đổi vật lí vì cả sơn lẫn nhôm đều chỉ gặp nhiệt độ cao trong lò', 'Both are physical changes because both paint and aluminum simply get heated inside the furnace'),
                correct: false,
                feedback: q('Khi làm nguội khói và muội đen, chúng có quay lại thành lớp sơn ban đầu như nhôm đông đặc không?', 'If you cool smoke and soot down, do they turn back into paint the way liquid aluminum solidifies?')
              },
              {
                text: q('Cả hai đều là biến đổi hoá học vì có lửa nóng làm đổi trạng thái toàn bộ chiếc lon', 'Both are chemical changes because intense furnace heat alters the state of the whole can'),
                correct: false,
                feedback: q('Biến đổi hoá học đòi hỏi có dấu hiệu gì, chứ có phải cứ đun nóng là thành biến đổi hoá học không?', 'What defines a chemical change—does simply heating any solid make it a chemical change?')
              }
            ],
            hint: q('Dấu hiệu phân biệt biến đổi hoá học với biến đổi vật lí là có sinh ra chất mới hay không?', 'What distinguishes a chemical change from a physical change: whether a new substance forms?') ,
            explain: q(
              'Lớp sơn biến thành khói và muội đen là biến đổi hoá học vì đã tạo ra chất mới. Nhôm nóng chảy chỉ chuyển từ thể rắn sang thể lỏng, vẫn là chất nhôm nên là biến đổi vật lí.',
              'Paint becoming smoke and soot is a chemical change because new substances form. Melting aluminum only shifts from solid to liquid while remaining aluminum, a physical change.'
            )
          },
          {
            id: 'c8nl-p2',
            type: 'mcq',
            kind: 'find-error',
            skill: 'c8-nl-why',
            prompt: q(
              'Bạn Duy nói: "Nhôm nấu đi nấu lại thì nguyên tử nhôm mòn dần, vài lần là hết làm lon được." Duy nhầm ở điểm nào?',
              'Duy says: "If you keep remelting aluminum, aluminum atoms wear down until you cannot make cans anymore." Where is Duy wrong?'
            ),
            figure: { svg: D.figP2(), alt: q('Lon nhôm cũ nối mũi tên sang lon mới bên cạnh câu hỏi hạt nhôm có bị mòn không', 'Old can with arrow to new can beside a question asking if atoms wear down') },
            options: [
              {
                text: q('Nguyên tử nhôm càng nấu nhiều lần càng nở to hơn chứ không bao giờ bị mòn nhỏ đi', 'Aluminum atoms grow larger each time they are melted rather than ever wearing smaller'),
                correct: false,
                feedback: q('Kích thước mỗi nguyên tử nhôm có thay đổi sau khi nóng chảy rồi nguội lại không?', 'Does the size of an aluminum atom change after melting and cooling back down?')
              },
              {
                text: q('Chỉ cần nấu ở nhiệt độ thật thấp thì nguyên tử nhôm mới tránh bị mòn và gãy vụn', 'Only melting at very low temperature keeps aluminum atoms from wearing down and cracking'),
                correct: false,
                feedback: q('Nhôm có nóng chảy ở nhiệt độ thấp không, và nguyên tử có bị mài mòn như đồ vật không?', 'Does aluminum melt at low temperature, and can an atom wear down like a physical tool?')
              },
              {
                text: q('Nguyên tử nhôm không mòn; hao do một ít thành oxide hay lẫn tạp', 'Aluminum atoms do not wear down; loss is from oxide or impurities'),
                correct: true,
                feedback: q('Nguyên tử nhôm giữ nguyên bản chất khi nóng chảy; lượng thu giảm là do một phần hoá oxide hoặc lẫn chất khác.', 'Aluminum atoms stay unchanged on melting; losses come from oxidation or contamination.')
              },
              {
                text: q('Lon cũ nấu xong đã biến thành sắt rồi', 'Old cans turn into iron after melting'),
                correct: false,
                feedback: q('Nóng chảy là biến đổi vật lí — nhôm có thể tự biến thành nguyên tố sắt được không?', 'Melting is a physical change—can aluminum atoms turn into iron atoms?')
              }
            ],
            hint: q('Nhôm chảy lỏng có thành chất khác không? Số nhôm thiếu đi có thể đang nằm ở đâu?', 'Does melted aluminum become another substance? Where could the missing aluminum be?'),
            explain: q(
              'Nguyên tử nhôm không bị mòn đi khi nóng chảy và đông đặc. Lượng nhôm tái chế hao đi là vì một phần nhỏ phản ứng thành oxide (xỉ) hoặc bị lẫn chất khác trong quá trình thu gom và nấu.',
              'Aluminum atoms do not wear down during melting and solidifying. Recycling loss happens because a small fraction oxidizes into dross or picks up other impurities.'
            )
          },
          {
            id: 'c8nl-p3',
            type: 'mcq',
            kind: 'what-if',
            skill: 'c8-nl-why',
            prompt: q(
              'Giả sử nhà máy quên cho lon đi qua nam châm, một số lon thép lọt vào lò nhôm ở 730\u00A0°C. Chuyện gì dễ xảy ra, vì sao?',
              'Suppose the plant skips the magnet step and steel cans slip into the 730\u00A0°C aluminum furnace. What likely happens, and why?'
            ),
            figure: { svg: D.figP3(), alt: q('Lò nhôm 730 độ C có khối thép màu xám đậm rơi vào bên trong', '730 C aluminum furnace with a dark gray steel piece inside') },
            options: [
              {
                text: q('Thép hoá hơi bay hết theo ống khói nên thỏi nhôm đúc ra vẫn hoàn toàn tinh khiết', 'Steel evaporates straight out the chimney so the cast aluminum bar stays completely pure'),
                correct: false,
                feedback: q('Con so hai con số: lò nóng 730\u00A0°C, còn thép phải nóng cỡ nào mới thành hơi?', 'Compare two numbers: the furnace is at 730\u00A0°C; how hot must steel be to become vapor?')
              },
              {
                text: q('Thép làm nguội ngay cả lò khiến toàn bộ nhôm lỏng lập tức đông cứng lại thành cục', 'Steel chills the whole furnace so all liquid aluminum freezes solid right away'),
                correct: false,
                feedback: q('Vài lon thép lọt vào lò đang nung ở 730\u00A0°C có đủ làm đông cứng cả lò nhôm không?', 'Can a few stray steel cans freeze an entire furnace held at 730\u00A0°C?')
              },
              {
                text: q('Thép biến nhôm lỏng thành quặng đất đỏ', 'Steel turns molten aluminum into red ore'),
                correct: false,
                feedback: q('Trong lò chỉ có thép và nhôm lỏng — có biến nhôm lại thành quặng bauxite được không?', 'With steel sitting in molten aluminum, does it turn the metal back into bauxite ore?')
              },
              {
                text: q('Sắt chưa chảy ở 730\u00A0°C nhưng tan dần vào nhôm lỏng làm thỏi giòn', 'Iron stays solid at 730\u00A0°C yet dissolves slowly, making ingots brittle'),
                correct: true,
                feedback: q('Sắt không nóng chảy ở 730\u00A0°C nhưng vẫn tan dần vào nhôm lỏng làm hợp kim giòn hơn, khó cán thành vách lon mỏng.', 'Even unmelted at 730\u00A0°C, iron dissolves gradually into molten aluminum, making ingots brittle and hard to roll thin.')
              }
            ],
            hint: q('Con nhớ viên đường trong li nước: nó có cần nóng chảy mới lẫn vô nước không?', 'Think of a sugar cube in water: must it melt by heat before it mixes in?'),
            explain: q(
              'Ở 730\u00A0°C sắt chưa nóng chảy, nhưng vẫn tan dần một phần vào nhôm lỏng. Thỏi nhôm lẫn sắt sẽ giòn hơn, dễ nứt khi cán mỏng để làm vỏ lon mới.',
              'Iron stays solid at 730\u00A0°C yet gradually dissolves into liquid aluminum. The iron-contaminated ingot turns brittle and cracks when rolled thin for new cans.'
            )
          },
          {
            id: 'c8nl-p4',
            type: 'numeric',
            kind: 'compute',
            skill: 'c8-nl-act',
            prompt: q(
              'Giả sử có 10,8\u00A0g nhôm phản ứng hết với oxygen: 4Al + 3O₂ → 2Al₂O₃. Biết Al = 27, O = 16. Có bao nhiêu gam aluminium oxide sinh ra?',
              'Suppose 10.8\u00A0g of aluminum reacts fully with oxygen: 4Al + 3O₂ → 2Al₂O₃. Given Al = 27, O = 16. How many grams of aluminium oxide form?'
            ),
            figure: { svg: D.figP4(), alt: q('Sơ đồ tính gam Al2O3 từ 10,8 g nhôm với Al bằng 27 và O bằng 16', 'Diagram for finding grams of Al2O3 from 10.8 g Al with Al = 27 and O = 16') },
            answer: 20.4,
            tolerance: 0,
            unit: q('g', 'g'),
            commonErrors: [
              { value: 40.8, feedback: q('Nhìn lại hệ số phương trình: 4 mol Al tạo ra mấy mol Al₂O₃, có bằng số mol Al không?', 'Check the equation ratio: 4 mol Al gives how many moles of Al₂O₃—is it equal to Al moles?') },
              { value: 0.2, feedback: q('Đó mới là số mol aluminium oxide — con đã nhân với khối lượng mol của Al₂O₃ chưa?', 'That is only the moles of aluminium oxide—did you multiply by the molar mass of Al₂O₃?') },
              { value: 10.8, feedback: q('Sản phẩm có thêm oxygen kết hợp vào nữa; khối lượng có giữ nguyên 10,8\u00A0g không?', 'Oxygen combined into the product too; can the mass stay at 10.8\u00A0g?') }
            ],
            hint: q('Phương trình cho biết tỉ lệ số mol, còn đề cho gam. Vậy con cần đổi gì trước, đổi gì sau?', 'The equation gives mole ratios, but the question gives grams. What must you convert first, and what last?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: đã ra số mol chưa, hệ số hai chất có bằng nhau không, đã đổi lại ra gam chưa?', 'Not yet. Ask: do you have moles, are the two coefficients equal, and did you convert back to grams?'),
            explain: q(
              'Số mol Al là 10,8 : 27 = 0,4 mol. Theo phương trình, số mol Al₂O₃ bằng 0,4 : 2 = 0,2 mol. Khối lượng Al₂O₃ là 0,2 × (27 × 2 + 16 × 3) = 0,2 × 102 = 20,4\u00A0g.',
              'Moles of Al = 10.8 / 27 = 0.4 mol. By the equation, moles of Al₂O₃ = 0.4 / 2 = 0.2 mol. Mass of Al₂O₃ = 0.2 × (27 × 2 + 16 × 3) = 0.2 × 102 = 20.4\u00A0g.'
            )
          },
          {
            id: 'c8nl-p5',
            type: 'order',
            kind: 'explain',
            skill: 'c8-nl-act',
            prompt: q(
              'Sắp đúng thứ tự 5 chặng của một chuyến lon nhôm cũ trở lại thành thỏi nhôm mới.',
              'Arrange the 5 stages of an old aluminum can returning as a new aluminum ingot.'
            ),
            figure: { svg: D.figP5(), alt: q('Năm ô số trống từ 1 tới 5 để sắp năm chặng tái chế lon nhôm', 'Five blank numbered boxes 1 to 5 for ordering aluminum can recycling stages') },
            items: [
              { text: q('Gom lon cũ và ép thành từng khối gọn', 'Collect old cans and press them into compact bales') },
              { text: q('Băm nhỏ khối lon rồi cho đi qua nam châm', 'Shred the bales and pass pieces past a magnet') },
              { text: q('Đưa vụn nhôm vào lò nung cho chảy lỏng', 'Load aluminum shreds into the furnace to melt') },
              { text: q('Vớt lớp xỉ nổi trên mặt nhôm lỏng', 'Skim the dross layer floating on molten aluminum') },
              { text: q('Rót nhôm lỏng vào khuôn cho đông đặc lại', 'Pour molten aluminum into molds to solidify') }
            ],
            hint: q('Con thử đi theo cái lon: chuyện này xảy ra rồi thì chuyện nào mới xảy ra được?', 'Follow the can: once this has happened, what can happen next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Lon cũ được gom và ép khối để chở về nhà máy, băm nhỏ rồi qua nam châm lọc thép, sau đó mới nung chảy trong lò, vớt lớp xỉ nổi trên mặt rồi rót vào khuôn cho đông đặc.',
              'Cans are collected and baled for transport, shredded and passed past a magnet to remove steel, melted in the furnace, skimmed of floating dross, and poured into molds to solidify.'
            )
          },
          {
            id: 'c8nl-p6',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-nl-act',
            prompt: q(
              'Giả sử bảng nêu 4 mẻ lon cô Ba gom: lẫn đất cát, nhựa 1 tới 25%, nặng 20 tới 150\u00A0kg. Nhà máy nhận mẻ lẫn không quá 5% và nặng ít nhất 60\u00A0kg; chọn mẻ nào?',
              'Suppose the table lists 4 can lots: dirt and plastic 1 to 25%, mass 20 to 150\u00A0kg. The plant accepts at most 5% impurity and at least 60\u00A0kg; which lot fits?'
            ),
            figure: { svg: D.figP6(), alt: q('Bảng bốn mẻ lon A, B, C, D với cột tỉ lệ lẫn tạp phần trăm và khối lượng kilôgam', 'Table of four can lots A, B, C, D showing impurity percent and mass in kg') },
            options: [
              {
                text: q('Mẻ A vì chỉ lẫn 1% tạp chất', 'Lot A because 1% is cleanest'),
                correct: false,
                feedback: q('Mẻ A chỉ nặng 20\u00A0kg — có đạt mức ít nhất 60\u00A0kg nhà máy yêu cầu không?', 'Lot A weighs only 20\u00A0kg—does it meet the plant minimum of 60\u00A0kg?')
              },
              {
                text: q('Mẻ B vì nặng 150\u00A0kg, nhiều lon nhất trong bốn mẻ', 'Lot B because 150\u00A0kg is the heaviest of the four'),
                correct: false,
                feedback: q('Mẻ B lẫn tới 25% tạp chất — có nằm trong giới hạn không quá 5% không?', 'Lot B has 25% impurities—does that stay within the 5% cap?')
              },
              {
                text: q('Mẻ C vì chỉ lẫn 3% tạp chất và nặng 80\u00A0kg', 'Lot C because it has 3% impurity and weighs 80\u00A0kg'),
                correct: true,
                feedback: q('Mẻ C có 3% không quá 5% và 80\u00A0kg đạt ít nhất 60\u00A0kg.', 'Lot C meets both rules: 3% is within 5% and 80\u00A0kg is at least 60\u00A0kg.')
              },
              {
                text: q('Mẻ D vì cả tỉ lệ lẫn lẫn khối lượng đều nằm ở mức giữa', 'Lot D because both its impurity and mass sit in the middle'),
                correct: false,
                feedback: q('Con so từng số của mẻ D với hai yêu cầu: số nào đạt?', 'Compare each number of lot D with the two needs: which one passes?')
              }
            ],
            hint: q('Nhà máy có mấy yêu cầu? Mẻ nào qua được hết các yêu cầu đó?', 'How many needs does the plant have? Which lot passes them all?'),
            explain: q(
              'Mẻ B (25%) và D (18%, 40\u00A0kg) lẫn quá nhiều tạp chất, còn mẻ A (20\u00A0kg) chưa đủ 60\u00A0kg. Chỉ mẻ C (3%, 80\u00A0kg) đạt đủ cả hai điều kiện.',
              'Lots B (25%) and D (18%, 40\u00A0kg) exceed the 5% impurity cap, while Lot A (20\u00A0kg) is under 60\u00A0kg. Only Lot C (3%, 80\u00A0kg) passes both rules.'
            )
          }
        ]
      },

      apply: {
        intro: q(
          'Đem điều vừa học soi sang chuyện thu gom, thử nghiệm ở nhà máy và an toàn ở nhà. Các tình huống dưới đây đều là giả sử để con luyện suy luận.',
          'Apply what you learned to recycling lots, plant tests, and home safety. The scenarios below are assumed cases for practice.'
        ),
        questions: [
          {
            id: 'c8nl-a1',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-nl-why',
            prompt: q(
              'Giả sử hai mẻ cùng 50\u00A0kg, nấu cùng lò, cùng thời gian; mẻ trái ra 47\u00A0kg nhôm, mẻ phải ra 39\u00A0kg và nhiều khói; mẻ phải gồm lon còn nước ngọt và đất. Nghi gì, kiểm sao?',
              'Suppose two 50\u00A0kg lots melt in the same furnace and time; left yields 47\u00A0kg aluminum, right yields 39\u00A0kg with heavy smoke; right has sticky soda and dirt. Suspect and test?'
            ),
            figure: { svg: D.figA1(), alt: q('Hai mẻ 50 kg: mẻ trái thu 47 kg nhôm, mẻ phải thu 39 kg nhôm', 'Two 50 kg batches: left yields 47 kg aluminum, right yields 39 kg aluminum') },
            options: [
              {
                text: q('Nghi nước ngọt, đất trong 50\u00A0kg; rửa khô nửa đống dơ, cân 50\u00A0kg nấu so sánh', 'Suspect soda and dirt in 50\u00A0kg; wash and dry half, weigh 50\u00A0kg each, compare'),
                correct: true,
                feedback: q('Rửa sạch phơi khô một nửa rồi cân lại đúng 50\u00A0kg và nấu như nhau giúp kiểm rõ tác động của nước ngọt và đất.', 'Washing and drying half, re-weighing both to 50\u00A0kg, and melting identically isolates the dirt and soda effect.')
              },
              {
                text: q('Nghi nước ngọt làm nhôm bay hơi; đổ nước vào mẻ trái xem giảm không', 'Suspect soda makes aluminum evaporate; add water to left lot to test'),
                correct: false,
                feedback: q('Đưa lon ướt vào lò nhôm nóng có an toàn không, và nhôm có bốc hơi ở 730\u00A0°C không?', 'Is putting wet cans into molten aluminum safe, and does aluminum evaporate at 730\u00A0°C?')
              },
              {
                text: q('Nghi mẻ phải có toàn lon giả không phải nhôm; vớt bớt khói đóng vào bình rồi cân xem có nặng đúng 8\u00A0kg không', 'Suspect the right lot has fake cans; trap smoke in a jar and weigh it to check for 8\u00A0kg'),
                correct: false,
                feedback: q('Nếu là lon giả thì sao mẻ phải vẫn ra 39\u00A0kg nhôm? Đóng khói vô bình có dễ không?', 'If the cans were fake, why did the right lot still give 39\u00A0kg? Is bottling smoke practical?')
              },
              {
                text: q('Nghi lò bên phải bị hở nhiệt; tăng lửa mẻ phải nấu thêm 2 giờ nữa xem lượng nhôm có tăng lại thành 47\u00A0kg không', 'Suspect heat leaked from the right furnace; melt the right lot 2 hours longer to see if yield returns to 47\u00A0kg'),
                correct: false,
                feedback: q('Hai mẻ nấu chung một lò; vậy hở nhiệt có làm riêng mẻ phải ra ít hơn không?', 'Both lots used the same furnace; could a heat leak lower only the right lot?')
              }
            ],
            hint: q('Cân được 50\u00A0kg thì cả 50\u00A0kg đó có phải đều là nhôm không? Làm sao biết chắc?', 'The scale says 50\u00A0kg; is all of it aluminum? How could you be sure?'),
            explain: q(
              'Nước ngọt đọng và đất bám đã chiếm một phần trong 50\u00A0kg ban đầu nên lượng nhôm thật ít hơn. Để kiểm tra, tách đôi cùng đống lon dơ, rửa sạch phơi khô một nửa, cân lại đủ 50\u00A0kg mỗi mẻ rồi nấu như nhau để so sánh.',
              'Leftover soda and dirt made up part of the starting 50\u00A0kg, leaving less actual aluminum. Split the dirty pile, wash and dry one half, re-weigh both to 50\u00A0kg, and melt identically to compare.'
            )
          },
          {
            id: 'c8nl-a2',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-nl-act',
            prompt: q(
              'Giả sử nhóm kĩ sư muốn biết nấu lâu hơn có sinh nhiều xỉ hơn không. Cách so nào công bằng nhất?',
              'Suppose engineers want to test whether melting longer creates more dross. Which test is fairest?'
            ),
            figure: { svg: D.figA2(), alt: q('Ba lò nấu nhôm trong 30 phút, 60 phút và 90 phút có lớp xỉ xám trắng trên mặt', 'Three aluminum furnaces heated for 30, 60, and 90 minutes with white-gray dross on top') },
            options: [
              {
                text: q('Nấu 30 phút ở 700\u00A0°C, 60 phút ở 750\u00A0°C và 90 phút ở 800\u00A0°C rồi cân lớp xỉ từng mẻ', 'Melt 30 min at 700\u00A0°C, 60 min at 750\u00A0°C, and 90 min at 800\u00A0°C, then weigh dross'),
                correct: false,
                feedback: q('Nếu vừa đổi thời gian vừa tăng nhiệt độ, sao biết xỉ tăng là do nấu lâu hơn?', 'If both time and temperature change together, how do you know extra dross came from time?')
              },
              {
                text: q('Cùng loại, khối lượng, nhiệt độ, đổi 30, 60, 90 phút, cân xỉ 3 mẻ mỗi mức', 'Same cans, mass, and heat, varying 30, 60, 90 min, weighing dross, 3 lots each'),
                correct: true,
                feedback: q('Giữ nguyên loại lon, khối lượng và nhiệt độ, chỉ đổi thời gian và lặp 3 mẻ mỗi mức cho kết quả tin cậy.', 'Holding can type, mass, and temperature steady while varying only time across 3 batches each gives fair data.')
              },
              {
                text: q('Nấu mẻ lon sạch 30 phút, mẻ lon dính đất 60 phút, mẻ lon dính nước 90 phút rồi cân lớp xỉ', 'Melt clean cans 30 min, dirty cans 60 min, and wet cans 90 min, then weigh the dross'),
                correct: false,
                feedback: q('Ba mẻ có độ sạch khác nhau hoàn toàn — vậy có tách được riêng ảnh hưởng của thời gian nấu không?', 'The three lots have totally different cleanliness—does that isolate heating time alone?')
              },
              {
                text: q('Chỉ nấu một mẻ 90 phút, thấy có xỉ là đủ kết luận', 'Run just one 90-minute batch; seeing dross proves it'),
                correct: false,
                feedback: q('Không có mẻ 30 phút hay 60 phút để đối chiếu thì sao biết 90 phút sinh nhiều hơn hay ít hơn?', 'Without 30-minute or 60-minute batches to compare, how do you know 90 minutes made more?')
              }
            ],
            hint: q('Chỉ nên thay đổi yếu tố duy nhất nào giữa các mẻ, và mỗi mức thời gian nên lặp mấy mẻ?', 'Which single factor should vary across batches, and how many batches should be repeated per level?'),
            explain: q(
              'Muốn so công bằng, cần giữ cùng loại lon, cùng khối lượng và cùng nhiệt độ lò, chỉ thay đổi thời gian 30, 60, 90 phút, cân lượng xỉ và lặp 3 mẻ cho mỗi mức.',
              'For a fair test, keep can type, mass, and furnace temperature identical, vary only time at 30, 60, and 90 minutes, weigh the dross, and run 3 batches per level.'
            )
          },
          {
            id: 'c8nl-a3',
            type: 'open',
            kind: 'explain',
            skill: 'c8-nl-act',
            prompt: q(
              'Em nhỏ coi video trên mạng rồi đòi nấu lon trong bếp để đúc đồ chơi. Con trả lời em thế nào?',
              'Your younger sibling watches an online video and wants to melt cans on the kitchen stove to cast toys. What do you tell them?'
            ),
            figure: { svg: D.figA3(), alt: q('Lon nhôm cũ bên cạnh bếp nhà và câu hỏi con nói gì với em', 'Old aluminum can next to a kitchen stove asking what to tell a younger sibling') },
            points: [
              q('Ngăn ngay: nhôm lỏng trên 660\u00A0°C gây phỏng nặng, gặp nước bắn tung toé.', 'Stop them: molten aluminum over 660\u00A0°C causes severe burns and splatters on water.'),
              q('Lớp sơn ngoài lon cháy trong bếp tạo ra khói độc hại.', 'Burning paint on cans indoors releases toxic smoke.'),
              q('Ở nhà chỉ rửa sạch, để ráo, gom bán ve chai hay bỏ đúng thùng tái chế.', 'At home just rinse, dry, and sell to recyclers or use the recycling bin.')
            ],
            model: q(
              'Không được nấu lon ở nhà đâu em! Nhôm chảy nóng trên 660\u00A0°C, văng một giọt là phỏng nặng, đụng chút nước còn bắn tung toé, sơn cháy lại ra khói độc. Mình chỉ rửa sạch, để ráo rồi gom bán cô ve chai hay bỏ đúng thùng tái chế cho nhà máy xử lí thôi.',
              'Never melt cans at home! Molten aluminum is over 660\u00A0°C—one drop causes severe burns, any water makes it splatter, and burning paint gives off toxic smoke. Let us just rinse, dry, and send them to a recycling bin or scrap collector.'
            ),
            explain: q(
              'Câu trả lời tốt nêu đủ ba ý: nhôm lỏng trên 660\u00A0°C gây phỏng nặng và bắn tung toé khi gặp nước; sơn cháy sinh khói độc; ở nhà chỉ rửa sạch, để ráo và gom đúng chỗ tái chế.',
              'A strong reply covers three points: molten aluminum over 660\u00A0°C causes severe burns and splatters with water; burning paint makes toxic smoke; at home just rinse, dry, and recycle properly.'
            ),
            hint: q('Nhôm lỏng nóng cỡ nào, gặp nước và sơn cháy nguy hiểm ra sao, còn ở nhà mình nên làm gì với lon cũ?', 'How hot is molten aluminum, what happens with water or burning paint, and what should you do with old cans at home?')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: gom 10 lon rỗng đã rửa sạch (hoặc 10 vỏ hộp kim loại), dùng một nam châm nhỏ chia thành hai nhóm hút và không hút; ghi bảng; cân nhóm không hút bằng cân bếp; viết 2 câu nói nhóm nào có thể nấu lại thành lon nhôm và vì sao.',
          'At-home mission: collect 10 clean empty cans (or 10 metal tins), use a small magnet to sort them into attracted and non-attracted groups; make a table; weigh the non-attracted group on a kitchen scale; write 2 sentences on which group can be remelted into aluminum cans and why.'
        )
      },

      review: {
        cards: [
          { id: 'c8nl-r1', front: q('Vì sao nấu lại lon nhôm cũ đỡ tốn năng lượng hơn làm nhôm từ quặng?', 'Why does remelting old cans use far less energy than making aluminum from ore?'), back: q('Lon cũ đã là kim loại nhôm nên chỉ cần nóng chảy (biến đổi vật lí), không tốn nhiều điện tách oxygen như quặng.', 'Old cans are already metal, needing only melting (physical change) instead of huge electricity to separate oxygen.') },
          { id: 'c8nl-r2', front: q('Theo Viện Nhôm Quốc tế, làm 1 tấn nhôm từ quặng và nấu lại chênh năng lượng cỡ nào?', 'Per the International Aluminium Institute, how does energy per tonne compare?'), back: q('Từ quặng tốn khoảng 186\u00A0GJ, còn nấu từ nhôm cũ chỉ khoảng 8,3\u00A0GJ (tiết kiệm hơn 95%).', 'From ore takes about 186\u00A0GJ, while remelting takes only about 8.3\u00A0GJ (saving over 95%).') },
          { id: 'c8nl-r3', front: q('Nhôm tinh khiết nóng chảy ở nhiệt độ nào?', 'At what temperature does pure aluminum melt?'), back: q('Khoảng 660\u00A0°C (lon nhôm là hợp kim nên nhiệt độ nóng chảy lệch chút ít).', 'About 660\u00A0°C (can aluminum is an alloy so its melting point differs slightly).') },
          { id: 'c8nl-r4', front: q('Tính khối lượng Al₂O₃ sinh ra từ khối lượng Al theo phương trình 4Al + 3O₂ → 2Al₂O₃ thế nào?', 'How do you find Al₂O₃ mass from Al mass using 4Al + 3O₂ → 2Al₂O₃?'), back: q('Tìm số mol Al, chia 2 theo tỉ lệ 4 : 2 để ra số mol Al₂O₃, rồi nhân với khối lượng mol 102\u00A0g/mol.', 'Find Al moles, divide by 2 using the 4 : 2 ratio for Al₂O₃ moles, then multiply by molar mass 102\u00A0g/mol.') },
          { id: 'c8nl-r5', front: q('Cần nhớ nguyên tắc an toàn gì khi tiếp xúc với lon nhôm cũ ở nhà?', 'What safety rules apply when handling old aluminum cans at home?'), back: q('Tránh mép cắt bén, không đốt hay nấu lon ở nhà; gom lon cần có người lớn và mang găng.', 'Avoid sharp cut edges, never burn or melt cans at home; wear gloves with an adult when collecting.') }
        ]
      },

      summary: {
        figure: { svg: D.summary(), alt: q('Sơ đồ tóm tắt: lon nhôm cũ nấu lại tốn 8,3 GJ mỗi tấn và nhôm nóng chảy ở 660 độ C', 'Summary diagram: old aluminum can remelting at 8.3 GJ per tonne and melting at 660 C') },
        keyPoints: [
          { svg: D.kp1(), alt: q('Lò nấu chảy lon nhôm là biến đổi vật lí', 'Furnace melting aluminum cans as a physical change'), text: q('Nấu chảy lon nhôm cũ chỉ là biến đổi vật lí.', 'Melting old aluminum cans is only a physical change.') },
          { svg: D.kp2(), alt: q('So sánh khoảng 8,3 GJ với khoảng 186 GJ mỗi tấn nhôm', 'Comparison of about 8.3 GJ versus 186 GJ per tonne'), text: q('Nấu lại tốn khoảng 8,3\u00A0GJ/tấn, thấp hơn nhiều 186\u00A0GJ từ quặng.', 'Remelting takes ~8.3\u00A0GJ/t versus ~186\u00A0GJ from ore.') },
          { svg: D.kp3(), alt: q('Phương trình 4Al cộng 3O2 tạo 2Al2O3 để tính mol ra gam', 'Equation 4Al plus 3O2 gives 2Al2O3 to convert moles to grams'), text: q('Tính gam oxide: đổi ra mol rồi dùng tỉ lệ phương trình.', 'For oxide mass: find moles then use the equation ratio.') },
          { svg: D.ch1c(), alt: q('Lon nhôm cũ qua lò nấu và đúc thành thỏi nhôm mới', 'Old can melted and cast into a new aluminum ingot'), text: q('Rửa sạch, gom lon đúng chỗ; không tự đốt hay nấu lon.', 'Rinse and recycle cans properly; never burn or melt them.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Ôn lại cách phân biệt biến đổi vật lí và biến đổi hoá học.', 'Review how to tell physical changes from chemical changes.') },
          { lesson: 'c8-conservation', note: q('Ôn lại định luật bảo toàn khối lượng và tỉ lệ phương trình.', 'Review conservation of mass and chemical equation ratios.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'Mun ham học', verified: '2027-01-01', title: q('Tái chế lon nhôm trong nhà máy', 'Recycling aluminum cans in a factory (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=NfUxRNz8aLw' },
      { kind: 'video', lang: 'en', source: 'GreenTechBit', verified: '2027-01-01', title: q('Từ lon cũ tới món mới (tiếng Anh)', 'From soda can to new product'), url: 'https://www.youtube.com/watch?v=sL4BbMovgnw' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
