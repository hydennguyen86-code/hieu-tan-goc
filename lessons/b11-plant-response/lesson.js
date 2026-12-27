/* Lesson: b11-plant-response — Cảm ứng ở sinh vật và ở thực vật (Sinh học 11, Chương 2, Bài 14–15). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-plant-response/bend-lab'].model, D = M.draw;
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

  function germ(x, y, r) { var k = r * 1.6, d = k * 0.7; return path('M' + (x - k) + ',' + y + ' H' + (x + k) + ' M' + x + ',' + (y - k) + ' V' + (y + k) + ' M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), '#7c3aed', 4) + dot(x, y, r, '#a78bfa'); }
  function wye(x, y) { return path('M' + x + ',' + (y + 18) + ' V' + y + ' L' + (x - 12) + ',' + (y - 13) + ' M' + x + ',' + y + ' L' + (x + 12) + ',' + (y - 13), '#0369a1', 6); }
  function needle(x, y) { return tile(x, y - 11, 60, 22, '#bae6fd') + path('M' + (x + 60) + ',' + y + ' H' + (x + 92), INK, 4) + path('M' + (x - 18) + ',' + y + ' H' + x + ' M' + (x - 18) + ',' + (y - 12) + ' V' + (y + 12), INK, 5); }

  function kidney(x, y, k) { return '<path d="M' + (x - 7 * k) + ',' + (y - 34) + ' C' + (x + 27 * k) + ',' + (y - 42) + ' ' + (x + 27 * k) + ',' + (y + 42) + ' ' + (x - 7 * k) + ',' + (y + 34) + ' C' + (x - 19 * k) + ',' + (y + 22) + ' ' + x + ',' + (y + 14) + ' ' + x + ',' + y + ' C' + x + ',' + (y - 14) + ' ' + (x - 19 * k) + ',' + (y - 22) + ' ' + (x - 7 * k) + ',' + (y - 34) + ' Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>'; }
  function glass(x, y, c) { return path('M' + (x - 22) + ',' + (y - 32) + ' L' + (x - 15) + ',' + (y + 32) + ' H' + (x + 15) + ' L' + (x + 22) + ',' + (y - 32), INK, 4) + '<path d="M' + (x - 17) + ',' + (y - 6) + ' H' + (x + 17) + ' L' + (x + 13) + ',' + (y + 28) + ' H' + (x - 13) + ' Z" fill="' + c + '"/>'; }

  function sprout(x, d) { return path('M' + x + ',106 V72 Q' + x + ',38 ' + (x + d) + ',30', '#16a34a', 8) + '<ellipse cx="' + (x + d) + '" cy="28" rx="13" ry="8" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>'; }
  function mimosa(x, y, k) { return path('M' + x + ',' + y + ' H' + (x + 96), '#15803d', 5) + [14, 36, 58, 80].map(function (d) { return path('M' + (x + d) + ',' + (y - 3) + ' L' + (x + d + k) + ',' + (y - 24) + ' M' + (x + d) + ',' + (y + 3) + ' L' + (x + d + k) + ',' + (y + 24), '#22c55e', 7); }).join(''); }

  var figHook = card(path('M30,16 H190 M190,16 V44 M190,76 V108 M190,108 H30 V16', '#b45309', 7) + path('M70,106 Q74,64 130,62 Q170,60 204,60', '#16a34a', 8) + sun(250, 60) + big(342, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figChain = card(dot(44, 62, 18, '#fde047') + go(72, 62, 106, 62, INK) + '<ellipse cx="138" cy="62" rx="22" ry="14" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>' + go(170, 62, 236, 62, '#f59e0b') + path('M262,106 V72 Q262,40 304,32', '#16a34a', 8) + go(330, 32, 370, 32, INK), 124);
  var figToward = card(sun(36, 40) + sprout(130, -36) + sep(200) + sprout(268, 36) + sun(362, 40), 124);
  var figAuxin = card(sun(40, 40) + go(66, 50, 104, 58, '#f59e0b') + '<rect x="132" y="20" width="60" height="88" rx="10" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + dots([[178, 36], [178, 56], [178, 76], [178, 96], [146, 56]], '#7c3aed') + go(210, 62, 250, 62, INK) + path('M330,108 V76 Q328,42 284,32', '#16a34a', 11), 124);

  /* learning part 2 */
  var figGravity = card(path('M20,62 H240', '#92400e', 4) + path('M60,62 H112 Q140,60 142,18', '#16a34a', 8) + path('M60,70 H28', '#fef3c7', 3) + path('M60,66 Q36,68 32,106', '#d97706', 7) + sep(262) + go(330, 22, 330, 102, INK), 124);
  var figWater = card(path('M30,24 H376', '#92400e', 5) + path('M130,24 V50 Q134,82 210,92', '#d97706', 8) + drop(250, 94) + drop(280, 76) + drop(280, 106), 124);
  var figCoil = card(path('M76,12 V112', '#b45309', 12) + path('M20,62 H54', '#16a34a', 6) + sep(150) + path('M290,12 V112', '#b45309', 12) + path('M200,108 Q250,100 306,86 M276,80 Q294,72 308,64 M276,56 Q294,48 308,40', '#16a34a', 6), 124);

  /* learning part 3 */
  var figBloom = card(path('M80,108 V72 M80,72 Q62,48 74,20 M80,72 Q98,48 86,20', '#db2777', 7) + go(126, 62, 172, 62, RED) + big(206, 72, '+', RED, 28) + path('M310,108 V72 M310,72 Q262,66 250,30 M310,72 Q288,44 290,16 M310,72 Q332,44 330,16 M310,72 Q358,66 370,30', '#db2777', 7), 124);
  var figFold = card(mimosa(24, 62, 0) + go(138, 62, 178, 62, INK) + mimosa(196, 62, 20) + drop(338, 38) + drop(362, 62) + drop(338, 86), 124);

  /* questions */
  var figC1 = card(sun(40, 44) + path('M130,108 V50', '#16a34a', 9) + path('M118,50 V24 H142 V50', '#475569', 9) + big(236, 74, '?', RED, 54), 126);
  var figC2 = card(mimosa(24, 62, 16) + big(188, 73, '1 s', INK, 28) + big(330, 84, '?', RED, 54), 126);
  var figP1 = card(path('M90,110 V62', '#16a34a', 8) + [0, 45, 90, 135, 180, 225, 270, 315].map(function (g) { var r = g * Math.PI / 180; return path('M' + (90 + 18 * Math.cos(r)).toFixed(1) + ',' + (48 + 18 * Math.sin(r)).toFixed(1) + ' L' + (90 + 34 * Math.cos(r)).toFixed(1) + ',' + (48 + 34 * Math.sin(r)).toFixed(1), '#facc15', 9); }).join('') + dot(90, 48, 17, '#78350f') + sun(200, 44) + big(330, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M30,36 L74,42 V84 L30,90 Z" fill="#c2410c" stroke="' + INK + '" stroke-width="3"/>' + path('M78,63 H170', '#16a34a', 8) + big(320, 84, '?', RED, 54), 126);
  var figP3 = card(dot(64, 62, 13, '#fde68a') + path('M52,56 Q30,40 24,22 M76,62 Q104,58 116,30 M66,76 Q80,96 112,98', '#d97706', 5) + go(200, 22, 200, 100, INK) + path('M176,40 L224,84 M224,40 L176,84', RED, 6) + big(320, 84, '?', RED, 54), 126);
  var figP4 = card(big(64, 48, '+5', '#d97706', 32) + big(64, 102, '+8', '#4338ca', 32) + path('M150,108 V80 Q150,44 118,32', '#16a34a', 11) + big(230, 73, '× 4', INK, 28) + big(340, 84, '?', RED, 54), 126);
  var figP5 = card(path('M20,62 H42 L54,34 L68,90 L80,62 H112', '#f59e0b', 5) + sep(130) + dot(196, 40, 14, '#fcd9b6') + path('M196,58 V104 M178,104 H214', '#16a34a', 6) + sep(262) + drop(316, 40) + drop(344, 62) + drop(316, 84), 124);
  var figP6 = card(mimosa(20, 62, 16) + big(176, 73, '30 cm', INK, 27) + big(262, 73, '2', '#d97706', 30) + big(346, 84, '?', RED, 54), 126);
  var figA1 = card(path('M20,46 H190', '#92400e', 5) + path('M100,46 V14', '#16a34a', 7) + path('M100,46 V104 M100,60 L70,92 M100,60 L130,92', '#d97706', 6) + drop(162, 80) + big(320, 84, '?', RED, 54), 126);
  var figA2 = card(tile(24, 20, 60, 86, '#bae6fd') + tile(124, 20, 60, 86, '#bae6fd') + dot(104, 56, 9, '#fcd9b6') + path('M104,68 V92 M104,92 L97,106 M104,92 L111,106', INK, 5) + big(320, 84, '?', RED, 54), 126);
  var figA3 = card(mimosa(24, 62, 18) + dot(176, 62, 11, '#fcd9b6') + big(320, 84, '?', RED, 54), 126);
  var figSummary = card(sun(36, 40) + path('M130,108 V76 Q128,44 88,36', '#16a34a', 9) + sep(164) + path('M210,14 V44 Q206,76 180,100', '#d97706', 7) + sep(240) + mimosa(262, 62, 16), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-plant-response',
    version: 1,
    minutes: 45,
    summary: q('Cây không có mắt, không có cơ, vậy mà tìm ra nắng, chui xuống đất, quấn được giàn và cụp lá khi bị chạm. Con xem nó làm thế nào.', 'Plants have no eyes and no muscles, yet they find the sun, dive into soil, climb poles and fold when touched. See how they do it.'),
    terms: [q('cảm ứng', 'response to stimuli'), q('hướng động', 'tropism'), q('ứng động', 'nastic movement'), q('auxin', 'auxin')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh 11, Bài 15: Cảm ứng ở thực vật', 'Grade 11 biology: how plants respond (Vietnamese)'), url: 'https://www.youtube.com/watch?v=XVvkPK-eXK8' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Hướng động ở thực vật (tiếng Anh)', 'Plant hormones: tropisms'), url: 'https://www.youtube.com/watch?v=PxSkuyjZ3MM' }
    ],
    steps: {
      hook: {
        scenario: q('Con úp hộp giấy lên mầm đậu, khoét một lỗ nhỏ bên hông. Năm ngày sau, ngọn đậu chui ra đúng cái lỗ ấy.', 'You cover a bean seedling with a box and cut one small hole in the side. Five days later the shoot pokes out of that very hole.'),
        prompt: q('Không có mắt, sao nó tìm được lỗ?', 'With no eyes, how did it find the hole?'),
        figure: { svg: figHook, alt: q('Mầm đậu trong hộp vươn qua lỗ ra phía mặt trời.', 'A seedling in a box reaching through a hole to the sun.') },
        options: [
          { text: q('Nó mò khắp hộp tới khi trúng', 'It feels around until it gets lucky') },
          { text: q('Gió từ lỗ hút nó ra', 'A draught from the hole pulls it') },
          { text: q('Phía tối của thân dài ra nhanh hơn', 'The dark side of its stem grows faster') }
        ],
        answer: 2,
        reveal: q('Ngọn cây có chất cảm nhận ánh sáng. Sáng lệch một bên thì auxin dồn sang bên tối, làm tế bào bên ấy dài ra. Bên dài đẩy ngọn cong về phía sáng, tới tận cái lỗ.', 'The tip has light-sensing molecules. With light from one side, auxin moves to the dark side and makes its cells longer. The longer side pushes the tip over to the light, right up to the hole.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-plant-response/bend-lab',
        tasks: [
          { id: 'b11pr-t1', auto: true, text: q('Mở Kiểu cử động. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Kind of movement. Get 4 cases right on the first guess.') },
          { id: 'b11pr-t2', auto: true, text: q('Mở Uốn phía nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way it bends. Get 4 cases right on the first guess.') },
          { id: 'b11pr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: hướng động và ứng động khác nhau ở chỗ nào?', 'Answer for yourself, then tick: how do tropisms and nastic movements differ?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ kích thích tới trả lời', 'From cue to response'),
            items: [
              { svg: figChain, alt: q('Ánh sáng, ngọn cây, tín hiệu, thân uốn cong.', 'Light, a shoot tip, a signal, a bending stem.'), text: q('**Cảm ứng** là nhận kích thích rồi trả lời. Sinh vật nào cũng có đủ ba khâu: thu nhận, truyền tin, đáp lại.', '**Response** means sensing a cue and reacting. Every living thing has three stages: receive, pass on, act.') },
              { svg: figToward, alt: q('Hai mầm cây, mỗi mầm cong về phía mặt trời của nó.', 'Two seedlings, each bending to its own sun.'), text: q('**Hướng động**: cử động theo phía của kích thích. Sáng bên trái thì cong trái, sáng bên phải thì cong phải.', '**Tropism**: movement set by the side of the cue. Light on the left, bend left; light on the right, bend right.') },
              { svg: figAuxin, alt: q('Sáng từ trái, auxin dồn bên phải, thân cong sang trái.', 'Light from the left, auxin on the right, the stem bends left.'), text: q('**Auxin** là hormone làm tế bào dài ra. Nó dồn về một bên, hai bên thân dài không đều, thế là cong.', '**Auxin** is a hormone that lengthens cells. It gathers on one side, the two sides grow unevenly, and the stem bends.') }
            ]
          },
          { type: 'check', question: mc('b11pr-c1', 'predict',
            q('Darwin bịt kín ngọn mầm cỏ bằng mũ thiếc rồi chiếu sáng một bên. Phần thân dưới mũ vẫn có nắng. Mầm sẽ thế nào?', 'Darwin capped the tip of a grass seedling with foil and lit it from one side. The stem below still got light. What does it do?'),
            [
              [q('Uốn mạnh hơn, vì ngọn thiếu sáng', 'Bends harder, as the tip lacks light'), q('Muốn uốn thì phải biết sáng ở phía nào chứ?', 'To bend, must it not know where light is?')],
              [q('Mọc thẳng lên như không có đèn', 'Grows straight up as if unlit'), q('Bộ phận “nhìn” nằm ở ngọn, còn chỗ uốn ở dưới.', 'The “seeing” part is the tip; the bending part lies below.'), true],
              [q('Ngừng lớn và chết ngay trong ngày', 'Stops growing and dies that day'), q('Hạt có dự trữ thức ăn cho mầm không?', 'Does the seed hold food for the seedling?')],
              [q('Uốn ra xa phía có đèn', 'Bends away from the lamp'), q('Ngọn không nhận tin thì lấy gì để chọn phía?', 'With no news at the tip, what picks a side?')]
            ],
            q('Từ thí nghiệm này người ta đoán có một chất đi từ ngọn xuống. Gần năm mươi năm sau mới tìm ra chất đó: auxin.', 'This experiment hinted at something travelling down from the tip. Almost fifty years later it was found: auxin.'),
            { svg: figC1, alt: q('Mầm cây đội mũ thiếc, đèn chiếu từ trái.', 'A seedling with a foil cap, lit from the left.') }) },
          {
            type: 'chain',
            title: q('Các kiểu hướng động', 'Kinds of tropism'),
            items: [
              { svg: figGravity, alt: q('Hạt nằm ngang: chồi quay lên, rễ quay xuống.', 'A seed on its side: shoot turns up, root turns down.'), text: q('**Hướng trọng lực**: rễ quay xuống, chồi quay lên. Trong chóp rễ có hạt tinh bột nặng, chìm về phía dưới để báo hướng.', '**Gravitropism**: roots turn down, shoots up. Heavy starch grains in the root cap sink and show which way is down.') },
              { svg: figWater, alt: q('Rễ uốn về phía các giọt nước.', 'A root bends towards drops of water.'), text: q('**Hướng nước, hướng hoá**: rễ tìm tới nước và khoáng, tránh xa chất độc và chỗ quá mặn.', '**Hydrotropism, chemotropism**: roots seek water and minerals, and avoid poisons and very salty spots.') },
              { svg: figCoil, alt: q('Tua cuốn chạm cọc rồi quấn quanh.', 'A tendril touches a pole, then coils round it.'), text: q('**Hướng tiếp xúc**: phía không chạm dài nhanh hơn, nên tua cuốn ôm lấy vật nó chạm.', '**Thigmotropism**: the untouched side grows faster, so a tendril hugs whatever it touches.') }
            ]
          },
          { type: 'check', question: mc('b11pr-c2', 'explain',
            q('Lá trinh nữ cụp trong khoảng 1 giây. Thân đậu uốn về phía sáng mất vài giờ. Vì sao trinh nữ nhanh thế?', 'A mimosa leaf folds in about 1 second. A bean stem takes hours to bend to light. Why is mimosa so fast?'),
            [
              [q('Nó có cơ nhỏ nằm trong cuống lá', 'It has tiny muscles in its leaf stalk'), q('Thực vật có tế bào cơ không?', 'Do plants have muscle cells?')],
              [q('Tế bào của nó phân chia cực kì nhanh', 'Its cells divide extremely fast'), q('Một tế bào chia đôi mất vài giờ hay vài giây?', 'Does a cell divide in hours or seconds?')],
              [q('Nước rời tế bào ở gốc lá là xong', 'Water just leaves cells at the leaf base'), q('Xì bớt nước nhanh hơn xây thêm vách nhiều.', 'Letting water out is far faster than building wall.'), true],
              [q('Lá của nó rất nhẹ nên gió thổi là cụp', 'Its leaves are so light that wind folds them'), q('Đặt trong phòng kín rồi chạm nhẹ thì sao?', 'What if you touch it in a still room?')]
            ],
            q('Chỗ phình ở gốc lá gọi là gối lá. Mở lại thì phải bơm nước về, nên mất tới mười lăm, hai mươi phút.', 'The swelling at the leaf base is called a pulvinus. To reopen, water must be pumped back, which takes fifteen to twenty minutes.'),
            { svg: figC2, alt: q('Lá trinh nữ cụp trong 1 giây.', 'A mimosa leaf folding in 1 second.') }) },
          {
            type: 'chain',
            title: q('Ứng động', 'Nastic movements'),
            items: [
              { svg: figBloom, alt: q('Nụ khép, ấm lên thì hoa mở.', 'A closed bud opens as it warms.'), text: q('**Ứng động**: trả lời như nhau dù kích thích từ phía nào. Hoa nở theo giờ, theo nhiệt nhờ hai mặt cánh lớn lệch.', '**Nastic movement**: the same reply whatever side the cue comes from. Flowers open by hour or warmth as petal faces grow unevenly.') },
              { svg: figFold, alt: q('Lá xoè, rồi lá cụp và nước rời đi.', 'An open leaf, then a folded leaf with water leaving.'), text: q('Loại **không cần lớn lên** thì nhanh: trinh nữ cụp lá, khí khổng đóng mở, nhờ nước ra vào tế bào.', 'The kind that needs **no growth** is fast: mimosa folding, pores opening, as water moves in and out of cells.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Ta hay nói cây “tìm”, cây “tránh” cho dễ hình dung. Thật ra không có ý định nào cả, chỉ có tế bào dài ngắn khác nhau.', 'We say plants “seek” or “avoid” to picture it. There is no intention, just cells growing to different lengths.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Thân về phía sáng, rễ đi xuống, lá cụp.', 'A stem to the light, a root going down, a folded leaf.') },
        keyPoints: [
          { svg: figAuxin, alt: q('Auxin dồn một bên.', 'Auxin on one side.'), text: q('Hướng động: theo phía kích thích, nhờ hai bên lớn không đều.', 'Tropism: follows the cue’s side by uneven growth.') },
          { svg: figGravity, alt: q('Rễ xuống, chồi lên.', 'Root down, shoot up.'), text: q('Rễ theo trọng lực và nước; chồi ngược trọng lực, theo sáng.', 'Roots follow gravity and water; shoots go up and to light.') },
          { svg: figFold, alt: q('Lá cụp.', 'A folding leaf.'), text: q('Ứng động: không theo phía; loại dùng nước thì rất nhanh.', 'Nastic: no direction; the water-driven kind is very fast.') }
        ],
        links: [
          { lesson: 'b11-plant-water', note: q('Nước ra vào tế bào làm khí khổng đóng mở.', 'Water moving in and out of cells opens and shuts pores.') },
          { lesson: 'b11-photosynthesis', note: q('Vì sao cây cần tìm sáng tới vậy.', 'Why light matters so much to a plant.') }
        ]
      },
      practice: {
        questions: [
          mc('b11pr-p1', 'find-error',
            q('Nam nói: “Bông hướng dương già, đầy hạt, vẫn quay theo mặt trời cả ngày.” Nam sai ở đâu?', 'Nam says: “An old sunflower full of seeds still turns with the sun all day.” What is wrong?'),
            [
              [q('Hướng dương không cần ánh nắng', 'Sunflowers do not need sunlight'), q('Trồng trong phòng tối thì có ra hoa không?', 'Would it flower in a dark room?')],
              [q('Bông già chỉ quay khi có gió thổi', 'Old flowers turn just when the wind blows'), q('Cả ruộng cùng nhìn một phía, gió có làm được vậy không?', 'A whole field faces one way. Could wind do that?')],
              [q('Bông già quay theo mặt trăng', 'Old flowers turn with the moon'), q('Ban đêm trăng có đủ sáng để cây dựa vào không?', 'Is moonlight strong enough to steer by?')],
              [q('Thân già hết dài ra nên đứng yên', 'An old stem has stopped lengthening'), q('Chỉ cây non mới xoay, vì thân còn đang lớn.', 'Just young plants turn, as their stems still grow.'), true]
            ],
            q('Nhìn về hướng đông thì sáng sớm bông ấm nhanh, ong tới nhiều hơn. Người ta đã đo được điều này trên ruộng.', 'Facing east, the flower warms early and draws more bees. This has been measured in the field.'),
            { svg: figP1, alt: q('Bông hướng dương và mặt trời.', 'A sunflower and the sun.') }),
          mc('b11pr-p2', 'what-if',
            q('Con đặt chậu cây con nằm nghiêng hẳn xuống sàn, trong phòng tối hoàn toàn, vài ngày. Ngọn cây sẽ thế nào?', 'You lay a potted seedling on its side in a completely dark room for some days. What will the tip do?'),
            [
              [q('Nằm ngang mãi vì không có ánh sáng', 'Stay level, as there is no light'), q('Ngoài sáng ra, còn gì báo cho cây biết phía trên?', 'Besides light, what tells a plant which way is up?')],
              [q('Cong xuống sàn vì sức nặng của lá', 'Bend to the floor from the weight of its leaves'), q('Mầm nằm dưới đất tối om thì mọc lên hay xuống?', 'In dark soil, does a seedling grow up or down?')],
              [q('Cong dần lên phía trên dù phòng tối', 'Slowly curve upwards even in the dark'), q('Trọng lực vẫn còn đó, và nó báo hướng.', 'Gravity is still there to show the way.'), true],
              [q('Xoay vòng tròn để dò đường', 'Turn in circles to feel its way'), q('Khi biết rõ phía trên rồi thì cần dò không?', 'If it knows which way is up, must it search?')]
            ],
            q('Lúa bị gió quật nằm rạp, vài ngày sau ngọn tự ngóc lên cũng nhờ vậy. Nếu lúa còn non thì cứu được khá nhiều.', 'Rice flattened by wind lifts its tips again within days in the same way. If it is still young, much of it recovers.'),
            { svg: figP2, alt: q('Chậu cây nằm nghiêng.', 'A pot lying on its side.') }),
          mc('b11pr-p3', 'explain',
            q('Trên trạm vũ trụ, hạt nảy mầm trong tối mà rễ mọc lung tung mọi phía. Vì sao?', 'On a space station, seeds sprout in the dark and their roots grow every which way. Why?'),
            [
              [q('Trên đó không có không khí cho rễ', 'There is no air for the roots up there'), q('Phi hành gia thở bằng gì trong trạm?', 'What do the astronauts breathe inside?')],
              [q('Rễ mất dấu hiệu báo phía dưới', 'The roots have lost their sign for down'), q('Hạt tinh bột trong chóp rễ trôi lơ lửng, không chìm.', 'Starch grains in the cap float and do not sink.'), true],
              [q('Hạt giống bị hỏng lúc tên lửa rung', 'The seeds were damaged by the rocket shaking'), q('Hạt hỏng có nảy mầm nổi không?', 'Could a broken seed sprout at all?')],
              [q('Rễ sợ độ cao nên chạy trốn', 'Roots fear heights and run away'), q('Rễ có cảm xúc không?', 'Do roots have feelings?')]
            ],
            q('Muốn rễ mọc gọn, người ta chiếu đèn từ một phía và đưa nước từ phía kia: lấy sáng và nước thay cho trọng lực.', 'To keep roots tidy, growers shine light from one side and bring water from the other: light and water replace gravity.'),
            { svg: figP3, alt: q('Hạt với rễ mọc nhiều phía; mũi tên chỉ xuống bị gạch bỏ.', 'A seed with roots on many sides; a crossed-out down arrow.') }),
          {
            id: 'b11pr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thân đậu được chiếu sáng một bên. Mỗi ngày phía sáng dài thêm 5 mm, phía tối dài thêm 8 mm. Sau 4 ngày hai phía chênh nhau bao nhiêu mm?', 'A bean stem is lit from one side. Each day the lit side gains 5 mm and the dark side 8 mm. After 4 days, by how many mm do they differ?'),
            figure: { svg: figP4, alt: q('Phía sáng thêm 5, phía tối thêm 8, nhân 4.', 'The lit side gains 5, the dark side 8, times 4.') },
            answer: 12, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 3, feedback: q('Đó mới là một ngày. Còn những ngày sau?', 'That is one day. What about the rest?') },
              { value: 52, feedback: q('Con đã cộng hai phía. Đề hỏi phía này hơn phía kia bao nhiêu.', 'You added the sides. The question asks how much longer one is.') }
            ],
            wrongFeedback: q('Mỗi ngày phía tối dài hơn phía sáng bao nhiêu?', 'How much more does the dark side gain in a day?'),
            hint: q('Tính phần chênh mỗi ngày rồi nhân số ngày.', 'Find the daily difference, then multiply by the days.'),
            explain: q('(8 − 5) × 4 = 12 mm. Chỉ chênh vài mi-li-mét ở một đoạn thân ngắn là ngọn đã cong thấy rõ.', '(8 − 5) × 4 = 12 mm. A few millimetres over a short length of stem is enough for a clear bend.')
          },
          {
            id: 'b11pr-p5', type: 'order', kind: 'predict',
            prompt: q('Con chạm nhẹ vào đầu lá trinh nữ. Xếp thứ tự những gì xảy ra trong lá.', 'You lightly touch the end of a mimosa leaf. Put what happens in order.'),
            figure: { svg: figP5, alt: q('Xung điện, ngón tay chạm, giọt nước.', 'An electric pulse, a touching finger, drops of water.') },
            items: [
              { text: q('Tế bào ở chỗ chạm nhận kích thích', 'Cells at the touched spot sense it') },
              { text: q('Tín hiệu điện chạy dọc cuống lá', 'An electric signal runs along the stalk') },
              { text: q('Tế bào ở gối lá nhả nước ra', 'Cells in the leaf base let water out') },
              { text: q('Một bên mềm đi, lá chét gập lại', 'One side goes soft and the leaflets fold') }
            ],
            wrongFeedback: q('Lá gập là kết quả cuối. Cái gì phải tới gối lá trước?', 'Folding is the last result. What must reach the leaf base first?'),
            hint: q('Nhận, truyền, mất nước, gập.', 'Sense, send, lose water, fold.'),
            explain: q('Lá cụp trông như héo nên sâu bọ bớt muốn ăn, và gai trên cành lộ ra. Đó là lợi ích của việc cụp.', 'A folded leaf looks wilted, so insects lose interest, and the thorns on the stem stand out. That is what folding is good for.')
          },
          mc('b11pr-p6', 'compute',
            q('Trên một cành trinh nữ dài 30 cm, tín hiệu chạy mỗi giây được 2 cm. Chạm ở đầu cành thì bao lâu sau lá ở cuối cành cụp?', 'On a mimosa branch 30 cm long, the signal travels 2 cm each second. You touch one end. How long until leaves at the other end fold?'),
            [
              [q('15 giây', '15 seconds'), q('Con thấy lá cụp lần lượt như sóng chạy.', 'You see the leaves fold in turn like a wave.'), true],
              [q('28 giây', '28 seconds'), q('Trừ cm cho cm mỗi giây thì ra gì?', 'What do you get by taking speed from length?')],
              [q('32 giây', '32 seconds'), q('Quãng đường với tốc độ có cộng được không?', 'Can a length and a speed be added?')],
              [q('60 giây', '60 seconds'), q('Thử lại: 60 giây thì tín hiệu đi được bao xa?', 'Check: how far would it go in 60 seconds?')]
            ],
            q('30 : 2 = 15. Dây thần kinh của con dẫn nhanh nhất tới khoảng 100 mét mỗi giây, nhanh hơn cây hàng nghìn lần.', '30 : 2 = 15. Your fastest nerves carry signals at about 100 metres a second, thousands of times faster than the plant.'),
            { svg: figP6, alt: q('Cành 30 cm, 2 cm mỗi giây.', 'A 30 cm branch, 2 cm each second.') })
        ]
      },
      apply: {
        intro: q('Cây xoài mới trồng, cửa siêu thị, một em bé và bụi trinh nữ.', 'A newly planted mango, a supermarket door, a child and a mimosa bush.'),
        questions: [
          mc('b11pr-a1', 'real-world',
            q('Nhà con mới trồng cây xoài, muốn rễ ăn sâu để mùa khô đỡ phải tưới. Nên tưới kiểu nào?', 'Your family has planted a mango and wants deep roots, so it needs less watering in the dry season. How should you water?'),
            [
              [q('Tưới thật đẫm rồi để vài ngày mới tưới lại', 'Soak it well, then wait some days before the next'), q('Mặt đất khô, nước còn ở sâu, rễ đi theo nước.', 'The surface dries, water stays deep, and roots follow it.'), true],
              [q('Mỗi ngày rưới một chút cho ướt mặt đất', 'Sprinkle a little each day to wet the surface'), q('Nước chỉ ở trên mặt thì rễ sẽ nằm ở đâu?', 'If water stays on top, where will the roots be?')],
              [q('Chỉ phun nước lên lá, đừng tưới xuống gốc', 'Mist the leaves alone, never the base'), q('Phần lớn nước vào cây bằng lá hay bằng rễ?', 'Does most water enter by leaves or roots?')],
              [q('Đổ nước ngập gốc suốt ngày đêm không nghỉ', 'Keep the base flooded day and night without a break'), q('Rễ có cần oxygen để thở không?', 'Do roots need oxygen to breathe?')]
            ],
            q('Cây còn quá nhỏ thì tưới thường hơn một chút, rồi giãn dần ra. Phủ rơm quanh gốc giúp nước ở lại lâu hơn.', 'While very young it needs water a bit more often; then lengthen the gaps. Straw around the base keeps water in longer.'),
            { svg: figA1, alt: q('Cây con, rễ dưới đất và giọt nước.', 'A young tree, roots below ground and a drop.') }),
          mc('b11pr-a2', 'connect',
            q('Cửa siêu thị tự mở khi có người tới. Người đi từ trái hay từ phải, cửa vẫn mở y như nhau. Giống điều gì trong bài?', 'A supermarket door opens when someone arrives. From the left or from the right, it opens the same way. What is this like?'),
            [
              [q('Rễ mọc về phía có nước', 'A root growing towards water'), q('Rễ có chọn phía không? Còn cửa?', 'Does the root choose a side? Does the door?')],
              [q('Auxin dồn về một bên', 'Auxin gathering on one side'), q('Cửa có bên nào dài ra không?', 'Does either side of the door grow?')],
              [q('Ngọn cây cong về phía sáng', 'A tip curving to the light'), q('Cửa có nghiêng về phía người tới không?', 'Does the door lean towards the person?')],
              [q('Hoa nở khi trời ấm lên', 'Flowers opening in the warmth'), q('Kích thích chỉ bật công tắc, không chỉ hướng.', 'The cue flips a switch; it does not point.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cửa cần dây điện và mô tơ, còn lá trinh nữ chỉ cần nước đi ra khỏi vài tế bào.', 'The picture breaks at one point: the door needs wires and a motor, while mimosa just needs water to leave some cells.'),
            { svg: figA2, alt: q('Cửa mở hai bên, người ở giữa.', 'A door open on both sides, a person in the middle.') }),
          {
            id: 'b11pr-a3', type: 'open', kind: 'explain',
            prompt: q('Em con chạm bụi trinh nữ liên tục rồi hỏi: “Nó cụp lại vì nó đau hả?” Con trả lời em thế nào?', 'Your little sibling keeps touching a mimosa and asks: “Does it fold because it hurts?” How do you answer?'),
            figure: { svg: figA3, alt: q('Lá trinh nữ và ngón tay.', 'A mimosa leaf and a finger.') },
            points: [
              q('Cây không có thần kinh hay não, nên không có gì cho thấy nó biết đau.', 'Plants have no nerves or brain, so nothing shows they feel pain.'),
              q('Chạm làm nước rời tế bào ở gốc lá, lá cụp để tự vệ.', 'Touch makes water leave cells at the leaf base; folding protects it.'),
              q('Chạm hoài thì cây tốn sức và ít quang hợp; chạm vài lần thôi.', 'Constant touching costs energy and light; a few times is enough.')
            ],
            model: q('Cây không có não hay dây thần kinh nên không có gì cho thấy nó biết đau như mình. Em chạm thì nước chạy khỏi tế bào ở gốc lá, một bên mềm đi nên lá gập lại, sâu bọ thấy sẽ bớt ăn. Nhưng mở lá ra rất tốn sức, mình chạm một hai lần rồi để nó phơi nắng nhé.', 'It has no brain or nerves, so nothing shows it hurts the way we do. Your touch makes water leave cells at the leaf base, one side goes soft and the leaf folds, which puts insects off. But opening again costs energy, so touch it once or twice, then let it sunbathe.'),
            explain: q('Có nghiên cứu thấy trinh nữ bị thả rơi nhẹ nhiều lần thì không cụp nữa. Nó lờ đi kích thích vô hại.', 'One study found that mimosas dropped gently many times stop folding. They come to ignore a harmless cue.')
          }
        ],
        mission: q('Làm lại cái hộp ở đầu bài: hộp giày, một lỗ nhỏ, một mầm đậu, tưới mỗi ngày. Chụp ảnh từng ngày rồi ghép lại xem ngọn đi đường nào.', 'Rebuild the box from the start: a shoebox, one small hole, one bean seedling, water each day. Take a photo daily and see which path the tip took.')
      },
      review: {
        cards: [
          { id: 'b11pr-r1', front: q('Hướng động khác ứng động thế nào?', 'How do tropisms and nastic movements differ?'), back: q('Hướng động theo phía của kích thích; ứng động thì không.', 'Tropisms follow the side of the cue; nastic movements do not.') },
          { id: 'b11pr-r2', front: q('Vì sao ngọn cây cong về phía sáng?', 'Why does a shoot bend to light?'), back: q('Auxin dồn sang phía tối, phía ấy dài nhanh hơn.', 'Auxin gathers on the dark side, which grows faster.') },
          { id: 'b11pr-r3', front: q('Rễ biết phía dưới nhờ đâu?', 'How do roots know which way is down?'), back: q('Nhờ hạt tinh bột nặng chìm trong chóp rễ.', 'By heavy starch grains sinking in the root cap.') },
          { id: 'b11pr-r4', front: q('Lá trinh nữ cụp nhờ gì?', 'What makes a mimosa leaf fold?'), back: q('Nước rời tế bào ở gối lá, không cần lớn lên.', 'Water leaving cells at the leaf base, without growth.') },
          { id: 'b11pr-r5', front: q('Tưới sao cho rễ ăn sâu?', 'How do you water for deep roots?'), back: q('Tưới đẫm và thưa, để rễ đi theo nước xuống sâu.', 'Deeply and seldom, so roots follow water down.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
