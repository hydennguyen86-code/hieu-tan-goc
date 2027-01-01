/*
 * c8-battery-leak — Pin bỏ quên: bột trắng trong điều khiển ở đâu ra?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Consumer Reports, https://www.consumerreports.org/batteries/whybatteriesleak/ [trích]: khí hydrogen làm hở miếng bịt, potassium hydroxide theo ra, gặp carbon dioxide thành potassium carbonate; chất này hại da, mắt.
 * - FDK, tài liệu an toàn pin kiềm 2026, https://www.fdk.com/product_e/alkaline_e/SDS/pdf/AC2026E02.pdf [trích]: dung dịch KOH chiếm khoảng 15% khối lượng pin LR6 (cỡ AA), kẽm 17%.
 * - Energizer, sổ tay pin kiềm, https://data.energizer.com/pdfs/alkaline_appman.pdf [trích]: khí hydrogen là sản phẩm phụ của mọi pin kiềm; cất nơi mát, khô; không trộn pin mới với cũ; không mổ, không đập.
 * - SAO LẠI NHƯ THẾ?, https://www.youtube.com/watch?v=-Z07pAM_DY4 [đọc phần lớn lời thoại và mô tả, tiếng Việt]: pin nằm yên vẫn còn phản ứng, khí ép miếng bịt, bột trắng là potassium carbonate; năm 1959; dặn không chạm, không thổi.
 * - WHYBOUNDD, https://www.youtube.com/watch?v=DzhxeG-suxw [đọc phần lớn lời thoại, tiếng Anh]: chất rỉ ra không phải acid; khí hydrogen và chỗ thoát áp; nửa sau nói về pin sodium. Lưu ý: việc xử lí pin rỉ là của người lớn.
 * Chỉ dùng các con số có nguồn ở trên (15%, năm 1959); mọi con số khác trong trò chơi và câu hỏi là số giả sử để luyện tập.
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

  function drawBattery(x, y, w, h) {
    let s = '';
    s += rect(x, y, w, h, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
    s += rect(x + Math.round(w * 0.2), y, Math.round(w * 0.42), h, { fill: '#3b82f6' });
    s += rect(x + w, y + Math.round(h * 0.28), 10, Math.round(h * 0.44), { rx: 2, fill: '#94a3b8', stroke: '#475569', 'stroke-width': 1.8 });
    return s;
  }

  function drawPowder(cx, cy) {
    let s = '';
    [[0, 0], [10, -8], [12, 8], [-6, 10], [4, 16]].forEach(([dx, dy]) => {
      s += circle(cx + dx, cy + dy, 4.5, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.4 });
    });
    return s;
  }

  function drawCO2(cx, cy) {
    let s = '';
    s += circle(cx - 10, cy, 5, { fill: '#dc2626' });
    s += circle(cx, cy, 6, { fill: '#0f172a' });
    s += circle(cx + 10, cy, 5, { fill: '#dc2626' });
    return s;
  }

  const D = {
    hook() {
      let s = '';
      s += rect(52, 24, 296, 106, { rx: 12, fill: '#1e293b', stroke: '#0f172a', 'stroke-width': 2 });
      s += rect(74, 42, 252, 70, { rx: 6, fill: '#334155' });
      s += path('M 84 77 L 94 65 L 104 89 L 114 65 L 124 77', { fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.5 });
      s += drawBattery(130, 52, 134, 50);
      s += drawPowder(126, 68);
      s += same(302, 86, '?', '#facc15', 26);
      s += lab(200, 184, 'Bột trắng từ đâu ra?', 'Where is the powder from?', '#334155');
      return card(s, 234);
    },

    ch1a() {
      let s = '';
      s += drawBattery(108, 36, 174, 68);
      s += circle(146, 70, 5, { fill: 'none', stroke: '#0f172a', 'stroke-width': 1.8 });
      s += circle(164, 58, 4, { fill: 'none', stroke: '#0f172a', 'stroke-width': 1.8 });
      s += circle(166, 82, 4, { fill: 'none', stroke: '#0f172a', 'stroke-width': 1.8 });
      s += lab(200, 180, 'Kẽm phản ứng sinh khí H₂', 'Zinc slowly forms H₂ gas', '#334155');
      return card(s, 230);
    },

    ch1b() {
      let s = '';
      s += drawBattery(108, 36, 174, 68);
      s += circle(116, 62, 4, { fill: 'none', stroke: '#0f172a', 'stroke-width': 1.8 });
      s += circle(116, 78, 4, { fill: 'none', stroke: '#0f172a', 'stroke-width': 1.8 });
      s += line(112, 70, 80, 70, { stroke: '#dc2626', 'stroke-width': 3.5 });
      s += path('M 90 62 L 74 70 L 90 78 Z', { fill: '#dc2626' });
      s += lab(200, 180, 'Khí ép hở miếng bịt đầu pin', 'Gas pushes the seal open', '#334155');
      return card(s, 230);
    },

    ch1c() {
      let s = '';
      s += drawBattery(124, 36, 166, 68);
      s += circle(104, 68, 9, { fill: '#c4b5fd', stroke: '#7c3aed', 'stroke-width': 1.8 });
      s += circle(94, 88, 7, { fill: '#c4b5fd', stroke: '#7c3aed', 'stroke-width': 1.8 });
      s += lab(200, 180, 'Dung dịch base rỉ ra ngoài', 'Base solution leaks out', '#334155');
      return card(s, 230);
    },

    ch1d() {
      let s = '';
      s += drawBattery(138, 38, 152, 64);
      s += circle(112, 70, 8, { fill: '#c4b5fd', stroke: '#7c3aed', 'stroke-width': 1.6 });
      s += drawCO2(76, 48);
      s += drawPowder(116, 66);
      s += lab(200, 180, 'Gặp CO₂ thành muối trắng', 'Meets CO₂ to form powder', '#334155');
      return card(s, 230);
    },

    realNum() {
      let s = '';
      s += lab(200, 26, 'Hai con số thật', 'Two real numbers', '#0f172a', 21);
      s += rect(8, 62, 384, 58, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 86, 'Dung dịch KOH ~15% pin AA', 'KOH solution ~15% of AA', '#92400e', 21);
      s += rect(8, 132, 384, 58, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 154, 'Pin kiềm bán từ năm 1959', 'Alkaline cells sold 1959', '#0369a1', 21);
      return card(s, 208);
    },

    ch2a() {
      let s = '';
      s += rect(6, 20, 388, 140, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 52, 'mol KOH : 2 → mol K₂CO₃', 'mol KOH ÷ 2 → mol K₂CO₃', '#0f172a', 21);
      s += lab(200, 112, 'mol K₂CO₃ × 138 = gam', 'mol K₂CO₃ × 138 = grams', '#1d4ed8', 21);
      s += lab(200, 196, 'Tính theo phương trình', 'Compute from equation', '#334155');
      return card(s, 246);
    },

    ch2b() {
      let s = '';
      s += rect(10, 30, 184, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(102, 74, 'Nhiệt (°C)', 'Temp (°C)', '#0f172a', 21);
      s += rect(206, 30, 184, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(298, 74, 'Độ ẩm (%)', 'Humid (%)', '#0f172a', 21);
      s += lab(200, 184, 'So đủ hai cột bảng', 'Check both table rules', '#334155');
      return card(s, 234);
    },

    ch2c() {
      let s = '';
      s += drawBattery(118, 34, 154, 62);
      s += drawPowder(112, 56);
      s += circle(116, 62, 28, { fill: 'none', stroke: '#dc2626', 'stroke-width': 3 });
      s += line(96, 42, 136, 82, { stroke: '#dc2626', 'stroke-width': 3 });
      s += lab(200, 182, 'Không chạm hay thổi bột', 'Never touch or blow dust', '#334155');
      return card(s, 232);
    },

    summary() {
      let s = '';
      s += rect(8, 26, 124, 108, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(70, 70, '~15% KOH', '~15% KOH', '#92400e', 21);
      s += rect(138, 26, 124, 108, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 70, '1959', '1959', '#0369a1', 22);
      s += rect(268, 26, 124, 108, { rx: 8, fill: '#f1f5f9', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(330, 70, 'K₂CO₃', 'K₂CO₃', '#0f172a', 22);
      s += lab(200, 184, 'Base rỉ gặp CO₂ thành muối', 'Leaked base + CO₂ → salt', '#334155');
      return card(s, 234);
    },

    figC1() {
      let s = '';
      s += rect(36, 78, 128, 24, { rx: 10, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += drawPowder(96, 66);
      s += circle(88, 42, 4, { fill: 'none', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += circle(108, 36, 5, { fill: 'none', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += rect(236, 78, 128, 24, { rx: 10, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += drawPowder(296, 66);
      s += lab(200, 182, 'Sao đĩa trái sủi bọt?', 'Why does left dish fizz?', '#1d4ed8');
      return card(s, 232);
    },

    figC2() {
      let s = '';
      [20, 35, 50].forEach((deg, i) => {
        const x = 22 + i * 124;
        s += rect(x, 26, 108, 92, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
        s += lab(x + 54, 68, deg + ' °C', deg + '°C', '#0f172a', 21);
      });
      s += lab(200, 184, 'Cách thử nào chắc?', 'Which test is sure?', '#1d4ed8');
      return card(s, 234);
    },

    figP1() {
      let s = '';
      s += drawBattery(88, 44, 134, 54);
      s += circle(248, 70, 10, { fill: '#c4b5fd', stroke: '#7c3aed', 'stroke-width': 1.8 });
      s += rect(266, 48, 72, 24, { rx: 4, fill: '#ddd6fe', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 182, 'Quỳ tím đổi màu gì?', 'What color turns litmus?', '#1d4ed8');
      return card(s, 232);
    },

    figP2() {
      let s = '';
      s += drawBattery(122, 34, 146, 56);
      s += circle(104, 62, 9, { fill: '#c4b5fd', stroke: '#7c3aed', 'stroke-width': 1.8 });
      s += lab(200, 182, 'Bạn Trí nhầm ở đâu?', 'Where is Tri wrong?', '#1d4ed8');
      return card(s, 232);
    },

    figP3() {
      let s = '';
      s += rect(108, 22, 184, 114, { rx: 12, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
      s += rect(138, 12, 124, 14, { rx: 4, fill: '#64748b' });
      s += drawBattery(144, 62, 104, 42);
      s += circle(132, 84, 7, { fill: '#c4b5fd', stroke: '#7c3aed', 'stroke-width': 1.6 });
      s += lab(200, 184, 'Có thành bột muối không?', 'Does salt powder form?', '#1d4ed8');
      return card(s, 234);
    },

    figP4() {
      let s = '';
      s += rect(8, 18, 384, 144, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 50, 'Có 1,12 g KOH', '1.12 g of KOH', '#0f172a', 21);
      s += lab(200, 112, 'Sinh ra ? gam K₂CO₃', 'Produces ? g K₂CO₃', '#1d4ed8', 21);
      s += lab(200, 198, 'Tính khối lượng muối?', 'Find the salt mass?', '#1d4ed8');
      return card(s, 246);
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
      s += lab(62, 36, 'Chỗ', 'Spot', '#0f172a', 21);
      s += lab(182, 36, 'Nhiệt °C', 'Temp °C', '#0f172a', 21);
      s += lab(312, 36, 'Ẩm %', 'Humid %', '#0f172a', 21);
      s += rect(12, 78, 376, 206, { rx: 6, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.4 });
      const rows = [
        ['A', '45', '40'],
        ['B', '26', '90'],
        ['C', '28', '55'],
        ['D', '38', '80']
      ];
      rows.forEach((r, i) => {
        const y = 114 + i * 48;
        s += '<g class="spot-row">';
        s += same(62, y, r[0], '#0f172a', 22);
        s += same(182, y, r[1], '#334155', 22);
        s += same(312, y, r[2], '#334155', 22);
        s += '</g>';
      });
      s += lab(200, 316, 'Chọn chỗ cất pin nào?', 'Which spot fits best?', '#1d4ed8');
      return card(s, 364);
    },

    figA1() {
      let s = '';
      s += rect(6, 24, 188, 108, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(100, 68, 'Mới + cũ', 'New + old', '#0f172a', 21);
      s += rect(206, 24, 188, 108, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(300, 68, 'Hai pin mới', 'Two new', '#0f172a', 21);
      s += lab(200, 184, 'Nghi gì, kiểm sao?', 'Suspect and test?', '#1d4ed8');
      return card(s, 234);
    },

    figA2() {
      let s = '';
      s += drawBattery(46, 46, 98, 42);
      s += drawBattery(244, 46, 98, 42);
      s += lab(200, 182, 'So pin sao công bằng?', 'How to compare fairly?', '#1d4ed8');
      return card(s, 232);
    },

    figA3() {
      let s = '';
      s += rect(64, 28, 272, 98, { rx: 10, fill: '#1e293b' });
      s += drawBattery(126, 52, 148, 50);
      s += drawPowder(122, 68);
      s += lab(200, 182, 'Con nói gì với em?', 'What do you tell them?', '#1d4ed8');
      return card(s, 232);
    },

    kp1() {
      let s = '';
      s += drawBattery(122, 32, 152, 58);
      s += drawPowder(114, 54);
      s += lab(200, 168, 'Base rỉ gặp CO₂ thành bột', 'Leaked base + CO₂ → dust', '#334155');
      return card(s, 218);
    },

    kp2() {
      let s = '';
      s += rect(16, 26, 368, 96, { rx: 10, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 66, '~15% KOH · năm 1959', '~15% KOH · year 1959', '#92400e', 21);
      s += lab(200, 168, 'Hai mốc có nguồn', 'Two sourced marks', '#334155');
      return card(s, 218);
    },

    kp3() {
      let s = '';
      s += lab(200, 64, 'Tính mol theo phương trình', 'Compute mol from equation', '#0f172a', 21);
      s += lab(200, 128, 'So đủ hai cột bảng', 'Check both table rules', '#475569', 21);
      return card(s, 180);
    }
  };

  KL.registerLesson({
    id: 'c8-battery-leak',
    version: 1,
    minutes: 30,
    subject: 'chemistry',
    grade: 8,
    title: q('Pin bỏ quên: bột trắng trong điều khiển ở đâu ra?', 'The forgotten battery: where did the white powder come from?'),
    summary: q(
      'Bài mở rộng Base và Muối: viên pin nằm yên trong tủ, bột trắng ở đầu pin từ đâu chui ra?',
      'Base and Salt extension: a battery sits untouched in a drawer, so where did the white powder come from?'
    ),
    terms: [
      q('base mạnh', 'strong base'),
      q('muối', 'salt'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('mol', 'mole')
    ],
    steps: {
      hook: {
        scenario: q(
          'Mùa mưa hết xài quạt máy, cái điều khiển nằm trong hộc tủ từ Tết. Giờ lấy ra bấm hoài không chạy. Ba mở nắp lưng, thấy đầu hai viên pin đóng đầy bột trắng, lò xo xỉn đen. Pin không hề dính nước, vỏ thép còn nguyên.',
          'After fan season ends, the remote sits in a drawer for months. Now it will not work. Dad opens the back and finds white powder crusted on both battery ends and a dark spring, though the steel shells never got wet.'
        ),
        prompt: q('Viên pin nằm im trong tủ, bột trắng ở đầu pin từ đâu chui ra?', 'The battery sat untouched in a drawer—where did the white powder on its ends come from?'),
        figure: { svg: D.hook(), alt: q('Điều khiển màu đen mở nắp lộ viên pin xám dải xanh dương có bột trắng bám gần lò xo và dấu hỏi', 'Black remote open showing gray blue-striped battery with white powder by the spring and a question mark') },
        options: [
          { text: q('Bụi mịn trong hộc tủ lâu ngày bay vô bám dày quanh lò xo kim loại thành lớp bột trắng', 'Fine dust in the drawer settled tightly around the metal spring over months into white powder') },
          { text: q('Dung dịch base rỉ qua miếng bịt hở rồi gặp khí carbon dioxide tạo muối trắng', 'Base liquid leaked past an open seal and reacted with CO₂ into white salt') },
          { text: q('Vỏ thép ngoài viên pin bị ẩm nhẹ nên tự bong thành lớp sơn trắng đọng lại quanh đầu pin', 'Moisture in the drawer caused white paint on the steel battery shell to peel off around the ends') },
          { text: q('Pin hết điện làm nhựa nắp lưng điều khiển bị mục dần thành vụn trắng dính vô đầu pin', 'Once empty, the plastic remote cover crumbled slowly into fine white grains stuck onto the cells') }
        ],
        answer: 1,
        reveal: q(
          'Với pin kiềm (chữ Alkaline trên vỏ), bên trong có bột kẽm và dung dịch potassium hydroxide là một base mạnh. Phản ứng chậm sinh khí ép hở miếng bịt cho dung dịch rỉ ra, gặp carbon dioxide trong không khí tạo muối trắng potassium carbonate.',
          'Alkaline cells hold zinc powder and potassium hydroxide, a strong base. A slow reaction makes gas that opens the seal so liquid leaks out and reacts with carbon dioxide in air to form white potassium carbonate.'
        )
      },

      explore: {
        intro: q(
          'Đoán trước rồi mới mở kết quả ở hai trò nhỏ dưới đây. Các con số giờ chạy xe trong trò 1 là số giả sử để con luyện so sánh.',
          'Predict before revealing results in the two mini-games below. Run times in Game 1 are assumed values for practice.'
        ),
        widget: 'c8-battery-leak/lab',
        tasks: [
          { id: 'c8vl-t1', auto: true, text: q('Trò "Pin chạy được lâu hơn hay mau hết hơn?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "Does the battery last longer or run out faster?": get 4 cases right on the first try.') },
          { id: 'c8vl-t2', auto: true, text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "What does this clue say?": get 4 cases right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao viên pin kiềm nằm yên trong điều khiển lại rỉ rồi thành bột trắng?', 'Why does a forgotten alkaline battery leak and form white powder?'),
            items: [
              { svg: D.ch1a(), alt: q('Viên pin kiềm có các vòng tròn nhỏ khí hydrogen sinh ra từ phản ứng chậm bên trong', 'Alkaline battery showing small hollow hydrogen gas circles from a slow internal reaction'), text: q('Hết điện rồi, kẽm trong pin kiềm vẫn phản ứng chậm, sinh chút khí hydrogen.', 'Even when drained, zinc in an alkaline cell reacts slowly and forms hydrogen gas.') },
              { svg: D.ch1b(), alt: q('Khí hydrogen dồn lại đẩy mũi tên đỏ ép lên miếng nhựa bịt ở đầu pin', 'Trapped hydrogen gas pressing a red arrow against the plastic seal at the battery end'), text: q('Khí không có lối ra nên ép dần làm hở miếng nhựa bịt ở đầu pin.', 'With nowhere to go, the gas builds up and pushes the end seal open.') },
              { svg: D.ch1c(), alt: q('Giọt dung dịch màu tím nhạt rỉ ra từ đầu viên pin kiềm', 'Pale purple droplets of base solution leaking out of the alkaline battery end'), text: q('Miếng bịt hở, dung dịch base mạnh potassium hydroxide theo đó rỉ ra ngoài.', 'Once the seal opens, strong base potassium hydroxide solution leaks outside.') },
              { svg: D.ch1d(), alt: q('Giọt dung dịch gặp phân tử carbon dioxide đen đỏ tạo các chấm bột trắng potassium carbonate', 'Leaked droplets meeting black-and-red carbon dioxide molecules to form white potassium carbonate powder'), text: q('Ngoài không khí, chất rỉ gặp carbon dioxide thành muối trắng potassium carbonate.', 'In air, the leaked base meets carbon dioxide and turns into white potassium carbonate.') }
            ]
          },
          {
            type: 'figure',
            svg: D.realNum(),
            alt: q('Hai con số thật có nguồn: dung dịch KOH chiếm khoảng 15% khối lượng pin cỡ AA; pin kiềm gia dụng bán ra từ năm 1959', 'Two sourced facts: KOH solution is about 15% of an AA battery mass; household alkaline batteries have been sold since 1959')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Chất chảy ra từ pin kiềm là acid?” Không: với pin kiềm, chất rỉ ra là base mạnh.', '“Is liquid leaking from an alkaline battery acid?” No: in alkaline cells, it is a strong base.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Pin hết điện là bên trong hết phản ứng?” Không: kẽm bên trong vẫn còn phản ứng chậm.', '“Once a battery dies, do reactions stop?” No: zinc inside still reacts slowly.')
          },
          {
            type: 'check',
            question: {
              id: 'c8vl-c1',
              type: 'mcq',
              kind: 'explain',
              skill: 'c8-vl-why',
              prompt: q('Giả sử thầy có đĩa trái đựng bột trắng ở đầu pin rỉ, đĩa phải đựng muối ăn; thầy đeo găng và kính, nhỏ giấm: đĩa trái sủi bọt, đĩa phải im. Vì sao?', 'Suppose the teacher puts battery white powder on the left dish and table salt on the right; wearing gloves and goggles, the teacher adds vinegar and only the left fizzes. Why?'),
              figure: { svg: D.figC1(), alt: q('Hai đĩa đựng bột trắng: đĩa trái có các bọt khí nhỏ nổi lên, đĩa phải nằm im', 'Two dishes of white powder: left dish fizzing with tiny gas bubbles, right dish calm') },
              options: [
                {
                  text: q('Bột trắng ở đầu pin còn điện nên dòng điện làm các giọt giấm sôi bùng thành bọt khí', 'Leftover electricity in the powder boiled vinegar into bubbles'),
                  correct: false,
                  feedback: q('Bột trên đĩa có nối với mạch điện nào không? Vậy bọt khí phải do điều gì?', 'Is the powder on the dish joined to any circuit? So what else could make bubbles?')
                },
                {
                  text: q('Potassium carbonate gặp acid trong giấm sinh khí carbon dioxide, còn muối ăn thì không', 'Potassium carbonate reacts with vinegar acid to make CO₂, unlike salt'),
                  correct: true,
                  feedback: q('Muối potassium carbonate tác dụng với acid trong giấm tạo khí carbon dioxide gây sủi bọt, còn muối ăn không phản ứng.', 'Potassium carbonate reacts with acid in vinegar to produce carbon dioxide bubbles, whereas table salt does not.')
                },
                {
                  text: q('Muối ăn tan hết ngay lập tức vào giấm nên mắt thường không kịp nhìn thấy bọt khí nổi lên', 'Table salt dissolved so fast in vinegar that the bubbles escaped before anyone noticed them'),
                  correct: false,
                  feedback: q('Khi muối ăn tan trong nước hay giấm, có phản ứng sinh khí mới nào xảy ra không?', 'When table salt dissolves in vinegar, does any chemical reaction produce a new gas?')
                },
                {
                  text: q('Giấm có tính base mạnh nên chỉ phản ứng sủi bọt với lớp bột vỏ thép bong từ đầu pin', 'Vinegar is a strong base that fizzes only when mixed with steel dust peeled off the cell'),
                  correct: false,
                  feedback: q('Giấm chua. Con nhớ lại chất có vị chua thường thuộc nhóm nào?', 'Vinegar is sour. Which group do sour substances usually belong to?')
                }
              ],
              hint: q('Con nhớ lại bột trắng tên gì, trong tên có nhóm nào? Nhóm ấy gặp giấm chua thì dễ thoát ra khí gì?', 'Recall the name of the powder: which group is in it? Which gas may escape when it meets sour vinegar?'),
              explain: q(
                'Bột trắng là muối potassium carbonate. Khi gặp acid trong giấm, nó phản ứng sinh khí carbon dioxide làm sủi bọt, còn muối ăn không phản ứng với giấm.',
                'The white powder is potassium carbonate, which reacts with acid in vinegar to release carbon dioxide gas bubbles, whereas table salt does not react.'
              )
            }
          },
          {
            type: 'chain',
            title: q('Tính lượng muối theo phương trình và chọn chỗ cất pin hợp', 'Computing salt mass from the equation and picking a storage spot'),
            items: [
              { svg: D.ch2a(), alt: q('Sơ đồ tính mol KOH chia 2 ra mol K2CO3 rồi nhân 138 ra khối lượng gam', 'Flowchart converting KOH moles divided by 2 to K2CO3 moles then times 138 for grams'), text: q('Đổi khối lượng ra mol, dùng tỉ lệ 2:1 trong phương trình rồi nhân khối lượng mol.', 'Convert mass to moles, apply the 2:1 equation ratio, then multiply by molar mass.') },
              { svg: D.ch2b(), alt: q('Hai cột tiêu chí bảng chọn chỗ cất pin: nhiệt độ độ C và độ ẩm phần trăm', 'Two storage table columns: temperature in degrees C and humidity percent'), text: q('Đọc bảng bốn chỗ cất pin cần so đủ cả cột nhiệt độ lẫn cột độ ẩm.', 'When checking storage spots in a table, verify both temperature and humidity columns.') },
              { svg: D.ch2c(), alt: q('Viên pin có bột trắng được khoanh vòng đỏ gạch chéo nhắc không chạm hay thổi', 'Battery with white powder inside a crossed red circle reminding not to touch or blow it'), text: q('Chất rỉ từ pin kiềm ăn da và hại mắt nên việc xử lí luôn dành cho người lớn.', 'Alkaline battery leaks harm skin and eyes, so cleanup always belongs to adults.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Không chạm, thổi, nếm bột pin; dính da, mắt: xối nước sạch 15 phút, gọi người lớn, dính mắt đi khám ngay; không mở vỏ, đốt pin.', 'Never touch, blow, or taste battery dust; flush skin or eyes with clean water for 15 minutes and call an adult; see a doctor at once for eyes; never open or burn cells.')
          },
          {
            type: 'check',
            question: {
              id: 'c8vl-c2',
              type: 'mcq',
              kind: 'real-world',
              skill: 'c8-vl-act',
              prompt: q(
                'Giả sử một phòng thử nghiệm muốn biết chỗ nóng có làm pin kiềm rỉ sớm hơn không. Cách nào chắc nhất?',
                'Suppose a testing lab wants to check if warm storage makes alkaline batteries leak sooner. Which plan is most reliable?'
              ),
              figure: { svg: D.figC2(), alt: q('Ba tủ thử ghi 20 độ C, 35 độ C và 50 độ C kèm câu hỏi cách thử nào chắc', 'Three test cabinets labeled 20 C, 35 C, and 50 C asking which test is sure') },
              options: [
                {
                  text: q('Đặt một viên pin duy nhất ngoài sân nắng gắt, hễ thấy nó rỉ là kết luận ngay chỗ nóng gây rỉ', 'Leave one single battery in hot sun and conclude heat causes leaks'),
                  correct: false,
                  feedback: q('Chỉ thử một viên duy nhất mà không có nhóm đối chứng ở chỗ mát thì sao biết chắc do nhiệt độ?', 'Testing just one battery with no cooler comparison group—how be sure temperature caused it?')
                },
                {
                  text: q('Xếp pin cũ sắp hết hạn vô tủ nóng và xếp pin mới sản xuất vô tủ mát rồi đếm số viên rỉ', 'Put older near-expiry cells in the warm cabinet and fresh cells in the cool cabinet to count leaks'),
                  correct: false,
                  feedback: q('Pin ở hai tủ đã khác hẳn tuổi pin ngay từ đầu — làm sao biết rỉ sớm là do nóng hay do pin cũ?', 'The cells already differed in age from the start—how tell if heat or age caused the leaks?')
                },
                {
                  text: q('Chia 60 viên cùng loại, cùng ngày sản xuất vô 3 tủ 20, 35, 50\u00A0°C, cùng độ ẩm, đếm mỗi tháng', 'Split 60 same-date cells into 3 cabinets (20, 35, 50\u00A0°C), equal humidity'),
                  correct: true,
                  feedback: q('Giữ cùng loại pin, cùng ngày sản xuất và cùng độ ẩm trên 60 viên, chỉ đổi nhiệt độ 20, 35, 50\u00A0°C là công bằng nhất.', 'Using 60 matching same-date cells at equal humidity across 20, 35, and 50\u00A0°C isolates temperature fairly.')
                },
                {
                  text: q('Đi hỏi vài người quen xem nhà ai hay bị rỉ pin trong điều khiển để suy ra ảnh hưởng nhiệt độ', 'Ask a few neighbors whose home remotes leak most often to estimate how temperature affects leaking'),
                  correct: false,
                  feedback: q('Mỗi nhà dùng pin khác hãng, khác thời gian và độ ẩm — lời kể có thay được phép thử kiểm soát không?', 'Different homes use different brands, ages, and humidity—can anecdotes replace a controlled test?')
                }
              ],
              hint: q('Muốn biết là do nóng thì các nhóm pin chỉ được khác nhau điều gì? Một viên đã đủ tin chưa?', 'To know heat is the cause, what is the only thing that may differ? Is one cell enough to trust?'),
              explain: q(
                'Cách chắc nhất là dùng 60 viên cùng loại, cùng ngày sản xuất, chia đều vô 3 tủ 20\u00A0°C, 35\u00A0°C và 50\u00A0°C, giữ cùng độ ẩm rồi đếm số viên rỉ mỗi tháng.',
                'The reliable test splits 60 identical same-date batteries across 20\u00A0°C, 35\u00A0°C, and 50\u00A0°C cabinets at equal humidity, counting leaks monthly.'
              )
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c8vl-p1',
            type: 'mcq',
            kind: 'connect',
            skill: 'c8-vl-why',
            prompt: q(
              'Giả sử thầy chạm mẩu giấy quỳ tím ẩm vô chất lỏng vừa rỉ ở đầu pin kiềm. Quỳ tím dễ đổi màu gì, vì sao?',
              'Suppose the teacher touches damp purple litmus paper to fresh liquid leaked from an alkaline battery. What color does it turn, and why?'
            ),
            figure: { svg: D.figP1(), alt: q('Mẩu giấy quỳ tím chạm vào giọt chất lỏng tím nhạt rỉ ở đầu pin kiềm kèm câu hỏi quỳ tím đổi màu gì', 'Litmus paper strip touching pale purple liquid leaked from an alkaline cell asking what color it turns') },
            options: [
              {
                text: q('Đổi sang màu xanh vì potassium hydroxide là base, trong nước tạo ra ion OH⁻', 'Turns blue because potassium hydroxide is a base that produces OH⁻ ions in water'),
                correct: true,
                feedback: q('Potassium hydroxide là base mạnh tạo ion OH⁻ trong nước nên làm giấy quỳ tím đổi sang màu xanh.', 'Potassium hydroxide is a strong base releasing OH⁻ ions in water, turning purple litmus paper blue.')
              },
              {
                text: q('Đổi sang màu đỏ vì chất lỏng rỉ từ mọi viên pin đều là dung dịch acid mạnh', 'Turns red because liquid leaking from every battery is always a strong acid solution'),
                correct: false,
                feedback: q('Chữ Alkaline trên vỏ pin cho biết dung dịch bên trong thuộc nhóm nào?', 'What does the word Alkaline on the case say about the solution inside?')
              },
              {
                text: q('Giữ nguyên màu tím vì chất rỉ ra là nước cất tinh khiết không mang tính acid hay base', 'Stays purple because the leaked liquid is pure water with neither acid nor base properties'),
                correct: false,
                feedback: q('Nước cất có làm xỉn đen lò xo và ăn da không — chất lỏng trong pin kiềm là dung dịch gì?', 'Does pure water tarnish springs and burn skin—what solution is sealed inside an alkaline cell?')
              },
              {
                text: q('Chuyển thành màu đen ngay lập tức vì bột kẽm nhuộm kín hết toàn bộ mẩu giấy quỳ', 'Turns black immediately because solid zinc dust stains the entire strip of litmus paper'),
                correct: false,
                feedback: q('Đề bài nói thầy chạm giấy quỳ vô chất lỏng vừa rỉ — chất chỉ thị này phản ứng với tính chất nào?', 'The litmus touches the leaked solution—which chemical property does litmus paper indicate?')
              }
            ],
            hint: q('Chất rỉ ra tên gì, tên ấy cho biết nó thuộc nhóm nào? Nhóm đó làm quỳ tím ra sao?', 'What is the leaked substance called, and which group is it in? What does that group do to litmus?'),
            explain: q(
              'Chất lỏng rỉ từ pin kiềm là dung dịch potassium hydroxide, một base mạnh có ion OH⁻ trong nước nên làm quỳ tím đổi sang màu xanh.',
              'Liquid from an alkaline battery is potassium hydroxide, a strong base whose OH⁻ ions turn damp purple litmus paper blue.'
            )
          },
          {
            id: 'c8vl-p2',
            type: 'mcq',
            kind: 'find-error',
            skill: 'c8-vl-why',
            prompt: q(
              'Bạn Trí nói: "Pin chảy acid ra nên lấy baking soda rắc vô cho trung hoà." Với pin kiềm, Trí nhầm ở đâu?',
              'Tri says: "The battery leaked acid, so sprinkle baking soda to neutralize it." For an alkaline battery, where is Tri wrong?'
            ),
            figure: { svg: D.figP2(), alt: q('Viên pin kiềm có giọt chất lỏng tím nhạt rỉ ra kèm câu hỏi bạn Trí nhầm ở đâu', 'Alkaline battery with pale purple droplet leaking asking where Tri is wrong') },
            options: [
              {
                text: q('Pin kiềm chảy nước tinh khiết nên chẳng cần trung hoà mà cứ để tự khô là sạch', 'Alkaline cells leak plain water so drying cleans it with no reaction'),
                correct: false,
                feedback: q('Nếu chỉ là nước tinh khiết thì sao chất rỉ từ pin kiềm lại làm xỉn lò xo và ăn da tay?', 'If it were plain water, why would alkaline battery leaks corrode springs and irritate skin?')
              },
              {
                text: q('Chất rỉ ra đúng là acid nhưng baking soda quá mạnh nên sẽ làm chảy luôn vỏ nhựa', 'The leak is indeed acid, yet baking soda is too strong and would melt the plastic shell'),
                correct: false,
                feedback: q('Kiểm lại vế đầu của Trí: với pin kiềm, chất rỉ ra là acid hay là base?', 'Check Tri’s first claim: in an alkaline battery, is the leaked substance an acid or a base?')
              },
              {
                text: q('Baking soda đúng là trung hoà được pin kiềm nhưng phải trộn thêm nước nóng mới có tác dụng', 'Baking soda does neutralize alkaline leaks, only needing hot water mixed in to react'),
                correct: false,
                feedback: q('Baking soda hơi nghiêng về phía acid hay phía base? Thêm nước nóng có đổi được phía ấy không?', 'Does baking soda lean to the acid side or the base side? Would hot water change that?')
              },
              {
                text: q('Chất rỉ ở pin kiềm là base mạnh, baking soda không trung hoà được; cần acid yếu và người lớn xử lí', 'Alkaline leaks are strong base; baking soda fails, needing weak acid and an adult'),
                correct: true,
                feedback: q('Với pin kiềm chất rỉ là base mạnh nên baking soda không trung hoà được; cần acid yếu và để người lớn xử lí.', 'Alkaline leaks are strong base so baking soda cannot neutralize them; a weak acid and adult cleanup are needed.')
              }
            ],
            hint: q('Con soi từng vế trong lời Trí: pin kiềm chảy ra chất gì? Muốn trung hoà chất ấy thì cần nhóm nào?', 'Check each part of what Tri says: what leaks from an alkaline cell? Which group would neutralise it?'),
            explain: q(
              'Trí nhầm chất rỉ là acid. Với pin kiềm, đó là base mạnh nên baking soda không trung hoà được; muốn trung hoà base cần acid yếu, và việc xử lí pin rỉ luôn của người lớn. Lỡ dính da thì chỉ xối nước, đừng bôi giấm.',
              'Tri mistook the leak for acid. In alkaline cells it is a strong base that baking soda cannot neutralize; neutralizing a base needs a weak acid and must be done by an adult. If it gets on skin, just flush with water; do not apply vinegar.'
            )
          },
          {
            id: 'c8vl-p3',
            type: 'mcq',
            kind: 'what-if',
            skill: 'c8-vl-why',
            prompt: q(
              'Giả sử viên pin kiềm vừa rỉ được bỏ ngay vô hũ kín chỉ chứa khí nitrogen khô, không có carbon dioxide. Bột potassium carbonate có hình thành không, vì sao?',
              'Suppose a freshly leaking alkaline battery is sealed inside a jar holding only dry nitrogen gas, with no carbon dioxide. Does potassium carbonate powder form, and why?'
            ),
            figure: { svg: D.figP3(), alt: q('Viên pin đang rỉ đặt trong hũ kín ghi khí nitrogen khô kèm câu hỏi có thành bột muối không', 'Leaking battery sealed inside a jar of dry nitrogen asking whether salt powder forms') },
            options: [
              {
                text: q('Vẫn hình thành y như ngoài trời vì khí nitrogen tự phản ứng với KOH tạo muối carbonate', 'Still forms just like outdoors because nitrogen gas reacts with KOH to produce carbonate salt'),
                correct: false,
                feedback: q('Trong công thức K₂CO₃ có nguyên tố carbon — khí nitrogen có chứa nguyên tố carbon không?', 'The formula K₂CO₃ contains carbon—does pure nitrogen gas supply any carbon atoms?')
              },
              {
                text: q('Hình thành nhanh hơn gấp đôi vì hũ đóng kín giữ lại toàn bộ chất lỏng không cho bay hơi', 'Forms twice as fast because sealing the jar stops all liquid from evaporating into air'),
                correct: false,
                feedback: q('Hũ kín giữ lại chất lỏng. Nhưng trong hũ có đủ mọi chất mà phản ứng cần không?', 'The jar keeps the liquid in. But does it hold everything the reaction needs?')
              },
              {
                text: q('Không hình thành vì thiếu chất tham gia carbon dioxide, đầu pin chỉ còn potassium hydroxide', 'No, as the reactant carbon dioxide is missing; only potassium hydroxide stays on the end'),
                correct: true,
                feedback: q('Thiếu khí carbon dioxide thì không xảy ra phản ứng tạo K₂CO₃, nên trên đầu pin chỉ còn potassium hydroxide.', 'Without carbon dioxide, the reaction to K₂CO₃ cannot occur, leaving only potassium hydroxide on the battery.')
              },
              {
                text: q('Không hình thành vì khí nitrogen biến dung dịch potassium hydroxide ngược lại thành bột kẽm', 'Does not form because nitrogen gas turns potassium hydroxide back into metallic zinc powder'),
                correct: false,
                feedback: q('Trong khí nitrogen có nguyên tử kẽm nào không? Vậy kẽm lấy đâu ra?', 'Does nitrogen gas hold any zinc atoms? So where would zinc come from?')
              }
            ],
            hint: q('Con kể tên các chất tham gia tạo ra bột trắng. Trong hũ này còn đủ chúng không?', 'Name the reactants that make the white powder. Are all of them present in this jar?'),
            explain: q(
              'Phản ứng tạo potassium carbonate cần hai chất tham gia là potassium hydroxide và carbon dioxide. Trong hũ chỉ có nitrogen khô, thiếu carbon dioxide nên bột muối không hình thành, chỉ còn potassium hydroxide.',
              'Forming potassium carbonate requires both potassium hydroxide and carbon dioxide. In dry nitrogen without carbon dioxide, no carbonate powder forms—only potassium hydroxide remains.'
            )
          },
          {
            id: 'c8vl-p4',
            type: 'numeric',
            kind: 'compute',
            skill: 'c8-vl-act',
            prompt: q(
              'Giả sử có 1,12\u00A0g KOH rỉ ra và phản ứng hết: 2KOH + CO₂ → K₂CO₃ + H₂O. Sinh ra mấy gam K₂CO₃ (K = 39, O = 16, H = 1, C = 12)?',
              'Suppose 1.12\u00A0g of KOH leaks and reacts fully: 2KOH + CO₂ → K₂CO₃ + H₂O. How many grams of K₂CO₃ form (K = 39, O = 16, H = 1, C = 12)?'
            ),
            figure: { svg: D.figP4(), alt: q('Khung trắng ghi 1,12 g KOH tác dụng CO2 tạo K2CO3 và hỏi khối lượng gam muối sinh ra', 'White box showing 1.12 g KOH + CO2 to K2CO3 asking how many grams of salt form') },
            answer: 1.38,
            tolerance: 0,
            unit: q('g', 'g'),
            commonErrors: [
              { value: 2.76, feedback: q('2,76\u00A0g là coi số mol K₂CO₃ bằng số mol KOH — nhìn lại hệ số 2 trước KOH trong phương trình xem?', '2.76\u00A0g assumes equal moles of K₂CO₃ and KOH—recheck the coefficient 2 before KOH in the equation?') },
              { value: 0.01, feedback: q('0,01 mới là số mol K₂CO₃ sinh ra — đề bài đang hỏi mấy gam muối lận nhé?', '0.01 is only the moles of K₂CO₃ formed—what step converts moles into grams?') },
              { value: 1.12, feedback: q('1,12\u00A0g là khối lượng KOH ban đầu — khối lượng K₂CO₃ có bằng khối lượng KOH không?', '1.12\u00A0g is the starting KOH mass—does product K₂CO₃ have the same mass as KOH?') }
            ],
            hint: q('Phương trình cho tỉ lệ số mol, còn đề cho gam và hỏi gam. Vậy con cần đổi gì trước, đổi gì sau?', 'The equation gives mole ratios, but the question gives and asks for grams. What do you convert first, and last?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: đã ra số mol chưa, hai hệ số có bằng nhau không, đã đổi lại ra gam chưa?', 'Not yet. Ask: do you have moles, are the two coefficients equal, and did you convert back to grams?'),
            explain: q(
              'M(KOH) = 39 + 16 + 1 = 56\u00A0g/mol → n(KOH) = 1,12 : 56 = 0,02\u00A0mol. Theo tỉ lệ 2:1, n(K₂CO₃) = 0,01\u00A0mol; M(K₂CO₃) = 138\u00A0g/mol → m = 0,01 × 138 = 1,38\u00A0g.',
              'M(KOH) = 56\u00A0g/mol so n(KOH) = 1.12 ÷ 56 = 0.02\u00A0mol. By the 2:1 ratio, n(K₂CO₃) = 0.01\u00A0mol; M(K₂CO₃) = 138\u00A0g/mol, giving 0.01 × 138 = 1.38\u00A0g.'
            )
          },
          {
            id: 'c8vl-p5',
            type: 'order',
            kind: 'explain',
            skill: 'c8-vl-act',
            prompt: q(
              'Sắp đúng thứ tự 5 chặng của viên pin kiềm bị bỏ quên trong điều khiển.',
              'Arrange the 5 stages of an alkaline battery left forgotten inside a remote.'
            ),
            figure: { svg: D.figP5(), alt: q('Năm ô số trống từ 1 tới 5 để sắp năm chặng pin bị bỏ quên', 'Five blank numbered boxes 1 to 5 for ordering the stages of a forgotten battery') },
            items: [
              { text: q('Pin cạn mà vẫn nằm yên trong điều khiển', 'The drained battery stays untouched inside the remote') },
              { text: q('Kẽm phản ứng chậm, khí hydrogen dồn lại bên trong', 'Zinc reacts slowly and hydrogen gas builds up inside') },
              { text: q('Miếng nhựa bịt ở đầu pin bị ép hở ra', 'The plastic seal at the battery end gets pushed open') },
              { text: q('Dung dịch potassium hydroxide rỉ ra ngoài', 'Potassium hydroxide solution leaks out of the battery') },
              { text: q('Chất rỉ gặp carbon dioxide thành lớp bột trắng', 'The leaked liquid meets carbon dioxide to form white powder') }
            ],
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Chuỗi đúng: pin cạn nằm trong điều khiển → kẽm phản ứng chậm sinh khí hydrogen dồn lại → miếng bịt hở ra → dung dịch rỉ ra ngoài → gặp carbon dioxide thành bột trắng.',
              'Right order: drained battery stays inside → zinc reacts slowly making hydrogen gas → seal opens → solution leaks out → meets carbon dioxide to form white powder.'
            )
          },
          {
            id: 'c8vl-p6',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-vl-act',
            prompt: q(
              'Giả sử bảng ghi 4 chỗ cất pin: 26 tới 45\u00A0°C, ẩm 40 tới 90%. Tờ hướng dẫn giả sử dặn không quá 30\u00A0°C và ẩm không quá 65%. Chọn chỗ nào?',
              'Suppose the table lists 4 storage spots: 26 to 45\u00A0°C, 40 to 90% humidity. Assumed rules allow at most 30\u00A0°C and 65% humidity. Which spot?'
            ),
            figure: { svg: D.figP6(), alt: q('Bảng bốn chỗ cất pin A, B, C, D với cột nhiệt độ cao nhất độ C và độ ẩm phần trăm', 'Table of four battery storage spots A, B, C, D showing max temperature C and humidity percent') },
            options: [
              {
                text: q('Chỗ A vì độ ẩm chỉ 40% là khô ráo nhất trong bốn chỗ', 'Spot A because 40% humidity is the driest of all four'),
                correct: false,
                feedback: q('Chỗ A nóng tới 45\u00A0°C — có đạt mốc không quá 30\u00A0°C không?', 'Spot A reaches 45\u00A0°C—does that stay within the 30\u00A0°C limit?')
              },
              {
                text: q('Chỗ C vì 28\u00A0°C và độ ẩm 55% đều đạt cả hai mốc', 'Spot C because 28\u00A0°C and 55% humidity both pass'),
                correct: true,
                feedback: q('Chỗ C đạt cả hai điều kiện: 28\u00A0°C (không quá 30\u00A0°C) và ẩm 55% (không quá 65%).', 'Spot C passes both rules: 28\u00A0°C (at most 30\u00A0°C) and 55% humidity (at most 65%).')
              },
              {
                text: q('Chỗ B vì nhiệt độ chỉ 26\u00A0°C là mát mẻ nhất bảng', 'Spot B because 26\u00A0°C is the coolest spot in the table'),
                correct: false,
                feedback: q('Chỗ B có độ ẩm tới 90% — có đạt mốc không quá 65% không?', 'Spot B has 90% humidity—does that meet the 65% limit?')
              },
              {
                text: q('Chỗ D vì 38\u00A0°C và 80% đều nằm ở khoảng giữa bảng', 'Spot D because 38\u00A0°C and 80% sit near the middle'),
                correct: false,
                feedback: q('So cả hai số của chỗ D (38\u00A0°C và 80%) với mốc 30\u00A0°C và 65% xem có số nào đạt không?', 'Compare both Spot D numbers (38\u00A0°C and 80%) against 30\u00A0°C and 65%—does either pass?')
              }
            ],
            hint: q('Tờ hướng dẫn dặn mấy điều? Chỗ nào làm đúng được hết?', 'How many conditions does the leaflet set? Which spot meets them all?'),
            explain: q(
              'Chỗ A quá nóng (45\u00A0°C); chỗ B quá ẩm (90%); chỗ D vượt cả hai mốc. Chỉ chỗ C (28\u00A0°C, ẩm 55%) đạt cả hai yêu cầu.',
              'Spot A is too hot (45\u00A0°C); B is too humid (90%); D exceeds both. Only Spot C (28\u00A0°C, 55%) meets both limits.'
            )
          }
        ]
      },

      apply: {
        intro: q(
          'Vận dụng kiến thức vừa học vào việc kiểm pin trong nhà, thử nghiệm công bằng và xử lí an toàn. Các tình huống sau đều là giả sử.',
          'Apply what you learned to checking household batteries, fair testing, and safety. The scenarios below are assumed cases.'
        ),
        questions: [
          {
            id: 'c8vl-a1',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-vl-why',
            prompt: q(
              'Giả sử hai điều khiển cùng loại chung hộc tủ; sau ba tháng cái trái rỉ, cái phải không; trái lắp một viên mới với một viên cũ, phải lắp hai viên mới. Nghi gì, kiểm sao?',
              'Suppose two identical remotes share one drawer; after three months the left leaks (one new, one old) while the right stays clean (two new). Suspect and test?'
            ),
            figure: { svg: D.figA1(), alt: q('Hai ô so sánh: trái ghi Mới cộng cũ, phải ghi Hai pin mới', 'Two comparison boxes: left says New + old, right says Two new') },
            options: [
              {
                text: q('Nghi trộn mới cũ làm viên yếu dễ rỉ; phòng thử nghiệm lắp nhiều đồng hồ, nửa trộn nửa mới, đếm số rỉ', 'Suspect mixing new and old stresses the weak cell; a test lab runs many clocks, half mixed, half new'),
                correct: true,
                feedback: q('Trộn pin mới với cũ ép viên yếu quá sức nên dễ sinh khí và rỉ; thử trên nhiều đồng hồ chia hai nhóm cùng chỗ sẽ kiểm chắc nhất.', 'Mixing new and old stresses the weaker cell to make gas and leak; testing many identical clocks in two groups checks this reliably.')
              },
              {
                text: q('Nghi hộc tủ bên trái ẩm hơn bên phải dù nằm sát nhau; chuyển cái trái qua bên phải rồi khỏi đo thêm', 'Suspect the left side of the same drawer is damper; move the left remote to the right side without counting'),
                correct: false,
                feedback: q('Hai điều khiển nằm chung một hộc tủ thì độ ẩm có khác nhau nhiều không?', 'Both remotes share one drawer, so would the humidity differ much?')
              },
              {
                text: q('Nghi vỏ nhựa điều khiển trái hút ẩm làm rỉ pin; thay vỏ nhựa điều khiển trái rồi tiếp tục trộn pin cũ', 'Suspect the left plastic case absorbs moisture; replace the case while still mixing old and new batteries'),
                correct: false,
                feedback: q('Vỏ hai điều khiển có khác nhau không? Thay vỏ rồi thì con biết thêm được gì?', 'Do the two cases differ? What would a new case tell you?')
              },
              {
                text: q('Nghi viên pin mới ở điều khiển trái quá mạnh làm rỉ; chỉ cần lắp thử một cặp pin cũ cho một đồng hồ', 'Suspect the new cell was too strong; test one pair of old batteries in a single clock'),
                correct: false,
                feedback: q('Thử trên một đồng hồ duy nhất không có nhóm đối chứng hai pin mới thì có kết luận chắc được không?', 'Can testing just one clock without a two-new-cell control group prove whether mixing causes leaks?')
              }
            ],
            hint: q('Hai điều khiển khác nhau ở điều gì? Muốn tin chắc thì so một cái hay so hai nhóm nhiều cái?', 'What differs between the remotes? To be sure, do you compare one device or two groups of many?'),
            explain: q('Nghi viên pin cũ yếu bị ép quá sức nên dễ sinh khí và rỉ. Phòng thử nghiệm lắp nhiều đồng hồ giống nhau, nửa trộn mới với cũ, nửa toàn pin mới, rồi đếm số cái rỉ. Ở nhà đừng thử trộn: người lớn thay cả bộ pin mới cùng loại.', 'Suspect the weak old cell is overdriven, producing gas and leaking. A test lab can run many identical clocks, half mixed and half all new, then count leaks. Never try mixing at home: an adult should replace the whole set with new cells of one type.')
          },
          {
            id: 'c8vl-a2',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-vl-act',
            prompt: q(
              'Giả sử nhóm con muốn biết pin kiềm loại nào chạy đèn pin lâu hơn. So sao cho công bằng?',
              'Suppose your group wants to find which alkaline battery brand runs a flashlight longer. How to test fairly?'
            ),
            figure: { svg: D.figA2(), alt: q('Hai viên pin xám dải xanh đặt cạnh nhau kèm câu hỏi so pin sao công bằng', 'Two gray blue-striped batteries side by side asking how to compare fairly') },
            options: [
              {
                text: q('Lắp loại một vô đèn nhỏ, loại hai vô đèn lớn sáng gấp đôi rồi bấm giờ coi đèn nào tắt trước', 'Put brand one in a small flashlight and brand two in a bright lamp, then time which turns off first'),
                correct: false,
                feedback: q('Hai cái đèn tiêu thụ điện khác hẳn nhau — làm sao biết kết quả là do pin chứ không phải do đèn?', 'Two different flashlights draw different power—how tell if the battery or the lamp caused the difference?')
              },
              {
                text: q('Lấy một viên loại một mới mua và một viên loại hai đã xài dở trong nhà rồi thử trên cùng một đèn', 'Test one brand-new cell of brand one against a half-used cell of brand two in the same flashlight'),
                correct: false,
                feedback: q('Một viên mới nguyên còn một viên đã xài dở thì lượng điện ban đầu có công bằng không?', 'If one cell is fresh and the other partly used, is the starting comparison fair?')
              },
              {
                text: q('Đọc quảng cáo trên vỏ hộp xem hãng nào in hình tia sét to hơn rồi chọn loại đó mà khỏi cần thử', 'Read box ads to see which brand prints a bigger lightning bolt and pick it without testing'),
                correct: false,
                feedback: q('Hình vẽ quảng cáo trên hộp có thay thế được phép đo thời gian chạy đèn thực tế không?', 'Can artwork on a package replace measuring real flashlight run times?')
              },
              {
                text: q('Cùng cỡ, cùng còn mới, cùng kiểu đèn, bật liên tục cùng nhiệt độ phòng, mỗi loại thử nhiều viên', 'Same size, all fresh, same flashlight model, run nonstop at room temperature, testing several cells each'),
                correct: true,
                feedback: q('Giữ nguyên cỡ pin, độ mới, kiểu đèn, chế độ bật liên tục và nhiệt độ phòng trên nhiều viên mỗi loại là công bằng nhất.', 'Matching size, freshness, lamp model, nonstop use, and room temperature across several cells per brand is fairest.')
              }
            ],
            hint: q('Điều duy nhất được đổi là gì? Thử một viên mỗi loại đã đủ tin chưa?', 'What is the one thing you may change? Is one cell of each kind enough to trust?'),
            explain: q(
              'So công bằng cần dùng pin cùng cỡ, cùng còn mới, cùng một kiểu đèn, bật liên tục trong cùng nhiệt độ phòng và mỗi loại thử nhiều viên.',
              'A fair comparison uses the same size, fresh cells, identical flashlight models, continuous running at the same room temperature, and several cells per brand.'
            )
          },
          {
            id: 'c8vl-a3',
            type: 'open',
            kind: 'explain',
            skill: 'c8-vl-act',
            prompt: q(
              'Em nhỏ thấy bột trắng ở đầu pin trong điều khiển, định lấy móng tay cạo ra. Con trả lời em thế nào?',
              'Your younger sibling sees white powder on a remote battery and wants to scrape it off with a fingernail. What do you say?'
            ),
            figure: { svg: D.figA3(), alt: q('Điều khiển mở nắp lộ pin có bột trắng kèm câu hỏi con nói gì với em', 'Open remote showing a battery with white powder asking what to tell a younger sibling') },
            points: [
              q('Ngăn ngay: đừng chạm tay, đừng thổi vì bột đó ăn da và rất hại mắt.', 'Stop at once: never touch or blow it; the powder burns skin and harms eyes.'),
              q('Đặt điều khiển xuống, gọi người lớn đeo găng ra xử lí an toàn.', 'Set the remote down and call an adult to wear gloves and handle it.'),
              q('Lỡ dính da hay mắt thì xối nước sạch 15 phút, báo người lớn; dính mắt đi khám ngay.', 'If on skin or eyes, flush 15 minutes and tell an adult; for eyes, see a doctor now.')
            ],
            model: q('Khoan đã em ơi, đừng cạo và đừng thổi nha! Bột trắng ở đầu pin ăn da và rất hại mắt. Em đặt điều khiển xuống để mình gọi ba mẹ đeo găng xử lí. Lỡ dính thì xối nước sạch 15 phút và báo người lớn ngay; dính mắt phải đi khám liền.', 'Stop, do not scrape it or blow on it! That white powder irritates skin and harms eyes. Put the remote down so an adult with gloves can handle it. If any gets on you, flush with water for 15 minutes and tell an adult; for eyes, see a doctor right away.'),
            explain: q('Cần đủ ba ý: ngăn chạm và không thổi vì bột ăn da, hại mắt; đặt điều khiển xuống gọi người lớn đeo găng xử lí; lỡ dính thì xối nước sạch 15 phút, báo người lớn, dính mắt phải đi khám ngay.', 'Cover three points: stop touching or blowing since it harms skin and eyes; put it down for an adult with gloves; flush with clean water for 15 minutes, tell an adult, and see a doctor at once for eyes.'),
            hint: q('Bột trắng đầu pin gây hại gì cho da và mắt, cần nhờ ai xử lí và làm gì nếu lỡ dính phải?', 'How does battery powder harm skin and eyes, who should handle it, and what if some gets on you?')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn đi kiểm các món chạy pin trong nhà; con cầm giấy ghi bảng gồm tên món, mấy viên, lần cuối dùng khi nào; người lớn mở nắp coi và tháo pin của món lâu không xài; viết 2 câu nói vì sao món nằm yên vẫn cần kiểm. Thấy bột trắng thì dừng, để người lớn đeo găng lo. Pin cúc áo cất xa em nhỏ; nghi em nuốt thì đi cấp cứu ngay.',
          'At-home mission: check battery-powered items around home with an adult; record a table of item name, cell count, and last use; let the adult open covers and remove cells from unused items; write 2 sentences on why untouched devices still need checking. If you see white powder, stop and leave it to an adult with gloves. Keep button cells away from small children; if one may be swallowed, go to emergency care at once.'
        )
      },

      review: {
        cards: [
          { id: 'c8vl-r1', front: q('Vì sao pin kiềm bỏ quên lại có bột trắng ở đầu pin?', 'Why does a forgotten alkaline battery get white powder on its ends?'), back: q('Kẽm phản ứng chậm sinh khí hydrogen ép hở miếng bịt; dung dịch KOH rỉ ra gặp CO₂ trong không khí tạo muối trắng K₂CO₃.', 'Zinc reacts slowly making hydrogen gas that opens the seal; leaked KOH meets CO₂ in air to form white K₂CO₃.') },
          { id: 'c8vl-r2', front: q('Hai con số thật có nguồn về pin kiềm là gì?', 'What are two sourced facts about alkaline batteries?'), back: q('Dung dịch KOH chiếm khoảng 15% khối lượng pin cỡ AA; pin kiềm gia dụng được bán ra từ năm 1959.', 'KOH solution makes up about 15% of an AA battery mass; household alkaline cells have been sold since 1959.') },
          { id: 'c8vl-r3', front: q('Hai điều hay nhầm về pin kiềm bị rỉ là gì?', 'What are two common myths about leaking alkaline batteries?'), back: q('Chất rỉ ở pin kiềm là base mạnh (không phải acid), và pin hết điện bên trong vẫn còn phản ứng chậm.', 'Alkaline leaks are a strong base (not acid), and drained cells still undergo slow internal reactions.') },
          { id: 'c8vl-r4', front: q('Tính khối lượng K₂CO₃ từ khối lượng KOH theo phương trình gồm mấy bước?', 'How do you calculate K₂CO₃ mass from KOH mass?'), back: q('Đổi gam KOH ra số mol, chia 2 theo tỉ lệ 2:1 để ra số mol K₂CO₃ rồi nhân khối lượng mol 138.', 'Convert KOH grams to moles, divide by 2 using the 2:1 ratio for K₂CO₃ moles, then multiply by 138.') },
          { id: 'c8vl-r5', front: q('Quy tắc an toàn khi thấy pin có bột trắng hoặc rỉ là gì?', 'What safety rules apply when a battery leaks white powder?'), back: q('Không chạm, thổi hay nếm; dính da, mắt thì xối nước sạch 15 phút, báo người lớn, dính mắt đi khám ngay; không mở vỏ, không đốt.', 'Never touch, blow, or taste; flush skin or eyes for 15 minutes, tell an adult, see a doctor at once for eyes; never open or burn.') }
        ]
      },

      summary: {
        figure: { svg: D.summary(), alt: q('Sơ đồ tóm tắt: dung dịch KOH khoảng 15%, bán từ năm 1959, gặp CO2 tạo muối K2CO3', 'Summary diagram: ~15% KOH, sold since 1959, meets CO2 to form K2CO3') },
        keyPoints: [
          { svg: D.kp1(), alt: q('Viên pin kiềm rỉ dung dịch base gặp CO2 tạo lớp bột muối trắng', 'Alkaline cell leaking base that meets CO2 to form white salt powder'), text: q('Base rỉ gặp CO₂ thành muối trắng K₂CO₃.', 'Leaked base meets CO₂ to form white K₂CO₃.') },
          { svg: D.kp2(), alt: q('Hai mốc có nguồn: khoảng 15% KOH và pin kiềm bán từ năm 1959', 'Two sourced marks: about 15% KOH and alkaline batteries sold since 1959'), text: q('KOH ~15% pin AA; bán từ năm 1959.', 'KOH ~15% of AA cell; sold since 1959.') },
          { svg: D.kp3(), alt: q('Tính mol theo phương trình và so đủ hai cột bảng chọn chỗ cất pin', 'Compute moles from equation and check both columns of storage table'), text: q('Tính mol theo phương trình, so hai cột bảng.', 'Compute moles and check both table columns.') },
          { svg: D.ch2c(), alt: q('Vòng đỏ gạch chéo nhắc không chạm hay thổi bột trắng ở đầu pin', 'Red crossed circle reminding never to touch or blow battery white powder'), text: q('Không chạm, không thổi bột; nhờ người lớn xử lí.', 'Never touch or blow dust; let adults handle it.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Ôn lại base, acid và chất chỉ thị quỳ tím.', 'Review bases, acids, and purple litmus indicator.') },
          { lesson: 'c8-salts', note: q('Ôn lại tính chất của muối và phản ứng tạo muối.', 'Review properties of salts and salt-forming reactions.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'SAO LẠI NHƯ THẾ?', verified: '2027-01-01', title: q('Vì sao pin để lâu bị chảy nước?', 'Why do old batteries leak? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=-Z07pAM_DY4' },
      { kind: 'video', lang: 'en', source: 'WHYBOUNDD', verified: '2027-01-01', title: q('Pin rỉ ra không phải acid (tiếng Anh, xử lí là việc người lớn)', 'Why your batteries leak (it is not acid; adult cleanup only)'), url: 'https://www.youtube.com/watch?v=DzhxeG-suxw' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
