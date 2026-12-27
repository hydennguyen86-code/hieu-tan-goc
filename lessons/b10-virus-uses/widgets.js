/* Widget for b10-virus-uses: (1) what happens when the phage meets this cell; (2) which virus suits the job.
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
  /** phage game: ok = phage still intact, fit = its tail matches this cell. hire game: to = what the job is about. */
  function hit(c) { return !c.ok ? 2 : c.fit ? 0 : 1; }
  function hire(c) { return c.to === 'germ' ? 0 : c.to === 'pest' ? 1 : 2; }
  function found(c) { return c.game === 'hit' ? hit(c) : hire(c); }
  var HT = [q('Tế bào vỡ', 'The cell bursts'), q('Không bám được', 'It cannot attach'), q('Phage đã hỏng', 'The phage is broken')];
  function g1(id, ok, fit, answer, vi, e, why) { return { id: id, game: 'hit', ok: ok, fit: fit, opts: HT, answer: answer, ask: q(vi, e), why: why }; }
  var HITS = [
    g1('a1', true, true, 0, 'Phage của E. coli gặp một con E. coli.', 'An E. coli phage meets an E. coli.', q('Đuôi khớp thì phage bơm được DNA vào.', 'The tail fits, so the phage can inject its DNA.')),
    g1('a2', false, true, 2, 'Phage của E. coli bị đun sôi, rồi gặp E. coli.', 'An E. coli phage is boiled, then meets E. coli.', q('Nước sôi làm vỏ protein của phage biến dạng.', 'Boiling water ruins the phage’s protein shell.')),
    g1('a3', false, true, 2, 'Phage bị ngâm thuốc tẩy, rồi gặp đúng loài của nó.', 'A phage is soaked in bleach, then meets its own host.', q('Thuốc tẩy phá cả vỏ lẫn DNA.', 'Bleach wrecks both shell and DNA.')),
    g1('a4', true, false, 1, 'Phage của E. coli gặp một tế bào da người.', 'An E. coli phage meets a human skin cell.', q('Da người không có chỗ khớp với đuôi phage.', 'Human skin has nothing that fits the phage’s tail.')),
    g1('a5', true, false, 1, 'Phage của E. coli gặp vi khuẩn làm sữa chua.', 'An E. coli phage meets a yoghurt bacterium.', q('Khác loài thì mặt ngoài cũng khác.', 'A different species has a different surface.')),
    g1('a6', true, true, 0, 'Phage của tụ cầu gặp tụ cầu kháng mọi kháng sinh.', 'A staph phage meets staph that resists every antibiotic.', q('Né được thuốc không có nghĩa là né được phage.', 'Dodging drugs does not mean dodging phages.'))
  ];
  var HR = [q('Phage', 'A phage'), q('Virus của sâu', 'A caterpillar virus'), q('Virus chở gene', 'A gene-carrying virus')];
  function g2(id, to, answer, vi, e, why) { return { id: id, game: 'hire', to: to, opts: HR, answer: answer, ask: q(vi, e), why: why }; }
  var HIRES = [
    g2('b1', 'gene', 2, 'Tế bào võng mạc thiếu một gene nên mắt mờ dần.', 'Retina cells lack one gene, so sight fades.', q('Cần đưa một bản gene lành vào tận trong tế bào.', 'A good copy of the gene must get inside the cells.')),
    g2('b2', 'germ', 0, 'Vết thương nhiễm vi khuẩn kháng thuốc.', 'A wound is infected with drug-resistant bacteria.', q('Kẻ gây hại ở đây là vi khuẩn.', 'The culprit here is a bacterium.')),
    g2('b3', 'germ', 0, 'Nhà máy thịt nguội muốn diệt vi khuẩn Listeria.', 'A cold-meat plant wants to kill Listeria bacteria.', q('Nó diệt vi khuẩn mà không đổi mùi vị món ăn.', 'It kills the bacteria without changing the taste.')),
    g2('b4', 'pest', 1, 'Ruộng đậu bị một loài sâu ăn trụi lá.', 'One kind of caterpillar is stripping a bean field.', q('Cần thứ chỉ làm loài sâu ấy ốm.', 'You need something that makes just that caterpillar ill.')),
    g2('b5', 'pest', 1, 'Vườn cải có sâu, nhưng phải chừa đàn ong.', 'A cabbage patch has caterpillars, but bees must be spared.', q('Ong không mắc bệnh của sâu.', 'Bees do not catch the caterpillar’s disease.')),
    g2('b6', 'gene', 2, 'Vaccine cần đưa bản vẽ chiếc gai vào tế bào.', 'A vaccine has to bring the plan of a spike into cells.', q('Tế bào tự làm chiếc gai để hệ miễn dịch tập nhận mặt.', 'Cells make the spike so the immune system can practise.'))
  ];
  var GAMES = [
    { id: 'hit', task: 'b10vc-t1', name: q('Phage gặp ai', 'Phage meets cell'), rule: q('Hỏi: phage còn nguyên không, và đuôi nó có khớp không?', 'Ask: is the phage intact, and does its tail fit?'), cases: HITS },
    { id: 'hire', task: 'b10vc-t2', name: q('Thuê ai đây', 'Whom to hire'), rule: q('Hỏi: việc này liên quan tới vi khuẩn, sâu hay gene?', 'Ask: is this about bacteria, caterpillars or genes?'), cases: HIRES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function box(x, y, w, h, c, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (k || 6) + '"/>'; }
  function phage(x, y, c) { return path('M' + x + ',' + (y + 22) + ' V' + (y + 60) + ' M' + x + ',' + (y + 60) + ' L' + (x - 22) + ',' + (y + 46) + ' L' + (x - 32) + ',' + (y + 74) + ' M' + x + ',' + (y + 60) + ' L' + (x + 22) + ',' + (y + 46) + ' L' + (x + 32) + ',' + (y + 74), INK, 5) + '<path d="M' + x + ',' + (y - 24) + ' L' + (x + 21) + ',' + (y - 12) + ' V' + (y + 12) + ' L' + x + ',' + (y + 24) + ' L' + (x - 21) + ',' + (y + 12) + ' V' + (y - 12) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'hit') {
      s += done && n === 0 ? path('M52,206 Q46,160 92,158 M126,158 L142,146 M170,160 Q222,162 212,208 M200,232 L216,246 M178,240 H92 M64,232 L48,246', INK, 7) : box(48, 156, 166, 84, '#dbeafe');
      s += phage(131, 62, done && n === 2 ? '#e2e8f0' : '#c4b5fd');
      if (!done) return s + big(318, 156, '?', RED, 84);
      if (n === 0) return s + '<g class="found" data-n="0">' + phage(262, 70, '#c4b5fd') + phage(342, 70, '#c4b5fd') + phage(302, 180, '#c4b5fd') + '</g>';
      return s + '<g class="found" data-n="' + n + '">' + (n === 1 ? path('M296,112 L340,156 M340,112 L296,156', RED, 12) : path('M286,96 L346,176 M296,104 L282,118 M336,154 L350,168', RED, 9)) + '</g>';
    }
    var gone = function (k) { return done && n !== k ? 0.22 : 1; };
    s += '<g opacity="' + gone(0) + '">' + phage(72, 84, '#c4b5fd') + '</g>';
    s += '<g opacity="' + gone(1) + '">' + dot(166, 128, 17, '#86efac') + dot(192, 118, 17, '#86efac') + dot(218, 128, 17, '#86efac') + dot(242, 118, 19, '#4ade80') + dot(247, 114, 2, INK, 2) + '</g>';
    s += '<g opacity="' + gone(2) + '">' + dot(334, 116, 38, '#fef3c7', 6) + path('M312,116 Q323,98 334,116 Q345,134 356,116', BLUE, 7) + '</g>';
    if (!done) return s + big(200, 242, '?', RED, 68);
    var x = [72, 204, 334][n];
    return s + '<g class="found" data-n="' + n + '">' + path('M' + (x - 22) + ',208 L' + (x - 5) + ',226 L' + (x + 26) + ',188', GREEN, 11) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-virus-uses-w', '.b10vc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10vc .wk-seg{flex-wrap:wrap}.b10vc .wk-seg button{min-height:46px;min-width:48px}.b10vc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10vc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HITS: HITS, HIRES: HIRES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-virus-uses/hire-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
