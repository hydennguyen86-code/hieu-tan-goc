/* Widget for b11-stress: (1) which way something pushes the body; (2) how much help is needed.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (km|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** pedal game: d = push on the body's alarm (+ speeds up, - calms, 0 nothing). help game: level 0 = passes by itself, 1 = tell an adult, 2 = help this minute. */
  function found(c) { return c.game === 'pedal' ? (c.d > 0 ? 0 : c.d < 0 ? 2 : 1) : (c.level === 2 ? 0 : c.level === 0 ? 1 : 2); }
  var PED = [q('Đạp ga', 'Gas pedal'), q('Không đụng gì', 'Neither'), q('Đạp phanh', 'Brake')];
  function g1(id, d, answer, vi, e, why) { return { id: id, game: 'pedal', d: d, opts: PED, answer: answer, ask: q(vi, e), why: why }; }
  var PEDALS = [
    g1('a1', 1, 0, 'Con chó lạ lao ra sủa', 'A strange dog rushes out barking', q('Tim vọt lên trước cả khi con kịp nghĩ.', 'Your heart leaps before you can think.')),
    g1('a2', -1, 2, 'Ngồi dựa vào người mình thương', 'Leaning against someone you love', q('Cơ thể đọc ra rằng mình đang an toàn.', 'The body reads this as being safe.')),
    g1('a3', -1, 2, 'Ngủ say', 'Deep asleep', q('Tim chậm, huyết áp hạ.', 'The heart slows and blood pressure drops.')),
    g1('a4', 0, 1, 'Đổi hình nền điện thoại', 'Changing your phone wallpaper', q('Chẳng có gì đáng báo động.', 'Nothing here to raise an alarm.')),
    g1('a5', 0, 1, 'Cắt móng tay', 'Trimming your nails', q('Việc quen tay, cơ thể không để ý.', 'A routine job the body ignores.')),
    g1('a6', 1, 0, 'Nằm trên giường nhớ lại lúc bị mắng trước lớp', 'Lying in bed, reliving being told off in class', q('Chỉ nghĩ thôi cũng đủ bật báo động.', 'Just the thought is enough to set it off.'))
  ];
  var HELP = [q('Cần giúp ngay lúc này', 'Help this very minute'), q('Bình thường, sẽ qua', 'Normal, it will pass'), q('Nên kể với người lớn', 'Worth telling an adult')];
  function g2(id, level, answer, vi, e, why) { return { id: id, game: 'help', level: level, opts: HELP, answer: answer, ask: q(vi, e), why: why }; }
  var HELPS = [
    g2('b1', 1, 2, 'Cả tháng nay lo tới mức khó ngủ', 'So worried that sleep has been hard all month', q('Kéo dài và đụng tới giấc ngủ thì đừng ôm một mình.', 'When it lasts and spoils sleep, do not carry it alone.')),
    g2('b2', 2, 0, 'Bạn nói không muốn sống nữa', 'A friend says they no longer want to live', q('Luôn tin là thật. Ở cạnh bạn và gọi người lớn.', 'Always take it as real. Stay close and fetch an adult.')),
    g2('b3', 2, 0, 'Bạn đang tự làm mình đau', 'A friend is hurting themself', q('Không trách mắng. Gọi người lớn tới liền.', 'No scolding. Get an adult at once.')),
    g2('b4', 0, 1, 'Hồi hộp trước giờ thi, thi xong là hết', 'Nervous before a test, fine after it', q('Báo động bật rồi tắt, đúng như nó phải làm.', 'The alarm went on and off, just as it should.')),
    g2('b5', 0, 1, 'Buồn một tối vì đội mình thua', 'Sad for an evening because your team lost', q('Buồn có lí do rồi nguôi dần.', 'Sadness with a reason, fading by itself.')),
    g2('b6', 1, 2, 'Bỏ hết những môn từng mê, tránh mặt bạn bè', 'Dropping all the things once loved, avoiding friends', q('Thay đổi như vậy là một cách kêu giúp.', 'A change like that is a way of asking for help.'))
  ];
  var GAMES = [
    { id: 'pedal', task: 'b11cg-t1', name: q('Ga hay phanh', 'Gas or brake'), rule: q('Việc này đẩy cơ thể về phía nào?', 'Which way does this push the body?'), cases: PEDALS },
    { id: 'help', task: 'b11cg-t2', name: q('Cần giúp tới mức nào', 'How much help is needed'), rule: q('Gặp chuyện này thì sao?', 'What does this call for?'), cases: HELPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'pedal') return s + (n === 0 ? path('M40,150 H100 L124,60 L152,220 L176,150 H200 L224,60 L252,220 L276,150 H300 L324,60 L346,200 L360,150', RED, 9) : n === 1 ? path('M40,150 H130 L160,90 L190,206 L214,150 H360', '#64748b', 9) : path('M40,150 H170 L190,120 L210,176 L226,150 H360', GREEN, 9)) + '</g>';
    if (n === 1) return s + path('M130,140 L180,190 L276,84', GREEN, 20) + '</g>';
    s += '<circle cx="150" cy="96" r="30" fill="#fed7aa"/><rect x="116" y="134" width="68" height="90" rx="20" fill="' + BLUE + '"/>';
    return s + '<circle cx="250" cy="' + (n === 0 ? 76 : 96) + '" r="' + (n === 0 ? 34 : 30) + '" fill="#fed7aa"/><rect x="' + (n === 0 ? 210 : 216) + '" y="' + (n === 0 ? 118 : 134) + '" width="' + (n === 0 ? 80 : 68) + '" height="' + (n === 0 ? 106 : 90) + '" rx="20" fill="' + (n === 0 ? RED : ORANGE) + '"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-stress-w', '.b11cg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11cg .wk-seg{flex-wrap:wrap}.b11cg .wk-seg button{min-height:46px;min-width:48px}.b11cg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11cg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PEDALS: PEDALS, HELPS: HELPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-stress/pedals', mount);
})(typeof window !== 'undefined' ? window : globalThis);
