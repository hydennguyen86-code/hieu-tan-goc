/* Lesson b8-guava-fly (version 1): Ruồi đục trái: sao bẫy cả ngàn con đực mà ổi vẫn có dòi?
 * Khoa học tự nhiên 8 — Mở rộng (Sinh vật và môi trường).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Chen và cộng sự 2023 (pmc.ncbi.nlm.nih.gov/articles/PMC10455421/) [trích]:
 *   ruồi đực ghép đôi trung bình 11 lần, ruồi cái 1,93 lần; ít con đực vẫn giữ được quần thể.
 * - Koyama và cộng sự 1984, Okinawa (doi.org/10.1093/jee/77.2.468) [trích]:
 *   chưa giảm số ruồi đực còn chừng 1/100 thì chưa thấy trái bị hại giảm.
 * - Học viện Nông nghiệp Việt Nam, luận văn 2016 về ruồi đục quả ổi ở Thanh Hà (vn-document.net/document/luan-van-thanh-phan-ruoi-duc-qua-oi-tai-thanh-ha-hai-duong-nam-2016-dac-diem-sinh-hoc-loai-ruoi-duc-qua-bactrocera-dorsalis-hendel-va-bien-phap-phong-/9566333869) [trích]:
 *   ruồi cái đẻ trung bình chừng 550 trứng; vòng đời chừng 25 ngày ở 26 tới 28 độ C.
 * - ACIAR, sổ tay quản lí ruồi đục trái xoài (aciar.gov.au/sites/default/files/2024-05/ACIAR_MN222_AWM-fruit-fly-manual_web.pdf) [trích]:
 *   các chặng đời; mùi chỉ kéo ruồi đực; bẫy có thuốc diệt côn trùng.
 * - AN TOÀN: MedlinePlus (medlineplus.gov/ency/article/002492.htm) rửa nước 15 phút;
 *   NHS (nhs.uk/conditions/poisoning/) gọi cấp cứu khi nuốt hay khó thở; QĐ 1166/QĐ-TTg (115, 113).
 * - Video (2027-01-01): Bảo Vệ Cây Trồng (Đài Vĩnh Long), Agriculture Victoria.
 * - Số liệu trong các câu hỏi, bảng bốn cách giữ vườn và trò chơi là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|con|trái|cây|tuần|tháng|lần|giờ|phút|trứng|ô|lượt|câu|nhóm|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|flies|males?|females?|guavas?|fruits?|trees?|weeks?|months?|times?|hours?|hr|minutes?|min|eggs?|boxes?|rounds?|cases?|%)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['b8-guava-fly/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.trap(70, 86, 1.15) +
      D.fly(126, 62, false, 0.9) + D.fly(136, 102, false, 0.9) +
      t(100, 174, 'Bẫy đầy ruồi', 'Full trap', { size: 22, weight: 700, fill: BLUE }) +
      D.path('M200,16 V194', '#cbd5e1', 2) +
      D.guava(300, 86, 34, false) +
      D.maggot(290, 80, 0.8) + D.maggot(310, 96, 0.8) +
      t(300, 174, 'Vẫn có dòi ?', 'Still maggots ?', { size: 22, weight: 700, fill: RED });
    return {
      svg: card(b, 206),
      alt: q('Bên trái chai bẫy đầy ruồi vàng; bên phải trái ổi bổ ra vẫn có dòi.',
        'Left shows a trap full of fruit flies; right shows a guava still holding maggots.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'lure') {
      b = D.trap(88, 78, 1.1) +
        D.fly(158, 60, false, 0.95) + D.flyArr(142, 62, 114, 70) +
        D.fly(264, 74, true, 0.95) + D.guava(330, 74, 24, false) +
        t(200, 166, 'Bẫy kéo đực · cái chích trái', 'Trap pulls males · F stings', { size: 22, weight: 700, fill: ORANGE });
      return card(b, 198);
    }
    if (kind === 'mate') {
      b = D.fly(74, 78, false, 1.05) +
        D.flyArr(102, 72, 152, 46) + D.flyArr(102, 78, 152, 78) + D.flyArr(102, 84, 152, 110) +
        D.fly(182, 44, true, 0.85) + D.fly(182, 78, true, 0.85) + D.fly(182, 112, true, 0.85) +
        D.guava(316, 78, 28, false) + D.maggot(316, 78, 0.85) +
        t(200, 166, '1 đực ghép nhiều cái', '1 male mates many females', { size: 22, weight: 700, fill: BLUE });
      return card(b, 198);
    }
    if (kind === 'bag') {
      b = D.fly(84, 78, true, 1) + D.flyArr(110, 78, 154, 78) +
        D.guava(214, 78, 28, true) +
        D.trap(328, 78, 0.95) +
        t(200, 166, 'Bao trái chặn cái · bẫy báo', 'Bags block · traps monitor', { size: 22, weight: 700, fill: GREEN });
      return card(b, 198);
    }
    b = D.guava(66, 76, 24, false) + D.maggot(66, 76, 0.72) +
      arr(102, 76, 136, 76, ORANGE) +
      D.soil(150, 58, 78, 36) + D.pupa(189, 76, 0.95) +
      arr(240, 76, 274, 76, ORANGE) +
      D.fly(320, 76, true, 1) +
      t(200, 162, 'Trứng → dòi → nhộng → ruồi', 'Egg → maggot → pupa → fly', { size: 22, weight: 700, fill: BLUE });
    return card(b, 194);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, '~11 lần/đực · ~550 trứng', '~11 matings · ~550 eggs', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(10, 132, 380, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, 'Okinawa: còn ~1% đực', 'Okinawa: ~1% males left', { size: 22, weight: 700, fill: ORANGE });
    return {
      svg: card(b, 208),
      alt: q('Số liệu thật: ruồi đực ghép đôi trung bình khoảng 11 lần, ruồi cái đẻ chừng 550 trứng; ở Okinawa chỉ giảm hại khi ruồi đực còn khoảng 1%.',
        'Real figures: males mate ~11 times, females lay ~550 eggs; in Okinawa damage dropped only near ~1% males left.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.rect(18, 28, 156, 104, '#f8fafc', LINE, 1.6, 8) +
        D.trap(64, 80, 0.85) + D.guava(126, 80, 20, false) +
        D.path('M200,18 V188', '#cbd5e1', 2) +
        D.rect(226, 28, 156, 104, '#fef3c7', '#92400e', 1.6, 8) +
        D.guava(272, 92, 16, false) + D.guava(312, 92, 16, false) + D.fly(338, 58, true, 0.85) +
        t(96, 168, 'Vườn bác Năm', 'Bac Nam yard', { size: 22, weight: 700, fill: BLUE }) +
        t(304, 168, 'Vườn bên ?', 'Nearby ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 200), alt: q('Bên trái vườn bác Năm đặt bẫy; bên phải ba vườn bên cạnh có nhiều trái chín rục.', 'Left shows Uncle Nam orchard with traps; right shows nearby orchards with ripe fruit.') };
    }
    if (kind === 'c2') {
      b = D.guava(68, 78, 22, true) + D.guava(142, 78, 22, false) +
        arr(180, 78, 224, 78, SLATE) +
        D.rect(236, 36, 144, 84, '#eff6ff', null, 0, 10) +
        t(308, 70, '10 cây', '10 trees', { size: 22, weight: 700, fill: BLUE }) +
        t(200, 166, 'Cách thử nào chắc ?', 'Best test ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('So sánh trái bao túi và trái để trần trên 10 cây ổi.', 'Comparing bagged guavas and unbagged guavas across 10 trees.') };
    }
    if (kind === 'p1') {
      b = D.fly(74, 76, false, 1) +
        D.fly(136, 56, true, 0.85) + D.fly(136, 96, true, 0.85) +
        arr(174, 76, 228, 76, ORANGE) +
        t(308, 88, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 166, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Số con non đi theo số con cái. Hỏi tình huống nào cùng kiểu.', 'Offspring count follows female count. Asking which situation matches.') };
    }
    if (kind === 'p2') {
      b = D.trap(64, 82, 1.0) +
        D.rect(112, 34, 132, 92, '#f1f5f9', LINE, 1.4, 8) +
        t(178, 68, '500 → 50', '500 → 50', { size: 22, weight: 800, fill: INK }) +
        t(322, 68, 'Còn 1/10?', '1/10 left?', { size: 22, weight: 700, fill: BLUE }) +
        t(322, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Bẫy giảm từ 500 xuống 50 con; hỏi kết luận trái có dòi còn một phần mười sai ở đâu.', 'Trap catch dropped from 500 to 50; asking what is wrong with claiming maggots fell to a tenth.') };
    }
    if (kind === 'p3') {
      b = D.guava(52, 86, 17, false) + D.guava(94, 86, 17, false) +
        arr(124, 86, 162, 86, ORANGE) +
        D.rect(172, 48, 56, 72, '#e2e8f0', LINE, 2, 10) +
        t(314, 68, 'Vài tháng ?', 'Months later ?', { size: 22, weight: 700, fill: BLUE }) +
        t(314, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Cả xóm lượm hết trái rụng bỏ vô bao buộc kín; hỏi vài tháng sau ra sao.', 'Whole hamlet collects fallen fruit into sealed bags; asking what happens months later.') };
    }
    if (kind === 'p4') {
      b = D.rect(10, 18, 182, 140, '#f1f5f9', null, 0, 10) +
        t(101, 56, '300 đực, cái', '300 M, 300 F', { size: 22, weight: 800, fill: INK }) +
        t(101, 108, 'Bắt 90% đực', 'Trap 90% M', { size: 22, weight: 700, fill: BLUE }) +
        arr(196, 88, 222, 88, SLATE) +
        D.rect(222, 18, 168, 140, '#eff6ff', null, 0, 10) +
        t(306, 56, '8 cái/đực', '8 F / 1 M', { size: 22, weight: 700, fill: BLUE }) +
        t(306, 108, '? con cái', '? mated', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('300 ruồi đực, 300 ruồi cái; bẫy bắt 90% đực; mỗi đực còn lại ghép 8 cái.', '300 males and 300 females; traps catch 90% of males; each remaining male mates 8 females.') };
    }
    if (kind === 'p5') {
      b = [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 34, 62, 62, '#f1f5f9', null, 0, 10) +
          t(x + 31, 74, String(n), String(n), { size: 24, weight: 800, fill: INK });
      }).join('');
      return { svg: card(b, 128), alt: q('Năm ô trống đánh số 1 đến 5 để xếp thứ tự năm chặng đời ruồi đục trái.', 'Five empty numbered boxes 1 to 5 for ordering fruit-fly life stages.') };
    }
    if (kind === 'p6') {
      var rows = [
        ['A', 6, 20],
        ['B', 34, 3],
        ['C', 9, 8],
        ['D', 21, 5]
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(62, 34, 'Cách?', 'Plan?', { size: 22, weight: 800, fill: INK }) +
        t(156, 34, 'Dòi/100', 'Bad/100', { size: 22, weight: 800, fill: INK }) +
        t(312, 34, 'Giờ/tuần', 'Hr/wk', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<rect class="trow" data-plan="' + r[0] + '" data-bad="' + r[1] + '" data-hr="' + r[2] + '" x="12" y="' + y + '" width="376" height="54" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
          t(62, y + 34, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          '<text x="156" y="' + (y + 34) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[1] + '</text>' +
          '<text x="312" y="' + (y + 34) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[2] + '</text>';
      });
      return { svg: card(b, 330), alt: q('Bảng bốn cách giữ vườn A, B, C, D với số trái có dòi trên 100 trái và số giờ công mỗi tuần.', 'Table of four orchard plans A, B, C, D with maggoty fruit per 100 and weekly hours.') };
    }
    if (kind === 'a1') {
      b = D.guava(94, 86, 28, true) + D.maggot(94, 86, 0.8) +
        t(290, 68, 'Túi vẫn kín', 'Bag still shut', { size: 22, weight: 700, fill: BLUE }) +
        t(290, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Trái ổi trong túi buộc kín, bổ ra thấy có dòi.', 'A guava in a tied bag has maggots inside when cut open.') };
    }
    if (kind === 'a2') {
      b = D.path('M76,136 V32', LINE, 3, ' stroke-linecap="round"') +
        D.trap(76, 102, 0.72) +
        t(76, 168, '1,5 m', '1.5 m', { size: 22, weight: 700, fill: INK }) +
        t(200, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.path('M324,136 V32', LINE, 3, ' stroke-linecap="round"') +
        D.trap(324, 58, 0.72) +
        t(324, 168, '3 m', '3 m', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 198), alt: q('So sánh bẫy treo cao 1,5 m và 3 m.', 'Comparing traps hung at 1.5 m versus 3 m height.') };
    }
    /* a3: strictly neutral colors (no green, blue, purple, orange, brown) */
    b = D.path('M96,42 V54', LINE, 2.5, ' stroke-linecap="round"') +
      D.rect(76, 54, 40, 64, '#e2e8f0', LINE, 2, 8) +
      D.dot(86, 80, 3.5, LINE) + D.dot(106, 80, 3.5, LINE) +
      t(286, 68, 'Chai bẫy vườn', 'Trap in yard', { size: 22, weight: 700, fill: INK }) +
      t(286, 142, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 186), alt: q('Chai bẫy treo ngoài vườn, em nhỏ định với tay mở ra coi.', 'Hanging trap bottle in the orchard while a young child reaches to open it.') };
  }

  function figSummary() {
    var b = D.trap(64, 78, 0.95) +
      arr(104, 78, 142, 78, ORANGE) +
      D.fly(176, 78, true, 0.95) +
      arr(212, 78, 250, 78, ORANGE) +
      D.guava(304, 78, 26, true) +
      t(200, 166, 'Bẫy theo dõi · bao chặn cái', 'Traps track · bags block', { size: 22, weight: 700, fill: BLUE });
    return {
      svg: card(b, 198),
      alt: q('Tóm tắt: bẫy giúp theo dõi ruồi đực, còn bao trái chặn ruồi cái đẻ trứng.',
        'Summary: traps monitor male flies while bagging blocks females from laying eggs.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'trap' ? D.trap(48, 36, 0.85)
      : kind === 'fly' ? D.fly(48, 34, true, 1)
      : D.guava(48, 36, 18, true);
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'b8dx-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử bác Năm bắt gần hết ruồi đực, tuần đầu trái sạch. Ba vườn bên không làm gì, trái chín rục. Hai tuần sau ổi lại có dòi. Vì sao?',
      'Suppose Uncle Nam traps nearly all males and fruit stays clean for a week. Three nearby orchards do nothing. Two weeks later maggots return. Why?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Bẫy đầy ruồi nên hết mùi, không kéo thêm con đực nào.', 'The full traps lost their scent and pull no more males.'),
        correct: false,
        feedback: q('Ruồi đực còn rất ít. Con nào mới là con đẻ trứng?', 'Few males are left. Which fly is the one that lays eggs?')
      },
      {
        text: q('Mùi trong chai bẫy làm trái ổi mau chín nên tự sinh ra dòi.',
          'The trap scent ripened guavas faster so maggots formed inside.'),
        correct: false,
        feedback: q('Trái chín có tự sinh ra con vật không? Dòi nở từ đâu?', 'Can ripe fruit make an animal by itself? What do maggots hatch from?')
      },
      {
        text: q('Ruồi cái đã ghép đôi từ các vườn bên bay qua đẻ trứng.',
          'Mated females from nearby orchards flew over to lay eggs.'),
        correct: true,
        feedback: q('Ruồi cái đã ghép đôi từ vườn sát bên vẫn bay qua chích trái đẻ trứng.',
          'Mated females from untreated orchards next door fly in to lay eggs.')
      },
      {
        text: q('Ruồi đực sót lại chích vỏ trái đẻ trứng thay ruồi cái.', 'The males left over lay eggs in the fruit for females.'),
        correct: false,
        feedback: q('Ruồi đực có ống nhọn để đẻ trứng không?', 'Does a male fly have a pointed tube for laying eggs?')
      }
    ],
    explain: q('Ba vườn sát bên không xử lí nên ruồi cái đã ghép đôi từ đó bay qua vườn bác Năm chích trái đẻ trứng.',
      'Mated females from the three untreated orchards next door fly into Uncle Nam’s orchard and lay eggs.')
  };

  var Q_C2 = {
    id: 'b8dx-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử nhóm khuyến nông muốn biết bao trái có giúp giảm dòi không. Cách thử nào chắc nhất?',
      'Suppose farm advisers want to test whether bagging fruit reduces maggots. Which test is most reliable?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('10 cây, mỗi cây bốc thăm 5 trái bao và 5 trái trần, bổ đếm.',
          'On 10 trees, draw 5 bagged and 5 bare fruit each; cut all at harvest.'),
        correct: true,
        feedback: q('Bốc thăm ghép cặp trên cùng 10 cây và bổ đếm hết giúp so rất công bằng.',
          'Random paired fruit on the same 10 trees, all cut open, isolates bagging.')
      },
      {
        text: q('Bao kín hết cả vườn rồi hái bổ vài trái coi thử có dòi hay không.',
          'Bag the whole orchard and cut open a few fruit to check for maggots.'),
        correct: false,
        feedback: q('Nếu trái sạch, làm sao biết là nhờ túi?', 'If the fruit is clean, how would you know the bag did it?')
      },
      {
        text: q('Bao trái vườn này rồi so với trái để trần ở một vườn khác giống.',
          'Bag fruit in this orchard and compare with bare fruit of another variety.'),
        correct: false,
        feedback: q('Khác vườn lẫn khác giống ổi thì kết quả có chắc do bao trái không?',
          'Different orchard and different variety—is that a fair comparison?')
      },
      {
        text: q('Chỉ đứng nhìn ngoài vỏ trái xem nhóm nào vỏ láng và đẹp hơn.',
          'Just look at the outer skins to see which group looks smoother.'),
        correct: false,
        feedback: q('Vết chích đẻ trứng rất nhỏ, nhìn ngoài vỏ có biết chắc bên trong có dòi không?',
          'Egg punctures are tiny—can looking outside prove there are no maggots?')
      }
    ],
    explain: q('Phép thử chắc nhất chọn cùng 10 cây, mỗi cây bốc thăm 5 trái bao và 5 trái để trần cùng cỡ, tới lúc hái bổ hết ra đếm.',
      'The best test uses 10 trees, randomly bagging 5 and leaving 5 bare per tree of equal size, then cutting all open.')
  };

  var Q_P1 = {
    id: 'b8dx-p1', type: 'mcq', kind: 'connect',
    prompt: q('Số con non đi theo số con cái. Chuyện nào cũng cùng cách đó?',
      'Offspring numbers follow the number of females. Which situation works the same way?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Ruộng bắp thiếu nước kéo dài nên trái bắp nhỏ và ít hạt.',
          'A dry maize field short of water grows small cobs with few grains.'),
        correct: false,
        feedback: q('Chuyện này kể về nước hay về con cái sinh con?', 'Is this story about water, or about females having young?')
      },
      {
        text: q('Đàn 20 mái, 4 trống; bán 2 trống, số gà con gần như cũ.', '20 hens, 4 roosters; 2 roosters sold, yet chick numbers stay the same.'),
        correct: true,
        feedback: q('2 con trống còn lại vẫn ghép đôi với cả đàn 20 gà mái nên số gà con gần như giữ nguyên.',
          'Two remaining roosters still mate with all 20 hens, keeping chick numbers similar.')
      },
      {
        text: q('Ao cá thả quá dày nên đàn cá thiếu ăn và lớn chậm hơn.',
          'A crowded fish pond leaves fish short of food so they grow slower.'),
        correct: false,
        feedback: q('Cá lớn chậm vì thiếu gì? Có nói tới cá con nở ra không?', 'Why do the fish grow slowly? Does it mention newly hatched fish?')
      },
      {
        text: q('Đàn chim di cư về phương nam khi mùa đông lạnh tràn tới.',
          'A flock of birds migrates south when cold winter weather arrives.'),
        correct: false,
        feedback: q('Chim bay đi tránh điều gì? Có con non nào được nhắc tới không?', 'What are the birds avoiding? Is any young mentioned?')
      }
    ],
    explain: q('Khi một con đực ghép đôi được với nhiều con cái, bớt một nửa số gà trống thì số trứng nở từ 20 gà mái gần như không đổi.',
      'When one male mates with many females, removing half the roosters barely changes chicks hatched from 20 hens.')
  };

  var Q_P2 = {
    id: 'b8dx-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Bạn Tí ghi sổ: tuần trước bẫy được 500 con, tuần này còn 50 con, rồi kết luận “trái có dòi cũng giảm còn một phần mười”. Tí nhầm ở đâu?',
      'Ti records 500 trapped flies last week and 50 this week, concluding "maggoty fruit fell to one-tenth too." Where is Ti wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Tuần này trời mát hơn nên con dòi chui ra khỏi trái ổi hết.',
          'Cooler weather this week made all maggots crawl out of guavas.'),
        correct: false,
        feedback: q('Sổ của Tí có ghi gì về dòi bò ra khỏi trái không?', 'Does the notebook say anything about maggots crawling out?')
      },
      {
        text: q('Bẫy còn một phần mười thì dòi chỉ giảm một nửa.', 'When traps catch a tenth, maggots fall by just half.'),
        correct: false,
        feedback: q('Con số một nửa ấy lấy từ đâu ra? Tí đã bổ trái nào chưa?', 'Where does that half come from? Has Ti cut any fruit open?')
      },
      {
        text: q('Bẫy có mùi chỉ bắt ruồi non mới nở, không bắt ruồi trưởng thành.', 'Scent traps catch only newly hatched flies and never the older adults.'),
        correct: false,
        feedback: q('Con có cánh bay vô bẫy đang ở chặng nào của vòng đời?', 'Which life stage is a winged fly that enters the trap?')
      },
      {
        text: q('Bẫy chỉ đếm ruồi đực; muốn biết trái hại phải bổ trái đếm.',
          'Traps count only males; you must cut fruit open to check damage.'),
        correct: true,
        feedback: q('Số ruồi đực trong bẫy không bằng tỉ lệ trái có dòi; phải bổ trái kiểm tra thật.',
          'Trapped males do not equal damaged fruit; cutting fruit gives the real rate.')
      }
    ],
    explain: q('Bẫy mùi chỉ bắt và đếm ruồi đực, không đo trực tiếp số ruồi cái đẻ trứng; muốn biết trái bị hại bao nhiêu phải bổ trái ra đếm.',
      'Scent traps count only males, not egg-laying females; real fruit damage must be measured by cutting fruit open.')
  };

  var Q_P3 = {
    id: 'b8dx-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử cả xóm không treo bẫy nào, nhưng ngày nào cũng lượm hết trái rụng bỏ vô bao buộc kín. Vài tháng sau chuyện gì dễ xảy ra?',
      'Suppose a whole hamlet hangs no traps, yet daily collects all fallen fruit into sealed bags. What is likely months later?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Dòi không tới đất thành nhộng được nên lứa ruồi sau ít đi.',
          'Maggots cannot reach soil to pupate, so later flies decline.'),
        correct: true,
        feedback: q('Chặn dòi chui xuống đất hoá nhộng cắt đứt vòng đời, làm lứa ruồi sau thưa hẳn.',
          'Blocking maggots from pupating in soil breaks the cycle and cuts future flies.')
      },
      {
        text: q('Số ruồi tăng gấp đôi vì trái ổi trên cây chín nhiều hơn.',
          'Fly numbers double because more guavas ripen on the trees.'),
        correct: false,
        feedback: q('Dòi nằm trong trái rụng. Gom trái đi thì số nhộng dưới đất ra sao?', 'Maggots sit in fallen fruit. If it is removed, what happens to pupae in the soil?')
      },
      {
        text: q('Không đổi gì vì ruồi đực không bị bắt thì dòi vẫn như cũ.',
          'Nothing changes because maggots stay equal without trapping males.'),
        correct: false,
        feedback: q('Con dòi trong trái rụng cần đi đâu để biến thành ruồi trưởng thành?',
          'Where do maggots in fallen fruit need to go to turn into adult flies?')
      },
      {
        text: q('Ruồi vẫn đông vì dòi hoá nhộng được ngay trong bao kín.', 'Flies stay many because maggots can pupate in sealed bags.'),
        correct: false,
        feedback: q('Nếu vậy, ruồi mới nở có ra khỏi bao buộc kín được không?', 'If so, could the new flies get out of a tied bag?')
      }
    ],
    explain: q('Dòi trong trái rụng cần chui xuống đất để hoá nhộng rồi thành ruồi; gom trái rụng vào bao kín làm đứt vòng đời nên lứa ruồi sau giảm.',
      'Maggots in fallen fruit must enter soil to pupate; sealing fallen fruit breaks the life cycle so later fly numbers drop.')
  };

  var Q_P4 = {
    id: 'b8dx-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử vườn có 300 ruồi đực và 300 ruồi cái. Bẫy bắt 90% ruồi đực. Mỗi đực còn lại ghép với 8 ruồi cái khác nhau. Có bao nhiêu ruồi cái được ghép?',
      'Suppose an orchard has 300 males and 300 females. Traps catch 90% of males. Each remaining male mates with 8 distinct females. How many females get mated?'),
    figure: figQ('p4'),
    answer: 240, tolerance: 0,
    unit: q('con', 'females'),
    commonErrors: [
      {
        value: 30,
        feedback: q('Đó mới là số ruồi đực còn lại. Mỗi con đực ghép với mấy con cái?', 'That is just the males left. How many females does each male mate with?')
      },
      {
        value: 270,
        feedback: q('Đó là số ruồi đực đã vô bẫy. Đề hỏi con nào?', 'Those are the males in the traps. Which flies does the question ask about?')
      },
      {
        value: 300,
        feedback: q('Đó là tất cả ruồi cái. Số đực còn sót có ghép hết được không?', 'That is every female. Can the few males left mate with all of them?')
      }
    ],
    wrongFeedback: q('Sau khi bẫy, còn lại bao nhiêu ruồi đực?', 'After trapping, how many males are left?'),
    hint: q('Trong 100 con đực có mấy con thoát bẫy? Mỗi con thoát ghép với mấy con cái?', 'Out of 100 males, how many escape? How many females does each one mate with?'),
    explain: q('Số ruồi đực còn lại: 300 × 10% = 30 con. Số ruồi cái được ghép đôi: 30 × 8 = 240 con.',
      'Remaining males: 300 × 10% = 30. Mated females: 30 × 8 = 240.')
  };

  var Q_P5 = {
    id: 'b8dx-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng đời ruồi đục trái theo đúng thứ tự từ lúc trứng được đẻ tới khi ruồi bay đi.',
      'Order the 5 fruit-fly life stages from egg-laying until the young fly flies away.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Trứng nằm dưới vỏ trái', 'Eggs sit beneath the fruit skin') },
      { id: 'o2', text: q('Dòi ăn thịt trái lớn dần', 'Maggots eat fruit pulp and grow') },
      { id: 'o3', text: q('Dòi rời trái, chui xuống đất', 'Maggots leave fruit and burrow into soil') },
      { id: 'o4', text: q('Nhộng nằm yên trong đất', 'Pupae rest quietly in the soil') },
      { id: 'o5', text: q('Ruồi non chui lên rồi bay đi', 'Young flies emerge and fly away') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Vòng đời: trứng dưới vỏ trái → dòi ăn lớn dần → dòi chui xuống đất → nhộng nằm yên → ruồi non chui lên bay đi.',
      'Life cycle: eggs under skin → maggots grow → burrow into soil → pupae rest → young flies emerge.')
  };

  var Q_P6 = {
    id: 'b8dx-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi bốn cách giữ vườn (6 tới 34 trái có dòi trong 100 trái, 3 tới 20 giờ công mỗi tuần). Cần nhiều nhất 10 trái có dòi và 10 giờ công. Chọn cách nào?',
      'Suppose a table lists four plans (6 to 34 bad fruit per 100, 3 to 20 hr/wk). You need at most 10 bad fruit and 10 hr/wk. Which plan fits?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Cách A vì có ít trái bị dòi nhất bảng, chỉ 6 trái thôi.', 'Plan A because it has the fewest bad fruit of all, only 6.'),
        correct: false,
        feedback: q('Cách A tốn tới 20 giờ công mỗi tuần, vượt quá mức tối đa 10 giờ.',
          'Plan A takes 20 hr/wk, well over the 10 hr/wk limit.')
      },
      {
        text: q('Cách B vì tốn ít giờ công mỗi tuần nhất bảng (3 giờ).',
          'Plan B because it takes the fewest weekly hours (3 hr).'),
        correct: false,
        feedback: q('Cách B có tới 34 trái có dòi trong 100 trái, vượt xa mức 10 trái.',
          'Plan B has 34 bad fruit per 100, far over the 10-fruit cap.')
      },
      {
        text: q('Cách C vì đạt cả 9 trái có dòi lẫn 8 giờ công mỗi tuần.',
          'Plan C with 9 bad fruit and 8 hr/wk, meeting both limits.'),
        correct: true,
        feedback: q('Trái có dòi không quá 10, giờ công cũng không quá 10: đạt cả hai điều.', 'Bad fruit is at most 10 and hours are at most 10 too: both limits are met.')
      },
      {
        text: q('Cách D vì 21 trái có dòi và 5 giờ công nằm ở mức vừa.',
          'Plan D because 21 bad fruit and 5 hr/wk sit in between.'),
        correct: false,
        feedback: q('Cách D tốn 5 giờ nhưng lại có tới 21 trái có dòi, vượt ngưỡng 10 trái.',
          'Plan D meets the hour limit yet has 21 bad fruit, over the 10-fruit cap.')
      }
    ],
    explain: q('Chỉ cách C đạt cả hai: 9 trái có dòi là dưới 10, 8 giờ công mỗi tuần cũng dưới 10.', 'Only plan C meets both: 9 bad fruit is below 10, and 8 hours a week is below 10 too.')
  };

  var Q_A1 = {
    id: 'b8dx-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử vườn bao trái mấy vụ đều sạch; vụ này túi vẫn nguyên, buộc kín mà bổ ra nhiều dòi; sổ ghi bao trễ hơn mọi khi 3 tuần. Nghi gì và kiểm sao?',
      'Suppose bagging kept prior crops clean; this season bags stayed intact yet many fruit have maggots, and records show bagging ran 3 weeks late. Suspect and check?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi túi mới mỏng hơn nên dễ rách; đổi túi dày hơn rồi bổ trái coi.', 'Suspect the new bags are thinner and tear; switch to thicker ones, then cut fruit.'),
        correct: false,
        feedback: q('Đề nói túi còn nguyên hay đã rách?', 'Does the question say the bags were whole or torn?')
      },
      {
        text: q('Nghi phân bón vụ này nhiều đạm; vụ sau ngừng bón phân rồi bổ vài trái.', 'Suspect this crop had too much nitrogen; skip fertilizer next crop, then cut a few.'),
        correct: false,
        feedback: q('Phân bón có đẻ ra trứng ruồi không? Bổ vài trái đã đủ để so chưa?', 'Can fertilizer lay fly eggs? Is cutting a few fruit enough to compare?')
      },
      {
        text: q('Nghi nước tưới mang nhộng lên cành; đổi nguồn nước giếng sang nước mưa.',
          'Suspect irrigation water carried pupae up; switch to rainwater.'),
        correct: false,
        feedback: q('Nhộng nằm yên trong đất có tự leo theo nước tưới vô túi kín được không?',
          'Can immobile soil pupae climb into sealed bags on tree branches?')
      },
      {
        text: q('Nghi cái đẻ trước khi bao; vụ sau cùng cây bao sớm và trễ 3 tuần so.', 'Suspect eggs came before bags; next crop, bag early or 3 weeks late and compare.'),
        correct: true,
        feedback: q('So hai nhóm bao sớm và bao trễ 3 tuần trên cùng cây giúp kiểm tra đúng nguyên nhân.',
          'Comparing early vs 3-week-late bags on the same trees tests the timing cause.')
      }
    ],
    explain: q('Trái bao trễ 3 tuần có thể đã bị ruồi cái chích đẻ trứng trước khi bọc túi; vụ sau trên cùng cây chia nhóm bao sớm và bao trễ 3 tuần rồi bổ so.',
      'Bagging 3 weeks late lets females lay eggs beforehand; comparing early vs 3-week-late bags on the same trees checks this.')
  };

  var Q_A2 = {
    id: 'b8dx-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử trạm muốn biết bẫy treo cao 1,5 m hay 3 m bắt nhiều ruồi hơn (kĩ thuật viên treo). Cách so nào công bằng nhất?',
      'Suppose a station compares traps hung at 1.5 m vs 3 m by technicians. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Treo 4 bẫy 1,5 m ở vườn râm và 4 bẫy 3 m ở vườn nắng suốt một tuần.',
          'Hang 4 traps at 1.5 m in a shady yard and 4 at 3 m in a sunny yard.'),
        correct: false,
        feedback: q('Khác hẳn hai vườn nắng và râm thì sao biết chênh lệch do độ cao?',
          'Two different orchards differ in fly numbers—how do you isolate height?')
      },
      {
        text: q('Cùng bẫy, mùi; 8 cây, tuần đầu 4 thấp 4 cao, tuần sau đổi chỗ rồi đếm.',
          'Same traps and lure on 8 trees: 4 low, 4 high first week, swap next week.'),
        correct: true,
        feedback: q('Cùng loại bẫy, lượng mùi và đổi độ cao giữa hai tuần trên 8 cây rất công bằng.',
          'Matching traps, lure, and swapping heights across 8 trees removes tree bias.')
      },
      {
        text: q('Chỉ treo 1 bẫy cao 3 m ở cây to nhất vườn rồi đếm số ruồi sau hai tuần.', 'Hang just 1 trap at 3 m on the largest tree and count after two weeks.'),
        correct: false,
        feedback: q('Không có bẫy treo 1,5 m để đối chiếu thì sao biết độ cao nào bắt nhiều hơn?',
          'Without any 1.5 m trap to compare against, how can you tell which is better?')
      },
      {
        text: q('Treo bẫy 1,5 m dùng ít mùi hơn bẫy 3 m rồi đếm số ruồi sau một tuần.',
          'Use less lure in the 1.5 m traps than the 3 m traps and count after a week.'),
        correct: false,
        feedback: q('Thay đổi cả lượng mùi lẫn độ cao thì không còn là phép thử công bằng nữa.',
          'Changing both lure amount and height mixes two variables at once.')
      }
    ],
    explain: q('Kĩ thuật viên dùng cùng loại bẫy, cùng lượng mùi trên 8 cây, mỗi cây 1 bẫy; tuần đầu 4 cây thấp 4 cây cao, tuần sau đổi lại rồi đếm.',
      'Technicians use identical traps and lures on 8 trees: 4 low and 4 high in week 1, swapped in week 2, then count.')
  };

  var Q_A3 = {
    id: 'b8dx-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ thấy chai bẫy treo ngoài vườn thơm thơm, định với tay lấy xuống mở ra coi. Con nói gì và làm gì?',
      'A young child smells a sweet trap bottle in the orchard and reaches to take it down and open it. What do you say and do?'),
    figure: figQ('a3'),
    points: [
      q('Khen em tò mò nhưng kêu dừng tay ngay và đứng lùi ra xa.',
        'Praise their curiosity, tell them to stop at once, and step back.'),
      q('Giải thích trong chai có thuốc độc và ruồi bên trong toàn con đực.',
        'Explain the bottle holds poison and the trapped flies are all males.'),
      q('Kêu người lớn tới treo chai bẫy cao lên chỗ em không với tới.',
        'Call an adult to hang the trap high out of the child’s reach.')
    ],
    model: q('Em tinh mắt quá, nhưng dừng tay lại và lùi ra xa nha! Chai bẫy đó có thuốc độc nên đừng chạm hay mở nha, còn ruồi trong chai toàn là ruồi đực bị mùi kéo vô. Mình kêu người lớn tới treo chai lên cao chỗ em không với tới nha.',
      'Good eye, but stop and step back! That trap bottle holds poison so we must never touch or open it, and the flies inside are all males drawn by the scent. Let us call an adult to hang it high out of reach.'),
    explain: q('Bẫy ruồi chứa thuốc độc và chỉ do người lớn xử lí; cần ngăn em nhỏ kịp thời, giải thích ngắn gọn và báo người lớn treo ngoài tầm với.',
      'Fly traps hold poison for adults only; stop the child safely, explain briefly, and ask an adult to hang it higher.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'b8-guava-fly',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: sao chai bẫy ở vườn ổi bắt cả ngàn ruồi đực mà bổ trái ra vẫn thấy dòi?',
      'Extension: why traps catch a thousand male fruit flies yet guavas still get maggots.'),
    terms: [
      q('quần thể', 'population'),
      q('tỉ lệ giới tính', 'sex ratio'),
      q('kích thước quần thể', 'population size'),
      q('sinh sản', 'reproduction'),
      q('ấu trùng (dòi)', 'larva (maggot)'),
      q('nhộng', 'pupa')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Bảo Vệ Cây Trồng', verified: '2027-01-01',
        title: q('Bao trái ổi để ngừa ruồi đục trái', 'Bagging guavas against fruit flies (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=pU2uXT6X6e4'
      },
      {
        kind: 'video', lang: 'en', source: 'Agriculture Victoria', verified: '2027-01-01',
        title: q('Ruồi đục trái Queensland trong vườn nhà (tiếng Anh)', 'Queensland fruit fly in your garden'),
        url: 'https://www.youtube.com/watch?v=5xhwjA5FbAM'
      }
    ],
    steps: {
      hook: {
        scenario: q('Vườn ổi ở Cái Bè treo mấy chai bẫy có mùi dẫn dụ. Cuối tháng đổ ra đếm được cả ngàn con ruồi vàng. Mừng chưa kịp, bổ trái ổi chín ra vẫn thấy dòi; coi kĩ thì trong chai toàn là ruồi đực.',
          'A Cai Be guava orchard hangs scented traps and counts a thousand yellow flies by month-end. Yet ripe guavas still hold maggots, and every trapped fly is male.'),
        prompt: q('Theo con, vì sao bẫy bắt được cả ngàn ruồi đực mà ổi vẫn có dòi?',
          'Why do guavas still get maggots even after trapping a thousand male flies?'),
        figure: figHook(),
        options: [
          { text: q('Dòi vốn tự sinh ra khi trái ổi chín ngọt trên cây, không cần ruồi đẻ.', 'Maggots form by themselves inside sweet ripe guavas.') },
          { text: q('Ruồi cái vẫn còn và ít ruồi đực sót lại đủ ghép đôi để đẻ trứng.', 'Remaining females still mate with a few leftover males.') },
          { text: q('Chai bẫy treo ngoài vườn đã hết mùi nên không còn kéo ruồi vô nữa.', 'The orchard traps lost their scent and stopped working.') }
        ],
        answer: 1,
        reveal: q('Loại bẫy mùi này chỉ kéo ruồi đực, còn con chích vỏ trái đẻ trứng là ruồi cái. Một con đực ghép đôi nhiều lần, nên sót ít đực là phần lớn ruồi cái vẫn đẻ được trứng thành dòi.',
          'This scent attracts only males, while females pierce fruit to lay eggs. Each male mates many times, so a few leftover males still let most females lay eggs.')
      },
      explore: {
        intro: q('Vào phòng thử với các ca giả sử để đoán lứa dòi sau nhiều hay ít và tìm đúng nơi sống của từng chặng đời.',
          'Enter the lab with made-up cases to predict maggot numbers and locate each life stage.'),
        widget: 'b8-guava-fly/lab',
        tasks: [
          {
            id: 'b8dx-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Lứa dòi sau nhiều hay ít?”.',
              'Get 4 cases right on the first try in "More or fewer maggots next?".')
          },
          {
            id: 'b8dx-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Tìm nó ở đâu?”.',
              'Get 4 cases right on the first try in "Where is it found?".')
          },
          {
            id: 'b8dx-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: vì sao bẫy ruồi đực một mình thường không đủ?',
              'Tell an adult in one sentence: why trapping males alone is usually not enough?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ai vô bẫy và ai chích vỏ trái?', 'Who enters traps and who stings fruit?'),
            items: [
              {
                svg: figChain('lure'),
                alt: q('Mùi trong chai bẫy chỉ kéo ruồi đực, còn ruồi cái chích vỏ trái đẻ trứng.', 'Trap scent pulls males while females pierce fruit to lay eggs.'),
                text: q('Mùi bẫy chỉ kéo ruồi đực tới; con chích vỏ trái đẻ trứng là ruồi cái.',
                  'The scent pulls only males; females are the ones piercing fruit to lay eggs.')
              },
              {
                svg: figChain('mate'),
                alt: q('Một ruồi đực ghép đôi nhiều lần với nhiều ruồi cái.', 'One male mates many times with several females.'),
                text: q('Một ruồi đực ghép đôi nhiều lần nên sót ít đực thì cái vẫn đẻ đều.',
                  'One male mates many times, so a few leftover males let females keep laying.')
              },
              {
                svg: card(D.fly(120, 74, true, 1.1) + arr(164, 74, 214, 74, ORANGE) + D.guava(272, 74, 26, false) + t(200, 158, 'Số trứng theo số cái', 'Eggs follow female count', { size: 22, weight: 700, fill: RED }), 190),
                alt: q('Số trứng của quần thể đi theo số ruồi cái đẻ được.', 'Population egg count follows the number of egg-laying females.'),
                text: q('Số trứng cả quần thể đi theo số ruồi cái, không giảm theo số đực bị bắt.',
                  'Population egg count tracks females, not the number of males trapped.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Giảm dòi và vai trò thật của bẫy', 'Cutting maggots and the real role of traps'),
            items: [
              {
                svg: figChain('bag'),
                alt: q('Bao trái chặn ruồi cái chạm vỏ; bẫy giúp theo dõi mật độ ruồi.', 'Bagging blocks females from fruit; traps monitor fly numbers.'),
                text: q('Bẫy ruồi đực một mình thường không đủ; cần bao trái chặn ruồi cái.',
                  'Trapping males alone is usually not enough; bags block females from fruit.')
              },
              {
                svg: figChain('cycle'),
                alt: q('Vòng đời gồm trứng trong trái, dòi ăn thịt trái, nhộng rồi thành ruồi.', 'Life cycle goes from egg in fruit to maggot, pupa, and adult fly.'),
                text: q('Trứng nở thành dòi trong trái, rồi hoá nhộng và thành ruồi trưởng thành.',
                  'Eggs hatch into maggots inside fruit, then become pupae and adult flies.')
              },
              {
                svg: card(D.trap(104, 74, 1) + arr(144, 74, 192, 74, BLUE) + t(296, 82, 'Ít hay nhiều', 'Few or many', { size: 22, weight: 700, fill: BLUE }) + t(200, 158, 'Bẫy giúp theo dõi vườn', 'Traps track fly levels', { size: 22, weight: 700, fill: GREEN }), 190),
                alt: q('Số ruồi trong bẫy báo cho chủ vườn biết ruồi đang nhiều hay ít.', 'Trap counts tell growers whether flies are scarce or abundant.'),
                text: q('Bẫy vẫn có ích: số ruồi vô bẫy báo cho chủ vườn biết ruồi nhiều hay ít.',
                  'Traps still help: counts show growers whether flies are few or many.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Trong phòng nuôi, 1 đực ghép đôi ~11 lần, 1 cái đẻ ~550 trứng; ở Okinawa, còn ~1% đực mới thấy trái hại giảm.',
              'In labs, 1 male mates ~11 times and 1 female lays ~550 eggs; in Okinawa damage fell only near ~1% males.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.fly(106, 68, false, 1) + D.fly(264, 52, true, 0.85) + D.fly(264, 88, true, 0.85), 136), alt: q('Ruồi đực còn lại vẫn ghép đôi với nhiều ruồi cái.', 'Remaining males still mate with many females.') },
            text: q('Hiểu nhầm: bắt nửa số ruồi đực thì dòi giảm nửa. Sự thật: ruồi đực còn lại vẫn ghép đôi với nhiều ruồi cái.',
              'Myth: catching half the males halves maggots. Fact: leftover males still mate with many females.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.trap(118, 70, 0.9) + D.fly(276, 70, true, 1), 136), alt: q('Bẫy mùi kéo ruồi đực, còn con chích trái là ruồi cái.', 'Scent traps pull males while females sting the fruit.') },
            text: q('Hiểu nhầm: ruồi vô bẫy đều là con chích trái. Sự thật: bẫy mùi toàn ruồi đực, còn con chích trái là ruồi cái.',
              'Myth: trapped flies are the ones stinging fruit. Fact: scent traps catch males while females sting fruit.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Bẫy ruồi có thuốc độc: đừng chạm, đừng mở. Dính thuốc: rửa nước 15 phút, gọi người lớn. Lỡ nuốt hay khó thở: gọi 115 hoặc 113.',
              'Fly traps hold poison: never touch or open. On skin: rinse with water 15 min, call an adult. Swallowed or short of breath: call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về tỉ lệ giới tính, tính số ruồi cái được ghép đôi và đọc bảng bốn cách giữ vườn.',
          'Practise 6 tasks on sex ratio, computing mated females, and reading a four-plan orchard table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử ngoài vườn và trò tô ô trên giấy an toàn tại nhà.',
          'Apply ideas to three made-up orchard cases and a safe paper-grid model at home.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà (làm trên giấy, KHÔNG ra vườn chạm bẫy): kẻ 24 ô làm 24 ruồi cái. Mỗi ruồi đực tô 6 ô. Lượt 1 có 12 ruồi đực, lượt 2 còn 6, lượt 3 còn 4, lượt 4 còn 1. Mỗi lượt kẻ lại 24 ô rồi tô, hết ô thì thôi. Kẻ bảng ghi số ô được tô; viết 2 câu: từ lượt nào số ô tô mới giảm, và điều đó nói gì về việc bẫy ruồi đực.',
          'Home task (on paper, NEVER touch garden traps): draw 24 boxes for 24 females. Each male shades 6 boxes. Round 1 has 12 males, round 2 has 6, round 3 has 4, round 4 has 1. Redraw 24 boxes each round and stop when full. Make a table of shaded boxes; write 2 sentences on which round drops first and what it says about trapping males.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('trap'),
            alt: q('Chai bẫy màu vàng kéo ruồi đực.', 'Yellow trap bottle attracting male flies.'),
            text: q('Bẫy mùi chỉ kéo ruồi đực và giúp theo dõi mật độ ruồi.',
              'Scent traps catch only males and help track fly levels.')
          },
          {
            svg: kpSvg('fly'),
            alt: q('Ruồi cái có ống nhọn cuối bụng.', 'Female fruit fly with pointed tail.'),
            text: q('Số trứng đi theo số ruồi cái vì 1 đực ghép nhiều cái.',
              'Eggs follow female numbers as one male mates with many.')
          },
          {
            svg: kpSvg('bag'),
            alt: q('Trái ổi được bọc túi trắng mờ.', 'Guava wrapped in a translucent white bag.'),
            text: q('Bẫy đực một mình thường không đủ; cần bao trái chặn cái.',
              'Trapping males alone rarely suffices; bags block females.')
          }
        ],
        links: [
          {
            lesson: 'b8-populations-communities',
            note: q('Ôn lại kích thước quần thể, tỉ lệ giới tính và mật độ cá thể.',
              'Review population size, sex ratio, and population density.')
          },
          {
            lesson: 'b8-ecosystem',
            note: q('Ôn lại mối quan hệ giữa các sinh vật và môi trường trong vườn.',
              'Review relationships between living things and orchard habitats.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8dx-r1',
            front: q('Vì sao bẫy bắt được cả ngàn ruồi đực mà ổi vẫn có dòi?',
              'Why do guavas still get maggots after trapping a thousand males?'),
            back: q('Mùi bẫy chỉ kéo ruồi đực; một ít đực sót lại vẫn ghép đôi với nhiều ruồi cái để đẻ trứng.',
              'The scent lures only males; a few leftover males still mate with many egg-laying females.')
          },
          {
            id: 'b8dx-r2',
            front: q('Một ruồi đực ghép đôi mấy lần và một ruồi cái đẻ cỡ bao nhiêu trứng?',
              'Roughly how many times does a male mate and how many eggs does a female lay?'),
            back: q('Trong phòng nuôi, 1 đực ghép đôi chừng 11 lần và 1 cái đẻ chừng 550 trứng.',
              'In lab studies, a male mates ~11 times and a female lays ~550 eggs.')
          },
          {
            id: 'b8dx-r3',
            front: q('Ở Okinawa, số ruồi đực giảm tới mức nào mới thấy trái bị hại giảm?',
              'In Okinawa, how low did male numbers drop before fruit damage fell?'),
            back: q('Chỉ khi số ruồi đực còn chừng 1% so với lúc đầu mới thấy trái bị hại giảm.',
              'Only when male numbers fell to ~1% of the starting level did damage drop.')
          },
          {
            id: 'b8dx-r4',
            front: q('Nếu bẫy ruồi đực một mình thường không đủ thì bẫy còn ích lợi gì?',
              'If trapping males alone is usually not enough, how are traps still useful?'),
            back: q('Số ruồi vô bẫy báo cho chủ vườn biết ruồi đang nhiều hay ít để kết hợp bao trái.',
              'Trap counts show growers whether flies are scarce or plentiful alongside fruit bagging.')
          },
          {
            id: 'b8dx-r5',
            front: q('Quy tắc an toàn quanh chai bẫy ruồi ngoài vườn là gì?',
              'What is the safety rule around fly traps in an orchard?'),
            back: q('Bẫy ruồi có thuốc độc: đừng chạm, đừng mở. Dính thuốc: rửa nước 15 phút, gọi người lớn. Lỡ nuốt hay khó thở: gọi 115 hoặc 113.',
              'Fly traps hold poison: never touch or open. On skin: rinse with water 15 min, call an adult. Swallowed or short of breath: call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
