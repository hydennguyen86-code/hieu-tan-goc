/* m4-seconds — 1 giây đủ để làm gì? (Toán 4, CT GDPT 2018: đơn vị đo thời gian — giây).
 * CHỜ ĐỐI CHIẾU SGK.
 * Tự biên soạn 100% nội dung, câu hỏi, hình vẽ SVG và mã nguồn (không sao chép hay chuyển thể từ nguồn ngoài).
 * Số liệu 20 giây rửa tay dẫn từ trang chính thức CDC (https://www.cdc.gov/clean-hands/about/index.html). */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#6d28d9', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function B(size, fill) { return { size: size || 22, weight: 800, fill: fill || INK }; }

  /* Helper: miniature clock face for SVG figures */
  function miniClock(cx, cy, r, sec, showNums) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="' + INK + '" stroke-width="3.5"/>';
    for (var i = 0; i < 60; i++) {
      var ang = (i * 6 - 90) * Math.PI / 180;
      var maj = i % 5 === 0;
      var r1 = maj ? r - 11 : r - 6;
      var r2 = r - 2;
      s += '<line x1="' + (cx + r1 * Math.cos(ang)).toFixed(1) + '" y1="' + (cy + r1 * Math.sin(ang)).toFixed(1) +
        '" x2="' + (cx + r2 * Math.cos(ang)).toFixed(1) + '" y2="' + (cy + r2 * Math.sin(ang)).toFixed(1) +
        '" stroke="' + (maj ? INK : '#94a3b8') + '" stroke-width="' + (maj ? 2.5 : 1.2) + '"/>';
    }
    if (showNums) {
      for (var n = 1; n <= 12; n++) {
        var na = (n * 30 - 90) * Math.PI / 180;
        var nr = r - 23;
        s += '<text x="' + (cx + nr * Math.cos(na)).toFixed(1) + '" y="' + (cy + nr * Math.sin(na) + 7).toFixed(1) +
          '" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">' + n + '</text>';
      }
    }
    if (sec != null) {
      var sa = (sec * 6 - 90) * Math.PI / 180;
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + (r - (showNums ? 38 : 14)) * Math.cos(sa)).toFixed(1) +
        '" y2="' + (cy + (r - (showNums ? 38 : 14)) * Math.sin(sa)).toFixed(1) + '" stroke="' + RED + '" stroke-width="3.5" stroke-linecap="round"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + RED + '"/>';
    }
    return s;
  }

  /* One open hand; flip puts the thumb on the other side */
  function hand(cx, cy, rot, flip) {
    var p = ' fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2"', t = '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + rot + ')' + (flip ? ' scale(-1 1)' : '') + '">';
    t += '<rect x="-22" y="-14" width="10" height="24" rx="5" transform="rotate(-28 -17 6)"' + p + '/>';
    [[-14, 24], [-7, 30], [0, 28], [7, 20]].forEach(function (f) { t += '<rect x="' + f[0] + '" y="' + (-8 - f[1]) + '" width="7" height="' + (f[1] + 8) + '" rx="3.5"' + p + '/>'; });
    return t + '<rect x="-15" y="-12" width="30" height="32" rx="10"' + p + '/></g>';
  }

  /* ---------- Hook: three real everyday illustrations (clapping, eating pho, showering) ---------- */
  var picHook = card(
    /* 1. One clap */
    '<g class="obj-clap">' +
      hand(58, 100, -16, false) + hand(84, 100, 16, true) +
      '<path d="M46,40 L38,28 M71,36 L71,22 M96,40 L104,28" stroke="' + ORANGE + '" stroke-width="3" stroke-linecap="round"/>' +
    '</g>' +
    T(71, 150, 'Vỗ tay', 'Clap', B(22, INK)) +
    /* 2. Shoe with laces */
    '<g class="obj-shoe">' +
      '<path d="M156,106 V54 Q170,60 184,52 L206,78 Q240,82 244,106 Z" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="152" y="106" width="96" height="12" rx="5" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<path d="M182,72 L198,62 M190,82 L206,72 M190,60 Q206,34 214,50 Q214,60 194,62 Q176,36 170,48 Q172,58 190,62" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' +
    '</g>' +
    T(200, 150, 'Buộc dây', 'Tie laces', B(22, INK)) +
    /* 3. Toothbrush */
    '<g class="obj-brush">' +
      '<rect x="284" y="82" width="96" height="12" rx="6" fill="#86efac" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      '<rect x="288" y="62" width="34" height="20" rx="3" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      '<path d="M296,64 V80 M305,64 V80 M314,64 V80" stroke="' + GREEN + '" stroke-width="2"/>' +
      '<path d="M290,60 Q296,46 306,54 Q316,44 322,60 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/>' +
    '</g>' +
    T(332, 150, 'Đánh răng', 'Brush teeth', B(22, INK)),
    196
  );

  /* ---------- Chain 1: 1 tick = 1 s, 1 turn = 60 s; min->sec; sec->min ---------- */
  var picTick = card(
    miniClock(110, 108, 78, 0, false) +
    '<path d="M112,20 A88,88 0 1,1 90,22" fill="none" stroke="' + RED + '" stroke-width="3.5" stroke-dasharray="6 4"/>' +
    arrow(88, 23, 104, 20, RED, 3.5) +
    T(294, 72, '1 vòng = 60 giây', '1 turn = 60 s', B(22, RED)) +
    T(294, 144, '1 phút = 60 giây', '1 min = 60 s', B(22, BLUE)),
    212
  );

  var picMinToSec = card(
    '<rect x="26" y="34" width="220" height="58" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(136, 58, '1 phút (60 giây)', '1 min (60 s)', B(22, BLUE)) +
    '<rect x="254" y="34" width="120" height="58" rx="10" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(314, 58, '14 giây', '14 s', B(22, ORANGE)) +
    '<text x="200" y="142" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">60 + 14 = 74</text>' +
    T(200, 182, '74 giây', '74 seconds', B(22, GREEN)),
    236
  );

  var picSecToMin = card(
    '<rect x="24" y="32" width="136" height="54" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<text x="92" y="67" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">60</text>' +
    '<rect x="168" y="32" width="136" height="54" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<text x="236" y="67" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">60</text>' +
    '<rect x="312" y="32" width="64" height="54" rx="10" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    '<text x="344" y="67" text-anchor="middle" font-size="24" font-weight="800" fill="' + ORANGE + '">12</text>' +
    T(200, 134, '132 giây = 2 phút 12 giây', '132 s = 2 min 12 s', B(22, INK)),
    194
  );

  /* ---------- Check 1 figure: clock hand pointing at 7 (35 s, NOT written) ---------- */
  var picCheckHand = card(
    miniClock(200, 128, 102, 35, true) +
    T(200, 260, 'Kim giây chỉ số 7', 'Second hand on 7', B(22, RED)),
    314
  );

  /* ---------- Chain 2: comparing in same unit + fewer seconds = faster ---------- */
  var picCompareUnit = card(
    '<rect x="30" y="28" width="290" height="56" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(175, 52, '1 phút 24 giây = 84 giây', '1 min 24 s = 84 s', B(22, BLUE)) +
    '<rect x="30" y="114" width="268" height="56" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    T(164, 138, '78 giây', '78 s', B(22, GREEN)),
    196
  );

  var picFastSlow = card(
    '<line x1="340" y1="22" x2="340" y2="196" stroke="' + INK + '" stroke-width="4" stroke-dasharray="8 6"/>' +
    /* Car 1: 11 s (ahead, near finish line) */
    '<g class="obj-car-a">' +
      '<rect x="234" y="50" width="84" height="32" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<rect x="252" y="34" width="44" height="20" rx="6" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<circle cx="252" cy="84" r="10" fill="' + INK + '"/><circle cx="300" cy="84" r="10" fill="' + INK + '"/>' +
    '</g>' +
    T(116, 62, '11 giây (nhanh)', '11 s (faster)', B(22, BLUE)) +
    /* Car 2: 16 s (behind) */
    '<g class="obj-car-b">' +
      '<rect x="172" y="138" width="84" height="32" rx="8" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
      '<rect x="190" y="122" width="44" height="20" rx="6" fill="#fcd34d" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      '<circle cx="190" cy="172" r="10" fill="' + INK + '"/><circle cx="238" cy="172" r="10" fill="' + INK + '"/>' +
    '</g>' +
    T(92, 148, '16 giây', '16 s', B(22, ORANGE)),
    214
  );

  /* ---------- Check 2 figure: two identical hallway lamps A & B ---------- */
  var picCheckComp = card(
    /* Lamp A */
    '<g class="obj-lamp-a">' +
      '<line x1="110" y1="16" x2="110" y2="44" stroke="#475569" stroke-width="4"/>' +
      '<path d="M74,80 Q110,36 146,80 Z" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
      '<circle cx="110" cy="84" r="12" fill="#facc15"/>' +
    '</g>' +
    T(110, 126, 'Đèn A', 'Light A', B(22, ORANGE)) +
    T(110, 182, '1 phút 45 giây', '1 min 45 s', B(22, INK)) +
    /* Lamp B */
    '<g class="obj-lamp-b">' +
      '<line x1="290" y1="16" x2="290" y2="44" stroke="#475569" stroke-width="4"/>' +
      '<path d="M254,80 Q290,36 326,80 Z" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<circle cx="290" cy="84" r="12" fill="#facc15"/>' +
    '</g>' +
    T(290, 126, 'Đèn B', 'Light B', B(22, BLUE)) +
    T(290, 182, '98 giây', '98 s', B(22, INK)),
    240
  );

  /* ---------- Summary 4-panel map & 4 illustrated keyPoints ---------- */
  var figMap = card(
    '<rect x="14" y="14" width="180" height="156" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    miniClock(104, 68, 42, 0, false) +
    T(104, 134, '1 phút = 60 giây', '1 min = 60 s', B(20, BLUE)) +

    '<rect x="206" y="14" width="180" height="156" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    '<rect x="234" y="34" width="124" height="44" rx="8" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2"/>' +
    '<text x="296" y="64" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">× 60</text>' +
    T(296, 114, 'Phút → giây', 'Min → sec', B(20, ORANGE)) +

    '<rect x="14" y="184" width="180" height="156" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<rect x="34" y="204" width="64" height="40" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<text x="66" y="232" text-anchor="middle" font-size="20" font-weight="800" fill="' + GREEN + '">60</text>' +
    '<rect x="108" y="204" width="64" height="40" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<text x="140" y="232" text-anchor="middle" font-size="20" font-weight="800" fill="' + GREEN + '">60</text>' +
    T(104, 282, 'Tách nhóm 60', 'Groups of 60', B(20, GREEN)) +

    '<rect x="206" y="184" width="180" height="156" rx="12" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    '<line x1="234" y1="224" x2="358" y2="224" stroke="' + PURPLE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="268" cy="224" r="8" fill="' + PURPLE + '"/><circle cx="326" cy="224" r="8" fill="' + ORANGE + '"/>' +
    T(296, 282, 'Cùng đơn vị', 'Same unit', B(20, PURPLE)),
    356
  );

  var kpClock = card(miniClock(200, 80, 62, 0, false) + T(200, 174, '1 vòng = 60 giây', '1 turn = 60 s', B(22, BLUE)), 224);
  var kpTicks = card(miniClock(200, 80, 62, 5, false) + T(200, 174, 'Mỗi số = 5 giây', 'Each number = 5 s', B(22, RED)), 224);
  var kpUnit = card(
    '<rect x="64" y="26" width="120" height="42" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect x="216" y="26" width="120" height="42" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    arrow(188, 47, 212, 47, INK, 3) +
    T(200, 118, 'Đổi về giây rồi so', 'Use seconds to compare', B(22, PURPLE)),
    172
  );
  var kpFast = card(
    '<path d="M120,76 L260,76" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    '<polygon points="260,62 292,76 260,90" fill="' + GREEN + '"/>' +
    T(200, 134, 'Ít giây = nhanh hơn', 'Fewer s = faster', B(22, GREEN)),
    188
  );

  /* ---------- Practice 4 figure: 3 puzzle cards (data NOT repeated in prompt!) ---------- */
  var picPuzzle = card(
    [[74, 'Hà', 'Ha', '#eff6ff', BLUE, ['1 phút', '5 giây'], ['1 min', '5 s']],
     [200, 'Minh', 'Minh', '#f0fdf4', GREEN, ['58', 'giây'], ['58', 's']],
     [326, 'Linh', 'Linh', '#fff7ed', ORANGE, ['1 phút', '12 giây'], ['1 min', '12 s']]].map(function (c) {
      return '<rect x="' + (c[0] - 56) + '" y="18" width="112" height="206" rx="12" fill="' + c[3] + '" stroke="' + c[4] + '" stroke-width="2.5"/>' +
        '<path d="M' + (c[0] - 26) + ',34 h20 a7,7 0 1,1 12,0 h20 v34 h-52 Z" fill="#ffffff" stroke="' + c[4] + '" stroke-width="2.5"/>' +
        T(c[0], 98, c[1], c[2], B(22, c[4])) + T(c[0], 146, c[5], c[6], B(22, INK));
    }).join(''),
    242
  );

  /* ---------- Apply 1 figure: pedestrian traffic light showing 4 seconds left ---------- */
  var picTraffic = card(
    /* Traffic post */
    '<rect x="160" y="18" width="80" height="136" rx="12" fill="#1e293b"/>' +
    '<rect x="174" y="30" width="52" height="52" rx="8" fill="#0f172a"/>' +
    '<text x="200" y="68" text-anchor="middle" font-size="34" font-weight="800" fill="#22c55e">4</text>' +
    '<circle cx="200" cy="118" r="22" fill="#0f172a"/>' +
    '<circle cx="200" cy="108" r="5" fill="#22c55e"/>' +
    '<line x1="200" y1="113" x2="200" y2="128" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>' +
    '<line x1="200" y1="128" x2="192" y2="136" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>' +
    '<line x1="200" y1="128" x2="208" y2="136" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="193" y="154" width="14" height="46" fill="#64748b"/>' +
    /* Zebra stripes on bottom */
    '<rect x="28" y="196" width="344" height="20" rx="4" fill="#cbd5e1"/>' +
    '<rect x="48" y="200" width="46" height="12" fill="#ffffff"/>' +
    '<rect x="122" y="200" width="46" height="12" fill="#ffffff"/>' +
    '<rect x="232" y="200" width="46" height="12" fill="#ffffff"/>' +
    '<rect x="306" y="200" width="46" height="12" fill="#ffffff"/>' +
    T(200, 248, 'Đèn đếm ngược (giây)', 'Countdown (seconds)', B(22, INK)),
    296
  );

  /* ---------- Apply 2 figure: soapy hands + timer showing 3 seconds ---------- */
  var picWashHands = card(
    /* Tap */
    '<path d="M40,42 L116,42 Q132,42 132,58 L132,68" fill="none" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>' +
    /* Soapy hands & bubbles */
    '<g class="obj-hands">' +
      hand(98, 138, 62, false) + hand(150, 138, -62, true) +
      '<circle cx="94" cy="122" r="9" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>' +
      '<circle cx="132" cy="116" r="11" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>' +
      '<circle cx="168" cy="124" r="8" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>' +
    '</g>' +
    /* Small timer box holding the data: 3 s */
    '<rect x="232" y="54" width="136" height="118" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<text x="300" y="102" text-anchor="middle" font-size="34" font-weight="800" fill="' + BLUE + '">3</text>' +
    T(300, 134, 'giây', 'seconds', B(22, INK)),
    194
  );

  KL.registerLesson({
    id: 'm4-seconds',
    version: 1,
    minutes: 25,
    summary: q(
      'Một giây ngắn cỡ nào và đổi phút ra giây thế nào cho đúng? Con sẽ tự nhẩm, xoay kim giây và so sánh thời gian.',
      'How short is one second, and how do minutes change to seconds? Estimate 10 s, turn the second hand and compare times.'
    ),

    terms: [
      { vi: 'giây', en: 'second', note: q('đơn vị đo khoảng thời gian ngắn hơn phút', 'a unit for measuring durations shorter than a minute') },
      { vi: 'kim giây', en: 'second hand', note: q('kim mảnh chạy nhanh nhất trên mặt đồng hồ, đi 1 vạch là 1 giây', 'the thin fastest hand on a clock; 1 tick is 1 second') },
      { vi: 'vòng đồng hồ', en: 'full clock turn', note: q('kim giây đi hết 1 vòng là 60 giây, bằng đúng 1 phút', 'one full turn of the second hand is 60 seconds, or 1 minute') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán lớp 4: Giây và đổi phút ra giây', 'Grade 4 Maths: Seconds and converting minutes to seconds'),
        url: search('toan lop 4 giay doi phut ra giay') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đơn vị giây và phút cho tiểu học (tiếng Anh)', 'Minutes and seconds for kids (English)'),
        url: search('minutes and seconds telling time for kids') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Có việc xong ngay trong chớp mắt, có việc phải làm mấy phút mới xong.',
          'Some things are over in a blink. Others take a few minutes.'
        ),
        figure: {
          svg: picHook,
          alt: q('Ba hình: hai bàn tay vỗ vào nhau, chiếc giày có dây và bàn chải đánh răng.', 'Three drawings: two hands clapping, a shoe with laces and a toothbrush.')
        },
        prompt: q('Trong ba việc trên hình, việc nào xong chỉ trong khoảng 1 giây?', 'Which of the three can you finish in about 1 second?'),
        options: [
          { text: q('Vỗ tay một cái', 'Clap once') },
          { text: q('Buộc dây một chiếc giày', 'Tie one shoe') },
          { text: q('Đánh răng buổi sáng', 'Brush your teeth') }
        ],
        answer: 0,
        reveal: q(
          '**Vỗ tay một cái** mất khoảng 1 giây. Buộc dây giày mất nhiều giây, còn đánh răng mất chừng 2 phút.',
          '**One clap** takes about 1 second. Tying a shoe takes many seconds, and brushing your teeth takes about 2 minutes.'
        )
      },

      explore: {
        intro: q(
          'Con mở **Đồng hồ giây** để tự nhẩm 10 giây, đặt kim cho đúng số giây, rồi đoán xem ngọn nến nào tắt trước nhé.',
          'Use the **Second Clock** to estimate 10 seconds, set the second hand, and predict which toy candle goes out first.'
        ),
        widget: 'm4-seconds/clock',
        tasks: [
          { id: 't-estimate', auto: true, text: q('Ở mục 1, tự nhẩm 10 giây khi đồng hồ bị che, thử hai lần.', 'In tab 1, count 10 seconds with the clock hidden; try twice.') },
          { id: 't-set-hand', auto: true, text: q('Ở mục 2, đặt đúng số vòng và kim giây cho cả hai đề.', 'In tab 2, set the turns and second hand for both tasks.') },
          { id: 't-predict', auto: true, text: q('Ở mục 3, đoán ngọn nến tắt trước rồi bấm chạy tua nhanh.', 'In tab 3, predict which candle goes out first, then run fast-forward.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Giây** dùng để đo những việc xong rất nhanh, chưa tới một phút.', 'We use **seconds** to time quick things that take less than a minute.') },

          { type: 'chain', title: q('1 phút bằng 60 giây', '1 minute equals 60 seconds'), items: [
            { svg: picTick,
              alt: q('Mặt đồng hồ có 60 vạch nhỏ, mũi tên đỏ chỉ một vòng bằng 60 giây và bằng 1 phút.', 'Clock face with 60 ticks showing 1 full turn equals 60 seconds and 1 minute.'),
              text: q('Kim giây đi 1 vạch là 1 giây; hết vòng là 60 giây.', '1 tick is 1 second; one full turn is 60 seconds.') },
            { svg: picMinToSec,
              alt: q('Thanh 1 phút bằng 60 giây ghép thêm 14 giây thành 74 giây.', 'A 1-minute bar of 60 s joined with 14 s makes 74 s.'),
              text: q('Đổi phút ra giây: nhân 60 rồi cộng số giây lẻ.', 'Minutes to seconds: multiply by 60, then add extra seconds.') },
            { svg: picSecToMin,
              alt: q('132 giây tách thành hai nhóm 60 giây và 12 giây lẻ, bằng 2 phút 12 giây.', '132 s split into two groups of 60 s plus 12 s equals 2 min 12 s.'),
              text: q('Đổi giây ra phút: tách từng nhóm 60 giây và phần dư.', 'Seconds to minutes: count groups of 60 s and the remainder.') }
          ] },

          { type: 'check', question: { id: 'm4se-c1', type: 'mcq',
            prompt: q('Kim giây bắt đầu từ số 12 và đang chỉ đúng số 7. Đã trôi qua bao nhiêu giây?', 'The second hand started at 12 and now points at 7. How many seconds have passed?'),
            figure: { svg: picCheckHand, alt: q('Mặt đồng hồ có 12 số và 60 vạch, kim giây màu đỏ chỉ số 7.', 'A clock face with 12 numbers and 60 ticks. The red second hand points at 7.') },
            options: [
              { text: q('7 giây', '7 seconds'), feedback: q('7 là số ghi trên mặt đồng hồ. Kim đã đi qua bao nhiêu vạch nhỏ?', '7 is the number on the face. How many small ticks has the hand passed?') },
              { text: q('35 giây', '35 seconds'), correct: true, feedback: q('Đúng rồi. Mỗi số cách nhau 5 giây nên 5 × 7 = 35 giây.', 'Right. Each number is 5 seconds from the next, so 5 × 7 = 35 seconds.') },
              { text: q('12 giây', '12 seconds'), feedback: q('Lấy 5 cộng 7 thì được 12. Nhưng kim đã đi mấy khoảng, mỗi khoảng mấy vạch?', '5 plus 7 makes 12. But how many gaps has the hand passed, and how many ticks are in each?') }
            ],
            explain: q('Hai số liền nhau cách nhau 5 vạch. Từ số 12 đến số 7 có 7 khoảng, nên là 5 × 7 = 35 giây.', 'There are 5 ticks between neighbours. From 12 to 7 there are 7 gaps, so 5 × 7 = 35 seconds.') } },

          { type: 'callout', kind: 'myth', text: q(
            '**“1 phút 30 giây bằng 130 giây.”** Không phải. Một phút chỉ có 60 giây, nên 1 phút 30 giây bằng 60 + 30 = 90 giây.',
            '**“1 minute 30 seconds is 130 seconds.”** Not so. One minute has only 60 seconds, so 1 min 30 s equals 60 + 30 = 90 seconds.'
          ) },

          { type: 'chain', title: q('So sánh hai khoảng thời gian', 'Comparing two durations'), items: [
            { svg: picCompareUnit,
              alt: q('Thanh 1 phút 24 giây đổi thành 84 giây dài hơn thanh 78 giây.', 'A bar of 1 min 24 s converted to 84 s is longer than a 78 s bar.'),
              text: q('Muốn so sánh, luôn đổi cả hai về cùng đơn vị giây.', 'Always convert both times to seconds before comparing.') },
            { svg: picFastSlow,
              alt: q('Hai xe đồ chơi đua tới vạch đích: xe đi 11 giây tới trước xe đi 16 giây.', 'Two toy cars racing to a finish line: the 11 s car is ahead of the 16 s car.'),
              text: q('Cùng một việc, hết ít giây hơn là làm nhanh hơn.', 'For the same task, fewer seconds means faster.') }
          ] },

          { type: 'check', question: {
            id: 'm4se-c2', type: 'mcq',
            figure: {
              svg: picCheckComp,
              alt: q('Hai đèn hành lang giống nhau: Đèn A ghi 1 phút 45 giây, Đèn B ghi 98 giây.', 'Two equal hallway lamps: Light A labelled 1 min 45 s, Light B labelled 98 s.')
            },
            prompt: q('Đèn hành lang A và B tự tắt sau thời gian như hình (giả sử). Đèn nào sáng lâu hơn?', 'Hallway lights A and B stay on as shown (assumed). Which light stays on longer?'),
            options: [
              { text: q('Đèn B sáng lâu hơn', 'Light B stays on longer'),
                feedback: q('98 lớn hơn 45. Nhưng số 45 đã là cả thời gian của đèn A chưa?', '98 is more than 45. But is 45 the whole time for Light A?') },
              { text: q('Hai đèn sáng bằng nhau', 'Both stay on equally'),
                feedback: q('Con đổi 1 phút 45 giây ra giây rồi so lại với 98 giây nhé.', 'Convert 1 min 45 s into seconds, then compare with 98 seconds.') },
              { text: q('Đèn A sáng lâu hơn', 'Light A stays on longer'), correct: true,
                feedback: q('Đúng rồi. 1 phút 45 giây = 60 + 45 = 105 giây, lâu hơn 98 giây.', 'Right. 1 min 45 s = 60 + 45 = 105 seconds, which is longer than 98 seconds.') }
            ],
            explain: q('Đổi cùng đơn vị giây: đèn A là 60 + 45 = 105 giây > 98 giây, nên đèn A sáng lâu hơn.', 'In seconds, Light A is 60 + 45 = 105 s > 98 s, so Light A stays on longer.')
          } },

          { type: 'callout', kind: 'tip', text: q(
            'Nhớ mốc **60**: một vòng kim giây là 60 giây, đúng bằng 1 phút. Trước khi so sánh, luôn đổi về cùng đơn vị.',
            'Remember **60**: one full turn of the second hand is 60 seconds, or 1 minute. Always use the same unit before comparing.'
          ) }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ 4 ô: đồng hồ 1 phút bằng 60 giây, đổi phút ra giây nhân 60, đổi giây ra phút tách nhóm 60, so sánh phải cùng đơn vị.', 'Four-panel map: clock 1 min = 60 s, minutes to seconds × 60, seconds to minutes in groups of 60, and comparing in the same unit.'),
          caption: q('Bốn ý chính về đơn vị giây.', 'Four key ideas about seconds.')
        },
        keyPoints: [
          { svg: kpClock, alt: q('Mặt đồng hồ một vòng bằng 60 giây.', 'Clock face showing 1 turn = 60 s.'), text: q('1 phút bằng đúng 60 giây.', '1 minute equals 60 seconds.') },
          { svg: kpTicks, alt: q('Kim giây chỉ số 1 ứng với 5 giây.', 'Second hand on 1 marking 5 seconds.'), text: q('Mỗi số đồng hồ ứng 5 giây.', 'Each clock number marks 5 seconds.') },
          { svg: kpUnit, alt: q('Hai thanh đổi về cùng đơn vị giây.', 'Two bars converted to seconds.'), text: q('Đổi cùng đơn vị rồi mới so.', 'Use one unit before comparing.') },
          { svg: kpFast, alt: q('Mũi tên chỉ ít giây hơn là nhanh hơn.', 'Arrow showing fewer seconds is faster.'), text: q('Hết ít giây hơn là nhanh hơn.', 'Fewer seconds means faster.') }
        ],
        links: [
          { lesson: 'm3-clock', note: q('Bài Đồng hồ giúp con đọc giờ và phút; bài này thêm kim giây: kim giây đi hết một vòng thì kim phút mới nhích một vạch.', 'The clock lesson covers hours and minutes. This one adds the second hand: it goes all the way round while the minute hand moves one tick.') },
          { lesson: 'm4-century', note: q('Giây đo thời gian rất ngắn, còn thế kỉ đo khoảng dài tới 100 năm.', 'Seconds measure very short moments, while centuries measure 100-year spans.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm4se-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Kim giây chạy từ số 3 đến số 8. Nam tính: 8 × 5 = 40 giây. Nam nhầm ở đâu?', 'The second hand moves from 3 to 8. Nam works out 8 × 5 = 40 seconds. What is the mistake?'),
            options: [
              { text: q('Kim không xuất phát từ số 12', 'The hand did not start at 12'), correct: true, feedback: q('Đúng rồi. Từ số 3 đến số 8 chỉ có 5 khoảng, tức là 25 giây.', 'Right. From 3 to 8 there are only 5 gaps, so 25 seconds.') },
              { text: q('Mỗi khoảng chỉ được tính 1 giây', 'Each gap should count as 1 second'), feedback: q('Con đếm số vạch nhỏ giữa hai số liền nhau. Có mấy vạch?', 'Count the small ticks between two neighbours. How many are there?') },
              { text: q('Phép nhân 8 × 5 bị tính sai', '8 × 5 is worked out wrongly'), feedback: q('Con tính lại 8 × 5 xem. Có khác 40 không?', 'Work out 8 × 5 again. Is it different from 40?') }
            ],
            explain: q('8 × 5 = 40 là số giây khi kim đi từ số 12. Kim xuất phát từ số 3, nên chỉ qua 8 − 3 = 5 khoảng: 5 × 5 = 25 giây.', '8 × 5 = 40 is right when the hand starts at 12. It started at 3, so it passed 8 − 3 = 5 gaps: 5 × 5 = 25 seconds.') },

          { id: 'm4se-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Bài hát dài 1 phút 48 giây. Nếu hát thêm một câu dài 20 giây thì cả bài dài bao lâu?', 'A song is 1 min 48 s long. If you add a line that takes 20 seconds, how long is it now?'),
            options: [
              { text: q('1 phút 28 giây', '1 min 28 s'), feedback: q('Hát thêm thì bài dài ra hay ngắn đi?', 'With an extra line, does the song get longer or shorter?') },
              { text: q('2 phút 8 giây', '2 min 8 s'), correct: true, feedback: q('Đúng rồi. 48 + 20 = 68 giây, tức là thêm 1 phút và còn 8 giây.', 'Right. 48 + 20 = 68 seconds, which is 1 more minute and 8 seconds.') },
              { text: q('2 phút 68 giây', '2 min 68 s'), feedback: q('Khi đổi 60 giây thành 1 phút, phần giây còn lại bao nhiêu?', 'When 60 seconds become 1 minute, how many seconds are left?') }
            ],
            explain: q('48 + 20 = 68 giây = 1 phút 8 giây. Thêm 1 phút sẵn có thành 2 phút 8 giây.', '48 + 20 = 68 s = 1 min 8 s. With the 1 minute already there, that is 2 min 8 s.') },

          { id: 'm4se-p3', type: 'mcq', kind: 'connect',
            prompt: q('Nối với bài Xem đồng hồ: 1 giờ = 60 phút. Vậy 1 giờ bằng bao nhiêu giây?', 'Connecting to Telling time: 1 hour = 60 minutes. So how many seconds are in 1 hour?'),
            options: [
              { text: q('120 giây', '120 seconds'), feedback: q('120 là 60 + 60. Con thử tính số giây của 2 phút xem có bằng 120 không.', '120 is 60 + 60. Work out how many seconds are in 2 minutes. Is that 120 too?') },
              { text: q('360 giây', '360 seconds'), feedback: q('Con đếm lại số chữ số 0 khi nhân 60 với 60.', 'Count the zeros again when you multiply 60 by 60.') },
              { text: q('3 600 giây', '3,600 seconds'), correct: true, feedback: q('Đúng rồi. Có 60 phút, mỗi phút 60 giây: 60 × 60 = 3 600.', 'Right. There are 60 minutes with 60 seconds each: 60 × 60 = 3,600.') }
            ],
            explain: q('Mỗi phút có 60 giây, 1 giờ có 60 phút nên 60 × 60 = 3 600 giây.', 'Each minute has 60 seconds and 1 hour has 60 minutes, so 60 × 60 = 3,600 seconds.') },

          {
            id: 'm4se-p4', type: 'mcq', kind: 'explain',
            figure: {
              svg: picPuzzle,
              alt: q('Ba thẻ thời gian ghép tranh: Hà 1 phút 5 giây, Minh 58 giây, Linh 1 phút 12 giây.', 'Three puzzle-time cards: Ha 1 min 5 s, Minh 58 s, Linh 1 min 12 s.')
            },
            prompt: q('Ba bạn cùng ghép xong một bức tranh giống nhau (giả sử, xem hình). Bạn nào ghép xong nhanh nhất?', 'Three pupils finished the same jigsaw puzzle (assumed, see picture). Who finished fastest?'),
            options: [
              { text: q('Bạn Minh', 'Minh'), correct: true,
                feedback: q('Đúng rồi. Đổi ra giây: Minh 58 giây, Hà 65 giây, Linh 72 giây. Ít giây nhất là nhanh nhất.', 'Right. In seconds: Minh 58 s, Ha 65 s, Linh 72 s. Fewest seconds means fastest.') },
              { text: q('Bạn Linh', 'Linh'),
                feedback: q('Người ghép nhanh nhất hết nhiều giây hay ít giây?', 'Does the fastest person take more seconds or fewer?') },
              { text: q('Bạn Hà', 'Ha'),
                feedback: q('Con đổi thời gian của Hà ra giây rồi so với Minh nhé.', 'Change Ha’s time to seconds, then compare with Minh.') }
            ],
            explain: q('Đổi về giây: Minh 58 giây < Hà 65 giây < Linh 72 giây. Bạn Minh hết ít giây nhất nên nhanh nhất.', 'In seconds: Minh 58 s < Ha 65 s < Linh 72 s. Minh used the fewest seconds, so Minh was fastest.')
          }
        ]
      },

      apply: {
        intro: q(
          'Biết đếm giây giúp con chờ đèn sang đường và rửa tay đủ lâu.', 'Counting seconds helps you wait at a crossing and wash your hands for long enough.'
        ),
        questions: [
          { id: 'm4se-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Đèn xanh đi bộ còn số giây như hình. Sang đường cần 18 giây. Vì sao con và người lớn nên chờ lượt sau?', 'The green light has the seconds shown. Crossing takes 18 seconds. Why should you and an adult wait for the next green light?'),
            figure: { svg: picTraffic, alt: q('Đèn đi bộ hiện hình người màu xanh và số 4 đang đếm ngược.', 'A crossing light with a green walking figure and a countdown at 4.') },
            options: [
              { text: q('Vì đèn chỉ còn vừa đủ 18 giây', 'The light has just 18 seconds left'), feedback: q('18 giây là thời gian cần để đi. Con xem số trên đèn.', '18 seconds is the time you need to cross. Look at the number on the light.') },
              { text: q('Vì còn thiếu 14 giây', 'You are 14 seconds short'), correct: true, feedback: q('Đúng rồi. 18 − 4 = 14. Chờ trên vỉa hè tới lượt xanh sau.', 'Right. 18 − 4 = 14. Wait on the pavement for the next green light.') },
              { text: q('Vì còn thiếu 22 giây', 'You are 22 seconds short'), feedback: q('22 là 18 cộng 4. Muốn biết còn thiếu bao nhiêu thì con so hai số thế nào?', '22 is 18 plus 4. How do you compare two numbers to see how much is missing?') }
            ],
            explain: q('Đèn còn 4 giây mà cần 18 giây, thiếu 14 giây. Chờ trên vỉa hè và chỉ sang cùng người lớn khi đèn xanh còn đủ lâu.', 'There are 4 seconds left and you need 18, so you are 14 short. Wait on the pavement and cross with an adult when the green light has enough time.') },

          {
            id: 'm4se-a2', type: 'mcq', kind: 'real-world',
            figure: {
              svg: picWashHands,
              alt: q('Hai bàn tay đầy bọt xà phòng, vòi nước đã khoá, bên cạnh có đồng hồ hiện số 3 giây.', 'Two soapy hands with the tap turned off, next to a timer showing 3 seconds.')
            },
            prompt: q('Cơ quan y tế Mỹ (CDC) khuyên xoa xà phòng ít nhất **20 giây**. An đã xoa số giây như hình. An cần xoa thêm ít nhất mấy giây?', 'The US health agency (CDC) says to rub with soap for at least **20 seconds**. The picture shows how long An has rubbed. At least how many more seconds are needed?'),
            options: [
              { text: q('Thêm 7 giây nữa', '7 more seconds'),
                feedback: q('Con nhìn số giây trên đồng hồ rồi lấy 20 trừ số đó nhé.', 'Check the seconds on the timer, then subtract that from 20.') },
              { text: q('Thêm 13 giây nữa', '13 more seconds'),
                feedback: q('Thử cộng 13 với số giây trên hình xem đã đủ 20 giây chưa nhé.', 'Add 13 to the number in the picture and check if it reaches 20.') },
              { text: q('Thêm 17 giây nữa', '17 more seconds'), correct: true,
                feedback: q('Đúng rồi. 20 − 3 = 17 giây nữa để đủ ít nhất 20 giây xoa xà phòng.', 'Right. 20 − 3 = 17 more seconds to reach 20 seconds.') }
            ],
            explain: q('An mới xoa 3 giây. Muốn đủ 20 giây, cần xoa thêm 20 − 3 = 17 giây nữa.', 'An has rubbed for 3 seconds. To reach 20 seconds, An needs 20 − 3 = 17 more.')
          }
        ],
        mission: q(
          'Hôm nay lúc rửa tay với xà phòng, con thử đếm chậm từ 1 đến 20 (hoặc hát hai lượt bài Chúc mừng sinh nhật) để cảm nhận đúng 20 giây nhé.',
          'Next time you wash your hands with soap, count slowly from 1 to 20 (or hum Happy Birthday twice) to feel 20 seconds.'
        )
      },

      review: {
        cards: [
          { id: 'm4se-r1',
            front: q('1 phút bằng bao nhiêu giây?', 'How many seconds are in 1 minute?'),
            back: q('1 phút = 60 giây (kim giây đi hết đúng 1 vòng).', '1 minute = 60 seconds (one full turn of the second hand).') },
          { id: 'm4se-r2',
            front: q('Kim giây đi từ số 12 đến số 4 là mấy giây?', 'How many seconds from 12 to 4 on the clock?'),
            back: q('5 × 4 = 20 giây, vì mỗi số cách nhau 5 vạch.', '5 × 4 = 20 seconds, since each number is 5 ticks apart.') },
          { id: 'm4se-r3',
            front: q('Muốn đổi phút và giây ra giây, con làm thế nào?', 'How do you convert minutes and seconds into seconds?'),
            back: q('Lấy số phút nhân 60, rồi cộng thêm số giây lẻ.', 'Multiply the minutes by 60, then add the extra seconds.') },
          { id: 'm4se-r4',
            front: q('Trước khi so sánh 1 phút 10 giây với 75 giây, cần làm gì?', 'What must you do before comparing 1 min 10 s with 75 s?'),
            back: q('Đổi về cùng đơn vị giây: 1 phút 10 giây = 70 giây < 75 giây.', 'Convert to the same unit: 1 min 10 s = 70 s < 75 s.') },
          { id: 'm4se-r5',
            front: q('Cùng một quãng đường, bạn hết ít giây hơn chạy nhanh hơn hay chậm hơn?', 'Over the same distance, is fewer seconds faster or slower?'),
            back: q('Nhanh hơn, vì hoàn thành công việc trong thời gian ngắn hơn.', 'Faster, because the task finishes in less time.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
