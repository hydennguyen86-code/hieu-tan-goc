/* Widget for p12-wireless: (1) how much power reaches the phone coil; (2) what a running pad does to an object.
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
  /** coil game: k = 0 strong current, 1 almost none, 2 weak current. pad game: w = 0 metal heats up, 1 nothing happens, 2 its own coil collects power. */
  function found(c) { return c.game === 'coil' ? c.k : c.w; }
  var FLOW = [q('Nhận điện tốt', 'Good power'), q('Gần như không có gì', 'Almost nothing'), q('Nhận được mà yếu', 'Some, but weak')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'coil', k: k, opts: FLOW, answer: answer, ask: q(vi, e), why: why }; }
  var PLACES = [
    g1('a1', 0, 0, 'Đặt ngay giữa đế, máy không ốp', 'Right in the middle, no case', q('Hai cuộn dây nằm chồng lên nhau.', 'The two coils sit one over the other.')),
    g1('a2', 2, 2, 'Đặt lệch tâm chừng 1 cm', 'About 1 cm off centre', q('Hai cuộn chỉ còn chồng nhau một phần.', 'The coils now overlap just in part.')),
    g1('a3', 2, 2, 'Ốp cao su dày 6 mm', 'A 6 mm thick rubber case', q('Xa thêm vài mm là đã thấy khác.', 'A few extra mm already matter.')),
    g1('a4', 1, 1, 'Đế chạy bằng dòng một chiều không đổi', 'A pad fed with steady direct current', q('Từ trường đứng yên thì không cảm ứng được gì.', 'A field that never changes induces nothing.')),
    g1('a5', 1, 1, 'Cầm máy cách đế 20 cm', 'Phone held 20 cm above the pad', q('Từ trường của cuộn nhỏ yếu đi rất nhanh.', 'A small coil’s field fades very fast.')),
    g1('a6', 0, 0, 'Ốp nhựa mỏng 1 mm', 'A thin 1 mm plastic case', q('Nhựa không cản từ trường.', 'Plastic does not stop the field.'))
  ];
  var EFFECT = [q('Nóng lên', 'It heats up'), q('Không sao cả', 'Nothing happens'), q('Được sạc', 'It charges')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'pad', w: w, opts: EFFECT, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g2('b1', 2, 2, 'Hộp tai nghe có cuộn thu cùng chuẩn', 'An earbud box with a matching coil', q('Có cuộn dây và mạch đúng loại là nhận được.', 'The right coil and circuit can take the power.')),
    g2('b2', 0, 0, 'Đồng xu kim loại', 'A metal coin', q('Dòng xoáy chạy vòng trong đồng xu.', 'Eddy currents run round inside the coin.')),
    g2('b3', 0, 0, 'Chùm chìa khoá', 'A bunch of keys', q('Đế đời mới thường nhận ra và tự ngắt.', 'Newer pads often notice and switch off.')),
    g2('b4', 1, 1, 'Tờ giấy', 'A sheet of paper', q('Giấy không dẫn điện nên không có dòng xoáy.', 'Paper does not conduct, so no eddy currents.')),
    g2('b5', 1, 1, 'Cục tẩy cao su', 'A rubber eraser', q('Cao su cách điện.', 'Rubber is an insulator.')),
    g2('b6', 2, 2, 'Điện thoại khác, có cuộn thu cùng chuẩn', 'Another phone with a matching coil', q('Khác hãng mà cùng chuẩn thì vẫn dùng chung được.', 'Another brand works if the standard is the same.'))
  ];
  var GAMES = [
    { id: 'coil', task: 'p12wc-t1', name: q('Nhận được không', 'Does power arrive'), rule: q('Cuộn dây trong máy nhận điện ra sao?', 'How does the coil in the phone do?'), cases: PLACES },
    { id: 'pad', task: 'p12wc-t2', name: q('Đặt lên đế', 'Put it on the pad'), rule: q('Đế cũ đang phát. Đặt vật này lên thì sao?', 'An old pad is running. What happens to this?'), cases: THINGS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">' + '<rect x="70" y="206" width="260" height="34" rx="14" fill="#cbd5e1" stroke="' + INK + '" stroke-width="8"/>';
    if (c.game === 'coil') {
      s += '<rect x="90" y="40" width="220" height="34" rx="10" fill="#e0f2fe" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 0) return s + path('M130,190 V96 M112,116 L130,96 L148,116 M200,190 V96 M182,116 L200,96 L218,116 M270,190 V96 M252,116 L270,96 L288,116', GREEN, 11) + '</g>';
      if (n === 2) return s + path('M200,190 V96 M182,116 L200,96 L218,116', ORANGE, 8) + '</g>';
      return s + path('M160,104 L240,176 M240,104 L160,176', RED, 11) + '</g>';
    }
    if (n === 0) return s + '<rect x="140" y="160" width="120" height="30" rx="14" fill="#fca5a5" stroke="' + INK + '" stroke-width="8"/>' + path('M160,140 Q140,116 160,92 Q180,68 160,44 M200,140 Q180,116 200,92 Q220,68 200,44 M240,140 Q220,116 240,92 Q260,68 240,44', RED, 9) + '</g>';
    if (n === 1) return s + '<rect x="130" y="166" width="140" height="24" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + path('M160,100 H240', '#94a3b8', 14) + '</g>';
    return s + '<rect x="110" y="150" width="180" height="40" rx="10" fill="#e0f2fe" stroke="' + INK + '" stroke-width="8"/>' + path('M214,36 L176,92 H222 L184,134', GREEN, 11) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-wireless-w', '.p12wc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12wc .wk-seg{flex-wrap:wrap}.p12wc .wk-seg button{min-height:46px;min-width:48px}.p12wc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12wc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PLACES: PLACES, THINGS: THINGS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-wireless/pad-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
