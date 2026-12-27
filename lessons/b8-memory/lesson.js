/* Lesson: b8-memory — Não ghi, giữ, gọi lại và quên điều đã học; chọn cách ôn giúp nhớ lâu (KHTN 8, Chương VII Bài 37). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (bài báo khoa học đọc bản tóm tắt trên PubMed):
 * - Đọc lại hay tự nhớ lại: sau 5 phút 81% và 75%, sau một tuần 40% và 61%, nhóm đọc lại quá tự tin, nhóm tự nhớ không được chữa bài:
 *   Đại học Washington ở St. Louis (2006-03), https://source.washu.edu/2006/03/repeated-testtaking-better-for-retention-than-repeated-studying-research-shows/ ;
 *   Roediger và Karpicke 2006, https://doi.org/10.1111/j.1467-9280.2006.01693.x .
 *   Đã nhớ đúng một từ rồi thì xem thêm không giúp gì cho lần kiểm sau, tự hỏi thêm thì giúp nhiều: Karpicke và Roediger 2008, https://doi.org/10.1126/science.1152408 .
 * - So 10 cách học: tự kiểm tra và học cách quãng được đánh giá cao nhất, trộn dạng và tự giải thích ở mức vừa, đọc lại và tô màu ở mức thấp:
 *   Dunlosky và cs. 2013, https://doi.org/10.1177/1529100612453266 .
 * - Học cách quãng: Cepeda và cs. 2006, https://doi.org/10.1037/0033-2909.132.3.354 ; kiểm sau 1 tuần thì khoảng cách tốt nhất chừng 20–40% của tuần ấy:
 *   Cepeda và cs. 2008, https://doi.org/10.1111/j.1467-9280.2008.02209.x .
 * - Trộn dạng toán và giãn buổi giúp học tốt hơn, nhưng người học thấy khó hơn: Hartwig, Rohrer và Dedrick 2022, https://doi.org/10.1037/xap0000391 .
 * - Trí nhớ làm việc giữ chừng 3–5 món có nghĩa ở người lớn trẻ tuổi: Cowan 2010, https://doi.org/10.1177/0963721409359277 .
 * - Mối nối giữa các tế bào thần kinh mạnh lên khi được dùng, yếu đi khi không dùng: Queensland Brain Institute, Đại học Queensland,
 *   https://qbi.uq.edu.au/brain-basics/memory/how-are-memories-formed .
 * - Ngủ giúp giữ trí nhớ, não kích hoạt lại điều vừa học: Rasch và Born 2013, https://doi.org/10.1152/physrev.00032.2012 .
 * - Đường quên của Ebbinghaus, lúc đầu quên nhanh, học lại thì đỡ tốn công: Murre và Dros 2015, https://doi.org/10.1371/journal.pone.0120644 .
 *   Quên giúp bớt điều đã cũ: Richards và Frankland 2017, https://doi.org/10.1016/j.neuron.2017.04.037 .
 * - Vừa học vừa dùng điện thoại, máy tính có thể làm kết quả học kém đi: Uncapher và cs. 2017, https://doi.org/10.1542/peds.2016-1758D .
 * - Chưa có bằng chứng đủ để dạy theo “kiểu học”; có người thích hình, thích nghe là thật: Pashler và cs. 2008, https://doi.org/10.1111/j.1539-6053.2009.01038.x .
 * - “Chỉ dùng 10% não” là sai: McGovern Institute, MIT (2024-01-26), https://mcgovern.mit.edu/2024/01/26/do-we-use-only-10-percent-of-our-brain/ .
 * - Viên “bổ não”: chưa có bằng chứng làm người khoẻ thông minh hơn hay nhớ tốt hơn hẳn, có thể có tác dụng phụ; trẻ giảm trí nhớ bất thường thì đi khám:
 *   bác sĩ Bệnh viện Chợ Rẫy và Bệnh viện Nhân dân Gia Định, báo Sài Gòn Giải Phóng (2026-06-06), https://www.sggp.org.vn/canh-bao-lam-dung-thuoc-bo-nao-mua-thi-post856112.html .
 * - Khó nhớ, lú lẫn sau khi va đầu là dấu hiệu cần để ý, lú lẫn tăng dần thì đi cấp cứu: CDC, https://www.cdc.gov/heads-up/signs-symptoms/index.html .
 *   Hay quên kéo dài thì đi khám, hay gặp do căng thẳng, thiếu ngủ: NHS, https://www.nhs.uk/conditions/memory-loss-amnesia/ .
 * Hình vẽ để hiểu, không theo tỉ lệ. Tên và chuyện các bạn là giả sử. Số trong câu hỏi ghi "giả sử" là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', NIGHT = '#1e293b';
  /** Two languages; in Vietnamese a number stays on one line with its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:phút|giờ|ngày|tuần|tháng|tuổi|từ|chữ|buổi|bạn|lần|món)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function path(d, stroke, w, fill, more) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, more) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (more || '') + '/>'; }
  function box(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>'; }
  function at(x, y, k, inner, more) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"' + (more || '') + '>' + inner + '</g>'; }
  /* ---- small drawings, each centred on (0, 0) ---- */
  function child(x, y, k, shirt) { return at(x, y, k, path('M-26,44 Q-26,14 0,14 Q26,14 26,44 Z', LINE, 2, shirt) + dot(0, -6, 20, '#fcd9b6', ' stroke="' + LINE + '" stroke-width="2"') + path('M-20,-8 Q-20,-30 0,-28 Q20,-30 20,-8 Q8,-18 -20,-8 Z', INK, 1.5, '#292524') + dot(-7, -3, 2.2, INK) + dot(7, -3, 2.2, INK) + path('M-5,5 Q0,8 5,5', INK, 2)); }
  function openBook(x, y, k) { return at(x, y, k, path('M0,-14 Q-16,-24 -36,-18 V16 Q-16,10 0,20 Q16,10 36,16 V-18 Q16,-24 0,-14 Z', LINE, 2, '#ffffff') + path('M0,-14 V20 M-28,-9 Q-16,-12 -7,-6 M-28,0 Q-16,-3 -7,3 M28,-9 Q16,-12 7,-6 M28,0 Q16,-3 7,3', '#64748b', 2)); }
  function shutBook(x, y, k) { return at(x, y, k, box(-26, -18, 52, 36, '#2563eb', 4, LINE) + path('M-18,-18 V18', '#bfdbfe', 3) + path('M-6,-6 H16', '#bfdbfe', 3)); }
  function sheet(x, y, k) { return at(x, y, k, box(-20, -26, 40, 52, '#ffffff', 3, LINE) + path('M-12,-14 H12 M-12,-4 H10 M-12,6 H4', BLUE, 3) + path('M8,18 L26,-8 L31,-4 L13,21 L6,24 Z', LINE, 1.5, '#fbbf24')); }
  function brain(x, y, k) { return at(x, y, k, path('M-6,30 Q-40,34 -42,8 Q-52,-14 -30,-24 Q-20,-42 4,-34 Q30,-42 38,-18 Q54,-4 40,14 Q36,32 14,28 Q12,42 2,42 Q2,34 -6,30 Z', '#9d174d', 2.5, '#fbcfe8') + path('M-26,-8 Q-14,-18 -6,-6 Q2,-18 14,-10 M-24,12 Q-10,2 0,14 Q12,4 26,10 M2,-32 Q-2,-24 4,-20', '#be185d', 2.5)); }
  function cell(x, y, k, color) { return at(x, y, k, path('M0,-12 L-6,-28 M-10,-8 L-27,-16 M-11,6 L-27,16 M0,12 L-4,28 M9,-9 L20,-24 M9,9 L20,24', '#5b21b6', 4) + dot(0, 0, 15, color || '#c4b5fd', ' stroke="#5b21b6" stroke-width="2.5"') + dot(0, 0, 5, '#5b21b6')); }
  /** Two nerve cells and the link between them; w = 0 means no link is left. */
  function link(x, y, w, len) { var l = len || 90; return (w ? '<path class="link" d="M' + (x + 14) + ',' + y + ' H' + (x + l - 14) + '" fill="none" stroke="#7c3aed" stroke-width="' + w + '"/>' : '') + cell(x, y, 0.8) + cell(x + l, y, 0.8); }
  function phone(x, y, k) { return at(x, y, k, box(-13, -24, 26, 48, '#334155', 5) + box(-10, -18, 20, 33, '#bae6fd', 1) + box(-7, -14, 11, 7, '#ffffff', 2) + box(-3, -3, 11, 7, '#86efac', 2)); }
  function ball(x, y, k) { return at(x, y, k, dot(0, 0, 18, '#fb923c', ' stroke="' + LINE + '" stroke-width="2"') + path('M-18,0 H18 M0,-18 V18', LINE, 2)); }
  function note(x, y, k) { return at(x, y, k, path('M-8,14 V-16 L14,-20 V8', LINE, 4) + dot(-13, 14, 7, LINE) + dot(9, 9, 7, LINE)); }
  function bulb(x, y, k) { return at(x, y, k, dot(0, -6, 16, '#fde047', ' stroke="#a16207" stroke-width="2"') + box(-7, 11, 14, 10, '#94a3b8', 2) + path('M-26,-8 H-32 M26,-8 H32 M0,-30 V-36 M-19,-25 L-23,-30 M19,-25 L23,-30', '#a16207', 3)); }
  function moon(x, y, k) { return at(x, y, k, path('M6,-20 Q-20,-14 -14,8 Q-6,26 16,16 Q-4,10 -4,-4 Q-4,-14 6,-20 Z', '#ca8a04', 1.5, '#fef08a')); }
  function bit(x, y, fill, more) { return box(x, y, 34, 24, fill, 4, LINE).replace('/>', (more || '') + '/>'); }
  function mark(x, y, ok) { return ok ? path('M' + (x - 9) + ',' + y + ' l7,8 l12,-16', GREEN, 5) : path('M' + (x - 8) + ',' + (y - 8) + ' l16,16 m0,-16 l-16,16', RED, 5); }
  function ask(x, y, k, color) { return at(x, y, k, path('M-10,-10 Q-10,-24 2,-24 Q15,-24 14,-11 Q13,-3 2,1 V9', color || BLUE, 5) + dot(2, 20, 3.5, color || BLUE)); }

  /* Hook: two groups. Nothing shows who remembers more. */
  var figHook = card(box(10, 10, 184, 160, '#dbeafe', 12) + box(206, 10, 184, 160, '#fef3c7', 12) + child(62, 74, 1.1, '#93c5fd') + openBook(142, 92, 0.95) + child(258, 74, 1.1, '#fcd34d') + shutBook(334, 54, 0.85) + sheet(334, 122, 0.95) +
    lab(102, 204, 'đọc lại', 'read again') + lab(298, 204, 'tự viết ra', 'write it out'), 240);

  /* Chain 1: how the brain takes in and keeps. */
  var figAttend = card('<path d="M84,86 L338,40 V146 Z" fill="#fde047" fill-opacity="0.55"/>' + child(60, 92, 1, '#93c5fd') + openBook(288, 92, 1.2) + '<g opacity="0.35">' + phone(150, 34, 0.9) + note(360, 38, 0.8) + ball(150, 152, 0.8) + '</g>' + lab(290, 176, 'điều chú ý', 'what you attend to', GREEN), 214);
  var figDesk = card(box(80, 88, 240, 14, '#a16207', 4) + path('M100,102 V162 M300,102 V162', '#a16207', 8) + bit(104, 62, '#bfdbfe') + bit(156, 62, '#bbf7d0') + bit(208, 62, '#fde68a') + bit(260, 62, '#fbcfe8') + '<g opacity="0.55">' + bit(336, 96, '#e2e8f0') + bit(350, 138, '#e2e8f0') + bit(16, 134, '#e2e8f0') + '</g>' + brain(200, 30, 0.5) + lab(200, 142, 'chỉ vài món', 'just a few items'), 184);
  var figLink = card(link(50, 60, 3, 110) + link(238, 60, 13, 110) + lab(105, 122, 'mới học', 'just learned') + lab(293, 122, 'dùng nhiều', 'used often', GREEN), 160);
  var figSleep = card(box(10, 10, 380, 146, NIGHT, 12) + moon(46, 46, 1) + dot(96, 34, 2, '#f8fafc') + dot(134, 56, 2, '#f8fafc') + box(34, 118, 210, 18, '#a16207', 4) + path('M36,136 V148 M240,136 V148', '#a16207', 7) + box(42, 96, 50, 22, '#f8fafc', 8) + dot(78, 90, 17, '#fcd9b6', ' stroke="#0f172a" stroke-width="2"') + path('M70,92 q4,3 8,0 M82,92 q3,3 6,0', INK, 2) + path('M98,118 Q100,88 130,92 L238,98 V118 Z', LINE, 2, '#60a5fa') +
    dot(152, 74, 4, '#f8fafc') + dot(176, 62, 6, '#f8fafc') + '<ellipse cx="292" cy="74" rx="88" ry="52" fill="#f8fafc"/>' + link(258, 74, 7, 70) + path('M246,46 Q292,24 336,46 M336,46 l-3,-12 M336,46 l-13,1', GREEN, 4) + lab(200, 188, 'phát lại lúc ngủ', 'replayed in sleep'), 226);

  /* Chain 2: forgetting and recalling. */
  var figForget = card(brain(110, 84, 1.5) + bit(94, 70, '#fde047') + S.arrow(196, 84, 238, 84, '#64748b', 4) + bit(256, 44, '#e2e8f0', ' stroke-dasharray="5 5" opacity="0.8"') + bit(306, 74, '#f1f5f9', ' stroke-dasharray="5 5" opacity="0.6"') + bit(262, 106, '#f8fafc', ' stroke-dasharray="5 5" opacity="0.45"') + lab(110, 180, 'hay dùng', 'often used', GREEN) + lab(300, 180, 'ít dùng', 'rarely used'), 216);
  var figRecall = card(shutBook(54, 76, 1.1) + ask(54, 34, 0.7) + S.arrow(94, 76, 132, 76, BLUE, 4) + brain(190, 76, 1.05) + S.arrow(248, 76, 286, 76, GREEN, 4) + bulb(336, 80, 1.15) + lab(54, 144, 'tự hỏi', 'ask') + lab(190, 144, 'lục tìm', 'search') + lab(336, 144, 'nhớ ra', 'recall', GREEN), 182);
  var figFluent = card(box(10, 10, 184, 128, '#fef3c7', 12) + box(206, 10, 184, 128, '#e2e8f0', 12) + child(56, 72, 0.95, '#93c5fd') + openBook(138, 80, 0.95) + child(252, 72, 0.95, '#93c5fd') + shutBook(338, 92, 0.85) + ask(338, 48, 0.8, RED) + lab(102, 170, 'thấy quen', 'looks familiar') + lab(298, 170, 'nhớ được chưa', 'can I recall it'), 208);
  function week(y, days, fill) { return [0, 1, 2, 3, 4, 5, 6].map(function (d) { return box(20 + d * 52, y, 46, 46, days[d] ? fill : '#ffffff', 6, '#94a3b8') + (days[d] ? Array.from({ length: days[d] }, function (_, i) { return box(30 + d * 52, y + 34 - i * 9, 26, 6, BLUE, 2); }).join('') : ''); }).join(''); }
  var figSpaced = card(week(12, [0, 0, 0, 0, 0, 3, 0], '#fee2e2') + lab(200, 84, 'dồn vào một tối', 'all in one night', RED) + week(122, [1, 0, 1, 0, 0, 1, 0], '#dcfce7') + lab(200, 194, 'giãn ra vài ngày', 'spread over days', GREEN), 230);

  /* Summary map */
  function stop(x, y, art, vi, en, fill) { return box(x, y, 170, 128, '#ffffff', 12, '#94a3b8') + art + lab(x + 85, y + 94, vi, en, fill); }
  var figSummary = card(stop(10, 10, child(52, 46, 0.6, '#93c5fd') + openBook(126, 48, 0.8), 'chú ý', 'attention') + S.arrow(184, 74, 216, 74, LINE, 4) + stop(220, 10, box(256, 66, 98, 8, '#a16207', 2) + bit(262, 41, '#bfdbfe') + bit(312, 41, '#fde68a'), 'giữ tạm', 'held briefly') +
    S.arrow(305, 142, 305, 170, LINE, 4) + stop(220, 174, link(268, 214, 11, 76), 'nối mạnh', 'links grow', GREEN) + S.arrow(216, 238, 184, 238, LINE, 4) + stop(10, 174, bulb(95, 220, 0.95), 'nhớ lâu', 'remembered', GREEN) +
    S.arrow(305, 348, 305, 306, GREEN, 4) + box(204, 352, 186, 118, '#dcfce7', 12, GREEN) + lab(297, 382, 'tự nhớ, ngủ', 'recall, sleep', GREEN) + lab(297, 434, 'ôn cách ngày', 'spaced review', GREEN) +
    S.arrow(95, 306, 95, 348, '#64748b', 4) + box(10, 352, 170, 118, '#f1f5f9', 12, '#94a3b8') + lab(95, 382, 'ít dùng', 'if unused') + lab(95, 434, 'thì phai', 'it fades'), 482);

  /* p1: the link before and after summer, four guesses. */
  var ROWS = [['A', 0], ['B', 6], ['C', 13], ['D', 20]];
  var figP1 = card(lab(136, 28, 'trước hè', 'before') + lab(306, 28, 'hết hè', 'after') + ROWS.map(function (r, i) { var y = 92 + i * 62; return box(10, y - 28, 380, 56, i % 2 ? '#f1f5f9' : '#ffffff', 8) + S.t(34, y + 9, r[0], r[0], { size: 25, weight: 800, fill: INK }) + link(94, y, 13, 84) + link(264, y, r[1], 84); }).join(''), 318);
  /* p2: words left after 0, 1 and 7 days. */
  var LEFT = [[0, 20], [1, 12], [7, 9]];
  var figP2 = card(path('M30,176 H372', LINE, 3) + LEFT.map(function (d, i) { var x = 60 + i * 110, h = d[1] * 6; return box(x, 176 - h, 60, h, '#60a5fa', 3) + S.t(x + 30, 166 - h, String(d[1]), String(d[1]), { size: 24, weight: 800, fill: BLUE }); }).join('') + lab(90, 204, 'vừa thuộc', 'just learned') + lab(200, 204, '1 ngày', 'day 1') + lab(310, 204, '7 ngày', 'day 7'), 240);

  var altAttend = q('Một bạn chiếu luồng sáng chú ý vào quyển sách. Điện thoại, nốt nhạc và quả bóng ở ngoài luồng sáng, mờ đi.', 'A child shines a beam of attention on a book. A phone, a music note and a ball are outside the beam and look faint.');
  var altLink = q('Hai cặp tế bào thần kinh. Cặp mới học nối bằng nét mảnh, cặp dùng nhiều nối bằng nét đậm.', 'Two pairs of nerve cells. The newly learned pair has a thin link; the often used pair has a thick one.');
  var altRecall = q('Quyển sách gấp lại và dấu hỏi, mũi tên tới bộ não, rồi bóng đèn sáng lên.', 'A closed book with a question mark, an arrow to a brain, then a glowing bulb.');
  var altSpaced = q('Hai hàng bảy ngày. Hàng trên học ba lượt trong một tối. Hàng dưới mỗi lượt cách nhau vài ngày.', 'Two rows of seven days. Above, three sessions in one night. Below, the sessions are days apart.');
  var altForget = q('Trong não có một mẩu sáng rõ. Ba mẩu khác ở ngoài, mờ dần.', 'One bright note inside a brain. Three other notes outside, fading.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-memory',
    version: 1,
    minutes: 30,
    summary: q('Vì sao có điều học xong bay mất, có điều nhớ mãi? Con xem não làm gì với bài học, rồi chọn cách ôn cho mình.', 'Why do some things vanish after study while others stay for years? See what the brain does with a lesson, then choose how you review.'),
    terms: [q('trí nhớ làm việc', 'working memory'), q('trí nhớ dài hạn', 'long-term memory'), q('tế bào thần kinh', 'nerve cell'), q('mối nối giữa các tế bào thần kinh', 'links between nerve cells (synapses)'), q('tự nhớ lại', 'retrieval practice'), q('ôn cách ngày', 'spaced review'), q('viên giả (không có thuốc)', 'dummy pill (placebo)')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'The Present Writer', verified: '2026-12-26', title: q('Học ít, nhớ lâu: 5 phương pháp ghi nhớ chuẩn khoa học', 'Five study methods for lasting memory (Vietnamese)'), url: 'https://www.youtube.com/watch?v=3gGVgdXoWLM' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Trí nhớ hình thành và mất đi thế nào (tiếng Anh)', 'How memories form and how we lose them'), url: 'https://www.youtube.com/watch?v=yOgAbKJGrTA' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Ba mẹo học hiệu quả (tiếng Anh)', '3 tips on how to study effectively'), url: 'https://www.youtube.com/watch?v=TjPFZaMe2yw' }
    ],
    steps: {
      hook: {
        scenario: q('Trong một thí nghiệm ở Mỹ, hai nhóm sinh viên cùng học một bài đọc. Nhóm 1 đọc đi đọc lại nhiều lượt. Nhóm 2 đọc ít hơn, rồi gấp bài, tự viết ra điều mình nhớ, không ai chữa cho.', 'In an American experiment, two groups of students learned the same passage. Group 1 read it over and over. Group 2 read it less, then put it away and wrote down what they remembered, with nobody correcting them.'),
        prompt: q('Một tuần sau, cả hai nhóm kiểm tra lại. Con đoán nhóm nào nhớ được nhiều hơn?', 'A week later both groups are tested. Which group do you think remembers more?'),
        figure: { svg: figHook, alt: q('Bên trái, một bạn đọc quyển sách đang mở. Bên phải, một bạn gấp sách và viết ra giấy.', 'On the left a student reads an open book. On the right a student has shut the book and writes on paper.') },
        options: [
          { text: q('Nhóm 1, vì được đọc nhiều lượt hơn hẳn', 'Group 1, as they read it many more times') },
          { text: q('Nhóm 2, dù đọc ít và không ai chữa bài', 'Group 2, though they read less, uncorrected') },
          { text: q('Hai nhóm ngang nhau, vì học cùng một bài', 'Both the same, as they learned one passage') }
        ],
        answer: 1,
        reveal: q('Kiểm tra sau 5 phút, nhóm 1 nhỉnh hơn, 81% so với 75%. Nhưng một tuần sau, nhóm 1 chỉ còn nhớ 40%, nhóm 2 nhớ 61%. Lạ hơn nữa, chính nhóm 1 lại tin rằng mình thuộc bài lắm. Chuyện gì đã xảy ra trong đầu họ?', 'After 5 minutes group 1 was slightly ahead, 81% to 75%. But a week later group 1 remembered only 40% and group 2 remembered 61%. Stranger still, group 1 felt sure they knew it well. What went on in their heads?')
      },
      explore: {
        intro: q('Con đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu. Trò 2 dựa trên nghiên cứu với nhiều người. Hai thanh dài ngắn chỉ để so sánh, không phải số đo, và từng bạn có thể khác.', 'Guess first, then see the result. Only the first guess of each case counts. Game 2 is based on studies of many people. The two bars only compare; they are not measurements, and any one person may differ.'),
        widget: 'b8-memory/memory-lab',
        tasks: [
          { id: 'b8mm-t1', auto: true, text: q('Mở Quên ở khâu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where did it slip. Get 4 cases right on the first guess.') },
          { id: 'b8mm-t2', auto: true, text: q('Mở Lần sau nhớ ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much is left. Get 4 cases right on the first guess.') },
          { id: 'b8mm-t3', auto: false, text: q('Không mở vở, con kể ra ba điều đã học hôm qua. Nhớ được mấy điều cũng tốt. Kể xong thì đánh dấu.', 'Without opening a notebook, name three things you learned yesterday. Any number is fine. Tick when you have tried.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một điều mới đi vào đầu con thế nào', 'How something new gets into your head'),
            items: [
              { svg: figAttend, alt: altAttend, text: q('Mỗi lúc, bao nhiêu thứ tới mắt và tai con. Phần lớn trôi qua, chỉ điều con chú ý mới dễ được giữ lại.', 'So much reaches your eyes and ears at once. Most of it slips by; only what you attend to is likely to be kept.') },
              { svg: figDesk, alt: q('Một chiếc bàn nhỏ có bốn tấm thẻ. Ba tấm thẻ khác rơi xuống đất.', 'A small desk holds four cards. Three other cards have fallen to the floor.'), text: q('Trí nhớ làm việc giống mặt bàn nhỏ. Người lớn trẻ tuổi cũng chỉ giữ chừng 3 đến 5 món, trong chốc lát.', 'Working memory is like a small desk. Even young adults hold only about 3 to 5 items, and only briefly.') },
              { svg: figLink, alt: altLink, text: q('Khi con học, mối nối giữa các tế bào thần kinh thay đổi. Dùng nhiều thì mạnh lên, ít dùng thì yếu dần.', 'As you learn, the links between nerve cells change. Used often, they grow stronger; rarely used, they weaken.') },
              { svg: figSleep, alt: q('Một bạn nằm ngủ dưới trăng. Trong bong bóng, hai tế bào thần kinh nối nhau và một mũi tên lặp lại.', 'A child sleeps under the moon. In a bubble, two linked nerve cells and an arrow showing a repeat.'), text: q('Lúc con ngủ, não phát lại điều vừa học và cất cho chắc hơn. Vì thế ngủ cũng là một phần của việc học.', 'While you sleep, the brain replays what you have just learned and stores it more firmly. So sleep is part of learning.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Ta chỉ dùng 10% bộ não”? Sai. Cả bộ não đều làm việc mỗi ngày. Nhớ tốt hơn là nhờ cách học, không phải nhờ mở phần não còn cất.', '“We use only 10% of the brain”? Wrong. All of it works every day. You remember better by how you study, not by unlocking a spare part.') },
          { type: 'check', question: mc('b8mm-c1', 'explain',
            q('Vy nhìn dãy 194519752025 có một lần rồi đọc lại được đủ. Em của Vy, 6 tuổi, chỉ đọc lại được mấy số đầu. Vì sao Vy làm được?', 'Vy looks once at 194519752025 and says it all back. Vy\'s 6-year-old sibling can repeat only the first few digits. How does Vy do it?'), [
              [q('Vy thấy ba năm quen, nên chỉ phải giữ ba món', 'Vy sees three familiar years, so has three items to hold'), q('Điều đã biết giúp gom nhiều mẩu nhỏ thành một món.', 'What you already know packs many small bits into one item.'), true],
              [q('Mặt bàn trong đầu Vy rộng, đủ chỗ cho 12 món', 'The desk in Vy\'s head is wide enough for 12 items'), q('Con thử đổi sang 12 chữ số lộn xộn. Vy có còn đọc lại được dễ thế không?', 'Try 12 jumbled digits instead. Would Vy still find it so easy?')],
              [q('Nhìn một lần là dãy số vào thẳng trí nhớ dài hạn', 'One look puts the digits straight into long-term memory'), q('Nếu nhìn một lần mà nhớ lâu được thì ta đâu cần ôn bài.', 'If one look were enough for lasting memory, nobody would need to review.')],
              [q('Em của Vy lười, chứ cố lên thì cũng đọc lại hết', 'The little one is lazy and could do it by trying harder'), q('Em 6 tuổi nhìn dãy số ấy có thấy điều gì quen như Vy không?', 'Does a 6-year-old see anything familiar in that row, as Vy does?')]
            ], q('Dãy ấy là 1945, 1975 và 2025. Vì thế, càng biết nhiều thì học thêm càng nhẹ. Gặp bài mới, con thử hỏi nó giống điều gì mình đã biết.', 'The row is 1945, 1975 and 2025. So the more you know, the easier it is to learn more. With a new lesson, ask what it resembles that you already know.')) },
          {
            type: 'chain',
            title: q('Vì sao quên, và làm sao để nhớ lâu', 'Why we forget, and how to remember longer'),
            items: [
              { svg: figForget, alt: altForget, text: q('Quên bớt là chuyện bình thường, không phải con lười hay kém. Não đỡ phải ôm những điều cũ và vụn vặt.', 'Forgetting some things is normal, not laziness or lack of ability. The brain need not carry every old or tiny detail.') },
              { svg: figRecall, alt: altRecall, text: q('Mỗi lần con tự lục tìm rồi nhớ ra, lần sau tìm lại điều ấy thường dễ hơn. Tự hỏi mình cũng là học.', 'Each time you search your memory and find something, it is usually easier to find again. Quizzing yourself is learning too.') },
              { svg: figFluent, alt: q('Bên trái, một bạn nhìn sách đang mở. Bên phải, sách đã gấp và có dấu hỏi.', 'On the left a child looks at an open book. On the right the book is shut and there is a question mark.'), text: q('Đọc lại hay tô màu thấy trôi chảy vì chữ đang ở ngay trước mắt. Quen mắt chưa chắc đã là nhớ.', 'Rereading or highlighting feels smooth because the words are right there. Looking familiar is not the same as remembered.') },
              { svg: figSpaced, alt: altSpaced, text: q('Giãn các buổi ôn ra vài ngày thường nhớ lâu hơn dồn một tối. Trộn các dạng dễ lẫn cũng thường có ích.', 'Spreading review over days usually lasts longer than one big night. Mixing types that look alike often helps too.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Thẻ ghi nhớ trong app hỏi con trước, rồi mới cho xem lời giải. Con nhớ được thì lâu hơn thẻ mới quay lại, quên thì thẻ về sớm.', 'The app\'s memory cards ask first and show the answer after. If you remember, a card waits longer to return; if you forget, it comes sooner.') },
          { type: 'callout', kind: 'warning', text: q('Bỗng dưng quên nhiều, hoặc va đầu rồi quên, lú lẫn, thì phải báo người lớn đưa đi khám ngay. Đây không phải chuyện học kém.', 'Suddenly forgetting a lot, or being forgetful or confused after a knock to the head: tell an adult and get medical care at once. It is not about being bad at school.') },
          { type: 'check', question: mc('b8mm-c2', 'real-world',
            q('Thứ Sáu kiểm tra từ vựng. Từ thứ Hai, Linh có tổng cộng 60 phút để ôn. Kế hoạch nào dễ giúp Linh nhớ lâu nhất?', 'There is a vocabulary test on Friday. From Monday, Linh has 60 minutes in all to review. Which plan is most likely to help Linh remember for long?'), [
              [q('Bốn tối, mỗi tối 15 phút mở vở đọc lại thật kĩ', 'Four evenings, 15 minutes each, rereading the notes with care'), q('Chia buổi thì tốt rồi. Trong 15 phút ấy, Linh có lúc nào phải tự nhớ không?', 'The timing is good. In those 15 minutes, does Linh ever have to remember unaided?')],
              [q('Tối thứ Năm, 60 phút liền che nghĩa rồi tự hỏi', 'Thursday evening, 60 minutes straight of covering and quizzing'), q('Tự hỏi là hay. Con nhìn lại lịch, cả tuần Linh gặp các từ ấy vào mấy hôm?', 'Quizzing is good. Look at the calendar: on how many days does Linh meet the words?')],
              [q('Bốn tối, mỗi tối 15 phút che nghĩa, tự hỏi, rồi dò', 'Four evenings, 15 minutes each, covering, quizzing, checking'), q('Vừa phải lục trí nhớ, vừa gặp lại sau mỗi ngày.', 'It makes Linh search memory and meet the words again day after day.'), true],
              [q('Bốn tối, mỗi tối 15 phút tô mỗi loại từ một màu', 'Four evenings, 15 minutes each, colouring each kind of word'), q('Tô xong trang vở rất đẹp. Còn nghĩa của từ, Linh đã thử tự nói ra lần nào chưa?', 'The page looks lovely. But has Linh ever tried to say the meanings unaided?')]
            ], q('Tổng thời gian bốn kế hoạch bằng nhau, chỉ khác cách dùng. Dò lại sau khi tự hỏi cũng quan trọng, để không nhớ nhầm.', 'All four plans take the same time; only its use differs. Checking after each quiz matters too, so that mistakes do not stick.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Chú ý dẫn tới giữ chốc lát, rồi mối nối mạnh lên, rồi nhớ lâu. Tự nhớ lại, giãn ngày và ngủ giúp mối nối mạnh lên. Ít dùng thì trí nhớ phai bớt.', 'Attention leads to holding briefly, then links grow stronger, then lasting memory. Recalling, spacing and sleep strengthen the links. Rarely used memories fade.') },
        keyPoints: [
          { svg: figAttend, alt: altAttend, text: q('Chú ý vào một việc thì điều mới dễ lọt vào.', 'Attend to one thing so new ideas can get in.') },
          { svg: figLink, alt: altLink, text: q('Mối nối được dùng nhiều thì mạnh lên, ít dùng thì yếu đi.', 'Links used often grow stronger; unused ones weaken.') },
          { svg: figForget, alt: altForget, text: q('Quên bớt là bình thường, đôi khi còn có ích.', 'Forgetting some things is normal and sometimes useful.') },
          { svg: figRecall, alt: altRecall, text: q('Tự nhớ lại rồi dò, đừng chỉ đọc lại.', 'Recall, then check; do not just reread.') },
          { svg: figSpaced, alt: altSpaced, text: q('Giãn buổi ôn, trộn dạng bài và ngủ đủ.', 'Space your reviews, mix problem types and sleep enough.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Bài ấy kể tín hiệu chạy theo dây thần kinh về não. Ở đây con thấy não làm gì với tín hiệu để giữ lại thành trí nhớ.', 'That lesson follows signals along nerves to the brain. Here you see what the brain does with them to make memories.') },
          { lesson: 'b7-responses', note: q('Con vật cũng học được nhờ gặp đi gặp lại. Mối nối giữa các tế bào thần kinh là một phần lời giải cho chuyện ấy.', 'Animals also learn by meeting something again and again. Links between nerve cells are part of the reason.') }
        ]
      },
      practice: {
        questions: [
          mc('b8mm-p1', 'connect',
            q('Mi đàn trơn một bản nhạc rồi nghỉ cả hè. Hết hè Mi đàn vấp, nhưng tập hai buổi là trơn lại, nhanh hơn hẳn hồi mới học. Nét càng đậm, mối nối càng mạnh. Hình nào hợp nhất?', 'Mi plays a piece smoothly, then takes the whole summer off. Afterwards Mi stumbles, but two practices bring it back, far faster than the first time. A thicker line means a stronger link. Which picture fits best?'), [
              [q('Hình A', 'Picture A'), q('Nếu chẳng còn gì thì tập lại phải lâu như hồi đầu. Mi mất mấy buổi?', 'If nothing were left, it would take as long as the first time. How many practices did Mi need?')],
              [q('Hình B', 'Picture B'), q('Đàn vấp vì mối nối yếu đi, tập lại nhanh vì vẫn còn dấu cũ.', 'Mi stumbles because the link is weaker, and recovers fast because a trace is left.'), true],
              [q('Hình C', 'Picture C'), q('Nếu y như trước hè thì vì sao Mi lại đàn vấp?', 'If it were just as before, why would Mi stumble?')],
              [q('Hình D', 'Picture D'), q('Cả hè Mi có chạm vào đàn không? Điều gì làm nét nối đậm lên?', 'Did Mi touch the piano in summer? What makes a link thicker?')]
            ], q('Điều con tưởng đã quên hẳn nhiều khi vẫn để lại dấu. Học lại thường nhanh hơn học lần đầu, nên đừng nản khi mở vở cũ mà thấy lạ. Hình vẽ rút gọn thôi, vì một bản nhạc nhờ tới rất nhiều mối nối.', 'Things you think are gone often leave a trace. Relearning is usually faster than the first time, so do not lose heart when an old notebook looks strange. The picture is simplified: one piece of music relies on a great many links.'),
            { svg: figP1, alt: q('Bốn hàng A, B, C, D. Trước hè nét nối đều đậm như nhau. Hết hè: A không còn nét nối, B nét mảnh hơn, C như cũ, D đậm hơn.', 'Four rows A, B, C, D. Before summer every link is equally thick. After it: A has no link, B a thinner one, C the same, D a thicker one.') }),
          {
            id: 'b8mm-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử Nam thuộc 20 từ rồi không ôn. Hình ghi số từ Nam còn nhớ. Tính trung bình mỗi ngày, ngày đầu Nam quên nhiều gấp mấy lần 6 ngày sau đó?', 'Suppose Nam learns 20 words and never reviews them. The picture shows how many Nam still knows. Counting words lost per day, how many times faster is the first day than the 6 days after it?'),
            figure: { svg: figP2, alt: q('Ba cột. Vừa thuộc 20 từ, sau 1 ngày còn 12 từ, sau 7 ngày còn 9 từ.', 'Three bars. Just learned: 20 words; after 1 day: 12 words; after 7 days: 9 words.') },
            answer: 16, tolerance: 0.01, unit: q('lần', 'times'),
            commonErrors: [
              { value: 0.5, feedback: q('Đó là số từ quên mỗi ngày ở đoạn sau. Con so ngày đầu với con số này nữa.', 'That is the number of words lost per day later on. Now compare the first day with it.') },
              { value: 8, feedback: q('Đó là số từ quên trong ngày đầu. Đề hỏi gấp mấy lần mỗi ngày về sau.', 'That is how many words are lost on day one. The question asks how many times the later daily loss it is.') }
            ],
            wrongFeedback: q('Con tìm hai con số. Ngày đầu mất mấy từ? 6 ngày sau mất tổng cộng mấy từ, chia đều thì mỗi ngày mất bao nhiêu?', 'Find two numbers. How many words go on day one? How many go in the next 6 days altogether, and how many is that per day?'),
            explain: q('Ngày đầu quên 20 − 12 = 8 từ. 6 ngày sau quên 12 − 9 = 3 từ, mỗi ngày 0,5 từ. 8 : 0,5 = 16 lần. Số ở đây là giả sử, nhưng nghiên cứu cũng thấy ta thường quên nhanh nhất lúc mới học. Vì thế đừng để buổi ôn đầu tiên quá muộn.', 'Day one loses 20 − 12 = 8 words. The next 6 days lose 12 − 9 = 3 words, or 0.5 a day. 8 : 0.5 = 16 times. These numbers are made up, but studies also find that we usually forget fastest soon after learning. So do not leave the first review too late.')
          },
          mc('b8mm-p3', 'find-error',
            q('Nhà Hà đổi mật khẩu wifi ba lần trong năm. Giờ Hà gõ ngay được mật khẩu mới, còn hai cái cũ thì chịu. Hà bảo: “Học ba mà quên hai, trí nhớ tớ hỏng rồi.” Hà nhầm ở đâu?', 'Ha\'s family changed the wifi password three times this year. Ha types the new one at once but cannot recall the two old ones. Ha says: “Two out of three forgotten, my memory is broken.” Where is Ha wrong?'), [
              [q('Hà chưa thử tập cho não chạy hết công suất', 'Ha has not yet trained the brain to run at full power'), q('Con xem lại ô nói về 10% bộ não. Ở đó có phần não nào đang nằm chờ không?', 'Look again at the note about 10% of the brain. Is any part waiting idle?')],
              [q('Hà nên học thuộc lại cả hai mật khẩu cũ', 'Ha ought to learn both of the old passwords again'), q('Nhớ thêm hai cái ấy thì lúc gõ, Hà nhanh hơn hay dễ lẫn hơn?', 'With those two back in mind, would Ha type faster or mix them up?')],
              [q('Hà tính sai, quên hai trên ba là rất ít', 'Ha counted wrong: two out of three is very little'), q('Hai trên ba là nhiều đấy. Vấn đề là hai cái bị quên ấy còn dùng làm gì không?', 'Two out of three is a lot. The point is whether those two are any use now.')],
              [q('Hai cái cũ hết dùng, quên đi thì đỡ lẫn', 'The old ones are useless, and losing them avoids mix-ups'), q('Trí nhớ tốt là nhớ được điều đang cần, không phải giữ mọi thứ.', 'A good memory finds what is needed now; it does not keep everything.'), true]
            ], q('Các nhà khoa học cho rằng quên giúp ta bớt dựa vào thông tin đã cũ. Còn điều nào con vẫn cần mà hay quên thì gặp lại nó thêm vài lần.', 'Scientists think forgetting helps us rely less on out-of-date information. If you still need something and keep losing it, meet it again a few more times.')),
          {
            id: 'b8mm-p4', type: 'order', kind: 'real-world',
            prompt: q('Thảo ôn bài Đòn bẩy mới học hôm qua, theo cách tự kiểm tra. Con xếp các việc theo thứ tự hợp lí.', 'Thao reviews yesterday\'s lesson on levers by self-testing. Put the steps in a sensible order.'),
            items: [
              { text: q('Gấp vở, viết ra giấy mọi điều còn nhớ', 'Close the notebook and write down all that is still in mind') },
              { text: q('Mở vở, dò xem tờ giấy sai và thiếu chỗ nào', 'Open the notebook and find what the sheet has wrong or missing') },
              { text: q('Học lại đúng những chỗ vừa thấy sai, thiếu', 'Study again just the parts found wrong or missing') },
              { text: q('Vài hôm sau, gấp vở và thử lại các chỗ ấy', 'A few days later, close the notebook and try those parts again') }
            ],
            wrongFeedback: q('Con nghĩ xem, nếu vở đang mở sẵn thì Thảo có biết mình nhớ được gì không? Và dò xong mới biết chỗ nào cần làm gì.', 'If the notebook is open from the start, can Thao tell what is really in memory? And only after checking is it clear which parts need work.'),
            explain: q('Thảo thử nhớ trước khi mở vở, nên mới biết mình hổng chỗ nào. Lúc đầu viết được ít cũng không sao, vì cố nhớ rồi dò lại đã là học. Thời gian còn lại dành cho đúng chỗ cần.', 'Thao tries to remember before opening the notebook, and so sees where the gaps are. Writing little at first is fine: trying and then checking is already learning. The time left goes to the parts that need it.')
          },
          mc('b8mm-p5', 'what-if',
            q('Trà làm liền 10 bài tính chu vi, đúng cả. Vào bài kiểm tra có cả chu vi lẫn diện tích, Trà lại dùng nhầm công thức. Nếu Trà đổi sang luyện trộn hai dạng thì buổi đầu dễ ra sao?', 'Tra does 10 perimeter problems in a row, all right. In a test with both perimeter and area, Tra uses the wrong formula. If Tra switches to practising both kinds mixed, how is the first session likely to go?'), [
              [q('Sai nhiều hơn, nhưng tập được cách chọn công thức', 'More mistakes, but practice at choosing the formula'), q('Làm liền một dạng thì khỏi phải chọn, mà bài kiểm tra lại bắt chọn.', 'With one kind in a row there is nothing to choose, yet the test demands a choice.'), true],
              [q('Đúng hết ngay, vì trộn dạng làm bài toán dễ hơn', 'All right at once, as mixing makes the problems easier'), q('Mỗi bài lại phải nghĩ xem dùng công thức nào. Việc ấy nhẹ hơn hay nặng hơn?', 'Each problem now needs a decision about the formula. Is that lighter or heavier work?')],
              [q('Sai nhiều hơn, tức là cách này hỏng, nên bỏ ngay', 'More mistakes, so the method fails and should be dropped'), q('Sai trong lúc luyện và sai trong bài kiểm tra có giống nhau không?', 'Is a mistake in practice the same as a mistake in the test?')],
              [q('Chẳng khác gì, vì vẫn là ngần ấy bài toán cả thôi', 'No different, as it is the same number of problems'), q('Số bài như nhau, nhưng Trà phải nghĩ thêm điều gì trước khi tính?', 'The number is the same, but what must Tra now decide before working it out?')]
            ], q('Trong các nghiên cứu, người học thường thấy luyện trộn khó và kém vui hơn, dù về sau làm bài tốt hơn. Trà có thể làm vài bài từng dạng cho hiểu trước, rồi mới trộn.', 'In studies, learners often find mixed practice harder and less fun, though they do better later. Tra can do a few of each kind first to understand them, then mix.')),
          mc('b8mm-p6', 'find-error',
            q('Thứ Hai, Khánh bật nhạc, học 10 từ như “cat”, “sun”. Thứ Ba không nhạc, học 10 từ như “environment”. Đều kiểm tra sau một ngày, được 9 và 5 từ. Khánh kết luận: “Nhạc giúp nhớ.” Phép thử hỏng ở đâu?', 'On Monday, with music, Khanh learns 10 words like “cat” and “sun”. On Tuesday, without music, 10 words like “environment”. Tested a day later each time, Khanh gets 9 and 5. Khanh concludes: “Music helps.” What spoils the test?'), [
              [q('Kiểm tra sau một ngày là quá sớm để biết', 'Testing one day later is too soon to tell anything'), q('Cả hai lần đều chờ một ngày, nên chỗ này công bằng. Con tìm chỗ không giống nhau.', 'Both waited one day, so that part is fair. Look for what was not the same.')],
              [q('Hai tối học hai loại từ khó dễ khác nhau', 'The two evenings used words of different difficulty'), q('Có hai thứ cùng đổi, nên chưa biết thứ nào làm điểm chênh.', 'Two things changed at once, so we cannot tell which one made the gap.'), true],
              [q('9 với 5 gần bằng nhau, coi như hoà thôi', 'Scores of 9 and 5 are close enough to call a draw'), q('Trên 10 từ mà chênh 4 từ thì không nhỏ. Con xem vì sao lại chênh.', 'A gap of 4 out of 10 is not small. Ask where the gap comes from.')],
              [q('Khánh phải bật nhạc cả hai tối mới đúng', 'Khanh should have played music on both evenings'), q('Tối nào cũng có nhạc thì so nhạc với cái gì?', 'If both evenings had music, what would music be compared with?')]
            ], q('Muốn công bằng, hai tối phải học từ khó như nhau, cùng số phút, chỉ khác có nhạc hay không. Tốt hơn nữa là nhờ nhiều bạn cùng thử. Lời khuyên nào về trí nhớ con cũng có thể soi theo cách ấy.', 'For a fair test, use equally hard words and equal time on both evenings, so that only the music differs. Better still, have many friends try. You can check any memory tip this way.'))
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để giúp một quán ăn, đọc một quảng cáo và viết cho một người bạn.', 'Use what you have learned to help a restaurant, read an advert and write to a friend.'),
        mission: q('Chọn 10 từ tiếng Anh khó như nhau. 5 từ con chỉ đọc lại, 5 từ con che nghĩa rồi tự hỏi, mỗi bên 5 phút. Ba ngày sau nhờ người nhà kiểm tra. Một người thử thì chưa đủ kết luận, nên con rủ thêm bạn và người nhà cùng làm.', 'Pick 10 equally hard English words. Just reread 5 of them; cover and quiz yourself on the other 5, five minutes each. Three days later ask someone at home to test you. One person is not enough to prove anything, so invite friends and family to try too.'),
        questions: [
          mc('b8mm-a1', 'real-world',
            q('Chị Hoa phục vụ quán cơm. Một bàn gọi sáu món, chị đang nhẩm thì bàn bên hỏi giá liền mấy câu. Vào tới bếp, chị quên hai món. Quán nên đổi gì để bớt nhầm?', 'Hoa waits tables at a rice restaurant. One table orders six dishes. While Hoa repeats them silently, the next table asks several questions about prices. By the kitchen, two dishes are gone. What should the restaurant change?'), [
              [q('Trừ lương mỗi lần quên, để chị cố nhớ hơn', 'Cut pay for each slip so that Hoa tries harder'), q('Chị Hoa có cố nhẩm rồi. Lúc lo bị trừ lương, mặt bàn trong đầu chị có rộng thêm không?', 'Hoa was already trying. Does worrying about pay make the desk in the head any bigger?')],
              [q('Dặn chị vừa trả lời khách vừa nhẩm to lên', 'Have Hoa answer guests while repeating the order aloud'), q('Hai việc cùng cần tới lời nói. Chị làm cả hai một lúc được không?', 'Both jobs need words. Can Hoa do the two at once?')],
              [q('Tìm người trẻ hơn, nhớ được vài chục món', 'Hire someone younger who can hold dozens of dishes'), q('Con xem lại, người lớn trẻ tuổi giữ được chừng mấy món một lúc?', 'Look back: about how many items can young adults hold at once?')],
              [q('Ghi từng món ra giấy ngay lúc khách gọi', 'Write down each dish the moment it is ordered'), q('Tờ giấy giữ hộ, nên câu hỏi chen ngang không xoá mất món nào.', 'The paper holds the list, so an interruption wipes nothing out.'), true]
            ], q('Sáu món đã chật mặt bàn, thêm câu hỏi giá thì có món rơi mất. Ai cũng vậy, kể cả người rất giỏi. Con cũng nên ghi lời cô dặn vào sổ, để đầu óc rảnh mà nghĩ.', 'Six dishes already crowd the desk, and questions about prices push some off. This happens to everyone, even very able people. Write your teacher\'s reminders in a notebook too, and keep your mind free for thinking.')),
          mc('b8mm-a2', 'real-world',
            q('Quảng cáo viên “Siêu nhớ” viết: “80 trên 100 bạn uống một tháng thấy nhớ tốt hơn.” Giả sử 100 bạn khác uống viên giả, y hệt nhưng không có thuốc, 79 bạn cũng thấy vậy. Con rút ra điều gì?', 'An advert for “Super Memory” pills says: “80 out of 100 students felt their memory improve after a month.” Suppose another 100 took dummy pills, identical but with no medicine, and 79 felt the same. What do you conclude?'), [
              [q('Viên thật tốt, vì 80 bạn là con số rất lớn', 'The real pill is good, as 80 students is a big number'), q('80 nghe lớn thật. Nhưng những bạn không uống thuốc nào thì được bao nhiêu?', '80 does sound big. But what was the figure for students who took no medicine?')],
              [q('Viên giả cũng tốt, nên mua viên nào cũng được', 'The dummy pill works too, so either one is worth buying'), q('Viên giả không có thuốc. Vậy có phải nhờ viên ấy mà các bạn thấy khá lên không?', 'The dummy has no medicine. Was it really the pill that made them feel better?')],
              [q('Chưa thấy viên thật giúp gì hơn viên giả', 'There is no sign that the real pill beats the dummy'), q('Hai nhóm gần như nhau, nên cảm giác khá lên có thể đến từ chuyện khác.', 'The groups are nearly equal, so feeling better may come from something else.'), true],
              [q('Phải uống lâu hơn nữa thì thuốc mới có tác dụng', 'It just needs to be taken longer before it works'), q('Đó là điều con mong, hay điều hai con số kia cho thấy?', 'Is that a hope, or something the two numbers show?')]
            ], q('Các bác sĩ nói chưa có bằng chứng viên “bổ não” làm người khoẻ nhớ tốt hơn hẳn, mà uống bừa còn có thể đau đầu, mất ngủ. Con đừng tự mua uống. Nếu hay quên kéo dài, con nói với bố mẹ để đi khám.', 'Doctors say there is no evidence that “brain pills” greatly improve memory in healthy people, and careless use can bring headaches or poor sleep. Do not buy and take them yourself. If you stay forgetful for a long time, tell your parents and see a doctor.')),
          {
            id: 'b8mm-a3', type: 'open', kind: 'explain',
            prompt: q('9 giờ tối, bạn thân nhắn: “Tớ dốt quá, hôm qua đọc bài năm lần mà giờ quên gần hết. Mai kiểm tra rồi, chắc tớ thức trắng đọc lại.” Con viết câu trả lời cho bạn.', 'At 9 p.m. your best friend texts: “I am so stupid. I read the lesson five times yesterday and now most of it is gone. The test is tomorrow, so I will stay up all night rereading.” Write your reply.'),
            points: [
              q('An ủi bạn: quên sau một ngày là chuyện bình thường, không phải vì dốt.', 'Comfort your friend: forgetting after a day is normal, not stupidity.'),
              q('Chỉ việc làm được ngay tối nay: gấp vở, tự viết ra, dò lại chỗ thiếu, rồi đi ngủ.', 'Give something to do tonight: close the notebook, write it out, check the gaps, then go to bed.'),
              q('Rủ bạn lần sau ôn sớm, chia ra vài buổi, đố nhau.', 'Suggest starting earlier next time, splitting it into sessions and quizzing each other.')
            ],
            model: q('Cậu không dốt đâu, ai học xong một hôm cũng quên bớt mà. Giờ cậu gấp vở, viết ra những gì còn nhớ, rồi mở ra dò chỗ thiếu. Làm chừng nửa tiếng thôi rồi ngủ nhé, vì lúc ngủ não còn cất bài giúp cậu. Tuần sau tụi mình học sớm hơn, mỗi hôm đố nhau mười phút đi!', 'You are not stupid; everyone loses some of it after a day. Close your notebook, write what you still know, then check what is missing. Do that for about half an hour and go to sleep, because your brain stores the lesson while you sleep. Next week let us start earlier and quiz each other ten minutes a day!'),
            explain: q('Bạn cần được an ủi trước, rồi mới nghe được lời khuyên. Một việc nhỏ làm ngay có ích hơn câu “cố lên”.', 'Your friend needs comfort first and can then hear advice. One small thing to do now helps more than “try harder”.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8mm-r1', front: q('Vì sao đang nhẩm một dãy số mà có người hỏi chuyện thì dễ quên?', 'Why do you lose a number you are repeating when someone talks to you?'), back: q('Trí nhớ làm việc chỉ giữ được vài món trong chốc lát. Việc mới chen vào thì món cũ dễ rơi mất.', 'Working memory holds only a few items briefly. When something new comes in, old items are easily lost.') },
          { id: 'b8mm-r2', front: q('Khi con luyện nhiều, trong não có gì thay đổi?', 'What changes in your brain when you practise a lot?'), back: q('Mối nối giữa các tế bào thần kinh được dùng nhiều nên mạnh lên. Ít dùng thì mối nối yếu dần.', 'Links between nerve cells are used often and grow stronger. Rarely used links weaken.') },
          { id: 'b8mm-r3', front: q('Đọc lại thấy trôi chảy, vậy đã thuộc chưa?', 'Rereading feels smooth. Do you know it yet?'), back: q('Chưa chắc. Con gấp vở, tự nói ra hoặc viết ra, rồi mở vở dò lại.', 'Not necessarily. Close the notebook, say it or write it out, then open it and check.') },
          { id: 'b8mm-r4', front: q('Cùng một tiếng ôn bài, chia thế nào để nhớ lâu hơn?', 'You have one hour to review. How do you split it to remember longer?'), back: q('Chia ra vài ngày thường tốt hơn dồn vào một tối. Đêm nào cũng ngủ đủ.', 'Spreading it over several days is usually better than one evening. Get enough sleep every night.') },
          { id: 'b8mm-r5', front: q('Quên nhiều kiểu nào thì phải báo người lớn ngay?', 'What kind of forgetting must you tell an adult about at once?'), back: q('Bỗng dưng quên nhiều, hoặc quên, lú lẫn sau khi va đầu. Cần đi khám ngay.', 'Suddenly forgetting a lot, or being forgetful or confused after a knock to the head. Get medical care at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
