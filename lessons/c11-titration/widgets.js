/* Widget for c11-titration: (1) which way a slip pushes the result; (2) what is left after acid and NaOH are mixed.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mL|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** slip game: k = the vinegar strength worked out, divided by the true one. mix game: a, ca = mL and mol/L of acid; b, cb = mL and mol/L of NaOH, one to one. */
  function slip(c) { return c.k > 1 ? 0 : c.k < 1 ? 2 : 1; }
  function left(c) { var x = Math.round(c.a * c.ca * 10), y = Math.round(c.b * c.cb * 10); return x > y ? 0 : x < y ? 2 : 1; }
  function found(c) { return c.game === 'slip' ? slip(c) : left(c); }
  var SLIP = [q('Tính ra cao hơn thật', 'The result is too high'), q('Không ảnh hưởng', 'No effect'), q('Tính ra thấp hơn thật', 'The result is too low')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'slip', k: k, opts: SLIP, answer: answer, ask: q(vi, e), why: why }; }
  var SLIPS = [
    g1('a1', 1.1, 0, 'Lỡ tay nhỏ NaOH tới khi bình hồng đậm', 'Added NaOH until the flask turned deep pink', q('Tốn thừa NaOH nên tưởng giấm nhiều acid.', 'Extra NaOH makes the vinegar look stronger.')),
    g1('a2', 0.9, 2, 'Ống hút giấm còn đọng nước cất bên trong', 'The pipette for the vinegar still had water inside', q('Hút lên một phần là nước nên thiếu giấm.', 'Part of what it drew up was water, so there was less vinegar.')),
    g1('a3', 0.9, 2, 'Lắc mạnh quá, giấm văng khỏi bình trước khi nhỏ', 'Swirled too hard and vinegar splashed out before starting', q('Mất bớt acid thì tốn ít NaOH hơn.', 'With acid lost, less NaOH is used.')),
    g1('a4', 1, 1, 'Bình chứa giấm vừa rửa nước cất, thành bình còn ướt', 'The flask for the vinegar was just rinsed and still wet', q('Nước không thêm cũng không bớt phân tử acid nào.', 'Water adds no acid and takes none away.')),
    g1('a5', 1, 1, 'Thêm chút nước cất vào bình cho dễ nhìn màu', 'Added a little water to the flask to see the colour better', q('Loãng hơn, nhưng số phân tử acid vẫn y nguyên.', 'Thinner, yet with the very same number of acid molecules.')),
    g1('a6', 1.1, 0, 'Burette còn đọng nước cất, rót NaOH vào luôn', 'The burette still had water in it when the NaOH went in', q('NaOH bị loãng nên phải nhỏ nhiều hơn.', 'The NaOH was thinned, so more of it was needed.'))
  ];
  var MIX = [q('Còn dư acid', 'Acid is left over'), q('Vừa đủ', 'Exactly enough'), q('Dư NaOH', 'NaOH is left over')];
  function g2(id, a, ca, b, cb, answer, vi, e, why) { return { id: id, game: 'mix', a: a, ca: ca, b: b, cb: cb, opts: MIX, answer: answer, ask: q(vi, e), why: why }; }
  var MIXES = [
    g2('b1', 10, 0.1, 15, 0.1, 2, '10 mL HCl 0,1 M và 15 mL NaOH 0,1 M', '10 mL of 0.1 M HCl and 15 mL of 0.1 M NaOH', q('Cùng nồng độ thì cứ so thể tích.', 'At equal strength, just compare volumes.')),
    g2('b2', 20, 0.1, 10, 0.1, 0, '20 mL HCl 0,1 M và 10 mL NaOH 0,1 M', '20 mL of 0.1 M HCl and 10 mL of 0.1 M NaOH', q('Mới hết một nửa số acid.', 'Just half the acid is gone.')),
    g2('b3', 10, 0.2, 10, 0.1, 0, '10 mL HCl 0,2 M và 10 mL NaOH 0,1 M', '10 mL of 0.2 M HCl and 10 mL of 0.1 M NaOH', q('Thể tích bằng nhau nhưng acid đặc gấp đôi.', 'Equal volumes, but the acid is twice as strong.')),
    g2('b4', 10, 0.2, 20, 0.1, 1, '10 mL HCl 0,2 M và 20 mL NaOH 0,1 M', '10 mL of 0.2 M HCl and 20 mL of 0.1 M NaOH', q('Loãng một nửa thì cần gấp đôi thể tích.', 'Half as strong needs twice the volume.')),
    g2('b5', 25, 0.1, 25, 0.1, 1, '25 mL acetic acid 0,1 M và 25 mL NaOH 0,1 M', '25 mL of 0.1 M acetic acid and 25 mL of 0.1 M NaOH', q('Acid yếu cũng nhường hết H⁺ khi gặp đủ NaOH.', 'A weak acid gives up all its H⁺ too when it meets enough NaOH.')),
    g2('b6', 10, 0.1, 10, 0.3, 2, '10 mL HCl 0,1 M và 10 mL NaOH 0,3 M', '10 mL of 0.1 M HCl and 10 mL of 0.3 M NaOH', q('NaOH nhiều gấp ba.', 'There is three times as much NaOH.'))
  ];
  var GAMES = [
    { id: 'slip', task: 'c11tt-t1', name: q('Lỗi này làm lệch về đâu', 'Which way does this slip push'), rule: q('Đang đo độ chua của giấm bằng NaOH. Chuyện này làm kết quả ra sao?', 'We are measuring vinegar with NaOH. What does this do to the result?'), cases: SLIPS },
    { id: 'mix', task: 'c11tt-t2', name: q('Trong bình còn dư gì', 'What is left in the flask'), rule: q('Trộn lại rồi thì còn dư chất nào?', 'After mixing, what is left over?'), cases: MIXES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function flask(x, y, c) { return '<path d="M' + (x - 18) + ',' + (y - 84) + ' H' + (x + 18) + ' V' + (y - 30) + ' L' + (x + 66) + ',' + (y + 60) + ' Q' + (x + 68) + ',' + (y + 74) + ' ' + (x + 52) + ',' + (y + 74) + ' H' + (x - 52) + ' Q' + (x - 68) + ',' + (y + 74) + ' ' + (x - 66) + ',' + (y + 60) + ' L' + (x - 18) + ',' + (y - 30) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="6"/><path d="M' + (x - 38) + ',' + (y + 18) + ' H' + (x + 38) + ' L' + (x + 58) + ',' + (y + 58) + ' Q' + (x + 58) + ',' + (y + 66) + ' ' + (x + 50) + ',' + (y + 66) + ' H' + (x - 50) + ' Q' + (x - 58) + ',' + (y + 66) + ' ' + (x - 58) + ',' + (y + 58) + ' Z" fill="' + c + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'mix') return s + flask(200, 140, n === 0 ? '#e0f2fe' : n === 1 ? '#fce7f3' : '#ec4899') + '</g>';
    if (n === 1) return s + path('M100,110 H300 M100,166 H300', GREEN, 16) + '</g>';
    return s + (n === 0 ? path('M200,220 V60 M150,110 L200,56 L250,110', RED, 16) : path('M200,56 V216 M150,166 L200,220 L250,166', RED, 16)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-titration-w', '.c11tt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11tt .wk-seg{flex-wrap:wrap}.c11tt .wk-seg button{min-height:46px;min-width:48px}.c11tt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11tt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SLIPS: SLIPS, MIXES: MIXES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-titration/flask', mount);
})(typeof window !== 'undefined' ? window : globalThis);
