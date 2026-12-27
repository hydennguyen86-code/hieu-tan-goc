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
  function label(x,y,s){return S.t(x,y,s.replace(/(\d)\.(?=\d)/g,'$1,'),s,{size:23,weight:700});}
  function strip(svg){return svg.slice(svg.indexOf('>')+1,svg.lastIndexOf('</svg>'));}
  function line(a,d,title,show){
    var s=label(200,35,title)+'<path d="M24 112 H376" stroke="#475569" stroke-width="3"/>';
    for(var i=-1;i<=1;i++){
      var x=200+i*130;
      s+='<circle cx="'+x+'" cy="112" r="'+(i?6:10)+'" fill="'+(i?'#0f766e':'#be123c')+'"/>';
      s+=label(x,164,i&&!show?'?':String(+(a+i*d).toFixed(5)));
    }
    return s;
  }
  function bars(a,b,title){
    return label(200,36,title)+[a,b].map(function(n,i){
      return '<rect x="34" y="'+(74+78*i)+'" width="'+260*n/Math.max(a,b)+'" height="26" rx="6" fill="'+(i?'#0f766e':'#4338ca')+'"/>'+label(343,96+78*i,String(n));
    }).join('');
  }
  var names=[q('Tìm cận trên','Find the upper bound'),q('Tính tỉ lệ','Find the ratio')];
  var art={line:line,bars:bars,names:names,strip:strip};
  var GAMES=[[[63,4],[85,7],[113,6],[144,9],[176,5],[218,8]],[[200,6],[300,12],[400,20],[500,10],[600,36],[700,49]]].map(function(rows,g){
    return {name:names[g],task:'m10an-t'+(g+1),
      rule:g?q('Giả sử a là số đo, Δ là sai số tuyệt đối. Con tính Δ/a theo phần trăm.','Suppose a is the reading and Δ the absolute error. Find Δ/a as a percentage.'):
        q('Giả sử số đúng cách a không quá d. Con tìm giá trị lớn nhất có thể.','Suppose the exact value is within d of a. Find its largest possible value.'),
      cases:rows.map(function(row,i){
        var a=row[0],d=row[1],k=(g?[2,0,0,1,1,2]:[0,2,2,1,1,0])[i];
        var n=g?100*d/a:a+d,eq=g?d+' / '+a+' = '+n+'%':a+' + '+d+' = '+n;
        var opts=(g?[n*10,d]:[a-d,a+2*d]);opts.splice(k,0,n);
        var title='a = '+a+(g?'; Δ = ':'; d = ')+d;
        return {id:'r'+i,a:a,d:d,g:g,ask:q(title,title),answer:k,
          opts:opts.map(function(v){var s=v+(g?'%':'');return q(s,s);}),
          why:g?q('So với số đo, sai số chiếm '+eq+'.','As a share of the reading, the error is '+eq+'.'):
            q('Từ giữa đi sang phải thêm d, ta được '+eq+'.','Move right by d from the centre to get '+eq+'.')};
      })};
  });
  function draw(c,done){
    var s=c.g?bars(c.a,c.d,'a = '+c.a+'    Δ = '+c.d):line(c.a,c.d,'a ± d',done);
    return s+(done?'<g class="found">'+label(200,222,c.opts[c.answer].en)+'</g>':'');
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-approximate-numbers-w', '.m10an .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10an .wk-seg{flex-wrap:wrap}.m10an .wk-seg button{min-height:46px;min-width:48px}.m10an .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10an'), redraw = [];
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
  KL.registerWidget('m10-approximate-numbers/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


