/* Widget for p10-bow: (1) which kind of energy; (2) how one change alters the speed of the arrow.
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
  /** where game: form 0 elastic, 1 kinetic, 2 gravitational. speed game: dE = change of energy given to the arrow, dm = change of arrow mass. */
  function found(c) { return c.game === 'where' ? c.form : (c.dE - c.dm > 0 ? 0 : c.dE - c.dm < 0 ? 1 : 2); }
  var WHERE = [q('Thế năng đàn hồi', 'Elastic energy'), q('Động năng', 'Kinetic energy'), q('Thế năng trọng trường', 'Gravitational energy')];
  function g1(id, form, answer, vi, e, why) { return { id: id, game: 'where', form: form, opts: WHERE, answer: answer, ask: q(vi, e), why: why }; }
  var PLACES = [
    g1('a1', 0, 0, 'Dây cung đang kéo căng, đứng yên', 'A bow held at full draw', q('Hai cánh cung đang bị uốn cong.', 'Both limbs are being bent.')),
    g1('a2', 2, 2, 'Quả tạ treo yên trên cao', 'A weight hanging still, high up', q('Thả ra là nó rơi.', 'Let go and it falls.')),
    g1('a3', 2, 2, 'Nước trong hồ trên núi', 'Water in a mountain lake', q('Nước chảy xuống thì quay được máy phát.', 'Flowing down, it can turn a generator.')),
    g1('a4', 1, 1, 'Mũi tên vừa rời dây', 'An arrow just off the string', q('Dây đã thẳng lại, tên thì đang lao đi.', 'The string is straight again and the arrow is rushing off.')),
    g1('a5', 1, 1, 'Viên bi lăn trên sàn phẳng', 'A marble rolling on a flat floor', q('Nó đang chạy, không cao thêm cũng không bị bóp.', 'It moves, neither rising nor being squeezed.')),
    g1('a6', 0, 0, 'Lò xo trong bút bi đang bị ấn', 'The pressed spring in a pen', q('Nhả tay ra là nó bật lại.', 'Let go and it springs back.'))
  ];
  var SPEED = [q('Nhanh hơn', 'Faster'), q('Chậm hơn', 'Slower'), q('Như cũ', 'Just the same')];
  function g2(id, dE, dm, answer, vi, e, why) { return { id: id, game: 'speed', dE: dE, dm: dm, opts: SPEED, answer: answer, ask: q(vi, e), why: why }; }
  var SPEEDS = [
    g2('b1', 0, 0, 2, 'Đổi màu lông đuôi của tên', 'Change the colour of the feathers', q('Màu không thêm năng lượng cũng không thêm khối lượng.', 'Colour adds neither energy nor mass.')),
    g2('b2', 1, 0, 0, 'Kéo dây lùi xa thêm một chút', 'Draw the string back a little further', q('Tay sinh thêm công.', 'Your arm does more work.')),
    g2('b3', 1, 0, 0, 'Dùng cung cứng hơn, kéo xa như cũ', 'Use a stiffer bow, same draw', q('Cùng quãng đường mà lực lớn hơn.', 'The same distance with a bigger force.')),
    g2('b4', 0, 1, 1, 'Lắp mũi tên nặng hơn', 'Fit a heavier arrow', q('Năng lượng gần như cũ mà phải đẩy nhiều khối lượng hơn.', 'Nearly the same energy has more mass to push.')),
    g2('b5', -1, 0, 1, 'Mỏi tay, kéo chưa hết tầm đã buông', 'With tired arms, let go before full draw', q('Cung chưa được nạp đủ.', 'The bow was not fully loaded.')),
    g2('b6', 0, 0, 2, 'Đứng trên bậc cao hơn mà bắn', 'Shoot from a higher step', q('Lúc rời dây, cung và tên vẫn y vậy.', 'At the string, bow and arrow are unchanged.'))
  ];
  var GAMES = [
    { id: 'where', task: 'p10bw-t1', name: q('Năng lượng nằm đâu', 'Where is the energy'), rule: q('Phần năng lượng đáng kể nhất ở đây là loại nào?', 'Which kind of energy matters most here?'), cases: PLACES },
    { id: 'speed', task: 'p10bw-t2', name: q('Tên rời dây ra sao', 'Off the string'), rule: q('Chỉ đổi một điều này. Lúc rời dây, tên bay thế nào so với trước?', 'Change this one thing. How fast does the arrow leave, compared with before?'), cases: SPEEDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'where') {
      if (n === 0) s += path('M190,30 Q286,70 270,138 Q286,206 190,246', '#92400e', 14) + path('M190,30 L110,138 L190,246', INK, 6) + path('M110,138 H300 M284,124 L302,138 L284,152', BLUE, 8);
      if (n === 1) s += path('M130,138 H320 M296,116 L324,138 L296,160 M130,138 L112,120 M130,138 L112,156 M150,138 L132,120 M150,138 L132,156', BLUE, 10) + path('M40,104 H92 M30,138 H84 M40,172 H92', ORANGE, 8);
      if (n === 2) s += '<rect x="160" y="40" width="80" height="60" rx="8" fill="#94a3b8" stroke="' + INK + '" stroke-width="8"/>' + path('M200,116 V200 M180,180 L200,204 L220,180', RED, 9) + path('M60,240 H340', INK, 10);
      return s + '</g>';
    }
    var len = [230, 100, 165][n];
    s += path('M60,60 V216', '#92400e', 12) + path('M90,138 H' + (90 + len) + ' M' + (70 + len) + ',118 L' + (92 + len) + ',138 L' + (70 + len) + ',158', [GREEN, RED, BLUE][n], 12);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-bow-w', '.p10bw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10bw .wk-seg{flex-wrap:wrap}.p10bw .wk-seg button{min-height:46px;min-width:48px}.p10bw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10bw'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PLACES: PLACES, SPEEDS: SPEEDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-bow/bow-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
