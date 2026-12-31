/*
 * c8-can-liner — Lon nước ngọt: sao bên trong phải tráng một lớp?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Tạp chí ACS Food Science & Technology, 2026, https://pubs.acs.org/afsthl/article/6/3/746/5072355/Corrosion-Inhibition-in-Aluminum-Beverage-Cans [trích]: nhôm trần dễ bị ăn mòn ở pH thấp; nhôm tác dụng với acid tạo khí hydrogen; màng lót dày 1–10 µm.
 * - Viện Công nghệ Thực phẩm Brazil (ITAL), http://repositorio.ital.sp.gov.br/jspui/bitstream/123456789/355/1/Characterization%20of%20Carbonated%20Beverages....pdf [trích]: nước cola đo được pH 2,49; lớp oxide của nhôm không bền khi pH dưới 4,5.
 * - Food Packaging Forum, https://foodpackagingforum.org/wp-content/uploads/2016/12/FPF_Dossier11_can-coatings-1.pdf [trích]: vách lon nhôm dày khoảng 0,1 mm; đồ chua làm kim loại bị ăn mòn, lon rỉ; lon hai mảnh được dập, kéo vách rồi mới tráng.
 * - phanmemnho, https://www.youtube.com/watch?v=rT0TIlfvyII [đọc lời thoại, tiếng Việt]: chuyện nhôm từng đắt ngang vàng; lớp oxide che nhôm; nhôm gặp acid; trong lon phải tráng màng để nước chua không chạm nhôm.
 * - Chemteacherphil, https://www.youtube.com/watch?v=pGZyT9vGraw [đọc lời thoại, tiếng Anh]: thầy hoá làm tan vỏ nhôm trong phòng thí nghiệm, còn lại túi màng trong suốt giữ nước ngọt (chỉ xem, không làm theo).
 * Các con số trong trò chơi và đề bài là số giả sử để luyện tập, ngoại trừ hai số thật có nguồn nêu trên.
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

  const D = {
    hook() {
      let s = '';
      s += rect(40, 22, 92, 128, { rx: 10, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2.2 });
      s += rect(48, 30, 76, 112, { rx: 6, fill: '#fef08a', opacity: 0.6, stroke: '#ea580c', 'stroke-width': 2 });
      s += line(132, 26, 132, 146, { stroke: '#f8fafc', 'stroke-width': 3 });
      s += line(136, 86, 198, 86, { stroke: '#ea580c', 'stroke-width': 2, 'stroke-dasharray': '5 3' });
      s += rect(206, 28, 160, 116, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(226, 52, 120, 20, { rx: 4, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.6 });
      s += rect(226, 80, 120, 14, { rx: 3, fill: '#fef08a', stroke: '#ea580c', 'stroke-width': 1.6 });
      s += same(286, 128, '?', '#dc2626', 28);
      s += lab(96, 192, 'Lon cắt dọc', 'Cut can', '#334155');
      s += lab(286, 192, 'Lớp mỏng này?', 'This coat?', '#b45309');
      return card(s, 240);
    },

    ch1a() {
      let s = '';
      s += rect(136, 22, 128, 122, { rx: 10, fill: '#d9a07e', opacity: 0.78, stroke: '#475569', 'stroke-width': 2 });
      s += same(176, 75, 'H⁺', '#991b1b', 22);
      s += same(224, 111, 'H⁺', '#991b1b', 22);
      s += lab(200, 192, 'Nước ngọt có acid', 'Drink holds acid', '#334155');
      return card(s, 240);
    },

    ch1b() {
      let s = '';
      s += rect(68, 28, 106, 112, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(68, 28, 16, 112, { rx: 2, fill: '#94a3b8' });
      s += line(186, 84, 214, 84, { stroke: '#475569', 'stroke-width': 2.5 });
      s += rect(226, 28, 106, 112, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(279, 91, 'H⁺', '#b91c1c', 22);
      s += lab(200, 192, 'Acid làm tan oxide', 'Acid dissolves oxide', '#334155');
      return card(s, 240);
    },

    ch1c() {
      let s = '';
      s += rect(136, 24, 128, 118, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8 });
      s += circle(176, 60, 6, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.6 });
      s += circle(202, 86, 7, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.6 });
      s += circle(226, 112, 6, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.6 });
      s += lab(200, 192, 'Sinh khí hydrogen', 'Forms H₂ gas', '#334155');
      return card(s, 240);
    },

    ch1d() {
      let s = '';
      s += rect(108, 24, 184, 118, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(136, 24, 18, 118, { fill: '#fef08a', stroke: '#ea580c', 'stroke-width': 1.8 });
      s += rect(154, 24, 138, 118, { rx: 6, fill: '#d9a07e', opacity: 0.72 });
      s += same(224, 91, 'H⁺', '#991b1b', 22);
      s += lab(200, 192, 'Màng ngăn acid', 'Liner blocks acid', '#92400e');
      return card(s, 240);
    },

    realNum() {
      let s = '';
      s += lab(200, 30, 'Hai con số thật', 'Two real numbers', '#0f172a');
      s += rect(16, 62, 368, 58, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 86, 'Màng dày 1–10 µm', 'Liner 1–10 µm', '#92400e');
      s += rect(16, 132, 368, 58, { rx: 8, fill: '#fee2e2', stroke: '#dc2626', 'stroke-width': 1.8 });
      s += lab(200, 154, 'Cola có pH ~2,5', 'Cola pH ~2.5', '#991b1b');
      return card(s, 208);
    },

    ch2a() {
      let s = '';
      s += rect(28, 30, 344, 110, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(200, 76, '2Al + 6HCl →', '#0f172a', 22);
      s += same(200, 114, '2AlCl₃ + 3H₂', '#1d4ed8', 22);
      s += lab(200, 186, 'Tỉ lệ mol 2 : 3', 'Mole ratio 2 : 3', '#334155');
      return card(s, 236);
    },

    ch2b() {
      let s = '';
      s += rect(22, 42, 96, 76, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(70, 78, 'gam Al', 'g Al', '#0f172a');
      s += line(124, 80, 144, 80, { stroke: '#475569', 'stroke-width': 2.5 });
      s += rect(152, 42, 96, 76, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 84, 'mol H₂', 'H₂ mol', '#1d4ed8', 22);
      s += line(254, 80, 274, 80, { stroke: '#475569', 'stroke-width': 2.5 });
      s += rect(282, 42, 96, 76, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(330, 78, 'gam H₂', 'g H₂', '#0f172a');
      s += lab(200, 174, 'Ba bước tính khí', 'Three gas steps', '#334155');
      return card(s, 224);
    },

    ch2c() {
      let s = '';
      s += rect(16, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(103, 82, 'Số tháng', 'Months', '#0f172a');
      s += rect(210, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(297, 82, 'Tiền/lon', 'Cost/can', '#0f172a');
      s += lab(200, 186, 'Xét đủ hai cột', 'Check both rules', '#334155');
      return card(s, 236);
    },

    summary() {
      let s = '';
      s += rect(14, 26, 100, 110, { rx: 8, fill: '#d9a07e', opacity: 0.78, stroke: '#475569', 'stroke-width': 1.8 });
      s += same(64, 89, 'H⁺', '#991b1b', 22);
      s += rect(128, 26, 100, 110, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(128, 26, 18, 110, { fill: '#fef08a', stroke: '#ea580c', 'stroke-width': 1.6 });
      s += rect(242, 26, 144, 110, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(314, 88, '1–10 µm', '#92400e', 22);
      s += lab(200, 186, 'Màng lót che nhôm', 'Liner shields can', '#334155');
      return card(s, 236);
    },

    figC1() {
      let s = '';
      s += rect(52, 24, 92, 116, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += rect(60, 32, 76, 100, { rx: 5, fill: '#d9a07e', opacity: 0.78, stroke: '#ea580c', 'stroke-width': 2.2 });
      s += line(134, 72, 138, 88, { stroke: '#475569', 'stroke-width': 3.5 });
      s += rect(256, 24, 92, 116, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += rect(264, 32, 76, 100, { rx: 5, fill: '#d9a07e', opacity: 0.78, stroke: '#ea580c', 'stroke-width': 2.2 });
      s += lab(200, 192, 'Sao lon trái rịn?', 'Why left leaks?', '#1d4ed8');
      return card(s, 240);
    },

    figC2() {
      let s = '';
      [84, 200, 316].forEach((cx, i) => {
        const phs = ['pH 2', 'pH 3', 'pH 4'];
        s += rect(cx - 34, 24, 68, 92, { rx: 7, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
        s += rect(cx - 30, 54, 60, 58, { rx: 4, fill: '#d9a07e', opacity: 0.65 });
        s += rect(cx - 10, 62, 20, 42, { rx: 2, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.5 });
        s += same(cx, 146, phs[i], '#334155', 22);
      });
      s += lab(200, 192, 'Cách đo nào chắc?', 'Which test fits?', '#1d4ed8');
      return card(s, 240);
    },

    figP1() {
      let s = '';
      s += rect(28, 30, 148, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(48, 68, 108, 28, { rx: 4, fill: '#94a3b8', stroke: '#475569', 'stroke-width': 1.6 });
      s += rect(48, 64, 108, 8, { rx: 2, fill: '#3b82f6' });
      s += rect(224, 30, 148, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(244, 68, 108, 28, { rx: 4, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.6 });
      s += rect(244, 64, 108, 8, { rx: 2, fill: '#fef08a', stroke: '#ea580c', 'stroke-width': 1.4 });
      s += lab(200, 186, 'Hai lớp giống gì?', 'How both match?', '#1d4ed8');
      return card(s, 236);
    },

    figP2() {
      let s = '';
      s += rect(44, 28, 86, 114, { rx: 10, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += rect(54, 38, 66, 94, { rx: 5, fill: '#d9a07e', opacity: 0.72, stroke: '#ea580c', 'stroke-width': 2 });
      s += circle(80, 72, 4.5, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.4 });
      s += circle(96, 94, 4.5, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.4 });
      s += rect(166, 36, 198, 96, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(265, 82, 'Màng giữ gas?', 'Liner holds gas?', '#334155');
      s += lab(200, 192, 'Phúc nhầm ở đâu?', 'Where is error?', '#1d4ed8');
      return card(s, 240);
    },

    figP3() {
      let s = '';
      s += rect(52, 24, 92, 114, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += rect(60, 44, 76, 86, { rx: 5, fill: '#bae6fd', opacity: 0.75 });
      s += same(98, 96, 'pH 7', '#0f172a', 22);
      s += rect(256, 24, 92, 114, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += rect(264, 44, 76, 86, { rx: 5, fill: '#d9a07e', opacity: 0.75 });
      s += same(302, 96, 'H⁺', '#dc2626', 22);
      s += lab(200, 192, 'Sau 1 tháng ra sao?', 'After 1 month?', '#1d4ed8');
      return card(s, 240);
    },

    figP4() {
      let s = '';
      s += same(200, 34, '2Al + 6HCl → 2AlCl₃ + 3H₂', '#0f172a', 22);
      s += rect(20, 52, 112, 98, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(76, 76, '5,4 g', '5.4 g', '#0f172a', 22);
      s += same(76, 134, 'Al = 27', '#475569', 22);
      s += rect(144, 52, 112, 98, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(200, 86, '2 : 3', '#0f172a', 22);
      s += same(200, 134, 'H = 1', '#475569', 22);
      s += rect(268, 52, 112, 98, { rx: 8, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 1.8 });
      s += same(324, 108, '? g H₂', '#1d4ed8', 22);
      s += lab(200, 194, 'Khối lượng H₂?', 'Mass of H₂?', '#334155');
      return card(s, 244);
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
      s += lab(62, 38, 'Màng', 'Liner', '#0f172a');
      s += lab(186, 38, 'Tháng', 'Months', '#0f172a');
      s += lab(322, 38, 'Đồng', 'VND', '#0f172a');
      const rows = [
        ['A', '24', '90'],
        ['B', '3', '10'],
        ['C', '18', '30'],
        ['D', '6', '70']
      ];
      rows.forEach((r, i) => {
        const y = 78 + i * 44;
        s += rect(12, y, 376, 38, { rx: 5, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.4, class: 'liner-row' });
        s += same(62, y + 27, r[0], '#0f172a', 22);
        s += same(186, y + 27, r[1], '#334155', 22);
        s += same(322, y + 27, r[2], '#334155', 22);
      });
      s += lab(200, 286, 'Chọn loại nào?', 'Which liner?', '#1d4ed8');
      return card(s, 336);
    },

    figA1() {
      let s = '';
      s += path('M 36 88 Q 96 146 156 88 Z', { fill: '#d9a07e', stroke: '#475569', 'stroke-width': 2 });
      s += rect(32, 78, 128, 12, { rx: 3, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.6 });
      s += path('M 244 88 Q 304 146 364 88 Z', { fill: '#f1f5f9', stroke: '#475569', 'stroke-width': 2 });
      s += rect(240, 78, 128, 12, { rx: 3, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.6 });
      s += lab(200, 192, 'Nước me hay cơm?', 'How to test?', '#1d4ed8');
      return card(s, 240);
    },

    figA2() {
      let s = '';
      [84, 200, 316].forEach((cx, i) => {
        const lbls = ['2 µm', '5 µm', '8 µm'];
        const ws = [4, 8, 12];
        s += rect(cx - 32, 24, 64, 92, { rx: 7, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8 });
        s += rect(cx - 26, 30, ws[i], 80, { fill: '#fef08a', stroke: '#ea580c', 'stroke-width': 1.4 });
        s += same(cx, 146, lbls[i], '#334155', 22);
      });
      s += lab(200, 192, 'So sao công bằng?', 'Fair test?', '#1d4ed8');
      return card(s, 240);
    },

    figA3() {
      let s = '';
      s += rect(20, 30, 164, 108, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(102, 82, 'Thông cống', 'Cleaner', '#334155');
      s += rect(216, 30, 164, 108, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(298, 82, 'Lon nhôm', 'Can', '#334155');
      s += lab(200, 192, 'Con nói gì với em?', 'What to say?', '#1d4ed8');
      return card(s, 240);
    },

    kp1() {
      let s = '';
      s += rect(44, 34, 116, 100, { rx: 8, fill: '#d9a07e', opacity: 0.78, stroke: '#475569', 'stroke-width': 1.8 });
      s += same(102, 91, 'H⁺', '#991b1b', 22);
      s += rect(240, 34, 116, 100, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8 });
      s += circle(284, 72, 6, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.5 });
      s += circle(312, 94, 6, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.5 });
      s += lab(200, 186, 'Acid ăn nhôm', 'Acid corrodes', '#334155');
      return card(s, 236);
    },

    kp2() {
      let s = '';
      s += rect(60, 32, 280, 104, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(60, 32, 24, 104, { rx: 2, fill: '#fef08a', stroke: '#ea580c', 'stroke-width': 1.6 });
      s += rect(84, 32, 256, 104, { rx: 6, fill: '#d9a07e', opacity: 0.72 });
      s += lab(212, 82, 'Màng 1–10 µm', 'Liner 1–10 µm', '#78350f');
      return card(s, 176);
    },

    kp3() {
      let s = '';
      s += same(200, 74, '2Al + 6HCl → 2AlCl₃ + 3H₂', '#0f172a', 22);
      s += lab(200, 134, 'Tính mol, chọn màng', 'Moles & liner', '#475569');
      return card(s, 184);
    }
  };

  KL.registerLesson({
    id: 'c8-can-liner',
    version: 1,
    minutes: 30,
    subject: 'chemistry',
    grade: 8,
    title: q('Lon nước ngọt: sao bên trong phải tráng một lớp?', 'Drink cans: why the hidden coat inside?'),
    summary: q(
      'Bài mở rộng Acid: vì sao vỏ lon nhôm bóng loáng vẫn cần thêm một lớp áo mỏng che bên trong?',
      'Acid extension: why does a shiny aluminum drink can still need a thin hidden coat on the inside?'
    ),
    terms: [
      q('acid', 'acid'),
      q('pH', 'pH'),
      q('khí hydrogen', 'hydrogen gas'),
      q('màng lót', 'can liner')
    ],
    steps: {
      hook: {
        scenario: q(
          'Uống xong lon nước cam, chú Út cắt dọc cái lon làm đồ chơi. Mặt ngoài in hình, mép cắt sáng loáng. Mặt trong lại hơi mờ, sờ trơn trơn, cạo nhẹ thấy lớp gì mỏng tang.',
          'After finishing an orange soda, Uncle Ut slices the can open to make a toy. The cut edge shines, yet the inside looks dull, feels slick, and peels a paper-thin film.'
        ),
        prompt: q('Theo con, lớp mỏng trơn bên trong lon nhôm có vai trò chính là gì?', 'What do you think is the main job of that thin slick layer inside the can?'),
        figure: { svg: D.hook(), alt: q('Lon nhôm cắt dọc phóng to lớp màng mỏng bên trong', 'Cut-open aluminum can zooming in on the thin inner liner') },
        options: [
          { text: q('Làm vỏ lon nặng hơn để đứng thật vững trên bàn', 'Make the can heavier so it stands really steady') },
          { text: q('Che mặt nhôm khỏi chạm trực tiếp vào đồ uống', 'Keep the drink from touching the aluminum wall') },
          { text: q('Giúp màu sơn in bên ngoài bền và sáng hơn lâu dài', 'Keep the printed colors outside brighter for longer') },
          { text: q('Làm nước ngọt trong lon lạnh nhanh hơn khi ướp đá', 'Make the soda chill faster when packed in ice') }
        ],
        answer: 1,
        reveal: q('Nước ngọt có vị chua vì chứa acid. Acid gặp nhôm sẽ tác dụng, tạo muối nhôm tan và khí hydrogen, khiến nước có vị lạ. Lớp màng nhựa mỏng ngăn nước chua chạm nhôm.', 'Soft drinks taste sour because they contain acid. Acid reacts with aluminum, making a dissolved aluminum salt and hydrogen gas, so the drink tastes odd. The thin plastic liner keeps the sour drink off the metal.')
      },

      explore: {
        intro: q(
          'Thử đoán trước khi xem kết quả ở hai trò nhỏ dưới đây. Các con số khối lượng trong trò 1 là số giả sử để con luyện so sánh.',
          'Predict before checking results in the two mini-games below. Mass numbers in Game 1 are assumed values for practice.'
        ),
        widget: 'c8-can-liner/lab',
        tasks: [
          { id: 'c8ln-t1', auto: true, text: q('Trò "Lá nhôm mất nhiều hơn hay ít hơn?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "Does the aluminum foil lose more or less?": get 4 cases right on the first try.') },
          { id: 'c8ln-t2', auto: true, text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "What does this clue say?": get 4 cases right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao lon nhôm cần lớp màng bên trong?', 'Why does an aluminum can need an inner liner?'),
            items: [
              { svg: D.ch1a(), alt: q('Nước ngọt chứa hạt acid H+', 'Soft drink holding acid H+ particles'), text: q('Nước ngọt có vị chua vì chứa acid; nước cola đo được pH khoảng 2,5.', 'Soft drinks contain acid; a cola drink measures around pH 2.5.') },
              { svg: D.ch1b(), alt: q('Nước chua làm tan lớp oxide mỏng trên nhôm', 'Acidic drink dissolving the thin oxide skin on aluminum'), text: q('Mặt nhôm có sẵn lớp aluminium oxide rất mỏng, nhưng nước đủ chua làm lớp đó tan dần.', 'Aluminum carries a tiny oxide skin, yet acidic drinks slowly dissolve it away.') },
              { svg: D.ch1c(), alt: q('Nhôm gặp acid tạo bọt khí hydrogen', 'Aluminum reacting with acid to make hydrogen bubbles'), text: q('Acid chạm nhôm trần sẽ phản ứng, tạo muối nhôm tan và khí hydrogen làm nước có vị lạ.', 'Acid hitting bare aluminum reacts into dissolved salt and hydrogen gas, spoiling the taste.') },
              { svg: D.ch1d(), alt: q('Lớp màng nhựa ngăn nước ngọt chạm mặt nhôm', 'Plastic liner separating acidic drink from aluminum'), text: q('Nhà máy phun màng nhựa mỏng khoảng 1–10 µm vào mặt trong rồi sấy khô để ngăn tiếp xúc.', 'Factories spray a 1–10 µm plastic liner inside and dry it to block contact.') }
            ]
          },
          {
            type: 'figure',
            svg: D.realNum(),
            alt: q('Hai số thật có nguồn: màng lót dày 1 đến 10 micromet và cola có pH khoảng 2,5', 'Two real sourced numbers: 1 to 10 micrometer liner and cola around pH 2.5')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Mặt trong lon là nhôm đánh bóng?” Không: lớp trơn hơi mờ bên trong là màng nhựa trong suốt rất mỏng phủ kín lên nhôm.', '“Is the inside polished aluminum?” No: that slick, slightly dull layer is a very thin clear plastic liner coating the aluminum.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Nước ngọt thì không thể có acid?” Không: vị ngọt đậm của đường che bớt vị chua, chứ nước ngọt vẫn có acid rõ rệt.', '“Sweet soda cannot have acid?” No: heavy sweetness from sugar hides the sourness, yet soft drinks still hold plenty of acid.')
          },
          {
            type: 'check',
            question: {
              id: 'c8ln-c1',
              type: 'mcq',
              kind: 'explain',
              skill: 'c8-ln-why',
              prompt: q(
                'Giả sử hai lon giống nhau đựng cùng nước chua; màng lon trái bị xước nhỏ trước khi rót. Sau 3 tháng lon trái rịn ngay chỗ đó; vì sao?',
                'Suppose two identical cans hold the same sour drink; the left liner has a tiny scratch. After 3 months it leaks right there; why?'
              ),
              figure: { svg: D.figC1(), alt: q('Hai lon nước chua, lon trái có vết xước nhỏ ở màng lót bên trong', 'Two cans of sour drink; left can has a tiny scratch in the inner liner') },
              options: [
                {
                  text: q('Nước ở vết xước lạnh hơn nên đông đặc làm nứt vỏ lon', 'Liquid at the scratch cools more and freezes to crack the can'),
                  correct: false,
                  feedback: q('Lon để ở nhiệt độ thường thì nước có đông đặc được không?', 'Can the drink freeze when the can sits at room temperature?')
                },
                {
                  text: q('Vết xước làm nắp lon hở dần nên nước chảy từ trên xuống', 'The scratch loosens the lid so liquid drips down from the top'),
                  correct: false,
                  feedback: q('Đề nói vết xước ở mặt trong thân lon và rịn đúng ngay chỗ đó, liên quan gì tới nắp?', 'The prompt says the scratch and leak are on the inner wall—why blame the lid?')
                },
                {
                  text: q('Tại vết xước, acid chạm được nhôm và ăn mòn dần tới thủng', 'At the scratch, acid reaches aluminum and slowly eats through'),
                  correct: true,
                  feedback: q('Mất lớp màng che ở đúng chỗ xước, acid chạm nhôm trần và ăn mòn dần qua vách mỏng.', 'Without the liner at that spot, acid hits bare aluminum and eats through the thin wall.')
                },
                {
                  text: q('Đường trong nước ngọt bám dày ở vết xước rồi đẩy bung vỏ nhôm', 'Sugar piles up at the scratch and pushes the aluminum wall open'),
                  correct: false,
                  feedback: q('Đường hoà tan có phản ứng ăn mòn kim loại nhôm không?', 'Does dissolved sugar react chemically to eat away aluminum?')
                }
              ],
              hint: q('Con so hai lon: ở đúng chỗ xước, thứ gì đang chạm vào thứ gì?', 'Compare the two cans: right at the scratch, what is touching what?'),
              explain: q(
                'Ở vết xước, lớp màng nhựa bị hở nên acid trong nước chạm trực tiếp vào nhôm. Phản ứng ăn mòn diễn ra ngay điểm đó cho tới khi thủng vách lon mỏng.',
                'Where the liner is scratched, acid touches bare aluminum directly. Corrosion focuses right at that spot until the thin wall leaks.'
              )
            }
          },
          {
            type: 'chain',
            title: q('Tính lượng khí và chọn màng hợp lí', 'Calculating gas mass and picking a good liner'),
            items: [
              { svg: D.ch2a(), alt: q('Phương trình hoá học nhôm tác dụng hydrochloric acid', 'Balanced chemical equation of aluminum with hydrochloric acid'), text: q('Khi nhôm tan trong dung dịch acid, viết phương trình hoá học để thấy tỉ lệ mol.', 'When aluminum dissolves in acid, write the balanced equation to see the mole ratio.') },
              { svg: D.ch2b(), alt: q('Ba bước đổi từ gam nhôm sang mol khí và gam khí H2', 'Three steps converting grams of Al to moles and grams of H2'), text: q('Đổi khối lượng nhôm sang số mol, suy ra số mol khí hydrogen rồi nhân khối lượng mol.', 'Convert aluminum mass to moles, find hydrogen moles, then multiply by its molar mass.') },
              { svg: D.ch2c(), alt: q('Hai tiêu chí chọn màng lót là độ bền theo tháng và chi phí', 'Two liner criteria: months of resistance and cost per can'), text: q('Khi chọn màng lót từ bảng, cần kiểm đồng thời độ bền theo tháng và chi phí mỗi lon.', 'When picking a liner from a table, check both acid-life months and cost per can.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Mép lon cắt ra bén như dao, việc cắt lon là của người lớn; không đụng chất thông cống và không trộn hoá chất trong nhà.', 'Cut can edges are razor-sharp—only adults cut cans; never touch drain cleaner or mix household chemicals.')
          },
          {
            type: 'check',
            question: {
              id: 'c8ln-c2',
              type: 'mcq',
              kind: 'real-world',
              skill: 'c8-ln-act',
              prompt: q(
                'Giả sử nhóm con muốn biết nước càng chua có ăn nhôm càng nhanh không. Cách thử nào chắc chắn nhất?',
                'Suppose your group wants to test whether more acidic water eats aluminum faster. Which test is most reliable?'
              ),
              figure: { svg: D.figC2(), alt: q('Ba li dung dịch pH 2, 3, 4 đều có lá nhôm cùng cỡ', 'Three cups at pH 2, 3, 4 each holding equal aluminum strips') },
              options: [
                {
                  text: q('Ba li pH 2, 3, 4 cùng cỡ lá nhôm, cùng nhiệt độ, thể tích; sau 3 ngày rửa khô, cân lại, lặp 3 lần', 'Three cups pH 2, 3, 4, same foil size, temp, volume; rinse, dry, weigh after 3 days, repeat 3 times'),
                  correct: true,
                  feedback: q('Chỉ đổi độ chua pH, giữ nguyên mọi yếu tố khác và đo khối lượng lặp lại cho kết quả đáng tin.', 'Changing only pH while controlling everything else and repeating weighings gives a fair result.')
                },
                {
                  text: q('Ngâm một lá nhôm vào li chua nhất, thấy bọt khí nổi đều trong 3 ngày là đủ kết luận ngay', 'Dip one aluminum strip in the sourest cup for 3 days; seeing steady bubbles is enough to conclude'),
                  correct: false,
                  feedback: q('Chỉ thử một li thì con lấy đâu ra mức ít chua hơn để so nhanh hay chậm?', 'With only one cup, what less-acidic cup can you compare speed against?')
                },
                {
                  text: q('Đặt li chua nhất ngoài nắng nóng, còn li ít chua hơn để trong tủ lạnh suốt 3 ngày cho rõ khác biệt', 'Put the sourest cup in hot sun and the milder cup in the fridge for 3 days to get a clearer contrast'),
                  correct: false,
                  feedback: q('Nếu vừa đổi pH vừa đổi nhiệt độ, sao biết cái nào làm nhôm tan nhanh hơn?', 'If both pH and temperature change, how do you tell which one sped up corrosion?')
                },
                {
                  text: q('Ngâm ba lá nhôm khác cỡ vào ba li pH 2, 3, 4 trong 3 ngày rồi nhìn mắt xem lá nào xỉn màu hơn', 'Soak three mismatched strips in pH 2, 3, 4 cups for 3 days and eyeball which one looks duller'),
                  correct: false,
                  feedback: q('Lá khác cỡ và chỉ nhìn màu bằng mắt có cho biết chính xác lượng nhôm mất đi không?', 'Do mismatched strip sizes and eyeballing color measure how much aluminum dissolved?')
                }
              ],
              hint: q('Muốn so ảnh hưởng của độ chua, mấy yếu tố còn lại phải giữ ra sao?', 'To test the effect of acidity alone, how should all other factors be kept?'),
              explain: q(
                'Thí nghiệm công bằng chỉ thay đổi độ chua (pH 2, 3, 4), giữ nguyên thể tích, nhiệt độ, loại acid và cỡ lá nhôm, rồi cân lại và lặp 3 lần.',
                'A fair test changes only pH (2, 3, 4), holds volume, temperature, acid type, and foil size constant, then weighs and repeats 3 times.'
              )
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c8ln-p1',
            type: 'mcq',
            kind: 'connect',
            skill: 'c8-ln-why',
            prompt: q(
              'Cổng sắt sơn kĩ để ngoài mưa 3 năm vẫn tốt, đoạn không sơn thì gỉ. Lớp sơn cổng sắt và lớp màng trong lon nhôm giống nhau ở điểm nào?',
              'A well-painted iron gate stays sound after 3 rainy years while bare spots rust. How are the gate paint and the can liner alike?'
            ),
            figure: { svg: D.figP1(), alt: q('So sánh lớp sơn trên cổng sắt và lớp màng lót trong lon nhôm', 'Comparing paint on an iron gate with the inner liner of an aluminum can') },
            options: [
              {
                text: q('Cả hai đều thấm sâu biến kim loại bên dưới thành một chất rắn mới cứng hơn hẳn', 'Both soak in and turn the metal underneath into a much harder new solid'),
                correct: false,
                feedback: q('Sơn hay màng chỉ nằm phủ bên ngoài, chúng có đổi bản chất kim loại bên trong không?', 'Paint and liner sit on top—do they change the metal underneath into a new solid?')
              },
              {
                text: q('Cả hai đều ngăn các chất gặp nhau nên phản ứng không xảy ra trên mặt kim loại', 'Both keep reactants apart so no reaction occurs on the metal surface'),
                correct: true,
                feedback: q('Sơn ngăn nước và oxygen chạm sắt; màng lót ngăn acid chạm nhôm — cùng một nguyên tắc ngăn tiếp xúc.', 'Paint blocks water and oxygen from iron; the liner blocks acid from aluminum—the same barrier idea.')
              },
              {
                text: q('Cả hai đều hút hết nước và khí xung quanh để bề mặt kim loại lúc nào cũng khô ráo', 'Both soak up all nearby water and gas so the metal stays completely dry'),
                correct: false,
                feedback: q('Trong lon đầy nước ngọt, lớp màng có hút hết nước ngọt vào trong nó không?', 'Inside a full drink can, does the thin liner soak up all the soda?')
              },
              {
                text: q('Cả hai đều làm kim loại tan chậm hơn ngay cả khi lớp phủ đã tróc và thủng lỗ', 'Both still slow metal loss down even after the coat peels and leaks'),
                correct: false,
                feedback: q('Khi lớp phủ đã bong tróc để lộ kim loại trần thì nó còn che được chỗ đó không?', 'Once a coating breaks and exposes bare metal, can it still shield that spot?')
              }
            ],
            hint: q('Con thử nghĩ: nếu bỏ lớp phủ đi, thứ gì sẽ chạm vào kim loại ở mỗi vật?', 'Imagine the coating gone: what would touch the metal in each object?'),
            explain: q(
              'Lớp sơn ngăn nước và oxygen tiếp xúc sắt; lớp màng lót ngăn acid tiếp xúc nhôm. Cả hai đều chặn phản ứng ăn mòn bằng cách ngăn chất tham gia gặp nhau.',
              'Paint blocks water and oxygen from reaching iron; the can liner blocks acid from reaching aluminum. Both stop corrosion by keeping reactants apart.'
            )
          },
          {
            id: 'c8ln-p2',
            type: 'mcq',
            kind: 'find-error',
            skill: 'c8-ln-why',
            prompt: q(
              'Bạn Phúc nói: "Tráng màng bên trong lon là để giữ gas; không có màng thì khí chui xuyên qua vỏ nhôm bay mất." Phúc nhầm ở chỗ nào?',
              'Phuc says: "The inner liner traps fizz; without it, gas escapes straight through the aluminum wall." Where is Phuc wrong?'
            ),
            figure: { svg: D.figP2(), alt: q('Lon nước ngọt và nhận định của bạn Phúc về việc giữ gas', 'Soda can next to Phuc claim about trapping fizz') },
            options: [
              {
                text: q('Nước ngọt đóng lon không hề có khí gas bên trong nên nhà máy chẳng cần giữ khí gì cả', 'Canned soft drinks hold no gas inside at all so factories never need to trap any gas'),
                correct: false,
                feedback: q('Mở lon nước ngọt có ga con có thấy tiếng xì và bọt khí nổi lên không?', 'When you pop open a soda can, do you hear a hiss and see bubbles rise?')
              },
              {
                text: q('Màng nhựa bên trong dày hơn vỏ nhôm nhiều lần nên chỉ lớp màng mới chịu nổi áp suất khí', 'The inner plastic liner is far thicker than aluminum so only it withstands gas pressure'),
                correct: false,
                feedback: q('Con coi lại hai con số thật ở phần giảng: màng dày cỡ nào so với vách lon?', 'Check the real numbers in the lesson: how thick is the liner next to the can wall?')
              },
              {
                text: q('Khí gas trong lon nặng hơn kim loại nhôm nên tự chìm xuống đáy chứ không thoát ra ngoài', 'Fizz gas inside the can is heavier than aluminum so it sinks to the bottom instead'),
                correct: false,
                feedback: q('Bọt khí trong li nước ngọt nổi lên mặt thoáng hay chìm xuống đáy?', 'Do soda bubbles rise to the surface or sink to the bottom?')
              },
              {
                text: q('Vỏ nhôm kín cùng nắp ghép chặt mới giữ gas; màng lót chỉ dùng để ngăn acid chạm mặt nhôm', 'Sealed aluminum wall and tight lid hold the gas; the liner stops acid from hitting aluminum'),
                correct: true,
                feedback: q('Vỏ kim loại kín không cho khí xuyên qua; lớp màng mỏng sinh ra để ngăn nước chua ăn mòn nhôm.', 'Solid sealed aluminum already blocks gas; the thin liner exists to stop acid from corroding the metal.')
              }
            ],
            hint: q('Con nghĩ tới bình gas hay ruột bánh xe: cái gì giữ khí? Vậy lớp màng lo việc gì khác?', 'Think of a gas bottle: what holds the gas in? So what other job could the liner do?'),
            explain: q(
              'Vỏ nhôm kín cùng nắp ghép chặt đã giữ kín khí gas. Nhiệm vụ của màng lót là ngăn acid trong đồ uống chạm trực tiếp vào mặt nhôm.',
              'The sealed aluminum body and crimped lid hold the gas in. The liner job is keeping acidic drink off the aluminum.'
            )
          },
          {
            id: 'c8ln-p3',
            type: 'mcq',
            kind: 'what-if',
            skill: 'c8-ln-why',
            prompt: q(
              'Giả sử một nhà máy rót nước uống tinh khiết, pH khoảng 7, vào lon nhôm quên tráng màng. So với rót nước chua, sau 1 tháng chuyện gì dễ thấy?',
              'Suppose a plant fills an unlined aluminum can with pure water at pH ~7. Compared with a sour drink, what is likely after 1 month?'
            ),
            figure: { svg: D.figP3(), alt: q('So sánh lon không màng đựng nước tinh khiết pH 7 với lon đựng nước chua', 'Comparing unlined can with pH 7 pure water versus sour drink') },
            options: [
              {
                text: q('Nhôm bị ăn mòn chậm hơn nhiều vì gần như không có acid và lớp oxide còn che chở', 'Aluminum corrodes far slower since there is almost no acid and the oxide coat holds'),
                correct: true,
                feedback: q('Ở pH khoảng 7, lớp aluminium oxide bền hơn nhiều nên vách nhôm ít bị ăn mòn hơn hẳn so với nước chua.', 'Near pH 7, the natural oxide skin stays intact, so corrosion is far slower than in acidic drinks.')
              },
              {
                text: q('Nước tinh khiết ăn thủng lon nhanh gấp đôi vì không có đường che mặt nhôm bên trong', 'Pure water eats through twice as fast because no sugar shields the aluminum wall inside'),
                correct: false,
                feedback: q('Chất ăn mòn nhôm trong nước ngọt là đường hay là acid?', 'Is it sugar or acid that corrodes aluminum in soft drinks?')
              },
              {
                text: q('Lon nước tinh khiết phồng to ngay tuần đầu vì nước lọc sinh rất nhiều khí hydrogen', 'The pure-water can swells in week one because plain water makes lots of hydrogen gas'),
                correct: false,
                feedback: q('Trong nước tinh khiết có thứ gì để tác dụng với nhôm mà sinh ra nhiều khí không?', 'Is there anything in pure water that would react with aluminum and make lots of gas?')
              },
              {
                text: q('Hai lon đều thủng lỗ y hệt nhau sau 1 tháng vì nước nào cũng làm tan lớp oxide nhôm', 'Both cans leak identically after 1 month because any water dissolves the oxide layer'),
                correct: false,
                feedback: q('Con nhớ lại: thứ gì làm tan lớp áo mỏng trên mặt nhôm? Hai loại nước có thứ đó như nhau không?', 'Remember what dissolves the thin skin on aluminum. Do both drinks hold the same amount of it?')
              }
            ],
            hint: q('Hai loại nước khác nhau ở điểm nào? Điểm đó có đụng tới mặt nhôm không?', 'How do the two drinks differ? Does that difference matter to the aluminum surface?'),
            explain: q(
              'Nước tinh khiết có pH khoảng 7 nên gần như không có acid để làm tan lớp aluminium oxide. Vì vậy lon nhôm không tráng màng bị ăn mòn chậm hơn rất nhiều so với khi đựng nước chua.',
              'Pure water near pH 7 lacks the acid needed to dissolve the natural aluminum oxide skin, so an unlined can corrodes much more slowly than with a sour drink.'
            )
          },
          {
            id: 'c8ln-p4',
            type: 'numeric',
            kind: 'compute',
            skill: 'c8-ln-act',
            prompt: q(
              'Giả sử trong phòng thí nghiệm, 5,4\u00A0g nhôm tan hết trong dung dịch hydrochloric acid: 2Al + 6HCl → 2AlCl₃ + 3H₂. Có bao nhiêu gam khí hydrogen sinh ra (Al = 27, H = 1)?',
              'Suppose in a lab, 5.4\u00A0g of aluminum dissolves fully in hydrochloric acid: 2Al + 6HCl → 2AlCl₃ + 3H₂. How many grams of hydrogen gas form (Al = 27, H = 1)?'
            ),
            figure: { svg: D.figP4(), alt: q('Sơ đồ tính khối lượng khí hydrogen từ 5,4 gam nhôm theo phương trình hoá học', 'Diagram for finding hydrogen gas mass from 5.4 g aluminum using the balanced equation') },
            answer: 0.6,
            tolerance: 0,
            unit: q('g', 'g'),
            commonErrors: [
              { value: 0.3, feedback: q('Số này là mol hay gam? Đề hỏi đơn vị nào?', 'Is that number in moles or in grams? Which unit does the question ask for?') },
              { value: 0.4, feedback: q('Theo phương trình, 2 mol Al sinh mấy mol H₂ — có bằng nhau không?', 'In the equation, 2 mol Al gives how many mol H₂—are they equal?') },
              { value: 1.2, feedback: q('Phương trình cho 3 mol khí ứng với mấy mol nhôm? Con đã dùng cả hai hệ số chưa?', 'In the equation, 3 moles of gas go with how many moles of aluminum? Did you use both numbers?') }
            ],
            hint: q('Phương trình so các chất theo mol hay theo gam? Vậy từ gam nhôm con phải đổi ra gì trước?', 'Does the equation compare moles or grams? So what must the grams of aluminum become first?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: đã đổi ra mol chưa, đã dùng đủ hai hệ số chưa, đáp án đang là mol hay gam?', 'Not yet. Ask: did you change to moles, use both numbers in front, and end in grams?'),
            explain: q(
              'Số mol nhôm là 5,4 : 27 = 0,2\u00A0mol. Theo phương trình, số mol khí H₂ là 0,2 × 3 : 2 = 0,3\u00A0mol. Khối lượng khí H₂ sinh ra là 0,3 × 2 = 0,6\u00A0g.',
              'Moles of Al = 5.4 / 27 = 0.2\u00A0mol. From the equation, moles of H₂ = 0.2 × 3 / 2 = 0.3\u00A0mol. Mass of H₂ = 0.3 × 2 = 0.6\u00A0g.'
            )
          },
          {
            id: 'c8ln-p5',
            type: 'order',
            kind: 'explain',
            skill: 'c8-ln-act',
            prompt: q(
              'Sắp đúng thứ tự 5 chặng sản xuất một lon nước ngọt nhôm hai mảnh từ tấm nhôm phẳng.',
              'Arrange the 5 stages of making a two-piece aluminum drink can from a flat aluminum sheet.'
            ),
            figure: { svg: D.figP5(), alt: q('Năm ô số trống từ 1 tới 5 để sắp các chặng làm lon', 'Five blank numbered boxes 1 to 5 for ordering can-making stages') },
            items: [
              { text: q('Dập tấm nhôm thành cái cốc nông', 'Punch the aluminum sheet into a shallow cup') },
              { text: q('Kéo vách cốc cho cao và mỏng thành thân lon', 'Draw the cup walls tall and thin into a can body') },
              { text: q('Rửa sạch dầu mỡ bám trong lòng lon', 'Wash oil and grease cleanly out of the can') },
              { text: q('Phun màng lót bên trong rồi sấy khô', 'Spray the inner liner and bake it dry') },
              { text: q('Rót nước ngọt vào lon rồi ghép kín nắp', 'Fill with soft drink and seal the lid tight') }
            ],
            hint: q('Con thử đóng vai cái lon: làm xong việc này thì việc nào mới làm được?', 'Pretend you are the can: once this is done, what can be done next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Thân lon phải được dập thành cốc, kéo vách cao mỏng, rửa sạch dầu mỡ để màng bám chắc, phun màng rồi sấy khô, cuối cùng mới rót nước ngọt và ghép nắp.',
              'The sheet is cupped, drawn tall, washed clean so the liner sticks, sprayed and dried, and only then filled and sealed.'
            )
          },
          {
            id: 'c8ln-p6',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-ln-act',
            prompt: q(
              'Giả sử bảng nêu 4 loại màng: chịu nước chua 3 tới 24 tháng, tiền tráng 10 tới 90 đồng mỗi lon. Xưởng cần chịu ít nhất 12 tháng, không quá 40 đồng mỗi lon; chọn loại nào?',
              'Suppose the table lists 4 liners: acid life 3 to 24 months, coating cost 10 to 90 VND per can. The plant needs at least 12 months and at most 40 VND per can; which fits?'
            ),
            figure: { svg: D.figP6(), alt: q('Bảng 4 loại màng lót A, B, C, D với số tháng chịu nước chua và tiền tráng mỗi lon', 'Table of 4 liners A, B, C, D with acid-life months and coating cost per can') },
            options: [
              {
                text: q('Màng A vì chịu được 24 tháng, lâu nhất cả bảng', 'Liner A because 24 months is the longest in the table'),
                correct: false,
                feedback: q('Màng A tốn 90 đồng mỗi lon — có vượt mức tối đa 40 đồng không?', 'Liner A costs 90 VND per can—does that exceed the 40 VND cap?')
              },
              {
                text: q('Màng B vì chỉ tốn 10 đồng mỗi lon, rẻ nhất cả bảng', 'Liner B because 10 VND per can is the cheapest option'),
                correct: false,
                feedback: q('Màng B chỉ chịu được 3 tháng — có đạt ít nhất 12 tháng không?', 'Liner B only lasts 3 months—does it meet the 12-month minimum?')
              },
              {
                text: q('Màng C vì chịu 18 tháng và tốn 30 đồng mỗi lon', 'Liner C because it lasts 18 months at 30 VND per can'),
                correct: true,
                feedback: q('18 tháng đạt yêu cầu từ 12 tháng trở lên và 30 đồng nằm dưới mức trần 40 đồng.', '18 months clears the 12-month floor and 30 VND stays under the 40 VND cap.')
              },
              {
                text: q('Màng D vì số tháng và giá tiền đều nằm ở mức giữa', 'Liner D because both its months and cost sit in the middle'),
                correct: false,
                feedback: q('Con so từng số của màng D với hai yêu cầu: số nào đạt?', 'Compare each number of liner D with the two needs: which one passes?')
              }
            ],
            hint: q('Xưởng có mấy yêu cầu? Loại nào qua được hết các yêu cầu đó?', 'How many needs does the workshop have? Which liner passes them all?'),
            explain: q(
              'Màng B (3 tháng) và D (6 tháng) không đạt mốc 12 tháng. Màng A tốn 90 đồng nên vượt trần 40 đồng. Chỉ màng C (18 tháng, 30 đồng) đạt cả hai điều kiện.',
              'Liners B (3 months) and D (6 months) fall short of 12 months. Liner A (90 VND) exceeds 40 VND. Only Liner C (18 months, 30 VND) meets both rules.'
            )
          }
        ]
      },

      apply: {
        intro: q(
          'Đem điều vừa học soi sang chuyện bếp núc và xưởng lon. Các tình huống dưới đây đều là giả sử để con tập suy luận.',
          'Bring what you learned to kitchen foil and factory tests. The scenarios below are assumed cases for practice.'
        ),
        questions: [
          {
            id: 'c8ln-a1',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-ln-why',
            prompt: q(
              'Giả sử hai tô giống nhau đậy giấy bạc chạm đồ ăn: tô nước me sáng ra giấy có lỗ li ti, tô cơm nguội còn nguyên. Con nghi điều gì và kiểm thế nào?',
              'Suppose two equal bowls have foil touching food: tamarind soup leaves pinholes by morning, plain rice does not. What do you suspect and how to test?'
            ),
            figure: { svg: D.figA1(), alt: q('Hai tô đậy giấy bạc, tô trái đựng nước me và tô phải đựng cơm nguội', 'Two foil-covered bowls: left holds tamarind soup, right holds plain rice') },
            options: [
              {
                text: q('Nghi hơi nóng làm chảy nhôm; lấy hai tô cơm nóng và cơm nguội đậy giấy bạc cùng thời gian rồi sờ xem tô nào ấm hơn', 'Suspect heat melted the foil; cover hot and cold rice bowls for the same time and feel which bowl stays warmer'),
                correct: false,
                feedback: q('Nhôm nóng chảy ở hơn 600 °C, hơi nước ấm trong bếp có làm nhôm chảy được không?', 'Aluminum melts above 600 °C—can warm kitchen soup melt aluminum foil?')
              },
              {
                text: q('Nghi acid nước me ăn giấy nhôm; dùng hai tô nước me, một chạm một căng cao, cùng thời gian rồi soi đèn, lặp 3 lần', 'Suspect tamarind acid ate foil; test two tamarind bowls, one touching and one raised, same time, check in light, 3 times'),
                correct: true,
                feedback: q('So cùng nước me chỉ đổi việc chạm hay không chạm và lặp 3 lần sẽ tách rõ nguyên nhân acid chạm nhôm.', 'Comparing equal tamarind bowls with foil touching versus raised, repeated 3 times, isolates direct acid contact.')
              },
              {
                text: q('Nghi cuộn giấy bạc bị lỗi sẵn; cắt thêm hai miếng giấy bạc khác đậy lên tô cơm nguội cùng thời gian rồi soi đèn, lặp 3 lần', 'Suspect a faulty foil roll; put two fresh foil strips over plain rice for the same time and hold to light, repeated 3 times'),
                correct: false,
                feedback: q('Chỉ thử thêm trên tô cơm nguội thì con có kiểm được vai trò của nước me chua không?', 'Testing only on plain rice—does that check whether sour tamarind soup caused the holes?')
              },
              {
                text: q('Nghi nước me mặn làm giấy co rút; pha nước đường ngọt đổ đầy tô rồi đậy giấy bạc kín miệng trong 5 phút và xem có lỗ không', 'Suspect salt shrank the foil; fill a bowl with sweet sugar water, seal tightly with foil for 5 minutes, and check for holes'),
                correct: false,
                feedback: q('Đổi sang nước đường và chỉ để 5 phút có kiểm được nghi ngờ về nước me qua đêm không?', 'Switching to sugar water for 5 minutes—does that test what happened with tamarind soup overnight?')
              }
            ],
            hint: q('Hai tô khác nhau ở thứ gì? Muốn chắc là do thứ đó thì con giữ gì y nguyên, đổi gì?', 'How do the two bowls differ? To be sure that is the cause, what do you keep and what do you change?'),
            explain: q(
              'Giấy bạc là lá nhôm rất mỏng nên acid trong nước me có thể ăn thủng chỗ tiếp xúc. So sánh hai tô nước me y nhau — một chạm, một căng cao không chạm — lặp 3 lần sẽ kiểm được rõ ràng.',
              'Kitchen foil is very thin aluminum, so tamarind acid can pit it on contact. Comparing two equal tamarind bowls—foil touching versus raised—repeated 3 times tests this cleanly.'
            )
          },
          {
            id: 'c8ln-a2',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-ln-act',
            prompt: q(
              'Giả sử nhóm con muốn biết màng dày hay mỏng giữ lon lâu hơn. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether thicker liners keep cans intact longer. Which comparison is fairest?'
            ),
            figure: { svg: D.figA2(), alt: q('Ba lon có độ dày màng lót khác nhau: 2, 5 và 8 micromet', 'Three cans with liner thicknesses of 2, 5, and 8 micrometers') },
            options: [
              {
                text: q('Lấy mỗi độ dày 1 lon, rót ba loại nước ngọt khác nhau vào ba lon rồi chờ xem lon nào rịn nước đầu tiên', 'Use 1 can per thickness, fill three different soft drinks into the cans, and wait to see which leaks first'),
                correct: false,
                feedback: q('Vừa đổi độ dày màng vừa đổi loại nước ngọt, lại chỉ có 1 lon mỗi loại thì sao công bằng?', 'Changing both thickness and drink type with only 1 can each—is that a fair comparison?')
              },
              {
                text: q('Đem các lon màng 2 µm phơi nắng nóng, lon màng 8 µm cất phòng mát rồi đếm số lon bị rịn sau 1 tuần', 'Put 2 µm cans in hot sunlight and 8 µm cans in a cool room, then count how many cans leak after 1 week'),
                correct: false,
                feedback: q('Nhiệt độ khác nhau đã làm đổi tốc độ phản ứng rồi, có còn so đúng độ dày màng không?', 'Different temperatures already change reaction speed—are you still testing thickness alone?')
              },
              {
                text: q('Cắt thử 3 lon mới tinh chưa rót nước, xem màng nào trông đục hơn thì kết luận màng đó bền hơn hẳn', 'Cut open 3 brand-new empty cans and decide whichever liner looks cloudier must last much longer'),
                correct: false,
                feedback: q('Chỉ nhìn độ đục lúc mới làm có đo được lon chịu nước chua bao lâu không?', 'Does looking at cloudiness on day one actually measure how long the can resists sour drink?')
              },
              {
                text: q('Cùng loại lon, cùng nước chua, cùng nhiệt độ; chỉ đổi bề dày 2, 5, 8 µm, mỗi loại 20 lon, ghi ngày rịn và số lon rịn', 'Same can type, sour drink, and temp; vary only 2, 5, 8 µm, 20 cans each, log first leak day and leak count'),
                correct: true,
                feedback: q('Giữ nguyên mọi điều kiện, chỉ đổi bề dày màng và thử cỡ mẫu 20 lon mỗi nhóm giúp kết quả đáng tin.', 'Holding all else equal, varying only thickness across 20 cans per group gives reliable data.')
              }
            ],
            hint: q('Chỉ nên thay đổi biến nào, và vì sao nên thử nhiều lon cho mỗi độ dày?', 'Which single variable should change, and why test many cans per thickness?'),
            explain: q(
              'Muốn so công bằng, phải giữ cùng loại lon, cùng nước chua và cùng nhiệt độ, chỉ đổi độ dày màng (2, 5, 8 µm) trên nhiều lon (20 lon mỗi loại) rồi ghi ngày rịn đầu tiên và tổng số lon rịn.',
              'A fair test keeps can type, sour drink, and temperature identical, varying only liner thickness (2, 5, 8 µm) across 20 cans each while logging first-leak day and leak counts.'
            )
          },
          {
            id: 'c8ln-a3',
            type: 'open',
            kind: 'explain',
            skill: 'c8-ln-act',
            prompt: q(
              'Em nhỏ coi video người ta ngâm lon nhôm vào chất thông cống cho tan vỏ, rồi đòi lấy gói bột thông cống dưới bồn làm thử. Con nói gì với em?',
              'Your younger sibling saw a video dissolving a can in drain cleaner and wants to grab the drain-cleaner pack under the sink. What do you say?'
            ),
            figure: { svg: D.figA3(), alt: q('Gói bột thông cống cạnh lon nhôm và câu hỏi cần nói gì với em nhỏ', 'Drain-cleaner packet next to an aluminum can asking what to tell a younger sibling') },
            points: [
              q('Nói dứt khoát không làm: bột thông cống là kiềm rất mạnh, gây phỏng da, hư mắt.', 'Say no firmly: drain cleaner is a very strong base that burns skin and eyes.'),
              q('Nhắc lúc nhôm tan còn toả nhiệt nóng và sinh khí dễ cháy rất nguy hiểm.', 'Warn that dissolving aluminum releases heat and flammable gas.'),
              q('Để yên gói bột, báo người lớn cất kĩ; muốn xem thì chỉ xem lại video.', 'Leave the pack alone, tell an adult to store it safely; only watch the video.')
            ],
            model: q(
              'Không được đâu em ơi! Bột thông cống là chất kiềm rất mạnh, dính vô tay là phỏng da, bắn vô mắt rất nguy hiểm. Lúc nhôm tan còn nóng lên và sinh khí dễ cháy nữa. Mình để yên gói bột, báo ba mẹ cất kĩ, muốn coi thì mở video coi thôi nhé.',
              'No, do not touch it! Drain cleaner is a very strong base that burns skin and can harm your eyes. Dissolving aluminum also heats up and makes flammable gas. Leave the pack alone, ask an adult to put it away, and just watch the video instead.'
            ),
            explain: q(
              'Câu trả lời tốt nêu rõ ba ý: ngăn em vì bột thông cống là kiềm mạnh gây phỏng da hư mắt; phản ứng với nhôm nóng lên và sinh khí dễ cháy; để yên gói bột, báo người lớn cất kĩ và chỉ xem video.',
              'A strong reply covers three points: stop your sibling because strong base burns skin and eyes; reacting with aluminum heats up and makes flammable gas; leave the pack alone, alert an adult, and only watch the video.'
            ),
            hint: q('Bột thông cống nguy hiểm cho da và mắt ra sao, và phản ứng còn sinh ra gì?', 'How can drain cleaner harm skin and eyes, and what else does the reaction release?')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: chuẩn bị 2 li, một li giấm ăn, một li nước lọc, mỗi li thả một dải giấy bạc dài 5\u00A0cm. Đậy hờ và đặt 3 ngày ở chỗ người lớn đồng ý. Mỗi ngày soi dải giấy trước đèn 1 lần, ghi xem có bọt hay lỗ không; làm xong đổ bỏ, không nếm. Viết 2 câu nối kết quả với lớp màng trong lon.',
          'At-home mission: take 2 cups—one vinegar, one plain water—and place a 5\u00A0cm foil strip in each. Loosely cover for 3 days in a spot an adult approves. Once daily, hold each strip to a light and note any bubbles or pinholes; discard afterward, never taste. Write 2 sentences linking your result to the can liner.'
        )
      },

      review: {
        cards: [
          { id: 'c8ln-r1', front: q('Vì sao nước ngọt có thể ăn mòn nhôm trần?', 'Why can soft drinks corrode bare aluminum?'), back: q('Vì nước ngọt chứa acid (như cola có pH khoảng 2,5) làm tan lớp oxide rồi tác dụng với nhôm tạo muối nhôm và khí hydrogen.', 'Soft drinks contain acid (cola is around pH 2.5) that dissolves the oxide skin and reacts with aluminum into salt and hydrogen gas.') },
          { id: 'c8ln-r2', front: q('Lớp màng bên trong lon nhôm làm từ gì và dày cỡ nào?', 'What is the inner can liner made of and how thick is it?'), back: q('Đó là lớp màng nhựa mỏng khoảng 1–10 µm phun bên trong rồi sấy khô để ngăn nước chua chạm nhôm.', 'It is a thin 1–10 µm plastic film sprayed inside and dried so acidic drinks cannot touch aluminum.') },
          { id: 'c8ln-r3', front: q('Vì sao nhiều bạn tưởng nước ngọt không có acid?', 'Why do many kids think sweet soda has no acid?'), back: q('Vì vị ngọt đậm của đường che bớt vị chua của acid bên trong.', 'Because the strong sweetness of sugar masks the sour taste of acid.') },
          { id: 'c8ln-r4', front: q('Tính khối lượng khí H₂ từ khối lượng Al theo 3 bước nào?', 'What 3 steps find H₂ gas mass from Al mass?'), back: q('Đổi gam Al sang số mol, dùng tỉ lệ phương trình tìm số mol H₂, rồi nhân khối lượng mol của H₂ (2 g/mol).', 'Convert Al grams to moles, use the equation ratio to get H₂ moles, then multiply by H₂ molar mass (2 g/mol).') },
          { id: 'c8ln-r5', front: q('Lưu ý an toàn quan trọng với lon cắt và chất thông cống?', 'Key safety rule for cut cans and drain cleaner?'), back: q('Chỉ người lớn cắt lon vì mép bén như dao; không đụng chất thông cống hay tự trộn hoá chất ở nhà.', 'Only adults cut sharp cans; never touch drain cleaner or mix chemicals at home.') }
        ]
      },

      summary: {
        figure: { svg: D.summary(), alt: q('Sơ đồ tóm tắt: nước ngọt chứa acid, màng lót dày 1 đến 10 micromet che mặt nhôm', 'Summary diagram: acidic soft drink, 1 to 10 micrometer liner shielding aluminum') },
        keyPoints: [
          { svg: D.kp1(), alt: q('Acid tác dụng với lá nhôm tạo bọt khí', 'Acid reacting with aluminum to form bubbles'), text: q('Acid trong nước ngọt ăn mòn nhôm trần, tạo muối tan và khí hydrogen.', 'Acid in soft drinks corrodes bare aluminum into dissolved salt and hydrogen gas.') },
          { svg: D.kp2(), alt: q('Lớp màng mỏng 1 đến 10 micromet ngăn nước ngọt và vỏ nhôm', 'Thin 1 to 10 micrometer liner separating drink and aluminum'), text: q('Màng nhựa dày 1–10 µm ngăn nước chua chạm trực tiếp vào vách nhôm.', 'A 1–10 µm plastic liner keeps sour drinks from touching aluminum.') },
          { svg: D.kp3(), alt: q('Tính theo phương trình và chọn loại màng phù hợp', 'Equation calculation and liner selection'), text: q('Tính khí H₂ theo mol và đọc bảng chọn màng hợp lí.', 'Use mole ratios for H₂ mass and read tables to pick a liner.') },
          { svg: D.ch1b(), alt: q('Lớp oxide tự nhiên trên nhôm bị nước chua làm tan dần', 'Natural oxide skin on aluminum dissolved by acidic drink'), text: q('Nước đủ chua làm tan lớp oxide tự nhiên vốn che chở mặt nhôm.', 'Acidic drinks dissolve the natural oxide skin shielding aluminum.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Ôn lại khái niệm acid, pH và phản ứng giữa acid với kim loại.', 'Review acids, pH, and how acids react with metals.') },
          { lesson: 'c8-reactions', note: q('Ôn lại cách lập phương trình hoá học và tính theo tỉ lệ mol.', 'Review balancing chemical equations and mole-ratio calculations.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'phanmemnho', verified: '2027-01-01', title: q('Nhôm: từ quý ngang vàng tới lon nước ngọt', 'Aluminum: from treasure to drink can (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=rT0TIlfvyII' },
      { kind: 'video', lang: 'en', source: 'Chemteacherphil', verified: '2027-01-01', title: q('Lon mất nhôm, còn lớp màng (chỉ xem, không làm theo)', 'Aluminum can, minus the aluminum! (watch only)'), url: 'https://www.youtube.com/watch?v=pGZyT9vGraw' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
