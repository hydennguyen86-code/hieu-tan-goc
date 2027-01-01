/* Lesson b8-mud-butterfly (version 1): Bướm Cúc Phương: sao cả đàn bỏ hoa, đậu kín mặt đất ẩm?
 * Khoa học tự nhiên 8 — Mở rộng (Sinh vật và môi trường).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Báo Tiền Phong, Đi Cúc Phương mùa bướm và đom đóm (tienphong.vn/di-cuc-phuong-mua-buom-va-dom-dom-post1532086.tpo) [trích]:
 *   cán bộ vườn nói bướm cần khoáng chất, tụ ở vũng bùn giàu khoáng và muối; hơn 400 loài bướm ở Cúc Phương.
 * - Inoue và cộng sự 2012 (pmc.ncbi.nlm.nih.gov/articles/PMC3505521/) [trích]:
 *   212 con bướm phượng đực tới hút ở khay cát thí nghiệm, chọn dung dịch sodium loãng.
 * - Smedley và Eisner 1995, Science (science.org/doi/10.1126/science.270.5243.1816) [đọc tóm tắt]:
 *   một loài ngài đực hút nước vũng hàng giờ, thải nước ra liên tục và giữ lại sodium.
 * - Smedley và Eisner 1996, PNAS (pnas.org/doi/10.1073/pnas.93.2.809) [đọc tóm tắt]:
 *   con đực chuyển sodium cho con cái, trứng có thêm sodium; lá cây sâu ăn rất ít sodium.
 * - An toàn: QĐ 1166/QĐ-TTg (114, 113).
 * - Số liệu trong các câu hỏi và bảng chọn bãi cát là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|m²|kg|g|%|°C|giờ|phút|ngày|con|loài|câu|khay|ô|khách)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|m²|kg|g|%|°C|hours?|hr|minutes?|min|days?|species|cases?|trays?|plots?|visitors?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['b8-mud-butterfly/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', RED = '#dc2626', GREEN = '#15803d', MINERAL = '#ea580c';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.flower(88, 86, 1.3) + D.butterfly(138, 60, 0.72) +
      t(102, 168, 'Bụi hoa', 'Flowers', { size: 22, weight: 700, fill: INK }) +
      D.path('M200,18 V204', '#cbd5e1', 2) +
      D.soilStrip(228, 108, 144, 28, true) +
      D.butterfly(258, 76, 0.72, { sip: true }) + D.butterfly(300, 62, 0.72, { sip: true }) + D.butterfly(342, 78, 0.72, { sip: true }) +
      t(300, 168, 'Đất ẩm?', 'Damp soil?', { size: 22, weight: 700, fill: RED });
    return {
      svg: card(b, 214),
      alt: q('Bụi hoa bên trái ít bướm, dải đất ẩm bên phải đông bướm đậu.',
        'A flower patch on the left has one butterfly while damp ground on the right is crowded.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'nectar') {
      b = D.flower(88, 86, 1.2) +
        arr(142, 86, 184, 86, SLATE) +
        D.rect(196, 48, 190, 74, '#eff6ff', null, 0, 10) +
        t(291, 78, 'Nhiều đường', 'High sugar', { size: 22, weight: 700, fill: BLUE }) +
        t(88, 160, 'Mật hoa', 'Nectar', { size: 22, weight: 700, fill: INK }) +
        t(291, 160, 'Ít muối', 'Low salt', { size: 22, weight: 700, fill: MINERAL });
      return card(b, 198);
    }
    if (kind === 'sip') {
      b = D.sun(92, 46, 12) +
        D.soilStrip(34, 110, 146, 30, true) +
        D.mineral(62, 122, 7) + D.mineral(96, 120, 7) + D.mineral(134, 124, 7) +
        D.butterfly(104, 80, 0.85, { sip: true }) +
        arr(202, 92, 246, 92, SURF) +
        D.butterfly(312, 92, 1.0) +
        D.mineral(348, 74, 8) +
        t(200, 166, 'Hút khoáng', 'Sip minerals', { size: 22, weight: 700, fill: BLUE });
      return card(b, 206);
    }
    b = D.butterfly(80, 82, 0.9) +
      t(80, 148, 'Đực', 'Male', { size: 22, weight: 700, fill: BLUE }) +
      arr(122, 82, 178, 82, MINERAL) +
      D.butterfly(224, 82, 0.9) +
      t(224, 148, 'Cái', 'Female', { size: 22, weight: 700, fill: INK }) +
      D.dot(334, 82, 10, '#fef08a', '#ca8a04', 2) +
      t(334, 148, 'Trứng', 'Eggs', { size: 22, weight: 700, fill: GREEN });
    return card(b, 192);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(16, 62, 368, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, 'Cúc Phương: >400 loài', 'Cuc Phuong: >400 species', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(16, 132, 368, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, 'Nhật: 212 bướm đực', 'Japan: 212 males', { size: 22, weight: 700, fill: MINERAL });
    return {
      svg: card(b, 208),
      alt: q('Hai con số thật: Cúc Phương có hơn 400 loài bướm; nghiên cứu ở Nhật ghi nhận cả 212 con tới hút đều là con đực.',
        'Two real numbers: Cuc Phuong has over 400 butterfly species; a Japanese study counted 212 visiting males.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.soilStrip(22, 102, 148, 28, true) + D.drop(96, 66, 9) +
        t(96, 162, 'Đất X', 'Patch X', { size: 22, weight: 700, fill: INK }) +
        t(200, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.soilStrip(230, 102, 148, 28, true) +
        t(304, 162, 'Đất Y', 'Patch Y', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 204), alt: q('Hai khoảnh đất cát ẩm cạnh nhau: khoảnh X và khoảnh Y.', 'Two damp sand patches side by side: Patch X and Patch Y.') };
    }
    if (kind === 'c2') {
      b = D.rect(24, 34, 148, 92, '#f1f5f9', null, 0, 10) +
        t(98, 72, '20 khay', '20 trays', { size: 22, weight: 800, fill: INK }) +
        arr(184, 80, 224, 80, SLATE) +
        D.rect(236, 34, 140, 92, '#eff6ff', null, 0, 10) +
        t(306, 72, 'Thử sao?', 'Which?', { size: 22, weight: 700, fill: BLUE }) +
        t(200, 158, 'Cách nào chắc ?', 'Most reliable ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Thí nghiệm 20 khay cát để kiểm xem bướm tới vì muối hay vì nước.', 'A 20-tray test to check whether butterflies come for salt or only water.') };
    }
    if (kind === 'p1') {
      b = D.leaf(72, 76, 1.3) +
        arr(118, 76, 162, 76, SLATE) +
        D.rect(172, 38, 146, 74, '#eff6ff', null, 0, 10) + t(245, 66, 'Còn thiếu', 'Missing', { size: 22, weight: 700, fill: BLUE }) +
        t(352, 86, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 140, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 184), alt: q('Chiếc lá là món ăn hằng ngày; mũi tên chỉ sang ô còn thiếu có dấu hỏi.', 'A leaf stands for daily food; an arrow points to a missing item with a question mark.') };
    }
    if (kind === 'p2') {
      b = D.butterfly(114, 86, 1.0, { sip: true }) +
        D.drop(156, 62, 9) +
        t(286, 66, 'Chỉ khát?', 'Just thirsty?', { size: 22, weight: 700, fill: INK }) +
        t(286, 144, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Bạn Khoa cho rằng bướm đậu hút vì khát nước.', 'Khoa thinks butterflies sip only because they are thirsty.') };
    }
    if (kind === 'p3') {
      b = D.drop(72, 42, 8) + D.drop(112, 54, 8) + D.drop(152, 42, 8) +
        D.soilStrip(34, 102, 152, 28, true) +
        t(296, 72, 'Mưa to', 'Heavy rain', { size: 22, weight: 700, fill: SURF }) +
        t(296, 144, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Mưa rất to tràn qua bãi cát ẩm suốt ba ngày.', 'Heavy rain washes over the damp sand patch for three days.') };
    }
    if (kind === 'p4') {
      b = D.rect(18, 18, 170, 140, '#f1f5f9', null, 0, 10) +
        t(103, 52, 'Bãi 24 m²', '24 m² patch', { size: 22, weight: 800, fill: INK }) +
        t(103, 108, '4 ô: 1 m²', '4 plots: 1 m²', { size: 22, weight: 700, fill: BLUE }) +
        arr(194, 88, 224, 88, SLATE) +
        D.rect(230, 18, 152, 140, '#eff6ff', null, 0, 10) +
        t(306, 52, 'Cả bãi?', 'Total?', { size: 22, weight: 700, fill: BLUE }) +
        t(306, 108, '? con', '? count', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('Bãi đất ẩm rộng 24 m² với 4 ô mẫu 1 m² để ước lượng số bướm.', 'A 24 m² damp patch with 4 sample plots of 1 m² to estimate total butterflies.') };
    }
    if (kind === 'p5') {
      b = [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 34, 62, 62, '#f1f5f9', null, 0, 10) +
          t(x + 31, 74, String(n), String(n), { size: 24, weight: 800, fill: INK });
      }).join('');
      return { svg: card(b, 128), alt: q('Năm ô trống đánh số 1 đến 5 để xếp thứ tự các chặng.', 'Five empty numbered boxes 1 to 5 for ordering the steps.') };
    }
    if (kind === 'p6') {
      var rows = [
        ['A', '8', '42'],
        ['B', '2', '3'],
        ['C', '6', '7'],
        ['D', '4', '25']
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(54, 34, 'Bãi?', 'Site?', { size: 22, weight: 800, fill: INK }) +
        t(166, 34, 'Nắng (h)', 'Sun (h)', { size: 22, weight: 800, fill: INK }) +
        t(304, 34, 'Khách/giờ', 'Guests/h', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<g class="site-row">' +
          D.rect(12, y, 376, 58, i % 2 ? '#f8fafc' : '#ffffff', null, 0, 4) +
          t(52, y + 36, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          '<text x="166" y="' + (y + 36) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[1] + '</text>' +
          '<text x="304" y="' + (y + 36) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[2] + '</text>' +
          '</g>';
      });
      return { svg: card(b, 330), alt: q('Bảng 4 bãi cát A, B, C, D với số giờ nắng và số khách mỗi giờ.', 'Table of 4 sites A, B, C, D with sun hours and visitors per hour.') };
    }
    if (kind === 'a1') {
      b = D.soilStrip(34, 104, 152, 28, true) + D.sun(110, 50, 12) +
        t(294, 66, 'Bãi số 9', 'Site 9', { size: 22, weight: 700, fill: INK }) +
        t(294, 144, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Bãi số 9 vẫn ẩm và có nắng nhưng vắng hẳn bướm.', 'Site 9 stays damp and sunny yet has far fewer butterflies.') };
    }
    if (kind === 'a2') {
      b = D.soilStrip(26, 78, 128, 30, false) +
        t(90, 142, 'Cát', 'Sand', { size: 22, weight: 700, fill: INK }) +
        t(200, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.soilStrip(246, 78, 128, 30, true) +
        t(310, 142, 'Đất thịt', 'Loam', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 180), alt: q('So sánh khay cát và khay đất thịt.', 'Comparing sand trays and loam trays.') };
    }
    /* a3 */
    b = D.butterfly(86, 86, 0.72, { sip: true }) + D.butterfly(138, 96, 0.72, { sip: true }) +
      D.soilStrip(36, 118, 144, 24, true) +
      t(294, 66, 'Định chạy?', 'Run in?', { size: 22, weight: 700, fill: INK }) +
      t(294, 144, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 186), alt: q('Đàn bướm đang hút khoáng trên đất ẩm; em họ định chạy vào.', 'Butterflies sipping on damp ground; a younger cousin wants to run in.') };
  }

  function figSummary() {
    var b = D.soilStrip(26, 88, 96, 26, true) + D.mineral(68, 98, 6) +
      t(74, 148, 'Đất ẩm', 'Damp soil', { size: 22, weight: 700, fill: INK }) +
      arr(132, 98, 158, 98, SURF) +
      D.butterfly(200, 88, 0.85, { sip: true }) +
      t(200, 148, 'Hút', 'Sip', { size: 22, weight: 700, fill: BLUE }) +
      arr(248, 98, 274, 98, GREEN) +
      D.dot(326, 92, 11, '#fef08a', '#ca8a04', 2) +
      t(326, 148, 'Trứng', 'Eggs', { size: 22, weight: 700, fill: GREEN });
    return {
      svg: card(b, 188),
      alt: q('Tóm tắt: đất ẩm có khoáng, bướm hút bằng vòi, chuyển sodium cho trứng.',
        'Summary: damp soil holds minerals, butterflies sip them, passing sodium to eggs.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'salt' ? D.mineral(34, 28, 12) + D.mineral(56, 28, 12)
      : kind === 'drop' ? D.drop(34, 34, 10) + D.drop(62, 34, 10)
      : D.butterfly(48, 34, 0.85);
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'b8ss-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử hai khoảnh cát ẩm, nắng như nhau: X chỉ có nước mưa, Y đổ nước rửa nồi kho cá hôm qua. Sáng nay Y kín bướm, X hai con. Vì sao?',
      'Suppose two damp sand patches get equal sun. Patch X has only rainwater; Patch Y held fish-pot rinse water yesterday. Y is crowded, X has two butterflies. Why?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Khoảnh Y có dầu mỡ bóng loáng trên mặt cát nên bướm thích soi bóng.',
          'Patch Y has shiny oil on the sand so butterflies like seeing reflections.'),
        correct: false,
        feedback: q('Bướm xuống đất để hút thứ cơ thể cần chứ có phải để soi bóng đâu?',
          'Butterflies land to sip what their bodies need, not to admire reflections—what did Y gain?')
      },
      {
        text: q('Khoảnh Y đông người đứng hơn hôm qua nên mặt đất còn ấm suốt đêm.',
          'More people stood at Patch Y yesterday, keeping the sand warm all night.'),
        correct: false,
        feedback: q('Qua một đêm tới sáng thì hơi ấm từ người đứng còn giữ được không?',
          'Could warmth from people standing yesterday still stay on sand the next morning?')
      },
      {
        text: q('Nước ở Y có nhiều muối khoáng hơn nên bướm lấy được nhiều sodium.',
          'Water at Y has more minerals, giving butterflies more sodium.'),
        correct: true,
        feedback: q('Nước rửa nồi kho cá để lại muối khoáng giúp bướm bù sodium mà mật hoa thiếu.',
          'Salt left from rinsing the pot gave Patch Y minerals that nectar lacks.')
      },
      {
        text: q('Khoảnh X mới có nước mưa nên mặt cát lạnh khiến bướm sợ ướt cánh.',
          'Patch X has fresh rainwater that feels too cold and wets butterfly wings.'),
        correct: false,
        feedback: q('Hai khoảnh đều ẩm như nhau; vậy sự khác biệt thật nằm ở thứ gì hoà trong nước?',
          'Both patches are equally damp—what differs inside the water itself?')
      }
    ],
    explain: q('Cả hai khoảnh đều ẩm và đủ nắng, nhưng khoảnh Y giàu muối khoáng hơn nên thu hút bướm tới hút sodium.',
      'Both patches match in moisture and sun, yet Patch Y holds more dissolved salt to supply sodium.')
  };

  var Q_C2 = {
    id: 'b8ss-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử nhóm nghiên cứu muốn biết bướm tới vì muối khoáng hay chỉ vì nước. Cách làm nào chắc chắn nhất?',
      'Suppose researchers want to know whether butterflies come for salt or only water. Which setup is most reliable?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('20 khay cát xen kẽ cùng bãi: 10 nước muối loãng, 10 nước sạch, đếm 2 giờ.',
          '20 trays alternated on one patch: 10 dilute salt, 10 clean water, count 2 hr.'),
        correct: true,
        feedback: q('Đặt xen kẽ cùng điều kiện nắng ẩm, chỉ đổi có muối hay không giúp so rất công bằng.',
          'Alternating trays in equal sun and moisture isolates salt cleanly.')
      },
      {
        text: q('Tưới nước muối loãng vào cả 20 khay giống nhau rồi đếm số bướm đậu.',
          'Pour dilute salt water into all 20 matching trays and count visitors.'),
        correct: false,
        feedback: q('Không có khay nước sạch đối chiếu thì sao biết bướm tới vì muối hay chỉ vì nước?',
          'Without clean-water trays to compare, how do you separate salt from water?')
      },
      {
        text: q('10 khay nước muối để ngoài nắng và 10 khay nước sạch để trong bóng râm.',
          'Put 10 salt trays in sunlight and 10 clean-water trays in deep shade.'),
        correct: false,
        feedback: q('Khay nắng và khay râm khác nhau tới hai điều kiện; vậy có còn công bằng không?',
          'Sun versus shade changes a second factor—does that stay a fair test?')
      },
      {
        text: q('Đứng ngay cổng vườn hỏi khách đi ra xem chỗ nào có nhiều bướm nhất.',
          'Stand by the park gate asking leaving visitors where they saw most butterflies.'),
        correct: false,
        feedback: q('Hỏi cảm giác của khách có đo được muối với nước riêng ra không?',
          'Does asking visitors by memory separate salt from plain water?')
      }
    ],
    explain: q('Phép thử tin cậy chỉ đổi một yếu tố là muối khoáng và giữ nguyên nắng, lượng nước, cỡ khay rồi lặp nhiều mẫu.',
      'A reliable test varies only salt while keeping sun, water amount, and tray size equal across repeats.')
  };

  var Q_P1 = {
    id: 'b8ss-p1', type: 'mcq', kind: 'connect',
    prompt: q('Con vật tìm tới một chỗ để lấy thứ mà món ăn hằng ngày của nó thiếu. Chuyện nào cùng lí do đó?',
      'An animal visits a spot to get something its daily food lacks. Which example shares that reason?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Chim én bay về phương nam tránh rét khi trời chuyển sang mùa đông.',
          'Swallows fly south when winter weather turns cold.'),
        correct: false,
        feedback: q('Chim én đổi nơi ở để tránh lạnh chứ có đi kiếm chất khoáng thiếu trong lá đâu?',
          'Swallows move to avoid cold weather—is that seeking a missing nutrient?')
      },
      {
        text: q('Voi ăn lá cây, lâu lâu đi xa tới bãi đất mặn để ăn đất lấy khoáng.',
          'Elephants eat leaves and travel far to salt licks to eat mineral soil.'),
        correct: true,
        feedback: q('Cả voi lẫn bướm đều tìm đất giàu khoáng để bù sodium mà thức ăn từ cây còn thiếu.',
          'Both elephants and butterflies seek mineral soil to replace sodium lacking in plants.')
      },
      {
        text: q('Đàn dơi treo ngược mình trong hang tối suốt ban ngày để nghỉ ngơi.',
          'Bats hang upside down inside dark caves all day to rest.'),
        correct: false,
        feedback: q('Dơi vào hang ngủ ban ngày để trú ẩn an toàn hay để tìm muối khoáng?',
          'Are bats resting inside caves to hide and sleep, or to gather missing salt?')
      },
      {
        text: q('Con rắn bò ra tảng đá lớn phơi nắng vào sáng sớm cho ấm người.',
          'A snake crawls onto a sunlit rock in the morning to warm up.'),
        correct: false,
        feedback: q('Rắn phơi nắng để lấy nhiệt từ nhân tố vô sinh, không phải lấy chất khoáng.',
          'Basking warms the snake’s body rather than replacing a nutrient in its diet.')
      }
    ],
    explain: q('Nhân tố vô sinh như muối khoáng trong đất có thể bù đắp đúng chất mà thức ăn từ thực vật còn thiếu.',
      'Mineral-rich soil supplies key abiotic nutrients that plant-based diets often lack.')
  };

  var Q_P2 = {
    id: 'b8ss-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Khoa nói: “Bướm đậu kín đất ẩm là vì khát, uống no nước là bay đi ngay.” Khoa nhầm ở chỗ nào?',
      'Khoa says: "Butterflies crowd damp ground because they are thirsty; once full of water they leave." Where is Khoa wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Bướm xuống đất để đẻ trứng chứ không uống nước, vì trứng cần đất ẩm mới nở.', 'They come down to lay eggs, not to drink, because eggs need damp soil to hatch.'),
        correct: false,
        feedback: q('Sâu bướm ăn lá, vậy bướm mẹ đẻ trứng ở đâu thì hợp?', 'Caterpillars eat leaves, so where would a mother best lay her eggs?')
      },
      {
        text: q('Bướm xuống đất để hút mật từ hoa rụng, không phải để uống nước.', 'They sip nectar from fallen flowers down there, not water.'),
        correct: false,
        feedback: q('Bãi cát không có hoa rụng mà vẫn đông bướm, vậy chúng hút gì?', 'Sand with no fallen flowers still draws crowds, so what are they sipping?')
      },
      {
        text: q('Bướm đậu kín đất là để ngủ trưa dưới bóng cây cho mát cánh.',
          'Butterflies crowd the soil only to nap in shade and cool their wings.'),
        correct: false,
        feedback: q('Nếu chỉ ngủ thì sao chúng cứ thò vòi xuống cát hút mãi hàng giờ?',
          'If they were only napping, why keep their proboscis dipping into the sand?')
      },
      {
        text: q('Có loài hút hàng giờ, thải nước liên tục; thứ chúng giữ là muối khoáng.',
          'Some sip for hours, flushing water out continuously to keep minerals.'),
        correct: true,
        feedback: q('Thải nước ra mà vẫn hút tiếp cho thấy mục đích chính là lọc giữ lại muối khoáng.',
          'Flushing water out while sipping proves they are harvesting dissolved minerals.')
      }
    ],
    explain: q('Một số loài hút nước rất lâu và thải bớt nước ra ngoài để gom đủ lượng sodium cần thiết.',
      'Some species pump water through their bodies for hours just to retain enough sodium.')
  };

  var Q_P3 = {
    id: 'b8ss-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử mưa rất to 3 ngày liền, nước chảy tràn qua bãi cát rồi trời nắng lại. Mấy ngày đầu ở bãi dễ xảy ra chuyện gì?',
      'Suppose heavy rain floods the sand patch for 3 days, then sun returns. What likely happens at the patch during the first few days?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Muối khoáng bị nước cuốn bớt nên bãi vẫn ẩm nhưng ít bướm hơn trước.',
          'Water washes minerals away, so the patch stays damp yet draws fewer butterflies.'),
        correct: true,
        feedback: q('Mưa lớn rửa trôi muối khoáng trên cát khiến bãi giảm sức hút dù đất vẫn ướt.',
          'Heavy runoff flushes dissolved minerals away, lowering visits even on wet sand.')
      },
      {
        text: q('Mưa to mang thêm thật nhiều bướm tới tụ đặc gấp đôi ngay sáng đầu.',
          'Heavy rain brings twice as many butterflies immediately on the first morning.'),
        correct: false,
        feedback: q('Nước mưa chảy tràn làm mất hay thêm muối khoáng trên bề mặt cát?',
          'Does rushing rainwater add minerals to surface sand or wash them away?')
      },
      {
        text: q('Cát sau mưa tự sinh thêm muối mới nên số bướm giữ nguyên y như cũ.',
          'Sand makes brand-new salt after rain, keeping butterfly numbers unchanged.'),
        correct: false,
        feedback: q('Nước chảy tràn qua cát ba ngày thì muối tan trong nước đi đâu?', 'After three days of water running over the sand, where does the dissolved salt go?')
      },
      {
        text: q('Bướm đổi sang hút nước mưa sạch trên lá cây, cả tháng không xuống đất.', 'Butterflies switch to clean rainwater on leaves and skip the soil all month.'),
        correct: false,
        feedback: q('Nước mưa sạch trên lá có đủ sodium mà bướm cần không?',
          'Does clean rainwater on leaves supply the sodium butterflies need?')
      }
    ],
    explain: q('Nước mưa chảy xiết rửa trôi lớp muối khoáng hoà tan nên bãi cát cần thời gian mới giàu khoáng lại.',
      'Flooding washes soluble minerals out, so the patch needs time before minerals build up again.')
  };

  var Q_P4 = {
    id: 'b8ss-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử bãi đất ẩm rộng 24 m². Kiểm lâm đếm trên 4 ô (mỗi ô 1 m²) được 12, 18, 9 và 21 con bướm. Ước lượng cả bãi có bao nhiêu con?',
      'Suppose a damp patch covers 24 m². Rangers count 12, 18, 9, and 21 butterflies in 4 plots (1 m² each). Estimate the total on the whole patch.'),
    figure: figQ('p4'),
    answer: 360, tolerance: 0,
    unit: q('con', 'butterflies'),
    commonErrors: [
      {
        value: 60,
        feedback: q('Đó mới là số bướm đếm được trong các ô mẫu. Còn cả bãi thì tính tiếp sao?', 'That is only the count inside the sample plots. How do you get to the whole patch?')
      },
      {
        value: 15,
        feedback: q('Đó mới là số bướm trên 1 m². Cả bãi rộng bao nhiêu m²?', 'That is only the number on 1 m². How many m² is the whole patch?')
      },
      {
        value: 1440,
        feedback: q('Con đã nhân với diện tích cả bãi, nhưng số đếm đó là của mấy ô mẫu?', 'You multiplied by the whole area, but how many sample plots did that count come from?')
      }
    ],
    wrongFeedback: q('Con cộng 4 ô mẫu rồi chia 4 để tìm mật độ trên 1 m² trước, xong nhân với 24 thì ra bao nhiêu?',
      'Add the 4 plots and divide by 4 to find density per 1 m² first, then multiply by 24—what do you get?'),
    hint: q('Trung bình 4 ô mẫu là bao nhiêu con trên 1 m²?',
      'What is the average number of butterflies per 1 m² across the 4 plots?'),
    explain: q('Tổng 4 ô: 12 + 18 + 9 + 21 = 60 con; trung bình 60 : 4 = 15 con/m²; cả bãi 15 × 24 = 360 con.',
      'Sum of 4 plots: 12 + 18 + 9 + 21 = 60; mean 60 ÷ 4 = 15 per m²; total 15 × 24 = 360 butterflies.')
  };

  var Q_P5 = {
    id: 'b8ss-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng từ lúc muối khoáng trong đất tới khi trứng bướm có thêm sodium theo đúng trình tự.',
      'Order the 5 steps from minerals in the soil until butterfly eggs gain extra sodium.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Nước mưa hoà tan muối khoáng trong đất', 'Rainwater dissolves minerals inside the soil') },
      { id: 'o2', text: q('Nắng làm nước bay hơi bớt nên nước đậm hơn', 'Sun evaporates water, making the solution richer') },
      { id: 'o3', text: q('Bướm đực thò vòi hút nước có khoáng đó', 'Male butterflies sip that mineral-rich water') },
      { id: 'o4', text: q('Bướm cái nhận sodium khi giao phối', 'Female butterflies receive sodium when mating') },
      { id: 'o5', text: q('Trứng bướm được bổ sung thêm sodium', 'Butterfly eggs gain the extra sodium') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Nước mưa hoà tan khoáng → nắng làm bay hơi bớt → bướm đực hút → chuyển cho bướm cái → trứng có thêm sodium.',
      'Rain dissolves minerals → sun concentrates solution → males sip → passed to females → eggs receive sodium.')
  };

  var Q_P6 = {
    id: 'b8ss-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi 4 bãi (nắng 2 tới 8 giờ, 3 tới 42 khách mỗi giờ). Vườn cần bãi nắng ít nhất 5 giờ và nhiều nhất 10 khách mỗi giờ. Chọn bãi nào?',
      'Suppose a table lists 4 sites (sun 2 to 8 hr, 3 to 42 visitors per hr). The park needs at least 5 hr sun and at most 10 visitors per hr. Which fits?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Bãi A vì có số giờ nắng cao nhất trong bảng (8 giờ mỗi ngày).',
          'Site A because it has the highest sun hours in the table (8 hr daily).'),
        correct: false,
        feedback: q('Mỗi giờ bãi A có mấy khách? Đã trong mức nhiều nhất 10 khách chưa?', 'How many visitors per hour at site A? Is that within the limit of 10?')
      },
      {
        text: q('Bãi B vì ít khách đi ngang nhất nên rất yên tĩnh (3 khách mỗi giờ).',
          'Site B because it is quietest with only 3 visitors per hour.'),
        correct: false,
        feedback: q('Mỗi ngày bãi B nắng mấy giờ? Đã đủ mức ít nhất 5 giờ chưa?', 'How many sun hours does site B get? Does it reach at least 5?')
      },
      {
        text: q('Bãi C vì nắng 6 giờ và chỉ có 7 khách đi ngang mỗi giờ.',
          'Site C because it gets 6 sun hours and 7 visitors per hour.'),
        correct: true,
        feedback: q('Bãi C nắng 6 giờ là hơn mức 5 giờ, có 7 khách là dưới mức 10 khách.', 'Site C has 6 sun hours, above 5, and 7 visitors, below 10.')
      },
      {
        text: q('Bãi D vì nắng 4 giờ và 25 khách đều ở khoảng giữa của bảng.', 'Site D because 4 sun hours and 25 visitors are both mid-table.'),
        correct: false,
        feedback: q('So 4 giờ với 5 giờ, rồi 25 khách với 10 khách: bãi D đạt được mức nào?', 'Compare 4 hours with 5, then 25 visitors with 10: which limit does site D meet?')
      }
    ],
    explain: q('Chỉ bãi C đạt cả hai: nắng 6 giờ (cần ít nhất 5 giờ) và 7 khách mỗi giờ (nhiều nhất 10 khách).', 'Only site C meets both: 6 sun hours (at least 5) and 7 visitors per hour (at most 10).')
  };

  var Q_A1 = {
    id: 'b8ss-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử vườn có 11 bãi bướm; từ đầu tháng chỉ bãi số 9 vắng hẳn dù vẫn ẩm và nắng, sát bên có con đường mới mở. Nghi gì và kiểm thế nào?',
      'Suppose a park has 11 sites; only site 9 emptied this month despite staying damp and sunny beside a new road. What do you suspect and test?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi đất ẩm tự khô dần; lấy thêm nước tưới tràn bãi 9 vào buổi trưa.',
          'Suspect damp soil dried out; flood site 9 with extra water at midday.'),
        correct: false,
        feedback: q('Bãi số 9 có bị khô không? Con đọc lại đề xem?', 'Did site 9 dry out? What does the question say?')
      },
      {
        text: q('Nghi xe chạy làm bướm bay; chặn xe 2 ngày rồi mở 2 ngày, lặp 3 lần so bãi kế.',
          'Suspect traffic scares them; close 2 days, open 2 days, repeat 3 times vs next site.'),
        correct: true,
        feedback: q('Đóng rồi mở xen kẽ nhiều lượt và so bãi kế bên kiểm đúng tác động của xe chạy.',
          'Alternating open and closed days against a neighbor site isolates traffic cleanly.')
      },
      {
        text: q('Nghi bướm đổi sang mùa ngủ đông; ngồi chờ hết cả năm rồi mới đếm lại.',
          'Suspect butterflies went dormant; wait a full year before counting again.'),
        correct: false,
        feedback: q('Nếu ngủ đông theo mùa thì sao các bãi khác vẫn đông bướm bình thường?',
          'If it were seasonal dormancy, why would the other sites stay busy?')
      },
      {
        text: q('Nghi bướm chê màu cát cũ; rải lớp cát khác màu lên phủ kín bãi số 9 rồi đợi tuần sau đếm lại.', 'Suspect they dislike the sand color; spread different-colored sand over site 9 and recount next week.'),
        correct: false,
        feedback: q('Màu cát bãi số 9 có đổi gì từ đầu tháng không? Cái gì mới thay đổi?', 'Did the sand colour at site 9 change this month? What is actually new?')
      }
    ],
    explain: q('Khi chỉ một bãi đổi khác đúng lúc có thay đổi bên cạnh, phép thử đóng mở xen kẽ với bãi đối chứng giúp xác minh nguyên nhân.',
      'When one site drops right after a nearby change, alternating tests against a control site verify the cause.')
  };

  var Q_A2 = {
    id: 'b8ss-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử vườn muốn biết bướm thích đậu hút ở cát hay đất thịt hơn. Cách so nào công bằng nhất?',
      'Suppose the park wants to know if butterflies prefer sand or loam trays. Which comparison is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Đặt 1 khay cát ngoài nắng và 1 khay đất thịt dưới tán râm rồi đếm.',
          'Place 1 sand tray in sun and 1 loam tray in shade, then count.'),
        correct: false,
        feedback: q('Một khay ngoài nắng, một khay trong râm: bướm chọn vì nền đất hay vì nắng?', 'One tray in sun, one in shade: would they choose by soil or by sun?')
      },
      {
        text: q('Dùng khay cát to có nhiều nước muối và khay đất thịt nhỏ có ít nước.',
          'Use a large sand tray with extra salt water and a small loam tray with little water.'),
        correct: false,
        feedback: q('Cỡ khay lẫn lượng nước muối đều khác nhau thì sao so cát với đất thịt được?',
          'Different tray sizes and water amounts make the comparison unfair.')
      },
      {
        text: q('Hỏi nhanh 3 du khách xem họ thích nhìn bướm đậu trên cát hay đất thịt.',
          'Ask 3 visitors whether they prefer watching butterflies on sand or loam.'),
        correct: false,
        feedback: q('Ý thích của khách có cho biết bướm chọn nền đất nào không?', 'Does what visitors like tell you which soil butterflies choose?')
      },
      {
        text: q('10 khay cát và 10 khay đất thịt xen kẽ cùng bãi, cùng cỡ, nước và muối.',
          '10 sand and 10 loam trays alternated, same size, water, and salt, counted together.'),
        correct: true,
        feedback: q('Giữ nguyên cỡ khay, nước muối, vị trí xen kẽ và đếm cùng lúc rất công bằng.',
          'Matching size, water, salt, alternating placement, and simultaneous counts make it fair.')
      }
    ],
    explain: q('Chỉ đổi loại nền đất và lặp nhiều khay xen kẽ cùng điều kiện mới kết luận đáng tin cậy.',
      'Changing only soil type across many alternating matched trays gives trustworthy results.')
  };

  var Q_A3 = {
    id: 'b8ss-a3', type: 'open', kind: 'explain',
    prompt: q('Em họ định chạy ào vô đám bướm đang đậu trên đất ẩm cho chúng bay lên để quay phim. Con nói gì và rủ em làm gì?',
      'A younger cousin wants to run right into butterflies on damp ground so they scatter for a video. What do you say and suggest?'),
    figure: figQ('a3'),
    points: [
      q('Kêu em dừng lại ngay, không chạy vào giữa đám bướm đang đậu.',
        'Ask the cousin to stop right away and not run into the butterflies.'),
      q('Giải thích bướm đang hút khoáng; đuổi hoài thì mất bữa và dễ bị giẫm nát.',
        'Explain they are sipping minerals; chasing disrupts feeding and can crush them.'),
      q('Rủ em đứng yên ngoài rìa, kiên nhẫn chờ và quay phim từ xa.',
        'Suggest standing still at the edge, waiting quietly, and filming from afar.')
    ],
    model: q('Khoan chạy vô em ơi! Đàn bướm đang hút muối khoáng ở đất ẩm đó. Mình chạy ào vô đuổi hoài thì tụi nó mất bữa ăn, có khi còn bị giẫm nát cánh nữa. Hai đứa mình đứng yên ngoài rìa, chờ chút rồi quay từ xa vẫn đẹp lắm.',
      'Wait, do not run in! They are sipping minerals from the damp soil. Chasing them scares away their meal and can crush their wings. Let us stand still at the edge, wait patiently, and film from a distance.'),
    explain: q('Giữ khoảng cách yên tĩnh giúp bướm ăn đủ khoáng và an toàn trong môi trường sống của chúng.',
      'Staying still at the edge lets butterflies finish feeding safely in their habitat.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'b8-mud-butterfly',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: vì sao đàn bướm Cúc Phương đậu kín mặt đất ẩm thay vì hoa?',
      'Extension: why Cuc Phuong butterflies crowd damp ground instead of flowers.'),
    terms: [
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('muối khoáng', 'minerals'),
      q('sodium', 'sodium'),
      q('mật độ', 'density'),
      q('quần thể', 'population'),
      q('hoà tan', 'dissolve'),
      q('bay hơi', 'evaporate'),
      q('thụ phấn', 'pollinate')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'VTV4', verified: '2027-01-01',
        title: q('Mùa bướm ở vườn quốc gia Cúc Phương', 'Butterfly season at Cuc Phuong National Park (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=WsTNtUVU24s'
      },
      {
        kind: 'video', lang: 'en', source: 'Babyclever', verified: '2027-01-01',
        title: q('Vì sao bướm hút nước trong bùn? (tiếng Anh)', 'Why do butterflies drink from mud?'),
        url: 'https://www.youtube.com/watch?v=vxzxJmCldA8'
      }
    ],
    steps: {
      hook: {
        scenario: q('Đầu tháng năm ở vườn quốc gia Cúc Phương, cả mấy trăm con bướm trắng đậu kín khoảng đất ẩm bên đường, trong khi bụi hoa kế bên chỉ có vài con.',
          'In early May at Cuc Phuong National Park, hundreds of white butterflies crowd a damp patch of soil while flowers beside it have only a few.'),
        prompt: q('Theo con, vì sao cả đàn bướm lại bỏ hoa để đậu kín mặt đất ẩm?',
          'Why do you think the butterflies crowd onto damp ground instead of the flowers?'),
        figure: figHook(),
        options: [
          { text: q('Để cắn nuốt các hạt bùn mềm dưới đất thay cho mật hoa ngọt.', 'To chew and swallow soft mud grains instead of sweet nectar.') },
          { text: q('Để hút nước có muối khoáng mà mật hoa còn rất thiếu.', 'To sip mineral water with salts that nectar lacks.') },
          { text: q('Để nằm nghỉ cho mát, vì đất ẩm mát hơn bụi hoa ngoài nắng.', 'To rest and cool down, since damp soil is cooler than sunny flowers.') }
        ],
        answer: 1,
        reveal: q('Mật hoa nhiều đường giúp bướm có năng lượng bay nhưng rất ít muối khoáng, nhất là sodium. Bướm dùng vòi hút nước có khoáng nằm giữa các hạt đất ẩm để bổ sung cho cơ thể.',
          'Nectar is rich in sugar for flight energy but very low in minerals, especially sodium. Butterflies sip mineral-rich water between damp soil grains to make up the gap.')
      },
      explore: {
        intro: q('Vào phòng thử bên dưới với các ca giả sử để đoán lượng bướm ở khay cát và phân biệt các vai của bướm trong tự nhiên.',
          'Use the lab below with made-up cases to predict butterfly counts on a sand tray and match butterfly roles in nature.'),
        widget: 'b8-mud-butterfly/lab',
        tasks: [
          {
            id: 'b8ss-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Khay cát này đông bướm hơn hay vắng hơn?”.',
              'Get 4 cases right on the first try in "More or fewer butterflies?".')
          },
          {
            id: 'b8ss-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Bướm đang ở vai nào?”.',
              'Get 4 cases right on the first try in "Which role is it?".')
          },
          {
            id: 'b8ss-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: vì sao bướm hút mật hoa rồi vẫn phải đậu xuống đất ẩm?',
              'Tell an adult in one sentence: why do butterflies sip damp soil even after drinking nectar?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mật hoa nhiều đường nhưng thiếu sodium', 'Nectar has sugar but lacks sodium'),
            items: [
              {
                svg: figChain('nectar'),
                alt: q('Mật hoa nhiều đường nhưng rất ít muối khoáng.', 'Flower nectar holds plenty of sugar yet very little salt.'),
                text: q('Mật hoa giàu đường giúp bướm bay, nhưng rất ít muối khoáng, nhất là sodium.',
                  'Nectar fuels flight with sugar, yet holds very little sodium.')
              },
              {
                svg: figChain('sip'),
                alt: q('Bướm thò vòi hút nước có khoáng giữa các hạt đất ẩm.', 'Butterfly extends its proboscis to sip mineral water between damp grains.'),
                text: q('Nước mưa hoà tan khoáng trong đất; nắng làm bay hơi bớt nên nước đậm hơn.',
                  'Rain dissolves soil minerals; sun evaporates water, enriching what remains.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Từ con đực sang con cái và trứng', 'From males to females and eggs'),
            items: [
              {
                svg: figChain('pass'),
                alt: q('Bướm đực chuyển sodium sang bướm cái để trứng có thêm khoáng.', 'Male butterflies pass sodium to females so eggs gain extra minerals.'),
                text: q('Ở nhiều loài, đa số là bướm đực; khi giao phối chúng chuyển sodium cho con cái.',
                  'In many species, most visitors are males that pass sodium to females.')
              },
              {
                svg: figChain('sip'),
                alt: q('Độ ẩm, nắng và khoáng là các nhân tố vô sinh.', 'Moisture, sun, and minerals are abiotic factors.'),
                text: q('Độ ẩm, ánh nắng và muối khoáng là nhân tố vô sinh quyết định chỗ bướm tụ lại.', 'Moisture, sunlight, and minerals are abiotic factors that decide where they gather.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Cúc Phương có hơn 400 loài bướm. Nghiên cứu ở Nhật ghi cả 212 con bướm phượng tới hút đều là con đực.',
              'Cuc Phuong hosts over 400 species. A Japanese study recorded 212 visiting swallowtails, all male.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: bướm chỉ cần mật hoa là đủ. Sự thật: mật hoa nhiều đường mà rất ít sodium.',
              'Myth: nectar alone is enough. Fact: nectar gives sugar but very little sodium.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: bướm ăn bùn. Sự thật: bướm chỉ hút nước có muối khoáng nằm giữa các hạt đất.',
              'Myth: butterflies eat mud. Fact: they sip mineral-rich water between soil grains.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Coi bướm ở bờ suối, hồ phải có người lớn. Có người rớt nước: la to, ném phao, đừng nhảy xuống; gọi 114 hoặc 113.',
              'Watch butterflies near streams or ponds with an adult. If someone falls in: shout, throw a float, never jump; call 114 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về nhân tố vô sinh, ước lượng mật độ, sắp xếp trình tự và đọc bảng 4 bãi cát.',
          'Practise 6 tasks on abiotic factors, density estimates, ordering steps, and reading a 4-site table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử ở vườn quốc gia và thử nghiệm đĩa nước muối an toàn trên bàn ở nhà.',
          'Apply your ideas to three made-up park cases, then try a safe salt-water dish test on a table at home.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Thử nghiệm ở nhà (làm trên bàn, không ra suối, không nếm): pha 1 muỗng cà phê muối ăn trong nửa li nước; đổ vô 2 cái đĩa giống nhau, mỗi đĩa 2 muỗng canh. Đĩa A để bên cửa sổ có nắng, đĩa B đậy kín bằng một cái đĩa khác. Coi mỗi ngày trong 3 ngày, kẻ bảng ghi còn nhiều hay ít nước, có thấy hạt muối không; viết 2 câu: đĩa nào nước vơi mau hơn, và chuyện đó giống gì với bãi đất ẩm gặp nắng.',
          'Home test (on a table, no stream, do not taste): stir 1 teaspoon table salt into half a glass of water; pour 2 tablespoons into each of 2 matching plates. Place Plate A by a sunny window and cover Plate B tightly with another plate. Check daily for 3 days, record water level and salt crystals in a table, and write 2 sentences on which dries faster and how it mirrors damp ground in sunlight.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('salt'),
            alt: q('Chấm cam muối khoáng.', 'Orange mineral specks.'),
            text: q('Mật hoa nhiều đường nhưng thiếu muối khoáng sodium.',
              'Nectar gives sugar yet lacks sodium minerals.')
          },
          {
            svg: kpSvg('drop'),
            alt: q('Giọt nước xanh.', 'Blue water drops.'),
            text: q('Bướm hút nước có khoáng giữa các hạt đất ẩm.',
              'Butterflies sip mineral water between damp grains.')
          },
          {
            svg: kpSvg('fly'),
            alt: q('Bướm trắng viền xanh.', 'White butterfly with blue outline.'),
            text: q('Độ ẩm, nắng và khoáng quyết định chỗ bướm tụ lại.',
              'Moisture, sun, and minerals guide where butterflies gather.')
          }
        ],
        links: [
          {
            lesson: 'b8-ecological-factors',
            note: q('Ôn lại nhân tố vô sinh và nhân tố hữu sinh.',
              'Review abiotic and biotic ecological factors.')
          },
          {
            lesson: 'b8-populations-communities',
            note: q('Xem lại mật độ cá thể trong quần thể.',
              'Review population density calculations.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8ss-r1',
            front: q('Vì sao mật hoa chưa đủ cho cơ thể bướm?',
              'Why is flower nectar not enough for butterflies?'),
            back: q('Mật hoa nhiều đường nhưng rất ít muối khoáng, nhất là sodium.',
              'Nectar has lots of sugar but very little mineral salt, especially sodium.')
          },
          {
            id: 'b8ss-r2',
            front: q('Bướm có ăn hạt bùn dưới đất không?',
              'Do butterflies eat solid mud grains?'),
            back: q('Không; chúng chỉ thò vòi hút nước có khoáng nằm giữa các hạt đất ẩm.',
              'No; they only sip mineral-rich water lying between damp soil grains.')
          },
          {
            id: 'b8ss-r3',
            front: q('Ánh nắng giúp nước khoáng ở bãi đất ẩm đổi thế nào?',
              'How does sunlight change mineral water on damp ground?'),
            back: q('Nắng làm nước bay hơi bớt nên phần nước còn lại đậm khoáng hơn.',
              'Sun evaporates some water so the remaining solution holds richer minerals.')
          },
          {
            id: 'b8ss-r4',
            front: q('Vì sao đa số con bướm đậu hút khoáng ở nhiều loài là con đực?',
              'Why are most visitors at damp ground males in many species?'),
            back: q('Con đực gom sodium rồi chuyển một phần cho con cái khi giao phối để trứng có thêm khoáng.',
              'Males gather sodium and pass part to females when mating so eggs get extra minerals.')
          },
          {
            id: 'b8ss-r5',
            front: q('Quy tắc an toàn khi coi bướm gần bờ suối, hồ là gì?',
              'What is the safety rule when watching butterflies near streams or ponds?'),
            back: q('Coi bướm ở bờ suối, hồ phải có người lớn. Có người rớt nước: la to, ném phao, đừng nhảy xuống; gọi 114 hoặc 113.',
              'Watch butterflies near streams or ponds with an adult. If someone falls in: shout, throw a float, never jump; call 114 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
