/* Widget for c8-compost-heat: two predict-then-observe games on compost heap heating.
 * Game 1: Is the heap core hotter or cooler? (6 supposed cases vs baseline, 3 options, NEED 4).
 * Game 2: What does this clue say? (6 clues, 3 options A/B/C, NEED 4). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', STRAW = '#facc15', STRAW_D = '#a16207', CORE = '#c2410c',
    VAPOUR = '#38bdf8', MICROBE = '#7c3aed', GRASS = '#22c55e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|m³|m|cm|kg|ngày|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|m³|m|cm|kg|days?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }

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

  function heap(cx, yBase, opts) {
    opts = opts || {};
    var outerFill = opts.dry ? '#fef08a' : opts.wet ? '#a16207' : STRAW;
    var coreFill = opts.hot ? '#b91c1c' : opts.cool ? '#d97706' : CORE;
    var s = path('M' + (cx - 64) + ',' + yBase + ' Q' + cx + ',' + (yBase - 118) + ' ' + (cx + 64) + ',' + yBase + ' Z', STRAW_D, 1.8, outerFill);
    s += path('M' + (cx - 38) + ',' + yBase + ' Q' + cx + ',' + (yBase - 76) + ' ' + (cx + 38) + ',' + yBase + ' Z', 'none', 0, coreFill);
    if (opts.grass) {
      s += path('M' + (cx - 46) + ',' + (yBase - 24) + ' Q' + cx + ',' + (yBase - 42) + ' ' + (cx + 46) + ',' + (yBase - 24), GRASS, 5);
    }
    if (opts.rain) {
      s += path('M' + (cx - 30) + ',' + (yBase - 84) + ' L' + (cx - 34) + ',' + (yBase - 70) +
        ' M' + cx + ',' + (yBase - 88) + ' L' + (cx - 4) + ',' + (yBase - 74) +
        ' M' + (cx + 30) + ',' + (yBase - 84) + ' L' + (cx + 26) + ',' + (yBase - 70), BLUE, 2);
      s += rect(cx - 66, yBase - 4, 132, 8, '#38bdf8', BLUE, 1.2, 4);
    }
    if (opts.pipe) {
      s += rect(cx - 56, yBase - 34, 112, 8, '#d97706', STRAW_D, 1.2, 3, ' data-pipe="1"');
      s += '<circle cx="' + (cx - 24) + '" cy="' + (yBase - 30) + '" r="2" fill="#ffffff"/>' +
        '<circle cx="' + cx + '" cy="' + (yBase - 30) + '" r="2" fill="#ffffff"/>' +
        '<circle cx="' + (cx + 24) + '" cy="' + (yBase - 30) + '" r="2" fill="#ffffff"/>';
    }
    if (opts.shovel) {
      s += path('M' + (cx + 58) + ',' + (yBase - 72) + ' L' + (cx + 58) + ',' + yBase, opts.shovel, 3.6);
    }
    if (opts.roof) {
      s += path('M' + (cx - 64) + ',' + (yBase - 86) + ' L' + (cx + 64) + ',' + (yBase - 86), opts.roof, 5);
    }
    var colH = opts.hot ? 36 : opts.cool ? 14 : 26;
    s += rect(cx - 4, yBase - 82, 8, 56, '#ffffff', LINE, 1.4, 3);
    s += rect(cx - 2, yBase - 26 - colH, 4, colH, RED, 'none', 0, 1, ' data-th="' + colH + '"');
    return s;
  }

  function badge(ans) {
    var col = ans === 0 ? RED : ans === 2 ? BLUE : SLATE;
    var vi = ans === 0 ? 'nóng hơn' : ans === 2 ? 'mát hơn' : 'gần như cũ';
    var en = ans === 0 ? 'hotter' : ans === 2 ? 'cooler' : 'nearly same';
    return '<g class="found"><g class="badge" data-ans="' + ans + '">' +
      rect(100, 194, 200, 54, '#ffffff', col, 2.4, 10) +
      lab(200, 216, vi, en, col, 22) +
      '</g></g>';
  }

  function clueMark(ans) {
    return '<g class="found">' +
      rect(340, 12, 52, 52, '#ffffff', GREEN, 2.4, 8) +
      same(366, 36, 'ABC'[ans], GREEN, 24) +
      '</g>';
  }

  var G1_OPTS = [
    q('Nóng hơn', 'Hotter'),
    q('Gần như vẫn thế', 'Nearly the same'),
    q('Mát hơn', 'Cooler')
  ];

  var G1 = [
    {
      id: 'g1-grass', answer: 0, opts: G1_OPTS,
      ask: q('Trộn thêm một lớp cỏ tươi mới cắt vào đống mẫu rồi giữ ẩm vừa và tơi xốp.', 'Mix a layer of freshly cut green grass into the baseline heap, keeping it damp and loose.'),
      why: q('Lên tới khoảng 62 °C (mẫu 55 °C): cỏ tươi giàu chất dễ phản ứng cho vi khuẩn hoạt động mạnh hơn.', 'Rises to about 62 °C (base 55 °C): fresh grass adds reactive nutrients that speed up microbial action.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(98, 134, {}) +
          heap(302, 134, { grass: true, hot: rev }) +
          lab(98, 162, 'mẫu', 'base', SLATE, 22) +
          lab(302, 162, 'thêm cỏ tươi', 'fresh grass', GREEN, 22) +
          (rev ? badge(0) : '');
      }
    },
    {
      id: 'g1-wet', answer: 2, opts: G1_OPTS,
      ask: q('Trời mưa lớn làm cả đống ủ bị sũng nước từ trên xuống dưới.', 'Heavy rain leaves the entire compost heap soaked through with water.'),
      why: q('Chỉ còn khoảng 36 °C (mẫu 55 °C): quá nhiều nước khiến ruột đống nguội đi rõ rệt.', 'Drops to about 36 °C (base 55 °C): soaking wet conditions make the core cool down sharply.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(98, 134, {}) +
          heap(302, 134, { wet: true, rain: true, cool: rev }) +
          lab(98, 162, 'ẩm vừa', 'damp', SLATE, 22) +
          lab(302, 162, 'sũng nước', 'soaked', BLUE, 22) +
          (rev ? badge(2) : '');
      }
    },
    {
      id: 'g1-dry', answer: 2, opts: G1_OPTS,
      ask: q('Chất đống rơm trộn phân nhưng để khô queo từ đầu, không tưới thêm nước.', 'Stack the straw and manure completely dry from the start without adding water.'),
      why: q('Chỉ khoảng 31 °C (mẫu 55 °C): thiếu nước nên vi khuẩn trên cọng rơm hầu như không hoạt động.', 'Only about 31 °C (base 55 °C): without moisture, microbes on the straw barely act.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(98, 134, {}) +
          heap(302, 134, { dry: true, cool: rev }) +
          lab(98, 162, 'ẩm vừa', 'damp', SLATE, 22) +
          lab(302, 162, 'khô queo', 'bone dry', STRAW_D, 22) +
          (rev ? badge(2) : '');
      }
    },
    {
      id: 'g1-shovel', answer: 1, opts: G1_OPTS,
      ask: q('Đổi cán cây xẻng cắm ở bên cạnh đống ủ sang cây xẻng có cán màu khác.', 'Swap the shovel leaning beside the heap for one with a different handle colour.'),
      why: q('Vẫn khoảng 55 °C như mẫu: cây xẻng bên ngoài không đổi ẩm, không khí hay chất trong đống.', 'Stays about 55 °C like the baseline: a shovel outside changes nothing inside the heap.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(98, 134, { shovel: '#64748b' }) +
          heap(302, 134, { shovel: '#dc2626' }) +
          lab(98, 162, 'xẻng xám', 'grey tool', SLATE, 22) +
          lab(302, 162, 'xẻng đỏ', 'red tool', RED, 22) +
          (rev ? badge(1) : '');
      }
    },
    {
      id: 'g1-roof', answer: 1, opts: G1_OPTS,
      ask: q('Đổi màu tấm mái che nắng mưa đặt trên cao phía trên đống ủ.', 'Change the colour of the high shelter roof standing well above the heap.'),
      why: q('Vẫn khoảng 55 °C như mẫu: màu mái che trên cao không làm đổi phản ứng bên trong ruột đống.', 'Stays about 55 °C like the baseline: roof colour overhead does not change reactions inside.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(98, 134, { roof: '#64748b' }) +
          heap(302, 134, { roof: '#2563eb' }) +
          lab(98, 162, 'mái xám', 'grey roof', SLATE, 22) +
          lab(302, 162, 'mái xanh', 'blue roof', BLUE, 22) +
          (rev ? badge(1) : '');
      }
    },
    {
      id: 'g1-pipe', answer: 0, opts: G1_OPTS,
      ask: q('Cắm thêm vài ống tre đục lỗ xuyên ngang vào ruột đống mẫu cho thoáng khí.', 'Push a few perforated bamboo pipes horizontally through the core for airflow.'),
      why: q('Lên tới khoảng 61 °C (mẫu 55 °C): ống tre đục lỗ giúp không khí đi sâu vào giữa đống tốt hơn.', 'Rises to about 61 °C (base 55 °C): perforated bamboo pipes bring more air deep into the core.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(98, 134, {}) +
          heap(302, 134, { pipe: true, hot: rev }) +
          lab(98, 162, 'mẫu', 'base', SLATE, 22) +
          lab(302, 162, 'ống tre lỗ', 'air pipes', BLUE, 22) +
          (rev ? badge(0) : '');
      }
    }
  ];

  var G2 = [
    {
      id: 'g2-steam', answer: 1,
      ask: q('Sáng lạnh hơi trắng bốc lên từ đống ủ; đưa miếng kính mát lại gần thì thấy đọng giọt nước.', 'On a cold morning white mist rises from the heap; a cool glass sheet held nearby collects water drops.'),
      opts: [
        q('A. Làn hơi trắng đó là khói lửa từ bên dưới đống rơm', 'A. That white mist is smoke from a fire under the straw'),
        q('B. Làn hơi trắng đó là hơi nước gặp lạnh, không phải khói', 'B. That white mist is cooling water vapour, not smoke'),
        q('C. Làn trắng đó là khí carbon dioxide, thấy được vì trời lạnh', 'C. That white mist is carbon dioxide, visible because it is cold')
      ],
      why: q('Hơi nước từ ruột đống nóng bay lên gặp khí trời lạnh ngưng lại thành giọt nước trên mặt kính.', 'Water vapour rising from the hot core condenses into liquid drops on the cool glass.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(160, 146, {}) +
          path('M140,68 Q132,52 142,38 M166,64 Q158,48 168,34 M190,68 Q182,52 192,38', VAPOUR, 2.4) +
          rect(226, 36, 76, 46, '#e0f2fe', BLUE, 1.8, 6) +
          '<circle cx="250" cy="58" r="4" fill="' + BLUE + '"/><circle cx="276" cy="64" r="4" fill="' + BLUE + '"/>' +
          lab(200, 186, 'kính mát đọng giọt nước', 'cool glass gets water drops', BLUE, 22) +
          (rev ? clueMark(1) : '');
      }
    },
    {
      id: 'g2-gas', answer: 0,
      ask: q('Khí hút từ ruột đống ủ có ít oxygen hơn nhưng nhiều carbon dioxide hơn không khí ngoài trời.', 'Air sampled from the heap core has less oxygen and more carbon dioxide than outside air.'),
      opts: [
        q('A. Bên trong đang có phản ứng dùng oxygen, sinh carbon dioxide', 'A. Reactions inside consume oxygen and produce carbon dioxide'),
        q('B. Đống rơm chỉ hút carbon dioxide từ ngoài trời vào giữ lại', 'B. The straw heap only sucks carbon dioxide in from outside'),
        q('C. Oxygen nặng hơn nên chìm hết xuống đất, chỉ còn khí khác', 'C. Oxygen is heavier and sinks into the soil, leaving other gases')
      ],
      why: q('Vi khuẩn làm chất trong rơm phản ứng với oxygen nên lượng oxygen giảm đi còn carbon dioxide tăng lên.', 'Microbes react straw compounds with oxygen, reducing oxygen while releasing carbon dioxide.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(200, 146, {}) +
          '<circle cx="88" cy="84" r="5" fill="' + BLUE + '"/><circle cx="100" cy="84" r="5" fill="' + BLUE + '"/>' +
          S.arrow(108, 84, 144, 96, BLUE, 2.6) +
          '<circle cx="292" cy="74" r="5" fill="' + SLATE + '"/><circle cx="304" cy="74" r="5" fill="' + SLATE + '"/><circle cx="316" cy="74" r="5" fill="' + SLATE + '"/>' +
          S.arrow(252, 96, 286, 80, SLATE, 2.6) +
          lab(200, 186, 'ít oxygen, nhiều CO2 hơn', 'less oxygen, more CO2', INK, 22) +
          (rev ? clueMark(0) : '');
      }
    },
    {
      id: 'g2-seed', answer: 0,
      ask: q('Hạt cỏ dại nằm trong ruột đống ủ nhiều ngày đem ra gieo ngoài đất ẩm không còn nảy mầm.', 'Weed seeds left inside the heap core for days fail to sprout when planted in damp soil.'),
      opts: [
        q('A. Nhiệt độ cao trong ruột đống đủ nóng để làm chết hạt cỏ', 'A. High core temperatures stayed hot enough to kill the seeds'),
        q('B. Hạt cỏ thiếu ánh sáng trong lúc nằm ủ nên không nảy mầm', 'B. The seeds had no light in the heap, so they cannot sprout'),
        q('C. Hạt cỏ cần nằm trong đất nhiều tháng mới bắt đầu nảy mầm', 'C. Weed seeds must lie in soil for months before sprouting')
      ],
      why: q('Ruột đống giữ nhiệt cao trên 55 °C nhiều ngày liền đủ sức diệt hạt cỏ dại và mầm bệnh.', 'Keeping the core above 55 °C for days kills weed seeds and harmful germs.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(124, 142, { hot: true }) +
          S.arrow(202, 102, 238, 102, LINE, 3) +
          rect(252, 92, 86, 48, '#a16207', STRAW_D, 1.6, 6) +
          '<circle cx="282" cy="116" r="5" fill="#fef08a"/><circle cx="308" cy="116" r="5" fill="#fef08a"/>' +
          lab(200, 186, 'hạt cỏ không nảy mầm nữa', 'weed seeds fail to sprout', RED, 22) +
          (rev ? clueMark(0) : '');
      }
    },
    {
      id: 'g2-done', answer: 2,
      ask: q('Mẻ phân đã ủ hoai xong; dù tưới ẩm và đảo tơi mấy lần nữa thì ruột đống cũng không nóng lại.', 'A finished compost batch stays cool even after watering and turning it loose several times.'),
      opts: [
        q('A. Đống phân lâu ngày đã khô nên nước tưới vào không thấm nữa', 'A. Old compost is dry, so added water no longer soaks in'),
        q('B. Phân hoai có màu sẫm nên toả hết nhiệt ra ngoài thật nhanh', 'B. Dark, finished compost gives off all its heat very quickly'),
        q('C. Các chất dễ phản ứng trong rơm và phân đã gần hết', 'C. Easily reactive substances in the straw and manure are spent')
      ],
      why: q('Khi chất phản ứng ban đầu đã chuyển hoá gần hết, phản ứng toả nhiệt chậm lại nên đống không nóng lên nữa.', 'Once reactive starting substances are nearly used up, heat-releasing reactions slow down.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(200, 146, { wet: true, cool: true }) +
          lab(200, 186, 'phân đã hoai: không nóng lại', 'finished: stays cool', SLATE, 22) +
          (rev ? clueMark(2) : '');
      }
    },
    {
      id: 'g2-tooHot', answer: 2,
      ask: q('Ruột một đống lớn vọt quá 65 °C rồi tự hạ nhiệt dần dù bên trong vẫn còn rất nhiều rơm.', 'A large heap core shoots past 65 °C and then cools on its own even with lots of straw left.'),
      opts: [
        q('A. Ruột nóng quá nên phản ứng đổi chiều, quay sang thu nhiệt vào', 'A. The core got so hot that the reaction reversed and took in heat'),
        q('B. Lớp rơm bên ngoài hết giữ được nhiệt khi ruột nóng quá 65 °C', 'B. The outer straw stops holding heat once the core passes 65 °C'),
        q('C. Quá nóng khiến nhiều vi khuẩn chết bớt nên phản ứng chậm lại', 'C. Extreme heat kills off many microbes, slowing the reaction')
      ],
      why: q('Khi ruột đống vượt quá 65 °C, nhiều vi khuẩn có ích bị chết nên lượng nhiệt toả ra giảm xuống.', 'Above 65 °C many helpful microbes die off, causing heat production to drop.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          heap(200, 146, { hot: true }) +
          '<circle cx="176" cy="116" r="4" fill="' + MICROBE + '"/><circle cx="224" cy="116" r="4" fill="' + MICROBE + '"/>' +
          lab(200, 186, 'quá 65 °C -> tự hạ nhiệt', 'over 65 °C -> cools down', RED, 22) +
          (rev ? clueMark(2) : '');
      }
    },
    {
      id: 'g2-soil', answer: 1,
      ask: q('Sau vài tháng ủ, phân hoai có màu nâu sẫm, tơi mịn, mùi đất ẩm và không còn thấy cọng rơm.', 'After months of composting, the heap is dark brown, crumbly, earthy-smelling, with no straw stalks left.'),
      opts: [
        q('A. Các cọng rơm chỉ bị cắt nhỏ ra chứ vẫn y nguyên chất cũ', 'A. Straw stalks were only chopped up with no new substances'),
        q('B. Rơm và phân đã biến đổi hoá học thành các chất mới', 'B. Straw and manure chemically changed into new substances'),
        q('C. Rơm bị nước cuốn trôi hết, phần còn lại chỉ là phân bò cũ', 'C. Water washed the straw away; what remains is just old manure')
      ],
      why: q('Màu sắc, mùi và trạng thái đều đổi hẳn cho thấy rơm và phân đã biến đổi thành các chất sản phẩm mới.', 'Changed colour, smell and texture show straw and manure formed new product substances.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          rect(60, 74, 108, 62, STRAW, STRAW_D, 1.6, 8) +
          S.arrow(182, 105, 218, 105, LINE, 3) +
          rect(232, 74, 108, 62, '#5c4033', INK, 1.6, 8) +
          lab(200, 186, 'rơm vàng -> phân nâu tơi', 'straw -> dark crumbly soil', GREEN, 22) +
          (rev ? clueMark(1) : '');
      }
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'c8tl-t1',
      name: q('Ruột đống nóng hơn hay mát hơn?', 'Is the heap core hotter or cooler?'),
      rule: q('Mỗi ca đổi một điều so với đống mẫu giả sử: cao 1 m, ẩm vừa, tơi xốp, ngày thứ tư ruột 55 °C. Đoán độ nóng.',
        'Each case changes one thing from an assumed 1 m tall, damp, loose heap at 55 °C on day four. Predict core heat.'),
      cases: G1
    },
    {
      id: 'clue', task: 'c8tl-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Quan sát dấu hiệu ở đống phân ủ rồi chọn ý A, B hay C đúng nhất.',
        'Look at the compost heap clue and choose the best option A, B or C.'),
      cases: G2
    }
  ];
  var NEED = 4;

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-compost-heat-w', '.c8tl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8tl .wk-seg{flex-wrap:wrap}.c8tl .wk-seg button{min-height:46px;min-width:48px}.c8tl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8tl'), redraw = [];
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

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình đống phân ủ giả sử hoặc dấu hiệu phân huỷ cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed compost heap or clue picture for the chosen case. Result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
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
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = now().draw(!!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('c8-compost-heat/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
