/* p9-electric-power. Every home situation, running time, meter reading and electricity price is made up ("giả sử") and worked out again in the test.
 * Sources (read 2026-12-25):
 * - Household electricity is priced in five steps, each kWh dearer in a higher step (Decision 2892/QĐ-BCT, from 1 November 2026): Báo Sài Gòn Giải Phóng,
 *   "Chi tiết giá bán lẻ điện áp dụng từ ngày 1-11-2026", https://www.sggp.org.vn/chi-tiet-gia-ban-le-dien-ap-dung-tu-ngay-1-11-2026-post880092.html .
 *   The lesson only says that the price rises in steps; its own price (3 000 đồng) is "giả sử".
 * - Wet hands and electrical devices: Bộ Công Thương, "Khuyến cáo sử dụng điện an toàn trong mưa dông", 17/05/2022,
 *   https://moit.gov.vn/tin-tuc/su-dung-nang-luong-tiet-kiem-va-hieu-qua/khuyen-cao-su-dung-dien-an-toan-trong-mua-dong.html
 * All figures are drawn for this lesson. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- drawing kit ---------- */
  var INK = '#1e293b', LINE = '#334155', BLUE = '#1e3a8a', RED = '#b91c1c', GREEN = '#166534', BROWN = '#92400e';
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function box(x, y, w, h, fill, line) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || '#ffffff') + '" stroke="' + (line || '#94a3b8') + '" stroke-width="2"/>'; }
  /* small drawings around (0, 0), inside -34..34 */
  var ICON = {
    kettle: '<path d="M-20,26 L-14,-14 H14 L20,26 Z" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/><path d="M-16,-4 L-32,-12 M15,-8 C34,-8 34,16 19,16 M-8,-20 H8" fill="none" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/>',
    fan: '<circle cx="0" cy="-8" r="24" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><path d="M0,-8 L-8,-27 L8,-27 Z M0,-8 L20,-5 L12,9 Z M0,-8 L-12,9 L-20,-5 Z" fill="#0284c7"/><path d="M0,16 V30 M-15,31 H15" fill="none" stroke="#0369a1" stroke-width="4"/>',
    pot: '<rect x="-28" y="-14" width="56" height="42" rx="12" fill="#fde68a" stroke="#92400e" stroke-width="3"/><path d="M-28,-2 H28 M-8,-20 H8" fill="none" stroke="#92400e" stroke-width="4"/><circle cx="0" cy="13" r="6" fill="#dc2626"/>',
    bulb: '<circle cx="0" cy="-8" r="21" fill="#fef08a" stroke="#a16207" stroke-width="3"/><path d="M-7,-2 L-3,-12 L3,-2 L7,-12" fill="none" stroke="#a16207" stroke-width="2.5"/><rect x="-9" y="13" width="18" height="16" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="3"/>',
    dim: '<circle cx="0" cy="-8" r="21" fill="#e7e5cf" stroke="#78716c" stroke-width="3"/><path d="M-7,-2 L-3,-12 L3,-2 L7,-12" fill="none" stroke="#78716c" stroke-width="2.5"/><rect x="-9" y="13" width="18" height="16" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="3"/>',
    phone: '<rect x="-18" y="-32" width="36" height="62" rx="7" fill="#1e293b"/><rect x="-12" y="-22" width="24" height="40" fill="#dcfce7"/><path d="M4,-18 L-6,1 H2 L-4,14 L8,-5 H0 Z" fill="#16a34a"/>',
    hob: '<rect x="-34" y="-2" width="68" height="28" rx="6" fill="#cbd5e1" stroke="#334155" stroke-width="3"/><rect x="-22" y="-14" width="44" height="12" rx="4" fill="#f97316" stroke="#9a3412" stroke-width="3"/><circle cx="20" cy="12" r="5" fill="#334155"/>'
  };
  function icon(name, x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + ICON[name] + '</g>'; }
  function clock(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="26" fill="#ffffff" stroke="' + LINE + '" stroke-width="4"/><path d="M' + x + ',' + (y - 17) + ' V' + y + ' H' + (x + 12) + '" fill="none" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/>'; }
  function screen(x, y, w, s) { return '<rect class="screen" x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="8" fill="#0f172a"/>' + same(x + w / 2, y + 31, s, '#4ade80', 'middle', 25); }
  function rays(x, y) {
    var d = '';
    for (var a = 0; a < 360; a += 45) { if (a === 180) continue; var p = KL.svg.onCircle(x, y, 27, a), r = KL.svg.onCircle(x, y, 37, a); d += 'M' + p.x + ',' + p.y + ' L' + r.x + ',' + r.y + ' '; }
    return '<path class="rays" d="' + d.trim() + '" stroke="#ca8a04" stroke-width="4" stroke-linecap="round"/>';
  }

  function figHook() {
    function side(x, name, vi, en, p, pen, tvi, ten) {
      return box(x, 10, 186, 246) + icon(name, x + 93, 52) + lab(x + 93, 112, vi, en, BLUE) + lab(x + 93, 164, p, pen) + lab(x + 93, 216, tvi, ten);
    }
    return card(side(9, 'kettle', 'Ấm đun nước', 'Kettle', '1 800 W', '1,800 W', '5 phút', '5 minutes') + side(205, 'fan', 'Quạt', 'Fan', '45 W', '45 W', '8 giờ', '8 hours'), 266);
  }
  function figConvert() {
    function cell(x, y, name, vi, en) { return box(x, y, 186, 136) + icon(name, x + 93, y + 42) + lab(x + 93, y + 102, vi, en, BROWN); }
    return card(cell(9, 10, 'pot', 'Nhiệt năng', 'Heat') + cell(205, 10, 'bulb', 'Quang năng', 'Light') + cell(9, 156, 'fan', 'Cơ năng', 'Motion') + cell(205, 156, 'phone', 'Hoá năng', 'Chemical'), 302);
  }
  function figPerSecond() {
    var s = icon('bulb', 66, 80) + same(66, 142, '3 W', BROWN);
    for (var i = 0; i < 4; i++) {
      var x = 150 + 60 * i;
      for (var j = 0; j < 3; j++) s += '<rect class="joule" x="' + x + '" y="' + (112 - 36 * j) + '" width="42" height="32" rx="4" fill="#fde68a" stroke="' + BROWN + '" stroke-width="2"/>' + same(x + 21, 136 - 36 * j, 'J', BROWN, 'middle', 21);
      s += same(x + 21, 182, (i + 1) + ' s');
    }
    return card(s + '<path d="M140,152 H386" stroke="' + LINE + '" stroke-width="3"/>', 200);
  }
  function figPUI() {
    return card('<path d="M176,150 H70 V52 H330 V150 H200" fill="none" stroke="' + LINE + '" stroke-width="4"/><path d="M176,128 V172" stroke="' + LINE + '" stroke-width="4"/><path d="M200,138 V162" stroke="' + LINE + '" stroke-width="8"/>' +
      '<circle cx="200" cy="52" r="22" fill="#fef08a" stroke="#a16207" stroke-width="4"/><path d="M186,38 L214,66 M214,38 L186,66" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M96,40 L114,52 L96,64 Z" fill="' + RED + '"/>' + same(106, 92, 'I = 3 A', RED, 'start') + same(222, 126, 'U = 9 V', BLUE, 'start') + same(200, 212, 'P = U · I = 9 · 3 = 27 W', INK), 230);
  }
  function figArea() {
    return card('<rect class="area" x="70" y="40" width="270" height="100" fill="#fde68a" stroke="' + BROWN + '" stroke-width="3"/><path d="M70,18 V140 H376" fill="none" stroke="' + LINE + '" stroke-width="4"/>' +
      same(48, 98, 'P', BLUE) + same(205, 170, 't', BLUE) + same(205, 98, 'W = P · t', BROWN, 'middle', 27) + same(205, 208, 'W = U · I · t', INK, 'middle', 25), 226);
  }
  function figKwh() {
    return card(icon('hob', 64, 62) + lab(64, 124, '1 000 W', '1,000 W') + clock(196, 60) + same(196, 124, '1 h') + arrow(244, 60, 276, 60) + screen(290, 38, 98, '1 kWh') +
      box(30, 158, 340, 62, '#fef3c7', BROWN) + lab(200, 185, '= 3 600 000 J', '= 3,600,000 J', BROWN, 'middle', 25), 232);
  }
  function figMeter() {
    return card(lab(70, 38, 'Số cũ', 'Old') + screen(130, 14, 150, '0512') + lab(70, 104, 'Số mới', 'New') + screen(130, 80, 150, '0547') + same(290, 45, 'kWh', INK, 'start') + same(290, 111, 'kWh', INK, 'start') +
      '<path d="M30,146 H370" stroke="' + LINE + '" stroke-width="3"/>' + same(200, 184, '547 − 512 = 35 kWh', GREEN, 'middle', 25), 204);
  }
  function figLabel() {
    return card(icon('bulb', 200, 48, 1.2) + box(98, 92, 204, 44, '#ffffff', LINE) + same(200, 122, '220 V – 40 W') +
      arrow(150, 142, 106, 166) + arrow(250, 142, 294, 166) + lab(104, 194, 'Hiệu điện thế', 'Voltage', BLUE, 'middle', 22) + lab(306, 194, 'Công suất', 'Power', BROWN), 232);
  }
  function figDim() {
    return card(box(9, 10, 186, 170) + box(205, 10, 186, 170) + rays(102, 60) + icon('bulb', 102, 68) + icon('dim', 298, 68) + same(102, 132, '220 V', BLUE) + same(298, 132, '180 V', BLUE) +
      same(102, 166, '40 W', BROWN) + same(298, 166, '< 40 W', BROWN), 190);
  }
  function figStrip() {
    return card(icon('kettle', 100, 44) + icon('pot', 300, 44) + lab(100, 102, '1 800 W', '1,800 W') + lab(300, 102, '1 500 W', '1,500 W') +
      '<path d="M100,132 V150 M300,132 V150" stroke="' + LINE + '" stroke-width="6"/>' + box(40, 150, 320, 58, '#e2e8f0', LINE) + lab(200, 176, 'Tối đa 2 500 W', 'Max 2,500 W') +
      lab(200, 240, '1 800 + 1 500 = 3 300 W', '1,800 + 1,500 = 3,300 W', RED), 276);
  }
  function figMap() {
    return card(box(20, 12, 160, 44, '#dbeafe', BLUE) + same(100, 42, 'U (V)', BLUE) + box(220, 12, 160, 44, '#dbeafe', BLUE) + same(300, 42, 'I (A)', BLUE) + arrow(120, 60, 158, 88) + arrow(280, 60, 242, 88) +
      box(70, 94, 260, 72, '#fef3c7', BROWN) + same(200, 124, 'P = U · I', BROWN) + same(200, 154, 'W, kW', BROWN) +
      arrow(200, 170, 200, 212) + same(238, 200, '· t', RED) +
      box(70, 218, 260, 72, '#dcfce7', GREEN) + same(200, 248, 'W = P · t', GREEN) + same(200, 278, 'J, kWh', GREEN), 302);
  }
  function figTwoWires() {
    function r(y, s) { return '<rect class="res" x="190" y="' + (y - 13) + '" width="110" height="26" fill="#fdba74" stroke="' + BROWN + '" stroke-width="3"/>' + same(245, y - 24, s); }
    return card('<path d="M76,96 V62 H190 M300,62 H360 M130,62 V152 H190 M300,152 H330 V62 M360,62 V194 H76 V112" fill="none" stroke="' + LINE + '" stroke-width="4"/><path d="M54,96 H98" stroke="' + LINE + '" stroke-width="4"/><path d="M64,111 H88" stroke="' + LINE + '" stroke-width="8"/>' +
      '<circle cx="130" cy="62" r="5" fill="' + LINE + '"/><circle cx="330" cy="62" r="5" fill="' + LINE + '"/>' + same(38, 146, '12 V', BLUE, 'middle', 22) + r(62, '20 Ω') + r(152, '40 Ω'), 212);
  }
  function figReadings() {
    return card(lab(80, 44, 'Ngày 1', 'Day 1') + screen(150, 20, 150, '3480') + same(312, 51, 'kWh', INK, 'start') + lab(80, 116, 'Ngày 11', 'Day 11') + screen(150, 92, 150, '3560') + same(312, 123, 'kWh', INK, 'start'), 156);
  }

  KL.registerLesson({
    id: 'p9-electric-power',
    version: 2,
    minutes: 25,
    summary: q('Nhãn máy ghi oát, công tơ lại đếm kWh. Hai con số đó nói gì về tiền điện nhà con?', 'Labels show watts, but the meter counts kWh. What do these two numbers say about your electricity bill?'),
    terms: [
      { vi: 'năng lượng điện (điện năng)', en: 'electrical energy' },
      { vi: 'công suất điện', en: 'electric power' },
      { vi: 'công suất điện định mức', en: 'rated electric power' },
      { vi: 'công tơ điện', en: 'electric meter' },
      { vi: 'kilô oát giờ (kWh)', en: 'kilowatt-hour (kWh)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Năng lượng của dòng điện, công suất điện', en: 'Electrical energy and power' }, url: 'https://www.youtube.com/watch?v=A4GbvKE2F74' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tính công suất, điện năng', en: 'Computing power and energy' }, url: 'https://www.youtube.com/watch?v=nuAvQFev5_0' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Công tơ điện, kWh', en: 'Electricity meters and kWh' }, url: 'https://www.youtube.com/watch?v=TkHJRpX1B3s' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Công suất điện và kWh (tiếng Anh)', 'Electric power and kilowatt-hours (English)'), url: search('electric power P=VI and kilowatt hours kWh explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Chuyển hoá năng lượng điện (tiếng Anh)', 'Electrical energy conversion (English)'), url: search('electrical energy conversion in household appliances physics') }
    ],
    steps: {
      hook: {
        scenario: q('Buổi sáng, cả nhà đun một ấm nước mất 5 phút. Buổi tối, con bật quạt ngủ suốt 8 giờ. Giả sử hai máy chạy đúng số W trong hình.', 'In the morning your family boils a kettle for 5 minutes. At night you sleep with the fan on for 8 hours. Suppose both run at the watts in the picture.'),
        figure: { svg: figHook(), alt: q('Ấm đun nước 1 800 W chạy 5 phút và quạt 45 W chạy 8 giờ.', 'A 1,800 W kettle running for 5 minutes and a 45 W fan running for 8 hours.') },
        prompt: q('Con đoán máy nào tốn nhiều điện hơn?', 'Which one do you think uses more electricity?'),
        options: [{ text: q('Quạt', 'The fan') }, { text: q('Ấm đun nước', 'The kettle') }, { text: q('Hai máy như nhau', 'Both the same') }],
        answer: 0,
        reveal: q('Quạt tốn hơn. Ấm dùng 1 800 W trong 5 phút, hết 150 Wh. Quạt chỉ 45 W nhưng chạy 8 giờ, hết 360 Wh. Số W cho biết máy dùng điện nhanh hay chậm. Muốn biết tốn bao nhiêu, con phải tính cả thời gian.',
          'The fan uses more. The kettle takes 1,800 W for 5 minutes, or 150 Wh. The fan takes only 45 W, but for 8 hours, or 360 Wh. Watts tell how fast a machine uses electricity. For the total you need the time too.')
      },
      explore: {
        intro: q('Có hai trò, mỗi trò sáu câu. Con đoán trước rồi hình mới hiện điện năng. Lần đoán đầu của mỗi câu mới được tính.', 'There are two games with six questions each. Guess first, then the picture shows the energy. Only your first guess counts.'),
        widget: 'p9-electric-power/mini-bill',
        tasks: [
          { id: 'p9ep-t1', auto: true, text: q('Trò “Máy nào tốn hơn”. Con đoán đúng ngay lần đầu ở 4 câu.', 'Game “Which used more”. Get 4 questions right on the first guess.') },
          { id: 'p9ep-t2', auto: true, text: q('Trò “Đủ một số điện”. Con đoán đúng ngay lần đầu ở 4 câu.', 'Game “Reach one unit”. Get 4 questions right on the first guess.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ công suất đến điện năng', 'From power to energy'),
            items: [
              { svg: figConvert(), alt: q('Nồi cơm cho nhiệt năng, đèn cho quang năng, quạt cho cơ năng, pin điện thoại đang sạc trữ hoá năng.', 'A rice cooker gives heat, a lamp light, a fan motion, and a charging phone battery stores chemical energy.'),
                text: q('Dòng điện mang năng lượng, gọi là điện năng. Mỗi máy đổi điện năng thành dạng con cần.', 'A current carries energy, called electrical energy. Each machine turns it into the kind you need.') },
              { svg: figPerSecond(), alt: q('Bóng đèn 3 W, mỗi giây thêm 3 ô, mỗi ô là 1 J.', 'A 3 W bulb: each second adds 3 squares of 1 J.'),
                text: q('Công suất P là điện năng dùng trong mỗi giây. Dùng 1 J mỗi giây là 1 W.', 'Power P is the energy used in each second. Using 1 J every second is 1 W.') },
              { svg: figPUI(), alt: q('Mạch điện có nguồn 9 V, dòng điện 3 A qua đèn, công suất 27 W.', 'A circuit with a 9 V supply, 3 A through the lamp and a power of 27 W.'),
                text: q('Hiệu điện thế U càng lớn, dòng điện I càng mạnh thì công suất càng lớn: P = U · I.', 'A larger voltage U or a stronger current I gives more power: P = U · I.') },
              { svg: figArea(), alt: q('Hình chữ nhật cao P, dài t; diện tích là điện năng W.', 'A rectangle of height P and length t; its area is the energy W.'),
                text: q('Mỗi giây dùng P jun thì t giây dùng P · t jun: W = P · t.', 'Each second uses P joules, so t seconds use P · t joules: W = P · t.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Có hai chữ W. Trong công thức, W là điện năng. Đứng sau một con số, W là oát, đơn vị của công suất.', 'There are two W’s. In a formula, W is energy. After a number, W means watt, the unit of power.') },
          {
            type: 'check',
            question: {
              id: 'p9ep-c1', type: 'mcq',
              prompt: q('Đèn học LED đang chạy ở công suất 9 W. Câu nào nói đúng về đèn này?', 'An LED desk lamp is running at 9 W. Which statement about it is right?'),
              options: [
                { text: q('Mỗi giây đèn dùng 9 J', 'It uses 9 J every second'), correct: true, feedback: q('Oát chính là jun trên giây.', 'A watt is a joule per second.') },
                { text: q('Mỗi giờ đèn dùng 9 J', 'It uses 9 J every hour'), feedback: q('Con xem lại 1 W ứng với khoảng thời gian nào.', 'Check again which length of time 1 W stands for.') },
                { text: q('Mỗi giờ đèn dùng 9 kWh', 'It uses 9 kWh every hour'), feedback: q('Máy dùng 9 kWh trong một giờ phải có công suất 9 000 W.', 'A machine using 9 kWh in an hour would need 9,000 W.') },
                { text: q('Cả đời đèn chỉ dùng 9 W', 'It uses 9 W in its whole life'), feedback: q('Đèn bật càng lâu càng tốn điện, còn số oát vẫn vậy.', 'The longer it is on, the more it uses, while the watts stay the same.') }
              ],
              explain: q('9 W nghĩa là mỗi giây 9 J. Bật một phút thì đã hết 9 · 60 = 540 J.', '9 W means 9 J each second. One minute already takes 9 · 60 = 540 J.')
            }
          },
          {
            type: 'chain',
            title: q('Công tơ đếm gì?', 'What does the meter count?'),
            items: [
              { svg: figKwh(), alt: q('Bếp 1 000 W chạy 1 giờ dùng 1 kWh, bằng 3 600 000 J.', 'A 1,000 W hotplate running for 1 hour uses 1 kWh, or 3,600,000 J.'),
                text: q('Jun quá nhỏ để tính tiền điện. Máy 1 000 W chạy 1 giờ dùng 1 kWh, tức 3 600 000 J.', 'A joule is too small for a bill. A 1,000 W machine running 1 hour uses 1 kWh, or 3,600,000 J.') },
              { svg: figMeter(), alt: q('Công tơ có số cũ 512, số mới 547, hiệu là 35 kWh.', 'A meter with an old reading of 512 and a new one of 547; the difference is 35 kWh.'),
                text: q('Công tơ cứ cộng dồn mãi. Lấy số mới trừ số cũ mới ra số kWh vừa dùng.', 'The meter keeps adding up. New reading minus old reading gives the kWh just used.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhiều người đọc kWh thành “kW mỗi giờ”. Thật ra đó là kW nhân với giờ, một lượng điện năng.', 'Many people read kWh as “kW per hour”. It is really kW times hours, an amount of energy.') },
          { type: 'callout', kind: 'model', text: q('Giá điện sinh hoạt tăng theo bậc, dùng càng nhiều thì kWh sau càng đắt. Bài này giả sử mọi kWh cùng một giá.', 'Home electricity is priced in steps: the more you use, the dearer the next kWh. This lesson supposes one price for every kWh.') },
          {
            type: 'chain',
            title: q('Đọc nhãn cho đúng', 'Reading the label'),
            items: [
              { svg: figLabel(), alt: q('Bóng đèn có nhãn 220 V – 40 W; số đầu là hiệu điện thế cần có, số sau là công suất.', 'A bulb marked 220 V – 40 W: the first number is the voltage needed, the second the power.'),
                text: q('Nhãn 220 V – 40 W nghĩa là cắm đúng 220 V thì bóng sáng bình thường, công suất 40 W.', 'The label 220 V – 40 W means that at exactly 220 V the bulb works normally and its power is 40 W.') },
              { svg: figDim(), alt: q('Bóng ở 220 V sáng rõ, công suất 40 W; bóng ở 180 V tối hơn, công suất dưới 40 W.', 'The bulb at 220 V is bright, 40 W; at 180 V it is dimmer, under 40 W.'),
                text: q('Giờ điện yếu chỉ còn 180 V. Dòng điện qua bóng sợi đốt cũng giảm, nên bóng tối đi.', 'When the supply drops to 180 V, the current through a filament bulb drops too, so it gets dimmer.') },
              { svg: figStrip(), alt: q('Ấm 1 800 W và nồi 1 500 W cắm chung ổ nối dài chỉ chịu tối đa 2 500 W; tổng là 3 300 W.', 'A 1,800 W kettle and a 1,500 W pot share a strip with a 2,500 W limit; the total is 3,300 W.'),
                text: q('Các máy cắm chung ổ nối dài thì công suất cộng lại. Vượt mức ghi trên ổ, dây nóng lên và dễ cháy.', 'Machines on one extension strip add up their power. Above the strip’s limit, the wire heats up and may catch fire.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Điện 220 V có thể giết người. Tay ướt không chạm ổ cắm, phích cắm. Đừng làm thí nghiệm với điện trong nhà.', 'Mains at 220 V can kill. Never touch sockets or plugs with wet hands. Do not experiment with the electricity at home.') },
          { type: 'callout', kind: 'myth', text: q('“Máy cứ chạy là đúng số W trên nhãn.” Không hẳn, số đó chỉ đúng khi máy được cắm đúng số V trên nhãn.', '“A running machine always takes the watts on its label.” Not quite: that holds only at the volts on the label.') }
        ]
      },
      summary: {
        figure: { svg: figMap(), alt: q('Từ U và I tính được công suất P = U · I trong mỗi giây; nhân với thời gian t được điện năng W = P · t, đo bằng J hoặc kWh.', 'U and I give the power P = U · I for each second; times t gives the energy W = P · t in J or kWh.'),
          caption: q('Có công suất rồi, nhân thêm thời gian mới ra điện năng.', 'Once you have the power, multiply by time to get the energy.') },
        keyPoints: [
          { svg: figPUI(), alt: q('Mạch 9 V, 3 A, công suất 27 W.', 'A 9 V, 3 A circuit with 27 W.'), text: q('Công suất P = U · I, đo bằng oát (W).', 'Power P = U · I, measured in watts (W).') },
          { svg: figArea(), alt: q('Diện tích hình chữ nhật P nhân t là điện năng.', 'The area P times t is the energy.'), text: q('Điện năng W = U · I · t, đo bằng jun (J).', 'Energy W = U · I · t, measured in joules (J).') },
          { svg: figKwh(), alt: q('1 000 W trong 1 giờ là 1 kWh.', '1,000 W for 1 hour is 1 kWh.'), text: q('Mỗi số điện là 1 kWh, bằng 3,6 · 10⁶ J.', 'One meter unit is 1 kWh, or 3.6 · 10⁶ J.') },
          { svg: figLabel(), alt: q('Nhãn 220 V – 40 W.', 'The label 220 V – 40 W.'), text: q('Công suất định mức chỉ đúng ở hiệu điện thế định mức.', 'Rated power holds only at the rated voltage.') }
        ],
        links: [{ lesson: 'p9-ohm', note: q('Định luật Ohm cho con cường độ dòng điện I = U : R. Có I rồi mới tính được P = U · I.', 'Ohm’s law gives you the current I = U : R. With I you can work out P = U · I.') }]
      },
      practice: {
        questions: [
          {
            id: 'p9ep-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Bếp từ chạy ở 2 kW trong 30 phút. Khoa tính 2 · 30 = 60 rồi nói bếp đã dùng 60 kWh. Khoa sai ở đâu?', 'An induction hob runs at 2 kW for 30 minutes. Khoa works out 2 · 30 = 60 and says it used 60 kWh. What is his mistake?'),
            options: [
              { text: q('Khoa chưa đổi số phút ra giờ', 'He did not change the minutes to hours'), correct: true, feedback: q('Chữ h trong kWh là giờ, nên thời gian phải tính bằng giờ.', 'The h in kWh is hours, so the time must be in hours.') },
              { text: q('Khoa chưa đổi 2 kW ra 2 000 W', 'He did not change 2 kW to 2,000 W'), feedback: q('Kết quả tính theo kWh thì công suất để ở kW là hợp.', 'For a result in kWh, power in kW is just what you need.') },
              { text: q('Khoa phải chia công suất cho thời gian', 'He should divide the power by the time'), feedback: q('Nếu chia thì bếp chạy càng lâu lại càng ít tốn điện.', 'With division, a longer cooking time would use less electricity.') },
              { text: q('Khoa quên nhân thêm với 220 V', 'He forgot to multiply by 220 V as well'), feedback: q('Công suất đã gồm sẵn hiệu điện thế và dòng điện.', 'Power already includes the voltage and the current.') }
            ],
            explain: q('30 phút là 0,5 giờ, nên bếp chỉ dùng 2 · 0,5 = 1 kWh. Dùng 60 kWh trong nửa giờ thì vô lí.', '30 minutes is 0.5 hours, so the hob used only 2 · 0.5 = 1 kWh. Using 60 kWh in half an hour makes no sense.')
          },
          {
            id: 'p9ep-p2', type: 'numeric', kind: 'compute',
            prompt: q('Quạt nhỏ cắm vào cổng USB 5 V. Dòng điện qua quạt là 1,2 A. Công suất của quạt là bao nhiêu oát?', 'A small fan is plugged into a 5 V USB port. The current through it is 1.2 A. What is its power in watts?'),
            answer: 6, unit: q('W', 'W'),
            wrongFeedback: q('Con đã có hiệu điện thế và cường độ dòng điện. Con xem lại công thức nối hai số đó với công suất.', 'You have the voltage and the current. Look again at the formula that links them to power.'),
            explain: q('P = U · I = 5 · 1,2 = 6 W.', 'P = U · I = 5 · 1.2 = 6 W.')
          },
          {
            id: 'p9ep-p3', type: 'numeric', kind: 'compute',
            prompt: q('Máy sấy tóc chạy ở 800 W, mỗi ngày 15 phút. Sau 10 ngày, máy dùng hết bao nhiêu kWh?', 'A hair dryer runs at 800 W for 15 minutes a day. How many kWh does it use in 10 days?'),
            answer: 2, unit: q('kWh', 'kWh'),
            wrongFeedback: q('Con tìm tổng thời gian chạy trước. Nhớ đưa công suất về kW và thời gian về giờ.', 'Find the total running time first. Remember to use kW for the power and hours for the time.'),
            explain: q('Tổng thời gian là 150 phút, tức 2,5 giờ. Điện năng là 0,8 · 2,5 = 2 kWh.', 'The total time is 150 minutes, or 2.5 hours. The energy is 0.8 · 2.5 = 2 kWh.')
          },
          {
            id: 'p9ep-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Cô Lan mua ở Nhật một máy sấy tóc ghi 100 V – 1 200 W. Nếu cắm thẳng vào ổ 220 V ở nhà thì sao?', 'Ms Lan bought a hair dryer in Japan marked 100 V – 1,200 W. What if it is plugged straight into a 220 V socket at home?'),
            options: [
              { text: q('Công suất vượt xa 1 200 W, máy dễ cháy', 'Its power goes far above 1,200 W; it may burn'), correct: true, feedback: q('Hiệu điện thế tăng thì dòng điện cũng tăng, nên công suất vọt lên.', 'A higher voltage also drives a larger current, so the power shoots up.') },
              { text: q('Công suất vẫn là 1 200 W, máy chạy tốt', 'Its power stays 1,200 W; it works well'), feedback: q('Con đọc lại số đứng trước công suất trên nhãn.', 'Read again the number before the power on the label.') },
              { text: q('Công suất còn khoảng một nửa, máy yếu đi', 'Its power drops to about half; it gets weak'), feedback: q('Con thử nghĩ xem dòng điện qua dây nung thay đổi thế nào.', 'Think about how the current through the heating wire changes.') },
              { text: q('Máy không chạy, vì khác số vôn', 'It will not start, as the volts differ'), feedback: q('Dây nung không biết chọn số vôn. Có hiệu điện thế là có dòng điện.', 'A heating wire cannot choose its volts. With a voltage there is a current.') }
            ],
            explain: q('Hiệu điện thế gấp 2,2 lần thì dòng điện cũng lớn hơn nhiều, dây nung quá nóng. Đồ 100 V phải dùng bộ đổi điện đủ công suất, do người lớn lo. Con đừng cắm thử.', 'At 2.2 times the voltage the current is much larger too, and the wire overheats. A 100 V device needs a strong enough voltage converter, set up by an adult. Do not try it.')
          },
          {
            id: 'p9ep-p5', type: 'mcq', kind: 'connect',
            figure: { svg: figTwoWires(), alt: q('Nguồn 12 V nối với hai dây nung mắc song song, một dây 20 Ω và một dây 40 Ω.', 'A 12 V supply with two heating wires in parallel, one of 20 Ω and one of 40 Ω.') },
            prompt: q('Hai dây nung 20 Ω và 40 Ω cùng mắc vào nguồn 12 V. Dây nào toả nhiệt mạnh hơn?', 'Two heating wires, 20 Ω and 40 Ω, are both connected to a 12 V supply. Which one gives off heat faster?'),
            options: [
              { text: q('Dây 20 Ω, công suất gấp đôi dây 40 Ω', 'The 20 Ω wire, with twice the power of the 40 Ω one'), correct: true, feedback: q('Cùng hiệu điện thế, dây điện trở nhỏ cho dòng điện lớn gấp đôi.', 'At the same voltage, the smaller resistance lets twice the current through.') },
              { text: q('Dây 40 Ω, công suất gấp đôi dây 20 Ω', 'The 40 Ω wire, with twice the power of the 20 Ω one'), feedback: q('Con dùng định luật Ohm tìm dòng điện qua từng dây rồi mới so.', 'Use Ohm’s law to find the current in each wire, then compare.') },
              { text: q('Hai dây như nhau vì chung một nguồn điện', 'Both the same, since they share one supply'), feedback: q('Chung nguồn thì chỉ mới bằng nhau về hiệu điện thế.', 'Sharing a supply only makes the voltages equal.') },
              { text: q('Dây 20 Ω, công suất gấp bốn dây 40 Ω', 'The 20 Ω wire, with four times the power of the 40 Ω one'), feedback: q('Con tính thử dòng điện qua từng dây, rồi nhân với 12 V.', 'Work out the current in each wire, then multiply by 12 V.') }
            ],
            explain: q('Dòng điện là 12 : 20 = 0,6 A và 12 : 40 = 0,3 A. Công suất là 12 · 0,6 = 7,2 W và 12 · 0,3 = 3,6 W.', 'The currents are 12 : 20 = 0.6 A and 12 : 40 = 0.3 A. The powers are 12 · 0.6 = 7.2 W and 12 · 0.3 = 3.6 W.')
          },
          {
            id: 'p9ep-p6', type: 'mcq', kind: 'explain',
            prompt: q('Quạt chạy một lúc thì hộp động cơ ấm lên, dù quạt không dùng để sưởi. Vì sao?', 'After a fan has run for a while, its motor housing gets warm, though a fan is not a heater. Why?'),
            options: [
              { text: q('Một phần điện năng thành nhiệt, không thành cơ năng', 'Part of the electrical energy becomes heat, not motion'), correct: true, feedback: q('Phần nhiệt ấy là hao phí, vì con chỉ cần cánh quạt quay.', 'That heat is wasted, since you only want the blades to turn.') },
              { text: q('Cơ năng của cánh quạt bị mất hẳn khi gặp không khí', 'The energy of the blades vanishes when they meet the air'), feedback: q('Năng lượng không tự mất, chỉ đổi từ dạng này sang dạng khác.', 'Energy never vanishes; it only changes from one kind to another.') },
              { text: q('Quạt hút hơi nóng trong phòng rồi giữ lại ở động cơ', 'The fan draws in warm room air and keeps it in the motor'), feedback: q('Nếu vậy thì động cơ không thể ấm hơn không khí trong phòng.', 'Then the motor could never get warmer than the room air.') },
              { text: q('Động cơ nhận thêm nhiều điện năng hơn lượng công tơ đếm', 'The motor gets more electrical energy than the meter counts'), feedback: q('Mọi điện năng vào quạt đều đi qua công tơ.', 'All the electrical energy for the fan goes through the meter.') }
            ],
            explain: q('Điện năng vào quạt chia thành cơ năng làm quay cánh và nhiệt ở động cơ. Nếu động cơ nóng rát hay có mùi khét, con nhờ người lớn ngắt điện.', 'The energy going into a fan splits into motion of the blades and heat in the motor. If the motor gets very hot or smells burnt, ask an adult to cut the power.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng oát và kWh để tính cho chính nhà mình. Số liệu trong các câu là giả sử.', 'Use watts and kWh for a home like yours. The numbers in these questions are made up.'),
        questions: [
          {
            id: 'p9ep-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: figReadings(), alt: q('Công tơ ngày 1 chỉ 3 480 kWh, ngày 11 chỉ 3 560 kWh.', 'The meter shows 3,480 kWh on day 1 and 3,560 kWh on day 11.') },
            prompt: q('An ghi số công tơ vào sáng ngày 1 và sáng ngày 11. Nếu nhà An cứ dùng điện đều như vậy, 30 ngày sẽ hết khoảng bao nhiêu?', 'An writes down the meter on the morning of day 1 and of day 11. If the family keeps using electricity at this rate, about how much will 30 days take?'),
            options: [
              { text: q('240 kWh', '240 kWh'), correct: true, feedback: q('Con đã tìm điện dùng trong 10 ngày rồi nhân ba.', 'You found the use for 10 days and multiplied by three.') },
              { text: q('80 kWh', '80 kWh'), feedback: q('Con xem lại số này ứng với bao nhiêu ngày.', 'Check how many days this number covers.') },
              { text: q('2 400 kWh', '2,400 kWh'), feedback: q('Con xem lại từ ngày 1 đến ngày 11 là mấy ngày.', 'Check how many days there are from day 1 to day 11.') },
              { text: q('10 680 kWh', '10,680 kWh'), feedback: q('Số trên công tơ gồm cả điện dùng từ những năm trước.', 'The number on the meter includes electricity from past years.') }
            ],
            explain: q('Trong 10 ngày nhà An dùng 3 560 − 3 480 = 80 kWh. Vậy 30 ngày dùng khoảng 80 · 3 = 240 kWh.', 'In 10 days they used 3,560 − 3,480 = 80 kWh. So 30 days take about 80 · 3 = 240 kWh.')
          },
          {
            id: 'p9ep-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Bóng 60 W ở nhà con bật 4 giờ mỗi ngày. Bóng LED 10 W sáng ngang thế, giá 36 000 đồng. Giả sử mỗi kWh giá 3 000 đồng. Sau bao lâu tiền điện bớt đi đủ bù tiền mua?', 'A 60 W bulb at home is on 4 hours a day. An equally bright 10 W LED costs 36,000 dong. Suppose each kWh costs 3,000 dong. How soon do the savings pay for it?'),
            options: [
              { text: q('Khoảng 2 tháng', 'About 2 months'), correct: true, feedback: q('Mỗi tháng nhà con bớt được 18 000 đồng.', 'Your family saves 18,000 dong each month.') },
              { text: q('Khoảng 10 ngày', 'About 10 days'), feedback: q('Con xem lại mỗi ngày đèn bật mấy giờ.', 'Check how many hours a day the lamp is on.') },
              { text: q('Khoảng 8 tháng', 'About 8 months'), feedback: q('Con đã nhân với số giờ bật đèn mỗi ngày chưa?', 'Did you multiply by the hours the lamp is on each day?') },
              { text: q('Khoảng 10 tháng', 'About 10 months'), feedback: q('Tiền bớt đi tính từ chỗ chênh giữa hai bóng, không phải từ riêng bóng LED.', 'The saving comes from the difference between the two bulbs, not from the LED alone.') }
            ],
            explain: q('Công suất giảm 50 W. Mỗi ngày bớt 0,05 · 4 = 0,2 kWh, tức 600 đồng. Vậy cần 36 000 : 600 = 60 ngày.', 'The power drops by 50 W. Each day saves 0.05 · 4 = 0.2 kWh, or 600 dong. So it takes 36,000 : 600 = 60 days.')
          },
          {
            id: 'p9ep-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Muốn đỡ tốn điện, bố định đổi ấm 2 000 W lấy ấm 1 000 W. Mỗi lần nhà con vẫn đun chừng ấy nước đến sôi. Đổi như vậy có đỡ điện không?', 'To save electricity, Dad plans to swap a 2,000 W kettle for a 1,000 W one. You will still boil the same amount of water each time. Does this save electricity?'),
            options: [
              { text: q('Không đỡ, vì ấm yếu hơn phải đun lâu hơn', 'No, because the weaker kettle must run longer'), correct: true, feedback: q('Nước vẫn cần chừng ấy nhiệt mới sôi.', 'The water still needs the same heat to boil.') },
              { text: q('Đỡ một nửa, vì số oát chỉ còn một nửa', 'Yes, by half, because the watts are halved'), feedback: q('Con mới so số oát. Con xem thời gian đun có giữ nguyên không.', 'You compared only the watts. Does the boiling time stay the same?') },
              { text: q('Đỡ một nửa, vì nước sôi nhanh gấp đôi', 'Yes, by half, because it boils twice as fast'), feedback: q('Mỗi giây ấm 1 000 W đưa vào nước ít nhiệt hơn.', 'Each second a 1,000 W kettle gives the water less heat.') },
              { text: q('Tốn gấp đôi, vì phải đun lâu gấp đôi', 'It uses double, because it runs twice as long'), feedback: q('Con mới so thời gian. Con xem công suất có giữ nguyên không.', 'You compared only the time. Does the power stay the same?') }
            ],
            explain: q('Công suất giảm một nửa nhưng thời gian dài khoảng gấp đôi, nên P · t gần như cũ. Đun lâu còn mất thêm chút nhiệt ra ngoài. Muốn đỡ điện, con đun vừa đủ nước cần dùng.', 'The power halves but the time about doubles, so P · t hardly changes. Slow boiling even loses a bit more heat. To save, boil only the water you need.')
          },
          {
            id: 'p9ep-a4', type: 'open', kind: 'explain',
            prompt: q('Em con hỏi “công suất với điện năng khác gì nhau?”. Con trả lời bằng hai, ba câu, có đơn vị và một ví dụ ở nhà.', 'A younger child asks, “How are power and energy different?” Answer in two or three sentences, with units and an example from home.'),
            points: [
              q('Công suất P = U · I cho biết mỗi giây dùng bao nhiêu điện năng, đo bằng W hoặc kW', 'Power P = U · I tells how much energy is used each second, in W or kW'),
              q('Điện năng W = P · t = U · I · t là tổng đã dùng, đo bằng J hoặc kWh', 'Energy W = P · t = U · I · t is the total used, in J or kWh'),
              q('Ví dụ có cả số oát lẫn thời gian chạy', 'The example has both the watts and the running time')
            ],
            model: q('Công suất cho biết máy dùng điện nhanh hay chậm, đo bằng oát. Điện năng là tổng đã dùng, đo bằng jun hoặc kWh, và phụ thuộc cả thời gian. Ví dụ tủ lạnh nhà em có công suất nhỏ hơn máy sấy, nhưng ngày nào cũng chạy nhiều giờ nên tốn nhiều điện năng hơn.',
              'Power tells how fast a machine uses electricity, in watts. Energy is the total used, in joules or kWh, and it also depends on time. Our fridge has less power than the hair dryer, but it runs for many hours every day, so it uses more energy.'),
            explain: q('P = U · I tính cho mỗi giây. W = P · t tính cho cả thời gian chạy.', 'P = U · I is for each second. W = P · t is for the whole running time.')
          }
        ],
        mission: q('Tối nay con nhìn số trên công tơ và ghi lại, đúng giờ này ngày mai ghi lần nữa rồi trừ. Con chỉ nhìn, không chạm vào công tơ. Công tơ treo cao thì nhờ bố mẹ đọc.', 'Tonight look at the meter and write down the number. Do it again at the same time tomorrow and subtract. Only look, never touch the meter. If it is high up, ask your parents to read it.')
      },
      review: {
        cards: [
          { id: 'p9ep-r1', front: q('Công thức tính năng lượng điện và đơn vị chuẩn?', 'Formula and SI unit for electrical energy?'), back: q('W = U · I · t, đơn vị chuẩn là jun (J).', 'W = U · I · t, SI unit is joule (J).') },
          { id: 'p9ep-r2', front: q('Công thức tính công suất điện và đơn vị chuẩn?', 'Formula and SI unit for electric power?'), back: q('P = U · I, đơn vị chuẩn là oát (W).', 'P = U · I, SI unit is watt (W).') },
          { id: 'p9ep-r3', front: q('Công suất điện định mức là gì?', 'What is rated electric power?'), back: q('Là công suất mà thiết bị tiêu thụ khi hoạt động bình thường ở hiệu điện thế định mức.', 'The power an appliance consumes when operating normally at its rated voltage.') },
          { id: 'p9ep-r4', front: q('Mỗi số đếm trên công tơ điện tương ứng với bao nhiêu jun?', 'How many joules equal one unit on an electric meter?'), back: q('1 số đếm = 1 kWh = 3,6 · 10⁶ J.', '1 meter unit = 1 kWh = 3.6 · 10⁶ J.') },
          { id: 'p9ep-r5', front: q('kWh là đơn vị của đại lượng nào?', 'Which quantity is measured in kWh?'), back: q('Là đơn vị đo năng lượng điện (điện năng), không phải công suất điện.', 'Electrical energy, not electric power.') },
          { id: 'p9ep-r6', front: q('Hai cách chính để tiết kiệm điện năng theo W = P · t?', 'Two main ways to save electrical energy via W = P · t?'), back: q('Tắt máy khi không dùng (giảm t). Chọn máy cần ít công suất hơn mà vẫn làm xong việc trong cùng thời gian (giảm P).', 'Switch off what you do not use (lower t). Choose a machine that needs less power to do the same job in the same time (lower P).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
