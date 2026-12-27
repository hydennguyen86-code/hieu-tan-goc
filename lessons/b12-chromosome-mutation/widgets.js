/* Widget for b12-chromosome-mutation: (1) lost, repeated or inverted piece; (2) aneuploid, normal or polyploid from the count.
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
  /** piece game: shorter = lost, longer = repeated, same length = turned round. count game: same number = normal, whole extra sets = polyploid, a few more or less = aneuploid. */
  function piece(c) { return c.to.length < 6 ? 0 : c.to.length > 6 ? 1 : 2; }
  function count(c) { var d = c.after - c.base; return d === 0 ? 1 : d % (c.base / 2) === 0 ? 2 : 0; }
  function found(c) { return c.game === 'piece' ? piece(c) : count(c); }
  var PT = [q('Mất đoạn', 'Deletion'), q('Lặp đoạn', 'Duplication'), q('Đảo đoạn', 'Inversion')];
  function m(id, to, answer, why) { return { id: id, game: 'piece', to: to, opts: PT, answer: answer, ask: q('Trước: ABCDEF. Sau: ' + to + '. Đây là dạng nào?', 'Before: ABCDEF. After: ' + to + '. Which kind is this?'), why: why }; }
  var PIECES = [
    m('a1', 'ABEF', 0, q('C và D không còn.', 'C and D are gone.')),
    m('a2', 'ABEDCF', 2, q('Khúc CDE quay ngược đầu.', 'The piece CDE is turned round.')),
    m('a3', 'CBADEF', 2, q('Khúc ABC quay ngược đầu.', 'The piece ABC is turned round.')),
    m('a4', 'ABCBCDEF', 1, q('Khúc BC có hai lần.', 'The piece BC is there twice.')),
    m('a5', 'ABCDEEF', 1, q('E có hai lần.', 'E is there twice.')),
    m('a6', 'ABCDE', 0, q('Mất khúc ở đầu mút.', 'The end piece is lost.'))
  ];
  var CT = [q('Lệch bội', 'Aneuploid'), q('Số lượng bình thường', 'Normal number'), q('Đa bội', 'Polyploid')];
  function r(id, v, e, base, after, answer, why) { return { id: id, game: 'count', base: base, after: after, opts: CT, answer: answer, ask: q(v + ' thường có ' + base + ' nhiễm sắc thể. Cây này có ' + after + '. Nó thuộc loại nào?', e + ' usually has ' + base + ' chromosomes. This plant has ' + after + '. Which kind is it?'), why: why }; }
  var COUNTS = [
    r('b1', 'Ngô', 'Maize', 20, 30, 2, q('Thêm hẳn một bộ 10 chiếc.', 'One whole extra set of 10.')),
    r('b2', 'Ngô', 'Maize', 20, 21, 0, q('Thừa đúng một chiếc.', 'Just one extra.')),
    r('b3', 'Cà chua', 'A tomato', 24, 23, 0, q('Thiếu đúng một chiếc.', 'Just one missing.')),
    r('b4', 'Hành', 'An onion', 16, 16, 1, q('Đủ tám cặp.', 'All eight pairs are there.')),
    r('b5', 'Đậu Hà Lan', 'A pea', 14, 14, 1, q('Đủ bảy cặp.', 'All seven pairs are there.')),
    r('b6', 'Hành', 'An onion', 16, 32, 2, q('Gấp đôi cả bộ.', 'The whole set is doubled.'))
  ];
  var GAMES = [
    { id: 'piece', task: 'b12cm-t1', name: q('Khúc nào lạ', 'Odd piece'), rule: q('Mỗi chữ là một đoạn. So hai dãy: có chữ nào mất, lặp lại hay đổi chiều không?', 'Each letter is a piece. Compare: is any letter lost, repeated or in reverse order?'), cases: PIECES },
    { id: 'count', task: 'b12cm-t2', name: q('Đếm chiếc', 'Count them'), rule: q('Lệch vài chiếc: lệch bội. Thêm hẳn cả bộ: đa bội.', 'A few more or fewer: aneuploid. Whole extra sets: polyploid.'), cases: COUNTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function box(x, y, c) { return '<rect x="' + x + '" y="' + y + '" width="42" height="52" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var COL = { A: '#bfdbfe', B: '#fde68a', C: '#bbf7d0', D: '#fecaca', E: '#ddd6fe', F: '#fed7aa' };
  function row(s, y) { var x = 200 - s.length * 21, o = '', i; for (i = 0; i < s.length; i += 1) o += box(x + i * 42, y, COL[s[i]]) + big(x + 21 + i * 42, y + 35, s[i], INK, 26); return o; }
  function bars(n, y, from, c) { var x = 200 - n * 5.5 + 5.5, o = '', i; for (i = 0; i < n; i += 1) o += path('M' + (x + i * 11).toFixed(1) + ',' + y + ' V' + (y + 56), i >= from ? c : BLUE, 6); return o; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    s += c.game === 'piece' ? row('ABCDEF', 36) : bars(c.base, 34, 99, BLUE);
    if (!done) return s + big(200, 212, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    s += c.game === 'piece' ? row(c.to, 164) : bars(c.after, 164, c.base, n === 2 ? '#16a34a' : RED);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-chromosome-mutation-w', '.b12cm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12cm .wk-seg{flex-wrap:wrap}.b12cm .wk-seg button{min-height:46px;min-width:48px}.b12cm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12cm'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PIECES: PIECES, COUNTS: COUNTS, piece: piece, count: count, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-chromosome-mutation/count-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
