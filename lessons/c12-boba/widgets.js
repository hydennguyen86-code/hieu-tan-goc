/* Widget for c12-boba: (1) raw, freshly cooked or hardened starch; (2) what slows, speeds or undoes hardening.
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
  /** stage game: stage 0 raw, 1 just gelatinised, 2 retrograded. help game: eff -1 slows hardening, 1 speeds it, 2 softens again. */
  function found(c) { return c.game === 'stage' ? c.stage : (c.eff < 0 ? 0 : c.eff === 1 ? 1 : 2); }
  var STAGE = [q('Còn sống', 'Still raw'), q('Vừa nấu xong, dẻo trong', 'Freshly cooked, soft and clear'), q('Đã nguội cứng lại', 'Cooled and gone hard')];
  function g1(id, stage, answer, vi, e, why) { return { id: id, game: 'stage', stage: stage, opts: STAGE, answer: answer, ask: q(vi, e), why: why }; }
  var STAGES = [
    g1('a1', 0, 0, 'Bột năng trắng trong bịch', 'White tapioca flour in its bag', q('Các chuỗi còn cuộn chặt trong từng hạt nhỏ.', 'The chains are still packed tight in tiny grains.')),
    g1('a2', 2, 2, 'Cơm để tủ lạnh qua đêm, hột rời', 'Rice from the fridge next day, grains apart', q('Hột cơm đục và cứng hơn lúc mới nấu.', 'The grains are cloudier and firmer than when fresh.')),
    g1('a3', 2, 2, 'Ruột bánh mì hôm qua, bẻ thấy cứng', 'Yesterday’s bread, stiff inside', q('Bánh mì cũng là tinh bột đã nấu chín.', 'Bread is cooked starch too.')),
    g1('a4', 1, 1, 'Nồi chè vừa sệt lại, bóng lên', 'A sweet soup that has just thickened and turned glossy', q('Nước đã nằm trong lưới của các chuỗi.', 'The water now sits in a net of chains.')),
    g1('a5', 1, 1, 'Bánh canh mới vớt, còn trong', 'Rice-cake noodles just lifted out, still clear', q('Độ trong là dấu hiệu hạt tinh bột đã bung.', 'Clearness shows that the grains have burst open.')),
    g1('a6', 0, 0, 'Hạt gạo trong lu', 'Rice grains in the jar', q('Cắn thử thì cứng và không dẻo.', 'Bite one: hard, with no chew.'))
  ];
  var HELP = [q('Lâu cứng hơn', 'Slower to harden'), q('Mau cứng hơn', 'Quicker to harden'), q('Mềm trở lại', 'Soft again')];
  function g2(id, eff, answer, vi, e, why) { return { id: id, game: 'help', eff: eff, opts: HELP, answer: answer, ask: q(vi, e), why: why }; }
  var HELPS = [
    g2('b1', 2, 2, 'Hấp lại cái bánh bao nguội', 'Steam a cold bun again', q('Hơi nóng gỡ các chuỗi ra, nước lại chen vào.', 'Hot steam pulls the chains apart and water slips back in.')),
    g2('b2', -1, 0, 'Ngâm trân châu trong nước đường', 'Keep the pearls in sugar syrup', q('Đường giữ nước và chen giữa các chuỗi.', 'Sugar holds water and gets between the chains.')),
    g2('b3', -1, 0, 'Nhào thêm chút dầu vào bột bánh', 'Knead a little oil into the dough', q('Chất béo bám vào chuỗi, làm chúng khó xếp khít.', 'Fat clings to the chains and spoils neat stacking.')),
    g2('b4', 1, 1, 'Để tô bánh canh dư vào ngăn mát', 'Put leftover noodles in the fridge', q('Lạnh mà chưa đông đá là lúc chuỗi xếp nhanh nhất.', 'Cold but not frozen is when chains stack fastest.')),
    g2('b5', 1, 1, 'Để ổ bánh mì vào ngăn mát', 'Put a loaf in the fridge', q('Ngăn mát chống mốc, nhưng làm ruột bánh mau cứng.', 'The fridge fights mould, yet stiffens the crumb.')),
    g2('b6', 2, 2, 'Luộc lại miếng bánh chưng đã cứng', 'Boil a hardened slice of Tet rice cake again', q('Nếp nóng lên là dẻo như cũ.', 'Hot again, the sticky rice turns chewy.'))
  ];
  var GAMES = [
    { id: 'stage', task: 'c12bt-t1', name: q('Đang ở bước nào', 'Which stage is it'), rule: q('Tinh bột trong món này đang ra sao?', 'What state is the starch in?'), cases: STAGES },
    { id: 'help', task: 'c12bt-t2', name: q('Làm vậy thì sao', 'What does this do'), rule: q('So với để yên trên bàn, món này sẽ thế nào?', 'Compared with leaving it on the table, what happens?'), cases: HELPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'stage') {
      if (n === 0) return s + '<circle cx="200" cy="138" r="80" fill="#fff" stroke="' + INK + '" stroke-width="9"/>' + path('M156,120 H244 M150,138 H250 M156,156 H244', BLUE, 9) + '</g>';
      if (n === 1) { s += path('M50,90 Q110,30 160,100 Q210,170 260,90 Q300,40 350,100 M50,190 Q100,130 160,190 Q220,240 270,180 Q310,140 350,200', BLUE, 9); [[110, 128], [200, 70], [214, 196], [306, 150], [70, 144]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12" fill="#7dd3fc" stroke="' + INK + '" stroke-width="4"/>'; }); return s + '</g>'; }
      for (i = 0; i < 5; i++) s += path('M80,' + (86 + i * 26) + ' H290', BLUE, 9);
      [[326, 100], [340, 140], [322, 178], [52, 120], [52, 164]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12" fill="#7dd3fc" stroke="' + INK + '" stroke-width="4"/>'; });
      return s + '</g>';
    }
    if (n < 2) s += '<circle cx="200" cy="138" r="82" fill="#fff" stroke="' + (n ? RED : GREEN) + '" stroke-width="12"/>' + (n ? path('M200,138 L252,104 M200,138 V74 M130,30 L108,14 M270,30 L292,14', INK, 10) : path('M200,138 H226 M200,138 V98', INK, 10));
    if (n === 2) s += '<ellipse cx="200" cy="196" rx="110" ry="40" fill="#fff" stroke="' + INK + '" stroke-width="9"/>' + path('M150,134 Q134,108 150,84 Q166,60 150,36 M200,134 Q184,108 200,84 Q216,60 200,36 M250,134 Q234,108 250,84 Q266,60 250,36', ORANGE, 9);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-boba-w', '.c12bt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12bt .wk-seg{flex-wrap:wrap}.c12bt .wk-seg button{min-height:46px;min-width:48px}.c12bt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12bt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STAGES: STAGES, HELPS: HELPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-boba/pearl-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
