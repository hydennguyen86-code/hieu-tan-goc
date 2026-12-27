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
  function grid(points, edges, guides) {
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

    return s+labels;
  }
  var NEED=4;
  function make(mode,rows,places){
    var labels=mode?[q('AB dài hơn','AB is longer'),q('CD dài hơn','CD is longer'),q('Dài bằng nhau','Equal lengths')]:
      [q('Cùng hướng','Same direction'),q('Ngược hướng','Opposite directions'),q('Khác phương','Not parallel')];
    return rows.map(function(r,i){
      var a=r[0],b=r[1],u=a[0]*a[0]+a[1]*a[1],v=b[0]*b[0]+b[1]*b[1];
      var key=mode?(u===v?2:u>v?0:1):(a[0]*b[1]!==a[1]*b[0]?2:a[0]*b[0]+a[1]*b[1]>0?0:1);
      var opts=labels.slice(), answer=places[i];
      opts.splice(answer,0,opts.splice(key,1)[0]);
      var reason=mode?q('Bình phương độ dài AB và CD lần lượt là '+u+' và '+v+' (đơn vị ô vuông).','The squared lengths of AB and CD are '+u+' and '+v+' in grid units squared.'):
        [q('Hai giá song song, hai mũi tên chỉ cùng chiều.','The lines are parallel and the arrows point the same way.'),
         q('Hai giá song song nhưng hai mũi tên chỉ về hai phía ngược nhau.','The lines are parallel but the arrows point opposite ways.'),
         q('Kéo dài hai đường thẳng qua hai mũi tên, con sẽ thấy chúng cắt nhau.','Extend both lines through the arrows and they meet.')][key];
      return {id:'g'+mode+i,a:a,b:b,answer:answer,opts:opts,why:reason,
        ask:mode?q('So độ dài AB và CD, con thấy gì?','How do the lengths of AB and CD compare?'):q('Hai vectơ AB và CD có hướng thế nào?','How do vectors AB and CD point?')};
    });
  }
  var GAMES=[
    {name:q('So hướng','Compare directions'),task:'m10ve-t1',rule:q('Con nhìn độ nghiêng rồi nhìn đầu mũi tên.','Check the slope, then the arrowheads.'),
      cases:make(0,[[[3,1],[-3,-1]],[[2,2],[3,1]],[[4,0],[3,0]],[[2,1],[4,2]],[[3,2],[3,-2]],[[4,-2],[-2,1]]],[0,2,2,1,1,0])},
    {name:q('So độ dài','Compare lengths'),task:'m10ve-t2',rule:q('Cạnh mỗi ô vuông dài một đơn vị.','Each grid square has side length one.'),
      cases:make(1,[[[4,1],[3,2]],[[3,2],[-3,2]],[[2,1],[4,0]],[[3,0],[2,2]],[[2,2],[3,1]],[[4,-1],[4,1]]],[2,0,0,1,1,2])}
  ];
  function draw(c,done){
    var a=c.a,b=c.b, ax=0,bx=b[0]>0?6:10;
    var p={A:[ax,4,-Math.sign(a[0])],B:[ax+a[0],4+a[1],Math.sign(a[0])],
      C:[bx,2,-Math.sign(b[0])],D:[bx+b[0],2+b[1],Math.sign(b[0])]};
    var g=[];
    if(done){
      p._E=[p.B[0],4];p._F=[p.D[0],2];
      if(a[1])g.push(['A','_E'],['_E','B']);
      if(b[1])g.push(['C','_F'],['_F','D']);
    }
    var drawing=grid(p,['AB','CD'],g);
    if(!done)return drawing;
    // Mark the two tips after the prediction, even for horizontal arrows.
    return drawing+'<g class="found">'+[p.B,p.D].map(function(t){
      return '<circle cx="'+(50+30*t[0])+'" cy="'+(212-30*t[1])+'" r="10" fill="none" stroke="#0f766e" stroke-width="2"/>';
    }).join('')+'</g>';
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-vectors-w', '.m10ve .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10ve .wk-seg{flex-wrap:wrap}.m10ve .wk-seg button{min-height:46px;min-width:48px}.m10ve .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10ve'), redraw = [];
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
  KL.registerWidget('m10-vectors/grid',mount);
})(typeof window !== 'undefined' ? window : globalThis);
