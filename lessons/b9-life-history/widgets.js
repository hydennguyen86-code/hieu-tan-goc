/* Widget for b9-life-history. Game 1: 4.5 billion years as one day, work out the clock time of an event. Game 2: read ages from rock layers.
 * Every guess comes before its result; only the first guess of a question counts. Ash ages are invented examples. */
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

  var AGE = 4500, DAY = 1440;   // million years, minutes
  /** Minutes after 0:00 for something that happened `ago` million years ago. */
  function minuteOf(ago) { return (AGE - ago) * DAY / AGE; }
  function toMin(s) { var p = s.split(':'); return 60 * Number(p[0]) + Number(p[1]); }

  /* Wrong times: measured from the wrong end of the day, or a guess with no sum. Times are rounded to 5 minutes. */
  var DAYS = [
    { id: 'd1', ago: 3500, icon: 'mound', options: ['05:20', '18:40', '12:00'], answer: 0, name: q('Dấu vết sự sống, khoảng 3,5 tỉ năm trước.', 'Traces of life, about 3.5 billion years ago.'),
      why: q('Trái Đất ra đời được 1 tỉ năm thì có, tức là sau 0 giờ 5 giờ 20 phút.', 'That is 1 billion years after Earth formed, or 5 hours 20 minutes into the day.') },
    { id: 'd2', ago: 2400, icon: 'bubble', options: ['17:00', '12:50', '11:10'], answer: 2, name: q('Oxygen bắt đầu tích lại trong không khí, khoảng 2,4 tỉ năm trước.', 'Oxygen starts to build up in the air, about 2.4 billion years ago.'),
      why: q('Còn 2,4 tỉ năm nữa mới tới nửa đêm, tức là còn khoảng 12 giờ 50 phút.', 'There are 2.4 billion years left before midnight, which is about 12 hours 50 minutes.') },
    { id: 'd3', ago: 1650, icon: 'cell', options: ['08:50', '19:30', '15:10'], answer: 2, name: q('Hoá thạch tế bào có nhân, khoảng 1,65 tỉ năm trước.', 'Fossil cells with a nucleus, about 1.65 billion years ago.'),
      why: q('1,65 tỉ năm dài khoảng 8 giờ 50 phút, đếm lùi từ nửa đêm. Quá nửa ngày rồi mà vẫn toàn sinh vật bé xíu.', '1.65 billion years is about 8 hours 50 minutes, counted back from midnight. Over half the day is gone and life is still tiny.') },
    { id: 'd4', ago: 575, icon: 'frond', options: ['15:30', '20:55', '03:05'], answer: 1, name: q('Sinh vật lớn ở biển, khoảng 575 triệu năm trước.', 'Large sea creatures, about 575 million years ago.'),
      why: q('575 triệu năm dài khoảng 3 giờ 5 phút, đếm lùi từ nửa đêm.', '575 million years is about 3 hours 5 minutes, counted back from midnight.') },
    { id: 'd5', ago: 470, icon: 'plant', options: ['02:30', '21:30', '18:00'], answer: 1, name: q('Cây đầu tiên trên cạn, khoảng 470 triệu năm trước.', 'The first land plants, about 470 million years ago.'),
      why: q('470 triệu năm dài khoảng 2 giờ 30 phút, đếm lùi từ nửa đêm.', '470 million years is about 2 hours 30 minutes, counted back from midnight.') },
    { id: 'd6', ago: 230, icon: 'dino', options: ['22:45', '01:15', '20:00'], answer: 0, name: q('Những khủng long đầu tiên, khoảng 230 triệu năm trước.', 'The first dinosaurs, about 230 million years ago.'),
      why: q('230 triệu năm dài khoảng 1 giờ 15 phút, đếm lùi từ nửa đêm. Khủng long đến muộn lắm.', '230 million years is about 1 hour 15 minutes, counted back from midnight. Dinosaurs came very late.') }
  ];
  /* layers from top to bottom: a fossil (or two), an ash age in million years, or nothing. hot: layers framed after the guess. */
  var MY = function (n, vi, en) { return q(vi + ' ' + n + ' triệu năm', en + ' ' + n + ' million years'); };
  var ROCKS = [
    { id: 'r1', layers: [[], ['shell'], [], ['leaf']], hot: [3], options: [q('Con ốc', 'The snail'), q('Chiếc lá', 'The leaf'), q('Cùng một thời', 'Both at once')], answer: 1, ask: q('Vách đá chưa bị xáo trộn. Con ốc và chiếc lá, cái nào sống trước?', 'This cliff has not been disturbed. Which lived first, the snail or the leaf?'),
      why: q('Lớp có chiếc lá nằm dưới nên lắng xuống trước.', 'The layer with the leaf is lower, so it settled first.') },
    { id: 'r2', layers: [[], 200, ['fish'], 240], hot: [2], options: [q('Từ 200 đến 240 triệu năm', 'From 200 to 240 million years'), MY(240, 'Hơn', 'More than'), MY(200, 'Dưới', 'Less than')], answer: 0, ask: q('Vách đá chưa bị xáo trộn. Con cá bao nhiêu tuổi?', 'This cliff has not been disturbed. How old is the fish?'),
      why: q('Con cá trẻ hơn lớp tro nằm dưới và cổ hơn lớp tro nằm trên.', 'The fish is younger than the ash below it and older than the ash above it.') },
    { id: 'r3', layers: [[], [], 310, ['leaf']], hot: [3], options: [MY(310, 'Hơn', 'More than'), MY(310, 'Dưới', 'Less than'), MY(310, 'Đúng', 'Exactly')], answer: 0, ask: q('Vách đá chưa bị xáo trộn. Chiếc lá bao nhiêu tuổi?', 'This cliff has not been disturbed. How old is the leaf?'),
      why: q('Chiếc lá đã bị vùi rồi tro mới phủ lên. Ta chỉ biết tuổi ít nhất của nó.', 'The leaf was already buried when the ash fell on top. We know only its least possible age.') },
    { id: 'r4', layers: [[], ['shell'], 90, []], hot: [1], options: [MY(90, 'Hơn', 'More than'), MY(90, 'Đúng', 'Exactly'), MY(90, 'Dưới', 'Less than')], answer: 2, ask: q('Vách đá chưa bị xáo trộn. Con ốc bao nhiêu tuổi?', 'This cliff has not been disturbed. How old is the snail?'),
      why: q('Tro có trước, lớp chứa con ốc lắng lên trên sau đó.', 'The ash came first; the layer with the snail settled on it later.') },
    { id: 'r5', turned: true, layers: [['leaf'], [], ['fish'], ['shell']], hot: [0], options: [q('Con ốc', 'The snail'), q('Con cá', 'The fish'), q('Chiếc lá', 'The leaf')], answer: 2, ask: q('Người ta biết chắc vách này đã bị **lật úp** khi núi trồi lên. Hoá thạch nào cổ nhất?', 'We know this cliff was turned **upside down** as mountains rose. Which fossil is the oldest?'),
      why: q('Bị lật úp thì lớp từng ở dưới cùng nay lại ở trên cùng.', 'After turning over, the layer that was at the bottom is now at the top.') },
    { id: 'r6', layers: [[], [], ['fish', 'leaf'], []], hot: [2], options: [q('Con cá sống trước', 'The fish lived first'), q('Gần như cùng thời', 'At about the same time'), q('Chiếc lá sống trước', 'The leaf lived first')], answer: 1, ask: q('Vách đá chưa bị xáo trộn. Con cá và chiếc lá nằm trong cùng một lớp. Chúng sống lúc nào?', 'This cliff has not been disturbed. The fish and the leaf lie in the same layer. When did they live?'),
      why: q('Cùng nằm trong một lớp bùn thì bị vùi vào khoảng cùng thời.', 'Things in the same layer of mud were buried at about the same time.') }
  ];
  var GAMES = [
    { id: 'day', task: 'b9lh-t1', name: q('Một ngày', 'One day'), cases: DAYS },
    { id: 'cliff', task: 'b9lh-t2', name: q('Vách đá', 'The cliff'), cases: ROCKS }
  ];
  var NEED = 4;
  function ask(g, c) { return g ? c.ask : q(c.name.vi + ' Lúc đó là mấy giờ?', c.name.en + ' What time is that?'); }
  function option(g, c, i) { return g ? c.options[i] : q(c.options[i], c.options[i]); }

  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534';
  function path(d, line, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + line + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, line) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2"/>'; }
  var ICON = {
    shell: path('M-20,12 Q-24,-18 2,-18 Q24,-16 22,6 Q20,14 8,14 Z', '#78350f', 2.5, '#fde68a') + path('M14,4 Q12,-10 0,-10 Q-12,-8 -10,2 Q-6,9 2,5 Q6,0 0,-2', '#78350f', 2.5),
    leaf: path('M-24,10 Q-10,-20 24,-14 Q16,16 -24,10 Z', '#14532d', 2.5, '#86efac') + path('M-24,10 L18,-10 M-8,3 L-6,-8 M2,-2 L4,-12 M-6,2 L4,8 M4,-3 L14,2', '#14532d', 2),
    fish: path('M-14,0 Q4,-18 26,0 Q4,18 -14,0 L-28,-12 V12 Z', '#1e3a8a', 2.5, '#93c5fd') + dot(15, -3, 2, INK, INK),
    mound: path('M-24,16 Q-24,-16 0,-16 Q24,-16 24,16 Z', '#44403c', 2.5, '#a8a29e') + path('M-15,16 Q-15,-6 0,-6 Q15,-6 15,16 M-7,16 Q-7,4 0,4 Q7,4 7,16', '#44403c', 2),
    bubble: dot(-12, 6, 9, '#ffffff', '#1d4ed8') + dot(9, 9, 7, '#ffffff', '#1d4ed8') + dot(3, -10, 8, '#ffffff', '#1d4ed8'),
    cell: dot(0, 0, 18, '#bbf7d0', GREEN) + dot(0, 0, 6, '#7c3aed', '#4c1d95'),
    frond: path('M0,18 V-18 M0,10 L-13,2 M0,10 L13,2 M0,0 L-11,-8 M0,0 L11,-8 M0,-9 L-7,-16 M0,-9 L7,-16', '#9d174d', 4),
    plant: path('M0,18 V-2 L-9,-13 M0,-2 L9,-13', GREEN, 4) + dot(-10, -15, 4, '#fde047', GREEN) + dot(10, -15, 4, '#fde047', GREEN),
    dino: '<g transform="translate(0 14) scale(0.3)">' + path('M-92,-2 Q-60,-34 -30,-46 Q0,-60 30,-44 Q48,-62 54,-92 Q56,-108 74,-106 Q86,-102 84,-94 Q74,-90 70,-90 Q66,-50 44,-22 L42,8 H28 L24,-14 H-10 L-14,8 H-28 L-32,-18 Q-60,-14 -92,-2 Z', '#14532d', 6, '#84cc16') + '</g>'
  };
  function put(name, x, y) { return '<g class="icon" data-i="' + name + '" transform="translate(' + x + ' ' + y + ')">' + ICON[name] + '</g>'; }

  /* ---------- the day, to scale: 14.5 units for an hour ---------- */
  var X0 = 26, HOUR = 14.5;
  function xAt(min) { return Math.round((X0 + min / 60 * HOUR) * 10) / 10; }
  function dayPic(c, shown) {
    var s = '<rect x="26" y="96" width="348" height="26" fill="#bfdbfe" stroke="' + INK + '" stroke-width="2"/>', d = '', h;
    for (h = 0; h <= 24; h++) d += 'M' + xAt(60 * h) + ',122 V' + (h % 6 ? 128 : 134) + ' ';
    s += path(d, INK, 2);
    [0, 6, 12, 18, 24].forEach(function (n) { s += KL.svg.t(xAt(60 * n) + (n === 24 ? -3 : 0), 158, String(n), String(n), { size: 22, weight: 700, fill: INK }); });
    if (!shown) return s;
    var x = xAt(minuteOf(c.ago));
    if (shown.pick != null && shown.pick !== c.answer) s += '<path class="guess" d="M' + xAt(toMin(c.options[shown.pick])) + ',90 V128" fill="none" stroke="' + RED + '" stroke-width="4" stroke-dasharray="5 5"/>';
    return s + '<path class="mark" d="M' + x + ',72 V122" fill="none" stroke="' + GREEN + '" stroke-width="5"/>' + put(c.icon, Math.min(x, 366), 44);
  }
  var FILLS = ['#fde68a', '#d6d3d1', '#fdba74', '#cbd5e1'];
  function rockPic(c, shown) {
    var s = '';
    c.layers.forEach(function (l, i) {
      var y = 12 + 56 * i, ash = typeof l === 'number';
      s += '<rect class="layer" x="20" y="' + y + '" width="300" height="56" fill="' + (ash ? '#f1f5f9' : FILLS[i]) + '" stroke="#78716c" stroke-width="2"/>';
      if (ash) s += KL.svg.t(170, y + 22, 'Tro ' + l + ' triệu năm', 'Ash, ' + l + ' million years', { size: 22, weight: 700, fill: INK });
      else l.forEach(function (name, k) { s += put(name, l.length > 1 ? 100 + 140 * k : 170, y + 29); });
    });
    if (!shown) return s;
    c.hot.forEach(function (i) { s += '<rect class="hot" x="23" y="' + (15 + 56 * i) + '" width="294" height="50" fill="none" stroke="' + RED + '" stroke-width="5"/>'; });
    return s + '<g class="young" data-to="' + (c.turned ? 'down' : 'up') + '">' + (c.turned ? KL.svg.arrow(352, 24, 352, 224, INK) : KL.svg.arrow(352, 224, 352, 24, INK)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new question right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining questions are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b9-lifeh-w', '.b9lh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9lh .wk-seg{flex-wrap:wrap}.b9lh .wk-seg button{min-height:46px;min-width:48px}.b9lh .wk-group{margin-top:.6rem}.b9lh .wk-note,.b9lh .wk-readout{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b9lh'), redraw = [];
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
    var pics = [KL.svg.create(400, 176, { alt: q('Thanh dài một ngày, chia từ 0 đến 24 giờ, vẽ đúng tỉ lệ; đoán xong mới hiện vị trí của sự kiện', 'A bar for one day from 0 to 24 hours, to scale; the event shows after the guess') }),
      KL.svg.create(400, 248, { alt: q('Vách đá bốn lớp có hoá thạch và tro núi lửa; đoán xong mới khoanh lớp đá và hiện mũi tên', 'A cliff of four layers with fossils and ash; the frame and arrow show after the guess') })];
    pics.forEach(function (p) { p.setAttribute('data-role', 'picture'); });
    var boxes = pics.map(function (p) { return h('div', null, [p]); });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var help = h('div.wk-note', { 'data-role': 'help' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(help);
    wrap.appendChild(say);
    boxes.forEach(function (b) { wrap.appendChild(b); });
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: option(st.game, now(), i) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    var HELP = [q('Trái Đất ra đời lúc 0 giờ, bây giờ là 24 giờ. 1 tỉ năm dài 5 giờ 20 phút, 100 triệu năm dài 32 phút.', 'Earth forms at 0:00 and now is 24:00. 1 billion years lasts 5 hours 20 minutes, 100 million years lasts 32 minutes.'),
      q('Con xem kĩ hoá thạch nằm ở lớp nào, trên hay dưới lớp tro.', 'Look closely at which layer holds the fossil, above or below the ash.')];
    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another question.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), join(c.why, g ? q(' Mũi tên chỉ từ cổ sang trẻ.', ' The arrow runs from old to young.') : null)), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(help).appendChild(bi(HELP[st.game]));
      clear(say).appendChild(bi(ask(st.game, now())));
      boxes.forEach(function (b, i) { b.hidden = i !== st.game; });
      pics[st.game].innerHTML = '<rect width="400" height="' + (st.game ? 248 : 176) + '" rx="16" fill="#f8fafc"/>' + (st.game ? rockPic : dayPic)(now(), st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, minuteOf: minuteOf, toMin: toMin, xAt: xAt, DAYS: DAYS, ROCKS: ROCKS, GAMES: GAMES, NEED: NEED, option: option };
  KL.registerWidget('b9-life-history/deep-time', mount);
})(typeof window !== 'undefined' ? window : globalThis);
