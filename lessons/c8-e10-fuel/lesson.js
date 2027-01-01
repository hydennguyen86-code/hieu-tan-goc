/*
 * c8-e10-fuel — Xăng E10: pha cồn vô xăng, sao phải canh nước?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Bộ Công Thương, 85 câu hỏi về xăng E10, https://moit.gov.vn/tin-tuc/phat-trien-nang-luong/85-cau-hoi-giai-dap-thac-mac-cua-nguoi-tieu-dung-ve-xang-e10.html [trích]: E10 dùng cả nước từ 1/6/2026; ethanol làm từ ngô, sắn, mía; ethanol hút ẩm nên bồn phải kín; không tự pha, không tự lọc bỏ ethanol.
 * - Quy chuẩn QCVN 01:2022/BKHCN và Sửa đổi 01:2026, https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-16-2022-TT-BKHCN-Quy-chuan-ky-thuat-xang-nhien-lieu-diezen-va-nhien-lieu-sinh-hoc-546055.aspx [trích]: ethanol 8–10% thể tích, nước không quá 0,2%.
 * - Hiệp hội Nhiên liệu Tái tạo Mỹ, 2018, https://ethanolrfa.org/file/1989/Fuel-Ethanol-Industry-Guidelines-Specifications-2018.pdf [trích]: E10 giữ được khoảng 0,5% nước ở 15,5 °C; quá mức thì tách lớp.
 * - Giờ Mới Hiểu, https://www.youtube.com/watch?v=IFhS7xQED7E [đọc lời thoại, tiếng Việt]: chữ E và số 10 nghĩa là gì; từ củ sắn ra ethanol; vì sao phải tách nước.
 * - PetroClear Filters, https://www.youtube.com/watch?v=--HUhYrFLyo [đọc lời thoại, tiếng Anh]: cho nước nhuộm màu vô xăng và vô E10 rồi so lớp đáy.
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
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });
  const q = (vi, en) => ({ vi, en });

  function drawPump(x, y) {
    let s = '';
    s += rect(x, y, 108, 114, { rx: 8, fill: '#15803d', stroke: '#14532d', 'stroke-width': 2 });
    s += rect(x + 16, y + 16, 76, 42, { rx: 5, fill: '#ffffff' });
    s += same(x + 54, y + 46, 'E10', '#15803d', 24);
    s += rect(x + 110, y + 36, 14, 52, { rx: 4, fill: '#475569' });
    return s;
  }

  function drawTube(x, y, h, bottomH, bottomColor, dots) {
    let s = '';
    s += rect(x, y, 48, h, { rx: 6, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
    const topH = h - 18 - bottomH;
    if (topH > 0) s += rect(x + 3, y + 15, 42, topH, { rx: 2, fill: '#fef08a' });
    if (bottomH > 0) s += rect(x + 3, y + h - 3 - bottomH, 42, bottomH, { rx: 2, fill: bottomColor || '#3b82f6' });
    for (let i = 0; i < 4; i++) s += line(x + 36, y + 20 + i * 20, x + 46, y + 20 + i * 20, { stroke: '#64748b', 'stroke-width': 1.4 });
    if (dots) {
      dots.forEach(([dx, dy]) => { s += circle(x + dx, y + dy, 3.4, { fill: '#7c3aed' }); });
    }
    return s;
  }

  const D = {
    hook() {
      let s = drawPump(64, 28);
      s += drawTube(228, 36, 102, 0, null, [[14, 34], [30, 52], [18, 72], [32, 86]]);
      s += same(324, 92, '?', '#dc2626', 28);
      s += lab(200, 188, 'Sao phải canh nước?', 'Why keep water out?', '#334155');
      return card(s, 236);
    },

    ch1a() {
      let s = drawPump(52, 26);
      s += rect(196, 34, 156, 98, { rx: 8, fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': 1.8 });
      [[224, 58], [268, 78], [312, 60], [244, 104], [300, 102]].forEach(([cx, cy]) => {
        s += circle(cx, cy, 5, { fill: '#7c3aed' });
      });
      s += lab(200, 188, 'Cồn pha tới 10%', 'Ethanol up to 10%', '#334155');
      return card(s, 236);
    },

    ch1b() {
      let s = '';
      s += rect(28, 36, 128, 92, { rx: 10, fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': 1.8 });
      s += rect(244, 36, 128, 92, { rx: 10, fill: '#60a5fa', stroke: '#2563eb', 'stroke-width': 1.8 });
      s += circle(200, 82, 20, { fill: '#7c3aed', stroke: '#4c1d95', 'stroke-width': 2 });
      s += line(156, 82, 180, 82, { stroke: '#4c1d95', 'stroke-width': 4 });
      s += line(220, 82, 244, 82, { stroke: '#4c1d95', 'stroke-width': 4 });
      s += lab(200, 188, 'Hai đầu khác tính', 'Two different ends', '#334155');
      return card(s, 236);
    },

    ch1c() {
      let s = '';
      s += rect(104, 30, 192, 106, { rx: 10, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += rect(170, 16, 60, 16, { rx: 4, fill: '#dc2626' });
      s += rect(116, 44, 168, 80, { rx: 6, fill: '#fef08a' });
      [[148, 66], [202, 86], [248, 68], [178, 106], [234, 104]].forEach(([cx, cy]) => {
        s += circle(cx, cy, 4.5, { fill: '#7c3aed' });
      });
      s += lab(200, 188, 'Bồn kín và khô', 'Sealed dry tank', '#334155');
      return card(s, 236);
    },

    ch1d() {
      let s = '';
      s += rect(112, 26, 176, 108, { rx: 10, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
      s += circle(200, 80, 26, { fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2.5 });
      s += line(182, 62, 218, 98, { stroke: '#dc2626', 'stroke-width': 4 });
      s += lab(200, 188, 'Chặn ẩm lọt vào', 'Block moisture out', '#334155');
      return card(s, 236);
    },

    realNum() {
      let s = '';
      s += lab(200, 26, 'Hai con số thật', 'Two real numbers', '#0f172a', 21);
      s += rect(8, 62, 384, 66, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 88, 'VN: 8–10% cồn, ≤ 0,2% nước', 'VN: 8–10% E, ≤ 0.2% water', '#92400e', 21);
      s += rect(8, 138, 384, 66, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 164, 'Mỹ (15 °C): giữ ~0,5% nước', 'US (15 °C): holds ~0.5% water', '#0369a1', 21);
      return card(s, 216);
    },

    ch2a() {
      let s = '';
      s += rect(16, 20, 368, 140, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 56, 'm → mol → mol khí', 'm → mol → gas mol', '#0f172a');
      s += lab(200, 118, 'mol khí × 44 → m', 'gas mol × 44 → m', '#1d4ed8');
      s += lab(200, 198, 'Tính theo phương trình', 'Use balanced equation', '#334155');
      return card(s, 246);
    },

    ch2b() {
      let s = '';
      s += rect(16, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(103, 82, 'Nước (%)', 'Water (%)', '#0f172a');
      s += rect(210, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(297, 82, 'Ngày trữ', 'Days kept', '#0f172a');
      s += lab(200, 186, 'So đủ hai cột', 'Check both rules', '#334155');
      return card(s, 236);
    },

    ch2c() {
      let s = '';
      s += circle(200, 78, 40, { fill: '#ffffff', stroke: '#dc2626', 'stroke-width': 5 });
      s += line(172, 50, 228, 106, { stroke: '#dc2626', 'stroke-width': 5 });
      s += lab(200, 186, 'Tránh nguồn lửa', 'Keep flames away', '#334155');
      return card(s, 236);
    },

    summary() {
      let s = '';
      s += rect(8, 26, 128, 110, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += same(72, 86, '8–10%', '#92400e', 24);
      s += rect(142, 26, 124, 110, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(204, 72, '≤ 0,2%', '≤ 0.2%', '#0369a1', 22);
      s += rect(272, 26, 120, 110, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.8 });
      s += lab(332, 72, '~0,5%', '~0.5%', '#166534', 22);
      s += lab(200, 186, 'Giữ bồn kín và khô', 'Keep tanks dry', '#334155');
      return card(s, 236);
    },

    figC1() {
      let s = '';
      s += drawTube(86, 18, 104, 14, '#3b82f6', null);
      s += lab(110, 146, '5 ml', '5 mL', '#0f172a', 22);
      s += drawTube(266, 18, 104, 36, '#3b82f6', null);
      s += lab(290, 146, '13 ml', '13 mL', '#0f172a', 22);
      s += lab(200, 206, 'Sao lớp đáy dày hơn?', 'Why taller bottom?', '#1d4ed8');
      return card(s, 256);
    },

    figC2() {
      let s = '';
      [5, 15, 30].forEach((deg, i) => {
        const x = 24 + i * 124;
        s += rect(x, 26, 104, 92, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
        s += same(x + 52, 78, deg + ' °C', '#0f172a', 22);
      });
      s += lab(200, 188, 'Cách thử nào chắc?', 'Which test is sure?', '#1d4ed8');
      return card(s, 236);
    },

    figP1() {
      let s = '';
      s += rect(16, 26, 174, 110, { rx: 8, fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': 1.8 });
      [[44, 116], [82, 120], [122, 116], [160, 120]].forEach(([cx, cy]) => { s += circle(cx, cy, 4.5, { fill: '#7c3aed' }); });
      s += lab(103, 58, '9 L và 1 L', '9 L + 1 L', '#0f172a', 21);
      s += rect(210, 26, 174, 110, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(297, 74, 'Nước đường', 'Sugar water', '#0369a1', 21);
      s += lab(200, 188, 'Hai phần ứng với gì?', 'What matches what?', '#1d4ed8');
      return card(s, 236);
    },

    figP2() {
      let s = '';
      s += rect(56, 30, 102, 92, { rx: 8, fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': 1.8 });
      s += lab(107, 78, 'E10', 'E10', '#0f172a');
      s += same(200, 84, '+', '#475569', 28);
      s += rect(242, 30, 102, 92, { rx: 8, fill: '#60a5fa', stroke: '#2563eb', 'stroke-width': 1.8 });
      s += lab(293, 78, '1 ca', '1 mug', '#ffffff');
      s += lab(200, 188, 'Hậu nhầm ở đâu?', 'Where is Hau wrong?', '#1d4ed8');
      return card(s, 236);
    },

    figP3() {
      let s = '';
      s += rect(88, 26, 224, 104, { rx: 10, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
      s += rect(92, 32, 216, 62, { rx: 4, fill: '#fef08a' });
      s += rect(92, 92, 216, 34, { rx: 4, fill: '#fef08a' });
      s += rect(194, 42, 12, 82, { rx: 3, fill: '#334155' });
      s += lab(200, 188, 'Sáng ra xe sẽ sao?', 'Morning start?', '#1d4ed8');
      return card(s, 236);
    },

    figP4() {
      let s = '';
      s += rect(16, 18, 368, 146, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 52, '4,6 g C₂H₅OH', '4.6 g C₂H₅OH', '#0f172a', 22);
      s += lab(200, 114, '→ ? g CO₂', '→ ? g CO2', '#1d4ed8', 22);
      s += lab(200, 200, 'Sinh ra mấy gam?', 'How many grams?', '#1d4ed8');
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
      s += lab(62, 36, 'Can', 'Tin', '#0f172a', 21);
      s += lab(182, 36, 'Nước (%)', 'Water (%)', '#0f172a', 21);
      s += lab(312, 36, 'Ngày', 'Days', '#0f172a', 21);
      s += rect(12, 78, 376, 232, { rx: 6, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.4 });
      const rows = [
        ['A', '0,1', '200'],
        ['B', '1,5', '5'],
        ['C', '0,2', '10'],
        ['D', '0,8', '120']
      ];
      rows.forEach((r, i) => {
        const y = 108 + i * 54;
        s += '<g class="can-row">';
        s += same(62, y + 10, r[0], '#0f172a', 22);
        s += lab(182, y, r[1], r[1].replace(',', '.'), '#334155', 21);
        s += same(312, y + 10, r[2], '#334155', 22);
        s += '</g>';
      });
      s += lab(200, 344, 'Kho nhận can nào?', 'Which can passes?', '#1d4ed8');
      return card(s, 392);
    },

    figA1() {
      let s = '';
      s += rect(28, 30, 152, 98, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(104, 72, 'Ron nứt', 'Cracked seal', '#dc2626');
      s += rect(220, 30, 152, 98, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(296, 72, 'Ron kín', 'Tight seal', '#334155');
      s += lab(200, 188, 'Nghi gì, kiểm sao?', 'Suspect and test?', '#1d4ed8');
      return card(s, 236);
    },

    figA2() {
      let s = '';
      s += rect(34, 34, 146, 92, { rx: 8, fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': 1.8 });
      s += same(107, 88, 'E10', '#0f172a', 24);
      s += rect(220, 34, 146, 92, { rx: 8, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(293, 82, 'Loại cũ', 'Old fuel', '#0f172a');
      s += lab(200, 188, 'So sao công bằng?', 'Fair test?', '#1d4ed8');
      return card(s, 236);
    },

    figA3() {
      let s = '';
      s += rect(144, 34, 112, 96, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += rect(176, 18, 48, 18, { rx: 4, fill: '#dc2626' });
      s += same(200, 92, 'E10', '#0f172a', 24);
      s += lab(200, 188, 'Con nói gì với em?', 'What do you say?', '#1d4ed8');
      return card(s, 236);
    },

    kp1() {
      let s = drawTube(176, 22, 108, 0, null, [[14, 36], [30, 56], [16, 76], [30, 92]]);
      s += lab(200, 178, 'Tan đều, một lớp', 'Even one layer', '#334155');
      return card(s, 226);
    },

    kp2() {
      let s = '';
      s += rect(16, 30, 368, 98, { rx: 10, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 74, '≤ 0,2% VN · ~0,5% (15 °C)', '≤ 0.2% VN · ~0.5% (15 °C)', '#92400e');
      s += lab(200, 174, 'Hai mốc có nguồn', 'Two sourced marks', '#334155');
      return card(s, 224);
    },

    kp3() {
      let s = '';
      s += lab(200, 68, 'Tính mol theo phương trình', 'Use equation mole ratio', '#0f172a');
      s += lab(200, 134, 'So đủ hai cột bảng', 'Check both table rules', '#475569');
      return card(s, 184);
    }
  };

  KL.registerLesson({
    id: 'c8-e10-fuel',
    version: 1,
    minutes: 30,
    subject: 'chemistry',
    grade: 8,
    title: q('Xăng E10: pha cồn vô xăng, sao phải canh nước?', 'E10 petrol: why must water be kept out?'),
    summary: q(
      'Bài mở rộng Dung dịch và Phương trình hoá học: xăng E10 trong veo, sao phải giữ bồn thật khô?',
      'Solutions & Stoichiometry extension: E10 looks clear and uniform, so why must storage tanks stay dry?'
    ),
    terms: [
      q('dung dịch', 'solution'),
      q('hỗn hợp đồng nhất', 'homogeneous mixture'),
      q('tách lớp', 'phase separation'),
      q('khối lượng riêng', 'density')
    ],
    steps: {
      hook: {
        scenario: q(
          'Ba chở con ghé cây xăng. Trên cột bơm ghi E10. Ba nói từ giữa năm 2026 cả nước đổ loại này, có pha cồn làm từ củ mì, bắp hay mía. Con nhìn dòng xăng trong veo chảy qua ống, không thấy lớp nào ra lớp nào, nhưng bên hông lại có chữ dặn đừng để nước lọt vô.',
          'Dad stops at a petrol station where the pump says E10. He says from mid-2026 the country uses this blend with ethanol from cassava, corn, or sugarcane. The fuel flows crystal clear in one layer, yet a sign warns to keep water out.'
        ),
        prompt: q('Vì sao cồn pha chung với xăng lại trong veo một màu, mà cây xăng vẫn phải canh chừng nước?', 'Why does ethanol blend cleanly into petrol, yet stations still have to guard against water?'),
        figure: { svg: D.hook(), alt: q('Cột bơm xanh lá đậm ghi E10 bên cạnh ống đong đựng xăng vàng nhạt có chấm tím và dấu hỏi', 'Dark green E10 pump beside a clear tube of pale yellow petrol with purple dots and a question mark') },
        options: [
          { text: q('Cồn hoá thành xăng nguyên chất nên không còn chất nào hút nước trong bồn nữa', 'Ethanol turns into pure petrol so nothing inside the tank attracts water anymore') },
          { text: q('Phân tử ethanol có một đầu hợp với xăng nên tan đều, đầu kia lại hợp với nước', 'Ethanol molecules have one petrol-loving end to mix evenly and one water-loving end') },
          { text: q('Cồn chỉ tạo màu vàng nhạt cho đẹp còn nước làm nhạt màu xăng trong ống bơm', 'Ethanol only tints petrol pale yellow while water merely fades the fuel color in pipes') },
          { text: q('Xăng và nước vốn tan rất tốt vào nhau nhưng gặp cồn thì tự đông đặc thành cục', 'Petrol and water normally mix easily together, yet ethanol makes them freeze solid') }
        ],
        answer: 1,
        reveal: q(
          'Chữ E là ethanol, số 10 nói phần ethanol lên tới 10% thể tích. Mỗi phân tử ethanol có một đầu hợp với xăng nên tan đều, nhưng đầu kia lại rất hợp với nước.',
          'E stands for ethanol and 10 means up to 10% by volume. Each ethanol molecule has one end that mixes evenly with petrol, while its other end strongly matches water.'
        )
      },

      explore: {
        intro: q(
          'Đoán trước rồi mới mở kết quả ở hai trò nhỏ dưới đây. Các con số quãng đường trong trò 1 là số giả sử để con luyện so sánh.',
          'Predict before revealing results in the two mini-games below. Distance figures in Game 1 are assumed values for practice.'
        ),
        widget: 'c8-e10-fuel/lab',
        tasks: [
          { id: 'c8og-t1', auto: true, text: q('Trò "Xe đi được xa hơn hay gần hơn?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "Will the bike go farther or closer?": get 4 cases right on the first try.') },
          { id: 'c8og-t2', auto: true, text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "What does this clue say?": get 4 cases right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao ethanol tan đều trong xăng mà vẫn cần giữ bồn thật khô?', 'Why does ethanol mix evenly with petrol yet tanks must stay dry?'),
            items: [
              { svg: D.ch1a(), alt: q('Cột bơm E10 bên cạnh mảng xăng vàng nhạt có các chấm tím ethanol phân bố đều', 'E10 pump next to pale yellow petrol with evenly scattered purple ethanol dots'), text: q('Chữ E là ethanol, số 10 nói phần ethanol lên tới 10% theo thể tích.', 'E stands for ethanol, and 10 means ethanol makes up to 10% by volume.') },
              { svg: D.ch1b(), alt: q('Chấm tím ethanol nối một bên với mảng xăng vàng nhạt và bên kia với mảng nước xanh dương', 'Purple ethanol dot bridging pale yellow petrol on one side and blue water on the other'), text: q('Phân tử ethanol có một đầu hợp xăng nên tan đều, đầu kia lại rất hợp nước.', 'Ethanol has one end matching petrol to dissolve evenly, and the other end matching water.') },
              { svg: D.ch1c(), alt: q('Bồn chứa xám nắp đỏ đậy kín bên trong chứa xăng vàng nhạt chấm tím sạch khô', 'Sealed gray tank with red cap holding dry pale yellow petrol and purple ethanol dots'), text: q('Xăng không tan trong nước; ethanol cháy cũng sinh nhiệt, carbon dioxide và hơi nước.', 'Petrol does not dissolve in water; burning ethanol also gives heat, carbon dioxide, and steam.') },
              { svg: D.ch1d(), alt: q('Vòng tròn giọt nước bị gạch chéo đỏ trong khung bồn chứa khô', 'Water droplet circle crossed out in red inside a dry tank frame'), text: q('Giữ bồn kín và khô giúp ngăn hơi ẩm từ không khí lọt vào làm hỏng xăng.', 'Keeping tanks sealed and dry stops moisture from entering and spoiling the fuel.') }
            ]
          },
          {
            type: 'figure',
            svg: D.realNum(),
            alt: q('Hai số thật: quy chuẩn Việt Nam 2026 quy định 8 tới 10% ethanol và nước không quá 0,2%; hướng dẫn Mỹ ghi ở khoảng 15 độ C giữ được khoảng 0,5% nước', 'Two real numbers: Vietnam 2026 standard 8 to 10% ethanol and water at most 0.2%; US guideline around 15 C holds about 0.5% water')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“E10 mạnh gấp đôi E5?” Không: con số chỉ nói phần ethanol theo thể tích, không nói độ mạnh của xăng.', '“Is E10 twice as strong as E5?” No: the number only states the ethanol share by volume, not fuel strength.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Cồn pha vô sẽ nằm riêng một lớp dưới đáy bình?” Không: trong xăng đạt chuẩn, ethanol tan đều thành một lớp.', '“Does ethanol sit in a separate bottom layer?” No: in standard E10, ethanol dissolves evenly in one layer.')
          },
          {
            type: 'check',
            question: {
              id: 'c8og-c1',
              type: 'mcq',
              kind: 'explain',
              skill: 'c8-og-why',
              prompt: q(
                'Giả sử ống trái có 100\u00A0ml xăng không cồn, ống phải 100\u00A0ml E10; thêm 5\u00A0ml nước nhuộm xanh, lắc rồi để yên; lớp đáy trái 5\u00A0ml, phải 13\u00A0ml. Vì sao?',
                'Suppose the left tube has 100\u00A0ml pure petrol and the right 100\u00A0ml E10; 5\u00A0ml blue water is added and shaken; bottom layers are 5\u00A0ml left and 13\u00A0ml right. Why?'
              ),
              figure: { svg: D.figC1(), alt: q('Hai ống đong: lớp đáy màu xanh dương ở ống trái dày 5 ml, ở ống phải dày 13 ml', 'Two tubes: the blue bottom layer is 5 mL thick on the left and 13 mL thick on the right') },
              options: [
                {
                  text: q('Nước phản ứng với ống thuỷ tinh bên phải tạo thêm 8\u00A0ml nước màu xanh dương mới', 'Water reacts with the right glass tube to create 8\u00A0ml of extra blue water'),
                  correct: false,
                  feedback: q('Hai ống đong thuỷ tinh giống hệt nhau — chất nào chỉ có ở ống phải mà không có ở ống trái?', 'Both glass tubes are identical—which substance is present only in the right tube?')
                },
                {
                  text: q('Xăng ở ống phải hút thêm không khí từ miệng ống rồi chìm xuống nằm chung với nước', 'Petrol in the right tube pulls air down from the top to sit together with water'),
                  correct: false,
                  feedback: q('Không khí nhẹ hơn hay nặng hơn xăng, và nó có tự chìm xuống đáy ống thành chất lỏng không?', 'Is air lighter or denser than petrol, and does air sink as a liquid?')
                },
                {
                  text: q('Ethanol bỏ xăng sang tan vô nước, nên lớp dưới gồm cả nước lẫn ethanol kéo xuống', 'Ethanol leaves petrol to dissolve into water, so the bottom layer holds water plus ethanol'),
                  correct: true,
                  feedback: q('Đầu hợp nước của ethanol kéo nó rời khỏi xăng sang lớp nước, làm lớp đáy tăng từ 5\u00A0ml lên 13\u00A0ml.', 'Ethanol’s water-loving end pulls it out of petrol into water, growing the bottom layer from 5\u00A0ml to 13\u00A0ml.')
                },
                {
                  text: q('Chất nhuộm xanh làm xăng bên phải nở thể tích gấp đôi nên ép lớp nước dâng cao', 'Blue dye makes petrol on the right expand twice as much and push water higher'),
                  correct: false,
                  feedback: q('Cả hai ống đều dùng cùng 5\u00A0ml nước nhuộm xanh — sao ống trái lớp đáy vẫn đúng 5\u00A0ml?', 'Both tubes received the same 5\u00A0ml blue water—why did the left bottom stay exactly 5\u00A0ml?')
                }
              ],
              hint: q('Con cộng thử: 5 ml nước cho vô, mà lớp đáy tới 13 ml. Phần dôi ra ấy có thể từ đâu tới?', 'Do the sum: 5 mL of water went in, yet the bottom layer is 13 mL. Where could the extra come from?'),
              explain: q(
                'Ống trái chỉ có xăng không tan trong nước nên lớp đáy vẫn đúng 5\u00A0ml nước. Ở ống phải, ethanol hợp với nước hơn nên rời xăng sang tan vào nước, làm lớp đáy dày tới 13\u00A0ml.',
                'Left petrol does not mix with water, leaving 5\u00A0ml below. In the right tube, ethanol leaves petrol to mix with water, expanding the bottom layer to 13\u00A0ml.'
              )
            }
          },
          {
            type: 'chain',
            title: q('Tính theo phương trình cháy và đọc bảng kiểm kho', 'Calculating from combustion equations and reading storage tables'),
            items: [
              { svg: D.ch2a(), alt: q('Sơ đồ tính từ khối lượng sang mol rồi nhân hệ số và khối lượng mol để ra khối lượng khí', 'Flow from mass to moles, multiply by ratio and molar mass to get gas mass'), text: q('Đổi khối lượng ra số mol, nhân tỉ lệ phương trình rồi nhân khối lượng mol khí.', 'Convert mass to moles, use the equation ratio, then multiply by the gas molar mass.') },
              { svg: D.ch2b(), alt: q('Hai cột tiêu chí bảng kiểm kho: phần trăm nước lẫn và số ngày đã trữ', 'Two storage table criteria: water percentage and days stored'), text: q('Khi đọc bảng kiểm kho, đối chiếu đủ cả cột nước lẫn và cột số ngày trữ.', 'When reading a storage table, check both the water column and the storage-days column.') },
              { svg: D.ch2c(), alt: q('Biển tròn viền đỏ gạch chéo nhắc tránh nguồn lửa tại cây xăng', 'Red-bordered crossed circle warning to keep flames away at fuel pumps'), text: q('Ở cây xăng luôn tắt máy và tránh tia lửa vì hơi xăng rất dễ bắt cháy.', 'Always shut off engines and avoid sparks at pumps since petrol vapor ignites easily.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Xăng và hơi xăng dễ cháy; trẻ không cầm, ngửi hay pha; tắt máy, không bật lửa ở cây xăng; dính xăng: báo người lớn, thay đồ, rửa xà bông.', 'Petrol and vapor ignite easily; kids must not touch, sniff, or mix it; cut engines, no flames at pumps; if splashed, tell an adult, change clothes, and wash with soap.')
          },
          {
            type: 'check',
            question: {
              id: 'c8og-c2',
              type: 'mcq',
              kind: 'real-world',
              skill: 'c8-og-act',
              prompt: q(
                'Giả sử nhóm kĩ sư muốn biết trời lạnh có làm E10 lẫn nước dễ tách lớp hơn không. Cách nào chắc nhất?',
                'Suppose engineers want to test if cold weather makes watery E10 separate more easily. Which test is most reliable?'
              ),
              figure: { svg: D.figC2(), alt: q('Ba mốc nhiệt độ 5, 15 và 30 độ C kèm câu hỏi cách thử nào chắc', 'Three temperatures 5, 15, and 30 C asking which test is most reliable') },
              options: [
                {
                  text: q('Sáu ống cùng 100 ml E10, 0,4 ml nước, cùng giờ; hai ống mỗi mức 5, 15, 30 °C; coi tách lớp', 'Six tubes, each 100 mL E10 and 0.4 mL water, same time; two each at 5, 15, 30 °C; watch for layers'),
                  correct: true,
                  feedback: q('Giữ nguyên lượng xăng, lượng nước và thời gian, chỉ đổi ba mức nhiệt độ có lặp lại hai ống mỗi mức là công bằng nhất.', 'Keeping fuel, water, and time identical while testing three temperatures in duplicate isolates temperature cleanly.')
                },
                {
                  text: q('Để một ống E10 duy nhất trong tủ lạnh, thấy chất lỏng hơi đục là đủ kết luận ngay', 'Place one single E10 tube in a fridge; if the liquid turns slightly cloudy, conclude right away'),
                  correct: false,
                  feedback: q('Chỉ có một ống lạnh mà không có ống ấm để đối chiếu thì sao biết lạnh dễ tách hơn ấm?', 'With only one cold tube and no warm tube to compare against, how know cold separates more easily?')
                },
                {
                  text: q('Cho ống lạnh nhiều nước hơn và ống ấm ít nước hơn rồi cùng kiểm xem ống nào tách trước', 'Add more water to the cold tube and less water to the warm tube, then see which separates first'),
                  correct: false,
                  feedback: q('Nếu vừa đổi nhiệt độ vừa đổi lượng nước thì sao phân biệt được nguyên nhân nào gây tách lớp?', 'If both temperature and water amount change at once, how tell which factor caused separation?')
                },
                {
                  text: q('Hỏi người bán xăng ở một cây xăng xem mùa nào khách hay than phiền xe khó chạy hơn', 'Ask one petrol station attendant which season brings more customer complaints about rough engines'),
                  correct: false,
                  feedback: q('Lời kể cảm tính về khách than phiền có kiểm soát được lượng nước và nhiệt độ như thí nghiệm không?', 'Do casual complaints control water amount and temperature like a direct test?')
                }
              ],
              hint: q('Để chỉ kiểm ảnh hưởng của nhiệt độ, cần giữ nguyên những gì và so mấy mức nhiệt độ?', 'To isolate temperature alone, what must stay identical and how many temperature levels should be compared?'),
              explain: q(
                'Thử công bằng giữ nguyên 100\u00A0ml E10, 0,4\u00A0ml nước và cùng thời gian; chỉ đổi nhiệt độ 5\u00A0°C, 15\u00A0°C, 30\u00A0°C với hai ống mỗi mức rồi quan sát tách lớp.',
                'A fair test keeps 100\u00A0ml E10, 0.4\u00A0ml water, and time constant across duplicate tubes at 5\u00A0°C, 15\u00A0°C, and 30\u00A0°C.'
              )
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c8og-p1',
            type: 'mcq',
            kind: 'connect',
            skill: 'c8-og-why',
            prompt: q(
              'Giả sử một can có 9\u00A0L xăng và 1\u00A0L ethanol đã trộn đều. So với li nước đường, xăng và ethanol ứng với phần nào, vì sao?',
              'Suppose a can holds 9\u00A0L petrol and 1\u00A0L ethanol mixed evenly. Compared with sugar water, what roles do petrol and ethanol play, and why?'
            ),
            figure: { svg: D.figP1(), alt: q('Ô bên trái 9 L xăng vàng nhạt cộng 1 L chấm tím ethanol, ô bên phải li nước đường xanh nhạt', 'Left box 9 L pale yellow petrol plus 1 L purple ethanol dots, right box sugar water') },
            options: [
              {
                text: q('Cả xăng lẫn ethanol đều là chất tan vì cả hai đều là chất lỏng có thể đốt cháy được', 'Both petrol and ethanol are solutes because both are flammable liquids that burn'),
                correct: false,
                feedback: q('Trong li nước đường, có phải thứ nào cũng là chất tan không? Con nhớ lại hai vai trò trong dung dịch?', 'In sugar water, is everything a solute? Can you recall the two roles in a solution?')
              },
              {
                text: q('Xăng nhiều hơn là dung môi như nước, ethanol là chất tan như đường; cả can là hỗn hợp đồng nhất', 'Petrol is the solvent like water, ethanol is the solute like sugar, mixed evenly'),
                correct: true,
                feedback: q('Trong dung dịch, chất chiếm lượng nhiều hơn là dung môi (xăng), chất tan đều trong đó là chất tan (ethanol).', 'In a solution, the major component is the solvent (petrol) and the evenly mixed minor one is the solute (ethanol).')
              },
              {
                text: q('Ethanol là dung môi vì làm từ cây mía, cây bắp, còn xăng là chất tan vì lấy từ dầu mỏ nằm sâu dưới đất', 'Ethanol is the solvent since it comes from cane, while petrol is the solute since it comes from deep crude oil'),
                correct: false,
                feedback: q('Ta phân biệt dung môi và chất tan theo nguồn gốc cây cối hay theo lượng nhiều ít trong dung dịch?', 'Are solvent and solute defined by plant origin, or by which component is in greater amount?')
              },
              {
                text: q('Không có dung môi hay chất tan vì dung dịch chỉ được gọi khi chất tan ban đầu là chất rắn', 'Neither is solvent or solute because solutions only exist when the solute starts as a solid'),
                correct: false,
                feedback: q('Hai chất lỏng tan đều vào nhau tạo hỗn hợp đồng nhất có được gọi là dung dịch không?', 'When two liquids mix evenly into a homogeneous mixture, is that still a solution?')
              }
            ],
            hint: q('Li nước đường có mấy chất? Con so lượng của chúng, rồi so lượng xăng với ethanol trong can?', 'How many substances are in sugar water? Compare their amounts, then compare petrol and ethanol in the can.'),
            explain: q(
              'Hai chất lỏng trộn đều tạo hỗn hợp đồng nhất là một dung dịch. Xăng chiếm lượng lớn hơn (9\u00A0L) đóng vai trò dung môi như nước; ethanol (1\u00A0L) là chất tan như đường.',
              'Two evenly mixed liquids form a homogeneous solution. Petrol in the larger amount (9\u00A0L) is the solvent like water; ethanol (1\u00A0L) is the solute like sugar.'
            )
          },
          {
            id: 'c8og-p2',
            type: 'mcq',
            kind: 'find-error',
            skill: 'c8-og-why',
            prompt: q(
              'Bạn Hậu nói: "Nước với cồn tan vô nhau, cồn với xăng tan vô nhau, vậy đổ thêm một ca nước vô bình E10 thì cả ba tan hết, càng tiết kiệm." Hậu nhầm ở đâu?',
              'Hau says: "Water mixes with ethanol, ethanol mixes with petrol, so pouring a mug of water into an E10 tank dissolves all three and saves money." Where is Hau wrong?'
            ),
            figure: { svg: D.figP2(), alt: q('Ô E10 vàng nhạt cộng ô 1 ca nước xanh dương kèm câu hỏi Hậu nhầm ở đâu', 'Pale yellow E10 box plus 1 mug blue water box asking where Hau is wrong') },
            options: [
              {
                text: q('Ethanol vốn không tan được vào nước nên vừa đổ nước vào là cồn lập tức bay hơi hết ra ngoài bình xăng', 'Ethanol cannot dissolve in water, so once water is added all the ethanol evaporates out of the tank at once'),
                correct: false,
                feedback: q('Ethanol có tan trong nước không — hãy nhớ lại hai đầu của phân tử ethanol ở phần Vì sao?', 'Does ethanol dissolve in water—recall the two ends of an ethanol molecule from Why?')
              },
              {
                text: q('Cả ba đúng là tan hết nhưng nước sẽ biến xăng thành cồn nên máy chạy êm hơn bình thường', 'All three truly dissolve completely, yet water turns petrol into ethanol so engines run smoother'),
                correct: false,
                feedback: q('Pha thêm nước thì nguyên tử của xăng có tự đổi thành ethanol được không?', 'Can adding water turn the atoms of petrol into ethanol?')
              },
              {
                text: q('Nước tan hết vào xăng nên bình đầy hơn, chỉ bất tiện là kim báo xăng bị kẹt cứng lại', 'Water dissolves completely in petrol to fill the tank, only making the fuel gauge get stuck'),
                correct: false,
                feedback: q('Con nhớ vệt xăng trên vũng nước mưa: xăng với nước có tan vô nhau không?', 'Think of petrol on a rain puddle: do petrol and water dissolve in each other?')
              },
              {
                text: q('E10 chỉ giữ được rất ít nước; quá mức thì tách thành hai lớp riêng nên xe không chạy được', 'E10 holds only tiny traces of water; excess water splits into two layers and stalls the bike'),
                correct: true,
                feedback: q('E10 chỉ giữ nổi rất ít nước (cỡ 0,5% ở 15\u00A0°C); đổ thêm một ca nước sẽ tách hai lớp làm xe không chạy được.', 'E10 holds only tiny traces of water (~0.5% at 15\u00A0°C); adding a mug forces two layers and stops the engine.')
              }
            ],
            hint: q('Hai số thật ở phần Vì sao nói gì về lượng nước? Một ca nước so với số đó thì ra sao?', 'What do the two real numbers in Why say about water? How does a whole mug compare with that?'),
            explain: q(
              'E10 chỉ giữ được rất ít nước (khoảng 0,5% ở 15\u00A0°C). Đổ thêm cả một ca nước sẽ vượt xa mức này, hỗn hợp tách làm hai lớp và xe không thể chạy được.',
              'E10 holds very little water (~0.5% at 15\u00A0°C). Pouring a mug of water far exceeds that limit, causing phase separation so the vehicle cannot run.'
            )
          },
          {
            id: 'c8og-p3',
            type: 'mcq',
            kind: 'what-if',
            skill: 'c8-og-why',
            prompt: q(
              'Giả sử bình xe máy ngập nước một đêm, chừng một chén nước lọt vô bình E10; ống hút xăng nằm sát đáy. Sáng ra xe dễ ra sao, vì sao?',
              'Suppose a motorbike tank floods overnight and a cup of water leaks into its E10; the fuel pickup sits at the bottom. What happens in the morning, and why?'
            ),
            figure: { svg: D.figP3(), alt: q('Bình xăng màu vàng nhạt có ống hút cắm sát đáy', 'Fuel tank in pale yellow with a pickup pipe reaching near the bottom') },
            options: [
              {
                text: q('Xe khó nổ vì lớp nước và ethanol nặng hơn nằm đáy, ống hút nhằm lớp ấy vào máy', 'The bike struggles to start because the denser water-ethanol layer sinks and enters the pickup'),
                correct: true,
                feedback: q('Lớp nước kéo theo ethanol có khối lượng riêng lớn hơn xăng nên chìm sát đáy ngay miệng ống hút.', 'The water-ethanol layer is denser than petrol, so it settles at the bottom right where the pickup draws.')
              },
              {
                text: q('Xe nổ máy bốc hơn vì lớp nước nổi lên trên cùng còn xăng sạch dồn hết xuống sát đáy', 'The bike starts stronger because water floats to the top while clean petrol sinks to the bottom'),
                correct: false,
                feedback: q('Con nhớ vệt xăng trên vũng nước mưa: thứ nào nằm trên?', 'Think of petrol on a rain puddle: which one sits on top?')
              },
              {
                text: q('Xe chạy bình thường cả tuần vì ống hút tự lọc riêng nước ra ngoài trước khi vô máy', 'The bike runs normally all week because the pickup pipe automatically filters out a cup of water'),
                correct: false,
                feedback: q('Ống hút là một cái ống trơn; nó có biết chọn chất nào để hút không?', 'The pickup is a plain pipe; can it choose which liquid to draw in?')
              },
              {
                text: q('Nước bốc hơi hết qua nắp bình trong đêm nên sáng ra bình chỉ còn lại xăng khô sạch', 'The water evaporates out through the tank cap overnight so only dry petrol remains by morning'),
                correct: false,
                feedback: q('Chén nước chìm dưới lớp xăng trong bình đóng kín có dễ bay hơi sạch qua một đêm không?', 'Can a cup of water trapped beneath petrol inside a closed tank evaporate away overnight?')
              }
            ],
            hint: q('Chén nước lọt vô thì nằm ở đâu trong bình? Miệng ống hút nằm ở đâu?', 'Where in the tank does the water end up? Where is the mouth of the pickup pipe?'),
            explain: q(
              'Lớp nước lẫn ethanol có khối lượng riêng lớn hơn xăng nên chìm xuống đáy bình. Ống hút nằm sát đáy sẽ hút nhằm lớp này vào động cơ nên xe khó nổ máy.',
              'The water-ethanol layer is denser than petrol and sinks to the bottom. Because the pickup sits there, the engine draws that layer and struggles to start.'
            )
          },
          {
            id: 'c8og-p4',
            type: 'numeric',
            kind: 'compute',
            skill: 'c8-og-act',
            prompt: q(
              'Giả sử đốt cháy hết 4,6\u00A0g ethanol: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. Có bao nhiêu gam carbon dioxide sinh ra (C = 12, H = 1, O = 16)?',
              'Suppose 4.6\u00A0g of ethanol burns completely: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. How many grams of carbon dioxide form (C = 12, H = 1, O = 16)?'
            ),
            figure: { svg: D.figP4(), alt: q('Khung trắng ghi 4,6 g C2H5OH mũi tên sang hỏi chấm g CO2', 'White box showing 4.6 g C2H5OH arrow to question mark g CO2') },
            answer: 8.8,
            tolerance: 0,
            unit: q('g', 'g'),
            commonErrors: [
              { value: 4.4, feedback: q('4,4 là khi con lấy số mol CO₂ bằng số mol ethanol — hệ số trước CO₂ trong phương trình là mấy?', '4.4 assumes CO₂ moles equal ethanol moles—what is the coefficient in front of CO₂?') },
              { value: 0.2, feedback: q('0,2 mới là số mol CO₂ tạo thành — con đã nhân với khối lượng mol của CO₂ để ra gam chưa?', '0.2 is only the moles of CO₂—did you multiply by the molar mass of CO₂ to get grams?') },
              { value: 4.6, feedback: q('4,6 là khối lượng ethanol ban đầu — sản phẩm khí CO₂ còn kết hợp thêm nguyên tử O từ O₂ nữa chứ?', '4.6 is the starting mass of ethanol—doesn’t CO₂ also include oxygen atoms from O₂?') }
            ],
            hint: q('Phương trình cho tỉ lệ số mol, còn đề cho gam và hỏi gam. Vậy con cần đổi gì trước, đổi gì sau?', 'The equation gives mole ratios, but the question gives and asks for grams. What do you convert first, and last?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: đã ra số mol chưa, hai hệ số có bằng nhau không, đã đổi lại ra gam chưa?', 'Not yet. Ask: do you have moles, are the two coefficients equal, and did you convert back to grams?'),
            explain: q(
              'Khối lượng mol C₂H₅OH là 46\u00A0g/mol nên 4,6\u00A0g ứng với 0,1\u00A0mol. Theo phương trình, sinh ra 0,2\u00A0mol CO₂; nhân 44\u00A0g/mol được 8,8\u00A0g.',
              'Molar mass of C₂H₅OH is 46\u00A0g/mol, so 4.6\u00A0g is 0.1\u00A0mol. The equation gives 0.2\u00A0mol CO₂; times 44\u00A0g/mol equals 8.8\u00A0g.'
            )
          },
          {
            id: 'c8og-p5',
            type: 'order',
            kind: 'explain',
            skill: 'c8-og-act',
            prompt: q(
              'Sắp đúng thứ tự 5 chặng sản xuất xăng E10 từ củ mì tới cột bơm.',
              'Arrange the 5 stages of making E10 petrol from cassava to the fuel pump.'
            ),
            figure: { svg: D.figP5(), alt: q('Năm ô số trống từ 1 tới 5 để sắp năm chặng sản xuất E10', 'Five blank numbered boxes 1 to 5 for ordering E10 production stages') },
            items: [
              { text: q('Nghiền củ mì, nấu chín tinh bột', 'Grind cassava and cook the starch') },
              { text: q('Cắt tinh bột thành đường', 'Break the starch down into sugar') },
              { text: q('Nấm men biến đường thành ethanol', 'Yeast ferments the sugar into ethanol') },
              { text: q('Chưng cất và tách bớt nước', 'Distill and remove excess water') },
              { text: q('Pha ethanol với xăng trong bồn khô', 'Blend ethanol with petrol in a dry tank') }
            ],
            hint: q('Con thử đi theo củ mì: chuyện này xong rồi thì chuyện nào mới làm được?', 'Follow the cassava root: once this step is done, which step becomes possible?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Chuỗi đúng: nghiền và nấu tinh bột củ mì → cắt thành đường → nấm men lên men ra ethanol → chưng cất tách nước → pha với xăng trong bồn khô.',
              'Right order: grind and cook cassava starch → break into sugar → yeast makes ethanol → distill and dry → blend with petrol in a dry tank.'
            )
          },
          {
            id: 'c8og-p6',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-og-act',
            prompt: q(
              'Giả sử bảng nêu 4 can E10 trong kho: nước 0,1 tới 1,5%, trữ 5 tới 200 ngày. Kho chỉ nhận can nước không quá 0,2% và trữ không quá 30 ngày. Chọn can nào?',
              'Suppose the table lists 4 E10 cans: water 0.1 to 1.5%, stored 5 to 200 days. The depot accepts at most 0.2% water and at most 30 days. Which can?'
            ),
            figure: { svg: D.figP6(), alt: q('Bảng bốn can A, B, C, D với cột nước lẫn phần trăm và số ngày đã trữ', 'Table of four cans A, B, C, D showing water percent and storage days') },
            options: [
              {
                text: q('Can A vì nước lẫn 0,1% là thấp nhất trong cả bốn can', 'Can A because 0.1% water is the lowest of all four cans'),
                correct: false,
                feedback: q('Can A đã trữ tới 200 ngày — có đạt mốc trữ không quá 30 ngày của kho không?', 'Can A was stored 200 days—does it pass the 30-day storage limit?')
              },
              {
                text: q('Can B vì mới trữ 5 ngày, tươi mới nhất trong cả bốn can', 'Can B because 5 days is the freshest storage time of all'),
                correct: false,
                feedback: q('Can B có nước lẫn tới 1,5% — có đạt mốc không quá 0,2% không?', 'Can B has 1.5% water—does that stay within the 0.2% limit?')
              },
              {
                text: q('Can C vì nước 0,2% và trữ 10 ngày đều đạt cả hai mốc', 'Can C because both 0.2% water and 10 days pass the rules'),
                correct: true,
                feedback: q('Can C có nước đúng 0,2% (không quá 0,2%) và trữ 10 ngày (không quá 30 ngày).', 'Can C has 0.2% water (at most 0.2%) and 10 days (at most 30 days).')
              },
              {
                text: q('Can D vì cả phần trăm nước lẫn số ngày đều ở mức giữa bảng', 'Can D because both its water level and days sit near the middle'),
                correct: false,
                feedback: q('Con so từng số của can D với hai yêu cầu: số nào đạt?', 'Compare each number of can D with the two needs: which one passes?')
              }
            ],
            hint: q('Kho có mấy yêu cầu? Can nào qua được hết các yêu cầu đó?', 'How many needs does the depot have? Which can passes them all?'),
            explain: q(
              'Can A trữ 200 ngày quá hạn; can B (1,5%) và D (0,8%, 120 ngày) vượt mức nước. Chỉ can C (0,2% nước, 10 ngày) đạt cả hai yêu cầu của kho.',
              'Can A exceeds 30 days; B (1.5%) and D (0.8%, 120 days) exceed water limits. Only Can C (0.2% water, 10 days) passes both rules.'
            )
          }
        ]
      },

      apply: {
        intro: q(
          'Vận dụng kiến thức vừa học vào việc kiểm tra xe, thử tiêu hao công bằng và xử lí an toàn. Các tình huống sau đều là giả sử.',
          'Apply what you learned to checking bikes, fair fuel tests, and staying safe. The scenarios below are assumed cases.'
        ),
        questions: [
          {
            id: 'c8og-a1',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-og-why',
            prompt: q(
              'Giả sử hai xe cùng đời, cùng đổ E10 một cây xăng, cùng ngày; sau mùa mưa xe trái khó nổ, xe phải bình thường; nắp bình xe trái nứt ron. Nghi gì, kiểm sao?',
              'Suppose two matching bikes filled E10 at the same pump and day; after rain the left struggles to start, the right runs fine; the left cap seal is cracked. Suspect and test?'
            ),
            figure: { svg: D.figA1(), alt: q('Hai khung so sánh nắp bình ron nứt bên trái và ron kín bên phải', 'Two boxes comparing a cracked tank seal on the left and a tight seal on the right') },
            options: [
              {
                text: q('Nghi cây xăng bán xăng dởm; đổi sang tiệm khác đổ đầy bình xe trái mà khỏi cần xem đáy bình cũ', 'Suspect bad station fuel; refill the left bike at another shop without checking the bottom of its tank'),
                correct: false,
                feedback: q('Cả hai xe đổ cùng một cây xăng cùng ngày mà xe phải vẫn chạy tốt — vậy nguyên nhân nằm ở cây xăng hay ở xe trái?', 'Both bikes used the same pump on the same day and the right runs fine—so is the station or the left bike different?')
              },
              {
                text: q('Nghi nước mưa lọt vô bình xe trái; nhờ thợ rút ít xăng ở đáy hai bình vô hai ống trong, để yên coi ống nào tách lớp', 'Suspect rainwater entered the left tank; ask a mechanic to compare bottom fuel samples in clear tubes'),
                correct: true,
                feedback: q('Nhờ thợ rút mẫu ở đáy cả hai bình cho vào hai ống trong rồi để yên đối chiếu sẽ kiểm chứng trực tiếp xem nước mưa có lọt vào không.', 'Having a mechanic compare bottom samples from both tanks in clear tubes directly checks whether rainwater entered.')
              },
              {
                text: q('Nghi xe trái bị thiếu gió; bơm bánh xe trái căng hơn xe phải rồi chạy thử vòng quanh sân nhà', 'Suspect low tire air on the left bike; pump the left tires harder than the right and test around the yard'),
                correct: false,
                feedback: q('Bơm căng bánh xe có kiểm tra được chuyện nắp bình bị nứt ron sau mùa mưa không?', 'Does pumping the tires test whether rainwater leaked through the cracked tank cap seal?')
              },
              {
                text: q('Nghi nắp hở làm ethanol bay hơi hết; để yên thêm một tuần coi xe trái có tự nổ lại bình thường không', 'Suspect ethanol escaped through the cap; wait another week to see if the left bike starts normally again'),
                correct: false,
                feedback: q('Chờ thêm một tuần thì con có biết trong bình xe trái đang có gì không?', 'After waiting a week, would you know what is inside the left tank?')
              }
            ],
            hint: q('Hai xe khác nhau ở chỗ nào? Mùa mưa thì chỗ khác đó cho thứ gì đi qua được?', 'What differs between the bikes? In the rainy season, what could get through there?'),
            explain: q(
              'Ron nắp bình nứt khiến ta nghi nước mưa đã lọt vào bình xe trái. Cách kiểm an toàn là nhờ thợ rút ít xăng ở đáy hai bình vô hai ống đong trong, để yên xem ống nào có hai lớp.',
              'The cracked seal points to rainwater entering the left tank. Safely have a mechanic draw bottom samples from both tanks into clear tubes and watch for two layers.'
            )
          },
          {
            id: 'c8og-a2',
            type: 'mcq',
            kind: 'real-world',
            skill: 'c8-og-act',
            prompt: q(
              'Giả sử nhà con muốn biết đổ E10 có hao hơn loại xăng cũ không. Cách so nào công bằng nhất?',
              'Suppose your family wants to know if E10 uses more fuel than the old petrol. Which comparison is fairest?'
            ),
            figure: { svg: D.figA2(), alt: q('Ô E10 vàng nhạt so với ô loại xăng cũ màu xám kèm câu hỏi so sao công bằng', 'Pale yellow E10 box compared with gray old fuel box asking for a fair test') },
            options: [
              {
                text: q('Cho ba chạy xe máy lớn đổ E10 đi đường đèo, mẹ chạy xe nhỏ đổ xăng cũ đi đường bằng rồi so tiền xăng', 'Have Dad ride a big bike with E10 uphill and Mom ride a small bike with old petrol on flat roads, then compare cost'),
                correct: false,
                feedback: q('Khác xe, khác người lái, khác cả đường dốc và đường bằng thì sao so được mức hao của hai loại xăng?', 'Different bikes, riders, and roads—how could that isolate the difference between the two fuels?')
              },
              {
                text: q('Đổ E10 chạy đúng một vòng quanh xóm rồi nhìn kim báo xăng xem có tụt nhanh hơn lúc nhớ tuần trước không', 'Fill E10, ride one short block, and eyeball if the fuel needle drops faster than you recall last week'),
                correct: false,
                feedback: q('Chạy một vòng ngắn và nhớ mang máng kim xăng tuần trước có đo chính xác được số lít đã dùng không?', 'Does a short ride and memory of last week’s gauge measure actual liters used?')
              },
              {
                text: q('Hỏi chú hàng xóm xem từ hồi đổi xăng chú thấy một bình chạy được mấy ngày rồi ghi lại kết luận', 'Ask a neighbor how many days one tank lasts since switching fuels and record that as the answer'),
                correct: false,
                feedback: q('Mỗi ngày chú hàng xóm đi quãng đường khác nhau — lời kể đó có đo công bằng cùng quãng đường không?', 'A neighbor rides different distances each day—is that a controlled measurement?')
              },
              {
                text: q('Cùng xe, cùng người chạy, cùng quãng đường, tốc độ và hơi bánh; đo số lít dùng, mỗi loại chạy 3 lần', 'Same bike, rider, route, speed, and tire pressure; measure liters used across 3 runs for each fuel'),
                correct: true,
                feedback: q('Giữ nguyên xe, người chạy, quãng đường, tốc độ và hơi bánh, đo trực tiếp số lít và lặp 3 lần cho mỗi loại xăng.', 'Keeping bike, rider, route, speed, and tires identical while measuring liters over 3 runs each is fair.')
              }
            ],
            hint: q('Để chỉ so hai loại xăng, những yếu tố nào của xe và chuyến đi phải giữ y nguyên, đo đại lượng gì và lặp mấy lần?', 'To compare only the two fuels, what must stay identical, what do you measure, and how many trials?'),
            explain: q(
              'So công bằng cần giữ cùng xe, cùng người lái, cùng quãng đường, tốc độ và hơi bánh; đo chính xác số lít xăng tiêu thụ và chạy lặp 3 lần cho mỗi loại.',
              'A fair test keeps the same bike, rider, route, speed, and tire pressure, measures exact liters used, and repeats 3 runs per fuel.'
            )
          },
          {
            id: 'c8og-a3',
            type: 'open',
            kind: 'explain',
            skill: 'c8-og-act',
            prompt: q(
              'Em nhỏ muốn mở nắp can xăng ra ngửi coi có mùi cồn không. Con trả lời em thế nào?',
              'Your younger sibling wants to open a petrol can to sniff if it smells like alcohol. What do you say?'
            ),
            figure: { svg: D.figA3(), alt: q('Can xăng màu xám nắp đỏ có chữ E10 kèm câu hỏi con nói gì với em', 'Gray petrol can with red cap labeled E10 asking what to tell a younger sibling') },
            points: [
              q('Ngăn ngay: hơi xăng độc cho đường thở và rất dễ bắt lửa, không mở ngửi.', 'Stop at once: petrol vapor is toxic to breathe and ignites easily—never open or sniff.'),
              q('Nhắc an toàn: giữ nắp đậy kín, tránh xa quẹt lửa và công tắc điện gần đó.', 'Safety step: keep the cap sealed tight, no lighters or electric switches nearby.'),
              q('Xử lí tiếp: đi ra chỗ thoáng và gọi người lớn cất can xăng đúng chỗ.', 'Next step: move to fresh air and call an adult to store the petrol can safely.')
            ],
            model: q(
              'Đừng mở nắp em ơi! Hơi xăng vừa độc hại nếu hít phải vừa rất dễ bắt lửa gây cháy. Giữ nắp đậy kín nguyên đó, không được bật quẹt hay công tắc gần can; mình ra chỗ thoáng rồi gọi người lớn cất can xăng đi nhé.',
              'Do not open that cap! Petrol vapor is toxic to inhale and catches fire very easily. Keep it sealed tight, never spark a lighter or switch nearby; let us step into fresh air and call an adult to put the can away.'
            ),
            explain: q(
              'Cần nêu đủ ba ý: ngăn mở vì hơi xăng độc và rất dễ bắt cháy; giữ nắp kín, không bật lửa hay công tắc điện gần đó; ra chỗ thoáng và gọi người lớn cất can đi.',
              'Cover three points: stop immediately because vapor is toxic and flammable; keep sealed with no flames or switches nearby; move to fresh air and call an adult.'
            ),
            hint: q('Hơi xăng gây hại gì nếu hít vào, dễ xảy ra tai nạn gì gần nguồn lửa và cần gọi ai xử lí?', 'How does petrol vapor harm breathing, what fire risk exists near sparks, and who should handle the can?')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng xăng, không dùng cồn): lấy một li nước pha màu với dầu ăn và một li nước pha đường; khuấy cả hai rồi để yên 10 phút; vẽ lại số lớp thấy trong mỗi li; viết 2 câu nói li nào là dung dịch và nối với xăng E10.',
          'At-home mission (no petrol, no alcohol): prepare one glass of tinted water plus cooking oil and one glass of water plus sugar; stir both and let stand 10 minutes; sketch the layers in each glass; write 2 sentences on which is a solution and how it relates to E10.'
        )
      },

      review: {
        cards: [
          { id: 'c8og-r1', front: q('Chữ E và số 10 trong tên xăng E10 có nghĩa là gì?', 'What do the E and 10 in E10 petrol mean?'), back: q('E là ethanol (cồn sinh học làm từ củ mì, bắp, mía); số 10 nói phần ethanol lên tới 10% theo thể tích.', 'E stands for ethanol (from cassava, corn, or sugarcane); 10 means up to 10% ethanol by volume.') },
          { id: 'c8og-r2', front: q('Vì sao ethanol tan đều trong xăng mà vẫn rất dễ hút nước?', 'Why does ethanol mix evenly with petrol yet strongly attract water?'), back: q('Phân tử ethanol có một đầu hợp với xăng nên tan đều, nhưng đầu kia lại rất hợp với nước.', 'Each ethanol molecule has one end matching petrol to mix evenly and another end matching water.') },
          { id: 'c8og-r3', front: q('Hai con số thật có nguồn về xăng E10 là gì?', 'What are two sourced facts about E10 petrol?'), back: q('Quy chuẩn Việt Nam 2026: 8–10% ethanol, nước không quá 0,2%. Hướng dẫn Mỹ: ở khoảng 15\u00A0°C giữ được cỡ 0,5% nước.', 'Vietnam 2026 standard: 8–10% ethanol, water ≤ 0.2%. US guideline: around 15\u00A0°C holds about 0.5% water.') },
          { id: 'c8og-r4', front: q('Tính khối lượng khí sinh ra khi đốt ethanol gồm mấy bước?', 'How do you find gas mass from burning ethanol?'), back: q('Đổi khối lượng ethanol ra mol, nhân tỉ lệ phương trình ra mol khí rồi nhân khối lượng mol của khí.', 'Convert ethanol mass to moles, apply the equation ratio for gas moles, then multiply by molar mass.') },
          { id: 'c8og-r5', front: q('Quy tắc an toàn khi ở gần xăng và cây xăng là gì?', 'What safety rules apply around petrol and fuel stations?'), back: q('Trẻ em không cầm, không ngửi, không pha; tắt máy, không bật lửa ở cây xăng; dính xăng rửa nước, xà bông rồi báo người lớn.', 'Kids never touch, sniff, or mix petrol; cut engines and no flames at pumps; wash spills with soap and tell an adult.') }
        ]
      },

      summary: {
        figure: { svg: D.summary(), alt: q('Sơ đồ tóm tắt: 8 tới 10% ethanol, nước không quá 0,2%, khoảng 0,5% ở 15 độ C, giữ bồn kín khô', 'Summary diagram: 8 to 10% ethanol, water at most 0.2%, about 0.5% at 15 C, keep tanks dry') },
        keyPoints: [
          { svg: D.kp1(), alt: q('Ống đong xăng vàng nhạt có chấm tím tan đều một lớp', 'Tube of pale yellow petrol with evenly mixed purple ethanol dots'), text: q('Ethanol có một đầu hợp xăng nên tan đều một lớp.', 'Ethanol has one petrol-friendly end so it mixes evenly.') },
          { svg: D.kp2(), alt: q('Hai mốc có nguồn: không quá 0,2% ở Việt Nam và khoảng 0,5% ở 15 độ C', 'Two sourced marks: at most 0.2% in Vietnam and about 0.5% at 15 C'), text: q('Chuẩn VN ≤ 0,2% nước; ở 15\u00A0°C giữ khoảng 0,5%.', 'VN limit ≤ 0.2% water; at 15\u00A0°C holds ~0.5%.') },
          { svg: D.kp3(), alt: q('Tính mol theo phương trình cháy và đối chiếu đủ hai cột bảng kho', 'Compute moles from equation and check both depot table columns'), text: q('Tính mol theo phương trình và so đủ hai cột bảng.', 'Use equation mole ratios and check both table columns.') },
          { svg: D.ch1c(), alt: q('Bồn chứa đậy nắp đỏ kín khô an toàn', 'Sealed dry tank with red cap kept safe'), text: q('Hơi xăng dễ cháy; trẻ không cầm, ngửi hay tự pha.', 'Petrol vapor ignites easily; kids never touch, sniff, or mix.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Ôn lại dung dịch, dung môi, chất tan và hỗn hợp đồng nhất.', 'Review solutions, solvents, solutes, and homogeneous mixtures.') },
          { lesson: 'c8-stoichiometry', note: q('Ôn lại cách tính khối lượng chất theo phương trình hoá học.', 'Review calculating substance mass from balanced chemical equations.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'Giờ Mới Hiểu', verified: '2027-01-01', title: q('Chữ E và số 10 trong xăng E10', 'What the E and the 10 mean in E10 (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=IFhS7xQED7E' },
      { kind: 'video', lang: 'en', source: 'PetroClear Filters', verified: '2027-01-01', title: q('Nước lọt vô xăng pha cồn (tiếng Anh)', 'What is phase separation?'), url: 'https://www.youtube.com/watch?v=--HUhYrFLyo' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
