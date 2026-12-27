/* Widget for b11-pitcher: (1) where a plant gets nitrogen; (2) which kind of trap.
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
  /** source game: s = where the nitrogen comes from: 1 prey, 2 soil through roots, 3 friendly bacteria. trap game: k = kind of trap: 1 slippery pit, 2 glue, 3 snapping. */
  function found(c) { return c.game === 'source' ? [0, 0, 1, 2][c.s] : [0, 0, 1, 2][c.k]; }
  var SOURCE = [q('Từ con mồi', 'From prey'), q('Từ đất, qua rễ', 'From soil, through roots'), q('Nhờ vi khuẩn sống chung', 'From bacteria living with it')];
  function g1(id, s, answer, vi, e, why) { return { id: id, game: 'source', s: s, opts: SOURCE, answer: answer, ask: q(vi, e), why: why }; }
  var SOURCES = [
    g1('a1', 1, 0, 'Cây có những cái bình chứa đầy xác kiến', 'A plant with jugs full of dead ants', q('Đó là cây nắp ấm.', 'That is a pitcher plant.')),
    g1('a2', 3, 2, 'Cây đậu phộng, rễ có nhiều nốt tròn', 'A peanut plant with round lumps on its roots', q('Trong nốt có vi khuẩn lấy nitrogen từ không khí.', 'Bacteria in the lumps take nitrogen from the air.')),
    g1('a3', 3, 2, 'Bèo hoa dâu nổi trên ruộng', 'Mosquito fern floating on a paddy', q('Vi khuẩn lam sống trong lá bèo làm việc ấy.', 'Cyanobacteria inside its leaves do that job.')),
    g1('a4', 2, 1, 'Cây lúa trên ruộng vừa bón phân', 'Rice in a freshly fertilised field', q('Phân đạm tan trong nước, rễ hút lên.', 'The fertiliser dissolves and the roots drink it.')),
    g1('a5', 2, 1, 'Cây xoài sau vườn', 'The mango tree in the back garden', q('Lá rụng mục ra, đạm trở lại đất.', 'Fallen leaves rot and return it to the soil.')),
    g1('a6', 1, 0, 'Cây có lá khép lại quanh con ruồi', 'A plant whose leaf closes round a fly', q('Đó là cây bắt ruồi.', 'That is a Venus flytrap.'))
  ];
  var TRAP = [q('Hố trơn', 'A slippery pit'), q('Keo dính', 'Glue'), q('Sập lại', 'Snapping shut')];
  function g2(id, k, answer, vi, e, why) { return { id: id, game: 'trap', k: k, opts: TRAP, answer: answer, ask: q(vi, e), why: why }; }
  var TRAPS = [
    g2('b1', 3, 2, 'Lá có hai mảnh, mép đầy răng dài', 'A leaf in two halves, long teeth along the edges', q('Cây bắt ruồi. Hai mảnh khép chưa tới nửa giây.', 'A Venus flytrap. It shuts in under half a second.')),
    g2('b2', 1, 0, 'Lá thòng xuống thành cái bình, miệng ướt bóng', 'A leaf hanging as a jug with a wet, shiny rim', q('Cây nắp ấm.', 'A tropical pitcher plant.')),
    g2('b3', 1, 0, 'Lá đứng cuốn thành cái loa kèn cao, đáy có nước', 'A leaf rolled into a tall trumpet with water at the bottom', q('Cây loa kèn bắt ruồi ở Bắc Mỹ.', 'A trumpet pitcher from North America.')),
    g2('b4', 2, 1, 'Lá đầy lông đỏ, đầu lông có giọt long lanh', 'A leaf of red hairs, each tipped with a glistening drop', q('Cây gọng vó. Giọt ấy dính như keo dán chuột.', 'A sundew. Those drops hold like flypaper.')),
    g2('b5', 2, 1, 'Lá xanh phẳng, sờ vào nhờn tay', 'A flat green leaf that feels greasy', q('Muỗi mắt đậu lên là không gỡ chân ra được.', 'Gnats that land cannot pull their feet off.')),
    g2('b6', 3, 2, 'Cây sống dưới nước, lá nhỏ như vỏ sò mở', 'A water plant with leaves like tiny open clams', q('Rận nước chạm vào là hai mảnh khép ngay.', 'A water flea touches it and the halves shut.'))
  ];
  var GAMES = [
    { id: 'source', task: 'b11nt-t1', name: q('Lấy đạm từ đâu', 'Where the nitrogen comes from'), rule: q('Cây này lấy phần lớn nitrogen từ đâu?', 'Where does this plant get much of its nitrogen?'), cases: SOURCES },
    { id: 'trap', task: 'b11nt-t2', name: q('Bẫy kiểu gì', 'What kind of trap'), rule: q('Cây này bắt mồi bằng cách nào?', 'How does this plant catch prey?'), cases: TRAPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function fly(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="13" fill="' + INK + '"/><ellipse cx="' + (x - 13) + '" cy="' + (y - 16) + '" rx="13" ry="7" fill="#cbd5e1"/><ellipse cx="' + (x + 13) + '" cy="' + (y - 16) + '" rx="13" ry="7" fill="#cbd5e1"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0fdf4"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'source') {
      if (n === 0) return s + fly(130, 146) + path('M176,140 H260 M236,118 L262,140 L236,162', GREEN, 11) + '<path d="M280,170 Q276,96 336,84 Q344,150 280,170 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="5"/></g>';
      if (n === 1) return s + '<rect x="50" y="130" width="300" height="100" rx="8" fill="#b45309"/>' + path('M200,60 V130', GREEN, 11) + path('M200,130 V200 M200,150 L150,194 M200,150 L250,194', '#fef3c7', 8) + '</g>';
      return s + path('M200,40 V230 M200,110 L130,170 M200,130 L270,190', '#b45309', 9) + '<circle cx="130" cy="174" r="20" fill="#fbcfe8" stroke="' + INK + '" stroke-width="5"/><circle cx="270" cy="194" r="20" fill="#fbcfe8" stroke="' + INK + '" stroke-width="5"/><circle cx="200" cy="100" r="16" fill="#fbcfe8" stroke="' + INK + '" stroke-width="5"/></g>';
    }
    if (n === 0) return s + '<path d="M140,96 Q130,226 200,232 Q270,226 260,96 Z" fill="#86efac" stroke="' + INK + '" stroke-width="6"/><ellipse cx="200" cy="96" rx="62" ry="15" fill="#fda4af" stroke="' + INK + '" stroke-width="6"/>' + path('M200,40 V130 M182,112 L200,132 L218,112', RED, 8) + '</g>';
    if (n === 1) return s + path('M110,220 V120 M170,220 V90 M230,220 V90 M290,220 V120', RED, 7) + '<circle cx="110" cy="108" r="16" fill="#fef08a" stroke="' + INK + '" stroke-width="4"/><circle cx="170" cy="78" r="16" fill="#fef08a" stroke="' + INK + '" stroke-width="4"/><circle cx="230" cy="78" r="16" fill="#fef08a" stroke="' + INK + '" stroke-width="4"/><circle cx="290" cy="108" r="16" fill="#fef08a" stroke="' + INK + '" stroke-width="4"/></g>';
    return s + '<path d="M200,220 Q90,200 96,76 Q176,96 200,220 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="6"/><path d="M200,220 Q310,200 304,76 Q224,96 200,220 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="6"/>' + path('M150,46 H190 M176,32 L192,46 L176,60 M250,46 H210 M224,32 L208,46 L224,60', RED, 7) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-pitcher-w', '.b11nt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11nt .wk-seg{flex-wrap:wrap}.b11nt .wk-seg button{min-height:46px;min-width:48px}.b11nt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11nt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SOURCES: SOURCES, TRAPS: TRAPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-pitcher/trap-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
