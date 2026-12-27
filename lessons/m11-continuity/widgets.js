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
  // Schematic graph near x = a, with labelled endpoint heights.
  function art(a,l,r,value=null,side=0,grad=1,variable="x"){
    if(a==='cross'){
      const yc=val=>95-val*l;
      const x0=55+290*(-r)/(value-r);
      let s='<path d="M24 95 H376" stroke="#64748b" stroke-width="2"/>';
      s+='<path d="M55 '+yc(r)+' L345 '+yc(value)+'" stroke="#0369a1" stroke-width="4"/>';
      [[55,r],[345,value]].forEach(([x,v])=>{
        s+='<circle cx="'+x+'" cy="'+yc(v)+'" r="5" fill="#1e40af"/>';
        s+=label(x,205,x===55?'a':'b')+label(x+(x===55?42:-42),yc(v)+(v<0?32:-12),String(v).replace('-','−'));
      });
      if(side)s+='<circle cx="'+x0+'" cy="95" r="7" fill="#c2410c"/>';
      return s+label(200,230,'a < b');
    }
    const levels=[l,r].concat(value===null?[]:[value]);
    const lo=Math.min(...levels),hi=Math.max(...levels);
    const y=v=>hi===lo?95:145-100*(v-lo)/(hi-lo);
    let out='<path d="M200 14 V184" stroke="#64748b" stroke-width="2" stroke-dasharray="6 6"/>';
    function dot(v,solid){
      return '<circle cx="200" cy="'+y(v)+'" r="7" stroke="#1e40af" stroke-width="3" fill="'+(solid?'#1e40af':'white')+'"/>';
    }
    for(const dir of [-1,1]){
      if(side&&dir!==side)continue;
      const v=dir<0?l:r,x=200+dir*162;
      out+='<path d="M'+x+' '+(y(v)-dir*grad*25)+' L200 '+y(v)+'" stroke="'+(dir<0?'#0369a1':'#c2410c')+'" stroke-width="4" fill="none"/>';
    }
    for(const v of new Set(levels)){
      if(side&&v!==(side===-1?l:r)&&v!==value)continue;
      out+=dot(v,v===value)+label(135,y(v)-23,String(v));
    }
    return out+label(200,222,variable+' = '+a);
  }
  var GAMES=[{name:q("So hai đường", "Compare lines"),task:'m11b17-t1',cases:[]},
        {name:q("Đo đoạn ngắn nhất", "Measure the shortest path"),task:'m11b17-t2',cases:[]}];
  const positions=[[0,2,2,1,1,0],[2,0,0,1,1,2]];
  function add(g,ask,choices,why,before,after){
    const cases=GAMES[g].cases, answer=positions[g][cases.length];
    const opts=choices.map(x=>typeof x==='object'?x:q(String(x),String(x)));
    opts.splice(answer,0,opts.shift());
    cases.push({id:'case'+cases.length,answer,opts,ask,why,before,after});
  }
  function draw(c,done){return done?'<g class="found">'+c.after+'</g>':c.before;}
  GAMES[0].name=q('Chẩn đoán','Diagnose');
  GAMES[1].name=q('Lấp lỗ','Fill the hole');
  GAMES[0].rule=q('Đọc hai nhánh và chấm đặc. Chọn tình trạng tại vạch đứt.','Read both branches and the filled dot. Classify the graph at the dashed guide.');
  GAMES[1].rule=q('Chọn giá trị cần gán để hàm liên tục tại lỗ.','Choose a value to make the function continuous at the hole.');
  const card=(...args)=>S.card(art(...args),244);
  const types=[q('Liên tục','Continuous'),q('Sai giá trị','Wrong value'),q('Bước nhảy','Jump')];
  [[1,4,4,4],[2,3,8,3],[3,7,7,2],[4,1,1,5],[5,8,8,8],[6,7,2,2]].forEach(([a,l,r,v])=>{
    const k=l!==r?2:l===v?0:1;
    const s='x = '+a,t=l+(l===r?' = ':' ≠ ')+r+(r===v?' = ':' ≠ ')+v;
    add(0,q(s,s),[types[k],...types.filter((_,i)=>i!==k)],q('Trái, phải, giá trị: '+t,'Left, right, value: '+t),card(a,l,r,v),card(a,l,r,v));
  });
  [[3,5],[2,6],[5,3],[4,7],[7,2],[6,4]].forEach(([a,l])=>{
    const s='f('+a+') = ?',t='f('+a+') = '+l;
    add(1,q(s,s),[l,a,a+l],q(t,t),card(a,l,l),card(a,l,l,l));
  });
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m11-continuity-w', '.m11b17 .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m11b17 .wk-seg{flex-wrap:wrap}.m11b17 .wk-seg button{min-height:46px;min-width:48px}.m11b17 .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m11b17'), redraw = [];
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
  KL.registerWidget('m11-continuity/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


