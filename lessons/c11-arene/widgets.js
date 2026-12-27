/* Widget for c11-arene: (1) aromatic ring, other ring or open chain; (2) no reaction, substitution or addition.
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
  /** Skeletons: atom points, bonds [i, j, order]. */
  function hexa(cx, cy, r) { return [0, 1, 2, 3, 4, 5].map(function (i) { return [+(cx + r * Math.sin(i * Math.PI / 3)).toFixed(1), +(cy - r * Math.cos(i * Math.PI / 3)).toFixed(1)]; }); }
  function loop(orders) { return orders.map(function (o, i) { return [i, (i + 1) % 6, o]; }); }
  var H1 = hexa(200, 112, 62), LINE = [60, 116, 172, 228, 284, 340].map(function (x, i) { return [x, i % 2 ? 90 : 134]; });
  function chain(orders) { return orders.map(function (o, i) { return [i, i + 1, o]; }); }
  var MOLS = {
    benzene: { p: H1, b: loop([1, 2, 1, 2, 1, 2]) },
    hexane: { p: LINE, b: chain([1, 1, 1, 1, 1]) },
    triene: { p: LINE, b: chain([2, 1, 2, 1, 2]) },
    cyclohexane: { p: H1, b: loop([1, 1, 1, 1, 1, 1]) },
    cyclohexene: { p: H1, b: loop([1, 2, 1, 1, 1, 1]) },
    toluene: { p: H1.concat([[307.4, 50]]), b: loop([1, 2, 1, 2, 1, 2]).concat([[1, 6, 1]]) }
  };
  /** 0 aromatic six-ring, 1 other ring, 2 open chain. */
  function kind(m) {
    if (m.b.length < m.p.length) return 2;
    var ring = m.b.slice(0, 6).map(function (e) { return e[2]; });
    return ring.every(function (o, i) { return o !== ring[(i + 1) % 6]; }) ? 0 : 1;
  }
  var SUB = '₀₁₂₃₄₅₆₇₈₉';
  function hyd(f) { var n = 0; f.replace(/H([₀-₉]*)/g, function (m, s) { n += s ? +s.split('').map(function (d) { return SUB.indexOf(d); }).join('') : 1; return m; }); return n; }
  function found(c) { if (c.game === 'ring') return kind(MOLS[c.m]); return !c.to ? 0 : hyd(c.to) < hyd(c.from) ? 1 : 2; }
  var KIND = [q('Vòng thơm', 'Aromatic ring'), q('Có vòng, không thơm', 'A ring, not aromatic'), q('Mạch hở', 'An open chain')];
  function ring(id, m, answer, ask, why) { return { id: id, game: 'ring', m: m, opts: KIND, answer: answer, ask: ask, why: why }; }
  var RINGS = [
    ring('a1', 'benzene', 0, q('Mỗi góc là một C. Đây là loại nào?', 'Each corner is a C. Which kind is this?'), q('Benzene: vòng sáu C, nối đôi xen kẽ nối đơn khắp vòng.', 'Benzene: six C in a ring, double and single bonds alternating all the way round.')),
    ring('a2', 'hexane', 2, q('Cũng sáu C. Đây là loại nào?', 'Six C again. Which kind is this?'), q('Hexane, hai đầu mạch không gặp nhau.', 'Hexane: the two ends never meet.')),
    ring('a3', 'triene', 2, q('Có ba nối đôi xen kẽ. Đây là loại nào?', 'Three alternating double bonds. Which kind is this?'), q('Nối đôi xen kẽ thôi chưa đủ, phải khép thành vòng.', 'Alternating is not enough; it must close into a ring.')),
    ring('a4', 'cyclohexane', 1, q('Vòng sáu C toàn nối đơn. Đây là loại nào?', 'Six C in a ring, all single bonds. Which kind is this?'), q('Cyclohexane phản ứng giống alkane.', 'Cyclohexane reacts like an alkane.')),
    ring('a5', 'cyclohexene', 1, q('Vòng sáu C với một nối đôi. Đây là loại nào?', 'Six C in a ring with one double bond. Which kind is this?'), q('Một nối đôi thì electron không chạy hết vòng được. Nó phản ứng giống alkene.', 'With one double bond, electrons cannot run all round. It reacts like an alkene.')),
    ring('a6', 'toluene', 0, q('Vòng có thêm một C ở ngoài. Đây là loại nào?', 'A ring with an extra C outside. Which kind is this?'), q('Toluene: nhánh gắn ngoài không phá vòng thơm.', 'Toluene: a side branch does not break the aromatic ring.'))
  ];
  var ACT = [q('Không phản ứng', 'No reaction'), q('Thế: một H rời đi', 'Substitution: an H leaves'), q('Cộng: không mất gì', 'Addition: nothing leaves')];
  function act(id, from, plus, cond, to, answer, ask, why) { return { id: id, game: 'act', from: from, plus: plus, cond: cond, to: to, opts: ACT, answer: answer, ask: ask, why: why }; }
  var ACTS = [
    act('b1', 'C₆H₆', 'H₂', q('nickel, nóng', 'nickel, hot'), 'C₆H₁₂', 2, q('Ép hydrogen vào benzene với nickel nóng. Điều gì xảy ra?', 'Force hydrogen into benzene over hot nickel. What happens?'), q('Phải ép mạnh vòng mới chịu mở, ra cyclohexane.', 'Pushed hard enough, the ring opens up to give cyclohexane.')),
    act('b2', 'C₆H₆', 'Br₂', q('nước, lắc đều', 'in water, shaken'), '', 0, q('Lắc benzene với nước bromine. Điều gì xảy ra?', 'Shake benzene with bromine water. What happens?'), q('Bromine chỉ tan sang lớp benzene ở trên, không mất màu.', 'Bromine just dissolves into the benzene layer on top; the colour stays.')),
    act('b3', 'C₆H₆', 'KMnO₄', q('đun nóng', 'heated'), '', 0, q('Đun benzene với thuốc tím. Điều gì xảy ra?', 'Heat benzene with permanganate. What happens?'), q('Màu tím vẫn còn. Vòng thơm chịu được chất oxi hoá mạnh.', 'The purple stays. The aromatic ring withstands a strong oxidiser.')),
    act('b4', 'C₆H₆', 'HNO₃', q('H₂SO₄ đặc', 'conc. H₂SO₄'), 'C₆H₅–NO₂', 1, q('Cho benzene gặp HNO₃ đặc có H₂SO₄ đặc. Điều gì xảy ra?', 'Benzene meets concentrated HNO₃ with H₂SO₄. What happens?'), q('Nhóm NO₂ vào, H ra. Vòng vẫn nguyên.', 'NO₂ goes in, H comes out. The ring is intact.')),
    act('b5', 'C₆H₅–CH₃', 'Br₂', q('có FeBr₃', 'with FeBr₃'), 'Br–C₆H₄–CH₃', 1, q('Toluene gặp bromine khan có FeBr₃. Điều gì xảy ra?', 'Toluene meets pure bromine with FeBr₃. What happens?'), q('Br vào vòng, HBr bay ra. Toluene thế dễ hơn benzene.', 'Br enters the ring and HBr comes off. Toluene does this more easily than benzene.')),
    act('b6', 'C₆H₆', '3 Cl₂', q('tia tử ngoại', 'ultraviolet'), 'C₆H₆Cl₆', 2, q('Chiếu tia tử ngoại vào benzene và chlorine. Điều gì xảy ra?', 'Shine ultraviolet on benzene and chlorine. What happens?'), q('Đủ sáu H còn lại: đây là cộng. Chất này từng là thuốc trừ sâu, nay bị cấm.', 'All six H remain, so this is addition. The product was once an insecticide, now banned.'))
  ];
  var GAMES = [
    { id: 'ring', task: 'c11ar-t1', name: q('Vòng nào thơm', 'Which ring is aromatic'), rule: q('Vòng thơm: sáu C khép kín, nối đôi xen kẽ nối đơn khắp vòng.', 'Aromatic: six C closed up, double and single alternating all round.'), cases: RINGS },
    { id: 'act', task: 'c11ar-t2', name: q('Vòng chịu gì', 'What the ring allows'), rule: q('So số H trước và sau. Bớt H là thế, đủ H là cộng.', 'Compare H before and after. Fewer H: substitution. All kept: addition.'), cases: ACTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function lineAt(a, b, k, c, w) { var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * k, ny = dx / l * k, t = k ? 0.18 : 0; return path('M' + (a[0] + dx * t + nx).toFixed(1) + ',' + (a[1] + dy * t + ny).toFixed(1) + ' L' + (b[0] - dx * t + nx).toFixed(1) + ',' + (b[1] - dy * t + ny).toFixed(1), c || INK, w || 6); }
  function mol(m) { return m.b.map(function (e) { var a = m.p[e[0]], b = m.p[e[1]]; return lineAt(a, b, 0) + (e[2] === 2 ? lineAt(a, b, 13, '#f97316', 5) : ''); }).join('') + m.p.map(function (a) { return dot(a[0], a[1], 8, '#334155'); }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'ring') {
      s += mol(MOLS[c.m]);
      if (!done) return s;
      return s + '<g class="found" data-n="' + n + '">' + (n === 0 ? '<circle cx="200" cy="112" r="25" fill="none" stroke="#f97316" stroke-width="5"/>' + big(200, 240, '6 C, 3 (=)', GREEN, 34) : big(200, 240, n === 1 ? '6 C, ' + MOLS[c.m].b.filter(function (e) { return e[2] === 2; }).length + ' (=)' : '1 … 6', RED, 34)) + '</g>';
    }
    s += big(200, 58, c.from + ' + ' + c.plus, INK, 32) + path('M110,78 V124 M98,110 L110,124 L122,110', '#f97316', 6) + KL.svg.t(250, 100, c.cond.vi, c.cond.en, { size: 27, weight: 700, fill: '#b45309' });
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '" data-h="' + hyd(c.from) + ';' + (c.to ? hyd(c.to) : '') + '">' + (c.to ? big(200, 176, c.to, GREEN, 34) + big(200, 236, hyd(c.from) + ' H → ' + hyd(c.to) + ' H', INK, 32) : path('M176,152 L224,200 M224,152 L176,200', RED, 9)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-arene-w', '.c11ar .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11ar .wk-seg{flex-wrap:wrap}.c11ar .wk-seg button{min-height:46px;min-width:48px}.c11ar .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11ar'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, RINGS: RINGS, ACTS: ACTS, MOLS: MOLS, kind: kind, hyd: hyd, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-arene/ring-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
