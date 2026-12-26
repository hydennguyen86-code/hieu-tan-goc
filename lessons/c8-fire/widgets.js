/* Widget for c8-fire: guess first, then see. Game 1: which need does this action take away: fuel, oxygen or heat?
 * Game 2: a trained team leader decides: water, CO2, or leave. Only the first guess of each case counts. */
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

  /* ---------- game 1: which need is gone? ---------- */
  var SIDE = {
    fuel: { vi: 'Chất cháy', en: 'Fuel' },
    oxygen: { vi: 'Oxygen', en: 'Oxygen' },
    heat: { vi: 'Nhiệt', en: 'Heat' }
  };
  var CUTS = [
    { id: 'valve', name: { vi: 'Khoá van gas', en: 'Gas valve' }, kind: { vi: 'Bếp gas đang cháy. Mẹ khoá van ở bình.', en: 'A gas stove is burning. Mum closes the valve on the cylinder.' }, result: 'fuel', order: ['oxygen', 'fuel', 'heat'],
      why: { vi: 'Gas không ra nữa thì không còn gì để cháy.', en: 'No more gas comes out, so there is nothing left to burn.' } },
    { id: 'blanket', name: { vi: 'Chăn chữa cháy', en: 'Fire blanket' }, kind: { vi: 'Khay mỡ nhỏ bén lửa. Bác đầu bếp phủ kín bằng chăn chữa cháy.', en: 'A small tray of fat catches fire. The chef covers it fully with a fire blanket.' }, result: 'oxygen', order: ['heat', 'oxygen', 'fuel'],
      why: { vi: 'Tấm chăn kín chặn không khí. Mỡ vẫn còn và vẫn nóng.', en: 'The tight blanket keeps air out. The fat is still there and still hot.' } },
    { id: 'wood', name: { vi: 'Nước lên củi', en: 'Water on logs' }, kind: { vi: 'Đống củi đang cháy ngoài sân. Lính cứu hoả phun nước.', en: 'A pile of logs burns in a yard. Firefighters spray water on it.' }, result: 'heat', order: ['heat', 'fuel', 'oxygen'],
      why: { vi: 'Nước nóng lên rồi bay hơi, lấy đi rất nhiều nhiệt của củi.', en: 'The water warms up and boils away, taking a lot of heat from the logs.' } },
    { id: 'wall', name: { vi: 'Tường bên cạnh', en: 'Next-door wall' }, kind: { vi: 'Nhà bên đang cháy lớn. Lính cứu hoả phun nước liên tục lên vách gỗ chưa cháy.', en: 'The house next door is ablaze. Firefighters keep spraying a wooden wall that is not on fire yet.' }, result: 'heat', order: ['heat', 'oxygen', 'fuel'],
      why: { vi: 'Vách có gỗ, có không khí, nhưng luôn mát nên chưa đủ nóng để cháy.', en: 'The wall has wood and air, but it stays too cool to catch fire.' } },
    { id: 'sand', name: { vi: 'Phủ cát', en: 'Sand' }, kind: { vi: 'Vũng dầu nhỏ trong xưởng bén lửa. Bác thợ xúc cát phủ kín.', en: 'A small oil spill in a workshop catches fire. A worker covers it completely with sand.' }, result: 'oxygen', order: ['fuel', 'heat', 'oxygen'],
      why: { vi: 'Lớp cát ngăn dầu gặp không khí. Dầu vẫn nằm bên dưới.', en: 'The layer of sand keeps the oil away from the air. The oil is still underneath.' } },
    { id: 'sacks', name: { vi: 'Dời bao giấy', en: 'Moving sacks' }, kind: { vi: 'Một góc kho giấy đang cháy. Đội chữa cháy kéo các bao chưa cháy ra xa.', en: 'One corner of a paper store is burning. The fire crew drags the unburnt sacks far away.' }, result: 'fuel', order: ['oxygen', 'heat', 'fuel'],
      why: { vi: 'Lửa cháy hết chỗ giấy còn lại thì không có gì để lan sang.', en: 'Once the paper left there burns up, the fire has nothing to spread to.' } }
  ];

  /* ---------- game 2: water, CO2 or leave ---------- */
  var ACT = {
    water: { vi: 'Phun nước', en: 'Use water' },
    co2: { vi: 'Phun CO₂', en: 'Use CO₂' },
    out: { vi: 'Bỏ, ra ngay', en: 'Leave now' }
  };
  var FIRES = [
    { id: 'curtain', name: { vi: 'Rèm cửa', en: 'Curtain' }, kind: { vi: 'Lửa theo rèm lên tới trần, khói đầy nửa phòng.', en: 'Fire has climbed a curtain to the ceiling, and smoke fills half the room.' }, result: 'out', order: ['water', 'co2', 'out'],
      why: { vi: 'Lửa đã lớn và khói đang độc. Một bình nhỏ không đủ.', en: 'The fire is big and the smoke is toxic. One small extinguisher is not enough.' } },
    { id: 'box', name: { vi: 'Thùng giấy', en: 'Paper box' }, kind: { vi: 'Thùng giấy nhỏ mới bén lửa giữa sân trường, quanh đó không có điện.', en: 'A small paper box has just caught fire in the school yard, with no electricity nearby.' }, result: 'water', order: ['water', 'out', 'co2'],
      why: { vi: 'Nước làm giấy nguội hẳn. CO₂ bị gió thổi đi, giấy dễ cháy lại.', en: 'Water cools the paper right down. CO₂ would blow away and the paper could relight.' } },
    { id: 'quilt', name: { vi: 'Tấm chăn', en: 'Quilt' }, kind: { vi: 'Tấm chăn bông phơi ngoài vườn bị cháy một góc nhỏ.', en: 'One small corner of a cotton quilt drying in the garden is burning.' }, result: 'water', order: ['water', 'co2', 'out'],
      why: { vi: 'Bông là chất rắn, cháy cả bên trong. Nước thấm vào và làm nguội.', en: 'Cotton is a solid that burns inside too. Water soaks in and cools it.' } },
    { id: 'computer', name: { vi: 'Máy tính', en: 'Computer' }, kind: { vi: 'Máy tính còn cắm điện vừa bén lửa nhỏ. Phòng rộng, cửa ra ở sau lưng.', en: 'A computer that is still plugged in has a small fire. The room is large and the exit is behind you.' }, result: 'co2', order: ['out', 'co2', 'water'],
      why: { vi: 'CO₂ không dẫn điện và đẩy oxygen ra xa máy.', en: 'CO₂ does not conduct electricity, and it pushes oxygen away from the computer.' } },
    { id: 'printer', name: { vi: 'Khay dung môi', en: 'Solvent tray' }, kind: { vi: 'Khay dung môi nhỏ trong xưởng in bén lửa. Phòng rộng, cửa ra ở sau lưng.', en: 'A small tray of liquid solvent in a print shop catches fire. The room is large and the exit is behind you.' }, result: 'co2', order: ['water', 'co2', 'out'],
      why: { vi: 'Tia nước dễ làm chất lỏng đang cháy bắn ra. CO₂ đẩy oxygen đi.', en: 'A water jet can splash the burning liquid about. CO₂ pushes the oxygen away.' } },
    { id: 'cooker', name: { vi: 'Tủ bếp', en: 'Kitchen units' }, kind: { vi: 'Lửa từ bếp đã lan sang hai tủ gỗ và đang chạy về phía cửa ra.', en: 'Fire from the cooker has spread to two wooden units and is moving towards the exit.' }, result: 'out', order: ['co2', 'water', 'out'],
      why: { vi: 'Lửa đã lan và sắp chặn đường ra. Ra trước, việc còn lại của 114.', en: 'The fire has spread and will soon block the way out. Get out; the rest is for 114.' } }
  ];

  function reached(list, ok) {
    var got = list.filter(function (c) { return ok[c.id]; }), kinds = {};
    got.forEach(function (c) { kinds[c.result] = true; });
    return [got.length >= NEED, got.length >= NEED && Object.keys(kinds).length === 3];
  }

  /* ---------- pictures ---------- */
  var INK = '#0f172a';
  function text(x, y, vi, en, size, fill) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK }); }
  function flame(x, y, k) {
    return '<path class="flame" d="M' + x + ',' + y + ' c' + [-24 * k, 0, -28 * k, -26 * k, -12 * k, -42 * k].join(',') + ' c' + [0, 10 * k, 6 * k, 12 * k, 8 * k, 12 * k].join(',') + ' c' + [-4 * k, -18 * k, 4 * k, -32 * k, 12 * k, -40 * k].join(',') +
      ' c' + [-2 * k, 20 * k, 20 * k, 26 * k, 18 * k, 48 * k].join(',') + ' c' + [-1 * k, 14 * k, -12 * k, 22 * k, -26 * k, 22 * k].join(',') + ' Z" fill="#f97316" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/>';
  }
  /** three needs as three sides of a triangle; the side taken away turns dashed, and the flame goes out */
  var ENDS = { fuel: [[130, 196], [270, 196]], oxygen: [[122, 184], [192, 62]], heat: [[208, 62], [278, 184]] };
  function drawCut(c, open) {
    var s = '<rect width="400" height="260" rx="16" fill="#e8edf4"/>';
    Object.keys(ENDS).forEach(function (k) {
      var e = ENDS[k], gone = open && c.result === k;
      s += '<path class="' + (gone ? 'gone' : 'side') + '" data-side="' + k + '" d="M' + e[0].join(',') + ' L' + e[1].join(',') + '" stroke="' + (gone ? '#94a3b8' : '#b91c1c') + '" stroke-width="' + (gone ? 5 : 11) + '"' + (gone ? ' stroke-dasharray="4 14"' : '') + ' stroke-linecap="round" fill="none"/>';
    });
    s += text(200, 226, 'Chất cháy', 'Fuel') + text(80, 112, 'O₂', 'O₂') + text(318, 112, 'Nhiệt', 'Heat');
    if (!open) return s + flame(200, 180, 1);
    return s + '<path class="smoke" d="M200,178 q-14,-14 0,-28 q14,-14 0,-28" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>';
  }
  /** the place as a side view: burning thing on the left; the chosen way appears on the right after the guess */
  var THING = {
    curtain: '<path d="M60,40 H190" stroke="#475569" stroke-width="6"/><path d="M72,42 q10,60 0,140 h50 q-10,-70 0,-140 Z" fill="#a5b4fc" stroke="#4338ca" stroke-width="3"/><path d="M20,24 H380 V62 q-90,22 -180,0 q-90,-22 -180,0 Z" fill="#64748b" fill-opacity="0.55"/>' ,
    box: '<path d="M70,132 h90 v52 h-90 Z M70,132 l14,-16 h62 l14,16" fill="#d6a77a" stroke="#92400e" stroke-width="3"/>',
    quilt: '<path d="M36,60 H206" stroke="#475569" stroke-width="5"/><path d="M60,60 h120 v110 h-120 Z M100,60 v110 M140,60 v110 M60,115 h120" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/>',
    computer: '<rect x="66" y="92" width="100" height="68" rx="6" fill="#334155"/><rect x="74" y="100" width="84" height="52" fill="#93c5fd"/><path d="M116,160 v22 M88,184 h56 M144,184 q30,0 30,-24 v-20" fill="none" stroke="#334155" stroke-width="6"/><rect x="164" y="118" width="22" height="24" rx="4" fill="#ffffff" stroke="#334155" stroke-width="3"/>',
    printer: '<path d="M56,150 h120 l-10,34 h-100 Z" fill="#cbd5e1" stroke="#475569" stroke-width="4"/><path d="M62,158 h108" stroke="#2563eb" stroke-width="6"/>',
    cooker: '<rect x="40" y="116" width="62" height="68" fill="#cbd5e1" stroke="#475569" stroke-width="3"/><rect x="104" y="116" width="52" height="68" fill="#d6a77a" stroke="#92400e" stroke-width="3"/><rect x="158" y="116" width="52" height="68" fill="#d6a77a" stroke="#92400e" stroke-width="3"/>'
  };
  var FLAMES = { curtain: [[96, 178, 1.2], [104, 106, 0.8]], box: [[114, 126, 0.7]], quilt: [[166, 168, 0.6]], computer: [[104, 98, 0.6]], printer: [[116, 156, 0.7]], cooker: [[72, 116, 0.8], [130, 118, 0.8], [186, 120, 0.8]] };
  function drawFire(c, open) {
    var s = '<rect width="400" height="260" rx="16" fill="#e8edf4"/><path d="M16,186 H384" stroke="#475569" stroke-width="4"/>' + THING[c.id];
    s += open && c.result !== 'out' ? '' : FLAMES[c.id].map(function (f) { return flame(f[0], f[1], f[2]); }).join('');
    if (!open) return s + text(300, 140, '?', '?', 34) + text(300, 214, 'Làm gì?', 'What now?');
    if (c.result === 'out') s += '<rect x="286" y="82" width="56" height="102" fill="#dcfce7" stroke="#15803d" stroke-width="5"/><path d="M232,136 H304 m-14,-12 l14,12 l-14,12" fill="none" stroke="#15803d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
    else s += '<rect x="282" y="104" width="44" height="80" rx="12" fill="' + (c.result === 'water' ? '#dc2626' : '#1e293b') + '"/><path d="M304,104 v-14 h-32 l-34,26" fill="none" stroke="#1e293b" stroke-width="6" stroke-linejoin="round"/><path d="M226,112 l-24,8 M228,122 l-20,18 M222,104 l-22,-2" stroke="' + (c.result === 'water' ? '#2563eb' : '#64748b') + '" stroke-width="5" stroke-linecap="round"/>';
    return s + text(300, 214, ACT[c.result].vi, ACT[c.result].en, 22, '#1d4ed8');
  }

  var GAMES = {
    cut: { tasks: ['cut-four', 'cut-all'], list: CUTS, height: 260, tab: { vi: 'Bớt thứ gì?', en: 'What goes?' }, pickCase: { vi: 'Con chọn một cảnh', en: 'Pick a scene' }, labels: SIDE,
      ask: function (c) { return { vi: c.kind.vi + ' Cách này bỏ đi thứ gì trước hết?', en: c.kind.en + ' What does this take away first of all?' }; }, draw: drawCut,
      alt: { vi: 'Tam giác lửa có ba cạnh là chất cháy, oxygen và nhiệt; đoán xong mới thấy cạnh nào mất', en: 'A fire triangle with three sides, fuel, oxygen and heat; the missing side shows only after the guess' } },
    act: { tasks: ['act-four', 'act-all'], list: FIRES, height: 260, tab: { vi: 'Đội trưởng', en: 'Team leader' }, pickCase: { vi: 'Cháy ở đâu?', en: 'Where is the fire?' }, labels: ACT,
      ask: function (c) { return { vi: c.kind.vi + ' Đội trưởng chọn gì?', en: c.kind.en + ' What does the leader choose?' }; }, draw: drawFire,
      alt: { vi: 'Nơi đang cháy; đoán xong mới thấy cách đội trưởng chọn', en: 'The place on fire; the leader’s choice shows only after the guess' } }
  };

  function fireLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-fire-w', '.c8fi .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8fi .wk-seg{flex-wrap:wrap}.c8fi .wk-seg button{min-height:46px;min-width:48px}.c8fi .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8fi'), redraw = [], mode = 'cut';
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

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['cut', 'act'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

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

  fireLab.model = { marks: marks, CUTS: CUTS, FIRES: FIRES, NEED: NEED, reached: reached };
  KL.registerWidget('c8-fire/fire-lab', fireLab);
})(typeof window !== 'undefined' ? window : globalThis);
