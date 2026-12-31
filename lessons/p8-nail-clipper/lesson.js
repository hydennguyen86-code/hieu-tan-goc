/*
 * p8-nail-clipper — Cái bấm móng tay: sao ấn nhẹ mà cắt đứt được?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Wikipedia tiếng Anh, bài Compound lever (đòn bẩy kép), https://en.wikipedia.org/wiki/Compound_lever [trích]: cái bấm móng tay là đòn bẩy kép; một ví dụ tính sẵn cho thấy cần làm lực lớn gấp khoảng 8 lần, tính cả hai hàm thì còn khoảng 6 lần.
 * - One Little Part, https://www.youtube.com/watch?v=L42W0mQS1hY [đọc lời thoại, tiếng Anh]: tháo từng bộ phận cái bấm (hai hàm, đinh tán, chốt, cần, mấu tì); lợi lực khoảng sáu lần; dẫn hồ sơ bằng sáng chế cải tiến cái bấm móng tay ở Mỹ năm 1875.
 * - MangoVid, https://www.youtube.com/watch?v=iGi3tRriNI0 [đọc lời thoại, tiếng Việt]: thí nghiệm đòn bẩy với vật 1 kg và nửa kg; kìm bấm, búa nhổ đinh, xe đẩy.
 * Số gấp 8 và gấp 6 lần là của một ví dụ tính sẵn, mỗi cái bấm mỗi khác; các con số lực, chiều dài trong trò chơi và đề bài là số giả sử để luyện tập.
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

  function drawClipper(ox, oy, opts) {
    const o = opts || {};
    let s = '';
    // Two steel jaws (light gray with dark gray border) joined at tail
    s += rect(ox + 56, oy + 52, 152, 10, { rx: 4, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.8 });
    s += rect(ox + 56, oy + 32, 152, 10, { rx: 4, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.8 });
    // Curved blades at front
    s += path('M ' + (ox + 56) + ' ' + (oy + 32) + ' Q ' + (ox + 44) + ' ' + (oy + 42) + ' ' + (ox + 52) + ' ' + (oy + 46), { fill: 'none', stroke: '#475569', 'stroke-width': 2.5 });
    s += path('M ' + (ox + 56) + ' ' + (oy + 62) + ' Q ' + (ox + 44) + ' ' + (oy + 52) + ' ' + (ox + 52) + ' ' + (oy + 48), { fill: 'none', stroke: '#475569', 'stroke-width': 2.5 });
    // Tail rivet
    s += circle(ox + 194, oy + 47, 4.5, { fill: '#334155' });
    // Vertical pin near blades
    s += rect(ox + 66, oy + 12, 7, 54, { rx: 2, fill: '#334155' });
    if (o.folded) {
      // Folded flat: lever lies backward on top, orange bump points up
      s += rect(ox + 68, oy + 18, 138, 10, { rx: 4, fill: '#2563eb', stroke: '#1e3a8a', 'stroke-width': 1.6 });
      s += rect(ox + 84, oy + 8, 10, 10, { rx: 3, fill: '#f97316', stroke: '#c2410c', 'stroke-width': 1.4 });
    } else {
      // Unfolded lever angled up
      s += path('M ' + (ox + 66) + ' ' + (oy + 16) + ' L ' + (ox + 212) + ' ' + (oy + 2) + ' L ' + (ox + 214) + ' ' + (oy + 12) + ' L ' + (ox + 68) + ' ' + (oy + 24) + ' Z', {
        fill: '#2563eb', stroke: '#1e3a8a', 'stroke-width': 1.6
      });
      // Orange fulcrum bump underneath lever near pin
      s += rect(ox + 84, oy + 20, 10, 12, { rx: 3, fill: '#f97316', stroke: '#c2410c', 'stroke-width': 1.4 });
    }
    return s;
  }

  function arrowDown(x, y1, y2) {
    return line(x, y1, x, y2, { stroke: '#ea580c', 'stroke-width': 3 }) +
      path('M ' + (x - 6) + ' ' + (y2 - 8) + ' L ' + x + ' ' + y2 + ' L ' + (x + 6) + ' ' + (y2 - 8), { fill: 'none', stroke: '#ea580c', 'stroke-width': 3 });
  }

  const D = {
    hook() {
      let s = drawClipper(58, 42);
      s += same(308, 86, '?', '#dc2626', 28);
      s += lab(200, 188, 'Sao ấn nhẹ mà đứt?', 'Light press cuts?', '#334155');
      return card(s, 236);
    },

    ch1a() {
      let s = drawClipper(70, 42);
      s += lab(200, 188, 'Hai hàm và một cần', 'Two jaws and lever', '#334155');
      return card(s, 236);
    },

    ch1b() {
      let s = drawClipper(70, 48);
      s += arrowDown(272, 16, 46);
      s += circle(140, 64, 10, { fill: 'none', stroke: '#ea580c', 'stroke-width': 2.2 });
      s += lab(200, 188, 'Đòn bẩy 1: cần ấn', 'Lever 1: top bar', '#334155');
      return card(s, 236);
    },

    ch1c() {
      let s = drawClipper(70, 48);
      s += arrowDown(159, 82, 114);
      s += arrowDown(122, 104, 128);
      s += lab(200, 188, 'Mấu tì đẩy hàm trên', 'Bump pushes jaw', '#334155');
      return card(s, 236);
    },

    ch1d() {
      let s = drawClipper(70, 48);
      s += arrowDown(272, 16, 46);
      s += arrowDown(159, 82, 110);
      s += arrowDown(120, 104, 128);
      s += lab(200, 188, 'Hai đòn bẩy nối nhau', 'Two linked levers', '#334155');
      return card(s, 236);
    },

    realNum() {
      let s = '';
      s += lab(200, 30, 'Hai con số thật', 'Two real numbers', '#0f172a');
      s += rect(16, 62, 368, 58, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 86, 'Ví dụ: cần ~8×, bộ ~6×', 'Sample: bar ~8×, all ~6×', '#92400e');
      s += rect(16, 132, 368, 58, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 154, 'Bằng sáng chế Mỹ: 1875', 'US patent: 1875', '#0369a1');
      return card(s, 208);
    },

    ch2a() {
      let s = '';
      s += rect(18, 16, 364, 146, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 50, 'Bước 1: tính lực ở mấu', 'Step 1: bump force', '#0f172a');
      s += lab(200, 118, 'Bước 2: tính lực ở lưỡi', 'Step 2: blade force', '#1d4ed8');
      s += lab(200, 198, 'Nhân rồi chia từng chặng', 'Stage by stage math', '#334155');
      return card(s, 246);
    },

    ch2b() {
      let s = '';
      s += rect(16, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(103, 82, 'Lực ấn (N)', 'Press (N)', '#0f172a');
      s += rect(210, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(297, 82, 'Miệng (mm)', 'Gap (mm)', '#0f172a');
      s += lab(200, 186, 'Xét đủ hai cột', 'Check both rules', '#334155');
      return card(s, 236);
    },

    summary() {
      let s = '';
      s += rect(8, 26, 138, 110, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(77, 78, '2 đòn bẩy', '2 levers', '#92400e');
      s += rect(152, 26, 120, 110, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(212, 78, 'Bộ ~6×', 'Set ~6×', '#0369a1');
      s += rect(278, 26, 114, 110, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.8 });
      s += same(335, 86, '1875', '#166534', 24);
      s += lab(200, 186, 'Đòn bẩy kép nối nhau', 'Linked double lever', '#334155');
      return card(s, 236);
    },

    figC1() {
      let s = drawClipper(70, 44, { folded: true });
      s += lab(200, 188, 'Gập phẳng sao khó cắt?', 'Flat bar fails why?', '#1d4ed8');
      return card(s, 236);
    },

    figC2() {
      let s = '';
      s += rect(22, 26, 98, 24, { rx: 4, fill: '#2563eb' });
      s += same(71, 84, '3', '#0f172a', 22);
      s += rect(136, 26, 114, 24, { rx: 4, fill: '#2563eb' });
      s += same(193, 84, '4', '#0f172a', 22);
      s += rect(266, 26, 118, 24, { rx: 4, fill: '#2563eb' });
      s += same(325, 84, '5', '#0f172a', 22);
      s += lab(200, 140, 'Chiều dài cần (cm)', 'Lever length (cm)', '#334155');
      s += lab(200, 198, 'Cách thử nào chắc?', 'Which test fits?', '#1d4ed8');
      return card(s, 246);
    },

    figP1() {
      let s = '';
      s += rect(26, 30, 152, 92, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += path('M 72 52 L 102 96 L 132 52', { fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += rect(222, 30, 152, 92, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(266, 52, 64, 44, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += lab(200, 188, 'Cùng lực sao khác?', 'Same force differs?', '#1d4ed8');
      return card(s, 236);
    },

    figP2() {
      let s = drawClipper(66, 36);
      s += lab(200, 142, '15 N → 90 N', '15 N → 90 N', '#0f172a');
      s += lab(200, 196, 'An nhầm ở đâu?', 'Where is error?', '#1d4ed8');
      return card(s, 244);
    },

    figP3() {
      let s = '';
      s += path('M 74 38 L 298 60 L 298 72 L 74 50 Z', { fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 1.8 });
      s += path('M 74 106 L 298 84 L 298 72 L 74 94 Z', { fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 1.8 });
      s += circle(282, 72, 4.5, { fill: '#334155' });
      s += lab(200, 138, 'Hàm bằng kẽm mềm', 'Soft zinc jaws', '#334155');
      s += lab(200, 192, 'Bấm xong sẽ ra sao?', 'What happens next?', '#1d4ed8');
      return card(s, 240);
    },

    figP4() {
      let s = '';
      s += rect(10, 22, 184, 114, { rx: 8, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 1.8 });
      s += lab(102, 54, 'Cần: 10 N', 'Bar: 10 N', '#1e3a8a');
      s += lab(102, 100, '40 và 5 mm', '40 and 5 mm', '#0f172a');
      s += rect(206, 22, 184, 114, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(298, 54, 'Hàm: ? N', 'Jaw: ? N', '#92400e');
      s += lab(298, 100, '45 và 60 mm', '45 and 60 mm', '#0f172a');
      s += lab(200, 186, 'Lưỡi ép mấy N?', 'Blade force (N)?', '#1d4ed8');
      return card(s, 236);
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
      s += rect(12, 12, 376, 56, { rx: 6, fill: '#e2e8f0' });
      s += lab(62, 36, 'Loại', 'Type', '#0f172a');
      s += lab(182, 36, 'Ấn (N)', 'Press (N)', '#0f172a');
      s += lab(312, 36, 'Mở (mm)', 'Gap (mm)', '#0f172a');
      s += rect(12, 74, 376, 206, { rx: 6, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.4 });
      const rows = [
        ['A', '5', '1'],
        ['B', '40', '6'],
        ['C', '10', '4'],
        ['D', '30', '2']
      ];
      rows.forEach((r, i) => {
        const y = 112 + i * 48;
        s += same(62, y, r[0], '#0f172a', 22);
        s += same(182, y, r[1], '#334155', 22);
        s += same(312, y, r[2], '#334155', 22);
      });
      s += lab(200, 310, 'Chọn cái nào cho bà?', 'Which fits Grandma?', '#1d4ed8');
      return card(s, 358);
    },

    figA1() {
      let s = '';
      s += rect(22, 32, 162, 92, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(52, 66, 102, 8, { fill: '#475569' });
      s += rect(52, 82, 102, 8, { fill: '#475569' });
      s += rect(92, 74, 24, 8, { fill: '#fef08a' });
      s += rect(216, 32, 162, 92, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(246, 70, 102, 16, { fill: '#475569' });
      s += lab(200, 188, 'Nghi gì, kiểm sao?', 'How to test?', '#1d4ed8');
      return card(s, 236);
    },

    figA2() {
      let s = '';
      s += rect(36, 48, 134, 18, { rx: 4, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 1.8 });
      s += same(103, 104, '1×', '#92400e', 24);
      s += rect(230, 38, 134, 38, { rx: 4, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 1.8 });
      s += line(230, 57, 364, 57, { stroke: '#b45309', 'stroke-width': 1.6 });
      s += same(297, 104, '2×', '#92400e', 24);
      s += lab(200, 188, 'So sao công bằng?', 'Fair test?', '#1d4ed8');
      return card(s, 236);
    },

    figA3() {
      let s = '';
      s += rect(20, 30, 164, 108, { rx: 8, fill: '#fef2f2', stroke: '#dc2626', 'stroke-width': 1.8 });
      s += lab(102, 82, 'Dây điện', 'Power cord', '#991b1b');
      s += rect(216, 30, 164, 108, { rx: 8, fill: '#f1f5f9', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(298, 82, 'Cái bấm', 'Clipper', '#334155');
      s += lab(200, 192, 'Con nói gì với em?', 'What to say?', '#1d4ed8');
      return card(s, 240);
    },

    kp1() {
      let s = drawClipper(70, 36);
      s += lab(200, 178, 'Hai đòn bẩy nối nhau', 'Two linked levers', '#334155');
      return card(s, 226);
    },

    kp2() {
      let s = '';
      s += rect(24, 30, 352, 98, { rx: 10, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 74, 'Ví dụ ~6× · Mỹ 1875', 'Sample ~6× · US 1875', '#92400e');
      s += lab(200, 174, 'Hai con số có nguồn', 'Two sourced facts', '#334155');
      return card(s, 224);
    },

    kp3() {
      let s = '';
      s += lab(200, 68, 'Tính lực qua hai chặng', 'Compute two stages', '#0f172a');
      s += lab(200, 134, 'Đọc đủ hai cột bảng', 'Read both columns', '#475569');
      return card(s, 184);
    }
  };

  KL.registerLesson({
    id: 'p8-nail-clipper',
    version: 1,
    minutes: 30,
    subject: 'physics',
    grade: 8,
    title: q('Cái bấm móng tay: sao ấn nhẹ mà cắt đứt được?', 'Nail clippers: how does a light press cut so well?'),
    summary: q(
      'Bài mở rộng Moment lực và Đòn bẩy: tay bà yếu mở nắp chai không nổi, vậy mà ấn nhẹ cái bấm móng tay lại đứt gọn vì sao?',
      'Torque & Levers extension: why does a tiny nail clipper cut cleanly with a light thumb press even when gripping the jaws directly fails?'
    ),
    terms: [
      q('đòn bẩy', 'lever'),
      q('điểm tựa', 'fulcrum'),
      q('cánh tay đòn', 'lever arm'),
      q('áp suất', 'pressure')
    ],
    steps: {
      hook: {
        scenario: q(
          'Chiều chủ nhật, bà nội ngồi thềm cắt móng tay. Tay bà yếu, mở nắp chai nước còn không nổi, vậy mà bấm "tách" một cái là móng đứt gọn. Con thử lấy hai ngón tay kẹp hai lưỡi bấm lại cho khít, không dùng tới cái cần, kẹp đỏ tay mà móng không đứt.',
          'On Sunday afternoon, Grandma trims her nails on the steps. Her hands are too weak to twist open a water bottle, yet one light click cuts cleanly. You try pinching the two blades shut without the lever, hurting your fingers without cutting.'
        ),
        prompt: q('Cái cần nhỏ xíu phía trên có gì đặc biệt mà làm ngón tay ấn nhẹ vẫn cắt đứt gọn được?', 'What is so special about that tiny lever on top that lets a light press cut cleanly?'),
        figure: { svg: D.hook(), alt: q('Cái bấm móng tay gồm hai hàm thép, chốt đứng, cần xanh dương và dấu hỏi', 'Nail clipper showing two steel jaws, vertical pin, blue lever, and a question mark') },
        options: [
          { text: q('Cần chứa sẵn một lò xo xoắn nhỏ bật mạnh ra khi ngón cái vừa chạm vào', 'The lever hides a coiled spring that snaps shut as soon as your thumb touches it') },
          { text: q('Cần nối với hàm thành hai đòn bẩy liên tiếp giúp nhân lớn lực ép lên lưỡi', 'The lever and upper jaw form two linked levers that multiply force at the blades') },
          { text: q('Cần làm bằng nam châm mạnh hút hai lưỡi thép dính chặt vào nhau cực nhanh', 'The lever is a strong magnet that pulls the two steel blades together very quickly') },
          { text: q('Cần chỉ giúp cầm chắc tay hơn còn cắt đứt hoàn toàn nhờ hai lưỡi thật bén', 'The lever only improves grip while cutting depends completely on sharp blades alone') }
        ],
        answer: 1,
        reveal: q(
          'Cái bấm móng tay giấu liền hai đòn bẩy nối nhau: cần trên nhân lực ngón tay qua mấu tì sát chốt, rồi truyền xuống hàm trên để ép hai lưỡi lại.',
          'A nail clipper links two levers in a row: the top lever multiplies thumb force through its bump near the pin, then passes it to the upper jaw.'
        )
      },

      explore: {
        intro: q(
          'Thử đoán trước khi xem kết quả ở hai trò nhỏ dưới đây. Các con số lực trong trò 1 là số giả sử để con luyện so sánh.',
          'Predict before checking results in the two mini-games below. Force values in Game 1 are assumed values for practice.'
        ),
        widget: 'p8-nail-clipper/lab',
        tasks: [
          { id: 'p8oc-t1', auto: true, text: q('Trò "Lưỡi ép mạnh hơn hay nhẹ hơn?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "Stronger or weaker jaw squeeze?": get 4 cases right on the first try.') },
          { id: 'p8oc-t2', auto: true, text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "What does this clue say?": get 4 cases right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao ngón cái ấn nhẹ mà hai lưỡi cắt đứt được móng cứng?', 'Why can a light thumb press drive the blades through a hard nail?'),
            items: [
              { svg: D.ch1a(), alt: q('Cái bấm móng tay gồm hai hàm thép dính nhau ở đuôi và một cần xanh dương phía trên', 'Nail clipper with two steel jaws joined at the tail and a blue lever on top'), text: q('Cái bấm có hai hàm thép dính nhau ở đuôi bằng đinh tán và một cái cần nằm trên.', 'A nail clipper has two steel jaws riveted at the tail plus a top lever.') },
              { svg: D.ch1b(), alt: q('Cần xanh dương xoay quanh đầu chốt khi ngón tay ấn ở đầu xa', 'Blue lever pivoting around the pin top as the thumb presses the far end'), text: q('Cần là đòn bẩy thứ nhất: xoay quanh đầu chốt, ngón tay ấn ở đầu xa có cánh tay đòn lớn.', 'The lever is lever 1: it pivots on the pin while your thumb pushes the far end.') },
              { svg: D.ch1c(), alt: q('Mấu tì màu cam ngay sát chốt đè mạnh xuống hàm trên', 'Orange bump right beside the pin pushing down hard on the upper jaw'), text: q('Ngay sát chốt có mấu tì đè xuống hàm trên, tạo lực lớn hơn nhiều lực tác dụng của ngón tay.', 'A bump right beside the pin presses the upper jaw with much greater force than your thumb.') },
              { svg: D.ch1d(), alt: q('Hai đòn bẩy nối tiếp đưa lực từ ngón tay qua mấu tì xuống hai lưỡi cắt', 'Two linked levers passing force from thumb through the bump down to the blades'), text: q('Hàm trên là đòn bẩy thứ hai xoay quanh đinh tán; ví dụ tính sẵn, cả bộ gấp khoảng 6 lần.', 'The upper jaw is lever 2 pivoting on the tail rivet; in one worked example, total gain is about 6×.') }
            ]
          },
          {
            type: 'figure',
            svg: D.realNum(),
            alt: q('Hai số thật: một ví dụ tính sẵn cần gấp khoảng 8 lần, cả bộ khoảng 6 lần; bằng sáng chế cải tiến ở Mỹ năm 1875', 'Two real numbers: worked example lever about 8x and whole clipper about 6x; US patent 1875')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Đứt được chỉ nhờ lưỡi thật bén?” Không: kẹp tay trực tiếp không qua cần thì chính lưỡi ấy cũng không cắt nổi.', '“Does it cut only because blades are sharp?” No: pinching those exact blades by hand without the lever cannot cut.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Cái cần gắn lên chỉ để cầm cho dễ?” Không: cần là đòn bẩy thứ nhất nhận lực ngón tay và nhân lớn lực ép.', '“Is the lever just a handy handle?” No: it is the first lever that multiplies your thumb force.')
          },
          {
            type: 'check',
            question: {
              id: 'p8oc-c1',
              type: 'mcq',
              kind: 'explain',
              skill: 'p8-oc-why',
              prompt: q(
                'Giả sử em Tí lấy cái bấm còn gập phẳng, quên lật cần lên, cứ thế bóp hoài mà móng không đứt. Vì sao?',
                'Suppose Ti grabs a nail clipper still folded flat, forgets to flip the lever up, and squeezes without cutting. Why?'
              ),
              figure: { svg: D.figC1(), alt: q('Cái bấm móng tay còn gập phẳng với mấu tì cam hướng lên trên', 'Folded flat nail clipper with the orange bump facing upward') },
              options: [
                {
                  text: q('Lúc gập, mấu tì quay lên trên không đè vô hàm sát chốt nên cần chưa làm đòn bẩy', 'When folded, the bump faces up and misses the jaw near the pin so the lever cannot work'),
                  correct: true,
                  feedback: q('Khi chưa lật cần, mấu tì chĩa lên trời chứ không tì xuống hàm trên, nên ngón tay chỉ bóp thẳng hai hàm.', 'While folded, the bump points upward instead of pressing the upper jaw, so no lever action happens.')
                },
                {
                  text: q('Lúc gập phẳng, hai lưỡi cắt bị khoá chốt an toàn ở bên trong nên không thể khép lại', 'When folded flat, an internal safety lock blocks the two steel blades from closing together'),
                  correct: false,
                  feedback: q('Nếu hai lưỡi bị khoá thì Tí có bóp cho chúng nhúc nhích được không? Trên hình có cái khoá nào không?', 'If the blades were locked, could they move at all? Is there any lock in the picture?')
                },
                {
                  text: q('Lúc gập phẳng, đinh tán ở đuôi bị lỏng ra nên hai hàm thép không truyền lực xuống lưỡi', 'When folded flat, the tail rivet loosens so the steel jaws stop passing force to the blades'),
                  correct: false,
                  feedback: q('Đinh tán ở đuôi đóng chặt cố định — việc gập cần ở phía trên có làm lỏng đinh tán không?', 'The tail rivet is fixed tight—does folding the top lever loosen the rivet?')
                },
                {
                  text: q('Lúc gập phẳng, cánh tay đòn từ tay tới lưỡi bị đảo chiều làm lực đẩy hai lưỡi tách xa ra', 'When folded flat, the lever arm reverses direction and pushes the two steel blades farther apart'),
                  correct: false,
                  feedback: q('Lúc bóp, con thấy hai lưỡi lại gần nhau hay xa nhau ra?', 'When you squeeze, do the blades come closer or move apart?')
                }
              ],
              hint: q('Con so cái bấm lúc gập với lúc lật cần lên: thứ gì đổi chỗ, và lúc này nó có chạm hàm trên không?', 'Compare the clipper folded and set up: what changed place, and does it touch the upper jaw now?'),
              explain: q(
                'Khi gập phẳng, mấu tì quay lên trên không đè xuống hàm trên sát chốt. Vì vậy cái cần chưa làm việc như đòn bẩy thứ nhất để nhân lực ngón tay.',
                'When folded flat, the bump points upward instead of pressing the upper jaw near the pin. The top bar therefore cannot act as the first lever.'
              )
            }
          },
          {
            type: 'chain',
            title: q('Tính lực qua hai đòn bẩy nối nhau và đọc bảng chọn cái bấm', 'Calculating force through two linked levers and reading a clipper table'),
            items: [
              { svg: D.ch2a(), alt: q('Hai bước tính lực: tính lực ở mấu tì rồi tính lực ép ở lưỡi', 'Two calculation steps: find bump force first, then blade force'), text: q('Tính từng đòn bẩy một: tìm lực mấu tì đè xuống hàm trước, rồi từ đó tìm lực ép ở lưỡi.', 'Solve one lever at a time: find the bump force on the jaw first, then find the blade force.') },
              { svg: D.ch2b(), alt: q('Hai cột tiêu chí bảng: lực tay phải ấn và độ rộng miệng mở', 'Two table criteria: required thumb press force and blade opening width'), text: q('Khi chọn cái bấm từ bảng, đối chiếu đồng thời cột lực tay phải ấn và cột miệng mở rộng.', 'When picking a clipper from a table, check both required press force and jaw opening width.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Lưỡi bấm bén, không đưa vô miệng, vô da hay gần mắt; không cắt dây điện, dây kẽm; dùng xong gập lại, cất xa em nhỏ.', 'Blades are sharp—keep away from mouth, skin, and eyes; never cut wires; fold shut and store out of young kids’ reach.')
          },
          {
            type: 'check',
            question: {
              id: 'p8oc-c2',
              type: 'mcq',
              kind: 'real-world',
              skill: 'p8-oc-act',
              prompt: q(
                'Giả sử nhóm con muốn biết cần dài hơn có làm tay ấn nhẹ hơn không. Cách kiểm tra nào chắc chắn nhất?',
                'Suppose your group wants to test if a longer lever makes pressing easier. Which test is most reliable?'
              ),
              figure: { svg: D.figC2(), alt: q('Ba cần dài 3, 4, 5 cm cạnh nhau kèm câu hỏi cách thử nào chắc', 'Three levers of 3, 4, and 5 cm side by side asking which test is reliable') },
              options: [
                {
                  text: q('Bấm thử hai cái bấm khác nhau ngoài tiệm, thấy cái cần dài nhẹ tay hơn là đủ kết luận cho mọi cái bấm khác', 'Press two different clippers in a shop, feel that the long-lever one is lighter, and conclude it holds for all'),
                  correct: false,
                  feedback: q('Hai cái bấm khác nhau có thể khác cả độ cứng hàm và độ bén lưỡi — sao biết nhẹ hơn do cần dài?', 'Two different clippers may also differ in jaw stiffness or sharpness—how isolate lever length?')
                },
                {
                  text: q('Dùng cần dài cắt tờ giấy mỏng, dùng cần ngắn cắt miếng bìa dày rồi so sánh lực bấm hai bên', 'Use the long lever on thin paper and the short lever on thick cardboard, then compare force'),
                  correct: false,
                  feedback: q('Nếu vừa đổi chiều dài cần vừa đổi độ dày vật cắt thì kết quả có công bằng không?', 'If both lever length and material thickness change, is the comparison fair?')
                },
                {
                  text: q('Một cái bấm gắn lần lượt cần 3, 4, 5\u00A0cm, cắt cùng bìa, treo quả nặng tăng dần tới đứt, làm 3 lần', 'One clipper with 3, 4, 5\u00A0cm levers on the same card, hang weights until cut, repeat 3 times'),
                  correct: true,
                  feedback: q('Giữ nguyên thân bấm và loại bìa, chỉ đổi độ dài cần rồi đo bằng quả nặng lặp 3 lần cho kết quả chắc chắn.', 'Keeping the same body and card while varying only lever length and measuring weights 3 times gives fair data.')
                },
                {
                  text: q('Hỏi cô bán hàng ở tiệm xem cái bấm cần dài hay cái bấm cần ngắn bán chạy hơn trong tháng này', 'Ask the shopkeeper whether long-lever or short-lever clippers sold more units this month'),
                  correct: false,
                  feedback: q('Món hàng bán chạy hơn có đo được lực tay cần ấn là bao nhiêu niutơn không?', 'Does knowing which model sells more measure the pressing force in newtons?')
                }
              ],
              hint: q('Để chỉ kiểm ảnh hưởng của độ dài cần, cần giữ nguyên những thứ gì và đo lực bằng cách nào khách quan?', 'To isolate lever length alone, what must stay identical and how can you measure force objectively?'),
              explain: q(
                'Thử công bằng giữ nguyên cùng một cái bấm và cùng loại bìa, lần lượt gắn ba cần dài 3, 4, 5\u00A0cm, treo quả nặng tăng dần ở đầu cần tới khi bìa đứt và lặp 3 lần.',
                'A fair test uses one clipper body and the same cardboard, swaps 3, 4, and 5\u00A0cm levers, hangs increasing weights at the tip until cut, and repeats 3 times.'
              )
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p8oc-p1',
            type: 'mcq',
            kind: 'connect',
            skill: 'p8-oc-why',
            prompt: q(
              'Giả sử hai cái bấm ép xuống cùng một lực; cái có lưỡi mài mỏng cắt ngọt, cái lưỡi cùn chỉ làm móng bẹp. Vì sao?',
              'Suppose two clippers squeeze with the exact same force; the thin-edged blade cuts cleanly while the blunt blade only dents the nail. Why?'
            ),
            figure: { svg: D.figP1(), alt: q('Lưỡi mài mỏng bên trái so với lưỡi dày cùn bên phải cùng một lực ép', 'Thin sharp blade edge on the left compared to thick blunt edge on the right') },
            options: [
              {
                text: q('Cái lưỡi mỏng làm tăng cánh tay đòn của hàm trên nên lực ép xuống móng lớn hơn hẳn', 'The thin blade increases the upper jaw’s lever arm so downward force grows much larger'),
                correct: false,
                feedback: q('Đề đã cho hai cái bấm ép xuống cùng một lực — vậy có phải do lực ép khác nhau không?', 'The prompt states both squeeze with the same force—so can a larger force be the reason?')
              },
              {
                text: q('Cùng lực tác dụng nhưng diện tích bị ép nhỏ hơn nên áp suất lên móng lớn hơn nhiều', 'The same force over a much smaller contact area produces far greater pressure on the nail'),
                correct: true,
                feedback: q('Diện tích tiếp xúc ở mép lưỡi mỏng rất nhỏ nên cùng một lực ép sẽ tạo ra áp suất đủ lớn để cắt đứt.', 'A tiny contact area on the thin edge concentrates the same force into high pressure that cuts.')
              },
              {
                text: q('Lưỡi mài mỏng nhẹ hơn nên rơi xuống nhanh hơn và tự đâm xuyên qua lớp móng cứng', 'The thin blade weighs less so it drops faster and pierces straight through the hard nail'),
                correct: false,
                feedback: q('Lưỡi có rơi tự do không, hay nó gắn chặt vào hàm và chỉ đi khi tay ấn?', 'Does the blade fall freely, or is it fixed to the jaw and moves only when you press?')
              },
              {
                text: q('Lưỡi cùn tạo ra ma sát quá lớn giữ chặt móng lại khiến hai hàm không thể khép hết cỡ', 'The blunt blade creates too much friction against the nail so the jaws cannot close fully'),
                correct: false,
                feedback: q('Nếu ma sát giữ móng lại thì móng có bị bẹp không? Con so mép của hai lưỡi xem khác nhau ở đâu?', 'If friction held the nail, would it be flattened? Compare the two blade edges: how do they differ?')
              }
            ],
            hint: q('Đề cho thứ gì giống nhau ở hai cái bấm, thứ gì khác? Bài Áp suất nói gì về hai thứ đó?', 'What is the same for both clippers and what differs? What did the Pressure lesson say about those two?'),
            explain: q(
              'Áp suất bằng lực ép chia cho diện tích bị ép. Cùng một lực, lưỡi mài mỏng có diện tích tiếp xúc rất nhỏ nên tạo áp suất lớn hơn nhiều lưỡi cùn và cắt ngọt.',
              'Pressure equals force divided by area. With equal force, the thin edge has a tiny contact area, producing far greater pressure than a blunt edge.'
            )
          },
          {
            id: 'p8oc-p2',
            type: 'mcq',
            kind: 'find-error',
            skill: 'p8-oc-why',
            prompt: q(
              'Bạn An nói: "Ngón tay ấn 15\u00A0N mà lưỡi ép tới 90\u00A0N, vậy cái bấm tự sinh thêm công nên khỏi tốn sức." An nhầm ở đâu?',
              'An says: "My thumb presses 15\u00A0N and the blades squeeze 90\u00A0N, so the clipper creates free work without effort." Where is An wrong?'
            ),
            figure: { svg: D.figP2(), alt: q('Cái bấm móng tay kèm nhãn 15 N sang 90 N và câu hỏi An nhầm ở đâu', 'Nail clipper labeled 15 N to 90 N asking where An is mistaken') },
            options: [
              {
                text: q('Cái bấm không hề làm tăng lực ép, lực ở lưỡi lúc nào cũng đúng bằng 15\u00A0N như tay ấn', 'The clipper never multiplies force; blade force always stays equal to the 15\u00A0N thumb press'),
                correct: false,
                feedback: q('Đề đã đo được 90\u00A0N ở lưỡi; vậy lực có tăng thật không? An nhầm ở chữ nào khác?', 'The question measured 90\u00A0N at the blades; so did the force really grow? Which other word is wrong?')
              },
              {
                text: q('Lực tăng lên là do thép tự co rút lại chứ không liên quan tới chuyện ấn ngón tay xuống', 'The extra force comes from steel shrinking on its own rather than from pressing the lever'),
                correct: false,
                feedback: q('Nếu không ấn ngón tay xuống cần thì hai lưỡi có tự ép mạnh 90\u00A0N được không?', 'Without your thumb pressing the lever down, can the blades squeeze with 90\u00A0N?')
              },
              {
                text: q('Lưỡi chỉ ép mạnh 90\u00A0N ở lần bấm đầu tiên rồi những lần sau lực sẽ giảm dần về 15\u00A0N', 'The blades only reach 90\u00A0N on the first clip and then fade back to 15\u00A0N afterward'),
                correct: false,
                feedback: q('Giữa lần bấm đầu và lần bấm thứ mười, cần với hàm có đổi chiều dài không?', 'Between the first press and the tenth, do the lever and jaw change length?')
              },
              {
                text: q('Ngón tay phải ấn quãng đường dài hơn lưỡi nhiều lần; lợi về lực thì thiệt về đường đi', 'The thumb must travel much farther than the blades; gaining force always trades away distance'),
                correct: true,
                feedback: q('Đòn bẩy không tự sinh thêm công: lực ép tăng bao nhiêu lần thì quãng đường ngón tay ấn phải dài hơn ít nhất bấy nhiêu lần.', 'Levers never create extra work: multiplying force means the thumb must move proportionally farther.')
              }
            ],
            hint: q('Công gồm có lực và một thứ nữa. Con đo thử thứ đó ở đầu cần và ở lưỡi xem có bằng nhau không?', 'Work needs force and one more thing. Is that thing equal at the lever tip and at the blades?'),
            explain: q(
              'Cái bấm không tự sinh thêm công. Ngón tay ở đầu cần phải đi một quãng đường dài hơn nhiều lần độ khép của hai lưỡi: lợi về lực bao nhiêu thì thiệt về đường đi bấy nhiêu.',
              'A clipper does not create free work. Your thumb moves many times farther than the blades close: what you gain in force, you pay in distance.'
            )
          },
          {
            id: 'p8oc-p3',
            type: 'mcq',
            kind: 'what-if',
            skill: 'p8-oc-why',
            prompt: q(
              'Giả sử hai hàm cái bấm làm bằng kẽm mềm, bẻ đâu nằm đó. Bấm xong một cái thì chuyện gì xảy ra, vì sao?',
              'Suppose both jaws of a clipper were made of soft zinc that stays bent wherever pushed. After one press, what happens and why?'
            ),
            figure: { svg: D.figP3(), alt: q('Hai hàm bằng kẽm mềm lúc chưa bấm, hai lưỡi còn hở', 'Two soft zinc jaws before the press, with the blades still apart') },
            options: [
              {
                text: q('Hai lưỡi không tự hở ra lại vì kẽm mềm không đàn hồi như thép, phải kéo tay ra', 'The blades stay shut because soft zinc lacks steel’s elasticity and must be pried open'),
                correct: true,
                feedback: q('Hàm thép có tính đàn hồi nên tự bật mở khi thả tay, còn kẽm mềm bị cong giữ nguyên trạng thái khép.', 'Steel jaws spring back elastically when released, whereas soft zinc stays permanently bent shut.')
              },
              {
                text: q('Hai lưỡi bật mở rộng gấp đôi vì kẽm nhẹ hơn thép', 'The blades spring open twice as wide because zinc is light'),
                correct: false,
                feedback: q('Con bẻ cong một sợi kẽm rồi thả tay ra: sợi kẽm làm gì?', 'Bend a zinc wire and let go: what does the wire do?')
              },
              {
                text: q('Hai hàm sẽ gãy vụn ngay lập tức thành nhiều mảnh nhỏ vì kẽm không chịu được lực ấn', 'Both jaws immediately shatter into tiny brittle pieces because zinc cannot take any press'),
                correct: false,
                feedback: q('Bẻ một sợi kẽm mềm thì nó vỡ vụn như thuỷ tinh không?', 'When you bend a soft zinc wire, does it shatter like glass?')
              },
              {
                text: q('Cần xanh phía trên sẽ tự kéo mạnh hàm kẽm mở toang ra lại nhờ có đinh tán ở đuôi', 'The top blue lever automatically pulls the zinc jaw wide open again using the tail rivet'),
                correct: false,
                feedback: q('Cần chỉ đè xuống hàm trên chứ có móc kéo hàm trên lên lại được không?', 'The top lever only pushes downward—does it pull the upper jaw back up?')
              }
            ],
            hint: q('Con so một sợi kẽm mềm với một cây thước thép mỏng: uốn cong rồi thả ra, mỗi thứ ra sao?', 'Compare a soft wire with a thin steel ruler: bend each and let go. What does each one do?'),
            explain: q(
              'Hai hàm thép có tính đàn hồi nên khi thả tay chúng tự bật hở lại. Nếu làm bằng kẽm mềm bẻ đâu nằm đó thì hai lưỡi sẽ khép luôn, phải lấy tay kéo ra.',
              'Steel jaws are elastic and spring back open on release. Made of soft zinc that stays bent, the blades remain shut until pulled apart by hand.'
            )
          },
          {
            id: 'p8oc-p4',
            type: 'numeric',
            kind: 'compute',
            skill: 'p8-oc-act',
            prompt: q(
              'Giả sử tay ấn 10\u00A0N cách chốt 40\u00A0mm; mấu tì cách chốt 5\u00A0mm, đè hàm trên cách đinh tán 45\u00A0mm, lưỡi cách đinh tán 60\u00A0mm. Lưỡi ép mấy niutơn? (Bỏ qua lực uốn hàm.)',
              'Suppose a thumb presses 10\u00A0N at the lever tip, 40\u00A0mm from the pin; the bump is 5\u00A0mm from the pin. It pushes the jaw 45\u00A0mm from the rivet; blades are 60\u00A0mm out. Blade force (N)?'
            ),
            figure: { svg: D.figP4(), alt: q('Sơ đồ hai chặng: cần 10 N với cánh tay đòn 40 và 5 mm; hàm với 45 và 60 mm', 'Two-stage force diagram: lever 10 N with arms 40 and 5 mm; jaw with arms 45 and 60 mm') },
            answer: 60,
            tolerance: 0,
            unit: q('N', 'N'),
            commonErrors: [
              { value: 80, feedback: q('80\u00A0N mới là lực mấu tì đè xuống hàm trên sau đòn bẩy thứ nhất — con đã tính tiếp qua hàm trên tới lưỡi chưa?', '80\u00A0N is only the bump force after lever 1—did you carry it through the upper jaw to the blades?') },
              { value: 1.25, feedback: q('Mấu tì sát chốt hơn tay; vậy lực ở mấu tì phải lớn hơn hay nhỏ hơn 10\u00A0N?', 'The bump is closer to the pin than your thumb; should its force be more or less than 10\u00A0N?') },
              { value: 400, feedback: q('400 là moment lực ở phía tay; muốn ra lực ở mấu tì thì con còn phải làm gì với nó?', '400 is the moment on the thumb side; what must you still do to get the force at the bump?') }
            ],
            hint: q('Có mấy đòn bẩy? Mỗi đòn bẩy quay quanh điểm nào, và lực nào của cái đầu truyền sang cái sau?', 'How many levers are there? Where does each one turn, and which force passes from the first to the second?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: ở mỗi đòn bẩy, lực nào nằm gần điểm tựa hơn, và nó phải lớn hơn hay nhỏ hơn?', 'Not yet. For each lever ask: which force sits closer to the pivot, and should it be larger or smaller?'),
            explain: q(
              'Qua cần: lực ở mấu tì là 10 × 40 : 5 = 80\u00A0N. Qua hàm trên: lực ép ở lưỡi là 80 × 45 : 60 = 60\u00A0N.',
              'Through the lever: bump force = 10 × 40 / 5 = 80\u00A0N. Through the upper jaw: blade force = 80 × 45 / 60 = 60\u00A0N.'
            )
          },
          {
            id: 'p8oc-p5',
            type: 'order',
            kind: 'explain',
            skill: 'p8-oc-act',
            prompt: q(
              'Sắp đúng thứ tự 5 chặng của một lần sử dụng cái bấm móng tay.',
              'Arrange the 5 stages of one nail-clipping cycle in the right order.'
            ),
            figure: { svg: D.figP5(), alt: q('Năm ô số trống từ 1 tới 5 để sắp năm chặng của một lần bấm', 'Five blank numbered boxes 1 to 5 for ordering one clipping cycle') },
            items: [
              { text: q('Xoay cần lên và lật cho mấu tì úp xuống', 'Swing the lever up and flip the bump downward') },
              { text: q('Đặt mép móng vô giữa hai lưỡi', 'Place the nail edge between the two blades') },
              { text: q('Ngón cái ấn đầu cần xuống', 'Press the tip of the lever down with your thumb') },
              { text: q('Mấu tì đè hàm trên, hai lưỡi khép lại', 'The bump pushes the upper jaw so the blades close') },
              { text: q('Thả tay, hai hàm tự bật hở ra', 'Release the lever so the jaws spring back open') }
            ],
            hint: q('Con thử làm động tác bấm bằng tay không: chuyện này xong rồi thì chuyện nào mới làm được?', 'Mime one clip with an empty hand: once this is done, what can be done next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Lật cần cho mấu tì úp xuống trước, đặt mép móng vào giữa hai lưỡi, ấn đầu cần để mấu tì ép hai lưỡi khép lại, rồi thả tay cho hai hàm tự bật hở.',
              'Flip the lever so the bump faces down, place the nail between the blades, press the tip so the bump closes the jaws, and release so they spring open.'
            )
          },
          {
            id: 'p8oc-p6',
            type: 'mcq',
            kind: 'real-world',
            skill: 'p8-oc-act',
            prompt: q(
              'Giả sử bảng nêu 4 cái bấm: ấn 5 tới 40\u00A0N, miệng mở 1 tới 6\u00A0mm. Chọn cho bà nội: ấn không quá 15\u00A0N và miệng mở ít nhất 3\u00A0mm. Chọn cái nào?',
              'Suppose the table lists 4 clippers: press 5 to 40\u00A0N, jaw gap 1 to 6\u00A0mm. For Grandma: press at most 15\u00A0N and gap at least 3\u00A0mm. Which fits?'
            ),
            figure: { svg: D.figP6(), alt: q('Bảng bốn cái bấm A, B, C, D với cột lực ấn niutơn và độ rộng miệng mở milimét', 'Table of four clippers A, B, C, D showing press force in N and jaw gap in mm') },
            options: [
              {
                text: q('Cái A vì chỉ cần ấn 5\u00A0N, nhẹ tay nhất trong cả bốn cái', 'Clipper A because 5\u00A0N is the lightest press of all four'),
                correct: false,
                feedback: q('Cái A có miệng mở chỉ 1\u00A0mm — có đạt yêu cầu mở ít nhất 3\u00A0mm không?', 'Clipper A opens only 1\u00A0mm—does it meet the 3\u00A0mm minimum gap?')
              },
              {
                text: q('Cái B vì miệng mở 6\u00A0mm rộng nhất, dễ đặt móng dày vào', 'Clipper B because a 6\u00A0mm gap is widest for thick nails'),
                correct: false,
                feedback: q('Cái B cần ấn tới 40\u00A0N — có đạt yêu cầu ấn không quá 15\u00A0N cho tay bà không?', 'Clipper B needs 40\u00A0N—does that stay within the 15\u00A0N limit for Grandma?')
              },
              {
                text: q('Cái C vì ấn 10\u00A0N và miệng mở 4\u00A0mm đạt cả hai yêu cầu', 'Clipper C because 10\u00A0N press and 4\u00A0mm gap pass both rules'),
                correct: true,
                feedback: q('Cái C cần ấn 10\u00A0N (không quá 15\u00A0N) và miệng mở 4\u00A0mm (ít nhất 3\u00A0mm).', 'Clipper C needs 10\u00A0N (within 15\u00A0N) and opens 4\u00A0mm (at least 3\u00A0mm).')
              },
              {
                text: q('Cái D vì cả lực ấn lẫn độ rộng miệng mở đều ở mức vừa phải', 'Clipper D because both its press force and jaw gap are moderate'),
                correct: false,
                feedback: q('Con so từng số của cái D với hai yêu cầu: số nào đạt?', 'Compare each number of clipper D with the two needs: which one passes?')
              }
            ],
            hint: q('Bà nội cần mấy điều? Cái nào qua được hết các điều đó?', 'How many needs does Grandma have? Which clipper passes them all?'),
            explain: q(
              'Cái B (40\u00A0N) và D (30\u00A0N, 2\u00A0mm) quá nặng tay, còn cái A (1\u00A0mm) mở quá hẹp. Chỉ cái C (10\u00A0N, 4\u00A0mm) đạt đủ cả hai yêu cầu cho bà nội.',
              'Clippers B (40\u00A0N) and D (30\u00A0N, 2\u00A0mm) are too hard to press, while A (1\u00A0mm) opens too narrowly. Only C (10\u00A0N, 4\u00A0mm) passes both rules.'
            )
          }
        ]
      },

      apply: {
        intro: q(
          'Đem điều vừa học soi sang việc kiểm tra đồ dùng và làm thí nghiệm công bằng. Các tình huống dưới đây đều là giả sử để con luyện suy luận.',
          'Bring what you learned to checking everyday tools and fair tests. The scenarios below are assumed cases for practice.'
        ),
        questions: [
          {
            id: 'p8oc-a1',
            type: 'mcq',
            kind: 'real-world',
            skill: 'p8-oc-why',
            prompt: q(
              'Giả sử hai cái bấm cùng kiểu, cùng tay ấn; cái phải cắt giấy đứt gọn, cái trái chỉ hằn vết một bên; soi đèn thấy lưỡi trái có khe sáng. Nghi gì, kiểm sao?',
              'Suppose two matching clippers get equal force; the right cuts paper cleanly, the left leaves one side uncut and shows a light gap against a lamp. Suspect and test?'
            ),
            figure: { svg: D.figA1(), alt: q('Lưỡi bấm bên trái có khe sáng nhỏ so với lưỡi bên phải khép khít hoàn toàn', 'Left blades showing a small light gap compared to tightly closed right blades') },
            options: [
              {
                text: q('Nghi cái trái thiếu dầu trơn; nhỏ dầu vào đinh tán ở đuôi rồi bấm thử thêm một lần vào giữa tờ giấy', 'Suspect the left needs oil; drip oil onto the tail rivet and clip the middle of a paper strip once'),
                correct: false,
                feedback: q('Dầu ở đuôi có làm đổi thứ con thấy khi soi đèn ở lưỡi không?', 'Would oil at the rivet change what you saw at the blades under the lamp?')
              },
              {
                text: q('Nghi hai lưỡi trái không khít ở khúc ấy; cắt cùng giấy ở 3 chỗ của lưỡi trên cả hai cái, so chỗ không đứt có trùng khe sáng', 'Suspect left blades fail to meet there; cut same paper at 3 spots on both clippers, check if uncut matches the gap'),
                correct: true,
                feedback: q('Cắt cùng một loại giấy ở ba vị trí dọc lưỡi trên cả hai cái rồi đối chiếu chỗ không đứt với khe sáng kiểm đúng nguyên nhân.', 'Cutting matching paper at 3 blade spots on both clippers and matching uncut marks to the gap tests it directly.')
              },
              {
                text: q('Nghi tờ giấy bên trái dày hơn; đổi sang tờ giấy vệ sinh mỏng hơn cắt lại bằng cái trái xem có đứt gọn không', 'Suspect the paper on the left is thicker; switch to thin tissue on the left clipper to see if it cuts cleanly'),
                correct: false,
                feedback: q('Hai cái bấm đang cắt cùng loại giấy; vậy giấy có phải chỗ khác nhau không?', 'Both clippers cut the same paper; so is the paper what differs?')
              },
              {
                text: q('Nghi tay ấn cái trái yếu hơn; nhờ người khoẻ hơn bóp mạnh hết sức cái trái rồi so với cái phải bấm nhẹ', 'Suspect weaker thumb force on the left; have a stronger person squeeze the left hard versus a light right press'),
                correct: false,
                feedback: q('Đề nói tay ấn như nhau rồi; vậy hai cái còn khác nhau ở dấu hiệu nào con nhìn thấy?', 'The presses were equal; so which visible sign still differs between the two?')
              }
            ],
            hint: q('Muốn ánh sáng lọt qua thì giữa hai lưỡi phải có gì? Chỗ đó giấy có bị ép không?', 'For light to pass, what must be between the blades? Is the paper pressed there?'),
            explain: q(
              'Khe sáng cho thấy hai lưỡi cái trái không khít nhau ở khúc ấy. Để kiểm tra, cắt cùng một loại giấy ở 3 vị trí dọc lưỡi trên cả hai cái rồi so xem chỗ không đứt có trùng đúng khe sáng không.',
              'The light gap signals that the left blades do not meet there. Cutting matching paper at 3 positions along both clippers checks whether uncut spots align with the gap.'
            )
          },
          {
            id: 'p8oc-a2',
            type: 'mcq',
            kind: 'real-world',
            skill: 'p8-oc-act',
            prompt: q(
              'Giả sử nhóm con muốn biết bìa dày gấp đôi có cần ấn mạnh hơn không. Cách so nào công bằng nhất?',
              'Suppose your group wants to test if double-thick cardboard needs a harder press. Which test is fairest?'
            ),
            figure: { svg: D.figA2(), alt: q('Miếng bìa 1 lớp bên trái so với miếng bìa 2 lớp bên phải kèm câu hỏi so sao công bằng', 'Single-layer cardboard on the left versus double-layer on the right asking for a fair test') },
            options: [
              {
                text: q('Dùng cái bấm lớn cắt bìa 2 lớp, dùng cái bấm nhỏ cắt bìa 1 lớp rồi so cảm giác nhẹ hay nặng ở ngón tay', 'Cut 2 layers with a big clipper and 1 layer with a small clipper, then compare how heavy each press feels'),
                correct: false,
                feedback: q('Vừa đổi cỡ cái bấm vừa đổi số lớp bìa lại chỉ đoán bằng cảm giác tay thì sao công bằng được?', 'Changing both clipper size and cardboard layers while guessing by feel—is that a fair measurement?')
              },
              {
                text: q('Cắt 1 lớp bìa khô và 2 lớp bìa đã thấm ướt bằng cùng cái bấm rồi ghi xem bên nào dễ đứt hơn', 'Cut 1 layer of dry card and 2 layers of wet card with the same clipper, then record which cuts easier'),
                correct: false,
                feedback: q('Bìa thấm nước mềm ra rất nhiều — vừa đổi độ dày vừa đổi độ ướt sao biết kết quả do lớp bìa?', 'Wet cardboard turns much softer—changing both moisture and thickness mixes up the cause?')
              },
              {
                text: q('Cắt thử đúng một lần 2 lớp bìa thấy khó đứt là đủ kết luận luôn khỏi cần thử với 1 lớp bìa', 'Try cutting 2 layers just once; if it feels hard, conclude immediately without testing 1 layer'),
                correct: false,
                feedback: q('Không đo lực cắt 1 lớp bìa để đối chiếu và chỉ làm 1 lần thì làm sao so sánh chắc chắn?', 'Without measuring 1 layer for comparison and repeating trials, how can you compare reliably?')
              },
              {
                text: q('Cùng cái bấm và loại bìa, chỉ đổi 1 hay 2 lớp, treo quả nặng cùng điểm trên cần, mỗi loại 3 lần', 'Same clipper and card, vary only 1 vs 2 layers, hang weights at the same lever spot, 3 trials each'),
                correct: true,
                feedback: q('Giữ nguyên cái bấm, loại bìa và điểm treo quả nặng, chỉ đổi 1 hay 2 lớp và lặp 3 lần cho kết quả khách quan.', 'Keeping clipper, card type, and weight point identical while varying only 1 vs 2 layers across 3 trials is fair.')
              }
            ],
            hint: q('Chỉ nên thay đổi yếu tố duy nhất nào, đo lực ấn bằng dụng cụ gì và lặp lại mấy lần cho mỗi loại?', 'Which single factor should change, how do you measure force objectively, and how many trials per case?'),
            explain: q(
              'Để so công bằng, dùng cùng một cái bấm và cùng loại bìa, chỉ đổi 1 lớp hay 2 lớp, treo quả nặng ở cùng một điểm trên cần và làm mỗi loại 3 lần.',
              'For a fair comparison, use the same clipper and cardboard, vary only 1 vs 2 layers, hang weights at the exact same lever spot, and run 3 trials each.'
            )
          },
          {
            id: 'p8oc-a3',
            type: 'open',
            kind: 'explain',
            skill: 'p8-oc-act',
            prompt: q(
              'Em nhỏ cầm cái bấm móng tay định cắt sợi dây điện quạt cho gọn. Con trả lời em thế nào?',
              'Your younger sibling grabs a nail clipper to trim a fan power cord neatly. What do you say?'
            ),
            figure: { svg: D.figA3(), alt: q('Biểu tượng dây điện bên cạnh cái bấm móng tay và câu hỏi con nói gì với em', 'Power cord box next to a nail clipper box asking what to tell a younger sibling') },
            points: [
              q('Ngăn ngay: dây có điện cắt vào dễ bị giật chết người, không được đụng tới.', 'Stop at once: a live cord can electrocute you—never touch or cut it.'),
              q('Nêu thêm: lõi dây kim loại cứng còn làm mẻ hư luôn lưỡi bấm móng tay.', 'Add that metal wire inside will also chip and ruin the clipper blades.'),
              q('Hướng xử lí: đặt cái bấm xuống, rút tay ra, gọi người lớn ngắt điện rồi xử lí.', 'Next step: put the clipper down, step back, and call an adult to unplug and fix it.')
            ],
            model: q(
              'Dừng lại ngay em ơi, không được cắt dây điện! Dây đang có điện cắt vào là bị giật nguy hiểm chết người, mà lõi dây còn làm mẻ lưỡi bấm nữa. Em đặt cái bấm xuống, rút tay ra rồi mình gọi người lớn ngắt điện xử lí dây nhé.',
              'Stop right now—never cut a power cord! Live electricity can electrocute you, and the metal wire inside ruins the clipper blades too. Put the clipper down, step back, and let us call an adult to unplug and handle the cord.'
            ),
            explain: q(
              'Câu trả lời cần nêu đủ ba ý: ngăn ngay vì dây có điện gây giật chết người; lõi dây còn làm mẻ lưỡi bấm; đặt cái bấm xuống, rút tay ra và gọi người lớn ngắt điện xử lí.',
              'A complete reply covers three points: stop immediately due to lethal electric shock risk; wire also chips the blades; put the clipper down, step back, and call an adult.'
            ),
            hint: q('Cắt vào dây điện nguy hiểm thế nào tới tính mạng, ảnh hưởng gì tới lưỡi bấm và cần gọi ai xử lí?', 'What life-threatening hazard does cutting a power cord pose, what happens to the blades, and who should handle it?')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: dùng 1 cây thước nhựa 30\u00A0cm, 1 cây bút chì làm điểm tựa, 1 cục gôm đặt ở một đầu; dùng một ngón tay ấn đầu kia nâng cục gôm khi bút chì nằm gần gôm rồi khi nằm giữa thước; đo hai khoảng cách, ghi bảng; viết 2 câu nói chỗ nào nhẹ tay hơn và giống khúc nào của cái bấm.',
          'At-home mission: take a 30\u00A0cm plastic ruler, a pencil as fulcrum, and an eraser at one end; press the far end with one finger to lift the eraser when the pencil sits near the eraser versus at the ruler’s center; measure both distances in a table; write 2 sentences on which feels lighter and which clipper part it matches.'
        )
      },

      review: {
        cards: [
          { id: 'p8oc-r1', front: q('Cái bấm móng tay hoạt động dựa trên cấu tạo cơ học nào?', 'What mechanical structure makes a nail clipper work?'), back: q('Gồm hai đòn bẩy nối tiếp nhau: cái cần phía trên truyền lực qua mấu tì xuống hàm trên để ép hai lưỡi.', 'Two linked levers: the top lever passes force through its bump to the upper jaw, squeezing the blades.') },
          { id: 'p8oc-r2', front: q('Điểm tựa của cái cần và điểm tựa của hàm trên nằm ở đâu?', 'Where are the fulcrums of the lever and the upper jaw?'), back: q('Cần xoay quanh đầu chốt đứng gần lưỡi; hàm trên xoay quanh đinh tán ở đuôi hai hàm.', 'The lever pivots on the vertical pin near the blades; the upper jaw pivots on the tail rivet.') },
          { id: 'p8oc-r3', front: q('Hai con số thật có nguồn về cái bấm móng tay là gì?', 'What are two sourced facts about nail clippers?'), back: q('Trong một ví dụ tính sẵn, cần gấp khoảng 8 lần, cả bộ gấp khoảng 6 lần; bằng sáng chế cải tiến ở Mỹ có từ năm 1875.', 'In one worked example, the lever gains ~8× and the whole set ~6×; a US improvement patent dates to 1875.') },
          { id: 'p8oc-r4', front: q('Muốn tính lực ép ở lưỡi qua hai đòn bẩy nối nhau làm theo mấy bước?', 'How do you calculate blade force across two linked levers?'), back: q('Làm hai bước: tính lực ở mấu tì qua đòn bẩy cần trước, rồi tính tiếp lực ở lưỡi qua đòn bẩy hàm trên.', 'Two steps: find the bump force from the lever first, then find the blade force from the upper jaw.') },
          { id: 'p8oc-r5', front: q('Khi dùng cái bấm móng tay cần nhớ những quy tắc an toàn gì?', 'What safety rules apply when using nail clippers?'), back: q('Lưỡi bén không đưa gần miệng, da hay mắt; không cắt dây điện, dây kẽm; dùng xong gập lại cất xa em nhỏ.', 'Keep sharp blades away from mouth, skin, and eyes; never cut wires; fold shut and store away from young kids.') }
        ]
      },

      summary: {
        figure: { svg: D.summary(), alt: q('Sơ đồ tóm tắt: hai đòn bẩy nối nhau, ví dụ gấp khoảng 6 lần, bằng sáng chế Mỹ 1875', 'Summary diagram: two linked levers, sample about 6x gain, US patent 1875') },
        keyPoints: [
          { svg: D.kp1(), alt: q('Cái bấm gồm hai đòn bẩy nối tiếp nhau từ cần xuống hàm trên', 'Clipper made of two linked levers from top bar to upper jaw'), text: q('Cái bấm gồm hai đòn bẩy nối nhau truyền lực xuống lưỡi.', 'A nail clipper links two levers to pass force to the blades.') },
          { svg: D.kp2(), alt: q('Hai số có nguồn: ví dụ tính sẵn khoảng 6 lần và bằng sáng chế Mỹ 1875', 'Two sourced facts: worked example about 6x and US patent 1875'), text: q('Ví dụ tính sẵn: bộ gấp khoảng 6 lần; bằng sáng chế Mỹ 1875.', 'Worked example: ~6× total gain; US improvement patent in 1875.') },
          { svg: D.kp3(), alt: q('Tính lực qua hai chặng và đối chiếu đủ hai cột bảng', 'Calculate force in two stages and check both table columns'), text: q('Tính lực từng chặng đòn bẩy và kiểm đủ hai cột bảng.', 'Compute each lever stage in turn and check both table columns.') },
          { svg: D.ch1a(), alt: q('Cái bấm gập gọn an toàn sau khi dùng', 'Nail clipper folded safely after use'), text: q('Không cắt dây điện, dây kẽm; dùng xong gập lại cất gọn.', 'Never cut wires; fold shut and store away from young kids.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Ôn lại đòn bẩy, điểm tựa, cánh tay đòn và moment lực.', 'Review levers, fulcrums, lever arms, and torque.') },
          { lesson: 'p8-pressure', note: q('Ôn lại công thức áp suất theo lực ép và diện tích bị ép.', 'Review pressure as force divided by contact area.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'MangoVid', verified: '2027-01-01', title: q('6 thí nghiệm với đòn bẩy', 'Six lever experiments (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=iGi3tRriNI0' },
      { kind: 'video', lang: 'en', source: 'One Little Part', verified: '2027-01-01', title: q('Bên trong cái bấm móng tay (tiếng Anh)', 'How does a tiny nail clipper cut so easily?'), url: 'https://www.youtube.com/watch?v=L42W0mQS1hY' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
