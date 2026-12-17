/* m6-chance — Kết quả có thể, sự kiện và xác suất thực nghiệm
 * (Toán 6 tập hai, Chương IX Bài 42–43, Kết nối tri thức; trang 90–99).
 * Simulator uses KL.widgets['m6-chance/coin-lab'].model with seeded PRNG (no Math.random).
 * All data, figures and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', LINE = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* Bilingual text helper for 360px-wide viewBox (14 * 360 / 340 = 14.82 -> VI >= 16, EN >= 15). */
  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 18;
    var enSz = Math.max(15, Math.round(sz * 0.85));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.05)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. HOOK figure (distinct from all why figures). */
  function picHook() {
    var flips = ['S', 'S', 'N', 'S', 'S', 'N', 'S', 'S', 'N', 'S'];
    var s = T(180, 24, '10 lần tung đồng xu đầu tiên', 'First 10 coin tosses', { size: 18, weight: 800 });
    flips.forEach(function (f, i) {
      var col = i % 5, row = Math.floor(i / 5);
      var cx = 56 + col * 62, cy = 84 + row * 48;
      var bg = f === 'S' ? '#dbeafe' : '#ffedd5';
      var bd = f === 'S' ? BLUE : ORANGE;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="19" fill="' + bg + '" stroke="' + bd + '" stroke-width="2.5"/>';
      s += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + bd + '">' + f + '</text>';
    });
    s += T(180, 174, '7 Sấp / 10 lần → đồng xu có lệch?', '7 Heads / 10 → is the coin unfair?', { size: 17, fill: RED });
    return svgWrap(360, 214, s);
  }

  function picOutcomes() {
    var s = T(180, 24, 'Lấy 1 quả bóng không nhìn vào túi', 'Pick 1 ball without looking', { size: 17, weight: 800 });
    s += '<rect x="18" y="72" width="102" height="106" rx="22" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2.5"/>';
    s += '<circle cx="52" cy="112" r="15" fill="' + RED + '"/>';
    s += '<circle cx="90" cy="116" r="15" fill="' + BLUE + '"/>';
    s += '<circle cx="70" cy="148" r="15" fill="#eab308"/>';
    s += '<path d="M128,124 H156" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M149,117 L158,124 L149,131" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<rect x="166" y="68" width="180" height="114" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(256, 92, '3 kết quả có thể', '3 possible outcomes', { size: 16, fill: BLUE });
    s += T(256, 134, 'Đỏ · Xanh · Vàng', 'Red · Blue · Yellow', { size: 16 });
    return svgWrap(360, 204, s);
  }

  function picEvents() {
    var s = T(180, 24, 'Sự kiện: "Gieo được mặt chẵn"', 'Event: "Roll an even face"', { size: 17, weight: 800 });
    s += '<rect x="16" y="64" width="158" height="120" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(95, 88, 'Xảy ra', 'Occurs', { size: 17, fill: GREEN });
    [2, 4, 6].forEach(function (v, i) {
      var bx = 30 + i * 46;
      s += '<rect x="' + bx + '" y="122" width="38" height="38" rx="8" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2"/>';
      s += '<text x="' + (bx + 19) + '" y="148" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">' + v + '</text>';
    });
    s += '<rect x="186" y="64" width="158" height="120" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(265, 88, 'Không xảy ra', 'Does not occur', { size: 16, fill: RED });
    [1, 3, 5].forEach(function (v, i) {
      var bx = 200 + i * 46;
      s += '<rect x="' + bx + '" y="122" width="38" height="38" rx="8" fill="#ffffff" stroke="' + RED + '" stroke-width="2"/>';
      s += '<text x="' + (bx + 19) + '" y="148" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">' + v + '</text>';
    });
    return svgWrap(360, 204, s);
  }

  function picExpProb() {
    var s = T(180, 24, 'Xác suất thực nghiệm = k / n', 'Experimental P = k / n', { size: 18, weight: 800 });
    s += '<line x1="42" y1="112" x2="318" y2="112" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/>';
    [
      { x: 42, val: '0', vi: 'Không xảy ra', en: 'Never', col: RED },
      { x: 180, val: '0,5', vi: 'Một nửa', en: 'Half', col: BLUE },
      { x: 318, val: '1', vi: 'Chắc chắn', en: 'Certain', col: GREEN }
    ].forEach(function (m) {
      s += '<circle cx="' + m.x + '" cy="112" r="8" fill="' + m.col + '"/>';
      s += '<text x="' + m.x + '" y="94" text-anchor="middle" font-size="18" font-weight="800" fill="' + m.col + '">' + m.val + '</text>';
      s += T(m.x, 144, m.vi, m.en, { size: 16, fill: INK });
    });
    return svgWrap(360, 194, s);
  }

  function picStabilize() {
    var pts = [
      { x: 76, y: 84, n: 'n=10', p: '0,70' },
      { x: 180, y: 122, n: 'n=50', p: '0,54' },
      { x: 286, y: 132, n: 'n=200', p: '0,51' }
    ];
    var s = T(180, 24, 'Thử càng nhiều, tỉ số càng ổn định', 'More trials → steadier ratio', { size: 17, weight: 800 });
    s += '<line x1="44" y1="136" x2="336" y2="136" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="6 4"/>';
    s += '<text x="38" y="142" text-anchor="end" font-size="16" font-weight="800" fill="' + ORANGE + '">0,5</text>';
    s += '<path d="M76,84 L180,122 L286,132" fill="none" stroke="' + BLUE + '" stroke-width="3.5"/>';
    pts.forEach(function (pt) {
      s += '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="7" fill="' + BLUE + '"/>';
      s += '<text x="' + pt.x + '" y="' + (pt.y - 12) + '" text-anchor="middle" font-size="17" font-weight="800" fill="' + INK + '">' + pt.p + '</text>';
      s += '<text x="' + pt.x + '" y="176" text-anchor="middle" font-size="16" font-weight="700" fill="' + MUTED + '">' + pt.n + '</text>';
    });
    return svgWrap(360, 198, s);
  }

  function picSpinner() {
    var cx = 108, cy = 122, r = 68;
    var s = T(180, 24, 'Đĩa quay 4 phần màu', '4-colour spinner', { size: 18, weight: 800 });
    s += '<path d="M108,122 L108,54 A68,68 0 0,1 176,122 Z" fill="' + RED + '"/>';
    s += '<path d="M108,122 L176,122 A68,68 0 0,1 108,190 Z" fill="' + BLUE + '"/>';
    s += '<path d="M108,122 L108,190 A68,68 0 0,1 40,122 Z" fill="#eab308"/>';
    s += '<path d="M108,122 L40,122 A68,68 0 0,1 108,54 Z" fill="' + PURPLE + '"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<polygon points="108,42 100,56 116,56" fill="' + INK + '"/>';
    [
      { y: 80, col: RED, vi: 'Đỏ', en: 'Red' },
      { y: 116, col: BLUE, vi: 'Xanh', en: 'Blue' },
      { y: 152, col: '#eab308', vi: 'Vàng', en: 'Yellow' },
      { y: 188, col: PURPLE, vi: 'Tím', en: 'Purple' }
    ].forEach(function (it) {
      s += '<rect x="206" y="' + (it.y - 14) + '" width="18" height="18" rx="4" fill="' + it.col + '"/>';
      s += T(232, it.y, it.vi, it.en, { size: 16, anchor: 'start' });
    });
    return svgWrap(360, 224, s);
  }

  function picMarbleTable() {
    var rows = [
      { col: RED, vi: 'Bi đỏ', en: 'Red', n: 12 },
      { col: BLUE, vi: 'Bi xanh', en: 'Blue', n: 18 },
      { col: '#eab308', vi: 'Bi vàng', en: 'Yellow', n: 10 }
    ];
    var s = T(180, 24, 'Kết quả 40 lần lấy bi', 'Results of 40 marble draws', { size: 18, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 78 + i * 44;
      s += '<circle cx="38" cy="' + (y - 4) + '" r="11" fill="' + r.col + '"/>';
      s += T(60, y, r.vi, r.en, { size: 16, anchor: 'start' });
      var bw = r.n * 8;
      s += '<rect x="160" y="' + (y - 16) + '" width="' + bw + '" height="24" rx="5" fill="' + r.col + '"/>';
      s += '<text x="' + (168 + bw) + '" y="' + (y + 2) + '" text-anchor="start" font-size="17" font-weight="800" fill="' + INK + '">' + r.n + '</text>';
    });
    return svgWrap(360, 212, s);
  }

  function picConnectData() {
    var s = T(180, 24, 'Bảng 200 lần tung đồng xu', 'Table of 200 coin tosses', { size: 18, weight: 800 });
    s += '<rect x="20" y="64" width="320" height="104" rx="10" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/>';
    s += '<line x1="20" y1="116" x2="340" y2="116" stroke="' + LINE + '" stroke-width="1.5"/>';
    s += '<line x1="180" y1="64" x2="180" y2="168" stroke="' + LINE + '" stroke-width="1.5"/>';
    s += T(100, 88, 'Mặt Sấp', 'Heads', { size: 17, fill: BLUE });
    s += T(260, 88, 'Mặt Ngửa', 'Tails', { size: 17, fill: ORANGE });
    s += '<text x="100" y="150" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">98</text>';
    s += '<text x="260" y="150" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">102</text>';
    s += T(180, 196, 'Từ bảng thống kê → tính tỉ số k / n', 'From data table → compute k / n', { size: 16, fill: MUTED });
    return svgWrap(360, 232, s);
  }

  function picBulbs() {
    var s = T(180, 24, 'Kiểm tra 200 bóng đèn', 'Inspecting 200 bulbs', { size: 18, weight: 800 });
    s += '<rect x="24" y="68" width="148" height="104" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(98, 94, 'Đạt chuẩn', 'Pass', { size: 17, fill: GREEN });
    s += '<text x="98" y="148" text-anchor="middle" font-size="26" font-weight="800" fill="' + GREEN + '">194</text>';
    s += '<rect x="188" y="68" width="148" height="104" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(262, 94, 'Hỏng', 'Defective', { size: 17, fill: RED });
    s += '<text x="262" y="148" text-anchor="middle" font-size="26" font-weight="800" fill="' + RED + '">6</text>';
    return svgWrap(360, 192, s);
  }

  function picMap() {
    var rows = [
      { t: q('Kết quả', 'Outcomes'), n: q('mọi khả năng của phép thử', 'all possible results'), c: BLUE },
      { t: q('Sự kiện', 'Event'), n: q('xảy ra tuỳ kết quả nhận được', 'depends on the outcome'), c: GREEN },
      { t: q('Tỉ số k/n', 'Ratio k/n'), n: q('nằm từ 0 đến 1', 'always from 0 to 1'), c: ORANGE },
      { t: q('Ổn định', 'Stability'), n: q('thử nhiều → sát giá trị thật', 'more trials → steadier'), c: PURPLE }
    ];
    var s = T(180, 24, 'Sơ đồ xác suất thực nghiệm', 'Experimental probability map', { size: 18, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 60 + i * 56;
      s += '<rect x="14" y="' + y + '" width="332" height="48" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 20, r.t.vi, r.t.en, { size: 16, fill: r.c });
      s += T(234, y + 20, r.n.vi, r.n.en, { size: 16, fill: INK });
    });
    return svgWrap(360, 294, s);
  }

  KL.registerLesson({
    id: 'm6-chance',
    version: 1,
    minutes: 35,
    summary: q(
      'Tung đồng xu 10 lần ra 7 lần sấp có phải đồng xu bị lệch, hay thử càng nhiều tỉ số càng ổn định?',
      'If 10 coin flips give 7 tails, is the coin unfair — or does the ratio settle as you flip more?'
    ),

    terms: [
      { vi: 'kết quả có thể', en: 'possible outcomes', note: q('toàn bộ các kết quả có thể xảy ra của một trò chơi hay thí nghiệm', 'every result a game or experiment can possibly produce') },
      { vi: 'sự kiện', en: 'event', note: q('một phát biểu về kết quả phép thử; xảy ra hay không tuỳ kết quả thực tế', 'a statement about the outcome that either occurs or does not') },
      { vi: 'xác suất thực nghiệm', en: 'experimental probability', note: q('tỉ số k / n giữa số lần sự kiện xảy ra và tổng số lần thực hiện phép thử', 'ratio k / n of occurrences to total trials performed') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Xác suất thực nghiệm', en: 'Experimental probability' }, url: 'https://www.youtube.com/watch?v=Zs-BaHzZ63w' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Kết quả có thể và sự kiện', en: 'Possible outcomes and events' }, url: 'https://www.youtube.com/watch?v=emwqHKMjPEw' },
      { kind: 'video', lang: 'vi', source: 'Ngày Xưa', verified: '2026-12-17', title: { vi: 'Luyện tập Bài 42–43', en: 'Practice: Lessons 42–43' }, url: 'https://www.youtube.com/watch?v=uEKUcU1ajPA' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xác suất thực nghiệm (tiếng Anh)', 'Experimental probability explained (English)'), url: search('experimental probability coin toss grade 6') }
    ],

    steps: {
      hook: {
        scenario: q('Lan tung một đồng xu cân đối 10 lần liên tiếp và ghi lại thấy có 7 lần Sấp, 3 lần Ngửa.',
          'Lan tosses a fair coin 10 times in a row and records 7 Heads and 3 Tails.'),
        figure: { svg: picHook(), alt: q('Mười huy hiệu ghi 7 chữ S màu xanh và 3 chữ N màu cam, kèm câu hỏi đồng xu có lệch không.', 'Ten badges showing 7 blue S and 3 orange N, asking if the coin is unfair.') },
        text: q('Chỉ mới 10 lần tung ra 7 lần Sấp, kết luận nào hợp lí nhất?', 'With only 10 tosses giving 7 Heads, which conclusion makes the most sense?'),
        prompt: q('Nên kết luận thế nào về đồng xu này?', 'What should we conclude about this coin?'),
        options: [
          { text: q('Đồng xu chắc chắn bị lỗi nặng', 'The coin is definitely defective') },
          { text: q('10 lần còn ít nên tỉ số dao động; cần tung nhiều hơn', '10 tosses is small so ratios fluctuate; toss more') },
          { text: q('Lần thứ 11 chắc chắn sẽ ra mặt Ngửa', 'The 11th toss must be Tails') }
        ],
        answer: 1,
        reveal: q('Khi số lần thử còn ít, tỉ số có thể lệch xa 0,5. Khi tung hàng trăm lần, tỉ số sẽ dần ổn định quanh 0,5.',
          'With few trials, the ratio can stray far from 0.5. Over hundreds of tosses, it settles near 0.5.')
      },

      explore: {
        intro: q('Mô phỏng tung đồng xu nhiều lần để quan sát xác suất thực nghiệm k / n ổn định dần quanh đường 0,5.',
          'Simulate repeated coin tosses to watch the experimental probability k / n settle near 0.5.'),
        widget: 'm6-chance/coin-lab',
        tasks: [
          { id: 'toss-10', auto: true, text: q('Tung ít nhất 10 lần và xem tỉ số ban đầu.', 'Toss at least 10 times and check the initial ratio.') },
          { id: 'toss-100', auto: true, text: q('Tung đạt ít nhất 100 lần để thấy đường xanh bám gần 0,5.', 'Reach at least 100 tosses to watch the blue curve settle near 0.5.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ kết quả có thể đến xác suất thực nghiệm', 'From possible outcomes to experimental probability'),
            items: [
              {
                svg: picOutcomes(),
                alt: q('Túi đựng 3 quả bóng Đỏ, Xanh, Vàng chỉ sang hộp ghi 3 kết quả có thể.', 'A bag with Red, Blue, Yellow balls pointing to a box listing 3 possible outcomes.'),
                text: q('Kết quả có thể là mọi khả năng xảy ra của phép thử, không phụ thuộc vài lần thử đầu.', 'Possible outcomes are every result a trial can give, not just a few tries.')
              },
              {
                svg: picEvents(),
                alt: q('Sự kiện mặt chẵn chia 6 mặt xúc xắc thành Xảy ra (2, 4, 6) và Không xảy ra (1, 3, 5).', 'Event even face splits die faces into Occurs (2, 4, 6) and Does not occur (1, 3, 5).'),
                text: q('Mỗi sự kiện xảy ra hay không tuỳ thuộc vào kết quả nhận được sau phép thử.', 'An event occurs or not depending on the actual outcome of the trial.')
              },
              {
                svg: picExpProb(),
                alt: q('Trục số từ 0 (Không xảy ra) qua 0,5 (Một nửa) đến 1 (Chắc chắn) cho tỉ số k/n.', 'Number line from 0 (Never) through 0.5 (Half) to 1 (Certain) for k/n.'),
                text: q('Xác suất thực nghiệm bằng k / n (số lần xảy ra chia tổng số lần thử), luôn từ 0 đến 1.', 'Experimental probability equals k / n (hits over total trials), always from 0 to 1.')
              },
              {
                svg: picStabilize(),
                alt: q('Đường gấp khúc giảm dao động từ 0,70 ở n=10 xuống 0,54 ở n=50 và 0,51 ở n=200 gần đường 0,5.', 'Line graph settling from 0.70 at n=10 to 0.54 at n=50 and 0.51 at n=200 near 0.5.'),
                text: q('Thử càng nhiều lần, xác suất thực nghiệm càng ít dao động và ổn định dần.', 'The more trials you run, the less the experimental probability fluctuates.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Gieo xúc xắc 5 lần chưa thấy mặt 6 không có nghĩa mặt 6 biến mất khỏi tập kết quả có thể; cả sáu mặt vẫn có thể xảy ra.',
              'Rolling a die 5 times without seeing a 6 does not remove 6 from the possible outcomes; all six faces remain possible.')
          },
          {
            type: 'check',
            question: {
              id: 'm6ch-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Minh gieo xúc xắc 5 lần và gặp các mặt: 1, 3, 2, 5, 3 (chưa gặp 4 và 6). Tập các kết quả có thể của phép gieo này gồm những mặt nào?',
                'Minh rolls a die 5 times and gets 1, 3, 2, 5, 3 (no 4 or 6 yet). Which faces belong to the possible outcomes?'),
              figure: { svg: picOutcomes(), alt: q('Minh hoạ tập hợp các kết quả có thể.', 'Illustration of possible outcomes.') },
              options: [
                { text: q('Chỉ gồm bốn mặt 1, 2, 3, 5', 'Only faces 1, 2, 3, 5'), feedback: q('Đó chỉ là kết quả đã gặp trong 5 lần, chưa phải mọi khả năng của xúc xắc.', 'Those are only the 5 rolls seen so far, not all possible outcomes.') },
                { text: q('Đủ sáu mặt từ 1 đến 6', 'All six faces from 1 to 6'), correct: true, feedback: q('Đúng: xúc xắc 6 mặt luôn có đủ 6 kết quả có thể từ 1 đến 6.', 'Right: a 6-sided die always has all six faces 1 to 6 as possible outcomes.') },
                { text: q('Chỉ hai mặt 4 và 6 chưa xuất hiện', 'Only faces 4 and 6'), feedback: q('Mặt đã xuất hiện hay chưa đều nằm trong tập kết quả có thể.', 'Both seen and unseen faces belong to the possible outcomes.') }
              ],
              explain: q('Tập kết quả có thể phụ thuộc vào cấu tạo phép thử (6 mặt xúc xắc), không phụ thuộc vài lần thử đầu.', 'Possible outcomes depend on the trial setup (6 faces), not on a few initial rolls.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ 4 ý chính: Kết quả, Sự kiện, Tỉ số k/n, Ổn định.', 'Overview map: Outcomes, Event, Ratio k/n, Stability.') },
        keyPoints: [
          { svg: picOutcomes(), alt: q('Kết quả có thể.', 'Possible outcomes.'), text: q('Kết quả có thể gồm mọi khả năng của phép thử.', 'Possible outcomes include every result of the trial.') },
          { svg: picEvents(), alt: q('Sự kiện.', 'Event.'), text: q('Sự kiện xảy ra hay không tuỳ kết quả thu được.', 'An event occurs or not depending on the outcome.') },
          { svg: picExpProb(), alt: q('Tỉ số k/n.', 'Ratio k/n.'), text: q('Xác suất thực nghiệm bằng k / n, luôn từ 0 đến 1.', 'Experimental probability is k / n, always in [0, 1].') },
          { svg: picStabilize(), alt: q('Ổn định.', 'Stabilization.'), text: q('Thử càng nhiều lần, tỉ số k / n càng ổn định.', 'More trials make the ratio k / n steadier.') }
        ],
        links: [
          { lesson: 'm6-data', note: q('Dùng bảng thống kê và biểu đồ cột để ghi nhận kết quả thí nghiệm nhiều lần.', 'Use frequency tables and bar charts to record multi-trial results.') },
          { lesson: 'm7-probability', note: q('Lớp 7 học biến cố chắc chắn, không thể, ngẫu nhiên và tính xác suất lí thuyết.', 'Grade 7 introduces certain, impossible, random events and theoretical probability.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6ch-p1',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picSpinner(), alt: q('Đĩa quay chia 4 phần màu Đỏ, Xanh, Vàng, Tím có mũi tên ở đỉnh.', '4-sector spinner in Red, Blue, Yellow, Purple with a pointer.') },
            prompt: q('Quay đĩa màu ở hình bên rồi xem mũi tên chỉ vào ô màu nào (bỏ qua khi dừng đúng vạch). Có bao nhiêu kết quả có thể xảy ra?',
              'Spin the colour wheel and see which colour the pointer lands on (ignoring lines). How many possible outcomes are there?'),
            options: [
              { text: q('2 kết quả', '2 outcomes'), feedback: q('Đếm đủ số ô màu khác nhau trên đĩa quay.', 'Count all distinct colour sectors on the spinner.') },
              { text: q('3 kết quả', '3 outcomes'), feedback: q('Đĩa quay có thêm một màu nữa; đếm lại chú thích bên phải.', 'There is one more colour; recount the legend on the right.') },
              { text: q('4 kết quả', '4 outcomes'), correct: true, feedback: q('Đúng: mũi tên có thể dừng ở Đỏ, Xanh, Vàng hoặc Tím (4 kết quả).', 'Right: Red, Blue, Yellow or Purple (4 outcomes).') },
              { text: q('8 kết quả', '8 outcomes'), feedback: q('Đĩa chỉ chia đúng 4 phần màu.', 'The wheel is divided into 4 sectors only.') }
            ],
            explain: q('Mỗi phần màu là một kết quả có thể: Đỏ, Xanh, Vàng, Tím → 4 kết quả.', 'Each colour sector is one possible outcome: Red, Blue, Yellow, Purple → 4 outcomes.')
          },
          {
            id: 'm6ch-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu gieo một con xúc xắc 6 mặt và xuất hiện mặt 5 chấm, sự kiện nào sau đây sẽ xảy ra?',
              'If you roll a 6-sided die and get a 5, which of these events occurs?'),
            options: [
              { text: q('Số chấm chia hết cho 2', 'Number of dots is even'), feedback: q('5 là số lẻ, không chia hết cho 2.', '5 is odd, not divisible by 2.') },
              { text: q('Số chấm lớn hơn 4', 'Number of dots is greater than 4'), correct: true, feedback: q('Đúng: vì 5 > 4 nên sự kiện này đã xảy ra.', 'Right: since 5 > 4, this event occurred.') },
              { text: q('Số chấm nhỏ hơn 3', 'Number of dots is less than 3'), feedback: q('5 lớn hơn 3 nên sự kiện này không xảy ra.', '5 is greater than 3, so this did not occur.') },
              { text: q('Số chấm bằng 6', 'Number of dots equals 6'), feedback: q('Mặt xuất hiện là 5, không phải 6.', 'The face rolled is 5, not 6.') }
            ],
            explain: q('Kiểm tra từng điều kiện với kết quả 5: chỉ có 5 > 4 là đúng.', 'Test each condition with 5: only 5 > 4 holds.')
          },
          {
            id: 'm6ch-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Trong trò chơi rút thẻ có hoàn lại 50 lần, An rút được thẻ ghi số lẻ đúng 18 lần. Xác suất thực nghiệm của sự kiện rút thẻ số lẻ là bao nhiêu?',
              'In 50 card draws with replacement, An draws an odd-numbered card 18 times. What is the experimental probability of drawing an odd card?'),
            options: [
              { text: q('0,18', '0.18'), feedback: q('0,18 là 18 / 100; ở đây tổng số lần rút là 50.', '0.18 is 18 / 100, whereas total draws here is 50.') },
              { text: q('0,36', '0.36'), correct: true, feedback: q('Đúng: 18 / 50 = 36 / 100 = 0,36.', 'Right: 18 / 50 = 36 / 100 = 0.36.') },
              { text: q('0,50', '0.50'), feedback: q('0,50 ứng với 25 lần; An chỉ rút được 18 lần.', '0.50 would be 25 times; An drew 18.') },
              { text: q('0,64', '0.64'), feedback: q('0,64 là xác suất thực nghiệm của thẻ số chẵn (32 / 50).', '0.64 is the probability for even cards (32 / 50).') }
            ],
            explain: q('Áp dụng công thức k / n = 18 / 50 = 9 / 25 = 0,36.', 'Using k / n = 18 / 50 = 9 / 25 = 0.36.')
          },
          {
            id: 'm6ch-p4',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picMarbleTable(), alt: q('Biểu đồ ngang kết quả 40 lần lấy bi: Bi đỏ 12, Bi xanh 18, Bi vàng 10.', 'Horizontal bars for 40 marble draws: Red 12, Blue 18, Yellow 10.') },
            prompt: q('Dựa vào bảng kết quả 40 lần lấy bi (có trả lại túi), xác suất thực nghiệm của sự kiện "không lấy được bi đỏ" bằng bao nhiêu?',
              'From the 40-draw marble chart (with replacement), what is the experimental probability of NOT drawing a red marble?'),
            options: [
              { text: q('0,30', '0.30'), feedback: q('0,30 là 12 / 40 — xác suất lấy ĐƯỢC bi đỏ, ngược với câu hỏi.', '0.30 is 12 / 40, the probability of getting red, not avoiding red.') },
              { text: q('0,45', '0.45'), feedback: q('0,45 chỉ tính riêng bi xanh (18 / 40), còn thiếu bi vàng.', '0.45 counts only blue (18 / 40) and misses yellow.') },
              { text: q('0,70', '0.70'), correct: true, feedback: q('Đúng: số lần không phải bi đỏ là 18 + 10 = 28 → 28 / 40 = 0,70.', 'Right: non-red draws = 18 + 10 = 28 → 28 / 40 = 0.70.') },
              { text: q('0,75', '0.75'), feedback: q('28 / 40 = 7 / 10 = 0,70 chứ không phải 0,75.', '28 / 40 = 7 / 10 = 0.70, not 0.75.') }
            ],
            explain: q('Không lấy được bi đỏ gồm bi xanh và bi vàng: (18 + 10) / 40 = 28 / 40 = 0,70.', 'Non-red includes blue and yellow: (18 + 10) / 40 = 28 / 40 = 0.70.')
          },
          {
            id: 'm6ch-p5',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Sau khi làm thí nghiệm, Bình ghi kết quả xác suất thực nghiệm của một sự kiện bằng 1,2. Kết quả của Bình sai ở đâu?',
              'After an experiment, Binh writes an experimental probability of 1.2. What is wrong with Binh’s result?'),
            options: [
              { text: q('Tỉ số k / n không thể vượt quá 1', 'The ratio k / n cannot exceed 1'), correct: true, feedback: q('Đúng: số lần xảy ra k không thể lớn hơn tổng số lần thử n nên k / n ≤ 1.', 'Right: occurrences k cannot exceed total trials n, so k / n ≤ 1.') },
              { text: q('Phải đổi ra số nguyên thay vì số thập phân', 'It must be a whole number, not a decimal'), feedback: q('Xác suất thực nghiệm thường là phân số hoặc số thập phân từ 0 đến 1.', 'Experimental probability is usually a fraction or decimal between 0 and 1.') },
              { text: q('Giá trị đúng luôn phải nhỏ hơn 0,5', 'It must always be less than 0.5'), feedback: q('Xác suất thực nghiệm hoàn toàn có thể nằm từ 0,5 đến 1.', 'Experimental probability can easily lie between 0.5 and 1.') },
              { text: q('Cần nhân thêm 10 để bỏ dấu phẩy', 'It should be multiplied by 10'), feedback: q('Nhân 10 làm kết quả càng vượt xa đoạn [0; 1].', 'Multiplying by 10 pushes it even further outside [0, 1].') }
            ],
            explain: q('Luôn có 0 ≤ k ≤ n nên 0 ≤ k / n ≤ 1; giá trị 1,2 lớn hơn 1 là vô lí.', 'Always 0 ≤ k ≤ n so 0 ≤ k / n ≤ 1; 1.2 > 1 is impossible.')
          },
          {
            id: 'm6ch-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectData(), alt: q('Bảng thống kê 200 lần tung đồng xu: Mặt Sấp 98, Mặt Ngửa 102.', 'Data table of 200 coin tosses: Heads 98, Tails 102.') },
            prompt: q('Từ bảng thống kê 200 lần tung đồng xu ở hình bên, xác suất thực nghiệm xuất hiện mặt Sấp là bao nhiêu?',
              'From the 200-toss data table shown, what is the experimental probability of getting Heads?'),
            options: [
              { text: q('0,48', '0.48'), feedback: q('Chia lại: 98 : 200 = 49 : 100 = 0,49.', 'Recheck: 98 ÷ 200 = 49 ÷ 100 = 0.49.') },
              { text: q('0,49', '0.49'), correct: true, feedback: q('Đúng: đọc bảng thấy 98 / 200 = 0,49, rất sát 0,5.', 'Right: from the table, 98 / 200 = 0.49, very close to 0.5.') },
              { text: q('0,51', '0.51'), feedback: q('0,51 là tỉ số của mặt Ngửa (102 / 200).', '0.51 is the ratio for Tails (102 / 200).') },
              { text: q('0,98', '0.98'), feedback: q('0,98 là 98 / 100; ở đây tung tới 200 lần.', '0.98 is 98 / 100, while here there were 200 tosses.') }
            ],
            explain: q('Bảng thống kê ghi 98 lần Sấp trong 200 lần tung → 98 / 200 = 0,49.', 'The table shows 98 Heads out of 200 tosses → 98 / 200 = 0.49.')
          }
        ]
      },

      apply: {
        intro: q('Áp dụng xác suất thực nghiệm vào kiểm tra chất lượng sản phẩm và phân tích trò chơi xúc xắc.',
          'Apply experimental probability to quality inspection and dice-game analysis.'),
        figure: { svg: picBulbs(), alt: q('Hai khung kiểm tra 200 bóng đèn: Đạt chuẩn 194, Hỏng 6.', 'Two boxes for 200 bulbs: Pass 194, Defective 6.') },
        mission: q('Cùng một người bạn tung đồng xu 40 lần, ghi bảng đếm Sấp/Ngửa rồi tính xác suất thực nghiệm k / 40.',
          'Toss a coin 40 times with a partner, tally Heads and Tails, and compute k / 40.'),
        questions: [
          {
            id: 'm6ch-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picBulbs(), alt: q('Kiểm tra 200 bóng đèn: 194 đạt chuẩn, 6 hỏng.', '200 bulbs checked: 194 pass, 6 defective.') },
            prompt: q('Một xưởng kiểm tra ngẫu nhiên 200 bóng đèn và phát hiện 6 bóng hỏng (còn lại đạt chuẩn). Xác suất thực nghiệm chọn được bóng đạt chuẩn là bao nhiêu?',
              'A factory inspects 200 random bulbs and finds 6 defective (the rest pass). What is the experimental probability a bulb passes?'),
            options: [
              { text: q('0,03', '0.03'), feedback: q('0,03 là 6 / 200 — xác suất bóng hỏng, không phải bóng đạt chuẩn.', '0.03 is 6 / 200, the defective rate, not the pass rate.') },
              { text: q('0,94', '0.94'), feedback: q('Con lấy 1 − 0,06 nhưng 6 / 200 chỉ là 0,03 (không phải 0,06).', 'You subtracted 0.06, but 6 / 200 is 0.03, not 0.06.') },
              { text: q('0,97', '0.97'), correct: true, feedback: q('Đúng: số bóng đạt chuẩn là 194 → 194 / 200 = 0,97.', 'Right: 194 passing bulbs → 194 / 200 = 0.97.') },
              { text: q('0,99', '0.99'), feedback: q('Tính lại: 194 / 200 = 97 / 100 = 0,97.', 'Recalculate: 194 / 200 = 97 / 100 = 0.97.') }
            ],
            explain: q('Số bóng đạt chuẩn: 200 − 6 = 194 → xác suất thực nghiệm = 194 / 200 = 0,97.', 'Passing bulbs: 200 − 6 = 194 → experimental probability = 194 / 200 = 0.97.')
          },
          {
            id: 'm6ch-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Hai bạn chơi trò gieo hai con xúc xắc: tích số chấm chẵn thì bạn Chẵn ghi điểm, tích lẻ thì bạn Lẻ ghi điểm. Qua 40 ván, bạn Chẵn thắng 31 ván. Xác suất thực nghiệm bạn Chẵn thắng là bao nhiêu?',
              'Two players roll two dice: Even scores on an even product, Odd on an odd product. Across 40 games, Even won 31. What is Even’s experimental win probability?'),
            options: [
              { text: q('0,225', '0.225'), feedback: q('0,225 là 9 / 40 — xác suất thắng của bạn Lẻ.', '0.225 is 9 / 40, Odd’s win probability.') },
              { text: q('0,500', '0.500'), feedback: q('Hai bạn không thắng ngang nhau; 31 / 40 lớn hơn 0,5 nhiều.', 'The game is not 50–50; 31 / 40 is well above 0.5.') },
              { text: q('0,750', '0.750'), feedback: q('0,750 là 30 / 40; ở đây bạn Chẵn thắng 31 ván.', '0.750 is 30 / 40; Even won 31 games.') },
              { text: q('0,775', '0.775'), correct: true, feedback: q('Đúng: 31 / 40 = 0,775. Tích hai số dễ là chẵn hơn lẻ nên bạn Chẵn có lợi thế.', 'Right: 31 / 40 = 0.775. Even products occur far more often than odd ones.') }
            ],
            explain: q('Tính tỉ số thắng của bạn Chẵn: 31 / 40 = 0,775.', 'Even’s win ratio: 31 / 40 = 0.775.')
          },
          {
            id: 'm6ch-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Bạn Hùng tung đồng xu 6 lần thì 5 lần ra Ngửa, nên kết luận đồng xu bị hỏng. Em hãy giải thích vì sao kết luận đó còn vội vàng và đề xuất cách kiểm tra hợp lí hơn.',
              'Hung tosses a coin 6 times, gets 5 Tails, and claims it is faulty. Explain why that is hasty and suggest a fairer test.'),
            points: [
              q('6 lần thử là quá ít nên tỉ số dao động mạnh do ngẫu nhiên', '6 trials is too small so random streaks cause big swings'),
              q('Đề xuất tung nhiều lần hơn (100–200 lần) và lập bảng ghi kết quả', 'Suggest tossing many more times (100–200) and tallying results'),
              q('Tính xác suất thực nghiệm k / n xem có ổn định gần 0,5 không', 'Compute k / n to see whether it settles near 0.5')
            ],
            model: q('6 lần tung là quá ít, kết quả ngẫu nhiên rất dễ lệch tạm thời. Nên tung ít nhất 100 đến 200 lần, ghi bảng số lần Sấp và Ngửa rồi tính k / n; nếu vẫn lệch xa 0,5 mới nghi đồng xu không cân đối.',
              'Six tosses is far too small; random chance easily causes a temporary streak. Toss 100–200 times, tally Heads and Tails, and check k / n; only suspect bias if it still stays far from 0.5.'),
            explain: q('Xác suất thực nghiệm chỉ phản ánh đáng tin khi số lần thực hiện phép thử đủ lớn.', 'Experimental probability becomes reliable only when the number of trials is large enough.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-outcomes', front: q('Kết quả có thể của phép thử là gì?', 'What are the possible outcomes of a trial?'), back: q('Là toàn bộ các khả năng có thể xảy ra của trò chơi hay thí nghiệm, không phụ thuộc vài lần thử đầu.', 'All results the trial can possibly produce, regardless of what showed up in a few tries.'), figure: { svg: picOutcomes(), alt: q('Túi 3 quả bóng và 3 kết quả có thể.', 'Bag of 3 balls and 3 outcomes.') } },
          { id: 'r-event', front: q('Khi nào một sự kiện được gọi là đã xảy ra?', 'When does an event occur?'), back: q('Khi kết quả thực tế thu được sau phép thử thoả mãn mô tả của sự kiện đó.', 'When the actual outcome of the trial satisfies the event’s description.'), figure: { svg: picEvents(), alt: q('Sự kiện mặt chẵn trên xúc xắc.', 'Even face event on a die.') } },
          { id: 'r-formula', front: q('Công thức tính xác suất thực nghiệm là gì và giá trị nằm trong khoảng nào?', 'What is the experimental probability formula and its range?'), back: q('Bằng k / n (số lần sự kiện xảy ra chia tổng số lần thử), luôn nằm trong đoạn từ 0 đến 1.', 'Equals k / n (occurrences over total trials), always between 0 and 1.'), figure: { svg: picExpProb(), alt: q('Trục số từ 0 đến 1.', 'Number line 0 to 1.') } },
          { id: 'r-stable', front: q('Điều gì xảy ra với k / n khi tăng số lần thử thật lớn?', 'What happens to k / n as the number of trials grows large?'), back: q('Tỉ số k / n bớt dao động và dần ổn định quanh một giá trị xác định (như 0,5 với đồng xu cân đối).', 'The ratio k / n fluctuates less and settles near a steady value (like 0.5 for a fair coin).'), figure: { svg: picStabilize(), alt: q('Tỉ số ổn định gần 0,5.', 'Ratio settling near 0.5.') } },
          { id: 'r-bounds', front: q('Vì sao xác suất thực nghiệm không bao giờ lớn hơn 1?', 'Why can experimental probability never exceed 1?'), back: q('Vì số lần sự kiện xảy ra k luôn nhỏ hơn hoặc bằng tổng số lần thử n, nên 0 ≤ k / n ≤ 1.', 'Because occurrences k can never exceed total trials n, so 0 ≤ k / n ≤ 1.'), figure: { svg: picMap(), alt: q('Sơ đồ xác suất thực nghiệm.', 'Experimental probability map.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
