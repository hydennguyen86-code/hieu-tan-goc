/* Interactive lab for b8-millipede:
 *   Game 1 — Do the fallen leaves rot faster or slower? (6 cases, [1, 0, 0, 2, 2, 1])
 *   Game 2 — What does this clue say? (6 cases, [0, 1, 1, 2, 2, 0])
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    SLATE = '#64748b', LINE = '#334155', BROWN = '#78350f', DARK_B = '#451a03',
    SOIL = '#d6b28d', LEAF = '#a16207', AMBER = '#f59e0b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function rect(x, y, w, h0, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* Cylindrical dark-brown segmented millipede: 2 short leg pairs per segment underneath, round head + 2 short antennae */
  function millipede(x, y, segs, scale) {
    segs = segs || 6;
    scale = scale || 1;
    var r = 6 * scale, step = 9 * scale, s = '';
    for (var i = 0; i < segs; i++) {
      var cx = x + i * step;
      s += '<ellipse cx="' + cx + '" cy="' + y + '" rx="' + (r * 0.85) + '" ry="' + r + '" fill="' + DARK_B + '" stroke="' + BROWN + '" stroke-width="1.2"/>';
      /* two short leg pairs under each segment */
      s += path('M' + (cx - 2 * scale) + ',' + (y + r - 1) + ' L' + (cx - 3 * scale) + ',' + (y + r + 5 * scale) +
        ' M' + (cx + 2 * scale) + ',' + (y + r - 1) + ' L' + (cx + 3 * scale) + ',' + (y + r + 5 * scale), DARK_B, 1.4);
    }
    var hx = x + segs * step - 1 * scale;
    s += '<circle cx="' + hx + '" cy="' + y + '" r="' + (r * 0.9) + '" fill="' + DARK_B + '"/>';
    s += path('M' + (hx + r * 0.6) + ',' + (y - 3 * scale) + ' L' + (hx + r * 1.5) + ',' + (y - 7 * scale) +
      ' M' + (hx + r * 0.7) + ',' + (y + 1 * scale) + ' L' + (hx + r * 1.6) + ',' + (y + 3 * scale), DARK_B, 1.4);
    return s;
  }

  /* Litter box scene for Game 1 */
  function litterBox(x, y, opts) {
    opts = opts || {};
    var bg = opts.sun ? '#fef9c3' : '#f8fafc';
    var s = rect(x, y, 168, 126, bg, LINE, 1.5, 8);
    /* soil strip at bottom */
    s += rect(x + 12, y + 92, 144, 24, SOIL, BROWN, 1.4, 4);
    /* dead leaves pile */
    var leafCount = opts.fewer ? 2 : 4;
    for (var i = 0; i < leafCount; i++) {
      var lx = x + 36 + i * 28, ly = y + 84 - (i % 2) * 8;
      s += '<ellipse cx="' + lx + '" cy="' + ly + '" rx="16" ry="7" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.3"/>';
    }
    if (opts.moreMillipedes) {
      s += millipede(x + 24, y + 66, 5, 0.75);
      s += millipede(x + 86, y + 62, 5, 0.75);
      s += millipede(x + 54, y + 82, 5, 0.75);
    } else if (!opts.fineMesh) {
      s += millipede(x + 54, y + 70, 5, 0.8);
    }
    if (opts.sign) {
      s += rect(x + 124, y + 26, 28, 18, '#e2e8f0', LINE, 1.4, 2);
      s += path('M' + (x + 138) + ',' + (y + 44) + ' V' + (y + 92), BROWN, 2.2);
    }
    if (opts.water) {
      [[42, 30], [72, 24], [104, 32], [130, 26]].forEach(function (pt) {
        s += '<circle cx="' + (x + pt[0]) + '" cy="' + (y + pt[1]) + '" r="3.5" fill="' + BLUE + '"/>';
      });
    }
    if (opts.sun) {
      s += '<circle cx="' + (x + 140) + '" cy="' + (y + 24) + '" r="10" fill="' + AMBER + '"/>';
      s += S.arrow(x + 126, y + 34, x + 98, y + 54, AMBER, 2.4);
    }
    if (opts.fineMesh) {
      s += rect(x + 24, y + 52, 120, 44, 'none', SLATE, 1.8, 4);
      for (var gx = 36; gx < 140; gx += 12) {
        s += path('M' + (x + gx) + ',' + (y + 52) + ' V' + (y + 96), SLATE, 1);
      }
      s += millipede(x + 22, y + 34, 4, 0.7);
    }
    if (opts.broom) {
      s += path('M' + (x + 140) + ',' + (y + 18) + ' L' + (x + 124) + ',' + (y + 72), BROWN, 2.4);
      s += '<polygon points="' + (x + 114) + ',' + (y + 90) + ' ' + (x + 134) + ',' + (y + 90) + ' ' + (x + 126) + ',' + (y + 70) + '" fill="#eab308" stroke="' + BROWN + '" stroke-width="1.4"/>';
    }
    return s;
  }

  function clueScene(kind) {
    var s = rect(108, 14, 184, 126, '#f8fafc', LINE, 1.5, 8);
    if (kind === 'holes') {
      s += '<ellipse cx="200" cy="76" rx="58" ry="30" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="2"/>';
      s += path('M146,76 H254 M176,76 L190,56 M206,76 L220,56 M180,76 L194,96 M212,76 L226,96', DARK_B, 1.6);
      [[174, 68], [202, 66], [228, 72], [188, 86], [218, 86]].forEach(function (pt) {
        s += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="5" fill="#f8fafc"/>';
      });
    } else if (kind === 'pellets') {
      s += rect(126, 92, 148, 30, SOIL, BROWN, 1.4, 4);
      [[154, 86], [170, 82], [186, 88], [204, 84], [222, 86], [238, 82], [194, 76], [214, 76]].forEach(function (pt) {
        s += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="4.5" fill="' + DARK_B + '"/>';
      });
    } else if (kind === 'coil') {
      /* coiled millipede spiral using concentric rings */
      s += '<circle cx="200" cy="76" r="28" fill="none" stroke="' + DARK_B + '" stroke-width="6"/>';
      s += '<circle cx="200" cy="76" r="19" fill="none" stroke="' + DARK_B + '" stroke-width="5.5"/>';
      s += '<circle cx="200" cy="76" r="10" fill="none" stroke="' + DARK_B + '" stroke-width="5"/>';
      s += '<circle cx="200" cy="76" r="3.5" fill="' + DARK_B + '"/>';
    } else if (kind === 'legs') {
      s += millipede(144, 74, 7, 1.35);
    } else if (kind === 'fungi') {
      s += '<ellipse cx="200" cy="82" rx="58" ry="26" fill="' + BROWN + '" stroke="' + DARK_B + '" stroke-width="1.8"/>';
      s += path('M162,78 Q182,66 200,78 Q218,90 238,76 M174,88 Q196,76 226,88 M188,68 L206,92', '#f8fafc', 2.2);
    } else if (kind === 'shade') {
      /* sunny top vs damp underside */
      s += '<circle cx="136" cy="32" r="9" fill="' + AMBER + '"/>';
      s += rect(126, 62, 148, 22, '#fde68a', BROWN, 1.4, 4);
      s += rect(126, 84, 148, 40, '#a8a29e', LINE, 1.4, 4);
      s += millipede(162, 104, 6, 0.9);
    }
    return s;
  }

  var G1_OPTS = [
    q('Mục nhanh hơn', 'Rots faster'),
    q('Gần như vẫn thế', 'About the same'),
    q('Mục chậm hơn', 'Rots slower')
  ];
  var G1_BADGE = [
    q('nhanh hơn', 'faster'),
    q('vẫn thế', 'same'),
    q('chậm hơn', 'slower')
  ];
  var G1_COL = [GREEN, BLUE, RED];

  function g1Draw(opts, after, ans) {
    var s = litterBox(16, 16, {}) + litterBox(216, 16, opts);
    s += lab(100, 168, 'ô mẫu', 'sample', SLATE, 22);
    if (!after) {
      s += lab(300, 168, 'đổi 1 thứ: ?', '1 change: ?', RED, 22);
    } else {
      s += '<g class="found">' +
        '<g class="badge" data-ans="' + ans + '">' +
        lab(300, 168, G1_BADGE[ans].vi, G1_BADGE[ans].en, G1_COL[ans], 22) +
        '</g></g>';
    }
    return s;
  }

  function g2Draw(kind, labelVi, labelEn, after, ans) {
    var s = clueScene(kind);
    if (!after) {
      s += lab(200, 172, labelVi, labelEn, INK, 22);
    } else {
      s += '<g class="found">' +
        same(200, 172, 'ABC'[ans], GREEN, 24) +
        '</g>';
    }
    return s;
  }

  var GAMES = [
    {
      name: q('Lá mục nhanh hơn hay chậm hơn?', 'Do the leaves rot faster or slower?'),
      task: 'b8vd-t1',
      cases: [
        {
          id: 'garden-sign',
          label: q('Cắm bảng tên', 'Add garden sign'),
          prompt: q('Giả sử cắm thêm bảng tên khu vườn bên cạnh đống lá ẩm. Đống lá mục thế nào?', 'Suppose a garden sign is placed beside the damp leaf pile. How do the leaves rot?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Bảng tên không đổi độ ẩm, cuốn chiếu hay nấm, vi khuẩn nên tốc độ lá mục gần như vẫn thế.', 'A sign changes neither moisture, millipedes, nor microbes, so leaf decay stays about the same.'),
          draw: function (after) { return g1Draw({ sign: true }, after, 1); }
        },
        {
          id: 'light-water',
          label: q('Tưới nhẹ giữ ẩm', 'Light watering'),
          prompt: q('Giả sử tưới nước nhẹ giữ đống lá luôn ẩm thay vì để khô. Đống lá mục thế nào?', 'Suppose the leaves are lightly watered to stay damp instead of drying out. How do they rot?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Độ ẩm giúp lá mềm ra để cuốn chiếu gặm dễ hơn và giúp nấm, vi khuẩn hoạt động mạnh hơn.', 'Moisture softens leaves for millipedes and helps fungi and bacteria grow faster.'),
          draw: function (after) { return g1Draw({ water: true, fewer: after }, after, 0); }
        },
        {
          id: 'triple-millipedes',
          label: q('Cuốn chiếu gấp 3', '3x millipedes'),
          prompt: q('Giả sử số cuốn chiếu dưới đống lá ẩm nhiều gấp 3 lần. Đống lá mục thế nào?', 'Suppose three times as many millipedes live under the damp leaves. How do they rot?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Nhiều cuốn chiếu hơn thì mỗi ngày có nhiều lá bị gặm hơn, nên đống lá vơi nhanh hơn.', 'With more millipedes, more leaf is chewed each day, so the pile shrinks faster.'),
          draw: function (after) { return g1Draw({ moreMillipedes: true, fewer: after }, after, 0); }
        },
        {
          id: 'hot-sun',
          label: q('Dời ra nắng gắt', 'Move to hot sun'),
          prompt: q('Giả sử dời cả đống lá ra giữa sân nắng gắt làm lá khô cong. Đống lá mục thế nào?', 'Suppose the leaf pile is moved into hot sun until the leaves dry crisp. How do they rot?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Nắng gắt làm mất độ ẩm: cuốn chiếu bỏ đi, còn nấm và vi khuẩn hoạt động rất chậm.', 'Hot sun removes moisture: millipedes leave, and fungi and bacteria slow right down.'),
          draw: function (after) { return g1Draw({ sun: true }, after, 2); }
        },
        {
          id: 'fine-mesh',
          label: q('Lưới mịn chắn', 'Fine mesh bag'),
          prompt: q('Giả sử bọc đống lá bằng lưới lỗ rất nhỏ để nước qua được nhưng cuốn chiếu không chui vào. Lá mục thế nào?', 'Suppose fine mesh lets water through but blocks millipedes from reaching the leaves. How do they rot?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Không có con nào chui vào gặm, lá còn nguyên tấm lâu hơn nên đống lá vơi chậm hơn.', 'Nothing gets in to chew, so leaves stay whole for longer and the pile shrinks more slowly.'),
          draw: function (after) { return g1Draw({ fineMesh: true }, after, 2); }
        },
        {
          id: 'new-broom',
          label: q('Đổi cây chổi mới', 'Swap broom'),
          prompt: q('Giả sử bác bảo vệ đổi sang một cây chổi mới nhưng để nguyên đống lá ẩm dưới gốc cây. Lá mục thế nào?', 'Suppose the caretaker buys a new broom while leaving the damp leaf pile untouched. How do the leaves rot?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Đống lá và sinh vật dưới gốc cây không hề thay đổi nên tốc độ lá mục vẫn như cũ.', 'The leaf pile and organisms beneath the tree are unchanged, so decay stays the same.'),
          draw: function (after) { return g1Draw({ broom: true }, after, 1); }
        }
      ]
    },
    {
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      task: 'b8vd-t2',
      cases: [
        {
          id: 'leaf-holes',
          label: q('Lá thủng còn gân', 'Veins left intact'),
          prompt: q('Lá ẩm dưới gốc cây bị thủng nhiều lỗ nhỏ, chỉ còn trơ lại khung gân cứng. Dấu này nói gì?', 'A damp leaf under a tree has many tiny holes with only tough veins left. What does this clue say?'),
          opts: [
            q('A. Có động vật nhỏ đã gặm phần thịt lá mềm', 'A. Small animals chewed the soft leaf blade'),
            q('B. Nước mưa đập mạnh làm rách đều thịt lá', 'B. Raindrops punched neat holes in the leaf'),
            q('C. Ánh nắng xuyên qua làm cháy từng đốm tròn', 'C. Sunlight burned neat round dots through it')
          ],
          answer: 0,
          why: q('Cuốn chiếu và động vật nhỏ dưới thảm lá thường gặm phần thịt lá mềm, chừa lại gân cứng.', 'Millipedes and tiny litter animals chew soft leaf tissue and leave tough veins behind.'),
          draw: function (after) { return g2Draw('holes', 'lá thủng, còn khung gân', 'holes, veins remain', after, 0); }
        },
        {
          id: 'pellets',
          label: q('Hạt nâu tròn nhỏ', 'Tiny brown pellets'),
          prompt: q('Dưới lớp lá mục có nhiều hạt nhỏ màu nâu hình tròn nằm rải rác. Dấu này nói gì?', 'Scattered tiny round brown pellets sit under the rotting leaves. What does this clue say?'),
          opts: [
            q('A. Đó là hạt giống của cây vừa rụng xuống', 'A. Those are seeds that just fell from trees'),
            q('B. Đó là phân cuốn chiếu từ vụn lá đã gặm', 'B. Those are millipede droppings from leaf bits'),
            q('C. Đó là sỏi đá do nước mưa cuốn tới đây', 'C. Those are tiny pebbles washed in by rain')
          ],
          answer: 1,
          why: q('Cuốn chiếu chỉ giữ lại phần nhỏ thức ăn, phần lớn vụn lá đi ra ngoài thành viên phân nâu nhỏ.', 'Millipedes retain only a small fraction of eaten leaves; most exits as tiny brown pellets.'),
          draw: function (after) { return g2Draw('pellets', 'nhiều hạt nâu tròn nhỏ', 'tiny round brown pellets', after, 1); }
        },
        {
          id: 'coil-up',
          label: q('Cuộn tròn như ốc', 'Coils into spiral'),
          prompt: q('Vừa lật chiếc lá lên, con cuốn chiếu lập tức cuộn tròn lại như hình xoắn ốc. Dấu này nói gì?', 'As soon as a leaf is lifted, the millipede curls into a tight spiral. What does this clue say?'),
          opts: [
            q('A. Nó đang chuẩn bị nhảy bật lên cắn người', 'A. It is coiling up to leap and bite'),
            q('B. Nó đang tự vệ, che phần bụng và chân mềm', 'B. It is defending itself, hiding soft underside'),
            q('C. Nó bị gãy lưng nên không thể duỗi thẳng ra', 'C. Its back is broken so it cannot uncurl')
          ],
          answer: 1,
          why: q('Cuộn tròn đưa lớp vỏ cứng ra ngoài giúp cuốn chiếu che phần bụng và chân khi thấy động.', 'Curling puts its hard shell outward to protect its soft underside and legs when disturbed.'),
          draw: function (after) { return g2Draw('coil', 'đụng nhẹ: cuộn xoắn ốc', 'disturbed: curls tight', after, 1); }
        },
        {
          id: 'two-leg-pairs',
          label: q('Hai đôi chân mỗi đốt', 'Two leg pairs/ring'),
          prompt: q('Con vật thân tròn, bò chậm, mỗi đốt thân có tới hai đôi chân ngắn ở phía dưới. Dấu này nói gì?', 'A round-bodied animal crawls slowly with two short pairs of legs under each segment. What is it?'),
          opts: [
            q('A. Đó là con rết, cần tránh vì hay cắn', 'A. That is a centipede, which can bite'),
            q('B. Đó là con sâu bướm đang đi tìm lá non', 'B. That is a caterpillar hunting young leaves'),
            q('C. Đó là cuốn chiếu, không phải con rết', 'C. That is a millipede, not a centipede')
          ],
          answer: 2,
          why: q('Cuốn chiếu thân tròn, bò chậm, hai đôi chân mỗi đốt; rết thân dẹt, chạy nhanh, một đôi chân dài mỗi đốt.', 'Millipedes are round and slow with two leg pairs per segment; centipedes are flat and fast with one.'),
          draw: function (after) { return g2Draw('legs', 'thân tròn, 2 đôi chân/đốt', 'round, 2 leg pairs/ring', after, 2); }
        },
        {
          id: 'white-threads',
          label: q('Sợi trắng mịn', 'Fine white threads'),
          prompt: q('Trên mặt chiếc lá ẩm có nhiều sợi trắng mảnh như tơ lan kín mặt lá. Dấu này nói gì?', 'Fine white thread-like strands spread across a damp rotting leaf. What does this clue say?'),
          opts: [
            q('A. Nhện đã giăng tơ để bắt cuốn chiếu ăn', 'A. A spider spun a web to trap millipedes'),
            q('B. Bông gòn từ gió thổi vướng lên mặt lá', 'B. Cotton fluff blew onto the leaf surface'),
            q('C. Có nấm đang sống và bám trên chiếc lá ẩm', 'C. Fungi are growing on the damp leaf surface')
          ],
          answer: 2,
          why: q('Những sợi trắng mảnh đó là hệ sợi nấm mọc trên lá ẩm để phân giải chất hữu cơ.', 'Those fine white threads are fungal strands growing on damp leaves to break down organic matter.'),
          draw: function (after) { return g2Draw('fungi', 'sợi trắng mịn trên lá ẩm', 'white threads on damp leaf', after, 2); }
        },
        {
          id: 'under-leaves',
          label: q('Trốn dưới lớp lá', 'Under leaf layer'),
          prompt: q('Trên mặt nắng không thấy cuốn chiếu đâu, nhưng lật lớp lá ẩm bên dưới lại thấy. Dấu này nói gì?', 'No millipedes appear on the sunny top, yet lifting the damp leaves reveals them. What does this show?'),
          opts: [
            q('A. Cuốn chiếu tìm chỗ ẩm và tối để khỏi mất nước', 'A. Millipedes seek damp, dark spots to stay moist'),
            q('B. Cuốn chiếu sợ gió thổi bay khỏi khu vườn', 'B. Millipedes hide so breezes will not blow them away'),
            q('C. Cuốn chiếu chỉ thức dậy và bò vào ban ngày', 'C. Millipedes only wake up and crawl during daytime')
          ],
          answer: 0,
          why: q('Vỏ cuốn chiếu giữ nước kém nên chúng cần nơi ẩm, mát và tối dưới lớp lá để tránh khô.', 'Millipede shells lose water easily, so they stay in damp, cool, dark shelter under leaves.'),
          draw: function (after) { return g2Draw('shade', 'trên nắng: vắng; dưới: có', 'sunny top: none; under: yes', after, 0); }
        }
      ]
    }
  ];

  var NEED = 4;

  function marks(state) {
    var out = {};
    GAMES.forEach(function (g) {
      g.cases.forEach(function (c) {
        out[c.id] = state.ok[c.id] ? 'ok' : (state.lock[c.id] ? 'lock' : '');
      });
    });
    return out;
  }

  function mount(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var mode = 0, ci = 0;
    var ok = {}, lock = {}, shown = {}, doneSent = {};

    var modeRow = h('div', { 'class': 'wk-seg', role: 'group', 'data-role': 'mode' });
    var caseRow = h('div', { 'class': 'wk-seg', role: 'group', 'data-role': 'case' });
    var picBox = h('div', { 'class': 'kl-pic', 'data-role': 'picture' });
    var promptEl = h('p', { 'class': 'kl-prompt' });
    var pickRow = h('div', { 'class': 'wk-seg', role: 'group', 'data-role': 'pick' });
    var msgEl = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) }, bi(g.name));
      b.addEventListener('click', function () { mode = i; ci = 0; render(); });
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { ci = i; render(); });
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { onPick(i); });
      pickRow.appendChild(b);
      return b;
    });

    ui.clear(container);
    container.appendChild(modeRow);
    container.appendChild(caseRow);
    container.appendChild(picBox);
    container.appendChild(promptEl);
    container.appendChild(pickRow);
    container.appendChild(msgEl);

    var lastNote = null;

    function countOk(g) {
      return g.cases.filter(function (c) { return ok[c.id]; }).length;
    }

    function unlockOthers(g, keepId) {
      var unlocked = [];
      g.cases.forEach(function (c) {
        if (c.id !== keepId && lock[c.id]) {
          delete lock[c.id];
          delete shown[c.id];
          unlocked.push(c.label.vi);
        }
      });
      return unlocked;
    }

    function onPick(p) {
      var g = GAMES[mode], c = g.cases[ci], id = c.id;
      if (shown[id]) {
        lastNote = q(
          'Ca này đã hiện kết quả rồi; con sang ca khác trước nhé.',
          'This case already showed its result; try another case first.'
        );
        render();
        return;
      }
      shown[id] = true;
      var right = (p === c.answer);
      if (right) {
        ok[id] = true;
        delete lock[id];
        var reopened = unlockOthers(g, id);
        var n = countOk(g);
        if (n >= NEED && !doneSent[g.task]) {
          doneSent[g.task] = true;
          ctx.done(g.task);
        }
        var extraVi = reopened.length ? ' (Ca cũ đã mở lại.)' : '';
        var extraEn = reopened.length ? ' (Earlier locked cases reopened.)' : '';
        lastNote = q(
          c.why.vi + ' (' + n + '/' + NEED + ' ca đúng ngay lần đầu.)' + extraVi,
          c.why.en + ' (' + n + '/' + NEED + ' right on the first guess.)' + extraEn
        );
      } else {
        lock[id] = true;
        var allLocked = g.cases.every(function (x) { return ok[x.id] || lock[x.id]; });
        if (allLocked) {
          g.cases.forEach(function (x) {
            if (lock[x.id]) { delete lock[x.id]; delete shown[x.id]; }
          });
          lastNote = q(
            'Chưa khớp. ' + c.why.vi + ' Các ca chưa đạt đã mở lại, con bấm thử lại nhé.',
            'Not quite. ' + c.why.en + ' Locked cases have reopened; try again.'
          );
        } else {
          lastNote = q(
            'Chưa khớp. ' + c.why.vi + ' Ca này tạm khoá; sang ca khác rồi quay lại.',
            'Not quite. ' + c.why.en + ' This case is paused; try another case then come back.'
          );
        }
      }
      render();
    }

    function render() {
      var g = GAMES[mode], c = g.cases[ci];
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === mode ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        var cc = g.cases[i];
        ui.clear(b);
        b.appendChild(bi(cc.label));
        b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
        b.setAttribute('data-mark', ok[cc.id] ? 'ok' : (lock[cc.id] ? 'lock' : ''));
      });
      pickBtns.forEach(function (b, i) {
        ui.clear(b);
        b.appendChild(bi(c.opts[i]));
      });
      ui.clear(promptEl);
      promptEl.appendChild(bi(c.prompt));
      ui.clear(picBox);
      var svgStr = S.card(c.draw(!!shown[c.id]), 214);
      picBox.innerHTML = svgStr;
      ui.clear(msgEl);
      if (lastNote && shown[c.id]) {
        msgEl.appendChild(bi(lastNote));
      } else if (lastNote && /đã mở lại, con bấm/i.test(lastNote.vi)) {
        msgEl.appendChild(bi(lastNote));
      } else {
        msgEl.appendChild(bi(q(
          'Đoán trước rồi chọn một nút bên dưới để xem kết quả (' + countOk(g) + '/' + NEED + ').',
          'Make your guess below to see the result (' + countOk(g) + '/' + NEED + ').'
        )));
      }
    }

    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-millipede/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
