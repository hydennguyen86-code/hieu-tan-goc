/* s5-new-substance/widgets.js — Phân loại biến đổi chất & thí nghiệm đoán trước 3 đinh sắt (Khoa học 5).
 * Nguyên bản 100%, tự vẽ bằng SVG. Không dùng thư viện ngoài, không kết nối mạng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c', RUST = '#9a3412', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }

  /* 8 situations in non-alternating order: same, new, same, same, new, new, same, new */
  var CASES = [
    {
      id: 'ice-melt', kind: 'same',
      title: q('Nước đá tan thành nước lỏng', 'Ice cube melts into liquid water'),
      clue: q('Cho nước này vào ngăn đá thì lại được cục nước đá.', 'Put this water in the freezer and you get ice again.'),
      wrong: q('Nhìn kĩ nhé: nước đá tan chỉ đổi từ rắn sang lỏng, không có mùi hay chất lạ sinh ra.', 'Look closely: melting only changes solid to liquid; no new smell or material appears.'),
      right: q('Đúng rồi. Nước đá chảy thành nước lỏng chỉ đổi thể, vẫn là nước.', 'Right. Melting ice only changes state; it is still water.')
    },
    {
      id: 'iron-rust', kind: 'new',
      title: q('Đinh sắt để ngoài mưa bị gỉ', 'Iron nail left in rain rusts'),
      clue: q('Lớp nâu đỏ giòn, bóp nhẹ là vụn. Sắt lúc đầu thì cứng và sáng.', 'The reddish-brown layer crumbles easily. The iron was hard and shiny.'),
      wrong: q('Chú ý lớp nâu đỏ sần sùi trên đinh: gỉ sắt giòn và khác hẳn sắt bóng ban đầu.', 'Notice the rough reddish layer: rust is crumbly and unlike shiny iron.'),
      right: q('Chuẩn rồi. Gỉ sắt nâu đỏ giòn là chất mới tạo ra từ sắt.', 'Correct. Crumbly reddish rust is a new substance formed from iron.')
    },
    {
      id: 'paper-tear', kind: 'same',
      title: q('Tờ giấy xé thành nhiều mảnh nhỏ', 'Sheet of paper torn into scraps'),
      clue: q('Mỗi mảnh nhỏ vẫn trắng, vẫn mỏng và vẫn viết mực lên được như tờ giấy cũ.', 'Each scrap is still white, thin and easy to write on like the sheet.'),
      wrong: q('Con sờ và nhìn các mảnh vụn: chúng chỉ nhỏ lại, vẫn giữ nguyên tính chất của giấy.', 'Look at the scraps: they are just smaller pieces with the same paper traits.'),
      right: q('Đúng rồi. Xé nhỏ chỉ đổi kích thước và hình dạng, mảnh vụn vẫn là giấy.', 'Right. Tearing only changes size and shape; the scraps are still paper.')
    },
    {
      id: 'salt-dissolve', kind: 'same',
      title: q('Muối trắng khuấy tan vào nước', 'White salt stirred into water'),
      clue: q('Hạt muối không còn thấy bằng mắt nhưng phơi nắng nước bay hơi sẽ thu lại muối trắng.', 'You cannot see the grains, yet drying the water in the sun leaves white salt.'),
      wrong: q('Muối không biến mất đâu con: nước vẫn mặn và khi phơi khô lại thấy muối trắng.', 'The salt is not gone: the water stays salty and drying brings the salt back.'),
      right: q('Chính xác. Muối chỉ tan đều vào nước, vẫn là muối cũ.', 'Exactly. Salt simply dissolves evenly; it is still the same salt.')
    },
    {
      id: 'sugar-char', kind: 'new',
      title: q('Đường trắng đun thành than đen (xem hình)', 'White sugar heated to black char (view only)'),
      clue: q('Từ hạt trắng ngọt biến thành lớp đen đắng và có mùi khét hoàn toàn khác.', 'Sweet white grains turn into a bitter black layer with a burnt smell.'),
      wrong: q('Nhìn màu đen và mùi khét trên chảo: không còn vị ngọt hay hạt đường trắng nữa.', 'Look at the black colour and burnt smell: the sweet white sugar is gone.'),
      right: q('Đúng rồi. Lớp than đen đắng là chất mới, khác hẳn đường ban đầu.', 'Right. The bitter black char is a new substance, unlike white sugar.')
    },
    {
      id: 'yogurt-ferment', kind: 'new',
      title: q('Sữa tươi ủ men thành sữa chua', 'Fresh milk fermented into yoghurt'),
      clue: q('Sữa lỏng ngọt nhẹ đã chuyển thành sữa chua đặc sánh, có vị chua và mùi thơm riêng.', 'Runny mild milk turns into thick yoghurt with a sour taste and new aroma.'),
      wrong: q('Nhìn vào vị chua và độ đặc sánh mới xuất hiện: sữa đã tạo ra chất khác rồi.', 'Notice the new sour taste and thick texture: milk has formed a new substance.'),
      right: q('Đúng rồi. Sữa chua có vị chua và mùi khác hẳn sữa tươi ban đầu.', 'Correct. Yoghurt has a sour taste and texture quite different from milk.')
    },
    {
      id: 'paint-mix', kind: 'same',
      title: q('Pha màu xanh dương và vàng thành xanh lá', 'Mix blue and yellow paint to get green'),
      clue: q('Soi thật kĩ vệt xanh lá sẽ thấy hạt màu xanh dương nằm xen hạt màu vàng.', 'Look very closely at the green: blue specks lie among yellow specks.'),
      wrong: q('Đổi màu khi pha hai màu nước chỉ là trộn đều hai chất sơn, chưa tạo ra chất mới.', 'Colour change from blending two paints is just mixing, not a new substance.'),
      right: q('Chuẩn rồi. Pha màu nước chỉ là trộn lẫn, chưa tạo ra chất mới.', 'Right. Mixing two paints is only blending, with no new substance formed.')
    },
    {
      id: 'paper-burn', kind: 'new',
      title: q('Tờ giấy cháy thành tro đen (xem hình)', 'Paper burnt into dark ash (view only)'),
      clue: q('Tờ giấy trắng đã biến thành tro xám đen dễ vụn và khói bay lên.', 'The white sheet turned into crumbly dark ash and rising smoke.'),
      wrong: q('Nhìn đống tro xám đen và khói: tro không thể viết lên hay gấp như giấy được nữa.', 'Look at the dark ash and smoke: ash cannot be written on or folded like paper.'),
      right: q('Đúng rồi. Tro đen và khói là chất mới tạo ra khi giấy cháy.', 'Right. Dark ash and smoke are new substances formed when paper burns.')
    }
  ];

  function check(id, kind) {
    var item = CASES.find(function (c) { return c.id === id; });
    if (!item) return { ok: false, msg: q('Không tìm thấy tình huống.', 'Case not found.') };
    var ok = item.kind === kind;
    return { ok: ok, msg: ok ? item.right : item.wrong };
  }

  /* Simplified rust index: non-decreasing integer with days (0..20) */
  function rust(place, painted, days) {
    var d = Math.max(0, Math.floor(Number(days) || 0));
    if (d === 0) return 0;
    if (place === 'dry') return d >= 15 ? 1 : 0;
    if (painted) return d >= 10 ? 1 : 0;
    return Math.min(10, Math.floor(d / 2));
  }

  var model = {
    CASES: CASES,
    check: check,
    rust: rust
  };

  /* Helper: draw distinct before/after SVG inside (ox, oy) box of 152x120 */
  function drawScene(el, id, stage, ox, oy) {
    var g = el('g', { class: 'obj-scene', transform: 'translate(' + ox + ' ' + oy + ')' }, []);
    g.appendChild(el('rect', { x: 0, y: 0, width: 152, height: 116, rx: 10, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 2 }));

    if (id === 'ice-melt') {
      if (stage === 'before') {
        g.appendChild(el('rect', { x: 46, y: 26, width: 60, height: 60, rx: 6, fill: '#bae6fd', stroke: BLUE, 'stroke-width': 3 }));
        g.appendChild(el('line', { x1: 56, y1: 38, x2: 74, y2: 38, stroke: '#ffffff', 'stroke-width': 3 }));
      } else {
        g.appendChild(el('path', { d: 'M24,84 Q76,66 128,84 Q124,98 76,98 Q28,98 24,84 Z', fill: '#7dd3fc', stroke: BLUE, 'stroke-width': 2.5 }));
        g.appendChild(el('path', { d: 'M46,84 q10,-5 20,0 t20,0', fill: 'none', stroke: '#ffffff', 'stroke-width': 2.5 }));
      }
    } else if (id === 'iron-rust') {
      /* Nail shape */
      var bodyColor = stage === 'before' ? '#94a3b8' : '#78350f';
      g.appendChild(el('rect', { x: 26, y: 42, width: 14, height: 32, rx: 2, fill: '#475569' }));
      g.appendChild(el('polygon', { points: '40,51 114,51 130,58 114,65 40,65', fill: bodyColor, stroke: '#334155', 'stroke-width': 2 }));
      if (stage === 'before') {
        g.appendChild(el('line', { x1: 48, y1: 55, x2: 104, y2: 55, stroke: '#e2e8f0', 'stroke-width': 2.5 }));
      } else {
        [[52, 53, 5], [70, 62, 6], [88, 54, 5], [104, 60, 5], [62, 57, 4]].forEach(function (p) {
          g.appendChild(el('circle', { cx: p[0], cy: p[1], r: p[2], fill: '#c2410c' }));
        });
      }
    } else if (id === 'paper-tear') {
      if (stage === 'before') {
        g.appendChild(el('rect', { x: 42, y: 18, width: 68, height: 80, rx: 3, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2.5 }));
        g.appendChild(el('line', { x1: 52, y1: 36, x2: 98, y2: 36, stroke: '#cbd5e1', 'stroke-width': 2 }));
        g.appendChild(el('line', { x1: 52, y1: 52, x2: 98, y2: 52, stroke: '#cbd5e1', 'stroke-width': 2 }));
      } else {
        g.appendChild(el('polygon', { points: '24,24 68,24 62,56 24,52', fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 }));
        g.appendChild(el('polygon', { points: '82,22 126,26 122,58 78,52', fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 }));
        g.appendChild(el('polygon', { points: '30,66 72,70 66,98 26,96', fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 }));
        g.appendChild(el('polygon', { points: '84,68 124,64 128,96 86,98', fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 }));
      }
    } else if (id === 'salt-dissolve') {
      /* Glass */
      g.appendChild(el('path', { d: 'M46,32 L54,96 L98,96 L106,32 Z', fill: '#e0f2fe', stroke: BLUE, 'stroke-width': 2.5 }));
      if (stage === 'before') {
        g.appendChild(el('polygon', { points: '8,96 24,72 40,96', fill: '#ffffff', stroke: '#64748b', 'stroke-width': 2 }));
        [[70, 76], [80, 82], [74, 88]].forEach(function (p) {
          g.appendChild(el('rect', { x: p[0], y: p[1], width: 5, height: 5, fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1 }));
        });
      } else {
        g.appendChild(el('line', { x1: 50, y1: 48, x2: 102, y2: 48, stroke: BLUE, 'stroke-width': 2 }));
        g.appendChild(el('circle', { cx: 66, cy: 66, r: 2.5, fill: '#ffffff' }));
        g.appendChild(el('circle', { cx: 86, cy: 74, r: 2.5, fill: '#ffffff' }));
      }
    } else if (id === 'sugar-char') {
      /* Pan */
      g.appendChild(el('ellipse', { cx: 76, cy: 84, rx: 52, ry: 16, fill: '#64748b', stroke: '#334155', 'stroke-width': 2.5 }));
      g.appendChild(el('rect', { x: 122, y: 78, width: 22, height: 8, rx: 3, fill: '#334155' }));
      if (stage === 'before') {
        g.appendChild(el('path', { d: 'M44,82 Q76,46 108,82 Z', fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': 2 }));
      } else {
        g.appendChild(el('path', { d: 'M42,84 Q76,56 110,84 Z', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': 2 }));
        g.appendChild(el('path', { d: 'M62,50 q-6,-10 2,-20 M88,48 q6,-10 -2,-20', fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
      }
    } else if (id === 'yogurt-ferment') {
      if (stage === 'before') {
        g.appendChild(el('path', { d: 'M48,26 L54,96 L98,96 L104,26 Z', fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2.5 }));
        g.appendChild(el('path', { d: 'M51,46 L101,46 L98,95 L54,95 Z', fill: '#fffbeb' }));
      } else {
        g.appendChild(el('rect', { x: 46, y: 42, width: 60, height: 54, rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2.5 }));
        g.appendChild(el('path', { d: 'M52,44 Q76,26 100,44 Z', fill: '#fffbeb', stroke: '#d97706', 'stroke-width': 2 }));
        g.appendChild(el('line', { x1: 86, y1: 16, x2: 76, y2: 46, stroke: '#64748b', 'stroke-width': 4, 'stroke-linecap': 'round' }));
      }
    } else if (id === 'paint-mix') {
      /* Palette */
      g.appendChild(el('ellipse', { cx: 76, cy: 62, rx: 56, ry: 38, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 2.5 }));
      if (stage === 'before') {
        g.appendChild(el('circle', { cx: 54, cy: 62, r: 16, fill: '#2563eb' }));
        g.appendChild(el('circle', { cx: 98, cy: 62, r: 16, fill: '#facc15' }));
      } else {
        g.appendChild(el('ellipse', { cx: 76, cy: 62, rx: 28, ry: 18, fill: '#16a34a' }));
      }
    } else if (id === 'paper-burn') {
      g.appendChild(el('ellipse', { cx: 76, cy: 90, rx: 54, ry: 12, fill: '#e2e8f0', stroke: '#64748b', 'stroke-width': 2 }));
      if (stage === 'before') {
        g.appendChild(el('polygon', { points: '38,84 52,58 114,58 100,84', fill: '#ffffff', stroke: '#475569', 'stroke-width': 2 }));
      } else {
        g.appendChild(el('path', { d: 'M42,88 Q76,60 110,88 Z', fill: '#334155', stroke: '#0f172a', 'stroke-width': 2 }));
        g.appendChild(el('path', { d: 'M66,56 q-6,-12 4,-24 M86,54 q6,-12 -4,-24', fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
      }
    }

    return g;
  }

  function drawCaseSvg(item) {
    var svg = KL.svg.create(400, 210, { role: 'img' });
    svg.setAttribute('data-widget', 's5-new-substance/sort');
    svg.setAttribute('data-case', item.id);
    var el = KL.svg.el;

    svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 210, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
    svg.appendChild(KL.svg.biText(92, 24, q('Trước', 'Before'), { size: 20, weight: 800, fill: INK, anchor: 'middle' }));
    svg.appendChild(KL.svg.biText(308, 24, q('Sau', 'After'), { size: 20, weight: 800, fill: PURPLE, anchor: 'middle' }));

    svg.appendChild(drawScene(el, item.id, 'before', 16, 56));
    svg.appendChild(el('path', { d: 'M178,114 H216 M208,106 L218,114 L208,122', fill: 'none', stroke: MUTED, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    svg.appendChild(drawScene(el, item.id, 'after', 232, 56));

    return svg;
  }

  function drawNailsSvg(revealed, days) {
    var svg = KL.svg.create(400, 236, { role: 'img' });
    svg.setAttribute('data-widget', 's5-new-substance/nails');
    svg.setAttribute('data-days', String(days));
    var el = KL.svg.el;

    svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 236, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
    svg.appendChild(KL.svg.biText(200, 22,
      revealed ? q('Sau ' + days + ' ngày (hình minh hoạ)', 'After ' + days + ' days (a sketch)')
               : q('Ba đinh sắt lúc ban đầu (ngày 0)', 'Three iron nails at start (day 0)'),
      { size: 20, weight: 800, fill: INK, anchor: 'middle' }
    ));

    var specs = [
      { x: 68,  place: 'dry',  painted: false, vi: 'A: Chỗ khô',   en: 'A: Dry',     bg: '#fef9c3' },
      { x: 200, place: 'damp', painted: false, vi: 'B: Chỗ ẩm',    en: 'B: Damp',    bg: '#e0f2fe' },
      { x: 332, place: 'damp', painted: true,  vi: 'C: Sơn, ẩm',   en: 'C: Painted', bg: '#dcfce7' }
    ];

    specs.forEach(function (sp) {
      var level = revealed ? rust(sp.place, sp.painted, days) : 0;
      var box = el('g', { class: 'obj-nail' }, []);
      box.appendChild(el('rect', { x: sp.x - 54, y: 54, width: 108, height: 112, rx: 10, fill: sp.bg, stroke: '#94a3b8', 'stroke-width': 2 }));
      /* Nail vertical */
      box.appendChild(el('rect', { x: sp.x - 16, y: 68, width: 32, height: 9, rx: 2, fill: sp.painted ? '#16a34a' : '#475569' }));
      box.appendChild(el('polygon', {
        points: (sp.x - 6) + ',77 ' + (sp.x + 6) + ',77 ' + (sp.x + 6) + ',136 ' + sp.x + ',152 ' + (sp.x - 6) + ',136',
        fill: sp.painted ? '#22c55e' : '#94a3b8', stroke: '#334155', 'stroke-width': 2
      }));
      /* Rust spots proportional to rust level */
      for (var k = 0; k < level; k++) {
        var ry = 82 + (k * 6) % 56;
        var rx = sp.x + (k % 2 === 0 ? -4 : 4);
        box.appendChild(el('circle', { class: 'obj-rust-spot', cx: rx, cy: ry, r: 4, fill: RUST }));
      }
      if (!revealed) {
        box.appendChild(el('text', { x: sp.x + 28, y: 112, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: PURPLE }, ['?']));
      }
      svg.appendChild(box);
      svg.appendChild(KL.svg.biText(sp.x, 190, q(sp.vi, sp.en), { size: 20, weight: 800, fill: INK, anchor: 'middle' }));
    });

    return svg;
  }

  function sortWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('s5-ns-style',
      '.s5ns-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.s5ns-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s5ns-btn{padding:8px 12px;min-height:44px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer;font-size:15px}' +
      '.s5ns-btn.active{border-color:#0369a1;background:#e0f2fe;color:#0369a1}' +
      '.s5ns-btn.same{border-color:#15803d;color:#15803d}.s5ns-btn.new{border-color:#9a3412;color:#9a3412}' +
      '.s5ns-msg{padding:10px 12px;border-radius:10px;background:#f1f5f9;font-size:15px;font-weight:600}' +
      '.s5ns-msg.ok{background:#dcfce7;color:#14532d}.s5ns-msg.err{background:#ffedd5;color:#9a3412}' +
      '.s5ns-note{font-size:14px;color:#64748b}'
    );

    var state = {
      tab: 'sort',
      idx: 0,
      showClue: false,
      msg: null,
      msgOk: false,
      solved: {},
      nailPick: null,
      nailRevealed: false,
      days: 15
    };

    function render() {
      KL.ui.clear(host);
      var wrap = h('div', { class: 's5ns-wrap' }, []);

      wrap.appendChild(h('div', { class: 's5ns-row' }, [
        h('button', {
          type: 'button', class: 's5ns-btn' + (state.tab === 'sort' ? ' active' : ''),
          'data-role': 'tab-sort',
          onclick: function () { state.tab = 'sort'; render(); }
        }, [bi(q('1. Phân loại 8 tình huống', '1. Sort 8 cases'))]),
        h('button', {
          type: 'button', class: 's5ns-btn' + (state.tab === 'predict' ? ' active' : ''),
          'data-role': 'tab-predict',
          onclick: function () { state.tab = 'predict'; render(); }
        }, [bi(q('2. Đoán trước: 3 đinh sắt', '2. Predict: 3 iron nails'))])
      ]));

      if (state.tab === 'sort') {
        var item = CASES[state.idx];
        wrap.appendChild(h('div', { class: 's5ns-row' }, CASES.map(function (c, i) {
          var mark = state.solved[c.id] ? ' ✓' : '';
          return h('button', {
            type: 'button',
            class: 's5ns-btn' + (i === state.idx ? ' active' : ''),
            'data-role': 'case-' + i,
            onclick: function () { state.idx = i; state.showClue = false; state.msg = null; render(); }
          }, [String(i + 1) + mark]);
        })));

        wrap.appendChild(h('div', { class: 's5ns-msg' }, [bi(item.title)]));
        wrap.appendChild(drawCaseSvg(item));

        wrap.appendChild(h('div', { class: 's5ns-row' }, [
          h('button', {
            type: 'button', class: 's5ns-btn', 'data-role': 'clue-btn',
            onclick: function () { state.showClue = !state.showClue; render(); }
          }, [bi(q('Chất ban đầu còn không?', 'Is the original substance still there?'))])
        ]));

        if (state.showClue) {
          wrap.appendChild(h('div', { class: 's5ns-msg' }, [bi(item.clue)]));
        }

        wrap.appendChild(h('div', { class: 's5ns-row' }, [
          h('button', {
            type: 'button', class: 's5ns-btn same', 'data-role': 'pick-same',
            onclick: function () {
              var res = check(item.id, 'same');
              state.msg = res.msg; state.msgOk = res.ok;
              if (res.ok) {
                state.solved[item.id] = item.kind;
                checkDone();
              }
              render();
            }
          }, [bi(q('Vẫn là chất cũ', 'Still the same substance'))]),
          h('button', {
            type: 'button', class: 's5ns-btn new', 'data-role': 'pick-new',
            onclick: function () {
              var res = check(item.id, 'new');
              state.msg = res.msg; state.msgOk = res.ok;
              if (res.ok) {
                state.solved[item.id] = item.kind;
                checkDone();
              }
              render();
            }
          }, [bi(q('Có chất mới', 'New substance formed'))])
        ]));

        if (state.msg) {
          wrap.appendChild(h('div', { class: 's5ns-msg ' + (state.msgOk ? 'ok' : 'err') }, [bi(state.msg)]));
        }
      } else {
        wrap.appendChild(h('div', { class: 's5ns-msg' }, [
          bi(q('Đoán trước: ba đinh sắt đặt chỗ khô (A), chỗ ẩm (B) và quét sơn rồi đặt chỗ ẩm (C). Sau nhiều ngày đinh nào gỉ nhiều nhất?',
               'Predict first: three nails placed dry (A), damp (B) and painted then damp (C). After many days, which rusts most?'))
        ]));
        wrap.appendChild(h('div', { class: 's5ns-row' }, [
          { id: 'A', label: q('Đinh A (chỗ khô)', 'Nail A (dry)') },
          { id: 'B', label: q('Đinh B (chỗ ẩm)', 'Nail B (damp)') },
          { id: 'C', label: q('Đinh C (sơn, chỗ ẩm)', 'Nail C (painted, damp)') }
        ].map(function (c) {
          return h('button', {
            type: 'button',
            class: 's5ns-btn' + (state.nailPick === c.id ? ' active' : ''),
            'data-role': 'nail-' + c.id,
            onclick: function () {
              state.nailPick = c.id;
              state.nailRevealed = true;
              if (ctx && ctx.done) ctx.done('t-rust-predict');
              render();
            }
          }, [bi(c.label)]);
        })));

        wrap.appendChild(drawNailsSvg(state.nailRevealed, state.days));

        if (state.nailRevealed) {
          wrap.appendChild(h('div', { class: 's5ns-row' }, [
            h('span', {}, [bi(q('Số ngày:', 'Days:'))])
          ].concat([0, 5, 10, 15, 20].map(function (d) {
            return h('button', {
              type: 'button',
              class: 's5ns-btn' + (state.days === d ? ' active' : ''),
              'data-role': 'day-' + d,
              onclick: function () { state.days = d; render(); }
            }, [String(d)]);
          }))));

          var right = state.nailPick === 'B';
          wrap.appendChild(h('div', { class: 's5ns-msg ' + (right ? 'ok' : 'err') }, [
            bi(right
              ? q('Đúng rồi! Đinh B ở chỗ ẩm không sơn gỉ nhiều nhất. Lớp sơn trên đinh C che nước và khí nên gỉ rất ít.',
                  'Right! Unpainted damp nail B rusts most. Paint on nail C blocks water and air.')
              : q('Xem hình sau nhiều ngày nhé: đinh B để chỗ ẩm không sơn gỉ nhiều nhất, còn chỗ khô và lớp sơn giúp hạn chế gỉ.',
                  'Check the picture: unpainted damp nail B rusts most; dryness and paint slow rusting.'))
          ]));
        }
        wrap.appendChild(h('div', { class: 's5ns-note' }, [
          bi(q('Lưu ý: hình đơn giản hoá, không phải số đo thật.', 'Note: simplified model, not real measurements.'))
        ]));
      }

      host.appendChild(wrap);
    }

    function checkDone() {
      if (!ctx || !ctx.done) return;
      var vals = Object.values(state.solved);
      if (vals.length >= 4 && vals.includes('same') && vals.includes('new')) {
        ctx.done('t-sort-4');
      }
      if (vals.length >= 8) {
        ctx.done('t-sort-all');
      }
    }

    render();
  }

  sortWidget.model = model;
  KL.registerWidget('s5-new-substance/sort', sortWidget);
})(typeof window !== 'undefined' ? window : globalThis);
