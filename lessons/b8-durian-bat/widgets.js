/* Widget for b8-durian-bat: (1) whether a made-up change to a baseline durian branch
 * (100 flowers, left natural, ~5 fruit left after two months) yields more, about the same,
 * or fewer fruit; (2) what six observations about durian flowers and nectar bats tell you
 * (Option A, B, or C). Every guess comes before its result; only the first guess counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (bông|trái|tháng|đêm|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (flowers?|fruits?|months?|nights?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', BARK = '#92400e', CREAM = '#fef3c7',
    POLLEN = '#eab308', BAT = '#78350f', NIGHT = '#1e293b', DURIAN = '#16a34a';

  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  function branchCluster(cx, y) {
    return rect(cx - 64, y, 128, 12, BARK, '#78350f', 1.4, 4) +
      path('M' + (cx - 18) + ',' + (y + 12) + ' V' + (y + 34) + ' M' + cx + ',' + (y + 12) + ' V' + (y + 38) + ' M' + (cx + 18) + ',' + (y + 12) + ' V' + (y + 34), '#78350f', 2) +
      dot(cx - 18, y + 40, 10, CREAM, '#ca8a04') + dot(cx, y + 44, 11, CREAM, '#ca8a04') + dot(cx + 18, y + 40, 10, CREAM, '#ca8a04') +
      dot(cx - 18, y + 48, 3, POLLEN) + dot(cx, y + 52, 3, POLLEN) + dot(cx + 18, y + 48, 3, POLLEN);
  }
  function batIcon(cx, cy, sc) {
    sc = sc || 1;
    var w = Math.round(28 * sc), h = Math.round(12 * sc);
    return path('M' + (cx - w) + ',' + cy + ' Q' + (cx - Math.round(w * 0.5)) + ',' + (cy - h) + ' ' + cx + ',' + cy +
      ' Q' + (cx + Math.round(w * 0.5)) + ',' + (cy - h) + ' ' + (cx + w) + ',' + cy +
      ' Q' + (cx + Math.round(w * 0.4)) + ',' + (cy + Math.round(h * 0.6)) + ' ' + cx + ',' + (cy + Math.round(h * 0.3)) +
      ' Q' + (cx - Math.round(w * 0.4)) + ',' + (cy + Math.round(h * 0.6)) + ' ' + (cx - w) + ',' + cy + ' Z', '#451a03', 1.4, ' fill="' + BAT + '"') +
      dot(cx, cy + 2, 3, POLLEN);
  }

  function setCasePic(kind) {
    var s = rect(18, 20, 166, 140, NIGHT, LINE, 1.6, 10) +
      '<circle cx="162" cy="40" r="9" fill="#fef08a"/>' +
      '<circle cx="166" cy="38" r="8" fill="' + NIGHT + '"/>' +
      branchCluster(100, 48);
    if (kind === 'brush') {
      s += path('M44,142 L92,102', '#d97706', 4) + dot(96, 98, 6, POLLEN);
    } else if (kind === 'ribbon') {
      s += rect(148, 44, 14, 24, '#ef4444', '#ffffff', 1.2, 3);
    } else if (kind === 'waterTime') {
      s += dot(64, 136, 7, '#38bdf8') + dot(82, 136, 7, '#38bdf8') + dot(134, 136, 8, '#facc15');
    } else if (kind === 'bagged') {
      s += rect(64, 62, 72, 54, '#e2e8f0', '#94a3b8', 1.6, 8, ' opacity="0.72"');
    } else if (kind === 'cutStigma') {
      s += crossMark(100, 104, 9);
    } else {
      s += batIcon(72, 128, 0.9) + batIcon(132, 122, 0.9);
    }
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'night') return rect(cx - 10, cy - 10, 20, 20, NIGHT, LINE, 1.3, 3) + dot(cx + 3, cy - 3, 4, '#fef08a');
    if (kind === 'daySun') return dot(cx, cy, 9, '#facc15', '#ca8a04');
    if (kind === 'wind') return path('M' + (cx - 10) + ',' + (cy - 3) + ' H' + (cx + 10) + ' M' + (cx - 8) + ',' + (cy + 4) + ' H' + (cx + 8), '#38bdf8', 2);
    if (kind === 'pollenFur') return dot(cx, cy, 9, BAT, '#451a03') + dot(cx - 3, cy + 2, 3, POLLEN) + dot(cx + 3, cy - 2, 3, POLLEN);
    if (kind === 'dirt') return dot(cx, cy, 9, '#94a3b8', LINE);
    if (kind === 'paint') return rect(cx - 9, cy - 9, 18, 18, '#fef08a', '#ca8a04', 1.3, 3);
    if (kind === 'openBranch') return rect(cx - 11, cy - 8, 22, 5, BARK) + dot(cx, cy + 4, 6, CREAM, '#ca8a04');
    if (kind === 'hide') return rect(cx - 10, cy - 10, 20, 20, '#15803d', LINE, 1.2, 3);
    if (kind === 'heavy') return dot(cx, cy + 2, 8, DURIAN, '#14532d');
    if (kind === 'crossTree') return dot(cx - 7, cy, 5, DURIAN) + dot(cx + 7, cy, 5, DURIAN) + path('M' + (cx - 3) + ',' + cy + ' H' + (cx + 3), POLLEN, 2.2);
    if (kind === 'lost') return path('M' + (cx - 7) + ',' + (cy - 5) + ' Q' + cx + ',' + (cy + 8) + ' ' + (cx + 7) + ',' + (cy - 5), SLATE, 2);
    if (kind === 'sleep') return rect(cx - 10, cy - 5, 20, 10, '#cbd5e1', LINE, 1.2, 2);
    if (kind === 'normalDrop') return dot(cx - 5, cy - 4, 4, CREAM, '#ca8a04') + dot(cx + 5, cy + 4, 5, DURIAN);
    if (kind === 'sickTree') return crossMark(cx, cy, 7);
    if (kind === 'otherFood') return dot(cx - 5, cy, 6, '#facc15', '#ca8a04') + dot(cx + 5, cy, 6, '#4ade80', GREEN);
    return dot(cx, cy, 8, '#cbd5e1', LINE);
  }

  /* ---------- Game 1: More or fewer fruit? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var SET_OPTS = [
    q('Nhiều hơn', 'More'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít hơn', 'Fewer')
  ];
  var SET_SHORT = [
    q('Nhiều hơn', 'More'),
    q('Vẫn thế', 'Unchanged'),
    q('Ít hơn', 'Fewer')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'set', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SET_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SET_CASES = [
    s1Case('d1', 'brush', 'Quét phấn', 'Hand brush', 0,
      q('Giả sử người lớn quét thêm phấn của cây hàng xóm lên các bông trên cành mẫu. Sau hai tháng số trái thế nào?',
        'Suppose an adult brushes pollen from a neighbouring tree onto the baseline branch. How does fruit set change?'),
      q('Giả sử tăng lên khoảng 12 trái: thêm nhiều bông nhận được hạt phấn từ cây khác.',
        'Supposed: rises to about 12 fruits—far more flowers receive pollen from another tree.')),
    s1Case('d2', 'ribbon', 'Buộc vải', 'Tie ribbon', 1,
      q('Giả sử chỉ buộc một dải vải nhỏ làm dấu ở đầu cành mẫu, không đụng vào hoa. Sau hai tháng số trái thế nào?',
        'Suppose you only tie a small cloth ribbon on the branch tip as a marker, leaving flowers untouched. Fruit set?'),
      q('Giả sử vẫn khoảng 5 trái: dải vải nhỏ không cản khách ghé hoa hay đổi sự thụ phấn.',
        'Supposed: stays around 5 fruits—a small marker ribbon does not change pollination.')),
    s1Case('d3', 'waterTime', 'Đổi tưới', 'Shift water', 1,
      q('Giả sử dời giờ tưới gốc từ chiều sang sáng sớm, lượng nước giữ nguyên như cũ. Số trái đậu thế nào?',
        'Suppose you shift root watering from afternoon to morning with the same water volume. Fruit set?'),
      q('Giả sử vẫn khoảng 5 trái: đổi giờ tưới gốc không đổi lượng khách ghé hoa ban đêm.',
        'Supposed: stays around 5 fruits—shifting watering time leaves night visits unchanged.')),
    s1Case('d4', 'bagged', 'Bọc cành', 'Bag branch', 2,
      q('Giả sử bọc kín cả cành mẫu suốt đêm bằng vải mỏng để không con nào vào được. Sau hai tháng số trái thế nào?',
        'Suppose you seal the whole baseline branch in fine cloth all night so no visitor enters. Fruit set?'),
      q('Giả sử gần như 0 trái: không có khách mang hạt phấn từ hoa khác tới đầu nhụy.',
        'Supposed: near 0 fruits—no visitor can carry pollen from other flowers to the stigma.')),
    s1Case('d5', 'cutStigma', 'Mất nhụy', 'No stigma', 2,
      q('Giả sử nửa số bông trên cành bị hỏng mất đầu nhụy trước khi mở. Sau hai tháng số trái thế nào?',
        'Suppose half the flowers on the branch lose their stigmas before opening. Fruit set?'),
      q('Giả sử tụt còn khoảng 2–3 trái: bông không có đầu nhụy thì không nhận được hạt phấn.',
        'Supposed: drops to about 2–3 fruits—flowers without stigmas cannot receive pollen.')),
    s1Case('d6', 'moreBats', 'Dơi ×2', '2× bats', 0,
      q('Giả sử đêm hoa nở rộ có dơi ăn mật ghé đông gấp đôi bình thường. Sau hai tháng số trái thế nào?',
        'Suppose twice as many nectar bats visit on peak bloom night. How does fruit set change?'),
      q('Giả sử tăng lên khoảng 9 trái: nhiều lượt dơi ghé giúp thêm nhiều bông được thụ phấn.',
        'Supposed: rises to about 9 fruits—extra bat visits pollinate more flowers.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    s2Case('s1', [
      ['daySun', 'Hoa sợ nắng gắt', 'Flower fears sun'],
      ['night', 'Khách đến ban đêm', 'Night visitors'],
      ['wind', 'Gió đêm làm rụng', 'Night wind did it']
    ], 1,
      q('Hoa sầu riêng mở lúc cuối chiều và tới nửa đêm nhị đã rụng gần hết. Dấu này nói gì?',
        'Durian flowers open in late afternoon and drop most stamens by midnight. What does this clue say?'),
      q('Hoa chỉ mở trọn trong buổi tối cho thấy khách giúp thụ phấn của hoa hoạt động ban đêm.',
        'Opening only through evening hours shows the flower’s pollinators visit at night.')),
    s2Case('s2', [
      ['dirt', 'Lông dính bụi đất', 'Dust on bat fur'],
      ['paint', 'Lông đổi màu vàng', 'Fur turned yellow'],
      ['pollenFur', 'Dơi chở hạt phấn', 'Carrying pollen']
    ], 2,
      q('Lông ở đầu và ngực con dơi ăn mật sau khi ghé hoa dính đầy lớp bột vàng. Dấu này nói gì?',
        'Fur on a nectar bat’s head and chest is dusted with yellow powder after visiting flowers. What does this clue say?'),
      q('Lớp bột vàng là hạt phấn bám vào lông khi dơi chúi đầu liếm mật.',
        'The yellow powder is pollen picked up on the bat’s fur while licking nectar.')),
    s2Case('s3', [
      ['hide', 'Hoa cần bóng mát', 'Flower needs shade'],
      ['heavy', 'Cành to nhiều mật', 'Big limb, more nectar'],
      ['openBranch', 'Cánh lớn dễ bay', 'Big wings reach']
    ], 2,
      q('Chùm hoa sầu riêng mọc thẳng trên cành to và treo chỗ thoáng dưới tán lá. Dấu này nói gì?',
        'Durian flower clusters hang openly from thick branches beneath the canopy. What does this clue say?'),
      q('Vị trí treo thoáng trên cành chắc giúp loài có cánh lớn như dơi dễ bay tới và bám vào.',
        'Open hanging clusters on sturdy limbs give large-winged bats room to land and cling.')),
    s2Case('s4', [
      ['crossTree', 'Phấn qua cây khác', 'Pollen moves trees'],
      ['lost', 'Dơi đuổi nhau', 'Bats chase rivals'],
      ['sleep', 'Dơi tìm chỗ ngủ', 'Seeking a nap']
    ], 0,
      q('Soi máy quay đêm thấy một con dơi ghé hết cây sầu riêng này sang cây khác trong một đêm. Dấu này nói gì?',
        'Night cameras show one bat visiting several durian trees in a single night. What does this clue say?'),
      q('Khi bay từ cây này sang cây khác, dơi mang hạt phấn dính trên lông sang hoa của cây kế tiếp.',
        'Flying from tree to tree carries pollen on the bat’s fur to flowers on the next tree.')),
    s2Case('s5', [
      ['normalDrop', 'Nhiều bông tự rụng', 'Most blooms drop'],
      ['sickTree', 'Cây thiếu nước', 'Tree lacks water'],
      ['paint', 'Hoa thiếu hạt phấn', 'Flowers lack pollen']
    ], 0,
      q('Đánh dấu 100 bông hoa trên cành khoẻ, hai tháng sau chỉ còn vài trái. Dấu này nói gì?',
        'Out of 100 tagged flowers on a healthy branch, only a few fruit remain after two months. What does this clue say?'),
      q('Ở sầu riêng, phần lớn bông rụng đi và chỉ một tỉ lệ nhỏ giữ lại thành trái là chuyện thường thấy.',
        'Most durian flowers drop naturally and only a small share stays as fruit.')),
    s2Case('s6', [
      ['sleep', 'Dơi ngủ suốt mùa', 'Bats sleep all season'],
      ['otherFood', 'Dơi ăn hoa khác', 'Eats other blooms'],
      ['dirt', 'Gió đưa phấn tới', 'Wind dropped pollen']
    ], 1,
      q('Trong phân dơi vào tháng không có hoa sầu riêng, người ta thấy phấn hoa bần và hoa chuối. Dấu này nói gì?',
        'In months without durian blooms, bat droppings contain mangrove-apple and banana pollen. What does this clue say?'),
      q('Ngoài mùa sầu riêng, dơi ăn mật vẫn cần các loài cây có hoa khác để có thức ăn quanh năm.',
        'Outside durian season, nectar bats rely on other flowering plants for year-round food.'))
  ];

  var GAMES = [
    {
      id: 'set', task: 'b8db-t1',
      name: q('Đậu nhiều trái hơn hay ít trái hơn?', 'More fruit set or fewer?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với cành mẫu (100 bông, tự nhiên, hai tháng còn 5 trái). Con đoán số trái đậu nhiều hay ít hơn.',
        'All cases are supposed, changing one thing from baseline (100 flowers, natural, ~5 fruit after two months). Predict more or fewer.'),
      cases: SET_CASES
    },
    {
      id: 'sign', task: 'b8db-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quanh hoa sầu riêng và dơi ăn mật rồi chọn một trong ba ý A, B, C.',
        'Read each observation around durian flowers and nectar bats, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawSet(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += setCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'more' : c.answer === 1 ? 'same' : 'less';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 82 : 28;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : RED;
      var cnt = c.answer === 0 ? 3 : c.answer === 1 ? 2 : 1;
      s += '<g class="found" data-state="' + st + '">';
      for (var k = 0; k < cnt; k++) {
        var fx = 266 + k * 34;
        s += '<ellipse cx="' + fx + '" cy="72" rx="11" ry="15" fill="' + DURIAN + '" stroke="#14532d" stroke-width="1.6"/>';
      }
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="fr-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nhiều / ít?', 'More / less?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SET_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawSign(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'set' ? drawSet(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-durian-bat-w', '.b8db .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8db .wk-seg{flex-wrap:wrap}.b8db .wk-seg button{min-height:46px;min-width:48px}.b8db .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8db'), redraw = [];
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

    var pic = KL.svg.create(400, 280, {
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
        var t = ['I', 'II', 'III', 'IV', 'V', 'VI'][i] + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      pic.setAttribute('viewBox', c.game === 'set' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SET_CASES: SET_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED
  };
  KL.registerWidget('b8-durian-bat/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
