/*
 * p8-sink-trap — Ống dưới bồn rửa: sao phải uốn cong giữ nước?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Hội đồng Quy chuẩn Quốc tế (ICC), quy chuẩn IPC 2024 chương 10, https://codes.iccsafe.org/content/IPC2024V2.0/chapter-10-traps-interceptors-and-separators [trích]: lớp nước chặn không dưới 51 mm và không quá 102 mm; việc của nó là ngăn mùi từ ống thoát đi vô nhà.
 * - ICC, chương 9 về ống thông hơi, https://www.iccsafe.org/building-safety-journal/bsj-technical/code-corner-2024-international-plumbing-code-chapter-9-vents/ [trích]: cột nước 1 inch ứng với 249 Pa; áp suất phía ống giảm thì nước trong khúc cong bị kéo đi.
 * - Dialectic Engineering, https://www.dialecticeng.com/insights/2018/10/29/is-sewer-gas-giving-your-customers-the-wrong-impression [trích]: ống ít dùng bị cạn vì bay hơi; sợi vải mắc trong ống có thể kéo nước đi dần.
 * - GÓC NHÌN, https://www.youtube.com/watch?v=paUFf3xK3ZQ [đọc lời thoại, tiếng Việt]: cắt đôi khúc cong ra coi vũng nước chặn mùi; chuyện khúc cong có từ năm 1775.
 * - Wonder in the Walls, https://www.youtube.com/watch?v=O4j6pc_42ls [đọc lời thoại, tiếng Anh]: khúc cong chữ U, lớp nước chặn sâu 2 tới 4 inch, ống thông hơi giữ cho nước không bị hút đi.
 * Quy chuẩn IPC là quy chuẩn quốc tế; các con số trong trò chơi và đề bài là số giả sử để luyện tập.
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

  function drawTrap(cx, topY, waterH, showGas, showArrow) {
    const lx = cx - 32, rx = cx + 32, botY = topY + 94;
    const wTop = botY - waterH;
    let out = '';
    out += path('M ' + (cx - 48) + ' ' + topY + ' L ' + (cx + 48) + ' ' + topY + ' L ' + (cx + 32) + ' ' + (topY + 24) + ' L ' + (cx - 32) + ' ' + (topY + 24) + ' Z', {
      fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2
    });
    out += path('M ' + (lx - 9) + ' ' + (topY + 24) + ' L ' + (lx - 9) + ' ' + (botY - 8) + ' A 41 41 0 0 0 ' + (rx + 9) + ' ' + (botY - 8) + ' L ' + (rx + 9) + ' ' + (topY + 48) + ' L ' + (rx + 42) + ' ' + (topY + 48), {
      fill: 'none', stroke: '#475569', 'stroke-width': 3
    });
    out += path('M ' + (lx + 9) + ' ' + (topY + 24) + ' L ' + (lx + 9) + ' ' + (botY - 8) + ' A 23 23 0 0 0 ' + (rx - 9) + ' ' + (botY - 8) + ' L ' + (rx - 9) + ' ' + (topY + 66) + ' L ' + (rx + 42) + ' ' + (topY + 66), {
      fill: 'none', stroke: '#475569', 'stroke-width': 3
    });
    if (waterH > 0) {
      out += path('M ' + (lx - 7) + ' ' + wTop + ' L ' + (lx - 7) + ' ' + (botY - 8) + ' A 39 39 0 0 0 ' + (rx + 7) + ' ' + (botY - 8) + ' L ' + (rx + 7) + ' ' + wTop + ' L ' + (rx - 7) + ' ' + wTop + ' L ' + (rx - 7) + ' ' + (botY - 8) + ' A 25 25 0 0 1 ' + (lx + 7) + ' ' + (botY - 8) + ' L ' + (lx + 7) + ' ' + wTop + ' Z', {
        fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.2
      });
    }
    if (showGas) {
      out += circle(rx + 20, topY + 57, 4.5, { fill: '#ca8a04' });
      out += circle(rx + 34, topY + 54, 4.5, { fill: '#ca8a04' });
      out += circle(rx + 28, topY + 62, 4, { fill: '#a16207' });
    }
    if (showArrow) {
      out += line(rx + 36, topY + 57, rx + 8, topY + 57, { stroke: '#ea580c', 'stroke-width': 3 });
      out += path('M ' + (rx + 15) + ' ' + (topY + 51) + ' L ' + (rx + 7) + ' ' + (topY + 57) + ' L ' + (rx + 15) + ' ' + (topY + 63), { fill: 'none', stroke: '#ea580c', 'stroke-width': 2.5 });
    }
    return out;
  }

  const D = {
    hook() {
      let s = '';
      s += drawTrap(188, 28, 36, true, false);
      s += same(298, 76, '?', '#dc2626', 28);
      s += lab(200, 192, 'Sao cố giữ nước?', 'Why hold water?', '#334155');
      return card(s, 240);
    },

    ch1a() {
      let s = '';
      s += path('M 140 24 L 240 24 L 222 48 L 158 48 Z', { fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += line(180, 48, 180, 138, { stroke: '#475569', 'stroke-width': 3 });
      s += line(200, 48, 200, 138, { stroke: '#475569', 'stroke-width': 3 });
      s += circle(190, 118, 5, { fill: '#ca8a04' });
      s += circle(190, 92, 5, { fill: '#ca8a04' });
      s += circle(190, 68, 5, { fill: '#a16207' });
      s += lab(200, 192, 'Ống thẳng khí lên', 'Straight pipe leaks', '#334155');
      return card(s, 240);
    },

    ch1b() {
      let s = '';
      s += drawTrap(188, 28, 38, false, false);
      s += lab(200, 192, 'Khúc U giữ nước', 'U-bend holds water', '#334155');
      return card(s, 240);
    },

    ch1c() {
      let s = '';
      s += drawTrap(188, 28, 38, true, true);
      s += lab(200, 192, 'Nước chặn khí hôi', 'Water blocks gas', '#334155');
      return card(s, 240);
    },

    ch1d() {
      let s = '';
      s += drawTrap(188, 28, 38, false, false);
      s += line(188, 16, 188, 46, { stroke: '#0284c7', 'stroke-width': 4 });
      s += lab(200, 192, 'Xả là đổi nước mới', 'Flush swaps water', '#334155');
      return card(s, 240);
    },

    realNum() {
      let s = '';
      s += lab(200, 30, 'Hai con số thật', 'Two real numbers', '#0f172a');
      s += rect(16, 62, 368, 58, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 86, 'Nước sâu 5–10 cm', 'Seal 5–10 cm deep', '#0369a1');
      s += rect(16, 132, 368, 58, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 154, '2,5 cm ứng ~250 Pa', '2.5 cm ≈ 250 Pa', '#92400e');
      return card(s, 208);
    },

    ch2a() {
      let s = '';
      s += rect(28, 22, 344, 128, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(200, 62, 'p = d × h', '#0f172a', 24);
      s += lab(200, 102, 'Đổi cm ra m trước', 'Convert cm to m', '#1d4ed8');
      s += lab(200, 188, 'Tính độ chênh áp', 'Pressure difference', '#334155');
      return card(s, 236);
    },

    ch2b() {
      let s = '';
      s += rect(16, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(103, 82, 'Độ sâu (cm)', 'Depth (cm)', '#0f172a');
      s += rect(210, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(297, 82, 'Thoát (s)', 'Drain (s)', '#0f172a');
      s += lab(200, 186, 'Xét đủ hai cột', 'Check both rules', '#334155');
      return card(s, 236);
    },

    summary() {
      let s = '';
      s += rect(8, 26, 94, 110, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += path('M 31 46 L 31 94 A 24 24 0 0 0 79 94 L 79 46', { fill: 'none', stroke: '#475569', 'stroke-width': 10 });
      s += path('M 31 78 L 31 94 A 24 24 0 0 0 79 94 L 79 78', { fill: 'none', stroke: '#38bdf8', 'stroke-width': 6 });
      s += rect(108, 26, 128, 110, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(172, 82, '5–10 cm', '5–10 cm', '#0369a1');
      s += rect(242, 26, 150, 110, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += same(317, 88, 'p = d × h', '#92400e', 22);
      s += lab(200, 186, 'Nước chặn khí cống', 'Water blocks gas', '#334155');
      return card(s, 236);
    },

    figC1() {
      let s = '';
      s += rect(12, 34, 164, 100, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(94, 76, 'Về: hôi', 'Smelly', '#334155');
      s += rect(224, 34, 164, 100, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(306, 76, 'Xả: hết', 'No smell', '#334155');
      s += line(184, 82, 216, 82, { stroke: '#475569', 'stroke-width': 2.5 });
      s += lab(200, 192, 'Sao xả nước hết mùi?', 'Why flush stops smell?', '#1d4ed8');
      return card(s, 240);
    },

    figC2() {
      let s = '';
      [82, 200, 318].forEach((cx, i) => {
        const hs = [14, 28, 42];
        const lbls = ['2 cm', '4 cm', '6 cm'];
        s += path('M ' + (cx - 24) + ' 32 L ' + (cx - 24) + ' 96 A 24 24 0 0 0 ' + (cx + 24) + ' 96 L ' + (cx + 24) + ' 32', {
          fill: 'none', stroke: '#475569', 'stroke-width': 12
        });
        s += path('M ' + (cx - 24) + ' ' + (96 - hs[i]) + ' L ' + (cx - 24) + ' 96 A 24 24 0 0 0 ' + (cx + 24) + ' 96 L ' + (cx + 24) + ' ' + (96 - hs[i]), {
          fill: 'none', stroke: '#38bdf8', 'stroke-width': 8
        });
        s += same(cx, 148, lbls[i], '#334155', 22);
      });
      s += lab(200, 192, 'Cách đo nào chắc?', 'Which test fits?', '#1d4ed8');
      return card(s, 240);
    },

    figP1() {
      let s = '';
      s += rect(60, 22, 280, 124, { rx: 10, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += path('M 140 42 L 154 106 A 32 32 0 0 0 230 92 L 218 36', { fill: 'none', stroke: '#475569', 'stroke-width': 16 });
      s += line(146, 84, 228, 84, { stroke: '#0284c7', 'stroke-width': 4 });
      s += lab(200, 192, 'Sao hai mực ngang?', 'Why still level?', '#1d4ed8');
      return card(s, 240);
    },

    figP2() {
      let s = '';
      s += drawTrap(96, 26, 0, true, false);
      s += path('M 60 96 L 60 112 A 36 36 0 0 0 132 112 L 132 96 Z', { fill: '#d6b48e', stroke: '#92400e', 'stroke-width': 1.5 });
      s += rect(194, 36, 184, 96, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(286, 82, 'Đổ đầy cát?', 'Fill with sand?', '#334155');
      s += lab(200, 192, 'Kha nhầm ở đâu?', 'Where is error?', '#1d4ed8');
      return card(s, 240);
    },

    figP3() {
      let s = '';
      s += rect(26, 22, 348, 124, { rx: 10, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
      s += line(280, 32, 280, 138, { stroke: '#475569', 'stroke-width': 10 });
      s += line(280, 38, 280, 132, { stroke: '#38bdf8', 'stroke-width': 5 });
      s += drawTrap(152, 40, 26, false, false);
      s += lab(200, 192, 'Nước tầng dưới sao?', 'Lower trap fate?', '#1d4ed8');
      return card(s, 240);
    },

    figP4() {
      let s = '';
      s += rect(8, 26, 118, 108, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(67, 62, 'h =', '#0f172a', 22);
      s += same(67, 106, '3 cm', '#475569', 22);
      s += rect(132, 26, 152, 108, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(208, 62, 'd = 10 000', '#0f172a', 22);
      s += same(208, 106, 'N/m³', '#475569', 22);
      s += rect(290, 26, 102, 108, { rx: 8, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 1.8 });
      s += same(341, 86, '? Pa', '#1d4ed8', 22);
      s += lab(200, 184, 'Chênh bao nhiêu Pa?', 'How many Pa?', '#334155');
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
      s += lab(58, 38, 'Ống', 'Trap', '#0f172a');
      s += lab(176, 38, 'Sâu (cm)', 'Seal (cm)', '#0f172a');
      s += lab(308, 38, 'Thoát (s)', 'Drain (s)', '#0f172a');
      const rows = [
        ['A', '14', '95'],
        ['B', '1', '20'],
        ['C', '6', '35'],
        ['D', '3', '70']
      ];
      rows.forEach((r, i) => {
        const y = 78 + i * 44;
        s += rect(12, y, 376, 38, { rx: 5, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.4, class: 'trap-row' });
        s += same(58, y + 27, r[0], '#0f172a', 22);
        s += same(176, y + 27, r[1], '#334155', 22);
        s += same(308, y + 27, r[2], '#334155', 22);
      });
      s += lab(200, 286, 'Chọn kiểu ống nào?', 'Which trap fits?', '#1d4ed8');
      return card(s, 336);
    },

    figA1() {
      let s = '';
      s += drawTrap(92, 26, 36, true, false);
      s += path('M 92 108 Q 124 88 158 84', { fill: 'none', stroke: '#dc2626', 'stroke-width': 4 });
      s += drawTrap(288, 26, 36, false, false);
      s += lab(200, 192, 'Nghi gì, kiểm sao?', 'How to test?', '#1d4ed8');
      return card(s, 240);
    },

    figA2() {
      let s = '';
      s += rect(26, 22, 152, 94, { rx: 10, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2 });
      s += path('M 78 38 L 78 86 A 24 24 0 0 0 126 86 L 126 38', { fill: 'none', stroke: '#475569', 'stroke-width': 10 });
      s += lab(102, 140, 'Chỗ mát', 'Cool spot', '#0369a1');
      s += rect(222, 22, 152, 94, { rx: 10, fill: '#ffedd5', stroke: '#ea580c', 'stroke-width': 2 });
      s += path('M 274 38 L 274 86 A 24 24 0 0 0 322 86 L 322 38', { fill: 'none', stroke: '#475569', 'stroke-width': 10 });
      s += lab(298, 140, 'Chỗ ấm', 'Warm spot', '#c2410c');
      s += lab(200, 198, 'So sao công bằng?', 'Fair test?', '#1d4ed8');
      return card(s, 246);
    },

    figA3() {
      let s = '';
      s += rect(20, 30, 164, 108, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(102, 82, 'Thông cống', 'Cleaner', '#334155');
      s += rect(216, 30, 164, 108, { rx: 8, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(298, 82, 'Bồn chậm', 'Slow sink', '#334155');
      s += lab(200, 192, 'Con nói gì với em?', 'What to say?', '#1d4ed8');
      return card(s, 240);
    },

    kp1() {
      let s = '';
      s += drawTrap(188, 22, 36, true, true);
      s += lab(200, 186, 'Nước chặn khí hôi', 'Water blocks gas', '#334155');
      return card(s, 232);
    },

    kp2() {
      let s = '';
      s += rect(36, 32, 328, 100, { rx: 10, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 78, 'Nước sâu 5–10 cm', 'Seal 5–10 cm', '#0369a1');
      s += lab(200, 174, 'Theo quy chuẩn IPC', 'IPC standard', '#334155');
      return card(s, 224);
    },

    kp3() {
      let s = '';
      s += same(200, 68, 'p = d × h', '#0f172a', 24);
      s += lab(200, 134, 'Tính độ chênh áp', 'Pressure diff', '#475569');
      return card(s, 184);
    }
  };

  KL.registerLesson({
    id: 'p8-sink-trap',
    version: 1,
    minutes: 30,
    subject: 'physics',
    grade: 8,
    title: q('Ống dưới bồn rửa: sao phải uốn cong giữ nước?', 'The pipe under the sink: why the bend?'),
    summary: q(
      'Bài mở rộng Áp suất chất lỏng và Bình thông nhau: ống để thoát nước, sao khúc cong dưới bồn lại cố giữ nước?',
      'Fluid Pressure & Communicating Vessels extension: drains empty water, so why does the bend keep water inside?'
    ),
    terms: [
      q('áp suất chất lỏng', 'fluid pressure'),
      q('bình thông nhau', 'communicating vessels'),
      q('trọng lượng riêng', 'specific weight'),
      q('sự bay hơi', 'evaporation')
    ],
    steps: {
      hook: {
        scenario: q(
          'Má con thay bồn rửa chén. Chú thợ gắn bên dưới một khúc ống uốn cong chữ U. Chú đổ thử ca nước: bồn rút hết mà đáy khúc cong vẫn đọng lại một ít nước.',
          'Mom replaces the kitchen sink. The plumber fits a U-shaped bend underneath and pours a jug of water: the sink empties, yet some water stays pooled inside the bend.'
        ),
        prompt: q('Ống sinh ra để thoát nước, sao người thợ lại cố tình uốn cong cho đọng nước?', 'A drain pipe is meant to empty water, so why bend it to keep water trapped inside?'),
        figure: { svg: D.hook(), alt: q('Bồn rửa và khúc ống uốn cong chữ U đọng lớp nước ở đáy', 'Sink and U-shaped drain pipe holding a pool of water at the bottom') },
        options: [
          { text: q('Làm nước chảy chậm lại để đỡ ồn khi đổ xuống ống', 'Slow draining water down so the pipe stays quieter') },
          { text: q('Tạo lớp nước chặn không cho khí hôi từ cống đi lên', 'Form a water seal that blocks sewer gas from rising') },
          { text: q('Giữ lại nước sạch dự trữ phòng khi nhà bị cúp nước', 'Store spare clean water in case the tap supply cuts') },
          { text: q('Làm khúc ống nặng hơn để giữ chặt bồn rửa không rung', 'Make the pipe heavier so the sink does not wobble') }
        ],
        answer: 1,
        reveal: q(
          'Ống thoát nối thẳng xuống cống nên khí hôi có thể đi ngược lên nhà. Lớp nước đọng lấp kín đáy khúc cong chữ U, chặn khí hôi lại, còn nước mới xả xuống sẽ đẩy nước cũ đi.',
          'The drain connects straight to the sewer, where bad-smelling gas can rise. Standing water fills the U-bend from wall to wall, blocking that gas while each flush swaps in fresh water.'
        )
      },

      explore: {
        intro: q(
          'Thử đoán trước khi xem kết quả ở hai trò nhỏ dưới đây. Các con số mực nước trong trò 1 là số giả sử để con luyện so sánh.',
          'Predict before checking results in the two mini-games below. Water depths in Game 1 are assumed values for practice.'
        ),
        widget: 'p8-sink-trap/lab',
        tasks: [
          { id: 'p8bc-t1', auto: true, text: q('Trò "Lớp nước còn sâu hơn hay cạn hơn?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "Deeper or shallower water left?": get 4 cases right on the first try.') },
          { id: 'p8bc-t2', auto: true, text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "What does this clue say?": get 4 cases right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao khúc cong chữ U chặn được khí hôi từ cống?', 'Why does the U-bend block sewer gas?'),
            items: [
              { svg: D.ch1a(), alt: q('Ống thoát thẳng làm khí hôi từ cống đi thẳng lên bồn rửa', 'Straight drain pipe letting sewer gas travel straight up to the sink'), text: q('Ống thoát nối xuống cống; nếu gắn ống thẳng tuột thì khí hôi từ cống đi thẳng lên bếp.', 'The drain links to the sewer; a straight pipe lets sewer gas rise into the room.') },
              { svg: D.ch1b(), alt: q('Khúc ống chữ U hoạt động như một bình thông nhau chứa nước đọng', 'U-bend acting like communicating vessels holding standing water'), text: q('Khúc cong chữ U có hai nhánh thông nhau như bình thông nhau, giữ nước lấp kín đáy ống.', 'The U-bend acts like communicating vessels, keeping water pooled across the bottom.') },
              { svg: D.ch1c(), alt: q('Khí hôi từ phía ống tường bị cột nước đọng chặn lại', 'Sewer gas from the wall pipe stopped by the standing water seal'), text: q('Khí muốn qua phải đẩy cả cột nước ấy; theo quy chuẩn quốc tế IPC, lớp nước thường sâu 5–10 cm.', 'Gas must push that whole water column; the international IPC sets the seal at 5–10 cm.') },
              { svg: D.ch1d(), alt: q('Mỗi lần xả nước, dòng nước mới đẩy phần nước cũ đi và thế chỗ', 'Fresh draining water pushing old water out and refilling the U-bend'), text: q('Mỗi lần xả bồn, dòng nước mới đẩy nước cũ xuống cống rồi tự đọng lại thế chỗ.', 'Each time you run water, fresh water pushes the old pool out and replaces it.') }
            ]
          },
          {
            type: 'figure',
            svg: D.realNum(),
            alt: q('Hai số thật theo quy chuẩn quốc tế IPC: lớp nước chặn sâu 5 đến 10 xăng-ti-mét và cột nước 2,5 xăng-ti-mét gây áp suất khoảng 250 pascal', 'Two real numbers from the international IPC: 5 to 10 cm water seal and 2.5 cm water column equals about 250 pascals')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Khúc cong là để giữ rác khỏi xuống cống?” Không: nhiệm vụ chính là giữ lớp nước chặn khí hôi, không phải giỏ lọc rác.', '“Is the bend made to trap trash?” No: its main job is holding a water seal against sewer gas, not acting as a trash basket.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Trong ống còn nước đọng là bị nghẹt?” Không: ống nghẹt thì bồn rút chậm, còn chút nước đọng ở đáy chữ U là cố ý.', '“Does standing water mean a clog?” No: clogs make sinks drain slowly, while water resting in the U-bend is on purpose.')
          },
          {
            type: 'check',
            question: {
              id: 'p8bc-c1',
              type: 'mcq',
              kind: 'explain',
              skill: 'p8-bc-why',
              prompt: q(
                'Giả sử cả nhà về quê hai tháng; lúc về bếp hôi mùi cống dù ống không nứt, không nghẹt; mở vòi một phút rồi đợi thì bớt hẳn; vì sao?',
                'Suppose the family is away two months; on return the kitchen smells of sewer though pipes are intact; running the tap one minute fixes it; why?'
              ),
              figure: { svg: D.figC1(), alt: q('Hai ô chữ: lúc về nhà bếp hôi, sau khi mở vòi thì hết hôi', 'Two boxes: the kitchen smells on return, and the smell is gone after running the tap') },
              options: [
                {
                  text: q('Ống nhựa để lâu không dùng bị hở mối nối rồi nước xả làm nhựa nở kín lại', 'Unused plastic joints loosen over time until running water swells them tight'),
                  correct: false,
                  feedback: q('Đề nói ống không nứt, không hỏng — nước chảy qua có làm nhựa nở bịt mối nối không?', 'The prompt says the pipe is not cracked—does tap water swell plastic joints shut?')
                },
                {
                  text: q('Nước trong khúc cong bay hơi cạn nên khí lên được, mở vòi xả là lấp lại', 'Water in the bend evaporated dry so gas rose, and running the tap refilled it'),
                  correct: true,
                  feedback: q('Hai tháng không xả nước làm lớp nước chặn bay hơi hết; mở vòi một phút tạo lại lớp nước kín.', 'Two dry months let the water seal evaporate; running the tap for one minute restores the barrier.')
                },
                {
                  text: q('Không khí trong phòng đứng yên lâu ngày tự biến thành mùi cống', 'Still room air sitting untouched turns into sewer smell'),
                  correct: false,
                  feedback: q('Nếu chỉ do khí phòng tù đọng thì mở vòi nước chảy xuống ống có hết mùi cống không?', 'If stale room air caused the odor, why would pouring water down the drain fix it?')
                },
                {
                  text: q('Nước đọng trong khúc cong bị ôi thiu sau hai tháng rồi xả nước làm lạnh bớt mùi', 'Standing water went stale after two months and cold tap water chilled the odor'),
                  correct: false,
                  feedback: q('Nước thiu có tự hết thiu khi gặp nước mới không? Con thử nghĩ tới li nước để quên trên bàn hai tháng?', 'Would stale water stop being stale? Think of a glass of water left on a table for two months?')
                }
              ],
              hint: q('Hai tháng vắng nhà, thứ gì trong khúc cong có thể thay đổi? Mở vòi thì đưa thêm vào thứ gì?', 'After two months away, what inside the bend could have changed? What does the tap add?'),
              explain: q(
                'Sau hai tháng không sử dụng, lớp nước đọng trong khúc cong bay hơi cạn khiến khí hôi từ cống đi ngược lên bếp. Mở vòi xả một phút đã lấp đầy lại lớp nước chặn.',
                'Over two unused months, the water seal evaporates away, letting sewer gas enter. Running the tap for one minute refills the U-bend seal.'
              )
            }
          },
          {
            type: 'chain',
            title: q('Tính độ chênh áp suất và chọn kiểu ống trên bảng', 'Computing pressure difference and picking a trap from a table'),
            items: [
              { svg: D.ch2a(), alt: q('Công thức tính áp suất chất lỏng p bằng trọng lượng riêng nhân chiều cao cột nước', 'Formula fluid pressure p equals specific weight times water height'), text: q('Muốn tính độ chênh áp suất theo pascal, đổi chiều cao cột nước từ cm ra m rồi nhân trọng lượng riêng.', 'To find pressure difference in pascals, convert height from cm to m and multiply by specific weight.') },
              { svg: D.ch2b(), alt: q('Hai cột tiêu chí chọn kiểu ống là độ sâu lớp nước chặn và thời gian thoát', 'Two trap-table criteria: seal depth in cm and drain time in seconds'), text: q('Khi chọn kiểu ống từ bảng, cần kiểm đồng thời độ sâu lớp nước chặn và thời gian thoát bồn.', 'When picking a trap from a table, check both water seal depth and sink drain time.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Không tự tháo ống hay thò tay vào ống; không đụng chất thông cống; mùi cống nồng thì mở cửa, không bật lửa, ra ngoài báo người lớn.', 'Never take pipes apart or reach inside; never touch drain cleaners; if sewer smell is strong, open windows, light no flame, go out and tell an adult.')
          },
          {
            type: 'check',
            question: {
              id: 'p8bc-c2',
              type: 'mcq',
              kind: 'real-world',
              skill: 'p8-bc-act',
              prompt: q(
                'Giả sử nhóm con muốn biết lớp nước chặn sâu hơn có chặn khí mạnh hơn không. Cách thử nào chắc chắn nhất?',
                'Suppose your group wants to test if a deeper water seal blocks stronger gas pressure. Which test is most reliable?'
              ),
              figure: { svg: D.figC2(), alt: q('Ba ống chữ U giống nhau chứa nước sâu 2, 4 và 6 xăng-ti-mét', 'Three identical U-tubes holding water 2, 4, and 6 cm deep') },
              options: [
                {
                  text: q('Thổi thật mạnh vào một ống chữ U thấy bọt khí lọt qua là đủ kết luận ngay', 'Blow really hard into one U-tube and seeing bubbles pass is enough to conclude'),
                  correct: false,
                  feedback: q('Chỉ thử một mức nước thì con lấy đâu ra mức nông hơn hay sâu hơn để so sánh?', 'With only one water depth, what shallower or deeper seal can you compare it to?')
                },
                {
                  text: q('Đổ nước sâu vào ống nhựa to, đổ nước cạn vào ống nhựa nhỏ rồi thổi xem ống nào khó hơn', 'Put deep water in a wide tube and shallow water in a narrow tube, then blow to compare'),
                  correct: false,
                  feedback: q('Nếu vừa đổi độ sâu vừa đổi cỡ ống, sao biết kết quả khác là do độ sâu nước?', 'If both water depth and tube size change, how do you know depth caused the difference?')
                },
                {
                  text: q('Đi ngửi thử xem nắp cống ngoài sân nào có mùi hôi hơn rồi đoán độ sâu nước bên dưới', 'Sniff outdoor drain covers to see which smells stronger and guess the water depth below'),
                  correct: false,
                  feedback: q('Ngửi nắp cống ngoài sân không đo được độ sâu nước lẫn áp suất — lại mất vệ sinh nữa chứ?', 'Sniffing street drains measures neither depth nor pressure—and is it safe or fair?')
                },
                {
                  text: q('Ba ống U giống nhau, nước sâu 2, 4, 6\u00A0cm, cùng bơm thổi nhẹ, đo áp kế, lặp 3 lần', 'Three equal U-tubes with 2, 4, 6\u00A0cm water, same pump gently, gauge reading, 3 trials'),
                  correct: true,
                  feedback: q('Chỉ thay đổi độ sâu nước, giữ nguyên cỡ ống và cách bơm, đo bằng áp kế lặp 3 lần cho kết quả tin cậy.', 'Varying only depth with identical tubes, steady pumping, and 3 gauge readings gives a fair test.')
                }
              ],
              hint: q('Muốn kiểm ảnh hưởng của độ sâu nước, những yếu tố nào cần giữ giống hệt và đo bằng gì?', 'To isolate water depth, what must stay identical and what tool measures the pressure?'),
              explain: q(
                'Thí nghiệm công bằng dùng ba ống chữ U giống nhau với nước sâu 2, 4, 6\u00A0cm, cùng một bơm tay thổi từ từ, ghi số chỉ áp kế lúc bọt đầu tiên lọt qua và lặp 3 lần.',
                'A fair test uses three equal U-tubes at 2, 4, and 6\u00A0cm depth, the same hand pump blowing slowly, logging the gauge at the first bubble across 3 trials.'
              )
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p8bc-p1',
            type: 'mcq',
            kind: 'connect',
            skill: 'p8-bc-why',
            prompt: q(
              'Giả sử chú thợ gắn khúc ống chữ U hơi nghiêng sang một bên rồi để yên không xả nước. Mặt nước hai nhánh vẫn ngang bằng nhau; vì sao?',
              'Suppose the plumber mounts the U-bend slightly tilted and leaves it still. Both water surfaces still stay level with each other; why?'
            ),
            figure: { svg: D.figP1(), alt: q('Khúc ống chữ U gắn hơi nghiêng nhưng hai mặt nước vẫn nằm ngang bằng nhau', 'Slightly tilted U-bend with both water levels still horizontal and equal') },
            options: [
              {
                text: q('Hai nhánh thông nhau, áp suất không khí bằng nhau nên mực ngang nhau', 'Both arms connect with equal air pressure on both sides, so levels match'),
                correct: true,
                feedback: q('Đúng theo tính chất bình thông nhau: cùng chất lỏng đứng yên, áp suất khí hai đầu bằng nhau thì hai mặt thoáng ngang nhau.', 'In communicating vessels holding one still liquid under equal air pressure, both free surfaces sit level.')
              },
              {
                text: q('Thành ống nhựa trơn giữ cho nước bám dính đúng hai vạch đối xứng nhau', 'Smooth plastic walls hold the water pinned to two matching marks on each side'),
                correct: false,
                feedback: q('Khi ống đã nghiêng sang một bên, hai vạch trên thành ống còn ngang bằng nhau không?', 'When the pipe tilts, are two marks on the pipe wall still at the same height?')
              },
              {
                text: q('Khối lượng nước ở nhánh thấp luôn tự giảm đi cho tới khi bằng nhánh cao', 'The water mass in the lower arm shrinks until it matches the higher arm'),
                correct: false,
                feedback: q('Nước chảy từ nhánh cao sang nhánh thấp chứ có tự mất khối lượng đi đâu?', 'Water flows between arms to equalize height—does its mass disappear?')
              },
              {
                text: q('Áp suất nước chỉ phụ thuộc hình dáng ống chứ không phụ thuộc độ cao cột nước', 'Fluid pressure depends only on pipe shape rather than liquid column height'),
                correct: false,
                feedback: q('Áp suất chất lỏng phụ thuộc vào độ sâu hay phụ thuộc vào độ nghiêng của ống?', 'Does fluid pressure depend on vertical depth or on pipe tilt?')
              }
            ],
            hint: q('Có gì đang đè lên mỗi mặt nước không? Hai bên đè mạnh như nhau hay khác nhau?', 'Is anything pressing on each water surface? Do both sides press equally or not?'),
            explain: q(
              'Khúc cong chữ U là bình thông nhau chứa cùng chất lỏng đứng yên. Vì áp suất không khí ép lên cả hai mặt thoáng bằng nhau nên hai mực nước luôn nằm ngang bằng nhau dù ống hơi nghiêng.',
              'The U-bend acts as communicating vessels with one still liquid. Because air pressure is equal on both surfaces, both levels stay horizontal even when tilted.'
            )
          },
          {
            id: 'p8bc-p2',
            type: 'mcq',
            kind: 'find-error',
            skill: 'p8-bc-why',
            prompt: q(
              'Bạn Kha nói: "Vậy đổ đầy cát vào khúc cong cho chắc, khỏi lo nước bị cạn." Kha nhầm ở điểm nào?',
              'Kha says: "Then pack the bend full of sand instead, so you never worry about water drying out." Where is Kha wrong?'
            ),
            figure: { svg: D.figP2(), alt: q('Khúc ống chữ U đổ đầy cát bên cạnh câu nói của bạn Kha', 'U-bend packed with sand next to Kha suggestion') },
            options: [
              {
                text: q('Cát sẽ tan hết vào nước rửa chén ngay lần xả đầu tiên nên mất tác dụng', 'Sand dissolves completely into dishwater on the first rinse so it vanishes'),
                correct: false,
                feedback: q('Cát có tan trong nước rửa chén không?', 'Does sand dissolve in water?')
              },
              {
                text: q('Cát nhẹ hơn nước nên sẽ nổi lên mặt bồn rửa mỗi khi ta mở vòi xả', 'Sand is lighter than water so it floats up into the sink whenever you flush'),
                correct: false,
                feedback: q('Thả cát vào ca nước thì cát chìm xuống đáy hay nổi lên mặt thoáng?', 'When you drop sand in water, does it sink or float?')
              },
              {
                text: q('Cát chặn nước thoát đi còn khí hôi vẫn lọt qua khe giữa các hạt cát', 'Sand blocks draining water while sewer gas still slips between grains'),
                correct: true,
                feedback: q('Cát làm nghẹt đường thoát nước nhưng giữa các hạt cát vẫn đầy khe hở cho khí đi qua.', 'Sand clogs the drain while leaving tiny gaps between grains that gas easily passes through.')
              },
              {
                text: q('Cát nặng làm nhựa ống nóng chảy nên không thể đặt dưới bồn rửa được', 'Heavy sand melts the plastic pipe wall so it cannot sit under a sink'),
                correct: false,
                feedback: q('Cát ở nhiệt độ phòng có làm chảy ống nhựa được không?', 'Can room-temperature sand melt a plastic pipe?')
              }
            ],
            hint: q('Con nghĩ tới đống cát xây nhà: nước đổ vô chảy ra sao, giữa các hạt có trống không?', 'Think of a builder sand pile: how does water run through it, and are there spaces between grains?'),
            explain: q(
              'Đổ cát vào khúc cong sẽ làm tắc nghẽn dòng nước thoát từ bồn rửa, đồng thời các khe hở nhỏ giữa hạt cát vẫn không thể bịt kín được khí hôi từ cống.',
              'Sand clogs the drain so sink water cannot flow out, yet tiny gaps between sand grains still let sewer gas pass through.'
            )
          },
          {
            id: 'p8bc-p3',
            type: 'mcq',
            kind: 'what-if',
            skill: 'p8-bc-why',
            prompt: q(
              'Giả sử nhà cao tầng không có ống thông hơi lên mái; tầng trên xả cả thùng nước xuống ống chung. Lớp nước trong khúc cong tầng dưới dễ ra sao, vì sao?',
              'Suppose a tall building lacks a roof vent pipe; the upper floor dumps a full bucket down the shared stack. What likely happens to the lower trap, and why?'
            ),
            figure: { svg: D.figP3(), alt: q('Ống thoát chung có nước ào từ tầng trên xuống nối ngang với khúc cong tầng dưới', 'Shared vertical drain with rushing water from above linked to a lower-floor U-bend') },
            options: [
              {
                text: q('Nước tầng dưới dâng ngược lên bồn vì khí trong nhà nén quá yếu', 'Lower trap water rises into the sink because room air pushes weakly'),
                correct: false,
                feedback: q('Khối nước lớn đang chạy xuống dưới; nó đẩy khí vô phòng hay kéo khí đi theo?', 'A big slug of water is running downward; does it push air into the room or drag air along?')
              },
              {
                text: q('Lớp nước tầng dưới giữ nguyên mực vì khúc ống cong tách biệt hoàn toàn với ống chung', 'Lower trap water stays unchanged because the U-bend is totally sealed from the stack'),
                correct: false,
                feedback: q('Nhánh ngang của khúc cong nối trực tiếp vào đâu?', 'What does the horizontal outlet of the U-bend connect directly into?')
              },
              {
                text: q('Nước trong khúc cong tầng dưới đóng bọt trắng rồi đặc quánh lại không chảy được', 'Lower trap water turns thick with white foam and stops flowing altogether'),
                correct: false,
                feedback: q('Áp suất trong ống chung đổi khi nước ào xuống có làm nước biến thành chất đặc không?', 'Does a pressure drop in the drain stack turn water into thick foam?')
              },
              {
                text: q('Nước ào xuống làm áp suất ống giảm, khí trong nhà ép nước khúc cong bị hút đi', 'Rushing water drops pipe pressure, so room air pushes the trap water out'),
                correct: true,
                feedback: q('Không có ống thông hơi bù khí, áp suất phía ống chung giảm nên không khí trong nhà đẩy mất nước chặn.', 'Without a vent pipe to equalize air, lower stack pressure lets room air push the water seal out.')
              }
            ],
            hint: q('Con nhớ lúc hút nước bằng ống hút: bên nào ép mạnh hơn thì nước chạy về phía nào?', 'Think of sipping through a straw: when one side presses harder, which way does the water go?'),
            explain: q(
              'Nước từ tầng trên ào xuống làm áp suất không khí trong ống chung giảm mạnh. Khi không có ống thông hơi bổ sung khí, áp suất không khí trong nhà lớn hơn sẽ ép đẩy lớp nước trong khúc cong tầng dưới bị hút đi.',
              'Rushing water drops air pressure inside the unvented shared stack. Higher room air pressure then pushes the lower U-bend water out into the drain.'
            )
          },
          {
            id: 'p8bc-p4',
            type: 'numeric',
            kind: 'compute',
            skill: 'p8-bc-act',
            prompt: q(
              'Giả sử gió làm khí cống ép mạnh hơn khí nhà; mực nước nhánh phía bồn cao hơn nhánh kia 3\u00A0cm. Trọng lượng riêng nước là 10\u00A0000\u00A0N/m³. Khí cống ép mạnh hơn bao nhiêu pascal?',
              'Suppose wind makes sewer gas push harder than room air; the sink-side water sits 3\u00A0cm higher than the other arm. Water specific weight is 10\u00A0000\u00A0N/m³. How many pascals higher is sewer pressure?'
            ),
            figure: { svg: D.figP4(), alt: q('Sơ đồ tính độ chênh áp suất từ độ chênh mực nước 3 cm và trọng lượng riêng nước 10 000 N/m3', 'Diagram for finding pressure difference from 3 cm height difference and 10,000 N/m3 specific weight') },
            answer: 300,
            tolerance: 0,
            unit: q('Pa', 'Pa'),
            commonErrors: [
              { value: 30000, feedback: q('Trọng lượng riêng tính theo m³ còn độ cao đang là cm — con đã đổi 3\u00A0cm ra mét chưa?', 'Specific weight uses m³ while height is in cm—did you convert 3\u00A0cm to meters?') },
              { value: 3000, feedback: q('1\u00A0m bằng 100\u00A0cm; vậy 3\u00A0cm là 0,3\u00A0m hay 0,03\u00A0m?', '1\u00A0m equals 100\u00A0cm; is 3\u00A0cm equal to 0.3\u00A0m or 0.03\u00A0m?') },
              { value: 30, feedback: q('Con đổi xăng-ti-mét ra mét bằng cách chia cho mấy?', 'What did you divide by to turn centimeters into meters?') }
            ],
            hint: q('Độ cao và trọng lượng riêng đang dùng đơn vị dài nào? Hai số ấy đã khớp chưa?', 'Which length unit does each number use? Do the height and the specific weight match yet?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: đơn vị đã khớp chưa, và cột nước càng cao thì áp suất tính bằng phép gì?', 'Not yet. Ask: do the units match, and which operation links water height to pressure?'),
            explain: q(
              'Đổi 3\u00A0cm = 0,03\u00A0m. Độ chênh áp suất là p = d × h = 10\u00A0000 × 0,03 = 300\u00A0Pa.',
              'Convert 3\u00A0cm = 0.03\u00A0m. Pressure difference p = d × h = 10\u00A0000 × 0.03 = 300\u00A0Pa.'
            )
          },
          {
            id: 'p8bc-p5',
            type: 'order',
            kind: 'explain',
            skill: 'p8-bc-act',
            prompt: q(
              'Sắp đúng thứ tự 5 chặng của một lần xả nước ở bồn rửa chén.',
              'Arrange the 5 stages of a single kitchen sink drain cycle in order.'
            ),
            figure: { svg: D.figP5(), alt: q('Năm ô số trống từ 1 tới 5 để sắp năm chặng xả bồn rửa', 'Five blank numbered boxes 1 to 5 for ordering sink drain stages') },
            items: [
              { text: q('Rút nút chặn, nước trong bồn đổ xuống ống', 'Pull the plug so sink water pours down the pipe') },
              { text: q('Dòng nước đẩy phần nước cũ trong khúc cong đi', 'Incoming flow pushes old water out of the U-bend') },
              { text: q('Nước chảy ngang vào đường ống trong tường', 'Water flows sideways into the wall drain pipe') },
              { text: q('Bồn cạn, dòng chảy trong ống yếu dần', 'The sink empties and flow through the pipe slows down') },
              { text: q('Một ít nước dừng lại lấp đáy khúc cong', 'A small pool stops and fills the bottom of the bend') }
            ],
            hint: q('Con thử đi theo dòng nước: chuyện này xảy ra rồi thì chuyện nào mới xảy ra được?', 'Follow the water: once this has happened, what can happen next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Khi rút nút chặn, nước đổ xuống đẩy phần nước cũ qua khúc cong rồi chảy ngang vào ống tường; khi bồn cạn dòng yếu dần và một ít nước dừng lại lấp đáy chữ U.',
              'Pulling the plug sends water down to push old water through the bend into the wall pipe; as the sink empties, flow slows and fresh water settles in the bend.'
            )
          },
          {
            id: 'p8bc-p6',
            type: 'mcq',
            kind: 'real-world',
            skill: 'p8-bc-act',
            prompt: q(
              'Giả sử bảng nêu 4 kiểu ống: lớp nước chặn sâu 1 tới 14\u00A0cm, thoát hết một bồn 20 tới 95 giây. Bếp cần sâu 5 tới 10\u00A0cm và thoát không quá 40 giây; chọn kiểu nào?',
              'Suppose the table lists 4 traps: seal depth 1 to 14\u00A0cm, drain time 20 to 95 seconds. The kitchen needs 5 to 10\u00A0cm depth and at most 40 seconds; which fits?'
            ),
            figure: { svg: D.figP6(), alt: q('Bảng bốn kiểu ống A, B, C, D với độ sâu lớp nước chặn và thời gian thoát một bồn', 'Table of four trap types A, B, C, D showing water seal depth and drain time') },
            options: [
              {
                text: q('Kiểu A vì lớp nước 14\u00A0cm sâu nhất', 'Type A because 14\u00A0cm is deepest'),
                correct: false,
                feedback: q('Kiểu A thoát mất 95 giây và sâu 14\u00A0cm — có nằm trong khoảng 5 tới 10\u00A0cm và không quá 40 giây không?', 'Type A takes 95 seconds and is 14\u00A0cm deep—does it fit 5 to 10\u00A0cm and at most 40 seconds?')
              },
              {
                text: q('Kiểu B vì thoát hết chỉ 20 giây, nhanh nhất bảng', 'Type B because 20 seconds is the fastest drain time'),
                correct: false,
                feedback: q('Kiểu B chỉ có lớp nước sâu 1\u00A0cm — có đạt mức 5 tới 10\u00A0cm không?', 'Type B has only a 1\u00A0cm seal—does that meet the 5 to 10\u00A0cm range?')
              },
              {
                text: q('Kiểu C vì nước sâu 6\u00A0cm và thoát hết 35 giây', 'Type C because it has a 6\u00A0cm seal and drains in 35 seconds'),
                correct: true,
                feedback: q('6\u00A0cm nằm gọn trong khoảng 5 tới 10\u00A0cm và 35 giây không vượt quá mức 40 giây.', '6\u00A0cm sits neatly in the 5 to 10\u00A0cm range and 35 seconds stays under the 40-second cap.')
              },
              {
                text: q('Kiểu D vì cả độ sâu lẫn thời gian đều ở mức giữa', 'Type D because both its depth and time sit in the middle'),
                correct: false,
                feedback: q('Con so từng số của kiểu D với hai yêu cầu: số nào đạt?', 'Compare each number of trap D with the two needs: which one passes?')
              }
            ],
            hint: q('Bếp có mấy yêu cầu? Kiểu nào qua được hết các yêu cầu đó?', 'How many needs does the kitchen have? Which trap passes them all?'),
            explain: q(
              'Kiểu B (1\u00A0cm) và D (3\u00A0cm) quá cạn, còn kiểu A (14\u00A0cm, 95 giây) vừa quá sâu vừa thoát chậm. Chỉ kiểu C (6\u00A0cm, 35 giây) đạt đủ cả hai tiêu chí.',
              'Types B (1\u00A0cm) and D (3\u00A0cm) are too shallow, while Type A (14\u00A0cm, 95 s) is too deep and slow. Only Type C (6\u00A0cm, 35 s) meets both rules.'
            )
          }
        ]
      },

      apply: {
        intro: q(
          'Đem điều vừa học soi sang chuyện kiểm tra bồn rửa và thí nghiệm ở nhà. Các tình huống dưới đây đều là giả sử để con luyện suy luận.',
          'Bring what you learned to household sinks and fair tests. The scenarios below are assumed cases for practice.'
        ),
        questions: [
          {
            id: 'p8bc-a1',
            type: 'mcq',
            kind: 'real-world',
            skill: 'p8-bc-why',
            prompt: q(
              'Giả sử hai bồn rửa cùng nhà, cùng dùng mỗi ngày; bồn trái hôi, bồn phải không; dưới bồn trái có sợi giẻ lau vắt từ khúc cong qua ống ngang. Nghi gì và kiểm sao?',
              'Suppose two sinks in one house are used daily; the left smells, the right does not; a rag strip drapes from the left bend into the horizontal pipe. Suspect and test?'
            ),
            figure: { svg: D.figA1(), alt: q('Hai khúc ống chữ U: bên trái có sợi giẻ vắt từ khúc cong qua ống ngang, bên phải không có', 'Two U-bends: the left has a rag draped from the bend into the side pipe, the right has none') },
            options: [
              {
                text: q('Nghi giẻ thấm kéo cạn nước; người lớn lấy giẻ ra, xả đầy hai bồn, sau 1 ngày đo mực nước', 'Suspect rag wicks water out; adults remove rag, fill both traps, measure levels after 1 day'),
                correct: true,
                feedback: q('Lấy sợi giẻ ra rồi xả đầy và đo đối chứng mực nước hai bồn sau 1 ngày sẽ kiểm rõ nguyên nhân mất nước.', 'Removing the rag, refilling both traps equally, and comparing depths after 1 day tests wicking cleanly.')
              },
              {
                text: q('Nghi giẻ tự bốc mùi; đổ nước hoa xuống bồn trái rồi 10 phút sau ngửi thử', 'Suspect rag itself smells; pour perfume down the left sink and sniff 10 minutes later'),
                correct: false,
                feedback: q('Hết mùi vì nước hoa thơm thì con có biết thêm gì về khúc cong không?', 'If perfume hides the smell, what have you learned about the bend?')
              },
              {
                text: q('Nghi ống bồn trái ngắn hơn bồn phải; đóng vòi cả hai bồn suốt 1 tuần không dùng rồi xem bồn nào hôi hơn', 'Suspect the left pipe is shorter; shut both sinks for 1 full week and check which smells worse'),
                correct: false,
                feedback: q('Hai bồn cùng bị bỏ không; vậy cách này có thử tới chỗ khác nhau giữa hai bồn không?', 'Both sinks sit unused; so does this test the thing that differs between them?')
              },
              {
                text: q('Nghi nước máy bên bồn trái kém sạch hơn; lấy hai li nước ở hai vòi soi trước đèn xem bên nào đục hơn', 'Suspect left tap water is dirtier; hold two cups from both taps to the light to check cloudiness'),
                correct: false,
                feedback: q('Nước máy hai bồn từ đâu tới? Vậy hai bồn khác nhau ở thứ gì con thấy được?', 'Where does the tap water of both sinks come from? So what visible thing differs?')
              }
            ],
            hint: q('Con thử nhúng một đầu khăn vô li nước, đầu kia thả ra ngoài: lát sau thấy gì?', 'Dip one end of a towel in a glass and hang the other end outside: what do you see later?'),
            explain: q(
              'Sợi giẻ lau thấm nước và kéo dần lớp nước chặn qua ống ngang làm khúc cong cạn đi. Để kiểm tra, người lớn lấy sợi giẻ ra, xả đầy nước như nhau ở hai bồn rồi sau 1 ngày đo lại mực nước cả hai.',
              'The rag wicks water over into the horizontal pipe, draining the seal. Adults can remove the rag, refill both traps equally, and compare water depths after 1 day.'
            )
          },
          {
            id: 'p8bc-a2',
            type: 'mcq',
            kind: 'real-world',
            skill: 'p8-bc-act',
            prompt: q(
              'Giả sử nhóm con muốn biết trời nóng hay trời mát làm nước trong ống chữ U cạn nhanh hơn. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether warm or cool air dries water in a U-tube faster. Which test is fairest?'
            ),
            figure: { svg: D.figA2(), alt: q('Hai ống chữ U đặt ở chỗ mát và chỗ ấm hơn', 'Two U-tubes placed in a cool spot and a warmer spot') },
            options: [
              {
                text: q('Đổ 50\u00A0ml vào ống lớn đặt chỗ ấm, đổ 20\u00A0ml vào ống nhỏ đặt chỗ mát rồi xem ống nào cạn trước', 'Pour 50\u00A0ml in a wide warm tube and 20\u00A0ml in a narrow cool tube, then see which dries first'),
                correct: false,
                feedback: q('Vừa đổi cỡ ống vừa đổi lượng nước ban đầu thì sao biết chênh lệch là do nhiệt độ?', 'If tube size and starting volume both differ, how do you tell temperature caused the difference?')
              },
              {
                text: q('Hai ống giống nhau, cùng 50\u00A0ml nước, đặt mát và ấm, cùng gió, đo hằng ngày 1 tuần, lặp 3 lần', 'Two equal tubes, 50\u00A0ml each, cool vs warm, equal airflow, measure daily for 1 week, 3 trials'),
                correct: true,
                feedback: q('Giữ nguyên cỡ ống, lượng nước 50\u00A0ml và gió, chỉ đổi nhiệt độ rồi đo đều và lặp 3 lần cho kết quả chắc chắn.', 'Matching tube size, 50\u00A0ml volume, and airflow while varying only temperature across 3 trials gives fair data.')
              },
              {
                text: q('Đặt một ống ở chỗ ấm trước quạt máy đang thổi mạnh, ống kia trong tủ kín rồi đo sau 1 ngày', 'Put the warm tube right in front of a strong fan and the cool tube in a closed cabinet for 1 day'),
                correct: false,
                feedback: q('Quạt thổi mạnh làm bay hơi nhanh hơn nhiều — thế có còn chỉ so trời nóng với trời mát không?', 'A strong fan speeds up evaporation too—are you still comparing temperature alone?')
              },
              {
                text: q('Chỉ đặt một ống 50\u00A0ml ở chỗ ấm suốt 1 tuần, thấy nước tụt xuống thì kết luận trời ấm làm cạn nhanh hơn', 'Leave just one 50\u00A0ml tube in a warm spot for 1 week; seeing it drop proves warm air dries faster'),
                correct: false,
                feedback: q('Không có ống đặt ở chỗ mát để đối chiếu thì sao biết chỗ ấm cạn nhanh hơn hay chậm hơn?', 'Without a cool-spot tube to compare against, how do you know warm air was faster?')
              }
            ],
            hint: q('Chỉ nên thay đổi yếu tố nào giữa hai ống, và phải giữ gió cùng lượng nước ra sao?', 'Which single factor should vary between tubes, and how should airflow and starting water be kept?'),
            explain: q(
              'Muốn so công bằng, dùng hai ống nhựa trong giống nhau chứa cùng 50\u00A0ml nước, đặt một chỗ mát và một chỗ ấm hơn với điều kiện gió như nhau, đo mực nước mỗi ngày suốt 1 tuần và lặp 3 lần.',
              'For a fair test, use two identical clear tubes with 50\u00A0ml water each in cool vs warm spots with equal airflow, measure daily for 1 week, and repeat 3 times.'
            )
          },
          {
            id: 'p8bc-a3',
            type: 'open',
            kind: 'explain',
            skill: 'p8-bc-act',
            prompt: q(
              'Em nhỏ thấy bồn rửa rút nước chậm, đòi lấy gói bột thông cống dưới tủ đổ vào cho lẹ. Con nói gì với em?',
              'Your younger sibling sees the sink draining slowly and wants to pour drain-cleaner powder from under the cabinet. What do you say?'
            ),
            figure: { svg: D.figA3(), alt: q('Gói bột thông cống bên cạnh bồn rửa rút nước chậm và câu hỏi cần nói gì với em', 'Drain-cleaner packet next to a slow-draining sink asking what to tell a younger sibling') },
            points: [
              q('Ngăn ngay: bột thông cống là hoá chất mạnh, gây phỏng da và hư mắt.', 'Stop them: drain cleaner is harsh and burns skin and eyes.'),
              q('Kêu em để yên gói bột, không tự mở ống, gọi người lớn xử lí.', 'Tell them to leave the pack alone, not touch pipes, and call an adult.'),
              q('Người lớn chưa đổ hoá chất thì có thể mang găng, kính, hứng chậu, vặn nút lấy rác.', 'If no chemical was poured, an adult in gloves and goggles can open the bottom cap.')
            ],
            model: q(
              'Đừng đụng vào gói bột đó em ơi! Bột thông cống làm phỏng da và hư mắt nguy hiểm lắm. Mình để yên dưới tủ rồi gọi ba mẹ ra xử lí. Ống chưa bị đổ hoá chất thì người lớn mang găng, đeo kính, hứng chậu rồi vặn nút lấy rác; lỡ đổ rồi thì đừng mở, gọi thợ.',
              'Do not touch that powder! Drain cleaner can burn skin and harm your eyes badly. Leave it under the cabinet and call an adult. If no chemical was poured, they can use gloves, goggles and a bucket and open the bend cap; if some was, keep it shut and call a plumber.'
            ),
            explain: q(
              'Câu trả lời tốt nêu đủ ba ý: ngăn em vì bột thông cống gây phỏng da, hư mắt; để yên và gọi người lớn; người lớn chỉ mở nút đáy khi ống chưa bị đổ hoá chất, có găng, kính và chậu hứng.',
              'A strong reply covers three points: stop your sibling because drain cleaner burns skin and eyes; leave it alone and call an adult; adults open the bend cap only if no chemical was poured, with gloves, goggles and a bucket.'
            ),
            hint: q('Bột thông cống nguy hiểm cho da và mắt ra sao, và người lớn có cách nào an toàn hơn để lấy rác?', 'How does drain cleaner harm skin and eyes, and what safer way can adults clear debris from the bend?')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: lấy một ống nhựa trong mềm dài khoảng 40\u00A0cm, nhờ người lớn giữ uốn thành chữ U rồi đổ nước màu vào ngập đáy. Đánh dấu hai mực nước, thổi thật nhẹ vào một đầu (không hút) xem hai mực nước đổi ra sao; viết 2 câu nối điều đó với khúc cong dưới bồn rửa.',
          'At-home mission: take a 40\u00A0cm clear flexible tube, ask an adult to hold it in a U shape, and pour tinted water into the bottom. Mark both levels, blow very gently into one end (never suck) to see how both levels shift, and write 2 sentences linking this to the sink bend.'
        )
      },

      review: {
        cards: [
          { id: 'p8bc-r1', front: q('Khúc ống uốn cong chữ U dưới bồn rửa có nhiệm vụ chính là gì?', 'What is the main job of the U-bend under a sink?'), back: q('Giữ lại một lớp nước đọng lấp kín đáy ống để chặn khí hôi từ cống đi ngược lên nhà.', 'To hold a standing water pool across the bottom that blocks sewer gas from rising indoors.') },
          { id: 'p8bc-r2', front: q('Theo quy chuẩn quốc tế IPC, lớp nước chặn thường sâu cỡ nào?', 'In the international IPC, how deep is the water seal usually?'), back: q('Khoảng 5–10 cm; cột nước cao 2,5 cm tạo áp suất khoảng 250 Pa.', 'About 5–10 cm; a 2.5 cm water column creates about 250 Pa of pressure.') },
          { id: 'p8bc-r3', front: q('Vì sao bồn rửa để lâu không dùng lại bốc mùi cống?', 'Why can an unused sink start smelling of sewer gas?'), back: q('Vì lớp nước chặn trong khúc cong bay hơi cạn dần, làm mất vách ngăn khí; mở vòi xả sẽ lấp lại.', 'Because the water seal evaporates away, removing the barrier; running the tap refills it.') },
          { id: 'p8bc-r4', front: q('Tính độ chênh áp suất từ độ chênh mực nước hai nhánh theo công thức nào?', 'Which formula gives pressure difference from the height difference between arms?'), back: q('Đổi độ chênh mực nước h từ cm sang m rồi tính p = d × h (với d của nước là 10 000 N/m³).', 'Convert height difference h from cm to m, then compute p = d × h (water d = 10 000 N/m³).') },
          { id: 'p8bc-r5', front: q('Lưu ý an toàn khi bồn rửa chậm hoặc có mùi cống nồng?', 'Safety rules when a sink drains slowly or smells strongly?'), back: q('Không tự tháo ống, không đụng bột hay nước thông cống; mùi nồng thì mở cửa, không bật lửa, ra ngoài báo người lớn.', 'Never take pipes apart or touch drain cleaners; if the smell is strong, open windows, light no flame, go out and tell an adult.') }
        ]
      },

      summary: {
        figure: { svg: D.summary(), alt: q('Sơ đồ tóm tắt: khúc ống chữ U giữ lớp nước 5 đến 10 xăng-ti-mét và công thức p bằng d nhân h', 'Summary diagram: U-bend holding 5 to 10 cm water seal and formula p equals d times h') },
        keyPoints: [
          { svg: D.kp1(), alt: q('Lớp nước đọng trong khúc ống chữ U chặn khí hôi từ cống', 'Standing water in the U-bend blocking sewer gas'), text: q('Nước đọng lấp đáy khúc chữ U chặn khí hôi từ cống.', 'Standing water in the U-bend blocks sewer gas from rising.') },
          { svg: D.kp2(), alt: q('Lớp nước chặn sâu 5 đến 10 xăng-ti-mét theo quy chuẩn quốc tế IPC', 'Water seal 5 to 10 cm deep per the international IPC'), text: q('Quy chuẩn quốc tế IPC nêu lớp nước chặn sâu 5–10 cm.', 'The international IPC specifies a 5–10 cm water seal.') },
          { svg: D.kp3(), alt: q('Công thức áp suất chất lỏng p bằng trọng lượng riêng nhân chiều cao', 'Fluid pressure formula p equals specific weight times height'), text: q('Đổi cm sang m rồi tính p = d × h.', 'Convert cm to m and compute p = d × h.') },
          { svg: D.ch1d(), alt: q('Mỗi lần xả bồn nước mới đẩy nước cũ đi và thế chỗ', 'Fresh draining water replacing old water in the U-bend'), text: q('Xả nước sẽ thay nước cũ; gặp sự cố báo người lớn.', 'Each flush swaps in fresh water; alert an adult for drain issues.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Ôn lại áp suất chất lỏng, công thức p = d × h và bình thông nhau.', 'Review fluid pressure, p = d × h, and communicating vessels.') },
          { lesson: 'p8-pressure', note: q('Ôn lại khái niệm áp suất và đơn vị pascal.', 'Review pressure and the pascal unit.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'GÓC NHÌN', verified: '2027-01-01', title: q('Vì sao ống dưới bồn rửa phải uốn cong?', 'Why the pipe under a sink bends (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=paUFf3xK3ZQ' },
      { kind: 'video', lang: 'en', source: 'Wonder in the Walls', verified: '2027-01-01', title: q('Lớp nước chặn dưới bồn rửa (tiếng Anh)', 'The water seal hiding under your sink'), url: 'https://www.youtube.com/watch?v=O4j6pc_42ls' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
