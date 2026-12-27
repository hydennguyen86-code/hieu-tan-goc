/* Widget for b11-animal-repro: (1) asexual, external or internal fertilisation; (2) eggs, eggs hatching inside, or placenta.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|ATP|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** one: a single parent, no sex cells joining. inside: sperm meets egg within the female. birth: young are born; placenta: fed by the mother. */
  function found(c) {
    if (c.game === 'meet') return c.one ? 0 : c.inside ? 2 : 1;
    return c.birth ? (c.placenta ? 2 : 1) : 0;
  }
  var MEET = [q('Vô tính', 'Asexual'), q('Thụ tinh ngoài', 'External'), q('Thụ tinh trong', 'Internal')];
  function meet(id, one, inside, answer, ask, why) { return { id: id, game: 'meet', one: one, inside: inside, opts: MEET, answer: answer, ask: ask, why: why }; }
  var MEETS = [
    meet('a1', 1, 0, 0, q('Thuỷ tức mọc một cái chồi trên thân, chồi rụng ra thành con mới. Kiểu nào?', 'A hydra grows a bud on its side; the bud drops off as a new animal. Which kind?'), q('Chỉ một mẹ, không có giao tử.', 'Just one parent, no sex cells.')),
    meet('a2', 0, 1, 2, q('Gà trống đạp mái, mấy hôm sau gà đẻ trứng có vỏ, ấp thì nở. Kiểu nào?', 'A rooster mates with a hen; days later she lays shelled eggs that can hatch. Which kind?'), q('Phải gặp nhau trước khi có vỏ.', 'They must meet before the shell forms.')),
    meet('a3', 0, 1, 2, q('Rùa biển bắt cặp ngoài khơi, rồi con cái lên bãi cát đẻ. Kiểu nào?', 'Sea turtles pair at sea, then the female lays on a beach. Which kind?'), q('Trứng đã thụ tinh từ trong bụng rùa mẹ.', 'The eggs were fertilised inside her.')),
    meet('a4', 0, 0, 1, q('Cá chép cái đẻ trứng dính lên rong, cá đực bơi theo tưới tinh trùng. Kiểu nào?', 'A female carp sticks eggs on weed; the male follows and releases sperm. Which kind?'), q('Nước chở tinh trùng tới trứng.', 'Water carries the sperm to the eggs.')),
    meet('a5', 0, 0, 1, q('Đêm mưa, ếch cái đẻ trứng ra ruộng, ếch đực thả tinh trùng ngay lúc đó. Kiểu nào?', 'On a rainy night a female frog lays in a paddy as the male releases sperm. Which kind?'), q('Ruộng khô thì ếch không đẻ được.', 'In a dry field frogs cannot breed.')),
    meet('a6', 1, 0, 0, q('Giun dẹp bị cắt đôi, mỗi nửa mọc lại phần thiếu. Kiểu nào?', 'A flatworm is cut in two and each half regrows what is missing. Which kind?'), q('Một con thành hai, gene y như nhau.', 'One becomes two with the same genes.'))
  ];
  var BORN = [q('Đẻ trứng', 'Lays eggs'), q('Đẻ trứng thai', 'Eggs hatch inside'), q('Đẻ con, có nhau thai', 'Placenta and birth')];
  function born(id, birth, placenta, answer, ask, why) { return { id: id, game: 'born', birth: birth, placenta: placenta, opts: BORN, answer: answer, ask: ask, why: why }; }
  var BORNS = [
    born('b1', 1, 1, 2, q('Mèo mẹ mang thai hai tháng, mèo con nhận đồ ăn từ máu mẹ. Kiểu nào?', 'A cat is pregnant for two months; her kittens are fed from her blood. Which kind?'), q('Đường ống nối mẹ và con là dây rốn.', 'The line joining mother and young is the cord.')),
    born('b2', 0, 0, 0, q('Vịt ấp trứng gần một tháng, vịt con ăn lòng đỏ để lớn. Kiểu nào?', 'A duck sits on eggs for nearly a month; ducklings grow on yolk. Which kind?'), q('Toàn bộ phần ăn gói sẵn trong vỏ.', 'All the food is packed in the shell.')),
    born('b3', 0, 0, 0, q('Thú mỏ vịt có lông, có sữa, nhưng con non chui ra từ vỏ trong hang. Kiểu nào?', 'A platypus has fur and milk, yet its young come out of shells in a burrow. Which kind?'), q('Một trong rất ít loài thú làm vậy.', 'It is one of very few mammals that do so.')),
    born('b4', 1, 0, 1, q('Cá bảy màu đẻ ra con biết bơi. Con ăn noãn hoàng của trứng nằm trong bụng mẹ. Kiểu nào?', 'Guppies release swimming young, which had lived on egg yolk inside the mother. Which kind?'), q('Bụng mẹ chỉ là chỗ núp, không phải bếp ăn.', 'The mother is a shelter, not a kitchen.')),
    born('b5', 1, 0, 1, q('Rắn lục giữ trứng trong bụng tới khi nở; con non sống bằng noãn hoàng. Kiểu nào?', 'A pit viper keeps its eggs inside until they hatch; the young live on yolk. Which kind?'), q('Trứng khỏi bị trộm mà mẹ đỡ tốn sức nuôi.', 'Eggs are safe from thieves at little cost.')),
    born('b6', 1, 1, 2, q('Cá voi mang thai gần một năm, con sinh ra bú sữa, có rốn. Kiểu nào?', 'A whale is pregnant for nearly a year; the calf has a navel and drinks milk. Which kind?'), q('Có rốn nghĩa là từng có dây rốn.', 'A navel means there was once a cord.'))
  ];
  var GAMES = [
    { id: 'meet', task: 'b11ar-t1', name: q('Gặp nhau ở đâu', 'Where they meet'), rule: q('Hỏi: có trứng gặp tinh trùng không? Nếu có, gặp ngoài nước hay trong cơ thể con cái?', 'Ask: do egg and sperm meet? If so, in open water or inside the female?'), cases: MEETS },
    { id: 'born', task: 'b11ar-t2', name: q('Ra đời kiểu nào', 'How they are born'), rule: q('Hỏi: con non chui ra từ vỏ hay từ bụng mẹ? Trong bụng, nó ăn noãn hoàng hay ăn từ máu mẹ?', 'Ask: do young leave a shell or the mother? Inside her, do they eat yolk or feed from her blood?'), cases: BORNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function oval(x, y, a, b, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function sperm(x, y) { return path('M' + (x - 44) + ',' + y + ' Q' + (x - 32) + ',' + (y - 14) + ' ' + (x - 20) + ',' + y + ' Q' + (x - 12) + ',' + (y + 10) + ' ' + x + ',' + y, BLUE, 5) + dot(x, y, 9, '#93c5fd'); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'meet') {
      if (n === 0) return s + oval(100, 137, 46, 46, '#86efac') + path('M168,137 H218 M206,125 L218,137 L206,149', INK, 6) + oval(270, 137, 40, 40, '#86efac') + oval(346, 137, 30, 30, '#86efac') + '</g>';
      if (n === 1) return s + '<rect x="24" y="50" width="352" height="180" rx="14" fill="#bae6fd"/>' + [[250, 100], [300, 140], [250, 180]].map(function (p) { return dot(p[0], p[1], 18, '#fde047'); }).join('') + sperm(120, 100) + sperm(170, 146) + sperm(110, 190) + '</g>';
      return s + oval(200, 137, 150, 96, '#fecaca') + dot(250, 137, 24, '#fde047') + sperm(170, 120) + sperm(160, 164) + '</g>';
    }
    if (n === 0) return s + oval(200, 137, 66, 84, '#fff7ed') + dot(200, 150, 32, '#fbbf24') + '</g>';
    s += oval(200, 137, 150, 96, '#fecaca');
    return s + (n === 1 ? [130, 200, 270].map(function (x) { return oval(x, 137, 26, 36, '#fff7ed') + dot(x, 144, 13, '#fbbf24'); }).join('') : oval(100, 137, 20, 50, '#b91c1c') + path('M120,137 Q150,110 176,137', '#dc2626', 9) + dot(214, 116, 24, '#fcd9b6') + oval(222, 162, 40, 26, '#fcd9b6')) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-animal-repro-w', '.b11ar .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11ar .wk-seg{flex-wrap:wrap}.b11ar .wk-seg button{min-height:46px;min-width:48px}.b11ar .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11ar'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MEETS: MEETS, BORNS: BORNS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-animal-repro/birth-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
