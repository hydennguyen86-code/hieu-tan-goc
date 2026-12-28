/* Widget for b11-sleepwalk: (1) which stage; (2) how to help.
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
  /** brain game: k = 0 deep sleep, 1 dreaming sleep, 2 awake. help game: w = 0 do not, 1 tell an adult and see a doctor, 2 good to do. */
  function found(c) { return c.game === 'brain' ? c.k : c.w; }
  var WAYS = [q('Ngủ sâu', 'Deep sleep'), q('Ngủ mơ', 'Dreaming sleep'), q('Đang thức', 'Awake')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'brain', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var NIGHTS = [
    g1('a1', 0, 0, 'Mới ngủ chừng một tiếng, gọi hoài không dậy', 'Asleep about an hour, and calling does not wake them', q('Đoạn này khó đánh thức nhất.', 'This is the hardest stage to wake from.')),
    g1('a2', 2, 2, 'Nằm nhắm mắt nghe tiếng mưa', 'Lying with eyes shut, listening to rain', q('Nghe và biết mình đang nghe thì chưa ngủ.', 'If you know you are listening, you are not asleep.')),
    g1('a3', 2, 2, 'Giả vờ ngáy để khỏi rửa chén', 'Pretending to snore to get out of the dishes', q('Ngủ thật thì không tính toán được vậy đâu.', 'Real sleepers cannot plan like that.')),
    g1('a4', 1, 1, 'Mắt đảo rất nhanh dưới mí', 'Eyes darting under the lids', q('Chữ REM nghĩa là mắt chuyển động nhanh.', 'REM stands for rapid eye movement.')),
    g1('a5', 1, 1, 'Thấy mình đang bay, tay chân nằm im', 'Flying in your mind while arms and legs lie still', q('Lúc này não khoá phần lớn các cơ.', 'At this stage the brain locks most muscles.')),
    g1('a6', 0, 0, 'Thở chậm, đều, cơ thể đang sửa chữa', 'Breathing slowly and evenly as the body repairs itself', q('Đoạn này nhiều nhất ở đầu đêm.', 'There is most of it early in the night.'))
  ];
  var MEANS = [q('Đừng làm', 'Do not'), q('Kể người lớn, đi khám', 'Tell an adult, see a doctor'), q('Nên làm', 'Good idea')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'help', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var HELPS = [
    g2('b1', 2, 2, 'Nói nhỏ, dắt tay đưa về phòng', 'Speaking softly and leading them back by the hand', q('Phần lớn sẽ đi theo và ngủ tiếp.', 'Most will follow and sleep on.')),
    g2('b2', 0, 0, 'Hét to vào tai cho tỉnh', 'Shouting in their ear to wake them', q('Bạn ấy sẽ hoảng và rất bối rối.', 'They would be frightened and very confused.')),
    g2('b3', 0, 0, 'Ôm ghì, khoá tay không cho đi', 'Gripping them and pinning their arms', q('Đang lơ mơ mà bị giữ thì dễ vùng vẫy.', 'Held while half asleep, they may struggle.')),
    g2('b4', 1, 1, 'Đêm nào cũng đi, ban ngày ngủ gật', 'Walking every night and dozing all day', q('Giấc ngủ đang bị phá, cần tìm nguyên nhân.', 'Sleep is being broken; the cause needs finding.')),
    g2('b5', 1, 1, 'Từng mở cổng đi ra tới đường', 'Once opened the gate and got to the road', q('Đã nguy hiểm rồi thì đừng chờ thêm.', 'It has already been dangerous, so do not wait.')),
    g2('b6', 2, 2, 'Dọn đồ dưới sàn, khoá cửa ban công', 'Clearing the floor and locking the balcony', q('Ít thứ để vấp thì ít bị thương.', 'Less to trip on means fewer injuries.'))
  ];
  var GAMES = [
    { id: 'brain', task: 'b11md-t1', name: q('Đang ở đoạn nào', 'Which stage is it'), rule: q('Người này đang thế nào?', 'What state is this person in?'), cases: NIGHTS },
    { id: 'help', task: 'b11md-t2', name: q('Giúp cho đúng', 'Helping well'), rule: q('Gặp người mộng du, việc này thì sao?', 'With a sleepwalker, what about this?'), cases: HELPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eef2ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'brain') {
      if (n === 0) return s + path('M60,140 Q90,50 120,140 Q150,230 180,140 Q210,50 240,140 Q270,230 300,140 Q318,86 340,96', BLUE, 11) + '</g>';
      if (n === 1) return s + path('M56,140 L74,112 L90,164 L108,120 L124,158 L142,108 L160,166 L178,118 L196,160 L214,112 L232,162 L250,116 L268,160 L286,114 L304,158 L322,122 L344,146', '#9333ea', 9) + '</g>';
      return s + '<path d="M96,137 Q200,43 304,137 Q200,231 96,137 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="9"/><circle cx="200" cy="137" r="34" fill="#a16207" stroke="' + INK + '" stroke-width="6"/><circle cx="200" cy="137" r="15" fill="' + INK + '"/></g>';
    }
    if (n === 0) return s + path('M136,72 L264,200 M264,72 L136,200', RED, 20) + '</g>';
    if (n === 1) return s + path('M150,64 V112 Q150,152 192,152 Q234,152 234,112 V64 M192,152 V180 Q192,212 226,212 Q258,212 258,182', BLUE, 11) + '<circle cx="258" cy="166" r="15" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/></g>';
    return s + path('M110,142 L172,202 L294,80', GREEN, 20) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-sleepwalk-w', '.b11md .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11md .wk-seg{flex-wrap:wrap}.b11md .wk-seg button{min-height:46px;min-width:48px}.b11md .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11md'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, NIGHTS: NIGHTS, HELPS: HELPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-sleepwalk/night-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
