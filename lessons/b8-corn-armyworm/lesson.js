/* Lesson b8-corn-armyworm (version 1): Sâu keo trong đọt bắp: cả ổ trứng nở mà sao chỉ còn một con?
 * Khoa học tự nhiên 8 — Mở rộng (Sinh vật và môi trường).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Đại học Florida IFAS, Fall Armyworm (ask.ifas.ufl.edu/publication/IN255/pdf) [trích]:
 *   mỗi ổ thường 100 tới 200 trứng; số sâu thường giảm còn một tới hai con mỗi cây vì chúng ăn lẫn nhau.
 * - FAO 2018, hướng dẫn quản lí sâu keo mùa thu trên bắp (openknowledge.fao.org/server/api/core/bitstreams/c43afcac-6262-4152-afd4-70cd4ac46584/content) [trích]:
 *   mỗi đọt thường chỉ thấy một hoặc hai con vì lớn lên chúng ăn nhau để bớt giành đồ ăn;
 *   sâu non thả tơ theo gió qua cây khác; sâu lớn chui vô đất thành nhộng.
 * - Murata và cộng sự 2023, JARQ (doi.org/10.6090/jarq.57.123) [trích]:
 *   nuôi càng đông thì tỉ lệ sống càng giảm, chủ yếu do ăn lẫn nhau; có giấy để núp thì sống nhiều hơn.
 * - AN TOÀN: MedlinePlus (medlineplus.gov/ency/article/002492.htm) rửa nước sạch ít nhất 15 phút;
 *   NHS (nhs.uk/conditions/poisoning/) nuốt chất độc, khó thở gọi cấp cứu; QĐ 1166/QĐ-TTg (115 hoặc 113).
 * - Video (2027-01-01): Nông nghiệp xanh (sâu keo vô Việt Nam năm 2019), Noble Research Institute.
 * - Số liệu trong các câu hỏi, bảng bốn cách chăm ruộng và trò chơi là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|trứng|cây|ổ|hộp|ngày|lần|ô|hạt|phút|câu|ngăn)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (worms?|eggs?|plants?|masses?|boxes?|days?|times?|sprays?|plots?|beans?|min|sentences?|cells?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['b8-corn-armyworm/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.eggMass(100, 74, 1.35) +
      t(100, 152, 'Cả ổ trứng nở', 'Whole mass', { size: 22, weight: 700, fill: BLUE }) +
      arr(166, 76, 224, 76, ORANGE) +
      D.maize(300, 86, 0.9) + D.bigWorm(300, 56, 0.72) +
      t(300, 152, 'Còn 1 con ?', 'Only 1 left ?', { size: 22, weight: 800, fill: RED });
    return {
      svg: card(b, 192),
      alt: q('Bên trái là ổ trứng sâu keo màu kem; bên phải là đọt bắp xanh chỉ còn đúng một con sâu lớn.',
        'Left shows a cream armyworm egg mass; right shows a maize whorl with only one large larva left.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'young') {
      b = D.rect(68, 52, 264, 52, '#bbf7d0', '#15803d', 1.6, 10) +
        D.youngWorm(116, 72) + D.youngWorm(160, 84) + D.youngWorm(206, 70) + D.youngWorm(254, 82) + D.youngWorm(290, 72) +
        t(200, 156, 'Sâu mới nở: ở chung lá', 'Hatchlings share a leaf', { size: 22, weight: 700, fill: GREEN });
      return card(b, 190);
    }
    if (kind === 'tight') {
      b = D.maize(118, 92, 0.95) + D.bigWorm(118, 60, 0.72) +
        arr(186, 82, 226, 82, ORANGE) +
        D.rect(240, 40, 140, 82, '#fef2f2', RED, 1.5, 10) +
        t(310, 74, 'Đọt chật', 'Tight whorl', { size: 22, weight: 700, fill: RED }) +
        t(200, 162, 'Lớn lên: ăn lẫn nhau', 'Older: eat each other', { size: 22, weight: 700, fill: INK });
      return card(b, 196);
    }
    if (kind === 'field') {
      b = D.maize(82, 90, 0.78) + D.bigWorm(82, 64, 0.55) +
        D.maize(200, 90, 0.78) + D.bigWorm(200, 64, 0.55) +
        D.maize(318, 90, 0.78) + D.bigWorm(318, 64, 0.55) +
        t(200, 162, 'Nhiều cây → ruộng vẫn đông', 'Many plants → still heavy', { size: 22, weight: 700, fill: BLUE });
      return card(b, 196);
    }
    b = D.eggMass(80, 74, 1.1) + arr(122, 74, 158, 74, SLATE) +
      D.bigWorm(204, 74, 0.8) + arr(246, 74, 282, 74, SLATE) +
      D.moth(326, 74, 0.95) +
      t(200, 158, 'Trứng → sâu → bướm đêm', 'Eggs → worm → moth', { size: 22, weight: 700, fill: INK });
    return card(b, 192);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, '1 ổ: 100–200 trứng', '1 mass: 100–200 eggs', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(10, 132, 380, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, 'Mỗi cây: thường 1–2 con', 'Per plant: 1–2 left', { size: 22, weight: 700, fill: ORANGE });
    return {
      svg: card(b, 208),
      alt: q('Số liệu thật: một ổ sâu keo thường có 100 tới 200 trứng; lớn lên thường chỉ còn một hoặc hai con mỗi cây bắp.',
        'Real figures: one egg mass has 100 to 200 eggs; older larvae usually drop to one or two per maize plant.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.rect(20, 22, 162, 102, '#ffffff', SLATE, 1.8, 8) +
        D.bigWorm(100, 64, 0.72) +
        t(100, 108, 'X: 8 → 2', 'X: 8 → 2', { size: 22, weight: 700, fill: BLUE }) +
        D.rect(218, 22, 162, 102, '#ffffff', SLATE, 1.8, 8) +
        D.youngWorm(272, 64) + D.youngWorm(312, 64) +
        t(298, 108, 'Y: 8 → 7', 'Y: 8 → 7', { size: 22, weight: 700, fill: GREEN }) +
        t(200, 160, 'Che lưới kín · vì sao ?', 'Netted · why ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 192), alt: q('Hai cây bắp che lưới kín: cây X thả 8 sâu lớn còn 2 con; cây Y thả 8 sâu mới nở còn 7 con.', 'Two netted plants: plant X started with 8 large larvae and kept 2; plant Y started with 8 hatchlings and kept 7.') };
    }
    if (kind === 'c2') {
      b = D.rearingBox(26, 18, 152, 74) +
        D.rect(42, 36, 50, 22, '#bbf7d0', '#15803d', 1.3, 4) +
        D.bigWorm(130, 56, 0.58) +
        t(102, 114, 'Đủ lá', 'Full leaf', { size: 22, weight: 700, fill: INK }) +
        D.rearingBox(222, 18, 152, 74) +
        D.bigWorm(298, 56, 0.58) +
        t(298, 114, 'Thiếu lá', 'Low leaf', { size: 22, weight: 700, fill: INK }) +
        t(200, 162, 'Cách thử nào chắc ?', 'Best test ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 194), alt: q('So sánh hộp nuôi đủ lá và hộp thiếu lá để xem thiếu lá có làm sâu ăn nhau nhiều hơn không.', 'Comparing full-leaf and low-leaf boxes to test whether food shortage increases cannibalism.') };
    }
    if (kind === 'p1') {
      b = D.rect(24, 32, 154, 88, '#f1f5f9', LINE, 1.6, 8) +
        t(101, 68, 'Cùng loài', 'Same species', { size: 22, weight: 700, fill: INK }) +
        arr(184, 76, 224, 76, SLATE) +
        D.rect(230, 32, 146, 88, '#f1f5f9', LINE, 1.6, 8) +
        t(303, 86, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 160, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 192), alt: q('Cạnh tranh giữa các con cùng loài khi quá đông; hỏi chuyện nào cùng cách đó.', 'Competition among individuals of one species when crowded; asking which case matches.') };
    }
    if (kind === 'p2') {
      b = D.maize(82, 74, 0.72) + D.bigWorm(82, 50, 0.5) +
        D.maize(154, 74, 0.72) + D.bigWorm(154, 50, 0.5) +
        t(294, 58, '2 000 cây', '2 000 plants', { size: 22, weight: 700, fill: BLUE }) +
        t(294, 114, 'Ít xịu ?', 'Tiny ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 160), alt: q('Ruộng 2 000 cây bắp, mỗi cây một con sâu lớn; bạn Nam nói ít xịu khỏi lo.', 'Field of 2 000 maize plants, one large worm each; Nam says that is tiny and no worry.') };
    }
    if (kind === 'p3') {
      b = D.maize(108, 90, 0.95) + D.youngWorm(92, 56) + D.youngWorm(118, 52) + D.youngWorm(104, 70) +
        t(294, 64, 'Trời lặng gió', 'Calm air', { size: 22, weight: 700, fill: BLUE }) +
        t(294, 130, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 174), alt: q('Những ngày trứng nở trời lặng gió, sâu non dồn lại trên ít cây bắp; hỏi chuyện gì dễ xảy ra.', 'Calm days at hatching leave young larvae crowded on few plants; asking what happens.') };
    }
    if (kind === 'p4') {
      b = D.rect(10, 18, 174, 138, '#f1f5f9', null, 0, 10) +
        t(97, 54, '5 × 160 con', '5 × 160', { size: 22, weight: 800, fill: INK }) +
        t(97, 108, '200 cây bắp', '200 plants', { size: 22, weight: 700, fill: BLUE }) +
        arr(188, 88, 210, 88, SLATE) +
        D.rect(214, 18, 176, 138, '#eff6ff', null, 0, 10) +
        t(302, 54, 'Mất mấy con', 'How many lost', { size: 22, weight: 700, fill: BLUE }) +
        t(302, 108, '? con', '? worms', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 174), alt: q('Năm ổ trứng mỗi ổ nở 160 con trên 200 cây bắp, hai tuần sau mỗi cây còn một con; tính số sâu mất đi.', 'Five egg masses of 160 larvae across 200 maize plants, one left per plant after two weeks; find larvae lost.') };
    }
    if (kind === 'p5') {
      b = [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 34, 62, 62, '#f1f5f9', null, 0, 10) +
          t(x + 31, 74, String(n), String(n), { size: 24, weight: 800, fill: INK });
      }).join('');
      return { svg: card(b, 128), alt: q('Năm ô trống đánh số 1 đến 5 để xếp thứ tự năm chặng vòng đời sâu keo.', 'Five empty numbered boxes 1 to 5 to order five life-cycle stages of the armyworm.') };
    }
    if (kind === 'p6') {
      var rows = [
        ['A', 8, 4],
        ['B', 37, 0],
        ['C', 12, 1],
        ['D', 24, 3]
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(60, 34, 'Cách?', 'Plan?', { size: 22, weight: 800, fill: INK }) +
        t(166, 34, 'Cây rách', 'Damaged', { size: 22, weight: 800, fill: INK }) +
        t(308, 34, 'Lần phun', 'Sprays', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<rect class="trow" data-plan="' + r[0] + '" data-hurt="' + r[1] + '" data-spray="' + r[2] + '" x="12" y="' + y + '" width="376" height="54" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
          t(60, y + 34, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          '<text x="166" y="' + (y + 34) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[1] + '</text>' +
          '<text x="310" y="' + (y + 34) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[2] + '</text>';
      });
      return { svg: card(b, 330), alt: q('Bảng bốn cách chăm ruộng A, B, C, D với số cây rách đọt trên 100 cây và số lần phun mỗi vụ.', 'Table of four crop plans A, B, C, D showing damaged plants per 100 and sprays per season.') };
    }
    if (kind === 'a1') {
      b = D.rect(20, 34, 140, 86, '#bbf7d0', '#15803d', 1.6, 8) +
        D.youngWorm(54, 66) + D.youngWorm(92, 84) + D.youngWorm(126, 66) + D.youngWorm(108, 98) +
        t(280, 64, '50 cây · sâu non', '50 plants · tiny', { size: 22, weight: 700, fill: BLUE }) +
        t(280, 130, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 174), alt: q('Tuần trước đã bắt hết sâu lớn trên 50 cây đánh dấu, tuần này lại đầy sâu nhỏ xíu trên lá.', 'After removing large larvae from 50 marked plants last week, tiny larvae appear on leaves this week.') };
    }
    if (kind === 'a2') {
      b = D.rect(20, 32, 162, 84, '#f1f5f9', LINE, 1.5, 8) +
        t(101, 64, 'Toàn bắp', 'Maize only', { size: 22, weight: 700, fill: INK }) +
        D.rect(218, 32, 162, 84, '#f1f5f9', LINE, 1.5, 8) +
        t(299, 64, 'Xen đậu', 'With beans', { size: 22, weight: 700, fill: INK }) +
        t(200, 156, 'So công bằng sao ?', 'Fair test ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 188), alt: q('So sánh ô trồng toàn bắp và ô trồng bắp xen đậu để kiểm tra cách nào ít sâu hơn.', 'Comparing maize-only plots against maize-with-beans plots in a fair test.') };
    }
    /* a3: strictly neutral colors (no green, blue, purple, orange, brown) */
    b = D.rect(36, 34, 96, 108, '#f1f5f9', LINE, 1.8, 8) +
      D.rect(68, 46, 32, 14, '#cbd5e1', LINE, 1.5, 3) +
      D.rect(58, 60, 52, 66, '#e2e8f0', LINE, 1.6, 6) +
      t(270, 66, 'Chai trong chòi', 'Bottle · shed', { size: 22, weight: 700, fill: INK }) +
      t(270, 134, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 178), alt: q('Chai thuốc trừ sâu để trong chòi khi em nhỏ định lấy ra tự pha.', 'A pesticide bottle in the farm shed that a young child is about to pick up.') };
  }

  function figSummary() {
    var b = D.eggMass(78, 76, 1.15) + arr(122, 76, 162, 76, ORANGE) +
      D.maize(214, 90, 0.85) + D.bigWorm(214, 62, 0.65) +
      arr(262, 76, 296, 76, SLATE) +
      D.maize(336, 90, 0.72) +
      t(200, 162, 'Đông → ăn nhau → 1–2 con/đọt', 'Crowded → 1–2 per whorl', { size: 22, weight: 700, fill: BLUE });
    return {
      svg: card(b, 194),
      alt: q('Tóm tắt: cả ổ trứng nở đông, lớn lên ăn lẫn nhau nên thường còn một hai con mỗi đọt.',
        'Summary: many hatch from one egg mass, older larvae eat each other, leaving one or two per whorl.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'egg' ? D.eggMass(48, 34, 1.1)
      : kind === 'worm' ? D.bigWorm(48, 34, 0.82)
      : D.maize(48, 38, 0.58);
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'b8ns-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử trạm thả 8 sâu lớn vô đọt cây X, 8 sâu mới nở lên lá cây Y, che lưới kín. Ba ngày sau X còn 2, Y còn 7. Vì sao?',
      'Suppose a station puts 8 large worms in plant X’s whorl and 8 hatchlings on plant Y, both netted. Three days later X has 2, Y has 7. Why?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Chim sâu ngoài vườn đã chui qua lưới bắt mất phần lớn sâu trên cây X.',
          'Garden birds slipped through the net and ate most worms on plant X.'),
        correct: false,
        feedback: q('Che lưới kín rồi thì chim có vô được không?', 'With the net closed, could birds get in?')
      },
      {
        text: q('Sâu lớn đã chui xuống đất hoá nhộng hết trong vòng ba ngày đó.', 'The large worms all went into the soil to pupate within those three days.'),
        correct: false,
        feedback: q('Nếu vậy vạch đất dưới gốc cây X phải thấy gì? Mà sao cả sáu con lại đi cùng lúc?', 'If so, what would be in the soil under plant X? And why would six go at once?')
      },
      {
        text: q('Sâu lớn cần nhiều chỗ ăn nên gặp nhau trong đọt chật là ăn nhau.', 'Large worms need more food and room, so they eat each other.'),
        correct: true,
        feedback: q('Lớn lên sâu cần nhiều thức ăn và chỗ núp, gặp nhau trong đọt chật nên ăn lẫn nhau, còn sâu mới nở thì chưa.',
          'Older worms need far more food and space, eating each other in the tight whorl, unlike tiny hatchlings.')
      },
      {
        text: q('Cây X cứng hơn cây Y nên sâu thả lên đó không ăn được lá.', 'Plant X is tougher than plant Y, so worms on it could not eat.'),
        correct: false,
        feedback: q('Đề có nói hai cây khác nhau không? Hai bên khác nhau ở chỗ nào?', 'Does the question say the plants differ? What is different between the two sides?')
      }
    ],
    explain: q('Sâu lớn cần nhiều nguồn thức ăn và chỗ núp hơn hẳn nên gặp nhau trong đọt bắp chật thì ăn lẫn nhau, làm cây X chỉ còn 2 con; sâu mới nở còn nhỏ nên chưa ăn nhau nhiều.',
      'Large larvae need far more food and shelter, so meeting in a tight whorl leads to cannibalism, leaving 2 on plant X; tiny hatchlings barely eat each other yet.')
  };

  var Q_C2 = {
    id: 'b8ns-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử trạm muốn biết THIẾU LÁ có làm sâu ăn nhau nhiều hơn không. Cách thử nào chắc nhất?',
      'Suppose the station tests whether LEAF SHORTAGE increases cannibalism. Which test is most reliable?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('20 hộp như nhau, mỗi hộp 1 sâu lớn 1 nhỏ: 10 đủ lá, 10 thiếu lá, rồi đếm.', '20 equal boxes, 1 big and 1 small: 10 full leaf, 10 low leaf, then count.'),
        correct: true,
        feedback: q('Giữ y cỡ hộp, cặp sâu và chỗ đặt, chỉ đổi lượng lá giữa hai nhóm 10 hộp giúp so thẳng ảnh hưởng thiếu lá.',
          'Matching boxes, pairs, and spot while changing only leaf amount across two 10-box groups isolates food shortage.')
      },
      {
        text: q('Bỏ thiếu lá vô cả 20 hộp giống nhau rồi sau hai ngày đếm số hộp mất sâu nhỏ.',
          'Give low leaves to all 20 identical boxes and count losses after two days.'),
        correct: false,
        feedback: q('Không có nhóm hộp đủ lá để đối chiếu thì sao biết thiếu lá làm ăn nhau nhiều hơn?',
          'Without a full-leaf group to compare against, how can you tell if shortage raised losses?')
      },
      {
        text: q('Đặt 10 hộp đủ lá trong chỗ mát, còn 10 hộp thiếu lá đem phơi ngoài nắng gắt.',
          'Put 10 full-leaf boxes in shade and 10 low-leaf boxes out in hot sun.'),
        correct: false,
        feedback: q('Đổi cả lượng lá lẫn nắng nóng thì sao biết kết quả khác là do thiếu lá hay do nắng?',
          'Changing both leaves and sunlight—how do you know which factor caused the difference?')
      },
      {
        text: q('Ra thẳng ruộng bắp đứng nhìn xem những cây nào bị rách lá nhiều nhất.',
          'Walk into the maize field and just see which plants have the tornest leaves.'),
        correct: false,
        feedback: q('Nhìn lá rách ngoài ruộng có tách riêng được chuyện thiếu lá làm sâu ăn nhau không?',
          'Does spotting torn leaves in a field isolate whether leaf shortage causes cannibalism?')
      }
    ],
    explain: q('Phép thử chắc nhất dùng 20 hộp giống nhau, mỗi hộp một sâu lớn và một sâu nhỏ, chia 10 hộp đủ lá và 10 hộp thiếu lá ở cùng chỗ rồi đếm số hộp mất sâu nhỏ sau 2 ngày.',
      'The best test uses 20 matching boxes with one large and one small larva each—10 full-leaf and 10 low-leaf in the same spot—counting missing small larvae after 2 days.')
  };

  var Q_P1 = {
    id: 'b8ns-p1', type: 'mcq', kind: 'connect',
    prompt: q('Sâu keo lớn giành đọt bắp là cạnh tranh giữa các con CÙNG loài khi quá đông. Chuyện nào cũng cùng cách đó?',
      'Large armyworms fighting for a whorl is SAME-species competition when crowded. Which case matches?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Cá lóc nằm rình dưới bờ cỏ rồi bất ngờ đớp bầy tép bơi ngang ruộng.',
          'A snakehead fish hides by grass and snaps up shrimp swimming past.'),
        correct: false,
        feedback: q('Cá lóc và tép là một loài hay hai loài?', 'Are snakeheads and shrimp one species or two?')
      },
      {
        text: q('Đàn cá lóc nuôi quá dày trong ao chật, con lớn quay sang nuốt con nhỏ.',
          'Snakehead fish crowded in a small pond where larger ones eat smaller ones.'),
        correct: true,
        feedback: q('Cá lóc cùng một loài, nuôi quá dày trong ao chật nên con lớn nuốt con nhỏ.', 'They are one species, crowded in a small pond, so larger fish swallow smaller ones.')
      },
      {
        text: q('Cỏ lồng vực mọc xen quanh gốc lúa để hút bớt phân bón của cây lúa.',
          'Barnyard grass grows beside rice stems and takes up the rice’s fertiliser.'),
        correct: false,
        feedback: q('Cỏ lồng vực và lúa là một loài hay hai loài cây khác nhau?',
          'Are barnyard grass and rice the same species or two different plant species?')
      },
      {
        text: q('Đàn cò trắng đứng bên bờ mương rình mổ những con cá con bơi gần mặt nước.',
          'White egrets stand by a ditch and peck small fish near the water surface.'),
        correct: false,
        feedback: q('Cò trắng và cá con có cùng loài không?', 'Are egrets and small fish the same species?')
      }
    ],
    explain: q('Đàn cá lóc cùng loài nuôi quá dày trong ao chật khiến con lớn nuốt con nhỏ là cạnh tranh cùng loài khi mật độ quá cao, giống sâu keo trong đọt bắp.',
      'Crowded snakehead fish of one species eating smaller individuals in a tight pond is same-species competition at high density, just like armyworms.')
  };

  var Q_P2 = {
    id: 'b8ns-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Bạn Nam vạch vài đọt thấy mỗi đọt một con sâu rồi nói: “Ruộng 2 000 cây mà mỗi cây có một con thì ít xịu, khỏi lo”. Nam nhầm ở đâu?',
      'Nam checks a few whorls, sees one worm each, and says: "2 000 plants with one worm each is tiny, no worry." Where is Nam wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Nam đếm sót, trong mỗi đọt còn cả chục con sâu lớn khác đang núp kĩ.', 'Nam missed some: each whorl still hides about ten other large worms.'),
        correct: false,
        feedback: q('Đọt chật, sâu lớn lại đông thì chúng có ở yên với nhau không?', 'In a tight whorl, would many large worms live together quietly?')
      },
      {
        text: q('Chỉ sâu mới nở mới ăn lá, còn sâu lớn nằm trong đọt thì ngưng ăn rồi.', 'Only newly hatched worms eat leaves; large worms inside have stopped eating.'),
        correct: false,
        feedback: q('Sâu lớn trong đọt ăn ít hơn hay ăn mạnh hơn sâu mới nở?',
          'Do large worms inside the whorl eat less or far more than tiny hatchlings?')
      },
      {
        text: q('Một con sâu lớn sống trong đọt chỉ cắn nhẹ vài lỗ nhỏ không hại cây bắp.',
          'One large worm inside a whorl only nibbles tiny holes without hurting maize.'),
        correct: false,
        feedback: q('Ở rẫy của dì, đọt có một con sâu thì lá ra sao?', 'On the aunt’s farm, what did a whorl with one worm look like?')
      },
      {
        text: q('Cộng cả ruộng là tới 2 000 con, mà mỗi con sâu lớn đủ làm hư cả một đọt.',
          'Across the field that is 2 000 worms, and each large one can ruin a whorl.'),
        correct: true,
        feedback: q('Mỗi cây một con nhưng 2 000 cây cộng lại thành 2 000 con sâu lớn, đủ phá hư hàng loạt đọt bắp.',
          'One per plant across 2 000 plants means 2 000 large worms, each able to ruin a whole whorl.')
      }
    ],
    explain: q('Mỗi cây còn một con nhưng nhân cho 2 000 cây là 2 000 con sâu lớn trên ruộng, và một con sâu lớn đã đủ ăn hư cả đọt non của cây bắp.',
      'One worm per plant across 2 000 plants adds up to 2 000 large larvae across the field, and a single large larva can ruin an entire maize whorl.')
  };

  var Q_P3 = {
    id: 'b8ns-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử những ngày trứng nở trời lặng gió, sâu non không thả tơ bay qua cây khác được. Chuyện gì dễ xảy ra?',
      'Suppose calm windless days at hatching stop young larvae from ballooning on silk to other plants. What is likely?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Sâu dồn trên ít cây, lớn lên ăn nhau nhiều hơn; số cây bị hại ít hơn.',
          'Worms crowd on fewer plants, eat each other more; fewer plants get hurt.'),
        correct: true,
        feedback: q('Không tản qua cây khác thì sâu dồn dày trên ít cây, lớn lên ăn nhau nhiều hơn nên ít cây bị hại hơn.',
          'Without spreading out, larvae stay crowded on fewer plants, boosting cannibalism and sparing other plants.')
      },
      {
        text: q('Ổ trứng ngừng nở luôn vì trứng sâu phải có gió thổi thì mới nở được.', 'Egg masses stop hatching because the eggs need blowing wind to hatch.'),
        correct: false,
        feedback: q('Gió giúp trứng nở hay giúp sâu non đi xa?', 'Does wind help eggs hatch or help tiny larvae travel?')
      },
      {
        text: q('Sâu non tự bò nhanh sang phủ kín cả ruộng hơn hẳn những ngày có gió thổi.',
          'Tiny larvae crawl out faster and cover more plants than on windy days.'),
        correct: false,
        feedback: q('Sâu mới nở nhỏ xíu, tự bò thì đi được xa tới đâu?', 'Newly hatched worms are tiny. How far could they crawl by themselves?')
      },
      {
        text: q('Sâu non ở dày đặc trên một cây sẽ sống hoà thuận hết và không ăn lẫn nhau.',
          'Crowded larvae on one plant stay peaceful together and never eat each other.'),
        correct: false,
        feedback: q('Khi nhiều con lớn lên dồn chung trên một cây chật thì chuyện gì dễ tăng lên?',
          'When many larvae grow up crowded on one plant, what usually increases?')
      }
    ],
    explain: q('Trời lặng gió khiến sâu non khó thả tơ bay sang cây khác nên dồn dày trên ít cây; khi lớn chúng ăn lẫn nhau nhiều hơn và số cây bắp bị hại ít hơn ngày có gió.',
      'Without wind to carry silk threads, larvae stay crowded on fewer plants, increasing cannibalism as they grow and leaving fewer plants damaged.')
  };

  var Q_P4 = {
    id: 'b8ns-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử góc ruộng có 5 ổ trứng, mỗi ổ nở 160 con. Sâu tản ra khắp 200 cây bắp. Hai tuần sau, mỗi cây còn đúng một con. Số sâu đã mất đi là bao nhiêu con?',
      'Suppose a field corner has 5 egg masses hatching 160 larvae each. They spread over 200 maize plants. Two weeks later, each plant has one left. How many larvae were lost?'),
    figure: figQ('p4'),
    answer: 600, tolerance: 0,
    unit: q('con', 'worms'),
    commonErrors: [
      {
        value: 800,
        feedback: q('Đề hỏi số sâu nở ra hay số sâu đã mất?', 'Does the question ask how many hatched or how many were lost?')
      },
      {
        value: 200,
        feedback: q('Đây là số sâu còn sống hay đã mất?', 'Is this the number still alive or the number lost?')
      },
      {
        value: 160,
        feedback: q('Trong góc ruộng có mấy ổ trứng?', 'How many egg masses are in that corner?')
      }
    ],
    wrongFeedback: q('Lúc đầu có bao nhiêu con sâu, và cuối cùng còn lại bao nhiêu con?', 'How many worms were there at first, and how many are left at the end?'),
    hint: q('Con tìm số sâu nở ra từ tất cả các ổ trước. Mỗi cây còn một con thì cả góc ruộng còn mấy con?', 'First find how many hatched from all the masses. With one per plant, how many are left in the corner?'),
    explain: q('Tổng số sâu nở ra: 5 × 160 = 800 con. Số sâu còn lại: 200 con. Số sâu đã mất đi: 800 − 200 = 600 con.',
      'Total hatched: 5 × 160 = 800 worms. Remaining: 200 worms. Lost: 800 − 200 = 600 worms.')
  };

  var Q_P5 = {
    id: 'b8ns-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng vòng đời sâu keo mùa thu theo đúng thứ tự từ lúc đẻ trứng tới khi bướm bay đi.',
      'Order the 5 life-cycle stages of the fall armyworm from egg-laying to adult flight.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Bướm đêm đẻ ổ trứng trên lá', 'Night moth lays an egg mass on a leaf') },
      { id: 'o2', text: q('Trứng nở, sâu non gặm lớp mặt lá', 'Eggs hatch and young larvae scrape leaf surface') },
      { id: 'o3', text: q('Sâu chui vô đọt và lớn dần', 'Larvae move into the whorl and grow larger') },
      { id: 'o4', text: q('Sâu lớn rơi xuống, chui vô đất thành nhộng', 'Full-grown larvae drop into soil to form pupae') },
      { id: 'o5', text: q('Bướm đêm chui lên bay đi', 'Adult night moths emerge and fly away') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Vòng đời theo thứ tự: bướm đẻ ổ trứng → sâu non gặm mặt lá → sâu chui vô đọt lớn dần → sâu chui vô đất thành nhộng → bướm đêm chui lên bay đi.',
      'Life cycle order: moth lays eggs → hatchlings scrape leaves → larvae grow in whorl → larvae pupate in soil → adult moths emerge and fly.')
  };

  var Q_P6 = {
    id: 'b8ns-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi bốn cách chăm ruộng (8 tới 37 cây rách đọt trên 100 cây; phun 0 tới 4 lần). Xã muốn nhiều nhất 15 cây rách và phun nhiều nhất 1 lần. Chọn cách nào?',
      'Suppose a table shows four plans (8 to 37 damaged per 100 plants; 0 to 4 sprays). The commune wants at most 15 damaged and at most 1 spray. Which plan?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Cách A vì số cây rách đọt thấp nhất bảng (8 trên 100 cây).',
          'Plan A because it has the fewest damaged plants (8 per 100).'),
        correct: false,
        feedback: q('Cách A phải phun tới 4 lần mỗi vụ, vượt quá giới hạn 1 lần của xã.',
          'Plan A sprays 4 times per season, exceeding the 1-spray limit.')
      },
      {
        text: q('Cách B vì không cần phun thuốc lần nào (0 lần mỗi vụ).',
          'Plan B because it uses zero sprays (0 times per season).'),
        correct: false,
        feedback: q('Cách B có tới 37 cây rách đọt trên 100 cây, vượt quá mức tối đa 15 cây.',
          'Plan B has 37 damaged plants per 100, far above the 15-plant limit.')
      },
      {
        text: q('Cách C vì đạt cả 12 cây rách đọt và chỉ phun 1 lần mỗi vụ.',
          'Plan C because both 12 damaged plants and 1 spray fit the limits.'),
        correct: true,
        feedback: q('Có 12 cây rách, chưa tới 15, và chỉ phun 1 lần: đạt cả hai điều.', 'There are 12 damaged plants, under 15, and only 1 spray: both are met.')
      },
      {
        text: q('Cách D vì cả số cây rách (24) lẫn số lần phun (3) đều ở mức giữa.',
          'Plan D because both 24 damaged plants and 3 sprays sit in the middle.'),
        correct: false,
        feedback: q('Cách D vừa quá 15 cây rách (24) vừa quá 1 lần phun (3).',
          'Plan D exceeds both 15 damaged plants (24) and 1 spray (3).')
      }
    ],
    explain: q('Chỉ cách C đạt đồng thời cả hai yêu cầu: 12 cây rách đọt trên 100 cây (không quá 15) và phun 1 lần mỗi vụ (không quá 1).',
      'Only Plan C meets both rules: 12 damaged plants per 100 (at most 15) and 1 spray per season (at most 1).')
  };

  var Q_A1 = {
    id: 'b8ns-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử tuần trước người lớn đã bắt hết sâu lớn trong đọt của 50 cây đánh dấu. Tuần này lại đầy sâu nhỏ xíu, nhiều con trên một lá. Nghi gì và kiểm sao?',
      'Suppose adults removed all large worms from 50 marked plants last week. This week tiny worms cover single leaves again. Suspect and check?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi hôm trước bắt còn sót sâu lớn; vạch lại đọt của cả đám cây đếm lại lần nữa.', 'Suspect some large worms were missed; open every whorl and count again.'),
        correct: false,
        feedback: q('Sót sâu lớn thì tuần này phải thấy sâu cỡ nào?', 'If large worms were missed, what size would you see this week?')
      },
      {
        text: q('Nghi sâu thiếu ăn nên còi cọc không lớn nổi; bón thêm phân cho lá bắp tốt hơn.', 'Suspect hungry worms that could not grow; add fertiliser for better leaves.'),
        correct: false,
        feedback: q('Sâu còi có tụ nhiều con trên một lá vậy không? Tuần trước cây đó còn sâu không?', 'Would stunted worms cluster on one leaf? Were any worms left there last week?')
      },
      {
        text: q('Nghi sâu nhỏ này là một loài khác ở mương bò lên; dọn cỏ quanh mương rồi chờ xem.', 'Suspect these are another species from the ditch; clear the weeds there and wait.'),
        correct: false,
        feedback: q('Muốn biết sâu từ đâu tới, mình nên coi kĩ chỗ nào trước?', 'To learn where they came from, where should you look closely first?')
      },
      {
        text: q('Nghi ổ trứng mới vừa nở; lật mặt dưới lá 50 cây tìm vỏ ổ, 3 ngày sau đếm lại.', 'Suspect new egg masses; check under leaves of 50 plants, recount in 3 days.'),
        correct: true,
        feedback: q('Nhiều sâu nhỏ xíu tụ trên lá là dấu hiệu ổ trứng mới nở; lật mặt dưới lá đếm vỏ ổ trên 50 cây kiểm tra rất rõ.',
          'Clusters of tiny worms signal freshly hatched egg masses; checking leaf undersides on the 50 plants tests this directly.')
      }
    ],
    explain: q('Nhiều sâu nhỏ xíu tụ trên cùng một lá là dấu hiệu có ổ trứng mới nở; kiểm tra bằng cách lật mặt dưới lá tìm vỏ ổ trứng, ghi số ổ trên 50 cây rồi 3 ngày sau đếm lại.',
      'Many tiny larvae clustered on one leaf signal newly hatched egg masses; check leaf undersides for empty egg shells across the 50 plants and recount 3 days later.')
  };

  var Q_A2 = {
    id: 'b8ns-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử muốn biết trồng bắp xen đậu có bớt sâu hơn trồng toàn bắp không. Cách so nào công bằng nhất?',
      'Suppose you want to test whether intercropping maize with beans reduces worms vs maize alone. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Trồng bắp xen đậu ở đất tốt ven mương, còn ô toàn bắp trồng trên gò khô cằn.',
          'Plant maize with beans on rich ditch soil and maize alone on dry poor soil.'),
        correct: false,
        feedback: q('Đất và nước ở hai chỗ khác nhau thì sao biết bớt sâu là nhờ trồng xen đậu?',
          'With different soil and water, how can you tell whether beans caused fewer worms?')
      },
      {
        text: q('Mỗi kiểu 5 ô bằng nhau, gieo cùng ngày, giống, bón tưới y nhau; đếm sâu 50 cây/ô.',
          '5 matching plots each, same sowing date, variety, care; count worms on 50 plants/plot.'),
        correct: true,
        feedback: q('Giữ nguyên diện tích, ngày gieo, giống, chăm sóc và đếm đều 50 cây mỗi ô trên 5 ô giúp so rất công bằng.',
          'Matching plot size, date, variety, and care while counting 50 plants across 5 plots each makes a fair test.')
      },
      {
        text: q('Chỉ trồng một ô bắp xen đậu rồi thấy ít sâu hơn năm ngoái là chốt kết luận.',
          'Plant just one maize-and-bean plot and compare with last year’s memory.'),
        correct: false,
        feedback: q('Thời tiết và lượng sâu mỗi năm khác nhau; sao không trồng song song hai kiểu cùng vụ?',
          'Weather and pest levels vary year to year—why not compare both setups in the same season?')
      },
      {
        text: q('Gieo ô toàn bắp trước hai tuần, còn ô xen đậu gieo sau và chọn giống bắp khác.',
          'Sow maize-only two weeks earlier and use a different maize variety with beans.'),
        correct: false,
        feedback: q('Khác cả ngày gieo lẫn giống bắp thì kết quả còn phản ánh riêng việc xen đậu không?',
          'With different sowing dates and varieties, does the result isolate intercropping?')
      }
    ],
    explain: q('Phép so công bằng làm mỗi kiểu 5 ô rộng bằng nhau, gieo cùng ngày, cùng giống bắp, bón và tưới như nhau rồi cùng đếm sâu trên 50 cây mỗi ô.',
      'A fair test runs 5 equal plots per method with the same sowing date, maize variety, fertiliser, and watering, counting worms on 50 plants per plot.')
  };

  var Q_A3 = {
    id: 'b8ns-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ thấy bắp bị sâu, lấy chai thuốc trừ sâu trong chòi định tự pha để xịt giúp dì. Con nói gì và làm gì?',
      'A young child sees worms on maize and grabs a pesticide bottle in the shed to mix and spray for Aunt. What do you say and do?'),
    figure: figQ('a3'),
    points: [
      q('Khen em muốn giúp dì; kêu em đặt chai xuống ngay, không mở nắp.',
        'Praise the child for helping; tell them to put the bottle down unopened.'),
      q('Dẫn em đi rửa tay sạch bằng xà phòng và nước.',
        'Take the child to wash their hands thoroughly with soap and water.'),
      q('Kêu dì hoặc người lớn ra coi cây bắp nào đang có sâu.',
        'Call Aunt or another adult to check which maize plants have worms.')
    ],
    model: q('Em ngoan quá, biết thương dì, nhưng em đặt chai xuống liền nha, đừng mở nắp! Thuốc trừ sâu rất độc, chỉ người lớn mới được đụng tới. Mình đi rửa tay bằng xà phòng rồi kêu dì ra coi mấy cây bắp có sâu nha.', 'You are kind to help, but put that bottle down right now and do not open it! Pesticide is toxic and only adults may handle it. Let us wash our hands with soap and ask our aunt to check the maize.'),
    explain: q('Khen thiện ý của em để em nghe lời bình tĩnh, kêu đặt chai xuống không mở nắp, dẫn đi rửa tay bằng xà phòng rồi báo người lớn xử lí ruộng bắp.',
      'Acknowledge their wish to help, have them set the unopened bottle down immediately, wash hands with soap, and call an adult to handle the field.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'b8-corn-armyworm',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: cả ổ trứng sâu keo nở trăm con, sao vạch đọt bắp ra thường chỉ thấy đúng một con?',
      'Extension: a whole armyworm egg mass hatches, so why does one maize whorl usually hold only one larva?'),
    terms: [
      q('quần thể', 'population'),
      q('mật độ cá thể', 'population density'),
      q('cạnh tranh cùng loài', 'intraspecific competition'),
      q('loài ngoại lai', 'invasive alien species'),
      q('thiên địch', 'natural enemy'),
      q('nguồn thức ăn', 'food source')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Nông nghiệp xanh', verified: '2027-01-01',
        title: q('Sâu keo mùa thu hại bắp: vòng đời và cách nhận ra', 'Fall armyworm on maize: life cycle and how to spot it (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=kU7o8V2Hrm8'
      },
      {
        kind: 'video', lang: 'en', source: 'Noble Research Institute', verified: '2027-01-01',
        title: q('Nhận ra sâu keo mùa thu và vết hại (tiếng Anh)', 'Fall armyworms: identification and damage'),
        url: 'https://www.youtube.com/watch?v=TjrdnEJQlwA'
      }
    ],
    steps: {
      hook: {
        scenario: q('Ra rẫy bắp của dì, con thấy lá non thủng lỗ, đọt rách tả tơi. Dì vạch đọt ra: chỉ đúng một con sâu mập. Dì nói một ổ trứng nở cả trăm con. Vậy đám còn lại đi đâu?',
          'In Aunt’s maize field, young leaves have holes and whorls are tattered. Aunt opens a whorl: just one plump worm inside. She says one egg mass hatches a hundred. Where did the rest go?'),
        prompt: q('Theo con, lí do lớn nào khiến mỗi đọt bắp thường chỉ còn một hai con sâu lớn?',
          'What major reason leaves only one or two large armyworms per maize whorl?'),
        figure: figHook(),
        options: [
          { text: q('Ổ trứng bị mưa rửa trôi gần hết nên chỉ có một hai trứng kịp nở thành sâu.', 'Rain washes most of the egg mass away, so only one or two eggs hatch.') },
          { text: q('Lớn lên sâu thiếu chỗ trong đọt chật nên cạnh tranh và ăn lẫn nhau.', 'As worms grow in a tight whorl, they compete and eat each other.') },
          { text: q('Sâu lớn hoá thành bướm bay đi gần hết, chỉ con nào chậm lớn mới còn lại.', 'Most worms have turned into moths and flown off; only slow growers stay.') }
        ],
        answer: 1,
        reveal: q('Sâu keo mùa thu là loài ngoại lai tới Việt Nam từ năm 2019. Lúc mới nở nhiều con ở chung được, nhưng lớn lên đọt bắp chật nên chúng ăn lẫn nhau, thường chỉ còn một hoặc hai con mỗi đọt.',
          'Fall armyworm is an alien species that reached Vietnam in 2019. Hatchlings share leaves, but older worms in tight whorls eat each other, usually leaving one or two per whorl.')
      },
      explore: {
        intro: q('Vào phòng thử với các hộp nuôi giả sử để đoán sâu ăn nhau ít hay nhiều hơn và gọi đúng tên các quan hệ sinh thái.',
          'Enter the lab with made-up rearing boxes to predict cannibalism levels and identify ecological relationships.'),
        widget: 'b8-corn-armyworm/lab',
        tasks: [
          {
            id: 'b8ns-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Sâu ăn nhau ít hơn hay nhiều hơn?”.',
              'Get 4 cases right on the first try in "Do armyworms eat each other less or more?".')
          },
          {
            id: 'b8ns-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Đây là quan hệ gì?”.',
              'Get 4 cases right on the first try in "Which relationship is this?".')
          },
          {
            id: 'b8ns-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: vì sao cả ổ trứng nở đông mà mỗi đọt bắp thường chỉ còn một hai con?',
              'Tell an adult in one sentence: why does each maize whorl usually end up with only one or two larvae?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao sâu mới nở ở chung được mà sâu lớn lại không?', 'Why hatchlings share leaves while older larvae do not'),
            items: [
              {
                svg: figChain('young'),
                alt: q('Nhiều con sâu mới nở màu xanh nhạt ở chung và gặm lớp mặt lá bắp.', 'Several tiny pale-green hatchlings sharing and scraping a maize leaf surface.'),
                text: q('Lúc mới nở, sâu rất nhỏ, ăn lớp mặt lá nên nhiều con ở chung được.',
                  'Newly hatched larvae are tiny, scraping the leaf surface so many can share.')
              },
              {
                svg: figChain('tight'),
                alt: q('Đọt bắp chật làm các con sâu lớn gặp nhau và ăn lẫn nhau.', 'A tight maize whorl makes large larvae meet and eat each other.'),
                text: q('Lớn lên, đọt bắp chật nên gặp nhau là sâu lớn ăn lẫn nhau.',
                  'As they grow, the whorl is tight, so large larvae meet and eat each other.')
              },
              {
                svg: figChain('cycle'),
                alt: q('Vòng đời sâu keo từ ổ trứng sang sâu lớn rồi thành bướm đêm.', 'Armyworm life cycle from egg mass to large larva to adult night moth.'),
                text: q('Đây là cạnh tranh cùng loài, làm mật độ cá thể tự giảm khi quá đông.',
                  'This is same-species competition, lowering population density when crowded.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Mỗi đọt còn một hai con: ruộng có bớt đáng lo không?', 'One or two per whorl: is the field safe?'),
            items: [
              {
                svg: figChain('field'),
                alt: q('Ba cây bắp cạnh nhau, mỗi đọt có một con sâu lớn, cộng cả ruộng vẫn rất nhiều.', 'Three maize plants each holding one large larva, adding up to many across the field.'),
                text: q('Mỗi đọt thường chỉ còn một hoặc hai con, nhưng nhiều cây cộng lại vẫn đông.',
                  'Each whorl usually keeps one or two, yet many plants together hold plenty.')
              },
              {
                svg: card(D.maize(110, 88, 0.9) + D.bigWorm(110, 58, 0.7) + arr(178, 82, 224, 82, ORANGE) + D.bird(296, 78) + t(200, 158, 'Thiên địch, mưa gió giảm sâu', 'Predators & rain reduce them', { size: 22, weight: 700, fill: GREEN }), 190),
                alt: q('Ngoài ăn lẫn nhau, thiên địch như chim và mưa gió cũng làm bớt sâu trên ruộng.', 'Besides cannibalism, natural enemies like birds plus rain also lower worm numbers.'),
                text: q('Ăn nhau là một lí do lớn; thiên địch, mưa và gió cũng làm sâu bớt đi.',
                  'Cannibalism is one major cause; natural enemies, rain, and wind also cut numbers.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Một ổ trứng sâu keo thường có chừng 100 tới 200 trứng; lớn lên thường chỉ còn một hoặc hai con mỗi cây bắp.',
              'One armyworm egg mass holds about 100 to 200 eggs; older larvae usually drop to one or two per maize plant.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.bird(118, 62) + D.bigWorm(272, 66, 0.8), 124), alt: q('Chim là thiên địch bắt bớt sâu nhưng không phải lí do duy nhất sâu giảm.', 'Birds catch some worms, yet they are not the only reason numbers drop.') },
            text: q('Hiểu nhầm: sâu biến mất là do chim ăn hết. Sự thật: thiên địch có bắt bớt, nhưng một lí do lớn là sâu lớn ăn lẫn nhau.',
              'Myth: birds ate all the missing worms. Fact: predators take some, but a major reason is large worms eating each other.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.maize(200, 74, 0.8) + D.bigWorm(200, 48, 0.65), 128), alt: q('Một con sâu lớn trong đọt đã đủ làm hư cả đọt non của cây bắp.', 'A single large larva inside a whorl can ruin the growing shoot.') },
            text: q('Hiểu nhầm: mỗi đọt còn một con thì ruộng hết lo. Sự thật: một con sâu lớn đủ làm hư cả đọt bắp.',
              'Myth: one worm per whorl means no worry. Fact: a single large worm can ruin the whole maize whorl.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không đụng thuốc trừ sâu, bình phun. Thuốc dính da, mắt: rửa nước 15 phút, gọi người lớn. Lỡ nuốt hay khó thở: gọi 115 hoặc 113.',
              'Never touch pesticides or sprayers. Skin or eye contact: rinse 15 min, call an adult. Swallowed or hard breathing: call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài giả sử về cạnh tranh cùng loài, tính số sâu mất đi, vòng đời sâu keo và chọn cách chăm ruộng.',
          'Practise 6 made-up tasks on same-species competition, calculating lost larvae, life cycle, and choosing a crop plan.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử ở rẫy bắp và trò chơi mô phỏng bằng hạt đậu an toàn ngay trên bàn.',
          'Apply ideas to three made-up field cases and a safe tabletop bean simulation.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ trên bàn (KHÔNG ra ruộng, KHÔNG bắt sâu; để hạt đậu xa em nhỏ): vẽ 6 ô làm 6 cây bắp, lấy 30 hạt đậu làm sâu. Mỗi hạt tung xúc xắc một lần để xếp vô ô. Rồi chơi từng vòng: ô nào còn từ 2 hạt trở lên thì bỏ ra 1 hạt. Ghi tổng số hạt sau mỗi vòng tới khi đứng yên. Viết 2 câu: số hạt giảm nhanh lúc nào, và vì sao cuối cùng nó đứng yên.',
          'Tabletop task (stay off fields, no touching worms; keep beans away from toddlers): draw 6 boxes as 6 plants and use 30 beans as worms. Roll a die once per bean to place it. Each round, remove 1 bean from any box holding 2 or more. Log the total each round until it stops changing. Write 2 sentences on when it drops fastest and why it settles.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('egg'),
            alt: q('Ổ trứng sâu keo màu kem có tới 100 đến 200 trứng.', 'Cream armyworm egg mass with 100 to 200 eggs.'),
            text: q('Một ổ trứng nở rất đông, sâu nhỏ ở chung mặt lá.',
              'One egg mass hatches many tiny larvae that share leaves.')
          },
          {
            svg: kpSvg('worm'),
            alt: q('Sâu keo lớn có đầu chữ Y ngược màu vàng nhạt.', 'Large armyworm with pale-yellow inverted Y on head.'),
            text: q('Lớn lên đọt chật, sâu cạnh tranh cùng loài và ăn nhau.',
              'In tight whorls, older larvae compete and eat each other.')
          },
          {
            svg: kpSvg('maize'),
            alt: q('Cây bắp xanh có đọt non ở giữa.', 'Green maize plant with pale-green whorl at center.'),
            text: q('Mỗi đọt thường còn một hai con, nhưng cả ruộng vẫn đông.',
              'One or two stay per whorl, yet fields still hold many.')
          }
        ],
        links: [
          {
            lesson: 'b8-populations-communities',
            note: q('Ôn lại quần thể, mật độ cá thể và cách số lượng cá thể biến đổi.',
              'Review populations, population density, and how numbers change.')
          },
          {
            lesson: 'b8-ecosystem',
            note: q('Ôn lại vai trò thiên địch và chuỗi thức ăn trong ruộng cây.',
              'Review natural enemies and food chains inside crop fields.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8ns-r1',
            front: q('Vì sao một ổ sâu keo nở cả trăm con mà mỗi đọt bắp thường chỉ còn một hai con lớn?',
              'Why does a maize whorl usually end up with only one or two large armyworms after a hundred hatch?'),
            back: q('Lớn lên sâu cần nhiều thức ăn và chỗ núp trong đọt chật nên cạnh tranh cùng loài và ăn lẫn nhau, thường còn một hoặc hai con.',
              'Older larvae need more food and shelter in tight whorls, so they compete and eat each other, usually leaving one or two.')
          },
          {
            id: 'b8ns-r2',
            front: q('Một ổ trứng sâu keo thường có bao nhiêu trứng và sâu tới Việt Nam năm nào?',
              'How many eggs are in one fall armyworm egg mass, and when did it reach Vietnam?'),
            back: q('Một ổ thường có chừng 100 tới 200 trứng; sâu keo mùa thu là loài ngoại lai tới Việt Nam từ năm 2019.',
              'One egg mass usually holds 100 to 200 eggs; fall armyworm is an alien species that reached Vietnam in 2019.')
          },
          {
            id: 'b8ns-r3',
            front: q('Ngoài ăn lẫn nhau, còn những gì làm số sâu keo trên ruộng giảm bớt?',
              'Besides cannibalism, what else reduces fall armyworm numbers in a field?'),
            back: q('Ăn nhau là một lí do lớn; ngoài ra còn có thiên địch như chim, bọ đuôi kìm cùng mưa và gió làm sâu bớt đi.',
              'Cannibalism is one major cause; natural enemies such as birds and earwigs plus rain and wind also reduce numbers.')
          },
          {
            id: 'b8ns-r4',
            front: q('Mỗi đọt chỉ còn một con sâu lớn thì ruộng bắp đã hết đáng lo chưa?',
              'If each whorl has only one large worm left, is the maize field safe?'),
            back: q('Chưa: một con sâu lớn đủ làm hư cả đọt bắp, và nhiều cây cộng lại vẫn thành hàng ngàn con trên ruộng.',
              'No: one large larva can ruin a whole whorl, and many plants together still hold thousands across the field.')
          },
          {
            id: 'b8ns-r5',
            front: q('Quy tắc an toàn với thuốc trừ sâu và bình phun là gì?',
              'What is the safety rule around pesticides and sprayers?'),
            back: q('Không đụng thuốc trừ sâu, bình phun. Thuốc dính da, mắt: rửa nước 15 phút, gọi người lớn. Lỡ nuốt hay khó thở: gọi 115 hoặc 113.',
              'Never touch pesticides or sprayers. Skin or eye contact: rinse 15 min, call an adult. Swallowed or hard breathing: call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
