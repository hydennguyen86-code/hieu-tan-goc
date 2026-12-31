/* Widget for c8-seed-brine: two guess-first games in one mount.
 * Game 0: Hạt nổi nhiều hơn hay ít hơn? (6 cases, answers [1, 0, 2, 2, 2, 1])
 * Game 1: Dấu này nói gì? (6 cases, answers [0, 2, 2, 1, 1, 0])
 * Every scenario and grain count is explicitly supposed (giả sử).
 * Bubbles lifting a full grain in Game 1 case 5 is an inference noted in BAN-GIAO.md. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    BUCKET = '#e2e8f0', BUCKET_ST = '#64748b',
    FRESH = '#bae6fd', BRINE = '#7dd3fc', WATER_ST = '#0284c7',
    GRAIN = '#eab308', GRAIN_ST = '#a16207', EGG = '#fed7aa';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|mL|L|cm|hạt|phút|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|mL|L|cm|grains?|min|times?)(?![a-z])/g, '$1\u00a0$2');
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
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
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

  function grain(cx, cy, kind) {
    if (kind === 'full') {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="8" ry="4.5" fill="' + GRAIN + '" stroke="' + GRAIN_ST + '" stroke-width="1.4"/>';
    }
    if (kind === 'half') {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="8" ry="4.5" fill="#ffffff" stroke="' + GRAIN_ST + '" stroke-width="1.4"/>' +
        '<path d="M' + (cx - 8) + ',' + cy + ' Q' + cx + ',' + (cy + 7) + ' ' + (cx + 8) + ',' + cy + ' Z" fill="' + GRAIN + '"/>';
    }
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="8" ry="4.5" fill="#ffffff" stroke="' + GRAIN_ST + '" stroke-width="1.4"/>';
  }
  function egg(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="9" fill="' + EGG + '" stroke="' + AMBER + '" stroke-width="1.6"/>';
  }
  function saltDots(x0, y0, w, h0, count) {
    var s = '', i;
    for (i = 0; i < count; i++) {
      var x = x0 + ((i * 31 + 11) % w);
      var y = y0 + ((i * 19 + 7) % h0);
      s += circ(x, y, 2, '#ffffff');
    }
    return s;
  }
  function bucket(x, y, w, h0, opts) {
    var o = opts || {};
    var topL = x, topR = x + w, botL = x + 14, botR = x + w - 14, botY = y + h0;
    var liqY = y + (o.liqTop || 20);
    var liqFill = o.fresh ? FRESH : BRINE;
    var strokeC = o.bucketStroke || BUCKET_ST;
    var fillC = o.bucketFill || BUCKET;
    var s = '<polygon points="' + topL + ',' + y + ' ' + topR + ',' + y + ' ' + botR + ',' + botY + ' ' + botL + ',' + botY + '" fill="' + fillC + '" stroke="' + strokeC + '" stroke-width="2"/>';
    s += '<polygon points="' + (topL + 4) + ',' + liqY + ' ' + (topR - 4) + ',' + liqY + ' ' + (botR - 2) + ',' + (botY - 3) + ' ' + (botL + 2) + ',' + (botY - 3) + '" fill="' + liqFill + '" stroke="' + WATER_ST + '" stroke-width="1.3"/>';
    if (!o.fresh) s += saltDots(botL + 6, liqY + 8, w - 40, h0 - (o.liqTop || 20) - 18, o.dots || 14);
    if (o.undissolved) {
      var i;
      for (i = 0; i < 11; i++) s += circ(botL + 10 + i * ((w - 48) / 10), botY - 8, 2.6, '#ffffff', SLATE, 0.8);
    }
    return s;
  }

  function drawG1(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'colour') {
      s += bucket(46, 18, 126, 94, { bucketFill: '#fecaca', bucketStroke: RED });
      s += KL.svg.arrow(182, 66, 218, 66, BLUE, 3);
      s += bucket(228, 18, 126, 94, { bucketFill: '#bbf7d0', bucketStroke: GREEN });
      s += lab(200, 138, 'đổi xô đỏ sang xanh', 'red to green bucket', INK, 22);
    } else if (kind === 'moreSalt') {
      s += bucket(126, 26, 148, 86, { dots: 22 });
      s += rect(170, 6, 60, 16, '#ffffff', SLATE, 1.4, 4);
      s += KL.svg.arrow(200, 24, 200, 42, AMBER, 2.8);
      s += lab(200, 138, 'thêm 0,5 kg muối tan', '+0.5 kg dissolved salt', BLUE, 22);
    } else if (kind === 'moreWater') {
      s += bucket(126, 26, 148, 86, { liqTop: 12, dots: 8 });
      s += KL.svg.arrow(200, 6, 200, 32, WATER_ST, 3);
      s += lab(200, 138, 'đổ thêm 5 kg nước lã', 'add 5 kg plain water', WATER_ST, 22);
    } else if (kind === 'lessSalt') {
      s += bucket(126, 22, 148, 90, { dots: 7 });
      s += lab(200, 138, 'chỉ pha 1 kg muối', 'only 1 kg of salt', AMBER, 22);
    } else if (kind === 'winnowed') {
      s += bucket(126, 22, 148, 90, { dots: 14 });
      s += grain(168, 96, 'full') + grain(200, 98, 'full') + grain(232, 96, 'full');
      s += lab(200, 138, 'bao đã quạt sạch lép', 'winnowed seed bag', GREEN, 22);
    } else {
      s += bucket(38, 22, 118, 90, { dots: 12 });
      s += KL.svg.arrow(164, 66, 198, 66, BLUE, 3);
      s += bucket(208, 40, 156, 72, { liqTop: 16, dots: 12 });
      s += lab(200, 138, 'múc sang chậu rộng', 'move to wider basin', INK, 22);
    }

    if (revealed) {
      var res = {
        colour: ['≈ 50 hạt (như cũ)', '≈ 50 (same)', BLUE],
        moreSalt: ['≈ 75 hạt (nhiều hơn)', '≈ 75 (more float)', AMBER],
        moreWater: ['≈ 30 hạt (ít hơn)', '≈ 30 (fewer float)', GREEN],
        lessSalt: ['≈ 35 hạt (ít hơn)', '≈ 35 (fewer float)', GREEN],
        winnowed: ['≈ 25 hạt (ít hơn)', '≈ 25 (fewer float)', GREEN],
        wideBasin: ['≈ 50 hạt (như cũ)', '≈ 50 (same)', BLUE]
      }[kind];
      s += '<g class="found">' +
        rect(20, 180, 360, 46, '#f8fafc', res[2], 2, 8) +
        lab(200, 200, res[0], res[1], res[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'so với 50 hạt mẫu?', 'vs 50-grain baseline?', RED, 22);
    }
    return s;
  }

  function drawG2(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'squish') {
      s += rect(100, 18, 200, 92, '#f8fafc', SLATE, 1.5, 10);
      s += grain(170, 64, 'empty') + grain(230, 64, 'empty');
      s += lab(200, 138, 'bóp xẹp, ruột rỗng', 'flat when pressed', AMBER, 22);
    } else if (kind === 'hover') {
      s += bucket(126, 18, 148, 92, { dots: 14 });
      s += grain(182, 70, 'half') + grain(218, 72, 'half');
      s += lab(200, 138, 'lơ lửng giữa xô', 'hovering mid-bucket', BLUE, 22);
    } else if (kind === 'saturated') {
      s += bucket(126, 18, 148, 92, { dots: 22, undissolved: true });
      s += lab(200, 138, 'khuấy lâu vẫn lạo xạo', 'still gritty after long stir', RED, 22);
    } else if (kind === 'whiteDust') {
      s += rect(92, 18, 216, 92, '#f8fafc', SLATE, 1.5, 10);
      s += grain(162, 64, 'full') + grain(200, 64, 'full') + grain(238, 64, 'full');
      s += circ(160, 60, 2.2, '#ffffff', SLATE, 0.8) + circ(202, 61, 2.2, '#ffffff', SLATE, 0.8) + circ(236, 60, 2.2, '#ffffff', SLATE, 0.8);
      s += lab(200, 138, 'hạt khô bám bụi trắng', 'white dust on dry seed', SLATE, 22);
    } else if (kind === 'fifthBatch') {
      s += bucket(46, 18, 126, 92, { dots: 16 }) + egg(109, 44);
      s += bucket(228, 18, 126, 92, { dots: 9 }) + egg(291, 72);
      s += lab(200, 138, 'mẻ 5: trứng xuống thấp', 'batch 5: egg sits lower', AMBER, 22);
    } else {
      s += bucket(126, 18, 148, 92, { dots: 14 });
      s += grain(184, 44, 'full') + circ(178, 40, 3, '#ffffff', WATER_ST, 1.2) + circ(190, 39, 2.6, '#ffffff', WATER_ST, 1.2);
      s += grain(220, 46, 'full') + circ(214, 42, 2.8, '#ffffff', WATER_ST, 1.2);
      s += lab(200, 138, 'hạt chắc có bọt bám', 'full grains with bubbles', BLUE, 22);
    }

    if (revealed) {
      var ans = {
        squish: ['A: hạt lép, chỉ vỏ', 'A: empty husk only', GREEN],
        hover: ['C: nặng cỡ nước nó gạt', 'C: matches water density', GREEN],
        saturated: ['C: nước đã bão hoà', 'C: brine is saturated', GREEN],
        whiteDust: ['B: chưa rửa hết muối', 'B: salt not rinsed off', GREEN],
        fifthBatch: ['B: nước muối đã nhạt', 'B: brine got weaker', GREEN],
        bubbles: ['A: bọt khí kéo nổi lên', 'A: bubbles lift it up', GREEN]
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

  var G1_OPTS = [q('Nhiều hơn', 'More float'), q('Gần như vẫn thế', 'Almost the same'), q('Ít hơn', 'Fewer float')];
  var G2_OPTS = [q('A', 'A'), q('B', 'B'), q('C', 'C')];

  var GAMES = [
    {
      id: 'float', task: 'c8hl-t1',
      name: q('Hạt nổi nhiều hơn hay ít hơn?', 'Do more or fewer grains float?'),
      rule: q('Xô mẫu giả sử: 10 kg nước, 1,5 kg muối tan hết, thả 200 hạt thì 50 hạt nổi. Đoán số hạt nổi mới.',
        'Supposed baseline: 10 kg water, 1.5 kg dissolved salt, 50 of 200 grains float. Guess how floaters change.'),
      cases: [
        { id: 'g1-0', game: 'float', kind: 'colour', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử đổ đúng xô nước muối mẫu sang xô nhựa màu xanh cùng cỡ rồi thả 200 hạt.', 'Suppose you pour the baseline brine into a green bucket of the same size and drop 200 grains.'),
          why: q('Vẫn khoảng 50 hạt nổi: màu của xô không đổi độ mặn của nước.', 'Still about 50 float: bucket colour does not change brine density.') },
        { id: 'g1-1', game: 'float', kind: 'moreSalt', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử khuấy tan thêm 0,5 kg muối vào xô mẫu rồi mới thả 200 hạt.', 'Suppose you dissolve 0.5 kg more salt in the baseline bucket before dropping 200 grains.'),
          why: q('Khoảng 75 hạt nổi: nước muối đậm hơn, mỗi lít nặng hơn nên đẩy nhiều hạt nổi lên.', 'About 75 float: stronger brine is denser and pushes more grains up.') },
        { id: 'g1-2', game: 'float', kind: 'moreWater', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử đổ thêm 5 kg nước lã vào xô mẫu, khuấy đều rồi thả 200 hạt.', 'Suppose you pour 5 kg of plain water into the baseline bucket, stir, and drop 200 grains.'),
          why: q('Còn khoảng 30 hạt nổi: thêm nước lã làm nước muối loãng và nhẹ hơn.', 'About 30 float: adding plain water dilutes and lightens the brine.') },
        { id: 'g1-3', game: 'float', kind: 'lessSalt', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử vẫn dùng 10 kg nước nhưng chỉ khuấy tan 1 kg muối rồi thả 200 hạt.', 'Suppose you use 10 kg of water with only 1 kg of salt dissolved, then drop 200 grains.'),
          why: q('Còn khoảng 35 hạt nổi: ít muối hơn nên nước nhạt hơn xô mẫu.', 'About 35 float: less salt makes the brine weaker than the baseline.') },
        { id: 'g1-4', game: 'float', kind: 'winnowed', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử nước muối y như mẫu nhưng 200 hạt lấy từ bao đã quạt sạch gần hết hạt lép.', 'Suppose the brine matches the baseline, but 200 grains come from a bag already winnowed of empty husks.'),
          why: q('Còn khoảng 25 hạt nổi: hạt lép đã bị quạt bớt trước khi thả vào xô.', 'About 25 float: most empty husks were already blown away earlier.') },
        { id: 'g1-5', game: 'float', kind: 'wideBasin', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử múc đúng xô nước muối mẫu sang cái chậu rộng hơn rồi thả 200 hạt.', 'Suppose you move the exact baseline brine into a wider basin and drop 200 grains.'),
          why: q('Vẫn khoảng 50 hạt nổi: đổi sang chậu rộng không đổi khối lượng riêng của nước.', 'Still about 50 float: a wider basin does not change the brine’s density.') }
      ]
    },
    {
      id: 'clue', task: 'c8hl-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu ngoài sân rồi chọn ý giải thích hợp lí nhất (A, B hay C).',
        'Read the yard clue and pick the most reasonable explanation (A, B, or C).'),
      cases: [
        { id: 'g2-0', game: 'clue', kind: 'squish', opts: G2_OPTS, answer: 0,
          ask: q('Bóp thử một hạt vừa vớt trên mặt nước thấy xẹp hẳn, bên trong rỗng. A: hạt lép chỉ có vỏ trấu. B: hạt chắc bị ngấm nước. C: muối làm tan mất ruột hạt.',
            'Squeezing a skimmed floating grain flattens it completely; it is hollow inside. A: empty husk only. B: full seed soaked in water. C: salt dissolved the inside.'),
          why: q('A: bóp xẹp và rỗng cho thấy đó là hạt lép chỉ có vỏ trấu.', 'A: flattening empty shows it is an empty husk with no kernel.') },
        { id: 'g2-1', game: 'clue', kind: 'hover', opts: G2_OPTS, answer: 2,
          ask: q('Một hạt lơ lửng giữa xô nước muối, không nổi hẳn lên mặt cũng không chìm xuống đáy. A: nước muối hết mặn. B: hạt đang mọc rễ. C: hạt nặng xấp xỉ phần nước nó chiếm chỗ.',
            'A grain hovers mid-bucket, neither rising to the top nor sinking. A: brine lost its salt. B: grain is sprouting. C: grain weighs about as much as the water it displaces.'),
          why: q('C: hạt lơ lửng có khối lượng riêng xấp xỉ khối lượng riêng của nước muối.', 'C: a hovering grain has nearly the same density as the brine.') },
        { id: 'g2-2', game: 'clue', kind: 'saturated', opts: G2_OPTS, answer: 2,
          ask: q('Khuấy rất lâu mà đáy xô vẫn còn lớp muối trắng lạo xạo không tan thêm. A: muối bị ẩm nên không tan. B: nước quá lạnh nên đóng cứng. C: nước đã bão hoà muối.',
            'After long stirring, a gritty salt layer still stays at the bottom. A: damp salt refuses to dissolve. B: water froze solid. C: the water is saturated with salt.'),
          why: q('C: khuấy rất lâu vẫn còn muối không tan thêm nghĩa là dung dịch đã bão hoà.', 'C: salt left after thorough stirring means the brine is saturated.') },
        { id: 'g2-3', game: 'clue', kind: 'whiteDust', opts: G2_OPTS, answer: 1,
          ask: q('Mớ hạt chìm đem phơi khô thấy ngoài vỏ trấu bám lớp bụi trắng mịn. A: hạt đã ra mầm sớm. B: chưa rửa hết muối bám ngoài vỏ. C: trấu bị bạc màu do nắng.',
            'Dried sunk grains show fine white dust on the husks. A: seeds sprouted early. B: salt was not rinsed off the husks. C: sunlight bleached the husks.'),
          why: q('B: khi nước khô đi, muối còn sót trên vỏ đọng lại thành lớp bụi trắng.', 'B: as water dried, leftover salt on the husks crystallised as white dust.') },
        { id: 'g2-4', game: 'clue', kind: 'fifthBatch', opts: G2_OPTS, answer: 1,
          ask: q('Sau năm mẻ trút lúa ướt liên tiếp, thả lại quả trứng thấy trứng chìm thấp hơn mẻ đầu. A: quả trứng nặng thêm. B: nước muối đã nhạt bớt. C: xô nhựa bị nở rộng.',
            'After five wet seed batches, the same egg sits lower than in batch 1. A: the egg got heavier. B: the brine weakened. C: the bucket expanded.'),
          why: q('B: nước bám theo các mẻ lúa ướt làm nước muối loãng dần nên trứng chìm thấp hơn.', 'B: water carried in by wet batches diluted the brine, so the egg sits lower.') },
        { id: 'g2-5', game: 'clue', kind: 'bubbles', opts: G2_OPTS, answer: 0,
          ask: q('Vài hạt ruột chắc vẫn nổi trên mặt, nhìn kĩ thấy nhiều bọt khí nhỏ bám quanh vỏ. A: bọt khí đang kéo hạt lên. B: hạt chắc nhẹ hơn nước lã. C: muối đổi vỏ hạt thành xốp.',
            'A few full grains still float, covered with tiny clinging bubbles. A: bubbles are lifting them up. B: full grains are lighter than water. C: salt turned husks into foam.'),
          why: q('A: bọt khí bám quanh vỏ làm tăng phần thể tích đẩy lên nên kéo hạt nổi tạm.', 'A: clinging bubbles boost upward lift and float the grain temporarily.') }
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
    KL.ui.addStyle('c8-seed-brine-w', '.c8hl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8hl .wk-seg{flex-wrap:wrap}.c8hl .wk-seg button{min-height:46px;min-width:48px}.c8hl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8hl'), redraw = [];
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
  KL.registerWidget('c8-seed-brine/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
