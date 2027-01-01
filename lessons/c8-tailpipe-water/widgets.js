/* Widget for c8-tailpipe-water:
 * Two guess-first games (6 cases x 3 picks each, need 4 first-try right per game):
 *   1. "Nước nhỏ nhiều hơn hay ít hơn?" (more / about the same / less than 50 g baseline;
 *      answers [2, 0, 0, 1, 1, 2])
 *   2. "Dấu này nói gì?" (match real observation to right inference;
 *      answers [1, 2, 2, 0, 0, 1])
 * All Game 1 numbers are made-up models (labelled "giả sử" on screen) and do not overlap p4.
 * Drawings follow the lesson colour key: blue car, dark-grey exhaust pipe, light-blue water drop,
 * hollow grey-outlined vapour dots, amber-orange petrol drop, red O2 pair, black C dot, white H dot.
 * No children drawn near exhaust pipes. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', SLATE = '#64748b', PIPE = '#475569', CAR = '#2563eb', CAR_L = '#93c5fd',
    DROP = '#7dd3fc', DROP_S = '#0284c7', FUEL = '#f59e0b', FUEL_S = '#b45309',
    RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|km|m|phút|giờ|năm|câu|xe|triệu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|km|m|min|minutes?|h|hours?|yr|years?|cases?|cars?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || INK) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(hh) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw, extra) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"' : '') + '/>';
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
  function lab(x, y, vi, en, fill, size) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return KL.svg.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* Reusable shapes */
  function carSide(x, y, scale, paint) {
    var s = scale || 1, c = paint || CAR;
    var w = 104 * s, hh = 32 * s;
    var body = rect(x - w / 2, y - hh / 2, w, hh, c, INK, 2, 8 * s);
    var roof = poly(
      r1(x - 30 * s) + ',' + r1(y - hh / 2) + ' ' + r1(x - 16 * s) + ',' + r1(y - hh / 2 - 22 * s) + ' ' +
      r1(x + 22 * s) + ',' + r1(y - hh / 2 - 22 * s) + ' ' + r1(x + 36 * s) + ',' + r1(y - hh / 2),
      c, INK, 2
    );
    var win = poly(
      r1(x - 24 * s) + ',' + r1(y - hh / 2 - 3 * s) + ' ' + r1(x - 13 * s) + ',' + r1(y - hh / 2 - 17 * s) + ' ' +
      r1(x + 18 * s) + ',' + r1(y - hh / 2 - 17 * s) + ' ' + r1(x + 29 * s) + ',' + r1(y - hh / 2 - 3 * s),
      CAR_L, INK, 1.3
    );
    var pipe = rect(x - w / 2 - 16 * s, y + 6 * s, 18 * s, 7 * s, PIPE, INK, 1.5, 2);
    var w1 = dot(x - 28 * s, y + hh / 2, 11 * s, '#1e293b', INK, 1.6) + dot(x - 28 * s, y + hh / 2, 4 * s, '#cbd5e1');
    var w2 = dot(x + 28 * s, y + hh / 2, 11 * s, '#1e293b', INK, 1.6) + dot(x + 28 * s, y + hh / 2, 4 * s, '#cbd5e1');
    return pipe + body + roof + win + w1 + w2;
  }

  function exhaustPipe(x, y, w, hh, opts) {
    opts = opts || {};
    var out = rect(x, y - hh / 2, w, hh, PIPE, INK, 2, 4);
    out += '<ellipse cx="' + r1(x + w) + '" cy="' + r1(y) + '" rx="5" ry="' + r1(hh / 2) + '" fill="#1e293b" stroke="' + INK + '" stroke-width="1.6"/>';
    if (opts.soot) out += dot(x + w + 2, y + hh / 2 + 12, 3, INK);
    return out;
  }

  function waterDrop(cx, cy, r, opts) {
    opts = opts || {};
    var d = 'M' + r1(cx) + ',' + r1(cy - r * 1.45) +
      ' C' + r1(cx + r) + ',' + r1(cy - r * 0.2) + ' ' + r1(cx + r) + ',' + r1(cy + r * 0.7) + ' ' + r1(cx) + ',' + r1(cy + r) +
      ' C' + r1(cx - r) + ',' + r1(cy + r * 0.7) + ' ' + r1(cx - r) + ',' + r1(cy - r * 0.2) + ' ' + r1(cx) + ',' + r1(cy - r * 1.45) + ' Z';
    var out = '<path d="' + d + '" fill="' + DROP + '" stroke="' + DROP_S + '" stroke-width="1.8"/>';
    if (opts.soot) out += dot(cx - 2, cy + 2, 2.2, INK) + dot(cx + 3, cy - 1, 1.8, INK);
    return out;
  }

  function petrolDrop(cx, cy, r) {
    var d = 'M' + r1(cx) + ',' + r1(cy - r * 1.45) +
      ' C' + r1(cx + r) + ',' + r1(cy - r * 0.2) + ' ' + r1(cx + r) + ',' + r1(cy + r * 0.7) + ' ' + r1(cx) + ',' + r1(cy + r) +
      ' C' + r1(cx - r) + ',' + r1(cy + r * 0.7) + ' ' + r1(cx - r) + ',' + r1(cy - r * 0.2) + ' ' + r1(cx) + ',' + r1(cy - r * 1.45) + ' Z';
    return '<path d="' + d + '" fill="' + FUEL + '" stroke="' + FUEL_S + '" stroke-width="1.8"/>';
  }

  function vapourDots(cx, cy) {
    return dot(cx - 14, cy - 6, 5.5, 'none', SLATE, 2) +
      dot(cx, cy - 12, 6, 'none', SLATE, 2) +
      dot(cx + 15, cy - 4, 5, 'none', SLATE, 2) +
      dot(cx + 2, cy + 6, 5.5, 'none', SLATE, 2);
  }

  function o2Pair(cx, cy, r) {
    r = r || 7;
    return dot(cx - r + 1, cy, r, RED, '#7f1d1d', 1.4) + dot(cx + r - 1, cy, r, RED, '#7f1d1d', 1.4);
  }

  function carbonDot(cx, cy, r) { return dot(cx, cy, r || 8, INK, '#334155', 1.4); }
  function hydrogenDot(cx, cy, r) { return dot(cx, cy, r || 6, '#ffffff', SLATE, 1.8); }

  function trayWater(cx, y, level) {
    var w = 78, hh = 22;
    var out = poly(r1(cx - w / 2) + ',' + r1(y - hh) + ' ' + r1(cx + w / 2) + ',' + r1(y - hh) + ' ' +
      r1(cx + w / 2 - 8) + ',' + r1(y) + ' ' + r1(cx - w / 2 + 8) + ',' + r1(y), '#ffffff', SLATE, 2);
    if (level > 0) {
      var wh = Math.min(18, Math.max(4, Math.round(level * 16)));
      out += rect(cx - w / 2 + 9, y - wh - 1, w - 18, wh, DROP, DROP_S, 1.2, 2);
    }
    return out;
  }

  /* ---------- Game 1: answers [2, 0, 0, 1, 1, 2] ---------- */
  var G1_OPTS = [q('Ít hơn 50 g', 'Less than 50 g'), q('Gần như vẫn thế', 'About the same'), q('Nhiều hơn 50 g', 'More than 50 g')];
  var G1_CASES = [
    {
      id: 'd1', game: 'drip', icon: 'cold', answer: 2, mass: '~70 g', opts: G1_OPTS,
      tag: q('Trời lạnh hơn', 'Colder air'),
      ask: q('Mô hình giả sử: sáng mát, nổ máy 5 phút hứng được 50 g. Nếu sáng hôm đó trời lạnh hơn hẳn thì sao?',
        'Made-up model: cool dawn, 5 min idling gives 50 g. What if that morning is much colder?'),
      why: q('Mô hình giả sử cho khoảng 70 g: ống pô lạnh sâu hơn nên hơi nước ngưng tụ nhiều hơn.',
        'Made-up model gives about 70 g: a colder exhaust condenses more water vapour.')
    },
    {
      id: 'd2', game: 'drip', icon: 'short', answer: 0, mass: '~15 g', opts: G1_OPTS,
      tag: q('Nổ 1 phút', '1 min idle'),
      ask: q('Mô hình giả sử: nổ máy 5 phút hứng 50 g. Nếu chỉ nổ máy 1 phút rồi tắt thì sao?',
        'Made-up model: 5 min gives 50 g. What if the engine runs for just 1 min?'),
      why: q('Mô hình giả sử cho khoảng 15 g: thời gian ngắn hơn nên đốt ít xăng và sinh ít hơi nước hơn.',
        'Made-up model gives about 15 g: less time burns less petrol and makes less water vapour.')
    },
    {
      id: 'd3', game: 'drip', icon: 'small', answer: 0, mass: '~30 g', opts: G1_OPTS,
      tag: q('Máy nhỏ hơn', 'Small motor'),
      ask: q('Mô hình giả sử: xe khác có máy nhỏ hơn, đốt ít xăng hơn trong 5 phút thì sao?',
        'Made-up model: another car has a smaller engine burning less petrol in 5 min. What happens?'),
      why: q('Mô hình giả sử cho khoảng 30 g: đốt ít xăng hơn trong 5 phút thì tạo ra ít nước hơn.',
        'Made-up model gives about 30 g: burning less petrol in 5 min produces less water.')
    },
    {
      id: 'd4', game: 'drip', icon: 'paint', answer: 1, mass: '~50 g', opts: G1_OPTS,
      tag: q('Đổi màu xe', 'New paint'),
      ask: q('Mô hình giả sử: cùng kiểu xe và trời sáng mát, chỉ đổi màu sơn xe thì lượng nước sao?',
        'Made-up model: same car type and cool morning, only painted a new colour. What happens?'),
      why: q('Mô hình giả sử vẫn khoảng 50 g: màu sơn không đổi lượng xăng cháy hay độ lạnh ống pô.',
        'Made-up model stays about 50 g: paint colour changes neither fuel burned nor exhaust coldness.')
    },
    {
      id: 'd5', game: 'drip', icon: 'note', answer: 1, mass: '~50 g', opts: G1_OPTS,
      tag: q('Đổi người ghi', 'Other note'),
      ask: q('Mô hình giả sử: cùng chiếc xe, cùng buổi sáng, chỉ đổi người đứng xa ghi sổ thì sao?',
        'Made-up model: same car and morning, only another person takes notes from afar. What happens?'),
      why: q('Mô hình giả sử vẫn khoảng 50 g: người ghi sổ không tác động tới phản ứng trong máy xe.',
        'Made-up model stays about 50 g: who writes notes does not affect the reaction inside the engine.')
    },
    {
      id: 'd6', game: 'drip', icon: 'big', answer: 2, mass: '~75 g', opts: G1_OPTS,
      tag: q('Máy lớn hơn', 'Big motor'),
      ask: q('Mô hình giả sử: xe máy lớn hơn, đốt nhiều xăng hơn trong 5 phút, ống pô cũng còn lạnh thì sao?',
        'Made-up model: a larger engine burns more petrol in 5 min with a cold exhaust. What happens?'),
      why: q('Mô hình giả sử cho khoảng 75 g: đốt nhiều xăng hơn nên tạo nhiều hơi nước ngưng tụ hơn.',
        'Made-up model gives about 75 g: burning more petrol forms more water vapour to condense.')
    }
  ];

  /* ---------- Game 2: answers [1, 2, 2, 0, 0, 1] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var G2_CASES = [
    {
      id: 's1', game: 'sign', answer: 1, opts: OPT_ABC,
      rows: [
        ['rad', 'Két nước rò xăng', 'Coolant leaked in'],
        ['norain', 'Không phải mưa tạt', 'Not rain splashed'],
        ['sun', 'Nắng làm ống chảy', 'Sun made pipe drip']
      ],
      ask: q('Hôm trước trời nắng khô, không mưa, sáng ra nổ máy miệng ống pô vẫn nhỏ nước. Dấu này nói gì?',
        'Yesterday was dry with no rain, yet the tailpipe still drips at dawn. What does this show?'),
      why: q('Trời không mưa mà vẫn có nước loại trừ khả năng nước mưa tạt vào ống pô.',
        'Dripping on a dry morning rules out rain having splashed into the exhaust pipe.')
    },
    {
      id: 's2', game: 'sign', answer: 2, opts: OPT_ABC,
      rows: [
        ['spray', 'Xăng phun thành bụi', 'Petrol sprays out'],
        ['co2', 'CO₂ hoá khói trắng', 'CO₂ turns to mist'],
        ['mist', 'Hơi ngưng rồi tan', 'Vapour fades fast']
      ],
      ask: q('Sáng lạnh thấy làn trắng mỏng bay sau miệng ống pô rồi tan rất nhanh trong không khí. Dấu này nói gì?',
        'On a cold morning a thin white mist drifts behind the tailpipe and fades fast. What is it?'),
      why: q('Hơi nước nóng gặp gió sáng lạnh ngưng thành giọt li ti nhìn trắng rồi tan nhanh khi khuếch tán.',
        'Hot water vapour meets cold air, forms tiny white mist drops, then evaporates quickly.')
    },
    {
      id: 's3', game: 'sign', answer: 2, opts: OPT_ABC,
      rows: [
        ['dilute', 'Gió pha loãng xăng', 'Air dilutes petrol'],
        ['blow', 'Gió thổi nước vào', 'Air blows water in'],
        ['o2', 'Cháy cần oxygen', 'Fire needs oxygen']
      ],
      ask: q('Trong khoang máy xe chạy xăng luôn có đường ống hút không khí bên ngoài vào. Vì sao máy cần vậy?',
        'A petrol engine always has a duct pulling outside air in. What does that tell you?'),
      why: q('Xăng không thể tự cháy một mình mà cần oxygen lấy liên tục từ không khí hút vào máy.',
        'Petrol cannot burn alone; it needs oxygen drawn continuously from outside air.')
    },
    {
      id: 's4', game: 'sign', answer: 0, opts: OPT_ABC,
      rows: [
        ['react', 'Xăng tham gia cháy', 'Petrol is used up'],
        ['warm', 'Xăng chỉ hâm nóng', 'Petrol warms motor'],
        ['evap', 'Xăng bay qua nắp', 'Petrol leaves cap']
      ],
      ask: q('Xe càng chạy thì kim báo xăng càng tụt dần về vạch trống. Điều này cho biết vai trò gì của xăng?',
        'As the car drives, the fuel gauge drops steadily toward empty. What role does petrol play?'),
      why: q('Trong phản ứng cháy, xăng là chất tham gia biến thành chất mới nên lượng xăng giảm dần.',
        'In combustion, petrol is a reactant turning into new substances, so its amount drops.')
    },
    {
      id: 's5', game: 'sign', answer: 0, opts: OPT_ABC,
      rows: [
        ['stop', 'Hết cháy hết hơi', 'No burn, no vapour'],
        ['suck', 'Ống hút nước về', 'Pipe sucks it back'],
        ['dryair', 'Trời hết hơi ẩm', 'Air loses moisture']
      ],
      ask: q('Khi chú tắt máy xe, chỉ một lúc sau miệng ống pô không còn nhỏ thêm giọt nước nào nữa. Vì sao?',
        'Once the engine is switched off, new drips stop coming from the tailpipe soon after. Why?'),
      why: q('Tắt máy nghĩa là ngừng đốt xăng, không còn sinh hơi nước mới đi dọc ống pô nữa.',
        'Shutting off the engine stops burning petrol, so no new water vapour enters the exhaust.')
    },
    {
      id: 's6', game: 'sign', answer: 1, opts: OPT_ABC,
      rows: [
        ['sand', 'Cát từ bình xăng', 'Sand from tank'],
        ['soot', 'Muội do cháy dở', 'Soot from burning'],
        ['paint', 'Sơn xe trôi vào', 'Paint washed in']
      ],
      ask: q('Nhìn kĩ giọt nước chảy ra từ miệng ống pô đôi khi thấy lẫn vài vệt đen nhỏ. Vệt đen đó do đâu?',
        'Looking closely, drips from the tailpipe sometimes hold tiny dark specks. What are they?'),
      why: q('Trong ống pô bám muội than từ phần xăng cháy chưa hoàn toàn nên nước chảy qua cuốn theo vệt đen.',
        'Soot from incomplete combustion coats the pipe, so dripping water picks up dark specks.')
    }
  ];

  var GAMES = [
    {
      id: 'drip', task: 'c8op-t1',
      name: q('Nước nhỏ nhiều hơn hay ít hơn?', 'More or less dripping water?'),
      rule: q('Mọi ca đều giả sử, đổi đúng một thứ so với xe mẫu: sáng mát, nổ 5 phút hứng 50 g nước. Con đoán lượng nước.',
        'All cases are made up, changing one thing from the baseline car: cool dawn, 5 min idle gives 50 g water.'),
      cases: G1_CASES
    },
    {
      id: 'sign', task: 'c8op-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng dấu hiệu quanh chiếc xe đang nổ máy rồi chọn một trong ba ý A, B, C.',
        'Read each observation around a running car, then pick Option A, B, or C.'),
      cases: G2_CASES
    }
  ];

  var NEED = 4;

  function drawDrip(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    var left = '';
    if (c.icon === 'cold') {
      left = carSide(106, 94, 0.82) +
        path('M30,40 L48,40 M39,31 L39,49 M33,34 L45,46 M45,34 L33,46', BLUE, 2.2);
    } else if (c.icon === 'short') {
      left = carSide(106, 96, 0.8) +
        dot(42, 46, 15, '#ffffff', INK, 2) + path('M42,46 L42,36 M42,46 L50,46', RED, 2.2);
    } else if (c.icon === 'small') {
      left = carSide(104, 98, 0.6) + petrolDrop(156, 46, 8);
    } else if (c.icon === 'paint') {
      left = carSide(106, 96, 0.82, '#16a34a');
    } else if (c.icon === 'note') {
      left = carSide(90, 98, 0.7) + rect(144, 40, 30, 38, '#fef3c7', AMBER, 1.8, 3) +
        path('M150,52 H168 M150,60 H168 M150,68 H162', INK, 1.6);
    } else {
      left = carSide(104, 96, 1.0) + petrolDrop(150, 42, 8) + petrolDrop(168, 42, 8);
    }
    s += left + path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        same(300, 108, '?', RED, 36);
    } else {
      var lv = c.answer === 0 ? 0.3 : (c.answer === 1 ? 0.6 : 0.95);
      var col = c.answer === 0 ? AMBER : (c.answer === 1 ? BLUE : GREEN);
      s += '<g class="found">' + trayWater(300, 108, lv) + same(300, 146, c.mass, col, 22) + '</g>';
    }
    s += lab(100, 204, c.tag.vi, c.tag.en, INK);
    if (!done) {
      s += lab(300, 204, 'Hứng được?', 'Collected?', BLUE);
    } else {
      var rCol = c.answer === 0 ? AMBER : (c.answer === 1 ? BLUE : GREEN);
      var rLbl = c.answer === 0 ? q('Ít hơn 50 g', 'Under 50 g') : c.answer === 1 ? q('Như cũ', 'Same') : q('Hơn 50 g', 'Over 50 g');
      s += '<g class="found">' + lab(300, 204, rLbl.vi, rLbl.en, rCol) + '</g>';
    }
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'rad' || kind === 'sun' || kind === 'dryair') return dot(cx, cy, 8, '#fde047', AMBER, 1.5);
    if (kind === 'norain' || kind === 'blow') return waterDrop(cx, cy, 8);
    if (kind === 'spray' || kind === 'dilute' || kind === 'react' || kind === 'warm' || kind === 'evap') return petrolDrop(cx, cy, 8);
    if (kind === 'co2' || kind === 'mist' || kind === 'stop') return dot(cx - 5, cy, 5, 'none', SLATE, 1.8) + dot(cx + 5, cy - 3, 5, 'none', SLATE, 1.8);
    if (kind === 'o2') return o2Pair(cx, cy, 5.5);
    if (kind === 'soot') return waterDrop(cx, cy, 8, { soot: true });
    return rect(cx - 10, cy - 5, 20, 10, PIPE, INK, 1.4, 2);
  }

  function drawSign(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(20, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(54, yc, row[0]) +
        KL.svg.t(214, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(376, yc) : crossMark(376, yc, 7);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'drip' ? drawDrip(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-tailpipe-water-w', '.c8op .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8op .wk-seg{flex-wrap:wrap}.c8op .wk-seg button{min-height:46px;min-width:48px}.c8op .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8op'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'drip' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, G1_CASES: G1_CASES, G2_CASES: G2_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      carSide: carSide, exhaustPipe: exhaustPipe, waterDrop: waterDrop,
      petrolDrop: petrolDrop, vapourDots: vapourDots, o2Pair: o2Pair,
      carbonDot: carbonDot, hydrogenDot: hydrogenDot, trayWater: trayWater,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-tailpipe-water/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
