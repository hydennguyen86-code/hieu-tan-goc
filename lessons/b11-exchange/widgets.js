/* Widget for b11-exchange: (1) building, breaking or no new substance; (2) feeding by light, chemistry or ready-made food.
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
  /** a, b: pieces before and after; chem: did the substance change? */
  function found(c) {
    if (c.game === 'turn') return !c.chem ? 2 : c.b < c.a ? 0 : 1;
    return !c.co2 ? 2 : c.light ? 0 : 1;
  }
  var TURN = [q('Xây lên', 'Building up'), q('Phá ra', 'Breaking down'), q('Chất không đổi', 'No new substance')];
  function turn(id, a, b, chem, answer, ask, why) { return { id: id, game: 'turn', a: a, b: b, chem: chem, opts: TURN, answer: answer, ask: ask, why: why }; }
  var TURNS = [
    turn('a1', 6, 1, 1, 0, q('Con tập tạ. Amino acid ghép lại thành sợi cơ mới. Đây là gì?', 'You lift weights. Amino acids join into new muscle fibre. What is this?'), q('Nhiều mảnh nhỏ thành một chất lớn, và phải tốn ATP.', 'Many small pieces become one large one, at a cost in ATP.')),
    turn('a2', 4, 4, 0, 2, q('Mồ hôi bay hơi khỏi da. Đây là gì?', 'Sweat evaporates from skin. What is this?'), q('Nước vẫn là nước, chỉ đổi từ lỏng sang hơi.', 'Water is still water, only liquid turned to vapour.')),
    turn('a3', 1, 5, 0, 2, q('Răng nhai miếng bánh mì thành vụn. Đây là gì?', 'Teeth chew bread into crumbs. What is this?'), q('Vụn bánh vẫn là tinh bột. Khi enzyme cắt thì mới ra chất mới.', 'Crumbs are still starch. Only enzymes make something new.')),
    turn('a4', 1, 6, 1, 1, q('Tế bào biến glucose thành CO₂ và nước. Đây là gì?', 'A cell turns glucose into CO₂ and water. What is this?'), q('Một chất lớn thành nhiều chất nhỏ, năng lượng thoát ra.', 'One large substance becomes many small ones and energy comes out.')),
    turn('a5', 1, 4, 1, 1, q('Đói bụng, gan cắt glycogen thành glucose. Đây là gì?', 'You are hungry and the liver cuts glycogen into glucose. What is this?'), q('Kho dự trữ được cắt nhỏ để đem dùng.', 'A store is cut up so it can be used.')),
    turn('a6', 6, 1, 1, 0, q('Lá ghép CO₂ và nước thành đường. Đây là gì?', 'A leaf joins CO₂ and water into sugar. What is this?'), q('Năng lượng để ghép lấy từ ánh sáng.', 'The energy for joining comes from light.'))
  ];
  var EAT = [q('Nhờ ánh sáng', 'By light'), q('Nhờ phản ứng hoá học', 'By chemistry'), q('Lấy chất có sẵn', 'From ready-made food')];
  function eat(id, light, co2, answer, ask, why) { return { id: id, game: 'eat', light: light, co2: co2, opts: EAT, answer: answer, ask: ask, why: why }; }
  var EATS = [
    eat('b1', 0, 0, 2, q('Nấm rơm mọc trên rơm mục. Nó sống nhờ gì?', 'Straw mushrooms grow on rotting straw. How do they live?'), q('Nấm không có diệp lục. Nó tiết enzyme ra rơm rồi hút chất tan vào.', 'Fungi have no chlorophyll. They release enzymes on the straw and absorb what dissolves.')),
    eat('b2', 1, 1, 0, q('Tảo lục làm xanh mặt ao. Nó sống nhờ gì?', 'Green algae colour a pond. How do they live?'), q('Tảo có diệp lục, tự làm đường từ CO₂.', 'Algae have chlorophyll and make sugar from CO₂.')),
    eat('b3', 1, 1, 0, q('Vi khuẩn lam không có lục lạp nhưng có diệp lục. Nó sống nhờ gì?', 'Cyanobacteria have no chloroplast but do have chlorophyll. How do they live?'), q('Diệp lục nằm trên màng. Tổ tiên chúng từng tạo ra oxygen cho khí quyển.', 'The chlorophyll sits on membranes. Their ancestors gave the air its oxygen.')),
    eat('b4', 0, 1, 1, q('Vi khuẩn trong đất tối oxi hoá ammonia rồi tự làm đường từ CO₂. Nó sống nhờ gì?', 'In dark soil, bacteria oxidise ammonia and make sugar from CO₂. How do they live?'), q('Năng lượng lấy từ ammonia. Cây được hưởng nitrate chúng tạo ra.', 'Ammonia supplies the energy. Plants enjoy the nitrate they make.')),
    eat('b5', 0, 1, 1, q('Đáy biển sâu tối đen, vi khuẩn oxi hoá H₂S để dùng CO₂. Nó sống nhờ gì?', 'On the pitch-dark sea floor, bacteria oxidise H₂S to use CO₂. How do they live?'), q('Cả một hệ sinh thái giun, cua sống nhờ chúng, không cần mặt trời.', 'Whole communities of worms and crabs live off them without the sun.')),
    eat('b6', 0, 0, 2, q('Dây tơ hồng vàng óng quấn lên bụi cây, gần như không có diệp lục. Nó sống nhờ gì?', 'Yellow dodder winds over a bush and has almost no chlorophyll. How does it live?'), q('Nó cắm rễ vào cây khác để hút. Là thực vật nhưng không tự nuôi mình.', 'It taps into other plants. It is a plant that does not feed itself.'))
  ];
  var GAMES = [
    { id: 'turn', task: 'b11ex-t1', name: q('Xây hay phá', 'Build or break'), rule: q('Trước hết hỏi: có chất mới không? Rồi xem nhỏ thành lớn hay lớn thành nhỏ.', 'First ask: is there a new substance? Then: small to large, or large to small?'), cases: TURNS },
    { id: 'eat', task: 'b11ex-t2', name: q('Ai tự nuôi mình', 'Who feeds itself'), rule: q('Dùng được CO₂ là tự nuôi mình. Xem tiếp năng lượng từ đâu.', 'Using CO₂ means self-feeding. Then see where the energy comes from.'), cases: EATS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function pile(x, n, c) {
    if (n === 1) return '<rect x="' + (x - 52) + '" y="84" width="104" height="72" rx="14" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>';
    var s = ''; for (var i = 0; i < n; i += 1) s += dot(x - 34 + (i % 3) * 34, 100 + Math.floor(i / 3) * 40, 13, c); return s;
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'turn') {
      s += pile(90, c.a, '#fb923c') + path('M166,120 H228 M212,106 L228,120 L212,134', INK, 6);
      if (!done) return s + big(310, 142, '?', RED, 60);
      return s + '<g class="found" data-n="' + n + '">' + pile(310, c.b, c.chem ? '#4ade80' : '#fb923c') + big(200, 232, n === 0 ? '+ ATP' : n === 1 ? '→ ATP' : '=', n === 0 ? BLUE : n === 1 ? GREEN : INK, 36) + '</g>';
    }
    s += '<ellipse cx="200" cy="134" rx="62" ry="46" fill="#e2e8f0" stroke="' + INK + '" stroke-width="5"/>';
    if (!done) return s + big(200, 154, '?', RED, 56);
    s += '<g class="found" data-n="' + n + '">';
    s += n === 0 ? dot(200, 38, 20, '#fde047') + path('M160,38 H172 M228,38 H240 M170,12 L180,20 M230,12 L220,20 M200,64 V80', '#f59e0b', 5) : n === 1 ? big(200, 44, 'NH₃, H₂S', '#a16207', 32) + path('M200,56 V80', '#a16207', 6) : '';
    return s + (n === 2 ? '<rect x="24" y="106" width="72" height="56" rx="12" fill="#a16207" stroke="' + INK + '" stroke-width="4"/>' + path('M104,134 H132 M120,122 L132,134 L120,146', INK, 6) : big(66, 146, 'CO₂', INK, 34) + path('M106,134 H132 M120,122 L132,134 L120,146', INK, 6)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-exchange-w', '.b11ex .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11ex .wk-seg{flex-wrap:wrap}.b11ex .wk-seg button{min-height:46px;min-width:48px}.b11ex .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11ex'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TURNS: TURNS, EATS: EATS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-exchange/life-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
