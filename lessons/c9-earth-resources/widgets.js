/* Widget for c9-earth-resources: guess first, then see. Game 1: does CO2 in the air go up, down or stay? Game 2: where does the carbon
 * come from, or go? Only the first guess of each question counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function b(vi, en) { return { vi: vi, en: en }; }

  /* Kept from the first version: 'in' = CO2 goes into the air, 'out' = it leaves the air. */
  var PROCESSES = [
    { id: 'photosynthesis', vi: 'Quang hợp cây xanh', en: 'Plant photosynthesis', dir: 'out' },
    { id: 'ocean-dissolve', vi: 'Hoà tan vào nước biển', en: 'Dissolving in oceans', dir: 'out' },
    { id: 'respiration', vi: 'Hô hấp của sinh vật', en: 'Living respiration', dir: 'in' },
    { id: 'fossil-burning', vi: 'Đốt nhiên liệu hoá thạch', en: 'Burning fossil fuels', dir: 'in' },
    { id: 'limestone-kiln', vi: 'Nung vôi, sản xuất xi măng', en: 'Lime & cement kilns', dir: 'in' },
    { id: 'wildfire', vi: 'Cháy rừng & núi lửa', en: 'Wildfires & volcanoes', dir: 'in' },
    { id: 'buried-coal', vi: 'Than nằm yên dưới đất', en: 'Coal left in the ground', dir: 'none' },
    { id: 'diamond', vi: 'Kim cương trong tủ kính', en: 'A diamond in a case', dir: 'none' }
  ];
  function info(process) {
    var key = String(process || '').toLowerCase();
    return PROCESSES.filter(function (p) { return p.id === key; })[0] || PROCESSES[0];
  }
  function co2Change(process) {
    var key = String(process || '').toLowerCase(), p = PROCESSES.filter(function (x) { return x.id === key; })[0];
    return p ? p.dir : 'in';
  }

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

  var UP = b('Tăng', 'Goes up'), DOWN = b('Giảm', 'Goes down'), SAME = b('Không đổi', 'Stays the same');
  var GAMES = [
    { id: 'air', task: 'c9er-t1', need: 5, name: b('CO₂ trong không khí', 'CO₂ in the air'), cases: [
      { id: 'photosynthesis', ask: b('Ban ngày, cây xanh quang hợp. Việc này làm CO₂ trong không khí thế nào?', 'By day, a green tree photosynthesises. What does this do to CO₂ in the air?'),
        options: [UP, DOWN, SAME], answer: 1, why: b('Lá lấy CO₂ và nước để làm ra đường.', 'Leaves take in CO₂ and water to make sugar.') },
      { id: 'fossil-burning', ask: b('Nhà máy điện đốt than đá. CO₂ trong không khí thế nào?', 'A power station burns coal. What happens to CO₂ in the air?'),
        options: [UP, SAME, DOWN], answer: 0, why: b('Carbon trong than cháy thành CO₂ rồi bay lên.', 'Carbon in the coal burns to CO₂, which rises into the air.') },
      { id: 'buried-coal', ask: b('Một mỏ than nằm yên dưới đất, chưa ai đào. CO₂ trong không khí thế nào?', 'A coal seam lies in the ground, untouched. What happens to CO₂ in the air?'),
        options: [DOWN, UP, SAME], answer: 2, why: b('Than chưa cháy thì carbon vẫn nằm lại dưới đất.', 'Until coal burns, its carbon stays in the ground.') },
      { id: 'ocean-dissolve', ask: b('Khi không khí nhiều CO₂ hơn, biển hoà tan thêm CO₂. Việc này làm CO₂ trong không khí thế nào?', 'As the air gains CO₂, the sea dissolves more of it. What does this do to CO₂ in the air?'),
        options: [SAME, UP, DOWN], answer: 2, why: b('CO₂ chuyển từ không khí vào nước biển.', 'CO₂ moves from the air into sea water.') },
      { id: 'limestone-kiln', ask: b('Một lò nung đá vôi thành vôi sống. CO₂ trong không khí thế nào?', 'A kiln turns limestone into quicklime. What happens to CO₂ in the air?'),
        options: [DOWN, UP, SAME], answer: 1, why: b('Đá vôi bị nung thì tách ra CO₂.', 'Heated limestone gives off CO₂.') },
      { id: 'diamond', ask: b('Một viên kim cương nằm trong tủ kính. CO₂ trong không khí thế nào?', 'A diamond sits in a glass case. What happens to CO₂ in the air?'),
        options: [DOWN, SAME, UP], answer: 1, why: b('Kim cương là carbon, nhưng ở nhiệt độ thường nó nằm yên, không thành CO₂.', 'Diamond is carbon, but at room temperature it just stays there and does not become CO₂.') },
      { id: 'respiration', ask: b('Ban đêm, con trâu ngủ và thở đều. Việc này làm CO₂ trong không khí thế nào?', 'At night, a buffalo sleeps and breathes. What does this do to CO₂ in the air?'),
        options: [UP, DOWN, SAME], answer: 0, why: b('Mọi sinh vật hô hấp đều thải CO₂, cả lúc ngủ.', 'Living things give off CO₂ when they respire, even asleep.') },
      { id: 'wildfire', ask: b('Một khu rừng bị cháy. CO₂ trong không khí thế nào?', 'A forest burns. What happens to CO₂ in the air?'),
        options: [UP, DOWN, SAME], answer: 0, why: b('Carbon trong gỗ và lá cháy thành CO₂.', 'Carbon in wood and leaves burns to CO₂.') }
    ] },
    { id: 'trail', task: 'c9er-t2', need: 4, name: b('Lần theo carbon', 'Follow the carbon'), cases: [
      { id: 'smoke', ask: b('Nhà máy đốt than đá. Carbon trong khói trước đó nằm ở đâu?', 'A power station burns coal. Where was the carbon in its smoke before?'),
        options: [b('Trong lòng đất', 'Under the ground'), b('Trong cây rừng', 'In forest trees'), b('Trong nước biển', 'In sea water')], answer: 0, why: b('Than đã bị vùi dưới đất hàng trăm triệu năm.', 'The coal was buried for hundreds of millions of years.') },
      { id: 'rice', ask: b('Cây lúa lớn lên, thân lá chứa nhiều carbon. Carbon đó chủ yếu lấy từ đâu?', 'A rice plant grows and stores carbon in its leaves. Where does most of it come from?'),
        options: [b('Từ phân bón', 'From fertiliser'), b('Từ đất bùn', 'From the mud'), b('Từ không khí', 'From the air')], answer: 2, why: b('Lúa lấy CO₂ qua lá. Rễ chủ yếu lấy nước và muối khoáng.', 'Rice takes CO₂ in through its leaves. Roots mainly take water and minerals.') },
      { id: 'shell', ask: b('Con ốc biển xây vỏ bằng CaCO₃. Carbon trong vỏ chủ yếu lấy từ đâu?', 'A sea snail builds a CaCO₃ shell. Where does most of that carbon come from?'),
        options: [b('Từ cát đáy biển', 'From the sea bed'), b('Từ ánh nắng', 'From sunlight'), b('Từ nước biển', 'From sea water')], answer: 2, why: b('Trong nước biển có carbon hoà tan. Vỏ ốc tích lại lâu ngày có thể thành đá vôi.', 'Sea water holds dissolved carbon. Over a long time, piled-up shells can become limestone.') },
      { id: 'kiln', ask: b('Một lò nung đá vôi chạy bằng điện, không đốt gì, mà vẫn có CO₂ bay ra. Carbon đó ở đâu ra?', 'A lime kiln runs on electricity and burns nothing, yet CO₂ comes out. Where is that carbon from?'),
        options: [b('Từ dòng điện', 'From the current'), b('Từ chính đá vôi', 'From the limestone'), b('Từ không khí nóng', 'From the hot air')], answer: 1, why: b('Trong CaCO₃ có sẵn carbon. Nung đá là carbon thoát ra thành CO₂.', 'CaCO₃ already holds carbon. Heating the rock releases it as CO₂.') },
      { id: 'breath', ask: b('Con trâu thở ra CO₂. Carbon trong đó lấy từ đâu?', 'A buffalo breathes out CO₂. Where does that carbon come from?'),
        options: [b('Từ nước nó uống', 'From the water it drank'), b('Từ cỏ nó ăn', 'From the grass it ate'), b('Từ khí nó hít vào', 'From the air it took in')], answer: 1, why: b('Cơ thể dùng chất hữu cơ trong cỏ để lấy năng lượng rồi thải CO₂.', 'The body uses food from the grass for energy, then gives off CO₂.') },
      { id: 'log', ask: b('Một khúc gỗ mục dần rồi biến mất trong rừng. Phần lớn carbon của nó đi đâu?', 'A log rots away in a forest. Where does most of its carbon go?'),
        options: [b('Vào không khí', 'Into the air'), b('Ra biển', 'Out to sea'), b('Biến mất hẳn', 'It is gone for good')], answer: 0, why: b('Nấm và vi khuẩn phân huỷ gỗ, thải ra CO₂. Nguyên tử carbon không tự mất đi.', 'Fungi and bacteria break the wood down and give off CO₂. Carbon atoms do not vanish.') }
    ] }
  ];
  var model = { processes: PROCESSES, co2Change: co2Change, info: info, marks: marks, GAMES: GAMES };
  /** Task 1 also needs one right answer of each kind: up, down, no change. */
  model.finished = function (game, ok) {
    var ids = Object.keys(ok);
    if (ids.length < game.need) return false;
    return game.id !== 'air' || ['in', 'out', 'none'].every(function (d) { return ids.some(function (id) { return co2Change(id) === d; }); });
  };

  function join(a, c) { return c ? { vi: a.vi + c.vi, en: a.en + c.en } : a; }

  /* ---------- pictures: a slice through sky, land, sea and rock; no words inside ---------- */
  function co2(x, y, cls) {
    return '<g class="co2 ' + (cls || '') + '" transform="translate(' + x + ' ' + y + ')">' + (cls === 'new' ? '<rect x="-24" y="-14" width="48" height="28" rx="14" fill="none" stroke="#dc2626" stroke-width="2.5"/>' : '') +
      '<circle cx="-11" cy="0" r="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/><circle cx="11" cy="0" r="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/><circle cx="0" cy="0" r="8" fill="#334155" stroke="#0f172a" stroke-width="1.5"/></g>';
  }
  function tree(x, y, k) { return '<g class="tree" transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-5,0 V-30 H5 V0 Z" fill="#92400e"/><circle cx="-14" cy="-40" r="16" fill="#22c55e" stroke="#166534" stroke-width="2"/><circle cx="14" cy="-40" r="16" fill="#22c55e" stroke="#166534" stroke-width="2"/><circle cx="0" cy="-56" r="18" fill="#22c55e" stroke="#166534" stroke-width="2"/></g>'; }
  function flame(x, y, k) { return '<path class="flame" transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M0,0 Q-16,-8 -10,-24 Q-6,-16 -2,-20 Q-2,-34 6,-40 Q6,-26 12,-20 Q18,-6 0,0 Z" fill="#f97316" stroke="#b91c1c" stroke-width="2"/>'; }
  function buffalo(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-34,-4 V-22 Q-30,-38 -4,-38 H18 Q30,-38 30,-26 V-4 H20 V-16 H-22 V-4 Z" fill="#475569" stroke="#1e293b" stroke-width="2"/><path d="M26,-38 Q32,-50 44,-46 Q56,-40 56,-28 Q50,-22 40,-24 L28,-22 Z" fill="#475569" stroke="#1e293b" stroke-width="2"/><path d="M36,-46 Q30,-60 18,-58 M42,-47 Q44,-60 34,-66" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><path d="M42,-37 h6" stroke="#f8fafc" stroke-width="2.5"/><path d="M-34,-24 Q-44,-16 -40,-4" fill="none" stroke="#1e293b" stroke-width="3"/></g>';
  }
  function plant(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-44" y="-34" width="88" height="34" fill="#cbd5e1" stroke="#334155" stroke-width="2"/><path d="M-32,-34 L-28,-74 H-12 L-8,-34 Z M8,-34 L12,-74 H28 L32,-34 Z" fill="#94a3b8" stroke="#334155" stroke-width="2"/><rect x="-32" y="-22" width="14" height="12" fill="#fde047"/><rect x="-7" y="-22" width="14" height="12" fill="#fde047"/><rect x="18" y="-22" width="14" height="12" fill="#fde047"/></g>'; }
  function kiln(x, y, electric) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-34,0 L-22,-62 H22 L34,0 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.5"/><path d="M-30,-20 H30 M-26,-41 H26" stroke="#7c2d12" stroke-width="2" fill="none"/><path d="M-13,0 V-14 Q0,-28 13,-14 V0 Z" fill="#fde047" stroke="#7c2d12" stroke-width="2"/><path d="M-20,-62 L-12,-72 L-2,-64 L8,-73 L20,-62 Z" fill="#f8fafc" stroke="#64748b" stroke-width="2"/></g>' +
      (electric ? '<path d="M' + (x + 80) + ',' + y + ' V' + (y - 60) + ' M' + (x + 66) + ',' + (y - 52) + ' h28 M' + (x + 68) + ',' + (y - 50) + ' Q' + (x + 50) + ',' + (y - 20) + ' ' + (x + 32) + ',' + (y - 12) + '" fill="none" stroke="#334155" stroke-width="3"/>' : '');
  }
  function shell(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-22,12 Q-24,-14 2,-16 Q24,-14 24,4 Q24,14 12,14 H-14 Q-20,14 -22,12 Z" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/><path d="M14,4 Q14,-8 2,-8 Q-8,-6 -6,3 Q-2,9 4,4" fill="none" stroke="#92400e" stroke-width="2.5"/></g>'; }
  function rice(x, y) { return [-24, 0, 24].map(function (d) { return '<path d="M' + (x + d) + ',' + y + ' Q' + (x + d - 4) + ',' + (y - 30) + ' ' + (x + d + 12) + ',' + (y - 50) + ' M' + (x + d) + ',' + y + ' Q' + (x + d - 6) + ',' + (y - 22) + ' ' + (x + d - 14) + ',' + (y - 32) + '" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/><ellipse cx="' + (x + d + 13) + '" cy="' + (y - 46) + '" rx="4" ry="10" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>'; }).join(''); }
  function log(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-46,-24 H36 V0 H-46 Z" fill="#a16207" stroke="#422006" stroke-width="2.5"/><ellipse cx="36" cy="-12" rx="8" ry="12" fill="#fde68a" stroke="#422006" stroke-width="2.5"/><path d="M-26,-24 v-10 M4,-24 v-12" stroke="#d6d3d1" stroke-width="5"/><path d="M-38,-33 Q-26,-46 -14,-33 Z M-8,-35 Q4,-50 16,-35 Z" fill="#fb923c" stroke="#7c2d12" stroke-width="2"/></g>'; }
  function gem(x, y) { return '<rect x="' + (x - 34) + '" y="' + (y - 62) + '" width="68" height="62" fill="#f0f9ff" stroke="#334155" stroke-width="2.5"/><path d="M' + (x - 20) + ',' + (y - 36) + ' L' + (x - 11) + ',' + (y - 48) + ' H' + (x + 11) + ' L' + (x + 20) + ',' + (y - 36) + ' L' + x + ',' + (y - 12) + ' Z M' + (x - 20) + ',' + (y - 36) + ' H' + (x + 20) + ' M' + (x - 7) + ',' + (y - 36) + ' L' + x + ',' + (y - 12) + ' L' + (x + 7) + ',' + (y - 36) + '" fill="#a5f3fc" stroke="#0e7490" stroke-width="2"/>'; }

  function land() {
    var s = '<rect width="400" height="260" fill="#e0f2fe"/><rect x="250" y="146" width="150" height="114" fill="#7dd3fc"/><path d="M254,150 q12,-9 24,0 q12,9 24,0 q12,-9 24,0 q12,9 24,0 q12,-9 24,0 q12,9 24,0" fill="none" stroke="#0369a1" stroke-width="3"/>' +
      '<path d="M0,140 H252 L276,176 V260 H0 Z" fill="#d6b98c"/><path d="M0,140 H252 L262,155" fill="none" stroke="#16a34a" stroke-width="6"/>' +
      '<rect class="lime" x="0" y="172" width="272" height="30" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>', i;
    for (i = 0; i < 6; i++) s += '<path d="M' + (24 + 44 * i) + ',172 v15 h22 v15" fill="none" stroke="#94a3b8" stroke-width="2"/>';
    return s + '<rect class="coal" x="0" y="222" width="276" height="24" fill="#1f2937"/>' + [20, 70, 118, 170, 226].map(function (x) { return '<path d="M' + x + ',230 l10,6 l12,-5" fill="none" stroke="#6b7280" stroke-width="2"/>'; }).join('');
  }
  var DOTS = [[44, 28], [104, 46], [164, 26], [228, 44], [290, 26], [352, 46]], NEW = [[34, 78], [330, 76]];
  /** Six CO2 molecules before the guess; two more after "up", two fewer after "down". */
  function sky(dir) {
    return DOTS.slice(0, dir === 'out' ? 4 : 6).map(function (p) { return co2(p[0], p[1]); }).join('') + (dir === 'in' ? NEW.map(function (p) { return co2(p[0], p[1], 'new'); }).join('') : '');
  }
  function arrow(p) { return '<g class="move">' + KL.svg.arrow(p[0], p[1], p[2], p[3], '#ffffff', 11) + KL.svg.arrow(p[0], p[1], p[2], p[3], '#b45309', 6) + '</g>'; }
  var ring = '<rect class="still" x="3" y="215" width="268" height="38" rx="8" fill="none" stroke="#facc15" stroke-width="4" stroke-dasharray="9 6"/>';
  var THING = {
    photosynthesis: tree(140, 140, 1), 'fossil-burning': plant(140, 140), 'buried-coal': ring, 'ocean-dissolve': '', 'limestone-kiln': kiln(140, 140), diamond: gem(140, 140), respiration: buffalo(130, 142), wildfire: tree(90, 140, 0.9) + tree(150, 140, 1) + tree(208, 140, 0.9) + flame(114, 142, 0.9) + flame(176, 142, 1.1) + flame(66, 142, 0.7) + flame(232, 142, 0.7),
    smoke: plant(140, 140), rice: rice(140, 140), shell: shell(334, 224), kiln: kiln(120, 140, true), breath: buffalo(130, 142), log: log(140, 140)
  };
  var MOVE = {
    photosynthesis: [[196, 62, 166, 92]], 'fossil-burning': [[140, 222, 140, 146], [200, 98, 200, 62]], 'ocean-dissolve': [[334, 80, 334, 176]], 'limestone-kiln': [[140, 186, 140, 146], [186, 98, 186, 62]], respiration: [[196, 98, 214, 66]], wildfire: [[182, 74, 182, 48]],
    smoke: [[140, 234, 140, 146], [200, 98, 200, 62]], rice: [[196, 56, 166, 86]], shell: [[380, 178, 354, 208]], kiln: [[120, 186, 120, 146], [156, 90, 166, 58]], breath: [[186, 134, 178, 112], [196, 98, 214, 66]], log: [[140, 92, 140, 58]]
  };
  model.draw = function (game, c, open) {
    var dir = game === 'air' ? co2Change(c.id) : 'none';
    return land() + sky(open ? dir : 'none') + THING[c.id] + (open ? (MOVE[c.id] || []).map(arrow).join('') : '');
  };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c9-earth-resources-w', '.c9er .kl-svg{max-width:460px;display:block;margin:.6rem auto;border-radius:14px}.c9er .wk-seg button{min-height:46px;min-width:48px}.c9er .wk-group{margin-top:.6rem}');
    var book = {}, st = { game: 0, at: {}, open: {}, pick: {}, note: {} }, redraw = [];
    GAMES.forEach(function (g) { book[g.id] = marks(g.cases.map(function (c) { return c.id; })); st.at[g.id] = 0; });
    function game() { return GAMES[st.game]; }
    function now() { return game().cases[st.at[game().id]]; }
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.hidden = !o;
          if (!o) return;
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    var pic = KL.svg.create(400, 260, { alt: b('Lát cắt bầu trời, mặt đất, biển và các lớp đá; mỗi cụm ba quả cầu là một phân tử CO₂', 'A slice through sky, land, sea and rock layers; each cluster of three balls is a CO₂ molecule') });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    function forget() { var g = game().id; st.open[g] = null; st.pick[g] = null; st.note[g] = null; }

    function guess(i) {
      var g = game(), c = now(), m = book[g.id], right = i === c.answer, res, note;
      if (m.ok[c.id]) { st.note[g.id] = b('Câu này con đúng rồi. Con chọn câu khác nhé.', 'You already have this one. Pick another question.'); return; }
      if (m.lock[c.id]) { st.note[g.id] = b('Câu này đang để sau. Con làm đúng một câu mới đã.', 'This one is waiting. Get a new one right first.'); return; }
      res = m.guess(c.id, right);
      st.open[g.id] = c.id; st.pick[g.id] = i;
      note = join(right ? b('Đúng. ', 'Right. ') : b('Chưa đúng. ', 'Not yet. '), c.why);
      if (res.reopened) note = join(note, b(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.'));
      else if (!right) note = join(note, b(' Con làm đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.'));
      else if (res.freed) note = join(note, b(' Câu làm sai lúc trước đã mở lại.', ' The one you missed is open again.'));
      st.note[g.id] = note;
      if (model.finished(g, m.ok)) ctx.done(g.task);
    }

    container.appendChild(h('div.c9er', null, [
      seg('mode', b('Con chọn trò', 'Pick a game'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }),
      seg('case', b('Câu số', 'Question'), [0, 1, 2, 3, 4, 5, 6, 7], function (i) {
        var g = game(), m = book[g.id];
        if (!g.cases[i]) return null;
        var id = g.cases[i].id, k = m.ok[id] ? 'ok' : m.lock[id] ? 'lock' : '', t = String(i + 1) + (k === 'ok' ? ' ✓' : k ? ' ✗' : '');
        return { pressed: st.at[g.id] === i, mark: k, label: b(t, t) };
      }, function (i) { st.at[game().id] = i; forget(); }),
      ask, pic,
      seg('pick', b('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick[game().id] === i, label: now().options[i] }; }, function (i) { guess(i); }),
      msg]));

    var asked = '';
    function render() {
      var g = game(), c = now(), n = book[g.id].count();
      redraw.forEach(function (f) { f(); });
      if (asked !== g.id + c.id) { clear(ask).appendChild(bi(c.ask)); asked = g.id + c.id; }
      pic.innerHTML = model.draw(g.id, c, st.open[g.id] === c.id);
      clear(msg).appendChild(bi(st.note[g.id] || b('Con đoán rồi mới xem kết quả. Đã đúng ' + n + ' câu, cần ' + g.need + (g.id === 'air' ? ', có đủ tăng, giảm và không đổi.' : '.'), 'Guess first, then see. Right so far: ' + n + ' of ' + g.need + ' needed' + (g.id === 'air' ? ', with one each of up, down and no change.' : '.'))));
    }
    render();
  }

  mount.model = model;
  KL.registerWidget('c9-earth-resources/carbon-cycle', mount);
})(typeof window !== 'undefined' ? window : globalThis);
