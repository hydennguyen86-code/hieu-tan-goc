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
  function art(b,k,mode,t=0){
    const P=plot(20), u=2, v=k, span=Math.min(4.3,(4.5-Math.abs(b))/Math.abs(k));
    if(!['start','stop','vertical','east','reverse'].includes(mode))P.line(-2*span,b-v*span,2*span,b+v*span);
    function vector(x,y,color){P.add(S.arrow(200,P.Y(b),P.X(x),P.Y(b+y),color,5));}
    if(mode==='stop'){P.dot(0,b);return P.finish('A');}
    if(mode==='vertical'){const V=plot(8);V.line(17,-10,17,10);return V.finish('x = 17');}
    if(mode==='east'){const E=plot(10);E.dot(-6,8);E.line(-6,8,-3,8);E.line(-3,8,-3,6);return E.finish('Δx = 3    |Δy| = 2');}
    if(mode==='reverse'){P.add(S.arrow(200,107,340,27,'#007763',5));return P.finish('u = (7; 4)');}
    vector(u,v,'#007763');
    if(mode==='normal')vector(-v,u,'#b23553');
    P.dot(0,b);
    if(mode==='move')P.dot(2*t,b+k*t,7,'#7135a3');
    return P.finish('A(0; '+b+')  u=(2;'+k+')'+(mode==='move'?'  t='+t:''));
  }
  var GAMES=[{name:q("Chọn pháp tuyến", "Pick a normal"),task:'m10le-t1',cases:[]},
        {name:q("Dời điểm", "Move a point"),task:'m10le-t2',cases:[]}];
  const positions=[[0,2,2,1,1,0],[2,0,0,1,1,2]];
  function add(g,ask,choices,why,before,after){
    const cases=GAMES[g].cases, answer=positions[g][cases.length];
    const opts=choices.map(x=>typeof x==='object'?x:q(String(x),String(x)));
    opts.splice(answer,0,opts.shift());
    cases.push({id:'case'+cases.length,answer,opts,ask,why,before,after});
  }
  function draw(c,done){return done?'<g class="found">'+c.after+'</g>':c.before;}
  GAMES[0].rule=q('Mũi tên chỉ hướng tuyến. Con chọn một pháp tuyến.','The arrow follows the route. Pick a normal.');
  GAMES[1].rule=q('Từ A, đi t lần vectơ u. Con tìm tung độ mới.','From A, take t steps of vector u. Find the new y-coordinate.');
  [-3,1,3,-1,2,-2].forEach((k,i)=>{
    const b=i%3-1,t=i%2?1:-1;
    const pair=(x,y)=>'('+x+'; '+y+')';
    const work='2 × ('+(-k)+') + ('+k+') × 2 = 0.';
    add(0,q('Vectơ nào vuông góc với u?','Which vector is perpendicular to u?'),
      [pair(-k,2),pair(k,2),pair(4,2*k)],q('Hai vectơ có tích vô hướng bằng 0. '+work,'Their dot product is zero. '+work),art(b,k,'start'),art(b,k,'normal'));
    const y=b+t*k, eq='y = '+b+' + ('+t+') × ('+k+') = '+y;
    add(1,q('Khi t = '+t+', y bằng bao nhiêu?','When t = '+t+', what is y?'),
      [y,b-t*k,b],q(eq,eq),art(b,k,'line'),art(b,k,'move',t));
  });
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-line-equation-w', '.m10le .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10le .wk-seg{flex-wrap:wrap}.m10le .wk-seg button{min-height:46px;min-width:48px}.m10le .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10le'), redraw = [];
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

    const free=h('div.wk-group'), preview=KL.svg.create(400,244,{alt:q('Đường qua A theo hướng u.','Line through A along u.')}), read=h('div.wk-value');
    const values=[0,1];
    function update(){
      const [b,k]=values;
      preview.innerHTML=art(b,k,'normal');
      const eq='x = 2t, y = '+b+' + ('+k+')t    ⇔    '+(-k)+'x + 2y = '+(2*b);
      read.textContent=eq;
    }
    [q('Thử riêng · Tung độ A','Try it · y-coordinate of A'),q('Tung độ vectơ u','Second component of u')].forEach((name,i)=>{
      const control=h('input',{type:'range',min:-2,max:2,step:1,value:String(values[i]),oninput:function(){values[i]=Number(this.value);update();}});
      free.appendChild(h('label.wk-group',null,[bi(name),control]));
    });
    free.appendChild(preview);free.appendChild(read);wrap.appendChild(free);update();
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
  KL.registerWidget('m10-line-equation/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


