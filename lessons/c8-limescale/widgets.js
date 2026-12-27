/* Widget for c8-limescale: guess first, then see. Game 1: boil a kettle of water with one thing dissolved in it: when does a white layer show?
 * Game 2: what does a liquid do to the crust, or must you stop? Only the first guess of each case counts. */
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
  function same(s) { return { vi: s, en: s }; }

  /* ---------- game 1: boil it ---------- */
  var LAYER = {
    crust: { vi: 'Có lớp trắng khi ấm vẫn còn nước', en: 'A white layer while there is still water' },
    dry: { vi: 'Cạn hết nước mới có lớp trắng', en: 'A white layer only once it is dry' },
    none: { vi: 'Cạn hết nước cũng không có gì', en: 'Nothing, even once it is dry' }
  };
  var WATERS = [
    { id: 'CaHCO32', name: same('Ca(HCO₃)₂'), kind: { vi: 'một muối tan, bị nhiệt phân huỷ', en: 'a soluble salt that heat breaks down' }, result: 'crust', order: ['crust', 'dry', 'none'],
      why: { vi: 'Nhiệt biến muối này thành CaCO₃ không tan. Nước còn đầy mà chất rắn đã tách ra.', en: 'Heat turns this salt into CaCO₃, which does not dissolve. The solid comes out while the kettle is still full.' } },
    { id: 'pure', name: { vi: 'Không có gì', en: 'Nothing' }, kind: { vi: 'gần như chỉ có nước, vì đây là nước cất', en: 'almost nothing but water, because it is distilled' }, result: 'none', order: ['dry', 'crust', 'none'],
      why: { vi: 'Nước bay hơi hết. Bên trong không có muối nào để ở lại.', en: 'All the water leaves as vapour. There was no salt in it to stay behind.' } },
    { id: 'NaCl', name: same('NaCl'), kind: { vi: 'muối ăn, tan tốt, không bị phân huỷ khi đun sôi', en: 'table salt, very soluble, not broken down by boiling' }, result: 'dry', order: ['none', 'crust', 'dry'],
      why: { vi: 'Nước còn nhiều thì muối ăn vẫn tan. Nước đi hết, muối mới hiện ra.', en: 'While there is plenty of water the salt stays dissolved. It shows once the water is gone.' } },
    { id: 'O2', name: { vi: 'Khí oxygen', en: 'Oxygen gas' }, kind: { vi: 'một chất khí, tan rất ít trong nước', en: 'a gas that dissolves very slightly in water' }, result: 'none', order: ['crust', 'none', 'dry'],
      why: { vi: 'Đun nóng thì khí thoát ra ngoài. Tan trong nước chưa chắc đã để lại chất rắn.', en: 'Heating drives the gas out. Being dissolved does not always mean leaving a solid.' } },
    { id: 'MgHCO32', name: same('Mg(HCO₃)₂'), kind: { vi: 'một muối tan, bị nhiệt phân huỷ', en: 'a soluble salt that heat breaks down' }, result: 'crust', order: ['none', 'crust', 'dry'],
      why: { vi: 'Muối này cũng bị phân huỷ, tạo ra chất rắn trắng của magnesium, hầu như không tan.', en: 'This salt breaks down too. It gives a white magnesium solid that hardly dissolves.' } },
    { id: 'CaCl2', name: same('CaCl₂'), kind: { vi: 'một muối tan tốt, không bị phân huỷ khi đun sôi', en: 'a very soluble salt, not broken down by boiling' }, result: 'dry', order: ['dry', 'none', 'crust'],
      why: { vi: 'Có calcium chưa đủ. CaCl₂ không bị phân huỷ nên vẫn tan, tới khi nước gần cạn.', en: 'Calcium alone is not enough. CaCl₂ does not break down, so it stays dissolved until the water is nearly gone.' } }
  ];

  /* ---------- game 2: pour it on the crust ---------- */
  var ACT = {
    fizz: { vi: 'Sủi bọt, cặn tan dần', en: 'It fizzes and the crust dissolves' },
    still: { vi: 'Cặn vẫn nguyên như cũ', en: 'The crust stays as it was' },
    stop: { vi: 'Nguy hiểm, phải dừng lại', en: 'Dangerous, stop' }
  };
  var POURS = [
    { id: 'lemon', name: { vi: 'Nước cốt chanh', en: 'Lemon juice' }, kind: { vi: 'Ấm đã nguội và rút điện. Người lớn rót nước cốt chanh vào.', en: 'The kettle is cool and unplugged. An adult pours in lemon juice.' }, result: 'fizz', order: ['still', 'fizz', 'stop'],
      why: { vi: 'Nước chanh có citric acid. Acid phản ứng với CaCO₃, sinh ra khí CO₂.', en: 'Lemon juice contains citric acid. The acid reacts with CaCO₃ and gives off CO₂.' } },
    { id: 'salt', name: { vi: 'Nước muối ăn', en: 'Salt water' }, kind: { vi: 'Ấm đã nguội và rút điện. Người lớn rót nước muối ăn vào.', en: 'The kettle is cool and unplugged. An adult pours in salt water.' }, result: 'still', order: ['still', 'stop', 'fizz'],
      why: { vi: 'NaCl không phải acid, cũng không phản ứng với CaCO₃.', en: 'NaCl is not an acid and does not react with CaCO₃.' } },
    { id: 'javel', name: { vi: 'Giấm trộn Javel', en: 'Vinegar + bleach' }, kind: { vi: 'Có người định trộn giấm với nước tẩy Javel rồi rót vào.', en: 'Someone wants to mix vinegar with bleach (Javel) and pour it in.' }, result: 'stop', order: ['stop', 'fizz', 'still'],
      why: { vi: 'Acid gặp nước Javel sinh ra khí chlorine độc. Không bao giờ trộn hai thứ này.', en: 'An acid and bleach make poisonous chlorine gas. Never mix these two.' } },
    { id: 'soap', name: { vi: 'Nước rửa chén', en: 'Dish soap' }, kind: { vi: 'Ấm đã nguội và rút điện. Người lớn ngâm ấm bằng nước rửa chén.', en: 'The kettle is cool and unplugged. An adult soaks it in dish soap and water.' }, result: 'still', order: ['fizz', 'stop', 'still'],
      why: { vi: 'Nước rửa chén kéo dầu mỡ đi. CaCO₃ không phải dầu mỡ nên vẫn bám.', en: 'Dish soap lifts grease. CaCO₃ is not grease, so it stays.' } },
    { id: 'citric', name: { vi: 'Bột citric acid', en: 'Citric acid powder' }, kind: { vi: 'Ấm đã nguội và rút điện. Người lớn pha bột citric acid với nước rồi rót vào.', en: 'The kettle is cool and unplugged. An adult dissolves citric acid powder in water and pours it in.' }, result: 'fizz', order: ['stop', 'still', 'fizz'],
      why: { vi: 'Citric acid là acid yếu, vẫn đủ sức hoà tan CaCO₃.', en: 'Citric acid is a weak acid, but still strong enough to dissolve CaCO₃.' } },
    { id: 'plug', name: { vi: 'Giấm, ấm có điện', en: 'Vinegar, plugged in' }, kind: { vi: 'Ấm đang cắm điện. Có người định rót giấm rồi thò tay vào cọ.', en: 'The kettle is plugged in. Someone wants to pour in vinegar and scrub inside by hand.' }, result: 'stop', order: ['fizz', 'stop', 'still'],
      why: { vi: 'Ấm đang có điện thì dễ bị điện giật và bỏng. Rút phích, chờ nguội đã.', en: 'With a live kettle you could get a shock or a burn. Unplug it and let it cool first.' } }
  ];

  function reached(list, ok) {
    var got = list.filter(function (c) { return ok[c.id]; }), kinds = {};
    got.forEach(function (c) { kinds[c.result] = true; });
    return [got.length >= NEED, got.length >= NEED && Object.keys(kinds).length === 3];
  }

  /* ---------- pictures ---------- */
  var INK = '#0f172a';
  function bg(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#e8edf4"/>'; }
  function text(x, y, vi, en, size) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: INK }); }
  /** glass kettle, floor at y = 140; depth of the water and of the white layer */
  function kettle(cx, water, layer) {
    return (water ? '<rect class="water" x="' + (cx - 48) + '" y="' + (140 - water) + '" width="96" height="' + water + '" fill="#bfdbfe"/>' : '') +
      (layer ? '<rect class="layer" x="' + (cx - 48) + '" y="' + (140 - layer) + '" width="96" height="' + layer + '" fill="#ffffff" stroke="#64748b" stroke-width="2"/>' : '') +
      '<path d="M' + (cx - 64) + ',44 L' + (cx - 50) + ',56 V142 H' + (cx + 50) + ' V44" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M' + (cx + 50) + ',60 h22 v56 h-22" fill="none" stroke="#475569" stroke-width="7" stroke-linejoin="round"/>';
  }
  function drawBoil(c, open) {
    var s = bg(220), k = c.result;
    if (!open) return s + kettle(200, 78, 0) + text(200, 112, '?', '?', 30) + text(200, 184, 'Chưa đun', 'Not boiled yet');
    return s + kettle(100, 62, k === 'crust' ? 12 : 0) + kettle(292, 0, k === 'none' ? 0 : 12) + text(100, 184, 'Còn nước', 'Still water') + text(292, 184, 'Cạn nước', 'Boiled dry');
  }
  function drawPour(c, open) {
    var s = bg(220), i, k = c.result;
    if (!open) return s + kettle(200, 78, 16) + text(200, 104, '?', '?', 30) + text(200, 184, c.name.vi, c.name.en);
    if (k === 'stop') return s + kettle(100, 0, 16) + '<path class="alarm" d="M292,36 L350,140 H234 Z" fill="#fde047" stroke="#b91c1c" stroke-width="5" stroke-linejoin="round"/>' + text(292, 124, '!', '!', 44) + text(200, 184, 'Dừng lại', 'Stop');
    s += kettle(200, 78, k === 'fizz' ? 6 : 16);
    if (k === 'fizz') for (i = 0; i < 9; i++) s += '<circle class="bubble" cx="' + (162 + i * 9.5) + '" cy="' + (78 + (i * 17) % 44) + '" r="' + (3 + i % 3) + '" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.5"/>';
    return s + (k === 'fizz' ? text(200, 184, 'Cặn mỏng đi', 'Thinner crust') : text(200, 184, 'Cặn còn nguyên', 'Same crust'));
  }

  var GAMES = {
    boil: { tasks: ['boil-four', 'boil-all'], list: WATERS, height: 220, tab: { vi: 'Đun thử', en: 'Boil it' }, pickCase: { vi: 'Trong nước có gì?', en: 'What is in the water?' }, labels: LAYER,
      ask: function (c) { return { vi: 'Ấm nước trong veo. Trong nước có ' + c.kind.vi + '. Cô đun sôi, rồi đun tiếp tới cạn. Con đoán thấy gì?', en: 'The water looks clear. In it is ' + c.kind.en + '. A teacher boils it, then keeps going until it is dry. What will you see?' }; }, draw: drawBoil,
      alt: { vi: 'Ấm thuỷ tinh đựng nước trong; đoán xong mới hiện ấm lúc còn nước và lúc cạn', en: 'A glass kettle of clear water; the kettle with water and boiled dry shows only after the guess' } },
    pour: { tasks: ['pour-four', 'pour-all'], list: POURS, height: 220, tab: { vi: 'Tẩy cặn', en: 'Remove the crust' }, pickCase: { vi: 'Rót gì vào ấm?', en: 'What goes in?' }, labels: ACT,
      ask: function (c) { return { vi: 'Đáy ấm có cặn CaCO₃. ' + c.kind.vi + ' Chuyện gì xảy ra?', en: 'There is CaCO₃ crust at the bottom. ' + c.kind.en + ' What happens?' }; }, draw: drawPour,
      alt: { vi: 'Ấm thuỷ tinh có lớp cặn trắng ở đáy; đoán xong mới hiện kết quả', en: 'A glass kettle with a white crust at the bottom; the result shows only after the guess' } }
  };

  function kettleLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-limescale-w', '.c8ls .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ls .wk-seg{flex-wrap:wrap}.c8ls .wk-seg button{min-height:46px;min-width:48px}.c8ls .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8ls'), redraw = [], mode = 'boil';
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

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['boil', 'pour'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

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

  kettleLab.model = { marks: marks, WATERS: WATERS, POURS: POURS, NEED: NEED, reached: reached };
  KL.registerWidget('c8-limescale/kettle-lab', kettleLab);
})(typeof window !== 'undefined' ? window : globalThis);
