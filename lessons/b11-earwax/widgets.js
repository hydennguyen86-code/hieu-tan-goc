/* Widget for b11-earwax: (1) which way wax goes; (2) ear care.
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
  /** way game: k = 0 outwards, 1 no effect, 2 pushed in. care game: w = 0 do it, 1 no need, 2 dangerous. */
  function found(c) { return c.game === 'way' ? c.k : c.w; }
  var WAYS = [q('Giúp ráy đi ra', 'Helps wax move out'), q('Không ảnh hưởng', 'Makes no difference'), q('Đẩy ráy vào sâu', 'Pushes wax deeper')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'way', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var DAYS = [
    g1('a1', 0, 0, 'Nhai cơm', 'Chewing your rice', q('Hàm cử động làm ống tai lay nhẹ.', 'The moving jaw jiggles the ear canal.')),
    g1('a2', 2, 2, 'Ngoáy bằng tăm bông', 'Poking with a cotton bud', q('Đầu bông gần bằng ống tai nên dồn ráy vào.', 'The tip nearly fills the canal and packs wax in.')),
    g1('a3', 2, 2, 'Nhét giấy vo tròn vào tai', 'Stuffing in a rolled tissue', q('Giấy dồn ráy vào, còn có thể kẹt lại.', 'It packs the wax in and may get stuck.')),
    g1('a4', 1, 1, 'Chải tóc', 'Brushing your hair', q('Lược không chạm tới ống tai.', 'The brush never reaches the canal.')),
    g1('a5', 1, 1, 'Đeo kính mát', 'Wearing sunglasses', q('Gọng kính chỉ nằm trên vành tai.', 'The arms just rest on the outer ear.')),
    g1('a6', 0, 0, 'Ngáp thật to', 'Giving a huge yawn', q('Hàm mở rộng cũng làm ống tai cử động.', 'A wide-open jaw moves the canal as well.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không cần thiết', 'No need'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'care', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CARES = [
    g2('b1', 2, 2, 'Đốt nến tai', 'Burning an ear candle', q('Có thể bỏng mà không lấy được ráy.', 'It can burn you and removes no wax.')),
    g2('b2', 0, 0, 'Lau vành tai bằng khăn ẩm', 'Wiping the outer ear with a damp cloth', q('Lau phần nhìn thấy là đủ.', 'Cleaning what you can see is enough.')),
    g2('b3', 0, 0, 'Đau tai thì nói ba mẹ', 'Telling your parents about earache', q('Đau tai cần người lớn coi sớm.', 'Earache needs an adult’s attention early.')),
    g2('b4', 1, 1, 'Đang khoẻ mà ngày nào cũng xịt rửa trong tai', 'Rinsing healthy ears inside every day', q('Tai khoẻ tự lo được.', 'Healthy ears look after themselves.')),
    g2('b5', 1, 1, 'Sáng nào cũng soi xem ráy tai màu gì', 'Checking the colour of your wax each morning', q('Vàng, nâu, khô hay ướt đều bình thường.', 'Yellow, brown, dry or wet: all normal.')),
    g2('b6', 2, 2, 'Dùng kẹp tóc móc tai', 'Scraping the ear with a hairpin', q('Trượt tay một chút là trúng màng nhĩ.', 'One slip and it hits the eardrum.'))
  ];
  var GAMES = [
    { id: 'way', task: 'b11rt-t1', name: q('Ráy đi đâu', 'Which way does wax go'), rule: q('Việc này làm gì với ráy tai?', 'What does this do to earwax?'), cases: DAYS },
    { id: 'care', task: 'b11rt-t2', name: q('Chăm tai', 'Ear care'), rule: q('Việc này thì sao?', 'What about this?'), cases: CARES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fffbeb"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'way') {
      s += '<rect x="80" y="92" width="240" height="90" fill="#ffffff"/>' + path('M80,92 H320 M80,182 H320', '#c2410c', 12) + path('M320,92 V182', INK, 7);
      if (n === 0) return s + '<circle cx="228" cy="137" r="20" fill="#d97706" stroke="' + INK + '" stroke-width="5"/>' + path('M190,137 H116 M138,115 L114,137 L138,159', GREEN, 12) + '</g>';
      if (n === 1) return s + '<circle cx="200" cy="137" r="20" fill="#d97706" stroke="' + INK + '" stroke-width="5"/></g>';
      return s + '<circle cx="288" cy="137" r="20" fill="#d97706" stroke="' + INK + '" stroke-width="5"/>' + path('M112,137 H240 M218,115 L242,137 L218,159', RED, 12) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + '<path d="M200,54 L306,214 H94 Z" fill="#fde047" stroke="' + INK + '" stroke-width="9"/>' + big(200, 196, '!', INK, 92) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-earwax-w', '.b11rt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11rt .wk-seg{flex-wrap:wrap}.b11rt .wk-seg button{min-height:46px;min-width:48px}.b11rt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11rt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DAYS: DAYS, CARES: CARES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-earwax/canal-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
