/* Widget for b11-acne: (1) does a habit help skin with acne; (2) which state a blocked pore is in.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** care game: calm = opens the plug or calms the skin, hurt = irritates or pushes the plug in. look game: red = inflamed, open = mouth of the pore open. */
  function found(c) { return c.game === 'care' ? (c.hurt ? 2 : c.calm ? 0 : 1) : (c.red ? 2 : c.open ? 0 : 1); }
  var CARE = [q('Giúp da đỡ dần', 'Helps, little by little'), q('Chẳng ăn thua gì', 'Makes no difference'), q('Dễ nặng hơn', 'Likely makes it worse')];
  function g1(id, calm, hurt, answer, vi, e, why) { return { id: id, game: 'care', calm: calm, hurt: hurt, opts: CARE, answer: answer, ask: q(vi, e), why: why }; }
  var CARES = [
    g1('a1', 1, 0, 0, 'Rửa mặt nhẹ tay với sữa rửa dịu, sáng và tối', 'A gentle wash with a mild cleanser, morning and night', q('Bớt dầu thừa mà da không bị rát.', 'Less spare oil, and no soreness.')),
    g1('a2', 0, 1, 2, 'Dùng móng tay bóp cục đỏ', 'Squeezing a red lump with fingernails', q('Móng tay làm rách da, dễ để lại sẹo.', 'Nails tear the skin and may leave a scar.')),
    g1('a3', 0, 1, 2, 'Chà mặt thật mạnh bằng xơ mướp', 'Scrubbing the face hard with a loofah', q('Da trầy thì càng đỏ và rát.', 'Scraped skin just gets redder and sorer.')),
    g1('a4', 0, 0, 1, 'Kiêng cà chua vì nó đỏ như mụn', 'Giving up tomatoes because they are red like spots', q('Trùng màu thôi, không dính gì tới nhau.', 'Same colour, no connection.')),
    g1('a5', 0, 0, 1, 'Đeo vòng đá “hút độc”', 'Wearing a “poison-drawing” stone bracelet', q('Vòng ở cổ tay, chẳng chạm gì tới lỗ chân lông trên mặt.', 'A bracelet on the wrist never touches the pores on the face.')),
    g1('a6', 1, 0, 0, 'Bôi thuốc theo lời bác sĩ, đều mỗi tối', 'Using the cream the doctor chose, every evening', q('Thuốc cần sự đều đặn hơn là bôi dày.', 'Creams need regular use more than a thick layer.'))
  ];
  var LOOK = [q('Nhân mở (đầu đen)', 'Open plug (blackhead)'), q('Nhân kín (đầu trắng)', 'Closed plug (whitehead)'), q('Đã viêm', 'Already inflamed')];
  function g2(id, open, red, answer, vi, e, why) { return { id: id, game: 'look', open: open, red: red, opts: LOOK, answer: answer, ask: q(vi, e), why: why }; }
  var LOOKS = [
    g2('b1', 0, 1, 2, 'Hột đỏ, chạm vào thấy đau', 'A red bump that hurts to touch', q('Đỏ và đau là dấu hiệu viêm.', 'Red and sore are signs of inflammation.')),
    g2('b2', 1, 0, 0, 'Chấm sẫm ở cằm, phẳng, không đau', 'A dark flat dot on the chin, not sore', q('Miệng lỗ mở nên nhìn thấy nhân.', 'The pore is open, so the plug shows.')),
    g2('b3', 1, 0, 0, 'Lỗ nở rộng, giữa có hạt sẫm', 'A widened pore with a dark grain in it', q('Không đỏ, không sưng, miệng lỗ hở.', 'Not red, not swollen, and the pore is open.')),
    g2('b4', 0, 0, 1, 'Hạt nhỏ cùng màu da, sờ thấy gợn', 'A tiny skin-coloured grain you can feel', q('Lớp da mỏng che mất miệng lỗ.', 'Thin skin covers the mouth of the pore.')),
    g2('b5', 0, 0, 1, 'Hạt trắng li ti trên trán, không đỏ', 'Tiny white grains on the forehead, not red', q('Miệng lỗ đóng, bên trong vẫn nghẽn.', 'The mouth is shut, and it is blocked inside.')),
    g2('b6', 0, 1, 2, 'Cục lớn nằm sâu, sưng và nóng', 'A big deep lump, swollen and hot', q('Loại này dễ để sẹo, nên gặp bác sĩ sớm.', 'This kind scars easily, so see a doctor early.'))
  ];
  var GAMES = [
    { id: 'care', task: 'b11ac-t1', name: q('Làm vậy có đỡ không', 'Does that help'), rule: q('Bạn bị mụn làm vậy thì da sẽ ra sao?', 'Someone with acne does this. What happens to the skin?'), cases: CARES },
    { id: 'look', task: 'b11ac-t2', name: q('Nhận mặt hột mụn', 'Name that spot'), rule: q('Lỗ chân lông này đang ở tình trạng nào?', 'What state is this pore in?'), cases: LOOKS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'care') {
      var red = [1, 3, 6][n];
      s += '<circle cx="200" cy="138" r="98" fill="#fcd9b6" stroke="' + INK + '" stroke-width="7"/><circle cx="166" cy="124" r="8" fill="' + INK + '"/><circle cx="234" cy="124" r="8" fill="' + INK + '"/>' + path(['M164,176 Q200,208 236,176', 'M168,188 H232', 'M164,196 Q200,166 236,196'][n], INK, 7);
      for (var i = 0; i < red; i++) s += '<circle cx="' + [200, 142, 258, 170, 230, 200][i] + '" cy="' + [78, 156, 156, 90, 90, 150][i] + '" r="9" fill="' + RED + '"/>';
      return s + '</g>';
    }
    s += '<rect x="40" y="86" width="320" height="150" fill="' + (n === 2 ? '#fecaca' : '#fcd9b6') + '"/>';
    if (n === 0) s += '<path d="M168,86 V180 Q200,216 232,180 V86 Z" fill="#fef08a" stroke="' + INK + '" stroke-width="6"/><rect x="170" y="80" width="60" height="26" rx="8" fill="#292524"/>' + path('M40,86 H168 M232,86 H360', INK, 7);
    if (n === 1) s += '<path d="M180,86 Q150,120 168,180 Q200,216 232,180 Q250,120 220,86 Z" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + path('M40,86 H160 Q200,62 240,86 H360', INK, 7);
    if (n === 2) s += '<path d="M160,86 Q120,140 152,196 Q200,232 248,196 Q280,140 240,86 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="6"/>' + path('M40,86 H130 Q200,22 270,86 H360', INK, 7);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-acne-w', '.b11ac .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11ac .wk-seg{flex-wrap:wrap}.b11ac .wk-seg button{min-height:46px;min-width:48px}.b11ac .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11ac'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CARES: CARES, LOOKS: LOOKS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-acne/pore-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
