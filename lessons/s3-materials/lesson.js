/* [Qoder-dot9] s3-materials — Một số vật liệu phổ biến. Mở rộng cho lớp 3: TNXH 3 (CT 2018) không có chủ đề vật liệu;
 * nội dung gần nhất là KHTN 6 Bài 12 "Một số vật liệu" và Khoa học 4 (KNTT) Bài 13 "Vật dẫn nhiệt tốt và vật dẫn nhiệt kém".
 * Sáu mẫu vật trong bếp: gỗ, nhựa, kim loại, thuỷ tinh, giấy, cao su. Bốn phép thử trẻ tự làm được:
 * bấm thử, soi ánh sáng, thả vào nước, chạm nước ấm. Mọi hình tự vẽ, mọi câu tự viết.
 * Hình trước, chữ sau (SPEC §21): nhãn Việt trong khung 400 cỡ 22 trở lên, chữ thấp nhất là 22.
 * Sửa bố cục (v2): khung thẻ tự nới chiều cao theo baseline chữ thấp nhất (dòng tiếng Anh nằm dưới dòng Việt
 * một cỡ chữ nên bị viewBox cắt), dồn 3 nhãn sát mép trái/phải vào trong, sơ đồ tổng kết cao 320 thay 300.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var T = S.t, cardFrame = S.card, arrow = S.arrow;
  /* card() dùng chung của KL.svg cắt mọi thứ vượt chiều cao viewBox, còn KL.svg.t (js/svg.js:156-163) đặt dòng
   * tiếng Anh thấp hơn dòng tiếng Việt ~1 cỡ chữ: nhãn đáy bị cụt ở chế độ có chữ Anh. Ở đây tự quét mọi
   * <text> trong inner, lấy baseline thấp nhất rồi nới khung ra vừa đủ (không đổi cỡ chữ, không đổi nội dung). */
  function card(inner, height) {
    var re = /<text[^>]* y="(-?[\d.]+)"[^>]* font-size="([\d.]+)"/g, m, low = 0;
    while ((m = re.exec(inner))) low = Math.max(low, Math.ceil(parseFloat(m[1]) + parseFloat(m[2]) * 0.28));
    return cardFrame(inner, Math.max(height || 220, low + 10));
  }
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', RED = '#be123c', GREEN = '#15803d', AMBER = '#b45309';
  var WATER = '#bae6fd', WOOD = '#c88a4a', WOODL = '#8a5a24', STEEL = '#cbd5e1', STEELL = '#475569';
  var PLAST = '#f9a8d4', PLASTL = '#be185d', GLASSF = '#7dd3fc', GLASSL = '#0369a1', RUB = '#f87171', RUBL = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 22, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function num(x, y, s) { return T(x, y, s, s, { size: 24, weight: 800, fill: INK }); }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function picture(c) { return { svg: c.svg, alt: c.alt }; }

  /* ---------- object shapes, drawn around (0, 0) ---------- */
  function at(inner, x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ')' + (s && s !== 1 ? ' scale(' + s + ')' : '') +
      (rot ? ' rotate(' + rot + ')' : '') + '">' + inner + '</g>';
  }
  function spoon(fill, line) {
    return '<path d="M-7,-46 q0,-9 7,-9 q7,0 7,9 L7,4 Z" fill="' + fill + '" stroke="' + line + '" stroke-width="3"/>' +
      '<ellipse cx="0" cy="20" rx="18" ry="23" fill="' + fill + '" stroke="' + line + '" stroke-width="3"/>';
  }
  function cap(fill, line) {
    return '<rect x="-22" y="-13" width="44" height="22" rx="6" fill="' + fill + '" stroke="' + line + '" stroke-width="3"/>' +
      '<rect x="-26" y="7" width="52" height="11" rx="5" fill="' + fill + '" stroke="' + line + '" stroke-width="3"/>';
  }
  function marble(fill, line, r) {
    r = r || 26;
    return '<circle cx="0" cy="0" r="' + r + '" fill="' + fill + '" fill-opacity="0.45" stroke="' + line + '" stroke-width="3"/>' +
      '<path d="M' + (-r * 0.45) + ',' + (-r * 0.4) + ' a' + (r * 0.4) + ',' + (r * 0.24) + ' 0 0 1 ' + (r * 0.5) + ',-' + (r * 0.1) + '" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>';
  }
  function sheet(fill, line, w, h, bend) {
    return '<path d="M' + (-w / 2) + ',' + (-h / 2) + ' q' + (w / 2) + ',' + (bend ? -14 : -3) + ' ' + w + ',0 l0,' + h +
      ' q-' + (w / 2) + ',' + (bend ? 12 : 3) + ' -' + w + ',0 Z" fill="' + fill + '" stroke="' + line + '" stroke-width="3"/>' +
      '<path d="M' + (-w / 2 + 8) + ',' + (-h * 0.08) + ' h' + (w - 16) + ' M' + (-w / 2 + 8) + ',' + (h * 0.2) + ' h' + (w - 16) + '" stroke="' + MUTED + '" stroke-width="2"/>';
  }
  function ball(fill, line, r, squash) {
    var ry = squash ? r * 0.62 : r;
    return '<ellipse cx="0" cy="' + (r - ry) + '" rx="' + r + '" ry="' + ry + '" fill="' + fill + '" stroke="' + line + '" stroke-width="3"/>' +
      '<path d="M' + (-r * 0.42) + ',' + (r - ry - r * 0.3) + ' q' + (r * 0.5) + ',-' + (r * 0.3) + ' ' + (r * 0.8) + ',0" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>';
  }
  function thumb(x, y) {
    return '<path d="M' + (x - 13) + ',' + (y - 30) + ' q13,-13 26,0 l0,22 q-13,12 -26,0 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="3"/>' +
      '<path d="M' + (x - 13) + ',' + (y - 16) + ' q13,8 26,0" fill="none" stroke="#c2410c" stroke-width="2.5"/>' +
      arrow(x, y + 2, x, y + 20, MUTED, 5);
  }
  function tank(x, y, w, h, surfaceAt) {
    return '<rect x="' + x + '" y="' + surfaceAt + '" width="' + w + '" height="' + (y + h - surfaceAt) + '" fill="' + WATER + '"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + MUTED + '" stroke-width="4"/>' +
      '<line x1="' + x + '" y1="' + surfaceAt + '" x2="' + (x + w) + '" y2="' + surfaceAt + '" stroke="' + BLUE + '" stroke-width="4"/>';
  }
  function wave(x, y, color) {
    return '<path d="M' + x + ',' + y + ' q9,-11 0,-22" fill="none" stroke="' + (color || AMBER) + '" stroke-width="4" stroke-linecap="round"/>';
  }
  function crossMark(x, y, r) {
    return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>';
  }
  function tickMark(x, y, r) {
    return '<path d="M' + (x - r) + ',' + y + ' l' + (r * 0.7) + ',' + r + ' l' + (r * 1.4) + ',-' + (r * 1.7) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  /* ---------- card 1: press test (cứng – mềm) ---------- */
  var cardPush = art(card(
    thumb(112, 92) + at(spoon(WOOD, WOODL), 112, 160, 0.85) +
    thumb(292, 92) + at(ball(RUB, RUBL, 30, true), 292, 168) +
    lbl(112, 226, 'Gỗ', 'Wood', WOODL) + lbl(292, 226, 'Cao su', 'Rubber', RUBL) +
    lbl(200, 32, 'Bấm thử', 'Press test', BLUE), 250),
  q('Ngón tay bấm lên muỗng gỗ: mặt muỗng vẫn phẳng. Bấm quả bóng cao su: bóng bẹp xuống, buông tay thì phồng lại.',
    'A finger presses a wooden spoon: it stays flat. The rubber ball flattens under a finger and springs back.'),
  q('Bấm thử: muỗng gỗ không lún, bóng cao su lún rồi bật lại.',
    'Press test: the wooden spoon does not dent, the rubber ball dents and springs back.'));

  /* ---------- card 2: light test (trong suốt) ---------- */
  var cardLook = art(card(
    lbl(200, 26, 'Soi ánh sáng', 'Light test', BLUE) +
    '<rect x="40" y="54" width="150" height="144" rx="10" fill="#ffffff" stroke="' + MUTED + '" stroke-width="3"/>' +
    '<text x="115" y="176" font-size="104" font-weight="800" text-anchor="middle" fill="' + INK + '">A</text>' +
    '<rect x="70" y="84" width="90" height="90" rx="12" fill="' + GLASSF + '" fill-opacity="0.3" stroke="' + GLASSL + '" stroke-width="4"/>' +
    tickMark(165, 66, 9) +
    '<rect x="210" y="54" width="150" height="144" rx="10" fill="#ffffff" stroke="' + MUTED + '" stroke-width="3"/>' +
    '<text x="285" y="176" font-size="104" font-weight="800" text-anchor="middle" fill="#e2e8f0">A</text>' +
    '<rect x="240" y="84" width="90" height="90" rx="12" fill="' + WOOD + '" stroke="' + WOODL + '" stroke-width="4"/>' +
    crossMark(335, 66, 9) +
    lbl(115, 224, 'Kính', 'Glass', GLASSL) + lbl(285, 224, 'Gỗ', 'Wood', WOODL), 250),
  q('Hai ô chữ A: đặt mảnh kính lên thì còn thấy chữ, đặt mảnh gỗ lên thì chữ biến mất.',
    'Two letter A tiles: the glass still lets you see the letter; the wood hides it.'),
  q('Kính cho ánh sáng đi qua nên nhìn thấy chữ. Gỗ thì không.',
    'Glass lets light through, so you can see. Wood does not.'));

  /* ---------- card 3: float test (nổi – chìm) ---------- */
  var cardFloat = art(card(
    lbl(200, 26, 'Thả vào nước', 'Drop in water', BLUE) +
    tank(46, 56, 308, 150, 126) +
    at(spoon(WOOD, WOODL), 92, 120, 0.62, -8) + at(cap(PLAST, PLASTL), 162, 120, 0.62) +
    at(sheet('#ffffff', '#94a3b8', 44, 20, true), 232, 122) + at(ball(RUB, RUBL, 18), 302, 114) +
    at(spoon(STEEL, STEELL), 132, 176, 0.62, 10) + at(marble(GLASSF, GLASSL, 17), 262, 188) +
    lbl(52, 226, 'Nổi trên mặt', 'On top', GREEN, 'start') + lbl(348, 226, 'Chìm ở đáy', 'On bottom', RED, 'end'), 250),
  q('Bốn mẫu nổi sát mặt nước: muỗng gỗ, nắp nhựa, mảnh giấy, quả bóng. Thìa inox và viên bi kính nằm dưới đáy.',
    'Four samples float at the surface: wooden spoon, plastic cap, paper, rubber ball. The metal spoon and glass marble rest on the bottom.'),
  q('Kim loại và thuỷ tinh thường chìm, gỗ và nhựa thường nổi.',
    'Metal and glass usually sink; wood and plastic usually float.'));

  /* ---------- card 4: warm water (dẫn nhiệt) ---------- */
  var cardWarm = art(card(
    lbl(200, 30, 'Chạm nước ấm', 'Warm water test', BLUE) +
    '<path d="M70,96 L330,96 L314,190 Q312,202 298,202 L102,202 Q88,202 86,190 Z" fill="#e0f2fe" stroke="' + MUTED + '" stroke-width="4"/>' +
    '<path d="M88,124 L312,124 L306,188 Q305,198 294,198 L106,198 Q95,198 94,188 Z" fill="' + WATER + '"/>' +
    wave(150, 92) + wave(200, 88) + wave(250, 92) +
    at(spoon(STEEL, STEELL), 160, 132, 0.9, 22) + at(spoon(WOOD, WOODL), 250, 132, 0.9, -22) +
    arrow(128, 84, 148, 104, RED, 5) + arrow(112, 96, 132, 112, RED, 5) +
    lbl(96, 226, 'Inox ấm lên', 'Metal warms up', RED) + lbl(304, 226, 'Gỗ vẫn mát', 'Wood stays cool', GREEN), 250),
  q('Cùng nhúng trong bát nước ấm: cán thìa inox đã ấm lên, cán muỗng gỗ còn mát.',
    'Both spoons sit in the same warm bowl: the metal handle is already warm, the wooden handle is still cool.'),
  q('Thìa inox ấm lên trước. Kim loại dẫn nhiệt tốt hơn gỗ.',
    'The metal spoon warms first. Metal carries heat better than wood.'));

  /* hook: same bowl, no heat arrows and no result labels (the hook asks which handle warms first) */
  var cardHook = art(card(
    lbl(200, 30, 'Chạm nước ấm', 'Warm water test', BLUE) +
    '<path d="M70,96 L330,96 L314,190 Q312,202 298,202 L102,202 Q88,202 86,190 Z" fill="#e0f2fe" stroke="' + MUTED + '" stroke-width="4"/>' +
    '<path d="M88,124 L312,124 L306,188 Q305,198 294,198 L106,198 Q95,198 94,188 Z" fill="' + WATER + '"/>' +
    wave(150, 92) + wave(200, 88) + wave(250, 92) +
    at(spoon(STEEL, STEELL), 160, 132, 0.9, 22) + at(spoon(WOOD, WOODL), 250, 132, 0.9, -22) +
    lbl(96, 226, 'Thìa inox', 'Metal spoon', STEELL) + lbl(304, 226, 'Muỗng gỗ', 'Wooden spoon', WOODL), 250),
  q('Thìa inox và muỗng gỗ cùng nhúng trong một bát nước ấm.',
    'A metal spoon and a wooden spoon sit in the same bowl of warm water.'),
  q('Cán nào ấm trước?', 'Which handle warms first?'));

  /* ---------- card 5: pot (vì sao chọn kim loại + nhựa) ---------- */
  var cardPot = art(card(
    lbl(200, 30, 'Nấu canh', 'Cooking soup', BLUE) +
    '<path d="M96,104 L258,104 L248,186 Q246,198 232,198 L122,198 Q108,198 106,186 Z" fill="' + STEEL + '" stroke="' + STEELL + '" stroke-width="4"/>' +
    '<ellipse cx="177" cy="104" rx="81" ry="14" fill="' + STEEL + '" stroke="' + STEELL + '" stroke-width="4"/>' +
    '<rect x="258" y="96" width="96" height="18" rx="9" fill="' + PLAST + '" stroke="' + PLASTL + '" stroke-width="4"/>' +
    wave(150, 96, MUTED) + wave(200, 92, MUTED) +
    '<path d="M104,214 q72,16 144,0" fill="none" stroke="' + AMBER + '" stroke-width="5"/>' +
    lbl(170, 244, 'Thân: kim loại', 'Body: metal', STEELL) + lbl(328, 150, 'Cán: nhựa', 'Handle: plastic', PLASTL), 262),
  q('Đáy xoong bằng kim loại để nhiệt đi nhanh vào canh. Cán xoong bằng nhựa để tay con không bỏng.',
    'The pot body is metal so heat reaches the soup fast. The handle is plastic so your hand stays safe.'),
  q('Người ta chọn vật liệu vì tính chất, không vì hình dáng bên ngoài.',
    'People pick a material for what it does, not how it looks.'));

  /* ---------- card 6: window (thuỷ tinh trong) ---------- */
  var cardWindow = art(card(
    '<rect x="70" y="40" width="200" height="150" rx="8" fill="#dbeafe" stroke="' + GLASSL + '" stroke-width="5"/>' +
    '<path d="M170,40 V190 M70,115 H270" stroke="' + GLASSL + '" stroke-width="4"/>' +
    '<circle cx="330" cy="70" r="22" fill="#fbbf24" stroke="' + AMBER + '" stroke-width="3"/>' +
    arrow(306, 78, 250, 104, AMBER, 5) + arrow(246, 128, 200, 156, AMBER, 5) +
    lbl(330, 130, 'Nắng vào', 'Sun gets in', AMBER) + lbl(170, 220, 'Kính trong', 'Clear glass', GLASSL), 244),
  q('Ánh nắng đi qua tấm kính vào nhà. Che bằng tấm gỗ thì tối hẳn.',
    'Sunlight goes through the glass into the room. A wooden board shuts it out.'),
  q('Kính trong suốt nên làm cửa sổ, cốc, hộp đựng.',
    'Clear glass makes windows, cups and boxes.'));

  /* ---------- card 7: rubber (đàn hồi) ---------- */
  var cardRubber = art(card(
    '<path d="M84,96 q76,-56 152,0 q-76,56 -152,0 Z" fill="none" stroke="' + RUBL + '" stroke-width="9"/>' +
    arrow(74, 70, 44, 52, MUTED, 5) + arrow(246, 70, 276, 52, MUTED, 5) +
    '<circle cx="200" cy="180" r="30" fill="' + RUB + '" stroke="' + RUBL + '" stroke-width="4"/>' +
    '<path d="M170,180 q30,-16 60,0" fill="none" stroke="#ffffff" stroke-width="3"/>' +
    lbl(330, 180, 'Ném rồi nảy', 'Bounces back', RUBL) + lbl(200, 236, 'Cao su đàn hồi', 'Rubber stretches', BLUE), 254),
  q('Kéo hai đầu vòng cao su thì giãn ra, buông tay thì về hình cũ. Vì thế cao su làm dây chun, lốp xe.',
    'Pull a rubber band and it stretches; let go and it returns. That is why rubber makes bands and tyres.'),
  q('Cao su mềm và đàn hồi nên làm dây chun, lốp xe, đế giày.',
    'Soft and stretchy rubber makes bands, tyres and shoe soles.'));

  /* ---------- card 8: paper and wood ---------- */
  var cardPaper = art(card(
    at(sheet('#ffffff', '#94a3b8', 116, 92, false), 108, 120) + at(sheet('#ffffff', '#94a3b8', 116, 92, false), 122, 132) +
    '<path d="M300,60 L300,150 M258,150 L342,150 M262,150 L262,196 M338,150 L338,196" stroke="' + WOODL + '" stroke-width="9" stroke-linecap="round"/>' +
    lbl(126, 220, 'Giấy: nhẹ, viết được', 'Paper: light, writable', MUTED) + lbl(308, 226, 'Gỗ: chắc', 'Wood: sturdy', WOODL), 250),
  q('Tập giấy mỏng nằm trong lòng bàn tay, còn cái bàn gỗ thì hai người khiêng. Mỗi thứ hợp một việc.',
    'A paper notebook fits in one hand; a wooden table needs two people to lift. Each material suits a different job.'),
  q('Giấy nhẹ nên làm vở. Gỗ chắc nên làm bàn ghế.',
    'Light paper makes books. Sturdy wood makes tables.'));

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
    var s = '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="400" rx="16" fill="#f8fafc"/>' +
      lbl(200, 30, 'Vật liệu làm gì?', 'What is it for?', BLUE) +
      cell(16, 58, 180, 124, '#ffffff', MUTED) + thumb(70, 98) + at(ball(RUB, RUBL, 16), 140, 100) +
      lbl(106, 146, 'cứng – mềm', 'hard - soft', INK) +
      cell(204, 58, 180, 124, '#ffffff', MUTED) +
      '<rect x="232" y="70" width="52" height="52" rx="8" fill="' + GLASSF + '" fill-opacity="0.3" stroke="' + GLASSL + '" stroke-width="3"/>' +
      '<text x="258" y="114" font-size="44" font-weight="800" text-anchor="middle" fill="' + INK + '">A</text>' +
      '<rect x="304" y="70" width="52" height="52" rx="8" fill="' + WOOD + '" stroke="' + WOODL + '" stroke-width="3"/>' +
      lbl(294, 146, 'trong – đục', 'clear - opaque', INK) +
      cell(16, 198, 180, 124, '#ffffff', MUTED) + tank(30, 208, 152, 62, 232) +
      at(spoon(WOOD, WOODL), 62, 230, 0.42, -6) + at(spoon(STEEL, STEELL), 128, 250, 0.42, 8) +
      lbl(106, 290, 'nổi – chìm', 'floats - sinks', INK) +
      cell(204, 198, 180, 124, '#ffffff', MUTED) +
      '<path d="M226,216 L330,216 L322,262 L234,262 Z" fill="' + WATER + '" stroke="' + MUTED + '" stroke-width="3"/>' +
      at(spoon(STEEL, STEELL), 262, 232, 0.5, 20) + at(spoon(WOOD, WOODL), 306, 232, 0.5, -20) +
      wave(284, 214, RED) +
      lbl(294, 290, 'dẫn nhiệt', 'carries heat', INK) +
      lbl(200, 362, 'Chọn theo tính chất', 'Choose by properties', BLUE) + '</svg>';
    return s;
  })();

  function choice(text, feedback, correct) { return { text: text, feedback: feedback, correct: !!correct }; }
  function question(id, kind, prompt, options, explain, type) {
    return { id: id, type: type || 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
  }
  function review(id, front, back) { return { id: id, front: front, back: back }; }
  function search(lang, title, term) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term) };
  }

  /* ---------- Added 12/12/2026 (Tự soạn; TN&XH 3 (CT 2018) không có bài này, nội dung theo Khoa học 4 (Kết nối tri thức), Bài 13; words and pictures our own) ---------- */
  /* practice, after p-count: a rubber ball (bounce arrow up) and a wooden ball falling to the ground with only a "?" */
  var figBallWood = card(
    '<line class="ground" x1="30" y1="176" x2="370" y2="176" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>' +
    '<g class="rubber-ball">' + at(ball(RUB, RUBL, 22), 110, 154) + '</g>' +
    arrow(110, 124, 110, 52, RUBL, 5) +
    '<g class="wood-ball"><circle cx="290" cy="66" r="22" fill="' + WOOD + '" stroke="' + WOODL + '" stroke-width="3"/>' +
      '<path d="M276,56 q14,8 28,0 M274,68 q16,8 32,0 M278,80 q12,6 24,0" fill="none" stroke="' + WOODL + '" stroke-width="2"/></g>' +
    arrow(290, 94, 290, 164, MUTED, 5) +
    T(340, 140, '?', '?', { size: 34, weight: 800, fill: '#ea580c' }) +
    lbl(110, 208, 'Cao su', 'Rubber', RUBL) + lbl(290, 208, 'Gỗ: ?', 'Wood: ?', WOODL), 232);

  /* apply, after a-box: a tipped cup and a puddle on a desk, a "?" (no cloth or bag drawn) */
  var figSpill = card(
    lbl(200, 40, 'Lau bằng gì?', 'Wipe with what?', INK) +
    '<circle cx="336" cy="74" r="24" fill="#ea580c"/>' + T(336, 84, '?', '?', { size: 30, weight: 800, fill: '#ffffff' }) +
    '<path class="desk" d="M60,112 L340,112 L362,142 L38,142 Z" fill="#fde68a" stroke="' + AMBER + '" stroke-width="3"/>' +
    '<rect x="38" y="142" width="324" height="14" fill="#f59e0b" stroke="' + AMBER + '" stroke-width="3"/>' +
    '<rect x="54" y="156" width="12" height="44" fill="' + AMBER + '"/><rect x="334" y="156" width="12" height="44" fill="' + AMBER + '"/>' +
    '<ellipse class="puddle" cx="214" cy="128" rx="74" ry="9" fill="' + GLASSF + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<g class="cup" transform="translate(110 106) rotate(-90)"><path d="M-16,-26 L16,-26 L12,26 L-12,26 Z" fill="#ffffff" stroke="' + GLASSL + '" stroke-width="3"/></g>' +
    lbl(200, 226, 'Nước đổ ra bàn', 'Spilled water', BLUE), 256);

  KL.registerLesson({
    id: 's3-materials', version: 8, minutes: 20, owner: 'Qoder-dot9',
    summary: q('Sáu đồ vật trong bếp, bốn phép thử con tự làm: bấm, soi, thả nước, chạm thìa ấm.',
      'Six kitchen objects and four tests you can do yourself: press, hold to the light, drop in water, touch in warm water.'),
    terms: [
      q('vật liệu', 'material'),
      q('cứng', 'hard'),
      q('mềm', 'soft'),
      { vi: 'trong suốt', en: 'transparent', note: q('cho ánh sáng đi qua, nhìn thấy bên kia', 'lets light through so you can see the other side') },
      q('nổi', 'float'),
      q('chìm', 'sink'),
      { vi: 'dẫn nhiệt', en: 'conducts heat', note: q('cho nhiệt đi qua', 'lets heat travel through it') },
      { vi: 'đàn hồi', en: 'elastic', note: q('kéo giãn rồi trở lại hình cũ', 'stretches and returns to its old shape') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Gỗ, nhựa, cao su, thuỷ tinh, kim loại: chọn đồ dùng theo tính chất', en: 'Wood, plastic, rubber, glass, metal: choosing by property' },
        url: 'https://www.youtube.com/watch?v=yCuFa-lHlCM' },
      { kind: 'video', lang: 'vi', source: 'Lớp Học Trực Quan', verified: '2026-12-16',
        title: { vi: 'Thả đồ vật vào nước: vật nào nổi, vật nào chìm', en: 'Dropping things in water: which float, which sink' },
        url: 'https://www.youtube.com/watch?v=bQ6nYubH7-8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Chiếu đèn để biết vật nào cho ánh sáng đi qua', en: 'Shining a torch to see which things let light through' },
        url: 'https://www.youtube.com/watch?v=ddaWebWQ8iU' },
      search('en', q('Thí nghiệm nổi và chìm', 'Floating and sinking'), 'floating and sinking experiment for kids materials properties')
    ],
    steps: {
      hook: {
        scenario: q('Bát canh vừa múc ra bàn. Con cắm thìa inox và muỗng gỗ cạnh nhau.',
          'Hot soup is on the table. A metal spoon and a wooden spoon sit side by side.'),
        figure: picture(cardHook),
        prompt: q('Khi con sờ vào cán, cán nào nóng trước?', 'Which handle gets hot first when you touch it?'),
        options: [
          { text: q('Cán thìa inox', 'The metal spoon') },
          { text: q('Cán muỗng gỗ', 'The wooden spoon') },
          { text: q('Hai cán nóng như nhau', 'Both the same') }
        ],
        answer: 0,
        reveal: q('Cán thìa inox nóng trước. Kim loại đưa nhiệt đi nhanh, gỗ đưa nhiệt đi chậm.',
          'The metal handle warms first. Metal carries heat quickly; wood carries it slowly.')
      },
      explore: {
        widget: 's3-materials/material-box',
        intro: q('Chọn phép thử rồi chọn mẫu, bấm “Thử mẫu này”. Sáu mẫu nằm trong cùng một hộp.',
          'Pick a test, pick a sample, then press “Test this sample”. All six samples are in one box.'),
        tasks: [
          { id: 'push', auto: true, text: q('Bấm thử muỗng gỗ và quả bóng cao su. Cái nào lún?', 'Press the wooden spoon and the rubber ball. Which one dents?') },
          { id: 'look', auto: true, text: q('Soi viên bi kính và muỗng gỗ. Mẫu nào còn thấy chữ?', 'Test the glass marble and the spoon. Which one still shows the letter?') },
          { id: 'drop', auto: true, text: q('Thả cả sáu mẫu vào nước. Đếm xem có mấy mẫu nổi?', 'Drop all six samples in water. How many float?') },
          { id: 'warm', auto: true, text: q('Nhúng thìa inox và muỗng gỗ vào nước ấm. Cán nào ấm tay trước?', 'Put the metal and wooden spoons in warm water. Which handle feels warm first?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Bốn phép thử nói gì?', 'What do the four tests say?'), items: [cardPush, cardLook, cardFloat, cardWarm] },
        { type: 'callout', kind: 'myth', text: q('“Nặng là chìm.” Con tàu sắt rất nặng vẫn nổi, vì lòng tàu rỗng, chứa đầy không khí.',
          '“Heavy things sink.” A huge iron ship still floats because its hull is hollow and full of air.') },
        { type: 'check', question: question('c-floats', 'explain',
          q('Những thứ nào thường nổi khi thả vào nước? Chọn tất cả ý đúng.', 'Which of these usually float in water? Choose all that are right.'), [
            choice(q('Mảnh gỗ', 'A wood block'), q('Gỗ nhẹ hơn nước cùng cỡ nên nổi.', 'Wood is lighter than the same bulk of water.'), true),
            choice(q('Thìa inox', 'A metal spoon'), q('Thìa inox chìm xuống đáy cốc.', 'A metal spoon drops to the bottom.')),
            choice(q('Nắp chai nhựa', 'A plastic cap'), q('Nắp nhựa rỗng và nhẹ nên nổi.', 'A plastic cap is light and floats.'), true),
            choice(q('Viên bi kính', 'A glass marble'), q('Viên kính nhỏ nhưng nặng hơn nước cùng cỡ.', 'The marble is small but heavier than the same bulk of water.')),
            choice(q('Quả bóng cao su', 'A rubber ball'), q('Bóng rỗng chứa khí nên nổi.', 'The ball holds air inside, so it floats.'), true)
          ], q('Trong hộp, chỉ mẫu kim loại và thuỷ tinh chìm.', 'In the box only the metal and glass samples sink.'), 'multi') },
        { type: 'chain', title: q('Vì sao chọn vật liệu đó?', 'Why that material?'), items: [cardPot, cardWindow, cardRubber, cardPaper] },
        { type: 'callout', kind: 'myth', text: q('“Nhựa đều mờ.” Có loại nhựa trong như vỏ chai nước, nhìn xuyên qua được như kính.',
          '“Plastic is never clear.” Some plastic, like a drink bottle, is as see-through as glass.') },
        { type: 'check', question: question('c-handle', 'explain',
          q('Vì sao cán xoong thường làm bằng nhựa hoặc gỗ?', 'Why is a pot handle usually plastic or wood?'), [
            choice(q('Vì nhựa và gỗ dẫn nhiệt kém, đỡ nóng tay', 'Because plastic and wood block heat well'), q('Nhiệt đi qua chúng chậm, tay con chưa kịp nóng.', 'Heat moves through them slowly, so your hand stays cool.'), true),
            choice(q('Vì nhựa và gỗ trong suốt, nhìn xuyên qua được', 'Because plastic and wood let all light through'), q('Cán xoong không cần trong suốt. Cái cần là dẫn nhiệt kém.', 'Pan handles do not need to be clear. They need to conduct heat poorly.')),
            choice(q('Vì nhựa và gỗ nặng tay hơn kim loại', 'Because plastic and wood feel heavier'), q('Ngược lại, chúng nhẹ hơn. Nhẹ không làm cán bớt nóng.', 'They are actually lighter, and lightness does not stop heat.'))
          ], q('Chọn vật liệu vì tính chất của nó hợp với việc đó.', 'A material is chosen because its properties fit the job.')) },
        { type: 'callout', kind: 'warning', text: q('Thử ở nhà: dùng nước ấm, không dùng nước sôi; nhờ người lớn canh bếp. Mảnh kính vỡ thì gọi người lớn, đừng nhặt bằng tay.',
          'At home use warm water, never boiling water, and keep a grown-up nearby. Ask an adult for broken glass; never pick it up bare-handed.') },
        { type: 'callout', kind: 'model', text: q('Mỗi vật liệu ở đây chỉ có một mẫu. Cùng là nhựa nhưng có loại cứng, loại mềm, loại trong.',
          'Each material here is one sample only. Plastic comes hard, soft and clear, so results can differ.') },
        { type: 'callout', kind: 'tip', text: q('Làm xong, lau khô mẫu và ghi vào vở: cứng hay mềm, nổi hay chìm. Ghi chép giống như nhà khoa học nhỏ.',
          'Dry the samples and write in your notebook: hard or soft, floats or sinks. That is what small scientists do.') }
      ] },
      summary: {
        links: [{ lesson: 's3-states', note: { vi: 'Xem tiếp ba thể rắn, lỏng, khí của vật chất.', en: 'Continue with solids, liquids, and gases.' } }],
        figure: { svg: figMap, alt: q('Bốn ô phép thử: bấm đồ vật, soi chữ A, thả vào nước, nhúng nước ấm.',
          'Four test boxes: pressing objects, a letter seen through glass, objects in water, spoons in warm water.') },
        keyPoints: [
          art(cardPush.svg, cardPush.alt, q('Bấm: gỗ cứng, cao su mềm.', 'Press: wood hard, rubber soft.')),
          art(cardLook.svg, cardLook.alt, q('Kính cho ánh sáng qua.', 'Glass lets light through.')),
          art(cardFloat.svg, cardFloat.alt, q('Gỗ, nhựa nổi; kim loại, kính chìm.', 'Wood, plastic float; metal, glass sink.')),
          art(cardWarm.svg, cardWarm.alt, q('Kim loại dẫn nhiệt tốt.', 'Metal carries heat well.')),
          art(cardPot.svg, cardPot.alt, q('Chọn vật liệu vì tính chất.', 'Choose by properties.'))
        ]
      },
      practice: { questions: [
        { id: 'p-sort', type: 'classify', kind: 'explain',
          prompt: q('Phân loại sáu mẫu: cứng hay mềm? Bấm và uốn thử.', 'Sort the six samples: hard or soft? Press and bend them.'),
          buckets: [{ id: 'hard', label: q('Cứng', 'Hard') }, { id: 'soft', label: q('Mềm', 'Soft') }],
          items: [
            { text: q('Muỗng gỗ', 'Wooden spoon'), bucket: 'hard', feedback: q('Bấm không lún nên xếp vào cứng.', 'No dent under a finger, so it is hard.') },
            { text: q('Thìa inox', 'Metal spoon'), bucket: 'hard', feedback: q('Kim loại cứng và chắc.', 'Metal is hard and strong.') },
            { text: q('Nắp chai nhựa', 'Plastic cap'), bucket: 'hard', feedback: q('Nắp nhựa bấm không lõm.', 'A bottle cap does not dent.') },
            { text: q('Mảnh giấy vở', 'Paper sheet'), bucket: 'soft', feedback: q('Giấy mỏng, gập dễ nên là mềm.', 'Paper is thin and folds, so it counts as soft.') },
            { text: q('Quả bóng cao su', 'Rubber ball'), bucket: 'soft', feedback: q('Bóp thì lún, buông thì phồng lại.', 'It dents under your fingers and springs back.') },
            { text: q('Viên bi kính', 'Glass marble'), bucket: 'hard', feedback: q('Kính rất cứng nhưng giòn, rơi là vỡ.', 'Glass is hard but brittle; it breaks if dropped.') }
          ],
          explain: q('Bốn mẫu cứng, hai mẫu mềm. Thuỷ tinh cứng nhưng dễ vỡ.', 'Four samples are hard, two are soft. Glass is hard but breaks easily.') },
        question('p-pot', 'explain', q('Vì sao người ta làm xoong bằng kim loại mà không bằng thuỷ tinh?',
          'Why is a pot made of metal rather than glass?'), [
          choice(q('Vì kim loại dẫn nhiệt tốt và chịu lửa', 'Metal conducts heat and withstands fire'), q('Kim loại đưa nhiệt vào canh nhanh và không nứt vì lửa.', 'Metal sends heat into the soup quickly and does not crack from the fire.'), true),
          choice(q('Vì kim loại trong suốt, thấy canh bên trong', 'Metal is clear so you see inside the pot'), q('Kim loại không nhìn xuyên qua được. Muốn nhìn thì dùng vung kính.', 'Metal is not transparent; a glass lid is what lets you look.')),
          choice(q('Vì kim loại nhẹ hơn thuỷ tinh nhiều', 'Metal is much lighter than glass is'), q('Nhiều kim loại nặng hơn thuỷ tinh cùng cỡ. Cái chính là nhiệt đi qua nhanh.', 'Metal of the same size is often heavier. The key point is how fast heat travels.'))
        ], q('Xoong cần dẫn nhiệt tốt; cán cần dẫn nhiệt kém.', 'A pot body needs to carry heat; a handle needs to block it.')),
        question('p-error', 'find-error', q('Bảo nói: “Thìa nhựa cũng nóng nhanh như thìa inox, vì đều là thìa.” Con sửa thế nào?',
          'Bao says: “A plastic spoon heats as fast as a metal one, since both are spoons.” What is wrong?'), [
          choice(q('Hai thìa giống nhau nên nóng nhanh như nhau', 'Two spoons look alike so both heat equally'), q('Cùng hình dạng nhưng khác chất liệu thì dẫn nhiệt khác nhau.', 'Same shape, different material, different heat flow.')),
          choice(q('Nhựa dẫn nhiệt chậm nên nóng chậm hơn', 'Plastic conducts slowly so it warms later'), q('Thử nước ấm cho thấy thìa inox ấm lên trước.', 'The warm-water test shows the metal spoon warms first.'), true),
          choice(q('Nhựa nổi trên nước nên không hề nóng', 'Plastic floats so it never gets warm'), q('Nổi hay chìm không quyết chuyện nóng nhanh. Nhựa vẫn nóng, nhưng chậm.', 'Floating does not decide heating speed. Plastic does warm up, just slowly.'))
        ], q('Hình cái thìa không quan trọng bằng chất liệu làm ra nó.', 'What a spoon is made of matters more than its shape.')),
        question('p-paper', 'what-if', q('Thả mảnh giấy khô vào bát nước rồi để đó. Chuyện gì xảy ra?',
          'A dry sheet of paper is placed in a bowl of water and left there. What happens?'), [
          choice(q('Giấy nổi mãi trên mặt nước, không đổi', 'It floats forever and never changes'), q('Giấy ngấm nước, nặng dần rồi chìm.', 'Paper soaks up water, gets heavier and sinks.')),
          choice(q('Giấy nổi lúc đầu, ngấm nước thì chìm dần', 'It floats at first, then sinks as it soaks'), q('Nước chui vào lỗ nhỏ trong giấy nên giấy nặng hơn.', 'Water fills the tiny holes in paper, so it becomes heavier.'), true),
          choice(q('Giấy tan hết trong nước như đường khuấy', 'It dissolves completely like stirred sugar'), q('Giấy mềm và bở ra nhưng không biến mất trong nước.', 'Paper turns soft and mushy but does not vanish in water.'))
        ], q('Tính chất có thể đổi theo thời gian ngâm nước.', 'Soaking can change what a material does.')),
        { id: 'p-count', type: 'numeric', kind: 'compute',
          prompt: q('Hộp có sáu mẫu. Bốn mẫu nổi, còn lại chìm. Mấy mẫu chìm?',
            'The box has six samples. Four float, the rest sink. How many sink?'),
          answer: 2, unit: q('mẫu', 'samples'),
          wrongFeedback: q('Đếm lại: 6 mẫu tất cả, trừ 4 mẫu nổi.', 'Count again: 6 samples in all, minus the 4 that float.'),
          commonErrors: [{ value: 4, feedback: q('4 là số mẫu nổi, không phải mẫu chìm.', '4 is how many float, not how many sink.') }],
          explain: q('6 – 4 = 2. Thìa inox và viên bi kính chìm.', '6 - 4 = 2. The metal spoon and the glass marble sink.') },
        /* Added 12/12/2026 (Tự soạn; TN&XH 3 (CT 2018) không có bài này, nội dung theo Khoa học 4 (Kết nối tri thức), Bài 13; words and pictures our own) */
        Object.assign(question('s3-mt-whatif-ball-wood', 'what-if', q('Nếu quả bóng chơi đập xuống sân làm bằng gỗ cứng thay vì cao su, chuyện gì xảy ra?',
          'If a bouncy ball were made of hard wood instead of rubber, what would happen when bounced?'), [
          choice(q('Bóng chỉ nảy thấp vì gỗ đàn hồi kém', 'It bounces low as wood is poorly elastic'), q('Đúng! Cao su đàn hồi tốt nên bóng nảy cao. Gỗ cứng, đàn hồi kém nên chỉ nảy thấp.', 'Right! Rubber is very elastic so it bounces high. Hard wood is poorly elastic, so it bounces low.'), true),
          choice(q('Bóng nảy cao hơn vì gỗ cứng và nặng hơn', 'It bounces higher as wood is harder and heavier'), q('Cứng và nặng không làm bóng nảy cao. Quả bóng cần vật liệu đàn hồi tốt như cao su.', 'Being heavy and hard does not make a ball bounce high. It needs elastic rubber.')),
          choice(q('Bóng gỗ sẽ mềm và bóp lún như cao su', 'The wooden ball feels soft like rubber'), q('Gỗ là vật liệu cứng, bấm không lún và không co giãn tốt như cao su.', 'Wood is a hard material; it does not dent or spring back like rubber.'))
        ], q('Quả bóng nảy cao nhờ tính đàn hồi tốt của cao su. Đổi sang gỗ cứng, đàn hồi kém thì bóng chỉ nảy thấp.',
          'A ball bounces high thanks to rubber\'s elasticity. Hard wood is poorly elastic, so a wooden ball only bounces low.')),
          { figure: { svg: figBallWood, alt: q('Quả bóng cao su bên trái và quả bóng gỗ rơi xuống sân kèm dấu hỏi bên phải.',
            'A rubber ball on the left and a wooden ball dropping to the ground with a question mark on the right.') } })
      ] },
      apply: {
        intro: q('Nhìn quanh nhà, con đoán vật liệu rồi thử lại bằng mắt.', 'Look around the house, guess the material, then check it yourself.'),
        figure: picture(cardPot),
        questions: [
          Object.assign(question('a-cup', 'connect', q('Em con hay làm rơi cốc. Nên chọn cốc bằng gì?', 'Your little brother often drops his cup. What should the cup be made of?'), [
            choice(q('Cốc nhựa, vì nhẹ và khó vỡ', 'Plastic, as it is light and hard to break'), q('Nhựa rơi xuống nền chỉ nảy rồi đứng yên.', 'A plastic cup bounces on the floor and stays whole.'), true),
            choice(q('Cốc thuỷ tinh, vì trong suốt đẹp', 'Glass, because it looks clear and very nice'), q('Kính đẹp nhưng rơi là vỡ, mảnh kính cắt tay.', 'Glass is pretty but shatters, and the pieces cut hands.')),
            choice(q('Cốc kim loại, vì dẫn nhiệt nhanh', 'Metal, because it carries heat well'), q('Kim loại không vỡ, nhưng cốc kim loại dẫn nhiệt nên nước nóng làm tay con nóng theo.', 'Metal does not break, but it carries heat, so hot drinks burn your hand.'))
          ], q('Chọn vật liệu theo chuyện gì hay xảy ra trong nhà.', 'Choose the material that fits what happens at home.')), { figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"48\" font-size=\"22\">Hay làm rơi</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">Often dropped</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"163\" font-size=\"22\">Chọn tính chất</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Match property</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"278\" font-size=\"22\">Chọn cốc nào?</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">Which cup?</text></g></svg>", alt: { vi: 'Sơ đồ chọn vật liệu làm cốc phù hợp với tình huống sử dụng.', en: 'Diagram choosing a cup material to match daily use.' } } }),
          question('a-window', 'real-world', q('Vì sao cửa sổ làm bằng kính chứ không bằng gỗ?', 'Why are windows made of glass and not wood?'), [
            choice(q('Vì kính trong suốt, cho ánh sáng vào nhà', 'Because glass lets daylight into the room'), q('Kính trong suốt nên ban ngày không cần bật đèn.', 'Clear glass lets light through, so the room stays bright.'), true),
            choice(q('Vì kính cứng chắc hơn gỗ và rất khó vỡ', 'Because glass is stronger than wood is'), q('Kính giòn, rơi hay va mạnh là vỡ. Người ta dùng kính vì nó trong.', 'Glass is brittle. It is used because it is clear, not because it is tough.')),
            choice(q('Vì kính nhẹ hơn gỗ nên treo lên rất dễ', 'Because glass is lighter than wood to hang'), q('Kính thường nặng hơn gỗ cùng cỡ. Cái cần ở cửa sổ là nhìn ra ngoài.', 'Glass is usually heavier. A window is there so you can see out.'))
          ], q('Cửa sổ cần tính chất trong suốt của kính.', 'A window needs glass for its transparency.')),
          question('a-box', 'predict', q('Con đậy nắp một chai nhựa rỗng rồi thả vào xô nước. Chiếc chai sẽ thế nào?', 'You cap an empty plastic bottle and place it in a bucket of water. What happens?'), [
            choice(q('Chai chìm vì vỏ nhựa nặng hơn nước', 'It sinks as plastic is heavier than water'), q('Vỏ chai mỏng, bên trong toàn không khí, nên cả chai nhẹ hơn nước cùng cỡ.', 'The bottle wall is thin and the inside is all air, so the whole bottle is lighter than the same bulk of water.')),
            choice(q('Chai nổi vì bên trong chứa đầy khí', 'It floats as the bottle is full of air'), q('Chai rỗng nhẹ nên nổi; đổ đầy nước thì nó chìm dần.', 'An empty bottle floats; fill it with water and it sinks lower.'), true),
            choice(q('Chai lơ lửng vì nhựa không dẫn nhiệt', 'It stays mid-water as it blocks heat'), q('Dẫn nhiệt không liên quan tới nổi hay chìm. Con nghĩ xem chai rỗng nhẹ hơn hay nặng hơn nước.', 'Heat conduction does not affect floating. Think whether the empty bottle is lighter than water.'))
          ], q('Đổi lượng khí bên trong thì kết quả thả nước đổi theo.', 'Change the air inside and the float test changes.')),
          /* Added 12/12/2026 (Tự soạn; TN&XH 3 (CT 2018) không có bài này, nội dung theo Khoa học 4 (Kết nối tri thức), Bài 13; words and pictures our own) */
          Object.assign(question('s3-mt-apply-wipe-table', 'real-world', q('Cốc nước bị đổ ra bàn học. Con nên chọn đồ vật làm bằng vật liệu nào để lau khô?',
            'Water spills on your study desk. Which material should you pick to wipe it dry?'), [
            choice(q('Khăn vải bông vì vải thấm nước tốt', 'Cotton cloth because it absorbs water'), q('Đúng! Vải bông mềm và thấm hút nước tốt nên lau nhanh khô mặt bàn.', 'Right! Cotton cloth is soft and absorbs water well, so it dries the desk quickly.'), true),
            choice(q('Túi ni-lông vì không thấm nước', 'Plastic bag because it blocks water'), q('Ni-lông không thấm nước nên chỉ đẩy vũng nước chạy quanh bàn chứ không hút khô được.', 'Plastic does not absorb water; it only pushes the puddle around instead of drying it.')),
            choice(q('Tấm nhựa cứng vì rất bền và nhẹ', 'Hard plastic board as it is very sturdy'), q('Nhựa cứng không hút được nước. Con chọn vật liệu thấm hút nước tốt hơn nhé.', 'Hard plastic cannot absorb water. Choose a material that absorbs water well.'))
          ], q('Áo mưa cần vật liệu không thấm nước, còn khăn lau bàn lại cần vải bông thấm nước tốt.',
            'Raincoats need waterproof materials, while a wiping cloth needs cotton that absorbs water well.')),
            { figure: { svg: figSpill, alt: q('Chiếc cốc nghiêng làm đổ vũng nước trên mặt bàn học, phía trên có dấu hỏi chọn đồ lau khô.',
              'A tipped cup with a water puddle on a desk and a question mark asking what to wipe it with.') } })
        ],
        mission: q('Cùng người lớn chọn năm đồ vật trong bếp. Đoán trước: cái nào cứng, cái nào nổi. Sau đó thử: bấm tay, thả vào bát nước ấm. Ghi lại xem có mấy lần con đoán đúng.',
          'With a grown-up, pick five kitchen objects. Guess first: which are hard, which float. Then test them by pressing and dropping into a bowl of warm water. Count how many guesses were right.')
      },
      review: { cards: [
        review('r-tests', q('Bốn phép thử nào con vừa dùng?', 'Which four tests did you use?'),
          q('Bấm thử, soi ánh sáng, thả vào nước, chạm nước ấm.', 'Press, hold to the light, drop in water, feel the warm one.')),
        review('r-clear', q('Vật liệu nào cho ánh sáng đi qua?', 'Which material lets light through?'),
          q('Thuỷ tinh, và một số nhựa trong như vỏ chai.', 'Glass, and some clear plastics like a bottle.')),
        review('r-float', q('Trong sáu mẫu, những mẫu nào chìm?', 'Which of the six samples sink?'),
          q('Thìa inox và viên bi kính. Bốn mẫu còn lại nổi.', 'The metal spoon and the glass marble. The other four float.')),
        review('r-heat', q('Trong sáu mẫu, vật liệu nào dẫn nhiệt tốt nhất?', 'Of the six samples, which material conducts heat best?'),
          q('Kim loại. Xoong làm bằng kim loại, cán làm bằng nhựa.', 'Metal. Pots are metal; handles are plastic.')),
        review('r-myth', q('Một chiếc tàu sắt rất nặng, vì sao vẫn nổi?', 'A steel ship is very heavy. Why does it still float?'),
          q('Vì thân tàu rỗng, chứa nhiều không khí nên nhẹ hơn lượng nước nó chiếm chỗ.', 'The hull is hollow and holds air, so it is lighter than the water it pushes aside.')),
        review('r-safe', q('Khi thử với nước nóng, con cần làm gì?', 'What do you need when testing with hot water?'),
          q('Dùng nước ấm, có người lớn, cẩn thận đồ thuỷ tinh.', 'Use warm water with an adult nearby and be careful with glass.')),
        review('r-next', q('Muỗng gỗ múc canh nóng thì tay vẫn mát. Vì sao?', 'A wooden spoon in hot soup keeps your hand cool. Why?'),
          q('Vì gỗ dẫn nhiệt chậm. Bài “Nóng và lạnh” sẽ nói nhiệt đi từ đâu sang đâu.',
            'Wood carries heat slowly. The “Hot and cold” lesson shows where heat travels.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* Đã rà (2026-12): TNXH 3 KNTT không có bài vật liệu, nên đây là bài mở rộng. */
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-materials", {
 "figures": {
  "p-sort": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"22\" width=\"46\" height=\"32\" rx=\"4\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"2\"/><path d=\"M24,32 Q43,28 62,32 M24,42 Q43,46 62,42\" fill=\"none\" stroke=\"#fde68a\" stroke-width=\"1.5\"/><ellipse cx=\"94\" cy=\"34\" rx=\"14\" ry=\"9\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"106\" y=\"31\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"146\" y=\"22\" width=\"46\" height=\"32\" rx=\"6\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"2\"/><circle cx=\"158\" cy=\"32\" r=\"3\" fill=\"#ca8a04\"/><circle cx=\"174\" cy=\"30\" r=\"2.5\" fill=\"#ca8a04\"/><circle cx=\"166\" cy=\"44\" r=\"3\" fill=\"#ca8a04\"/><circle cx=\"182\" cy=\"42\" r=\"2.5\" fill=\"#ca8a04\"/><rect x=\"218\" y=\"14\" width=\"12\" height=\"8\" rx=\"2\" fill=\"#2563eb\"/><rect x=\"212\" y=\"22\" width=\"24\" height=\"36\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"212\" y1=\"36\" x2=\"236\" y2=\"36\" stroke=\"#38bdf8\" stroke-width=\"4\"/><circle cx=\"274\" cy=\"38\" r=\"16\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"2\"/><path d=\"M266,30 Q274,24 282,32\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"268\" cy=\"33\" r=\"3\" fill=\"#ffffff\"/><path d=\"M312,24 Q336,18 360,24 L356,54 Q336,48 316,54 Z\" fill=\"#fbcfe8\" stroke=\"#db2777\" stroke-width=\"2\"/><line x1=\"324\" y1=\"22\" x2=\"322\" y2=\"52\" stroke=\"#f472b6\" stroke-width=\"1.5\"/><line x1=\"344\" y1=\"22\" x2=\"342\" y2=\"52\" stroke=\"#f472b6\" stroke-width=\"1.5\"/><line x1=\"314\" y1=\"38\" x2=\"358\" y2=\"38\" stroke=\"#f472b6\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"106\" width=\"154\" height=\"90\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cứng</text><text class=\"en\" x=\"105\" y=\"170\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1e293b\">Hard</text></g><rect x=\"218\" y=\"106\" width=\"154\" height=\"90\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Mềm</text><text class=\"en\" x=\"295\" y=\"170\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1e293b\">Soft</text></g></svg>",
   "alt": {
    "vi": "Sáu mẫu vật quen thuộc gỗ, thìa inox, bông xốp, nhựa, bi kính.",
    "en": "Six familiar objects above two sorting trays labelled Hard and Soft."
   }
  },
  "p-pot": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff7ed\"/><rect x=\"30\" y=\"94\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"146\" y=\"94\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"44\" y=\"86\" width=\"104\" height=\"58\" rx=\"8\" fill=\"#94a3b8\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><g transform=\"translate(96,164) scale(0.9)\"><path d=\"M0,-18 C12,-6 14,10 0,16 C-14,10 -12,-6 0,-18 Z\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><path d=\"M0,-6 C6,2 6,10 0,13 C-6,10 -6,2 0,-6 Z\" fill=\"#fde047\"/></g><rect x=\"224\" y=\"94\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"340\" y=\"94\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"238\" y=\"86\" width=\"104\" height=\"58\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"52\" r=\"24\" fill=\"#ea580c\"/><text x=\"200\" y=\"61\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Xoong kim loại đặt trên bếp lửa đun sôi nước.",
    "en": "Metal pot boiling water on a stove beside a comparison frame with a glass pot and question mark."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><path d=\"M84,132 L264,132 L244,188 L104,188 Z\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><line x1=\"138\" y1=\"138\" x2=\"112\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"208\" y1=\"138\" x2=\"236\" y2=\"92\" stroke=\"#2563eb\" stroke-width=\"10\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"16\" width=\"286\" height=\"66\" rx=\"12\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"167\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nóng nhanh như nhau?</text><text class=\"en\" x=\"167\" y=\"63\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Heat up equally fast?</text></g><circle cx=\"352\" cy=\"48\" r=\"24\" fill=\"#ea580c\"/><text x=\"352\" y=\"57\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bát canh nóng cắm thìa inox và thìa nhựa.",
    "en": "Hot soup bowl with a metal spoon and plastic spoon, Bao asking if both heat up equally fast."
   }
  },
  "p-paper": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><path d=\"M36,104 L186,104 L170,178 L52,178 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><rect x=\"78\" y=\"96\" width=\"64\" height=\"12\" rx=\"3\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"204\" y1=\"134\" x2=\"264\" y2=\"134\" stroke=\"#ea580c\" stroke-width=\"4\"/><polygon points=\"272,134 264,137.6 264,130.4\" fill=\"#ea580c\"/><circle cx=\"324\" cy=\"134\" r=\"28\" fill=\"#ea580c\"/><text x=\"324\" y=\"145\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bát nước trong có mảnh giấy khô đặt trên mặt nước, mũi tên thời gian chỉ sang dấu hỏi.",
    "en": "Water bowl with dry paper floating on top, time arrow pointing to a question mark."
   }
  },
  "p-count": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"124\" y=\"20\" width=\"152\" height=\"54\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d4ed8\">6 mẫu</text><text class=\"en\" x=\"200\" y=\"65\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1d4ed8\">6 items</text></g><line x1=\"160\" y1=\"78\" x2=\"114.6\" y2=\"109.4\" stroke=\"#16a34a\" stroke-width=\"3.5\"/><polygon points=\"108,114 112.5,106.5 116.6,112.4\" fill=\"#16a34a\"/><line x1=\"240\" y1=\"78\" x2=\"285.4\" y2=\"109.4\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"292,114 283.4,112.4 287.5,106.5\" fill=\"#ea580c\"/><rect x=\"24\" y=\"120\" width=\"162\" height=\"74\" rx=\"10\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"152\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#15803d\">Nổi: 4 mẫu</text><text class=\"en\" x=\"105\" y=\"173\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Float: 4</text></g><rect x=\"214\" y=\"120\" width=\"162\" height=\"74\" rx=\"10\" fill=\"#fff\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"152\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Chìm: ? mẫu</text><text class=\"en\" x=\"295\" y=\"173\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Sink: ?</text></g></svg>",
   "alt": {
    "vi": "Hộp ghi 6 mẫu có mũi tên tách thành hai nhóm Nổi 4 mẫu và Chìm chấm hỏi mẫu.",
    "en": "Box labelled 6 items splitting into Floating 4 items and Sinking ? items."
   }
  },
  "a-window": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"74\" y=\"28\" width=\"186\" height=\"156\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#92400e\" stroke-width=\"4\"/><line x1=\"167\" y1=\"28\" x2=\"167\" y2=\"184\" stroke=\"#92400e\" stroke-width=\"3\"/><line x1=\"74\" y1=\"106\" x2=\"260\" y2=\"106\" stroke=\"#92400e\" stroke-width=\"3\"/><circle cx=\"122\" cy=\"66\" r=\"16\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"142.0\" y1=\"66.0\" x2=\"149.0\" y2=\"66.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"136.1\" y1=\"80.1\" x2=\"141.1\" y2=\"85.1\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"122.0\" y1=\"86.0\" x2=\"122.0\" y2=\"93.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"107.9\" y1=\"80.1\" x2=\"102.9\" y2=\"85.1\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"102.0\" y1=\"66.0\" x2=\"95.0\" y2=\"66.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"107.9\" y1=\"51.9\" x2=\"102.9\" y2=\"46.9\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"122.0\" y1=\"46.0\" x2=\"122.0\" y2=\"39.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"136.1\" y1=\"51.9\" x2=\"141.1\" y2=\"46.9\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"326\" cy=\"106\" r=\"28\" fill=\"#ea580c\"/><text x=\"326\" y=\"117\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Khung cửa sổ phòng học mở ra trời nắng đẹp kèm dấu chấm hỏi chọn vật liệu làm cửa.",
    "en": "Classroom window frame looking out to sunny sky with a question mark about window material."
   }
  }
 },
 "prompts": {
  "p-error": "Bảo nói thìa nhựa nóng nhanh như thìa inox. Con sửa lại thế nào?"
 },
 "optionPics": {
  "a-window": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"38\" cy=\"44\" r=\"14\" fill=\"#facc15\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"56.0\" y1=\"44.0\" x2=\"63.0\" y2=\"44.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"50.7\" y1=\"56.7\" x2=\"55.7\" y2=\"61.7\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"38.0\" y1=\"62.0\" x2=\"38.0\" y2=\"69.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"25.3\" y1=\"56.7\" x2=\"20.3\" y2=\"61.7\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"44.0\" x2=\"13.0\" y2=\"44.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"25.3\" y1=\"31.3\" x2=\"20.3\" y2=\"26.3\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"38.0\" y1=\"26.0\" x2=\"38.0\" y2=\"19.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"50.7\" y1=\"31.3\" x2=\"55.7\" y2=\"26.3\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"94\" y=\"24\" width=\"14\" height=\"92\" rx=\"3\" fill=\"#bae6fd\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"58\" y1=\"56\" x2=\"160.2\" y2=\"82\" stroke=\"#64748b\" stroke-width=\"4\"/><polygon points=\"168,84 159.4,85.5 161.1,78.5\" fill=\"#d97706\"/></svg>",
    "alt": {
     "vi": "Tia nắng vàng chiếu xuyên qua tấm kính vào phòng sáng.",
     "en": "Yellow sun rays shining straight through clear glass."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"116\" y=\"24\" width=\"14\" height=\"92\" rx=\"3\" fill=\"#bae6fd\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"42\" y1=\"104\" x2=\"88\" y2=\"58\" stroke=\"#92400e\" stroke-width=\"8\" stroke-linecap=\"round\"/><rect x=\"74\" y=\"34\" width=\"32\" height=\"20\" rx=\"4\" fill=\"#64748b\" stroke=\"#1e293b\" stroke-width=\"2\"/></svg>",
    "alt": {
     "vi": "Chiếc búa gõ vào tấm kính không vỡ.",
     "en": "A hammer hitting a glass pane without breaking it."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"40\" y1=\"86\" x2=\"160\" y2=\"54\" stroke=\"#1e293b\" stroke-width=\"4\"/><polygon points=\"100,72 86,112 114,112\" fill=\"#475569\"/><rect x=\"34\" y=\"64\" width=\"32\" height=\"20\" fill=\"#b45309\"/><rect x=\"132\" y=\"34\" width=\"28\" height=\"18\" fill=\"#bae6fd\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
    "alt": {
     "vi": "Tấm kính đặt trên cân nhẹ hơn khúc gỗ.",
     "en": "A glass pane on a balance scale lighter than a wooden block."
    }
   }
  ]
 },
 "cards": {
  "r-tests": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"18\" width=\"176\" height=\"86\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"30\" y=\"64\" width=\"32\" height=\"20\" rx=\"4\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"1.8\"/><path d=\"M46,34 L46,60\" stroke=\"#ea580c\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"60\" r=\"4\" fill=\"#fde68a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"126\" y=\"56\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bấm thử</text><text class=\"en\" x=\"126\" y=\"74\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">Press</text></g><rect x=\"208\" y=\"18\" width=\"176\" height=\"86\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"242\" cy=\"60\" r=\"12\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M242,40V44 M242,76V80 M222,60H226 M258,60H262 M228,46L231,49 M253,71L256,74 M228,74L231,71 M253,49L256,46\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"322\" y=\"56\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Soi nắng</text><text class=\"en\" x=\"322\" y=\"74\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">Shine light</text></g><rect x=\"16\" y=\"116\" width=\"176\" height=\"86\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M46,134 Q58,152 46,162 Q34,152 46,134 Z\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><path d=\"M26,178 Q36,172 46,178 Q56,184 66,178\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"126\" y=\"154\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thả nước</text><text class=\"en\" x=\"126\" y=\"172\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">Drop in water</text></g><rect x=\"208\" y=\"116\" width=\"176\" height=\"86\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"228\" y=\"156\" width=\"26\" height=\"28\" rx=\"4\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"2\"/><path d=\"M254,162 Q264,162 264,170 Q264,178 254,178\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2.5\"/><path d=\"M231,152 Q226,144 233,136 M241,150 Q236,142 243,134 M251,152 Q246,144 253,136\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"322\" y=\"154\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chạm ấm</text><text class=\"en\" x=\"322\" y=\"172\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">Touch warm</text></g></svg>",
   "alt": {
    "vi": "Bốn ô vuông minh hoạ bốn phép thử: Bấm thử, Soi nắng, Thả nước, Chạm nước ấm.",
    "en": "Four panels showing material tests: Press, Shine light, Drop in water, Touch warm water."
   }
  },
  "r-clear": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"48\" width=\"46\" height=\"22\" rx=\"5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"74\" y1=\"59\" x2=\"308\" y2=\"59\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"316,59 308,62.6 308,55.4\" fill=\"#d97706\"/><rect x=\"184\" y=\"28\" width=\"14\" height=\"62\" rx=\"3\" fill=\"#bae6fd\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"352\" cy=\"59\" r=\"16\" fill=\"#16a34a\"/><polyline points=\"344.8,59 350.4,65.08 359.68,53.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"24\" y=\"132\" width=\"46\" height=\"22\" rx=\"5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"74\" y1=\"143\" x2=\"168\" y2=\"143\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"176,143 168,146.6 168,139.4\" fill=\"#d97706\"/><rect x=\"184\" y=\"112\" width=\"18\" height=\"62\" rx=\"3\" fill=\"#92400e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"244\" cy=\"143\" r=\"16\" fill=\"#dc2626\"/><line x1=\"238\" y1=\"137\" x2=\"250\" y2=\"149\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"137\" x2=\"238\" y2=\"149\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>",
   "alt": {
    "vi": "Đèn pin chiếu tia sáng xuyên qua tấm kính trong suốt có tích xanh và bị tấm gỗ chặn lại.",
    "en": "Torch beam passing through clear glass with green check and blocked by wood."
   }
  },
  "r-float": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"14\" width=\"312\" height=\"128\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><path d=\"M46,42 Q86,34 126,42 Q166,50 206,42 Q246,34 286,42 Q326,50 354,42\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><rect x=\"74\" y=\"26\" width=\"44\" height=\"20\" rx=\"3\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"1.8\"/><line x1=\"78\" y1=\"34\" x2=\"114\" y2=\"34\" stroke=\"#fde68a\" stroke-width=\"1.5\"/><polygon points=\"154,24 180,24 176,44 158,44\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"1.8\"/><rect x=\"218\" y=\"26\" width=\"40\" height=\"18\" rx=\"4\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.8\"/><circle cx=\"230\" cy=\"34\" r=\"2\" fill=\"#ca8a04\"/><circle cx=\"246\" cy=\"36\" r=\"2\" fill=\"#ca8a04\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"312\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Nổi</text><text class=\"en en-swap\" x=\"312\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Float</text></g><ellipse cx=\"96\" cy=\"126\" rx=\"14\" ry=\"7\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"108\" y=\"124\" width=\"28\" height=\"5\" rx=\"2\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"176\" cy=\"124\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"2\"/><circle cx=\"172\" cy=\"120\" r=\"2.5\" fill=\"#ffffff\"/><circle cx=\"234\" cy=\"126\" r=\"8\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"242\" y1=\"126\" x2=\"270\" y2=\"126\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"258\" y1=\"126\" x2=\"258\" y2=\"133\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"266\" y1=\"126\" x2=\"266\" y2=\"133\" stroke=\"#475569\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"312\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#475569\">Chìm</text><text class=\"en en-swap\" x=\"312\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#475569\">Sink</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Gỗ, xốp: nổi</text><text class=\"en en-swap\" x=\"200\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Wood, foam: float</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"200\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Inox, bi, chìa khoá: chìm</text><text class=\"en en-swap\" x=\"200\" y=\"200\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Steel, marbles, keys: sink</text></g></svg>",
   "alt": {
    "vi": "Bể nước trong: nút bần, gỗ, nhựa nổi trên mặt; thìa inox và bi kính chìm dưới đáy.",
    "en": "Clear water tank: cork, wood, plastic floating at top; steel spoon and glass marble sunk at bottom."
   }
  },
  "r-heat": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"114\" y=\"56\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"270\" y=\"56\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"128\" y=\"48\" width=\"144\" height=\"72\" rx=\"8\" fill=\"#94a3b8\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><g transform=\"translate(200,140) scale(0.85)\"><path d=\"M0,-18 C12,-6 14,10 0,16 C-14,10 -12,-6 0,-18 Z\" fill=\"#f97316\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><path d=\"M0,-6 C6,2 6,10 0,13 C-6,10 -6,2 0,-6 Z\" fill=\"#fde047\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"104\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Kim loại: dẫn nhiệt</text><text class=\"en\" x=\"104\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Metal: conducts</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nhựa: mát tay</text><text class=\"en\" x=\"300\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Plastic: stays cool</text></g></svg>",
   "alt": {
    "vi": "Xoong kim loại ghi dẫn nhiệt tốt và tay cầm nhựa ghi giữ mát tay.",
    "en": "Metal pot labelled conducts heat well and plastic handles labelled stays cool."
   }
  },
  "r-myth": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"106\" width=\"352\" height=\"46\" rx=\"8\" fill=\"#38bdf8\" opacity=\"0.6\"/><polygon points=\"84,56 316,56 286,126 114,126\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Không khí</text><text class=\"en\" x=\"200\" y=\"109\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Air</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thân rỗng chứa khí → Nổi</text><text class=\"en\" x=\"200\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Hollow with air → Floats</text></g></svg>",
   "alt": {
    "vi": "Mặt cắt con tàu sắt nổi trên biển với khoang rỗng đầy không khí.",
    "en": "Cross-section of an iron ship floating on sea with hollow air space inside, labelled Hollow air hull floats."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-mat-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi đồ dùng hằng ngày vào đúng vật liệu phù hợp nhất để làm nó.",
     "en": "Sort each everyday object into the best material to make it."
    },
    "explain": {
     "vi": "Chọn vật liệu phải dựa vào tính chất cần dùng: trong suốt chọn kính, dẫn nhiệt chọn kim loại, cách nhiệt chọn nhựa hoặc gỗ.",
     "en": "Pick materials by needed property: glass for clarity, metal for heat, plastic or wood for grip safety."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Kính trong",
       "en": "Clear glass"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Kim loại",
       "en": "Metal"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Nhựa hoặc gỗ",
       "en": "Plastic or wood"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Cửa sổ lấy sáng",
       "en": "Bright window pane"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"24\" width=\"112\" height=\"92\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#92400e\" stroke-width=\"3.5\"/><line x1=\"100\" y1=\"24\" x2=\"100\" y2=\"116\" stroke=\"#92400e\" stroke-width=\"2.5\"/><circle cx=\"74\" cy=\"54\" r=\"12\" fill=\"#facc15\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"90.0\" y1=\"54.0\" x2=\"97.0\" y2=\"54.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"85.3\" y1=\"65.3\" x2=\"90.3\" y2=\"70.3\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"74.0\" y1=\"70.0\" x2=\"74.0\" y2=\"77.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"62.7\" y1=\"65.3\" x2=\"57.7\" y2=\"70.3\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"58.0\" y1=\"54.0\" x2=\"51.0\" y2=\"54.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"62.7\" y1=\"42.7\" x2=\"57.7\" y2=\"37.7\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"74.0\" y1=\"38.0\" x2=\"74.0\" y2=\"31.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"85.3\" y1=\"42.7\" x2=\"90.3\" y2=\"37.7\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Ô cửa sổ đón ánh nắng chiếu vào phòng.",
       "en": "A bright window letting sunlight into a room."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Kính trong suốt cho ánh sáng đi qua nên phòng luôn sáng sủa.",
       "en": "Clear glass lets sunlight pass right through into the room."
      }
     },
     {
      "text": {
       "vi": "Đáy xoong nấu ăn",
       "en": "Cooking pot base"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"46\" y=\"42\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"138\" y=\"42\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"34\" width=\"80\" height=\"48\" rx=\"8\" fill=\"#94a3b8\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><g transform=\"translate(100,102) scale(0.85)\"><path d=\"M0,-18 C12,-6 14,10 0,16 C-14,10 -12,-6 0,-18 Z\" fill=\"#f97316\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><path d=\"M0,-6 C6,2 6,10 0,13 C-6,10 -6,2 0,-6 Z\" fill=\"#fde047\"/></g></svg>",
      "alt": {
       "vi": "Đáy xoong đặt trên ngọn lửa bếp.",
       "en": "A metal pot base sitting over a stove flame."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Kim loại chịu nhiệt và dẫn nhiệt tốt giúp thức ăn mau chín.",
       "en": "Metal resists heat and conducts well so food cooks fast."
      }
     },
     {
      "text": {
       "vi": "Cán cầm ấm nước",
       "en": "Kettle handle"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M52,62 C52,46 124,46 124,62 L130,108 C130,116 46,116 46,108 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2.5\"/><ellipse cx=\"88\" cy=\"52\" rx=\"26\" ry=\"7\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"88\" cy=\"43\" r=\"5\" fill=\"#1e293b\"/><path d=\"M124,78 L156,56 L152,68 L126,92 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M154,50 Q150,41 156,32 M162,48 Q158,39 164,30 M170,50 Q166,41 172,32\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M58,52 Q88,12 118,52\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M72,34 Q88,22 104,34\" fill=\"none\" stroke=\"#f97316\" stroke-width=\"8\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Tay cầm bọc nhựa trên ấm nước nóng.",
       "en": "Plastic-coated handle on a hot water kettle."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Nhựa và gỗ dẫn nhiệt kém giúp con cầm ấm không bị nóng tay.",
       "en": "Plastic or wood conducts heat poorly so hands stay cool."
      }
     },
     {
      "text": {
       "vi": "Kính chắn gió xe",
       "en": "Car windshield"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"36\" y=\"74\" width=\"128\" height=\"34\" rx=\"8\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><path d=\"M48,74 L64,34 L136,34 L152,74 Z\" fill=\"#bae6fd\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"78\" y1=\"42\" x2=\"66\" y2=\"66\" stroke=\"#ffffff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"92\" y1=\"42\" x2=\"80\" y2=\"66\" stroke=\"#ffffff\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"60\" width=\"12\" height=\"8\" rx=\"3\" fill=\"#475569\"/><rect x=\"162\" y=\"60\" width=\"12\" height=\"8\" rx=\"3\" fill=\"#475569\"/><circle cx=\"54\" cy=\"90\" r=\"7\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.8\"/><circle cx=\"146\" cy=\"90\" r=\"7\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.8\"/><rect x=\"76\" y=\"86\" width=\"48\" height=\"12\" rx=\"3\" fill=\"#334155\"/><rect x=\"44\" y=\"108\" width=\"22\" height=\"14\" rx=\"4\" fill=\"#1e293b\"/><rect x=\"134\" y=\"108\" width=\"22\" height=\"14\" rx=\"4\" fill=\"#1e293b\"/></svg>",
      "alt": {
       "vi": "Kính trước xe ô tô nhìn rõ đường đi.",
       "en": "Clear car windshield showing the road ahead."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Kính trong giúp người lái nhìn rõ đường phía trước mà vẫn chắn gió bụi.",
       "en": "Clear glass blocks wind while letting the driver see clearly."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Con chọn cốc đựng nước nóng đi học: cốc thuỷ tinh mỏng hay cốc nhựa cứng có quai? Vì sao?",
   "en": "You need a cup for hot water at school. Between thin glass and sturdy plastic with a handle, which do you pick? Why?"
  },
  "points": [
   {
    "vi": "Chọn cốc nhựa cứng chịu nhiệt có tay cầm vì khó vỡ khi rơi.",
    "en": "Pick the sturdy cup with a handle because it resists breaking."
   },
   {
    "vi": "Cốc nhựa dẫn nhiệt kém và có quai nên cầm không bị bỏng tay.",
    "en": "Plastic conducts heat poorly and the handle keeps hands safe."
   }
  ],
  "model": {
   "vi": "Con chọn cốc nhựa cứng chịu nhiệt có tay cầm. Nó khó vỡ khi mang đi học. Nhựa dẫn nhiệt kém nên không bỏng tay.",
   "en": "I choose the sturdy heat-safe plastic cup with a handle. It will not break easily at school and keeps my hand from burning."
  },
  "explain": {
   "vi": "Chọn vật liệu làm đồ dùng phải xét cả độ bền, tính dẫn nhiệt và sự an toàn cho người dùng.",
   "en": "Choosing the right material considers strength, heat conduction, and safety for daily use."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><path d=\"M56,72 L62,164 L118,164 L124,72 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M58,98 L62,163 L118,163 L122,98 Z\" fill=\"#fb923c\" opacity=\"0.8\"/><path d=\"M76.4,68 Q69.6,56 79.8,48 M100.2,68 Q107,56 96.8,48\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M268,72 L274,164 L330,164 L336,72 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M270,98 L274,163 L330,163 L334,98 Z\" fill=\"#fb923c\" opacity=\"0.8\"/><path d=\"M288.4,68 Q281.6,56 291.8,48 M312.2,68 Q319,56 308.8,48\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M336,92 Q362,92 362,118 Q362,144 334,144\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"114\" r=\"24\" fill=\"#ea580c\"/><text x=\"200\" y=\"123\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Cốc thuỷ tinh mỏng bốc hơi nóng bên trái và cốc nhựa cứng có quai cầm bên phải.",
    "en": "Thin steaming glass cup on the left and sturdy handled plastic cup on the right with a question mark between."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-materials", [
 {
  "q": "c-handle",
  "img": "metal-pot-plastic-handles",
  "h": 225,
  "alt": {
   "vi": "Một chiếc xoong inox sáng bóng có hai quai cầm bằng nhựa đen đặt trên bếp.",
   "en": "A shiny stainless steel cooking pot with black plastic side handles sitting on a kitchen stove."
  }
 },
 {
  "q": "p-pot",
  "img": "metal-pot-on-stove",
  "h": 225,
  "alt": {
   "vi": "Một chiếc nồi kim loại sáng đang nấu canh trên bếp với làn hơi trắng bốc nhẹ.",
   "en": "A shiny metal cooking pot simmering soup on a kitchen burner with gentle steam rising."
  }
 },
 {
  "q": "p-error",
  "img": "plastic-metal-spoons-bowl",
  "h": 225,
  "alt": {
   "vi": "Một chiếc thìa nhựa trắng và một chiếc thìa inox cùng nhúng trong bát nước ấm trên bàn gỗ.",
   "en": "A white plastic spoon and a stainless steel spoon resting together in a ceramic bowl of warm water."
  }
 },
 {
  "q": "p-paper",
  "img": "dry-paper-over-water-bowl",
  "h": 225,
  "alt": {
   "vi": "Bàn tay bạn nhỏ cầm một mảnh giấy trắng khô ngay phía trên bát thuỷ tinh đựng đầy nước.",
   "en": "A child hand holding a small dry square of white paper right above a glass bowl of water."
  }
 },
 {
  "q": "a-window",
  "img": "house-glass-window",
  "h": 225,
  "alt": {
   "vi": "Một khung cửa sổ bằng kính trong viền gỗ đóng kín trên bức tường vàng nhạt của ngôi nhà Việt Nam.",
   "en": "A closed clear glass window with a wooden frame on a pale yellow house wall in daylight."
  }
 },
 {
  "q": "a-box",
  "img": "closed-empty-bottle-bucket",
  "h": 225,
  "alt": {
   "vi": "Một chai nhựa trong rỗng đã vặn chặt nắp xanh được cầm ngay phía trên xô nước đầy.",
   "en": "An empty clear plastic bottle tightly capped with a blue lid held just above a bucket of water."
  }
 },
 {
  "at": "steps.why.blocks.3.items.2",
  "img": "stretching-rubber-band",
  "h": 225,
  "alt": {
   "vi": "Hai bàn tay đang kéo giãn hai đầu một sợi dây chun cao su màu vàng phía trên bàn gỗ.",
   "en": "Two hands gently stretching a bright yellow rubber band wide above a wooden table."
  }
 },
 {
  "at": "steps.why.blocks.3.items.3",
  "img": "paper-stack-wooden-table",
  "h": 225,
  "alt": {
   "vi": "Một tập giấy trắng mỏng đặt bên trái cạnh chiếc bàn gỗ nâu chắc chắn ở bên phải trong lớp học.",
   "en": "A thin stack of blank white paper sheets beside a sturdy brown wooden school desk in a bright classroom."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
