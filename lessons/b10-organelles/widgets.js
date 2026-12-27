/* Widget for b10-organelles: (1) which part does this job; (2) where the load goes.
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
  /** part game: mv = holds or moves the cell, cut = breaks things down. road game: out = walks to the far tip, atp = has fuel, rail = rail intact. */
  function part(c) { return c.mv ? 0 : c.cut ? 1 : 2; }
  function road(c) { return !c.atp || !c.rail ? 2 : c.out ? 0 : 1; }
  function found(c) { return c.game === 'part' ? part(c) : road(c); }
  var PT = [q('Khung xương tế bào', 'Cytoskeleton'), q('Lysosome', 'Lysosome'), q('Lưới nội chất trơn', 'Smooth ER')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'part', mv: k === 'mv', cut: k === 'cut', opts: PT, answer: answer, ask: q(vi, e), why: why }; }
  var PARTS = [
    g1('a1', 'mv', 0, 'Chống cho tế bào khỏi xẹp, giữ đúng dáng.', 'It props the cell up and keeps its shape.', q('Các sợi protein chống bên trong như gọng lều.', 'Protein fibres hold it up like tent poles.')),
    g1('a2', 'er', 2, 'Tế bào tinh hoàn làm hormone từ cholesterol.', 'A testis cell makes hormone from cholesterol.', q('Hormone này thuộc nhóm lipid.', 'This hormone belongs to the lipids.')),
    g1('a3', 'er', 2, 'Tế bào gan biến đổi rượu và thuốc cho dễ thải.', 'A liver cell alters alcohol and drugs so they leave easily.', q('Enzyme khử độc gắn trên màng của nó.', 'Enzymes that detoxify sit on its membrane.')),
    g1('a4', 'cut', 1, 'Bạch cầu vừa nuốt một vi khuẩn, cần cắt nát nó.', 'A white cell has just swallowed a germ and must shred it.', q('Túi này chứa sẵn enzyme cắt.', 'This sac is loaded with cutting enzymes.')),
    g1('a5', 'cut', 1, 'Tháo một bào quan đã cũ, lấy lại nguyên liệu.', 'Take an old organelle apart and recover the materials.', q('Mảnh nhỏ được trả ra để dùng lại.', 'Small pieces go back out to be used again.')),
    g1('a6', 'mv', 0, 'Con amip đẩy phồng một phía để bò tới.', 'An amoeba pushes out one side to crawl.', q('Sợi mảnh dài ra và đẩy màng.', 'Thin fibres grow and push the membrane.'))
  ];
  var RD = [q('Ra đầu xa', 'To the far tip'), q('Về thân', 'Back to the body'), q('Đứng yên', 'Stays put')];
  function g2(id, out, atp, rail, answer, vi, e, why) { return { id: id, game: 'road', out: out, atp: atp, rail: rail, opts: RD, answer: answer, ask: q(vi, e), why: why }; }
  var ROADS = [
    g2('b1', true, false, true, 2, 'Kinesin ôm một túi, nhưng ATP đã cạn.', 'A kinesin holds a sac, but ATP has run out.', q('Mỗi bước tốn một ATP. Không có thì không bước.', 'Each step costs one ATP. None left means no step.')),
    g2('b2', true, true, true, 0, 'Kinesin ôm túi chứa chất dẫn truyền thần kinh.', 'A kinesin holds a sac of nerve messenger.', q('Kinesin gần như chỉ đi một chiều: xa khỏi thân.', 'Kinesin mostly goes one way: away from the body.')),
    g2('b3', true, true, true, 0, 'Kinesin ôm một ti thể mới.', 'A kinesin holds a new mitochondrion.', q('Đầu xa cũng cần ti thể để có ATP.', 'The far tip needs mitochondria for ATP as well.')),
    g2('b4', false, true, true, 1, 'Dynein ôm một ti thể đã cũ.', 'A dynein holds a worn-out mitochondrion.', q('Dynein đi ngược chiều kinesin.', 'Dynein goes the opposite way to kinesin.')),
    g2('b5', false, true, true, 1, 'Dynein ôm mẩu tin báo từ đầu ngón tay.', 'A dynein holds a message from the fingertip.', q('Tin từ đầu xa được chở về cho nhân biết.', 'News from the tip is carried back to the nucleus.')),
    g2('b6', true, true, false, 2, 'Kinesin đủ ATP, nhưng ray vừa bị tháo rời.', 'A kinesin has ATP, but the rail has just been taken apart.', q('Không có ray thì chân không bám vào đâu được.', 'With no rail its feet have nothing to hold.'))
  ];
  var GAMES = [
    { id: 'part', task: 'b10ck-t1', name: q('Việc của ai', 'Whose job'), rule: q('Hỏi: đây là chống đỡ và đi lại, cắt nhỏ, hay làm lipid và khử độc?', 'Ask: is it support and movement, cutting up, or making lipids and detoxifying?'), cases: PARTS },
    { id: 'road', task: 'b10ck-t2', name: q('Hàng đi đâu', 'Where it goes'), rule: q('Thân tế bào thần kinh ở bên trái, đầu xa ở bên phải. Gói hàng đi đâu?', 'The nerve cell body is on the left, the far tip on the right. Where does the load go?'), cases: ROADS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), g = '#94a3b8';
    if (c.game === 'part') {
      s += '<rect x="34" y="42" width="246" height="190" rx="60" fill="#fff" stroke="' + INK + '" stroke-width="6"/>';
      var on = function (k) { return done && n === k ? GREEN : g; }, w = function (k) { return done && n === k ? 10 : 5; };
      s += path('M66,74 L118,110 M58,120 L112,130 M72,200 L118,150', on(0), w(0));
      s += '<circle cx="146" cy="130" r="25" fill="#ede9fe" stroke="' + INK + '" stroke-width="5"/>';
      s += '<circle cx="152" cy="194" r="17" fill="' + (done && n === 1 ? '#bbf7d0' : '#f1f5f9') + '" stroke="' + on(1) + '" stroke-width="' + w(1) + '"/>';
      s += path('M198,86 Q216,70 234,86 Q252,102 252,120 M198,116 Q216,100 230,116 Q240,130 238,150 M196,146 Q210,134 218,150 Q222,162 220,176', on(2), w(2));
      if (!done) return s + big(340, 156, '?', RED, 76);
      return s + '<g class="found" data-n="' + n + '">' + path('M320,138 L334,154 L362,120', GREEN, 11) + '</g>';
    }
    s += '<circle cx="42" cy="190" r="27" fill="#ede9fe" stroke="' + INK + '" stroke-width="5"/>' + path('M366,190 L386,172 M366,190 L386,208', INK, 5);
    s += path(c.rail ? 'M78,190 H360' : 'M86,196 H108 M132,188 L150,204 M250,204 L268,188 M300,196 H322', BLUE, 9);
    s += path('M186,184 L200,152 L216,184', c.out ? ORANGE : RED, 8) + dot(200, 114, 31, '#fde68a');
    s += '<rect x="28" y="30" width="58" height="28" rx="5" fill="' + (c.atp ? '#86efac' : '#fff') + '" stroke="' + INK + '" stroke-width="5"/><rect x="88" y="38" width="7" height="12" fill="' + INK + '"/>';
    if (!done) return s + big(330, 128, '?', RED, 76);
    if (n === 2) return s + '<g class="found" data-n="2">' + path('M306,92 L342,128 M342,92 L306,128', RED, 11) + '</g>';
    return s + '<g class="found" data-n="' + n + '">' + (n ? path('M150,114 H92 M110,96 L92,114 L110,132', GREEN, 11) : path('M250,114 H320 M302,96 L320,114 L302,132', GREEN, 11)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-organelles-w', '.b10ck .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10ck .wk-seg{flex-wrap:wrap}.b10ck .wk-seg button{min-height:46px;min-width:48px}.b10ck .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10ck'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PARTS: PARTS, ROADS: ROADS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-organelles/porter-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
