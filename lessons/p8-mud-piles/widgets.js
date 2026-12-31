/* Widget for p8-mud-piles: two predict-then-observe games on mud-pile foundations.
 * Game 1: Does the base sink less or more? (6 supposed cases vs baseline, 3 options, NEED 4).
 * Game 2: What does this clue say? (6 clues, 3 options A/B/C, NEED 4). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', MUD = '#8b7355', MUD_D = '#5c4b37', PILE = '#d97706', PILE_D = '#92400e',
    SAND = '#fde047', SLAB = '#cbd5e1', WATER = '#2563eb';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|m|cm|mm|tấn|cây|câu|nhát)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|m|cm|mm|t|piles?|cases?|blows?)(?![a-z²])/g, '$1\u00a0$2');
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

  function pileRow(x0, w, yTop, len, count) {
    var s = '', i, cx;
    for (i = 0; i < count; i++) {
      cx = Math.round(x0 + (w / (count + 1)) * (i + 1));
      s += '<polygon points="' + (cx - 3) + ',' + yTop + ' ' + (cx + 3) + ',' + yTop + ' ' + cx + ',' + (yTop + len) + '" fill="' + PILE + '" stroke="' + PILE_D + '" stroke-width="1"/>';
    }
    return s;
  }

  function pad(x, y, opts) {
    opts = opts || {};
    var soilFill = opts.firm ? '#a8a29e' : MUD;
    var slabFill = opts.paint ? '#fca5a5' : SLAB;
    var slabW = opts.wide ? 116 : 86;
    var sx = Math.round(x + (140 - slabW) / 2);
    var sink = opts.sink || 0;
    var count = opts.count || 6;
    var s = rect(x, y + 32, 140, 82, soilFill, MUD_D, 1.6, 6);
    s += path('M' + (x + 4) + ',' + (y + 42) + ' H' + (x + 136), WATER, 1.6, 'none', ' stroke-dasharray="5,4"');
    s += pileRow(sx + 4, slabW - 8, y + 48 + sink, 52, count);
    s += rect(sx, y + 42 + sink, slabW, 7, SAND, PILE_D, 1);
    s += rect(sx, y + 28 + sink, slabW, 14, slabFill, LINE, 1.6, 2, ' data-sw="' + slabW + '"');
    s += rect(sx + 16, y + 8 + sink, slabW - 32, 20, '#ffffff', LINE, 1.4, 2);
    s += S.arrow(x + 70, y - (opts.heavy ? 6 : 2), x + 70, y + 8 + sink, RED, opts.heavy ? 3.2 : 2.2);
    if (opts.numbered) {
      s += path('M' + (sx + 18) + ',' + (y + 46 + sink) + ' H' + (sx + slabW - 18), INK, 1.6, 'none', ' stroke-dasharray="3,3"');
    }
    return s;
  }

  function badge(ans) {
    var col = ans === 0 ? GREEN : ans === 2 ? RED : SLATE;
    var vi = ans === 0 ? 'lún ít hơn' : ans === 2 ? 'lún nhiều hơn' : 'gần như cũ';
    var en = ans === 0 ? 'sinks less' : ans === 2 ? 'sinks more' : 'nearly same';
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
    q('Lún ít hơn', 'Sinks less'),
    q('Gần như vẫn thế', 'Nearly the same'),
    q('Lún nhiều hơn', 'Sinks more')
  ];

  var G1 = [
    {
      id: 'g1-paint', answer: 1, opts: G1_OPTS,
      ask: q('Sơn mặt tấm móng sang màu khác rồi giữ nguyên mọi thứ khác.', 'Paint the concrete slab a different colour while keeping everything else unchanged.'),
      why: q('Vẫn lún chừng 10 mm như mẫu: màu sơn không đổi sức nặng hay sức đỡ của nền.', 'Still sinks about 10 mm like the baseline: paint colour changes neither load nor soil support.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          pad(24, 24, { sink: rev ? 6 : 0 }) +
          pad(236, 24, { paint: true, sink: rev ? 6 : 0 }) +
          lab(94, 162, 'mẫu', 'base', SLATE, 22) +
          lab(306, 162, 'sơn màu', 'painted', BLUE, 22) +
          (rev ? badge(1) : '');
      }
    },
    {
      id: 'g1-firm', answer: 0, opts: G1_OPTS,
      ask: q('Đặt cùng kiểu móng và cừ đó sang chỗ đất cứng hơn.', 'Place the same slab, piles and load onto firmer ground.'),
      why: q('Chỉ lún chừng 4 mm (mẫu 10 mm): đất cứng ít nước nên khó bị ép lún hơn bùn nhão.', 'Sinks only about 4 mm (base 10 mm): firmer soil holds less water and yields less than soft mud.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          pad(24, 24, { sink: rev ? 6 : 0 }) +
          pad(236, 24, { firm: true, sink: rev ? 2 : 0 }) +
          lab(94, 162, 'bùn nhão', 'soft mud', SLATE, 22) +
          lab(306, 162, 'đất cứng', 'firm soil', BLUE, 22) +
          (rev ? badge(0) : '');
      }
    },
    {
      id: 'g1-wide', answer: 0, opts: G1_OPTS,
      ask: q('Mở tấm móng rộng thành 1,5 m² và đóng thêm cừ cho cùng độ dày.', 'Widen the slab to 1.5 m² and add piles to keep the same spacing.'),
      why: q('Chỉ lún chừng 7 mm (mẫu 10 mm): diện tích bị ép lớn hơn làm áp suất xuống nền giảm đi.', 'Sinks about 7 mm (base 10 mm): a wider base lowers the pressure on the ground.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          pad(24, 24, { sink: rev ? 6 : 0 }) +
          pad(236, 24, { wide: true, count: 8, sink: rev ? 3 : 0 }) +
          lab(94, 162, '1 m²', '1 m²', SLATE, 22) +
          lab(306, 162, '1,5 m²', '1.5 m²', BLUE, 22) +
          (rev ? badge(0) : '');
      }
    },
    {
      id: 'g1-few', answer: 2, opts: G1_OPTS,
      ask: q('Giữ nguyên tấm móng 1 m² và tải 5 tấn, nhưng chỉ đóng 9 cây cừ.', 'Keep the 1 m² slab and 5 t load, but drive only 9 piles.'),
      why: q('Lún tới chừng 22 mm (mẫu 10 mm): ít cây hơn nên bùn ít được ép chặt và ít lực níu lại.', 'Sinks about 22 mm (base 10 mm): fewer piles pack the mud less and offer less grip.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          pad(24, 24, { sink: rev ? 6 : 0 }) +
          pad(236, 24, { count: 3, sink: rev ? 13 : 0 }) +
          lab(94, 162, '25 cây', '25 piles', SLATE, 22) +
          lab(306, 162, '9 cây', '9 piles', RED, 22) +
          (rev ? badge(2) : '');
      }
    },
    {
      id: 'g1-heavy', answer: 2, opts: G1_OPTS,
      ask: q('Giữ nguyên nền 25 cây cừ, chất thêm vật nặng lên cho đủ 8 tấn.', 'Keep the 25 piles, and increase the load on the slab up to 8 t.'),
      why: q('Lún tới chừng 18 mm (mẫu 10 mm): sức đè tăng trên cùng diện tích làm áp suất tăng.', 'Sinks about 18 mm (base 10 mm): more weight on the same area raises the pressure.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          pad(24, 24, { sink: rev ? 6 : 0 }) +
          pad(236, 24, { heavy: true, sink: rev ? 12 : 0 }) +
          lab(94, 162, '5 tấn', '5 t', SLATE, 22) +
          lab(306, 162, '8 tấn', '8 t', RED, 22) +
          (rev ? badge(2) : '');
      }
    },
    {
      id: 'g1-num', answer: 1, opts: G1_OPTS,
      ask: q('Dùng phấn đánh số thứ tự lên đầu từng cây cừ trước khi phủ cát.', 'Chalk a number on each pile head before spreading sand over them.'),
      why: q('Vẫn lún chừng 10 mm như mẫu: nét phấn không đổi số cọc, độ sâu hay sức đè.', 'Still sinks about 10 mm like the baseline: chalk marks change neither pile count nor load.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          pad(24, 24, { sink: rev ? 6 : 0 }) +
          pad(236, 24, { numbered: true, sink: rev ? 6 : 0 }) +
          lab(94, 162, 'mẫu', 'base', SLATE, 22) +
          lab(306, 162, 'đánh số', 'numbered', BLUE, 22) +
          (rev ? badge(1) : '');
      }
    }
  ];

  var G2 = [
    {
      id: 'g2-tight', answer: 2,
      ask: q('Thợ thấy càng đóng thêm nhiều cây cừ, cây đóng sau càng phải gõ nhiều nhát mới xuống.', 'Workers notice that the more piles they drive, the more hammer blows each new pile takes.'),
      opts: [
        q('A. Thợ càng đóng lâu càng mệt nên nhát búa cứ yếu dần đi', 'A. Workers tire, so their hammer blows keep getting weaker'),
        q('B. Những cây đóng sau to hơn hẳn các cây đóng lúc đầu', 'B. The later piles are much thicker than the first ones'),
        q('C. Đất bùn ở giữa đã bị các cây trước ép chặt lại', 'C. The mud in between has been packed tighter by earlier piles')
      ],
      why: q('Mỗi cây cừ xuống ép đất quanh nó dạt ra, nên càng nhiều cây thì đất ở giữa càng đặc chặt hơn.', 'Each pile pushes mud outward, so adding more piles packs the remaining soil tighter.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          rect(48, 64, 304, 72, MUD, MUD_D, 1.6, 8) +
          pileRow(58, 284, 68, 56, 9) +
          S.arrow(200, 26, 200, 56, RED, 3) +
          lab(200, 178, 'cây sau gõ nhiều nhát hơn', 'later piles need more blows', INK, 22) +
          (rev ? clueMark(2) : '');
      }
    },
    {
      id: 'g2-water', answer: 0,
      ask: q('Giẫm mạnh bàn chân xuống bãi bùn mềm thì thấy nước rịn lên quanh dấu chân.', 'Stepping firmly on soft mud makes water ooze up around the footprint.'),
      opts: [
        q('A. Trong bùn có nhiều nước, bị ép thì nước chạy ra', 'A. Mud holds lots of water that squeezes out when pressed'),
        q('B. Hơi ẩm trong không khí đọng lại thành nước quanh dấu chân', 'B. Moisture from the air settles as water around the footprint'),
        q('C. Hạt đất bị ép mạnh thì chảy ra và hoá thành nước', 'C. Soil grains pressed hard melt and turn into water')
      ],
      why: q('Bùn mềm có nhiều nước nằm giữa các hạt đất rời; khi bị ép, nước bị đẩy thoát ra ngoài.', 'Soft mud holds water between loose soil grains; pressing pushes that water out.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          rect(48, 76, 304, 60, MUD, MUD_D, 1.6, 8) +
          rect(164, 62, 72, 24, '#64748b', INK, 1.6, 6) +
          '<circle cx="146" cy="74" r="6" fill="' + WATER + '"/><circle cx="254" cy="74" r="6" fill="' + WATER + '"/>' +
          lab(200, 178, 'ép bùn -> nước rịn ra', 'press mud -> water oozes', BLUE, 22) +
          (rev ? clueMark(0) : '');
      }
    },
    {
      id: 'g2-pull', answer: 0,
      ask: q('Thử nhổ một cây cừ đã đóng lâu lên thấy rất nặng tay và bùn bám kín quanh thân gỗ.', 'Trying to pull out an old pile feels very heavy and mud clings all along the wood.'),
      opts: [
        q('A. Đất ôm sát và níu chặt mặt ngoài thân gỗ', 'A. Soil grips the outside of the wooden shaft tightly'),
        q('B. Gỗ hút nước nên nặng thêm, chỉ vì vậy mà khó nhổ', 'B. The wood soaked up water, and that weight alone is why'),
        q('C. Đầu cừ dính chặt vào lớp đá cứng nằm dưới đáy bùn', 'C. The pile tip is stuck fast to hard rock under the mud')
      ],
      why: q('Mặt ngoài thân cừ cọ sát mạnh với đất bùn xung quanh nên có lực ma sát giữ chặt cây gỗ.', 'The outside of the pile rubs tightly against surrounding soil, creating strong friction grip.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          rect(56, 66, 288, 70, MUD, MUD_D, 1.6, 8) +
          rect(192, 44, 16, 84, PILE, PILE_D, 1.6, 2) +
          S.arrow(200, 42, 200, 18, RED, 2.8) +
          S.arrow(176, 92, 176, 118, BLUE, 2.4) +
          S.arrow(224, 92, 224, 118, BLUE, 2.4) +
          lab(200, 178, 'nhổ lên rất nặng tay', 'very hard to pull up', INK, 22) +
          (rev ? clueMark(0) : '');
      }
    },
    {
      id: 'g2-venice', answer: 1,
      ask: q('Cầu đá Rialto ở Venice đứng vững hàng trăm năm trên khoảng 12 000 cọc gỗ nhỏ.', 'The stone Rialto Bridge in Venice has stood for centuries on about 12 000 small wooden piles.'),
      opts: [
        q('A. Chỉ vài cây cọc to nhất chịu nặng, các cây còn lại để dự phòng', 'A. Only a few big piles carry the load; the others are spares'),
        q('B. Rất nhiều cọc nhỏ ghép dày có thể cùng gánh công trình nặng', 'B. Many closely packed small piles can together bear a heavy structure'),
        q('C. Cầu đứng được nhờ nước kênh nâng, cọc chỉ để cầu khỏi trôi', 'C. Canal water holds the bridge up; piles just stop it drifting')
      ],
      why: q('Từng cây gỗ nhỏ không đỡ nổi cầu đá, nhưng hàng nghìn cây đóng sát nhau cùng chia gánh sức nặng.', 'One small pile cannot carry a stone bridge, yet thousands packed closely share the load together.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          rect(48, 86, 304, 52, MUD, MUD_D, 1.6, 8) +
          pileRow(68, 264, 88, 44, 10) +
          path('M68,86 Q200,42 332,86 Z', LINE, 1.8, '#cbd5e1') +
          lab(200, 178, 'cầu đá trên ~12 000 cọc', 'bridge on ~12 000 piles', INK, 22) +
          (rev ? clueMark(1) : '');
      }
    },
    {
      id: 'g2-hard', answer: 1,
      ask: q('Cùng kiểu nhà một tầng đó, xây trên vùng đất đồi cứng thì thợ không cần đóng cừ tràm.', 'Building the same single-storey house on firm hillside ground needs no wooden piles.'),
      opts: [
        q('A. Nhà xây trên đồi nhẹ hơn cùng căn nhà đó xây ở vùng bùn', 'A. A house on a hill weighs less than the same house on mud'),
        q('B. Đất cứng sẵn đã đủ chắc để chịu sức đè của móng nhà', 'B. Firm ground is already solid enough to carry the house load'),
        q('C. Đất đồi khô làm cừ tràm mục nhanh nên thợ mới không dùng', 'C. Dry hill soil rots melaleuca quickly, so workers avoid it')
      ],
      why: q('Chỉ nơi nền đất mềm nhiều nước dễ lún mới cần gia cố bằng cừ; đất cứng sẵn đã chịu được sức đè.', 'Only soft wet ground needs pile reinforcement; firm soil already supports the foundation load.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          rect(48, 84, 304, 54, '#a8a29e', LINE, 1.6, 8) +
          rect(144, 56, 112, 28, '#ffffff', LINE, 1.6, 2) +
          path('M136,56 L200,32 L264,56 Z', RED, 1.6, '#fca5a5') +
          lab(200, 178, 'đất cứng: không cần cừ', 'firm soil: no piles needed', BLUE, 22) +
          (rev ? clueMark(1) : '');
      }
    },
    {
      id: 'g2-settle', answer: 2,
      ask: q('Một căn nhà mới đóng cừ lún nhẹ vài mm trong năm đầu rồi những năm sau gần như đứng yên.', 'A new piled house settles a few mm in year one and then stays nearly still for years.'),
      opts: [
        q('A. Căn nhà khô dần, nhẹ hẳn đi nên không còn đè xuống đất', 'A. The house dries out and gets so light it stops pressing'),
        q('B. Cừ đã xuống chạm lớp đá cứng nên không thể lún thêm', 'B. The piles have reached hard rock and cannot sink further'),
        q('C. Đất dưới móng đã được ép chặt dần tới lúc cân bằng', 'C. Soil beneath the base has packed tighter until balanced')
      ],
      why: q('Khi nhà đè xuống, đất bùn còn khoảng hở bị ép chặt thêm một chút rồi đủ chắc để giữ móng ổn định.', 'Under the load, remaining soil gaps compress slightly until the packed ground holds steady.'),
      draw: function (rev) {
        return '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>' +
          rect(48, 82, 304, 54, MUD, MUD_D, 1.6, 8) +
          pileRow(120, 160, 86, 44, 7) +
          rect(116, 72, 168, 12, SLAB, LINE, 1.6, 2) +
          lab(200, 178, 'năm đầu vài mm -> đứng yên', 'few mm yr 1 -> steady', GREEN, 22) +
          (rev ? clueMark(2) : '');
      }
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'p8am-t1',
      name: q('Móng lún ít hơn hay nhiều hơn?', 'Does the base sink less or more?'),
      rule: q('Mỗi ca đổi một điều so với móng mẫu giả sử: tấm móng 1 m², 25 cây cừ dài 4 m, đè 5 tấn. Đoán độ lún.',
        'Each case changes one thing from an assumed 1 m² slab on 25 four-metre piles under 5 t. Predict sinking.'),
      cases: G1
    },
    {
      id: 'clue', task: 'p8am-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Quan sát dấu hiệu nền bùn và cọc gỗ rồi chọn ý A, B hay C đúng nhất.',
        'Look at the mud-and-pile clue and pick the best option A, B or C.'),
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
    KL.ui.addStyle('p8-mud-piles-w', '.p8am .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8am .wk-seg{flex-wrap:wrap}.p8am .wk-seg button{min-height:46px;min-width:48px}.p8am .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8am'), redraw = [];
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
      alt: q('Hình móng cừ tràm giả sử hoặc dấu hiệu nền bùn cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed piled-foundation or mud clue picture for the chosen case. Result shows only after the guess.')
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
  KL.registerWidget('p8-mud-piles/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
