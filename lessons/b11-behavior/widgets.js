/* Widget for b11-behavior: (1) inborn, learned or both; (2) habituation, imprinting or learning by reward.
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
  /** born, taught: where the behaviour comes from. gain: a reward follows. early: set in the first hours of life. */
  function found(c) {
    if (c.game === 'source') return c.born && c.taught ? 2 : c.taught ? 1 : 0;
    return c.gain ? 2 : c.early ? 1 : 0;
  }
  var SOURCE = [q('Bẩm sinh', 'Inborn'), q('Học được', 'Learned'), q('Có cả hai', 'Both')];
  function source(id, born, taught, answer, ask, why) { return { id: id, game: 'source', born: born, taught: taught, opts: SOURCE, answer: answer, ask: ask, why: why }; }
  var SOURCES = [
    source('a1', 1, 0, 0, q('Nhện con nuôi riêng, chưa thấy mạng nào, vẫn giăng đúng kiểu loài mình. Từ đâu có?', 'A spider raised alone, never having seen a web, spins its species’ pattern. Where is it from?'), q('Bản vẽ nằm sẵn trong hệ thần kinh.', 'The plan is already in its nervous system.')),
    source('a2', 1, 1, 2, q('Chích choè con nuôi riêng vẫn hót, nhưng vụng; nghe chim lớn thì hót hay. Từ đâu có?', 'A magpie-robin raised alone still sings, but badly; hearing adults, it sings well. Where is it from?'), q('Khung có sẵn, giai điệu thì học.', 'The frame is inborn, the tune is learned.')),
    source('a3', 1, 1, 2, q('Mèo con tự biết rình và vồ, nhưng mẹ mang chuột sống về cho tập mới bắt giỏi. Từ đâu có?', 'Kittens stalk and pounce untaught, yet hunt well after their mother brings live mice. Where is it from?'), q('Bản năng cộng luyện tập.', 'Instinct plus practice.')),
    source('a4', 0, 1, 1, q('Một con khỉ rửa khoai cho sạch cát, rồi cả đàn bắt chước. Từ đâu có?', 'One monkey washed sand off sweet potatoes, then the troop copied. Where is it from?'), q('Đàn khỉ ở nơi khác không hề làm vậy.', 'Troops elsewhere do no such thing.')),
    source('a5', 0, 1, 1, q('Chó nhà con biết bắt tay khi nghe “chào”. Từ đâu có?', 'Your dog gives a paw when it hears “hello”. Where is it from?'), q('Không được thưởng thì nó đâu tự làm.', 'With no treats it would never have started.')),
    source('a6', 1, 0, 0, q('Rùa biển vừa nở, không có mẹ, bò thẳng ra phía biển sáng. Từ đâu có?', 'Sea turtles just hatched, with no mother there, crawl to the bright sea. Where is it from?'), q('Đèn trên bờ làm chúng bò nhầm vào trong.', 'Lights on shore lure them the wrong way.'))
  ];
  var LEARN = [q('Quen nhờn', 'Habituation'), q('In vết', 'Imprinting'), q('Có thưởng thì nhớ', 'Learning by reward')];
  function learn(id, gain, early, answer, ask, why) { return { id: id, game: 'learn', gain: gain, early: early, opts: LEARN, answer: answer, ask: ask, why: why }; }
  var LEARNS = [
    learn('b1', 1, 0, 2, q('Chuột tình cờ đạp cần, hạt rơi ra. Nó đạp ngày càng nhiều. Kiểu nào?', 'A rat steps on a lever by chance and a grain drops. It presses more and more. Which kind?'), q('Kết quả tốt làm hành động lặp lại.', 'A good result makes the action repeat.')),
    learn('b2', 0, 0, 0, q('Gà nghe máy bay ngày nào cũng qua, dần dần không chạy nấp nữa. Kiểu nào?', 'Hens hear a plane pass each day and slowly stop running for cover. Which kind?'), q('Lặp hoài mà vô hại thì thôi để ý.', 'If it keeps coming and does no harm, ignore it.')),
    learn('b3', 0, 0, 0, q('Chó nhà ga nằm ngủ ngay lúc tàu hú còi. Kiểu nào?', 'A station dog sleeps on as the train blows its whistle. Which kind?'), q('Nhờ vậy nó không phí sức cho chuyện vô hại.', 'It wastes no energy on something harmless.')),
    learn('b4', 0, 1, 1, q('Vịt con nở ra thấy con đầu tiên, rồi cứ đi theo con ấy. Kiểu nào?', 'Ducklings hatch, see you first, and follow you everywhere. Which kind?'), q('Chỉ xảy ra trong ít giờ đầu đời.', 'It happens just in the first hours of life.')),
    learn('b5', 0, 1, 1, q('Sếu con nuôi cứu hộ, người nuôi phải mặc đồ giống sếu từ lúc nở. Để tránh kiểu nào?', 'Rescued crane chicks are raised by keepers dressed as cranes from hatching. To avoid which kind?'), q('Nếu không, lớn lên chúng tưởng người là đồng loại.', 'Otherwise they grow up taking people for cranes.')),
    learn('b6', 1, 0, 2, q('Cá trong ao kéo tới khi nghe gõ thau, vì sau đó có cám. Kiểu nào?', 'Pond fish gather at the bang of a basin, since feed follows. Which kind?'), q('Tiếng gõ báo trước thức ăn.', 'The bang announces food.'))
  ];
  var GAMES = [
    { id: 'source', task: 'b11bh-t1', name: q('Từ đâu có', 'Where from'), rule: q('Hỏi: nuôi riêng thì nó có làm được không? Tập thêm có giỏi lên không?', 'Ask: could it do this if raised alone? Does practice make it better?'), cases: SOURCES },
    { id: 'learn', task: 'b11bh-t2', name: q('Học kiểu nào', 'How it learned'), rule: q('Hỏi: có được thưởng không? Có phải chỉ trong ít giờ đầu đời không?', 'Ask: is there a reward? Does it happen just in the first hours of life?'), cases: LEARNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function helix(x) { var s = '', i; for (i = 0; i < 3; i += 1) s += path('M' + (x - 24) + ',' + (60 + 54 * i) + ' Q' + (x + 30) + ',' + (74 + 54 * i) + ' ' + (x + 24) + ',' + (114 + 54 * i), BLUE, 8) + path('M' + (x + 24) + ',' + (60 + 54 * i) + ' Q' + (x - 30) + ',' + (74 + 54 * i) + ' ' + (x - 24) + ',' + (114 + 54 * i), '#db2777', 8); return s; }
  function book(x) { return '<rect x="' + (x - 60) + '" y="86" width="120" height="96" rx="8" fill="#fde68a" stroke="' + INK + '" stroke-width="5"/>' + path('M' + x + ',86 V182 M' + (x - 44) + ',112 H' + (x - 14) + ' M' + (x - 44) + ',136 H' + (x - 14) + ' M' + (x + 14) + ',112 H' + (x + 44) + ' M' + (x + 14) + ',136 H' + (x + 44), INK, 5); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'source') return s + (n === 0 ? helix(200) : n === 1 ? book(200) : helix(110) + book(286)) + '</g>';
    if (n === 0) return s + path('M40,230 H370', INK, 5) + [130, 90, 56, 28, 12].map(function (v, i) { return path('M' + (80 + 60 * i) + ',224 V' + (224 - v), '#7c3aed', 24); }).join('') + '</g>';
    if (n === 1) return s + dot(270, 120, 44, '#fcd9b6') + [60, 120, 180].map(function (x) { return dot(x, 176, 22, '#fde047') + path('M' + (x + 22) + ',178 H' + (x + 34), '#ea580c', 8); }).join('') + '</g>';
    return s + path('M40,230 H370', INK, 5) + [12, 28, 56, 90, 130].map(function (v, i) { return path('M' + (80 + 60 * i) + ',224 V' + (224 - v), '#16a34a', 24); }).join('') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-behavior-w', '.b11bh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11bh .wk-seg{flex-wrap:wrap}.b11bh .wk-seg button{min-height:46px;min-width:48px}.b11bh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11bh'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SOURCES: SOURCES, LEARNS: LEARNS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-behavior/learn-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
