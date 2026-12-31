/* s4-food-chains/build — Xếp chuỗi thức ăn theo nơi sống (Khoa học 4).
 * Pure model: EATS, HABITATS, isChain(list), effect(chain, removed).
 * Two views: (1) Build food chains across 4 habitats, (2) Predict first (removing snakes in rice field).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Real feeding relationships (eater -> list of foods) */
  var EATS = {
    lua: [],
    chuot: ['lua'],
    ran: ['chuot'],
    rau: [],
    sau: ['rau'],
    chimse: ['sau'],
    beo: [],
    tom: ['beo'],
    canho: ['tom'],
    co: ['canho'],
    co_cay: [],
    chauchau: ['co_cay'],
    ech: ['chauchau'],
    cu: ['ech']
  };

  var NAMES = {
    lua: { vi: 'Lúa', en: 'Rice' },
    chuot: { vi: 'Chuột', en: 'Mouse' },
    ran: { vi: 'Rắn', en: 'Snake' },
    rau: { vi: 'Rau cải', en: 'Greens' },
    sau: { vi: 'Sâu', en: 'Caterpillar' },
    chimse: { vi: 'Chim sẻ', en: 'Sparrow' },
    beo: { vi: 'Bèo tấm', en: 'Duckweed' },
    tom: { vi: 'Tôm nhỏ', en: 'Shrimp' },
    canho: { vi: 'Cá nhỏ', en: 'Small fish' },
    co: { vi: 'Cò trắng', en: 'Egret' },
    co_cay: { vi: 'Cỏ', en: 'Grass' },
    chauchau: { vi: 'Châu chấu', en: 'Grasshopper' },
    ech: { vi: 'Ếch', en: 'Frog' },
    cu: { vi: 'Cú mèo', en: 'Owl' }
  };

  /* 4 Vietnamese habitats, each with shuffled card order (never pre-sorted) */
  var HABITATS = [
    {
      id: 'rice',
      name: { vi: 'Ruộng lúa', en: 'Rice field' },
      cards: ['chuot', 'ran', 'lua'],
      answer: ['lua', 'chuot', 'ran']
    },
    {
      id: 'garden',
      name: { vi: 'Vườn rau', en: 'Vegetable garden' },
      cards: ['chimse', 'rau', 'sau'],
      answer: ['rau', 'sau', 'chimse']
    },
    {
      id: 'pond',
      name: { vi: 'Ao làng', en: 'Village pond' },
      cards: ['canho', 'beo', 'co', 'tom'],
      answer: ['beo', 'tom', 'canho', 'co']
    },
    {
      id: 'meadow',
      name: { vi: 'Bãi cỏ', en: 'Meadow' },
      cards: ['ech', 'co_cay', 'cu', 'chauchau'],
      answer: ['co_cay', 'chauchau', 'ech', 'cu']
    }
  ];

  function isChain(list) {
    if (!Array.isArray(list) || list.length < 2) return false;
    var firstFoods = EATS[list[0]];
    if (!Array.isArray(firstFoods) || firstFoods.length !== 0) return false;
    for (var i = 1; i < list.length; i++) {
      var foods = EATS[list[i]];
      if (!Array.isArray(foods) || foods.indexOf(list[i - 1]) === -1) return false;
    }
    return true;
  }

  function firstBadStep(list) {
    if (!list.length) return -1;
    if ((EATS[list[0]] || []).length !== 0) return 0;
    for (var i = 1; i < list.length; i++) {
      var foods = EATS[list[i]] || [];
      if (foods.indexOf(list[i - 1]) === -1) return i;
    }
    return -1;
  }

  function effect(chain, removed) {
    var idx = chain.indexOf(removed);
    if (idx === -1) return { removed: removed, prey: null, preyChange: 'same', predator: null, predatorChange: 'same' };
    var prey = idx > 0 ? chain[idx - 1] : null;
    var predator = idx < chain.length - 1 ? chain[idx + 1] : null;
    return {
      removed: removed,
      prey: prey,
      preyChange: prey ? 'up' : 'same',
      predator: predator,
      predatorChange: predator ? 'down' : 'same'
    };
  }

  function say(bi) {
    if (KL.speak && KL.speak.say) KL.speak.say(bi);
  }

  /* Hình sinh vật vẽ quanh gốc (0, 0), cao rộng khoảng 60. Bài học (lesson.js) và trò chơi (widgets.js) dùng chung một bộ hình. */
  var ICONS = (function () {
    function p(d, stroke, w, fill) { return ['path', { d: d, fill: fill || 'none', stroke: stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }]; }
    function c(x, y, r, fill, stroke, w) { return ['circle', { cx: x, cy: y, r: r, fill: fill, stroke: stroke || 'none', 'stroke-width': w || 0 }]; }
    function e(x, y, rx, ry, fill, stroke, w) { return ['ellipse', { cx: x, cy: y, rx: rx, ry: ry, fill: fill, stroke: stroke || 'none', 'stroke-width': w || 0 }]; }
    var G = '#15803d', D = '#1e293b', B = '#78350f';
    return {
      lua: [p('M-4,26 Q-6,-4 6,-20 Q16,-28 22,-12', G, 4), p('M-4,12 Q-20,4 -24,-12', G, 4), e(7, -19, 4, 7, '#facc15', B, 1.5), e(15, -21, 4, 7, '#facc15', B, 1.5), e(21, -14, 4, 7, '#facc15', B, 1.5), e(23, -4, 4, 7, '#facc15', B, 1.5)],
      co_cay: [p('M-4,26 Q-6,0 -20,-16 M0,26 Q-2,-4 0,-24 M4,26 Q6,2 20,-16 M-8,26 Q-14,14 -26,6 M8,26 Q14,14 26,6', G, 4.5)],
      rau: [['rect', { x: -5, y: 4, width: 10, height: 22, rx: 4, fill: '#f0fdf4', stroke: G, 'stroke-width': 2 }], e(-12, -2, 12, 16, '#4ade80', G, 2.5), e(12, -2, 12, 16, '#4ade80', G, 2.5), e(0, -8, 11, 17, '#86efac', G, 2.5), p('M0,6 L0,-18', G, 2)],
      rong: [p('M-14,26 Q-22,12 -14,2 Q-6,-10 -14,-24 M2,26 Q10,12 2,2 Q-6,-10 2,-26 M18,26 Q24,14 18,4 Q12,-6 18,-18', '#16a34a', 6)],
      beo: [e(-13, -2, 10, 6, '#4ade80', G, 2.5), e(7, -8, 10, 6, '#86efac', G, 2.5), e(15, 6, 9, 6, '#4ade80', G, 2.5), e(-4, 8, 8, 5, '#86efac', G, 2.5), p('M-28,22 q7,-7 14,0 t14,0 t14,0 t14,0', '#0284c7', 3)],
      tao: [c(-13, -3, 5, '#4ade80', G, 2), c(1, 7, 6, '#4ade80', G, 2), c(12, -9, 5, '#86efac', G, 2), c(-4, -15, 4, '#86efac', G, 2), c(16, 9, 4, '#4ade80', G, 2), c(-15, 13, 4, '#86efac', G, 2)],
      la: [p('M-24,16 Q-18,-24 24,-20 Q20,18 -24,16 Z', G, 3, '#4ade80'), p('M-28,22 L14,-12', G, 2.5)],
      chuot: [p('M-18,10 Q-32,10 -30,-6', '#475569', 3), e(-1, 6, 19, 13, '#94a3b8', '#475569', 2.5), e(18, 3, 11, 8, '#94a3b8', '#475569', 2.5), c(11, -8, 7, '#cbd5e1', '#475569', 2.5), c(21, 0, 2.2, D), c(29, 4, 2.4, '#f472b6')],
      ran: [p('M-26,16 Q-18,-14 -5,4 Q8,22 14,-4', '#65a30d', 9), e(17, -11, 9, 7, '#65a30d'), c(19, -13, 2, '#ffffff'), p('M26,-10 L32,-14 M26,-10 L32,-6', '#dc2626', 2)],
      sau: [p('M-18,10 L-18,17 M-6,10 L-6,17 M6,10 L6,17', '#365314', 2.5), c(-20, 4, 8, '#84cc16', '#365314', 2.5), c(-8, 2, 9, '#a3e635', '#365314', 2.5), c(5, 2, 9, '#84cc16', '#365314', 2.5), c(18, -2, 9, '#a3e635', '#365314', 2.5), p('M15,-10 L12,-19 M21,-10 L24,-19', '#365314', 2.5), c(21, -3, 2.2, D)],
      chauchau: [p('M-2,8 L4,20 M9,8 L15,20', '#3f6212', 3), e(-2, 3, 21, 7, '#a3e635', '#3f6212', 2.5), p('M-4,3 L-14,-17 L-24,19', '#3f6212', 4), c(20, -1, 7, '#a3e635', '#3f6212', 2.5), c(22, -3, 2.2, D), p('M22,-8 Q24,-20 32,-20', '#3f6212', 2.5)],
      chimse: [p('M-14,4 L-30,-4 L-26,10 Z', '#7c4a1e', 2.5, '#a16207'), e(-1, 5, 17, 13, '#d6a56a', '#7c4a1e', 2.5), p('M-9,3 Q0,15 9,3', '#7c4a1e', 2.5), c(14, -8, 9, '#d6a56a', '#7c4a1e', 2.5), c(17, -10, 2.2, D), p('M23,-9 L31,-6 L23,-3 Z', '#c2410c', 1, '#ea580c'), p('M-3,18 L-3,26 M5,18 L5,26', '#7c4a1e', 2.5)],
      co: [p('M-6,12 L-6,28 M3,12 L3,28', D, 2.5), p('M7,2 Q19,-8 11,-20', '#64748b', 9), p('M7,2 Q19,-8 11,-20', '#ffffff', 5), e(-4, 4, 17, 10, '#ffffff', '#64748b', 2.5), c(13, -22, 6, '#ffffff', '#64748b', 2.5), c(14, -23, 1.8, D), p('M19,-22 L31,-18', '#ea580c', 3.5)],
      cu: [p('M-14,-10 L-15,-26 L-5,-18 Z M14,-10 L15,-26 L5,-18 Z', '#5b3a1e', 2, '#b08968'), e(0, 4, 18, 22, '#b08968', '#5b3a1e', 2.5), e(0, 12, 10, 12, '#ede0d4'), c(-7, -7, 7.5, '#ffffff', '#5b3a1e', 2), c(7, -7, 7.5, '#ffffff', '#5b3a1e', 2), c(-7, -7, 3.4, D), c(7, -7, 3.4, D), p('M-3,0 L3,0 L0,7 Z', '#c2410c', 1, '#ea580c')],
      ech: [p('M-16,12 Q-32,18 -18,22 M16,12 Q32,18 18,22', '#15803d', 5), e(0, 8, 20, 13, '#4ade80', '#15803d', 2.5), c(-9, -7, 7, '#ffffff', '#15803d', 2.5), c(9, -7, 7, '#ffffff', '#15803d', 2.5), c(-9, -7, 3, D), c(9, -7, 3, D), p('M-9,9 Q0,16 9,9', '#15803d', 2.5)],
      tom: [p('M-16,14 Q-24,-14 2,-14 Q20,-13 20,0', '#c2410c', 14), p('M-16,14 Q-24,-14 2,-14 Q20,-13 20,0', '#fdba74', 10), p('M-16,-6 L-24,-9 M-7,-12 L-10,-20 M5,-13 L5,-21', '#c2410c', 2), p('M-16,18 L-27,24 M-16,18 L-10,27', '#c2410c', 4), p('M20,2 Q32,2 30,-20 M20,4 Q30,12 26,20', '#c2410c', 2), c(18, -6, 2.2, D)],
      canho: [p('M-14,2 L-28,-8 L-28,12 Z', '#0369a1', 2.5, '#38bdf8'), e(3, 2, 19, 11, '#38bdf8', '#0369a1', 2.5), c(13, -1, 2.4, D), p('M4,-3 Q8,2 4,7', '#0369a1', 2)],
      cabay: [p('M-10,2 L-28,-14 L-24,2 L-28,18 Z', '#c2410c', 2.5, '#fb923c'), e(4, 2, 16, 8, '#fdba74', '#c2410c', 2.5), c(13, 0, 2.2, D)],
      catre: [p('M-14,2 L-28,-6 L-28,10 Z', '#334155', 2.5, '#64748b'), e(2, 2, 21, 9, '#64748b', '#334155', 2.5), c(15, -1, 2, '#ffffff'), p('M22,1 Q30,-6 30,-14 M22,4 Q30,8 29,18', '#334155', 2)],
      oc: [p('M-22,18 L24,18', '#78350f', 7), c(-4, 3, 16, '#f59e0b', B, 2.5), p('M-4,3 q5,-6 8,1 q0,9 -9,8 q-11,-3 -7,-14', B, 2.5), p('M17,16 L21,2 M23,16 L29,4', '#78350f', 2.5)],
      bogay: [p('M-10,-22 Q14,-12 -3,2 Q-14,12 2,18', '#57534e', 5), c(5, 20, 6, '#78716c', '#292524', 2), c(7, 21, 1.6, '#ffffff'), p('M-14,-24 L-6,-24', '#292524', 3)]
    };
  })();

  function drawIcon(S, id, cx, cy) {
    return S.el('g', { class: 'obj-org', 'data-org': id, transform: 'translate(' + cx + ',' + cy + ')' }, ICONS[id].map(function (o) { return S.el(o[0], o[1]); }));
  }

  function widget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s4fc-build',
      '.s4fc-wrap{display:flex;flex-direction:column;gap:12px;max-width:460px;margin:0 auto}' +
      '.s4fc-tabs,.s4fc-btns{display:flex;gap:8px;flex-wrap:wrap}' +
      '.s4fc-row{display:flex;flex-direction:column;gap:6px}' +
      '.s4fc-lbl{font-weight:700;color:#1e293b;font-size:15px}' +
      '.s4fc-btn{min-width:56px;min-height:56px;padding:8px 14px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;color:#1e293b;font-weight:700;font-size:15px;cursor:pointer}' +
      '.s4fc-btn.on{background:#15803d;border-color:#15803d;color:#fff}' +
      '.s4fc-btn.on .bi > .en{color:#fff !important}' +
      '.s4fc-btn.used{background:#e2e8f0;color:#64748b}' +
      '.s4fc-msg{padding:12px 14px;border-radius:12px;background:#f1f5f9;color:#1e293b;font-size:15px;line-height:1.45}' +
      '.s4fc-card{background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:12px}'
    );

    var state = {
      mode: 'build',
      habIdx: 0,
      picked: [],
      solved: {},
      predChoice: null,
      predShown: false,
      msg: {
        vi: 'Chạm lần lượt từng thẻ sinh vật theo chiều mũi tên: từ thức ăn sang con vật ăn nó.',
        en: 'Tap each organism card in order: from food to the animal that eats it.'
      }
    };

    var msgBox = h('div.s4fc-msg', { 'data-role': 'msg', 'aria-live': 'polite' }, []);
    var body = h('div', { 'data-role': 'body' }, []);
    var tabBuild = h('button.s4fc-btn', { type: 'button', 'data-role': 'tab-build', onclick: function () { switchMode('build'); } },
      [bi({ vi: 'Xếp chuỗi thức ăn', en: 'Build food chain' }, 'span')]);
    var tabPred = h('button.s4fc-btn', { type: 'button', 'data-role': 'tab-predict', onclick: function () { switchMode('predict'); } },
      [bi({ vi: 'Đoán trước', en: 'Predict first' }, 'span')]);

    KL.ui.clear(host);
    host.appendChild(h('div.s4fc-wrap', {}, [
      h('div.s4fc-tabs', {}, [tabBuild, tabPred]),
      body,
      msgBox
    ]));

    function setMsg(m, speakNow) {
      state.msg = m;
      KL.ui.clear(msgBox);
      msgBox.appendChild(bi(m, 'span'));
      if (speakNow) say(m);
    }

    function switchMode(m) {
      state.mode = m;
      if (m === 'build') {
        setMsg({
          vi: 'Chọn nơi sống rồi chạm lần lượt các thẻ từ thức ăn tới con vật ăn nó.',
          en: 'Pick a habitat then tap cards in order from food to eater.'
        }, true);
      } else {
        state.predShown = false;
        setMsg({
          vi: 'Ở ruộng lúa (Lúa → Chuột → Rắn), nếu bắt hết rắn thì lúc đầu số chuột thế nào? Đoán rồi bấm Xem.',
          en: 'In a rice field (Rice → Mouse → Snake), if all snakes are removed, what happens to mice at first?'
        }, true);
      }
      render();
    }

    function drawChainSvg(hab, picked) {
      var n = hab.answer.length, H = 62, GAP = 28, tall = n * H + (n - 1) * GAP + 28;
      var svg = S.create(400, tall, { alt: hab.name });
      svg.setAttribute('data-role', 'chain-svg');
      svg.setAttribute('data-habitat', hab.id);
      svg.setAttribute('data-count', String(picked.length));
      svg.setAttribute('data-valid', isChain(picked) && picked.length === n ? '1' : '0');
      svg.appendChild(S.el('rect', { x: 0, y: 0, width: 400, height: tall, rx: 14, fill: '#f8fafc' }));
      for (var i = 0; i < n; i++) {
        var y = 14 + i * (H + GAP), id = picked[i];
        svg.appendChild(S.el('rect', { x: 70, y: y, width: 260, height: H, rx: 12, fill: id ? '#ffffff' : '#f1f5f9', stroke: id ? '#15803d' : '#94a3b8', 'stroke-width': '2.5', 'stroke-dasharray': id ? null : '6 5' }));
        if (id) {
          svg.appendChild(drawIcon(S, id, 118, y + H / 2));
          svg.appendChild(S.biText(236, y + 27, NAMES[id], { size: 22, weight: 800, fill: '#1e293b', gap: 23 }));
        } else {
          svg.appendChild(S.el('text', { x: 200, y: y + 41, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 800, fill: '#94a3b8', text: '?' }));
        }
        if (i < n - 1) {
          var a = y + H + 4, b = y + H + GAP - 4;
          svg.appendChild(S.el('path', { class: 'food-arrow', d: 'M200,' + a + ' L200,' + b + ' M192,' + (b - 8) + ' L200,' + b + ' L208,' + (b - 8), fill: 'none', stroke: '#15803d', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
        }
      }
      return svg;
    }

    function renderBuild() {
      var hab = HABITATS[state.habIdx];
      var solvedCount = Object.keys(state.solved).length;

      var habRow = h('div.s4fc-row', {}, [
        h('div.s4fc-lbl', {}, [bi({
          vi: 'Chọn nơi sống (đã xếp đúng ' + solvedCount + '/' + HABITATS.length + '):',
          en: 'Pick a habitat (solved ' + solvedCount + '/' + HABITATS.length + '):'
        }, 'span')]),
        h('div.s4fc-btns', { 'data-role': 'habitats' }, HABITATS.map(function (item, idx) {
          return h('button.s4fc-btn' + (idx === state.habIdx ? '.on' : ''), {
            type: 'button',
            'data-role': 'hab-' + item.id,
            onclick: function () {
              state.habIdx = idx;
              state.picked = [];
              setMsg({
                vi: 'Nơi sống ' + item.name.vi + ': chạm từng thẻ theo chiều từ thức ăn sang con vật ăn nó.',
                en: item.name.en + ': tap cards in order from food to eater.'
              }, true);
              render();
            }
          }, [bi(item.name, 'span')]);
        }))
      ]);

      var cardRow = h('div.s4fc-row', {}, [
        h('div.s4fc-lbl', {}, [bi({ vi: 'Chạm thẻ sinh vật để xếp vào ô:', en: 'Tap an organism card to place it:' }, 'span')]),
        h('div.s4fc-btns', { 'data-role': 'cards' }, hab.cards.map(function (cid) {
          var used = state.picked.indexOf(cid) !== -1;
          return h('button.s4fc-btn' + (used ? '.used' : ''), {
            type: 'button',
            'data-role': 'card-' + cid,
            onclick: function () {
              if (used) return;
              state.picked = state.picked.concat([cid]);
              if (state.picked.length < hab.answer.length) {
                setMsg({
                  vi: 'Đã đặt ' + NAMES[cid].vi + '. Chọn tiếp sinh vật kế tiếp trong chuỗi.',
                  en: 'Placed ' + NAMES[cid].en + '. Pick the next link.'
                }, true);
              } else {
                checkChain(hab);
              }
              render();
            }
          }, [bi(NAMES[cid], 'span')]);
        }))
      ]);

      var resetBtn = h('button.s4fc-btn', {
        type: 'button',
        'data-role': 'reset-chain',
        onclick: function () {
          state.picked = [];
          setMsg({
            vi: 'Đã xoá các ô. Con xếp lại từ sinh vật tự làm ra thức ăn nhé.',
            en: 'Cleared slots. Start again from the plant that makes its own food.'
          }, true);
          render();
        }
      }, [bi({ vi: 'Xếp lại', en: 'Reset' }, 'span')]);

      KL.ui.clear(body);
      body.appendChild(habRow);
      body.appendChild(drawChainSvg(hab, state.picked));
      body.appendChild(cardRow);
      body.appendChild(resetBtn);
    }

    function checkChain(hab) {
      if (isChain(state.picked) && state.picked.length === hab.answer.length) {
        state.solved[hab.id] = true;
        var cnt = Object.keys(state.solved).length;
        if (cnt >= 2 && ctx && ctx.done) ctx.done('build-two');
        setMsg({
          vi: 'Đúng rồi! Chuỗi ở ' + hab.name.vi + ' đi đúng từ thức ăn tới con vật ăn nó.',
          en: 'Right! The ' + hab.name.en + ' chain flows from food to eater.'
        }, true);
      } else {
        var bad = firstBadStep(state.picked);
        var who = state.picked[bad];
        if (bad === 0) {
          setMsg({
            vi: NAMES[who].vi + ' không tự làm ra thức ăn nên chưa đứng đầu chuỗi được. Bấm Xếp lại để thử tiếp.',
            en: NAMES[who].en + ' cannot make its own food, so it cannot start the chain. Press Reset to try again.'
          }, true);
        } else {
          var prev = state.picked[bad - 1];
          setMsg({
            vi: NAMES[who].vi + ' không ăn ' + NAMES[prev].vi + '. Bấm Xếp lại và kiểm tra ai ăn ai nhé.',
            en: NAMES[who].en + ' does not eat ' + NAMES[prev].en + '. Press Reset and check who eats whom.'
          }, true);
        }
      }
    }

    function renderPredict() {
      var qBox = h('div.s4fc-card', {}, [
        h('div.s4fc-lbl', {}, [bi({
          vi: 'Ruộng lúa có chuỗi: Lúa → Chuột → Rắn. Nếu bắt hết rắn, lúc đầu số chuột thế nào?',
          en: 'Rice field chain: Rice → Mouse → Snake. If all snakes are removed, what happens to mice at first?'
        }, 'span')])
      ]);

      var choices = [
        { id: 'up', vi: 'Tăng lên', en: 'Increases' },
        { id: 'down', vi: 'Giảm đi', en: 'Decreases' },
        { id: 'same', vi: 'Như cũ', en: 'Stays the same' }
      ];

      var pickRow = h('div.s4fc-btns', { 'data-role': 'pred-choices' }, choices.map(function (ch) {
        return h('button.s4fc-btn' + (state.predChoice === ch.id ? '.on' : ''), {
          type: 'button',
          'data-role': 'pred-' + ch.id,
          onclick: function () {
            state.predChoice = ch.id;
            state.predShown = false;
            setMsg({
              vi: 'Đã chọn dự đoán. Bấm Xem kết quả để quan sát ruộng lúa.',
              en: 'Prediction picked. Press View result to check the rice field.'
            }, true);
            render();
          }
        }, [bi({ vi: ch.vi, en: ch.en }, 'span')]);
      }));

      var viewBtn = h('button.s4fc-btn', {
        type: 'button',
        'data-role': 'pred-view',
        onclick: function () {
          if (!state.predChoice) {
            setMsg({
              vi: 'Con chọn một dự đoán trước rồi mới bấm Xem kết quả nhé.',
              en: 'Choose a prediction first before pressing View result.'
            }, true);
            return;
          }
          state.predShown = true;
          if (ctx && ctx.done) ctx.done('predict-snake');
          if (state.predChoice === 'up') {
            setMsg({
              vi: 'Đúng rồi! Rắn ăn chuột, nên khi mất rắn thì lúc đầu chuột bớt kẻ săn bắt và có thể tăng lên.',
              en: 'Right! Snakes eat mice, so without snakes, mice have fewer predators and may increase at first.'
            }, true);
          } else {
            setMsg({
              vi: 'Quan sát ruộng lúa: rắn săn chuột, nên khi mất rắn thì lúc đầu chuột có thể tăng lên.',
              en: 'Look at the field: snakes hunt mice, so without snakes, mice may increase at first.'
            }, true);
          }
          render();
        }
      }, [bi({ vi: 'Xem kết quả', en: 'View result' }, 'span')]);

      KL.ui.clear(body);
      body.appendChild(qBox);
      body.appendChild(pickRow);
      body.appendChild(viewBtn);

      var svg = S.create(400, 176, {
        alt: state.predShown
          ? { vi: 'Không còn rắn, trong hình có 4 con chuột', en: 'No snake left, the picture shows 4 mice' }
          : { vi: 'Ruộng lúa có lúa, 2 con chuột và một con rắn', en: 'Rice field with rice, 2 mice and a snake' }
      });
      svg.setAttribute('data-role', state.predShown ? 'pred-svg' : 'pred-pre-svg');
      svg.appendChild(S.el('rect', { x: 0, y: 0, width: 400, height: 176, rx: 14, fill: '#f8fafc' }));
      if (!state.predShown) {
        svg.appendChild(drawIcon(S, 'lua', 62, 70));
        svg.appendChild(drawIcon(S, 'chuot', 154, 70));
        svg.appendChild(drawIcon(S, 'chuot', 240, 70));
        svg.appendChild(drawIcon(S, 'ran', 334, 70));
        svg.appendChild(S.biText(200, 134, { vi: 'Lúa → Chuột → Rắn', en: 'Rice → Mouse → Snake' }, { size: 21, weight: 800, fill: '#1e293b', gap: 23 }));
      } else {
        svg.appendChild(drawIcon(S, 'chuot', 80, 68));
        svg.appendChild(drawIcon(S, 'chuot', 160, 68));
        svg.appendChild(drawIcon(S, 'chuot', 240, 68));
        svg.appendChild(drawIcon(S, 'chuot', 320, 68));
        svg.appendChild(S.biText(200, 128, { vi: 'Lúc đầu chuột có thể nhiều lên', en: 'At first there may be more mice' }, { size: 21, weight: 800, fill: '#15803d', gap: 23 }));
      }
      body.appendChild(svg);
    }

    function render() {
      tabBuild.setAttribute('class', 's4fc-btn' + (state.mode === 'build' ? ' on' : ''));
      tabPred.setAttribute('class', 's4fc-btn' + (state.mode === 'predict' ? ' on' : ''));
      if (state.mode === 'build') renderBuild();
      else renderPredict();
    }

    setMsg(state.msg, false);
    render();
  }

  widget.model = {
    EATS: EATS,
    HABITATS: HABITATS,
    isChain: isChain,
    effect: effect,
    ICONS: ICONS
  };

  KL.registerWidget('s4-food-chains/build', widget);
})(typeof window !== 'undefined' ? window : globalThis);
