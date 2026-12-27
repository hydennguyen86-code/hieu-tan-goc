/* Widget for b11-synapse: (1) what a substance does to a message at the synapse; (2) what changes after long use of an addictive drug.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** gap game: reach = the substance gets to the synapse and has something to grip, turn = what it does to the message there (1 stronger, -1 weaker). later game: ratio = after long use divided by before. */
  function gap(c) { return !c.reach ? 1 : c.turn > 0 ? 0 : 2; }
  function later(c) { return c.ratio > 1 ? 0 : c.ratio < 1 ? 2 : 1; }
  function found(c) { return c.game === 'gap' ? gap(c) : later(c); }
  var GAP = [q('Tin mạnh lên', 'The message gets stronger'), q('Không đổi', 'No change'), q('Tin yếu đi hoặc tắt', 'It gets weaker or stops')];
  function g1(id, reach, turn, answer, vi, e, why) { return { id: id, game: 'gap', reach: reach, turn: turn, opts: GAP, answer: answer, ask: q(vi, e), why: why }; }
  var GAPS = [
    g1('a1', true, 1, 0, 'Chất giống chất truyền tin, bám vào thụ thể và bật được nó', 'It resembles the messenger, grips the receptor and switches it on', q('Chìa giả mà mở được cửa.', 'A copied key that does open the door.')),
    g1('a2', true, -1, 2, 'Chất bám vào thụ thể, không bật, chỉ ngồi chiếm chỗ', 'It grips the receptor, switches nothing on, and just takes the seat', q('Chìa thật tới nơi thì ổ khoá đã bị bít.', 'The real key arrives to find the lock blocked.')),
    g1('a3', true, -1, 2, 'Độc tố làm đầu sợi không thả được chất truyền tin', 'A toxin that stops the nerve ending letting go of its messenger', q('Không ai cầm chìa tới thì cửa đóng mãi.', 'With no key on its way, the door stays shut.')),
    g1('a4', false, 1, 1, 'Chất có hình dạng khác hẳn, không khớp thụ thể nào ở đó', 'Its shape is all wrong and fits no receptor there', q('Chìa nhà khác thì không vặn được.', 'A key from another house will not turn.')),
    g1('a5', false, 1, 1, 'Chất không lọt được từ máu vào não. Xét synapse trong não', 'It cannot pass from blood into the brain. Look at a brain synapse', q('Mạch máu não có lớp rào chọn kĩ thứ được vào.', 'Vessels in the brain have a barrier that is choosy about what enters.')),
    g1('a6', true, 1, 0, 'Chất ngăn không cho dọn chất truyền tin đi', 'It stops the messenger being cleared away', q('Chìa cứ cắm hoài trong ổ.', 'The key just stays in the lock.'))
  ];
  var LATER = [q('Tăng', 'Goes up'), q('Không đổi', 'Stays the same'), q('Giảm', 'Goes down')];
  function g2(id, ratio, answer, vi, e, why) { return { id: id, game: 'later', ratio: ratio, opts: LATER, answer: answer, ask: q(vi, e), why: why }; }
  var LATERS = [
    g2('b1', 0.6, 2, 'Độ nhạy của não với tin báo vui', 'How sensitive the brain is to its “that was good” signal', q('Bị dội ầm ầm mãi thì não vặn nhỏ lại.', 'Flooded again and again, the brain turns itself down.')),
    g2('b2', 3, 0, 'Lượng chất cần để thấy như lần đầu', 'How much it takes to feel like the first time', q('Người ta gọi là dung nạp.', 'This is called tolerance.')),
    g2('b3', 4, 0, 'Sự bứt rứt, mất ngủ khi thiếu chất ấy', 'Restlessness and lost sleep when it is missing', q('Não đã quen có nó, thiếu là lệch.', 'The brain got used to it, and is thrown off without it.')),
    g2('b4', 1, 1, 'Nhóm máu của người ấy', 'That person’s blood type', q('Dấu trên hồng cầu do gene quyết định.', 'Marks on red cells are set by genes.')),
    g2('b5', 1, 1, 'Số xương trong người', 'How many bones they have', q('Nghiện làm hại nhiều thứ, nhưng không đổi chuyện này.', 'Addiction harms many things, but not this.')),
    g2('b6', 0.5, 2, 'Niềm vui khi ăn món ngon hay đá bóng', 'The joy of good food or a football match', q('Vui thường ngày quá nhỏ so với cú dội kia.', 'Everyday joy is tiny next to that flood.'))
  ];
  var GAMES = [
    { id: 'gap', task: 'b11sy-t1', name: q('Chất này làm gì tin nhắn', 'What it does to the message'), rule: q('Ở khe synapse, tin truyền qua sẽ ra sao?', 'At the synapse, what happens to the message?'), cases: GAPS },
    { id: 'later', task: 'b11sy-t2', name: q('Dùng chất gây nghiện lâu ngày', 'After long use of an addictive drug'), rule: q('So với trước khi dùng, thứ này đổi ra sao?', 'Compared with before, how has this changed?'), cases: LATERS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'later') return s + (n === 1 ? path('M100,110 H300 M100,166 H300', GREEN, 16) : n === 0 ? path('M200,220 V60 M150,110 L200,56 L250,110', RED, 16) : path('M200,56 V216 M150,166 L200,220 L250,166', RED, 16)) + '</g>';
    s += '<rect x="110" y="34" width="180" height="50" rx="20" fill="#fde68a" stroke="' + INK + '" stroke-width="6"/><rect x="110" y="190" width="180" height="50" rx="20" fill="' + (n === 2 ? '#cbd5e1' : '#86efac') + '" stroke="' + INK + '" stroke-width="6"/>';
    var i, k = n === 0 ? 5 : n === 1 ? 2 : 0;
    for (i = 0; i < k; i++) s += dot(200 + (i - (k - 1) / 2) * 38, i % 2 ? 150 : 122, '#f97316');
    return s + (n === 2 ? path('M170,108 L230,166 M230,108 L170,166', RED, 12) : '') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-synapse-w', '.b11sy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11sy .wk-seg{flex-wrap:wrap}.b11sy .wk-seg button{min-height:46px;min-width:48px}.b11sy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11sy'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, GAPS: GAPS, LATERS: LATERS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-synapse/gap', mount);
})(typeof window !== 'undefined' ? window : globalThis);
