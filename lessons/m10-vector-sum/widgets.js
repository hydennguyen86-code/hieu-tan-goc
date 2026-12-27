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

  // Grid coordinates increase to the right and upwards. Labels sit outside the strokes.
  function grid(points, edges, guides, result) {
    var s = '', x = n => 50 + n * 30, y = n => 212 - n * 30;
    function line(a,b,color,width,dash) {
      return '<line x1="'+x(a[0])+'" y1="'+y(a[1])+'" x2="'+x(b[0])+'" y2="'+y(b[1])+'" stroke="'+color+'" stroke-width="'+width+'"'+(dash?' stroke-dasharray="6 5"':'')+'/>';
    }
    for (var i=0;i<=10;i++) s+=line([i,0],[i,6],'#cbd5e1',1);
    for (var j=0;j<=6;j++) s+=line([0,j],[10,j],'#cbd5e1',1);
    (guides||[]).forEach(function(pair){s+=line(points[pair[0]],points[pair[1]],'#475569',2,true);});
    var labels='';
    Object.keys(points).forEach(function(k){
      var p=points[k], cx=x(p[0]), cy=y(p[1]), dx=p[2]===undefined?(p[0]<5?-1:1):p[2];
      var lx=cx+dx*26, ly=cy+(p[3]||0)*26;
      if(k[0]!=='_'){
        s+='<rect x="'+(lx-16)+'" y="'+(ly-19)+'" width="32" height="38" rx="6" fill="#f8fafc"/>';
        labels+=KL.svg.t(lx,ly+6,k,k,{size:23,weight:800,fill:'#173454'});
      }
      s+='<circle cx="'+cx+'" cy="'+cy+'" r="4.5" fill="#172554"/>';
    });
    function vector(pair,i){
      var a=points[pair[0]], b=points[pair[1]];
      return KL.svg.arrow(x(a[0]),y(a[1]),x(b[0]),y(b[1]),['#0369a1','#b45309','#7c3aed','#047857'][i],5);
    }
    s+=edges.map(vector).join('');
    if(result)s+='<g class="found">'+result.map(pair=>vector(pair,3)).join('')+'</g>';
    return s+labels;
  }
  var NEED=4;
  var compass=[q('Trên bên phải','Upper right'),q('Trên bên trái','Upper left'),q('Dưới bên trái','Lower left'),q('Dưới bên phải','Lower right')];
  function make(diff,rows,places){
    return rows.map(function(r,i){
      var x=r[0],y=r[1],reverse=r[2],dx=diff?(reverse?-x:x):x,dy=diff?(reverse?y:-y):y;
      var key=dx>0?(dy>0?0:3):(dy>0?1:2);
      var offsets=[[1,3],[2,1],[3,2],[1,2],[3,1],[2,3]][i];
      var keys=offsets.map(n=>(key+n)%4),answer=places[i];
      keys.splice(answer,0,key);
      var first=reverse?'OB':'OA',second=reverse?'OA':'OB',link=reverse?'AB':'BA';
      var expr=first+(diff?' − ':' + ')+second;
      return {id:'g'+Number(diff)+i,points:{O:[5,3,-Math.sign(x)],A:[5+x,3,Math.sign(x)],B:[5,3+y,-Math.sign(x)]},
        result:diff?link:'OC',answer:answer,opts:keys.map(k=>compass[k]),
        ask:q('Vectơ '+expr+' chỉ về phía nào?','Which way does vector '+expr+' point?'),
        why:diff?q('Từ ngọn của '+second+' đi đến ngọn của '+first+'. Con được vectơ '+link+'.','Draw from the tip of '+second+' to the tip of '+first+'. This gives vector '+link+'.'):
          q('Từ A, đi tiếp theo vectơ OB thì tới C. Vectơ OC nối điểm xuất phát với điểm đến.','From A, follow a copy of OB to reach C. Vector OC joins the start to the finish.')};
    });
  }
  var GAMES=[
    {name:q('Đoán hướng tổng','Predict the sum'),task:'m10vs-t1',rule:q('Con thử đi cả hai chặng liên tiếp.','Imagine making both moves in turn.'),
      cases:make(false,[[3,2],[-4,2],[2,-3],[-3,-2],[4,3],[-2,3]],[0,2,2,1,1,0])},
    {name:q('Đoán hướng hiệu','Predict the difference'),task:'m10vs-t2',rule:q('Con thử đảo chiều chặng phải trừ rồi cộng.','Try reversing the move being subtracted, then add.'),
      cases:make(true,[[4,2,true],[3,-3,false],[-3,2,false],[-4,-2,true],[2,3,false],[-2,2,true]],[2,0,0,1,1,2])}
  ];
  function draw(c,done){
    var p=Object.assign({},c.points),guides=[];
    if(done&&c.result==='OC'){
      p.C=[p.A[0],p.B[1],p.A[2]];
      guides=['AC','BC'];
    }
    return grid(p,['OA','OB'],guides,done?[c.result]:null);
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-vector-sum-w', '.m10vs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10vs .wk-seg{flex-wrap:wrap}.m10vs .wk-seg button{min-height:46px;min-width:48px}.m10vs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10vs'), redraw = [];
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

  mount.model={GAMES:GAMES, NEED:NEED, grid:grid, marks:marks};
  KL.registerWidget('m10-vector-sum/grid',mount);
})(typeof window !== 'undefined' ? window : globalThis);
