/* Widget for b11-immunity: (1) barrier, antibody or killer T cell; (2) first meeting, memory or wrong target.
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
  /** keyed: aimed at one germ. inside: germ hides in a cell. germ, met: a real germ, met before. */
  function found(c) {
    if (c.game === 'guard') return !c.keyed ? 0 : c.inside ? 2 : 1;
    return !c.germ ? 2 : c.met ? 0 : 1;
  }
  var GUARD = [q('Hàng rào chung', 'General barrier'), q('Kháng thể', 'Antibodies'), q('Tế bào T độc', 'Killer T cells')];
  function guard(id, keyed, inside, answer, ask, why) { return { id: id, game: 'guard', keyed: keyed, inside: inside, opts: GUARD, answer: answer, ask: ask, why: why }; }
  var GUARDS = [
    guard('a1', 0, 0, 0, q('Vi khuẩn theo cơm xuống dạ dày rồi chết trong acid. Ai chặn?', 'Bacteria reach the stomach with rice and die in acid. Who stopped them?'), q('Acid diệt mọi loại, không cần biết mặt.', 'Acid kills any kind without knowing its face.')),
    guard('a2', 1, 1, 2, q('Virus cúm đã chui vào tế bào họng và đang nhân lên. Ai xử lí?', 'Flu virus is inside throat cells and multiplying. Who deals with it?'), q('Phải diệt luôn tế bào đã nhiễm.', 'The infected cell itself must be destroyed.')),
    guard('a3', 1, 1, 2, q('Một tế bào hoá ung thư, trên mặt có dấu lạ. Ai diệt nó?', 'A cell turns cancerous and shows strange marks. Who kills it?'), q('Chúng tuần tra và soi mặt từng tế bào.', 'They patrol and inspect the face of each cell.')),
    guard('a4', 1, 0, 1, q('Độc tố uốn ván trôi tự do trong máu. Ai khoá nó lại?', 'Tetanus toxin floats free in the blood. Who locks it up?'), q('Dính vào độc tố, làm nó hết bám được thần kinh.', 'They stick to the toxin so it cannot grip nerves.')),
    guard('a5', 1, 0, 1, q('Vi khuẩn bơi ngoài tế bào, bị thứ hình chữ Y dính chùm lại. Đó là gì?', 'Bacteria outside cells are stuck in clumps by Y-shaped things. What are they?'), q('Dính chùm thì đại thực bào ăn một miếng được nhiều.', 'Clumped germs are eaten many at a time.')),
    guard('a6', 0, 0, 0, q('Bụi có vi khuẩn dính vào nước mũi rồi bị hắt hơi ra. Ai chặn?', 'Germ-laden dust sticks in nose slime and is sneezed out. Who stopped it?'), q('Rào này có sẵn từ lúc sinh ra.', 'This barrier is there from birth.'))
  ];
  var MEET = [q('Nhanh, mạnh', 'Fast and strong'), q('Chậm, vì lần đầu', 'Slow, first time'), q('Đánh nhầm', 'Wrong target')];
  function meet(id, germ, met, answer, ask, why) { return { id: id, game: 'meet', germ: germ, met: met, opts: MEET, answer: answer, ask: ask, why: why }; }
  var MEETS = [
    meet('b1', 0, 1, 2, q('Hít phấn hoa là hắt hơi liên tục. Cơ thể đang làm gì?', 'Pollen sets off endless sneezing. What is the body doing?'), q('Phấn hoa vô hại, đó là dị ứng.', 'Pollen is harmless; this is allergy.')),
    meet('b2', 1, 1, 0, q('Đã từng mắc sởi, nay gặp lại virus sởi. Cơ thể phản ứng thế nào?', 'You once had measles and meet the virus again. How does the body respond?'), q('Virus bị dọn trước khi con kịp thấy mệt.', 'The virus is cleared before you feel ill.')),
    meet('b3', 1, 1, 0, q('Đã tiêm đủ mũi viêm gan B, nay dính virus đó. Cơ thể phản ứng thế nào?', 'You had all hepatitis B shots and now meet that virus. How does the body respond?'), q('Vaccine là buổi tập trước, không cần bệnh thật.', 'A vaccine is a rehearsal without the real illness.')),
    meet('b4', 1, 0, 1, q('Em bé chưa tiêm, lần đầu gặp virus thuỷ đậu. Cơ thể phản ứng thế nào?', 'An unvaccinated baby meets chickenpox for the first time. How does the body respond?'), q('Mất hơn một tuần mới đủ quân, nên em bé bệnh.', 'It takes over a week to raise an army, so the baby falls ill.')),
    meet('b5', 1, 0, 1, q('Một chủng cúm hoàn toàn mới lan tới. Cơ thể phản ứng thế nào?', 'A wholly new flu strain arrives. How does the body respond?'), q('Không ai có trí nhớ về nó, nên dễ thành đại dịch.', 'Nobody remembers it, so a pandemic can start.')),
    meet('b6', 0, 1, 2, q('Tiểu đường type 1: tế bào làm insulin của chính mình bị diệt. Cơ thể đang làm gì?', 'Type 1 diabetes: one’s own insulin cells are destroyed. What is the body doing?'), q('Đây là bệnh tự miễn, không phải do ăn nhiều đường.', 'This is autoimmune disease, not caused by eating sugar.'))
  ];
  var GAMES = [
    { id: 'guard', task: 'b11im-t1', name: q('Ai ra tay', 'Who acts'), rule: q('Hỏi: chặn mọi thứ hay nhắm riêng một loại? Mầm bệnh ở ngoài hay trong tế bào?', 'Ask: does it stop anything, or one kind only? Is the germ outside or inside a cell?'), cases: GUARDS },
    { id: 'meet', task: 'b11im-t2', name: q('Gặp lần mấy', 'Met before?'), rule: q('Hỏi: có phải mầm bệnh thật không? Đã gặp bao giờ chưa?', 'Ask: is it a real germ? Has the body met it before?'), cases: MEETS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function germ(x, y) { return path('M' + (x - 24) + ',' + y + ' H' + (x + 24) + ' M' + x + ',' + (y - 24) + ' V' + (y + 24) + ' M' + (x - 17) + ',' + (y - 17) + ' L' + (x + 17) + ',' + (y + 17) + ' M' + (x + 17) + ',' + (y - 17) + ' L' + (x - 17) + ',' + (y + 17), '#7c3aed', 5) + dot(x, y, 15, '#a78bfa'); }
  function wye(x, y) { return path('M' + x + ',' + (y + 26) + ' V' + y + ' L' + (x - 16) + ',' + (y - 18) + ' M' + x + ',' + y + ' L' + (x + 16) + ',' + (y - 18), '#0369a1', 8); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'guard') {
      if (!done) return s + (c.inside ? dot(110, 136, 62, '#fed7aa') : '') + germ(110, 136) + big(290, 160, '?', RED, 72);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) return s + germ(90, 136) + path('M200,40 V234', '#b45309', 26) + path('M126,136 H172 M160,124 L172,136 L160,148', INK, 6) + '</g>';
      if (n === 1) return s + germ(200, 136) + wye(130, 180) + wye(270, 180) + wye(200, 210) + '</g>';
      return s + dot(130, 136, 62, '#fed7aa') + germ(130, 136) + dot(290, 136, 46, '#fda4af') + path('M240,136 H206 M218,124 L206,136 L218,148', RED, 7) + '</g>';
    }
    s += path('M50,224 H360 M50,224 V40', INK, 5);
    if (!done) return s + big(205, 150, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) return s + path('M60,216 Q100,206 120,60 Q150,40 350,80', '#16a34a', 8) + '</g>';
    if (n === 1) return s + path('M60,216 H180 Q240,206 270,140 Q300,130 350,190', '#d97706', 8) + '</g>';
    return s + path('M150,80 L260,190 M260,80 L150,190', RED, 12) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-immunity-w', '.b11im .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11im .wk-seg{flex-wrap:wrap}.b11im .wk-seg button{min-height:46px;min-width:48px}.b11im .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11im'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, GUARDS: GUARDS, MEETS: MEETS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-immunity/guard-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
