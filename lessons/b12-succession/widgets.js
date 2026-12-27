/* Widget for b12-succession: (1) primary, secondary or no succession; (2) order of arrival by what each species needs.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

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
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  /** start game: lasting change or not, on bare ground or on ground that had life. turn game: what a newcomer needs decides when it can arrive. */
  function start(c) { return !c.lasting ? 2 : c.bare ? 0 : 1; }
  function turn(c) { return !c.soil ? 0 : c.shade ? 2 : 1; }
  function found(c) { return c.game === 'start' ? start(c) : turn(c); }
  var ST = [q('Bắt đầu từ số không', 'Starts from nothing'), q('Mọc lại chỗ cũ', 'Grows back'), q('Không phải diễn thế', 'Not succession')];
  function s1(id, lasting, bare, v, e, answer, why) { return { id: id, game: 'start', lasting: lasting, bare: bare, opts: ST, answer: answer, ask: q(v, e), why: why }; }
  var STARTS = [
    s1('a1', true, true, 'Dung nham nguội thành đá đen, vài năm sau có rêu.', 'Lava cools to black rock; some years later there is moss.', 0, q('Trên đá mới chưa từng có gì sống.', 'Nothing had ever lived on that new rock.')),
    s1('a2', false, false, 'Cây bàng trụi lá mùa lạnh, đầu xuân lại xanh.', 'An almond tree drops its leaves in the cold and is green again in spring.', 2, q('Đổi theo mùa, các loài vẫn thế.', 'It is a seasonal change; the species are the same.')),
    s1('a3', false, false, 'Chim én bay đi tránh rét rồi quay về.', 'Swallows fly off from the cold and come back.', 2, q('Đi rồi về, quần xã không bị thay.', 'They go and return; the community is not replaced.')),
    s1('a4', true, false, 'Ruộng bỏ hoang mọc cỏ, rồi bụi rậm, rồi cây to.', 'An abandoned field grows grass, then bushes, then big trees.', 1, q('Đất và hạt đã có sẵn từ trước.', 'Soil and seeds were already there.')),
    s1('a5', true, false, 'Bão quật đổ khu rừng, chồi non lên từ gốc cũ.', 'A storm flattens a forest and shoots rise from the old stumps.', 1, q('Gốc và đất vẫn còn.', 'Stumps and soil are still there.')),
    s1('a6', true, true, 'Cồn cát mới nổi giữa cửa sông, chưa có cây nào.', 'A new sandbar rises in a river mouth, with no plant yet.', 0, q('Cát mới, mọi thứ phải từ nơi khác tới.', 'New sand: all must come from elsewhere.'))
  ];
  var TT = [q('Đến đầu tiên', 'Comes first'), q('Đến ở giữa', 'Comes midway'), q('Đến sau cùng', 'Comes last')];
  function t1(id, soil, shade, v, e, answer, why) { return { id: id, game: 'turn', soil: soil, shade: shade, opts: TT, answer: answer, ask: q(v, e), why: why }; }
  var TURNS = [
    t1('b1', true, true, 'Cây lim: lúc non cần bóng râm và đất dày, sống hàng trăm năm.', 'Ironwood: seedlings need shade and deep soil; it lives for centuries.', 2, q('Phải có cây khác che bóng trước đã.', 'Others must cast the shade first.')),
    t1('b2', false, false, 'Địa y: bám được trên đá trơ, chịu nắng, chịu khô.', 'Lichen: clings to bare rock and bears sun and drought.', 0, q('Không cần đất nên tới trước.', 'It needs no soil, so it arrives first.')),
    t1('b3', false, false, 'Vi khuẩn lam: sống trên cát ướt, tự làm ra thức ăn.', 'Blue-green bacteria: live on wet sand and make their own food.', 0, q('Chỉ cần nước và nắng.', 'Just water and sunlight will do.')),
    t1('b4', true, false, 'Cây sim: cần một lớp đất mỏng và thật nhiều nắng.', 'Rose myrtle: needs a thin layer of soil and plenty of sun.', 1, q('Có đất rồi mới lên, bị che thì chết dần.', 'It needs soil first and fades once shaded.')),
    t1('b5', true, false, 'Cây ba soi: hạt nảy trên đất trống có nắng, lớn rất nhanh.', 'Macaranga: sprouts on open sunny soil and grows very fast.', 1, q('Cần đất và nắng, chưa cần bóng.', 'It needs soil and sun, not shade.')),
    t1('b6', true, true, 'Dương xỉ dưới tán: chỉ sống nơi đất ẩm, tối mát.', 'Forest-floor fern: lives just where soil is damp, dim and cool.', 2, q('Phải có tán rừng kín mới mát và ẩm.', 'A closed canopy keeps it cool and damp.'))
  ];
  var GAMES = [
    { id: 'start', task: 'b12dt-t1', name: q('Từ đâu', 'From where'), rule: q('Các loài có bị thay dần không? Trước đó chỗ ấy đã có đất và sự sống chưa?', 'Are species being replaced? Was there soil and life there before?'), cases: STARTS },
    { id: 'turn', task: 'b12dt-t2', name: q('Ai tới trước', 'Who comes first'), rule: q('Nó cần gì để sống? Lúc nào chỗ ấy mới có đủ những thứ đó?', 'What does it need? When does the place have all of that?'), cases: TURNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function tree(x, y, k) { return path('M' + x + ',' + y + ' V' + (y - 44 * k), '#92400e', 9 * k) + dot(x, y - 62 * k, 26 * k, '#22c55e'); }
  function tuft(x, y) { return path('M' + x + ',' + y + ' V' + (y - 26) + ' M' + x + ',' + y + ' L' + (x - 13) + ',' + (y - 20) + ' M' + x + ',' + y + ' L' + (x + 13) + ',' + (y - 20), GREEN, 5); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'turn') {
      s += [0, 1, 2].map(function (i) { return '<rect x="' + (18 + i * 124) + '" y="60" width="116" height="160" rx="10" fill="' + (done && i === n ? '#bbf7d0' : '#fff') + '" stroke="' + (done && i === n ? GREEN : INK) + '" stroke-width="' + (done && i === n ? 7 : 3) + '"/>'; }).join('');
      s += path('M32,204 H120', '#64748b', 14) + path('M156,204 H244 M280,204 H368', '#78350f', 14) + dot(54, 192, 7, '#a3e635') + dot(78, 192, 7, '#a3e635') + dot(100, 192, 7, '#a3e635') + tuft(172, 196) + tuft(228, 196) + tree(200, 196, 0.7) + tree(304, 196, 1.15) + tree(346, 196, 1.3);
      return done ? s + '<g class="found" data-n="' + n + '">' + path('M' + (76 + n * 124) + ',18 V48 M' + (64 + n * 124) + ',36 L' + (76 + n * 124) + ',48 L' + (88 + n * 124) + ',36', RED, 8) + '</g>' : s;
    }
    if (!done) return s + path('M30,226 H370', '#64748b', 8) + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M30,222 H150', '#64748b', 26) + path('M170,168 H222 M208,154 L222,168 L208,182', INK, 6) + path('M244,222 H370', '#64748b', 26) + [264, 290, 316, 344].map(function (x) { return dot(x, 206, 9, '#a3e635'); }).join('');
    else if (n === 1) s += path('M30,222 H150', '#78350f', 26) + path('M64,208 V184 M112,208 V188', '#92400e', 18) + path('M170,168 H222 M208,154 L222,168 L208,182', INK, 6) + path('M244,222 H370', '#78350f', 26) + tuft(262, 208) + tree(306, 208, 1) + tree(346, 208, 0.8);
    else s += path('M40,222 H360', '#78350f', 22) + tree(110, 210, 1.2) + tree(290, 210, 1.2) + path('M156,120 H244 M232,108 L244,120 L232,132 M244,160 H156 M168,148 L156,160 L168,172', BLUE, 7);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-succession-w', '.b12dt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12dt .wk-seg{flex-wrap:wrap}.b12dt .wk-seg button{min-height:46px;min-width:48px}.b12dt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12dt'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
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
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STARTS: STARTS, TURNS: TURNS, start: start, turn: turn, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-succession/turn-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
