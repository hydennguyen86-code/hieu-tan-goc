/* Widget for b8-nosebleed: (1) one thing happens to the nose, what does the lining become; (2) what to do next for each person.
 * Every guess comes before its result; only the first guess of a case counts. People are made up; the lining is drawn to understand, not to scale.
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
  var LINE = '#334155', RED = '#dc2626';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  /** One small flat drop, tip at x,y. */
  function drop(x, y, k) { return put(x, y, k || 1, '<path class="drop" d="M0,0 Q9,12 0,16 Q-9,12 0,0 Z" fill="' + RED + '" stroke="' + RED + '" stroke-width="1"/>'); }
  /** The lining of the nose cut through, centre 0,0, 160 wide, 100 high. Air above, thin lining, small vessels just under it. state: moist, dry, broken. */
  function lining(state) {
    var wet = state === 'moist', skin = state === 'dry' ? '#fde2c4' : '#fda4af', i, s;
    s = '<rect class="lining" data-state="' + state + '" x="-80" y="-50" width="160" height="100" rx="10" fill="#e0f2fe" stroke="' + LINE + '" stroke-width="2.5"/>' + '<rect x="-79" y="0" width="158" height="49" rx="8" fill="#ffe4e6" stroke="#ffe4e6" stroke-width="1"/>';
    s += '<rect x="-79" y="-8" width="158" height="15" fill="' + skin + '" stroke="' + skin + '" stroke-width="1"/>';
    if (wet) s += path('M-76,-10 Q-57,-15 -38,-10 Q-19,-5 0,-10 Q19,-15 38,-10 Q57,-5 76,-10', '#0ea5e9', 4);
    else s += path('M-60,-8 l5,8 l-5,7 M-26,-8 l-5,7 l5,8 M34,-8 l5,8 l-4,7 M60,-8 l-5,8 l5,7', '#9a3412', 3);
    if (state === 'dry') s += path('M-52,-12 l12,-6 M-16,-12 l12,-5 M42,-12 l11,-6', '#c2410c', 4);
    for (i = -60; i <= 60; i += 30) s += '<circle cx="' + i + '" cy="19" r="9" fill="' + RED + '" stroke="#7f1d1d" stroke-width="2.5"/>';
    if (state === 'broken') s += shape('M-7,12 V-9 H7 V12 Z', RED, RED, 1) + drop(0, -32, 1) + drop(18, -28, 0.8);
    return s;
  }
  /** Clock face, centre 0,0, radius 34; the slice shows `min` minutes from the top. */
  function clock(min) {
    var a = min / 60 * 2 * Math.PI, x = (28 * Math.sin(a)).toFixed(1), y = (-28 * Math.cos(a)).toFixed(1), t = '', i;
    for (i = 0; i < 12; i++) t += 'M' + (29 * Math.sin(i * Math.PI / 6)).toFixed(1) + ',' + (-29 * Math.cos(i * Math.PI / 6)).toFixed(1) + ' L' + (33 * Math.sin(i * Math.PI / 6)).toFixed(1) + ',' + (-33 * Math.cos(i * Math.PI / 6)).toFixed(1) + ' ';
    return '<circle cx="0" cy="0" r="34" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><path class="slice" data-min="' + min + '" d="M0,0 L0,-28 A28,28 0 0 1 ' + x + ',' + y + ' Z" fill="#86efac" stroke="#15803d" stroke-width="2"/>' + path(t, LINE, 2);
  }
  function house() { return shape('M-34,2 V38 H34 V2', '#fef3c7') + shape('M-44,4 L0,-36 L44,4 Z', '#fb923c') + shape('M-9,38 V14 H9 V38 Z', '#a16207'); }
  function calendar() { var s = '<rect x="-36" y="-32" width="72" height="68" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect x="-36" y="-32" width="72" height="17" rx="5" fill="#60a5fa" stroke="' + LINE + '" stroke-width="2.5"/>', i; for (i = 0; i < 8; i++) s += '<rect x="' + (-29 + (i % 4) * 16) + '" y="' + (-8 + Math.floor(i / 4) * 20) + '" width="11" height="13" fill="' + (i === 5 ? '#4ade80' : '#e2e8f0') + '" stroke="#94a3b8" stroke-width="1"/>'; return s; }
  function ambulance() { return shape('M-48,24 V-22 H20 V-8 H36 L48,8 V24 Z', '#ffffff') + shape('M24,-3 H34 L42,8 H24 Z', '#bae6fd', LINE, 2) + path('M-16,-13 V13 M-29,0 H-3', RED, 7) + '<rect x="-4" y="-31" width="16" height="8" fill="#2563eb" stroke="' + LINE + '" stroke-width="2"/><circle cx="-26" cy="26" r="9" fill="#475569" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="28" cy="26" r="9" fill="#475569" stroke="' + LINE + '" stroke-width="2.5"/>'; }

  /* ---------- cases ---------- */
  var OUT = { moist: q('Ẩm và lành', 'Moist and whole'), dry: q('Khô và nứt', 'Dry and cracked'), broken: q('Xước, rỉ máu', 'Scratched, bleeding') };
  function nose(id, from, cause, keys, answer, ask, why) { return { id: id, from: from, cause: cause, keys: keys, opts: keys.map(function (k) { return OUT[k]; }), answer: answer, ask: ask, why: why }; }
  var LINING = [
    nose('n1', 'moist', 'dry', ['moist', 'broken', 'dry'], 2, q('Đêm hanh, phòng bật quạt sưởi. Vy thở qua mũi suốt đêm, không đụng tay vào mũi. Sáng ra, lớp lót trong mũi dễ thành thế nào nhất?', 'It is a dry night and a heater is on. Vy breathes through the nose all night and never touches it. By morning, what has the lining most likely become?'), q('Khí khô đi qua lấy bớt nước của lớp lót. Chưa có gì cọ vào nên có thể mới chỉ rát.', 'Dry air passing by takes water from the lining. Nothing has rubbed it, so it may only feel sore.')),
    nose('n2', 'moist', 'moist', ['moist', 'dry', 'broken'], 0, q('Đêm mưa, không khí trong phòng ẩm. Vy ngủ ngon, không đụng tay vào mũi. Sáng ra, lớp lót dễ thành thế nào nhất?', 'It rains all night and the air in the room is humid. Vy sleeps well and never touches the nose. By morning, what is the lining most likely like?'), q('Khí hít vào đã ẩm sẵn, lớp lót chỉ phải góp thêm ít nước.', 'The air is already humid, so the lining has little water to add.')),
    nose('n3', 'dry', 'broken', ['broken', 'moist', 'dry'], 0, q('Lớp lót trong mũi em Bo đang khô và ngứa. Bo thò ngón tay móng dài vào gãi. Lớp lót dễ thành thế nào nhất?', 'The lining of little Bo’s nose is dry and itchy. Bo pokes in a finger with a long nail and scratches. What does the lining most likely become?'), q('Móng tay cào qua lớp mỏng là chạm ngay tới mạch máu nhỏ.', 'A nail that scrapes through the thin layer soon reaches a tiny vessel.')),
    nose('n4', 'moist', 'broken', ['dry', 'broken', 'moist'], 1, q('Vy bị cảm. Cả buổi Vy xì mũi thật mạnh, hết lần này tới lần khác. Lớp lót dễ thành thế nào nhất?', 'Vy has a cold and spends the whole morning blowing hard, again and again. What does the lining most likely become?'), q('Lúc bị cảm, trong mũi đang sưng. Xì mạnh nhiều lần thì mạch nhỏ dễ vỡ.', 'During a cold the inside of the nose is swollen. Blowing hard over and over can break a tiny vessel.')),
    nose('n5', 'moist', 'dry', ['broken', 'dry', 'moist'], 1, q('Cả tuần gió bấc hanh khô. Vy đạp xe đi học, mũi thấy rát nhưng Vy không gãi, không xì. Lớp lót dễ thành thế nào nhất?', 'A dry, cold wind blows all week. Vy cycles to school with a sore nose, but does not scratch or blow it. What has the lining most likely become?'), q('Gió khô thổi qua lâu ngày cũng đủ làm lớp lót đóng vảy và nứt.', 'Days of dry wind are enough to make the lining crusty and cracked.')),
    nose('n6', 'moist', 'moist', ['dry', 'broken', 'moist'], 2, q('Vy lại bị cảm. Lần này phòng có máy tạo ẩm, Vy chỉ chấm nhẹ nước mũi. Lớp lót dễ thành thế nào nhất?', 'Vy has a cold again. This time a humidifier is on and Vy only dabs the nose gently. What is the lining most likely like?'), q('Không bị khô, không bị cọ mạnh thì lớp lót ít bị hại.', 'Not dried out and not rubbed hard, the lining suffers little harm.'))
  ];
  var DO = { home: q('Ở nhà nghỉ', 'Rest at home'), visit: q('Hẹn đi khám', 'Book a doctor'), now: q('Đi viện ngay', 'Hospital now') };
  function next(id, cause, keys, answer, ask, why) { return { id: id, cause: cause, keys: keys, opts: keys.map(function (k) { return DO[k]; }), answer: answer, ask: ask, why: why }; }
  var NEXT = [
    next('d1', 'home', ['home', 'now', 'visit'], 0, q('Mai 12 tuổi, xì mũi mạnh nên rỉ máu. Mai bóp mũi đúng cách một lượt thì cầm, người vẫn khoẻ. Làm gì tiếp?', 'Mai is 12 and blew the nose too hard, so it bled. One round of proper pinching stopped it and Mai feels fine. What next?'), q('Một lần nhẹ, có lí do rõ, đã cầm thì chỉ cần nghỉ và đừng đụng vào mũi.', 'One mild bleed with a clear cause that has stopped only needs rest and hands off the nose.')),
    next('d2', 'visit', ['now', 'visit', 'home'], 1, q('Em bé 14 tháng bị chảy máu cam một ít. Máu đã cầm, em vẫn cười đùa. Làm gì tiếp?', 'A 14-month-old baby had a small nosebleed. It has stopped and the baby is laughing and playing. What next?'), q('Bé dưới 2 tuổi bị chảy máu cam thì nên để bác sĩ xem, dù máu đã cầm.', 'When a child under 2 has a nosebleed, a doctor should take a look even if it has stopped.')),
    next('d3', 'now', ['visit', 'now', 'home'], 1, q('Bác Tư đã bóp mũi đúng cách hai lượt, lượt nào cũng đủ giờ. Thả tay ra, máu vẫn chảy đều. Làm gì tiếp?', 'Mr Tu has pinched the right way twice, for the full time each round. When the fingers let go, blood still runs steadily. What next?'), q('Hai lượt chưa cầm thì cần bác sĩ. Trên đường đi bác vẫn bóp mũi.', 'If two rounds fail, a doctor is needed. Mr Tu keeps pinching on the way.')),
    next('d4', 'visit', ['home', 'now', 'visit'], 2, q('Mấy tháng nay, tuần nào Quân cũng chảy máu cam. Lần nào bóp mũi cũng cầm, hôm nay cũng vậy. Làm gì tiếp?', 'For months Quan has had a nosebleed every week. Pinching stops it each time, and today it did too. What next?'), q('Từng lần thì nhẹ, nhưng cứ lặp lại thì phải tìm nguyên nhân.', 'Each one is mild, but when they keep coming back someone has to find the cause.')),
    next('d5', 'now', ['home', 'visit', 'now'], 2, q('Cô Lan đang bóp mũi thì mặt tái đi, vã mồ hôi, kêu choáng. Làm gì tiếp?', 'While pinching the nose, Lan turns pale and sweaty and feels faint. What next?'), q('Tái, choáng là dấu hiệu nặng. Gọi người lớn và 115, đỡ cô ngồi cho khỏi ngã.', 'Pale and faint are serious signs. Get an adult, call 115, and keep Lan from falling.')),
    next('d6', 'home', ['home', 'visit', 'now'], 0, q('Trời hanh, Hoa 8 tuổi ngoáy mũi nên chảy vài giọt máu, lần đầu trong năm. Bóp một lượt là cầm. Làm gì tiếp?', 'On a dry day Hoa, 8, picks the nose and a few drops come out, the first time this year. One round of pinching stops it. What next?'), q('Hiếm khi bị, ra ít, đã cầm. Hoa nghỉ ngơi và cắt móng tay cho ngắn.', 'Rare, small and already stopped. Hoa rests and trims those nails.'))
  ];
  var GAMES = [
    { id: 'lining', task: 'b8nb-t1', name: q('Lớp lót mũi ra sao?', 'What happens to the lining?'), rule: q('Hình phóng to lớp lót trong mũi. Các chấm đỏ là mạch máu nhỏ nằm bên dưới.', 'The picture enlarges the lining of the nose. The red dots are the tiny blood vessels under it.'), cases: LINING },
    { id: 'next', task: 'b8nb-t2', name: q('Làm gì tiếp?', 'What next?'), rule: q('Ngôi nhà là ở nhà nghỉ. Tờ lịch là hẹn đi khám trong vài ngày tới. Xe cứu thương là đi viện ngay hoặc gọi 115.', 'The house means rest at home. The calendar means see a doctor in the next few days. The ambulance means hospital now, or call 115.'), cases: NEXT }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 48, weight: 800, fill: '#b45309' }); }
  function label(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || LINE }); }
  function drawLining(c, open) {
    var s = put(102, 76, 1.05, lining(c.from)) + label(102, 160, 'trước', 'before');
    if (!open) return s + '<rect x="214" y="23.5" width="168" height="105" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' + big(298, 92, '?') + label(298, 160, 'sau', 'after');
    return s + '<g class="found" data-cause="' + c.cause + '">' + put(298, 76, 1.05, lining(c.cause)) + '</g>' + label(298, 160, 'sau', 'after', '#b91c1c');
  }
  var SPOT = { home: [70, house], visit: [200, calendar], now: [330, ambulance] };
  function drawNext(c, open) {
    var s = Object.keys(SPOT).map(function (k) {
      var p = SPOT[k], on = open && k === c.cause;
      return '<rect' + (on ? ' class="found" data-cause="' + k + '"' : '') + ' x="' + (p[0] - 58) + '" y="' + (on ? 24 : 34) + '" width="116" height="' + (on ? 118 : 108) + '" rx="12" fill="' + (on ? '#dcfce7' : '#ffffff') + '" stroke="' + (on ? '#15803d' : '#cbd5e1') + '" stroke-width="' + (on ? 6 : 2) + '"/>' + put(p[0], 88, 1, p[1]());
    }).join('');
    return s + (open ? path('M' + (SPOT[c.cause][0] - 16) + ',172 l12,12 l22,-26', '#15803d', 7) : big(200, 190, '?'));
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.from ? drawLining(c, open) : drawNext(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-nosebleed-w', '.b8nb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8nb .wk-seg{flex-wrap:wrap}.b8nb .wk-seg button{min-height:46px;min-width:48px}.b8nb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8nb'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, name, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(name)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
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

  mount.model = { marks: marks, OUT: OUT, DO: DO, LINING: LINING, NEXT: NEXT, GAMES: GAMES, NEED: NEED, draw: { drop: drop, lining: lining, clock: clock, house: house, calendar: calendar, ambulance: ambulance } };
  KL.registerWidget('b8-nosebleed/nose-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
