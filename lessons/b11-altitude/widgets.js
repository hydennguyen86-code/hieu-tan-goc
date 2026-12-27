/* Widget for b11-altitude: (1) how a newcomer copes at each height; (2) up, rest or down.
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
  /** air game: h = height in metres, how the body copes with staying there. act game: lv 1 = fine, 2 = stop and rest, 3 = go down now. */
  function found(c) { return c.game === 'air' ? (c.h < 2500 ? 0 : c.h < 7500 ? 1 : 2) : c.lv - 1; }
  var AIR = [q('Khoẻ như thường', 'Fine as usual'), q('Dễ say độ cao', 'May get altitude sick'), q('Rất khó sống sót', 'Very hard to survive')];
  function g1(id, h, answer, vi, e, why) { return { id: id, game: 'air', h: h, opts: AIR, answer: answer, ask: q(vi, e), why: why }; }
  var AIRS = [
    g1('a1', 1500, 0, 'Lên Đà Lạt chơi', 'A trip to Da Lat', q('Cao vừa phải, người khoẻ ít khi thấy gì.', 'Moderate height; healthy people rarely notice.')),
    g1('a2', 8849, 2, 'Trên đỉnh Everest', 'On the summit of Everest', q('Áp suất chỉ còn chừng một phần ba.', 'The pressure is about a third of that at sea level.')),
    g1('a3', 10700, 2, 'Ngoài vỏ máy bay đang bay đường dài', 'Outside the hull of a long-haul plane', q('Vì vậy trong khoang phải bơm thêm khí.', 'That is why the cabin is pumped up.')),
    g1('a4', 3650, 1, 'Bay thẳng tới Lhasa rồi ngủ lại', 'Flying straight to Lhasa and staying the night', q('Lên quá nhanh, cơ thể chưa kịp quen.', 'Too fast for the body to adjust.')),
    g1('a5', 3143, 1, 'Ngủ đêm gần đỉnh Fansipan', 'Sleeping near the top of Fansipan', q('Đã qua mức hay gây nhức đầu.', 'Above the height where headaches often start.')),
    g1('a6', 5, 0, 'Trên bãi biển', 'On a beach', q('Áp suất ở đây là đầy đủ.', 'Here the pressure is at its full value.'))
  ];
  var ACT = [q('Đi tiếp, chậm thôi', 'Go on, slowly'), q('Nghỉ, chưa lên nữa', 'Rest, no higher yet'), q('Xuống thấp ngay', 'Go down now')];
  function g2(id, lv, answer, vi, e, why) { return { id: id, game: 'act', lv: lv, opts: ACT, answer: answer, ask: q(vi, e), why: why }; }
  var ACTS = [
    g2('b1', 3, 2, 'Đi loạng choạng, nói lẫn', 'Staggering and talking nonsense', q('Não đang sưng. Đây là cấp cứu.', 'The brain is swelling. This is an emergency.')),
    g2('b2', 1, 0, 'Thở nhanh lúc leo, nghỉ một chút thì hết', 'Breathing fast on the climb, settled after a rest', q('Cơ thể đang bù lại, như vậy là thường.', 'The body is making up for it; that is normal.')),
    g2('b3', 1, 0, 'Ăn ngon, ngủ được, đầu không nhức', 'Eating and sleeping well, no headache', q('Đã quen dần với độ cao này.', 'Getting used to this height.')),
    g2('b4', 2, 1, 'Nhức đầu và hơi buồn nôn', 'A headache and slight nausea', q('Dấu hiệu say độ cao nhẹ. Nặng thêm thì phải xuống.', 'Mild altitude sickness. If it gets worse, go down.')),
    g2('b5', 2, 1, 'Nhức đầu, chán ăn, trằn trọc cả đêm', 'Headache, no appetite, awake all night', q('Nghỉ tại chỗ, báo cho người dẫn đoàn.', 'Rest where you are and tell the guide.')),
    g2('b6', 3, 2, 'Nằm yên vẫn thở dốc, ho hoài', 'Gasping even when lying still, coughing on and on', q('Phổi đang ứ nước. Cần đi cấp cứu.', 'The lungs are filling with fluid. Get emergency help.'))
  ];
  var GAMES = [
    { id: 'air', task: 'b11as-t1', name: q('Ở đây có sao không', 'How is it up here'), rule: q('Người vừa tới đây sẽ ra sao?', 'How does a newcomer do here?'), cases: AIRS },
    { id: 'act', task: 'b11as-t2', name: q('Lên, nghỉ hay xuống', 'Up, rest or down'), rule: q('Đang ở trại trên núi cao. Nên làm gì?', 'You are at a high mountain camp. What now?'), cases: ACTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', n = found(c), i, k;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'air') {
      k = [24, 12, 5][n];
      for (i = 0; i < k; i++) s += '<circle cx="' + (60 + (i % 6) * 56) + '" cy="' + (50 + Math.floor(i / 6) * 56) + '" r="13" fill="' + BLUE + '"/>';
      return s + '</g>';
    }
    s += '<path d="M40,250 L200,60 L360,250 Z" fill="#94a3b8"/><path d="M160,108 L200,60 L240,108 Z" fill="#fff"/>';
    if (n === 0) return s + path('M130,220 L190,150 M160,152 L192,148 L190,180', GREEN, 10) + '</g>';
    if (n === 1) return s + '<rect x="164" y="150" width="24" height="70" rx="4" fill="' + ORANGE + '"/><rect x="212" y="150" width="24" height="70" rx="4" fill="' + ORANGE + '"/></g>';
    return s + path('M200,130 V220 M172,192 L200,222 L228,192', RED, 12) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-altitude-w', '.b11as .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11as .wk-seg{flex-wrap:wrap}.b11as .wk-seg button{min-height:46px;min-width:48px}.b11as .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11as'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, AIRS: AIRS, ACTS: ACTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-altitude/thin-air', mount);
})(typeof window !== 'undefined' ? window : globalThis);
