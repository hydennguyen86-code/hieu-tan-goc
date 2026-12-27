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

  var NEED=4, S=KL.svg;
  function label(x,y,s){return S.t(x,y,s,s,{size:23,weight:800,fill:'#173454'});}
  function art(x,y,r,mode,caption){
    const s=87/Math.max(r,Math.hypot(x,y),1),X=200+x*s,Y=106-y*s;
    const line=(a,b,c,d,color)=>'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+color+'" stroke-width="4"/>';
    const dot=(a,b,col)=>'<circle cx="'+a+'" cy="'+b+'" r="6" fill="'+col+'"/>';
    let out='';
    if(mode!=='guess'&&r>0)out+='<circle cx="200" cy="106" r="'+s*r+'" fill="#e0f2fe" stroke="#0369a1" stroke-width="4"/>';
    if(mode==='triangle')out+=line(200,106,X,106,'#059669')+line(X,106,X,Y,'#059669');
    if(mode==='tangent'){
      const a=y/r*55,b=x/r*55;
      out+=line(X-a,Y-b,X+a,Y+b,'#be185d');
    }
    if(mode==='diameter')out+=line(400-X,212-Y,200,106,'#4338ca')+dot(400-X,212-Y,'#d97706');
    if(mode!=='guess')out+=line(200,106,X,Y,'#4338ca');
    return out+dot(200,106,'#0f172a')+dot(X,Y,'#c2410c')+label(200,231,caption);
  }
  var GAMES=[{name:q("So hai đường", "Compare lines"),task:'m10ce-t1',cases:[]},
        {name:q("Đo đoạn ngắn nhất", "Measure the shortest path"),task:'m10ce-t2',cases:[]}];
  const positions=[[0,2,2,1,1,0],[2,0,0,1,1,2]];
  function add(g,ask,choices,why,before,after){
    const cases=GAMES[g].cases, answer=positions[g][cases.length];
    const opts=choices.map(x=>typeof x==='object'?x:q(String(x),String(x)));
    opts.splice(answer,0,opts.shift());
    cases.push({id:'case'+cases.length,answer,opts,ask,why,before,after});
  }
  function draw(c,done){return done?'<g class="found">'+c.after+'</g>':c.before;}
  GAMES[0].name=q('Đo dây','Measure string');
  GAMES[1].name=q('Xét vị trí','Locate a point');
  GAMES[0].rule=q('Từ tâm, đi sang phải rồi đi lên. Con tìm bình phương độ dài dây căng nối hai đầu.','Move right and up from the centre. Find the square of the straight string length.');
  GAMES[1].rule=q('Tâm là gốc O. Con so OM với bán kính R.','The centre is the origin O. Compare OM with radius R.');
  [[2,3],[1,7],[4,2],[3,5],[5,2],[6,1]].forEach(([x,y])=>{
    const d=x*x+y*y,t='OM² = '+x+'² + '+y+'² = '+d;
    add(0,q('Sang '+x+' ô, lên '+y+' ô. OM² bằng bao nhiêu?','Right '+x+', up '+y+' squares. What is OM²?'),
      [d,x+y,(x+y)**2],q(t,t),S.card(art(x,y,0,'guess','O → M'),244),S.card(art(x,y,Math.sqrt(d),'triangle',t),244));
  });
  [[3,4,6],[4,3,5],[5,5,6],[6,8,10],[1,3,4],[3,3,4]].forEach(([x,y,r])=>{
    const d=x*x+y*y,k=d<r*r?0:d===r*r?1:2;
    const opts=[q('Bên trong','Inside'),q('Trên đường tròn','On the circle'),q('Bên ngoài','Outside')];
    const t='OM² = '+d+' '+['<','=','>'][k]+' '+r*r+' = R²',p='M('+x+'; '+y+'), R = '+r;
    add(1,q(p+'. M ở đâu?',p+'. Where is M?'),[opts[k],opts[(k+1)%3],opts[(k+2)%3]],q(t,t),
      S.card(art(x,y,r,'guess',p),244),S.card(art(x,y,r,'show',t),244));
  });
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-circle-equation-w', '.m10ce .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10ce .wk-seg{flex-wrap:wrap}.m10ce .wk-seg button{min-height:46px;min-width:48px}.m10ce .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10ce'), redraw = [];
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
    var pic = KL.svg.create(400, 244, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      if (right && book[g].count() === NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);


    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('✓ ', '✓ ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model={GAMES:GAMES, NEED:NEED, draw:draw, art:art, marks:marks};
  KL.registerWidget('m10-circle-equation/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


