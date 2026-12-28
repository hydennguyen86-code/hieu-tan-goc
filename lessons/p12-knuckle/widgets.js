/* Widget for p12-knuckle: (1) how pressure changes; (2) what a joint sound means.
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
  /** pressure game: k = 0 falls, 1 rises, 2 stays. joint game: w = 0 nothing to worry about, 1 cannot crack again yet, 2 see a doctor. */
  function found(c) { return c.game === 'press' ? c.k : c.w; }
  var WAYS = [q('Giảm', 'Falls'), q('Tăng', 'Rises'), q('Không đổi', 'Stays the same')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'press', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Bịt đầu ống tiêm rồi kéo pít tông ra', 'Block a syringe tip and pull the plunger out', q('Cùng chỗ khí mà rộng hơn.', 'The same gas in more room.')),
    g1('a2', 2, 2, 'Chai nước đậy kín nằm yên trên bàn', 'A sealed water bottle lying on a table', q('Không ai kéo, không ai bóp.', 'Nobody pulls or squeezes it.')),
    g1('a3', 2, 2, 'Lon nước ngọt chưa mở, để yên trong tủ', 'An unopened can resting in a cupboard', q('Cùng thể tích, cùng nhiệt độ.', 'Same volume, same temperature.')),
    g1('a4', 1, 1, 'Dùng hai tay ép quả bóng bay nhỏ lại', 'Squeeze a balloon smaller with both hands', q('Khí bị dồn vào chỗ chật.', 'Gas is packed into less room.')),
    g1('a5', 1, 1, 'Nước ép lên tai khi lặn sâu dần', 'Water on your ears as you dive deeper', q('Càng sâu, cột nước phía trên càng cao.', 'The deeper, the taller the water above.')),
    g1('a6', 0, 0, 'Khí trong chai nước ngọt lúc vặn nắp', 'Gas in a soda bottle as you twist the cap', q('Khí thoát ra ngoài, nghe tiếng xì.', 'Gas escapes with a hiss.'))
  ];
  var MEANS = [q('Bình thường', 'Nothing to worry about'), q('Chưa kêu lại được', 'Cannot crack again yet'), q('Cần đi khám', 'See a doctor')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'joint', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var JOINTS = [
    g2('b1', 2, 2, 'Ngón tay sưng, đau, không gập được sau cú ngã', 'A finger swollen, sore and stuck after a fall', q('Có thể gãy hay trật khớp.', 'It may be broken or dislocated.')),
    g2('b2', 0, 0, 'Kéo ngón tay kêu một tiếng, không đau', 'A pulled finger cracks once, no pain', q('Không đau, không sưng thì thôi.', 'No pain and no swelling is fine.')),
    g2('b3', 0, 0, 'Ngồi xổm đứng dậy, gối lách cách, không đau', 'Knees click when you rise from a squat, no pain', q('Thường là gân trượt qua xương.', 'Mostly a tendon slipping over bone.')),
    g2('b4', 1, 1, 'Ngón vừa kêu xong, kéo lại liền', 'A finger that just cracked, pulled again at once', q('Phải đợi chừng hai mươi phút.', 'It needs about twenty minutes.')),
    g2('b5', 1, 1, 'Ngón vừa kêu lúc đầu bài hát, giờ mới hết bài', 'It cracked as a song began, and the song just ended', q('Một bài hát chưa đủ lâu.', 'One song is not long enough.')),
    g2('b6', 2, 2, 'Khớp nóng đỏ và người đang sốt', 'A hot, red joint together with a fever', q('Khớp có thể nhiễm trùng, đi ngay.', 'The joint may be infected; go at once.'))
  ];
  var GAMES = [
    { id: 'press', task: 'p12kn-t1', name: q('Áp suất đổi thế nào', 'How does pressure change'), rule: q('Áp suất ở đây tăng, giảm hay không đổi?', 'Does the pressure rise, fall or stay?'), cases: THINGS },
    { id: 'joint', task: 'p12kn-t2', name: q('Khớp này sao rồi', 'How is this joint'), rule: q('Chuyện này nghĩa là gì?', 'What does this mean?'), cases: JOINTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0f9ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'press') {
      s += '<circle cx="200" cy="137" r="92" fill="#ffffff" stroke="' + INK + '" stroke-width="9"/>';
      return s + path(['M200,137 L138,176', 'M200,137 L262,98', 'M200,137 V66'][n], [BLUE, RED, GREEN][n], 14) + '<circle cx="200" cy="137" r="13" fill="' + INK + '"/></g>';
    }
    s += '<rect x="60" y="100" width="112" height="70" rx="30" fill="#fcd9b6" stroke="' + INK + '" stroke-width="8"/><rect x="228" y="100" width="112" height="70" rx="30" fill="#fcd9b6" stroke="' + INK + '" stroke-width="8"/>';
    if (n === 0) return s + path('M160,216 L192,244 L250,190', GREEN, 15) + '</g>';
    if (n === 1) return s + '<circle cx="200" cy="135" r="20" fill="#bae6fd" stroke="' + INK + '" stroke-width="6"/><circle cx="200" cy="224" r="28" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/>' + path('M200,208 V226 H212', INK, 6) + '</g>';
    return s + path('M200,30 V82 M174,56 H226', RED, 18) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-knuckle-w', '.p12kn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12kn .wk-seg{flex-wrap:wrap}.p12kn .wk-seg button{min-height:46px;min-width:48px}.p12kn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12kn'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, JOINTS: JOINTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-knuckle/joint-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
