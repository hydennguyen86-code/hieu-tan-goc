/* [Gemini] p8-thermal-expansion/expand-lab — Mô phỏng sự nở vì nhiệt
 * Version 3: three games, guess first. "rods": which of two iron rods gains more length; "strip": which way two metals bend when heated;
 * "water": does water expand or contract, and where is it densest. Only the first guess of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', COPPER = '#d97706', IRON = '#475569', ALU = '#94a3b8';

  /* Kept from version 2: the order gas > liquid > aluminum > copper > iron, not the real ratio. */
  var MATERIALS = [
    { id: 'air', state: 'gas', rate: 1.8 }, { id: 'water', state: 'liquid', rate: 0.9 },
    { id: 'aluminum', state: 'solid', rate: 0.45 }, { id: 'copper', state: 'solid', rate: 0.32 }, { id: 'iron', state: 'solid', rate: 0.22 }
  ];
  function rate(id) { var m = MATERIALS.find(function (x) { return x.id === id; }); return m ? m.rate : null; }
  function lengthAt(materialId, tempC) {
    if (rate(materialId) === null) return null;
    return Math.round((100 + rate(materialId) * (Math.max(0, Math.min(100, Number(tempC))) - 20)) * 100) / 100;
  }
  /* 0 -> 4 °C density increases, 4 °C max density, 4 -> 8 °C density decreases */
  function densityTrend(tempC) {
    var t = Number(tempC);
    if (t < 0 || t > 10) return null;
    return t < 4 ? 'increase' : t === 4 ? 'max' : 'decrease';
  }
  /** Copper–iron strip, straight at 20 °C: the metal on the inside of the curve. */
  function bimetallicBend(tempC) { var t = Number(tempC); return t > 20 ? 'iron' : t < 20 ? 'copper' : 'straight'; }

  var NEED = 3, TASK = { rods: 't-compare', strip: 't-bimetallic', water: 't-water4c' };
  /** right: number of cases right in each game, for example { rods: 3 } */
  function tasksDone(right) {
    var out = {};
    Object.keys(TASK).forEach(function (k) { if (((right || {})[k] || 0) >= NEED) out[TASK[k]] = true; });
    return out;
  }

  /** First tries of a group of cases. A miss locks the case until a NEW one is right the first time; when every case left is
   *  locked, the others open again. The one just missed stays shut unless it is the last one. */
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
          var others = ids.filter(function (k) { return k !== id && !ok[k]; });
          lock[id] = true;
          if (others.every(function (k) { return lock[k]; })) {
            out.reopened = true;
            (others.length ? others : [id]).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- cases: the places of the right button are 2 1 1 0, 0 1 1 2 and 0 0 2 2 ---------- */
  function q(vi, en) { return { vi: vi, en: en }; }
  var ALPHA = 0.000012;   // iron or steel, per °C
  /* a, b: length (m), drawn thickness, temperature before and after */
  var RODS = [
    { id: 'r1', a: [1, 18, 20, 60], b: [2, 18, 20, 60] },
    { id: 'r2', a: [2, 32, 20, 60], b: [2, 10, 20, 60] },
    { id: 'r3', a: [1, 18, 15, 55], b: [1, 18, 35, 75] },
    { id: 'r4', a: [2, 18, 20, 80], b: [2, 18, 20, 50] }
  ];
  /** gain of a rod in mm */
  function gain(r) { return Math.round(r[0] * 1000 * ALPHA * (r[3] - r[2]) * 100) / 100; }
  var STRIPS = [
    { id: 's1', top: 'iron', low: 'copper', joined: true },
    { id: 's2', top: 'iron', low: 'iron', joined: true },
    { id: 's3', top: 'copper', low: 'iron', joined: false },
    { id: 's4', top: 'aluminum', low: 'iron', joined: true }
  ];
  /** 1 bends down, -1 bends up, 0 straight: the metal that expands more ends up outside */
  function bend(c) { return c.joined ? Math.sign(rate(c.top) - rate(c.low)) : 0; }
  var WATER = [{ id: 'w1', from: 0, to: 3 }, { id: 'w2', from: 8, to: 5 }, { id: 'w3', from: 3, to: 1 }, { id: 'w4', ask: [0, 2, 4] }];
  /** 1 expands, -1 contracts, as the density falls or rises on the way */
  function volumeChange(c) {
    var rises = densityTrend((c.from + c.to) / 2) === 'increase';
    return (c.to > c.from) === rises ? -1 : 1;
  }
  /** place of the right button */
  function answer(game, c) {
    if (game === 'rods') return gain(c.a) > gain(c.b) ? 0 : gain(c.a) < gain(c.b) ? 2 : 1;
    if (game === 'strip') return bend(c) + 1;
    return c.ask ? c.ask.findIndex(function (t) { return densityTrend(t) === 'max'; }) : volumeChange(c) + 1;
  }

  /* ---------- drawings ---------- */
  function label(x, y, vi, en, color, anchor, size) { return S.t(x, y, vi, en, { size: size || 23, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function comma(n) { return String(n).replace('.', ','); }
  var METAL = { iron: q('sắt', 'iron'), copper: q('đồng', 'copper'), aluminum: q('nhôm', 'aluminum') };
  var COLOR = { iron: IRON, copper: COPPER, aluminum: ALU };

  var ROD_X = 24, PX_M = 130, PX_MM = 45;   // 1 m = 130 px; the gain is drawn 45 px for each mm, far beyond scale
  function rodsPicture(c, seen) {
    return [['A', c.a, 28], ['B', c.b, 164]].map(function (z) {
      var r = z[1], w = r[0] * PX_M, y = z[2] + 40, g = gain(r), say = z[0] + ': ' + r[0] + '\u00a0m, ' + r[2] + '\u00a0°C → ' + r[3] + '\u00a0°C';
      return label(ROD_X, z[2], say, say, INK, 'start') + '<rect class="rod" x="' + ROD_X + '" y="' + (y - r[1] / 2) + '" width="' + w + '" height="' + r[1] + '" fill="' + IRON + '"/>' +
        (seen ? '<rect class="gain" x="' + (ROD_X + w) + '" y="' + (y - r[1] / 2) + '" width="' + (g * PX_MM).toFixed(1) + '" height="' + r[1] + '" fill="#f97316"/>' +
          label(ROD_X, z[2] + 80, 'dài thêm ' + comma(g) + '\u00a0mm', g + ' mm longer', RED, 'start') : label(372, y + 12, '?', '?', RED, 'middle', 34));
    }).join('') + '<rect class="wall" x="12" y="48" width="10" height="40" fill="#0f172a"/><rect class="wall" x="12" y="184" width="10" height="40" fill="#0f172a"/>';
  }

  var STRIP = { x: 62, y: 134, len: 230, turn: 50 };
  /** Middle line of one metal, `side` px above (+) or below (-) the joint; dir: 1 bends down, -1 up, 0 straight. */
  function stripLine(dir, side, len) {
    var turn = dir * STRIP.turn * Math.PI / 180, pts = [];
    for (var i = 0; i <= 30; i++) {
      var a = turn * i / 30, r = turn ? len / turn : 0;
      var x = turn ? STRIP.x + r * Math.sin(a) : STRIP.x + len * i / 30, y = turn ? STRIP.y + r * (1 - Math.cos(a)) : STRIP.y;
      pts.push((x + side * Math.sin(a)).toFixed(1) + ',' + (y - side * Math.cos(a)).toFixed(1));
    }
    return pts.join(' ');
  }
  function stripPicture(c, seen) {
    var dir = seen ? bend(c) : 0, gap = c.joined ? 6 : 8, t = seen ? '100\u00a0°C' : '20\u00a0°C';
    /* metals free to grow side by side: each one gets its own length (exaggerated) */
    function len(m) { return STRIP.len + (seen && !dir ? Math.round(rate(m) * 150) : 0); }
    return label(20, 34, t, t, seen ? RED : BLUE, 'start') +
      '<polyline class="top" data-metal="' + c.top + '" points="' + stripLine(dir, gap, len(c.top)) + '" fill="none" stroke="' + COLOR[c.top] + '" stroke-width="12"/>' +
      '<polyline class="low" data-metal="' + c.low + '" points="' + stripLine(dir, -gap, len(c.low)) + '" fill="none" stroke="' + COLOR[c.low] + '" stroke-width="12"/>' +
      '<rect class="clamp" x="40" y="106" width="24" height="56" rx="4" fill="#0f172a"/>' + (seen ? '' : label(350, 146, '?', '?', RED, 'middle', 34)) +
      '<rect x="20" y="250" width="24" height="12" fill="' + COLOR[c.top] + '"/>' + label(52, 264, 'Trên: ' + METAL[c.top].vi, 'Top: ' + METAL[c.top].en, INK, 'start') +
      '<rect x="212" y="250" width="24" height="12" fill="' + COLOR[c.low] + '"/>' + label(244, 264, 'Dưới: ' + METAL[c.low].vi, 'Below: ' + METAL[c.low].en, INK, 'start');
  }

  /** Point of the density graph: real shape (almost a parabola with its top at 4 °C), stretched to be seen. */
  function dot(t) { return { x: 72 + t * 36, y: 78 + Math.pow(t - 4, 2) * 8 }; }
  function densityPicture(seen) {
    var out = label(24, 28, 'Khối lượng riêng của nước', 'Density of water', BLUE, 'start') +
      '<path class="axis" d="M44,66 V226 H384" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    [0, 2, 4, 6, 8].forEach(function (v) {
      out += '<line class="tick" x1="' + dot(v).x + '" y1="221" x2="' + dot(v).x + '" y2="231" stroke="' + INK + '" stroke-width="3"/>' + label(dot(v).x, 256, String(v), String(v));
    });
    if (seen) {
      var c = [];
      for (var k = 0; k <= 32; k++) c.push(dot(k / 4).x + ',' + dot(k / 4).y.toFixed(1));
      out += '<polyline class="curve" points="' + c.join(' ') + '" fill="none" stroke="#0ea5e9" stroke-width="5"/><circle class="peak" cx="' + dot(4).x + '" cy="' + dot(4).y + '" r="9" fill="' + RED + '"/>';
    } else out += label(216, 150, '?', '?', RED, 'middle', 34);
    return out + label(214, 282, 'Nhiệt độ (°C)', 'Temperature (°C)');
  }
  var LEVEL = 96, STEP = 34;   // water level in the thin tube before, and how far it moves (exaggerated)
  function flaskPicture(c, seen) {
    var d = seen ? volumeChange(c) : 0, top = LEVEL - d * STEP, t = c.from + '\u00a0°C → ' + c.to + '\u00a0°C';
    var out = '<path class="water" d="M88,' + top + ' V152 Q40,170 40,212 Q40,244 72,244 H128 Q160,244 160,212 Q160,170 112,152 V' + top + ' Z" fill="#7dd3fc"/>' +
      '<path class="flask" d="M88,30 V152 Q40,170 40,212 Q40,244 72,244 H128 Q160,244 160,212 Q160,170 112,152 V30" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<line class="start" x1="66" y1="' + LEVEL + '" x2="146" y2="' + LEVEL + '" stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 5"/>' + label(276, 200, t, t);
    if (!seen) return out + label(276, 110, '?', '?', RED, 'middle', 34);
    return out + S.arrow(156, LEVEL, 156, top, RED, 5).replace('<path ', '<path class="move" ') + (d > 0 ? label(276, 104, 'Nở ra', 'Expands', RED) : label(276, 104, 'Co lại', 'Contracts', RED));
  }
  function waterPicture(c, seen) { return c.ask ? densityPicture(seen) : flaskPicture(c, seen); }

  /* ---------- words ---------- */
  function rodAlt(c, seen) {
    function one(r, n) { return { vi: 'Thanh ' + n + ' dài ' + r[0] + '\u00a0m, nóng từ ' + r[2] + '\u00a0°C lên ' + r[3] + ' °C' + (seen ? ', dài thêm ' + comma(gain(r)) + ' mm' : ''), en: 'Rod ' + n + ' is ' + r[0] + ' m long, warmed from ' + r[2] + ' °C to ' + r[3] + ' °C' + (seen ? ', gains ' + gain(r) + ' mm' : '') }; }
    var a = one(c.a, 'A'), b = one(c.b, 'B'), thick = c.a[1] > c.b[1] ? q(' Thanh A dày hơn thanh B.', ' Rod A is thicker than rod B.') : q('', '');
    return q(a.vi + '. ' + b.vi + '.' + thick.vi, a.en + '. ' + b.en + '.' + thick.en);
  }
  function stripAlt(c, seen) {
    var d = bend(c), how = !seen ? q('đang thẳng ở 20\u00a0°C', 'straight at 20 °C') : d > 0 ? q('cong xuống ở 100\u00a0°C', 'bent down at 100 °C') : d < 0 ? q('cong lên ở 100\u00a0°C', 'bent up at 100 °C') : q('vẫn thẳng ở 100\u00a0°C', 'still straight at 100 °C');
    return q('Hai thanh kẹp chặt ở đầu trái, trên là ' + METAL[c.top].vi + ', dưới là ' + METAL[c.low].vi + ', ' + how.vi + '.', 'Two strips clamped at the left end, ' + METAL[c.top].en + ' on top, ' + METAL[c.low].en + ' below, ' + how.en + '.');
  }
  function waterAlt(c, seen) {
    if (c.ask) return seen ? q('Đồ thị khối lượng riêng của nước từ 0 đến 8\u00a0°C, đỉnh ở 4\u00a0°C.', 'Graph of the density of water from 0 to 8 °C with its top at 4 °C.') : q('Hệ trục khối lượng riêng theo nhiệt độ từ 0 đến 8\u00a0°C, chưa vẽ đường.', 'Axes of density against temperature from 0 to 8 °C, with no curve yet.');
    var up = volumeChange(c) > 0;
    return q('Bình nước có ống nhỏ, nước từ ' + c.from + '\u00a0°C sang ' + c.to + ' °C' + (seen ? (up ? ', mực nước dâng lên.' : ', mực nước hạ xuống.') : '; vạch đứt chỉ mực nước ban đầu.'),
      'A flask with a thin tube, water going from ' + c.from + ' °C to ' + c.to + ' °C' + (seen ? (up ? '; the level rises.' : '; the level falls.') : '; a dashed line marks the first level.'));
  }
  var WHY = {
    r1: q('Thanh B dài thêm nhiều hơn. Mỗi mét sắt nở như nhau, thanh B có 2 mét nên phần nở thêm gấp đôi.', 'Rod B gains more. Each meter of iron grows by the same amount, and B has 2 meters, so it gains twice as much.'),
    r2: q('Hai thanh dài thêm bằng nhau. Bề dày không làm đổi phần dài thêm.', 'Both gain the same length. Thickness does not change the gain in length.'),
    r3: q('Hai thanh dài thêm gần như bằng nhau, vì cùng nóng thêm số độ như nhau. Thanh B nóng hơn, nhưng lúc đầu đã nóng hơn rồi.', 'Both gain almost the same, because they warm by the same number of degrees. B is hotter, but it also started hotter.'),
    r4: q('Thanh A dài thêm nhiều hơn. Hai thanh dài như nhau, nhưng A nóng thêm nhiều độ hơn.', 'Rod A gains more. The rods are equally long, but A warms by more degrees.'),
    s1: q('Băng kép cong lên. Đồng dài ra nhiều hơn nên nằm phía ngoài vòng cung, sắt ở phía trong.', 'The strip bends up. Copper grows longer, so it lies outside the curve with iron inside.'),
    s2: q('Vẫn thẳng. Hai thanh cùng là sắt nên dài ra bằng nhau, không thanh nào kéo thanh kia cong đi.', 'It stays straight. Both strips are iron, so they grow equally and neither bends the other.'),
    s3: q('Vẫn thẳng. Hai thanh không dính nhau nên trượt lên nhau, mỗi thanh dài ra theo cách của mình.', 'They stay straight. The strips are not joined, so they slide past each other and each grows on its own.'),
    s4: q('Băng kép cong xuống. Nhôm dài ra nhiều hơn nên nằm phía ngoài vòng cung, sắt ở phía trong.', 'The strip bends down. Aluminum grows longer, so it lies outside the curve with iron inside.'),
    w1: q('Nước co lại. Trong khoảng này, nước càng ấm lên lại càng đặc hơn.', 'The water contracts. In this range, water gets denser as it warms.'),
    w2: q('Nước co lại khi lạnh đi. Trong khoảng này, nước giống hầu hết các chất lỏng khác.', 'The water contracts as it cools. In this range it behaves like most other liquids.'),
    w3: q('Nước nở ra dù đang lạnh đi. Trong khoảng này, nước càng lạnh lại càng kém đặc.', 'The water expands although it is cooling. In this range, colder water is less dense.'),
    w4: q('Nước đặc nhất ở 4\u00a0°C. Lạnh hơn hay ấm hơn, nước đều kém đặc hơn.', 'Water is densest at 4 °C. Colder or warmer, it is less dense.')
  };
  function why(c) { return WHY[c.id]; }
  var AB = [q('Thanh A', 'Rod A'), q('Bằng nhau', 'The same'), q('Thanh B', 'Rod B')];
  var BENDS = [q('Cong lên', 'Bends up'), q('Vẫn thẳng', 'Stays straight'), q('Cong xuống', 'Bends down')];
  var VOLUMES = [q('Co lại', 'Contracts'), q('Không đổi', 'No change'), q('Nở ra', 'Expands')];
  function numbered(c, i) { return q('Câu ' + (i + 1), 'Case ' + (i + 1)); }
  var GAMES = {
    rods: {
      tab: q('Hai thanh sắt', 'Two iron rods'), list: RODS, height: 284, draw: rodsPicture, alt: rodAlt, name: numbered,
      ask: function (c) {
        return c.id === 'r2' ? q('Hai thanh sắt dài như nhau, A dày, B mỏng, cùng được làm nóng. Thanh nào dài thêm nhiều hơn?', 'Two iron rods are equally long, A thick and B thin, and both are heated. Which one gains more length?')
          : q('Hai thanh đều bằng sắt. Con xem độ dài và nhiệt độ trong hình. Thanh nào dài thêm nhiều hơn?', 'Both rods are iron. Look at the lengths and temperatures in the picture. Which one gains more length?');
      },
      label: function (c, i) { return AB[i]; },
      hint: q('Phần dài thêm được vẽ phóng đại nhiều lần.', 'The extra length is drawn many times larger than real.')
    },
    strip: {
      tab: q('Băng kép', 'Bimetallic strip'), list: STRIPS, height: 300, draw: stripPicture, alt: stripAlt, name: numbered,
      ask: function (c) {
        if (!c.joined) return q('Thanh đồng chỉ đặt chồng lên thanh sắt, **không** ghép dính, trượt lên nhau được. Nóng lên 100\u00a0°C, hai thanh thế nào?', 'The copper strip only lies on the iron one. They are **not** joined and can slide. What happens at 100 °C?');
        if (c.top === c.low) return q('Hai thanh sắt giống nhau ghép chặt. Nóng lên 100\u00a0°C, chúng thế nào?', 'Two identical iron strips are joined tightly. What happens at 100 °C?');
        var m = c.top === 'iron' ? c.low : c.top;
        return q('Hai thanh ghép chặt. Khi nóng, ' + METAL[m].vi + ' nở nhiều hơn sắt. Nóng lên 100 °C, băng kép thế nào?', 'The strips are joined tightly. When heated, ' + METAL[m].en + ' expands more than iron. What does the strip do at 100 °C?');
      },
      label: function (c, i) { return BENDS[i]; },
      hint: q('Đầu trái bị kẹp chặt. Hình vẽ phóng đại.', 'The left end is clamped. The drawing is exaggerated.')
    },
    water: {
      tab: q('Nước', 'Water'), list: WATER, height: 314, draw: waterPicture, alt: waterAlt, name: numbered,
      ask: function (c) {
        return c.ask ? q('Trong ba nhiệt độ này, nước đặc nhất ở nhiệt độ nào? Kết quả các câu trước sẽ giúp con.', 'At which of these three temperatures is water densest? The other cases will help you.')
          : c.to > c.from ? q('Nước ấm lên từ ' + c.from + '\u00a0°C đến ' + c.to + '\u00a0°C. Thể tích nước thế nào?', 'Water warms from ' + c.from + ' °C to ' + c.to + ' °C. What happens to its volume?')
            : q('Nước lạnh đi từ ' + c.from + '\u00a0°C xuống ' + c.to + '\u00a0°C. Thể tích nước thế nào?', 'Water cools from ' + c.from + ' °C to ' + c.to + ' °C. What happens to its volume?');
      },
      label: function (c, i) { return c.ask ? q(c.ask[i] + '\u00a0°C', c.ask[i] + '\u00a0°C') : VOLUMES[i]; },
      hint: q('Hình vẽ phóng đại, bỏ qua phần nở của bình. Thật ra thể tích nước chỉ đổi rất ít.', 'The drawing is exaggerated and leaves out the flask’s own expansion. The real change is very small.')
    }
  };
  function picture(game, c, seen) { return S.card(GAMES[game].draw(c, seen), GAMES[game].height); }

  function expandLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, redraw = [], mode = 'rods', reported = {};
    KL.ui.addStyle('p8-thermal-expansion-w', '.p8tx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8tx .wk-seg{flex-wrap:wrap}.p8tx .wk-seg button{min-height:46px;min-width:48px}.p8tx .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8tx');
    host.appendChild(wrap);

    function seg(role, title, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(title), 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], b = marks(g.list.map(function (c) { return c.id; })), st = { at: 0, pick: null, seen: false, note: null }, was = '';
      function now() { return g.list[st.at]; }
      var pic = S.create(400, g.height, { alt: g.alt(g.list[0], false) });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Con xem câu nào?', 'Which case?'), [0, 1, 2, 3], function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = g.name(c, i);
          return { pressed: st.at === i, mark: m, label: q(n.vi + t, n.en + t) };
        }, function (i) {
          st.at = i; st.seen = !!b.ok[now().id]; st.pick = st.seen ? answer(key, now()) : null;
          st.note = st.seen ? why(now()) : b.lock[now().id] ? WAIT : null;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), i) }; }, function (i) {
          var c = now(), right = answer(key, c) === i, f = why(c), res, tail, count = {};
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = true;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? (b.lock[c.id] ? q(' Con được thử lại các câu sai trước đó.', ' You can try the ones you missed earlier again.') : q(' Con được thử lại câu này.', ' You can try this one again.')) : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          count[key] = b.count();
          Object.keys(tasksDone(count)).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
        }),
        msg, h('p.wk-label', { style: 'margin-top:.6rem' }, [bi(g.hint)])]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = picture(key, c, st.seen).replace(/^<svg[^>]*>|<\/svg>$/g, '');
        pic.setAttribute('aria-label', KL.i18n.plain(g.alt(c, st.seen)));
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi hình mới hiện kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then the picture shows the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  expandLab.model = {
    MATERIALS: MATERIALS, lengthAt: lengthAt, densityTrend: densityTrend, bimetallicBend: bimetallicBend, tasksDone: tasksDone,
    NEED: NEED, GAMES: GAMES, marks: marks, answer: answer, gain: gain, bend: bend, volumeChange: volumeChange, picture: picture
  };

  KL.registerWidget('p8-thermal-expansion/expand-lab', expandLab);
})(typeof window === 'undefined' ? globalThis : window);
