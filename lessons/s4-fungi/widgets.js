/* Interactive widget for s4-fungi: bread mould in 3 places + sort 6 fungi cards + fridge prediction. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PLACES = [
    { id: 'dry', vi: 'Khô thoáng', en: 'Dry airy', fill: '#fefce8', stroke: '#ca8a04', add: 0 },
    { id: 'fridge', vi: 'Tủ lạnh', en: 'Fridge', fill: '#eff6ff', stroke: '#1d4ed8', add: 1 },
    { id: 'warm', vi: 'Ẩm ấm', en: 'Warm damp', fill: '#fef2f2', stroke: '#dc2626', add: 3 }
  ];

  var CARDS = [
    { id: 'nam-rom', vi: 'Nấm rơm mua ở chợ', en: 'Straw mushrooms from the market', group: 'food', hint: { vi: 'Nấm này được trồng và bán để nấu canh, kho, xào.', en: 'These are grown and sold for soups and stir-fries.' } },
    { id: 'nam-la', vi: 'Nấm lạ mọc trong rừng', en: 'Unknown forest mushroom', group: 'danger', hint: { vi: 'Không ai biết chắc nấm mọc hoang có độc hay không.', en: 'Nobody can be sure whether a wild mushroom is poisonous.' } },
    { id: 'moc-banh', vi: 'Đốm xanh trên bánh mì', en: 'Green spots on bread', group: 'spoil', hint: { vi: 'Bánh có đốm này thì còn ăn được không?', en: 'Can you still eat bread with these spots?' } },
    { id: 'com-moc', vi: 'Lớp lông trắng trên cơm để lâu', en: 'White fuzz on old rice', group: 'spoil', hint: { vi: 'Lớp lông này mọc trên thức ăn để lâu. Nó làm cơm ra sao?', en: 'This fuzz grows on old food. What does it do to the rice?' } },
    { id: 'nam-men', vi: 'Gói nấm men làm bánh', en: 'Packet of baker’s yeast', group: 'food', hint: { vi: 'Người làm bánh trộn thứ này vào bột để làm gì?', en: 'Why do bakers mix this into dough?' } },
    { id: 'nam-do', vi: 'Nấm đỏ chấm trắng ven đường', en: 'Red spotted roadside mushroom', group: 'danger', hint: { vi: 'Nấm này mọc hoang, không phải nấm trồng để bán.', en: 'This one grows wild and is not farmed for sale.' } }
  ];

  /** Hình nhỏ cho từng thẻ, vẽ quanh (0, 0). */
  function mush(cap, line) {
    return [['rect', { x: -9, y: 0, width: 18, height: 28, rx: 6, fill: '#fef3c7', stroke: line, 'stroke-width': 3 }], ['path', { d: 'M-32,4 Q0,-38 32,4 Z', fill: cap, stroke: line, 'stroke-width': 3 }]];
  }
  function dots(list, r, fill) { return list.map(function (o) { return ['circle', { cx: o[0], cy: o[1], r: r, fill: fill }]; }); }
  var ART = {
    'nam-rom': [['path', { d: 'M-12,26 L-9,-4 L9,-4 L12,26 Z', fill: '#fef3c7', stroke: '#57534e', 'stroke-width': 3 }], ['path', { d: 'M-20,2 Q-18,-30 0,-30 Q18,-30 20,2 Q0,10 -20,2 Z', fill: '#a8a29e', stroke: '#57534e', 'stroke-width': 3 }], ['path', { d: 'M-22,28 Q-24,12 -12,16 Q0,22 12,16 Q24,12 22,28 Z', fill: '#e7e5e4', stroke: '#57534e', 'stroke-width': 3 }]],
    'nam-la': mush('#e7e5e4', '#475569').concat([['path', { d: 'M-40,30 l6,-14 l5,14 M28,30 l6,-14 l5,14', fill: 'none', stroke: '#15803d', 'stroke-width': 3 }]]),
    'moc-banh': [['rect', { x: -30, y: -28, width: 60, height: 56, rx: 10, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 3 }]].concat(dots([[-12, -10], [8, -4], [-4, 12]], 6, '#166534')),
    'com-moc': [['path', { d: 'M-34,0 L34,0 Q28,30 0,30 Q-28,30 -34,0 Z', fill: '#bfdbfe', stroke: '#1d4ed8', 'stroke-width': 3 }], ['path', { d: 'M-30,-1 Q0,-26 30,-1 Z', fill: '#ffffff', stroke: '#64748b', 'stroke-width': 2.5 }], ['path', { d: 'M-16,-9 l-3,-10 M-8,-12 l-1,-11 M0,-13 l1,-11 M8,-12 l3,-10 M16,-9 l5,-9', fill: 'none', stroke: '#64748b', 'stroke-width': 2.5, 'stroke-linecap': 'round' }]],
    'nam-men': [['rect', { x: -24, y: -30, width: 48, height: 60, rx: 5, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 3 }], ['path', { d: 'M-24,-20 L24,-20', fill: 'none', stroke: '#b45309', 'stroke-width': 2.5 }]].concat(dots([[-9, 2], [4, -5], [10, 8], [-3, 13]], 5, '#b45309')),
    'nam-do': mush('#ef4444', '#991b1b').concat(dots([[-14, -4], [2, -10], [15, -3]], 3.5, '#ffffff'))
  };

  var GROUPS = [
    { id: 'food', vi: 'Dùng để nấu nướng', en: 'Used in cooking' },
    { id: 'spoil', vi: 'Làm hỏng thức ăn', en: 'Spoils food' },
    { id: 'danger', vi: 'Phải tránh xa', en: 'Keep away' }
  ];

  function placeInfo(id) {
    for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) return PLACES[i];
    return PLACES[0];
  }

  /* Pure model: mould spots are integers and NEVER decrease even when moved to a drier or colder place. */
  function grow(spots, place, days) {
    var s = Math.max(0, Math.round(Number(spots) || 0));
    var d = Math.max(0, Math.round(Number(days) || 0));
    if (d === 0) return s;
    var add = placeInfo(place).add * d;
    return Math.min(12, Math.max(s, s + add));
  }

  function checkCard(cardId, groupId) {
    for (var i = 0; i < CARDS.length; i++) {
      if (CARDS[i].id === cardId) return CARDS[i].group === groupId;
    }
    return false;
  }

  function checkFridgePred(choice) {
    return choice === 'slow';
  }

  var model = { grow: grow, checkCard: checkCard, checkFridgePred: checkFridgePred, PLACES: PLACES, CARDS: CARDS, GROUPS: GROUPS, ART: ART };

  function styleOnce() {
    KL.ui.addStyle('s4-fungi-css',
      '.fu-w{display:flex;flex-direction:column;gap:12px}' +
      '.fu-tabs,.fu-btns{display:flex;gap:8px;flex-wrap:wrap}' +
      '.fu-tab{min-height:56px;padding:10px 14px;border-radius:12px;border:2px solid #cbd5e1;background:#f8fafc;font-weight:800;cursor:pointer;flex:1;min-width:110px}' +
      '.fu-tab.on{background:#15803d;color:#fff;border-color:#15803d}' +
      '.fu-tab.on .bi>.en{color:#fff !important}' +
      '.fu-row{display:flex;flex-direction:column;gap:8px}' +
      '.fu-btn{min-height:56px;padding:8px 12px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer;flex:1;min-width:110px}' +
      '.fu-btn.on{background:#1d4ed8;color:#fff;border-color:#1d4ed8}' +
      '.fu-btn.on .bi>.en{color:#fff !important}' +
      '.fu-act{min-height:56px;padding:10px 16px;border-radius:12px;border:2px solid #b45309;background:#f59e0b;color:#1e293b;font-weight:800;cursor:pointer;flex:1;min-width:140px}' +
      '.fu-msg{padding:12px 14px;border-radius:12px;background:#f1f5f9;border-left:4px solid #15803d;font-weight:600}' +
      '.fu-note{font-size:0.9rem;color:#475569;text-align:center}' +
      '.fu-card{padding:12px 14px;border-radius:12px;background:#fefce8;border:2px solid #eab308;text-align:center;font-weight:800;font-size:1.1rem}'
    );
  }

  function widget(host, ctx) {
    styleOnce();
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    var state = {
      tab: 'bread',
      days: 0,
      places: ['dry', 'warm', 'fridge'],
      spots: [0, 0, 0],
      cardIdx: 0,
      sortedCount: 0,
      predChoice: null,
      predShown: false,
      msg: { vi: 'Chọn nơi để cho 3 lát bánh mì rồi bấm Thêm 1 ngày để quan sát đốm mốc.', en: 'Choose a place for each bread slice, then press Add 1 day to watch mould spots.' }
    };

    function speak(m) {
      state.msg = m;
      if (KL.speak && KL.speak.say) KL.speak.say(m);
    }

    function drawBreadSvg() {
      var svg = S.create(400, 246);
      svg.setAttribute('data-role', 'bread-scene');
      svg.setAttribute('data-days', String(state.days));
      svg.setAttribute('data-spots', state.spots.join(','));
      svg.appendChild(S.el('rect', { width: 400, height: 246, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(200, 24,
        { vi: 'Ngày ' + state.days, en: 'Day ' + state.days },
        { size: 20, weight: 800, fill: '#1e293b', gap: 22 }));

      var xs = [72, 200, 328];
      var offsets = [
        [-18, -14], [14, -12], [-6, 4], [18, 10], [-16, 16], [4, 20],
        [-22, 0], [8, -22], [22, -4], [-4, -20], [14, 24], [-12, -4]
      ];
      for (var i = 0; i < 3; i++) {
        var cx = xs[i], pi = placeInfo(state.places[i]);
        svg.appendChild(S.el('rect', { x: cx - 54, y: 58, width: 108, height: 122, rx: 10, fill: pi.fill, stroke: pi.stroke, 'stroke-width': 2.5 }));
        svg.appendChild(S.el('rect', { x: cx - 34, y: 68, width: 68, height: 68, rx: 10, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 3 }));
        for (var k = 0; k < state.spots[i]; k++) {
          var off = offsets[k % offsets.length];
          svg.appendChild(S.el('circle', { cx: cx + off[0], cy: 102 + off[1], r: 4.5, fill: '#166534' }));
        }
        svg.appendChild(S.el('circle', { cx: cx - 14, cy: 159, r: 6, fill: '#166534' }));
        svg.appendChild(S.el('text', { x: cx + 10, y: 167, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 800, fill: '#1e293b', text: String(state.spots[i]) }));
        svg.appendChild(S.biText(cx, 206, { vi: pi.vi, en: pi.en }, { size: 20, weight: 700, fill: '#1e293b', gap: 22 }));
      }
      return svg;
    }

    function cardArt(id) {
      var svg = S.create(400, 104);
      svg.setAttribute('data-role', 'card-art');
      svg.appendChild(S.el('g', { class: 'obj-card', transform: 'translate(200,52) scale(1.35)' }, ART[id].map(function (o) { return S.el(o[0], o[1]); })));
      return svg;
    }

    function drawPredSvg() {
      var svg = S.create(400, 174);
      svg.setAttribute('data-role', 'fridge-pred-scene');
      svg.setAttribute('data-shown', state.predShown ? '1' : '0');
      svg.appendChild(S.el('rect', { width: 400, height: 174, rx: 14, fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': 2 }));
      svg.appendChild(S.el('rect', { x: 156, y: 34, width: 88, height: 84, rx: 12, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 3 }));
      svg.appendChild(S.el('circle', { cx: 188, cy: 68, r: 5.5, fill: '#166534' }));
      if (state.predShown) {
        svg.appendChild(S.el('circle', { cx: 204, cy: 76, r: 5, fill: '#166534' }));
        svg.appendChild(S.el('circle', { cx: 194, cy: 88, r: 5, fill: '#166534' }));
        svg.appendChild(S.biText(200, 140,
          { vi: 'Vẫn lan nhưng chậm hơn', en: 'Still spreads, just slower' },
          { size: 21, weight: 800, fill: '#1d4ed8', gap: 22 }));
      } else {
        svg.appendChild(S.biText(200, 140,
          { vi: '1 đốm mốc cho vào tủ lạnh', en: '1 mould spot placed in fridge' },
          { size: 21, weight: 800, fill: '#1e293b', gap: 22 }));
      }
      return svg;
    }

    function draw() {
      KL.ui.clear(host);
      var tabBar = h('div', { 'class': 'fu-tabs' }, [
        h('button', { type: 'button', 'class': 'fu-tab' + (state.tab === 'bread' ? ' on' : ''), 'data-role': 'tab-bread',
          onclick: function () {
            state.tab = 'bread';
            speak({ vi: 'Chọn nơi để từng lát bánh rồi bấm Thêm 1 ngày.', en: 'Choose a place for each slice, then press Add 1 day.' });
            draw();
          } }, [bi({ vi: 'Thử 3 lát bánh', en: '3 bread slices' })]),
        h('button', { type: 'button', 'class': 'fu-tab' + (state.tab === 'sort' ? ' on' : ''), 'data-role': 'tab-sort',
          onclick: function () {
            state.tab = 'sort';
            speak({ vi: 'Xếp từng thẻ vào đúng nhóm: dùng để nấu nướng, làm hỏng thức ăn, hay nấm phải tránh xa.', en: 'Sort each card: used in cooking, spoils food, or keep away.' });
            draw();
          } }, [bi({ vi: 'Xếp 6 thẻ', en: 'Sort 6 cards' })]),
        h('button', { type: 'button', 'class': 'fu-tab' + (state.tab === 'predict' ? ' on' : ''), 'data-role': 'tab-predict',
          onclick: function () {
            state.tab = 'predict';
            speak({ vi: 'Đoán trước: lát bánh đã có 1 đốm mốc cho vào tủ lạnh thì mốc ra sao?', en: 'Predict: if a bread slice with 1 mould spot goes into the fridge, what happens?' });
            draw();
          } }, [bi({ vi: 'Đoán trước', en: 'Predict first' })])
      ]);

      if (state.tab === 'bread') {
        var rows = [0, 1, 2].map(function (idx) {
          return h('div', { 'class': 'fu-row' }, [
            h('div', {}, [bi({ vi: 'Nơi để lát ' + (idx + 1) + ':', en: 'Place for slice ' + (idx + 1) + ':' })]),
            h('div', { 'class': 'fu-btns' }, PLACES.map(function (p) {
              return h('button', { type: 'button', 'class': 'fu-btn' + (state.places[idx] === p.id ? ' on' : ''), 'data-role': 'slice-' + idx + '-' + p.id,
                onclick: function () {
                  state.places[idx] = p.id;
                  speak({ vi: 'Chuyển lát ' + (idx + 1) + ' sang chỗ ' + p.vi.toLowerCase() + '. Đốm mốc đã có không tự biến mất.', en: 'Moved slice ' + (idx + 1) + ' to ' + p.en.toLowerCase() + '. Existing mould spots do not vanish.' });
                  draw();
                } }, [bi({ vi: p.vi, en: p.en })]);
            }))
          ]);
        });

        var actRow = h('div', { 'class': 'fu-btns' }, [
          h('button', { type: 'button', 'class': 'fu-act', 'data-role': 'add-day',
            onclick: function () {
              state.days += 1;
              for (var i = 0; i < 3; i++) state.spots[i] = grow(state.spots[i], state.places[i], 1);
              if (state.days >= 2 && ctx && ctx.done) ctx.done('watch-mold');
              speak({
                vi: 'Ngày ' + state.days + ': số đốm mốc là ' + state.spots[0] + '; ' + state.spots[1] + '; ' + state.spots[2] + '. Lát nào mốc nhanh nhất?',
                en: 'Day ' + state.days + ': mould spots are ' + state.spots.join(', ') + '. Which slice moulds fastest?'
              });
              draw();
            } }, [bi({ vi: 'Thêm 1 ngày', en: 'Add 1 day' })]),
          h('button', { type: 'button', 'class': 'fu-btn', 'data-role': 'reset-bread',
            onclick: function () {
              state.days = 0;
              state.spots = [0, 0, 0];
              speak({ vi: 'Đã đặt lại 3 lát bánh mới ở ngày 0.', en: 'Reset 3 fresh slices to day 0.' });
              draw();
            } }, [bi({ vi: 'Làm lại', en: 'Reset' })])
        ]);

        host.appendChild(h('div', { 'class': 'fu-w' }, [
          tabBar,
          drawBreadSvg(),
          h('div', { 'class': 'fu-note' }, [bi({ vi: 'Hình minh hoạ, không phải số thật.', en: 'Illustration only, not real data.' })]),
          h('div', { 'class': 'fu-msg', 'data-role': 'msg' }, [bi(state.msg)]),
          actRow,
          rows[0], rows[1], rows[2]
        ]));
      } else if (state.tab === 'sort') {
        var finished = state.cardIdx >= CARDS.length;
        var cardEl = finished
          ? h('div', { 'class': 'fu-card', 'data-role': 'sort-done' }, [bi({ vi: 'Đã xếp xong cả 6 thẻ!', en: 'All 6 cards sorted!' })])
          : h('div', { 'class': 'fu-card', 'data-role': 'sort-card', 'data-card': CARDS[state.cardIdx].id }, [
              cardArt(CARDS[state.cardIdx].id),
              bi({ vi: 'Thẻ ' + (state.cardIdx + 1) + '/6: ' + CARDS[state.cardIdx].vi, en: 'Card ' + (state.cardIdx + 1) + '/6: ' + CARDS[state.cardIdx].en })
            ]);
        var grpBtns = h('div', { 'class': 'fu-btns' }, GROUPS.map(function (g) {
          return h('button', { type: 'button', 'class': 'fu-btn', 'data-role': 'grp-' + g.id,
            onclick: function () {
              if (state.cardIdx >= CARDS.length) return;
              var cur = CARDS[state.cardIdx];
              if (checkCard(cur.id, g.id)) {
                state.cardIdx += 1;
                state.sortedCount += 1;
                if (state.sortedCount >= CARDS.length && ctx && ctx.done) ctx.done('sort-fungi');
                speak({ vi: 'Chuẩn rồi! ' + cur.vi + ' thuộc nhóm ' + g.vi.toLowerCase() + '.', en: 'Right! ' + cur.en + ' belongs in ' + g.en.toLowerCase() + '.' });
              } else {
                speak(cur.hint);
              }
              draw();
            } }, [bi({ vi: g.vi, en: g.en })]);
        }));
        var resetSort = h('button', { type: 'button', 'class': 'fu-btn', 'data-role': 'reset-sort',
          onclick: function () {
            state.cardIdx = 0; state.sortedCount = 0;
            speak({ vi: 'Đã xếp lại từ thẻ đầu tiên.', en: 'Restarted from the first card.' });
            draw();
          } }, [bi({ vi: 'Xếp lại từ đầu', en: 'Restart sort' })]);

        host.appendChild(h('div', { 'class': 'fu-w' }, [
          tabBar,
          cardEl,
          h('div', { 'class': 'fu-msg', 'data-role': 'msg' }, [bi(state.msg)]),
          grpBtns,
          resetSort
        ]));
      } else {
        var choices = [
          { id: 'gone', vi: 'Biến mất', en: 'Disappears' },
          { id: 'stop', vi: 'Dừng hẳn', en: 'Stops completely' },
          { id: 'slow', vi: 'Vẫn lan nhưng chậm', en: 'Still spreads slowly' }
        ];
        var predBtns = h('div', { 'class': 'fu-btns' }, choices.map(function (c) {
          return h('button', { type: 'button', 'class': 'fu-btn' + (state.predChoice === c.id ? ' on' : ''), 'data-role': 'pred-' + c.id,
            onclick: function () {
              state.predChoice = c.id;
              state.predShown = false;
              speak({ vi: 'Dự đoán của con: ' + c.vi + '. Bấm Xem kết quả để kiểm chứng.', en: 'You picked: ' + c.en + '. Press View result to check.' });
              draw();
            } }, [bi({ vi: c.vi, en: c.en })]);
        }));
        var revealBtn = h('button', { type: 'button', 'class': 'fu-act', 'data-role': 'pred-reveal',
          onclick: function () {
            if (!state.predChoice) {
              speak({ vi: 'Con chọn một dự đoán trước khi xem kết quả nhé.', en: 'Pick a prediction before viewing the result.' });
              draw();
              return;
            }
            state.predShown = true;
            if (ctx && ctx.done) ctx.done('predict-fridge');
            if (checkFridgePred(state.predChoice)) {
              speak({ vi: 'Đúng như con đoán! Tủ lạnh chỉ làm mốc mọc chậm lại chứ không làm mốc biến mất.', en: 'Just as you predicted! A fridge only slows mould down; it does not make mould vanish.' });
            } else {
              speak({ vi: 'Kết quả: đốm mốc vẫn lan ra nhưng chậm hơn. Vì vậy bánh đã mốc cần bỏ cả miếng.', en: 'Result: mould still spreads, just slower. That is why mouldy bread must be thrown away.' });
            }
            draw();
          } }, [bi({ vi: 'Xem kết quả', en: 'View result' })]);

        host.appendChild(h('div', { 'class': 'fu-w' }, [
          tabBar,
          drawPredSvg(),
          h('div', { 'class': 'fu-msg', 'data-role': 'msg' }, [bi(state.msg)]),
          h('div', {}, [bi({ vi: 'Lát bánh đã có 1 đốm mốc cho vào tủ lạnh thì vài ngày sau mốc sẽ thế nào?', en: 'If bread with 1 mould spot goes into the fridge, what happens after a few days?' })]),
          predBtns,
          revealBtn
        ]));
      }
    }

    draw();
  }

  widget.model = model;
  KL.registerWidget('s4-fungi/bread', widget);
})(typeof window !== 'undefined' ? window : globalThis);
