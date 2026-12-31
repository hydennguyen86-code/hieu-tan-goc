/* Widget for p8-steamer: two guess-first games in one mount.
 * Game 0: Bánh chín mau hơn hay lâu hơn? (6 cases, answers [2, 0, 0, 1, 1, 2])
 * Game 1: Dấu này nói gì? (6 cases, answers [1, 2, 2, 0, 0, 1])
 * Every baseline number and scenario time is explicitly supposed (giả sử). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', SLATE = '#64748b',
    POT = '#cbd5e1', POT_ST = '#475569',
    WATER = '#38bdf8', WATER_ST = '#0284c7',
    TRAY = '#92400e',
    BUN = '#ffffff', BUN_ST = '#b45309',
    STEAM = '#64748b',
    CLOTH = '#fef08a', CLOTH_ST = '#ca8a04';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|lít|phút|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|L|min|times?)(?![a-z])/g, '$1\u00a0$2');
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

  function bun(cx, baseY, r) {
    var rw = r || 20, rh = Math.round(rw * 0.72);
    return '<path d="M' + (cx - rw) + ',' + baseY + ' Q' + (cx - rw) + ',' + (baseY - rh) + ' ' + cx + ',' + (baseY - rh) +
      ' Q' + (cx + rw) + ',' + (baseY - rh) + ' ' + (cx + rw) + ',' + baseY + ' Z" fill="' + BUN + '" stroke="' + BUN_ST + '" stroke-width="1.6"/>';
  }

  function steamer(opts) {
    var o = opts || {};
    var s = rect(110, 44, 180, 74, POT, POT_ST, 2, 10);
    if (!o.dry) {
      var wh = o.highWater ? 34 : o.deepWater ? 26 : 18;
      var wy = 116 - wh;
      s += rect(114, wy, 172, wh, o.cold ? '#bae6fd' : WATER, WATER_ST, 1.2, 4);
      if (!o.cold) {
        s += '<circle cx="148" cy="' + (wy + 8) + '" r="3" fill="#ffffff"/>' +
          '<circle cx="198" cy="' + (wy + 6) + '" r="3.5" fill="#ffffff"/>' +
          '<circle cx="248" cy="' + (wy + 9) + '" r="3" fill="#ffffff"/>';
      }
    }
    s += '<line x1="116" y1="84" x2="284" y2="84" stroke="' + TRAY + '" stroke-width="3.2" stroke-dasharray="12,7"/>';
    if (!o.noBuns) {
      if (o.small) {
        s += bun(158, 82, 13) + bun(200, 82, 13) + bun(242, 82, 13);
      } else if (o.spaced) {
        s += bun(154, 82, 18) + bun(246, 82, 18);
      } else if (o.oneBun) {
        s += bun(200, 82, 24);
      } else {
        s += bun(156, 82, 20) + bun(200, 82, 20) + bun(244, 82, 20);
      }
    }
    if (o.steam) {
      s += '<path d="M160,92 Q154,74 160,58 M200,92 Q206,74 200,58 M240,92 Q234,74 240,58" fill="none" stroke="' + STEAM + '" stroke-width="2" stroke-dasharray="4,3"/>';
    }
    if (o.lidOpen) {
      s += '<path d="M114,32 Q200,8 286,26" fill="none" stroke="' + POT_ST + '" stroke-width="4"/>' +
        '<path d="M170,40 Q162,24 176,14 M228,38 Q238,22 224,12" fill="none" stroke="' + STEAM + '" stroke-width="2.5"/>';
    } else if (!o.noLid) {
      s += '<path d="M108,44 Q200,16 292,44 Z" fill="#94a3b8" stroke="' + POT_ST + '" stroke-width="1.8"/>';
      if (o.cloth) {
        s += '<path d="M112,44 Q200,22 288,44" fill="none" stroke="' + CLOTH + '" stroke-width="6"/>' +
          '<path d="M112,44 Q200,22 288,44" fill="none" stroke="' + CLOTH_ST + '" stroke-width="1.4" stroke-dasharray="5,4"/>';
      }
      var kc = o.knob || '#64748b';
      s += '<circle cx="200" cy="24" r="6" fill="' + kc + '" stroke="' + INK + '" stroke-width="1.2"/>';
    }
    if (o.drops) {
      s += '<circle cx="192" cy="52" r="3" fill="' + WATER_ST + '"/><circle cx="208" cy="56" r="3" fill="' + WATER_ST + '"/><circle cx="200" cy="64" r="3" fill="' + WATER_ST + '"/>';
    }
    if (o.wetBase) {
      s += '<line x1="176" y1="81" x2="224" y2="81" stroke="' + WATER_ST + '" stroke-width="4"/>';
    }
    return s;
  }

  function drawG1(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'openLid') {
      s += steamer({ lidOpen: true, steam: true });
      s += lab(200, 144, 'mỗi phút mở nắp 1 lần', 'lid lifted every 1 min', RED, 22);
    } else if (kind === 'smallBun') {
      s += steamer({ small: true, steam: true });
      s += lab(200, 144, 'bánh nhỏ 4 cm (mẫu 6 cm)', '4 cm buns (base 6 cm)', BLUE, 22);
    } else if (kind === 'spacedOut') {
      s += steamer({ spaced: true, steam: true });
      s += lab(200, 144, 'xếp thưa, hở lỗ vỉ', 'spaced out, open vents', BLUE, 22);
    } else if (kind === 'knobColor') {
      s += steamer({ knob: '#2563eb', steam: true });
      s += lab(200, 144, 'đổi núm đỏ -> núm xanh', 'red knob -> blue knob', SLATE, 22);
    } else if (kind === 'moreWater') {
      s += steamer({ deepWater: true, steam: true });
      s += lab(200, 144, '2 lít đang sôi (vẫn dưới vỉ)', '2 L boiling (under tray)', WATER_ST, 22);
    } else {
      s += steamer({ cold: true });
      s += lab(200, 144, 'bỏ bánh từ lúc nước nguội', 'start with cold water', AMBER, 22);
    }

    if (revealed) {
      var res = {
        openLid: ['≈ 18 phút (lâu hơn)', '≈ 18 min (slower)', AMBER],
        smallBun: ['≈ 8 phút (mau hơn)', '≈ 8 min (faster)', GREEN],
        spacedOut: ['≈ 10 phút (mau hơn)', '≈ 10 min (faster)', GREEN],
        knobColor: ['≈ 12 phút (như cũ)', '≈ 12 min (same)', BLUE],
        moreWater: ['≈ 12 phút (như cũ)', '≈ 12 min (same)', BLUE],
        coldStart: ['≈ 19 phút (lâu hơn)', '≈ 19 min (slower)', AMBER]
      }[kind];
      s += '<g class="found">' +
        rect(14, 180, 372, 46, '#f8fafc', res[2], 2, 8) +
        lab(200, 200, res[0], res[1], res[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'so với 12 phút mẫu?', 'vs 12 min baseline?', RED, 22);
    }
    return s;
  }

  function drawG2(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'wetSpots') {
      s += steamer({ oneBun: true, drops: true });
      s += lab(200, 144, 'mặt bánh có lỗ ướt nhão', 'soggy pits on bun top', BLUE, 22);
    } else if (kind === 'wetCloth') {
      s += steamer({ cloth: true, drops: true });
      s += lab(200, 144, 'khăn bọc nắp ướt sũng', 'lid cloth soaked wet', WATER_ST, 22);
    } else if (kind === 'dryPot') {
      s += steamer({ dry: true, noBuns: true });
      s += lab(200, 144, 'đáy nồi khô, có mùi khét', 'dry pot, burnt smell', RED, 22);
    } else if (kind === 'rawCore') {
      s += rect(120, 24, 160, 88, '#f8fafc', SLATE, 1.5, 10) +
        bun(200, 96, 44) +
        '<circle cx="200" cy="78" r="14" fill="#fde68a" stroke="' + BUN_ST + '" stroke-width="1.4"/>';
      s += lab(200, 144, 'ngoài chín, giữa còn sống', 'cooked outside, raw core', AMBER, 22);
    } else if (kind === 'soggyBase') {
      s += steamer({ oneBun: true, highWater: true, wetBase: true });
      s += lab(200, 144, 'đáy bánh ướt như ngâm', 'bun base waterlogged', BLUE, 22);
    } else {
      s += steamer({ lidOpen: true, steam: true });
      s += lab(200, 144, 'khói trắng bốc rồi tan', 'white mist rises, fades', SLATE, 22);
    }

    if (revealed) {
      var ans = {
        wetSpots: ['B: nước từ nắp nhỏ xuống', 'B: drops fell from lid', GREEN],
        wetCloth: ['C: hơi đọng vào khăn', 'C: steam condensed in cloth', GREEN],
        dryPot: ['C: nước bay hết thành hơi', 'C: water all boiled away', GREEN],
        rawCore: ['A: nhiệt chưa vào tới giữa', 'A: heat not at core yet', GREEN],
        soggyBase: ['A: nước sôi trào tới vỉ', 'A: water boiled up to tray', GREEN],
        whiteMist: ['B: giọt li ti gặp khí mát', 'B: tiny drops in cool air', GREEN]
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

  var G1_OPTS = [q('Mau hơn', 'Faster'), q('Gần như vẫn thế', 'Almost the same'), q('Lâu hơn', 'Slower')];
  var G2_OPTS = [q('A', 'A'), q('B', 'B'), q('C', 'C')];

  var GAMES = [
    {
      id: 'speed', task: 'p8xh-t1',
      name: q('Bánh chín mau hơn hay lâu hơn?', 'Do the buns cook faster or slower?'),
      rule: q('Xửng mẫu giả sử: bánh rộng 6 cm xếp sát kín lỗ vỉ, nước sôi mạnh, nắp kín, 12 phút chín. Đoán thời gian mới.',
        'Supposed baseline: 6 cm buns packed tight on tray, boiling hard, tight lid, 12 min to cook. Guess the new time.'),
      cases: [
        { id: 'g1-0', game: 'speed', kind: 'openLid', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử cứ mỗi phút người lớn lại mở nắp xửng ra coi một lần.', 'Suppose an adult lifts the steamer lid every 1 min to peek.'),
          why: q('Khoảng 18 phút: mở nắp mãi nên bánh chậm nóng hơn mẫu.', 'About 18 min: with the lid opened so often, buns warm more slowly than the model.') },
        { id: 'g1-1', game: 'speed', kind: 'smallBun', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử nặn bánh nhỏ lại còn rộng 4 cm thay vì 6 cm.', 'Suppose the buns are shaped smaller to 4 cm wide instead of 6 cm.'),
          why: q('Khoảng 8 phút: bánh nhỏ hơn nên chín sớm hơn mẫu.', 'About 8 min: a smaller bun is done sooner than the model.') },
        { id: 'g1-2', game: 'speed', kind: 'spacedOut', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử xếp bánh thưa ra, chừa nhiều lỗ vỉ trống cho hơi nước đi lên.', 'Suppose buns are spaced apart, leaving tray vents open for steam to rise.'),
          why: q('Khoảng 10 phút: xếp thưa nên bánh chín sớm hơn mẫu.', 'About 10 min: spaced out, the buns are done sooner than the model.') },
        { id: 'g1-3', game: 'speed', kind: 'knobColor', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử đổi nắp có núm đỏ sang nắp giống hệt chỉ khác núm màu xanh.', 'Suppose the red-knob lid is swapped for an identical blue-knob lid.'),
          why: q('Vẫn khoảng 12 phút: màu núm nắp không làm đổi lượng hơi hay cách truyền nhiệt.', 'Still about 12 min: knob colour does not change steam or heat transfer.') },
        { id: 'g1-4', game: 'speed', kind: 'moreWater', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử đáy nồi có sẵn 2 lít nước đang sôi mạnh thay vì 1 lít, nước vẫn không chạm vỉ.', 'Suppose the pot starts with 2 L boiling hard instead of 1 L, still below the tray.'),
          why: q('Vẫn khoảng 12 phút: nước vẫn sôi mạnh như mẫu.', 'Still about 12 min: the water boils as hard as in the model.') },
        { id: 'g1-5', game: 'speed', kind: 'coldStart', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử bỏ bánh vào từ lúc nước còn nguội rồi bấm giờ ngay từ lúc đó.', 'Suppose buns go in while water is cold and the timer starts right away.'),
          why: q('Khoảng 19 phút: đồng hồ đã chạy từ lúc nước còn nguội.', 'About 19 min: the clock started while the water was still cool.') }
      ]
    },
    {
      id: 'clue', task: 'p8xh-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu trong bếp hấp rồi chọn lời giải thích hợp lí nhất (A, B hay C).',
        'Read the steamer clue and pick the most reasonable explanation (A, B, or C).'),
      cases: [
        { id: 'g2-0', game: 'clue', kind: 'wetSpots', opts: G2_OPTS, answer: 1,
          ask: q('Mặt bánh có mấy lỗ ướt nhão ngay dưới chỗ thấp nhất của nắp. A: bột chỗ đó thiếu nước. B: nước đọng ở nắp nhỏ xuống. C: lửa ở dưới quá lớn.',
            'Soggy pits appear right under the lowest point of the lid. A: dough lacked water. B: drops from the lid dripped down. C: flame was too high.'),
          why: q('B: hơi nước đọng thành giọt dưới nắp rồi nhỏ thẳng xuống làm nhão mặt bánh.', 'B: steam condensed under the lid and dripped straight onto the bun top.') },
        { id: 'g2-1', game: 'clue', kind: 'wetCloth', opts: G2_OPTS, answer: 2,
          ask: q('Khăn bọc quanh nắp xửng ướt sũng sau một mẻ hấp. A: nước dưới nồi bắn xuyên vỉ lên nắp. B: nước trong bột bánh chảy ngược lên. C: hơi nước đã đọng lại trong khăn.',
            'The cloth wrapped on the lid is soaked after one batch. A: water splashed up through the tray. B: bun dough leaked upward. C: steam condensed into the cloth.'),
          why: q('C: hơi nước gặp nắp và khăn nguội hơn nên ngưng tụ thấm ướt khăn.', 'C: steam met the cooler lid and cloth, condensing and soaking the fabric.') },
        { id: 'g2-2', game: 'clue', kind: 'dryPot', opts: G2_OPTS, answer: 2,
          ask: q('Đáy nồi hấp khô queo và có mùi khét. A: bánh hút hết nước lỏng dưới nồi. B: nước thấm qua đáy kim loại ra ngoài. C: nước đã bay hết thành hơi.',
            'The pot bottom is bone dry and smells burnt. A: buns drank liquid water. B: water leaked through solid metal. C: water all boiled into steam.'),
          why: q('C: đun lâu làm toàn bộ nước hoá hơi thoát hết, đáy nồi khô nên nóng khét.', 'C: boiling too long turned all water to steam, leaving the dry pot to scorch.') },
        { id: 'g2-3', game: 'clue', kind: 'rawCore', opts: G2_OPTS, answer: 0,
          ask: q('Bẻ đôi bánh thấy vỏ ngoài chín trắng mà chính giữa còn bột sống. A: nhiệt chưa kịp truyền vào tới giữa. B: nhân không thể nhận nhiệt. C: hơi nước chỉ làm nóng vỏ ngoài.',
            'Splitting a bun shows cooked crust but raw dough at the centre. A: heat had not reached the core yet. B: filling cannot absorb heat. C: steam only warms crust.'),
          why: q('A: cần thêm thời gian để nhiệt dẫn từ vỏ ngoài vào tới chính giữa bánh.', 'A: more time is needed for heat to travel from the surface into the core.') },
        { id: 'g2-4', game: 'clue', kind: 'soggyBase', opts: G2_OPTS, answer: 0,
          ask: q('Đáy bánh ướt nhẹp như vừa ngâm nước. A: nước sôi dưới nồi trào lên tới vỉ. B: hơi nước chỉ đọng ở đáy bánh. C: nắp xửng đậy quá kín.',
            'The bun bottom is waterlogged as if soaked. A: boiling water surged up to the tray. B: steam only condenses underneath. C: lid was closed too tight.'),
          why: q('A: mực nước quá cao nên khi sôi trào lên chạm thẳng vào đáy bánh trên vỉ.', 'A: water was filled too high and bubbled right up onto the bun base.') },
        { id: 'g2-5', game: 'clue', kind: 'whiteMist', opts: G2_OPTS, answer: 1,
          ask: q('Mở nắp xửng thấy khói trắng bốc lên rồi tan nhanh trong không khí. A: khói từ lửa bếp lọt vào nồi. B: hơi gặp không khí mát hơn, đọng thành giọt li ti. C: bột bánh bay ra thành bụi trắng.',
            'Lifting the lid releases white mist that soon vanishes. A: stove smoke entered the pot. B: steam met cooler air and formed tiny drops. C: flour dust floated out.'),
          why: q('B: hơi nước vô hình gặp khí mát bên ngoài lập tức đọng thành sương giọt li ti rồi bay hơi lại.', 'B: invisible steam hit cooler room air, forming tiny drops that soon evaporated.') }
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
    KL.ui.addStyle('p8-steamer-w', '.p8xh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8xh .wk-seg{flex-wrap:wrap}.p8xh .wk-seg button{min-height:46px;min-width:48px}.p8xh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8xh'), redraw = [];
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
  KL.registerWidget('p8-steamer/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
