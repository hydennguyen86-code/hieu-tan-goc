/* Widget for b11-pain: (1) what turns pain up or down; (2) where the damage really is.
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
  /** dial game: v = change in how loud the pain feels. place game: src = where the damage is: 'same' spot, 'other' place, 'none' left. */
  function found(c) { return c.game === 'dial' ? (c.v > 0 ? 0 : c.v < 0 ? 2 : 1) : (c.src === 'other' ? 0 : c.src === 'same' ? 1 : 2); }
  var DIAL = [q('Đau hơn', 'Hurts more'), q('Không đổi', 'No change'), q('Bớt đau', 'Hurts less')];
  function g1(id, v, answer, vi, e, why) { return { id: id, game: 'dial', v: v, opts: DIAL, answer: answer, ask: q(vi, e), why: why }; }
  var DIALS = [
    g1('a1', 1, 0, 'Sợ quá, nhìn chằm chằm vào mũi kim', 'Terrified, staring at the needle', q('Càng chờ đau, não càng vặn to lên.', 'The more you expect pain, the louder the brain makes it.')),
    g1('a2', -1, 2, 'Lấy tay xoa chỗ vừa va vào cạnh bàn', 'Rubbing the spot that hit the table', q('Tin chạm chen vào, tin đau yếu đi.', 'Touch signals squeeze in and the pain signal weakens.')),
    g1('a3', -1, 2, 'Nghe bài hát mình mê lúc thay băng', 'Listening to a favourite song while a bandage is changed', q('Não bận nghe nên bớt để ý chỗ đau.', 'A listening brain pays less heed to the sore spot.')),
    g1('a4', 0, 1, 'Đổi từ bút xanh sang bút đen', 'Swapping a blue pen for a black one', q('Không dính gì tới đường báo đau.', 'Nothing to do with the pain pathway.')),
    g1('a5', 0, 1, 'Xếp lại chồng vở trên kệ', 'Tidying the notebooks on a shelf', q('Việc này không đụng tới chỗ đau.', 'This does not touch the sore spot.')),
    g1('a6', 1, 0, 'Mất ngủ mấy đêm liền', 'Several nights of bad sleep', q('Thiếu ngủ làm người ta nhạy đau hơn.', 'Too little sleep makes people more sensitive to pain.'))
  ];
  var PLACE = [q('Hỏng ở chỗ khác', 'Damage is elsewhere'), q('Hỏng đúng chỗ đau', 'Damage is right there'), q('Không còn chỗ hỏng', 'No damage left')];
  function g2(id, src, answer, vi, e, why) { return { id: id, game: 'place', src: src, opts: PLACE, answer: answer, ask: q(vi, e), why: why }; }
  var PLACES = [
    g2('b1', 'none', 2, 'Vết mổ lành hẳn cả năm rồi mà vẫn nhức', 'A cut healed a full year ago, yet it still aches', q('Đường báo đau tự nhạy lên. Đau này là thật, nên đi khám.', 'The pathway itself has become touchy. The pain is real; see a doctor.')),
    g2('b2', 'other', 0, 'Lên cơn đau tim mà thấy nhức cánh tay trái', 'A heart attack felt as an ache in the left arm', q('Tay không sao cả. Tim mới là chỗ nguy.', 'The arm is fine. The heart is in danger.')),
    g2('b3', 'other', 0, 'Có sỏi túi mật mà đau trên vai phải', 'Gallstones felt as pain in the right shoulder', q('Tin từ gần gan đi chung đường với tin từ vai.', 'Signals from near the liver share a path with the shoulder.')),
    g2('b4', 'same', 1, 'Đạp trúng mảnh sành, đau gan bàn chân', 'Stepping on a shard; the sole of the foot hurts', q('Da có rất nhiều đầu dây nên báo đúng chỗ.', 'Skin has very many nerve endings, so it reports the exact spot.')),
    g2('b5', 'same', 1, 'Húp canh nóng, rát đầu lưỡi', 'Hot soup, and the tip of the tongue burns', q('Lưỡi bị bỏng thật ở chỗ ấy.', 'The tongue really is scalded there.')),
    g2('b6', 'none', 2, 'Bàn chân đã cưa từ lâu mà thấy ngứa ngón', 'Toes itch on a foot removed long ago', q('Không còn ngón nào cả. Cảm giác do não dựng lên.', 'There are no toes there. The brain builds the feeling.'))
  ];
  var GAMES = [
    { id: 'dial', task: 'b11pn-t1', name: q('Vặn to hay vặn nhỏ', 'Louder or softer'), rule: q('Việc này làm cơn đau ra sao?', 'What does this do to the pain?'), cases: DIALS },
    { id: 'place', task: 'b11pn-t2', name: q('Hỏng ở đâu', 'Where is the damage'), rule: q('Chỗ hỏng nằm ở đâu?', 'Where is the damage?'), cases: PLACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function body(cx) { return '<circle cx="' + cx + '" cy="66" r="24" fill="#fed7aa"/><rect x="' + (cx - 34) + '" y="98" width="68" height="126" rx="22" fill="#cbd5e1"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, on;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'dial') {
      on = n === 0 ? 5 : n === 1 ? 3 : 1;
      for (i = 0; i < 5; i++) s += '<rect x="' + (70 + i * 54) + '" y="' + (180 - i * 30) + '" width="40" height="' + (40 + i * 30) + '" rx="6" fill="' + (i < on ? (n === 0 ? RED : n === 1 ? ORANGE : GREEN) : '#cbd5e1') + '"/>';
      return s + '</g>';
    }
    s += body(200);
    if (n === 0) s += '<circle cx="190" cy="136" r="14" fill="' + RED + '"/>' + path('M250,120 L290,120 M270,100 V140', ORANGE, 8);
    if (n === 1) s += '<circle cx="200" cy="150" r="14" fill="' + RED + '"/><circle cx="200" cy="150" r="27" fill="none" stroke="' + ORANGE + '" stroke-width="7"/>';
    if (n === 2) s += '<circle cx="200" cy="150" r="27" fill="none" stroke="' + ORANGE + '" stroke-width="7" stroke-dasharray="9 9"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-pain-w', '.b11pn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11pn .wk-seg{flex-wrap:wrap}.b11pn .wk-seg button{min-height:46px;min-width:48px}.b11pn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11pn'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DIALS: DIALS, PLACES: PLACES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-pain/volume', mount);
})(typeof window !== 'undefined' ? window : globalThis);
