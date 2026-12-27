/* Widget for b10-gut: (1) who breaks this food down: our enzymes, colon bacteria or nobody; (2) how the variety of gut bacteria changes.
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
  /** who game: enz = our own enzymes cut it; ferm = colon bacteria ferment it; otherwise it leaves whole. town game: d = change in the variety of gut bacteria. */
  function who(c) { return c.enz ? 0 : c.ferm ? 1 : 2; }
  function town(c) { return c.d > 0 ? 0 : c.d < 0 ? 2 : 1; }
  function found(c) { return c.game === 'who' ? who(c) : town(c); }
  var WHO = [q('Enzyme của con', 'Your enzymes'), q('Vi khuẩn ruột già', 'Colon bacteria'), q('Không ai, trôi ra', 'Nobody, it leaves')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'who', enz: k === 'enz', ferm: k === 'ferm', opts: WHO, answer: answer, ask: q(vi, e), why: why }; }
  var FOODS = [
    g1('a1', 'enz', 0, 'Tinh bột trong chén cơm trắng', 'Starch in a bowl of white rice', q('Enzyme cắt nó thành đường ngay ở ruột non.', 'Enzymes cut it into sugar in the small intestine.')),
    g1('a2', '', 2, 'Hạt nhựa nhỏ xíu lẫn trong đồ ăn', 'A tiny plastic bead in the food', q('Không enzyme nào, cũng không con nào cắt được nó.', 'No enzyme and no germ can cut it.')),
    g1('a3', '', 2, 'Lớp vỏ dai của hạt bắp', 'The tough skin of a corn kernel', q('Cellulose này quá cứng, chưa kịp phá đã ra ngoài.', 'This cellulose is too tough and leaves before it breaks.')),
    g1('a4', 'ferm', 1, 'Chất xơ mềm trong đậu và yến mạch', 'Soft fibre in beans and oats', q('Ta không có enzyme cho nó, còn chúng thì có.', 'We have no enzyme for it, but they do.')),
    g1('a5', 'ferm', 1, 'Đường sữa ở người thiếu enzyme lactase', 'Milk sugar in a person short of lactase', q('Không được cắt ở trên, nó trôi xuống cho chúng ăn.', 'Uncut higher up, it drifts down to feed them.')),
    g1('a6', 'enz', 0, 'Đạm trong miếng cá kho', 'Protein in a piece of braised fish', q('Đạm được cắt ở dạ dày và ruột non.', 'Protein is cut in the stomach and small intestine.'))
  ];
  var TOWN = [q('Nhiều loài hơn', 'More kinds'), q('Gần như cũ', 'About the same'), q('Ít loài đi', 'Fewer kinds')];
  function g2(id, d, answer, vi, e, why) { return { id: id, game: 'town', d: d, opts: TOWN, answer: answer, ask: q(vi, e), why: why }; }
  var TOWNS = [
    g2('b1', -1, 2, 'Uống kháng sinh mạnh nhiều ngày', 'Many days of a strong antibiotic', q('Thuốc không phân biệt được loài nào hiền.', 'The drug cannot tell which kinds are gentle.')),
    g2('b2', 1, 0, 'Ăn thêm nhiều thứ rau, đậu, hạt khác nhau', 'Eating many more sorts of vegetables, beans and seeds', q('Mỗi món nuôi được một nhóm riêng.', 'Each food feeds its own group.')),
    g2('b3', 1, 0, 'Em bé lớn dần từ lúc sinh tới ba tuổi', 'A baby growing from birth to age three', q('Bú, bò, gặm đồ chơi: mỗi thứ thêm vài loài mới.', 'Milk, crawling, chewing toys: each adds a few new kinds.')),
    g2('b4', 0, 1, 'Rửa tay bằng xà phòng trước bữa ăn', 'Washing hands with soap before a meal', q('Xà phòng chỉ dọn da tay, không xuống tới ruột.', 'Soap cleans the hands; it never reaches the gut.')),
    g2('b5', 0, 1, 'Ăn đúng một hũ sữa chua rồi thôi', 'Eating a single pot of yoghurt, then no more', q('Khách ghé qua vài hôm rồi đi.', 'Those are guests who stay a few days and leave.')),
    g2('b6', -1, 2, 'Nhiều tháng chỉ ăn bánh trắng và thịt', 'Months of just white bread and meat', q('Loài nào sống nhờ chất xơ thì đói.', 'The kinds that live on fibre go hungry.'))
  ];
  var GAMES = [
    { id: 'who', task: 'b10gm-t1', name: q('Ai xử lí món này', 'Who handles this food'), rule: q('Thứ này được ai cắt nhỏ?', 'Who cuts this up?'), cases: FOODS },
    { id: 'town', task: 'b10gm-t2', name: q('Khu phố trong ruột', 'The town in the gut'), rule: q('Khu phố vi khuẩn sẽ đổi ra sao?', 'How will the town of bacteria change?'), cases: TOWNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 4) + '"/>'; }
  function bug(x, y, c) { return '<rect x="' + (x - 14) + '" y="' + (y - 8) + '" width="28" height="16" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  var HUES = ['#4ade80', '#f87171', '#60a5fa', '#facc15', '#c084fc', '#fb923c', '#2dd4bf', '#f472b6'];
  var SPOTS = [[96, 92], [160, 150], [224, 92], [96, 204], [224, 204], [160, 88], [160, 210], [232, 150]];
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'who') {
      s += '<rect x="26" y="96" width="70" height="80" rx="26" fill="#fecaca" stroke="' + INK + '" stroke-width="5"/>';
      s += '<rect x="96" y="116" width="106" height="40" fill="#fed7aa" stroke="' + INK + '" stroke-width="5"/>';
      s += '<rect x="202" y="92" width="104" height="88" rx="14" fill="#fde68a" stroke="' + INK + '" stroke-width="5"/>';
      s += bug(230, 116, '#4ade80') + bug(276, 122, '#60a5fa') + bug(232, 158, '#c084fc');
      if (!done) return s + dot(60, 136, 15, '#a16207') + big(350, 160, '?', RED, 64);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) return s + dot(118, 136, 6, '#a16207', 3) + dot(138, 128, 6, '#a16207', 3) + dot(156, 144, 6, '#a16207', 3) + dot(178, 134, 6, '#a16207', 3) + path('M148,176 V214 M136,202 L148,216 L160,202', GREEN, 7) + '</g>';
      if (n === 1) return s + dot(232, 66, 9, '#fff') + dot(262, 48, 11, '#fff') + dot(290, 68, 8, '#fff') + path('M254,200 V232 M242,220 L254,234 L266,220', GREEN, 7) + '</g>';
      return s + path('M318,136 H336 M328,126 L338,136 L328,146', INK, 6) + dot(364, 136, 15, '#a16207') + '</g>';
    }
    s += '<rect x="56" y="54" width="212" height="184" rx="30" fill="#fde68a" stroke="' + INK + '" stroke-width="6"/>';
    var k = !done ? 5 : [8, 5, 2][n], b = '';
    for (i = 0; i < k; i++) b += bug(SPOTS[i][0], SPOTS[i][1], HUES[i]);
    if (!done) return s + b + big(334, 170, '?', RED, 80);
    return s + '<g class="found" data-n="' + n + '">' + b + (n === 0 ? path('M334,186 V110 M312,134 L334,108 L356,134', GREEN, 11) : n === 2 ? path('M334,108 V184 M312,160 L334,186 L356,160', RED, 11) : path('M310,136 H358 M310,162 H358', INK, 11)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-gut-w', '.b10gm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10gm .wk-seg{flex-wrap:wrap}.b10gm .wk-seg button{min-height:46px;min-width:48px}.b10gm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10gm'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FOODS: FOODS, TOWNS: TOWNS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-gut/town-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
