/* Widget for p12-nuclear-power: (1) chain reaction pace; (2) size of everyday radiation doses.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mSv|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** pace game: fissions in one generation and the next, ratio k above, at or below 1. dose game: a radiation dose in mSv (rounded public figures). */
  function ratio(c) { return c.b / c.a; }
  function found(c) {
    if (c.game === 'pace') { var k = ratio(c); return k > 1 ? 0 : k === 1 ? 1 : 2; }
    return c.dose < 1 ? 0 : c.dose <= 10 ? 1 : 2;
  }
  var PACE = [q('Tăng vọt', 'It shoots up'), q('Giữ đều', 'It holds steady'), q('Tắt dần', 'It dies away')];
  function pace(id, a, b, answer, why) { return { id: id, game: 'pace', a: a, b: b, opts: PACE, answer: answer, ask: q('Lượt này có ' + a + ' hạt nhân vỡ. Neutron bay ra làm vỡ tiếp ' + b + ' hạt nhân ở lượt sau. Cứ thế thì phản ứng ra sao?', a + ' nuclei split in this round. Their neutrons split ' + b + ' nuclei in the next. If that goes on, what does the reaction do?'), why: why }; }
  var PACES = [
    pace('a1', 100, 150, 0, q('Mỗi lượt gấp rưỡi, chẳng mấy chốc thành con số khổng lồ.', 'Half as many again each round soon becomes enormous.')),
    pace('a2', 100, 60, 2, q('Nhiều neutron bị hút mất hoặc bay ra ngoài.', 'Many neutrons were absorbed or escaped.')),
    pace('a3', 200, 180, 2, q('Giảm ít thôi, nhưng lượt nào cũng giảm.', 'A small drop, but it drops every round.')),
    pace('a4', 300, 300, 1, q('Đây là lúc lò chạy bình thường.', 'This is a reactor running normally.')),
    pace('a5', 80, 80, 1, q('Ít hay nhiều không quan trọng, miễn là bằng nhau.', 'Few or many does not matter, so long as they match.')),
    pace('a6', 50, 100, 0, q('Mỗi lượt gấp đôi.', 'Doubled every round.'))
  ];
  var DOSE = [q('Dưới 1 mSv', 'Under 1 mSv'), q('Từ 1 tới 10 mSv', '1 to 10 mSv'), q('Trên 100 mSv', 'Over 100 mSv')];
  function dose(id, d, av, ae, answer, why) { return { id: id, game: 'dose', dose: d, opts: DOSE, answer: answer, ask: q(av + ' Liều khoảng bao nhiêu?', ae + ' About how large is the dose?'), why: why }; }
  var DOSES = [
    dose('b1', 4000, 'Lính cứu hoả đầu tiên ở Chernobyl năm 1986.', 'The first firefighters at Chernobyl in 1986.', 2, q('Hàng nghìn mSv trong vài giờ, nhiều người đã mất.', 'Thousands of mSv within hours; many of them died.')),
    dose('b2', 0.005, 'Chụp X-quang một chiếc răng.', 'An X-ray of one tooth.', 0, q('Chỉ vài phần nghìn mSv.', 'Just a few thousandths of a mSv.')),
    dose('b3', 0.01, 'Sống cả năm gần một nhà máy điện hạt nhân chạy bình thường.', 'A year living near a nuclear plant that runs normally.', 0, q('Khoảng một phần trăm mSv, ít hơn phông tự nhiên nhiều.', 'About a hundredth of a mSv, far below natural background.')),
    dose('b4', 8, 'Chụp cắt lớp (CT) vùng bụng.', 'A CT scan of the belly.', 1, q('Nên chỉ chụp khi bác sĩ thấy cần.', 'So it is done just when a doctor sees a need.')),
    dose('b5', 2.4, 'Một năm sống bình thường, tính cả đất đá, không khí, vũ trụ.', 'One ordinary year, counting rocks, air and space.', 1, q('Trung bình thế giới khoảng 2,4 mSv.', 'The world average is about 2.4 mSv.')),
    dose('b6', 60000, 'Chùm tia chiếu vào khối u trong cả đợt xạ trị.', 'The beam on a tumour over a full course of radiotherapy.', 2, q('Rất lớn, nhưng gom vào khối u và chia nhiều lần.', 'Very large, but aimed at the tumour and split into many visits.'))
  ];
  var GAMES = [
    { id: 'pace', task: 'p12np-t1', name: q('Lượt sau bao nhiêu', 'How many next'), rule: q('So số hạt nhân vỡ ở lượt sau với lượt trước.', 'Compare the nuclei split in the next round with this one.'), cases: PACES },
    { id: 'dose', task: 'p12np-t2', name: q('Liều cỡ nào', 'How large a dose'), rule: q('Liều bức xạ đo bằng milisievert (mSv). Muốn biết hại hay không, phải hỏi liều bao nhiêu.', 'Radiation dose is measured in millisieverts (mSv). To judge harm, ask how large the dose is.'), cases: DOSES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    s += path('M50,40 V222 H362', INK, 5);
    if (!done) return s + big(206, 152, '?', RED, 54);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'pace') return s + path(['M54,206 Q230,200 340,48', 'M54,130 H350', 'M54,60 Q150,196 350,212'][n], [RED, '#16a34a', BLUE][n], 8) + '</g>';
    var h = [10, 60, 170][n];
    return s + '<rect x="160" y="' + (220 - h) + '" width="92" height="' + h + '" fill="' + ['#16a34a', '#f59e0b', RED][n] + '" stroke="' + INK + '" stroke-width="3"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-nuclear-power-w', '.p12np .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12np .wk-seg{flex-wrap:wrap}.p12np .wk-seg button{min-height:46px;min-width:48px}.p12np .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12np'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PACES: PACES, DOSES: DOSES, ratio: ratio, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-nuclear-power/reactor-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
