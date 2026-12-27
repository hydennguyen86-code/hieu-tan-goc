/* Widget for b11-digestion: (1) digestion in a cell, a sac or a tube; (2) reading a diet from the gut.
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
  /** Where does digestion happen, and what does a gut suit? */
  function found(c) {
    if (c.game === 'where') return !c.gut ? 0 : c.holes === 1 ? 1 : 2;
    return c.long && c.stomachs === 4 ? 2 : c.long ? 1 : 0;
  }
  var WHERE = [q('Trong một tế bào', 'Inside one cell'), q('Túi một lỗ', 'A sac with one hole'), q('Ống hai đầu', 'A tube with two ends')];
  function where(id, gut, holes, answer, ask, why) { return { id: id, game: 'where', gut: gut, holes: holes, opts: WHERE, answer: answer, ask: ask, why: why }; }
  var WHERES = [
    where('a1', 0, 0, 0, q('Trùng giày bọc vi khuẩn vào một bọng nhỏ. Nó tiêu hoá ở đâu?', 'A paramecium wraps bacteria in a tiny bubble. Where does it digest?'), q('Enzyme từ lysosome đổ vào bọng ấy.', 'Lysosome enzymes pour into that bubble.')),
    where('a2', 1, 2, 2, q('Giun đất nuốt đất ở đầu, thải ra ở đuôi. Nó tiêu hoá ở đâu?', 'An earthworm swallows soil at the head and passes it out at the tail. Where does it digest?'), q('Thức ăn đi một chiều, mỗi đoạn lo một việc.', 'Food goes one way and each section has a job.')),
    where('a3', 1, 2, 2, q('Châu chấu có miệng, diều, dạ dày, ruột, hậu môn. Nó tiêu hoá ở đâu?', 'A grasshopper has a mouth, crop, stomach, gut and anus. Where does it digest?'), q('Diều là chỗ chứa tạm, nhờ đó ăn nhanh rồi trốn.', 'The crop is a holding bag, so it can eat fast and hide.')),
    where('a4', 1, 1, 1, q('Thuỷ tức bắt con mồi, bã nhả ra lại đúng chỗ miệng. Nó tiêu hoá ở đâu?', 'A hydra catches prey and spits scraps back out of its mouth. Where does it digest?'), q('Enzyme tiết vào túi, rồi tế bào thành túi tiêu hoá tiếp.', 'Enzymes enter the sac, then the wall cells finish the job.')),
    where('a5', 1, 1, 1, q('Sứa ăn cá nhỏ, chỉ có một lỗ vừa ăn vừa thải. Nó tiêu hoá ở đâu?', 'A jellyfish eats small fish and has one hole for eating and waste. Where does it digest?'), q('Chưa thải xong bữa trước thì khó ăn bữa sau.', 'Until one meal is cleared, the next is hard to take.')),
    where('a6', 0, 0, 0, q('Amip thò chân giả ôm lấy mảnh thức ăn. Nó tiêu hoá ở đâu?', 'An amoeba stretches out and hugs a scrap of food. Where does it digest?'), q('Mồi phải nhỏ hơn chính nó.', 'The meal must be smaller than itself.'))
  ];
  var DIET = [q('Ăn thịt', 'Meat eater'), q('Ăn cỏ, dạ dày đơn', 'Plant eater, one stomach'), q('Nhai lại', 'Cud chewer')];
  function diet(id, long, stomachs, answer, ask, why) { return { id: id, game: 'diet', long: long, stomachs: stomachs, opts: DIET, answer: answer, ask: ask, why: why }; }
  var DIETS = [
    diet('b1', 1, 4, 2, q('Ruột rất dài, dạ dày bốn ngăn. Con vật này ăn kiểu gì?', 'A very long gut and a four-part stomach. How does it eat?'), q('Trâu, bò, dê, cừu đều thế này.', 'Buffalo, cattle, goats and sheep are like this.')),
    diet('b2', 0, 1, 0, q('Răng nanh nhọn, ruột ngắn. Con vật này ăn kiểu gì?', 'Sharp canines and a short gut. How does it eat?'), q('Thịt dễ tiêu nên không cần ruột dài.', 'Meat digests easily, so a long gut is not needed.')),
    diet('b3', 0, 1, 0, q('Dạ dày to, chứa một bữa cho nhiều ngày, ruột ngắn. Con vật này ăn kiểu gì?', 'A big stomach holding days of food, and a short gut. How does it eat?'), q('Mồi không phải ngày nào cũng có.', 'Prey does not turn up every day.')),
    diet('b4', 1, 1, 1, q('Răng hàm phẳng, một dạ dày, manh tràng rất to. Con vật này ăn kiểu gì?', 'Flat molars, one stomach and a huge caecum. How does it eat?'), q('Ngựa nuôi vi khuẩn ở manh tràng.', 'A horse keeps its bacteria in the caecum.')),
    diet('b5', 1, 1, 1, q('Thỏ ăn lại viên phân mềm của mình. Nó thuộc kiểu nào?', 'A rabbit eats its own soft droppings. Which kind is it?'), q('Vi khuẩn làm việc sau ruột non, nên phải cho đi thêm một vòng.', 'Its bacteria work after the small intestine, so food needs a second trip.')),
    diet('b6', 1, 4, 2, q('Nuốt vội cỏ ngoài đồng, về chuồng ợ lên nhai tiếp. Con vật này thuộc kiểu nào?', 'It gulps grass in the field, then brings it up at home to chew again. Which kind is it?'), q('Ăn nhanh ngoài chỗ trống, nhai kĩ ở nơi an toàn.', 'Eat fast in the open, chew well where it is safe.'))
  ];
  var GAMES = [
    { id: 'where', task: 'b11dg-t1', name: q('Tiêu hoá ở đâu', 'Where it digests'), rule: q('Hỏi: có khoang tiêu hoá không? Khoang ấy có mấy lỗ?', 'Ask: is there a digestive space? How many openings has it?'), cases: WHERES },
    { id: 'diet', task: 'b11dg-t2', name: q('Ruột kể chuyện', 'What the gut tells'), rule: q('Hỏi: ruột dài hay ngắn? Dạ dày một hay bốn ngăn?', 'Ask: is the gut long or short? One stomach part or four?'), cases: DIETS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, d;
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'where') {
      if (n === 0) return s + '<ellipse cx="200" cy="136" rx="120" ry="76" fill="#fef3c7" stroke="' + INK + '" stroke-width="5"/>' + dot(150, 146, 18, '#a855f7') + '<circle cx="240" cy="126" r="30" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + dot(240, 126, 12, '#f97316') + '</g>';
      if (n === 1) return s + path('M170,40 V90 Q90,120 110,190 Q130,240 200,240 Q270,240 290,190 Q310,120 230,90 V40', INK, 8) + dot(200, 180, 20, '#f97316') + path('M186,66 V120 M176,108 L186,120 L196,108', GREEN, 5) + path('M216,120 V66 M206,78 L216,66 L226,78', '#a16207', 5) + '</g>';
      return s + path('M40,100 H360 M40,170 H360', INK, 8) + dot(100, 135, 18, '#f97316') + dot(200, 135, 12, '#f97316') + dot(280, 135, 6, '#a16207') + path('M310,135 H352 M338,122 L352,135 L338,148', GREEN, 6) + '</g>';
    }
    s += c.stomachs === 4 ? [0, 1, 2, 3].map(function (k) { return dot(56 + (k % 2) * 46, 112 + Math.floor(k / 2) * 46, 24, '#fca5a5'); }).join('') : '<ellipse cx="82" cy="136" rx="46" ry="36" fill="#fca5a5" stroke="' + INK + '" stroke-width="4"/>';
    d = 'M140,136 H166'; for (i = 0; i < (c.long ? 5 : 1); i += 1) d += ' V70 H' + (184 + 36 * i) + ' V200 H' + (202 + 36 * i);
    return s + path(d + ' V136 H376', '#be185d', 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-digestion-w', '.b11dg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11dg .wk-seg{flex-wrap:wrap}.b11dg .wk-seg button{min-height:46px;min-width:48px}.b11dg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11dg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WHERES: WHERES, DIETS: DIETS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-digestion/gut-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
