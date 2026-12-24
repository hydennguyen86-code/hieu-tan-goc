/* p6-earth-moon-scale — Trái Đất và Mặt Trăng cách nhau bao xa?
 * Liên môn: KHTN 6 (Chương trình GDPT 2018 lớp 6: Mặt Trăng, Hệ Mặt Trời) × Toán 6 (Số thập phân, làm tròn, tỉ số).
 * Nguồn số liệu đã tra cứu ngày 24/12/2026:
 *   - NASA Moon Fact Sheet: https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html
 *   - NASA Earth Fact Sheet: https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html
 *   Đường kính trung bình Trái Đất ≈ 12 742 km (bán kính 6 371 km), Mặt Trăng ≈ 3 474 km (bán kính 1 737,4 km; tỉ số ≈ 0,2727 ≈ 0,27),
 *   Khoảng cách trung bình tâm–tâm ≈ 384 400 km (gấp ≈ 30,17 ≈ 30 lần đường kính Trái Đất; cận điểm ~363 300 km, viễn điểm ~405 500 km).
 * Vật mẫu của trò chơi: bóng bàn khoảng 4 cm, quả chanh khoảng 5,5 cm, quả cam khoảng 7,5 cm.
 * Nguồn thêm, đọc ngày 24/12/2026:
 *   - Cận điểm 363 300 km, viễn điểm 405 500 km: trang NASA Moon Fact Sheet ở trên. Bán kính xích đạo 6 378,137 km, cực 6 356,752 km
 *     (chênh khoảng 21 km): trang NASA Earth Fact Sheet ở trên.
 *   - Đo bằng laser sai cỡ vài xăng-ti-mét hoặc ít hơn: https://eclipse.gsfc.nasa.gov/help/ApolloLaser.html
 *   - Mặt Trời rộng gấp khoảng 400 lần và xa gấp khoảng 400 lần Mặt Trăng: https://spaceplace.nasa.gov/total-solar-eclipse/en/
 *   - Mặt Trời cách khoảng 150 triệu km: https://science.nasa.gov/sun/facts/ ; 150 000 000 : 300 000 = 500 giây, khoảng 8 phút.
 *   - Bóng đá số 5 chu vi 68 đến 70 cm, tức rộng khoảng 22 cm:
 *     https://www.thefa.com/-/media/files/thefaportal/governance-docs/laws-of-the-game/2022-23/law-2---the-ball.ashx
 *   - Bóng bàn rộng 40 mm: https://www.megaspin.net/rules/pdf/2007-2008/ittf-rules-2.pdf (luật ITTF, mục 2.3.1).
 * Mọi hình rộng 400, chữ VI và chữ dùng chung cỡ 23, chữ EN cỡ 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', SLATE = '#475569', BLUE = '#2563eb', NAVY = '#1d4ed8', VIOLET = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* ---------- hình: mọi quả và khoảng cách tính từ hai tỉ số thật ---------- */
  var SIZE = 3474 / 12742, DIST = 384400 / 12742;
  function r3(x) { return Math.round(x * 1000) / 1000; }
  /* nhãn cỡ 23; chữ EN cỡ 18, thấp hơn 24 */
  function T(x, y, vi, en, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: 23, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
  function ball(cx, cy, r, fill, more) { return '<circle cx="' + r3(cx) + '" cy="' + cy + '" r="' + r3(r) + '" fill="' + fill + '"' + (more || '') + '/>'; }
  function line(x1, y1, x2, y2, color, w, dash) { return '<line x1="' + r3(x1) + '" y1="' + y1 + '" x2="' + r3(x2) + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="8 6"' : '') + '/>'; }
  function ask(x, y) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="42" font-weight="800" fill="' + VIOLET + '">?</text>'; }
  var card = KL.svg.card;

  /* Mở bài: lớp 8 m = 360 đơn vị. Hai quả vẽ to cho dễ thấy; Mặt Trăng còn ở ngoài phòng. */
  var picHook = card(ball(330, 30, 10, SLATE) + T(308, 34, 'Mặt Trăng', 'the Moon', SLATE, 'end') +
    '<rect x="20" y="76" width="360" height="92" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3" data-role="room"/>' +
    ball(48, 122, 15, BLUE) + T(76, 130, '20 cm', '20 cm', INK, 'start') + ask(230, 137) +
    line(20, 190, 380, 190, SLATE, 3) + line(20, 182, 20, 198, SLATE, 3) + line(380, 182, 380, 198, SLATE, 3) + T(200, 222, 'lớp dài 8 m', '8 m classroom'), 260);
  var altHook = q('Lớp học dài 8 m, quả bóng Trái Đất 20 cm ở một đầu. Mặt Trăng còn để ngoài, chưa biết đặt ở đâu.', 'An 8 m classroom with a 20 cm Earth ball at one end. The Moon is still outside; its place is unknown.');

  /* Vì sao 1: bán kính 60 và 60 × 0,2726. */
  var picSize = card(ball(110, 84, 60, BLUE, ' data-body="earth"') + ball(292, 84, 60 * SIZE, SLATE, ' data-body="moon"') +
    T(110, 174, 'Trái Đất', 'Earth', NAVY) + T(292, 174, 'Mặt Trăng', 'the Moon', SLATE) +
    T(110, 232, '12 742 km', '12,742 km', NAVY) + T(292, 232, '3 474 km', '3,474 km', SLATE), 270);
  var altSize = q('Trái Đất và Mặt Trăng vẽ đúng tỉ lệ kích thước, 1 so với 0,27.', 'Earth and the Moon drawn to true size scale, 1 to 0.27.');

  /* Vì sao 2: Trái Đất rộng 11, tâm tới tâm 11 × 30,17. */
  var picDist = card(T(20, 34, 'Trái Đất', 'Earth', NAVY, 'start') + T(380, 34, 'Mặt Trăng', 'the Moon', SLATE, 'end') +
    ball(34, 86, 5.5, BLUE, ' data-body="earth"') + ball(34 + 11 * DIST, 86, 5.5 * SIZE, INK, ' data-body="moon"') + line(44, 86, 360, 86, SLATE, 2, true) +
    line(34, 110, 34 + 11 * DIST, 110, INK, 2.5) + line(34, 102, 34, 118, INK, 2.5) + line(34 + 11 * DIST, 102, 34 + 11 * DIST, 118, INK, 2.5) +
    T(200, 148, '384 400 km', '384,400 km') + T(200, 204, 'khoảng 30 lần Trái Đất', 'about 30 times Earth', NAVY), 242);
  var altDist = q('Trái Đất, Mặt Trăng và khoảng cách giữa chúng vẽ cùng một tỉ lệ.', 'Earth, the Moon and the distance between them, all at one scale.');

  /* Câu p4: quãng đường 360; 30 quả rộng 12; hàng dưới 5 quả rộng 12 × 0,2726. */
  function row(n, y, d, colors, tag) { var out = ''; for (var i = 0; i < n; i++) out += ball(20 + d / 2 + d * i, y, d / 2, colors[i % 2], ' data-row="' + tag + '"'); return out; }
  var picRow = card(T(200, 32, 'cỡ Trái Đất: khoảng 30 quả', 'Earth-sized: about 30', NAVY) + row(30, 82, 12, [BLUE, '#93c5fd'], 'earth') +
    line(20, 104, 20, 140, SLATE, 2) + line(380, 104, 380, 140, SLATE, 2) + row(5, 122, 12 * SIZE, [INK, '#94a3b8'], 'moon') + line(44, 122, 180, 122, SLATE, 2, true) + line(230, 122, 374, 122, SLATE, 2, true) + ask(205, 137) +
    T(200, 174, 'cỡ Mặt Trăng', 'Moon-sized', SLATE), 212);

  /* Tóm tắt: bán kính 40 và 40 × 0,2726; Trái Đất rộng 10, cách 10 × 30,17. */
  var picSummary = card(ball(68, 62, 40, BLUE, ' data-size="earth"') + ball(142, 62, 40 * SIZE, SLATE, ' data-size="moon"') + T(172, 58, 'khoảng 0,27 lần', 'about 0.27 times', INK, 'start') +
    line(20, 118, 380, 118, '#cbd5e1', 2) + ball(45, 146, 5, BLUE, ' data-dist="earth"') + line(54, 146, 340, 146, SLATE, 2, true) + ball(45 + 10 * DIST, 146, 5 * SIZE, INK, ' data-dist="moon"') +
    T(200, 184, 'cách khoảng 30 lần', 'about 30 times away') + line(20, 222, 380, 222, '#cbd5e1', 2) + T(200, 254, 'so với bề rộng Trái Đất', 'compared with Earth\'s width', NAVY), 292);


  KL.registerLesson({
    id: 'p6-earth-moon-scale',
    version: 4,
    minutes: 30,
    summary: q('Thu nhỏ Trái Đất thành quả bóng 20 cm thì Mặt Trăng to cỡ nào và phải đặt cách bao xa?', 'If Earth shrinks to a 20 cm ball, how big is the Moon and how far away must it be?'),
    terms: [
      { vi: 'tỉ lệ mô hình', en: 'model scale', note: q('độ dài trong mô hình so với độ dài thật', 'a length in the model compared with the real length') },
      { vi: 'đường kính trung bình', en: 'mean diameter', note: q('bề rộng của quả cầu đo qua tâm: Trái Đất 12 742 km, Mặt Trăng 3 474 km', 'the width of a ball through its centre: Earth 12,742 km, Moon 3,474 km') },
      { vi: 'khoảng cách trung bình tâm–tâm', en: 'mean center-to-center distance', note: q('đo từ tâm Trái Đất tới tâm Mặt Trăng, trung bình 384 400 km', 'from the centre of Earth to the centre of the Moon, 384,400 km on average') },
      { vi: 'hình minh họa không đúng tỉ lệ', en: 'not-to-scale diagram', note: q('hình vẽ gần lại hoặc to ra cho dễ nhìn', 'a picture drawn closer or bigger so that it is easy to see') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Trái Đất nhìn từ Mặt Trăng', en: 'Earth seen from the Moon' }, url: 'https://www.youtube.com/watch?v=VKOgo9pE0yc' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Các hành tinh có xếp vừa tới Mặt Trăng?', en: 'Do the planets fit between Earth and Moon?' }, url: 'https://www.youtube.com/watch?v=qxQXA8LV4Lg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('To scale: Earth and Moon distance (tiếng Anh)', 'To scale: Earth and Moon distance (English)'), url: search('earth moon distance to scale model classroom') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How far away is the Moon really? (tiếng Anh)', 'How far away is the Moon really? (English)'), url: search('how far away is the moon really scale science kids') }
    ],
    steps: {
      hook: {
        scenario: q('Lớp con dài 8 m. Nhóm con lấy quả bóng 20 cm làm Trái Đất, rồi làm thêm Mặt Trăng theo cùng một tỉ lệ.', 'Your classroom is 8 m long. Your team uses a 20 cm ball for Earth, then adds the Moon at the same scale.'),
        figure: { svg: picHook, alt: altHook },
        prompt: q('Phải đặt Mặt Trăng cách quả bóng khoảng bao xa?', 'About how far from the ball must the Moon be?'),
        options: [
          { text: q('Khoảng 20 cm, sát bên cạnh', 'About 20 cm, right beside it') },
          { text: q('Khoảng 6 m, gần hết lớp', 'About 6 m, most of the room') },
          { text: q('Khoảng 60 cm, một bước chân', 'About 60 cm, one step away') }
        ],
        answer: 1,
        reveal: q('Mặt Trăng cách Trái Đất khoảng 30 lần bề rộng Trái Đất. Với quả bóng 20 cm, khoảng cách là khoảng 6 m.', 'The Moon is about 30 Earth widths away. With a 20 cm ball, that is about 6 m.')
      },
      explore: {
        intro: q('Bước 1: chọn vật làm Mặt Trăng hợp với quả cầu Trái Đất. Bước 2: đổi cỡ Trái Đất, đoán mô hình vừa hay vượt phòng 8 m, rồi kiểm tra.', 'Step 1: pick an object for the Moon that matches the Earth ball. Step 2: change Earth\'s size, predict whether the model fits an 8 m room, then check.'),
        widget: 'p6-earth-moon-scale/scale-lab',
        tasks: [
          { id: 'predict-moon-ball', auto: true, text: q('Bước 1: đoán đúng ngay lần đầu vật làm Mặt Trăng cho **hai** cỡ Trái Đất khác nhau.', 'Step 1: pick the right Moon object on the first try for **two** different Earth sizes.') },
          { id: 'test-sizes', auto: true, text: q('Bước 2: đoán đúng ngay lần đầu ở 3 cỡ, có cỡ vừa phòng và có cỡ vượt phòng.', 'Step 2: predict 3 sizes right on the first try, with at least one that fits and one that does not.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai tỉ số: kích thước và khoảng cách', 'Two ratios: size and distance'),
            items: [
              {
                svg: picSize, alt: altSize,
                text: q('Mặt Trăng rộng 3 474 km, Trái Đất rộng 12 742 km. Mặt Trăng rộng khoảng **0,27 lần** Trái Đất, gần 1/4.', 'The Moon is 3,474 km wide and Earth 12,742 km. The Moon is about **0.27 times** as wide, nearly 1/4.')
              },
              {
                svg: picDist, alt: altDist,
                text: q('Từ tâm Trái Đất tới tâm Mặt Trăng trung bình 384 400 km, khoảng **30 lần** bề rộng Trái Đất.', 'From Earth\'s centre to the Moon\'s centre is 384,400 km on average, about **30 times** Earth\'s width.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q('Số 384 400 km là khoảng cách **trung bình**, đo từ tâm tới tâm, theo số liệu của NASA. Có ngày Mặt Trăng gần hơn, có ngày xa hơn.', 'The figure 384,400 km is a **mean** distance, centre to centre, from NASA data. On some days the Moon is nearer, on others farther.')
          },
          {
            type: 'check',
            question: {
              id: 'p6em-w1',
              type: 'mcq',
              prompt: q('Con vẽ Trái Đất rộng 3 cm trong vở. Muốn đúng tỉ lệ, phải vẽ Mặt Trăng cách khoảng bao xa?', 'You draw Earth 3 cm wide in a notebook. To keep the true scale, how far away must you draw the Moon?'),
              options: [
                { text: q('Khoảng 90 cm, ngoài trang vở', 'About 90 cm, off the page'), correct: true, feedback: q('3 × 30 = 90 cm, dài hơn cả quyển vở mở rộng.', '3 × 30 = 90 cm, longer than an open notebook.') },
                { text: q('Khoảng 9 cm, ngay trong trang vở', 'About 9 cm, still on the page'), feedback: q('9 cm mới gấp 3 lần Trái Đất. Con xem lại tỉ số khoảng cách.', '9 cm is only 3 times Earth\'s width. Look again at the distance ratio.') },
                { text: q('Khoảng 30 cm, dài hơn trang vở', 'About 30 cm, just past the page'), feedback: q('30 là số lần, không phải số xăng-ti-mét.', '30 is how many times, not how many centimetres.') },
                { text: q('Khoảng 0,8 cm, sát Trái Đất', 'About 0.8 cm, close to Earth'), feedback: q('Con đã dùng tỉ số kích thước. Đề hỏi khoảng cách.', 'You used the size ratio. The question asks for the distance.') }
              ],
              explain: q('Trang vở không đủ chỗ, nên hình trong sách thường vẽ hai thiên thể gần lại.', 'A page is too small, so book pictures usually draw the two closer together.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Mặt Trăng rộng khoảng 0,27 lần Trái Đất và cách khoảng 30 lần bề rộng Trái Đất.', 'The Moon is about 0.27 times as wide as Earth and about 30 Earth widths away.')
        },
        keyPoints: [
          { svg: picSize, alt: altSize, text: q('Mặt Trăng rộng khoảng 0,27 lần Trái Đất.', 'The Moon is about 0.27 times as wide as Earth.') },
          { svg: picDist, alt: altDist, text: q('Mặt Trăng cách khoảng 30 lần bề rộng Trái Đất.', 'The Moon is about 30 Earth widths away.') },
          { svg: picHook, alt: altHook, text: q('Đo chỗ bày trước, rồi mới chọn cỡ quả cầu.', 'Measure your space first, then choose the ball size.') }
        ],
        links: [
          {
            lesson: 'p6-moon',
            note: q('Bài Mặt Trăng vẽ hai thiên thể gần lại cho dễ nhìn. Bài này cho thấy khoảng cách thật.', 'The Moon lesson draws the two close together to be easy to see. This one shows the real distance.')
          },
          {
            lesson: 'm6-decimals',
            note: q('Nhân, chia với 0,27 rồi làm tròn là việc con đã học ở Toán 6.', 'Multiplying and dividing by 0.27, then rounding, comes from Maths 6.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p6em-p4',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picRow, alt: q('Hàng trên: 30 quả cỡ Trái Đất xếp kín quãng đường. Hàng dưới: mới xếp vài quả cỡ Mặt Trăng, còn dấu hỏi.', 'Top row: 30 Earth-sized balls fill the distance. Bottom row: only a few Moon-sized balls so far, and a question mark.') },
            prompt: q('Xếp quả cầu cỡ Trái Đất từ Trái Đất tới Mặt Trăng thì được khoảng 30 quả. Xếp quả cầu cỡ Mặt Trăng thì được khoảng bao nhiêu?', 'About 30 Earth-sized balls in a row would reach the Moon. About how many Moon-sized balls would it take?'),
            options: [
              { text: q('Khoảng 110 quả', 'About 110 balls'), correct: true, feedback: q('Mặt Trăng nhỏ hơn gần 4 lần nên cần nhiều hơn gần 4 lần: 30 : 0,27 ≈ 110.', 'The Moon is nearly 4 times narrower, so you need nearly 4 times as many: 30 ÷ 0.27 ≈ 110.') },
              { text: q('Khoảng 30 quả', 'About 30 balls'), feedback: q('Quả cầu nhỏ hơn thì cùng quãng đường cần nhiều hơn hay ít hơn?', 'If the balls are smaller, do you need more or fewer for the same distance?') },
              { text: q('Khoảng 8 quả', 'About 8 balls'), feedback: q('Con đã nhân với 0,27. Quả nhỏ hơn mà số quả lại ít đi, có hợp lí không?', 'You multiplied by 0.27. Smaller balls but fewer of them: does that make sense?') },
              { text: q('Khoảng 60 quả', 'About 60 balls'), feedback: q('60 đúng nếu Mặt Trăng rộng bằng nửa Trái Đất. Tỉ số thật là bao nhiêu?', '60 would be right if the Moon were half as wide as Earth. What is the real ratio?') }
            ],
            explain: q('Tính theo km: 384 400 : 3 474 ≈ 111 quả.', 'Using km: 384,400 ÷ 3,474 ≈ 111 balls.')
          },
          {
            id: 'p6em-p1',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Mô hình đúng tỉ lệ: Trái Đất 20 cm, Mặt Trăng 5,5 cm, cách nhau 6 m. Thay Trái Đất bằng quả bóng 40 cm thì phải đổi gì nữa?', 'A true-scale model: Earth 20 cm, Moon 5.5 cm, 6 m apart. If you swap Earth for a 40 cm ball, what else must change?'),
            options: [
              { text: q('Cả cỡ Mặt Trăng lẫn khoảng cách', 'Both the Moon\'s size and the distance'), correct: true, feedback: q('Trái Đất gấp đôi thì Mặt Trăng thành 11 cm và khoảng cách thành 12 m.', 'Earth doubles, so the Moon becomes 11 cm and the distance 12 m.') },
              { text: q('Chỉ khoảng cách giữa hai quả', 'Only the distance between the balls'), feedback: q('Khi ấy Mặt Trăng 5,5 cm so với Trái Đất 40 cm còn đúng tỉ số không?', 'Is a 5.5 cm Moon still the right ratio next to a 40 cm Earth?') },
              { text: q('Chỉ cỡ của quả làm Mặt Trăng', 'Only the size of the Moon ball'), feedback: q('6 m gấp mấy lần quả bóng 40 cm?', 'How many times the 40 cm ball is 6 m?') },
              { text: q('Không đổi gì, hai tỉ số vẫn đúng', 'Nothing, both ratios still hold'), feedback: q('Con tính lại hai tỉ số với Trái Đất 40 cm.', 'Work out both ratios again with a 40 cm Earth.') }
            ],
            explain: q('Trong một mô hình đúng tỉ lệ, mọi độ dài cùng tăng hoặc cùng giảm bấy nhiêu lần.', 'In a true-scale model, every length grows or shrinks by the same number of times.')
          },
          {
            id: 'p6em-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Minh lấy quả bóng 22 cm làm Trái Đất, quả 6 cm làm Mặt Trăng. Minh tính khoảng cách: 6 × 30 = 180 cm. Minh sai ở đâu?', 'Minh uses a 22 cm ball for Earth and a 6 cm ball for the Moon. He works out the distance: 6 × 30 = 180 cm. What is wrong?'),
            options: [
              { text: q('Phải lấy cỡ Trái Đất nhân 30', 'He should multiply Earth\'s size by 30'), correct: true, feedback: q('30 lần là so với đường kính Trái Đất: 22 × 30 = 660 cm.', 'The 30 times goes with Earth\'s diameter: 22 × 30 = 660 cm.') },
              { text: q('Phải lấy tổng cỡ hai quả nhân 30', 'He should multiply both sizes added by 30'), feedback: q('Con đọc lại: khoảng cách gấp 30 lần đường kính của thiên thể nào?', 'Read again: the distance is 30 times the diameter of which body?') },
              { text: q('Phải nhân 0,27 thay cho 30', 'He should use 0.27 instead of 30'), feedback: q('0,27 dùng để so hai đường kính, không dùng cho khoảng cách.', '0.27 compares the two diameters, not the distance.') },
              { text: q('Không sai, 180 cm là đúng tỉ lệ', 'Nothing: 180 cm is the right scale'), feedback: q('180 cm gấp mấy lần quả bóng 22 cm?', 'How many times the 22 cm ball is 180 cm?') }
            ],
            explain: q('Mỗi tỉ số phải đi với đúng số được so. Ở đây là đường kính Trái Đất.', 'Each ratio goes with the right base. Here it is Earth\'s diameter.')
          },
          {
            id: 'p6em-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Bảo tàng treo Trái Đất rộng 100 cm và Mặt Trăng cách đó 30 m. Mặt Trăng đúng tỉ lệ phải rộng khoảng bao nhiêu xăng-ti-mét?', 'A museum hangs a 100 cm wide Earth, with the Moon 30 m away. About how many centimetres wide must a true-scale Moon be?'),
            answer: 27,
            tolerance: 1,
            unit: q('cm', 'cm'),
            commonErrors: [
              { value: 25, feedback: q('"Gần 1/4" chỉ để ước nhanh. Con dùng tỉ số 0,27 cho sát hơn.', '"Nearly 1/4" is only a quick estimate. Use the ratio 0.27 to get closer.') },
              { value: 30, feedback: q('30 m là khoảng cách. Đề hỏi bề rộng của Mặt Trăng.', '30 m is the distance. The question asks how wide the Moon is.') },
              { value: 370, feedback: q('Mặt Trăng to hơn hay nhỏ hơn Trái Đất?', 'Is the Moon bigger or smaller than Earth?') }
            ],
            wrongFeedback: q('Chọn tỉ số dùng để so hai đường kính, rồi nhân với 100 cm.', 'Pick the ratio that compares the two diameters, then multiply it by 100 cm.'),
            explain: q('100 × 0,27 = 27 cm. Khoảng cách 30 m không cần dùng ở đây.', '100 × 0.27 = 27 cm. The 30 m distance is not needed here.')
          },
          {
            id: 'p6em-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Mặt Trời rộng gấp khoảng 400 lần Mặt Trăng. Vì sao từ Trái Đất ta thấy hai thiên thể to gần bằng nhau?', 'The Sun is about 400 times wider than the Moon. Why do they look nearly the same size from Earth?'),
            options: [
              { text: q('Mặt Trời cũng ở xa hơn khoảng 400 lần', 'The Sun is also about 400 times farther'), correct: true, feedback: q('Rộng hơn bao nhiêu lần mà cũng xa hơn bấy nhiêu lần thì trông to như nhau.', 'Wider and farther by about the same number of times, so it looks the same size.') },
              { text: q('Không khí làm Mặt Trăng trông to ra 400 lần', 'Air makes the Moon look 400 times bigger'), feedback: q('Nhà du hành ở ngoài khí quyển vẫn thấy hai thiên thể to gần bằng nhau.', 'Astronauts above the air still see them nearly the same size.') },
              { text: q('Mặt Trời chỉ xa hơn Mặt Trăng khoảng 2 lần', 'The Sun is only about twice as far'), feedback: q('Nếu chỉ xa gấp 2 lần, vật rộng gấp 400 lần trông sẽ to hơn hay bằng?', 'If it were only twice as far, would something 400 times wider look bigger or the same?') },
              { text: q('Hai thiên thể cách ta xa bằng nhau', 'Both are the same distance from us'), feedback: q('Cách ta xa bằng nhau thì vật rộng hơn trông thế nào?', 'At the same distance, how does the wider one look?') }
            ],
            explain: q('Vật càng xa trông càng nhỏ. Không bao giờ nhìn thẳng vào Mặt Trời để so.', 'The farther something is, the smaller it looks. Never look straight at the Sun to compare.')
          },
          {
            id: 'p6em-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trong một tháng, lúc gần nhất Mặt Trăng cách ta khoảng 363 300 km, lúc xa nhất khoảng 405 500 km. Vì sao?', 'Within a month, the Moon is about 363,300 km away at its nearest and 405,500 km at its farthest. Why?'),
            options: [
              { text: q('Đường đi của Mặt Trăng hơi dẹt, không tròn đều', 'The Moon\'s path is slightly flattened, not a perfect circle'), correct: true, feedback: q('Đường đi hơi dẹt nên mỗi vòng có lúc lại gần, có lúc ra xa.', 'On a slightly flattened path it comes nearer and goes farther on every lap.') },
              { text: q('Mặt Trăng lại gần vào mùa đông, ra xa vào mùa hè', 'The Moon comes closer in winter and moves away in summer'), feedback: q('Đề nói cả hai lúc đều nằm trong một tháng.', 'The question says both happen within one month.') },
              { text: q('Trái Đất hơi dẹt ở hai cực', 'Earth is slightly flat at the poles'), feedback: q('Chỗ dẹt của Trái Đất chỉ khoảng 21 km. Hai số trong đề lệch nhau bao nhiêu?', 'Earth is flattened by only about 21 km. How far apart are the two numbers in the question?') },
              { text: q('Máy đo khoảng cách còn sai nhiều', 'Distance measurements are still far off'), feedback: q('Tia laser đo được khoảng cách này sai chưa tới một mét. Số thay đổi là thật.', 'Lasers measure this distance to well under a metre. The change is real.') }
            ],
            explain: q('Đường đi ấy gọi là hình elip. 384 400 km là khoảng cách trung bình.', 'That path is called an ellipse. 384,400 km is the mean distance.')
          }
        ]
      },
      apply: {
        intro: q('Dùng hai tỉ số 0,27 và 30 để chọn đồ vật và kiểm mô hình.', 'Use the two ratios, 0.27 and 30, to choose objects and check models.'),
        questions: [
          {
            id: 'p6em-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Bàn học dài 1,2 m. Con bày mô hình đúng tỉ lệ cả cỡ lẫn khoảng cách. Trái Đất rộng nhất khoảng bao nhiêu?', 'Your desk is 1.2 m long. You set out a model true to scale in size and distance. About how wide can Earth be at most?'),
            options: [
              { text: q('Khoảng 4 cm, cỡ quả bóng bàn', 'About 4 cm, like a ping-pong ball'), correct: true, feedback: q('4 × 30 = 120 cm, vừa đúng chiều dài bàn.', '4 × 30 = 120 cm, just the length of the desk.') },
              { text: q('Khoảng 12 cm, cỡ quả bưởi nhỏ', 'About 12 cm, like a small pomelo'), feedback: q('Con thử nhân 12 cm với 30 rồi so với chiều dài bàn.', 'Multiply 12 cm by 30 and compare it with the desk.') },
              { text: q('Khoảng 22 cm, cỡ quả bóng đá', 'About 22 cm, like a football'), feedback: q('Quả này đặt vừa bàn. Nhưng Mặt Trăng phải cách nó bao xa?', 'This ball fits on the desk. But how far away must the Moon be?') },
              { text: q('Khoảng 32 cm, cỡ quả địa cầu', 'About 32 cm, like a school globe'), feedback: q('Con đã nhân 120 với 0,27. Tỉ số đó để so kích thước, không so khoảng cách.', 'You multiplied 120 by 0.27. That ratio compares sizes, not distance.') }
            ],
            explain: q('Khoảng cách gấp khoảng 30 lần Trái Đất, nên lấy 120 cm chia 30.', 'The distance is about 30 times Earth\'s width, so divide 120 cm by 30.')
          },
          {
            id: 'p6em-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Hoa lấy viên bi 2 cm làm Mặt Trăng. Vật nào gần đúng cỡ Trái Đất nhất?', 'Hoa uses a 2 cm marble as the Moon. Which object is closest to the right size for Earth?'),
            options: [
              { text: q('Quả cam, khoảng 7,5 cm', 'An orange, about 7.5 cm'), correct: true, feedback: q('2 : 0,27 ≈ 7,4 cm.', '2 ÷ 0.27 ≈ 7.4 cm.') },
              { text: q('Quả bóng bàn, khoảng 4 cm', 'A ping-pong ball, about 4 cm'), feedback: q('Quả này chỉ gấp đôi viên bi. Trái Đất rộng gấp mấy lần Mặt Trăng?', 'This is only twice the marble. How many times wider than the Moon is Earth?') },
              { text: q('Quả bóng bãi biển, khoảng 60 cm', 'A beach ball, about 60 cm'), feedback: q('Con đã nhân với 30. Tỉ số ấy để tính gì?', 'You multiplied by 30. What is that ratio for?') },
              { text: q('Hạt đậu, khoảng 0,5 cm', 'A pea, about 0.5 cm'), feedback: q('Trái Đất phải to hơn hay nhỏ hơn viên bi?', 'Should Earth be bigger or smaller than the marble?') }
            ],
            explain: q('Mặt Trăng bằng khoảng 0,27 lần Trái Đất, nên Trái Đất gấp khoảng 3,7 lần Mặt Trăng.', 'The Moon is about 0.27 times Earth\'s width, so Earth is about 3.7 times the Moon\'s.')
          },
          {
            id: 'p6em-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Mặt Trăng cách ta khoảng 384 400 km, sóng vô tuyến đi khoảng 300 000 km mỗi giây. Người trên đó hỏi, Trái Đất trả lời ngay. Bao lâu sau mới nghe được?', 'The Moon is about 384,400 km away and radio waves go about 300,000 km each second. Someone there asks a question and Earth answers at once. How long until they hear it?'),
            options: [
              { text: q('Khoảng 2,6 giây', 'About 2.6 seconds'), correct: true, feedback: q('Câu hỏi đi khoảng 1,3 giây, câu trả lời về khoảng 1,3 giây.', 'The question takes about 1.3 s, and the answer another 1.3 s.') },
              { text: q('Khoảng 1,3 giây', 'About 1.3 seconds'), feedback: q('Con mới tính một chiều. Câu trả lời còn phải đi đâu nữa?', 'That is one way only. Where does the answer still have to go?') },
              { text: q('Khoảng 0,8 giây', 'About 0.8 seconds'), feedback: q('Con đã chia ngược. Sóng đi 300 000 km trong 1 giây, quãng đường này dài hơn hay ngắn hơn?', 'You divided the wrong way round. Radio goes 300,000 km in 1 second. Is this distance longer or shorter?') },
              { text: q('Khoảng 8 phút', 'About 8 minutes'), feedback: q('8 phút là thời gian ánh sáng đi từ Mặt Trời tới ta.', '8 minutes is how long light takes from the Sun to us.') }
            ],
            explain: q('384 400 : 300 000 ≈ 1,3 giây cho một chiều, cả đi lẫn về khoảng 2,6 giây.', '384,400 ÷ 300,000 ≈ 1.3 s one way, so about 2.6 s there and back.')
          },
          {
            id: 'p6em-a4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Áp phích vẽ Trái Đất rộng 10 cm, Mặt Trăng rộng 5 cm, cách nhau 3 m. Muốn đúng tỉ lệ thì phải sửa gì?', 'A poster shows Earth 10 cm wide and the Moon 5 cm wide, 3 m apart. What must change to make it true to scale?'),
            options: [
              { text: q('Chỉ sửa cỡ Mặt Trăng', 'Only the Moon\'s size'), correct: true, feedback: q('Khoảng cách 300 cm gấp 30 lần 10 cm là đúng. Mặt Trăng phải rộng khoảng 2,7 cm.', '300 cm is 30 times 10 cm, so the distance is right. The Moon should be about 2.7 cm wide.') },
              { text: q('Chỉ sửa khoảng cách', 'Only the distance'), feedback: q('3 m là bao nhiêu xăng-ti-mét? Gấp mấy lần Trái Đất trên áp phích?', 'How many centimetres is 3 m? How many times the poster\'s Earth is that?') },
              { text: q('Sửa cả cỡ Mặt Trăng lẫn khoảng cách', 'Both the Moon\'s size and the distance'), feedback: q('Con kiểm từng tỉ số một. Có một tỉ số đã đúng.', 'Check the ratios one at a time. One of them is already right.') },
              { text: q('Không phải sửa gì', 'Nothing at all'), feedback: q('5 cm so với 10 cm là một nửa. Mặt Trăng thật thế nào?', '5 cm is half of 10 cm. What about the real Moon?') }
            ],
            explain: q('Phải kiểm riêng hai tỉ số: cỡ khoảng 0,27 lần, khoảng cách khoảng 30 lần.', 'Check two ratios separately: size about 0.27 times, distance about 30 times.')
          }
        ],
        mission: q('Lấy quả bóng khoảng 20 cm làm Trái Đất, quả chanh khoảng 5,5 cm làm Mặt Trăng. Đo khoảng 6 m trong sân, không ra lòng đường, rồi đặt hai quả ở hai đầu.', 'Use a ball about 20 cm wide for Earth and a lime about 5.5 cm wide for the Moon. Measure about 6 m in a yard, never on the road, and put one at each end.')
      },
      review: {
        cards: [
          { id: 'p6em-r1', front: q('Mặt Trăng rộng khoảng bao nhiêu lần Trái Đất?', 'About how many times as wide as Earth is the Moon?'), back: q('Khoảng 0,27 lần, gần 1/4.', 'About 0.27 times, nearly 1/4.') },
          { id: 'p6em-r2', front: q('Mặt Trăng cách Trái Đất khoảng bao nhiêu lần bề rộng Trái Đất?', 'About how many Earth widths away is the Moon?'), back: q('Khoảng 30 lần, đo từ tâm tới tâm.', 'About 30, measured centre to centre.') },
          { id: 'p6em-r3', front: q('Trái Đất là quả bóng 10 cm. Mặt Trăng rộng bao nhiêu, cách bao xa?', 'Earth is a 10 cm ball. How wide is the Moon and how far away?'), back: q('Rộng khoảng 2,7 cm, cách khoảng 3 m.', 'About 2.7 cm wide and about 3 m away.') },
          { id: 'p6em-r4', front: q('Vì sao hình trong sách thường vẽ Mặt Trăng gần Trái Đất hơn thật?', 'Why do book pictures usually draw the Moon closer to Earth than it is?'), back: q('Vẽ đúng khoảng cách thì hai thiên thể chỉ còn là chấm nhỏ.', 'At the true distance, both would shrink to small dots.') },
          { id: 'p6em-r5', front: q('Mặt Trăng có luôn cách Trái Đất đúng một số không?', 'Is the Moon always the same distance from Earth?'), back: q('Không. Đường đi của Mặt Trăng là hình elip nên có lúc gần, có lúc xa. 384 400 km là trung bình.', 'No. The Moon\'s path is an ellipse, so it is sometimes nearer, sometimes farther. 384,400 km is the mean.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
