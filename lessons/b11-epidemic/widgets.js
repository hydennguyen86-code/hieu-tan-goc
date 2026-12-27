/* Widget for b11-epidemic: (1) by which route a disease spreads; (2) whether an outbreak grows, stays level or dies out.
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
  /** route game: 0 breath, 1 food and water, 2 a biting carrier. trend game: R = people met x chance of passing it on; compare with 1. */
  var WAY = { air: 0, food: 1, bite: 2 };
  function rOf(c) { return c.meet * c.chance / 100; }
  function trend(c) { var r = rOf(c); return Math.abs(r - 1) < 1e-9 ? 1 : r < 1 ? 0 : 2; }
  function found(c) { return c.game === 'route' ? WAY[c.way] : trend(c); }
  var RT = [q('Qua hơi thở, giọt bắn', 'Breath and droplets'), q('Qua ăn uống', 'Food and water'), q('Qua con vật đốt', 'A biting animal')];
  function r1x(id, way, v, e, answer, why) { return { id: id, game: 'route', way: way, opts: RT, answer: answer, ask: q(v, e), why: why }; }
  var ROUTES = [
    r1x('a1', 'air', 'Cúm mùa: cả tổ ngồi gần nhau lần lượt nghỉ học.', 'Seasonal flu: one by one, pupils sitting close together stay home.', 0, q('Ho, hắt hơi, nói chuyện đều bắn ra giọt li ti.', 'Coughs, sneezes and talk all throw out tiny drops.')),
    r1x('a2', 'bite', 'Sốt xuất huyết: tăng mạnh sau mùa mưa, quanh nhà nhiều nước đọng.', 'Dengue: it jumps after the rains, where water stands round houses.', 2, q('Muỗi vằn đẻ trứng ở nước đọng.', 'Aedes mosquitoes lay eggs in standing water.')),
    r1x('a3', 'bite', 'Sốt rét: người đi rừng ngủ không mắc màn hay bị.', 'Malaria: forest workers who sleep without nets often get it.', 2, q('Muỗi Anopheles đốt ban đêm.', 'Anopheles mosquitoes bite at night.')),
    r1x('a4', 'food', 'Tả: những nhà múc chung một cái giếng cùng tiêu chảy dữ dội.', 'Cholera: homes sharing one well all have violent diarrhoea.', 1, q('Phân người bệnh lọt vào nguồn nước.', 'Waste from the sick got into the water.')),
    r1x('a5', 'food', 'Viêm gan A: nhiều người ăn sò sống ở cùng một quán rồi vàng da.', 'Hepatitis A: many ate raw clams at one place, then turned yellow.', 1, q('Sò lọc nước bẩn nên giữ virus lại.', 'Clams filter dirty water and keep the virus.')),
    r1x('a6', 'air', 'Sởi: chỉ cần ở chung phòng, chẳng chạm vào nhau cũng nhiễm.', 'Measles: sharing a room is enough, with no touching at all.', 0, q('Virus sởi lơ lửng trong phòng tới hai giờ.', 'Measles virus can hang in a room for up to two hours.'))
  ];
  var TT = [q('Tắt dần', 'It dies out'), q('Đi ngang', 'It stays level'), q('Lớn lên', 'It grows')];
  function t1(id, meet, chance, answer, why) { return { id: id, game: 'trend', meet: meet, chance: chance, opts: TT, answer: answer, ask: q('Mỗi người bệnh gặp ' + meet + ' người, mỗi người có ' + chance + '% khả năng nhiễm. Dịch sẽ thế nào?', 'Each patient meets ' + meet + ' people, and each has a ' + chance + '% chance of catching it. What will the outbreak do?'), why: why }; }
  var TRENDS = [
    t1('b1', 10, 30, 2, q('Mỗi người lây cho ba người.', 'Each one passes it to three.')),
    t1('b2', 5, 10, 0, q('Hai người bệnh mới lây được một người.', 'It takes two patients to infect one.')),
    t1('b3', 10, 8, 0, q('Chưa tới một người cho mỗi ca.', 'Less than one for each case.')),
    t1('b4', 10, 10, 1, q('Đúng một người thay cho một người.', 'Exactly one replaces one.')),
    t1('b5', 4, 25, 1, q('Gặp ít mà dễ nhiễm: 4 × 25% vẫn vừa đúng một.', 'Few meetings but easy to catch: 4 × 25% is still just one.')),
    t1('b6', 30, 10, 2, q('Khả năng như câu 4, nhưng gặp quá nhiều người.', 'The same chance as case 4, but far too many meetings.'))
  ];
  var GAMES = [
    { id: 'route', task: 'b11ep-t1', name: q('Lây đường nào', 'How it spreads'), rule: q('Nhìn xem những người bệnh có chung điều gì.', 'Look for what the patients have in common.'), cases: ROUTES },
    { id: 'trend', task: 'b11ep-t2', name: q('Dịch lớn hay tắt', 'Grow or fade'), rule: q('Lấy số người gặp nhân khả năng nhiễm, rồi so với 1.', 'Multiply people met by the chance, then compare with 1.'), cases: TRENDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function man(x, y, k, c) { return '<circle cx="' + x + '" cy="' + (y - 13 * k) + '" r="' + 9 * k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 14 * k) + ',' + (y + 20 * k) + ' Q' + (x - 14 * k) + ',' + y + ' ' + x + ',' + y + ' Q' + (x + 14 * k) + ',' + y + ' ' + (x + 14 * k) + ',' + (y + 20 * k) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, j;
    if (c.game === 'route') {
      s += man(76, 130, 2, '#fca5a5') + man(324, 130, 2, '#e2e8f0');
      if (!done) return s + big(200, 164, '?', RED, 96);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += [[134, 104], [160, 86], [166, 118], [196, 100], [226, 84], [232, 116], [262, 102]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }).join('');
      else if (n === 1) s += '<path d="M158,92 H242 L232,186 H168 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + path('M165,122 H235', BLUE, 7) + [[184, 146], [212, 152], [196, 170]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#22c55e" stroke="' + INK + '" stroke-width="2"/>'; }).join('');
      else s += '<ellipse cx="186" cy="104" rx="15" ry="32" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/><ellipse cx="212" cy="100" rx="15" ry="32" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/><rect x="150" y="128" width="78" height="15" rx="7" fill="#334155"/><circle cx="238" cy="135" r="11" fill="#334155"/>' + path('M248,139 L276,154 M168,143 L156,184 M188,143 L184,188 M208,143 L216,184', INK, 4);
      return s + '</g>';
    }
    if (!done) return s + man(200, 60, 1.6, '#fca5a5') + big(200, 214, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    [[4, 2, 1], [2, 2, 2], [1, 3, 8]][n].forEach(function (m, row) { for (i = 0; i < m; i++) { j = 200 + (i - (m - 1) / 2) * 46; s += man(j, 54 + row * 82, 1.1, '#fca5a5'); } });
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-epidemic-w', '.b11ep .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11ep .wk-seg{flex-wrap:wrap}.b11ep .wk-seg button{min-height:46px;min-width:48px}.b11ep .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11ep'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ROUTES: ROUTES, TRENDS: TRENDS, rOf: rOf, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-epidemic/outbreak-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
