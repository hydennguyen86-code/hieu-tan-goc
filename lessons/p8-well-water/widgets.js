/* Widget: p8-well-water/lab — Phòng thử hai trò đoán trước:
 * 1. "Nước giếng chênh nhiều hay ít?" (6 ca × 3 lựa chọn, đúng 4/6 ngay lần đầu).
 * 2. "Chuyện này ở độ sâu nào?" (6 ca × 3 lựa chọn, đúng 4/6 ngay lần đầu).
 * Số liệu giếng mẫu (nước sâu 5 m, chênh 4 °C trong năm) là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, NEED = 4;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|m|cm|giờ|ngày|tháng|năm|lần|câu|giếng|chai|buổi)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|m|cm|h|hours?|days?|months?|years?|times?|cases?|wells?|bottles?|sessions?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  var INK = '#0f172a', BLUE = '#1d4ed8', WATER = '#60a5fa', WATERBD = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', SUN = '#facc15',
    SOIL1 = '#e7c9a9', SOIL2 = '#cfa073', SOIL3 = '#a47148', GROUND = '#78350f',
    GRAY = '#94a3b8', SLATE = '#64748b', LINE = '#334155', CARD = '#f8fafc';

  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, ht, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" rx="' + (rx || 0) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') +
      (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* Ba dải đất nâu đậm dần xuống dưới + đường mặt đất nâu */
  function soilBands(x, y, w, ht) {
    var h1 = Math.round(ht * 0.32), h2 = Math.round(ht * 0.34), h3 = ht - h1 - h2;
    return rect(x, y, w, h1, SOIL1, null, 0, 0) +
      rect(x, y + h1, w, h2, SOIL2, null, 0, 0) +
      rect(x, y + h1 + h2, w, h3, SOIL3, null, 0, 0) +
      path('M' + x + ',' + y + ' H' + (x + w), GROUND, 3);
  }

  /* Giếng: ống đứng viền xám có thành cao & nắp đậy, đáy có nước xanh dương */
  function wellShaft(cx, groundY, depth, waterH, rimColor) {
    var w = 34, x = cx - w / 2, yBot = groundY + depth;
    return rect(x, groundY, w, depth, '#e2e8f0', GRAY, 2, 2) +
      rect(x + 2, yBot - waterH, w - 4, waterH - 2, WATER, WATERBD, 1.2, 2) +
      rect(x - 4, groundY - 12, w + 8, 12, rimColor || '#cbd5e1', LINE, 1.8, 2) +
      rect(x - 7, groundY - 18, w + 14, 6, '#94a3b8', LINE, 1.6, 2);
  }

  function sunIcon(cx, cy, r) {
    return dot(cx, cy, r || 11, SUN, AMBER, 1.8);
  }

  function therm(cx, topY, h) {
    return rect(cx - 4, topY, 8, h, '#ffffff', LINE, 1.5, 4) +
      path('M' + cx + ',' + (topY + Math.round(h * 0.45)) + ' V' + (topY + h), RED, 3) +
      dot(cx, topY + h + 4, 6.5, RED, '#991b1b', 1.3);
  }

  function heatArrow(x1, y1, x2, y2) {
    return S.arrow(x1, y1, x2, y2, RED, 3);
  }

  function beforeInner(scene, capVi, capEn) {
    return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 218, 152, CARD, LINE, 2, 10) + scene +
      rect(246, 30, 138, 120, CARD, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(315, 104, '?', RED, 40) +
      lab(200, 196, capVi, capEn, BLUE);
  }

  function afterGame1Inner(scene, numVi, numEn, resColor, capVi, capEn) {
    return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 218, 152, CARD, LINE, 2, 10) + scene +
      '<g class="found">' +
      rect(246, 30, 138, 120, '#ffffff', resColor, 2.4, 12) +
      (numVi === numEn ? same(315, 102, numVi, resColor, 26) : lab(315, 84, numVi, numEn, resColor, 24)) +
      lab(200, 196, capVi, capEn, resColor) +
      '</g>';
  }

  function afterGame2Inner(scene, letter, resColor, capVi, capEn) {
    return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 218, 152, CARD, LINE, 2, 10) + scene +
      '<g class="found">' +
      rect(246, 30, 138, 120, '#ffffff', resColor, 2.4, 12) +
      same(315, 104, letter, resColor, 40) +
      lab(200, 196, capVi, capEn, resColor) +
      '</g>';
  }

  /* 6 cảnh trò 1: đổi 1 thứ so với giếng mẫu sâu 5 m, chênh 4 °C */
  var g1Scenes = [
    /* 1. Sơn lại thành giếng */
    soilBands(22, 60, 202, 98) + wellShaft(122, 60, 62, 22, '#f97316') +
      rect(170, 32, 20, 18, '#fed7aa', '#c2410c', 1.6, 3) +
      path('M170,40 L152,50', '#c2410c', 2.4),
    /* 2. Nước nằm sâu 12 m */
    soilBands(22, 54, 202, 104) + wellShaft(122, 54, 96, 24) +
      path('M162,54 V146', LINE, 1.8) + path('M157,54 H167 M157,146 H167', LINE, 1.8),
    /* 3. Đắp thêm lớp đất dày 2 m phủ quanh giếng */
    soilBands(22, 68, 202, 90) +
      rect(22, 48, 202, 20, '#d6a97a', GROUND, 1.8, 2) +
      wellShaft(122, 48, 86, 22) +
      path('M44,32 V46 M40,42 L44,46 L48,42', GROUND, 2) +
      path('M196,32 V46 M192,42 L196,46 L200,42', GROUND, 2),
    /* 4. Nước chỉ nằm sâu 2 m */
    soilBands(22, 54, 202, 104) + wellShaft(122, 54, 38, 18) +
      path('M162,54 V92', RED, 1.8) + path('M157,54 H167 M157,92 H167', RED, 1.8),
    /* 5. Vùng hè và đông chênh nhau nhiều hơn */
    soilBands(22, 68, 202, 90) + wellShaft(122, 68, 62, 22) +
      sunIcon(56, 38, 12) +
      path('M174,38 H202 M188,24 V52 M178,28 L198,48 M198,28 L178,48', BLUE, 2),
    /* 6. Đổi dây gàu mới */
    soilBands(22, 60, 202, 98) + wellShaft(122, 60, 62, 22) +
      path('M168,26 Q186,36 168,46 Q186,54 168,58', AMBER, 2.6)
  ];

  /* 6 cảnh trò 2: A sát mặt đất, B sâu cỡ 15 m, C cả hai chỗ */
  var g2Scenes = [
    /* 1. Trưa nóng khuya nguội theo từng ngày */
    soilBands(22, 74, 202, 84) + sunIcon(64, 42, 12) +
      path('M174,30 A12,12 0 1,0 186,50 A9,9 0 1,1 174,30 Z', BLUE, 1.6, '#bfdbfe') +
      therm(122, 34, 26),
    /* 2. Nhiệt truyền từ chỗ nóng sang chỗ lạnh hơn */
    soilBands(22, 56, 202, 102) +
      rect(34, 72, 42, 36, '#fecaca', RED, 1.8, 6) +
      heatArrow(84, 90, 152, 90) +
      rect(162, 72, 42, 36, '#bfdbfe', BLUE, 1.8, 6),
    /* 3. Đất dẫn nhiệt kém */
    soilBands(22, 56, 202, 102) +
      heatArrow(122, 26, 122, 54) +
      path('M82,82 H162 M82,110 H162 M82,138 H162', GROUND, 2.4),
    /* 4. Quanh năm gần như một nhiệt độ */
    soilBands(22, 54, 202, 104) + wellShaft(86, 54, 94, 26) +
      therm(158, 106, 32) + path('M174,122 H204', GREEN, 3),
    /* 5. Nóng lạnh của mùa hầu như không tới */
    soilBands(22, 56, 202, 102) + sunIcon(68, 34, 10) +
      heatArrow(68, 50, 68, 92) +
      path('M42,102 H204', LINE, 2, 'none') +
      wellShaft(152, 56, 94, 26),
    /* 6. Nhận nắng chiếu thẳng vô */
    soilBands(22, 78, 202, 80) + sunIcon(122, 34, 13) +
      heatArrow(92, 50, 74, 74) + heatArrow(122, 50, 122, 74) + heatArrow(152, 50, 170, 74)
  ];

  var OPTS_G1 = [
    q('Ít hơn 4 °C', 'Less than 4 °C'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 4 °C', 'More than 4 °C')
  ];
  var OPTS_G2 = [
    q('A · Sát mặt đất', 'A · Near the surface'),
    q('B · Sâu cỡ 15 m', 'B · Around 15 m deep'),
    q('C · Cả hai chỗ', 'C · Both depths')
  ];

  var GAMES = [
    {
      id: 'swing',
      name: q('Nước giếng chênh nhiều hay ít?', 'Does well water swing more or less?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với giếng mẫu sâu 5 m, trong năm chênh 4 °C. Con đoán độ chênh mới.',
        'All cases are supposed, changing one thing from a 5 m well swinging 4 °C a year. Predict the new swing.'),
      task: 'p8gg-t1',
      opts: OPTS_G1,
      cases: [
        {
          id: 's1', answer: 1,
          ask: q('Giếng mẫu sâu 5 m, năm chênh 4 °C. Sơn lại thành giếng bên trên: độ chênh nước ra sao?',
            'Model well is 5 m deep and swings 4 °C a year. Repaint the top rim: what happens to the swing?'),
          before: beforeInner(g1Scenes[0], 'sơn lại thành giếng', 'repaint well rim'),
          after: afterGame1Inner(g1Scenes[0], '~4 °C', '~4 °C', BLUE, 'gần như vẫn thế', 'about the same'),
          why: q('Giả sử vẫn cỡ 4 °C: lớp sơn trên thành không đổi độ dày lớp đất quanh nước.',
            'Supposed ~4 °C: paint on the rim does not change the soil layer around the water.')
        },
        {
          id: 's2', answer: 0,
          ask: q('Giếng mẫu sâu 5 m, năm chênh 4 °C. Nước nằm sâu 12 m: độ chênh nước ra sao?',
            'Model well is 5 m deep and swings 4 °C a year. Water lies 12 m deep: what happens to the swing?'),
          before: beforeInner(g1Scenes[1], 'nước nằm sâu 12 m', 'water 12 m deep'),
          after: afterGame1Inner(g1Scenes[1], '~1,5 °C', '~1.5 °C', GREEN, 'chênh ít hơn nhiều', 'swings much less'),
          why: q('Giả sử còn cỡ 1,5 °C: lớp đất bên trên dày hơn nên nhiệt mùa tới yếu hẳn.',
            'Supposed ~1.5 °C: a thicker soil layer weakens seasonal heat and cold.')
        },
        {
          id: 's3', answer: 0,
          ask: q('Giếng mẫu sâu 5 m, năm chênh 4 °C. Đắp thêm lớp đất dày 2 m phủ cả khu quanh giếng: độ chênh ra sao?',
            'Model well is 5 m deep and swings 4 °C a year. Add 2 m of soil all around the well: what happens?'),
          before: beforeInner(g1Scenes[2], 'đắp thêm 2 m đất', 'add 2 m soil layer'),
          after: afterGame1Inner(g1Scenes[2], '~2,5 °C', '~2.5 °C', GREEN, 'chênh ít hơn mẫu', 'swings less than model'),
          why: q('Giả sử còn cỡ 2,5 °C: lớp đất dẫn nhiệt kém dày thêm nên bên dưới ít đổi hơn.',
            'Supposed ~2.5 °C: extra poorly conducting soil dampens changes below.')
        },
        {
          id: 's4', answer: 2,
          ask: q('Giếng mẫu sâu 5 m, năm chênh 4 °C. Nước chỉ nằm sâu 2 m: độ chênh nước ra sao?',
            'Model well is 5 m deep and swings 4 °C a year. Water lies only 2 m deep: what happens to the swing?'),
          before: beforeInner(g1Scenes[3], 'nước chỉ sâu 2 m', 'water only 2 m deep'),
          after: afterGame1Inner(g1Scenes[3], '~7 °C', '~7 °C', RED, 'chênh nhiều hơn mẫu', 'swings more than model'),
          why: q('Giả sử lên cỡ 7 °C: lớp đất che mỏng nên nóng lạnh theo mùa xuống mạnh hơn.',
            'Supposed ~7 °C: thinner soil lets seasonal heat and cold reach water more easily.')
        },
        {
          id: 's5', answer: 2,
          ask: q('Giếng mẫu sâu 5 m, năm chênh 4 °C. Giếng y vậy ở vùng hè và đông chênh nhau nhiều hơn: độ chênh ra sao?',
            'Model well is 5 m deep and swings 4 °C a year. Same well in a region with wider summer–winter swings: what happens?'),
          before: beforeInner(g1Scenes[4], 'vùng hè đông chênh mạnh', 'wider seasonal swing'),
          after: afterGame1Inner(g1Scenes[4], '~6,5 °C', '~6.5 °C', RED, 'chênh nhiều hơn mẫu', 'swings more than model'),
          why: q('Giả sử lên cỡ 6,5 °C: mặt đất biến động mạnh hơn nên phần truyền xuống cũng lớn hơn.',
            'Supposed ~6.5 °C: larger swings at the surface send larger swings downward.')
        },
        {
          id: 's6', answer: 1,
          ask: q('Giếng mẫu sâu 5 m, năm chênh 4 °C. Đổi sợi dây gàu mới: độ chênh nước ra sao?',
            'Model well is 5 m deep and swings 4 °C a year. Replace the bucket rope: what happens to the swing?'),
          before: beforeInner(g1Scenes[5], 'đổi dây gàu mới', 'new bucket rope'),
          after: afterGame1Inner(g1Scenes[5], '~4 °C', '~4 °C', BLUE, 'gần như vẫn thế', 'about the same'),
          why: q('Giả sử vẫn cỡ 4 °C: đổi dây gàu không làm thay đổi lớp đất hay nhiệt truyền xuống.',
            'Supposed ~4 °C: changing the rope does not alter the soil or heat transfer.')
        }
      ]
    },
    {
      id: 'depth',
      name: q('Chuyện này ở độ sâu nào?', 'At which depth does this happen?'),
      rule: q('Đọc từng hiện tượng rồi chọn đúng độ sâu A, B hoặc C nơi hiện tượng đó xảy ra.',
        'Read each phenomenon and choose depth A, B, or C where it happens.'),
      task: 'p8gg-t2',
      opts: OPTS_G2,
      cases: [
        {
          id: 'd1', answer: 0,
          ask: q('Nơi nào trưa nóng lên rõ, khuya lại nguội đi theo từng ngày?',
            'Where does temperature rise clearly by noon and cool down at night each day?'),
          before: beforeInner(g2Scenes[0], 'trưa nóng khuya nguội', 'warm noon, cool night'),
          after: afterGame2Inner(g2Scenes[0], 'A', RED, 'A · Sát mặt đất', 'A · Near the surface'),
          why: q('Nóng lạnh theo ngày đêm chỉ xuống lớp đất sát mặt đất.',
            'Day–night temperature swings only reach soil near the surface.')
        },
        {
          id: 'd2', answer: 2,
          ask: q('Nơi nào nhiệt vẫn truyền từ chỗ nóng hơn sang chỗ lạnh hơn?',
            'Where does heat still transfer from warmer spots to cooler spots?'),
          before: beforeInner(g2Scenes[1], 'nhiệt truyền nóng → lạnh', 'heat flows warm → cool'),
          after: afterGame2Inner(g2Scenes[1], 'C', BLUE, 'C · Cả hai chỗ', 'C · Both depths'),
          why: q('Quy luật truyền nhiệt từ nóng sang lạnh đúng ở cả sát mặt đất lẫn dưới sâu.',
            'Heat flows from warmer to cooler at both shallow and deep layers.')
        },
        {
          id: 'd3', answer: 2,
          ask: q('Nơi nào đất đều có tính dẫn nhiệt kém?',
            'Where does soil act as a poor conductor of heat?'),
          before: beforeInner(g2Scenes[2], 'đất dẫn nhiệt kém', 'soil conducts poorly'),
          after: afterGame2Inner(g2Scenes[2], 'C', BLUE, 'C · Cả hai chỗ', 'C · Both depths'),
          why: q('Tính dẫn nhiệt kém là đặc điểm của đất ở cả lớp nông lẫn lớp sâu.',
            'Poor thermal conduction is a property of soil at both depths.')
        },
        {
          id: 'd4', answer: 1,
          ask: q('Nơi nào quanh năm giữ gần như một nhiệt độ ổn định?',
            'Where does the temperature stay nearly steady all year round?'),
          before: beforeInner(g2Scenes[3], 'quanh năm ổn định', 'steady all year'),
          after: afterGame2Inner(g2Scenes[3], 'B', GREEN, 'B · Sâu cỡ 15 m', 'B · Around 15 m deep'),
          why: q('Tới sâu cỡ 15 m, nhiệt độ đất và nước ngầm quanh năm gần như không đổi.',
            'Around 15 m down, soil and groundwater stay nearly constant all year.')
        },
        {
          id: 'd5', answer: 1,
          ask: q('Nơi nào phần nóng của mùa hè và phần lạnh của mùa đông hầu như không tới?',
            'Where do summer heat and winter cold barely reach?'),
          before: beforeInner(g2Scenes[4], 'nóng lạnh mùa khó tới', 'seasons barely reach'),
          after: afterGame2Inner(g2Scenes[4], 'B', GREEN, 'B · Sâu cỡ 15 m', 'B · Around 15 m deep'),
          why: q('Nóng lạnh theo mùa yếu dần và hầu như tắt ở độ sâu cỡ 15 m.',
            'Seasonal heat and cold fade out by around 15 m underground.')
        },
        {
          id: 'd6', answer: 0,
          ask: q('Nơi nào nhận ánh nắng Mặt Trời chiếu thẳng vô?',
            'Where does direct sunlight strike the ground?'),
          before: beforeInner(g2Scenes[5], 'nhận nắng chiếu thẳng', 'direct sunlight hits'),
          after: afterGame2Inner(g2Scenes[5], 'A', RED, 'A · Sát mặt đất', 'A · Near the surface'),
          why: q('Ánh nắng chỉ chiếu trực tiếp lên bề mặt đất, không xuyên sâu xuống lòng đất.',
            'Sunlight strikes only the surface and cannot shine deep underground.')
        }
      ]
    }
  ];

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-well-water-w', '.p8gg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8gg .wk-seg{flex-wrap:wrap}.p8gg .wk-seg button{min-height:46px;min-width:48px}.p8gg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8gg'), redraw = [];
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

    var pic = KL.svg.create(400, 236, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: GAMES[st.game].opts[i] };
      },
      function (i) {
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
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Khớp rồi. ', 'Match. ') : q('Chưa khớp. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      var c = now();
      pic.setAttribute('viewBox', '0 0 400 236');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = st.shown[st.game] ? c.after : c.before;
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot,
      soilBands: soilBands, wellShaft: wellShaft,
      sunIcon: sunIcon, therm: therm, heatArrow: heatArrow
    }
  };
  KL.registerWidget('p8-well-water/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
