/* Widget for p8-static-uses: (1) which way does the grain go, (2) does this job need static electricity, must it avoid it, or is it not involved.
 * Every guess comes before its result; only the first guess of a case counts. The drawings are not to scale.
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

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
  var LINE = '#334155', INK = '#0f172a', RED = '#b91c1c', BLUE = '#1d4ed8', GREEN = '#166534', STEEL = '#cbd5e1';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function box(x, y, w, h, fill, r, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  /** A plus or minus sign drawn with strokes, so it needs no letters. s: '+' or '-'. */
  function sign(x, y, s, k) { var a = 6 * (k || 1), c = s === '+' ? RED : BLUE; return '<path class="' + (s === '+' ? 'plus' : 'minus') + '" d="M' + (x - a) + ',' + y + ' H' + (x + a) + (s === '+' ? ' M' + x + ',' + (y - a) + ' V' + (y + a) : '') + '" fill="none" stroke="' + c + '" stroke-width="' + 3.5 * (k || 1) + '"/>'; }
  function row(x, y, n, step, s, k) { var out = '', i; for (i = 0; i < n; i++) out += sign(x + step * i, y, s, k); return out; }
  /** One grain, charged ('+', '-') or neutral (''). */
  function grain(x, y, s, r, fill) { return dot(x, y, r || 13, fill || '#e7e5e4', '#57534e') + (s ? sign(x, y, s, (r || 13) / 13) : ''); }
  function plate(x, y, w, s) { return box(x, y, w, 18, STEEL, 3) + (s ? row(x + 24, y + 9, Math.floor((w - 24) / 44), 44, s, 0.9) : ''); }
  function ruler(x, y, w, s) { return box(x, y, w, 24, '#fde68a', 3, '#a16207') + (s ? row(x + 18, y + 13, Math.floor((w - 10) / 26), 26, s, 0.9) : ''); }
  function curve(d, x, y, deg) { return path(d, GREEN, 5, ' stroke-linecap="round" stroke-dasharray="2 10"') + '<g transform="translate(' + x + ' ' + y + ') rotate(' + deg + ')">' + path('M-13,-10 L0,0 L-13,10', GREEN, 5, ' stroke-linecap="round" stroke-linejoin="round"') + '</g>'; }
  function gun(x, y) { return shape('M' + (x - 34) + ',' + (y - 14) + ' H' + (x + 18) + ' L' + (x + 30) + ',' + (y - 7) + ' V' + (y + 7) + ' L' + (x + 18) + ',' + (y + 14) + ' H' + (x - 10) + ' L' + (x - 16) + ',' + (y + 42) + ' H' + (x - 34) + ' Z', '#94a3b8'); }
  function chip() { var i, s = ''; for (i = -1; i <= 1; i++) s += path('M' + 16 * i + ',-38 V-24 M' + 16 * i + ',24 V38 M-38,' + 16 * i + ' H-24 M24,' + 16 * i + ' H38', '#a16207', 5); return s + box(-25, -25, 50, 50, '#1e293b', 5) + dot(-13, -13, 4, '#94a3b8', '#94a3b8'); }
  function mask() { return path('M-44,-12 Q-74,0 -44,18 M44,-12 Q74,0 44,18', '#64748b', 3.5) + shape('M-46,-24 Q0,-36 46,-24 V22 Q0,40 -46,22 Z', '#bae6fd', '#0369a1') + path('M-46,-8 Q0,-18 46,-8 M-46,7 Q0,2 46,7', '#0369a1', 2.5); }
  function bike() { return '<circle cx="-46" cy="18" r="24" fill="none" stroke="' + LINE + '" stroke-width="4"/><circle cx="46" cy="18" r="24" fill="none" stroke="' + LINE + '" stroke-width="4"/>' + path('M-46,18 L-20,-20 H30 L4,18 H-46 M4,18 L-22,-28 M30,-20 L46,18 M28,-32 L31,-18 M20,-34 H38 M-32,-29 H-12', '#dc2626', 5, ' stroke-linejoin="round"'); }
  var ICON = {
    crane: path('M0,-58 V-34', LINE, 5) + box(-44, -34, 88, 22, '#ef4444', 4) + shape('M-34,-10 H-8 L-14,4 H-30 Z', '#94a3b8') + shape('M2,-10 H34 V2 H8 Z', '#94a3b8') + shape('M-48,48 L-30,26 L-10,40 L10,22 L46,48 Z', '#94a3b8'),
    paint: put(-72, -8, 0.8, gun(0, 0)) + [[-38, -14], [-28, -2], [-38, 8]].map(function (p) { return dot(p[0], p[1], 3.5, '#dc2626', '#7f1d1d'); }).join('') + put(44, 4, 0.8, bike()),
    chip: box(-66, -46, 132, 92, '#86efac', 6, GREEN) + path('M-66,-28 H-44 M66,24 H44 M-66,26 H-50 V34 M66,-26 H48', GREEN, 3) + chip(),
    silo: shape('M-40,-28 L0,-54 L40,-28 V48 H-40 Z', '#e2e8f0') + box(-28, -18, 56, 60, '#ffffff', 3) + [[-18, -8], [-4, -2], [12, -10], [20, 4], [-14, 12], [4, 14], [18, 22], [-20, 28], [-2, 32], [10, 34]].map(function (p) { return dot(p[0], p[1], 3.5, '#fbbf24', '#92400e'); }).join(''),
    mask: mask(),
    sieve: shape('M-50,-26 H50 L38,4 H-38 Z', '#fcd34d', '#a16207') + path('M-38,4 H38 M-24,-24 L-20,3 M-8,-24 V3 M8,-24 V3 M24,-24 L20,3', '#a16207', 2.5) + [[-22, 18], [-4, 22], [14, 17], [-12, 34], [6, 38], [24, 32]].map(function (p) { return dot(p[0], p[1], 3, '#ffffff', '#57534e'); }).join('') + [[-20, -36], [6, -38], [24, -35]].map(function (p) { return dot(p[0], p[1], 7, '#d6d3d1', '#57534e'); }).join('')
  };

  /* ---------- cases ---------- */
  var WAYS = { near: q('Bị kéo tới', 'Pulled in'), away: q('Bị đẩy ra', 'Pushed away'), on: q('Gần như đi thẳng', 'Goes almost straight') };
  function fly(id, cause, opts, answer, ask, why) { return { id: id, cause: cause, keys: opts, opts: opts.map(function (k) { return WAYS[k]; }), answer: answer, ask: ask, why: why }; }
  var FLY = [
    fly('w1', 'near', ['near', 'on', 'away'], 0, q('Hạt bụi đã được nạp điện âm. Nó theo khói bay giữa hai tấm mang điện dương. Nó đi về đâu?', 'A dust grain has been given a negative charge. It drifts with the smoke between two positive plates. Where does it go?'), q('Trái dấu thì hút nhau. Hạt bụi rời dòng khói, dính vào tấm.', 'Opposite signs attract. The grain leaves the smoke and sticks to a plate.')),
    fly('w2', 'away', ['on', 'near', 'away'], 2, q('Hai hạt bột sơn vừa ra khỏi súng phun, đều mang điện âm. Mỗi hạt làm gì với hạt kia?', 'Two grains of paint powder leave the spray gun, both negative. What happens to each one because of the other?'), q('Cùng dấu thì đẩy nhau. Nhờ vậy bột toả đều, không vón cục.', 'Same signs repel. So the powder spreads out evenly and does not clump.')),
    fly('w3', 'on', ['away', 'near', 'on'], 2, q('Mất điện. Bụi không mang điện, các tấm cũng không. Hạt bụi bay theo khói giữa hai tấm thì đi về đâu?', 'The power is off. Neither the dust nor the plates are charged. Where does a grain in the smoke go?'), q('Không có gì kéo hạt bụi sang bên, nên nó theo khói bay ra.', 'Nothing pulls the grain sideways, so it leaves with the smoke.')),
    fly('w4', 'away', ['near', 'away', 'on'], 1, q('Trong một máy in, hạt mực mang điện âm tới gần chỗ trống cũng còn mang điện âm. Hạt mực thế nào?', 'Inside a printer a negative toner grain comes near a part of the drum that is still negative. What happens to it?'), q('Chỗ ấy đẩy mực ra nên để trắng. Mực chỉ bám vào chỗ hút nó.', 'That part pushes toner away, so it stays white. Toner sticks only where it is attracted.')),
    fly('w5', 'near', ['on', 'near', 'away'], 1, q('Hạt sơn mang điện âm bay hụt qua mép một ống sắt mang điện dương. Hạt sơn đi về đâu?', 'A negative grain of paint misses and flies past the edge of a positive steel tube. Where does it go?'), q('Ống sắt vẫn hút nó từ phía sau. Hạt sơn vòng lại, bám vào mặt sau ống.', 'The tube still attracts it from behind. The grain turns back and lands on the far side.')),
    fly('w6', 'on', ['on', 'away', 'near'], 0, q('Con đưa thước nhựa đã cọ len lại gần một viên sỏi đang rơi. Viên sỏi thế nào?', 'You hold a plastic ruler rubbed on wool near a falling pebble. What does the pebble do?'), q('Thước có kéo nhẹ, nhưng sỏi quá nặng nên hầu như không đổi hướng.', 'The ruler does pull a little, but the pebble is far too heavy to change its path much.'))
  ];
  var JOBS = { need: q('Cần tĩnh điện', 'Needs static'), avoid: q('Phải tránh', 'Must avoid it'), none: q('Không liên quan', 'Not involved') };
  function job(id, cause, art, opts, answer, ask, why) { return { id: id, cause: cause, art: art, keys: opts, opts: opts.map(function (k) { return JOBS[k]; }), answer: answer, ask: ask, why: why }; }
  var WORK = [
    job('g1', 'none', 'crane', ['need', 'none', 'avoid'], 1, q('Cần cẩu ở bãi phế liệu nhấc sắt vụn lên bằng một nam châm điện.', 'A crane in a scrapyard lifts scrap iron with an electromagnet.'), q('Đó là lực từ. Nam châm hút sắt, không cần vật nào nhiễm điện.', 'That is magnetic force. A magnet pulls iron; nothing has to be charged.')),
    job('g2', 'need', 'paint', ['need', 'avoid', 'none'], 0, q('Thợ phun bột sơn lên khung xe đạp, muốn sơn phủ kín mọi phía mà ít rơi vãi.', 'A worker sprays paint powder on a bicycle frame and wants every side covered with little waste.'), q('Bột nhiễm điện bị khung xe hút tới, cả ở mặt sau.', 'The frame attracts the charged powder, even to the far side.')),
    job('g3', 'avoid', 'chip', ['avoid', 'need', 'none'], 0, q('Cô thợ dùng tay gắn một linh kiện bé xíu vào bảng mạch điện thoại.', 'A technician fits a tiny part onto a phone circuit board by hand.'), q('Điện tích trên tay phóng sang có thể làm hỏng linh kiện.', 'Charge jumping from the hand can damage the part.')),
    job('g4', 'avoid', 'silo', ['none', 'need', 'avoid'], 2, q('Người ta đổ ngô khô vào tháp chứa kín. Bụi ngô bay mù bên trong.', 'Dry maize is poured into a closed silo. Maize dust fills the air inside.'), q('Bụi ngô cháy được. Một tia lửa tĩnh điện có thể gây nổ.', 'Maize dust can burn. A static spark may set off an explosion.')),
    job('g5', 'need', 'mask', ['avoid', 'none', 'need'], 2, q('Nhà máy làm lớp giữa của khẩu trang y tế để giữ bụi mịn mà vẫn dễ thở.', 'A factory makes the middle layer of medical masks. It must hold fine dust yet be easy to breathe through.'), q('Sợi nhiễm điện kéo bụi mịn vào, nên lớp sợi không cần quá dày.', 'Charged fibres pull fine dust in, so the layer need not be too thick.')),
    job('g6', 'none', 'sieve', ['avoid', 'none', 'need'], 1, q('Bà dùng cái rây để lấy các cục bột vón ra khỏi bột nếp.', 'Grandma uses a sieve to take lumps out of rice flour.'), q('Cái rây chặn cục nào to hơn lỗ. Không cần điện tích.', 'A sieve stops any lump bigger than its holes. No charge is needed.'))
  ];
  var GAMES = [
    { id: 'fly', task: 'p8su-t1', name: q('Hạt đi về đâu?', 'Where does it go?'), rule: q('Dấu + là điện dương, dấu − là điện âm. Hạt không có dấu là hạt trung hoà. Hình vẽ to hơn thật.', 'A + is positive charge, a − is negative. A grain with no sign is neutral. The drawing is much enlarged.'), cases: FLY },
    { id: 'work', task: 'p8su-t2', name: q('Cần hay tránh?', 'Need it or avoid it?'), rule: q('Mỗi câu là một việc thật. Con đoán xem việc ấy cần tĩnh điện, phải tránh tĩnh điện, hay chẳng liên quan.', 'Each case is a real job. Guess whether it needs static electricity, must avoid it, or has nothing to do with it.'), cases: WORK }
  ];
  var NEED = 4;

  function big(x, y) { return KL.svg.t(x, y, '?', '?', { size: 44, weight: 800, fill: '#b45309' }); }
  var SCENE = {
    w1: [plate(40, 14, 320, '+') + plate(40, 172, 320, '+') + grain(84, 96, '-'), curve('M106,92 Q190,84 226,50', 230, 44, -58), 250, 116],
    w2: [gun(62, 100) + grain(150, 82, '-') + grain(150, 118, '-'), curve('M168,76 Q220,62 262,40', 268, 37, -26) + curve('M168,124 Q220,138 262,160', 268, 163, 26), 300, 116],
    w3: [plate(40, 14, 320, '') + plate(40, 172, 320, '') + grain(84, 96, ''), curve('M106,96 H318', 326, 96, 0), 250, 116],
    w4: [dot(200, 250, 128, '#a7f3d0') + row(152, 146, 5, 24, '-', 0.9) + grain(200, 86, '-'), curve('M218,76 Q246,60 262,38', 266, 32, -56), 292, 72],
    w5: [gun(52, 100) + dot(220, 118, 38, STEEL) + sign(220, 94, '+') + sign(198, 122, '+') + sign(242, 122, '+') + sign(220, 142, '+') + grain(226, 40, '-'), curve('M246,42 Q312,52 306,92 Q300,116 274,118', 268, 118, 180), 344, 106],
    w6: [ruler(40, 76, 130, '-') + dot(224, 34, 19, '#a8a29e', '#57534e'), curve('M224,62 Q223,120 221,166', 220, 174, 92), 292, 116]
  };
  function drawFly(c, open) {
    var s = SCENE[c.id];
    return s[0] + (open ? '<g class="found" data-cause="' + c.cause + '">' + s[1] + '</g>' : big(s[2], s[3]));
  }
  function drawJob(c, open) {
    var a = put(140, 104, c.art === 'paint' ? 1.15 : 1.35, ICON[c.art]);
    if (!open) return a + big(320, 118);
    var mark = c.cause === 'need' ? path('M-20,2 L-6,16 L22,-16', GREEN, 9, ' stroke-linecap="round" stroke-linejoin="round"') : c.cause === 'avoid' ? path('M-17,-17 L17,17 M17,-17 L-17,17', RED, 9, ' stroke-linecap="round"') : path('M-18,0 H18', '#475569', 9, ' stroke-linecap="round"');
    return a + '<g class="found" data-cause="' + c.cause + '">' + '<circle cx="320" cy="102" r="38" fill="#ffffff" stroke="' + (c.cause === 'need' ? GREEN : c.cause === 'avoid' ? RED : '#475569') + '" stroke-width="4"/>' + put(320, 102, 1, mark) + '</g>';
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'w' ? drawFly(c, open) : drawJob(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-static-uses-w', '.p8su .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8su .wk-seg{flex-wrap:wrap}.p8su .wk-seg button{min-height:46px;min-width:48px}.p8su .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8su'), redraw = [];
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
    var pic = KL.svg.create(400, 204, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = { marks: marks, WAYS: WAYS, JOBS: JOBS, FLY: FLY, WORK: WORK, GAMES: GAMES, NEED: NEED, draw: { path: path, shape: shape, box: box, dot: dot, put: put, sign: sign, row: row, grain: grain, plate: plate, ruler: ruler, curve: curve, gun: gun, mask: mask, bike: bike, chip: chip, ICON: ICON } };
  KL.registerWidget('p8-static-uses/static-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
