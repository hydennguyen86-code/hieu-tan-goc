/*
 * b8-dung-beetle — Bọ hung lăn phân: đẩy viên tròn đi đâu vậy?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Krell và Moon, Current Biology 2019, https://www.cell.com/current-biology/fulltext/S0960-9822(19)30596-2 [trích]: ba nhóm (ở trong bãi, đào hầm bên dưới, lăn đi xa); viên phân thường nặng gấp 10 tới 30 lần con bọ; đẩy xa từ chưa tới 1 m tới 85 m để tránh cạnh tranh; giúp đất thoáng, bớt ruồi.
 * - Bornemissza, 1970, https://doi.org/10.1111/j.1440-6055.1970.tb00767.x [tóm tắt]: khoảng 4 con cho 100 ml phân thì cả bãi bị chôn trong 30 tới 40 giờ; ruồi nở giảm 80 tới 100 phần trăm trong nhà nuôi ở Úc.
 * - Smolka và cộng sự, Current Biology 2012, http://www.cell.com/current-biology/fulltext/S0960-9822%2812%2901061-5 [trích]: cát nóng khoảng 57 °C thì bọ trèo lên viên phân thường hơn; viên phân ẩm khoảng 32 °C.
 * - KIẾN THỨC HÔM NAY, https://www.youtube.com/watch?v=R-u9bCbZMvw [đọc lời thoại, tiếng Việt]: vì sao bọ hung vo viên phân, chôn xuống đất nuôi con; vai trò với đồng cỏ.
 * - The Secret Life of Bugs, https://www.youtube.com/watch?v=XvxP-3tVicA [đọc phần đầu lời thoại và mô tả, tiếng Anh]: đẩy giật lùi, đi thẳng để thoát chỗ đông, xoay trên viên phân để lấy hướng.
 * Số đo trên là của loài ở nước ngoài; mọi con số khác trong trò chơi và câu hỏi là số giả sử để luyện tập.
 */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc, card } = KL.svg;
  const attrs = (o) => o ? Object.keys(o).filter((k) => o[k] !== undefined && o[k] !== null).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, h, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const ellipse = (cx, cy, rx, ry, o) => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });
  const q = (vi, en) => ({ vi, en });

  function drawBeetle(cx, cy, sc) {
    const k = sc || 1;
    let s = '';
    s += ellipse(cx, cy, 16 * k, 11 * k, { fill: '#1e293b', stroke: '#0f172a', 'stroke-width': 1.8 });
    s += path('M ' + (cx - 16 * k) + ' ' + (cy - 5 * k) + ' L ' + (cx - 24 * k) + ' ' + (cy - 2 * k) + ' L ' + (cx - 24 * k) + ' ' + (cy + 2 * k) + ' L ' + (cx - 16 * k) + ' ' + (cy + 5 * k) + ' Z', { fill: '#334155' });
    [-8, 0, 8].forEach((dx) => {
      s += line(cx + dx * k, cy - 10 * k, cx + (dx - 3) * k, cy - 17 * k, { stroke: '#0f172a', 'stroke-width': 2 });
      s += line(cx + dx * k, cy + 10 * k, cx + (dx - 3) * k, cy + 17 * k, { stroke: '#0f172a', 'stroke-width': 2 });
    });
    return s;
  }

  function drawGrass(y) {
    let s = '';
    for (let x = 28; x <= 372; x += 28) {
      s += line(x, y, x - 4, y - 14, { stroke: '#15803d', 'stroke-width': 2.2 });
      s += line(x, y, x + 5, y - 12, { stroke: '#166534', 'stroke-width': 2 });
    }
    return s;
  }

  const D = {
    hook() {
      let s = '';
      s += rect(20, 110, 360, 24, { rx: 4, fill: '#d6b48c' });
      s += drawGrass(110);
      s += circle(226, 86, 24, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += drawBeetle(178, 92, 0.9);
      s += same(296, 86, '?', '#dc2626', 28);
      s += lab(200, 188, 'Sao phải đẩy đi xa?', 'Why roll it far away?', '#334155');
      return card(s, 236);
    },

    ch1a() {
      let s = '';
      s += rect(20, 108, 360, 24, { rx: 4, fill: '#d6b48c' });
      s += ellipse(200, 96, 64, 20, { fill: '#78350f', stroke: '#451a03', 'stroke-width': 2 });
      s += drawBeetle(116, 98, 0.75);
      s += drawBeetle(284, 98, 0.75);
      s += drawBeetle(200, 62, 0.75);
      s += lab(200, 188, 'Bãi phân rất đông', 'Crowded fresh pat', '#334155');
      return card(s, 236);
    },

    ch1b() {
      let s = '';
      s += rect(20, 108, 360, 24, { rx: 4, fill: '#d6b48c' });
      s += ellipse(82, 98, 36, 14, { fill: '#78350f', stroke: '#451a03', 'stroke-width': 2 });
      s += line(128, 86, 224, 86, { stroke: '#0284c7', 'stroke-width': 3 });
      s += drawBeetle(250, 92, 0.85);
      s += circle(294, 86, 22, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += lab(200, 188, 'Đẩy thẳng ra xa', 'Roll straight away', '#334155');
      return card(s, 236);
    },

    ch1c() {
      let s = '';
      s += rect(20, 64, 360, 74, { rx: 4, fill: '#d6b48c' });
      s += drawGrass(64);
      s += rect(184, 64, 32, 42, { fill: '#a8a29e' });
      s += circle(200, 112, 20, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += ellipse(200, 112, 7, 5, { fill: '#fefce8' });
      s += lab(200, 188, 'Chôn làm tổ nuôi con', 'Buried for its larva', '#334155');
      return card(s, 236);
    },

    ch1d() {
      let s = '';
      s += rect(20, 84, 360, 50, { rx: 4, fill: '#d6b48c' });
      s += ellipse(92, 76, 34, 14, { fill: '#78350f' });
      s += ellipse(200, 76, 34, 14, { fill: '#78350f' });
      s += rect(190, 84, 20, 36, { fill: '#57534e' });
      s += circle(308, 70, 18, { fill: '#92400e' });
      s += drawBeetle(274, 74, 0.65);
      s += lab(200, 188, 'Ba cách sống khác nhau', 'Three distinct habits', '#334155');
      return card(s, 236);
    },

    realNum() {
      let s = '';
      s += lab(200, 26, 'Hai con số thật', 'Two real numbers', '#0f172a', 21);
      s += rect(8, 62, 384, 62, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 86, 'Viên nặng gấp 10–30 lần bọ', 'Ball is 10–30× beetle mass', '#92400e', 21);
      s += rect(8, 132, 384, 62, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 154, 'Úc: chôn hết 30–40 giờ', 'Australia: buried 30–40 h', '#0369a1', 21);
      return card(s, 208);
    },

    ch2a() {
      let s = '';
      s += rect(16, 20, 368, 142, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 54, 'Vùi = con × g/giờ × giờ', 'Buried = n × rate × h', '#0f172a', 21);
      s += lab(200, 114, 'Còn (%) = phần còn ÷ đầu', 'Left (%) = rest ÷ start', '#1d4ed8', 21);
      s += lab(200, 198, 'Tính phần trăm còn lại', 'Find remaining percent', '#334155');
      return card(s, 248);
    },

    ch2b() {
      let s = '';
      s += rect(16, 32, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(103, 76, 'Số ngày', 'Days left', '#0f172a', 21);
      s += rect(210, 32, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(297, 76, 'Thấm mưa', 'Rain soak', '#0f172a', 21);
      s += lab(200, 186, 'So đủ hai cột', 'Check both rules', '#334155');
      return card(s, 236);
    },

    ch2c() {
      let s = '';
      s += rect(116, 26, 168, 104, { rx: 10, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
      s += circle(200, 78, 28, { fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2.5 });
      s += circle(192, 72, 6, { fill: '#ffffff' });
      s += circle(208, 84, 5, { fill: '#ffffff' });
      s += lab(200, 186, 'Xem xa, rửa tay sạch', 'Watch safely, wash hands', '#334155');
      return card(s, 236);
    },

    summary() {
      let s = '';
      s += rect(8, 26, 124, 110, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(70, 72, '×10–30', '10–30×', '#92400e', 21);
      s += rect(138, 26, 124, 110, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 72, '30–40 h', '30–40 hr', '#0369a1', 21);
      s += rect(268, 26, 124, 110, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.8 });
      s += lab(330, 72, '3 nhóm', '3 types', '#166534', 21);
      s += lab(200, 186, 'Tránh cạnh tranh, nuôi con', 'Avoid rivals, feed larvae', '#334155');
      return card(s, 236);
    },

    figC1() {
      let s = '';
      s += rect(16, 86, 174, 24, { rx: 4, fill: '#fcd34d' });
      s += circle(103, 66, 20, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += drawBeetle(103, 38, 0.65);
      s += same(103, 140, '57 °C', '#b45309', 22);
      s += rect(210, 86, 174, 24, { rx: 4, fill: '#e2e8f0' });
      s += circle(320, 66, 20, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += drawBeetle(276, 72, 0.65);
      s += same(297, 140, '35 °C', '#334155', 22);
      s += lab(200, 194, 'Sao trưa nắng hay trèo lên?', 'Why climb at midday?', '#1d4ed8');
      return card(s, 244);
    },

    figC2() {
      let s = '';
      s += rect(28, 24, 152, 102, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += ellipse(104, 88, 34, 14, { fill: '#78350f' });
      s += drawBeetle(104, 58, 0.65);
      s += rect(220, 24, 152, 102, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += ellipse(296, 88, 34, 14, { fill: '#78350f' });
      s += circle(296, 56, 4, { fill: '#64748b' });
      s += ellipse(288, 52, 6, 3, { fill: '#cbd5e1' });
      s += ellipse(304, 52, 6, 3, { fill: '#cbd5e1' });
      s += lab(200, 188, 'Cách thử nào chắc?', 'Which test is sure?', '#1d4ed8');
      return card(s, 236);
    },

    figP1() {
      let s = '';
      s += rect(16, 28, 110, 88, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(71, 64, 'Cỏ, bò', 'Cow', '#15803d', 21);
      s += rect(144, 28, 112, 88, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 64, 'Bọ hung', 'Beetle', '#0f172a', 21);
      s += rect(274, 28, 110, 88, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(329, 64, 'Đất, cỏ', 'Soil', '#78350f', 21);
      s += lab(200, 186, 'Bọ hung góp phần gì?', 'What role in the cycle?', '#1d4ed8');
      return card(s, 236);
    },

    figP2() {
      let s = '';
      s += rect(36, 98, 328, 22, { rx: 4, fill: '#d6b48c' });
      s += drawGrass(98);
      s += ellipse(148, 86, 40, 14, { fill: '#78350f' });
      s += ellipse(262, 86, 40, 14, { fill: '#78350f' });
      s += lab(200, 186, 'Bạn Khôi nhầm ở đâu?', 'Where is Khoi wrong?', '#1d4ed8');
      return card(s, 236);
    },

    figP3() {
      let s = '';
      s += rect(20, 86, 360, 38, { rx: 4, fill: '#94a3b8', stroke: '#475569', 'stroke-width': 2 });
      s += ellipse(200, 74, 48, 16, { fill: '#78350f', stroke: '#451a03', 'stroke-width': 2 });
      s += drawBeetle(120, 76, 0.75);
      s += lab(200, 186, 'Đất nén cứng sẽ sao?', 'Hard-packed soil?', '#1d4ed8');
      return card(s, 236);
    },

    figP4() {
      let s = '';
      s += rect(16, 18, 368, 146, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 52, '1 200 g · 40 con · 1,5 g', '1,200 g · 40 · 1.5 g/h', '#0f172a', 21);
      s += lab(200, 114, 'Sau 16 giờ → còn ? %', 'After 16 h → ? % left', '#1d4ed8', 22);
      s += lab(200, 200, 'Còn lại mấy phần trăm?', 'What percent remains?', '#1d4ed8');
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
      s += lab(62, 36, 'Ô cỏ', 'Plot', '#0f172a', 21);
      s += lab(182, 36, 'Ngày', 'Days', '#0f172a', 21);
      s += lab(312, 36, 'mm/giờ', 'mm/h', '#0f172a', 21);
      s += rect(12, 78, 376, 206, { rx: 6, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.4 });
      const rows = [
        ['A', '1', '8'],
        ['B', '14', '30'],
        ['C', '2', '25'],
        ['D', '9', '12']
      ];
      rows.forEach((r, i) => {
        const y = 114 + i * 48;
        s += '<g class="plot-row">';
        s += same(62, y, r[0], '#0f172a', 22);
        s += same(182, y, r[1], '#334155', 22);
        s += same(312, y, r[2], '#334155', 22);
        s += '</g>';
      });
      s += lab(200, 316, 'Chọn đồng cỏ nào?', 'Which plot is healthy?', '#1d4ed8');
      return card(s, 364);
    },

    figA1() {
      let s = '';
      s += rect(16, 28, 174, 104, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(103, 72, 'Hết 2 ngày', 'Gone 2 d', '#0f172a', 21);
      s += rect(210, 28, 174, 104, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(297, 72, 'Cả tháng', '1 month', '#0f172a', 21);
      s += lab(200, 186, 'Nghi gì, kiểm sao?', 'Suspect and test?', '#1d4ed8');
      return card(s, 236);
    },

    figA2() {
      let s = '';
      s += rect(20, 106, 360, 22, { rx: 4, fill: '#e2e8f0' });
      s += circle(120, 88, 16, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += circle(278, 78, 26, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += lab(200, 186, 'So sao công bằng?', 'How to test fairly?', '#1d4ed8');
      return card(s, 236);
    },

    figA3() {
      let s = '';
      s += rect(132, 34, 136, 92, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
      s += circle(218, 84, 18, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += drawBeetle(178, 86, 0.7);
      s += lab(200, 186, 'Con nói gì với em?', 'What do you say?', '#1d4ed8');
      return card(s, 236);
    },

    kp1() {
      let s = '';
      s += rect(20, 96, 360, 20, { rx: 4, fill: '#d6b48c' });
      s += drawBeetle(172, 86, 0.8);
      s += circle(218, 82, 20, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += lab(200, 174, 'Đẩy xa tránh giành', 'Roll far from rivals', '#334155');
      return card(s, 224);
    },

    kp2() {
      let s = '';
      s += rect(16, 28, 368, 96, { rx: 10, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 68, '10–30 lần · 30–40 giờ', '10–30× · 30–40 h', '#92400e', 21);
      s += lab(200, 172, 'Hai mốc có nguồn', 'Two sourced marks', '#334155');
      return card(s, 222);
    },

    kp3() {
      let s = '';
      s += lab(200, 66, 'Tính % phân còn lại', 'Find % dung remaining', '#0f172a', 21);
      s += lab(200, 132, 'So đủ hai cột bảng', 'Check both table rules', '#475569', 21);
      return card(s, 184);
    }
  };

  KL.registerLesson({
    id: 'b8-dung-beetle',
    version: 1,
    minutes: 30,
    subject: 'biology',
    grade: 8,
    title: q('Bọ hung lăn phân: đẩy viên tròn đi đâu vậy?', 'Dung beetles: where do they roll that ball?'),
    summary: q(
      'Bài mở rộng Hệ sinh thái: bọ hung ăn tại chỗ cũng được, sao phải đẩy viên phân đi xa?',
      'Ecosystem & Ecological Factors extension: dung beetles could eat on the spot, so why roll that ball far away?'
    ),
    terms: [
      q('hệ sinh thái', 'ecosystem'),
      q('quần xã', 'community'),
      q('cạnh tranh', 'competition'),
      q('ấu trùng', 'larva')
    ],
    steps: {
      hook: {
        scenario: q(
          'Hè về nhà chú Tư nuôi bò. Sáng sớm con thấy trên bờ cỏ một con bọ đen bóng chúc đầu xuống đất, hai chân sau đạp một viên tròn to hơn cả mình nó, lăn giật lùi. Viên tuột xuống dốc, nó chạy theo đẩy lại. Chú Tư cười: con bọ hung đó, viên kia là phân bò.',
          'During summer at Uncle Tu’s cattle farm, you spot a glossy black beetle head-down on the grass, pushing a round ball bigger than itself backwards with its hind legs. When it rolls downhill, the beetle chases it back. Uncle Tu laughs: that is a dung beetle rolling cow dung.'
        ),
        prompt: q('Bọ hung ăn ngay tại bãi phân cũng được, sao nó phải vo viên rồi đẩy đi thật xa?', 'A dung beetle could eat right at the dung pat, so why shape a ball and roll it far away?'),
        figure: { svg: D.hook(), alt: q('Con bọ hung đen đẩy giật lùi viên phân nâu trên bờ cỏ kèm dấu hỏi sao phải đẩy đi xa', 'Black dung beetle pushing a brown dung ball backwards on grass with a question mark') },
        options: [
          { text: q('Viên phân phải lăn qua nhiều lớp cát mới đổi thành chất rắn ăn được ngay', 'The ball must roll over sand layers before turning into solid edible food right away') },
          { text: q('Bãi phân tươi rất đông bọ giành, nên nó đẩy ra xa chôn ăn hay nuôi con', 'Fresh dung pats are crowded with rivals, so it rolls food away to eat or raise larvae') },
          { text: q('Con bọ không ăn phân mà chỉ tập đẩy vật nặng cho hai chân sau khoẻ hơn thôi', 'The beetle never eats dung and merely pushes heavy balls to make its hind legs stronger') },
          { text: q('Bọ hung muốn đem viên phân phơi ngoài nắng cho khô giòn mới mang về tổ cất', 'The beetle wants to sun-dry the dung ball until crispy before carrying it home later') }
        ],
        answer: 1,
        reveal: q(
          'Trong phân bò còn nhiều cọng cỏ chưa tiêu hết nên bãi phân tươi rất đông bọ hung cạnh tranh. Loài kiểu lăn vo viên rồi đẩy thẳng ra xa, chôn xuống đất để ăn hoặc đẻ trứng nuôi ấu trùng.',
          'Cow dung still holds undigested plant fibers, drawing intense competition. Rolling beetles shape a ball, push it straight away from the crowd, and bury it to eat or raise larvae.'
        )
      },

      explore: {
        intro: q(
          'Đoán trước rồi mới mở kết quả ở hai trò nhỏ dưới đây. Các con số giờ trong trò 1 là số giả sử để con luyện so sánh.',
          'Predict before revealing results in the two mini-games below. Hour figures in Game 1 are assumed values for practice.'
        ),
        widget: 'b8-dung-beetle/lab',
        tasks: [
          { id: 'b8bh-t1', auto: true, text: q('Trò "Phân biến mất mau hơn hay lâu hơn?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "Does the dung vanish faster or slower?": get 4 cases right on the first try.') },
          { id: 'b8bh-t2', auto: true, text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "What does this clue say?": get 4 cases right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao bọ hung vo viên phân và đẩy thẳng ra xa bãi?', 'Why do dung beetles shape a ball and push it straight away?'),
            items: [
              { svg: D.ch1a(), alt: q('Bãi phân nâu sẫm trên đất có ba con bọ hung đen bu quanh', 'Dark brown dung pat on soil with three black dung beetles crowded around it'), text: q('Phân bò còn nhiều chất hữu cơ chưa tiêu hết nên bãi tươi rất đông bọ cạnh tranh.', 'Cow dung still holds organic matter, so fresh pats draw intense beetle competition.') },
              { svg: D.ch1b(), alt: q('Con bọ hung đen đẩy viên phân nâu theo đường thẳng rời xa bãi phân', 'Black dung beetle rolling a brown ball in a straight line away from the pat'), text: q('Bọ kiểu lăn vo viên tròn rồi đẩy thẳng ra xa chỗ đông để đỡ bị giành.', 'Rolling beetles shape a ball and push straight away from crowds to avoid theft.') },
              { svg: D.ch1c(), alt: q('Viên phân nâu chôn trong hầm đất bên trong có chấm trắng kem của trứng bọ', 'Brown dung ball buried in a soil tunnel with a cream-white egg speck inside'), text: q('Nó chôn viên phân xuống đất để ăn hoặc đẻ trứng cho ấu trùng có sẵn thức ăn.', 'It buries the ball underground to eat or lay an egg so the larva has food.') },
              { svg: D.ch1d(), alt: q('Ba kiểu sống của bọ hung: ở trong bãi, đào hầm dưới bãi và lăn viên đi xa', 'Three dung beetle habits: dwellers in the pat, tunnelers below, and rollers away'), text: q('Không phải loài nào cũng lăn: có loài đào hầm dưới bãi, có loài ở luôn trong bãi.', 'Not all species roll: some dig tunnels below the pat and others dwell inside it.') }
            ]
          },
          {
            type: 'figure',
            svg: D.realNum(),
            alt: q('Hai số thật từ loài ở nước ngoài: viên phân nặng gấp 10 tới 30 lần con bọ; thử trong nhà nuôi ở Úc chôn hết bãi phân trong 30 tới 40 giờ', 'Two sourced facts from overseas studies: ball weighs 10 to 30 times the beetle; Australia lab study buried a pat in 30 to 40 hours')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Bọ hung lăn viên phân để chơi, tới đâu hay tới đó?” Không: nó đẩy khá thẳng để mau ra khỏi chỗ đông.', '“Do dung beetles roll balls randomly for fun?” No: they push quite straight to escape crowds quickly.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Bọ hung nào cũng biết vo và lăn viên phân?” Không: có loài đào hầm ngay bên dưới, có loài ở luôn trong bãi.', '“Do all dung beetles roll balls?” No: some dig tunnels right beneath the pat and others live inside it.')
          },
          {
            type: 'check',
            question: {
              id: 'b8bh-c1',
              type: 'mcq',
              kind: 'explain',
              skill: 'b8-bh-why',
              prompt: q(
                'Giả sử trưa nắng, cát nóng 57\u00A0°C, con bọ hung cứ lăn mấy giây lại trèo lên đứng trên viên phân ẩm; sáng mát, cát 35\u00A0°C, nó lăn một mạch. Vì sao?',
                'Suppose at hot midday on 57\u00A0°C sand, a dung beetle climbs onto its moist ball every few seconds; on cool 35\u00A0°C morning sand it rolls non-stop. Why?'
              ),
              figure: { svg: D.figC1(), alt: q('Bên trái cát 57 độ C con bọ trèo đứng trên viên phân, bên phải cát 35 độ C con bọ lăn đều dưới đất', 'Left 57 C sand with beetle standing atop ball, right 35 C sand with beetle rolling on ground') },
              options: [
                {
                  text: q('Trưa nắng gió thổi mạnh nên con bọ phải leo lên cao để giữ viên phân khỏi lăn ngược', 'Midday wind blows harder so the beetle climbs up to stop the ball rolling backwards'),
                  correct: false,
                  feedback: q('Đề bài nêu khác biệt giữa hai lúc là gió hay là nhiệt độ mặt cát 57\u00A0°C so với 35\u00A0°C?', 'Does the prompt compare wind strength, or sand temperature at 57\u00A0°C versus 35\u00A0°C?')
                },
                {
                  text: q('Ánh nắng trưa làm mặt cát chói mắt nên con bọ trèo lên viên phân để nhìn rõ đường hơn', 'Bright midday glare blinds the beetle so it climbs atop the ball just to see ahead'),
                  correct: false,
                  feedback: q('Nếu do chói mắt thì đứng cao hơn có bớt chói không?', 'If glare were the cause, would standing higher reduce it?')
                },
                {
                  text: q('Viên phân còn ẩm mát hơn mặt cát 57\u00A0°C nên đứng trên đó giúp chân bọ bớt nóng', 'The moist dung ball is cooler than 57\u00A0°C sand, so standing on it cools the beetle’s legs'),
                  correct: true,
                  feedback: q('Viên phân ẩm mát hơn cát nóng 57\u00A0°C rất nhiều, giúp bọ hung hạ nhiệt cho chân trước khi tiếp tục lăn.', 'The moist ball stays much cooler than 57\u00A0°C sand, letting the beetle cool its legs between rolls.')
                },
                {
                  text: q('Cát nóng làm viên phân mềm nhũn nên con bọ phải trèo lên đè cho viên tròn chắc lại', 'Hot sand softens the dung ball so the beetle climbs up to press it back into shape'),
                  correct: false,
                  feedback: q('Sáng mát nó lăn một mạch mà viên vẫn tròn; vậy trèo lên có phải để nén viên không?', 'On the cool morning it rolled without stopping and the ball stayed round; so is climbing about packing it?')
                }
              ],
              hint: q('Hai lúc khác nhau ở điều gì? Lúc đứng trên viên phân, chân con bọ không còn chạm vô thứ gì?', 'What differs between the two times? While it stands on the ball, what are its feet no longer touching?'),
              explain: q(
                'Nhiệt độ mặt cát là nhân tố vô sinh tác động trực tiếp lên chân bọ hung. Viên phân còn ẩm mát hơn cát 57\u00A0°C nên trèo lên giúp bọ hạ bớt nóng.',
                'Sand heat is an abiotic factor acting on the beetle’s legs. Because the moist ball is cooler than 57\u00A0°C sand, climbing on top cools its legs.'
              )
            }
          },
          {
            type: 'chain',
            title: q('Tính phần trăm bãi phân còn lại và đọc bảng đồng cỏ', 'Computing remaining dung percent and reading pasture tables'),
            items: [
              { svg: D.ch2a(), alt: q('Công thức tính lượng phân đã vùi bằng số con nhân tốc độ nhân giờ, rồi tính phần trăm còn lại', 'Formula for buried dung as count times rate times hours, then percent remaining'), text: q('Tính lượng đã vùi trước, lấy ban đầu trừ đi rồi chia ban đầu để ra phần trăm còn.', 'Find buried mass first, subtract from the start, then divide by the start for percent left.') },
              { svg: D.ch2b(), alt: q('Hai cột tiêu chí bảng đồng cỏ: số ngày phân biến mất và độ thấm nước mưa', 'Two pasture table columns: days for dung to vanish and rain infiltration rate'), text: q('Khi đọc bảng đồng cỏ, so đủ cả hai cột số ngày phân mất và lượng mưa thấm.', 'When reading a pasture table, check both days until dung vanishes and rain soak rate.') },
              { svg: D.ch2c(), alt: q('Biểu tượng giọt nước xà bông nhắc đứng xem từ xa và rửa tay sạch', 'Water and soap bubble icon reminding kids to watch from afar and wash hands'), text: q('Quan sát thiên nhiên từ khoảng cách an toàn và rửa tay sạch sau khi về nhà.', 'Observe nature from a safe distance and always wash your hands once back home.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Không bốc phân, không bắt bọ hung bằng tay; đứng xa đàn bò, có người lớn đi cùng; về nhà rửa tay bằng xà bông.', 'Never touch dung or catch beetles by hand; stay away from cattle with an adult; wash hands with soap at home.')
          },
          {
            type: 'check',
            question: {
              id: 'b8bh-c2',
              type: 'mcq',
              kind: 'real-world',
              skill: 'b8-bh-act',
              prompt: q(
                'Giả sử nhóm nghiên cứu muốn biết bọ hung có làm ruồi nở ít đi không. Cách nào chắc nhất?',
                'Suppose researchers want to test whether dung beetles reduce fly hatching. Which test is most reliable?'
              ),
              figure: { svg: D.figC2(), alt: q('Hai lồng thử: lồng trái có bãi phân với bọ hung, lồng phải có bãi phân với ruồi', 'Two test cages: left has dung with a beetle, right has dung with a fly') },
              options: [
                {
                  text: q('20 bãi phân cùng cân nặng trong lồng, cùng trứng ruồi; 10 lồng thả bọ, 10 không, đếm ruồi', '20 equal-weight pats in mesh cages with equal fly eggs; 10 with beetles, 10 without, count flies'),
                  correct: true,
                  feedback: q('Giữ nguyên cân nặng phân và số trứng ruồi, chia 10 lồng có bọ và 10 lồng đối chứng rồi đếm ruồi nở là công bằng nhất.', 'Keeping pat weight and fly eggs equal across 10 beetle cages and 10 control cages isolates the effect cleanly.')
                },
                {
                  text: q('Coi một bãi phân ngoài đồng có bọ hung rồi thấy ít ruồi bay quanh là đủ kết luận ngay', 'Check one single dung pat with beetles outdoors and conclude right away if few flies hover around it'),
                  correct: false,
                  feedback: q('Chỉ coi một bãi mà không có bãi đối chứng không bọ hung thì sao biết ít ruồi là nhờ bọ hung?', 'Checking one pat with no beetle-free control—how can you tell beetles caused the lower fly count?')
                },
                {
                  text: q('Lồng có bọ hung cho bãi phân nhỏ, lồng không bọ hung cho bãi phân to rồi so số ruồi nở', 'Give the beetle cages smaller pats and the no-beetle cages bigger pats, then compare how many flies hatch'),
                  correct: false,
                  feedback: q('Nếu hai nhóm lồng khác cả lượng phân ban đầu thì sao biết ruồi ít là do bọ hay do ít phân?', 'If pat sizes also differ between groups, how tell whether fewer flies came from beetles or less dung?')
                },
                {
                  text: q('Đi hỏi mấy chú nuôi bò quanh vùng xem năm nào trong chuồng thấy nhiều ruồi bay hơn', 'Ask several local cattle farmers which past year seemed to have more flies buzzing in their barns'),
                  correct: false,
                  feedback: q('Trí nhớ của người nuôi bò giữa các năm có kiểm soát được số trứng ruồi và lượng phân không?', 'Can farmers’ memories across years control fly egg numbers and dung weight like a direct test?')
                }
              ],
              hint: q('Muốn biết ruồi ít đi là nhờ bọ hung thì hai nhóm chỉ được khác nhau điều gì?', 'To know that beetles reduce the flies, what is the only thing that may differ between the groups?'),
              explain: q(
                'Thử công bằng cần cùng cân nặng phân và cùng số trứng ruồi trong lồng lưới, chia 10 lồng thả bọ hung và 10 lồng không thả rồi đếm số ruồi nở.',
                'A fair test uses equal-weight pats and equal fly eggs in mesh cages, comparing 10 beetle cages against 10 beetle-free controls.'
              )
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b8bh-p1',
            type: 'mcq',
            kind: 'connect',
            skill: 'b8-bh-why',
            prompt: q(
              'Giả sử trên đồng cỏ: cỏ mọc, bò ăn cỏ, bò thải phân, bọ hung vùi phân xuống đất, cỏ lại mọc. Bọ hung góp phần gì trong hệ sinh thái này, vì sao?',
              'Suppose on a pasture: grass grows, cows eat grass, cows drop dung, beetles bury it, and grass grows again. What do dung beetles contribute here, and why?'
            ),
            figure: { svg: D.figP1(), alt: q('Ba ô chuỗi đồng cỏ: Cỏ sang Bò, Bọ hung ở giữa, Đất sang Cỏ bên phải', 'Three pasture boxes: Grass to Cow, Beetle in the middle, Soil to Grass on the right') },
            options: [
              {
                text: q('Tự quang hợp dưới ánh nắng để tạo lá cỏ non mới thay cho rễ cỏ mọc từ dưới đất', 'Photosynthesize in sunlight to produce fresh green grass blades instead of roots in soil'),
                correct: false,
                feedback: q('Bọ hung là động vật — nó có tự quang hợp tạo chất hữu cơ như cây cỏ xanh được không?', 'Dung beetles are animals—can they photosynthesize organic matter like green plants?')
              },
              {
                text: q('Giúp chất trong phân trở lại đất cho cỏ dùng, cùng nhóm sinh vật phân giải', 'Help return nutrients from dung back to the soil for grass, along with soil decomposers'),
                correct: true,
                feedback: q('Vùi phân xuống đất giúp chất hữu cơ mau phân giải, trả chất dinh dưỡng về đất cho cỏ dùng tiếp.', 'Burying dung helps organic matter break down faster, returning nutrients to soil for new grass.')
              },
              {
                text: q('Đuổi hết đàn bò sang đồng cỏ khác để cỏ non có đủ thời gian mọc cao mà không bị gặm', 'Chase the cattle herd to another pasture so young grass gets time to grow tall uneaten'),
                correct: false,
                feedback: q('Con bọ hung nhỏ xíu có đuổi được đàn bò không, hay nó tác động trực tiếp vào bãi phân?', 'Does a tiny beetle chase cattle away, or does it act directly on the dung pat?')
              },
              {
                text: q('Biến phân bò thành nước mưa ngọt thấm ngược lên không trung cho cả đồng cỏ xanh tươi', 'Turn cow dung directly into fresh rainwater rising into the sky to keep pastures green'),
                correct: false,
                feedback: q('Vùi phân xuống đất có làm ra nước mưa không? Trong phân còn những chất gì?', 'Does burying dung make rain? What substances are still in the dung?')
              }
            ],
            hint: q('Cỏ cần lấy gì từ đất để mọc lại? Con lần theo vòng cỏ, bò, phân, đất coi khâu nào có bọ hung?', 'What does grass need from soil to regrow? Trace grass, cow, dung, soil: which link has the beetle?'),
            explain: q(
              'Bọ hung vùi phân xuống đất giúp chất trong phân mau trở lại đất cho rễ cỏ dùng, góp phần cùng nhóm sinh vật phân giải khép kín chu trình các chất.',
              'By burying dung underground, beetles help return substances to soil for grass roots, working alongside decomposers in the matter cycle.'
            )
          },
          {
            id: 'b8bh-p2',
            type: 'mcq',
            kind: 'find-error',
            skill: 'b8-bh-why',
            prompt: q(
              'Bạn Khôi nói: "Bọ hung sống trong phân nên dơ, diệt hết đi thì đồng cỏ sẽ sạch hơn." Khôi nhầm ở đâu?',
              'Khoi says: "Dung beetles live in dung so they are dirty; wiping them out will make the pasture cleaner." Where is Khoi wrong?'
            ),
            figure: { svg: D.figP2(), alt: q('Hai bãi phân nâu nằm trên nền cỏ xanh kèm câu hỏi bạn Khôi nhầm ở đâu', 'Two brown dung pats sitting on green grass asking where Khoi is wrong') },
            options: [
              {
                text: q('Bọ hung chỉ ăn lá cỏ non trên cành chứ không bao giờ đụng tới bãi phân bò trên đất', 'Dung beetles only nibble fresh grass tips and never touch cow dung pats on the ground'),
                correct: false,
                feedback: q('Bọ hung kiếm ăn và làm tổ nhờ nguồn thức ăn chính nào trên đồng cỏ?', 'What is the main food source that dung beetles eat and bury on a pasture?')
              },
              {
                text: q('Diệt hết bọ hung thì đàn bò tự ngừng thải phân nên đồng cỏ không còn bãi phân nào nữa', 'Wiping out dung beetles makes cattle stop dropping dung, leaving no pats on the pasture'),
                correct: false,
                feedback: q('Đàn bò ăn cỏ hằng ngày có ngừng thải phân khi vắng bọ hung hay không?', 'Do grazing cattle stop producing dung just because dung beetles disappear?')
              },
              {
                text: q('Bọ hung không thể bị diệt vì chúng sống sâu tận lõi Trái Đất quanh năm không lên mặt', 'Dung beetles can never be wiped out because they live deep in Earth’s core all year'),
                correct: false,
                feedback: q('Con gặp bọ hung ở đâu trong cảnh đầu bài? Chỗ đó có sâu như lời câu này không?', 'Where did you meet the beetle at the start of the lesson? Is that as deep as this answer says?')
              },
              {
                text: q('Chính bọ hung vùi phân xuống đất; mất chúng thì phân nằm lại lâu trên mặt và che mất cỏ', 'Beetles themselves bury the dung; without them, pats stay on top longer and cover grass'),
                correct: true,
                feedback: q('Nhờ bọ hung vùi phân mà đồng cỏ mới gọn; mất chúng thì phân nằm lại lâu, che mất mảng cỏ bên dưới.', 'Dung beetles clear pats by burying them; losing them leaves dung sitting on top and smothering grass.')
              }
            ],
            hint: q('Mỗi ngày bò lại thải thêm phân. Con hình dung đồng cỏ sau một tháng không còn con bọ hung nào?', 'Cows drop more dung every day. Can you picture the field after a month with no beetles at all?'),
            explain: q(
              'Khôi nhầm vì chính bọ hung là nhân tố hữu sinh giúp vùi phân xuống đất. Nếu diệt hết chúng, phân bò sẽ nằm lại rất lâu trên mặt đất và che mất cỏ.',
              'Khoi is wrong because dung beetles are the biotic factor that buries dung. Without them, pats remain on the surface much longer and smother grass.'
            )
          },
          {
            id: 'b8bh-p3',
            type: 'mcq',
            kind: 'what-if',
            skill: 'b8-bh-why',
            prompt: q(
              'Giả sử xe tải chạy hoài làm khoảnh cỏ bị nén cứng như nền gạch, bò vẫn ăn cỏ ở đó. Phân bò trên khoảnh ấy dễ ra sao, vì sao?',
              'Suppose trucks keep driving over a grass patch until the soil packs hard like brick, while cows still graze there. What happens to cow dung there, and why?'
            ),
            figure: { svg: D.figP3(), alt: q('Bãi phân nâu nằm trên nền đất xám nén cứng kèm con bọ hung bên cạnh', 'Brown dung pat on hard-packed gray soil with a black beetle beside it') },
            options: [
              {
                text: q('Phân nằm trên mặt lâu hơn vì đất nén cứng quá làm bọ hung rất khó đào hầm chôn xuống', 'Dung stays on the surface longer because hard-packed soil makes digging tough for beetles'),
                correct: true,
                feedback: q('Đất bị nén cứng cản trở việc đào hầm và chôn viên phân của bọ hung, khiến phân nằm trên mặt lâu hơn.', 'Hard-packed soil blocks beetles from digging burrows and burying balls, so dung stays on top longer.')
              },
              {
                text: q('Phân biến mất mau hơn gấp đôi vì nền đất cứng trơn giúp bọ hung đào sâu không tốn sức', 'Dung vanishes twice as fast because brick-hard soil lets dung beetles dig down effortlessly'),
                correct: false,
                feedback: q('Đào vào nền đất nén cứng như gạch dễ hơn hay khó hơn nhiều so với đào đất tơi xốp?', 'Is digging into brick-hard soil easier or much harder than digging into loose soil?')
              },
              {
                text: q('Phân tự thấm thẳng qua lớp đất cứng như nước lọc nên không cần bọ hung đào hầm nữa', 'Solid dung seeps straight through brick-hard soil like water so beetles no longer need to dig'),
                correct: false,
                feedback: q('Bãi phân bò đặc có tự chui xuyên qua lớp đất nén cứng như gạch được không?', 'Can a solid cow pat sink on its own through brick-hard compacted soil?')
              },
              {
                text: q('Bọ hung sẽ gặm hết lớp đất cứng thành cỏ xanh rồi mới kéo bãi phân xuống sâu bên dưới', 'Beetles chew the hard soil into fresh grass first before pulling the whole pat underground'),
                correct: false,
                feedback: q('Thức ăn của bọ hung là gì? Đất có biến thành cỏ được không?', 'What do dung beetles eat? Can soil turn into grass?')
              }
            ],
            hint: q('Con nhớ lại các chặng của một viên phân: chặng nào đụng tới đất? Nền cứng thì chặng đó ra sao?', 'Recall the stages of a dung ball: which one involves soil? What happens to that stage on hard ground?'),
            explain: q(
              'Độ tơi xốp của đất là nhân tố vô sinh quan trọng. Khi đất bị nén cứng như gạch, bọ hung khó đào hầm và khó chôn viên phân nên phân nằm trên mặt lâu hơn.',
              'Soil looseness is an important abiotic factor. When trucks pack soil hard like brick, beetles struggle to dig and bury dung, so pats remain longer.'
            )
          },
          {
            id: 'b8bh-p4',
            type: 'numeric',
            kind: 'compute',
            skill: 'b8-bh-act',
            prompt: q(
              'Giả sử một bãi phân nặng 1\u00A0200\u00A0g có 40 con bọ hung, mỗi con vùi 1,5\u00A0g mỗi giờ. Sau 16 giờ, bãi phân còn lại bao nhiêu phần trăm?',
              'Suppose a 1,200\u00A0g dung pat has 40 dung beetles, each burying 1.5\u00A0g per hour. After 16 hours, what percent of the pat remains?'
            ),
            figure: { svg: D.figP4(), alt: q('Khung trắng ghi 1 200 g, 40 con, 1,5 g mỗi giờ, sau 16 giờ còn hỏi chấm phần trăm', 'White box showing 1,200 g, 40 beetles, 1.5 g/h, after 16 h how many percent left') },
            answer: 20,
            tolerance: 0,
            unit: q('%', '%'),
            commonErrors: [
              { value: 80, feedback: q('80% là phần phân đã được vùi xuống đất — đề bài đang hỏi phần đã vùi hay phần còn lại?', '80% is the share already buried—does the question ask for the buried part or the remaining part?') },
              { value: 240, feedback: q('240 mới là số gam phân còn lại — con đã chia cho 1\u00A0200\u00A0g để đổi sang phần trăm chưa?', '240 is the remaining mass in grams—did you divide by 1,200\u00A0g to convert to a percentage?') },
              { value: 95, feedback: q('95% là phần còn lại sau đúng 1 giờ — bọ hung đã làm việc trong mấy giờ lận?', '95% is what remains after just 1 hour—how many hours did the beetles work in total?') }
            ],
            hint: q('Đề hỏi phần còn lại, tính theo phần trăm. Vậy trước hết con cần biết điều gì?', 'The question asks for what is left, in percent. So what do you need to know first?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: đã tính đủ số con và số giờ chưa, đây là phần đã vùi hay phần còn lại?', 'Not yet. Ask: did you count every beetle and every hour, and is this the buried part or the part left?'),
            explain: q(
              'Trong 16 giờ, 40 con vùi được 40 × 1,5 × 16 = 960\u00A0g. Khối lượng còn lại là 1\u00A0200 − 960 = 240\u00A0g, tức 240 : 1\u00A0200 = 20%.',
              'In 16 hours, 40 beetles bury 40 × 1.5 × 16 = 960\u00A0g. Remaining mass is 1,200 − 960 = 240\u00A0g, which is 240 / 1,200 = 20%.'
            )
          },
          {
            id: 'b8bh-p5',
            type: 'order',
            kind: 'explain',
            skill: 'b8-bh-act',
            prompt: q(
              'Sắp đúng thứ tự 5 chặng của một viên phân do bọ hung kiểu lăn tạo ra.',
              'Arrange the 5 stages of a dung ball made by a rolling dung beetle.'
            ),
            figure: { svg: D.figP5(), alt: q('Năm ô số trống từ 1 tới 5 để sắp năm chặng của viên phân', 'Five blank numbered boxes 1 to 5 for ordering the dung ball stages') },
            items: [
              { text: q('Bọ hung bay tới bãi phân tươi', 'A dung beetle flies to a fresh pat') },
              { text: q('Cắt một mẩu rồi vo thành viên tròn', 'Cuts a piece and shapes a round ball') },
              { text: q('Đẩy viên giật lùi ra xa bãi phân', 'Rolls the ball backwards away from the pat') },
              { text: q('Đào đất, chôn viên xuống dưới', 'Digs soil and buries the ball underground') },
              { text: q('Ấu trùng nở ra, ăn dần viên phân dưới đất', 'A larva hatches and eats the buried ball') }
            ],
            hint: q('Con tưởng tượng mình đi theo một con bọ từ sáng: việc này xong thì mới làm được việc nào?', 'Imagine following one beetle from morning: once this job is done, which job becomes possible?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Chuỗi đúng: bay tới bãi phân tươi → cắt mẩu vo thành viên → đẩy giật lùi ra xa → đào đất chôn xuống → ấu trùng nở ra ăn dần dưới đất.',
              'Right order: fly to fresh pat → cut and shape ball → roll away backwards → dig and bury → larva hatches and feeds underground.'
            )
          },
          {
            id: 'b8bh-p6',
            type: 'mcq',
            kind: 'real-world',
            skill: 'b8-bh-act',
            prompt: q(
              'Giả sử bảng nêu 4 đồng cỏ: phân mất sau 1 tới 14 ngày, mưa thấm 8 tới 30\u00A0mm/giờ. Đồng cỏ khoẻ cần phân mất không quá 3 ngày và thấm ít nhất 20\u00A0mm/giờ. Chọn ô nào?',
              'Suppose the table lists 4 pastures: dung vanishes in 1 to 14 days, rain soaks 8 to 30\u00A0mm/h. Healthy means at most 3 days and at least 20\u00A0mm/h. Which plot?'
            ),
            figure: { svg: D.figP6(), alt: q('Bảng bốn đồng cỏ A, B, C, D với cột số ngày phân mất và cột nước mưa thấm mm mỗi giờ', 'Table of four plots A, B, C, D showing days for dung to vanish and rain soak mm/h') },
            options: [
              {
                text: q('Đồng cỏ A vì phân biến mất sau 1 ngày là nhanh nhất trong bảng', 'Plot A because dung vanishes in 1 day, the fastest in the table'),
                correct: false,
                feedback: q('Đồng cỏ A thấm mưa chỉ 8\u00A0mm/giờ — có đạt mốc ít nhất 20\u00A0mm/giờ không?', 'Plot A soaks only 8\u00A0mm/h—does that meet the minimum 20\u00A0mm/h rule?')
              },
              {
                text: q('Đồng cỏ B vì nước mưa thấm tới 30\u00A0mm/giờ là cao nhất bảng', 'Plot B because rain soaks at 30\u00A0mm/h, the highest in the table'),
                correct: false,
                feedback: q('Đồng cỏ B mất tới 14 ngày phân mới biến mất — có đạt mốc không quá 3 ngày không?', 'Plot B takes 14 days for dung to vanish—does that stay within 3 days?')
              },
              {
                text: q('Đồng cỏ C vì phân mất sau 2 ngày và thấm mưa 25\u00A0mm/giờ đều đạt', 'Plot C because 2 days and 25\u00A0mm/h rain soak both pass the rules'),
                correct: true,
                feedback: q('Đồng cỏ C đạt cả hai mốc: 2 ngày (không quá 3 ngày) và 25\u00A0mm/giờ (ít nhất 20\u00A0mm/giờ).', 'Plot C passes both checks: 2 days (at most 3) and 25\u00A0mm/h (at least 20).')
              },
              {
                text: q('Đồng cỏ D vì cả hai số 9 ngày và 12\u00A0mm/giờ đều ở mức vừa phải', 'Plot D because both 9 days and 12\u00A0mm/h sit near the middle'),
                correct: false,
                feedback: q('Con so từng số của đồng cỏ D với hai yêu cầu: số nào đạt?', 'Compare each number of field D with the two needs: which one passes?')
              }
            ],
            hint: q('Đồng cỏ khoẻ có mấy yêu cầu? Ô nào qua được hết các yêu cầu đó?', 'How many needs does a healthy field have? Which plot passes them all?'),
            explain: q(
              'A thấm 8\u00A0mm/giờ quá thấp; B mất 14 ngày quá lâu; D không đạt cả hai. Chỉ đồng cỏ C (2 ngày, 25\u00A0mm/giờ) đạt cả hai yêu cầu.',
              'Plot A soaks too slowly (8\u00A0mm/h); B takes too long (14 days); D fails both. Only Plot C (2 days, 25\u00A0mm/h) meets both rules.'
            )
          }
        ]
      },

      apply: {
        intro: q(
          'Vận dụng kiến thức vừa học vào việc kiểm chứng đồng cỏ, thiết kế thí nghiệm công bằng và ứng xử an toàn. Các tình huống sau đều là giả sử.',
          'Apply what you learned to pasture checks, fair experiments, and safe habits. The scenarios below are assumed cases.'
        ),
        questions: [
          {
            id: 'b8bh-a1',
            type: 'mcq',
            kind: 'real-world',
            skill: 'b8-bh-why',
            prompt: q(
              'Giả sử hai khoảnh cỏ cạnh nhau, cùng đàn bò, cùng loại đất; khoảnh trái phân hết sau 2 ngày, khoảnh phải nằm khô cả tháng; khoảnh phải mới xịt thuốc trừ sâu. Nghi gì, kiểm sao?',
              'Suppose two neighboring plots share the same herd and soil; left dung vanishes in 2 days, right sits dry a month; right was recently sprayed with pesticide. Suspect and test?'
            ),
            figure: { svg: D.figA1(), alt: q('Hai khung so sánh: khoảnh trái phân hết sau 2 ngày, khoảnh phải nằm cả tháng', 'Two comparison boxes: left dung gone in 2 days, right stays for 1 month') },
            options: [
              {
                text: q('Nghi đàn bò hôm qua ăn ít cỏ hơn; đổi sang thả đàn bò lớn hơn vào khoảnh phải coi phân có tự tan không', 'Suspect the herd ate less grass yesterday; move a larger herd onto the right plot to see if pats vanish'),
                correct: false,
                feedback: q('Hai khoảnh có chung đàn bò không? Vậy đàn bò có giải thích được chỗ khác nhau không?', 'Do both plots share one herd? Then can the herd explain the difference?')
              },
              {
                text: q('Nghi thuốc làm bọ hung chết hay bỏ đi; người lớn chia đồng cỏ khác nhiều ô, nửa xịt nửa không, đặt phân đều, đếm bọ và số ngày', 'Suspect pesticide harmed beetles; adults test sprayed vs unsprayed plots with equal pats, counting all days'),
                correct: true,
                feedback: q('Chia nhiều ô có xịt và không xịt đối chứng với phân cùng cân nặng rồi đếm bọ và số ngày phân còn sẽ kiểm chứng trực tiếp giả thuyết.', 'Comparing sprayed and unsprayed plots with equal pats while counting beetles and days directly tests the hypothesis.')
              },
              {
                text: q('Nghi thuốc trừ sâu làm phân bò cứng như đá ngay lập tức; xịt thêm thật nhiều nước lạnh lên khoảnh phải để rửa sạch', 'Suspect pesticide instantly turned dung into stone; hose the right plot with cold water to wash it clean'),
                correct: false,
                feedback: q('Xịt nước rửa phân có kiểm chứng được xem thuốc trừ sâu có hại cho quần xã bọ hung hay không?', 'Does hosing the pat test whether the pesticide harmed the dung beetle community?')
              },
              {
                text: q('Nghi khoảnh phải thiếu ánh nắng mặt trời; cắt hết hàng cây xung quanh khoảnh phải rồi chờ thêm hai tháng coi sao', 'Suspect the right plot lacks sunlight; cut down surrounding trees around the right plot and wait two more months'),
                correct: false,
                feedback: q('Hai khoảnh nằm cạnh nhau thì nắng có khác nhau nhiều không?', 'The plots are side by side, so would their sunlight differ much?')
              }
            ],
            hint: q('Hai khoảnh khác nhau ở điều gì? Điều đó có thể đụng tới ai đang dọn phân?', 'What differs between the two plots? Whom among the dung movers could that affect?'),
            explain: q(
              'Khác biệt là khoảnh phải mới xịt thuốc trừ sâu, nên nghi thuốc làm bọ hung chết hoặc bỏ đi. Người lớn kiểm bằng cách chia nhiều ô ở đồng cỏ khác, nửa xịt nửa không, đặt phân cùng cân nặng rồi đếm bọ hung và số ngày phân còn.',
              'Only the right plot was sprayed, pointing to pesticide killing or driving off beetles. Adults test by splitting another pasture into sprayed and unsprayed plots with equal pats, counting beetles and days.'
            )
          },
          {
            id: 'b8bh-a2',
            type: 'mcq',
            kind: 'real-world',
            skill: 'b8-bh-act',
            prompt: q(
              'Giả sử nhóm nghiên cứu muốn biết viên phân nặng gấp đôi có làm bọ hung lăn chậm hơn không. So sao cho công bằng?',
              'Suppose researchers want to test if a ball twice as heavy makes a dung beetle roll slower. How to test fairly?'
            ),
            figure: { svg: D.figA2(), alt: q('Hai viên phân nâu cỡ nhỏ và cỡ gấp đôi đặt trên cùng mặt cát phẳng kèm câu hỏi so sao công bằng', 'Small and double-sized brown balls on flat sand asking how to test fairly') },
            options: [
              {
                text: q('Cho một con đẩy viên nhỏ trên đường phẳng, con khác đẩy viên nặng gấp đôi lên dốc cát rồi so thời gian', 'Have one beetle push a light ball on flat ground and another push a double-weight ball uphill, then compare times'),
                correct: false,
                feedback: q('Khác cả con bọ lẫn độ dốc mặt cát thì sao biết chậm hơn là do viên nặng gấp đôi hay do lên dốc?', 'Different beetles and different slopes—how know slower speed came from weight rather than the hill?')
              },
              {
                text: q('Đứng ngắm hai viên trên đồng cỏ khoảng một phút rồi ước chừng bằng mắt xem con nào lăn trông nhanh hơn', 'Watch two balls on a pasture for a minute and guess by eye which beetle looks like it rolls faster'),
                correct: false,
                feedback: q('Ước chừng bằng mắt trên quãng đường không đo có chính xác bằng bấm giờ trên cùng quãng 1\u00A0m không?', 'Is eyeballing without measuring distance as reliable as timing over the same 1\u00A0m track?')
              },
              {
                text: q('Cho cùng một con bọ đẩy viên nhỏ vào buổi sáng mát và đẩy viên nặng gấp đôi vào giữa trưa cát nóng', 'Have one beetle roll the light ball in the cool morning and the double-weight ball on hot midday sand'),
                correct: false,
                feedback: q('Cát nóng buổi trưa làm con bọ phải dừng trèo lên viên — nhiệt độ khác nhau có làm sai lệch kết quả không?', 'Hot midday sand makes beetles pause and climb—does changing temperature skew the comparison?')
              },
              {
                text: q('Cùng con bọ, cùng mặt cát phẳng, cùng quãng 1\u00A0m, chỉ đổi cân nặng viên, bấm giờ nhiều lần và nhiều con', 'Same beetle, flat sand, and 1\u00A0m track, changing only ball weight, timed across repeated trials and beetles'),
                correct: true,
                feedback: q('Giữ nguyên con bọ, mặt cát phẳng và quãng 1\u00A0m, chỉ đổi cân nặng viên và bấm giờ lặp lại nhiều lần, nhiều con.', 'Keeping beetle, flat sand, and 1\u00A0m track constant while varying only ball weight across repeated trials is fair.')
              }
            ],
            hint: q('Điều duy nhất được đổi là gì? Một lần đo đã đủ tin chưa?', 'What is the one thing you may change? Is a single run enough to trust?'),
            explain: q(
              'So công bằng cần giữ cùng con bọ, cùng mặt cát phẳng và cùng quãng 1\u00A0m, chỉ đổi cân nặng viên phân, rồi bấm giờ lặp lại nhiều lần trên nhiều con.',
              'A fair test keeps the same beetle, flat sand, and 1\u00A0m distance, varying only ball weight and timing repeated trials across multiple beetles.'
            )
          },
          {
            id: 'b8bh-a3',
            type: 'open',
            kind: 'explain',
            skill: 'b8-bh-act',
            prompt: q(
              'Em nhỏ thấy bọ hung lăn viên phân, định bốc cả viên lẫn con bọ bỏ hộp đem vô nhà. Con trả lời em thế nào?',
              'Your younger sibling sees a dung beetle rolling a ball and wants to scoop both into a box to bring indoors. What do you say?'
            ),
            figure: { svg: D.figA3(), alt: q('Khung hộp vuông với hình con bọ hung và viên phân kèm câu hỏi con nói gì với em', 'Square box frame with a beetle and brown ball asking what to tell a younger sibling') },
            points: [
              q('Ngăn ngay: không bốc phân hay bắt bọ vì phân có mầm bệnh gây hại.', 'Stop at once: never touch dung or beetles because dung carries germs.'),
              q('Giải thích nhẹ: con bọ đang làm việc có ích cho cỏ, hãy để nó ngoài đồng.', 'Explain gently: the beetle does useful work for grass, so leave it outside.'),
              q('Xử lí tiếp: chỉ đứng coi một chút từ xa rồi về rửa tay bằng xà bông.', 'Next step: watch briefly from a safe distance, then wash hands with soap.')
            ],
            model: q(
              'Đừng bốc em ơi! Phân bò có nhiều mầm bệnh nên không chạm tay hay đem vô nhà đâu. Con bọ hung đang làm việc có ích cho đồng cỏ đó, mình để nó ngoài này nhé. Mình đứng coi nó lăn thêm một chút rồi vô nhà rửa tay bằng xà bông.',
              'Do not touch it! Cow dung carries germs, so never pick it up or bring it indoors. The dung beetle is doing useful work for the pasture, so let us leave it outside. We can watch from a little ways back, then go wash our hands with soap.'
            ),
            explain: q(
              'Cần nêu đủ ba ý: ngăn bốc vì phân có mầm bệnh; giải thích con bọ đang làm việc có ích cho cỏ nên để ngoài đồng; đứng coi một chút từ xa rồi đi rửa tay bằng xà bông.',
              'Cover three points: stop touching because dung carries germs; explain the beetle helps the pasture so leave it outdoors; watch briefly then wash hands with soap.'
            ),
            hint: q('Phân bò có nguy cơ gì cho sức khoẻ, con bọ có ích gì ngoài đồng và mình nên làm gì sau khi đứng xem?', 'What health risk does dung carry, how does the beetle help outdoors, and what should you do after watching?')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng phân thật): vo ba viên đất nặn 5\u00A0g, 10\u00A0g, 20\u00A0g; đặt lên khay cát khô, lấy đầu bút chì đẩy mỗi viên đi 30\u00A0cm; bấm giờ, ghi viên nào hay lệch đường; viết 2 câu nói vì sao vo tròn đỡ cực hơn kéo một mảng dẹt.',
          'At-home mission (no real dung): roll three clay balls of 5\u00A0g, 10\u00A0g, and 20\u00A0g; on a dry sand tray, push each 30\u00A0cm with a pencil tip; time each and note which veers off line; write 2 sentences on why rolling a ball is easier than dragging a flat lump.'
        )
      },

      review: {
        cards: [
          { id: 'b8bh-r1', front: q('Vì sao bọ hung kiểu lăn phải đẩy viên phân thẳng ra xa bãi?', 'Why do rolling dung beetles push balls straight away from the pat?'), back: q('Bãi phân tươi rất đông bọ cạnh tranh; đẩy thẳng ra xa giúp tránh bị giành, rồi chôn xuống đất ăn hoặc nuôi con.', 'Fresh pats draw intense competition; rolling straight away avoids rivals before burying food for meals or larvae.') },
          { id: 'b8bh-r2', front: q('Bọ hung có mấy kiểu sống quanh bãi phân?', 'What are the three dung beetle lifestyles around a pat?'), back: q('Ba nhóm: loài vo viên lăn đi xa, loài đào hầm ngay dưới bãi phân, và loài sống luôn bên trong bãi phân.', 'Three groups: rollers that push balls away, tunnelers that dig under the pat, and dwellers living inside it.') },
          { id: 'b8bh-r3', front: q('Hai con số thật từ nghiên cứu nước ngoài về bọ hung là gì?', 'What are two sourced facts from overseas dung beetle studies?'), back: q('Viên phân thường nặng gấp 10 tới 30 lần con bọ; thử trong nhà nuôi ở Úc cho thấy bãi phân bị chôn hết trong 30 tới 40 giờ.', 'A ball weighs 10 to 30 times the beetle; an Australian lab study saw a pat buried in 30 to 40 hours.') },
          { id: 'b8bh-r4', front: q('Muốn tính phần trăm bãi phân còn lại sau nhiều giờ, làm mấy bước?', 'How do you find the percent of a dung pat remaining?'), back: q('Tính khối lượng đã vùi, lấy khối lượng ban đầu trừ đi để ra phần còn, rồi chia cho khối lượng ban đầu.', 'Compute buried mass, subtract from starting mass for the remainder, then divide by starting mass.') },
          { id: 'b8bh-r5', front: q('Quy tắc an toàn khi quan sát bọ hung ngoài đồng cỏ là gì?', 'What safety rules apply when watching dung beetles outdoors?'), back: q('Không bốc phân hay bắt bọ bằng tay; đứng xa đàn bò và có người lớn đi cùng; về nhà rửa tay bằng xà bông.', 'Never touch dung or beetles by hand; stay away from cattle with an adult; wash hands with soap at home.') }
        ]
      },

      summary: {
        figure: { svg: D.summary(), alt: q('Sơ đồ tóm tắt: viên nặng gấp 10 tới 30 lần, thử ở Úc 30 tới 40 giờ, 3 nhóm bọ hung', 'Summary diagram: 10 to 30 times mass, Australia 30 to 40 h, 3 beetle groups') },
        keyPoints: [
          { svg: D.kp1(), alt: q('Con bọ hung đen đẩy viên phân nâu ra xa tránh cạnh tranh', 'Black beetle pushing brown ball away to avoid rivals'), text: q('Bọ kiểu lăn đẩy viên thẳng ra xa để tránh cạnh tranh.', 'Rollers push balls straight away to escape competition.') },
          { svg: D.kp2(), alt: q('Hai mốc có nguồn: 10 tới 30 lần khối lượng và 30 tới 40 giờ ở Úc', 'Two sourced marks: 10 to 30 times mass and 30 to 40 hours in Australia'), text: q('Viên nặng 10–30 lần bọ; thử ở Úc chôn 30–40 giờ.', 'Balls weigh 10–30× beetles; Australia lab took 30–40 h.') },
          { svg: D.kp3(), alt: q('Tính phần trăm phân còn lại và đối chiếu đủ hai cột bảng đồng cỏ', 'Compute remaining dung percent and check both pasture table columns'), text: q('Tính phần trăm còn lại và so đủ hai cột bảng.', 'Compute percent remaining and check both table columns.') },
          { svg: D.ch2c(), alt: q('Biểu tượng xà bông nhắc không chạm phân và rửa tay sạch', 'Soap icon reminding not to touch dung and to wash hands'), text: q('Không chạm phân, đứng xa bò, về rửa tay xà bông.', 'Never touch dung, keep away from cows, wash with soap.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Ôn lại chuỗi thức ăn, sinh vật phân giải và chu trình các chất.', 'Review food chains, decomposers, and matter cycling in ecosystems.') },
          { lesson: 'b8-ecological-factors', note: q('Ôn lại nhân tố vô sinh, nhân tố hữu sinh và cạnh tranh.', 'Review abiotic factors, biotic factors, and competition.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'KIẾN THỨC HÔM NAY', verified: '2027-01-01', title: q('Sự thật về bọ hung và viên phân', 'The truth about dung beetles (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=R-u9bCbZMvw' },
      { kind: 'video', lang: 'en', source: 'The Secret Life of Bugs', verified: '2027-01-01', title: q('Bọ hung tìm đường nhờ dải Ngân Hà (tiếng Anh)', 'How dung beetles navigate by the Milky Way'), url: 'https://www.youtube.com/watch?v=XvxP-3tVicA' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
