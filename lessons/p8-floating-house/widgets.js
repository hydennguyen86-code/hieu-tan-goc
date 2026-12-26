/* Widget for p8-floating-house: (1) how deep do the sealed drums sink, (2) which of three floating houses floats highest.
 * Every guess comes before its result; only the first guess of a case counts. All drum counts and loads are made up;
 * answers follow from Archimedes' buoyant force F_A = d * V with g ≈ 10 N/kg and fresh water d = 10 000 N/m³:
 * each 0.2 m³ sealed drum lifts up to 2 000 N (200 kg); submerged fraction = load / (drums * max_per_drum).
 * The drawing functions are pure (SVG strings) and are reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm³|cm|m|kg|N\/m³|N\/kg|N|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm³|cm|m|kg|N\/m³|N\/kg|N|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function fmtVi(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function fmtEn(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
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

  /* ---------- drawings ---------- */
  var INK = '#0f172a', LINE = '#334155', WATER = '#bae6fd', SURF = '#0284c7', DRUM = '#60a5fa',
    WOOD = '#b45309', WALL = '#fef3c7', ROOF = '#dc2626', PUSH = '#1d4ed8';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function drum(x, y, w, h, fill) {
    var y1 = r1(y + h * 0.34), y2 = r1(y + h * 0.66);
    return rect(x, y, w, h, fill || DRUM, LINE, 2, 3, ' class="drum" data-y="' + r1(y) + '" data-h="' + r1(h) + '"') +
      path('M' + r1(x + 2) + ',' + y1 + ' H' + r1(x + w - 2) + ' M' + r1(x + 2) + ',' + y2 + ' H' + r1(x + w - 2), '#1e3a8a', 1.5);
  }
  function water(x, y, w, h) {
    return rect(x, y, w, h, WATER, null, 0, 6) + path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), SURF, 3);
  }
  function house(cx, floorY, fw, wallW, wallH, roofH) {
    var fl = cx - fw / 2, wl = cx - wallW / 2, topY = floorY - 8 - wallH;
    return rect(fl, floorY - 8, fw, 8, WOOD, LINE, 2, 2) +
      rect(wl, topY, wallW, wallH, WALL, LINE, 2, 0) +
      '<polygon points="' + r1(wl - 10) + ',' + r1(topY) + ' ' + r1(cx) + ',' + r1(topY - roofH) + ' ' + r1(wl + wallW + 10) + ',' + r1(topY) + '" fill="' + ROOF + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
      rect(cx - 10, floorY - 30, 20, 22, '#92400e', LINE, 1.5, 0);
  }
  function raft(cx, floorY, count, dw, dh, gap, wallW, wallH, roofH) {
    var totalW = count * dw + (count - 1) * gap, x0 = cx - totalW / 2, s = '';
    for (var i = 0; i < count; i++) s += drum(x0 + i * (dw + gap), floorY, dw, dh);
    return s + house(cx, floorY, totalW + 14, wallW || Math.min(totalW - 6, 104), wallH || 38, roofH || 26);
  }

  /* ---------- cases ---------- */
  var LABELS = {
    '1/4': q('Chìm 1/4 thùng', '1/4 submerged'),
    '1/2': q('Chìm 1/2 thùng', 'Half submerged'),
    '3/4': q('Chìm 3/4 thùng', '3/4 submerged'),
    over: q('Chìm ngập sàn', 'Floor floods')
  };
  var FRAC = { '1/4': 0.25, '1/2': 0.5, '3/4': 0.75, over: 1.2 };
  function dep(id, drums, mass, keys, answer, why) {
    return {
      id: id, game: 'depth', drums: drums, mass: mass, keys: keys,
      opts: keys.map(function (k) { return LABELS[k]; }), answer: answer, why: why,
      ask: q('Nhà đặt trên ' + drums + ' thùng, tổng khối lượng ' + fmtVi(mass) + ' kg.',
        'The house sits on ' + drums + ' drums with a total mass of ' + fmtEn(mass) + ' kg.')
    };
  }
  /* Answer places: [0, 2, 2, 1, 1, 0] — spread evenly and rhythm-proof for NEED = 4. */
  var DEPTH = [
    dep('d1', 4, 400, ['1/2', '1/4', '3/4'], 0,
      q('4 thùng nâng tối đa 800 kg. Tải 400 kg bằng một nửa sức nâng nên thùng chìm 1/2.',
        '4 drums lift at most 800 kg. A 400 kg load is half of that, so the drums sink halfway.')),
    dep('d2', 8, 400, ['1/2', '3/4', '1/4'], 2,
      q('8 thùng nâng tối đa 1 600 kg. Tải 400 kg chỉ bằng 1/4 sức nâng nên thùng chìm 1/4.',
        '8 drums lift at most 1,600 kg. A 400 kg load is only 1/4 of that, so they sink 1/4 deep.')),
    dep('d3', 4, 600, ['1/4', '1/2', '3/4'], 2,
      q('4 thùng nâng tối đa 800 kg. Tải 600 kg bằng 3/4 sức nâng nên thùng chìm 3/4.',
        '4 drums lift at most 800 kg. A 600 kg load is 3/4 of that, so the drums sink 3/4 deep.')),
    dep('d4', 5, 1100, ['3/4', 'over', '1/2'], 1,
      q('5 thùng nâng tối đa 1 000 kg. Tải 1 100 kg đã vượt quá sức nâng nên nước tràn lên sàn.',
        '5 drums lift at most 1,000 kg. A 1,100 kg load exceeds that, so water floods the floor.')),
    dep('d5', 10, 500, ['1/2', '1/4', '3/4'], 1,
      q('10 thùng nâng tối đa 2 000 kg. Tải 500 kg bằng 1/4 sức nâng nên thùng chìm 1/4.',
        '10 drums lift at most 2,000 kg. A 500 kg load is 1/4 of that, so they sink 1/4 deep.')),
    dep('d6', 5, 500, ['1/2', '3/4', '1/4'], 0,
      q('5 thùng nâng tối đa 1 000 kg. Tải 500 kg bằng đúng một nửa nên thùng chìm 1/2.',
        '5 drums lift at most 1,000 kg. A 500 kg load is exactly half, so the drums sink halfway.'))
  ];

  var ABC = [q('Nhà A', 'House A'), q('Nhà B', 'House B'), q('Nhà C', 'House C')];
  /* rows: [drums, weightN] for A, B, C. Each drum lifts at most 2 000 N. Answer places: [1, 0, 0, 2, 2, 1]. */
  function mar(id, rows, answer, ask, why) {
    return { id: id, game: 'margin', rows: rows, keys: [0, 1, 2], opts: ABC, answer: answer, ask: ask, why: why };
  }
  var MARGIN = [
    mar('m1', [[6, 10000], [6, 4000], [6, 7000]], 1,
      q('Ba nhà có cùng số thùng, trọng lượng khác nhau.', 'Three houses with the same number of drums but different weights.'),
      q('Cùng 6 thùng thì nhà nhẹ nhất (4 000 N) chìm ít nhất và nổi cao nhất.',
        'With 6 drums each, the lightest house (4,000 N) sinks the least and floats highest.')),
    mar('m2', [[10, 6000], [6, 6000], [4, 6000]], 0,
      q('Ba nhà nặng bằng nhau, số thùng khác nhau.', 'Three houses of equal weight but different numbers of drums.'),
      q('Cùng trọng lượng 6 000 N thì nhà nhiều thùng nhất (10 thùng) chia tải nhỏ nhất nên nổi cao nhất.',
        'For the same 6,000 N weight, the house with the most drums (10) shares the load best and floats highest.')),
    mar('m3', [[8, 4000], [8, 8000], [4, 4000]], 0,
      q('Có hai nhà cùng số thùng, hai nhà cùng trọng lượng.', 'Two houses share the drum count, two share the weight.'),
      q('Nhà A vừa có nhiều thùng (8) vừa nhẹ (4 000 N), chỉ chìm 1/4 thùng.',
        'House A has both many drums (8) and light weight (4,000 N), sinking only 1/4 deep.')),
    mar('m4', [[4, 5000], [6, 9000], [10, 8000]], 2,
      q('Nhà A nhẹ nhất. Vậy nhà A có nổi cao nhất không?', 'House A is the lightest. Does it float the highest?'),
      q('Phải so cả số thùng. Nhà A chìm hơn 6/10, còn nhà C có 10 thùng nên chỉ chìm 4/10.',
        'Check the drums too. House A sinks over 6/10, while house C has 10 drums and sinks only 4/10.')),
    mar('m5', [[10, 16000], [8, 10000], [6, 4000]], 2,
      q('Nhà A nhiều thùng nhất. Vậy nhà A có nổi cao nhất không?', 'House A has the most drums. Does it float the highest?'),
      q('Nhà A nhiều thùng nhưng quá nặng (chìm 8/10). Nhà C chỉ chìm 1/3 thùng nên nổi cao nhất.',
        'House A has many drums but is very heavy (8/10 under). House C sinks only 1/3, so it floats highest.')),
    mar('m6', [[5, 7000], [8, 6000], [4, 5000]], 1,
      q('Ba nhà khác nhau cả số thùng lẫn trọng lượng.', 'All three houses differ in both drum count and weight.'),
      q('Tỉ lệ chìm của A là 7/10, C là 5/8, còn B chỉ 6/16 (dưới một nửa) nên B nổi cao nhất.',
        'Submerged share: A is 7/10, C is 5/8, while B is only 6/16 (under half), so B floats highest.'))
  ];

  var GAMES = [
    { id: 'depth', task: 'p8fh-t1', name: q('Thùng chìm mấy phần?', 'How deep do the drums sink?'),
      rule: q('Giả sử mỗi thùng kín 0,2 m³ nâng tối đa 200 kg (2 000 N). Con đoán xem các thùng chìm tới đâu.',
        'Suppose each 0.2 m³ sealed drum lifts up to 200 kg (2,000 N). Guess how deep the drums sink.'), cases: DEPTH },
    { id: 'margin', task: 'p8fh-t2', name: q('Nhà nào nổi cao nhất?', 'Which house floats highest?'),
      rule: q('Mỗi thùng kín nâng tối đa 2 000 N. Nhà nào chìm ít phần nhất (dự trữ nổi lớn nhất)? Thanh xanh càng ngắn là càng nổi cao.',
        'Each sealed drum lifts up to 2,000 N. Which house sinks the smallest share (most reserve)? A shorter blue bar means floating higher.'), cases: MARGIN }
  ];
  var NEED = 4, BAR = 84, WATER_Y = 148, DRUM_H = 32;

  function miniDrums(x0, yc, count) {
    var s = '', cols = Math.min(count, 5), rows = count > 5 ? 2 : 1;
    for (var i = 0; i < count; i++) {
      var r = Math.floor(i / 5), c = i % 5;
      var y = rows === 1 ? yc - 8 : yc - 18 + r * 20;
      s += drum(x0 + c * 17, y, 14, 16);
    }
    return s;
  }
  function marginRow(y, g, name) {
    return KL.svg.t(22, y + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(56, y + 8, String(g[0]), String(g[0]), { size: 22, weight: 700, fill: INK }) +
      miniDrums(80, y, g[0]) +
      KL.svg.t(232, y - 3, nbVi(fmtVi(g[1]) + ' N'), nbEn(fmtEn(g[1]) + ' N'), { size: 22, weight: 700, fill: INK });
  }
  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'depth') {
      var dw = 22, gap = 4, cx = 192;
      s += water(12, WATER_Y, 376, 52);
      if (!done) {
        s += raft(cx, 102, c.drums, dw, DRUM_H, gap, 84, 34, 24);
        s += KL.svg.t(368, 114, '?', '?', { size: 34, weight: 800, fill: ROOF });
      } else {
        var frac = c.mass / (c.drums * 200);
        var floorY = frac > 1 ? WATER_Y + 12 : Math.round(WATER_Y - (1 - frac) * DRUM_H);
        s += '<g class="found" data-sub="' + r1(Math.min(frac, 1.2)) + '">';
        s += raft(cx, floorY, c.drums, dw, DRUM_H, gap, 84, 34, 24);
        s += path('M12,' + WATER_Y + ' H388', SURF, 3);
        var faLen = Math.round(Math.min(frac, 1) * 64), pLen = Math.round(Math.min(frac, 1.15) * 64);
        s += KL.svg.arrow(354, 138, 354, 138 - faLen, PUSH, 5) + KL.svg.arrow(376, 68, 376, 68 + pLen, ROOF, 5);
        s += '</g>';
      }
      s += KL.svg.t(92, 224, c.drums + ' thùng', c.drums + ' drums', { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(286, 224, nbVi('nặng ' + fmtVi(c.mass) + ' kg'), nbEn('load ' + fmtEn(c.mass) + ' kg'), { size: 22, weight: 700, fill: INK });
      return s;
    }
    if (done) s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    c.rows.forEach(function (g, i) { s += marginRow(46 + 82 * i, g, 'ABC'[i]); });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (g, i) {
        var frac = g[1] / (g[0] * 2000), y = 46 + 82 * i - 12;
        return rect(300, y, BAR, 24, '#ffffff', '#64748b', 2, 5) +
          rect(300, y, r1(BAR * frac), 24, SURF, null, 0, 5, ' class="subbar"');
      }).join('') + '</g>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-floating-house-w', '.p8fh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8fh .wk-seg{flex-wrap:wrap}.p8fh .wk-seg button{min-height:46px;min-width:48px}.p8fh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8fh'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 256, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, DEPTH: DEPTH, MARGIN: MARGIN, GAMES: GAMES, NEED: NEED, BAR: BAR, WATER_Y: WATER_Y, DRUM_H: DRUM_H,
    draw: { path: path, rect: rect, drum: drum, water: water, house: house, raft: raft }
  };
  KL.registerWidget('p8-floating-house/raft-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
