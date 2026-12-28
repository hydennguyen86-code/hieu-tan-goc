/* Widget for b12-crispr: (1) will Cas9 cut, and where; (2) what the repaired gene looks like.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** cut game: guide = a guide RNA is there, gg = GG next to the site, off = it also fits somewhere unwanted. mend game: cut, tmpl = template copied, slip = letters lost or gained. */
  function found(c) { return c.game === 'cut' ? (!c.guide || !c.gg ? 1 : c.off ? 2 : 0) : (!c.cut || (!c.tmpl && !c.slip) ? 2 : c.tmpl ? 1 : 0); }
  var CUT = [q('Cắt đúng chỗ', 'Cuts the right place'), q('Không cắt', 'Does not cut'), q('Cắt cả chỗ không muốn', 'Cuts an unwanted place too')];
  function g1(id, guide, gg, off, answer, vi, e, why) { return { id: id, game: 'cut', guide: guide, gg: gg, off: off, opts: CUT, answer: answer, ask: q(vi, e), why: why }; }
  var CUTS = [
    g1('a1', 1, 1, 0, 0, 'RNA dẫn khớp đủ 20 chữ, cạnh đó có GG, cả bộ gene có đúng một chỗ như vậy', 'The guide fits all 20 letters, GG is next door, and the genome has just one such place', q('Đủ cả hai điều kiện.', 'Both conditions are met.')),
    g1('a2', 1, 1, 1, 2, 'Một gene khác lệch đúng một chữ so với RNA dẫn, cạnh cũng có GG', 'Another gene differs from the guide by just one letter, and has GG next door too', q('Gần giống quá, kéo có thể nhầm.', 'So alike that the scissors may slip.')),
    g1('a3', 1, 1, 1, 2, 'RNA dẫn trùng với một đoạn lặp lại khắp bộ gene', 'The guide matches a stretch repeated all over the genome', q('Kéo cắt hàng loạt, tế bào dễ chết.', 'Cuts everywhere; the cell may well die.')),
    g1('a4', 1, 0, 0, 1, 'RNA dẫn khớp đủ 20 chữ, nhưng cạnh đó không có GG', 'The guide fits all 20 letters, but there is no GG next door', q('Cas9 tìm GG trước, rồi mới thử khớp chữ.', 'Cas9 looks for GG first, then tests the letters.')),
    g1('a5', 0, 1, 0, 1, 'Có protein Cas9, nhưng quên cho RNA dẫn', 'Cas9 is there but the guide RNA was forgotten', q('Kéo không biết phải tới đâu.', 'The scissors have no idea where to go.')),
    g1('a6', 1, 1, 0, 0, 'Làm trên cây lúa: khớp đủ, cạnh có GG, không nơi nào khác giống', 'In a rice plant: full match, GG next door, nowhere else alike', q('DNA của lúa cũng viết bằng bốn chữ ấy.', 'Rice DNA is written in the same four letters.'))
  ];
  var MEND = [q('Gene thường hỏng', 'The gene usually breaks'), q('Gene đổi theo mẫu', 'The gene follows the template'), q('Gene y như cũ', 'The gene stays as it was')];
  function g2(id, cut, tmpl, slip, answer, vi, e, why) { return { id: id, game: 'mend', cut: cut, tmpl: tmpl, slip: slip, opts: MEND, answer: answer, ask: q(vi, e), why: why }; }
  var MENDS = [
    g2('b1', 0, 0, 0, 2, 'Cas9 không lọt được vào nhân tế bào', 'Cas9 never gets into the nucleus', q('Không cắt thì không có gì để vá.', 'No cut, nothing to mend.')),
    g2('b2', 1, 0, 1, 0, 'Cắt xong, tế bào dán vội hai đầu, rớt mất một chữ', 'After the cut the cell hurriedly glues the ends and loses a letter', q('Mọi bộ ba phía sau đều lệch.', 'Every triplet after it is shifted.')),
    g2('b3', 1, 0, 1, 0, 'Cắt xong, chỗ dán dư ra hai chữ', 'After the cut, the join has two extra letters', q('Dư cũng làm lệch khung đọc như thiếu.', 'Extra letters shift the reading just as missing ones do.')),
    g2('b4', 1, 1, 0, 1, 'Đưa kèm một đoạn DNA lành, tế bào chép theo', 'A healthy piece of DNA is supplied and the cell copies it', q('Tế bào coi đoạn ấy là bản gốc.', 'The cell takes that piece as the original.')),
    g2('b5', 1, 1, 0, 1, 'Đưa kèm đoạn DNA có đổi một chữ, tế bào chép theo', 'A piece with one changed letter is supplied and the cell copies it', q('Tế bào đâu biết chữ ấy là do người ta đổi.', 'The cell cannot know people changed that letter.')),
    g2('b6', 1, 0, 0, 2, 'Cắt xong, tế bào dán lại khít, không rớt chữ nào', 'After the cut the cell joins the ends with no letter lost', q('Rồi kéo lại tới cắt lần nữa.', 'Then the scissors come and cut again.'))
  ];
  var GAMES = [
    { id: 'cut', task: 'b12cp-t1', name: q('Kéo có cắt không', 'Will it cut'), rule: q('Cas9 cần RNA dẫn khớp chữ, và cần hai chữ GG ngay bên cạnh.', 'Cas9 needs a guide RNA that fits, and the letters GG right beside.'), cases: CUTS },
    { id: 'mend', task: 'b12cp-t2', name: q('Tế bào vá lại', 'The cell mends it'), rule: q('Sau đó gene thế nào?', 'What becomes of the gene?'), cases: MENDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dna(y, gap, mid) {
    var s = path(gap ? 'M44,' + y + ' H168 M232,' + y + ' H356 M44,' + (y + 44) + ' H168 M232,' + (y + 44) + ' H356' : 'M44,' + y + ' H356 M44,' + (y + 44) + ' H356', BLUE, 9);
    [70, 100, 130, 160, 240, 270, 300, 330].forEach(function (x) { s += path('M' + x + ',' + (y + 6) + ' V' + (y + 38), '#94a3b8', 6); });
    return s + (mid || '');
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0fdf4"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'cut') return s + (n === 2 ? dna(56, 1) + dna(166, 1) : dna(110, n === 0)) + '</g>';
    if (n === 1) return s + dna(110, 0, '<rect x="176" y="100" width="48" height="64" rx="6" fill="#86efac" stroke="' + INK + '" stroke-width="6"/>') + '</g>';
    if (n === 0) return s + dna(110, 0, path('M176,108 L224,156 M224,108 L176,156', RED, 11)) + '</g>';
    return s + dna(110, 0, path('M185,116 V148 M215,116 V148', '#94a3b8', 6)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-crispr-w', '.b12cp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12cp .wk-seg{flex-wrap:wrap}.b12cp .wk-seg button{min-height:46px;min-width:48px}.b12cp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12cp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CUTS: CUTS, MENDS: MENDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-crispr/scissors-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
