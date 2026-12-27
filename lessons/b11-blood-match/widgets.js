/* Widget for b11-blood-match: (1) whether red cells of a type suit a person; (2) what the immune system does with a graft.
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
  /** blood game: d = marks on the donor's red cells, r = marks of the person who receives. graft game: own = the marks match the body's own, drug = the calming medicine is taken every day. */
  function blood(c) { return c.d.indexOf('A') >= 0 && c.r.indexOf('A') < 0 ? 1 : c.d.indexOf('B') >= 0 && c.r.indexOf('B') < 0 ? 2 : 0; }
  function graft(c) { return c.own ? 0 : c.drug ? 2 : 1; }
  function found(c) { return c.game === 'blood' ? blood(c) : graft(c); }
  var BLOOD = [q('Hợp, truyền được', 'They match'), q('Dính chùm vì dấu A', 'They clump because of mark A'), q('Dính chùm vì dấu B', 'They clump because of mark B')];
  function g1(id, d, r, answer, vi, e, why) { return { id: id, game: 'blood', d: d, r: r, opts: BLOOD, answer: answer, ask: q(vi, e), why: why }; }
  var BAGS = [
    g1('a1', '', 'A', 0, 'Hồng cầu nhóm O cho người nhóm A', 'Red cells of type O for a type A person', q('Hồng cầu O trơn, chẳng có dấu nào để bị bắt.', 'Type O cells are bare, with nothing to be caught by.')),
    g1('a2', 'B', 'A', 2, 'Hồng cầu nhóm B cho người nhóm A', 'Red cells of type B for a type A person', q('Người nhóm A có sẵn kháng thể chống dấu B.', 'A type A person already has antibodies against B.')),
    g1('a3', 'AB', 'A', 2, 'Hồng cầu nhóm AB cho người nhóm A', 'Red cells of type AB for a type A person', q('Dấu A thì quen, dấu kia thì lạ.', 'The A mark is familiar, the other is not.')),
    g1('a4', 'A', '', 1, 'Hồng cầu nhóm A cho người nhóm O', 'Red cells of type A for a type O person', q('Người nhóm O có kháng thể chống cả hai dấu.', 'A type O person has antibodies against both marks.')),
    g1('a5', 'A', 'B', 1, 'Hồng cầu nhóm A cho người nhóm B', 'Red cells of type A for a type B person', q('Với người nhóm B, dấu A là khách lạ.', 'To a type B person, mark A is a stranger.')),
    g1('a6', 'B', 'AB', 0, 'Hồng cầu nhóm B cho người nhóm AB', 'Red cells of type B for a type AB person', q('Người AB quen cả hai dấu nên không chống dấu nào.', 'A type AB person knows both marks and fights neither.'))
  ];
  var GRAFT = [q('Để yên', 'It leaves it alone'), q('Tấn công, tạng hỏng dần', 'It attacks and the organ fails'), q('Muốn tấn công nhưng bị thuốc ghìm lại', 'It wants to attack, but medicine holds it back')];
  function g2(id, own, drug, answer, vi, e, why) { return { id: id, game: 'graft', own: own, drug: drug, opts: GRAFT, answer: answer, ask: q(vi, e), why: why }; }
  var GRAFTS = [
    g2('b1', false, true, 2, 'Nhận thận của chị gái, uống thuốc đều', 'A kidney from an older sister, medicine taken daily', q('Chị em ruột cũng khác nhau vài dấu.', 'Even sisters differ in a few marks.')),
    g2('b2', true, false, 0, 'Lấy da đùi của mình vá lên tay bị bỏng', 'Skin from your own thigh moved to a burned arm', q('Của mình thì mang dấu của mình.', 'What is yours carries your own marks.')),
    g2('b3', true, false, 0, 'Nhận thận của anh sinh đôi cùng trứng', 'A kidney from an identical twin', q('Hai người sinh từ một hợp tử nên bộ dấu như nhau.', 'Both came from a single zygote, so the marks are the same.')),
    g2('b4', false, false, 1, 'Nhận thận của người lạ, không có thuốc gì', 'A kidney from a stranger, with no medicine', q('Tế bào T nhận ra dấu lạ và kéo tới.', 'T cells notice the strange marks and move in.')),
    g2('b5', false, false, 1, 'Ghép gan được hai năm, thấy khoẻ nên bỏ thuốc', 'Two years after a liver graft, feeling fine and stopping the medicine', q('Thấy khoẻ chính là nhờ thuốc.', 'Feeling fine is the medicine at work.')),
    g2('b6', false, true, 2, 'Nhận tim của người vừa mất, uống thuốc đúng giờ', 'A heart from someone who has just died, medicine taken on time', q('Phải uống suốt đời và đi khám đều.', 'It is for life, with regular check-ups.'))
  ];
  var GAMES = [
    { id: 'blood', task: 'b11bt-t1', name: q('Túi máu này hợp không', 'Does this bag match'), rule: q('Chỉ xét dấu A và B trên hồng cầu. Chuyện gì xảy ra?', 'Look just at marks A and B on red cells. What happens?'), cases: BAGS },
    { id: 'graft', task: 'b11bt-t2', name: q('Cơ thể đối xử với tạng ghép', 'How the body treats a graft'), rule: q('Hệ miễn dịch sẽ làm gì?', 'What will the immune system do?'), cases: GRAFTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function cell(x, y, marks) {
    var s = '';
    if (marks.indexOf('A') >= 0) s += '<rect x="' + (x - 9) + '" y="' + (y - 50) + '" width="18" height="18" fill="#2563eb" stroke="' + INK + '" stroke-width="4"/>';
    if (marks.indexOf('B') >= 0) s += '<path d="M' + (x - 12) + ',' + (y + 50) + ' H' + (x + 12) + ' L' + x + ',' + (y + 32) + ' Z" fill="#facc15" stroke="' + INK + '" stroke-width="4"/>';
    return s + '<circle cx="' + x + '" cy="' + y + '" r="30" fill="#f87171" stroke="' + INK + '" stroke-width="5"/>';
  }
  function kidney(x, y, c) { return '<path d="M' + x + ',' + (y - 50) + ' Q' + (x + 56) + ',' + (y - 50) + ' ' + (x + 56) + ',' + y + ' Q' + (x + 56) + ',' + (y + 50) + ' ' + x + ',' + (y + 50) + ' Q' + (x - 18) + ',' + (y + 34) + ' ' + (x - 2) + ',' + y + ' Q' + (x - 18) + ',' + (y - 34) + ' ' + x + ',' + (y - 50) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="6"/>'; }
  function tee(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="#c4b5fd" stroke="' + INK + '" stroke-width="5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'blood') return s + (n === 0 ? cell(80, 140, c.d) + cell(200, 140, c.d) + cell(320, 140, c.d) : cell(150, 140, c.d) + cell(202, 140, c.d) + cell(254, 140, c.d)) + '</g>';
    if (n === 0) return s + kidney(180, 140, '#4ade80') + '</g>';
    if (n === 1) return s + kidney(180, 140, '#94a3b8') + tee(140, 100) + tee(136, 160) + tee(262, 100) + tee(262, 176) + '</g>';
    return s + kidney(220, 140, '#fdba74') + tee(80, 110) + tee(80, 170) + path('M144,64 V216', GREEN, 14) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-blood-match-w', '.b11bt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11bt .wk-seg{flex-wrap:wrap}.b11bt .wk-seg button{min-height:46px;min-width:48px}.b11bt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11bt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BAGS: BAGS, GRAFTS: GRAFTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-blood-match/marks', mount);
})(typeof window !== 'undefined' ? window : globalThis);
