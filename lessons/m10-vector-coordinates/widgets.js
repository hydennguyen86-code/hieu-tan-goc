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
  function fmt(x){return String(x).replace('-','−');}
  function pair(p){return '('+fmt(p[0])+'; '+fmt(p[1])+')';}
  function plot(points,edges,lines){
    var x=p=>50+30*p[0],y=p=>212-30*p[1],s='';
    function line(a,b,guide){
      return '<line x1="'+x(a)+'" y1="'+y(a)+'" x2="'+x(b)+'" y2="'+y(b)+'" stroke="'+(guide?'#475569':'#cbd5e1')+'" stroke-width="'+(guide?2:1)+'"'+(guide?' stroke-dasharray="5 4"':'')+'/>';
    }
    for(var i=0;i<=10;i++)s+=line([i,0],[i,6]);
    for(var j=0;j<=6;j++)s+=line([0,j],[10,j]);
    var names='';
    Object.keys(points).forEach(function(k){
      var p=points[k],u=x(p),v=y(p);
      if(k[0]==='_')return;
      var a=u+26*(p[2]===undefined?(p[0]<5?-1:1):p[2]),b=v+26*(p[3]||0);
      s+='<rect x="'+(a-16)+'" y="'+(b-19)+'" width="32" height="38" rx="5" fill="#f8fafc"/>';
      names+=S.t(a,b+7,k,k,{size:23,weight:800,fill:'#163653'});
      s+='<circle cx="'+u+'" cy="'+v+'" r="4" fill="#163653"/>';
    });
    (lines||[]).forEach(k=>{s+=line(points[k[0]],points[k[1]],true);});
    edges.forEach(function(k,i){
      var a=points[k[0]],b=points[k[1]];
      s+=S.arrow(x(a),y(a),x(b),y(b),['#0369a1','#b45309','#047857'][i],5);
    });
    return s+names;
  }
  var art={plot:plot};
  function make(mid,rows,places){
    return rows.map(function(r,i){
      var a=r.slice(0,2),b=r.slice(2),delta=b.map((n,j)=>n-a[j]),sum=b.map((n,j)=>n+a[j]);
      var right=mid?sum.map(n=>n/2):delta,opts=mid?[delta.map(n=>n/2),sum]:[delta.map(n=>-n),b];
      if(i%2)opts.reverse();
      var answer=places[i];opts.splice(answer,0,right);
      var given='A'+pair(a)+', B'+pair(b)+'. ';
      return {id:'p'+i,a:a,b:b,mid:mid,right:right,answer:answer,opts:opts.map(p=>q(pair(p),pair(p))),
        ask:mid?q(given+'Trung điểm M ở đâu?',given+'Where is midpoint M?'):q(given+'Vectơ AB có toạ độ nào?',given+'What are the coordinates of vector AB?'),
        why:mid?q('Lấy trung bình từng cặp toạ độ, con được M'+pair(right)+'.','Average each coordinate to get M'+pair(right)+'.'):
          q('Lấy toạ độ B trừ toạ độ A, con được AB = '+pair(right)+'.','Subtract the coordinates of A from those of B to get AB = '+pair(right)+'.')};
    });
  }
  var GAMES=[
    {name:q('Ra lệnh bay','Give a flight command'),task:'m10vc-t1',rule:q('Mỗi ô là một đơn vị. Sang phải tăng x, đi lên tăng y.','Each square is one unit. Right increases x and up increases y.'),
      cases:make(false,[[1,1,6,4],[8,2,3,5],[2,5,9,1],[7,6,2,2],[4,2,4,6],[9,4,1,4]],[0,2,2,1,1,0])},
    {name:q('Hẹn ở giữa','Meet halfway'),task:'m10vc-t2',rule:q('Tìm điểm nằm giữa và cách đều A, B.','Find a point between A and B at equal distances from both.'),
      cases:make(true,[[1,1,9,5],[10,2,2,6],[1,6,7,2],[9,5,3,1],[4,1,4,5],[8,4,2,4]],[2,0,0,1,1,2])}
  ];
  function draw(c,done){
    var p={O:[0,0],A:c.a,B:c.b};
    if(!done)return plot(p,[]);
    if(c.mid)p.M=c.right.concat(c.a[0]===c.b[0]?[1,0]:[0,-1.6]);
    else p._=[c.b[0],c.a[1]];
    return '<g class="found">'+plot(p,c.mid?['AM','MB']:['AB'],c.mid?[]:['A_','_B'])+'</g>';
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-vector-coordinates-w', '.m10vc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10vc .wk-seg{flex-wrap:wrap}.m10vc .wk-seg button{min-height:46px;min-width:48px}.m10vc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10vc'), redraw = [];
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
  KL.registerWidget('m10-vector-coordinates/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);

