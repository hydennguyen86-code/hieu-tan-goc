/*
 * p8-double-glass — Cửa kính hai lớp: sao chừa khoảng trống ở giữa?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Arasteh, Selkowitz và Hartmann, 1985, https://web.ornl.gov/sci/buildings/conf-archive/1985%20B3%20papers/063.pdf [trích]: không khí dẫn nhiệt bằng khoảng 1/40 kính; khe hẹp thì chủ yếu là dẫn nhiệt, khe quá 13 tới 16 mm thì không giảm thêm vì có đối lưu.
 * - Đại học Mở (Anh), Energy in buildings, https://www.open.edu/openlearn/mod/oucontent/view.php?id=21281&section=3.2.2 [trích]: cửa một lớp khoảng 4,8, cửa hai lớp chứa không khí khoảng 2,7 W cho mỗi mét vuông, mỗi độ chênh (số tiêu biểu cho cửa khung gỗ/nhựa ở Anh).
 * - Cut to the Answer, https://www.youtube.com/watch?v=aRTsaoBAK9Q [đọc phần đầu lời thoại và mô tả, tiếng Anh]: lớp khí nằm yên giữ nhiệt; ba cách truyền nhiệt; sương mờ giữa hai lớp.
 * - Visaothenhi, https://www.youtube.com/watch?v=BYn9V8hqidg [đọc lời thoại, tiếng Việt]: không khí nằm yên truyền nhiệt rất kém; nhiều lớp áo giữ nhiều lớp khí (lời kể và hình có AI hỗ trợ).
 * Chỉ dùng hai con số có nguồn ở trên; mọi con số khác trong trò chơi và câu hỏi là số giả sử để luyện tập.
 */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc, card } = KL.svg;
  const attrs = (o) => o ? Object.keys(o).filter((k) => o[k] !== undefined && o[k] !== null).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, h, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });
  const q = (vi, en) => ({ vi, en });

  function drawDoublePane(x, y, h, gapW) {
    const g = gapW || 36;
    let s = '';
    s += rect(x, y, 16, h, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 2 });
    s += rect(x + 16, y, g, h, { fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1 });
    s += rect(x + 16, y, g, 12, { fill: '#1e293b' });
    s += rect(x + 16, y + h - 12, g, 12, { fill: '#1e293b' });
    s += rect(x + 16 + g, y, 16, h, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 2 });
    return s;
  }

  const D = {
    hook() {
      let s = '';
      s += rect(16, 22, 164, 114, { rx: 6, fill: '#fed7aa' });
      s += rect(220, 22, 164, 114, { rx: 6, fill: '#e0f2fe' });
      s += drawDoublePane(166, 22, 114, 36);
      s += same(200, 88, '?', '#dc2626', 28);
      s += lab(200, 188, 'Sao chừa khe ở giữa?', 'Why leave a gap inside?', '#334155');
      return card(s, 236);
    },

    ch1a() {
      let s = '';
      s += rect(16, 22, 152, 114, { rx: 6, fill: '#fed7aa' });
      s += rect(232, 22, 152, 114, { rx: 6, fill: '#e0f2fe' });
      s += drawDoublePane(166, 22, 114, 36);
      s += lab(200, 188, 'Khe khí khô bịt kín', 'Sealed dry air gap', '#334155');
      return card(s, 236);
    },

    ch1b() {
      let s = '';
      s += rect(16, 24, 164, 108, { rx: 6, fill: '#fed7aa' });
      s += rect(220, 24, 164, 108, { rx: 6, fill: '#e0f2fe' });
      s += rect(182, 24, 36, 108, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 2 });
      s += line(90, 78, 306, 78, { stroke: '#dc2626', 'stroke-width': 6 });
      s += path('M 294 68 L 314 78 L 294 88 Z', { fill: '#dc2626' });
      s += lab(200, 188, 'Kính dẫn nhiệt khá dễ', 'Glass conducts heat easily', '#334155');
      return card(s, 236);
    },

    ch1c() {
      let s = '';
      s += rect(16, 24, 152, 108, { rx: 6, fill: '#fed7aa' });
      s += rect(232, 24, 152, 108, { rx: 6, fill: '#e0f2fe' });
      s += drawDoublePane(166, 24, 108, 36);
      s += line(76, 78, 154, 78, { stroke: '#dc2626', 'stroke-width': 5 });
      s += line(246, 78, 316, 78, { stroke: '#dc2626', 'stroke-width': 2 });
      s += path('M 308 72 L 322 78 L 308 84 Z', { fill: '#dc2626' });
      s += lab(200, 188, 'Không khí dẫn rất kém', 'Air conducts heat poorly', '#334155');
      return card(s, 236);
    },

    ch1d() {
      let s = '';
      s += rect(16, 24, 152, 108, { rx: 6, fill: '#fed7aa' });
      s += rect(232, 24, 152, 108, { rx: 6, fill: '#e0f2fe' });
      s += drawDoublePane(166, 24, 108, 36);
      s += circle(200, 62, 4, { fill: '#64748b' });
      s += circle(200, 92, 4, { fill: '#64748b' });
      s += lab(200, 188, 'Khe hẹp nên khí nằm yên', 'Thin gap keeps air still', '#334155');
      return card(s, 236);
    },

    realNum() {
      let s = '';
      s += lab(200, 26, 'Hai con số thật', 'Two real numbers', '#0f172a', 21);
      s += rect(8, 62, 384, 62, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 86, 'Khí dẫn kém kính ~40 lần', 'Air conducts ~40× less', '#92400e', 21);
      s += rect(8, 132, 384, 62, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 154, '1 lớp ~4,8 J · 2 lớp ~2,7 J', '1-pane ~4.8 J · 2-pane ~2.7 J', '#0369a1', 21);
      return card(s, 208);
    },

    ch2a() {
      let s = '';
      s += rect(6, 20, 388, 142, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 54, 'Bớt/s = chênh × m² × °C', 'Saved/s = diff × m² × °C', '#0f172a', 21);
      s += lab(200, 114, '1 giờ = × 3 600 → kJ', '1 hour = × 3,600 → kJ', '#1d4ed8', 21);
      s += lab(200, 198, 'Tính nhiệt bớt mỗi giờ', 'Compute kJ saved per hour', '#334155');
      return card(s, 248);
    },

    ch2b() {
      let s = '';
      s += rect(10, 32, 184, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(102, 76, 'Lọt (J/s)', 'Heat (J/s)', '#0f172a', 21);
      s += rect(206, 32, 184, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(298, 76, 'Dày (mm)', 'Thick (mm)', '#0f172a', 21);
      s += lab(200, 186, 'So đủ hai cột bảng', 'Check both table rules', '#334155');
      return card(s, 236);
    },

    ch2c() {
      let s = '';
      s += rect(132, 26, 136, 106, { rx: 8, fill: '#bae6fd', stroke: '#475569', 'stroke-width': 2 });
      s += path('M 164 38 L 198 72 L 182 96 L 222 120', { fill: 'none', stroke: '#475569', 'stroke-width': 2.5 });
      s += lab(200, 186, 'Tránh chạm kính nứt', 'Never touch cracked glass', '#334155');
      return card(s, 236);
    },

    summary() {
      let s = '';
      s += rect(8, 26, 124, 110, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(70, 72, '~40 lần', '~40×', '#92400e', 21);
      s += rect(138, 26, 124, 110, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 72, '~4,8 J', '~4.8 J', '#0369a1', 21);
      s += rect(268, 26, 124, 110, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.8 });
      s += lab(330, 72, '~2,7 J', '~2.7 J', '#166534', 21);
      s += lab(200, 186, 'Khe khí yên cản nhiệt', 'Still air gap slows heat', '#334155');
      return card(s, 236);
    },

    figC1() {
      let s = '';
      s += drawDoublePane(76, 26, 102, 32);
      s += drawDoublePane(256, 26, 102, 32);
      s += rect(274, 42, 28, 70, { fill: '#cbd5e1', 'fill-opacity': 0.7 });
      s += line(288, 26, 288, 38, { stroke: '#dc2626', 'stroke-width': 3 });
      s += lab(200, 188, 'Sao ô phải mờ bên trong?', 'Why foggy inside right?', '#1d4ed8');
      return card(s, 236);
    },

    figC2() {
      let s = '';
      [6, 12, 18].forEach((mm, i) => {
        const x = 24 + i * 124;
        s += rect(x, 26, 104, 92, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
        s += lab(x + 52, 68, mm + ' mm', mm + 'mm', '#0f172a', 21);
      });
      s += lab(200, 188, 'Cách thử nào chắc?', 'Which test is sure?', '#1d4ed8');
      return card(s, 236);
    },

    figP1() {
      let s = '';
      s += circle(58, 48, 18, { fill: '#fbbf24', stroke: '#d97706', 'stroke-width': 2 });
      s += drawDoublePane(148, 24, 108, 30);
      s += rect(280, 86, 62, 40, { rx: 4, fill: '#1e293b' });
      s += lab(200, 188, 'Nhiệt tới ghế cách nào?', 'How does heat reach it?', '#1d4ed8');
      return card(s, 236);
    },

    figP2() {
      let s = '';
      s += drawDoublePane(104, 24, 108, 160);
      s += lab(200, 68, '0,5 m', '0.5 m', '#0f172a', 22);
      s += lab(200, 188, 'Bạn Hậu nhầm ở đâu?', 'Where is Hau wrong?', '#1d4ed8');
      return card(s, 236);
    },

    figP3() {
      let s = '';
      s += rect(166, 24, 16, 108, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 2 });
      s += rect(182, 24, 36, 108, { fill: '#3b82f6' });
      s += rect(218, 24, 16, 108, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 2 });
      s += lab(200, 188, 'Đổ đầy nước thì sao?', 'If filled with water?', '#1d4ed8');
      return card(s, 236);
    },

    figP4() {
      let s = '';
      s += rect(16, 18, 368, 146, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 52, '2 m² · 10 °C · 5 → 3 J', '2 m² · 10 °C · 5 → 3 J', '#0f172a', 21);
      s += lab(200, 114, '1 giờ bớt ? kJ', '1 hour saves ? kJ', '#1d4ed8', 22);
      s += lab(200, 200, 'Bớt được mấy kilôjun?', 'How many kJ saved?', '#1d4ed8');
      return card(s, 248);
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
      s += rect(12, 10, 376, 62, { rx: 6, fill: '#e2e8f0' });
      s += lab(62, 36, 'Loại', 'Type', '#0f172a', 21);
      s += lab(182, 36, 'J/giây', 'J/s', '#0f172a', 21);
      s += lab(312, 36, 'Dày mm', 'mm', '#0f172a', 21);
      s += rect(12, 78, 376, 206, { rx: 6, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.4 });
      const rows = [
        ['A', '30', '40'],
        ['B', '100', '5'],
        ['C', '45', '20'],
        ['D', '80', '28']
      ];
      rows.forEach((r, i) => {
        const y = 114 + i * 48;
        s += '<g class="door-row">';
        s += same(62, y, r[0], '#0f172a', 22);
        s += same(182, y, r[1], '#334155', 22);
        s += same(312, y, r[2], '#334155', 22);
        s += '</g>';
      });
      s += lab(200, 316, 'Chọn loại cửa nào?', 'Which window fits?', '#1d4ed8');
      return card(s, 364);
    },

    figA1() {
      let s = '';
      s += rect(16, 28, 174, 104, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(103, 72, 'Khung nhôm', 'Aluminum', '#0f172a', 21);
      s += rect(210, 28, 174, 104, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(297, 72, 'Khung nhựa', 'Plastic', '#0f172a', 21);
      s += lab(200, 186, 'Nghi gì, kiểm sao?', 'Suspect and test?', '#1d4ed8');
      return card(s, 236);
    },

    figA2() {
      let s = '';
      s += rect(74, 28, 14, 96, { fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(90, 28, 14, 96, { fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(274, 28, 14, 96, { fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(314, 28, 14, 96, { fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 186, 'So sao công bằng?', 'How to test fairly?', '#1d4ed8');
      return card(s, 236);
    },

    figA3() {
      let s = '';
      s += rect(132, 28, 136, 102, { rx: 8, fill: '#bae6fd', stroke: '#475569', 'stroke-width': 2 });
      s += path('M 162 40 L 204 78 L 186 106 L 228 122', { fill: 'none', stroke: '#475569', 'stroke-width': 2.5 });
      s += lab(200, 186, 'Con nói gì với em?', 'What do you say?', '#1d4ed8');
      return card(s, 236);
    },

    kp1() {
      let s = drawDoublePane(166, 22, 106, 36);
      s += lab(200, 174, 'Khe khí yên cản nóng', 'Still air blocks heat', '#334155');
      return card(s, 224);
    },

    kp2() {
      let s = '';
      s += rect(16, 28, 368, 96, { rx: 10, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 68, '~40 lần · ~4,8 → ~2,7 J', '~40× · ~4.8 → ~2.7 J', '#92400e', 21);
      s += lab(200, 172, 'Hai mốc có nguồn', 'Two sourced marks', '#334155');
      return card(s, 222);
    },

    kp3() {
      let s = '';
      s += lab(200, 66, 'Tính kJ bớt mỗi giờ', 'Find kJ saved per hour', '#0f172a', 21);
      s += lab(200, 132, 'So đủ hai cột bảng', 'Check both table rules', '#475569', 21);
      return card(s, 184);
    }
  };

  KL.registerLesson({
    id: 'p8-double-glass',
    version: 1,
    minutes: 30,
    subject: 'physics',
    grade: 8,
    title: q('Cửa kính hai lớp: sao chừa khoảng trống ở giữa?', 'Double glazing: why leave a gap in the middle?'),
    summary: q(
      'Bài mở rộng Truyền nhiệt: muốn chặn nóng sao không làm một tấm kính thật dày, lại chừa khe trống?',
      'Heat Transfer extension: to block heat, why leave a thin air gap between two panes instead of thick glass?'
    ),
    terms: [
      q('dẫn nhiệt', 'conduction'),
      q('đối lưu', 'convection'),
      q('bức xạ nhiệt', 'thermal radiation'),
      q('vật dẫn nhiệt kém', 'poor thermal conductor')
    ],
    steps: {
      hook: {
        scenario: q(
          'Trưa nắng gắt, cả nhà vô quán nước có máy lạnh. Con ngồi sát cửa, chạm tay lên kính thấy chỉ âm ấm, còn cửa kính nhà mình giờ này nóng rẫy. Nhìn nghiêng mới thấy cửa có tới hai tấm kính mỏng, ở giữa trống không, chẳng nhét gì.',
          'On a blazing midday, your family steps into an air-conditioned cafe. Touching the window feels only mildly warm, unlike your hot glass door at home. Looking sideways, you see two thin panes with an empty gap between them.'
        ),
        prompt: q('Muốn chặn nóng sao không làm một tấm kính thật dày, lại chừa một khoảng trống ở giữa?', 'To block outdoor heat, why leave an empty gap between two thin panes instead of using one thick pane?'),
        figure: { svg: D.hook(), alt: q('Hai tấm kính xanh nhạt kẹp khe khí trắng giữa bên ngoài cam nhạt và trong phòng xanh dương nhạt kèm dấu hỏi', 'Two pale blue glass panes with a white air gap between warm outside and cool indoors with a question mark') },
        options: [
          { text: q('Hai tấm kính mỏng tự tạo ra luồng hơi lạnh thổi ngược ra sân mỗi khi nắng chiếu vào', 'Two thin panes generate their own stream of cold air blowing back outdoors in sunshine') },
          { text: q('Không khí nằm yên trong khe dẫn nhiệt rất kém, cản nóng tốt hơn nhiều so với kính', 'Still air trapped in the gap conducts heat very poorly, slowing heat far better than glass') },
          { text: q('Khoảng trống ở giữa giúp cửa nhẹ hơn thôi chứ khả năng chặn nóng y hệt kính một lớp', 'The gap only makes the door lighter while blocking outdoor heat no better than single glass') },
          { text: q('Làm một tấm kính dày sẽ chặn hết ánh sáng ban ngày khiến trong quán tối om như ban đêm', 'Making one thick glass pane would block all daylight and leave the cafe pitch dark indoors') }
        ],
        answer: 1,
        reveal: q(
          'Kính dẫn nhiệt khá dễ, còn không khí lại là vật dẫn nhiệt kém. Chừa khe hẹp chừng một đốt ngón tay bịt kín giúp lớp khí gần như nằm yên, cản phần lớn dòng nhiệt truyền vào phòng.',
          'Glass conducts heat fairly easily, whereas air is a poor thermal conductor. Sealing a thin finger-width gap keeps the air nearly still so it slows most incoming heat.'
        )
      },

      explore: {
        intro: q(
          'Đoán trước rồi mới mở kết quả ở hai trò nhỏ dưới đây. Các con số độ tăng nhiệt trong trò 1 là số giả sử để con luyện so sánh.',
          'Predict before revealing results in the two mini-games below. Temperature rises in Game 1 are assumed values for practice.'
        ),
        widget: 'p8-double-glass/lab',
        tasks: [
          { id: 'p8cn-t1', auto: true, text: q('Trò "Phòng nóng lên nhiều hơn hay ít hơn?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "Does the room warm up more or less?": get 4 cases right on the first try.') },
          { id: 'p8cn-t2', auto: true, text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "What does this clue say?": get 4 cases right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao hai tấm kính mỏng chừa khe khí lại chặn nóng tốt hơn một tấm dày?', 'Why do two thin glass panes with an air gap block heat better than one thick pane?'),
            items: [
              { svg: D.ch1a(), alt: q('Hai tấm kính xanh nhạt viền keo đen bịt kín khe khí khô ở giữa', 'Two light blue glass panes with black edge seals trapping dry air inside'), text: q('Kính hộp gồm hai tấm kính kẹp một lớp khí khô bịt kín ở giữa.', 'Double glazing uses two glass panes sealing a dry air layer in between.') },
              { svg: D.ch1b(), alt: q('Tấm kính đơn có mũi tên đỏ dày cho thấy nhiệt truyền qua khá dễ', 'Single thick glass pane with a thick red arrow showing heat passing easily'), text: q('Kính dẫn nhiệt khá dễ nên làm dày thêm chút cũng không cản được nhiều.', 'Glass conducts heat fairly easily, so making it slightly thicker helps little.') },
              { svg: D.ch1c(), alt: q('Kính hộp có mũi tên đỏ dày bên ngoài nhưng mảnh lại sau khi qua khe khí', 'Double glazing with thick red heat arrow outside turning thin after the air gap'), text: q('Không khí là vật dẫn nhiệt kém nên cản phần lớn dòng nhiệt truyền qua.', 'Air is a poor thermal conductor, so it slows most of the heat flow.') },
              { svg: D.ch1d(), alt: q('Khe hẹp chừng một đốt ngón tay giữ các hạt khí gần như nằm yên', 'Narrow gap keeping air particles nearly still between the two panes'), text: q('Khe chỉ hẹp chừng một đốt ngón tay nên lớp khí gần như nằm yên.', 'Because the gap is about one finger-joint wide, the air stays nearly still.') }
            ]
          },
          {
            type: 'figure',
            svg: D.realNum(),
            alt: q('Hai số thật có nguồn: không khí dẫn nhiệt kém kính khoảng 40 lần; mỗi mét vuông, mỗi độ chênh, mỗi giây cửa một lớp khoảng 4,8 J, cửa hai lớp khoảng 2,7 J', 'Two sourced facts: air conducts about 40 times less than glass; per square meter per degree per second single glazing is about 4.8 J and double glazing about 2.7 J')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Giữa hai tấm kính hộp là chân không?” Không: loại thường gặp chứa không khí khô hoặc một khí khác.', '“Is there a vacuum between double-glazed panes?” No: common units hold dry air or another gas.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Kính hộp tự làm mát phòng như máy lạnh?” Không: nó chỉ làm nhiệt từ ngoài vô phòng chậm lại.', '“Does double glazing cool a room like AC?” No: it only slows outdoor heat from entering.')
          },
          {
            type: 'check',
            question: {
              id: 'p8cn-c1',
              type: 'mcq',
              kind: 'explain',
              skill: 'p8-cn-why',
              prompt: q(
                'Giả sử hai ô kính hộp cạnh nhau, ô phải nứt viền keo từ mùa mưa; sáng ra ô phải mờ sương bên trong khe, lau mặt nào cũng không hết. Vì sao?',
                'Suppose two double-glazed panes sit side by side, and the right edge seal cracked in the rains; by morning fog sits between the right panes and wipes off neither side. Why?'
              ),
              figure: { svg: D.figC1(), alt: q('Ô kính hộp trái trong suốt, ô kính hộp phải bị nứt viền trên có mảng sương xám mờ kẹt giữa hai tấm', 'Left double pane clear, right double pane with cracked top seal and gray fog trapped between panes') },
              options: [
                {
                  text: q('Lớp kính bên trong bị nắng chiếu làm tróc sơn trắng thành vết mờ không lau được', 'Sunlight peeled white paint off the inner glass surface into a stain that cannot wipe off'),
                  correct: false,
                  feedback: q('Kính trong suốt đâu có lớp sơn trắng — sao hiện tượng mờ chỉ xảy ra ở ô bị nứt viền keo?', 'Clear window glass has no white paint—why did fog appear only in the pane with a cracked seal?')
                },
                {
                  text: q('Bụi mịn ngoài sân chui qua vết nứt nhỏ rồi tự đông thành lớp băng mỏng giữa khe', 'Outdoor dust slipped through the crack and froze into a thin ice layer inside the gap'),
                  correct: false,
                  feedback: q('Bụi thì lau hay thổi là bay; còn vết mờ này sáng mát mới hiện. Nó giống thứ gì con hay gặp?', 'Dust can be blown away, but this mist shows up on cool mornings. What familiar thing is it like?')
                },
                {
                  text: q('Không khí ẩm lọt qua chỗ nứt vô khe, gặp lạnh hơi nước ngưng tụ trên mặt trong kính', 'Humid air leaked through the crack into the gap, and water vapor condensed on inner glass'),
                  correct: true,
                  feedback: q('Viền keo nứt làm không khí ẩm chui vào khe; khi trời mát, hơi nước ngưng tụ thành sương ngay mặt trong kính.', 'The cracked seal let moist air into the gap, where cooling made vapor condense on the inner glass.')
                },
                {
                  text: q('Hơi lạnh máy lạnh thấm thẳng xuyên qua mặt kính trong để tạo giọt nước bên trong khe', 'Cold air from the AC passed straight through solid glass to form water drops inside the gap'),
                  correct: false,
                  feedback: q('Tấm kính lành có cho không khí chui thẳng qua không?', 'Can air pass straight through an unbroken pane?')
                }
              ],
              hint: q('Hai ô chỉ khác nhau một điểm. Không khí mùa mưa có gì khác mùa khô?', 'The two panes differ in one way only. How is rainy-season air unlike dry-season air?'),
              explain: q(
                'Khi viền keo bị nứt, không khí ẩm bên ngoài lọt vô khe giữa hai tấm kính. Sáng trời mát, hơi nước ngưng tụ trên mặt trong kính nên lau mặt ngoài hay mặt trong phòng đều không hết.',
                'The cracked seal lets humid air enter the gap. When it cools by morning, water vapor condenses on the inner glass surfaces where wiping cannot reach.'
              )
            }
          },
          {
            type: 'chain',
            title: q('Tính phần nhiệt bớt lọt vô phòng và đọc bảng chọn cửa', 'Computing heat saved per hour and reading window tables'),
            items: [
              { svg: D.ch2a(), alt: q('Công thức tính nhiệt lượng bớt mỗi giây nhân diện tích nhân độ chênh rồi nhân 3 600 giây ra kilôjun', 'Formula for heat saved per second times area and temperature gap, times 3,600 s to kilojoules'), text: q('Tính phần nhiệt bớt mỗi giây, nhân 3\u00A0600 giây trong 1 giờ rồi đổi sang kilôjun.', 'Find heat saved per second, multiply by 3,600 seconds in 1 hour, then convert to kilojoules.') },
              { svg: D.ch2b(), alt: q('Hai cột tiêu chí bảng chọn cửa: nhiệt lọt mỗi giây và bề dày tấm kính', 'Two window table columns: heat entering per second and total thickness'), text: q('Khi đọc bảng bốn loại cửa, đối chiếu đủ cột nhiệt lọt và cột bề dày khung.', 'When reading a window table, check both heat entering per second and frame thickness.') },
              { svg: D.ch2c(), alt: q('Tấm kính xanh nhạt có đường nứt nhắc không gõ hay tì tay lên kính', 'Light blue glass pane with crack reminding not to tap or lean on cracked glass'), text: q('Kính nứt rất sắc và dễ vỡ bất ngờ nên không gõ, không tì tay lên mặt kính.', 'Cracked glass is sharp and can shatter suddenly, so never tap or lean against it.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Không gõ, không tì vô kính nứt; không đứng lên bệ cửa; kính bể để người lớn dọn.', 'Never tap or lean on cracked glass; never stand on window sills; let adults clean broken glass.')
          },
          {
            type: 'check',
            question: {
              id: 'p8cn-c2',
              type: 'mcq',
              kind: 'real-world',
              skill: 'p8-cn-act',
              prompt: q(
                'Giả sử nhóm kĩ sư muốn biết khe rộng hay hẹp thì nhiệt lọt qua ít hơn. Cách thử nào chắc nhất?',
                'Suppose engineers want to test whether a wider or narrower gap lets less heat through. Which test is most reliable?'
              ),
              figure: { svg: D.figC2(), alt: q('Ba ô ghi khe 6 mm, 12 mm và 18 mm kèm câu hỏi cách thử nào chắc', 'Three boxes labeled 6 mm, 12 mm, and 18 mm asking which test is sure') },
              options: [
                {
                  text: q('Ba hộp giống nhau, cùng kính, khe 6, 12, 18\u00A0mm, cùng đèn sưởi và khoảng cách, đo sau 30 phút, 3 lần', 'Three identical boxes, same glass, 6, 12, 18\u00A0mm gaps, same heat lamp and distance, measured after 30 min, 3 trials'),
                  correct: true,
                  feedback: q('Giữ nguyên hộp, kính, đèn sưởi, khoảng cách và 30 phút, chỉ đổi khe 6, 12, 18\u00A0mm lặp 3 lần là công bằng nhất.', 'Keeping boxes, glass, lamp, distance, and 30 min constant while testing 6, 12, 18\u00A0mm gaps over 3 trials is fairest.')
                },
                {
                  text: q('Sờ tay thử hai cánh cửa kính hộp khác nhau ngoài tiệm rồi đoán loại nào thấy mát tay hơn', 'Touch two different double-glazed doors at a shop by hand and guess which one feels cooler indoors'),
                  correct: false,
                  feedback: q('Sờ bằng tay mang tính cảm tính và hai cửa có thể khác hướng nắng — làm sao đo chính xác?', 'Hand feel is subjective and two shop doors may face different sun—how get a reliable measurement?')
                },
                {
                  text: q('Đặt hộp khe 6\u00A0mm ngoài sân nắng gắt còn hộp khe 18\u00A0mm để trong bóng mát rồi so nhiệt độ', 'Place the 6\u00A0mm gap box in blazing sun and the 18\u00A0mm gap box in shade, then compare their temperatures'),
                  correct: false,
                  feedback: q('Nếu một hộp ngoài nắng còn hộp kia trong bóng mát thì sao biết chênh lệch là do bề rộng khe?', 'If one box sits in sun and the other in shade, how tell whether gap width caused the difference?')
                },
                {
                  text: q('Hỏi người bán vật liệu xem loại khe nào giá bán mắc hơn thì chắc chắn cản nhiệt tốt hơn', 'Ask a shopkeeper which gap size sells at a higher price and assume the pricier one blocks more heat'),
                  correct: false,
                  feedback: q('Giá tiền có thay thế được phép đo trực tiếp lượng nhiệt truyền qua từng bề rộng khe không?', 'Can a price tag replace directly measuring temperature rise across different gap widths?')
                }
              ],
              hint: q('Muốn biết là nhờ bề rộng khe thì mấy hộp chỉ được khác nhau điều gì?', 'To be sure the gap width is the cause, what is the only thing that may differ between the boxes?'),
              explain: q(
                'Thử công bằng cần ba hộp giống nhau, cùng loại kính, khe 6, 12, 18\u00A0mm, cùng đèn sưởi và khoảng cách, đo nhiệt độ trong hộp sau 30 phút và lặp 3 lần.',
                'A fair test uses three matching boxes and panes with 6, 12, and 18\u00A0mm gaps under the same lamp and distance, measured after 30 minutes across 3 trials.'
              )
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p8cn-p1',
            type: 'mcq',
            kind: 'connect',
            skill: 'p8-cn-why',
            prompt: q(
              'Giả sử cửa kính hộp trong suốt, bịt kín, vậy mà cái ghế đen đặt ngay chỗ nắng xiên qua kính vẫn nóng lên. Nhiệt tới ghế bằng cách nào?',
              'Suppose a sealed clear double-glazed window is shut, yet a black chair sitting in the sunbeam inside still warms up. How did heat reach the chair?'
            ),
            figure: { svg: D.figP1(), alt: q('Mặt Trời ở ngoài, cửa kính hộp ở giữa, chiếc ghế đen ở trong phòng', 'The Sun outside, a double-glazed window between, a black chair inside the room') },
            options: [
              {
                text: q('Gió nóng ngoài sân thổi xuyên qua hai lớp kính kín rồi đập thẳng vào mặt ghế đen', 'Hot outdoor wind blew straight through both sealed glass panes directly onto the black chair'),
                correct: false,
                feedback: q('Cửa kính hộp đã bịt kín — gió ngoài sân có đi xuyên qua kính đặc để vô phòng được không?', 'The window is sealed shut—can outdoor wind blow straight through solid glass?')
              },
              {
                text: q('Bức xạ nhiệt từ Mặt Trời đi xuyên qua hai tấm kính trong suốt rồi bị ghế đen hấp thụ', 'Thermal radiation from the Sun passes through both clear glass panes and is absorbed by the chair'),
                correct: true,
                feedback: q('Bức xạ nhiệt truyền thẳng xuyên qua kính trong suốt và lớp khí, gặp ghế màu đen nên được hấp thụ mạnh.', 'Thermal radiation travels straight through clear glass and air, where the dark chair absorbs it strongly.')
              },
              {
                text: q('Ghế đen tự sinh ra nhiệt năng từ bên trong mỗi khi phòng bật máy lạnh đóng kín cửa', 'The black chair generates its own heat energy from inside whenever the air-conditioned room is shut'),
                correct: false,
                feedback: q('Nếu kéo rèm che nắng lại thì cái ghế đen có còn tự nóng lên nữa không?', 'If you pull a curtain to block the sunbeam, does the black chair still heat up?')
              },
              {
                text: q('Nhiệt dẫn theo mặt sàn gỗ từ tận ngoài đường chạy thẳng lên chân ghế làm mặt ghế nóng', 'Heat conducted through the wooden floor from the street straight up the legs to heat the seat'),
                correct: false,
                feedback: q('Kê ghế qua chỗ không có nắng, vẫn trên sàn ấy, thì ghế có nóng vậy không?', 'Move the chair out of the sun on the same floor: would it still get that hot?')
              }
            ],
            hint: q('Cửa bịt kín thì gió có vô không? Kéo rèm lại thì ghế còn nóng không? Hai câu ấy loại được cách nào?', 'Can wind enter a sealed window? Is the chair hot with the curtain drawn? Which ways do those rule out?'),
            explain: q(
              'Khe khí cản dẫn nhiệt rất tốt nhưng bức xạ nhiệt từ Mặt Trời vẫn đi xuyên qua hai tấm kính trong suốt và được chiếc ghế màu đen hấp thụ nên nóng lên.',
              'The air gap slows conduction, yet thermal radiation from the Sun still passes through clear panes and warms the black chair by absorption.'
            )
          },
          {
            id: 'p8cn-p2',
            type: 'mcq',
            kind: 'find-error',
            skill: 'p8-cn-why',
            prompt: q(
              'Bạn Hậu nói: "Không khí cản nhiệt, vậy chừa khe rộng nửa mét giữa hai tấm kính thì cản tốt gấp mấy chục lần." Hậu nhầm ở đâu?',
              'Hau says: "Air blocks heat, so leaving a half-meter gap between two panes will block heat dozens of times better." Where is Hau wrong?'
            ),
            figure: { svg: D.figP2(), alt: q('Hai tấm kính cách nhau khe rất rộng ghi 0,5 m kèm câu hỏi bạn Hậu nhầm ở đâu', 'Two glass panes separated by a wide 0.5 m gap asking where Hau is wrong') },
            options: [
              {
                text: q('Khe rộng nửa mét thì không khí tự thoát biến mất hết thành chân không ở giữa hai kính', 'In a half-meter gap all air vanishes on its own, leaving a complete vacuum between both panes'),
                correct: false,
                feedback: q('Trong một hộp kính đóng kín, không khí có tự biến mất thành chân không chỉ vì khe rộng hơn không?', 'Inside a sealed unit, does air disappear into a vacuum just because the gap is wider?')
              },
              {
                text: q('Không khí vốn dẫn nhiệt tốt hơn thuỷ tinh nên chừa khe rộng chỉ làm kính bị nặng thêm', 'Air actually conducts heat faster than glass, so a wider gap merely makes the glass door heavier'),
                correct: false,
                feedback: q('Con coi lại số thật ở phần Vì sao: kính hay không khí dẫn nhiệt kém hơn?', 'Look at the real number in Why: which conducts heat less, glass or air?')
              },
              {
                text: q('Khe quá rộng làm không khí hoá lỏng thành nước chảy đầy đáy cửa nên không còn là khí nữa', 'Such a wide gap turns trapped air into liquid water filling the frame so no air remains'),
                correct: false,
                feedback: q('Ở nhiệt độ phòng bình thường, không khí trong khe kính có tự hoá lỏng được không?', 'At ordinary room temperatures, can air inside a window gap turn into liquid?')
              },
              {
                text: q('Khe quá rộng thì không khí bên trong chạy thành dòng đối lưu, chở nhiệt từ tấm này sang tấm kia', 'In a wide gap, air circulates in convection currents that carry heat across from one pane to the other'),
                correct: true,
                feedback: q('Khi khe quá rộng (0,5\u00A0m), khí không còn nằm yên mà chạy thành dòng đối lưu chở nhiệt thẳng sang tấm kính trong.', 'In a wide 0.5\u00A0m gap, air no longer stays still—convection currents carry heat straight across.')
              }
            ],
            hint: q('Khe hẹp thì khí nằm yên. Nếu có chỗ rộng, khí sát tấm nóng sẽ làm gì?', 'In a thin gap the air stays still. With plenty of room, what will the air by the hot pane do?') ,
            explain: q(
              'Không khí chỉ cản nhiệt tốt khi nằm yên. Nếu khe rộng tới 0,5\u00A0m, khí sát kính nóng nổi lên, khí sát kính mát chìm xuống tạo dòng đối lưu chở nhiệt qua khe.',
              'Air insulates well only when still. In a 0.5\u00A0m gap, warm air rises and cool air sinks, forming convection currents that carry heat across.'
            )
          },
          {
            id: 'p8cn-p3',
            type: 'mcq',
            kind: 'what-if',
            skill: 'p8-cn-why',
            prompt: q(
              'Giả sử có người đổ đầy nước vô khe giữa hai tấm kính cho đẹp. Nhiệt lọt qua cửa sẽ ra sao, vì sao?',
              'Suppose someone fills the gap between the two glass panes with water for decoration. What happens to heat entering through the window, and why?'
            ),
            figure: { svg: D.figP3(), alt: q('Hai tấm kính có khe giữa đổ đầy nước xanh dương kèm câu hỏi đổ đầy nước thì sao', 'Two glass panes with the gap filled with blue water asking what happens to heat') },
            options: [
              {
                text: q('Nhiệt lọt qua nhiều hơn vì nước dẫn nhiệt tốt hơn nhiều so với lớp không khí nằm yên', 'More heat enters because water conducts heat far better than a still air layer'),
                correct: true,
                feedback: q('Nước dẫn nhiệt tốt hơn không khí nằm yên nhiều lần và còn dễ tạo đối lưu, nên nhiệt lọt vào phòng nhiều hơn.', 'Water conducts heat much better than still air and circulates easily, so more heat gets through.')
              },
              {
                text: q('Nhiệt lọt qua ít hơn hẳn vì nước lúc nào cũng mát lạnh nên tự hút hết nóng ngoài sân', 'Much less heat enters because water stays cold forever and absorbs all outdoor heat'),
                correct: false,
                feedback: q('Nước trong khe kính phơi nắng trưa có giữ mãi được độ mát hay sẽ ấm dần rồi truyền nhiệt vào trong?', 'Will water trapped in a sunlit window stay cold forever, or warm up and pass heat indoors?')
              },
              {
                text: q('Nhiệt lượng truyền qua y như cũ vì cả nước lẫn không khí đều trong suốt giống hệt nhau', 'Heat flow stays identical because both water and air are clear substances indoors'),
                correct: false,
                feedback: q('Chất lỏng (nước) và chất khí (không khí) có khả năng dẫn nhiệt giống nhau hay khác nhau rất xa?', 'Do liquid water and air gas have the same thermal conductivity or very different ones?')
              },
              {
                text: q('Không còn nhiệt nào lọt vô phòng vì nước ngăn chặn hoàn toàn cả dẫn nhiệt lẫn đối lưu', 'No heat enters at all because water completely blocks both conduction and convection'),
                correct: false,
                feedback: q('Đun ấm nước từ dưới đáy, một lát sau nước trên mặt có nóng không?', 'Heat a kettle from below: does the water on top get hot after a while?')
              }
            ],
            hint: q('Thứ gì vừa bị nước chiếm chỗ? Lúc trước nó làm được việc gì cho cánh cửa?', 'What did the water push out of the gap? What job was it doing for the window?'),
            explain: q(
              'Nước dẫn nhiệt tốt hơn không khí nằm yên rất nhiều (và còn dễ đối lưu). Đổ đầy nước vào khe làm mất tác dụng cản nhiệt của lớp khí nên nhiệt lọt qua cửa nhiều hơn.',
              'Water conducts heat far better than still air and convects easily. Filling the gap with water removes the air barrier, letting more heat enter.'
            )
          },
          {
            id: 'p8cn-p4',
            type: 'numeric',
            kind: 'compute',
            skill: 'p8-cn-act',
            prompt: q(
              'Giả sử cửa rộng 2\u00A0m², ngoài nóng hơn trong 10\u00A0°C. Mỗi giây, m², độ, cửa một lớp cho 5\u00A0J, hai lớp cho 3\u00A0J. Đổi sang hai lớp thì 1 giờ bớt mấy kJ?',
              'Suppose a 2\u00A0m² window faces a 10\u00A0°C gap. Per second, per m², per °C, single glazing passes 5\u00A0J and double glazing 3\u00A0J. Switching to double glazing saves how many kJ in 1 hour?'
            ),
            figure: { svg: D.figP4(), alt: q('Khung trắng ghi 2 mét vuông, chênh 10 độ C, từ 5 sang 3 J, sau 1 giờ bớt hỏi chấm kJ', 'White box showing 2 m2, 10 C gap, 5 to 3 J, 1 hour saves how many kJ') },
            answer: 144,
            tolerance: 0,
            unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 216, feedback: q('216\u00A0kJ là tổng nhiệt vẫn lọt qua cửa hai lớp — đề hỏi phần nhiệt bớt đi nhờ thay cửa chứ?', '216\u00A0kJ is the total heat still passing double glazing—does the prompt ask how much is saved?') },
              { value: 72, feedback: q('72\u00A0kJ mới là cho 1\u00A0m² cửa — ô cửa trong đề bài rộng bao nhiêu mét vuông?', '72\u00A0kJ is only for 1\u00A0m²—how many square meters wide is this window?') },
              { value: 2.4, feedback: q('2,4\u00A0kJ mới là phần bớt được trong 1 phút — một giờ có bao nhiêu giây lận?', '2.4\u00A0kJ is only saved in 1 minute—how many seconds are in 1 hour?') }
            ],
            hint: q('Mỗi giây cửa mới bớt được bao nhiêu so với cửa cũ? Câu hỏi cho mấy giây, tính bằng đơn vị nào?', 'How much less heat passes each second than before? For how many seconds, and in which unit?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: đã lấy phần chênh chưa, đủ cả ô cửa chưa, đủ số giây trong một giờ chưa?', 'Not yet. Ask: did you use the difference, the whole window, and every second in an hour?'),
            explain: q(
              'Mỗi giây bớt được (5 − 3) × 2 × 10 = 40\u00A0J. Trong 1 giờ (3\u00A0600 giây) bớt 40 × 3\u00A0600 = 144\u00A0000\u00A0J = 144\u00A0kJ.',
              'Each second saves (5 − 3) × 2 × 10 = 40\u00A0J. Over 1 hour (3,600 s) that saves 40 × 3,600 = 144,000\u00A0J = 144\u00A0kJ.'
            )
          },
          {
            id: 'p8cn-p5',
            type: 'order',
            kind: 'explain',
            skill: 'p8-cn-act',
            prompt: q(
              'Sắp đúng thứ tự 5 chặng nhiệt đi từ sân nắng vô phòng qua cửa kính hộp.',
              'Arrange the 5 stages as heat travels from a sunny yard indoors through double glazing.'
            ),
            figure: { svg: D.figP5(), alt: q('Năm ô số trống từ 1 tới 5 để sắp năm chặng nhiệt đi qua cửa kính hộp', 'Five blank numbered boxes 1 to 5 for ordering heat flow through double glazing') },
            items: [
              { text: q('Không khí nóng ngoài sân làm ấm mặt ngoài tấm kính ngoài', 'Hot outdoor air warms the outside face of the outer pane') },
              { text: q('Nhiệt dẫn qua tấm kính ngoài', 'Heat conducts through the outer glass pane') },
              { text: q('Nhiệt đi chậm qua lớp khí kẹp giữa', 'Heat crosses slowly through the trapped air layer') },
              { text: q('Nhiệt dẫn qua tấm kính trong', 'Heat conducts through the inner glass pane') },
              { text: q('Không khí trong phòng nằm sát kính ấm lên', 'Indoor air next to the inner pane warms up') }
            ],
            hint: q('Con tưởng tượng mình là hơi nóng ngoài sân: vừa qua được một lớp thì gặp ngay lớp nào?', 'Imagine you are the heat outside: once through one layer, which layer do you meet next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Chuỗi đúng: không khí ngoài sân làm ấm mặt ngoài kính ngoài → dẫn qua kính ngoài → đi chậm qua khe khí → dẫn qua kính trong → làm ấm không khí sát kính trong phòng.',
              'Right order: outdoor air warms outer face → conducts through outer pane → crosses air gap slowly → conducts through inner pane → warms indoor air.'
            )
          },
          {
            id: 'p8cn-p6',
            type: 'mcq',
            kind: 'real-world',
            skill: 'p8-cn-act',
            prompt: q(
              'Giả sử bảng nêu 4 loại cửa: lọt 30 tới 100\u00A0J/giây, dày 5 tới 40\u00A0mm. Phòng cần lọt không quá 50\u00A0J/giây và khung chỉ vừa tấm dày không quá 24\u00A0mm. Chọn loại nào?',
              'Suppose the table lists 4 windows: heat 30 to 100\u00A0J/s, thickness 5 to 40\u00A0mm. The room needs at most 50\u00A0J/s and at most 24\u00A0mm thick. Which type?'
            ),
            figure: { svg: D.figP6(), alt: q('Bảng bốn loại cửa A, B, C, D với cột nhiệt lọt J mỗi giây và bề dày mm', 'Table of four window types A, B, C, D showing heat J/s and thickness mm') },
            options: [
              {
                text: q('Loại A vì nhiệt lọt chỉ 30\u00A0J/giây là thấp nhất trong bốn loại', 'Type A because 30\u00A0J/s heat entry is the lowest of all four'),
                correct: false,
                feedback: q('Loại A dày tới 40\u00A0mm — có lắp vừa khung cũ chỉ nhận không quá 24\u00A0mm không?', 'Type A is 40\u00A0mm thick—does it fit an old frame taking at most 24\u00A0mm?')
              },
              {
                text: q('Loại B vì chỉ dày 5\u00A0mm, gọn nhẹ và dễ lắp vô khung cũ nhất', 'Type B because 5\u00A0mm is the slimmest and easiest to fit in'),
                correct: false,
                feedback: q('Loại B cho tới 100\u00A0J/giây lọt qua — có đạt mốc không quá 50\u00A0J/giây không?', 'Type B lets 100\u00A0J/s through—does that stay within 50\u00A0J/s?')
              },
              {
                text: q('Loại C vì lọt 45\u00A0J/giây và dày 20\u00A0mm đều đạt cả hai yêu cầu', 'Type C because 45\u00A0J/s and 20\u00A0mm thickness both pass rules'),
                correct: true,
                feedback: q('Loại C đạt cả hai mốc: 45\u00A0J/giây (không quá 50) và dày 20\u00A0mm (không quá 24).', 'Type C passes both rules: 45\u00A0J/s (at most 50) and 20\u00A0mm (at most 24).')
              },
              {
                text: q('Loại D vì cả 80\u00A0J/giây lẫn 28\u00A0mm đều nằm ở mức giữa của bảng', 'Type D because both 80\u00A0J/s and 28\u00A0mm sit near the middle'),
                correct: false,
                feedback: q('Con so từng số của loại D với hai yêu cầu: số nào đạt?', 'Compare each number of type D with the two needs: which one passes?')
              }
            ],
            hint: q('Phòng và khung đặt ra mấy yêu cầu? Loại nào qua được hết?', 'How many needs do the room and frame set? Which type passes them all?'),
            explain: q(
              'Loại A dày 40\u00A0mm không vừa khung; B lọt 100\u00A0J/giây quá lớn; D vượt cả hai mốc. Chỉ loại C (45\u00A0J/giây, 20\u00A0mm) đạt cả hai tiêu chí.',
              'Type A (40\u00A0mm) is too thick; B (100\u00A0J/s) passes too much heat; D fails both. Only Type C (45\u00A0J/s, 20\u00A0mm) fits both rules.'
            )
          }
        ]
      },

      apply: {
        intro: q(
          'Vận dụng kiến thức vừa học vào việc kiểm tra khung cửa, thiết kế thí nghiệm công bằng và an toàn với kính. Các tình huống sau đều là giả sử.',
          'Apply what you learned to checking door frames, designing fair tests, and glass safety. The scenarios below are assumed cases.'
        ),
        questions: [
          {
            id: 'p8cn-a1',
            type: 'mcq',
            kind: 'real-world',
            skill: 'p8-cn-why',
            prompt: q(
              'Giả sử hai phòng giống nhau, cùng hướng, cùng kính hộp, cùng máy lạnh; phòng trái nóng hơn, khung nóng ran; khung trái nhôm đặc, khung phải nhựa. Nghi gì, kiểm sao?',
              'Suppose two identical rooms share the same facing, double glazing, and AC; the left stays warmer with a hot frame; left frame is solid aluminum, right is plastic. Suspect and test?'
            ),
            figure: { svg: D.figA1(), alt: q('Hai khung so sánh: bên trái ghi khung nhôm, bên phải ghi khung nhựa', 'Two boxes comparing aluminum frame on the left and plastic frame on the right') },
            options: [
              {
                text: q('Nghi máy lạnh phòng trái hết ga; mở máy lạnh phòng trái thấp xuống 16\u00A0°C mà khỏi cần đo khung cửa', 'Suspect the left AC is low on gas; lower the left AC to 16\u00A0°C without checking frame temperatures'),
                correct: false,
                feedback: q('Hai phòng dùng cùng loại máy lạnh. Vậy máy lạnh có giải thích được chỗ khác nhau không?', 'Both rooms use the same air conditioner. Can it explain the difference?')
              },
              {
                text: q('Nghi khung nhôm dẫn nhiệt; cùng giờ trưa đo nhiệt độ mặt trong khung và kính hai phòng vài ngày', 'Suspect aluminum conducts heat around the glass; measure inner frame and glass temperatures in both rooms at noon over days'),
                correct: true,
                feedback: q('Đo nhiệt độ mặt trong cả khung và kính ở hai phòng vào cùng giờ trưa nhiều ngày sẽ kiểm chứng trực tiếp cầu truyền nhiệt qua khung nhôm.', 'Measuring inner frame and glass temperatures in both rooms at noon across several days directly tests heat flow through aluminum.')
              },
              {
                text: q('Nghi kính hộp phòng trái bị rỗng khí; thay toàn bộ kính phòng trái trước rồi để nguyên khung nhôm đặc', 'Suspect left double glazing lost its air; replace only the glass panes while leaving the solid aluminum frame'),
                correct: false,
                feedback: q('Kính hai phòng có khác nhau không? Thay kính rồi thì con có biết thêm gì về chỗ đang khác nhau?', 'Do the panes differ between rooms? Would new panes tell you anything about what does differ?')
              },
              {
                text: q('Nghi màu sơn tường phòng trái tối hơn nên hút nắng; sơn lại tường phòng trái rồi ước chừng bằng tay', 'Suspect left wall paint is darker and absorbs heat; repaint the left room and judge temperature by hand'),
                correct: false,
                feedback: q('Đề có nói tường hai phòng khác màu không?', 'Does the question say the walls have different colours?')
              }
            ],
            hint: q('Hai phòng khác nhau ở món nào? Con đo món ấy bằng gì để khỏi đoán bằng tay?', 'Which part differs between the rooms? What could you use to measure it instead of guessing by touch?'),
            explain: q(
              'Nhôm là kim loại dẫn nhiệt rất tốt nên nhiệt ngoài sân đi vòng qua khung nhôm vào phòng. Kiểm bằng cách cùng giờ trưa đo nhiệt độ mặt trong khung và kính ở cả hai phòng trong nhiều ngày.',
              'Solid aluminum conducts heat well, letting outdoor heat bypass the glass through the frame. Test by measuring inner frame and glass temperatures at noon in both rooms over several days.'
            )
          },
          {
            id: 'p8cn-a2',
            type: 'mcq',
            kind: 'real-world',
            skill: 'p8-cn-act',
            prompt: q(
              'Giả sử nhóm con muốn biết hai tấm nhựa trong ép sát nhau có chặn nóng bằng hai tấm chừa khe không. So sao cho công bằng?',
              'Suppose your group wants to test if two pressed clear plastic sheets block heat as well as two with a gap. How to test fairly?'
            ),
            figure: { svg: D.figA2(), alt: q('Bên trái hai tấm nhựa ép sát nhau, bên phải hai tấm nhựa chừa khe ở giữa', 'Left two plastic sheets pressed together, right two plastic sheets separated by a gap') },
            options: [
              {
                text: q('Đặt hộp ép sát ngoài sân nắng, hộp có khe dưới hiên râm rồi xem li nước nào ấm lên chậm hơn', 'Place the pressed-sheet box in direct sun and the gapped box under shade, then see which water warms slower'),
                correct: false,
                feedback: q('Một hộp phơi nắng, một hộp trong râm thì sao biết kết quả là do có khe khí hay do bóng râm?', 'With one box in sun and one in shade, how know whether the air gap or the shade mattered?')
              },
              {
                text: q('Dùng một tấm nhựa mỏng cho hộp ép sát và dùng tấm xốp dày cho hộp có khe rồi cùng đo nhiệt độ', 'Use thin plastic for the pressed box and thick foam for the gapped box, then compare their temperatures'),
                correct: false,
                feedback: q('Đổi sang tấm xốp dày đã làm khác chất liệu — cần giữ nguyên những gì giữa hai hộp?', 'Switching to thick foam changes the material—what must remain identical between both setups?')
              },
              {
                text: q('Đổ nhiều nước đá vào hộp có khe, đổ ít nước ấm vào hộp ép sát rồi sau 10 phút sờ tay ngoài hộp', 'Pour lots of ice water into the gapped box and warm water into the pressed box, then feel outside after 10 min'),
                correct: false,
                feedback: q('Lượng nước và nhiệt độ ban đầu đã khác nhau ngay từ đầu thì phép so có còn công bằng không?', 'When water amount and starting temperature already differ, is the comparison still fair?')
              },
              {
                text: q('Cùng hai tấm nhựa, cùng hộp, cùng chỗ nắng, cùng lượng nước, chỉ đổi có khe hay không, đo cùng giờ, 3 lần', 'Same two plastic sheets, box, sunny spot, and water amount, changing only the gap, timed equally for 3 trials'),
                correct: true,
                feedback: q('Giữ nguyên tấm nhựa, hộp, chỗ nắng, lượng nước và thời gian đo, chỉ đổi có khe hay không và lặp 3 lần là công bằng nhất.', 'Keeping sheets, boxes, sun, water, and duration identical while changing only the gap across 3 trials is fairest.')
              }
            ],
            hint: q('Điều duy nhất được đổi là gì? Một lần đo đã đủ tin chưa?', 'What is the one thing you may change? Is a single run enough to trust?'),
            explain: q(
              'So công bằng cần cùng hai tấm nhựa, cùng hộp, cùng chỗ nắng, cùng lượng nước và cùng thời gian đo, chỉ đổi ép sát hay có khe, làm lặp 3 lần.',
              'A fair test uses the same plastic sheets, boxes, sunny spot, water amount, and time, changing only pressed versus gapped across 3 trials.'
            )
          },
          {
            id: 'p8cn-a3',
            type: 'open',
            kind: 'explain',
            skill: 'p8-cn-act',
            prompt: q(
              'Em nhỏ thấy ô kính cửa nứt một đường, định lấy tay miết thử coi có bể không. Con trả lời em thế nào?',
              'Your younger sibling sees a crack across a glass door and wants to rub it with their hand to check if it breaks. What do you say?'
            ),
            figure: { svg: D.figA3(), alt: q('Ô kính xanh nhạt có vết nứt dài kèm câu hỏi con nói gì với em', 'Light blue glass pane with a long crack asking what to tell a younger sibling') },
            points: [
              q('Ngăn ngay: đừng chạm hay miết vì kính nứt dễ bể bất ngờ, cắt tay rất sâu.', 'Stop at once: never touch or rub cracked glass; it can shatter suddenly and cut deeply.'),
              q('Giữ an toàn: đứng lùi ra xa khỏi cửa và mang dép để tránh mảnh kính.', 'Stay safe: step well back from the door and wear sandals against shards.'),
              q('Xử lí tiếp: gọi người lớn ra che chắn lại chỗ nứt và kêu thợ thay.', 'Next step: call an adult to cover the cracked pane and arrange repair.')
            ],
            model: q(
              'Đừng miết tay lên kính em ơi! Kính đã nứt có thể bể ập xuống bất ngờ và cắt tay rất sâu đó. Mình đứng lùi ra xa, mang dép vào rồi gọi ba mẹ ra che lại và kêu thợ xử lí nhé.',
              'Do not rub that glass! A cracked pane can shatter suddenly and cause deep cuts. Let us step well back, put on sandals, and call an adult to cover it and call a repair technician.'
            ),
            explain: q(
              'Cần nêu đủ ba ý: ngăn chạm vì kính nứt có thể bể bất ngờ, cắt sâu; đứng lùi ra xa và mang dép; gọi người lớn che lại và kêu thợ xử lí.',
              'Cover three points: stop touching because cracked glass can shatter and cut deeply; step back and wear sandals; call an adult to cover it and get a technician.'
            ),
            hint: q('Kính nứt gây nguy hiểm gì nếu ấn tay lên, mình cần làm gì với chân và cần báo cho ai?', 'What danger happens if you press cracked glass, what should you put on your feet, and who should you call?')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: hai li giống nhau đựng nước máy cùng nhiệt độ thêm hai cục đá bằng nhau; một li bọc một lớp nilon sát li, một li bọc nilon phồng có bọt khí (loại gói hàng); cứ 10 phút coi đá còn lại bao nhiêu, ghi trong 40 phút; viết 2 câu nối bọt khí với khe giữa hai tấm kính.',
          'At-home mission: fill two identical glasses with equal tap water and equal ice cubes; wrap one snugly in plain plastic film and the other in bubble wrap; check remaining ice every 10 minutes for 40 minutes; write 2 sentences linking trapped air bubbles to the double-glazing gap.'
        )
      },

      review: {
        cards: [
          { id: 'p8cn-r1', front: q('Vì sao kính hộp chừa khe không khí ở giữa lại chặn nóng tốt hơn một tấm kính dày?', 'Why does double glazing with an air gap block heat better than one thick pane?'), back: q('Kính dẫn nhiệt khá dễ, còn không khí nằm yên trong khe hẹp là vật dẫn nhiệt kém nên cản phần lớn dòng nhiệt.', 'Glass conducts heat fairly easily, whereas still air in a narrow gap is a poor conductor that slows heat flow.') },
          { id: 'p8cn-r2', front: q('Hai con số thật có nguồn về kính hộp là gì?', 'What are two sourced facts about double glazing?'), back: q('Không khí dẫn nhiệt kém kính khoảng 40 lần; mỗi m², mỗi °C, mỗi giây cửa một lớp khoảng 4,8\u00A0J còn hai lớp khoảng 2,7\u00A0J.', 'Air conducts about 40× less than glass; per m² per °C per second, single glazing is ~4.8\u00A0J versus ~2.7\u00A0J for double.') },
          { id: 'p8cn-r3', front: q('Vì sao giữa hai tấm kính hộp thường gặp không phải là chân không, và kính hộp có tự làm mát không?', 'Is there a vacuum inside common double glazing, and does it cool a room?'), back: q('Loại thường gặp chứa không khí khô hoặc khí khác bịt kín; kính hộp không tự làm mát mà chỉ làm nhiệt vô chậm lại.', 'Common units seal dry air or gas inside; double glazing does not cool a room, it only slows heat entering.') },
          { id: 'p8cn-r4', front: q('Tính phần nhiệt lượng bớt lọt vào phòng trong 1 giờ gồm mấy bước?', 'How do you find heat saved in 1 hour?'), back: q('Lấy hiệu nhiệt lọt mỗi giây của hai loại cửa, nhân diện tích, nhân độ chênh, nhân 3\u00A0600 giây rồi đổi sang kJ.', 'Multiply the per-second difference by area, temperature gap, and 3,600 seconds, then convert to kJ.') },
          { id: 'p8cn-r5', front: q('Quy tắc an toàn khi gặp cửa kính bị nứt hoặc vỡ là gì?', 'What safety rules apply around cracked or broken glass?'), back: q('Không gõ hay tì tay lên kính nứt; không đứng lên bệ cửa; kính bể để người lớn dọn.', 'Never tap or lean on cracked glass; never stand on sills; let adults clean broken glass.') }
        ]
      },

      summary: {
        figure: { svg: D.summary(), alt: q('Sơ đồ tóm tắt: không khí dẫn kém kính khoảng 40 lần, cửa một lớp khoảng 4,8 J, hai lớp khoảng 2,7 J', 'Summary diagram: air conducts ~40x less than glass, single ~4.8 J, double ~2.7 J') },
        keyPoints: [
          { svg: D.kp1(), alt: q('Hai tấm kính kẹp khe khí yên giúp cản nhiệt truyền vào phòng', 'Two glass panes trapping still air to slow heat entering'), text: q('Lớp khí khô nằm yên cản phần lớn dòng nhiệt.', 'Trapped still dry air slows most incoming heat.') },
          { svg: D.kp2(), alt: q('Hai mốc có nguồn: kém khoảng 40 lần và từ khoảng 4,8 xuống 2,7 J', 'Two sourced marks: about 40 times less and ~4.8 down to ~2.7 J'), text: q('Khí dẫn kém kính ~40 lần; cửa ~4,8 xuống ~2,7\u00A0J.', 'Air conducts ~40× less; ~4.8 down to ~2.7\u00A0J.') },
          { svg: D.kp3(), alt: q('Tính kilôjun bớt mỗi giờ và đối chiếu đủ hai cột bảng cửa', 'Compute kJ saved per hour and check both window table columns'), text: q('Tính kJ bớt mỗi giờ và so đủ hai cột bảng.', 'Compute kJ saved per hour and check both columns.') },
          { svg: D.ch2c(), alt: q('Ô kính nứt nhắc không chạm hay tì tay lên kính', 'Cracked pane reminding never to touch or lean on glass'), text: q('Không gõ, không tì kính nứt; kính bể gọi người lớn.', 'Never tap cracked glass; call adults for broken glass.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Ôn lại dẫn nhiệt, đối lưu và bức xạ nhiệt.', 'Review conduction, convection, and thermal radiation.') },
          { lesson: 'p8-thermal-energy', note: q('Ôn lại nhiệt năng, nhiệt lượng và đơn vị jun.', 'Review thermal energy, heat transfer, and joules.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'Visaothenhi', verified: '2027-01-01', title: q('Vì sao mặc nhiều lớp áo lại ấm hơn?', 'Why are many thin layers warmer? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=BYn9V8hqidg' },
      { kind: 'video', lang: 'en', source: 'Cut to the Answer', verified: '2027-01-01', title: q('Kính hai lớp giữ nhiệt ra sao (tiếng Anh; đừng thử lửa)', 'Double glazing: how it keeps heat in (skip the flame test)'), url: 'https://www.youtube.com/watch?v=aRTsaoBAK9Q' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
