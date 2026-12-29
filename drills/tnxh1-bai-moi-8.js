/* Tự nhiên và Xã hội 1, luyện thêm cho hai bài (các bộ phận cơ thể; giữ gìn mắt, tai, mũi, lưỡi và da): 4 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt3, -tt4), 8 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-body-parts, s1-senses-care.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-9.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, ln = V.ln, box = V.box, dot = V.dot, path = V.path, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += ln(x + (r + 6) * Math.cos(a), y + (r + 6) * Math.sin(a), x + (r + 14) * Math.cos(a), y + (r + 14) * Math.sin(a), '#f59e0b', 5); } return '<g data-part="sun">' + s + dot(x, y, r, '#fde047', '#ca8a04') + '</g>'; }
  function arm(d) { return path(d, 'none', EDGE, 11) + path(d, 'none', SKIN, 7); }
  function kid(x, y, s, shirt, L, R, legs, extra) {
    return g(x, y, s, path(legs || 'M-7 26 V48 M7 26 V48', 'none', '#1e3a8a', 8) + arm(L || 'M-13 -2 L-22 16') + arm(R || 'M13 -2 L22 16') + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="-5" cy="-22" r="2" fill="' + INK + '"/><circle cx="5" cy="-22" r="2" fill="' + INK + '"/>' + path('M-4 -16 Q0 -13 4 -16', 'none', EDGE, 2) + (extra || ''), 'kid');
  }
  function hand(x, y, s, back, add) {
    var F = [[-24, -44, 34], [-8, -54, 44], [8, -51, 41], [24, -40, 30]];
    return g(x, y, s, path('M30 8 L50 -16', 'none', EDGE, 19) + path('M30 8 L50 -16', 'none', SKIN, 14) + F.map(function (f) { return box(f[0] - 7, f[1], 14, f[2] + 14, SKIN, EDGE, 7); }).join('') + path('M-31 -8 H31 V18 Q30 38 16 42 V58 H-16 V42 Q-30 38 -31 18 Z', SKIN, EDGE) + '<rect x="-29" y="-10" width="58" height="8" fill="' + SKIN + '"/>' +
      (back ? F.map(function (f) { return box(f[0] - 4, f[1] + 3, 8, 9, '#ffe4e6', '#fb7185', 3); }).join('') : path('M-20 6 Q0 16 20 2 M-18 22 Q2 28 14 14', 'none', '#ea9a6a', 2.5)) + (add || ''));
  }
  function letter(c) { return pic(box(20, 26, 120, 72, '#dcfce7', '#15803d', 14) + tx(80, 78, c, 46), 'Chữ ' + c + '.', 'The letter ' + c + '.'); }
  function ground(y) { return ln(8, y, 392, y, '#64748b', 5); }
  function foreArm(x, y, s) { return g(x, y, s, path('M-15 44 L-22 128 H22 L15 44 Z', SKIN, EDGE)) + hand(x, y, s, true); }
  function heel(x, y, s) { return g(x, y, s, '<ellipse cx="0" cy="0" rx="20" ry="23" fill="#d6a36a" stroke="#92400e" stroke-width="2.5"/>'); }
  function toes(x, y, s) { return g(x, y, s, [[-26, 2, 9], [-12, -7, 7], [1, -10, 7], [13, -8, 6], [24, -2, 6]].map(function (p) { return dot(p[0], p[1], p[2], '#d6a36a', '#92400e'); }).join('')); }
  function ear(x, y, s) { return g(x, y, s, path('M-12 26 Q-24 0 -14 -18 Q0 -36 16 -20 Q26 -4 10 8 Q6 14 4 22 Q-2 34 -12 26 Z', SKIN, EDGE, 3) + path('M-6 12 Q-14 -8 0 -16 Q12 -16 10 -4 Q2 0 2 8', 'none', EDGE, 3)); }
  function eye(x, y, s) { return g(x, y, s, path('M-28 0 Q0 -26 28 0 Q0 26 -28 0 Z', '#fff', INK, 3) + dot(0, 0, 11, '#7c4a2d', INK) + dot(0, 0, 4, INK, INK)); }
  function carton(x, y, s) { return g(x, y, s, box(-26, -22, 52, 44, '#d6a36a', '#92400e', 2) + path('M-26 -8 H26 M0 -22 V-8', 'none', '#92400e', 3)); }
  function shoe(x, y, s) { return g(x, y, s, path('M-30 12 V-18 Q-22 -10 -10 -18 Q0 -4 18 -2 Q32 0 32 12 Z', '#f87171', '#7f1d1d', 3) + box(-32, 11, 66, 9, '#fff', '#334155', 4) + path('M-6 -12 L4 -16 M2 -6 L12 -12 M4 -16 Q16 -34 24 -20 M12 -12 Q30 -16 30 2 Q30 14 38 16', 'none', INK, 3)); }
  function child(x, y, s, shirt, more) { return kid(x, y, s, shirt, 'M-13 0 L-6 14', 'M13 0 L6 14', null, more); }
  /** Bàn học nhìn từ trên; ben: đèn ở trái hay phải; bóng tay luôn ở phía đối diện đèn. */
  function desk(x, ch, ben) {
    var l = ben === 'trai', s = box(x, 14, 184, 144, '#d6a36a', '#92400e', 8) + box(x + 46, 34, 92, 112, '#fff', INK, 3), i;
    for (i = 0; i < 4; i++) s += ln(x + 56, 54 + i * 18, x + (i === 3 ? 84 : 128), 54 + i * 18, '#1d4ed8', 4);
    s += '<g data-bong="' + (l ? 'phai' : 'trai') + '">' + path(l ? 'M' + (x + 118) + ' 104 L' + (x + 168) + ' 96 L' + (x + 176) + ' 130 L' + (x + 128) + ' 132 Z' : 'M' + (x + 96) + ' 112 L' + (x + 48) + ' 62 L' + (x + 48) + ' 140 L' + (x + 104) + ' 140 Z', '#334155', '#334155', 1, ' opacity="0.75"') + '</g>';
    s += path('M' + (x + 98) + ' 108 L' + (x + 124) + ' 128', 'none', '#f97316', 7) + path('M' + (x + 122) + ' 130 L' + (x + 172) + ' 156', 'none', EDGE, 25) + path('M' + (x + 122) + ' 130 L' + (x + 172) + ' 156', 'none', SKIN, 20) + dot(x + 118, 126, 14, SKIN, EDGE);
    return '<g data-ban="' + ch + ',' + ben + '">' + s + ln(l ? x + 24 : x + 160, 16, l ? x + 24 : x + 160, 44, '#334155', 7) + '<circle cx="' + (l ? x + 24 : x + 160) + '" cy="50" r="24" fill="#fef9c3" opacity="0.8"/>' + dot(l ? x + 24 : x + 160, 50, 14, '#fde047', '#334155') + tx(x + 92, 192, ch, 32) + '</g>';
  }
  function bigDrum(x, y, s) { return g(x, y, s, path('M-40 -24 Q-52 6 -40 36 H40 Q52 6 40 -24 Z', '#dc2626', '#7f1d1d', 3) + '<ellipse cx="0" cy="-24" rx="40" ry="12" fill="#fef3c7" stroke="#7f1d1d" stroke-width="3"/>' + path('M10 -30 L34 -58 M-10 -30 L-30 -58', 'none', '#92400e', 6)); }
  function bead(x, y, r) { return dot(x, y, r, '#a78bfa', '#4c1d95'); }

  var FIG = {};
  FIG.watch = fig(206, foreArm(200, 80, 1.05) + '<g data-dongho="124">' + box(180, 124, 40, 18, '#1d4ed8', '#1e3a8a', 4) + dot(200, 133, 14, '#fff', '#1e3a8a') + path('M200 133 V125 M200 133 H206', 'none', INK, 2.5) + '</g>',
    'Một bàn tay giơ lên. Chiếc đồng hồ dây xanh ở ngay dưới bàn tay, chỗ tay nhỏ lại.', 'A raised hand. A watch with a blue strap sits just below the hand, where the arm is narrow.');
  FIG.print = fig(190, box(90, 10, 220, 170, '#fef3c7', '#ca8a04', 14) + toes(200, 44, 1) + g(200, 82, 1, '<ellipse cx="0" cy="0" rx="28" ry="24" fill="#d6a36a" stroke="#92400e" stroke-width="2.5"/>') + heel(200, 146, 1) + arr(296, 146, 232, 146),
    'Một dấu chân trên cát. Mũi tên chỉ vào vết tròn ở phía sau của dấu chân.', 'A footprint in the sand. An arrow points to the round mark at the back of the footprint.');
  FIG.blind = fig(206, kid(120, 122, 1.4, '#fbbf24', 'M-13 -2 L-28 -10', 'M13 -2 L34 -8', null, '<g data-part="khan">' + path('M-15 -22 H15', 'none', '#7c3aed', 10) + '</g>') + kid(312, 122, 1.4, '#86efac', 'M-13 -2 L-28 -18') + path('M262 84 Q262 70 272 70 Q282 70 282 84 L286 92 H258 Z', '#fde047', '#a16207', 2.5) + path('M246 70 Q236 82 246 96 M234 62 Q218 82 234 104', 'none', '#0369a1', 5) + ground(192),
    'Na bịt khăn tím che kín mắt, hai tay đưa ra. Bạn đứng phía trước đang rung chuông.', 'Na wears a purple cloth over the eyes, with both arms out. A friend in front is ringing a bell.');
  FIG.lace = fig(210, kid(130, 118, 1.5, '#86efac', 'M-13 0 L-4 14', 'M13 0 L22 14', null) + carton(142, 134, 1.3) + shoe(302, 92, 1.5) + '<circle cx="306" cy="92" r="66" fill="none" stroke="#0369a1" stroke-width="4"/>' + path('M154 186 L250 128', 'none', '#0369a1', 4) + ground(196),
    'An ôm một hộp to bằng cả hai tay. Hình phóng to cho thấy dây giày của An bị tuột.', 'An hugs a big box with both arms. The close-up shows that An’s shoelace has come undone.');
  FIG.desks = fig(204, desk(10, 'A', 'trai') + desk(206, 'B', 'phai'),
    'Hai bàn học, bạn nào cũng viết tay phải. Bàn A đèn ở bên trái, chữ rất sáng. Bàn B đèn ở bên phải, bóng tay phủ lên chữ.', 'Two desks, both with a right hand writing. Desk A has the lamp on the left and the words are bright. Desk B has the lamp on the right and the hand’s shadow covers the words.');
  FIG.drum = fig(196, bigDrum(70, 122, 1.1) + [0, 1, 2].map(function (i) { var r = 14 + i * 13; return path('M' + (118 + i * 6) + ' ' + (110 - r) + ' Q' + (118 + i * 6 + r) + ' 110 ' + (118 + i * 6) + ' ' + (110 + r), 'none', '#0369a1', 6 - i); }).join('') + '<g data-cho="A,190">' + box(168, 116, 56, 56, '#fff', '#475569', 10, ' stroke-dasharray="7 6"') + tx(196, 156, 'A', 36) + '</g><g data-cho="B,340">' + box(318, 116, 56, 56, '#fff', '#475569', 10, ' stroke-dasharray="7 6"') + tx(346, 156, 'B', 36) + '</g>' + ground(180),
    'Một cái trống lớn đang được đánh rất to. Chỗ A ở ngay cạnh trống. Chỗ B ở xa trống hơn.', 'A big drum is being played very loudly. Space A is right beside the drum. Space B is further away.');
  FIG.bead = fig(200, kid(130, 122, 1.45, '#f9a8d4', 'M-13 0 L-24 12', 'M13 0 L26 -6 L8 -17', 'M-4 24 L-24 32 M4 24 L24 32') + bead(136, 97, 5) + [[60, 178], [84, 182], [196, 180]].map(function (p) { return bead(p[0], p[1], 6); }).join('') + kid(320, 100, 1.35, '#a5b4fc', null, null, 'M-7 26 V60 M7 26 V60') + ground(188),
    'Em bé ngồi dưới sàn, đưa một hạt cườm nhỏ tới sát mũi. Người lớn đứng gần đó.', 'A little child sits on the floor, holding a small bead right up to the nose. An adult is nearby.');
  FIG.burn = fig(200, sun(334, 56, 26) + kid(180, 116, 1.6, '#fbbf24', null, null, null, '<g data-part="do">' + path('M-17 7 L-22 16 M17 7 L22 16', 'none', '#ef4444', 8) + '</g>') + path('M116 126 l-14 -6 M114 142 h-16 M244 126 l14 -6 M246 142 h16', 'none', '#ef4444', 4) + ground(196),
    'Na đứng ngoài nắng. Hai cánh tay của Na đỏ lên và đang rát.', 'Na stands in the sun. Both of Na’s arms are red and sore.');

  var BP = 's1-body-parts', SE = 's1-senses-care';
  var ALL = [
    q('s1-bp-parts-tt3', 'explain', BP, 1, 'Dây đồng hồ ôm quanh phần nào?', 'Which part does the watch strap go round?', [
      o('Cổ tay', 'The wrist', 'Đúng rồi! Cổ tay nối bàn tay với cánh tay.', 'Right! The wrist joins the hand to the arm.', pic(g(80, 60, 1, path('M-60 -14 H60 V14 H-60 Z', SKIN, EDGE) + path('M-20 -22 H20 V22 H-20 Z', 'none', '#0369a1', 4, ' stroke-dasharray="7 6"')), 'Chỗ nối bàn tay với cánh tay.', 'The place where the hand meets the arm.')),
      o('Bàn tay', 'The hand', 'Con sờ tay mình. Phần có năm ngón ở trên hay dưới dây đồng hồ?', 'Feel your own arm. Is the part with five fingers above or below the strap?', pic(hand(76, 66, 0.75, true), 'Bàn tay năm ngón.', 'A hand with five fingers.')) // lỗi: gọi cả đoạn cuối tay là bàn tay
    ], 'Bàn tay có năm ngón để cầm nắm. Ngay dưới bàn tay là cổ tay.', 'The hand has five fingers for holding. Just below it is the wrist.', FIG.watch),
    q('s1-bp-parts-tt4', 'explain', BP, 0, 'Con đi chân trần trên cát. Vết tròn này do phần nào in xuống?', 'You walk barefoot on sand. Which part made this round mark?', [
      o('Gót chân', 'The heel', 'Đúng rồi! Gót chân ở phía sau bàn chân.', 'Right! The heel is at the back of the foot.', pic(path('M70 10 V58 Q44 70 46 94 Q48 104 62 104 H128 Q136 92 118 84 Q100 76 98 58 V10 Z', SKIN, EDGE, 3) + dot(60, 90, 11, 'none', '#0369a1'), 'Bàn chân, khoanh tròn phía sau.', 'A foot with the back circled.')),
      o('Ngón chân', 'The toes', 'Con đếm các vết nhỏ ở đầu kia. Có mấy vết?', 'Count the small marks at the other end. How many are there?', pic(toes(80, 64, 1.7), 'Năm ngón chân.', 'Five toes.')) // lỗi: không xác định đầu nào của dấu chân là phía trước
    ], 'Năm vết nhỏ phía trước là ngón chân. Vết tròn phía sau là gót.', 'The five small marks in front are toes. The round one behind is the heel.', FIG.print),
    q('s1-bp-team-tt3', 'explain', BP, 0, 'Na chơi trò tìm bạn. Na đang nhờ phần nào để tìm?', 'Na is playing a finding game. Which parts help Na now?', [
      o('Tai và tay', 'Ears and hands', 'Đúng rồi! Tai nghe tiếng chuông, tay sờ phía trước.', 'Right! Ears hear the bell, and hands feel ahead.', pic(ear(46, 60, 1.2) + hand(112, 62, 0.62, true), 'Cái tai và bàn tay.', 'An ear and a hand.')),
      o('Mắt và tay', 'Eyes and hands', 'Con thử che mắt mình lại. Con còn thấy bạn không?', 'Try covering your eyes. Can you still see your friend?', pic(eye(44, 60, 1.1) + hand(112, 62, 0.62, true), 'Con mắt và bàn tay.', 'An eye and a hand.')) // lỗi: đi tìm thì nghĩ ngay tới mắt
    ], 'Khi mắt bị che, các phần khác cùng nhau giúp Na.', 'When the eyes are covered, other parts work together to help.', FIG.blind),
    q('s1-bp-team-tt4', 'real-world', BP, 1, 'An đang bê hộp thì thấy dây giày thế này. An làm gì trước?', 'An is carrying a box and sees this shoelace. What should An do first?', [
      o('Đặt hộp xuống đã', 'Put the box down', 'Đúng rồi! Hai tay rảnh thì mới buộc dây được.', 'Right! It takes two free hands to tie a lace.', pic(carton(80, 74, 1.2) + ln(30, 104, 130, 104, '#64748b', 5), 'Chiếc hộp đặt dưới sàn.', 'The box on the floor.')),
      o('Đi tiếp tới lớp', 'Walk on to class', 'Chân kia giẫm lên sợi dây ấy thì sao?', 'What if the other foot steps on that lace?', pic(box(48, 12, 64, 96, '#d6a36a', '#78350f', 3) + box(58, 22, 44, 34, '#bae6fd', '#78350f', 2) + dot(100, 68, 4, '#fde047', INK), 'Cửa lớp học.', 'The classroom door.')) // lỗi: nghĩ bê cho xong rồi mới buộc
    ], 'Tay bận thì không buộc được dây. Dây tuột dễ làm con ngã.', 'Busy hands cannot tie laces, and a loose lace can make you fall.', FIG.lace),

    q('s1-se-habits-tt3', 'explain', SE, 0, 'Viết ở bàn nào thì mắt dễ nhìn chữ hơn?', 'At which desk is it easier for your eyes to see the words?', [
      o('Bàn A', 'Desk A', 'Đúng rồi! Bóng tay không rơi lên chữ.', 'Right! The hand’s shadow does not fall on the words.', letter('A')),
      o('Bàn B', 'Desk B', 'Con nhìn vệt tối trên trang giấy. Nó nằm đè lên cái gì?', 'Look at the dark patch on the page. What is it covering?', letter('B')) // lỗi: thấy bàn nào cũng bật đèn là như nhau
    ], 'Viết tay phải thì để đèn bên trái. Thuận tay trái thì để đèn bên phải.', 'Right-handed: lamp on the left. Left-handed: lamp on the right.', FIG.desks),
    q('s1-se-habits-tt4', 'real-world', SE, 1, 'Con xem đánh trống. Đứng ở đâu cho tai dễ chịu?', 'You are watching a drum show. Where is it better for your ears?', [
      o('Chỗ B', 'Space B', 'Đúng rồi! Ở xa, tiếng trống nghe nhỏ hơn.', 'Right! Further away, the drum sounds softer.', letter('B')),
      o('Chỗ A', 'Space A', 'Đứng ở đó, tiếng trống tới tai con to hay nhỏ?', 'If you stand there, is the drum loud or soft in your ears?', letter('A')) // lỗi: muốn xem rõ nên đứng sát
    ], 'Tiếng quá to làm hại tai. Đứng xa vẫn xem được.', 'Sound that is too loud harms ears. You can still watch from further away.', FIG.drum),
    q('s1-se-help-tt3', 'real-world', SE, 0, 'Con thấy em bé làm thế này. Con làm gì?', 'You see a little child doing this. What do you do?', [
      o('Gọi ngay người lớn', 'Call an adult', 'Đúng rồi! Người lớn sẽ cất hạt nhỏ đi.', 'Right! The adult will put the small beads away.', pic(kid(80, 58, 1.1, '#a5b4fc', null, null, 'M-7 26 V46 M7 26 V46'), 'Người lớn.', 'An adult.')),
      o('Đợi em chơi xong', 'Wait and watch', 'Hạt bé tí. Nó có thể chui vào chỗ nào trên mặt em?', 'The bead is tiny. Where on the face could it go in?', pic([[56, 60], [80, 74], [104, 58]].map(function (p) { return bead(p[0], p[1], 10); }).join(''), 'Mấy hạt cườm.', 'Some beads.')) // lỗi: tưởng em chỉ đang chơi, không cần báo
    ], 'Hạt nhỏ dễ kẹt trong mũi. Con gọi người lớn, đừng đợi.', 'A small bead can get stuck in the nose. Call an adult, do not wait.', FIG.bead),
    q('s1-se-help-tt4', 'real-world', SE, 1, 'Na thấy rát ở chỗ da này. Na nên làm gì?', 'This part of Na’s skin feels sore. What should Na do?', [
      o('Nói với người lớn', 'Tell an adult', 'Đúng rồi! Nói sớm thì được giúp sớm.', 'Right! Tell someone early and you get help early.', pic(kid(46, 66, 0.95, '#fbbf24', null, 'M13 -2 L24 -8') + kid(112, 58, 1.15, '#a5b4fc', null, null, 'M-7 26 V46 M7 26 V46'), 'Na nói với người lớn.', 'Na talking to an adult.')),
      o('Kéo áo che đi', 'Cover it up', 'Che lại thì chỗ rát ấy hết rát chưa? Có ai biết để giúp không?', 'Does covering it stop it being sore? Would anyone know to help?', pic(path('M66 16 L36 34 L26 96 L44 100 L54 58 V106 H106 V58 L116 100 L134 96 L124 34 L94 16 Q80 30 66 16 Z', '#fbbf24', '#334155', 3), 'Áo dài tay.', 'A long-sleeved top.')) // lỗi: không nhìn thấy nữa là coi như xong
    ], 'Da đỏ và rát thì vào chỗ mát và nói ngay với người lớn.', 'If your skin is red and sore, go into the shade and tell an adult at once.', FIG.burn)
  ];

  KL.tnxh1BaiMoi8Drills = [
    { id: 'tnxh1-bm-bo-phan-2', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: các bộ phận cơ thể (thêm)', en: 'Nature and Society 1 · Practise: body parts (more)' }, goal: GOAL,
      levels: [lv('s1-bp-parts', 'Tên các bộ phận', 'Naming body parts'), lv('s1-bp-team', 'Các bộ phận cùng làm', 'Parts working together')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-giac-quan-2', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: giữ gìn giác quan (thêm)', en: 'Nature and Society 1 · Practise: caring for your senses (more)' }, goal: GOAL,
      levels: [lv('s1-se-habits', 'Thói quen tốt', 'Good habits'), lv('s1-se-help', 'Khi khó chịu', 'When something feels wrong')], questions: ALL.slice(4) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi8Drills };
})(typeof window !== 'undefined' ? window : globalThis);
