/* Widget for b10-nata: (1) what helps or harms the sheet growing on coconut water; (2) eating and making it safely.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'tray' ? c.k : c.w; }
  var ENDS = [q('Tấm lớn tốt hơn', 'Grows better'), q('Không đổi', 'No change'), q('Tấm lớn kém đi', 'Grows worse')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'tray', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var TRAY = [
    g1('a1', 0, 0, 'Đặt khay chỗ ấm, tránh nắng', 'Keeping the tray warm and out of the sun', q('Vi khuẩn này thích ấm vừa phải.', 'These bacteria like gentle warmth.')),
    g1('a2', 2, 2, 'Nhỏ thuốc tẩy vào khay', 'Dripping bleach into the tray', q('Thuốc tẩy giết luôn thợ dệt.', 'Bleach kills the weavers too.')),
    g1('a3', 2, 2, 'Cất khay vào ngăn mát', 'Putting the tray in the fridge', q('Lạnh thì vi khuẩn gần như nghỉ làm.', 'In the cold they all but stop work.')),
    g1('a4', 1, 1, 'Dán nhãn ghi ngày lên khay', 'Sticking a dated label on the tray', q('Tiện cho người, vi khuẩn không đọc.', 'Handy for people; bacteria cannot read.')),
    g1('a5', 1, 1, 'Kể chuyện cười cho khay nghe', 'Telling the tray a joke', q('Không ai cười hết.', 'Nobody laughs.')),
    g1('a6', 0, 0, 'Pha thêm đường khi nước dừa quá nhạt', 'Adding sugar when the coconut water is weak', q('Đường là nguyên liệu để dệt.', 'Sugar is what they weave with.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'food', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var FOOD = [
    g2('b1', 2, 2, 'Cho em bé một tuổi ăn nguyên viên thạch', 'Giving a one-year-old a whole cube', q('Viên trơn và dai dễ làm bé nghẹn.', 'Slippery, chewy cubes can choke a baby.')),
    g2('b2', 0, 0, 'Rửa tay và luộc dụng cụ trước khi làm', 'Washing hands and boiling tools first', q('Bớt vi khuẩn lạ chen vào.', 'Fewer unwanted germs get in.')),
    g2('b3', 0, 0, 'Coi nhãn và hạn dùng khi mua', 'Checking the label and date when buying', q('Biết ai làm và còn ăn được không.', 'You know who made it and if it is still good.')),
    g2('b4', 1, 1, 'Xếp thạch thành hình mặt cười', 'Arranging the cubes into a smile', q('Vui, mà vị vẫn vậy.', 'Fun, but it tastes the same.')),
    g2('b5', 1, 1, 'Đặt tên cho từng con vi khuẩn', 'Naming every single bacterium', q('Hàng tỉ cái tên, mỏi miệng lắm.', 'Billions of names. Your mouth will tire.')),
    g2('b6', 2, 2, 'Uống thử nước trong khay đang ủ dở', 'Sipping the liquid from a working tray', q('Có thể có vi khuẩn lạ mọc trong đó.', 'Strange germs may be growing in it.'))
  ];
  var GAMES = [
    { id: 'tray', task: 'b10ko-t1', name: q('Khay thạch dừa', 'The nata tray'), rule: q('Tấm thạch sẽ ra sao?', 'What happens to the sheet?'), cases: TRAY },
    { id: 'food', task: 'b10ko-t2', name: q('Ăn cho an toàn', 'Eating safely'), rule: q('Việc này thì sao?', 'What about this?'), cases: FOOD }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0fdf4"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'tray') {
      s += '<path d="M70,120 H270 L250,204 H90 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 0) return s + '<path d="M74,88 H266 V134 H74 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/>' + path('M334,170 V86 M312,108 L334,84 L356,108', '#16a34a', 12) + '</g>';
      if (n === 1) return s + '<path d="M74,108 H266 V130 H74 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/>' + path('M306,130 H360', '#94a3b8', 15) + '</g>';
      return s + path('M334,86 V170 M312,148 L334,172 L356,148', '#dc2626', 12) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-nata-w', '.b10ko .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10ko .wk-seg{flex-wrap:wrap}.b10ko .wk-seg button{min-height:46px;min-width:48px}.b10ko .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10ko'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TRAY: TRAY, FOOD: FOOD, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-nata/tray-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
