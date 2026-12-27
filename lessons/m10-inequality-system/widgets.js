/* Original diagrams and cases. Controls and first-try tracking adapted from the internal p8-bike-gears sample. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  const q = (vi,en) => ({vi,en});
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

  // Clip a Cartesian window against a sequence of closed half-planes.
  // Each row represents ax + by <= c. A fourth flag makes the edge dashed.
  const frame = [[-2,-2],[8,-2],[8,6],[-2,6]];
  const point = ([x,y]) => [124 + 24*x, 192 - 24*y];
  const value = ([a,b,c],[x,y]) => a*x + b*y - c;
  function clip(poly, row) {
    const out = [];
    poly.forEach((p,i) => {
      const r = poly[(i+1)%poly.length], u = value(row,p), v = value(row,r);
      if (u <= 0) out.push(p);
      if (u*v < 0) out.push(p.map((n,j) => n + (r[j]-n)*u/(u-v)));
    });
    return out;
  }
  const label = (x,y,s) => KL.svg.t(x,y,s,s,{size:22,weight:700,fill:'#153653'});
  function plot(rows, shade, dots, title, levels = []) {
    const xy = p => point(p).join(',');
    let s = label(200,28,title);
    if (shade) s += '<polygon class="region" points="' + rows.reduce(clip,frame).map(xy).join(' ') + '" fill="#99e6cf"/>';
    for (let n=-2;n<=8;n++) {
      const x = point([n,0])[0], y = point([0,n])[1];
      s += '<path d="M'+x+',48 V240'+(n<=6?' M76,'+y+' H316':'')+'" stroke="#a8bdc9" stroke-width="1"/>';
    }
    s += KL.svg.arrow(76,192,327,192,'#334155',2) + KL.svg.arrow(124,240,124,39,'#334155',2)
      + label(350,199,'x') + label(54,60,'y') + label(124,268,'0') + label(172,268,'2') + label(268,268,'6')
      + label(52,199,'0') + label(52,151,'2') + label(52,103,'4');
    function line(row, level) {
      const ends = clip(frame,row).filter(p => Math.abs(value(row,p))<1e-8);
      if (ends.length !== 2) return '';
      return '<polyline class="'+(level?'level':'edge')+'" points="'+ends.map(xy).join(' ')+'" fill="none" stroke="'+(level?'#c2410c':'#4338ca')+'" stroke-width="3"'+(row[3]?' stroke-dasharray="8 5"':'')+'/>';
    }
    rows.forEach(r => { s += line(r,false); });
    levels.forEach(r => { s += line(r,true); });
    dots.forEach(([a,b],i) => {
      const [x,y] = point([a,b]);
      s += '<circle cx="'+x+'" cy="'+y+'" r="6" fill="#9f1239" stroke="#fff" stroke-width="2"/>';
    });
    return s;
  }
  const NEED = 4;
  const pair = ([x,y]) => '('+x+'; '+y+')';
  const region = (n,k) => [[-1,0,0],[0,-1,0],[1,1,n],[1,0,k]];
  function caseOf(n,k,points,i,weights) {
    const [a,b] = weights || [0,0], scores = points.map(([x,y]) => a*x+b*y);
    const title = 'x + y ≤ '+n+',  x ≤ '+k;
    const f = 'F = '+a+'x + '+b+'y';
    const answer = weights?scores.indexOf(Math.max(...scores)):points.findIndex(([x,y])=>x+y<=n && x<=k);
    const calculations = points.map(([x,y],j)=>weights?pair([x,y])+' → '+scores[j]:pair([x,y])+' → '+x+' + '+y+' = '+(x+y)).join(' · ');
    return {id:(weights?'f':'r')+i, n,k,weights,points,answer,opts:points.map(p=>q(pair(p),pair(p))),
      title:weights?f:title,
      ask:q(title+'. '+(weights?f+'. Điểm nào cho F lớn nhất?':'Điểm nào thỏa cả hệ?'),
        title+'. '+(weights?f+'. Which point gives the greatest F?':'Which point satisfies the system?')),
      why:weights?q(calculations+'. So sánh ba giá trị. Đường màu cam đi qua điểm có F lớn nhất.',
        calculations+'. Compare the three values. The orange line passes through the point with the greatest F.'):
        q(calculations+'. Ngoài tổng, con còn phải kiểm tra x ≤ '+k+'. Chỉ '+pair(points[answer])+' thỏa cả hai.',
          calculations+'. Also check x ≤ '+k+'. Only '+pair(points[answer])+' meets both conditions.')};
  }
  const choices = [
    [5,3,[[2,4],[4,1],[3,2]]],[4,2,[[1,2],[3,0],[2,3]]],
    [6,4,[[3,3],[5,1],[4,3]]],[5,2,[[3,1],[2,2],[1,5]]],
    [4,3,[[4,0],[1,3],[3,2]]],[6,2,[[2,5],[4,1],[1,4]]]
  ];
  const goals = [[5,2,3,1],[6,3,1,2],[4,1,2,3],[5,3,4,2],[4,2,3,2],[6,4,1,3]];
  const GAMES = [
    {id:'region',task:'m10ls-t1',name:q('Điểm nào lọt vào miền?','Which point fits?'),
      rule:q('Với x ≥ 0, y ≥ 0, con kiểm tra cả hai điều kiện dưới đây. Mỗi ô ứng với một đơn vị.',
        'Take x ≥ 0 and y ≥ 0. Check both conditions below. Each square is one unit wide.'),
      cases:choices.map(([n,k,p],i)=>caseOf(n,k,p,i))},
    {id:'goal',task:'m10ls-t2',name:q('Đỉnh nào tốt nhất?','Which vertex wins?'),
      rule:q('Với x ≥ 0, y ≥ 0, tính F ở ba đỉnh đã đánh dấu. Ở gốc O, F bằng 0.',
        'For x ≥ 0 and y ≥ 0, compare F at the three marked vertices. At the origin F is 0.'),
      cases:goals.map(([n,k,a,b],i)=>{
        const pts = [[k,0],[0,n],[k,n-k]];
        const best = a>b?2:1, pos = [0,2,2,1,1,0][i];
        [pts[pos],pts[best]] = [pts[best],pts[pos]];
        return caseOf(n,k,pts,i,[a,b]);
      })}
  ];
  function draw(c,done) {
    const [x,y] = c.points[c.answer], [a,b] = c.weights||[];
    return (done?'<g class="found">':'')+
      plot(region(c.n,c.k),done||!!c.weights,done?[[x,y]]:c.points,c.title,
        done&&c.weights?[[a,b,a*x+b*y]]:[])+(done?'</g>':'');
  }
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-inequality-system-w', '.m10ls .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10ls .wk-seg{flex-wrap:wrap}.m10ls .wk-seg button{min-height:46px;min-width:48px}.m10ls .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10ls'), redraw = [];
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
    var pic = KL.svg.create(400, 284, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      if (book[g].count() === NEED && right) ctx.done(GAMES[g].task);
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

  mount.model = { marks, GAMES, NEED, plot };
  KL.registerWidget('m10-inequality-system/plane', mount);
})(typeof window !== 'undefined' ? window : globalThis);
