/* Widget for p8-tipping: (1) a leaning object is let go: does it fall, come back or stay poised, (2) after one change, how far can the object lean before it falls.
 * Every guess comes before its result; only the first guess of a case counts. Objects and sizes are made up; every result is computed from half the base width (w) and the height
 * of the point where the weight acts (h): that point is right above the edge of the base when tan(angle) = w / h.
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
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

  /* ---------- geometry ---------- */
  var RAD = Math.PI / 180;
  /** The angle (degrees) at which the weight point stands right above the edge. */
  function limit(w, h) { return Math.atan(w / h) / RAD; }
  /** The weight point after a lean of deg about the edge (0,0): x > 0 is past the edge, y is up the page (negative). */
  function weightAt(w, h, deg) { var a = deg * RAD; return { x: h * Math.sin(a) - w * Math.cos(a), y: -h * Math.cos(a) - w * Math.sin(a) }; }
  function fate(w, h, deg) { var x = weightAt(w, h, deg).x; return Math.abs(x) < 0.05 ? 'edge' : x > 0 ? 'fall' : 'back'; }

  /* ---------- drawings ---------- */
  var LINE = '#334155', INK = '#0f172a', RED = '#dc2626', WOOD = '#e7b77a';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 2) + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2.5"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + k + ')">' + art + '</g>'; }
  /** Things stand upright with the right edge of the base at 0,0: the base runs from -2w to 0, up is negative y. */
  var THING = {
    wood: function (w, H) { return box(-2 * w, -H, 2 * w, H, WOOD) + path('M' + (-1.4 * w) + ',' + (4 - H) + ' V-4 M' + (-0.6 * w) + ',' + (4 - H) + ' V-4', '#b97f3a', 2); },
    steel: function (w, H) { return box(-2 * w, -H, 2 * w, H, '#94a3b8') + path('M' + (-1.5 * w) + ',' + (12 - H) + ' L' + (-0.7 * w) + ',' + (12 - H + 0.8 * w), '#e2e8f0', 4); },
    carton: function (w, H) { return box(-2 * w, -H, 2 * w, H, '#fcd34d') + path('M' + (-2 * w) + ',' + (-H / 2) + ' H0', '#a16207', 6); },
    milk: function (w, H) { return box(-2 * w, -H, 2 * w, H, '#e0f2fe') + box(-2 * w + 6, -H * 0.62, 2 * w - 12, H * 0.34, '#60a5fa'); },
    bottle: function (w) { return shape('M' + (-2 * w) + ',0 V-62 Q' + (-2 * w) + ',-78 ' + (-w - 8) + ',-86 V-100 H' + (8 - w) + ' V-86 Q0,-78 0,-62 V0 Z', '#ecfeff') + box(-2 * w + 2, -30, 2 * w - 4, 28, '#a16207') + box(-w - 10, -108, 20, 10, '#1d4ed8'); },
    vase: function (w) { return shape('M' + (-2 * w) + ',0 L' + (-2 * w - 6) + ',-58 H6 L0,0 Z', '#c4b5fd') + path('M' + (-w) + ',-58 V-80 M' + (-w) + ',-60 L' + (-w - 22) + ',-90 M' + (-w) + ',-60 L' + (22 - w) + ',-90', '#15803d', 4) +
      [[-w - 24, -96, '#f9a8d4'], [24 - w, -96, '#fda4af'], [-w, -108, '#f472b6']].map(function (f) { return dot(f[0], f[1], 16, f[2], '#9d174d') + dot(f[0], f[1], 5, '#facc15', '#a16207'); }).join(''); },
    lamp: function (w) { return path('M' + (-w) + ',-12 V-92', LINE, 6) + shape('M' + (-w - 22) + ',-88 L' + (-w - 12) + ',-118 H' + (12 - w) + ' L' + (22 - w) + ',-88 Z', '#fde68a') + box(-2 * w, -14, 2 * w, 14, '#475569', 4); },
    /* four shelves; the heavy books stand on shelf `low` (0 = bottom), light things on the others */
    shelf: function (w, H, heavy) {
      var s = box(-2 * w, -H, 2 * w, H, '#fef3c7'), step = H / 4, i;
      for (i = 0; i < 4; i++) {
        var y = -i * step; if (i) s += path('M' + (-2 * w) + ',' + y + ' H0', LINE, 2.5);
        if (heavy.indexOf(i) >= 0) { for (var j = 0; j < 4; j++) s += box(-2 * w + 5 + j * (2 * w - 10) / 4, y - step + 6, (2 * w - 10) / 4, step - 8, ['#7f1d1d', '#1e3a8a', '#14532d', '#7c2d12'][j]); }
        else s += dot(-w, y - 9, 6, '#fbcfe8', '#be185d');
      }
      return s;
    },
    fan: function (w, H) { return path('M' + (-w) + ',-10 V' + (24 - H), LINE, 6) + dot(-w, 24 - H, 24, '#e0f2fe') + path('M' + (-w) + ',' + (24 - H) + ' L' + (-w) + ',' + (6 - H) + ' M' + (-w) + ',' + (24 - H) + ' L' + (16 - w) + ',' + (33 - H) + ' M' + (-w) + ',' + (24 - H) + ' L' + (-w - 16) + ',' + (33 - H), '#0284c7', 8, ' stroke-linecap="round"') + box(-2 * w, -10, 2 * w, 10, '#475569', 4); },
    /* a plant stand: the pot stays the same, the feet spread to the width of the base */
    stand: function (w) { return path('M-' + (w + 12) + ',-52 L-' + (2 * w - 2) + ',-2 M-' + (w - 12) + ',-52 L-2,-2', '#92400e', 7, ' stroke-linecap="round"') + box(-w - 24, -58, 48, 8, WOOD) + shape('M' + (-w - 18) + ',-88 H' + (18 - w) + ' L' + (13 - w) + ',-58 H' + (-w - 13) + ' Z', '#fb923c') + path('M' + (-w) + ',-88 V-112 M' + (-w) + ',-94 L' + (-w - 16) + ',-110 M' + (-w) + ',-94 L' + (16 - w) + ',-110', '#15803d', 5); },
    /* a hand cart from behind, with a list of boxes stacked on it */
    cart: function (w, boxes) {
      var y = -20, s = dot(-2 * w + 7, -7, 7, INK, INK) + dot(-7, -7, 7, INK, INK) + box(-2 * w, -20, 2 * w, 7, '#64748b');
      boxes.forEach(function (b) { s += box(-w - b[0] / 2, y - b[1], b[0], b[1], b[2]); y -= b[1]; });
      return s;
    },
    sacks: function (w, H, cols) { return cols.map(function (c, i) { var y = -i * H / 2; return shape('M' + (-2 * w) + ',' + y + ' Q' + (-2 * w - 6) + ',' + (y - H / 4) + ' ' + (4 - 2 * w) + ',' + (y - H / 2 + 2) + ' H-4 Q6,' + (y - H / 4) + ' 0,' + y + ' Z', c) + path('M' + (-1.4 * w) + ',' + (y - H / 4) + ' H' + (-0.6 * w), LINE, 3); }).join(''); }
  };
  /** One thing leaning by deg about the edge at (ox, oy). show: 0 = thing only, 1 = with the weight point, 2 = also the line straight down from it. */
  function lean(ox, oy, w, h, deg, art, show) {
    var g = weightAt(w, h, deg), s = '<g transform="translate(' + ox + ' ' + oy + ') rotate(' + r1(deg) + ')">' + art + '</g>';
    if (show > 1) s += path('M' + r1(ox + g.x) + ',' + r1(oy + g.y) + ' V' + oy, RED, 4, ' stroke-dasharray="9 6"');
    if (show) s += dot(ox + g.x, oy + g.y, 7, RED, '#ffffff', 'weight');
    return s + dot(ox, oy, 5, '#ffffff', INK, 'rim');
  }
  function ground(y, x1, x2) { return path('M' + x1 + ',' + (y + 2) + ' H' + x2, '#78716c', 5); }
  /** A curved arrow above a thing: right = 1 falls over, right = 0 comes back. */
  function turn(cx, cy, r, right) {
    var a = -125 * RAD, b = -55 * RAD, p = [cx + r * Math.cos(a), cy + r * Math.sin(a)], e = [cx + r * Math.cos(b), cy + r * Math.sin(b)], col = right ? '#b91c1c' : '#166534', k = right ? 1 : -1, t = right ? e : p;
    return path('M' + r1(p[0]) + ',' + r1(p[1]) + ' A' + r + ',' + r + ' 0 0 1 ' + r1(e[0]) + ',' + r1(e[1]), col, 6) + path('M' + r1(t[0] - 15 * k) + ',' + r1(t[1] - 1) + ' L' + r1(t[0]) + ',' + r1(t[1]) + ' L' + r1(t[0] - 1 * k) + ',' + r1(t[1] - 16), col, 6);
  }

  /* ---------- cases ---------- */
  var FATES = { fall: q('Đổ xuống', 'Falls over'), back: q('Dựng trở lại', 'Comes back up'), edge: q('Chênh vênh trên mép', 'Stays poised on its edge') };
  function let1(id, thing, w, h, H, deg, opts, answer, ask, why) { return { id: id, w: w, h: h, deg: deg, art: THING[thing](w, H), cause: fate(w, h, deg), keys: opts, opts: opts.map(function (k) { return FATES[k]; }), answer: answer, ask: ask, why: why }; }
  var LETGO = [
    let1('r1', 'wood', 16, 60, 120, 24, ['back', 'fall', 'edge'], 1, q('Khối gỗ cao, đáy hẹp, đang nghiêng. Con buông tay ra thì sao?', 'A tall wooden block with a narrow base is leaning. What happens when you let go?'), q('Chấm đỏ đã ra ngoài mép O. Trọng lượng kéo khối gỗ quay tiếp ra ngoài.', 'The red dot is already outside the edge O. The weight turns the block further out.')),
    let1('r2', 'carton', 45, 38, 76, 25, ['back', 'edge', 'fall'], 0, q('Thùng mì rộng và thấp, nghiêng cỡ bằng khối gỗ ở câu 1. Con buông tay ra thì sao?', 'A wide, low noodle carton leans about as much as the block in case 1. What happens when you let go?'), q('Chấm đỏ còn ở phía trong mép O. Trọng lượng kéo thùng quay về.', 'The red dot is still inside the edge O. The weight turns the carton back.')),
    let1('r3', 'milk', 30, 40, 80, limit(30, 40), ['edge', 'back', 'fall'], 0, q('Con nghiêng hộp sữa rồi giữ rất khéo. Con nhẹ nhàng buông ra thì sao?', 'You tilt a milk carton and hold it with great care. What happens when you gently let go?'), q('Chấm đỏ nằm ngay phía trên O nên trọng lượng không làm hộp quay. Chỉ cần chạm nhẹ, hộp sẽ ngả về một phía.', 'The red dot is right above O, so the weight does not turn the carton. One light touch sends it either way.')),
    let1('r4', 'bottle', 24, 22, 108, 35, ['edge', 'fall', 'back'], 2, q('Chai nhựa có cát ở đáy. Chai nghiêng nhiều hơn cả khối gỗ ở câu 1. Con buông tay ra thì sao?', 'A plastic bottle has sand in the bottom. It leans even more than the block in case 1. What happens when you let go?'), q('Cát nằm thấp nên chấm đỏ cũng thấp. Nghiêng nhiều mà chấm vẫn ở trong mép O.', 'The sand is low, so the red dot is low too. Even with this big lean it is still inside the edge O.')),
    let1('r5', 'vase', 18, 80, 124, 20, ['edge', 'back', 'fall'], 2, q('Bình hoa đáy nhỏ, bông to và nặng. Bình đang nghiêng một chút. Con buông tay ra thì sao?', 'A vase has a small base and big, heavy flowers. It leans a little. What happens when you let go?'), q('Hoa nặng ở trên cao, đáy lại hẹp. Nghiêng một chút mà chấm đỏ đã ra ngoài mép O.', 'The heavy flowers are high and the base is narrow. A small lean has already taken the red dot outside O.')),
    let1('r6', 'lamp', 30, 28, 118, limit(30, 28), ['back', 'edge', 'fall'], 1, q('Đèn bàn có đế nặng, đang nghiêng rất nhiều. Con nhẹ nhàng buông ra thì sao?', 'A desk lamp with a heavy foot leans a great deal. What happens when you gently let go?'), q('Đế nặng nên phải nghiêng tới mức này chấm đỏ mới lên ngay phía trên O. Thêm một chút nữa là đèn đổ.', 'The foot is heavy, so it takes this much lean to bring the dot right above O. A touch more and the lamp falls.'))
  ];
  var CHANGES = { more: q('Nghiêng được nhiều hơn', 'It can lean further'), less: q('Nghiêng được ít hơn', 'It can lean less'), same: q('Vẫn như cũ', 'Just the same') };
  function chg(id, a, b, artA, artB, opts, answer, ask, why) {   // a, b = [w, h] before and after
    var d = limit(b[0], b[1]) - limit(a[0], a[1]);
    return { id: id, a: a, b: b, artA: artA, artB: artB, cause: Math.abs(d) < 0.05 ? 'same' : d > 0 ? 'more' : 'less', keys: opts, opts: opts.map(function (k) { return CHANGES[k]; }), answer: answer, ask: ask, why: why };
  }
  var T = THING, HAY = '#fde68a', IRON = '#64748b';
  var CHANGE = [
    chg('s1', [24, 84], [24, 36], T.shelf(24, 120, [3]), T.shelf(24, 120, [0]), ['same', 'less', 'more'], 2, q('Giá sách có một hàng sách nặng. Con chuyển hàng sách ấy từ ngăn trên cùng xuống ngăn dưới cùng.', 'A bookcase holds one row of heavy books. You move that row from the top shelf to the bottom shelf.'), q('Chấm đỏ thấp xuống nên phải nghiêng nhiều hơn chấm mới tới mép.', 'The red dot moves down, so it takes more lean to bring it to the edge.')),
    chg('s2', [28, 48], [28, 76], T.fan(28, 92), T.fan(28, 128), ['more', 'less', 'same'], 1, q('Quạt cây đang ở nấc thấp. Con kéo thân quạt lên nấc cao nhất.', 'A standing fan is at its lowest height. You pull it up to the highest.'), q('Đầu quạt lên cao, kéo chấm đỏ lên theo. Nghiêng ít thôi là chấm đã tới mép.', 'The fan head goes up and takes the red dot with it. A small lean already brings the dot to the edge.')),
    chg('s3', [22, 50], [22, 50], T.wood(22, 100), T.steel(22, 100), ['more', 'same', 'less'], 1, q('Con thay khối gỗ bằng khối thép đặc, to y như vậy mà nặng hơn nhiều.', 'You swap the wooden block for a solid steel one, the same size but much heavier.'), q('Khối thép khó xô hơn. Nhưng chấm đỏ vẫn ở giữa khối, nên nghiêng tới cùng một mức là đổ.', 'The steel one is harder to push. But the red dot is still in the middle, so it falls at the same lean.')),
    chg('s4', [22, 56], [38, 56], T.stand(22), T.stand(38), ['more', 'same', 'less'], 0, q('Chậu cây đặt trên giá bốn chân. Bác thợ thay bốn chân đứng thẳng bằng bốn chân xoè rộng, cao như cũ.', 'A plant pot stands on a four-legged stand. The carpenter swaps the straight legs for legs that spread out, just as tall.'), q('Mép đáy lùi ra xa. Chấm đỏ phải đi một đoạn dài hơn mới tới mép.', 'The edge of the base is further out, so the red dot has further to go.')),
    chg('s5', [30, 34], [30, 62], T.cart(30, [[52, 32, IRON]]), T.cart(30, [[52, 32, IRON], [48, 32, IRON], [44, 32, IRON]]), ['less', 'same', 'more'], 0, q('Xe đẩy đang chở một thùng nặng. Con chất thêm hai thùng nặng như thế lên trên.', 'A hand cart carries one heavy box. You stack two more boxes just as heavy on top.'), q('Hàng chất cao đưa chấm đỏ lên cao, còn đáy vẫn rộng như cũ.', 'The tall stack lifts the red dot, while the base stays as wide as before.')),
    chg('s6', [26, 50], [26, 50], T.sacks(26, 100, ['#fca5a5', '#93c5fd']), T.sacks(26, 100, ['#93c5fd', '#fca5a5']), ['less', 'more', 'same'], 2, q('Hai bao gạo to và nặng như nhau, chồng lên nhau. Con đổi bao trên xuống dưới, bao dưới lên trên.', 'Two sacks of rice, equally big and heavy, are stacked. You swap the top one and the bottom one.'), q('Hai bao như nhau nên đổi chỗ xong, chấm đỏ vẫn ở chỗ cũ.', 'The sacks are alike, so after the swap the red dot is where it was.'))
  ];
  var GAMES = [
    { id: 'letgo', task: 'p8tp-t1', name: q('Buông tay thì sao?', 'Let go: what happens?'), rule: q('Vật đang nghiêng quanh mép O (chấm trắng). Chấm đỏ là chỗ ta coi như trọng lượng của vật đặt vào.', 'The object leans about the edge O, the white dot. The red dot is where we may treat its weight as acting.'), cases: LETGO },
    { id: 'change', task: 'p8tp-t2', name: q('Đổi một thứ', 'Change one thing'), rule: q('Bên trái là lúc trước, bên phải là lúc sau. So với lúc trước, vật nghiêng được nhiều hơn hay ít hơn rồi mới đổ?', 'Before is on the left, after on the right. Compared with before, can it lean further or less before it falls?'), cases: CHANGE }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 46, weight: 800, fill: '#b45309' }); }
  function drawLet(c, open) {
    var s = ground(176, 24, 376) + lean(200, 176, c.w, c.h, c.deg, c.art, open ? 2 : 1);
    if (!open) return s + big(340, 80, '?');
    return s + '<g class="found" data-cause="' + c.cause + '">' + (c.cause === 'edge' ? path('M318,58 H364 M330,46 L318,58 330,70 M352,46 L364,58 352,70', '#b45309', 6) : turn(341, 110, 54, c.cause === 'fall')) + '</g>';
  }
  /* Before the guess both stand upright; after it both lean as far as they can: the weight point is right above the edge. */
  function drawChange(c, open) {
    var a = open ? limit(c.a[0], c.a[1]) : 0, b = open ? limit(c.b[0], c.b[1]) : 0, s = ground(176, 14, 190) + ground(176, 210, 386) + path('M200,20 V186', '#cbd5e1', 2);
    return s + (open ? '<g class="found" data-cause="' + c.cause + '">' : '') + lean(open ? 112 : 102 + c.a[0], 176, c.a[0], c.a[1], a, c.artA, open ? 2 : 0) + lean(open ? 308 : 298 + c.b[0], 176, c.b[0], c.b[1], b, c.artB, open ? 2 : 0) + (open ? '</g>' : '');
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'r' ? drawLet(c, open) : drawChange(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-tipping-w', '.p8tp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8tp .wk-seg{flex-wrap:wrap}.p8tp .wk-seg button{min-height:46px;min-width:48px}.p8tp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8tp'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 204, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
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
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, FATES: FATES, CHANGES: CHANGES, LETGO: LETGO, CHANGE: CHANGE, GAMES: GAMES, NEED: NEED, limit: limit, weightAt: weightAt, fate: fate, draw: { THING: THING, lean: lean, ground: ground, turn: turn } };
  KL.registerWidget('p8-tipping/tilt-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
