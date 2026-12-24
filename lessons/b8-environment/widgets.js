/* b8-environment widgets: "b8-environment/balance-lab"
 * (Science 8, Chapter VIII, Lessons 46-47, SGK KHTN 8 KNTT pp. 188-194).
 * Three parts. In each one the child answers first, then sees the result; only the first answer of a case counts:
 *   control - snowshoe hare & lynx (SGK Fig. 46.2): predict, look at both graphs, read them. A wrong prediction leads to another case.
 *   impact  - 3 human impacts: guess one consequence of each, then see the chain. All 3 right in one round; a new round asks other questions.
 *   action  - 3 situations with three possible steps each: right at the first try in at least 2 of 3; otherwise start again.
 * The right button never stands at the same place in the three cases of a round, so pressing one place or all in turn does not finish a part.
 * Pure model & drawing helpers exported at KL.widgets['b8-environment/balance-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------------------------------- cases ---------------------------------- */
  var CASES = [
    { id: 'hare',
      ask: { vi: 'Dự đoán trước: linh miêu ăn thỏ tuyết. Trong mô hình, nếu hết linh miêu thì số thỏ có thể ra sao?', en: 'Predict first: lynx eat snowshoe hares. In the model, if there are no lynx left, what may happen to the hares?' },
      choices: [
        { id: 'same', vi: 'Giữ nguyên lâu dài', en: 'Stay the same for a long time' },
        { id: 'spike', vi: 'Tăng vọt rồi giảm mạnh', en: 'Shoot up, then drop sharply' },
        { id: 'grow', vi: 'Tăng mãi không dừng', en: 'Keep growing without end' }],
      right: 'spike',
      told: { vi: 'Trong mô hình này, hết linh miêu thì thỏ tăng nhanh, ăn cạn cây cỏ rồi giảm mạnh.', en: 'In this model, without lynx the hares rise fast, eat most plants and then drop sharply.' },
      read: { vi: 'Con xem lại hai đồ thị. Câu nào đúng?', en: 'Look at both graphs again. Which sentence is true?' },
      lines: [
        { id: 'still', vi: 'Còn linh miêu thì số thỏ đứng yên ở một mức', en: 'With lynx, hare numbers stay at one fixed level' },
        { id: 'range', vi: 'Còn linh miêu thì số thỏ lên xuống trong một khoảng', en: 'With lynx, hare numbers go up and down within a range' },
        { id: 'none', vi: 'Hai đồ thị cho thấy số thỏ thay đổi giống hệt nhau', en: 'Both graphs show exactly the same change in hares' }],
      rightLine: 'range' },
    { id: 'lynx',
      ask: { vi: 'Dự đoán trước: trong đồ thị còn đủ hai loài, khi thỏ giảm thì số linh miêu có thể ra sao?', en: 'Predict first: in the graph with both species, what may happen to the lynx when hares fall?' },
      choices: [
        { id: 'up', vi: 'Tăng lên ngay lúc đó', en: 'Rise at that very moment' },
        { id: 'later', vi: 'Giảm theo sau thỏ một chút', en: 'Fall a little after the hares' },
        { id: 'flat', vi: 'Không thay đổi gì cả', en: 'Not change at all' }],
      right: 'later',
      told: { vi: 'Trong mô hình này, thỏ ít đi thì linh miêu thiếu mồi, nên giảm theo sau thỏ một chút.', en: 'In this model, fewer hares means less prey, so the lynx fall a little after the hares.' },
      read: { vi: 'Con xem đồ thị còn linh miêu. Đường nào lên tới đỉnh trước?', en: 'Look at the graph with lynx. Which line reaches its peak first?' },
      lines: [
        { id: 'together', vi: 'Hai đường lên đỉnh cùng một lúc', en: 'Both lines peak at the same time' },
        { id: 'hare-first', vi: 'Đường thỏ trước, đường linh miêu sau', en: 'The hare line first, the lynx line later' },
        { id: 'lynx-first', vi: 'Đường linh miêu trước, đường thỏ sau', en: 'The lynx line first, the hare line later' }],
      rightLine: 'hare-first' }
  ];

  /* each impact has two questions (round 1, round 2, round 1 ...); the first option in the data is the right one, optionOrder() moves it */
  var IMPACTS = [
    { id: 'forest', name: { vi: 'Chặt phá rừng đầu nguồn', en: 'Clearing watershed forest' },
      step1: { vi: 'Ít tán lá và rễ cây giữ đất', en: 'Fewer leaves and roots to hold soil' },
      step2: { vi: 'mưa cuốn đất đi, nhiều loài mất chỗ ở', en: 'rain washes soil away and many species lose their homes' },
      asks: [
        { q: { vi: 'Sau một trận mưa lớn, nước suối dưới chân núi có thể đổi thế nào?', en: 'After heavy rain, how may the stream at the foot of the mountain change?' },
          options: [{ vi: 'Đục hơn, vì có nhiều đất trôi theo', en: 'Muddier, as more soil washes in' }, { vi: 'Trong hơn, vì không còn lá rụng', en: 'Clearer, as no leaves fall in' }, { vi: 'Không đổi, vì rừng ở xa con suối', en: 'No change, as the forest is far away' }] },
        { q: { vi: 'Chim, thú đang sống trong khu rừng đó có thể ra sao?', en: 'What may happen to the birds and mammals living in that forest?' },
          options: [{ vi: 'Ít đi, vì mất chỗ ở và thức ăn', en: 'Fewer, as homes and food are lost' }, { vi: 'Đông hơn, vì có nhiều chỗ trống', en: 'More, as there is more open space' }, { vi: 'Vẫn vậy, vì rừng khác luôn đủ chỗ', en: 'The same, as other forests always have room' }] }] },
    { id: 'water', name: { vi: 'Xả nước thải chưa xử lí ra sông', en: 'Releasing untreated wastewater' },
      step1: { vi: 'Nước sông có thêm chất độc và mầm bệnh', en: 'The river takes in toxins and germs' },
      step2: { vi: 'cá tôm có thể chết, người dùng nước dễ mắc bệnh', en: 'fish and shrimp may die and water users may fall ill' },
      asks: [
        { q: { vi: 'Nước sông trông vẫn trong. Lấy về nấu ăn, tắm giặt thì sao?', en: 'The river still looks clear. What if people cook and wash with it?' },
          options: [{ vi: 'Vẫn có thể gây bệnh, dù nhìn thấy trong', en: 'It may still cause illness, though it looks clear' }, { vi: 'An toàn, vì nước trong là nước sạch', en: 'Safe, because clear water is clean water' }, { vi: 'Chỉ cá bị hại, còn người thì không', en: 'Only fish are harmed, people are not' }] },
        { q: { vi: 'Cá trong sông bị nhiễm chất độc. Người ăn cá đó thì sao?', en: 'Fish in the river have taken in toxins. What about people who eat them?' },
          options: [{ vi: 'Có thể bị hại, vì chất độc còn trong cá', en: 'They may be harmed; toxins stay in the fish' }, { vi: 'Không sao, vì nấu chín là hết chất độc', en: 'No harm, as cooking removes all toxins' }, { vi: 'Không sao, vì chất độc chỉ hại con cá', en: 'No harm, as the toxins only affect fish' }] }] },
    { id: 'air', name: { vi: 'Đốt nhiều than, xăng dầu và rác nhựa', en: 'Burning a lot of coal, fuel and plastic' },
      step1: { vi: 'Không khí có thêm bụi mịn và khí CO₂', en: 'The air takes in fine dust and CO₂' },
      step2: { vi: 'người ở gần dễ bệnh hô hấp, còn Trái Đất nóng dần lên', en: 'people nearby may get breathing problems, and the Earth slowly warms' },
      asks: [
        { q: { vi: 'Khí CO₂ do một thành phố thải ra có thể ảnh hưởng tới đâu?', en: 'How far can the CO₂ released by one city have an effect?' },
          options: [{ vi: 'Cả Trái Đất, vì CO₂ lan đi khắp nơi', en: 'The whole Earth, as CO₂ spreads everywhere' }, { vi: 'Chỉ thành phố đó, vì CO₂ không bay xa', en: 'Only that city, as CO₂ does not travel' }, { vi: 'Không đâu cả, vì cây hút hết ngay', en: 'Nowhere, as trees take it all in at once' }] },
        { q: { vi: 'Trái Đất nóng lên làm băng trên đất liền tan. Vùng ven biển có thể ra sao?', en: 'Warming melts ice on land. What may happen to coastal areas?' },
          options: [{ vi: 'Dễ ngập hơn, vì mực nước biển dâng', en: 'Flood more easily, as the sea level rises' }, { vi: 'Rộng ra, vì nước biển bốc hơi cạn đi', en: 'Grow wider, as the sea dries up' }, { vi: 'Không đổi, vì băng ở rất xa bờ biển', en: 'No change, as the ice is far away' }] }] }
  ];

  var ACTIONS = [
    { id: 'river', problem: { vi: 'Nước thải và rác chảy thẳng xuống con kênh gần trường. Cách nào bớt ô nhiễm bền lâu nhất?', en: 'Wastewater and trash run straight into a canal near school. Which step cuts pollution for the longest time?' },
      best: 'treat',
      choices: [
        { id: 'treat', vi: 'Xử lí nước thải trước khi xả, gom rác đúng chỗ', en: 'Treat wastewater before release and collect trash properly',
          note: { vi: 'Nước bẩn và rác được chặn lại trước khi xuống kênh.', en: 'Dirty water and trash are stopped before they reach the canal.' } },
        { id: 'burn', vi: 'Đốt rác nhựa ở bờ kênh cho khỏi rơi xuống nước', en: 'Burn plastic on the bank to keep it out of the water',
          note: { vi: 'Không đốt rác nhựa: khói rất độc và dễ gây cháy. Hãy báo người lớn hoặc nơi thu gom rác.', en: 'Never burn plastic: the smoke is toxic and fire can spread. Tell an adult or the waste collectors.' } },
        { id: 'skim', vi: 'Vớt rác trên kênh mỗi tuần, nước thải vẫn xả như cũ', en: 'Clear floating trash weekly while wastewater still flows in',
          note: { vi: 'Kênh bớt rác nổi, nhưng nước bẩn vẫn chảy vào. Trẻ em không tự xuống kênh vớt rác.', en: 'There is less floating trash, but dirty water still flows in. Children must not go into a canal to collect it.' } }
      ] },
    { id: 'energy', problem: { vi: 'Một nhà máy nhiệt điện đốt than thải nhiều bụi và khí CO₂. Cách nào bớt được cả hai?', en: 'A coal power plant gives off a lot of dust and CO₂. Which step cuts both?' },
      best: 'solar',
      choices: [
        { id: 'solar', vi: 'Thay dần than bằng điện gió, điện mặt trời', en: 'Replace coal step by step with wind and solar power',
          note: { vi: 'Gió và ánh nắng tạo ra điện mà không cần đốt gì.', en: 'Wind and sunlight make electricity without burning anything.' } },
        { id: 'low_ash', vi: 'Đốt loại than ít tro hơn, mỗi ngày vẫn từng ấy', en: 'Switch to a lower-ash coal, just as much each day',
          note: { vi: 'Có thể bớt bụi, nhưng than ít tro khi cháy vẫn tạo ra nhiều CO₂.', en: 'It may cut dust, but low-ash coal still makes a lot of CO₂ when it burns.' } },
        { id: 'more_coal', vi: 'Đốt than mạnh vào ban đêm, ban ngày thì nghỉ', en: 'Burn coal harder at night and rest in the daytime',
          note: { vi: 'Đốt vào giờ nào thì than cũng tạo ra bụi và CO₂.', en: 'Coal makes dust and CO₂ at any hour of the day.' } }
      ] },
    { id: 'wildlife', problem: { vi: 'Một loài chim quý trong vườn quốc gia ít dần vì bị săn bắt. Cách nào giúp loài chim này sống lâu dài trong rừng?', en: 'A rare bird in a national park is declining because of poaching. Which step helps it live on in the forest?' },
      best: 'protect',
      choices: [
        { id: 'protect', vi: 'Ngăn săn bắt, giữ rừng, vận động người dân bảo vệ chim', en: 'Stop poaching, keep the forest and involve local people',
          note: { vi: 'Chim không bị săn nữa mà vẫn còn rừng để ở và sinh sản.', en: 'The birds are no longer hunted and still have a forest to live and breed in.' } },
        { id: 'cage', vi: 'Bắt những con còn lại về nuôi trong lồng ở nhà', en: 'Catch the remaining birds and keep them in cages at home',
          note: { vi: 'Làm vậy thì rừng mất luôn những con chim cuối cùng.', en: 'Then the forest loses its last birds too.' } },
        { id: 'feed', vi: 'Rải thêm nhiều thức ăn cho chim trong rừng', en: 'Put out much more food for the birds in the forest',
          note: { vi: 'Chim ít đi vì bị săn bắt. Thêm thức ăn không chặn được người săn.', en: 'The birds are falling because of poaching. Extra food does not stop poachers.' } }
      ] }
  ];

  /* place of the right button in case 0, 1, 2 of a round: always three different places */
  var PLACES = [[2, 0, 1], [1, 2, 0]];

  var model = {
    CASES: CASES,
    IMPACTS: IMPACTS,
    ACTIONS: ACTIONS,
    controlState: function (mode) {
      if (mode === 'balanced') return { mode: 'balanced', harePeak: 'moderate', stable: true };
      if (mode === 'no_predator') return { mode: 'no_predator', harePeak: 'outbreak_then_crash', stable: false };
      return null;
    },
    impactOf: function (id) { return IMPACTS.filter(function (x) { return x.id === id; })[0] || null; },
    bestAction: function (id) {
      var a = ACTIONS.filter(function (x) { return x.id === id; })[0];
      return a ? a.best : null;
    },
    /** order of the 3 options (indexes into the data, 0 = right one) for case i of a round */
    optionOrder: function (round, i) {
      var place = PLACES[round % PLACES.length][i], o = [1, 2];
      o.splice(place, 0, 0);
      return o;
    }
  };

  /* ---------------------------------- drawings (400 wide, strings) ---------------------------------- */
  var K = '#334155', INK = '#0f172a', R = '#b91c1c', B = '#0369a1', G = '#15803d', V = '#6d28d9', O = '#c2410c', U = '#92400e';
  function T(x, y, vi, en, fill, anchor, size) { return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 800, fill: fill || INK, anchor: anchor }); }
  function pa(d, fill, stroke, w, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function ln(a, b, c, d, stroke, w, extra) { return pa('M' + a + ',' + b + 'L' + c + ',' + d, 'none', stroke, w, extra); }
  function rc(x, y, w, h, fill, stroke, r, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (stroke ? k || 2.5 : 0) + '"/>'; }
  function ci(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '"/>'; }
  function el8(x, y, a, b, fill, stroke, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '"/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + s + '</g>'; }
  function poly(p, stroke, w, extra) { return pa('M' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join('L'), 'none', stroke, w, extra); }
  function tree() { return rc(-5, -28, 10, 28, U, null, 2) + ci(0, -46, 22, '#16a34a', '#14532d', 2) + ci(-15, -36, 14, '#16a34a') + ci(15, -36, 14, '#16a34a'); }
  function stump() { return rc(-9, -12, 18, 12, '#b45309', '#78350f', 2, 1.5) + el8(0, -12, 9, 3, '#fde68a', '#78350f', 1.2); }
  function house() { return rc(-22, -28, 44, 28, '#fef3c7', U, 2, 2) + pa('M-28,-28L0,-50L28,-28Z', '#dc2626', '#7f1d1d', 2) + rc(-6, -18, 12, 18, U, null, 1); }
  function cloud() { return pa('M-34,10Q-44,-8 -24,-10Q-14,-28 6,-18Q28,-22 30,-4Q42,8 28,10Z', '#94a3b8', K, 1.8) + [-18, -4, 10, 24].map(function (x) { return ln(x, 16, x - 5, 30, '#0284c7', 3); }).join(''); }
  function fish(c) { return pa('M16,0L30,-9V9Z', c, K, 1.5) + el8(0, 0, 19, 9, c, K, 1.5) + ci(-11, -2, 2, '#fff'); }
  function plant() { return rc(-34, -48, 68, 48, '#cbd5e1', K, 3, 2) + pa('M-22,-48L-18,-96H-4L0,-48Z', '#94a3b8', K, 2); }
  function car() { return pa('M-24,-16L-14,-32H14L22,-16Z', '#fed7aa', '#9a3412', 2) + rc(-34, -18, 68, 18, '#f97316', '#9a3412', 6, 2) + ci(-18, 0, 7, INK) + ci(18, 0, 7, INK); }
  function puff() { return ci(0, 0, 13, '#64748b') + ci(22, -8, 17, '#64748b') + ci(48, -8, 19, '#94a3b8'); }
  function turbine() { return ln(0, 0, 0, -46, K, 4) + pa('M0,-46L-20,-56M0,-46L18,-60M0,-46L3,-22', 'none', B, 5) + ci(0, -46, 4, K); }
  function panel() { return pa('M-22,0L-12,-22H22L12,0Z', '#0284c7', INK, 2) + ln(5, -22, -5, 0, '#bae6fd', 1.5) + ln(-17, -11, 17, -11, '#bae6fd', 1.5); }
  function bin(c) { return rc(-15, -34, 30, 34, c, K, 3, 2) + rc(-19, -41, 38, 8, c, K, 3, 2); }
  function bird() { return pa('M-14,2L-32,-4L-30,8Z', '#c2410c', K, 1.5) + el8(0, 0, 16, 10, '#f97316', K, 1.8) + ci(14, -9, 7, '#f97316', K, 1.8) + pa('M20,-11L29,-8L20,-6Z', '#facc15', K, 1.2) + ci(16, -10, 1.6, INK) + ln(-2, 10, -2, 17, K, 2) + ln(5, 10, 5, 17, K, 2); }

  /* hare and lynx: numbers against time. balanced: the lynx wave follows the hare wave */
  function wave(a, mid, lag, stroke, extra) { var p = []; for (var i = 0; i <= 80; i++) p.push([50 + i * 4.1, mid - a * Math.sin(i / 80 * 4 * Math.PI - lag)]); return poly(p, stroke, 4.5, extra); }
  function axes() { return pa('M46,40V172H386', 'none', K, 2.5); }
  function controlSvg(mode) {
    var time = T(216, 200, 'Thời gian →', 'Time →', K);
    if (mode !== 'no_predator') {
      return axes() + wave(17, 108, 0, B) + wave(11, 144, 1, R, 'stroke-dasharray="8 7"') + ln(70, 22, 100, 22, B, 4.5) + T(110, 24, 'Thỏ tuyết', 'Hare', B, 'start') +
        ln(240, 22, 270, 22, R, 4.5, 'stroke-dasharray="8 7"') + T(280, 24, 'Linh miêu', 'Lynx', R, 'start') + time + T(216, 252, 'Số con (mô hình)', 'Numbers (model)', K);
    }
    var p = [];
    for (var i = 0; i <= 80; i++) { var u = i / 80, y = u < 0.5 ? 108 - 58 * Math.pow(Math.sin(u * Math.PI), 3) : 50 + 110 * (1 - Math.pow(Math.cos((u - 0.5) * Math.PI), 3)); p.push([50 + i * 4.1, y]); }
    return axes() + poly(p, B, 5) + ln(60, 22, 90, 22, B, 4.5) + T(100, 24, 'Thỏ tuyết', 'Hare', B, 'start') + time + T(216, 252, 'Hết linh miêu (mô hình)', 'No lynx left (model)', R);
  }
  var CONTROL_H = 288;

  function slope(x) { return pa('M' + x + ',70Q' + (x + 60) + ',76 ' + (x + 94) + ',122Q' + (x + 128) + ',168 ' + (x + 178) + ',172H' + x + 'Z', '#d6a77a', U, 2); }
  /** two hillsides in the same rain; ask = true puts a question mark at each house */
  function hillsSvg(ask) {
    return rc(8, 8, 188, 238, '#f0fdf4', G) + rc(204, 8, 188, 238, '#fff7ed', O) + slope(12) + slope(208) + at(110, 34, 0.8, cloud()) + at(306, 34, 0.8, cloud()) +
      at(34, 90, 0.6, tree()) + at(64, 104, 0.6, tree()) + at(94, 136, 0.6, tree()) + at(230, 80, 0.8, stump()) + at(260, 96, 0.8, stump()) + at(290, 132, 0.8, stump()) +
      at(164, 172, 0.7, house()) + at(360, 172, 0.7, house()) + T(102, 202, 'Còn rừng', 'Forest kept', G) + T(298, 202, 'Mất rừng', 'Forest cut', O) +
      (ask ? T(174, 112, '?', '?', V, 'middle', 40) + T(370, 112, '?', '?', V, 'middle', 40) : '');
  }
  function waterSvg() {
    return at(58, 96, 0.95, plant()) + rc(90, 70, 50, 14, '#64748b', K, 2, 2) + pa('M10,118Q100,108 200,118Q300,128 390,116V186H10Z', '#bae6fd', B, 2) +
      pa('M140,77C164,82 168,110 172,130C184,158 240,156 268,152C230,176 160,176 146,150C142,120 146,96 140,84Z', '#78350f', null, 0, 'opacity=".7"') + at(322, 142, 1, fish('#94a3b8')) + at(350, 170, 0.8, fish('#94a3b8')) +
      T(262, 40, 'Nước thải chưa xử lí', 'Untreated wastewater', R) + T(200, 216, 'Nhà máy xả thẳng ra sông', 'A factory empties into a river', INK);
  }
  function airSvg() {
    return at(62, 170, 1, plant()) + at(56, 56, 0.9, puff()) + at(180, 166, 1, car()) + at(130, 158, 0.45, puff()) + ln(10, 174, 390, 174, K, 3) + T(270, 40, 'Khí CO₂ và bụi mịn', 'CO₂ and fine dust', R) +
      rc(326, 86, 14, 66, '#fff', '#64748b', 7, 2) + rc(330, 104, 6, 52, '#dc2626', null, 2) + ci(333, 158, 11, '#dc2626', '#64748b', 2) + pa('M362,136V96M352,108L362,94L372,108', 'none', R, 4) +
      T(200, 202, 'Đốt than, xăng, dầu', 'Burning coal, petrol and oil', INK);
  }
  function impactSvg(id) { return id === 'water' ? waterSvg() : id === 'air' ? airSvg() : hillsSvg(false); }
  var IMPACT_H = { forest: 254, water: 252, air: 238 };

  function pbox(x, fill, stroke, inner, vi, en) { return rc(x, 10, 120, 104, fill, stroke) + inner + T(x + 60, 140, vi, en, stroke); }
  function protectSvg() {
    return pbox(8, '#e0f2fe', B, at(46, 94, 1, bin('#38bdf8')) + at(92, 94, 1, bin('#4ade80')), 'Rác, nước', 'Waste, water') +
      pbox(140, '#fef3c7', O, at(172, 100, 1.15, turbine()) + at(224, 98, 1, panel()), 'Điện sạch', 'Clean power') +
      pbox(272, '#dcfce7', G, at(306, 102, 0.95, tree()) + at(356, 102, 0.95, tree()), 'Giữ rừng', 'Keep forests');
  }
  var PROTECT_H = 176;

  /** the situation of part 3 (no step is drawn) */
  function situationSvg(id) {
    var s = ln(10, 132, 390, 132, K, 3);
    if (id === 'river') {
      return pa('M10,104H120L150,150H390V176H10Z', '#d6a77a', U, 2) + pa('M150,122Q210,114 270,122Q330,130 390,120V176H176Z', '#a3b18a', '#4d7c0f', 2) + at(60, 104, 1, house()) + at(110, 104, 0.8, house()) +
        rc(130, 110, 40, 12, '#64748b', K, 2, 2) + rc(216, 110, 22, 12, '#f8fafc', K, 2, 1.8) + rc(286, 112, 14, 22, '#fca5a5', K, 3, 1.8) + rc(340, 110, 24, 12, '#fde68a', K, 2, 1.8) +
        T(270, 60, 'Kênh gần trường', 'Canal near school', INK);
    }
    if (id === 'energy') return s + at(92, 130, 1.1, plant()) + at(80, 28, 0.8, puff()) + pa('M150,130L176,104L206,130Z', '#334155', INK, 2) + T(284, 82, 'Điện than', 'Coal power', INK);
    return s + at(56, 130, 1.25, tree()) + at(128, 130, 1.4, tree()) + at(204, 112, 1.1, bird()) + T(308, 72, 'Chim quý', 'Rare bird', INK);
  }
  var SITUATION_H = { river: 184, energy: 148, wildlife: 148 };

  model.draw = { controlSvg: controlSvg, hillsSvg: hillsSvg, impactSvg: impactSvg, protectSvg: protectSvg, situationSvg: situationSvg,
    H: { control: CONTROL_H, impact: IMPACT_H, protect: PROTECT_H, situation: SITUATION_H },
    kit: { T: T, pa: pa, ln: ln, rc: rc, ci: ci, el: el8, at: at, poly: poly, tree: tree, stump: stump, plant: plant, turbine: turbine, panel: panel, bin: bin, fish: fish } };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function balanceLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var reported = {};
    function markDone(id) { if (!reported[id]) { reported[id] = true; if (ctx && ctx.done) ctx.done(id); } }

    KL.ui.addStyle('b8-environment', '.en8-lab .wk-seg button{min-height:46px;font-size:1rem}.en8-pane[hidden],.en8-lab [hidden]{display:none}.en8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.en8-row .wk-btn{min-height:48px;font-size:1rem}.en8-lab button:disabled{opacity:.55;cursor:default}.en8-lab button[aria-pressed="true"]:disabled{opacity:1}.en8-lab .wk-group{margin-top:.6rem}' +
      '.en8-lab .kl-svg{max-width:440px;display:block;margin:.5rem auto 0}');
    var wrap = h('div.en8-lab');
    host.appendChild(wrap);

    function say(node, vi, en) { KL.ui.clear(node).appendChild(bi({ vi: vi, en: en })); }
    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function msgBox(role) { return h('div.wk-msg', { 'aria-live': 'polite', 'data-role': role }); }
    function picture() { var s = S.create(400, 200, { alt: { vi: 'Hình minh hoạ', en: 'Illustration' } }); s.setAttribute('data-role', 'picture'); return s; }
    function paint(svg, inner, height, alt) {
      svg.setAttribute('viewBox', '0 0 400 ' + height);
      svg.setAttribute('aria-label', alt.vi + ' / ' + alt.en);
      svg.innerHTML = '<rect x="0" y="0" width="400" height="' + height + '" rx="16" fill="#f8fafc"/>' + inner;
    }
    /** A labelled group of n choice buttons, built once so the keyboard focus stays; set() gives question, texts, roles, states. */
    function group(role, name, n, fn) {
      var lab = h('span.wk-label'), btns = [], box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': name.vi + ' / ' + name.en });
      function make(i) { var b = h('button', { type: 'button', 'aria-pressed': 'false', onclick: function () { fn(i); } }); btns.push(b); box.appendChild(b); }
      for (var i = 0; i < n; i++) make(i);
      return {
        node: h('div.wk-group', null, [lab, box]),
        set: function (question, options, roles, pressed, off) {
          KL.ui.clear(lab).appendChild(bi(question));
          btns.forEach(function (b, k) {
            KL.ui.clear(b).appendChild(bi({ vi: options[k].vi, en: options[k].en }));
            b.setAttribute('data-role', roles[k]);
            b.setAttribute('aria-pressed', pressed === k ? 'true' : 'false');
            b.disabled = !!off;
          });
        }
      };
    }
    function pick(list, id) { return list.map(function (x) { return x.id; }).indexOf(id); }
    var AGAIN = { vi: 'Làm lại từ đầu', en: 'Start again' };

    /* the three parts */
    var view = 'control';
    var VIEWS = [
      { id: 'control', label: { vi: '1. Cân bằng tự nhiên', en: '1. Natural balance' } },
      { id: 'impact', label: { vi: '2. Chuỗi hậu quả', en: '2. Impact chains' } },
      { id: 'action', label: { vi: '3. Chọn cách bảo vệ', en: '3. Pick the fix' } }];
    var viewBtns = VIEWS.map(function (v) { return h('button', { type: 'button', 'data-value': v.id, 'aria-pressed': 'false', onclick: function () { view = v.id; show(); } }, bi(v.label)); });
    wrap.appendChild(h('div.wk-group', null, [bi({ vi: 'Chọn phần', en: 'Choose a part' }, 'span', 'wk-label'), h('div.wk-seg', { role: 'group', 'data-role': 'view', 'aria-label': 'Chọn phần / Choose a part' }, viewBtns)]));

    /* ---------- Part 1: predict, look at both graphs, read them ---------- */
    var c = { n: 0, pred: null, mode: null, seen: {}, line: null };
    var cPane = h('div.en8-pane');
    var predGroup = group('predict', { vi: 'Dự đoán', en: 'Prediction' }, 3, function (i) { choosePred(i); });
    var cSvg = picture();
    var modeBtns = [
      { id: 'balanced', role: 'mode-balanced', label: { vi: 'Còn linh miêu', en: 'With lynx' } },
      { id: 'no_predator', role: 'mode-no-pred', label: { vi: 'Hết linh miêu', en: 'No lynx left' } }
    ].map(function (m) { return h('button', { type: 'button', 'data-role': m.role, 'data-mode': m.id, 'aria-pressed': 'false', onclick: function () { seeMode(m.id); } }, bi(m.label)); });
    var modeBox = h('div.wk-group', null, [bi({ vi: 'Xem cả hai đồ thị', en: 'See both graphs' }, 'span', 'wk-label'), h('div.wk-seg', { role: 'group', 'data-role': 'mode', 'aria-label': 'Xem cả hai đồ thị / See both graphs' }, modeBtns)]);
    var lineGroup = group('read', { vi: 'Đọc đồ thị', en: 'Read the graph' }, 3, function (i) { chooseLine(i); });
    var bRestart = btn('ctrl-again', { vi: 'Làm lại với câu khác', en: 'Restart with another question' }, function () { c = { n: c.n + 1, pred: null, mode: null, seen: {}, line: null }; drawControl(); });
    var cMsg = msgBox('ctrl-msg');
    [predGroup.node, modeBox, cSvg, lineGroup.node, h('div.en8-row', null, [bRestart]), cMsg].forEach(function (x) { cPane.appendChild(x); });

    function theCase() { return CASES[c.n % CASES.length]; }
    function bothSeen() { return !!(c.seen.balanced && c.seen.no_predator); }
    function choosePred(i) { if (c.pred) return; c.pred = theCase().choices[i].id; drawControl(); }
    function seeMode(m) { if (!c.pred) return; c.mode = m; c.seen[m] = true; drawControl(); }
    function chooseLine(i) {
      if (!bothSeen() || c.line) return;
      c.line = theCase().lines[i].id;
      drawControl();
      if (c.pred === theCase().right) markDone('predict');
      if (c.line === theCase().rightLine) markDone('control');
    }
    function drawControl() {
      var k = theCase(), ready = bothSeen();
      predGroup.set(k.ask, k.choices, k.choices.map(function (x) { return 'pred-' + x.id; }), pick(k.choices, c.pred), !!c.pred);
      modeBtns.forEach(function (b) { b.disabled = !c.pred; b.setAttribute('aria-pressed', c.mode === b.getAttribute('data-mode') ? 'true' : 'false'); });
      if (!c.mode) paint(cSvg, axes(), 186, { vi: 'Khung đồ thị còn trống, chưa có đường nào.', en: 'An empty graph frame with no lines yet.' });
      else paint(cSvg, controlSvg(c.mode), CONTROL_H, c.mode === 'balanced'
        ? { vi: 'Đồ thị mô hình: số thỏ tuyết là đường liền, số linh miêu là đường đứt; cả hai lên xuống trong một khoảng, đỉnh của linh miêu đến sau đỉnh của thỏ.', en: 'Model graph: hares a solid line, lynx a dashed line; both go up and down within a range, and the lynx peak comes after the hare peak.' }
        : { vi: 'Đồ thị mô hình khi hết linh miêu: số thỏ tuyết tăng vọt rồi giảm mạnh.', en: 'Model graph without lynx: hares shoot up, then drop sharply.' });
      lineGroup.node.hidden = !ready;
      lineGroup.set(k.read, k.lines, k.lines.map(function (x) { return 'read-' + x.id; }), pick(k.lines, c.line), !!c.line);
      bRestart.disabled = !c.line;
      if (!c.pred) return say(cMsg, 'Con chọn một dự đoán trước, rồi mới xem đồ thị.', 'Choose a prediction first, then see the graphs.');
      if (!ready) return say(cMsg, 'Đã ghi dự đoán. Con bấm xem cả hai đồ thị nhé.', 'Prediction noted. Now look at both graphs.');
      if (!c.line) return say(cMsg, 'Con so hai đồ thị rồi chọn câu đúng ở trên. Chỉ tính lần chọn đầu.', 'Compare the graphs, then choose the true sentence above. Only the first choice counts.');
      var okP = c.pred === k.right, okL = c.line === k.rightLine, mine = k.choices[pick(k.choices, c.pred)], fact = k.lines[pick(k.lines, k.rightLine)];
      say(cMsg, (okL ? 'Con đọc đồ thị đúng. ' : 'Chưa đúng. Đồ thị cho thấy: ' + low(fact.vi) + '. ') + (okP ? 'Khớp dự đoán. ' : 'Khác dự đoán: con đoán "' + low(mine.vi) + '". ') + k.told.vi + ' Ngoài tự nhiên còn nhiều yếu tố khác.' + (okP && okL ? '' : ' Con bấm "Làm lại với câu khác".'),
        (okL ? 'You read the graph correctly. ' : 'Not quite. The graph shows: ' + low(fact.en) + '. ') + (okP ? 'Your prediction fits. ' : 'Not as predicted: you chose "' + low(mine.en) + '". ') + k.told.en + ' In nature, other factors matter too.' + (okP && okL ? '' : ' Press "Restart with another question".'));
    }
    function low(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

    /* ---------- Part 2: guess one consequence of each impact ---------- */
    var m = { round: 0, sel: null, got: {} };
    var iPane = h('div.en8-pane');
    var iBtns = IMPACTS.map(function (x) { return h('button', { type: 'button', 'data-role': 'imp-' + x.id, 'aria-pressed': 'false', onclick: function () { m.sel = x.id; drawImpact(); } }, bi(x.name)); });
    var iSvg = picture();
    var guessGroup = group('guess', { vi: 'Đoán hậu quả', en: 'Guess the consequence' }, 3, function (i) { guess(i); });
    var bImpAgain = btn('imp-again', AGAIN, function () { m = { round: m.round + 1, sel: null, got: {} }; drawImpact(); });
    var iMsg = msgBox('imp-msg');
    iPane.appendChild(h('div.wk-group', null, [bi({ vi: 'Chọn một tác động', en: 'Choose an impact' }, 'span', 'wk-label'), h('div.wk-seg', { role: 'group', 'data-role': 'impact', 'aria-label': 'Chọn một tác động / Choose an impact' }, iBtns)]));
    [iSvg, guessGroup.node, h('div.en8-row', null, [bImpAgain]), iMsg].forEach(function (x) { iPane.appendChild(x); });
    var IMPACT_ALT = {
      forest: { vi: 'Hai sườn đồi cùng gặp mưa, dưới chân mỗi đồi có một ngôi nhà: bên trái còn rừng, bên phải chỉ còn gốc cây.', en: 'Two hillsides in the same rain, a house at the foot of each: trees on the left, only stumps on the right.' },
      water: { vi: 'Ống của nhà máy đổ nước màu nâu xuống sông có hai con cá.', en: 'A factory pipe pours brown water into a river with two fish.' },
      air: { vi: 'Khói bay lên từ ống khói nhà máy và từ ô tô, bên cạnh là nhiệt kế có mũi tên đi lên.', en: 'Smoke rises from a factory chimney and a car, next to a thermometer with an arrow pointing up.' }
    };
    function order(id) { return model.optionOrder(m.round, IMPACTS.indexOf(model.impactOf(id))); }
    function impRight() { return IMPACTS.filter(function (x) { return m.got[x.id] && m.got[x.id].ok; }).length; }
    function impDone() { return Object.keys(m.got).length; }
    function guess(i) {
      if (!m.sel || m.got[m.sel]) return;
      m.got[m.sel] = { i: i, ok: order(m.sel)[i] === 0 };
      drawImpact();
      if (impRight() === IMPACTS.length) markDone('impact');
    }
    function drawImpact() {
      iBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', IMPACTS[i].id === m.sel ? 'true' : 'false'); });
      bImpAgain.disabled = !impDone();
      iSvg.style.display = m.sel ? '' : 'none';
      guessGroup.node.hidden = !m.sel;
      if (!m.sel) return say(iMsg, 'Với mỗi tác động, con đoán hậu quả trước rồi mới xem. Đúng cả 3 trong một lượt là xong.', 'For each impact, predict the consequence before you look. Get all 3 right in one round.');
      var x = model.impactOf(m.sel), a = x.asks[m.round % x.asks.length], o = order(x.id), g = m.got[x.id], opts = o.map(function (k) { return a.options[k]; });
      paint(iSvg, impactSvg(x.id), IMPACT_H[x.id], IMPACT_ALT[x.id]);
      guessGroup.set(a.q, opts, ['guess-0', 'guess-1', 'guess-2'], g ? g.i : -1, !!g);
      if (!g) return say(iMsg, 'Con chọn một hậu quả có thể xảy ra. Chỉ tính lần chọn đầu.', 'Choose one possible consequence. Only the first choice counts.');
      var n = impRight(), all = impDone() === IMPACTS.length;
      say(iMsg, (g.ok ? 'Khớp dự đoán. ' : 'Khác dự đoán. Điều có thể xảy ra là: ' + low(a.options[0].vi) + '. ') + 'Cả chuỗi: ' + low(x.name.vi) + ' → ' + low(x.step1.vi) + ' → ' + x.step2.vi + '. ' +
        (n === 3 ? 'Con đúng cả 3 tác động.' : all ? 'Lượt này đúng ' + n + '/3. Con bấm "Làm lại từ đầu" để thử câu khác.' : 'Con xem tác động khác.'),
        (g.ok ? 'Your prediction fits. ' : 'Not as predicted. What may happen: ' + low(a.options[0].en) + '. ') + 'The whole chain: ' + low(x.name.en) + ' → ' + low(x.step1.en) + ' → ' + x.step2.en + '. ' +
        (n === 3 ? 'You got all 3 right.' : all ? 'This round: ' + n + '/3 right. Press "Start again" for other questions.' : 'Look at another impact.'));
    }

    /* ---------- Part 3: choose a step for each situation ---------- */
    var a = { round: 0, idx: 0, got: {} };
    var aPane = h('div.en8-pane');
    var aSvg = picture();
    var aGroup = group('act', { vi: 'Chọn cách làm', en: 'Choose a step' }, 3, function (i) { act(i); });
    var bNextAct = btn('act-next', { vi: 'Tình huống tiếp', en: 'Next situation' }, function () { a.idx = (a.idx + 1) % ACTIONS.length; drawAction(); });
    var bActAgain = btn('act-again', AGAIN, function () { a = { round: a.round + 1, idx: 0, got: {} }; drawAction(); });
    var aMsg = msgBox('act-msg');
    [aSvg, aGroup.node, h('div.en8-row', null, [bNextAct, bActAgain]), aMsg].forEach(function (x) { aPane.appendChild(x); });
    var SITUATION_ALT = {
      river: { vi: 'Hai ngôi nhà bên con kênh, một ống nước chảy xuống kênh, trên mặt nước có rác.', en: 'Two houses by a canal, a pipe leading into it, and trash on the water.' },
      energy: { vi: 'Nhà máy điện có khói bay ra từ ống khói, bên cạnh là một đống than.', en: 'A power plant with smoke coming from its chimney and a heap of coal beside it.' },
      wildlife: { vi: 'Một con chim màu cam bên hai cây xanh.', en: 'An orange bird beside two green trees.' }
    };
    function choicesOf(i) { return model.optionOrder(a.round, i).map(function (k) { return ACTIONS[i].choices[k]; }); }
    function actRight() { return ACTIONS.filter(function (x) { return a.got[x.id] === x.best; }).length; }
    function act(i) {
      var x = ACTIONS[a.idx];
      if (a.got[x.id]) return;
      a.got[x.id] = choicesOf(a.idx)[i].id;
      drawAction();
      if (actRight() >= 2) markDone('action');
    }
    function drawAction() {
      var x = ACTIONS[a.idx], list = choicesOf(a.idx), g = a.got[x.id], n = actRight(), used = Object.keys(a.got).length, stuck = used - n >= 2;
      paint(aSvg, situationSvg(x.id), SITUATION_H[x.id], SITUATION_ALT[x.id]);
      aGroup.set({ vi: 'Tình huống ' + (a.idx + 1) + '/3: ' + x.problem.vi, en: 'Situation ' + (a.idx + 1) + '/3: ' + x.problem.en }, list, list.map(function (y) { return 'act-' + y.id; }), g ? pick(list, g) : -1, !!g);
      bActAgain.disabled = !used;
      if (!g) return say(aMsg, 'Con cân nhắc rồi chọn một cách. Chỉ tính lần chọn đầu của mỗi tình huống, cần đúng 2/3.', 'Think, then choose one step. Only the first choice in each situation counts; you need 2 of 3.');
      var ok = g === x.best, y = list[pick(list, g)], best = x.choices[0];
      say(aMsg, (ok ? 'Đúng ngay lần đầu. ' : 'Chưa phải cách tốt nhất. ') + y.note.vi + (ok ? '' : ' Cách tốt hơn: ' + low(best.vi) + '.') + ' Đúng ngay: ' + n + '/3.' + (n >= 2 ? '' : stuck ? ' Con bấm "Làm lại từ đầu".' : ' Con bấm "Tình huống tiếp".'),
        (ok ? 'Right at the first try. ' : 'Not the best step. ') + y.note.en + (ok ? '' : ' A better step: ' + low(best.en) + '.') + ' Right at first try: ' + n + '/3.' + (n >= 2 ? '' : stuck ? ' Press "Start again".' : ' Press "Next situation".'));
    }

    wrap.appendChild(cPane); wrap.appendChild(iPane); wrap.appendChild(aPane);
    function show() {
      viewBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === view ? 'true' : 'false'); });
      cPane.hidden = view !== 'control';
      iPane.hidden = view !== 'impact';
      aPane.hidden = view !== 'action';
    }
    drawControl(); drawImpact(); drawAction(); show();
    return { destroy: function () {} };
  }

  balanceLab.model = model;
  KL.registerWidget('b8-environment/balance-lab', balanceLab);
})(typeof window !== 'undefined' ? window : globalThis);
