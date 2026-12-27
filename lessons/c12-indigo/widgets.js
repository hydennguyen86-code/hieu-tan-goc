/* Widget for c12-indigo: (1) which form the dye is in; (2) why a colour changes.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** form game: s = what the dye is now: 1 dissolved, yellow-green, 2 blue solid, 3 not indigo. cause game: w = why the colour changes: 1 oxygen, 2 a reducing agent, 3 rubbing. */
  function found(c) { return c.game === 'form' ? c.s - 1 : c.w - 1; }
  var FORM = [q('Chàm đang tan, vàng xanh', 'Indigo dissolved, yellow-green'), q('Chàm là hạt xanh lam', 'Indigo as blue specks'), q('Không phải chàm', 'Not indigo')];
  function g1(id, s, answer, vi, e, why) { return { id: id, game: 'form', s: s, opts: FORM, answer: answer, ask: q(vi, e), why: why }; }
  var FORMS = [
    g1('a1', 1, 0, 'Nước trong thùng ủ đậy kín nhiều ngày', 'The liquid in a vat kept covered for days', q('Thiếu oxygen nên chàm giữ dạng tan.', 'With no oxygen, it stays dissolved.')),
    g1('a2', 3, 2, 'Nước luộc rau dền đỏ', 'Water from boiled red amaranth', q('Đó là sắc tố khác, tan sẵn trong nước.', 'That is another pigment, soluble from the start.')),
    g1('a3', 3, 2, 'Vết nghệ vàng trên áo', 'A yellow turmeric stain on a shirt', q('Màu ấy là curcumin của củ nghệ.', 'That colour is curcumin from the root.')),
    g1('a4', 2, 1, 'Bột chàm khô bán ở chợ', 'Dry indigo powder sold at a market', q('Đã gặp không khí lâu rồi nên xanh và không tan.', 'It met the air long ago, so it is blue and insoluble.')),
    g1('a5', 2, 1, 'Tấm vải nhuộm đã phơi xong', 'A dyed cloth after airing', q('Hạt xanh nằm kẹt trong sợi.', 'Blue specks sit trapped in the fibres.')),
    g1('a6', 1, 0, 'Giọt nước vừa múc từ dưới đáy thùng ủ', 'A drop just drawn from the bottom of the vat', q('Vài phút nữa nó sẽ đổi màu cho con xem.', 'Give it a few minutes and watch it change.'))
  ];
  var CAUSE = [q('Gặp oxygen', 'Meeting oxygen'), q('Có chất khử', 'A reducing agent'), q('Bị cọ xát', 'Being rubbed')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'cause', w: w, opts: CAUSE, answer: answer, ask: q(vi, e), why: why }; }
  var CAUSES = [
    g2('b1', 3, 2, 'Đầu gối quần jean bạc trắng dần', 'The knees of jeans slowly turning white', q('Hạt chàm nằm ngoài mặt sợi nên bong ra.', 'The specks sit on the outside of the yarn and break off.')),
    g2('b2', 1, 0, 'Mặt thùng chàm nổi váng xanh lam', 'A blue skin on top of the vat', q('Chỉ lớp trên cùng chạm không khí.', 'Just the top layer touches the air.')),
    g2('b3', 1, 0, 'Bàn tay người thợ xanh dần sau khi rút khỏi thùng', 'A dyer’s hand turning blue after leaving the vat', q('Tay cũng bị nhuộm như vải. Thợ bây giờ hay đeo găng.', 'Hands get dyed like cloth. Dyers now often wear gloves.')),
    g2('b4', 2, 1, 'Bột chàm xanh bỏ vào thùng ủ thì tan, nước ngả vàng', 'Blue powder dissolves in the vat and the liquid turns yellow', q('Vi khuẩn trong thùng làm việc khử.', 'Bacteria in the vat do the reducing.')),
    g2('b5', 2, 1, 'Nhà máy thêm hoá chất, bể xanh đổi sang vàng', 'A factory adds a chemical and the blue bath turns yellow', q('Nhà máy dùng chất khử mạnh cho nhanh.', 'Factories use a strong reducing agent for speed.')),
    g2('b6', 3, 2, 'Ba lô trắng dính màu xanh từ quần jean mới', 'A white backpack picks up blue from new jeans', q('Hạt màu bám hờ bị quệt sang.', 'Loosely held specks get wiped across.'))
  ];
  var GAMES = [
    { id: 'form', task: 'c12ix-t1', name: q('Chàm đang ở dạng nào', 'Which form is it in'), rule: q('Chất màu ở đây là gì?', 'What is the colouring here?'), cases: FORMS },
    { id: 'cause', task: 'c12ix-t2', name: q('Đổi màu vì sao', 'Why the colour changes'), rule: q('Điều gì làm màu thay đổi?', 'What makes the colour change?'), cases: CAUSES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f8fafc"/>', n = found(c), i, dots = '';
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'form') {
      if (n < 2) {
        s += '<path d="M110,50 V206 Q110,226 130,226 H270 Q290,226 290,206 V50" fill="none" stroke="' + INK + '" stroke-width="7"/>';
        if (n === 0) return s + '<path d="M118,92 H282 V204 Q282,218 268,218 H132 Q118,218 118,204 Z" fill="#d9f99d"/></g>';
        for (i = 0; i < 12; i++) dots += '<circle cx="' + (136 + (i % 6) * 26) + '" cy="' + (i < 6 ? 206 : 186) + '" r="9" fill="#1d4ed8"/>';
        return s + dots + '</g>';
      }
      return s + '<circle cx="200" cy="136" r="56" fill="#fb923c" stroke="' + INK + '" stroke-width="6"/>' + path('M120,56 L280,216', RED, 12) + '</g>';
    }
    if (n === 0) return s + '<circle cx="170" cy="130" r="42" fill="#fca5a5" stroke="' + INK + '" stroke-width="6"/><circle cx="234" cy="130" r="42" fill="#fca5a5" stroke="' + INK + '" stroke-width="6"/></g>';
    if (n === 1) return s + '<rect x="60" y="90" width="96" height="96" rx="12" fill="#1d4ed8" stroke="' + INK + '" stroke-width="5"/>' + path('M176,138 H222 M206,120 L224,138 L206,156', INK, 8) + '<rect x="244" y="90" width="96" height="96" rx="12" fill="#d9f99d" stroke="' + INK + '" stroke-width="5"/></g>';
    return s + '<rect x="70" y="150" width="260" height="60" rx="10" fill="#1d4ed8" stroke="' + INK + '" stroke-width="5"/><rect x="160" y="150" width="80" height="60" fill="#bfdbfe"/>' + path('M130,108 H270 M148,90 L130,108 L148,126 M252,90 L270,108 L252,126', RED, 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-indigo-w', '.c12ix .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12ix .wk-seg{flex-wrap:wrap}.c12ix .wk-seg button{min-height:46px;min-width:48px}.c12ix .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12ix'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FORMS: FORMS, CAUSES: CAUSES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-indigo/vat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
