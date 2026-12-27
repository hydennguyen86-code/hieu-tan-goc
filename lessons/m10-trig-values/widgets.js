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
  function game(g, name, rule, angles, keys) {
    return {name:name, rule:rule, task:'m10tv-t'+(g+1),cases:angles.map(function(a,i){
      var b=180-a, answer=keys[i], side=a<90?0:a===90?1:2;
      var opts=[q('Bên phải','Right'),q('Trên trục Oy','On the y-axis'),q('Bên trái','Left')];
      var why=[q('Đầu cánh chưa tới trục Oy.','The tip has yet to reach the y-axis.'),
        q('Cánh chỉ thẳng lên trên.','The blade points straight up.'),
        q('Đầu cánh đã qua trục Oy.','The tip has passed the y-axis.')][side];
      if(g){
        opts=[b,90-a,90+a].map(function(x){return q(x+'°',x+'°');});
        side=0;
        why=q(a+'° + '+b+'° = 180°. Hai đầu cánh cao bằng nhau.',a+'° + '+b+'° = 180°. Both tips are at the same height.');
      }
      opts.splice(answer,0,opts.splice(side,1)[0]);
      return {id:'k'+i,a:a,pair:g,answer:answer,opts:opts,why:why,
        ask:g?q('Góc nào cho đầu cánh đối xứng với vị trí '+a+'° qua Oy?','Which angle mirrors the '+a+'° position across the y-axis?'):
          q('Quay '+a+'°, đầu cánh ở đâu so với Oy?','After a '+a+'° turn, where is the tip relative to the y-axis?')};
    })};
  }
  var GAMES=[
    game(0,q('Quay cánh quạt','Turn the blade'),q('Từ tia Ox hướng sang phải, con quay ngược chiều kim đồng hồ.','Start on the positive x-axis and turn anticlockwise.'),[125,35,90,168,0,180],[0,2,2,1,1,0]),
    game(1,q('Soi qua trục','Mirror the tip'),q('Tìm vị trí cùng độ cao ở phía bên kia trục Oy.','Find the same height across the y-axis.'),[24,52,73,16,41,68],[2,0,0,1,1,2])
  ];
  function draw(c,done){
    function blade(a,color){
      var r=a*Math.PI/180,x=200+140*Math.cos(r),y=196-140*Math.sin(r);
      return '<line x1="200" y1="196" x2="'+x+'" y2="'+y+'" stroke="'+color+'" stroke-width="9"/><circle cx="'+x+'" cy="'+y+'" r="8" fill="'+color+'"/>';
    }
    var t=KL.svg.t, style={size:23};
    return '<path d="M60 196 A140 140 0 0 1 340 196 M30 196 H365 M200 220 V28" fill="none" stroke="#64748b" stroke-width="3"/>'+
      t(382,203,'x','x',style)+t(225,30,'y','y',style)+blade(c.pair?c.a:0,'#0f766e')+
      (done?'<g class="found">'+blade(c.pair?180-c.a:c.a,'#be123c')+t(200,244,(c.pair?180-c.a:c.a)+'°',null,style)+'</g>':'');
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-trig-values-w', '.m10tv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10tv .wk-seg{flex-wrap:wrap}.m10tv .wk-seg button{min-height:46px;min-width:48px;white-space:normal;overflow-wrap:anywhere}.m10tv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10tv'), redraw = [];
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
  KL.registerWidget('m10-trig-values/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
