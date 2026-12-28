/* Widget for p10-siphon: (1) which way a siphon flows; (2) siphon, plain downhill flow, or pump.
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
  /** flow game: k = 0 out, 1 back to the tank, 2 no flow. kind game: w = 0 siphon, 1 plain downhill, 2 pump or suction. */
  function found(c) { return c.game === 'flow' ? c.k : c.w; }
  var FLOWS = [q('Chảy ra xô', 'Into the bucket'), q('Chảy về bể', 'Into the tank'), q('Đứng yên', 'No flow')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'flow', k: k, opts: FLOWS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Ống đầy nước, xô đặt dưới sàn, bể trên bàn', 'Full tube, bucket on the floor, tank on the table', q('Nước đi về phía thấp hơn.', 'Water goes to the lower side.')),
    g1('a2', 2, 2, 'Mặt nước trong xô đã cao bằng mặt nước trong bể', 'The water in the bucket is now level with the tank', q('Hai bên ngang nhau thì cân bằng.', 'Level means balanced.')),
    g1('a3', 2, 2, 'Vắt ống qua thành bể, trong ống toàn không khí', 'The tube hangs over the edge, full of air', q('Chưa có cột nước nào để kéo.', 'There is no water column yet.')),
    g1('a4', 1, 1, 'Hai đầu ống ngập nước, nhấc xô lên cao hơn bể', 'Both ends under water, and the bucket is lifted above the tank', q('Giờ bể là bên thấp hơn.', 'Now the tank is the lower side.')),
    g1('a5', 1, 1, 'Hai đầu ống ngập nước, hạ bể xuống sàn, xô để trên ghế', 'Both ends under water, the tank on the floor, the bucket on a chair', q('Ống không quan tâm đâu là bể, đâu là xô.', 'The tube does not care which is which.')),
    g1('a6', 0, 0, 'Đang chảy ra, kê bể cao thêm một viên gạch', 'It is flowing out, and the tank is raised by one brick', q('Chênh nhiều hơn nên chảy nhanh hơn.', 'A bigger drop, a faster flow.'))
  ];
  var KINDS = [q('Xi phông', 'A siphon'), q('Chỉ là chảy xuống', 'It just runs down'), q('Có thứ hút hoặc bơm', 'Something sucks or pumps')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'kind', w: w, opts: KINDS, answer: answer, ask: q(vi, e), why: why }; }
  var PLACES = [
    g2('b1', 2, 2, 'Uống trà sữa bằng ống hút', 'Drinking milk tea through a straw', q('Miệng con làm giảm áp suất trong ống.', 'Your mouth lowers the pressure in the straw.')),
    g2('b2', 0, 0, 'Ống vắt từ mương, qua bờ đất, xuống ruộng thấp hơn', 'A pipe from a ditch, over a bank, down to a lower field', q('Nước leo qua bờ rồi mới xuống.', 'The water climbs the bank before going down.')),
    g2('b3', 0, 0, 'Khăn ướt một đầu trong ly, vắt qua miệng, đầu kia nhỏ giọt thấp hơn', 'A wet cloth hangs over the rim of a glass and drips from its lower end', q('Nước leo theo sợi vải rồi chảy xuống như trong ống.', 'Water climbs the fibres, then runs down as in a tube.')),
    g2('b4', 1, 1, 'Mở vòi ở đáy thùng nước', 'Opening the tap at the bottom of a barrel', q('Không có đoạn nào phải leo lên.', 'No part of the way goes up.')),
    g2('b5', 1, 1, 'Nước mưa chảy theo máng xối', 'Rain running down a gutter', q('Chỉ có xuống dốc.', 'It is downhill all the way.')),
    g2('b6', 2, 2, 'Nước giếng khoan lên bồn trên mái', 'Water from a deep well up to a roof tank', q('Đưa nước lên cao hơn thì phải tốn điện.', 'Raising water costs electricity.'))
  ];
  var GAMES = [
    { id: 'flow', task: 'p10si-t1', name: q('Nước chảy phía nào', 'Which way does it flow'), rule: q('Nước trong ống sẽ đi đâu?', 'Where will the water go?'), cases: THINGS },
    { id: 'kind', task: 'p10si-t2', name: q('Đây có phải xi phông', 'Is this a siphon'), rule: q('Nước chạy nhờ kiểu gì?', 'What makes the water move?'), cases: PLACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0f9ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'flow') {
      var a = [40, 110, 76][n], b = [150, 76, 76][n];
      s += '<rect x="56" y="' + (a + 26) + '" width="96" height="' + (218 - a) + '" fill="#7dd3fc"/><rect x="250" y="' + (b + 26) + '" width="96" height="' + (218 - b) + '" fill="#7dd3fc"/>';
      s += path('M56,' + a + ' V244 H152 V' + a + ' M250,' + b + ' V244 H346 V' + b, INK, 8);
      s += path('M116,190 V22 H286 V206', INK, 20) + path('M116,188 V22 H286 V204', '#38bdf8', 10);
      if (n === 0) return s + path('M182,58 H226 M212,44 L228,58 L212,72', GREEN, 10) + '</g>';
      if (n === 1) return s + path('M226,58 H182 M196,44 L180,58 L196,72', ORANGE, 10) + '</g>';
      return s + path('M184,50 H224 M184,68 H224', RED, 9) + '</g>';
    }
    if (n === 0) return s + path('M70,220 V90 Q70,44 116,44 Q162,44 162,90 V236', INK, 26) + path('M70,218 V90 Q70,44 116,44 Q162,44 162,90 V234', '#38bdf8', 14) + path('M230,130 L262,164 L328,88', GREEN, 16) + '</g>';
    if (n === 1) return s + path('M60,70 L320,210', INK, 26) + path('M62,71 L318,209', '#38bdf8', 14) + '</g>';
    return s + '<circle cx="200" cy="150" r="66" fill="#fde68a" stroke="' + INK + '" stroke-width="8"/>' + path('M200,184 V112 M172,140 L200,110 L228,140', BLUE, 14) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-siphon-w', '.p10si .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10si .wk-seg{flex-wrap:wrap}.p10si .wk-seg button{min-height:46px;min-width:48px}.p10si .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10si'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, PLACES: PLACES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-siphon/tube-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
