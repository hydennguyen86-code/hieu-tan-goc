/* Widget for c8-acid-rain: guess first, then see. Game 1: which gas does each source add to the air?
 * Game 2: what does years of rain at pH 4.4 do to each thing? Only the first guess of each case counts. */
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

  /* ---------- game 1: where from. The main acid-making gas each source adds ---------- */
  var GAS = {
    so2: { vi: 'Chủ yếu là SO₂', en: 'Mostly SO₂' },
    nox: { vi: 'Chủ yếu là NOₓ', en: 'Mostly NOₓ' },
    none: { vi: 'Không thêm khí nào', en: 'Neither gas' }
  };
  var SOURCES = [
    { id: 'smelter', name: { vi: 'Lò luyện kẽm', en: 'Zinc works' }, kind: { vi: 'Lò luyện kẽm đốt quặng ZnS trong không khí để lấy ZnO.', en: 'A zinc works roasts the ore ZnS in air to get ZnO.' }, result: 'so2', order: ['none', 'so2', 'nox'],
      why: { vi: 'S trong quặng kết hợp với oxygen thành SO₂. Nhà máy phải giữ khí này lại.', en: 'The S in the ore joins with oxygen and makes SO₂. The works has to catch this gas.' } },
    { id: 'lightning', name: { vi: 'Tia sét', en: 'Lightning' }, kind: { vi: 'Tia sét nóng rực xé qua không khí, không đốt nhiên liệu nào.', en: 'A white-hot lightning bolt cuts through the air. No fuel burns.' }, result: 'nox', order: ['so2', 'nox', 'none'],
      why: { vi: 'Không khí sẵn có N₂ và O₂. Quá nóng thì chúng kết hợp với nhau.', en: 'Air already holds N₂ and O₂. When it gets that hot, they combine.' } },
    { id: 'wind', name: { vi: 'Tua-bin gió', en: 'Wind turbine' }, kind: { vi: 'Tua-bin gió đang quay để phát điện.', en: 'A wind turbine is turning and making electricity.' }, result: 'none', order: ['none', 'nox', 'so2'],
      why: { vi: 'Không đốt gì, cũng không có chỗ nào nóng rực, nên không sinh ra hai khí ấy.', en: 'Nothing burns and nothing gets white-hot, so neither gas is made.' } },
    { id: 'petrol', name: { vi: 'Xe máy', en: 'Motorbike' }, kind: { vi: 'Xe máy chạy xăng đã lọc gần hết lưu huỳnh.', en: 'A motorbike runs on petrol with almost all the sulfur taken out.' }, result: 'nox', order: ['nox', 'so2', 'none'],
      why: { vi: 'Xăng gần như hết S, nhưng máy nóng vẫn làm N₂ và O₂ kết hợp.', en: 'There is almost no S in the petrol, but the hot engine still makes N₂ and O₂ combine.' } },
    { id: 'volcano', name: { vi: 'Núi lửa', en: 'Volcano' }, kind: { vi: 'Núi lửa phun khí từ lòng đất. Quanh miệng núi có lưu huỳnh màu vàng.', en: 'A volcano blows out gas from deep underground. There is yellow sulfur around the top.' }, result: 'so2', order: ['nox', 'none', 'so2'],
      why: { vi: 'Khí núi lửa mang theo lưu huỳnh. Đây là nguồn tự nhiên, không do con người.', en: 'Volcanic gas carries sulfur. This is a natural source, not made by people.' } },
    { id: 'soda', name: { vi: 'Nước ngọt', en: 'Fizzy drink' }, kind: { vi: 'Bạn mở nắp chai nước ngọt, bọt khí bay ra.', en: 'Your friend opens a fizzy drink and gas bubbles out.' }, result: 'none', order: ['so2', 'nox', 'none'],
      why: { vi: 'Bọt ấy là CO₂. Khí này chỉ tạo acid rất yếu, mưa sạch cũng đã có.', en: 'The bubbles are CO₂. It makes only a very weak acid, which clean rain has anyway.' } }
  ];

  /* ---------- game 2: where it lands. Rain of pH 4.4 (made up) for many years ---------- */
  var LAND = {
    stone: { vi: 'Tan dần, sinh khí CO₂', en: 'It dissolves and gives CO₂' },
    metal: { vi: 'Kim loại mòn nhanh hơn', en: 'The metal wears faster' },
    none: { vi: 'Gần như không sao', en: 'Almost nothing happens' }
  };
  var THINGS = [
    { id: 'marble', name: { vi: 'Bậc cẩm thạch', en: 'Marble steps' }, kind: { vi: 'bậc thềm cẩm thạch, thành phần chính là CaCO₃', en: 'marble steps, mostly CaCO₃' }, result: 'stone', order: ['none', 'metal', 'stone'],
      why: { vi: 'Muối carbonate gặp acid thì tạo muối mới, nước và CO₂.', en: 'A carbonate meets acid and makes a new salt, water and CO₂.' } },
    { id: 'zinc', name: { vi: 'Mái tôn', en: 'Zinc roof' }, kind: { vi: 'mái tôn, là thép phủ một lớp kẽm Zn', en: 'a roof of steel sheets coated with zinc, Zn' }, result: 'metal', order: ['metal', 'none', 'stone'],
      why: { vi: 'Kẽm phản ứng được với acid, nên lớp phủ mỏng đi sớm hơn.', en: 'Zinc reacts with acids, so the coating gets thin sooner.' } },
    { id: 'granite', name: { vi: 'Đá granite', en: 'Granite' }, kind: { vi: 'phiến đá granite, gần như không có muối carbonate', en: 'a granite slab with almost no carbonate in it' }, result: 'none', order: ['none', 'stone', 'metal'],
      why: { vi: 'Không phải đá nào cũng tan. Granite không có carbonate để phản ứng.', en: 'Not every stone dissolves. Granite has no carbonate to react.' } },
    { id: 'rail', name: { vi: 'Lan can thép', en: 'Steel railing' }, kind: { vi: 'lan can thép đã tróc sơn, sắt Fe lộ ra', en: 'a steel railing with peeling paint and bare iron, Fe' }, result: 'metal', order: ['stone', 'metal', 'none'],
      why: { vi: 'Sắt vốn đã gỉ trong mưa. Có thêm acid thì mòn càng nhanh.', en: 'Iron rusts in rain anyway. With more acid it wears even faster.' } },
    { id: 'shell', name: { vi: 'Vỏ ốc', en: 'Snail shell' }, kind: { vi: 'vỏ ốc cạn trên lá, thành phần chính là CaCO₃', en: 'the shell of a land snail, mostly CaCO₃' }, result: 'stone', order: ['metal', 'stone', 'none'],
      why: { vi: 'Vỏ ốc cũng là carbonate như đá vôi, nên cũng bị acid hoà tan dần.', en: 'A shell is carbonate, like limestone, so acid slowly dissolves it too.' } },
    { id: 'gold', name: { vi: 'Mái dát vàng', en: 'Gold roof' }, kind: { vi: 'mái vòm dát kín một lớp vàng Au', en: 'a dome covered all over with gold, Au' }, result: 'none', order: ['metal', 'stone', 'none'],
      why: { vi: 'Vàng là kim loại rất kém hoạt động, acid trong mưa không làm gì được.', en: 'Gold is a very unreactive metal. The acid in rain cannot touch it.' } }
  ];

  function reached(list, ok) {
    var got = list.filter(function (c) { return ok[c.id]; }), kinds = {};
    got.forEach(function (c) { kinds[c.result] = true; });
    return [got.length >= NEED, got.length >= NEED && Object.keys(kinds).length === 3];
  }

  /* ---------- pictures: the result part is drawn only after the guess ---------- */
  var INK = '#0f172a', GREY = '#475569', BLUE = '#1d4ed8', RED = '#b91c1c';
  function text(x, y, vi, en, size, fill) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK }); }
  function path(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function disc(x, y, r, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cloud(cx, y, w, fill) {
    return path('M' + (cx - w) + ',' + y + ' a' + w * 0.36 + ',' + w * 0.36 + ' 0 0 1 ' + w * 0.2 + ',' + -w * 0.62 + ' a' + w * 0.5 + ',' + w * 0.5 + ' 0 0 1 ' + w * 0.95 + ',' + -w * 0.2 + ' a' + w * 0.42 + ',' + w * 0.42 + ' 0 0 1 ' + w * 0.65 + ',' + w * 0.4 + ' a' + w * 0.24 + ',' + w * 0.24 + ' 0 0 1 ' + w * 0.2 + ',' + w * 0.42 + ' Z', fill, GREY);
  }
  var ICON = {
    smelter: path('M40,200 v-96 h22 v52 l24,-18 v18 l24,-18 v18 l24,-18 v62 Z', '#94a3b8'),
    lightning: path('M96,70 l-34,66 h28 l-20,62 l58,-80 h-30 l24,-48 Z', '#fde047'),
    wind: path('M88,200 V110', null, GREY, 7) + path('M88,110 v-46 M88,110 l40,23 M88,110 l-40,23', null, '#0ea5e9', 8) + disc(88, 110, 6, INK),
    petrol: disc(48, 178, 20, '#ffffff') + disc(132, 178, 20, '#ffffff') + path('M48,178 l24,-34 h34 l26,34 M106,144 l-10,-22 h-14 M72,144 h-24', null, '#b45309', 8),
    volcano: path('M22,200 l48,-96 h40 l48,96 Z', '#b98a5e') + path('M70,104 q20,16 40,0 l10,20 q-30,18 -60,0 Z', '#fde047', '#a16207'),
    soda: path('M70,200 V134 q0,-14 10,-22 v-26 h20 v26 q10,8 10,22 v66 Z', '#fdba74') + disc(82, 172, 4, '#ffffff') + disc(98, 154, 4, '#ffffff') + disc(90, 132, 4, '#ffffff')
  };
  var SKY = { so2: ['SO₂', 'H₂SO₄'], nox: ['NOₓ', 'HNO₃'] };
  function drawGas(c, open) {
    var s = '<rect width="400" height="220" rx="16" fill="#e8edf4"/>' + ICON[c.id], g = SKY[c.result];
    if (!open) return s + cloud(290, 110, 84, '#ffffff') + text(290, 90, '?', '?', 34);
    if (!g) return s + cloud(290, 110, 84, '#ffffff') + '<g class="seen" data-gas="none"></g>' + path('M270,82 l14,14 l28,-34', null, '#15803d', 8);
    return s + '<g class="seen" data-gas="' + g[0] + '">' + text(170, 58, g[0], g[0], 24, RED) + '</g>' + cloud(290, 110, 84, '#fecaca') + text(290, 92, g[1], g[1]) + path('M240,128 l-6,26 M266,136 l-6,26 M292,128 l-6,26 M318,136 l-6,26 M344,128 l-6,26', null, BLUE, 4);
  }
  /** shapes sit on y = 180, between x = 110 and 290; w = worn */
  var SHAPE = {
    marble: function (w) { return w ? path('M110,180 v-24 q30,-12 56,2 q2,-34 34,-30 q28,-26 48,-18 q34,0 42,14 V180 Z', '#f8fafc') : path('M110,180 v-30 h60 v-30 h60 v-30 h60 V180 Z', '#f8fafc'); },
    zinc: function (w) { return path('M110,112 q15,-22 30,0 q15,-22 30,0 q15,-22 30,0 q15,-22 30,0 q15,-22 30,0 q15,-22 30,0 V136 H110 Z', '#cbd5e1') + path('M122,138 V180 M278,138 V180', null, GREY, 8) + (w ? path('M150,124 h22 M214,122 h30', null, '#b45309', 9) : ''); },
    granite: function () { return path('M110,180 v-56 l20,-20 h140 l20,20 v56 Z', '#94a3b8') + [[140, 128], [168, 154], [196, 122], [226, 150], [254, 126], [270, 160], [130, 162]].map(function (p) { return disc(p[0], p[1], 4, '#334155'); }).join(''); },
    rail: function (w) { return path('M112,104 H288 M124,104 V180 M164,104 V180 M204,104 V180 M244,104 V180 M280,104 V180', null, '#64748b', 9) + (w ? path('M164,124 V150 M244,140 V170 M186,104 h30', null, '#b45309', 9) : ''); },
    shell: function (w) { return path('M118,180 q50,-10 160,0 Z', '#86efac', '#15803d') + path('M160,172 q-14,-66 40,-70 q50,2 42,70 Z', w ? '#fef9c3' : '#d6a77a') + path('M202,150 q-14,2 -12,-12 q4,-16 22,-12 q18,8 8,30', null, w ? '#a8a29e' : INK, 4) + (w ? path('M172,130 l12,8 l-8,10 M228,120 l-8,12', null, INK, 2) : ''); },
    gold: function () { return path('M130,132 q0,-62 70,-66 q70,4 70,66 Z', '#fbbf24', '#92400e') + path('M124,132 h152 v48 h-152 Z', '#f8fafc') + path('M200,66 v-14', null, '#92400e', 5); }
  };
  function drawLand(c, open) {
    var s = '<rect width="400" height="236" rx="16" fill="#e8edf4"/>' + path('M40,30 l-6,24 M76,40 l-6,24 M112,28 l-6,24 M148,40 l-6,24 M260,40 l-6,24 M296,28 l-6,24 M332,40 l-6,24 M368,30 l-6,24', null, BLUE, 4) + path('M20,184 H380', null, GREY, 4);
    s += SHAPE[c.id](open && c.result !== 'none');
    if (!open) return s + text(346, 140, '?', '?', 34);
    if (c.result === 'stone') return s + '<g class="seen" data-end="stone">' + text(346, 116, 'CO₂', 'CO₂', 24, RED) + '</g>' + disc(330, 140, 6, '#ffffff') + disc(352, 132, 5, '#ffffff') + disc(344, 156, 5, '#ffffff');
    if (c.result === 'metal') return s + '<g class="seen" data-end="metal">' + text(200, 206, 'mòn', 'worn', 22, '#92400e') + '</g>';
    return s + '<g class="seen" data-end="none"></g>' + path('M328,134 l12,12 l24,-30', null, '#15803d', 8);
  }

  var GAMES = {
    gas: { tasks: ['gas-four', 'gas-all'], list: SOURCES, height: 220, tab: { vi: 'Khí từ đâu', en: 'Where from' }, pickCase: { vi: 'Chọn một nguồn', en: 'Pick a source' }, labels: GAS,
      ask: function (c) { return { vi: c.kind.vi + ' Nguồn này thả thêm khí gây mưa acid nào?', en: c.kind.en + ' Which acid rain gas does it add?' }; }, draw: drawGas,
      alt: { vi: 'Một nguồn ở bên trái, đám mây ở bên phải; đoán xong mới hiện khí và acid trong mây', en: 'A source on the left and a cloud on the right; the gas and the acid show only after the guess' } },
    land: { tasks: ['land-four', 'land-all'], list: THINGS, height: 236, tab: { vi: 'Mưa rơi vào đâu', en: 'Where it lands' }, pickCase: { vi: 'Chọn một vật', en: 'Pick a thing' }, labels: LAND,
      ask: function (c) { return { vi: 'Giả sử nhiều năm liền, mưa pH 4,4 rơi xuống ' + c.kind.vi + '. Chuyện gì xảy ra?', en: 'Suppose rain of pH 4.4 falls for many years on ' + c.kind.en + '. What happens?' }; }, draw: drawLand,
      alt: { vi: 'Mưa rơi xuống một vật; đoán xong mới thấy vật ấy sau nhiều năm', en: 'Rain falls on a thing; how it looks years later shows only after the guess' } }
  };

  function rainLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-acid-rain-w', '.c8ar .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ar .wk-seg{flex-wrap:wrap}.c8ar .wk-seg button{min-height:46px;min-width:48px}.c8ar .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8ar'), redraw = [], mode = 'gas';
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

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['gas', 'land'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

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

  rainLab.model = { marks: marks, SOURCES: SOURCES, THINGS: THINGS, NEED: NEED, reached: reached };
  KL.registerWidget('c8-acid-rain/rain-lab', rainLab);
})(typeof window !== 'undefined' ? window : globalThis);
