/* Widget for b8-first-aid: read the signs, guess the first action, then see why. Only the first guess of each case counts.
 * Game 1: where the check stops (danger, response, breathing). Game 2: bleeding, broken bone or stroke. Sources: see lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    function free() { Object.keys(lock).forEach(function (k) { delete lock[k]; }); }
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) { ok[id] = true; out.freed = Object.keys(lock).length > 0; free(); }
        else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) { out.reopened = true; free(); }
        }
        return out;
      }
    };
  }

  /* ---------- game 1: signs = [safe, responds, breathes normally]; the first "no" decides ---------- */
  var FIRST = {
    far: q('Đứng xa, gọi người lớn', 'Stay back, call an adult'),
    cpr: q('Gọi 115, ép tim theo lời 115', 'Call 115, compress as told'),
    watch: q('Gọi 115, theo dõi hơi thở', 'Call 115, watch the breathing')
  };
  function decide(signs) { return !signs[0] ? 'far' : !signs[2] ? 'cpr' : 'watch'; }
  var PEOPLE = [
    { id: 'pond', name: q('Dưới ao', 'In a pond'), signs: [false, true, true], scene: 'water', order: ['far', 'cpr', 'watch'],
      ask: q('Một bạn trượt chân xuống ao sâu, đang chới với cách bờ vài mét.', 'A child slipped into a deep pond and is struggling a few metres from the bank.'),
      why: q('Nước sâu nguy hiểm cho cả người cứu. Con đứng trên bờ, gọi người lớn, ném phao hay vật nổi cho bạn.', 'Deep water is dangerous for the rescuer too. Stay on the bank, call an adult and throw something that floats.') },
    { id: 'bench', name: q('Ghế đá', 'Park bench'), signs: [true, false, false], scene: 'tree', order: ['watch', 'far', 'cpr'],
      ask: q('Trong công viên yên tĩnh, một ông gục xuống. Gọi và vỗ vai đều không đáp, ngực nằm im.', 'In a quiet park an old man collapses. He does not answer a call or a tap, and his chest is still.'),
      why: q('Không đáp, không thở thì máu đang thiếu oxygen. Người lớn ép tim ngay, 115 hướng dẫn qua điện thoại.', 'No response and no breathing: the blood is running out of oxygen. An adult starts compressions at once, guided by 115.') },
    { id: 'bus', name: q('Bến xe', 'Bus stop'), signs: [true, false, true], scene: 'bus', order: ['far', 'cpr', 'watch'],
      ask: q('Ở nhà chờ xe buýt, một anh nằm trên ghế. Gọi to không tỉnh, ngực lên xuống đều.', 'At a bus shelter a young man lies on the seat. Loud calls do not wake him, but his chest rises and falls evenly.'),
      why: q('Anh vẫn thở đều nên chưa cần ép tim. Gọi không tỉnh vẫn là cấp cứu, phải trông hơi thở tới khi xe đến.', 'He is breathing evenly, so no compressions now. Not waking up is still an emergency: watch the breathing until help comes.') },
    { id: 'run', name: q('Đường chạy', 'Running track'), signs: [true, false, false], scene: 'track', order: ['far', 'cpr', 'watch'],
      ask: q('Trên sân tập vắng, một cô đang chạy bộ thì ngã xuống. Cô không đáp, không thấy thở.', 'On an empty track a woman falls while jogging. She does not answer and is not breathing.'),
      why: q('Người khoẻ mạnh cũng có thể ngừng tim. Mỗi phút chờ là não thêm một phút thiếu oxygen.', 'A healthy person’s heart can stop too. Every minute of waiting is one more minute without oxygen for the brain.') },
    { id: 'bricks', name: q('Công trường', 'Building site'), signs: [false, false, true], scene: 'bricks', order: ['cpr', 'far', 'watch'],
      ask: q('Dưới chân giàn giáo, một chú thợ nằm im. Phía trên gạch vẫn đang rơi.', 'A worker lies still at the foot of some scaffolding. Bricks are still falling from above.'),
      why: q('Gạch còn rơi thì ai chạy vào cũng có thể bị thương. Con lùi ra, gọi người lớn và báo 115.', 'While bricks fall, anyone who runs in may be hurt. Move back, call an adult and tell 115.') },
    { id: 'floor', name: q('Trong bếp', 'Kitchen'), signs: [true, false, true], scene: 'home', order: ['watch', 'far', 'cpr'],
      ask: q('Bà nằm trên sàn bếp khô ráo. Gọi thì bà chỉ ú ớ, mắt nhắm, ngực vẫn lên xuống đều.', 'Grandma lies on the dry kitchen floor. She only mumbles, eyes closed, and her chest rises and falls evenly.'),
      why: q('Bà còn thở đều nhưng không tỉnh hẳn. Con gọi 115, gọi người lớn và nhìn ngực bà liên tục.', 'She breathes evenly but is not fully awake. Call 115, call an adult and keep watching her chest.') }
  ];

  /* ---------- game 2 ---------- */
  var ACT = {
    press: q('Ép chặt chỗ chảy máu', 'Press on the bleeding'),
    still: q('Giữ yên chỗ đau', 'Keep the sore part still'),
    time: q('Gọi 115, ghi lại giờ', 'Call 115, note the time')
  };
  var HURT = [
    { id: 'knife', name: q('Dao cứa', 'Knife cut'), result: 'press', spot: 'hand', order: ['still', 'press', 'time'],
      ask: q('Anh Tú gọt dưa, dao cứa vào bàn tay, máu chảy nhiều.', 'Tu was peeling a melon. The knife cut his hand and it is bleeding a lot.'),
      why: q('Ép bằng khăn sạch làm máu chảy chậm lại, cục máu đông có thời gian bịt chỗ rách.', 'Pressing with a clean cloth slows the blood, so a clot has time to plug the cut.') },
    { id: 'dinner', name: q('Bữa cơm', 'At dinner'), result: 'time', spot: 'arm', order: ['time', 'press', 'still'],
      ask: q('Bố đang ăn cơm thì rơi đũa, một tay yếu hẳn, nói ngọng. Bố không ngã, không đau.', 'At dinner Dad drops his chopsticks. One arm is suddenly weak and his speech is slurred. He did not fall and feels no pain.'),
      why: q('Tay yếu và nói ngọng tới đột ngột, không do ngã, là dấu hiệu đột quỵ. Không cho bố ăn uống thêm.', 'Sudden weakness and slurred speech without a fall are signs of a stroke. Give him no more food or drink.') },
    { id: 'tree', name: q('Ngã cây', 'Fall from a tree'), result: 'still', spot: 'shin', order: ['still', 'time', 'press'],
      ask: q('Một bạn ngã từ trên cây. Cẳng chân sưng to, cong lạ, da không rách.', 'A child fell out of a tree. The lower leg is swollen and oddly bent, but the skin is not cut.'),
      why: q('Cẳng chân cong lạ sau cú ngã có thể đã gãy. Để yên đúng tư thế đó, không kéo thẳng.', 'A leg bent oddly after a fall may be broken. Leave it exactly as it is and do not pull it straight.') },
    { id: 'step', name: q('Bậc thềm', 'Stone step'), result: 'press', spot: 'shin', order: ['time', 'still', 'press'],
      ask: q('Mai vấp bậc thềm, bắp chân chảy máu thành dòng. Bạn vẫn co duỗi chân bình thường.', 'Mai tripped on a step and blood is running down her calf. She can still bend and stretch the leg as usual.'),
      why: q('Chân cử động bình thường nên việc gấp nhất là máu đang chảy. Ép chặt vào chỗ đó.', 'The leg moves normally, so the bleeding is the urgent thing. Press firmly on it.') },
    { id: 'bike', name: q('Ngã xe đạp', 'Bike fall'), result: 'still', spot: 'arm', order: ['press', 'time', 'still'],
      ask: q('Nam ngã xe đạp, đau nhói ở vai nên không nhấc tay lên được. Bạn vẫn nói rõ ràng.', 'Nam fell off his bike. A sharp pain in his shoulder stops him lifting the arm. He speaks clearly.'),
      why: q('Tay không nhấc được vì đau sau cú ngã, không phải đột quỵ. Đỡ cho tay nằm yên rồi đi khám.', 'He cannot lift the arm because of pain after a fall, not a stroke. Support it, keep it still and see a doctor.') },
    { id: 'mirror', name: q('Soi gương', 'In the mirror'), result: 'time', spot: 'face', order: ['press', 'time', 'still'],
      ask: q('Ông soi gương thấy một bên miệng bỗng xệ xuống. Ông không đau gì.', 'Grandpa looks in the mirror: one side of his mouth has suddenly dropped. Nothing hurts.'),
      why: q('Mặt lệch đột ngột là dấu hiệu đột quỵ. Bác sĩ cần biết giờ bắt đầu để chọn cách chữa.', 'A face that drops suddenly is a sign of a stroke. Doctors need the starting time to choose the treatment.') }
  ];
  PEOPLE.forEach(function (c) { c.result = decide(c.signs); });

  var NEED = 4;
  /** [four right first guesses, and the right ones also cover all three results] */
  function reached(list, ok) {
    var got = list.filter(function (c) { return ok[c.id]; }), kinds = {};
    got.forEach(function (c) { kinds[c.result] = true; });
    return [got.length >= NEED, got.length >= NEED && Object.keys(kinds).length === 3];
  }

  /* ---------- pictures ---------- */
  var INK = '#1e293b', MUTED = '#475569', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#0f766e', SKIN = '#f5d0b0';
  function rect(x, y, w, h, fill, stroke, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>'; }
  function line(d, color, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function circle(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function text(x, y, t, size, fill) { return KL.svg.t(x, y, t.vi, t.en, { size: size || 22, weight: 700, fill: fill || INK }); }
  var BG = '<rect width="400" height="230" rx="16" fill="#f8fafc"/>';
  function lying(x, y) { return line('M' + (x + 72) + ',' + y + ' H' + (x + 126), INK, 13) + line('M' + (x + 22) + ',' + y + ' H' + (x + 72), BLUE, 22) + circle(x, y, 14, SKIN); }
  var SCENE = {
    water: line('M20,98 H110 L124,122', '#65a30d', 6) + rect(126, 84, 260, 36, '#bae6fd') + line('M140,84 q12,-9 24,0 q12,9 24,0 M300,84 q12,-9 24,0 q12,9 24,0', BLUE, 4) + line('M218,82 L204,56 M254,82 L268,56', SKIN, 9) + circle(236, 66, 14, SKIN),
    tree: line('M20,116 H380', '#65a30d', 6) + line('M66,112 V74', '#92400e', 10) + circle(66, 48, 28, '#86efac', GREEN) + line('M310,112 V88 M366,112 V88 M302,84 H374', MUTED, 7) + lying(140, 98),
    bus: line('M20,116 H380', MUTED, 5) + line('M70,112 V18 H330 V112', MUTED, 6) + rect(130, 84, 150, 14, '#fde68a', MUTED) + line('M146,100 V112 M264,100 V112', MUTED, 5) + lying(140, 68),
    track: rect(14, 78, 372, 42, '#fed7aa') + line('M20,86 H380 M20,114 H380', '#ea580c', 3) + lying(140, 98),
    bricks: line('M20,118 H380', MUTED, 5) + line('M250,114 V14 M360,114 V14 M250,28 H360 M250,68 H360', '#92400e', 6) + [[180, 22], [214, 50], [152, 58]].map(function (b) { return rect(b[0], b[1], 26, 14, '#f97316', INK); }).join('') + lying(96, 100),
    home: line('M20,116 H380', MUTED, 5) + rect(290, 44, 84, 70, '#e2e8f0', MUTED) + line('M304,60 H360 M332,76 V100', MUTED, 4) + lying(110, 98)
  };
  var CHECKS = [q('An toàn?', 'Safe?'), q('Đáp lời?', 'Responds?'), q('Thở đều?', 'Breathing?')];
  function drawPeople(c, open) {
    var stop = c.signs[0] ? (c.signs[2] ? 1 : 2) : 0;
    return BG + SCENE[c.scene] + CHECKS.map(function (t, i) {
      var x = 5 + i * 131, cx = x + 64, used = open && (i === 0 || c.signs[0]), yes = c.signs[i];
      return rect(x, 128, 128, 96, open && i === stop ? '#fef3c7' : '#ffffff', open && i === stop ? '#b45309' : '#cbd5e1') + text(cx, 152, t) +
        (used ? (yes ? '<path class="yes" d="M' + (cx - 12) + ',202 l8,9 l17,-19" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>'
          : '<path class="no" d="M' + (cx - 9) + ',193 l18,18 m0,-18 l-18,18" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>')
          : open ? '' : text(cx, 211, q('?', '?'), 24, MUTED));
    }).join('');
  }
  var SPOT = { hand: [164, 114], arm: [148, 86], shin: [128, 172], face: [110, 44] };
  function drawHurt(c, open) {
    var p = SPOT[c.spot], s = BG + line('M110,76 V136', BLUE, 30) + line('M124,76 L148,96 L164,114 M96,76 L74,100 L66,122', SKIN, 11) + line('M102,146 L94,204 M118,146 L130,204', INK, 13) + circle(110, 40, 20, SKIN) +
      line('M103,37 v1 M117,37 v1 M104,49 h12', INK, 3) + '<circle class="spot" cx="' + p[0] + '" cy="' + p[1] + '" r="19" fill="none" stroke="' + RED + '" stroke-width="4" stroke-dasharray="7 5"/>';
    s += rect(214, 28, 172, 174, '#ffffff', '#cbd5e1');
    if (!open) return s + text(300, 124, q('?', '?'), 34, MUTED);
    if (c.result === 'press') return s + '<g class="act-press">' + rect(262, 88, 76, 44, '#e0f2fe', BLUE) + line('M300,44 V78 M288,67 L300,80 L312,67', RED, 6) + '</g>' + text(300, 162, q('Ép chặt', 'Press'));
    if (c.result === 'still') return s + '<g class="act-still">' + line('M244,86 H356', SKIN, 22) + line('M238,108 H362', '#92400e', 9) + line('M268,70 V116 M332,70 V116', GREEN, 8) + '</g>' + text(300, 162, q('Giữ yên', 'Keep still'));
    return s + '<g class="act-time">' + circle(300, 88, 36, '#ffffff', BLUE) + line('M300,66 V88 L316,98', INK, 5) + '</g>' + text(300, 162, q('115 + giờ', '115 + time'));
  }

  var GAMES = {
    first: { tasks: ['first-four', 'first-kinds'], list: PEOPLE, tab: q('Việc đầu tiên', 'First action'), pickCase: q('Con chọn tình huống', 'Pick a case'), labels: FIRST, draw: drawPeople, end: q(' Việc đầu tiên là gì?', ' What comes first?'),
      alt: q('Cảnh có người gặp nạn và ba ô kiểm tra: an toàn, đáp lời, thở đều; đoán xong mới hiện kết quả', 'A scene with a person in trouble and three checks: safe, responds, breathing; results show only after the guess') },
    signs: { tasks: ['signs-four', 'signs-kinds'], list: HURT, tab: q('Nhìn dấu hiệu', 'Read the signs'), pickCase: q('Con chọn tình huống', 'Pick a case'), labels: ACT, draw: drawHurt, end: q(' Nên làm gì ngay?', ' What should be done now?'),
      alt: q('Hình người có vòng nét đứt ở chỗ có dấu hiệu; đoán xong mới hiện việc cần làm', 'A figure with a dashed ring at the place of the sign; the action shows only after the guess') }
  };

  function firstSteps(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-first-aid-w', '.b8fa .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8fa .wk-seg button{min-height:46px;min-width:48px}.b8fa .wk-group{margin-top:.6rem}');
    var wrap = h('div.b8fa'), redraw = [], mode = 'first';
    host.appendChild(wrap);
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), ['first', 'signs'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return q(g.labels[c.result].vi + '. ' + c.why.vi, g.labels[c.result].en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, 230, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = g.list[i].name;
          return { pressed: st.at === i, mark: m, label: q(n.vi + t, n.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          reached(g.list, b.ok).forEach(function (yes, k) { if (yes) ctx.done(g.tasks[k]); });
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(q(c.ask.vi + g.end.vi, c.ask.en + g.end.en))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  firstSteps.model = { PEOPLE: PEOPLE, HURT: HURT, decide: decide, marks: marks, NEED: NEED, reached: reached };
  KL.registerWidget('b8-first-aid/first-steps', firstSteps);
})(typeof window !== 'undefined' ? window : globalThis);
