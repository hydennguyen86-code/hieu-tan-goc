/* Widget for b12-environment: (1) genes, surroundings or both; (2) how a new variety was made.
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
  /** cause game: does the trait depend on genes, surroundings or both. breed game: gene from another species = transfer; radiation or chemicals = mutation; otherwise crossing. */
  function cause(c) { return c.gene && c.env ? 1 : c.gene ? 0 : 2; }
  function breed(c) { return c.foreign ? 2 : c.mutagen ? 1 : 0; }
  function found(c) { return c.game === 'cause' ? cause(c) : breed(c); }
  var CT = [q('Gần như chỉ do gene', 'Almost just genes'), q('Cả gene lẫn môi trường', 'Genes and surroundings'), q('Chỉ do môi trường', 'Just surroundings')];
  function m(id, gene, env, v, e, answer, why) { return { id: id, game: 'cause', gene: gene, env: env, opts: CT, answer: answer, ask: q(v + '. Do đâu mà có?', e + '. What decides it?'), why: why }; }
  var CAUSES = [
    m('a1', true, false, 'Nhóm máu của một người', 'A person’s blood group', 0, q('Ăn gì, sống ở đâu cũng không đổi.', 'Food and place do not change it.')),
    m('a2', false, true, 'Tiếng nói một bé dùng lúc bốn tuổi', 'The language a four-year-old speaks', 2, q('Bé nghe tiếng nào thì nói tiếng ấy.', 'Children speak what they hear.')),
    m('a3', false, true, 'Vết sẹo ở đầu gối', 'A scar on the knee', 2, q('Sẹo do ngã, con cái không nhận được.', 'It came from a fall; children do not inherit it.')),
    m('a4', true, true, 'Chiều cao của một người lớn', 'An adult’s height', 1, q('Gene cho một khoảng, ăn ngủ quyết định tới đâu.', 'Genes give a range; food and sleep decide how far.')),
    m('a5', true, true, 'Số thóc một ruộng lúa cho', 'How much grain a rice field gives', 1, q('Giống tốt mà thiếu nước vẫn ít thóc.', 'A good variety short of water still gives little.')),
    m('a6', true, false, 'Màu hoa của cây đậu Hà Lan', 'Flower colour in a pea plant', 0, q('Đất tốt hay xấu hoa vẫn màu ấy.', 'Good soil or poor, the colour stays.'))
  ];
  var BT = [q('Lai các giống', 'Crossing varieties'), q('Gây đột biến', 'Making mutations'), q('Chuyển gene', 'Gene transfer')];
  function r(id, foreign, mutagen, v, e, answer, why) { return { id: id, game: 'breed', foreign: foreign, mutagen: mutagen, opts: BT, answer: answer, ask: q(v + '. Người ta đã làm cách nào?', e + '. Which way was used?'), why: why }; }
  var BREEDS = [
    r('b1', true, false, 'Ngô mang một gene của vi khuẩn nên sâu không ăn', 'Maize with a gene from bacteria, so caterpillars leave it', 2, q('Gene tới từ loài khác hẳn.', 'The gene came from another species.')),
    r('b2', false, false, 'Lúa có bố thơm, mẹ chịu phèn', 'Rice with a fragrant father and an acid-proof mother', 0, q('Gộp điểm tốt của hai giống.', 'It joins the good points of two varieties.')),
    r('b3', false, false, 'Lợn có mẹ là lợn Móng Cái, bố là lợn ngoại lớn nhanh', 'Pigs with a Mong Cai mother and a fast-growing foreign father', 0, q('Mẹ quen khí hậu, bố lớn nhanh.', 'She knows the climate; he grows fast.')),
    r('b4', false, true, 'Hạt lúa chiếu tia gamma rồi chọn cây thấp, khó đổ', 'Rice seed under gamma rays, then short sturdy plants chosen', 1, q('Phải chọn trong hàng nghìn cây.', 'They had to choose among thousands.')),
    r('b5', false, true, 'Mầm táo xử lí hoá chất, chọn cây cho quả ngọt hơn', 'Apple buds treated with a chemical, then sweeter trees chosen', 1, q('Hoá chất làm đổi gene một cách ngẫu nhiên.', 'The chemical changes genes at random.')),
    r('b6', true, false, 'Dê cho sữa chứa một protein của người để làm thuốc', 'Goats whose milk holds a human protein for medicine', 2, q('Gene người được đưa vào phôi dê.', 'A human gene was put into goat embryos.'))
  ];
  var GAMES = [
    { id: 'cause', task: 'b12en-t1', name: q('Do đâu', 'What decides'), rule: q('Hỏi hai câu: đổi chỗ sống thì có khác không? Con cái có nhận được không?', 'Ask twice: would it change in another place? Can children inherit it?'), cases: CAUSES },
    { id: 'breed', task: 'b12en-t2', name: q('Tạo giống', 'New varieties'), rule: q('Gene của loài khác: chuyển gene. Dùng tia hay hoá chất: đột biến. Ghép hai giống: lai.', 'Gene from another species: transfer. Rays or chemicals: mutation. Two varieties joined: crossing.'), cases: BREEDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function helix(x, y, k, c) { return path('M' + (x - 14 * k) + ',' + (y - 44 * k) + ' Q' + (x + 32 * k) + ',' + (y - 22 * k) + ' ' + (x - 14 * k) + ',' + y + ' Q' + (x + 32 * k) + ',' + (y + 22 * k) + ' ' + (x - 14 * k) + ',' + (y + 44 * k), c, 7) + path('M' + (x + 14 * k) + ',' + (y - 44 * k) + ' Q' + (x - 32 * k) + ',' + (y - 22 * k) + ' ' + (x + 14 * k) + ',' + y + ' Q' + (x - 32 * k) + ',' + (y + 22 * k) + ' ' + (x + 14 * k) + ',' + (y + 44 * k), c, 7); }
  function sun(x, y) { var o = '<circle cx="' + x + '" cy="' + y + '" r="20" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>', i, a; for (i = 0; i < 8; i += 1) { a = i * Math.PI / 4; o += path('M' + (x + 27 * Math.cos(a)).toFixed(1) + ',' + (y + 27 * Math.sin(a)).toFixed(1) + ' L' + (x + 38 * Math.cos(a)).toFixed(1) + ',' + (y + 38 * Math.sin(a)).toFixed(1), '#f59e0b', 5); } return o; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'cause') {
      s += helix(110, 84, 1.1, BLUE) + sun(290, 84);
      if (!done) return s + big(200, 226, '?', RED, 64);
      s += '<g class="found" data-n="' + n + '">';
      if (n < 2) s += path('M50,196 H170 M150,180 L170,196 L150,212', BLUE, 9); else s += path('M94,180 L126,212 M126,180 L94,212', RED, 9);
      if (n > 0) s += path('M350,196 H230 M250,180 L230,196 L250,212', '#f59e0b', 9); else s += path('M274,180 L306,212 M306,180 L274,212', RED, 9);
      return s + '</g>';
    }
    s += helix(200, 82, 1.1, BLUE);
    if (!done) return s + big(200, 226, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += helix(120, 204, 0.9, '#16a34a') + helix(280, 204, 0.9, '#ea580c') + path('M184,188 L216,220 M216,188 L184,220', INK, 6);
    if (n === 1) s += path('M110,176 L140,200 L124,208 L156,236', '#f59e0b', 8) + helix(230, 204, 0.9, BLUE) + '<circle cx="230" cy="204" r="13" fill="' + RED + '"/>';
    if (n === 2) s += path('M100,204 H170 M154,190 L170,204 L154,218', RED, 8) + helix(230, 204, 0.9, BLUE) + '<rect x="216" y="192" width="28" height="24" fill="' + RED + '" stroke="' + INK + '" stroke-width="3"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-environment-w', '.b12en .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12en .wk-seg{flex-wrap:wrap}.b12en .wk-seg button{min-height:46px;min-width:48px}.b12en .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12en'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CAUSES: CAUSES, BREEDS: BREEDS, cause: cause, breed: breed, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-environment/cause-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
