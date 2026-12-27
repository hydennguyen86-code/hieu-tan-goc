/* Widget for b11-ulcer: (1) what raises or lowers the risk of an ulcer; (2) how urgent a sign is.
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
  /** guard game: r = how fast the stomach wall is worn compared with before. go game: level 0 = watch at home, 1 = book a visit, 2 = emergency. */
  function found(c) { return c.game === 'guard' ? (c.r > 1 ? 0 : c.r < 1 ? 2 : 1) : (c.level === 2 ? 0 : c.level === 0 ? 1 : 2); }
  var GUARD = [q('Dễ loét hơn', 'Ulcers more likely'), q('Không liên quan', 'No link'), q('Đỡ loét hơn', 'Ulcers less likely')];
  function g1(id, r, answer, vi, e, why) { return { id: id, game: 'guard', r: r, opts: GUARD, answer: answer, ask: q(vi, e), why: why }; }
  var GUARDS = [
    g1('a1', 1.5, 0, 'Ngày nào cũng uống rượu mạnh', 'Drinking strong spirits daily', q('Rượu làm lớp lót dạ dày viêm đỏ.', 'Spirits inflame the lining.')),
    g1('a2', 0.7, 2, 'Bỏ hẳn thuốc lá', 'Giving up smoking for good', q('Không còn khói thì chỗ loét lành nhanh hơn.', 'Without smoke, sores heal faster.')),
    g1('a3', 0.5, 2, 'Uống thuốc giảm tiết acid bác sĩ kê', 'Taking acid-lowering medicine from the doctor', q('Bớt acid thì chỗ loét có thời gian liền lại.', 'With less acid the sore has time to close.')),
    g1('a4', 1, 1, 'Ăn phở có vài lát ớt', 'Noodle soup with a few slices of chilli', q('Ớt có thể làm rát, nhưng người ta không thấy nó gây loét.', 'Chilli may sting, but it has not been found to cause ulcers.')),
    g1('a5', 1, 1, 'Uống một ly nước lọc trong bữa cơm', 'A glass of water with dinner', q('Một ly nước không làm hại dạ dày.', 'A glass of water does the stomach no harm.')),
    g1('a6', 1.4, 0, 'Đang có vết loét mà vẫn hút thuốc', 'Smoking while an ulcer is healing', q('Khói thuốc làm vết loét lâu lành.', 'Smoke slows the healing.'))
  ];
  var GO = [q('Đi cấp cứu ngay', 'Emergency, now'), q('Nghỉ, theo dõi ở nhà', 'Rest and watch at home'), q('Hẹn đi khám', 'Book a doctor’s visit')];
  function g2(id, level, answer, vi, e, why) { return { id: id, game: 'go', level: level, opts: GO, answer: answer, ask: q(vi, e), why: why }; }
  var GOES = [
    g2('b1', 1, 2, 'Đau âm ỉ trên rốn mấy tuần liền', 'A dull ache above the navel for weeks', q('Kéo dài thì phải tìm cho ra nguyên nhân.', 'When it drags on, find the cause.')),
    g2('b2', 2, 0, 'Nôn ra máu, hoặc ra thứ như bã cà phê', 'Vomiting blood, or something like coffee grounds', q('Đó là máu đã gặp acid. Dạ dày đang chảy máu.', 'That is blood that has met acid. The stomach is bleeding.')),
    g2('b3', 2, 0, 'Đau bụng dữ dội thình lình, bụng cứng đơ', 'Sudden terrible pain and a belly as stiff as a board', q('Có thể dạ dày đã thủng.', 'The stomach may have a hole right through.')),
    g2('b4', 0, 1, 'Ăn tiệc no quá, tức bụng, một lát là hết', 'Too full after a party, better in a while', q('Dạ dày cần thời gian đẩy thức ăn xuống.', 'The stomach needs time to pass food on.')),
    g2('b5', 0, 1, 'Đói, bụng sôi ùng ục', 'Hungry, with a rumbling belly', q('Dạ dày rỗng co bóp nên kêu.', 'An empty stomach squeezes and rumbles.')),
    g2('b6', 1, 2, 'Sụt cân, ăn vài miếng đã no', 'Losing weight and full after a few bites', q('Không gấp trong đêm nay, nhưng phải khám sớm.', 'Not tonight’s emergency, but see a doctor soon.'))
  ];
  var GAMES = [
    { id: 'guard', task: 'b11hp-t1', name: q('Có làm dễ loét hơn không', 'Does it raise the risk'), rule: q('Chuyện này làm nguy cơ loét dạ dày ra sao?', 'What does this do to the risk of an ulcer?'), cases: GUARDS },
    { id: 'go', task: 'b11hp-t2', name: q('Nên đi đâu', 'Where to go'), rule: q('Người lớn trong nhà bị vậy. Nên làm gì?', 'An adult at home has this. What should they do?'), cases: GOES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'guard') {
      var h = n === 0 ? 14 : n === 1 ? 40 : 66;
      s += '<rect x="40" y="40" width="320" height="70" fill="#bef264"/><rect x="40" y="' + (190 - h) + '" width="320" height="' + h + '" fill="#7dd3fc"/><rect x="40" y="190" width="320" height="44" fill="#fda4af"/>';
      return s + path('M40,190 H360', INK, 6) + (n === 0 ? path('M200,96 V204 M176,180 L200,208 L224,180', RED, 12) : '') + '</g>';
    }
    if (n === 0) return s + '<rect x="164" y="60" width="72" height="154" fill="' + RED + '"/><rect x="123" y="101" width="154" height="72" fill="' + RED + '"/></g>';
    if (n === 1) return s + path('M110,140 L200,62 L290,140 M136,124 V212 H264 V124', GREEN, 14) + '</g>';
    return s + '<rect x="124" y="66" width="152" height="146" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="7"/><rect x="128" y="70" width="144" height="34" fill="' + ORANGE + '"/><circle cx="200" cy="156" r="22" fill="' + ORANGE + '"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-ulcer-w', '.b11hp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11hp .wk-seg{flex-wrap:wrap}.b11hp .wk-seg button{min-height:46px;min-width:48px}.b11hp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11hp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, GUARDS: GUARDS, GOES: GOES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-ulcer/lining', mount);
})(typeof window !== 'undefined' ? window : globalThis);
