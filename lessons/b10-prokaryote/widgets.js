/* Widget for b10-prokaryote: (1) which colour the germ ends up; (2) which part does this job.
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
  /** stain game: th = thick wall, v = violet used, al = alcohol rinse, sa = pink stain. part game: mv = moves the cell, sh = shields it, dn = carries spare genes. */
  function stain(c) { return c.v && (c.th || !c.al) ? 0 : c.sa ? 2 : 1; }
  function part(c) { return c.mv ? 0 : c.sh ? 1 : 2; }
  function found(c) { return c.game === 'stain' ? stain(c) : part(c); }
  var ST = [q('Tím', 'Purple'), q('Không màu', 'No colour'), q('Hồng', 'Pink')];
  function g1(id, th, v, al, sa, answer, vi, e, why) { return { id: id, game: 'stain', th: th, v: v, al: al, sa: sa, opts: ST, answer: answer, ask: q(vi, e), why: why }; }
  var STAINS = [
    g1('a1', true, true, true, true, 0, 'Vi khuẩn áo dày, nhuộm đủ các bước.', 'A thick-coated germ, every step done.', q('Áo dày giữ thuốc tím, thuốc hồng không lấn được.', 'The thick coat keeps the violet, and pink cannot hide it.')),
    g1('a2', false, true, true, true, 2, 'Vi khuẩn áo mỏng, nhuộm đủ các bước.', 'A thin-coated germ, every step done.', q('Màu tím trôi mất, rồi nó bắt màu hồng.', 'The violet washes out, then it takes up pink.')),
    g1('a3', true, false, true, true, 2, 'Vi khuẩn áo dày, nhưng quên nhỏ thuốc tím.', 'A thick-coated germ, but the violet was forgotten.', q('Không có tím để giữ nên chỉ còn màu hồng.', 'With no violet to keep, pink is all there is.')),
    g1('a4', false, true, true, false, 1, 'Vi khuẩn áo mỏng, dừng lại ngay sau khi rửa cồn.', 'A thin-coated germ, stopped just after the alcohol.', q('Tím đã trôi, hồng chưa nhỏ, nên rất khó thấy.', 'Violet is gone and pink not yet added, so it is hard to see.')),
    g1('a5', true, false, true, false, 1, 'Vi khuẩn áo dày, chỉ rửa cồn, không nhỏ thuốc màu nào.', 'A thick-coated germ, rinsed in alcohol with no dye at all.', q('Vi khuẩn vốn gần như trong suốt.', 'Germs are nearly see-through by nature.')),
    g1('a6', true, true, true, false, 0, 'Vi khuẩn áo dày, dừng lại ngay sau khi rửa cồn.', 'A thick-coated germ, stopped just after the alcohol.', q('Cồn không lấy được màu tím ra khỏi áo dày.', 'Alcohol cannot pull the violet out of a thick coat.'))
  ];
  var PT = [q('Roi', 'Flagellum'), q('Vỏ nhầy', 'Slimy capsule'), q('Plasmid', 'Plasmid')];
  function g2(id, k, answer, vi, e, why) { return { id: id, game: 'part', mv: k === 'mv', sh: k === 'sh', dn: k === 'dn', opts: PT, answer: answer, ask: q(vi, e), why: why }; }
  var PARTS = [
    g2('b1', 'dn', 2, 'Chép ra rồi chuyền cho con bên cạnh, thế là cả đám chịu được thuốc.', 'It is copied and handed to a neighbour, and soon the crowd resists a drug.', q('Vòng DNA nhỏ này mang vài gene phụ.', 'This small DNA ring carries a few extra genes.')),
    g2('b2', 'mv', 0, 'Nhờ nó, vi khuẩn bơi về phía có đường.', 'With it, the germ swims toward sugar.', q('Nó đẩy cả tế bào đi trong nước.', 'It pushes the whole cell through water.')),
    g2('b3', 'mv', 0, 'Nó quay tròn như chân vịt tàu thuỷ.', 'It spins like a ship’s propeller.', q('Gốc của nó là một động cơ tí hon cắm trong màng.', 'Its base is a tiny motor set in the membrane.')),
    g2('b4', 'sh', 1, 'Nó trơn nên bạch cầu khó tóm và nuốt.', 'It is slippery, so white cells struggle to grab and swallow.', q('Lớp ngoài cùng này che các dấu nhận diện.', 'This outermost layer hides the tell-tale marks.')),
    g2('b5', 'sh', 1, 'Nó giữ nước, giúp vi khuẩn đỡ khô.', 'It holds water, so the germ dries out less.', q('Lớp nhầy ngậm rất nhiều nước.', 'The slime holds plenty of water.')),
    g2('b6', 'dn', 2, 'Mất nó, lúc bình thường vi khuẩn vẫn sống được.', 'Without it, the germ still lives in ordinary times.', q('Gene thiết yếu nằm ở vòng DNA lớn.', 'The vital genes sit on the large DNA ring.'))
  ];
  var GAMES = [
    { id: 'stain', task: 'b10gr-t1', name: q('Ra màu gì', 'Which colour'), rule: q('Các bước: thuốc tím, iodine, rửa cồn, thuốc hồng. Cuối cùng con thấy màu gì?', 'The steps: violet, iodine, alcohol rinse, pink dye. Which colour do you see in the end?'), cases: STAINS },
    { id: 'part', task: 'b10gr-t2', name: q('Bộ phận nào', 'Which part'), rule: q('Hỏi: nó giúp đi lại, che chắn, hay mang gene phụ?', 'Ask: does it help to move, to shield, or to carry extra genes?'), cases: PARTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function pill(x, y, w, h, c, k, b) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 5) + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), col;
    if (c.game === 'stain') {
      col = !done ? '#fff' : ['#a855f7', '#f8fafc', '#f9a8d4'][n];
      s += pill(50, 70, 220, 130, col, c.th ? 22 : 7, '#475569');
      if (!c.th) s += pill(36, 56, 248, 158, 'none', 5, '#94a3b8');
      s += path('M130,136 Q118,112 144,112 Q160,96 176,114 Q206,112 192,136 Q204,160 176,156 Q160,176 146,156 Q118,160 130,136 Z', INK, 5);
      if (!done) return s + big(340, 168, '?', RED, 84);
      return s + '<g class="found" data-n="' + n + '"><circle cx="340" cy="136" r="34" fill="' + col + '" stroke="' + INK + '" stroke-width="6"/></g>';
    }
    if (done && n === 1) s += '<g class="found" data-n="1">' + pill(84, 58, 212, 156, '#bbf7d0', 5, GREEN) + '</g>';
    s += pill(110, 86, 160, 100, '#dbeafe', 8);
    s += path('M150,136 Q140,116 162,118 Q176,104 188,120 Q210,118 200,136 Q208,154 186,150 Q174,166 162,150 Q142,156 150,136 Z', INK, 4);
    if (!done) return s + big(340, 168, '?', RED, 84);
    if (n === 0) s += '<g class="found" data-n="0">' + path('M274,136 Q296,104 316,136 Q336,168 356,136 Q364,120 378,122', GREEN, 9) + '</g>';
    if (n === 2) s += '<g class="found" data-n="2"><circle cx="236" cy="136" r="15" fill="none" stroke="' + GREEN + '" stroke-width="8"/></g>';
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-prokaryote-w', '.b10gr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10gr .wk-seg{flex-wrap:wrap}.b10gr .wk-seg button{min-height:46px;min-width:48px}.b10gr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10gr'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STAINS: STAINS, PARTS: PARTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-prokaryote/stain-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
