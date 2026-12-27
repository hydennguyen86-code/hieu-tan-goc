/* Widget for b12-darwin: (1) who selects: people, surroundings or nobody; (2) how food shifts an inherited beak.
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
  /** who game: inherited = passes to young; people = humans choose the parents. beak game: hard or tiny food favours one inherited beak; otherwise the mix stays. */
  function who(c) { return !c.inherited ? 2 : c.people ? 0 : 1; }
  function beak(c) { return !c.inherited || c.food === 'mixed' ? 1 : c.food === 'hard' ? 2 : 0; }
  function found(c) { return c.game === 'who' ? who(c) : beak(c); }
  var WT = [q('Người chọn', 'People choose'), q('Môi trường chọn', 'Surroundings choose'), q('Không phải chọn lọc', 'Not selection')];
  function o(id, inherited, people, v, e, answer, why) { return { id: id, game: 'who', inherited: inherited, people: people, opts: WT, answer: answer, ask: q(v + '. Ai chọn?', e + '. Who is choosing?'), why: why }; }
  var WHOS = [
    o('a1', true, true, 'Người nuôi giữ lại gà đẻ nhiều trứng để gây giống', 'A farmer keeps the best layers to breed from', 0, q('Người quyết định con nào làm bố mẹ.', 'A person decides which become parents.')),
    o('a2', false, false, 'Chạy bộ mỗi sáng, bắp chân của một người khoẻ lên', 'Running each morning makes one person’s calves stronger', 2, q('Đổi trong một đời, không truyền cho con.', 'A change within one life, not passed on.')),
    o('a3', false, false, 'Chậu cây trong phòng nghiêng dần về phía cửa sổ', 'A potted plant indoors leans toward the window', 2, q('Cây ấy vẫn là cây ấy, gene không đổi.', 'It is the same plant with the same genes.')),
    o('a4', true, false, 'Rừng nhiều tuyết, thỏ lông trắng ít bị cáo thấy hơn', 'In snowy woods foxes spot white hares less often', 1, q('Cáo và tuyết quyết định con nào còn sống.', 'Foxes and snow decide who lives.')),
    o('a5', true, false, 'Hoa thơm hơn được ong ghé nhiều nên có nhiều hạt hơn', 'Sweeter-smelling flowers get more bees and set more seed', 1, q('Con ong không hề có ý tạo giống.', 'The bee has no plan to breed anything.')),
    o('a6', true, true, 'Người chơi cá chỉ cho cặp vây dài nhất đẻ', 'A fish keeper breeds just the pair with the longest fins', 0, q('Ra tự nhiên, vây ấy lại làm cá bơi chậm.', 'In the wild such fins would slow the fish.'))
  ];
  var BT = [q('Mỏ nhỏ nhiều lên', 'More small beaks'), q('Gần như cũ', 'Much as before'), q('Mỏ to nhiều lên', 'More big beaks')];
  function r(id, food, inherited, v, e, answer, why) { return { id: id, game: 'beak', food: food, inherited: inherited, opts: BT, answer: answer, ask: q(v + '. Vài đời sau thì sao?', e + '. What of later generations?'), why: why }; }
  var BEAKS = [
    r('b1', 'hard', true, 'Hạn hán, chỉ còn hạt to và rất cứng', 'Drought: just large, very hard seeds are left', 2, q('Mỏ to cắn vỡ được nên sống nhiều hơn.', 'Big beaks crack them, so more survive.')),
    r('b2', 'tiny', true, 'Mưa nhiều, cỏ mọc khắp nơi, toàn hạt nhỏ xíu', 'Much rain, grass everywhere, all seeds tiny', 0, q('Mỏ nhỏ nhặt nhanh, lại cần ít thức ăn.', 'Small beaks pick fast and need less food.')),
    r('b3', 'tiny', true, 'Đảo ít cây, chim sống nhờ rệp bé tí trên lá', 'An island with few trees; birds live on tiny aphids', 0, q('Mỏ mảnh gắp rệp dễ hơn.', 'A slim beak picks aphids more easily.')),
    r('b4', 'mixed', true, 'Hạt nào cũng có, con nào cũng no', 'Seeds of all kinds, every bird well fed', 1, q('Không con nào có lợi hơn.', 'No bird is better off.')),
    r('b5', 'hard', false, 'Chỉ còn hạt cứng, nhưng cỡ mỏ là do lúc bé ăn nhiều hay ít', 'Just hard seeds, but beak size came from how much each ate when young', 1, q('Mỏ ấy không truyền cho con được.', 'Such beaks are not passed on.')),
    r('b6', 'hard', true, 'Đảo chỉ còn loại quả vỏ rất dày', 'Just thick-shelled nuts are left on the island', 2, q('Vỏ dày thì mỏ nhỏ chịu thua.', 'Thick shells beat small beaks.'))
  ];
  var GAMES = [
    { id: 'who', task: 'b12da-t1', name: q('Ai chọn', 'Who chooses'), rule: q('Nét ấy có truyền cho con không? Nếu có, ai quyết định con nào được sinh sản?', 'Is the trait passed on? If so, who decides which ones breed?'), cases: WHOS },
    { id: 'beak', task: 'b12da-t2', name: q('Chim trên đảo', 'Island birds'), rule: q('Thức ăn hợp với mỏ nào? Cỡ mỏ có di truyền không?', 'Which beak suits the food? Is beak size inherited?'), cases: BEAKS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bird(x, y, wide) {
    var h = wide ? 13 : 5, l = wide ? 24 : 18, c = wide ? '#fb923c' : '#60a5fa';
    return path('M' + (x - 4) + ',' + (y + 16) + ' V' + (y + 28) + ' M' + (x + 6) + ',' + (y + 16) + ' V' + (y + 28), INK, 3) + '<path d="M' + (x - 34) + ',' + (y - 8) + ' Q' + x + ',' + (y - 16) + ' ' + (x + 14) + ',' + (y - 4) + ' Q' + (x + 16) + ',' + (y + 18) + ' ' + (x - 4) + ',' + (y + 18) + ' Q' + (x - 22) + ',' + (y + 14) + ' ' + (x - 34) + ',' + (y - 8) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x + 22) + ',' + (y - 14 - h) + ' L' + (x + 22 + l) + ',' + (y - 10) + ' L' + (x + 22) + ',' + (y - 14 + h) + ' Z" fill="#facc15" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x + 14, y - 14, 12, c) + '<circle cx="' + (x + 17) + '" cy="' + (y - 16) + '" r="2.5" fill="' + INK + '"/>';
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, k;
    if (c.game === 'beak') {
      for (i = 0; i < 4; i += 1) s += bird(60 + i * 88, 62, i % 2 === 1);
      if (!done) return s + big(200, 210, '?', RED, 70);
      k = [[0, 0, 0, 1], [0, 1, 0, 1], [1, 1, 0, 1]][n]; s += path('M200,102 V138 M186,124 L200,138 L214,124', INK, 6) + '<g class="found" data-n="' + n + '">';
      for (i = 0; i < 4; i += 1) s += bird(60 + i * 88, 200, k[i] === 1);
      return s + '</g>';
    }
    if (!done) return s + big(200, 170, '?', RED, 84);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += dot(110, 74, 24, '#fcd9b6') + path('M110,100 V170 M76,124 H168 M110,170 L88,220 M110,170 L132,220', INK, 9) + bird(230, 124, false) + bird(312, 124, true) + path('M206,176 L226,196 L262,158', GREEN, 9);
    else if (n === 1) s += dot(104, 84, 30, '#facc15') + path('M104,34 V46 M104,122 V134 M54,84 H66 M142,84 H154', ORANGE, 7) + path('M40,206 V170 M64,206 V160 M88,206 V174 M112,206 V162 M136,206 V172', GREEN, 8) + path('M176,130 H222 M206,114 L222,130 L206,146', INK, 7) + bird(286, 124, true) + path('M262,176 L282,196 L318,158', GREEN, 9);
    else s += dot(130, 74, 24, '#fcd9b6') + path('M130,100 V170 M96,124 H164 M130,170 L108,220 M130,170 L152,220', INK, 9) + path('M196,130 H250 M234,114 L250,130 L234,146', INK, 7) + path('M286,98 L340,162 M340,98 L286,162', RED, 11);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-darwin-w', '.b12da .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12da .wk-seg{flex-wrap:wrap}.b12da .wk-seg button{min-height:46px;min-width:48px}.b12da .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12da'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WHOS: WHOS, BEAKS: BEAKS, who: who, beak: beak, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-darwin/selection-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
