/* Widget for b11-tears: (1) what is behind the tears; (2) eye care.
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
  /** tear game: k = 0 the everyday film, 1 reflex, 2 emotional. care game: w = 0 do not, 1 tell an adult and see a doctor, 2 good to do. */
  function found(c) { return c.game === 'tear' ? c.k : c.w; }
  var WAYS = [q('Lớp nước thường ngày', 'The everyday film'), q('Phản xạ', 'A reflex'), q('Cảm xúc', 'A feeling')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'tear', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var TEARS = [
    g1('a1', 0, 0, 'Mắt long lanh khi con ngồi chơi bình thường', 'Eyes shining as you sit and play', q('Bề mặt ướt nên phản chiếu ánh đèn.', 'The surface is wet, so it reflects light.')),
    g1('a2', 2, 2, 'Rơm rớm khi xem đoạn cuối phim buồn', 'Welling up at the end of a sad film', q('Chuyện trong phim làm lòng con xúc động.', 'The story on screen moves you.')),
    g1('a3', 2, 2, 'Vỡ oà khi gặp lại bà sau một năm', 'Bursting into tears on seeing Grandma after a year', q('Vui quá người ta cũng rơi nước mắt.', 'Great joy brings tears as well.')),
    g1('a4', 1, 1, 'Giàn giụa khi thái hành', 'Streaming while slicing onions', q('Khí từ củ hành kích thích mắt.', 'A gas from the onion irritates the eye.')),
    g1('a5', 1, 1, 'Chảy ra khi khói bếp tạt vào mặt', 'Running when kitchen smoke hits your face', q('Khói làm mắt cay, tuyến lệ làm việc ngay.', 'Smoke stings and the tear gland acts at once.')),
    g1('a6', 0, 0, 'Giữ cho mắt trơn, mí trượt êm', 'Keeping the eye slippery so lids glide', q('Lúc nào cũng cần, dù không ai để ý.', 'Needed all the time, though nobody notices.'))
  ];
  var MEANS = [q('Đừng làm', 'Do not'), q('Kể người lớn, đi khám', 'Tell an adult, see a doctor'), q('Nên làm', 'Good idea')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'care', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CARES = [
    g2('b1', 2, 2, 'Học một lúc thì ngước lên nhìn ra xa', 'Looking up into the distance after studying a while', q('Mắt được nghỉ và chớp đều lại.', 'The eyes rest and blink steadily again.')),
    g2('b2', 0, 0, 'Dụi mạnh khi có cát trong mắt', 'Rubbing hard with sand in your eye', q('Hạt cát có thể làm xước giác mạc.', 'The grain can scratch the cornea.')),
    g2('b3', 0, 0, 'Nhỏ ké lọ thuốc mắt của bạn', 'Using a friend’s eye drops', q('Dễ lây bệnh, mà thuốc cũng có thể không hợp.', 'It can pass on germs and may be the wrong drug.')),
    g2('b4', 1, 1, 'Mắt đỏ, đau và nhìn mờ', 'A red, painful eye with blurred sight', q('Đau kèm nhìn mờ thì phải khám sớm.', 'Pain with blurred sight needs a prompt check.')),
    g2('b5', 1, 1, 'Sáng dậy mắt đầy ghèn vàng, mi dính lại', 'Waking with yellow gunk and lids stuck together', q('Có thể mắt đang nhiễm trùng.', 'The eye may be infected.')),
    g2('b6', 2, 2, 'Rửa mắt bằng nước sạch khi bụi bay vào', 'Rinsing with clean water when dust gets in', q('Nước cuốn bụi ra mà không cọ xước.', 'Water carries dust out without scratching.'))
  ];
  var GAMES = [
    { id: 'tear', task: 'b11nm-t1', name: q('Nước mắt loại nào', 'Which kind of tear'), rule: q('Nước mắt này do đâu?', 'What is behind these tears?'), cases: TEARS },
    { id: 'care', task: 'b11nm-t2', name: q('Chăm mắt', 'Eye care'), rule: q('Việc này thì sao?', 'What about this?'), cases: CARES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function eye(y) { return '<path d="M80,' + y + ' Q200,' + (y - 104) + ' 320,' + y + ' Q200,' + (y + 104) + ' 80,' + y + ' Z" fill="#ffffff" stroke="' + INK + '" stroke-width="8"/><circle cx="200" cy="' + y + '" r="38" fill="#a16207" stroke="' + INK + '" stroke-width="6"/><circle cx="200" cy="' + y + '" r="16" fill="' + INK + '"/>'; }
  function drop(x, y, k) { return '<path d="M' + x + ',' + (y - 22 * k) + ' Q' + (x + 20 * k) + ',' + (y + 4 * k) + ' ' + x + ',' + (y + 18 * k) + ' Q' + (x - 20 * k) + ',' + (y + 4 * k) + ' ' + x + ',' + (y - 22 * k) + ' Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'tear') {
      if (n === 0) return s + eye(137) + path('M108,106 Q200,40 292,106', BLUE, 8) + '</g>';
      if (n === 1) return s + eye(108) + drop(120, 206, 1.4) + drop(200, 220, 1.4) + drop(280, 206, 1.4) + '</g>';
      return s + '<path d="M200,214 Q92,140 112,88 Q148,44 200,96 Q252,44 288,88 Q308,140 200,214 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="8"/>' + drop(200, 142, 1.5) + '</g>';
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
    KL.ui.addStyle('b11-tears-w', '.b11nm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11nm .wk-seg{flex-wrap:wrap}.b11nm .wk-seg button{min-height:46px;min-width:48px}.b11nm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11nm'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TEARS: TEARS, CARES: CARES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-tears/tear-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
