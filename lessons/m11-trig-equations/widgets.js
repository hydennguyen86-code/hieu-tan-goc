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
  function art(f,a,caption,mode='full'){
    const r=77,rad=a*Math.PI/180;
    const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="#be123c"/>';
    const line=(x,y,u,v,color)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="3"/>';
    let out=line(69,105,331,105,'#94a3b8')+line(200,8,200,202,'#94a3b8');
    const vertical=f==='c',sloped=f==='t';
    const v=mode==='level'||mode==='ask'?a:vertical?Math.cos(rad):Math.sin(rad);
    if(mode!=='ask')out+='<circle cx="200" cy="105" r="77" fill="none" stroke="#0369a1" stroke-width="4"/>';
    if(sloped){
      const dx=r*Math.cos(rad),dy=r*Math.sin(rad);
      out+=line(200-dx,105+dy,200+dx,105-dy,'#059669')+dot(200+dx,105-dy);
      if(mode!=='one')out+=dot(200-dx,105+dy);
    }else{
      const x=200+v*r,y=105-v*r;
      out+=vertical?line(x,9,x,201,'#059669'):line(85,y,315,y,'#059669');
      if(mode!=='ask'&&Math.abs(v)<=1){
        const w=r*Math.sqrt(Math.max(0,1-v*v));
        if(mode==='one')out+=dot(200+r*Math.cos(rad),105-r*Math.sin(rad));
        else for(const sign of w===0?[1]:[1,-1])out+=vertical?dot(x,105+sign*w):dot(200+sign*w,y);
      }
    }
    return out+label(200,233,caption);
  }
  var GAMES=[{name:q("So hai đường", "Compare lines"),task:'m11b04-t1',cases:[]},
        {name:q("Đo đoạn ngắn nhất", "Measure the shortest path"),task:'m11b04-t2',cases:[]}];
  const positions=[[0,2,2,1,1,0],[2,0,0,1,1,2]];
  function add(g,ask,choices,why,before,after){
    const cases=GAMES[g].cases, answer=positions[g][cases.length];
    const opts=choices.map(x=>typeof x==='object'?x:q(String(x),String(x)));
    opts.splice(answer,0,opts.shift());
    cases.push({id:'case'+cases.length,answer,opts,ask,why,before,after});
  }
  function draw(c,done){return done?'<g class="found">'+c.after+'</g>':c.before;}
  GAMES[0].name=q('Đếm giao điểm','Count intersections');
  GAMES[1].name=q('Tìm góc khác','Another angle');
  GAMES[0].rule=q('Đường màu xanh lá cắt đường tròn đơn vị tại mấy điểm? Đường tròn sẽ hiện sau khi con đoán.','How many points on the green line lie on the unit circle? The circle appears after your guess.');
  GAMES[1].rule=q('Tìm góc khác trong một vòng có cùng giá trị hàm đã cho.','Find another angle within one turn with the same function value.');
  [['s',1],['c',0.5],['s',-1.2],['c',-1],['s',-0.5],['c',1.2]].forEach(([f,v])=>{
    const n=Math.abs(v)>1?0:Math.abs(v)===1?1:2;
    const p=(f==='c'?'x':'y')+' = '+v;
    const text=q(p.replace('.',','),p);
    add(0,text,[n,...[0,1,2].filter(j=>j!==n)],q('Có '+n+' điểm vì khoảng cách tới O là '+String(Math.abs(v)).replace('.',',')+'.','There are '+n+' points as the distance to O is '+Math.abs(v)+'.'),S.card(art(f,v,'?','ask'),244),S.card(art(f,v,'n = '+n,'level'),244));
  });
  [['s',31],['c',52],['s',125],['c',198],['s',218],['c',310]].forEach(([f,a])=>{
    const b=f==='s'?(540-a)%360:360-a;
    const p=(f==='s'?'sin':'cos')+' x = '+(f==='s'?'sin':'cos')+' '+a+'°';
    add(1,q(p,p),[b,(a+180)%360,f==='s'?360-a:(540-a)%360].map(v=>v+'°'),q('Góc còn lại là '+b+'° vì hai điểm có cùng '+(f==='s'?'tung':'hoành')+' độ.','The other angle is '+b+'° because both points share their '+(f==='s'?'y':'x')+'-coordinate.'),S.card(art(f,a,a+'°','one'),244),S.card(art(f,a,a+'°, '+b+'°'),244));
  });
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m11-trig-equations-w', '.m11b04 .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m11b04 .wk-seg{flex-wrap:wrap}.m11b04 .wk-seg button{min-height:46px;min-width:48px}.m11b04 .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m11b04'), redraw = [];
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
  KL.registerWidget('m11-trig-equations/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


