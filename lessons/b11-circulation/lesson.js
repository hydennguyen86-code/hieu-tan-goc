/* Lesson: b11-circulation — Tuần hoàn ở động vật (Sinh học 11, Chương 1, Bài 10–11). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-circulation/flow-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function man(x, y, c) { return dot(x, y, 14, c || '#fcd9b6') + path('M' + x + ',' + (y + 14) + ' V' + (y + 52) + ' M' + (x - 18) + ',' + (y + 28) + ' H' + (x + 18) + ' M' + x + ',' + (y + 52) + ' L' + (x - 13) + ',' + (y + 76) + ' M' + x + ',' + (y + 52) + ' L' + (x + 13) + ',' + (y + 76), INK, 6); }
  function sun(x, y) { return path('M' + (x - 26) + ',' + y + ' H' + (x + 26) + ' M' + x + ',' + (y - 26) + ' V' + (y + 26) + ' M' + (x - 18) + ',' + (y - 18) + ' L' + (x + 18) + ',' + (y + 18) + ' M' + (x - 18) + ',' + (y + 18) + ' L' + (x + 18) + ',' + (y - 18), '#f59e0b', 4) + dot(x, y, 14, '#fde047'); }
  function leaf(x, y) { return '<path d="M' + (x - 34) + ',' + y + ' Q' + x + ',' + (y - 40) + ' ' + (x + 34) + ',' + y + ' Q' + x + ',' + (y + 40) + ' ' + (x - 34) + ',' + y + ' Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 26) + ',' + y + ' H' + (x + 26), '#15803d', 4); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 13) + ' Q' + (x + 15) + ',' + (y + 8) + ' ' + x + ',' + (y + 11) + ' Q' + (x - 15) + ',' + (y + 8) + ' ' + x + ',' + (y - 13) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }
  function tree(x, y) { return tile(x - 8, y + 24, 16, 52, '#a16207') + '<ellipse cx="' + x + '" cy="' + y + '" rx="44" ry="27" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>'; }
  function roots(x, y) { return path('M' + x + ',' + y + ' V' + (y + 66) + ' M' + x + ',' + (y + 18) + ' L' + (x - 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 18) + ' L' + (x + 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 40) + ' L' + (x - 16) + ',' + (y + 60) + ' M' + x + ',' + (y + 40) + ' L' + (x + 16) + ',' + (y + 60), '#a16207', 6); }
  function dots(list, c) { return list.map(function (p) { return dot(p[0], p[1], 8, c); }).join(''); }
  function tuber(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="19" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>'; }
  function gate(x, y, open) { var d = open ? 22 : 11, r = open ? 13 : 10; return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * d) + '" cy="' + y + '" rx="' + r + '" ry="36" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  function sep(x) { return path('M' + x + ',14 V110', '#94a3b8', 3); }

  function fish(x, y) { return '<path d="M' + (x - 44) + ',' + y + ' Q' + (x - 6) + ',' + (y - 38) + ' ' + (x + 30) + ',' + y + ' L' + (x + 50) + ',' + (y - 18) + ' V' + (y + 18) + ' L' + (x + 30) + ',' + y + ' Q' + (x - 6) + ',' + (y + 38) + ' ' + (x - 44) + ',' + y + ' Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 28, y - 4, 4, '#fff') + path('M' + (x - 12) + ',' + (y - 13) + ' Q' + (x - 4) + ',' + y + ' ' + (x - 12) + ',' + (y + 13), '#dc2626', 4); }
  function worm(x, y) { return path('M' + (x - 40) + ',' + (y + 8) + ' Q' + (x - 20) + ',' + (y - 22) + ' ' + x + ',' + y + ' Q' + (x + 20) + ',' + (y + 22) + ' ' + (x + 40) + ',' + (y - 8), '#f472b6', 14); }
  function lungs(x, y) { return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * 23) + '" cy="' + (y + 10) + '" rx="18" ry="32" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + path('M' + x + ',' + (y - 44) + ' V' + (y - 14) + ' M' + x + ',' + (y - 14) + ' L' + (x - 17) + ',' + y + ' M' + x + ',' + (y - 14) + ' L' + (x + 17) + ',' + y, INK, 5); }
  function sacs(x, y) { return [[0, -16], [-15, -2], [15, -2], [-8, 15], [9, 15]].map(function (p) { return dot(x + p[0], y + p[1], 12, '#fda4af'); }).join(''); }
  function insect(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="48" ry="22" fill="#bef264" stroke="' + INK + '" stroke-width="3"/>' + [-26, 0, 26].map(function (d) { return dot(x + d, y + 14, 4, INK) + path('M' + (x + d) + ',' + (y + 12) + ' V' + (y - 10), '#0369a1', 4); }).join(''); }

  function heart(x, y, r) { return '<path d="M' + x + ',' + (y + r) + ' C' + (x - 2 * r) + ',' + (y - r * 0.2) + ' ' + (x - r) + ',' + (y - 1.4 * r) + ' ' + x + ',' + (y - r * 0.4) + ' C' + (x + r) + ',' + (y - 1.4 * r) + ' ' + (x + 2 * r) + ',' + (y - r * 0.2) + ' ' + x + ',' + (y + r) + ' Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>'; }
  function muscle(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="36" ry="20" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 22) + ',' + (y - 6) + ' H' + (x + 22) + ' M' + (x - 22) + ',' + (y + 6) + ' H' + (x + 22), '#be185d', 3); }
  function beat(x, y) { return path('M' + x + ',' + y + ' H' + (x + 22) + ' L' + (x + 34) + ',' + (y - 30) + ' L' + (x + 48) + ',' + (y + 26) + ' L' + (x + 60) + ',' + y + ' H' + (x + 84), '#16a34a', 5); }

  var figHook = card(heart(70, 62, 26) + beat(130, 62) + big(330, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figOpen = card(heart(56, 62, 22) + path('M92,62 H134', '#ef4444', 8) + dots([[164, 34], [204, 54], [170, 82], [232, 30], [246, 80], [286, 48], [210, 100], [318, 88], [330, 34]], '#ef4444'), 124);
  var figClosed = card(path('M60,30 H330 V96 H60 Z', '#ef4444', 9) + heart(60, 62, 22) + dots([[140, 30], [220, 30], [300, 30], [140, 96], [220, 96], [300, 96]], '#fecaca'), 126);
  var figLoops = card(path('M36,30 H140 V96 H36 Z', '#ef4444', 7) + heart(88, 96, 16) + sep(184) + path('M296,62 V22 H372 V62 H296', '#3b82f6', 7) + path('M296,62 H220 V102 H296 V62', '#ef4444', 7) + heart(296, 62, 18), 126);

  /* learning part 2 */
  var figNode = card(heart(74, 60, 34) + dot(56, 42, 7, '#fde047') + go(134, 62, 176, 62, '#f59e0b') + beat(196, 62) + beat(286, 62), 126);
  var figCycle = card(['#93c5fd', '#ef4444', '#ef4444', '#ef4444', '#e2e8f0', '#e2e8f0', '#e2e8f0', '#e2e8f0'].map(function (c, i) { return '<rect x="' + (40 + 40 * i) + '" y="38" width="40" height="48" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }).join(''), 124);
  var figValve = card(path('M24,30 H176 M24,94 H176', '#be185d', 7) + path('M90,34 L124,56 M90,90 L124,68', INK, 5) + go(30, 62, 78, 62, RED) + sep(200) + path('M224,30 H376 M224,94 H376', '#be185d', 7) + path('M290,34 L312,62 L290,90', INK, 5) + go(370, 62, 328, 62, '#94a3b8'), 124);

  /* learning part 3 */
  var figPress = card(path('M30,26 L150,34 L230,78 L370,98', RED, 7) + path('M150,14 V110 M230,14 V110', '#94a3b8', 3), 124);
  var figPace = card(path('M24,48 H130 M24,76 H130 M270,48 H376 M270,76 H376', '#be185d', 6) + [22, 42, 62, 82, 102].map(function (y) { return path('M150,' + y + ' H250', '#f472b6', 5); }).join('') + go(36, 62, 116, 62, RED) + go(290, 62, 350, 62, BLUE), 124);

  /* questions */
  var figC1 = card(heart(44, 62, 18) + go(74, 62, 100, 62, RED) + fish(156, 62) + go(216, 62, 244, 62, RED) + muscle(290, 62) + big(358, 84, '?', RED, 50), 126);
  var figC2 = card(heart(70, 62, 26) + path('M124,38 H166 L174,22 L184,50 L192,38 H292', '#16a34a', 5) + path('M124,92 H134 L142,76 L152,104 L160,92 H174 L182,76 L192,104 L200,92 H214 L222,76 L232,104 L240,92 H254 L262,76 L272,104 L280,92 H292', RED, 5) + big(338, 84, '?', RED, 54), 126);
  var figP1 = card(path('M40,20 Q70,60 60,108 M96,20 Q90,60 110,108', '#60a5fa', 9) + big(204, 74, 'O₂', INK, 30) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(path('M24,30 H190 M24,94 H190', '#be185d', 7) + path('M100,34 L126,52 M100,90 L126,72', INK, 5) + go(176, 62, 60, 62, RED) + big(320, 84, '?', RED, 54), 126);
  var figP3 = card(sun(44, 44) + dot(120, 28, 13, '#fcd9b6') + path('M120,42 V78 M102,54 H138 M112,78 V108 M128,78 V108', INK, 6) + go(166, 30, 166, 96, RED) + big(320, 84, '?', RED, 54), 126);
  var figP4 = card(heart(56, 62, 24) + big(156, 73, '70 mL', INK, 26) + big(250, 73, '× 72', INK, 28) + big(346, 84, '?', RED, 54), 126);
  var figP5 = card(lungs(66, 62) + sep(132) + heart(198, 60, 28) + sep(264) + muscle(330, 62), 124);
  var figP6 = card(beat(30, 62) + path('M30,104 H114 M30,96 V112 M114,96 V112', INK, 4) + big(190, 73, '60 s', INK, 27) + big(320, 84, '?', RED, 54), 126);
  var figA1 = card(dot(40, 84, 15, '#fcd9b6') + path('M58,84 H150 M150,84 L176,96 M92,84 V104', INK, 7) + go(100, 22, 100, 66, RED) + big(240, 74, '115', RED, 34) + big(346, 84, '?', RED, 54), 126);
  var figA2 = card(path('M20,50 H110 V20 H230 V50 H300 M20,76 H110 V104 H230 V76 H300', '#0369a1', 6) + go(30, 63, 92, 63, BLUE) + go(150, 63, 178, 63, BLUE) + big(350, 84, '?', RED, 50), 124);
  var figA3 = card(tile(24, 22, 130, 80, '#e2e8f0') + big(89, 56, '160', RED, 28) + big(89, 92, '95', RED, 28) + tile(188, 44, 40, 58, '#fff') + dots([[200, 32], [216, 24]], '#fff') + big(330, 84, '?', RED, 54), 126);
  var figSummary = card(heart(54, 62, 24) + go(92, 62, 132, 62, RED) + lungs(182, 62) + go(228, 62, 268, 62, RED) + muscle(324, 62), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-circulation',
    version: 1,
    minutes: 45,
    summary: q('Tim không chờ ai nhắc mà vẫn đập. Con xem máu chảy ở châu chấu, cá và người khác nhau ra sao, và vì sao nó phải đi chậm lại đúng chỗ cần chậm.', 'The heart beats without being told. See how blood flows in a grasshopper, a fish and a person, and why it slows exactly where it must.'),
    terms: [q('hệ tuần hoàn hở, kín', 'open and closed circulation'), q('tuần hoàn đơn, kép', 'single and double circulation'), q('nút xoang nhĩ', 'sinoatrial node'), q('huyết áp', 'blood pressure')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Sinh 11: Tuần hoàn ở động vật', 'Grade 11 biology: circulation in animals (Vietnamese)'), url: 'https://www.youtube.com/watch?v=e68l908UZxI' },
      { kind: 'video', lang: 'en', source: 'LearnStalk', verified: '2026-12-27', title: q('Tuần hoàn đơn và tuần hoàn kép (tiếng Anh)', 'Single and double circulatory systems'), url: 'https://www.youtube.com/watch?v=SmI6qB2PiYU' }
    ],
    steps: {
      hook: {
        scenario: q('Tim con đập khoảng một trăm nghìn lần mỗi ngày, cả lúc con ngủ say. Con chưa bao giờ phải nhắc nó.', 'Your heart beats about a hundred thousand times a day, even in deep sleep. You have never had to remind it.'),
        prompt: q('Ai ra lệnh cho tim đập?', 'Who tells the heart to beat?'),
        figure: { svg: figHook, alt: q('Trái tim, đường nhịp tim và dấu hỏi.', 'A heart, a heartbeat trace and a question mark.') },
        options: [
          { text: q('Não, từng nhịp một', 'The brain, beat by beat') },
          { text: q('Phổi, mỗi lần hít vào', 'The lungs, at each breath in') },
          { text: q('Chính trái tim', 'The heart itself') }
        ],
        answer: 2,
        reveal: q('Trong thành tim có một nhóm tế bào tự phát xung điện đều đặn. Mỗi xung là một nhịp. Não chỉ xin tim nhanh lên hay chậm lại. Nhờ vậy tim ghép vẫn đập trong lồng ngực người khác.', 'A patch of cells in the heart wall fires electric pulses steadily. Each pulse is a beat. The brain only asks it to speed up or slow down. That is why a transplanted heart beats in another chest.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-circulation/flow-lab',
        tasks: [
          { id: 'b11ci-t1', auto: true, text: q('Mở Hệ kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which system. Get 4 cases right on the first guess.') },
          { id: 'b11ci-t2', auto: true, text: q('Mở Mạch nào đây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which vessel. Get 4 cases right on the first guess.') },
          { id: 'b11ci-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: hai vòng hơn một vòng ở điểm nào?', 'Answer for yourself, then tick: why are two loops better than one?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hở, kín, đơn, kép', 'Open, closed, single, double'),
            items: [
              { svg: figOpen, alt: q('Tim đẩy máu ra khoang, máu tràn tự do.', 'The heart pushes blood into a space, where it spills freely.'), text: q('**Hệ hở** (côn trùng, ốc): máu rời mạch, ngấm quanh tế bào. Áp lực thấp, chảy chậm, hợp với thân nhỏ.', '**Open system** (insects, snails): blood leaves the vessels and bathes cells. Low pressure and slow flow suit small bodies.') },
              { svg: figClosed, alt: q('Máu chạy trong ống khép kín từ tim về tim.', 'Blood runs in a closed pipe from heart to heart.'), text: q('**Hệ kín** (giun đất, cá, thú): máu luôn ở trong mạch. Áp lực cao hơn, chảy nhanh, đi được xa.', '**Closed system** (earthworms, fish, mammals): blood stays in vessels. Pressure is higher, flow is faster and reaches further.') },
              { svg: figLoops, alt: q('Một vòng qua tim một lần; hai vòng qua tim hai lần.', 'One loop passes the heart once; two loops pass it twice.'), text: q('**Tuần hoàn đơn**: cá, máu qua tim một lần mỗi lượt. **Tuần hoàn kép**: thú, chim, một vòng lên phổi, một vòng khắp thân.', '**Single circulation**: in fish blood passes the heart once a trip. **Double**: mammals and birds have a lung loop and a body loop.') }
            ]
          },
          { type: 'check', question: mc('b11ci-c1', 'predict',
            q('Ở cá, máu chui qua hàng nghìn mao mạch mang rồi đi thẳng tới cơ. Khi tới cơ, áp lực của máu thế nào?', 'In fish, blood squeezes through thousands of gill capillaries, then goes straight to muscle. What is its pressure on arrival?'),
            [
              [q('Cao nhất, vì vừa nhận oxygen', 'Highest, having just gained oxygen'), q('Oxygen có đẩy máu đi không?', 'Does oxygen push blood along?')],
              [q('Thấp, vì đã mất sức ở mang', 'Low, having lost its push in the gills'), q('Qua ống hẹp, ma sát ăn bớt áp lực.', 'In narrow pipes friction eats up pressure.'), true],
              [q('Y như lúc mới rời tim', 'Just as when it left the heart'), q('Ống nhỏ và dài có cản dòng chảy không?', 'Do long narrow pipes resist flow?')],
              [q('Bằng không, máu đứng yên', 'Zero, so the blood stands still'), q('Vậy máu về tim bằng cách nào?', 'Then how would blood get back?')]
            ],
            q('Thú và chim giải quyết bằng cách cho máu ghé lại tim sau khi lên phổi. Thêm một lần bơm, thân to và ấm mới đủ oxygen.', 'Mammals and birds solve this by sending blood back to the heart after the lungs. That second push feeds a big warm body.'),
            { svg: figC1, alt: q('Tim, con cá, cơ và dấu hỏi.', 'A heart, a fish, muscle and a question mark.') }) },
          {
            type: 'chain',
            title: q('Cái bơm', 'The pump'),
            items: [
              { svg: figNode, alt: q('Đốm vàng trong tim phát xung thành nhịp đều.', 'A yellow spot in the heart fires a steady beat.'), text: q('**Nút xoang nhĩ** phát xung. Xung lan làm hai tâm nhĩ co, chậm lại một chút, rồi làm hai tâm thất co.', 'The **sinoatrial node** fires. The pulse makes both atria contract, pauses briefly, then makes both ventricles contract.') },
              { svg: figCycle, alt: q('Tám ô: một ô nhĩ co, ba ô thất co, bốn ô nghỉ.', 'Eight boxes: one for atria, three for ventricles, four for rest.'), text: q('Một nhịp dài khoảng 0,8 giây: nhĩ co 0,1, thất co 0,3, rồi cả tim nghỉ 0,4. Tim làm một nửa, nghỉ một nửa.', 'A beat lasts about 0.8 seconds: atria 0.1, ventricles 0.3, then 0.4 of rest. The heart works half and rests half.') },
              { svg: figValve, alt: q('Van mở cho máu đi tới, đóng khi máu dội ngược.', 'A valve opens forwards and shuts against backflow.'), text: q('**Van tim** chỉ mở một chiều. Tiếng “thịch thịch” con nghe chính là tiếng các van đóng lại.', '**Heart valves** open one way only. The “lub-dub” you hear is the valves snapping shut.') }
            ]
          },
          { type: 'check', question: mc('b11ci-c2', 'explain',
            q('Tim tự đập được, vậy mà trước giờ thi con thấy nó đập dồn dập. Vì sao?', 'The heart beats on its own, yet before an exam you feel it racing. Why?'),
            [
              [q('Vì não vừa nhớ ra phải điều khiển từng nhịp', 'Because the brain just took over each beat'), q('Lúc con ngủ thì ai lo từng nhịp?', 'Who handles each beat while you sleep?')],
              [q('Vì phổi phồng to ép vào tim', 'Because swollen lungs press hard against the heart'), q('Ngồi yên lo lắng thì phổi có to ra không?', 'Do lungs grow while you sit and worry?')],
              [q('Vì thần kinh và adrenaline thúc nhịp có sẵn', 'Because nerves and adrenaline speed its own beat'), q('Giống chân ga: máy tự nổ, ga chỉ chỉnh nhanh chậm.', 'Like a pedal: the engine runs itself, the pedal sets its speed.'), true],
              [q('Vì máu con đặc lại khi hồi hộp', 'Because blood thickens when you are nervous'), q('Máu có đổi độ đặc trong vài giây không?', 'Can blood thicken in seconds?')]
            ],
            q('Thở ra thật chậm vài lần thì dây thần kinh phế vị kéo nhịp tim xuống. Thử ngay trước giờ kiểm tra tới nhé.', 'A few very slow breaths out let the vagus nerve bring the beat down. Try it before your next test.'),
            { svg: figC2, alt: q('Trái tim, nhịp thưa và nhịp dày.', 'A heart, a slow trace and a fast trace.') }) },
          {
            type: 'chain',
            title: q('Áp lực và tốc độ', 'Pressure and speed'),
            items: [
              { svg: figPress, alt: q('Đường áp lực đi xuống từ động mạch tới tĩnh mạch.', 'Pressure falls from arteries to veins.'), text: q('**Huyết áp** cao nhất ở động mạch gần tim, giảm mạnh nhất ở động mạch nhỏ và mao mạch, thấp nhất ở tĩnh mạch.', '**Blood pressure** is highest in arteries near the heart, drops most in small arteries and capillaries, and is lowest in veins.') },
              { svg: figPace, alt: q('Một ống tách thành nhiều ống nhỏ rồi nhập lại.', 'One pipe splits into many small ones, then rejoins.'), text: q('Hàng tỉ mao mạch cộng lại rộng hơn động mạch rất nhiều, nên máu ở đó chảy chậm, đủ thời gian trao đổi.', 'Billions of capillaries together are far wider than the artery, so blood crawls there, with time to exchange.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Sơ đồ tô máu nghèo oxygen màu xanh cho dễ phân biệt. Máu thật luôn đỏ: đỏ tươi hoặc đỏ sẫm.', 'Diagrams paint oxygen-poor blood blue to tell it apart. Real blood is always red: bright or dark.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tim, phổi, cơ.', 'Heart, lungs, muscle.') },
        keyPoints: [
          { svg: figLoops, alt: q('Một vòng và hai vòng.', 'One loop and two loops.'), text: q('Hở thì chậm; kín thì nhanh; kép thì được bơm hai lần.', 'Open is slow; closed is fast; double gets two pushes.') },
          { svg: figNode, alt: q('Nút xoang nhĩ.', 'The sinoatrial node.'), text: q('Tim tự phát nhịp; thần kinh và hormone chỉ chỉnh.', 'The heart makes its beat; nerves and hormones only adjust it.') },
          { svg: figPace, alt: q('Mao mạch.', 'Capillaries.'), text: q('Máu chậm nhất ở mao mạch, đúng nơi cần trao đổi.', 'Blood is slowest in capillaries, right where exchange happens.') }
        ],
        links: [
          { lesson: 'b11-breathing', note: q('Nơi máu nhận oxygen trước khi lên đường.', 'Where blood collects oxygen before its trip.') },
          { lesson: 'b11-digestion', note: q('Nơi máu nhận đường và amino acid.', 'Where blood collects sugar and amino acids.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ci-p1', 'find-error',
            q('Bảo chỉ mu bàn tay: “Máu trong tĩnh mạch màu xanh vì hết oxygen.” Bảo sai ở đâu?', 'Bao points at a hand: “Vein blood is blue because its oxygen is gone.” What is wrong?'),
            [
              [q('Tĩnh mạch chứa nước chứ không có máu', 'Veins hold water, not blood'), q('Y tá lấy máu xét nghiệm ở mạch nào?', 'From which vessel do nurses take samples?')],
              [q('Máu xanh vì có nhiều oxygen hơn', 'It is blue from having more oxygen'), q('Máu vừa nhận oxygen ở phổi màu gì?', 'What colour is blood fresh from the lungs?')],
              [q('Mu bàn tay không có mạch máu nào', 'The back of the hand has no blood vessels'), q('Những đường nổi lên khi con nắm chặt tay là gì?', 'What are the lines that rise when you make a fist?')],
              [q('Máu ấy đỏ sẫm, da làm nó trông xanh', 'It is dark red; skin makes it look blue'), q('Ống máu xét nghiệm nào cũng đỏ sẫm.', 'Every test tube of it is dark red.'), true]
            ],
            q('Và máu tĩnh mạch chưa hết oxygen: lúc nghỉ vẫn còn khoảng ba phần tư. Đó là phần dự trữ khi con chạy.', 'Nor is its oxygen gone: at rest about three quarters remains. That is your reserve for running.'),
            { svg: figP1, alt: q('Mạch xanh dưới da và O₂.', 'Blue-looking vessels and O₂.') }),
          mc('b11ci-p2', 'what-if',
            q('Van giữa tâm nhĩ trái và tâm thất trái của một người đóng không kín. Mỗi lần thất co thì sao?', 'In one person the valve between left atrium and left ventricle does not shut fully. What happens at each contraction?'),
            [
              [q('Máu trong cả người ngừng chảy hẳn', 'Blood stops everywhere'), q('Phần lớn máu vẫn còn lối ra động mạch chủ không?', 'Does most blood still have its way out?')],
              [q('Tim được nghỉ nhiều hơn', 'The heart gets more rest'), q('Bơm hao hụt thì phải bơm thêm hay bớt?', 'Does a leaky pump need to do more or less?')],
              [q('Một phần máu dội ngược, tim phải bơm bù', 'Some leaks back; the heart works harder'), q('Lâu ngày tim to ra và mệt.', 'Over time the heart enlarges and tires.'), true],
              [q('Phổi bắt đầu tự bơm máu thay cho quả tim', 'The lungs begin to pump blood in place of the heart'), q('Phổi có cơ để bóp không?', 'Do lungs have muscle to squeeze?')]
            ],
            q('Bác sĩ nghe ống nghe thấy tiếng “xì” xen giữa hai tiếng tim: đó là tiếng máu dội qua khe hở. Van hỏng có thể sửa hoặc thay.', 'With a stethoscope doctors hear a hiss between the beats: blood rushing through the gap. A bad valve can be repaired or replaced.'),
            { svg: figP2, alt: q('Van hở, máu chảy ngược.', 'A leaky valve with backflow.') }),
          mc('b11ci-p3', 'explain',
            q('Đứng nghiêm chào cờ thật lâu dưới nắng, có bạn choáng rồi ngất. Lí do chính là gì?', 'Standing to attention for long in the sun, a student feels faint and falls. What is the main reason?'),
            [
              [q('Tim ngừng hẳn khi người đứng thẳng', 'The heart stops when we stand upright'), q('Cả ngày con đứng bao nhiêu lần?', 'How often do you stand each day?')],
              [q('Máu dồn xuống chân, não thiếu máu', 'Blood pools in the legs, starving the brain'), q('Chân không co cơ thì không ai ép máu lên.', 'With still legs nothing squeezes blood back up.'), true],
              [q('Nắng làm hồng cầu tan hết trong vài phút', 'Sun dissolves the red cells within minutes'), q('Người làm ruộng cả ngày thì sao?', 'What about people farming all day?')],
              [q('Não tự tắt để tiết kiệm năng lượng', 'The brain switches itself off to save some energy'), q('Ngủ gật có làm người ta ngã quỵ không?', 'Is that what dozing off looks like?')]
            ],
            q('Cứu: cho nằm xuống, kê chân cao, nới cổ áo, vào chỗ mát. Phòng: nhón gót, co duỗi bắp chân kín đáo.', 'To help: lay them down, raise the legs, loosen the collar, find shade. To prevent it: quietly rise on your toes and flex your calves.'),
            { svg: figP3, alt: q('Người đứng dưới nắng, máu dồn xuống.', 'A person standing in the sun, blood sinking.') }),
          {
            id: 'b11ci-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lúc nghỉ, mỗi nhịp tâm thất trái đẩy ra 70 mL máu. Tim đập 72 nhịp mỗi phút. Mỗi phút tim bơm bao nhiêu mL?', 'At rest the left ventricle pushes out 70 mL per beat. The heart beats 72 times a minute. How many mL does it pump each minute?'),
            figure: { svg: figP4, alt: q('70 mL nhân 72.', '70 mL times 72.') },
            answer: 5040, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 142, feedback: q('Con đã cộng. Mỗi nhịp đều đẩy ra một lượng như nhau mà.', 'You added. Yet every beat pushes out the same amount.') },
              { value: 84, feedback: q('Đó là mỗi giây. Đề hỏi cả phút.', 'That is per second. The question asks per minute.') }
            ],
            wrongFeedback: q('Một nhịp 70 mL. Hai nhịp thì bao nhiêu?', 'One beat gives 70 mL. What about two?'),
            hint: q('Lượng mỗi nhịp nhân số nhịp.', 'Amount per beat times number of beats.'),
            explain: q('70 × 72 = 5040 mL, khoảng 5 lít: gần bằng toàn bộ máu trong người. Khi chạy hết sức có thể tới 20 lít.', '70 × 72 = 5040 mL, about 5 litres: nearly all the blood you have. In a hard run it can reach 20 litres.')
          },
          {
            id: 'b11ci-p5', type: 'order', kind: 'predict',
            prompt: q('Một hồng cầu đi trọn hai vòng, bắt đầu từ tâm thất trái. Xếp thứ tự.', 'A red cell travels both loops, starting from the left ventricle. Put it in order.'),
            figure: { svg: figP5, alt: q('Phổi, tim, cơ.', 'Lungs, heart, muscle.') },
            items: [
              { text: q('Thất trái bóp, vào động mạch chủ', 'Left ventricle squeezes it into the aorta') },
              { text: q('Qua mao mạch cơ, giao oxygen', 'Through muscle capillaries, giving oxygen') },
              { text: q('Theo tĩnh mạch về tim phải', 'By veins to the right heart') },
              { text: q('Lên phổi nhận oxygen, về nhĩ trái', 'To the lungs for oxygen, then the left atrium') }
            ],
            wrongFeedback: q('Bên phải tim bơm máu đi đâu?', 'Where does the right side pump blood?'),
            hint: q('Trái bơm ra khắp thân, phải bơm lên phổi.', 'Left pumps to the body, right to the lungs.'),
            explain: q('Cả chuyến mất khoảng một phút lúc nghỉ. Thành thất trái dày hơn thất phải vì phải đẩy máu đi xa hơn nhiều.', 'The whole trip takes about a minute at rest. The left ventricle has thicker walls, as it pushes blood much further.')
          },
          mc('b11ci-p6', 'compute',
            q('Mỗi nhịp tim của một bạn dài 0,8 giây. Một phút có 60 giây. Tim bạn ấy đập bao nhiêu nhịp mỗi phút?', 'One student’s heartbeat lasts 0.8 seconds. A minute has 60 seconds. How many beats a minute is that?'),
            [
              [q('75 nhịp', '75 beats'), q('Nhịp càng ngắn thì đếm được càng nhiều.', 'The shorter each beat, the more of them fit.'), true],
              [q('48 nhịp', '48 beats'), q('Con nhân hay chia? Mỗi nhịp chưa tới một giây cơ mà.', 'Did you multiply or divide? Each beat is under a second.')],
              [q('60 nhịp', '60 beats'), q('Số đó đúng nếu mỗi nhịp dài bao nhiêu giây?', 'That would be right if each beat lasted how long?')],
              [q('80 nhịp', '80 beats'), q('Thử lại: 80 nhịp thì hết bao nhiêu giây?', 'Check: how many seconds would 80 beats take?')]
            ],
            q('60 : 0,8 = 75. Người tập bền có thể chỉ 50 nhịp: tim khoẻ đẩy nhiều máu hơn mỗi lần nên được nghỉ nhiều hơn.', '60 : 0.8 = 75. Endurance athletes may have just 50: a strong heart moves more per beat and so rests more.'),
            { svg: figP6, alt: q('Một nhịp tim và 60 giây.', 'One heartbeat and 60 seconds.') })
        ]
      },
      apply: {
        intro: q('Một người gục xuống, một dòng nước, cái máy đo huyết áp của ông.', 'Someone collapses, a stream of water, grandpa’s blood pressure monitor.'),
        questions: [
          mc('b11ci-a1', 'real-world',
            q('Một chú đang đá bóng thì gục xuống, gọi không đáp, không thở. Con ở gần nhất. Làm gì trước?', 'A man playing football collapses. He does not answer and is not breathing. You are nearest. What comes first?'),
            [
              [q('Kêu cứu, gọi 115, ép mạnh giữa ngực', 'Shout for help, call 115, press hard mid-chest'), q('Tay con tạm làm thay quả tim.', 'Your hands stand in for the heart.'), true],
              [q('Đỡ chú ngồi dậy rồi đút cho uống nước', 'Sit him up and give him water to drink'), q('Người bất tỉnh có nuốt được không?', 'Can an unconscious person swallow?')],
              [q('Cạo gió, xoa dầu nóng rồi ngồi chờ chú tỉnh', 'Rub on hot balm and wait for him to wake'), q('Não chịu được bao lâu khi máu ngừng chảy?', 'How long can a brain last without blood flow?')],
              [q('Chạy đi tìm bác sĩ, để chú nằm đó', 'Run to look for a doctor and leave him'), q('Trong lúc con đi, ai giữ cho máu chảy?', 'Who keeps blood moving while you are gone?')]
            ],
            q('Ép sâu khoảng 5 cm, 100 tới 120 lần mỗi phút, không nghỉ, tới khi có người thay hoặc có máy sốc tim. Mỗi phút chậm trễ làm giảm hẳn cơ hội sống.', 'Press about 5 cm deep, 100 to 120 times a minute, without stopping, until someone takes over or a defibrillator arrives. Every minute of delay cuts the chance of survival.'),
            { svg: figA1, alt: q('Người nằm, ép ngực, số 115.', 'A person lying down, chest presses, 115.') }),
          mc('b11ci-a2', 'connect',
            q('Nước chảy xiết trong mương hẹp, tới hồ rộng thì lững lờ, ra mương hẹp lại chảy nhanh. Giống chuyện gì trong cơ thể?', 'Water races in a narrow ditch, idles in a wide pond, then speeds up in the next ditch. What in the body is like this?'),
            [
              [q('Tim tự phát nhịp', 'The heart makes its own beat'), q('Trong chuyện có gì đập theo nhịp không?', 'Does anything beat in the story?')],
              [q('Van tim chỉ mở một chiều', 'Heart valves open one way'), q('Có gì chặn nước chảy ngược không?', 'Does anything stop water going back?')],
              [q('Máu côn trùng tràn ra ngoài mạch', 'Insect blood spills out of vessels'), q('Nước có rời khỏi lòng mương không?', 'Does the water leave its bed?')],
              [q('Máu đi chậm khi qua mao mạch', 'Blood slows in the capillaries'), q('Tổng bề rộng lớn thì mỗi chỗ chảy chậm.', 'With a large total width, each part flows slowly.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hồ là một chỗ rộng, còn mao mạch là hàng tỉ ống rất hẹp, chỉ rộng khi cộng lại.', 'The picture breaks at one point: a pond is one wide place, while capillaries are billions of narrow tubes, wide only in total.'),
            { svg: figA2, alt: q('Mương hẹp, hồ rộng, mương hẹp.', 'Narrow ditch, wide pond, narrow ditch.') }),
          {
            id: 'b11ci-a3', type: 'open', kind: 'explain',
            prompt: q('Máy đo của ông hiện 160 trên 95. Ông nói: “Ông thấy khoẻ, khỏi uống thuốc, chan thêm nước mắm mới ngon.” Con nói gì với ông?', 'Grandpa’s monitor reads 160 over 95. He says: “I feel fine, no pills needed, and more fish sauce tastes better.” What do you tell him?'),
            figure: { svg: figA3, alt: q('Máy đo 160 và 95, lọ muối.', 'A monitor with 160 and 95, and a salt pot.') },
            points: [
              q('Huyết áp cao thường không gây đau, nhưng vẫn làm hại mạch máu.', 'High blood pressure rarely hurts, yet it still harms vessels.'),
              q('Ăn mặn giữ nước lại trong máu, làm áp lực tăng thêm.', 'Salty food keeps water in the blood and raises pressure.'),
              q('Đo lại, đi khám, uống thuốc theo bác sĩ, không tự bỏ.', 'Measure again, see a doctor, take the pills as told and never just stop.')
            ],
            model: q('Ông ơi, huyết áp cao thường không đau nên mình không biết, nhưng nó làm hỏng mạch máu, dễ gây đột quỵ. Ăn mặn giữ nước trong máu nên áp lực càng tăng. Ông nghỉ rồi đo lại, mai con đi khám cùng ông, và ông uống thuốc đều theo bác sĩ nhé.', 'Grandpa, high pressure seldom hurts, so we do not notice, but it damages vessels and can cause a stroke. Salt keeps water in the blood and pushes it higher. Rest and measure again; I will come to the doctor with you tomorrow, and please take the pills as told.'),
            explain: q('Méo miệng, yếu một tay, nói khó đột ngột là dấu hiệu đột quỵ: gọi 115 ngay, đừng chờ xem có đỡ không.', 'A drooping mouth, one weak arm or sudden trouble speaking are signs of a stroke: call 115 at once, do not wait to see.')
          }
        ],
        mission: q('Đặt hai ngón tay lên cổ tay, đếm mạch trong 30 giây rồi nhân 2. Đo lúc vừa thức dậy, sau khi leo cầu thang, và sau khi thở chậm hai phút. So ba số.', 'Put two fingers on your wrist, count the pulse for 30 seconds and double it. Do it on waking, after climbing stairs, and after two minutes of slow breathing. Compare the three.')
      },
      review: {
        cards: [
          { id: 'b11ci-r1', front: q('Hệ tuần hoàn hở khác hệ kín thế nào?', 'How does an open system differ from a closed one?'), back: q('Hở: máu rời mạch, áp lực thấp. Kín: máu luôn trong mạch, áp lực cao hơn.', 'Open: blood leaves vessels, low pressure. Closed: it stays inside, at higher pressure.') },
          { id: 'b11ci-r2', front: q('Vì sao tuần hoàn kép có lợi?', 'Why is double circulation useful?'), back: q('Máu từ phổi về tim được bơm lại, tới cơ với áp lực cao.', 'Blood from the lungs is pumped again and reaches muscle at high pressure.') },
          { id: 'b11ci-r3', front: q('Bộ phận nào phát nhịp cho tim?', 'What sets the heartbeat?'), back: q('Nút xoang nhĩ trong thành tâm nhĩ phải.', 'The sinoatrial node in the wall of the right atrium.') },
          { id: 'b11ci-r4', front: q('Vì sao máu chậm ở mao mạch?', 'Why is blood slow in capillaries?'), back: q('Tổng tiết diện của chúng lớn nhất.', 'Their total cross-section is the largest.') },
          { id: 'b11ci-r5', front: q('Thấy người ngừng thở, làm gì?', 'Someone has stopped breathing. What do you do?'), back: q('Kêu cứu, gọi 115, ép tim liên tục giữa ngực.', 'Shout for help, call 115, keep pressing mid-chest.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
