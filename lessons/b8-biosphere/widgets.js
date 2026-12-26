/* b8-biosphere/biome-trek. Version 3: three games, guess first and only then see the result (which biome a climate card gives, where a
 * living thing is at home, which layer of the sea an animal lives in). Only the first guess of a case counts.
 * The climate cards are made-up places inside the ranges of the sources listed in lesson.js; the result comes from biomeOf().
 * No state may say how deep algae can live (b8bi-p4), that coasts have more species (b8bi-p2), that it is colder higher up (b8bi-p5),
 * nor list the biomes from cold to warm (b8bi-p6). yOf() draws every depth inside its own layer. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4, NB = '\u00a0';
  var MAX_DEPTH = 11000;   // deepest sea floor is about 11,000 m

  var BIOMES = {
    tundra: { id: 'tundra', vi: 'Đồng rêu hàn đới', en: 'Arctic tundra' },
    taiga: { id: 'taiga', vi: 'Rừng lá kim', en: 'Coniferous forest' },
    'temperate-forest': { id: 'temperate-forest', vi: 'Rừng ôn đới', en: 'Temperate forest' },
    'temperate-grassland': { id: 'temperate-grassland', vi: 'Đồng cỏ ôn đới', en: 'Temperate grassland' },
    'tropical-rainforest': { id: 'tropical-rainforest', vi: 'Rừng mưa nhiệt đới', en: 'Tropical rainforest' },
    savanna: { id: 'savanna', vi: 'Savan', en: 'Savanna' },
    desert: { id: 'desert', vi: 'Sa mạc', en: 'Desert' }
  };

  function biomeOf(zone, moisture) {
    if (zone === 'polar') return BIOMES.tundra;
    if (zone === 'subpolar') return BIOMES.taiga;
    if (moisture === 'dry') return BIOMES.desert;
    if (zone === 'temperate') return moisture === 'wet' ? BIOMES['temperate-forest'] : BIOMES['temperate-grassland'];
    return moisture === 'wet' ? BIOMES['tropical-rainforest'] : BIOMES.savanna;
  }

  function marineZone(depthM) { return depthM <= 200 ? 'surface' : depthM <= 1500 ? 'middle' : 'bottom'; }
  /** Height of a depth in the picture: the three layers are drawn equally tall, so the picture is not to scale. */
  function yOf(d) {
    if (d <= 200) return 12 + d / 200 * 66;
    if (d <= 1500) return 78 + (d - 200) / 1300 * 66;
    return 144 + (Math.min(d, MAX_DEPTH) - 1500) / (MAX_DEPTH - 1500) * 66;
  }

  /** a sentence in both languages; in Vietnamese a number stays in one piece and keeps its unit */
  function q(v, e) { return { vi: v.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + NB).replace(/(\d) (?=(?:mm|cm|m|°C)(?![a-zà-ỹ]))/g, '$1' + NB), en: e }; }
  function vi(n) { return String(n).replace('-', '−').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function en(n) { return String(n).replace('-', '−').replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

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

  /* ---------- game 1: a climate card; which biome grows there? ---------- */
  var LAND = {};
  Object.keys(BIOMES).forEach(function (k) { LAND[k] = q(BIOMES[k].vi, BIOMES[k].en); });
  LAND.savanna = q('Savan (cỏ, cây thưa)', 'Savanna (grass, few trees)');
  var CARD = [
    { id: 'hot-wet', temp: 27, rain: 2800, zone: 'tropical', moisture: 'wet', order: ['tropical-rainforest', 'savanna', 'temperate-forest'],
      say: q('Nóng đều quanh năm, tháng nào cũng có mưa.', 'Hot all year round, with rain in every month.'),
      why: q('Đủ ấm và đủ nước cả năm nên cây lớn không phải nghỉ, rừng mọc thành nhiều tầng.', 'Warmth and water all year let trees grow without a break, so the forest builds many layers.') },
    { id: 'mild-dry', temp: 9, rain: 500, zone: 'temperate', moisture: 'medium', order: ['temperate-forest', 'taiga', 'temperate-grassland'],
      say: q('Mùa hè nóng, mùa đông lạnh.', 'The summer is hot and the winter is cold.'),
      why: q('Mùa hè nóng làm nước bay hơi nhanh. Mưa chừng ấy đủ cho cỏ, không đủ cho rừng rậm.', 'Hot summers dry the ground fast. This much rain is enough for grass but not for dense forest.') },
    { id: 'frozen', temp: -12, rain: 200, zone: 'polar', moisture: 'dry', order: ['desert', 'taiga', 'tundra'],
      say: q('Mùa hè rất ngắn, lớp đất sâu vẫn đóng băng.', 'The summer is very short and the deeper soil stays frozen.'),
      why: q('Mưa ít nhưng trời lạnh, nước bay hơi chậm nên đất vẫn ẩm. Rễ không xuyên qua lớp băng nên chỉ có rêu, địa y và cây thấp.', 'Rain is low, but in the cold water evaporates slowly, so the ground stays damp. Roots cannot get through the ice, so only mosses, lichens and low plants grow.') },
    { id: 'hot-season', temp: 26, rain: 800, zone: 'tropical', moisture: 'medium', order: ['tropical-rainforest', 'savanna', 'temperate-grassland'],
      say: q('Nóng quanh năm. Mưa dồn vào vài tháng, sau đó khô hạn kéo dài.', 'Hot all year. The rain comes in a few months, then a long dry season follows.'),
      why: q('Mùa khô dài làm ít cây to sống nổi. Cỏ mọc lại rất nhanh khi có mưa.', 'Few tall trees survive the long dry season. Grass comes back fast when the rain returns.') },
    { id: 'long-winter', temp: -2, rain: 500, zone: 'subpolar', moisture: 'medium', order: ['temperate-grassland', 'taiga', 'tundra'],
      say: q('Mùa đông dài nhiều tuyết. Mùa hè ngắn nhưng đủ ấm để cây lớn.', 'The winter is long and snowy. The summer is short but warm enough for trees to grow.'),
      why: q('Trời lạnh nên nước bay hơi chậm, 500 mm vẫn đủ cho cây to. Cây giữ lá kim qua mùa đông, hè tới là lớn ngay.', 'In the cold, water evaporates slowly, so 500 mm is enough for trees. They keep their needles all winter and grow as soon as summer comes.') },
    { id: 'four-seasons', temp: 11, rain: 1000, zone: 'temperate', moisture: 'wet', order: ['temperate-forest', 'tropical-rainforest', 'temperate-grassland'],
      say: q('Bốn mùa rõ rệt, mưa khá đều trong năm.', 'Four clear seasons, with rain spread fairly evenly over the year.'),
      why: q('Đủ mưa cho cây to. Mùa đông lạnh nên nhiều cây rụng lá, xuân sang lại ra lá mới.', 'There is enough rain for tall trees. The winter is cold, so many trees drop their leaves and grow new ones in spring.') }
  ];
  CARD.forEach(function (c, i) {
    c.result = biomeOf(c.zone, c.moisture).id; c.name = q('Thẻ ' + (i + 1), 'Card ' + (i + 1));
    c.say = q('Nơi này trung bình ' + vi(c.temp) + ' °C, mưa ' + vi(c.rain) + ' mm mỗi năm. ' + c.say.vi + ' Ở đó là khu sinh học nào?', 'This place averages ' + en(c.temp) + ' °C with ' + en(c.rain) + ' mm of rain a year. ' + c.say.en + ' Which biome is it?');
  });

  /* ---------- game 2: a body or a way of living; where does it belong? ---------- */
  var HOME = { desert: LAND.desert, tundra: LAND.tundra, 'tropical-rainforest': LAND['tropical-rainforest'] };
  var LIFE = [
    { id: 'big-ears', name: q('Cáo tai to', 'Big-eared fox'), order: ['tundra', 'desert', 'tropical-rainforest'], result: 'desert',
      say: q('Con cáo bé xíu này có đôi tai dài tới 15 cm để toả nhiệt. Lông dưới bàn chân che cho chân khỏi bỏng. Nó sống ở đâu?', 'This tiny fox has ears up to 15 cm long that give off heat. Fur under its paws keeps them from burning. Where does it live?'),
      why: q('Đây là cáo fennec ở Sahara. Tai to thì mất nhiệt nhanh, lông chân cách nhiệt với cát nóng.', 'This is the fennec fox of the Sahara. Big ears lose heat fast, and the fur shields its feet from hot sand.') },
    { id: 'evergreen', name: q('Cây lá rộng', 'Broadleaf tree'), order: ['tropical-rainforest', 'tundra', 'desert'], result: 'tropical-rainforest',
      say: q('Cây cao, lá rộng, xanh quanh năm. Lá già rụng rải rác, không có mùa trụi lá. Cây này mọc ở đâu?', 'A tall tree with broad leaves, green all year. Old leaves fall a few at a time and it is never bare. Where does it grow?'),
      why: q('Ở đó tháng nào cũng ấm và ẩm, nên cây không cần rụng hết lá để tránh rét hay tránh khô.', 'Every month there is warm and wet, so the tree need not drop all its leaves to get through cold or drought.') },
    { id: 'cushion', name: q('Cây đệm', 'Cushion plant'), order: ['tundra', 'desert', 'tropical-rainforest'], result: 'tundra',
      say: q('Cây chỉ cao vài xăng-ti-mét, mọc san sát thành tấm đệm. Bên trong đệm ấm hơn không khí vài độ. Cây này hợp với nơi nào nhất?', 'This plant is only a few centimetres tall and grows packed into a cushion. Inside, it is a few degrees warmer than the air. Which place suits it best?'),
      why: q('Mọc thấp và dày thì chắn được gió, giữ được hơi ấm của nắng trong mùa hè ngắn.', 'Growing low and dense keeps the wind out and holds the warmth of the sun during the short summer.') },
    { id: 'small-ears', name: q('Cáo tai nhỏ', 'Small-eared fox'), order: ['desert', 'tropical-rainforest', 'tundra'], result: 'tundra',
      say: q('Con cáo này có tai nhỏ và tròn, chân ngắn, mình tròn, nên ít chỗ cho nhiệt thoát ra. Nó sống ở đâu?', 'This fox has small round ears, short legs and a compact body, so there is little surface for heat to escape. Where does it live?'),
      why: q('Đây là cáo Bắc Cực. Nó cần giữ nhiệt, ngược hẳn với con cáo cần toả nhiệt.', 'This is the Arctic fox. It must keep its heat, just the opposite of a fox that must lose heat.') },
    { id: 'orchid', name: q('Phong lan', 'Orchid'), order: ['tundra', 'desert', 'tropical-rainforest'], result: 'tropical-rainforest',
      say: q('Cây lan bám trên cành cao, rễ không chạm đất. Nó lấy nước từ mưa và không khí. Nơi nào có nhiều cây sống kiểu này?', 'This orchid sits on a high branch and its roots never touch the soil. It takes water from rain and air. Where are such plants common?'),
      why: q('Mưa nhiều, không khí ẩm nên rễ treo trên cao vẫn có nước. Trên đó lại nhiều nắng hơn dưới gốc.', 'With much rain and damp air, roots up there still get water. It is also brighter there than on the forest floor.') },
    { id: 'dry-seeds', name: q('Chuột nhảy', 'Kangaroo rat'), order: ['tropical-rainforest', 'desert', 'tundra'], result: 'desert',
      say: q('Con chuột này gần như không uống nước. Nó lấy nước từ hạt khô nó ăn, nước tiểu rất đặc. Nó sống ở đâu?', 'This rat hardly ever drinks. It gets its water from the dry seeds it eats, and its urine is very concentrated. Where does it live?'),
      why: q('Đây là chuột nhảy kangaroo ở Bắc Mỹ. Nơi hiếm mưa, con vật nào giữ nước giỏi mới sống được.', 'This is the kangaroo rat of North America. Where rain is rare, only animals that save water well survive.') }
  ];

  /* ---------- game 3: a clue about an animal; which layer of the sea? depth = where the picture puts it ---------- */
  var LAYER = { surface: q('Tầng mặt', 'Surface layer'), middle: q('Tầng giữa', 'Middle layer'), bottom: q('Tầng đáy', 'Bottom layer') };
  var SEA = [
    { id: 'whale', name: q('Cá nhà táng', 'Sperm whale'), depth: 600, order: ['surface', 'bottom', 'middle'],
      say: q('Cá nhà táng thở bằng phổi nên phải ngoi lên lấy hơi. Khi săn mực, nó thường lặn tới khoảng 600 m. Lúc săn mồi, nó ở tầng nào?', 'A sperm whale has lungs, so it must come up for air. To hunt squid it often dives to about 600 m. Which layer is it in while hunting?'),
      why: q('600 m nằm giữa hai vạch 200 m và 1 500 m. Lấy hơi xong, nó lại lặn xuống đó.', '600 m lies between the 200 m and 1,500 m marks. After taking in air, it dives back down there.') },
    { id: 'eggs', name: q('Trứng cá', 'Fish eggs'), depth: 40, order: ['surface', 'middle', 'bottom'],
      say: q('Trứng của nhiều loài cá biển không tự bơi được, cứ trôi theo dòng nước cùng các sinh vật nổi. Phần lớn chúng ở tầng nào?', 'The eggs of many sea fish cannot swim. They drift with the currents among the plankton. Which layer are most of them in?'),
      why: q('Trứng và cá con mới nở là sinh vật nổi. Phần lớn ở trong 200 m nước trên cùng.', 'Eggs and newly hatched fish are plankton. Most are in the top 200 m of water.') },
    { id: 'tubeworm', name: q('Giun ống', 'Tubeworm'), depth: 3500, order: ['bottom', 'surface', 'middle'],
      say: q('Giun ống khổng lồ bám một chỗ cạnh khe phun nước nóng, thường sâu hơn 2 000 m. Nó ở tầng nào?', 'Giant tubeworms stay fixed beside vents of hot water, usually more than 2,000 m deep. Which layer are they in?'),
      why: q('Ở đó không có nắng. Vi khuẩn sống trong thân giun dùng chất từ khe nóng để làm ra thức ăn cho giun.', 'No sunlight gets there. Bacteria inside the worm use substances from the vent to make its food.') },
    { id: 'lanternfish', name: q('Cá đèn lồng', 'Lanternfish'), depth: 800, order: ['bottom', 'middle', 'surface'],
      say: q('Cá đèn lồng đêm bơi lên gần mặt nước kiếm ăn. Ban ngày nó lặn xuống vùng nước tối mờ để trốn kẻ săn mồi, không nằm dưới đáy. Ban ngày nó ở tầng nào?', 'At night lanternfish swim up near the surface to feed. By day they go down to dim water to hide from hunters, but they do not lie on the sea floor. Which layer are they in by day?'),
      why: q('Phần lớn các loài ban ngày ở khoảng 300 m đến 1 500 m. Mỗi ngày chúng đi lên rồi đi xuống hàng trăm mét.', 'Most kinds spend the day between about 300 m and 1,500 m. Every day they travel hundreds of metres up and down.') },
    { id: 'cucumber', name: q('Hải sâm', 'Sea cucumber'), depth: 5000, order: ['middle', 'bottom', 'surface'],
      say: q('Con hải sâm này bò chậm trên bùn ở biển sâu, nuốt bùn để lấy vụn thức ăn rơi từ trên xuống. Nó ở tầng nào?', 'This sea cucumber crawls slowly over deep-sea mud and swallows it to get food scraps that sink from above. Which layer is it in?'),
      why: q('Nó sống nhờ thứ rơi xuống nền biển. Những loài như vậy gọi là động vật đáy.', 'It lives on what falls to the sea floor. Animals like this are called bottom-dwellers.') },
    { id: 'flying', name: q('Cá chuồn', 'Flying fish'), depth: 5, order: ['bottom', 'middle', 'surface'],
      say: q('Cá chuồn bơi khoẻ. Bị cá lớn đuổi, nó vọt khỏi mặt nước rồi xoè vây lượn đi. Nó hay ở tầng nào?', 'Flying fish swim strongly. Chased by a big fish, they shoot out of the water and glide on spread fins. Which layer are they usually in?'),
      why: q('Bơi khoẻ nhưng nó ở sát mặt nước, nhờ vậy mới vọt lên không trung được.', 'They are strong swimmers but stay close to the top, which is how they can shoot into the air.') }
  ];
  SEA.forEach(function (c) { c.result = marineZone(c.depth); });

  /* ---------- pictures ---------- */
  function text(x, y, v, e, color, size, anchor) { return KL.svg.t(x, y, v, e, { size: size || 23, weight: 700, fill: color || '#0f172a', anchor: anchor || 'middle' }); }
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ',' + y.toFixed(1) + ') scale(' + k + ')">' + inner + '</g>'; }
  function rect(x, y, w, h, fill, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"/>'; }
  function oval(x, y, a, b, fill, stroke) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>'; }
  function path(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>'; }
  function roundTree(x, top, r, color) { return rect(x - 5, top, 10, 114 - top, '#78350f') + oval(x, top, r, r, color, '#14532d'); }
  function landScene(id, zone, revealed) {
    var s;
    function grass(xs) { return xs.map(function (x) { return path('M' + x + ',110L' + (x + 5) + ',94L' + (x + 9) + ',110M' + (x + 9) + ',110L' + (x + 16) + ',97', 'none', '#65a30d', 3); }).join(''); }
    if (!revealed) {
      s = rect(8, 8, 384, 134, '#f1f5f9', 10) + rect(8, 108, 384, 34, '#cbd5e1', 8) + text(200, 78, '?', '?', '#475569', 44);
    } else if (id === 'tundra') {
      s = rect(8, 8, 384, 134, '#e0f2fe', 10) + rect(8, 108, 384, 34, '#cbd5e1', 8) + [60, 130, 215, 290, 350].map(function (x, i) { return oval(x, 108, 22 + i % 2 * 8, 6, i % 2 ? '#84cc16' : '#a3a635'); }).join('') +
        [70, 150, 240, 330].map(function (x, i) { return oval(x, 34 + i % 2 * 22, 3, 3, '#94a3b8'); }).join('');
    } else if (id === 'taiga') {
      s = rect(8, 8, 384, 134, '#dbeafe', 10) + rect(8, 108, 384, 34, '#a7f3d0', 8) + [50, 110, 170, 230, 290, 350].map(function (x, i) { var y = 24 + i % 2 * 12; return rect(x - 4, 90, 8, 22, '#78350f') + path('M' + x + ',' + y + 'L' + (x - 22) + ',94H' + (x + 22) + 'Z', '#065f46'); }).join('');
    } else if (id === 'tropical-rainforest') {
      s = rect(8, 8, 384, 134, '#bae6fd', 10) + rect(8, 108, 384, 34, '#15803d', 8) + [50, 125, 200, 275, 350].map(function (x) { return roundTree(x, 48, 27, '#16a34a'); }).join('') + [88, 162, 238, 312].map(function (x) { return roundTree(x, 82, 17, '#4ade80'); }).join('') +
        path('M86,16L80,30M162,16L156,30M238,16L232,30M312,16L306,30', 'none', '#0284c7', 3);
    } else if (id === 'temperate-forest') {
      s = rect(8, 8, 384, 134, '#e0f2fe', 10) + rect(8, 108, 384, 34, '#86efac', 8) + [60, 130, 200, 270, 340].map(function (x, i) { return roundTree(x, 58, 26, ['#22c55e', '#f59e0b', '#ea580c'][i % 3]); }).join('');
    } else if (id === 'desert') {
      s = rect(8, 8, 384, 134, '#fef3c7', 10) + path('M8,112Q90,92 180,110Q280,126 392,102V142H8Z', '#fbbf24') + oval(335, 36, 17, 17, '#f97316') +
        (zone === 'tropical' ? path('M120,108V50M120,82H102V64M120,74H138V58', 'none', '#15803d', 11) : [110, 250].map(function (x) { return path('M' + x + ',110L' + (x - 14) + ',92M' + x + ',110V88M' + x + ',110L' + (x + 14) + ',93', 'none', '#7c6f28', 4); }).join(''));
    } else {   // both grasslands; only the savanna has scattered trees
      s = rect(8, 8, 384, 134, '#fef9c3', 10) + rect(8, 108, 384, 34, '#bef264', 8) + grass([24, 60, 150, 190, 300, 366]) +
        (id === 'savanna' ? oval(345, 34, 16, 16, '#eab308') + rect(116, 58, 8, 52, '#78350f') + oval(120, 54, 40, 13, '#4d7c0f') + rect(256, 72, 6, 38, '#78350f') + oval(259, 70, 28, 9, '#4d7c0f')
          : oval(250, 84, 28, 16, '#92400e', '#451a03') + oval(218, 88, 11, 10, '#78350f', '#451a03') + path('M234,98V110M266,98V110', 'none', '#451a03', 6));
    }
    return s;
  }


  /** Temperature on a scale from −20 to 35 °C, rain on a scale from 0 to 3,000 mm; the plants show only after the guess. */
  var TX = function (t) { return 30 + (t + 20) / 55 * 340; }, RX = function (r) { return 30 + r / 3000 * 340; };
  function meter(y, x, cls, color) {
    return rect(30, y, 340, 14, '#e2e8f0', 4) + '<rect class="' + cls + '" x="30" y="' + y + '" width="' + (x - 30).toFixed(1) + '" height="14" rx="4" fill="' + color + '"/>';
  }
  function drawCard(c, open) {
    return back(314) + text(200, 30, 'Trung bình ' + vi(c.temp) + ' °C', 'Average ' + en(c.temp) + ' °C', '#b91c1c') + meter(60, TX(c.temp), 'temp', '#ef4444') +
      text(200, 100, 'Mưa ' + vi(c.rain) + ' mm mỗi năm', 'Rain ' + en(c.rain) + ' mm a year', '#0369a1') + meter(130, RX(c.rain), 'rain', '#0ea5e9') +
      '<g transform="translate(0,156)">' + landScene(c.result, c.zone, open) + '</g>';
  }

  /** Arctic fox from the side: round body, short legs, small round ears, bushy tail. */
  function arcticFox() {
    var fur = '#f8fafc', dark = '#475569';
    return path('M36,2Q58,-34 78,-14Q88,10 58,22Q40,26 32,14Z', fur, dark, 3) + [-18, -4, 20, 34].map(function (x) { return path('M' + x + ',20V36', 'none', dark, 11) + path('M' + x + ',20V36', 'none', fur, 6); }).join('') + oval(8, 6, 40, 24, fur, dark) +
      oval(-36, -28, 7, 8, fur, dark) + oval(-20, -28, 7, 8, fur, dark) + path('M-74,2Q-56,-8 -48,-20Q-28,-32 -12,-18Q-4,0 -20,10Q-44,16 -74,2Z', fur, dark, 3) + oval(-42, -8, 3, 4, '#0f172a') + oval(-73, 1, 5, 4, '#0f172a');
  }
  function fennec() {
    var fur = '#fcd9a0', dark = '#b45309';
    return path('M-26,-14L-54,-62Q-20,-58 -6,-24Z', fur, dark, 3) + path('M26,-14L54,-62Q20,-58 6,-24Z', fur, dark, 3) + path('M-26,-24L-42,-50Q-24,-46 -14,-28Z', '#fda4af') + path('M26,-24L42,-50Q24,-46 14,-28Z', '#fda4af') +
      path('M-32,-6Q-30,-28 0,-28Q30,-28 32,-6Q22,22 0,32Q-22,22 -32,-6Z', fur, dark, 3) + oval(-13, -4, 4, 5, '#0f172a') + oval(13, -4, 4, 5, '#0f172a') + oval(0, 21, 6, 4, '#0f172a');
  }
  var LIFE_ART = {
    'big-ears': function () { return at(102, 104, 1.05, fennec()); },
    'small-ears': function () { return at(100, 88, 1.05, arcticFox()); },
    evergreen: function () { return rect(94, 84, 16, 66, '#78350f') + oval(102, 62, 60, 34, '#16a34a', '#14532d') + [[62, 60], [92, 46], [122, 62], [92, 76], [144, 66]].map(function (p) { return oval(p[0], p[1], 13, 8, '#4ade80', '#166534'); }).join('') + path('M150,118Q160,110 168,120Q158,128 150,118Z', '#ca8a04', '#854d0e', 1.5); },
    cushion: function () { return rect(14, 126, 176, 30, '#a8a29e', 4) + path('M36,128Q44,96 102,94Q160,96 168,128Z', '#65a30d', '#3f6212', 3) + [52, 68, 84, 100, 116, 132, 148].map(function (x, i) { return oval(x, 116 - (i % 2) * 8, 6, 5, '#f9a8d4', '#be185d'); }).join(''); },
    orchid: function () { return path('M16,96Q90,82 188,92', 'none', '#78350f', 16) + path('M92,94Q86,120 96,146M104,94Q106,122 100,140M114,94Q124,116 122,144', 'none', '#cbd5e1', 5) + path('M100,86Q66,72 58,48Q92,54 104,84Z', '#16a34a', '#14532d', 2) + path('M106,86Q112,50 148,34', 'none', '#15803d', 4) + [[150, 36], [130, 48]].map(function (p) { return [0, 72, 144, 216, 288].map(function (a) { var g = a * Math.PI / 180; return oval((p[0] + 9 * Math.cos(g)).toFixed(1), (p[1] + 9 * Math.sin(g)).toFixed(1), 6, 6, '#e879f9', '#a21caf'); }).join('') + oval(p[0], p[1], 4, 4, '#facc15'); }).join(''); },
    'dry-seeds': function () { return path('M64,112Q30,120 22,82Q18,58 34,46', 'none', '#b45309', 5) + oval(34, 44, 8, 11, '#78350f') + oval(92, 100, 34, 28, '#e7b36a', '#92400e') + oval(130, 78, 23, 18, '#e7b36a', '#92400e') + oval(118, 58, 8, 11, '#fecaca', '#92400e') + oval(137, 74, 4, 5, '#0f172a') + path('M76,124L64,140H100M124,104L136,116', 'none', '#92400e', 6) + [[156, 140], [168, 134], [174, 144]].map(function (p) { return oval(p[0], p[1], 6, 4, '#a16207', '#713f12'); }).join(''); }
  };
  var HOME_ART = {
    desert: function () { return rect(206, 12, 184, 146, '#fef3c7', 10) + path('M206,122Q250,96 298,118Q346,138 390,108V158H206Z', '#fbbf24') + oval(350, 46, 18, 18, '#f97316') + path('M264,122V62M264,96H244V76M264,86H284V68', 'none', '#15803d', 11); },
    tundra: function () { return rect(206, 12, 184, 146, '#e0f2fe', 10) + rect(206, 112, 184, 18, '#a8a29e') + rect(206, 130, 184, 28, '#bae6fd') + [232, 272, 314, 358].map(function (x, i) { return oval(x, 112, 20, 6, i % 2 ? '#84cc16' : '#a3a635'); }).join('') + [[236, 40], [284, 66], [330, 38], [366, 74]].map(function (p) { return oval(p[0], p[1], 4, 4, '#94a3b8'); }).join(''); },
    'tropical-rainforest': function () { return rect(206, 12, 184, 146, '#bae6fd', 10) + rect(206, 132, 184, 26, '#15803d') + [236, 298, 360].map(function (x) { return rect(x - 5, 60, 10, 74, '#78350f') + oval(x, 56, 27, 24, '#16a34a', '#14532d'); }).join('') + [267, 329].map(function (x) { return rect(x - 4, 100, 8, 34, '#78350f') + oval(x, 98, 20, 15, '#4ade80', '#14532d'); }).join('') + path('M252,20L247,32M314,20L309,32M374,20L369,32', 'none', '#0284c7', 3); }
  };
  function drawLife(c, open) {
    var home = HOME[c.result];
    return back(226) + rect(10, 12, 184, 146, '#ffffff', 10) + LIFE_ART[c.id]() +
      (open ? '<g class="home" data-home="' + c.result + '">' + HOME_ART[c.result]() + '</g>' + text(200, 188, home.vi, home.en) : rect(206, 12, 184, 146, '#e2e8f0', 10) + text(298, 98, '?', '?', '#64748b', 40));
  }

  var SEA_ART = {   // (0,0) is the middle of a swimmer, or the foot of an animal on the sea floor
    whale: path('M-44,2Q-46,-14 -26,-15Q14,-16 40,-3L56,-14Q58,0 56,10L40,3Q10,14 -20,12Q-44,12 -44,2Z', '#94a3b8', '#e2e8f0', 2) + oval(-24, 2, 2.5, 2.5, '#0f172a'),
    eggs: [[-30, -6], [-16, 8], [-4, -8], [10, 6], [24, -5], [36, 8]].map(function (p) { return oval(p[0], p[1], 6, 6, '#fef08a', '#a16207') + oval(p[0], p[1], 2, 2, '#a16207'); }).join(''),
    tubeworm: [-14, 0, 14].map(function (x, i) { var h = 6 + i % 2 * 3; return path('M' + x + ',0V' + (-h), 'none', '#64748b', 9) + path('M' + x + ',0V' + (-h), 'none', '#f8fafc', 5) + path('M' + x + ',' + (-h - 1) + 'V' + (-h - 4), 'none', '#ef4444', 7); }).join(''),
    lanternfish: path('M18,0L32,-9V9Z', '#64748b', '#e2e8f0', 1.5) + oval(0, 0, 21, 10, '#64748b', '#e2e8f0') + oval(-11, -3, 3.5, 3.5, '#f8fafc') + [-8, 0, 8].map(function (x) { return oval(x, 5, 2.2, 2.2, '#67e8f9'); }).join(''),
    cucumber: oval(0, -8, 26, 9, '#c084fc', '#6b21a8') + [-16, -8, 0, 8, 16].map(function (x) { return path('M' + x + ',-15V-20', 'none', '#c084fc', 3); }).join(''),
    flying: path('M-4,-2L14,-24L18,-2Z', '#93c5fd', '#1e3a8a', 1.5) + path('M20,0L34,-9V9Z', '#3b82f6', '#1e3a8a', 1.5) + oval(0, 0, 23, 7, '#3b82f6', '#1e3a8a') + oval(-13, -1, 2, 2, '#f8fafc')
  };
  /** The floor rises from right to left, so an animal of the sea floor stands on it at its own depth. */
  function floorX(y) { return 112 + (y - 144) / 64 * 278; }
  function drawSea(c, open) {
    function mark(ty, v, e) { return text(104, ty, v, e, '#334155', 22, 'end'); }
    var y = yOf(c.depth), x = c.result === 'bottom' ? floorX(y) : 250, art = SEA_ART[c.id], name = LAYER[c.result];
    return back(300) + '<g transform="translate(0,76)">' + rect(112, 12, 278, 66, '#bae6fd') + rect(112, 78, 278, 66, '#0284c7') + rect(112, 144, 278, 72, '#082f49') + path('M112,144L390,208V216H112Z', '#57534e') +
      mark(30, '0 m', '0 m') + mark(85, '200 m', '200 m') + mark(142, '1 500 m', '1,500 m') + (open ? '<g class="there" data-x="' + x.toFixed(1) + '" data-y="' + y.toFixed(1) + '">' + at(x, y, 1, art) + '</g>' : '') + '</g>' +
      (open ? text(246, 30, name.vi, name.en) : at(180, c.result === 'bottom' ? 60 : 44, 1.6, art) + text(320, 56, '?', '?', '#64748b', 34));
  }

  var GAMES = {
    card: { task: 'rainforest', list: CARD, draw: drawCard, height: 314, labels: LAND, tab: q('Đọc thẻ khí hậu', 'Read a climate card'), pickCase: q('Chọn thẻ', 'Pick a card'),
      note: q('Các thẻ là nơi giả sử. Vạch đỏ đo từ −20 °C đến 35 °C, vạch xanh đo từ 0 đến 3 000 mm.', 'The cards are made-up places. The red bar runs from −20 °C to 35 °C, the blue one from 0 to 3,000 mm.'),
      alt: q('Thẻ khí hậu có thanh nhiệt độ và thanh lượng mưa; đoán xong mới hiện cây cối', 'A climate card with a temperature bar and a rain bar; the plants show only after the guess') },
    life: { task: 'extreme', list: LIFE, draw: drawLife, height: 226, labels: HOME, tab: q('Ai sống ở đâu?', 'Who lives where?'), pickCase: q('Chọn sinh vật', 'Pick a living thing'),
      note: q('Con nghĩ xem đặc điểm ấy giúp gì: giữ nhiệt, toả nhiệt hay giữ nước.', 'Think what the feature is for: keeping heat, losing heat or saving water.'),
      alt: q('Hình một sinh vật và một ô trống; đoán xong mới hiện nơi sống', 'A living thing beside an empty box; its home shows only after the guess') },
    sea: { task: 'marine', list: SEA, draw: drawSea, height: 300, labels: LAYER, tab: q('Tầng biển nào?', 'Which sea layer?'), pickCase: q('Chọn con vật', 'Pick an animal'),
      note: q('Ba tầng vẽ cao bằng nhau cho dễ nhìn. Hình không theo tỉ lệ thật.', 'The three layers are drawn equally tall so they are easy to see. The picture is not to scale.'),
      alt: q('Ba tầng nước biển có vạch 0 m, 200 m và 1 500 m; đoán xong con vật mới về đúng chỗ', 'Three sea layers with marks at 0 m, 200 m and 1,500 m; the animal takes its place only after the guess') }
  };

  function biomeTrek(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-biosphere-w', '.b8bi .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8bi .wk-seg{flex-wrap:wrap}.b8bi .wk-seg button{min-height:46px;min-width:48px}.b8bi .wk-group{margin-top:.6rem}');
    var wrap = h('div.b8bi'), redraw = [], mode = 'card';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.height || 250, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg, h('p.muted', { 'data-role': 'note-' + key }, [bi(g.note)])]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  biomeTrek.model = { BIOMES: BIOMES, MAX_DEPTH: MAX_DEPTH, biomeOf: biomeOf, marineZone: marineZone, yOf: yOf, marks: marks, CARD: CARD, LIFE: LIFE, SEA: SEA, NEED: NEED };
  KL.registerWidget('b8-biosphere/biome-trek', biomeTrek);
})(typeof window === 'undefined' ? globalThis : window);
