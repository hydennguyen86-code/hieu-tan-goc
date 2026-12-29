/* Tự nhiên và Xã hội 1, luyện cho hai bài mới (thời tiết hôm nay; các bộ phận của cơ thể): 4 kĩ năng s1-we-*, s1-bp-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 8 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-weather, lessons/s1-body-parts.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-4.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, tx = V.tx, ln = V.ln, box = V.box, dot = V.dot, path = V.path, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += ln(x + (r + 6) * Math.cos(a), y + (r + 6) * Math.sin(a), x + (r + 14) * Math.cos(a), y + (r + 14) * Math.sin(a), '#f59e0b', 5); } return '<g data-part="sun">' + s + dot(x, y, r, '#fde047', '#ca8a04') + '</g>'; }
  function cloud(x, y, s, c) { return g(x, y, s, path('M-34 14 Q-48 12 -44 -2 Q-38 -14 -26 -10 Q-18 -28 2 -22 Q18 -28 26 -10 Q44 -12 44 4 Q42 14 30 14 Z', c || '#94a3b8', '#475569'), 'cloud'); }
  function drops(L) { return '<g data-part="rain">' + L.map(function (p) { return ln(p[0], p[1], p[0] - 5, p[1] + 14, '#0284c7', 4); }).join('') + '</g>'; }
  function arm(d) { return path(d, 'none', EDGE, 11) + path(d, 'none', SKIN, 7); }
  /** Bạn nhỏ nhìn thẳng; L, R: đường vẽ hai tay (toạ độ quanh gốc); legs: đường vẽ chân; extra: khăn, áo dày… vẽ sau cùng. */
  function kid(x, y, s, shirt, L, R, legs, extra) {
    return g(x, y, s, path(legs || 'M-7 26 V48 M7 26 V48', 'none', '#1e3a8a', 8) + arm(L || 'M-13 -2 L-22 16') + arm(R || 'M13 -2 L22 16') + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="-5" cy="-22" r="2" fill="' + INK + '"/><circle cx="5" cy="-22" r="2" fill="' + INK + '"/>' + path('M-4 -16 Q0 -13 4 -16', 'none', EDGE, 2) + (extra || ''), 'kid');
  }
  function coat(c, d) { return box(-18, -10, 36, 42, c, d, 9) + ln(0, 2, 0, 30, d, 3) + path('M-13 -11 Q0 -3 13 -11', 'none', '#dc2626', 8) + ln(8, -7, 10, 10, '#dc2626', 7); }
  function sleeve(d, c, e) { return path(d, 'none', e, 14) + path(d, 'none', c, 10); }
  function flagpole(x, top, base, cloth) { return cloth + ln(x, top, x, base, '#475569', 6); }
  function letter(c) { return pic(box(20, 26, 120, 72, '#dcfce7', '#15803d', 14) + tx(80, 78, c, 46), 'Sân ghi chữ ' + c + '.', 'The yard marked ' + c + '.'); }

  function shirtPic(x, y, s, thick) {
    return g(x, y, s, thick ? path('M-20 -30 L-46 -16 L-52 30 L-34 34 L-28 4 V42 H28 V4 L34 34 L52 30 L46 -16 L20 -30 Q0 -18 -20 -30 Z', '#2563eb', '#1e3a8a', 3) + ln(0, -22, 0, 42, '#fde047', 4) + path('M-22 -30 Q0 -12 22 -30', 'none', '#93c5fd', 9) + path('M-22 14 h14 M8 14 h14', 'none', '#1e3a8a', 3) : path('M-18 -28 L-46 -12 L-36 8 L-26 2 V40 H26 V2 L36 8 L46 -12 L18 -28 Q0 -12 -18 -28 Z', '#fef08a', '#a16207', 3));
  }
  function raincoat(x, y, s) { return g(x, y, s, path('M-18 -16 L-44 0 L-46 30 L-30 32 L-26 12 V46 H26 V12 L30 32 L46 30 L44 0 L18 -16 Z', '#facc15', '#a16207', 3) + path('M-20 -14 Q-24 -46 0 -46 Q24 -46 20 -14 Q0 -4 -20 -14 Z', '#facc15', '#a16207', 3) + path('M-11 -17 Q-12 -36 0 -36 Q12 -36 11 -17 Q0 -11 -11 -17 Z', '#fef9c3', '#a16207') + ln(0, -8, 0, 46, '#a16207', 3)); }
  function umbrella(x, y, s, c) { return g(x, y, s, path('M0 -4 V44 Q0 54 9 52 Q14 50 13 44', 'none', '#475569', 5) + path('M-54 0 Q-46 -46 0 -46 Q46 -46 54 0 Q44 -9 36 0 Q27 -9 18 0 Q9 -9 0 0 Q-9 -9 -18 0 Q-27 -9 -36 0 Q-44 -9 -54 0 Z', c, '#7f1d1d', 3)); }

  /** Cả người, tô vàng phần đang nói tới: 'minh' hoặc 'tay'. */
  function whole(part) {
    var y = '#fde047', w = '#f1f5f9', e = '#475569';
    return g(80, 58, 1, path('M-8 26 V50 M8 26 V50', 'none', e, 13) + path('M-8 26 V50 M8 26 V50', 'none', w, 9) + path('M-15 -10 L-34 16 M15 -10 L34 16', 'none', e, 13) + path('M-15 -10 L-34 16 M15 -10 L34 16', 'none', part === 'tay' ? y : w, 9) + box(-15, -16, 30, 44, part === 'minh' ? y : w, e, 8) + box(-5, -24, 10, 10, w, e) + dot(0, -36, 14, w, e));
  }
  /** Cánh tay duỗi chéo, khoanh đỏ ở khuỷu tay hoặc cổ tay. */
  function limb(ring) {
    var p = ring === 'khuyu' ? [72, 64] : [116, 44];
    return arm2('M22 40 L72 64 L122 41') + g(134, 35, 0.42, hand()) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="17" fill="none" stroke="#dc2626" stroke-width="5"/>';
  }
  function arm2(d) { return path(d, 'none', EDGE, 25) + path(d, 'none', SKIN, 20); }
  function hand() { return dot(0, 0, 24, SKIN, EDGE) + [[14, -24], [27, -12], [32, 3], [27, 17]].map(function (p) { return path('M' + p[0] * 0.6 + ' ' + p[1] * 0.6 + ' L' + p[0] * 1.35 + ' ' + p[1] * 1.35, 'none', EDGE, 15) + path('M' + p[0] * 0.5 + ' ' + p[1] * 0.5 + ' L' + p[0] * 1.35 + ' ' + p[1] * 1.35, 'none', SKIN, 10); }).join('') + path('M-6 -16 L-4 -36', 'none', EDGE, 15) + path('M-6 -12 L-4 -36', 'none', SKIN, 10); }
  function crutch(x, y, s) { return g(x, y, s, path('M-7 -34 H7 M-4 -34 L-2 20 M4 -34 L2 20 M-4 -4 H4 M0 18 V48', 'none', '#0369a1', 4), 'crutch'); }
  function door(x, y, s) { return g(x, y, s, box(-34, -66, 68, 132, '#d6a36a', '#78350f', 3) + box(-23, -54, 46, 44, '#bae6fd', '#78350f', 2) + dot(22, 10, 5, '#fde047', '#78350f')); }

  var FIG = {};
  FIG.puddle = fig(210, '<rect x="4" y="4" width="392" height="130" rx="12" fill="#bae6fd"/>' + sun(326, 52, 22) + '<rect x="4" y="130" width="392" height="76" rx="10" fill="#d6d3d1"/>' + '<ellipse cx="120" cy="172" rx="58" ry="16" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/><ellipse cx="286" cy="186" rx="40" ry="11" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/>' + kid(208, 118, 1.35, '#fb923c') + path('M44 134 V96', 'none', '#92400e', 9) + dot(44, 76, 28, '#4ade80', '#15803d'),
    'Trên sân có hai vũng nước. Bầu trời xanh có Mặt Trời, không có giọt mưa nào.', 'There are two puddles in the yard. The sky is blue with the Sun out, and no raindrops are falling.');
  FIG.flags = fig(220, ln(200, 10, 200, 210, '#cbd5e1', 3) + '<rect x="6" y="186" width="388" height="28" rx="8" fill="#bbf7d0"/>' + tx(28, 50, 'A', 32) + tx(228, 50, 'B', 32) +
      '<g data-san="A" data-goc="62">' + flagpole(70, 30, 188, path('M70 36 Q92 44 100 66 Q112 74 108 92 Q124 104 116 126 L70 92 Z', '#60a5fa', '#1e3a8a', 3)) + '</g>' +
      '<g data-san="B" data-goc="4">' + flagpole(276, 62, 188, path('M276 66 Q302 58 326 68 Q348 76 372 68 L372 96 Q348 104 326 96 Q302 88 276 98 Z', '#fb923c', '#9a3412', 3)) + '</g>',
    'Sân A có lá cờ xanh to rủ xuống gần cột. Sân B có lá cờ cam nhỏ hơn bay thẳng ngang.', 'Yard A has a big blue flag hanging down near its pole. Yard B has a smaller orange flag streaming straight out.');
  FIG.coldsun = fig(210, '<rect x="4" y="4" width="392" height="150" rx="12" fill="#bae6fd"/>' + sun(56, 50, 20) + '<rect x="4" y="150" width="392" height="56" rx="10" fill="#e7e5e4"/>' +
      [[142, '#a78bfa', '#4c1d95'], [232, '#34d399', '#065f46'], [322, '#f472b6', '#831843']].map(function (p) { return kid(p[0], 124, 1.35, p[1], null, null, null, sleeve('M-15 -1 L-23 16', p[1], p[2]) + sleeve('M15 -1 L23 16', p[1], p[2]) + coat(p[1], p[2])); }).join(''),
    'Trời xanh có Mặt Trời. Ba người ngoài đường mặc áo khoác dày, quàng khăn đỏ.', 'A blue sky with the Sun. Three people in the street wear thick coats and red scarves.');
  FIG.inside = fig(220, '<rect x="4" y="4" width="392" height="212" rx="12" fill="#e2e8f0"/>' + cloud(76, 40, 1.1) + cloud(334, 40, 1) + drops([[40, 78], [88, 84], [60, 126], [112, 142], [40, 170], [272, 76], [352, 82], [314, 122], [368, 138], [296, 168], [348, 180]]) + path('M14 104 H70 Q84 104 82 94 M20 152 H92 Q106 152 104 142', 'none', '#64748b', 4) + '<rect x="4" y="196" width="392" height="20" rx="8" fill="#a8a29e"/>' +
      kid(176, 134, 1.3, '#fbbf24', null, 'M13 -2 L26 -10') + path('M211 128 V84', 'none', '#475569', 6) + path('M211 88 Q162 84 146 24 Q166 46 189 32 Q200 50 211 34 Q222 50 233 32 Q256 46 276 24 Q260 84 211 88 Z', '#f87171', '#7f1d1d', 3) + path('M211 88 Q190 70 189 32 M211 88 Q232 70 233 32 M211 88 V34', 'none', '#7f1d1d', 3),
    'Trời mưa, gió thổi mạnh. Chiếc ô của bạn nhỏ bị gió lật ngược lên.', 'It is raining with a strong wind. The child’s umbrella has been blown inside out.');
  FIG.vest = fig(196, g(200, 98, 1.5, path('M-34 -46 H-14 Q0 -22 14 -46 H34 Q30 -20 44 -10 V46 H-44 V-10 Q-30 -20 -34 -46 Z', '#fb923c', '#9a3412', 3) + ln(0, -30, 0, 46, '#9a3412', 3) + path('M-44 4 H44 M-44 26 H44', 'none', '#334155', 6) + box(-9, -2, 18, 12, '#fde047', '#334155', 2) + box(-9, 20, 18, 12, '#fde047', '#334155', 2)),
    'Một chiếc áo phao màu cam, không có tay áo, có hai khoá cài phía trước.', 'An orange life jacket with no sleeves and two buckles at the front.');
  FIG.drink = fig(210, g(150, 124, 2, path('M-20 40 V2 Q-20 -12 0 -12 Q20 -12 20 2 V40 Z', '#86efac', '#166534') + dot(0, -30, 19, SKIN, EDGE) + path('M-19 -34 Q-4 -60 18 -38 Q4 -42 -19 -34 Z', INK, INK, 2) + '<circle cx="8" cy="-31" r="2" fill="' + INK + '"/>' + path('M14 -2 L46 14 L28 -16', 'none', EDGE, 13) + path('M14 -2 L46 14 L28 -16', 'none', SKIN, 9) + path('M18 -34 L34 -30 L30 -12 L18 -16 Z', '#7dd3fc', '#0369a1') + dot(29, -18, 6, SKIN, EDGE)),
    'Bạn nhỏ đưa cốc nước lên miệng. Cánh tay gập lại ở giữa.', 'A child lifts a cup of water to drink. The arm is bent in the middle.');
  FIG.beam = fig(210, '<rect x="4" y="176" width="392" height="30" rx="8" fill="#bbf7d0"/>' + box(60, 154, 280, 14, '#d6a36a', '#78350f', 3) + box(82, 168, 14, 14, '#92400e', '#78350f') + box(304, 168, 14, 14, '#92400e', '#78350f') + kid(200, 88, 1.35, '#60a5fa', 'M-13 -2 L-46 -4', 'M13 -2 L46 -4', 'M-4 26 L-9 47 M4 26 L9 47'),
    'Bi đi trên thanh gỗ hẹp đặt sát đất, hai tay dang rộng sang hai bên.', 'Bi walks along a narrow plank close to the ground, both arms stretched out wide.');
  FIG.crutches = fig(220, ln(8, 206, 392, 206, '#92400e', 5) + door(318, 136, 1.05) + crutch(114, 142, 1.3) + crutch(200, 142, 1.3) + kid(157, 128, 1.45, '#34d399', 'M-13 -2 L-28 6', 'M13 -2 L28 6', 'M-7 26 V50 M7 26 L10 40'),
    'Nam chống hai chiếc nạng, mỗi tay nắm một chiếc. Phía trước là cửa lớp đang đóng.', 'Nam leans on two crutches, one in each hand. The classroom door ahead is closed.');

  var ALL = [
    q('s1-we-observe-tt1', 'explain', 's1-weather', 0, 'Sân có vũng nước. Con nhìn lên, lúc này trời thế nào?', 'There are puddles in the yard. Look up: what is the weather now?', [
      o('Đang có nắng', 'It is sunny', 'Đúng rồi! Có Mặt Trời và không có giọt mưa nào.', 'Right! The Sun is out and no raindrops are falling.', pic(sun(80, 60, 24), 'Mặt Trời.', 'The Sun.')),
      o('Đang có mưa', 'It is rainy', 'Con tìm xem có giọt mưa nào đang rơi không?', 'Can you find any raindrops falling?', pic(cloud(80, 44, 1.1) + drops([[50, 74], [76, 80], [102, 74], [62, 98], [92, 98]]), 'Mây xám và giọt mưa.', 'A grey cloud and raindrops.')) // lỗi: thấy đất ướt thì nói đang mưa
    ], 'Vũng nước còn lại từ trước. Muốn biết trời lúc này, con nhìn lên trời.', 'The puddles were left from before. To know the weather now, look at the sky.', FIG.puddle),
    q('s1-we-observe-tt2', 'explain', 's1-weather', 1, 'Hai sân đều có gió. Sân nào gió mạnh hơn?', 'It is windy in both yards. Where is the wind stronger?', [
      o('Sân B', 'Yard B', 'Đúng rồi! Gió mạnh làm cờ bay thẳng ra.', 'Right! A strong wind makes the flag fly straight out.', letter('B')),
      o('Sân A', 'Yard A', 'Cờ này to hơn. Nhưng nó bay ngang hay rủ xuống?', 'This flag is bigger. But is it flying out or hanging down?', letter('A')) // lỗi: nhìn cờ to thay vì cờ bay
    ], 'Gió càng mạnh, cờ bay càng thẳng. Cờ to hay nhỏ không quan trọng.', 'The stronger the wind, the straighter the flag flies. Its size does not matter.', FIG.flags),
    q('s1-we-prepare-tt1', 'real-world', 's1-weather', 0, 'Con nhìn ra đường trước khi đi học. Con nên mặc áo nào?', 'You look out at the street before school. What should you wear?', [
      o('Áo khoác dày', 'A warm coat', 'Đúng rồi! Mọi người quàng khăn, mặc áo dày nên trời đang lạnh.', 'Right! People are in scarves and thick coats, so it is cold.', pic(shirtPic(80, 54, 1.05, true), 'Áo khoác dày màu xanh.', 'A thick blue coat.')),
      o('Áo phông mát', 'A light top', 'Trời có nắng. Nhưng mọi người ngoài đường mặc gì?', 'The Sun is out. But what are the people outside wearing?', pic(shirtPic(80, 54, 1.05, false), 'Áo phông mỏng màu vàng.', 'A thin yellow T-shirt.')) // lỗi: thấy nắng thì nghĩ là nóng
    ], 'Trời nắng vẫn có thể lạnh. Con xem thêm mọi người mặc gì.', 'A sunny day can still be cold. See what other people are wearing.', FIG.coldsun),
    q('s1-we-prepare-tt2', 'what-if', 's1-weather', 1, 'Mưa kèm gió mạnh, ô bị lật. Con đổi sang dùng gì?', 'Rain and strong wind turn the umbrella inside out. What do you use instead?', [
      o('Áo mưa', 'A raincoat', 'Đúng rồi! Áo mặc sát người nên gió khó thổi lật.', 'Right! It stays close to you, so the wind cannot flip it.', pic(raincoat(80, 60, 1), 'Áo mưa vàng có mũ.', 'A yellow raincoat with a hood.')),
      o('Ô to hơn', 'A bigger umbrella', 'Ô càng to thì gió đẩy vào càng nhiều hay càng ít?', 'Does the wind push more or less on something bigger?', pic(umbrella(80, 58, 1, '#f87171'), 'Chiếc ô đỏ to.', 'A big red umbrella.')) // lỗi: tưởng to hơn là chắc hơn
    ], 'Gió mạnh dễ lật ô. Mặc áo mưa thì hai tay con cũng rảnh.', 'Strong wind can flip an umbrella. A raincoat also leaves your hands free.', FIG.inside),
    q('s1-bp-parts-tt1', 'explain', 's1-body-parts', 1, 'Mặc áo phao này, phần nào của cơ thể được ôm kín?', 'Which part of your body does this life jacket wrap around?', [
      o('Phần mình', 'The trunk', 'Đúng rồi! Áo ôm quanh ngực, bụng và lưng.', 'Right! It goes around your chest, tummy and back.', pic(whole('minh'), 'Hình người, phần giữa thân tô vàng.', 'A body with the middle coloured yellow.')),
      o('Cánh tay', 'Both arms', 'Con tìm xem áo này có tay áo không?', 'Look: does this jacket have sleeves?', pic(whole('tay'), 'Hình người, hai cánh tay tô vàng.', 'A body with both arms coloured yellow.')) // lỗi: nghĩ áo nào cũng che tay
    ], 'Phần mình ở giữa cơ thể, có ngực, bụng và lưng.', 'The trunk is the middle of your body: chest, tummy and back.', FIG.vest),
    q('s1-bp-parts-tt2', 'explain', 's1-body-parts', 0, 'Bi gập tay để uống nước. Chỗ gập đó gọi là gì?', 'Bi bends an arm to drink. What is the bending place called?', [
      o('Khuỷu tay', 'The elbow', 'Đúng rồi! Chỗ này ở giữa cánh tay.', 'Right! It is in the middle of the arm.', pic(limb('khuyu'), 'Cánh tay, vòng đỏ ở chỗ giữa.', 'An arm with a red ring round the middle.')),
      o('Cổ tay', 'The wrist', 'Chỗ này sát bàn tay. Trong tranh, tay gập ở đâu?', 'That is right next to the hand. Where does the arm bend in the picture?', pic(limb('co'), 'Cánh tay, vòng đỏ ở sát bàn tay.', 'An arm with a red ring next to the hand.')) // lỗi: lẫn hai chỗ gập của tay
    ], 'Khuỷu tay gập lại thì cốc nước mới lên tới miệng.', 'When the elbow bends, the cup can reach the mouth.', FIG.drink),
    q('s1-bp-team-tt1', 'explain', 's1-body-parts', 1, 'Bi đi trên thanh gỗ hẹp. Hai tay dang ra để làm gì?', 'Bi walks on a narrow plank. What do the outstretched arms do?', [
      o('Giúp khỏi ngã', 'Help balance', 'Đúng rồi! Chân bước, còn tay giữ cho người thăng bằng.', 'Right! The legs step while the arms keep the body steady.', pic(ln(14, 112, 146, 112, '#92400e', 7) + kid(80, 58, 1.02, '#60a5fa', 'M-13 -2 L-44 -4', 'M13 -2 L44 -4'), 'Bi đứng vững, hai tay dang ngang.', 'Bi stands steady with both arms out.')),
      o('Không giúp gì', 'Do nothing', 'Con thử đứng một chân, để tay xuôi rồi dang tay ra. Lúc nào dễ hơn?', 'Try standing on one leg, arms down, then arms out. Which is easier?', pic(ln(14, 112, 146, 112, '#92400e', 7) + kid(80, 58, 1.02, '#60a5fa'), 'Bi đứng, hai tay để xuôi.', 'Bi stands with both arms down.')) // lỗi: nghĩ đi thì chỉ cần chân
    ], 'Khi đi trên chỗ hẹp, chân và tay cùng phối hợp.', 'On a narrow path, your legs and arms work together.', FIG.beam),
    q('s1-bp-team-tt2', 'real-world', 's1-body-parts', 0, 'Nam chống nạng tới cửa lớp. Con hỏi rồi giúp Nam việc gì?', 'Nam reaches the classroom door on crutches. You ask, then help. How?', [
      o('Mở cửa giúp', 'Open the door', 'Đúng rồi! Hai tay Nam đang giữ nạng nên khó mở cửa.', 'Right! Nam’s hands are holding the crutches, so the door is hard to open.', pic(g(58, 60, 0.75, box(-34, -66, 68, 132, '#334155', '#78350f', 3)) + path('M84 12 L128 26 V116 L84 108 Z', '#d6a36a', '#78350f', 3) + dot(120, 72, 4, '#fde047', '#78350f'), 'Cánh cửa mở ra.', 'An open door.')),
      o('Cầm hộ nạng', 'Take a crutch', 'Nạng đang đỡ người cho Nam. Lấy đi thì Nam đứng bằng gì?', 'The crutches are holding Nam up. What happens if you take one?', pic(crutch(80, 54, 1.15), 'Một chiếc nạng.', 'One crutch.')) // lỗi: muốn giúp nhưng lấy mất chỗ tựa
    ], 'Nạng làm việc thay chân. Con hỏi bạn trước, rồi giúp việc tay bạn đang bận.', 'Crutches do a leg’s job. Ask first, then help with what their hands cannot do.', FIG.crutches)
  ];

  KL.tnxh1BaiMoi4Drills = [
    { id: 'tnxh1-bm-thoi-tiet', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: thời tiết', en: 'Nature and Society 1 · Practise: the weather' }, goal: GOAL,
      levels: [lv('s1-we-observe', 'Nhìn ra thời tiết', 'Spotting the weather'), lv('s1-we-prepare', 'Chọn đồ hợp thời tiết', 'Choosing gear for the weather')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-bo-phan', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: các bộ phận cơ thể', en: 'Nature and Society 1 · Practise: body parts' }, goal: GOAL,
      levels: [lv('s1-bp-parts', 'Tên và việc của bộ phận', 'Body parts and their jobs'), lv('s1-bp-team', 'Cùng phối hợp, mỗi người mỗi khác', 'Working together, everyone different')], questions: ALL.slice(4) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi4Drills };
})(typeof window !== 'undefined' ? window : globalThis);
