/* HTG · Khung điều khiển và marks theo p8-bike-gears.widgets.js (mẫu nội bộ 26/12/2026). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (m|N)(?![a-zà-ỹ])/g, '$1\u00a0$2'); }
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

  var NEED = 4;
  function choices(values) { return values.map(function (x) { return q(String(x), String(x)); }); }
  function numberCase(row, i) {
    var d = row[0], values = row.slice(1), answer = values.findIndex(function (n) { return n % d; }), n = values[answer];
    return {id: 'n' + i, values: values, opts: choices(values), answer: answer,
      ask: q('“Mọi số trên thẻ đều chia hết cho ' + d + '.”', '“Every number on the cards is divisible by ' + d + '.”'),
      why: q(n + ' chia cho ' + d + ' dư ' + n % d + '. Chỉ một thẻ này cũng đủ bác bỏ câu trên.',
        n + ' divided by ' + d + ' leaves remainder ' + n % d + '. This one card disproves the claim.')};
  }
  function prizeCase(row, i) {
    var limit = row[0], scores = row.slice(1), names = ['A','B','C'];
    // A negative entry encodes a score with no prize.
    var answer = scores.findIndex(function (n) { return n <= -limit; });
    return {id: 's' + i, scores: scores, opts: choices(names), answer: answer,
      ask: q('Giả sử ai đạt từ ' + limit + ' điểm trở lên đều có quà. ' + scores.map(function(n,j){return names[j] + ' được ' + Math.abs(n) + ' điểm' + (n > 0 ? ', có quà.' : ', không quà.');}).join(' '),
        'Suppose everyone scoring at least ' + limit + ' gets a gift. ' + scores.map(function(n,j){return names[j] + ' scored ' + Math.abs(n) + (n > 0 ? ' and got a gift.' : ' and got no gift.');}).join(' ')),
      why: q(names[answer] + ' đủ điểm mà không có quà. Luật không cấm tặng quà cho bạn dưới mức điểm ấy.',
        names[answer] + ' reached the target but got no gift. The rule allows gifts below the target too.')};
  }
  var GAMES = [
    {id:'number', task:'m10pr-t1', name:q('Thẻ nào bác bỏ?', 'Which card disproves it?'),
      rule:q('Con tìm một thẻ khiến câu sau sai.', 'Find a card that makes this claim false.'),
      cases:[[3,14,18,27],[5,35,50,43],[4,24,32,38],[6,42,46,54],[7,49,58,63],[9,73,81,90]].map(numberCase)},
    {id:'gift', task:'m10pr-t2', name:q('Ai bị thiếu quà?', 'Who missed a gift?'),
      rule:q('Bạn nào đáng lẽ phải có quà theo luật nhưng lại không được nhận?', 'Who should have received a gift under the rule but did not?'),
      cases:[[8,7,9,-8],[10,-12,-9,11],[15,-15,13,16],[20,22,-21,-19],[25,24,-25,28],[30,-29,31,-33]].map(prizeCase)}
  ];
  function draw(c, done) {
    return c.opts.map(function(o,i){
      var x = 72 + 128*i, win = done && i === c.answer;
      var s = '<rect class="ticket" x="'+(x-53)+'" y="35" width="106" height="174" rx="15" fill="'+(win?'#ffedd5':'#e0f2fe')+'" stroke="#155e75" stroke-width="3"/>';
      function t(y,v){return KL.svg.t(x,y,String(v),String(v),{size:26,weight:800,fill:'#164e63'});}
      if (c.scores) {
        s += t(76,o.vi) + t(124,Math.abs(c.scores[i]));
        s += c.scores[i]>0 ? '<g class="gift" transform="translate('+x+' 169)"><rect x="-23" y="-15" width="46" height="35" fill="#ea580c"/><path d="M-27,-9 H27 M0,-15 V20 M0,-15 L-11,-26 M0,-15 L11,-26" stroke="#fde68a" stroke-width="6"/></g>' : t(178,'—');
      } else s += t(131,o.vi);
      return s + (win ? '<g class="found">'+KL.svg.arrow(x,247,x,218,'#9a3412')+'</g>' : '');
    }).join('');
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-propositions-w', '.m10pr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10pr .wk-seg{flex-wrap:wrap}.m10pr .wk-seg button{min-height:46px;min-width:48px;white-space:normal;overflow-wrap:anywhere}.m10pr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10pr'), redraw = [];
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
    var pic = KL.svg.create(400, 256, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return join(join(s.right ? q('Con tìm ra rồi. ', 'You found it. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = {marks: marks, GAMES: GAMES, NEED: NEED, draw: draw};
  KL.registerWidget('m10-propositions/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
