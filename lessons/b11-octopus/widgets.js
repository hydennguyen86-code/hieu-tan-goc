/* Widget for b11-octopus: (1) what lies behind a skin change; (2) what an animal colour is for.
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
  /** dot game: k = 0 sacs wide, 1 sacs shrunk, 2 not the sacs. why game: w = 0 hide, 1 warn, 2 woo. */
  function found(c) { return c.game === 'dot' ? c.k : c.w; }
  var DOTS = [q('Túi màu bung rộng', 'Colour sacs spread'), q('Túi màu co nhỏ', 'Colour sacs shrunk'), q('Không do túi màu', 'Not the colour sacs')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'dot', k: k, opts: DOTS, answer: answer, ask: q(vi, e), why: why }; }
  var SKINS = [
    g1('a1', 0, 0, 'Da sậm hẳn khi nép vào hốc tối', 'Skin turns dark as it slips into a dim crack', q('Chấm nâu nào cũng nở lớn.', 'Every brown dot grows large.')),
    g1('a2', 2, 2, 'Vòng xanh ánh kim loé lên', 'Shiny blue rings flash', q('Màu xanh ấy do các lớp mỏng phản chiếu ánh sáng.', 'That blue comes from thin layers reflecting light.')),
    g1('a3', 2, 2, 'Da mịn bỗng nổi gai như san hô', 'Smooth skin grows spikes like coral', q('Nhóm cơ khác dựng các nhú da lên.', 'Other muscles push up bumps in the skin.')),
    g1('a4', 1, 1, 'Các cơ kéo quanh túi đều dãn', 'The muscles pulling on the sacs all relax', q('Vỏ túi đàn hồi như bong bóng nhỏ.', 'The sac wall springs back like a tiny balloon.')),
    g1('a5', 1, 1, 'Da nhợt nhạt khi ngủ yên', 'Pale skin in quiet sleep', q('Ít lệnh từ não thì da gần như trắng.', 'With few orders from the brain, the skin is nearly white.')),
    g1('a6', 0, 0, 'Những đốm đỏ hiện rõ lúc giận dữ', 'Red spots show clearly when it is angry', q('Chấm đỏ được kéo ra thành đĩa.', 'Red dots are pulled out into discs.'))
  ];
  var WHYS = [q('Để ẩn mình', 'To hide'), q('Để cảnh báo', 'To warn'), q('Để tìm bạn đời', 'To find a mate')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'why', w: w, opts: WHYS, answer: answer, ask: q(vi, e), why: why }; }
  var ANIMALS = [
    g2('b1', 2, 2, 'Con công đực xoè đuôi', 'A peacock spreading its tail', q('Đuôi đẹp cho thấy nó khoẻ.', 'A fine tail shows it is fit.')),
    g2('b2', 0, 0, 'Bọ que giống hệt cành khô', 'A stick insect just like a dry twig', q('Chim nhìn ngang mà không thấy.', 'Birds look past it.')),
    g2('b3', 0, 0, 'Cá bơn nằm lẫn vào cát', 'A flatfish matching the sand', q('Nó vừa trốn vừa rình mồi.', 'It hides and lies in wait.')),
    g2('b4', 1, 1, 'Ếch phi tiêu độc màu sặc sỡ', 'A bright poison dart frog', q('Kẻ săn mồi nhớ màu ấy và tránh.', 'Hunters remember the colours and stay away.')),
    g2('b5', 1, 1, 'Ong vò vẽ sọc vàng đen', 'A hornet striped yellow and black', q('Sọc nổi bật nghĩa là có ngòi chích.', 'Bold stripes say it has a sting.')),
    g2('b6', 2, 2, 'Mực nang đực khoe vằn trước con cái', 'A male cuttlefish showing stripes to a female', q('Nửa thân kia nó có khi giả màu khác để lừa đối thủ.', 'Its other side may wear another pattern to fool rivals.'))
  ];
  var GAMES = [
    { id: 'dot', task: 'b11oc-t1', name: q('Túi màu ra sao', 'What the sacs do'), rule: q('Chuyện này do đâu mà có?', 'What lies behind this?'), cases: SKINS },
    { id: 'why', task: 'b11oc-t2', name: q('Mang màu để làm gì', 'What the colour is for'), rule: q('Con vật mang màu này để làm gì?', 'What does this animal use its colour for?'), cases: ANIMALS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', n = found(c), i, x, y;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'dot') {
      s += '<rect x="70" y="50" width="260" height="174" rx="16" fill="#fef3c7" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 2) return s + path('M96,190 L126,110 L156,190 L186,110 L216,190 L246,110 L276,190 L304,120', BLUE, 11) + '</g>';
      for (i = 0; i < 6; i++) { x = 122 + (i % 3) * 78; y = i < 3 ? 98 : 176; s += '<circle cx="' + x + '" cy="' + y + '" r="' + (n === 0 ? 31 : 8) + '" fill="#92400e" stroke="' + INK + '" stroke-width="5"/>'; }
      return s + '</g>';
    }
    if (n === 0) return s + '<path d="M60,210 Q80,110 160,100 Q250,70 300,130 Q340,160 344,210 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="8"/><circle cx="196" cy="150" r="14" fill="#ffffff" stroke="' + INK + '" stroke-width="6"/></g>';
    if (n === 1) return s + '<path d="M200,44 L316,222 H84 Z" fill="#fde047" stroke="' + INK + '" stroke-width="10"/>' + path('M200,104 V160 M200,184 V200', INK, 16) + '</g>';
    return s + '<path d="M200,222 Q80,140 108,82 Q142,34 200,92 Q258,34 292,82 Q320,140 200,222 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="8"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-octopus-w', '.b11oc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11oc .wk-seg{flex-wrap:wrap}.b11oc .wk-seg button{min-height:46px;min-width:48px}.b11oc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11oc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SKINS: SKINS, ANIMALS: ANIMALS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-octopus/skin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
