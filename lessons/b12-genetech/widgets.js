/* Widget for b12-genetech: (1) which tool does the job; (2) what comes out of a gene transfer.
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
  /** tool game: cutting enzyme, joining enzyme or carrier. result game: no gene = nothing new; bacterium = drug from a tank; else a living crop or animal with a new trait. */
  function tool(c) { return c.job === 'cut' ? 0 : c.job === 'join' ? 1 : 2; }
  function result(c) { return !c.gene ? 2 : c.host === 'germ' ? 0 : 1; }
  function found(c) { return c.game === 'tool' ? tool(c) : result(c); }
  var TT = [q('Enzyme cắt', 'Cutting enzyme'), q('Enzyme nối', 'Joining enzyme'), q('Thể truyền', 'Vector')];
  function m(id, job, v, e, answer, why) { return { id: id, game: 'tool', job: job, opts: TT, answer: answer, ask: q(v + '. Cần gì?', e + '. What is needed?'), why: why }; }
  var TOOLS = [
    m('a1', 'cut', 'Lấy riêng gene insulin ra khỏi một sợi DNA dài', 'Taking the insulin gene out of a long DNA', 0, q('Nó nhận ra một dãy chữ ngắn rồi cắt đúng chỗ ấy.', 'It recognises a short run of letters and cuts right there.')),
    m('a2', 'carry', 'Đưa gene vào trong vi khuẩn', 'Getting a gene into a bacterium', 2, q('Plasmid, vòng DNA nhỏ của vi khuẩn, hay được dùng.', 'A plasmid, a small DNA ring from bacteria, is often used.')),
    m('a3', 'carry', 'Giúp gene lạ được chép thêm mỗi lần vi khuẩn chia đôi', 'Having the new gene copied each time the bacterium divides', 2, q('Plasmid tự nhân lên nên gene đi kèm cũng nhân theo.', 'A plasmid copies itself, and the gene with it.')),
    m('a4', 'join', 'Dán gene vào vòng plasmid cho liền', 'Sealing a gene into a plasmid ring', 1, q('Tên của nó là ligase.', 'Its name is ligase.')),
    m('a5', 'join', 'Hai đầu DNA đã bắt cặp, còn hở khung ngoài', 'Two DNA ends have paired but the outer frame is open', 1, q('Ligase nối liền chỗ hở ấy.', 'Ligase closes those gaps.')),
    m('a6', 'cut', 'Mở vòng plasmid ra để có chỗ đặt gene', 'Opening a plasmid ring to make room for a gene', 0, q('Dùng cùng một loại enzyme thì hai đầu mới khớp nhau.', 'Use the same enzyme, so that the ends match.'))
  ];
  var RT = [q('Thuốc từ bồn nuôi', 'A drug from a tank'), q('Cây, con có tính mới', 'A plant or animal with a new trait'), q('Không có gì mới', 'Nothing new')];
  function r(id, host, gene, v, e, answer, why) { return { id: id, game: 'result', host: host, gene: gene, opts: RT, answer: answer, ask: q(v + '. Ta được gì?', e + '. What do we get?'), why: why }; }
  var RESULTS = [
    r('b1', 'germ', false, 'Vi khuẩn nhận plasmid trống, không có gene insulin', 'Bacteria take in an empty plasmid with no insulin gene', 2, q('Không có công thức thì không có insulin.', 'No recipe, no insulin.')),
    r('b2', 'germ', true, 'Vi khuẩn nhận gene insulin của người', 'Bacteria receive the human insulin gene', 0, q('Từ năm 1982, insulin kiểu này đã được bán làm thuốc.', 'Insulin made this way has been sold as a medicine since 1982.')),
    r('b3', 'germ', true, 'Vi khuẩn nhận gene hormone tăng trưởng của người', 'Bacteria receive the human growth hormone gene', 0, q('Trước đó phải lấy từ người đã mất, vừa hiếm vừa nguy hiểm.', 'Before that it came from people who had died: scarce and risky.')),
    r('b4', 'plant', true, 'Lúa nhận gene giúp hạt làm ra beta-carotene', 'Rice receives genes for making beta-carotene in the grain', 1, q('Hạt có màu vàng, gọi là gạo vàng.', 'The grain turns yellow: golden rice.')),
    r('b5', 'fish', true, 'Cá nhận gene phát sáng của sứa', 'Fish receive the glow gene of a jellyfish', 1, q('Chiếu đèn xanh tím vào thì cá phát sáng.', 'Under blue-violet light, the fish glow.')),
    r('b6', 'plant', false, 'Chiết một cành bưởi rồi đem trồng', 'Rooting a branch of a pomelo tree and planting it', 2, q('Cây mới có bộ gene y như cây mẹ. Đó là nhân giống.', 'The new tree has the same genes as its parent. That is cloning a plant.'))
  ];
  var GAMES = [
    { id: 'tool', task: 'b12gt-t1', name: q('Chọn dụng cụ', 'Choose the tool'), rule: q('Enzyme cắt mở DNA đúng chỗ, enzyme nối dán liền, thể truyền chở gene vào tế bào.', 'A cutting enzyme opens DNA at a set place, a joining enzyme seals it, a vector carries the gene into a cell.'), cases: TOOLS },
    { id: 'result', task: 'b12gt-t2', name: q('Ra được gì', 'What comes out'), rule: q('Hỏi hai câu: có gene mới được đưa vào không? Nơi nhận là vi khuẩn hay cây, con?', 'Ask two things: did a new gene go in? Is the host a bacterium, or a plant or animal?'), cases: RESULTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'tool') {
      s += path('M30,54 H370 M30,78 H370', BLUE, 8) + path('M150,54 H240 M150,78 H240', ORANGE, 8);
      if (!done) return s + big(200, 200, '?', RED, 64);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += path('M150,34 V98 M240,34 V98', RED, 6) + path('M176,136 L216,206 M224,136 L184,206', INK, 7) + dot(176, 220, 15, '#fff') + dot(224, 220, 15, '#fff');
      if (n === 1) s += path('M60,186 H190 M210,186 H340', BLUE, 12) + dot(200, 186, 26, '#22c55e');
      if (n === 2) s += '<circle cx="200" cy="180" r="56" fill="none" stroke="' + BLUE + '" stroke-width="10"/>' + '<path d="M160,140 Q200,106 240,140" fill="none" stroke="' + ORANGE + '" stroke-width="12"/>';
      return s + '</g>';
    }
    if (c.host === 'germ') s += '<rect x="40" y="100" width="130" height="74" rx="36" fill="#bbf7d0" stroke="' + INK + '" stroke-width="4"/>' + '<circle cx="105" cy="137" r="19" fill="none" stroke="' + BLUE + '" stroke-width="6"/>';
    if (c.host === 'plant') s += path('M105,220 V90 M105,170 L62,130 M105,150 L148,110', '#16a34a', 9);
    if (c.host === 'fish') s += '<path d="M52,137 Q96,88 142,137 Q96,186 52,137 Z M142,137 L176,108 V166 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="4"/>' + dot(78, 130, 4, INK);
    if (c.gene) s += path('M60,46 H150', ORANGE, 12);
    s += path('M196,137 H240 M228,124 L242,137 L228,150', INK, 6);
    if (!done) return s + big(318, 160, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += '<rect x="290" y="108" width="60" height="96" rx="8" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/><rect x="304" y="84" width="32" height="24" rx="4" fill="#94a3b8" stroke="' + INK + '" stroke-width="4"/>';
    if (n === 1) s += '<path d="M318,76 L334,120 L380,122 L344,150 L356,196 L318,170 L280,196 L292,150 L256,122 L302,120 Z" fill="#facc15" stroke="' + INK + '" stroke-width="4"/>';
    if (n === 2) s += path('M284,124 H352 M284,152 H352', '#64748b', 10);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-genetech-w', '.b12gt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12gt .wk-seg{flex-wrap:wrap}.b12gt .wk-seg button{min-height:46px;min-width:48px}.b12gt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12gt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TOOLS: TOOLS, RESULTS: RESULTS, tool: tool, result: result, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-genetech/gene-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
