/* Widget for b11-numb: (1) posture, a knock, or a warning sign; (2) nerve pressed, just released, or normal.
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
  /** why game: k = 0 posture presses a nerve, 1 needs a doctor, 2 a sharp knock. phase game: w = 0 pressed, 1 just released, 2 normal. */
  function found(c) { return c.game === 'why' ? c.k : c.w; }
  var CAUSES = [q('Tư thế đè lâu', 'A long-held position'), q('Cần đi khám', 'Needs a doctor'), q('Va mạnh một cái', 'One hard knock')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'why', k: k, opts: CAUSES, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Ngồi bắt chéo chân xem phim, bàn chân tê', 'Legs crossed through a film, and a numb foot', q('Đổi tư thế là đỡ.', 'Change position and it eases.')),
    g1('a2', 2, 2, 'Đập cùi chỏ vào cạnh bàn, tê buốt tới ngón út', 'Elbow hits the table; a sharp tingle to the little finger', q('Thường chỉ kéo dài một lát.', 'It mostly lasts just a moment.')),
    g1('a3', 2, 2, 'Đá banh, bị thúc vào mặt ngoài đầu gối, mu bàn chân tê', 'Kicked on the outer side of the knee; the top of the foot goes numb', q('Nếu bàn chân nhấc không lên thì phải đi khám.', 'If the foot will not lift, see a doctor.')),
    g1('a4', 1, 1, 'Đang ăn cơm bỗng tê nửa mặt và một tay', 'At dinner, half the face and one arm suddenly go numb', q('Có thể là đột quỵ, gọi 115 ngay.', 'It may be a stroke: call 115 at once.')),
    g1('a5', 1, 1, 'Hai bàn chân tê hoài nhiều tuần, đi đứng vẫn vậy', 'Both feet numb for weeks, whatever the position', q('Tê kéo dài cần tìm nguyên nhân.', 'Lasting numbness needs a cause found.')),
    g1('a6', 0, 0, 'Gối đầu lên cánh tay ngủ trưa, dậy thấy tay tê', 'Napping with your head on your arm, and waking to a numb hand', q('Đầu nặng đè lên tay suốt giấc.', 'A heavy head pressed the arm all through the nap.'))
  ];
  var PHASES = [q('Đang bị đè', 'Still pressed'), q('Vừa được thả ra', 'Just released'), q('Đã trở lại như thường', 'Back to normal')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'phase', w: w, opts: PHASES, answer: answer, ask: q(vi, e), why: why }; }
  var MOMENTS = [
    g2('b1', 2, 2, 'Nhắm mắt vẫn đứng vững trên chân đó', 'With eyes shut, you stand firmly on that leg', q('Tín hiệu chạy đều trở lại.', 'Signals run steadily again.')),
    g2('b2', 0, 0, 'Sờ vào bàn chân mà thấy như chân của ai khác', 'You touch the foot and it feels like someone else’s', q('Tay thấy chân, chân không thấy tay.', 'The hand feels the foot; the foot feels nothing.')),
    g2('b3', 0, 0, 'Còn ngồi xếp bằng, ngón chân dần mất cảm giác', 'Still cross-legged, your toes slowly lose feeling', q('Càng ngồi càng nghẽn.', 'The longer you sit, the more it is blocked.')),
    g2('b4', 1, 1, 'Mới duỗi chân, râm ran như có kiến bò', 'You just stretched the leg, and it prickles like ants', q('Khó chịu, nhưng là dấu hiệu tốt.', 'Unpleasant, but a good sign.')),
    g2('b5', 1, 1, 'Ai chạm nhẹ vào chân cũng buốt lên', 'The lightest touch on the foot stings', q('Lúc này chạm nhẹ cũng thành mạnh.', 'Just now a light touch feels strong.')),
    g2('b6', 2, 2, 'Hết râm ran, xỏ dép thấy rõ quai dép', 'No more prickles; you feel the strap of your sandal', q('Cảm giác về đủ.', 'All the feeling is back.'))
  ];
  var GAMES = [
    { id: 'why', task: 'b11nb-t1', name: q('Tê vì đâu', 'What made it numb'), rule: q('Đoán thôi, không thay bác sĩ. Vì sao tê?', 'Just a guess, not a doctor’s word. Why is it numb?'), cases: THINGS },
    { id: 'phase', task: 'b11nb-t2', name: q('Đang tới đoạn nào', 'Which stage is it'), rule: q('Dây thần kinh của chân đang thế nào?', 'How is the nerve of the leg doing?'), cases: MOMENTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'why') {
      if (n === 1) return s + '<circle cx="200" cy="140" r="84" fill="#fff" stroke="' + RED + '" stroke-width="12"/>' + path('M200,92 V188 M152,140 H248', RED, 24) + '</g>';
      s += path('M50,196 H350', INK, 34) + path('M52,196 H348', '#fde047', 22);
      if (n === 0) return s + '<rect x="130" y="56" width="140" height="116" rx="12" fill="#cbd5e1" stroke="' + INK + '" stroke-width="8"/>' + path('M200,76 V146 M176,122 L200,148 L224,122', RED, 13) + '</g>';
      return s + path('M214,30 L168,104 H206 L184,164', ORANGE, 16) + '</g>';
    }
    s += path('M50,140 H350', INK, 40) + path('M52,140 H348', '#fde047', 27);
    if (n === 0) return s + '<rect x="176" y="50" width="48" height="66" rx="6" fill="#94a3b8" stroke="' + INK + '" stroke-width="7"/>' + path('M76,204 H150 M130,186 L152,204 L130,222', BLUE, 11) + path('M184,186 L220,222 M220,186 L184,222', RED, 13) + '</g>';
    if (n === 1) return s + path('M60,212 L84,186 L104,230 L124,180 L150,234 L170,188 L196,226 L216,184 L240,232 L262,190 L284,226 L306,186 L336,214', ORANGE, 10) + '</g>';
    return s + path('M70,208 H140 M120,190 L142,208 L120,226 M170,208 H240 M220,190 L242,208 L220,226 M270,208 H340 M320,190 L342,208 L320,226', GREEN, 11) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-numb-w', '.b11nb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11nb .wk-seg{flex-wrap:wrap}.b11nb .wk-seg button{min-height:46px;min-width:48px}.b11nb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11nb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, MOMENTS: MOMENTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-numb/nerve-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
