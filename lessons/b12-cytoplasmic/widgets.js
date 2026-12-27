/* Widget for b12-cytoplasmic: (1) leaf colour follows the branch that carried the flower; (2) nuclear, X-linked or organelle gene.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** leaf game: seeds take their chloroplasts from the egg, so just the branch that carried the flower matters. where game: like Mum whatever the sex = organelle; uneven between sexes = X; otherwise ordinary nuclear gene. */
  function leafy(c) { return { green: 0, white: 1, mixed: 2 }[c.egg]; }
  function where(c) { return c.maternal ? 2 : c.sexed ? 1 : 0; }
  function found(c) { return c.game === 'leaf' ? leafy(c) : where(c); }
  var LT = [q('Toàn cây xanh', 'All green'), q('Toàn cây trắng', 'All white'), q('Xanh, trắng, loang đều có', 'Green, white and patchy')];
  var NV = { green: 'xanh', white: 'trắng', mixed: 'loang' }, NE = { green: 'green', white: 'white', mixed: 'patchy' };
  function m(id, egg, pollen, answer, why) { return { id: id, game: 'leaf', egg: egg, pollen: pollen, opts: LT, answer: answer, ask: q('Hoa trên nhánh ' + NV[egg] + ' nhận phấn từ nhánh ' + NV[pollen] + '. Hạt mọc ra cây gì?', 'A flower on a ' + NE[egg] + ' branch gets pollen from a ' + NE[pollen] + ' branch. What grows from the seeds?'), why: why }; }
  var LEAVES = [
    m('a1', 'green', 'white', 0, q('Noãn mang lục lạp tốt, phấn không góp gì.', 'The egg had good chloroplasts; pollen added none.')),
    m('a2', 'mixed', 'green', 2, q('Noãn của nhánh loang mỗi cái một kiểu.', 'Eggs on a patchy branch are of all sorts.')),
    m('a3', 'mixed', 'white', 2, q('Đổi phấn khác vẫn ra như vậy.', 'Other pollen gives the same result.')),
    m('a4', 'white', 'green', 1, q('Phấn cây xanh không cứu được.', 'Green pollen cannot rescue them.')),
    m('a5', 'white', 'mixed', 1, q('Cây con trắng chết sớm vì không quang hợp.', 'White seedlings soon die: no photosynthesis.')),
    m('a6', 'green', 'mixed', 0, q('Chỉ cần nhìn nhánh mang hoa.', 'Just look at the branch with the flower.'))
  ];
  var WT = [q('Nhiễm sắc thể thường', 'Ordinary chromosome'), q('Nhiễm sắc thể X', 'X chromosome'), q('Ti thể hoặc lục lạp', 'Mitochondria or chloroplasts')];
  function r(id, maternal, sexed, v, e, answer, why) { return { id: id, game: 'where', maternal: maternal, sexed: sexed, opts: WT, answer: answer, ask: q(v + '. Gene nằm ở đâu?', e + '. Where is the gene?'), why: why }; }
  var PLACES = [
    r('b1', true, false, 'Mọi con, trai lẫn gái, đều giống mẹ', 'All the young, male and female, are like the mother', 2, q('Bố không góp gì cho tính trạng này.', 'The father adds nothing here.')),
    r('b2', false, false, 'Đổi vai bố mẹ, đời con vẫn như nhau', 'Swap the parents and the young are the same', 0, q('Bố và mẹ góp ngang nhau.', 'Both parents give an equal share.')),
    r('b3', false, false, 'Đời cháu có ba phần trội, một phần lặn, hai giới như nhau', 'Grandchildren are three dominant to one recessive, equal in both sexes', 0, q('Đúng tỉ lệ của Mendel.', 'It is Mendel’s ratio.')),
    r('b4', false, true, 'Con đực giống mẹ, con cái giống bố', 'Males are like the mother, females like the father', 1, q('Con đực nhận X duy nhất từ mẹ.', 'Males get their one X from the mother.')),
    r('b5', false, true, 'Con đực bị nhiều hơn con cái hẳn', 'Far more males than females have it', 1, q('Con đực không có bản dự phòng.', 'Males have no spare copy.')),
    r('b6', true, false, 'Đổi vai bố mẹ thì đời con đổi theo, luôn theo mẹ', 'Swap the parents and the young change too, always following the mother', 2, q('Dấu hiệu của gene ngoài nhân.', 'The sign of a gene outside the nucleus.'))
  ];
  var GAMES = [
    { id: 'leaf', task: 'b12cy-t1', name: q('Cây lá loang', 'Patchy leaves'), rule: q('Lục lạp hỏng thì lá trắng. Hạt nhận lục lạp từ noãn, không từ phấn.', 'Faulty chloroplasts make white leaves. Seeds get chloroplasts from the egg, not from pollen.'), cases: LEAVES },
    { id: 'where', task: 'b12cy-t2', name: q('Gene ở đâu', 'Where is it'), rule: q('Nhìn đời con: theo mẹ hết, lệch giữa hai giới, hay đều nhau?', 'Look at the young: all like the mother, uneven between sexes, or equal?'), cases: PLACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function lf(x, y, k, c) { var o = '<path d="M' + (x - 34 * k) + ',' + y + ' Q' + x + ',' + (y - 34 * k) + ' ' + (x + 34 * k) + ',' + y + ' Q' + x + ',' + (y + 34 * k) + ' ' + (x - 34 * k) + ',' + y + ' Z" fill="' + (c === 'green' ? '#22c55e' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; return c === 'mixed' ? o + '<circle cx="' + (x - 11 * k) + '" cy="' + (y - 2 * k) + '" r="' + 8 * k + '" fill="#22c55e"/><circle cx="' + (x + 10 * k) + '" cy="' + (y + 3 * k) + '" r="' + 7 * k + '" fill="#22c55e"/>' : o; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), K = ['green', 'white', 'mixed'];
    if (c.game === 'leaf') {
      s += lf(110, 74, 1.4, c.egg) + dot(182, 74, 14, '#f9a8d4') + dot(236, 74, 7, '#facc15') + lf(306, 74, 1.4, c.pollen);
      if (!done) return s + big(200, 214, '?', RED, 64);
      s += '<g class="found" data-n="' + n + '">';
      s += n === 2 ? lf(90, 198, 1.2, K[0]) + lf(200, 198, 1.2, K[1]) + lf(310, 198, 1.2, K[2]) : lf(90, 198, 1.2, K[n]) + lf(200, 198, 1.2, K[n]) + lf(310, 198, 1.2, K[n]);
      return s + '</g>';
    }
    s += '<circle cx="200" cy="138" r="112" fill="#fef9c3" stroke="' + INK + '" stroke-width="4"/><circle cx="178" cy="128" r="54" fill="#e0e7ff" stroke="' + INK + '" stroke-width="4"/>';
    if (!done) return s + big(178, 146, '?', RED, 50);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M164,100 V156 M192,100 V156', '#16a34a', 14);
    if (n === 1) s += path('M158,100 Q182,128 158,156 M198,100 Q174,128 198,156', '#ea580c', 14);
    if (n === 2) s += '<rect x="244" y="96" width="50" height="26" rx="13" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/><rect x="238" y="146" width="50" height="26" rx="13" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-cytoplasmic-w', '.b12cy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12cy .wk-seg{flex-wrap:wrap}.b12cy .wk-seg button{min-height:46px;min-width:48px}.b12cy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12cy'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LEAVES: LEAVES, PLACES: PLACES, leafy: leafy, where: where, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-cytoplasmic/leaf-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
