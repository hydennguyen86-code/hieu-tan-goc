/* Widget for c11-preservative: (1) how well benzoate works at a given pH; (2) by which way a food is kept.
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
  /** acid game: share of benzoic acid (pKa 4.2) that is still whole at this pH. how game: heat, dry (water taken away), sour. */
  function whole(pH) { return 1 / (1 + Math.pow(10, pH - 4.2)); }
  function found(c) { if (c.game === 'acid') { var w = whole(c.pH); return w >= 0.5 ? 0 : w >= 0.1 ? 1 : 2; } return c.heat ? 2 : c.dry ? 0 : 1; }
  var ACID = [q('Bảo quản tốt', 'Protects well'), q('Bảo quản yếu', 'Protects weakly'), q('Gần như vô dụng', 'Almost useless')];
  function g1(id, pH, answer, vi, e, why) { return { id: id, game: 'acid', pH: pH, opts: ACID, answer: answer, ask: q(vi, e), why: why }; }
  var ACIDS = [
    g1('a1', 3, 0, 'Nước ngọt có ga, pH 3', 'Fizzy drink, pH 3', q('Rất chua, tuy đường che mất vị.', 'Very sour, though sugar hides it.')),
    g1('a2', 6.7, 2, 'Sữa tươi, pH 6,7', 'Fresh milk, pH 6.7', q('Gần trung tính, nên phải giữ sữa bằng cách khác.', 'Nearly neutral, so milk needs another way.')),
    g1('a3', 7, 2, 'Nước luộc rau để nguội, pH 7', 'Cooled vegetable broth, pH 7', q('Không chua chút nào.', 'Not sour at all.')),
    g1('a4', 5, 1, 'Nước bí đỏ, pH 5', 'Pumpkin juice, pH 5', q('Hơi chua thôi, tác dụng còn chừng một phần bảy.', 'Just a little sour: about a seventh still works.')),
    g1('a5', 4.6, 1, 'Nước cà chua loại ngọt, pH 4,6', 'Sweet tomato juice, pH 4.6', q('Vắt thêm chanh là khá lên liền.', 'A squeeze of lime would help at once.')),
    g1('a6', 3.8, 0, 'Tương ớt, pH 3,8', 'Chilli sauce, pH 3.8', q('Chua nhờ giấm, chất bảo quản làm việc tốt.', 'Sour with vinegar, so the preservative works well.'))
  ];
  var HOW = [q('Lấy bớt nước', 'Takes water away'), q('Làm chua', 'Makes it sour'), q('Diệt bằng nhiệt rồi đậy kín', 'Kills with heat, then seals')];
  function g2(id, heat, dry, sour, answer, vi, e, why) { return { id: id, game: 'how', heat: heat, dry: dry, sour: sour, opts: HOW, answer: answer, ask: q(vi, e), why: why }; }
  var HOWS = [
    g2('b1', 1, 0, 0, 2, 'Cá hộp', 'Tinned fish', q('Hộp kín thì không con nào mới vào được.', 'Sealed, nothing new can get in.')),
    g2('b2', 0, 1, 0, 0, 'Khô mực phơi nắng', 'Sun-dried squid', q('Không có nước thì vi khuẩn không sống được.', 'Without water bacteria cannot live.')),
    g2('b3', 0, 1, 0, 0, 'Mứt gừng ngào thật nhiều đường', 'Ginger candied in lots of sugar', q('Đường đặc hút nước ra khỏi vi khuẩn.', 'Thick sugar draws water out of bacteria.')),
    g2('b4', 0, 0, 1, 1, 'Dưa cải lên men', 'Fermented mustard greens', q('Vi khuẩn có ích tự làm ra lactic acid.', 'Friendly bacteria make lactic acid themselves.')),
    g2('b5', 0, 0, 1, 1, 'Củ kiệu ngâm giấm', 'Pickled scallion heads in vinegar', q('Acetic acid có sẵn trong giấm.', 'The acetic acid comes ready in vinegar.')),
    g2('b6', 1, 0, 0, 2, 'Sữa tiệt trùng trong hộp giấy', 'Long-life milk in a carton', q('Chưa mở thì để ngoài được. Mở rồi thì vào tủ lạnh.', 'Unopened it can stay out. Once open, into the fridge.'))
  ];
  var GAMES = [
    { id: 'acid', task: 'c11bq-t1', name: q('Benzoate gặp độ chua', 'Benzoate meets sourness'), rule: q('Cùng một lượng sodium benzoate, bỏ vào món này thì sao?', 'The same dose of sodium benzoate goes in. How well does it work?'), cases: ACIDS },
    { id: 'how', task: 'c11bq-t2', name: q('Giữ bằng cách nào', 'Kept in which way'), rule: q('Món này giữ được lâu chủ yếu nhờ gì?', 'What mainly makes this keep?'), cases: HOWS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'acid') {
      var full = Math.round(whole(c.pH) * 12);
      for (var i = 0; i < 12; i++) { var x = 80 + (i % 6) * 48, y = i < 6 ? 98 : 178; s += '<circle cx="' + x + '" cy="' + y + '" r="18" fill="' + (i < full ? GREEN : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="6"/>'; }
      return s + '</g>';
    }
    s += '<rect x="130" y="76" width="140" height="146" rx="16" fill="' + ['#fde68a', '#bbf7d0', '#fecaca'][n] + '" stroke="' + INK + '" stroke-width="7"/><rect x="118" y="52" width="164" height="26" rx="6" fill="#94a3b8" stroke="' + INK + '" stroke-width="7"/>';
    if (n === 0) s += path('M200,196 V112 M178,134 L200,110 L222,134', BLUE, 10);
    if (n === 1) s += '<circle cx="200" cy="150" r="36" fill="#facc15" stroke="' + INK + '" stroke-width="6"/>' + path('M200,120 V180 M174,135 L226,165 M226,135 L174,165', INK, 4);
    if (n === 2) s += path('M170,198 Q150,166 170,142 Q190,118 170,98 M200,198 Q180,166 200,142 Q220,118 200,98 M230,198 Q210,166 230,142 Q250,118 230,98', RED, 8);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-preservative-w', '.c11bq .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11bq .wk-seg{flex-wrap:wrap}.c11bq .wk-seg button{min-height:46px;min-width:48px}.c11bq .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11bq'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ACIDS: ACIDS, HOWS: HOWS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-preservative/keep-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
