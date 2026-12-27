/* Widget for b11-animal-growth: (1) kind of metamorphosis; (2) which gland is behind a change.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|ATP|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** same: young look like adults. pupa: a resting stage. brain: sets body pace and brain growth. sexual: puberty signs. */
  function found(c) {
    if (c.game === 'shape') return c.same ? 0 : c.pupa ? 1 : 2;
    return c.sexual ? 2 : c.brain ? 1 : 0;
  }
  var SHAPE = [q('Không biến thái', 'No change'), q('Hoàn toàn', 'Complete'), q('Không hoàn toàn', 'Incomplete')];
  function shape(id, same, pupa, answer, ask, why) { return { id: id, game: 'shape', same: same, pupa: pupa, opts: SHAPE, answer: answer, ask: ask, why: why }; }
  var SHAPES = [
    shape('a1', 1, 0, 0, q('Mèo con mới đẻ đã có bốn chân, có đuôi như mèo mẹ. Kiểu biến thái nào?', 'A newborn kitten already has four legs and a tail like its mother. Which kind of metamorphosis?'), q('Chỉ to ra, không đổi hình.', 'It gets bigger with no change of shape.')),
    shape('a2', 0, 0, 2, q('Châu chấu con giống bố mẹ nhưng chưa có cánh, lột vỏ vài lần thì cánh dài. Kiểu nào?', 'A young grasshopper looks like its parents but has no wings; they lengthen over several moults. Which kind?'), q('Có đổi, nhưng đổi từ từ, không nằm im ngày nào.', 'It changes bit by bit, with no resting stage.')),
    shape('a3', 0, 0, 2, q('Gián con không cánh, màu nhạt, chạy lung tung và ăn y như gián lớn. Kiểu nào?', 'Baby cockroaches are pale and wingless, yet run and eat just as adults do. Which kind?'), q('Con non và con lớn tranh nhau cùng món ăn.', 'Young and adults compete for the same food.')),
    shape('a4', 0, 1, 1, q('Tằm ăn lá dâu, nhả tơ làm kén, nằm im rồi chui ra thành ngài. Kiểu nào?', 'A silkworm eats mulberry, spins a cocoon, lies still, then leaves as a moth. Which kind?'), q('Trong kén, cơ thể được dựng lại gần hết.', 'Inside the cocoon most of the body is rebuilt.')),
    shape('a5', 0, 1, 1, q('Giòi trắng không chân, hoá nhộng nâu, rồi thành ruồi bay. Kiểu nào?', 'A white legless maggot becomes a brown pupa, then a flying housefly. Which kind?'), q('Giòi và ruồi khác hẳn nhau, giữa có lúc nằm im.', 'Maggot and fly differ completely, with a still stage between.')),
    shape('a6', 1, 0, 0, q('Gà con mới nở đã có mỏ, cánh và hai chân như gà mẹ. Kiểu nào?', 'A chick just hatched already has a beak, wings and two legs like the hen. Which kind?'), q('Lông tơ thay bằng lông vũ, còn thân hình vẫn vậy.', 'Down gives way to feathers, but the body plan stays.'))
  ];
  var GLAND = [q('Tuyến yên (GH)', 'Pituitary (GH)'), q('Tuyến giáp', 'Thyroid'), q('Tuyến sinh dục', 'Sex glands')];
  function gland(id, brain, sexual, answer, ask, why) { return { id: id, game: 'gland', brain: brain, sexual: sexual, opts: GLAND, answer: answer, ask: ask, why: why }; }
  var GLANDS = [
    gland('b1', 0, 1, 2, q('Bạn trai lớp 8 vỡ giọng, ria mép lấm tấm. Hormone của tuyến nào?', 'An eighth-grade boy’s voice breaks and a faint moustache appears. A hormone from which gland?'), q('Testosterone, dấu hiệu tuổi dậy thì.', 'Testosterone, a sign of puberty.')),
    gland('b2', 0, 0, 0, q('Một người có khối u từ nhỏ, xương dài mãi, cao hơn 2 m rưỡi. Thừa hormone của tuyến nào?', 'A person with a tumour since childhood keeps growing, past two and a half metres. Too much from which gland?'), q('Hormone tăng trưởng thừa lúc xương còn dài được.', 'Growth hormone in excess while bones could lengthen.')),
    gland('b3', 0, 0, 0, q('Một bé rất thấp so với tuổi, thân hình cân đối, học vẫn giỏi. Thiếu hormone của tuyến nào?', 'A child is very short for their age, well-proportioned and bright at school. Too little from which gland?'), q('Trí óc bình thường nên không phải do tuyến ở cổ.', 'A normal mind rules out the gland in the neck.')),
    gland('b4', 1, 0, 1, q('Nòng nọc rụng đuôi, mọc chân, lên bờ. Hormone của tuyến nào?', 'A tadpole loses its tail, grows legs and climbs ashore. A hormone from which gland?'), q('Thyroxine bật công tắc biến đổi.', 'Thyroxine switches the change on.')),
    gland('b5', 1, 0, 1, q('Bé sơ sinh được lấy giọt máu gót chân. Thiếu chất này thì vừa chậm lớn vừa chậm khôn. Của tuyến nào?', 'A newborn gives a drop of heel blood. Lacking this hormone slows both body and mind. From which gland?'), q('Phát hiện sớm, uống thuốc là lớn lên bình thường.', 'Found early and treated, the baby grows up well.')),
    gland('b6', 0, 1, 2, q('Gà trống bị thiến thì mào nhỏ, ít gáy, không đá nhau. Mất hormone của tuyến nào?', 'A neutered rooster has a small comb, seldom crows and does not fight. It lost hormones of which gland?'), q('Tuyến ấy tạo cả tinh trùng lẫn dáng con trống.', 'That gland makes both sperm and male looks.'))
  ];
  var GAMES = [
    { id: 'shape', task: 'b11ag-t1', name: q('Đổi hình kiểu nào', 'How shape changes'), rule: q('Hỏi: con non giống bố mẹ không? Nếu khác, có lúc nằm im làm nhộng không?', 'Ask: do the young look like adults? If not, is there a still pupa stage?'), cases: SHAPES },
    { id: 'gland', task: 'b11ag-t2', name: q('Tuyến nào', 'Which gland'), rule: q('Hỏi: có dấu hiệu dậy thì không? Có ảnh hưởng tới trí óc hay biến thái không? Nếu không, còn lại là xương dài ngắn.', 'Ask: any signs of puberty? Any effect on the mind or metamorphosis? If neither, it is bone length.'), cases: GLANDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function oval(x, y, a, b, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function chick(x, y, k) { return path('M' + (x - 6 * k) + ',' + (y + 14 * k) + ' V' + (y + 28 * k) + ' M' + (x + 6 * k) + ',' + (y + 14 * k) + ' V' + (y + 28 * k), '#ea580c', 5) + oval(x, y, 24 * k, 17 * k, '#fde047') + dot(x + 20 * k, y - 18 * k, 11 * k, '#fde047') + path('M' + (x + 31 * k) + ',' + (y - 18 * k) + ' H' + (x + 38 * k), '#ea580c', 6); }
  function hopper(x, y, k, wing) { return oval(x, y, 34 * k, 11 * k, '#84cc16') + (wing ? oval(x - 8, y - 14, 34, 9, '#d9f99d') : '') + path('M' + (x - 10 * k) + ',' + (y + 8 * k) + ' L' + (x - 24 * k) + ',' + (y - 24 * k) + ' L' + (x - 34 * k) + ',' + (y + 26 * k), '#4d7c0f', 6); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'shape') {
      if (n === 0) return s + chick(80, 160, 1) + path('M140,140 H190 M178,128 L190,140 L178,152', INK, 6) + chick(280, 140, 2) + '</g>';
      if (n === 1) return s + [40, 62, 84, 106].map(function (x) { return dot(x, 140, 15, '#84cc16'); }).join('') + path('M132,140 H156 M146,130 L156,140 L146,150', INK, 6) + oval(192, 140, 20, 40, '#b45309') + path('M226,140 H250 M240,130 L250,140 L240,150', INK, 6) + oval(292, 116, 24, 32, '#fdba74') + oval(348, 116, 24, 32, '#fdba74') + oval(320, 140, 8, 42, '#78350f') + '</g>';
      return s + hopper(70, 150, 1, 0) + path('M118,140 H146 M136,130 L146,140 L136,150', INK, 6) + hopper(206, 146, 1, 0) + path('M252,140 H280 M270,130 L280,140 L270,150', INK, 6) + hopper(340, 146, 1, 1) + '</g>';
    }
    s += '<circle cx="200" cy="58" r="36" fill="#fcd9b6" stroke="' + INK + '" stroke-width="4"/><rect x="188" y="92" width="24" height="24" fill="#fcd9b6"/><rect x="150" y="114" width="100" height="132" rx="26" fill="#fcd9b6" stroke="' + INK + '" stroke-width="4"/>';
    return s + (n === 0 ? dot(200, 58, 12, RED) : n === 1 ? dot(200, 104, 12, RED) : dot(184, 222, 12, RED) + dot(216, 222, 12, RED)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-animal-growth-w', '.b11ag .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11ag .wk-seg{flex-wrap:wrap}.b11ag .wk-seg button{min-height:46px;min-width:48px}.b11ag .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11ag'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SHAPES: SHAPES, GLANDS: GLANDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-animal-growth/change-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
