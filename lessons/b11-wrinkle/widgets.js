/* Widget for b11-wrinkle: (1) what made a fold in the skin; (2) whether soaked skin wrinkles.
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
  /** fold game: k = 0 vessels narrowed, 1 ageing skin, 2 built-in creases. soak game: w = 0 wrinkles, 1 stays smooth, 2 slow or weak wrinkling. */
  function found(c) { return c.game === 'fold' ? c.k : c.w; }
  var FOLD = [q('Mạch máu co lại', 'Vessels narrowing'), q('Da kém đàn hồi dần', 'Skin losing its spring'), q('Nếp có sẵn để gập', 'A built-in crease')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'fold', k: k, opts: FOLD, answer: answer, ask: q(vi, e), why: why }; }
  var FOLDS = [
    g1('a1', 0, 0, 'Đầu ngón tay sau nửa giờ ở hồ bơi', 'Fingertips after half an hour in a pool', q('Lau khô một lúc là phẳng lại.', 'Dry off and they are soon smooth.')),
    g1('a2', 2, 2, 'Đường chỉ trong lòng bàn tay', 'The lines across your palm', q('Chúng có từ khi con còn trong bụng mẹ.', 'You had them before you were born.')),
    g1('a3', 2, 2, 'Nếp ngang trên khớp ngón tay', 'The lines over your knuckles', q('Nhờ có da dư, khớp mới gập được.', 'Spare skin lets the joint bend.')),
    g1('a4', 1, 1, 'Nếp ở đuôi mắt của bà', 'The lines by Grandma’s eyes', q('Collagen và elastin giảm dần theo tuổi.', 'Collagen and elastin fall with age.')),
    g1('a5', 1, 1, 'Da cổ người làm đồng nhiều năm dưới nắng', 'The neck of someone who farmed for years in the sun', q('Tia UV làm hỏng sợi đàn hồi.', 'UV light damages the springy fibres.')),
    g1('a6', 0, 0, 'Ngón chân sau một buổi lội ruộng', 'Toes after a morning wading in a paddy', q('Chân cũng có phản ứng như tay.', 'Feet respond just as hands do.'))
  ];
  var SOAK = [q('Nhăn rõ', 'Clear wrinkles'), q('Gần như không nhăn', 'Hardly any wrinkles'), q('Nhăn chậm hoặc yếu', 'Slow or faint wrinkles')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'soak', w: w, opts: SOAK, answer: answer, ask: q(vi, e), why: why }; }
  var DIPS = [
    g2('b1', 2, 2, 'Bàn tay lành, nước mát 20 °C, 10 phút', 'A healthy hand, cool 20 °C water, 10 minutes', q('Nước ấm làm phản ứng tới nhanh hơn.', 'Warm water brings the response on faster.')),
    g2('b2', 0, 0, 'Bàn tay lành, nước ấm 40 °C, 30 phút', 'A healthy hand, warm 40 °C water, 30 minutes', q('Đây đúng là cách bác sĩ làm phép thử.', 'This is just how doctors run the test.')),
    g2('b3', 0, 0, 'Ngón chân lành trong giày ướt cả buổi', 'Healthy toes in wet shoes all morning', q('Nhớ thay vớ: da ướt lâu dễ trầy và nhiễm nấm.', 'Change your socks: skin wet for long chafes and catches fungus.')),
    g2('b4', 1, 1, 'Mu bàn tay lành, ngâm 30 phút', 'The back of a healthy hand, 30 minutes', q('Da ở đây mỏng, khác với da đầu ngón.', 'The skin here is thin, unlike a fingertip’s.')),
    g2('b5', 1, 1, 'Ngón tay có dây thần kinh vừa bị đứt', 'A finger whose nerve has just been cut', q('Không ai truyền lệnh tới đó.', 'Nothing carries the order there.')),
    g2('b6', 2, 2, 'Ngón có dây thần kinh đang mọc lại dở dang', 'A finger whose nerve is halfway regrown', q('Nếp nhăn trở lại dần theo dây thần kinh.', 'Wrinkles come back along with the nerve.'))
  ];
  var GAMES = [
    { id: 'fold', task: 'b11nh-t1', name: q('Nếp này do đâu', 'What made this fold'), rule: q('Nếp trên da này do đâu?', 'What caused this fold in the skin?'), cases: FOLDS },
    { id: 'soak', task: 'b11nh-t2', name: q('Ngâm rồi sao', 'After the soak'), rule: q('Ngâm nước xong thì da thế nào?', 'What does the skin do after soaking?'), cases: DIPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'fold') {
      if (n === 0) return s + path('M70,96 Q200,150 330,96 M70,180 Q200,126 330,180', RED, 16) + path('M200,34 V96 M180,76 L200,96 L220,76 M200,242 V180 M180,200 L200,180 L220,200', INK, 9) + '</g>';
      if (n === 1) return s + path('M60,90 Q90,60 120,90 Q150,120 180,90 Q210,60 240,90 Q270,120 300,90 Q320,70 340,84', '#a16207', 13) + path('M60,150 Q90,120 120,150 Q150,180 180,150 Q210,120 240,150 Q270,180 300,150 Q320,130 340,144', '#a16207', 13) + path('M80,210 H130 M170,210 H220 M260,210 H310', GREEN, 11) + '</g>';
      return s + '<rect x="60" y="90" width="280" height="96" rx="48" fill="#fcd9b6" stroke="' + INK + '" stroke-width="9"/>' + path('M190,96 V180 M212,96 V180', INK, 8) + '</g>';
    }
    s += '<path d="M120,250 V130 Q120,36 200,36 Q280,36 280,130 V250 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="9"/>';
    if (n === 0) s += path('M164,76 V150 M188,66 V166 M212,66 V166 M236,76 V150', '#9a3412', 9);
    if (n === 2) s += path('M188,84 V122 M212,84 V122', '#9a3412', 6);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-wrinkle-w', '.b11nh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11nh .wk-seg{flex-wrap:wrap}.b11nh .wk-seg button{min-height:46px;min-width:48px}.b11nh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11nh'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FOLDS: FOLDS, DIPS: DIPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-wrinkle/skin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
