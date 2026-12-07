/* b8-populations-communities widgets: "b8-populations-communities/ecology-lab"
 * (Science 8, Chapter VIII, Lessons 42-43, SGK KHTN 8 KNTT pp. 174-179).
 * Three interactive views with Predict -> Manipulate -> Explain flow, all driven by buttons:
 *   classify - predict whether "all fish in a pond" is a population or community, then classify 4 real scenarios
 *              to master single-species breeding population vs multi-species community.
 *   density  - population traits: calculate density (individuals / area) for SGK Table 42.1 examples
 *              and inspect the 3 age-pyramid shapes (growing, stable, declining).
 *   diversity - compare community diversity across 4 biomes (tropical forest > temperate forest > grassland > desert)
 *              and distinguish dominant species (rice) vs characteristic/endemic species (Cat Ba langur).
 * Pure model & drawing helpers exported at KL.widgets['b8-populations-communities/ecology-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', GREEN_SOFT = '#dcfce7',
    TEAL = '#0f766e', TEAL_SOFT = '#ccfbf1', AMBER = '#b45309', AMBER_SOFT = '#fef3c7',
    BLUE = '#0369a1', BLUE_SOFT = '#e0f2fe', PINK = '#db2777', GOLD = '#eab308', NAVY = '#1e3a8a';

  var SCENARIOS = [
    { id: 'lotus', kind: 'population', vi: 'Các cây sen cùng loài mọc trong một đầm sen', en: 'Lotus plants of one species in one pond', note: { vi: 'Cùng một loài, cùng không gian, sinh sản tạo thế hệ mới → quần thể.', en: 'One species in one place breeding together → population.' } },
    { id: 'pond_fish', kind: 'community', vi: 'Cá rô, cá chép, bèo và ếch sống chung trong một ao', en: 'Perch, carp, duckweed and frogs in one pond', note: { vi: 'Nhiều loài khác nhau sống chung và gắn bó → quần xã.', en: 'Many different species living together → community.' } },
    { id: 'cabbage', kind: 'population', vi: '3 000 cây bắp cải trồng trên một mảnh ruộng 750 m²', en: '3 000 cabbage plants on one 750 m² field', note: { vi: 'Một loài cây trồng trên cùng khu vực → quần thể.', en: 'One crop species on one field → population.' } },
    { id: 'forest', kind: 'community', vi: 'Cây lim, chim, khỉ, nấm và côn trùng trong rừng Cúc Phương', en: 'Ironwood trees, birds, monkeys, fungi and insects in Cuc Phuong forest', note: { vi: 'Tập hợp nhiều quần thể khác loài trong rừng → quần xã.', en: 'Many populations of different species in the forest → community.' } }
  ];

  var PYRAMIDS = [
    { id: 'growing', name: { vi: 'Tháp phát triển', en: 'Growing pyramid' }, pre: 150, repro: 100, post: 50, note: { vi: 'Nhóm trước sinh sản nhiều hơn nhóm sinh sản → số lượng cá thể đang tăng.', en: 'Pre-reproductive group is larger than reproductive → population is growing.' } },
    { id: 'stable', name: { vi: 'Tháp ổn định', en: 'Stable pyramid' }, pre: 112, repro: 108, post: 54, note: { vi: 'Nhóm trước sinh sản gần bằng nhóm sinh sản → số lượng cá thể ổn định.', en: 'Pre-reproductive nearly equals reproductive → population stays stable.' } },
    { id: 'declining', name: { vi: 'Tháp suy thoái', en: 'Declining pyramid' }, pre: 68, repro: 120, post: 72, note: { vi: 'Nhóm trước sinh sản ít hơn nhóm sinh sản → số lượng cá thể đang giảm.', en: 'Pre-reproductive is smaller than reproductive → population is shrinking.' } }
  ];

  var BIOMES = [
    { id: 'tropical', rank: 1, score: 95, name: { vi: 'Rừng nhiệt đới', en: 'Tropical forest' }, color: '#15803d', note: { vi: 'Ấm ẩm quanh năm, giàu thức ăn nên có độ đa dạng loài cao nhất.', en: 'Warm and wet all year with rich food, so species diversity is highest.' } },
    { id: 'temperate', rank: 2, score: 65, name: { vi: 'Rừng ôn đới', en: 'Temperate forest' }, color: '#0f766e', note: { vi: 'Khí hậu ôn hoà có mùa đông lạnh, độ đa dạng khá cao nhưng thấp hơn rừng nhiệt đới.', en: 'Mild climate with cold winters; fairly diverse, less than tropical forest.' } },
    { id: 'grassland', rank: 3, score: 40, name: { vi: 'Đồng cỏ', en: 'Grassland' }, color: '#ca8a04', note: { vi: 'Ít tầng cây gỗ hơn rừng, chủ yếu cỏ và động vật ăn cỏ.', en: 'Fewer tree layers than forests, dominated by grasses and grazers.' } },
    { id: 'desert', rank: 4, score: 15, name: { vi: 'Sa mạc', en: 'Desert' }, color: '#c2410c', note: { vi: 'Khô hạn, biên độ nhiệt lớn nên ít loài sống được, độ đa dạng thấp nhất.', en: 'Very dry with extreme temperatures, so fewest species survive.' } }
  ];

  var model = {
    SCENARIOS: SCENARIOS,
    PYRAMIDS: PYRAMIDS,
    BIOMES: BIOMES,
    density: function (count, area) { return area > 0 ? count / area : null; },
    classifyScenario: function (id) {
      var s = SCENARIOS.filter(function (x) { return x.id === id; })[0];
      return s ? s.kind : null;
    },
    diversityOrder: function () { return BIOMES.map(function (b) { return b.id; }); }
  };

  function T(x, y, vi, en, size, fill, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 18, weight: 700, fill: fill || INK, anchor: anchor });
  }

  /* Compare population (1 species) vs community (many species) (400 x 230) */
  function levelsSvg(focus) {
    var hlPop = focus === 'population' ? ' stroke="#0284c7" stroke-width="4"' : ' stroke="' + GREEN + '" stroke-width="2.5"';
    var hlCom = focus === 'community' ? ' stroke="#0284c7" stroke-width="4"' : ' stroke="' + TEAL + '" stroke-width="2.5"';
    var s = '';
    /* Left box: Population (one species) */
    s += '<rect x="16" y="24" width="174" height="162" rx="14" fill="' + GREEN_SOFT + '"' + hlPop + '/>';
    s += T(103, 52, 'Quần thể (1 loài)', 'Population (1 species)', 18, GREEN);
    [[54, 96], [103, 96], [152, 96], [78, 142], [128, 142]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
    });
    /* Right box: Community (many species) */
    s += '<rect x="210" y="24" width="174" height="162" rx="14" fill="' + TEAL_SOFT + '"' + hlCom + '/>';
    s += T(297, 52, 'Quần xã (nhiều loài)', 'Community (many species)', 18, TEAL);
    s += '<circle cx="250" cy="96" r="14" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
    s += '<rect x="284" y="82" width="26" height="26" rx="4" fill="#ea580c" stroke="#fff" stroke-width="2"/>';
    s += '<polygon points="346,82 360,110 332,110" fill="#2563eb" stroke="#fff" stroke-width="2"/>';
    s += '<polygon points="272,128 286,144 272,160 258,144" fill="#9333ea" stroke="#fff" stroke-width="2"/>';
    s += '<circle cx="326" cy="144" r="13" fill="#ca8a04" stroke="#fff" stroke-width="2"/>';
    s += T(200, 212, 'Cùng 1 loài: quần thể | Nhiều loài: quần xã', 'One species: population | Many: community', 18, INK);
    return s;
  }

  /* Age pyramid SVG (400 x 230). id: 'growing'|'stable'|'declining' */
  function pyramidSvg(id) {
    var py = PYRAMIDS.filter(function (x) { return x.id === id; })[0] || PYRAMIDS[0];
    var s = '';
    var cx = 140;
    s += '<rect x="' + (cx - py.post / 2) + '" y="46" width="' + py.post + '" height="40" rx="6" fill="' + NAVY + '"/>';
    s += '<rect x="' + (cx - py.repro / 2) + '" y="90" width="' + py.repro + '" height="44" rx="6" fill="' + GOLD + '"/>';
    s += '<rect x="' + (cx - py.pre / 2) + '" y="138" width="' + py.pre + '" height="44" rx="6" fill="' + PINK + '"/>';
    s += T(cx, 28, py.name.vi, py.name.en, 18, INK);
    /* legend on right */
    s += '<rect x="234" y="56" width="18" height="18" rx="4" fill="' + NAVY + '"/>' + T(260, 72, 'Sau sinh sản', 'Post-repro', 18, NAVY, 'start');
    s += '<rect x="234" y="102" width="18" height="18" rx="4" fill="' + GOLD + '"/>' + T(260, 118, 'Sinh sản', 'Reproductive', 18, AMBER, 'start');
    s += '<rect x="234" y="148" width="18" height="18" rx="4" fill="' + PINK + '"/>' + T(260, 164, 'Trước sinh sản', 'Pre-repro', 18, PINK, 'start');
    s += T(200, 212, id === 'growing' ? 'Đáy rộng → quần thể tăng' : (id === 'stable' ? 'Đáy vừa → quần thể ổn định' : 'Đáy hẹp → quần thể giảm'),
      id === 'growing' ? 'Wide base → growing' : (id === 'stable' ? 'Balanced base → stable' : 'Narrow base → declining'), 18, INK);
    return s;
  }

  /* Community diversity bar chart (400 x 235). activeId */
  function diversitySvg(activeId) {
    var s = T(200, 26, 'Độ đa dạng loài của 4 quần xã', 'Species diversity of 4 communities', 18, INK);
    BIOMES.forEach(function (b, i) {
      var y = 46 + i * 44;
      var w = Math.round(b.score * 2.1);
      var act = b.id === activeId;
      s += T(154, y + 22, b.name.vi, b.name.en, 18, act ? b.color : INK, 'end');
      s += '<rect x="164" y="' + y + '" width="' + w + '" height="30" rx="8" fill="' + b.color + '"' + (act ? ' stroke="#1e293b" stroke-width="3"' : '') + '/>';
    });
    return s;
  }

  model.draw = { levelsSvg: levelsSvg, pyramidSvg: pyramidSvg, diversitySvg: diversitySvg };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function ecologyLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'classify', predicted: null, idx: 0, solved: {}, pyramid: 'growing', seenPyr: { growing: true }, biome: 'tropical', seenBio: { tropical: true } };
    KL.ui.addStyle('b8-pop-comm', '.pc8-lab .wk-seg button{min-height:46px}.pc8-pane[hidden]{display:none}.pc8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.pc8-row .wk-btn{min-height:48px;font-size:1rem}.pc8-row .wk-btn[aria-pressed="true"]{outline:3px solid #0f766e;outline-offset:1px}' +
      '.pc8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.pc8-pred{background:#f0fdf4;border:2px solid #86efac;border-radius:12px;padding:.75rem;margin-bottom:.75rem}');
    var wrap = h('div.pc8-lab');
    host.appendChild(wrap);

    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }
    function seg(label, role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': o.value,
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn phần', en: 'Choose a part' }, 'view', [
      { value: 'classify', label: { vi: '1. Quần thể hay quần xã?', en: '1. Population or community?' } },
      { value: 'density', label: { vi: '2. Tháp tuổi quần thể', en: '2. Age pyramids' } },
      { value: 'diversity', label: { vi: '3. Độ đa dạng quần xã', en: '3. Community diversity' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- Pane 1: Predict + Classify ---------- */
    var cPane = h('div.pc8-pane');
    var predBox = h('div.pc8-pred', { 'data-role': 'predict-box' });
    var predMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'predict-msg' });
    var bPredPop = btn('pred-pop', { vi: 'Là một quần thể', en: 'It is a population' }, function () { choosePred('pop'); });
    var bPredCom = btn('pred-comm', { vi: 'Là một quần xã', en: 'It is a community' }, function () { choosePred('comm'); });
    predBox.appendChild(bi({ vi: 'Dự đoán trước: "Tất cả các loài cá rô, cá chép, bèo và ếch trong một cái ao" là quần thể hay quần xã?', en: 'Predict first: are "perch, carp, duckweed and frogs in one pond" a population or a community?' }, 'p', 'wk-label'));
    predBox.appendChild(h('div.pc8-row', null, [bPredPop, bPredCom]));
    predBox.appendChild(predMsg);

    var cSvg = S.create(400, 230, { alt: { vi: 'So sánh quần thể một loài và quần xã nhiều loài', en: 'Comparing one-species population and multi-species community' } });
    var cardBox = h('div.wk-msg', { 'data-role': 'card-text' });
    var bPickPop = btn('pick-population', { vi: 'Quần thể (1 loài)', en: 'Population (1 species)' }, function () { checkCard('population'); });
    var bPickCom = btn('pick-community', { vi: 'Quần xã (nhiều loài)', en: 'Community (many species)' }, function () { checkCard('community'); });
    var bNextCard = btn('next-card', { vi: 'Tình huống tiếp', en: 'Next scenario' }, function () { st.idx = (st.idx + 1) % SCENARIOS.length; drawClassify(); });
    var cMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'classify-msg' });
    cPane.appendChild(predBox); cPane.appendChild(cSvg); cPane.appendChild(cardBox);
    cPane.appendChild(h('div.pc8-row', null, [bPickPop, bPickCom, bNextCard])); cPane.appendChild(cMsg);

    function choosePred(val) {
      st.predicted = val;
      bPredPop.setAttribute('aria-pressed', val === 'pop' ? 'true' : 'false');
      bPredCom.setAttribute('aria-pressed', val === 'comm' ? 'true' : 'false');
      KL.ui.clear(predMsg).appendChild(bi(val === 'comm'
        ? { vi: 'Ghi nhận dự đoán của con. Bây giờ con phân loại 4 tình huống bên dưới để kiểm chứng.', en: 'Prediction noted. Now classify the 4 scenarios below to check.' }
        : { vi: 'Ghi nhận dự đoán của con. Hãy thử phân loại 4 tình huống bên dưới xem tiêu chí cùng loài hoạt động ra sao.', en: 'Prediction noted. Try classifying the 4 scenarios below to check the same-species rule.' }));
      ctx.done('predict');
    }

    function drawClassify(focus) {
      var cur = SCENARIOS[st.idx];
      S.clear(cSvg); cSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 230, rx: 16, fill: '#f8fafc' }));
      cSvg.appendChild(g(levelsSvg(focus || null)));
      KL.ui.clear(cardBox).appendChild(bi({ vi: 'Tình huống ' + (st.idx + 1) + '/4: ' + cur.vi, en: 'Scenario ' + (st.idx + 1) + '/4: ' + cur.en }));
    }

    function checkCard(choice) {
      var cur = SCENARIOS[st.idx];
      var ok = choice === cur.kind;
      if (ok) st.solved[cur.id] = true;
      drawClassify(cur.kind);
      KL.ui.clear(cMsg).appendChild(bi(ok
        ? { vi: 'Đúng rồi! ' + cur.note.vi + ' (' + Object.keys(st.solved).length + '/4)', en: 'Right! ' + cur.note.en + ' (' + Object.keys(st.solved).length + '/4)' }
        : { vi: 'Chưa đúng. Con đếm xem có một loài hay nhiều loài khác nhau nhé.', en: 'Not quite. Count whether there is one species or multiple species.' }));
      if (Object.keys(st.solved).length >= 3) ctx.done('classify');
    }

    /* ---------- Pane 2: Age Pyramids ---------- */
    var pPane = h('div.pc8-pane');
    var pSvg = S.create(400, 230, { alt: { vi: 'Ba kiểu tháp tuổi của quần thể: phát triển, ổn định và suy thoái', en: 'Three age pyramid types: growing, stable and declining' } });
    var pBtns = PYRAMIDS.map(function (py) {
      return btn('pyr-' + py.id, py.name, function () { st.pyramid = py.id; st.seenPyr[py.id] = true; drawPyramid(); });
    });
    var pMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'pyr-msg' });
    pPane.appendChild(pSvg); pPane.appendChild(h('div.pc8-row', null, pBtns)); pPane.appendChild(pMsg);

    function drawPyramid() {
      var cur = PYRAMIDS.filter(function (x) { return x.id === st.pyramid; })[0];
      S.clear(pSvg); pSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 230, rx: 16, fill: '#f8fafc' }));
      pSvg.appendChild(g(pyramidSvg(cur.id)));
      pBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', PYRAMIDS[i].id === cur.id ? 'true' : 'false'); });
      KL.ui.clear(pMsg).appendChild(bi({ vi: cur.name.vi + ': ' + cur.note.vi, en: cur.name.en + ': ' + cur.note.en }));
      if (Object.keys(st.seenPyr).length >= 3) ctx.done('pyramids');
    }

    /* ---------- Pane 3: Community Diversity ---------- */
    var dPane = h('div.pc8-pane');
    var dSvg = S.create(400, 235, { alt: { vi: 'So sánh độ đa dạng loài giữa rừng nhiệt đới, rừng ôn đới, đồng cỏ và sa mạc', en: 'Comparing species diversity across tropical forest, temperate forest, grassland and desert' } });
    var dBtns = BIOMES.map(function (b) {
      return btn('biome-' + b.id, b.name, function () { st.biome = b.id; st.seenBio[b.id] = true; drawDiversity(); });
    });
    var dMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'div-msg' });
    dPane.appendChild(dSvg); dPane.appendChild(h('div.pc8-row', null, dBtns)); dPane.appendChild(dMsg);

    function drawDiversity() {
      var cur = BIOMES.filter(function (x) { return x.id === st.biome; })[0];
      S.clear(dSvg); dSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 235, rx: 16, fill: '#f8fafc' }));
      dSvg.appendChild(g(diversitySvg(cur.id)));
      dBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', BIOMES[i].id === cur.id ? 'true' : 'false'); });
      KL.ui.clear(dMsg).appendChild(bi({ vi: cur.name.vi + ': ' + cur.note.vi, en: cur.name.en + ': ' + cur.note.en }));
      if (Object.keys(st.seenBio).length >= 3) ctx.done('diversity');
    }

    wrap.appendChild(cPane); wrap.appendChild(pPane); wrap.appendChild(dPane);
    function show() {
      cPane.hidden = st.view !== 'classify';
      pPane.hidden = st.view !== 'density';
      dPane.hidden = st.view !== 'diversity';
      if (st.view === 'classify') drawClassify();
      else if (st.view === 'density') drawPyramid();
      else drawDiversity();
    }
    show();
    return { destroy: function () {} };
  }

  ecologyLab.model = model;
  KL.registerWidget('b8-populations-communities/ecology-lab', ecologyLab);
})(typeof window !== 'undefined' ? window : globalThis);
