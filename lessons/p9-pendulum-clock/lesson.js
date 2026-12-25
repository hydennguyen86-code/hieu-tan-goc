/* p9-pendulum-clock — Đồng hồ quả lắc chạy chậm
 * Liên môn: KHTN 9 (Bài 3: Cơ năng, con lắc đơn) × Toán 9 (Căn bậc hai).
 *
 * Số trong bài tính từ T = 2π√(L/g), g = 9,8 m/s²: 2π/√9,8 = 2,007 nên T ≈ 2√L (L: m, T: s), góc nhỏ, bỏ qua sức cản không khí.
 *   Góc nhỏ: chu kì đúng dài hơn công thức 0,03% ở 4°, 0,12% ở 8°, 0,19% ở 10°, 7,3% ở 60° (tích phân elliptic).
 *   Chậm 3 phút mỗi ngày: mỗi chu kì dài hơn 86400/86220 lần, L dài hơn 1,00418 lần; con lắc 1 m phải ngắn lại 4,2 mm.
 *   Câu a1: thanh thép 12·10⁻⁶ /K, lạnh đi 20 K: ΔL/L = 2,4·10⁻⁴, chu kì ngắn đi 1,2·10⁻⁴, tức nhanh thêm 86400 · 1,2·10⁻⁴ ≈ 10 s mỗi ngày
 *     (giả định: cả thanh cùng nhiệt độ, không có bộ phận bù nhiệt).
 *   Câu a4 (số giả sử): cột nước 20 cm, đổ nửa thì trọng tâm thấp đi 5 cm; L từ 0,40 m lên 0,45 m: 10 dao động 12,6 s rồi 13,4 s.
 * Nguồn (đọc ngày 2026-12-25):
 *   OpenStax, College Physics 2e, 16.4 The Simple Pendulum (chu kì theo L và g, không theo khối lượng; điều kiện góc nhỏ), đọc trích đoạn:
 *     https://openstax.org/books/college-physics-ap-courses-2e/pages/16-4-the-simple-pendulum
 *   UK Parliament, Great Clock facts (thêm một đồng xu cũ: nhanh 2/5 giây trong 24 giờ), đọc trích đoạn:
 *     https://www.parliament.uk/about/living-heritage/building/palace/big-ben/facts-figures/great-clock-facts/
 *   Wikipedia, Pendulum clock (đai ốc dưới quả lắc; bánh xe hồi đẩy quả lắc): https://en.wikipedia.org/wiki/Pendulum_clock
 *   Wikipedia, Gridiron pendulum (thép 11,5 ppm/°C, khoảng 0,5 s mỗi ngày cho mỗi °C), đọc trích đoạn: https://en.wikipedia.org/wiki/Gridiron_pendulum
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t;
  var INK = '#1e293b', PURPLE = '#6d28d9', AMBER = '#b45309', BLUE = '#1d4ed8', RED = '#b91c1c', SLATE = '#475569', BRASS = '#f59e0b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function same(x, y, s, fill, anchor) { return T(x, y, s, s, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function lab(x, y, vi, en, fill, anchor) { return T(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }

  /* Every pendulum is drawn with its true angle; lengths in one picture share one scale. */
  function at(px, py, len, deg) { var a = deg * Math.PI / 180; return { x: r1(px + len * Math.sin(a)), y: r1(py + len * Math.cos(a)) }; }
  function beam(px, py, half) { return '<line x1="' + (px - half) + '" y1="' + py + '" x2="' + (px + half) + '" y2="' + py + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>'; }
  function plumb(px, py, len) { return '<line x1="' + px + '" y1="' + py + '" x2="' + px + '" y2="' + (py + len) + '" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/>'; }
  function pend(px, py, len, deg, r, fill, ghost) {
    var b = at(px, py, len, deg);
    return '<g' + (ghost ? ' opacity="0.45"' : '') + '><line class="rod" x1="' + px + '" y1="' + py + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle class="bob" cx="' + b.x + '" cy="' + b.y + '" r="' + r + '" fill="' + (fill || BRASS) + '" stroke="' + INK + '" stroke-width="2.5"/></g>';
  }
  function arc(px, py, len, deg, color) {
    var a = at(px, py, len, -deg), b = at(px, py, len, deg);
    return '<path class="arc" d="M' + a.x + ',' + a.y + ' A' + len + ',' + len + ' 0 0 0 ' + b.x + ',' + b.y + '" fill="none" stroke="' + (color || RED) + '" stroke-width="5" stroke-linecap="round"/>';
  }
  function hand(cx, cy, r, deg, w) { var p = S.onCircle(cx, cy, r, deg); return '<line class="hand" x1="' + cx + '" y1="' + cy + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + INK + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
  function face(cx, cy, r) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 0; i < 12; i++) { var a = S.onCircle(cx, cy, r - 5, i * 30), b = S.onCircle(cx, cy, r - (i % 3 ? 10 : 15), i * 30); s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + SLATE + '" stroke-width="2.5"/>'; }
    return s;
  }
  /* Brass disc held by its nut: (x, y) is the centre of mass. */
  function disc(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + BRASS + '" stroke="' + AMBER + '" stroke-width="3"/>' +
      '<line x1="' + x + '" y1="' + (y + r) + '" x2="' + x + '" y2="' + (y + r + 22) + '" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect class="nut" x="' + (x - 12) + '" y="' + (y + r + 3) + '" width="24" height="11" rx="2" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>';
  }

  /* Hook: 8:57 on the clock, 9:00 on the phone; the nut under the disc with an open question. */
  function figHook() {
    return S.card('<rect x="42" y="14" width="156" height="272" rx="14" fill="#fde9c8" stroke="' + AMBER + '" stroke-width="3"/>' +
      '<rect x="66" y="136" width="108" height="138" rx="8" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>' +
      face(120, 76, 50) + hand(120, 76, 26, 268.5, 6) + hand(120, 76, 38, 342, 4) + '<circle cx="120" cy="76" r="4" fill="' + INK + '"/>' +
      '<line x1="120" y1="138" x2="120" y2="206" stroke="' + INK + '" stroke-width="4"/>' + disc(120, 216, 26) +
      '<rect x="250" y="24" width="96" height="124" rx="14" fill="' + INK + '"/><rect x="257" y="36" width="82" height="98" rx="6" fill="#ffffff"/>' + same(298, 93, '9:00') +
      S.arrow(272, 252, 272, 188, BLUE, 6) + S.arrow(324, 188, 324, 252, BLUE, 6) + same(298, 229, '?', BLUE), 300);
  }
  /* One full swing: A to B, then back to A. */
  function figSwing() {
    var x = 200, y = 24, L = 170, a = at(x, y, L, -10), b = at(x, y, L, 10);
    return S.card(beam(x, y, 50) + plumb(x, y, 186) + arc(x, y, L, 10) + pend(x, y, L, 10, 13, BRASS, true) + pend(x, y, L, -10, 13) +
      same(a.x - 32, a.y + 8, 'A') + same(b.x + 32, b.y + 8, 'B') +
      S.arrow(150, 230, 250, 230, BLUE) + S.arrow(250, 256, 150, 256, BLUE) + same(126, 238, '1', BLUE) + same(126, 264, '2', BLUE), 278);
  }
  /* L runs from the pivot to the centre of mass. */
  function figLength() {
    var x = 174, y = 24, L = 150;
    return S.card(beam(x, y, 50) + '<line class="rod" x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + L) + '" stroke="' + INK + '" stroke-width="4"/>' + disc(x, y + L, 36) +
      '<circle class="com" cx="' + x + '" cy="' + (y + L) + '" r="6" fill="' + RED + '"/>' +
      '<path class="span" d="M96,' + y + ' V' + (y + L) + ' M84,' + y + ' h24 M84,' + (y + L) + ' h24" fill="none" stroke="' + PURPLE + '" stroke-width="4"/>' + same(66, 107, 'L', PURPLE) +
      '<line x1="182" y1="174" x2="234" y2="156" stroke="' + RED + '" stroke-width="2"/>' + lab(300, 122, 'trọng tâm', 'centre of mass', RED) +
      '<line x1="188" y1="219" x2="232" y2="219" stroke="' + SLATE + '" stroke-width="2"/>' + lab(290, 224, 'đai ốc', 'nut', SLATE), 260);
  }
  /* Same length, one bob twice as heavy (radius × ∛2): twice the pull. */
  function figMass() {
    function one(x, r, pull, name) { var b = at(x, 24, 120, 8); return beam(x, 24, 40) + plumb(x, 24, 136) + pend(x, 24, 120, 8, r) + S.arrow(b.x, r1(b.y + r + 4), b.x, r1(b.y + r + 4 + pull), RED) + same(x - 44, 150, name); }
    return S.card(one(110, 12, 28, 'm') + one(290, 15.1, 56, '2m'), 236);
  }
  /* Same length, 5° and 10°: the second path is twice as long. */
  function figAngle() {
    function one(x, d) { var b = at(x, 24, 170, d); return beam(x, 24, 40) + plumb(x, 24, 184) + arc(x, 24, 170, d) + pend(x, 24, 170, d, 11) + same(b.x + 44, b.y + 8, d + '°', RED); }
    return S.card(one(100, 5) + one(270, 10), 226);
  }
  /* 1 m and 4 m, 45 px for 1 m, both at 10°: the second path is four times as long. */
  function figLong() {
    return S.card(beam(110, 24, 40) + plumb(110, 24, 60) + arc(110, 24, 45, 10) + pend(110, 24, 45, 10, 8) + same(110, 118, '1 m', PURPLE) +
      beam(270, 24, 40) + plumb(270, 24, 194) + arc(270, 24, 180, 10) + pend(270, 24, 180, 10, 8) + same(218, 118, '4 m', PURPLE), 232);
  }
  function figRule() {
    return S.card(beam(96, 24, 40) + plumb(96, 24, 182) + pend(96, 24, 170, 8, 12) +
      '<rect x="172" y="34" width="204" height="62" rx="12" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' + T(274, 74, 'T ≈ 2√L', 'T ≈ 2√L', { size: 28, weight: 800, fill: PURPLE }) +
      same(274, 140, 'L = 1 m') + same(274, 182, 'T ≈ 2 s'), 226);
  }
  /* Energy at the two ends and at the lowest point: full bars of potential (blue, striped edge) or kinetic (orange). */
  function figEnergy() {
    var x = 104, y = 24, L = 170, a = at(x, y, L, -10), b = at(x, y, L, 10);
    function bar(cx, fill, name) { return '<rect class="bar" x="' + (cx - 16) + '" y="40" width="32" height="96" rx="4" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"/>' + same(cx, 166, name); }
    return S.card(beam(x, y, 44) + pend(x, y, L, -10, 11, BRASS, true) + pend(x, y, L, 10, 11, BRASS, true) + pend(x, y, L, 0, 11) +
      same(a.x - 28, a.y + 8, 'A') + same(b.x + 28, b.y + 8, 'B') + same(x, 232, 'O') +
      bar(220, '#93c5fd', 'A') + bar(284, '#fb923c', 'O') + bar(348, '#93c5fd', 'B') +
      '<rect x="196" y="186" width="20" height="20" fill="#93c5fd" stroke="' + INK + '" stroke-width="2"/>' + lab(228, 203, 'thế năng', 'potential', INK, 'start') +
      '<rect x="196" y="236" width="20" height="20" fill="#fb923c" stroke="' + INK + '" stroke-width="2"/>' + lab(228, 253, 'động năng', 'kinetic', INK, 'start'), 290);
  }
  /* T = 2√L through 25 computed points: 130 px for 1 m, 58 px for 1 s. */
  function figGraph() {
    var X = 60, Y = 236, p = [];
    for (var i = 0; i <= 50; i++) { var l = 2.5 * i / 50; p.push(r1(X + 130 * l) + ',' + r1(Y - 58 * 2 * Math.sqrt(l))); }
    function px(l) { return r1(X + 130 * l); } function py(t) { return r1(Y - 58 * t); }
    function drop(l, t, c) { return '<path d="M' + px(l) + ',' + Y + ' V' + py(t) + ' H' + X + '" fill="none" stroke="' + c + '" stroke-width="2" stroke-dasharray="6 5"/>'; }
    var ticks = '';
    [1, 2, 3].forEach(function (t) { ticks += '<line x1="' + (X - 6) + '" y1="' + py(t) + '" x2="' + (X + 6) + '" y2="' + py(t) + '" stroke="' + INK + '" stroke-width="2.5"/>'; });
    return S.card('<path d="M' + X + ',22 V' + Y + ' H388" fill="none" stroke="' + INK + '" stroke-width="3"/>' + ticks + drop(1, 2, SLATE) + drop(2.25, 3, AMBER) +
      '<polyline class="curve" points="' + p.join(' ') + '" fill="none" stroke="' + PURPLE + '" stroke-width="4"/>' +
      '<circle class="pt" cx="' + px(1) + '" cy="' + py(2) + '" r="7" fill="' + PURPLE + '"/><circle class="pt" cx="' + px(2.25) + '" cy="' + py(3) + '" r="8" fill="' + BRASS + '" stroke="' + AMBER + '" stroke-width="3"/>' +
      same(36, py(1) + 8, '1') + same(36, py(2) + 8, '2') + same(36, py(3) + 8, '?', AMBER) + same(106, 36, 'T (s)', INK) + same(262, 222, 'L (m)', INK) +
      same(px(1), 264, '1') + lab(px(2.25), 264, '2,25', '2.25', AMBER), 298);
  }
  /* a4: the same bottle on the same string, full and half full (200 px for 1 m of string and bottle). */
  function figBottles() {
    function one(x, water) {
      var top = 88, h = 100;
      return beam(x, 24, 40) + '<line x1="' + x + '" y1="24" x2="' + x + '" y2="70" stroke="' + INK + '" stroke-width="3"/><rect x="' + (x - 9) + '" y="70" width="18" height="18" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<rect class="water" x="' + (x - 23) + '" y="' + (top + h - water) + '" width="46" height="' + water + '" fill="#60a5fa"/><rect class="bottle" x="' + (x - 23) + '" y="' + top + '" width="46" height="' + h + '" rx="6" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    }
    return S.card(one(110, 100) + one(290, 50) + S.arrow(172, 138, 228, 138), 206);
  }
  /* Summary: what changes T on the left, what does not on the right. */
  function figSummary() {
    return S.card('<rect x="10" y="10" width="184" height="266" rx="12" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/><rect x="206" y="10" width="184" height="266" rx="12" fill="#ffffff" stroke="' + SLATE + '" stroke-width="2.5"/>' +
      lab(102, 40, 'Đổi T', 'Changes T', PURPLE) + lab(298, 40, 'Không đổi T', 'T stays', SLATE) +
      beam(56, 82, 26) + pend(56, 82, 36, 8, 9) + beam(140, 82, 26) + pend(140, 82, 144, 8, 9) +
      beam(240, 82, 20) + pend(240, 82, 60, 5, 7) + beam(298, 82, 20) + pend(298, 82, 60, 5, 12) + beam(356, 82, 20) + pend(356, 82, 60, 10, 7) +
      same(56, 172, 'L', PURPLE) + same(110, 172, '4L', PURPLE) + lab(298, 190, 'khối lượng', 'mass') + lab(298, 236, 'góc nhỏ', 'small angle'), 286);
  }

  KL.registerLesson({
    id: 'p9-pendulum-clock',
    version: 2,
    minutes: 30,
    summary: q(
      'Đồng hồ quả lắc mỗi ngày chậm vài phút thì chỉnh ở đâu? Con lắc và căn bậc hai sẽ trả lời.',
      'A pendulum clock loses a few minutes a day. Where do you adjust it? Pendulums and square roots have the answer.'
    ),
    terms: [
      { vi: 'dao động', en: 'swing', note: q('một lần quả lắc đi rồi về đúng chỗ bắt đầu', 'one trip of the pendulum out and back to where it started') },
      { vi: 'chu kì T', en: 'period T', note: q('thời gian của một dao động, tính bằng giây (s)', 'the time for one swing, in seconds (s)') },
      { vi: 'chiều dài con lắc L', en: 'pendulum length L', note: q('khoảng cách từ điểm treo tới trọng tâm của quả nặng, tính bằng mét (m)', 'the distance from the pivot to the centre of mass of the bob, in metres (m)') },
      { vi: 'cộng hưởng', en: 'resonance', note: q('hiện tượng một vật dao động ngày càng rộng dù chỉ được tiếp sức nhẹ', 'when something swings wider and wider although each push is small') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Thí nghiệm con lắc đơn tự chế', en: 'A home-made simple pendulum experiment' }, url: 'https://www.youtube.com/watch?v=KXwUKv27F0k' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Thực hành khảo sát chu kì con lắc đơn', en: 'Investigating the period of a simple pendulum' }, url: 'https://www.youtube.com/watch?v=Dw21rx0cks8' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: Vì sao khối lượng không đổi chu kì con lắc', 'Search video: Simple pendulum period length vs mass (English)'), url: search('simple pendulum period length mass experiment physics') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: Nguyên lí đồng hồ quả lắc và cộng hưởng xích đu', 'Search video: Pendulum clock regulation and swing resonance (English)'), url: search('how pendulum clock works regulating nut resonance swing') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Mỗi ngày đồng hồ quả lắc nhà ông chạy chậm mất 3 phút. Dưới đĩa đồng của quả lắc có một đai ốc nhỏ đỡ lấy đĩa. Vặn đai ốc thì đĩa nhích lên hoặc nhích xuống.',
          'Grandpa’s pendulum clock loses 3 minutes every day. A small nut under the brass disc holds the disc up. Turning the nut moves the disc slightly up or down.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Đồng hồ quả lắc chỉ 8 giờ 57 phút, điện thoại ghi 9:00. Dưới đĩa đồng có một đai ốc, cạnh đó là mũi tên lên, mũi tên xuống và dấu hỏi.', 'The pendulum clock shows 8:57 while a phone says 9:00. A nut sits under the brass disc, next to an up arrow, a down arrow and a question mark.')
        },
        prompt: q('Muốn đồng hồ hết chạy chậm, con làm gì?', 'What would you do to stop the clock running slow?'),
        options: [
          { text: q('Vặn đai ốc cho đĩa đồng nhích lên', 'Turn the nut so the disc moves up') },
          { text: q('Vặn đai ốc cho đĩa đồng nhích xuống', 'Turn the nut so the disc moves down') },
          { text: q('Dán thêm kim loại cho đĩa nặng hơn', 'Add some metal to make the disc heavier') }
        ],
        answer: 0,
        reveal: q(
          'Phải nâng đĩa lên. Khi đó con lắc ngắn lại, mỗi lần đi rồi về tốn ít thời gian hơn nên kim chạy nhanh hơn. Với con lắc dài 1 m, chỉ cần nâng chừng 4 mm là bù đủ 3 phút.',
          'The disc must go up. The pendulum gets shorter, each trip out and back takes less time, so the hands move faster. For a 1 m pendulum, about 4 mm is enough to win back the 3 minutes.'
        )
      },
      explore: {
        intro: q(
          'Con đoán trước, rồi hai con lắc mới lắc thật. Thanh màu bên dưới cho biết 10 dao động mất bao lâu. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'Guess first, then the two pendulums really swing. The coloured bars show how long 10 swings take. Only your first guess counts.'
        ),
        widget: 'p9-pendulum-clock/pendulum-lab',
        tasks: [
          { id: 'predict-angle', auto: true, text: q('Ở trò So sánh, đoán đúng ngay lần đầu ở 4 cặp con lắc.', 'In the Compare game, get 4 pairs right on the first guess.') },
          { id: 'tune-length', auto: true, text: q('Ở trò Đoán thời gian, đoán đúng ngay lần đầu ở 4 con lắc.', 'In the Guess the time game, get 4 pendulums right on the first guess.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một dao động của con lắc', 'One swing of a pendulum'),
            items: [
              {
                svg: figSwing(),
                alt: q('Quả lắc đi từ A sang B theo mũi tên 1, rồi từ B về A theo mũi tên 2.', 'The bob goes from A to B along arrow 1, then from B back to A along arrow 2.'),
                text: q('Quả lắc đi từ A sang B rồi về A là một dao động. Thời gian đó là chu kì T.', 'From A to B and back to A is one swing. The time it takes is the period T.')
              },
              {
                svg: figLength(),
                alt: q('Đoạn L kéo từ điểm treo tới chấm đỏ ở giữa đĩa đồng. Đai ốc nằm ngay dưới đĩa.', 'The span L runs from the pivot to the red dot in the middle of the brass disc. The nut sits just below the disc.'),
                text: q('Chiều dài L tính từ điểm treo tới trọng tâm của quả nặng, không chỉ tính sợi dây.', 'Length L runs from the pivot to the centre of mass of the bob, not just along the string.')
              },
              {
                svg: figEnergy(),
                alt: q('Ở A và B, cột năng lượng toàn là thế năng. Ở O thấp nhất, cột năng lượng toàn là động năng.', 'At A and B the energy bar is all potential energy. At O, the lowest point, it is all kinetic energy.'),
                text: q('Đi xuống, thế năng đổi thành động năng. Đi lên, động năng lại đổi thành thế năng.', 'Going down, potential energy turns into kinetic energy. Going up, it turns back.')
              }
            ]
          },
          {
            type: 'chain',
            title: q('Điều gì làm chu kì đổi?', 'What changes the period?'),
            items: [
              {
                svg: figMass(),
                alt: q('Hai con lắc dài bằng nhau. Quả 2m chịu mũi tên lực dài gấp đôi quả m.', 'Two pendulums of equal length. The bob 2m has a force arrow twice as long as the bob m.'),
                text: q('Quả nặng gấp đôi bị kéo mạnh gấp đôi, nhưng cũng khó tăng tốc gấp đôi. Hai điều bù nhau.', 'A bob twice as heavy is pulled twice as hard, but is also twice as hard to speed up. The two cancel.')
              },
              {
                svg: figAngle(),
                alt: q('Hai con lắc dài bằng nhau, một con lắc lệch 5 độ, một con lắc lệch 10 độ với cung đi dài gấp đôi.', 'Two pendulums of equal length, one pulled 5 degrees aside, the other 10 degrees with a path twice as long.'),
                text: q('Lệch 10° thì đường đi dài gấp đôi lệch 5°, nhưng quả lắc cũng đi nhanh gần gấp đôi.', 'At 10° the path is twice as long as at 5°, but the bob also moves almost twice as fast.')
              },
              {
                svg: figLong(),
                alt: q('Con lắc 1 m và con lắc 4 m cùng lệch 10 độ. Cung đi của con lắc 4 m dài gấp 4.', 'A 1 m and a 4 m pendulum, both at 10 degrees. The path of the 4 m one is four times as long.'),
                text: q('Dây dài gấp 4 thì đường đi dài gấp 4. Quả lắc đi nhanh dần nên thời gian chỉ gấp 2.', 'A string 4 times as long gives a path 4 times as long. The bob keeps speeding up, so the time only doubles.')
              },
              {
                svg: figRule(),
                alt: q('Con lắc cạnh công thức T xấp xỉ 2 căn L. L bằng 1 m thì T xấp xỉ 2 s.', 'A pendulum beside the rule T is about 2 root L. When L is 1 m, T is about 2 s.'),
                text: q('Chu kì đi theo căn bậc hai của chiều dài: T ≈ 2√L, với L tính bằng mét, T tính bằng giây.', 'The period follows the square root of the length: T ≈ 2√L, with L in metres and T in seconds.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'T ≈ 2√L chỉ dùng trên Trái Đất, khi góc lệch không quá 10° và sức cản không khí rất nhỏ.',
              'Use T ≈ 2√L only on Earth, for angles up to 10°, and when air resistance is very small.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              '“Dây dài gấp đôi thì chu kì gấp đôi” là sai. Chu kì chỉ dài gấp √2, tức khoảng 1,4 lần.',
              '“Twice the length gives twice the period” is wrong. The period grows only √2 times, about 1.4.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9pc-w1',
              type: 'mcq',
              prompt: q('Hai con lắc cùng chiều dài. Quả gỗ 60 g được kéo lệch 4°, quả sắt 240 g được kéo lệch 8°, rồi thả cùng lúc. Quả nào về lại chỗ thả trước?', 'Two pendulums have the same length. A 60 g wooden bob is pulled 4° aside, a 240 g iron bob 8°. Both are released together. Which gets back to its start first?'),
              options: [
                { text: q('Hai quả về gần như cùng một lúc', 'Both get back at almost the same time'), correct: true, feedback: q('Khối lượng và góc nhỏ đều không làm chu kì đổi đáng kể.', 'Neither the mass nor a small angle changes the period noticeably.') },
                { text: q('Quả sắt về trước vì nó nặng hơn', 'The iron bob, because it is heavier'), feedback: q('Quả sắt bị kéo mạnh hơn thật, nhưng nó cũng khó tăng tốc hơn. Con xem lại hình hai quả m và 2m.', 'The iron bob is pulled harder, but it is also harder to speed up. Look again at the picture with m and 2m.') },
                { text: q('Quả gỗ về trước vì đường đi ngắn hơn', 'The wooden bob, because its path is shorter'), feedback: q('Đường của quả gỗ ngắn hơn, nhưng con đã so tốc độ của hai quả chưa?', 'Its path is shorter, but have you compared the two speeds?') },
                { text: q('Quả sắt về trước vì được thả từ chỗ cao hơn', 'The iron bob, because it starts from higher up'), feedback: q('Thả từ cao hơn thì đi nhanh hơn, nhưng đường đi cũng dài ra.', 'Starting higher makes it faster, but the path gets longer too.') }
              ],
              explain: q('Hai con lắc cùng L nên cùng chu kì. Ở góc nhỏ, đổi khối lượng hay góc lệch hầu như không đổi T.', 'Equal L means equal periods. At small angles, changing the mass or the angle hardly changes T.')
            }
          },
          {
            type: 'callout',
            kind: 'real',
            text: q(
              'Đồng hồ Big Ben ở Anh được chỉnh bằng đồng xu cũ. Đặt thêm một đồng lên trên quả lắc, trọng tâm nhích lên, mỗi ngày đồng hồ nhanh 0,4 s.',
              'Big Ben in London is adjusted with old coins. One more coin on top of the pendulum lifts its centre of mass, and the clock gains 0.4 s a day.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              '“Dán đồng xu vào đâu cũng làm đồng hồ nhanh lên” là sai. Dán đúng tâm đĩa thì trọng tâm vẫn ở chỗ cũ, L không đổi.',
              '“A coin stuck anywhere speeds the clock up” is wrong. Right at the centre of the disc, the centre of mass stays put and L does not change.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Khi thử con lắc, con dùng vật nhỏ và treo chỗ thấp, chắc. Không trèo lên ghế, không treo vào quạt, đèn hay dây điện.',
              'When you test a pendulum, use a small object and hang it low on something firm. Do not climb on a chair or use a fan, a lamp or a cable.'
            )
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Bên trái, hai con lắc dài L và 4L có chu kì khác nhau. Bên phải, đổi khối lượng hoặc đổi góc nhỏ thì chu kì không đổi.', 'On the left, pendulums of length L and 4L have different periods. On the right, changing the mass or a small angle leaves the period the same.')
        },
        keyPoints: [
          {
            svg: figRule(),
            alt: q('Con lắc cạnh công thức T xấp xỉ 2 căn L.', 'A pendulum beside the rule T is about 2 root L.'),
            text: q('Góc nhỏ, trên Trái Đất: T ≈ 2√L.', 'Small angle, on Earth: T ≈ 2√L.')
          },
          {
            svg: figMass(),
            alt: q('Hai con lắc dài bằng nhau, một quả nặng gấp đôi quả kia.', 'Two pendulums of equal length, one bob twice as heavy.'),
            text: q('Đổi khối lượng quả nặng thì chu kì không đổi.', 'Changing the mass of the bob does not change the period.')
          },
          {
            svg: figLength(),
            alt: q('L kéo từ điểm treo tới trọng tâm của đĩa đồng.', 'L runs from the pivot to the centre of mass of the disc.'),
            text: q('L tính từ điểm treo tới trọng tâm của quả nặng.', 'L runs from the pivot to the centre of mass of the bob.')
          },
          {
            svg: figLong(),
            alt: q('Con lắc 1 m và con lắc 4 m cùng lệch 10 độ.', 'A 1 m and a 4 m pendulum, both at 10 degrees.'),
            text: q('Muốn chu kì gấp đôi thì L phải gấp 4.', 'To double the period, L must be 4 times as long.')
          }
        ],
        links: [
          {
            lesson: 'p9-mechanical-energy',
            note: q('Xem lại động năng và thế năng đổi qua lại trong con lắc đơn.', 'See again how kinetic and potential energy trade places in a pendulum.')
          },
          {
            lesson: 'm9-square-roots',
            note: q('Xem lại căn bậc hai và cách bình phương hai vế.', 'See again square roots and squaring both sides.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9pc-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nam đo chu kì quả lắc đồng hồ. Quả lắc sang phải Nam đếm 1, sang trái đếm 2, cứ thế tới 10 thì hết 9 s. Nam ghi T = 0,9 s. Nam sai ở đâu?',
              'Nam times the pendulum of a clock. When it goes right he counts 1, left 2, and so on up to 10, in 9 s. He writes T = 0.9 s. What went wrong?'
            ),
            options: [
              { text: q('Nam đếm mỗi lượt sang bên là một dao động', 'He counted each one-way trip as a full swing'), correct: true, feedback: q('Đếm tới 10 mới được 5 lần đi rồi về, nên T = 9 : 5 = 1,8 s.', 'Counting to 10 gives only 5 trips out and back, so T = 9 ÷ 5 = 1.8 s.') },
              { text: q('Nam quên cân quả lắc trước khi tính chu kì', 'He forgot to weigh the bob before working out T'), feedback: q('Con xem lại xem khối lượng có mặt trong cách tính chu kì không.', 'Check whether the mass takes any part in working out the period.') },
              { text: q('Nam phải lấy 10 chia cho 9 chứ không phải 9 chia cho 10', 'He should divide 10 by 9, not 9 by 10'), feedback: q('10 : 9 cho số lần đếm trong mỗi giây, đó không phải là thời gian.', '10 ÷ 9 gives the counts in each second, which is not a time.') },
              { text: q('Nam đếm quá nhiều, chỉ nên đếm tới 1 rồi dừng', 'He counted too many, he should stop at 1'), feedback: q('Đếm nhiều lượt rồi chia không làm sai kết quả. Con xem lại Nam đếm cái gì.', 'Counting many and dividing does no harm. Look again at what he was counting.') }
            ],
            explain: q('Một dao động gồm cả lượt đi và lượt về. Nam đếm 10 lượt, tức 5 dao động, nên T = 9 : 5 = 1,8 s.', 'One full swing is a trip out and back. Ten one-way trips make 5 swings, so T = 9 ÷ 5 = 1.8 s.')
          },
          {
            id: 'p9pc-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Thợ làm đồng hồ cần một con lắc có chu kì đúng 1 s, lắc ở góc nhỏ. Theo T ≈ 2√L, chiều dài L là bao nhiêu mét?',
              'A clockmaker needs a pendulum with a period of exactly 1 s, swinging at a small angle. Using T ≈ 2√L, what is the length L in metres?'
            ),
            answer: 0.25,
            unit: q('m', 'm'),
            wrongFeedback: q('Con thay T = 1 vào công thức, tìm √L trước, rồi bình phương để ra L.', 'Put T = 1 into the rule, find √L first, then square it to get L.'),
            explain: q('1 = 2√L nên √L = 0,5 và L = 0,5² = 0,25 m, tức 25 cm.', '1 = 2√L, so √L = 0.5 and L = 0.5² = 0.25 m, which is 25 cm.')
          },
          {
            id: 'p9pc-p3',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figGraph(),
              alt: q('Đồ thị T theo L là đường cong thoải dần. Điểm L bằng 1 ứng với T bằng 2. Điểm L bằng 2,25 có T để dấu hỏi.', 'The graph of T against L is a curve that flattens out. L equal to 1 matches T equal to 2. At L equal to 2.25, T is a question mark.')
            },
            prompt: q(
              'Đồ thị vẽ T ≈ 2√L. Một xích đu có L = 2,25 m, tính từ điểm treo tới trọng tâm người ngồi, đang đung đưa ở góc nhỏ. Chu kì của xích đu là bao nhiêu?',
              'The graph shows T ≈ 2√L. A playground swing has L = 2.25 m from the pivot to the rider’s centre of mass and moves at a small angle. What is its period?'
            ),
            options: [
              { text: q('3,0 s', '3.0 s'), correct: true, feedback: q('√2,25 = 1,5 rồi nhân 2.', '√2.25 = 1.5, then times 2.') },
              { text: q('4,5 s', '4.5 s'), feedback: q('Con đã nhân 2 với chính L. Trong công thức, L nằm dưới dấu căn.', 'You multiplied 2 by L itself. In the rule, L is under the root sign.') },
              { text: q('5,1 s', '5.1 s'), feedback: q('Con đã bình phương L. Công thức cần phép tính ngược lại.', 'You squared L. The rule needs the opposite operation.') },
              { text: q('1,5 s', '1.5 s'), feedback: q('Đó mới là √L. Con so với điểm L = 1 trên đồ thị xem, chu kì ở đó đã hơn 1,5 s.', 'That is only √L. Compare with the point L = 1 on the graph: the period there is already more than 1.5 s.') }
            ],
            explain: q('√2,25 = 1,5 nên T ≈ 2 · 1,5 = 3,0 s. Trên đồ thị, điểm này nằm ngang vạch thứ ba.', '√2.25 = 1.5, so T ≈ 2 · 1.5 = 3.0 s. On the graph this point is level with the third mark.')
          },
          {
            id: 'p9pc-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Con lắc ở bảo tàng có chiều dài gấp 9 lần con lắc ở lớp con. Cả hai lắc ở góc nhỏ. Chu kì của con lắc bảo tàng thế nào so với con lắc ở lớp?',
              'A museum pendulum is 9 times as long as the one in your classroom. Both swing at small angles. How does the museum pendulum’s period compare?'
            ),
            options: [
              { text: q('Dài gấp 3 lần', '3 times as long'), correct: true, feedback: q('L gấp 9 thì √L gấp √9 = 3.', 'When L is 9 times larger, √L is √9 = 3 times larger.') },
              { text: q('Dài gấp 9 lần', '9 times as long'), feedback: q('Con thử lại với dây dài gấp 4. Chu kì khi đó có gấp 4 không?', 'Test it with a string 4 times as long. Was the period 4 times as long?') },
              { text: q('Dài gấp 4,5 lần', '4.5 times as long'), feedback: q('Con đã chia đôi số 9. Số 2 trong công thức có ở cả hai con lắc nên không làm tỉ số đổi.', 'You halved the 9. The 2 in the rule is there for both pendulums, so it does not change the ratio.') },
              { text: q('Ngắn đi 3 lần', '3 times shorter'), feedback: q('Con nghĩ lại xem dây dài hơn thì quả lắc lắc mau hơn hay thưa hơn.', 'Think again: does a longer string make the bob swing more often or less often?') }
            ],
            explain: q('Tỉ số hai chu kì là √(9L) : √L = √9 = 3.', 'The ratio of the periods is √(9L) : √L = √9 = 3.')
          },
          {
            id: 'p9pc-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Quả dọi của thợ xây treo trên một sợi dây dài, đung đưa nhẹ. Con bấm giờ được 10 dao động hết 24 s. Theo T ≈ 2√L, chiều dài L của con lắc này là bao nhiêu mét?',
              'A builder’s plumb bob hangs on a long string and sways gently. You time 10 full swings: 24 s. Using T ≈ 2√L, what is the length L of this pendulum in metres?'
            ),
            answer: 1.44,
            unit: q('m', 'm'),
            wrongFeedback: q('Con tìm thời gian của một dao động trước, rồi chia đôi để có √L. Bước cuối là bình phương.', 'Find the time of one swing first, then halve it to get √L. The last step is squaring.'),
            explain: q('T = 24 : 10 = 2,4 s nên √L = 1,2 và L = 1,2² = 1,44 m.', 'T = 24 ÷ 10 = 2.4 s, so √L = 1.2 and L = 1.2² = 1.44 m.')
          },
          {
            id: 'p9pc-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Quả lắc đồng hồ luôn gặp ma sát ở trục và sức cản không khí, vậy mà vẫn lắc đều suốt nhiều ngày. Nhờ đâu?',
              'A clock pendulum always meets friction at the pivot and air resistance, yet it swings steadily for days. How?'
            ),
            options: [
              { text: q('Dây cót hoặc quả tạ truyền thêm chút năng lượng ở mỗi dao động', 'A spring or a falling weight adds a little energy at each swing'), correct: true, feedback: q('Phần được thêm vừa bù phần cơ năng đã biến thành nhiệt.', 'The added energy makes up for what has turned into heat.') },
              { text: q('Đĩa đồng nặng nên cơ năng ban đầu đủ dùng cho nhiều ngày liền', 'The heavy disc starts with enough energy to last for many days'), feedback: q('Đĩa nặng thì tắt chậm hơn, nhưng cơ năng vẫn hụt dần. Con thử nghĩ khi quên lên dây cót.', 'A heavy disc dies down more slowly, but it still loses energy. Think of what happens when nobody winds the clock.') },
              { text: q('Lắc ở góc nhỏ thì ma sát và sức cản không khí không còn nữa', 'At a small angle, friction and air resistance are no longer there'), feedback: q('Ở góc nhỏ, quả lắc vẫn chạm vào trục và vẫn đẩy không khí ra hai bên.', 'At a small angle the pendulum still rubs at its pivot and still pushes air aside.') },
              { text: q('Thế năng và động năng đổi qua lại nên cơ năng không bao giờ hụt', 'Potential and kinetic energy trade places, so none is ever lost'), feedback: q('Điều này chỉ đúng khi không có ma sát. Đề bài nói gì về ma sát?', 'That is true only without friction. What does the question say about friction?') }
            ],
            explain: q('Ma sát làm cơ năng hụt dần. Bộ máy lấy năng lượng của dây cót, quả tạ hoặc pin để bù vào.', 'Friction drains mechanical energy. The clockwork uses energy from a spring, a weight or a battery to make up for it.')
          }
        ]
      },
      apply: {
        intro: q('Bây giờ con dùng con lắc để chỉnh đồng hồ, đẩy xích đu và đo những thứ không với tới.', 'Now use pendulums to adjust a clock, push a swing and measure things out of reach.'),
        questions: [
          {
            id: 'p9pc-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử mùa đông phòng lạnh đi 20 °C, thanh thép treo đĩa đồng co lại một chút. Đồng hồ sai khoảng 10 s mỗi ngày. Đồng hồ sai theo chiều nào, con chỉnh ra sao?',
              'Suppose a room gets 20 °C colder in winter and the steel rod holding the disc shrinks a little. The clock is off by about 10 s a day. Which way is it off, and how do you adjust it?'
            ),
            options: [
              { text: q('Đồng hồ chạy nhanh, cần hạ đĩa xuống', 'It runs fast, so lower the disc'), correct: true, feedback: q('Thanh ngắn lại thì T ngắn lại. Hạ đĩa để L dài về như cũ.', 'A shorter rod means a shorter T. Lowering the disc brings L back to what it was.') },
              { text: q('Đồng hồ chạy nhanh, cần nâng đĩa lên', 'It runs fast, so raise the disc'), feedback: q('Chiều sai con đoán đúng rồi. Con xem nâng đĩa thì L dài ra hay ngắn thêm.', 'You have the right kind of error. Now check whether raising the disc makes L longer or even shorter.') },
              { text: q('Đồng hồ chạy chậm, cần nâng đĩa lên', 'It runs slow, so raise the disc'), feedback: q('Cách chỉnh này hợp với đồng hồ chậm. Nhưng thanh co lại thì mỗi dao động lâu hơn hay mau hơn?', 'That would suit a slow clock. But when the rod shrinks, does each swing take more or less time?') },
              { text: q('Đồng hồ chạy chậm, cần hạ đĩa xuống', 'It runs slow, so lower the disc'), feedback: q('Con đi từng bước: thanh co lại thì L thế nào, rồi T thế nào?', 'Go step by step: the rod shrinks, so what happens to L, and then to T?') }
            ],
            explain: q('Thanh co lại, L giảm, T giảm nên đồng hồ chạy nhanh. Hạ đĩa xuống một chút thì L trở lại như cũ.', 'The rod shrinks, L drops, T drops, so the clock runs fast. Lowering the disc slightly restores L.')
          },
          {
            id: 'p9pc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Con đứng phía sau đẩy xích đu cho em, L = 1,96 m, góc nhỏ. Con chỉ đẩy nhẹ mà muốn em lên cao dần. Đẩy lúc nào thì hợp?',
              'You stand behind a swing and push your little sister, L = 1.96 m, small angle. You push gently but want her to go higher and higher. When should you push?'
            ),
            options: [
              { text: q('Cứ 2,8 s một lần, khi em bắt đầu đi ra xa', 'Every 2.8 s, as she starts to move away'), correct: true, feedback: q('T ≈ 2√1,96 = 2,8 s, và lực đẩy cùng chiều với chuyển động.', 'T ≈ 2√1.96 = 2.8 s, and the push goes the same way as the motion.') },
              { text: q('Cứ 2,8 s một lần, khi em đang lao về phía con', 'Every 2.8 s, while she is coming towards you'), feedback: q('Lúc đó em đang đi về phía con. Đẩy ngược chiều thì xích đu nhanh lên hay chậm lại?', 'At that moment she is moving towards you. Does a push against the motion speed the swing up or slow it down?') },
              { text: q('Cứ 1,4 s một lần, đẩy đều tay từ đầu tới cuối', 'Every 1.4 s, with the same steady push each time'), feedback: q('1,4 mới là √1,96. Con thay tiếp vào công thức.', '1.4 is only √1.96. Finish putting it into the rule.') },
              { text: q('Cứ 0,5 s một lần, càng nhiều cú đẩy càng tốt', 'Every 0.5 s, since more pushes are better'), feedback: q('Đẩy dày như vậy thì nhiều cú rơi vào lúc em đang quay về phía con.', 'With pushes that frequent, many of them land while she is coming back towards you.') }
            ],
            explain: q('T ≈ 2 · 1,4 = 2,8 s. Mỗi chu kì đẩy một lần, cùng chiều chuyển động, thì năng lượng cộng dồn. Đó là cộng hưởng. Nhớ dặn em ngồi yên, bám chắc hai tay.', 'T ≈ 2 · 1.4 = 2.8 s. One push per period, along the motion, keeps adding energy. That is resonance. Remind her to stay seated and hold on with both hands.')
          },
          {
            id: 'p9pc-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Một quả cầu trang trí treo cao, gió làm nó đung đưa nhẹ. Con đo chu kì rồi tính ra chiều dài dây. Tay bấm máy có thể lệch 0,2 s. Cách nào cho chiều dài sát nhất?',
              'A decorative ball hangs high up and sways gently in the wind. You time its period to work out the length. Your thumb may be off by 0.2 s. Which way gives the closest length?'
            ),
            options: [
              { text: q('Đo 1 dao động, đọc máy tới phần trăm giây', 'Time 1 swing and read hundredths of a second'), feedback: q('Máy đọc rất nhỏ, nhưng tay bấm vẫn lệch 0,2 s trong một chu kì chỉ vài giây.', 'The stopwatch is precise, but your thumb is still off by 0.2 s in a period of only a few seconds.') },
              { text: q('Đo liền 20 dao động rồi lấy thời gian chia cho 20', 'Time 20 swings in a row and divide the time by 20'), correct: true, feedback: q('0,2 s chia đều cho 20 chỉ còn 0,01 s ở mỗi chu kì.', '0.2 s shared among 20 swings leaves only 0.01 s in each period.') },
              { text: q('Chờ gió mạnh, quả cầu lệch 60° cho dễ đếm rồi đo', 'Wait for strong wind, so it swings 60° and is easy to count'), feedback: q('Con xem lại công thức T ≈ 2√L dùng được tới góc nào.', 'Check up to what angle the rule T ≈ 2√L can be used.') },
              { text: q('Nhờ hai bạn cùng đo 1 dao động rồi lấy số lớn hơn', 'Ask two friends to time 1 swing and take the larger number'), feedback: q('Số lớn hơn chưa chắc đúng hơn. Tay của bạn nào cũng có thể lệch 0,2 s.', 'The larger number is not always the better one. Either friend may be off by 0.2 s.') }
            ],
            explain: q('Độ lệch 0,2 s chỉ xảy ra ở lúc bấm, không tăng theo số dao động. Đo càng nhiều rồi chia thì phần lệch trong T càng nhỏ, L càng sát.', 'The 0.2 s slip comes only from pressing the button and does not grow with the number of swings. The more swings you share it among, the closer T and L get.')
          },
          {
            id: 'p9pc-a4',
            type: 'open',
            kind: 'explain',
            figure: {
              svg: figBottles(),
              alt: q('Cùng một chai treo trên cùng sợi dây, bên trái đầy nước, bên phải còn nửa chai.', 'The same bottle on the same string, full of water on the left and half full on the right.')
            },
            prompt: q(
              'Khoa treo chai đầy nước làm con lắc, 10 dao động hết 12,6 s. Đổ đi nửa chai, giữ nguyên dây, 10 dao động hết 13,4 s. Vì sao chai vơi lại lắc chậm hơn?',
              'Khoa hangs a full water bottle as a pendulum: 10 swings take 12.6 s. With half the water poured out and the same string, 10 swings take 13.4 s. Why does the half-full bottle swing more slowly?'
            ),
            points: [
              q('Nước còn lại nằm ở nửa dưới của chai nên trọng tâm thấp xuống.', 'The water left sits in the lower half of the bottle, so the centre of mass is lower.'),
              q('L tính từ điểm treo tới trọng tâm, nên L dài ra dù dây không đổi.', 'L runs from the pivot to the centre of mass, so L grows although the string is the same.'),
              q('Theo T ≈ 2√L, L dài ra thì chu kì dài ra. Chai nhẹ đi không phải là lí do.', 'By T ≈ 2√L, a longer L gives a longer period. The bottle being lighter is not the reason.')
            ],
            model: q(
              'Khi đổ nửa chai, nước còn lại nằm ở phía dưới nên trọng tâm thấp xuống. L tính tới trọng tâm nên dài ra, dù sợi dây vẫn thế. Theo T ≈ 2√L, chu kì dài hơn nên chai lắc chậm hơn. Khối lượng giảm không làm chu kì đổi.',
              'With half the water gone, what is left sits at the bottom, so the centre of mass is lower. L is measured to the centre of mass, so it grows although the string is the same. By T ≈ 2√L the period is longer and the bottle swings more slowly. The smaller mass does not change the period.'
            ),
            explain: q(
              'Bài đủ ba ý: trọng tâm thấp xuống, L dài ra, T dài ra theo √L.',
              'A full answer has three ideas: the centre of mass drops, L grows, and T grows with √L.'
            )
          }
        ],
        mission: q(
          'Con buộc một chiếc chìa khoá vào dây sao cho L = 64 cm rồi treo vào tay nắm cửa. Kéo lệch nhẹ, đo 10 dao động. Rút dây còn 16 cm, đoán trước rồi đo lại. Hai lần đo có đúng như con đoán không?',
          'Tie a key to a string so that L = 64 cm and hang it from a door handle. Pull it slightly aside and time 10 swings. Shorten L to 16 cm, predict first, then time it again. Do the results match your prediction?'
        )
      },
      review: {
        cards: [
          { id: 'p9pc-r1', front: q('Hệ thức gần đúng liên hệ chu kì T và chiều dài L của con lắc đơn (kèm điều kiện áp dụng)?', 'What is the approximate formula linking period T and length L (with its condition)?'), back: q('T ≈ 2√L (T tính bằng s, L bằng m), áp dụng ở góc lệch nhỏ (≤ 10°) trên bề mặt Trái Đất.', 'T ≈ 2√L (T in s, L in m), valid for small angles (≤ 10°) at Earth’s surface.') },
          { id: 'p9pc-r2', front: q('Tăng khối lượng quả nặng gấp đôi (giữ nguyên chiều dài) có làm đổi chu kì T không?', 'Does doubling bob mass (at fixed length) change period T?'), back: q('Không. Quả nặng gấp đôi bị kéo mạnh gấp đôi, nhưng cũng khó tăng tốc gấp đôi, nên hai điều bù nhau.', 'No. A bob twice as heavy is pulled twice as hard but is also twice as hard to speed up, so the two cancel.') },
          { id: 'p9pc-r3', front: q('Muốn chu kì T tăng gấp đôi thì phải thay đổi chiều dài L thế nào?', 'How must length L change to double period T?'), back: q('Tăng chiều dài L gấp 4 lần, vì √4 = 2 làm chu kì T tăng gấp đôi.', 'Multiply length L by 4, since √4 = 2 doubles the period.') },
          { id: 'p9pc-r4', front: q('Đồng hồ quả lắc chạy chậm mỗi ngày thì vặn đai ốc lên hay xuống?', 'If a pendulum clock runs slow each day, turn the nut up or down?'), back: q('Vặn lên để nâng quả lắc, rút ngắn chiều dài L làm chu kì T ngắn lại.', 'Turn it up to raise the bob, shortening L so period T decreases.') },
          { id: 'p9pc-r5', front: q('Vì sao nên bấm giờ 10 dao động rồi chia 10 thay vì chỉ đo 1 dao động?', 'Why time 10 swings and divide by 10 instead of timing 1 swing?'), back: q('Tay bấm máy luôn lệch một chút. Chia cho 10 thì phần lệch trong mỗi chu kì cũng nhỏ đi 10 lần.', 'Your thumb is always slightly off. Dividing by 10 makes the error in each period 10 times smaller.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
