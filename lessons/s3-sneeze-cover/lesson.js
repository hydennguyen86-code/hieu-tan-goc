/* s3-sneeze-cover — Hắt hơi che bằng gì? (Vòng 4 — NC-NEON-29)
 * Liên môn: TNXH 3 (Vệ sinh xung quanh nhà & phòng bệnh — KNTT) × Toán 3 (Nhân chia trong phạm vi 100, đo mét, nhiệt kế).
 * Nguồn tham khảo: WHO Infection Prevention and Control of Acute Respiratory Infections (2014 — Respiratory Hygiene),
 *   CDC Coughing and Sneezing / Handwashing (2024),
 *   SGK Tự nhiên và Xã hội 3 & Toán 3 (Kết nối tri thức với cuộc sống).
 * Luật 43 & 76 (Lớp 3): không dùng %, không số thập phân, không >=/<=; câu hỏi gắn quyết định khoa học đời sống.
 * Luật 52 & 59: không lộ "1–2 m" ở phần trước; mỗi câu một tình huống khác nhau.
 * Hình: vẽ bạn nhỏ, ghế, đồ vật; mỗi nhãn là một cặp vi / en trong <g class="bi-svg"> để đổi theo ngôn ngữ.
 * Luật 72: rút gọn mọi lựa chọn dưới 50 ký tự (1 ý rõ, lý do chuyển vào phản hồi), cân bằng độ dài VI và EN.
 * Luật 91: toàn bộ SVG dùng viewBox rộng <= 400, chữ VI >= 22, chữ EN >= 18, khoảng cách dòng >= 1.1 lần chữ VI, không vượt khung.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', PAPER = '#f8fafc', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function opt(vi, en, fvi, fen, correct) {
    var o = { text: q(vi, en) };
    if (correct) o.correct = true;
    o.feedback = q(fvi, fen);
    return o;
  }
  /* Cặp nhãn VI (22) / EN (18), hai dòng cách 26 */
  function T(x, y, vi, en, fill) {
    var at = ' x="' + x + '" text-anchor="middle" fill="' + (fill || INK) + '"';
    return '<g class="bi-svg"><text class="vi"' + at + ' y="' + y + '" font-size="22" font-weight="800">' + esc(vi) + '</text>' +
      '<text class="en"' + at + ' y="' + (y + 26) + '" font-size="18">' + esc(en) + '</text></g>';
  }
  /* Số dùng chung hai ngôn ngữ */
  function N(x, y, text, fill) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + (fill || INK) + '">' + text + '</text>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
  }
  function line(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="16" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* Bạn nhỏ nhìn nghiêng, mặt quay sang phải; gốc toạ độ ở giữa đầu.
   * pose: open (không che) · away (quay mặt đi, không che) · hands (hai bàn tay) · elbow (khuỷu tay) · tissue (khăn giấy) · calm (bình thường) */
  function kid(x, y, s, pose, shirt, flip) {
    shirt = shirt || '#38bdf8';
    var SKIN = '#fcd9b6', LINE = '#9a5b2e', HAIR = '#3f2a1d';
    function P(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
    function arm(d) { return P(d, '#0f172a', 19) + P(d, shirt, 16); }
    function hand(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.5"/>'; }
    var calm = pose === 'calm';
    var head = '<path d="M26,-8 Q39,3 28,9 Z" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.5"/>' +
      '<circle cx="0" cy="0" r="30" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.5"/>' +
      '<path d="M-31,6 A31,31 0 0 1 24,-20 Q8,-22 -4,-10 Q-12,-2 -16,16 Q-26,18 -31,6 Z" fill="' + HAIR + '"/>' + hand(-9, 5, 5) +
      (calm ? '<circle cx="15" cy="-4" r="3" fill="' + HAIR + '"/>' + P('M12,14 Q19,20 25,13', LINE, 2.5)
        : P('M9,-3 Q15,-9 21,-3 M8,-13 L20,-11', HAIR, 2.5) + '<ellipse cx="21" cy="16" rx="5.5" ry="4.5" fill="#7f1d1d"/>');
    var out = '<path d="M-34,92 Q-36,40 -4,36 Q28,40 28,92 Z" fill="' + shirt + '" stroke="#0f172a" stroke-width="1.5"/><rect x="-10" y="24" width="18" height="17" rx="6" fill="' + SKIN + '"/>' +
      (pose === 'away' ? '<g transform="scale(-1 1)">' + head + '</g>' : head);
    if (pose === 'hands') out += arm('M0,58 L36,64 L35,34') + '<ellipse cx="26" cy="13" rx="14" ry="16" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.5"/>' + P('M18,6 h17 M16,12 h20 M17,18 h18', LINE, 1.3);
    else if (pose === 'elbow') out += hand(-6, 3, 8) + arm('M-2,62 L42,16 L4,8');
    else if (pose === 'tissue') out += arm('M0,58 L36,64 L36,36') + '<path d="M16,-2 L40,-8 L44,14 L40,30 L22,30 L14,16 Z" fill="#fff" stroke="#64748b" stroke-width="1.5" stroke-linejoin="round"/>' + hand(36, 24, 8);
    else out += arm('M-2,60 L-4,82');
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + out + '</g>';
  }
  function drop(x, y, r, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#ef4444') + '"/>'; }
  function doorHandle(x, y) {
    return '<rect x="' + (x - 26) + '" y="' + (y - 24) + '" width="52" height="48" fill="#d6a56b" stroke="#7c4a1e" stroke-width="2"/><rect x="' + (x + 6) + '" y="' + (y - 14) + '" width="10" height="28" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>' +
      '<path d="M' + (x + 11) + ',' + (y - 4) + ' h-24" fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round"/>';
  }
  function penBox(x, y) {
    return ['#2563eb', '#f59e0b', '#7c3aed', '#0f766e'].map(function (c, i) {
      var px = x - 17 + i * 10;
      return '<path d="M' + px + ',' + (y + 2) + ' v-18 l4,-8 l4,8 v18 z" fill="' + c + '" stroke="#1e293b" stroke-width="1"/>';
    }).join('') + '<rect x="' + (x - 24) + '" y="' + y + '" width="48" height="24" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="2"/>';
  }

  /* Hai bàn tay sạch */
  function cleanHands(x, y, s) {
    function one(flip) {
      var f = [[-15, -30, 24], [-6, -36, 30], [3, -34, 28], [12, -27, 21]].map(function (k) { return '<rect x="' + (k[0] - 1) + '" y="' + k[1] + '" width="8" height="' + (k[2] + 8) + '" rx="4" fill="#fcd9b6" stroke="#9a5b2e" stroke-width="1.5"/>'; }).join('');
      return '<g transform="translate(' + (flip ? 26 : -26) + ' 0) scale(' + (flip ? -1 : 1) + ' 1)"><rect x="-13" y="18" width="24" height="18" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5"/>' +
        line('M12,8 L22,-8', '#9a5b2e', 10) + line('M12,8 L22,-8', '#fcd9b6', 7.5) + f + '<rect x="-17" y="-8" width="33" height="28" rx="10" fill="#fcd9b6" stroke="#9a5b2e" stroke-width="1.5"/><rect x="-15" y="-9" width="29" height="10" fill="#fcd9b6"/></g>';
    }
    var star = function (cx, cy) { return '<path d="M' + cx + ',' + (cy - 9) + ' l2.5,6.5 l6.5,2.5 l-6.5,2.5 l-2.5,6.5 l-2.5,-6.5 l-6.5,-2.5 l6.5,-2.5 z" fill="#facc15"/>'; };
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + one(false) + one(true) + star(0, -34) + star(-56, -18) + star(56, -18) + '</g>';
  }
  /* Lớp học thoáng: bảng, bàn và luồng gió */
  function airyClass(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-44" y="-38" width="88" height="36" rx="3" fill="#166534" stroke="#92400e" stroke-width="3"/>' + line('M-34,-26 h30 M-34,-17 h20', '#dcfce7', 2.5) +
      [-30, 26].map(function (k) { return line('M' + (k - 13) + ',22 v16 M' + (k + 13) + ',22 v16', '#92400e', 4) + '<rect x="' + (k - 19) + '" y="16" width="38" height="7" rx="2" fill="#e7c08a" stroke="#92400e" stroke-width="1.5"/>'; }).join('') +
      line('M-62,6 H30 Q46,6 44,-6 Q40,-15 32,-8 M-54,14 H52 Q64,14 62,26 Q57,33 51,27', '#38bdf8', 4) + '</g>';
  }

  /* Mở bài: ba bạn nhỏ, ba tư thế, ba ô cùng một màu, không chữ */
  function figHook() {
    var pose = ['away', 'hands', 'elbow'];
    return svgWrap(400, 176, pose.map(function (p, i) {
      var cx = 68 + i * 132;
      return box(cx - 62, 10, 124, 156, '#eef2ff', '#94a3b8') + kid(cx - (p === 'away' ? -8 : 8), 66, 1.04, p, '#38bdf8') +
        (p === 'away' ? drop(cx - 26, 90, 2.5) + drop(cx - 36, 82, 3) + drop(cx - 40, 96, 3) + drop(cx - 50, 88, 2.5) + drop(cx - 48, 106, 3) : '');
    }).join(''));
  }

  /* Ý 1: giọt lớn rơi gần, giọt rất nhỏ lơ lửng (không ghi số mét) */
  function figWhyDroplets() {
    var big = [[104, 122, 5], [124, 130, 6], [142, 146, 5], [156, 168, 6], [168, 192, 6], [150, 206, 5], [182, 207, 6], [126, 158, 5]];
    var tiny = [[190, 84], [214, 100], [232, 78], [252, 94], [270, 74], [288, 100], [306, 82], [326, 96], [344, 76], [362, 92], [240, 112], [300, 114], [350, 112]];
    return svgWrap(400, 272, line('M14,214 H386', '#94a3b8', 4) + kid(58, 106, 1.12, 'open', '#38bdf8') +
      line('M96,124 Q158,122 180,196', '#ef4444', 2) + big.map(function (d) { return drop(d[0], d[1], d[2]); }).join('') +
      tiny.map(function (d) { return drop(d[0], d[1], 2.4, AMBER); }).join('') + line('M196,122 q14,-8 28,0 t28,0 t28,0 t28,0 t28,0', '#fbbf24', 2) +
      T(286, 32, 'Giọt nhỏ lơ lửng', 'Tiny drops float', AMBER) + T(200, 236, 'Giọt lớn rơi gần', 'Big drops fall near', RED));
  }

  /* Ý 2: chắn giọt bắn và giữ sạch đồ dùng chung */
  function figWhyHand() {
    return svgWrap(400, 226, box(8, 8, 188, 210, '#fff', BLUE) + box(204, 8, 188, 210, '#fff', GREEN) +
      kid(94, 58, 0.92, 'elbow', '#38bdf8') + doorHandle(256, 80) + penBox(340, 82) + line('M222,128 H374', '#94a3b8', 4) +
      T(102, 178, 'Chắn giọt bắn', 'Block the spray', BLUE) + T(298, 178, 'Đồ chung sạch', 'Keep items clean', GREEN));
  }

  /* p4: năm ghế cùng một màu, cách đều 80 px = 1 m; số ghế và "1 m" dùng chung hai ngôn ngữ */
  function figConnect() {
    var s = T(200, 28, 'Ghế chờ phòng y tế', 'Clinic waiting chairs');
    for (var i = 0; i < 5; i++) {
      var x = 40 + i * 80;
      s += line('M' + (x - 18) + ',118 V206 M' + (x + 18) + ',172 V206', '#475569', 5) + '<rect x="' + (x - 21) + '" y="112" width="7" height="58" rx="3" fill="#93c5fd" stroke="#475569" stroke-width="1.5"/>' +
        '<rect x="' + (x - 21) + '" y="166" width="42" height="9" rx="3" fill="#93c5fd" stroke="#475569" stroke-width="1.5"/>';
      if (i === 1) s += line('M' + (x - 2) + ',160 H' + (x + 20) + ' V200 h8', '#1e3a8a', 11) + kid(x, 104, 0.62, 'elbow', '#fbbf24');
      s += N(x, 234, String(i + 1));
      if (i < 4) s += line('M' + (x + 4) + ',252 H' + (x + 76) + ' M' + (x + 11) + ',246 l-7,6 l7,6 M' + (x + 69) + ',246 l7,6 l-7,6', '#64748b', 2.5) + N(x + 40, 282, '1 m', '#334155');
    }
    return svgWrap(400, 296, line('M10,208 H390', '#94a3b8', 4) + s);
  }

  /* Tổng kết: ba thói quen, mỗi dòng một hình */
  function figSummaryMap() {
    function row(y, color, pic, vi, en) { return box(10, y, 380, 104, '#fff', color) + pic + T(262, y + 48, vi, en, color); }
    return svgWrap(400, 344, row(8, BLUE, kid(74, 46, 0.66, 'elbow', '#38bdf8'), 'Chắn giọt bắn', 'Block the spray') +
      row(120, GREEN, cleanHands(80, 176, 0.88), 'Giữ tay sạch', 'Keep hands clean') +
      row(232, AMBER, airyClass(80, 284, 0.92), 'Lớp thoáng khí', 'Fresh air in class'));
  }

  /* Thẻ ý chính: một hình, một nhãn */
  function figKp(pic, vi, en, color) { return svgWrap(400, 200, pic + T(200, 160, vi, en, color)); }

  KL.registerLesson({
    id: 's3-sneeze-cover',
    version: 4,
    minutes: 25,
    summary: q(
      'Khi buồn ho hay hắt hơi trong lớp, che bằng gì để giúp giảm giọt bắn bay sang bạn và giữ bàn tay sạch khi cầm đồ dùng chung?',
      'When you cough or sneeze in class, how should you cover up to help reduce droplets reaching friends and keep hands clean?'
    ),
    terms: [
      { vi: 'giọt bắn', en: 'respiratory droplets', note: q('những hạt nước nhỏ li ti bắn ra từ mũi miệng khi ho hoặc hắt hơi', 'tiny liquid drops sprayed from the nose and mouth during a cough or sneeze') },
      { vi: 'khuỷu tay', en: 'inner elbow', note: q('mặt trong chỗ gập nối giữa cánh tay và cẳng tay của con người', 'the inside bend where the upper arm meets the forearm') },
      { vi: 'đồ dùng chung', en: 'shared surfaces', note: q('những vật nhiều người cùng chạm vào như tay nắm cửa, vòi nước, hộp phấn', 'objects many people touch, such as doorknobs, taps, and chalk boxes') },
      { vi: 'thông gió', en: 'ventilation', note: q('sự trao đổi không khí giữa bên trong phòng và bên ngoài qua cửa mở', 'the exchange of indoor and outdoor air through open windows or vents') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Kỹ năng sống: Che miệng khi ho, ngáp, hắt hơi', 'Life skill: Cover your mouth when you cough, yawn or sneeze (Vietnamese)'), url: 'https://www.youtube.com/watch?v=7Tqq0qyYXkQ' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Phòng chống cúm: che miệng bằng khăn giấy hoặc khuỷu tay', 'Flu prevention: cover with a tissue or your elbow (Vietnamese)'), url: 'https://www.youtube.com/watch?v=sAh5DFR5ecI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cover your cough and sneeze into your elbow (tiếng Anh)', 'Cover your cough and sneeze into your elbow (English)'), url: search('cover your sneeze elbow germs kids science') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Đang giờ học, con ngứa mũi, sắp hắt hơi mà không có khăn giấy.',
          'In class your nose tickles. You are about to sneeze and have no tissue.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Ba bạn nhỏ sắp hắt hơi: một bạn quay mặt đi, một bạn úp hai bàn tay, một bạn gập khuỷu tay.', 'Three children about to sneeze: one turns away, one cups both hands, one bends an elbow.')
        },
        prompt: q('Khi không có sẵn khăn giấy, con nên che mũi và miệng bằng cách nào?', 'When no tissue is on hand, how should you cover your nose and mouth?'),
        options: [
          { text: q('Quay mặt sang bên, không cần che', 'Turn your face away, uncovered') },
          { text: q('Úp hai bàn tay lại che mũi, miệng', 'Cup both hands over nose, mouth') },
          { text: q('Gập cánh tay, che vào khuỷu tay', 'Bend your arm, use your elbow') }
        ],
        answer: 2,
        reveal: q(
          '**Che vào khuỷu tay!** Mặt trong khuỷu tay giúp chắn phần lớn giọt bắn mà bàn tay vẫn sạch, giảm lây mầm bệnh sang bút, vở hay đồ dùng chung.',
          '**Use your elbow!** Your inner elbow helps block most droplets while keeping your hands clean for pens and classroom items.'
        )
      },
      explore: {
        intro: q(
          'Dự đoán tầm bay của giọt bắn lớn khi không che ở Bước 1, rồi bấm thử cả 4 cách (không che, bàn tay, khuỷu tay, khăn giấy) trên sơ đồ lớp học.',
          'Predict how far big droplets fly when uncovered in Step 1, then test all 4 methods (no cover, bare palm, inner elbow, tissue) on the classroom map.'
        ),
        widget: 's3-sneeze-cover/sneeze-lab',
        tasks: [
          { id: 'predict-reach', auto: true, text: q('Dự đoán giọt bắn lớn bay tới vị trí nào khi bé hắt hơi không che.', 'Predict where big droplets reach when a child sneezes uncovered.') },
          { id: 'compare-all', auto: true, text: q('Bấm so sánh đủ cả 4 cách che trên sơ đồ lớp học.', 'Click and compare all 4 cover methods on the classroom map.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Giọt bắn và hai hướng giữ sạch lớp học', 'Droplets and two ways to keep class clean'),
            items: [
              {
                svg: figWhyDroplets(),
                alt: q('Bạn nhỏ hắt hơi không che: giọt lớn rơi xuống gần bạn, giọt rất nhỏ lơ lửng trong không khí.', 'A child sneezes uncovered: big drops fall near the child, tiny drops float in the air.'),
                text: q('Giọt lớn rơi gần; giọt nhỏ lơ lửng lâu hơn.', 'Big drops fall near; tiny drops float longer.')
              },
              {
                svg: figWhyHand(),
                alt: q('Bên trái: bạn nhỏ che hắt hơi vào khuỷu tay. Bên phải: tay nắm cửa và hộp bút dùng chung được giữ sạch.', 'Left: a child sneezes into an elbow. Right: a door handle and a shared pen box are kept clean.'),
                text: q('Chắn giọt bắn và giữ sạch đồ dùng chung.', 'Block the spray and keep shared items clean.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Ghi nhớ an toàn: Che mũi miệng và rửa tay giúp giảm lây bệnh; tầm bay giọt bắn tùy sức hắt hơi và luồng gió.',
              'Safety note: Covering sneezes and washing hands help reduce spread; droplet travel varies with sneeze strength and airflow.'
            )
          },
          {
            type: 'check',
            question: {
            id: 's3sc-w1',
            type: 'mcq',
            prompt: q(
              'Mai lỡ che hắt hơi bằng bàn tay. Lát nữa tới lượt Mai phát bút cho cả lớp. Mai làm gì trước?',
              'Mai sneezed into her hands by mistake. Soon it is her turn to hand out pens. What should she do first?'
            ),
            options: [
              opt('Rửa tay với xà phòng rồi phát bút', 'Wash with soap, then hand them out',
                'Đúng. Rửa tay trước thì bút đỡ dính mầm bệnh.', 'Yes. Washing first keeps many germs off the pens.', true),
              opt('Lau hai tay vào áo rồi phát bút', 'Wipe on her shirt, then hand them out',
                'Lau vào áo thì mầm bệnh còn trên tay và dính cả áo.', 'Wiping leaves germs on her hands and on her shirt.'),
              opt('Đợi cho tay thật khô rồi phát bút', 'Let hands dry, then hand them out',
                'Tay khô chưa chắc là tay sạch.', 'Dry hands are not always clean hands.'),
              opt('Phát bút xong rồi mới đi rửa tay', 'Hand them out first, wash later',
                'Lúc đó cả lớp đã cầm bút rồi.', 'By then the whole class has held the pens.')
            ],
            explain: q('Tay vừa che hắt hơi thì rửa trước, rồi mới chạm vào đồ dùng chung.', 'If you sneezed into your hands, wash them before touching shared things.')
          }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Ba thói quen: bạn nhỏ che hắt hơi, hai bàn tay sạch và lớp học thoáng khí.', 'Three habits: a child covering a sneeze, two clean hands, and a classroom with fresh air.')
        },
        keyPoints: [
          {
            svg: figKp(kid(196, 48, 0.88, 'elbow', '#38bdf8'), 'Chắn giọt bắn', 'Block the spray', BLUE),
            alt: q('Bạn nhỏ gập khuỷu tay che khi hắt hơi.', 'A child sneezes into a bent elbow.'),
            text: q('Che đúng cách giúp chắn giọt bắn.', 'Cover properly to help block droplets.')
          },
          {
            svg: figKp(cleanHands(200, 76, 1.4), 'Giữ tay sạch', 'Keep hands clean', GREEN),
            alt: q('Hai bàn tay sạch.', 'Two clean hands.'),
            text: q('Giữ tay sạch giúp giảm lây bệnh.', 'Clean hands help reduce germ spread.')
          },
          {
            svg: figKp(airyClass(200, 74, 1.2) + kid(84, 58, 0.78, 'calm', '#38bdf8') + kid(316, 58, 0.78, 'calm', '#c4b5fd', true), 'Thoáng và thân thiện', 'Fresh air, kind friends', AMBER),
            alt: q('Lớp học có gió nhẹ, hai bạn nhỏ cười với nhau.', 'A classroom with a light breeze and two children smiling at each other.'),
            text: q('Giữ lớp thoáng khí, thân thiện với bạn.', 'Keep class airy and kind to friends.')
          }
        ],
        links: [
          {
            lesson: 's3-home-hygiene',
            note: q('Ôn lại bài Vệ sinh xung quanh nhà (TNXH 3) về thùng rác có nắp và giữ khoảng cách vệ sinh.', 'Review Home Hygiene (Science 3) on lidded bins and keeping clean spaces.')
          },
          {
            lesson: 'm3-mul-div',
            note: q('Ôn lại bài Nhân, chia (Toán 3) qua các tình huống chọn lựa hằng ngày.', 'Review Multiplication and Division (Maths 3) in everyday decisions.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3sc-p1',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'An dùng khăn giấy che khi hắt hơi xong liền gấp lại, cất vào túi áo để lát nữa dùng tiếp cho tiết kiệm. Điều gì dễ xảy ra nếu An làm vậy?',
              'An sneezes into a tissue, folds it up, and puts it back in his pocket to reuse later. What is likely to happen?'
            ),
            options: [
              { text: q('Mầm bệnh từ khăn ẩm dính sang ngón tay.', 'Germs on the damp tissue get on hands.'), correct: true, feedback: q('Chính xác! Khăn giấy chỉ nên dùng một lần rồi bỏ ngay vào thùng rác có nắp để giảm nguy cơ tay chạm lại mầm bệnh.', 'Correct! Tissues are single-use: toss them in a lidded bin right away to help keep fingers clean.') },
              { text: q('Cất trong túi tối giúp mầm bệnh tự hết.', 'A dark pocket makes all germs vanish.'), feedback: q('Trong túi áo ẩm và tối, mầm bệnh không tự biến mất mà còn dễ bám sang tay khi lấy khăn ra.', 'Germs do not vanish in a dark pocket; they stay on the tissue and get on your hands.') },
              { text: q('Gấp mặt ướt vào trong là mặt ngoài sạch.', 'Folding it keeps the outer side clean.'), feedback: q('Khăn giấy mỏng nên dịch ẩm và mầm bệnh vẫn có thể thấm qua lớp giấy sang bàn tay.', 'Thin paper lets moisture and germs soak through onto your fingers.') },
              { text: q('Khăn gấp đôi dày hơn nên chắn tốt hơn.', 'A folded tissue blocks spray much better.'), feedback: q('Khăn ẩm dễ rách và mang sẵn mầm bệnh; mỗi lần hắt hơi cần dùng một tờ khăn mới.', 'A damp tissue tears easily and carries germs; always use a fresh tissue each time.') }
            ],
            explain: q('Khăn giấy chỉ dùng một lần rồi bỏ ngay vào thùng rác có nắp để giảm nguy cơ mầm bệnh bám ngược vào bàn tay.', 'Use each tissue once and toss it in a lidded bin to help keep germs off your hands.')
          },
          {
            id: 's3sc-p2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'An xả tay dưới vòi nước 1 phút, không dùng xà phòng. Bình chà tay với xà phòng 20 giây rồi xả nước. Tay bạn nào bớt mầm bệnh hơn?',
              'An rinses her hands under the tap for 1 minute without soap. Binh rubs his with soap for 20 seconds, then rinses. Whose hands have fewer germs?'
            ),
            options: [
              opt('An, vì An rửa lâu hơn Bình nhiều', 'An, who washed for much longer',
                'Lâu hơn nhưng thiếu xà phòng thì mầm bệnh khó trôi.', 'Longer, but without soap germs do not come off easily.'),
              opt('Bình, vì xà phòng làm bẩn dễ trôi', 'Binh, as soap helps dirt wash off',
                'Đúng. Chà xà phòng khoảng 20 giây giúp tay bớt mầm bệnh.', 'Yes. Rubbing with soap for about 20 seconds cuts down germs.', true),
              opt('Như nhau, vì tay ai cũng được xả', 'The same, as both rinsed with water',
                'Bình còn chà xà phòng, nên mầm bệnh trôi nhiều hơn.', 'Binh also used soap, so more germs washed off.'),
              opt('Không ai, vì phải rửa đủ 10 phút', 'Neither; it takes a full 10 minutes',
                'Không cần lâu thế. Khoảng 20 giây với xà phòng là đủ.', 'No need for that long. About 20 seconds with soap is enough.')
            ],
            explain: q('Xà phòng cùng với chà kỹ khoảng 20 giây giúp giảm mầm bệnh nhiều hơn chỉ xả nước.', 'Soap and about 20 seconds of rubbing remove more germs than water alone.')
          },
          {
            id: 's3sc-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nam gập khuỷu tay che miệng khi hắt hơi, nhưng mũi vẫn ở ngoài. Nam bảo: "Che miệng là đủ rồi!" Nam nhầm ở đâu?',
              'Nam covers his mouth with his elbow when he sneezes, but his nose is outside. "Covering my mouth is enough!" he says. What is his mistake?'
            ),
            options: [
              opt('Hắt hơi thì mũi cũng bắn ra giọt', 'A sneeze sprays from the nose too',
                'Đúng. Con che kín cả mũi và miệng.', 'Yes. Cover both your nose and your mouth.', true),
              opt('Phải lấy bàn tay bịt mũi mới kín', 'He must pinch his nose by hand',
                'Dùng bàn tay thì mầm bệnh lại dính vào tay.', 'Using a hand puts the germs on the hand.'),
              opt('Chỉ cần hít mũi vào là không bắn', 'He just needs to sniff in instead',
                'Hít vào không ngăn được cơn hắt hơi.', 'Sniffing in does not stop a sneeze.'),
              opt('Nam đúng, giọt chỉ ra từ miệng', 'He is right; only mouths spray',
                'Hắt hơi thì giọt bắn ra cả từ mũi.', 'In a sneeze droplets come from the nose as well.')
            ],
            explain: q('Hắt hơi bắn giọt từ cả mũi và miệng, nên khuỷu tay phải che cả hai.', 'A sneeze sprays from both nose and mouth, so your elbow must cover both.')
          },
          {
            id: 's3sc-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Hàng năm ghế cách nhau 1 m, bạn ngồi ghế 2 đang ho và che miệng.', 'Five chairs in a row, 1 m apart; a friend in Chair 2 is coughing with the mouth covered.')
            },
            prompt: q(
              'Nhớ bài Vệ sinh xung quanh nhà: tránh xa nguồn mầm bệnh. Bạn ngồi ghế 2 đang ho, các ghế cách nhau 1 m. Giọt lớn thường rơi trong khoảng 2 m. Ghế nào khó bị giọt lớn rơi tới nhất?',
              'Recall Home Hygiene: keep away from germs. A friend with a cough sits in Chair 2 and chairs are 1 m apart. Big drops usually land within 2 m. Which chair is hardest for big drops to reach?'
            ),
            options: [
              opt('Ghế 5', 'Chair 5',
                'Đúng. Từ ghế 2 tới ghế 5 là 3 m. Con vẫn vẫy tay chào bạn nhé.', 'Yes. Chair 2 to Chair 5 is 3 m. You can still wave hello.', true),
              opt('Ghế 1', 'Chair 1',
                'Ghế 1 ở đầu hàng, nhưng chỉ cách bạn 1 m.', 'Chair 1 is at the end, but only 1 m from your friend.'),
              opt('Ghế 3', 'Chair 3',
                'Ghế 3 ngay cạnh bạn, chỉ cách 1 m.', 'Chair 3 is right beside your friend, only 1 m away.'),
              opt('Ghế 4', 'Chair 4',
                'Ghế 4 cách 2 m, giọt lớn vẫn có thể rơi tới.', 'Chair 4 is 2 m away; big drops may still land there.')
            ],
            explain: q('Ghế 5 cách ghế 2 ba khoảng, tức 3 m, xa hơn 2 m. Giữ khoảng cách mà vẫn thân thiện với bạn.', 'Chair 5 is three gaps from Chair 2, so 3 m, more than 2 m. Keep a distance and stay friendly.')
          },
          {
            id: 's3sc-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Trời lạnh nên cả lớp đóng kín cửa. Trong lớp có hai bạn đang ho và đã che đúng cách. Lớp nên làm gì thêm?',
              'It is cold, so the class has shut every window. Two friends have coughs and cover them properly. What else should the class do?'
            ),
            options: [
              opt('Mở hé cửa từng lúc để đổi không khí', 'Open the windows a little at times',
                'Đúng. Giọt rất nhỏ bay lơ lửng sẽ theo gió ra ngoài bớt.', 'Yes. Some tiny floating drops leave with the moving air.', true),
              opt('Cứ đóng kín, vì các bạn đã che rồi', 'Keep them shut, as they cover up',
                'Che chắn được nhiều giọt, nhưng giọt rất nhỏ vẫn có thể lọt ra.', 'Covering blocks many drops, but tiny ones can still escape.'),
              opt('Đóng kín cửa rồi bật quạt thật mạnh', 'Keep them shut, turn fans on high',
                'Cửa đóng thì quạt chỉ thổi không khí cũ quanh lớp.', 'With windows shut, fans only move the same air around.'),
              opt('Bảo hai bạn ho ra ngoài hành lang', 'Send both friends into the corridor',
                'Đừng để bạn ốm một mình ngoài lạnh. Hãy báo cô giúp bạn.', 'Do not leave ill friends out in the cold. Tell the teacher so they get help.')
            ],
            explain: q('Giọt rất nhỏ có thể lơ lửng trong phòng kín. Mở hé cửa từng lúc giúp giảm bớt, kể cả khi trời lạnh.', 'Tiny drops can float in a closed room. Opening windows a little at times helps reduce them, even on cold days.')
          },
          {
            id: 's3sc-p6',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Trước buổi dã ngoại, tổ của Lan có 4 bạn và cô dặn chuẩn bị 5 tờ khăn giấy cho mỗi bạn để không ai phải dùng lại khăn bẩn. Trong túi tổ hiện có 2 gói nhỏ, mỗi gói 8 tờ. Tổ đã chuẩn bị đủ chưa và nên làm gì?',
              'Before a trip, Lan’s group of 4 needs 5 tissues each so nobody reuses a dirty tissue. They currently packed 2 small packs of 8 tissues. Do they have enough, and what should they do?'
            ),
            options: [
              { text: q('Chưa đủ (thiếu 4 tờ), mang thêm 1 gói.', 'Short by 4, so bring one more pack.'), correct: true, feedback: q('Chính xác! 4 × 5 = 20 tờ cần dùng, mà 2 × 8 = 16 tờ (thiếu 4 tờ); mang thêm 1 gói giúp mọi bạn luôn có khăn sạch dùng một lần.', 'Correct! 4 × 5 = 20 needed vs 2 × 8 = 16 packed (short by 4); bringing 1 extra pack keeps everyone supplied.') },
              { text: q('Đã đủ rồi vì 16 tờ chia 4 được 5 tờ.', 'Enough since 16 split by 4 gives 5.'), feedback: q('16 : 4 chỉ được 4 tờ mỗi bạn, thiếu so với 5 tờ (4 × 5 = 20 tờ); cần mang thêm 1 gói nữa.', '16 ÷ 4 is only 4 tissues each, short of 5 (4 × 5 = 20 total); pack 1 extra pack.') },
              { text: q('Chưa đủ nhưng gấp khăn cũ dùng lại.', 'Short, so fold and reuse damp paper.'), feedback: q('Không nên dùng lại khăn giấy đã bẩn; cần mang thêm ít nhất 4 tờ (1 gói nhỏ) để ai cũng có khăn mới.', 'Do not reuse dirty tissues; bring at least 4 more (1 small pack) so everyone uses fresh paper.') },
              { text: q('Đã thừa vì 2 gói 8 tờ là 28 tờ giấy.', 'Plenty since 2 packs of 8 make 28.'), feedback: q('2 × 8 = 16 tờ chứ không phải 28 tờ; cả tổ cần 4 × 5 = 20 tờ nên vẫn thiếu 4 tờ.', '2 × 8 = 16 tissues, not 28; the group needs 4 × 5 = 20 tissues, so they are short by 4.') }
            ],
            explain: q('Cả tổ cần 4 × 5 = 20 tờ, mới có 2 × 8 = 16 tờ (thiếu 4 tờ) nên cần mang thêm 1 gói dự phòng để không ai dùng lại khăn bẩn.', 'The group needs 4 × 5 = 20 tissues and has 2 × 8 = 16 (short by 4), so pack 1 extra pack to avoid reusing dirty tissues.')
          }
        ]
      },
      apply: {
        intro: q('Áp dụng thói quen che mũi miệng, giữ vệ sinh và thái độ thân thiện vào các tình huống thật ở trường và ở nhà.', 'Apply smart sneeze habits, hygiene, and kindness to real school and home situations.'),
        questions: [
          {
            id: 's3sc-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Sáng nay Minh ho và sốt 38 °C. Minh sợ nghỉ học thì thiếu bài. Cách nào tốt nhất cho Minh và cả lớp?',
              'This morning Minh has a cough and a fever of 38 °C. He worries about missing lessons. What is best for Minh and his class?'
            ),
            options: [
              opt('Nghỉ ở nhà, nhờ bố mẹ chăm sóc', 'Stay home and let parents care for him',
                'Đúng. Nghỉ cho mau khoẻ. Bài vở hỏi cô và bạn sau.', 'Yes. Rest and get well. Ask about lessons later.', true),
              opt('Đi học, đeo khẩu trang cả buổi', 'Go to school and wear a mask all day',
                'Khẩu trang chắn bớt giọt, nhưng Minh đang sốt, cần nghỉ.', 'A mask blocks some drops, but Minh has a fever and needs rest.'),
              opt('Đi học, ngồi riêng ở bàn cuối lớp', 'Go to school and sit alone at the back',
                'Ngồi xa vẫn có giọt nhỏ bay trong phòng, và Minh vẫn mệt.', 'Tiny drops still drift in the room, and Minh is still unwell.'),
              opt('Tự uống thuốc hạ sốt rồi đi học', 'Take fever medicine himself and go',
                'Con không tự uống thuốc. Hãy báo bố mẹ.', 'Never take medicine on your own. Tell your parents.')
            ],
            explain: q('Đang sốt và ho thì báo bố mẹ và nghỉ ở nhà: mình mau khoẻ, các bạn đỡ bị lây.', 'With a fever and a cough, tell your parents and stay home: you recover and friends are less likely to catch it.')
          },
          {
            id: 's3sc-a3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Hà đang ho và sụt sịt. Cô của Hà vừa sinh em bé. Hà nghĩ: "Mình sang thơm má em một cái chắc không sao." Hà nên sửa lại thế nào?',
              'Ha has a cough and a runny nose. Her aunt has just had a baby. Ha thinks: "One kiss on the baby’s cheek should be fine." How should she change her plan?'
            ),
            options: [
              opt('Gọi video chào em, khỏi ho mới sang', 'Say hi by video, visit when well',
                'Đúng. Hà vẫn gặp được em mà em đỡ bị lây.', 'Yes. Ha still sees the baby, and the baby is safer.', true),
              opt('Sang thơm má em thật nhanh rồi về', 'Give a very quick kiss and go home',
                'Thơm má là rất gần, nhanh mấy cũng dễ lây.', 'A kiss is very close; even a quick one can pass germs.'),
              opt('Sang bế em, lúc ho thì quay mặt đi', 'Hold the baby, turn away to cough',
                'Bế em là ở rất gần, tay và áo cũng có mầm bệnh.', 'Holding a baby is very close; hands and clothes carry germs too.'),
              opt('Không cần sửa, em bé khó bị lây', 'No change; babies hardly catch it',
                'Em bé mới sinh còn yếu, dễ bị ốm hơn.', 'Newborns are delicate and get ill more easily.')
            ],
            explain: q('Đang ho thì chưa tới gần em bé mới sinh. Hà gọi video, khỏi rồi sang chơi.', 'While you have a cough, do not go near a newborn. Ha can call now and visit when well.')
          },
          {
            id: 's3sc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Hắt hơi xong, con ra bồn rửa tay và mới xoa xà phòng vào hai lòng bàn tay. Chỗ nào hay bị quên, cần chà thêm?',
              'After a sneeze you go to the sink and have only soaped your palms. Which parts are often forgotten and need rubbing too?'
            ),
            options: [
              opt('Kẽ ngón, mu bàn tay, đầu ngón tay', 'Between fingers, backs and fingertips',
                'Đúng. Đó là những chỗ hay bị bỏ sót.', 'Yes. Those spots are often missed.', true),
              opt('Cổ tay, cẳng tay và cả khuỷu tay', 'Wrists, forearms and even elbows',
                'Trước hết phải chà đủ các phần của bàn tay đã.', 'First rub every part of the hand itself.'),
              opt('Hai lòng bàn tay thêm một lần nữa', 'Both palms, one more time around',
                'Lòng bàn tay đã có xà phòng, chỗ khác thì chưa.', 'Your palms have soap already; other parts do not.'),
              opt('Ngón cái và ngón trỏ hay cầm bút', 'The thumb and finger that hold a pen',
                'Hai ngón đó cần chà, nhưng vẫn còn sót nhiều chỗ.', 'Those need rubbing, but many spots are still missed.')
            ],
            explain: q('Chà cả lòng bàn tay, mu bàn tay, kẽ ngón và đầu ngón với xà phòng khoảng 20 giây.', 'Rub palms, backs, between fingers and fingertips with soap for about 20 seconds.')
          },
          {
            id: 's3sc-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Ở phòng y tế, con đang đeo khẩu trang thì hắt hơi. Khẩu trang bị ướt bên trong. Con làm gì tiếp?',
              'At the school clinic you sneeze while wearing a mask. The inside is now damp. What do you do next?'
            ),
            options: [
              opt('Xin khẩu trang mới, thay rồi rửa tay', 'Ask for a new mask, swap, wash hands',
                'Đúng. Khẩu trang cũ bỏ vào thùng rác có nắp.', 'Yes. The old one goes into a lidded bin.', true),
              opt('Lật mặt ngoài vào trong để đeo tiếp', 'Turn it inside out and wear it again',
                'Lật lại thì mầm bệnh ra ngoài, tay cũng dính.', 'That turns the germs outward and onto your hands.'),
              opt('Kéo xuống cằm cho khô rồi đeo tiếp', 'Pull it to your chin to dry, then reuse',
                'Kéo xuống thì hở mũi miệng, khẩu trang vẫn bẩn.', 'That uncovers your nose and mouth, and it is still dirty.'),
              opt('Đeo tiếp, vì mặt ngoài vẫn còn khô', 'Keep it on, as the outside is still dry',
                'Khẩu trang ướt chắn giọt kém hơn, nên thay.', 'A damp mask blocks drops less well, so change it.')
            ],
            explain: q('Khẩu trang ướt thì thay cái mới, bỏ cái cũ vào thùng có nắp rồi rửa tay.', 'Change a damp mask, put the old one in a lidded bin, then wash your hands.')
          }
        ],
        mission: q(
          'Hôm nay ở lớp hoặc ở nhà, hãy tập phản xạ che vào mặt trong khuỷu tay khi giả vờ hắt hơi và tập chà kỹ lòng tay, mu tay, kẽ ngón trong hai lượt hát "Chúc mừng sinh nhật".',
          'Today at school or home, practice sneezing into your inner elbow and scrubbing palms, backs, and between fingers while singing "Happy Birthday" twice.'
        )
      },
      review: {
        cards: [
          { id: 's3sc-r1', front: q('Không có sẵn khăn giấy mà sắp hắt hơi, con che bằng gì?', 'About to sneeze with no tissue handy — what should you cover with?'), back: q('Gập cánh tay che vào mặt trong khuỷu tay để giúp chắn giọt bắn mà vẫn giữ bàn tay sạch.', 'Cover with your inner elbow to help block droplets while keeping your hands clean.') },
          { id: 's3sc-r2', front: q('Vì sao không nên che hắt hơi bằng lòng bàn tay trần?', 'Why should you avoid covering a sneeze with a bare palm?'), back: q('Mầm bệnh bám lên tay rồi dính sang tay nắm cửa, bút, vòi nước và dễ lây cho bạn khác.', 'Germs stick to your palm and transfer onto doorknobs, pens, taps, and other classmates.') },
          { id: 's3sc-r3', front: q('Giọt bắn lớn khi hắt hơi không che thường rơi trong khoảng bao xa?', 'About how far do large droplets from an uncovered sneeze travel?'), back: q('Khoảng 1 đến 2 m; còn các giọt rất nhỏ có thể lơ lửng lâu hơn trong phòng kín.', 'About 1 to 2 m, while tiny droplets can linger longer in closed rooms.') },
          { id: 's3sc-r4', front: q('Rửa tay với xà phòng nên chà tay khoảng bao lâu và chà những chỗ nào?', 'About how long should you scrub with soap, and which spots?'), back: q('Khoảng 20 giây (hai lượt "Chúc mừng sinh nhật"), chà kỹ lòng tay, mu tay, kẽ ngón và đầu ngón tay để giúp giảm mầm bệnh.', 'About 20 seconds (singing "Happy Birthday" twice), scrubbing palms, backs, between fingers, and fingertips to help reduce germs.') },
          { id: 's3sc-r5', front: q('Ngoài che miệng và rửa tay, mở cửa sổ lớp học giúp ích gì?', 'Besides covering sneezes and handwashing, how do open classroom windows help?'), back: q('Gió trời lưu thông giúp làm loãng và đẩy các giọt rất nhỏ lơ lửng ra khỏi lớp.', 'Fresh airflow helps dilute and carry tiny lingering droplets out of the classroom.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
