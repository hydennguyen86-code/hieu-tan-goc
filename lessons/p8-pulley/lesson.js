/* Lesson: p8-pulley — Ròng rọc giúp mình được gì?: ròng rọc cố định đổi hướng kéo, ròng rọc động chia đôi lực và nhân đôi đoạn dây, chọn hệ cho việc thật (mở rộng KHTN 8, Bài 19). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang, trừ khi ghi khác):
 * - Ròng rọc thường chỉ đổi hướng lực, không đổi độ lớn; hệ nhiều ròng rọc: đếm số dây kéo trực tiếp lên vật, nếu không có ma sát thì lực ra xấp xỉ số ấy nhân lực căng:
 *   OpenStax, College Physics 2e, mục 9.5 Simple Machines, https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines .
 * - Một ròng rọc động: lực còn một nửa, phải kéo đoạn dây dài gấp đôi; không đếm đoạn dây chỉ đổi hướng; cột cờ, giếng, rèm, cần cẩu; đối trọng thang máy giúp máy nhỏ hơn:
 *   TeachEngineering (University of Colorado Boulder), Powerful Pulleys, https://www.teachengineering.org/lessons/view/cub_simple_lesson05 .
 * - Cứu hộ: quãng đường dây so với quãng đường vật cho biết số lần lợi lực; hệ 3:1 ngoài đời gần với 2:1 vì ma sát; ròng rọc chuyển hướng cho người kéo đứng tránh sang bên:
 *   R. B. Kauffman, Frostburg State University, Swiftwater Rescue, chương 6 (PDF), https://www.frostburg.edu/faculty/rkauffman/_files/images_swr/Ch06_PulleySystems_v2.pdf .
 * - Đối trọng nặng bằng cabin cộng 40 tới 50 % tải, máy chỉ lo phần chênh lệch và ma sát: Explain that Stuff, http://www.explainthatstuff.com/how-elevators-work.html .
 * - Bánh xe ròng rọc cố định là đòn bẩy hai cánh tay đòn bằng nhau: PhysicsTeacher.in, https://physicsteacher.in/2021/10/02/how-is-pulley-a-kind-of-lever-explanation (trang dạy học, không phải trường đại học).
 * - Tránh xa vật đang treo, không để vật treo trên đầu người, không đu lên móc hay lên vật: OSHA, Shipyard eTool, Use of Gear, https://www.osha.gov/etools/shipyard/general-requirements/materials-handling/gear ;
 *   vùng dưới vật treo lâu là vùng nguy hiểm, hạn chế ra vào: HSE, https://hse.gov.uk/work-equipment-machinery/planning-organising-lifting-operations.htm .
 * - Không quấn dây quanh bàn tay, dây nhỏ quấn ngón tay cũng gây thương tích nặng khi bị giật; nên vòng dây qua cọc: Animated Knots, https://animatedknots.com/safety ;
 *   không quấn quanh tay hay phần nào của cơ thể: Crane Inspection & Certification Bureau, https://blog.cicb.com/using-tag-lines-to-control-loads .
 * Trọng lượng, độ cao, tên người và chuyện trong bài là giả sử. Phép tính bỏ qua ma sát và khối lượng ròng rọc, trừ khi đề nói khác. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-pulley/rope-lab'].model.draw;
  var path = D.path, box = D.box, dot = D.dot, beam = D.beam, wheel = D.wheel, crate = D.crate, person = D.person, sys = D.sys, counted = D.counted;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', LINE = '#334155', ROPE = '#a16207';
  function nb(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (cm|m|N)(?![a-zà-ỹ])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + s + '</g>'; }
  function floor(y, x1, x2) { return path('M' + (x1 || 14) + ',' + y + ' H' + (x2 || 386), '#78716c', 4); }
  function cord(d) { return path(d, ROPE, 5); }
  function bucket(x, y) { return path('M' + (x - 17) + ',' + (y + 14) + ' Q' + x + ',' + (y - 14) + ' ' + (x + 17) + ',' + (y + 14), LINE, 3) + '<path d="M' + (x - 20) + ',' + (y + 14) + ' H' + (x + 20) + ' L' + (x + 14) + ',' + (y + 46) + ' H' + (x - 14) + ' Z" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2.5"/>'; }

  var figHook = card(floor(226) + sys({ k: 'fix1', ly: 158, nohand: true, hy: 146, w: 62, h: 46 }) + person(258, 224, 220, 148) + same(96, 190, '150 N') + S.t(330, 130, '?', '?', { size: 44, weight: 800, fill: RED }), 240);

  /* learning part 1: fixed pulley */
  var figWell = card(path('M130,226 V24 M270,226 V24', '#a16207', 9) + beam(116, 284) + path('M200,24 V58', LINE, 5) + wheel(200, 58) + cord('M180,120 V58 A20,20 0 0 1 220,58 L250,132') + bucket(180, 120) + '<ellipse cx="190" cy="206" rx="52" ry="13" fill="#0c4a6e"/>' + path('M138,206 V228 H242 V206', LINE, 4) + person(300, 226, 250, 134), 240);
  var figEqual = card(floor(226) + sys({ k: 'fix1', ly: 140, hy: 128, w: 52, h: 46 }) + go(136, 186, 136, 140, RED) + go(256, 110, 256, 156, BLUE) + lab(70, 170, 'giữ vật', 'holds load', RED) + lab(332, 140, 'tay kéo', 'pull', BLUE), 240);
  var figWheel = card(cord('M130,206 V104 A70,70 0 0 1 270,104 V206') + '<circle cx="200" cy="104" r="66" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="4"/>' + path('M134,104 H266', RED, 6) + dot(200, 104, 7, INK, INK) + same(200, 82, 'O') + go(130, 180, 130, 214, ROPE) + go(270, 180, 270, 214, BLUE) + lab(76, 190, 'vật', 'load') + lab(322, 190, 'tay', 'hand', BLUE) + same(200, 140, '='), 236);
  var figFlag = card(floor(226) + path('M200,224 V26', '#64748b', 7) + dot(200, 22, 6, '#fbbf24') + wheel(222, 44) + cord('M242,196 V44') + cord('M207,44 V168') + '<path d="M207,92 H140 V138 H207 Z" fill="#dc2626" stroke="' + LINE + '" stroke-width="2.5"/>' + go(118, 136, 118, 94, RED) + person(284, 224, 242, 156) + go(330, 122, 330, 166, BLUE), 240);

  /* learning part 2: movable pulley */
  var figMove = card(sys({ k: 'mov1', hy: 60 }) + go(300, 190, 300, 128, RED) + go(248, 66, 248, 28, BLUE) + floor(226), 240);
  var figTwo = card(sys({ k: 'mov1', hy: 60 }) + counted('mov1', 132, 0) + floor(226) + lab(330, 112, 'một nửa', 'a half', RED) + lab(82, 112, 'một nửa', 'a half', RED), 240);
  var figTrade = card(sys({ k: 'mov1', hy: 112 }) + go(262, 112, 262, 32, BLUE) + go(148, 214, 148, 174, RED) + same(300, 80, '2 m', BLUE) + same(108, 202, '1 m', RED) + floor(226), 240);
  var figThree = card(sys({ k: 'tri2' }) + counted('tri2', 132, 0) + floor(226), 240);

  /* learning part 3: real settings */
  var figHoist = card(floor(226) + box(18, 60, 76, 164, '#fecaca', 2) + path('M18,114 H94 M18,170 H94', LINE, 3) + box(38, 74, 22, 26, '#e0f2fe') + box(38, 128, 22, 26, '#e0f2fe') + sys({ k: 'mov2', nohand: true, hy: 152, w: 64, h: 34 }) + person(330, 224, 272, 176) + cord('M220,150 L272,176') + go(262, 104, 262, 142, BLUE), 240);
  var figCurtain = card(box(90, 44, 190, 160, '#e0f2fe') + path('M185,44 V204 M90,124 H280', LINE, 3) + '<path d="M84,40 H286 V112 H84 Z" fill="#fda4af" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M84,64 H286 M84,88 H286', '#9f1239', 2) + box(74, 24, 246, 14, '#cbd5e1') + cord('M185,112 V31 H304 V170') + wheel(185, 31).replace(/r="17"/, 'r="8"') + wheel(304, 31).replace(/r="17"/, 'r="8"') + dot(304, 172, 8, '#f2c79b') + go(340, 128, 340, 172, BLUE) + go(52, 130, 52, 86, RED), 232);
  function lift(people, y1, y2) {
    var s = path('M96,8 V232 M304,8 V232', '#94a3b8', 6) + box(150, 4, 100, 8, '#cbd5e1') + path('M200,12 V62', LINE, 5) + '<circle cx="200" cy="66" r="47" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="3"/>' + cord('M150,' + y1 + ' V66 A50,50 0 0 1 250,66 V' + y2) + dot(200, 66, 5, LINE);
    s += box(114, y1, 72, 76, '#fef9c3', 3) + box(230, y2, 40, 66, '#64748b', 3) + path('M230,' + (y2 + 22) + ' H270 M230,' + (y2 + 44) + ' H270', '#e2e8f0', 2.5);
    for (var i = 0; i < people; i++) { var px = 126 + (i % 3) * 24, py = y1 + 74 - (i > 2 ? 36 : 0); s += path('M' + px + ',' + py + ' v-16', ['#0d9488', '#7c3aed', '#c2410c'][i % 3], 9, ' stroke-linecap="round"') + dot(px, py - 25, 5.5, '#f2c79b'); }
    return s;
  }
  var figLift = card(at(-70, 0, 1, lift(2, 112, 128)) + lab(318, 160, 'đối trọng', 'counterweight'), 240);
  var figRescue = card('<path d="M262,150 Q300,140 340,150 Q370,160 398,150 V230 H262 Z" fill="#7dd3fc"/>' + path('M8,214 H250 L268,232', '#57534e', 5) + path('M78,212 V60', '#854d0e', 13) + '<circle cx="78" cy="48" r="32" fill="#4ade80" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M78,112 H100', LINE, 5) + path('M238,136 H262', LINE, 5) + path('M262,84 V166', LINE, 6) + path('M262,128 H298', ROPE, 5) + wheel(100, 112) + wheel(238, 136, true) + cord('M262,92 H100 A20,20 0 0 0 100,132 L238,116 A20,20 0 0 1 238,156 L120,174') + person(146, 212, 172, 168) + person(196, 212, 214, 161, '#7c3aed') + '<path d="M292,120 H382 Q374,162 344,162 H318 Q296,160 292,120 Z" fill="#fb923c" stroke="' + LINE + '" stroke-width="3"/>' + go(50, 176, 20, 180, BLUE), 240);

  /* summary map */
  var figSummary = card(at(-34, 0, 0.86, sys({ k: 'fix1', ly: 140 })) + at(118, 0, 0.86, sys({ k: 'mov1', hy: 66 }) + counted('mov1', 132, 0, false)) + path('M200,14 V300', '#cbd5e1', 2) + go(178, 112, 178, 150, BLUE) + go(330, 74, 330, 34, BLUE) + lab(100, 218, 'cố định', 'fixed') + lab(300, 218, 'động', 'movable') + lab(100, 266, 'đổi hướng', 'turns pull', BLUE) + lab(300, 266, 'nửa lực', 'half the pull', RED), 300);

  /* questions */
  var figC1 = card(floor(226) + sys({ k: 'fix1', ly: 162, nohand: true, hy: 144, w: 76, h: 62 }) + person(256, 224, 220, 146) + same(92, 202, '700 N') + same(322, 190, '600 N'), 240);
  var figC2 = card(at(-82, 14, 0.75, sys({ k: 'fix1', ly: 164 })) + at(72, 14, 0.75, sys({ k: 'mov1', hy: 62 })) + at(197, 14, 0.75, sys({ k: 'mov2' })) + path('M134,16 V222 M266,16 V222', '#cbd5e1', 2) + same(68, 214, 'A') + same(200, 214, 'B') + same(332, 214, 'C'), 234);
  var figP1 = card(sys({ k: 'mov1', hy: 60, w: 70, h: 46 }) + same(290, 144, '20 N') + same(290, 206, '160 N') + path('M224,136 H252', LINE, 2), 240);
  var figP2 = card(sys({ k: 'mov2', nohand: true, hy: 176, w: 58, h: 38 }) + wheel(240, 176) + path('M240,176 V212', LINE, 5) + cord('M220,170 V176 A20,20 0 0 0 240,196 H338') + dot(338, 196, 9, '#f2c79b') + go(330, 164, 376, 164, BLUE) + floor(214), 236);
  var figP3 = card(cord('M180,66 V132 A20,20 0 0 0 220,132 V66') + path('M200,132 V170', LINE, 5) + wheel(200, 132, true) + crate(200, 170, 60, 42) + path('M60,122 H150 M250,122 H340', LINE, 7) + person(130, 120, 178, 68) + person(272, 120, 222, 68, '#7c3aed') + go(170, 50, 170, 16, BLUE) + go(230, 50, 230, 16, BLUE) + lab(90, 30, 'An', 'An') + lab(318, 30, 'Bình', 'Binh'), 236);
  var figP4 = card(at(-70, 0, 1, lift(6, 118, 134)) + lab(318, 160, 'đối trọng', 'counterweight'), 240);
  var figP5 = card(at(-60, -8, 0.9, sys({ k: 'fix1', ly: 160 })) + at(130, -8, 0.9, sys({ k: 'fix1', ly: 112, hy: 152, w: 46 })) + path('M200,16 V226', '#cbd5e1', 2) + go(48, 180, 48, 138, RED) + go(240, 130, 240, 172, RED) + lab(100, 218, 'kéo lên', 'lifting') + lab(302, 218, 'hạ xuống', 'lowering'), 256);
  var figP6 = card(floor(226) + box(18, 54, 84, 170, '#fecaca', 2) + path('M18,110 H102 M18,168 H102', LINE, 3) + sys({ k: 'fix1', ly: 104, nohand: true, hy: 142, w: 60, h: 40 }) + cord('M220,140 L262,166') + person(306, 224, 262, 168), 240);
  var figA1 = card(floor(226) + sys({ k: 'mov2', my: 172, nohand: true, hy: 176, h: 8, w: 56 }) + person(268, 224, 220, 164) + path('M330,20 V222 M322,20 H338 M322,222 H338', RED, 3) + same(364, 128, '8 m', RED), 240);
  var figA2 = card(box(120, 8, 160, 18, '#cbd5e1') + path('M200,26 V38 Q214,40 212,54 Q206,66 194,58', RED, 6) + path('M200,60 V88', LINE, 5) + wheel(200, 88) + cord('M180,150 V88 A20,20 0 0 1 220,88 V166') + crate(180, 150, 52, 48) + dot(220, 168, 9, '#f2c79b') + go(252, 150, 252, 196, BLUE) + same(108, 184, '300 N') + lab(292, 60, 'móc', 'hook', RED), 236);
  var figA3 = card(at(15, 4, 0.85, path('M44,226 V20 M156,226 V20', '#a16207', 8) + at(-100, 0, 1, sys({ k: 'fix1', ly: 126, load: bucket, hy: 128 })) + '<ellipse cx="86" cy="206" rx="42" ry="11" fill="#0c4a6e"/>') + at(230, 4, 0.85, path('M16,226 V20 M148,226 V20', '#a16207', 8) + at(-98, 0, 1, sys({ k: 'mov2', my: 100, load: bucket, hy: 128 })) + '<ellipse cx="64" cy="212" rx="40" ry="10" fill="#0c4a6e"/>') + same(100, 226, 'A') + same(300, 226, 'B') + path('M200,16 V230', '#cbd5e1', 2), 242);

  var altEqual = q('Ròng rọc cố định. Mũi tên giữ vật và mũi tên tay kéo dài bằng nhau.', 'A fixed pulley. The arrow that holds the load and the arrow of the pull are equally long.');
  var altFlag = q('Người đứng dưới đất kéo dây xuống, lá cờ đi lên theo cột.', 'A person on the ground pulls the rope down and the flag goes up the pole.');
  var altTwo = q('Bánh xe vàng móc vào thùng, treo trên hai đoạn dây đỏ đánh số 1 và 2, mỗi đoạn chịu một nửa.', 'A yellow wheel hooked to a crate hangs on two red pieces of rope, numbered 1 and 2, each carrying a half.');
  var altTrade = q('Mũi tên của tay dài 2 m, mũi tên của thùng dài 1 m.', 'The arrow of the hand is 2 m long, the arrow of the crate is 1 m long.');
  var altThree = q('Ba đoạn dây đỏ đánh số 1, 2, 3 cùng giữ khối đi lên. Đoạn cuối xuống tay không tô đỏ.', 'Three red pieces of rope, numbered 1, 2, 3, hold the moving block. The last piece, down to the hand, is not red.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-pulley',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng của bài đòn bẩy. Con xem ròng rọc đổi được gì khi kéo vật lên cao, phải trả giá gì và chọn hệ nào cho từng việc.', 'An extension of the lever lesson. See what a pulley changes when you lift something, what it costs and which system suits which job.'),
    terms: [q('ròng rọc cố định', 'fixed pulley'), q('ròng rọc động', 'movable pulley'), q('lực kéo', 'pull (pulling force)'), q('trọng lượng', 'weight'), q('đối trọng', 'counterweight')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-26', title: q('Ròng rọc cố định và ròng rọc động, KHTN 8', 'Fixed and movable pulleys, Science 8 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=_IqPJdWsshw' },
      { kind: 'video', lang: 'vi', source: 'Vedu TV', verified: '2026-12-26', title: q('Thí nghiệm về ròng rọc', 'An experiment with pulleys (Vietnamese)'), url: 'https://www.youtube.com/watch?v=XtuZxYI0w-I' },
      { kind: 'video', lang: 'en', source: 'SmarterEveryDay', verified: '2026-12-26', title: q('Ròng rọc hoạt động thế nào (tiếng Anh)', 'Why snatch blocks are awesome (how pulleys work)'), url: 'https://www.youtube.com/watch?v=M2w3NZzPwOM' }
    ],
    steps: {
      hook: {
        scenario: q('Chú Hải cần đưa bao cát nặng 150 N lên giàn. Chú gắn một bánh xe có rãnh lên xà, vắt dây qua rồi đứng dưới đất kéo dây xuống.', 'Hai needs to get a 150 N bag of sand up onto a platform. Hai fixes a grooved wheel to the beam, runs a rope over it, stands on the ground and pulls the rope down.'),
        prompt: q('Muốn bao cát lên đều, chú phải kéo mạnh cỡ nào?', 'How hard must Hai pull to raise the bag steadily?'),
        figure: { svg: figHook, alt: q('Bánh xe gắn trên xà. Một đầu dây treo bao cát 150 N, đầu kia người đứng dưới đất cầm kéo xuống.', 'A wheel fixed to a beam. A 150 N bag hangs from one end of the rope, a person on the ground pulls the other end down.') },
        options: [
          { text: q('Chỉ khoảng một nửa trọng lượng bao cát', 'Only about half the weight of the bag') },
          { text: q('Gần như không cần lực, bánh xe lo hết', 'Almost no force, the wheel does it all') },
          { text: q('Bằng trọng lượng bao cát, hoặc hơn chút', 'The weight of the bag, or a little more') }
        ],
        answer: 2,
        reveal: q('Chú vẫn phải kéo khoảng 150 N, cộng thêm chút ma sát ở trục. Bánh xe gắn cố định không làm nhẹ đi. Vậy sao cột cờ, giếng nước, công trường nào cũng dùng? Và có cách nào nhẹ hơn thật không?', 'Hai still pulls with about 150 N, plus a little for friction at the axle. A wheel fixed in place does not make the load lighter. So why do flagpoles, wells and building sites use one? And is there a way that really is lighter?')
      },
      explore: {
        intro: q('Các hệ dưới đây là giả sử, bỏ qua ma sát và khối lượng ròng rọc. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The systems below are made up. Ignore friction and the weight of the pulleys. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p8-pulley/rope-lab',
        tasks: [
          { id: 'p8pu-t1', auto: true, text: q('Mở Tay kéo mạnh cỡ nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How hard is the pull? Get 4 cases right on the first guess.') },
          { id: 'p8pu-t2', auto: true, text: q('Mở Đi xa bao nhiêu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How far does it go? Get 4 cases right on the first guess.') },
          { id: 'p8pu-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: hệ nào kéo nhẹ hơn thì tay phải thu nhiều dây hơn hay ít dây hơn?', 'Answer for yourself, then tick: when the pull is easier, does the hand take in more rope or less?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ròng rọc cố định', 'The fixed pulley'),
            items: [
              { svg: figWell, alt: q('Giếng nước có khung gỗ. Ròng rọc gắn trên khung, gàu treo một bên dây, người kéo bên kia.', 'A well with a wooden frame. The pulley is fixed to the frame, a bucket hangs on one side of the rope and a person pulls the other.'), text: q('Ròng rọc cố định gắn chặt vào khung. Bánh xe quay tại chỗ, không đi lên cùng gàu nước.', 'A fixed pulley is fastened to a frame. The wheel turns in place and does not rise with the bucket.') },
              { svg: figEqual, alt: altEqual, text: q('Dây căng như nhau ở hai bên bánh xe. Phía kia phải giữ cả vật, nên tay kéo đúng bằng trọng lượng vật.', 'The rope is equally tight on both sides of the wheel. The far side holds the whole load, so the hand pulls with its full weight.') },
              { svg: figWheel, alt: q('Bánh xe phóng to. Từ trục O ra hai bên mép dài bằng nhau, một bên là vật, một bên là tay.', 'The wheel enlarged. From the axle O to both edges the distance is the same, with the load on one side and the hand on the other.'), text: q('Bánh xe giống một đòn bẩy cứ quay mãi. Trục O là điểm tựa, hai bên dài bằng nhau nên không lợi lực.', 'The wheel is like a lever that keeps turning. The axle O is the pivot and both arms are equal, so no force is saved.') },
              { svg: figFlag, alt: altFlag, text: q('Cái lợi là hướng kéo. Người đứng dưới đất kéo xuống mà cờ đi lên. Kéo xuống còn dùng được sức nặng của mình.', 'What you gain is direction. You pull down from the ground and the flag goes up. Pulling down also lets you use your own weight.') }
            ]
          },
          { type: 'check', question: mc('p8pu-c1', 'predict',
            q('Chú Tư nặng 600 N dùng một ròng rọc cố định để kéo thùng 700 N đang nằm dưới đất. Chú co chân, đu hẳn người lên dây. Chuyện gì xảy ra?', 'Tu weighs 600 N and uses one fixed pulley to lift a 700 N crate from the ground. Tu tucks up both legs and hangs on the rope. What happens?'), [
              [q('Thùng từ từ đi lên', 'The crate slowly goes up'), q('Muốn thùng rời đất, dây phải kéo nó ít nhất bao nhiêu? Đu người thì dây căng được bao nhiêu?', 'What pull must the rope give to lift the crate? How tight can hanging on it make the rope?')],
              [q('Chú treo lơ lửng, thùng nằm yên', 'Tu hangs in the air, the crate stays put'), q('Đu cả người cũng chỉ làm dây căng 600 N.', 'Hanging with full weight only makes the rope pull with 600 N.'), true],
              [q('Chú rơi xuống, dây chạy qua bánh', 'Tu drops as the rope runs over the wheel'), q('Muốn chú rơi xuống thì thùng ở đầu kia phải đi đâu?', 'For Tu to drop, where would the crate on the other end have to go?')]
            ], q('Dây kéo thùng 600 N, chưa bằng 700 N, nên mặt đất vẫn đỡ thùng. Kéo xuống thì mượn được sức nặng của mình, nhưng nhiều nhất chỉ bằng chừng đó.', 'The rope pulls the crate with 600 N, less than 700 N, so the ground still holds it up. Pulling down lets you use your own weight, but no more than that.'),
            { svg: figC1, alt: q('Thùng 700 N nằm dưới đất ở một đầu dây. Người nặng 600 N cầm đầu dây kia, dây vắt qua ròng rọc cố định.', 'A 700 N crate on the ground at one end of the rope. A person weighing 600 N holds the other end, over a fixed pulley.') }) },
          {
            type: 'chain',
            title: q('Ròng rọc động', 'The movable pulley'),
            items: [
              { svg: figMove, alt: q('Bánh xe vàng móc vào thùng. Một đầu dây buộc trên xà, tay kéo đầu kia lên, bánh xe và thùng cùng đi lên.', 'A yellow wheel hooked to a crate. One end of the rope is tied to the beam, the hand pulls the other up, and wheel and crate rise together.'), text: q('Ròng rọc động móc vào vật và đi lên cùng vật. Một đầu dây buộc trên xà, đầu kia tay kéo.', 'A movable pulley is hooked to the load and rises with it. One end of the rope is tied to the beam, you pull the other.') },
              { svg: figTwo, alt: altTwo, text: q('Vật treo trên hai đoạn dây. Mỗi đoạn chịu khoảng một nửa, mà tay chỉ giữ một đoạn. Phần còn lại cái xà giữ.', 'The load hangs on two pieces of rope. Each carries about a half, and the hand holds only one. The beam holds the rest.') },
              { svg: figTrade, alt: altTrade, text: q('Muốn vật lên 1 m, cả hai đoạn đều phải ngắn đi 1 m. Vì thế tay phải kéo 2 m dây.', 'For the load to rise 1 m, both pieces must get 1 m shorter. So the hand has to pull 2 m of rope.') },
              { svg: figThree, alt: altThree, text: q('Vòng dây thêm thì có thêm đoạn dây cùng giữ khối đi lên. Ở đây ba đoạn, mỗi đoạn chịu một phần ba.', 'Run the rope round again and more pieces hold the moving block. Here there are three, and each carries a third.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ròng rọc cho ta lực miễn phí? Không. Lực nhỏ đi mấy lần thì đoạn dây phải kéo dài ra bấy nhiêu lần.', 'Do pulleys give you force for free? No. However many times smaller the pull is, the rope you must pull gets that many times longer.') },
          { type: 'callout', kind: 'model', text: q('Các con số ở đây bỏ qua ma sát và khối lượng ròng rọc. Khi kéo vật lên ngoài đời, con phải kéo mạnh hơn số tính được.', 'The numbers here ignore friction and the weight of the pulleys. When you lift something in real life, you pull harder than the number you work out.') },
          { type: 'check', question: mc('p8pu-c2', 'real-world',
            q('Cô Mai cần đưa thùng gạch 500 N lên tầng hai. Cô đứng dưới đất và chỉ kéo được tối đa 300 N. Bỏ qua ma sát và khối lượng ròng rọc, chọn hệ nào?', 'Mai needs to lift a 500 N crate of bricks to the second floor. Mai must stand on the ground and can pull with at most 300 N. Ignore friction and the weight of the pulleys. Which system?'), [
              [q('Hệ A, một bánh gắn trên xà', 'System A, one wheel on the beam'), q('Đứng dưới đất kéo xuống được. Còn lực kéo có vừa sức cô không?', 'You can pull down from the ground. But is the pull within Mai’s limit?')],
              [q('Hệ B, một bánh móc vào thùng', 'System B, one wheel on the crate'), q('Lực kéo vừa sức cô. Nhưng đầu dây trong tay phải kéo về hướng nào?', 'The pull is within Mai’s limit. But which way must the free end be pulled?')],
              [q('Hệ C, một bánh trên, một bánh dưới', 'System C, one wheel up, one down'), q('Vừa kéo xuống được, vừa chỉ cần khoảng 250 N.', 'It lets Mai pull down, with only about 250 N.'), true]
            ], q('Bánh dưới chia tải cho hai đoạn dây, bánh trên bẻ hướng để kéo xuống. Hai loại ròng rọc đi với nhau thì được cả hai cái lợi.', 'The lower wheel shares the load between two pieces of rope and the upper one turns the pull downward. Together the two kinds give both benefits.'),
            { svg: figC2, alt: q('A: bánh xe trên xà, tay kéo xuống. B: bánh xe móc vào thùng, tay kéo lên. C: một bánh trên xà và một bánh móc vào thùng, tay kéo xuống.', 'A: a wheel on the beam, the hand pulls down. B: a wheel hooked to the crate, the hand pulls up. C: one wheel on the beam and one on the crate, the hand pulls down.') }) },
          {
            type: 'chain',
            title: q('Ròng rọc ở quanh con', 'Pulleys around you'),
            items: [
              { svg: figHoist, alt: q('Công trường: người đứng xa kéo dây xiên, thùng gạch treo ở ròng rọc động cạnh toà nhà.', 'A building site: a person stands well away and pulls the rope, a crate hangs on the movable pulley beside the building.'), text: q('Ở công trường, móc cẩu thường treo trên nhiều đoạn dây. Người kéo đứng tránh sang một bên, xa vật đang treo.', 'On a building site the crane hook often hangs on several pieces of rope. The person pulling stands to one side, away from the hanging load.') },
              { svg: figCurtain, alt: q('Rèm cửa sổ. Sợi dây chạy qua hai bánh nhỏ, tay kéo xuống ở bên phải thì rèm cuốn lên.', 'A window blind. The cord runs over two small wheels. Pull down on the right and the blind goes up.'), text: q('Rèm nhẹ nên không cần giảm lực. Hai bánh nhỏ chỉ bẻ hướng dây để con đứng dưới kéo rèm lên.', 'A blind is light, so there is no need to save force. Two small wheels turn the cord so that you can raise it from below.') },
              { svg: figLift, alt: q('Dây vắt qua một bánh lớn, một bên treo cabin có người, bên kia treo khối đối trọng.', 'A rope over a large wheel, with a lift car and people on one side and a counterweight on the other.'), text: q('Nhiều thang máy treo thêm **đối trọng** ở đầu dây kia. Hai bên gần cân nhau nên máy chỉ lo phần chênh lệch.', 'Many lifts hang a **counterweight** on the other end of the rope. The sides almost balance, so the motor handles only the difference.') },
              { svg: figRescue, alt: q('Hai người trên bờ kéo dây. Dây vòng qua một bánh ở gốc cây và một bánh gần thuyền, thành ba đoạn kéo thuyền vào.', 'Two people on the bank pull a rope. It runs round a wheel at a tree and a wheel near the boat, so three pieces pull the boat in.'), text: q('Đội cứu hộ kéo thuyền bằng ba đoạn dây. Vì ma sát, ngoài đời có thể chỉ lợi khoảng hai lần, không đủ ba.', 'A rescue team hauls a boat with three pieces of rope. Because of friction, the real gain may be only about two times, not three.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Không ai được đứng dưới vật đang treo, dù dây trông rất chắc. Con cũng không đu lên móc hay lên vật.', 'Nobody may stand under a hanging load, however strong the rope looks. Never ride on the hook or the load.') },
          { type: 'callout', kind: 'warning', text: q('Đừng quấn dây quanh bàn tay. Dây giật mạnh có thể làm tay bị thương nặng. Kéo người hay vật nặng là việc của người lớn.', 'Never wrap the rope round your hand. A sudden jerk can injure it badly. Lifting people or heavy loads is a job for adults.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái ròng rọc cố định đổi hướng kéo. Bên phải ròng rọc động, hai đoạn dây giữ vật, lực còn một nửa.', 'On the left a fixed pulley turns the pull. On the right a movable pulley, with two pieces of rope holding the load and half the pull.') },
        keyPoints: [
          { svg: figEqual, alt: altEqual, text: q('Ròng rọc cố định đổi hướng kéo, không giảm lực.', 'A fixed pulley turns the pull but does not reduce it.') },
          { svg: figFlag, alt: altFlag, text: q('Kéo xuống thì mượn được sức nặng của mình.', 'Pulling down lets you use your own weight.') },
          { svg: figTwo, alt: altTwo, text: q('Ròng rọc động chia vật cho hai đoạn dây.', 'A movable pulley shares the load between two pieces of rope.') },
          { svg: figTrade, alt: altTrade, text: q('Nhẹ đi mấy lần, dây kéo dài ra bấy nhiêu lần.', 'As many times easier, that many times more rope.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Bánh xe là đòn bẩy quay quanh trục. Bài này mở rộng bài đòn bẩy. Hai cánh tay đòn bằng nhau thì hai lực bằng nhau.', 'The wheel is a lever turning about its axle. This lesson extends the lever lesson. Equal arms mean equal forces.') },
          { lesson: 'p7-friction', note: q('Trục ròng rọc cũng có ma sát. Bánh quay trơn, có dầu mỡ thì đỡ tốn sức hơn.', 'The axle of a pulley has friction too. A smooth, greased wheel costs you less effort.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8pu-p1', type: 'numeric', kind: 'compute',
            prompt: q('Thùng nặng 160 N móc vào một ròng rọc động nặng 20 N, như hình. Lần này chỉ bỏ qua ma sát, không bỏ qua ròng rọc. Tay phải kéo bao nhiêu niutơn để thùng lên đều?', 'A 160 N crate hangs from a movable pulley that weighs 20 N, as in the picture. This time ignore only friction, not the pulley. With how many newtons must the hand pull to raise it steadily?'),
            figure: { svg: figP1, alt: q('Ròng rọc động nặng 20 N móc vào thùng 160 N, một đầu dây buộc trên xà, tay kéo đầu kia lên.', 'A movable pulley weighing 20 N hooked to a 160 N crate. One end of the rope is tied to the beam, the hand pulls the other up.') },
            answer: 90, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 80, feedback: q('Con mới chia trọng lượng của thùng. Khi thùng lên, còn thứ gì đi lên cùng nó?', 'You shared only the weight of the crate. What else goes up with it?') },
              { value: 100, feedback: q('Con để tay chịu cả ròng rọc. Ròng rọc cũng treo trên mấy đoạn dây?', 'You let the hand carry the whole pulley. How many pieces of rope does the pulley hang on?') },
              { value: 180, feedback: q('Đó là toàn bộ phần đi lên. Tay có giữ một mình không?', 'That is everything that goes up. Does the hand hold it alone?') }
            ],
            wrongFeedback: q('Con tính xem tất cả những thứ đi lên nặng bao nhiêu, rồi xem mấy đoạn dây cùng giữ.', 'Find the weight of everything that rises, then see how many pieces of rope hold it.'),
            hint: q('Ròng rọc động cũng đi lên cùng cái thùng.', 'The movable pulley rises with the crate.'),
            explain: q('Phần đi lên nặng 160 + 20 = 180 N, treo trên hai đoạn dây, mỗi đoạn 90 N. Vì thế với vật rất nhẹ, một ròng rọc động nặng chẳng giúp được bao nhiêu.', 'What rises weighs 160 + 20 = 180 N and hangs on two pieces of rope, 90 N each. So for a very light load, a heavy movable pulley hardly helps.')
          },
          mc('p8pu-p2', 'find-error',
            q('Hệ trong hình có ba bánh xe. Nam nói: “Ba bánh thì tay chỉ cần kéo một phần ba trọng lượng thùng.” Bỏ qua ma sát và khối lượng ròng rọc, Nam nhầm ở đâu?', 'The system in the picture has three wheels. Nam says, “Three wheels, so the hand pulls only a third of the weight.” Ignore friction and the weight of the pulleys. What is the mistake?'), [
              [q('Bánh ở sát sàn làm tay kéo nặng thêm', 'The wheel near the floor makes the pull harder'), q('Đề đã bỏ qua ma sát. Bánh đứng yên tại chỗ có đổi độ lớn của lực không?', 'Friction is ignored here. Does a wheel that stays in place change the size of a force?')],
              [q('Dây đi ngang nên không giữ được thùng', 'The rope runs sideways, so it holds nothing'), q('Kéo ngang vẫn làm dây căng. Con dò dây từ chỗ buộc tới tay thử xem.', 'A sideways pull still makes the rope tight. Follow the rope from the knot to the hand.')],
              [q('Ba bánh thì phải chia lực cho bốn', 'With three wheels you should divide by four'), q('Con vẫn đang đếm bánh xe. Thử nhìn riêng khối đi lên cùng thùng.', 'You are still counting wheels. Look only at the block that rises with the crate.')],
              [q('Khối đi lên chỉ treo trên hai đoạn dây', 'The rising block hangs on only two pieces of rope'), q('Hai bánh kia đứng yên, chỉ bẻ hướng dây.', 'The other two wheels stay in place and only turn the rope.'), true]
            ], q('Chỉ một bánh đi lên cùng thùng, và hai đoạn dây giữ bánh ấy. Vậy tay kéo khoảng một nửa. Hai bánh còn lại cho phép đứng xa mà kéo ngang.', 'Only one wheel rises with the crate, and two pieces of rope hold it. So the hand pulls about a half. The other two let you stand far away and pull sideways.'),
            { svg: figP2, alt: q('Dây buộc trên xà, vòng dưới bánh vàng móc vào thùng, lên qua bánh trên xà, xuống vòng qua bánh sát sàn rồi đi ngang tới tay.', 'The rope is tied to the beam, goes under a yellow wheel hooked to the crate, up over a wheel on the beam, down round a wheel near the floor and sideways to the hand.') }),
          mc('p8pu-p3', 'what-if',
            q('Thùng móc vào một ròng rọc động. Thay vì buộc một đầu dây lên xà, Bình đứng trên ban công cầm đầu ấy. Nếu An và Bình cùng kéo lên, mỗi bạn thu 1 m dây thì thùng lên bao nhiêu?', 'A crate hangs from a movable pulley. Instead of tying one end of the rope to a beam, Binh holds it on a balcony. What if An and Binh both pull up, each taking in 1 m of rope? How far does the crate rise?'), [
              [q('Nửa mét', 'Half a metre'), q('Đó là khi chỉ một người kéo, đầu kia đứng yên. Lần này có mấy đầu dây đi lên?', 'That is when only one person pulls and the other end stays still. How many ends move up now?')],
              [q('Một mét', 'One metre'), q('Cả hai đoạn dây đều ngắn đi một mét.', 'Both pieces of rope get one metre shorter.'), true],
              [q('Hai mét', 'Two metres'), q('Hai bạn thu tổng cộng hai mét dây. Chỗ dây ấy lấy từ mấy đoạn?', 'Together they take in two metres of rope. From how many pieces does it come?')]
            ], q('Hai bên cùng ngắn đi 1 m nên thùng lên đúng 1 m. Mỗi bạn vẫn chỉ kéo một nửa trọng lượng. Trước kia, nửa còn lại do cái xà giữ.', 'Both sides get 1 m shorter, so the crate rises exactly 1 m. Each still pulls only half the weight. Before, the beam held the other half.'),
            { svg: figP3, alt: q('An và Bình đứng trên hai ban công, mỗi bạn cầm một đầu dây kéo lên. Bánh xe móc thùng nằm ở giữa vòng dây.', 'An and Binh stand on two balconies, each pulling up one end of the rope. The wheel with the crate hangs in the loop between them.') }),
          {
            id: 'p8pu-p4', type: 'numeric', kind: 'real-world',
            prompt: q('Cabin thang máy nặng 6 000 N, đang chở 6 người, mỗi người 500 N. Đối trọng nặng 8 000 N. Bỏ qua ma sát và dây, máy phải góp thêm lực bao nhiêu niutơn để cabin lên đều?', 'A lift car weighs 6,000 N and carries 6 people of 500 N each. The counterweight weighs 8,000 N. Ignore friction and the rope. How many newtons must the motor add to raise the car steadily?'),
            figure: { svg: figP4, alt: q('Dây vắt qua bánh lớn, một bên là cabin có 6 người, bên kia là đối trọng.', 'A rope over a large wheel, with a car holding 6 people on one side and the counterweight on the other.') },
            answer: 1000, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 9000, feedback: q('Đó là toàn bộ bên cabin. Đầu dây kia có gì đang kéo giúp không?', 'That is the whole car side. Is anything on the other end helping to pull?') },
              { value: 2000, feedback: q('Đó là lúc cabin trống. Đề đang có người ở trong.', 'That is for an empty car. There are people in it now.') },
              { value: 17000, feedback: q('Hai bên treo ở hai đầu dây. Chúng giúp nhau hay cùng đè lên máy?', 'The two hang on opposite ends of the rope. Do they help each other or both load the motor?') }
            ],
            wrongFeedback: q('Con tính trọng lượng từng bên dây rồi so hai bên với nhau.', 'Work out the weight on each side of the rope, then compare the sides.'),
            hint: q('Người trong cabin cũng tính vào một bên.', 'The people in the car count on one side too.'),
            explain: q('Bên cabin nặng 6 000 + 6 · 500 = 9 000 N, đối trọng kéo giúp 8 000 N, còn thiếu 1 000 N. Lúc cabin trống thì đối trọng lại nặng hơn, máy phải giữ để cabin khỏi chạy vọt lên.', 'The car side weighs 6,000 + 6 · 500 = 9,000 N and the counterweight helps with 8,000 N, so 1,000 N is missing. With an empty car the counterweight is heavier, and the motor must hold the car back from rushing up.')
          },
          mc('p8pu-p5', 'connect',
            q('Nối với bài Lực ma sát. Thùng nặng 100 N treo qua một ròng rọc cố định đã rít. Kéo lên đều thì tay phải dùng 120 N. Khi hạ xuống đều, tay giữ dây bằng lực bao nhiêu?', 'Link to the friction lesson. A 100 N crate hangs over a stiff, old fixed pulley. Raising it steadily takes a pull of 120 N. How hard must the hand hold the rope to lower it steadily?'), [
              [q('Vẫn đúng 120 N', 'Still exactly 120 N'), q('Lúc kéo lên, ma sát cản lại tay. Lúc hạ, bánh quay ngược, ma sát cản lại cái gì?', 'On the way up friction works against your hand. On the way down the wheel turns back. What does friction work against now?')],
              [q('Đúng bằng 100 N', 'Exactly 100 N'), q('Được vậy khi trục trơn hoàn toàn. Trục này có trơn không?', 'That would be true for a perfectly smooth axle. Is this one smooth?')],
              [q('Ít hơn 100 N', 'Less than 100 N'), q('Ma sát quay sang giữ giúp tay một phần.', 'Friction now holds part of the load for you.'), true]
            ], q('Ma sát luôn chống lại chiều quay của bánh. Kéo lên thì nó làm tay nặng thêm, hạ xuống thì nó giữ bớt cho tay. Vì vậy số đọc lúc hạ không cho biết đúng trọng lượng của vật.', 'Friction always works against the turning of the wheel. Going up, it makes the pull harder. Going down, it holds part of the load. So a reading taken while lowering does not give the true weight.'),
            { svg: figP5, alt: q('Hai hình cùng một ròng rọc cố định: bên trái thùng đang lên, bên phải thùng đang xuống.', 'The same fixed pulley twice: on the left the crate is going up, on the right it is going down.') }),
          mc('p8pu-p6', 'real-world',
            q('Chú Dũng kéo thùng vữa lên lưng chừng tầng hai thì mỏi tay. Trên giàn chưa có ai đón, dưới đất đang vướng đồ nên chưa hạ được. Chú nghỉ tay cách nào cho an toàn?', 'Dung has a crate of mortar halfway up to the second floor, and tired arms. Nobody is on the platform to take it, and things on the ground are in the way. What is a safe way to rest?'), [
              [q('Buộc đầu dây vào một cái cọc đóng chắc', 'Tie the rope to a firm post in the ground'), q('Cọc giữ được lâu, chú rảnh tay và lùi ra xa.', 'The post can hold on for a long time while Dung steps away.'), true],
              [q('Buộc đầu dây quanh bụng rồi ngồi xuống', 'Tie the rope round the waist and sit down'), q('Nếu thùng tuột xuống, người buộc vào dây sẽ bị kéo đi đâu?', 'If the crate slips, where will a person tied to the rope be dragged?')],
              [q('Giẫm chặt lên đầu dây bằng cả hai chân', 'Stand on the end of the rope with both feet'), q('Dây trơn, đế giày cũng trơn. Lơ đễnh một chút thì sao?', 'The rope is slippery and so are the soles. What if attention slips for a moment?')],
              [q('Giao dây cho cậu con trai giữ một lát', 'Give the rope to a young son for a while'), q('Dây kéo cậu bé bằng một lực bao nhiêu so với thùng vữa?', 'How hard would the rope pull on the child, compared with the weight of the crate?')]
            ], q('Lúc thùng còn treo thì dây vẫn căng y như khi kéo. Phải có vật cố định giữ thay tay. Khu đất bên dưới vẫn phải để trống người.', 'While the crate hangs, the rope is just as tight as during the lift. Something fixed must hold it in place of your hands. The ground below must still be kept clear of people.'),
            { svg: figP6, alt: q('Thùng vữa treo lưng chừng cạnh toà nhà. Người đứng dưới đất giữ dây.', 'A crate hangs halfway up beside a building. A person on the ground holds the rope.') })
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định. Các con số và tên người là giả sử.', 'Three real tasks are waiting for your decision. The numbers and names are made up.'),
        questions: [
          mc('p8pu-a1', 'real-world',
            q('Bác Sáu lắp hệ như hình, xà cao 8 m. Lúc thùng nằm dưới đất, bác đứng dưới đất vẫn phải cầm được đầu dây. Cửa hàng bán bốn cuộn. Cuộn nào ngắn nhất mà vẫn đủ?', 'Sau sets up the system in the picture on a beam 8 m high. With the crate on the ground, Sau must still reach the end of the rope from the ground. The shop sells four coils. Which is the shortest that is long enough?'), [
              [q('Cuộn dài 24 m', 'The 24 m coil'), q('Dây phải đi hết chiều cao ba lần.', 'The rope has to cover the full height three times.'), true],
              [q('Cuộn dài 10 m', 'The 10 m coil'), q('Từ chỗ buộc xuống tới thùng đã mất gần hết cuộn này. Phần còn lại phải đi đâu nữa?', 'Going from the knot down to the crate uses up most of this coil. Where else must the rope go?')],
              [q('Cuộn dài 18 m', 'The 18 m coil'), q('Con thử cho dây xuống thùng rồi lên lại xà. Đầu dây còn lại treo cách đất bao nhiêu?', 'Take the rope down to the crate and back up to the beam. How high above the ground does the free end hang?')],
              [q('Cuộn dài 40 m', 'The 40 m coil'), q('Cuộn này đủ dùng. Con dò từng đoạn dây xem có cuộn nào ngắn hơn cũng đủ không.', 'This one would do. Follow the rope piece by piece and see whether a shorter coil is enough.')]
            ], q('Dây từ xà xuống thùng, từ thùng lên lại xà, rồi từ xà xuống tay. Ba lần gần 8 m là gần 24 m. Nếu chỉ dùng ròng rọc cố định thì hai lần là đủ. Đó là cái giá của việc kéo nhẹ.', 'The rope goes from the beam to the crate, back up to the beam, then down to the hand. Three times nearly 8 m is nearly 24 m. With only a fixed pulley, twice would do. That is the price of an easier pull.'),
            { svg: figA1, alt: q('Xà cao 8 m. Dây buộc trên xà, vòng qua bánh móc vào thùng sát đất, lên qua bánh trên xà rồi xuống tay người đứng dưới đất.', 'A beam 8 m high. The rope is tied to the beam, goes round the wheel on the crate near the ground, up over a wheel on the beam and down to a person on the ground.') }),
          mc('p8pu-a2', 'real-world',
            q('Một ròng rọc cố định treo vào cái móc trên xà để kéo thùng 300 N. Bỏ qua ma sát và khối lượng ròng rọc. Loại móc yếu nhất mà vẫn chịu được khi thùng lên đều là loại nào?', 'A fixed pulley hangs from a hook on a beam and lifts a 300 N crate. Ignore friction and the weight of the pulley. Which is the weakest hook that still holds while the crate rises steadily?'), [
              [q('Móc chịu được 200 N', 'A hook that holds 200 N'), q('Riêng cái thùng đã nặng hơn số này rồi.', 'The crate alone weighs more than that.')],
              [q('Móc chịu được 400 N', 'A hook that holds 400 N'), q('Con mới nghĩ tới cái thùng. Còn gì nữa đang kéo ròng rọc xuống?', 'You thought only of the crate. What else is pulling the pulley down?')],
              [q('Móc chịu được 500 N', 'A hook that holds 500 N'), q('Con tính lực của từng đoạn dây trên ròng rọc rồi cộng lại xem.', 'Work out the pull of each piece of rope on the pulley and add them.')],
              [q('Móc chịu được 800 N', 'A hook that holds 800 N'), q('Thùng và tay cùng kéo ròng rọc xuống.', 'The crate and the hand both pull the pulley down.'), true]
            ], q('Hai đoạn dây đều kéo ròng rọc xuống, mỗi đoạn 300 N, nên móc chịu 600 N. Kéo xuống thì tiện, nhưng cái xà phải gánh gấp đôi. Thợ còn chọn móc dư sức hơn nữa.', 'Both pieces of rope pull the pulley down with 300 N each, so the hook carries 600 N. Pulling down is handy, but the beam has to bear twice as much. Workers choose an even stronger hook to be safe.'),
            { svg: figA2, alt: q('Ròng rọc cố định treo vào móc đỏ trên xà. Một bên dây treo thùng 300 N, bên kia tay kéo xuống.', 'A fixed pulley hangs from a red hook on a beam. A 300 N crate hangs on one side of the rope and a hand pulls down on the other.') }),
          {
            id: 'p8pu-a3', type: 'open', kind: 'explain',
            prompt: q('Bà múc nước từ giếng sâu 6 m, mỗi gàu nặng 120 N. Tay bà yếu nhưng bà không vội. Ông phân vân giữa hệ A và hệ B. Con khuyên ông chọn hệ nào? Nêu cái được và cái mất.', 'Grandma draws water from a well 6 m deep, 120 N a bucket. Grandma’s arms are weak, but there is no hurry. Grandpa cannot decide between system A and system B. Which do you advise? Say what is gained and what is lost.'),
            figure: { svg: figA3, alt: q('Hai cái giếng. A: một ròng rọc cố định trên khung. B: thêm một ròng rọc động móc vào gàu. Cả hai đều kéo dây xuống.', 'Two wells. A: one fixed pulley on the frame. B: with an extra movable pulley on the bucket. In both the rope is pulled down.') },
            points: [
              q('So lực kéo: A khoảng 120 N, B khoảng một nửa.', 'Compare the pull: about 120 N for A, about a half for B.'),
              q('So đoạn dây phải kéo: A 6 m, B 12 m mỗi gàu.', 'Compare the rope to pull: 6 m for A, 12 m for B, for each bucket.'),
              q('Chọn một hệ, nói lí do hợp với bà.', 'Choose one and give a reason that fits Grandma.')
            ],
            model: q('Con chọn B. Tay bà yếu, mà B chỉ cần khoảng 60 N, còn A cần khoảng 120 N. Bù lại, mỗi gàu bà phải kéo 12 m dây thay vì 6 m. Bà không vội nên không sao. Ngoài đời sẽ nặng hơn 60 N một chút vì có ma sát và thêm cái ròng rọc.', 'I choose B. Grandma’s arms are weak, and B needs only about 60 N, while A needs about 120 N. In return Grandma pulls 12 m of rope for each bucket instead of 6 m. That is fine without a hurry. In real life it takes a bit more than 60 N because of friction and the extra pulley.'),
            explain: q('Chọn A cũng được nếu con nêu được lí do, chẳng hạn hệ ấy đơn giản, ít hỏng, kéo ít dây hơn. Điều quan trọng là nói đủ cả cái được lẫn cái mất. Dù chọn hệ nào, miệng giếng cũng cần thành cao và nắp đậy.', 'Choosing A is fine too if you can say why: it is simple, there is less to break and less rope to pull. What matters is naming both the gain and the loss. Either way, the well needs a high wall and a cover.')
          }
        ],
        mission: q('Tìm một ròng rọc quanh con: rèm cửa, giá phơi đồ, cột cờ, máy tập. Con chỉ nhìn, không leo trèo, không đu dây. Vẽ đường đi của dây, tô màu những đoạn đang giữ phần đi lên rồi đếm xem có mấy đoạn.', 'Find a pulley near you: a blind, a clothes rack, a flagpole, a gym machine. Just look. Do not climb or swing on the rope. Draw the path of the rope, colour the pieces that hold the part that rises and count them.')
      },
      review: {
        cards: [
          { id: 'p8pu-r1', front: q('Ròng rọc cố định giúp được gì?', 'What does a fixed pulley do for you?'), back: q('Nó đổi hướng kéo. Con đứng dưới đất kéo xuống mà vật đi lên. Lực kéo vẫn bằng trọng lượng vật, thực tế còn hơn một chút.', 'It turns the pull. You pull down from the ground and the load goes up. The pull still equals the weight, in practice a little more.') },
          { id: 'p8pu-r2', front: q('Vì sao ròng rọc động giúp kéo nhẹ hơn?', 'Why does a movable pulley make the pull easier?'), back: q('Vật treo trên hai đoạn dây, mỗi đoạn chịu khoảng một nửa. Tay chỉ giữ một đoạn.', 'The load hangs on two pieces of rope, each carrying about a half. The hand holds only one.') },
          { id: 'p8pu-r3', front: q('Kéo nhẹ đi thì phải trả giá gì?', 'What is the price of an easier pull?'), back: q('Phải kéo nhiều dây hơn. Lực nhỏ đi mấy lần thì đoạn dây kéo dài ra bấy nhiêu lần.', 'You pull more rope. However many times smaller the pull, the rope gets that many times longer.') },
          { id: 'p8pu-r4', front: q('Nhìn một hệ ròng rọc, con đếm gì để biết lực kéo?', 'What do you count in a pulley system to find the pull?'), back: q('Đếm các đoạn dây đang giữ khối đi lên, không đếm số bánh xe.', 'Count the pieces of rope that hold the rising block, not the wheels.') },
          { id: 'p8pu-r5', front: q('Hai điều cấm khi có vật đang treo trên dây?', 'Two things never to do near a load on a rope?'), back: q('Không đứng dưới vật. Không quấn dây quanh bàn tay.', 'Never stand under it. Never wrap the rope round your hand.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
