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
  // Both axes use the same scale. For P, a is the focal distance p/2.
  function art(type,a,b,t,caption,hide=false){
    const e=type==='E',h=type==='H',c=e?Math.sqrt(a*a-b*b):h?Math.hypot(a,b):a;
    const s=e?Math.min(168/a,90/b):h?Math.min(162/Math.max(c,a*Math.cosh(1.3)),90/(b*Math.sinh(1.3))):Math.min(65/a,90/(3*a));
    const X=x=>200+s*x-(e||h?0:35),Y=y=>105-s*y;
    const point=(x,y,color)=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="5" fill="'+color+'"/>';
    const line=(x,y,u,v,color)=>'<line x1="'+X(x)+'" y1="'+Y(y)+'" x2="'+X(u)+'" y2="'+Y(v)+'" stroke="'+color+'" stroke-width="3"/>';
    const pos=u=>e?[a*Math.cos(u),b*Math.sin(u)]:h?[a*Math.cosh(u),b*Math.sinh(u)]:[a*u*u,2*a*u];
    let out='';
    if(!hide){
      for(const sign of h?[1,-1]:[1]){
        let d='';
        for(let i=0;i<=120;i++){
          const [x,y]=pos(e?i*Math.PI/60:(i-60)/60*(h?1.3:1.5));
          d+=(i?'L':'M')+X(sign*x).toFixed(2)+' '+Y(y).toFixed(2)+' ';
        }
        out+='<path d="'+d+'" stroke="#0369a1" stroke-width="4" fill="none"/>';
      }
    }
    const [x,y]=pos(t);
    if(!e&&!h)out+=line(-a,-3*a,-a,3*a,'#64748b');
    out+=line(x,y,c,0,'#c2410c')+line(x,y,-c,e||h?0:y,'#059669');
    return out+point(c,0,'#172554')+point(-c,e||h?0:y,'#172554')+point(x,y,'#be123c')+label(200,231,caption);
  }
  var GAMES=[{name:q("So hai đường", "Compare lines"),task:'m10cn-t1',cases:[]},
        {name:q("Đo đoạn ngắn nhất", "Measure the shortest path"),task:'m10cn-t2',cases:[]}];
  const positions=[[0,2,2,1,1,0],[2,0,0,1,1,2]];
  function add(g,ask,choices,why,before,after){
    const cases=GAMES[g].cases, answer=positions[g][cases.length];
    const opts=choices.map(x=>typeof x==='object'?x:q(String(x),String(x)));
    opts.splice(answer,0,opts.shift());
    cases.push({id:'case'+cases.length,answer,opts,ask,why,before,after});
  }
  function draw(c,done){return done?'<g class="found">'+c.after+'</g>':c.before;}
  GAMES[0].name=q('Hai tiêu điểm','Two foci');
  GAMES[1].name=q('Tìm tiêu cự','Find focal separation');
  GAMES[0].rule=q('E là elip, H là hypebol. Tìm tổng hai khoảng cách cho E hoặc hiệu tuyệt đối cho H.','For ellipse E find the sum of the distances. For hyperbola H find their absolute difference.');
  GAMES[1].rule=q('Hai tiêu điểm ở (±c; 0). Con tìm khoảng cách giữa chúng.','The foci are at (±c; 0). Find their separation.');
  [['E',5,3,0],['H',3,4,0],['H',4,3,0],['E',10,8,0],['E',13,5,0],['H',5,12,0]].forEach(([type,a,b,t])=>{
    const e=type==='E',c=e?Math.sqrt(a*a-b*b):Math.hypot(a,b),d=a+c,f=Math.abs(a-c);
    const p=type+'   MF₁ = '+d+', MF₂ = '+f;
    const ans=d+(e?' + ':' − ')+f+' = '+2*a;
    const pic=(text,hide)=>S.card(art(type,a,b,t,text,hide),244);
    add(0,q(p,p),[2*a,2*c,a],q(ans,ans),pic(p,true),pic(ans,false));
  });
  [['H',6,8],['E',5,4],['E',10,6],['H',8,15],['E',13,12],['H',9,12]].forEach(([type,a,b])=>{
    const e=type==='E',c=e?Math.sqrt(a*a-b*b):Math.hypot(a,b);
    const p='x²/'+a*a+(e?' + ':' − ')+'y²/'+b*b+' = 1';
    const ans='c² = '+a*a+(e?' − ':' + ')+b*b+' = '+c*c;
    const pic=(text,hide)=>S.card(art(type,a,b,0.8,text,hide),244);
    add(1,q(p,p),[2*c,c,2*a],q(ans+'. Tiêu cự là '+2*c+'.',ans+'. Focal separation is '+2*c+'.'),pic(p,true),pic('2c = '+2*c,false));
  });
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-conics-w', '.m10cn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10cn .wk-seg{flex-wrap:wrap}.m10cn .wk-seg button{min-height:46px;min-width:48px}.m10cn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10cn'), redraw = [];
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
  KL.registerWidget('m10-conics/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


