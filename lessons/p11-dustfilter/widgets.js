/* Widget for p11-dustfilter: (1) where dust goes in an electrostatic filter; (2) staying safe around smoke, dust and high voltage.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'dust' ? c.k : c.w; }
  var ENDS = [q('Dính vào bản kim loại', 'Sticks to the plate'), q('Bay thẳng ra ngoài', 'Flies straight out'), q('Rơi xuống phễu chứa', 'Falls into the hopper')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'dust', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var DUST = [
    g1('a1', 0, 0, 'Hạt tro vừa nhận điện tích, đang trôi giữa hai bản', 'An ash grain, freshly charged, drifting between the plates', q('Có điện tích thì bị điện trường kéo.', 'With a charge, the field pulls it.')),
    g1('a2', 2, 2, 'Cây búa vừa gõ mạnh vào bản đầy bụi', 'A hammer has just struck a dusty plate', q('Bụi bong ra từng mảng, rớt xuống.', 'The dust peels off in cakes and drops.')),
    g1('a3', 2, 2, 'Mảng bụi quá nặng, tự tróc khỏi bản', 'A cake of dust too heavy to hold on', q('Nặng quá thì trọng lực thắng.', 'When it is heavy enough, gravity wins.')),
    g1('a4', 1, 1, 'Người thợ quên bật điện, khói vẫn chạy qua', 'The worker forgot the switch and smoke is flowing', q('Không có điện thì đây chỉ là cái ống rỗng.', 'Without power this is just an empty duct.')),
    g1('a5', 1, 1, 'Cúp điện cả khu, lò vẫn còn khói', 'A power cut while the furnace still smokes', q('Ống khói đen lại liền.', 'The chimney turns black at once.')),
    g1('a6', 0, 0, 'Hạt bụi mịn hơn sợi tóc nhiều lần, đã tích điện', 'A charged speck far finer than a hair', q('Nhỏ cỡ nào mà có điện tích thì vẫn bị kéo.', 'However small, a charged speck is pulled.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'air', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var AIR = [
    g2('b1', 2, 2, 'Leo lại gần đường dây cao thế coi nó có phát sáng không', 'Climbing near a high-voltage line to see if it glows', q('Chưa chạm vào cũng có thể bị phóng điện.', 'It can arc to you before you even touch it.')),
    g2('b2', 0, 0, 'Lau bụi bằng khăn ẩm', 'Dusting with a damp cloth', q('Bụi dính vào khăn, khỏi bay vào mũi.', 'Dust clings to the cloth, not your nose.')),
    g2('b3', 0, 0, 'Đóng cửa sổ khi xóm đốt đồng', 'Closing windows when fields are being burned', q('Bớt khói vào nhà là bớt bụi mịn vào phổi.', 'Less smoke indoors, less fine dust in lungs.')),
    g2('b4', 1, 1, 'Mắng hạt bụi cho nó sợ', 'Scolding the dust to scare it', q('Bụi không biết sợ.', 'Dust knows no fear.')),
    g2('b5', 1, 1, 'Vẽ mặt cười lên ống khói', 'Painting a smile on the chimney', q('Vui hơn, mà khói vẫn đen.', 'Jollier, but the smoke stays black.')),
    g2('b6', 2, 2, 'Đốt rác nhựa ngoài sân', 'Burning plastic rubbish in the yard', q('Khói nhựa có chất rất độc.', 'Plastic smoke holds very toxic stuff.'))
  ];
  var GAMES = [
    { id: 'dust', task: 'p11sf-t1', name: q('Hạt bụi đi đâu', 'Where does the dust go'), rule: q('Hạt bụi này sẽ đi đâu?', 'Where will this dust go?'), cases: DUST },
    { id: 'air', task: 'p11sf-t2', name: q('Bụi và khói quanh mình', 'Dust and smoke around us'), rule: q('Việc này thì sao?', 'What about this?'), cases: AIR }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'dust') {
      s += path('M110,40 V180 M290,40 V180', INK, 14) + path('M200,30 V180', '#64748b', 5);
      if (n === 0) return s + '<circle cx="272" cy="110" r="13" fill="#92400e"/>' + path('M216,110 H246 M234,96 L248,110 L234,124', '#16a34a', 9) + '</g>';
      if (n === 1) return s + '<circle cx="156" cy="150" r="13" fill="#92400e"/>' + path('M156,128 V56 M140,74 L156,54 L172,74', '#dc2626', 9) + '</g>';
      return s + path('M96,200 L170,250 H230 L304,200', INK, 9) + '<circle cx="200" cy="226" r="13" fill="#92400e"/>' + path('M272,96 V170 M258,154 L272,172 L286,154', '#2563eb', 9) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-dustfilter-w', '.p11sf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11sf .wk-seg{flex-wrap:wrap}.p11sf .wk-seg button{min-height:46px;min-width:48px}.p11sf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11sf'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DUST: DUST, AIR: AIR, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-dustfilter/smoke-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
