/* b8-fish-count - Hồ có bao nhiêu con cá? Bắt, đánh dấu, thả rồi bắt lại (Liên môn KHTN 8 Quần thể x Toán 8 Xác suất thực nghiệm).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT),
 * SGK Kết nối tri thức KHTN 8 (Bài 42: Quần thể sinh vật) & Toán 8 Tập 2 (Bài 32: Xác suất thực nghiệm).
 * Mark-recapture method: Lincoln-Petersen estimator (Petersen, 1896; Lincoln, 1930, USDA Circular 118).
 * Sources read 24/12/2026: https://en.wikipedia.org/wiki/Mark_and_recapture (method and conditions). The direction of each error
 * (lost marks, heavy marks, fish not yet mixed) follows from N = M x n / m itself.
 * All school-pond counts and stocking scenarios are assumed illustrative numbers (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card;
  var K = '#334155', INK = '#0f172a', BLUE = '#0369a1', GREEN = '#15803d', BROWN = '#92400e', ORANGE = '#c2410c', VIOLET = '#7c3aed', RED = '#b91c1c';
  function label(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return label(x, y, s, s, fill, anchor, size || 22); }   // one text for both languages
  function path(d, fill, stroke, w, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function line(x1, y1, x2, y2, stroke, w, extra) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function circle(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, a, b, fill, stroke, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function at(x, y, k, inner, flip) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (flip ? -k : k) + ',' + k + ')">' + inner + '</g>'; }
  function fish(c, mark) { c = c || '#0284c7'; return path('M18,0L32,-10V10Z', c, K, 1.5) + oval(0, 0, 21, 11, c, K) + circle(-12, -3, 2.4, '#fff') + (mark ? circle(4, -1, 6, '#f97316', '#fff', 2) : ''); }
  function shoal(list, k) { return list.map(function (p) { return at(p[0], p[1], k, fish(p[3] || BLUE, p[2]), p[4]); }).join(''); }   // [x, y, marked, colour, flipped]

  /* Hook: a pond whose number is unknown, and one haul */
  var figHook = card(path('M12,40Q50,30 90,40Q130,50 170,40Q195,34 220,40V170H12Z', '#7dd3fc', BLUE, 2.5) +
    shoal([[50, 74], [120, 66, 0, '#0e7490', 1], [180, 92], [74, 116, 0, '#0e7490', 1], [140, 132], [52, 152, 0, '#0e7490', 1], [190, 146]], 0.7) +
    path('M250,40Q256,150 318,152Q380,150 386,40Z', '#fff7ed', ORANGE, 4) + path('M268,60L372,130M368,60L266,128M318,44V150M256,84H380M264,116H372', 'none', '#fdba74', 1.5) +
    shoal([[292, 74], [344, 70], [300, 102], [350, 106], [320, 128]], 0.6) +
    label(116, 196, 'Cả ao: ? con', 'Whole pond: ?', BLUE) + label(312, 196, 'Mẻ lưới: 50', 'One haul: 50', ORANGE), 228);

  var picMarkSteps = card(line(200, 14, 200, 210, '#cbd5e1', 2.5) + rect(14, 30, 172, 96, '#bae6fd', BLUE) + shoal([[52, 56, 1], [120, 52, 1], [60, 98, 1], [138, 98, 1]], 0.8) +
    label(100, 152, 'Lần 1: đánh dấu', 'Round 1: mark', ORANGE) + same(100, 206, 'M', ORANGE, 24) +
    rect(214, 30, 172, 96, '#fff7ed', ORANGE) + shoal([[250, 56, 1], [330, 54], [248, 98], [334, 98]], 0.8) +
    label(300, 152, 'Lần 2: bắt lại', 'Round 2: recatch', BLUE) + same(300, 206, 'n,  m', BLUE, 24), 222);

  /* Conditions: a closed pond, small light marks. It does not say what happens if you do not wait (b8fc-p1). */
  var picClosedPond = card(rect(8, 14, 384, 132, '#a3e635', '#4d7c0f', 14) + oval(200, 80, 164, 54, '#7dd3fc', BLUE, 3) +
    shoal([[120, 64, 1], [210, 54], [286, 82], [150, 106], [236, 104, 1]], 0.8) + label(200, 176, 'Ao kín, dấu nhỏ và nhẹ', 'Closed pond, small light marks', GREEN), 210);

  /* b8fc-p1: marked fish are still bunched on the left, the net is pulled on the right (1 marked fish in 5) */
  var figConnect = card(rect(10, 14, 380, 132, '#bae6fd', BLUE, 16) + shoal([[48, 48, 1], [92, 40, 1], [50, 84, 1], [96, 78, 1], [60, 116, 1], [106, 114, 1], [166, 58], [208, 112], [236, 44], [250, 90]], 0.75) +
    path('M284,28Q288,132 332,134Q378,132 382,28Z', '#fff7ed', ORANGE, 3) + shoal([[312, 48], [354, 46], [314, 78, 1], [354, 78], [332, 108]], 0.6) +
    label(94, 176, 'Vừa thả', 'Just released', ORANGE) + label(330, 176, 'Kéo lưới', 'Net haul', BLUE), 210);

  /* Apply: pond 2 (assumed) */
  var figApply = card(label(200, 30, 'Ao số 2 (giả sử)', 'Pond 2 (assumed)', INK) + rect(14, 66, 172, 84, '#bae6fd', BLUE) + shoal([[50, 90, 1], [120, 86, 1], [68, 126, 1], [140, 124, 1]], 0.75) +
    path('M214,66Q218,150 300,152Q382,150 386,66Z', '#fff7ed', ORANGE, 3) + shoal([[252, 88, 1], [304, 86], [352, 88], [274, 122], [328, 122]], 0.7) +
    label(100, 178, 'Lần 1', 'Round 1', ORANGE) + same(100, 232, 'M = 60', ORANGE, 23) + label(300, 178, 'Lần 2', 'Round 2', BLUE) + same(300, 232, 'n = 80,  m = 12', BLUE, 23) +
    label(200, 264, 'Nên nuôi nhiều nhất 350 con', 'Keep at most 350 fish', GREEN), 300);

  var figMap = card(rect(12, 20, 112, 74, '#bae6fd', BLUE, 10) + shoal([[52, 44, 1], [80, 74, 1]], 0.7) + S.arrow(130, 56, 152, 56, K, 4) +
    rect(158, 20, 112, 74, '#bae6fd', BLUE, 10) + shoal([[192, 40, 1], [236, 46], [190, 74], [238, 76, 1]], 0.6) + S.arrow(276, 56, 298, 56, K, 4) +
    path('M304,24Q308,92 346,94Q384,92 388,24Z', '#fff7ed', ORANGE, 3) + shoal([[338, 46, 1], [346, 70]], 0.6) +
    label(68, 122, 'Đánh dấu', 'Mark', ORANGE) + label(214, 122, 'Thả', 'Release', BLUE) + label(346, 122, 'Bắt lại', 'Recatch', ORANGE) + same(200, 186, 'N ≈ M × n ÷ m', VIOLET, 26), 204);

  /* Key points: 1/4 of the haul and 2/8 of the pond are marked; estimates of many hauls lie around the true number */
  var kpRatio = card(rect(14, 26, 166, 84, '#fff7ed', ORANGE) + shoal([[50, 52, 1], [130, 50], [52, 88], [132, 88]], 0.75) +
    rect(220, 14, 166, 108, '#bae6fd', BLUE) + shoal([[250, 36, 1], [312, 34], [358, 54], [258, 68], [318, 74, 1], [262, 102], [344, 104], [302, 104]], 0.55) +
    same(200, 78, '≈', VIOLET, 34) + same(97, 150, 'm / n', ORANGE, 24) + same(303, 150, 'M / N', BLUE, 24), 170);
  var kpInverse = card(rect(14, 20, 166, 84, '#fff7ed', ORANGE) + shoal([[48, 44, 1], [98, 44, 1], [148, 44, 1], [48, 80], [98, 80], [148, 80]], 0.6) +
    rect(220, 20, 166, 84, '#fff7ed', ORANGE) + shoal([[254, 44, 1], [304, 44], [354, 44], [254, 80], [304, 80], [354, 80]], 0.6) +
    label(97, 132, 'm lớn, N nhỏ', 'Large m, small N', BLUE) + label(303, 132, 'm nhỏ, N lớn', 'Small m, large N', ORANGE), 172);
  var kpSample = card(line(40, 90, 376, 90, K, 3) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return line(60 + i * 48, 82, 60 + i * 48, 98, K, 2.5); }).join('') +
    [[92, 0], [150, 0], [176, 0], [190, 1], [204, 0], [232, 0], [262, 0], [186, 2], [212, 1], [312, 0]].map(function (p) { return circle(p[0], 72 - p[1] * 16, 7, '#f97316', '#9a3412'); }).join('') +
    line(204, 18, 204, 112, GREEN, 3, 'stroke-dasharray="6 5"') + label(204, 136, 'Số thật', 'True number', GREEN) + label(312, 28, 'Mỗi mẻ', 'Each haul', ORANGE), 170);

  KL.registerLesson({
    id: 'b8-fish-count',
    version: 2,
    minutes: 22,
    summary: {
      vi: 'Làm sao ước lượng số cá trong ao mà không tát cạn nước bằng cách bắt, đánh dấu, thả rồi bắt lại?',
      en: 'How can you estimate fish in a pond without draining it using mark–recapture sampling?'
    },

    terms: [
      { vi: 'bắt – đánh dấu – bắt lại', en: 'mark–recapture', note: { vi: 'phương pháp Lincoln–Petersen dùng tỉ lệ cá thể có dấu ở lần bắt 2 để ước lượng kích thước quần thể động vật di chuyển', en: 'Lincoln–Petersen method using the recaptured marked ratio to estimate mobile population size' } },
      { vi: 'quần thể đóng', en: 'closed population', note: { vi: 'quần thể không có cá thể nhập cư, xuất cư, sinh thêm hay chết đi đáng kể giữa hai lần thu mẫu', en: 'a population with no significant migration, births, or deaths between capture rounds' } },
      { vi: 'ước lượng Lincoln–Petersen', en: 'Lincoln–Petersen estimator', note: { vi: 'công thức N ≈ M · n ÷ m từ tỉ lệ đánh dấu ban đầu M và mẫu bắt lại (m có dấu trong n con)', en: 'formula N ≈ M · n ÷ m from initial marked count M and recapture sample (m marked of n)' } },
      { vi: 'sức chứa môi trường', en: 'carrying capacity', note: { vi: 'số lượng cá thể tối đa mà ao hồ có thể nuôi sống khoẻ mạnh mà không thiếu thức ăn và oxygen', en: 'maximum population a pond can support sustainably without oxygen or food shortage' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Xác suất thực nghiệm và ứng dụng (Toán 8)', en: 'Experimental probability and its uses (Maths 8)' },
        url: 'https://www.youtube.com/watch?v=Yz8ZTJb_oXY' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 8 Bài 42: Quần thể sinh vật', en: 'Science 8 Lesson 42: Populations' },
        url: 'https://www.youtube.com/watch?v=LH9fN2oiwJ8' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Quần thể sinh vật gồm một loài hay nhiều loài?', en: 'Is a population one species or many?' },
        url: 'https://www.youtube.com/watch?v=iHHIOYmuw7I' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ước lượng quần thể Lincoln-Petersen (tiếng Anh)', en: 'Mark and recapture Lincoln Petersen index explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('mark and recapture Lincoln Petersen index population size middle school') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Xác suất thực nghiệm và cỡ mẫu ước lượng (tiếng Anh)', en: 'Capture recapture sampling bias and sample size' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('capture recapture assumptions bias sample size ecology') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Giáo viên và người nuôi cá kéo một mẻ lưới bắt được 50 con cá rô phi trong ao trường rồi thả lại (giả sử; học sinh đứng quan sát trên bờ an toàn). Không ai được tát cạn ao.',
          en: 'A teacher and fish farmer net 50 tilapia from the school pond and release them (assumed; students observe safely from the bank). No one may drain the pond.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Ao cá chưa biết có bao nhiêu con, bên cạnh là một mẻ lưới 50 con.', en: 'A pond with an unknown number of fish beside one haul of 50.' }
        },
        prompt: { vi: 'Chỉ biết một mẻ lưới bắt được 50 con cá, làm cách nào khoa học để ước lượng cả ao có khoảng bao nhiêu con?', en: 'Knowing only one haul caught 50 fish, what scientific way can estimate the total fish in the pond?' },
        options: [
          { text: { vi: 'Kết luận ngay cả ao chỉ có đúng 50 con vừa mắc lưới', en: 'Conclude the whole pond holds only those 50 fish' } },
          { text: { vi: 'Nhân đôi 50 thành 100 con vì lưới luôn bắt đúng nửa ao', en: 'Double 50 to 100 because nets catch half a pond' } },
          { text: { vi: 'Đánh dấu nhẹ một nhóm, thả rồi bắt lại xem tỉ lệ dấu', en: 'Mark a group safely, release, then check marked share' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Bắt – đánh dấu – thả – bắt lại!** Tỉ lệ cá có dấu ở mẻ lưới lần 2 giúp ta suy ngược kích thước cả quần thể cá mà không cần tát cạn ao.',
          en: '**Mark–recapture sampling!** The marked share in the second net lets us infer the whole pond’s population without draining it.'
        }
      },

      explore: {
        intro: {
          vi: 'Ở lần 1, người lớn đã đánh dấu nhẹ 40 con cá rồi thả lại ao (giả sử). Con thả lưới lần 2 trên màn hình, đếm cá có dấu rồi ước lượng cả ao. Trẻ em không tự xuống ao kéo lưới.',
          en: 'In round 1, adults gently marked 40 fish and released them (assumed). Cast the second net on screen, count the marked fish, then estimate the whole pond. Children never go into a pond to net fish.'
        },
        widget: 'b8-fish-count/pond-capture-lab',
        tasks: [
          { id: 'cast-net', auto: true, text: { vi: 'Thả lưới, đếm số cá mang dấu cam rồi nhập số con đếm được.', en: 'Cast the net, count the fish with orange marks, then enter your count.' } },
          { id: 'predict-total', auto: true, text: { vi: 'Từ mẻ lưới vừa đếm, chọn ước lượng hợp lí nhất cho số cá cả ao.', en: 'From the haul you counted, choose the most sensible estimate for the whole pond.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Khi động vật bơi lội liên tục không thể đếm từng con, các nhà sinh thái học kết hợp xác suất thực nghiệm (Toán 8) với đặc điểm quần thể (KHTN 8) theo phương pháp Lincoln–Petersen.',
            en: 'When animals keep moving and cannot be counted one by one, ecologists combine experimental probability (Math 8) with population rules (Science 8) via Lincoln–Petersen sampling.'
          } },
          { type: 'chain', title: { vi: 'Quy trình hai lần bắt và điều kiện đo', en: 'Two-round sampling and reliable conditions' }, items: [
            { svg: picMarkSteps, alt: { vi: 'Lần 1 có bốn con cá đều mang dấu cam. Lần 2 có bốn con, một con mang dấu.', en: 'Round 1 shows four fish, all with orange marks. Round 2 shows four fish, one of them marked.' },
              text: { vi: 'Lần 1 đánh dấu nhẹ **M** con rồi thả lại; lần 2 bắt **n** con và đếm **m** con mang dấu.', en: 'Round 1 safely marks **M** fish and releases them; Round 2 nets **n** fish and counts **m** marked.' } },
            { svg: picClosedPond, alt: { vi: 'Ao kín có năm con cá, hai con mang dấu nhỏ.', en: 'A closed pond with five fish, two with small marks.' },
              text: { vi: 'Chỉ đáng tin khi dấu không hại cá, số cá trong ao gần như không đổi, con nào cũng dễ mắc lưới như nhau.', en: 'Estimates are reliable only when marks do not harm fish, the pond total hardly changes, and every fish is equally easy to net.' } }
          ] },
          { type: 'check', question: {
            id: 'b8fc-c1',
            type: 'mcq',
            prompt: { vi: 'Đánh dấu M con. Lần hai bắt n con, thấy m con có dấu. Mối liên hệ nào giúp ước lượng cả ao có khoảng N con?', en: 'M fish are marked. The second haul has n fish, m of them marked. Which relationship helps estimate the pond total N?' },
            options: [
              {
                text: { vi: 'Tỉ lệ có dấu trong mẫu (m/n) xấp xỉ tỉ lệ cả ao (M/N)', en: 'Marked share in net (m/n) approximates pond share (M/N)' },
                correct: true,
                feedback: { vi: 'Đúng. Từ m/n ≈ M/N ta suy ra công thức ước lượng N ≈ (M × n) ÷ m.', en: 'Right. Setting m/n ≈ M/N gives N ≈ (M × n) ÷ m.' }
              },
              {
                text: { vi: 'Tổng số cá cả ao luôn đúng bằng tổng M + n + m con', en: 'Total pond fish always equals the simple sum M + n + m' },
                feedback: { vi: 'M + n + m chỉ là cộng số cá trong hai lần bắt, bỏ sót phần cá chưa từng mắc lưới.', en: 'M + n + m only adds captured fish and ignores fish never netted.' }
              },
              {
                text: { vi: 'Tổng số cá cả ao bằng đúng số cá không dấu (n − m)', en: 'Total pond fish equals the unmarked fish in the net (n − m)' },
                feedback: { vi: 'n − m chỉ là số cá chưa có dấu nằm trong mẻ lưới lần 2, không phải cả ao.', en: 'n − m counts only unmarked fish inside the second net, not the whole pond.' }
              },
              {
                text: { vi: 'Tổng số cá cả ao luôn tính bằng tích M × m chia cho n', en: 'Total pond fish always equals the product M × m ÷ n' },
                feedback: { vi: 'M × m ÷ n còn nhỏ hơn cả M, trong khi cả ao phải có ít nhất M con.', en: 'M × m ÷ n is even smaller than M, but the pond must hold at least M fish.' }
              }
            ],
            explain: { vi: 'Xác suất thực nghiệm gặp cá có dấu trong mẫu (m/n) xấp xỉ tỉ lệ cá có dấu của cả ao (M/N), nên N ≈ (M × n) ÷ m (Petersen 1896; Lincoln 1930).', en: 'Experimental probability of catching a marked fish (m/n) approximates the pond’s marked fraction (M/N), so N ≈ (M × n) ÷ m (Petersen 1896; Lincoln 1930).' }
          } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Kiểm tra nhanh và an toàn:** Kết quả ước lượng N luôn viết "khoảng … con" (làm tròn số nguyên) và không nhỏ hơn M + n − m. Luôn để người lớn kéo lưới và gắn dấu nhẹ an toàn.',
            en: '**Quick check & safety:** Always write estimates as "about … fish" (rounded whole number), at least M + n − m. Adults handle netting and harmless tagging.'
          } },
          { type: 'check', question: { id: 'b8fc-c2', type: 'mcq',
            prompt: { vi: 'Giữ nguyên M và n, nếu mẻ bắt lại có càng ÍT cá có dấu (m nhỏ), tổng số cá N ước lượng sẽ ra sao?', en: 'With fixed M and n, what does catching FEWER marked fish (smaller m) suggest about estimated total N?' },
            options: [
              { text: { vi: 'Ao càng ít cá, vì cá có dấu trong ao cũng ít đi theo', en: 'The pond has fewer fish, because fewer marked fish are left' }, feedback: { vi: 'Số cá có dấu trong ao vẫn là M. Khó gặp lại chúng vì chúng lẫn giữa rất nhiều cá khác.', en: 'The pond still has M marked fish. They are hard to meet because they are lost among many others.' } },
              { text: { vi: 'Ao càng nhiều cá, vì cá có dấu bị lẫn trong đàn đông', en: 'The pond has more fish, as marked ones are lost in a crowd' }, correct: true, feedback: { vi: 'Đúng! Trong công thức N ≈ M · n ÷ m, số chia m càng nhỏ thì ước lượng N càng lớn.', en: 'Right! In N ≈ M · n ÷ m, a smaller divisor m gives a larger estimate N.' } },
              { text: { vi: 'Tổng số cá N hoàn toàn không phụ thuộc vào số m đếm được', en: 'Total fish N does not depend on the recaptured count m' }, feedback: { vi: 'm là dữ liệu cốt lõi đo mức độ pha loãng của nhóm cá đánh dấu trong ao.', en: 'm is the key measure of how diluted the marked group is.' } },
              { text: { vi: 'Tổng số cá cả ao luôn giữ nguyên bằng số cá bắt lần 2', en: 'Total pond fish always stays equal to the Round 2 haul' }, feedback: { vi: 'Mẫu lần 2 chỉ là một phần nhỏ của đàn cá trong ao.', en: 'The Round 2 haul is only a small subset of the pond.' } }
            ],
            explain: { vi: 'Giữ nguyên M và n, m nhỏ đi nghĩa là cá có dấu chiếm phần nhỏ hơn trong lưới. Vậy đàn cá đông hơn, ước lượng N lớn hơn.', en: 'With M and n fixed, a smaller m means marked fish are a smaller part of the haul. So the pond holds more fish and the estimate N is larger.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Ba bước: đánh dấu cá, thả lại ao, bắt lại một mẻ; bên dưới là công thức tính N.', en: 'Three steps: mark fish, release them, recatch a haul; the formula for N is below.' },
          caption: { vi: 'Kết nối xác suất thực nghiệm với sinh thái học quần thể để ước lượng đàn cá an toàn.', en: 'Connecting experimental probability with population ecology for safe fish estimates.' }
        },
        keyPoints: [
          { svg: kpRatio, alt: { vi: 'Trong lưới 1 trên 4 con có dấu, cả ao 2 trên 8 con có dấu.', en: 'In the net 1 of 4 fish is marked; in the pond 2 of 8 are marked.' },
            text: { vi: 'Đặt M/N ≈ m/n để ước lượng N ≈ M · n ÷ m.', en: 'Use M/N ≈ m/n to estimate N ≈ M · n ÷ m.' } },
          { svg: kpInverse, alt: { vi: 'Hai mẻ lưới cùng sáu con: một mẻ có ba con mang dấu, mẻ kia có một con.', en: 'Two hauls of six fish: one has three marked fish, the other has one.' },
            text: { vi: 'Cùng M và n, càng ít cá có dấu thì N càng lớn.', en: 'With the same M and n, fewer marked fish means a larger N.' } },
          { svg: picClosedPond, alt: { vi: 'Ao kín có năm con cá, hai con mang dấu nhỏ.', en: 'A closed pond with five fish, two with small marks.' },
            text: { vi: 'Luôn rà điều kiện đánh dấu và tính đóng của ao.', en: 'Verify safe tagging and closed-pond rules first.' } },
          { svg: kpSample, alt: { vi: 'Mỗi chấm là ước lượng của một mẻ lưới, nằm quanh số thật.', en: 'Each dot is the estimate from one haul, scattered around the true number.' },
            text: { vi: 'Kết quả luôn là số nguyên gần đúng ("khoảng … con").', en: 'Results are rounded approximations ("about … fish").' } }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: { vi: 'Bài Quần thể và quần xã sinh vật ôn lại khái niệm kích thước quần thể và mật độ cá thể.', en: 'Populations and communities reviews population size and density.' } },
          { lesson: 'm8-probability', note: { vi: 'Bài Xác suất thực nghiệm ôn lại tỉ số k/n tiến gần xác suất thật khi số lần thử lớn.', en: 'Experimental probability reviews how k/n approaches true probability as trials grow.' } }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b8fc-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect,
              alt: { vi: 'Cá có dấu còn dồn ở bên trái ao. Lưới kéo ở bên phải có năm con, một con mang dấu.', en: 'Marked fish are bunched on the left of the pond. The net on the right holds five fish, one of them marked.' }
            },
            prompt: { vi: 'Cá có dấu vừa được thả ở góc trái ao, chưa kịp bơi xa. Người nuôi kéo lưới ngay ở góc phải. Ước lượng N có thể lệch thế nào?', en: 'Marked fish have just been released in the left corner and have not spread out. The farmer nets the right corner at once. How may the estimate N be off?' },
            options: [
              {
                text: { vi: 'Cao hơn thật, vì lưới gặp được quá ít cá có dấu', en: 'Too high, because the net meets too few marked fish' },
                correct: true,
                feedback: { vi: 'Đúng. m quá nhỏ làm N ≈ M × n ÷ m lớn lên. Mẻ lưới này chưa phải mẫu ngẫu nhiên của cả ao.', en: 'Right. A small m makes N ≈ M × n ÷ m larger. This haul is not a random sample of the whole pond.' }
              },
              {
                text: { vi: 'Thấp hơn thật, vì lưới gặp quá ít cá có dấu', en: 'Too low, because the net meets too few marked fish' },
                feedback: { vi: 'm nằm ở số chia. Số chia nhỏ thì kết quả lớn lên.', en: 'm is the divisor. A smaller divisor gives a larger result.' }
              },
              {
                text: { vi: 'Không lệch, vì số cá thật trong ao không đổi', en: 'Not off, because the true number has not changed' },
                feedback: { vi: 'Số cá thật không đổi, nhưng số ước lượng phụ thuộc mẻ lưới.', en: 'The true number is the same, but the estimate depends on the haul.' }
              },
              {
                text: { vi: 'Không lệch, vì kéo ở góc nào cũng là ngẫu nhiên', en: 'Not off, because any corner gives a random haul' },
                feedback: { vi: 'Khi cá có dấu còn dồn một góc, mỗi góc cho một tỉ lệ khác nhau.', en: 'While marked fish are bunched in one corner, each corner gives a different share.' }
              }
            ],
            explain: { vi: 'Mẫu ngẫu nhiên nghĩa là con cá nào cũng có cơ hội mắc lưới như nhau. Phải đợi cá có dấu bơi khắp ao rồi mới kéo lần hai.', en: 'A random sample means every fish has the same chance of being netted. Wait until marked fish have spread through the pond before the second haul.' }
          },

          {
            id: 'b8fc-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: { vi: 'Ở một ao (giả sử), người nuôi đánh dấu 30 con cá rồi thả lại. Một tuần sau bắt 60 con, thấy 10 con có dấu. Cả ao có khoảng bao nhiêu con?', en: 'In a pond (assumed), adults mark 30 fish and release them. A week later they net 60 fish and find 10 marked. About how many fish are in the pond?' },
            answer: 180,
            tolerance: 0,
            unit: { vi: 'con', en: 'fish' },
            commonErrors: [
              {
                value: 90,
                feedback: { vi: '90 là 30 + 60. Con cần so tỉ lệ cá có dấu, không cộng hai lần bắt.', en: '90 is 30 + 60. Compare the share of marked fish instead of adding the two hauls.' }
              },
              {
                value: 18,
                feedback: { vi: '18 còn ít hơn số cá đã đánh dấu, nên không thể đúng. Con xem lại phép nhân và phép chia.', en: '18 is even fewer than the fish that were marked, so it cannot be right. Check your multiplication and division.' }
              }
            ],
            wrongFeedback: { vi: 'Tìm phần cá có dấu trong mẻ lưới. Số cá đã đánh dấu cũng chiếm khoảng bấy nhiêu phần của cả ao.', en: 'Find what fraction of the haul is marked. The fish you marked make up about the same fraction of the whole pond.' },
            explain: { vi: 'Trong lưới, 10/60 = 1/6 số cá có dấu. Vậy 30 con là khoảng 1/6 ao: N ≈ 30 × 60 ÷ 10 = 180 con.', en: 'In the net, 10/60 = 1/6 of the fish are marked. So 30 fish are about 1/6 of the pond: N ≈ 30 × 60 ÷ 10 = 180 fish.' }
          },

          {
            id: 'b8fc-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Một nhóm gắn dấu quá nặng nên cá có dấu bơi chậm, dễ mắc lưới hơn cá khác. Lỗi này làm ước lượng N sai thế nào?', en: 'A team uses marks that are too heavy, so marked fish swim slowly and are netted more easily. How does this error affect the estimate N?' },
            options: [
              {
                text: { vi: 'N thấp hơn thật, vì bắt lại quá nhiều cá có dấu', en: 'N is too low, because too many marked fish are recaught' },
                correct: true,
                feedback: { vi: 'Đúng. m lớn quá mức làm N ≈ M × n ÷ m nhỏ đi. Dấu nặng còn làm hại cá.', en: 'Right. An inflated m makes N ≈ M × n ÷ m smaller. Heavy marks also harm the fish.' }
              },
              {
                text: { vi: 'N cao hơn thật, vì bắt lại quá nhiều cá có dấu', en: 'N is too high, because too many marked fish are recaught' },
                feedback: { vi: 'm là số chia. m lớn lên thì N nhỏ đi.', en: 'm is the divisor. When m goes up, N goes down.' }
              },
              {
                text: { vi: 'N vẫn đúng, vì số cá đã đánh dấu không thay đổi', en: 'N is still right, because the number marked is unchanged' },
                feedback: { vi: 'M không đổi, nhưng m bị tăng nên N vẫn sai.', en: 'M is unchanged, but m is inflated, so N is still wrong.' }
              },
              {
                text: { vi: 'N vẫn đúng, miễn là nhóm đếm kĩ số cá có dấu', en: 'N is still right, if the team counts the marks carefully' },
                feedback: { vi: 'Đếm kĩ không sửa được mẻ lưới đã lệch.', en: 'Careful counting cannot repair a biased haul.' }
              }
            ],
            explain: { vi: 'Phương pháp này cần cá có dấu và cá không dấu dễ mắc lưới như nhau. Dấu nặng phá điều kiện đó.', en: 'The method needs marked and unmarked fish to be equally easy to net. Heavy marks break that condition.' }
          },

          {
            id: 'b8fc-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Ao A đánh dấu 20 con, ao B đánh dấu 40 con. Lần hai, mỗi ao bắt 40 con và đều thấy 5 con có dấu. Nam nói hai ao đông cá như nhau. Nam nhầm ở đâu?', en: 'Pond A has 20 marked fish, pond B has 40. In the second haul, each pond gives 40 fish, 5 of them marked. Nam says both ponds hold the same number of fish. Where is he wrong?' },
            options: [
              {
                text: { vi: 'Ao B có M gấp đôi nên ước lượng N cũng gấp đôi ao A', en: 'Pond B has twice the M, so its estimate is double' },
                correct: true,
                feedback: { vi: 'Đúng. Ao A khoảng 20 × 40 ÷ 5 = 160 con, ao B khoảng 40 × 40 ÷ 5 = 320 con.', en: 'Right. Pond A has about 20 × 40 ÷ 5 = 160 fish, pond B about 40 × 40 ÷ 5 = 320 fish.' }
              },
              {
                text: { vi: 'Ao B có M gấp đôi nên ước lượng chỉ bằng một nửa', en: 'Pond B has twice the M, so its estimate is only half' },
                feedback: { vi: 'M nằm ở phép nhân, nên M tăng thì N tăng.', en: 'M is multiplied, so a larger M gives a larger N.' }
              },
              {
                text: { vi: 'Ao B đông hơn ao A đúng bằng 20 con đánh dấu thêm', en: 'Pond B has more fish by exactly the 20 extra marked' },
                feedback: { vi: '20 chỉ là số cá đánh dấu thêm, không phải số cá hơn của cả ao.', en: '20 is only the extra marked fish, not the difference between the ponds.' }
              },
              {
                text: { vi: 'Không so được, vì hai ao phải đánh dấu như nhau', en: 'They cannot be compared unless M is the same' },
                feedback: { vi: 'So được. Công thức đã tính tới số cá đánh dấu ở mỗi ao.', en: 'They can. The formula already takes the number marked in each pond into account.' }
              }
            ],
            explain: { vi: 'Hai mẻ lưới có cùng tỉ lệ cá mang dấu là 5/40 = 1/8. Vậy 20 con là khoảng 1/8 ao A, còn 40 con là khoảng 1/8 ao B.', en: 'Both hauls have the same marked share, 5/40 = 1/8. So 20 fish are about 1/8 of pond A, and 40 fish are about 1/8 of pond B.' }
          },

          {
            id: 'b8fc-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Giả sử một bể có đúng 315 con cá. Kéo lưới rồi tính thì được khoảng 300 con. Vì sao hai số lệch nhau?', en: 'Suppose a tank holds exactly 315 fish. Netting and calculating gives about 300. Why do the numbers differ?' },
            options: [
              {
                text: { vi: 'Mẻ lưới là mẫu ngẫu nhiên nên kết quả chỉ gần đúng', en: 'The haul is random, so the result is only approximate' },
                correct: true,
                feedback: { vi: 'Đúng. Kéo lần khác có thể ra số khác, thường ở quanh số thật.', en: 'Right. Another haul may give another number, usually around the true one.' }
              },
              {
                text: { vi: 'Chắc chắn đã đếm sai, vì tính đúng thì phải ra 315', en: 'Someone must have miscounted, or it would be exactly 315' },
                feedback: { vi: 'Đếm đúng vẫn có thể lệch, vì mỗi mẻ lưới gặp số cá có dấu khác nhau.', en: 'Even a correct count can be off, because each haul meets a different number of marked fish.' }
              },
              {
                text: { vi: 'Công thức sai, vì công thức đúng thì không bao giờ lệch', en: 'The formula is wrong, as a right one is never off' },
                feedback: { vi: 'Đây là công thức ước lượng. Lệch 15 trên 315 là chưa tới 5%.', en: 'This formula gives an estimate. Being off by 15 out of 315 is less than 5%.' }
              },
              {
                text: { vi: 'Trong bể đã có đúng 15 con chết giữa hai lần bắt', en: 'Exactly 15 fish died in the tank between the two hauls' },
                feedback: { vi: 'Đề cho bể có đúng 315 con. Không cần cá chết thì kết quả vẫn có thể lệch.', en: 'The tank holds exactly 315 fish. The result can be off without any deaths.' }
              }
            ],
            explain: { vi: 'Mỗi mẻ lưới gặp số cá có dấu khác nhau một chút, nên ước lượng dao động quanh số thật.', en: 'Each haul meets a slightly different number of marked fish, so estimates vary around the true number.' }
          },

          {
            id: 'b8fc-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Giữa hai lần bắt, mưa lớn làm ao tràn thông với con kênh bên cạnh. Điều kiện nào của phương pháp không còn đúng?', en: 'Between the two hauls, heavy rain joins the pond to a nearby canal. Which condition of the method no longer holds?' },
            options: [
              {
                text: { vi: 'Đàn cá trong ao không có con vào thêm hay ra đi', en: 'No fish enter the pond or leave it between hauls' },
                correct: true,
                feedback: { vi: 'Đúng. Cá có dấu có thể bơi ra, cá lạ có thể bơi vào, làm tỉ lệ m/n sai đi.', en: 'Right. Marked fish may leave and new fish may enter, which distorts m/n.' }
              },
              {
                text: { vi: 'Mẻ lưới lần hai phải đông cá hơn mẻ lưới lần một', en: 'The second haul must be larger than the first one' },
                feedback: { vi: 'Phương pháp không đòi mẻ sau phải đông hơn mẻ trước.', en: 'The method does not need the second haul to be larger.' }
              },
              {
                text: { vi: 'Mọi con cá trong ao phải dài và nặng như nhau', en: 'All fish in the pond must have the same size and mass' },
                feedback: { vi: 'Cá to nhỏ khác nhau vẫn đo được. Lỗi ở đây là ao thông với kênh.', en: 'Fish of different sizes are fine. The problem is the link to the canal.' }
              },
              {
                text: { vi: 'Mực nước trong ao phải giữ đúng như ở lần bắt đầu', en: 'The water level must stay exactly as it was at first' },
                feedback: { vi: 'Nước lên xuống chút ít không sao, miễn là cá không ra vào.', en: 'Small changes in level do not matter, as long as no fish come or go.' }
              }
            ],
            explain: { vi: 'Phương pháp cần một quần thể "đóng": giữa hai lần bắt, gần như không có cá vào, ra, chết hay sinh thêm.', en: 'The method needs a "closed" population: almost no fish enter, leave, die or are born between the hauls.' }
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Dùng số liệu khảo sát ao số 2 (giả sử) ở trên để tính toán và đưa ra quyết định quản lí ao cá.',
          en: 'Use the assumed pond 2 survey data above to calculate and make pond-management decisions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Ao số 2 (giả sử): lần 1 đánh dấu 60 con; lần 2 bắt 80 con, 12 con có dấu; nên nuôi nhiều nhất 350 con.', en: 'Pond 2 (assumed): 60 marked in round 1; 80 caught in round 2, 12 marked; keep at most 350 fish.' }
        },
        questions: [
          {
            id: 'b8fc-a1',
            type: 'numeric',
            kind: 'real-world',
            prompt: { vi: 'Ao số 2 (giả sử) nên nuôi nhiều nhất 350 con. Người nuôi đánh dấu 60 con, một tuần sau bắt 80 con, thấy 12 con có dấu. Cả ao có khoảng bao nhiêu con?', en: 'Pond 2 (assumed) should hold at most 350 fish. Adults mark 60 fish; a week later they net 80 and find 12 marked. About how many fish are in the pond?' },
            answer: 400,
            tolerance: 0,
            unit: { vi: 'con', en: 'fish' },
            commonErrors: [
              {
                value: 140,
                feedback: { vi: '140 là 60 + 80. Cộng hai lần bắt thì bỏ sót những con chưa từng vào lưới.', en: '140 is 60 + 80. Adding the two hauls misses all the fish that were never netted.' }
              },
              {
                value: 300,
                feedback: { vi: 'Số này còn thấp. Tính lại phép nhân trước, rồi mới chia cho số cá có dấu bắt lại.', en: 'This is too low. Redo the multiplication first, then divide by the number of marked fish recaught.' }
              }
            ],
            wrongFeedback: { vi: 'Xem cá có dấu chiếm phần nào của mẻ lưới. 60 con đánh dấu cũng chiếm khoảng phần đó của cả ao.', en: 'See what fraction of the haul is marked. The 60 marked fish are about that fraction of the whole pond.' },
            explain: { vi: 'N ≈ 60 × 80 ÷ 12 = 400 con. 400 > 350 nên ao có thể đang quá đông, chưa nên thả thêm cá.', en: 'N ≈ 60 × 80 ÷ 12 = 400 fish. 400 > 350, so the pond may be overcrowded; do not add more fish yet.' }
          },

          {
            id: 'b8fc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Ở ao số 2, số cá ước lượng vượt mức 350 con. Sau đó nhóm thấy nhiều dấu đã bong trước lần bắt thứ hai. Người nuôi nên làm gì trước?', en: 'In pond 2, the estimate is above the limit of 350 fish. Then the team finds that many marks fell off before the second haul. What should the farmer do first?' },
            options: [
              {
                text: { vi: 'Đo lại bằng dấu bền hơn, vì số vừa tính có thể quá cao', en: 'Measure again with lasting marks; the estimate may be too high' },
                correct: true,
                feedback: { vi: 'Đúng. Dấu bong làm m nhỏ đi, nên N tính ra lớn hơn thật.', en: 'Right. Lost marks make m smaller, so the calculated N is too large.' }
              },
              {
                text: { vi: 'Dùng luôn số vừa tính, vì dấu bong không ảnh hưởng gì', en: 'Use the estimate as it is; lost marks make no difference' },
                feedback: { vi: 'Cá mất dấu bị đếm thành cá không dấu, nên m nhỏ đi.', en: 'Fish that lost their marks are counted as unmarked, so m is smaller.' }
              },
              {
                text: { vi: 'Giảm số vừa tính đi một nửa cho chắc rồi dùng luôn', en: 'Halve the estimate to be safe, then use that number' },
                feedback: { vi: 'Không biết bao nhiêu dấu đã bong thì không có cơ sở để chia đôi.', en: 'Without knowing how many marks were lost, there is no basis for halving.' }
              },
              {
                text: { vi: 'Thả thêm cá giống, vì ao chắc chắn còn dưới 350 con', en: 'Add young fish, because the pond is surely below 350' },
                feedback: { vi: 'Số thật có thể thấp hơn, nhưng chưa chắc dưới 350 con.', en: 'The true number may be lower, but not surely below 350.' }
              }
            ],
            explain: { vi: 'Khi dấu bong, m bị đếm thiếu nên N ≈ M × n ÷ m bị cao. Cần đo lại rồi mới quyết định.', en: 'When marks fall off, m is undercounted, so N ≈ M × n ÷ m comes out too high. Measure again before deciding.' }
          },

          {
            id: 'b8fc-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Cá có dấu đã bơi khắp ao số 2 sau một tuần. Cách kéo lưới lần hai nào cho ước lượng đáng tin nhất?', en: 'After a week, marked fish have spread through pond 2. Which second haul gives the most reliable estimate?' },
            options: [
              {
                text: { vi: 'Kéo lưới cỡ mẫu đủ lớn ở nhiều vị trí khác nhau quanh ao', en: 'Net a sufficiently large sample from varied spots around the pond' },
                correct: true,
                feedback: { vi: 'Đúng. Mẻ đủ lớn, lấy ở nhiều chỗ thì tỉ lệ m/n ít bị lệch do may rủi hơn.', en: 'Right. A large enough haul from several places makes m/n less affected by chance.' }
              },
              {
                text: { vi: 'Chỉ vớt thử đúng 5 con ngay sát bờ để rút ngắn thời gian đo', en: 'Scoop only 5 fish right next to the bank to finish faster' },
                feedback: { vi: 'Mẫu chỉ 5 con quá nhỏ và chỉ lấy sát bờ dễ gây sai số rất lớn.', en: 'A 5-fish sample from one edge is far too small and biased.' }
              },
              {
                text: { vi: 'Rải thức ăn dụ riêng nhóm cá có dấu bơi lại gần rồi mới kéo', en: 'Scatter bait to lure only marked fish closer before netting' },
                feedback: { vi: 'Dụ riêng một nhóm cá phá vỡ điều kiện mọi con cá có cơ hội bị bắt ngang nhau.', en: 'Luring one group breaks the equal-catchability assumption.' }
              },
              {
                text: { vi: 'Chỉ chọn vớt những con cá mang dấu cam nổi gần mặt nước thôi', en: 'Scoop only orange-marked fish swimming near the surface' },
                feedback: { vi: 'Mẫu lần 2 phải bắt ngẫu nhiên cả cá có dấu lẫn không có dấu mới tính được tỉ lệ m/n.', en: 'Round 2 must randomly catch both marked and unmarked fish to measure m/n.' }
              }
            ],
            explain: { vi: 'Sau khi cá đã trộn đều, kéo lưới cỡ mẫu đủ lớn ở nhiều điểm ngẫu nhiên quanh ao giúp giảm dao động ngẫu nhiên và phản ánh đúng tỉ lệ của cả ao.', en: 'Once fish are well mixed, taking a sufficiently large random sample across varied locations minimizes sampling variation.' }
          }
        ],
        mission: {
          vi: 'Ở nhà, con hãy bỏ một nắm hạt đậu trắng chưa đếm vào bát, lấy ra 20 hạt đánh dấu bằng bút dạ rồi thả lại xóc đều; bốc thử 25 hạt đếm số hạt có dấu để ước lượng khoảng bao nhiêu hạt rồi đếm lại kiểm chứng nhé! Hạt đã vẽ bút thì không ăn. Làm xong nhặt hết hạt, để xa em nhỏ.',
          en: 'At home, put an uncounted handful of white beans in a bowl, mark 20 with a pen, mix well, grab 25, estimate the total using M·n÷m, then count the bowl to see how close you got! Do not eat marked beans. Pick them all up and keep them away from small children.'
        }
      },

      review: {
        cards: [
          { id: 'b8fc-r1', front: { vi: 'Công thức Lincoln–Petersen ước lượng kích thước quần thể cá N viết như thế nào?', en: 'How is the Lincoln–Petersen formula written to estimate fish population N?' },
            back: { vi: 'N ≈ (M × n) ÷ m (làm tròn số nguyên, ghi "khoảng … con"), với M đánh dấu lần 1, n mẫu lần 2 và m có dấu bắt lại.', en: 'N ≈ (M × n) ÷ m (rounded whole number, "about … fish"), with M marked in R1, n sampled in R2, m recaptured.' } },
          { id: 'b8fc-r2', front: { vi: 'Nếu giữ nguyên M và n, bắt lại càng ÍT cá có dấu (m nhỏ) thì tổng số cá N thay đổi ra sao?', en: 'With fixed M and n, how does catching FEWER marked fish (smaller m) change estimated N?' },
            back: { vi: 'N lớn hơn: cá có dấu bị pha loãng trong đàn cá chưa đánh dấu đông hơn (m là số chia).', en: 'N is larger: marked fish are more diluted among a bigger unmarked crowd (m is the divisor).' } },
          { id: 'b8fc-r3', front: { vi: 'Những điều kiện sinh học nào giúp ước lượng bắt – đánh dấu – bắt lại đáng tin cậy?', en: 'Which ecological conditions keep mark–recapture estimates reliable?' },
            back: { vi: 'Dấu nhẹ bền an toàn, cá có dấu dễ bắt ngang cá không dấu, đợi cá trộn đều, và quần thể đóng (không vào/ra).', en: 'Safe durable marks, equal catchability, enough mixing time, and a closed population.' } },
          { id: 'b8fc-r4', front: { vi: 'Vì sao số ước lượng N thường hơi khác số cá thật (như khoảng 300 so với 315 con)?', en: 'Why does estimated N usually differ slightly from the true count (like about 300 vs 315 fish)?' },
            back: { vi: 'Mỗi mẻ lưới ngẫu nhiên có dao động tự nhiên quanh tỉ lệ thật nên chỉ cho giá trị gần đúng, không chính xác tuyệt đối.', en: 'Each random net haul fluctuates naturally around the true share, giving a close approximation rather than an exact count.' } },
          { id: 'b8fc-r5', front: { vi: 'Nếu dấu bị bong trước lần bắt 2 thì kết quả ước lượng N bị lệch theo chiều nào?', en: 'If marks fall off before Round 2, which way does estimated N shift?' },
            back: { vi: 'Mất dấu làm m nhỏ đi nên N ≈ M·n÷m bị ước lượng cao hơn số thật; cần dùng dấu bền hơn và đo lại.', en: 'Lost marks shrink m so N ≈ M·n÷m is overestimated (higher than reality); re-mark durably and measure again.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
