/*
 * b8-antlion — Hố phễu trong cát: con cút đất bẫy kiến ra sao?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Farji-Brener, Journal of Insect Behavior 2003, https://www.lihoplus.com.ar/liho/wp-content/uploads/2018/06/Farji-Brener-2003-JIB.pdf [trích]: loài được nghiên cứu ở Costa Rica đào hố trong đất mịn rộng trung bình 39 mm, sâu 18 mm; trong đất thô rộng 26 mm, sâu 12 mm; 44 trên 50 kiến bị bắt ở đất mịn, 26 trên 50 ở đất thô (p4 mượn số này).
 * - Büsse và cộng sự, 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC8440033/ [trích]: độ dốc vách trước khi hất cát 27,3°, sau khi hất 31,1°; hất cát vừa làm mồi trượt vừa dựng lại vách.
 * - Devetak và cộng sự, Journal of Experimental Biology 2020, https://journals.biologists.com/jeb/article/223/15/jeb224626/224521/Fine-sand-particles-enable-antlions-to-build [trích]: hạt càng mịn vách càng dốc được.
 * - Tại sao thế?, https://www.youtube.com/watch?v=tMIjnlIicG4 [đọc lời thoại, tiếng Việt]: ấu trùng kiến sư tử đào hố trong cát khô, tơi; hất cát kéo con mồi trở lại; không phải loài nào cũng đào hố.
 * - WonderAtlas_TV, https://www.youtube.com/watch?v=pesl55sI088 [đọc lời thoại, tiếng Anh]: đi giật lùi theo vòng xoáy, vách dốc gần hết mức, con trưởng thành có cánh.
 * Số đo hố và góc dốc là của loài nghiên cứu ở nước ngoài (Costa Rica); các con số trong trò chơi và đề bài là số giả sử để luyện tập.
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

  function drawPit(cx, topY, halfW, depth, fillSand) {
    let s = '';
    s += rect(cx - halfW - 26, topY, (halfW + 26) * 2, depth + 34, { rx: 6, fill: fillSand || '#fef3c7', stroke: '#d97706', 'stroke-width': 1.6 });
    s += path('M ' + (cx - halfW) + ' ' + topY + ' L ' + cx + ' ' + (topY + depth) + ' L ' + (cx + halfW) + ' ' + topY + ' Z', {
      fill: '#ffffff', stroke: '#b45309', 'stroke-width': 2
    });
    return s;
  }

  function drawAnt(cx, cy) {
    return circle(cx - 8, cy, 3.5, { fill: '#451a03' }) +
      circle(cx, cy, 3, { fill: '#451a03' }) +
      circle(cx + 8, cy, 4, { fill: '#451a03' });
  }

  function drawAntlion(cx, cy) {
    let s = '';
    s += ellipse(cx, cy, 13, 9, { fill: '#78716c', stroke: '#44403c', 'stroke-width': 1.5 });
    s += path('M ' + (cx - 6) + ' ' + (cy - 7) + ' Q ' + (cx - 10) + ' ' + (cy - 17) + ' ' + (cx - 2) + ' ' + (cy - 18), { fill: 'none', stroke: '#44403c', 'stroke-width': 2 });
    s += path('M ' + (cx + 6) + ' ' + (cy - 7) + ' Q ' + (cx + 10) + ' ' + (cy - 17) + ' ' + (cx + 2) + ' ' + (cy - 18), { fill: 'none', stroke: '#44403c', 'stroke-width': 2 });
    return s;
  }

  const D = {
    hook() {
      let s = '';
      s += drawPit(186, 36, 72, 68);
      s += drawAntlion(186, 114);
      s += drawAnt(226, 60);
      s += same(306, 82, '?', '#dc2626', 28);
      s += lab(200, 192, 'Nằm yên sao bắt kiến?', 'How trap fast ants?', '#334155');
      return card(s, 240);
    },

    ch1a() {
      let s = '';
      s += drawPit(200, 34, 68, 66);
      s += drawAntlion(200, 110);
      s += path('M 148 48 Q 200 22 252 48', { fill: 'none', stroke: '#d97706', 'stroke-width': 2.5 });
      s += lab(200, 192, 'Đi vòng hất cát đào', 'Digs funnel backward', '#334155');
      return card(s, 240);
    },

    ch1b() {
      let s = '';
      s += drawPit(200, 34, 68, 66);
      s += drawAnt(168, 56);
      s += circle(180, 68, 3.5, { fill: '#d97706' });
      s += circle(188, 78, 3.5, { fill: '#d97706' });
      s += circle(174, 74, 3, { fill: '#b45309' });
      s += lab(200, 192, 'Vách dốc cát dễ lăn', 'Steep loose slope', '#334155');
      return card(s, 240);
    },

    ch1c() {
      let s = '';
      s += drawPit(200, 34, 68, 66);
      s += drawAntlion(200, 110);
      s += drawAnt(232, 62);
      s += circle(212, 54, 3.5, { fill: '#d97706' });
      s += circle(222, 46, 3.5, { fill: '#d97706' });
      s += lab(200, 192, 'Hất cát giữ vách dốc', 'Tosses sand to trap', '#334155');
      return card(s, 240);
    },

    ch1d() {
      let s = '';
      s += path('M 64 28 L 336 28 L 316 46 L 64 46 Z', { fill: '#94a3b8', stroke: '#475569', 'stroke-width': 2 });
      s += drawPit(200, 62, 58, 48);
      s += lab(200, 192, 'Chọn cát khô có mái', 'Dry sheltered sand', '#334155');
      return card(s, 240);
    },

    realNum() {
      let s = '';
      s += lab(200, 30, 'Hai con số thật', 'Two real numbers', '#0f172a');
      s += rect(16, 62, 368, 58, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 86, 'Hố mịn: 39 × 18 mm', 'Fine pit: 39 × 18 mm', '#92400e');
      s += rect(16, 132, 368, 58, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(200, 154, 'Vách dốc ~27° lên ~31°', 'Slope ~27° to ~31°', '#0369a1');
      return card(s, 208);
    },

    ch2a() {
      let s = '';
      s += rect(18, 16, 364, 146, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(200, 50, 'Tính % từng loại cát', 'Find % per sand type', '#0f172a');
      s += lab(200, 118, 'Rồi lấy hiệu hai tỉ lệ', 'Then subtract both', '#1d4ed8');
      s += lab(200, 198, 'So tỉ lệ bắt mồi', 'Compare capture %', '#334155');
      return card(s, 246);
    },

    ch2b() {
      let s = '';
      s += rect(16, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(103, 82, 'Cỡ hạt (mm)', 'Grain (mm)', '#0f172a');
      s += rect(210, 34, 174, 102, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(297, 82, 'Ngày ướt', 'Wet days', '#0f172a');
      s += lab(200, 186, 'Xét đủ hai cột', 'Check both rules', '#334155');
      return card(s, 236);
    },

    summary() {
      let s = '';
      s += rect(8, 26, 86, 110, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += path('M 20 44 L 51 100 L 82 44 Z', { fill: '#ffffff', stroke: '#b45309', 'stroke-width': 2 });
      s += rect(100, 26, 168, 110, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(184, 78, 'Hố 39 mm', 'Pit 39 mm', '#0369a1');
      s += rect(274, 26, 118, 110, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.8 });
      s += same(333, 86, '27°→31°', '#166534', 22);
      s += lab(200, 186, 'Bẫy phễu cát khô', 'Dry sand funnel', '#334155');
      return card(s, 236);
    },

    figC1() {
      let s = '';
      s += drawPit(200, 36, 68, 66, '#d6b48e');
      s += drawAnt(240, 48);
      s += circle(146, 20, 4, { fill: '#38bdf8' });
      s += circle(200, 18, 4, { fill: '#38bdf8' });
      s += circle(254, 20, 4, { fill: '#38bdf8' });
      s += lab(200, 192, 'Cát ướt sao không tuột?', 'Why no slip wet?', '#1d4ed8');
      return card(s, 240);
    },

    figC2() {
      let s = '';
      s += rect(24, 30, 152, 92, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += circle(76, 74, 2, { fill: '#b45309' }) + circle(98, 64, 2, { fill: '#b45309' }) + circle(120, 82, 2, { fill: '#b45309' });
      s += lab(100, 142, 'Cát mịn', 'Fine sand', '#92400e');
      s += rect(224, 30, 152, 92, { rx: 8, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 1.8 });
      s += circle(270, 74, 7, { fill: '#b45309' }) + circle(300, 64, 8, { fill: '#92400e' }) + circle(328, 82, 7, { fill: '#b45309' });
      s += lab(300, 142, 'Cát thô', 'Coarse sand', '#92400e');
      s += lab(200, 198, 'Cách thử nào chắc?', 'Which test fits?', '#1d4ed8');
      return card(s, 246);
    },

    figP1() {
      let s = '';
      const boxes = [
        [10, 'Cỏ', 'Grass'],
        [108, 'Rầy', 'Aphid'],
        [206, 'Kiến', 'Ant'],
        [304, 'Cút', 'Lion']
      ];
      boxes.forEach((b, i) => {
        s += rect(b[0], 34, 86, 86, { rx: 8, fill: i === 0 ? '#dcfce7' : '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
        s += lab(b[0] + 43, 72, b[1], b[2], '#0f172a');
        if (i < 3) s += line(b[0] + 86, 77, b[0] + 98, 77, { stroke: '#475569', 'stroke-width': 2.5 });
      });
      s += lab(200, 192, 'Tiêu thụ bậc mấy?', 'Consumer level?', '#1d4ed8');
      return card(s, 240);
    },

    figP2() {
      let s = '';
      s += drawPit(96, 36, 48, 52);
      s += drawAntlion(96, 98);
      s += rect(196, 36, 184, 92, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(288, 80, 'Ở hố cả đời?', 'In pit forever?', '#334155');
      s += lab(200, 192, 'Phúc nhầm ở đâu?', 'Where is error?', '#1d4ed8');
      return card(s, 240);
    },

    figP3() {
      let s = '';
      s += rect(46, 56, 308, 68, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      s += drawAnt(136, 48) + drawAnt(264, 48);
      s += lab(200, 86, 'Sân xi măng', 'Concrete floor', '#334155');
      s += lab(200, 192, 'Cút đất sẽ ra sao?', 'Antlion fate?', '#1d4ed8');
      return card(s, 240);
    },

    figP4() {
      let s = '';
      s += rect(8, 26, 128, 108, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(72, 58, 'Cát mịn', 'Fine', '#92400e');
      s += same(72, 114, '44/50', '#0f172a', 22);
      s += rect(144, 26, 128, 108, { rx: 8, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 1.8 });
      s += lab(208, 58, 'Cát thô', 'Coarse', '#92400e');
      s += same(208, 114, '26/50', '#0f172a', 22);
      s += rect(280, 26, 112, 108, { rx: 8, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 1.8 });
      s += same(336, 86, '? %', '#1d4ed8', 22);
      s += lab(200, 184, 'Hơn bao nhiêu %?', 'How many % more?', '#334155');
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
      s += rect(12, 12, 376, 56, { rx: 6, fill: '#e2e8f0' });
      s += lab(58, 36, 'Chỗ', 'Spot', '#0f172a');
      s += lab(176, 36, 'Hạt (mm)', 'Grain (mm)', '#0f172a');
      s += lab(308, 36, 'Ướt (ng)', 'Wet (d)', '#0f172a');
      s += rect(12, 74, 376, 212, { rx: 6, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.4 });
      const rows = [
        ['A', '0,3', '0.3', '20'],
        ['B', '3', '3', '0'],
        ['C', '0,3', '0.3', '1'],
        ['D', '2', '2', '12']
      ];
      rows.forEach((r, i) => {
        const y = 104 + i * 50;
        s += same(58, y + 8, r[0], '#0f172a', 22);
        if (r[1] !== r[2]) s += lab(176, y, r[1], r[2], '#334155', 22);
        else s += same(176, y + 8, r[1], '#334155', 22);
        s += same(308, y + 8, r[3], '#334155', 22);
      });
      s += lab(200, 314, 'Chọn chỗ đất nào?', 'Which spot fits?', '#1d4ed8');
      return card(s, 362);
    },

    figA1() {
      let s = '';
      s += rect(20, 28, 162, 102, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(101, 70, '12 hố', '12 pits', '#92400e');
      s += rect(218, 28, 162, 102, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(299, 70, '0 hố', '0 pits', '#0369a1');
      s += lab(200, 192, 'Nghi gì, kiểm sao?', 'How to test?', '#1d4ed8');
      return card(s, 240);
    },

    figA2() {
      let s = '';
      s += drawPit(104, 42, 42, 44);
      s += drawPit(286, 30, 62, 62);
      s += lab(200, 192, 'So sao công bằng?', 'Fair test?', '#1d4ed8');
      return card(s, 240);
    },

    figA3() {
      let s = '';
      s += rect(20, 30, 164, 108, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8 });
      s += lab(102, 82, 'Đổ nước', 'Pour water', '#0369a1');
      s += rect(216, 30, 164, 108, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(298, 82, 'Hố cát', 'Sand pit', '#92400e');
      s += lab(200, 192, 'Con nói gì với em?', 'What to say?', '#1d4ed8');
      return card(s, 240);
    },

    kp1() {
      let s = '';
      s += drawPit(200, 26, 66, 62);
      s += drawAntlion(200, 98);
      s += lab(200, 180, 'Ấu trùng đào hố cát', 'Larva digs sand pit', '#334155');
      return card(s, 228);
    },

    kp2() {
      let s = '';
      s += rect(28, 32, 344, 100, { rx: 10, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
      s += lab(200, 76, 'Hố 39 × 18 mm · 27°→31°', 'Pit 39 × 18 mm · 27°→31°', '#92400e');
      s += lab(200, 174, 'Số đo ở Costa Rica', 'Costa Rica data', '#334155');
      return card(s, 224);
    },

    kp3() {
      let s = '';
      s += lab(200, 68, 'So tỉ lệ % bắt mồi', 'Compare capture %', '#0f172a');
      s += lab(200, 134, 'Đọc đủ hai cột bảng', 'Read both columns', '#475569');
      return card(s, 184);
    }
  };

  KL.registerLesson({
    id: 'b8-antlion',
    version: 1,
    minutes: 30,
    subject: 'biology',
    grade: 8,
    title: q('Hố phễu trong cát: con cút đất bẫy kiến ra sao?', 'The sand funnel: how does an antlion trap ants?'),
    summary: q(
      'Bài mở rộng Môi trường, Nhân tố sinh thái và Chuỗi thức ăn: con cút đất bé xíu nằm yên dưới cát sao bắt được kiến chạy lẹ?',
      'Environment, Ecological Factors & Food Chains extension: how does a tiny buried antlion catch fast-running ants?'
    ),
    terms: [
      q('môi trường sống', 'habitat'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('ấu trùng', 'larva')
    ],
    steps: {
      hook: {
        scenario: q(
          'Dưới mái hiên nhà ngoại, chỗ đất cát khô có mấy cái hố nhỏ như cái phễu. Một con kiến đi ngang, trượt xuống hố, leo lên lại tuột. Dưới đáy có vật hất cát lên lia lịa rồi kiến biến mất. Ngoại nói đó là con cút đất.',
          'Under Grandma’s porch eaves, dry sand holds tiny funnel-shaped pits. A passing ant slips in and slides back as it climbs. Sand flicks up from the bottom and the ant vanishes. Grandma says that is an antlion.'
        ),
        prompt: q('Con cút đất bé hơn hạt đậu, nằm yên một chỗ, sao bắt được con kiến chạy lẹ như vậy?', 'Smaller than a bean and staying still in one spot, how does an antlion catch such fast ants?'),
        figure: { svg: D.hook(), alt: q('Hố cát hình phễu có con cút đất vùi dưới đáy và con kiến trượt trên vách', 'Funnel-shaped sand pit with an antlion buried below and an ant slipping on the wall') },
        options: [
          { text: q('Nó phóng ra tơ dính như nhện để trói chặt chân kiến trên miệng hố', 'It shoots sticky silk like a spider to tie the ant legs at the rim') },
          { text: q('Nó đào hố phễu cát dốc để kiến tuột xuống rồi hất cát kéo mồi lại', 'It digs a steep sand funnel so ants slide down and flicks sand') },
          { text: q('Nó tiết ra mật ngọt dưới đáy hố để dụ kiến tự nguyện bò xuống nằm yên', 'It oozes sweet nectar at the bottom so ants crawl down and sit calmly') },
          { text: q('Nó nhảy vọt lên khỏi cát đuổi kịp kiến rồi tha về đáy hố hình phễu', 'It leaps high out of the sand to chase ants down and carry them back') }
        ],
        answer: 1,
        reveal: q(
          'Cút đất đào hố hình phễu trong cát khô với vách dốc gần hết mức cát chịu được. Kiến bước lên làm cát dưới chân lăn xuống, còn cút đất hất thêm cát để kiến trượt về phía mình.',
          'The antlion digs a dry sand funnel with walls sloped nearly as steep as sand can hold. An ant’s steps trigger tiny slides while the antlion flicks more sand to pull it down.'
        )
      },

      explore: {
        intro: q(
          'Thử đoán trước khi xem kết quả ở hai trò nhỏ dưới đây. Các con số thời gian trong trò 1 là số giả sử để con luyện so sánh.',
          'Predict before checking results in the two mini-games below. Escape times in Game 1 are assumed values for practice.'
        ),
        widget: 'b8-antlion/lab',
        tasks: [
          { id: 'b8kb-t1', auto: true, text: q('Trò "Kiến leo ra lâu hơn hay mau hơn?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "Slower or faster ant escape?": get 4 cases right on the first try.') },
          { id: 'b8kb-t2', auto: true, text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.', 'Game "What does this clue say?": get 4 cases right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao một ấu trùng bé xíu nằm yên vẫn bắt được kiến?', 'Why can a tiny buried larva still catch fast ants?'),
            items: [
              { svg: D.ch1a(), alt: q('Cút đất đi giật lùi theo vòng tròn hất cát tạo thành hố phễu', 'Antlion walking backward in circles tossing sand to form a funnel'), text: q('Cút đất là ấu trùng côn trùng cánh dài; nó đi giật lùi theo vòng tròn hất cát thành hố phễu.', 'An antlion is a winged insect larva that walks backward in circles tossing sand into a funnel.') },
              { svg: D.ch1b(), alt: q('Con kiến bước lên vách hố dốc làm các hạt cát lăn trượt xuống', 'Ant stepping on the steep pit wall causing sand grains to roll down'), text: q('Vách hố dốc gần hết mức cát chịu được; kiến bước lên là cát dưới chân trôi làm kiến tuột xuống.', 'Pit walls sit nearly as steep as sand can hold, so an ant’s steps make sand slide beneath it.') },
              { svg: D.ch1c(), alt: q('Cút đất ở đáy hố hất thêm cát lên vách về phía con kiến', 'Antlion at the pit bottom flicking sand up toward the ant'), text: q('Cút đất hất thêm cát, vừa làm kiến trượt vừa giữ vách dốc từ khoảng 27° lên khoảng 31°.', 'Flicking sand knocks ants down and steepens the slope from about 27° to about 31°.') },
              { svg: D.ch1d(), alt: q('Hố cát nằm gọn dưới mái hiên tránh mưa gió', 'Sand funnel tucked beneath porch eaves sheltered from rain and wind'), text: q('Nó chọn cát khô dưới mái che; ở Costa Rica, hố cát mịn rộng 39\u00A0mm, sâu 18\u00A0mm.', 'It picks dry sheltered sand; in Costa Rica, fine-sand pits average 39\u00A0mm wide, 18\u00A0mm deep.') }
            ]
          },
          {
            type: 'figure',
            svg: D.realNum(),
            alt: q('Hai số thật từ nghiên cứu ở Costa Rica và Büsse 2021: hố cát mịn rộng 39 mm sâu 18 mm, vách dốc khoảng 27 độ lên khoảng 31 độ', 'Two real numbers from Costa Rica and Busse 2021 studies: fine-sand pit 39 mm wide by 18 mm deep, slope about 27 degrees up to 31 degrees')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Cút đất là một loài kiến?” Không: nó là ấu trùng của một loài côn trùng cánh dài, chỉ hay bắt kiến làm mồi.', '“Is an antlion a type of ant?” No: it is the larva of a long-winged insect that happens to hunt ants.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Hố là cửa của một cái hang sâu?” Không: đáy hố chính là chỗ cút đất vùi mình, bên dưới không có hang sâu.', '“Is the pit the mouth of a deep burrow?” No: the larva hides right at the bottom with no tunnel below.')
          },
          {
            type: 'check',
            question: {
              id: 'b8kb-c1',
              type: 'mcq',
              kind: 'explain',
              skill: 'b8-kb-why',
              prompt: q(
                'Giả sử tối qua mưa tạt ướt hết cát dưới hiên; sáng ra kiến đi ngang hố cũ, bò lên vách dễ dàng không tuột nữa. Vì sao?',
                'Suppose rain soaked the porch sand last night; this morning an ant crosses the old pit and climbs out easily without slipping. Why?'
              ),
              figure: { svg: D.figC1(), alt: q('Hố cát bị mưa làm ướt và con kiến bò thoát lên miệng hố dễ dàng', 'Rain-soaked sand pit with an ant climbing easily over the rim') },
              options: [
                {
                  text: q('Nước mưa làm chân kiến dính hơn nên kiến bám chắc được mọi loại cát tơi', 'Rainwater makes ant feet stickier so they grip even loose dry sand firmly'),
                  correct: false,
                  feedback: q('Hố đã ướt từ tối qua, sáng kiến mới tới; vậy thứ nào bị ướt lâu hơn, chân kiến hay vách hố?', 'The pit got wet last night and the ant came this morning; which stayed wet, its feet or the wall?')
                },
                {
                  text: q('Hạt cát ướt dính vào nhau thành mảng nên không lăn xuống dưới chân kiến', 'Wet sand grains stick together in clumps so they stop rolling under the ant'),
                  correct: true,
                  feedback: q('Nước làm các hạt cát kết dính với nhau thành vách chắc, kiến có điểm tựa vững để leo ra.', 'Water binds sand grains together into a firm wall, giving the ant solid footing to climb out.')
                },
                {
                  text: q('Mưa lạnh làm con cút đất ngủ quên nên vách cát tự cứng lại thành đá', 'Cold rain puts the antlion to sleep so the sand wall hardens into rock'),
                  correct: false,
                  feedback: q('Lấy tay bóp nhẹ nắm cát ướt thì nó vỡ ra không? Đá có vỡ như vậy không?', 'Does a lump of wet sand crumble when you squeeze it? Would stone do that?')
                },
                {
                  text: q('Nước mưa rửa sạch hết mùi của cút đất nên kiến không còn hoảng sợ nữa', 'Rain washed away the antlion scent so the ant no longer panics on the wall'),
                  correct: false,
                  feedback: q('Hôm cát khô, kiến tuột xuống vì sợ, hay vì thứ gì ngay dưới chân nó?', 'On a dry day, does the ant slide because of fear or because of what is under its feet?')
                }
              ],
              hint: q('Con nhớ lúc chơi cát ngoài biển: cát khô với cát ướt, loại nào đắp thành được?', 'Think of playing on a beach: which can you build walls with, dry sand or wet sand?'),
              explain: q(
                'Khi cát bị ướt, nước làm các hạt cát dính chặt vào nhau thành khối vững thay vì rời rạc. Do đó cát không lăn trượt dưới chân kiến và kiến leo ra dễ dàng.',
                'Moisture makes sand grains stick together instead of rolling loosely. Because the wall stays firm under its feet, the ant climbs straight out.'
              )
            }
          },
          {
            type: 'chain',
            title: q('So tỉ lệ bắt mồi bằng phần trăm và chọn chỗ đất trên bảng', 'Comparing capture rates by percent and picking a spot from a table'),
            items: [
              { svg: D.ch2a(), alt: q('Sơ đồ tính phần trăm bắt được cho từng loại cát rồi lấy hiệu hai tỉ lệ', 'Diagram showing capture percent per sand type followed by subtracting both'), text: q('Muốn so tỉ lệ bắt mồi giữa hai loại cát, tính phần trăm từng loại trước rồi mới lấy hiệu.', 'To compare capture rates across sand types, compute each percentage first and then subtract.') },
              { svg: D.ch2b(), alt: q('Hai cột tiêu chí chọn chỗ đất là cỡ hạt milimét và số ngày ướt mỗi tháng', 'Two spot-table rules: grain size in mm and wet days per month'), text: q('Khi chọn chỗ dễ có nhiều hố trên bảng, kiểm đồng thời cỡ hạt và số ngày bị ướt.', 'When picking a pit-friendly spot from a table, check both grain size and wet days.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Chỉ ngồi coi, không móc tay vô hố hay hang lạ; ngồi chỗ sạch, không gần nước sâu; coi xong rửa tay bằng xà bông.', 'Just watch—never poke fingers into strange pits or holes; sit safely away from deep water; wash hands with soap after.')
          },
          {
            type: 'check',
            question: {
              id: 'b8kb-c2',
              type: 'mcq',
              kind: 'real-world',
              skill: 'b8-kb-act',
              prompt: q(
                'Giả sử nhóm nghiên cứu muốn biết cỡ hạt cát có làm bẫy bắt được nhiều hay ít kiến hơn không. Cách thử nào chắc chắn nhất?',
                'Suppose researchers want to test if sand grain size changes how many ants a pit catches. Which test is most reliable?'
              ),
              figure: { svg: D.figC2(), alt: q('Khay cát mịn hạt nhỏ bên trái so với khay cát thô hạt to bên phải', 'Tray of fine sand grains on the left compared to coarse sand grains on the right') },
              options: [
                {
                  text: q('Quan sát một cái hố cát mịn bắt được kiến là đủ kết luận', 'Watching one fine-sand pit catch an ant is enough to conclude'),
                  correct: false,
                  feedback: q('Chỉ nhìn một hố cát mịn mà không thử cát thô thì lấy đâu ra kết quả để so sánh?', 'With only one fine-sand pit and no coarse-sand test, what can you compare it to?')
                },
                {
                  text: q('Đặt khay cát mịn thả kiến nhỏ còn khay cát thô thả kiến to hơn nhiều rồi đếm số con kiến bị bắt', 'Put small ants in fine sand and much larger ants in coarse sand, then count how many get caught'),
                  correct: false,
                  feedback: q('Nếu vừa đổi cỡ hạt cát vừa đổi cỡ con kiến, sao biết kết quả khác là do hạt cát?', 'If both sand grain size and ant size change, how do you know grain size caused the difference?')
                },
                {
                  text: q('Đi đếm số hố ở hai góc sân khác nhau nắng mưa khác nhau rồi đoán bên nào bắt mồi tốt hơn hẳn', 'Count pits in two different yard corners with different shade and rain, then guess which catches more'),
                  correct: false,
                  feedback: q('Hai góc sân có nắng mưa khác nhau và chỉ đếm số hố chứ có đo số kiến bị bắt đâu?', 'Two yard corners differ in rain and shade—and counting pits does not measure capture rate?')
                },
                {
                  text: q('40 khay như nhau: nửa cát mịn, nửa cát thô, cút đất cùng cỡ, 1 kiến cùng loài/khay, đếm số bị bắt', '40 equal trays: half fine, half coarse sand, equal larvae, 1 matching ant per tray, count captures'),
                  correct: true,
                  feedback: q('Giữ nguyên khay, cỡ cút đất và loài kiến, chỉ đổi cỡ hạt cát trên 40 khay cho kết quả đáng tin cậy.', 'Matching trays, antlion size, and ant species across 40 trays while varying only grain size gives fair data.')
                }
              ],
              hint: q('Muốn chỉ kiểm ảnh hưởng của cỡ hạt cát, cần giữ nguyên những yếu tố nào và thử bao nhiêu khay?', 'To isolate grain size alone, which factors must stay equal and how many trays should be tested?'),
              explain: q(
                'Thí nghiệm công bằng dùng 40 khay giống nhau (20 cát mịn, 20 cát thô), cút đất cùng cỡ, mỗi khay thả 1 con kiến cùng loài rồi đếm số kiến bị bắt ở mỗi nhóm.',
                'A fair test uses 40 identical trays (20 fine, 20 coarse sand) with equal-sized antlions and 1 ant of the same species per tray, counting captures in each group.'
              )
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b8kb-p1',
            type: 'mcq',
            kind: 'connect',
            skill: 'b8-kb-why',
            prompt: q(
              'Giả sử dưới hiên có chuỗi thức ăn: cỏ → rầy hút nhựa cỏ → kiến ăn rầy → cút đất ăn kiến. Cút đất là sinh vật tiêu thụ bậc mấy, vì sao?',
              'Suppose a porch food chain runs: grass → sap-sucking aphid → ant eating aphid → antlion eating ant. Which consumer level is the antlion, and why?'
            ),
            figure: { svg: D.figP1(), alt: q('Chuỗi bốn mắt xích: cỏ sang rầy sang kiến sang cút đất', 'Four-link food chain from grass to aphid to ant to antlion') },
            options: [
              {
                text: q('Bậc 3 vì cỏ là sinh vật sản xuất, rầy bậc 1 và kiến bậc 2', 'Level 3 because grass is producer, aphid is level 1, ant is level 2'),
                correct: true,
                feedback: q('Cỏ là sinh vật sản xuất, rầy ăn cỏ là bậc 1, kiến ăn rầy là bậc 2, nên cút đất là bậc 3.', 'Grass is the producer, aphids are primary (1), ants are secondary (2), so antlions are tertiary (3).')
              },
              {
                text: q('Bậc 4 vì đếm từ đầu chuỗi thì cút đất đứng ở vị trí mắt xích thứ 4', 'Level 4 because counting from the start puts the antlion in spot 4'),
                correct: false,
                feedback: q('Mắt xích đầu tiên là cỏ — cỏ là sinh vật sản xuất hay sinh vật tiêu thụ bậc 1?', 'The first link is grass—is grass a producer or a level-1 consumer?')
              },
              {
                text: q('Bậc 2 vì cút đất chỉ đứng ngay sau con kiến trong chuỗi thức ăn này', 'Level 2 because the antlion sits right after the ant in this chain'),
                correct: false,
                feedback: q('Kiến ăn rầy chứ không ăn cỏ — vậy kiến đã là sinh vật tiêu thụ bậc mấy rồi?', 'Ants eat aphids rather than grass—so what consumer level is the ant already?')
              },
              {
                text: q('Bậc 1 vì cút đất là loài săn mồi ăn thịt trực tiếp đầu tiên dưới lớp cát', 'Level 1 because the antlion is the first predator hunting under the sand'),
                correct: false,
                feedback: q('Sinh vật tiêu thụ bậc 1 ăn trực tiếp sinh vật sản xuất — cút đất có ăn cỏ không?', 'Primary consumers eat producers directly—does an antlion eat grass?')
              }
            ],
            hint: q('Trong chuỗi này, con nào ăn trực tiếp sinh vật sản xuất? Con đếm tiếp từ đó thì sao?', 'In this chain, which animal eats the producer directly? What if you count on from there?'),
            explain: q(
              'Trong chuỗi cỏ → rầy → kiến → cút đất, cỏ là sinh vật sản xuất, rầy là tiêu thụ bậc 1, kiến là tiêu thụ bậc 2, nên cút đất là sinh vật tiêu thụ bậc 3.',
              'In grass → aphid → ant → antlion, grass is the producer, aphid is level 1, ant is level 2, making the antlion a level-3 consumer.'
            )
          },
          {
            id: 'b8kb-p2',
            type: 'mcq',
            kind: 'find-error',
            skill: 'b8-kb-why',
            prompt: q(
              'Bạn Phúc nói: "Cút đất nằm dưới cát cả đời, già rồi chết luôn trong hố." Phúc nhầm ở điểm nào?',
              'Phuc says: "An antlion lives under sand its whole life and dies of old age inside its pit." Where is Phuc wrong?'
            ),
            figure: { svg: D.figP2(), alt: q('Hố cát có cút đất bên cạnh câu hỏi liệu nó có ở hố cả đời không', 'Sand pit with antlion beside a question asking if it stays in the pit forever') },
            options: [
              {
                text: q('Cút đất không sống dưới cát mà chỉ chui xuống hố ngủ vào ban đêm', 'Antlions do not live in sand and only drop into pits to sleep at night'),
                correct: false,
                feedback: q('Ban ngày con kiến đi ngang hố thì cút đất đang ở đâu?', 'During the day when an ant walks past, where is the antlion waiting?')
              },
              {
                text: q('Cút đất chỉ ở hố một ngày rồi bỏ đi đào hang sâu dưới gốc cây', 'Antlions stay in a pit for one day before digging deep burrows under trees'),
                correct: false,
                feedback: q('Đáy hố có hang nào ăn sâu xuống không? Con coi lại hộp nhầm lẫn ở phần giảng nhé?', 'Is there a deep burrow below the pit? Could you check the common mix-up box again?')
              },
              {
                text: q('Đó chỉ là ấu trùng; lớn đủ nó kết kén, hoá con có cánh bay đi', 'Only a larva; once grown it forms a cocoon and becomes winged'),
                correct: true,
                feedback: q('Cút đất là giai đoạn ấu trùng; khi lớn đủ nó kết kén rồi hoá thành côn trùng trưởng thành có cánh bay đi.', 'The sand-pit stage is the larva; when grown it spins a cocoon and emerges as a winged adult.')
              },
              {
                text: q('Cút đất sau khi ăn nhiều kiến sẽ biến thành kiến chúa đi xây tổ mới', 'After eating many ants, an antlion turns into a queen ant to start a colony'),
                correct: false,
                feedback: q('Cút đất có phải là một loài kiến không?', 'Is an antlion actually a species of ant?')
              }
            ],
            hint: q('Con nhớ con sâu với con bướm: chữ ấu trùng cho con biết điều gì về tuổi của con vật?', 'Think of a caterpillar and a butterfly: what does the word larva tell you about age?'),
            explain: q(
              'Con cút đất đào hố chỉ là giai đoạn ấu trùng. Khi lớn đủ, nó kết kén dưới cát rồi hoá thành con trưởng thành có cánh dài bay đi giao phối và đẻ trứng.',
              'The pit-digging antlion is only the larval stage. Once grown, it spins a cocoon and emerges as a long-winged adult that flies off to mate and lay eggs.'
            )
          },
          {
            id: 'b8kb-p3',
            type: 'mcq',
            kind: 'what-if',
            skill: 'b8-kb-why',
            prompt: q(
              'Giả sử nhà ngoại tráng xi măng hết khoảng đất cát dưới hiên. Mấy con cút đất ở đó dễ ra sao, vì sao?',
              'Suppose Grandma paves the entire sandy porch strip with concrete. What likely happens to the antlions there, and why?'
            ),
            figure: { svg: D.figP3(), alt: q('Khoảng sân dưới hiên đã tráng xi măng cứng và hai con kiến đi qua', 'Porch floor paved with solid concrete with two ants walking across') },
            options: [
              {
                text: q('Chúng vẫn ở lại đục lỗ nhỏ trên mặt xi măng để tiếp tục bẫy kiến như trước', 'They stay behind and chip tiny funnels into the concrete to trap ants as before'),
                correct: false,
                feedback: q('Ấu trùng cút đất bé xíu dùng đầu hất hạt cát tơi — nó có đục được nền xi măng cứng không?', 'A tiny larva flicks loose sand with its head—can it carve funnels into solid concrete?')
              },
              {
                text: q('Chúng leo lên mái hiên giăng mạng bắt kiến từ trên cao', 'They climb the roof and spin webs to catch ants from above'),
                correct: false,
                feedback: q('Cút đất có tuyến tơ giăng mạng như nhện không?', 'Do antlions have silk glands to spin webs like spiders?')
              },
              {
                text: q('Chúng vẫn sống khoẻ ngay trên nền xi măng vì kiến đi qua hiên còn rất nhiều', 'They thrive right on bare concrete because plenty of ants still cross the porch'),
                correct: false,
                feedback: q('Kiến đi ngang nhiều, nhưng cút đất bắt chúng bằng cách nào? Cách đó còn làm được trên xi măng không?', 'Many ants pass, but how does an antlion catch them? Would that still work on concrete?')
              },
              {
                text: q('Mất chỗ đào hố cát khô nên chúng phải dời đi nơi khác hoặc chết đói', 'Without dry sand to dig pits, they must relocate or starve nearby'),
                correct: true,
                feedback: q('Cát khô là nhân tố vô sinh cần thiết để dựng bẫy; mất cát khô thì chúng không bắt được mồi dù kiến vẫn còn.', 'Dry sand is an essential abiotic factor for trapping; without it, they cannot hunt even if ants remain.')
              }
            ],
            hint: q('Con kể ra thử: cút đất cần những thứ gì để kiếm ăn? Thứ nào không còn sau khi tráng xi măng?', 'List what an antlion needs to feed itself. Which of those is gone after the concrete?'),
            explain: q(
              'Tráng xi măng làm mất hoàn toàn lớp cát khô tơi cần để đào hố phễu. Dù kiến vẫn còn đi qua, cút đất không dựng được bẫy nên phải dời đi tìm chỗ cát khô khác hoặc chết đói.',
              'Concrete removes the dry loose sand needed to dig funnel traps. Even though ants remain, antlions cannot hunt there and must relocate to dry sand or starve.'
            )
          },
          {
            id: 'b8kb-p4',
            type: 'numeric',
            kind: 'compute',
            skill: 'b8-kb-act',
            prompt: q(
              'Giả sử thả 50 con kiến vào hố cát mịn thì 44 con bị bắt; thả 50 con vào hố cát thô thì 26 con bị bắt. Cát mịn bắt hơn cát thô bao nhiêu phần trăm?',
              'Suppose 50 ants are dropped into fine-sand pits and 44 are caught; 50 ants in coarse-sand pits yield 26 caught. How many percentage points higher is fine sand?'
            ),
            figure: { svg: D.figP4(), alt: q('Sơ đồ so sánh 44 trên 50 ở cát mịn với 26 trên 50 ở cát thô để tìm hiệu phần trăm', 'Diagram comparing 44 of 50 in fine sand versus 26 of 50 in coarse sand to find percent difference') },
            answer: 36,
            tolerance: 0,
            unit: q('%', '%'),
            commonErrors: [
              { value: 18, feedback: q('18 mới là hiệu số con kiến (44 − 26) trên 50 con — con đã đổi sang phần trăm chưa?', '18 is just the difference in ant count (44 − 26) out of 50—did you convert to percent?') },
              { value: 88, feedback: q('88% mới là tỉ lệ ở cát mịn — đề hỏi cao hơn cát thô bao nhiêu phần trăm cơ mà?', '88% is only the fine-sand rate—how much higher is it than the coarse-sand rate?') },
              { value: 70, feedback: q('Con đang gộp hai loại cát làm một; đề hỏi chung cả hai hay so loại này với loại kia?', 'You merged the two sands; does the question ask for both together or compare one with the other?') }
            ],
            hint: q('Mỗi loại cát thả bao nhiêu con, bắt được mấy con? Đề muốn so hai tỉ lệ bằng phép gì?', 'How many ants went into each sand and how many were caught? Which operation compares two rates?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: đã có tỉ lệ riêng của từng loại cát chưa, và đề hỏi chênh nhau hay gộp lại?', 'Not yet. Ask: do you have a rate for each sand, and does the question want the gap or the total?'),
            explain: q(
              'Tỉ lệ ở cát mịn là 44 : 50 = 88%. Tỉ lệ ở cát thô là 26 : 50 = 52%. Cát mịn cao hơn cát thô là 88% − 52% = 36%.',
              'Fine-sand rate = 44 / 50 = 88%. Coarse-sand rate = 26 / 50 = 52%. Difference = 88% − 52% = 36%.'
            )
          },
          {
            id: 'b8kb-p5',
            type: 'order',
            kind: 'explain',
            skill: 'b8-kb-act',
            prompt: q(
              'Sắp đúng thứ tự 5 chặng của một lần cút đất đào bẫy và bắt mồi.',
              'Arrange the 5 stages of an antlion building a trap and catching prey.'
            ),
            figure: { svg: D.figP5(), alt: q('Năm ô số trống từ 1 tới 5 để sắp năm chặng bắt mồi của cút đất', 'Five blank numbered boxes 1 to 5 for ordering antlion hunting stages') },
            items: [
              { text: q('Đi giật lùi theo vòng tròn, hất cát thành hố phễu', 'Walk backward in circles, flicking sand into a funnel') },
              { text: q('Vùi mình dưới đáy hố, chỉ ló hai hàm cong', 'Bury its body at the bottom, leaving only curved jaws') },
              { text: q('Kiến bước qua miệng hố làm các hạt cát lăn xuống', 'An ant steps onto the rim and sets sand grains rolling') },
              { text: q('Cút đất hất cát lên làm kiến trượt xuống đáy', 'The antlion flicks sand so the ant slides to the bottom') },
              { text: q('Ăn xong, cút đất hất vỏ xác khô ra khỏi miệng hố', 'After feeding, it tosses the dry shell out of the pit') }
            ],
            hint: q('Con thử đóng vai cút đất: chuyện này xảy ra rồi thì chuyện nào mới xảy ra được?', 'Pretend to be the antlion: once this has happened, what can happen next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Cút đất đào hố phễu trước, vùi mình dưới đáy chờ sẵn; khi kiến bước qua làm cát lăn, nó hất cát cho kiến tuột xuống rồi ăn xong hất xác khô ra ngoài.',
              'The antlion digs its funnel first and hides below; when an ant triggers sliding sand, it flicks sand to pull the ant down, then tosses the empty shell out afterward.'
            )
          },
          {
            id: 'b8kb-p6',
            type: 'mcq',
            kind: 'real-world',
            skill: 'b8-kb-act',
            prompt: q(
              'Giả sử bảng nêu 4 chỗ đất: hạt 0,3 tới 3\u00A0mm, ướt 0 tới 20 ngày mỗi tháng. Chỗ dễ có nhiều hố: hạt không quá 0,5\u00A0mm và ướt không quá 2 ngày mỗi tháng. Chọn chỗ nào?',
              'Suppose the table lists 4 ground spots: grain 0.3 to 3\u00A0mm, wet 0 to 20 days per month. Pit-friendly spots have grain at most 0.5\u00A0mm and at most 2 wet days. Which fits?'
            ),
            figure: { svg: D.figP6(), alt: q('Bảng bốn chỗ đất A, B, C, D với cột cỡ hạt milimét và số ngày ướt mỗi tháng', 'Table of four ground spots A, B, C, D showing grain size in mm and wet days per month') },
            options: [
              {
                text: q('Chỗ A vì cỡ hạt 0,3\u00A0mm rất mịn', 'Spot A because 0.3\u00A0mm is very fine'),
                correct: false,
                feedback: q('Chỗ A bị ướt tới 20 ngày mỗi tháng — có đạt điều kiện không quá 2 ngày ướt không?', 'Spot A is wet 20 days per month—does that meet the limit of at most 2 wet days?')
              },
              {
                text: q('Chỗ B vì 0 ngày bị ướt, khô ráo nhất bảng', 'Spot B because 0 wet days is the driest spot'),
                correct: false,
                feedback: q('Chỗ B có hạt to tới 3\u00A0mm — có đạt điều kiện không quá 0,5\u00A0mm không?', 'Spot B has 3\u00A0mm coarse grains—does that fit the 0.5\u00A0mm maximum?')
              },
              {
                text: q('Chỗ C vì hạt 0,3\u00A0mm và chỉ ướt 1 ngày mỗi tháng', 'Spot C because grains are 0.3\u00A0mm and wet only 1 day monthly'),
                correct: true,
                feedback: q('Chỗ C có hạt 0,3\u00A0mm (không quá 0,5\u00A0mm) và chỉ 1 ngày ướt (không quá 2 ngày).', 'Spot C satisfies both rules: 0.3\u00A0mm is within 0.5\u00A0mm and 1 wet day is within 2 days.')
              },
              {
                text: q('Chỗ D vì cả cỡ hạt lẫn số ngày ướt đều ở mức trung bình', 'Spot D because both its grain size and wet days are mid-range'),
                correct: false,
                feedback: q('Con so từng số của chỗ D với hai yêu cầu: số nào đạt?', 'Compare each number of spot D with the two needs: which one passes?')
              }
            ],
            hint: q('Đề có mấy yêu cầu? Chỗ nào qua được hết các yêu cầu đó?', 'How many needs are there? Which spot passes them all?'),
            explain: q(
              'Chỗ B (3\u00A0mm) và D (2\u00A0mm, 12 ngày) có hạt quá thô, còn chỗ A (20 ngày) bị ướt quá nhiều. Chỉ chỗ C (0,3\u00A0mm, 1 ngày ướt) đạt đủ hai tiêu chí.',
              'Spots B (3\u00A0mm) and D (2\u00A0mm, 12 days) are too coarse, while Spot A (20 days) stays wet too often. Only Spot C (0.3\u00A0mm, 1 wet day) meets both rules.'
            )
          }
        ]
      },

      apply: {
        intro: q(
          'Đem điều vừa học soi sang chuyện quan sát dưới hiên nhà và thiết kế thí nghiệm. Các tình huống dưới đây đều là giả sử để con luyện suy luận.',
          'Bring what you learned to porch observations and fair tests. The scenarios below are assumed cases for practice.'
        ),
        questions: [
          {
            id: 'b8kb-a1',
            type: 'mcq',
            kind: 'real-world',
            skill: 'b8-kb-why',
            prompt: q(
              'Giả sử dưới cùng mái hiên, cùng loại cát, khúc trái có 12 hố, khúc phải không có hố nào; trên khúc phải có chỗ mái thủng nhỏ. Nghi gì và kiểm sao?',
              'Suppose under one porch roof with the same sand, the left strip has 12 pits and the right has none; a small roof leak sits above the right. Suspect and test?'
            ),
            figure: { svg: D.figA1(), alt: q('Khúc cát trái có 12 hố so với khúc cát phải có 0 hố dưới mái hiên', 'Left sand strip with 12 pits versus right strip with 0 pits under eaves') },
            options: [
              {
                text: q('Nghi nước dột làm cát khúc phải hay ướt; người lớn vá mái hoặc che bạt, giữ nguyên thứ khác, đếm hố mỗi tuần 1 tháng', 'Suspect drips keep right sand wet; adults patch roof or hang tarp, keep rest equal, count pits weekly for 1 month'),
                correct: true,
                feedback: q('Che chỗ dột trong khi giữ nguyên cát và các yếu tố khác rồi đếm lại hố mỗi tuần trong 1 tháng kiểm đúng nguyên nhân.', 'Blocking the drip while keeping sand and other factors unchanged and counting pits weekly for 1 month tests it cleanly.')
              },
              {
                text: q('Nghi kiến chỉ đi bên trái; rắc vụn bánh ngọt bên phải xem 10 phút sau kiến có chạy sang không', 'Suspect ants only walk left; sprinkle crumbs on the right to see if ants arrive in 10 minutes'),
                correct: false,
                feedback: q('Kiến chạy sang ăn bánh thì con biết thêm gì về chuyện cút đất không đào hố ở đó?', 'If ants come for crumbs, what does that tell you about why no pits are dug there?')
              },
              {
                text: q('Nghi cát bên phải thiếu dinh dưỡng; xúc toàn bộ cát hai bên đổi chỗ cho nhau rồi đứng coi ngay chiều đó', 'Suspect right sand lacks nutrients; swap all sand between both sides and watch that same afternoon'),
                correct: false,
                feedback: q('Hai khúc vốn cùng loại cát; vậy đổi cát cho nhau có thử tới chỗ khác nhau giữa hai khúc không?', 'Both strips already have the same sand; so does swapping it test what differs between them?')
              },
              {
                text: q('Nghi khúc phải ít nắng hơn nên cút đất sợ tối; treo đèn sáng rọi vào khúc phải suốt 1 đêm rồi đếm hố', 'Suspect right side is too dark; hang a bright lamp over the right strip for 1 night and count pits'),
                correct: false,
                feedback: q('Cút đất vốn vùi mình dưới cát tối; vậy nó có sợ tối không? Hai khúc còn khác nhau ở đâu?', 'An antlion lives buried in dark sand; is it afraid of the dark? What else differs between the strips?')
              }
            ],
            hint: q('Con so hai khúc: thứ gì giống, thứ gì khác? Trời mưa thì chỗ khác đó gây ra chuyện gì?', 'Compare the strips: what is the same and what differs? On a rainy day, what would that difference do?'),
            explain: q(
              'Nước nhỏ qua chỗ mái thủng làm cát khúc phải hay bị ướt nên cút đất không đào hố. Để kiểm tra, người lớn vá mái hoặc che tấm bạt, giữ nguyên mọi thứ khác rồi đếm số hố hai khúc mỗi tuần trong 1 tháng.',
              'Drips from the roof leak keep the right strip wet so antlions avoid it. Adults can patch or tarp the leak, keep everything else equal, and count pits on both sides weekly for 1 month.'
            )
          },
          {
            id: 'b8kb-a2',
            type: 'mcq',
            kind: 'real-world',
            skill: 'b8-kb-act',
            prompt: q(
              'Giả sử nhóm con muốn biết cút đất nhịn đói lâu có đào hố rộng hơn không. Cách so nào công bằng nhất?',
              'Suppose your group wants to test if hungrier antlions dig wider pits. Which test is fairest?'
            ),
            figure: { svg: D.figA2(), alt: q('Hai hố cát kích thước nhỏ và lớn hơn cạnh nhau kèm câu hỏi so sao công bằng', 'Smaller and wider sand pits side by side asking how to run a fair test') },
            options: [
              {
                text: q('Cho con to nhịn 5 ngày ở cát mịn, con nhỏ mới ăn ở cát thô rồi đo miệng hố so sánh cả hai', 'Fast large larvae 5 days in fine sand and feed small ones in coarse sand, then measure both'),
                correct: false,
                feedback: q('Vừa đổi cỡ con vật vừa đổi loại cát thì sao biết miệng hố rộng hơn là do nhịn đói?', 'If larva size and sand type both vary, how do you know hunger caused the wider pit?')
              },
              {
                text: q('Các con cùng cỡ, cùng khay cát khô, chỉ đổi số ngày nhịn, đo bằng thước, nhiều con/nhóm', 'Equal larvae in matching dry sand, vary only fasting days, measure with ruler, many each'),
                correct: true,
                feedback: q('Giữ nguyên cỡ con vật, khay cát và độ khô, chỉ đổi số ngày nhịn trên nhiều con mỗi nhóm cho kết quả chắc chắn.', 'Matching larva size, sand trays, and dryness while varying only fasting days across many larvae per group gives fair data.')
              },
              {
                text: q('Bắt một con duy nhất cho nhịn 7 ngày, thấy nó đào hố rộng là đủ kết luận nhịn đói làm hố rộng hơn', 'Take just one larva, fast it 7 days; seeing a wide pit proves hunger makes pits wider'),
                correct: false,
                feedback: q('Không có nhóm không nhịn đói để đối chiếu thì sao biết hố đó rộng hơn hay vẫn bình thường?', 'Without a fed group to compare against, how do you know that pit is wider than usual?')
              },
              {
                text: q('Ra sân chọn đại 2 hố rộng và 2 hố hẹp rồi đoán chủ nhân hố rộng đang đói bụng hơn', 'Pick 2 wide pits and 2 narrow pits outdoors and guess the wide-pit owners are hungrier'),
                correct: false,
                feedback: q('Con có biết mấy con ngoài sân cùng cỡ hay nhịn đói bao nhiêu ngày không?', 'Do you know whether outdoor larvae are the same size or how long each went without food?')
              }
            ],
            hint: q('Chỉ nên thay đổi yếu tố duy nhất nào giữa các nhóm, đo bằng gì và mỗi nhóm cần một con hay nhiều con?', 'Which single factor should vary across groups, what tool measures the rim, and do you need one or many larvae?'),
            explain: q(
              'Muốn so công bằng, dùng các con cút đất cùng cỡ, cùng khay cát và cùng độ khô, chỉ đổi số ngày nhịn đói, đo miệng hố bằng thước và làm trên nhiều con mỗi nhóm.',
              'For a fair test, use equal-sized antlions in matching dry sand trays, vary only fasting days, measure pit rims with a ruler, and test many larvae per group.'
            )
          },
          {
            id: 'b8kb-a3',
            type: 'open',
            kind: 'explain',
            skill: 'b8-kb-act',
            prompt: q(
              'Em nhỏ đòi đổ nước vào hố cho con cút đất trồi lên rồi bắt bỏ hộp chơi. Con trả lời em thế nào?',
              'Your younger sibling wants to pour water into the pit to flush out the antlion and keep it in a box. What do you say?'
            ),
            figure: { svg: D.figA3(), alt: q('Biểu tượng đổ nước bên cạnh hố cát và câu hỏi con nói gì với em', 'Pour-water box next to a sand pit asking what to tell a younger sibling') },
            points: [
              q('Ngăn em đổ nước: hố cát hư hết, nó phải đào lại từ đầu và mất chỗ kiếm ăn.', 'Stop pouring water: it ruins the pit, forcing the larva to rebuild from scratch.'),
              q('Gợi cách coi nhẹ nhàng: ngồi yên, thả nhẹ vài hạt cát bên vách coi nó hất.', 'Suggest gentle watching: sit quietly and drop a few grains on the slope to see flicks.'),
              q('Coi xong để con vật ở chỗ cũ, không bắt nhốt, rồi đi rửa tay bằng xà bông.', 'Leave the insect in place without trapping it, then wash hands with soap.')
            ],
            model: q(
              'Đừng đổ nước vô hố em ơi! Nước làm hư hết cái bẫy, con cút đất phải cực công đào lại từ đầu. Mình ngồi yên coi, thả nhẹ vài hạt cát bên vách là thấy nó hất cát lên liền. Coi xong để nó ở yên chỗ cũ rồi mình đi rửa tay sạch nhé.',
              'Please do not pour water in! That wrecks the funnel and forces the antlion to dig all over again. Let us sit quietly and drop a few sand grains on the wall to watch it flick sand. Afterward, leave it right there and go wash our hands.'
            ),
            explain: q(
              'Câu trả lời tốt nêu đủ ba ý: không đổ nước vì làm hư hố khiến nó phải đào lại; ngồi yên thả nhẹ vài hạt cát bên vách để quan sát; coi xong để nó ở chỗ cũ và rửa tay sạch.',
              'A strong reply covers three points: do not pour water because it ruins the pit; sit quietly and drop a few grains to watch; leave the insect in place and wash hands afterward.'
            ),
            hint: q('Đổ nước làm gì với cái hố cát, có cách nào xem thú vị mà không phá bẫy, và coi xong cần làm gì?', 'What does water do to the sand trap, how can you watch gently without harming it, and what should you do after?')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không bắt con vật): chuẩn bị một chén cát khô hoặc đường cát và một chén muối hột; dùng muỗng khoét mỗi chén một cái phễu; thả nhẹ một hạt đậu lên vách xem bên nào trượt nhiều hơn; đo miệng phễu bằng thước; viết 2 câu nối điều con thấy với hố của cút đất.',
          'At-home mission (no live insects): prepare one bowl of dry sand or granulated sugar and one bowl of coarse salt; scoop a small funnel in each with a spoon; gently place a bean on each slope to see which slides more; measure each rim with a ruler; write 2 sentences linking this to an antlion pit.'
        )
      },

      review: {
        cards: [
          { id: 'b8kb-r1', front: q('Con cút đất (kiến sư tử) thực ra là con vật gì?', 'What animal is an antlion larva actually?'), back: q('Là ấu trùng của một loài côn trùng có cánh dài; nhiều loài đào hố cát hình phễu để bẫy kiến.', 'The larva of a long-winged insect; many species dig funnel-shaped sand pits to trap ants.') },
          { id: 'b8kb-r2', front: q('Vì sao kiến bước lên vách hố cút đất lại dễ trượt xuống đáy?', 'Why do ants easily slide down an antlion pit wall?'), back: q('Vách cát khô dốc gần hết mức chịu được nên cát dưới chân lăn xuống, cộng thêm cút đất hất cát lên.', 'The dry wall sits nearly as steep as sand can hold so grains roll underfoot while the antlion flicks sand.') },
          { id: 'b8kb-r3', front: q('Hai con số thật từ nghiên cứu nước ngoài về hố cút đất là gì?', 'What are two real measurements from foreign studies of antlion pits?'), back: q('Loài ở Costa Rica đào hố cát mịn rộng 39\u00A0mm, sâu 18\u00A0mm; sau khi hất cát, vách dốc khoảng 27° lên 31°.', 'A Costa Rica species builds fine-sand pits 39\u00A0mm wide by 18\u00A0mm deep; flicking steepens walls from ~27° to ~31°.') },
          { id: 'b8kb-r4', front: q('Cút đất thường chọn môi trường thế nào để đào hố?', 'What kind of spot does an antlion choose for digging?'), back: q('Chỗ đất cát khô, tơi và có mái che ít bị mưa gió như dưới mái hiên.', 'Dry, loose sand sheltered from rain and wind, such as beneath porch eaves.') },
          { id: 'b8kb-r5', front: q('Khi quan sát hố cút đất ngoài trời cần nhớ nguyên tắc an toàn gì?', 'What safety rules apply when watching antlion pits outdoors?'), back: q('Chỉ ngồi coi, không móc tay vào hố hay hang lạ, tránh gần nước sâu và rửa tay bằng xà bông sau khi coi.', 'Only watch, never poke hands into strange pits or holes, stay away from deep water, and wash hands with soap.') }
        ]
      },

      summary: {
        figure: { svg: D.summary(), alt: q('Sơ đồ tóm tắt: hố phễu cát khô 39 nhân 18 mm và độ dốc 27 lên 31 độ', 'Summary diagram: dry sand funnel 39 by 18 mm and slope 27 to 31 degrees') },
        keyPoints: [
          { svg: D.kp1(), alt: q('Ấu trùng cút đất đào hố phễu trong cát khô để bẫy kiến', 'Antlion larva digging a funnel pit in dry sand to trap ants'), text: q('Cút đất là ấu trùng đào hố phễu cát khô để bẫy kiến.', 'Antlions are larvae that dig dry sand funnels to trap ants.') },
          { svg: D.kp2(), alt: q('Số đo ở Costa Rica: hố 39 nhân 18 mm và vách dốc 27 lên 31 độ', 'Costa Rica data: 39 by 18 mm pit and 27 to 31 degree slope'), text: q('Costa Rica: hố mịn 39×18\u00A0mm, vách dốc ~27° lên ~31°.', 'Costa Rica: 39×18\u00A0mm fine pit, slope ~27° to ~31°.') },
          { svg: D.kp3(), alt: q('So phần trăm bắt mồi từng loại cát và đọc đủ hai cột bảng', 'Compare capture percent per sand type and read both table columns'), text: q('So tỉ lệ bắt bằng phần trăm và kiểm đủ hai cột bảng.', 'Compare capture rates in percent and check both table columns.') },
          { svg: D.ch1d(), alt: q('Hố cát dưới mái hiên khô ráo, chỉ quan sát nhẹ nhàng', 'Dry sheltered sand pit for gentle observation only'), text: q('Chỉ ngồi coi, không thò tay vào hố lạ và rửa tay sạch.', 'Watch gently, keep hands out of holes, and wash hands after.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Ôn lại nhân tố vô sinh, nhân tố hữu sinh và môi trường sống.', 'Review abiotic factors, biotic factors, and habitats.') },
          { lesson: 'b8-ecosystem', note: q('Ôn lại chuỗi thức ăn và các bậc sinh vật tiêu thụ.', 'Review food chains and consumer trophic levels.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tại sao thế?', verified: '2027-01-01', title: q('Bí mật chiếc bẫy cát của kiến sư tử', 'The secret of the antlion sand trap (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=tMIjnlIicG4' },
      { kind: 'video', lang: 'en', source: 'WonderAtlas_TV', verified: '2027-01-01', title: q('Côn trùng nhỏ dựng bẫy cát (tiếng Anh)', 'How a tiny insect builds a perfect sand trap'), url: 'https://www.youtube.com/watch?v=pesl55sI088' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
