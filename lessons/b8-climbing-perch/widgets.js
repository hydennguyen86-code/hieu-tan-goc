/* Widget: b8-climbing-perch/lab — hai trò đoán trước về cá rô đồng lên bờ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', FISH = '#78716c', FISH_D = '#44403c', GILL = '#fca5a5',
    AIR = '#bae6fd', WATER = '#dbeafe', WATER_D = '#3b82f6', MUD = '#b45309', GRASS = '#22c55e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|m|lít|phút|lần|con)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|m|L|min|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }

  function fish(cx, cy, opts) {
    opts = opts || {};
    var sc = opts.sc || 1;
    var rx = Math.round(32 * sc), ry = Math.round(14 * sc);
    var body = opts.pale ? '#cbd5e1' : FISH;
    var s = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + body + '" stroke="' + FISH_D + '" stroke-width="1.6"/>';
    s += path('M' + (cx - rx) + ',' + cy + ' L' + (cx - rx - Math.round(14 * sc)) + ',' + (cy - Math.round(11 * sc)) +
      ' Q' + (cx - rx - Math.round(18 * sc)) + ',' + cy + ' ' + (cx - rx - Math.round(14 * sc)) + ',' + (cy + Math.round(11 * sc)) + ' Z', FISH_D, 1.5, body);
    s += path('M' + (cx - Math.round(16 * sc)) + ',' + (cy - ry) + ' L' + (cx - Math.round(8 * sc)) + ',' + (cy - ry - Math.round(6 * sc)) +
      ' L' + cx + ',' + (cy - ry) + ' L' + (cx + Math.round(8 * sc)) + ',' + (cy - ry - Math.round(5 * sc)) + ' L' + (cx + Math.round(14 * sc)) + ',' + (cy - ry), FISH_D, 1.4);
    s += '<circle cx="' + (cx + Math.round(20 * sc)) + '" cy="' + (cy - Math.round(3 * sc)) + '" r="' + (2.5 * sc).toFixed(1) + '" fill="' + INK + '"/>';
    s += path('M' + (cx + Math.round(11 * sc)) + ',' + (cy - Math.round(7 * sc)) + ' Q' + (cx + Math.round(8 * sc)) + ',' + cy + ' ' + (cx + Math.round(11 * sc)) + ',' + (cy + Math.round(7 * sc)), FISH_D, 1.4);
    if (opts.spines !== false) {
      s += path('M' + (cx + Math.round(9 * sc)) + ',' + (cy + Math.round(3 * sc)) + ' L' + (cx + Math.round(5 * sc)) + ',' + (cy + Math.round(7 * sc)) +
        ' M' + (cx + Math.round(11 * sc)) + ',' + (cy + Math.round(6 * sc)) + ' L' + (cx + Math.round(7 * sc)) + ',' + (cy + Math.round(10 * sc)), FISH_D, 1.5);
    }
    if (opts.organs) {
      s += '<ellipse cx="' + (cx + Math.round(10 * sc)) + '" cy="' + (cy - Math.round(4 * sc)) + '" rx="' + Math.round(7 * sc) + '" ry="' + Math.round(4 * sc) + '" fill="' + AIR + '" stroke="' + BLUE + '" stroke-width="1.2"/>';
      s += '<ellipse cx="' + (cx + Math.round(10 * sc)) + '" cy="' + (cy + Math.round(4 * sc)) + '" rx="' + Math.round(6 * sc) + '" ry="' + Math.round(4 * sc) + '" fill="' + GILL + '" stroke="' + RED + '" stroke-width="1.1"/>';
    }
    return s;
  }

  function tank(opts) {
    opts = opts || {};
    var rim = opts.rim || LINE;
    var wFill = opts.dirty ? '#fde68a' : WATER;
    var s = rect(80, 42, 240, 124, '#ffffff', rim, 2.2, 8);
    s += rect(82, 74, 236, 90, wFill, 'none', 0, 4);
    s += path('M82,74 H318', WATER_D, 2);
    if (opts.leaves) {
      s += '<ellipse cx="136" cy="148" rx="18" ry="6" fill="#a16207"/><ellipse cx="264" cy="150" rx="20" ry="6" fill="#92400e"/>';
    }
    if (opts.o2) {
      [[116, 94], [126, 94], [274, 98], [284, 98], [156, 138], [166, 138]].forEach(function (p) {
        s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" fill="' + BLUE + '"/>';
      });
    }
    if (opts.aerator) {
      s += rect(278, 128, 22, 26, '#94a3b8', LINE, 1.4, 4);
      s += '<circle cx="288" cy="116" r="4" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1.3"/>' +
        '<circle cx="284" cy="100" r="3.5" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1.3"/>' +
        '<circle cx="292" cy="86" r="3" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1.3"/>';
    }
    if (opts.photo) {
      s += rect(332, 84, 48, 42, '#f8fafc', LINE, 1.5, 4) + fish(356, 105, { sc: 0.42 });
    }
    if (opts.crowd) {
      s += fish(136, 102, { sc: 0.55 }) + fish(156, 136, { sc: 0.55 }) + fish(210, 142, { sc: 0.55 }) +
        fish(264, 104, { sc: 0.55 }) + fish(256, 138, { sc: 0.55 });
    }
    s += fish(200, 118, { sc: 0.9 });
    return s;
  }

  function badge(ans) {
    var col = ans === 0 ? RED : (ans === 2 ? BLUE : SLATE);
    var vi = ans === 0 ? 'nhiều hơn' : (ans === 2 ? 'ít hơn' : 'vẫn thế');
    var en = ans === 0 ? 'more often' : (ans === 2 ? 'less often' : 'same rate');
    return '<g class="found">' + rect(100, 194, 200, 54, '#ffffff', col, 2.2, 10) + lab(200, 216, vi, en, col, 22) + '</g>';
  }

  function clueMark(ans) {
    var ch = ['A', 'B', 'C'][ans];
    return '<g class="found">' + rect(340, 12, 52, 52, '#dcfce7', GREEN, 2.2, 10) + same(366, 36, ch, GREEN, 24) + '</g>';
  }

  var G1 = [
    {
      id: 'g1-1', answer: 0,
      ask: q('Giả sử thả lá mục vào chậu mẫu rồi để nước hôi mấy ngày.', 'Suppose decaying leaves sit in the baseline tank for days.'),
      why: q('Giả sử còn 4 phút ngoi một lần: lá mục làm cạn oxygen tan nên cá ngoi nhiều hơn.', 'Suppose gulping every 4 min: rotting leaves lower dissolved oxygen so it surfaces more.'),
      draw: function (rev) { return tank({ dirty: true, leaves: true }) + (rev ? badge(0) : lab(200, 212, 'lá mục, nước hôi', 'rotting leaves, foul', RED, 22)); }
    },
    {
      id: 'g1-2', answer: 2,
      ask: q('Giả sử thay hết nước chậu mẫu bằng nước mới có nhiều oxygen tan.', 'Suppose the baseline water is replaced with fresh oxygen-rich water.'),
      why: q('Giả sử giãn ra 18 phút một lần: mang lấy được nhiều oxygen hơn nên ít ngoi.', 'Suppose every 18 min: gills absorb more dissolved oxygen so it gulps air less.'),
      draw: function (rev) { return tank({ o2: true }) + (rev ? badge(2) : lab(200, 212, 'nước mới giàu khí', 'fresh oxygen-rich water', BLUE, 22)); }
    },
    {
      id: 'g1-3', answer: 2,
      ask: q('Giả sử gắn thêm máy sục khí chạy đều trong chậu mẫu.', 'Suppose an air bubbler runs steadily in the baseline tank.'),
      why: q('Giả sử giãn ra 20 phút một lần: sục khí tăng oxygen tan trong nước.', 'Suppose every 20 min: bubbling raises dissolved oxygen in the water.'),
      draw: function (rev) { return tank({ o2: true, aerator: true }) + (rev ? badge(2) : lab(200, 212, 'máy sục khí chạy đều', 'steady air bubbler', BLUE, 22)); }
    },
    {
      id: 'g1-4', answer: 1,
      ask: q('Giả sử đổi sang cái chậu cùng cỡ nhưng vỏ ngoài màu đỏ.', 'Suppose the same-sized tank is swapped for a red one.'),
      why: q('Giả sử vẫn khoảng 10 phút một lần: màu chậu không đổi lượng oxygen trong nước.', 'Suppose still about every 10 min: tank colour does not change water oxygen.'),
      draw: function (rev) { return tank({ rim: RED }) + (rev ? badge(1) : lab(200, 212, 'đổi màu cái chậu', 'change tank colour', SLATE, 22)); }
    },
    {
      id: 'g1-5', answer: 1,
      ask: q('Giả sử đặt thêm tấm ảnh con cá bên ngoài thành chậu mẫu.', 'Suppose a fish photo is placed outside the baseline tank.'),
      why: q('Giả sử vẫn khoảng 10 phút một lần: tấm ảnh bên ngoài không đổi oxygen nước.', 'Suppose still about every 10 min: an outside photo does not change oxygen.'),
      draw: function (rev) { return tank({ photo: true }) + (rev ? badge(1) : lab(200, 212, 'tấm ảnh bên ngoài', 'photo outside tank', SLATE, 22)); }
    },
    {
      id: 'g1-6', answer: 0,
      ask: q('Giả sử nhốt chung thêm năm con cá rô nữa vào chậu mẫu.', 'Suppose five more climbing perch are added to the baseline tank.'),
      why: q('Giả sử còn 5 phút một lần: nhiều cá cùng thở làm oxygen tan cạn nhanh hơn.', 'Suppose every 5 min: more fish sharing water use up dissolved oxygen faster.'),
      draw: function (rev) { return tank({ crowd: true }) + (rev ? badge(0) : lab(200, 212, 'thêm năm con nữa', 'five more fish added', RED, 22)); }
    }
  ];

  var G2 = [
    {
      id: 'g2-1', answer: 1,
      ask: q('Nhìn kĩ khoang trên mang thấy nhiều nếp mỏng đỏ hồng.', 'Looking inside the cavity above the gills shows thin pink-red folds.'),
      opts: [
        q('A · Khoang đó chứa xương cứng để đỡ vây lưng', 'A · That cavity holds stiff bone to support the dorsal fin'),
        q('B · Có nhiều mạch máu để oxygen từ khí thấm vào', 'B · Rich blood vessels let oxygen from air pass into blood'),
        q('C · Khoang đó chỉ dùng để chứa nước ngọt dự trữ', 'C · That cavity only stores fresh drinking water')
      ],
      why: q('Màu đỏ hồng đến từ dày đặc mạch máu giúp oxygen trong không khí thấm vào máu.', 'The pink-red colour comes from dense blood vessels taking oxygen from air.'),
      draw: function (rev) {
        return fish(190, 114, { sc: 1.5, organs: true }) +
          lab(200, 206, 'nếp mỏng đỏ hồng', 'thin pink-red folds', RED, 22) + (rev ? clueMark(1) : '');
      }
    },
    {
      id: 'g2-2', answer: 2,
      ask: q('Sau cơn mưa thấy vệt trườn nối từ vũng cạn sang con mương.', 'After rain, a slither trail runs from a shallow puddle to a ditch.'),
      opts: [
        q('A · Mương cạn nước nên cá bò ngược lên vũng nhỏ', 'A · The ditch dried up so fish crawled to the puddle'),
        q('B · Nước mưa chảy thành dòng để lại vệt ấy trên đất', 'B · Running rainwater left that trail on the ground'),
        q('C · Cá đã rời vũng cạn đi tìm chỗ nước mới', 'C · The fish left the drying puddle to find new water')
      ],
      why: q('Khi vũng sắp cạn sau mưa, cá rô trườn trên đất ướt để tìm tới chỗ nước mới.', 'When a puddle shrinks, climbing perch crawl across wet ground to new water.'),
      draw: function (rev) {
        return '<ellipse cx="78" cy="116" rx="44" ry="20" fill="' + WATER + '" stroke="' + WATER_D + '" stroke-width="1.6"/>' +
          rect(286, 76, 84, 80, WATER, WATER_D, 1.6, 8) +
          path('M124,116 Q164,96 204,116 Q244,136 282,116', MUD, 3.2, 'none', ' stroke-dasharray="6,4"') +
          lab(200, 206, 'vũng cạn -> mương', 'puddle -> ditch', BLUE, 22) + (rev ? clueMark(2) : '');
      }
    },
    {
      id: 'g2-3', answer: 2,
      ask: q('Cá bò trên bãi cỏ đứng thẳng hơn, còn trên bùn trơn hay ngã nghiêng.', 'The fish stays upright better on grass, yet tips over on slick mud.'),
      opts: [
        q('A · Bùn trơn không có oxygen nên cá yếu đi ngay', 'A · Slick mud has no oxygen so the fish weakens instantly'),
        q('B · Cỏ mát hơn bùn nên cá khoẻ và đứng thẳng', 'B · Grass is cooler than mud, so the fish is stronger and upright'),
        q('C · Ngọn cỏ đỡ hai bên thân giúp cá giữ thẳng', 'C · Grass blades prop both sides so it stays upright')
      ],
      why: q('Các ngọn cỏ hai bên đỡ thân cá dựng đứng, còn mặt bùn trơn không có điểm tựa ngang.', 'Grass blades support both sides of the body, while slick mud gives no side prop.'),
      draw: function (rev) {
        return rect(24, 128, 152, 24, '#dcfce7', GRASS, 1.4, 4) +
          path('M56,128 L52,102 M88,128 L86,98 M124,128 L128,100 M152,128 L156,104', GREEN, 2.2) +
          fish(100, 114, { sc: 0.72 }) +
          rect(224, 128, 152, 24, '#fde68a', MUD, 1.4, 4) +
          '<g transform="rotate(24 300 118)">' + fish(300, 118, { sc: 0.72 }) + '</g>' +
          lab(100, 198, 'cỏ: thẳng', 'grass: up', GREEN, 22) +
          lab(300, 198, 'bùn: nghiêng', 'mud: tilts', RED, 22) + (rev ? clueMark(2) : '');
      }
    },
    {
      id: 'g2-4', answer: 0,
      ask: q('Đặt cá rô vào nước đã đun sôi để nguội thì nó ngoi lên liền liền.', 'Placed in boiled-then-cooled water, the fish gulps air repeatedly.'),
      opts: [
        q('A · Nước đun sôi để nguội có rất ít oxygen tan', 'A · Boiled-and-cooled water holds very little dissolved oxygen'),
        q('B · Nước đun sôi có mùi lạ nên cá ngoi lên tránh', 'B · Boiled water smells odd, so the fish comes up to avoid it'),
        q('C · Nước đun sôi có quá nhiều oxygen nên cá ngộp', 'C · Boiled water holds too much oxygen for the fish')
      ],
      why: q('Đun sôi đuổi hết khí tan; ít oxygen trong nước nên cá phải ngoi lên đớp khí liên tục.', 'Boiling drives out dissolved gas, so the fish must surface repeatedly for air.'),
      draw: function (rev) {
        return tank({}) + S.arrow(200, 102, 200, 56, RED, 3.2) +
          lab(200, 210, 'nước đun sôi để nguội', 'boiled-cooled water', RED, 22) + (rev ? clueMark(0) : '');
      }
    },
    {
      id: 'g2-5', answer: 0,
      ask: q('Mép nắp mang con cá sần sùi, cào nhẹ vào lưới nghe rẹt rẹt.', 'The gill-cover edge feels jagged and scrapes audibly on a net.'),
      opts: [
        q('A · Ở đó có gai cứng giúp cá tì xuống làm điểm bám', 'A · Stiff spines there dig in to anchor the body'),
        q('B · Nắp mang bị mẻ do cá mới húc vào đá cuội', 'B · The gill cover chipped after bumping pebbles'),
        q('C · Nắp mang khô quá nên bong thành từng vảy nhỏ', 'C · The gill cover got too dry and flaked into tiny scales')
      ],
      why: q('Mép nắp mang có gai cứng giúp cá tì vào đất ướt làm điểm bám khi quẫy đuôi đẩy tới.', 'Stiff gill-cover spines dig into wet ground as anchors while the tail pushes forward.'),
      draw: function (rev) {
        return fish(190, 114, { sc: 1.55 }) +
          '<circle cx="204" cy="124" r="18" fill="none" stroke="' + RED + '" stroke-width="2.2" stroke-dasharray="4,3"/>' +
          lab(200, 206, 'mép nắp mang có gai', 'spiny gill-cover edge', RED, 22) + (rev ? clueMark(0) : '');
      }
    },
    {
      id: 'g2-6', answer: 1,
      ask: q('Cá mè để ngoài nước cùng lúc thì đuối trước cá rô rất xa.', 'Left out of water together, a carp weakens far sooner than climbing perch.'),
      opts: [
        q('A · Cá mè nặng cân hơn nên luôn cần nhiều nước hơn', 'A · Carp is heavier so it always needs more water'),
        q('B · Cá mè không có khoang lấy khí trên mang như cá rô', 'B · Carp lacks the air-breathing cavity above its gills'),
        q('C · Cá mè vảy mỏng nên bị nắng làm nóng nhanh hơn', 'C · Carp has thin scales, so the sun heats it faster')
      ],
      why: q('Cá mè chỉ có mang lấy oxygen tan trong nước, còn cá rô có thêm khoang lấy khí trên mang.', 'Carp relies only on gills in water, whereas climbing perch also has an air cavity.'),
      draw: function (rev) {
        return fish(104, 114, { sc: 0.9, pale: true, spines: false }) +
          fish(296, 114, { sc: 0.9, organs: true }) +
          lab(104, 184, 'cá mè: đuối', 'carp: weak', RED, 22) +
          lab(296, 184, 'cá rô: khoẻ', 'perch: active', GREEN, 22) + (rev ? clueMark(1) : '');
      }
    }
  ];

  var G1_OPTS = [q('Nhiều hơn', 'More often'), q('Gần như vẫn thế', 'About the same'), q('Ít hơn', 'Less often')];
  G1.forEach(function (c) { c.opts = G1_OPTS; });

  var GAMES = [
    {
      id: 'change', task: 'b8cb-t1',
      name: q('Cá ngoi lên đớp khí nhiều hơn hay ít hơn?', 'Does the fish gulp air more or less often?'),
      rule: q('Mỗi ca đổi một thứ so với chậu mẫu giả sử: 1 cá rô, 10 lít nước 25 °C, 10 phút ngoi một lần. Đoán số lần ngoi.',
        'Each case changes one thing from an assumed tank: 1 perch, 10 L water at 25 °C, gulping every 10 min. Predict rate.'),
      cases: G1
    },
    {
      id: 'clue', task: 'b8cb-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Quan sát dấu hiệu ở cá rô đồng rồi chọn ý A, B hay C đúng nhất.',
        'Look at the climbing perch clue and choose the best option A, B or C.'),
      cases: G2
    }
  ];
  var NEED = 4;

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

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-climbing-perch-w', '.b8cb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8cb .wk-seg{flex-wrap:wrap}.b8cb .wk-seg button{min-height:46px;min-width:48px}.b8cb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8cb'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình chậu cá rô đồng giả sử hoặc dấu hiệu thực tế cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed climbing perch tank or real clue picture for the chosen case. Result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = ['I', 'II', 'III', 'IV', 'V', 'VI'][i] + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = now().draw(!!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-climbing-perch/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
