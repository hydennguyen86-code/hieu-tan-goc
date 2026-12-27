/* Widget for b12-ecofactors: (1) non-living, living or human factor; (2) tolerance band on a temperature scale.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** kind game: living or not, and whether people cause it. range game: approximate limits in degrees; best band, weak band, or beyond the limits. */
  function sort(c) { return c.people ? 2 : c.living ? 1 : 0; }
  function state(c) { var s = SP[c.sp]; return c.t < s.lo || c.t > s.hi ? 0 : c.t >= s.a && c.t <= s.b ? 2 : 1; }
  function found(c) { return c.game === 'kind' ? sort(c) : state(c); }
  var SP = { coral: { lo: 18, a: 23, b: 29, hi: 32, min: 12, max: 38 }, rice: { lo: 12, a: 25, b: 32, hi: 40, min: 2, max: 46 }, lettuce: { lo: 2, a: 14, b: 20, hi: 30, min: -4, max: 36 } };
  var KT = [q('Vô sinh', 'Non-living'), q('Sinh vật khác', 'Other living things'), q('Con người', 'People')];
  function o(id, living, people, v, e, answer, why) { return { id: id, game: 'kind', living: living, people: people, opts: KT, answer: answer, ask: q(v + '. Nhóm nào?', e + '. Which group?'), why: why }; }
  var KINDS = [
    o('a1', false, false, 'Sương muối một đêm làm cháy lá khoai tây', 'One night of frost burns the potato leaves', 0, q('Cái lạnh không phải vật sống.', 'Cold is not a living thing.')),
    o('a2', false, true, 'Đèn khách sạn ven biển làm rùa con bò lạc hướng', 'Seaside hotel lights send baby turtles the wrong way', 2, q('Người thắp đèn, rùa lạc đường.', 'People light the lamps; turtles lose their way.')),
    o('a3', false, true, 'Thuốc trừ sâu trôi xuống ao, cá chết', 'Pesticide washes into a pond and fish die', 2, q('Thuốc do người phun ra.', 'People sprayed it.')),
    o('a4', true, false, 'Dây tơ hồng quấn cành, hút nhựa cây', 'Dodder winds round a branch and sucks its sap', 1, q('Một cây sống bám vào cây khác.', 'One plant living off another.')),
    o('a5', true, false, 'Rận bám trong lông chó để hút máu', 'Lice hide in a dog’s coat and suck blood', 1, q('Rận là vật sống, chó là chỗ ở của nó.', 'Lice are alive and the dog is their home.')),
    o('a6', false, false, 'Đất phèn chua làm rễ lúa ngắn và đen', 'Sour acid soil leaves rice roots short and black', 0, q('Độ chua của đất là nhân tố vô sinh.', 'Soil acidity is a non-living factor.'))
  ];
  var RT = [q('Không sống nổi', 'Cannot survive'), q('Sống được, yếu', 'Alive but weak'), q('Khoẻ nhất', 'At its best')];
  function r(id, sp, t, v, e, answer, why) { return { id: id, game: 'range', sp: sp, t: t, opts: RT, answer: answer, ask: q(v + ' ở ' + t + ' °C lâu ngày. Nó ra sao?', e + ' kept at ' + t + ' °C for long. How is it?'), why: why }; }
  var RANGES = [
    r('b1', 'coral', 26, 'San hô', 'Coral', 2, q('Nằm giữa khoảng thuận lợi.', 'It is inside the best band.')),
    r('b2', 'coral', 35, 'San hô', 'Coral', 0, q('Vượt giới hạn trên.', 'Beyond the upper limit.')),
    r('b3', 'rice', 6, 'Lúa', 'Rice', 0, q('Dưới giới hạn dưới, mạ chết rét.', 'Below the lower limit; seedlings die of cold.')),
    r('b4', 'lettuce', 26, 'Xà lách', 'Lettuce', 1, q('Nóng quá mức thích, lá dễ đắng.', 'Warmer than it likes; the leaves turn bitter.')),
    r('b5', 'rice', 37, 'Lúa', 'Rice', 1, q('Chưa chết nhưng dễ lép hạt.', 'Not dead, but many grains stay empty.')),
    r('b6', 'lettuce', 17, 'Xà lách', 'Lettuce', 2, q('Xà lách ưa trời mát.', 'Lettuce likes it cool.'))
  ];
  var GAMES = [
    { id: 'kind', task: 'b12ec-t1', name: q('Nhân tố nào', 'Which factor'), rule: q('Thứ gây ra chuyện ấy có sống không? Có phải do người làm ra không?', 'Is the cause alive? Did people make it happen?'), cases: KINDS },
    { id: 'range', task: 'b12ec-t2', name: q('Nóng lạnh', 'Hot and cold'), rule: q('Xanh là khoảng thuận lợi, vàng là khoảng chống chịu, ngoài hai đầu là chết. Số liệu gần đúng.', 'Green is the best band, yellow is hard to bear, beyond both ends is death. Figures are approximate.'), cases: RANGES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function box(x, w, c) { return '<rect x="' + x + '" y="128" width="' + w + '" height="44" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), S, X, t;
    if (c.game === 'range') {
      S = SP[c.sp]; X = function (v) { return Math.round(36 + (v - S.min) / (S.max - S.min) * 328); };
      s += box(36, X(S.lo) - 36, '#cbd5e1') + box(X(S.lo), X(S.a) - X(S.lo), '#fde68a') + box(X(S.a), X(S.b) - X(S.a), '#86efac') + box(X(S.b), X(S.hi) - X(S.b), '#fde68a') + box(X(S.hi), 364 - X(S.hi), '#cbd5e1');
      s += [S.lo, S.a, S.b, S.hi].map(function (v) { return path('M' + X(v) + ',172 V186', INK, 3) + big(X(v), 216, String(v), INK, 24); }).join('');
      if (!done) return s + big(200, 92, '?', RED, 56);
      t = X(c.t);
      return s + '<g class="found" data-n="' + n + '">' + path('M' + t + ',84 V122 M' + (t - 12) + ',110 L' + t + ',122 L' + (t + 12) + ',110', RED, 7) + big(t, 70, String(c.t), RED, 28) + '</g>';
    }
    s += path('M80,214 V120 M80,160 Q58,158 52,134 M80,146 Q102,144 108,120', GREEN, 9) + dot(80, 104, 20, '#facc15') + path('M40,216 H120', '#92400e', 8);
    if (!done) return s + big(270, 180, '?', RED, 84);
    s += path('M190,150 H142 M156,136 L142,150 L156,164', INK, 6) + '<g class="found" data-n="' + n + '">';
    if (n === 0) s += dot(270, 104, 28, '#facc15') + path('M270,58 V66 M270,142 V150 M224,104 H232 M308,104 H316', ORANGE, 6) + '<path d="M230,190 Q250,156 270,190 Q290,224 310,190" fill="none" stroke="' + BLUE + '" stroke-width="8"/>';
    else if (n === 1) s += '<ellipse cx="270" cy="150" rx="42" ry="26" fill="#a78bfa" stroke="' + INK + '" stroke-width="4"/>' + dot(318, 142, 15, '#a78bfa') + path('M244,172 L232,196 M270,176 V202 M296,172 L308,196 M326,130 L340,114', INK, 5);
    else s += dot(270, 88, 24, '#fcd9b6') + path('M270,114 V176 M236,138 H304 M270,176 L248,222 M270,176 L292,222', INK, 9);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-ecofactors-w', '.b12ec .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12ec .wk-seg{flex-wrap:wrap}.b12ec .wk-seg button{min-height:46px;min-width:48px}.b12ec .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12ec'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, KINDS: KINDS, RANGES: RANGES, sort: sort, state: state, SP: SP, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-ecofactors/range-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
