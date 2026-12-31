/* Widget for p8-load-line: two guess-first games in one mount.
 * Game 0: Ghe ngập sâu hơn hay nổi cao hơn? (6 cases, answers [0, 1, 1, 2, 2, 0])
 * Game 1: Dấu này nói gì? (6 cases, answers [1, 0, 0, 2, 2, 1])
 * Every scenario and draft number is explicitly supposed (giả sử).
 * Moss band inference in Game 1 case 1 is noted as an observational inference in BAN-GIAO.md. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', SLATE = '#64748b',
    HULL = '#92400e', HULL_ST = '#78350f',
    SAND = '#eab308', SAND_ST = '#a16207',
    FRESH = '#bae6fd', SEA = '#38bdf8', WATER_ST = '#0284c7',
    FOAM = '#e2e8f0', IRON = '#475569';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (tấn|kg|m|cm|mm|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (tonnes?|kg|m|cm|mm|times?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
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

  function boatSide(x, y, w, h0, opts) {
    var o = opts || {};
    var waterY = o.waterY || (y + 34);
    var waterFill = o.sea ? SEA : FRESH;
    var s = rect(24, waterY, 352, 118 - waterY, waterFill, WATER_ST, 1.3, 6);
    var tl = x, tr = x + w, bl = x + 16, br = x + w - 16, by = y + h0;
    if (o.tilt === 'stern') {
      s += '<polygon points="' + tl + ',' + (y - 6) + ' ' + tr + ',' + (y + 6) + ' ' + br + ',' + (by + 6) + ' ' + bl + ',' + (by - 6) + '" fill="' + HULL + '" stroke="' + HULL_ST + '" stroke-width="2"/>';
    } else {
      s += '<polygon points="' + tl + ',' + y + ' ' + tr + ',' + y + ' ' + br + ',' + by + ' ' + bl + ',' + by + '" fill="' + HULL + '" stroke="' + HULL_ST + '" stroke-width="2"/>';
    }
    var markFill = o.yellowMark ? '#fde047' : '#ffffff';
    var markY = y + 16;
    if (!o.noMark) {
      s += rect(x + w / 2 - 18, markY, 36, 7, markFill, INK, 1.4, 2);
    }
    if (o.sand) {
      s += '<polygon points="' + (x + 26) + ',' + y + ' ' + (x + w / 2) + ',' + (y - 16) + ' ' + (x + w - 26) + ',' + y + '" fill="' + SAND + '" stroke="' + SAND_ST + '" stroke-width="1.4"/>';
    }
    if (o.bricks) {
      s += rect(x + 42, y - 14, 28, 14, '#b91c1c', '#7f1d1d', 1.2, 2);
      s += rect(x + 74, y - 14, 28, 14, '#b91c1c', '#7f1d1d', 1.2, 2);
      s += rect(x + 106, y - 14, 28, 14, '#b91c1c', '#7f1d1d', 1.2, 2);
    }
    if (o.foam) {
      s += '<polygon points="' + (x + 18) + ',' + y + ' ' + (x + w / 2) + ',' + (y - 26) + ' ' + (x + w - 18) + ',' + y + '" fill="' + FOAM + '" stroke="' + SLATE + '" stroke-width="1.4"/>';
    }
    if (o.iron) {
      s += rect(x + 30, y + h0 - 14, w - 60, 10, IRON, INK, 1.2, 2);
    }
    if (o.rain) {
      s += rect(bl + 4, by - 12, w - 40, 9, SEA, WATER_ST, 1.1, 2);
    }
    if (o.moss) {
      s += rect(x + 10, y + 10, w - 20, 8, '#16a34a', '#166534', 1, 2);
    }
    return s;
  }

  function boatFront(cx, y, w, h0, tiltLeft) {
    var waterY = y + 36;
    var s = rect(24, waterY, 352, 118 - waterY, FRESH, WATER_ST, 1.3, 6);
    var d = tiltLeft ? 10 : 0;
    s += '<polygon points="' + (cx - w / 2) + ',' + (y + d) + ' ' + (cx + w / 2) + ',' + (y - d) + ' ' +
      (cx + w / 2 - 12) + ',' + (y + h0 - d) + ' ' + (cx - w / 2 + 12) + ',' + (y + h0 + d) + '" fill="' + HULL + '" stroke="' + HULL_ST + '" stroke-width="2"/>';
    s += rect(cx - w / 2 + 14, y + d - 12, 34, 14, SAND, SAND_ST, 1.3, 2);
    return s;
  }

  function drawG1(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'addBricks') {
      s += boatSide(116, 42, 168, 52, { bricks: true, waterY: 70 });
      s += KL.svg.arrow(200, 10, 200, 26, RED, 2.8);
      s += lab(200, 138, 'chất thêm 1 tấn gạch', 'add 1 tonne of bricks', RED, 22);
    } else if (kind === 'paintYellow') {
      s += boatSide(116, 38, 168, 52, { sand: true, yellowMark: true, waterY: 68 });
      s += lab(200, 138, 'sơn vạch trắng sang vàng', 'repaint mark to yellow', AMBER, 22);
    } else if (kind === 'deepRiver') {
      s += boatSide(116, 34, 168, 50, { sand: true, waterY: 64 });
      s += lab(200, 138, 'sông sâu 4 m ra 12 m', '4 m to 12 m deep river', BLUE, 22);
    } else if (kind === 'unload') {
      s += boatSide(116, 38, 168, 52, { sand: true, waterY: 68 });
      s += KL.svg.arrow(200, 28, 200, 10, GREEN, 2.8);
      s += lab(200, 138, 'bốc bớt 2 tấn hàng', 'unload 2 tonnes', GREEN, 22);
    } else if (kind === 'toSea') {
      s += boatSide(116, 38, 168, 52, { sand: true, sea: true, waterY: 68 });
      s += lab(200, 138, 'đưa nguyên ghe ra biển', 'move same boat to sea', WATER_ST, 22);
    } else {
      s += boatSide(116, 42, 168, 52, { rain: true, waterY: 70 });
      s += lab(200, 138, 'nước mưa đọng nửa tấn', '0.5 tonne rain in hull', BLUE, 22);
    }

    if (revealed) {
      var res = {
        addBricks: ['≈ 88 cm (ngập sâu hơn)', '≈ 88 cm (sinks deeper)', RED],
        paintYellow: ['≈ 80 cm (vẫn thế)', '≈ 80 cm (same)', BLUE],
        deepRiver: ['≈ 80 cm (vẫn thế)', '≈ 80 cm (same)', BLUE],
        unload: ['≈ 64 cm (nổi cao hơn)', '≈ 64 cm (floats higher)', GREEN],
        toSea: ['≈ 78 cm (nổi cao hơn)', '≈ 78 cm (floats higher)', GREEN],
        rainInHull: ['≈ 84 cm (ngập sâu hơn)', '≈ 84 cm (sinks deeper)', RED]
      }[kind];
      s += '<g class="found">' +
        rect(20, 180, 360, 46, '#f8fafc', res[2], 2, 8) +
        lab(200, 200, res[0], res[1], res[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'so với mức 80 cm mẫu?', 'vs 80 cm baseline?', RED, 22);
    }
    return s;
  }

  function drawG2(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'listLeft') {
      s += boatFront(200, 34, 132, 54, true);
      s += lab(200, 138, 'mạn trái ngập sâu hơn', 'left side sits lower', AMBER, 22);
    } else if (kind === 'mossBand') {
      s += boatSide(116, 30, 168, 52, { moss: true, waterY: 66 });
      s += lab(200, 138, 'vệt rong cao hơn mặt nước', 'moss band above water', GREEN, 22);
    } else if (kind === 'emptyBoat') {
      s += boatSide(116, 26, 168, 52, { waterY: 68 });
      s += lab(200, 138, 'ghe trống, vạch cao vút', 'empty boat, mark high', BLUE, 22);
    } else if (kind === 'foamLoad') {
      s += boatSide(116, 36, 168, 50, { foam: true, waterY: 70 });
      s += lab(200, 138, 'chở mút xốp đầy có ngọn', 'piled high with foam', SLATE, 22);
    } else if (kind === 'ironLoad') {
      s += boatSide(116, 48, 168, 52, { iron: true, waterY: 64 });
      s += lab(200, 138, 'sắt mới lót đáy đã tới vạch', 'iron layer reaches mark', RED, 22);
    } else {
      s += boatSide(116, 38, 168, 50, { tilt: 'stern', waterY: 68 });
      s += lab(200, 138, 'mũi chổng, lái thấp', 'bow up, stern low', AMBER, 22);
    }

    if (revealed) {
      var ans = {
        listLeft: ['B: hàng dồn bên trái', 'B: load piled on left', GREEN],
        mossBand: ['A: trước từng ngập tới đó', 'A: once sat that deep', GREEN],
        emptyBoat: ['A: nhẹ nên chiếm ít nước', 'A: light, less water', GREEN],
        foamLoad: ['C: cồng kềnh nhưng nhẹ', 'C: bulky yet light', GREEN],
        ironLoad: ['C: ít chỗ nhưng rất nặng', 'C: compact yet heavy', GREEN],
        sternLow: ['B: hàng dồn về phía sau', 'B: load piled at stern', GREEN]
      }[kind];
      s += '<g class="found">' +
        rect(20, 180, 360, 46, '#f0fdf4', ans[2], 2, 8) +
        lab(200, 200, ans[0], ans[1], ans[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'chọn A, B hay C?', 'pick A, B, or C?', RED, 22);
    }
    return s;
  }

  var G1_OPTS = [q('Ngập sâu hơn', 'Sinks deeper'), q('Gần như vẫn thế', 'Almost the same'), q('Nổi cao hơn', 'Floats higher')];
  var G2_OPTS = [q('A', 'A'), q('B', 'B'), q('C', 'C')];

  var GAMES = [
    {
      id: 'draft', task: 'p8vm-t1',
      name: q('Ghe ngập sâu hơn hay nổi cao hơn?', 'Does the boat sink deeper or float higher?'),
      rule: q('Ghe mẫu giả sử: tổng 10 tấn trong nước ngọt, ngập 80 cm. Đoán mức ngập mới.',
        'Supposed baseline: 10 tonnes total in freshwater, 80 cm deep. Guess the new level.'),
      cases: [
        { id: 'g1-0', game: 'draft', kind: 'addBricks', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử chất thêm 1 tấn gạch vào khoang ghe mẫu đang đậu yên.', 'Suppose 1 tonne of bricks is added to the baseline boat at rest.'),
          why: q('Ngập khoảng 88 cm: ghe nặng thêm nên cần chiếm thêm nước để cân bằng.', 'About 88 cm deep: extra weight needs more displaced water to balance.') },
        { id: 'g1-1', game: 'draft', kind: 'paintYellow', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử chỉ sơn lại vạch mớn nước từ màu trắng sang màu vàng, không đổi hàng.', 'Suppose the load mark is repainted from white to yellow with the same load.'),
          why: q('Vẫn khoảng 80 cm: màu sơn đổi không làm đổi cân nặng hay nước.', 'Still about 80 cm: paint colour does not alter weight or water.') },
        { id: 'g1-2', game: 'draft', kind: 'deepRiver', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử kéo ghe mẫu từ đoạn sông sâu 4 m ra đoạn sông sâu 12 m cùng nước ngọt.', 'Suppose the boat moves from a 4 m river stretch to a 12 m stretch of the same freshwater.'),
          why: q('Vẫn khoảng 80 cm: ghe và hàng vẫn nặng 10 tấn như cũ.', 'Still about 80 cm: boat and cargo still weigh 10 tonnes.') },
        { id: 'g1-3', game: 'draft', kind: 'unload', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử bốc bớt 2 tấn hàng ra khỏi khoang ghe mẫu lên bờ.', 'Suppose 2 tonnes of cargo are unloaded from the baseline boat onto shore.'),
          why: q('Còn khoảng 64 cm: ghe nhẹ đi nên chỉ cần phần chìm nhỏ hơn.', 'About 64 cm deep: a lighter boat needs a smaller sunk part.') },
        { id: 'g1-4', game: 'draft', kind: 'toSea', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử đưa nguyên ghe mẫu còn đủ hàng từ nước sông ra vùng nước biển.', 'Suppose the same loaded boat moves from river water into seawater.'),
          why: q('Còn khoảng 78 cm: chỉ nhô lên một chút, dù ghe và hàng vẫn nặng 10 tấn.', 'About 78 cm deep: it rises only slightly, though boat and cargo still weigh 10 tonnes.') },
        { id: 'g1-5', game: 'draft', kind: 'rainInHull', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử mưa to đọng nửa tấn nước dưới đáy khoang ghe mẫu mà chưa bơm ra.', 'Suppose heavy rain leaves 0.5 tonne of water inside the hull unpumped.'),
          why: q('Ngập khoảng 84 cm: nước đọng trong khoang cũng tính vào sức nặng của ghe.', 'About 84 cm deep: water pooled inside adds directly to the boat’s weight.') }
      ]
    },
    {
      id: 'clue', task: 'p8vm-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu ở bến sông rồi chọn cách giải thích hợp lí nhất (A, B hay C).',
        'Read the river-dock clue and pick the most reasonable explanation (A, B, or C).'),
      cases: [
        { id: 'g2-0', game: 'clue', kind: 'listLeft', opts: G2_OPTS, answer: 1,
          ask: q('Ghe đang đậu yên mà mạn trái ngập sâu hơn mạn phải rõ rệt. A: nước bên trái loãng hơn. B: hàng đang dồn lệch sang bên trái. C: ván mạn phải bị mục.',
            'At rest, the left side sits clearly deeper than the right. A: water on the left is thinner. B: cargo is piled toward the left side. C: right planks are rotten.'),
          why: q('B: hàng dồn sang bên trái làm bên đó nặng hơn nên nghiêng thấp xuống.', 'B: cargo shifted left makes that side heavier, tilting it down.') },
        { id: 'g2-1', game: 'clue', kind: 'mossBand', opts: G2_OPTS, answer: 0,
          ask: q('Thân ghe trống có một dải rong xanh bám ngang, cao hẳn trên mặt nước hiện tại. A: trước đó ghe từng ngập sâu tới vệt rong. B: rong tự leo lên mạn khô. C: sơn xanh bị phai.',
            'An empty hull has a green moss band well above today’s waterline. A: the boat earlier sat submerged up to that band. B: moss climbs dry wood. C: green paint faded.'),
          why: q('A: vệt rong cho thấy mực nước trước đó từng ngập tới ngang đó khi ghe chở nặng.', 'A: the moss band marks how deep the hull sat when heavily loaded earlier.') },
        { id: 'g2-2', game: 'clue', kind: 'emptyBoat', opts: G2_OPTS, answer: 0,
          ask: q('Ghe không chở hàng nổi cao, vạch sơn trắng nằm cách mặt nước một khoảng lớn. A: ghe nhẹ nên chỉ chiếm ít nước. B: ghe bị rỗng không có đáy. C: nước sông đang chảy xiết.',
            'An empty boat rides high with its white mark far above the water. A: it is light, so it displaces little water. B: it has no bottom. C: the river flows fast.'),
          why: q('A: khi trống hàng ghe nhẹ, chỉ cần ngập phần nhỏ là lực đẩy đã đủ.', 'A: empty means light, so only a small sunk part balances its weight.') },
        { id: 'g2-3', game: 'clue', kind: 'foamLoad', opts: G2_OPTS, answer: 2,
          ask: q('Ghe chất đầy mút xốp cao có ngọn nhưng vạch sơn vẫn còn trên mặt nước xa. A: vạch sơn bị vẽ nhầm. B: mút xốp hút nước cho nhẹ. C: mút xốp cồng kềnh nhưng rất nhẹ.',
            'A boat piled high with foam still has its mark well above water. A: mark painted wrong. B: foam drinks water. C: foam is bulky yet very light.'),
          why: q('C: mút xốp chiếm nhiều chỗ trong khoang nhưng tổng khối lượng nhỏ.', 'C: foam takes lots of space yet weighs very little overall.') },
        { id: 'g2-4', game: 'clue', kind: 'ironLoad', opts: G2_OPTS, answer: 2,
          ask: q('Ghe chở sắt thép mới trải một lớp mỏng dưới đáy khoang mà vạch sơn đã chạm nước. A: sắt nam châm hút đáy sông. B: khoang ghe bị thủng. C: sắt ít chỗ nhưng rất nặng.',
            'Steel bars barely cover the hull floor, yet the mark already touches water. A: steel pulls the riverbed. B: the hull leaks. C: steel takes little space yet is very heavy.'),
          why: q('C: sắt có khối lượng riêng rất lớn nên lớp mỏng đã nặng bằng sức chở cho phép.', 'C: steel is very dense, so a thin layer already reaches the weight limit.') },
        { id: 'g2-5', game: 'clue', kind: 'sternLow', opts: G2_OPTS, answer: 1,
          ask: q('Ghe đậu yên mà mũi chổng cao, phần lái phía sau ngập thấp hẳn xuống. A: nước phía mũi mặn hơn. B: hàng nặng đang dồn về phía sau lái. C: gió thổi ngược từ đuôi.',
            'At rest, the bow tilts high while the stern sits low. A: water at the bow is saltier. B: heavy load is piled toward the stern. C: wind blows from behind.'),
          why: q('B: hàng nặng dồn về phía sau làm đuôi ghe chìm sâu còn mũi nhổng lên.', 'B: heavy cargo at the back pushes the stern down and lifts the bow.') }
      ]
    }
  ];

  var NEED = 4;
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-load-line-w', '.p8vm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8vm .wk-seg{flex-wrap:wrap}.p8vm .wk-seg button{min-height:46px;min-width:48px}.p8vm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8vm'), redraw = [];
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

    var pic = KL.svg.create(400, 244, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = st.game === 0 ? drawG1(now().kind, !!st.shown[st.game]) : drawG2(now().kind, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('p8-load-line/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
