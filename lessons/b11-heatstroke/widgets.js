/* Widget for b11-heatstroke: (1) hot, heat exhaustion or heatstroke; (2) whether an action really cools the body.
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
  /** level game: conf = confused or passed out, sick = heat has made the person ill. cool game: d = heat taken from the body (+), added (-), or none. */
  function found(c) { return c.game === 'level' ? (c.conf ? 2 : c.sick ? 1 : 0) : (c.d > 0 ? 0 : c.d < 0 ? 1 : 2); }
  var LEVEL = [q('Chỉ là nóng, nghỉ chút là khoẻ', 'Just hot; a rest will do'), q('Kiệt sức vì nóng', 'Heat exhaustion'), q('Sốc nhiệt, gọi 115', 'Heatstroke, call 115')];
  function g1(id, conf, sick, answer, vi, e, why) { return { id: id, game: 'level', conf: conf, sick: sick, opts: LEVEL, answer: answer, ask: q(vi, e), why: why }; }
  var LEVELS = [
    g1('a1', 0, 0, 0, 'Chạy xong đỏ mặt, thở gấp, vẫn cười giỡn', 'Red and panting after a run, still joking', q('Cơ thể đang thải nhiệt tốt.', 'The body is shedding heat well.')),
    g1('a2', 1, 1, 2, 'Nói lảm nhảm, không biết mình đang ở đâu', 'Talking nonsense, not knowing where they are', q('Lú lẫn nghĩa là não đã bị nóng quá mức.', 'Confusion means the brain itself has overheated.')),
    g1('a3', 1, 1, 2, 'Ngất giữa sân, da nóng hầm hập', 'Passed out on the field, skin burning hot', q('Đừng chờ đo nhiệt độ rồi mới làm.', 'Do not wait for a thermometer before acting.')),
    g1('a4', 0, 1, 1, 'Chóng mặt, buồn nôn, vã mồ hôi, trả lời rành rọt', 'Dizzy, sick, sweating hard, answering clearly', q('Vào mát, nằm nghỉ, uống từng ngụm. Không đỡ thì đi bệnh viện.', 'Shade, lie down, sip water. If no better, go to hospital.')),
    g1('a5', 0, 1, 1, 'Nhức đầu, mệt lả, chuột rút, vẫn tỉnh táo', 'Headache, worn out, cramps, still alert', q('Đây là lời cảnh báo cuối trước mức nặng hơn.', 'This is the last warning before something worse.')),
    g1('a6', 0, 0, 0, 'Đổ mồ hôi khi leo cầu thang', 'Sweating on the stairs', q('Mồ hôi là chuyện bình thường.', 'Sweat is quite normal.'))
  ];
  var COOL = [q('Người mát đi', 'The body cools'), q('Người nóng thêm', 'The body gets hotter'), q('Không ăn thua', 'It does nothing')];
  function g2(id, d, answer, vi, e, why) { return { id: id, game: 'cool', d: d, opts: COOL, answer: answer, ask: q(vi, e), why: why }; }
  var COOLS = [
    g2('b1', 0, 2, 'Đeo vòng tay “năng lượng mát”', 'Wear a “cool energy” bracelet', q('Vòng không lấy đi chút nhiệt nào.', 'The bracelet carries no heat away.')),
    g2('b2', 1, 0, 'Dội nước lên người rồi quạt', 'Pour water over the body and fan it', q('Nước bay hơi kéo theo rất nhiều nhiệt.', 'Water carries off much heat as it evaporates.')),
    g2('b3', 1, 0, 'Ngâm mình trong bồn nước lạnh, có người canh', 'Soak in a cold bath with someone watching', q('Nước lấy nhiệt nhanh hơn không khí nhiều lần.', 'Water draws heat many times faster than air.')),
    g2('b4', -1, 1, 'Đắp mền cho “toát mồ hôi”', 'Pile on blankets to “sweat it out”', q('Mồ hôi bị bít, nhiệt không ra được.', 'Sweat is trapped and heat cannot leave.')),
    g2('b5', -1, 1, 'Ngồi nghỉ trong xe hơi đậu nắng, đóng cửa', 'Rest in a closed car parked in the sun', q('Trong xe nóng lên rất nhanh, dù hé cửa sổ.', 'A car heats up very fast, even with a window ajar.')),
    g2('b6', 0, 2, 'Nhìn hình núi tuyết', 'Look at a picture of snowy peaks', q('Đầu thấy vui, thân nhiệt vẫn vậy.', 'Cheering, but body heat stays put.'))
  ];
  var GAMES = [
    { id: 'level', task: 'b11hk-t1', name: q('Nặng tới đâu rồi', 'How bad is it'), rule: q('Trời nóng. Người này đang ở mức nào?', 'It is a hot day. Which level is this person at?'), cases: LEVELS },
    { id: 'cool', task: 'b11hk-t2', name: q('Có mát thật không', 'Does it really cool'), rule: q('Làm vậy thì thân nhiệt ra sao?', 'What does this do to body heat?'), cases: COOLS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c), top, col;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    top = c.game === 'level' ? [156, 110, 58][n] : [156, 58, 110][n];
    col = c.game === 'level' ? [GREEN, ORANGE, RED][n] : [BLUE, RED, '#94a3b8'][n];
    s += '<rect x="124" y="26" width="44" height="170" rx="22" fill="#fff" stroke="' + INK + '" stroke-width="8"/><circle cx="146" cy="212" r="36" fill="' + col + '" stroke="' + INK + '" stroke-width="8"/>' + path('M146,200 V' + top, col, 20);
    if (c.game === 'level') s += n === 0 ? path('M230,138 L262,170 L322,96', GREEN, 16) : n === 1 ? path('M276,74 V152 M276,180 V188', ORANGE, 20) : path('M276,60 V216 M198,138 H354', RED, 26);
    else s += n === 0 ? path('M276,70 V198 M246,168 L276,202 L306,168', BLUE, 15) : n === 1 ? path('M276,204 V76 M246,106 L276,72 L306,106', RED, 15) : path('M234,120 H318 M234,158 H318', '#64748b', 15);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-heatstroke-w', '.b11hk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11hk .wk-seg{flex-wrap:wrap}.b11hk .wk-seg button{min-height:46px;min-width:48px}.b11hk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11hk'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LEVELS: LEVELS, COOLS: COOLS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-heatstroke/heat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
