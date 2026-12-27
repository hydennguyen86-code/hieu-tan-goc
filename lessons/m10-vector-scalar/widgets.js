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
  function label(x,y,t){return S.t(x,y,t,t,{size:24,weight:700,fill:'#163653'});}
  function dot(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="5" fill="#163653"/>';}
  function row(y,n,name){
    var x=200-15*n;
    return label(200,y-30,name)+dot(x,y)+(n?S.arrow(x,y,x+30*n,y,y===84?'#0369a1':'#b45309',6):'');
  }
  function pair(a,b,first,second){
    return row(84,a,first||'a')+(b===null?label(200,182,'?'):row(194,b,second||'b'));
  }
  function triangle(show){
    var s='<path d="M80,190 L200,40 L320,190 Z" fill="#e0f2fe" stroke="#475569" stroke-width="3"/>'+
      label(200,26,'A')+label(55,199,'B')+label(345,199,'C')+label(200,227,'M')+dot(200,190);
    if(show)return s+S.arrow(200,40,200,140,'#0369a1')+S.arrow(200,140,200,190,'#b45309')+label(227,147,'G');
    return s+S.arrow(200,40,80,190,'#0369a1')+S.arrow(200,40,320,190,'#b45309');
  }
  function basis(){
    return '<path d="M60,190 H340 V50 H60 Z" fill="#ecfeff" stroke="#64748b" stroke-dasharray="6 5"/>'+
      S.arrow(60,190,130,190,'#0369a1')+S.arrow(60,190,60,120,'#b45309')+S.arrow(60,190,340,50,'#047857')+
      label(36,200,'O')+label(130,226,'u')+label(34,124,'v')+label(365,56,'P');
  }
  var art={pair:pair,triangle:triangle,basis:basis};
  function fmt(x){return String(x).replace('-','−');}
  function make(reverse,rows,places){
    return rows.map(function(r,i){
      var a=r[0],k=r[1],b=a*k,answer=places[i],v=reverse?k:b;
      var keys=v?[-v,(v>0?1:-1)*(Math.abs(v)+1)]:[a,-a];
      keys.splice(answer,0,v);
      function move(x){
        return x===0?q('Đứng yên','No move'):q(Math.abs(x)+' ô sang '+(x>0?'phải':'trái'),Math.abs(x)+(Math.abs(x)===1?' square ':' squares ')+(x>0?'right':'left'));
      }
      var reason=k===0?q('Nhân với 0 thì gốc và ngọn trùng nhau.','Multiplying by 0 makes the tip meet the tail.'):
        k<0?q('Hai mũi tên ngược hướng.','The arrows point in opposite directions.'):q('Hai mũi tên cùng hướng.','The arrows point the same way.');
      return {id:'k'+i,a:a,b:b,k:k,reverse:reverse,answer:answer,opts:keys.map(x=>reverse?q(fmt(x),fmt(x)):move(x)),
        ask:reverse?q('Biết b = ka. Hệ số k bằng bao nhiêu?','Given b = ka, what is k?'):
          q('Mỗi ô là một đơn vị. Vectơ a đi '+move(a).vi+'. Nhân a với '+fmt(k)+' thì đi thế nào?','Vector a moves '+move(a).en+'. What move does multiplying a by '+fmt(k)+' give?'),
        why:q(reason.vi+' |b| = '+Math.abs(b)+', k = '+fmt(k)+'.',reason.en+' |b| = '+Math.abs(b)+', k = '+fmt(k)+'.')};
    });
  }
  var GAMES=[
    {name:q('Đổi bước đi','Scale a move'),task:'m10vk-t1',rule:q('Con nhìn hướng và độ dài của a.','Look at the direction and length of a.'),
      cases:make(false,[[3,2],[-2,3],[4,-2],[-3,-3],[5,0],[2,-4]],[0,2,2,1,1,0])},
    {name:q('Tìm hệ số','Find the multiplier'),task:'m10vk-t2',rule:q('Hai mũi tên dùng cùng tỉ lệ.','Both arrows use the same scale.'),
      cases:make(true,[[2,-3],[3,3],[-4,2],[5,-1],[-2,-4],[3,0]],[2,0,0,1,1,2])}
  ];
  function draw(c,done){
    var first='|a| = '+Math.abs(c.a);
    if(!done)return pair(c.a,c.reverse?c.b:null,first,'|b| = '+Math.abs(c.b));
    return row(84,c.a,first)+'<g class="found">'+row(194,c.b,'b = '+fmt(c.k)+'a')+'</g>';
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-vector-scalar-w', '.m10vk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10vk .wk-seg{flex-wrap:wrap}.m10vk .wk-seg button{min-height:46px;min-width:48px}.m10vk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10vk'), redraw = [];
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
  KL.registerWidget('m10-vector-scalar/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);

