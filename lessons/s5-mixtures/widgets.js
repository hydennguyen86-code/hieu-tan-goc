/* [Opus] s5-mixtures widgets (Khoa học 5): "s5-mixtures/separation-bench" - bàn tách chất.
 *
 * The child picks a mixture and a tool (buttons only, no dragging) and predicts what will happen. Only the first guess of each
 * mixture-and-tool pair counts: a wrong guess shows the real result, but the pair then stays closed until another, not yet guessed
 * pair is right at its first guess. (Once all 25 pairs have been guessed, any other right guess opens it.) The right button moves from pair to pair.
 * The picture shows the mixture on the left and,
 * on the right, what the tool does to it; a green tick or a red cross says whether the parts came apart.
 * The sentence that explains why is in HTML (wk-msg), not drawn in the SVG.
 *
 * Mixtures: 'sand-water' (cát + nước), 'salt-water' (muối + nước, a solution), 'oil-water' (dầu ăn + nước),
 *           'gravel-sand' (sỏi + cát, dry), 'iron-sand' (mạt sắt + cát, dry).
 * Tools:    'sieve' (rây: holes bigger than a sand grain, smaller than a pebble), 'filter' (giấy lọc),
 *           'settle' (để lắng: leave it still, then pour off / scoop off the top layer), 'magnet' (nam châm),
 *           'sun' (phơi nắng: the water evaporates).
 *
 * Outcome table (kind): 'both' = the two parts end up in different places and both are kept;
 *   'one' = the solid that was mixed in is got back, the water goes off into the air as vapour; 'none' = no separation.
 *                 sieve  filter  settle  magnet  sun
 *   sand-water    none   both    both    none    one     (sand grains go through the sieve holes with the water)
 *   salt-water    none   none    none    none    one     (dissolved salt goes through filter paper; it never settles)
 *   oil-water     none   none    both    none    none    (oil and water both soak through paper; the oil layer is a lid that
 *                                                          keeps the water from evaporating, like an oil overlay in a lab)
 *   gravel-sand   both   none    none    none    none    (dry: nothing passes the paper, nothing to settle or evaporate)
 *   iron-sand     none   none    none    both    none    (iron filings and sand grains are about the same size)
 *
 * Pure model (no DOM, unit-tested): KL.widgets['s5-mixtures/separation-bench'].model
 *   isSolution(mix) -> boolean            separates(mix, method) -> boolean (kind !== 'none')
 *   outcome(mix, method) -> 'both'|'one'|'none'
 *   bestMethods(mix) -> methods of kind 'both' (in METHODS order), or of kind 'one' when there is none
 *   guessOptions(mix, method) -> the four guess buttons in the order shown; accepts(mix, method, value) -> is this guess right?
 *   why(mix, method) -> { vi, en }        sceneSvg(mix, method|null) -> '<svg viewBox="0 0 400 230">'
 *   draw.scene(mix, method, opts) -> inner markup (also used by lesson.js so the pictures match the bench)
 * Picture classes (tests can count them): class="sand" one sand grain, "pebble" one pebble, "iron" one iron filing,
 *   "salt" one salt crystal, "pepper" one pepper grain, "water" a body of water, "oil" an oil layer or drop,
 *   "vap" one dashed ring of water vapour (it cannot be seen), "vessel" a glass outline.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MIXES = ['sand-water', 'salt-water', 'oil-water', 'gravel-sand', 'iron-sand'];
  var METHODS = ['sieve', 'filter', 'settle', 'magnet', 'sun'];
  var LIQUID = { 'sand-water': true, 'salt-water': true, 'oil-water': true, 'gravel-sand': false, 'iron-sand': false };
  var SOLUTION = { 'sand-water': false, 'salt-water': true, 'oil-water': false, 'gravel-sand': false, 'iron-sand': false };
  var TABLE = {
    'sand-water': { sieve: 'none', filter: 'both', settle: 'both', magnet: 'none', sun: 'one' },
    'salt-water': { sieve: 'none', filter: 'none', settle: 'none', magnet: 'none', sun: 'one' },
    'oil-water': { sieve: 'none', filter: 'none', settle: 'both', magnet: 'none', sun: 'none' },
    'gravel-sand': { sieve: 'both', filter: 'none', settle: 'none', magnet: 'none', sun: 'none' },
    'iron-sand': { sieve: 'none', filter: 'none', settle: 'none', magnet: 'both', sun: 'none' }
  };
  var MIX_NAME = {
    'sand-water': { vi: 'Cát + nước', en: 'Sand + water' },
    'salt-water': { vi: 'Muối + nước', en: 'Salt + water' },
    'oil-water': { vi: 'Dầu ăn + nước', en: 'Oil + water' },
    'gravel-sand': { vi: 'Sỏi + cát', en: 'Pebbles + sand' },
    'iron-sand': { vi: 'Mạt sắt + cát', en: 'Iron filings + sand' }
  };
  var METHOD_NAME = {
    sieve: { vi: 'Rây', en: 'Sieve' }, filter: { vi: 'Giấy lọc', en: 'Filter paper' }, settle: { vi: 'Để lắng', en: 'Let it settle' },
    magnet: { vi: 'Nam châm', en: 'Magnet' }, sun: { vi: 'Phơi nắng', en: 'Dry in the sun' }
  };
  function q(vi, en) { return { vi: vi, en: en }; }
  var WHY = {
    'sand-water': {
      sieve: q('Hạt cát nhỏ hơn lỗ rây nên lọt qua cùng với nước. Không tách được.', 'The sand grains are smaller than the holes, so they fall through with the water. It does not work.'),
      filter: q('Giấy lọc giữ cát lại, nước trong chảy xuống cốc. Tách được cả cát và nước.', 'The filter paper keeps the sand. Clear water drips into the glass. You get back both the sand and the water.'),
      settle: q('Để yên một lúc, cát lắng xuống đáy cốc. Gạn nước trong sang cốc khác là tách được.', 'Leave it still for a while and the sand settles at the bottom of the glass. Pour the clear water into another glass: done.'),
      magnet: q('Nam châm không hút cát, cũng không hút nước. Không tách được.', 'A magnet does not pull sand or water. It does not work.'),
      sun: q('Nước bay hơi hết, còn lại cát khô. Được, nhưng chậm và mất nước. Lọc hay để lắng thì giữ được cả nước.', 'The water evaporates and dry sand is left. It works, but it is slow and the water is lost. Filtering or settling keeps the water too.')
    },
    'salt-water': {
      sieve: q('Muối đã tan nên nước muối lọt hết qua lỗ rây. Không tách được.', 'The salt has dissolved, so all the salt water goes through the sieve. It does not work.'),
      filter: q('Muối tan thành những phần rất nhỏ, chui qua giấy lọc cùng nước. Nước dưới cốc vẫn là nước muối. Không tách được.', 'Dissolved salt is in pieces far too small to see. They go through the paper with the water. The glass still holds salt water. It does not work.'),
      settle: q('Để yên bao lâu thì muối cũng không lắng xuống. Nước muối là dung dịch, chỗ nào cũng có muối như nhau.', 'However long you wait, the salt does not sink. Salt water is a solution: there is salt everywhere in it, evenly spread.'),
      magnet: q('Nam châm không hút muối, cũng không hút nước. Không tách được.', 'A magnet does not pull salt or water. It does not work.'),
      sun: q('Nước bay hơi hết, muối còn lại trên khay. Đây là cách lấy muối từ nước muối, giống như làm muối từ nước biển.', 'The water evaporates and the salt is left on the tray. This is how to get salt out of salt water, just like making salt from sea water.')
    },
    'oil-water': {
      sieve: q('Dầu và nước đều là chất lỏng, cùng chảy qua lỗ rây. Không tách được.', 'Oil and water are both liquids, so both run through the sieve. It does not work.'),
      filter: q('Cả dầu ăn và nước đều thấm qua giấy lọc. Không tách được.', 'Both the oil and the water soak through the filter paper. It does not work.'),
      settle: q('Để yên, dầu ăn nổi lên thành một lớp trên mặt nước. Lấy thìa hớt lớp dầu ra là tách được.', 'Leave it still and the oil floats up as a layer on top. Scoop the oil off with a spoon: done.'),
      magnet: q('Nam châm không hút dầu ăn, cũng không hút nước. Không tách được.', 'A magnet does not pull oil or water. It does not work.'),
      sun: q('Lớp dầu phủ kín mặt nước như một cái nắp, nên nước bay hơi rất chậm. Cách này không dùng được.', 'The oil layer covers the water like a lid, so the water evaporates very slowly. This way does not work.')
    },
    'gravel-sand': {
      sieve: q('Viên sỏi to hơn lỗ rây nên nằm lại, hạt cát nhỏ lọt xuống bát. Tách được.', 'The pebbles are bigger than the holes and stay on top. The small sand grains fall into the bowl: done.'),
      filter: q('Hỗn hợp khô, cả sỏi và cát đều nằm lại trên giấy lọc. Không tách được.', 'The mixture is dry. The pebbles and the sand both stay on the filter paper. It does not work.'),
      settle: q('Sỏi và cát đều là chất rắn, để yên bao lâu vẫn lẫn vào nhau. Không tách được.', 'Pebbles and sand are both solids. However long you wait, they stay mixed. It does not work.'),
      magnet: q('Nam châm không hút sỏi, cũng không hút cát. Không tách được.', 'A magnet does not pull pebbles or sand. It does not work.'),
      sun: q('Không có nước để bay hơi. Phơi xong, sỏi và cát vẫn lẫn vào nhau.', 'There is no water to evaporate. After a day in the sun, the pebbles and sand are still mixed.')
    },
    'iron-sand': {
      sieve: q('Hạt mạt sắt và hạt cát nhỏ gần bằng nhau, cùng lọt qua lỗ rây. Không tách được.', 'Iron filings and sand grains are about the same size, so both fall through. It does not work.'),
      filter: q('Hỗn hợp khô, cả mạt sắt và cát đều nằm lại trên giấy lọc. Không tách được.', 'The mixture is dry. The iron and the sand both stay on the filter paper. It does not work.'),
      settle: q('Để yên bao lâu thì mạt sắt và cát vẫn lẫn vào nhau. Không tách được.', 'However long you wait, the iron and the sand stay mixed. It does not work.'),
      magnet: q('Nam châm hút mạt sắt bám lên, cát nằm lại trong khay. Tách được.', 'The magnet pulls the iron filings up, and the sand stays in the tray: done.'),
      sun: q('Không có nước để bay hơi. Phơi xong, mạt sắt và cát vẫn lẫn vào nhau.', 'There is no water to evaporate. After a day in the sun, the iron and sand are still mixed.')
    }
  };

  function check(mix, method) {
    if (!Object.prototype.hasOwnProperty.call(TABLE, mix)) throw new Error('unknown mixture ' + mix);
    if (method != null && METHODS.indexOf(method) < 0) throw new Error('unknown method ' + method);
  }

  /* ---------------------------------------------------------------- drawing (strings, no DOM) */
  var GLASS = '#475569', WATER = '#7dd3fc', BLUE = '#0369a1', CLOUDY = '#e2c993', SAND = '#d97706', SAND_LINE = '#92400e',
    OIL = '#facc15', OIL_LINE = '#a16207', IRON = '#334155', GREEN = '#15803d', RED = '#dc2626', VAP = '#64748b';
  function n1(v) { return +v.toFixed(1); }
  /** small deterministic random numbers, so the same picture is drawn every time */
  function rng(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  function sandGrain(x, y) { return '<circle class="sand" cx="' + n1(x) + '" cy="' + n1(y) + '" r="3.2" fill="' + SAND + '" stroke="' + SAND_LINE + '" stroke-width="1"/>'; }
  function ironBit(x, y, a) {
    return '<rect class="iron" x="' + n1(x - 4) + '" y="' + n1(y - 1.4) + '" width="8" height="2.8" rx="1" fill="' + IRON + '" transform="rotate(' + Math.round(a) + ' ' + n1(x) + ' ' + n1(y) + ')"/>';
  }
  var PEBBLE = ['#a8a29e', '#94a3b8', '#78716c', '#cbd5e1'];
  function pebble(x, y, r, i) {
    return '<ellipse class="pebble" cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(r) + '" ry="' + n1(r * 0.72) + '" fill="' + PEBBLE[i % PEBBLE.length] + '" stroke="#57534e" stroke-width="2"/>';
  }
  function saltCrystal(x, y, w) {
    w = w || 6;
    return '<rect class="salt" x="' + n1(x - w / 2) + '" y="' + n1(y - w / 2) + '" width="' + w + '" height="' + w + '" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>';
  }
  function pepper(x, y) { return '<circle class="pepper" cx="' + n1(x) + '" cy="' + n1(y) + '" r="2.8" fill="#1c1917"/>'; }
  function vap(x, y, r) { return '<circle class="vap" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + (r || 6) + '" fill="none" stroke="' + VAP + '" stroke-width="2.5" stroke-dasharray="4 3"/>'; }
  /** one visible drop (teardrop, point up) */
  function drop(x, y, r, fill, line) {
    return '<path class="drop" d="M' + x + ',' + n1(y - r * 1.7) + ' C' + n1(x + r) + ',' + n1(y - r * 0.4) + ' ' + n1(x + r) + ',' + n1(y + r) + ' ' + x + ',' + n1(y + r) +
      ' C' + n1(x - r) + ',' + n1(y + r) + ' ' + n1(x - r) + ',' + n1(y - r * 0.4) + ' ' + x + ',' + n1(y - r * 1.7) + ' Z" fill="' + (fill || '#38bdf8') + '" stroke="' + (line || BLUE) + '" stroke-width="1.5"/>';
  }
  function sun(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + n1(x + Math.cos(a) * (r + 5)) + '" y1="' + n1(y + Math.sin(a) * (r + 5)) + '" x2="' + n1(x + Math.cos(a) * (r + 13)) + '" y2="' + n1(y + Math.sin(a) * (r + 13)) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
  }
  function tick(x, y, k) { k = k || 1; return '<path class="ok" d="M' + x + ',' + y + ' l' + 10 * k + ',' + 12 * k + ' l' + 20 * k + ',-' + 26 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 6 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 22 * k; return '<path class="no" d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 6 * k + '" stroke-linecap="round"/>'; }
  function arrow(x1, y1, x2, y2, color, width) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13;
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + n1(x2 - L * Math.cos(a - 0.5)) + ',' + n1(y2 - L * Math.sin(a - 0.5)) + ' L' + x2 + ',' + y2 + ' L' + n1(x2 - L * Math.cos(a + 0.5)) + ',' + n1(y2 - L * Math.sin(a + 0.5)) +
      '" fill="none" stroke="' + (color || '#64748b') + '" stroke-width="' + (width || 5) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** curved arrow from (x1,y1) to (x2,y2) through control point (cx,cy) */
  function carrow(x1, y1, cx, cy, x2, y2, color) {
    var a = Math.atan2(y2 - cy, x2 - cx), L = 13;
    return '<path d="M' + x1 + ',' + y1 + ' Q' + cx + ',' + cy + ' ' + x2 + ',' + y2 + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + n1(x2 - L * Math.cos(a - 0.5)) + ',' + n1(y2 - L * Math.sin(a - 0.5)) + ' L' + x2 + ',' + y2 + ' L' + n1(x2 - L * Math.cos(a + 0.5)) + ',' + n1(y2 - L * Math.sin(a + 0.5)) +
      '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  /** glass with straight sloping sides: top width wt, bottom width wb, height h, bottom at y = b (same as s4-water) */
  function vessel(cx, b, wt, wb, h) {
    return {
      cx: cx, b: b, h: h,
      half: function (y) { return wb / 2 + (wt - wb) / 2 * (y / h); },
      body: function (y0, y1, fill, opacity, cls) {   // band between heights y0 < y1 above the bottom, inside the glass
        var a = this.half(y0) - 3, c = this.half(y1) - 3;
        return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="M' + n1(cx - a) + ',' + n1(b - y0) + ' L' + n1(cx + a) + ',' + n1(b - y0) + ' L' + n1(cx + c) + ',' + n1(b - y1) +
          ' L' + n1(cx - c) + ',' + n1(b - y1) + ' Z" fill="' + fill + '"' + (opacity != null ? ' fill-opacity="' + opacity + '"' : '') + '/>';
      },
      surface: function (y, color) {
        return '<line x1="' + n1(cx - this.half(y) + 3) + '" y1="' + n1(b - y) + '" x2="' + n1(cx + this.half(y) - 3) + '" y2="' + n1(b - y) + '" stroke="' + (color || BLUE) + '" stroke-width="2.5"/>';
      },
      outline: function () {
        return '<path class="vessel" d="M' + n1(cx - wt / 2 - 4) + ',' + (b - h) + ' L' + n1(cx - wt / 2) + ',' + (b - h + 4) + ' L' + n1(cx - wb / 2) + ',' + b + ' L' + n1(cx + wb / 2) + ',' + b +
          ' L' + n1(cx + wt / 2) + ',' + (b - h + 4) + ' L' + n1(cx + wt / 2 + 4) + ',' + (b - h) + '" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
      }
    };
  }
  /** grains scattered inside a glass between heights y0..y1 (they stay inside the sloping walls) */
  function scatter(V, y0, y1, n, seed, one) {
    var r = rng(seed), s = '';
    for (var i = 0; i < n; i++) {
      var y = y0 + r() * (y1 - y0), w = V.half(y) - 10;
      s += one(V.cx - w + r() * 2 * w, V.b - y, i);
    }
    return s;
  }
  /** a low heap of n grains on the bottom of a glass or a tray, centred at cx, bottom y = b */
  function heapOn(cx, b, n, w, one, rowH) {
    var s = '', k = 0, row = 0, step = 7.5;
    rowH = rowH || 6;
    while (k < n) {
      var inRow = Math.max(2, Math.round(w / step) - row * 2);
      for (var i = 0; i < inRow && k < n; i++, k++) s += one(cx - (inRow - 1) * step / 2 + i * step, b - 4 - row * rowH, k);
      row++;
    }
    return s;
  }

  /** liquid mixture inside a vessel V filled to level L. state: 'stirred' (just mixed) or 'settled' (left still) */
  function liquidIn(V, mix, L, state, seed) {
    var s = '';
    if (mix === 'sand-water') {
      if (state === 'stirred') {
        s += V.body(3, L, CLOUDY, 0.8, 'water cloudy');
        s += scatter(V, 14, L - 8, 12, seed || 7, sandGrain) + heapOn(V.cx, V.b, 12, V.half(8) * 1.1, sandGrain, 5);
      } else {
        s += V.body(3, L, WATER, 0.55, 'water') + V.body(3, 14, SAND, 0.9, 'sand-layer');
        s += heapOn(V.cx, V.b + 2, 6, V.half(8) * 1.4, sandGrain, 5);
      }
      return s + V.surface(L);
    }
    if (mix === 'salt-water') return V.body(3, L, WATER, 0.55, 'water') + V.surface(L);
    if (mix === 'oil-water') {
      var o = state === 'stirred' ? 4 : Math.max(9, Math.round(L * 0.14));   // stirred: most of the oil is in drops
      s += V.body(3, L - o, WATER, 0.55, 'water') + V.body(L - o, L, OIL, 0.95, 'oil');
      if (state === 'stirred') {
        var r = rng(seed || 3);
        for (var i = 0; i < 6; i++) {
          var y = 12 + (i + r()) * (L - o - 22) / 6, w = V.half(y) - 14;
          s += '<ellipse class="oil" cx="' + n1(V.cx + (i % 2 ? 1 : -1) * w * (0.15 + 0.7 * r())) + '" cy="' + n1(V.b - y) + '" rx="7" ry="5" fill="' + OIL + '" stroke="' + OIL_LINE + '" stroke-width="1.5"/>';
        }
      }
      return s + V.surface(L, OIL_LINE) + V.surface(L - o, OIL_LINE);
    }
    return '';
  }
  /** a dry mixture heaped on a tray (tray top edge at y, width w) */
  function trayShape(cx, y, w) {
    return '<path d="M' + (cx - w / 2) + ',' + y + ' L' + (cx + w / 2) + ',' + y + ' L' + (cx + w / 2 - 10) + ',' + (y + 20) + ' L' + (cx - w / 2 + 10) + ',' + (y + 20) + ' Z" fill="#e2e8f0" stroke="' + GLASS + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function dryHeap(mix, cx, y, w, parts, seed) {   // parts: which to draw ('both', 'sand', 'iron', 'pebbles')
    var r = rng(seed || 11), s = '', i, hw = w / 2 - 14, H = Math.min(30, w / 7), n = Math.round(w / 2.6);
    function inHeap() {   // a point in a low mound above the tray edge y
      var u = r() * 2 - 1, x = cx + u * hw, hmax = H * (1 - u * u);
      return [x, y - 3 - r() * hmax];
    }
    var mound = mix === 'iron-sand' && parts === 'both' ? '#d6c7b0' : '#f5d9a8';
    if (parts !== 'iron' && parts !== 'pebbles') s += '<path d="M' + n1(cx - hw - 6) + ',' + y + ' Q' + cx + ',' + n1(y - 2 * H) + ' ' + n1(cx + hw + 6) + ',' + y + ' Z" fill="' + mound + '"/>';
    if (parts === 'both' || parts === 'sand') for (i = 0; i < n; i++) { var p = inHeap(); s += sandGrain(p[0], p[1]); }
    if (mix === 'iron-sand' && (parts === 'both' || parts === 'iron')) for (i = 0; i < Math.round(n * 0.55); i++) { var p2 = inHeap(); s += ironBit(p2[0], p2[1], r() * 180); }
    if (mix === 'gravel-sand' && (parts === 'both' || parts === 'pebbles')) {
      var xs = [-0.7, -0.35, 0, 0.35, 0.7, -0.5, 0.15, 0.5];
      xs.forEach(function (u, k) { var hy = H * (1 - u * u) * (k < 5 ? 0.35 : 0.8); s += pebble(cx + u * hw, y - 8 - hy, Math.min(9, w / 14) + (k % 3) * 1.5, k); });
    }
    return s;
  }
  function tray(mix, cx, y, w, parts, seed) { return dryHeap(mix, cx, y, w, parts || 'both', seed) + trayShape(cx, y, w); }

  /** the mixture before anything is done to it: a glass for liquids, a tray for dry mixtures */
  function beforeAt(mix, cx, b, big) {
    if (LIQUID[mix]) {
      var V = big ? vessel(cx, b, 150, 124, 150) : vessel(cx, b, 92, 74, 104), L = big ? 112 : 76;
      return liquidIn(V, mix, L, 'stirred', big ? 5 : 9) + V.outline();
    }
    return tray(mix, cx, b - 20, big ? 240 : 104, 'both', big ? 13 : 17);
  }

  /* ---- the five tools; each draws in the right part of a 400 x 230 scene (x 140..392, y 0..216) ---- */
  function sieveScene(mix, kind) {
    var s = '', i;
    /* bowl below */
    var bowl = 'M188,160 L352,160 Q352,214 270,214 Q188,214 188,160 Z';
    var fillLine = 'M194,174 L346,174 Q342,208 270,208 Q198,208 194,174 Z';
    if (LIQUID[mix]) {
      var col = mix === 'sand-water' ? CLOUDY : WATER, op = mix === 'sand-water' ? 0.85 : 0.6;
      s += '<path class="water" d="' + fillLine + '" fill="' + col + '" fill-opacity="' + op + '"/>';
      if (mix === 'oil-water') s += '<path class="oil" d="M194,174 L346,174 L345,183 L195,183 Z" fill="' + OIL + '"/>';
      if (mix === 'sand-water') s += heapOn(270, 210, 16, 70, sandGrain, 5);
    } else {
      s += heapOn(270, 210, mix === 'iron-sand' ? 14 : 20, 90, sandGrain, 5);
      if (mix === 'iron-sand') { var r = rng(23); for (i = 0; i < 10; i++) s += ironBit(228 + r() * 84, 200 - r() * 10, r() * 180); }
    }
    s += '<path d="' + bowl + '" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round"/>';
    /* what falls through the holes */
    if (LIQUID[mix]) {
      var dc = mix === 'oil-water' ? [WATER, OIL, WATER] : [WATER, WATER, WATER];
      [238, 270, 302].forEach(function (x, k) { s += drop(x, 118 + (k % 2) * 18, 5, dc[k], dc[k] === OIL ? OIL_LINE : BLUE); });
      if (mix === 'sand-water') s += sandGrain(254, 140) + sandGrain(288, 124);
    } else {
      s += sandGrain(244, 120) + sandGrain(266, 140) + sandGrain(292, 116) + sandGrain(306, 136);
      if (mix === 'iron-sand') s += ironBit(254, 128, 30) + ironBit(282, 146, 120);
    }
    /* the sieve: a round frame with a mesh bottom (holes bigger than a sand grain, smaller than a pebble) */
    if (mix === 'gravel-sand') {
      [[214, 8.5], [236, 9.5], [258, 8], [280, 10], [302, 8.5], [324, 9], [226, 9], [270, 9.5], [312, 8]].forEach(function (p, k) {
        s += pebble(p[0], k < 6 ? 88 : 76, p[1], k);
      });
    }
    s += '<path d="M186,56 L196,98 L344,98 L354,56" fill="none" stroke="#a16207" stroke-width="5" stroke-linejoin="round"/>';
    s += '<line x1="196" y1="98" x2="344" y2="98" stroke="#78350f" stroke-width="4" stroke-dasharray="7 5"/>';
    for (i = 0; i < 4; i++) s += '<line x1="' + (206 + i * 40) + '" y1="98" x2="' + (206 + i * 40) + '" y2="102" stroke="#78350f" stroke-width="2"/>';
    s += '<line x1="354" y1="60" x2="390" y2="50" stroke="#a16207" stroke-width="7" stroke-linecap="round"/>';
    void kind;
    return s;
  }
  function filterScene(mix, kind, blank) {
    var s = '', Vg = vessel(270, 214, 96, 80, 62);
    /* glass below: what went through the paper */
    if (!blank && LIQUID[mix]) {
      s += Vg.body(3, 34, WATER, 0.55, 'water');
      if (mix === 'oil-water') s += Vg.body(26, 34, OIL, 0.95, 'oil');
      s += Vg.surface(34, mix === 'oil-water' ? OIL_LINE : BLUE);
      s += drop(270, 160, 4.5, mix === 'oil-water' ? OIL : WATER, mix === 'oil-water' ? OIL_LINE : BLUE);
    }
    s += Vg.outline();
    /* funnel with a cone of filter paper */
    function half(y) { return 62 * (114 - y) / 70; }   // half width of the paper cone at height y (tip at y = 114)
    if (!blank && LIQUID[mix]) {
      var col = mix === 'sand-water' ? CLOUDY : WATER;
      s += '<path class="water" d="M' + n1(270 - half(66)) + ',66 L' + n1(270 + half(66)) + ',66 L' + n1(270 + half(96)) + ',96 L' + n1(270 - half(96)) + ',96 Z" fill="' + col + '" fill-opacity="0.7"/>';
      if (mix === 'oil-water') s += '<path class="oil" d="M' + n1(270 - half(66)) + ',66 L' + n1(270 + half(66)) + ',66 L' + n1(270 + half(72)) + ',72 L' + n1(270 - half(72)) + ',72 Z" fill="' + OIL + '"/>';
    }
    s += '<path d="M208,44 L332,44 L270,114 Z" fill="#ffffff" fill-opacity="0.55" stroke="#94a3b8" stroke-width="2"/><path d="M252,44 L270,114" stroke="#cbd5e1" stroke-width="2"/>';
    if (!blank) {
      if (mix === 'sand-water') {
        s += '<path class="sand-layer" d="M' + n1(270 - half(96)) + ',96 L' + n1(270 + half(96)) + ',96 L270,114 Z" fill="' + SAND + '" fill-opacity="0.85"/>';
        [[256, 99], [270, 99], [284, 99], [263, 105], [277, 105], [270, 110]].forEach(function (p) { s += sandGrain(p[0], p[1]); });
      }
      if (!LIQUID[mix]) {   // a dry mixture just sits on the paper
        var r = rng(31), i;
        for (i = 0; i < 26; i++) { var y = 70 + r() * 38, w = half(y) - 6; s += sandGrain(270 - w + r() * 2 * w, y); }
        if (mix === 'iron-sand') for (i = 0; i < 12; i++) { var y2 = 72 + r() * 34, w2 = half(y2) - 6; s += ironBit(270 - w2 + r() * 2 * w2, y2, r() * 180); }
        if (mix === 'gravel-sand') [[252, 74], [276, 70], [298, 76], [262, 92], [284, 90]].forEach(function (p, k) { s += pebble(p[0], p[1], 9, k); });
      }
    }
    s += '<path class="funnel" d="M198,38 L342,38 L277,118 L277,150 L263,150 L263,118 Z" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round"/>';
    void kind;
    return s;
  }
  function settleScene(mix, kind) {
    var s = '';
    /* a little hourglass: "wait a while" */
    s += '<path d="M152,22 L176,22 L164,40 L176,58 L152,58 L164,40 Z" fill="#fef3c7" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M157,54 L171,54 L164,46 Z" fill="' + SAND + '"/>';
    if (!LIQUID[mix]) return s + tray(mix, 270, 184, 210, 'both', 41);
    var V = vessel(234, 212, 110, 90, 140), L = 104;
    s += liquidIn(V, mix, L, 'settled') + V.outline();
    if (kind === 'both' && mix === 'sand-water') {   // pour the clear water off into a second glass
      var V2 = vessel(350, 212, 66, 54, 84);
      s += V2.body(3, 52, WATER, 0.55, 'water') + V2.surface(52) + V2.outline();
      s += carrow(262, 92, 318, 54, 344, 116, BLUE);
    }
    if (kind === 'both' && mix === 'oil-water') {   // scoop the oil off the top with a spoon into a small bowl
      s += '<path d="M318,186 L382,186 Q382,212 350,212 Q318,212 318,186 Z" fill="#f1f5f9" stroke="' + GLASS + '" stroke-width="3"/>' +
        '<path class="oil" d="M322,192 L378,192 Q374,208 350,208 Q326,208 322,192 Z" fill="' + OIL + '"/>';
      s += '<line x1="246" y1="98" x2="318" y2="34" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>' +
        '<ellipse class="oil" cx="240" cy="104" rx="14" ry="7" fill="' + OIL + '" stroke="#64748b" stroke-width="2.5"/>';
      s += carrow(330, 58, 372, 100, 352, 172, OIL_LINE);
    }
    return s;
  }
  function magnetScene(mix, kind) {
    var s = '';
    if (LIQUID[mix]) {
      var V = vessel(270, 214, 124, 104, 84);
      s += liquidIn(V, mix, 62, 'stirred', 13) + V.outline();
    } else if (kind === 'both') {
      s += tray(mix, 270, 190, 200, 'sand', 51);
    } else {
      s += tray(mix, 270, 190, 200, 'both', 51);
    }
    /* horseshoe magnet, opening downwards */
    s += '<path d="M240,96 L240,58 A30,30 0 0 1 300,58 L300,96" fill="none" stroke="' + RED + '" stroke-width="22"/>' +
      '<rect x="229" y="88" width="22" height="16" fill="#cbd5e1" stroke="' + GLASS + '" stroke-width="2"/><rect x="289" y="88" width="22" height="16" fill="#cbd5e1" stroke="' + GLASS + '" stroke-width="2"/>';
    if (kind === 'both' && mix === 'iron-sand') {   // the filings cling to both poles
      var r = rng(61);
      [240, 300].forEach(function (x) {
        for (var i = 0; i < 9; i++) s += ironBit(x - 12 + r() * 24, 108 + r() * 16, 60 + r() * 60);
      });
      s += arrow(270, 168, 270, 132, '#64748b', 4);
    }
    return s;
  }
  function sunScene(mix, kind) {
    var s = sun(178, 42, 18), r = rng(71), i;
    s += '<path d="M182,176 L362,176 L350,198 L194,198 Z" fill="#e2e8f0" stroke="' + GLASS + '" stroke-width="3" stroke-linejoin="round"/>';
    if (mix === 'salt-water') {   // kind 'one': salt left on the tray, vapour going up
      for (i = 0; i < 18; i++) s += saltCrystal(204 + r() * 136, 188 - r() * 6, 6);
      [[232, 0], [272, 1], [312, 0]].forEach(function (p) {
        s += '<path class="salt" d="M' + (p[0] - 20) + ',186 Q' + p[0] + ',150 ' + (p[0] + 20) + ',186 Z" fill="#ffffff" stroke="#64748b" stroke-width="2"/>';
      });
    } else if (mix === 'sand-water') {
      s += '<path class="sand-layer" d="M196,192 Q272,170 348,192 Z" fill="' + SAND + '" fill-opacity="0.85"/>';
      for (i = 0; i < 14; i++) s += sandGrain(214 + r() * 116, 190 - r() * 6);
    } else if (mix === 'oil-water') {   // kind 'none': the oil layer is a lid on the water
      s += '<path class="water" d="M188,180 L356,180 L348,194 L196,194 Z" fill="' + WATER + '" fill-opacity="0.75"/>' +
        '<path class="oil" d="M186,177 L358,177 L356,182 L188,182 Z" fill="' + OIL + '"/>';
    } else {
      s += dryHeap(mix, 272, 178, 170, 'both', 81);
    }
    if (kind !== 'none') [[222, 150], [256, 132], [292, 146], [326, 128], [240, 108], [306, 104]].forEach(function (p) { s += vap(p[0], p[1]); });
    return s;
  }

  /** whole scene inner markup (400 x 230 area). opts: { result: false } hides the tick/cross; { blank: true } empty tool */
  function scene(mix, method, opts) {
    check(mix, method);
    opts = opts || {};
    if (!method) return beforeAt(mix, 200, 214, true);
    var kind = TABLE[mix][method], s = beforeAt(mix, 62, 200) + arrow(118, 134, 146, 134, '#64748b', 4);
    s += method === 'sieve' ? sieveScene(mix, kind) : method === 'filter' ? filterScene(mix, kind, opts.blank) :
      method === 'settle' ? settleScene(mix, kind) : method === 'magnet' ? magnetScene(mix, kind) : sunScene(mix, kind);
    if (opts.result !== false && !opts.blank) s += kind === 'none' ? cross(362, 14) : tick(358, 36);
    return s;
  }
  function sceneSvg(mix, method) {
    return '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="230" rx="16" fill="#f8fafc"/>' + scene(mix, method) + '</svg>';
  }

  /* ---------------------------------------------------------------- model */
  var STAY_OPTIONS = [
    { value: 'solid', label: q('Chất rắn tách riêng ra', 'The solid ends up apart') },
    { value: 'top', label: q('Lớp nhẹ nổi lên trên để hớt ra', 'A light layer floats up to scoop off') },
    { value: 'pass', label: q('Cả hai cùng lọt hoặc thấm qua', 'Both pass or soak through') },
    { value: 'mixed', label: q('Ở nguyên đó, vẫn lẫn vào nhau', 'Both stay put, still mixed') }
  ];
  /** with the magnet the first group is about sticking to it */
  var STICK = { value: 'stick', label: q('Có chất dính vào nam châm', 'Something sticks to the magnet') };
  /* Place of the right button for sieve, filter, settle, magnet, sun: it changes from pair to pair. */
  var PLACE = {
    'sand-water': [3, 0, 2, 1, 3], 'salt-water': [0, 1, 3, 0, 2], 'oil-water': [2, 3, 1, 2, 0], 'gravel-sand': [1, 2, 0, 3, 1], 'iron-sand': [0, 1, 2, 3, 0]
  };
  function stayKey(mix, method) {
    check(mix, method);
    if (!method) throw new Error('method needed');
    var k = TABLE[mix][method];
    if (k !== 'none') return method === 'magnet' ? 'stick' : mix === 'oil-water' && method === 'settle' ? 'top' : 'solid';
    if (method === 'sieve' || (method === 'filter' && LIQUID[mix])) return 'pass';
    return 'mixed';
  }
  /** Oil on water in the sun: the oil does lie on top, so that guess is right as well. */
  function accepts(mix, method, value) { return value === stayKey(mix, method) || (mix === 'oil-water' && method === 'sun' && value === 'top'); }
  function guessOptions(mix, method) {
    var key = stayKey(mix, method), all = STAY_OPTIONS.map(function (o) { return method === 'magnet' && o.value === 'solid' ? STICK : o; });
    var rest = all.filter(function (o) { return o.value !== key; });
    rest.splice(PLACE[mix][METHODS.indexOf(method)], 0, all.filter(function (o) { return o.value === key; })[0]);
    return rest;
  }
  var model = {
    MIXES: MIXES, METHODS: METHODS, MIX_NAME: MIX_NAME, METHOD_NAME: METHOD_NAME, STAY_OPTIONS: STAY_OPTIONS,
    /** true only for a liquid with something dissolved in it, evenly, that cannot be seen: here salt water */
    isSolution: function (mix) { check(mix); return SOLUTION[mix]; },
    isLiquid: function (mix) { check(mix); return LIQUID[mix]; },
    outcome: function (mix, method) { check(mix, method); if (!method) throw new Error('method needed'); return TABLE[mix][method]; },
    separates: function (mix, method) { return model.outcome(mix, method) !== 'none'; },
    stayKey: stayKey,
    accepts: accepts,
    guessOptions: guessOptions,
    bestMethods: function (mix) {
      check(mix);
      var both = METHODS.filter(function (m) { return TABLE[mix][m] === 'both'; });
      return both.length ? both : METHODS.filter(function (m) { return TABLE[mix][m] === 'one'; });
    },
    why: function (mix, method) { check(mix, method); return WHY[mix][method]; },
    sceneSvg: sceneSvg,
    /* drawing helpers shared with lesson.js so the lesson pictures match the bench */
    draw: { scene: scene, vessel: vessel, liquidIn: liquidIn, tray: tray, dryHeap: dryHeap, trayShape: trayShape, heapOn: heapOn, scatter: scatter,
      sandGrain: sandGrain, ironBit: ironBit, pebble: pebble, saltCrystal: saltCrystal, pepper: pepper, vap: vap, drop: drop, sun: sun,
      tick: tick, cross: cross, arrow: arrow, carrow: carrow, rng: rng, filterScene: filterScene, sieveScene: sieveScene, settleScene: settleScene,
      magnetScene: magnetScene, sunScene: sunScene }
  };

  /* ---------------------------------------------------------------- widget */
  function bench(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { mix: 'sand-water', method: null, showBest: false, seen: {} };
    var TASK = { 'sand-water|filter': 'filter-sand', 'salt-water|filter': 'salt-filter', 'salt-water|sun': 'salt-sun', 'iron-sand|magnet': 'magnet', 'oil-water|settle': 'oil-settle' };
    /* First guesses: guess[pair] = the guess now standing; tried[pair] = guessed at least once; closed[pair] = wrong, waits for a right
     * first guess at another pair. */
    var guess = {}, tried = {}, closed = {}, freed = false;
    function pair() { return st.mix + '|' + st.method; }
    function reopen() {
      var keys = Object.keys(closed);
      keys.forEach(function (k) { delete closed[k]; delete guess[k]; });
      return keys.length > 0;
    }
    function choose(value) {
      var key = pair(), first = !tried[key];
      if (key in guess) return;
      guess[key] = value; tried[key] = true; st.seen[key] = true; freed = false;
      var ok = accepts(st.mix, st.method, value);
      if (ok) {
        if (first || allTried()) freed = reopen();
        if (TASK[key]) ctx.done(TASK[key]);
      } else {
        closed[key] = true;
        /* nothing left to guess: open the other closed pairs (or this one, when it is the only one) */
        if (allTried() && Object.keys(guess).length === MIXES.length * METHODS.length && Object.keys(closed).length > 1) {
          delete closed[key]; reopen(); closed[key] = true; guess[key] = value;
        }
      }
      render();
    }
    function allTried() { return Object.keys(tried).length === MIXES.length * METHODS.length; }

    KL.ui.addStyle('s5-mixtures', '.sm5-bench .wk-btn,.sm5-bench .wk-seg button{min-height:48px;font-size:1rem;padding:.35rem .8rem}' +
      '.sm5-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}.sm5-bench .sm5-fig{max-width:520px;margin:0 auto}' +
      '.sm5-bench .wk-seg{flex-wrap:wrap}');
    var wrap = h('div.sm5-bench');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o, i) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); box.children[i].focus(); } }, bi(o.label)));   // keep the keyboard on the same button
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), redraw: draw };
    }
    var mixSeg = seg({ vi: '1. Chọn hỗn hợp', en: '1. Choose a mixture' }, MIXES.map(function (k) { return { value: k, label: MIX_NAME[k] }; }),
      function () { return st.mix; }, function (v) { st.mix = v; st.method = null; st.showBest = false; freed = false; toolSeg.redraw(); render(); }, 'mixture');
    var toolSeg = seg({ vi: '2. Chọn dụng cụ', en: '2. Choose a tool' }, METHODS.map(function (k) { return { value: k, label: METHOD_NAME[k] }; }),
      function () { return st.method; }, function (v) { st.method = v; freed = false; if (closed[pair()] && Object.keys(guess).length === MIXES.length * METHODS.length) reopen(); render(); }, 'method');
    var guessBox = h('div.wk-seg', { role: 'group', 'data-role': 'predict' });
    var guessNode = h('div.wk-group', null, [bi({ vi: '3. Đoán trước: chuyện gì xảy ra?', en: '3. Predict first: what happens?' }, 'span', 'wk-label'), guessBox]);
    function drawGuess() {
      guessNode.hidden = !st.method;
      KL.ui.clear(guessBox);
      if (!st.method) return;
      var mine = guess[pair()];
      guessOptions(st.mix, st.method).forEach(function (o) {
        var b = h('button', { type: 'button', 'aria-pressed': mine === o.value ? 'true' : 'false', 'data-value': o.value, onclick: function () { choose(o.value); } }, bi(o.label));
        if (mine) b.disabled = true;   // only the first guess counts
        guessBox.appendChild(b);
      });
    }
    var fig = h('div'), out = h('div.wk-readout', { 'data-role': 'readout' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var bestBtn = h('button.wk-btn', { type: 'button', 'data-role': 'best', onclick: function () { st.showBest = true; render(); } },
      bi({ vi: 'Cách hay nhất là gì?', en: 'What is the best way?' }));
    var bestOut = h('div.wk-msg', { 'data-role': 'best-out' });
    wrap.appendChild(h('div.wk-controls', null, [mixSeg.node, toolSeg.node, guessNode]));
    wrap.appendChild(fig);
    wrap.appendChild(out);
    wrap.appendChild(msg);
    wrap.appendChild(h('div.sm5-row', null, [bestBtn]));
    wrap.appendChild(bestOut);

    function names(list) {
      return { vi: list.map(function (m) { return METHOD_NAME[m].vi.toLowerCase(); }).join(' hoặc '), en: list.map(function (m) { return METHOD_NAME[m].en.toLowerCase(); }).join(' or ') };
    }
    function render() {
      var mix = st.mix, m = st.method, name = MIX_NAME[mix], showResult = Boolean(m && guess[pair()]);
      drawGuess();
      var div = h('div.sm5-fig', { role: 'img', 'aria-label': KL.i18n.plain(showResult ? { vi: name.vi + ', dùng ' + METHOD_NAME[m].vi.toLowerCase(), en: name.en + ', using ' + METHOD_NAME[m].en.toLowerCase() } : name) });
      div.innerHTML = sceneSvg(mix, showResult ? m : null);
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      KL.ui.clear(fig).appendChild(div);
      KL.ui.clear(out);
      out.appendChild(bi(model.isSolution(mix)
        ? { vi: name.vi + ': dung dịch (muối tan hết, không nhìn thấy)', en: name.en + ': a solution (the salt dissolved; you cannot see it)' }
        : { vi: name.vi + ': hỗn hợp, không phải dung dịch', en: name.en + ': a mixture, not a solution' }, 'span', 'wk-value'));
      if (showResult) {
        var k = model.outcome(mix, m);
        var rightGuess = accepts(mix, m, guess[pair()]);
        out.appendChild(bi(k === 'none' ? { vi: 'Không tách được', en: 'Does not separate' } : k === 'one' ? { vi: 'Lấy lại được chất rắn, nước bay mất', en: 'The solid comes back; the water goes into the air' } : { vi: 'Tách được', en: 'Separates' }, 'span', 'wk-value'));
        var w = model.why(mix, m), note = closed[pair()] && allTried()
          ? Object.keys(guess).length === MIXES.length * METHODS.length
            ? { vi: ' Con chọn lại dụng cụ này để đoán lần nữa.', en: ' Choose this tool again to have another guess.' }
            : { vi: ' Cặp này tạm khoá. Con đoán đúng ở một cặp khác còn mở thì nó mở lại.', en: ' This pair is closed for now. Get another open pair right to open it again.' }
          : closed[pair()]
          ? { vi: ' Cặp này tạm khoá. Con đoán đúng ngay lần đầu ở một cặp chưa thử thì nó mở lại.', en: ' This pair is closed for now. Get a pair you have not tried right at the first guess to open it again.' }
          : freed ? { vi: ' Cặp đã khoá nay mở lại rồi.', en: ' The closed pair is open again.' } : { vi: '', en: '' };
        KL.ui.clear(msg).appendChild(bi({
          vi: (rightGuess ? 'Đúng như con đoán! ' : 'Khác với dự đoán của con. ') + w.vi + note.vi,
          en: (rightGuess ? 'Your prediction matches! ' : 'Different from your prediction. ') + w.en + note.en
        }));
      } else if (m) {
        KL.ui.clear(msg).appendChild(bi({ vi: 'Trước khi xem kết quả, con đoán xem chuyện gì xảy ra khi chọn “' + METHOD_NAME[m].vi.toLowerCase() + '”?', en: 'Before seeing the result, predict what happens with “' + METHOD_NAME[m].en.toLowerCase() + '”.' }));
      } else {
        KL.ui.clear(msg).appendChild(bi({ vi: 'Con chọn một dụng cụ để thử tách hỗn hợp này.', en: 'Choose a tool to try to separate this mixture.' }));
      }
      /* the best way is told only when the child has seen it work */
      bestBtn.hidden = !model.bestMethods(mix).every(function (k) { return st.seen[mix + '|' + k]; });
      KL.ui.clear(bestOut);
      bestOut.hidden = !st.showBest;
      if (st.showBest) {
        var b = model.bestMethods(mix), nm = names(b);
        bestOut.appendChild(bi({ vi: 'Với ' + name.vi.toLowerCase() + ', nên dùng: ' + nm.vi + '.', en: 'For ' + name.en.toLowerCase() + ', use: ' + nm.en + '.' }));
      }
    }
    render();
    return { destroy: function () {} };
  }
  bench.model = model;

  KL.registerWidget('s5-mixtures/separation-bench', bench);
})(typeof window !== 'undefined' ? window : globalThis);
