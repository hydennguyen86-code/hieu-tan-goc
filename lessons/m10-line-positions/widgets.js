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
  // One unit has the same length on both axes. Keep labels outside the plot.
  function plot(scale){
    const X=x=>200+x*scale, Y=y=>107-y*scale;
    let svg='';
    function line(x,y,u,v,color='#1963ae',width=4){
      svg+='<path d="M'+X(x)+' '+Y(y)+' L'+X(u)+' '+Y(v)+'" stroke="'+color+'" stroke-width="'+width+'" fill="none"/>';
    }
    function dot(x,y,r=6,color='#ad3b13'){
      svg+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="'+r+'" fill="'+color+'"/>';
    }
    for(let i=0;i<=180/scale;i++) for(const k of i?[i,-i]:[0]){
      const style=k?['#dbe5ef',1]:['#8192a5',2];
      line(k,-92/scale,k,92/scale,...style);
      if(Math.abs(k)*scale<=92)line(-180/scale,k,180/scale,k,...style);
    }
    return {line,dot,add:s=>svg+=s,X,Y,finish:t=>svg+label(200,232,t)};
  }
  function art(k,b,mode){
    const P=plot(mode==='far'?10:18);
    if(mode==='first'){P.line(0.4,-4.5,4,4.5);return P.finish('5x − 2y = 11');}
    if(mode==='vertical'){const V=plot(9);V.line(12,-9,12,9);return V.finish('x = 12');}
    if(mode==='arrows'){
      for(const [x,y] of k)P.add(S.arrow(200,107,200+x*5,107-y*5,'#006953',4));
      return P.finish('u, v');
    }
    if(mode==='far'||mode==='distance'||mode==='home'){
      P.line(-8,k,8,k);
      P.dot(2,b);
      if(mode==='distance'){
        P.line(2,b,2,k,'#b03b18');
        const h=k+Math.sign(b-k)*0.5;
        P.line(2,h,2.5,h);P.line(2.5,h,2.5,k);
      }
      return P.finish('H(2; '+b+')     y = '+k);
    }
    P.line(-8,0,8,0);
    const span=Math.min(8,(4.9-Math.abs(b))/(Math.abs(k)||0.1));
    if(mode!=='single')P.line(-span,b-k*span,span,b+k*span,'#a62e56',k||b?4:2);
    if(mode==='norm'){
      P.add(S.arrow(200,107,200,53,'#007763',5));
      P.add(S.arrow(200,107,200-54*k,53,'#a62e56',5));
    }
    return P.finish(mode==='single'?'y = 0':'y = 0     y = '+k+'x + ('+b+')');
  }
  var GAMES=[{name:q("So hai đường", "Compare lines"),task:'m10lp-t1',cases:[]},
        {name:q("Đo đoạn ngắn nhất", "Measure the shortest path"),task:'m10lp-t2',cases:[]}];
  const positions=[[0,2,2,1,1,0],[2,0,0,1,1,2]];
  function add(g,ask,choices,why,before,after){
    const cases=GAMES[g].cases, answer=positions[g][cases.length];
    const opts=choices.map(x=>typeof x==='object'?x:q(String(x),String(x)));
    opts.splice(answer,0,opts.shift());
    cases.push({id:'case'+cases.length,answer,opts,ask,why,before,after});
  }
  function draw(c,done){return done?'<g class="found">'+c.after+'</g>':c.before;}
  GAMES[0].rule=q('So đường thứ hai với trục Ox.','Compare the second line with the x-axis.');
  GAMES[1].rule=q('Mỗi ô dài một đơn vị. Đo từ H đến đường ngang.','Each square is one unit wide. Measure from H to the horizontal line.');
  [[0,2],[1,0],[0,0],[-1,1],[0,-3],[0,0]].forEach(([k,b],i)=>{
    const types=[q('Cắt nhau','Intersect once'),q('Trùng nhau','Coincide'),q('Song song','Parallel')];
    const index=k?0:b?2:1, a=i+2;
    const eq=a+'y = '+a*k+'x + ('+a*b+')';
    const why=k?q('Hệ số của x khác 0 nên chỉ có một giao điểm.','The nonzero x coefficient gives just one intersection.'):
      b?q('Hai đường ngang có tung độ khác nhau.','The horizontal lines have different heights.'):q('Chia hai vế cho '+a+' được y = 0.','Divide both sides by '+a+' to get y = 0.');
    add(0,q(eq+' và y = 0 thế nào?',eq+' and y = 0. How do they meet?'),[types[index],...types.filter((_,j)=>j!==index)],why,art(0,0,'single'),art(k,b,'pair'));
    const h=[-2,1,3,-3,2,-1][i],y=[1,-1,-2,3,3,-3][i],d=Math.abs(h-y);
    const work='|'+h+' − ('+y+')| = '+d;
    add(1,q('Đoạn ngắn nhất dài bao nhiêu?','How long is the shortest segment?'),[d,d+1,d-1],q(work,work),art(y,h,'home'),art(y,h,'distance'));
  });
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-line-positions-w', '.m10lp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10lp .wk-seg{flex-wrap:wrap}.m10lp .wk-seg button{min-height:46px;min-width:48px}.m10lp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10lp'), redraw = [];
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
  KL.registerWidget('m10-line-positions/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


