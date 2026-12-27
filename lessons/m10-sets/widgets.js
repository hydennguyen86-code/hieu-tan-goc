/* HTG · Khung điều khiển và marks theo p8-bike-gears.widgets.js (mẫu nội bộ 26/12/2026). */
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

  var NEED = 4;
  function opts(values) {return values.map(function(v){return q(String(v),String(v));});}
  function vennCase(r,i) {
    var parts=r.slice(0,3), values=r.slice(3), total=parts.reduce(function(a,b){return a+b;},0);
    return {id:'v'+i,parts:parts,opts:opts(values),answer:values.indexOf(total),
      ask:q('Giả sử chỉ học vẽ có '+r[0]+' bạn, học cả hai có '+r[1]+' bạn, chỉ học đàn có '+r[2]+' bạn.',
        'Suppose '+r[0]+' take art only, '+r[1]+' take both and '+r[2]+' take music only.'),
      why:q('Mỗi bạn đứng ở một vùng. Cộng ba vùng được '+parts.join(' + ')+' = '+total+' bạn.',
        'Each student is in one region. Adding the three gives '+parts.join(' + ')+' = '+total+' students.')};
  }
  function endCase(r,i) {
    var a=r[0],b=r[1],left=r[2],right=r[3],values=r.slice(4),interval=(left?'[':'(')+a+'; '+b+(right?']':')');
    var answer=values.findIndex(function(x){return (x>a||left&&x===a)&&(x<b||right&&x===b);});
    var condition=a+(left?' ≤ ':' < ')+'x'+(right?' ≤ ':' < ')+b;
    return {id:'i'+i,bounds:r.slice(0,4),opts:opts(values),answer:answer,
      ask:q('Chọn x thỏa '+condition+'.','Choose x satisfying '+condition+'.'),
      why:q('Ta được '+interval+'. '+values[answer]+' thỏa cả hai dấu. Chấm đặc lấy đầu mút, vòng tròn rỗng bỏ đầu mút.',
        'This gives '+interval+'. '+values[answer]+' passes both tests. Filled dots include endpoints, open circles exclude them.')};
  }
  var GAMES=[
    {id:'venn',task:'m10st-t1',name:q('Có mấy bạn?', 'How many students?'),
      rule:q('Có bao nhiêu bạn học ít nhất một môn? Mỗi chấm là một bạn.', 'How many take at least one class? Each dot is one student.'),
      cases:[[2,3,4,9,12,6],[4,2,2,6,10,8],[3,4,2,13,5,9],[4,3,3,7,10,13],[2,2,3,9,7,5],[3,1,4,8,7,9]].map(vennCase)},
    {id:'interval',task:'m10st-t2',name:q('Lấy số nào?', 'Which number fits?'),
      rule:q('Con so từng số với hai đầu mút rồi chọn một số.', 'Compare each number with the two endpoints and pick one.'),
      cases:[[3,8,1,0,8,2,3],[5,10,0,1,10,5,11],[8,14,0,0,11,14,8],[12,16,1,1,11,16,17],[15,20,0,1,15,20,21],[22,28,1,0,29,28,22]].map(endCase)}
  ];
  function label(x,y,v,en){return KL.svg.t(x,y,String(v),en||String(v),{size:23,weight:700,fill:'#17365a'});}
  function rings(y) {
    return [140,260].map(function(x,i){return '<circle cx="'+x+'" cy="'+y+'" r="96" fill="'+(i?'#fbbf24':'#22d3ee')+'" fill-opacity="0.20" stroke="'+(i?'#92400e':'#0369a1')+'" stroke-width="3"/>';}).join('');
  }
  function draw(c,done) {
    var s='';
    if(c.parts){
      s=rings(147)+label(65,28,'Vẽ','Art')+label(335,28,'Đàn','Music');
      c.parts.forEach(function(n,i){
        for(var j=0;j<n;j++)s+='<circle class="member" cx="'+(100+100*i)+'" cy="'+(147+26*(j-(n-1)/2))+'" r="9" fill="#164e63"/>';
      });
      if(done)s+='<g class="found">'+label(200,42,c.opts[c.answer].vi)+'</g>';
    } else {
      var a=c.bounds[0],b=c.bounds[1];
      s=KL.svg.arrow(18,123,382,123);
      if(done)s+='<g class="found"><path d="M90,123 H310" stroke="#0f766e" stroke-width="9"/></g>';
      [a,b].forEach(function(n,i){
        var x=90+i*220;
        s+=label(x,177,n)+(done?'<circle cx="'+x+'" cy="123" r="10" fill="'+(c.bounds[i+2]?'#0f766e':'#fff')+'" stroke="#0f766e" stroke-width="4"/>':'<path d="M'+x+',110 v26" stroke="#164e63" stroke-width="4"/>');
      });
      if(done){
        var v=+c.opts[c.answer].vi, x=90+(v-a)*220/(b-a);
        s+=label(x,51,v)+KL.svg.arrow(x,66,x,98,'#b45309');
      }
    }
    return s;
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-sets-w', '.m10st .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10st .wk-seg{flex-wrap:wrap}.m10st .wk-seg button{min-height:46px;min-width:48px;white-space:normal;overflow-wrap:anywhere}.m10st .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10st'), redraw = [];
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
    var pic = KL.svg.create(400, 256, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Con tìm ra rồi. ', 'You found it. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = {marks: marks, GAMES: GAMES, NEED: NEED, draw: draw};
  KL.registerWidget('m10-sets/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
