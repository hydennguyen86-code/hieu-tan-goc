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
  function point(x,y,len,deg){
    var t=deg*Math.PI/180;
    return [+(x+len*Math.cos(t)).toFixed(4),+(y-len*Math.sin(t)).toFixed(4)];
  }
  function rays(angle,show,work,len,base){
    var x=180,y=185,r=len||124,d=base||145,p=point(x,y,r,angle),end=x+d;
    var s=S.arrow(x,y,end,y,'#0369a1',5)+S.arrow(x,y,p[0],p[1],'#b45309',5)+
      label(end,y+36,work?'s':'a')+label(p[0],p[1]-24,work?'F':'b')+label(x-20,y+36,'O');
    if(show){
      var h=point(x,y,32,angle);
      s+='<g class="found"><path d="M'+(x+32)+','+y+' A32,32 0 0 0 '+h[0]+','+h[1]+'" fill="none" stroke="#7c3aed" stroke-width="3"/>';
      if(p[0]!==x)s+='<path d="M'+p[0]+','+p[1]+' V'+y+'" stroke="#475569" stroke-width="2" stroke-dasharray="5 5"/>'+
        '<path d="M'+x+','+(y+9)+' H'+p[0]+'" stroke="#047857" stroke-width="5"/>';
      s+='</g>';
    }
    return s;
  }
  function coords(a,b){
    var s='',x=180,y=150,k=24;
    [a,b].forEach(function(v,i){
      var u=x+k*v[0],w=y-k*v[1];
      s+='<path d="M'+x+','+w+' H'+u+' V'+y+'" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5"/>'+
        S.arrow(x,y,u,w,i?'#b45309':'#0369a1',5)+label(u+(v[0]<0?-26:26),w+6,i?'v':'u');
    });
    return s+label(x,y+38,'O');
  }
  function turn(common){
    var x=common?145:60,y=186,d=140,start=common?x:x+d,p=point(start,y,d,120);
    return S.arrow(x,y,x+d,y,'#0369a1')+S.arrow(start,y,p[0],p[1],'#b45309')+
      label(x,y+36,'A')+label(x+d,y+36,'B')+label(p[0],p[1]-24,common?'D':'C');
  }
  var art={rays:rays,coords:coords,turn:turn};
  var signs=[q('Âm','Negative'),q('Bằng 0','Zero'),q('Dương','Positive')];
  function make(work,rows,places){
    return rows.map(function(r,i){
      var angle=r[0],f=r[1],s=r[2],value=Math.round(f*s*Math.cos(angle*Math.PI/180)),answer=places[i];
      var opts=work?[value===0?f*s:-value,value===0?-f*s:Math.sign(value)*f*s].map(n=>q(n+' J',n+' J')):
        signs.filter((o,j)=>j!==Math.sign(value)+1);
      if(i%2)opts.reverse();
      opts.splice(answer,0,work?q(value+' J',value+' J'):signs[Math.sign(value)+1]);
      var given='|F| = '+f+' N, |s| = '+s+' m, α = '+angle+'°. ';
      var calc=f+' · '+s+' · cos '+angle+'° = '+value+' J.';
      return {id:'d'+i,work:work,angle:angle,f:f,s:s,answer:answer,opts:opts,
        ask:work?q(given+'Lực không đổi sinh công bao nhiêu?',given+'How much work does the constant force do?'):
          q('Hai vectơ chung gốc tạo góc '+angle+'°. Tích vô hướng mang dấu gì?','The vectors share a tail and form an angle of '+angle+'°. What is the sign of their dot product?'),
        why:work?q('Công bằng '+calc,'Work is '+calc):
          angle===90?q('Hai hướng vuông góc nên hình chiếu có độ dài bằng 0.','The vectors are perpendicular, so the projection has zero length.'):
          angle<90?q('Góc nhọn nên hình chiếu cùng hướng với a. Tích dương.','The acute angle gives a projection along a. The product is positive.'):
          q('Góc tù nên hình chiếu ngược hướng với a. Tích âm.','The obtuse angle gives a projection opposite to a. The product is negative.')};
    });
  }
  var GAMES=[
    {name:q('Đoán dấu','Predict the sign'),task:'m10dp-t1',rule:q('Con nhìn từ gốc O theo mũi tên a.','Look from O along arrow a.'),
      cases:make(false,[[45,5,6],[120,6,5],[90,4,7],[150,5,7],[30,6,4],[90,6,5]],[0,2,2,1,1,0])},
    {name:q('Tính công','Find the work'),task:'m10dp-t2',rule:q('A = |F|·|s|·cos α. Lực F và độ dời s dùng hai thang đo riêng.','A = |F|·|s|·cos α. Force F and displacement s use separate scales.'),
      cases:make(true,[[60,8,4],[120,6,5],[90,9,3],[60,10,6],[120,8,7],[90,7,5]],[2,0,0,1,1,2])}
  ];
  function draw(c,done){
    return rays(c.angle,done,c.work,c.f*(c.work?13:22),c.s*(c.work?24:22));
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-dot-product-w', '.m10dp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10dp .wk-seg{flex-wrap:wrap}.m10dp .wk-seg button{min-height:46px;min-width:48px}.m10dp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10dp'), redraw = [];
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
  KL.registerWidget('m10-dot-product/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);

