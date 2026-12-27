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
  function art(names='ABCDEFGH',lines=[],faces=[],dots=''){
    // Lower face, then corresponding upper face. The three edges at D are hidden.
    const coords=[[73,193,-26,6],[248,193,0,32],[325,146,27,6],[150,146,-6,34],
      [73,93,-26,6],[248,93,0,-23],[325,46,27,6],[150,46,0,-20]];
    const path=s=>'M'+[...s].map(c=>coords[names.indexOf(c)].slice(0,2).join(' ')).join(' L');
    let out='';
    faces.forEach((s,i)=>{out+='<path d="'+path(s)+' Z" fill="'+(i?'#f59e0b':'#0ea5e9')+'" fill-opacity=".24"/>';});
    const edges=['01','12','23','30','45','56','67','74','04','15','26','37'].map(e=>names[e[0]]+names[e[1]]);
    function stroke(s,color,w){
      const hidden=edges.some(e=>e.includes(names[3])&&(s===e||s===e[1]+e[0]));
      out+='<path d="'+path(s)+'" fill="none" stroke="'+color+'" stroke-width="'+w+'"'+(hidden?' stroke-dasharray="7 5"':'')+'/>';
    }
    edges.forEach(s=>stroke(s,'#475569',2.5));
    lines.forEach((s,i)=>stroke(s,['#c2410c','#1d4ed8','#047857'][i%3],5));
    coords.forEach(([x,y,dx,dy],i)=>{
      if(dots.includes(names[i]))out+='<circle cx="'+x+'" cy="'+y+'" r="6" fill="#be123c"/>';
      out+=label(x+dx,y+dy,names[i]);
    });
    if(names==='ABCDEFGH'&&dots==='!'){
      const band='M73 143 L248 143 L325 96 L150 96 Z';
      out+='<path d="'+band+'" stroke="#047857" stroke-width="3" fill="#34d399" fill-opacity=".26"/>';
    }
    return out;
  }
  var GAMES=[{name:q("So hai đường", "Compare lines"),task:'m11b13-t1',cases:[]},
        {name:q("Đo đoạn ngắn nhất", "Measure the shortest path"),task:'m11b13-t2',cases:[]}];
  const positions=[[0,2,2,1,1,0],[2,0,0,1,1,2]];
  function add(g,ask,choices,why,before,after){
    const cases=GAMES[g].cases, answer=positions[g][cases.length];
    const opts=choices.map(x=>typeof x==='object'?x:q(String(x),String(x)));
    opts.splice(answer,0,opts.shift());
    cases.push({id:'case'+cases.length,answer,opts,ask,why,before,after});
  }
  function draw(c,done){return done?'<g class="found">'+c.after+'</g>':c.before;}
  GAMES[0].name=q('Mặt đối diện','Opposite planes');
  GAMES[1].name=q('Chọn cặp đường','Choose a pair');
  GAMES[0].rule=q('Chọn mặt phẳng song song với mặt tô xanh trong hình hộp.','Choose the plane parallel to the shaded face of the box.');
  GAMES[1].rule=q('Chọn hai cạnh cắt nhau có đường chứa chúng cùng song song với mặt xanh.','Choose two meeting edges whose lines are both parallel to the blue plane.');
  const fs=['ABCD','EFGH','ABFE','CDHG','ADHE','BCGF'];
  const plane=f=>'('+f.slice(0,3)+')';
  const card=(faces,lines=[])=>S.card(art('ABCDEFGH',lines,faces),244);
  fs.forEach((f,i)=>{
    const g=fs[i^1],h=fs[(i+2)%6],j=fs[(i+4)%6];
    const s=plane(f)+' ∥ ?';
    add(0,q(s,s),[g,h,j].map(plane),q('Hai mặt đối không chung điểm.','Opposite faces share no point.'),card([f]),card([f,g]));
    const [x,y,z,w]=g,ab=x+y,bc=y+z,cd=z+w;
    const pair=(a,b)=>a+', '+b;
    const ask=plane(f);
    add(1,q(ask,ask),[pair(ab,bc),pair(ab,cd),pair(ab,x+f[0])],q('Hai cạnh gặp ở '+y+' trên mặt đối.', 'The two edges meet at '+y+' on the opposite face.'),card([f]),card([f],[ab,bc]));
  });
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m11-parallel-planes-w', '.m11b13 .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m11b13 .wk-seg{flex-wrap:wrap}.m11b13 .wk-seg button{min-height:46px;min-width:48px}.m11b13 .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m11b13'), redraw = [];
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
  KL.registerWidget('m11-parallel-planes/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


