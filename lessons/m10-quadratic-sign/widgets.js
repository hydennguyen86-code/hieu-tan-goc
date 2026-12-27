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
  var S=KL.svg, NEED=4;
  function label(x,y,s){return S.t(x,y,String(s),String(s),{size:22,weight:700});}
  function line(x,y,u,v,color,width){
    return '<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+(color||'#334155')+'" stroke-width="'+(width||2)+'"/>';
  }
  function dot(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="6" fill="#be123c"/>';}
  // Grid: x = -3..3, y = -4..4. Labels stay outside the plot.
  function graph(a,b,c,title){
    var s=label(200,28,title), X=x=>200+44*x, Y=y=>136-20*y;
    for(var i=-4;i<=4;i++){
      if(Math.abs(i)<=3)s+=line(X(i),56,X(i),216,i?'#cbd5e1':'#334155')+label(X(i),243,i);
      s+=line(68,Y(i),332,Y(i),i?'#cbd5e1':'#334155');
      if(i%2===0)s+=label(25,Y(i)+7,i);
    }
    s+=label(365,143,'x')+label(25,30,'y');
    var d='',pen=false;
    for(var j=-120;j<=120;j++){
      var x=j/40,y=a*x*x+b*x+c;
      if(Math.abs(y)>4.000001){pen=false;continue;}
      d+=(pen?' L':'M')+X(x).toFixed(2)+' '+Y(y).toFixed(3);
      pen=true;
    }
    return s+'<path d="'+d+'" fill="none" stroke="#0369a1" stroke-width="4"/>';
  }
  function flow(rows){
    return rows.map(function(r,i){
      var y=46+i*82;
      return label(200,y,r)+(i===rows.length-1?'':S.arrow(200,y+14,200,y+51,'#0f766e'));
    }).join('');
  }
  var art={graph:graph,flow:flow,line:line,dot:dot,label:label};
  var names=[q('Đọc dấu','Read the sign'),q('Chọn miền','Choose a region')];
  var rules=[q('Con so sánh điểm trên parabol với trục hoành.','Compare the point on the parabola with the horizontal axis.'),
    q('Xét hai nghiệm phân biệt. Hai miền ngoài không gồm nghiệm.','Use two distinct roots. The outer intervals exclude both roots.')];
  function make(g,i){
    var a=i%2?-1:1,r=i<2?1:2,x=[0,1,-2,0,1,-2][i],k=r*r;
    if(!g&&i===5){r=1;k=1;y=a*(x*x-k);}
    var f=a>0?'x² − '+k:k+' − x²',y=a*(x*x-k);
    if(!g){
      var opts=['< 0','= 0','> 0'],v=opts.splice(Math.sign(y)+1,1)[0];
      return {ask:q('Tại x = '+x+', f(x) có dấu gì?','What is the sign of f(x) at x = '+x+'?'),
        before:flow(['f(x) = '+f,'x = '+x,'f(x) ? 0']),after:graph(a,0,-a*k,'f('+x+') = '+y)+(Math.abs(y)<=4?dot(200+44*x,136-20*y):''),
        value:v,slips:opts,why:q('Thay x vào, con được tung độ '+y+'.','Substitution gives height '+y+'.')};
    }
    var n=i+1,m=n+3,pos=i%3===0,inside=pos===(a<0);
    var expr=(a<0?'−':'')+'(x − '+n+')(x − '+m+')'+(pos?' > 0':' < 0');
    var mid=q('Giữa hai nghiệm','Between roots'),out=q('Hai khoảng ngoài','Both outer intervals');
    return {ask:q('Miền nào thỏa bất phương trình?','Which region satisfies the inequality?'),before:flow([expr,'?']),
      after:flow([expr,'x₁ = '+n+'; x₂ = '+m,a<0?'−   0   +   0   −':'+   0   −   0   +']),
      value:inside?mid:out,slips:[inside?out:mid,q('Chỉ hai nghiệm','Only the roots')],
      why:q('Giữa hai nghiệm, hai thừa số trong ngoặc trái dấu. Hệ số ngoài là '+a+'.','Between the roots the factors have opposite signs. The leading coefficient is '+a+'.')};
  }
  var keys=[[0,2,2,1,1,0],[2,0,0,1,1,2]];
  var GAMES=names.map(function(name,g){
    return {task:'m10qs-t'+(g+1),name:name,rule:rules[g],cases:keys[g].map(function(k,i){
      var c=make(g,i), opts=c.slips.slice();
      opts.splice(k,0,c.value);
      return {id:'case'+i,answer:k,ask:c.ask,why:c.why,before:c.before,after:c.after,
        opts:opts.map(v=>typeof v==='object'?v:q(String(v),String(v)))};
    })};
  });
  function draw(c,done){return done?'<g class="found">'+c.after+'</g>':c.before;}
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-quadratic-sign-w', '.m10qs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10qs .wk-seg{flex-wrap:wrap}.m10qs .wk-seg button{min-height:46px;min-width:48px}.m10qs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10qs'), redraw = [];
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
    var pic = KL.svg.create(400, 264, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
  KL.registerWidget('m10-quadratic-sign/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);




