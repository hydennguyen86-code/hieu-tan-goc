/* Widget for b8-night-light: (1) where an animal goes when there is a lamp; (2) does a number go up, down or stay when a place is lit.
 * Every guess comes before its result; only the first guess of a case counts. Game 2 results come from studies listed in lesson.js; the animals drawn only illustrate them. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* v: 1 towards the lamp, -1 away from the lamp, 0 carries on as usual */
  var WHERE = [
    { id: 'd1', art: 'hatch', opts: [-1, 1, 0], answer: 1, ask: q('Đêm, rùa con vừa chui khỏi cát. Trước mặt là biển tối. Sau bãi, một khu nghỉ bật đèn sáng rực. Phần lớn rùa con đi đâu?', 'At night, a hatchling has just left the sand. The dark sea lies ahead. Behind the beach, a resort is brightly lit. Where do most hatchlings go?'), why: q('Rùa con bò về phía chân trời sáng nhất. Ở đây phía ấy là khu nghỉ.', 'Hatchlings crawl to the brightest horizon. Here that is the resort.') },
    { id: 'd2', art: 'mother', opts: [0, -1, 1], answer: 1, ask: q('Rùa mẹ bơi tới sát bãi, định lên đẻ. Trên bãi có đèn sáng và tiếng động. Rùa mẹ dễ làm gì nhất?', 'A mother turtle swims up to the beach to lay eggs. There are bright lights and noise on the sand. What is she most likely to do?'), why: q('Rùa mẹ dễ bị động. Thấy bãi sáng, nhiều con quay ra biển, không đẻ nữa.', 'Mother turtles are easily disturbed. Many turn back to sea from a lit beach without laying.') },
    { id: 'd3', art: 'dune', opts: [0, 1, -1], answer: 0, ask: q('Vẫn khu nghỉ ấy, nhưng giữa nó và bãi có cồn cát cao với hàng cây dày. Đứng ở bãi không thấy chút ánh đèn nào. Rùa con đi thế nào?', 'The same resort, but a high dune with thick trees stands between it and the beach. From the sand no lamp can be seen. How does the hatchling go?'), why: q('Rùa con không thấy đèn thì phía biển vẫn sáng nhất, nên nó ra biển như thường.', 'With no lamp in sight, the sea is still the brightest side, so it goes to the sea as usual.') },
    { id: 'd4', art: 'moth', opts: [1, -1, 0], answer: 0, ask: q('Một con bướm đêm đang bay ngang qua, rất gần một ngọn đèn trần. Rồi nó bay thế nào?', 'A moth is flying past, very close to a bare lamp. How does it fly next?'), why: q('Nó nghiêng lưng về phía đèn nên cứ bay vòng sát ngọn đèn.', 'It tilts its back towards the lamp, so it keeps circling close to it.') },
    { id: 'd5', art: 'noon', opts: [1, -1, 0], answer: 2, ask: q('Giữa trưa nắng, ngọn đèn sân quên tắt. Một con bướm đêm đang đậu ngủ trên thân cây gần đó. Nó làm gì?', 'It is a sunny noon and the yard lamp was left on. A moth is asleep on a tree trunk nearby. What does it do?'), why: q('Giữa nắng trưa, ngọn đèn chẳng làm chỗ ấy sáng thêm bao nhiêu. Bướm vẫn ngủ.', 'In full sun the lamp hardly makes the place any brighter. The moth sleeps on.') },
    { id: 'd6', art: 'bat', opts: [0, 1, -1], answer: 2, ask: q('Dơi lá mũi nhỏ tối nào cũng bay dọc hàng cây tối để đi kiếm ăn. Nay có đèn đường rọi thẳng vào hàng cây. Phần lớn dơi làm gì?', 'Lesser horseshoe bats fly along a dark row of trees every evening to feed. Now street lamps shine right on the trees. What do most of them do?'), why: q('Loài dơi này né chỗ sáng. Trong thí nghiệm ở Anh, rất ít con còn bay qua đó.', 'This bat avoids lit places. In a British experiment, very few still flew through.') }
  ];
  /* v: 1 more with light, 0 no clear change, -1 fewer. tag: the measured change, where the study gives one */
  var COUNT = [
    { id: 'e1', item: 'moth', set: 'meadow', opts: [1, 0, -1], answer: 2, tag: '−62%', names: [q('đồng cỏ tối', 'dark meadow'), q('có đèn', 'with lamps')], ask: q('Ban đêm, người ta đặt đèn trên vài đồng cỏ ở Thuỵ Sĩ, rồi đếm số lần côn trùng ghé hoa. So với đồng cỏ tối, số lần ghé hoa thế nào?', 'At night, researchers put lamps over some meadows in Switzerland and counted insect visits to flowers. Compared with dark meadows, how did the visits change?'), why: q('Số lần ghé hoa trong đêm ít đi 62%.', 'Visits during the night fell by 62%.') },
    { id: 'e2', item: 'crab', set: 'sand', opts: [1, 0, -1], answer: 0, tag: null, names: [q('bãi tối', 'dark beach'), q('bãi có đèn', 'lit beach')], ask: q('Còng gió hay ăn trứng rùa và rùa con. Trên một bãi rùa đẻ ở Cabo Verde, người ta bật đèn. Số còng gió ở chỗ có đèn có thể thế nào?', 'Ghost crabs eat turtle eggs and hatchlings. On a nesting beach in Cabo Verde, researchers switched on lamps. What may happen to the number of crabs in the lit part?'), why: q('Còng gió có thể kéo tới đông hơn, nên trứng rùa và rùa con dễ gặp nguy hơn.', 'More crabs may come, so eggs and hatchlings are in more danger.') },
    { id: 'e3', item: 'moth', set: 'window', opts: [0, -1, 1], answer: 0, tag: null, names: [q('phòng tắt đèn', 'room lamp off'), q('sáng, kín rèm', 'lit, curtain shut')], ask: q('Hai cửa sổ cạnh nhau. Một phòng tắt đèn. Phòng kia bật đèn nhưng kéo rèm dày, bên ngoài không thấy sáng. Số bướm đêm quanh cửa sổ phòng bật đèn so với phòng kia thế nào?', 'Two windows side by side. One room is dark. The other is lit, but a thick curtain is shut and no light gets out. How do the moths around the lit room\'s window compare with the other?'), why: q('Ánh sáng không lọt ra ngoài thì bướm đêm không bị mắc lại.', 'If no light gets out, no moths are caught.') },
    { id: 'e4', item: 'worm', set: 'hedge', opts: [1, -1, 0], answer: 1, tag: '−47%', names: [q('bờ giậu tối', 'dark hedge'), q('có đèn đường', 'street lamps')], ask: q('Ở Anh, người ta đếm sâu của bướm đêm trên các bờ giậu dưới đèn đường lâu năm, rồi so với bờ giậu tối. Dưới đèn thì số sâu thế nào?', 'In England, researchers counted moth caterpillars in hedges under old street lamps and compared them with dark hedges. How many were there under the lamps?'), why: q('Dưới đèn đường, số sâu ít hơn 47%. Ít sâu thì lứa bướm đêm sau cũng dễ ít đi.', 'Under street lamps there were 47% fewer. Fewer caterpillars can mean fewer moths next time.') },
    { id: 'e5', item: 'bird', set: 'tower', opts: [0, 1, -1], answer: 1, tag: null, names: [q('ít đèn', 'few lights'), q('nhiều đèn', 'many lights')], ask: q('Người ta đếm chim va vào một toà nhà lớn ở Chicago suốt hai mươi năm. Những đêm chim di cư đông mà nhiều cửa sổ sáng đèn thì số chim va vào nhà thế nào?', 'For twenty years, people counted birds hitting a large building in Chicago. On busy migration nights with many lit windows, how did the number of birds change?'), why: q('Càng nhiều cửa sổ sáng, càng nhiều chim va vào. Tắt bớt đèn thì số chim va giảm hẳn.', 'The more lit windows, the more birds hit the building. With fewer lights, far fewer birds do.') },
    { id: 'e6', item: 'turtle', set: 'sand', red: true, opts: [-1, 1, 0], answer: 2, tag: null, names: [q('bãi tối', 'dark beach'), q('đèn đỏ', 'red lamps')], ask: q('Cũng ở Cabo Verde, người ta thử đèn đỏ trên bãi, rồi xem rùa mẹ có tìm được đường về biển không. So với bãi tối, số rùa mẹ bò lạc thế nào?', 'Also in Cabo Verde, researchers tried red lamps and watched whether mother turtles found the way back to the sea. Compared with a dark beach, how many went astray?'), why: q('Nghiên cứu này không thấy đèn đỏ ảnh hưởng rõ. Dù vậy, để bãi rùa đẻ được tối vẫn là tốt nhất.', 'This study found no clear effect of red lamps. Even so, a dark nesting beach is still best.') }
  ];
  var GAMES = [
    { id: 'where', task: 'b8nl-t1', name: q('Con vật đi đâu', 'Where does it go'), rule: q('Con xem đèn ở đâu, con vật nhìn thấy gì, rồi đoán nó sẽ đi hướng nào.', 'Look where the lamp is and what the animal can see, then guess which way it goes.'), names: { '1': q('Lệch về phía đèn', 'Drawn to the lamp'), '0': q('Vẫn như thường', 'Same as usual'), '-1': q('Né ra xa đèn', 'Away from the lamp') }, cases: WHERE },
    { id: 'count', task: 'b8nl-t2', name: q('Nhiều lên hay ít đi', 'More or fewer'), rule: q('Bên trái là chỗ tối hoặc ít đèn, bên phải là chỗ có đèn. Con đoán con số ở bên phải so với bên trái.', 'On the left is a dark or dimly lit place, on the right a lit one. Guess the number on the right compared with the left.'), names: { '1': q('Nhiều hơn', 'More'), '0': q('Gần như bằng nhau', 'About the same'), '-1': q('Ít hơn', 'Fewer') }, cases: COUNT }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8', NIGHT = '#1e293b', SEA = '#1e4976', SAND = '#b9a271', GLOW = '#fde047';
  function path(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, more) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (more || '') + '/>'; }
  function box(x, y, w, h, fill, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"/>'; }
  function at(x, y, k, inner, flip) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip === -1 ? -k : k) + ' ' + k + ')">' + inner + '</g>'; }
  function stars(list) { return list.map(function (p) { return dot(p[0], p[1], 1.8, '#f8fafc'); }).join(''); }
  function moon(x, y, r) { return dot(x, y, r, '#fef9c3'); }
  function turtle(x, y, k, flip) {   // seen from above, head to the right
    return at(x, y, k, path('M10,-12 Q22,-30 30,-26 Q24,-14 14,-8 Z M10,12 Q22,30 30,26 Q24,14 14,8 Z M-14,-10 L-28,-18 L-20,-4 Z M-14,10 L-28,18 L-20,4 Z', '#052e16', 1.5, '#4ade80') + dot(27, 0, 7, '#4ade80', ' stroke="#052e16" stroke-width="1.5"') +
      '<ellipse cx="0" cy="0" rx="21" ry="16" fill="#15803d" stroke="#052e16" stroke-width="2"/>' + path('M-8,-9 L6,-9 L12,0 L6,9 L-8,9 L-13,0 Z', '#86efac', 1.5), flip);
  }
  function moth(x, y, k) { return at(x, y, k, path('M0,0 Q-20,-20 -24,-4 Q-20,8 0,4 Z M0,0 Q20,-20 24,-4 Q20,8 0,4 Z M0,4 Q-14,8 -11,17 Q-4,16 0,6 Z M0,4 Q14,8 11,17 Q4,16 0,6 Z', '#78350f', 1.5, '#fcd9a0') + path('M0,-6 V14', '#78350f', 4)); }
  function bird(x, y, k, flip) { return at(x, y, k, path('M-20,3 L-32,-2 L-31,8 Z', LINE, 1.5, '#e2e8f0') + '<ellipse cx="0" cy="3" rx="21" ry="8" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="1.5"/>' + path('M-6,0 Q-18,-24 -4,-28 Q2,-14 8,0 Z', LINE, 1.5, '#cbd5e1') + path('M20,1 L29,4 L20,6 Z', LINE, 1.5, '#fb923c') + dot(14, 1, 1.8, INK), flip); }
  function bat(x, y, k) { return at(x, y, k, path('M0,-4 Q-14,-20 -38,-12 Q-32,-4 -30,6 Q-22,0 -16,8 Q-8,2 0,12 Q8,2 16,8 Q22,0 30,6 Q32,-4 38,-12 Q14,-20 0,-4 Z', '#1e1b4b', 1.5, '#a5b4fc') + '<ellipse cx="0" cy="1" rx="6" ry="11" fill="#6366f1"/>' + path('M-5,-8 L-6,-17 L0,-10 L6,-17 L5,-8 Z', '#1e1b4b', 1.5, '#6366f1')); }
  function hotel(x, y, w, h, cols, rows) {   // every window lit
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#64748b" stroke="#0f172a" stroke-width="2"/>', cw = w / cols, rh = h / rows;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) s += box(+(x + cw * c + cw * 0.22).toFixed(1), +(y + rh * r + rh * 0.22).toFixed(1), +(cw * 0.56).toFixed(1), +(rh * 0.56).toFixed(1), GLOW);
    return s;
  }
  function tree(x, y, k) { return at(x, y, k, box(-5, -34, 10, 34, '#78350f') + dot(-14, -46, 19, '#166534') + dot(14, -46, 19, '#166534') + dot(0, -62, 21, '#15803d')); }
  function crab(x, y, k) { return at(x, y, k, path('M-12,4 L-24,12 M-10,8 L-18,18 M12,4 L24,12 M10,8 L18,18 M-12,-4 L-24,-12 M12,-4 L24,-12', '#9a3412', 3) + '<ellipse cx="0" cy="0" rx="15" ry="10" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>' + dot(-5, -10, 3, INK) + dot(5, -10, 3, INK)); }
  function worm(x, y, k) { return at(x, y, k, dot(-18, 2, 8, '#a3e635', ' stroke="#3f6212" stroke-width="1.5"') + dot(-7, -3, 8, '#a3e635', ' stroke="#3f6212" stroke-width="1.5"') + dot(5, -3, 8, '#a3e635', ' stroke="#3f6212" stroke-width="1.5"') + dot(16, 2, 9, '#facc15', ' stroke="#3f6212" stroke-width="1.5"') + dot(19, 0, 2, INK)); }
  function lamp(x, y, h, color) { var c = color || GLOW, top = y - h; return dot(x, top, 46, c, ' fill-opacity="0.28"') + dot(x, top, 27, c, ' fill-opacity="0.4"') + path('M' + x + ',' + y + ' V' + (top + 10), '#94a3b8', 5) + dot(x, top, 10, c, ' stroke="#475569" stroke-width="2"'); }

  /** Sign under the picture: a lamp with an arrow to it, an arrow away from it, or two level lines. It comes only with the result. */
  function sign(v) {
    return '<rect x="130" y="200" width="140" height="42" rx="10" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>' + dot(156, 221, 10, GLOW, ' stroke="#475569" stroke-width="2"') +
      '<path class="move" data-v="' + v + '" d="' + (v > 0 ? 'M250,221 H184 M196,210 L184,221 L196,232' : v < 0 ? 'M182,221 H248 M236,210 L248,221 L236,232' : 'M184,214 H248 M184,228 H248') + '" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function shore(dune) {   // land on the left, sea on the right
    return box(10, 10, 380, 72, NIGHT) + box(10, 82, 220, 104, SAND) + box(230, 82, 160, 104, SEA) + stars([[180, 30], [236, 46], [300, 26], [360, 54]]) + path('M230,86 q8,12 0,24 q-8,12 0,24 q8,12 0,24 q-6,12 0,24', '#bae6fd', 3) +
      hotel(dune ? 18 : 36, 26, 62, 78, 4, 5) + (dune ? path('M10,150 Q60,14 128,150 Z', '#7c6a45', 2, '#a8925f') + tree(56, 88, 0.8) + tree(88, 104, 0.8) + tree(28, 112, 0.8) + tree(110, 134, 0.7) : dot(67, 67, 56, GLOW, ' fill-opacity="0.2"'));
  }
  var SCENE = {
    hatch: function (open) { return shore(false) + turtle(open ? 112 : 176, 138, 0.8, open ? -1 : 1); },
    mother: function (open) { return shore(false) + turtle(open ? 338 : 268, 134, 1.25, open ? 1 : -1); },
    dune: function (open) { return shore(true) + turtle(open ? 262 : 176, 138, 0.8, 1); },
    moth: function (open) { return box(10, 10, 380, 176, NIGHT) + stars([[40, 40], [330, 34], [364, 90], [290, 60]]) + lamp(160, 186, 96) + (open ? '<ellipse cx="160" cy="90" rx="66" ry="42" fill="none" stroke="#fca5a5" stroke-width="3" stroke-dasharray="7 6"/>' + moth(222, 78, 0.9) : moth(236, 66, 0.9)); },
    noon: function () { return box(10, 10, 380, 176, '#bae6fd') + dot(336, 52, 26, '#facc15') + box(10, 168, 380, 18, '#86efac') + lamp(110, 172, 96) + box(222, 70, 30, 100, '#78350f') + dot(208, 56, 32, '#166534') + dot(264, 56, 32, '#166534') + dot(236, 38, 28, '#15803d') + moth(237, 128, 0.8); },
    bat: function (open) { return box(10, 10, 380, 176, NIGHT) + moon(356, 38, 14) + stars([[200, 28], [270, 40]]) + box(10, 172, 380, 14, '#334155') + tree(50, 176, 1) + tree(112, 176, 1) + tree(174, 176, 1) + tree(236, 176, 1) + lamp(142, 178, 112) + (open ? bat(330, 110, 0.9) : bat(270, 84, 0.9)); }
  };
  /** One half of the second game; lit = the right half. Nothing is counted in it before the guess. */
  function half(c, x, lit) {
    var set = c.set, s = box(x, 10, 184, 150, NIGHT);
    if (set === 'meadow') { s += box(x, 146, 184, 14, '#166534'); [30, 76, 122].forEach(function (d) { s += path('M' + (x + d) + ',150 V122', '#4ade80', 4) + dot(x + d, 116, 9, '#f8fafc', ' stroke="#64748b" stroke-width="1"') + dot(x + d, 116, 4, '#f59e0b'); }); if (lit) s += lamp(x + 138, 150, 92); }
    if (set === 'sand') { s += box(x, 62, 184, 98, SAND); if (lit) s += lamp(x + 138, 112, 54, c.red ? '#f87171' : null); }
    if (set === 'window') s += box(x + 44, 22, 96, 122, '#475569', 4) + box(x + 52, 30, 80, 106, lit ? '#7f1d1d' : '#0b1220') + (lit ? path('M' + (x + 66) + ',32 V134 M' + (x + 80) + ',32 V134 M' + (x + 92) + ',32 V134 M' + (x + 104) + ',32 V134 M' + (x + 118) + ',32 V134', '#450a0a', 3) : path('M' + (x + 92) + ',30 V136 M' + (x + 52) + ',83 H' + (x + 132), '#475569', 4));
    if (set === 'hedge') { s += box(x, 146, 184, 14, '#475569'); [27, 56, 85, 114].forEach(function (d) { s += dot(x + d, 118, 26, d === 85 ? '#15803d' : '#166534'); }); if (lit) s += lamp(x + 138, 150, 92); }
    if (set === 'tower') { s += box(x + 62, 26, 60, 134, '#64748b'); for (var r = 0; r < 7; r++) for (var k = 0; k < 3; k++) s += box(x + 69 + k * 17, 33 + r * 18, 12, 11, (lit ? (r * 3 + k) % 7 !== 3 : (r * 3 + k) % 9 === 4) ? GLOW : '#1e293b'); }
    return s;
  }
  var SPOTS = { meadow: [[34, 88], [80, 92], [118, 84], [56, 54], [100, 48], [20, 44], [134, 28]], sand: [[30, 88], [76, 84], [122, 136], [52, 122], [96, 114], [22, 144], [70, 146]], window: [[24, 48], [160, 52], [24, 112], [160, 108], [92, 60]], hedge: [[22, 112], [58, 126], [92, 108], [124, 122], [40, 98], [76, 98], [108, 134]], tower: [[34, 40], [150, 60], [32, 88], [152, 106], [34, 132], [150, 26], [152, 140]] };
  var ITEM = { moth: function (x, y) { return moth(x, y, 0.62); }, crab: function (x, y) { return crab(x, y, 0.72); }, worm: function (x, y) { return worm(x, y, 0.6); }, bird: function (x, y) { return bird(x, y, 0.62); }, turtle: function (x, y) { return turtle(x, y, 0.62); } };
  function drawCount(c, open) {
    var v = c.opts[c.answer], many = v === 0 ? 2 : 6, few = 2, l = v < 0 ? many : few, r = v > 0 ? many : few, t = function (x, y, vi, en, f, z) { return KL.svg.t(x, y, vi, en, { size: z || 22, weight: 700, fill: f || INK }); };
    function put(x, n) { return SPOTS[c.set].slice(0, n).map(function (p) { return '<g class="one">' + ITEM[c.item](x + p[0], p[1]) + '</g>'; }).join(''); }
    var s = half(c, 10, false) + half(c, 206, true) + (open ? put(10, l) + put(206, r) : '') + t(102, 184, c.names[0].vi, c.names[0].en) + t(298, 184, c.names[1].vi, c.names[1].en);
    if (!open) return s;
    return s + (c.tag ? t(298, 236, c.tag, c.tag, '#b91c1c', 24) : '') + '<path class="move" data-v="' + v + '" d="' + (v > 0 ? 'M210,218 L190,229 L210,240' : v < 0 ? 'M190,218 L210,229 L190,240' : 'M188,224 H212 M188,235 H212') + '" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function draw(c, open) { return '<rect width="400" height="250" rx="16" fill="#f8fafc"/>' + (c.set ? drawCount(c, open) : SCENE[c.art](open) + (open ? sign(c.opts[c.answer]) : '')); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-night-light-w', '.b8nl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8nl .wk-seg{flex-wrap:wrap}.b8nl .wk-seg button{min-height:46px;min-width:48px}.b8nl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8nl'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 250, { alt: q('Hình con vật của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture of the animals in the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: GAMES[st.game].names[now().opts[i]] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, WHERE: WHERE, COUNT: COUNT, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-night-light/lamp-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
