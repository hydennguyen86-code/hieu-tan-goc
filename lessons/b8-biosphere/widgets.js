/* b8-biosphere/biome-trek: predict, then check.
 * Land: temperature + rain give a biome (biomeOf). A task counts only when the prediction fits. After a wrong one the
 * biome is shown, but it no longer counts until the child has checked another biome.
 * Sea: the child predicts whether animals still live deeper than 200 m, then drags and lets go. Only the depth where the
 * slider is released counts, so sweeping past 200 m finishes nothing. yOf() draws every depth inside its own layer.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MAX_DEPTH = 11000;   // deepest sea floor is about 11,000 m

  var BIOMES = {
    tundra: { id: 'tundra', vi: 'Đồng rêu hàn đới', en: 'Arctic tundra', cat: 'cold',
      descVi: 'Rất lạnh, đất đóng băng gần như quanh năm. Ở đây chủ yếu có rêu, địa y và cây bụi thấp.', descEn: 'Very cold, with soil frozen almost all year. Mostly mosses, lichens and low shrubs grow here.' },
    taiga: { id: 'taiga', vi: 'Rừng lá kim', en: 'Coniferous forest', cat: 'cold',
      descVi: 'Lạnh, mùa đông dài. Cây lá kim như thông và vân sam mọc thành rừng.', descEn: 'Cold, with a long winter. Needle-leaf trees such as pines and spruces form forests.' },
    'temperate-forest': { id: 'temperate-forest', vi: 'Rừng ôn đới', en: 'Temperate forest', cat: 'wet',
      descVi: 'Đủ mưa, bốn mùa rõ rệt. Nhiều cây lá rộng rụng lá theo mùa.', descEn: 'Enough rain and four clear seasons. Many broadleaf trees drop their leaves each year.' },
    'temperate-grassland': { id: 'temperate-grassland', vi: 'Đồng cỏ ôn đới', en: 'Temperate grassland', cat: 'dry',
      descVi: 'Mưa vừa phải, không đủ cho rừng rậm. Cỏ mọc rộng khắp, có nhiều động vật ăn cỏ.', descEn: 'Moderate rain, not enough for dense forest. Wide grassland with many grazing animals.' },
    'tropical-rainforest': { id: 'tropical-rainforest', vi: 'Rừng mưa nhiệt đới', en: 'Tropical rainforest', cat: 'wet',
      descVi: 'Nóng quanh năm, mưa nhiều. Rừng có nhiều tầng cây và rất nhiều loài.', descEn: 'Hot all year with much rain. The forest has many layers of trees and very many species.' },
    savanna: { id: 'savanna', vi: 'Savan', en: 'Savanna', cat: 'dry',
      descVi: 'Nóng, có mùa mưa và mùa khô rõ. Cỏ mọc rộng, xen vài cây gỗ thưa.', descEn: 'Hot, with a clear rainy season and dry season. Wide grassland with a few scattered trees.' },
    desert: { id: 'desert', vi: 'Sa mạc', en: 'Desert', cat: 'dry',
      descVi: 'Rất khô, mưa rất ít. Chỉ có ít cây chịu hạn và động vật biết giữ nước.', descEn: 'Very dry, with very little rain. Only a few drought-hardy plants and water-saving animals live here.' }
  };

  function biomeOf(zone, moisture) {
    if (zone === 'polar') return BIOMES.tundra;
    if (zone === 'subpolar') return BIOMES.taiga;
    if (moisture === 'dry') return BIOMES.desert;
    if (zone === 'temperate') return moisture === 'wet' ? BIOMES['temperate-forest'] : BIOMES['temperate-grassland'];
    return moisture === 'wet' ? BIOMES['tropical-rainforest'] : BIOMES.savanna;
  }

  var LAYERS = {
    surface: { id: 'surface', vi: 'Tầng mặt', en: 'Surface layer', lifeVi: 'Nhiều nắng. Có sinh vật nổi và nhiều loài cá.', lifeEn: 'Plenty of sunlight. There are drifting organisms and many kinds of fish.' },
    middle: { id: 'middle', vi: 'Tầng giữa', en: 'Middle layer', lifeVi: 'Ánh sáng yếu dần rồi tắt hẳn. Vẫn có mực và nhiều loài cá bơi khoẻ.', lifeEn: 'Light fades and then disappears. Squid and many strong-swimming fish still live here.' },
    bottom: { id: 'bottom', vi: 'Tầng đáy', en: 'Bottom layer', lifeVi: 'Tối đen, lạnh, nước ép rất mạnh. Vẫn có động vật sống ở đáy.', lifeEn: 'Pitch dark, cold, with very strong water pressure. Animals still live on the bottom.' }
  };
  function marineZone(depthM) { return depthM <= 200 ? LAYERS.surface : depthM <= 1500 ? LAYERS.middle : LAYERS.bottom; }
  /** Height of a depth in the picture: the three layers are drawn equally tall, so the picture is not to scale. */
  function yOf(d) {
    if (d <= 200) return 12 + d / 200 * 66;
    if (d <= 1500) return 78 + (d - 200) / 1300 * 66;
    return 144 + (Math.min(d, MAX_DEPTH) - 1500) / (MAX_DEPTH - 1500) * 66;
  }

  function tasksDone(state) {
    var s = state || {}, done = [];
    if (s.foundVietnam) done.push('rainforest');
    if (s.foundDryOrPolar) done.push('extreme');
    if (s.checkedDeepOcean) done.push('marine');
    return done;
  }

  function vi(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function en(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ---------- pictures ---------- */
  function rect(x, y, w, h, fill, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"/>'; }
  function oval(x, y, a, b, fill, stroke) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>'; }
  function path(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>'; }
  function roundTree(x, top, r, color) { return rect(x - 5, top, 10, 114 - top, '#78350f') + oval(x, top, r, r, color, '#14532d'); }
  function fish(x, y, color) { return path('M' + (x + 16) + ',' + y + 'L' + (x + 30) + ',' + (y - 9) + 'V' + (y + 9) + 'Z', color, '#1e293b', 1.5) + oval(x, y, 19, 10, color, '#1e293b') + oval(x - 10, y - 2, 2, 2, '#1e293b'); }

  function drawLand(biome, zone, revealed) {
    var s, id = biome.id;
    function grass(xs) { return xs.map(function (x) { return path('M' + x + ',110L' + (x + 5) + ',94L' + (x + 9) + ',110M' + (x + 9) + ',110L' + (x + 16) + ',97', 'none', '#65a30d', 3); }).join(''); }
    if (!revealed) {
      s = rect(8, 8, 384, 134, '#f1f5f9', 10) + rect(8, 108, 384, 34, '#cbd5e1', 8) + KL.svg.t(200, 78, '?', '?', { size: 48, weight: 800, fill: '#475569' });
    } else if (id === 'tundra') {
      s = rect(8, 8, 384, 134, '#e0f2fe', 10) + rect(8, 108, 384, 34, '#cbd5e1', 8) + [60, 130, 215, 290, 350].map(function (x, i) { return oval(x, 108, 22 + i % 2 * 8, 6, i % 2 ? '#84cc16' : '#a3a635'); }).join('') +
        [70, 150, 240, 330].map(function (x, i) { return oval(x, 34 + i % 2 * 22, 3, 3, '#94a3b8'); }).join('');
    } else if (id === 'taiga') {
      s = rect(8, 8, 384, 134, '#dbeafe', 10) + rect(8, 108, 384, 34, '#a7f3d0', 8) + [50, 110, 170, 230, 290, 350].map(function (x, i) { var y = 24 + i % 2 * 12; return rect(x - 4, 90, 8, 22, '#78350f') + path('M' + x + ',' + y + 'L' + (x - 22) + ',94H' + (x + 22) + 'Z', '#065f46'); }).join('');
    } else if (id === 'tropical-rainforest') {
      s = rect(8, 8, 384, 134, '#bae6fd', 10) + rect(8, 108, 384, 34, '#15803d', 8) + [50, 125, 200, 275, 350].map(function (x) { return roundTree(x, 48, 27, '#16a34a'); }).join('') + [88, 162, 238, 312].map(function (x) { return roundTree(x, 82, 17, '#4ade80'); }).join('') +
        path('M86,16L80,30M162,16L156,30M238,16L232,30M312,16L306,30', 'none', '#0284c7', 3);
    } else if (id === 'temperate-forest') {
      s = rect(8, 8, 384, 134, '#e0f2fe', 10) + rect(8, 108, 384, 34, '#86efac', 8) + [60, 130, 200, 270, 340].map(function (x, i) { return roundTree(x, 58, 26, ['#22c55e', '#f59e0b', '#ea580c'][i % 3]); }).join('');
    } else if (id === 'desert') {
      s = rect(8, 8, 384, 134, '#fef3c7', 10) + path('M8,112Q90,92 180,110Q280,126 392,102V142H8Z', '#fbbf24') + oval(335, 36, 17, 17, '#f97316') +
        (zone === 'tropical' ? path('M120,108V50M120,82H102V64M120,74H138V58', 'none', '#15803d', 11) : [110, 250].map(function (x) { return path('M' + x + ',110L' + (x - 14) + ',92M' + x + ',110V88M' + x + ',110L' + (x + 14) + ',93', 'none', '#7c6f28', 4); }).join(''));
    } else {   // both grasslands; only the savanna has scattered trees
      s = rect(8, 8, 384, 134, '#fef9c3', 10) + rect(8, 108, 384, 34, '#bef264', 8) + grass([24, 60, 150, 190, 300, 366]) +
        (id === 'savanna' ? oval(345, 34, 16, 16, '#eab308') + rect(116, 58, 8, 52, '#78350f') + oval(120, 54, 40, 13, '#4d7c0f') + rect(256, 72, 6, 38, '#78350f') + oval(259, 70, 28, 9, '#4d7c0f')
          : oval(250, 84, 28, 16, '#92400e', '#451a03') + oval(218, 88, 11, 10, '#78350f', '#451a03') + path('M234,98V110M266,98V110', 'none', '#451a03', 6));
    }
    return KL.svg.card(s, 150);
  }

  function drawSea(depth, seen) {
    var y = yOf(depth);
    function mark(ty, v, e) { return KL.svg.t(96, ty, v, e, { size: v === e ? 21 : 23, weight: 800, fill: '#334155', anchor: 'end' }); }
    function hidden(cy, fill) { return KL.svg.t(246, cy, '?', '?', { size: 34, weight: 800, fill: fill }); }
    return KL.svg.card(
      rect(102, 12, 288, 66, '#bae6fd') + rect(102, 78, 288, 66, '#0284c7') + rect(102, 144, 288, 72, '#082f49') + path('M102,210Q166,204 230,210Q310,216 390,208V216H102Z', '#57534e') +
      [[140, 30], [164, 54], [196, 34]].map(function (p) { return oval(p[0], p[1], 5, 5, '#e879f9', '#86198f'); }).join('') + fish(300, 42, '#f59e0b') +
      (seen ? fish(180, 108, '#e2e8f0') + fish(300, 118, '#fca5a5') + oval(250, 186, 17, 10, '#f97316', '#7c2d12') + path('M237,192L225,201M263,192L275,201M235,186H222M265,186H278', 'none', '#f97316', 4) : hidden(122, '#ffffff') + hidden(190, '#ffffff')) +
      mark(30, '0 m', '0 m') + mark(85, '200 m', '200 m') + mark(142, '1 500 m', '1,500 m') +
      '<line x1="106" y1="' + y.toFixed(2) + '" x2="386" y2="' + y.toFixed(2) + '" stroke="#facc15" stroke-width="3" stroke-dasharray="7 5" data-role="depth-line"/><circle cx="116" cy="' + y.toFixed(2) + '" r="6" fill="#facc15" stroke="#713f12" stroke-width="2"/>', 228);
  }

  /* ---------- widget ---------- */
  function biomeTrek(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var state = { mode: 'land', foundVietnam: false, foundDryOrPolar: false, checkedDeepOcean: false,
      zone: 'temperate', moisture: 'medium', pred: null, revealed: false, blocked: null,
      depth: 100, seaPred: null, seaResult: null, seaBlocked: null };
    var nudge = null, reported = {}, keyHeld = false, moved = false;

    function markDone() { tasksDone(state).forEach(function (id) { if (!reported[id]) { reported[id] = true; if (ctx && ctx.done) ctx.done(id); } }); }
    function say(el, text) { KL.ui.clear(el); el.appendChild(bi(text)); }
    function group(name, label, list, get, press) {
      var btns = {};
      var seg = h('div.wk-seg', { role: 'group', 'aria-label': label.vi + ' / ' + label.en }, list.map(function (o) {
        btns[o.id] = h('button', { type: 'button', 'data-group': name, 'data-id': o.id, 'aria-pressed': 'false', onclick: function () { press(o.id); } }, bi({ vi: o.vi, en: o.en }));
        return btns[o.id];
      }));
      return { el: seg, sync: function () { Object.keys(btns).forEach(function (k) { btns[k].setAttribute('aria-pressed', String(get() === k)); }); } };
    }

    var modes = group('mode', { vi: 'Chọn nơi khám phá', en: 'Choose where to explore' }, [{ id: 'land', vi: 'Trên cạn', en: 'Terrestrial' }, { id: 'marine', vi: 'Biển theo độ sâu', en: 'Marine depth' }],
      function () { return state.mode; }, function (id) { state.mode = id; nudge = null; render(); });

    function climate(key) { return function (id) { if (state[key] === id) return; state[key] = id; state.pred = null; state.revealed = false; nudge = null; render(); }; }
    var zones = group('zone', { vi: 'Nhiệt độ', en: 'Temperature' }, [
      { id: 'polar', vi: 'Vùng cực (rất lạnh)', en: 'Polar (very cold)' }, { id: 'subpolar', vi: 'Cận cực (lạnh)', en: 'Subpolar (cold)' },
      { id: 'temperate', vi: 'Ôn đới', en: 'Temperate' }, { id: 'tropical', vi: 'Nhiệt đới (nóng)', en: 'Tropical (hot)' }], function () { return state.zone; }, climate('zone'));
    var rains = group('rain', { vi: 'Lượng mưa', en: 'Rain' }, [
      { id: 'wet', vi: 'Mưa nhiều', en: 'Much rain' }, { id: 'medium', vi: 'Mưa vừa', en: 'Moderate rain' }, { id: 'dry', vi: 'Khô hạn', en: 'Arid' }], function () { return state.moisture; }, climate('moisture'));
    var preds = group('pred', { vi: 'Dự đoán cây cối', en: 'Predict the plants' }, [
      { id: 'cold', vi: 'Cây thấp hoặc cây lá kim', en: 'Low plants or conifers' }, { id: 'wet', vi: 'Rừng cây lá rộng', en: 'Broadleaf forest' }, { id: 'dry', vi: 'Đồng cỏ hoặc cây chịu hạn', en: 'Grassland or drought-hardy plants' }],
      function () { return state.pred; }, function (id) {
        if (state.revealed) nudge = 'climate'; else { state.pred = id; nudge = null; }
        render();
      });
    var checkBtn = h('button.wk-btn', { type: 'button', 'data-action': 'check', onclick: checkLand }, bi({ vi: 'Kiểm tra dự đoán', en: 'Check prediction' }));
    var landPanel = h('div', { 'data-role': 'land' }, [
      bi({ vi: 'Bước 1: chọn nhiệt độ và lượng mưa', en: 'Step 1: choose temperature and rain' }, 'div', 'wk-label'), zones.el, rains.el,
      bi({ vi: 'Bước 2: con đoán ở đó có cây cối thế nào?', en: 'Step 2: what plants do you predict there?' }, 'div', 'wk-label'), preds.el, h('div.wk-controls', null, [checkBtn])]);

    var depthLabel = h('div.wk-label', { 'data-role': 'depth' });
    var slider = h('input.wk-range', {
      type: 'range', min: '0', max: String(MAX_DEPTH), step: '100', value: String(state.depth), 'data-role': 'depth-slider', 'aria-label': 'Độ sâu (m) / Depth (m)',
      oninput: function () {
        var d = Number(slider.value);
        if (d === state.depth) return;
        state.depth = d; moved = true; nudge = null;
        if (state.seaResult === 'wrong') { state.seaResult = null; state.seaPred = null; }
        render();
      },
      onchange: function () { if (!keyHeld) settle(); },
      onkeydown: function (e) { if (e && /^(Arrow|Page|Home|End)/.test(e.key)) keyHeld = true; },
      onkeyup: function () { if (keyHeld) { keyHeld = false; settle(); } },
      onblur: function () { if (keyHeld) { keyHeld = false; settle(); } }
    });
    var seaPreds = group('sea', { vi: 'Dự đoán về động vật', en: 'Predict the animals' }, [{ id: 'yes', vi: 'Vẫn còn', en: 'Yes, still' }, { id: 'no', vi: 'Không còn', en: 'No, none' }],
      function () { return state.seaPred; }, function (id) {
        if (state.seaResult === 'right') return;
        if (state.seaResult === 'wrong') nudge = 'layer'; else { state.seaPred = id; moved = false; nudge = null; }
        render();
      });
    var seaPanel = h('div', { 'data-role': 'marine' }, [
      bi({ vi: 'Sâu hơn 200 m, nước tối dần. Con đoán còn động vật sống không?', en: 'Deeper than 200 m the water gets dark. Do you predict that animals still live there?' }, 'div', 'wk-label'), seaPreds.el, depthLabel, slider,
      bi({ vi: 'Hình vẽ ba tầng cao bằng nhau cho dễ nhìn, không đúng tỉ lệ thật.', en: 'The three layers are drawn equally tall so they are easy to see; this is not to scale.' }, 'div', 'muted small')]);

    var picture = h('div', { 'data-role': 'picture', role: 'img' });
    var message = h('div.wk-msg', { 'data-role': 'message', 'aria-live': 'polite' });
    [modes.el, landPanel, seaPanel, picture, message].forEach(function (el) { host.appendChild(el); });

    function checkLand() {
      var b = biomeOf(state.zone, state.moisture);
      if (state.revealed) nudge = 'climate';
      else if (!state.pred) nudge = 'pred';
      else if (state.blocked === b.id) nudge = 'blocked';
      else {
        nudge = null; state.revealed = true;
        if (state.pred === b.cat) {
          state.blocked = null;
          if (b.id === 'tropical-rainforest') state.foundVietnam = true;
          if (b.id === 'tundra' || b.id === 'desert') state.foundDryOrPolar = true;
          markDone();
        } else state.blocked = b.id;
      }
      render();
    }

    /** The slider was let go: only now is the depth judged. */
    function settle() {
      var z = marineZone(state.depth).id;
      if (!moved || state.seaResult) return;
      moved = false;
      if (!state.seaPred) nudge = 'pred';
      else if (z === 'surface') nudge = 'shallow';
      else if (z === state.seaBlocked) nudge = 'blocked';
      else if (state.seaPred === 'yes') { state.seaResult = 'right'; state.checkedDeepOcean = true; markDone(); }
      else { state.seaResult = 'wrong'; state.seaBlocked = z; }
      render();
    }

    function landWords() {
      var b = biomeOf(state.zone, state.moisture), note = { vi: '', en: '' };
      if (!state.revealed) {
        if (nudge === 'blocked') return { vi: 'Con vừa xem kết quả của khí hậu này rồi. Hãy kiểm tra một khí hậu khác trước, rồi quay lại sau.', en: 'You have just seen the result for this climate. Check a different climate first, then come back.' };
        return state.pred ? { vi: 'Con đã đoán. Bấm Kiểm tra dự đoán để xem.', en: 'You have made a prediction. Press Check prediction to see.' }
          : { vi: 'Con chọn khí hậu, rồi chọn một dự đoán ở bước 2.', en: 'Choose a climate, then choose a prediction in step 2.' };
      }
      if (b.id === 'taiga' && state.moisture !== 'wet') note = { vi: ' Trời lạnh nên nước bay hơi chậm, mưa không nhiều vẫn có rừng.', en: ' In the cold, water evaporates slowly, so forests grow even without much rain.' };
      var lead = nudge === 'climate' ? { vi: 'Con đổi khí hậu trước đã nhé. ', en: 'Change the climate first. ' } : { vi: '', en: '' };
      return state.pred === b.cat
        ? { vi: lead.vi + 'Đúng như con đoán. Đây là ' + b.vi.toLowerCase() + '. ' + b.descVi + note.vi, en: lead.en + 'As you predicted. This is: ' + b.en.toLowerCase() + '. ' + b.descEn + note.en }
        : { vi: lead.vi + 'Khác dự đoán của con. Đây là ' + b.vi.toLowerCase() + '. ' + b.descVi + note.vi + ' Con đổi sang khí hậu khác rồi đoán tiếp.', en: lead.en + 'Not as you predicted. This is: ' + b.en.toLowerCase() + '. ' + b.descEn + note.en + ' Change to another climate and predict again.' };
    }
    function seaWords() {
      var z = marineZone(state.depth);
      if (state.seaResult === 'right') return { vi: z.vi + '. ' + z.lifeVi, en: z.en + '. ' + z.lifeEn };
      if (state.seaResult === 'wrong') return { vi: (nudge === 'layer' ? 'Con kéo sang tầng khác trước đã nhé. ' : '') + 'Khác dự đoán: ở đây vẫn có động vật. ' + z.lifeVi + ' Con đoán lại rồi kéo tới một tầng sâu khác.', en: (nudge === 'layer' ? 'Drag to another layer first. ' : '') + 'Not as predicted: there are still animals here. ' + z.lifeEn + ' Predict again, then drag to another deep layer.' };
      if (nudge === 'pred' || !state.seaPred) return { vi: 'Con trả lời câu đoán ở trên trước, rồi kéo thanh độ sâu.', en: 'Answer the prediction above first, then drag the depth slider.' };
      if (nudge === 'shallow') return { vi: 'Chỗ này vẫn là tầng mặt. Con kéo sâu hơn 200 m rồi thả tay.', en: 'This is still the surface layer. Drag deeper than 200 m and let go.' };
      if (nudge === 'blocked') return { vi: 'Con vừa xem tầng này rồi. Hãy kéo tới tầng sâu còn lại.', en: 'You have just seen this layer. Drag to the other deep layer.' };
      return { vi: 'Con kéo tới độ sâu muốn xem rồi thả tay.', en: 'Drag to the depth you want to see, then let go.' };
    }

    function render() {
      var land = state.mode === 'land', b = biomeOf(state.zone, state.moisture);
      [modes, zones, rains, preds, seaPreds].forEach(function (g) { g.sync(); });
      landPanel.style.display = land ? '' : 'none'; seaPanel.style.display = land ? 'none' : '';
      say(depthLabel, { vi: 'Độ sâu: ' + vi(state.depth) + ' m', en: 'Depth: ' + en(state.depth) + ' m' });
      picture.innerHTML = land ? drawLand(b, state.zone, state.revealed) : drawSea(state.depth, !!state.seaResult);
      picture.setAttribute('aria-label', land ? (state.revealed ? 'Cảnh ' + b.vi.toLowerCase() + ' / Scene: ' + b.en.toLowerCase() : 'Chưa biết ở đây có cây gì / Plants here are not known yet')
        : 'Ba tầng nước biển, vạch ở ' + vi(state.depth) + ' m / Three sea layers, mark at ' + en(state.depth) + ' m');
      say(message, land ? landWords() : seaWords());
    }
    render();
  }

  biomeTrek.model = { BIOMES: BIOMES, LAYERS: LAYERS, MAX_DEPTH: MAX_DEPTH, biomeOf: biomeOf, marineZone: marineZone, yOf: yOf, tasksDone: tasksDone };
  KL.registerWidget('b8-biosphere/biome-trek', biomeTrek);
})(typeof window === 'undefined' ? globalThis : window);
