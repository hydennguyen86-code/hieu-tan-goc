/* p9-power-bank — Sạc dự phòng có được mang lên máy bay?
 * Liên môn: KHTN 9 (Bài 13: Năng lượng của dòng điện và công suất điện, KNTT tr. 64–66)
 *         × Toán 9 (Bài 6: Bất phương trình bậc nhất một ẩn, KNTT).
 * Nguồn quy định và an toàn (đều đọc ngày 2026-12-25; hình tự vẽ, không chép chữ hay hình):
 * - Cục Hàng không Việt Nam, Chỉ thị 3557/CT-CHK ngày 24/06/2026, hiệu lực 01/07/2026. Đọc toàn văn qua bản đăng lại của LuatVietnam
 *   (chưa thấy bản trên trang của Cục): https://luatvietnam.vn/giao-thong/chi-thi-3557-ct-chk-2026-dam-bao-an-toan-van-chuyen-sac-du-phong-trong-hanh-ly-hanh-khach-438547-d1.html
 *   Tối đa 2 cục, xách tay, không quá 100 Wh; trên 100 đến 160 Wh phải được hãng chấp thuận trước; không sạc lại, không dùng để sạc máy khác,
 *   lấy ra để chỗ dễ quan sát; bảo vệ riêng từng cục. Chỉ thị KHÔNG có điều nào nói về nhãn mờ.
 * - IATA, DGR ấn bản 68, "Principaux changements" mục 2.3.1.4 và 2.3.5.8 (chỉ đọc bản tóm tắt thay đổi, không đọc trọn DGR): từ 01/01/2027 hành khách
 *   không được mang sạc dự phòng lithium-ion trên 100 Wh, tối đa 2 cục.
 *   https://www.iata.org/contentassets/9dece0d6bb3c41d2bd95456b18215908/dgr-68-fr-significant-changes.pdf
 * - IATA, Guidance to Operators – Power Banks, 31/03/2026 (đọc phần đầu, đến mục Operator Approval): mức 100–160 Wh không đưa vào ấn bản 68.
 *   https://www.iata.org/contentassets/90f8038b0eea42069554b2f4530f49ea/guidance-to-operators---power-banks.pdf
 * - IATA, Passengers Travelling with Lithium Batteries, 31/03/2026 (đọc trang 1–4): Wh = Ah × V; không kiểm được số Wh thì hãng có thể không cho mang.
 *   https://www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/passengers_travelling_with_lithium_batteries.pdf
 * - FAA, PackSafe – Lithium Batteries (cập nhật 11/08/2026): pin nóng, phồng, bốc khói thì báo ngay phi hành đoàn; pin hỏng không được mang.
 *   https://www.faa.gov/hazmat/packsafe/lithium-batteries
 * - NFPA, Lithium-Ion Battery Safety: ngừng dùng khi có mùi lạ, nóng quá, phồng; không bỏ thùng rác. https://www.nfpa.org/education-and-research/home-fire-safety/lithium-ion-batteries
 * - US EPA, Used Lithium-Ion Batteries: đem tới điểm thu gom riêng. https://www.epa.gov/recycle/used-lithium-ion-batteries
 * Các câu hỏi không phụ thuộc chỗ hai quy định khác nhau (sạc dự phòng trên 100 đến 160 Wh).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', LINE = '#334155', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function L(x, y, vi, en, fill, anchor) { return T(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function rect(x, y, w, h, fill, stroke, rx, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 10 : rx) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"' + (more || '') + '/>'; }
  function path(d, stroke, width, fill, more) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + (width || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function tick(cx, cy, k) { return path('M' + (cx - 11 * k) + ',' + cy + ' l' + 8 * k + ',' + 9 * k + ' l' + 15 * k + ',' + -18 * k, GREEN, 6); }
  function cross(cx, cy, r) { return path('M' + (cx - r) + ',' + (cy - r) + ' l' + 2 * r + ',' + 2 * r + ' M' + (cx + r) + ',' + (cy - r) + ' l' + -2 * r + ',' + 2 * r, RED, 6); }
  /** A power bank: a case, a socket on top and four lamps at the bottom. */
  function bank(x, y, w, h, fill, stroke) {
    var s = '<g class="bank">' + rect(x + w / 2 - 14, y - 9, 28, 12, '#94a3b8', LINE, 3) + rect(x, y, w, h, fill, stroke, 14);
    for (var i = 0; i < 4; i++) s += '<circle cx="' + (x + w / 2 - 18 + 12 * i) + '" cy="' + (y + h - 10) + '" r="3.5" fill="' + (i < 3 ? '#22c55e' : '#cbd5e1') + '"/>';
    return s + '</g>';
  }
  /** One cell lying down, plus end on the right. */
  function cell(x, y, w, h) { return '<g class="cell">' + rect(x + w, y + h / 2 - 9, 9, 18, '#94a3b8', LINE, 2) + rect(x, y, w, h, '#dcfce7', GREEN, 8) + '</g>'; }

  /* ---------- Hook ---------- */
  function figHook() {
    function one(x, name, vi, en, fill, stroke) { return L(x + 85, 26, name, name) + bank(x, 48, 170, 174, fill, stroke) + L(x + 85, 90, '16 000 mAh', '16,000 mAh') + L(x + 85, 154, vi, en); }
    return card(one(20, 'A', '3,7 V', '3.7 V', '#dbeafe', BLUE) + one(210, 'B', '7,4 V', '7.4 V', '#fef3c7', AMBER), 236);
  }

  /* ---------- Why: from mAh to Wh ---------- */
  /* Four equal parts of charge on both sides; at twice the voltage each part carries two blocks of energy. */
  function figCharge() {
    function side(x, vi, en, k) {
      var s = rect(x, 14, 176, 176, '#ffffff', '#94a3b8', 12) + L(x + 88, 46, vi, en);
      for (var i = 0; i < 4; i++) {
        var cx = x + 28 + 40 * i;
        s += '<circle class="charge" cx="' + cx + '" cy="166" r="13" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.5"/>';
        for (var j = 0; j < k; j++) s += '<rect class="energy" x="' + (cx - 11) + '" y="' + (128 - 25 * j) + '" width="22" height="21" rx="4" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>';
      }
      return s;
    }
    return card(side(16, '3,7 V', '3.7 V', 1) + side(208, '7,4 V', '7.4 V', 2), 204);
  }
  function figFormula() {
    return card(rect(170, 50, 9, 22, '#94a3b8', LINE, 2) + rect(18, 20, 154, 82, '#dcfce7', GREEN, 10) + L(95, 54, '5 000 mAh', '5,000 mAh') + arrow(194, 61, 250, 61) + L(310, 69, '5 Ah', '5 Ah', BLUE) +
      rect(24, 124, 352, 66, '#ffedd5', '#9a3412', 10) + L(200, 152, '3,7 V · 5 Ah = 18,5 Wh', '3.7 V · 5 Ah = 18.5 Wh'), 206);
  }
  function figSeries() {
    return card(path('M24,64 H50 M179,64 H214 M343,64 H376', LINE, 4) + cell(50, 34, 120, 60) + cell(214, 34, 120, 60) + L(110, 60, '3,7 V', '3.7 V') + L(274, 60, '3,7 V', '3.7 V') +
      L(200, 136, '3,7 + 3,7 = 7,4 V', '3.7 + 3.7 = 7.4 V', BLUE), 180);
  }
  function figParallel() {
    return card(path('M24,83 H70 M110,47 H70 V119 H110 M299,47 H330 V119 H299 M330,83 H376', LINE, 4) + cell(110, 17, 180, 60) + cell(110, 89, 180, 60) + L(200, 43, '2 000 mAh', '2,000 mAh') + L(200, 115, '2 000 mAh', '2,000 mAh') +
      L(200, 182, '2 000 + 2 000 = 4 000 mAh', '2,000 + 2,000 = 4,000 mAh', BLUE), 224);
  }
  /* Q axis: x = 40 + 0.008 Q, so 40 000 mAh is at 360 */
  function figInequality() {
    var x = Math.round((40 + 0.008 * 100000 / 3.7) * 10) / 10;
    return card(L(200, 34, '3,7 · Q / 1 000 ≤ 100', '3.7 · Q / 1,000 ≤ 100') + arrow(40, 104, 384, 104, '#94a3b8', 4) + path('M40,104 H' + x, GREEN, 10, null, ' class="solution"') +
      '<circle class="limit" cx="' + x + '" cy="104" r="9" fill="' + GREEN + '"/>' + path('M40,92 V116', LINE, 3) + L(40, 146, '0', '0') + L(x, 146, '27 027 mAh', '27,027 mAh', GREEN), 184);
  }

  /* ---------- Why: on the plane ---------- */
  /* Gauge: x = 30 + 1.7 Wh */
  function gx(wh) { return Math.round((30 + 1.7 * wh) * 10) / 10; }
  function zones(y, h) {
    function z(a, b, fill, stroke, id) { return '<rect data-zone="' + id + '" x="' + gx(a) + '" y="' + y + '" width="' + (gx(b) - gx(a)).toFixed(1) + '" height="' + h + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
    return z(0, 100, '#dcfce7', GREEN, 'ok') + z(100, 160, '#fef3c7', AMBER, 'approve') + z(160, 200, '#fee2e2', RED, 'ban');
  }
  function figGauge() {
    return card(T(115, 36, 'tự mang', 'just take it', { size: 22, weight: 700, fill: GREEN }) + T(251, 36, 'hỏi hãng', 'ask airline', { size: 22, weight: 700, fill: AMBER }) + T(351, 36, 'không', 'no', { size: 22, weight: 700, fill: RED }) +
      zones(76, 52) + tick(113, 102, 1) + L(251, 110, '?', '?', AMBER) + cross(336, 102, 11) + L(30, 158, '0', '0') + L(200, 158, '100 Wh', '100 Wh') + L(302, 158, '160', '160'), 176);
  }
  function backpack(x, y) {
    return path('M' + (x + 45) + ',' + (y + 12) + ' C' + (x + 45) + ',' + (y - 22) + ' ' + (x + 105) + ',' + (y - 22) + ' ' + (x + 105) + ',' + (y + 12), LINE, 6) + rect(x, y + 8, 150, 128, '#dbeafe', BLUE, 26);
  }
  function pouch(x, y) { return '<g class="pouch">' + bank(x + 9, y + 18, 34, 56, '#ffffff', LINE).replace(/<circle[^>]*>/g, '') + rect(x, y, 52, 82, '#ffffff', AMBER, 6, ' fill-opacity="0.35" stroke-dasharray="6 4"') + '</g>'; }
  function figPacking() {
    var suitcase = path('M272,34 V18 H320 V34', LINE, 6) + rect(226, 34, 140, 118, '#e2e8f0', LINE, 12) + path('M250,34 V152 M342,34 V152', '#94a3b8', 4) + '<circle cx="250" cy="158" r="7" fill="' + LINE + '"/><circle cx="342" cy="158" r="7" fill="' + LINE + '"/>' + bank(278, 64, 36, 60, '#ffffff', LINE).replace(/<circle[^>]*>/g, '');
    return card(backpack(30, 24) + pouch(46, 52) + pouch(112, 52) + tick(180, 40, 1) + suitcase + cross(296, 94, 34) + L(105, 192, 'xách tay', 'carry-on', GREEN) + L(296, 192, 'ký gửi', 'checked bag', RED), 226);
  }
  function figCabin() {
    var phone = rect(262, 74, 48, 84, '#1e293b', LINE, 9) + rect(268, 82, 36, 64, '#bfdbfe', '#bfdbfe', 3);
    var cable = path('M133,57 C133,22 286,22 286,70', '#64748b', 5, null, ' stroke-dasharray="9 8"');
    return card(rect(24, 158, 352, 16, '#cbd5e1', LINE, 6) + path('M60,174 V210 M340,174 V210', LINE, 6) + cable + bank(98, 68, 70, 90, '#fef3c7', AMBER) + phone + cross(210, 33, 14), 218);
  }
  function figHeat() {
    var heat = [270, 300, 330].map(function (x) { return path('M' + x + ',58 c-10,-12 10,-20 0,-34', RED, 4); }).join('');
    return card(rect(30, 84, 140, 44, '#dcfce7', GREEN, 8) + rect(170, 97, 10, 18, '#94a3b8', LINE, 2) + path('M230,84 Q300,48 370,84 V128 Q300,164 230,128 Z', RED, 3, '#fee2e2') + rect(370, 97, 10, 18, '#94a3b8', LINE, 2) + heat +
      L(100, 188, 'bình thường', 'normal', GREEN) + L(300, 188, 'phồng, nóng', 'swollen, hot', RED), 224);
  }

  /* ---------- Summary ---------- */
  function figSummary() {
    return card(bank(24, 28, 150, 92, '#dbeafe', BLUE) + L(99, 74, 'V, mAh', 'V, mAh') + arrow(186, 74, 262, 74) + rect(276, 42, 100, 62, '#ffedd5', '#9a3412', 10) + L(326, 81, 'Wh', 'Wh') +
      L(326, 150, 'so mức', 'compare', INK) + arrow(262, 112, 262, 184) +
      zones(196, 40) + L(200, 264, '100', '100') + L(302, 264, '160', '160') +
      arrow(115, 244, 115, 300) + arrow(251, 244, 251, 300) + arrow(342, 244, 342, 300) +
      T(100, 332, 'tối đa 2 cục', 'at most 2', { size: 22, weight: 700, fill: GREEN }) + T(251, 332, 'hỏi hãng', 'ask airline', { size: 22, weight: 700, fill: AMBER }) + T(351, 332, 'không', 'no', { size: 22, weight: 700, fill: RED }), 372);
  }
  function figKpFormula() { return card(bank(16, 36, 126, 110, '#dbeafe', BLUE) + L(79, 88, 'V, mAh', 'V, mAh') + arrow(154, 90, 188, 90) + rect(198, 56, 188, 68, '#ffedd5', '#9a3412', 10) + L(292, 98, 'V · Ah = Wh', 'V · Ah = Wh'), 172); }

  /* ---------- Figures of questions ---------- */
  function figCamera() {
    return card(rect(60, 58, 190, 104, '#e2e8f0', LINE, 16) + rect(92, 40, 60, 18, '#cbd5e1', LINE, 5) + '<circle cx="138" cy="110" r="38" fill="#ffffff" stroke="' + LINE + '" stroke-width="4"/><circle cx="138" cy="110" r="22" fill="#93c5fd" stroke="' + LINE + '" stroke-width="3"/>' +
      rect(262, 44, 112, 132, '#dcfce7', GREEN, 10) + L(318, 84, '14,4 V', '14.4 V') + L(318, 146, 'Q mAh', 'Q mAh'), 200);
  }
  function figRewire() {
    var small = function (x, y) { return cell(x, y, 52, 34); };
    return card(path('M14,87 H26 M87,87 H105 M166,87 H180', LINE, 4) + small(26, 70) + small(105, 70) + arrow(190, 87, 226, 87) +
      path('M234,87 H254 M276,57 H254 V117 H276 M337,57 H362 V117 H337 M362,87 H386', LINE, 4) + small(276, 40) + small(276, 100) + L(97, 172, 'nối tiếp', 'in series') + L(308, 172, 'song song', 'in parallel'), 208);
  }

  KL.registerLesson({
    id: 'p9-power-bank',
    version: 2,
    minutes: 30,
    summary: q(
      'Hai cục sạc dự phòng cùng ghi 16 000 mAh. Vì sao một cục được tự mang lên máy bay, còn cục kia thì không?',
      'Two power banks both say 16,000 mAh. Why can you simply take one on a plane, but not the other?'
    ),
    terms: [
      { vi: 'oát-giờ (Wh)', en: 'watt-hour (Wh)', note: q('đơn vị đo năng lượng điện: 1 Wh = 1 W · 1 h = 3 600 J', 'unit of electrical energy: 1 Wh = 1 W · 1 h = 3,600 J') },
      { vi: 'miliampe-giờ (mAh)', en: 'milliamp-hour (mAh)', note: q('cho biết pin đưa ra được bao nhiêu điện tích; phải nhân với số V mới ra năng lượng', 'tells how much charge a battery can deliver; multiply by the voltage to get energy') },
      { vi: 'hiệu điện thế của bộ pin (U)', en: 'battery voltage (U)', note: q('một lõi lithium-ion thường ghi 3,6 V hoặc 3,7 V; hai lõi 3,7 V nối tiếp thành 7,4 V', 'one lithium-ion cell is usually marked 3.6 V or 3.7 V; two 3.7 V cells in series make 7.4 V') },
      { vi: 'bất phương trình bậc nhất', en: 'linear inequality', note: q('ở đây có dạng a·Q ≤ b, dùng để tìm dung lượng lớn nhất còn trong giới hạn', 'here a·Q ≤ b, used to find the largest capacity within the limit') },
      { vi: 'IATA', en: 'IATA', note: q('Hiệp hội Vận tải Hàng không Quốc tế, nơi ra quy định về hàng nguy hiểm mà các hãng bay dùng', 'International Air Transport Association; airlines use its rules on dangerous goods') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Quy định pin dự phòng lên máy bay và cách đổi ra Wh', 'Power-bank flight rules and converting to Wh'), url: 'https://www.youtube.com/watch?v=r5Ag6Law8BA' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Wh và mAh là gì? Cách đổi mAh sang Wh', 'What are Wh and mAh? Converting mAh to Wh'), url: 'https://www.youtube.com/watch?v=PYgj1eNEAn4' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Sạc 20 000 mAh bằng bao nhiêu Wh, có được mang lên máy bay?', 'How many Wh is a 20,000 mAh pack, and can it fly?'), url: 'https://www.youtube.com/watch?v=eolTDJ4K3qA' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đổi mAh sang Wh cho pin lithium (tiếng Anh)', 'Converting mAh to Wh for lithium batteries (English)'), url: search('convert mAh to Wh lithium battery airplane limit 100Wh') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Quy định mang sạc dự phòng lên máy bay (tiếng Anh)', 'Power bank airline safety rules 100 Wh (English)'), url: search('IATA power bank 100Wh carry on rule explained') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Nhà con sắp đi máy bay. Trên bàn có hai cục sạc dự phòng đều ghi 16 000 mAh. Cục A ghi thêm 3,7 V. Cục B có hai lõi nối tiếp nên ghi 7,4 V.',
          'Your family is about to fly. Two power banks on the table both say 16,000 mAh. Bank A also says 3.7 V. Bank B has two cells in series, so it says 7.4 V.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Hai cục sạc dự phòng cùng ghi 16 000 mAh. Cục A ghi 3,7 V, cục B ghi 7,4 V.', 'Two power banks both marked 16,000 mAh. Bank A says 3.7 V, bank B says 7.4 V.')
        },
        prompt: q('Cục sạc không quá 100 Wh thì được tự mang lên máy bay. Con đoán mấy cục được tự mang?', 'A bank of at most 100 Wh may simply be taken on board. How many of these two qualify?'),
        options: [
          { text: q('Cả hai cục', 'Both of them') },
          { text: q('Chỉ một cục', 'Only one') },
          { text: q('Không cục nào', 'Neither one') }
        ],
        answer: 1,
        reveal: q(
          'Chỉ cục A. Số Wh là năng lượng, bằng số V nhân số mAh rồi chia cho 1 000. Cục A có 3,7 · 16 000 / 1 000 = 59,2 Wh. Cục B có 7,4 · 16 000 / 1 000 = 118,4 Wh, vượt 100 Wh dù số mAh y hệt.',
          'Only bank A. Wh is energy: volts times mAh, divided by 1,000. Bank A has 3.7 · 16,000 / 1,000 = 59.2 Wh. Bank B has 7.4 · 16,000 / 1,000 = 118.4 Wh, above 100 Wh with the very same mAh.'
        )
      },
      explore: {
        intro: q(
          'Có hai trò, mỗi trò sáu bộ pin. Con tính nháp số Wh = V · mAh / 1 000, đoán trước, rồi thước đo mới hiện kết quả. Chỉ lần đoán đầu tiên được tính.',
          'There are two games with six batteries each. Work out Wh = V · mAh / 1,000 on paper and guess; only then does the gauge show the result. Only your first guess counts.'
        ),
        widget: 'p9-power-bank/power-bank-check',
        tasks: [
          { id: 'predict-label', auto: true, text: q('Trò Xếp mức Wh: đoán đúng ngay lần đầu ở 4 bộ pin.', 'Game Find the level: get 4 batteries right on your first guess.') },
          { id: 'predict-max-mah', auto: true, text: q('Trò Chọn cỡ lớn nhất: đoán đúng ngay lần đầu ở 4 bộ pin.', 'Game Pick the largest: get 4 batteries right on your first guess.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ mAh sang Wh', 'From mAh to Wh'),
            items: [
              {
                svg: figCharge(),
                alt: q('Hai bên đều có bốn phần điện tích. Bên 3,7 V mỗi phần mang một khối năng lượng, bên 7,4 V mỗi phần mang hai khối.', 'Both sides have four parts of charge. At 3.7 V each part carries one block of energy, at 7.4 V each carries two.'),
                text: q('Số mAh cho biết có bao nhiêu điện tích. Số V cho biết mỗi phần điện tích mang nhiều hay ít năng lượng.', 'The mAh tells how much charge there is. The voltage tells how much energy each part of the charge carries.')
              },
              {
                svg: figFormula(),
                alt: q('Pin điện thoại 5 000 mAh đổi thành 5 Ah, rồi 3,7 V nhân 5 Ah bằng 18,5 Wh.', 'A 5,000 mAh phone battery becomes 5 Ah, then 3.7 V times 5 Ah is 18.5 Wh.'),
                text: q('Con đã biết W = U·I·t. Số mAh chính là I·t, nên đổi ra Ah rồi nhân với số V thì được Wh.', 'You know W = U·I·t. The mAh figure is I·t, so change it to Ah and multiply by the voltage to get Wh.')
              },
              {
                svg: figSeries(),
                alt: q('Hai lõi pin 3,7 V nối đuôi nhau, cả bộ có 7,4 V.', 'Two 3.7 V cells joined end to end give 7.4 V.'),
                text: q('Hai lõi giống nhau mắc nối tiếp thì số V cộng lại, còn số mAh vẫn như một lõi.', 'With two equal cells in series the voltages add up, while the mAh stays that of one cell.')
              },
              {
                svg: figParallel(),
                alt: q('Hai lõi pin 2 000 mAh mắc song song, cả bộ có 4 000 mAh.', 'Two 2,000 mAh cells in parallel give 4,000 mAh.'),
                text: q('Mắc song song thì ngược lại, số mAh cộng lại, còn số V vẫn như một lõi.', 'In parallel it is the other way round: the mAh add up, while the voltage stays that of one cell.')
              },
              {
                svg: figInequality(),
                alt: q('Bất phương trình 3,7 nhân Q chia 1 000 không quá 100; trên trục Q, phần nghiệm chạy từ 0 đến 27 027 mAh.', 'The inequality 3.7 times Q over 1,000 at most 100; on the Q axis the solutions run from 0 to 27,027 mAh.'),
                text: q('Biết số V, con giải W ≤ 100 là ra số mAh lớn nhất. Chia cho số dương nên dấu ≤ giữ nguyên.', 'Knowing the voltage, solve W ≤ 100 to find the largest mAh. We divide both sides by a positive number, so ≤ stays.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q('Nhãn thường có vài số V. Con lấy số V đi cùng số mAh của lõi pin, đừng lấy số 5 V của cổng ra.', 'A label often shows several voltages. Use the one next to the cell’s mAh, not the 5 V of the output port.')
          },
          {
            type: 'check',
            question: {
              id: 'p9pb-w1',
              type: 'mcq',
              prompt: q('Cục X ghi 22 000 mAh, 3,7 V. Cục Y ghi 9 500 mAh, 14,8 V. Theo mức 100 Wh, con được tự mang cục nào?', 'Bank X says 22,000 mAh, 3.7 V. Bank Y says 9,500 mAh, 14.8 V. By the 100 Wh limit, which may you simply take?'),
              options: [
                { text: q('Chỉ cục X', 'Only bank X'), correct: true, feedback: q('X có 81,4 Wh, còn Y tới 140,6 Wh.', 'X holds 81.4 Wh, while Y holds 140.6 Wh.') },
                { text: q('Chỉ cục Y', 'Only bank Y'), feedback: q('Con mới so số mAh. Con nhân thêm số V của từng cục rồi so lại.', 'You compared only the mAh. Multiply each by its voltage and compare again.') },
                { text: q('Cả X và Y', 'Both X and Y'), feedback: q('Con tính riêng số Wh của từng cục, nhớ dùng đúng số V ghi trên cục đó.', 'Work out the Wh of each bank separately, using the voltage printed on that bank.') },
                { text: q('Không cục nào', 'Neither one'), feedback: q('Có thể con đã quên chia cho 1 000 hoặc lấy nhầm số V. Con tính lại từng cục.', 'You may have forgotten to divide by 1,000 or used the wrong voltage. Work out each one again.') }
              ],
              explain: q('X: 3,7 · 22 000 / 1 000 = 81,4 Wh. Y: 14,8 · 9 500 / 1 000 = 140,6 Wh. Cục ít mAh hơn lại chứa nhiều năng lượng hơn.', 'X: 3.7 · 22,000 / 1,000 = 81.4 Wh. Y: 14.8 · 9,500 / 1,000 = 140.6 Wh. The bank with fewer mAh holds more energy.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Cứ dưới 20 000 mAh là mang được.” Chưa chắc. Nhìn mỗi số mAh thì chưa biết cục sạc chứa bao nhiêu năng lượng.', '“Anything under 20,000 mAh is fine.” Not always. The mAh alone does not tell how much energy a bank holds.')
          },
          {
            type: 'chain',
            title: q('Mang lên máy bay thế nào cho đúng', 'Taking it on a plane the right way'),
            items: [
              {
                svg: figHeat(),
                alt: q('Bên trái là lõi pin phẳng bình thường. Bên phải là lõi pin phồng lên và toả nóng.', 'On the left a normal flat cell. On the right a cell that has swollen and gives off heat.'),
                text: q('Lõi pin bị móp, bị chập hoặc sạc quá mức có thể tự nóng rất nhanh rồi cháy. Nhiều Wh thì cháy mạnh hơn.', 'A crushed, short-circuited or overcharged cell can heat itself up very fast and catch fire. More Wh means a bigger fire.')
              },
              {
                svg: figGauge(),
                alt: q('Thước từ 0 đến 200 Wh có ba phần. Đến 100 Wh thì tự mang, trên 100 đến 160 Wh phải hỏi hãng, trên 160 Wh thì không được mang.', 'A scale from 0 to 200 Wh in three parts. Up to 100 Wh you may just take it, above 100 up to 160 Wh you must ask the airline, above 160 Wh is not allowed.'),
                text: q('Ở Việt Nam, đến 100 Wh thì tự mang, trên 100 đến 160 Wh phải được hãng đồng ý, hơn nữa thì không.', 'In Vietnam, up to 100 Wh you may just take it; above 100 up to 160 Wh the airline must agree; more is not allowed.')
              },
              {
                svg: figPacking(),
                alt: q('Ba lô xách tay có hai cục sạc, mỗi cục trong một túi riêng, có dấu đúng. Vali ký gửi có cục sạc bị gạch chéo.', 'A carry-on backpack holds two banks, each in its own pouch, with a tick. A checked suitcase with a bank is crossed out.'),
                text: q('Mỗi người mang tối đa 2 cục trong hành lý xách tay. Mỗi cục để một túi riêng để các cực không bị chập.', 'Each person may take at most 2, in carry-on bags. Keep each in its own pouch so the contacts cannot short-circuit.')
              },
              {
                svg: figCabin(),
                alt: q('Trên bàn gập có một cục sạc và một điện thoại. Dây nối hai thứ bị gạch chéo.', 'A power bank and a phone lie on a tray table. The cable between them is crossed out.'),
                text: q('Trên máy bay, con lấy cục sạc ra để chỗ dễ thấy. Không cắm máy khác vào, cũng không sạc lại cục sạc.', 'On board, take the bank out and keep it in plain sight. Do not charge anything from it, and do not recharge it.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Ba mức Wh trên theo Chỉ thị 3557 của Cục Hàng không Việt Nam, từ 01/07/2026. Từ 01/01/2027, IATA không cho hành khách mang sạc dự phòng trên 100 Wh. Con nhớ xem trang của hãng trước ngày bay.',
              'These levels come from Directive 3557 of Vietnam’s aviation authority, from 1 July 2026. From 1 January 2027, IATA bans passengers from taking banks above 100 Wh. Check the airline’s website before you fly.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Cục sạc phồng, móp hay nóng lạ thì ngừng dùng, báo người lớn. Đừng chọc, ép hay bỏ thùng rác. Bốc khói thì tránh xa, gọi 114.',
              'If a bank is swollen, dented or oddly hot, stop using it and tell an adult. Never pierce, press or bin it. If it smokes, get away and call 114.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Cục sạc nhỏ xíu thì bỏ vali ký gửi cũng được.” Sai. Lớn hay nhỏ, sạc dự phòng đều phải ở hành lý xách tay.', '“A tiny power bank can go in a checked suitcase.” False. Large or small, power banks belong in carry-on bags.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Từ số V và mAh trên nhãn tính ra Wh, rồi so với mức 100 và 160 Wh. Đến 100 Wh mang tối đa 2 cục, trên 100 đến 160 Wh hỏi hãng, trên 160 Wh không được mang.', 'From V and mAh on the label work out Wh, then compare with 100 and 160 Wh. Up to 100 Wh take at most 2, above 100 up to 160 Wh ask the airline, above 160 Wh is not allowed.')
        },
        keyPoints: [
          {
            svg: figKpFormula(),
            alt: q('Số V nhân số Ah ra số Wh.', 'Volts times Ah gives Wh.'),
            text: q('Đổi mAh ra Ah, nhân với số V thì được Wh.', 'Change mAh to Ah, multiply by the voltage to get Wh.')
          },
          {
            svg: figGauge(),
            alt: q('Thước Wh có mốc 100 và 160.', 'A Wh scale with marks at 100 and 160.'),
            text: q('Mua cục không quá 100 Wh thì dễ mang đi nhất.', 'A bank of at most 100 Wh is the easiest to travel with.')
          },
          {
            svg: figPacking(),
            alt: q('Hai cục sạc trong ba lô xách tay, mỗi cục một túi; không để trong vali ký gửi.', 'Two banks in a carry-on backpack, each in a pouch; none in the checked suitcase.'),
            text: q('Xách tay, tối đa 2 cục, bọc riêng, không dùng khi bay.', 'Carry-on, at most 2, packed separately, not used in flight.')
          }
        ],
        links: [
          {
            lesson: 'p9-electric-power',
            note: q('Công thức W = U·I·t ở bài đó giúp con đổi mAh sang Wh.', 'The formula W = U·I·t from that lesson lets you turn mAh into Wh.')
          },
          {
            lesson: 'm9-inequalities',
            note: q('Cách giải a·x ≤ b ở bài đó giúp con tìm số mAh lớn nhất.', 'Solving a·x ≤ b from that lesson lets you find the largest mAh.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9pb-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Một cục sạc dự phòng ghi 15 000 mAh, 3,7 V. Cục sạc chứa bao nhiêu Wh?', 'A power bank says 15,000 mAh, 3.7 V. How many Wh does it hold?'),
            answer: 55.5,
            tolerance: 0.1,
            unit: q('Wh', 'Wh'),
            wrongFeedback: q('Con đổi số mAh ra Ah trước, rồi nhân với số V.', 'First change the mAh to Ah, then multiply by the voltage.'),
            explain: q('15 000 mAh = 15 Ah. W = 3,7 · 15 = 55,5 Wh.', '15,000 mAh = 15 Ah. W = 3.7 · 15 = 55.5 Wh.')
          },
          {
            id: 'p9pb-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Có loại lõi pin lithium chỉ 3,2 V. Cục sạc dùng một lõi như thế được ghi nhiều nhất bao nhiêu mAh để không quá 100 Wh?', 'One kind of lithium cell has only 3.2 V. What is the largest mAh for a bank with one such cell to stay within 100 Wh?'),
            answer: 31250,
            unit: q('mAh', 'mAh'),
            wrongFeedback: q('Gọi dung lượng là Q (mAh). Con viết số Wh theo Q, cho không quá 100 rồi giải.', 'Call the capacity Q (mAh). Write the Wh in terms of Q, make it at most 100 and solve.'),
            explain: q('3,2 · Q / 1 000 ≤ 100 nên Q ≤ 100 000 / 3,2, tức là Q ≤ 31 250.', '3.2 · Q / 1,000 ≤ 100, so Q ≤ 100,000 / 3.2, that is Q ≤ 31,250.')
          },
          {
            id: 'p9pb-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Nhãn cục sạc của Nam bị xước, chỉ còn đọc được 12 500 mAh. Nam nói: “Chắc chắn chưa tới 100 Wh.” Nam sai ở đâu?', 'The label on Nam’s bank is scratched; only 12,500 mAh can be read. Nam says, “It is surely under 100 Wh.” Where is the mistake?'),
            options: [
              { text: q('Nam chưa biết số V mà đã nói về số Wh', 'Nam talks about Wh without knowing the voltage'), correct: true, feedback: q('Thiếu số V thì chưa tính được năng lượng.', 'Without the voltage, the energy cannot be worked out.') },
              { text: q('Nam quên rằng 12 500 mAh luôn vượt 100 Wh', 'Nam forgets that 12,500 mAh is always over 100 Wh'), feedback: q('Con thử với một lõi 3,7 V xem có vượt 100 Wh không.', 'Try it with a single 3.7 V cell. Does it go over 100 Wh?') },
              { text: q('Nam quên chia 12 500 cho 1 000 để ra số Wh', 'Nam forgets to divide 12,500 by 1,000 to get Wh'), feedback: q('Chia cho 1 000 mới đổi mAh sang Ah. Ah vẫn chưa phải năng lượng.', 'Dividing by 1,000 only turns mAh into Ah. Ah is not energy yet.') },
              { text: q('Nam quên rằng nhãn xước làm pin yếu đi', 'Nam forgets that a scratched label weakens a battery'), feedback: q('Vết xước trên nhãn không đụng tới lõi pin bên trong.', 'A scratch on the label does not touch the cell inside.') }
            ],
            explain: q('Với 3,7 V, cục đó có 46,25 Wh. Với 14,8 V thì tới 185 Wh. Không đọc được số Wh hay số V, hãng bay có thể không cho mang.', 'At 3.7 V the bank holds 46.25 Wh. At 14.8 V it holds 185 Wh. If neither Wh nor V can be read, the airline may refuse it.')
          },
          {
            id: 'p9pb-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figCamera(),
              alt: q('Máy quay và bộ pin rời ghi 14,4 V, Q mAh.', 'A camera and its spare battery marked 14.4 V, Q mAh.')
            },
            prompt: q('Bộ pin rời của máy quay ghi 14,4 V và Q mAh. Bất phương trình nào cho biết bộ pin không quá 100 Wh?', 'A camera’s spare battery is marked 14.4 V and Q mAh. Which inequality says that it has at most 100 Wh?'),
            options: [
              { text: q('0,0144 · Q ≤ 100', '0.0144 · Q ≤ 100'), correct: true, feedback: q('Q mAh là Q / 1 000 Ah, nhân 14,4 thành 0,0144 · Q.', 'Q mAh is Q / 1,000 Ah; times 14.4 gives 0.0144 · Q.') },
              { text: q('14,4 · Q ≤ 100', '14.4 · Q ≤ 100'), feedback: q('Thử Q = 1 000 thì vế trái ra 14 400 Wh, bằng hàng trăm cục pin điện thoại. Con xem lại đơn vị của Q.', 'Try Q = 1,000: the left side gives 14,400 Wh, like hundreds of phone batteries. Check the unit of Q.') },
              { text: q('Q / 14,4 ≤ 100', 'Q / 14.4 ≤ 100'), feedback: q('Viết như thế thì số V càng cao, năng lượng càng nhỏ. Con nhớ lại W = U·I·t.', 'Written this way, a higher voltage would mean less energy. Think back to W = U·I·t.') },
              { text: q('0,0144 · Q ≥ 100', '0.0144 · Q ≥ 100'), feedback: q('Con thử một bộ pin rất nhỏ, ví dụ Q = 1 000, xem có thoả không.', 'Test a very small battery, say Q = 1,000. Does it satisfy this?') }
            ],
            explain: q('W = 14,4 · Q / 1 000 = 0,0144 · Q (Wh). “Không quá 100” viết là ≤ 100.', 'W = 14.4 · Q / 1,000 = 0.0144 · Q (Wh). “At most 100” is written ≤ 100.')
          },
          {
            id: 'p9pb-p5',
            type: 'mcq',
            kind: 'what-if',
            figure: {
              svg: figRewire(),
              alt: q('Hai lõi pin giống nhau, lúc đầu nối tiếp, sau đổi sang song song.', 'Two equal cells, first in series, then in parallel.')
            },
            prompt: q('Cục sạc có hai lõi nối tiếp, ghi 8 500 mAh, 7,4 V. Nếu nhà máy mắc hai lõi đó song song, nhãn mới sẽ thế nào?', 'A bank has two cells in series and says 8,500 mAh, 7.4 V. If the factory joined the same cells in parallel, what would the new label be?'),
            options: [
              { text: q('17 000 mAh, vẫn dưới 100 Wh', '17,000 mAh, still under 100 Wh'), correct: true, feedback: q('Số mAh gấp đôi, số V còn một nửa, nên số Wh giữ nguyên.', 'Twice the mAh, half the voltage, so the Wh stays the same.') },
              { text: q('17 000 mAh, vượt quá 100 Wh', '17,000 mAh, now over 100 Wh'), feedback: q('Con đã đổi số mAh. Khi mắc song song, số V của cả bộ có còn 7,4 V không?', 'You changed the mAh. In parallel, is the voltage of the pack still 7.4 V?') },
              { text: q('8 500 mAh, vẫn dưới 100 Wh', '8,500 mAh, still under 100 Wh'), feedback: q('Khi mắc song song, hai lõi cùng góp dòng điện. Con xem lại số mAh.', 'In parallel both cells feed the current together. Look at the mAh again.') },
              { text: q('8 500 mAh, vượt quá 100 Wh', '8,500 mAh, now over 100 Wh'), feedback: q('Vẫn hai lõi ấy, không ai thêm năng lượng vào. Con xét lại cả hai con số.', 'They are the same two cells; nobody added energy. Check both numbers again.') }
            ],
            explain: q('Song song: 8 500 + 8 500 = 17 000 mAh, 3,7 V. Trước và sau đều là 62,9 Wh, vì vẫn là hai lõi ấy.', 'In parallel: 8,500 + 8,500 = 17,000 mAh at 3.7 V. Before and after it is 62.9 Wh, because the cells are the same.')
          },
          {
            id: 'p9pb-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Khoang hàng còn rộng chỗ. Vì sao vẫn phải mang sạc dự phòng theo người lên khoang khách?', 'There is plenty of room in the cargo hold. Why must power banks still travel in the cabin with people?'),
            options: [
              { text: q('Pin gặp sự cố thì có người phát hiện và dập ngay', 'If a battery fails, someone notices and acts at once'), correct: true, feedback: q('Xử lí từ lúc mới bốc khói thì khó thành đám cháy lớn.', 'Acting at the first smoke keeps it from growing into a big fire.') },
              { text: q('Khoang hàng lạnh quá nên pin hết sạch điện', 'The hold is so cold that batteries run flat'), feedback: q('Hết điện chỉ bất tiện thôi. Con nghĩ tới điều nguy hiểm khi lõi pin hỏng.', 'A flat battery is only a nuisance. Think of the danger when a cell fails.') },
              { text: q('Hành khách cần dùng để sạc điện thoại khi bay', 'Passengers need them to charge phones in the air'), feedback: q('Con nhớ lại quy định dùng sạc dự phòng trong lúc bay.', 'Remember the rule about using power banks during the flight.') },
              { text: q('Máy soi hành lý không nhìn thấy pin trong vali', 'Baggage scanners cannot see batteries in a case'), feedback: q('Pin có kim loại nên hiện rất rõ trên máy soi.', 'Batteries contain metal, so scanners show them clearly.') }
            ],
            explain: q('Lõi pin hỏng nóng lên rất nhanh. Dưới khoang hàng không ai ở cạnh để thấy khói và xử lí sớm.', 'A failing cell heats up very fast. Down in the hold, nobody is there to see the smoke and act early.')
          }
        ]
      },
      apply: {
        intro: q('Giờ con tự quyết định như khi đi máy bay thật.', 'Now decide for yourself, as on a real trip.'),
        questions: [
          {
            id: 'p9pb-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Máy bay đang bay. Cục sạc con để trên bàn gập bỗng nóng rực và phồng lên. Con làm gì trước tiên?', 'The plane is in the air. The power bank on your tray table suddenly gets very hot and swells. What do you do first?'),
            options: [
              { text: q('Báo tiếp viên ngay và không cầm vào nó', 'Tell the crew at once and do not pick it up'), correct: true, feedback: q('Tiếp viên có dụng cụ và được tập để xử lí việc này.', 'The crew have the equipment and training for this.') },
              { text: q('Cất nó vào ba lô rồi để lên ngăn hành lý', 'Put it in your bag, up in the overhead locker'), feedback: q('Trong ngăn kín có quần áo, giấy, và không ai nhìn thấy khói.', 'A closed locker holds clothes and paper, and nobody sees the smoke.') },
              { text: q('Cắm điện thoại vào để xả bớt điện trong pin', 'Plug in your phone to drain some of its energy'), feedback: q('Lấy điện ra càng làm lõi pin nóng thêm.', 'Drawing current heats the cell even more.') },
              { text: q('Bọc nó trong áo khoác rồi để xuống dưới ghế', 'Wrap it in a jacket and put it under the seat'), feedback: q('Áo giữ nhiệt và dễ bắt lửa.', 'A jacket traps heat and burns easily.') }
            ],
            explain: q('Pin nóng, phồng hay bốc khói trên máy bay thì báo tiếp viên ngay, kể cả khi chưa có lửa.', 'If a battery on a plane is hot, swelling or smoking, tell the crew at once, even if there is no flame yet.')
          },
          {
            id: 'p9pb-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Con có cục A ghi 37 Wh, cục B ghi 99 Wh, cục C ghi 10 000 mAh, 12 V. Sáng mai bay nên không kịp hỏi hãng. Con xếp đồ thế nào?', 'Bank A says 37 Wh, bank B says 99 Wh, bank C says 10,000 mAh, 12 V. You fly tomorrow and cannot ask the airline in time. How do you pack?'),
            options: [
              { text: q('Xách tay A và B, để C ở nhà', 'Carry on A and B, leave C at home'), correct: true, feedback: q('Đủ hai cục, cục nào cũng không quá 100 Wh.', 'That is two banks, each within 100 Wh.') },
              { text: q('Xách tay cả ba cục A, B và C', 'Carry on all three: A, B and C'), feedback: q('Con đếm lại số cục một người được mang.', 'Count again how many one person may take.') },
              { text: q('Xách tay B và C, để A ở nhà', 'Carry on B and C, leave A at home'), feedback: q('Cục C chưa ghi số Wh. Con tính thử xem.', 'Bank C does not state its Wh. Work it out.') },
              { text: q('Xách tay A và B, ký gửi cục C', 'Carry on A and B, check in C'), feedback: q('Con nhớ lại chỗ nào không được để sạc dự phòng.', 'Remember where a power bank must never go.') }
            ],
            explain: q('C có 12 · 10 000 / 1 000 = 120 Wh, vượt mức tự mang. A và B vừa đủ 2 cục, đều không quá 100 Wh.', 'C holds 12 · 10,000 / 1,000 = 120 Wh, over the limit. A and B make 2 banks, both within 100 Wh.')
          },
          {
            id: 'p9pb-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Cục sạc có lõi 10 000 mAh, 3,7 V. Cổng ra là 5 V, giả sử 80% năng lượng tới được cổng ra. Ở mức 5 V, cục sạc cấp được khoảng bao nhiêu mAh?', 'A bank’s cell is 10,000 mAh, 3.7 V. The output is 5 V, and suppose 80% of the energy reaches it. About how many mAh can it deliver at 5 V?'),
            options: [
              { text: q('Khoảng 5 900 mAh', 'About 5,900 mAh'), correct: true, feedback: q('Con đã tính qua năng lượng rồi mới đổi về mAh.', 'You went through the energy, then back to mAh.') },
              { text: q('Đúng 10 000 mAh', 'Exactly 10,000 mAh'), feedback: q('Số mAh đó tính ở 3,7 V. Lên 5 V, mỗi phần điện tích cần nhiều năng lượng hơn.', 'That mAh is at 3.7 V. At 5 V each part of the charge needs more energy.') },
              { text: q('Khoảng 8 000 mAh', 'About 8,000 mAh'), feedback: q('Con đã tính hao phí, nhưng chưa xét việc đổi từ 3,7 V lên 5 V.', 'You allowed for the loss, but not for the step from 3.7 V up to 5 V.') },
              { text: q('Khoảng 13 500 mAh', 'About 13,500 mAh'), feedback: q('Con thử tính ngược số Wh ở cổng ra xem có nhiều hơn lúc đầu không.', 'Work out the Wh at the output. Is it more than the bank had at first?') }
            ],
            explain: q('Lõi có 3,7 · 10 = 37 Wh. Tới cổng ra còn 37 · 0,8 = 29,6 Wh. Ở 5 V, đó là 29,6 / 5 = 5,92 Ah. Vì thế nhiều cục sạc ghi thêm một số mAh nhỏ hơn cho cổng ra.', 'The cell holds 3.7 · 10 = 37 Wh. The output gets 37 · 0.8 = 29.6 Wh. At 5 V that is 29.6 / 5 = 5.92 Ah. This is why many banks also print a smaller mAh for the output.')
          },
          {
            id: 'p9pb-a4',
            type: 'open',
            kind: 'real-world',
            prompt: q('Mai nhà con bay. Con viết ba bước để kiểm tra một cục sạc dự phòng trước khi cho vào túi.', 'Your family flies tomorrow. Write three steps for checking a power bank before you pack it.'),
            points: [
              q('Nhìn vỏ: không phồng, móp, nứt; nhãn còn đọc được', 'Look at the case: not swollen, dented or cracked; label readable'),
              q('Tìm số Wh trên nhãn, hoặc tính từ số V và mAh, rồi so với 100 Wh', 'Find the Wh on the label, or work it out from V and mAh, then compare with 100 Wh'),
              q('Xách tay tối đa 2 cục, bọc riêng, không dùng khi bay', 'Carry on at most 2, packed separately, not used in flight')
            ],
            model: q(
              'Bước 1, con xem vỏ có phồng, móp, nứt không và nhãn còn rõ không. Bước 2, con đọc số Wh, hoặc lấy số V nhân số mAh rồi chia 1 000, xem có quá 100 Wh không. Bước 3, con bọc riêng từng cục, để trong hành lý xách tay, tối đa 2 cục, rồi xem lại quy định của hãng.',
              'Step 1: check that the case is not swollen, dented or cracked and that the label is clear. Step 2: read the Wh, or multiply V by mAh and divide by 1,000, and see if it is over 100 Wh. Step 3: pack each bank separately in carry-on, at most 2, and check the airline’s rules again.'
            ),
            explain: q('Ba bước trả lời ba câu hỏi: cục sạc còn lành không, chứa bao nhiêu năng lượng, và mang thế nào.', 'The three steps answer three questions: is the bank undamaged, how much energy does it hold, and how should it travel?')
          }
        ],
        mission: q(
          'Tìm một cục sạc dự phòng ở nhà, chỉ đọc nhãn, đừng cạy vỏ. Con nhân số V của lõi với số mAh, chia 1 000 rồi so với số Wh in trên vỏ.',
          'Find a power bank at home. Just read the label; do not open the case. Multiply the cell voltage by the mAh, divide by 1,000 and compare with the printed Wh.'
        )
      },
      review: {
        cards: [
          { id: 'p9pb-r1', front: q('Đổi từ mAh sang Wh thế nào?', 'How do you turn mAh into Wh?'), back: q('W (Wh) = U (V) · Q (mAh) / 1 000, suy ra từ W = U·I·t.', 'W (Wh) = U (V) · Q (mAh) / 1,000, which comes from W = U·I·t.') },
          { id: 'p9pb-r2', front: q('Ba mức Wh của sạc dự phòng khi đi máy bay ở Việt Nam (Chỉ thị 3557)?', 'The three Wh levels for power banks on flights in Vietnam (Directive 3557)?'), back: q('Đến 100 Wh thì tự mang. Trên 100 đến 160 Wh phải được hãng đồng ý. Trên 160 Wh không được mang. Theo IATA, từ 01/01/2027 cục trên 100 Wh cũng bị cấm.', 'Up to 100 Wh you may just take it. Above 100 up to 160 Wh the airline must agree. Above 160 Wh is not allowed. Under IATA rules, from 1 January 2027 banks above 100 Wh are banned too.') },
          { id: 'p9pb-r3', front: q('Mang sạc dự phòng lên máy bay ở Việt Nam phải nhớ gì (Chỉ thị 3557)?', 'What must you remember when flying with power banks in Vietnam (Directive 3557)?'), back: q('Tối đa 2 cục, chỉ để hành lý xách tay, bọc riêng. Khi bay thì để chỗ dễ thấy, không dùng và không sạc lại.', 'At most 2, carry-on only, packed separately. In flight keep them in plain sight, do not use them and do not recharge them.') },
          { id: 'p9pb-r4', front: q('Vì sao cục sạc mất cả số V lẫn số Wh trên nhãn có thể bị từ chối?', 'Why can a bank with neither V nor Wh on its label be refused?'), back: q('Chỉ có số mAh thì không tính được năng lượng, nên hãng không kiểm tra được mức Wh.', 'The mAh alone does not give the energy, so the airline cannot check the Wh.') },
          { id: 'p9pb-r5', front: q('Pin 3,7 V thì nhiều nhất khoảng bao nhiêu mAh để không quá 100 Wh?', 'For a 3.7 V battery, about how many mAh at most to stay within 100 Wh?'), back: q('Q ≤ 100 000 / 3,7, tức là khoảng 27 000 mAh.', 'Q ≤ 100,000 / 3.7, that is about 27,000 mAh.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
