/* KHTN 8, Bài 8–9. The pH ruler shows the usual classroom range. */
/* Bản 10 (26/12/2026): mở bài mới, trò đoán trước, phần Vì sao tách từng ý. Nguồn, đọc ngày 26/12/2026:
 * - Khái niệm acid, base, kiềm, trung hoà, thang pH: SGK KHTN 8, tr. 35-43 (đối chiếu, không chép câu).
 * - Trà hoa đậu biếc đổi từ xanh sang tím khi thêm nước chanh: Wikipedia, Clitoria ternatea, https://en.wikipedia.org/wiki/Clitoria_ternatea
 * - pH nước cam 3,3-4,2; cà phê đen 5; sữa 6,5-6,8; nước biển 7,5-8,4 (mặt biển khoảng 8,1); ammonia 11-11,5; nước tinh khiết 7 ở 25 °C: Wikipedia, PH, https://en.wikipedia.org/wiki/PH
 * - Quỳ tím đổi màu trong khoảng pH 4,5-8,3: Wikipedia, Litmus, https://en.wikipedia.org/wiki/Litmus
 * - Cola pH 2,37, nước cam đóng hộp 3,73-3,83: Reddy và cộng sự 2016, The pH of beverages in the United States, J Am Dent Assoc 147(4), bảng nước ngọt và nước quả, https://pmc.ncbi.nlm.nih.gov/articles/PMC4808596
 * - Phần lớn xà phòng bánh có pH 9-10: Tarun và cộng sự 2014, Indian J Dermatol, https://pmc.ncbi.nlm.nih.gov/articles/PMC4171909
 * - Thép mạ kẽm không dùng đựng đồ chua: American Galvanizers Association dẫn U.S. Food Code, https://galvanizeit.org/knowledgebase/article/hdg-in-contact-with-food
 * - KNO₃ điều chế từ KOH và HNO₃, dùng làm phân bón: Wikipedia, Potassium nitrate, https://en.wikipedia.org/wiki/Potassium_nitrate
 * - KOH làm xà phòng mềm, xà phòng lỏng: Wikipedia, Potassium hydroxide, https://en.wikipedia.org/wiki/Potassium_hydroxide
 * - Thuốc dạ dày trung hoà bớt acid: Wikipedia, Antacid, https://en.wikipedia.org/wiki/Antacid
 * Lời dặn khi hoá chất dính da, vào mắt: giữ nguyên chữ của bản 9, bản cũ không ghi nguồn. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var RED = '#b91c1c', BLUE = '#1d4ed8', PURPLE = '#6d28d9', INK = '#1e293b', GREEN = '#0f766e', WATER = '#eef2f7', GREY = '#334155';
  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, fill, size) {
    return T(x, y, vi, en, { fill: fill || INK, size: size || 23, weight: 800 });
  }
  function rect(x, y, w, h, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + fill + '"/>';
  }
  function beaker(cx, top, bottom, half, level, water) {
    return '<path d="M' + (cx - half) + ',' + level + 'H' + (cx + half) + 'V' + bottom + 'H' + (cx - half) + 'Z" fill="' + water + '"/>' +
      '<path d="M' + (cx - half - 6) + ',' + top + 'H' + (cx - half) + 'V' + bottom + 'H' + (cx + half) + 'V' + top + 'H' + (cx + half + 6) + '" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
  }
  function litmus(fill, vi, en, ions) {
    return card(
      beaker(90, 56, 134, 40, 98, WATER) +
      rect(83, 16, 14, 64, PURPLE) +
      KL.svg.arrow(146, 94, 244, 94, INK) +
      label(195, 48, ions, ions, fill, 24) +
      beaker(306, 56, 134, 40, 98, WATER) +
      rect(299, 58, 14, 40, PURPLE) +
      rect(299, 98, 14, 24, fill) +
      label(200, 166, vi, en, fill, 23), 214);
  }
  function ruler(summary) {
    var s = '';
    for (var i = 0; i <= 14; i++) {
      s += '<rect data-ph="' + i + '" x="' + (20 + i * 24) + '" y="68" width="24" height="28" fill="' +
        (i < 7 ? RED : i > 7 ? BLUE : PURPLE) + '"/>';
    }
    return card(label(200, 32, 'Thang pH (25 °C)', 'pH scale (25 °C)', GREEN, 23) + s +
      label(32, 126, '0', '0', INK, 23) + label(200, 126, '7', '7', INK, 23) + label(368, 126, '14', '14', INK, 23) +
      label(84, 174, 'Acid', 'Acidic', RED, 23) + label(200, 174, 'Trung tính', 'Neutral', PURPLE, 23) +
      label(318, 174, 'Base', 'Basic', BLUE, 23) +
      (summary ? rect(45, 226, 113, 56, '#fee2e2') + rect(244, 226, 113, 56, '#dbeafe') +
        label(101, 258, 'H⁺', 'H⁺', RED, 24) + label(300, 258, 'OH⁻', 'OH⁻', BLUE, 24) +
        KL.svg.arrow(145, 294, 181, 320, RED) + KL.svg.arrow(256, 294, 219, 320, BLUE) +
        label(200, 346, 'H₂O', 'H₂O', GREEN, 26) : ''), summary ? 396 : 224);
  }
  var figAcid = { svg: litmus(RED, 'Quỳ chuyển đỏ', 'Litmus turns red', 'H⁺'),
    alt: q('Mẩu quỳ tím ở trên cốc dung dịch acid; sau khi nhúng, phần chạm nước chuyển đỏ. Phía trên mũi tên là ion H⁺.',
      'A purple litmus strip above a beaker of acid solution; once dipped, its wet end turns red. The H⁺ ion is above the arrow.'),
    text: q('Acid tan trong nước tạo ra ion H⁺, ion hydrogen mang điện dương. Nhúng quỳ tím vào thì giấy hoá đỏ.', 'Acids give H⁺ ions in water: hydrogen ions with a positive charge. Dip purple litmus in and it turns red.') };
  var figBase = { svg: litmus(BLUE, 'Quỳ chuyển xanh', 'Litmus turns blue', 'OH⁻'),
    alt: q('Mẩu quỳ tím ở trên cốc dung dịch base; sau khi nhúng, phần chạm nước chuyển xanh. Phía trên mũi tên là ion OH⁻.',
      'A purple litmus strip above a beaker of basic solution; once dipped, its wet end turns blue. The OH⁻ ion is above the arrow.'),
    text: q('Base có nguyên tử kim loại gắn với nhóm OH. Khi tan trong nước, base tạo ra ion OH⁻, làm quỳ tím hoá xanh.', 'A base has a metal atom joined to an OH group. When it dissolves, it gives OH⁻ ions, which turn purple litmus blue.') };
  var figScale = { svg: ruler(), alt: q('Thước pH từ 0 đến 14 ở 25 độ C. Bên trái 7 là acid, bên phải là base.',
    'A pH ruler from 0 to 14 at 25 °C. Values below 7 are acidic; values above 7 are basic.'),
    text: q('Thang pH cho biết tính acid, base. Dưới 7 là acid, trên 7 là base, bằng 7 là trung tính (ở 25 °C).',
      'The pH scale shows how acidic or basic a solution is. Below 7 is acidic, above 7 is basic; at 25 °C, pH 7 is neutral.') };
  var figNeutral = {
    svg: card(
      beaker(96, 36, 108, 36, 62, WATER) +
      label(96, 94, 'H⁺', 'H⁺', RED, 24) +
      label(200, 82, '+', '+', INK, 26) +
      beaker(304, 36, 108, 36, 62, WATER) +
      label(304, 94, 'OH⁻', 'OH⁻', BLUE, 24) +
      KL.svg.arrow(200, 114, 200, 152, GREEN) +
      label(200, 182, 'H₂O', 'H₂O', BLUE, 28), 232),
    alt: q('Hai cốc chứa ion H⁺ và OH⁻ gặp nhau tạo thành phân tử nước H₂O.', 'Two beakers with H⁺ and OH⁻ ions combining to form water H₂O.'),
    text: q('Acid gặp base thì H⁺ ghép với OH⁻ thành nước. Đó là phản ứng trung hoà. Thuốc dạ dày cũng dùng cách này.', 'When an acid meets a base, H⁺ and OH⁻ join to make water. This is neutralisation. Stomach medicines reduce acid this way.')
  };

  function same(x, y, text, fill, size) { return label(x, y, text, text, fill, size || 22); }
  function dots(list, cls, r, fill, stroke) {
    return list.map(function (p) { return '<circle class="' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }).join('');
  }
  function ion(x, y, text, plus, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 29) + '" fill="' + (plus ? '#fef3c7' : '#dbeafe') + '" stroke="' + (plus ? '#b45309' : BLUE) + '" stroke-width="2"/>' + same(x, y + 7, text, INK, 21);
  }
  /* Hook: blue flower tea, a lime being squeezed; the colour afterwards is only a "?" */
  var figHook = card(
    '<path d="M54,84 H166 L156,170 H64 Z" fill="#3b5bdb"/><path d="M48,44 L64,172 H156 L172,44" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M196,54 A34,34 0 0 1 264,54 Z" fill="#a3e635" stroke="#4d7c0f" stroke-width="3" stroke-linejoin="round"/>' +
    dots([[214, 74], [230, 92], [246, 72]], 'drop', 5, '#ecfccb', '#4d7c0f') +
    '<path d="M282,84 H384 L374,170 H292 Z" fill="#e2e8f0"/><path d="M276,44 L292,172 H374 L390,44" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>' +
    same(333, 138, '?', RED, 36) + KL.svg.arrow(190, 128, 262, 128, '#64748b', 4) +
    label(110, 204, 'Trà đậu biếc', 'Blue flower tea', BLUE) + label(320, 204, 'Thêm chanh', 'With lime', '#3f6212'), 238);
  var figMetal = { svg: card(
      beaker(110, 28, 160, 70, 66, WATER) +
      '<rect class="zinc" x="96" y="44" width="28" height="104" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
      dots([[76, 140], [84, 112], [70, 88], [138, 128], [146, 100], [136, 80]], 'bubble', 6, '#ffffff', '#0369a1') +
      label(290, 66, 'Khí hydrogen', 'Hydrogen gas', '#0369a1') + KL.svg.arrow(214, 96, 158, 96, '#0369a1', 4) +
      label(290, 130, 'Zinc (kẽm)', 'Zinc', GREY) + same(200, 206, 'Zn + 2HCl → ZnCl₂ + H₂', GREEN), 228),
    alt: q('Thanh zinc nhúng trong cốc acid, bọt khí hydrogen bám quanh. Phương trình Zn + 2HCl → ZnCl₂ + H₂.', 'A zinc strip in a beaker of acid with hydrogen bubbles around it. Equation Zn + 2HCl → ZnCl₂ + H₂.'),
    text: q('Acid ăn mòn kim loại như zinc (kẽm) và sinh khí hydrogen. Vì vậy không đựng đồ chua trong thùng tráng kẽm.', 'Acids react with metals such as zinc, giving hydrogen and eating the metal away. So sour food is not kept in zinc-coated buckets.') };
  var figAlkali = { svg: card(
      beaker(104, 20, 150, 82, 46, WATER) + ion(68, 86, 'K⁺', true) + ion(140, 86, 'OH⁻', false) +
      beaker(296, 20, 150, 82, 46, WATER) + '<path class="solid" d="M220,146 Q296,92 372,146 Z" fill="#b45309" stroke="#7c2d12" stroke-width="2"/>' +
      same(104, 184, 'KOH', INK) + same(296, 184, 'Fe(OH)₃', INK) +
      label(104, 216, 'Tan: kiềm', 'Soluble: alkali', BLUE) + label(296, 216, 'Không tan', 'Insoluble', '#7c2d12'), 250),
    alt: q('Cốc KOH có ion K⁺ và OH⁻ trong nước. Cốc Fe(OH)₃ có chất rắn nâu nằm dưới đáy.', 'The KOH beaker has K⁺ and OH⁻ ions in the water. The Fe(OH)₃ beaker has a brown solid at the bottom.'),
    text: q('Base tan gọi là kiềm, như KOH dùng làm xà phòng lỏng. Nhiều base không tan, như Fe(OH)₃, nên không cho OH⁻.', 'Soluble bases are called alkalis, like the KOH used for liquid soap. Many bases, like Fe(OH)₃, do not dissolve and add no OH⁻.') };
  var figSalt = { svg: card(
      ion(54, 60, 'K⁺', true) + ion(134, 60, 'NO₃⁻', false, 36) + KL.svg.arrow(184, 60, 240, 60, GREEN, 4) +
      '<path class="solid" d="M256,92 Q316,2 376,92 Z" fill="#ffffff" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>' +
      same(316, 124, 'KNO₃', INK) + label(96, 124, 'Ion còn lại', 'Ions left', GREY) +
      same(200, 178, 'KOH + HNO₃ → KNO₃ + H₂O', GREEN), 202),
    alt: q('Ion K⁺ và NO₃⁻ còn lại ghép thành đống muối trắng KNO₃. Phương trình KOH + HNO₃ → KNO₃ + H₂O.', 'The K⁺ and NO₃⁻ ions left over form a heap of the white salt KNO₃. Equation KOH + HNO₃ → KNO₃ + H₂O.'),
    text: q('Ion kim loại và gốc acid còn lại làm thành muối. KOH gặp HNO₃ cho muối KNO₃, một loại phân bón.', 'The metal ion and the acid radical that are left make a salt. KOH and HNO₃ give the salt KNO₃, a fertiliser.') };

  function mc(id, kind, prompt, correct, good, distractors, explain) {
    return {
      id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain,
      options: [{ text: correct, correct: true, feedback: good }].concat(distractors.map(function (option) {
        return { text: option[0], feedback: option[1] };
      }))
    };
  }

  /* p-neutralise: HCl and NaOH in just the right amounts, then the water evaporates; what stays in the dish is "?". */
  var figNeutraliseQ = card(
    beaker(73, 40, 136, 52, 76, WATER) + label(73, 164, 'HCl + NaOH', 'HCl + NaOH', GREY, 21) +
    KL.svg.arrow(146, 86, 250, 86, '#64748b', 4) +
    label(202, 40, 'Nước bay', 'Water', '#0369a1') + label(202, 118, 'hơi hết', 'evaporates', '#0369a1') +
    '<path d="M268,104 Q316,144 364,104" fill="#f8fafc" stroke="#475569" stroke-width="3"/>' +
    '<path d="M288,114 Q316,92 344,114 Q316,126 288,114 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
    label(316, 82, '?', '?', RED, 30) + label(316, 164, 'Chất rắn', 'Solid left', GREY), 198);

  /* Ideas for the next two pictures: OpenSciEd Middle School Science v2.0 (CC BY-NC 4.0), added 12/12/2026, words and pictures our own;
   * situations changed on 24/12/2026. What-if: diluting an acid of pH 3. Apply: two unlabelled cups, litmus red in both. */
  var figDiluteQ = card(
    beaker(74, 96, 166, 42, 132, WATER) + label(74, 192, 'pH 3', 'pH 3', GREY) +
    KL.svg.arrow(130, 130, 184, 130, '#64748b', 4) +
    '<path d="M144,50 Q170,82 144,82 Q118,82 144,50 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
    T(174, 58, '+ rất nhiều nước', '+ lots of water', { fill: '#0369a1', size: 22, weight: 800, anchor: 'start' }) +
    beaker(284, 96, 166, 90, 108, WATER) + label(284, 192, 'pH = ?', 'pH = ?', RED), 208);
  function unlabelledCup(cx, vi, en) {
    return beaker(cx, 48, 140, 55, 74, WATER) + rect(cx - 8, 26, 16, 48, PURPLE) + rect(cx - 8, 74, 16, 42, RED) + label(cx, 168, vi, en, GREY);
  }
  var figUnlabelledQ = card(unlabelledCup(110, 'Cốc 1: ?', 'Cup 1: ?') + unlabelledCup(290, 'Cốc 2: ?', 'Cup 2: ?'), 202);

  KL.registerLesson({
    id: 'c8-acids-bases', version: 10, minutes: 26,
    summary: q('Giấy quỳ đổi màu thế nào trong nước chanh? Con dùng màu và pH để phân loại dung dịch.',
      'How does litmus change in lemon juice? Use colour and pH to classify solutions.'),
    terms: [q('acid', 'acid'), q('base', 'base'), q('kiềm', 'alkali'), q('giấy quỳ tím', 'purple litmus paper'),
      q('trung hoà', 'neutralisation'), q('thang pH', 'pH scale')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Đo pH sữa chua, hồ bơi, dạ dày và ao nuôi tôm', en: 'Testing pH of yogurt, pool water, stomach, and ponds' },
        url: 'https://www.youtube.com/watch?v=NAPcRmrH1XI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm, tính chất hóa học và ứng dụng của acid', en: 'Definition, chemical properties, and uses of acids' },
        url: 'https://www.youtube.com/watch?v=pGvujfJRIZY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm, phân loại, gọi tên và tính chất của base', en: 'Definition, naming, types, and properties of bases' },
        url: 'https://www.youtube.com/watch?v=5zmePD6JMAc' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Giấy quỳ và pH', 'Litmus and pH'),
        url: 'https://www.youtube.com/results?search_query=acids+bases+litmus+pH+school' }
    ],
    steps: {
      hook: {
        scenario: q('Hoa đậu biếc pha nước nóng cho một ly trà màu xanh lam. Bà vắt vài giọt chanh vào ly rồi khuấy đều.',
          'Butterfly pea flowers in hot water make a blue tea. Grandma squeezes in a few drops of lime and stirs.'),
        figure: { svg: figHook, alt: q('Một ly trà đậu biếc màu xanh, nửa quả chanh đang nhỏ giọt, bên cạnh là ly trà có dấu hỏi.', 'A glass of blue flower tea, half a lime dripping, and next to it a glass with a question mark.') },
        prompt: q('Con đoán xem ly trà sẽ thế nào?', 'What do you think the tea will do?'),
        options: [{ text: q('Đổi sang tím', 'Turn purple') }, { text: q('Vẫn xanh như cũ', 'Stay just as blue') }, { text: q('Mất hết màu', 'Lose all its colour') }],
        answer: 0,
        reveal: q('Trà đổi sang tím. Chanh có acid, còn chất màu trong hoa thì đổi màu khi gặp acid. Giấy quỳ tím cũng báo tin bằng màu như vậy. Gặp acid nó hoá đỏ, gặp base nó hoá xanh, còn lại thì vẫn tím.',
          'The tea turns purple. Lime contains acid, and the colour in the flower changes when it meets acid. Purple litmus paper gives news by colour too: red in an acid, blue in a base, otherwise still purple.')
      },
      explore: {
        intro: q('Giấy quỳ tím gặp acid thì hoá đỏ, gặp base thì hoá xanh. Có ba trò, chơi trên màn hình thôi: **Nhúng quỳ**, **Thang pH** và **Tìm ion**. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Purple litmus paper turns red in an acid and blue in a base. There are three games, on screen only: **Dip the litmus**, **pH scale** and **Find the ion**. Pick a case, guess, then see the result. Only your first guess counts.'),
        widget: 'c8-acids-bases/ph-lab',
        tasks: [
          { id: 'acid', auto: true, text: q('Trò “Nhúng quỳ”: đoán đúng ngay lần đầu 4 câu.', '“Dip the litmus”: get 4 cases right on the first guess.') },
          { id: 'neutral', auto: true, text: q('Trò “Thang pH”: đoán đúng ngay lần đầu 4 câu.', '“pH scale”: get 4 cases right on the first guess.') },
          { id: 'base', auto: true, text: q('Trò “Tìm ion”: đoán đúng ngay lần đầu 4 câu.', '“Find the ion”: get 4 cases right on the first guess.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Acid và base trong nước', 'Acids and bases in water'), items: [figAcid, figMetal, figBase, figAlkali, figScale] },
          { type: 'callout', kind: 'myth', text: q('**Số pH càng lớn thì càng có tính acid?** Ngược lại. pH càng thấp thì tính acid càng mạnh.',
            '**Does a bigger pH mean more acidic?** The other way round. The lower the pH, the more acidic.') },
          { type: 'check', question: { id: 'check-ph', type: 'mcq', kind: 'explain',
              prompt: q('Thầy cô thả ba mẩu magnesium giống nhau vào ba cốc dung dịch (25 °C). Chỉ một cốc sủi bọt khí hydrogen. Cốc đó có pH nào?', 'A teacher drops identical pieces of magnesium into three solutions (25 °C). Only one fizzes with hydrogen gas. What is the pH of that one?'),
              options: [
                { text: q('pH 1', 'pH 1'), correct: true, feedback: q('Kim loại như magnesium sủi bọt hydrogen khi gặp acid, và pH 1 là acid.', 'Metals such as magnesium fizz with hydrogen in an acid, and pH 1 is acidic.') },
                { text: q('pH 13', 'pH 13'), feedback: q('pH 13 là dung dịch base. Con nhớ lại thanh zinc sủi bọt trong loại dung dịch nào.', 'pH 13 is a basic solution. Which kind of solution made the zinc strip fizz?') },
                { text: q('pH 7', 'pH 7'), feedback: q('pH 7 là trung tính, giống nước tinh khiết. Con nhớ lại thanh zinc sủi bọt trong loại dung dịch nào.', 'pH 7 is neutral, like pure water. Which kind of solution made the zinc strip fizz?') }
              ],
              explain: q('Acid phản ứng với magnesium sinh khí hydrogen. Trong ba cốc, chỉ pH 1 nhỏ hơn 7 nên đó là dung dịch acid.', 'Acids react with magnesium to give hydrogen. Of the three, only pH 1 is below 7, so that is the acid.') } },
          { type: 'chain', title: q('Khi acid gặp base', 'When an acid meets a base'), items: [figNeutral, figSalt] },
          { type: 'callout', kind: 'myth', text: q('**Quỳ tím đo được số pH?** Không. Quỳ tím chỉ báo dung dịch là acid hay base, không cho ra con số.',
            '**Does litmus measure the pH number?** No. It only tells you whether a solution is acidic or basic, not a number.') },
          { type: 'callout', kind: 'model', text: q('Số pH trong trò chơi là gần đúng ở 25 °C. Mỗi loại, mỗi cách pha cho số hơi khác. Gần pH 7, màu quỳ khó phân biệt.',
            'The pH values in the games are approximate at 25 °C. Brands and dilutions vary. Near pH 7, litmus colours are hard to tell apart.') },
          { type: 'callout', kind: 'warning', text: q('Chất tẩy bồn cầu, bột thông cống gây bỏng: con không đụng, không trộn. Chỉ thử acid, base cùng thầy cô. Không nếm, ngửi hoá chất.',
            'Toilet cleaner and drain opener burn: do not touch or mix them. Test acids and bases only with a teacher. Never taste or sniff chemicals.') },
          { type: 'callout', kind: 'warning', text: q('Dính da: rửa ngay vòi nước nhiều phút, báo thầy cô. Vào mắt: mở mi, rửa ít nhất 15 phút, đi khám.',
            'Skin: rinse at once under running water for many minutes, tell the teacher. Eyes: hold lids open, rinse at least 15 minutes, get medical help.') }
        ]
      },
      summary: {
        figure: { svg: ruler(true), alt: q('Thước pH ở 25 độ C chia acid, trung tính và base. Ion H⁺ ở nhánh acid và OH⁻ ở nhánh base gặp nhau tạo nước.',
          'The pH ruler at 25 °C shows acidic, neutral and basic regions. H⁺ from the acid branch meets OH⁻ from the base branch to make water.') },
        keyPoints: [
          { svg: figAcid.svg, alt: figAcid.alt, text: q('Acid làm quỳ tím ngả đỏ.', 'Acids shift purple litmus towards red.') },
          { svg: figBase.svg, alt: figBase.alt, text: q('Base làm quỳ tím ngả xanh.', 'Bases shift purple litmus towards blue.') },
          { svg: figNeutral.svg, alt: figNeutral.alt, text: q('Acid và base phản ứng thường tạo muối và nước.', 'An acid and a base usually react to form salt and water.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Phản ứng trung hoà là một phản ứng hoá học: acid và base biến đổi thường tạo thành hai chất mới là muối và nước.', 'Neutralisation is a chemical reaction: an acid and a base usually form two new substances, salt and water.') },
          { lesson: 'b8-digestion', note: q('Dịch vị dạ dày chứa acid HCl giúp tiêu hoá thức ăn; đó là ví dụ quen thuộc của dung dịch có pH thấp.', 'Stomach juice contains HCl acid to help digest food — a familiar example of a low-pH solution.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-ph-order', type: 'mcq', kind: 'find-error',
            prompt: q('Một bạn xếp ba dung dịch theo tính acid giảm dần: pH 5, pH 3, pH 9 (25 °C). Con sửa thế nào?', 'A friend lists three solutions from most to least acidic: pH 5, pH 3, pH 9 (25 °C). How would you fix the list?'),
            options: [
              { text: q('Đưa pH 3 lên trước pH 5', 'Move pH 3 in front of pH 5'), correct: true, feedback: q('pH 3 thấp nhất nên có tính acid mạnh nhất. Thứ tự đúng là 3, 5, 9.', 'pH 3 is the lowest, so it is the most acidic. The correct order is 3, 5, 9.') },
              { text: q('Đưa pH 9 lên đầu danh sách', 'Move pH 9 to the very front'), feedback: q('pH 9 lớn hơn 7 nên là dung dịch base, phải đứng cuối.', 'pH 9 is above 7, so it is basic and belongs last.') },
              { text: q('Đổi chỗ pH 3 và pH 9', 'Swap pH 3 and pH 9'), feedback: q('Như vậy thành 5, 9, 3: dung dịch acid nhất lại đứng cuối.', 'That gives 5, 9, 3, which puts the most acidic one last.') }
            ],
            explain: q('pH càng thấp, tính acid càng mạnh. Xếp giảm dần tính acid là pH 3, pH 5, pH 9.', 'The lower the pH, the more acidic. From most to least acidic: pH 3, pH 5, pH 9.') },
          mc('p-base', 'what-if', q('Một cốc nước chanh đang làm quỳ tím chuyển đỏ. Nếu thầy cô cho dư nước vôi trong (base rõ rệt) vào cốc đó, màu quỳ sẽ chuyển hướng nào?',
            'A cup of lemon juice turns purple litmus red. If the teacher adds excess limewater (a clear base), which way will the litmus colour shift?'),
            q('Chuyển sang màu xanh', 'Shifts towards blue'), q('Acid đã hết mà base vẫn còn, nên dung dịch có tính base.', 'The acid is used up and some base is left, so the solution is basic.'), [
              [q('Giữ nguyên màu đỏ đậm', 'Keeps its deep red colour'), q('Quỳ đỏ khi dung dịch có tính acid. Con xem acid của nước chanh có còn không sau khi gặp nhiều base.', 'Litmus is red in an acidic solution. Is any of the lemon’s acid left after it meets so much base?')],
              [q('Dừng lại ở màu tím', 'Stops at purple'), q('Màu tím chỉ có khi dung dịch gần trung tính. Con đọc lại chữ “dư” trong đề bài.', 'Purple appears only when the liquid is close to neutral. Look again at the word “excess” in the question.')]
            ], q('Base dư trung hoà hết acid rồi làm dung dịch có tính base, khiến giấy quỳ chuyển sang màu xanh.', 'Excess base neutralises the acid and makes the solution basic, shifting litmus towards blue.')),
          { id: 'p-ions', type: 'mcq', kind: 'explain',
            prompt: q('Dung dịch NaOH (ion Na⁺, OH⁻) làm quỳ tím hoá xanh. Một bạn nghĩ do ion Na⁺. Kết quả thử nào của thầy cô cho thấy bạn nhầm?', 'NaOH solution (Na⁺, OH⁻ ions) turns litmus blue. A friend thinks the Na⁺ ion does it. Which of the teacher’s tests shows this is wrong?'),
            options: [
              { text: q('Nước muối (Na⁺, Cl⁻) không làm quỳ đổi màu', 'Salt water (Na⁺, Cl⁻) leaves litmus purple'), correct: true, feedback: q('Nước muối cũng có Na⁺ mà quỳ vẫn tím, nên ion làm quỳ hoá xanh phải là OH⁻.', 'Salt water has Na⁺ too, yet litmus stays purple, so the ion that turns it blue must be OH⁻.') },
              { text: q('Dung dịch HCl (H⁺, Cl⁻) làm quỳ hoá đỏ', 'HCl solution (H⁺, Cl⁻) turns litmus red'), feedback: q('Dung dịch HCl không có Na⁺ nên không cho biết Na⁺ có làm quỳ hoá xanh hay không.', 'HCl solution has no Na⁺, so it cannot tell whether Na⁺ turns litmus blue.') },
              { text: q('Nước tinh khiết không làm quỳ đổi màu', 'Pure water leaves the litmus purple'), feedback: q('Nước tinh khiết không có Na⁺. Kết quả này không nói được gì về riêng ion ấy.', 'Pure water has no Na⁺. This result says nothing about that ion.') }
            ],
            explain: q('Na⁺ có ở cả hai dung dịch, nhưng chỉ dung dịch NaOH làm quỳ hoá xanh. Điểm khác là OH⁻, ion có trong các dung dịch base.', 'Na⁺ is in both solutions, but only the NaOH solution turns litmus blue. The difference is OH⁻, the ion found in basic solutions.') },
          { id: 'p-neutralise', type: 'mcq', kind: 'connect',
            prompt: q('Nối với bài Dung dịch: thầy cô trộn HCl và NaOH vừa đủ để phản ứng hết, rồi cho nước bay hơi hết. Chất rắn trắng còn lại là gì?', 'Link to Solutions: a teacher mixes HCl and NaOH in just the right amounts to react fully, then evaporates all the water. What is the white solid left?'),
            figure: { svg: figNeutraliseQ, alt: q('Cốc HCl trộn NaOH, mũi tên ghi nước bay hơi hết, đĩa còn chất rắn trắng với dấu hỏi.', 'A beaker of HCl mixed with NaOH, an arrow showing the water evaporating, and a dish of white solid with a question mark.') },
            options: [
              { text: q('Muối NaCl', 'The salt NaCl'), correct: true, feedback: q('H⁺ và OH⁻ tạo nước đã bay đi, còn Na⁺ và Cl⁻ kết tinh thành muối NaCl.', 'H⁺ and OH⁻ formed water, which has gone; Na⁺ and Cl⁻ crystallise as the salt NaCl.') },
              { text: q('NaOH ban đầu', 'The original NaOH'), feedback: q('Trộn vừa đủ nên NaOH đã phản ứng hết với HCl.', 'The amounts were just right, so all the NaOH has reacted with the HCl.') },
              { text: q('HCl hoá rắn', 'HCl turned solid'), feedback: q('HCl đã phản ứng hết, và khi không có nước nó là chất khí ở nhiệt độ phòng.', 'All the HCl has reacted, and without water it is a gas at room temperature.') }
            ],
            explain: q('HCl + NaOH → NaCl + H₂O. Nước bay hơi hết nên chỉ còn muối NaCl. Không ai được nếm chất rắn này.', 'HCl + NaOH → NaCl + H₂O. The water evaporates, leaving only the salt NaCl. Nobody should ever taste this solid.') },
          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own). Situation changed 24/12/2026: diluting an acid. */
          { id: 'c8-ab-whatif-pure-water', type: 'mcq', kind: 'what-if',
            prompt: q('Thầy cô có một cốc dung dịch acid pH 3 (25 °C). Nếu thêm rất nhiều nước tinh khiết vào cốc thì pH thay đổi thế nào?', 'A teacher has a beaker of acid at pH 3 (25 °C). If a lot of pure water is added, what happens to the pH?'),
            figure: { svg: figDiluteQ, alt: q('Cốc acid pH 3, thêm rất nhiều nước thành cốc lớn, pH ghi dấu hỏi.', 'A beaker of acid at pH 3; lots of water is added to make a bigger beaker whose pH is a question mark.') },
            options: [
              { text: q('Tăng dần tới gần 7', 'Rises towards 7'), correct: true, feedback: q('Acid bị pha loãng nên bớt tính acid, nhưng vẫn không thành base.', 'The acid is diluted and gets less acidic, but it never becomes a base.') },
              { text: q('Tăng vượt qua 7', 'Rises past 7'), feedback: q('Nước tinh khiết trung tính, không mang thêm base, nên pH không vượt quá 7.', 'Pure water is neutral and adds no base, so the pH cannot go past 7.') },
              { text: q('Giảm dần tới gần 0', 'Falls towards 0'), feedback: q('pH giảm nghĩa là tính acid tăng. Con nghĩ xem thêm nước thì acid đặc lên hay loãng ra.', 'A falling pH means more acidic. Does adding water make the acid more concentrated or more dilute?') }
            ],
            explain: q('Thêm nước làm acid loãng ra nên pH tăng dần. Nước tinh khiết có pH 7 nên pH chỉ tới gần 7. Đây là acid đã loãng; với acid đặc, chỉ thầy cô rót từ từ acid vào nước, không làm ngược lại.', 'Adding water dilutes the acid, so its pH rises. Pure water is pH 7, so the pH only gets close to 7. This acid is already dilute; with concentrated acid, only a teacher pours the acid slowly into water, never the reverse.') }
        ]
      },
      apply: {
        intro: q('Con đọc kết quả đo để phân loại và xử lí vài dung dịch quanh nhà.', 'Read measurements to classify and handle everyday solutions.'),
        questions: [
          { id: 'a-garden', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử nước rút từ đất vườn có pH 6 (25 °C), còn loại rau định trồng thì hợp với đất trung tính (pH 7). Đất đang thế nào và nên xử lí ra sao?', 'Suppose water from garden soil has pH 6 (25 °C), while the vegetables need neutral soil (pH 7). What is the soil like, and what should be done?'),
            options: [
              { text: q('Đất hơi acid, người lớn bón ít vôi', 'Slightly acidic; an adult adds a little garden lime'), correct: true, feedback: q('pH 6 nhỏ hơn 7 nên đất hơi acid; vôi có tính base, trung hoà bớt acid.', 'pH 6 is below 7, so the soil is slightly acidic; garden lime is basic and neutralises some of the acid.') },
              { text: q('Đất hơi base, người lớn tưới ít giấm', 'Slightly basic; an adult waters in a little vinegar'), feedback: q('Con xem lại pH 6 nằm phía nào của số 7. Giấm lại là acid, tưới vào thì đất chua thêm.', 'Look again at which side of 7 pH 6 is on. And vinegar is an acid, so it would make the soil sourer.') },
              { text: q('Đất đã trung tính, không cần điều chỉnh', 'Already neutral; no adjustment needed'), feedback: q('Trung tính ở 25 °C ứng với pH 7; Con so số đo của đất với mốc này.', 'Neutral at 25 °C is pH 7. Compare the soil’s number with that mark.') }
            ],
            explain: q('pH 6 nhỏ hơn 7 nên đất hơi acid. Bón ít vôi (tính base) giúp trung hoà bớt acid. Vôi hại da và mắt nên chỉ người lớn bón.', 'pH 6 is below 7, so the soil is slightly acidic. A little garden lime (basic) neutralises some of the acid. Lime harms skin and eyes, so only adults spread it.') },
          { id: 'a-paper', type: 'mcq', kind: 'real-world',
            prompt: q('Quỳ tím cho biết một dung dịch là acid. Con cùng thầy cô muốn biết pH gần 2 hay gần 4. Nên dùng gì?', 'Litmus shows that a solution is acidic. You and your teacher want to know whether its pH is nearer 2 or 4. What should you use?'),
            options: [
              { text: q('Giấy pH và bảng màu', 'pH paper and its chart'), correct: true, feedback: q('Giấy pH có nhiều màu, mỗi màu ứng với một mức pH trên bảng.', 'pH paper has many colours, each matching a pH level on the chart.') },
              { text: q('Hai mẩu quỳ tím', 'Two litmus strips'), feedback: q('Ở pH 2 hay pH 4 quỳ đều đỏ, nên thêm một mẩu nữa cũng không biết hơn.', 'Litmus is red at pH 2 and at pH 4, so a second strip tells you nothing new.') },
              { text: q('Quỳ tím nhúng thật lâu', 'Litmus dipped for longer'), feedback: q('Nhúng lâu hơn quỳ vẫn chỉ đỏ, không cho ra con số.', 'However long you dip it, litmus just stays red and gives no number.') }
            ],
            explain: q('Quỳ đỏ ở cả pH 2 và pH 4. Giấy pH có bảng màu đi kèm nên ước lượng được gần số nào hơn.', 'Litmus is red at both pH 2 and pH 4. pH paper comes with a colour chart, so you can tell which number is closer.') },
          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own). Situation changed 24/12/2026: litmus red in both cups. */
          { id: 'c8-ab-apply-unlabeled', type: 'mcq', kind: 'real-world',
            prompt: q('Hai cốc bị mất nhãn, một cốc là giấm, một cốc là nước chanh. Thầy cô thử thì quỳ tím ở cả hai cốc đều hoá đỏ. Kết luận nào đúng?', 'Two cups have lost their labels: one is vinegar, the other lemon juice. A teacher tests them and litmus turns red in both. Which conclusion is right?'),
            figure: { svg: figUnlabelledQ, alt: q('Hai cốc không nhãn; mẩu quỳ tím nhúng ở mỗi cốc đều đỏ phần dưới.', 'Two unlabelled cups; the dipped end of the litmus strip is red in each.') },
            options: [
              { text: q('Đều là acid, chưa biết cốc nào là giấm', 'Both are acidic; we cannot tell which is vinegar'), correct: true, feedback: q('Quỳ đỏ chỉ cho biết có tính acid, không cho biết tên chất.', 'Red litmus only shows that a liquid is acidic, not what it is.') },
              { text: q('Quỳ cùng màu nên hai cốc là một chất', 'Same colour, so both cups hold the same liquid'), feedback: q('Nhiều chất khác nhau đều có tính acid và đều làm quỳ đỏ.', 'Many different liquids are acidic, and all of them turn litmus red.') },
              { text: q('Quỳ đỏ là giấm, nên cả hai cốc đều là giấm', 'Red litmus means vinegar, so both are vinegar'), feedback: q('Quỳ đỏ báo tính acid chứ không báo riêng giấm; nước chanh cũng làm quỳ đỏ.', 'Red litmus signals an acid, not vinegar in particular; lemon juice turns it red too.') }
            ],
            explain: q('Giấm và nước chanh đều có tính acid nên quỳ đều đỏ. Quỳ không gọi được tên chất. Chất mất nhãn thì không nếm, không ngửi, để thầy cô xử lí.', 'Vinegar and lemon juice are both acidic, so litmus turns red in both. Litmus cannot name a liquid. Never taste or sniff anything unlabelled; leave it to the teacher.') }
        ]
      },
      review: {
        cards: [
          { id: 'acid', front: q('Dung dịch acid làm quỳ tím đổi màu thế nào?', 'How do acid solutions change purple litmus?'), back: q('Quỳ ngả đỏ.', 'Litmus shifts towards red.') },
          { id: 'base', front: q('Dung dịch base làm quỳ tím đổi màu thế nào?', 'How do base solutions change purple litmus?'), back: q('Quỳ ngả xanh.', 'Litmus shifts towards blue.') },
          { id: 'neutral', front: q('pH nào là trung tính ở nhiệt độ phòng (25 °C)?', 'What pH is neutral at room temperature (25 °C)?'), back: q('pH bằng 7.', 'A pH of 7.') },
          { id: 'mix', front: q('Acid và base phản ứng thường tạo những gì?', 'What does an acid and a base reaction usually make?'), back: q('Muối và nước.', 'Salt and water.') },
          { id: 'tool', front: q('Con ước lượng pH bằng cách nào?', 'How can you estimate pH?'), back: q('So màu giấy pH với bảng màu đi kèm.', 'Compare the pH paper colour to its chart.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c8-acids-bases", [
 {
  "q": "a-garden",
  "img": "garden-soil-water-sample",
  "h": 225,
  "alt": {
   "vi": "Một cốc thuỷ tinh có mỏ rót đựng nước, đặt cạnh một đống đất nâu sẫm trên mặt bàn gỗ.",
   "en": "A glass beaker of water beside a small heap of dark brown soil on a wooden table top."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
