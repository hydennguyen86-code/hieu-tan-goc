/* Widget for b10-ferment: (1) reading an antibiotic dish; (2) which microbe makes each product.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (ring|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var KIND = { sour: 0, yeast: 1, mould: 2 };
  /** Best drug = the widest clear ring with no colony left inside. */
  function best(c) { var b = -1; c.r.forEach(function (v, i) { if (!c.left[i] && (b < 0 || v > c.r[b])) b = i; }); return b; }
  function found(c) { return c.game === 'plate' ? best(c) : KIND[c.by]; }
  var DISCS = [q('Thuốc A', 'Drug A'), q('Thuốc B', 'Drug B'), q('Thuốc C', 'Drug C')];
  function plate(id, r, left, answer, ask, why) { return { id: id, game: 'plate', r: r, left: left, opts: DISCS, answer: answer, ask: ask, why: why }; }
  var PLATES = [
    plate('p1', [40, 22, 30], [0, 0, 0], 0, q('Vi khuẩn phủ kín đĩa. Quanh mỗi viên thuốc có một vòng trong. Nên chọn thuốc nào?', 'Bacteria cover the dish. Each pill has a clear ring round it. Which drug would you choose?'), q('Vòng trong là chỗ vi khuẩn không mọc nổi.', 'The clear ring is where bacteria cannot grow.')),
    plate('p2', [20, 28, 42], [0, 0, 0], 2, q('Mẫu của người bệnh khác. Nên chọn thuốc nào?', 'A sample from another patient. Which drug would you choose?'), q('Vi khuẩn khác thì sợ thuốc khác.', 'Different bacteria fear different drugs.')),
    plate('p3', [16, 16, 34], [0, 0, 0], 2, q('Quanh hai viên thuốc, vi khuẩn mọc sát tận mép. Nên chọn thuốc nào?', 'Round two of the pills, bacteria grow right up to the edge. Which drug would you choose?'), q('Không có vòng trong là vi khuẩn đã nhờn.', 'No clear ring: the bacteria are resistant.')),
    plate('p4', [42, 33, 22], [3, 0, 0], 1, q('Một vòng rất rộng, nhưng bên trong vẫn có vài đốm mọc lên. Nên chọn thuốc nào?', 'One ring is very wide, but a few spots grow inside it. Which drug would you choose?'), q('Mấy đốm ấy là con kháng thuốc. Dùng thuốc này chúng sẽ thắng.', 'Those spots are resistant germs. With this drug they would win.')),
    plate('p5', [24, 38, 40], [0, 0, 2], 1, q('Hai vòng rộng gần bằng nhau. Nhìn kĩ bên trong. Nên chọn thuốc nào?', 'Two rings are almost equally wide. Look closely inside. Which drug would you choose?'), q('Vòng sạch hẳn đáng tin hơn vòng rộng mà còn đốm.', 'A fully clean ring beats a wider one with spots.')),
    plate('p6', [30, 16, 24], [0, 0, 0], 0, q('Không vòng nào thật rộng. Trong ba loại, nên chọn thuốc nào?', 'No ring is very wide. Of the three, which would you choose?'), q('Chọn vòng rộng nhất trong những gì đang có.', 'Take the widest of what there is.'))
  ];
  var WORKERS = [q('Vi khuẩn lactic', 'Lactic bacteria'), q('Nấm men', 'Yeast'), q('Nấm mốc', 'Mould')];
  function job(id, by, answer, ask, why) { return { id: id, game: 'job', by: by, opts: WORKERS, answer: answer, ask: ask, why: why }; }
  var JOBS = [
    job('j1', 'mould', 2, q('Làm tương: xôi được phủ một lớp tơ vàng, rồi trộn với đậu. Ai cắt tinh bột và protein?', 'Soybean paste: sticky rice gets a coat of golden threads, then is mixed with beans. Who cuts up starch and protein?'), q('Tơ vàng là sợi mốc, tiết rất nhiều enzyme.', 'The golden threads are mould, which pours out enzymes.')),
    job('j2', 'sour', 0, q('Muối dưa cải trong nước muối, vài ngày thì chua. Ai làm chua?', 'Cabbage sits in salt water and is sour in a few days. Who makes it sour?'), q('Chúng biến đường trong rau thành acid lactic.', 'They turn sugar in the leaves into lactic acid.')),
    job('j3', 'sour', 0, q('Nem chua gói kín trong lá, thịt chuyển vị chua. Ai làm việc này?', 'Pork roll is wrapped tight in leaves and turns sour. Who does it?'), q('Kín khí, có chút đường: đúng chỗ chúng thích.', 'No air and a little sugar: just what they like.')),
    job('j4', 'yeast', 1, q('Bột bánh bao phồng xốp lên. Ai thả khí vào bột?', 'Steamed bun dough puffs up. Who puts gas in the dough?'), q('Chúng ăn đường và nhả CO₂.', 'They eat sugar and give off CO₂.')),
    job('j5', 'yeast', 1, q('Cồn rửa tay được cất từ mật mía lên men. Ai làm ra cồn?', 'Hand-rub alcohol is distilled from fermented molasses. Who makes the alcohol?'), q('Hết khí thì chúng đổi đường thành ethanol.', 'Without air they turn sugar into ethanol.')),
    job('j6', 'mould', 2, q('Penicillin, thuốc kháng sinh đầu tiên được dùng rộng rãi. Ai làm ra nó?', 'Penicillin was the first widely used antibiotic. Who makes it?'), q('Một loại mốc xanh rơi vào đĩa nuôi vi khuẩn.', 'A blue-green mould that fell into a dish of bacteria.'))
  ];
  var GAMES = [
    { id: 'plate', task: 'b10fe-t1', name: q('Chọn thuốc nào?', 'Which drug?'), rule: q('Vòng trong càng rộng thì thuốc càng mạnh, miễn là trong vòng không còn đốm.', 'The wider the clear ring, the stronger the drug, so long as no spots are left inside.'), cases: PLATES },
    { id: 'job', task: 'b10fe-t2', name: q('Ai làm món này?', 'Who made this?'), rule: q('Ba người thợ tí hon, mỗi người một nghề.', 'Three tiny workers, each with a trade.'), cases: JOBS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rod(x, y, k, c) { return '<rect x="' + r1(x - 13 * k) + '" y="' + r1(y - 6 * k) + '" width="' + r1(26 * k) + '" height="' + r1(12 * k) + '" rx="' + r1(6 * k) + '" fill="' + (c || '#4ade80') + '" stroke="#166534" stroke-width="2.5"/>'; }
  function yeast(x, y, k) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r1(20 * k) + '" ry="' + r1(17 * k) + '" fill="#fde68a" stroke="#a16207" stroke-width="3"/><circle cx="' + r1(x + 21 * k) + '" cy="' + r1(y - 14 * k) + '" r="' + r1(9 * k) + '" fill="#fde68a" stroke="#a16207" stroke-width="3"/>' + dot(x, y, r1(5 * k), '#a16207'); }
  function mould(x, y, k) { var s = path('M' + r1(x - 28 * k) + ',' + r1(y + 24 * k) + ' h' + r1(56 * k), '#64748b', 4); [-16, 0, 16].forEach(function (d) { s += path('M' + r1(x + d * k) + ',' + r1(y + 24 * k) + ' v' + r1(-30 * k), '#64748b', 3.5); s += '<circle cx="' + r1(x + d * k) + '" cy="' + r1(y - 12 * k) + '" r="' + r1(9 * k) + '" fill="#5eead4" stroke="#0f766e" stroke-width="2.5"/>'; }); return s; }
  /** Dish with three pills; r = clear-ring radii, left = colonies still growing inside. */
  function dish(x, y, k, r, left) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r1(122 * k) + '" fill="#fcd34d" stroke="#92400e" stroke-width="4"/>';
    [[0, -62], [-60, 38], [60, 38]].forEach(function (p, i) {
      var cx = r1(x + p[0] * k), cy = r1(y + p[1] * k), j;
      s += '<circle class="ring" cx="' + cx + '" cy="' + cy + '" r="' + r1(r[i] * k) + '" fill="#fffbeb"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r1(14 * k) + '" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>';
      for (j = 0; j < left[i]; j++) s += '<circle class="spot" cx="' + r1(cx + 28 * k * Math.cos(0.5 + j * 2.1)) + '" cy="' + r1(cy + 28 * k * Math.sin(0.5 + j * 2.1)) + '" r="' + r1(5.5 * k) + '" fill="#b45309"/>';
    });
    return s;
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), p;
    if (c.game === 'plate') {
      s += dish(200, 137, 1.04, c.r, c.left);
      s += big(76, 40, 'A', INK, 27) + path('M94,36 L178,64', INK, 3) + big(36, 232, 'B', INK, 27) + path('M52,222 L118,186', INK, 3) + big(364, 232, 'C', INK, 27) + path('M348,222 L282,186', INK, 3);
      p = [[200, 72.5], [137.6, 176.5], [262.4, 176.5]][n];
      return s + (done ? '<g class="found" data-n="' + n + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="none" stroke="' + RED + '" stroke-width="6"/></g>' : '');
    }
    s += rod(72, 118, 1.2) + rod(58, 146, 1.2) + rod(92, 146, 1.2) + yeast(194, 138, 1.35) + mould(326, 130, 1.4);
    return s + (done ? '<g class="found" data-n="' + n + '"><rect x="' + [22, 146, 270][n] + '" y="72" width="112" height="124" rx="16" fill="none" stroke="' + RED + '" stroke-width="7"/></g>' : '');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-ferment-w', '.b10fe .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10fe .wk-seg{flex-wrap:wrap}.b10fe .wk-seg button{min-height:46px;min-width:48px}.b10fe .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10fe'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PLATES: PLATES, JOBS: JOBS, dish: dish, rod: rod, yeast: yeast, mould: mould, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-ferment/worker-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
