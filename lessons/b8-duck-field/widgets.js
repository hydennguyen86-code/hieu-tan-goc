/* Widget: b8-duck-field/lab — Phòng thử vịt chạy đồng / Duck-paddy lab
 * Hai trò đoán trước (mỗi trò 6 ca × 3 lựa chọn, cần 4 câu đúng ngay lần đầu):
 * 1) "Cỏ còn nhiều hay ít?" (mẫu giả sử: thả vịt 2 tuần mỗi ô còn 20 bụi cỏ): dãy đúng [1, 0, 0, 2, 2, 1]
 * 2) "Ai lo việc này?" (A con vịt, B cây lúa, C vi khuẩn trong bùn): dãy đúng [0, 2, 2, 1, 1, 0]
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    DUCK = '#fef08a', DUCK_S = '#ca8a04', BEAK = '#f97316',
    RICE = '#22c55e', WEED = '#166534', SNAIL = '#92400e',
    MUD = '#78350f', WATER = '#bae6fd', MURKY = '#9ca38c', MIN = '#9333ea';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (bụi|con|tuần|ngày|ô|khóm|m²|lần|lượt|câu|phút)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (clumps?|ducks?|weeks?|days?|plots?|m²|times?|trials?|cases?|min)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* ===== Shared SVG primitives ===== */
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') +
      '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'none') +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry +
      '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }
  function paddyBase(x, y, w, h, murky) {
    var waterH = Math.round(h * 0.45);
    return rect(x, y, w, waterH, murky ? MURKY : WATER, 'none', 0, 2) +
      rect(x, y + waterH, w, h - waterH, MUD, 'none', 0, 2);
  }
  function duck(cx, cy, scale) {
    var k = scale || 1;
    return ellipse(cx, cy, Math.round(16 * k), Math.round(10 * k), DUCK, DUCK_S, 1.8) +
      circle(cx + Math.round(13 * k), cy - Math.round(9 * k), Math.round(7 * k), DUCK, DUCK_S, 1.8) +
      circle(cx + Math.round(15 * k), cy - Math.round(10 * k), 1.6, INK) +
      path('M' + (cx + Math.round(19 * k)) + ',' + (cy - Math.round(10 * k)) +
        ' L' + (cx + Math.round(26 * k)) + ',' + (cy - Math.round(8 * k)) +
        ' L' + (cx + Math.round(19 * k)) + ',' + (cy - Math.round(6 * k)) + ' Z', '#c2410c', 1.2, BEAK);
  }
  function rice(x, y, h) {
    h = h || 34;
    return path('M' + x + ',' + y + ' Q' + (x - 8) + ',' + (y - Math.round(h * 0.6)) + ' ' + (x - 10) + ',' + (y - h), GREEN, 2.4) +
      path('M' + x + ',' + y + ' L' + x + ',' + (y - h - 4), RICE, 2.6) +
      path('M' + x + ',' + y + ' Q' + (x + 8) + ',' + (y - Math.round(h * 0.6)) + ' ' + (x + 10) + ',' + (y - h), GREEN, 2.4);
  }
  function weed(x, y) {
    return path('M' + x + ',' + y + ' L' + (x - 6) + ',' + (y - 10) + ' M' + x + ',' + y + ' L' + x + ',' + (y - 13) +
      ' M' + x + ',' + y + ' L' + (x + 6) + ',' + (y - 9), WEED, 2.2);
  }
  function snail(cx, cy, r) {
    r = r || 6;
    return circle(cx, cy, r, SNAIL, '#451a03', 1.5) +
      circle(cx + 1, cy, Math.round(r * 0.45), '#d97706', '#451a03', 1);
  }
  function minerals(pts) {
    return pts.map(function (p) { return circle(p[0], p[1], 3.2, MIN, '#581c87', 1); }).join('');
  }
  function sunArrows(x, y) {
    return S.arrow(x, y, x, y + 22, '#f59e0b', 3) + S.arrow(x + 18, y, x + 18, y + 22, '#f59e0b', 3);
  }

  var DRAW = {
    path: path, rect: rect, circle: circle, ellipse: ellipse,
    paddyBase: paddyBase, duck: duck, rice: rice, weed: weed,
    snail: snail, minerals: minerals, sunArrows: sunArrows
  };

  /* ===== Data for Game 1 (weed) and Game 2 (role) ===== */
  var WEED_PICKS = [
    q('Ít hơn 20 bụi', 'Fewer than 20'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 20 bụi', 'More than 20')
  ];
  var WEED_CASES = [
    {
      name: q('Đổi màu sào lùa', 'Paint herd pole'),
      ans: 1,
      note: q('Đổi màu cây sào không đổi sức ăn hay sục bùn của vịt; giả sử vẫn còn chừng 20 bụi cỏ.',
        'Painting the herding pole does not change duck foraging; supposed weeds stay around 20 clumps.'),
      shortVi: 'vẫn ~20 bụi', shortEn: 'still ~20', color: AMBER,
      kind: 'pole'
    },
    {
      name: q('Ở thêm 1 tuần', 'Stay 1 more week'),
      ans: 0,
      note: q('Vịt ở lâu hơn nên ăn và sục bùn thêm; giả sử cỏ trong ô tụt xuống còn chừng 11 bụi.',
        'More time lets ducks eat and stir mud longer; supposed weeds drop to about 11 clumps.'),
      shortVi: 'còn ~11 bụi', shortEn: 'drops ~11', color: GREEN,
      kind: 'extraWeek'
    },
    {
      name: q('Thả thêm chục con', 'Add ten ducks'),
      ans: 0,
      note: q('Thêm vịt làm cỏ non bị rỉa và bùn bị sục nhiều hơn; giả sử cỏ còn chừng 13 bụi.',
        'More ducks graze and muddy the water faster; supposed weeds fall to about 13 clumps.'),
      shortVi: 'còn ~13 bụi', shortEn: 'drops ~13', color: GREEN,
      kind: 'moreDucks'
    },
    {
      name: q('Nhốt vịt nửa ngày', 'Pen half the day'),
      ans: 2,
      note: q('Vịt xuống ruộng ít giờ hơn nên ăn cỏ và sục bùn ít đi; giả sử còn chừng 31 bụi.',
        'Fewer hours in the paddy mean less grazing and muddying; supposed weeds stay around 31 clumps.'),
      shortVi: 'tới ~31 bụi', shortEn: 'rises ~31', color: RED,
      kind: 'penned'
    },
    {
      name: q('Cho ăn no trước', 'Feed full first'),
      ans: 2,
      note: q('Vịt no lúa tấm rồi nên ít mổ cỏ non ngoài ruộng; giả sử còn chừng 34 bụi cỏ.',
        'Full ducks barely graze young weeds in the field; supposed weeds remain near 34 clumps.'),
      shortVi: 'tới ~34 bụi', shortEn: 'rises ~34', color: RED,
      kind: 'fed'
    },
    {
      name: q('Cắm cờ trên bờ', 'Plant a bank flag'),
      ans: 1,
      note: q('Cây cờ trên bờ không ảnh hưởng tới bầy vịt hay cỏ; giả sử vẫn còn chừng 20 bụi.',
        'A flag on the bank does not affect ducks or weeds; supposed weeds stay around 20 clumps.'),
      shortVi: 'vẫn ~20 bụi', shortEn: 'still ~20', color: AMBER,
      kind: 'flag'
    }
  ];

  var ROLE_PICKS = [
    q('A: Con vịt', 'A: Duck'),
    q('B: Cây lúa', 'B: Rice plant'),
    q('C: Vi khuẩn bùn', 'C: Mud bacteria')
  ];
  var ROLE_CASES = [
    {
      name: q('Mổ ốc và cỏ non', 'Eat snails, weeds'),
      ans: 0,
      note: q('Con vịt là sinh vật tiêu thụ, ưa mổ cỏ non mềm và ốc nhỏ trong ruộng.',
        'Ducks are consumers that eagerly peck tender weeds and small snails.'),
      shortVi: 'con vịt', shortEn: 'the duck', hl: 'duck'
    },
    {
      name: q('Phân giải phân vịt', 'Break down waste'),
      ans: 2,
      note: q('Vi khuẩn trong bùn là sinh vật phân giải, xử lí phân vịt rớt xuống ruộng.',
        'Mud bacteria are decomposers that break down duck droppings in the paddy.'),
      shortVi: 'vi khuẩn', shortEn: 'bacteria', hl: 'bac'
    },
    {
      name: q('Trả khoáng cho bùn', 'Return minerals'),
      ans: 2,
      note: q('Nhờ vi khuẩn phân giải, chất thải được chuyển thành chất khoáng trả lại cho bùn.',
        'Through decomposition, bacteria convert waste into minerals returned to the mud.'),
      shortVi: 'vi khuẩn', shortEn: 'bacteria', hl: 'bac'
    },
    {
      name: q('Dùng nắng tạo chất', 'Use sun for food'),
      ans: 1,
      note: q('Cây lúa là sinh vật sản xuất, dùng ánh nắng để tạo chất hữu cơ nuôi thân.',
        'Rice plants are producers that use sunlight to make organic nutrients.'),
      shortVi: 'cây lúa', shortEn: 'rice plant', hl: 'rice'
    },
    {
      name: q('Hút khoáng bằng rễ', 'Roots take minerals'),
      ans: 1,
      note: q('Bộ rễ cây lúa bám trong bùn để hút nước và các chất khoáng hoà tan.',
        'Rice roots anchor in the mud to absorb water and dissolved minerals.'),
      shortVi: 'cây lúa', shortEn: 'rice plant', hl: 'rice'
    },
    {
      name: q('Sục bùn làm đục', 'Stir murky water'),
      ans: 0,
      note: q('Con vịt bơi và đạp chân sục bùn làm nước đục, che bớt nắng chiếu xuống cỏ con.',
        'Swimming ducks kick up mud, clouding water and shading tiny underwater weeds.'),
      shortVi: 'con vịt', shortEn: 'the duck', hl: 'duck'
    }
  ];

  function drawState(mode, idx, revealed) {
    var list = mode === 'weed' ? WEED_CASES : ROLE_CASES;
    var c = list[idx];
    var left = rect(14, 14, 180, 140, '#f8fafc', SLATE, 2, 10) +
      paddyBase(24, 114, 160, 32, mode === 'weed' && c.kind !== 'penned');

    if (mode === 'weed') {
      left += rice(48, 114, 34) + rice(156, 114, 34) + weed(82, 114) + weed(124, 114) + duck(96, 104, 0.9);
      if (c.kind === 'pole') left += path('M32,40 L52,110', '#ef4444', 3);
      if (c.kind === 'moreDucks') left += duck(56, 106, 0.75);
      if (c.kind === 'flag') left += path('M170,56 V114', LINE, 2) + path('M170,56 L184,62 L170,68 Z', BLUE, 1.4, BLUE);
      if (c.kind === 'penned') left += rect(138, 66, 36, 32, 'none', SLATE, 2, 4, ' stroke-dasharray="4 3"');
      if (c.kind === 'fed') left += rect(34, 62, 34, 16, '#fef3c7', AMBER, 1.6, 6);
      if (c.kind === 'extraWeek') left += circle(162, 44, 12, '#eff6ff', BLUE, 1.8) + path('M162,44 V37 M162,44 L168,44', BLUE, 2);
    } else {
      left += rice(54, 114, 36) + duck(114, 104, 0.95) + snail(154, 118, 6) +
        minerals([[72, 134], [104, 136], [136, 134]]);
      if (c.hl === 'rice') left += sunArrows(44, 28);
    }

    var right = '';
    if (!revealed) {
      right = rect(206, 14, 180, 140, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
        same(296, 96, '?', RED, 40);
    } else if (mode === 'weed') {
      right = rect(206, 22, 174, 62, '#f0fdf4', c.color, 2, 10) +
        lab(293, 44, c.shortVi, c.shortEn, c.color, 22) +
        lab(293, 114, 'số bụi giả sử', 'supposed count', INK, 22);
    } else {
      right = rect(206, 22, 174, 62, '#eff6ff', BLUE, 2, 10) +
        lab(293, 44, c.shortVi, c.shortEn, BLUE, 22) +
        lab(293, 114, 'đúng vai trò', 'right role', GREEN, 22);
    }

    var cap = lab(200, 182, c.name.vi, c.name.en, INK, 22);
    return card(left + right + cap, 220);
  }

  var MODEL = {
    need: 4,
    weedCases: WEED_CASES,
    roleCases: ROLE_CASES,
    drawState: drawState,
    draw: DRAW
  };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 'weed', idx = 0;
    var lock = { weed: {}, role: {} };
    var hits = { weed: 0, role: 0 };
    var done = { weed: false, role: false };
    var shown = { weed: {}, role: {} };
    var good = { weed: {}, role: {} };
    var msg = q('Chọn một tình huống, đoán trước rồi mới xem kết quả.', 'Pick a case, guess first, then see the result.');

    function stuck() {
      return !done[mode] && Object.keys(lock[mode]).length >= 6;
    }

    /* Every case used but too few hits: open the missed ones again. */
    function reopen() {
      if (!stuck()) return;
      Object.keys(lock[mode]).forEach(function (i) {
        if (!good[mode][i]) { delete lock[mode][i]; delete shown[mode][i]; }
      });
    }

    function render() {
      clear(container);
      var isW = mode === 'weed';
      var list = isW ? WEED_CASES : ROLE_CASES;
      var picks = isW ? WEED_PICKS : ROLE_PICKS;
      var k = String(idx);

      var modeBar = h('div.wk-seg', { 'data-role': 'mode' }, [
        h('button', {
          type: 'button', 'data-mode': 'weed', 'data-value': '0',
          'aria-pressed': isW ? 'true' : 'false',
          onclick: function () { mode = 'weed'; idx = 0; render(); }
        }, bi(q('1. Cỏ còn nhiều hay ít? (' + hits.weed + '/4)', '1. More or fewer weeds? (' + hits.weed + '/4)'))),
        h('button', {
          type: 'button', 'data-mode': 'role', 'data-value': '1',
          'aria-pressed': !isW ? 'true' : 'false',
          onclick: function () { mode = 'role'; idx = 0; render(); }
        }, bi(q('2. Ai lo việc này? (' + hits.role + '/4)', '2. Who does this? (' + hits.role + '/4)')))
      ]);

      var caseBar = h('div.wk-seg', { 'data-role': 'case' }, list.map(function (c, i) {
        return h('button', {
          type: 'button', 'data-case': String(i), 'data-value': String(i),
          'aria-pressed': i === idx ? 'true' : 'false',
          onclick: function () {
            idx = i;
            reopen();
            msg = q('Đoán trước rồi chọn một phương án bên dưới.', 'Guess first, then pick one option below.');
            render();
          }
        }, bi(c.name));
      }));

      var pic = h('div', { 'data-role': 'picture' });
      pic.innerHTML = drawState(mode, idx, !!shown[mode][k]);

      var pickBar = h('div.wk-seg', { 'data-role': 'pick' }, picks.map(function (p, i) {
        return h('button', {
          type: 'button', 'data-pick': String(i), 'data-value': String(i),
          onclick: function () {
            var c = list[idx];
            var first = !lock[mode][k];
            lock[mode][k] = true;
            shown[mode][k] = true;
            if (i === c.ans) {
              if (first) { hits[mode] += 1; good[mode][k] = true; }
              msg = q(c.note.vi + ' (' + hits[mode] + '/4)', c.note.en + ' (' + hits[mode] + '/4)');
              if (hits[mode] >= MODEL.need && !done[mode]) {
                done[mode] = true;
                if (ctx && ctx.done) ctx.done(isW ? 'b8dm-t1' : 'b8dm-t2');
              }
            } else {
              msg = q('Chưa trùng kết quả: ' + c.note.vi + ' (' + hits[mode] + '/4)',
                'Not quite: ' + c.note.en + ' (' + hits[mode] + '/4)');
            }
            if (stuck()) msg = q(msg.vi + ' Bấm một câu để đoán lại các câu chưa trúng.', msg.en + ' Tap a case to retry the ones you missed.');
            render();
          }
        }, bi(p));
      }));

      var msgEl = h('div.wk-msg', { 'data-role': 'msg' }, bi(msg));
      container.appendChild(modeBar);
      container.appendChild(caseBar);
      container.appendChild(pic);
      container.appendChild(pickBar);
      container.appendChild(msgEl);
    }

    render();
  }

  mount.model = MODEL;
  KL.registerWidget('b8-duck-field/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
