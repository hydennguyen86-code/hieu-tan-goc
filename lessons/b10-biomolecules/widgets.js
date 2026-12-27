/* Widget for b10-biomolecules: (1) water set free by joins and used by cuts; (2) what meets water and how.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Water molecules for one job: every join sets one free, every cut uses one. */
  function found(c) { return c.game === 'join' ? (c.ring ? c.n : c.job === 'cut' ? c.parts - 1 : c.n - c.parts) : { polar: 0, oily: 1, both: 2 }[c.type]; }
  function keysOf(a) { return a.map(function (k) { return q(k + ' phân tử nước', k + ' water molecules'); }); }
  function beads(id, n, parts, job, ring, keys, answer, ask, why) { return { id: id, game: 'join', n: n, parts: parts, job: job, ring: ring, keys: keys, opts: keysOf(keys), answer: answer, ask: ask, why: why }; }
  var JOINS = [
    beads('j1', 4, 1, 'join', false, [3, 4, 5], 0, q('Nối 4 glucose thành một mạch. Bao nhiêu nước được nhả ra?', 'Join 4 glucose units into one chain. How much water is set free?'), q('4 hạt chỉ có 3 chỗ nối.', '4 beads have just 3 joins.')),
    beads('j2', 6, 6, 'cut', false, [6, 7, 5], 2, q('Cắt mạch 6 glucose thành từng hạt rời. Cần bao nhiêu nước?', 'Cut a chain of 6 glucose into single beads. How much water is needed?'), q('Có 5 chỗ phải cắt.', 'There are 5 places to cut.')),
    beads('j3', 8, 2, 'join', false, [8, 7, 6], 2, q('Nối 8 glucose thành hai mạch rời nhau. Bao nhiêu nước được nhả ra?', 'Join 8 glucose units into two separate chains. How much water is set free?'), q('Mỗi mạch 4 hạt có 3 chỗ nối.', 'Each chain of 4 has 3 joins.')),
    beads('j4', 5, 1, 'join', true, [4, 5, 6], 1, q('Nối 5 hạt thành một vòng kín. Bao nhiêu nước được nhả ra?', 'Join 5 beads into a closed ring. How much water is set free?'), q('Vòng kín thì hạt cuối nối luôn với hạt đầu.', 'In a ring the last bead joins the first as well.')),
    beads('j5', 9, 3, 'cut', false, [3, 2, 9], 1, q('Cắt mạch 9 hạt thành ba khúc. Cần bao nhiêu nước?', 'Cut a chain of 9 beads into three pieces. How much water is needed?'), q('Ba khúc chỉ cần hai nhát cắt.', 'Three pieces take just two cuts.')),
    beads('j6', 7, 2, 'join', false, [5, 6, 7], 0, q('Nối 7 hạt thành hai mạch rời nhau. Bao nhiêu nước được nhả ra?', 'Join 7 beads into two separate chains. How much water is set free?'), q('Lấy số hạt trừ số mạch.', 'Take the beads minus the chains.'))
  ];
  var FATE = [q('Tan đều vào nước', 'It dissolves in the water'), q('Tách thành lớp riêng', 'It stays as its own layer'), q('Tự xếp thành màng hai lớp', 'It lines up as a double sheet')];
  function mix(id, name, type, answer, clue, why) { return { id: id, game: 'water', name: name, type: type, opts: FATE, answer: answer, ask: clue, why: why }; }
  var MIXES = [
    mix('w1', q('phospholipid', 'phospholipid'), 'both', 2, q('Phospholipid: đầu mang điện, hai đuôi như dầu. Khuấy vào nước thì sao?', 'Phospholipid: a charged head and two oily tails. Stir it into water. What then?'), q('Đầu quay ra nước, đuôi trốn vào giữa.', 'Heads face the water and tails hide in the middle.')),
    mix('w2', q('muối ăn', 'table salt'), 'polar', 0, q('Muối ăn: toàn ion mang điện. Khuấy vào nước thì sao?', 'Table salt: all charged ions. Stir it into water. What then?'), q('Nước vây quanh từng ion.', 'Water crowds round each ion.')),
    mix('w3', q('glucose', 'glucose'), 'polar', 0, q('Glucose: có nhiều nhóm –OH. Khuấy vào nước thì sao?', 'Glucose: many –OH groups. Stir it into water. What then?'), q('Nhóm –OH bắt tay được với nước.', 'The –OH groups can hold on to water.')),
    mix('w4', q('dầu ăn', 'cooking oil'), 'oily', 1, q('Dầu ăn: toàn chuỗi C–H. Khuấy vào nước thì sao?', 'Cooking oil: all C–H chains. Stir it into water. What then?'), q('Chuỗi C–H không có chỗ cho nước bám.', 'C–H chains give water nothing to hold.')),
    mix('w5', q('sáp ong', 'beeswax'), 'oily', 1, q('Sáp ong: chuỗi C–H rất dài. Thả vào nước thì sao?', 'Beeswax: very long C–H chains. Drop it into water. What then?'), q('Vì vậy lỗ tổ ong giữ được mật mà không bị ẩm.', 'That is why wax cells keep honey safe from damp.')),
    mix('w6', q('lecithin', 'lecithin'), 'both', 2, q('Lecithin trong lòng đỏ trứng: một đầu ưa nước, hai đuôi ưa dầu. Khuấy vào nước thì sao?', 'Lecithin in egg yolk: one end loves water, two tails love oil. Stir it into water. What then?'), q('Nó cũng là một phospholipid, nhờ nó mà sốt trứng không tách lớp.', 'It is a phospholipid too, and it keeps mayonnaise from splitting.'))
  ];
  var GAMES = [
    { id: 'join', task: 'b10bi-t1', name: q('Nối và cắt', 'Join and cut'), rule: q('Mỗi chỗ nối nhả ra một phân tử nước. Mỗi nhát cắt dùng hết một phân tử.', 'Each join sets one water molecule free. Each cut uses one up.'), cases: JOINS },
    { id: 'water', task: 'b10bi-t2', name: q('Gặp nước thì sao?', 'What does water do?'), rule: q('Nước bám vào chỗ mang điện, không bám được vào chuỗi C–H.', 'Water clings to charged spots, but not to C–H chains.'), cases: MIXES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** A glucose bead: a hexagon centred on x, y. */
  function hex(x, y, r, c) { var p = [], i; for (i = 0; i < 6; i++) p.push(r1(x + r * Math.cos(Math.PI / 3 * i)) + ',' + r1(y + r * Math.sin(Math.PI / 3 * i))); return '<polygon class="bead" points="' + p.join(' ') + '" fill="' + (c || '#fde68a') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function link(x1, y1, x2, y2) { return '<path class="link" d="M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2) + '" stroke="' + RED + '" stroke-width="6" fill="none"/>'; }
  /** Beads in p chains (the longer ones first). */
  function chains(n, p, y0) { var s = '', left = n, k, i, m, x0, y; for (k = 0; k < p; k++) { m = Math.ceil(left / (p - k)); left -= m; y = y0 + (k - (p - 1) / 2) * 46; x0 = 200 - (m - 1) * 20; for (i = 1; i < m; i++) s += link(x0 + (i - 1) * 40, y, x0 + i * 40, y); for (i = 0; i < m; i++) s += hex(x0 + i * 40, y, 15); } return s; }
  function loose(n, y) { var s = '', i; for (i = 0; i < n; i++) s += hex(200 + (i - (n - 1) / 2) * 42, y, 15); return s; }
  function ringOf(n, y) { var s = '', i, a = function (k) { return 2 * Math.PI * k / n - Math.PI / 2; }; for (i = 0; i < n; i++) s += link(200 + 44 * Math.cos(a(i)), y + 44 * Math.sin(a(i)), 200 + 44 * Math.cos(a(i + 1)), y + 44 * Math.sin(a(i + 1))); for (i = 0; i < n; i++) s += hex(200 + 44 * Math.cos(a(i)), y + 44 * Math.sin(a(i)), 15); return s; }
  function joinPic(c, done) {
    var n = found(c), before = c.job === 'cut' ? chains(c.n, 1, 40) : loose(c.n, 40), after = c.ring ? ringOf(c.n, 152) : c.parts === c.n ? loose(c.n, 150) : chains(c.n, c.parts, 146);
    return before + KL.svg.arrow(200, 66, 200, 88, '#94a3b8', 5) + (done ? '<g class="found" data-n="' + n + '">' + after + big(200, 256, (c.job === 'cut' ? '− ' : '+ ') + n + ' H₂O', BLUE) + '</g>' : big(200, 160, '?', RED, 34));
  }
  /** Phospholipid: head and two tails; d = 1 tails down, −1 up. */
  function lipid(x, y, d) { return path('M' + (x - 4) + ',' + (y + 8 * d) + ' v' + 28 * d + ' M' + (x + 4) + ',' + (y + 8 * d) + ' v' + 28 * d, '#ca8a04', 3) + dot(x, y, 9, '#60a5fa'); }
  function mixPic(c, done) {
    var s = '<rect x="80" y="60" width="240" height="150" fill="#dbeafe"/>' + path('M80,40 V210 H320 V40', INK, 4), n = found(c), i;
    if (!done) return s + big(200, 146, '?', RED, 34);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) for (i = 0; i < 18; i++) s += dot(100 + (i % 6) * 40, 90 + Math.floor(i / 6) * 42 + (i % 2) * 12, 7, '#f472b6');
    if (n === 1) s += '<rect class="layer" x="82" y="52" width="236" height="34" fill="#facc15"/>';
    if (n === 2) for (i = 0; i < 10; i++) s += lipid(106 + i * 21, 90, 1) + lipid(106 + i * 21, 176, -1);
    return s + '</g>';
  }
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'join' ? joinPic(c, done) : mixPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-biomolecules-w', '.b10bi .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10bi .wk-seg{flex-wrap:wrap}.b10bi .wk-seg button{min-height:46px;min-width:48px}.b10bi .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10bi'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, JOINS: JOINS, MIXES: MIXES, hex: hex, link: link, chains: chains, lipid: lipid, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-biomolecules/brick-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
