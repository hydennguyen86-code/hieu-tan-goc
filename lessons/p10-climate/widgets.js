/* Widget for p10-climate: (1) energy in against energy out decides warming; (2) kinds of energy source.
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
  /** balance game: energy taken in against energy sent out, watts for each square metre. source game: 0 renewable but comes and goes, 1 renewable and ready on demand, 2 fossil. */
  var SRC = { gust: 0, store: 1, fossil: 2 };
  function balance(c) { return c.into > c.out ? 0 : c.into < c.out ? 1 : 2; }
  function found(c) { return c.game === 'balance' ? balance(c) : SRC[c.src]; }
  var BT = [q('Nóng lên', 'It warms'), q('Nguội đi', 'It cools'), q('Giữ nguyên', 'No change')];
  function b1x(id, into, out, answer, v, e, why) { return { id: id, game: 'balance', into: into, out: out, opts: BT, answer: answer, ask: q(v + ' Vào ' + into + ' W, ra ' + out + ' W.', e + ' In ' + into + ' W, out ' + out + ' W.'), why: why }; }
  var BALANCES = [
    b1x('a1', 240, 237, 0, 'Khí nhà kính tăng, nhiệt thoát ra khó hơn.', 'Greenhouse gases rise and heat leaves less easily.', q('Mỗi mét vuông giữ lại thêm 3 W, suốt ngày đêm.', 'Each square metre keeps 3 W more, day and night.')),
    b1x('a2', 240, 240, 2, 'Khí quyển không đổi suốt nhiều năm.', 'The air has not changed for many years.', q('Nhận bao nhiêu trả bấy nhiêu.', 'As much goes out as comes in.')),
    b1x('a3', 225, 225, 2, 'Nắng yếu hơn trước, nhưng mặt đất cũng đã nguội xong.', 'Sunlight is weaker than before, but the ground has finished cooling.', q('Đã lạnh hơn xưa, nhưng giờ thì cân bằng.', 'It is colder than it was, but now in balance.')),
    b1x('a4', 236, 240, 1, 'Núi lửa lớn phun, bụi trên cao che bớt nắng.', 'A big volcano erupts and high dust shades the Sun.', q('Vụ Pinatubo năm 1991 làm Trái Đất mát đi chừng nửa độ, trong khoảng một hai năm.', 'Pinatubo in 1991 cooled the Earth by about half a degree for a year or two.')),
    b1x('a5', 0, 90, 1, 'Sa mạc ban đêm, trời quang.', 'A desert at night under a clear sky.', q('Không có nắng mà nhiệt cứ bay đi.', 'No sunlight, and heat keeps leaving.')),
    b1x('a6', 243, 240, 0, 'Băng trắng tan, lộ ra biển sẫm màu.', 'White ice melts and shows the dark sea.', q('Màu sẫm hấp thụ nhiều nắng hơn.', 'Dark surfaces take in more sunlight.'))
  ];
  var ST = [q('Tái tạo, lúc có lúc không', 'Renewable, comes and goes'), q('Tái tạo, bật khi cần', 'Renewable, on demand'), q('Hoá thạch', 'Fossil')];
  function s1(id, src, answer, v, e, why) { return { id: id, game: 'source', src: src, opts: ST, answer: answer, ask: q(v, e), why: why }; }
  var SOURCES = [
    s1('b1', 'fossil', 2, 'Nhà máy điện đốt than.', 'A power station burning coal.', q('Than mất hàng trăm triệu năm mới thành.', 'Coal took hundreds of millions of years to form.')),
    s1('b2', 'gust', 0, 'Tấm pin mặt trời trên mái nhà.', 'Solar panels on a roof.', q('Đêm xuống là nghỉ.', 'It rests at night.')),
    s1('b3', 'gust', 0, 'Tua-bin gió ngoài biển Bạc Liêu.', 'Wind turbines off the coast of Bac Lieu.', q('Lặng gió thì cánh đứng yên.', 'With no wind the blades stand still.')),
    s1('b4', 'store', 1, 'Thuỷ điện có hồ chứa đầy nước.', 'Hydropower with a full reservoir.', q('Mở cửa xả là có điện, miễn hồ còn nước.', 'Open the gates and there is power, while water lasts.')),
    s1('b5', 'store', 1, 'Lò hơi đốt trấu của nhà máy xay lúa.', 'A rice mill boiler burning husks.', q('Trấu chất kho được, mùa nào cũng có thêm.', 'Husks can be stored, and each harvest brings more.')),
    s1('b6', 'fossil', 2, 'Tua-bin chạy bằng khí đốt từ mỏ dưới biển.', 'A turbine run on gas from under the sea.', q('Ít khói hơn than nhưng vẫn thải CO₂ đã chôn từ xưa.', 'Less smoke than coal, yet it still frees long-buried CO₂.'))
  ];
  var GAMES = [
    { id: 'balance', task: 'p10cl2-t1', name: q('Cân năng lượng', 'Energy balance'), rule: q('So năng lượng vào với năng lượng ra trên mỗi mét vuông.', 'Compare energy in with energy out for each square metre.'), cases: BALANCES },
    { id: 'source', task: 'p10cl2-t2', name: q('Nguồn nào đây', 'Which kind of source'), rule: q('Có tự đầy lại trong đời người không? Có bật được lúc mình cần không?', 'Does it refill within a lifetime? Can we switch it on when needed?'), cases: SOURCES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function sun(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', n = found(c);
    if (c.game === 'balance') {
      s += '<path d="M0,214 Q200,186 400,214 V274 H0 Z" fill="#86efac" stroke="' + INK + '" stroke-width="4"/>' + (c.into ? sun(56, 50, 26) : '');
      if (!done) return s + big(200, 158, '?', RED, 100);
      s += '<g class="found" data-n="' + n + '">';
      if (c.into) s += path('M120,56 V178 M104,160 L120,178 L136,160', '#f59e0b', n === 1 ? 9 : 15);
      s += path('M280,182 V60 M264,78 L280,60 L296,78', RED, n === 0 ? 9 : 15);
      s += n === 2 ? path('M184,108 H216 M184,130 H216', INK, 8) : n === 0 ? path('M200,150 V90 M184,108 L200,90 L216,108', RED, 10) : path('M200,90 V150 M184,132 L200,150 L216,132', BLUE, 10);
      return s + '</g>';
    }
    if (!done) return s + big(200, 176, '?', RED, 110);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += sun(86, 70, 28) + '<path d="M40,206 L70,140 H168 L138,206 Z" fill="#1d4ed8" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + path('M55,173 H153 M104,140 L88,206', '#e0f2fe', 3) + path('M292,236 V112', '#64748b', 9) + path('M292,112 V46 M292,112 L236,146 M292,112 L348,146', INK, 9) + '<circle cx="292" cy="112" r="9" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    else if (c.id === 'b5') s += '<path d="M36,232 Q100,120 170,232 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + path('M70,210 L82,204 M100,190 L112,184 M112,214 L126,210', '#92400e', 5) + path('M182,206 H214 M202,194 L214,206 L202,218', INK, 6) + '<rect x="226" y="104" width="122" height="130" rx="10" fill="#94a3b8" stroke="' + INK + '" stroke-width="5"/><path d="M287,146 Q322,186 310,214 H264 Q252,186 287,146 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="4"/>' + path('M262,90 Q250,70 262,50 M310,90 Q298,70 310,50', '#64748b', 6);
    else if (n === 1) s += '<path d="M30,96 H190 V236 H30 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="4"/><path d="M190,62 H222 L262,236 H190 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + path('M268,226 Q318,196 374,226', BLUE, 9);
    else s += '<path d="M60,236 V134 H224 V236 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="5"/><path d="M244,236 L254,84 H290 L300,236 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><circle cx="286" cy="58" r="17" fill="#475569"/><circle cx="314" cy="44" r="22" fill="#475569"/><circle cx="350" cy="36" r="19" fill="#475569"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-climate-w', '.p10cl2 .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10cl2 .wk-seg{flex-wrap:wrap}.p10cl2 .wk-seg button{min-height:46px;min-width:48px}.p10cl2 .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10cl2'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BALANCES: BALANCES, SOURCES: SOURCES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-climate/balance-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
