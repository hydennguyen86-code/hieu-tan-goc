/* Widget for b11-chameleon: (1) where a colour comes from; (2) what a chameleon is saying.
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
  /** colour game: k = 0 from structure, 1 from pigment, 2 makes its own light. mood game: w = 0 bright display, 1 darkens, 2 usual colour. */
  function found(c) { return c.game === 'source' ? c.k : c.w; }
  var SOURCES = [q('Nhờ cấu trúc nhỏ', 'Tiny structures'), q('Nhờ chất màu', 'A pigment'), q('Tự phát sáng', 'Makes its own light')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'source', k: k, opts: SOURCES, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Cánh bướm Morpho xanh lấp lánh', 'The shimmering blue wing of a Morpho butterfly', q('Vảy cánh có gờ xếp đều, dội lại màu xanh.', 'Its scales have even ridges that send back blue.')),
    g1('a2', 2, 2, 'Bụng con đom đóm ban đêm', 'The belly of a firefly at night', q('Phản ứng hoá học trong bụng sinh ra ánh sáng.', 'A chemical reaction in its belly makes light.')),
    g1('a3', 2, 2, 'Đèn báo đỏ trên ổ cắm điện', 'The red lamp on a power strip', q('Tắt hết đèn phòng vẫn thấy nó đỏ.', 'It is red even with the room lights off.')),
    g1('a4', 1, 1, 'Củ cà rốt màu cam', 'An orange carrot', q('Carotene hấp thụ phần ánh sáng xanh.', 'Carotene absorbs the blue part of light.')),
    g1('a5', 1, 1, 'Lá cây màu xanh', 'A green leaf', q('Diệp lục hấp thụ ánh sáng đỏ và xanh lam.', 'Chlorophyll absorbs red and blue light.')),
    g1('a6', 0, 0, 'Bong bóng xà phòng nhiều màu', 'A soap bubble full of colours', q('Nước xà phòng không màu; màu do màng mỏng.', 'Soapy water is colourless; the thin film gives the colours.'))
  ];
  var MOODS = [q('Sáng rực lên', 'Lights up'), q('Sẫm lại', 'Darkens'), q('Giữ màu thường', 'Keeps its usual colour')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'mood', w: w, opts: MOODS, answer: answer, ask: q(vi, e), why: why }; }
  var MOMENTS = [
    g2('b1', 2, 2, 'Ngồi yên trên cành, không ai quấy rầy', 'Sitting on a branch with nobody around', q('Không có gì để nói thì khỏi đổi.', 'Nothing to say, no need to change.')),
    g2('b2', 0, 0, 'Con đực gặp một con đực lạ', 'A male meets a strange male', q('Khoe màu để doạ đối thủ.', 'It shows off to scare the rival.')),
    g2('b3', 0, 0, 'Con đực thấy một con cái', 'A male sees a female', q('Khoe màu để được chú ý.', 'It shows off to be noticed.')),
    g2('b4', 1, 1, 'Vừa thua trận, muốn rút lui', 'It has just lost a contest and wants to leave', q('Màu tối như một lời xin thôi.', 'Dark colour is like saying “I give up”.')),
    g2('b5', 1, 1, 'Sáng sớm lạnh, bò ra phơi nắng', 'A cold early morning, out to bask in the sun', q('Da sẫm hấp thụ nhiều nhiệt hơn.', 'Dark skin takes in more heat.')),
    g2('b6', 2, 2, 'Bò chậm một mình, rình con ruồi', 'Creeping along alone, after a fly', q('Lúc rình mồi thì chẳng ai muốn nổi bật.', 'A hunter does not want to stand out.'))
  ];
  var GAMES = [
    { id: 'source', task: 'b11cl-t1', name: q('Màu từ đâu ra', 'Where colour comes from'), rule: q('Vật ấy có màu nhờ đâu?', 'What gives it its colour?'), cases: THINGS },
    { id: 'mood', task: 'b11cl-t2', name: q('Nó đang nói gì', 'What is it saying'), rule: q('Da tắc kè hoa sẽ ra sao?', 'What will the chameleon’s skin do?'), cases: MOMENTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0fdf4"/>', n = found(c), i, j;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'source') {
      if (n === 0) { for (i = 0; i < 4; i++) for (j = 0; j < 6; j++) s += '<circle cx="' + (90 + j * 44) + '" cy="' + (74 + i * 42) + '" r="12" fill="#93c5fd" stroke="' + INK + '" stroke-width="5"/>'; return s + '</g>'; }
      if (n === 1) return s + '<path d="M200,46 Q286,146 262,190 Q240,234 200,234 Q160,234 138,190 Q114,146 200,46 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="9"/></g>';
      return s + '<circle cx="200" cy="137" r="48" fill="#fde047" stroke="' + INK + '" stroke-width="8"/>' + path('M200,66 V34 M200,208 V240 M129,137 H97 M271,137 H303 M150,87 L128,65 M250,87 L272,65 M150,187 L128,209 M250,187 L272,209', ORANGE, 11) + '</g>';
    }
    var P = function (a, b) { return Math.round(190 + 3.5 * a) + ',' + Math.round(138 + 3.5 * b); };
    s += path('M40,240 H360', '#a16207', 14) + path('M' + P(-26, 8) + ' Q' + P(-43, 6) + ' ' + P(-42, 15) + ' Q' + P(-40, 25) + ' ' + P(-32, 22) + ' Q' + P(-26, 18) + ' ' + P(-31, 13) + ' Q' + P(-35, 11) + ' ' + P(-36, 15), INK, 9) + path('M' + P(-12, 11) + ' L' + P(-16, 19) + ' L' + P(-16, 27) + ' M' + P(12, 10) + ' L' + P(17, 18) + ' L' + P(17, 27), INK, 12);
    s += '<path d="M' + P(-28, 10) + ' Q' + P(-20, -16) + ' ' + P(8, -13) + ' L' + P(10, -30) + ' Q' + P(24, -22) + ' ' + P(42, -4) + ' Q' + P(36, 4) + ' ' + P(23, 5) + ' Q' + P(8, 20) + ' ' + P(-28, 10) + ' Z" fill="' + ['#facc15', '#57534e', '#4ade80'][n] + '" stroke="' + INK + '" stroke-width="8"/>' + path('M' + P(40, -3) + ' L' + P(28, -3), INK, 6) + '<circle cx="267" cy="106" r="19" fill="#fff" stroke="' + INK + '" stroke-width="6"/><circle cx="273" cy="106" r="6" fill="' + INK + '"/>';
    if (n === 0) s += path('M112,82 L94,58 M160,68 V38 M318,84 L342,62', ORANGE, 9);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-chameleon-w', '.b11cl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11cl .wk-seg{flex-wrap:wrap}.b11cl .wk-seg button{min-height:46px;min-width:48px}.b11cl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11cl'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, MOMENTS: MOMENTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-chameleon/skin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
