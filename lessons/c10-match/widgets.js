/* Widget for c10-match: (1) where each substance sits; (2) what is safe.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** where game: k = 0 in the match head, 1 on the striking strip, 2 not in a safety match. safe game: w = 0 dangerous, 1 with an adult, 2 fine. */
  function found(c) { return c.game === 'where' ? c.k : c.w; }
  var WAYS = [q('Ở đầu que', 'In the match head'), q('Ở dải quẹt trên hộp', 'On the striking strip'), q('Không có trong diêm', 'Not in the match at all')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'where', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var STUFF = [
    g1('a1', 0, 0, 'Muối chlorate giàu oxygen', 'A chlorate salt rich in oxygen', q('Nó là chất oxi hoá, nằm trong đầu que.', 'It is the oxidiser and sits in the head.')),
    g1('a2', 2, 2, 'Phosphorus trắng', 'White phosphorus', q('Chất này độc, ngày nay không dùng nữa.', 'It is poisonous and no longer used.')),
    g1('a3', 2, 2, 'Xăng', 'Petrol', q('Xăng bay hơi rất nhanh, không ai cho vào hộp diêm.', 'Petrol evaporates fast; nobody puts it in a matchbox.')),
    g1('a4', 1, 1, 'Phosphorus đỏ', 'Red phosphorus', q('Nó tạo ra màu nâu đỏ của dải quẹt.', 'It gives the strip its reddish brown colour.')),
    g1('a5', 1, 1, 'Lớp bột nhám để cọ cho nóng', 'The gritty layer that rubs up heat', q('Bề mặt càng nhám thì cọ xát càng sinh nhiệt.', 'A rougher surface makes more heat when rubbed.')),
    g1('a6', 0, 0, 'Phẩm màu cho dễ nhìn', 'A dye that makes it easy to see', q('Màu đỏ hay nâu của đầu que chỉ là phẩm.', 'The red or brown of the head is just dye.'))
  ];
  var MEANS = [q('Nguy hiểm, đừng làm', 'Dangerous, do not'), q('Phải có người lớn', 'With an adult'), q('An toàn', 'Safe')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'safe', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CARES = [
    g2('b1', 2, 2, 'Nhúng que đã tắt vào nước rồi mới bỏ rác', 'Dipping a burnt match in water before binning it', q('Que còn nóng có thể làm cháy thùng rác.', 'A hot stub can set the bin alight.')),
    g2('b2', 0, 0, 'Quẹt diêm khi ngửi thấy mùi gas', 'Striking a match when you smell gas', q('Khoá gas, mở cửa, ra ngoài rồi mới gọi điện.', 'Shut the gas, open up, get outside, then phone.')),
    g2('b3', 0, 0, 'Quẹt diêm gần rèm cửa', 'Striking a match next to a curtain', q('Rèm bắt lửa và cháy lan rất nhanh.', 'Curtains catch fire and it spreads fast.')),
    g2('b4', 1, 1, 'Thắp nến bánh sinh nhật', 'Lighting birthday candles', q('Cột tóc gọn, đứng xa một chút.', 'Tie hair back and stand back a little.')),
    g2('b5', 1, 1, 'Nhóm bếp than nướng ngoài sân', 'Lighting a charcoal grill in the yard', q('Than chỉ đốt ngoài trời, vì sinh khí CO.', 'Charcoal is for outdoors, as it makes CO.')),
    g2('b6', 2, 2, 'Đứng xa nhìn người lớn thắp nhang', 'Watching from a distance as an adult lights incense', q('Con quan sát mà không cầm lửa.', 'You watch without holding fire.'))
  ];
  var GAMES = [
    { id: 'where', task: 'c10qd-t1', name: q('Chất này nằm ở đâu', 'Where is it kept'), rule: q('Trong một hộp diêm an toàn, nó ở đâu?', 'In a box of safety matches, where is it?'), cases: STUFF },
    { id: 'safe', task: 'c10qd-t2', name: q('Có nên không', 'Should you'), rule: q('Việc này thì sao?', 'What about this?'), cases: CARES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function matchPic() { return '<rect x="96" y="128" width="190" height="16" fill="#fde68a" stroke="' + INK + '" stroke-width="5"/><ellipse cx="298" cy="136" rx="26" ry="18" fill="#dc2626" stroke="' + INK + '" stroke-width="6"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff7ed"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'where') {
      if (n === 0) return s + matchPic() + path('M298,58 V104 M276,84 L298,108 L320,84', GREEN, 12) + '</g>';
      if (n === 1) return s + '<rect x="90" y="96" width="220" height="104" rx="8" fill="#93c5fd" stroke="' + INK + '" stroke-width="7"/><rect x="90" y="156" width="220" height="44" fill="#7c2d12" stroke="' + INK + '" stroke-width="7"/>' + path('M200,36 V76 M178,56 L200,80 L222,56', GREEN, 12) + '</g>';
      return s + matchPic() + path('M132,205 L268,69', RED, 14) + '</g>';
    }
    if (n === 0) return s + '<path d="M200,54 L306,214 H94 Z" fill="#fde047" stroke="' + INK + '" stroke-width="9"/>' + big(200, 196, '!', INK, 92) + '</g>';
    if (n === 1) return s + '<circle cx="158" cy="98" r="32" fill="#fed7aa" stroke="' + INK + '" stroke-width="7"/>' + path('M106,216 Q108,146 158,146 Q208,146 210,216', INK, 9) + '<circle cx="264" cy="138" r="22" fill="#fed7aa" stroke="' + INK + '" stroke-width="7"/>' + path('M230,216 Q232,172 264,172 Q296,172 298,216', INK, 9) + '</g>';
    return s + path('M110,142 L172,202 L294,80', GREEN, 20) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-match-w', '.c10qd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10qd .wk-seg{flex-wrap:wrap}.c10qd .wk-seg button{min-height:46px;min-width:48px}.c10qd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10qd'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STUFF: STUFF, CARES: CARES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-match/box-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
