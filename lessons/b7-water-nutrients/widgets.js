/* [dot9] b7-water-nutrients widgets (KHTN 7, Bài 29 - k7 123-127).
 * "b7-water-nutrients/nutrient-lab" has two modes:
 *   - "Đĩa ăn" (the plate): the child presses foods into a tray; five bars show the points of each nutrient group and
 *     which group is still missing (a dashed red track). Points are a stated rough estimate, not measured data.
 *   - "Nước trong ngày" (water in a day): the child adds and removes millilitres on five channels (drink, food,
 *     urine, sweat, breath) and watches the two bars "vào" / "ra" come level. Sample numbers, marked as such.
 * Nothing is pre-filled: no task ticks until the child presses something (ctx.done only after a real move).
 * Pure model: KL.widgets['b7-water-nutrients/nutrient-lab'].model (no DOM, unit-tested).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var GROUPS = [
    { id: 'dam', vi: 'Chất đạm', en: 'Protein', color: '#dc2626', role: { vi: 'Xây nên tế bào và cơ thể', en: 'Builds cells and the body' } },
    { id: 'duong', vi: 'Chất bột đường', en: 'Carbohydrates', color: '#f59e0b', role: { vi: 'Cấp năng lượng chủ yếu', en: 'Main energy source' } },
    { id: 'beo', vi: 'Chất béo', en: 'Fats', color: '#7c3aed', role: { vi: 'Dự trữ năng lượng, chống mất nhiệt, hoà tan một số vitamin', en: 'Stores energy, keeps heat in, dissolves some vitamins' } },
    { id: 'vitamin', vi: 'Vitamin', en: 'Vitamins', color: '#0d9488', role: { vi: 'Tham gia trao đổi chất, không cấp năng lượng', en: 'Takes part in body chemistry, gives no energy' } },
    { id: 'khoang', vi: 'Chất khoáng', en: 'Minerals', color: '#2563eb', role: { vi: 'Tham gia cấu tạo xương, răng, enzyme', en: 'Part of bones, teeth and enzymes' } }
  ];
  /* points per group are an order-of-magnitude estimate (nhiều = 3, vừa = 2, ít = 1), said out loud in the message */
  var FOODS = [
    { id: 'com', vi: 'Cơm', en: 'Rice', color: '#fbbf24', g: { duong: 3 } },
    { id: 'banh', vi: 'Bánh mì', en: 'Bread', color: '#d6a75c', g: { duong: 3 } },
    { id: 'khoai', vi: 'Khoai lang', en: 'Sweet potato', color: '#f97316', g: { duong: 2, khoang: 1 } },
    { id: 'ca', vi: 'Cá', en: 'Fish', color: '#60a5fa', g: { dam: 3, bao: 1 } },
    { id: 'thit', vi: 'Thịt bò', en: 'Beef', color: '#b91c1c', g: { dam: 3, bao: 2 } },
    { id: 'trung', vi: 'Trứng', en: 'Egg', color: '#fde68a', g: { dam: 3, bao: 1 } },
    { id: 'dau', vi: 'Đậu phụ', en: 'Tofu', color: '#fef3c7', g: { dam: 2, khoang: 1 } },
    { id: 'sua', vi: 'Sữa', en: 'Milk', color: '#cbd5e1', g: { dam: 2, bao: 2, khoang: 2 } },
    { id: 'dauho', vi: 'Dầu ăn', en: 'Cooking oil', color: '#eab308', g: { bao: 3 } },
    { id: 'bo', vi: 'Bơ', en: 'Butter', color: '#fcd34d', g: { bao: 3 } },
    { id: 'rai', vi: 'Rau cải', en: 'Greens', color: '#22c55e', g: { vitamin: 2, khoang: 2 } },
    { id: 'chuoi', vi: 'Chuối', en: 'Banana', color: '#facc15', g: { duong: 2, vitamin: 2, khoang: 1 } },
    { id: 'cam', vi: 'Cam', en: 'Orange', color: '#fb923c', g: { vitamin: 2, khoang: 1 } },
    { id: 'keo', vi: 'Kẹo ngọt', en: 'Sweets', color: '#f472b6', g: { duong: 3 } }
  ];
  var ALIAS = { bao: 'beo' };

  var WATER = [
    { id: 'drink', vi: 'Nước uống', en: 'Drinking water', dir: 'in', step: 100, max: 1600 },
    { id: 'food', vi: 'Trong thức ăn', en: 'In food', dir: 'in', step: 100, max: 1200 },
    { id: 'urine', vi: 'Nước tiểu', en: 'Urine', dir: 'out', step: 100, max: 1600 },
    { id: 'sweat', vi: 'Mồ hôi', en: 'Sweat', dir: 'out', step: 100, max: 1200 },
    { id: 'breath', vi: 'Hơi thở', en: 'Breathing', dir: 'out', step: 50, max: 600 }
  ];
  var CAP = 6;           /* 6 points fills a group bar */
  var WATER_CAP = 2400;  /* mL: both water bars share this scale */
  var INK = '#1e293b', MUTED = '#64748b', LINE = '#cbd5e1';

  function foodById(id) {
    for (var i = 0; i < FOODS.length; i++) if (FOODS[i].id === id) return FOODS[i];
    return null;
  }
  function gOf(group) {
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].id === group) return GROUPS[i];
    return GROUPS[0];
  }
  function clean(items) {
    var out = [], seen = {};
    (Array.isArray(items) ? items : []).forEach(function (id) {
      if (!seen[id] && foodById(id)) { seen[id] = true; out.push(id); }
    });
    return out;
  }
  function emptyScores() {
    var s = {};
    GROUPS.forEach(function (g) { s[g.id] = 0; });
    return s;
  }
  function pointsOf(food, groupId) {
    var total = 0;
    Object.keys(food.g).forEach(function (k) { if ((ALIAS[k] || k) === groupId) total += food.g[k]; });
    return total;
  }

  var model = {
    GROUPS: GROUPS, FOODS: FOODS, WATER: WATER, CAP: CAP, WATER_CAP: WATER_CAP,
    /** Points of every nutrient group for a tray of food ids; foods not in FOODS are ignored. */
    tray: function (items) {
      var s = emptyScores();
      clean(items).forEach(function (id) {
        var f = foodById(id);
        GROUPS.forEach(function (g) { s[g.id] += pointsOf(f, g.id); });
      });
      return s;
    },
    /** Group ids with no points at all: what the plate is missing. Takes a tray() result or a list of food ids. */
    missing: function (trayScores) {
      var s = (trayScores && typeof trayScores === 'object' && !Array.isArray(trayScores)) ? trayScores : model.tray(trayScores);
      return GROUPS.filter(function (g) { return (s[g.id] || 0) === 0; }).map(function (g) { return g.id; });
    },
    /** Does the tray hold any food of this group? */
    has: function (items, groupId) { return model.tray(items)[groupId] > 0; },
    /** The foods of one group that are in the tray. */
    ofGroup: function (items, groupId) {
      return clean(items).filter(function (id) { return pointsOf(foodById(id), groupId) > 0; });
    },
    /** Water in / out in millilitres: each channel is clamped to 0..max and rounded to its step. */
    waterBalance: function (inputs, outputs) {
      var inn = 0, out = 0;
      WATER.forEach(function (c) {
        var src = (c.dir === 'in' ? inputs : outputs) || {};
        var v = Math.max(0, Math.min(c.max, Math.round((Number(src[c.id]) || 0) / c.step) * c.step));
        if (c.dir === 'in') inn += v; else out += v;
      });
      return { inTotal: inn, outTotal: out, delta: inn - out, even: inn === out };
    },
    /** 0-1 of a group bar. */
    barOf: function (points) { return Math.max(0, Math.min(1, (Number(points) || 0) / CAP)); },
    /** 0-1 of a water bar. */
    waterBar: function (mL) { return Math.max(0, Math.min(1, (Number(mL) || 0) / WATER_CAP)); },
    groupOf: function (id) { return ALIAS[id] || id; },
    roleOf: function (groupId) { return gOf(groupId).role; }
  };

  /* ---------------------------------------------------------------- the widget (DOM) */
  function nutrientLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, I = KL.i18n;
    ctx = ctx || {};
    var st = { mode: 'plate', tray: [], water: {}, moved: false, waterMoved: false, fatSeen: false };
    WATER.forEach(function (c) { st.water[c.id] = 0; });

    KL.ui.addStyle('b7-water-nutrients',
      '.wn-modes{display:flex;flex-wrap:wrap;gap:.4rem;margin:.3rem 0}' +
      '.wn-foods{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.4rem;margin:.5rem 0}' +
      '.wn-foods button{min-height:46px;display:flex;align-items:center;justify-content:center;gap:.35rem}' +
      '.wn-foods i{width:14px;height:14px;border-radius:50%;flex:0 0 auto;border:1.5px solid rgba(0,0,0,.28)}' +
      '.wn-chans{display:flex;flex-direction:column;gap:.35rem;margin:.5rem 0}' +
      '.wn-chan{display:flex;align-items:center;gap:.4rem;flex-wrap:wrap;border:2px solid var(--line);border-radius:12px;padding:.25rem .5rem}' +
      '.wn-chan button{min-width:48px;min-height:42px;font-size:1.15rem}' +
      '.wn-chan .wn-name{flex:1 1 130px;font-weight:800}' +
      '.wn-tray{display:flex;flex-wrap:wrap;gap:.3rem;margin-top:.4rem}' +
      '.wn-chip{border-radius:999px;padding:.2rem .6rem;font-weight:800;background:#fff;border:2px solid var(--line);display:flex;align-items:center;gap:.3rem}' +
      '.wn-chip i{width:11px;height:11px;border-radius:50%;border:1.5px solid rgba(0,0,0,.25)}');

    var modePlate = h('button.wk-btn', { type: 'button', 'data-role': 'mode', 'data-value': 'plate' }, bi({ vi: 'Đĩa ăn', en: 'My plate' }));
    var modeWater = h('button.wk-btn', { type: 'button', 'data-role': 'mode', 'data-value': 'water' }, bi({ vi: 'Nước trong ngày', en: 'Water in a day' }));
    var svg = S.create(640, 400, { alt: { vi: 'Bảng điểm của năm nhóm chất trong khay', en: 'Score board of the five nutrient groups' } });
    var scene = el('g');
    svg.appendChild(scene);
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var foodsBox = h('div.wn-foods', { role: 'group', 'data-role': 'foods' });
    var chansBox = h('div.wn-chans', { role: 'group', 'data-role': 'channels' });
    var trayBox = h('div.wn-tray', { 'data-role': 'tray' });

    function scoreNode(label, value, color) {
      return h('span.wk-value', { 'data-role': 'score', 'data-group': label.id, 'data-value': String(value) },
        [h('i', { style: 'background:' + color }), bi({ vi: label.vi + ': ' + value, en: label.en + ': ' + value })]);
    }

    /* ---------- plate mode ---------- */
    var foodButtons = FOODS.map(function (f) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'food', 'data-value': f.id,
        onclick: function () { toggleFood(f.id); } },
        [h('i', { style: 'background:' + f.color }), bi({ vi: f.vi, en: f.en })]);
      foodsBox.appendChild(b);
      return b;
    });
    function toggleFood(id) {
      var k = st.tray.indexOf(id);
      if (k >= 0) st.tray.splice(k, 1); else st.tray.push(id);
      st.moved = true;
      if (pointsOf(foodById(id), 'beo') > 0) st.fatSeen = true;
      draw();
    }

    /* ---------- water mode ---------- */
    var chanRows = WATER.map(function (c) {
      var val = h('span.wk-value', { 'data-role': 'ml', 'data-channel': c.id }, bi({ vi: '0 mL', en: '0 mL' }));
      var minus = h('button.wk-btn', { type: 'button', 'data-role': 'minus', 'data-value': c.id,
        'aria-label': I.plain({ vi: 'Bớt ' + c.vi, en: 'Less ' + c.en }), onclick: function () { stepWater(c, -1); } }, h('span', null, '−'));
      var plus = h('button.wk-btn', { type: 'button', 'data-role': 'plus', 'data-value': c.id,
        'aria-label': I.plain({ vi: 'Thêm ' + c.vi, en: 'More ' + c.en }), onclick: function () { stepWater(c, 1); } }, h('span', null, '+'));
      chansBox.appendChild(h('div.wn-chan', null, [h('span.wn-name', null,
        bi({ vi: (c.dir === 'in' ? 'Vào · ' : 'Ra · ') + c.vi, en: (c.dir === 'in' ? 'In · ' : 'Out · ') + c.en })), minus, val, plus]));
      return { c: c, val: val };
    });
    function stepWater(c, sign) {
      var next = Math.max(0, Math.min(c.max, st.water[c.id] + sign * c.step));
      if (next === st.water[c.id]) return;
      st.water[c.id] = next;
      st.waterMoved = true;
      draw();
    }

    modePlate.addEventListener('click', function () { st.mode = 'plate'; draw(); });
    modeWater.addEventListener('click', function () { st.mode = 'water'; draw(); });

    /* ---------- drawing ---------- */
    function dropRow(x, y, total, fill) {
      var g = el('g', { 'data-role': 'drops', 'data-count': String(Math.round(total / 200)) });
      var n = Math.round(total / 200);
      for (var i = 0; i < n && i < 12; i++) {
        var cx = x + i * 26;
        g.appendChild(el('path', { d: 'M' + cx + ',' + (y + 16) + ' c-8,-11 -4,-20 0,-24 c4,4 8,13 0,24 z', fill: fill }));
      }
      return g;
    }

    function drawPlate() {
      var scores = model.tray(st.tray), miss = model.missing(scores);
      S.clear(scene);
      scene.appendChild(el('rect', { x: 0, y: 0, width: 640, height: 400, rx: 14, fill: '#f8fafc', stroke: LINE, 'stroke-width': 2 }));
      scene.appendChild(S.biText(24, 36, { vi: 'Điểm của năm nhóm chất', en: 'Points of the five groups' }, { size: 28, anchor: 'start', fill: INK, weight: 800 }));
      GROUPS.forEach(function (g, i) {
        var y = 100 + i * 62;   // 62 apart: the English sub-line of a row stays clear of the next row
        scene.appendChild(S.biText(24, y, { vi: g.vi, en: g.en }, { size: 28, anchor: 'start', fill: INK, weight: 800 }));
        scene.appendChild(el('rect', { x: 250, y: y - 22, width: 320, height: 28, rx: 14, fill: '#e2e8f0', 'data-role': 'track', 'data-group': g.id }));
        var w = Math.round(320 * model.barOf(scores[g.id]));
        if (w > 0) scene.appendChild(el('rect', { x: 250, y: y - 22, width: w, height: 28, rx: 14, fill: g.color, 'data-role': 'bar', 'data-group': g.id, 'data-points': String(scores[g.id]) }));
        else scene.appendChild(el('rect', { x: 250, y: y - 22, width: 320, height: 28, rx: 14, fill: 'none', stroke: '#dc2626', 'stroke-width': 2.5, 'stroke-dasharray': '7 6', 'data-role': 'empty', 'data-group': g.id }));
        scene.appendChild(S.biText(590, y, { vi: String(scores[g.id]), en: String(scores[g.id]) }, { size: 28, anchor: 'start', fill: miss.indexOf(g.id) >= 0 ? '#dc2626' : MUTED, weight: 800 }));
      });
      KL.ui.clear(readout);
      GROUPS.forEach(function (g) { readout.appendChild(scoreNode(g, scores[g.id], g.color)); });
      KL.ui.clear(trayBox);
      st.tray.forEach(function (id) {
        var f = foodById(id);
        trayBox.appendChild(h('span.wn-chip', { 'data-role': 'chip', 'data-value': id }, [h('i', { style: 'background:' + f.color }), bi({ vi: f.vi, en: f.en })]));
      });
      var m;
      if (!st.moved) m = { vi: 'Bấm vào món ăn để xếp vào khay. Bảng bên trên đếm điểm của năm nhóm chất.', en: 'Press foods to put them in the tray. The board counts the five nutrient groups.' };
      else if (!st.tray.length) m = { vi: 'Khay đang trống nên cả năm nhóm đều 0 điểm. Thêm món đi con.', en: 'The tray is empty, so all five groups score 0. Add some food.' };
      else if (miss.length) m = { vi: 'Khay còn thiếu: ' + miss.map(function (id) { return gOf(id).vi.toLowerCase(); }).join(', ') + '. Điểm chỉ là ước lượng, món giàu nhóm nào thì nhóm ấy nhiều điểm hơn.',
        en: 'Still missing: ' + miss.map(function (id) { return gOf(id).en.toLowerCase(); }).join(', ') + '. The points are a rough estimate.' };
      else m = { vi: 'Khay đã đủ cả năm nhóm chất. Số điểm là ước lượng, không phải số đo thật.', en: 'All five groups are now on the plate. The points are an estimate, not a measurement.' };
      if (st.fatSeen) m = { vi: m.vi + ' Chất béo không chỉ có hại: nó dự trữ năng lượng, chống mất nhiệt và hoà tan một số vitamin.',
        en: m.en + ' Fat is not only harmful: it stores energy, keeps heat in and dissolves some vitamins.' };
      KL.ui.clear(msg);
      msg.appendChild(bi(m));
      svg.setAttribute('aria-label', I.plain({ vi: 'Điểm nhóm chất: ' + GROUPS.map(function (g) { return g.vi + ' ' + scores[g.id]; }).join(', '),
        en: 'Group points: ' + GROUPS.map(function (g) { return g.en + ' ' + scores[g.id]; }).join(', ') }));
      foodButtons.forEach(function (b, i) { b.setAttribute('aria-pressed', String(st.tray.indexOf(FOODS[i].id) >= 0)); });
      if (st.moved && !miss.length) ctx.done && ctx.done('plate-full');
      if (st.fatSeen) ctx.done && ctx.done('fat-role');
    }

    function drawWater() {
      var b = model.waterBalance(st.water, st.water);
      S.clear(scene);
      scene.appendChild(el('rect', { x: 0, y: 0, width: 640, height: 400, rx: 14, fill: '#f8fafc', stroke: LINE, 'stroke-width': 2 }));
      scene.appendChild(S.biText(24, 36, { vi: 'Nước vào và ra mỗi ngày', en: 'Water in and out each day' }, { size: 28, anchor: 'start', fill: INK, weight: 800 }));
      [['Vào', 'In', b.inTotal, '#2563eb', 100, 118], ['Ra', 'Out', b.outTotal, '#ea580c', 230, 248]].forEach(function (r) {
        scene.appendChild(S.biText(24, r[4], { vi: r[0], en: r[1] }, { size: 28, anchor: 'start', fill: r[3], weight: 800 }));
        scene.appendChild(el('rect', { x: 120, y: r[4] - 24, width: 400, height: 32, rx: 16, fill: '#e2e8f0', 'data-role': 'water-track', 'data-dir': r[0] }));
        var w = Math.round(400 * model.waterBar(r[2]));
        if (w > 0) scene.appendChild(el('rect', { x: 120, y: r[4] - 24, width: w, height: 32, rx: 16, fill: r[3], 'data-role': 'water-bar', 'data-dir': r[0], 'data-ml': String(r[2]) }));
        scene.appendChild(S.biText(534, r[4], { vi: r[2] + ' mL', en: r[2] + ' mL' }, { size: 28, anchor: 'start', fill: r[3], weight: 800 }));
        scene.appendChild(dropRow(128, r[5], r[2], r[3] === '#2563eb' ? '#93c5fd' : '#fdba74'));
      });
      chanRows.forEach(function (r) {
        KL.ui.clear(r.val);
        r.val.appendChild(bi({ vi: st.water[r.c.id] + ' mL', en: st.water[r.c.id] + ' mL' }));
      });
      KL.ui.clear(readout);
      readout.appendChild(h('span.wk-value', { 'data-role': 'balance', 'data-delta': String(b.delta) },
        bi(b.even ? { vi: 'Cân bằng: vào = ra', en: 'Balanced: in = out' }
          : b.delta > 0 ? { vi: 'Vào nhiều hơn ' + b.delta + ' mL', en: b.delta + ' mL more in' } : { vi: 'Ra nhiều hơn ' + (-b.delta) + ' mL', en: (-b.delta) + ' mL more out' })));
      var m;
      if (!st.waterMoved) m = { vi: 'Bấm + và − để đặt lượng nước (số minh hoạ). Con có bất ngờ vì cơ thể mất nước cả khi không khát không?',
        en: 'Press + and − to set the amounts (sample numbers). Surprised that the body loses water even when you are not thirsty?' };
      else if (b.even) m = { vi: 'Nước vào đúng bằng nước ra nên cơ thể giữ được mức ổn định. Đây là số minh hoạ, không phải số đo của con.',
        en: 'Water in equals water out, so the body stays steady. These are sample numbers, not your own measurements.' };
      else if (b.delta > 0) m = { vi: 'Vào nhiều hơn ra: phần thừa sẽ theo nước tiểu đi ra.', en: 'More in than out: the extra leaves as urine.' };
      else m = { vi: 'Ra nhiều hơn vào: cơ thể đang thiếu nước nên các quá trình sống bị rối loạn.', en: 'More out than in: the body lacks water, so its life processes go wrong.' };
      KL.ui.clear(msg);
      msg.appendChild(bi(m));
      svg.setAttribute('aria-label', I.plain({ vi: 'Nước vào ' + b.inTotal + ' mL, nước ra ' + b.outTotal + ' mL', en: 'Water in ' + b.inTotal + ' mL, water out ' + b.outTotal + ' mL' }));
      if (st.waterMoved && b.even) ctx.done && ctx.done('water-even');
    }

    function draw() {
      modePlate.setAttribute('aria-pressed', String(st.mode === 'plate'));
      modeWater.setAttribute('aria-pressed', String(st.mode === 'water'));
      foodsBox.style.display = st.mode === 'plate' ? '' : 'none';
      trayBox.style.display = st.mode === 'plate' ? '' : 'none';
      chansBox.style.display = st.mode === 'water' ? '' : 'none';
      if (st.mode === 'plate') drawPlate(); else drawWater();
    }

    host.appendChild(h('div.wn-modes', { role: 'group', 'data-role': 'modes' }, [modePlate, modeWater]));
    host.appendChild(svg);
    host.appendChild(foodsBox);
    host.appendChild(trayBox);
    host.appendChild(chansBox);
    host.appendChild(readout);
    host.appendChild(msg);
    draw();
    return { destroy: function () {} };
  }
  nutrientLab.model = model;
  KL.registerWidget('b7-water-nutrients/nutrient-lab', nutrientLab);
})(typeof window !== 'undefined' ? window : globalThis);
