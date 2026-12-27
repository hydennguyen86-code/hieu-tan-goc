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
  var names=[q('Đo khoảng biến thiên','Find the range'),q('Đo khoảng tứ phân vị','Find the interquartile range')];
  var rules=[q('Từ giá trị nhỏ nhất đến lớn nhất là bao nhiêu đơn vị?','How far apart are the smallest and largest values?'),
    q('Bỏ số giữa sau khi xếp. Hai trung vị của hai nửa cách nhau bao xa?','Set aside the middle entry after sorting. How far apart are the medians of the halves?')];
  var samples=[
    [[28,21,25],[35,39,30],[54,49,42],[58,65,71],[87,76,84],[94,112,106]],
    [[21,23,27,29,39],[32,38,41,49,51],[45,51,55,61,67],[64,70,76,82,90],[81,87,95,99,107],[95,101,109,119,129]]
  ];
  function solve(a,g){
    var l=g?(a[0]+a[1])/2:a[0],h=g?(a[3]+a[4])/2:a[2];
    var eq=h+' − '+l+' = '+(h-l);
    var detail=g?'Q₁ = '+l+', Q₃ = '+h+'. ΔQ = ':'R = ';
    return {value:h-l,slips:g?[a[4]-a[0],a[3]-a[1]]:[a[2],a[2]-a[1]],marks:[l,h],
      why:g?q('Lấy trung vị mỗi nửa. '+detail+eq+'.','Take each half’s median. '+detail+eq+'.'):
        q('Lấy số lớn nhất trừ số nhỏ nhất. '+detail+eq+'.','Subtract the minimum from the maximum. '+detail+eq+'.')};
  }
  function plot(values,marks,caption){
    var lo=Math.min.apply(null,values),hi=Math.max.apply(null,values),seen={};
    function x(n){return 40+320*(n-lo)/(hi-lo);}
    var s=label(200,32,values.join('; '))+'<path d="M30 138 H370" stroke="#475569" stroke-width="3"/>';
    values.forEach(function(n){
      var level=seen[n]||0;
      s+='<circle cx="'+x(n)+'" cy="'+(117-level*22)+'" r="9" fill="#0f766e"/>';
      seen[n]=level+1;
    });
    s+=label(40,174,String(lo))+label(360,174,String(hi));
    marks.forEach(function(n){
      s+='<path d="M'+x(n)+' 133 l-7 14 h14 Z" fill="#be123c"/>';
    });
    if(marks.length===2)s+='<path d="M'+x(marks[0])+' 63 v-8 H'+x(marks[1])+' v8" fill="none" stroke="#4338ca" stroke-width="4"/>';
    return s+(caption?label(200,202,caption):'');
  }
  var art={plot:plot,strip:strip,names:names};
  art.pair=function(){
    return [[198,200,202],[180,200,220]].map(function(row,i){
      var y=68+110*i;
      return label(200,y-30,(i?'B':'A')+'   '+row.join('; '))+
        '<path d="M30 '+y+' h340" stroke="#475569" stroke-width="3"/>'+
        row.map(function(n){return '<circle cx="'+(200+8*(n-200))+'" cy="'+y+'" r="6" fill="#0f766e"/>';}).join('');
    }).join('');
  };
  function draw(c,done){
    return plot(c.values,done?c.marks:[],'')+(done?'<g class="found">'+label(200,218,c.opts[c.answer].en)+'</g>':'');
  }
  var GAMES=samples.map(function(rows,g){
    return {name:names[g],task:'m10ds-t'+(g+1),rule:rules[g],
      cases:rows.map(function(values,i){
        var sorted=values.slice().sort(function(a,b){return a-b;});
        var k=(g?[2,0,0,1,1,2]:[0,2,2,1,1,0])[i];
        var r=solve(sorted,g),opts=r.slips.slice();
        opts.splice(k,0,r.value);
        var list=values.join('; ');
        return {id:'r'+i,values:values,marks:r.marks,answer:k,why:r.why,
          ask:q('Giả sử mẫu là '+list+'.','Suppose the sample is '+list+'.'),
          opts:opts.map(function(v){return q(String(v).replace('.',','),String(v));})};
      })};
  });
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m10-data-spread-w', '.m10ds .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m10ds .wk-seg{flex-wrap:wrap}.m10ds .wk-seg button{min-height:46px;min-width:48px}.m10ds .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m10ds'), redraw = [];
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
  KL.registerWidget('m10-data-spread/lab',mount);
})(typeof window !== 'undefined' ? window : globalThis);


