/* Widget for b12-biocontrol: (1) how a natural enemy beats a pest; (2) hoppers per spider, and whether to act.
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
  /** way game: 0 hunter eats prey, 1 lays eggs in or on the pest, 2 germ makes it ill. watch game (invented rule): pests per hunter up to 10 leave alone, up to 20 keep watching, more act. */
  var WAY = { hunt: 0, lay: 1, germ: 2 };
  function each(c) { return c.pests / c.hunters; }
  function watch(c) { return each(c) <= 10 ? 0 : each(c) <= 20 ? 1 : 2; }
  function found(c) { return c.game === 'way' ? WAY[c.way] : watch(c); }
  var WY = [q('Bắt ăn thịt', 'Hunts it'), q('Đẻ trứng vào nó', 'Lays eggs in it'), q('Làm nó bệnh', 'Makes it ill')];
  function w1(id, way, answer, v, e, why) { return { id: id, game: 'way', way: way, opts: WY, answer: answer, ask: q(v, e), why: why }; }
  var WAYS = [
    w1('a1', 'hunt', 0, 'Ấu trùng bọ rùa giữa đám rệp trên cây đậu.', 'Ladybird larvae amid aphids on a bean plant.', q('Bọ rùa con ăn rệp còn khoẻ hơn bọ rùa lớn.', 'Young ladybirds out-eat the adults.')),
    w1('a2', 'germ', 2, 'Phun vi khuẩn Bt lên bắp cải cho sâu tơ ăn phải.', 'Bt bacteria sprayed on cabbage for moth grubs to eat.', q('Độc tố của Bt làm hỏng ruột sâu.', 'The Bt toxin ruins the grub’s gut.')),
    w1('a3', 'germ', 2, 'Nấm xanh mọc trắng rồi xanh trên mình rầy.', 'Green muscardine mould growing over a planthopper.', q('Bào tử nấm nảy mầm, đâm xuyên vỏ rầy.', 'Spores sprout and pierce the hopper’s skin.')),
    w1('a4', 'lay', 1, 'Ong mắt đỏ đậu trên ổ trứng sâu đục thân.', 'A Trichogramma wasp on stem-borer eggs.', q('Trứng sâu nở ra ong chứ không ra sâu.', 'The eggs hatch wasps, not grubs.')),
    w1('a5', 'lay', 1, 'Ong nhỏ chọc ống đẻ vào mình sâu xanh.', 'A small wasp pushes its egg tube into a green grub.', q('Ong con lớn lên bên trong con sâu.', 'Young wasps grow inside the grub.')),
    w1('a6', 'hunt', 0, 'Nhện nhảy rình rầy trên bẹ lúa.', 'A jumping spider stalks hoppers on a rice stem.', q('Nhện không ăn lúa, nó ăn rầy.', 'Spiders eat hoppers, not rice.'))
  ];
  var WT = [q('Để yên', 'Leave it'), q('Theo dõi thêm', 'Keep watching'), q('Cần ra tay', 'Time to act')];
  function d2(id, pests, hunters, answer, why) { return { id: id, game: 'watch', pests: pests, hunters: hunters, opts: WT, answer: answer, ask: q('Một mét vuông có ' + pests + ' con rầy và ' + hunters + ' con nhện.', 'One square metre holds ' + pests + ' hoppers and ' + hunters + ' spiders.'), why: why }; }
  var FIELDS = [
    d2('b1', 56, 2, 2, q('Mỗi nhện phải lo tới 28 con rầy.', 'Each spider would face 28 hoppers.')),
    d2('b2', 56, 8, 0, q('Vẫn 56 con rầy, nhưng nhện đông.', 'Still 56 hoppers, but plenty of spiders.')),
    d2('b3', 90, 9, 0, q('Rầy nhiều hơn mà vẫn đủ nhện.', 'More hoppers, yet spiders enough.')),
    d2('b4', 56, 4, 1, q('Mỗi nhện 14 con, chưa rõ bên nào thắng.', '14 per spider: too close to call.')),
    d2('b5', 90, 5, 1, q('Mỗi nhện 18 con, vài hôm nữa đếm lại.', '18 per spider: count again in a few days.')),
    d2('b6', 100, 4, 2, q('Nhện ít quá, rầy sẽ vượt lên.', 'Too few spiders; hoppers will pull ahead.'))
  ];
  var GAMES = [
    { id: 'way', task: 'b12bc-t1', name: q('Nó trị sâu cách nào', 'How it beats the pest'), rule: q('Nó ăn sâu, đẻ trứng vào sâu, hay là mầm bệnh của sâu?', 'Does it eat the pest, lay eggs in it, or infect it?'), cases: WAYS },
    { id: 'watch', task: 'b12bc-t2', name: q('Có cần ra tay', 'Time to act?'), rule: q('Luật trong trò này: chia số rầy cho số nhện. Tới 10 thì để yên, tới 20 thì theo dõi, hơn nữa mới ra tay.', 'Rule in this game: hoppers divided by spiders. Up to 10 leave it, up to 20 watch, beyond that act.'), cases: FIELDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function bug(x, y, k, c) { return path('M' + (x - 9 * k) + ',' + (y - 8 * k) + ' L' + (x + 9 * k) + ',' + (y + 8 * k) + ' M' + (x + 9 * k) + ',' + (y - 8 * k) + ' L' + (x - 9 * k) + ',' + (y + 8 * k) + ' M' + (x - 11 * k) + ',' + y + ' H' + (x + 11 * k), INK, 2.5) + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 7 * k + '" ry="' + 5 * k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function grub(x, y, c) { var s = '', i; for (i = 0; i < 5; i++) s += '<circle cx="' + (x + i * 20) + '" cy="' + (y - (i % 2) * 7) + '" r="15" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; return s + '<circle cx="' + (x + 85) + '" cy="' + (y - 4) + '" r="3" fill="' + INK + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f7fee7"/>', n = found(c), i;
    if (c.game === 'way') {
      s += path('M30,226 Q200,196 370,226', GREEN, 10);
      if (!done) return s + grub(150, 186, '#86efac') + big(200, 118, '?', RED, 90);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += grub(210, 186, '#86efac') + '<path d="M70,196 Q70,120 122,120 Q174,120 174,196 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="5"/>' + path('M122,122 V194', INK, 4) + '<circle cx="98" cy="160" r="8" fill="' + INK + '"/><circle cx="146" cy="160" r="8" fill="' + INK + '"/><circle cx="184" cy="180" r="15" fill="' + INK + '"/>';
      else if (n === 1) s += grub(150, 186, '#86efac') + path('M210,150 L200,176', INK, 4) + '<ellipse cx="226" cy="138" rx="24" ry="12" fill="#fbbf24" stroke="' + INK + '" stroke-width="4"/><circle cx="258" cy="130" r="11" fill="' + INK + '"/><ellipse cx="226" cy="104" rx="14" ry="25" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + '<circle cx="170" cy="180" r="5" fill="#fff"/><circle cx="190" cy="186" r="5" fill="#fff"/><circle cx="210" cy="180" r="5" fill="#fff"/>';
      else { s += grub(150, 186, '#a8a29e'); for (i = 0; i < 6; i++) s += path('M' + (146 + i * 18) + ',' + (170 - (i % 2) * 7) + ' v-24', '#15803d', 4) + '<circle cx="' + (146 + i * 18) + '" cy="' + (142 - (i % 2) * 7) + '" r="6" fill="#4ade80" stroke="' + INK + '" stroke-width="2"/>'; }
      return s + '</g>';
    }
    for (i = 0; i < c.pests / 5; i++) s += bug(34 + (i % 6) * 34, 50 + Math.floor(i / 6) * 40, 1, '#d6b98c');
    s += path('M238,28 V178', '#94a3b8', 4);
    for (i = 0; i < c.hunters; i++) { var hx = 270 + (i % 4) * 34, hy = 54 + Math.floor(i / 4) * 46; s += path('M' + (hx - 14) + ',' + (hy - 5) + ' L' + (hx + 14) + ',' + (hy + 5) + ' M' + (hx - 14) + ',' + (hy + 5) + ' L' + (hx + 14) + ',' + (hy - 5) + ' M' + (hx - 9) + ',' + (hy - 14) + ' L' + (hx + 9) + ',' + (hy + 14) + ' M' + (hx - 9) + ',' + (hy + 14) + ' L' + (hx + 9) + ',' + (hy - 14), INK, 2.5) + '<circle cx="' + hx + '" cy="' + hy + '" r="8" fill="' + INK + '"/>'; }
    if (!done) return s + big(200, 250, '?', RED, 66);
    return s + '<g class="found" data-n="' + n + '"><rect x="60" y="206" width="280" height="38" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="62" y="208" width="' + Math.round(each(c) * 276 / 30) + '" height="34" rx="6" fill="' + [GREEN, ORANGE, RED][n] + '"/>' + path('M154,198 V252 M246,198 V252', INK, 4) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-biocontrol-w', '.b12bc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12bc .wk-seg{flex-wrap:wrap}.b12bc .wk-seg button{min-height:46px;min-width:48px}.b12bc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12bc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WAYS: WAYS, FIELDS: FIELDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-biocontrol/field-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
