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
  function art(names,faces=[],highlight=[],dots='',extra=[]){
    // Apex and triangular base. The rear edge is hidden behind the two front faces.
    const pts=[[168,48,-6,-22],[51,156,-27,6],[199,199,0,32],[346,141,27,6]];
    const point=c=>pts[names.indexOf(c)];
    const path=s=>'M'+[...s].map(c=>point(c).slice(0,2).join(' ')).join(' L');
    let out='';
    faces.forEach((s,i)=>{
      out+='<path d="'+path(s)+' Z" fill="'+(i?'#f59e0b':'#0ea5e9')+'" fill-opacity=".25"/>';
    });
    const edge=(s,color,w,dash)=>'<path d="'+path(s)+'" fill="none" stroke="'+color+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="8 6"':'')+'/>';
    const rear=names[1]+names[3];
    for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
      const s=names[i]+names[j];
      out+=edge(s,'#334155',3,s===rear);
    }
    extra.forEach(s=>{out+=edge(s,'#2563eb',3,true);});
    highlight.forEach(s=>{out+=edge(s,'#c2410c',6,s===rear||s===rear[1]+rear[0]);});
    pts.forEach(([x,y,dx,dy],i)=>{
      const on=dots.includes(names[i]);
      out+='<circle cx="'+x+'" cy="'+y+'" r="'+(on?7:4)+'" fill="'+(on?'#c2410c':'#173454')+'"/>';
      out+=label(x+dx,y+dy,names[i]);
    });
    return out;
  }
  var GAMES=[{name:q("So hai đường", "Compare lines"),task:'m11b10-t1',cases:[]},
        {name:q("Đo đoạn ngắn nhất", "Measure the shortest path"),task:'m11b10-t2',cases:[]}];
  const positions=[[0,2,2,1,1,0],[2,0,0,1,1,2]];
  function add(g,ask,choices,why,before,after){
    const cases=GAMES[g].cases, answer=positions[g][cases.length];
    const opts=choices.map(x=>typeof x==='object'?x:q(String(x),String(x)));
    opts.splice(answer,0,opts.shift());
    cases.push({id:'case'+cases.length,answer,opts,ask,why,before,after});
  }
  function draw(c,done){return done?'<g class="found">'+c.after+'</g>':c.before;}
  GAMES[0].name=q('Tìm cạnh chung','Find the shared edge');
  GAMES[1].name=q('Tìm điểm gặp','Find the intersection');
  GAMES[0].rule=q('Trong tứ diện, chọn giao tuyến của hai mặt phẳng đã cho.','In the tetrahedron, choose the line where the given planes meet.');
  GAMES[1].rule=q('Chọn giao điểm của đường thẳng với mặt phẳng trong tứ diện.','Choose the point where the line meets the plane in the tetrahedron.');
  const names='SABC';
  const card=(...a)=>S.card(art(names,...a),244);
  ['SA','BC','AB','SC','SB','AC'].forEach((pair,i)=>{
    const [u,v]=[...names].filter(x=>!pair.includes(x));
    const a=pair+u,b=pair+v;
    const t='('+a+') ∩ ('+b+')';
    const why=pair[0]+', '+pair[1];
    add(0,q(t,t),[pair,pair[0]+u,pair[1]+v],q('Hai điểm chung là '+why+'.','The common points are '+why+'.'),card([a,b]),card([a,b],[pair],pair));
  });
  ['SB','CA','AS','BC','AC','CS'].forEach(line=>{
    const plane=names.replace(line[0],'');
    const t=line+' ∩ ('+plane+')';
    const p=line[1],other=plane.replace(p,'')[0];
    add(1,q(t,t),[p,line[0],other],q(p+' thuộc cả đường và mặt.',p+' lies on both the line and the plane.'),card([plane],[line]),card([plane],[line],p));
  });
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m11-incidence-w', '.m11b10 .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m11b10 .wk-seg{flex-wrap:wrap}.m11b10 .wk-seg button{min-height:46px;min-width:48px}.m11b10 .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m11b10'), redraw = [];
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
  KL.registerWidget('m11-incidence/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


