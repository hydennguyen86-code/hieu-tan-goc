/* [Claude] s3-nervous · Cơ quan thần kinh (TNXH 3, Con người và sức khoẻ, Bài 22 Cơ quan thần kinh + Bài 23 Chăm sóc,
 * bảo vệ cơ quan thần kinh, gộp một bài). Tên và số bài theo docs/THI-THU-HK2.md.
 * Draft text by Gemini ("Gemini sua tieng Viet/tnxh3-hk2/gemini-4-bai.md", s3-nervous), with Claude's review fixes
 * (RA-SOAT-claude.md, 07/12/2026): "não và tuỷ sống" instead of "trung tâm" in the why chain; p-kick wrong option
 * "đá cầu chỉ cần chân khoẻ"; p-hot feedback "Da thấy nóng…"; a-evening "Buổi tối trước ngày đi học"; the bell
 * situation in the widget is free play (no task). Every right answer gets a short "Đúng rồi." with the reason.
 * Pictures reuse the drawing kit of the widget (KL.widgets['s3-nervous/signal'].model.draw), so the body, the numbers
 * 1-2-3 and the light routes look the same in the game and in the lesson. Body seen from the front.
 * Ways used (AGENTS.md): no generated questions (picture questions, qualitative), no PhET, no IM K–5.
 * All words and pictures are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Sơ đồ "nối bài": ba ô chữ nối bằng mũi tên, đọc từ trên xuống. */
  function bridge(rows) {
    var C = [['#2563eb', '#eff6ff'], ['#0f766e', '#f0fdfa'], ['#d97706', '#fffbeb']], out = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 115, c = C[i];
      if (i) out += '<path d="M200,' + (y - 34) + ' L200,' + (y - 6) + ' M193,' + (y - 15) + ' L200,' + (y - 6) + ' L207,' + (y - 15) + '" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
      out += '<rect x="14" y="' + y + '" width="372" height="75" rx="12" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="2"/>' +
        '<g class="bi-svg"><text class="vi" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 34) + '" font-size="22">' + r[0] + '</text>' +
        '<text class="en" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 57) + '" font-size="18">' + r[1] + '</text></g>';
    });
    return '<svg viewBox="0 0 400 333" xmlns="http://www.w3.org/2000/svg" role="img">' + out + '</svg>';
  }
  var D = KL.widgets['s3-nervous/signal'].model.draw;
  var T = D.T, card = D.card, arrow = D.arrow, g = D.g, kid = D.kid, C = D.C, H = D.BODY_H;

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  var GRASS = '#bbf7d0', ROAD = '#cbd5e1', PURPLE = '#6d28d9', TEAL = '#0f766e', GREEN = C.GREEN, RED = C.RED;
  function tick(x, y) { return '<path d="M' + (x - 12) + ',' + y + ' l8,9 l16,-18" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }

  /* ---------------- hook: football on the grass ---------------- */
  var picHook = card('<rect x="0" y="170" width="400" height="50" rx="0" fill="' + GRASS + '"/><path d="M0,170 L400,170" stroke="#4ade80" stroke-width="3"/>' +
    kid(150, 196, 1.25, { pose: 'run', shirt: '#f97316' }) + D.ball(250, 176, 20, false) +
    '<path d="M310,60 L380,60 L380,150 L310,150" fill="none" stroke="#94a3b8" stroke-width="5"/>' +
    '<circle cx="214" cy="48" r="22" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>' + T(214, 58, '?', '?', 28, PURPLE), 220);

  /* ---------------- the body: numbers, names, light routes ---------------- */
  var picNums = card(D.body({ nums: true }), H);
  var picParts = card(D.body({ names: true }), H);
  var picIn = card(D.body({ sit: 'hot', phase: 'in', stim: true }) +
    T(350, 196, 'tin', 'message', 24, C.IN), 330);
  var picOut = card(D.body({ sit: 'hot', phase: 'out', stim: true }) +
    T(330, 120, 'rụt tay!', 'pull back!', 24, C.OUT), 330);

  /* ---------------- sleep and play; helmet on a bike ---------------- */
  var picSleepPlay = card('<path d="M200,16 L200,204" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 6"/>' +
    '<rect x="10" y="20" width="180" height="120" rx="12" fill="#1e1b4b"/>' + D.moon(160, 50, 16) + D.star(40, 44, 7) + D.star(80, 34, 5) +
    '<rect x="26" y="96" width="150" height="26" rx="6" fill="#a16207"/><ellipse cx="52" cy="92" rx="18" ry="10" fill="#fff"/>' +
    '<circle cx="58" cy="82" r="14" fill="' + C.SKIN + '" stroke="' + C.SKINLINE + '" stroke-width="2"/><path d="M52,82 q3,3 6,0" fill="none" stroke="' + C.INK + '" stroke-width="2"/>' +
    '<rect x="70" y="80" width="104" height="22" rx="8" fill="#93c5fd"/>' + D.zzz(96, 64) +
    kid(270, 160, 1.05, { pose: 'run', shirt: '#22c55e' }) + D.ball(334, 148, 12, false) +
    T(100, 180, 'ngủ đủ', 'enough sleep', 24, '#4338ca') + T(300, 196, 'vui chơi', 'play', 24, GREEN), 230);
  var picHelmetBike = card('<rect x="0" y="190" width="400" height="30" fill="' + ROAD + '"/>' +
    D.bike(270, 166, 1.0, RED) + kid(120, 200, 1.3, { pose: 'stand', shirt: '#60a5fa', helmet: '#16a34a', arms: 'hold' }) +
    T(290, 44, 'mũ bảo hiểm', 'helmet', 24, GREEN) + arrow(222, 46, 150, 58, GREEN, 3), 220);

  /* ---------------- summary pictures ---------------- */
  var picHub = card(D.brainIcon(200, 110, 1.2) +
    D.eyeIcon(60, 50, 1) + D.earIcon(340, 50, 1) + D.handIcon(60, 176, 1) + D.footIcon(340, 176, 1) +
    '<g stroke="' + C.NERVE + '" stroke-width="5" stroke-linecap="round"><path d="M92,60 L158,94"/><path d="M314,60 L242,94"/><path d="M90,168 L160,128"/><path d="M308,168 L240,128"/></g>' +
    T(200, 186, 'não', 'brain', 24, C.BRAINLINE), 220);
  var picInOut = card(D.handIcon(70, 120, 1.6) + '<rect x="96" y="100" width="290" height="34" rx="17" fill="' + C.SKIN + '" stroke="' + C.SKINLINE + '" stroke-width="2.5"/>' +
    '<path d="M100,117 L380,117" stroke="' + C.NERVE + '" stroke-width="5"/>' +
    arrow(110, 84, 370, 84, C.IN, 6) + T(240, 40, 'tin đi về', 'message in', 24, C.IN) +
    arrow(370, 166, 110, 166, C.OUT, 6) + T(240, 200, 'lệnh đi ra', 'order out', 24, C.OUT), 230);
  var picCare = card(D.clock(90, 90, 56, 9, 0) + T(90, 186, '9 giờ tối', '9 pm', 24, '#4338ca') +
    '<circle cx="290" cy="104" r="34" fill="' + C.SKIN + '" stroke="' + C.SKINLINE + '" stroke-width="2.5"/>' + D.helmet(290, 100, 34, '#16a34a') +
    '<circle cx="279" cy="112" r="3" fill="' + C.INK + '"/><circle cx="301" cy="112" r="3" fill="' + C.INK + '"/>' +
    T(290, 186, 'mũ bảo hiểm', 'helmet', 24, GREEN), 230);

  /* ---------------- practice and apply pictures ---------------- */
  var picShuttle = card('<rect x="0" y="176" width="400" height="44" fill="#fde68a"/>' +
    kid(180, 186, 1.4, { pose: 'kick', shirt: '#a855f7' }) + D.shuttle(236, 100, 1.3) +
    '<path d="M236,140 q4,10 0,20" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 5"/>' +
    T(320, 60, 'Nam', 'Nam', 24, PURPLE), 220);
  var picKettle = card(D.kettle(250, 120, 1.6) +
    '<path d="M20,150 L150,150" stroke="' + C.SKINLINE + '" stroke-width="30" stroke-linecap="round"/><path d="M20,150 L150,150" stroke="' + C.SKIN + '" stroke-width="25" stroke-linecap="round"/>' +
    '<circle cx="166" cy="150" r="17" fill="' + C.SKIN + '" stroke="' + C.SKINLINE + '" stroke-width="2.5"/>' +
    '<g fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"><path d="M186,128 l10,-8"/><path d="M190,150 l12,0"/><path d="M186,172 l10,8"/></g>', 220);
  var picMidnight = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="#1e1b4b"/>' + D.moon(360, 40, 18) + D.star(300, 30, 6) +
    D.clock(80, 90, 52, 12, 0) + T(80, 186, '12 giờ đêm', 'midnight', 24, '#e0e7ff') +
    '<rect x="200" y="150" width="180" height="22" rx="6" fill="#a16207"/><path d="M210,172 L210,200 M370,172 L370,200" stroke="#a16207" stroke-width="7"/>' +
    kid(240, 198, 1.3, { pose: 'sit', shirt: '#f472b6', arms: 'hold' }).replace(/<path d="M-6,-36 L20,-36 L20,0"[^>]*\/><path d="M4,-38 L26,-38 L26,0"[^>]*\/>/, '<path d="M-6,-36 L30,-36" stroke="#334155" stroke-width="10" stroke-linecap="round"/>') + D.phone(326, 92, 1.2), 220);
  var picDesk = card('<rect x="250" y="20" width="130" height="110" rx="8" fill="#e0f2fe" stroke="#475569" stroke-width="4"/><path d="M315,20 L315,130" stroke="#475569" stroke-width="3"/>' +
    D.tree(315, 70, 0.9) +
    '<path d="M50,96 L50,206 M50,160 L104,160 M104,160 L104,206" fill="none" stroke="#a16207" stroke-width="6" stroke-linecap="round"/>' +
    kid(82, 160, 1.15, { pose: 'sit', shirt: '#38bdf8', arms: 'rub' }) +
    '<rect x="120" y="128" width="130" height="12" rx="4" fill="#a16207"/><path d="M134,140 L134,206 M236,140 L236,206" stroke="#a16207" stroke-width="7"/>' +
    '<path d="M140,126 L184,118 L184,126 Z" fill="#fff" stroke="#475569" stroke-width="2"/><path d="M184,118 L228,126 L184,126 Z" fill="#fff" stroke="#475569" stroke-width="2"/>', 220);
  var picMoto = card('<rect x="0" y="180" width="400" height="40" fill="' + ROAD + '"/>' + D.moto(306, 176, 1.15) +
    kid(60, 196, 1.55, { pose: 'stand', shirt: '#0ea5e9', arms: 'hold' }) + kid(160, 196, 1.05, { pose: 'stand', shirt: '#f97316', arms: 'hold' }) +
    '<path d="M92,116 A18,18 0 0 1 128,116 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5"/>' +
    '<path d="M180,144 A14,14 0 0 1 208,144 Z" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>', 220);
  var picRoad = card('<rect x="0" y="40" width="400" height="120" fill="#94a3b8"/><path d="M0,100 L400,100" stroke="#fff" stroke-width="4" stroke-dasharray="24 16"/>' +
    '<rect x="0" y="160" width="400" height="60" fill="#e7e5e4"/><path d="M0,160 L400,160" stroke="#78716c" stroke-width="5"/>' +
    kid(250, 200, 1.0, { pose: 'stand', shirt: '#22c55e' }) + D.moto(80, 140, 0.8) +
    '<g fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"><path d="M136,84 q8,-8 0,-16"/><path d="M146,90 q14,-14 0,-28"/></g>', 220);

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="560" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M130,78 L102,92 M270,78 L298,92 M102,312 L102,322 M298,312 L298,322"/></g>';
    s += '<rect x="60" y="12" width="280" height="66" rx="20" fill="#fce7f3" stroke="' + C.BRAINLINE + '" stroke-width="4"/>' + T(200, 42, 'CƠ QUAN THẦN KINH', 'THE NERVOUS SYSTEM', 24, '#831843');
    s += box(8, 92, 188, 220, C.BRAINLINE) + '<circle cx="102" cy="168" r="58" fill="' + C.SKIN + '" stroke="' + C.SKINLINE + '" stroke-width="3"/>' + D.brainIcon(102, 152, 1.1) +
      T(102, 262, 'Não điều khiển', 'Brain controls', 22, C.BRAINLINE);
    s += box(204, 92, 188, 220, C.NERVELINE) + '<circle cx="298" cy="122" r="20" fill="' + C.SKIN + '" stroke="' + C.SKINLINE + '" stroke-width="2.5"/>' +
      '<rect x="262" y="144" width="72" height="96" rx="20" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>';
    for (var y = 148; y <= 226; y += 13) s += '<rect x="288" y="' + y + '" width="20" height="10" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>';
    s += '<path d="M298,130 L298,236" stroke="' + C.NERVE + '" stroke-width="7" stroke-linecap="round"/>' + T(298, 262, 'Tuỷ sống', 'Spinal cord', 22, C.NERVELINE);
    s += box(8, 322, 188, 228, '#b45309') + g(30, 328, 0.36, D.body({ hl: 'nerves' })) + T(102, 514, 'Dây thần kinh', 'Nerves carry signals', 22, '#b45309');
    s += box(204, 322, 188, 228, GREEN) + '<circle cx="298" cy="400" r="36" fill="' + C.SKIN + '" stroke="' + C.SKINLINE + '" stroke-width="2.5"/>' + D.helmet(298, 396, 36, '#16a34a') +
      '<circle cx="287" cy="406" r="3" fill="' + C.INK + '"/><circle cx="309" cy="406" r="3" fill="' + C.INK + '"/>' + D.moon(258, 466, 12) + D.zzz(278, 474) + T(298, 514, 'Bảo vệ não', 'Protect the brain', 22, GREEN);
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's3-nervous',
    version: 4,
    minutes: 20,
    summary: q('Khi con đá bóng, ai bảo mắt nhìn bóng, chân chạy và đá? Cùng tìm hiểu cơ quan thần kinh.', 'When you play football, who tells your eyes to watch and your legs to run and kick? Meet the nervous system.'),

    terms: [
      { vi: 'cơ quan thần kinh', en: 'nervous system', note: q('hệ thống điều khiển mọi suy nghĩ và hoạt động của cơ thể', 'the system that controls all thoughts and body actions') },
      { vi: 'não', en: 'brain', note: q('nằm trong hộp sọ, trung tâm điều khiển cơ thể', 'inside the skull; it controls the body') },
      { vi: 'tuỷ sống', en: 'spinal cord', note: q('chạy dọc trong cột sống, nối não với dây thần kinh', 'runs inside the backbone and links the brain with the nerves') },
      { vi: 'dây thần kinh', en: 'nerves', note: q('các sợi mảnh đưa tin và lệnh đi khắp cơ thể', 'thin pathways that carry messages and orders all over the body') },
      { vi: 'mũ bảo hiểm', en: 'helmet', note: q('mũ cứng bảo vệ đầu và não khi đi xe', 'a hard hat that protects the head and brain when riding') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Trường Tiểu học Bàu Sen  - Phường Chợ Quán', verified: '2026-12-16',
        title: { vi: 'Não và dây thần kinh nhận tin, ra lệnh cho cơ thể', en: 'The brain and nerves take in messages and give orders' },
        url: 'https://www.youtube.com/watch?v=0teK-yBjmx0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Não, tuỷ sống và dây thần kinh', en: 'Brain, spinal cord and nerves' },
        url: 'https://www.youtube.com/watch?v=eRosQ4mpxiU' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Ngủ đủ, vui vẻ, đội mũ bảo hiểm để bảo vệ não', en: 'Sleep, a happy mood and a helmet protect the brain' },
        url: 'https://www.youtube.com/watch?v=yO0K4tb47cM' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Hệ thần kinh cho thiếu nhi (tiếng Anh)', 'The nervous system for kids (English)'),
        url: searchUrl('nervous system for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con đang chạy theo quả bóng trên sân cỏ.', 'You are running after a ball on the grass.'),
        figure: { svg: picHook, alt: q('Một bạn nhỏ áo cam đang chạy đuổi theo quả bóng trên sân cỏ. Trên đầu bạn có dấu hỏi.', 'A child in an orange shirt runs after a ball on the grass. A question mark is above the child’s head.') },
        prompt: q('Khi con đang đá bóng ngoài sân, não của con có đang làm việc không?', 'When you play football outside, is your brain working?'),
        options: [
          { text: q('Có, não điều khiển mắt và chân', 'Yes, it guides eyes and legs') },
          { text: q('Không, chỉ lúc học mới dùng', 'No, only when studying') },
          { text: q('Không, lúc đá chỉ dùng chân', 'No, only your legs work') }
        ],
        answer: 0,
        reveal: q('Có. Não giúp con nhìn quả bóng, giữ thăng bằng và đá đúng hướng. Não không chỉ dùng lúc học bài. Đôi chân cũng phải nhận lệnh từ não qua dây thần kinh mới chạy, đá nhịp nhàng được.',
          'Yes. Your brain helps you watch the ball, keep your balance and kick the right way. The brain is not only for homework. Your legs need orders from the brain, through the nerves, to run and kick smoothly.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Hình có ba số 1, 2, 3. Con tìm tên từng bộ phận, rồi chạm một tình huống để xem chấm sáng chạy theo dây thần kinh.',
          'The picture has three numbers: 1, 2, 3. Find the name of each part, then tap a situation and watch the light dot run along the nerves.'),
        widget: 's3-nervous/signal',
        tasks: [
          { id: 'parts', auto: true, text: q('Chạm vào số 1, 2, 3 trên hình để gọi đúng tên ba bộ phận.', 'Tap numbers 1, 2 and 3 to name the three parts.') },
          { id: 'hot', auto: true, text: q('Chạm tình huống “Chạm cốc nước nóng” và xem đường đi của chấm sáng.', 'Tap “Touch a hot cup” and watch the light dot travel.') },
          { id: 'ball', auto: true, text: q('Chạm tình huống “Thấy quả bóng bay tới” để xem lệnh đi tới tay.', 'Tap “See a ball coming” to watch the order reach the hands.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Tin đi về, lệnh đi ra', 'Messages in, orders out'), items: [
            { svg: picParts, alt: q('Cơ thể bạn nhỏ nhìn từ phía trước. Số 1 là não trong đầu, số 2 là tuỷ sống chạy dọc giữa lưng, số 3 là những sợi thần kinh toả ra tay chân.', 'A child’s body seen from the front. Number 1 is the brain in the head, 2 is the spinal cord down the middle of the back, 3 is the nerves going out to the arms and legs.'),
              text: q('Cơ quan thần kinh gồm **não**, **tuỷ sống** và **dây thần kinh**.', 'The nervous system has the **brain**, the **spinal cord** and the **nerves**.') },
            { svg: picIn, alt: q('Ngón tay chạm cốc nước nóng. Mũi tên màu cam đi từ bàn tay dọc cánh tay vào tuỷ sống rồi lên não.', 'A finger touches a hot cup. An orange arrow goes from the hand along the arm into the spinal cord and up to the brain.'),
              text: q('Dây thần kinh đưa tin từ mắt, tai, da về não và tuỷ sống.', 'Nerves carry messages from the eyes, ears and skin to the brain and spinal cord.') },
            { svg: picOut, alt: q('Mũi tên màu xanh đi ngược từ não, qua tuỷ sống ra cánh tay. Bàn tay đã rụt lên, xa cốc nóng.', 'A blue arrow goes back from the brain, through the spinal cord, out to the arm. The hand has pulled up, away from the hot cup.'),
              text: q('Não và tuỷ sống xử lí tin, gửi lệnh ra cho tay chân.', 'The brain and spinal cord deal with the message and send orders to the arms and legs.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Tay tự rụt lại khi chạm nóng, không cần thần kinh.”** Chưa đúng. Dây thần kinh và tuỷ sống truyền tin cực nhanh nên tay rụt lại ngay.',
            '**“Your hand pulls back from heat without the nervous system.”** Not true. Nerves and the spinal cord send super-fast signals, so the hand pulls back at once.') },
          { type: 'check', question: { id: 'c-carry', type: 'mcq', kind: 'explain',
            prompt: q('Da tay thấy nóng. Bộ phận nào báo tin đó về tuỷ sống và não?', 'The skin on your hand feels heat. Which part carries that message to the spinal cord and brain?'),
            figure: { svg: picNums, alt: q('Cơ thể bạn nhỏ đánh số 1, 2, 3, chưa ghi tên.', 'A child’s body with the numbers 1, 2, 3 and no names.') },
            options: [
              { text: q('Các dây thần kinh', 'The nerves'), correct: true, feedback: q('Dây thần kinh giống như đường dây dẫn tin đi khắp cơ thể.', 'Right. Nerves are like cables that carry messages all over the body.') },
              { text: q('Xương cánh tay', 'Arm bones'), feedback: q('Xương nâng đỡ cơ thể, không truyền tin. Các dây thần kinh mới làm nhiệm vụ đưa tin.', 'Bones hold the body up but do not carry messages. The nerves carry the messages.') },
              { text: q('Dạ dày trong bụng', 'The stomach'), feedback: q('Dạ dày thuộc cơ quan tiêu hoá. Các dây thần kinh mới truyền tin trong cơ thể.', 'The stomach belongs to the digestive system. The nerves carry messages in the body.') }
            ],
            explain: q('Các dây thần kinh giống như đường dây dẫn tin đi khắp cơ thể.', 'Nerves work like cables carrying messages throughout the body.') } },
          { type: 'figure', svg: picSleepPlay,
            alt: q('Bên trái: ban đêm có trăng sao, bạn nhỏ ngủ ngon trên giường. Bên phải: bạn nhỏ chạy chơi bóng.', 'Left: at night with the moon and stars, a child sleeps well in bed. Right: a child runs and plays ball.'),
            caption: q('Cơ quan thần kinh làm việc suốt ngày nên cần ngủ đủ và vui chơi hợp lí.', 'Your nervous system works all day, so it needs enough sleep and healthy play.') },
          { type: 'callout', kind: 'warning', text: q('Luôn đội mũ bảo hiểm vừa vặn, cài quai khi ngồi xe máy hay đạp xe để bảo vệ não.',
            'Always wear a well-fitted helmet, with the strap done up, on a motorbike or a bicycle to protect your brain.') },
          { type: 'check', question: { id: 'c-protect', type: 'mcq', kind: 'explain',
            prompt: q('Việc làm nào dưới đây giúp bảo vệ cơ quan thần kinh của con?', 'Which habit below helps protect your nervous system?'),
            figure: { svg: picHelmetBike, alt: q('Bạn nhỏ đội mũ bảo hiểm màu xanh lá, ngồi trên xe đạp màu đỏ.', 'A child in a green helmet sits on a red bicycle.') },
            options: [
              { text: q('Ngủ đủ giấc và đội mũ bảo hiểm', 'Sleep enough and wear a helmet'), correct: true, feedback: q('Ngủ đủ giúp não nghỉ, mũ bảo hiểm che chở đầu và não.', 'Right. Sleep lets the brain rest, and a helmet guards the head and brain.') },
              { text: q('Thức khuya chơi điện thoại mỗi tối', 'Stay up late playing phone games'), feedback: q('Thức khuya làm não không được nghỉ, hôm sau con dễ mệt và khó tập trung học bài.', 'Staying up late tires your brain, so it is hard to focus the next day.') },
              { text: q('Chạy xe đạp thật nhanh không đội mũ', 'Ride fast without a helmet'), feedback: q('Ngã xe rất dễ va đầu làm tổn thương não. Con luôn đội mũ bảo hiểm khi đi xe.', 'A fall can hurt your head and brain. Always wear a helmet when riding.') }
            ],
            explain: q('Ngủ đủ, vui chơi điều độ và đội mũ bảo hiểm giúp bảo vệ não và cơ quan thần kinh.', 'Enough sleep, balanced play and wearing a helmet protect your brain and nervous system.') } },
          { type: 'callout', kind: 'model', text: q('Hình vẽ làm gọn cho dễ nhìn. Dây thần kinh thật rất nhiều và mảnh, toả khắp cơ thể.',
            'The pictures are simple. Real nerves are many and very thin, and they reach every part of the body.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        links: [{ lesson: 's3-circulation', note: q('Bài Cơ quan tuần hoàn: tim bơm máu nuôi cả cơ thể, kể cả não. Bài này con học não điều khiển cơ thể.', 'Circulation lesson: the heart pumps blood to the whole body, brain included. This lesson: the brain controls the body.') }],
        figure: { svg: mapPic,
          alt: q('Sơ đồ cả bài. Giữa trên là chữ cơ quan thần kinh. Bốn ô: não trong hộp sọ điều khiển; tuỷ sống dọc lưng nối tin; dây thần kinh toả ra tay chân; mũ bảo hiểm và giấc ngủ bảo vệ não.',
            'Map of the lesson. At the top: the nervous system. Four boxes: the brain in the skull controls; the spinal cord down the back links; nerves branch out to the arms and legs; a helmet and sleep protect the brain.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picParts, alt: q('Cơ thể đánh số: não, tuỷ sống, dây thần kinh.', 'Numbered body: brain, spinal cord, nerves.'),
            text: q('Cơ quan thần kinh có ba bộ phận.', 'The nervous system has three main parts.') },
          { svg: picHub, alt: q('Bộ não ở giữa, nối tới mắt, tai, bàn tay, bàn chân.', 'The brain in the middle, linked to an eye, an ear, a hand and a foot.'),
            text: q('Não điều khiển mọi hoạt động cơ thể.', 'The brain controls all body activities.') },
          { svg: picInOut, alt: q('Cánh tay có dây thần kinh. Mũi tên cam đi về: tin. Mũi tên xanh đi ra: lệnh.', 'An arm with a nerve. Orange arrow in: message. Blue arrow out: order.'),
            text: q('Dây thần kinh đưa tin và đưa lệnh.', 'Nerves carry messages and orders.') },
          { svg: picCare, alt: q('Đồng hồ chỉ 9 giờ tối và một bạn đội mũ bảo hiểm.', 'A clock at 9 o’clock in the evening and a child in a helmet.'),
            text: q('Ngủ đủ và đội mũ bảo vệ não.', 'Sleep well and wear helmets for safety.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-parts', type: 'mcq', kind: 'explain',
            prompt: q('Ba bộ phận chính của cơ quan thần kinh là gì?', 'What are the three main parts of the nervous system?'),
            figure: { svg: picNums, alt: q('Cơ thể đánh số 1, 2, 3 ở đầu, lưng và tay chân.', 'A body numbered 1, 2, 3 at the head, the back and the arms and legs.') },
            options: [
              { text: q('Não, tuỷ sống và dây thần kinh', 'Brain, spinal cord and nerves'), correct: true, feedback: q('Não ở trong hộp sọ, tuỷ sống ở trong cột sống, dây thần kinh toả khắp cơ thể.', 'Right. The brain is in the skull, the spinal cord in the backbone, and the nerves go all over the body.') },
              { text: q('Tim, phổi và mạch máu', 'Heart, lungs and blood vessels'), feedback: q('Tim và mạch máu thuộc cơ quan tuần hoàn. Cơ quan thần kinh gồm não, tuỷ sống và dây thần kinh.', 'The heart and vessels belong to circulation. The nervous system has the brain, spinal cord and nerves.') },
              { text: q('Miệng, dạ dày và ruột non', 'Mouth, stomach and small intestine'), feedback: q('Dạ dày và ruột thuộc cơ quan tiêu hoá. Cơ quan thần kinh gồm não, tuỷ sống và dây thần kinh.', 'Those belong to digestion. The nervous system has the brain, spinal cord and nerves.') }
            ],
            explain: q('Cơ quan thần kinh gồm não nằm trong hộp sọ, tuỷ sống trong cột sống và các dây thần kinh.', 'The nervous system is the brain, the spinal cord and the nerves.') },

          { id: 'p-kick', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Nam nói khi đá cầu, tay chân tự cử động, không cần não. Bạn nói đúng hay sai?', 'Nam says that when he plays shuttlecock, his arms and legs move by themselves without the brain. Right or wrong?'),
            figure: { svg: picShuttle, alt: q('Bạn Nam đang tâng cầu bằng chân trên sân trường.', 'Nam kicks a shuttlecock up with his foot in the schoolyard.') },
            options: [
              { text: q('Sai, vì não điều khiển mọi hoạt động', 'Wrong, the brain controls all actions'), correct: true, feedback: q('Nhờ não mà mắt nhìn theo cầu và chân đá trúng.', 'Right. Thanks to the brain, your eyes follow the shuttlecock and your foot hits it.') },
              { text: q('Sai, vì tim điều khiển cả tay lẫn chân', 'Wrong, the heart moves the arms and legs'), feedback: q('Tim bơm máu, còn não mới ra lệnh cho chân qua dây thần kinh.', 'The heart pumps blood; the brain sends orders to the legs through the nerves.') },
              { text: q('Đúng, đá cầu chỉ cần chân khoẻ', 'Right, you only need strong legs'), feedback: q('Chân khoẻ thôi chưa đủ. Chân phải nhận lệnh từ não qua dây thần kinh mới đá trúng cầu.', 'Strong legs are not enough. Your legs need orders from the brain, through the nerves, to hit the shuttlecock.') }
            ],
            explain: q('Não điều khiển mọi hoạt động từ suy nghĩ, học bài đến chạy nhảy và đá cầu.', 'The brain controls everything from thinking and studying to running and sports.') },

          { id: 'p-hot', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu ngón tay vô tình chạm vào ấm nước nóng, cơ quan thần kinh làm gì?', 'If your finger accidentally touches a hot kettle, what does your nervous system do?'),
            figure: { svg: picKettle, alt: q('Bàn tay bạn nhỏ vừa chạm nhẹ vào thành ấm nước đang bốc hơi nóng.', 'A child’s hand has just touched the side of a steaming hot kettle.') },
            options: [
              { text: q('Truyền tin nhanh và lệnh tay rụt lại', 'Sends fast signals to pull back'), correct: true, feedback: q('Tin nóng đi rất nhanh, lệnh rụt tay ra ngay nên da không bị bỏng nặng.', 'Right. The hot message travels very fast and the order to pull back comes at once.') },
              { text: q('Tay tự rụt, thần kinh không biết gì', 'Hand pulls back without nerves'), feedback: q('Da thấy nóng, dây thần kinh báo tin rất nhanh nên tay rụt lại.', 'The skin feels the heat, and the nerves send the message very fast, so the hand pulls back.') },
              { text: q('Đợi một lúc lâu rồi mới báo tin', 'Waits a long time before reacting'), feedback: q('Tin nóng truyền đi trong chớp mắt để bảo vệ da tay con khỏi bị bỏng.', 'Heat signals travel in a flash to protect your skin from getting burned.') }
            ],
            explain: q('Nhờ dây thần kinh và tuỷ sống truyền tin cực nhanh, tay con rụt lại ngay khi chạm vật nóng.', 'Fast signals along the nerves and spinal cord make your hand pull back from heat.') },

          { id: 'p-skull', type: 'mcq', kind: 'connect',
            figure: { svg: bridge([['Tim: xương sườn che', 'Heart: ribs guard it'], ['?: xương sọ che', '?: the skull guards it'], ['Xương cứng giữ an toàn', 'Hard bone keeps them safe']]),
              alt: q('Sơ đồ nối bài: xương sườn che tim, xương sọ che một bộ phận có dấu hỏi.', 'Link diagram: the ribs guard the heart; the skull guards a part shown with a question mark.') },
            prompt: q('Bài Cơ quan tuần hoàn: tim có xương sườn che chở. Bộ phận nào nằm gọn trong hộp sọ và điều khiển mọi suy nghĩ của con?', 'In the circulation lesson, the ribs guard the heart. Which part sits inside your skull and controls your thoughts?'),
            options: [
              { text: q('Bộ não', 'The brain'), correct: true, feedback: q('Não nằm trong hộp sọ, có xương sọ cứng che chở.', 'Right. The brain sits inside the skull, guarded by hard bone.') },
              { text: q('Tuỷ sống', 'The spinal cord'), feedback: q('Tuỷ sống nằm trong cột sống ở lưng. Bộ não mới nằm trong hộp sọ trên đầu.', 'The spinal cord is inside your backbone. The brain sits inside the skull.') },
              { text: q('Dây thần kinh', 'The nerves'), feedback: q('Dây thần kinh dẫn truyền tin khắp cơ thể. Bộ não trong hộp sọ mới điều khiển suy nghĩ.', 'Nerves carry messages around the body. The brain inside the skull guides your thoughts.') }
            ],
            explain: q('Não nằm trong hộp sọ, có xương sọ cứng che chở và điều khiển mọi suy nghĩ, cử động.', 'The brain sits safely inside the skull and controls thoughts and actions.') },

          { id: 'p-late', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Bình thức đến 12 giờ đêm chơi điện thoại và nói chẳng hại gì. Đúng không?', 'Binh stays up until midnight playing phone games and says it does no harm. Is he right?'),
            figure: { svg: picMidnight, alt: q('Đồng hồ chỉ 12 giờ đêm, bạn Bình vẫn ngồi nhìn màn hình điện thoại sáng.', 'The clock shows midnight and Binh is still looking at a bright phone screen.') },
            options: [
              { text: q('Sai, thức khuya làm thần kinh mệt mỏi', 'Wrong, late nights tire the nerves'), correct: true, feedback: q('Ngủ sớm, đủ giấc giúp não nghỉ ngơi, hôm sau con học tỉnh táo.', 'Right. Going to bed early lets the brain rest, so you stay sharp the next day.') },
              { text: q('Đúng, trẻ em ngủ ít vẫn khoẻ', 'Right, kids stay healthy with little sleep'), feedback: q('Cơ quan thần kinh cần ngủ đủ để phục hồi. Thức khuya làm con mệt mỏi và khó nhớ bài.', 'Your nervous system needs sleep to recover. Staying up late makes you tired and unfocused.') },
              { text: q('Sai, thức khuya chỉ làm hại đôi mắt thôi', 'Wrong, late nights only hurt the eyes'), feedback: q('Không chỉ mắt: não không được nghỉ nên hôm sau con mệt, khó nhớ bài.', 'Not just the eyes: your brain gets no rest, so the next day you feel tired and forget lessons.') }
            ],
            explain: q('Ngủ sớm và đủ giấc giúp não bộ nghỉ ngơi để ngày hôm sau học tập thật tỉnh táo.', 'Going to bed early lets your brain rest so you stay sharp the next day.') },

          { id: 'p-break', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu con học bài lâu mà thấy mỏi mắt và đau đầu, con nên làm gì?', 'If you study for a long time and your eyes are tired and your head hurts, what should you do?'),
            figure: { svg: picDesk, alt: q('Bạn nhỏ đứng bên bàn học, xoa nhẹ mắt, cạnh cửa sổ nhìn ra cây xanh.', 'A child at a desk gently rubs one eye, next to a window with a green tree outside.') },
            options: [
              { text: q('Nghỉ giải lao vài phút, nhìn ra xa', 'Take a short break and look far away'), correct: true, feedback: q('Nghỉ ngắn, nhìn cây xanh giúp mắt và não tỉnh táo lại.', 'Right. A short break and a look at the trees refresh your eyes and brain.') },
              { text: q('Cố ngồi học liền thêm hai tiếng nữa', 'Keep studying two more hours straight'), feedback: q('Não làm việc quá lâu không nghỉ sẽ mệt. Nghỉ ngắn giúp đầu óc tỉnh táo lại.', 'Working nonstop tires the brain. A short break helps you think clearly again.') },
              { text: q('Mở điện thoại chơi trò chơi ngay', 'Play phone games right away'), feedback: q('Nhìn màn hình càng làm mắt và não mệt thêm. Con nên đứng dậy vươn vai và nhìn cây xanh.', 'Screens tire your eyes and brain even more. Stretch and look at the trees instead.') }
            ],
            explain: q('Xen kẽ học tập với nghỉ ngơi ngắn giúp bảo vệ mắt và giữ cho cơ quan thần kinh khoẻ mạnh.', 'Mixing study with short breaks protects your eyes and keeps your nervous system healthy.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Một ngày của con có lúc đi học bằng xe máy, đi bộ ven đường và buổi tối ở nhà.', 'A day in your life: riding to school, walking by the road and the evening at home.'),
        questions: [
          { id: 'a-helmet', type: 'mcq', kind: 'real-world',
            prompt: q('Sáng nay bố chở con đi học bằng xe máy. Trước khi xe chạy, con cần làm gì đầu tiên?', 'This morning Dad takes you to school by motorbike. What should you do first, before the bike moves?'),
            figure: { svg: picMoto, alt: q('Hai bố con đứng cạnh xe máy, mỗi người cầm một mũ bảo hiểm.', 'A father and child stand by a motorbike, each holding a helmet.') },
            options: [
              { text: q('Đội mũ bảo hiểm và cài quai chắc', 'Put on a helmet and fasten it'), correct: true, feedback: q('Mũ đội vừa, cài quai chắc mới bảo vệ được hộp sọ và não.', 'Right. A helmet that fits and is fastened protects your skull and brain.') },
              { text: q('Đội mũ hờ lên đầu, không cài quai', 'Wear it loosely without fastening'), feedback: q('Không cài quai thì mũ dễ văng ra khi xe phanh gấp, không bảo vệ được não con.', 'An unfastened helmet can fall off in a sudden stop and fail to protect your brain.') },
              { text: q('Đội chiếc mũ rộng của bố cho nhanh', 'Wear Dad’s big loose helmet'), feedback: q('Mũ quá rộng dễ xoay, tuột khi ngã. Con cần mũ vừa đầu.', 'A helmet that is too big twists and slips off in a fall. You need one that fits your head.') }
            ],
            explain: q('Đội mũ bảo hiểm đạt chuẩn và cài quai đúng cách giúp bảo vệ hộp sọ và não.', 'Wearing a proper helmet, fastened the right way, protects your skull and brain on every ride.') },

          { id: 'a-horn', type: 'mcq', kind: 'real-world',
            prompt: q('Khi nghe tiếng còi xe vang lên phía sau lúc đi bộ ven đường, con phản ứng thế nào?', 'You are walking by the road and hear a horn behind you. What do you do?'),
            figure: { svg: picRoad, alt: q('Bạn nhỏ đi trên vỉa hè, phía sau trên đường có chiếc xe máy đang bấm còi đi tới.', 'A child walks on the pavement; behind, a motorbike on the road is coming and sounding its horn.') },
            options: [
              { text: q('Đi sát vào vỉa hè, quan sát kĩ', 'Stay on the pavement and watch'), correct: true, feedback: q('Tai báo tin về não, não ra lệnh cho chân đưa con vào chỗ an toàn.', 'Right. Your ears tell your brain, and your brain moves your legs to a safe place.') },
              { text: q('Đứng yên giữa đường quay lại nhìn', 'Stop in the middle to look'), feedback: q('Tai nghe còi báo tin về não để con tránh vào nơi an toàn, không đứng giữa đường.', 'Your ears alert your brain so you move to safety instead of stopping on the road.') },
              { text: q('Chạy băng ngang qua đường thật nhanh', 'Run straight across the road'), feedback: q('Chạy băng ngang rất dễ va vào xe khác. Con đi sát lề hoặc lên vỉa hè an toàn hơn.', 'Running across is dangerous. Staying on the pavement is much safer.') }
            ],
            explain: q('Tai nghe tiếng còi báo tin về não giúp con kịp thời đi vào chỗ an toàn.', 'Your ears send the warning to your brain so you can step to safety.') },

          { id: 'a-evening', type: 'mcq', kind: 'real-world',
            prompt: q('Buổi tối trước ngày đi học, lịch sinh hoạt nào tốt nhất cho cơ quan thần kinh của con?', 'On the evening before a school day, which routine is best for your nervous system?'),
            options: [
              { text: q('Học xong sớm, đọc truyện rồi đi ngủ', 'Finish early, read, then sleep early'), correct: true, feedback: q('Sinh hoạt điều độ, ngủ sớm giúp não nghỉ ngơi đủ.', 'Right. A steady routine and an early bedtime give your brain enough rest.') },
              { text: q('Ngồi xem ti vi đến tận 11 giờ đêm', 'Stay up watching TV until 11 p.m.'), feedback: q('Ngủ quá muộn khiến não thiếu thời gian nghỉ ngơi. Trẻ lớp 3 nên đi ngủ sớm.', 'Sleeping too late leaves your brain tired. Third graders should go to bed early.') },
              { text: q('Vừa ăn cơm tối vừa chơi điện tử', 'Play video games during dinner time'), feedback: q('Vừa ăn vừa nhìn màn hình làm não căng thẳng và ăn không ngon miệng.', 'Watching screens while eating stresses your brain and spoils your meal.') }
            ],
            explain: q('Sinh hoạt điều độ và ngủ đủ giấc mỗi đêm giúp cơ quan thần kinh luôn khoẻ mạnh.', 'A steady routine and enough sleep each night keep your nervous system healthy.') }
        ],
        mission: q('**Thử ở nhà:**\n1. Con nhắm mắt, nhờ bố mẹ chạm nhẹ vào tay. Con có biết bố mẹ chạm chỗ nào không? Da báo tin về não đấy.\n2. Tối nay, con cùng bố mẹ hẹn giờ đi ngủ trước 9 giờ 30.\n3. Con kiểm tra mũ bảo hiểm xem có vừa đầu và cài quai chắc chưa.',
          '**Try at home:**\n1. Close your eyes and ask a parent to touch your arm gently. Can you tell where? Your skin told your brain.\n2. Tonight, set a bedtime before 9:30 with your parents.\n3. Check your helmet: it fits your head and the strap is done up.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'parts', front: q('Cơ quan thần kinh gồm những bộ phận nào?', 'What are the parts of the nervous system?'),
            back: q('Gồm não, tuỷ sống và các dây thần kinh.', 'The brain, the spinal cord and the nerves.') },
          { id: 'control', front: q('Bộ phận nào điều khiển mọi hoạt động cơ thể?', 'Which part controls all body activities?'),
            back: q('Bộ não.', 'The brain.') },
          { id: 'nerve-job', front: q('Dây thần kinh có nhiệm vụ gì?', 'What is the job of the nerves?'),
            back: q('Đưa tin về não, tuỷ sống và đưa lệnh ra tay chân.', 'Carrying messages in to the brain and spinal cord, and orders out to the arms and legs.') },
          { id: 'hot', front: q('Vì sao tay rụt nhanh khi chạm vật nóng?', 'Why does a hand pull back fast from something hot?'),
            back: q('Nhờ cơ quan thần kinh truyền tin và ra lệnh rất nhanh.', 'Because the nervous system sends messages and orders very fast.') },
          { id: 'helmet', front: q('Đội mũ bảo hiểm khi đi xe giúp bảo vệ gì?', 'What does a helmet protect when you ride?'),
            back: q('Bảo vệ hộp sọ và bộ não.', 'It protects the skull and the brain.') },
          { id: 'habits', front: q('Nêu hai thói quen tốt cho cơ quan thần kinh.', 'Name two good habits for your nervous system.'),
            back: q('Ngủ đủ giấc và học tập, vui chơi hợp lí.', 'Getting enough sleep, and balancing study with play.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-nervous", {
 "figures": {
  "a-evening": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"44\" y=\"34\" width=\"134\" height=\"126\" rx=\"10\" fill=\"#1e293b\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M96,64 A20,20 0 1,0 122,92 A15,15 0 1,1 96,64 Z\" fill=\"#fde047\"/><g transform=\"translate(246,108) scale(1.25)\"><path d=\"M-26,6 C-34,-12 -18,-28 0,-24 C18,-28 34,-12 26,6 C30,18 14,26 0,20 C-14,26 -30,18 -26,6 Z\" fill=\"#fbcfe8\" stroke=\"#db2777\" stroke-width=\"2.5\"/><path d=\"M0,-22 L0,18 M-16,-10 Q-8,-2 -14,8 M16,-10 Q8,-2 14,8\" fill=\"none\" stroke=\"#db2777\" stroke-width=\"2\" stroke-linecap=\"round\"/></g><circle cx=\"342\" cy=\"64\" r=\"24\" fill=\"#ea580c\"/><text x=\"342\" y=\"73\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Lịch buổi tối trước ngày đi học có trăng sao bên cửa sổ.",
    "en": "Evening scene before school with moon and stars outside the window and a question mark for best brain habit."
   }
  }
 },
 "optionPics": {
  "a-evening": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"68\" width=\"152\" height=\"20\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"28\" y=\"54\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><circle cx=\"70\" cy=\"38\" r=\"13\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"56\" y=\"52\" width=\"28\" height=\"20\" rx=\"6\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"92\" y=\"40\" width=\"38\" height=\"26\" rx=\"3\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"111\" y1=\"40\" x2=\"111\" y2=\"66\" stroke=\"#475569\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Đọc sách, ngủ sớm</text><text class=\"en\" x=\"100\" y=\"132\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Read, sleep early</text></g></svg>",
    "alt": {
     "vi": "Bạn nhỏ đọc truyện nhẹ rồi đi ngủ đúng 9 giờ tối.",
     "en": "A child reading gently then going to bed at 9 PM."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"114\" y=\"8\" width=\"72\" height=\"26\" rx=\"6\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"150\" y=\"27\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">23:00</text><circle cx=\"52\" cy=\"40\" r=\"13\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><ellipse cx=\"47\" cy=\"42\" rx=\"3.5\" ry=\"2\" fill=\"#94a3b8\"/><ellipse cx=\"57\" cy=\"42\" rx=\"3.5\" ry=\"2\" fill=\"#94a3b8\"/><circle cx=\"47\" cy=\"39\" r=\"1.6\" fill=\"#1e293b\"/><circle cx=\"57\" cy=\"39\" r=\"1.6\" fill=\"#1e293b\"/><line x1=\"48\" y1=\"48\" x2=\"56\" y2=\"48\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"38\" y=\"55\" width=\"28\" height=\"32\" rx=\"6\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"102\" y=\"40\" width=\"80\" height=\"44\" rx=\"6\" fill=\"#334155\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"108\" y=\"46\" width=\"68\" height=\"32\" rx=\"3\" fill=\"#bfdbfe\"/><rect x=\"134\" y=\"84\" width=\"16\" height=\"7\" fill=\"#475569\"/><line x1=\"124\" y1=\"91\" x2=\"160\" y2=\"91\" stroke=\"#475569\" stroke-width=\"3\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Xem ti vi 23:00</text><text class=\"en\" x=\"100\" y=\"132\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Watch TV 23:00</text></g></svg>",
    "alt": {
     "vi": "Đồng hồ chỉ 11 giờ đêm, bạn nhỏ mắt thâm xem ti vi.",
     "en": "Clock at 11 PM with a tired child watching TV."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"56\" cy=\"34\" r=\"13\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><circle cx=\"62\" cy=\"33\" r=\"2\" fill=\"#1e293b\"/><rect x=\"42\" y=\"49\" width=\"28\" height=\"34\" rx=\"6\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><path d=\"M68,72 A16,14 0 0,0 100,72 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M71,72 Q84,62 97,72 Z\" fill=\"#fef9c3\"/><line x1=\"88\" y1=\"56\" x2=\"104\" y2=\"68\" stroke=\"#92400e\" stroke-width=\"2.2\"/><line x1=\"92\" y1=\"52\" x2=\"106\" y2=\"64\" stroke=\"#92400e\" stroke-width=\"2.2\"/><rect x=\"116\" y=\"28\" width=\"66\" height=\"44\" rx=\"6\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"2.2\"/><rect x=\"142\" y=\"72\" width=\"14\" height=\"10\" fill=\"#475569\"/><line x1=\"72\" y1=\"34\" x2=\"112\" y2=\"44\" stroke=\"#ea580c\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Vừa ăn vừa chơi</text><text class=\"en\" x=\"100\" y=\"132\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Eat and game</text></g></svg>",
    "alt": {
     "vi": "Bạn nhỏ vừa cầm bát cơm vừa dán mắt chơi điện tử.",
     "en": "A child holding a rice bowl while glued to a video game."
    }
   }
  ]
 },
 "cards": {
  "parts": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"132\" cy=\"52\" r=\"24\" fill=\"#fbcfe8\" stroke=\"#db2777\" stroke-width=\"2.5\"/><line x1=\"132\" y1=\"76\" x2=\"132\" y2=\"164\" stroke=\"#94a3b8\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M132,100 L82,134 M132,100 L182,134 M132,158 L94,198 M132,158 L170,198\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Não</text><text class=\"en\" x=\"294\" y=\"69\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Brain</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"110\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tuỷ sống</text><text class=\"en\" x=\"294\" y=\"131\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Spinal cord</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Dây thần kinh</text><text class=\"en\" x=\"294\" y=\"195\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Nerves</text></g></svg>",
   "alt": {
    "vi": "Hình bóng cơ thể người đơn giản với ba nhãn Não, Tuỷ sống và Dây thần kinh.",
    "en": "Simple human body silhouette with three labels: Brain, Spinal cord, and Nerves."
   }
  },
  "control": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"200\" cy=\"110\" rx=\"44\" ry=\"30\" fill=\"#fbcfe8\" stroke=\"#db2777\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"117\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9d174d\">Não</text><text class=\"en en-swap\" x=\"200\" y=\"117\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9d174d\">Brain</text></g><line x1=\"162\" y1=\"92\" x2=\"108\" y2=\"58\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"102,54 111,55 107,62\" fill=\"#334155\"/><ellipse cx=\"72\" cy=\"48\" rx=\"20\" ry=\"12\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"72\" cy=\"48\" r=\"6\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"72\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Mắt</text><text class=\"en\" x=\"72\" y=\"101\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Eye</text></g><line x1=\"238\" y1=\"92\" x2=\"292\" y2=\"58\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"298,54 293,62 289,55\" fill=\"#334155\"/><path d=\"M324,34 C342,34 342,64 326,64 C320,64 320,52 326,52\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"3.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"82\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tai</text><text class=\"en\" x=\"328\" y=\"105\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Ear</text></g><line x1=\"162\" y1=\"128\" x2=\"108\" y2=\"160\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"102,164 107,156 111,163\" fill=\"#334155\"/><rect x=\"56\" y=\"156\" width=\"24\" height=\"22\" rx=\"6\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.8\"/><line x1=\"60\" y1=\"156\" x2=\"60\" y2=\"142\" stroke=\"#b45309\" stroke-width=\"3\"/><line x1=\"68\" y1=\"156\" x2=\"68\" y2=\"140\" stroke=\"#b45309\" stroke-width=\"3\"/><line x1=\"76\" y1=\"156\" x2=\"76\" y2=\"143\" stroke=\"#b45309\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"200\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tay</text><text class=\"en\" x=\"68\" y=\"223\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Hand</text></g><line x1=\"238\" y1=\"128\" x2=\"292\" y2=\"160\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"298,164 289,163 293,156\" fill=\"#334155\"/><path d=\"M312,150 L328,150 L328,172 L348,176 L348,184 L312,184 Z\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"330\" y=\"204\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chân</text><text class=\"en\" x=\"330\" y=\"227\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Foot</text></g></svg>",
   "alt": {
    "vi": "Bộ não như trung tâm điều khiển phát tia tín hiệu tới mắt, tai, tay, chân.",
    "en": "Brain as control centre sending signals to eyes, ears, hands, and feet."
   }
  },
  "nerve-job": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(86,98) scale(1.1)\"><path d=\"M-26,6 C-34,-12 -18,-28 0,-24 C18,-28 34,-12 26,6 C30,18 14,26 0,20 C-14,26 -30,18 -26,6 Z\" fill=\"#fbcfe8\" stroke=\"#db2777\" stroke-width=\"2.5\"/><path d=\"M0,-22 L0,18 M-16,-10 Q-8,-2 -14,8 M16,-10 Q8,-2 14,8\" fill=\"none\" stroke=\"#db2777\" stroke-width=\"2\" stroke-linecap=\"round\"/></g><line x1=\"284\" y1=\"72\" x2=\"142\" y2=\"72\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"134,72 142,68.4 142,75.6\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"212\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tin về não</text><text class=\"en\" x=\"212\" y=\"63\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Signals to brain</text></g><line x1=\"134\" y1=\"124\" x2=\"276\" y2=\"124\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"284,124 276,127.6 276,120.4\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"212\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lệnh ra tay chân</text><text class=\"en\" x=\"212\" y=\"187\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Commands out</text></g><circle cx=\"334\" cy=\"94\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"327.6\" cy=\"92\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"340.4\" cy=\"92\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M329,99 Q334,104 339,99\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M316,128 Q334,112 352,128 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/></svg>",
   "alt": {
    "vi": "Mũi tên hai chiều: mũi tên xanh Tin về não và mũi tên cam Lệnh ra tay chân.",
    "en": "Two-way arrows: blue arrow Signals to brain and orange arrow Commands to body."
   }
  },
  "hot": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"46\" y=\"92\" width=\"66\" height=\"68\" rx=\"8\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><path d=\"M112,106 Q130,106 130,124 Q130,142 112,142\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"3\"/><path d=\"M67,86 Q61,74 67,62 Q73,50 67,40\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M79,86 Q73,74 79,62 Q85,50 79,40\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M91,86 Q85,74 91,62 Q97,50 91,40\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"234\" y=\"106\" width=\"38\" height=\"32\" rx=\"8\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"234\" y1=\"112\" x2=\"212\" y2=\"112\" stroke=\"#b45309\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"234\" y1=\"122\" x2=\"210\" y2=\"122\" stroke=\"#b45309\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"234\" y1=\"132\" x2=\"214\" y2=\"132\" stroke=\"#b45309\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"164\" y1=\"122\" x2=\"202\" y2=\"122\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"208,122 199,127 199,117\" fill=\"#dc2626\"/><line x1=\"280\" y1=\"122\" x2=\"340\" y2=\"122\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"348,122 338,127 338,117\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Chạm cốc nóng → rụt tay ra xa</text><text class=\"en\" x=\"200\" y=\"210\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Touch hot cup → pull hand away</text></g></svg>",
   "alt": {
    "vi": "Ngón tay chạm gần cốc nước nóng rụt phắt lại kèm tia tín hiệu nhanh, ghi Phản xạ bảo vệ.",
    "en": "Finger pulling back swiftly from a hot cup with fast nerve signal labelled Protective reflex."
   }
  },
  "helmet": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"94\" r=\"32\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.2\"/><circle cx=\"189\" cy=\"92\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"211\" cy=\"92\" r=\"3\" fill=\"#1e293b\"/><path d=\"M192,104 Q200,111 208,104\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M162,84 A38,38 0 0,1 238,84 Z\" fill=\"#2563eb\" stroke=\"#1e3a8a\" stroke-width=\"2.8\"/><path d=\"M160,84 L242,84\" stroke=\"#1e3a8a\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M170,86 L184,126 L216,126 L230,86\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4.5\" stroke-linejoin=\"round\"/><rect x=\"192\" y=\"120\" width=\"16\" height=\"12\" rx=\"3\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"244\" y1=\"126\" x2=\"214\" y2=\"126\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><polygon points=\"210,126 218,122 218,130\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"125\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Cài quai chặt</text><text class=\"en\" x=\"316\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Buckle the strap</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đội mũ bảo hiểm bảo vệ não</text><text class=\"en\" x=\"200\" y=\"200\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Wear a helmet to protect the brain</text></g></svg>",
   "alt": {
    "vi": "Bạn nhỏ đội mũ bảo hiểm cài quai chắc chắn ghi Bảo vệ hộp sọ và não.",
    "en": "Child wearing a strapped safety helmet labelled Protects skull and brain."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-nerve-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp mỗi việc làm hằng ngày vào đúng nhóm: bảo vệ hay gây hại cơ quan thần kinh.",
     "en": "Sort each daily habit into protects or harms your nervous system."
    },
    "explain": {
     "vi": "Ngủ đủ giấc, đội mũ bảo hiểm, học và nghỉ hợp lí giúp cơ quan thần kinh luôn khoẻ mạnh.",
     "en": "Enough sleep, wearing a helmet, and balanced study and rest keep your nervous system healthy."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Bảo vệ thần kinh",
       "en": "Protects nerves"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Gây hại thần kinh",
       "en": "Harms nerves"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Đội mũ bảo hiểm",
       "en": "Wear a helmet"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M52,82 A48,48 0 0,1 148,82 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M70,82 Q100,124 130,82\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\"/></svg>",
      "alt": {
       "vi": "Chiếc mũ bảo hiểm cài quai an toàn.",
       "en": "A safety helmet with fastened chin strap."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Đội mũ bảo hiểm giúp bảo vệ hộp sọ và bộ não khi đi xe.",
       "en": "A helmet protects your skull and brain while riding."
      }
     },
     {
      "text": {
       "vi": "Ngủ đủ 9–10 giờ",
       "en": "Sleep 9 to 10 hours"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M148,24 A14,14 0 1,0 166,42 A10,10 0 1,1 148,24 Z\" fill=\"#f59e0b\"/><rect x=\"28\" y=\"72\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"56\" cy=\"68\" r=\"14\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Bạn nhỏ ngủ say giấc dưới ánh trăng sao.",
       "en": "A child sleeping soundly under moon and stars."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Ngủ đủ giấc giúp não bộ nghỉ ngơi và ghi nhớ bài học tốt hơn.",
       "en": "Enough sleep lets your brain rest and remember lessons well."
      }
     },
     {
      "text": {
       "vi": "Xem máy tới khuya",
       "en": "Late screen time"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"84\" height=\"62\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"152\" cy=\"66\" r=\"28\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M164,46L166,43M172,55L175,53M175,66L179,66M172,78L175,80M164,86L166,89M152,89L152,93M141,86L139,89M132,78L129,80M129,66L125,66M132,55L129,53M141,46L139,43M152,43L152,39\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"152\" y1=\"66\" x2=\"146\" y2=\"55\" stroke=\"#94a3b8\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"152\" y1=\"66\" x2=\"152\" y2=\"47\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"152\" cy=\"66\" r=\"4.5\" fill=\"#1e293b\"/></svg>",
      "alt": {
       "vi": "Màn hình sáng rực lúc 11 giờ đêm.",
       "en": "A glowing bright screen at 11 PM."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Thức khuya xem màn hình làm não mệt mỏi, hôm sau khó tập trung.",
       "en": "Late screen time tires your brain and makes focusing hard."
      }
     },
     {
      "text": {
       "vi": "Học liền không nghỉ",
       "en": "Study nonstop"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"16\" y1=\"108\" x2=\"184\" y2=\"108\" stroke=\"#78350f\" stroke-width=\"4\"/><rect x=\"122\" y=\"86\" width=\"52\" height=\"18\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"128\" y1=\"95\" x2=\"168\" y2=\"95\" stroke=\"#ffffff\" stroke-width=\"2\"/><rect x=\"124\" y=\"66\" width=\"48\" height=\"18\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"130\" y1=\"75\" x2=\"166\" y2=\"75\" stroke=\"#ffffff\" stroke-width=\"2\"/><rect x=\"126\" y=\"46\" width=\"44\" height=\"18\" rx=\"3\" fill=\"#fbcfe8\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"132\" y1=\"55\" x2=\"164\" y2=\"55\" stroke=\"#ffffff\" stroke-width=\"2\"/><ellipse cx=\"64\" cy=\"100\" rx=\"30\" ry=\"10\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><circle cx=\"68\" cy=\"84\" r=\"16\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M54,78 Q68,62 82,78\" fill=\"#1e293b\"/><path d=\"M62,86 L67,86 M72,86 L77,86\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Bạn nhỏ gục đầu mệt mỏi bên chồng sách cao.",
       "en": "An exhausted child resting head beside a tall stack of books."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Học quá sức không nghỉ giải lao khiến cơ quan thần kinh bị căng thẳng.",
       "en": "Studying nonstop without breaks stresses your nervous system."
      }
     }
    ]
   }
  },
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-reflex-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Khi tay chạm gần ấm nước nóng, xếp bốn bước đường truyền tin theo đúng thứ tự.",
     "en": "When your hand touches a hot kettle, order the four signal steps."
    },
    "explain": {
     "vi": "Cảm nhận nóng → dây thần kinh đưa tin → não, tuỷ sống ra lệnh → cơ tay rụt lại an toàn.",
     "en": "Feel heat -> nerves send signal -> spinal cord and brain order -> hand pulls back safely."
    },
    "items": [
     {
      "text": {
       "vi": "Da cảm nhận nóng",
       "en": "Skin feels heat"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M22,56 L78,56 L82,98 L18,98 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M78,70 L96,56 L94,66 L79,80 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M40,48 Q35,39 42,30 M50,46 Q45,37 52,28 M60,48 Q55,39 62,30\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M168,76 L130,76 C120,76 118,66 128,66 L142,66 L112,62 C106,61 106,54 114,55 L142,58 L114,50 C108,48 110,41 117,43 L144,50 L126,40 C121,37 124,31 130,34 L154,48 L168,56 Z\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chạm ấm nóng</text><text class=\"en en-swap\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Skin feels heat</text></g></svg>",
      "alt": {
       "vi": "Đầu ngón tay chạm gần thành ấm nóng.",
       "en": "Fingertip touching near a hot kettle."
      }
     },
     {
      "text": {
       "vi": "Thần kinh đưa tin",
       "en": "Nerves send signal"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"92\" y=\"50\" width=\"76\" height=\"24\" rx=\"10\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"154\" y1=\"62\" x2=\"36\" y2=\"62\" stroke=\"#64748b\" stroke-width=\"4\" stroke-dasharray=\"6,4\"/><polygon points=\"26,62 38,55 38,69\" fill=\"#64748b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tín hiệu truyền đi</text><text class=\"en en-swap\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Signal travels</text></g></svg>",
      "alt": {
       "vi": "Mũi tên tín hiệu chạy dọc cánh tay về trung ương.",
       "en": "Signal arrow racing along the arm toward the nervous center."
      }
     },
     {
      "text": {
       "vi": "Trung ương ra lệnh",
       "en": "Center gives order"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M74,44 C66,26 84,14 100,18 C116,14 134,26 126,44 C130,54 116,62 100,56 C84,62 70,54 74,44 Z\" fill=\"#fbcfe8\" stroke=\"#db2777\" stroke-width=\"2\"/><rect x=\"93\" y=\"56\" width=\"14\" height=\"42\" rx=\"5\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"93\" y1=\"66\" x2=\"107\" y2=\"66\" stroke=\"#b45309\" stroke-width=\"1.5\"/><line x1=\"93\" y1=\"76\" x2=\"107\" y2=\"76\" stroke=\"#b45309\" stroke-width=\"1.5\"/><line x1=\"93\" y1=\"86\" x2=\"107\" y2=\"86\" stroke=\"#b45309\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Não và tuỷ sống</text><text class=\"en en-swap\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Brain, spinal cord</text></g></svg>",
      "alt": {
       "vi": "Tuỷ sống và não phát lệnh phản xạ thật nhanh.",
       "en": "Spinal cord and brain firing a quick reflex command."
      }
     },
     {
      "text": {
       "vi": "Tay rụt lại ngay",
       "en": "Hand pulls back"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M18,56 L64,56 L68,98 L14,98 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M31,48 Q26,40 33,32 M41,46 Q36,38 43,30 M51,48 Q46,40 53,32\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"78\" y1=\"70\" x2=\"112\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"4\"/><polygon points=\"122,70 110,63 110,77\" fill=\"#64748b\"/><path d=\"M180,80 L144,80 C136,80 135,71 144,71 L156,71 L132,66 C126,65 127,58 134,59 L156,63 L134,54 C129,52 131,45 137,47 L158,55 L144,44 C140,41 143,36 148,39 L168,52 L180,60 Z\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tay rụt ra xa</text><text class=\"en en-swap\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Hand pulls away</text></g></svg>",
      "alt": {
       "vi": "Bàn tay rụt nhanh ra khỏi ấm nóng.",
       "en": "Hand pulling swiftly away from the hot kettle."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Đầu tiên, da tay tiếp xúc và cảm nhận được sức nóng từ ấm.",
     "en": "First, the skin on your hand senses the heat."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Vì sao khi ngồi sau xe máy đi gần nhà, con vẫn phải đội mũ bảo hiểm cài quai đúng cách?",
   "en": "Why must you wear a fastened helmet on a motorbike even for a very short trip near home?"
  },
  "points": [
   {
    "vi": "Tai nạn bất ngờ có thể xảy ra ngay cả trên đoạn đường ngắn.",
    "en": "Unexpected accidents can happen even on very short trips."
   },
   {
    "vi": "Mũ bảo hiểm cài quai chắc giúp bảo vệ hộp sọ và bộ não.",
    "en": "A fastened helmet protects your skull and brain from injury."
   }
  ],
  "model": {
   "vi": "Tai nạn có thể xảy ra bất ngờ dù chỉ đi gần nhà. Đội mũ bảo hiểm cài quai giúp bảo vệ hộp sọ và bộ não.",
   "en": "Accidents can happen anytime, even near home. Wearing a fastened helmet protects my skull and brain from serious injury."
  },
  "explain": {
   "vi": "Bộ não điều khiển toàn bộ cơ thể nên cần được bảo vệ bằng mũ bảo hiểm mọi lúc khi đi xe.",
   "en": "Your brain controls your whole body, so it needs helmet protection on every ride."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"20\" y1=\"186\" x2=\"380\" y2=\"186\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-dasharray=\"14,8\"/><circle cx=\"116\" cy=\"160\" r=\"24\" fill=\"#334155\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"116\" cy=\"160\" r=\"10\" fill=\"#cbd5e1\"/><circle cx=\"262\" cy=\"160\" r=\"24\" fill=\"#334155\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"262\" cy=\"160\" r=\"10\" fill=\"#cbd5e1\"/><path d=\"M112,156 L142,118 L224,120 L250,156 Z\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2.5\"/><rect x=\"116\" y=\"108\" width=\"96\" height=\"12\" rx=\"5\" fill=\"#1e293b\"/><line x1=\"232\" y1=\"120\" x2=\"246\" y2=\"82\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"234\" y1=\"82\" x2=\"254\" y2=\"82\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"254\" cy=\"96\" rx=\"8\" ry=\"6\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"180\" y=\"72\" width=\"26\" height=\"38\" rx=\"8\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><line x1=\"204\" y1=\"84\" x2=\"238\" y2=\"84\" stroke=\"#3b82f6\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"193\" cy=\"50\" r=\"16\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M175,50 A18,18 0 0,1 211,50 Z\" fill=\"#16a34a\" stroke=\"#14532d\" stroke-width=\"2\"/><rect x=\"134\" y=\"82\" width=\"22\" height=\"28\" rx=\"6\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"145\" cy=\"64\" r=\"13\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"149\" cy=\"62\" r=\"2\" fill=\"#1e293b\"/><path d=\"M135,54 Q145,46 155,54\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"136\" y1=\"92\" x2=\"108\" y2=\"96\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M84,96 A14,14 0 0,1 112,96 Z\" fill=\"#0ea5e9\" stroke=\"#0369a1\" stroke-width=\"2\"/><circle cx=\"336\" cy=\"56\" r=\"24\" fill=\"#ea580c\"/><text x=\"336\" y=\"66\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Bạn nhỏ ngồi sau xe máy chuẩn bị đi quãng ngắn.",
    "en": "Child getting on a motorbike for a short ride holding a helmet in hand with a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-nervous", [
 {
  "q": "a-evening",
  "img": "child-evening-desk",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ ngồi bên bàn học gọn gàng có đèn bàn ấm áp và quyển vở gấp lại trong phòng ngủ buổi tối.",
   "en": "A cheerful Vietnamese child sitting at a tidy study desk with a warm lamp and closed notebook in the evening."
  }
 },
 {
  "at": "steps.why.blocks.5.c-protect.figure",
  "img": "child-helmet-bicycle",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ cười tươi đội mũ bảo hiểm xanh lá cài quai chắc chắn khi đạp xe đạp đỏ trong công viên.",
   "en": "A smiling Vietnamese child wearing a buckled green helmet while riding a red bicycle on a park path."
  }
 },
 {
  "at": "steps.practice.questions.p-kick.figure",
  "img": "boy-kicking-shuttlecock",
  "h": 225,
  "alt": {
   "vi": "Một bạn trai mặc áo đồng phục đang vui vẻ tâng quả cầu lông nhiều màu bằng chân trên sân trường nắng.",
   "en": "A joyful Vietnamese boy in a school shirt kicking a colourful feathered shuttlecock in a sunny schoolyard."
  }
 },
 {
  "at": "steps.practice.questions.p-hot.figure",
  "img": "hand-near-hot-kettle",
  "h": 225,
  "alt": {
   "vi": "Đầu ngón tay bạn nhỏ vừa chạm nhẹ vào thành chiếc ấm kim loại đang bốc hơi trắng trên bàn bếp.",
   "en": "A child fingertip lightly touching the side of a steaming metal kettle on a kitchen counter."
  }
 },
 {
  "at": "steps.practice.questions.p-break.figure",
  "img": "child-resting-eyes-window",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ đứng cạnh bàn học, đưa tay xoa nhẹ mắt và nhìn qua cửa sổ mở ra hàng cây xanh bên ngoài.",
   "en": "A Vietnamese child standing by a study desk, gently resting hands near the eyes while looking out at green trees."
  }
 },
 {
  "at": "steps.apply.questions.a-helmet.figure",
  "img": "father-child-helmets-motorbike",
  "h": 225,
  "alt": {
   "vi": "Hai bố con đứng cạnh chiếc xe máy trong sân nhà, mỗi người cầm sẵn một chiếc mũ bảo hiểm.",
   "en": "A Vietnamese father and child standing beside a parked motorbike in a yard, each holding a helmet."
  }
 },
 {
  "at": "steps.apply.questions.a-horn.figure",
  "img": "child-sidewalk-motorbike",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ đeo cặp đi bộ gọn gàng trên vỉa hè, phía sau trên lòng đường có xe máy đang tiến tới.",
   "en": "A Vietnamese child walking along a paved pavement while a motorbike approaches along the street behind."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
