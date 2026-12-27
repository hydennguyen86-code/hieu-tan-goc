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
  function art(n,m,caption,mode='normal'){
    if(n===0){
      let tree='';
      for(let i=0;i<m;i++){
        const y=110+(i-(m-1)/2)*65;
        tree+='<path d="M36 110 L130 '+y+'" stroke="#0369a1" stroke-width="3"/>';
        let j=0;
        for(let k=0;k<m;k++)if(k!==i){
          const Y=y+(j++-(m-2)/2)*30;
          tree+='<path d="M180 '+y+' L286 '+Y+'" stroke="#047857" stroke-width="3"/>'+label(330,Y+8,''+(i+1)+(k+1));
        }
        tree+='<circle cx="155" cy="'+y+'" r="23" fill="#dbeafe"/>'+label(155,y+8,String(i+1));
      }
      return tree+label(200,231,caption);
    }
    let out='';
    const cols=Math.min(n,7),rows=Math.ceil(n/cols);
    for(let i=0;i<n;i++){
      const row=Math.floor(i/cols),col=i%cols;
      const x=200+(col-(Math.min(cols,n-row*cols)-1)/2)*53,y=105+(row-(rows-1)/2)*82;
      const mark=i<m;
      out+='<rect x="'+(x-23)+'" y="'+(y-35)+'" width="46" height="70" rx="8" fill="'+(mark?'#fed7aa':'#bfdbfe')+'" stroke="#334155" stroke-width="2"/>';
      out+=mark?'<circle cx="'+x+'" cy="'+(y-16)+'" r="8" fill="#9a3412"/>':'<rect x="'+(x-8)+'" y="'+(y-24)+'" width="16" height="16" fill="#1e40af"/>';
      out+=label(x,y+22,String(i+1));
      if(mode==='yes'&&mark||mode==='no'&&!mark)out+='<path d="M'+(x-17)+' '+(y+39)+'h34" stroke="#047857" stroke-width="5"/>';
    }
    return out+label(200,231,caption);
  }
  var GAMES=[{name:q("So hai đường", "Compare lines"),task:'m10pp-t1',cases:[]},
        {name:q("Đo đoạn ngắn nhất", "Measure the shortest path"),task:'m10pp-t2',cases:[]}];
  const positions=[[0,2,2,1,1,0],[2,0,0,1,1,2]];
  function add(g,ask,choices,why,before,after){
    const cases=GAMES[g].cases, answer=positions[g][cases.length];
    const opts=choices.map(x=>typeof x==='object'?x:q(String(x),String(x)));
    opts.splice(answer,0,opts.shift());
    cases.push({id:'case'+cases.length,answer,opts,ask,why,before,after});
  }
  function draw(c,done){return done?'<g class="found">'+c.after+'</g>':c.before;}
  GAMES[0].name=q('Chọn cặp','Pick a pair');
  GAMES[1].name=q('Ít nhất một','At least one');
  GAMES[0].rule=q('Giả sử rút đều hai thẻ cùng lúc. Tìm xác suất cả hai có chấm tròn.','Suppose you draw two cards together uniformly. Find the probability of two dots.');
  GAMES[1].rule=q('Giả sử rút đều hai thẻ cùng lúc. Tìm xác suất có ít nhất một chấm tròn.','Suppose you draw two cards together uniformly. Find the probability of at least one dot.');
  const pairs=x=>x*(x-1)/2;
  [[[5,3],[6,2],[7,4],[8,3],[9,5],[10,4]],[[5,2],[6,3],[7,2],[8,3],[9,3],[10,5]]].forEach((rows,g)=>rows.forEach(([n,m])=>{
    const d=pairs(n),a=g?d-pairs(n-m):pairs(m);
    const ask=q(n+' thẻ, '+m+' thẻ có chấm tròn.',n+' cards, '+m+' with dots.');
    const t=(g?d+' − C('+(n-m)+'; 2)':'C('+m+'; 2)')+' = '+a;
    add(g,ask,[a+'/'+d,(d-a)+'/'+d,m+'/'+n],q(t+' cặp thuận lợi.',t+' favourable pairs.'),S.card(art(n,m,'?'),244),S.card(art(n,m,a+'/'+d,g?'no':'yes'),244));
  }));
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-probability-practice-w', '.m10pp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10pp .wk-seg{flex-wrap:wrap}.m10pp .wk-seg button{min-height:46px;min-width:48px}.m10pp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10pp'), redraw = [];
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
  KL.registerWidget('m10-probability-practice/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


