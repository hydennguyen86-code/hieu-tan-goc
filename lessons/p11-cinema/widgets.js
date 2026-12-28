/* Widget for p11-cinema: (1) how depth is judged; (2) which picture reaches the eye.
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
  /** depth game: k = 0 two eyes do far better, 1 one eye is enough, 2 the brain is fooled. lens game: w = 0 left picture, 1 right picture, 2 both mixed. */
  function found(c) { return c.game === 'depth' ? c.k : c.w; }
  var WAYS = [q('Hai mắt giỏi hơn hẳn', 'Two eyes do far better'), q('Một mắt cũng đủ', 'One eye is enough'), q('Não bị đánh lừa', 'The brain is fooled')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'depth', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var SCENES = [
    g1('a1', 0, 0, 'Xâu chỉ qua lỗ kim', 'Threading a needle', q('Việc ở gần tay cần biết xa gần thật chính xác.', 'Close work needs very exact depth.')),
    g1('a2', 2, 2, 'Bức tranh hố sâu vẽ trên mặt đường', 'A deep pit painted on the road', q('Mặt đường vẫn phẳng lì.', 'The road is perfectly flat.')),
    g1('a3', 2, 2, 'Cá mập nhảy ra khỏi màn ảnh', 'A shark leaping out of the cinema screen', q('Không có gì bay ra cả.', 'Nothing actually flies out.')),
    g1('a4', 1, 1, 'Cái cây che mất một góc nhà', 'A tree hiding a corner of a house', q('Vật che thì đứng trước vật bị che.', 'The thing in front hides the thing behind.')),
    g1('a5', 1, 1, 'Hàng cột điện nhỏ dần về phía xa', 'Power poles looking smaller far away', q('Cùng cỡ mà trông nhỏ hơn thì ở xa hơn.', 'Same size but looks smaller: farther off.')),
    g1('a6', 0, 0, 'Rót nước vào cái ly nhỏ', 'Pouring water into a small glass', q('Con cần biết miệng bình cách miệng ly bao xa.', 'You must judge how far the spout is from the rim.'))
  ];
  var MEANS = [q('Hình bên trái', 'The left picture'), q('Hình bên phải', 'The right picture'), q('Hai hình lẫn lộn', 'Both, mixed up')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'lens', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var VIEWS = [
    g2('b1', 2, 2, 'Tháo kính ra, mở cả hai mắt', 'Glasses off, both eyes open', q('Không còn gì lọc bớt nữa.', 'Nothing is filtering any more.')),
    g2('b2', 0, 0, 'Con mắt trái, đeo kính đúng chiều', 'The left eye, glasses on properly', q('Tấm kính trái chặn phần dành cho mắt kia.', 'The left lens blocks what is meant for the other eye.')),
    g2('b3', 0, 0, 'Vẫn đeo kính, nhắm mắt phải lại', 'Glasses on, right eye shut', q('Lúc này phim trông phẳng như phim thường.', 'The film now looks flat, like an ordinary one.')),
    g2('b4', 1, 1, 'Vẫn đeo kính, nhắm mắt trái lại', 'Glasses on, left eye shut', q('Còn một mắt thì còn một hình.', 'One eye left, one picture left.')),
    g2('b5', 1, 1, 'Con mắt phải, đeo kính đúng chiều', 'The right eye, glasses on properly', q('Tấm kính phải cho đúng phần của nó đi qua.', 'The right lens lets just its own share through.')),
    g2('b6', 2, 2, 'Đeo nhầm kính râm thường', 'Wearing ordinary dark glasses by mistake', q('Kính sậm màu làm tối đều, không tách hai hình.', 'Plain dark glass dims both and separates nothing.'))
  ];
  var GAMES = [
    { id: 'depth', task: 'p11vr-t1', name: q('Xa hay gần', 'Far or near'), rule: q('Để biết xa gần ở đây thì sao?', 'How do we judge depth here?'), cases: SCENES },
    { id: 'lens', task: 'p11vr-t2', name: q('Mắt nào thấy gì', 'Which eye sees what'), rule: q('Trong rạp 3D, lúc này con nhận được gì?', 'In a 3D cinema, what reaches you now?'), cases: VIEWS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function eye(x, y) { return '<path d="M' + (x - 56) + ',' + y + ' Q' + x + ',' + (y - 52) + ' ' + (x + 56) + ',' + y + ' Q' + x + ',' + (y + 52) + ' ' + (x - 56) + ',' + y + ' Z" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/><circle cx="' + x + '" cy="' + y + '" r="18" fill="' + INK + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'depth') {
      if (n === 0) return s + eye(126, 190) + eye(274, 190) + path('M126,146 L192,66 M274,146 L208,66', BLUE, 7) + '<circle cx="200" cy="54" r="18" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="6"/></g>';
      if (n === 1) return s + eye(200, 190) + path('M200,146 V76', BLUE, 7) + '<circle cx="200" cy="54" r="18" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="6"/></g>';
      return s + '<rect x="84" y="56" width="232" height="142" rx="6" fill="#ffffff" stroke="' + INK + '" stroke-width="9"/>' + path('M150,170 L200,92 L250,170 Z', RED, 9) + path('M176,222 H224', INK, 9) + '</g>';
    }
    if (n === 2) return s + '<rect x="112" y="76" width="130" height="104" fill="#fecaca" stroke="' + RED + '" stroke-width="7"/>' + path('M158,104 H288 V208 H158 Z', BLUE, 7) + '</g>';
    var a = n === 0 ? '#fecaca' : '#ffffff', b = n === 1 ? '#bfdbfe' : '#ffffff';
    s += '<rect x="78" y="98" width="108" height="78" rx="12" fill="' + a + '" stroke="' + INK + '" stroke-width="8"/><rect x="214" y="98" width="108" height="78" rx="12" fill="' + b + '" stroke="' + INK + '" stroke-width="8"/>' + path('M190,128 H210', INK, 8);
    return s + (n === 0 ? path('M106,138 L126,158 L160,116', GREEN, 11) : path('M242,138 L262,158 L296,116', GREEN, 11)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-cinema-w', '.p11vr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11vr .wk-seg{flex-wrap:wrap}.p11vr .wk-seg button{min-height:46px;min-width:48px}.p11vr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11vr'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SCENES: SCENES, VIEWS: VIEWS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-cinema/depth-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
