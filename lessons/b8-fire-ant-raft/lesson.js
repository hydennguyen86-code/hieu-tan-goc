/*
 * b8-fire-ant-raft — Kiến lửa kết bè: nước lũ lên, sao cả đàn không chìm?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Mlot, Tovey, Hu, PNAS 2011, https://www.pnas.org/doi/10.1073/pnas.1016658108 [trích]: kiến móc đầu chân vào nhau thành tấm không thấm nước; mất lớp khí thì khối lượng riêng khoảng 1,1 g/mL, có túi khí trong bè thì còn khoảng 0,2 g/mL; nước xà bông làm mất lớp khí; bè dựng trong khoảng 100 giây; 3 000 con nở thành bè bán kính 3,6 cm.
 * - KQED Deep Look, https://www.youtube.com/watch?v=cfKr6rnpakE [đọc lời thoại, tiếng Anh]: kiến thợ đưa ấu trùng ra khỏi ổ, lông của ấu trùng giữ bọt khí; bè nổi được gần hai tuần; con ở lớp dưới rồi sẽ tới lượt lên trên; lúc ở bè kiến chích mạnh hơn.
 * - Quy Luật Tự Nhiên, https://www.youtube.com/watch?v=teIMQx-MoFc [đọc lời thoại, tiếng Việt]: kiến lửa vùng ngập ở Nam Mỹ kết bè khi lũ lên; vỏ có lông kị nước; các con thay nhau lên xuống.
 * Các số đo thật là của loài kiến lửa đỏ Solenopsis invicta được nghiên cứu ở Mỹ; các con số trong trò chơi và đề bài là số giả sử để luyện tập.
 */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc, card } = KL.svg;
  const attrs = (o) => o ? Object.keys(o).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, h, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const ellipse = (cx, cy, rx, ry, o) => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });
  const q = (vi, en) => ({ vi, en });

  function drawAnt(cx, cy, scale) {
    const s = scale || 1;
    let out = '';
    out += ellipse(cx - 8 * s, cy, 4 * s, 3 * s, { fill: '#9a3412' });
    out += ellipse(cx, cy, 3.5 * s, 2.5 * s, { fill: '#b45309' });
    out += ellipse(cx + 8 * s, cy, 5 * s, 3.5 * s, { fill: '#9a3412' });
    out += line(cx - 3 * s, cy - 2 * s, cx - 7 * s, cy - 7 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    out += line(cx, cy - 2 * s, cx, cy - 8 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    out += line(cx + 3 * s, cy - 2 * s, cx + 7 * s, cy - 7 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    out += line(cx - 3 * s, cy + 2 * s, cx - 7 * s, cy + 7 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    out += line(cx, cy + 2 * s, cx, cy + 8 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    out += line(cx + 3 * s, cy + 2 * s, cx + 7 * s, cy + 7 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    return out;
  }

  const D = {
    hook() {
      let s = '';
      s += rect(20, 20, 360, 128, { rx: 12, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += path('M 42 74 Q 90 92 146 74 L 136 86 Q 90 100 50 86 Z', { fill: '#92400e', stroke: '#78350f', 'stroke-width': 1.6 });
      s += ellipse(258, 92, 66, 24, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.8 });
      s += drawAnt(236, 88, 0.85);
      s += drawAnt(262, 92, 0.85);
      s += drawAnt(286, 88, 0.85);
      s += same(258, 58, '?', '#dc2626', 28);
      s += lab(200, 192, 'Sao cả đàn nổi?', 'Why stay afloat?', '#334155');
      return card(s, 240);
    },

    ch1a() {
      let s = '';
      s += rect(80, 24, 240, 120, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += ellipse(200, 84, 48, 26, { fill: '#e0f2fe', stroke: '#38bdf8', 'stroke-width': 2 });
      s += drawAnt(200, 84, 1.4);
      s += circle(168, 72, 4.5, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.4 });
      s += circle(232, 96, 4.5, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.4 });
      s += lab(200, 192, 'Vỏ giữ lớp khí', 'Body traps air', '#334155');
      return card(s, 240);
    },

    ch1b() {
      let s = '';
      s += rect(60, 24, 280, 120, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += ellipse(200, 84, 88, 26, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.8 });
      s += drawAnt(146, 84, 0.9);
      s += drawAnt(200, 84, 0.9);
      s += drawAnt(254, 84, 0.9);
      s += lab(200, 192, 'Móc chân thành tấm', 'Legs lock a mat', '#334155');
      return card(s, 240);
    },

    ch1c() {
      let s = '';
      s += rect(60, 24, 280, 120, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += rect(108, 66, 184, 34, { rx: 12, fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.8 });
      s += circle(146, 84, 6, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.6 });
      s += circle(200, 84, 6, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.6 });
      s += circle(254, 84, 6, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.6 });
      s += lab(200, 192, 'Túi khí nâng bè', 'Air pockets float', '#334155');
      return card(s, 240);
    },

    ch1d() {
      let s = '';
      s += rect(60, 24, 280, 120, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += ellipse(200, 86, 82, 34, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.8 });
      s += ellipse(200, 86, 18, 10, { fill: '#f59e0b', stroke: '#78350f', 'stroke-width': 1.6 });
      s += ellipse(160, 84, 9, 5, { fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.4 });
      s += ellipse(240, 84, 9, 5, { fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.4 });
      s += lab(200, 192, 'Chở chúa và trứng', 'Carries queen, brood', '#334155');
      return card(s, 240);
    },

    realNum() {
      let s = '';
      s += lab(200, 30, 'Hai con số thật', 'Two real numbers', '#0f172a');
      s += rect(16, 62, 368, 58, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 86, 'Kết bè ~100 giây', 'Raft in ~100 s', '#92400e');
      s += rect(16, 132, 368, 58, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 154, 'Bè ~0,2 g/cm³', 'Raft ~0.2 g/cm³', '#0369a1');
      return card(s, 208);
    },

    ch2a() {
      let s = '';
      s += rect(28, 22, 344, 128, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(200, 62, 'V = m : D', '#0f172a', 24);
      s += lab(200, 102, 'Đổi mg ra g trước', 'Convert mg to g', '#1d4ed8');
      s += lab(200, 188, 'Tìm thể tích bè', 'Find raft volume', '#334155');
      return card(s, 236);
    },

    ch2b() {
      let s = '';
      s += rect(16, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(103, 82, 'Độ cao (cm)', 'Height (cm)', '#0f172a');
      s += rect(210, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(297, 82, 'Đất trống', 'Open soil', '#0f172a');
      s += lab(200, 186, 'Xét đủ hai cột', 'Check both rules', '#334155');
      return card(s, 236);
    },

    summary() {
      let s = '';
      s += rect(8, 26, 86, 110, { rx: 8, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += ellipse(51, 82, 28, 13, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.5 });
      s += circle(40, 72, 4, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.2 });
      s += rect(100, 26, 138, 110, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(169, 82, '100 giây', '100 sec', '#92400e');
      s += rect(244, 26, 148, 110, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(318, 82, '0,2 g/cm³', '0.2 g/cm³', '#0369a1');
      s += lab(200, 186, 'Túi khí nâng bè', 'Air lifts raft', '#334155');
      return card(s, 236);
    },

    figC1() {
      let s = '';
      s += rect(24, 22, 156, 94, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += ellipse(102, 68, 44, 16, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.6 });
      s += lab(102, 140, 'Nước sạch', 'Clean', '#0f172a');
      s += rect(220, 22, 156, 94, { rx: 10, fill: '#e0f2fe', stroke: '#475569', 'stroke-width': 2 });
      s += drawAnt(276, 86, 0.75);
      s += drawAnt(318, 90, 0.75);
      s += lab(298, 140, 'Xà bông', 'Soap', '#0f172a');
      s += lab(200, 198, 'Sao chậu phải chìm?', 'Why right sinks?', '#1d4ed8');
      return card(s, 246);
    },

    figC2() {
      let s = '';
      [82, 200, 318].forEach((cx, i) => {
        const rs = [16, 24, 32];
        const lbls = ['1 000', '3 000', '5 000'];
        s += rect(cx - 42, 22, 84, 92, { rx: 8, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.8 });
        s += ellipse(cx, 68, rs[i], Math.round(rs[i] * 0.55), { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.4 });
        s += same(cx, 144, lbls[i], '#334155', 22);
      });
      s += lab(200, 192, 'Cách đo nào chắc?', 'Which test fits?', '#1d4ed8');
      return card(s, 240);
    },

    figP1() {
      let s = '';
      s += rect(24, 24, 160, 114, { rx: 8, fill: '#f0fdf4', stroke: '#475569', 'stroke-width': 1.8 });
      [62, 104, 146].forEach((tx) => {
        s += line(tx, 124, tx, 64, { stroke: '#78350f', 'stroke-width': 4 });
        s += path('M ' + tx + ' 42 L ' + (tx - 16) + ' 84 L ' + (tx + 16) + ' 84 Z', { fill: '#15803d' });
      });
      s += rect(216, 24, 160, 114, { rx: 8, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += ellipse(296, 82, 54, 22, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.6 });
      s += lab(200, 190, 'Hai cảnh giống gì?', 'How both match?', '#1d4ed8');
      return card(s, 240);
    },

    figP2() {
      let s = '';
      s += rect(26, 28, 152, 112, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += rect(46, 62, 112, 20, { rx: 6, fill: '#9a3412' });
      s += rect(46, 84, 112, 20, { rx: 6, fill: '#7c2d12' });
      s += circle(72, 94, 4, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.2 });
      s += circle(128, 94, 4, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.2 });
      s += rect(194, 34, 184, 100, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(286, 82, 'Chết ngộp?', 'All drown?', '#334155');
      s += lab(200, 192, 'Tín nhầm ở đâu?', 'Where is error?', '#1d4ed8');
      return card(s, 240);
    },

    figP3() {
      let s = '';
      s += rect(24, 24, 352, 116, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += path('M 228 140 Q 302 68 376 140 Z', { fill: '#d6b48e', stroke: '#92400e', 'stroke-width': 2 });
      s += ellipse(124, 96, 52, 20, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.6 });
      s += line(184, 96, 224, 96, { stroke: '#475569', 'stroke-width': 2.5 });
      s += lab(200, 192, 'Dạt gò đất sẽ sao?', 'What happens next?', '#1d4ed8');
      return card(s, 240);
    },

    figP4() {
      let s = '';
      s += rect(6, 26, 124, 108, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(68, 62, '6 000', '#0f172a', 22);
      s += lab(68, 104, '2 mg/con', '2 mg/ant', '#475569');
      s += rect(136, 26, 146, 108, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(209, 62, 'D =', '#0f172a', 22);
      s += lab(209, 104, '0,2 g/cm³', '0.2 g/cm³', '#475569');
      s += rect(288, 26, 106, 108, { rx: 8, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 1.8 });
      s += same(341, 86, '? cm³', '#1d4ed8', 22);
      s += lab(200, 184, 'Thể tích cả bè?', 'Total volume?', '#334155');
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
      s += lab(62, 38, 'Chỗ', 'Spot', '#0f172a');
      s += lab(186, 38, 'Cao (cm)', 'High (cm)', '#0f172a');
      s += lab(322, 38, 'Đất (m²)', 'Area (m²)', '#0f172a');
      const rows = [
        ['A', '60', '1'],
        ['B', '5', '30'],
        ['C', '45', '12'],
        ['D', '10', '3']
      ];
      rows.forEach((r, i) => {
        const y = 78 + i * 44;
        s += rect(12, y, 376, 38, { rx: 5, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.4, class: 'spot-row' });
        s += same(62, y + 27, r[0], '#0f172a', 22);
        s += same(186, y + 27, r[1], '#334155', 22);
        s += same(322, y + 27, r[2], '#334155', 22);
      });
      s += lab(200, 286, 'Chỗ nào dễ lập ổ?', 'Which spot fits?', '#1d4ed8');
      return card(s, 336);
    },

    figA1() {
      let s = '';
      s += rect(20, 24, 112, 114, { rx: 6, fill: '#d6b48e', stroke: '#92400e', 'stroke-width': 1.8 });
      [54, 86, 118].forEach((y) => {
        s += ellipse(56, y, 12, 7, { fill: '#9a3412' });
        s += ellipse(96, y, 12, 7, { fill: '#9a3412' });
      });
      s += rect(132, 24, 136, 114, { fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += path('M 200 40 Q 178 82 148 112', { fill: 'none', stroke: '#0369a1', 'stroke-width': 2.5 });
      s += rect(268, 24, 112, 114, { rx: 6, fill: '#d6b48e', stroke: '#92400e', 'stroke-width': 1.8 });
      s += lab(200, 192, 'Nghi gì, kiểm sao?', 'How to test?', '#1d4ed8');
      return card(s, 240);
    },

    figA2() {
      let s = '';
      s += rect(26, 22, 152, 94, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += ellipse(102, 68, 42, 16, { fill: '#9a3412' });
      s += lab(102, 140, 'Nước mát', 'Cool', '#0369a1');
      s += rect(222, 22, 152, 94, { rx: 10, fill: '#ffedd5', stroke: '#ea580c', 'stroke-width': 2 });
      s += ellipse(298, 68, 42, 16, { fill: '#9a3412' });
      s += lab(298, 140, 'Nước ấm', 'Warm', '#c2410c');
      s += lab(200, 198, 'So sao công bằng?', 'Fair test?', '#1d4ed8');
      return card(s, 246);
    },

    figA3() {
      let s = '';
      s += rect(20, 26, 360, 114, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += rect(20, 108, 128, 32, { rx: 4, fill: '#d6b48e', stroke: '#92400e', 'stroke-width': 1.6 });
      s += ellipse(268, 86, 56, 22, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.8 });
      s += line(122, 102, 196, 86, { stroke: '#78350f', 'stroke-width': 3.5 });
      s += lab(200, 192, 'Con nói gì với em?', 'What to say?', '#1d4ed8');
      return card(s, 240);
    },

    kp1() {
      let s = '';
      s += rect(60, 28, 280, 108, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
      s += ellipse(200, 82, 74, 26, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.8 });
      s += circle(164, 70, 5, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.4 });
      s += circle(236, 94, 5, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.4 });
      s += lab(200, 184, 'Móc chân giữ khí', 'Hooks trap air', '#334155');
      return card(s, 232);
    },

    kp2() {
      let s = '';
      s += rect(40, 32, 320, 100, { rx: 10, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 78, 'Bè ~0,2 g/cm³', 'Raft ~0.2 g/cm³', '#0369a1');
      s += lab(200, 174, 'Nhẹ hơn nước 5 lần', '5x lighter', '#334155');
      return card(s, 224);
    },

    kp3() {
      let s = '';
      s += same(200, 68, 'V = m : D', '#0f172a', 24);
      s += lab(200, 134, 'Tính thể tích bè', 'Raft volume', '#475569');
      return card(s, 184);
    }
  };

  KL.registerLesson({
    id: 'b8-fire-ant-raft',
    version: 1,
    minutes: 30,
    subject: 'biology',
    grade: 8,
    title: q('Kiến lửa kết bè: nước lũ lên, sao cả đàn không chìm?', 'Fire ant rafts: how does the whole colony stay afloat?'),
    summary: q(
      'Bài mở rộng Quần thể và Môi trường: một con kiến rớt nước thì chật vật, sao cả đàn lại nổi như cái bè?',
      'Populations & Environment extension: one ant struggles in water, so how does a whole colony float like a raft?'
    ),
    terms: [
      q('quần thể', 'population'),
      q('môi trường sống', 'habitat'),
      q('khối lượng riêng', 'density'),
      q('loài ngoại lai', 'invasive species')
    ],
    steps: {
      hook: {
        scenario: q(
          'Mùa nước nổi, nước lên ngập bờ ruộng. Ông Bảy chống xuồng ngang, thấy mảng nâu đỏ to bằng cái dĩa trôi lờ đờ. Nhìn kĩ thì cả mảng nhúc nhích: toàn kiến lửa bám nhau.',
          'During the flood season, water covers the field banks. Grandpa Bay poles his boat past a plate-sized reddish-brown patch drifting by—thousands of fire ants clinging together.'
        ),
        prompt: q('Một con kiến rớt vào li nước thì quẫy hoài; sao cả đàn bám nhau lại nổi được?', 'One ant dropped in water flails about; how does the whole linked colony stay afloat?'),
        figure: { svg: D.hook(), alt: q('Xuồng đi qua mảng bè kiến lửa nâu đỏ nổi trên nước lũ', 'Boat passing a reddish-brown fire ant raft floating on floodwater') },
        options: [
          { text: q('Mỗi con tự quạt sáu chân thật nhanh để đẩy cả đàn lên', 'Each ant paddles all six legs fast to push the pile up') },
          { text: q('Cả đàn móc chân vào nhau và giữ túi khí bên trong bè', 'Ants link legs and trap air pockets inside') },
          { text: q('Kiến lửa tha thật nhiều lá khô giấu ở dưới đáy làm phao', 'Fire ants pack dry leaves underneath to act as a float') },
          { text: q('Nước lũ chảy xiết nên tự nâng cả đàn lên sát mặt nước', 'Fast floodwater pushes the whole colony up to the surface') }
        ],
        answer: 1,
        reveal: q(
          'Vỏ kiến lửa hơi kị nước và có lông mịn giữ một lớp khí mỏng. Khi cả đàn móc chân vào nhau, khe hở nhỏ giữ lại nhiều túi khí khiến cả bè nhẹ hơn nước nên nổi.',
          'Fire ant shells slightly repel water and hold a thin air film. Linked legs trap tiny air pockets inside, making the whole raft lighter than water so it floats.'
        )
      },

      explore: {
        intro: q(
          'Thử đoán trước khi xem kết quả ở hai trò nhỏ dưới đây. Mọi con số diện tích trong trò 1 là số giả sử để con luyện so sánh.',
          'Predict before checking results in the two mini-games below. Raft areas in Game 1 are assumed values for practice.'
        ),
        widget: 'b8-fire-ant-raft/lab',
        tasks: [
          { id: 'b8kl-t1', auto: true, text: q('Trò "Bè rộng hơn hay nhỏ hơn?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "Bigger or smaller raft?": get 4 cases right on the first try.') },
          { id: 'b8kl-t2', auto: true, text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "What does this clue say?": get 4 cases right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao cả đàn kiến lửa nổi được trên nước?', 'Why can a fire ant colony float on water?'),
            items: [
              { svg: D.ch1a(), alt: q('Con kiến lửa có lớp khí mỏng óng ánh quanh thân', 'Fire ant with a thin air layer around its body'), text: q('Vỏ con kiến hơi kị nước và có lông mịn nên giữ được lớp khí mỏng quanh thân.', 'An ant shell slightly repels water and uses fine hairs to hold a thin air film.') },
              { svg: D.ch1b(), alt: q('Nhiều con kiến móc chân vào nhau thành tấm bè dẹt', 'Fire ants hooking legs together into a flat raft'), text: q('Kiến móc đầu chân vào nhau, dệt thành tấm dày; khe hở rất nhỏ nên nước không lọt vô.', 'Ants hook legs into a thick mat with tiny gaps that keep water out.') },
              { svg: D.ch1c(), alt: q('Các túi khí bên trong nâng bè kiến nhẹ hơn nước', 'Trapped air pockets lifting the ant raft above water'), text: q('Nhờ túi khí bên trong, bè của loài kiến lửa đỏ nghiên cứu ở Mỹ có khối lượng riêng khoảng 0,2 g/cm³.', 'Trapped air gives US-studied red fire ant rafts a density near 0.2 g/cm³.') },
              { svg: D.ch1d(), alt: q('Bè kiến mang theo kiến chúa, trứng và ấu trùng', 'Ant raft carrying the queen, eggs, and larvae'), text: q('Con nằm lớp dưới vẫn thở được nhờ lớp khí ấy; kiến thợ mang theo chúa, trứng và ấu trùng.', 'Bottom ants breathe from that air film while workers carry the queen, eggs, and larvae.') }
            ]
          },
          {
            type: 'figure',
            svg: D.realNum(),
            alt: q('Hai số thật có nguồn của loài kiến lửa đỏ nghiên cứu ở Mỹ: kết bè khoảng 100 giây, khối lượng riêng khoảng 0,2 gam trên xăng-ti-mét khối', 'Two real sourced numbers for US-studied red fire ants: raft built in about 100 seconds, density about 0.2 grams per cubic centimeter')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Kiến nổi vì bơi giỏi?” Không: kiến móc chân dính vào nhau thành mảng rồi chủ yếu trôi theo nước, không phải bơi.', '“Do ants float by swimming well?” No: ants hook legs into a linked mat and mostly drift with the water.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Kiến chúa ra lệnh từng con đứng đâu?” Không: mỗi con chỉ làm theo vài cách cư xử đơn giản với con bên cạnh.', '“Does the queen direct every ant?” No: each ant just follows a few simple rules with its neighbors.')
          },
          {
            type: 'check',
            question: {
              id: 'b8kl-c1',
              type: 'mcq',
              kind: 'explain',
              skill: 'b8-kl-why',
              prompt: q(
                'Giả sử hai chậu thí nghiệm đều thả 3\u00A0000 con kiến cùng tổ: chậu nước sạch bè nổi, chậu pha xà bông kiến chìm dần; vì sao?',
                'Suppose two lab basins each hold 3\u00A0000 ants from one colony: the raft floats in clean water but sinks in soapy water; why?'
              ),
              figure: { svg: D.figC1(), alt: q('Chậu nước sạch bè kiến nổi và chậu nước pha xà bông kiến chìm dần', 'Clean-water basin with floating ant raft and soapy-water basin with sinking ants') },
              options: [
                {
                  text: q('Nước pha xà bông đặc hơn nên kéo các con kiến xuống đáy chậu', 'Soapy water is thicker so it pulls the ants down to the bottom'),
                  correct: false,
                  feedback: q('Nước đặc hơn thường đẩy vật nổi mạnh hơn hay kéo vật chìm xuống?', 'Does denser liquid push floating objects up more or pull them down?')
                },
                {
                  text: q('Bọt xà bông làm kiến trơn chân nên không thể quạt nước bơi lên', 'Soap bubbles make ant legs slippery so they cannot swim upward'),
                  correct: false,
                  feedback: q('Bè kiến lửa nổi được là nhờ bơi hay nhờ thứ gì giữ quanh thân?', 'Do ant rafts stay afloat by swimming or by something trapped around them?')
                },
                {
                  text: q('Xà bông làm nước thấm ướt vỏ kiến, mất lớp khí nên kiến nặng hơn nước', 'Soap lets water wet ant shells, losing the air film so ants sink'),
                  correct: true,
                  feedback: q('Mất lớp khí giữ quanh thân và trong khe hở, khối lượng riêng của kiến lớn hơn nước nên chìm.', 'Without the trapped air film and pockets, ants become denser than water and sink.')
                },
                {
                  text: q('Mùi xà bông làm kiến chúa hoảng sợ rồi ra lệnh cho cả đàn buông nhau ra', 'The soap smell scares the queen, who then orders the whole colony to let go'),
                  correct: false,
                  feedback: q('Kiến chúa có ra lệnh điều khiển từng con kiến khi kết bè không?', 'Does the queen issue commands to control individual ants in a raft?')
                }
              ],
              hint: q('Con so hai chậu: chỉ khác một thứ. Thứ đó đụng tới cái gì trên thân con kiến?', 'Compare the two basins: only one thing differs. What on the ant body does it affect?'),
              explain: q(
                'Xà bông làm nước thấm ướt vỏ kiến, đẩy mất lớp khí bao quanh thân và các túi khí trong bè. Khi không còn lớp khí, kiến nặng hơn nước nên chìm dần.',
                'Soap lets water wet the ant shells, removing the air film and trapped pockets. Without that air, the ants are denser than water and sink.'
              )
            }
          },
          {
            type: 'chain',
            title: q('Tính thể tích bè và chọn chỗ đậu trên bảng', 'Finding raft volume and reading landing-spot tables'),
            items: [
              { svg: D.ch2a(), alt: q('Công thức tính thể tích bằng khối lượng chia khối lượng riêng', 'Formula volume equals mass divided by density'), text: q('Muốn tìm thể tích bè từ khối lượng và khối lượng riêng, đổi khối lượng ra gam rồi lấy m chia D.', 'To find raft volume from mass and density, convert mass to grams and divide m by D.') },
              { svg: D.ch2b(), alt: q('Hai cột so sánh độ cao hơn mặt nước và diện tích đất trống', 'Two columns comparing height above water and open soil area'), text: q('Khi đọc bảng nhiều chỗ đậu, kiểm đủ cả độ cao hơn mặt nước lẫn diện tích đất trống.', 'When reading a landing-spot table, check both height above water and open soil area.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Không chạm, khều bè kiến; không lội nước lũ. Bị chích nhiều: nhờ người lớn đưa đi khám. Khó thở, sưng mặt: gọi cấp cứu 115 hoặc 113 ngay.', 'Never touch or poke ant rafts; stay out of floodwater. Many stings: have an adult take you to a doctor. Trouble breathing or a swollen face: call 115 or 113 now.')
          },
          {
            type: 'check',
            question: {
              id: 'b8kl-c2',
              type: 'mcq',
              kind: 'real-world',
              skill: 'b8-kl-act',
              prompt: q(
                'Giả sử nhóm nghiên cứu muốn biết đàn đông hơn có kết bè lâu hơn không. Cách thử nào chắc chắn nhất?',
                'Suppose researchers want to test if larger colonies take longer to build a raft. Which test is most reliable?'
              ),
              figure: { svg: D.figC2(), alt: q('Ba chậu cùng cỡ thả 1 000, 3 000 và 5 000 con kiến lửa', 'Three equal basins with 1,000, 3,000, and 5,000 fire ants') },
              options: [
                {
                  text: q('Thả 1\u00A0000, 3\u00A0000, 5\u00A0000 con cùng tổ vào chậu cùng cỡ, cùng nhiệt độ nước, bấm giờ lặp nhiều lần', 'Drop 1\u00A0000, 3\u00A0000, 5\u00A0000 ants from one colony in equal basins, same water temp, time repeatedly'),
                  correct: true,
                  feedback: q('Chỉ thay đổi số lượng kiến, giữ nguyên mọi điều kiện khác và lặp lại nhiều lần cho kết quả đáng tin.', 'Changing only ant count while holding basin, colony, and temperature equal and repeating gives fair data.')
                },
                {
                  text: q('Thả một đàn thật đông vào chậu lớn rồi bấm giờ; thấy bè hình thành nhanh là đủ kết luận ngay', 'Drop one huge colony in a large basin and time it; if it forms fast, that is enough to conclude'),
                  correct: false,
                  feedback: q('Chỉ thử đúng một cỡ đàn thì con so sánh với đàn ít hơn bằng cách nào?', 'With only one colony size, what smaller group can you compare the time against?')
                },
                {
                  text: q('Thả đàn đông vào chậu nước ấm, đàn ít vào chậu nước lạnh cùng lúc rồi xem đàn nào xong trước', 'Put the large colony in warm water and the small one in cold water to see which finishes first'),
                  correct: false,
                  feedback: q('Nếu vừa đổi số kiến vừa đổi nhiệt độ nước, sao biết yếu tố nào làm đổi thời gian?', 'If both ant count and water temperature change, how do you know which changed the time?')
                },
                {
                  text: q('Xem vài đoạn video bè kiến trôi ngoài sông trên mạng rồi ước lượng thời gian kết bè theo kích cỡ', 'Watch several river ant-raft videos online and estimate build times by how big they look'),
                  correct: false,
                  feedback: q('Video ngoài sông không cho biết chính xác số kiến lẫn lúc bắt đầu — có đo chắc được không?', 'River videos do not tell exact ant counts or start times—can you measure reliably from them?')
                }
              ],
              hint: q('Muốn so ảnh hưởng của số kiến, cần giữ nguyên những yếu tố nào và làm mấy lần?', 'To isolate the effect of ant count, what must stay constant and how often should you test?'),
              explain: q(
                'Thí nghiệm công bằng chỉ đổi số lượng kiến (1\u00A0000, 3\u00A0000, 5\u00A0000 con), giữ cùng tổ, cùng cỡ chậu và nhiệt độ nước, bấm giờ tới khi bè ngừng nở rộng và lặp nhiều lần.',
                'A fair test varies only ant count (1\u00A0000, 3\u00A0000, 5\u00A0000), keeps colony, basin size, and water temperature constant, times until expansion stops, and repeats.'
              )
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b8kl-p1',
            type: 'mcq',
            kind: 'connect',
            skill: 'b8-kl-why',
            prompt: q(
              'Giả sử con thấy hàng phi lao mọc sát nhau ít đổ khi bão hơn một cây đứng lẻ. Chuyện ấy giống bè kiến ở điểm nào?',
              'Suppose a row of casuarina trees stands better in a storm than one lone tree. How is that like an ant raft?'
            ),
            figure: { svg: D.figP1(), alt: q('Hàng cây phi lao mọc sát nhau bên cạnh bè kiến lửa trên nước', 'Row of clustered casuarina trees beside a fire ant raft on water') },
            options: [
              {
                text: q('Cả hai đều có một cá thể đứng đầu ra lệnh cho từng thành viên làm việc', 'Both have one leader issuing orders to tell each member where to stand'),
                correct: false,
                feedback: q('Hàng cây phi lao hay bè kiến có cá thể nào chỉ huy từng thành viên không?', 'Does a row of trees or an ant raft have a boss ordering every individual?')
              },
              {
                text: q('Các cá thể cùng loài sống thành nhóm hỗ trợ nhau chống chịu môi trường', 'Same-species members group together to support each other in storms'),
                correct: true,
                feedback: q('Đây là quan hệ hỗ trợ cùng loài trong quần thể, giúp cả nhóm vượt qua nhân tố sinh thái bất lợi.', 'Both show same-species cooperation in a population, helping the group survive tough conditions.')
              },
              {
                text: q('Các cá thể đứng sát nhau để tranh giành hết ánh sáng và thức ăn của nhau', 'Individuals crowd together mainly to compete for all the light and food'),
                correct: false,
                feedback: q('Giảm đổ khi bão và cùng nổi qua lũ là cạnh tranh hay giúp nhau sống sót?', 'Surviving storms and floods together—is that competition or mutual support?')
              },
              {
                text: q('Cả hai đều chỉ cần đứng yên một chỗ là tự biến đổi cơ thể thành dạng mới', 'Both stay completely still and reshape their bodies into a brand-new form'),
                correct: false,
                feedback: q('Cây phi lao hay kiến lửa có biến đổi thành cơ thể khác khi gặp bão lũ không?', 'Do trees or fire ants turn into a different body form during storms or floods?')
              }
            ],
            hint: q('Trong mỗi cảnh, đứng gần nhau thì từng thành viên được lợi hay bị thiệt?', 'In each scene, does being close together help or hurt each member?'),
            explain: q(
              'Hàng phi lao chắn gió cho nhau và đàn kiến móc chân giữ túi khí đều là quan hệ hỗ trợ giữa các cá thể cùng loài trong quần thể để thích nghi với môi trường.',
              'Clustered trees buffering wind and linked ants trapping air both show same-species support within a population to withstand environmental stress.'
            )
          },
          {
            id: 'b8kl-p2',
            type: 'mcq',
            kind: 'find-error',
            skill: 'b8-kl-why',
            prompt: q(
              'Bạn Tín nói: "Mấy con kiến nằm lớp dưới cùng chắc chết ngộp hết, bè sống được là nhờ hi sinh chúng." Tín nhầm ở đâu?',
              'Tin says: "The ants on the bottom layer must all drown; the raft survives only by sacrificing them." Where is Tin wrong?'
            ),
            figure: { svg: D.figP2(), alt: q('Mặt cắt bè kiến với lớp trên, lớp dưới có bọt khí và lời nhận định của bạn Tín', 'Cross-section of ant raft showing bottom air bubbles beside Tin claim') },
            options: [
              {
                text: q('Kiến lửa có mang như cá nên hít thở trực tiếp khí oxygen tan trong nước lũ', 'Fire ants have gills like fish so they breathe oxygen dissolved in floodwater'),
                correct: false,
                feedback: q('Kiến là côn trùng sống trên cạn — chúng có mang giống cá không?', 'Ants are land insects—do they have fish gills to breathe underwater?')
              },
              {
                text: q('Bè kiến chỉ có đúng một lớp mỏng nằm trên mặt nước nên không có con nào ở dưới', 'An ant raft is strictly one thin layer on top so no ant ever sits underneath'),
                correct: false,
                feedback: q('Bè dày thì có con nào phải nằm sát nước không? Con nhớ lại hình ở phần giảng?', 'If the raft is thick, must some ants lie next to the water? Remember the lesson picture?')
              },
              {
                text: q('Kiến lớp dưới nhịn thở suốt nhiều ngày liền mà không cần tới không khí', 'Bottom ants simply hold their breath for days without needing any air'),
                correct: false,
                feedback: q('Côn trùng có nhịn thở suốt nhiều ngày mà không cần lớp khí nào không?', 'Can insects hold their breath for days with no air around them at all?')
              },
              {
                text: q('Con lớp dưới vẫn có lớp khí quanh thân để thở và còn đổi chỗ với con ở trên', 'Bottom ants breathe from their trapped air film and swap places with top ants'),
                correct: true,
                feedback: q('Nhờ lớp khí mỏng bám quanh thân và việc luân phiên lên xuống, kiến lớp dưới không chết ngộp.', 'Their trapped air film lets them breathe, and ants take turns moving up and down.')
              }
            ],
            hint: q('Con coi lại hình con kiến trong nước: có gì khác thường quanh thân nó? Cả bè có đứng yên một chỗ không?', 'Look again at the ant in water: what is unusual around its body? Does the raft hold still?'),
            explain: q(
              'Kiến nằm lớp dưới vẫn giữ được lớp khí mỏng quanh thân để thở, đồng thời các con trong bè luân phiên đổi chỗ lên xuống chứ không bị bỏ chết ngộp.',
              'Bottom ants keep a thin air film around their bodies to breathe and also take turns swapping places with ants above instead of drowning.'
            )
          },
          {
            id: 'b8kl-p3',
            type: 'mcq',
            kind: 'what-if',
            skill: 'b8-kl-why',
            prompt: q(
              'Giả sử nước rút, bè kiến dạt vào một gò đất trống trước giờ chưa có kiến lửa. Chuyện gì dễ xảy ra, vì sao?',
              'Suppose floodwater recedes and the raft washes onto a bare mound with no fire ants before. What is likely, and why?'
            ),
            figure: { svg: D.figP3(), alt: q('Bè kiến lửa trôi tấp vào gò đất trống khi nước rút', 'Fire ant raft drifting onto a bare soil mound as floodwater drops') },
            options: [
              {
                text: q('Đàn có chúa, trứng và kiến thợ nên đào ổ mới, lan ra vùng mới và dễ lấn kiến bản địa', 'With queen, eggs, and workers, they dig a new nest, spread there, and may outcompete native ants'),
                correct: true,
                feedback: q('Mang đủ cả kiến chúa, trứng và kiến thợ giúp quần thể nhanh chóng lập ổ mới và cạnh tranh với loài bản địa.', 'Having the queen, brood, and workers lets the colony establish fast and compete with local ants.')
              },
              {
                text: q('Cả đàn tự tan rã hết vì kiến chỉ sống được ở đúng mảnh ruộng cũ trước mùa lũ', 'The whole colony falls apart because ants can survive only on their old home field'),
                correct: false,
                feedback: q('Gò đất có gì cho kiến sống không? Bè đang chở theo những ai?', 'Does the mound offer what ants need to live? Who is riding on the raft?')
              },
              {
                text: q('Kiến thợ sẽ ở lại làm bạn và chia đều thức ăn cho mọi loài kiến khác trên gò', 'Worker ants peacefully share food equally with every other ant species on the mound'),
                correct: false,
                feedback: q('Khi một loài ngoại lai tới nơi ở mới, nó thường hợp tác hay cạnh tranh với loài bản địa?', 'When an invasive species arrives in a new habitat, does it share or compete with native species?')
              },
              {
                text: q('Cả đàn chỉ nằm yên thành mảng trên mặt đất tới mùa lũ sau chứ không đào được hầm mới', 'The colony just lies flat on the ground until the next flood because it cannot dig any new tunnels'),
                correct: false,
                feedback: q('Bình thường kiến lửa sống trong ổ đất nào; chạm đất khô chúng có biết đào ổ không?', 'Where do fire ants normally live—once on dry soil, can they dig a nest?')
              }
            ],
            hint: q('Muốn dựng lại một tổ kiến thì cần những ai? Con dò xem trên bè có đủ chưa?', 'Who is needed to start an ant nest again? Check whether they are all on the raft?'),
            explain: q(
              'Vì bè mang theo đủ kiến chúa, trứng, ấu trùng và kiến thợ, cả đàn dễ dàng đào ổ mới trên gò đất trống. Cách kết bè giúp loài ngoại lai lan rộng và cạnh tranh với kiến bản địa.',
              'Because the raft carries the queen, eggs, larvae, and workers, the colony can dig a new nest on the bare mound, helping an invasive species spread and outcompete native ants.'
            )
          },
          {
            id: 'b8kl-p4',
            type: 'numeric',
            kind: 'compute',
            skill: 'b8-kl-act',
            prompt: q(
              'Giả sử một bè có 6\u00A0000 con kiến, mỗi con nặng 2\u00A0mg; khối lượng riêng của cả bè (tính luôn túi khí) là 0,2\u00A0g/cm³. Bè có thể tích bao nhiêu?',
              'Suppose a raft has 6\u00A0000 ants, each weighing 2\u00A0mg; the whole raft density (with air pockets) is 0.2\u00A0g/cm³. What is its volume?'
            ),
            figure: { svg: D.figP4(), alt: q('Sơ đồ tính thể tích bè kiến từ 6 000 con, mỗi con 2 miligam và khối lượng riêng 0,2 gam trên xăng-ti-mét khối', 'Diagram for finding raft volume from 6,000 ants at 2 mg each and density 0.2 g/cm³') },
            answer: 60,
            tolerance: 0,
            unit: q('cm³', 'cm³'),
            commonErrors: [
              { value: 12, feedback: q('Số này là gam hay xăng-ti-mét khối? Còn bước nào nữa?', 'Is that number in grams or cubic centimeters? What step is still missing?') },
              { value: 2.4, feedback: q('Muốn tìm thể tích V từ m và D thì lấy m chia D hay nhân D?', 'To find volume V from mass m and density D, do you divide or multiply by D?') },
              { value: 60000, feedback: q('Khối lượng của con đang là mg hay g? Có khớp với đơn vị của khối lượng riêng không?', 'Is your mass in mg or in g? Does it match the unit of the density?') }
            ],
            hint: q('Cả đàn nặng bao nhiêu, tính theo đơn vị nào cho khớp với khối lượng riêng? Rồi mỗi cm³ nặng mấy gam?', 'How heavy is the whole colony, in a unit that matches the density? And how many grams is each cm³?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: các đơn vị đã khớp nhau chưa, và đáp án đang là gam hay cm³?', 'Not yet. Ask: do the units match, and is your answer in grams or in cm³?'),
            explain: q(
              'Tổng khối lượng kiến là 6\u00A0000 × 2 = 12\u00A0000\u00A0mg = 12\u00A0g. Thể tích của cả bè là 12 : 0,2 = 60\u00A0cm³.',
              'Total ant mass = 6\u00A0000 × 2 = 12\u00A0000\u00A0mg = 12\u00A0g. Raft volume = 12 / 0.2 = 60\u00A0cm³.'
            )
          },
          {
            id: 'b8kl-p5',
            type: 'order',
            kind: 'explain',
            skill: 'b8-kl-act',
            prompt: q(
              'Sắp đúng thứ tự 5 chặng của một đàn kiến lửa từ lúc nước lũ dâng tới khi lập ổ mới.',
              'Arrange the 5 stages of a fire ant colony from rising floodwater to building a new nest.'
            ),
            figure: { svg: D.figP5(), alt: q('Năm ô số trống từ 1 tới 5 để sắp các chặng vượt lũ của đàn kiến', 'Five blank numbered boxes 1 to 5 for ordering colony flood stages') },
            items: [
              { text: q('Nước tràn vào đường hầm dưới ổ kiến', 'Floodwater pours into the underground nest tunnels') },
              { text: q('Kiến thợ tha trứng và ấu trùng lên mặt đất', 'Workers carry eggs and larvae up to the surface') },
              { text: q('Kiến móc chân nhau thành tấm bè nổi', 'Ants link legs together into a floating raft') },
              { text: q('Bè kiến trôi theo dòng nước lũ', 'The ant raft drifts along with the flood current') },
              { text: q('Bè chạm gò đất khô và cả đàn đào ổ mới', 'The raft hits dry high ground and digs a new nest') }
            ],
            hint: q('Con thử đóng vai đàn kiến: chuyện này xảy ra rồi thì chuyện nào mới xảy ra được?', 'Pretend you are the colony: once this has happened, what can happen next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Nước tràn vào hầm buộc kiến thợ tha trứng và ấu trùng lên mặt đất, cả đàn móc chân kết bè, trôi theo dòng nước rồi chạm gò đất khô để đào ổ mới.',
              'Flooding tunnels pushes workers to carry brood up, link into a raft, drift on the current, and dig a new nest upon reaching dry ground.'
            )
          },
          {
            id: 'b8kl-p6',
            type: 'mcq',
            kind: 'real-world',
            skill: 'b8-kl-act',
            prompt: q(
              'Giả sử bảng ghi 4 chỗ bè có thể tấp vào: cao 5 tới 60\u00A0cm, đất trống 1 tới 30\u00A0m². Cần cao ít nhất 40\u00A0cm và đất trống ít nhất 10\u00A0m²; chọn chỗ nào?',
              'Suppose the table lists 4 landing spots: 5 to 60\u00A0cm high, 1 to 30\u00A0m² open soil. It needs at least 40\u00A0cm height and 10\u00A0m² soil; which fits?'
            ),
            figure: { svg: D.figP6(), alt: q('Bảng bốn chỗ đậu A, B, C, D với độ cao hơn mặt nước tính bằng cm và diện tích đất trống tính bằng mét vuông', 'Table of four spots A, B, C, D showing height above water in cm and open soil area in square meters') },
            options: [
              {
                text: q('Chỗ A vì cao 60\u00A0cm, cao nhất trong cả bốn chỗ', 'Spot A because 60\u00A0cm is the highest spot in the table'),
                correct: false,
                feedback: q('Chỗ A chỉ có 1\u00A0m² đất trống — có đạt mức ít nhất 10\u00A0m² không?', 'Spot A has only 1\u00A0m² of open soil—does it meet the 10\u00A0m² minimum?')
              },
              {
                text: q('Chỗ B vì có 30\u00A0m² đất trống, rộng nhất cả bảng', 'Spot B because 30\u00A0m² is the widest open soil area'),
                correct: false,
                feedback: q('Chỗ B cao bao nhiêu? Tới mức ít nhất đề cần chưa?', 'How high is spot B? Does it reach the minimum needed?')
              },
              {
                text: q('Chỗ C vì cao 45\u00A0cm và có 12\u00A0m² đất trống', 'Spot C because it is 45\u00A0cm high with 12\u00A0m² open soil'),
                correct: true,
                feedback: q('45\u00A0cm vượt mốc 40\u00A0cm khi nước dâng thêm và 12\u00A0m² đạt yêu cầu từ 10\u00A0m² trở lên.', '45\u00A0cm clears the 40\u00A0cm height floor and 12\u00A0m² clears the 10\u00A0m² soil floor.')
              },
              {
                text: q('Chỗ D vì cả độ cao lẫn diện tích đều không quá nhỏ', 'Spot D because neither its height nor area is the smallest'),
                correct: false,
                feedback: q('Con so từng số của chỗ D với hai yêu cầu: số nào đạt?', 'Compare each number of spot D with the two needs: which one passes?')
              }
            ],
            hint: q('Đề có mấy yêu cầu? Chỗ nào qua được hết các yêu cầu đó?', 'How many needs are there? Which spot passes them all?'),
            explain: q(
              'Chỗ B (5\u00A0cm) và D (10\u00A0cm) đều thấp hơn 40\u00A0cm nên dễ ngập. Chỗ A chỉ có 1\u00A0m² đất trống. Chỉ chỗ C (45\u00A0cm, 12\u00A0m²) đạt đủ cả hai điều kiện.',
              'Spots B (5\u00A0cm) and D (10\u00A0cm) sit below 40\u00A0cm. Spot A has only 1\u00A0m² soil. Only Spot C (45\u00A0cm, 12\u00A0m²) satisfies both rules.'
            )
          }
        ]
      },

      apply: {
        intro: q(
          'Đem điều vừa học soi sang chuyện ngoài bờ ruộng và thí nghiệm công bằng. Các tình huống dưới đây đều là giả sử để con luyện suy luận.',
          'Bring what you learned to field banks and fair tests. The scenarios below are assumed cases for practice.'
        ),
        questions: [
          {
            id: 'b8kl-a1',
            type: 'mcq',
            kind: 'real-world',
            skill: 'b8-kl-why',
            prompt: q(
              'Giả sử hai bờ ruộng cùng loại đất, cùng dọn cỏ; sau lũ bờ trái có 6 ổ kiến lửa mới, bờ phải không có ổ nào; bờ trái ở khúc nước hay tấp rác. Nghi gì và kiểm sao?',
              'Suppose two equal cleared banks sit across a stream; after floods the left bank has 6 new fire ant mounds, the right has none; the left catches drifting debris. Suspect and test?'
            ),
            figure: { svg: D.figA1(), alt: q('Bờ trái có sáu ổ kiến ở khúc nước tấp rác, bờ phải không có ổ nào', 'Left bank with six mounds where current pushes debris, right bank with none') },
            options: [
              {
                text: q('Nghi đất bờ trái nhiều thức ăn hơn; lấy một nắm đất ở mỗi bờ đem phơi nắng rồi cân xem bên nào nặng hơn', 'Suspect left soil has more food; dry one soil handful from each bank in the sun and weigh which is heavier'),
                correct: false,
                feedback: q('Đề nói đất hai bờ giống hay khác? Vậy thứ gì mới khác giữa hai bờ?', 'Does the question say the soils are the same or different? So what does differ between the banks?')
              },
              {
                text: q('Nghi bè kiến trôi theo dòng tấp vào bờ trái; mùa lũ sau nhờ người lớn thả nhiều miếng xốp đánh số đầu dòng, đếm bên tấp rồi so số ổ mới', 'Suspect rafts drifted left; next flood have adults drop numbered foam upstream, count each bank, compare mounds'),
                correct: true,
                feedback: q('Thả nhiều miếng xốp nổi cùng dòng chảy giúp kiểm tra hướng tấp rác và đối chiếu với số ổ kiến mới an toàn.', 'Releasing numbered foam pieces safely tracks where floating objects land so you can match them with new mounds.')
              },
              {
                text: q('Nghi kiến lửa ở bờ phải tự bơi ngầm dưới đáy sông sang bờ trái; mùa nắng đứng canh bờ phải một buổi xem có con nào xuống nước không', 'Suspect right-bank ants swam underwater across the bottom; watch the right bank one dry afternoon to see if any enter water'),
                correct: false,
                feedback: q('Kiến lửa có bơi ngầm dưới đáy sông vào mùa nắng không, và canh một buổi có kiểm được chuyện mùa lũ không?', 'Do fire ants swim underwater in dry season—and does watching one afternoon test what happened in the flood?')
              },
              {
                text: q('Nghi bờ trái ít nắng hơn; mùa lũ sau đo nhiệt độ không khí ở cả hai bờ đúng một lần vào buổi trưa rồi kết luận', 'Suspect the left bank gets less sun; next flood measure air temperature at both banks once at noon and conclude'),
                correct: false,
                feedback: q('Đề có nói hai bờ khác nhau về nắng không? Đo một lần có đủ tin không?', 'Does the question say the banks differ in sunlight? Is one reading enough to trust?')
              }
            ],
            hint: q('Hai bờ khác nhau ở điểm nào? Con thử điểm đó ra sao mà không phải đụng tới kiến?', 'How do the two banks differ? How could you test that without going near the ants?'),
            explain: q(
              'Vì bờ trái ở khúc nước hay tấp rác, rất dễ bè kiến cũng bị dòng chảy đẩy tấp vào đó. Nhờ người lớn thả nhiều miếng xốp đánh số ở đầu dòng vào mùa lũ sau, đếm số miếng tấp vào mỗi bờ rồi đối chiếu với số ổ mới.',
              'Since the left bank catches floating debris, current likely pushed ant rafts there too. Adults can release numbered foam pieces upstream next flood, tally landings per bank, and compare with new mounds.'
            )
          },
          {
            id: 'b8kl-a2',
            type: 'mcq',
            kind: 'real-world',
            skill: 'b8-kl-act',
            prompt: q(
              'Giả sử nhóm nghiên cứu muốn biết nước ấm hay nước mát giúp bè kiến nổi được lâu hơn. Cách so nào công bằng nhất?',
              'Suppose researchers want to test whether warm or cool water keeps an ant raft afloat longer. Which test is fairest?'
            ),
            figure: { svg: D.figA2(), alt: q('Hai chậu nước mát và nước ấm cùng thả bè kiến lửa', 'Cool-water basin and warm-water basin each holding a fire ant raft') },
            options: [
              {
                text: q('Thả 5\u00A0000 con vào chậu nước ấm và 1\u00A0000 con vào chậu nước mát rồi ghi xem bè nào chìm trước', 'Drop 5\u00A0000 ants in warm water and 1\u00A0000 ants in cool water, then log which raft sinks first'),
                correct: false,
                feedback: q('Nếu số kiến ở hai chậu khác nhau hẳn, sao biết thời gian nổi khác là do nhiệt độ nước?', 'If the two basins hold different numbers of ants, how do you tell temperature caused the difference?')
              },
              {
                text: q('Chỉ thả một bè vào chậu nước mát, thấy sau ba ngày bè vẫn nổi thì kết luận nước mát tốt hơn', 'Drop just one raft into cool water; if it still floats after three days, conclude cool water is better'),
                correct: false,
                feedback: q('Không thử chậu nước ấm thì con lấy đâu ra dữ liệu để so sánh hơn hay kém?', 'Without testing a warm-water basin, what can you compare the cool water against?')
              },
              {
                text: q('Đặt chậu nước ấm ngoài nắng có gió thổi, còn chậu nước mát đặt trong phòng kín rồi bấm giờ', 'Put the warm basin outside in windy sun and the cool basin in a closed room, then time both'),
                correct: false,
                feedback: q('Chậu ngoài trời chịu thêm gió và nắng — thế có còn chỉ so mỗi nhiệt độ nước không?', 'Wind and sunlight hit the outdoor basin too—are you still testing water temperature alone?')
              },
              {
                text: q('Dùng cùng số kiến, cùng tổ, cùng cỡ chậu, chỉ đổi nhiệt độ nước, ghi thời gian nổi và lặp nhiều lần', 'Use equal ant counts, same colony, equal basins, vary only water temp, log float time, and repeat'),
                correct: true,
                feedback: q('Giữ nguyên số kiến, tổ kiến và cỡ chậu, chỉ đổi nhiệt độ nước và lặp lại nhiều lần giúp kết quả tin cậy.', 'Holding ant count, colony, and basin constant while varying only water temperature and repeating gives fair results.')
              }
            ],
            hint: q('Chỉ nên thay đổi yếu tố nào giữa hai chậu, và cần lặp thí nghiệm ra sao?', 'Which single variable should differ between the two basins, and how should trials be repeated?'),
            explain: q(
              'Muốn so công bằng ảnh hưởng của nhiệt độ nước, phải giữ cùng số kiến, cùng tổ và cùng cỡ chậu, chỉ đổi nhiệt độ nước rồi ghi thời gian nổi và lặp nhiều lần.',
              'To compare water temperatures fairly, keep ant count, colony, and basin size identical, vary only water temperature, record float duration, and repeat.'
            )
          },
          {
            id: 'b8kl-a3',
            type: 'open',
            kind: 'explain',
            skill: 'b8-kl-act',
            prompt: q(
              'Em nhỏ thấy mảng nâu đỏ trôi gần cầu ao, đòi lấy cây khều vào xem. Con nói gì với em?',
              'Your younger sibling spots a reddish-brown patch drifting near the pond dock and wants to poke it with a stick. What do you say?'
            ),
            figure: { svg: D.figA3(), alt: q('Cây gậy hướng gần mảng bè kiến lửa nổi sát bờ ao và câu hỏi cần nói gì với em', 'Stick near a floating fire ant raft by a pond bank asking what to tell a younger sibling') },
            points: [
              q('Ngăn ngay: đó là bè kiến lửa, khều là cả đàn bám cây bò lên chích rất rát.', 'Stop them: it is a fire ant raft; poking lets ants swarm up the stick and sting.'),
              q('Kêu em đứng xa nhìn, đi vào nhà và báo cho người lớn biết.', 'Tell them to step back, go indoors, and alert an adult.'),
              q('Bị chích nhiều thì đi khám; khó thở, sưng mặt thì gọi cấp cứu 115 hoặc 113 liền.', 'Many stings: see a doctor. Trouble breathing or a swollen face: call 115 or 113 at once.')
            ],
            model: q(
              'Đừng khều em ơi! Đó là bè kiến lửa, đụng cây vô là cả đàn bò lên tay chích rất rát. Mình đứng xa rồi vô nhà báo ba mẹ. Ai bị chích nhiều thì nhờ người lớn đưa đi khám; khó thở, sưng mặt thì gọi cấp cứu 115 hoặc 113 liền.',
              'Do not poke it! That is a fire ant raft—touch it with a stick and they swarm up and sting badly. Step back, go indoors, and tell an adult. Many stings need a doctor; for trouble breathing or a swollen face, have an adult call 115 or 113 at once.'
            ),
            explain: q(
              'Câu trả lời tốt nêu đủ ba ý: ngăn em khều vì kiến lửa bám cây bò lên chích rất rát; đứng xa, đi vào nhà báo người lớn; bị chích nhiều thì đi khám, khó thở hay sưng mặt thì gọi cấp cứu ngay.',
              'A strong answer covers three points: stop poking because ants climb the stick and sting; step back and tell an adult indoors; see a doctor for many stings, and call emergency services for trouble breathing or a swollen face.'
            ),
            hint: q('Con đoán coi đàn kiến sẽ làm gì khi bị khều? Lúc đó em nên ở đâu, và ai cần biết?', 'What would the ants do if poked? Where should the little one be then, and who should know?')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng kiến thật): lấy một miếng lưới nhựa mịn (rây trà) và một chiếc muỗng rời, đặt nhẹ từng thứ lên thau nước; thử lại lưới sau khi thoa mỏng dầu ăn. Ghi cái nào nổi lâu hơn và viết 2 câu nối kết quả với lớp khí của bè kiến.',
          'At-home mission (no real ants): gently place a fine plastic tea strainer mesh and a plain spoon onto a basin of water; retry the mesh after rubbing a thin coat of cooking oil. Note which floats longer and write 2 sentences linking this to the ant raft air layer.'
        )
      },

      review: {
        cards: [
          { id: 'b8kl-r1', front: q('Vì sao vỏ kiến lửa giúp đàn nổi được trên nước?', 'How does a fire ant shell help the colony float?'), back: q('Vỏ kiến hơi kị nước và có lông mịn giữ lớp khí mỏng; khi móc chân thành bè, các túi khí làm cả bè nhẹ hơn nước.', 'The slightly water-repelling shell and fine hairs hold an air film; linked legs trap air pockets lighter than water.') },
          { id: 'b8kl-r2', front: q('Khối lượng riêng và thời gian kết bè của loài kiến lửa đỏ nghiên cứu ở Mỹ cỡ nào?', 'What are the raft density and build time of US-studied red fire ants?'), back: q('Đàn kết xong bè trong khoảng 100 giây; khối lượng riêng cả bè khoảng 0,2 g/cm³, chỉ bằng một phần năm của nước.', 'They build the raft in about 100 seconds; its density is around 0.2 g/cm³, one-fifth that of water.') },
          { id: 'b8kl-r3', front: q('Vì sao kiến nằm lớp dưới của bè không chết ngộp?', 'Why do ants on the bottom layer not drown?'), back: q('Vì chúng vẫn có lớp khí mỏng bám quanh thân để thở và còn đổi chỗ luân phiên với kiến ở trên.', 'They breathe from the thin air film clinging to their bodies and take turns swapping with ants on top.') },
          { id: 'b8kl-r4', front: q('Tính thể tích bè kiến từ tổng khối lượng và khối lượng riêng bằng cách nào?', 'How do you find raft volume from total mass and density?'), back: q('Đổi tổng khối lượng từ mg ra g (chia 1 000) rồi lấy khối lượng chia cho khối lượng riêng (V = m : D).', 'Convert total mass from mg to g (divide by 1 000), then divide mass by density (V = m / D).') },
          { id: 'b8kl-r5', front: q('Gặp mảng bè kiến lửa nổi gần bờ ao thì cần làm gì?', 'What should you do if you see a fire ant raft near a pond?'), back: q('Không chạm, không khều và không lội nước; đứng xa, đi vào nhà báo người lớn; bị chích nhiều thì đi khám; khó thở, sưng mặt thì gọi cấp cứu 115 hoặc 113 ngay.', 'Never touch, poke, or wade in; step back and tell an adult; see a doctor for many stings; for trouble breathing or a swollen face, call 115 or 113 at once.') }
        ]
      },

      summary: {
        figure: { svg: D.summary(), alt: q('Sơ đồ tóm tắt: bè kiến giữ túi khí, kết xong trong khoảng 100 giây và khối lượng riêng khoảng 0,2 gam trên xăng-ti-mét khối', 'Summary diagram: ant raft trapping air, forming in about 100 seconds with density about 0.2 grams per cubic centimeter') },
        keyPoints: [
          { svg: D.kp1(), alt: q('Kiến lửa móc chân giữ lớp khí mỏng quanh thân', 'Fire ants hooking legs and trapping a thin air film'), text: q('Vỏ hơi kị nước và chân móc nhau giữ túi khí giúp bè nổi.', 'Water-repelling shells and linked legs trap air so the raft floats.') },
          { svg: D.kp2(), alt: q('Khối lượng riêng của bè kiến khoảng 0,2 gam trên xăng-ti-mét khối', 'Ant raft density around 0.2 grams per cubic centimeter'), text: q('Bè kiến lửa đỏ nghiên cứu ở Mỹ nhẹ khoảng 0,2 g/cm³.', 'US-studied red fire ant rafts average around 0.2 g/cm³.') },
          { svg: D.kp3(), alt: q('Công thức tính thể tích bằng khối lượng chia khối lượng riêng', 'Formula volume equals mass divided by density'), text: q('Đổi mg ra g rồi lấy m chia D để tính thể tích bè.', 'Convert mg to g and divide m by D for raft volume.') },
          { svg: D.ch1d(), alt: q('Kiến thợ mang theo kiến chúa, trứng và ấu trùng trên bè', 'Worker ants carrying the queen, eggs, and larvae on the raft'), text: q('Đàn mang theo chúa, trứng và ấu trùng; gặp bè kiến phải tránh xa.', 'The raft carries queen and brood; always stay away from ant rafts.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Ôn lại khái niệm quần thể, quan hệ hỗ trợ và cạnh tranh cùng loài.', 'Review populations, cooperation, and competition.') },
          { lesson: 'b8-ecological-factors', note: q('Ôn lại nhân tố sinh thái và cách sinh vật thích nghi với môi trường.', 'Review ecological factors and how organisms adapt.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'Quy Luật Tự Nhiên', verified: '2027-01-01', title: q('Kiến lửa kết bè vượt lũ', 'Fire ants raft through a flood (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=teIMQx-MoFc' },
      { kind: 'video', lang: 'en', source: 'Deep Look', verified: '2027-01-01', title: q('Bè sống của kiến lửa (tiếng Anh)', 'Fire ants turn into a life raft'), url: 'https://www.youtube.com/watch?v=cfKr6rnpakE' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
