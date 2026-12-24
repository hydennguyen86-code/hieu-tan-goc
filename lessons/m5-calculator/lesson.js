/* m5-calculator — Máy tính cầm tay hiện số này: tin được không? (Toán 5, CT GDPT 2018: sử dụng máy tính cầm tay).
 * Chỉ phủ cộng, trừ, nhân, chia số tự nhiên; không phủ phím % hay tỉ số phần trăm.
 * Khuôn riêng L-AGY-03 bài 3: hook.answer = 3 (trong 4 phương án), bố cục 2 + 4 + 4, summary lưới 2×2.
 * Tên phím theo sách hướng dẫn của hãng (đã mở đọc 24/12/2026; máy khác có thể khác):
 *   C xoá số vừa gõ, AC xoá cả phép tính: Casio HL-820VER / HS-8VER / MS-8VER / MS-80VER / SL-100VER / SL-160VER / SL-300VER / SL-790VER, SA0507-A (07/2005), tr. 2, https://static.rapidonline.com/pdf/774432_an_ml_01.pdf (HL-820VER chung một phím C/AC)
 *   DEL xoá một kí tự, AC xoá cả phép tính: Casio fx-82AU PLUS, SA0904-A (04/2009), tr. E-9, https://support.casio.com/pdf/004/fx-82AU_PLUS_E.pdf */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', PURPLE = '#6d28d9', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Hook: 28 x 19 000 on calculator shows 5320000 (does NOT reveal 600 000 or 532 000) ---------- */
  var picHook = card(
    T(200, 28, 'Mua 28 quyển × 19 000 đ', '28 books × 19 000 dong', { size: 23, weight: 800, fill: INK }) +
    '<rect class="hook-lcd" x="34" y="68" width="332" height="72" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>' +
    '<text x="348" y="114" text-anchor="end" font-size="34" font-weight="800" fill="#86efac">5320000</text>' +
    T(200, 174, 'Tin được không?', 'Can we trust this?', { size: 24, weight: 800, fill: ORANGE }),
    218
  );

  /* Screen numbers keep the machine's own point: class "lcd-num"; a price tag: "tag-num". */
  function lcd(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>'; }
  function num(x, y, s, size, fill, anchor, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + fill + '">' + s + '</text>'; }
  function box(x, y, w, h, fill, stroke, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function key(x, y, w, s, fill, color) { return box(x, y, w, 38, fill, '#1e293b', 'key-' + s) + num(x + w / 2, y + 27, s, 23, color || '#fff'); }

  /* ---------- Chain 1: the keys AC, C (or CE), DEL on a drawn machine, and the point on the screen ---------- */
  var picKeys = card(
    '<rect x="14" y="12" width="166" height="226" rx="16" fill="#475569" stroke="#1e293b" stroke-width="3"/>' +
    lcd(28, 26, 138, 44) + num(156, 58, '58', 28, '#86efac', 'end', 'lcd-num') +
    key(28, 84, 62, 'AC', RED) + key(104, 84, 62, 'C', ORANGE) + key(28, 132, 138, 'DEL', BLUE) +
    [7, 8, 9].map(function (d, i) { return key(28 + i * 49, 182, 40, String(d), '#e2e8f0', INK); }).join('') +
    T(290, 46, 'AC: xoá hết', 'AC: clears all', { size: 23, weight: 800, fill: RED }) +
    T(290, 108, 'C hay CE: xoá', 'C or CE: clears', { size: 23, weight: 800, fill: ORANGE }) +
    T(290, 158, 'số đang gõ', 'this number', { size: 23, weight: 800, fill: ORANGE }) +
    T(290, 212, 'DEL: 1 chữ số', 'DEL: one digit', { size: 23, weight: 800, fill: BLUE }),
    252
  );

  var picNoSpace = card(
    T(200, 28, 'Màn hình không có dấu cách', 'Screen hides spaces', { size: 23, weight: 800, fill: INK }) +
    '<rect x="50" y="68" width="300" height="58" rx="10" fill="#0f172a"/>' +
    '<text x="330" y="107" text-anchor="end" font-size="30" font-weight="800" fill="#86efac">15000</text>' +
    T(200, 162, 'Tách 3 số: 15 000', 'Group by 3: 15 000', { size: 23, weight: 800, fill: BLUE }),
    212
  );

  var picDotComma = card(
    T(200, 30, 'Dấu chấm máy là dấu thập phân', 'Screen dot = decimal point', { size: 23, weight: 800, fill: INK }) +
    lcd(26, 78, 150, 66) + num(101, 122, '6.5', 34, '#86efac', 'middle', 'lcd-num') +
    '<path d="M188 111H218M208 104L218 111L208 118" fill="none" stroke="' + PURPLE + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    box(230, 78, 146, 66, '#f5f3ff', PURPLE) + T(303, 106, '6,5', '6.5', { size: 26, weight: 800, fill: PURPLE }) +
    T(200, 178, 'Không phải 65', 'It is not 65', { size: 23, weight: 800, fill: RED }),
    224
  );

  /* ---------- Chain 2: Estimate to catch typos (32 x 29 ~ 900 vs 9280) & division remainder (22 ÷ 5 = 4.4, rem 2) ---------- */
  // Proportional bars: estimate 900 -> 25.2 px, typo 9280 -> 259.84 px (900/10000*280=25.2, 9280/10000*280=259.84)
  var picEstCheck = card(
    T(200, 28, '32 × 29: ước lượng ~900', '32 × 29: estimate ~900', { size: 23, weight: 800, fill: INK }) +
    T(54, 92, 'Ước', 'Est.', { size: 23, weight: 800, fill: GREEN }) +
    '<rect class="est-bar" x="104" y="70" width="25.2" height="32" rx="4" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<text x="164" y="94" text-anchor="middle" font-size="23" font-weight="800" fill="' + GREEN + '">900</text>' +
    T(54, 148, 'Máy', 'Calc', { size: 23, weight: 800, fill: RED }) +
    '<rect class="err-bar" x="104" y="126" width="259.84" height="32" rx="4" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>' +
    '<text x="234" y="150" text-anchor="middle" font-size="23" font-weight="800" fill="' + RED + '">9280 (×10!)</text>',
    198
  );

  var picDivDec = card(
    T(200, 28, '22 : 5 trên máy hiện 4.4', '22 ÷ 5 shows 4.4', { size: 23, weight: 800, fill: INK }) +
    '<rect x="70" y="68" width="260" height="58" rx="10" fill="#0f172a"/>' +
    '<text class="lcd-num" x="310" y="108" text-anchor="end" font-size="30" font-weight="800" fill="#86efac">4.4</text>' +
    T(200, 162, '.4 không phải là số dư!', '.4 is not the remainder!', { size: 23, weight: 800, fill: RED }),
    212
  );

  var picDivRem = card(
    T(200, 30, '22 : 5: nhân ngược rồi trừ', '22 ÷ 5: multiply, subtract', { size: 23, weight: 800, fill: GREEN }) +
    box(26, 76, 348, 46, '#eff6ff', BLUE) + num(200, 107, '4 × 5 = 20', 23, BLUE) +
    box(26, 132, 348, 68, '#f0fdf4', GREEN) + T(200, 160, '22 − 20 = 2, dư 2', '22 − 20 = 2, 2 left', { size: 23, weight: 800, fill: GREEN }),
    214
  );

  /* ---------- Connect figure (m5ca-p3): a price tag 12.500 and the screen 12.500 × 4 = 50 ---------- */
  var picConnect = card(
    '<path d="M30 72L66 26H188V142H66L30 100Z" fill="#fef3c7" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="50" cy="86" r="7" fill="#fff" stroke="#92400e" stroke-width="3"/>' +
    num(126, 72, '12.500', 28, INK, 'middle', 'tag-num') + T(126, 104, 'đồng', 'dong', { size: 23, weight: 800, fill: '#475569' }) +
    '<rect x="204" y="20" width="182" height="140" rx="14" fill="#475569" stroke="#1e293b" stroke-width="3"/>' +
    lcd(214, 32, 162, 84) + num(368, 62, '12.500 × 4', 23, '#cbd5e1', 'end', 'lcd-num') + num(368, 104, '50', 34, '#86efac', 'end', 'lcd-num') +
    [0, 1, 2, 3].map(function (i) { return '<rect x="' + (218 + i * 40) + '" y="126" width="32" height="22" rx="5" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>'; }).join('') +
    T(200, 194, 'Vì sao chỉ hiện 50?', 'Why does it show just 50?', { size: 23, weight: 800, fill: RED }),
    238
  );

  /* ---------- Summary map: 2x2 grid of 4 rounded tiles + top title pill (400 x 474) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 474" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="474" rx="16" fill="#f8fafc"/>';
    s += '<rect x="52" y="14" width="296" height="56" rx="28" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += T(200, 38, 'Dùng máy tính khéo', 'Smart calculator use', { size: 23, weight: 800, fill: PURPLE });

    // Tile 1 (top-left)
    s += '<rect class="sum-tile" x="14" y="86" width="178" height="180" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>';
    s += T(103, 114, 'Phím xoá', 'Clear keys', { size: 23, weight: 800, fill: RED });
    s += T(103, 168, 'AC: xoá hết', 'AC: all', { size: 23, weight: 700, fill: INK });
    s += T(103, 222, 'DEL: 1 chữ số', 'DEL: 1 digit', { size: 23, weight: 700, fill: INK });

    // Tile 2 (top-right)
    s += '<rect class="sum-tile" x="208" y="86" width="178" height="180" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(297, 114, 'Màn hình', 'Display', { size: 23, weight: 800, fill: BLUE });
    s += T(297, 168, '6.5 → 6,5', 'Dot = decimal', { size: 23, weight: 800, fill: INK });
    s += T(297, 222, 'Đếm số 0', 'Count zeros', { size: 23, weight: 700, fill: INK });

    // Tile 3 (bottom-left)
    s += '<rect class="sum-tile" x="14" y="280" width="178" height="180" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += T(103, 308, 'Ước lượng', 'Estimate', { size: 23, weight: 800, fill: GREEN });
    s += T(103, 362, 'So kết quả', 'Check size', { size: 23, weight: 700, fill: INK });
    s += T(103, 416, 'Lệch: bấm lại', 'Off: retry', { size: 23, weight: 700, fill: INK });

    // Tile 4 (bottom-right)
    s += '<rect class="sum-tile" x="208" y="280" width="178" height="180" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += T(297, 308, 'Chia, thứ tự', 'Div & order', { size: 23, weight: 800, fill: ORANGE });
    s += T(297, 362, 'Dư: × rồi −', 'Rem: × then −', { size: 23, weight: 700, fill: INK });
    s += T(297, 416, '× ÷ trước', '× ÷ first', { size: 23, weight: 700, fill: INK });
    return s + '</svg>';
  })();

  /* Key point badges (viewBox 400x160, size 23) */
  var kpClr = card(T(200, 56, 'DEL: xoá 1 chữ số', 'DEL: erase 1 digit', { size: 23, weight: 800, fill: BLUE }) +
    T(200, 114, 'AC: xoá hết về 0', 'AC: clear all to 0', { size: 23, weight: 800, fill: RED }), 160);
  var kpDot = card(T(200, 56, 'Dấu chấm trên máy', 'Dot on the LCD', { size: 23, weight: 800, fill: PURPLE }) +
    T(200, 114, '= dấu phẩy thập phân', '= decimal point', { size: 23, weight: 700, fill: INK }), 160);
  var kpEst = card(T(200, 56, 'Ước lượng trước', 'Estimate first', { size: 23, weight: 800, fill: GREEN }) +
    T(200, 114, 'Bắt lỗi thừa/thiếu 0', 'Catch extra zeros', { size: 23, weight: 700, fill: INK }), 160);
  var kpRem = card(T(200, 56, 'Sau dấu chấm ≠ số dư', 'After the dot ≠ remainder', { size: 23, weight: 800, fill: ORANGE }) +
    T(200, 114, 'Nhân ngược rồi trừ', 'Multiply & subtract', { size: 23, weight: 700, fill: INK }), 160);

  KL.registerLesson({
    id: 'm5-calculator',
    version: 2,
    minutes: 30,
    summary: q(
      'Máy tính cầm tay bấm rất nhanh, nhưng làm sao biết màn hình đang hiện kết quả đúng hay bị bấm nhầm?',
      'A calculator is fast, but how do you know if the screen shows the right answer or a mistyped key?'
    ),

    terms: [
      { vi: 'máy tính cầm tay', en: 'hand-held calculator', note: q('dụng cụ bấm phím để thực hiện và kiểm tra phép tính', 'a pocket device for running and checking calculations') },
      { vi: 'phím AC', en: 'AC key (all clear)', note: q('xoá cả phép tính đang có, màn hình về 0', 'clears the whole calculation; the screen goes back to 0') },
      { vi: 'phím C (hay CE) và phím DEL', en: 'C (or CE) key and DEL key', note: q('trên nhiều máy, C hay CE xoá số đang gõ, DEL xoá một chữ số', 'on many machines C or CE clears the number being typed, DEL erases one digit') },
      { vi: 'máy bốn phép tính', en: 'four-function calculator', note: q('máy đơn giản, thường tính lần lượt từng phép theo thứ tự bấm', 'a simple calculator that usually works step by step in the order pressed') },
      { vi: 'ước lượng kiểm máy', en: 'estimation check', note: q('nhẩm gần đúng trước khi bấm để phát hiện lỗi thừa, thiếu số 0', 'rough mental check to catch extra or missing zeros') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 42 | Máy Tính Cầm Tay | Trang 23 - 25 | Kết Nối Tri Thức | Tiết 1', 'Grade 5 Maths Lesson 42: The hand-held calculator, Part 1 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=s1VrIhhj8V8' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 42 | Máy Tính Cầm Tay | Trang 25 - 26 | Kết Nối Tri Thức | Tiết 2', 'Grade 5 Maths Lesson 42: The hand-held calculator, Part 2 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=2zqFPWJjLJA' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cách kiểm tra kết quả máy tính bằng ước lượng (tiếng Anh)', 'Checking calculator answers with estimation (English)'),
        url: search('checking calculator answers with estimation grade 5') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tìm số dư từ số thập phân trên máy tính (tiếng Anh)', 'Finding remainders on a calculator (English)'),
        url: search('how to find remainder on a calculator for kids') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Giả sử lớp 5A góp tiền mua 28 quyển truyện, mỗi quyển 19 000 đồng. An bấm máy thấy màn hình hiện 5320000.',
          'Suppose Class 5A buys 28 storybooks at 19 000 dong each. An\'s calculator shows 5320000.'
        ),
        figure: {
          svg: picHook,
          alt: q('Màn hình máy tính cầm tay hiện 5320000 cho phép tính mua 28 quyển giá 19 000 đồng, kèm câu hỏi tin được không.', 'A calculator screen showing 5320000 for 28 books at 19 000 dong, asking whether to trust it.')
        },
        prompt: q('Ước lượng nhanh trước khi trả tiền, con thấy số 5320000 trên màn hình có tin được không?', 'With a quick estimate before paying, can you trust 5320000 on the screen?'),
        options: [
          { text: q('Tin được, vì máy tính cầm tay không bao giờ tính sai', 'Trust it, because a calculator never makes mistakes') },
          { text: q('Không tin, vì tổng tiền đúng chỉ khoảng 50 000 đồng', 'No, because the right total is only about 50 000 dong') },
          { text: q('Tin được, vì mua 28 quyển chắc chắn vượt 5 triệu', 'Trust it, because 28 books surely cost over 5 million') },
          { text: q('Không tin, vì 30 × 20 000 mới khoảng 600 000 đồng', 'No, because 30 × 20 000 is only about 600 000 dong') }
        ],
        answer: 3,
        reveal: q(
          'Không tin được! Ước lượng 30 × 20 000 = 600 000 đồng, còn 5320000 là hơn 5 triệu, gấp gần 10 lần. Máy làm đúng theo phím được bấm, nhưng người bấm rất dễ gõ thừa số 0.',
          'Do not trust it! 30 × 20 000 = 600 000 dong, whereas 5320000 is over 5 million (almost 10 times as much). A calculator does exactly what the keys say, but it is easy to type an extra 0.'
        )
      },

      explore: {
        intro: q(
          'Dùng **máy tính tập bấm** để sửa một số gõ thừa 0, đoán màn hình của hai loại máy và thử các phím xoá.',
          'Use the **practice calculator** to fix a number with an extra 0, guess what two kinds of machine show, and try the clear keys.'
        ),
        widget: 'm5-calculator/calc-lab',
        tasks: [
          { id: 't-fix-del', auto: true, text: q('Định bấm 12 × 30 nhưng gõ thừa một chữ số 0. Con sửa bằng cách nào cũng được, rồi bấm **=**.', 'Meant to type 12 × 30, but an extra 0 slipped in. Fix it any way you like, then press **=**.') },
          { id: 't-switch-mode', auto: true, text: q('Bấm **Đoán màn hình**. Với mỗi loại máy, con đoán đúng ngay lần đầu; đoán sai thì thử phép tính khác.', 'Press **Guess the screen**. For each kind of machine, be right at the first guess; if not, try another calculation.') },
          { id: 't-clear-ac', auto: true, text: q('Con tự nhập một phép tính bất kì, rồi bấm **AC** để xoá hết về 0.', 'Type any calculation of your own, then press **AC** to clear everything to 0.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Máy làm đúng theo phím con bấm. Hiểu các phím và biết ước lượng thì con không tin nhầm.', 'A calculator does exactly what the keys say. Knowing the keys and estimating keeps you from trusting a wrong number.') },

          { type: 'chain', title: q('Làm quen phím xoá và màn hình máy tính', 'Clear keys and reading the screen'), items: [
            { svg: picKeys, alt: q('Máy tính có phím AC xoá hết, phím C hay CE xoá số đang gõ, phím DEL xoá một chữ số.', 'A calculator with AC to clear all, C or CE to clear the number being typed, and DEL to erase one digit.'),
              text: q('AC xoá hết; C (CE) xoá số đang gõ; DEL xoá một chữ số.', 'AC clears all; C or CE clears the number being typed; DEL erases one digit.') },
            { svg: picNoSpace, alt: q('Màn hình hiện 15000 liền nhau, tách từng lớp 3 chữ số đọc là 15 000.', 'Screen shows 15000 without spaces; grouping by 3 reads 15 000.'),
              text: q('Màn hình không có dấu cách, cần đếm từng lớp 3 số.', 'Screens hide spaces between thousands, so count digits in groups of three.') },
            { svg: picDotComma, alt: q('Màn hình hiện 6.5, viết theo tiếng Việt là 6,5, không phải 65.', 'The screen shows 6.5, which is six point five, not 65.'),
              text: q('Dấu chấm trên máy là dấu phẩy thập phân: 6.5 viết là 6,5.', 'The dot on the screen is the decimal point: 6.5 means six point five.') }
          ] },

          { type: 'check', question: { id: 'm5ca-c1', type: 'mcq',
            prompt: q('An định bấm 485 + 230 nhưng gõ nhầm 239. AC xoá hết, C xoá số đang gõ. Sửa nhanh nhất?', 'An meant 485 + 230 but typed 239. AC clears everything, C clears the number being typed. What is the quickest fix?'),
            options: [
              { text: q('Bấm AC rồi gõ lại số 230', 'Press AC, then type 230 again'), feedback: q('AC xoá cả số 485. Chỉ gõ 230 thì không còn gì để cộng.', 'AC clears 485 as well. With only 230 typed, there is nothing to add it to.') },
              { text: q('Bấm C rồi gõ lại số 230', 'Press C, then type 230 again'), correct: true, feedback: q('Đúng rồi. Máy vẫn nhớ 485 và dấu cộng, chỉ số 239 bị xoá.', 'Right. The machine keeps 485 and the plus sign; only 239 is gone.') },
              { text: q('Bấm C rồi gõ thêm số 0', 'Press C, then type just a 0'), feedback: q('C xoá cả số 239, không phải chỉ xoá chữ số 9.', 'C clears the whole number 239, not only the digit 9.') },
              { text: q('Gõ thêm số 0 sau số 239', 'Type an extra 0 after 239'), feedback: q('Gõ thêm 0 thì 239 thành 2390, không thay được chữ số 9.', 'Adding a 0 turns 239 into 2390; it does not replace the 9.') }
            ],
            explain: q('Sau khi bấm C, 485 và dấu cộng vẫn còn nên chỉ cần gõ lại 230. Máy có phím DEL thì chỉ cần xoá chữ số 9 rồi gõ 0.', 'After C, 485 and the plus sign are still there, so just type 230 again. If the machine has DEL, erase only the 9 and type 0.') } },

          { type: 'chain', title: q('Ước lượng kiểm máy và tìm số dư khi chia', 'Estimating to check and finding remainders'), items: [
            { svg: picEstCheck, alt: q('32 nhân 29 ước lượng 900, thanh xanh ngắn gấp 10 lần thanh đỏ 9280 trên máy.', '32 × 29 estimates 900; green bar is 10 times shorter than the red 9280 typo.'),
              text: q('32 × 29 ≈ 900, nên thấy 9280 là biết bấm thừa 0.', '32 × 29 ≈ 900, so 9280 clearly has an extra zero.') },
            { svg: picDivDec, alt: q('22 chia 5 trên máy hiện 4.4; phần sau dấu chấm không phải số dư.', '22 divided by 5 shows 4.4; the digits after the dot are not the remainder.'),
              text: q('Chia có dư thì máy thường hiện số thập phân, không hiện số dư.', 'When there is a remainder, the machine usually shows a decimal, not the remainder.') },
            { svg: picDivRem, alt: q('Lấy 4 nhân 5 bằng 20 rồi 22 trừ 20 bằng 2 để ra số dư 2.', 'Compute 4 × 5 = 20 then 22 − 20 = 2 to recover remainder 2.'),
              text: q('Tìm số dư bằng nhân ngược rồi trừ: 22 − 20 = 2.', 'Find the remainder by multiplying back and subtracting: 22 − 20 = 2.') }
          ] },

          { type: 'check', question: { id: 'm5ca-c2', type: 'mcq',
            prompt: q('Bấm 25 ÷ 4, màn hình hiện 6.25. Nam nói “25 chia 4 được 6, dư 25”. Nam sai ở đâu?', 'Pressing 25 ÷ 4 shows 6.25. Nam says “25 divided by 4 is 6, remainder 25”. Where is Nam wrong?'),
            options: [
              { text: q('Máy chia sai vì đáng lẽ phải hiện số 6.1', 'The calculator erred and should show 6.1'), feedback: q('Con thử nhân ngược: 6,25 × 4 có bằng 25 không?', 'Multiply back: is 6.25 × 4 equal to 25?') },
              { text: q('Số dư đúng là 2,5 chứ không phải là 25', 'The true remainder is 2.5 instead of 25'), feedback: q('Chia số tự nhiên thì số dư là số tự nhiên nhỏ hơn 4. Con nhân ngược 6 × 4 rồi so với 25.', 'With whole numbers the remainder is a whole number below 4. Multiply 6 × 4 back and compare with 25.') },
              { text: q('Phần .25 là số thập phân; số dư đúng là 1', 'The .25 is a decimal part; remainder is 1'), correct: true, feedback: q('Chính xác. Phần .25 là 0,25 (tức 1/4). Muốn tìm số dư, tính ngược 25 − 6 × 4 = 1.', 'Spot on! .25 means 0.25 (one quarter). Multiply back and subtract: 25 − 6 × 4 = 1.') },
              { text: q('Số dư đúng bằng 4 vì đang chia đều cho 4 phần', 'The remainder must be 4 since we divide by 4'), feedback: q('Còn dư 4 thì chia thêm được một lần nữa. Số dư luôn nhỏ hơn số chia.', 'With 4 left you could share once more. A remainder is always smaller than the divisor.') }
            ],
            explain: q('Phần sau dấu chấm là phần thập phân, không phải số dư. Số dư = 25 − 6 × 4 = 1.', 'Digits after the dot form the decimal part, not the remainder. Remainder = 25 − 6 × 4 = 1.') } },

          { type: 'callout', kind: 'myth', text: q('**“Phép tính nhiều dấu cứ bấm liền là đúng.”** Sai! Nhiều máy bốn phép làm từ trái sang; máy khoa học thường nhân chia trước. Con thử trên máy của con.', '**“Just type a mixed calculation straight through.”** No! Many 4-function machines go left to right; scientific ones usually multiply and divide first. Test your own machine.') },

          { type: 'callout', kind: 'tip', text: q('Máy khác có thể khác: có máy gộp C với CE, có máy không có DEL. Con thử từng phím và luôn nhìn màn hình.', 'Other machines may differ: some join C and CE, some have no DEL. Try each key and always look at the screen.') }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Lưới 4 thẻ bo tròn tóm tắt cách dùng máy tính cầm tay: phím xoá AC và DEL, đọc màn hình dấu chấm và số 0, ước lượng kiểm máy, tìm số dư, nhân chia trước cộng trừ sau.', '2x2 grid of 4 rounded tiles: AC vs DEL clear keys, reading dot and zeros on LCD, estimating to check, finding remainders, and multiplying or dividing first.'),
          caption: q('Bốn thói quen dùng máy tính cầm tay chính xác.', 'Four habits for reliable calculator use.')
        },
        keyPoints: [
          { svg: kpClr, alt: q('DEL xoá một chữ số vừa gõ, AC xoá hết về 0.', 'DEL erases the last digit typed; AC clears all to 0.'), text: q('DEL xoá một chữ số, AC xoá hết.', 'DEL erases one digit; AC clears all.') },
          { svg: kpDot, alt: q('Dấu chấm trên máy là dấu phẩy thập phân.', 'The dot on the screen is the decimal point.'), text: q('Dấu chấm trên máy là dấu thập phân.', 'The screen dot is the decimal point.') },
          { svg: kpEst, alt: q('Ước lượng trước để bắt lỗi thừa thiếu số 0.', 'Estimate first to catch extra or missing zeros.'), text: q('Ước lượng trước để bắt lỗi phím.', 'Estimate first to catch typos.') },
          { svg: kpRem, alt: q('Phần sau dấu chấm không phải số dư; nhân ngược rồi trừ.', 'Decimal part is not remainder; multiply back and subtract.'), text: q('Tìm số dư: nhân ngược rồi trừ.', 'Remainder: multiply back, then subtract.') }
        ],
        links: [
          { lesson: 'm5-decimals', note: q('Bài Số thập phân giúp con hiểu 6.5 trên màn hình máy tính chính là 6,5 (6 và 5 phần mười), không phải 65.', 'Decimals explains why 6.5 on a calculator screen means 6 and 5 tenths, not 65.') },
          { lesson: 'm4-compare-round', note: q('Kĩ năng làm tròn số ở lớp 4 là nền tảng để ước lượng nhanh và kiểm tra kết quả máy tính.', 'Grade 4 rounding is the tool behind quick mental estimates that check calculator results.') },
          { lesson: 'm3-expressions', note: q('Thứ tự nhân chia trước, cộng trừ sau cho biết vì sao không bấm liền biểu thức hỗn hợp trên máy bốn phép tính.', 'Order of operations explains why mixed expressions cannot be typed straight through on a 4-function calculator.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm5ca-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Giả sử lớp mua 42 quyển vở, mỗi quyển 11 000 đồng. Hà bấm hai lần, máy hiện 264000 rồi 462000. Theo ước lượng, nên tin lần nào?', 'Suppose a class buys 42 notebooks at 11 000 dong each. Ha tries twice: the screen shows 264000, then 462000. By estimating, which one should she trust?'),
            options: [
              { text: q('Lần đầu, vì kết quả đúng nhỏ hơn 400 000', 'The first, as the true total is below 400 000'), feedback: q('42 lớn hơn 40, 11 000 lớn hơn 10 000. Con so tích của hai cặp số ấy xem.', '42 is more than 40, and 11 000 is more than 10 000. Compare the products of the two pairs.') },
              { text: q('Lần sau, vì kết quả đúng lớn hơn 400 000', 'The second, as the true total is over 400 000'), correct: true, feedback: q('Đúng rồi. 40 × 10 000 = 400 000 mà cả hai thừa số thật đều lớn hơn.', 'Right. 40 × 10 000 = 400 000, and both real factors are larger.') },
              { text: q('Cả hai lần, vì đều là số có sáu chữ số', 'Both of them, as each number has six digits'), feedback: q('Cùng một phép tính không thể có hai kết quả. Đúng số chữ số vẫn chưa đủ.', 'One calculation cannot have two answers. The right number of digits is not enough.') },
              { text: q('Không lần nào, vì đều khác hẳn 400 000', 'Neither one, as both differ from 400 000'), feedback: q('Ước lượng chỉ gần đúng, không cần bằng. Con xem số nào hợp lí hơn.', 'An estimate is only close; it need not match. See which number is more reasonable.') }
            ],
            explain: q('42 × 11 000 phải lớn hơn 40 × 10 000 = 400 000, nên 462000 hợp lí. 264000 là 24 × 11 000: Hà gõ ngược 42 thành 24.', '42 × 11 000 must be more than 40 × 10 000 = 400 000, so 462000 fits. 264000 is 24 × 11 000: Ha typed 42 backwards.') },

          { id: 'm5ca-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Cần tính 150 + 25 × 8. Máy của Vy làm lần lượt theo thứ tự bấm. Bấm liền thì máy hiện gì, nên bấm thế nào?', 'You need 150 + 25 × 8. Vy’s machine works in the order you press. What does it show if typed straight through, and what should you do?'),
            options: [
              { text: q('Hiện 350 (đúng); cứ bấm liền từ trái sang phải', 'Shows 350 (right); just press left to right'), feedback: q('350 là giá trị đúng, nhưng máy này không tự nhân trước. Con làm theo từng phím xem.', '350 is the correct value, but this machine does not multiply first. Follow the keys one by one.') },
              { text: q('Hiện 1400 (đúng); phải cộng 150 + 25 trước', 'Shows 1400 (right); add 150 + 25 first'), feedback: q('Con nhớ lại thứ tự thực hiện phép tính: trong 150 + 25 × 8, phép nào phải làm trước?', 'Recall the order of operations: in 150 + 25 × 8, which step must come first?') },
              { text: q('Hiện 1400 (sai); bấm 25 × 8 = trước rồi + 150', 'Shows 1400 (wrong); do 25 × 8 = then + 150'), correct: true, feedback: q('Chuẩn rồi. Máy bốn phép tính 175 × 8 = 1400 là sai; bấm riêng 25 × 8 = 200 rồi cộng 150 mới ra đúng 350.', 'Spot on! 175 × 8 = 1400 is wrong; press 25 × 8 = 200 first, then add 150 to get 350.') },
              { text: q('Hiện 200 (sai); chỉ cần bấm thêm dấu = lần nữa', 'Shows 200 (wrong); just press = one more time'), feedback: q('200 chỉ là 25 × 8. Máy bắt đầu từ 150, con làm lần lượt từng phím xem.', '200 is only 25 × 8. The machine starts from 150, so follow the keys one by one.') }
            ],
            explain: q('Máy này làm (150 + 25) × 8 = 1400. Muốn được giá trị đúng 350 thì bấm 25 × 8 = trước, rồi + 150 =.', 'This machine does (150 + 25) × 8 = 1400. For the correct value 350, press 25 × 8 = first, then + 150 =.') },

          { id: 'm5ca-p3', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Nhãn giá 12.500 đồng; màn hình máy tính hiện 12.500 × 4 và số 50.', 'A price tag of 12.500 dong; a calculator screen shows 12.500 × 4 and 50.')
            },
            prompt: q('Giả sử nhãn vở ghi 12.500 đồng. Lan mua 4 quyển, bấm 12.500 × 4, máy hiện 50. Vì sao ra số nhỏ thế?', 'Suppose a notebook’s price tag says 12.500 dong. Lan buys 4 and types 12.500 × 4; the screen shows 50. Why so small?'),
            options: [
              { text: q('Máy tự bỏ bớt mấy chữ số 0 cho gọn màn hình', 'The machine cuts all the 0 digits to fit'), feedback: q('Màn hình đủ chỗ cho cả kết quả, và máy không tự bỏ chữ số nào.', 'The screen has room for the whole result, and a calculator never drops digits by itself.') },
              { text: q('Máy hiểu giá mỗi quyển chỉ là 12,5 đồng', 'It takes the price of one book as 12.5 dong'), correct: true, feedback: q('Đúng rồi. Với máy, 12.500 là 12,5 nên 12,5 × 4 = 50. Phải bấm 12500, không bấm dấu chấm.', 'Right. To the machine 12.500 is 12.5, and 12.5 × 4 = 50. Type 12500 with no dot.') },
              { text: q('Lan bấm nhầm phím chia chứ không phải nhân', 'Lan pressed divide by mistake, not multiply'), feedback: q('Con nhìn dòng nhỏ trên màn hình: dấu × vẫn hiện ở đó.', 'Look at the small line on the screen: the × sign is there.') },
              { text: q('Lan gõ thiếu một chữ số 0 ở giá của quyển vở', 'Lan left out a 0 when typing the price'), feedback: q('Nếu gõ 1250 × 4 thì ra 5000, không ra 50.', 'Typing 1250 × 4 would give 5000, not 50.') }
            ],
            explain: q('Nhãn giá dùng dấu chấm để tách hàng nghìn, còn máy dùng dấu chấm làm dấu thập phân. Bấm 12500 × 4 = 50000, tức 50 000 đồng.', 'The tag uses a dot to group thousands, but the machine uses it as a decimal point. 12500 × 4 = 50000, or 50 000 dong.') },

          { id: 'm5ca-p4', type: 'classify', kind: 'explain',
            prompt: q('Ước lượng nhanh từng phép tính rồi xếp mỗi kết quả trên màn hình máy tính vào nhóm phù hợp.', 'Quickly estimate each calculation and sort each calculator screen into the right group.'),
            buckets: [
              { id: 'ok', label: q('Gần ước lượng (hợp lí)', 'Near estimate (reasonable)') },
              { id: 'bad', label: q('Lệch xa (cần bấm lại)', 'Far off (re-enter)') }
            ],
            items: [
              { text: q('39 × 21 → máy hiện 819', '39 × 21 → screen shows 819'), bucket: 'ok',
                feedback: q('Ước lượng 40 × 20 = 800; 819 rất sát 800 nên hợp lí.', '40 × 20 = 800; 819 is very close to 800, so reasonable.') },
              { text: q('52 × 19 → máy hiện 9880', '52 × 19 → screen shows 9880'), bucket: 'bad',
                feedback: q('Ước lượng 50 × 20 = 1 000; 9880 lớn gấp 10 lần (bấm thừa một số 0).', '50 × 20 = 1 000; 9880 is 10 times too large (extra zero).') },
              { text: q('6 120 ÷ 20 → máy hiện 306', '6 120 ÷ 20 → screen shows 306'), bucket: 'ok',
                feedback: q('Ước lượng 6 000 : 20 = 300; 306 rất gần 300 nên hợp lí.', '6 000 ÷ 20 = 300; 306 is right near 300, so reasonable.') },
              { text: q('4 800 + 2 150 → máy hiện 2650', '4 800 + 2 150 → screen shows 2650'), bucket: 'bad',
                feedback: q('Ước lượng 5 000 + 2 000 = 7 000; 2650 còn nhỏ hơn cả 4 800 nên không hợp lí.', '5 000 + 2 000 = 7 000; 2650 is even less than 4 800, so it is not reasonable.') }
            ],
            explain: q('Số trên màn hình gần ước lượng thì hợp lí; lệch xa thì con bấm lại.', 'A screen number near the estimate is reasonable; if it is far off, enter it again.') }
        ]
      },

      apply: {
        intro: q(
          'Dùng máy tính cùng với ước lượng trong bốn việc thật: mua vở, chia giấy, cộng tiền và cắt dây. Các số trong bài đều là giả sử.',
          'Use a calculator together with estimating for four real jobs: buying notebooks, sharing paper, adding money and cutting string. All numbers here are made up.'
        ),
        questions: [
          { id: 'm5ca-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử gói A 12 quyển vở giá 102 000 đồng, gói B 15 quyển cùng loại giá 126 000 đồng. Bấm máy tìm giá một quyển: gói nào rẻ hơn?', 'Suppose Pack A has 12 notebooks for 102 000 dong and Pack B has 15 of the same kind for 126 000 dong. Find the price of one with a calculator: which pack is cheaper?'),
            options: [
              { text: q('Gói A rẻ hơn vì 102 000 đ ít hơn 126 000 đ', 'Pack A is cheaper: 102 000 beats 126 000'), feedback: q('102 000 đ ít hơn vì gói A chỉ có 12 quyển, còn gói B có tới 15 quyển. Phải chia để so giá 1 quyển.', '102 000 is lower only because Pack A has 12 books while Pack B has 15. Divide to compare 1 book.') },
              { text: q('Hai gói bằng giá nhau vì ước lượng đều 8 500 đ', 'Both cost the same since both estimate 8 500'), feedback: q('Hai giá rất sát nhau nên ước lượng chưa đủ. Con bấm máy chia cho đúng số quyển.', 'The two prices are very close, so an estimate is not enough. Divide by the exact number of books.') },
              { text: q('Gói B rẻ hơn (8 400 đ so với 8 500 đ/quyển)', 'Pack B is cheaper (8 400 vs 8 500 per book)'), correct: true, feedback: q('Đúng rồi. Gói A: 102 000 : 12 = 8 500 đ/quyển; gói B: 126 000 : 15 = 8 400 đ/quyển → gói B rẻ hơn.', 'Right! Pack A: 102 000 ÷ 12 = 8 500; Pack B: 126 000 ÷ 15 = 8 400 → Pack B is cheaper.') },
              { text: q('Gói A rẻ hơn đúng 24 000 đ khi trừ hai giá', 'Pack A is cheaper by 24 000 when subtracted'), feedback: q('24 000 đồng là tiền của 3 quyển thêm. Muốn so thì phải tính giá một quyển.', '24 000 dong pays for 3 extra books. To compare, find the price of one book.') }
            ],
            explain: q('102 000 : 12 = 8 500 đ/quyển; 126 000 : 15 = 8 400 đ/quyển. Hai số sát nhau nên bấm máy quyết định chọn gói B.', '102 000 ÷ 12 = 8 500; 126 000 ÷ 15 = 8 400. Because they are close, calculating shows Pack B wins.') },

          { id: 'm5ca-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Cô chia đều 143 tờ giấy màu cho 8 bàn. Máy hiện 143 ÷ 8 = 17.875, nên mỗi bàn được 17 tờ. Còn dư mấy tờ?', 'A teacher shares 143 coloured sheets among 8 tables. The screen shows 143 ÷ 8 = 17.875, so each table gets 17. How many are left over?'),
            answer: 7, tolerance: 0, unit: q('tờ', 'sheets'),
            commonErrors: [
              { value: 875, feedback: q('.875 là phần thập phân, không phải số tờ. Con tính xem 8 bàn đã nhận bao nhiêu tờ.', '.875 is a decimal part, not a number of sheets. Work out how many sheets the 8 tables received.') },
              { value: 8, feedback: q('Còn 8 tờ thì phát thêm được mỗi bàn một tờ. Số dư phải nhỏ hơn 8.', 'With 8 left, each table could get one more. The remainder must be less than 8.') },
              { value: 136, feedback: q('136 là số tờ đã phát. Đề hỏi số tờ còn lại.', '136 is how many were handed out. The question asks how many are left.') }
            ],
            wrongFeedback: q('Con tính xem 8 bàn đã nhận tất cả bao nhiêu tờ, rồi so với 143 tờ.', 'Work out how many sheets the 8 tables received in all, then compare with 143.'),
            explain: q('8 bàn nhận 17 × 8 = 136 tờ; số tờ giấy dư để cất lại tủ là 143 − 136 = 7 tờ.', '8 tables get 17 × 8 = 136 sheets; leftover sheets to store = 143 − 136 = 7 sheets.') },

          { id: 'm5ca-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử lớp trả 432 000 đồng tiền sách và 420 000 đồng tiền vở. Bạn thủ quỹ bấm tính tổng, máy hiện 12000. Bạn ấy bấm nhầm gì?', 'Suppose a class pays 432 000 dong for books and 420 000 for notebooks. The treasurer adds them, but the screen shows 12000. What went wrong?'),
            options: [
              { text: q('Bấm thừa một chữ số 0 nên kết quả bị giảm đi', 'Typed an extra 0, making the total smaller'), feedback: q('Bấm thừa chữ số 0 làm số lớn gấp 10 lần chứ không giảm từ hơn 800 000 xuống 12 000.', 'An extra zero makes a number 10 times larger, not drop from over 800 000 to 12 000.') },
              { text: q('Bấm nhầm dấu nhân thay vì dấu cộng hai khoản', 'Pressed multiply instead of plus for the two'), feedback: q('Nếu bấm nhầm dấu nhân thì tích của hai số hơn 400 000 sẽ cực lớn, không thể là 12 000.', 'Multiplying two numbers over 400 000 gives a huge product, never 12 000.') },
              { text: q('Bấm thiếu một số 0 ở khoản tiền mua quyển vở', 'Missed one 0 when typing the notebook cost'), feedback: q('Nếu gõ 42 000 thì 432 000 + 42 000 = 474 000, vẫn lớn hơn 12 000 rất nhiều.', 'Typing 42 000 gives 432 000 + 42 000 = 474 000, still far above 12 000.') },
              { text: q('Bấm nhầm dấu trừ thay vì dấu cộng hai khoản', 'Pressed minus instead of plus for both bills'), correct: true, feedback: q('Chính xác. Ước lượng tổng phải khoảng 850 000 đ; 432 000 − 420 000 = 12 000 chứng tỏ đã bấm nhầm dấu trừ.', 'Spot on! The sum should be around 850 000; 432 000 − 420 000 = 12 000 shows minus was pressed.') }
            ],
            explain: q('432 000 + 420 000 = 852 000 đ; màn hình hiện 12000 vì bấm nhầm dấu trừ (432 000 − 420 000 = 12 000).', '432 000 + 420 000 = 852 000; showing 12000 comes from pressing minus (432 000 − 420 000 = 12 000).') },

          { id: 'm5ca-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Con cắt sợi dây 9 m thành 4 đoạn bằng nhau. Máy hiện 9 ÷ 4 = 2.25. Mỗi đoạn dài bao nhiêu?', 'You cut a 9 m string into 4 equal pieces. The screen shows 9 ÷ 4 = 2.25. How long is each piece?'),
            options: [
              { text: q('2 m 25 mm, vì dấu chấm tách mét và mi-li-mét', '2 m 25 mm, because the dot splits m and mm'), feedback: q('1 m = 100 cm, nên một phần trăm của mét là 1 cm, không phải 1 mm.', '1 m = 100 cm, so one hundredth of a metre is 1 cm, not 1 mm.') },
              { text: q('2 m 25 cm, vì 2.25 trên màn hình là 2,25 m', '2 m 25 cm, since 2.25 on screen is 2.25 m'), correct: true, feedback: q('Đúng rồi. 2.25 trên máy đọc là 2,25 m = 2 m 25 cm; thử lại 2,25 × 4 = 9 m vừa khít.', 'Yes! 2.25 on screen is 2.25 m = 2 m 25 cm; check 2.25 × 4 = 9 m exactly.') },
              { text: q('225 m, vì bỏ dấu chấm nhỏ trên màn hình', '225 m, by dropping the dot on screen'), feedback: q('Sợi dây ban đầu chỉ dài 9 m, nên mỗi đoạn không thể dài tới 225 m được.', 'The whole string is only 9 m long, so each piece cannot possibly be 225 m.') },
              { text: q('2 m và dư 25 cm, vì 25 là đoạn dây thừa', '2 m with 25 cm left, as 25 is leftover'), feedback: q('Cắt 4 đoạn 2 m mới hết 8 m. 1 m còn lại cũng phải chia đều cho 4 đoạn.', 'Four pieces of 2 m use only 8 m. The last metre must be shared among the 4 pieces too.') }
            ],
            explain: q('9 : 4 = 2,25 m = 2 m 25 cm. Dấu chấm trên máy là dấu thập phân, cho biết chính xác độ dài mỗi đoạn.', '9 ÷ 4 = 2.25 m = 2 m 25 cm. The dot on screen is the decimal point showing each exact piece.') }
        ],
        mission: q(
          'Cùng bố mẹ lấy một hoá đơn siêu thị có 3–4 món, tự ước lượng tổng tiền trước rồi bấm máy tính kiểm tra. Rồi cố tình bấm thừa một số 0 xem ước lượng có giúp con phát hiện ngay không nhé.',
          'With a parent, pick a short receipt of 3–4 items, estimate the total first, then check on a calculator. Try typing an extra zero on purpose to see how fast estimation catches it.'
        )
      },

      review: {
        cards: [
          { id: 'm5ca-r1', front: q('Các phím AC, C (hay CE) và DEL khác nhau thế nào?', 'How do AC, C (or CE) and DEL differ?'),
            back: q('AC xoá hết phép tính. C hay CE thường chỉ xoá số đang gõ. DEL xoá một chữ số. Máy khác có thể khác, con nhìn màn hình.', 'AC clears the whole calculation. C or CE usually clears only the number being typed. DEL erases one digit. Other machines may differ, so watch the screen.') },
          { id: 'm5ca-r2', front: q('Màn hình máy tính hiện 8.75. Con viết và đọc số ấy thế nào?', 'A calculator screen shows 8.75. How do you read it?'),
            back: q('Viết là 8,75 (tám phẩy bảy mươi lăm). Dấu chấm trên máy là dấu phẩy thập phân, không phải dấu nghìn.', 'Eight point seven five. The screen dot is the decimal point; it does not group thousands.') },
          { id: 'm5ca-r3', front: q('Vì sao vẫn cần ước lượng dù đã có máy tính cầm tay?', 'Why should we still estimate when using a calculator?'),
            back: q('Vì người bấm có thể gõ thừa/thiếu chữ số 0 hoặc nhầm dấu; ước lượng phát hiện ngay kết quả lệch xa.', 'Because we can type extra or missing zeros or the wrong sign; estimation catches huge errors immediately.') },
          { id: 'm5ca-r4', front: q('Khi bấm phép chia không hết (ví dụ 23 ÷ 4 hiện 5.75), làm sao tìm số dư thật?', 'When a division shows a decimal (e.g. 23 ÷ 4 shows 5.75), how do you find the true remainder?'),
            back: q('Lấy phần nguyên thương nhân số chia rồi trừ khỏi số bị chia: 23 − 5 × 4 = 3 (dư 3, không phải dư 75).', 'Multiply the whole quotient by the divisor and subtract: 23 − 5 × 4 = 3 (remainder 3, not 75).') },
          { id: 'm5ca-r5', front: q('Muốn tính 10 + 6 × 7 trên máy bốn phép tính, vì sao không nên bấm liền?', 'Why not press 10 + 6 × 7 straight through on a 4-function calculator?'),
            back: q('Nhiều máy bốn phép làm 10 + 6 trước nên hiện 112. Bấm 6 × 7 = rồi + 10 = thì được 52.', 'Many 4-function machines do 10 + 6 first, so they show 112. Press 6 × 7 = and then + 10 = to get 52.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
