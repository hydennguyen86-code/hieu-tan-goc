/* Lesson p8-solar-cooker (version 1): Bếp nắng Đà Nẵng: sao cái chảo bóng loáng nấu sôi được ấm nước?
 * Khoa học tự nhiên 8 — Mở rộng (Sự truyền nhiệt).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Báo Pháp Luật Việt Nam, Đường đến Làng năng lượng mặt trời (baophapluat.vn/duong-den-lang-nang-luong-mat-troi-post145759.html) [trích]:
 *   ở Đà Nẵng, bếp chảo nấu nước chừng 20 phút sôi; chỗ nắng tụ nóng tới khoảng 405 °C.
 * - Báo Tuổi Trẻ, Làng năng lượng mặt trời (tuoitre.vn/lang-nang-luong-mat-troi-300717.htm) [trích]:
 *   cứ 30 phút xoay bếp theo hướng nắng; ấm nước sôi trong vòng 20 phút.
 * - Mekonnen et al. 2020, Case Studies in Thermal Engineering (doi.org/10.1016/j.csite.2020.100766) [trích]:
 *   chảo rộng 1,4 m nấu sôi 5 lít nước trong chừng 40 phút; gần một nửa năng lượng nắng đi vô nước.
 * - Ebersviller & Jetter 2020, Solar Energy (pmc.ncbi.nlm.nih.gov/articles/PMC7529108/) [trích]:
 *   bếp chảo nóng mau hơn bếp hộp; nên chỉnh hướng chừng 15 phút một lần.
 * - AN TOÀN: NHS (nhs.uk/conditions/burns-and-scalds/) [trích]: bỏng xả nước mát 20 phút. Số gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg).
 * - Số liệu trong các câu hỏi, bảng 4 chỗ đặt bếp và trò chơi là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km\/h|m|cm|lít|L|J|%|°C|giờ|phút|giây|lần|nồi|bếp|li|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km\/h|m|cm|litres?|liters?|L|J|%|°C|hours?|hr|minutes?|min|seconds?|s|times?|pots?|cookers?|cups?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['p8-solar-cooker/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.sun(44, 42, 11) +
      D.pot(100, 114, 44, 30, 0.7) +
      D.ray(60, 58, 86, 86) +
      t(100, 174, 'Sân nắng', 'Open yard', { size: 22, weight: 700, fill: BLUE }) +
      D.path('M200,16 V194', '#cbd5e1', 2) +
      D.sun(240, 42, 11) +
      D.dish(306, 90, 96) +
      D.pot(306, 68, 38, 24, 0.7) +
      D.hotSpot(306, 84, 5) +
      t(306, 174, 'Chảo bóng ?', 'Shiny dish ?', { size: 22, weight: 700, fill: RED });
    return {
      svg: card(b, 208),
      alt: q('Bên trái ấm nước để giữa sân; bên phải đặt giữa chảo bóng loáng.',
        'Left shows a pot on an open yard; right shows a pot above a shiny dish.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'rays') {
      b = D.sun(200, 24, 11) +
        D.ray(150, 10, 150, 84) + D.ray(250, 10, 250, 84) + D.ray(152, 88, 188, 72) + D.ray(248, 88, 212, 72) +
        D.dish(200, 74, 148) + D.hotSpot(200, 68, 7) +
        t(200, 172, 'Dội nắng vô một chỗ', 'Rays gather at one spot', { size: 22, weight: 700, fill: ORANGE });
      return card(b, 204);
    }
    if (kind === 'pot') {
      b = D.hotSpot(200, 118, 8) +
        D.pot(200, 86, 86, 52, 0.75) +
        arr(188, 100, 188, 70, ORANGE) + arr(212, 70, 212, 100, BLUE) +
        t(200, 164, 'Dẫn nhiệt + đối lưu', 'Conduction + convection', { size: 22, weight: 700, fill: BLUE });
      return card(b, 200);
    }
    b = D.sun(70, 62, 12) +
      D.ray(96, 62, 152, 62) +
      D.pot(230, 66, 72, 46, 0.7) +
      t(200, 148, 'Bức xạ nhiệt đi thẳng', 'Radiation goes straight', { size: 22, weight: 700, fill: ORANGE });
    return card(b, 190);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, 'Chỗ nắng tụ: tới ~400 °C', 'Hot spot: up to ~400 °C', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(10, 132, 380, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, 'Chảo 1,4 m: 5 L ~40 phút', '1.4 m dish: 5 L ~40 min', { size: 22, weight: 700, fill: ORANGE });
    return {
      svg: card(b, 208),
      alt: q('Hai con số thật: chỗ nắng tụ nóng tới khoảng 400 độ C; chảo rộng 1,4 m nấu sôi 5 lít nước trong khoảng 40 phút.',
        'Two real numbers: hot spot reaches ~400 °C; a 1.4 m dish boils 5 L of water in ~40 minutes.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.sun(52, 40, 11) + D.dish(104, 92, 86) + D.pot(104, 68, 34, 24, 0.6) + D.hotSpot(104, 84, 5) +
        t(104, 168, '9 giờ', '9:00', { size: 22, weight: 700, fill: BLUE }) +
        D.path('M200,18 V188', '#cbd5e1', 2) +
        D.sun(340, 40, 11) + D.dish(296, 92, 86) + D.pot(296, 68, 34, 24, 0.6) + D.hotSpot(262, 84, 5) +
        t(296, 168, '11 giờ ?', '11:00 ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 202), alt: q('Lúc 9 giờ vết nắng trúng đáy nồi; lúc 11 giờ vết nắng lệch ra ngoài nồi.', 'At 9:00 the bright spot hits the pot; at 11:00 it shifts off the pot.') };
    }
    if (kind === 'c2') {
      b = D.dish(74, 104, 72) + D.pot(74, 82, 28, 20, 0.6) +
        D.rect(144, 96, 48, 26, '#e2e8f0', LINE, 1.6, 4) + D.pot(168, 82, 28, 20, 0.6) +
        arr(204, 94, 238, 94, SLATE) +
        D.rect(248, 52, 130, 82, '#eff6ff', null, 0, 10) +
        t(313, 84, '10 nồi', '10 pots', { size: 22, weight: 700, fill: BLUE }) +
        t(200, 166, 'Cách nào chắc ?', 'Best test ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('So sánh nồi đặt trên chảo và nồi đặt trên kệ không chảo.', 'Comparing pots on dishes versus pots on stands without dishes.') };
    }
    if (kind === 'p1') {
      b = D.dish(96, 84, 100) + D.hotSpot(96, 68, 6) +
        arr(162, 78, 224, 78, ORANGE) +
        t(304, 88, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 168, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Gom từ mặt rộng rồi dồn về một chỗ nhỏ.', 'Gathering from a wide surface into one small spot.') };
    }
    if (kind === 'p2') {
      b = D.dish(98, 108, 104) + D.pot(98, 82, 42, 28, 0.65) +
        t(294, 68, 'Nóng mãi ?', 'Endless heat ?', { size: 22, weight: 700, fill: INK }) +
        t(294, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Hỏi tuyên bố chảo tự sinh nhiệt nóng mãi sai ở đâu.', 'Asking what is wrong with claiming the dish makes endless heat.') };
    }
    if (kind === 'p3') {
      b = D.path('M36,96 L74,116 L102,106 L132,120 L168,94', LINE, 6, ' stroke-linecap="round"') +
        D.pot(102, 74, 38, 24, 0.6) +
        t(296, 68, 'Chảo móp', 'Dented dish', { size: 22, weight: 700, fill: BLUE }) +
        t(296, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Chảo bị móp nhiều chỗ nhưng mặt vẫn sáng bóng.', 'A dish with many dents whose surface stays shiny.') };
    }
    if (kind === 'p4') {
      b = D.rect(18, 18, 170, 140, '#f1f5f9', null, 0, 10) +
        t(103, 56, '500 J/s', '500 J/s', { size: 22, weight: 800, fill: INK }) +
        t(103, 108, '40% vô nước', '40% to water', { size: 22, weight: 700, fill: BLUE }) +
        arr(194, 88, 224, 88, SLATE) +
        D.rect(230, 18, 152, 140, '#eff6ff', null, 0, 10) +
        t(306, 56, '300 000 J', '300,000 J', { size: 22, weight: 700, fill: BLUE }) +
        t(306, 108, '? phút', '? min', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('Chảo dồn 500 J mỗi giây, 40% đi vô nước, cần 300 000 J để sôi.', '500 J/s focused, 40% reaches water, needing 300,000 J to boil.') };
    }
    if (kind === 'p5') {
      b = [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 34, 62, 62, '#f1f5f9', null, 0, 10) +
          t(x + 31, 74, String(n), String(n), { size: 24, weight: 800, fill: INK });
      }).join('');
      return { svg: card(b, 128), alt: q('Năm ô trống đánh số 1 đến 5 để xếp thứ tự bếp nắng đun nước.', 'Five empty numbered boxes 1 to 5 for ordering solar boiling steps.') };
    }
    if (kind === 'p6') {
      var rows = [
        ['A', 7, 31],
        ['B', 2, 5],
        ['C', 6, 8],
        ['D', 3, 19]
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(58, 34, 'Chỗ?', 'Spot?', { size: 22, weight: 800, fill: INK }) +
        t(166, 34, 'Nắng (h)', 'Sun (h)', { size: 22, weight: 800, fill: INK }) +
        t(304, 34, 'Gió (km/h)', 'Wind (km/h)', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<rect class="trow" data-spot="' + r[0] + '" data-sun="' + r[1] + '" data-wind="' + r[2] + '" x="12" y="' + y + '" width="376" height="54" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
          t(58, y + 34, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          '<text x="166" y="' + (y + 34) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[1] + '</text>' +
          '<text x="304" y="' + (y + 34) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[2] + '</text>';
      });
      return { svg: card(b, 330), alt: q('Bảng 4 chỗ đặt bếp A, B, C, D với số giờ nắng và tốc độ gió.', 'Table of 4 spots A, B, C, D with sun hours and wind speed.') };
    }
    if (kind === 'a1') {
      b = D.dish(96, 108, 104) + D.pot(96, 82, 38, 24, 0.6) +
        t(294, 68, 'Lâu gấp đôi', 'Twice as slow', { size: 22, weight: 700, fill: BLUE }) +
        t(294, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Bếp lâu sôi gấp đôi dù nắng gắt, sau khi chà mặt chảo.', 'Cooker boils twice as slowly in strong sun after scouring the dish.') };
    }
    if (kind === 'a2') {
      b = D.rect(42, 62, 76, 46, '#334155', INK, 2, 6) +
        t(80, 144, 'Nồi đen', 'Black pot', { size: 22, weight: 700, fill: INK }) +
        t(200, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.rect(282, 62, 76, 46, '#e2e8f0', LINE, 2, 6) +
        t(320, 144, 'Nồi sáng', 'Shiny pot', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 180), alt: q('So sánh nồi sơn đen và nồi để sáng.', 'Comparing a black-painted pot and a shiny pot.') };
    }
    /* a3: strictly neutral colors (no green, blue, purple, orange, brown) */
    b = D.path('M36,108 Q96,154 156,108', LINE, 7, ' stroke-linecap="round"') +
      D.path('M36,108 Q96,154 156,108', '#cbd5e1', 4, ' stroke-linecap="round"') +
      D.rect(76, 72, 40, 26, '#94a3b8', LINE, 1.8, 5) +
      t(290, 68, 'Chảo ngoài sân', 'Dish in yard', { size: 22, weight: 700, fill: INK }) +
      t(290, 142, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 186), alt: q('Cái chảo bóng ngoài sân, em nhỏ định chạy lại gần.', 'Shiny dish in the yard while a young child starts walking toward it.') };
  }

  function figSummary() {
    var b = D.sun(44, 44, 11) +
      D.ray(66, 54, 128, 78) +
      D.dish(184, 80, 106) +
      D.pot(184, 56, 40, 26, 0.7) +
      D.hotSpot(184, 73, 6) +
      arr(242, 70, 268, 70, ORANGE) +
      t(334, 74, 'Nước sôi', 'Boils', { size: 22, weight: 800, fill: GREEN }) +
      t(200, 168, 'Gom nắng → dẫn + đối lưu', 'Focus sun → heat water', { size: 22, weight: 700, fill: BLUE });
    return {
      svg: card(b, 200),
      alt: q('Tóm tắt: chảo bóng gom nắng vô đáy nồi, nhiệt dẫn vô nước và đối lưu làm sôi.',
        'Summary: shiny dish focuses sunlight onto the pot base, heating water by conduction and convection.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'dish' ? D.dish(48, 24, 68)
      : kind === 'pot' ? D.pot(48, 34, 46, 32, 0.7) + D.hotSpot(48, 54, 5)
      : D.sun(48, 34, 14);
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'p8qt-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử cô Ba đặt nồi khoai lúc 9 giờ rồi đi chợ. 11 giờ về, nắng gắt hơn mà nồi nguội bớt, vết nắng lệch khỏi nồi. Vì sao?',
      'Suppose Aunt Ba puts a pot on at 9:00. At 11:00 the sun is stronger yet the pot cooled and the bright spot shifted off. Why?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Nắng gắt làm mặt chảo nóng lên nên hết phản xạ được.',
          'Strong sun heated the dish so it stopped reflecting.'),
        correct: false,
        feedback: q('Mặt chảo kim loại nóng lên có làm mất độ bóng hay đổi hướng vết sáng?',
          'Does warming a shiny metal dish make the bright spot shift sideways?')
      },
      {
        text: q('Mặt trời đổi chỗ nên nắng dội chỗ khác; phải xoay chảo.', 'The sun moved, so rays land elsewhere; turn the dish.'),
        correct: true,
        feedback: q('Mặt trời di chuyển trên bầu trời làm chỗ nắng tụ lệch khỏi đáy nồi.',
          'As the sun moves across the sky, the focused spot shifts off the pot.')
      },
      {
        text: q('Nồi để lâu thì nước bay hơi hết sạch nên khoai nguội đi.', 'The water all boiled away, so the potatoes went cold again.'),
        correct: false,
        feedback: q('Đề còn nói vết nắng đã lệch ra khỏi đáy nồi mà?',
          'Notice the bright spot is no longer hitting the pot—why did it move?')
      },
      {
        text: q('Gió trưa thổi mạnh làm tia nắng bị bẻ lệch sang bên.',
          'Noon wind blew hard and bent sunlight off to the side.'),
        correct: false,
        feedback: q('Gió có thổi lệch được tia nắng đang đi thẳng không?',
          'Can wind blow straight rays of sunlight off course?')
      }
    ],
    explain: q('Từ 9 giờ tới 11 giờ, mặt trời đổi vị trí nên nắng dội về chỗ khác, lệch khỏi đáy nồi; cần xoay chảo theo nắng.',
      'Between 9:00 and 11:00 the sun shifts across the sky, moving the focused spot off the pot unless the dish is turned.')
  };

  var Q_C2 = {
    id: 'p8qt-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử nhóm học sinh cùng thầy muốn biết nước nóng mau nhờ chảo hay chỉ nhờ trời nắng. Cách thử nào chắc nhất?',
      'Suppose students and their teacher test whether water heats fast from the dish or just sunny air. Which test is best?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('10 nồi giống nhau cùng lúc: 5 có chảo, 5 không chảo, đo sau 20 phút.',
          '10 equal pots at once: 5 on dishes, 5 off, read at 20 min.'),
        correct: true,
        feedback: q('Cùng sân, cùng lúc, đủ 5 cặp đối chiếu giúp tách riêng tác dụng của chảo.',
          'Same yard, same time, 5 matched pairs isolate the dish effect cleanly.')
      },
      {
        text: q('Đặt cả 10 nồi lên bếp có chảo rồi đo nhiệt độ sau 20 phút.',
          'Put all 10 pots onto dishes and measure after 20 min.'),
        correct: false,
        feedback: q('Không có nồi nào không dùng chảo để so thì sao biết nhờ chảo hay nhờ nắng?',
          'Without pots off the dish to compare, how do you isolate the dish?')
      },
      {
        text: q('Đo 5 nồi có chảo buổi trưa và 5 nồi không chảo buổi chiều.',
          'Test 5 pots on dishes at noon and 5 off dishes late afternoon.'),
        correct: false,
        feedback: q('Nắng buổi trưa với buổi chiều khác nhau sẵn rồi, còn công bằng không?',
          'Noon sun and late afternoon sun differ—is that a fair comparison?')
      },
      {
        text: q('Nhìn từ xa coi nhóm nồi nào bốc hơi nhiều hơn thì chọn.', 'Watch from afar and pick the group that gives off more steam.'),
        correct: false,
        feedback: q('Nhìn hơi nước có cho con số để so không?', 'Does looking at steam give a number to compare?')
      }
    ],
    explain: q('Phép thử công bằng đặt 10 nồi giống nhau cùng lượng nước, cùng lúc trên sân: 5 nồi có chảo và 5 nồi không chảo, đo nhiệt độ sau 20 phút.',
      'A fair test runs 10 identical pots at once in the same yard—5 on dishes, 5 without—and measures temperature after 20 min.')
  };

  var Q_P1 = {
    id: 'p8qt-p1', type: 'mcq', kind: 'connect',
    prompt: q('Gom từ một mặt rộng rồi dồn vô một chỗ nhỏ. Chuyện nào cũng cùng cách đó?',
      'Gathering from a wide area into one small spot. Which example uses the same idea?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Rót nước từ lu lớn sang xô nhỏ để xách ra vườn cho nhẹ tay.',
          'Pour water from a big jar into a small bucket to carry.'),
        correct: false,
        feedback: q('Đó là chia nhỏ lượng nước ra chứ đâu phải gom từ mặt rộng vô một chỗ?',
          'That splits water into a smaller load—does it gather from a wide area?')
      },
      {
        text: q('Khuấy đều muỗng đường trong cốc nước để đường tan nhanh hơn.',
          'Stir a spoon of sugar in water so it dissolves faster.'),
        correct: false,
        feedback: q('Khuấy giúp đường hoà trộn đều chứ đâu gom năng lượng hay vật từ mặt rộng?',
          'Stirring mixes sugar—does it funnel from a wide surface into one spot?')
      },
      {
        text: q('Mái nhà rộng hứng mưa rồi dồn vô một ống máng nên lu mau đầy.', 'A wide roof sends rain into one gutter and fills a jar.'),
        correct: true,
        feedback: q('Mái nhà gom mưa trên diện rộng dồn về một ống, giống chảo gom nắng về đáy nồi.',
          'A wide roof funnels rain into one spout, just as the dish funnels sun onto the pot.')
      },
      {
        text: q('Đậy kín nắp nồi canh để trên bếp cho canh giữ nóng được lâu hơn.', 'Keep a tight lid on the soup pot so that it stays hot longer.'),
        correct: false,
        feedback: q('Đậy nắp giúp giảm mất nhiệt ra ngoài chứ có gom từ mặt rộng đâu?',
          'A lid slows heat loss—does it gather from a wide area?')
      }
    ],
    explain: q('Mái nhà rộng hứng nước mưa rồi dồn vào một ống máng giống như chảo rộng hứng nắng rồi dồn vào đáy nồi.',
      'A wide roof collecting rain into one spout mirrors a wide dish collecting sunlight onto a small pot base.')
  };

  var Q_P2 = {
    id: 'p8qt-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Giả sử Hoàng nói: “Cái chảo tự sinh ra nhiệt, để càng lâu thì nồi càng nóng mãi không dừng.” Hoàng nhầm ở đâu?',
      'Suppose Hoang says: "The dish makes its own heat, so leaving it longer heats the pot forever." Where is he wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Chảo chỉ sinh nhiệt vào buổi sáng, tới trưa thì chảo nghỉ.',
          'The dish only generates heat in the morning, not at noon.'),
        correct: false,
        feedback: q('Cái chảo kim loại có tự sinh ra năng lượng nhiệt ở bất kì giờ nào không?',
          'Does a metal dish generate its own heat at any time of day?')
      },
      {
        text: q('Nồi chỉ nóng khi có gió, hết gió thì nồi nguội liền.', 'The pot is hot only in wind and cools once the wind stops.'),
        correct: false,
        feedback: q('Gió có phải thứ mang năng lượng tới đáy nồi không?', 'Is wind what carries energy to the pot base?')
      },
      {
        text: q('Chảo chỉ làm nóng đáy nồi, còn phần nước ở trên không hề ấm.',
          'The dish only warms the base while upper water stays cold.'),
        correct: false,
        feedback: q('Nước nóng ở đáy nồi có nổi lên làm cả nồi nóng đều không?',
          'Does hot water at the bottom rise by convection to warm the rest?')
      },
      {
        text: q('Chảo chỉ dội nắng; nồi càng nóng thì càng mất nhiệt nhiều.', 'The dish only reflects sun; a hotter pot loses more heat.'),
        correct: true,
        feedback: q('Năng lượng tới từ nắng. Khi nhiệt mất bằng nhiệt nhận thì nồi không nóng thêm.', 'The energy comes from the sun. When heat lost equals heat gained, the pot stops warming.')
      }
    ],
    explain: q('Chảo không tự sinh nhiệt mà chỉ dội nắng về nồi; khi nồi nóng hơn, nhiệt thoát ra ngoài tăng dần tới lúc nhận bằng mất thì ngừng tăng.',
      'The dish only reflects sunlight; as the pot heats up, heat loss grows until gain equals loss and temperature levels off.')
  };

  var Q_P3 = {
    id: 'p8qt-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử cái chảo bị ngã, móp nhiều chỗ nhưng mặt vẫn sáng bóng. Nấu ấm nước sẽ ra sao?',
      'Suppose the dish falls and gets many dents, though its surface stays shiny. What happens when boiling water?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Nước vẫn sôi y hệt vì mặt chảo vẫn còn sáng bóng như cũ.',
          'Water boils just as fast since the dish is still shiny.'),
        correct: false,
        feedback: q('Mặt bị móp có còn dội toàn bộ tia nắng về đúng một điểm nhỏ không?',
          'When the curve is dented, do reflected rays still meet at one small spot?')
      },
      {
        text: q('Nắng dội nhiều hướng, vết sáng to nhạt nên nước lâu sôi hơn.', 'Rays scatter into a wide dim spot, so boiling is slower.'),
        correct: true,
        feedback: q('Chỗ móp làm nắng dội lệch đi, ít nắng trúng đáy nồi nên nóng chậm hơn.',
          'Dents scatter rays away from the pot base, slowing down heating.')
      },
      {
        text: q('Nước sôi nhanh gấp đôi vì các vết móp tạo ra thêm nhiều góc.', 'Water boils twice as fast because the dents add extra angles.'),
        correct: false,
        feedback: q('Thêm góc lệch làm tia nắng tụ lại hay tản ra nhiều phía?',
          'Do uneven angles focus rays tighter or scatter them apart?')
      },
      {
        text: q('Nước không nhận chút nắng nào nữa vì chảo mất khả năng phản xạ.',
          'Water gets zero sun because dents stop all reflection.'),
        correct: false,
        feedback: q('Mặt chảo vẫn bóng nên vẫn dội nắng, chỉ là nắng đi đâu thôi?',
          'A shiny dented surface still reflects rays—just where do they land?')
      }
    ],
    explain: q('Khi chảo bị móp, các tia nắng bị dội đi nhiều hướng, vết sáng rộng và nhạt nên ít năng lượng trúng đáy nồi, nước lâu sôi hơn.',
      'Dents reflect sunlight in scattered directions, spreading the bright spot so less energy hits the pot and boiling slows.')
  };

  var Q_P4 = {
    id: 'p8qt-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử mỗi giây chảo dồn về đáy nồi 500 J, trong đó chỉ 40% đi vô nước. Nồi cần nhận 300 000 J thì sôi. Phải chờ bao nhiêu phút?',
      'Suppose the dish focuses 500 J each second onto the pot, with 40% entering the water. The pot needs 300,000 J to boil. How many minutes does it take?'),
    figure: figQ('p4'),
    answer: 25, tolerance: 0,
    unit: q('phút', 'min'),
    commonErrors: [
      {
        value: 10,
        feedback: q('Con chia cho hết năng lượng chảo dồn về. Có phải tất cả đều đi vô nước không?', 'You divided by all the energy the dish sends. Does all of it enter the water?')
      },
      {
        value: 1500,
        feedback: q('Con ra được số giây rồi. Câu hỏi cần đơn vị nào?', 'You found the seconds. Which unit does the question ask for?')
      },
      {
        value: 4,
        feedback: q('Năng lượng vô nước ít đi thì phải chờ lâu hơn hay mau hơn?', 'If less energy enters the water, is the wait longer or shorter?')
      }
    ],
    wrongFeedback: q('Mỗi giây nước thật sự nhận được bao nhiêu J?', 'How many joules does the water really receive each second?'),
    hint: q('Trong số năng lượng dồn về đáy nồi mỗi giây, phần đi vô nước là bao nhiêu? Cần bao nhiêu giây như vậy?', 'Of the energy reaching the pot each second, how much enters the water? How many such seconds are needed?'),
    explain: q('Mỗi giây nước nhận 500 × 40% = 200 J. Thời gian: 300 000 : 200 = 1 500 giây = 25 phút.',
      'Each second water gains 500 × 40% = 200 J. Time: 300,000 / 200 = 1,500 s = 25 min.')
  };

  var Q_P5 = {
    id: 'p8qt-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng theo đúng thứ tự từ lúc nắng chiếu tới khi cả nồi nước nóng đều.',
      'Order the 5 steps from sunlight arriving until the whole pot heats evenly.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Nắng chiếu tới khắp mặt chảo bóng', 'Sunlight reaches across the shiny dish') },
      { id: 'o2', text: q('Mặt chảo dội nắng dồn về một chỗ', 'The dish reflects sunlight into one spot') },
      { id: 'o3', text: q('Đáy nồi hấp thụ nắng và nóng lên', 'The pot base absorbs sunlight and heats up') },
      { id: 'o4', text: q('Nhiệt dẫn qua lớp kim loại vô nước', 'Heat conducts through metal into the water') },
      { id: 'o5', text: q('Nước nóng nổi lên làm cả nồi nóng đều', 'Hot water rises so the whole pot warms evenly') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Nắng tới chảo → chảo dội tụ về một chỗ → đáy nồi hấp thụ → dẫn qua kim loại vô nước → đối lưu làm nóng đều.',
      'Sun hits dish → dish focuses rays → base absorbs → metal conducts → convection warms all water.')
  };

  var Q_P6 = {
    id: 'p8qt-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi bốn chỗ đặt bếp (nắng 2 tới 7 giờ, gió 5 tới 31 km/h). Cần nắng ít nhất 5 giờ và gió nhiều nhất 12 km/h. Chọn chỗ nào?',
      'Suppose a table lists four spots (sun 2 to 7 hr, wind 5 to 31 km/h). You need at least 5 hr sun and at most 12 km/h wind. Which fits?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Chỗ A vì có nhiều giờ nắng chiếu thẳng nhất bảng (7 giờ).',
          'Spot A because it gets the most direct sun (7 hr).'),
        correct: false,
        feedback: q('Chỗ A gió tới 31 km/h, vượt xa ngưỡng tối đa 12 km/h làm nồi mất nhiệt mạnh.',
          'Spot A has 31 km/h wind, far above the 12 km/h limit.')
      },
      {
        text: q('Chỗ B vì tốc độ gió nhẹ nhất bảng (chỉ 5 km/h).',
          'Spot B because it has the lightest wind (5 km/h).'),
        correct: false,
        feedback: q('Chỗ B chỉ có 2 giờ nắng, thấp hơn nhiều mức tối thiểu 5 giờ.',
          'Spot B gets only 2 hr of sun, well under the 5 hr minimum.')
      },
      {
        text: q('Chỗ C vì vừa có 6 giờ nắng, vừa có gió nhẹ chỉ 8 km/h.', 'Spot C because it has 6 hr of sun and a light 8 km/h wind.'),
        correct: true,
        feedback: q('Nắng không dưới 5 giờ, gió không quá 12 km/h: chỗ này đạt cả hai điều.', 'Sun is at least 5 hours and wind at most 12 km/h: this spot meets both.')
      },
      {
        text: q('Chỗ D vì cả nắng 3 giờ và gió 19 km/h đều nằm ở mức giữa.',
          'Spot D because 3 hr sun and 19 km/h wind sit midway.'),
        correct: false,
        feedback: q('Chỗ D trượt cả hai: nắng dưới 5 giờ còn gió lại vượt 12 km/h.',
          'Spot D fails both checks: under 5 hr sun and over 12 km/h wind.')
      }
    ],
    explain: q('Chỉ chỗ C đạt cả hai: 6 giờ nắng là hơn 5 giờ, gió 8 km/h là dưới 12 km/h.', 'Only spot C meets both: 6 hours of sun is above 5, and 8 km/h of wind is below 12.')
  };

  var Q_A1 = {
    id: 'p8qt-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bếp nấu tốt cả năm; từ tuần rồi lâu sôi gấp đôi dù nắng gắt, không móp, sau khi cô Ba chà bằng miếng nhám. Nghi gì và kiểm sao?',
      'Suppose the cooker worked all year; after scouring with a rough pad it takes twice as long in strong sun with no dents. What to suspect and check?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi mặt chảo trầy mờ dội nắng kém; so với chảo bóng 3 lần cùng lúc.', 'Suspect a scratched dull dish; compare with a shiny one 3 times.'),
        correct: true,
        feedback: q('Nấu cùng lượng nước cùng lúc trên hai chảo 3 lần giúp kiểm tra chắc nguyên nhân.',
          'Boiling equal water side by side 3 times tests the surface effect reliably.')
      },
      {
        text: q('Nghi nước máy tuần này đổi tính chất; mua chai nước khác về nấu thử.', 'Suspect the tap water changed; buy bottled water and boil that alone.'),
        correct: false,
        feedback: q('Nếu do nước thì nhà bên nấu cùng nước ấy có bị chậm không?', 'If it were the water, would a neighbour using it be slow too?')
      },
      {
        text: q('Nghi chân bếp bị lún xuống đất; kê thêm vài viên gạch dưới chân bếp.',
          'Suspect the stand sank slightly; stack bricks under the legs.'),
        correct: false,
        feedback: q('Nếu chân bếp lún, vết nắng sẽ nằm ở đâu? Kê gạch rồi có số nào để so?', 'If the stand sank, where would the bright spot be? What number would bricks give you?')
      },
      {
        text: q('Nghi mặt trời tuần này yếu hơn; chờ sang tháng sau nắng mạnh nấu lại.',
          'Suspect the sun grew weaker; wait until next month to cook.'),
        correct: false,
        feedback: q('Đề nói nắng tuần này ra sao? Chờ cả tháng có chỉ ra được nguyên nhân không?', 'What does the question say about the sun this week? Would waiting a month show the cause?')
      }
    ],
    explain: q('Miếng nhám làm trầy mờ mặt bóng nên chảo dội nắng kém. Người lớn nấu cùng lượng nước trên chảo này và chảo còn bóng, cùng lúc, 3 lần rồi so thời gian sôi.', 'The scouring pad scratched the shiny face, so it reflects poorly. Adults heat equal water on this dish and a shiny one at the same time, 3 times, and compare boiling times.')
  };

  var Q_A2 = {
    id: 'p8qt-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử xưởng muốn biết nồi sơn đen hay nồi để sáng nóng mau hơn trên bếp nắng. Cách so nào công bằng nhất?',
      'Suppose a workshop compares black-painted pots versus shiny pots on solar cookers. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Đặt nồi đen ngoài nắng gắt, nồi sáng trong bóng râm rồi đo sau 15 phút.', 'Put a black pot in full sun and a shiny pot in the shade, then read at 15 min.'),
        correct: false,
        feedback: q('Khác lượng nắng chiếu vô thì đâu còn so công bằng giữa hai màu nồi?',
          'Different sunlight levels make comparing pot colours unfair.')
      },
      {
        text: q('Nấu 1 nồi đen chứa 1 lít nước và 1 nồi sáng chứa 3 lít nước cùng lúc.',
          'Heat 1 black pot with 1 L water and 1 shiny pot with 3 L at once.'),
        correct: false,
        feedback: q('Khác lượng nước thì nồi ít nước hơn vốn đã nóng mau hơn rồi.',
          'Different amounts of water already heat at different speeds.')
      },
      {
        text: q('Chỉ thử 1 nồi đen hôm nay rồi hỏi người dùng đoán xem nồi nào mau hơn.',
          'Test only 1 black pot today and ask users to guess which is faster.'),
        correct: false,
        feedback: q('Không thử nồi sáng và không đo nhiệt độ thật thì sao kết luận được?',
          'Without testing shiny pots and reading temperatures, how can you tell?')
      },
      {
        text: q('5 nồi mỗi loại cùng cỡ, cùng nước, cùng lúc trên bếp giống nhau, đo 15 phút.',
          '5 pots each, same size, water, identical cookers at once, read at 15 min.'),
        correct: true,
        feedback: q('Giữ nguyên cỡ nồi, lượng nước, bếp và giờ thử với 5 nồi mỗi loại rất công bằng.',
          'Holding size, water, cookers, and time equal across 5 pots each is fair.')
      }
    ],
    explain: q('Phép thử công bằng chỉ đổi mặt nồi đen và sáng, giữ nguyên cỡ nồi, lượng nước, bếp và thời điểm, lặp 5 nồi mỗi loại và đo nhiệt độ sau 15 phút.',
      'A fair test changes only black vs shiny finish while keeping size, water, cookers, and timing identical across 5 pots each.')
  };

  var Q_A3 = {
    id: 'p8qt-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ thấy cái chảo sáng loá ngoài sân đẹp quá, định chạy lại soi mặt và thò tay vô. Con nói gì và làm gì?',
      'A young child sees the dazzling shiny dish in the yard and starts running to look in and reach inside. What do you say and do?'),
    figure: figQ('a3'),
    points: [
      q('Kêu em dừng lại ngay và lùi ra xa khỏi cái chảo.',
        'Tell them to stop right away and step back from the dish.'),
      q('Giải thích chảo dồn nắng rất chói mắt và chỗ tụ nóng như lửa dù không thấy lửa.',
        'Explain it focuses glaring sun and the hot spot burns like fire without flames.'),
      q('Kêu người lớn tới và rủ em đứng trong bóng mát coi từ xa.',
        'Call an adult and invite the child to watch safely from the shade.')
    ],
    model: q('Đứng lại nha em, đừng chạy lại gần! Cái chảo đang dồn nắng nên nhìn vô rất chói mắt, còn chỗ giữa nóng như lửa dù không thấy ngọn lửa đâu. Mình lùi ra bóng mát coi từ xa rồi kêu người lớn nha.',
      'Stop right there, do not go near it! The dish focuses sunlight so looking in hurts your eyes, and the centre burns like fire even with no flame. Let us step back into the shade and call an adult.'),
    explain: q('Đừng nhìn vô mặt chảo bóng, đừng thò tay gần chỗ nắng tụ; đứng xa trong bóng mát và báo người lớn.', 'Do not look into the shiny dish or reach near the hot spot; stay back in the shade and tell an adult.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'p8-solar-cooker',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: sao cái chảo bóng loáng ở Đà Nẵng nấu sôi được ấm nước chỉ bằng nắng?',
      'Extension: how a shiny curved dish in Da Nang boils water using sunlight alone.'),
    terms: [
      q('bức xạ nhiệt', 'thermal radiation'),
      q('dẫn nhiệt', 'conduction'),
      q('đối lưu', 'convection'),
      q('năng lượng nhiệt', 'thermal energy'),
      q('nhiệt độ', 'temperature'),
      q('phản xạ', 'reflection'),
      q('hấp thụ', 'absorption')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Green Impact', verified: '2027-01-01',
        title: q('Xưởng làm bếp năng lượng mặt trời ở Đà Nẵng', 'A solar cooker workshop in Da Nang (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=585SyUvI_9A'
      },
      {
        kind: 'video', lang: 'en', source: 'National Geographic', verified: '2027-01-01',
        title: q('Nấu ăn bằng nắng (tiếng Anh)', 'Solar cooking'),
        url: 'https://www.youtube.com/watch?v=Ofn7jqPDTeY'
      }
    ],
    steps: {
      hook: {
        scenario: q('Về Đà Nẵng, giữa sân nhà cô Ba có cái chảo bóng loáng như ăng ten, ở giữa gác một ấm nước. Không củi, không gas, không dây điện; chừng 20 phút sau ấm nước sôi.',
          'In Da Nang, Aunt Ba has a shiny antenna-like dish in her yard holding a kettle. No wood, gas, or wires—in about 20 minutes the water boils.'),
        prompt: q('Theo con, nhờ đâu mà cái chảo bóng loáng nấu sôi được ấm nước?',
          'How do you think the shiny dish manages to boil the kettle?'),
        figure: figHook(),
        options: [
          { text: q('Trong chân chảo có giấu cục pin lớn tự phát điện làm nóng ấm nước.', 'A hidden battery inside the stand powers a heater.') },
          { text: q('Mặt chảo rộng cong dội gần hết nắng dồn về đáy ấm.', 'The wide curved dish focuses sun onto the pot.') },
          { text: q('Không khí ngoài sân trưa quá nóng nên tự làm ấm nước sôi sùng sục.', 'Hot yard air alone makes the kettle boil rapidly.') }
        ],
        answer: 1,
        reveal: q('Nắng truyền năng lượng bằng bức xạ nhiệt. Cái chảo rộng và bóng loáng dội gần hết nắng dồn về một chỗ nhỏ đúng đáy ấm, làm nước nóng lên rồi sôi.',
          'Sunlight delivers energy by thermal radiation. The wide shiny dish reflects nearly all incoming rays onto the kettle base, heating the water to a boil.')
      },
      explore: {
        intro: q('Vào phòng thử với các ca giả sử để đoán ấm nước sôi nhanh hay chậm và gọi đúng tên cách truyền nhiệt.',
          'Enter the lab with made-up cases to predict boiling speed and identify how heat moves.'),
        widget: 'p8-solar-cooker/lab',
        tasks: [
          {
            id: 'p8qt-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Ấm nước sôi chậm hơn hay nhanh hơn?”.',
              'Get 4 cases right on the first try in "Does water boil slower or faster?".')
          },
          {
            id: 'p8qt-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Nhiệt đang truyền cách nào?”.',
              'Get 4 cases right on the first try in "How is heat moving?".')
          },
          {
            id: 'p8qt-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: bếp nắng dùng đủ ba cách truyền nhiệt nào?',
              'Tell an adult in one sentence: which three heat-transfer ways work in a solar cooker?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chảo cong gom nắng về một chỗ nhỏ', 'How the curved dish gathers sunlight'),
            items: [
              {
                svg: figChain('sun'),
                alt: q('Nắng truyền năng lượng thẳng bằng bức xạ nhiệt.', 'Sunlight carries energy straight by thermal radiation.'),
                text: q('Mặt trời truyền năng lượng tới sân bằng bức xạ nhiệt đi thẳng.',
                  'The sun sends energy to the yard by straight thermal radiation.')
              },
              {
                svg: figChain('rays'),
                alt: q('Chảo rộng bóng dội gần hết nắng về đúng đáy nồi.', 'Wide shiny dish reflects almost all rays to the pot base.'),
                text: q('Mặt chảo rộng, bóng dội gần hết nắng dồn về đúng đáy nồi.',
                  'The wide shiny dish reflects nearly all sunlight onto the pot base.')
              },
              {
                svg: card(D.hotSpot(200, 74, 14) + t(200, 148, 'Năng lượng dồn lại', 'Energy concentrated', { size: 22, weight: 700, fill: RED }), 186),
                alt: q('Năng lượng cả mặt chảo dồn vào một vùng nhỏ nên rất nóng.', 'Energy from the whole dish concentrates into a small hot spot.'),
                text: q('Năng lượng cả mặt chảo dồn vô đáy nồi nên đáy nóng rất mau.',
                  'Energy from the whole dish concentrates on the base so it heats fast.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Từ đáy nồi nóng tới cả nồi nước sôi', 'From hot pot base to boiling water'),
            items: [
              {
                svg: figChain('pot'),
                alt: q('Đáy nồi hấp thụ nắng rồi dẫn nhiệt qua kim loại vô nước.', 'Pot base absorbs sunlight and conducts heat into water.'),
                text: q('Đáy nồi hấp thụ nắng nóng lên, dẫn nhiệt qua kim loại vô nước.',
                  'The pot base absorbs sunlight and conducts heat through metal into water.')
              },
              {
                svg: figChain('pot'),
                alt: q('Nước nóng nổi lên, nước nguội chìm xuống tạo đối lưu.', 'Hot water rises and cool water sinks by convection.'),
                text: q('Nước nóng nổi lên, nước nguội chìm xuống làm cả nồi nóng đều.',
                  'Hot water rises while cool water sinks, warming the whole pot evenly.')
              },
              {
                svg: card(D.pot(200, 82, 74, 48, 0.72) + t(200, 152, 'Cả ba cách truyền nhiệt', 'All three ways work', { size: 22, weight: 700, fill: BLUE }), 188),
                alt: q('Bức xạ, dẫn nhiệt và đối lưu cùng góp sức nấu sôi nước.', 'Radiation, conduction, and convection all work together.'),
                text: q('Bức xạ gom nắng, dẫn nhiệt qua nồi, đối lưu làm sôi nước.',
                  'Radiation focuses sun, conduction crosses metal, convection boils water.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Ở Đà Nẵng, chỗ nắng tụ nóng tới chừng 400 °C; chảo rộng 1,4 m nấu sôi 5 lít nước trong chừng 40 phút.',
              'In Da Nang the hot spot reaches ~400 °C; a 1.4 m dish boils 5 L of water in ~40 min.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.cloud(104, 68) + D.dish(278, 86, 94), 140), alt: q('Trời oi nhưng nhiều mây thì bếp không có nắng thẳng.', 'Humid cloudy sky gives no direct sun for the dish.') },
            text: q('Hiểu nhầm: chỉ cần trời nóng là bếp nấu được. Sự thật: bếp cần nắng chiếu thẳng; trời oi mà nhiều mây thì nước không sôi.',
              'Myth: hot weather alone cooks. Fact: the dish needs direct sunlight; cloudy humid air will not boil it.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.dish(200, 82, 130) + D.hotSpot(200, 62, 8), 140), alt: q('Chỗ nắng tụ nóng nhất, còn mặt chảo chỉ ấm.', 'The focused spot is hottest while the dish itself stays mild.') },
            text: q('Hiểu nhầm: chỗ nào trên mặt chảo cũng nóng như nhau. Sự thật: nóng nhất là chỗ nắng dồn về, còn mặt chảo chỉ ấm.',
              'Myth: the whole dish is equally hot. Fact: only the focused spot gets searing hot; the dish itself stays mild.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không nhìn vô chảo, không thò tay vô chỗ nắng tụ. Bị bỏng: xả nước mát 20 phút, kêu người lớn. Bỏng rộng: gọi 115 hoặc 113.',
              'Never look into the dish or reach into the hot spot. Burns: cool running water for 20 min, tell an adult. Large burn: call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về gom nắng, tính thời gian đun sôi nước và đọc bảng 4 chỗ đặt bếp.',
          'Practise 6 tasks on focusing sunlight, computing boiling time, and reading a 4-spot table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử và thí nghiệm phễu hứng nước an toàn ngay trong thau.',
          'Apply ideas to three made-up cases and a safe funnel-and-water tabletop model.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà (KHÔNG gom nắng, KHÔNG dùng gương, KHÔNG dùng lửa): đặt hai li giống nhau trong thau; li A gắn một cái phễu rộng, li B để trống; cầm ca có vòi tưới nước đều trên cả hai li trong 20 giây; đo mực nước mỗi li bằng thước; làm 3 lần, kẻ bảng; viết 2 câu: li nào đầy mau hơn, và cái phễu giống bộ phận nào của bếp nắng.',
          'Home task (NO focusing sun, NO mirrors, NO fire): place two equal cups in a basin; put a wide funnel on cup A and leave cup B bare; pour water evenly over both with a watering can for 20 seconds; measure each water level with a ruler; repeat 3 times in a table; write 2 sentences on which fills faster and which solar-cooker part the funnel models.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('dish'),
            alt: q('Chảo cong bóng loáng gom nắng.', 'Shiny curved dish gathering sunlight.'),
            text: q('Chảo rộng bóng dội gần hết nắng vô đúng đáy nồi.',
              'The wide shiny dish reflects nearly all sun onto the pot.')
          },
          {
            svg: kpSvg('pot'),
            alt: q('Nồi nước đặt trên chỗ nắng tụ.', 'Pot of water heated at the focused spot.'),
            text: q('Đáy nồi dẫn nhiệt vô nước, đối lưu làm nước sôi đều.',
              'Metal conducts heat in and convection warms all water.')
          },
          {
            svg: kpSvg('sun'),
            alt: q('Mặt trời chiếu nắng thẳng.', 'Direct sunlight from the sun.'),
            text: q('Bếp cần nắng chiếu thẳng và tránh gió mạnh để nấu mau.',
              'Direct sun and light wind help the cooker boil fast.')
          }
        ],
        links: [
          {
            lesson: 'p8-heat-transfer',
            note: q('Ôn lại bức xạ nhiệt, dẫn nhiệt, đối lưu và bề mặt hấp thụ.',
              'Review radiation, conduction, convection, and absorbing surfaces.')
          },
          {
            lesson: 'p8-thermal-energy',
            note: q('Ôn lại năng lượng nhiệt, nội năng và đơn vị jun (J).',
              'Review thermal energy, internal energy, and joules (J).')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8qt-r1',
            front: q('Vì sao ấm nước đặt giữa chảo bóng sôi nhanh hơn để giữa sân?',
              'Why does a kettle on a shiny dish boil faster than on an open yard?'),
            back: q('Chảo rộng bóng dội gần hết nắng từ cả mặt chảo dồn về đúng đáy ấm.',
              'The wide shiny dish reflects nearly all sunlight from its area onto the kettle base.')
          },
          {
            id: 'p8qt-r2',
            front: q('Ba cách truyền nhiệt hoạt động trong bếp nắng là gì?',
              'Which three ways of heat transfer work in a solar cooker?'),
            back: q('Bức xạ nhiệt từ nắng, dẫn nhiệt qua đáy nồi, đối lưu trong nước.',
              'Thermal radiation from sun, conduction through the base, convection in water.')
          },
          {
            id: 'p8qt-r3',
            front: q('Chỗ nắng tụ của bếp ở Đà Nẵng nóng tới khoảng bao nhiêu độ?',
              'About how hot can the focused spot get on the Da Nang cooker?'),
            back: q('Tới chừng 400 °C; chảo rộng 1,4 m nấu sôi 5 lít nước trong chừng 40 phút.',
              'Up to ~400 °C; a 1.4 m dish boils 5 L of water in ~40 min.')
          },
          {
            id: 'p8qt-r4',
            front: q('Trời rất oi nóng nhưng mây dày che nắng thì bếp có nấu sôi không?',
              'If the air is hot and humid under thick clouds, will the cooker boil water?'),
            back: q('Không: bếp cần nắng chiếu thẳng để dội và gom bức xạ nhiệt.',
              'No: it needs direct sunlight to reflect and concentrate thermal radiation.')
          },
          {
            id: 'p8qt-r5',
            front: q('Quy tắc an toàn quanh bếp nắng là gì?',
              'What is the safety rule around a solar cooker?'),
            back: q('Không nhìn vô chảo, không thò tay vô chỗ nắng tụ. Bị bỏng: xả nước mát 20 phút, kêu người lớn. Bỏng rộng: gọi 115 hoặc 113.',
              'Never look into the dish or reach into the hot spot. Burns: cool running water for 20 min, tell an adult. Large burn: call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
