/* Widget for c12-solder: (1) whether solder grips the metal; (2) soldering safely.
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
  function found(c) { return c.game === 'joint' ? c.k : c.w; }
  var ENDS = [q('Thiếc bám chắc', 'Solder grips well'), q('Không khác gì', 'No difference'), q('Thiếc vón, không bám', 'Solder balls up')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'joint', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var JOINTS = [
    g1('a1', 0, 0, 'Cạo sạch đầu dây đồng, có nhựa thông', 'Copper wire scraped clean, with rosin', q('Kim loại sạch thì thiếc loang ra.', 'On clean metal the solder spreads.')),
    g1('a2', 2, 2, 'Dây đồng cũ xỉn đen, không nhựa thông', 'Old blackened copper wire, no rosin', q('Lớp oxide ngăn không cho thiếc chạm đồng.', 'Oxide keeps solder from touching copper.')),
    g1('a3', 2, 2, 'Hàn dây vào miếng nhựa', 'Soldering a wire to a piece of plastic', q('Nhựa không phải kim loại, lại còn chảy ra.', 'Plastic is no metal, and it melts too.')),
    g1('a4', 1, 1, 'Dùng dây đồng bọc đỏ thay vì bọc xanh', 'Wire with red covering instead of blue', q('Phần được hàn là lõi đồng bên trong.', 'The part being joined is the copper core.')),
    g1('a5', 1, 1, 'Hàn vào buổi sáng thay vì buổi chiều', 'Soldering in the morning, not the afternoon', q('Thiếc không coi đồng hồ.', 'Solder does not read clocks.')),
    g1('a6', 0, 0, 'Làm nóng cả hai mặt cần nối rồi mới đưa thiếc vào', 'Heating both parts first, then adding solder', q('Mặt nào cũng đủ nóng thì thiếc chảy đều.', 'With both parts hot, it flows evenly.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'safe', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var SAFETY = [
    g2('b1', 2, 2, 'Cúi sát mặt để coi khói bay lên', 'Leaning in close to watch the smoke', q('Khói nhựa thông hại phổi, có thể gây hen.', 'Rosin smoke harms lungs and can cause asthma.')),
    g2('b2', 0, 0, 'Mở cửa sổ, bật quạt hút khói ra ngoài', 'Opening a window, with a fan drawing smoke out', q('Khói đi hướng khác, không vô mũi mình.', 'The smoke goes elsewhere, not up your nose.')),
    g2('b3', 0, 0, 'Rửa tay bằng xà bông trước khi ăn', 'Washing hands with soap before eating', q('Bụi chì dính tay sẽ theo đồ ăn vô miệng.', 'Lead dust on hands rides in with your food.')),
    g2('b4', 1, 1, 'Đặt tên cho mỏ hàn', 'Giving the iron a name', q('Có tên rồi nó vẫn nóng y vậy.', 'Named or not, it is just as hot.')),
    g2('b5', 1, 1, 'Mặc áo may mắn', 'Wearing a lucky shirt', q('Mối hàn không mê tín.', 'A joint is not superstitious.')),
    g2('b6', 2, 2, 'Chộp cái mỏ hàn đang rơi', 'Grabbing a falling iron', q('Bỏng nặng. Lùi ra, để nó rơi rồi rút điện.', 'A bad burn. Step back, let it drop, then unplug.'))
  ];
  var GAMES = [
    { id: 'joint', task: 'c12sm-t1', name: q('Bám hay vón', 'Grip or ball up'), rule: q('Thiếc hàn sẽ ra sao?', 'What will the solder do?'), cases: JOINTS },
    { id: 'safe', task: 'c12sm-t2', name: q('Hàn cho an toàn', 'Soldering safely'), rule: q('Việc này thì sao?', 'What about this?'), cases: SAFETY }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'joint') {
      s += '<rect x="80" y="186" width="240" height="34" rx="4" fill="#d97706" stroke="' + INK + '" stroke-width="7"/>';
      if (n === 0) return s + '<path d="M106,183 Q186,170 194,96 H206 Q214,170 294,183 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/></g>';
      if (n === 1) return s + path('M168,130 H232', '#64748b', 14) + '</g>';
      return s + '<circle cx="160" cy="154" r="28" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/><circle cx="236" cy="160" r="22" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/></g>';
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
    KL.ui.addStyle('c12-solder-w', '.c12sm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12sm .wk-seg{flex-wrap:wrap}.c12sm .wk-seg button{min-height:46px;min-width:48px}.c12sm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12sm'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, JOINTS: JOINTS, SAFETY: SAFETY, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-solder/joint-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
