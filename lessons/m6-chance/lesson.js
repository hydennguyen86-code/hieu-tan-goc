/* m6-chance — Kết quả có thể, sự kiện và xác suất thực nghiệm
 * (Toán 6 tập hai, Chương IX Bài 42–43, Kết nối tri thức; trang 90–99).
 * Chain picture 6 uses KL.widgets['m6-chance/coin-lab'].model with a seeded PRNG (no Math.random): its dots are real simulated tosses.
 * All data, figures and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, M = KL.widgets['m6-chance/coin-lab'].model;
  var INK = '#1e293b', LINE = '#64748b', GRID = '#cbd5e1', BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#c2410c', PURPLE = '#7e22ce', PAPER = '#ffffff';
  var COLORS = { red: ['#dc2626', '#fecaca'], blue: ['#2563eb', '#bfdbfe'], yellow: ['#eab308', '#fef08a'], purple: ['#9333ea', '#e9d5ff'] };

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- drawing kit: everything drawn here is counted or measured again in the test ---------- */
  function tx(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.anchor || 'middle') + '" font-size="' + (o.size || 23) + '" font-weight="700" fill="' + (o.fill || INK) + '">' + s + '</text>';
  }
  function lb(x, y, t, o) {
    o = o || {};
    return t.vi === t.en ? tx(x, y, t.vi, o) : T(x, y, t.vi, t.en, { size: o.size || 23, weight: 700, fill: o.fill || INK, anchor: o.anchor || 'middle' });
  }
  function rect(x, y, w, h, fill, stroke, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + (extra || '') + '/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + COLORS[c][0] + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function fr(cx, y, n, d, fill) {
    var w = Math.max(String(n).length, String(d).length) * 7.2 + 4;
    return tx(cx, y - 7, n, { fill: fill }) + '<line x1="' + (cx - w) + '" y1="' + y + '" x2="' + (cx + w) + '" y2="' + y + '" stroke="' + (fill || INK) + '" stroke-width="2.5"/>' + tx(cx, y + 24, d, { fill: fill });
  }

  var COLOR_NAMES = { red: q('đỏ', 'red'), blue: q('xanh', 'blue'), yellow: q('vàng', 'yellow'), purple: q('tím', 'purple') };
  var picHook = card(M.coins('SSNSSNSSNS'.split('')), 162);

  var picBag = card('<path d="M42,52 Q84,34 126,52 L144,148 Q84,172 24,148 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/><path d="M46,62 Q84,46 122,62" fill="none" stroke="' + LINE + '" stroke-width="2.5"/>' +
    ball(64, 96, 16, 'red') + ball(104, 98, 16, 'blue') + ball(84, 132, 16, 'yellow') + arrow(160, 100, 192, 100, LINE, 4) +
    ['red', 'blue', 'yellow'].map(function (c, i) { return ball(218 + 66 * i, 84, 20, c) + lb(218 + 66 * i, 136, COLOR_NAMES[c]); }).join(''), 184);

  var PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  function die(x, y, n) {
    return '<g class="die-' + n + '"><rect x="' + x + '" y="' + y + '" width="48" height="48" rx="9" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>' +
      PIPS[n].map(function (p) { return '<circle class="pip" cx="' + (x + 24 + 12.5 * p[0]) + '" cy="' + (y + 24 + 12.5 * p[1]) + '" r="4.6" fill="' + INK + '"/>'; }).join('') + '</g>';
  }
  var picEvent = card(lb(200, 32, q('Số chấm chia hết cho 3', 'Dots divisible by 3')) +
    rect(24, 74, 146, 184, '#f0fdf4', GREEN, ' rx="12"') + rect(182, 74, 194, 184, PAPER, LINE, ' rx="12"') +
    lb(97, 104, q('xảy ra', 'happens'), { fill: GREEN }) + lb(279, 104, q('không xảy ra', 'does not happen')) +
    die(41, 168, 3) + die(105, 168, 6) + [1, 2, 4, 5].map(function (n, i) { return die(224 + 62 * (i % 2), 140 + 57 * Math.floor(i / 2), n); }).join(''), 274);

  /* 25 tosses of a bottle cap: 11 land open side up */
  var CAPS = [1, 0, 0, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1];
  function cap(x, y, up) {
    return '<circle class="cap-' + (up ? 'up' : 'down') + '" cx="' + x + '" cy="' + y + '" r="14" fill="' + (up ? '#fdba74' : '#94a3b8') + '" stroke="' + INK + '" stroke-width="2"' + (up ? '' : ' stroke-dasharray="3 2.5"') + '/>' + (up ? '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#fff7ed" stroke="' + INK + '" stroke-width="1.6"/>' : '');
  }
  var picCaps = card(CAPS.map(function (u, i) { return cap(32 + 34 * (i % 5), 32 + 34 * Math.floor(i / 5), u); }).join('') +
    tx(206, 46, 'n = 25', { anchor: 'start', size: 26 }) + lb(206, 76, q('lần tung', 'tosses'), { anchor: 'start' }) + cap(220, 138, 1) + tx(244, 147, 'k = 11', { anchor: 'start', size: 26, fill: RUST }) + lb(206, 176, q('lần nằm ngửa', 'open side up'), { anchor: 'start', fill: RUST }), 212);
  var picRatio = card(lb(200, 34, q('xác suất thực nghiệm', 'experimental probability')) + fr(76, 104, 'k', 'n') + tx(118, 112, '=') + fr(162, 104, '11', '25') + tx(206, 112, '=') + lb(262, 112, q('0,44', '0.44'), { size: 26, fill: RUST }), 152);
  var picLine = card('<line x1="50" y1="96" x2="350" y2="96" stroke="' + INK + '" stroke-width="3"/>' + [0, 0.44, 1].map(function (p) { return '<circle class="pt" data-p="' + p + '" cx="' + (50 + 300 * p) + '" cy="96" r="8" fill="' + (p % 1 ? RUST : BLUE) + '"/>'; }).join('') +
    fr(50, 42, '0', '25', BLUE) + fr(182, 42, '11', '25', RUST) + fr(350, 42, '25', '25', BLUE) + tx(50, 136, '0', { fill: BLUE }) + lb(182, 136, q('0,44', '0.44'), { fill: RUST }) + tx(350, 136, '1', { fill: BLUE }), 172);

  /* 8 friends toss 10 times each, 8 friends toss 200 times each: tosses of the seeded generator, not made-up ratios */
  var rng = M.createRng(6203071), few = M.ratios(rng, 8, 10), many = M.ratios(rng, 8, 200);
  var picSpread = card(lb(56, 86, q('10 lần', '10 each')) + M.dots(few, 124, 376, 92, RUST) + lb(60, 186, q('200 lần', '200 each')) + M.dots(many, 124, 376, 192, BLUE) + M.scaleMarks(124, 376, 192), 252);

  /* ---------- pictures of the questions ---------- */
  function numberCard(x, y, n) { return rect(x, y, 48, 62, PAPER, INK, ' rx="7"') + tx(x + 24, y + 40, n, { size: 28, fill: PURPLE }); }
  var picCards = card([2, 5, 7, 9].map(function (n, i) { return numberCard(77 + 66 * i, 16, n); }).join('') +
    lb(200, 116, q('Hà rút được', 'Ha drew')) + [5, 9, 5, 2, 9].map(function (n, i) { return rect(80 + 48 * i, 156, 48, 44, '#f1f5f9', LINE) + tx(104 + 48 * i, 186, n); }).join(''), 216);
  /* six equal parts, four colours */
  var WHEEL = ['red', 'blue', 'yellow', 'red', 'blue', 'purple'];
  var picWheel = card(WHEEL.map(function (c, i) {
    var a = KL.svg.onCircle(200, 172, 136, 60 * i - 30), b = KL.svg.onCircle(200, 172, 136, 60 * i + 30), m = KL.svg.onCircle(200, 172, 90, 60 * i);
    return '<path class="part-' + c + '" d="M200,172 L' + a.x + ',' + a.y + ' A136,136 0 0 1 ' + b.x + ',' + b.y + ' Z" fill="' + COLORS[c][1] + '" stroke="' + INK + '" stroke-width="2"/>' + lb(m.x, m.y - 10, COLOR_NAMES[c]);
  }).join('') + '<circle cx="200" cy="172" r="9" fill="' + INK + '"/><path class="pointer" d="M186,12 L214,12 L200,42 Z" fill="' + INK + '"/>', 322);
  var picDie = card(die(100, 24, 5) + arrow(172, 48, 228, 48, LINE, 5) + die(252, 24, 3), 96);
  function tally(x, y, n) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var k = i % 5, a = x + 56 * Math.floor(i / 5);
      s += k < 4 ? '<line class="tally" x1="' + (a + 9 * k) + '" y1="' + (y - 12) + '" x2="' + (a + 9 * k) + '" y2="' + (y + 12) + '" stroke="' + INK + '" stroke-width="3"/>' : '<line class="tally" x1="' + (a - 6) + '" y1="' + (y + 9) + '" x2="' + (a + 33) + '" y2="' + (y - 9) + '" stroke="' + INK + '" stroke-width="3"/>';
    }
    return s;
  }
  var DRAWS = [7, 12, 5, 20, 6];
  var picTally = card(lb(60, 34, q('Thẻ số', 'Card')) + lb(250, 34, q('Số lần rút được', 'Times drawn')) + DRAWS.map(function (n, i) {
    var y = 74 + 46 * i; return rect(20, y, 80, 46, '#faf5ff', LINE) + rect(100, y, 280, 46, PAPER, LINE) + tx(60, y + 31, i + 1, { fill: PURPLE }) + '<g class="row">' + tally(126, y + 23, n) + '</g>';
  }).join(''), 318);
  var MARBLES = [['red', 12], ['blue', 18], ['yellow', 10]];
  var picMarbles = card(MARBLES.map(function (r, i) {
    var y = 24 + 62 * i;
    return ball(34, y + 18, 14, r[0]) + lb(60, y + 20, COLOR_NAMES[r[0]], { anchor: 'start' }) + '<rect class="mbar" data-v="' + r[1] + '" x="136" y="' + y + '" width="' + r[1] * 11 + '" height="36" fill="' + COLORS[r[0]][1] + '" stroke="' + INK + '" stroke-width="2"/>' + tx(136 + r[1] * 11 + 24, y + 26, r[1]);
  }).join(''), 204);
  function grid(heads, rows, h) {   // a small table: names on the left, two columns of numbers
    return card(lb(200, 34, heads[0]) + lb(320, 34, heads[1]) + rows.map(function (r, i) {
      var y = 74 + 56 * i;
      return rect(16, y, 124, 56, '#eff6ff', LINE) + rect(140, y, 120, 56, PAPER, LINE) + rect(260, y, 120, 56, PAPER, LINE) + lb(78, y + 24, r[0]) + tx(200, y + 37, r[1]) + tx(320, y + 37, r[2]);
    }).join(''), h);
  }
  var picTwoTables = grid([q('tung', 'tosses'), q('ra sấp', 'heads')], [[q('Tú', 'Tu'), 120, 60], [q('Vũ', 'Vu'), 80, 38]], 202);
  var picScanner = card('<path d="M58,150 V84 Q58,40 104,40 H150 V74 H112 Q96,74 96,92 V150 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/><path d="M36,150 H120 V168 H36 Z" fill="' + INK + '"/>' +
    '<path d="M154,48 L250,32 M154,57 H246 M154,66 L250,82" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 5"/>' + rect(262, 22, 112, 74, '#dbeafe', INK, ' rx="9"') + '<circle cx="288" cy="50" r="11" fill="' + BLUE + '"/><path d="M270,78 Q270,64 288,64 Q306,64 306,78 Z" fill="' + BLUE + '"/>' +
    [318, 326, 334, 340, 350, 356].map(function (x, i) { return '<line x1="' + x + '" y1="38" x2="' + x + '" y2="78" stroke="' + INK + '" stroke-width="' + (i % 2 ? 4 : 2) + '"/>'; }).join('') + lb(258, 134, q('thẻ thư viện', 'library card')), 184);
  function hoop(x) { return '<rect x="' + (x - 40) + '" y="16" width="80" height="54" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/><path d="M' + (x - 22) + ',58 H' + (x + 22) + ' L' + (x + 13) + ',92 H' + (x - 13) + ' Z M' + (x - 7) + ',58 L' + (x + 2) + ',92 M' + (x + 7) + ',58 L' + (x - 2) + ',92" fill="none" stroke="' + RUST + '" stroke-width="2.5"/>'; }
  var picHoops = card([[110, q('Nam ném 40', 'Nam: 40 shots'), q('trúng 31', '31 go in')], [290, q('Việt ném 50', 'Viet: 50 shots'), q('trúng 37', '37 go in')]].map(function (r) { return hoop(r[0]) + lb(r[0], 122, r[1]) + lb(r[0], 174, r[2]); }).join(''), 212);

  var picSummary = card(
    ball(26, 24, 9, 'red') + ball(48, 24, 9, 'blue') + ball(37, 43, 9, 'yellow') + lb(82, 34, q('Kể đủ mọi kết quả', 'List every outcome'), { anchor: 'start' }) +
    '<g transform="translate(14 78)">' + die(0, 0, 3) + '</g>' + lb(82, 102, q('Xảy ra hay không', 'It happens or not'), { anchor: 'start' }) +
    fr(38, 172, 'k', 'n') + lb(82, 172, q('Lần xảy ra : lần thử', 'Times it happens : trials'), { anchor: 'start' }) +
    M.dots([0.1, 0.4, 0.8], 12, 64, 238, RUST) + M.dots([0.34, 0.5, 0.7], 12, 64, 264, BLUE) + lb(82, 244, q('Nên thử nhiều lần', 'Do many trials'), { anchor: 'start' }), 288);

  root.KL.registerLesson({
    id: 'm6-chance',
    version: 2,
    minutes: 35,
    summary: q('Tung đồng xu, gieo xúc xắc: con kể được những kết quả nào, và từ số lần thử con nói được gì?', 'Tossing coins and rolling dice: which outcomes can you list, and what can the trials tell you?'),

    terms: [
      { vi: 'kết quả có thể', en: 'possible outcomes', note: q('mọi kết quả mà phép thử có thể cho ra', 'every result that a trial can give') },
      { vi: 'sự kiện', en: 'event', note: q('điều có thể xảy ra hoặc không, tuỳ kết quả của phép thử', 'something that happens or not, depending on the outcome') },
      { vi: 'xác suất thực nghiệm', en: 'experimental probability', note: q('số lần sự kiện xảy ra (k) chia cho số lần thử (n)', 'the times an event happens (k) divided by the number of trials (n)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Xác suất thực nghiệm', en: 'Experimental probability' }, url: 'https://www.youtube.com/watch?v=Zs-BaHzZ63w' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Kết quả có thể và sự kiện', en: 'Possible outcomes and events' }, url: 'https://www.youtube.com/watch?v=emwqHKMjPEw' },
      { kind: 'video', lang: 'vi', source: 'Ngày Xưa', verified: '2026-12-17', title: { vi: 'Luyện tập Bài 42–43', en: 'Practice: Lessons 42–43' }, url: 'https://www.youtube.com/watch?v=uEKUcU1ajPA' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xác suất thực nghiệm (tiếng Anh)', 'Experimental probability explained (English)'), url: search('experimental probability coin toss grade 6') }
    ],

    steps: {
      hook: {
        scenario: q('Lan tung một đồng xu 10 lần. Trong hình, S là mặt sấp, N là mặt ngửa. Lan nói: "Ra sấp tới 7 lần, đồng xu này bị lệch rồi!"',
          'Lan tosses a coin 10 times. In the picture, H is heads and T is tails. Lan says, "7 heads! This coin is not fair!"'),
        figure: { svg: picHook, alt: q('Mười lần tung đồng xu: 7 lần mặt sấp, 3 lần mặt ngửa.', 'Ten coin tosses: 7 heads and 3 tails.') },
        prompt: q('Theo con, từ 10 lần tung này nói được điều gì?', 'What do you think these 10 tosses can tell us?'),
        options: [
          { text: q('Lan nói đúng, đồng xu bị lệch', 'Lan is right, the coin is not fair') },
          { text: q('Chưa đủ để biết xu có lệch không', 'Not enough to tell if it is fair') },
          { text: q('Lần thứ 11 chắc chắn ra mặt ngửa', 'The 11th toss will surely be tails') }
        ],
        answer: 1,
        reveal: q('Đồng xu tốt cũng có lúc ra 7 lần sấp trong 10 lần. Tung ít lần thì kết quả dễ lệch nhiều. Muốn biết xu có lệch không, phải tung thêm thật nhiều lần.',
          'A fair coin sometimes gives 7 heads in 10 tosses too. With few tosses, results can easily be uneven. To find out if the coin is unfair, toss it many more times.')
      },

      explore: {
        intro: q('Con đoán trước rồi mới tung. Đồng xu ở đây ngẫu nhiên thật, không ai biết trước kết quả.', 'Predict first, then toss. The coin here is truly random; nobody knows the result beforehand.'),
        widget: 'm6-chance/coin-lab',
        tasks: [
          { id: 'toss-10', auto: true, text: q('Thẻ 1: đoán, tung 10 lần, rồi chọn đúng xác suất thực nghiệm ở 2 lượt liền nhau.', 'Tab 1: predict, toss 10 times, then choose the right experimental probability in 2 rounds in a row.') },
          { id: 'toss-100', auto: true, text: q('Thẻ 2: đoán, tung, rồi tìm đúng nhóm tung 100 lần ở 2 lượt liền nhau.', 'Tab 2: predict, toss, then find the group that tossed 100 times in 2 rounds in a row.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ một lần thử đến một con số', 'From one trial to a number'),
            items: [
              { svg: picBag, alt: q('Túi có bóng đỏ, bóng xanh, bóng vàng; mũi tên chỉ sang ba quả bóng riêng.', 'A bag with a red, a blue and a yellow ball; an arrow points to the three balls one by one.'),
                text: q('Nhắm mắt lấy một quả bóng: có thể ra đỏ, xanh hoặc vàng. Đó là các kết quả có thể.', 'Take one ball with your eyes shut: it can be red, blue or yellow. These are the possible outcomes.') },
              { svg: picEvent, alt: q('Mặt 3 và mặt 6 nằm trong ô xảy ra; mặt 1, 2, 4, 5 nằm trong ô không xảy ra.', 'Faces 3 and 6 are in the box "happens"; faces 1, 2, 4 and 5 are in "does not happen".'),
                text: q('Sự kiện "số chấm chia hết cho 3" xảy ra khi ra mặt 3 hoặc mặt 6. Ra mặt khác thì không.', 'The event "the number of dots is divisible by 3" happens with a 3 or a 6. With any other face it does not.') },
              { svg: picCaps, alt: q('25 chiếc nắp chai sau khi tung, 11 chiếc nằm ngửa.', '25 bottle caps after tossing; 11 lie open side up.'),
                text: q('Tung nắp chai 25 lần thì có 11 lần nắp nằm ngửa. Ta viết n = 25 và k = 11.', 'Toss a bottle cap 25 times and it lands open side up 11 times. We write n = 25 and k = 11.') },
              { svg: picRatio, alt: q('Xác suất thực nghiệm bằng k trên n, bằng 11 trên 25, bằng 0,44.', 'Experimental probability is k over n, which is 11 over 25, or 0.44.'),
                text: q('Xác suất thực nghiệm là số lần xảy ra k chia cho số lần thử n.', 'Experimental probability is the number of times it happens, k, divided by the number of trials, n.') },
              { svg: picLine, alt: q('Đường thẳng từ 0 đến 1: 0 phần 25 ở số 0, 11 phần 25 ở số 0,44, 25 phần 25 ở số 1.', 'A line from 0 to 1: 0 out of 25 at 0, 11 out of 25 at 0.44, 25 out of 25 at 1.'),
                text: q('Không lần nào xảy ra thì được 0. Lần nào cũng xảy ra thì được 1.', 'If it never happens you get 0. If it happens every time you get 1.') },
              { svg: picSpread, alt: q('Tỉ số ra mặt sấp của 8 bạn tung 10 lần rải rộng; của 8 bạn tung 200 lần nằm sát nhau.', 'Ratios of heads: for 8 friends with 10 tosses they are spread out; for 8 friends with 200 tosses they lie close together.'),
                text: q('Mỗi chấm là tỉ số của một bạn. Tung 10 lần thì dễ lệch nhiều, tung 200 lần thì thường sát nhau hơn.', 'Each dot is one friend’s ratio. With 10 tosses it can easily be far off; with 200 the ratios are usually closer together.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('"Ra sấp 4 lần liền rồi, lần sau phải ngửa." Không phải vậy: đồng xu không nhớ những lần trước, lần sau vẫn có thể ra mặt nào cũng được.',
              '"4 heads in a row, so the next one must be tails." Not so: a coin does not remember earlier tosses, and either side can still come up.')
          },
          {
            type: 'check',
            question: {
              id: 'm6ch-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Hộp có bốn thẻ như hình. Hà rút 5 lần, lần nào cũng trả thẻ lại. Các kết quả có thể khi rút một thẻ là gì?', 'A box has the four cards in the picture. Ha draws 5 times, putting the card back each time. What are the possible outcomes of one draw?'),
              figure: { svg: picCards, alt: q('Bốn thẻ ghi 2, 5, 7, 9. Năm lần rút được 5, 9, 5, 2, 9.', 'Four cards with 2, 5, 7 and 9. The five draws gave 5, 9, 5, 2, 9.') },
              options: [
                { text: q('Thẻ 2, thẻ 5, thẻ 9', 'Card 2, card 5, card 9'), feedback: q('Đó là những thẻ Hà đã gặp. Con nhìn lại trong hộp có gì.', 'Those are the cards Ha has met. Look again at what is in the box.') },
                { text: q('Thẻ 2, thẻ 5, thẻ 7, thẻ 9', 'Card 2, card 5, card 7, card 9'), correct: true, feedback: q('Đúng rồi. Thẻ 7 chưa ra lần nào nhưng vẫn nằm trong hộp.', 'Right. Card 7 has not come up yet, but it is still in the box.') },
                { text: q('Thẻ 5, thẻ 9, thẻ 5, thẻ 2, thẻ 9', 'Card 5, card 9, card 5, card 2, card 9'), feedback: q('Đó là kết quả của 5 lần rút. Câu hỏi là một lần rút có thể ra những gì.', 'Those are the results of 5 draws. The question is what a single draw can give.') }
              ],
              explain: q('Các kết quả có thể tuỳ vào trong hộp có thẻ gì, không tuỳ vào mấy lần đầu đã rút được gì.', 'The possible outcomes depend on the cards in the box, not on what the first few draws gave.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: q('Bốn dòng: ba quả bóng, con xúc xắc, phân số k trên n, hai hàng chấm.', 'Four rows: three balls, a die, the fraction k over n, two rows of dots.') },
        keyPoints: [
          { svg: picBag, alt: q('Túi bóng và ba kết quả.', 'A bag of balls and three outcomes.'), text: q('Kết quả có thể: kể cả những kết quả chưa ra lần nào.', 'Possible outcomes include those that have not come up yet.') },
          { svg: picEvent, alt: q('Sự kiện số chấm chia hết cho 3.', 'The event "the number of dots is divisible by 3".'), text: q('Sự kiện xảy ra hay không là tuỳ kết quả vừa ra.', 'Whether an event happens depends on the outcome.') },
          { svg: picRatio, alt: q('k trên n.', 'k over n.'), text: q('Xác suất thực nghiệm: số lần xảy ra chia cho số lần thử.', 'Experimental probability: times it happens divided by trials.') },
          { svg: picSpread, alt: q('Tung 10 lần và tung 200 lần.', '10 tosses and 200 tosses.'), text: q('Thử nhiều lần thì tỉ số thường ít lệch hơn.', 'With many trials the ratio is usually less far off.') }
        ],
        links: [
          { lesson: 'm6-data', note: q('Dùng vạch đếm và bảng thống kê để ghi kết quả của nhiều lần thử.', 'Use tally marks and tables to record many trials.') },
          { lesson: 'm7-probability', note: q('Lên lớp 7, con học tiếp về biến cố chắc chắn, không thể và ngẫu nhiên.', 'In grade 7 you will learn about certain, impossible and random events.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6ch-p1',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picWheel, alt: q('Đĩa quay chia 6 phần bằng nhau, lần lượt màu đỏ, xanh, vàng, đỏ, xanh, tím; mũi tên ở phía trên.', 'A wheel with 6 equal parts: red, blue, yellow, red, blue, purple; a pointer at the top.') },
            prompt: q('Con quay đĩa một lần rồi ghi lại màu ở mũi tên. Có bao nhiêu kết quả có thể?', 'You spin the wheel once and write down the colour at the pointer. How many possible outcomes are there?'),
            options: [
              { text: q('1 kết quả', '1 outcome'), feedback: q('Quay một lần thì ra một màu, nhưng câu hỏi là có thể ra những màu nào.', 'One spin gives one colour, but the question is which colours it can give.') },
              { text: q('2 kết quả', '2 outcomes'), feedback: q('Con mới tính những màu có ở hai phần. Màu chỉ có một phần vẫn có thể ra.', 'You counted only the colours with two parts. A colour with one part can come up too.') },
              { text: q('4 kết quả', '4 outcomes'), correct: true, feedback: q('Đúng rồi. Có thể ra đỏ, xanh, vàng hoặc tím.', 'Right. It can be red, blue, yellow or purple.') },
              { text: q('6 kết quả', '6 outcomes'), feedback: q('Con đếm số phần của đĩa. Con chỉ ghi màu, nên hai phần cùng màu cho cùng một kết quả.', 'You counted the parts. You write only the colour, so two parts of one colour give the same outcome.') }
            ],
            explain: q('Vì chỉ ghi màu nên con kể các màu khác nhau: đỏ, xanh, vàng, tím. Có 4 kết quả có thể.', 'Only the colour is written, so list the different colours: red, blue, yellow, purple. There are 4 possible outcomes.')
          },
          {
            id: 'm6ch-p2',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picDie, alt: q('Mặt 5 chấm, mũi tên, rồi mặt 3 chấm.', 'A face with 5 dots, an arrow, then a face with 3 dots.') },
            prompt: q('Gieo xúc xắc được mặt 5 chấm. Nếu ra mặt 3 chấm thay vào đó, sự kiện nào từ xảy ra thành không xảy ra?', 'A die shows 5 dots. If it had shown 3 dots instead, which event would change from happening to not happening?'),
            options: [
              { text: q('Số chấm là số lẻ', 'The number is odd'), feedback: q('5 lẻ và 3 cũng lẻ, nên cả hai lần sự kiện này đều xảy ra.', '5 is odd and so is 3, so this event happens both times.') },
              { text: q('Số chấm lớn hơn 4', 'The number is above 4'), correct: true, feedback: q('Đúng rồi. 5 lớn hơn 4, còn 3 thì không.', 'Right. 5 is above 4, but 3 is not.') },
              { text: q('Số chấm bé hơn 6', 'The number is below 6'), feedback: q('Cả 5 và 3 đều bé hơn 6, nên cả hai lần đều xảy ra.', 'Both 5 and 3 are below 6, so it happens both times.') },
              { text: q('Số chấm là số chẵn', 'The number is even'), feedback: q('Với mặt 5 chấm, sự kiện này đã không xảy ra rồi.', 'With 5 dots, this event was not happening in the first place.') }
            ],
            explain: q('Con thử từng sự kiện với 5, rồi thử lại với 3. Chỉ "số chấm lớn hơn 4" đúng với 5 mà sai với 3.', 'Test each event with 5, then again with 3. Only "above 4" is true for 5 and false for 3.')
          },
          {
            id: 'm6ch-p3',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picTally, alt: q('Bảng vạch đếm số lần rút được các thẻ số 1, 2, 3, 4, 5; cứ năm vạch một bó.', 'Tally table of how often cards 1, 2, 3, 4 and 5 were drawn, in bundles of five.') },
            prompt: q('An rút thẻ nhiều lần, lần nào cũng trả thẻ lại. Xác suất thực nghiệm rút được thẻ số lẻ là bao nhiêu?', 'An drew a card many times, putting it back each time. What is the experimental probability of an odd card?'),
            options: [
              { text: q('0,14', '0.14'), feedback: q('Con mới tính một thẻ số lẻ. Trong hộp còn thẻ số lẻ khác.', 'You counted only one odd card. There are other odd cards.') },
              { text: q('0,36', '0.36'), correct: true, feedback: q('Đúng rồi. Con đã cộng đủ các thẻ số lẻ và đếm đủ số lần rút.', 'Right. You added all the odd cards and counted every draw.') },
              { text: q('0,60', '0.60'), feedback: q('Con đếm số loại thẻ. Xác suất thực nghiệm phải tính bằng số lần rút được.', 'You counted kinds of card. Experimental probability uses the number of draws.') },
              { text: q('0,64', '0.64'), feedback: q('Con xem lại những thẻ con vừa cộng là lẻ hay chẵn.', 'Check whether the cards you added are odd or even.') }
            ],
            explain: q('Rút được thẻ số lẻ 7 + 5 + 6 = 18 lần. An đã rút 7 + 12 + 5 + 20 + 6 = 50 lần. Vậy 18 : 50 = 0,36.', 'Odd cards came up 7 + 5 + 6 = 18 times. An drew 7 + 12 + 5 + 20 + 6 = 50 times. So 18 : 50 = 0.36.')
          },
          {
            id: 'm6ch-p4',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picMarbles, alt: q('Số lần lấy được từng màu bi: đỏ 12, xanh 18, vàng 10.', 'How often each marble colour was taken: red 12, blue 18, yellow 10.') },
            prompt: q('Bi được trả lại túi sau mỗi lần lấy. Xác suất thực nghiệm của sự kiện "không lấy được bi đỏ" là bao nhiêu?', 'The marble goes back into the bag each time. What is the experimental probability of the event "the marble is not red"?'),
            options: [
              { text: q('0,30', '0.30'), feedback: q('Đó là của sự kiện lấy được bi đỏ. Con đọc lại tên sự kiện.', 'That is for taking a red marble. Read the event again.') },
              { text: q('0,45', '0.45'), feedback: q('Con mới tính bi xanh. Còn màu nào cũng không phải đỏ?', 'You counted only blue. Which other colour is not red?') },
              { text: q('0,70', '0.70'), correct: true, feedback: q('Đúng rồi. Bi xanh và bi vàng đều làm sự kiện này xảy ra.', 'Right. Both blue and yellow make this event happen.') },
              { text: q('0,28', '0.28'), feedback: q('Con đếm đúng số lần xảy ra rồi. Con xem lại đã lấy tất cả bao nhiêu lần.', 'You counted the times it happens correctly. Check how many times a marble was taken in all.') }
            ],
            explain: q('Không phải đỏ là xanh hoặc vàng: 18 + 10 = 28 lần. Lấy tất cả 12 + 18 + 10 = 40 lần. Vậy 28 : 40 = 0,70.', 'Not red means blue or yellow: 18 + 10 = 28 times. There were 12 + 18 + 10 = 40 in all. So 28 : 40 = 0.70.')
          },
          {
            id: 'm6ch-p5',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bình ghi: "Gieo xúc xắc 20 lần, ra mặt 6 chấm 24 lần. Xác suất thực nghiệm là 24 : 20 = 1,2." Bình sai từ đâu?', 'Binh writes: "I rolled a die 20 times. The 6 came up 24 times. The experimental probability is 24 : 20 = 1.2." Where did it go wrong?'),
            options: [
              { text: q('Gieo 20 lần thì mặt 6 không thể ra 24 lần', 'In 20 rolls, 6 cannot come up 24 times'), correct: true, feedback: q('Đúng rồi. Bình đã ghi nhầm ngay từ lúc đếm.', 'Right. Binh made the mistake while counting.') },
              { text: q('Bình phải lấy 20 : 24 thì mới được số bé hơn 1', 'He must do 20 : 24 to get below 1'), feedback: q('Đổi chỗ thì ra số bé hơn 1, nhưng 24 đâu phải là số lần gieo.', 'Swapping gives a number below 1, but 24 is not the number of rolls.') },
              { text: q('Bình chia sai, 24 : 20 không phải là 1,2', 'He divided wrongly; 24 : 20 is not 1.2'), feedback: q('Con thử lại 1,2 · 20. Phép chia không sai.', 'Check 1.2 · 20. The division is fine.') },
              { text: q('Bình gieo ít quá, phải gieo hơn 24 lần mới tính', 'Too few rolls; he needs more than 24'), feedback: q('Gieo ít vẫn tính được. Con so hai con số Bình đã ghi.', 'You can work it out with few rolls. Compare the two numbers he wrote.') }
            ],
            explain: q('Mỗi lần gieo chỉ ra một mặt, nên gieo 20 lần thì mặt 6 ra nhiều nhất 20 lần. Kết quả lớn hơn 1 là dấu hiệu đã đếm hoặc ghi nhầm.', 'Each roll shows one face, so in 20 rolls the 6 comes up at most 20 times. A result above 1 is a sign of a counting or writing mistake.')
          },
          {
            id: 'm6ch-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picTwoTables, alt: q('Bảng: Tú tung 120 lần, ra sấp 60 lần; Vũ tung 80 lần, ra sấp 38 lần.', 'Table: Tu tossed 120 times with 60 heads; Vu tossed 80 times with 38 heads.') },
            prompt: q('Tú và Vũ thay nhau tung một đồng xu, rồi gộp số liệu của hai bạn. Xác suất thực nghiệm ra mặt sấp là bao nhiêu?', 'Tu and Vu take turns with one coin, then put their data together. What is the experimental probability of heads?'),
            options: [
              { text: q('0,475', '0.475'), feedback: q('Con mới dùng số liệu của Vũ.', 'You used only Vu’s data.') },
              { text: q('0,49', '0.49'), correct: true, feedback: q('Đúng rồi. Con gộp cả số lần ra sấp lẫn số lần tung.', 'Right. You put together both the heads and the tosses.') },
              { text: q('0,50', '0.50'), feedback: q('Con mới dùng số liệu của Tú.', 'You used only Tu’s data.') },
              { text: q('0,975', '0.975'), feedback: q('Con cộng hai tỉ số với nhau. Nếu vậy thì gần như lần nào cũng ra sấp.', 'You added the two ratios. That would mean heads nearly every time.') }
            ],
            explain: q('Hai bạn ra sấp 60 + 38 = 98 lần, tung 120 + 80 = 200 lần. Vậy 98 : 200 = 0,49.', 'Together they got 60 + 38 = 98 heads in 120 + 80 = 200 tosses. So 98 : 200 = 0.49.')
          }
        ]
      },

      apply: {
        intro: q('Con số nào đáng tin, và nên chọn ai? Con dùng số lần thử để quyết định.', 'Which number can you trust, and whom should you choose? Use the trials to decide.'),
        figure: { svg: picCaps, alt: q('25 chiếc nắp chai đã tung, 11 chiếc nằm ngửa.', '25 tossed bottle caps, 11 open side up.') },
        mission: q('Cùng một người nhà tung một chiếc nắp chai 40 lần. Ghi bằng vạch đếm rồi tính xác suất thực nghiệm nắp nằm ngửa.', 'With someone at home, toss a bottle cap 40 times. Keep a tally, then work out the experimental probability that it lands open side up.'),
        questions: [
          {
            id: 'm6ch-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picScanner, alt: q('Máy quét chiếu tia sáng vào một tấm thẻ thư viện có mã vạch.', 'A scanner shining light on a library card with a barcode.') },
            prompt: q('Giả sử máy quét thẻ được thử 10 lần, lần nào cũng đọc được. Thử thêm 200 lần thì 6 lần không đọc được. Nên ghi xác suất đọc được thẻ là bao nhiêu?', 'Suppose a card scanner is tested 10 times and reads the card every time. In 200 more tests it fails 6 times. Which probability of reading a card should be written down?'),
            options: [
              { text: q('1,00', '1.00'), feedback: q('Số này chỉ dựa vào 10 lần thử đầu. Về sau đã có lúc máy không đọc được.', 'That uses only the first 10 tests. Later the scanner did fail.') },
              { text: q('0,94', '0.94'), feedback: q('Con lấy 100 trừ 6, nhưng đợt sau thử nhiều hơn 100 lần.', 'You took 6 from 100, but the second set had more than 100 tests.') },
              { text: q('0,97', '0.97'), correct: true, feedback: q('Đúng rồi. Con đã chọn đợt thử nhiều lần và tính số lần đọc được.', 'Right. You chose the larger set of tests and counted the successes.') },
              { text: q('0,985', '0.985'), feedback: q('Con lấy số ở giữa của hai đợt, như thể 10 lần cũng đáng tin bằng 200 lần.', 'You took the middle of the two sets, as if 10 tests told as much as 200.') }
            ],
            explain: q('Đợt 200 lần đáng tin hơn: đọc được 200 − 6 = 194 lần, 194 : 200 = 0,97. Gộp cả hai đợt thì được 204 : 210, cũng khoảng 0,97.', 'The set of 200 is more reliable: 200 − 6 = 194 successes, and 194 : 200 = 0.97. Both sets together give 204 : 210, also about 0.97.')
          },
          {
            id: 'm6ch-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picHoops, alt: q('Hai chiếc rổ: Nam ném 40 lần, trúng 31; Việt ném 50 lần, trúng 37.', 'Two hoops: Nam took 40 shots and 31 went in; Viet took 50 shots and 37 went in.') },
            prompt: q('Giả sử đội chọn bạn có xác suất thực nghiệm ném trúng cao hơn. Xác suất của bạn được chọn là bao nhiêu?', 'Suppose the team picks the player with the higher experimental probability of scoring. What is the probability of the chosen player?'),
            options: [
              { text: q('0,74', '0.74'), feedback: q('Bạn này trúng nhiều lần hơn, nhưng cũng ném nhiều hơn. Con tính nốt cho bạn kia.', 'This player scored more, but also shot more. Work out the other one too.') },
              { text: q('0,62', '0.62'), feedback: q('Con ghép số lần trúng của Nam với số lần ném của Việt.', 'You mixed Nam’s scores with Viet’s shots.') },
              { text: q('0,925', '0.925'), feedback: q('Con ghép số lần trúng của Việt với số lần ném của Nam.', 'You mixed Viet’s scores with Nam’s shots.') },
              { text: q('0,775', '0.775'), correct: true, feedback: q('Đúng rồi. Con so hai tỉ số chứ không so số lần trúng.', 'Right. You compared the ratios, not the number of scores.') }
            ],
            explain: q('Nam: 31 : 40 = 0,775. Việt: 37 : 50 = 0,74. Đội chọn Nam, dù Việt trúng nhiều lần hơn.', 'Nam: 31 : 40 = 0.775. Viet: 37 : 50 = 0.74. The team picks Nam, although Viet scored more times.')
          },
          {
            id: 'm6ch-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Con nghĩ ra luật cho trò chơi hai người với một con xúc xắc. Con kể các kết quả có thể, nói khi nào mỗi người được điểm, rồi nêu cách thử xem luật có công bằng không.', 'Invent rules for a game for two with one die. List the possible outcomes, say when each player scores, and explain how to test whether the rules are fair.'),
            points: [
              q('Kể đủ sáu mặt của xúc xắc, từ 1 đến 6 chấm', 'Lists all six faces, from 1 to 6 dots'),
              q('Nêu rõ sự kiện nào thì người thứ nhất được điểm, sự kiện nào thì người thứ hai được điểm', 'Says clearly which event scores for the first player and which for the second'),
              q('Có cách thử: gieo nhiều lần, ghi vạch đếm, rồi so hai xác suất thực nghiệm', 'Has a test: roll many times, keep a tally, then compare the two experimental probabilities')
            ],
            model: q('Xúc xắc có thể ra 1, 2, 3, 4, 5 hoặc 6 chấm. Ra 1, 2, 3 thì bạn An được điểm, ra 4, 5, 6 thì con được điểm. Con gieo thử 100 lần, ghi vạch đếm cho từng người rồi tính hai xác suất thực nghiệm. Nếu hai số gần nhau thì chưa thấy dấu hiệu luật thiên vị ai.', 'The die can show 1, 2, 3, 4, 5 or 6 dots. With 1, 2 or 3 An scores; with 4, 5 or 6 I score. I roll 100 times, keep a tally for each player and work out both experimental probabilities. If they are close, there is no sign that the rules favour anyone.'),
            explain: q('Nếu cho An được điểm với năm mặt, còn con chỉ một mặt, thì gieo nhiều lần sẽ thấy hai số chênh nhau rõ. Gieo vài lần thì chưa đủ để nói.', 'If An scored with five faces and you with only one, many rolls would show a clear gap. A few rolls would not be enough to tell.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-outcomes', front: q('Muốn kể các kết quả có thể, con dựa vào đâu?', 'How do you list the possible outcomes?'), back: q('Dựa vào vật đem thử: trong túi có gì, xúc xắc có mặt nào. Kết quả chưa ra lần nào vẫn phải kể.', 'Look at the thing you use: what is in the bag, which faces the die has. Outcomes that have not come up yet still count.'), figure: { svg: picBag, alt: q('Túi có ba quả bóng.', 'A bag with three balls.') } },
          { id: 'r-event', front: q('Gieo được mặt 4 chấm. Sự kiện "số chấm chia hết cho 3" có xảy ra không?', 'A die shows 4 dots. Does the event "the number of dots is divisible by 3" happen?'), back: q('Không, vì 4 không chia hết cho 3. Nó chỉ xảy ra khi ra mặt 3 hoặc mặt 6.', 'No, because 4 is not divisible by 3. It happens only with a 3 or a 6.'), figure: { svg: picEvent, alt: q('Các mặt xúc xắc chia thành hai ô.', 'The faces of a die in two boxes.') } },
          { id: 'r-formula', front: q('Tính xác suất thực nghiệm thế nào?', 'How do you work out experimental probability?'), back: q('Lấy số lần sự kiện xảy ra (k) chia cho số lần thử (n).', 'Divide the times the event happens (k) by the number of trials (n).'), figure: { svg: picRatio, alt: q('k trên n, ví dụ 11 trên 25.', 'k over n, for example 11 over 25.') } },
          { id: 'r-stable', front: q('Vì sao nên thử nhiều lần?', 'Why should you do many trials?'), back: q('Thử ít lần thì tỉ số dễ lệch nhiều. Thử nhiều lần thì tỉ số thường ít lệch hơn, dù không phải lần nào cũng thế.', 'With few trials the ratio can easily be far off. With many it is usually less far off, though not every single time.'), figure: { svg: picSpread, alt: q('Tỉ số của các bạn tung 10 lần và tung 200 lần.', 'Ratios of friends with 10 tosses and with 200 tosses.') } },
          { id: 'r-bounds', front: q('Con tính được xác suất thực nghiệm lớn hơn 1. Con làm gì?', 'You get an experimental probability above 1. What do you do?'), back: q('Kiểm lại số đã đếm. Số lần xảy ra không thể nhiều hơn số lần thử.', 'Check your counts. An event cannot happen more often than the number of trials.'), figure: { svg: picLine, alt: q('Đường thẳng từ 0 đến 1.', 'A line from 0 to 1.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
