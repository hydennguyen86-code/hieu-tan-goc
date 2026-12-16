/* [Qoder-dot9] s3-states — Ba thể của nước. Mở rộng cho lớp 3: TNXH 3 (CT 2018) không có bài này;
 * khớp Khoa học 4 (KNTT) Bài 2 "Sự chuyển thể của nước và vòng tuần hoàn của nước trong tự nhiên".
 * Rắn – lỏng – hơi khác nhau ở HÌNH và ở chỗ chúng chiếm. Đá tan, nước sôi, hơi gặp vung lạnh hoá giọt.
 * Hình trước, chữ sau (SPEC §21): nhãn Việt trong khung 400 cỡ 22 trở lên, chữ thấp nhất là 22.
 * Sửa bố cục (v2): khung thẻ tự nới chiều cao theo baseline chữ thấp nhất (dòng tiếng Anh nằm dưới dòng Việt
 * một cỡ chữ nên bị viewBox cắt), dời nhãn sát mép phải vào trong, sơ đồ tổng kết xếp lại 3 nhãn và cao 420.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var T = S.t, cardFrame = S.card, arrow = S.arrow;
  /* card() dùng chung của KL.svg cắt mọi thứ vượt chiều cao viewBox, còn KL.svg.t (js/svg.js:156-163) đặt dòng
   * tiếng Anh thấp hơn dòng tiếng Việt ~1 cỡ chữ: nhãn đáy bị cụt ở chế độ có chữ Anh. Quét mọi <text> trong
   * inner, lấy baseline thấp nhất rồi nới khung vừa đủ (không đổi cỡ chữ, không đổi nội dung, không đổi số hạt). */
  function card(inner, height) {
    var re = /<text[^>]* y="(-?[\d.]+)"[^>]* font-size="([\d.]+)"/g, m, low = 0;
    while ((m = re.exec(inner))) low = Math.max(low, Math.ceil(parseFloat(m[1]) + parseFloat(m[2]) * 0.28));
    return cardFrame(inner, Math.max(height || 220, low + 10));
  }
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', RED = '#be123c', GREEN = '#15803d', AMBER = '#b45309';
  var ICE = '#cfe9f7', ICEL = '#5b9ec4', WATER = '#7dd3fc', WATERL = '#0369a1', STEAM = '#cbd5e1';

  function q(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 22, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function picture(c) { return { svg: c.svg, alt: c.alt }; }

  /* ---------- tiny drawing kit (everything is hand-drawn SVG, no pictures from the internet) ---------- */
  function grid(x0, y0, nx, ny, dx, dy, r, fix) {
    var s = '';
    for (var row = 0; row < ny; row++) for (var col = 0; col < nx; col++) {
      s += '<circle cx="' + (x0 + col * dx) + '" cy="' + (y0 + row * dy) + '" r="' + (r || 6) + '" fill="' +
        (fix ? '#ffffff' : WATERL) + '" stroke="' + (fix ? ICEL : 'none') + '" stroke-width="' + (fix ? 3 : 0) + '"/>';
    }
    return s;
  }
  function scatter(x0, y0, w, h, n, seed, r) {
    var s = '';
    for (var i = 0; i < n; i++) {
      s += '<circle cx="' + Math.round(x0 + ((i * 53 + seed * 17) % w)) + '" cy="' + Math.round(y0 + ((i * 37 + seed * 11) % h)) +
        '" r="' + (r || 6) + '" fill="' + WATERL + '"/>';
    }
    return s;
  }
  /* rải đều mà không thành hàng (dãy tỉ lệ vàng): dùng cho nước lỏng và hơi */
  function loose(x0, y0, w, h, n, r) {
    var s = '';
    for (var i = 0; i < n; i++) {
      s += '<circle cx="' + Math.round(x0 + ((i * 0.618034) % 1) * w) + '" cy="' + Math.round(y0 + (i + 0.5) / n * h) +
        '" r="' + (r || 6) + '" fill="' + WATERL + '"/>';
    }
    return s;
  }
  function bonds(x0, y0, nx, ny, dx, dy) {
    var s = '';
    for (var row = 0; row < ny; row++) for (var col = 0; col < nx; col++) {
      var x = x0 + col * dx, y = y0 + row * dy;
      if (col + 1 < nx) s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + dx) + '" y2="' + y + '" stroke="' + ICEL + '" stroke-width="3"/>';
      if (row + 1 < ny) s += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + dy) + '" stroke="' + ICEL + '" stroke-width="3"/>';
    }
    return s;
  }
  function cup(x, y, w, h) {
    return '<path d="M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w - 8) + ',' + (y + h) + ' Q' + (x + w - 10) + ',' + (y + h + 8) + ' ' + (x + w - 20) + ',' + (y + h + 8) +
      ' L' + (x + 20) + ',' + (y + h + 8) + ' Q' + (x + 10) + ',' + (y + h + 8) + ' ' + (x + 8) + ',' + (y + h) + ' Z" fill="#ffffff" fill-opacity="0.6" stroke="' + MUTED + '" stroke-width="4"/>';
  }
  function bowl(x, y, w, h) {
    return '<path d="M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' Q' + (x + w - 6) + ',' + (y + h) + ' ' + (x + w - 30) + ',' + (y + h) +
      ' L' + (x + 30) + ',' + (y + h) + ' Q' + (x + 6) + ',' + (y + h) + ' ' + x + ',' + y + ' Z" fill="#ffffff" fill-opacity="0.6" stroke="' + MUTED + '" stroke-width="4"/>';
  }
  function plate(x, y, w) {
    return '<path d="M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w - 16) + ',' + (y + 20) + ' L' + (x + 16) + ',' + (y + 20) + ' Z" fill="#ffffff" fill-opacity="0.6" stroke="' + MUTED + '" stroke-width="4"/>';
  }
  function pool(x, y, w, h, fill) {
    return '<ellipse cx="' + (x + w / 2) + '" cy="' + (y + h / 2) + '" rx="' + (w / 2) + '" ry="' + (h / 2) + '" fill="' + (fill || WATER) + '" fill-opacity="0.8"/>';
  }
  function iceCube(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + ICE + '" stroke="' + ICEL + '" stroke-width="4"/>' +
      '<path d="M' + (x + 10) + ',' + (y + 16) + ' h' + (w - 34) + '" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>';
  }
  function steam(x, y, n, color) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<path d="M' + (x + i * 40) + ',' + y + ' q12,-14 0,-26 q-12,-12 0,-24" fill="none" stroke="' + (color || MUTED) + '" stroke-width="4" stroke-linecap="round"/>';
    return s;
  }
  function drops(x, y, n, r) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<path d="M' + (x + i * 26) + ',' + y + ' q-' + (r + 1) + ',' + (r * 2) + ' 0,' + (r * 2.4) + ' q' + (r + 1) + ',-' + (r * 0.5) + ' 0,-' + (r * 2.4) + ' Z" fill="' + WATERL + '"/>';
    return s;
  }
  function bubble(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" fill-opacity="0.85" stroke="' + WATERL + '" stroke-width="3"/>';
  }
  function flame(x, y) {
    return '<path d="M' + x + ',' + (y + 26) + ' q-16,-12 -6,-26 q2,10 8,12 q-2,-14 8,-22 q4,16 14,20 q8,4 6,16 z" fill="' + AMBER + '" stroke="' + RED + '" stroke-width="3"/>';
  }

  /* ---------- card 1: the solid keeps its shape ---------- */
  var cardSolid = art(card(
    '<ellipse cx="200" cy="196" rx="152" ry="20" fill="#e2e8f0"/>' +
    iceCube(126, 88, 148, 100) + bonds(148, 110, 6, 4, 21, 24) + grid(148, 110, 6, 4, 21, 24, 6, true) +
    lbl(200, 32, 'Đá: thể rắn', 'Ice: the solid state', ICEL) +
    lbl(200, 238, 'Giữ nguyên hình', 'Keeps its own shape', ICEL), 254),
  q('Khối đá nằm trên đĩa, bên trong là 24 hạt nước xếp thành hàng đều nhau.',
    'An ice block sits on a plate. Inside, 24 water dots stand in even rows.'),
  q('Đá vẫn giữ nguyên hình của nó.',
    'Ice keeps its own shape.'));

  /* ---------- card 2: the liquid takes the shape of its container ---------- */
  var cardShape = art(card(
    cup(38, 108, 74, 88) + grid(54, 120, 4, 6, 16, 14, 4, false) +
    bowl(150, 140, 118, 56) + grid(166, 150, 6, 4, 19, 13, 4, false) +
    plate(288, 168, 98) + grid(292, 174, 12, 2, 8, 10, 4, false) +
    lbl(200, 32, 'Cùng 24 hạt nước', 'The same 24 water dots', BLUE) +
    lbl(75, 236, 'Cốc', 'Glass', MUTED) + lbl(209, 236, 'Bát', 'Bowl', MUTED) + lbl(337, 236, 'Đĩa', 'Plate', MUTED), 254),
  q('Ba vật chứa khác nhau: cốc cao, bát rộng, đĩa phẳng. Mỗi cái chở đúng 24 hạt nước.',
    'Three containers: a tall glass, a wide bowl, a flat plate. Each one holds exactly 24 water dots.'),
  q('Nước lỏng loang theo vật chứa.', 'Water takes the shape of its container.'));

  /* ---------- card 3: the vapour spreads everywhere ---------- */
  var cardGas = art(card(
    '<rect x="34" y="68" width="332" height="138" rx="10" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="4"/>' +
    '<path d="M60,168 h84 l-8,34 H68 Z" fill="' + STEAM + '" stroke="' + MUTED + '" stroke-width="4"/>' +
    steam(74, 164, 2, AMBER) + loose(124, 80, 228, 114, 24, 6) +
    lbl(200, 32, 'Hơi nước bay đi đâu?', 'Where does the vapour go?', BLUE) +
    lbl(200, 238, 'Lan kín cả phòng', 'Spreads through the room', RED), 254),
  q('Hơi không chờ trong cốc: nó bay lên rồi lan khắp phòng.',
    'Vapour does not stay in the cup: it rises and spreads through the room.'),
  q('Hơi bay lan, không theo hình cốc.', 'Vapour spreads, ignoring the cup.'));

  /* ---------- card 4: every state takes up room ---------- */
  var cardSpace = art(card(
    cup(56, 92, 96, 104) + pool(66, 104, 76, 84) + grid(80, 118, 3, 5, 22, 16, 6, false) +
    '<path d="M188,120 q22,-10 34,6" fill="none" stroke="' + MUTED + '" stroke-width="4"/>' +
    '<circle cx="232" cy="140" r="17" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' +
    arrow(232, 164, 232, 196, MUTED, 5) +
    cup(250, 92, 110, 104) + pool(260, 100, 90, 78) + grid(272, 116, 3, 4, 26, 16, 6, false) +
    '<circle cx="296" cy="166" r="15" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' +
    drops(352, 96, 3, 6) +
    lbl(200, 32, 'Nước chiếm chỗ', 'Water takes up room', BLUE) +
    lbl(104, 236, 'Cốc đầy', 'Full glass', MUTED) + lbl(306, 236, 'Tràn ra ngoài', 'It spills out', RED), 254),
  q('Cốc đầy nước. Thả hòn sỏi vào thì nước tràn: cả hai đều cần chỗ.',
    'The glass is full. Drop in a stone and water spills out, because the stone needs room and so does the water.'),
  q('Đá, nước, hơi đều chiếm chỗ.', 'Ice, water and vapour all take room.'));

  /* ---------- card 5: ice melts in a warm hand ---------- */
  var cardMelt = art(card(
    '<path d="M46,150 q-14,-6 -12,-22 q2,-14 16,-12 q4,-14 18,-8 q6,-12 18,-4 h44 q14,2 12,18 l-2,26 q-2,18 -20,18 H74 q-22,0 -28,-16 z" fill="#fed7aa" stroke="' + AMBER + '" stroke-width="4"/>' +
    iceCube(72, 96, 92, 64) + grid(84, 110, 6, 4, 15, 15, 4, true) +
    arrow(172, 146, 210, 146, MUTED, 5) + lbl(191, 96, 'ấm', 'warm', AMBER) +
    pool(216, 118, 150, 60) + loose(240, 124, 102, 48, 24, 5) +
    lbl(200, 32, 'Đá tan thành nước', 'Ice melts into water', AMBER) +
    lbl(110, 236, '24 hạt xếp hàng', '24 dots in rows', ICEL) + lbl(291, 236, '24 hạt trôi tự do', '24 dots run free', BLUE), 254),
  q('Nắm viên đá trong tay: hơi ấm làm đá tan. Vẫn đúng 24 hạt, chỉ là chúng rời hàng và chảy được.',
    'Hold an ice cube: the warmth of the hand melts it. Still the same 24 dots; they just leave the rows and start to flow.'),
  q('Đá tan vì được sưởi ấm.', 'Ice melts because it warms up.'));

  /* ---------- card 6: boiling water makes vapour ---------- */
  var cardBoil = art(card(
    '<path d="M112,116 L288,116 L274,196 Q272,208 258,208 H142 Q128,208 126,196 Z" fill="' + STEAM + '" stroke="' + MUTED + '" stroke-width="5"/>' +
    '<path d="M126,140 L274,140 L264,192 Q263,200 254,200 H146 Q137,200 136,192 Z" fill="' + WATER + '"/>' +
    bubble(160, 180, 9) + bubble(200, 168, 11) + bubble(238, 182, 8) + bubble(182, 152, 7) +
    flame(186, 212) + flame(214, 212) +
    steam(168, 112, 3, AMBER) +
    lbl(200, 32, 'Nước sôi ở 100 °C', 'Water boils at 100 °C', RED) +
    lbl(392, 150, 'Bọt hơi', 'Bubbles', RED, 'end'), 254),
  q('Khi nước sôi, bọt sủi lên mặt rồi vỡ ra. Trong bọt đó là hơi nước, giống hơi trong ấm đang bốc lên.',
    'Boiling water puffs bubbles up and they burst at the surface. Each bubble holds vapour, the same rising cloud from the spout.'),
  q('Sôi: bọt hơi nổi lên.', 'Boiling: vapour bubbles rise.'));

  /* ---------- card 7: vapour meets the cold lid ---------- */
  var cardLid = art(card(
    '<path d="M104,138 L296,138 L282,206 Q280,216 266,216 H134 Q120,216 118,206 Z" fill="' + STEAM + '" stroke="' + MUTED + '" stroke-width="5"/>' +
    '<path d="M118,158 L282,158 L274,202 Q273,210 264,210 H136 Q127,210 126,202 Z" fill="' + WATER + '"/>' +
    '<path d="M96,130 a104,26 0 0 1 208,0 Z" fill="' + STEAM + '" stroke="' + MUTED + '" stroke-width="5"/>' +
    '<rect x="184" y="84" width="32" height="18" rx="9" fill="' + MUTED + '"/>' +
    steam(140, 152, 2, WATERL) + steam(230, 152, 2, WATERL) +
    drops(150, 132, 6, 6) +
    arrow(214, 120, 214, 104, BLUE, 5) + arrow(300, 150, 320, 222, BLUE, 5) +
    lbl(200, 46, 'Hơi gặp vung lạnh', 'Vapour meets the cold lid', BLUE) +
    lbl(352, 244, 'Giọt chạy ra', 'Drops run out', BLUE, 'end'), 254),
  q('Hơi nước bay lên, chạm vung lạnh thì hoá giọt. Giọt lớn dần, chảy xuống mép vung rồi nhỏ xuống.',
    'Vapour rises, touches the cold lid and turns into drops. The drops grow, slide to the rim and fall.'),
  q('Hơi gặp vung mát hoá thành giọt.', 'Vapour meets the cool lid and turns to drops.'));

  /* ---------- card 8: breathing on cold glass ---------- */
  var cardBreath = art(card(
    '<rect x="196" y="62" width="150" height="150" rx="10" fill="' + WATER + '" fill-opacity="0.35" stroke="' + WATERL + '" stroke-width="5"/>' +
    '<path d="M214,80 q26,-10 52,0" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="96" cy="126" r="36" fill="#fed7aa" stroke="' + AMBER + '" stroke-width="4"/>' +
    '<circle cx="84" cy="118" r="5" fill="' + INK + '"/><circle cx="106" cy="118" r="5" fill="' + INK + '"/>' +
    '<path d="M80,144 q16,10 32,0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    arrow(134, 150, 190, 150, MUTED, 5) + lbl(162, 100, 'thổi', 'blow', MUTED) +
    scatter(212, 92, 120, 106, 24, 2, 5) +
    lbl(200, 32, 'Hơi thở gặp gương lạnh', 'Warm breath on cold glass', BLUE) +
    lbl(200, 236, 'Gương mờ vì giọt nhỏ', 'The mirror fogs with tiny drops', WATERL), 254),
  q('Thổi hơi ấm vào gương lạnh, gương mờ đi. Hơi nước trong hơi thở gặp lạnh đã hoá thành giọt li ti.',
    'Warm breath on a cold mirror fogs it. The vapour in the breath met the cold surface and became tiny drops.'),
  q('Hơi thở cũng có nước.', 'Breath holds water too.'));

  /* ---------- summary map: one water, three shapes ---------- */
  var figMap = (function () {
    function cell(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
    function row(r, pic, vi, en, color) {
      var y = 54 + r * 110;
      return cell(16, y, 120, 84, '#f0f9ff', color) + pic(y) + lbl(150, y + 40, vi, en, color, 'start') +
        (r < 2 ? arrow(60, y + 86, 60, y + 108, AMBER, 5) + arrow(96, y + 108, 96, y + 86, BLUE, 5) : '');
    }
    return '<svg viewBox="0 0 400 536" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="536" rx="16" fill="#f8fafc"/>' +
      lbl(200, 30, 'Một chất, ba thể', 'One water, three states', BLUE) +
      row(0, function (y) { return iceCube(38, y + 14, 76, 56) + grid(52, y + 30, 4, 2, 16, 18, 5, true); },
        'Rắn: giữ hình', 'Solid: keeps its shape', ICEL) +
      row(1, function (y) { return cup(44, y + 10, 64, 56) + pool(50, y + 20, 52, 42) + loose(58, y + 24, 36, 34, 9, 4); },
        'Lỏng: theo vật chứa', 'Liquid: fits its container', WATERL) +
      row(2, function (y) { return '<rect x="28" y="' + (y + 10) + '" width="96" height="64" rx="8" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="3"/>' + loose(36, y + 16, 80, 52, 12, 4); },
        'Hơi: bay khắp nơi', 'Gas: spreads everywhere', RED) +
      lbl(200, 398, 'Nóng lên: tan, rồi sôi', 'Heating: melts, then boils', AMBER) +
      lbl(200, 444, 'Lạnh đi: hoá giọt, đóng đá', 'Cooling: drops, then ice', BLUE) +
      '<path d="M40,478 h320" stroke="' + MUTED + '" stroke-width="3"/>' +
      lbl(200, 506, 'Cả ba đều chiếm chỗ', 'All three take up room', INK) + '</svg>';
  })();

  function choice(text, feedback, correct) { return { text: text, feedback: feedback, correct: !!correct }; }
  function question(id, type, kind, prompt, options, explain) {
    return { id: id, type: type, kind: kind, prompt: prompt, options: options, explain: explain };
  }
  function review(id, front, back) { return { id: id, front: front, back: back }; }
  function search(lang, title, term) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term) };
  }

  /* ---------- Added 12/12/2026 (Tự soạn; TN&XH 3 (CT 2018) không có bài này, nội dung theo Khoa học 4 (Kết nối tri thức), Bài 2; words and pictures our own) ---------- */
  /* practice, after p-count: two open cups, same water level, one in the sun and one in the shade; only a "?" (no level drop drawn) */
  function openCup(x, y) {
    /* glass 64 wide, 70 tall; the water top sits at y + 30 in both cups */
    return cup(x, y, 64, 70) +
      '<path class="water" d="M' + (x + 4) + ',' + (y + 30) + ' L' + (x + 60) + ',' + (y + 30) + ' L' + (x + 56) + ',' + (y + 70) + ' L' + (x + 8) + ',' + (y + 70) + ' Z" fill="' + WATER + '" fill-opacity="0.85"/>' +
      '<line class="level" x1="' + (x + 4) + '" y1="' + (y + 30) + '" x2="' + (x + 60) + '" y2="' + (y + 30) + '" stroke="' + WATERL + '" stroke-width="3"/>';
  }
  var figSunShade = card(
    '<rect x="14" y="14" width="172" height="166" rx="14" fill="#fefce8" stroke="#eab308" stroke-width="2"/>' +
    '<rect x="214" y="14" width="172" height="166" rx="14" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<g class="sun"><circle cx="52" cy="48" r="18" fill="#facc15" stroke="#d97706" stroke-width="3"/>' +
      [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) {
        var r = a * Math.PI / 180, c = Math.cos(r), d = Math.sin(r);
        return '<line x1="' + (52 + 24 * c).toFixed(1) + '" y1="' + (48 + 24 * d).toFixed(1) + '" x2="' + (52 + 32 * c).toFixed(1) + '" y2="' + (48 + 32 * d).toFixed(1) + '" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>';
      }).join('') + '</g>' +
    '<g class="tree"><rect x="340" y="40" width="12" height="130" fill="#92400e"/>' +
      '<ellipse cx="300" cy="48" rx="80" ry="26" fill="#4ade80" stroke="' + GREEN + '" stroke-width="3"/></g>' +
    '<ellipse class="shade" cx="296" cy="168" rx="70" ry="8" fill="#cbd5e1"/>' +
    openCup(72, 88) + openCup(264, 88) +
    T(200, 108, '?', '?', { size: 34, weight: 800, fill: '#ea580c' }) +
    lbl(104, 210, 'Ngoài nắng', 'In the sun', AMBER) + lbl(296, 210, 'Trong râm', 'In the shade', MUTED), 236);

  /* apply, after a-leaf: a 6-cell tray of liquid water, an arrow "Qua đêm" and a box with "?" (no ice drawn) */
  var figIceTray = (function () {
    var cells = '';
    for (var j = 0; j < 2; j++) for (var i = 0; i < 3; i++) {
      var x = 26 + i * 48, y = 70 + j * 44;
      cells += '<rect class="cell" x="' + x + '" y="' + y + '" width="42" height="38" rx="6" fill="#ffffff" stroke="' + WATERL + '" stroke-width="2"/>' +
        '<path class="water" d="M' + (x + 3) + ',' + (y + 14) + ' q9,-5 18,0 t18,0 V' + (y + 35) + ' H' + (x + 3) + ' Z" fill="' + WATER + '"/>';
    }
    return card(
      '<rect class="tray" x="18" y="62" width="156" height="104" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + cells +
      arrow(190, 128, 272, 128, '#ea580c') +
      lbl(230, 88, 'Qua đêm', 'Overnight', AMBER) +
      '<rect class="box" x="288" y="62" width="94" height="104" rx="12" fill="#ffffff" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 6"/>' +
      T(335, 128, '?', '?', { size: 40, weight: 800, fill: '#ea580c' }) +
      lbl(96, 200, 'Khay nước', 'Water tray', BLUE), 226);
  })();

  KL.registerLesson({
    id: 's3-states', version: 7, minutes: 20, owner: 'Qoder-dot9',
    summary: q('Nước là một chất nhưng có ba thể: đá rắn, nước lỏng, hơi. Đổi nóng hay lạnh thì đổi thể.',
      'Water is one substance with three states: solid ice, liquid water, vapour. Heating or cooling switches them.'),
    terms: [
      q('thể rắn', 'solid state'),
      q('thể lỏng', 'liquid state'),
      { vi: 'thể khí', en: 'gaseous state', note: q('hơi nước, bay lan khắp nơi', 'water vapour, drifting everywhere') },
      { vi: 'nóng chảy', en: 'melts', note: q('đá thành nước vì ấm lên', 'ice turns to water as it warms') },
      { vi: 'bay hơi', en: 'evaporates', note: q('nước thành hơi, nóng thì nhanh hơn', 'water becomes vapour, faster when warm') },
      { vi: 'ngưng tụ', en: 'condenses', note: q('hơi gặp lạnh hoá giọt', 'vapour meets cold and becomes drops') },
      { vi: 'chiếm chỗ', en: 'takes up space', note: q('choán một khoảng, không ai ngồi cùng được', 'it fills a room; two things cannot share it') },
      q('hình dạng', 'shape')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Dạy và Học TH', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm: nước ở thể rắn, lỏng và khí', en: 'Experiment: water as a solid, liquid and gas' },
        url: 'https://www.youtube.com/watch?v=9ivkmhxsTpo' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-16',
        title: { vi: 'Nước đá tan, nước sôi bốc hơi khi đun và làm lạnh', en: 'Ice melts, water boils away when heated or cooled' },
        url: 'https://www.youtube.com/watch?v=HW96zA-sL2M' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Bay hơi, ngưng tụ, đông đặc, nóng chảy', en: 'Evaporating, condensing, freezing and melting' },
        url: 'https://www.youtube.com/watch?v=fTbHRuXh4nw' },
      search('en', q('Thí nghiệm đá tan và hơi nước', 'Melting ice and vapour'), 'three states of water experiment for kids ice melt evaporation condensation')
    ],
    steps: {
      hook: {
        scenario: q('Mẹ lấy khay đá từ tủ lạnh, bỏ mấy viên vào cốc. Con để cốc trên bàn và chơi.',
          'Mum takes the ice tray out of the fridge and drops cubes into a cup. The cup sits on the table while you play.'),
        figure: picture(cardMelt),
        prompt: q('Sau một tiếng, trong cốc còn gì?', 'After one hour, what is inside the cup?'),
        options: [
          { text: q('Chỉ còn nước, không còn viên đá', 'Only water, no cubes left') },
          { text: q('Vẫn nguyên viên đá như lúc đầu', 'The same ice cubes as before') },
          { text: q('Cốc khô hẳn, mất hết nước', 'The cup is dry, the water vanished') }
        ],
        answer: 0,
        reveal: q('Viên đá tan thành nước. Cùng phòng, cùng cốc, chỉ khác là đá đã được sưởi ấm.',
          'The cubes melted into water. Same room, same cup; the ice was simply warmed up.')
      },
      explore: {
        widget: 's3-states/water-changer',
        intro: q('Cốc nước trong hình có nhiệt kế. Bấm “Lạnh hơn” hoặc “Nóng hơn”, đậy vung rồi đổ ra bát, xem nước đổi gì.',
          'The cup has a thermometer. Press “Cooler” or “Hotter”, put the lid on, pour it out and watch what changes.'),
        tasks: [
          { id: 'ice', auto: true, text: q('Hạ nhiệt độ cho tới khi nước đóng đá.', 'Cool the water until it turns to ice.') },
          { id: 'melt', auto: true, text: q('Cho khối đá tan thành nước lỏng.', 'Warm the ice until it melts into water.') },
          { id: 'boil', auto: true, text: q('Đun tới 100 °C để nước sôi và bốc hơi.', 'Heat to 100 °C so the water boils and steams.') },
          { id: 'lid', auto: true, text: q('Đậy vung khi nước đang sôi, nhìn mặt trong vung.', 'Cover the boiling pot and look inside the lid.') },
          { id: 'shape', auto: true, text: q('Đổ nước ra hai vật khác nhau, xem hình đổi.', 'Pour the water into two other things and watch its shape.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Ba thể khác nhau thế nào?', 'How are the three states different?'), items: [cardSolid, cardShape, cardGas, cardSpace] },
        { type: 'callout', kind: 'myth', text: q('“Đám trắng từ miệng ấm là hơi nước.” Mắt không thấy hơi nước đâu cả. Đám trắng ấy là triệu giọt nước rất nhỏ, như sương mù.',
          '“The white cloud above the kettle is water vapour.” Eyes cannot see vapour at all. That cloud is millions of tiny drops, like fog.') },
        { type: 'check', question: question('c-shape', 'multi', 'explain',
          q('Việc nào cho thấy nước lỏng chảy theo hình vật chứa? Chọn tất cả ý đúng.', 'Which show liquid water taking the shape of its container? Choose all that are right.'), [
            choice(q('Rót nước từ cốc sang bát', 'Pouring water from a glass into a bowl'), q('Nước loang vừa đủ đáy bát.', 'The water spreads across the bowl floor.'), true),
            choice(q('Nghiêng chai cho nước chảy vào ly', 'Tilting the bottle so water runs into a cup'), q('Nước đổi hình theo cái ly.', 'The water changes shape with the cup.'), true),
            choice(q('Nhỏ nước ra đĩa, loang thành vũng', 'Letting drops spread on a plate'), q('Vũng nước phẳng theo mặt đĩa.', 'The puddle flattens along the plate.'), true),
            choice(q('Viên đá nằm nguyên trên đĩa', 'An ice cube sitting unchanged on a plate'), q('Đá là thể rắn nên giữ hình của nó.', 'Ice is solid, so it keeps its own shape.')),
            choice(q('Hơi nước lan kín cả phòng', 'Vapour spreading through the whole room'), q('Hơi bay khắp nơi chứ không nằm theo đáy bình.', 'Vapour drifts everywhere instead of following a container floor.'))
          ], q('Chỉ nước lỏng mới ôm theo hình vật chứa; đá thì giữ hình, hơi thì bay đi.',
            'Only liquid water hugs its container; ice keeps its shape and vapour drifts away.')) },
        { type: 'chain', title: q('Nước đổi thể quanh nhà', 'Changing state around the house'), items: [cardMelt, cardBoil, cardLid, cardBreath] },
        { type: 'callout', kind: 'myth', text: q('“Phơi quần áo ướt là nước biến mất.” Nước không mất. Nó bay hơi vào không khí, rồi gặp lạnh lại thành giọt như hơi thở trên gương.',
          '“Wet clothes lose their water.” The water does not vanish. It evaporates into the air, then turns back to drops on something cold.') },
        { type: 'check', question: question('c-lid', 'mcq', 'explain',
          q('Vì sao mặt trong của vung nồi có những giọt nước?', 'Why are there drops on the inside of a pot lid?'), [
            choice(q('Hơi nước gặp vung lạnh, hoá giọt', 'Vapour meets the cold lid and turns to drops'), q('Vung mát hơn hơi nước nên hơi ngưng lại.', 'The lid is cooler than the vapour, so the vapour condenses.'), true),
            choice(q('Nước trong nồi bắn mạnh lên dính vào vung', 'Water from the pot splashes up and sticks to the lid'), q('Nước sôi có bắn, nhưng giọt phủ đều cả vung thì đến từ hơi, không từ tia nước.', 'Boiling does splash, but drops covering the whole lid come from vapour, not from splashes.')),
            choice(q('Vung còn ướt từ lần rửa bát trước', 'The lid is still wet from the last washing-up'), q('Vung khô khi đặt lên nồi, giọt xuất hiện thêm dần lúc nước sôi.', 'A dry lid gains drops while the water boils.'))
          ], q('Hơi gặp lạnh thì hoá giọt. Đó là ngưng tụ.', 'Cold turns vapour back into drops: condensation.')) },
        { type: 'callout', kind: 'warning', text: q('Nhờ người lớn đun nước. Đừng tự sờ ấm hay mở nắp khi sôi; cẩn thận cốc thuỷ tinh. Tự thử thì con chỉ dùng nước ấm.',
          'Ask an adult to boil water. Never touch the kettle or lift a boiling lid, and be careful with glass cups. On your own, use warm water only.') },
        { type: 'callout', kind: 'model', text: q('Hình vẽ chỉ dùng 24 hạt cho mỗi cốc nước. Thật thì một giọt đã chứa vô số hạt nhỏ hơn nhiều.',
          'Each drawing uses only 24 dots per cup of water. One real drop already holds far more, much smaller particles.') },
        { type: 'callout', kind: 'tip', text: q('Sau mỗi lần đổi nhiệt độ, con nói to: “Nước đang ở thể gì, nó giữ hình hay loang ra?”. Nói thành câu là nhớ lâu.',
          'After each temperature change, say out loud: “Which state is the water in now? Does it keep shape or spread?” Saying the sentence makes it stick.') }
      ] },
      summary: {
        links: [{ lesson: 's3-materials', note: { vi: 'Ôn lại tính chất các vật liệu quanh con.', en: 'Review properties of everyday materials.' } }],
        figure: { svg: figMap, alt: q('Ba ô: khối đá giữ hình, cốc nước ôm theo đáy, hơi bay trong phòng; mũi tên nóng lên và lạnh đi.',
          'Three boxes: an ice block keeping shape, water following its glass, vapour filling a room; arrows for heating and cooling.') },
        keyPoints: [
          art(cardSolid.svg, cardSolid.alt, q('Đá rắn, giữ nguyên hình.', 'Ice keeps its shape.')),
          art(cardShape.svg, cardShape.alt, q('Nước lỏng theo vật chứa.', 'Liquid follows its container.')),
          art(cardGas.svg, cardGas.alt, q('Hơi bay lan khắp phòng.', 'Vapour fills the room.')),
          art(cardSpace.svg, cardSpace.alt, q('Cả ba đều chiếm chỗ.', 'All three take room.')),
          art(cardBoil.svg, cardBoil.alt, q('Nóng nữa thì sôi.', 'More heat: it boils.')),
          art(cardLid.svg, cardLid.alt, q('Gặp lạnh, hơi hoá giọt.', 'Cold makes drops.'))
        ]
      },
      practice: { questions: [
        { id: 'p-route', type: 'order', kind: 'explain',
          prompt: q('Xếp bốn bước từ viên đá tới giọt nước trên vung.', 'Put the four steps in order, from ice cube to lid drops.'),
          items: [
            { text: q('Viên đá trong cốc', 'The ice cube in the cup') },
            { text: q('Đá tan thành nước', 'The ice melts into water') },
            { text: q('Nước sôi bốc hơi', 'Boiling water makes vapour') },
            { text: q('Hơi gặp lạnh hoá giọt', 'Vapour meets cold and drops form') }
          ],
          wrongFeedback: q('Cần nóng trước rồi mới sôi; muốn có giọt thì phải gặp lạnh.', 'First it warms, then it boils; drops only appear when something cold is met.'),
          explain: q('Ấm lên làm đá tan; nóng nữa làm nước sôi; gặp lạnh thì hơi hoá giọt.', 'Warming melts ice, more heat boils it, cold turns the vapour back to drops.') },
        { id: 'p-sort', type: 'classify', kind: 'explain',
          prompt: q('Những thứ này là nước ở thể nào?', 'Which state of water is each of these?'),
          buckets: [
            { id: 'solid', label: q('Rắn', 'Solid') },
            { id: 'liquid', label: q('Lỏng', 'Liquid') },
            { id: 'gas', label: q('Hơi', 'Gas') }
          ],
          items: [
            { text: q('Viên nước đá', 'An ice cube'), bucket: 'solid', feedback: q('Đá cứng, giữ nguyên hình.', 'Ice is stiff and keeps its shape.') },
            { text: q('Que kem', 'A popsicle'), bucket: 'solid', feedback: q('Còn lạnh thì còn cứng.', 'While cold, it stays hard.') },
            { text: q('Nước trong cốc', 'Water in a cup'), bucket: 'liquid', feedback: q('Chảy được, ôm theo hình cốc.', 'It flows and follows the cup.') },
            { text: q('Giọt mưa trên lá', 'A raindrop on a leaf'), bucket: 'liquid', feedback: q('Vẫn là nước, chỉ đóng thành giọt.', 'Still water, gathered into a drop.') },
            { text: q('Khoảng trong suốt sát vòi ấm sôi', 'The clear gap right at a boiling spout'), bucket: 'gas', feedback: q('Sát vòi chưa thấy gì: đó là hơi nước, mắt không thấy.', 'Nothing shows right at the spout: that is vapour, which eyes cannot see.') },
            { text: q('Làn mờ trắng khi thở ra trời lạnh', 'The white mist of your breath on a cold day'), bucket: 'liquid', feedback: q('Thấy được là đã thành giọt li ti, nên là thể lỏng.', 'If you can see it, it is already tiny drops, so it is liquid.') }
          ],
          explain: q('Cùng là nước: lạnh thì rắn, thường thì lỏng, nóng thì bay thành hơi. Đám trắng nhìn thấy là giọt lỏng.', 'All water: cold makes it solid, room temperature makes it liquid, heat sends it off as vapour. A white cloud you can see is liquid drops.') },
        question('p-steam', 'mcq', 'find-error',
          q('Lan nói: “Đám khói trắng bốc lên từ miệng ấm chính là hơi nước.” Con sửa thế nào?',
            'Lan says: “The white smoke at the kettle spout is water vapour.” What is wrong?'), [
            choice(q('Đám trắng là giọt nước, hơi thì vô hình', 'The white cloud is drops; vapour is invisible'), q('Hơi nước mắt không thấy được. Đám trắng gồm giọt nhỏ li ti.', 'Eyes cannot see vapour. The white cloud is made of tiny drops.'), true),
            choice(q('Đúng, đó là hơi nước màu trắng', 'Right: vapour is white'), q('Hơi nước không có màu. Có màu tức là đã thành giọt rồi.', 'Vapour has no colour. If you see it, it is already drops.')),
            choice(q('Đó là khói vì ấm bị cháy dưới đáy', 'It is smoke, because the kettle bottom is burnt'), q('Nước sôi thì bốc hơi, không cháy. Muốn có khói thì phải có lửa cháy thật.', 'Boiling water gives vapour, not smoke; smoke needs real burning.'))
          ], q('Nhìn đám trắng ở xa ấm: càng xa càng loãng, vì giọt li ti lại bay hơi.', 'Watch the cloud higher above the kettle: it thins out because the tiny drops evaporate again.')),
        question('p-cup', 'mcq', 'what-if',
          q('Con để hai cốc nước bằng nhau: một cốc đậy nắp, một cốc để hở. Sau một ngày, cốc nào vơi hơn?',
            'Two equal cups of water: one is covered, one is left open. After a day, which one has less?'), [
            choice(q('Cốc để hở vơi hơn', 'The open cup has less'), q('Nước bay hơi rồi đi mất vào không khí.', 'Water evaporates and leaves into the air.'), true),
            choice(q('Cốc đậy nắp vơi hơn', 'The covered cup has less'), q('Nắp giữ hơi lại, nước vẫn còn trong cốc.', 'The lid keeps the vapour in, so the water stays.')),
            choice(q('Hai cốc bằng nhau vì nước không tự mất', 'Both stay the same, water cannot leave'), q('Nước vẫn bay hơi mỗi ngày, chỉ bị giữ lại nếu có nắp.', 'Water evaporates daily; only a lid keeps it inside.'))
          ], q('Muốn giữ nước thì che lại; muốn nước khô thì để hở.', 'Cover things to keep water; leave them open to dry.')),
        { id: 'p-count', type: 'numeric', kind: 'compute',
          prompt: q('Nước trong ấm rót đầy 2 bình. Mỗi bình rót đầy 3 cốc. Tất cả mấy cốc?', 'The water in a kettle fills 2 jugs. Each jug fills 3 cups. How many cups in all?'),
          answer: 6, unit: q('cốc', 'cups'),
          wrongFeedback: q('Đếm 2 nhóm, mỗi nhóm 3 cốc.', 'Count 2 groups of 3 cups.'),
          commonErrors: [{ value: 5, feedback: q('2 + 3 = 5 là cộng số bình với số cốc. Mỗi bình cho 3 cốc nên phải lấy 2 × 3.', '2 + 3 = 5 adds jugs to cups. Each jug gives 3 cups, so take 2 × 3.') }],
          explain: q('2 × 3 = 6. Nước vẫn là nước, chỉ đổi vật chứa.', '2 × 3 = 6. Same water, only the container changed.') },
        /* Added 12/12/2026 (Tự soạn; TN&XH 3 (CT 2018) không có bài này, nội dung theo Khoa học 4 (Kết nối tri thức), Bài 2; words and pictures our own) */
        Object.assign(question('s3-st-whatif-sun-shade', 'mcq', 'what-if',
          q('Hai cốc nước mở nắp bằng nhau: một cốc ngoài nắng, một cốc trong râm. Cốc nào vơi nhanh hơn?',
            'Two open cups hold equal water: one in the sun, one in the shade. Which drops faster?'), [
            choice(q('Cốc ngoài nắng', 'The cup in the sun'), q('Đúng! Ngoài nắng ấm hơn nên nước bay hơi nhanh hơn cốc để trong bóng râm mát.', 'Right! Sunlight warms the water, so it evaporates faster than in the cool shade.'), true),
            choice(q('Cốc trong râm', 'The cup in the shade'), q('Chỗ râm mát hơn nên nước bay hơi chậm hơn chỗ nắng ấm.', 'The shade is cooler, so water evaporates more slowly than in the warm sun.')),
            choice(q('Hai cốc vơi nhanh bằng nhau', 'Both drop at the same speed'), q('Cả hai cốc đều bay hơi, nhưng chỗ nắng ấm làm nước bay hơi nhanh hơn.', 'Both cups evaporate, but the warm sunlight makes water evaporate faster.'))
          ], q('Nhiệt độ càng ấm, nước bay hơi càng nhanh. Vì thế cốc đặt ngoài nắng vơi nhanh hơn cốc trong bóng râm.',
            'Warmer air makes water evaporate faster, so the cup in the sun loses water faster than the shaded cup.')),
          { figure: { svg: figSunShade, alt: q('Hai cốc nước mở nắp có mực nước ban đầu bằng nhau: một cốc đặt ngoài nắng bên trái, một cốc đặt trong bóng râm bên phải, có dấu hỏi.',
            'Two open cups with equal starting water levels: one in the sun on the left, one in the shade on the right, with a question mark.') } })
      ] },
      apply: {
        intro: q('Trong bếp và ngoài sân có đủ ba thể. Con tìm thử rồi gọi tên.',
          'The kitchen and the yard hold all three states. Go and find them, then name each one.'),
        figure: picture(cardLid),
        questions: [
          question('a-mirror', 'mcq', 'real-world',
            q('Sau khi tắm nước nóng, gương mờ đi rồi tự trong lại. Vì sao?',
              'After a hot shower the mirror fogs, then clears by itself. Why?'), [
              choice(q('Hơi gặp gương lạnh hoá giọt, rồi giọt bay hơi', 'Vapour met the cold mirror, drops formed, then evaporated'), q('Giọt nhỏ bám gương, ấm lên thì bay thành hơi.', 'Tiny drops sit on the glass; when warmed they leave as vapour.'), true),
              choice(q('Gương bị ướt vì nước ngấm qua gương', 'The mirror got wet because water soaked through it'), q('Gương không thấm nước. Nước chỉ nằm trên mặt gương.', 'Glass does not soak up water; the drops only sit on the surface.')),
              choice(q('Bánh xà phòng làm gương mờ', 'Soap made the mirror cloudy'), q('Xà phòng có thể dính, nhưng lớp mờ đều khắp gương là giọt nước li ti do hơi ngưng lại.', 'Soap can splatter, but the even mist is tiny drops of condensed vapour.'))
            ], q('Hai lần đổi thể liên tiếp: hơi hoá giọt, rồi giọt hoá hơi.', 'Two changes in a row: vapour to drops, drops back to vapour.')),
          question('a-puddle', 'mcq', 'predict',
            q('Trời nắng, sân còn vũng nước. Không ai lau. Nửa ngày sau vũng nước thế nào?',
              'It is sunny and the yard is still wet. Nobody mops. What happens to the puddle by afternoon?'), [
              choice(q('Vũng cạn dần rồi mất hút', 'The puddle shrinks and disappears'), q('Nước bay hơi thành hơi, sân khô.', 'The water evaporates into vapour and the yard dries.'), true),
              choice(q('Vũng vẫn nguyên vì nước không tự mất', 'It stays, because water cannot leave'), q('Nước không mất, nó đi vào không khí dưới dạng hơi.', 'The water is not lost; it enters the air as vapour.')),
              choice(q('Vũng sâu thêm vì hơi rơi xuống', 'It grows deeper as vapour falls'), q('Hơi bay lên rồi lan đi, không rơi lại vào vũng. Nắng làm vũng cạn chứ không sâu thêm.', 'Vapour rises and drifts away; it does not fall back into the puddle. Sun shrinks the puddle.'))
            ], q('Bay hơi xảy ra cả khi nước không sôi.', 'Evaporation happens even without boiling.')),
          Object.assign(question('a-leaf', 'mcq', 'connect',
            q('Bài cây vừa học: lá lấy nước từ rễ. Nước trong lá đi đâu khi trời nóng?',
              'From the plant lesson: leaves take water up from the roots. Where does that water go on a hot day?'), [
              choice(q('Bay hơi ra ngoài qua mặt lá', 'It evaporates out through the leaf surface'), q('Lá thoát hơi nước, nên không khí quanh cây có hơi.', 'Leaves give off vapour, so the air around a plant holds vapour.'), true),
              choice(q('Chảy ra ngoài thành giọt như mồ hôi lá', 'It runs out as drops, like a sweating leaf'), q('Đôi khi có giọt ở mép lá, nhưng phần lớn nước đi ra dưới dạng hơi.', 'Edge drops happen sometimes, but most water leaves as vapour.')),
              choice(q('Giữ lại mãi trong thân cây', 'It stays inside the stem forever'), q('Nước đi lên rồi đi ra; nếu giữ hết thì cây không cần rễ.', 'Water comes up and goes out; if it stayed, roots would be pointless.'))
            ], q('Nước trong cây cũng đổi thể như nước trong ấm.', 'Water in a plant changes state just like water in a kettle.')), { figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"48\" font-size=\"22\">Rễ hút nước</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">Roots take water</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"163\" font-size=\"22\">Lên thân → lá</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Up stem to leaf</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"278\" font-size=\"22\">Bay hơi ra khí</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">Evaporates</text></g></svg>", alt: { vi: 'Sơ đồ nước đi từ rễ lên lá rồi bay hơi ra không khí.', en: 'Diagram of water moving from roots to leaves and evaporating into air.' } } }),
          /* Added 12/12/2026 (Tự soạn; TN&XH 3 (CT 2018) không có bài này, nội dung theo Khoa học 4 (Kết nối tri thức), Bài 2; words and pictures our own) */
          Object.assign(question('s3-st-apply-ice-tray', 'mcq', 'real-world',
            q('Con rót nước vào khay rồi để trong ngăn đá qua đêm. Sáng ra, nước trong khay thế nào?',
              'You pour water into a tray and leave it in the freezer overnight. By morning, how is the water?'), [
              choice(q('Thành đá rắn, giữ hình ô khay', 'Solid ice, keeping the tray shape'), q('Đúng! Nước lỏng đóng thành đá rắn.', 'Right! Liquid water freezes into solid ice.'), true),
              choice(q('Vẫn là nước lỏng, chảy được như cũ', 'Still liquid water that flows as before'), q('Ngăn đá rất lạnh. Nước lạnh đi qua đêm sẽ đóng thành đá rắn chứ không còn chảy.', 'The freezer is very cold. Water cooled overnight freezes solid instead of flowing.')),
              choice(q('Bay hơi hết, khay khô', 'All evaporated, dry tray'), q('Nóng mới làm nước bay hơi nhanh. Còn lạnh trong ngăn đá sẽ làm nước đóng thành đá.', 'Heat makes water evaporate fast. Cold in the freezer turns water into ice.'))
            ], q('Ngăn đá rất lạnh. Qua đêm, nước lỏng đóng thành đá rắn, giữ đúng hình từng ô khay.',
              'The freezer is very cold. Overnight, liquid water freezes into solid ice, keeping the shape of each tray cell.')),
            { figure: { svg: figIceTray, alt: q('Khay nước lỏng 6 ô bên trái, mũi tên ghi chữ Qua đêm chỉ sang ô có dấu hỏi bên phải.',
              'A 6-cell liquid water tray on the left with an arrow labelled Overnight pointing to a question mark box on the right.') } })
        ],
        mission: q('Cùng người lớn làm ba việc: rót nước vào cốc rồi ra bát, xem hình đổi; úp một chiếc đĩa lên cốc nước nóng, chờ một phút rồi nhìn mặt đĩa; thổi hơi vào gương. Ghi lại mỗi việc một câu.',
          'With a grown-up do three things: pour water from a cup into a bowl and watch the shape change; cover a cup of hot water with a plate, wait a minute, then look under it; breathe on a mirror. Write one line about each.')
      },
      review: { cards: [
        review('r-three', q('Nước có ba thể nào?', 'What are the three states of water?'),
          q('Rắn (đá), lỏng (nước), khí (hơi nước).', 'Solid (ice), liquid (water), gas (water vapour).')),
        review('r-shape', q('Thể nào giữ nguyên hình, thể nào loang ra?', 'Which state keeps its shape and which one spreads?'),
          q('Đá giữ nguyên hình. Nước loang theo vật chứa. Hơi bay khắp nơi.', 'Ice keeps its shape. Water follows its container. Vapour drifts everywhere.')),
        review('r-space', q('Cả ba thể có chiếm chỗ không?', 'Do all three states take up room?'),
          q('Có. Thả hòn sỏi vào cốc đầy thì nước tràn; hơi cũng cần chỗ nên lan ra.', 'Yes. A stone in a full glass spills water; vapour needs room too, so it spreads.')),
        review('r-see', q('Vì sao mắt không nhìn thấy hơi nước?', 'Why can eyes not see water vapour?'),
          q('Vì hơi trong suốt. Đám trắng là giọt nước nhỏ, không phải hơi.', 'Vapour is clear. The white cloud is tiny drops, not vapour.')),
        review('r-lid', q('Giọt nước dưới vung từ đâu ra?', 'Where do the drops under a lid come from?'),
          q('Từ hơi nước gặp vung lạnh rồi ngưng tụ thành giọt.', 'From vapour that met the cold lid and condensed into drops.')),
        review('r-safe', q('Khi thử với nước sôi, con cần gì?', 'What do you need when testing boiling water?'),
          q('Người lớn đun giúp, không sờ ấm, không mở nắp lúc sôi. Tự thử thì dùng nước ấm.', 'An adult does the boiling; never touch the pot or lift a boiling lid. On your own, use warm water.')),
        review('r-next', q('Muốn biết vì sao hơi làm gương mờ ban đêm, học bài nào tiếp?', 'Which lesson explains why windows fog at night?'),
          q('Bài “Ba thể của nước” đã xong; tiếp theo là bài “Nóng và lạnh” để hiểu nhiệt chạy từ đâu sang đâu.',
            'This lesson is done. Next comes “Hot and cold”, to see which way heat travels.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* Đã rà (2026-12): TNXH 3 KNTT không có bài này; khớp Khoa học 4 KNTT Bài 2, nên đây là bài mở rộng. */
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-states", {
 "figures": {
  "p-route": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"14\" width=\"104\" height=\"72\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"50\" y=\"24\" width=\"32\" height=\"30\" rx=\"5\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"66\" y=\"76\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1. Đá</text><text class=\"en en-swap\" x=\"66\" y=\"76\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1. Ice</text></g><line x1=\"122\" y1=\"50\" x2=\"142\" y2=\"50\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"150,50 140,45 140,55\" fill=\"#64748b\"/><rect x=\"154\" y=\"14\" width=\"108\" height=\"72\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M192,22 L196,52 L220,52 L224,22 Z\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><path d=\"M194,34 L196,51 L220,51 L222,34 Z\" fill=\"#38bdf8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"208\" y=\"76\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2. Nước</text><text class=\"en en-swap\" x=\"208\" y=\"76\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2. Water</text></g><line x1=\"266\" y1=\"50\" x2=\"284\" y2=\"50\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"292,50 282,45 282,55\" fill=\"#64748b\"/><rect x=\"296\" y=\"14\" width=\"90\" height=\"72\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M331,52 Q326,40 333,28 M341,50 Q336,38 343,26 M351,52 Q346,40 353,28\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"341\" y=\"76\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3. Hơi</text><text class=\"en en-swap\" x=\"341\" y=\"76\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">3. Steam</text></g><line x1=\"341\" y1=\"90\" x2=\"341\" y2=\"104\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"341,112 336,102 346,102\" fill=\"#64748b\"/><rect x=\"14\" y=\"114\" width=\"174\" height=\"94\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"101\" y=\"142\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">Bước 3 → 4</text><text class=\"vi\" x=\"101\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">là gì?</text><text class=\"en en-swap\" x=\"101\" y=\"142\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#c2410c\">What is</text><text class=\"en en-swap\" x=\"101\" y=\"166\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#c2410c\">step 3 → 4?</text></g><rect x=\"200\" y=\"114\" width=\"186\" height=\"94\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M242,138 Q293,118 344,138 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"293\" cy=\"125\" r=\"4\" fill=\"#475569\"/><path d=\"M268,141 Q272,148 268,151 Q264,148 268,141 Z\" fill=\"#38bdf8\"/><path d=\"M293,141 Q297,148 293,151 Q289,148 293,141 Z\" fill=\"#38bdf8\"/><path d=\"M318,141 Q322,148 318,151 Q314,148 318,141 Z\" fill=\"#38bdf8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"293\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4. Vung có</text><text class=\"en en-swap\" x=\"293\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4. Drops on</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"293\" y=\"196\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">giọt nước</text><text class=\"en en-swap\" x=\"293\" y=\"196\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">the lid</text></g></svg>",
   "alt": {
    "vi": "Bốn ô mũi tên tròn nối viên đá lạnh, nước lỏng, hơi bay lên, giọt nước đọng.",
    "en": "Four cycle boxes showing ice, liquid water, rising vapor, and droplets on lid, with question mark."
   }
  },
  "p-sort": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M64,74 Q58,62 64,50 Q70,38 64,28\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M76,74 Q70,62 76,50 Q82,38 76,28\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M88,74 Q82,62 88,50 Q94,38 88,28\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"76\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Hơi nước</text><text class=\"en\" x=\"76\" y=\"115\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Water vapour</text></g><rect x=\"176\" y=\"26\" width=\"48\" height=\"44\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Viên đá</text><text class=\"en\" x=\"200\" y=\"115\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Ice cube</text></g><path d=\"M324,26 Q344,54 324,72 Q304,54 324,26 Z\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"324\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nước lỏng</text><text class=\"en\" x=\"324\" y=\"115\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Liquid water</text></g><rect x=\"20\" y=\"142\" width=\"110\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"75\" y=\"167\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Rắn</text><text class=\"en en-swap\" x=\"75\" y=\"167\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Solid</text></g><rect x=\"145\" y=\"142\" width=\"110\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"167\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lỏng</text><text class=\"en en-swap\" x=\"200\" y=\"167\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Liquid</text></g><rect x=\"270\" y=\"142\" width=\"110\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"325\" y=\"167\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Khí</text><text class=\"en en-swap\" x=\"325\" y=\"167\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Gas</text></g></svg>",
   "alt": {
    "vi": "Ba hình viên đá, cốc nước, làn hơi bốc lên phía trên ba ô trống Rắn, Lỏng, Khí.",
    "en": "Three icons of ice, cup of water, and rising steam above three boxes labeled Solid, Liquid, Gas."
   }
  },
  "p-steam": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"14\" width=\"290\" height=\"62\" rx=\"12\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"165\" y=\"38\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đám trắng là hơi nước?</text><text class=\"en\" x=\"165\" y=\"58\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">White cloud = vapor?</text></g><circle cx=\"352\" cy=\"45\" r=\"22\" fill=\"#ea580c\"/><text x=\"352\" y=\"54\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text><rect x=\"34\" y=\"138\" width=\"94\" height=\"58\" rx=\"8\" fill=\"#94a3b8\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M128,154 L164,136\" stroke=\"#94a3b8\" stroke-width=\"10\" stroke-linecap=\"round\"/><circle cx=\"238\" cy=\"134\" r=\"22\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"268\" cy=\"128\" r=\"26\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"296\" cy=\"138\" r=\"20\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/></svg>",
   "alt": {
    "vi": "Ấm đang đun có khoảng trong suốt sát vòi và đám trắng mờ xa hơn.",
    "en": "Boiling kettle with clear gap at spout and white cloud further out, Lan asking if the white cloud is water vapor."
   }
  },
  "p-cup": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><circle cx=\"200\" cy=\"38\" r=\"18\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"222.0\" y1=\"38.0\" x2=\"229.0\" y2=\"38.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"215.6\" y1=\"53.6\" x2=\"220.5\" y2=\"58.5\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"200.0\" y1=\"60.0\" x2=\"200.0\" y2=\"67.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"184.4\" y1=\"53.6\" x2=\"179.5\" y2=\"58.5\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"178.0\" y1=\"38.0\" x2=\"171.0\" y2=\"38.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"184.4\" y1=\"22.4\" x2=\"179.5\" y2=\"17.5\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"200.0\" y1=\"16.0\" x2=\"200.0\" y2=\"9.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"215.6\" y1=\"22.4\" x2=\"220.5\" y2=\"17.5\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M74,72 L80,158 L136,158 L142,72 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M76,96 L80,157 L136,157 L140,96 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><rect x=\"68\" y=\"64\" width=\"80\" height=\"10\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M258,72 L264,158 L320,158 L326,72 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M260,96 L264,157 L320,157 L324,96 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Sau 1 ngày: ?</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">After 1 day: ?</text></g></svg>",
   "alt": {
    "vi": "Hai cốc nước mực bằng nhau dưới nắng: trái đậy nắp kín.",
    "en": "Two equal water cups in sun: left covered with lid, right open, labeled After 1 day ?."
   }
  },
  "p-count": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"12\" y=\"70\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"86\" y=\"70\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"26\" y=\"62\" width=\"62\" height=\"42\" rx=\"8\" fill=\"#94a3b8\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"98\" y1=\"72\" x2=\"131.1\" y2=\"52.1\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"138,48 133,55.2 129.3,49\" fill=\"#2563eb\"/><line x1=\"98\" y1=\"94\" x2=\"131.1\" y2=\"113.9\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"138,118 129.3,117 133,110.8\" fill=\"#2563eb\"/><rect x=\"144\" y=\"24\" width=\"42\" height=\"52\" rx=\"6\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"144\" y=\"96\" width=\"42\" height=\"52\" rx=\"6\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"192\" y1=\"50\" x2=\"220\" y2=\"50\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"228,50 220,53.6 220,46.4\" fill=\"#16a34a\"/><line x1=\"192\" y1=\"122\" x2=\"220\" y2=\"122\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"228,122 220,125.6 220,118.4\" fill=\"#16a34a\"/><path d=\"M236,26 L242,70 L266,70 L272,26 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M238,39 L242,69 L266,69 L270,39 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><path d=\"M284,26 L290,70 L314,70 L320,26 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M286,39 L290,69 L314,69 L318,39 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><path d=\"M332,26 L338,70 L362,70 L368,26 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M334,39 L338,69 L362,69 L366,39 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><path d=\"M236,98 L242,142 L266,142 L272,98 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M238,111 L242,141 L266,141 L270,111 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><path d=\"M284,98 L290,142 L314,142 L320,98 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M286,111 L290,141 L314,141 L318,111 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><path d=\"M332,98 L338,142 L362,142 L368,98 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M334,111 L338,141 L362,141 L366,111 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Tất cả = ? cốc</text><text class=\"en\" x=\"200\" y=\"207\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Total = ? cups</text></g></svg>",
   "alt": {
    "vi": "Một chiếc ấm rót sang 2 bình nước, mỗi bình rót ra 3 chiếc cốc.",
    "en": "One kettle pouring into 2 pitchers, each pouring into 3 cups, labeled Total = ? cups."
   }
  },
  "a-mirror": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"78\" y=\"24\" width=\"172\" height=\"168\" rx=\"16\" fill=\"#cbd5e1\" stroke=\"#2563eb\" stroke-width=\"4\"/><circle cx=\"122\" cy=\"72\" r=\"5\" fill=\"#38bdf8\"/><circle cx=\"164\" cy=\"96\" r=\"6\" fill=\"#38bdf8\"/><circle cx=\"204\" cy=\"68\" r=\"5\" fill=\"#38bdf8\"/><circle cx=\"142\" cy=\"134\" r=\"6\" fill=\"#38bdf8\"/><circle cx=\"192\" cy=\"142\" r=\"5\" fill=\"#38bdf8\"/><circle cx=\"324\" cy=\"108\" r=\"28\" fill=\"#ea580c\"/><text x=\"324\" y=\"119\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Gương phòng tắm mờ đục phủ đầy hạt nước li ti sau khi tắm nước nóng kèm dấu hỏi.",
    "en": "Foggy bathroom mirror covered in tiny water droplets after a hot shower with a question mark."
   }
  }
 },
 "prompts": {
  "p-steam": "Lan nói đám trắng bốc ra từ vòi ấm là hơi nước. Con sửa lại thế nào?"
 },
 "optionPics": {
  "p-cup": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M28,42 L34,116 L74,116 L80,42 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M30,63 L34,115 L74,115 L78,63 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><rect x=\"24\" y=\"34\" width=\"60\" height=\"8\" rx=\"3\" fill=\"#2563eb\"/><path d=\"M120,42 L126,116 L166,116 L172,42 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M122,92 L126,115 L166,115 L170,92 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/></svg>",
    "alt": {
     "vi": "Cốc mở nắp có mực nước tụt thấp hơn hẳn cốc đậy nắp.",
     "en": "Open cup has a much lower water level than the covered cup."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M28,42 L34,116 L74,116 L80,42 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M30,92 L34,115 L74,115 L78,92 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><rect x=\"24\" y=\"34\" width=\"60\" height=\"8\" rx=\"3\" fill=\"#2563eb\"/><path d=\"M120,42 L126,116 L166,116 L172,42 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M122,63 L126,115 L166,115 L170,63 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/></svg>",
    "alt": {
     "vi": "Cốc đậy nắp có mực nước tụt thấp hơn cốc mở nắp.",
     "en": "Covered cup has a lower water level than the open cup."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M28,42 L34,116 L74,116 L80,42 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M30,63 L34,115 L74,115 L78,63 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><rect x=\"24\" y=\"34\" width=\"60\" height=\"8\" rx=\"3\" fill=\"#2563eb\"/><path d=\"M120,42 L126,116 L166,116 L172,42 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M122,63 L126,115 L166,115 L170,63 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/></svg>",
    "alt": {
     "vi": "Hai cốc vẫn giữ nguyên mực nước bằng nhau.",
     "en": "Both cups keep the exact same water level."
    }
   }
  ]
 },
 "cards": {
  "r-three": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"24\" width=\"116\" height=\"172\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"52\" y=\"48\" width=\"44\" height=\"44\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"74\" y=\"134\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Rắn</text><text class=\"en\" x=\"74\" y=\"154\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Solid</text></g><rect x=\"142\" y=\"24\" width=\"116\" height=\"172\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M178,44 L184,96 L216,96 L222,44 Z\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><path d=\"M180,60 L184,95 L216,95 L220,60 Z\" fill=\"#38bdf8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"134\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lỏng</text><text class=\"en\" x=\"200\" y=\"154\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Liquid</text></g><rect x=\"268\" y=\"24\" width=\"116\" height=\"172\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M316,92 Q311,71 318,50 M326,90 Q321,69 328,48 M336,92 Q331,71 338,50\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"326\" y=\"134\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Khí</text><text class=\"en\" x=\"326\" y=\"154\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Gas</text></g></svg>",
   "alt": {
    "vi": "Ba ô ngang rõ ràng: Rắn đá lạnh, Lỏng nước uống, Khí hơi nước vô hình.",
    "en": "Three horizontal cards: Solid ice, Liquid water, Gas invisible vapor."
   }
  },
  "r-shape": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"48\" width=\"48\" height=\"48\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><path d=\"M172,42 L178,104 L222,104 L228,42 Z\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M174,58 L178,103 L222,103 L226,58 Z\" fill=\"#38bdf8\" opacity=\"0.85\"/><circle cx=\"324\" cy=\"74\" r=\"34\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3\" stroke-dasharray=\"6,5\"/><path d=\"M314,90 Q309,76 316,62 M324,88 Q319,74 326,60 M334,90 Q329,76 336,62\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Rắn giữ dáng · Lỏng, khí đổi dáng</text><text class=\"en\" x=\"200\" y=\"187\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">Solids keep shape · Liquids, gases change</text></g></svg>",
   "alt": {
    "vi": "Viên đá giữ nguyên khối vuông, nước lỏng đổi dáng theo cốc, hơi nước lan ra khắp phòng.",
    "en": "Ice keeps its cube shape, liquid water takes cup shape, gas spreads everywhere."
   }
  },
  "r-space": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M162,54 L168,140 L232,140 L238,54 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M164,61 L168,139 L232,139 L236,61 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><ellipse cx=\"200\" cy=\"118\" rx=\"20\" ry=\"12\" fill=\"#64748b\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"136\" cy=\"116\" r=\"6\" fill=\"#38bdf8\"/><circle cx=\"264\" cy=\"116\" r=\"6\" fill=\"#38bdf8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cả 3 thể đều chiếm chỗ</text><text class=\"en\" x=\"200\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">All 3 states take space</text></g></svg>",
   "alt": {
    "vi": "Hòn sỏi thả vào cốc nước đầy làm nước tràn ra ngoài.",
    "en": "Pebble dropped into full glass causing water to overflow, labeled Matter in all 3 states takes space."
   }
  },
  "r-see": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"106\" width=\"84\" height=\"74\" rx=\"14\" fill=\"#94a3b8\" stroke=\"#334155\" stroke-width=\"2.5\"/><path d=\"M118,126 L144,106 L144,118 L118,138 Z\" fill=\"#94a3b8\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"222\" cy=\"84\" r=\"18\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><circle cx=\"244\" cy=\"76\" r=\"22\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><circle cx=\"262\" cy=\"86\" r=\"16\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"154\" y1=\"54\" x2=\"170\" y2=\"90\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"172,96 165,90 173,86\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"132\" y=\"30\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Hơi nước vô hình</text><text class=\"en\" x=\"132\" y=\"48\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Invisible vapour</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"276\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#475569\">Đám trắng = giọt nhỏ</text><text class=\"en\" x=\"276\" y=\"176\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">White mist = droplets</text></g></svg>",
   "alt": {
    "vi": "Vòi ấm nước sôi có mũi tên chỉ khoảng trong suốt ghi Hơi nước không thấy.",
    "en": "Boiling spout showing clear gap labeled Invisible vapor and white cloud labeled Tiny droplets."
   }
  },
  "r-lid": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"96\" y=\"42\" width=\"208\" height=\"16\" rx=\"8\" fill=\"#64748b\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><circle cx=\"152\" cy=\"70\" r=\"7\" fill=\"#0284c7\"/><circle cx=\"200\" cy=\"76\" r=\"8\" fill=\"#0284c7\"/><circle cx=\"248\" cy=\"70\" r=\"7\" fill=\"#0284c7\"/><line x1=\"176\" y1=\"134\" x2=\"176\" y2=\"102\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"176,94 179.6,102 172.4,102\" fill=\"#ea580c\"/><line x1=\"224\" y1=\"92\" x2=\"224\" y2=\"126\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"224,134 220.4,126 227.6,126\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ngưng tụ: Khí → Lỏng</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Condense: Gas → Liquid</text></g></svg>",
   "alt": {
    "vi": "Hơi nước bay lên gặp vung lạnh đọng thành giọt nước rơi xuống ghi Ngưng tụ Khí sang Lỏng.",
    "en": "Rising vapor hitting cool lid forming falling droplets labeled Condensation Gas to Liquid."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Trời nắng to, vũng nước ngoài sân tự cạn khô dù không ai lau. Nước đi đâu và sang thể nào?",
   "en": "After rain on a sunny day, a puddle dries up on its own even though nobody wipes it. Where did the water go and into what state?"
  },
  "points": [
   {
    "vi": "Dưới nắng ấm, nước ở vũng bay hơi dần vào không khí.",
    "en": "Under warm sunlight, puddle water evaporates into the air."
   },
   {
    "vi": "Nước chuyển từ thể lỏng sang thể khí (hơi nước trong suốt).",
    "en": "Water changes from liquid state to invisible gas (water vapour)."
   }
  ],
  "model": {
   "vi": "Nước không biến mất mà đã bay hơi vào không khí nhờ nắng ấm. Nước chuyển từ thể lỏng thành hơi nước ở thể khí.",
   "en": "The water did not vanish; sunlight made it evaporate into the air. It changed from liquid water into invisible water vapour gas."
  },
  "explain": {
   "vi": "Nước lỏng khi gặp nhiệt ấm sẽ bay hơi liên tục thành hơi nước vô hình trong không khí.",
   "en": "Warmth makes liquid water evaporate steadily into invisible water vapour in the air."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"86\" cy=\"52\" r=\"22\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"112.0\" y1=\"52.0\" x2=\"119.0\" y2=\"52.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"104.4\" y1=\"70.4\" x2=\"109.3\" y2=\"75.3\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"86.0\" y1=\"78.0\" x2=\"86.0\" y2=\"85.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"67.6\" y1=\"70.4\" x2=\"62.7\" y2=\"75.3\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"52.0\" x2=\"53.0\" y2=\"52.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"67.6\" y1=\"33.6\" x2=\"62.7\" y2=\"28.7\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"86.0\" y1=\"26.0\" x2=\"86.0\" y2=\"19.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"104.4\" y1=\"33.6\" x2=\"109.3\" y2=\"28.7\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><ellipse cx=\"200\" cy=\"168\" rx=\"126\" ry=\"26\" fill=\"#60a5fa\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"160\" y1=\"146\" x2=\"160\" y2=\"104\" stroke=\"#93c5fd\" stroke-width=\"3.5\"/><polygon points=\"160,96 163.6,104 156.4,104\" fill=\"#93c5fd\"/><line x1=\"212\" y1=\"146\" x2=\"212\" y2=\"104\" stroke=\"#93c5fd\" stroke-width=\"3.5\"/><polygon points=\"212,96 215.6,104 208.4,104\" fill=\"#93c5fd\"/><line x1=\"264\" y1=\"146\" x2=\"264\" y2=\"104\" stroke=\"#93c5fd\" stroke-width=\"3.5\"/><polygon points=\"264,96 267.6,104 260.4,104\" fill=\"#93c5fd\"/><circle cx=\"342\" cy=\"62\" r=\"24\" fill=\"#ea580c\"/><text x=\"342\" y=\"71\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Vũng nước ngoài sân dưới Mặt Trời chói chang có mũi tên cong nhạt bay lên trời kèm dấu hỏi.",
    "en": "Outdoor puddle under bright Sun with faint upward wavy arrows and a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-states", [
 {
  "q": "c-lid",
  "img": "pot-lid-water-drops",
  "h": 225,
  "alt": {
   "vi": "Chiếc vung nồi kim loại nhấc lên trên nồi nóng, mặt trong vung đọng rất nhiều giọt nước trong suốt.",
   "en": "A metal pot lid lifted above a warm pot, with many clear water droplets clinging to the underside."
  }
 },
 {
  "q": "p-steam",
  "img": "boiling-kettle-white-mist",
  "h": 225,
  "alt": {
   "vi": "Một chiếc ấm inox đang sôi trên bếp, sát vòi ấm có khoảng trong suốt rồi mới tới đám hơi trắng bốc lên.",
   "en": "A boiling stainless steel kettle on a stove with a clear gap at the spout before a puffy white mist rises."
  }
 },
 {
  "q": "p-cup",
  "img": "covered-uncovered-water-cups",
  "h": 225,
  "alt": {
   "vi": "Hai cốc thuỷ tinh giống nhau đựng mực nước bằng nhau trên bàn nắng: cốc trái đậy đĩa trắng, cốc phải để hở.",
   "en": "Two identical glass cups filled equally with water on a sunny table, one covered with a saucer and one left open."
  }
 },
 {
  "q": "a-puddle",
  "img": "sunny-courtyard-puddle",
  "h": 225,
  "alt": {
   "vi": "Một vũng nước mưa nông lấp lánh đọng trên sân gạch đỏ dưới ánh nắng sáng ấm áp.",
   "en": "A shallow shiny rainwater puddle resting on a red brick Vietnamese courtyard under bright morning sun."
  }
 },
 {
  "at": "steps.why.blocks.3.items.1",
  "img": "boiling-water-bubbles",
  "h": 225,
  "alt": {
   "vi": "Nước trong sôi mạnh trong chiếc nồi thuỷ tinh trên bếp, nhiều bọt khí nổi từ đáy lên mặt nước rồi vỡ ra.",
   "en": "Clear water boiling inside a glass saucepan with many bubbles rising to the surface and bursting."
  }
 },
 {
  "at": "steps.why.blocks.3.items.3",
  "img": "child-breathing-on-mirror",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ cầm chiếc gương tròn nhỏ đưa gần miệng thổi hơi ấm làm mặt gương xuất hiện một mảng mờ.",
   "en": "A smiling Vietnamese child blowing warm breath onto a small round hand mirror, creating a misty patch."
  }
 },
 {
  "at": "steps.why.blocks.0.items.3",
  "img": "pebble-in-full-water-cup",
  "h": 225,
  "alt": {
   "vi": "Một cốc nước đầy ắp đặt trên khay nhỏ, một viên sỏi xám tròn thả vào làm nước tràn qua miệng cốc.",
   "en": "A glass cup filled to the brim with water on a tray as a smooth gray pebble drops in and spills water over the rim."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
