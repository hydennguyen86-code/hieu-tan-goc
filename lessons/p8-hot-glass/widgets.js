/* Widget for p8-hot-glass: two guess-first games in one mount.
 * Game 0: Hai mặt ly chênh nhiều hơn hay ít hơn? (6 cases, answers [1, 0, 2, 2, 2, 1])
 * Game 1: Dấu này nói gì? (6 cases, answers [0, 1, 1, 2, 2, 0])
 * Every baseline number and scenario gap is explicitly supposed (giả sử). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', SLATE = '#64748b',
    GLASS = '#475569', HOT = '#fed7aa', TEA = '#d97706',
    COLD = '#bae6fd', STEEL = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mm|giây|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mm|s|times?)(?![a-z])/g, '$1\u00a0$2');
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

  function glassCut(cx, yTop, w, h, opts) {
    var o = opts || {}, x = cx - w / 2, bot = yTop + h;
    var wall = o.thick ? 12 : 8;
    var liqFill = o.darkTea ? TEA : o.warm ? '#fde68a' : HOT;
    var outSt = o.steel ? '#64748b' : o.warmOut ? AMBER : BLUE;
    var s = rect(x, yTop, w, h, o.steel ? STEEL : '#e2e8f0', outSt, 2.4, 4);
    var liqTop = o.low ? yTop + Math.round(h * 0.58) : yTop + Math.round(h * 0.22);
    s += rect(x + wall, yTop, w - wall * 2, h - wall, '#ffffff', RED, o.coolIn ? 1.2 : 2.2);
    if (!o.empty) s += rect(x + wall + 1, liqTop, w - wall * 2 - 2, bot - wall - liqTop, liqFill);
    if (o.steam) {
      s += '<path d="M' + (cx - 12) + ',' + (yTop - 4) + ' Q' + (cx - 18) + ',' + (yTop - 14) + ' ' + (cx - 10) + ',' + (yTop - 22) +
        ' M' + (cx + 12) + ',' + (yTop - 4) + ' Q' + (cx + 6) + ',' + (yTop - 14) + ' ' + (cx + 14) + ',' + (yTop - 22) + '" fill="none" stroke="' + SLATE + '" stroke-width="1.8"/>';
    }
    if (o.crack) {
      s += '<path d="M' + (x + 2) + ',' + (bot - 14) + ' L' + (cx - 8) + ',' + (bot - 10) + ' L' + (cx + 10) + ',' + (bot - 16) + ' L' + (x + w - 2) + ',' + (bot - 11) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
    }
    if (o.scratch) {
      s += '<path d="M' + (x + w - 3) + ',' + (yTop + 22) + ' L' + (x + w - 10) + ',' + (yTop + 34) + ' M' + (x + 3) + ',' + (yTop + 42) + ' L' + (x + 11) + ',' + (yTop + 52) + '" stroke="' + INK + '" stroke-width="1.8"/>';
    }
    return s;
  }

  function drawG1(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'darkTea') {
      s += glassCut(200, 36, 78, 78, { darkTea: true, steam: true });
      s += lab(200, 144, 'pha trà đậm màu, vẫn 90 °C', 'darker tea, still 90 °C', AMBER, 22);
    } else if (kind === 'fridgeGlass') {
      s += rect(126, 24, 148, 92, COLD, BLUE, 1.8, 8) + glassCut(200, 38, 72, 72, { steam: true });
      s += lab(200, 144, 'ly mới lấy tủ mát ra (8 °C)', 'chilled glass at 8 °C', BLUE, 22);
    } else if (kind === 'coolWater') {
      s += glassCut(200, 36, 78, 78, { warm: true });
      s += lab(200, 144, 'để nước nguội còn 55 °C', 'water cooled to 55 °C', GREEN, 22);
    } else if (kind === 'prewarm') {
      s += glassCut(200, 36, 78, 78, { warmOut: true, steam: true });
      s += lab(200, 144, 'tráng nước ấm lên 45 °C', 'prewarmed glass to 45 °C', AMBER, 22);
    } else if (kind === 'swirl') {
      s += glassCut(200, 36, 78, 78, { low: true, warmOut: true, steam: true });
      s += lab(200, 144, 'rót nhúm nhỏ, lắc ấm dần', 'small pour, swirl to warm', GREEN, 22);
    } else {
      s += glassCut(164, 36, 72, 76, { steam: true }) +
        '<circle cx="262" cy="52" r="13" fill="#fed7aa" stroke="' + SLATE + '" stroke-width="1.5"/>' +
        '<path d="M242,102 Q262,76 282,102" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="1.5"/>';
      s += lab(200, 144, 'đổi người rót, cùng cách', 'different pourer, same way', BLUE, 22);
    }

    if (revealed) {
      var res = {
        darkTea: ['≈ 30 °C (như cũ)', '≈ 30 °C (same)', BLUE],
        fridgeGlass: ['≈ 44 °C (chênh nhiều hơn)', '≈ 44 °C (larger gap)', RED],
        coolWater: ['≈ 14 °C (chênh ít hơn)', '≈ 14 °C (smaller gap)', GREEN],
        prewarm: ['≈ 21 °C (chênh ít hơn)', '≈ 21 °C (smaller gap)', GREEN],
        swirl: ['≈ 16 °C (chênh ít hơn)', '≈ 16 °C (smaller gap)', GREEN],
        otherPourer: ['≈ 30 °C (như cũ)', '≈ 30 °C (same)', BLUE]
      }[kind];
      s += '<g class="found">' +
        rect(14, 180, 372, 46, '#f8fafc', res[2], 2, 8) +
        lab(200, 200, res[0], res[1], res[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'so với mức chênh 30 °C mẫu?', 'vs 30 °C baseline gap?', RED, 22);
    }
    return s;
  }

  function drawG2(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'slowHeat') {
      s += glassCut(174, 36, 76, 76, { steam: true }) +
        KL.svg.arrow(216, 74, 254, 74, AMBER, 3) +
        rect(260, 56, 26, 36, '#fed7aa', SLATE, 1.4, 8);
      s += lab(200, 144, 'vài giây sau ngoài mới nóng', 'outer wall warms seconds later', AMBER, 22);
    } else if (kind === 'bottomRing') {
      s += glassCut(200, 36, 80, 78, { thick: true, crack: true });
      s += lab(200, 144, 'đáy ly rời thành vòng tròn', 'bottom pops off in a ring', RED, 22);
    } else if (kind === 'scratched') {
      s += glassCut(146, 36, 70, 76, { scratch: true, crack: true }) +
        glassCut(254, 36, 70, 76, { steam: true });
      s += lab(200, 144, 'ly cũ nhiều trầy nứt trước', 'scratched glass cracks first', INK, 22);
    } else if (kind === 'heatSafe') {
      s += rect(104, 42, 192, 68, '#e0f2fe', BLUE, 2, 10) +
        lab(200, 72, 'chịu nhiệt', 'heat-safe', BLUE, 22);
      s += lab(200, 144, 'đáy nồi có chữ chịu nhiệt', 'pot stamped heat-safe', BLUE, 22);
    } else if (kind === 'slowCool') {
      s += glassCut(200, 36, 76, 76, { warm: true, warmOut: true }) +
        rect(116, 114, 168, 8, '#94a3b8', SLATE, 1.2, 3);
      s += lab(200, 144, 'để nguội từ từ trên kệ', 'cools slowly on shelf', GREEN, 22);
    } else {
      s += glassCut(200, 36, 76, 76, { steel: true, steam: true });
      s += lab(200, 144, 'ly inox không bị nứt tách', 'steel cup does not crack', SLATE, 22);
    }

    if (revealed) {
      var ans = {
        slowHeat: ['A: thuỷ tinh dẫn nhiệt kém', 'A: glass conducts slowly', GREEN],
        bottomRing: ['B: chỗ nối đáy bị kéo mạnh', 'B: thick base pulled hardest', GREEN],
        scratched: ['B: vết trầy mở đường nứt', 'B: scratches start cracks', GREEN],
        heatSafe: ['C: loại này nở ít hơn', 'C: expands far less', GREEN],
        slowCool: ['C: hai mặt nguội cùng lúc', 'C: both faces cool together', GREEN],
        steelCup: ['A: dẫn nhiệt mau, bền', 'A: conducts fast, tough', GREEN]
      }[kind];
      s += '<g class="found">' +
        rect(10, 180, 380, 46, '#f0fdf4', ans[2], 2, 8) +
        lab(200, 200, ans[0], ans[1], ans[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'chọn A, B hay C?', 'pick A, B, or C?', RED, 22);
    }
    return s;
  }

  var G1_OPTS = [q('Chênh nhiều hơn', 'Larger gap'), q('Gần như vẫn thế', 'Almost the same'), q('Chênh ít hơn', 'Smaller gap')];
  var G2_OPTS = [q('A', 'A'), q('B', 'B'), q('C', 'C')];

  var GAMES = [
    {
      id: 'gap', task: 'p8gc-t1',
      name: q('Hai mặt ly chênh nhiều hơn hay ít hơn?', 'Is the gap between faces larger or smaller?'),
      rule: q('Ly mẫu giả sử: ly thuỷ tinh thường 28 °C, rót nước 90 °C, lúc chênh nhất mặt trong nóng hơn mặt ngoài 30 °C. Đoán mức chênh mới.',
        'Supposed baseline: regular glass at 28 °C, 90 °C water poured in, peak gap between inner and outer wall is 30 °C. Guess the new gap.'),
      cases: [
        { id: 'g1-0', game: 'gap', kind: 'darkTea', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử pha thêm lá trà cho nước đậm màu hơn, nhưng nước vẫn 90 °C.', 'Suppose extra tea leaves make the water darker while staying at 90 °C.'),
          why: q('Vẫn khoảng 30 °C: màu nước đậm hơn không làm đổi chênh lệch nhiệt độ hai mặt.', 'Still about 30 °C: darker tea colour does not change the temperature gap.') },
        { id: 'g1-1', game: 'gap', kind: 'fridgeGlass', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử dùng cái ly vừa lấy trong tủ mát ra, nhiệt độ ly chỉ 8 °C.', 'Suppose the glass just came out of a cool fridge at only 8 °C.'),
          why: q('Khoảng 44 °C, cao hơn hẳn mức 30 °C mẫu.', 'About 44 °C, well above the 30 °C baseline.') },
        { id: 'g1-2', game: 'gap', kind: 'coolWater', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử để nước nguội bớt xuống còn 55 °C rồi mới rót vào ly 28 °C.', 'Suppose the water cools down to 55 °C before pouring into the 28 °C glass.'),
          why: q('Khoảng 14 °C: nước đỡ nóng hơn nên mặt trong không nóng vọt quá xa mặt ngoài.', 'About 14 °C: cooler water keeps the inner wall closer to the outer wall.') },
        { id: 'g1-3', game: 'gap', kind: 'prewarm', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử tráng ly bằng nước ấm cho cả ly lên 45 °C rồi mới rót nước 90 °C.', 'Suppose we rinse the glass with warm water to 45 °C before pouring 90 °C water.'),
          why: q('Khoảng 21 °C: ly đã ấm sẵn nên khi gặp nước 90 °C hai mặt bớt chênh nhau.', 'About 21 °C: a prewarmed glass starts closer to 90 °C, cutting the wall gap.') },
        { id: 'g1-4', game: 'gap', kind: 'swirl', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử rót một nhúm nước nóng trước, lắc đều cho ly ấm dần rồi mới rót tiếp.', 'Suppose we pour a splash of hot water, swirl to warm the glass, then top up.'),
          why: q('Khoảng 16 °C: thành ly có thời gian ấm dần trước khi tiếp xúc cả ly nước nóng.', 'About 16 °C: warming the wall gradually shrinks the peak gap.') },
        { id: 'g1-5', game: 'gap', kind: 'otherPourer', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử đổi sang người khác rót nhưng vẫn cùng tốc độ và cùng lượng nước 90 °C.', 'Suppose another person pours at the same speed with the same 90 °C water.'),
          why: q('Vẫn khoảng 30 °C: đổi người rót mà giữ nguyên cách rót không làm đổi chênh nhiệt.', 'Still about 30 °C: changing who pours the same way leaves the gap unchanged.') }
      ]
    },
    {
      id: 'clue', task: 'p8gc-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu ở ly hoặc nồi rồi chọn cách giải thích hợp lí nhất (A, B hay C).',
        'Read the clue on a glass or pot and pick the most reasonable explanation (A, B, or C).'),
      cases: [
        { id: 'g2-0', game: 'clue', kind: 'slowHeat', opts: G2_OPTS, answer: 0,
          ask: q('Áp tay ngoài thành ly mới rót nước nóng, vài giây sau mới thấy nóng. A: thuỷ tinh dẫn nhiệt kém. B: nước chưa chạm mặt trong. C: không khí chặn tay lại.',
            'Touching the outside of a freshly poured glass feels hot only seconds later. A: glass conducts heat poorly. B: water missed the inner wall. C: air blocked your hand.'),
          why: q('A: thuỷ tinh dẫn nhiệt kém nên nhiệt đi từ mặt trong ra mặt ngoài mất vài giây.', 'A: glass is a poor conductor, so heat takes seconds to cross the wall.') },
        { id: 'g2-1', game: 'clue', kind: 'bottomRing', opts: G2_OPTS, answer: 1,
          ask: q('Đáy ly thuỷ tinh rời ra thành một vòng tròn gọn sau tiếng tách. A: đáy ly bị bọt khí đục thủng. B: chỗ đáy dày nối thành mỏng bị kéo mạnh nhất. C: đáy ly mềm như sáp.',
            'The glass bottom pops off in a neat ring after a crack. A: bubbles drilled the base. B: the thick-base joint gets pulled hardest. C: the base turned soft.'),
          why: q('B: chỗ đáy dày chuyển sang thành mỏng nở lệch nhau mạnh nên vết nứt hay chạy vòng đó.', 'B: uneven expansion peaks where the thick base meets the thinner wall.') },
        { id: 'g2-2', game: 'clue', kind: 'scratched', opts: G2_OPTS, answer: 1,
          ask: q('Cùng rót nước nóng, ly cũ nhiều vết trầy nứt trước ly mới láng. A: ly cũ nặng hơn. B: vết trầy là chỗ bắt đầu nứt khi bị kéo. C: ly mới chứa ít nước hơn.',
            'With the same hot water, a scratched old glass cracks before a smooth new one. A: old glass is heavier. B: scratches act as starting points when pulled. C: new glass holds less.'),
          why: q('B: thuỷ tinh chịu kéo kém nên vết trầy nhỏ dễ toác thành đường nứt trước tiên.', 'B: glass resists pulling poorly, so tiny scratches open into cracks first.') },
        { id: 'g2-3', game: 'clue', kind: 'heatSafe', opts: G2_OPTS, answer: 2,
          ask: q('Dưới đáy nồi thuỷ tinh có in chữ chịu nhiệt. A: nồi đó làm bằng nhựa trong. B: nồi không hề nóng lên khi nấu. C: loại này nở ít hơn nhiều khi nóng lên.',
            'A glass pot base is stamped heat-resistant. A: it is clear plastic. B: it stays cold while cooking. C: this glass expands far less when heated.'),
          why: q('C: thuỷ tinh chịu nhiệt nở chỉ bằng khoảng một phần ba thuỷ tinh thường nên ít kéo nhau.', 'C: heat-resistant glass expands about a third as much, reducing pull.') },
        { id: 'g2-4', game: 'clue', kind: 'slowCool', opts: G2_OPTS, answer: 2,
          ask: q('Ly thuỷ tinh thường đựng trà nóng để nguội từ từ trên kệ thì không nứt. A: trà làm cứng ly. B: ly không co lại khi nguội. C: hai mặt nguội gần như cùng lúc.',
            'A hot regular glass left to cool slowly on a shelf does not crack. A: tea hardens glass. B: it never shrinks. C: both faces cool almost together.'),
          why: q('C: nguội chậm nên mặt trong và mặt ngoài co đều nhau, không kéo lệch mạnh.', 'C: slow cooling lets inner and outer faces shrink together without sharp pull.') },
        { id: 'g2-5', game: 'clue', kind: 'steelCup', opts: G2_OPTS, answer: 0,
          ask: q('Ly inox rót thẳng nước vừa sôi không bao giờ nứt cái tách. A: kim loại dẫn nhiệt mau và không giòn. B: inox không nở khi nóng. C: nước sôi nguội hẳn trong ly inox.',
            'Boiling water poured into a stainless steel cup never cracks it. A: metal conducts heat fast and is not brittle. B: steel never expands. C: water turns cold instantly.'),
          why: q('A: kim loại dẫn nhiệt mau hơn thuỷ tinh rất nhiều và chịu kéo dẻo hơn nên không nứt giòn.', 'A: metal conducts heat far faster than glass and is not brittle.') }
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
    KL.ui.addStyle('p8-hot-glass-w', '.p8gc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8gc .wk-seg{flex-wrap:wrap}.p8gc .wk-seg button{min-height:46px;min-width:48px}.p8gc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8gc'), redraw = [];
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
  KL.registerWidget('p8-hot-glass/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
