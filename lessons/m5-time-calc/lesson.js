/* m5-time-calc — Nhân, chia thời gian: mỗi phần dài bao lâu? (Toán 5, CT GDPT 2018: tính toán với số đo thời gian).
 * Chỉ phủ phần số đo thời gian; không phủ phần thể tích (cm³, dm³, m³).
 * Khuôn riêng L-AGY-03 bài 1: hook.answer = 2 (trong 4 phương án), bố cục 2 + 5 + 3, summary 3 băng ngang xếp chồng. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', PURPLE = '#6d28d9', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Hook: 1 h 20 min x 3 = ? (does NOT reveal 4 h) ---------- */
  // 3 equal session bars of 80 px each (1 px = 1 min)
  var picHook = card(
    T(200, 32, '3 buổi bơi giống nhau', '3 equal swim sessions', { size: 22, weight: 800, fill: INK }) +
    '<rect class="hook-bar" x="40" y="76" width="80" height="44" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect class="hook-bar" x="128" y="76" width="80" height="44" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect class="hook-bar" x="216" y="76" width="80" height="44" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<text x="80" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">1h20</text>' +
    '<text x="168" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">1h20</text>' +
    '<text x="256" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">1h20</text>' +
    '<text x="342" y="108" text-anchor="middle" font-size="28" font-weight="800" fill="' + ORANGE + '">= ?</text>' +
    T(200, 168, '1 giờ 20 phút × 3', '1 h 20 min × 3', { size: 24, weight: 800, fill: PURPLE }),
    218
  );

  /* ---------- Chain 1: Multiply time (1 h 35 min x 2 = 3 h 10 min; 2 min 40 s x 2 = 5 min 20 s) ---------- */
  // Scale: 1.5 px per min -> 60 min = 90 px, 35 min = 52.5 px (bar total = 142.5 px each)
  var picMulSplit = card(
    T(200, 32, '1 giờ 35 phút × 2', '1 h 35 min × 2', { size: 24, weight: 800, fill: INK }) +
    '<rect class="mul-h" x="30" y="74" width="90" height="38" rx="6" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect class="mul-m" x="120" y="74" width="52.5" height="38" rx="6" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2"/>' +
    '<rect class="mul-h" x="190" y="74" width="90" height="38" rx="6" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect class="mul-m" x="280" y="74" width="52.5" height="38" rx="6" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2"/>' +
    '<text x="75" y="101" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">1h</text>' +
    '<text x="146" y="101" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">35</text>' +
    '<text x="235" y="101" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">1h</text>' +
    '<text x="306" y="101" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">35</text>' +
    T(200, 158, 'Ra 2 giờ 70 phút', 'Gives 2 h 70 min', { size: 24, weight: 800, fill: PURPLE }),
    210
  );

  // Carry: 70 min = 60 min (216 px) + 10 min (36 px) -> exact 6:1 ratio
  var picMulCarry = card(
    T(200, 32, 'Gom 60 phút thành 1 giờ', 'Trade 60 min for 1 h', { size: 22, weight: 800, fill: INK }) +
    '<rect class="carry-60" x="28" y="76" width="216" height="52" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<rect class="carry-10" x="250" y="76" width="36" height="52" rx="6" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    T(136, 102, '60 phút = 1 giờ', '60 min = 1 h', { size: 22, weight: 800, fill: GREEN }) +
    T(340, 102, '+ 10p', '+ 10m', { size: 22, weight: 800, fill: ORANGE }) +
    T(200, 168, 'Đổi thành 3 giờ 10 phút', 'Becomes 3 h 10 min', { size: 24, weight: 800, fill: BLUE }),
    220
  );

  // Seconds carry: 2 min 40 s x 2 = 4 min 80 s = 5 min 20 s
  var picMulSec = card(
    T(200, 32, 'Phút và giây: đổi theo 60', 'Min & sec: base 60', { size: 22, weight: 800, fill: INK }) +
    '<rect x="24" y="74" width="352" height="60" rx="10" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    T(200, 104, '2 phút 40 giây × 2', '2 min 40 s × 2', { size: 22, weight: 800, fill: INK }) +
    T(200, 166, '= 4p 80s → 5 phút 20 giây', '= 4m 80s → 5 min 20 s', { size: 22, weight: 800, fill: PURPLE }),
    222
  );

  /* ---------- Chain 2: Divide time (5 h 24 min : 4 = 1 h 21 min) ---------- */
  var picDivHours = card(
    T(200, 32, '5 giờ 24 phút : 4', '5 h 24 min ÷ 4', { size: 24, weight: 800, fill: INK }) +
    // 4 equal hour blocks (54 px each) + 1 leftover hour block (54 px)
    '<rect class="dh-blk" x="30" y="76" width="54" height="44" rx="5" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect class="dh-blk" x="88" y="76" width="54" height="44" rx="5" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect class="dh-blk" x="146" y="76" width="54" height="44" rx="5" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect class="dh-blk" x="204" y="76" width="54" height="44" rx="5" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect class="dh-rem" x="282" y="76" width="54" height="44" rx="5" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
    '<text x="144" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">4 × 1h</text>' +
    '<text x="309" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + RED + '">1h</text>' +
    T(200, 166, '5 giờ : 4 = 1 giờ, dư 1 giờ', '5 h ÷ 4 = 1 h, 1 h left', { size: 22, weight: 800, fill: RED }),
    216
  );

  var picDivTrade = card(
    T(200, 30, 'Đổi giờ dư sang phút', 'Trade left hour to min', { size: 22, weight: 800, fill: INK }) +
    '<rect x="30" y="68" width="340" height="54" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
    T(200, 96, '1 giờ dư = 60 phút', '1 h left = 60 min', { size: 22, weight: 800, fill: RED }) +
    '<rect x="30" y="132" width="340" height="54" rx="10" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    T(200, 160, '60 + 24 = 84 phút', '60 + 24 = 84 min', { size: 22, weight: 800, fill: ORANGE }),
    206
  );

  var picDivDone = card(
    T(200, 32, 'Chia nốt phần phút', 'Divide the minutes', { size: 22, weight: 800, fill: INK }) +
    '<rect class="dm-part" x="28" y="76" width="82" height="44" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<rect class="dm-part" x="114" y="76" width="82" height="44" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<rect class="dm-part" x="200" y="76" width="82" height="44" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<rect class="dm-part" x="286" y="76" width="82" height="44" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<text x="69" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">21</text>' +
    '<text x="155" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">21</text>' +
    '<text x="241" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">21</text>' +
    '<text x="327" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">21</text>' +
    T(200, 168, '84 : 4 = 21 → 1 giờ 21 phút', '84 ÷ 4 = 21 → 1 h 21 min', { size: 22, weight: 800, fill: GREEN }),
    216
  );

  /* ---------- Connect figure (m5tc-p4): 2 equal runs of 38 min 45 s ---------- */
  // Two equal proportional bars (155 px each)
  var picConnect = card(
    T(200, 32, '2 lượt xem phim bằng nhau', '2 equal film screenings', { size: 22, weight: 800, fill: INK }) +
    '<rect class="conn-bar" x="32" y="76" width="155" height="54" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect class="conn-bar" x="213" y="76" width="155" height="54" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(109.5, 102, '38p 45s', '38m 45s', { size: 22, weight: 800, fill: BLUE }) +
    T(290.5, 102, '38p 45s', '38m 45s', { size: 22, weight: 800, fill: BLUE }) +
    '<text x="200" y="108" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">+</text>' +
    '<path d="M32,138 V148 H368 V138" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(200, 178, 'Tổng thời gian = ?', 'Total time = ?', { size: 24, weight: 800, fill: ORANGE }),
    224
  );

  /* ---------- Summary map: 3 stacked horizontal bands (400 x 460) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="460" rx="16" fill="#f8fafc"/>';
    // Band 1: Multiply
    s += '<rect class="sum-band" x="14" y="14" width="372" height="128" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(200, 44, '1. Nhân thời gian', '1. Multiply time', { size: 22, weight: 800, fill: BLUE });
    s += T(200, 96, 'Nhân từng đơn vị → đổi 60', 'Multiply parts → trade 60', { size: 22, weight: 700, fill: INK });
    // Band 2: Divide
    s += '<rect class="sum-band" x="14" y="156" width="372" height="128" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += T(200, 186, '2. Chia thời gian', '2. Divide time', { size: 22, weight: 800, fill: GREEN });
    s += T(200, 238, 'Chia giờ → đổi dư × 60', 'Divide h → trade left × 60', { size: 22, weight: 700, fill: INK });
    // Band 3: Split 2 bottom boxes (24 h = 1 day | decimal trap)
    s += '<rect class="sum-box" x="14" y="298" width="178" height="148" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += T(103, 332, 'Ngày – giờ', 'Day – hour', { size: 22, weight: 800, fill: ORANGE });
    s += T(103, 392, '24h = 1 ngày', '24h = 1 day', { size: 22, weight: 800, fill: INK });

    s += '<rect class="sum-box" x="208" y="298" width="178" height="148" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>';
    s += T(297, 332, 'Tránh bẫy', 'Watch out', { size: 22, weight: 800, fill: RED });
    s += T(297, 392, '3h60 → 4h', '3h60 → 4h', { size: 22, weight: 800, fill: INK });
    return s + '</svg>';
  })();

  /* Key point badges (viewBox 400x160, size 22) */
  var kpMul = card(T(200, 56, '60 phút = 1 giờ', '60 min = 1 h', { size: 24, weight: 800, fill: BLUE }) +
    T(200, 114, '60 giây = 1 phút', '60 s = 1 min', { size: 24, weight: 800, fill: PURPLE }), 160);
  var kpDiv = card(T(200, 56, 'Chia giờ trước', 'Divide hours first', { size: 24, weight: 800, fill: GREEN }) +
    T(200, 114, 'Dư giờ → đổi phút', 'Left hours → min', { size: 24, weight: 800, fill: ORANGE }), 160);
  var kpDay = card(T(200, 56, '1 ngày = 24 giờ', '1 day = 24 hours', { size: 24, weight: 800, fill: ORANGE }) +
    T(200, 114, 'Không đổi theo 60', 'Never by 60', { size: 22, weight: 700, fill: MUTED }), 160);
  var kpEst = card(T(200, 56, 'Ước lượng trước', 'Estimate first', { size: 24, weight: 800, fill: PURPLE }) +
    T(200, 114, 'Sát mốc → tính đúng', 'Close → exact', { size: 22, weight: 700, fill: RED }), 160);

  KL.registerLesson({
    id: 'm5-time-calc',
    version: 1,
    minutes: 30,
    summary: q(
      'Nhân hay chia giờ, phút, ngày thế nào để không nhầm mốc 60 và 24 khi lập lịch?',
      'How do we multiply and divide hours, minutes and days without mixing up 60 and 24?'
    ),

    terms: [
      { vi: 'nhân số đo thời gian', en: 'multiplying time', note: q('nhân từng đơn vị rồi đổi theo mốc 60 hoặc 24', 'multiply each unit, then regroup by 60 or 24') },
      { vi: 'chia số đo thời gian', en: 'dividing time', note: q('chia đơn vị lớn trước, đổi phần dư ra đơn vị nhỏ rồi chia tiếp', 'divide larger units first, convert leftovers to smaller units') },
      { vi: 'đổi đơn vị thời gian', en: 'regrouping time units', note: q('1 ngày = 24 giờ; 1 giờ = 60 phút; 1 phút = 60 giây', '1 day = 24 h; 1 h = 60 min; 1 min = 60 s') },
      { vi: 'phần giờ dư', en: 'leftover hours', note: q('số giờ còn thừa sau khi chia, đổi sang phút bằng cách nhân 60', 'hours left after dividing, multiplied by 60 to become minutes') },
      { vi: 'ước lượng thời gian', en: 'time estimation', note: q('nhẩm gần đúng để kiểm kết quả, nhưng sát mốc phải tính chính xác', 'rough check for reasonableness; compute exactly when values are close') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 58 | Nhân Chia Số Đo Thời Gian Với Một Số | Trang 71 - 72 | Kết Nối Tri Thức | Tiết 1', 'Grade 5 Maths Lesson 58: Multiplying and dividing time by a number, Part 1 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=WNJ84wx4qyc' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 58 | Nhân Chia Số Đo Thời Gian Với Một Số | Trang 73 - 74 | Kết Nối Tri Thức | Tiết 2', 'Grade 5 Maths Lesson 58: Multiplying and dividing time by a number, Part 2 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=JClyAJI3Q8c' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Nhân và đổi giờ phút cho tiểu học (tiếng Anh)', 'Multiplying hours and minutes for kids (English)'),
        url: search('multiplying hours and minutes regrouping grade 5') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chia số đo thời gian có dư giờ (tiếng Anh)', 'Dividing hours and minutes with remainder (English)'),
        url: search('dividing hours and minutes word problems grade 5') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Giả sử mỗi buổi tập bơi kéo dài 1 giờ 20 phút, tuần này An tập 3 buổi giống nhau.',
          'Suppose each swim session lasts 1 hour 20 minutes, and An swims 3 sessions this week.'
        ),
        figure: {
          svg: picHook,
          alt: q('Ba thanh bằng nhau ghi 1 giờ 20 phút nối tiếp nhau, bên cạnh là dấu hỏi.', 'Three equal bars labelled 1 h 20 min joined in a row with a question mark.')
        },
        prompt: q('Tổng thời gian tập bơi trong tuần là bao nhiêu?', 'What is the total swim time for the week?'),
        options: [
          { text: q('3 giờ 20 phút', '3 hours 20 minutes') },
          { text: q('4 giờ 20 phút', '4 hours 20 minutes') },
          { text: q('4 giờ', '4 hours') },
          { text: q('3 giờ 40 phút', '3 hours 40 minutes') }
        ],
        answer: 2,
        reveal: q(
          'Tổng là **4 giờ**. Nhân từng đơn vị được 3 giờ 60 phút, rồi đổi 60 phút thành 1 giờ nên thành 4 giờ tròn.',
          'The total is **4 hours**. Multiplying each unit gives 3 h 60 min, and trading 60 min for 1 h makes 4 hours.'
        )
      },

      explore: {
        intro: q(
          'Dùng **Băng giờ xếp khối** dưới đây để xếp nhiều buổi nối tiếp nhau (Nhân) hoặc cắt băng giờ thành các phần đều nhau (Chia).',
          'Use the **Time Strip** below to place sessions end to end (Multiply) or cut a strip into equal parts (Divide).'
        ),
        widget: 'm5-time-calc/time-strip',
        tasks: [
          { id: 't-mul-carry', auto: true, text: q('Ở chế độ Nhân, chỉnh số buổi hoặc độ dài buổi để số phút vượt 60 và gom thành giờ mới.', 'In Multiply mode, adjust sessions or length so minutes reach 60 and bundle into an hour.') },
          { id: 't-div-rem', auto: true, text: q('Chuyển sang chế độ Chia rồi đổi số phần để xuất hiện giờ dư phải đổi ra phút.', 'Switch to Divide mode and change the divisor to see leftover hours converted to minutes.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Thời gian không theo hệ 100. Phút, giây đổi theo 60; giờ sang ngày đổi theo 24.', 'Time does not use base 100. Minutes and seconds trade by 60; hours to days by 24.') },

          { type: 'chain', title: q('Nhân thời gian rồi gom theo mốc 60', 'Multiply time and regroup by 60'), items: [
            { svg: picMulSplit, alt: q('Hai thanh 1 giờ 35 phút gộp thành 2 giờ 70 phút.', 'Two bars of 1 h 35 min combine into 2 h 70 min.'),
              text: q('1 giờ 35 phút × 2 cho ra 2 giờ 70 phút.', '1 h 35 min × 2 gives 2 h 70 min.') },
            { svg: picMulCarry, alt: q('Tách 70 phút thành 60 phút bằng 1 giờ và 10 phút lẻ, được 3 giờ 10 phút.', 'Split 70 min into 60 min (1 h) and 10 min left, giving 3 h 10 min.'),
              text: q('Đổi 60 phút thành 1 giờ: được 3 giờ 10 phút.', 'Trade 60 min for 1 h to get 3 h 10 min.') },
            { svg: picMulSec, alt: q('2 phút 40 giây nhân 2 bằng 4 phút 80 giây, đổi thành 5 phút 20 giây.', '2 min 40 s times 2 is 4 min 80 s, traded to 5 min 20 s.'),
              text: q('Phút và giây cũng vậy: 80 giây thành 1 phút 20 giây.', 'Minutes and seconds work the same: 80 s becomes 1 min 20 s.') }
          ] },

          { type: 'check', question: { id: 'm5tc-c1', type: 'mcq',
            prompt: q('Giả sử lớp tập hát 3 buổi, mỗi buổi 1 giờ 45 phút. Bảng nào ghi đúng tổng thời gian?', 'Suppose a choir practises 3 sessions of 1 h 45 min each. Which board shows the right total?'),
            options: [
              { text: q('5 giờ 15 phút', '5 hours 15 minutes'), correct: true, feedback: q('Đúng rồi. 1 giờ × 3 = 3 giờ, 45 phút × 3 = 135 phút = 2 giờ 15 phút, tổng là 5 giờ 15 phút.', 'Yes! 1 h × 3 = 3 h, 45 min × 3 = 135 min = 2 h 15 min, totalling 5 h 15 min.') },
              { text: q('4 giờ 35 phút', '4 hours 35 minutes'), feedback: q('Con đổi 135 phút theo hệ 100 rồi. 1 giờ là 60 phút, nên 135 phút bằng 2 giờ 15 phút.', 'You traded 135 min by 100. One hour is 60 min, so 135 min is 2 h 15 min.') },
              { text: q('3 giờ 45 phút', '3 hours 45 minutes'), feedback: q('Con mới nhân 1 giờ × 3 mà quên nhân 45 phút với 3 buổi.', 'You multiplied 1 h × 3 but forgot to multiply 45 min by 3.') },
              { text: q('5 giờ 35 phút', '5 hours 35 minutes'), feedback: q('2 giờ bằng 120 phút, lấy 135 − 120 còn 15 phút chứ không phải 35 phút.', '2 hours is 120 min, so 135 − 120 leaves 15 min, not 35 min.') }
            ],
            explain: q('Nhân từng đơn vị được 3 giờ 135 phút; vì 135 = 60 × 2 + 15 nên đổi thành 5 giờ 15 phút.', 'Multiplying gives 3 h 135 min; since 135 = 60 × 2 + 15, this becomes 5 h 15 min.') } },

          { type: 'chain', title: q('Chia thời gian khi có giờ dư', 'Divide time when hours remain'), items: [
            { svg: picDivHours, alt: q('5 giờ chia 4 được 4 khối 1 giờ và dư 1 khối giờ màu đỏ.', '5 h divided by 4 gives four 1 h blocks and 1 red leftover hour.'),
              text: q('Chia giờ trước: 5 giờ : 4 được 1 giờ, dư 1 giờ.', 'Divide hours first: 5 h ÷ 4 gives 1 h, 1 h left.') },
            { svg: picDivTrade, alt: q('Đổi 1 giờ dư thành 60 phút rồi cộng 24 phút có sẵn thành 84 phút.', 'Convert 1 leftover hour to 60 min and add 24 min to get 84 min.'),
              text: q('Đổi giờ dư ra phút rồi gộp vào: 60 + 24 = 84 phút.', 'Trade leftover hours to minutes and add: 60 + 24 = 84 min.') },
            { svg: picDivDone, alt: q('Chia 84 phút thành 4 phần bằng nhau, mỗi phần 21 phút.', 'Split 84 min into 4 equal parts of 21 min each.'),
              text: q('Chia tiếp 84 : 4 = 21 phút, được 1 giờ 21 phút.', 'Divide 84 ÷ 4 = 21 min, giving 1 h 21 min.') }
          ] },

          { type: 'check', question: { id: 'm5tc-c2', type: 'mcq',
            prompt: q('Giả sử nhóm có 5 giờ 30 phút chia đều cho 3 tiết thực hành. Mỗi tiết dài bao lâu?', 'Suppose a group splits 5 h 30 min equally into 3 lab sessions. How long is each session?'),
            options: [
              { text: q('1 giờ 10 phút', '1 hour 10 minutes'), feedback: q('Con bỏ quên 2 giờ dư rồi. Đổi 2 giờ = 120 phút, cộng 30 phút được 150 phút rồi mới chia 3.', 'You skipped the 2 leftover hours. Trade 2 h = 120 min, add 30 min to get 150 min, then divide by 3.') },
              { text: q('1 giờ 50 phút', '1 hour 50 minutes'), correct: true, feedback: q('Chuẩn rồi. 5 : 3 được 1 giờ dư 2 giờ; đổi thành 120 + 30 = 150 phút; 150 : 3 = 50 phút.', 'Spot on! 5 ÷ 3 = 1 h rem 2 h; trade to 120 + 30 = 150 min; 150 ÷ 3 = 50 min.') },
              { text: q('1 giờ 40 phút', '1 hour 40 minutes'), feedback: q('120 : 3 = 40 phút mới là phần từ 2 giờ dư; con quên cộng thêm 30 phút sẵn có.', '120 ÷ 3 = 40 min is only from the 2 leftover hours; add the 30 min first.') },
              { text: q('2 giờ 10 phút', '2 hours 10 minutes'), feedback: q('Thử lại: 2 giờ 10 phút × 3 = 6 giờ 30 phút, lớn hơn 5 giờ 30 phút.', 'Check: 2 h 10 min × 3 = 6 h 30 min, which is more than 5 h 30 min.') }
            ],
            explain: q('5 giờ : 3 = 1 giờ dư 2 giờ (= 120 phút); gộp 150 phút : 3 = 50 phút → 1 giờ 50 phút.', '5 h ÷ 3 = 1 h rem 2 h (120 min); 150 min ÷ 3 = 50 min → 1 h 50 min.') } },

          { type: 'callout', kind: 'tip', text: q('Với **ngày và giờ**, nhớ mốc **24 giờ = 1 ngày**, không phải 60. Ví dụ 16 giờ × 2 = 32 giờ = 1 ngày 8 giờ.', 'For **days and hours**, trade by **24 h = 1 day**, never 60. For example, 16 h × 2 = 32 h = 1 day 8 h.') },

        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ 3 băng ngang: Nhân thời gian đổi theo 60, Chia thời gian đổi phần dư sang phút, mốc 24 giờ bằng 1 ngày và ví dụ 3 giờ 60 phút đổi thành 4 giờ.', 'Three horizontal bands: Multiply and regroup by 60, Divide and convert leftover hours, 24 h = 1 day, and 3 h 60 min becoming 4 h.'),
          caption: q('Nhân, chia thời gian và hai mốc đổi 60 – 24.', 'Multiplying, dividing time and the 60 and 24 trade rules.')
        },
        keyPoints: [
          { svg: kpMul, alt: q('Đổi 60 phút thành 1 giờ, 60 giây thành 1 phút.', 'Trade 60 min for 1 h, 60 s for 1 min.'), text: q('Nhân từng đơn vị, đổi theo 60.', 'Multiply units, regroup by 60.') },
          { svg: kpDiv, alt: q('Chia giờ trước, đổi giờ dư sang phút rồi chia tiếp.', 'Divide hours first, convert leftover hours to minutes.'), text: q('Chia lớn trước, đổi dư ra phút.', 'Divide big first, trade leftovers.') },
          { svg: kpDay, alt: q('24 giờ bằng 1 ngày, không đổi theo 60.', '24 hours equal 1 day, never 60.'), text: q('Ngày và giờ đổi theo mốc 24.', 'Days and hours trade by 24.') },
          { svg: kpEst, alt: q('Ước lượng để kiểm, sát mốc phải tính chính xác.', 'Estimate to check; compute exactly when close.'), text: q('Ước lượng kiểm nhanh, sát mốc tính kĩ.', 'Estimate to check; compute if close.') }
        ],
        links: [
          { lesson: 's3-museum-visit', note: q('Ở lớp 3 con đã học cộng giờ phút có nhớ 60 phút thành 1 giờ. Bài này mở rộng sang nhân và chia nhiều phần bằng nhau.', 'In grade 3 you added hours and minutes by trading 60 min for 1 h. This lesson extends that to multiplying and dividing.') },
          { lesson: 'p6-time', note: q('Lên lớp 6 con sẽ gặp lại mốc 60 khi đổi giờ thập phân và đọc đồng hồ bấm giây trong thí nghiệm.', 'In grade 6 you will reuse base 60 for decimal hours and timing experiments with a stopwatch.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm5tc-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Giả sử có 4 tiết đọc sách, mỗi tiết 2 giờ 15 phút. Minh đổi thành 2,15 giờ rồi nhân 4 được 8,6 giờ. Minh sai ở bước nào?', 'Suppose there are 4 reading sessions of 2 h 15 min each. Minh converts to 2.15 h and multiplies by 4 to get 8.6 h. Where is Minh wrong?'),
            options: [
              { text: q('Đổi 2 giờ 15 phút thành 2,15 giờ là sai, vì 1 giờ có 60 phút', 'Writing 2 h 15 min as 2.15 h is wrong since 1 h has 60 min'), correct: true, feedback: q('Chính xác. 15 phút là 1/4 giờ (0,25 giờ), nên 2 giờ 15 phút = 2,25 giờ. Nhân 4 đúng bằng 9 giờ.', 'Exactly! 15 min is a quarter hour (0.25 h), so 2 h 15 min = 2.25 h, and × 4 gives 9 hours.') },
              { text: q('Nhân nhầm 2,15 với 4 thành 8,6; đúng ra tích đó bằng 8,4 giờ', 'Multiplied 2.15 × 4 wrongly as 8.6; the product should be 8.4'), feedback: q('Phép nhân 2,15 × 4 = 8,6 không sai; chỗ sai nằm ở bước viết 15 phút thành 0,15 giờ.', '2.15 × 4 = 8.6 is right arithmetic; the mistake was turning 15 min into 0.15 h.') },
              { text: q('Không được nhân số đo thời gian với 4 mà phải cộng bốn lần', 'You cannot multiply time by 4 and must add four times instead'), feedback: q('Nhân từng đơn vị với 4 rất nhanh và đúng: 8 giờ 60 phút = 9 giờ.', 'Multiplying each unit by 4 works cleanly: 8 h 60 min = 9 h.') },
              { text: q('Đổi đúng 2,15 giờ, chỉ sai vì quên cộng thêm 15 phút vào cuối', '2.15 h is right; the mistake was forgetting to add 15 min at the end'), feedback: q('Sai ngay từ bước đổi: số đo hai đơn vị giờ–phút không đổi theo hệ 100.', 'The conversion itself was wrong because hours and minutes do not use base 100.') }
            ],
            explain: q('2 giờ 15 phút không bằng 2,15 giờ. Nhân trực tiếp từng đơn vị: 2 giờ 15 phút × 4 = 8 giờ 60 phút = 9 giờ.', '2 h 15 min is not 2.15 h. Multiply each unit: 2 h 15 min × 4 = 8 h 60 min = 9 h.') },

          { id: 'm5tc-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử máy bơm tưới vườn chạy 18 giờ mỗi tuần. Nếu cho chạy đều 3 tuần như vậy để hẹn mốc bảo dưỡng, tổng thời gian máy chạy đổi ra ngày và giờ là bao nhiêu?', 'Suppose a garden pump runs 18 hours per week. Over 3 weeks to set a maintenance check, what is the total run time in days and hours?'),
            options: [
              { text: q('4 ngày 6 giờ', '4 days 6 hours'), feedback: q('Con đổi 1 ngày = 12 giờ rồi (54 : 12 = 4 dư 6). Một ngày đêm có đủ 24 giờ.', 'You used 12 hours per day (54 ÷ 12 = 4 rem 6). A full day has 24 hours.') },
              { text: q('2 ngày 6 giờ', '2 days 6 hours'), correct: true, feedback: q('Chuẩn rồi. 18 × 3 = 54 giờ; vì 54 = 24 × 2 + 6 nên tổng là 2 ngày 6 giờ.', 'Right! 18 × 3 = 54 hours; since 54 = 24 × 2 + 6, that is 2 days 6 hours.') },
              { text: q('Chưa đủ 1 ngày', 'Under 1 day'), feedback: q('Con đang lấy mốc 60 của phút. Chỉ cần đủ 24 giờ là đã thành 1 ngày rồi.', 'You used the 60-minute rule. Just 24 hours already make 1 day.') },
              { text: q('1 ngày 30 giờ', '1 day 30 hours'), feedback: q('30 giờ vẫn lớn hơn 24 giờ, nên con cần đổi tiếp 24 giờ nữa thành 2 ngày 6 giờ.', '30 hours is still over 24 hours, so trade another 24 hours to get 2 days 6 hours.') }
            ],
            explain: q('18 giờ × 3 = 54 giờ; chia cho 24 được 2 ngày, dư 6 giờ.', '18 h × 3 = 54 h; dividing by 24 gives 2 days with 6 hours left.') },

          { id: 'm5tc-p3', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nhóm 4 bạn có 11 phút 16 giây chia đều để thuyết trình. Mỗi bạn được nói 2 phút và tối đa bao nhiêu giây?', 'Suppose a group of 4 shares 11 min 16 s equally to present. Each pupil gets 2 minutes and how many seconds at most?'),
            answer: 49, tolerance: 0, unit: q('giây', 'seconds'),
            commonErrors: [
              { value: 4, feedback: q('Con quên đổi 3 phút dư ra giây nên chỉ lấy 16 : 4 = 4. Đổi 3 phút = 180 giây rồi gộp 196 : 4.', 'You skipped the 3 leftover minutes and only did 16 ÷ 4 = 4. Convert 3 min = 180 s, then divide 196 ÷ 4.') },
              { value: 79, feedback: q('Con đổi 3 phút thành 300 giây theo hệ 100 rồi (316 : 4 = 79). Đúng là 3 × 60 = 180 giây.', 'You used 300 s for 3 min (316 ÷ 4 = 79). Use 3 × 60 = 180 s instead.') },
              { value: 19, feedback: q('11 : 4 được 2 dư 3 phút (180 giây), không phải dư 1 phút (60 giây).', '11 ÷ 4 = 2 with 3 min left (180 s), not 1 min left (60 s).') }
            ],
            wrongFeedback: q('Chia 11 phút : 4 được 2 phút dư 3 phút; đổi 3 phút = 180 giây, cộng 16 giây rồi chia 4.', 'Divide 11 min ÷ 4 = 2 min rem 3 min; trade 3 min = 180 s, add 16 s, then divide by 4.'),
            explain: q('11 phút : 4 = 2 phút dư 3 phút (= 180 giây); (180 + 16) : 4 = 196 : 4 = 49 giây.', '11 min ÷ 4 = 2 min rem 3 min (180 s); (180 + 16) ÷ 4 = 49 s.') },

          { id: 'm5tc-p4', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Hai thanh bằng nhau ghi 38 phút 45 giây ghép nối tiếp với dấu hỏi tổng thời gian.', 'Two equal bars labelled 38 min 45 s joined with a question mark for total time.')
            },
            prompt: q('Nối bài Thăm di tích và Đo thời gian: giả sử hai lượt chiếu phim ở bảo tàng kéo dài 2 lần, mỗi lần 38 phút 45 giây. Chọn mốc đúng để hẹn chuông báo hết cả hai lượt.', 'Linking Heritage Visits and Time: suppose two museum film runs take 38 min 45 s each. Pick the right total duration to set the timer.'),
            options: [
              { text: q('1 giờ 16 phút 90 giây', '1 h 16 min 90 s'), feedback: q('90 giây lớn hơn 60 giây nên phải đổi thành 1 phút 30 giây rồi cộng vào 16 phút.', '90 s is over 60 s, so trade it for 1 min 30 s and add to 16 min.') },
              { text: q('1 giờ 16 phút 45 giây', '1 h 16 min 45 s'), feedback: q('Con mới nhân 38 phút × 2 = 76 phút mà quên nhân 45 giây với 2.', 'You multiplied 38 min × 2 = 76 min but forgot to multiply 45 s by 2.') },
              { text: q('1 giờ 17 phút 30 giây', '1 h 17 min 30 s'), correct: true, feedback: q('Đúng rồi. 76 phút 90 giây đổi 90 giây thành 1 phút 30 giây được 77 phút 30 giây = 1 giờ 17 phút 30 giây.', 'Right! 76 min 90 s becomes 77 min 30 s, which trades to 1 h 17 min 30 s.') },
              { text: q('1 giờ 16 phút 30 giây', '1 h 16 min 30 s'), feedback: q('Con lấy phần lẻ 30 giây từ 90 giây nhưng quên nhớ 1 phút sang cột phút.', 'You kept the 30 s from 90 s but forgot to carry 1 minute into the minutes.') }
            ],
            explain: q('38 phút 45 giây × 2 = 76 phút 90 giây = 77 phút 30 giây = 1 giờ 17 phút 30 giây.', '38 min 45 s × 2 = 76 min 90 s = 77 min 30 s = 1 h 17 min 30 s.') },

          { id: 'm5tc-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp 4 bước chia 7 giờ 40 phút : 4 theo đúng thứ tự.', 'Put the 4 steps for dividing 7 h 40 min ÷ 4 in the right order.'),
            items: [
              { text: q('Chia số giờ: 7 giờ : 4 được 1 giờ, dư 3 giờ', 'Divide hours: 7 h ÷ 4 gives 1 h, 3 h left') },
              { text: q('Đổi phần dư: 3 giờ = 180 phút', 'Trade leftovers: 3 h = 180 min') },
              { text: q('Gộp số phút: 180 phút + 40 phút = 220 phút', 'Add minutes: 180 min + 40 min = 220 min') },
              { text: q('Chia số phút: 220 : 4 = 55 phút (được 1 giờ 55 phút)', 'Divide minutes: 220 ÷ 4 = 55 min (gives 1 h 55 min)') }
            ],
            wrongFeedback: q('Luôn chia giờ trước, đổi giờ dư sang phút, cộng vào số phút sẵn có rồi mới chia phút.', 'Always divide hours first, convert leftover hours to minutes, add the existing minutes, then divide.'),
            explain: q('Bốn bước: chia giờ → đổi giờ dư ra phút → cộng số phút → chia tiếp cho 4.', 'Four steps: divide hours → convert leftover hours → add minutes → divide by 4.') }
        ]
      },

      apply: {
        intro: q(
          'Từ chọn lịch tập, hẹn mốc bảo dưỡng máy tưới đến chia giờ thuyết trình, con hãy tính thật chuẩn để quyết định nhé.',
          'From picking practice plans to setting pump checks and sharing presentation time, calculate cleanly to decide.'
        ),
        questions: [
          { id: 'm5tc-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử cuối tuần con có đúng 7 giờ để tập đàn. Lịch A gồm 5 buổi, mỗi buổi 1 giờ 26 phút; lịch B gồm 4 buổi, mỗi buổi 1 giờ 44 phút. Ước lượng thấy cả hai đều gần 7 giờ. Tính đúng thì chọn lịch nào để không vượt 7 giờ?', 'Suppose you have 7 hours to practise music. Plan A is 5 sessions of 1 h 26 min; Plan B is 4 sessions of 1 h 44 min. Both estimate near 7 h. Compute accurately: which plan fits within 7 hours?'),
            options: [
              { text: q('Chọn lịch A (6 giờ 30 phút), vì 130 phút đổi ra 1 giờ 30 phút', 'Pick Plan A (6 h 30 min), as 130 min is 1 h 30 min'), feedback: q('Con đổi 130 phút theo hệ 100 rồi. 130 phút = 2 giờ 10 phút, nên lịch A dài tới 7 giờ 10 phút (vượt mốc).', 'You converted 130 min by 100. 130 min = 2 h 10 min, so Plan A is 7 h 10 min (over the limit).') },
              { text: q('Chọn lịch nào cũng được, vì cả hai đều ước lượng tròn 7 giờ', 'Either plan works, since both estimate around 7 hours'), feedback: q('Khi hai kết quả rất sát mốc 7 giờ, ước lượng không đủ để quyết; phải tính chính xác từng phút.', 'When two totals are very close to 7 h, estimation cannot decide; you must calculate exactly.') },
              { text: q('Chọn lịch B (6 giờ 56 phút), vì lịch A ra tới 7 giờ 10 phút', 'Plan B (6 h 56 min), because Plan A totals 7 h 10 min'), correct: true, feedback: q('Chính xác. Lịch A = 5 giờ 130 phút = 7 giờ 10 phút (quá 10 phút); lịch B = 4 giờ 176 phút = 6 giờ 56 phút (vừa đủ).', 'Exact! Plan A = 5 h 130 min = 7 h 10 min (10 min over); Plan B = 4 h 176 min = 6 h 56 min (fits).') },
              { text: q('Cả hai đều vượt 7 giờ, vì lịch B làm tròn ra 8 giờ', 'Both exceed 7 hours, because Plan B rounds up to 8 h'), feedback: q('Làm tròn 1 giờ 44 phút lên 2 giờ làm tổng to ra. Tính đúng: 4 giờ 176 phút = 6 giờ 56 phút.', 'Rounding 1 h 44 min up to 2 h inflates it. Exactly: 4 h 176 min = 6 h 56 min.') }
            ],
            explain: q('Lịch A = 7 giờ 10 phút > 7 giờ; lịch B = 6 giờ 56 phút < 7 giờ. Hai số sát nhau nên cần tính chính xác.', 'Plan A = 7 h 10 min > 7 h; Plan B = 6 h 56 min < 7 h. Close numbers need exact calculation.') },

          { id: 'm5tc-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử hệ thống tưới nhỏ giọt ở vườn trường chạy 5 giờ 50 phút mỗi ngày. Sau 6 ngày liên tiếp, tổng thời gian máy đã hoạt động là 1 ngày và bao nhiêu giờ?', 'Suppose the school drip-irrigation system runs 5 h 50 min each day. After 6 straight days, total run time is 1 day and how many hours?'),
            answer: 11, tolerance: 0, unit: q('giờ', 'hours'),
            commonErrors: [
              { value: 6, feedback: q('Con mới tính 5 × 6 = 30 giờ rồi trừ 24, quên nhân 50 phút × 6 = 300 phút = 5 giờ.', 'You did 5 × 6 = 30 h minus 24 and forgot 50 min × 6 = 300 min = 5 h.') },
              { value: 9, feedback: q('300 phút = 5 giờ (300 : 60), không phải 3 giờ theo hệ 100. Tổng 35 giờ = 1 ngày 11 giờ.', '300 min = 5 h (300 ÷ 60), not 3 h by 100. Total 35 h = 1 day 11 h.') },
              { value: 35, feedback: q('35 giờ là tổng số giờ; đề hỏi “1 ngày và bao nhiêu giờ”, con trừ đi 24 giờ của 1 ngày.', '35 h is the total hours; subtract 24 hours for 1 day to get 11 hours.') }
            ],
            wrongFeedback: q('Tính 5 giờ 50 phút × 6 = 30 giờ 300 phút = 35 giờ, rồi đổi 24 giờ thành 1 ngày.', 'Compute 5 h 50 min × 6 = 30 h 300 min = 35 h, then trade 24 h for 1 day.'),
            explain: q('5 giờ 50 phút × 6 = 30 giờ 300 phút = 35 giờ = 1 ngày 11 giờ.', '5 h 50 min × 6 = 30 h 300 min = 35 h = 1 day 11 h.') },

          { id: 'm5tc-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử buổi sinh hoạt dành 3 giờ 15 phút chia đều cho 5 tổ thuyết trình. Tổ 3 dự kiến nói 42 phút, tổ 4 dự kiến nói 36 phút. Tổ nào cần rút ngắn bài và rút ít nhất mấy phút?', 'Suppose 3 h 15 min is shared equally among 5 teams to present. Team 3 plans 42 min and Team 4 plans 36 min. Which team must shorten its talk, and by at least how many minutes?'),
            options: [
              { text: q('Tổ 3 rút ít nhất 6 phút, vì mỗi tổ chỉ được 36 phút', 'Team 3 cuts at least 6 min, as each gets 36 min'), feedback: q('36 phút mới là 180 : 5, con quên cộng thêm 15 phút vào trước khi chia 5.', '36 min is only 180 ÷ 5; remember to add the extra 15 min before dividing by 5.') },
              { text: q('Không tổ nào cần rút, vì mỗi tổ có tới 63 phút nói', 'Neither team needs to cut, as each gets 63 min'), feedback: q('63 phút là đổi nhầm 3 giờ 15 phút thành 315 phút theo hệ 100 rồi chia 5.', '63 min came from turning 3 h 15 min into 315 min by base 100 and dividing by 5.') },
              { text: q('Tổ 3 rút ít nhất 3 phút, vì mỗi tổ chỉ được 39 phút', 'Team 3 cuts at least 3 min, as each gets 39 min'), correct: true, feedback: q('Đúng rồi. 3 giờ 15 phút = 195 phút; 195 : 5 = 39 phút mỗi tổ. Tổ 3 nói 42 phút nên cần rút ít nhất 42 − 39 = 3 phút.', 'Yes! 3 h 15 min = 195 min; 195 ÷ 5 = 39 min per team. Team 3 at 42 min must cut at least 3 min.') },
              { text: q('Cả hai tổ đều vượt giờ, vì bỏ 3 giờ dư chỉ còn 3 phút', 'Both teams exceed time, as skipping 3 h leaves 3 min'), feedback: q('Không được bỏ 3 giờ dư! Phải đổi 3 giờ = 180 phút rồi gộp với 15 phút thành 195 phút.', 'Never drop the 3 leftover hours! Trade 3 h = 180 min and add 15 min to get 195 min.') }
            ],
            explain: q('3 giờ 15 phút = 195 phút; 195 : 5 = 39 phút/tổ. Chỉ tổ 3 (42 phút) vượt 3 phút nên cần rút ngắn.', '3 h 15 min = 195 min; 195 ÷ 5 = 39 min/team. Only Team 3 (42 min) is 3 min over.') }
        ],
        mission: q(
          'Con xem thời khoá biểu ở nhà (ví dụ thời gian tự học hoặc đọc sách mỗi tối), nhân lên cho 5 ngày trong tuần rồi đổi phút thừa ra giờ và kiểm tra với bố mẹ nhé.',
          'Check your daily reading or study time at home, multiply it by 5 weekdays, trade extra minutes into hours, and verify with a parent.'
        )
      },

      review: {
        cards: [
          { id: 'm5tc-r1', front: q('Khi nhân số đo giờ và phút với một số, bước cuối cùng cần kiểm tra gì?', 'When multiplying hours and minutes by a number, what must you check at the end?'),
            back: q('Nếu số phút từ 60 trở lên, phải đổi mỗi 60 phút thành 1 giờ rồi cộng sang cột giờ.', 'If minutes reach 60 or more, trade every 60 minutes for 1 hour and add it to the hours.') },
          { id: 'm5tc-r2', front: q('Khi chia số đo thời gian mà số giờ còn dư, ta xử lí phần giờ dư thế nào?', 'When dividing time leaves leftover hours, what do you do with them?'),
            back: q('Đổi phần giờ dư sang phút (nhân với 60), cộng vào số phút sẵn có rồi mới chia tiếp.', 'Convert leftover hours to minutes (multiply by 60), add the existing minutes, then keep dividing.') },
          { id: 'm5tc-r3', front: q('Đổi giờ sang ngày có dùng mốc 60 như phút sang giờ không?', 'Do hours convert to days by 60 like minutes to hours?'),
            back: q('Không. 1 ngày có 24 giờ, nên cứ 24 giờ đổi thành 1 ngày (ví dụ 28 giờ = 1 ngày 4 giờ).', 'No. 1 day has 24 hours, so every 24 hours makes 1 day (for example, 28 h = 1 day 4 h).') },
          { id: 'm5tc-r4', front: q('Vì sao 3 giờ 30 phút không viết là 3,30 giờ?', 'Why is 3 hours 30 minutes not written as 3.30 hours?'),
            back: q('Vì 1 giờ có 60 phút chứ không phải 100 phút. 30 phút là nửa giờ, tức 0,5 giờ (3,5 giờ).', 'Because 1 hour has 60 minutes, not 100. 30 minutes is half an hour, which is 0.5 h (3.5 h).') },
          { id: 'm5tc-r5', front: q('Khi nào ước lượng thời gian không đủ để chọn lịch?', 'When is estimating time not enough to choose a schedule?'),
            back: q('Khi tổng thời gian hai lịch sát nhau và sát mốc cho phép; khi đó cần tính chính xác từng phút.', 'When two totals are close to each other and near the limit; then you must compute exact minutes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
