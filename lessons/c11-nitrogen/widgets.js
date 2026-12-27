/* Widget for c11-nitrogen: (1) how the oxidation number of nitrogen moves; (2) what you see when substances meet.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  var SUB = { '₂': 2, '₃': 3, '₄': 4 }, OX = { H: 1, O: -2, Cl: -1 };
  /** Oxidation number of N in a neutral formula such as NH₄Cl. */
  function ox(f) { var n = 0, rest = 0; f.replace(/([A-Z][a-z]?)([₂₃₄])?/g, function (m, el, s) { var k = SUB[s] || 1; if (el === 'N') n += k; else rest += OX[el] * k; return m; }); return rest ? -rest / n : 0; }
  function found(c) { if (c.game === 'see') return c.out === 'gas' ? 0 : c.out === 'solid' ? 1 : 2; var d = ox(c.b) - ox(c.a); return d > 0 ? 0 : d < 0 ? 1 : 2; }
  var MOVES = [q('Tăng', 'Goes up'), q('Giảm', 'Goes down'), q('Không đổi', 'No change')];
  function num(id, a, b, answer, ask, why) { return { id: id, game: 'num', a: a, b: b, opts: MOVES, answer: answer, ask: ask, why: why }; }
  var NUMS = [
    num('a1', 'NH₃', 'NO', 0, q('Đốt ammonia trên lưới platinum để làm acid. Số oxi hoá của N thế nào?', 'Ammonia burns on platinum gauze on the way to making acid. What about the oxidation number of N?'), q('N mất electron cho oxygen: từ −3 lên +2.', 'N loses electrons to oxygen: from −3 to +2.')),
    num('a2', 'NH₃', 'NH₄Cl', 2, q('Ammonia gặp acid HCl thành muối. Số oxi hoá của N thế nào?', 'Ammonia meets HCl and becomes a salt. What about the oxidation number of N?'), q('N chỉ đón thêm một H⁺, không đổi electron với ai.', 'N only takes in an H⁺; no electrons change hands.')),
    num('a3', 'NH₄Cl', 'NH₃', 2, q('Đun muối ammonium với chất kiềm, ammonia bay ra. Số oxi hoá của N thế nào?', 'Heat an ammonium salt with an alkali and ammonia comes off. What about the oxidation number of N?'), q('Trả lại một H⁺ thôi, N vẫn là −3.', 'It just gives an H⁺ back; N is still −3.')),
    num('a4', 'N₂', 'NH₃', 1, q('Vi khuẩn ở rễ đậu biến khí nitrogen thành ammonia. Số oxi hoá của N thế nào?', 'Bacteria on bean roots turn nitrogen gas into ammonia. What about the oxidation number of N?'), q('N kéo electron của H về phía mình: từ 0 xuống −3.', 'N pulls electrons from H: from 0 down to −3.')),
    num('a5', 'NO₂', 'N₂', 1, q('Bộ lọc khí thải ô tô đổi khí nâu độc thành khí hiền. Số oxi hoá của N thế nào?', 'A car’s exhaust filter turns a toxic brown gas into a harmless one. What about the oxidation number of N?'), q('N nhận lại electron: từ +4 về 0.', 'N gets electrons back: from +4 to 0.')),
    num('a6', 'N₂', 'NO', 0, q('Tia sét làm nitrogen gộp với oxygen. Số oxi hoá của N thế nào?', 'Lightning joins nitrogen with oxygen. What about the oxidation number of N?'), q('O giữ electron chặt hơn, nên N từ 0 lên +2.', 'O holds electrons harder, so N goes from 0 to +2.'))
  ];
  var SEE = [q('Khí bay ra', 'A gas comes off'), q('Chất rắn mới', 'A new solid'), q('Không thấy gì', 'Nothing to see')];
  function see(id, x, y, hot, out, answer, ask, why) { return { id: id, game: 'see', x: x, y: y, hot: hot, out: out, opts: SEE, answer: answer, ask: ask, why: why }; }
  var SEES = [
    see('b1', 'N₂', 'Ca(OH)₂', 0, '', 2, q('Sục khí nitrogen vào nước vôi trong. Con thấy gì?', 'Bubble nitrogen gas through limewater. What do you see?'), q('Bọt nitrogen đi lên y như lúc vào, nước vẫn trong. Nó gần như không phản ứng với thứ gì ở nhiệt độ thường.', 'The nitrogen leaves just as it came and the water stays clear. It hardly reacts with anything at room temperature.')),
    see('b2', 'NH₄Cl', 'NaOH', 1, 'gas', 0, q('Đun nhẹ muối NH₄Cl với dung dịch NaOH. Con thấy gì?', 'Gently heat NH₄Cl with NaOH solution. What do you see?'), q('Khí mùi khai là ammonia. Đây là cách nhận ra muối ammonium.', 'The sharp smell is ammonia. This is how ammonium salts are spotted.')),
    see('b3', 'NH₄HCO₃', '', 1, 'gas', 0, q('Đun nóng bột nở NH₄HCO₃ khô. Con thấy gì?', 'Heat dry baker’s ammonia, NH₄HCO₃. What do you see?'), q('Bột vơi dần rồi mất hẳn, vì tất cả thành khí và hơi nước.', 'The powder dwindles to nothing, all of it now gas and steam.')),
    see('b4', 'NH₃', 'HCl', 0, 'solid', 1, q('Để hai lọ khí NH₃ và HCl sát miệng nhau. Con thấy gì?', 'Hold jars of NH₃ and HCl gas mouth to mouth. What do you see?'), q('Khói trắng là những hạt muối NH₄Cl li ti.', 'The white smoke is tiny grains of the salt NH₄Cl.')),
    see('b5', 'NH₃', 'AlCl₃', 0, 'solid', 1, q('Nhỏ dung dịch ammonia vào dung dịch AlCl₃. Con thấy gì?', 'Drip ammonia solution into AlCl₃ solution. What do you see?'), q('OH⁻ của ammonia kéo Al³⁺ thành keo trắng Al(OH)₃.', 'OH⁻ from the ammonia turns Al³⁺ into a white jelly, Al(OH)₃.')),
    see('b6', 'NH₄Cl', 'NaCl', 0, '', 2, q('Trộn hai dung dịch muối NH₄Cl và NaCl. Con thấy gì?', 'Mix solutions of the salts NH₄Cl and NaCl. What do you see?'), q('Các ion cứ bơi chung, không cặp nào ghép thành chất mới.', 'The ions just swim together; no pair forms anything new.'))
  ];
  var GAMES = [
    { id: 'num', task: 'c11ni-t1', name: q('Đếm electron', 'Count electrons'), rule: q('H là +1, O là −2, Cl là −1. Cả phân tử cộng lại bằng 0.', 'H is +1, O is −2, Cl is −1. The whole molecule adds up to 0.'), cases: NUMS },
    { id: 'see', task: 'c11ni-t2', name: q('Trong phòng thí nghiệm', 'In the lab'), rule: q('Chỉ xem trên màn hình. Ở lớp, việc này để thầy cô làm trong tủ hút.', 'Watch on screen only. In class a teacher does this in a fume cupboard.'), cases: SEES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function flame(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x - 26) + ',' + (y - 18) + ' ' + (x - 4) + ',' + (y - 46) + ' Q' + (x + 26) + ',' + (y - 22) + ' ' + x + ',' + y + ' Z" fill="#f97316" stroke="#b91c1c" stroke-width="3"/>'; }
  function jar(x, y, w, h, c) { return '<rect x="' + (x + 2) + '" y="' + r1(y + h * 0.45) + '" width="' + (w - 4) + '" height="' + r1(h * 0.55 - 2) + '" fill="' + c + '"/>' + path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, INK, 4); }
  /** Number line of oxidation numbers, -4 to +5. */
  function line(y) { var s = path('M30,' + y + ' H372', INK, 4), i; for (i = -4; i <= 5; i++) s += path('M' + at(i) + ',' + (y - 8) + ' v16', INK, 3); return s + big(at(-3), y + 36, '−3', INK, 23) + big(at(0), y + 36, '0', INK, 23) + big(at(5), y + 36, '+5', INK, 23); }
  function at(v) { return 188 + v * 35; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'num') {
      s += big(100, 74, c.a, INK, 38) + go(168, 62, 232, 62, INK) + big(306, 74, c.b, INK, 38) + line(204);
      if (!done) return s;
      return s + '<g class="found" data-n="' + n + '" data-h="' + ox(c.a) + ';' + ox(c.b) + '">' + (ox(c.a) === ox(c.b) ? '' : go(at(ox(c.a)), 150, at(ox(c.b)), 150, GREEN)) + dot(at(ox(c.a)), 180, 10, '#64748b') + (ox(c.a) === ox(c.b) ? '<circle cx="' + at(ox(c.b)) + '" cy="180" r="15" fill="none" stroke="#dc2626" stroke-width="4"/>' : dot(at(ox(c.b)), 180, 10, RED)) + '</g>';
    }
    s += big(84, 60, c.x, INK, 27) + (c.y ? big(84, 100, '+', INK, 27) + big(84, 142, c.y, INK, 27) : '') + go(150, 96, 196, 96, INK) + jar(226, 80, 130, 120, '#dbeafe') + (c.hot ? flame(290, 262) : '');
    if (!done) return s;
    s += '<g class="found" data-n="' + n + '" data-out="' + (c.out || 'none') + '">';
    if (c.out === 'gas') for (i = 0; i < 6; i++) s += '<circle cx="' + (250 + (i % 3) * 38) + '" cy="' + (60 - Math.floor(i / 3) * 32 - (i % 2) * 6) + '" r="10" fill="#fff" stroke="#0284c7" stroke-width="3"/>';
    if (c.out === 'solid') for (i = 0; i < 18; i++) s += '<rect x="' + (236 + (i % 6) * 19) + '" y="' + (182 - Math.floor(i / 6) * 13) + '" width="14" height="10" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>';
    if (!c.out) s += path('M262,150 H320', '#64748b', 6);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-nitrogen-w', '.c11ni .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11ni .wk-seg{flex-wrap:wrap}.c11ni .wk-seg button{min-height:46px;min-width:48px}.c11ni .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11ni'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, NUMS: NUMS, SEES: SEES, ox: ox, flame: flame, jar: jar, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-nitrogen/nitrogen-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
