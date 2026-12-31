/* Widget for c8-phosphate-lime: two guess-first games in one mount.
 * Game 0: Lân tan còn nhiều hơn hay ít hơn? (6 cases, answers [2, 0, 0, 1, 1, 2])
 * Game 1: Dấu này nói gì? (6 cases, answers [1, 0, 0, 2, 2, 1])
 * Every baseline number and scenario result is explicitly supposed (giả sử). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', SLATE = '#64748b',
    BAG = '#e7cfa6', BAG_ST = '#92400e', SOIL = '#78350f', WATER = '#dbeafe',
    INSOL = '#64748b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|ngày|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|days?|times?)(?![a-z])/g, '$1\u00a0$2');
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
  function pBag(x, y, w, h0) {
    return rect(x, y, w, h0, BAG, BAG_ST, 2, 6) +
      KL.svg.t(x + w / 2, y + Math.round(h0 / 2) - 4, 'LÂN', 'P', { size: 22, weight: 800, fill: BAG_ST });
  }
  function limeTrap(cx, yTop, wTop, wBot, h0) {
    var cap = 8, bh = Math.max(58, h0 - cap), bw = Math.max(92, wBot);
    var pts = (cx - wTop / 2) + ',' + yTop + ' ' + (cx + wTop / 2) + ',' + yTop + ' ' +
      (cx + bw / 2) + ',' + (yTop + cap) + ' ' + (cx - bw / 2) + ',' + (yTop + cap);
    return '<polygon points="' + pts + '" fill="#ffffff" stroke="' + SLATE + '" stroke-width="2"/>' +
      rect(cx - bw / 2, yTop + cap, bw, bh, '#ffffff', SLATE, 2, 2) +
      KL.svg.t(cx, yTop + cap + 24, 'VÔI', 'LIME', { size: 22, weight: 800, fill: SLATE });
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

  function drawG1(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'wait20') {
      s += pBag(92, 32, 86, 78) + limeTrap(258, 46, 58, 82, 62);
      s += lab(200, 144, 'để yên tới 20 ngày mới thử', 'left 20 days before testing', RED, 22);
    } else if (kind === 'lessLime') {
      s += pBag(96, 32, 86, 78) + limeTrap(258, 54, 58, 80, 54);
      s += lab(200, 144, 'chỉ lỡ rớt 20 g vôi tôi', 'only 20 g lime mixed in', GREEN, 22);
    } else if (kind === 'twoBags') {
      s += pBag(74, 32, 86, 78) +
        '<line x1="200" y1="26" x2="200" y2="114" stroke="' + SLATE + '" stroke-width="2.5" stroke-dasharray="5,4"/>' +
        limeTrap(286, 42, 58, 82, 66);
      s += lab(200, 144, 'cất hai bao riêng 5 ngày', 'separate bags for 5 days', GREEN, 22);
    } else if (kind === 'bucket') {
      s += rect(94, 28, 212, 82, '#e2e8f0', BLUE, 2, 10) +
        rect(86, 18, 228, 14, '#cbd5e1', BLUE, 1.6, 4) +
        pBag(104, 42, 62, 58) + limeTrap(242, 34, 58, 92, 66);
      s += lab(200, 144, 'đổi sang xô nhựa có nắp', 'moved to lidded tub', BLUE, 22);
    } else if (kind === 'otherWeigh') {
      s += pBag(96, 32, 84, 76) + limeTrap(256, 46, 58, 82, 62);
      s += lab(200, 144, 'người khác cân đúng vậy', 'other person weighs same', BLUE, 22);
    } else {
      s += pBag(84, 32, 84, 78) + limeTrap(260, 28, 72, 96, 82);
      s += lab(200, 144, 'lỡ lẫn tới 300 g vôi tôi', '300 g lime mixed in', RED, 22);
    }

    if (revealed) {
      var res = {
        wait20: ['≈ 46% (còn ít hơn)', '≈ 46% (less left)', RED],
        lessLime: ['≈ 84% (còn nhiều hơn)', '≈ 84% (more left)', GREEN],
        twoBags: ['≈ 98% (còn nhiều hơn)', '≈ 98% (more left)', GREEN],
        bucket: ['≈ 60% (gần như vẫn thế)', '≈ 60% (about the same)', BLUE],
        otherWeigh: ['≈ 60% (gần như vẫn thế)', '≈ 60% (about the same)', BLUE],
        moreLime: ['≈ 32% (còn ít hơn)', '≈ 32% (less left)', RED]
      }[kind];
      s += '<g class="found">' +
        rect(14, 180, 372, 46, '#f8fafc', res[2], 2, 8) +
        lab(200, 200, res[0], res[1], res[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'so với mẻ mẫu còn 60%?', 'vs 60% baseline left?', RED, 22);
    }
    return s;
  }

  function drawG2(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'superP') {
      s += pBag(108, 30, 84, 78) +
        rect(218, 42, 74, 64, WATER, BLUE, 1.8, 6) +
        '<circle cx="242" cy="64" r="4" fill="' + BLUE + '"/><circle cx="266" cy="76" r="4" fill="' + BLUE + '"/><circle cx="252" cy="88" r="4" fill="' + BLUE + '"/>';
      s += lab(200, 144, 'supe lân, tan trong nước', 'soluble superphosphate', BLUE, 22);
    } else if (kind === 'fusedP') {
      s += pBag(108, 30, 84, 78) +
        rect(218, 76, 80, 32, SOIL, BAG_ST, 1.6, 4);
      s += lab(200, 144, 'nhãn bao: lân nung chảy', 'label: fused phosphate', AMBER, 22);
    } else if (kind === 'limeWarn') {
      s += limeTrap(156, 36, 62, 84, 72) +
        '<polygon points="264,36 296,98 232,98" fill="#fef3c7" stroke="' + RED + '" stroke-width="2.4"/>' +
        '<line x1="264" y1="56" x2="264" y2="78" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="264" cy="88" r="3.2" fill="' + RED + '"/>';
      s += lab(200, 144, 'bao vôi có dấu rát da', 'lime bag: skin-burn sign', RED, 22);
    } else if (kind === 'acidSoil') {
      s += rect(108, 68, 108, 40, SOIL, BAG_ST, 1.6, 6) +
        rect(236, 34, 60, 72, '#fee2e2', RED, 2, 6) +
        KL.svg.t(266, 72, '4,5', '4.5', { size: 22, weight: 800, fill: RED });
      s += lab(200, 144, 'đất ngâm nước: pH 4,5', 'soil water: pH 4.5', RED, 22);
    } else if (kind === 'whiteLump') {
      s += rect(86, 62, 228, 46, SOIL, BAG_ST, 1.6, 6) +
        '<circle cx="144" cy="76" r="10" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.6"/>' +
        '<circle cx="204" cy="84" r="12" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.6"/>' +
        '<circle cx="258" cy="74" r="9" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.6"/>';
      s += lab(200, 144, 'liếp còn cục vôi trắng', 'white lime lumps on bed', INK, 22);
    } else {
      s += pBag(148, 30, 104, 78) +
        '<circle cx="272" cy="86" r="8" fill="' + INSOL + '"/><circle cx="288" cy="96" r="7" fill="' + INSOL + '"/>';
      s += lab(200, 144, 'bao supe lân bị ẩm vón cục', 'clumped damp phosphate bag', AMBER, 22);
    }

    if (revealed) {
      var ans = {
        superP: ['B: cây hút được mau', 'B: roots take it fast', GREEN],
        fusedP: ['A: tan chậm, hợp đất chua', 'A: slow, suits acid soil', GREEN],
        limeWarn: ['A: vôi là base, hại da', 'A: lime is a base', GREEN],
        acidSoil: ['C: đất chua, rải vôi trước', 'C: acid soil, lime first', GREEN],
        whiteLump: ['C: vôi còn, khoan bón lân', 'C: lime left, wait first', GREEN],
        clumpedP: ['B: cất hở, người lớn đập', 'B: damp, adult breaks it', GREEN]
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

  var G1_OPTS = [q('Còn nhiều hơn', 'More left'), q('Gần như vẫn thế', 'About the same'), q('Còn ít hơn', 'Less left')];
  var G2_OPTS = [q('A', 'A'), q('B', 'B'), q('C', 'C')];

  var GAMES = [
    {
      id: 'left', task: 'c8lv-t1',
      name: q('Lân tan còn nhiều hơn hay ít hơn?', 'More or less soluble phosphate left?'),
      rule: q('Mẻ mẫu giả sử: 1 kg supe lân ẩm lẫn 100 g vôi tôi, để 5 ngày, phần lân tan còn 60%. Đoán phần lân tan còn lại.',
        'Supposed baseline: 1 kg damp superphosphate mixed with 100 g slaked lime for 5 days leaves 60% soluble phosphate. Guess what is left.'),
      cases: [
        { id: 'g1-0', game: 'left', kind: 'wait20', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử vẫn mẻ trộn ấy nhưng để yên tới 20 ngày mới đem thử.', 'Suppose the same mix sits for 20 days before testing.'),
          why: q('Khoảng 46%, ít hơn mức 60%: để chung càng lâu, vôi càng phản ứng thêm với lân tan.', 'About 46%, less than 60%: longer contact lets lime react with more soluble phosphate.') },
        { id: 'g1-1', game: 'left', kind: 'lessLime', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử 1 kg supe lân ẩm chỉ lỡ rớt vô 20 g vôi tôi rồi để 5 ngày.', 'Suppose only 20 g of slaked lime falls into 1 kg of damp superphosphate for 5 days.'),
          why: q('Khoảng 84%, nhiều hơn mức 60%: ít vôi hơn nên lượng lân tan bị đổi đi ít hơn.', 'About 84%, more than 60%: less lime converts less soluble phosphate.') },
        { id: 'g1-2', game: 'left', kind: 'twoBags', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử để 1 kg supe lân và 100 g vôi tôi trong hai bao riêng suốt 5 ngày.', 'Suppose 1 kg superphosphate and 100 g slaked lime stay in separate bags for 5 days.'),
          why: q('Khoảng 98%, gần như còn nguyên: hai chất không gặp nhau thì không phản ứng.', 'About 98%, nearly untouched: without contact the two substances do not react.') },
        { id: 'g1-3', game: 'left', kind: 'bucket', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử cùng mẻ trộn ẩm ấy nhưng đựng trong xô nhựa có nắp thay vì bao tải.', 'Suppose the same damp mix sits in a lidded plastic bucket instead of a sack.'),
          why: q('Vẫn khoảng 60%: đổi đồ đựng không làm thay đổi phản ứng giữa lân và vôi đã trộn.', 'Still about 60%: changing the container does not stop the reaction inside.') },
        { id: 'g1-4', game: 'left', kind: 'otherWeigh', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử nhờ người khác cân trộn nhưng vẫn đúng 1 kg supe lân ẩm và 100 g vôi tôi.', 'Suppose someone else weighs and mixes the exact same 1 kg superphosphate and 100 g lime.'),
          why: q('Vẫn khoảng 60%: cùng tỉ lệ và thời gian thì mức lân tan còn lại như nhau.', 'Still about 60%: identical amounts and time leave the same soluble share.') },
        { id: 'g1-5', game: 'left', kind: 'moreLime', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử 1 kg supe lân ẩm lỡ lẫn tới 300 g vôi tôi rồi để 5 ngày.', 'Suppose 1 kg of damp superphosphate gets mixed with 300 g of slaked lime for 5 days.'),
          why: q('Khoảng 32%, ít hơn nhiều: lẫn càng nhiều vôi thì phần lân tan bị mất càng nhiều.', 'About 32%, much less: more lime mixed in turns more soluble phosphate insoluble.') }
      ]
    },
    {
      id: 'clue', task: 'c8lv-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu ở bao phân, bao vôi hay liếp đất rồi chọn nhận định hợp lí nhất (A, B hay C).',
        'Read the clue on a bag or soil bed and pick the most reasonable takeaway (A, B, or C).'),
      cases: [
        { id: 'g2-0', game: 'clue', kind: 'superP', opts: G2_OPTS, answer: 1,
          ask: q('Nhãn bao ghi supe lân, tan trong nước. A: chỉ dùng cho đất kiềm. B: cây hút được lân mau. C: không cần tưới nước vẫn hút được.',
            'Bag reads superphosphate, water-soluble. A: only for alkaline soil. B: roots take up phosphorus fast. C: plants absorb it without water.'),
          why: q('B: supe lân tan được trong nước nên rễ cây hút được mau.', 'B: superphosphate dissolves in water so roots can take it up quickly.') },
        { id: 'g2-1', game: 'clue', kind: 'fusedP', opts: G2_OPTS, answer: 0,
          ask: q('Nhãn bao ghi lân nung chảy. A: loại tan chậm, hợp đất chua. B: tan ngay trong nước mưa. C: là tên khác của vôi tôi.',
            'Bag reads fused phosphate. A: dissolves slowly, suits acidic soil. B: dissolves instantly in rain. C: another name for slaked lime.'),
          why: q('A: lân nung chảy tan chậm và thường hợp với đất chua.', 'A: fused phosphate releases slowly and generally suits acidic soil.') },
        { id: 'g2-2', game: 'clue', kind: 'limeWarn', opts: G2_OPTS, answer: 0,
          ask: q('Bao vôi bột có dấu cảnh báo rát da. A: vôi là base nên ăn da, mắt. B: vôi là acid mạnh. C: vôi tự bốc cháy ngoài nắng.',
            'Lime bag has a skin-burn warning. A: lime is a base that irritates skin and eyes. B: lime is a strong acid. C: lime ignites in sun.'),
          why: q('A: vôi tôi là base, dễ gây rát da và hại mắt nên người lớn phải mang đồ bảo hộ.', 'A: slaked lime is a base that burns skin and eyes, so adults wear protection.') },
        { id: 'g2-3', game: 'clue', kind: 'acidSoil', opts: G2_OPTS, answer: 2,
          ask: q('Que thử nhúng vào đất ngâm nước báo pH 4,5. A: đất đã trung tính. B: đất quá kiềm. C: đất chua, tính chuyện rải vôi trước.',
            'Strip in soil water reads pH 4.5. A: neutral soil. B: too alkaline. C: acidic soil, consider spreading lime first.'),
          why: q('C: pH 4,5 thấp hơn 7 nhiều nên đất chua, thường rải vôi khử chua trước.', 'C: pH 4.5 is well below 7, meaning acidic soil where liming comes first.') },
        { id: 'g2-4', game: 'clue', kind: 'whiteLump', opts: G2_OPTS, answer: 2,
          ask: q('Trên liếp còn thấy nhiều cục vôi trắng chưa tan. A: bón supe lân ngay cho mau. B: đất đã hết vôi. C: vôi chưa phản ứng xong, chưa nên bón lân.',
            'White lime lumps still sit on the bed. A: add superphosphate right away. B: lime is gone. C: lime has not finished reacting, wait before phosphate.'),
          why: q('C: còn cục vôi trắng nghĩa là vôi chưa tác dụng hết với đất, bón lân lúc này dễ hư.', 'C: visible lime lumps mean lime is still active, so adding phosphate now risks loss.') },
        { id: 'g2-5', game: 'clue', kind: 'clumpedP', opts: G2_OPTS, answer: 1,
          ask: q('Bao supe lân để mở miệng bị ẩm vón cục. A: phân đã hoá thành vôi. B: cất chưa kín, để người lớn đập tơi. C: con tự lấy tay bóp nhỏ ra.',
            'An open superphosphate bag turned damp and clumpy. A: it turned into lime. B: stored unsealed, let adults break clumps. C: crush by bare hand.'),
          why: q('B: phân hút ẩm khi cất hở; cần buộc kín và để người lớn đeo găng đập tơi.', 'B: open bags absorb moisture; seal them and let adults with gloves break clumps.') }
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
    KL.ui.addStyle('c8-phosphate-lime-w', '.c8lv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8lv .wk-seg{flex-wrap:wrap}.c8lv .wk-seg button{min-height:46px;min-width:48px}.c8lv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8lv'), redraw = [];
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
  KL.registerWidget('c8-phosphate-lime/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
