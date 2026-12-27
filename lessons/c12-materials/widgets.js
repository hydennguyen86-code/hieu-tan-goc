/* Widget for c12-materials: (1) plastic, fibre or rubber; (2) natural, semi-synthetic or synthetic fibre.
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
  /** sort game: plastic, fibre or rubber by how the material behaves. origin game: natural, semi-synthetic or synthetic fibre. */
  function sort(c) { return c.back ? 2 : c.thread ? 1 : 0; }
  function origin(c) { return c.from === 'nature' ? 0 : c.from === 'treated' ? 1 : 2; }
  function found(c) { return c.game === 'sort' ? sort(c) : origin(c); }
  var SORT = [q('Chất dẻo', 'Plastic'), q('Tơ', 'Fibre'), q('Cao su', 'Rubber')];
  function s1(id, thread, back, v, e, answer, why) { return { id: id, game: 'sort', thread: thread, back: back, opts: SORT, answer: answer, ask: q(v + ' thuộc nhóm nào?', 'Which group does ' + e + ' belong to?'), why: why }; }
  var SORTS = [
    s1('a1', false, false, 'Ống nước PVC', 'a PVC water pipe', 0, q('Đúc thành hình rồi giữ nguyên hình.', 'Moulded once, it keeps its shape.')),
    s1('a2', false, true, 'Sợi thun buộc tóc', 'a hair tie', 2, q('Kéo thì giãn, buông thì về như cũ.', 'It stretches, then springs back.')),
    s1('a3', false, true, 'Ruột xe đạp', 'a bicycle inner tube', 2, q('Bơm căng lên, xì ra lại co về.', 'It swells when pumped and shrinks when let down.')),
    s1('a4', true, false, 'Dây câu nylon', 'a nylon fishing line', 1, q('Mạch xếp dọc theo sợi nên mảnh mà rất bền.', 'Chains lie along the thread, so it is thin yet strong.')),
    s1('a5', true, false, 'Sợi áo len acrylic', 'acrylic jumper yarn', 1, q('Sợi dài, mảnh, dệt đan được.', 'It is a long, thin thread that can be knitted.')),
    s1('a6', false, false, 'Kính mica trong suốt', 'a clear acrylic sheet', 0, q('Đây là PMMA, một loại chất dẻo trong.', 'This is PMMA, a clear plastic.'))
  ];
  var FROM = [q('Có sẵn trong thiên nhiên', 'Found in nature'), q('Thiên nhiên, có chế biến', 'Natural, then treated'), q('Người làm ra từ đầu', 'Made from scratch')];
  function o(id, from, v, e, answer, why) { return { id: id, game: 'origin', from: from, opts: FROM, answer: answer, ask: q(v + ': sợi này từ đâu ra?', e + ': where does this fibre come from?'), why: why }; }
  var ORIGINS = [
    o('b1', 'made', 'Áo mưa bằng polyester', 'Polyester raincoat', 2, q('Polyester làm từ hoá chất lấy trong dầu mỏ.', 'Polyester is made from chemicals found in oil.')),
    o('b2', 'nature', 'Khăn lụa tơ tằm', 'Silk scarf', 0, q('Con tằm nhả tơ, người chỉ ươm và dệt.', 'Silkworms spin it; people just reel and weave.')),
    o('b3', 'nature', 'Vớ len lông cừu', 'Sheep’s wool socks', 0, q('Len là lông cừu, một loại protein.', 'Wool is sheep hair, a protein.')),
    o('b4', 'treated', 'Vải viscose từ bột gỗ', 'Viscose made of wood pulp', 1, q('Hoà cellulose của gỗ rồi kéo lại thành sợi.', 'Wood cellulose is dissolved, then drawn into thread.')),
    o('b5', 'treated', 'Tơ cellulose acetate', 'Cellulose acetate', 1, q('Lấy cellulose rồi gắn thêm nhóm acetate.', 'Cellulose is given extra acetate groups.')),
    o('b6', 'made', 'Dây dù nylon', 'Nylon parachute cord', 2, q('Nylon là polymer trùng ngưng, người làm ra hoàn toàn.', 'Nylon is a condensation polymer, wholly man-made.'))
  ];
  var GAMES = [
    { id: 'sort', task: 'c12ma-t1', name: q('Xếp nhóm', 'Sort it'), rule: q('Giữ hình là chất dẻo, thành sợi là tơ, co giãn là cao su.', 'Keeps its shape: plastic. Makes thread: fibre. Springs back: rubber.'), cases: SORTS },
    { id: 'origin', task: 'c12ma-t2', name: q('Sợi từ đâu', 'Where from'), rule: q('Hỏi hai câu: mạch có sẵn chưa? Có bị đổi bằng hoá chất không?', 'Ask two things: was the chain there already? Was it changed with chemicals?'), cases: ORIGINS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), wave = 'M40,70 Q80,30 120,70 Q160,110 200,70 Q240,30 280,70 Q320,110 360,70';
    if (c.game === 'sort') {
      s += path(wave, '#7c3aed', 9);
      if (!done) return s + big(200, 206, '?', RED, 54);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) return s + '<rect x="120" y="140" width="160" height="96" rx="12" fill="#93c5fd" stroke="' + INK + '" stroke-width="4"/></g>';
      if (n === 1) return s + path('M50,160 H350 M50,186 H350 M50,212 H350', '#db2777', 8) + '</g>';
      return s + '<ellipse cx="116" cy="188" rx="44" ry="36" fill="none" stroke="#16a34a" stroke-width="10"/><ellipse cx="282" cy="188" rx="86" ry="24" fill="none" stroke="#16a34a" stroke-width="6"/></g>';
    }
    s += path('M50,50 H350 M50,74 H350 M50,98 H350', '#db2777', 8);
    if (!done) return s + big(200, 216, '?', RED, 54);
    s += '<g class="found" data-n="' + n + '">';
    if (n < 2) s += '<path d="M' + (n ? 90 : 150) + ',190 Q' + (n ? 140 : 200) + ',140 ' + (n ? 190 : 250) + ',190 Q' + (n ? 140 : 200) + ',240 ' + (n ? 90 : 150) + ',190 Z" fill="#22c55e" stroke="' + INK + '" stroke-width="4"/>';
    if (n > 0) s += '<path d="M' + (n === 1 ? 262 : 187) + ',146 V176 L' + (n === 1 ? 236 : 161) + ',236 H' + (n === 1 ? 314 : 239) + ' L' + (n === 1 ? 288 : 213) + ',176 V146 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="4"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-materials-w', '.c12ma .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12ma .wk-seg{flex-wrap:wrap}.c12ma .wk-seg button{min-height:46px;min-width:48px}.c12ma .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12ma'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SORTS: SORTS, ORIGINS: ORIGINS, sort: sort, origin: origin, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-materials/sort-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
