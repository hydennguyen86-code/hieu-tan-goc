/* Tự nhiên và Xã hội 1, luyện cho hai bài mới (cây và con vật; đi bộ an toàn): 4 kĩ năng s1-pa-*, s1-rs-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 8 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-plants-animals, lessons/s1-road-safety.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn. Trong tranh đi đường, bé luôn đi cùng người lớn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, sun = V.sun, house = V.house, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn việc nên làm nhé.', en: 'Look closely at the picture, then choose what to do.' };

  function person(x, y, s, shirt) {
    return g(x, y, s, path('M-6 24 V44 M6 24 V44', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="-5" cy="-22" r="2" fill="' + INK + '"/><circle cx="5" cy="-22" r="2" fill="' + INK + '"/>', 'person');
  }
  /** Người lớn và bé, chân cùng ở y; hold: có nắm tay hay không. */
  function pair(x, y, s, hold) {
    var a = person(x, y - 62 * s, 1.4 * s, '#93c5fd') + person(x + 48 * s, y - 40 * s, 0.9 * s, '#fbbf24');
    return a + (hold ? ln(x + 18 * s, y - 56 * s, x + 37 * s, y - 38 * s, SKIN, 8 * s, ' data-part="hands"') : '');
  }
  function car(x, y, s, c) { return g(x, y, s, path('M-52 14 V-6 H-32 L-18 -28 H18 L32 -6 H52 V14 Z', c, INK, 3) + path('M-24 -7 L-14 -22 H14 L24 -7 Z', '#e0f2fe', INK, 2) + dot(-28, 16, 11, '#334155') + dot(28, 16, 11, '#334155'), 'car'); }
  function walker(x, y, s, c) { return g(x, y, s, dot(0, -20, 6, c, c) + path('M0 -10 V8 M0 8 L-9 24 M0 8 L9 24 M0 -6 L-10 4 M0 -6 L10 4', 'none', c, 5)); }
  function lamp(x, y, kind, c) { return '<g data-lamp="' + kind + '">' + box(x - 34, y - 36, 68, 72, '#1e293b', INK, 10) + (kind === 'person' ? walker(x, y, 1, c) : dot(x, y, 22, c, '#fff')) + '</g>'; }
  function bowl(x, y, s, inner) { return g(x, y, s, (inner || '') + path('M-40 0 H40 L30 30 H-30 Z', '#60a5fa', '#1e3a8a', 3)); }
  var BITS = [[-24, -5], [-12, -10], [0, -6], [12, -11], [24, -5], [-6, -17], [7, -18]].map(function (p) { return dot(p[0], p[1], 7, '#b45309', '#78350f'); }).join('');
  function dog(x, y, s) {
    return g(x, y, s, path('M30 26 Q54 10 46 -8', 'none', '#92400e', 8) + '<ellipse cx="8" cy="18" rx="30" ry="24" fill="#d6a36a" stroke="#92400e" stroke-width="3"/>' + path('M-10 36 V48 M22 36 V48', 'none', '#92400e', 9) + dot(-22, -16, 22, '#d6a36a', '#92400e') + path('M-38 -30 Q-52 -18 -44 0 Q-34 -8 -34 -24 Z M-8 -32 Q8 -22 2 -2 Q-8 -8 -10 -24 Z', '#92400e', '#78350f', 2) + '<circle cx="-29" cy="-18" r="3" fill="' + INK + '"/><circle cx="-15" cy="-18" r="3" fill="' + INK + '"/>' + dot(-22, -8, 4, INK), 'dog');
  }
  function cat(x, y, s) {
    return g(x, y, s, path('M34 24 Q62 14 52 -14', 'none', '#64748b', 8) + '<ellipse cx="12" cy="16" rx="30" ry="22" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' + path('M-38 -14 L-34 -38 L-20 -26 Z M4 -14 L0 -38 L-14 -26 Z', '#cbd5e1', '#475569', 3) + dot(-17, -10, 21, '#cbd5e1', '#475569') + '<circle cx="-24" cy="-12" r="3" fill="' + INK + '"/><circle cx="-10" cy="-12" r="3" fill="' + INK + '"/>' + path('M-20 -3 H-14 L-17 1 Z', '#f472b6', '#9d174d', 1.5) + path('M-36 -4 H-46 M-36 1 H-45 M2 -4 H12 M2 1 H11', 'none', '#475569', 2), 'cat');
  }
  function carrot(x, y, s) { return g(x, y, s, path('M-18 0 Q0 -10 18 0 Q12 44 0 70 Q-12 44 -18 0 Z', '#fb923c', '#9a3412', 3) + path('M-10 18 H2 M-2 34 H8', 'none', '#9a3412', 2.5)); }
  function leaves(x, y, s) { return g(x, y, s, path('M0 0 V-46 M0 0 Q-10 -26 -30 -38 M0 0 Q10 -26 30 -38', 'none', '#15803d', 6) + ['0,-50', '-32,-40', '32,-40'].map(function (p) { return '<ellipse cx="' + p.split(',')[0] + '" cy="' + p.split(',')[1] + '" rx="12" ry="16" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>'; }).join('')); }
  function helmet(x, y, s) { return g(x, y, s, path('M-34 10 Q-36 -30 0 -32 Q36 -30 34 10 Z', '#38bdf8', '#075985', 3) + path('M-40 10 H42', 'none', '#075985', 7) + path('M-24 14 Q-16 40 0 42 Q16 40 24 14', 'none', INK, 4) + box(-7, 36, 14, 11, '#facc15', INK, 3)); }
  function drop(x, y, s) { return g(x, y, s, path('M0 -28 Q26 6 0 26 Q-26 6 0 -28 Z', '#60a5fa', '#1d4ed8', 3)); }

  var ZEBRA = [0, 1, 2, 3].map(function (i) { return box(110, 149 + i * 15, 104, 8, '#fff', '#fff', 1, ' data-part="zebra"'); }).join('');
  var FIG = {};
  FIG.carrot = fig(210, '<rect x="4" y="4" width="392" height="90" rx="12" fill="#e0f2fe"/><rect data-part="soil" x="4" y="92" width="392" height="114" rx="12" fill="#a16207"/>' + [110, 290].map(function (x) { return carrot(x, 98, 1.3) + leaves(x, 94, 1.1); }).join(''), 'Hai cây cà rốt: lá xanh ở trên, củ màu cam nằm trong đất.', 'Two carrot plants: green leaves on top, orange carrots down in the soil.');
  FIG.droop = fig(210, box(20, 14, 150, 140, '#bae6fd', '#0369a1', 6) + sun(95, 74, 24) + ln(4, 196, 396, 196, '#92400e', 6) + path('M236 136 H336 L324 194 H248 Z', '#fb923c', '#9a3412', 3) + '<ellipse cx="286" cy="136" rx="50" ry="10" fill="#d6b88a" stroke="#92400e" stroke-width="2.5"/>' + path('M262 134 L272 140 L282 133 M296 141 L306 134 L318 139', 'none', '#78350f', 3) + path('M286 134 Q284 84 292 62 M288 100 Q258 78 246 108 M290 82 Q322 64 332 98', 'none', '#65a30d', 5) + '<ellipse cx="243" cy="114" rx="9" ry="17" fill="#bef264" stroke="#4d7c0f" stroke-width="2.5"/><ellipse cx="334" cy="106" rx="9" ry="17" fill="#bef264" stroke="#4d7c0f" stroke-width="2.5"/><ellipse cx="302" cy="72" rx="9" ry="17" fill="#bef264" stroke="#4d7c0f" stroke-width="2.5" transform="rotate(-24 302 72)"/>', 'Chậu cây đặt cạnh cửa sổ nhiều nắng. Lá rũ xuống, đất trong chậu khô nứt.', 'A potted plant next to a sunny window. Its leaves hang down and the soil is dry and cracked.');
  FIG.dog = fig(190, dog(96, 100, 1.3) + '<g data-bowl="empty">' + bowl(214, 122, 0.9) + '</g><g data-bowl="food">' + bowl(322, 122, 0.9, BITS) + '</g>' + sw(214, 176, 'Nước', 'Water', 26) + sw(322, 176, 'Thức ăn', 'Food', 26), 'Chó nhà ngồi cạnh hai cái bát. Bát nước trống không, bát thức ăn còn đầy.', 'A pet dog sits by two bowls. The water bowl is empty and the food bowl is full.');
  FIG.cat = fig(190, cat(150, 100, 1.5) + bowl(76, 134, 0.8, BITS) + person(316, 98, 1.5, '#fbbf24'), 'Mèo nhà đang cúi bên bát thức ăn. Một bạn nhỏ đứng cách đó một quãng.', 'A pet cat is at its food bowl. A child stands a little way off.');
  FIG.near = fig(200, '<rect x="4" y="140" width="392" height="56" rx="12" fill="#64748b"/>' + path('M96 168 H300', 'none', '#fff', 4, ' stroke-dasharray="16 12"') + house(62, 136, 1, false) + box(276, 58, 104, 80, '#fef3c7', '#92400e', 4) + path('M268 58 H388 L376 34 H280 Z', '#fca5a5', '#991b1b', 3) + sw(328, 104, 'Tiệm', 'Shop', 28) + helmet(186, 78, 1.1), 'Nhà ở bên trái, tiệm ở bên phải, đường nối rất ngắn. Ở giữa có một chiếc mũ bảo hiểm.', 'A house on the left, a shop on the right and a very short road between. A helmet is in the middle.');
  FIG.puddle = fig(220, '<rect data-part="pavement" x="4" y="104" width="392" height="58" fill="#cbd5e1"/><rect data-part="road" x="4" y="162" width="392" height="54" rx="8" fill="#475569"/>' + ln(4, 162, 396, 162, '#f8fafc', 5) + '<ellipse cx="236" cy="142" rx="50" ry="14" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5"/>' + pair(70, 144, 1, true) + car(330, 186, 0.9, '#f87171'), 'Người lớn nắm tay bé trên vỉa hè. Phía trước có vũng nước, bên cạnh vẫn còn chỗ khô. Dưới lòng đường có ô tô.', 'An adult holds a child’s hand on the pavement. Ahead is a puddle with dry space beside it. A car is on the road.');
  FIG.lamps = fig(170, lamp(120, 84, 'round', '#22c55e') + lamp(280, 84, 'person', '#ef4444'), 'Hai cái đèn. Bên trái là đèn tròn đang xanh. Bên phải là đèn có hình người đang đỏ.', 'Two lights. The left one is a round light on green. The right one shows a person on red.');
  FIG.cross = fig(220, '<rect x="4" y="142" width="392" height="66" fill="#475569"/>' + ZEBRA + car(326, 172, 0.95, '#f87171') + lamp(352, 60, 'person', '#22c55e') + pair(140, 140, 1, true) + ln(4, 142, 396, 142, '#cbd5e1', 6), 'Người lớn nắm tay bé trước vạch kẻ. Đèn hình người xanh. Ô tô đã dừng trước vạch.', 'An adult holds a child’s hand by the crossing. The person light is green. A car has stopped before the lines.');

  var HOLD = pic(pair(58, 108, 0.86, true), 'Bé nắm tay người lớn.', 'A child holding an adult’s hand.'), RUN = pic(person(36, 56, 1.1, '#93c5fd') + person(122, 72, 0.8, '#fbbf24') + path('M70 58 H96 M74 74 H96', 'none', '#94a3b8', 5), 'Bé chạy trước, ở xa người lớn.', 'A child running ahead, away from the adult.');
  var ALL = [
    q('s1-pa-parts-tt1', 'explain', 's1-plants-animals', 0, 'Củ cà rốt là phần nào của cây?', 'Which part of the plant is the carrot?', [
      o('Rễ cây', 'The root', 'Đúng rồi! Củ cà rốt là rễ cây phình to.', 'Right! A carrot is a thick root.', pic(path('M80 20 V60 M80 60 Q62 74 48 104 M80 60 V108 M80 60 Q98 74 112 104 M66 78 Q56 80 40 84 M94 78 Q104 80 120 84', 'none', '#a16207', 6) + ln(20, 42, 140, 42, '#78350f', 4), 'Chùm rễ dưới mặt đất.', 'Roots under the ground.')),
      o('Quả cây', 'The fruit', 'Củ cà rốt nằm trên cành hay nằm trong đất? Con nhìn lại tranh nhé.', 'Is the carrot on a branch or down in the soil? Look at the picture again.', pic(path('M20 26 Q80 14 140 26 M80 20 V44', 'none', '#92400e', 7) + dot(80, 72, 28, '#f87171', '#991b1b'), 'Quả trên cành.', 'A fruit on a branch.')) // lỗi: thứ gì ăn được cũng gọi là quả
    ], 'Phần nằm trong đất và hút nước là rễ. Củ cà rốt nằm trong đất.', 'The part in the soil that takes in water is the root. Carrots grow in the soil.', FIG.carrot),
    q('s1-pa-parts-tt2', 'real-world', 's1-plants-animals', 1, 'Cây để chỗ sáng mà lá rũ xuống. Cây đang thiếu gì?', 'The plant is in a bright place but its leaves droop. What does it need?', [
      o('Thiếu nước', 'Some water', 'Đúng rồi! Đất khô nứt là cây đang khát.', 'Right! Dry, cracked soil means the plant is thirsty.', pic(drop(80, 62, 1.5), 'Giọt nước.', 'A drop of water.')),
      o('Thiếu nắng', 'More light', 'Con nhìn cửa sổ, rồi nhìn đất trong chậu. Chỗ nào có vấn đề?', 'Look at the window, then at the soil in the pot. Where is the problem?', pic(sun(80, 60, 22), 'Mặt Trời.', 'The Sun.')) // lỗi: chỉ nhớ một thứ cây cần
    ], 'Cây cần cả ánh sáng và nước. Ở đây đã có nắng, còn đất thì khô.', 'Plants need both light and water. Here there is sunlight, but the soil is dry.', FIG.droop),
    q('s1-pa-care-tt1', 'explain', 's1-plants-animals', 0, 'Con nhìn hai cái bát. Con nên cho chó thêm gì?', 'Look at the two bowls. What should you give the dog?', [
      o('Nước sạch', 'Fresh water', 'Đúng rồi! Bát nước đã cạn, chó dễ bị khát.', 'Right! The water bowl is empty, so the dog may be thirsty.', pic(bowl(80, 66, 1.2, '<ellipse cx="0" cy="0" rx="38" ry="9" fill="#bae6fd" stroke="#1e3a8a" stroke-width="2.5"/>') + drop(80, 30, 0.7), 'Bát nước.', 'A bowl of water.')),
      o('Thức ăn', 'More to eat', 'Con xem từng bát. Bát nào còn đầy, bát nào đã hết?', 'Check each bowl. Which one is full and which one is not?', pic(bowl(80, 66, 1.2, BITS), 'Bát thức ăn.', 'A bowl of food.')) // lỗi: chăm vật nuôi chỉ nghĩ tới cho ăn
    ], 'Vật nuôi cần cả thức ăn và nước uống sạch mỗi ngày.', 'Pets need both food and clean water every day.', FIG.dog),
    q('s1-pa-care-tt2', 'real-world', 's1-plants-animals', 1, 'Mèo nhà đang ăn. Con muốn bế mèo thì làm thế nào?', 'Your cat is eating. You want to hold it. What should you do?', [
      o('Chờ mèo ăn xong', 'Let it finish', 'Đúng rồi! Mèo ăn yên, rồi con bế nhẹ tay.', 'Right! Let it eat in peace, then hold it gently.', pic(cat(90, 58, 1.1) + bowl(38, 84, 0.6, BITS), 'Mèo ăn bên bát.', 'A cat at its bowl.')),
      o('Bế mèo lên ngay', 'Pick it up now', 'Đang ăn mà bị nhấc lên thì mèo thấy thế nào nhỉ?', 'How would the cat feel if it was lifted up while eating?', pic(cat(82, 50, 1.1) + path('M30 90 Q80 112 134 90', 'none', SKIN, 14), 'Hai tay nhấc con mèo.', 'Two arms lifting a cat.')) // lỗi: thích là bế, không để ý con vật
    ], 'Con vật bị làm phiền lúc ăn có thể cào hoặc cắn. Con chờ một chút nhé.', 'An animal bothered at its food may scratch or bite. Wait a little.', FIG.cat),
    q('s1-rs-walk-tt1', 'real-world', 's1-road-safety', 1, 'Người lớn chở con bằng xe máy tới tiệm gần nhà. Cần đội mũ không?', 'An adult takes you by motorbike to a shop nearby. Do you need a helmet?', [
      o('Có, vẫn đội', 'Yes, always', 'Đúng rồi! Đi gần hay xa đều đội mũ, cài quai.', 'Right! Near or far, wear it and do up the strap.', pic(dot(80, 78, 24, SKIN, EDGE) + helmet(80, 50, 0.85), 'Bạn nhỏ đội mũ bảo hiểm.', 'A child wearing a helmet.')),
      o('Không, gần mà', 'No, it is near', 'Đường ngắn thì có xe khác chạy qua không? Đầu con cần gì che?', 'Do other cars use a short road too? What keeps your head safe?', pic(dot(80, 66, 28, SKIN, EDGE) + path('M52 60 Q80 16 108 60 Q88 46 52 60 Z', INK, INK, 2) + '<circle cx="71" cy="70" r="3" fill="' + INK + '"/><circle cx="89" cy="70" r="3" fill="' + INK + '"/>', 'Bạn nhỏ không đội mũ.', 'A child without a helmet.')) // lỗi: tưởng đi gần thì không sao
    ], 'Đường ngắn vẫn có thể ngã. Mũ cài quai giúp che đầu con.', 'You can fall on a short trip too. A strapped helmet protects your head.', FIG.near),
    q('s1-rs-walk-tt2', 'what-if', 's1-road-safety', 0, 'Vỉa hè có vũng nước. Con và người lớn đi thế nào?', 'There is a puddle on the pavement. Which way do you and the adult go?', [
      o('Vòng trên vỉa hè', 'Keep to the pavement', 'Đúng rồi! Đi chậm qua chỗ khô, vẫn ở trên vỉa hè.', 'Right! Go slowly round the dry side and stay off the road.', pic(box(8, 40, 144, 40, '#cbd5e1', '#64748b', 4) + box(8, 82, 144, 30, '#475569', INK, 4) + '<ellipse cx="80" cy="68" rx="22" ry="8" fill="#60a5fa"/>' + path('M22 62 Q80 30 134 60 M122 52 L136 62 L122 70', 'none', '#7c3aed', 5), 'Mũi tên đi vòng vũng nước, vẫn trên vỉa hè.', 'An arrow goes round the puddle and stays on the pavement.')),
      o('Xuống lòng đường', 'Down on the road', 'Con nhìn lòng đường trong tranh. Có gì đang ở đó?', 'Look at the road in the picture. What is there?', pic(box(8, 40, 144, 40, '#cbd5e1', '#64748b', 4) + box(8, 82, 144, 30, '#475569', INK, 4) + '<ellipse cx="80" cy="68" rx="22" ry="8" fill="#60a5fa"/>' + path('M22 62 Q80 124 134 62 M120 64 L135 61 L138 76', 'none', '#c4b5fd', 5), 'Mũi tên đi xuống lòng đường.', 'An arrow goes down onto the road.')) // lỗi: chỉ lo ướt giày, quên xe
    ], 'Lòng đường có xe chạy. Đi vòng chỗ khô trên vỉa hè an toàn hơn.', 'Cars use the road. It is safer to go round on the pavement.', FIG.puddle),
    q('s1-rs-cross-tt1', 'explain', 's1-road-safety', 1, 'Đèn nào dành cho người đi bộ?', 'Which light is for people walking?', [
      o('Đèn hình người', 'Person light', 'Đúng rồi! Đèn này đang đỏ nên mình đứng chờ.', 'Right! It is red now, so we wait.', pic(box(46, 18, 68, 84, '#1e293b', INK, 10) + walker(80, 60, 1.1, '#e2e8f0'), 'Đèn có hình người.', 'A light with a person on it.')),
      o('Đèn hình tròn', 'Circle light', 'Đèn này báo cho xe chạy. Còn mình đang đi bằng gì?', 'That light is for cars. How are we travelling?', pic(box(46, 18, 68, 84, '#1e293b', INK, 10) + dot(80, 60, 24, '#e2e8f0', '#fff'), 'Đèn tròn.', 'A round light.')) // lỗi: thấy đèn nào xanh thì theo đèn đó
    ], 'Đi bộ thì nhìn đèn có hình người. Đèn xanh vẫn phải nhìn xe.', 'When walking, use the light with a person. On green, still check for cars.', FIG.lamps),
    q('s1-rs-cross-tt2', 'real-world', 's1-road-safety', 0, 'Đèn xanh, xe đã dừng. Tú nói: “Buông tay người lớn rồi chạy!” Đúng không?', 'The light is green and the car has stopped. Tu says, “Let go and run!” Is that right?', [
      o('Sai, vẫn nắm tay', 'No, hold hands', 'Đúng rồi! Mình đi bộ, nắm tay tới tận bên kia.', 'Right! We walk and keep together all the way across.', HOLD),
      o('Đúng, chạy nhanh', 'Yes, run ahead', 'Đang chạy mà có xe khác tới thì ai giữ con lại?', 'If another car came while you ran, who could stop you?', RUN) // lỗi: tưởng qua nhanh thì an toàn hơn
    ], 'Chạy dễ vấp ngã và khó nhìn xe. Con đi bộ cùng người lớn nhé.', 'Running makes it easy to trip and hard to see cars. Walk with an adult.', FIG.cross)
  ];

  KL.tnxh1BaiMoi1Drills = [
    { id: 'tnxh1-bm-cay-con-vat', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: cây và con vật', en: 'Nature and Society 1 · Practise: plants and animals' }, goal: GOAL,
      levels: [lv('s1-pa-parts', 'Bộ phận và điều cây cần', 'Parts and what plants need'), lv('s1-pa-care', 'Chăm cây, chăm vật nuôi', 'Caring for plants and pets')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-di-bo-an-toan', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: đi bộ an toàn', en: 'Nature and Society 1 · Practise: walking safely' }, goal: GOAL,
      levels: [lv('s1-rs-walk', 'Đi đúng chỗ, đội mũ', 'Where to walk, helmets'), lv('s1-rs-cross', 'Qua đường', 'Crossing the road')], questions: ALL.slice(4) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi1Drills };
})(typeof window !== 'undefined' ? window : globalThis);
