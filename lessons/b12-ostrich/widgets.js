/* Widget for b12-ostrich: (1) which conditions favour losing or keeping flight over many generations; (2) staying safe on an ostrich farm.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'fly' ? c.k : c.w; }
  var ENDS = [q('Dễ mất khả năng bay', 'Flight may be lost'), q('Không liên quan', 'No link'), q('Phải giữ khả năng bay', 'Flight is kept')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'fly', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var FLY = [
    g1('a1', 0, 0, 'Thức ăn đầy mặt đất quanh năm', 'Food lies all over the ground all year', q('Khỏi bay cũng no, cánh to thành tốn kém.', 'No need to fly for food, so big wings are a cost.')),
    g1('a2', 2, 2, 'Mỗi năm phải vượt biển tới chỗ làm tổ', 'Crossing the sea each year to nest', q('Con bay kém thì không tới nơi.', 'Poor fliers never arrive.')),
    g1('a3', 2, 2, 'Cáo rình dưới đất mỗi đêm, chim lại nhỏ', 'Foxes prowl at night and the bird is small', q('Con bay được lên cây thì thoát.', 'Those that can reach a tree escape.')),
    g1('a4', 1, 1, 'Loài đó được in lên áo thun', 'The species is printed on T-shirts', q('Áo bán chạy, gene không đổi.', 'Shirts sell well, genes stay put.')),
    g1('a5', 1, 1, 'Có người đặt tên nó là Tốc Độ', 'Someone names it Speedy', q('Tên không di truyền.', 'Names are not inherited.')),
    g1('a6', 0, 0, 'Thân to dần, chạy nhanh hơn kẻ săn', 'Growing large and outrunning hunters', q('Đôi chân lo việc chạy trốn rồi.', 'The legs now take care of escaping.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'farm', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var FARM = [
    g2('b1', 2, 2, 'Thò tay qua rào đút cho đà điểu ăn', 'Reaching through the fence to feed one', q('Nó mổ mạnh, có thể kẹp cả ngón tay.', 'It pecks hard and may catch your fingers.')),
    g2('b2', 0, 0, 'Đứng sau vạch, nghe người chăm dặn', 'Staying behind the line and listening to the keeper', q('Người chăm biết hôm nay con nào dữ.', 'The keeper knows which one is cross today.')),
    g2('b3', 0, 0, 'Rửa tay sau khi cầm vỏ trứng', 'Washing hands after holding an eggshell', q('Vỏ trứng có thể dính vi khuẩn.', 'Shells may carry germs.')),
    g2('b4', 1, 1, 'Thi nhìn không chớp mắt với đà điểu', 'A staring contest with an ostrich', q('Mắt nó to lắm, con thua chắc.', 'Its eyes are huge; you will lose.')),
    g2('b5', 1, 1, 'Vẽ đà điểu đi giày thể thao', 'Drawing an ostrich in running shoes', q('Mỗi chiếc giày có hai ngón, lạ ghê.', 'Two toes per shoe, how odd.')),
    g2('b6', 2, 2, 'Trèo vào chuồng chụp hình với con non', 'Climbing in for a photo with the chicks', q('Chim bố mẹ đá rất mạnh để bảo vệ con.', 'The parents kick very hard to defend them.'))
  ];
  var GAMES = [
    { id: 'fly', task: 'b12os-t1', name: q('Mất hay giữ khả năng bay', 'Losing or keeping flight'), rule: q('Qua rất nhiều thế hệ thì sao?', 'What happens over many generations?'), cases: FLY },
    { id: 'farm', task: 'b12os-t2', name: q('Thăm trại đà điểu', 'Visiting an ostrich farm'), rule: q('Việc này thì sao?', 'What about this?'), cases: FARM }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#dcfce7"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'fly') {
      s += '<path d="M128,176 V214 M160,176 V214 M128,214 H112 M160,214 H144 M176,140 Q206,120 190,76" fill="none" stroke="' + INK + '" stroke-width="15"/><path d="M128,176 V212 M160,176 V212 M176,140 Q206,120 190,76" fill="none" stroke="#fda4af" stroke-width="7"/><ellipse cx="144" cy="150" rx="48" ry="33" fill="#1f2937" stroke="' + INK + '" stroke-width="6"/><path d="M104,142 Q126,128 146,150 Q124,168 104,142 Z" fill="#f8fafc" stroke="' + INK + '" stroke-width="5"/><circle cx="190" cy="70" r="12" fill="#fda4af" stroke="' + INK + '" stroke-width="6"/>';
      if (n === 0) return s + path('M286,130 L308,154 L350,100', '#16a34a', 13) + '</g>';
      if (n === 1) return s + path('M288,130 H350', '#94a3b8', 15) + '</g>';
      return s + path('M292,104 L342,154 M342,104 L292,154', '#dc2626', 13) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-ostrich-w', '.b12os .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12os .wk-seg{flex-wrap:wrap}.b12os .wk-seg button{min-height:46px;min-width:48px}.b12os .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12os'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FLY: FLY, FARM: FARM, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-ostrich/wing-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
