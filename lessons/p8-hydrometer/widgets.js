/* Widget for p8-hydrometer: guess first, then see. Game 1: the same tube in another liquid, does it float higher, the same or deeper?
 * Game 2: does this way of measuring read too high, right or too low? Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NEED = 4;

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

  /* ---------- game 1: the tube is 80 px deep in fresh water; depth = in the other glass (enlarged, only the direction matters) ---------- */
  var FLOAT = {
    up: { vi: 'Nổi cao hơn', en: 'It floats higher' },
    same: { vi: 'Vẫn y như cũ', en: 'Just the same' },
    down: { vi: 'Chìm sâu hơn', en: 'It sinks deeper' }
  };
  var WATERS = [
    { id: 'sugar', name: { vi: 'Thêm đường', en: 'Add sugar' }, kind: { vi: 'Con khuấy tan mười thìa đường vào nước.', en: 'You stir ten spoons of sugar into the water until it dissolves.' }, result: 'up', depth: 58, fill: '#fde68a', order: ['down', 'up', 'same'],
      why: { vi: 'Đường tan làm khối lượng riêng của nước tăng lên, giống như muối.', en: 'Dissolved sugar makes the water denser, just as salt does.' } },
    { id: 'tub', name: { vi: 'Chậu to', en: 'Big tub' }, kind: { vi: 'Con thả ống sang một chậu to đựng cùng thứ nước ấy, cùng nhiệt độ.', en: 'You move the tube to a big tub of the same water at the same temperature.' }, result: 'same', depth: 80, fill: '#dbeafe', order: ['down', 'same', 'up'],
      why: { vi: 'Nhiều nước hơn nhưng khối lượng riêng không đổi, nên độ chìm không đổi.', en: 'There is more water but its density is the same, so the depth is the same.' } },
    { id: 'oil', name: { vi: 'Dầu ăn', en: 'Cooking oil' }, kind: { vi: 'Con lau khô ống rồi thả vào cốc dầu ăn.', en: 'You dry the tube and put it in a glass of cooking oil.' }, result: 'down', depth: 98, fill: '#fef08a', order: ['down', 'same', 'up'],
      why: { vi: 'Dầu ăn có khối lượng riêng nhỏ hơn nước, nên ống phải gạt ra nhiều dầu hơn.', en: 'Oil is less dense than water, so the tube has to push more of it aside.' } },
    { id: 'sea', name: { vi: 'Nước biển', en: 'Sea water' }, kind: { vi: 'Con thả ống vào cốc nước biển.', en: 'You put the tube in a glass of sea water.' }, result: 'up', depth: 70, fill: '#93c5fd', order: ['up', 'down', 'same'],
      why: { vi: 'Nước biển có muối tan nên khối lượng riêng lớn hơn nước ngọt.', en: 'Sea water has dissolved salt, so it is denser than fresh water.' } },
    { id: 'hot', name: { vi: 'Nước nóng', en: 'Hot water' }, kind: { vi: 'Người lớn thay bằng nước ngọt nóng.', en: 'An adult swaps in hot fresh water.' }, result: 'down', depth: 90, fill: '#fecaca', order: ['up', 'same', 'down'],
      why: { vi: 'Nước nóng nở ra nên khối lượng riêng giảm đi một chút.', en: 'Hot water has expanded, so it is a little less dense.' } },
    { id: 'pebble', name: { vi: 'Thả sỏi', en: 'Add a pebble' }, kind: { vi: 'Con thả một viên sỏi sạch vào cốc. Sỏi nằm dưới đáy, không chạm vào ống.', en: 'You drop a clean pebble into the glass. It lies on the bottom, away from the tube.' }, result: 'same', depth: 80, fill: '#dbeafe', order: ['up', 'down', 'same'],
      why: { vi: 'Mực nước trong cốc dâng lên, nhưng sỏi không tan nên nước vẫn là nước ấy.', en: 'The water level rises, but the pebble does not dissolve, so the water is the same.' } }
  ];

  /* ---------- game 2: the true density is 1020; read = what is read this way (made up, only the direction matters) ---------- */
  var READ = {
    high: { vi: 'Cao hơn thật', en: 'Too high' },
    right: { vi: 'Sát với thật', en: 'About right' },
    low: { vi: 'Thấp hơn thật', en: 'Too low' }
  };
  var ERRORS = [
    { id: 'bubbles', name: { vi: 'Đầy bọt', en: 'Bubbles' }, kind: { vi: 'Bạn thả phù kế vào rồi đọc luôn, quanh bầu còn đầy bọt khí.', en: 'Your friend drops it in and reads at once, with bubbles all over the bulb.' }, result: 'high', read: 1030, order: ['right', 'low', 'high'],
      why: { vi: 'Bọt khí như những cái phao nhỏ, nâng phù kế lên.', en: 'The bubbles act like tiny floats and lift the hydrometer.' } },
    { id: 'leak', name: { vi: 'Rỉ nước', en: 'A leak' }, kind: { vi: 'Phù kế bị nứt, một ít nước đã rỉ vào trong.', en: 'The hydrometer is cracked and a little water has got inside.' }, result: 'low', read: 1010, order: ['low', 'right', 'high'],
      why: { vi: 'Nước bên trong làm phù kế nặng thêm nên nó chìm sâu hơn.', en: 'The water inside makes it heavier, so it sinks deeper.' } },
    { id: 'less', name: { vi: 'Ít nước hơn', en: 'Less water' }, kind: { vi: 'Bạn chỉ rót hai phần ba ống đong. Phù kế vẫn nổi tự do, đứng yên.', en: 'Your friend fills only two thirds of the jar. The hydrometer still floats freely and is still.' }, result: 'right', read: 1020, order: ['right', 'high', 'low'],
      why: { vi: 'Miễn là phù kế nổi tự do thì nhiều hay ít nước đều cho cùng một số.', en: 'As long as it floats freely, more or less water gives the same number.' } },
    { id: 'bottom', name: { vi: 'Chạm đáy', en: 'On the bottom' }, kind: { vi: 'Nước quá nông, bầu phù kế đứng hẳn trên đáy ống đong.', en: 'The water is too shallow, and the bulb stands on the bottom of the jar.' }, result: 'high', read: 1034, order: ['low', 'high', 'right'],
      why: { vi: 'Đáy ống đỡ phù kế, không cho nó chìm tới chỗ cần chìm.', en: 'The bottom holds it up and stops it sinking as far as it should.' } },
    { id: 'mud', name: { vi: 'Dính bùn', en: 'Mud on top' }, kind: { vi: 'Đầu thân phù kế, phần nhô trên mặt nước, còn dính một cục bùn.', en: 'A lump of mud sticks to the top of the stem, above the water.' }, result: 'low', read: 1008, order: ['high', 'low', 'right'],
      why: { vi: 'Cục bùn đè thêm lên phù kế nên nó chìm sâu hơn.', en: 'The mud adds weight, so it sinks deeper.' } },
    { id: 'wait', name: { vi: 'Xoay rồi chờ', en: 'Twirl and wait' }, kind: { vi: 'Bạn xoay phù kế cho bong bọt, chờ nó đứng yên giữa ống rồi mới đọc.', en: 'Your friend twirls it to shake off bubbles and waits until it is still in the middle.' }, result: 'right', read: 1020, order: ['low', 'high', 'right'],
      why: { vi: 'Phù kế nổi tự do, không bị thứ gì nâng lên hay kéo xuống.', en: 'It floats freely; nothing lifts it or pulls it down.' } }
  ];

  function reached(list, ok) {
    var got = list.filter(function (c) { return ok[c.id]; }), kinds = {};
    got.forEach(function (c) { kinds[c.result] = true; });
    return [got.length >= NEED, got.length >= NEED && Object.keys(kinds).length === 3];
  }

  /* ---------- pictures ---------- */
  var INK = '#0f172a';
  function text(x, y, vi, en, size, fill) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK }); }
  function box(x, y, w, h, fill, stroke, cls, more) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + (more || '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="3"/>'; }
  function glass(x, w, fill, top) { return box(x, top, w, 190 - top, fill) + '<path d="M' + x + ',24 V190 H' + (x + w) + ' V24" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>'; }
  function tube(cx, surf, depth, cls) { return box(cx - 10, surf + depth - 118, 20, 118, '#ffffff', INK, cls, ' data-depth="' + depth + '"') + box(cx - 10, surf + depth - 20, 20, 20, '#c2410c', INK); }
  /** left: the tube in fresh water; right: the other glass, the tube only after the guess */
  function drawWater(c, open) {
    var wide = c.id === 'tub', x = wide ? 210 : 235, w = wide ? 170 : 120, surf = c.id === 'pebble' ? 54 : 66;
    return '<rect width="400" height="250" rx="16" fill="#e8edf4"/>' + glass(45, 120, '#dbeafe', 66) + tube(105, 66, 80, 'before') + text(105, 216, 'Nước ngọt', 'Fresh water') + glass(x, w, c.fill, surf) +
      (c.id === 'pebble' ? '<ellipse cx="258" cy="180" rx="16" ry="9" fill="#64748b" stroke="#0f172a" stroke-width="2"/>' : '') + text(295, 216, c.name.vi, c.name.en) + (open ? tube(295, surf, c.depth, 'after') : text(295, 134, '?', '?', 34));
  }
  /** 1000 at y = 40, 1040 at y = 184: 3.6 px for 1 (the marks of so short a scale are almost even) */
  function ry(v) { return 40 + (v - 1000) * 3.6; }
  function drawError(c, open) {
    var s = '<rect width="400" height="250" rx="16" fill="#e8edf4"/>' + box(180, 20, 48, 196, '#ffffff', INK), v;
    for (v = 1000; v <= 1040; v += 10) s += '<path d="M182,' + ry(v) + ' h' + (v % 20 ? 16 : 26) + '" stroke="#0f172a" stroke-width="3"/>';
    s += '<path class="true" data-y="' + ry(1020) + '" d="M124,' + ry(1020) + ' H170 m-12,-9 l12,9 l-12,9" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + text(76, ry(1020) + 4, 'Thật', 'True', 22, '#15803d') +
      text(60, 46, '1 000', '1,000') + text(60, 190, '1 040', '1,040');
    if (!open) return s + text(300, ry(1020) + 10, '?', '?', 34);
    return s + '<path class="seen" data-y="' + ry(c.read) + '" d="M284,' + ry(c.read) + ' H238 m12,-9 l-12,9 l12,9" fill="none" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + text(338, ry(c.read) + 4, 'Đọc', 'Read', 22, '#1d4ed8');
  }

  var GAMES = {
    water: { tasks: ['water-four', 'water-all'], list: WATERS, height: 250, tab: { vi: 'Đổi cốc nước', en: 'Change the water' }, pickCase: { vi: 'Đổi thế nào?', en: 'What changes?' }, labels: FLOAT,
      ask: function (c) { return { vi: 'Ống đang nổi trong nước ngọt mát. ' + c.kind.vi + ' Khi đứng yên, ống thế nào so với lúc đầu?', en: 'The tube floats in cool fresh water. ' + c.kind.en + ' When it comes to rest, how does it sit compared with before?' }; }, draw: drawWater,
      alt: { vi: 'Bên trái là ống nổi trong nước ngọt; bên phải là cốc đã đổi, đoán xong mới hiện ống', en: 'On the left the tube in fresh water; on the right the changed glass, where the tube shows only after the guess' } },
    error: { tasks: ['error-four', 'error-all'], list: ERRORS, height: 250, tab: { vi: 'Soi lỗi đo', en: 'Spot the error' }, pickCase: { vi: 'Bạn con đo thế nào?', en: 'How is it measured?' }, labels: READ,
      ask: function (c) { return { vi: 'Nước này có khối lượng riêng thật là 1\u00a0020\u00a0kg/m³. ' + c.kind.vi + ' Số đọc được sẽ thế nào?', en: 'The true density of this water is 1,020\u00a0kg/m³. ' + c.kind.en + ' What will the reading be like?' }; }, draw: drawError,
      alt: { vi: 'Thân phù kế, số nhỏ ở trên, số lớn ở dưới, mũi tên chỉ số thật; đoán xong mới hiện số đọc được', en: 'A hydrometer stem, small numbers on top and big ones below, with an arrow at the true value; the reading shows only after the guess' } }
  };

  function floatLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('p8-hydrometer-w', '.p8hy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8hy .wk-seg{flex-wrap:wrap}.p8hy .wk-seg button{min-height:46px;min-width:48px}.p8hy .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8hy'), redraw = [], mode = 'water';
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

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['water', 'error'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return { vi: g.labels[c.result].vi + '. ' + c.why.vi, en: g.labels[c.result].en + '. ' + c.why.en }; }
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
          reached(g.list, b.ok).forEach(function (yes, k) { if (yes) ctx.done(g.tasks[k]); });
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || { vi: 'Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', en: 'Guess first, then see the result. Right so far: ' + b.count() + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  floatLab.model = { marks: marks, WATERS: WATERS, ERRORS: ERRORS, NEED: NEED, reached: reached };
  KL.registerWidget('p8-hydrometer/float-lab', floatLab);
})(typeof window !== 'undefined' ? window : globalThis);
