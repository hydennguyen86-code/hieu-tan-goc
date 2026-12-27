/* Widget for p11-gravity-field: (1) how strong gravity is on a planet; (2) what a sideways throw does.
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
  /** pull game: g on a planet compared with the Earth is M / r^2 (in Earth units). throw game: sideways speed from a very high peak, no air. */
  function gOf(c) { return c.M / (c.r * c.r); }
  function pull(c) { var g = gOf(c); return Math.abs(g - 1) < 1e-9 ? 2 : g > 1 ? 0 : 1; }
  function thrown(c) { return c.v >= 11.2 ? 2 : c.v >= 7.9 ? 1 : 0; }
  function found(c) { return c.game === 'pull' ? pull(c) : thrown(c); }
  var PT = [q('Mạnh hơn', 'Stronger'), q('Yếu hơn', 'Weaker'), q('Bằng nhau', 'The same')];
  function pcase(id, M, r, answer, ask, why) { return { id: id, game: 'pull', M: M, r: r, opts: PT, answer: answer, ask: ask, why: why }; }
  var PULLS = [
    pcase('a1', 3, 1, 0, q('Hành tinh to bằng Trái Đất nhưng nặng gấp 3. Đứng trên đó bị hút thế nào so với ở đây?', 'A planet as wide as the Earth but 3 times as heavy. How is the pull there, next to here?'), q('Cùng khoảng cách tới tâm, nặng hơn thì hút mạnh hơn.', 'Same distance to the centre, more mass, more pull.')),
    pcase('a2', 4, 2, 2, q('Hành tinh nặng gấp 4, bán kính gấp 2. Lực hút trên mặt so với ở đây?', 'A planet 4 times as heavy, with 2 times the radius. The pull on its surface, next to here?'), q('4 chia cho 2 × 2 là vừa hoà.', '4 divided by 2 × 2 comes out even.')),
    pcase('a3', 9, 3, 2, q('Hành tinh nặng gấp 9, bán kính gấp 3. Lực hút trên mặt so với ở đây?', 'A planet 9 times as heavy, with 3 times the radius. The pull on its surface, next to here?'), q('Nặng gấp 9 nhưng tâm ở xa gấp 3.', 'It is 9 times as heavy, but the centre is 3 times as far.')),
    pcase('a4', 1, 3, 1, q('Vẫn là Trái Đất, nhưng con ở cách tâm xa gấp 3.', 'Still the Earth, but you are 3 times as far from the centre.'), q('Xa tâm thì lực giảm rất nhanh.', 'Far from the centre the pull drops fast.')),
    pcase('a5', 2, 2, 1, q('Hành tinh nặng gấp 2, bán kính cũng gấp 2. Lực hút trên mặt so với ở đây?', 'A planet 2 times as heavy, with 2 times the radius. The pull on its surface, next to here?'), q('Khoảng cách tính bình phương nên thắng khối lượng.', 'Distance counts squared, so it beats the mass.')),
    pcase('a6', 1, 0.5, 0, q('Trái Đất bị nén lại, vẫn nặng như cũ mà bán kính còn một nửa. Đứng trên mặt mới thì sao?', 'The Earth is squeezed: same mass, half the radius. How is it on the new surface?'), q('Tâm gần hơn nên lực tăng vọt.', 'The centre is nearer, so the pull shoots up.'))
  ];
  var TT = [q('Rơi xuống đất', 'Falls to the ground'), q('Bay vòng quanh', 'Goes round and round'), q('Bay đi mất', 'Leaves for good')];
  function tcase(id, v, answer, why) { return { id: id, game: 'throw', v: v, opts: TT, answer: answer, ask: q('Từ đỉnh cột rất cao, không có không khí, ném ngang quả bóng ' + v + ' km/s. Nó đi đâu?', 'From a very high tower, with no air, a ball is thrown sideways at ' + v + ' km/s. Where does it go?'), why: why }; }
  var THROWS = [
    tcase('b1', 13, 2, q('Nhanh quá, Trái Đất kéo lại không kịp.', 'Too fast for the Earth to pull back.')),
    tcase('b2', 3, 0, q('Đường cong gặp mặt đất.', 'Its curved path meets the ground.')),
    tcase('b3', 7, 0, q('Đi rất xa, nhưng vẫn chạm đất.', 'It goes very far, yet still lands.')),
    tcase('b4', 8, 1, q('Rơi bao nhiêu, mặt đất cong xuống bấy nhiêu.', 'As much as it falls, the ground curves away.')),
    tcase('b5', 10, 1, q('Vẫn quay về, theo đường bầu dục.', 'It still returns, along an oval path.')),
    tcase('b6', 15, 2, q('Tàu đi các hành tinh khác cần nhanh như thế.', 'Craft bound for other planets need such speeds.'))
  ];
  var GAMES = [
    { id: 'pull', task: 'p11gf-t1', name: q('Hút mạnh cỡ nào', 'How strong a pull'), rule: q('Lấy khối lượng chia cho bình phương khoảng cách tới tâm.', 'Divide the mass by the square of the distance to the centre.'), cases: PULLS },
    { id: 'throw', task: 'p11gf-t2', name: q('Ném đi đâu', 'Where will it go'), rule: q('Hai mốc: gần 8 km/s để bay vòng, hơn 11 km/s để đi luôn.', 'Two marks: nearly 8 km/s to orbit, over 11 km/s to leave.'), cases: THROWS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function man(x, y) { return ball(x, y - 30, 7, '#fcd9b6') + path('M' + x + ',' + (y - 22) + ' V' + (y - 10) + ' M' + (x - 8) + ',' + (y - 17) + ' H' + (x + 8) + ' M' + x + ',' + (y - 10) + ' L' + (x - 6) + ',' + y + ' M' + x + ',' + (y - 10) + ' L' + (x + 6) + ',' + y, INK, 4); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'pull') {
      var far = c.id === 'a4', R = far ? 26 : 26 * c.r, cy = 252 - Math.min(R, 80), top = cy - R;
      s += ball(96, 226, 26, '#22c55e') + man(96, 200);
      s += ball(230, cy, R, far ? '#22c55e' : ['#fbbf24', '#f59e0b', '#d97706'][c.M > 5 ? 2 : c.M > 2 ? 1 : 0]) + man(230, far ? cy - 78 : top);
      if (!done) return s + big(340, 120, '?', RED, 74);
      var g = gOf(c); s += '<g class="found" data-n="' + n + '">';
      [[340, 1, '#94a3b8'], [368, Math.min(g, 3.4), BLUE]].forEach(function (a) { var h = 14 + a[1] * 40; s += path('M' + a[0] + ',60 V' + (60 + h) + ' M' + (a[0] - 10) + ',' + (60 + h - 10) + ' L' + a[0] + ',' + (60 + h) + ' L' + (a[0] + 10) + ',' + (60 + h - 10), a[2], 7); });
      return s + '</g>';
    }
    s = '<rect width="400" height="274" rx="16" fill="#0f172a"/>' + '<circle cx="200" cy="150" r="62" fill="#22c55e"/>' + '<path d="M200,68 V90" stroke="#e2e8f0" stroke-width="8"/>' + '<circle cx="200" cy="62" r="9" fill="#fb923c"/>' + '<path d="M214,62 H244 M234,52 L244,62 L234,72" fill="none" stroke="#fb923c" stroke-width="5"/>';
    if (!done) return s + big(332, 220, '?', '#fca5a5', 74);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path(c.v < 5 ? 'M200,62 Q240,62 247,109' : 'M200,62 Q300,64 246,192', '#fde047', 5) + '<circle cx="' + (c.v < 5 ? 247 : 246) + '" cy="' + (c.v < 5 ? 109 : 192) + '" r="8" fill="#fb923c"/>';
    else if (n === 1) s += c.v < 9 ? '<circle cx="200" cy="150" r="88" fill="none" stroke="#fde047" stroke-width="5"/>' : '<ellipse cx="200" cy="162" rx="96" ry="100" fill="none" stroke="#fde047" stroke-width="5"/>';
    else s += path('M200,62 Q300,62 384,' + (c.v > 14 ? 96 : 140), '#fde047', 5);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-gravity-field-w', '.p11gf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11gf .wk-seg{flex-wrap:wrap}.p11gf .wk-seg button{min-height:46px;min-width:48px}.p11gf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11gf'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PULLS: PULLS, THROWS: THROWS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-gravity-field/orbit-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
