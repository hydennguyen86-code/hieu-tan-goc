/* Widget for b11-blood-pressure: (1) which way a careless reading is off; (2) what moves the pressure in the arteries.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mmHg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** reading game: k = number shown divided by the true resting pressure. artery game: f = how much blood is pushed, r = how hard the vessels resist, each compared with before; pressure goes with f times r. */
  function sign(x) { return x > 1.001 ? 0 : x < 0.999 ? 2 : 1; }
  function found(c) { return c.game === 'read' ? sign(c.k) : sign(c.f * c.r); }
  var READ = [q('Số hiện cao hơn thật', 'It reads too high'), q('Không ảnh hưởng', 'No effect'), q('Số hiện thấp hơn thật', 'It reads too low')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'read', k: k, opts: READ, answer: answer, ask: q(vi, e), why: why }; }
  var READS = [
    g1('a1', 1.2, 0, 'Vừa chạy lên cầu thang xong là đo ngay', 'Measured right after running up the stairs', q('Tim còn đang bơm mạnh. Ngồi nghỉ 5 phút đã.', 'The heart is still pumping hard. Sit for 5 minutes first.')),
    g1('a2', 0.8, 2, 'Giơ tay cao quá đầu trong lúc đo', 'Held the arm above the head while measuring', q('Máu phải leo lên cao nên áp lực ở tay giảm.', 'Blood has to climb, so the pressure in the arm drops.')),
    g1('a3', 0.9, 2, 'Bé gầy mà quấn băng khổ to của người lớn', 'A thin child in a large adult cuff', q('Băng quá rộng ép mạch dễ hơn nên số hụt đi.', 'Too wide a cuff squeezes the vessel too easily.')),
    g1('a4', 1, 1, 'Quấn băng đúng chỗ, bên ngoài phòng trời đang mưa', 'The cuff is on properly, and it is raining outside', q('Mưa ngoài trời không vào tới mạch máu.', 'Rain outside does not reach your vessels.')),
    g1('a5', 1, 1, 'Ngồi yên, tay đặt trên bàn ngang ngực', 'Sitting still, the arm on a table at chest height', q('Đó chính là cách đo đúng.', 'That is just how it should be done.')),
    g1('a6', 1.1, 0, 'Vừa đo vừa kể chuyện cho cả nhà nghe', 'Chatting to the family during the reading', q('Nói chuyện cũng làm số tăng lên.', 'Talking pushes the number up too.'))
  ];
  var ART = [q('Áp lực tăng', 'Pressure goes up'), q('Gần như không đổi', 'Hardly any change'), q('Áp lực giảm', 'Pressure goes down')];
  function g2(id, f, r, answer, vi, e, why) { return { id: id, game: 'art', f: f, r: r, opts: ART, answer: answer, ask: q(vi, e), why: why }; }
  var ARTS = [
    g2('b1', 0.6, 1, 2, 'Bị thương, mất rất nhiều máu', 'Injured, with a great loss of blood', q('Ít máu trong mạch thì chẳng còn gì để ép.', 'With little blood inside there is little to press.')),
    g2('b2', 1, 1.3, 0, 'Trời rét, các mạch nhỏ co lại', 'It is freezing and the small vessels tighten', q('Lối ra hẹp hơn mà tim vẫn bơm bấy nhiêu.', 'The way out is narrower, yet the heart pumps as much.')),
    g2('b3', 1.2, 1, 0, 'Ăn mặn mấy ngày liền, cơ thể giữ lại nhiều nước', 'Days of salty food make the body hold on to water', q('Nước giữ lại làm máu nhiều thêm.', 'The water kept back adds to the blood.')),
    g2('b4', 1, 1, 1, 'Cận thị phải đeo kính', 'Being short-sighted and wearing glasses', q('Kính chỉ giúp mắt nhìn rõ.', 'Glasses just help you see.')),
    g2('b5', 1, 1, 1, 'Đổi tay đo từ trái sang phải ở người khoẻ', 'A healthy person switches from left arm to right', q('Hai tay thường chỉ lệch chút xíu.', 'The two arms mostly differ by very little.')),
    g2('b6', 1, 0.8, 2, 'Ngâm nước ấm, các mạch dưới da giãn ra', 'A warm bath widens the vessels under the skin', q('Lối ra rộng hơn. Vì vậy đứng dậy vội dễ choáng.', 'The way out is wider. That is why standing up fast makes you dizzy.'))
  ];
  var GAMES = [
    { id: 'read', task: 'b11bp-t1', name: q('Đo kiểu này lệch về đâu', 'Which way is this reading off'), rule: q('So với huyết áp thật lúc nghỉ, máy sẽ hiện ra sao?', 'Compared with the true resting pressure, what will it show?'), cases: READS },
    { id: 'art', task: 'b11bp-t2', name: q('Áp lực trong động mạch', 'Pressure in the arteries'), rule: q('Chuyện này làm huyết áp đổi thế nào?', 'What does this do to blood pressure?'), cases: ARTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), a = n === 0 ? 40 : n === 1 ? 0 : -40;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    s += '<circle cx="200" cy="140" r="96" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + path('M124,140 H138 M262,140 H276 M200,64 V78', INK, 7);
    var x = 200 + Math.sin(a * Math.PI / 180) * 66, y = 140 - Math.cos(a * Math.PI / 180) * 66;
    return s + path('M200,140 L' + x.toFixed(1) + ',' + y.toFixed(1), n === 1 ? GREEN : RED, 12) + '<circle cx="200" cy="140" r="12" fill="' + INK + '"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-blood-pressure-w', '.b11bp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11bp .wk-seg{flex-wrap:wrap}.b11bp .wk-seg button{min-height:46px;min-width:48px}.b11bp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11bp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, READS: READS, ARTS: ARTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-blood-pressure/cuff', mount);
})(typeof window !== 'undefined' ? window : globalThis);
