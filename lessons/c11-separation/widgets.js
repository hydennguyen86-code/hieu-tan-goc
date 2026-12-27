/* Widget for c11-separation: (1) which method separates the mixture; (2) which spot climbs higher on paper.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  /** Two numbers per case: boiling points (bp), solubility in two liquids (mix), solubility cold and hot (heat). */
  function method(c) {
    if (c.k === 'bp') return Math.abs(c.u - c.v) >= 20 ? 0 : -1;
    var hi = Math.max(c.u, c.v), lo = Math.max(1, Math.min(c.u, c.v));
    return hi / lo >= 5 ? (c.k === 'mix' ? 1 : 2) : -1;
  }
  /** Share of the way a spot travels: pulled by the liquid, held by the paper. */
  function rf(s) { return s[0] / (s[0] + s[1]); }
  function found(c) { if (c.game === 'how') return method(c); var a = rf(c.a), b = rf(c.b); return Math.abs(a - b) < 1e-9 ? 2 : a > b ? 0 : 1; }
  var WAYS = [q('Chưng cất', 'Distil'), q('Chiết', 'Extract'), q('Kết tinh lại', 'Recrystallise')];
  function how(id, k, u, v, lu, lv, unit, answer, ask, why) { return { id: id, game: 'how', k: k, u: u, v: v, lu: lu, lv: lv, unit: unit, opts: WAYS, answer: answer, ask: ask, why: why }; }
  var HOT = q('ở 100 °C', 'at 100 °C'), COLD = q('ở 25 °C', 'at 25 °C');
  var HOWS = [
    how('a1', 'bp', 78, 100, q('cồn', 'ethanol'), q('nước', 'water'), '°C', 0, q('Cồn tan hẳn trong nước. Hình ghi nhiệt độ sôi. Tách bằng cách nào?', 'Ethanol is fully mixed with water. The figure gives boiling points. How do you separate them?'), q('Cồn sôi trước nên hơi bay ra giàu cồn. Chưng một lần chưa ra cồn nguyên chất.', 'Ethanol boils first, so the vapour is rich in it. One pass does not give pure ethanol.')),
    how('a2', 'heat', 5, 55, COLD, HOT, 'g/L', 2, q('Acetanilide lẫn chút bẩn. Hình ghi lượng tan được trong 1 lít nước. Làm sạch bằng cách nào?', 'Acetanilide has a little dirt in it. The figure gives how much dissolves per litre. How do you clean it?'), q('Hoà lúc nóng, để nguội thì nó tách ra thành tinh thể sạch.', 'Dissolve it hot; as it cools, clean crystals come out.')),
    how('a3', 'heat', 3, 68, COLD, HOT, 'g/L', 2, q('Benzoic acid thô còn lẫn bụi. Hình ghi lượng tan được trong 1 lít nước. Làm sạch bằng cách nào?', 'Crude benzoic acid holds some dust. The figure gives how much dissolves per litre. How do you clean it?'), q('Nóng tan nhiều, nguội tan ít: đúng điều kiện để kết tinh lại.', 'Much dissolves hot, little cold: just what recrystallising needs.')),
    how('a4', 'mix', 0, 90, q('trong nước', 'in water'), q('trong dầu', 'in oil'), '%', 1, q('Chất màu đỏ của gấc. Hình ghi phần tan được. Lấy nó ra bằng cách nào?', 'The red colour of gac fruit. The figure gives the share that dissolves. How do you take it out?'), q('Ngâm trong dầu, chất màu chạy sang dầu, phần còn lại ở nguyên.', 'Soak it in oil: the colour moves into the oil and the rest stays put.')),
    how('a5', 'mix', 12, 88, q('trong nước', 'in water'), q('dung môi', 'solvent'), '%', 1, q('Caffeine trong nước trà, lắc với một dung môi không tan vào nước. Hình ghi phần nằm ở mỗi lớp. Lấy caffeine bằng cách nào?', 'Caffeine in tea is shaken with a solvent that does not mix with water. The figure gives the share in each layer. How do you get it?'), q('Để yên cho tách lớp, rồi mở khoá phễu lấy lớp dung môi.', 'Let the layers settle, then open the tap and run off the solvent.')),
    how('a6', 'bp', 56, 100, q('acetone lỏng', 'acetone'), q('nước', 'water'), '°C', 0, q('Acetone tan hẳn trong nước. Hình ghi nhiệt độ sôi. Tách bằng cách nào?', 'Acetone is fully mixed with water. The figure gives boiling points. How do you separate them?'), q('Cách nhau hơn 40 độ nên tách khá dễ.', 'With a gap of over 40 degrees, it is fairly easy.'))
  ];
  var RUN = [q('Chất A', 'Substance A'), q('Chất B', 'Substance B'), q('Bằng nhau', 'The same')];
  function run(id, a, b, answer, ask, why) { return { id: id, game: 'run', a: a, b: b, opts: RUN, answer: answer, ask: ask, why: why }; }
  var RUNS = [
    run('b1', [3, 3], [3, 3], 2, q('A và B là cùng một chất, chấm ở hai chỗ. Chất nào lên cao hơn?', 'A and B are one substance, dotted in two places. Which climbs higher?'), q('Cùng chất, cùng giấy, cùng dung môi thì đi xa như nhau. Nhờ vậy mới so mẫu được.', 'Same substance, paper and liquid: same distance. That is what makes comparing possible.')),
    run('b2', [3, 1], [3, 5], 0, q('Hai chất tan trong nước như nhau, nhưng A bám giấy yếu hơn B. Chất nào lên cao hơn?', 'Both dissolve equally in water, but A clings to paper less than B. Which climbs higher?'), q('Ít bị giữ lại nên A trôi theo nước nhanh hơn.', 'Held back less, A drifts along with the water faster.')),
    run('b3', [6, 2], [2, 2], 0, q('Hai chất bám giấy như nhau, nhưng A tan trong nước tốt hơn. Chất nào lên cao hơn?', 'Both cling to paper equally, but A dissolves better in water. Which climbs higher?'), q('A ở trong nước nhiều hơn ở trên giấy, nên được chở đi xa.', 'A spends more time in the water than on the paper, so it is carried far.')),
    run('b4', [2, 6], [2, 1], 1, q('Hai chất tan như nhau, nhưng A bám giấy rất chặt. Chất nào lên cao hơn?', 'Both dissolve equally, but A clings tightly to the paper. Which climbs higher?'), q('A gần như ở lại vạch xuất phát.', 'A hardly leaves the starting line.')),
    run('b5', [0, 3], [4, 3], 1, q('A không tan trong nước, B tan tốt. Chấm cả hai rồi cho nước chạy lên. Chất nào lên cao hơn?', 'A does not dissolve in water; B does. Dot both and let water climb. Which goes higher?'), q('Không tan thì nước không chở được. Mực bút dầu cần cồn mới chạy.', 'Water cannot carry what it cannot dissolve. Permanent ink needs alcohol to run.')),
    run('b6', [4, 2], [4, 2], 2, q('A chấm đậm, B chấm nhạt hơn, nhưng cùng một chất. Chất nào lên cao hơn?', 'A is a dark dot and B a paler one, of the same substance. Which climbs higher?'), q('Lượng nhiều chỉ làm vệt đậm hơn, không làm nó đi xa hơn.', 'More of it makes the spot darker, not faster.'))
  ];
  var GAMES = [
    { id: 'how', task: 'c11se-t1', name: q('Chọn cách tách', 'Pick the method'), rule: q('Nhìn hai con số trong hình. Chúng khác nhau ở điều gì?', 'Look at the two numbers in the figure. What do they compare?'), cases: HOWS },
    { id: 'run', task: 'c11se-t2', name: q('Đua trên giấy', 'Race on paper'), rule: q('Nước bò lên tờ giấy và kéo hai chất theo.', 'Water climbs the paper and pulls both substances along.'), cases: RUNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** Chromatography strip: start line near the bottom, spots by their share of the climb. */
  function paper(x, y, w, h, spots) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 8) + ',' + (y + h - 22) + ' H' + (x + w - 8), '#94a3b8', 3) + spots.map(function (s) { return dot(r1(x + s[0] * w), r1(y + h - 22 - s[1] * (h - 44)), 9, s[2]); }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), top, i;
    if (c.game === 'how') {
      top = c.k === 'bp' ? 100 : Math.max(c.u, c.v);
      [[c.u, c.lu, 40, '#60a5fa'], [c.v, c.lv, 220, '#f97316']].forEach(function (b) {
        s += '<rect x="' + b[2] + '" y="24" width="140" height="22" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/><rect x="' + (b[2] + 1.5) + '" y="25.5" width="' + r1(Math.max(4, 137 * b[0] / top)) + '" height="19" rx="5" fill="' + b[3] + '"/>' + big(b[2] + 70, 82, b[0] + ' ' + c.unit, INK, 27) + KL.svg.t(b[2] + 70, 118, b[1].vi, b[1].en, { size: 27, weight: 700, fill: INK });
      });
      if (!done) return s;
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += path('M70,250 V200 M70,200 Q100,160 130,186 L290,232', '#64748b', 6) + go(300, 236, 300, 264, BLUE) + '<circle cx="70" cy="236" r="22" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>';
      if (n === 1) s += '<path d="M160,160 H240 V206 L206,240 V262 H194 V240 L160,206 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><rect x="162" y="172" width="76" height="16" fill="#f97316"/><rect x="162" y="188" width="76" height="16" fill="#93c5fd"/>';
      if (n === 2) for (i = 0; i < 5; i++) s += '<path d="M' + (110 + i * 44) + ',168 l16,24 l-16,40 l-16,-40 Z" fill="#fff" stroke="#0284c7" stroke-width="3"/>';
      return s + '</g>';
    }
    s += paper(120, 16, 160, 242, done ? [[0.28, rf(c.a), RED], [0.72, rf(c.b), BLUE]] : [[0.28, 0, RED], [0.72, 0, BLUE]]) + big(70, 244, 'A', RED, 30) + big(330, 244, 'B', BLUE, 30);
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '" data-h="' + rf(c.a).toFixed(4) + ';' + rf(c.b).toFixed(4) + '">' + path('M128,38 H272', '#38bdf8', 4) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-separation-w', '.c11se .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11se .wk-seg{flex-wrap:wrap}.c11se .wk-seg button{min-height:46px;min-width:48px}.c11se .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11se'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HOWS: HOWS, RUNS: RUNS, method: method, rf: rf, paper: paper, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-separation/separation-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
