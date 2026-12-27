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
  // Both games turn the same two arms. The closing side and altitude appear after a guess.
  function game(g,name,rule,angles,keys){
    return {task:'m10tr-t'+(g+1),name:name,rule:rule,cases:angles.map(function(a,i){
      var b=g?[98,62,55,125,40,87][i]:90;
      var relation=g?Math.sin(a*Math.PI/180)-Math.sin(b*Math.PI/180):a-b;
      var index=Math.abs(relation)<1e-9?1:relation<0?0:2;
      var opts=g?[q('Nhỏ hơn','Smaller'),q('Bằng nhau','Equal'),q('Lớn hơn','Larger')]:
        [q('Ngắn hơn','Shorter'),q('Bằng nhau','Equal'),q('Dài hơn','Longer')];
      var result=opts[index];
      opts.splice(keys[i],0,opts.splice(index,1)[0]);
      var why=g?[q('Đỉnh hạ thấp nên diện tích giảm.','The vertex drops, so the area decreases.'),q('Hai góc bù nhau cho cùng chiều cao.','Supplementary angles give the same height.'),q('Đỉnh lên cao nên diện tích tăng.','The vertex rises, so the area increases.')]:
        [q('Khép hai thanh lại thì hai đầu tự do gần nhau hơn.','Closing the arms brings their tips closer.'),q('Góc vẫn vuông nên khoảng cách không đổi.','The angle is still a right angle, so the gap stays the same.'),q('Mở rộng hai thanh thì hai đầu tự do xa nhau hơn.','Opening the arms moves their tips apart.')];
      return {id:'k'+i,a:a,b:b,area:g,opts:opts,answer:keys[i],
        ask:g?q('Đổi từ '+b+'° sang '+a+'°, diện tích mới so với cũ thế nào?','Change from '+b+'° to '+a+'°. How does the area compare with the original?'):
          q('Ở '+a+'°, khoảng cách giữa hai đầu thanh so với lúc vuông góc thế nào?','At '+a+'°, how does the gap compare with the gap at a right angle?'),
        why:q(result.vi+'. '+why[index].vi,result.en+'. '+why[index].en)};
    })};
  }
  var GAMES=[
    game(0,q('Mở hai thanh','Open the arms'),q('Hai thanh dài cố định, nối với nhau ở một đầu.','Two fixed-length arms share a hinge.'),[105,42,135,90,63,157],[0,2,2,1,1,0]),
    game(1,q('Đổi chiều cao','Change the height'),q('Giữ nguyên đáy và độ dài thanh quay. Con so sánh chiều cao.','Keep the base and rotating arm fixed in length. Compare heights.'),[33,118,78,55,67,134],[2,0,0,1,1,2])
  ];
  function draw(c,done){
    var a=done?c.a:c.b,r=a*Math.PI/180,x=150+120*Math.cos(r),y=178-120*Math.sin(r);
    var s='<path d="M340 178 H150 L'+x+' '+y+'" stroke="#0369a1" stroke-width="7" fill="none"/>';
    if(done||c.area)s+='<polygon points="150,178 340,178 '+x+','+y+'" fill="#0d9488" fill-opacity="0.14" stroke="#0f766e" stroke-width="3"/>';
    if(done)s+='<g class="found"><path d="'+(c.area?'M'+x+' '+y+' V178 H150':'M340 178 L'+x+' '+y)+'" fill="none" stroke="#be123c" stroke-width="4" stroke-dasharray="7 4"/></g>';
    return s+'<circle cx="150" cy="178" r="7" fill="#172554"/>'+KL.svg.t(200,233,a+'°',null,{size:24,weight:700});
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-triangle-relations-w', '.m10tr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10tr .wk-seg{flex-wrap:wrap}.m10tr .wk-seg button{min-height:46px;min-width:48px;white-space:normal;overflow-wrap:anywhere}.m10tr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10tr'), redraw = [];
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
  KL.registerWidget('m10-triangle-relations/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
