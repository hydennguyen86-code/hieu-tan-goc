/* Widget for b11-asthma: (1) what narrows or opens the airways; (2) how urgent a sign is.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mL|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** airway game: k = width of the airway afterwards compared with before. need game: level 0 = fine, 1 = the plan needs changing, 2 = danger now. */
  function found(c) { return c.game === 'air' ? (c.k < 1 ? 0 : c.k > 1 ? 2 : 1) : (c.level === 2 ? 0 : c.level === 0 ? 1 : 2); }
  var AIR = [q('Ống thở hẹp lại', 'Airways narrow'), q('Không đổi gì', 'No change'), q('Ống thở rộng ra', 'Airways widen')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'air', k: k, opts: AIR, answer: answer, ask: q(vi, e), why: why }; }
  var AIRS = [
    g1('a1', 0.6, 0, 'Giũ cái gối cũ, bụi bay mù mịt', 'Shaking an old pillow in a cloud of dust', q('Trong bụi có mạt nhà, thứ hay gây cơn nhất.', 'The dust holds mites, a very common trigger.')),
    g1('a2', 1.7, 2, 'Hít thuốc cắt cơn', 'Breathing in the rescue medicine', q('Cơ quanh ống thở giãn ra sau vài phút.', 'The muscle round the airways relaxes within minutes.')),
    g1('a3', 1.3, 2, 'Rời phòng đầy khói, ra chỗ thoáng, cơn dịu dần', 'Leaving a smoky room for fresh air as the attack eases', q('Hết khói thì ống thở bớt siết. Chưa đỡ thì vẫn phải dùng thuốc.', 'Without smoke the grip loosens. If not, medicine is still needed.')),
    g1('a4', 1, 1, 'Đeo tai nghe, bật nhạc nho nhỏ', 'Soft music on headphones', q('Tai nghe nhạc, phổi vẫn vậy.', 'Ears hear music. Lungs stay as they were.')),
    g1('a5', 1, 1, 'Ngồi cạnh một bạn bị hen', 'Sitting next to a friend with asthma', q('Hen không lây.', 'Asthma is not catching.')),
    g1('a6', 0.7, 0, 'Nhà thắp nhiều nhang trong phòng kín', 'Lots of incense burning in a closed room', q('Khói nào cũng là khói, kể cả khói thơm.', 'Smoke is smoke, even when it smells nice.'))
  ];
  var NEED3 = [q('Gọi 115 ngay', 'Call 115 now'), q('Ổn, cứ sinh hoạt', 'Fine, carry on'), q('Hẹn khám sớm', 'See the doctor soon')];
  function g2(id, level, answer, vi, e, why) { return { id: id, game: 'need', level: level, opts: NEED3, answer: answer, ask: q(vi, e), why: why }; }
  var NEEDS = [
    g2('b1', 1, 2, 'Đêm nào cũng ho, tuần nào cũng xịt cắt cơn nhiều lần', 'Coughs each night and needs the rescue spray many times a week', q('Bệnh chưa được giữ yên, cần đổi cách chữa.', 'It is not under control, so treatment must change.')),
    g2('b2', 2, 0, 'Môi tím, không nói nổi một câu', 'Blue lips, cannot get a sentence out', q('Cơ thể đang thiếu oxygen. Vừa gọi vừa xịt thuốc.', 'The body lacks oxygen. Spray while someone calls.')),
    g2('b3', 2, 0, 'Đã xịt đủ mà vẫn thở hổn hển, mỗi lúc một mệt', 'Sprayed as told, yet still gasping and tiring', q('Thuốc không mở nổi thì phải nhờ bệnh viện.', 'If medicine cannot open them, hospital must.')),
    g2('b4', 0, 1, 'Chạy bộ xong thở nhanh, nghỉ một lát là hết, không khò khè', 'Breathes fast after a run, soon settles, no wheeze', q('Ai chạy cũng thở nhanh.', 'We all breathe fast after a run.')),
    g2('b5', 0, 1, 'Bạn bị hen, cả tháng không lên cơn, vẫn dùng thuốc đều', 'Has asthma, no attack all month, takes medicine as told', q('Đó là hen được giữ yên. Bơi, đá bóng thoải mái.', 'That is asthma under control. Swim and play freely.')),
    g2('b6', 1, 2, 'Xài hết một bình cắt cơn mỗi tháng', 'Empties a rescue spray each month', q('Xịt nhiều là tiếng chuông báo, chưa phải cấp cứu.', 'Heavy use is an alarm bell, though not an emergency.'))
  ];
  var GAMES = [
    { id: 'air', task: 'b11hs-t1', name: q('Ống thở rộng hay hẹp', 'Wider or narrower'), rule: q('Với một người bị hen, chuyện này làm ống thở ra sao?', 'For a person with asthma, what does this do to the airways?'), cases: AIRS },
    { id: 'need', task: 'b11hs-t2', name: q('Cần làm gì đây', 'What is needed'), rule: q('Người này cần gì nhất?', 'What does this person need most?'), cases: NEEDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'air') return s + '<circle cx="200" cy="137" r="104" fill="#fda4af" stroke="' + INK + '" stroke-width="6"/><circle cx="200" cy="137" r="' + (n === 0 ? 24 : n === 1 ? 52 : 80) + '" fill="#fff" stroke="' + (n === 0 ? RED : GREEN) + '" stroke-width="7"/></g>';
    if (n === 0) return s + '<rect x="164" y="60" width="72" height="154" fill="' + RED + '"/><rect x="123" y="101" width="154" height="72" fill="' + RED + '"/></g>';
    if (n === 1) return s + path('M130,140 L180,190 L276,84', GREEN, 20) + '</g>';
    return s + '<rect x="124" y="66" width="152" height="146" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="7"/><rect x="128" y="70" width="144" height="34" fill="' + ORANGE + '"/><circle cx="200" cy="156" r="22" fill="' + ORANGE + '"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-asthma-w', '.b11hs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11hs .wk-seg{flex-wrap:wrap}.b11hs .wk-seg button{min-height:46px;min-width:48px}.b11hs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11hs'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, AIRS: AIRS, NEEDS: NEEDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-asthma/airway', mount);
})(typeof window !== 'undefined' ? window : globalThis);
