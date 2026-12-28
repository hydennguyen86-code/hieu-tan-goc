/* Widget for b10-odour: (1) which skin gland is at work; (2) whether an action makes a smell stronger or weaker.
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
  /** gland game: g = 0 watery sweat gland, 1 armpit gland, 2 oil gland. smell game: d = change in food, damp or bacteria: + more smell, - less. */
  function found(c) { return c.game === 'gland' ? c.g : (c.d > 0 ? 0 : c.d < 0 ? 1 : 2); }
  var GLAND = [q('Tuyến mồ hôi nước', 'Watery sweat gland'), q('Tuyến mồ hôi dầu', 'Armpit-type gland'), q('Tuyến bã nhờn', 'Oil gland')];
  function g1(id, g, answer, vi, e, why) { return { id: id, game: 'gland', g: g, opts: GLAND, answer: answer, ask: q(vi, e), why: why }; }
  var GLANDS = [
    g1('a1', 0, 0, 'Trán vã nước khi chạy', 'A forehead streaming on a run', q('Gần như chỉ có nước và chút muối.', 'Almost all water with a little salt.')),
    g1('a2', 2, 2, 'Mũi bóng dầu lúc trưa', 'A nose shiny with oil by noon', q('Chất dầu ấy giữ cho da khỏi nứt nẻ.', 'That oil keeps skin from cracking.')),
    g1('a3', 2, 2, 'Tóc bết lại sau ba ngày không gội', 'Hair gone limp after three days unwashed', q('Mỗi chân tóc có một tuyến nhỏ tiết dầu.', 'Each hair root has a small gland that makes oil.')),
    g1('a4', 1, 1, 'Ngủ yên từ bé, tới tuổi dậy thì mới làm việc', 'Silent since birth, starts work at puberty', q('Hormone tuổi dậy thì đánh thức nó.', 'Puberty’s hormones wake it.')),
    g1('a5', 1, 1, 'Tiết ra chất hơi đục, có đạm và chất béo, ở nách', 'Makes a slightly cloudy fluid with protein and fat, in the armpit', q('Món này vi khuẩn rất thích.', 'Bacteria love this dish.')),
    g1('a6', 0, 0, 'Lòng bàn tay ướt trước giờ kiểm tra', 'Palms wet before a test', q('Hồi hộp cũng bật loại tuyến này.', 'Nerves switch this type on too.'))
  ];
  var SMELL = [q('Nặng mùi hơn', 'Stronger smell'), q('Bớt mùi', 'Weaker smell'), q('Không khác mấy', 'Little change')];
  function g2(id, d, answer, vi, e, why) { return { id: id, game: 'smell', d: d, opts: SMELL, answer: answer, ask: q(vi, e), why: why }; }
  var SMELLS = [
    g2('b1', 0, 2, 'Đeo vòng đá “hút mùi”', 'Wear a “smell-absorbing” stone bracelet', q('Vòng đeo ở tay, vi khuẩn ở nách.', 'The bracelet is on the wrist, the bacteria are in the armpit.')),
    g2('b2', 1, 0, 'Cột kín áo ướt trong bao qua đêm', 'Tie a damp shirt in a bag overnight', q('Ẩm, kín, đủ đồ ăn: vi khuẩn mở tiệc.', 'Damp, closed, well fed: a feast for bacteria.')),
    g2('b3', 1, 0, 'Mặc lại chiếc áo hôm qua chưa giặt', 'Put yesterday’s unwashed shirt back on', q('Vải còn đầy chất tiết lẫn vi khuẩn.', 'The cloth still holds both the fluid and the bacteria.')),
    g2('b4', -1, 1, 'Phơi áo ngoài nắng cho khô hẳn', 'Dry the shirt fully in the sun', q('Hết ẩm thì vi khuẩn khó sinh sôi.', 'Without damp, bacteria struggle to multiply.')),
    g2('b5', -1, 1, 'Kì nách với xà phòng rồi lau khô', 'Soap the armpits, rinse and dry', q('Bớt cả thức ăn lẫn thực khách.', 'Less food and fewer diners.')),
    g2('b6', 0, 2, 'Đổi sang gội đầu bằng dầu gội đắt tiền', 'Switch to a costly shampoo', q('Tóc thơm lên, còn nách thì vẫn vậy.', 'Nicer hair; the armpits are as before.'))
  ];
  var GAMES = [
    { id: 'gland', task: 'b10od-t1', name: q('Tuyến nào đang làm', 'Which gland is at work'), rule: q('Loại tuyến nào làm ra chuyện này?', 'Which kind of gland does this?'), cases: GLANDS },
    { id: 'smell', task: 'b10od-t2', name: q('Mùi sẽ ra sao', 'What will the smell do'), rule: q('Làm vậy thì mùi thế nào?', 'What does this do to the smell?'), cases: SMELLS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c), col;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'gland') {
      col = ['#7dd3fc', '#fdba74', '#fde047'][n];
      s += '<rect x="50" y="100" width="300" height="140" rx="8" fill="#fcd9b6" stroke="' + INK + '" stroke-width="8"/>';
      s += path('M200,104 V178', col, 15) + '<circle cx="200" cy="196" r="28" fill="' + col + '" stroke="' + INK + '" stroke-width="7"/>';
      if (n > 0) s += path('M262,232 Q250,150 276,44', '#7c2d12', 9);
      return s + '<path d="M200,34 Q226,66 200,86 Q174,66 200,34 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="7"/></g>';
    }
    s += '<path d="M96,70 L142,50 Q166,74 190,50 L236,70 L222,118 L204,110 V222 H128 V110 L110,118 Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="8"/>';
    s += n === 0 ? path('M280,204 V78 M250,108 L280,76 L310,108', RED, 15) : n === 1 ? path('M280,72 V198 M250,168 L280,202 L310,168', GREEN, 15) : path('M252,120 H328 M252,158 H328', '#64748b', 15);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-odour-w', '.b10od .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10od .wk-seg{flex-wrap:wrap}.b10od .wk-seg button{min-height:46px;min-width:48px}.b10od .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10od'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, GLANDS: GLANDS, SMELLS: SMELLS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-odour/skin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
