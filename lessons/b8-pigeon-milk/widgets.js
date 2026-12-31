/*
 * Interactive exploration for b8-pigeon-milk:
 * - Game 1: Chim non lớn mau hơn hay chậm hơn? (Do chicks grow faster or slower?)
 * - Game 2: Dấu này nói gì? (What does this clue tell?)
 * Pure SVG drawings + KL.ui.h controls, zero leaked answers before first guess.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', SLATE = '#64748b',
    BIRD = '#94a3b8', BIRD_STROKE = '#64748b',
    CROP = '#fbcfe8', CROP_STROKE = '#db2777',
    MILK = '#fef08a', MILK_STROKE = '#ca8a04',
    GRAIN = '#92400e',
    CHICK = '#fef3c7', CHICK_STROKE = '#d97706',
    NEST = '#b45309', NEST_STROKE = '#78350f',
    BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|m|ngày|con|trứng|lần|phút|câu|nhóm|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|m|days?|chicks?|eggs?|times?|min|cases?|groups?|%)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' + (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4); }

  /* Pigeon: slate-grey body, round head, short beak, optional pink crop pouch */
  function pigeon(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (26 * k) + '" ry="' + (16 * k) + '" fill="' + BIRD + '" stroke="' + BIRD_STROKE + '" stroke-width="2"/>' +
      path('M' + (cx - 22 * k * dir) + ',' + (cy + 2 * k) + ' L' + (cx - 38 * k * dir) + ',' + (cy + 10 * k) + ' L' + (cx - 30 * k * dir) + ',' + (cy - 4 * k) + ' Z', BIRD_STROKE, 1.8, BIRD) +
      dot(cx + 18 * k * dir, cy - 16 * k, 11 * k, BIRD, BIRD_STROKE) +
      path('M' + (cx + 28 * k * dir) + ',' + (cy - 17 * k) + ' L' + (cx + 37 * k * dir) + ',' + (cy - 14 * k) + ' L' + (cx + 27 * k * dir) + ',' + (cy - 12 * k) + ' Z', '#78350f', 1.4, '#f59e0b') +
      dot(cx + 21 * k * dir, cy - 18 * k, 2.2 * k, INK);
    if (o.crop) {
      out += '<ellipse cx="' + (cx + 16 * k * dir) + '" cy="' + (cy - 2 * k) + '" rx="' + (10 * k) + '" ry="' + (11 * k) + '" fill="' + CROP + '" stroke="' + CROP_STROKE + '" stroke-width="1.8"/>' +
        dot(cx + 14 * k * dir, cy - 4 * k, 3 * k, MILK, MILK_STROKE) +
        dot(cx + 19 * k * dir, cy + 1 * k, 3 * k, MILK, MILK_STROKE);
    }
    return out;
  }

  /* Featherless pale-yellow chick */
  function chick(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var out = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (14 * k) + '" ry="' + (10 * k) + '" fill="' + CHICK + '" stroke="' + CHICK_STROKE + '" stroke-width="1.8"/>' +
      dot(cx + 10 * k, cy - 9 * k, 7.5 * k, CHICK, CHICK_STROKE) +
      path('M' + (cx + 16 * k) + ',' + (cy - 10 * k) + ' L' + (cx + 22 * k) + ',' + (cy - 8 * k) + ' L' + (cx + 16 * k) + ',' + (cy - 6 * k) + ' Z', '#b45309', 1.2, '#f59e0b') +
      dot(cx + 12 * k, cy - 10 * k, 1.6 * k, INK);
    if (o.fullCrop) {
      out += '<ellipse cx="' + (cx + 9 * k) + '" cy="' + (cy + 1 * k) + '" rx="' + (7 * k) + '" ry="' + (6.5 * k) + '" fill="' + CROP + '" stroke="' + CROP_STROKE + '" stroke-width="1.6"/>' +
        dot(cx + 9 * k, cy + 1 * k, 2.5 * k, MILK, MILK_STROKE);
    }
    return out;
  }

  /* Brown straw ring nest */
  function nest(cx, cy, s) {
    var k = s || 1;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (38 * k) + '" ry="' + (13 * k) + '" fill="' + NEST + '" stroke="' + NEST_STROKE + '" stroke-width="2"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy - 2 * k) + '" rx="' + (28 * k) + '" ry="' + (8 * k) + '" fill="#fef3c7" stroke="' + NEST_STROKE + '" stroke-width="1.4"/>' +
      path('M' + (cx - 32 * k) + ',' + (cy + 4 * k) + ' Q' + cx + ',' + (cy + 12 * k) + ' ' + (cx + 32 * k) + ',' + (cy + 4 * k), '#fde68a', 1.4);
  }

  /* Standalone crop pouch diagram (mode: 'milk', 'mix', 'grain') */
  function crop(cx, cy, s, mode) {
    var k = s || 1;
    var out = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (22 * k) + '" ry="' + (26 * k) + '" fill="' + CROP + '" stroke="' + CROP_STROKE + '" stroke-width="2.2"/>';
    if (mode === 'milk') {
      out += dot(cx - 6 * k, cy - 6 * k, 5 * k, MILK, MILK_STROKE) +
        dot(cx + 7 * k, cy - 3 * k, 5 * k, MILK, MILK_STROKE) +
        dot(cx - 3 * k, cy + 8 * k, 5 * k, MILK, MILK_STROKE) +
        dot(cx + 8 * k, cy + 9 * k, 4.5 * k, MILK, MILK_STROKE);
    } else if (mode === 'mix') {
      out += dot(cx - 7 * k, cy - 6 * k, 5 * k, MILK, MILK_STROKE) +
        dot(cx + 6 * k, cy + 6 * k, 5 * k, MILK, MILK_STROKE) +
        dot(cx + 6 * k, cy - 6 * k, 4 * k, GRAIN) +
        dot(cx - 6 * k, cy + 8 * k, 4 * k, GRAIN);
    } else {
      out += dot(cx - 7 * k, cy - 7 * k, 4.2 * k, GRAIN) +
        dot(cx + 6 * k, cy - 5 * k, 4.2 * k, GRAIN) +
        dot(cx - 5 * k, cy + 7 * k, 4.2 * k, GRAIN) +
        dot(cx + 7 * k, cy + 8 * k, 4.2 * k, GRAIN);
    }
    return out;
  }

  function g1Scene(id) {
    var bg = rect(22, 24, 156, 134, '#f8fafc', SLATE, 1.6, 10);
    if (id === 'one') {
      return bg + nest(100, 118, 1.15) + chick(96, 106, 1.05, { fullCrop: true });
    }
    if (id === 'weigher') {
      return bg + rect(42, 112, 116, 26, '#e2e8f0', SLATE, 1.8, 6) +
        chick(78, 98, 0.78) + chick(118, 98, 0.78) +
        dot(100, 52, 12, '#cbd5e1', SLATE) +
        path('M82,76 Q100,64 118,76', SLATE, 2.2);
    }
    if (id === 'paint') {
      return bg + rect(44, 40, 112, 102, '#ffffff', SLATE, 2, 6) +
        rect(54, 52, 40, 78, '#bae6fd', '#0284c7', 1.6, 3) +
        rect(104, 52, 40, 78, '#ffffff', SLATE, 1.6, 3);
    }
    if (id === 'three') {
      return bg + nest(100, 120, 1.25) +
        chick(70, 108, 0.75) + chick(100, 102, 0.75) + chick(126, 108, 0.75);
    }
    if (id === 'half') {
      return bg + rect(40, 88, 120, 48, '#fefce8', '#ca8a04', 1.8, 8) +
        dot(66, 114, 4.5, GRAIN) + dot(80, 118, 4.5, GRAIN) + dot(94, 112, 4.5, GRAIN) +
        path('M100,90 V134', SLATE, 1.8, 'none', ' stroke-dasharray="4 3"');
    }
    return bg + nest(100, 120, 1.2) + chick(80, 106, 0.92) + chick(116, 106, 0.92) +
      rect(64, 38, 72, 34, '#ffffff', BLUE, 1.8, 6) +
      path('M64,50 H136', BLUE, 1.6);
  }

  function g2Scene(id) {
    var bg = rect(22, 24, 156, 134, '#f8fafc', SLATE, 1.6, 10);
    if (id === 'swollen') {
      return bg + nest(100, 120, 1.15) + chick(94, 102, 1.2, { fullCrop: true });
    }
    if (id === 'daydad') {
      return bg + dot(52, 48, 11, '#fde047', '#ca8a04') +
        nest(106, 122, 1.15) + pigeon(104, 104, 0.95);
    }
    if (id === 'deepbeak') {
      return bg + pigeon(74, 96, 0.9, { crop: true }) + chick(126, 104, 0.85);
    }
    if (id === 'twigs') {
      return bg + pigeon(86, 86, 0.95) +
        path('M118,74 L152,82 M122,78 L148,70', NEST, 2.8);
    }
    if (id === 'twoeggs') {
      return bg + nest(100, 112, 1.25) +
        '<ellipse cx="88" cy="104" rx="11" ry="14" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.8"/>' +
        '<ellipse cx="114" cy="104" rx="11" ry="14" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.8"/>';
    }
    return bg + rect(44, 114, 112, 28, '#bae6fd', '#0284c7', 1.8, 6) +
      pigeon(88, 92, 0.95);
  }

  var G1_OPTS = [
    q('Nặng hơn 100 g', 'Heavier than 100 g'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhẹ hơn 100 g', 'Lighter than 100 g')
  ];

  var GAMES = [
    {
      id: 'grow', task: 'b8bs-t1',
      name: q('Chim non lớn mau hơn hay chậm hơn?', 'Do chicks grow faster or slower?'),
      rule: q('Tổ mẫu giả sử: có 2 chim non, cả cha và mẹ cùng mớm, sau 5 ngày mỗi con nặng 100 g. Đoán đúng ngay lần đầu 4 câu.',
        'Supposed model nest: 2 chicks, both parents feed, each reaches 100 g at 5 days. Get 4 cases right on the first guess.'),
      cases: [
        {
          id: 'one', label: q('Chỉ 1 con', 'Only 1 chick'),
          ask: q('Giả sử tổ đó chỉ nở 1 chim non nên cả cha lẫn mẹ dồn thức ăn cho một con. Sau 5 ngày, con này nặng ra sao?',
            'Suppose the nest hatches only 1 chick so both parents feed it alone. After 5 days, how heavy is it?'),
          opts: G1_OPTS, answer: 0, result: q('Khoảng 125 g', 'About 125 g'),
          why: q('Giả sử đạt khoảng 125 g: cả cha và mẹ dồn phần sữa diều cho một con nên nó lớn mau hơn.',
            'Supposedly about 125 g: both parents devote their crop milk to one chick so it grows faster.')
        },
        {
          id: 'weigher', label: q('Đổi người cân', 'New weigher'),
          ask: q('Giả sử đổi người cầm cân đo khối lượng chim non vào ngày thứ 5. Mỗi chim non nặng ra sao?',
            'Suppose a different person holds the scale on day 5. How heavy is each chick?'),
          opts: G1_OPTS, answer: 1, result: q('Khoảng 100 g', 'About 100 g'),
          why: q('Giả sử vẫn khoảng 100 g: ai cầm cân không làm thay đổi lượng thức ăn chim non nhận được.',
            'Supposedly still about 100 g: who holds the scale does not change how much food chicks get.')
        },
        {
          id: 'paint', label: q('Sơn lại cửa', 'Painted door'),
          ask: q('Giả sử trước khi chim đẻ trứng, chủ nhà sơn cửa chuồng sang màu khác. Sau 5 ngày, mỗi chim non nặng ra sao?',
            'Suppose before egg-laying, the owner paints the coop door a new colour. After 5 days, how heavy is each chick?'),
          opts: G1_OPTS, answer: 1, result: q('Khoảng 100 g', 'About 100 g'),
          why: q('Giả sử vẫn khoảng 100 g: màu sơn cửa có từ trước khi ấp không đổi thức ăn trong diều cha mẹ.',
            'Supposedly still about 100 g: door colour painted before incubation does not change parents\' food.')
        },
        {
          id: 'three', label: q('Tổ 3 con', '3 chicks'),
          ask: q('Giả sử tổ có thêm 1 chim non nữa thành 3 con cùng chia phần mớm của cha mẹ. Sau 5 ngày, mỗi con nặng ra sao?',
            'Suppose a 3rd chick is added so 3 chicks share the parents\' feedings. After 5 days, how heavy is each?'),
          opts: G1_OPTS, answer: 2, result: q('Khoảng 75 g', 'About 75 g'),
          why: q('Giả sử khoảng 75 g: lượng sữa diều phải chia ba nên phần mỗi con ít hơn và lớn chậm hơn.',
            'Supposedly about 75 g: crop milk is split three ways, so each chick gets less and grows slower.')
        },
        {
          id: 'half', label: q('Hạt giảm nửa', 'Half the grain'),
          ask: q('Giả sử lượng hạt chim cha mẹ kiếm được mỗi ngày giảm đi một nửa. Sau 5 ngày, mỗi chim non nặng ra sao?',
            'Suppose the parents\' daily grain supply drops by half. After 5 days, how heavy is each chick?'),
          opts: G1_OPTS, answer: 2, result: q('Khoảng 75 g', 'About 75 g'),
          why: q('Giả sử khoảng 75 g: cha mẹ ăn ít hạt đi nên tạo được ít sữa diều hơn để mớm con.',
            'Supposedly about 75 g: eating less grain leaves parents with less crop milk to feed chicks.')
        },
        {
          id: 'seven', label: q('Cân ngày 7', 'Day 7 weigh-in'),
          ask: q('Giả sử giữ nguyên 2 con nhưng đợi tới ngày thứ 7 mới cân thay vì ngày thứ 5. Mỗi chim non nặng ra sao?',
            'Suppose 2 chicks stay the same, but you weigh them on day 7 instead of day 5. How heavy is each?'),
          opts: G1_OPTS, answer: 0, result: q('Khoảng 140 g', 'About 140 g'),
          why: q('Giả sử khoảng 140 g: có thêm 2 ngày được cha mẹ mớm đều nên chim non tiếp tục tăng cân.',
            'Supposedly about 140 g: 2 extra days of feeding let the chicks keep gaining weight.')
        }
      ]
    },
    {
      id: 'clues', task: 'b8bs-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Mỗi câu có một dấu hiệu ngoài đời. Chọn lời giải thích khớp nhất; đúng ngay lần đầu 4 câu.',
        'Each case shows a real clue. Pick the best match; get 4 cases right on the first guess.'),
      cases: [
        {
          id: 'swollen', label: q('Cổ phồng tròn', 'Swollen neck'),
          ask: q('Nhìn cổ chim non thấy phồng tròn lên sau khi chim cha mẹ ghé tổ. Dấu này nói gì?',
            'A chick\'s neck looks round and swollen right after a parent visits. What does this show?'),
          opts: [
            q('Chim non đang bị sưng cổ do gió lạnh lùa vào', 'The chick has a swollen throat from cold wind'),
            q('Chim non sắp mọc đủ lông cánh để tập bay ngay', 'The chick is about to sprout wing feathers to fly'),
            q('Diều ở trước cổ chim non vừa nhận đầy thức ăn', 'The crop at its front neck is full of fresh food')
          ],
          answer: 2, badge: q('Diều no đầy', 'Crop is full'),
          why: q('Diều nằm ngay trước cổ chim non, nên khi vừa được mớm no ta thấy cổ nó phồng tròn rõ.',
            'The crop sits right at the front of the neck, so it bulges visibly after a full feeding.')
        },
        {
          id: 'daydad', label: q('Chim cha ấp', 'Father on eggs'),
          ask: q('Ban ngày thấy chim trống nằm ấp trứng trong ổ còn chim mái đi kiếm hạt. Dấu này nói gì?',
            'By day, the male sits on the eggs while the female forages for grain. What does this show?'),
          opts: [
            q('Chim cha và chim mẹ thay phiên nhau ấp trứng', 'Father and mother take turns incubating eggs'),
            q('Chim mái đã bỏ tổ đi nơi khác không quay về', 'The mother abandoned the nest for good'),
            q('Chim trống chỉ ngồi giữ tổ chứ không làm ấm trứng', 'The father guards the nest without warming eggs')
          ],
          answer: 0, badge: q('Thay phiên ấp', 'Shared incubation'),
          why: q('Ở bồ câu, cả cha và mẹ đều góp sức: thường chim cha ấp ban ngày còn chim mẹ ấp ban đêm.',
            'In pigeons, both parents share incubation: typically the father sits by day and the mother by night.')
        },
        {
          id: 'deepbeak', label: q('Thò sâu mỏ', 'Deep beak'),
          ask: q('Chim non thò sâu mỏ vào tận trong miệng chim mẹ khi được mớm. Dấu này nói gì?',
            'A chick pushes its beak deep inside the parent\'s mouth during feeding. What does this show?'),
          opts: [
            q('Chim non đang ăn thức ăn chim mẹ ợ từ diều lên', 'The chick eats food regurgitated from the crop'),
            q('Chim non đang cắn nhẹ để đánh thức chim mẹ dậy', 'The chick nibbles to wake the parent up'),
            q('Chim non đang tìm hạt khô còn dính quanh mỏ mẹ', 'The chick searches for dry seeds on the beak')
          ],
          answer: 0, badge: q('Ăn từ diều', 'Fed from crop'),
          why: q('Chim cha mẹ ợ sữa diều từ diều lên họng, nên chim non thò mỏ vào để nhận trực tiếp.',
            'Parents bring crop milk up from the crop into the throat, so chicks reach in to eat it.')
        },
        {
          id: 'twigs', label: q('Tha cọng rơm', 'Carries twigs'),
          ask: q('Chim trống tha từng cọng rơm và que nhỏ mang về một bậu cửa cao. Dấu này nói gì?',
            'A male pigeon carries straw and small twigs back to a high ledge. What does this show?'),
          opts: [
            q('Chim trống gom rơm khô về làm thức ăn dự trữ', 'The male stores dry straw as winter food'),
            q('Đôi chim đang góp vật liệu để dựng tổ đẻ trứng', 'The pair is building a nest to lay eggs'),
            q('Chim trống dọn sạch sân vì không thích cọng khô', 'The male tidies the yard because it dislikes twigs')
          ],
          answer: 1, badge: q('Đang làm tổ', 'Building a nest'),
          why: q('Trước khi đẻ, chim trống hay tha que và cọng rơm lên bậu cao để đôi chim kết thành tổ.',
            'Before laying eggs, the male brings twigs and straw to a high ledge so the pair can build a nest.')
        },
        {
          id: 'twoeggs', label: q('Ổ 2 trứng', '2-egg clutch'),
          ask: q('Một ổ bồ câu thường chỉ có 2 quả trứng, ít hơn nhiều so với ổ gà. Dấu này nói gì?',
            'A pigeon nest usually holds only 2 eggs, far fewer than a hen\'s. What does this show?'),
          opts: [
            q('Bồ câu không biết cách ấp quá 2 quả trứng một lúc', 'Pigeons cannot warm more than 2 eggs at once'),
            q('Ít con giúp cha mẹ đủ sức tạo sữa diều mớm kịp', 'Few chicks let parents make enough crop milk'),
            q('Trứng bồ câu to bằng trứng gà nên tổ không chứa nổi', 'Pigeon eggs are hen-sized and fill the nest')
          ],
          answer: 1, badge: q('Đủ sức mớm', 'Parents keep up'),
          why: q('Chim non bồ câu hoàn toàn trông vào cha mẹ mớm sữa diều, nên ít con giúp cả hai nuôi nổi.',
            'Pigeon chicks depend wholly on parents\' crop milk, so a small clutch lets both parents keep up.')
        },
        {
          id: 'drink', label: q('Nhúng mỏ uống', 'Beak in water'),
          ask: q('Bồ câu nhúng mỏ xuống nước rồi giữ yên đầu uống một mạch, không ngửa cổ. Dấu này nói gì?',
            'A pigeon dips its beak in water and drinks steadily without tipping its head back. What does this show?'),
          opts: [
            q('Bồ câu đang ngậm nước để mang về tưới mát cho tổ', 'It holds water to sprinkle onto the nest'),
            q('Bồ câu chỉ rửa sạch bụi bám ở đầu mỏ rồi thôi', 'It is only rinsing dust off its beak tip'),
            q('Bồ câu hút nước thẳng vào họng như dùng ống hút', 'It sucks water straight up like using a straw')
          ],
          answer: 2, badge: q('Hút liên tục', 'Sucks steadily'),
          why: q('Khác nhiều loài chim phải ngửa cổ nuốt từng ngụm, bồ câu hút nước liên tục qua mỏ.',
            'Unlike most birds that tip their heads back to swallow, pigeons suck water up continuously.')
        }
      ]
    }
  ];

  var NEED = 4;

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

  function drawSceneBody(gi, c, revealed) {
    var left = gi === 0 ? g1Scene(c.id) : g2Scene(c.id);
    var right = '';
    if (!revealed) {
      right = rect(206, 24, 170, 134, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
        same(291, 102, '?', RED, 40) +
        lab(291, 196, 'đoán trước', 'guess first', SLATE);
    } else if (gi === 0) {
      var col = c.answer === 0 ? GREEN : (c.answer === 1 ? BLUE : AMBER);
      var fill = c.answer === 0 ? '#dcfce7' : (c.answer === 1 ? '#dbeafe' : '#fef3c7');
      var sc = c.answer === 0 ? 1.25 : (c.answer === 1 ? 1.0 : 0.78);
      right = rect(206, 24, 170, 134, fill, col, 2.2, 12, ' class="found"') +
        nest(291, 120, 1.05) + chick(286, 104, sc, { fullCrop: c.answer === 0 }) +
        lab(291, 196, c.result.vi, c.result.en, col);
    } else {
      right = rect(206, 24, 170, 134, '#dcfce7', GREEN, 2.2, 12, ' class="found"') +
        pigeon(286, 94, 1.05, { crop: true }) +
        lab(291, 196, c.badge.vi, c.badge.en, GREEN);
    }
    return '<rect width="400" height="230" rx="16" fill="#f1f5f9"/>' +
      left + go(180, 90, 200, 90, SLATE, 4) + right +
      lab(100, 196, c.label.vi, c.label.en, INK);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-pigeon-milk-w', '.b8bs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8bs .wk-seg{flex-wrap:wrap}.b8bs .wk-seg button{min-height:46px;min-width:48px}.b8bs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8bs'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 230, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
      },
      function (i) {
        var g = st.game, c = now();
        if (st.shown[g]) { st.shown[g].late = true; return; }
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
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      var c = now();
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = drawSceneBody(st.game, c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot,
      pigeon: pigeon, chick: chick, nest: nest, crop: crop
    }
  };
  KL.registerWidget('b8-pigeon-milk/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
