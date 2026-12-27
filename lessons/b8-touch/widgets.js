/* Widget for b8-touch: (1) which nerve endings report the news; (2) where two blunt points feel like two.
 * Every guess comes before its result; only the first guess of a case counts. Stories are made up; the skin is drawn simply, not to scale.
 * Patch widths in game 2 follow rounded two-point distances (finger 3 mm, palm 10 mm, back 39 mm; see the sources in lesson.js) and are not printed.
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi.replace(/(\d) mm/g, '$1\u00a0mm'), en: en.replace(/(\d) mm/g, '$1\u00a0mm') }; }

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

  /* ---------- drawings ---------- */
  var LINE = '#334155', TOUCH = '#7e22ce', WARM = '#c2410c', COLD = '#0369a1', PAIN = '#b91c1c';
  var ROUND = ' stroke-linecap="round" stroke-linejoin="round"';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function flame(x, y, k) { return put(x, y, k, shape('M0,-26 Q20,-4 14,12 Q8,24 0,24 Q-10,24 -14,12 Q-16,2 -8,-6 Q-4,2 0,-2 Q4,-12 0,-26 Z', '#fb923c', WARM)); }
  function flake(x, y, k) { return put(x, y, k, path('M0,-22 V22 M-19,-11 L19,11 M-19,11 L19,-11', COLD, 5, ROUND)); }

  /** Nerve endings; the skin surface is y = 0, the bottom of the skin y = 110. */
  var END = {
    touch: function (x) { return path('M' + x + ',44 V110', TOUCH, 4, ROUND) + '<ellipse cx="' + x + '" cy="32" rx="10" ry="14" fill="#e9d5ff" stroke="' + TOUCH + '" stroke-width="3"/>' + path('M' + (x - 6) + ',26 h12 M' + (x - 7) + ',33 h14 M' + (x - 6) + ',40 h12', TOUCH, 2); },
    press: function (x) { return path('M' + x + ',84 V110', TOUCH, 4, ROUND) + [[17, 21], [11, 14], [5, 7]].map(function (r) { return '<ellipse cx="' + x + '" cy="66" rx="' + r[0] + '" ry="' + r[1] + '" fill="#f3e8ff" stroke="' + TOUCH + '" stroke-width="2.5"/>'; }).join(''); },
    warm: function (x) { return path('M' + x + ',110 V48 M' + x + ',62 L' + (x - 14) + ',34 M' + x + ',62 L' + (x + 14) + ',34 M' + x + ',48 V28', WARM, 4, ROUND); },
    cold: function (x) { return path('M' + x + ',110 V48 M' + x + ',62 L' + (x - 14) + ',34 M' + x + ',62 L' + (x + 14) + ',34 M' + x + ',48 V28', COLD, 4, ROUND + ' stroke-dasharray="9 6"'); },
    pain: function (x) { return path('M' + x + ',110 V56 L' + (x - 14) + ',34 V14 M' + x + ',56 L' + (x + 14) + ',34 V14 M' + x + ',56 V10', PAIN, 4, ROUND); }
  };
  /** A slice of skin, w wide, surface at y = 0. */
  function slab(w) {
    var n = Math.round(w / 40), a = w / n / 4, i, wave = '';
    for (i = 0; i < n; i++) wave += ' q' + -a + ',10 ' + -2 * a + ',0 q' + -a + ',-10 ' + -2 * a + ',0';
    return shape('M0,0 H' + w + ' V110 H0 Z', '#fee2d5', '#9a6b4f', 2) + shape('M0,0 H' + w + ' V22' + wave + ' Z', '#f5c9a3', '#9a6b4f', 2);
  }

  /** Patches of skin in game 2: 4 units to a millimetre. */
  var PX = 4, LEFT = 140, WIDE = 248, SITES = [{ id: 'finger', mm: 3, y: 48 }, { id: 'palm', mm: 10, y: 104 }, { id: 'back', mm: 39, y: 160 }];
  function strip(s) {
    var c = s.mm * PX, x, out = '<rect x="' + LEFT + '" y="' + s.y + '" width="' + WIDE + '" height="40" fill="#fee2d5" stroke="#9a6b4f" stroke-width="2"/>';
    for (x = LEFT + c; x < LEFT + WIDE; x += c) out += '<path class="edge" d="M' + x + ',' + s.y + ' v40" stroke="#9a6b4f" stroke-width="1.5"/>';
    return '<g class="strip" data-site="' + s.id + '">' + out + '</g>';
  }
  function bud(x, y) { return path('M' + x + ',' + (y - 20) + ' V' + y, '#94a3b8', 5, ROUND) + '<ellipse cx="' + x + '" cy="' + (y + 4) + '" rx="6" ry="9" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/>'; }

  /* ---------- cases ---------- */
  var WHO = { touch: q('Dây báo chạm, ép, rung', 'Touch, pressure, vibration'), temp: q('Dây báo ấm, lạnh', 'Warm or cold'), pain: q('Dây báo đau', 'Pain') };
  var WHERE = { finger: q('Chỉ đầu ngón tay', 'Fingertip only'), palm: q('Ngón tay và lòng bàn tay', 'Fingertip and palm'), all: q('Cả ba nơi', 'All three places') };
  function mk(names) { return function (id, keys, answer, ask, why, more) { var c = { id: id, keys: keys, cause: keys[answer], opts: keys.map(function (k) { return names[k]; }), answer: answer, ask: ask, why: why }; Object.keys(more).forEach(function (k) { c[k] = more[k]; }); return c; }; }
  var who = mk(WHO), where = mk(WHERE);
  var NEWS = [
    who('n1', ['touch', 'pain', 'temp'], 0, q('Giờ kiểm tra, điện thoại trong túi quần để im lặng. Con vẫn biết có người gọi.', 'In a test your phone is on silent in your pocket. You still know that someone is calling.'), q('Máy rung làm da rung theo. Có loại đầu dây nằm sâu, rất nhạy với rung.', 'The phone shakes and your skin shakes with it. One kind of ending, deep in the skin, is very keen on vibration.'), { icon: 'phone' }),
    who('n2', ['touch', 'temp', 'pain'], 2, q('Cô y tá lấy một giọt máu ở đầu ngón tay. Con kêu “ui”.', 'A nurse takes one drop of blood from your fingertip. You say, “Ouch.”'), q('Kim làm da bị thương. Các đầu dây báo đau trả lời ngay.', 'The needle hurts the skin. The pain endings answer at once.'), { icon: 'needle' }),
    who('n3', ['pain', 'touch', 'temp'], 2, q('Con nhắm mắt, đưa tay lại gần cốc trà nhưng không chạm vào cốc. Con biết trà chưa nguội.', 'With eyes closed you hold a hand near a cup of tea without touching it. You know the tea has not cooled.'), q('Hơi ấm truyền tới da. Tay chưa chạm vào đâu nên đầu dây báo chạm không có gì để báo.', 'Warmth reaches the skin. Your hand touches nothing, so the touch endings have nothing to report.'), { icon: 'steam' }),
    who('n4', ['pain', 'touch', 'temp'], 1, q('Một sợi tóc rụng vướng trên cẳng tay. Nó nhẹ tênh mà con thấy nhột.', 'A fallen hair is caught on your forearm. It weighs almost nothing, yet it tickles.'), q('Đầu dây báo chạm rất nhạy với thứ gì đang lướt trên da, dù nhẹ tới đâu.', 'Touch endings are very keen on anything that brushes across the skin, however light it is.'), { icon: 'hair' }),
    who('n5', ['touch', 'pain', 'temp'], 1, q('Con ôm bó hoa hồng rồi vội buông ra. Trên tay có một chấm máu.', 'You hug a bunch of roses, then quickly let go. There is a dot of blood on your hand.'), q('Gai đâm làm da bị thương. Tin đau giúp con buông tay sớm.', 'A thorn hurt the skin. The pain news made you let go early.'), { icon: 'thorn' }),
    who('n6', ['temp', 'touch', 'pain'], 0, q('Hai chai nước giống hệt nhau, đều khô ráo. Một chai vừa ra khỏi tủ lạnh. Con bịt mắt, cầm lên là chỉ đúng.', 'Two bottles of water are exactly alike and both dry. One has just left the fridge. Blindfolded, you pick it out at once.'), q('Hình dáng, độ cứng của hai chai như nhau. Chỉ có tin lạnh là khác.', 'Both have the same shape and hardness. Only the cold news differs.'), { icon: 'flake' })
  ];
  function buds(n) { return q('Hai đầu tăm bông cách nhau ' + n + ' mm, chạm nhẹ vào da. Nơi nào cho con thấy hai điểm?', 'Two cotton bud tips, ' + n + ' mm apart, touch the skin lightly. Where do you feel two points?'); }
  var SPOTS = [
    where('d1', ['all', 'palm', 'finger'], 1, buds(18), q('Khoảng cách này rộng hơn một ô ở lòng bàn tay. Ở lưng, cả hai đầu vẫn lọt chung một ô.', 'This gap is wider than a patch on the palm. On the back both tips still fall in one patch.'), { mm: 18 }),
    where('d2', ['palm', 'finger', 'all'], 1, buds(6), q('Khoảng cách hẹp thế này chỉ vượt được những ô bé xíu ở đầu ngón tay.', 'Such a narrow gap only beats the tiny patches of the fingertip.'), { mm: 6 }),
    where('d3', ['all', 'finger', 'palm'], 0, buds(48), q('Rộng hơn cả ô to ở lưng, nên lưng cũng báo hai điểm.', 'It is wider than even the big patch on the back, so the back reports two points as well.'), { mm: 48 }),
    where('d4', ['finger', 'all', 'palm'], 0, buds(8), q('Gần đủ cho lòng bàn tay nhưng vẫn hẹp hơn một ô ở đó.', 'Nearly enough for the palm, but still narrower than one patch there.'), { mm: 8 }),
    where('d5', ['finger', 'palm', 'all'], 2, buds(60), q('Hai đầu ở xa nhau quá rồi, nơi nào cũng tách được.', 'The tips are so far apart that every place can tell them apart.'), { mm: 60 }),
    where('d6', ['finger', 'all', 'palm'], 2, buds(28), q('Lòng bàn tay tách được dễ dàng. Ô ở lưng còn rộng hơn khoảng cách này.', 'The palm manages easily. A patch on the back is still wider than this gap.'), { mm: 28 })
  ];
  var GAMES = [
    { id: 'news', task: 'b8tu-t1', name: q('Dây nào báo tin?', 'Which endings report?'), rule: q('Hình là một miếng da cắt dọc. Con đoán xem loại đầu dây nào báo tin chính trong chuyện.', 'The picture is a slice of skin. Guess which kind of ending sends the main news in the story.'), cases: NEWS },
    { id: 'spots', task: 'b8tu-t2', name: q('Một hay hai điểm?', 'One point or two?'), rule: q('Mô hình vẽ gọn: mỗi ô là phần da do một đầu dây lo. Khoảng cách phải rộng hơn một ô thì con mới thấy hai điểm. Tăm bông và các ô vẽ cùng tỉ lệ.', 'A simple model: each patch is the skin looked after by one ending. The gap must be wider than a patch for you to feel two points. Buds and patches are drawn to the same scale.'), cases: SPOTS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 44, weight: 800, fill: '#b45309' }); }
  var ICON = {
    phone: '<rect x="-20" y="-44" width="40" height="42" rx="6" fill="#475569" stroke="#0f172a" stroke-width="2"/><rect x="-15" y="-38" width="30" height="28" fill="#bae6fd"/>' + path('M-28,-34 q-6,10 0,20 M28,-34 q6,10 0,20', LINE, 3, ROUND),
    needle: path('M0,-46 V-22', '#64748b', 12, ROUND) + path('M0,-22 V6', '#64748b', 3, ROUND),
    steam: path('M-18,-6 q-8,-10 0,-18 q8,-8 0,-16 M0,-6 q-8,-10 0,-18 q8,-8 0,-16 M18,-6 q-8,-10 0,-18 q8,-8 0,-16', WARM, 4, ROUND),
    hair: path('M-46,-6 Q-20,-30 0,-8 Q22,8 48,-18', '#292524', 3, ROUND),
    thorn: shape('M-9,-46 H9 L2,8 Z', '#4ade80', '#166534', 2),
    flake: flake(0, -26, 0.85)
  };
  var AT = { touch: 90, press: 150, warm: 210, cold: 262, pain: 326 }, KIND = { phone: 'press', needle: 'pain', steam: 'warm', hair: 'touch', thorn: 'pain', flake: 'cold' };
  function drawNews(c, open) {
    var ends = Object.keys(AT).map(function (k) {
      var on = open && KIND[c.icon] === k;
      return '<g' + (on ? ' class="found" data-cause="' + c.cause + '"' : open ? ' opacity="0.25"' : '') + '>' + END[k](AT[k] - 20) + (on ? path('M' + (AT[k] - 20) + ',112 v18 m-7,-8 l7,8 7,-8', LINE, 4, ROUND) : '') + '</g>';
    }).join('');
    return put(20, 62, 1, slab(360) + ends) + put(200, 60, 1, ICON[c.icon]) + (open ? '' : big(330, 46, '?'));
  }
  function site(s) { var n = { finger: ['ngón tay', 'fingertip'], palm: ['bàn tay', 'palm'], back: ['lưng', 'back'] }[s.id]; return KL.svg.t(68, s.y + 20, n[0], n[1], { size: 22, weight: 700, fill: '#0f172a' }); }
  function drawSpot(c, open) {
    var a = LEFT + 4, b = a + c.mm * PX;
    return bud(a, 24) + bud(b, 24) + SITES.map(function (s) {
      var two = c.mm > s.mm, y = s.y + 20, r = '';
      if (open) r = '<g class="found" data-site="' + s.id + '" data-feel="' + (two ? 2 : 1) + '">' + (two ? '' : '<rect x="' + (a - 11) + '" y="' + (y - 13) + '" width="' + (b - a + 22) + '" height="26" rx="13" fill="#fde68a" stroke="#92400e" stroke-width="3"/>') + dot(a, y, 6, two ? '#1d4ed8' : '#d6a35c', two ? '#1e3a8a' : '#92400e') + dot(b, y, 6, two ? '#1d4ed8' : '#d6a35c', two ? '#1e3a8a' : '#92400e') + '</g>';
      return strip(s) + site(s) + r;
    }).join('');
  }
  function draw(c, open) { return '<rect width="400" height="216" rx="16" fill="#f8fafc"/>' + (c.mm ? drawSpot(c, open) : drawNews(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  var KEY = q(' Hai chấm xanh rời nhau: thấy hai điểm. Hai chấm trong một khung vàng: chỉ thấy một.', ' Two separate blue dots: you feel two points. Two dots in one yellow frame: you feel only one.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-touch-w', '.b8tu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8tu .wk-seg{flex-wrap:wrap}.b8tu .wk-seg button{min-height:46px;min-width:48px}.b8tu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8tu'), redraw = [];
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
    var pic = KL.svg.create(400, 216, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now(), why = g ? join(c.why, KEY) : c.why;
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), why) : join(why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = { marks: marks, WHO: WHO, WHERE: WHERE, NEWS: NEWS, SPOTS: SPOTS, SITES: SITES, GAMES: GAMES, NEED: NEED, draw: { END: END, slab: slab, bud: bud, flame: flame, flake: flake } };
  KL.registerWidget('b8-touch/touch-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
