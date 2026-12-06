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
    lbl(52, 226, '4 mẫu nổi', '4 float', GREEN, 'start') + lbl(348, 226, '2 mẫu chìm', '2 sink', RED, 'end'), 250),
  q('Bốn mẫu nổi sát mặt nước: muỗng gỗ, nắp nhựa, mảnh giấy, quả bóng. Thìa inox và viên bi kính nằm dưới đáy.',
    'Four samples float at the surface: wooden spoon, plastic cap, paper, rubber ball. The metal spoon and glass marble rest on the bottom.'),
  q('Bốn mẫu nổi, hai mẫu chìm: thìa inox và bi kính chìm.',
    'Four float, two sink: the metal spoon and the glass marble go down.'));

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

  KL.registerLesson({
    id: 's3-materials', version: 3, minutes: 20, owner: 'Qoder-dot9',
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
      search('vi', q('Tính chất của vật liệu quanh em', 'Common materials in Vietnamese'), 'tính chất vật liệu gỗ nhựa kim loại thuỷ tinh cho trẻ em'),
      search('en', q('Thí nghiệm nổi và chìm', 'Floating and sinking'), 'floating and sinking experiment for kids materials properties')
    ],
    steps: {
      hook: {
        scenario: q('Bát canh vừa múc ra bàn. Con cắm thìa inox và muỗng gỗ cạnh nhau.',
          'Hot soup is on the table. A metal spoon and a wooden spoon sit side by side.'),
        figure: picture(cardWarm),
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
          ], q('Trong sáu mẫu của hộp, bốn mẫu nổi, hai mẫu chìm.', 'Four of the six samples float; the metal and glass ones sink.'), 'multi') },
        { type: 'chain', title: q('Vì sao chọn vật liệu đó?', 'Why that material?'), items: [cardPot, cardWindow, cardRubber, cardPaper] },
        { type: 'callout', kind: 'myth', text: q('“Nhựa đều mờ.” Có loại nhựa trong như vỏ chai nước, nhìn xuyên qua được như kính.',
          '“Plastic is never clear.” Some plastic, like a drink bottle, is as see-through as glass.') },
        { type: 'check', question: question('c-handle', 'explain',
          q('Vì sao cán xoong thường làm bằng nhựa hoặc gỗ?', 'Why is a pot handle usually plastic or wood?'), [
            choice(q('Vì nhựa và gỗ dẫn nhiệt kém', 'Because plastic and wood conduct heat poorly'), q('Nhiệt đi qua chúng chậm, tay con chưa kịp nóng.', 'Heat moves through them slowly, so your hand stays cool.'), true),
            choice(q('Vì nhựa và gỗ nhìn xuyên qua được', 'Because plastic and wood let light through'), q('Cán xoong không cần trong suốt. Cái cần là không dẫn nhiệt.', 'A handle does not need to be clear; it needs to block heat.')),
            choice(q('Vì nhựa và gỗ nặng hơn kim loại', 'Because plastic and wood are heavier than metal'), q('Ngược lại, chúng nhẹ hơn. Nhẹ không làm cán bớt nóng.', 'They are actually lighter, and lightness does not stop heat.'))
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
          art(cardFloat.svg, cardFloat.alt, q('Bốn mẫu nổi, hai chìm.', 'Four float, two sink.')),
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
          choice(q('Vì kim loại dẫn nhiệt tốt và chịu được lửa', 'Metal conducts heat and survives the flame'), q('Kim loại đưa nhiệt vào canh nhanh và không nứt vì lửa.', 'Metal sends heat into the soup quickly and does not crack from the fire.'), true),
          choice(q('Vì kim loại trong suốt nên nhìn thấy canh trong xoong', 'Because metal is clear so you see the soup inside'), q('Kim loại không nhìn xuyên qua được. Muốn nhìn thì dùng vung kính.', 'Metal is not transparent; a glass lid is what lets you look.')),
          choice(q('Vì kim loại nhẹ hơn thuỷ tinh nên cầm một tay khoẻ', 'Because metal is lighter than glass, so one hand lifts it'), q('Nhiều kim loại nặng hơn thuỷ tinh cùng cỡ. Cái chính là nhiệt đi qua nhanh.', 'Metal of the same size is often heavier. The key point is how fast heat travels.'))
        ], q('Xoong cần dẫn nhiệt tốt; cán cần dẫn nhiệt kém.', 'A pot body needs to carry heat; a handle needs to block it.')),
        question('p-error', 'find-error', q('Bảo nói: “Thìa nhựa cũng nóng nhanh như thìa inox, vì đều là thìa.” Con sửa thế nào?',
          'Bao says: “A plastic spoon heats as fast as a metal one, since both are spoons.” What is wrong?'), [
          choice(q('Nói đúng, hai thìa giống nhau nên nóng như nhau', 'That is right: two spoons are the same, so they heat the same'), q('Cùng hình dạng nhưng khác chất liệu thì dẫn nhiệt khác nhau.', 'Same shape, different material, different heat flow.')),
          choice(q('Nhựa dẫn nhiệt chậm hơn nên nóng lâu hơn', 'Plastic carries heat slowly, so it warms later'), q('Thử nước ấm cho thấy thìa inox ấm lên trước.', 'The warm-water test shows the metal spoon warms first.'), true),
          choice(q('Nhựa nổi nên không chạm nước, vì thế không nóng', 'Plastic floats, so it never touches the water and stays cool'), q('Nổi hay chìm không quyết chuyện nóng nhanh. Nhựa vẫn nóng, nhưng chậm.', 'Floating does not decide heating speed. Plastic does warm up, just slowly.'))
        ], q('Hình cái thìa không quan trọng bằng chất liệu làm ra nó.', 'What a spoon is made of matters more than its shape.')),
        question('p-paper', 'what-if', q('Thả mảnh giấy khô vào bát nước rồi để đó. Chuyện gì xảy ra?',
          'A dry sheet of paper is placed in a bowl of water and left there. What happens?'), [
          choice(q('Giấy nổi mãi trên mặt nước, không thay đổi gì', 'The paper floats forever on the surface and never changes'), q('Giấy ngấm nước, nặng dần rồi chìm.', 'Paper soaks up water, gets heavier and sinks.')),
          choice(q('Giấy nổi lúc đầu, ướt đẫm thì chìm dần', 'It floats at first, then sinks as it soaks'), q('Nước chui vào lỗ nhỏ trong giấy nên giấy nặng hơn.', 'Water fills the tiny holes in paper, so it becomes heavier.'), true),
          choice(q('Giấy tan hết trong nước như đường vừa khuấy', 'The paper dissolves completely, like stirred sugar'), q('Giấy mềm và bở ra nhưng không biến mất trong nước.', 'Paper turns soft and mushy but does not vanish in water.'))
        ], q('Tính chất có thể đổi theo thời gian ngâm nước.', 'Soaking can change what a material does.')),
        { id: 'p-count', type: 'numeric', kind: 'compute',
          prompt: q('Hộp có sáu mẫu. Bốn mẫu nổi, còn lại chìm. Mấy mẫu chìm?',
            'The box has six samples. Four float, the rest sink. How many sink?'),
          answer: 2, unit: q('mẫu', 'samples'),
          wrongFeedback: q('Đếm lại: 6 mẫu tất cả, trừ 4 mẫu nổi.', 'Count again: 6 samples in all, minus the 4 that float.'),
          commonErrors: [{ value: 4, feedback: q('4 là số mẫu nổi, không phải mẫu chìm.', '4 is how many float, not how many sink.') }],
          explain: q('6 – 4 = 2. Thìa inox và viên bi kính chìm.', '6 - 4 = 2. The metal spoon and the glass marble sink.') }
      ] },
      apply: {
        intro: q('Nhìn quanh nhà, con đoán vật liệu rồi thử lại bằng mắt.', 'Look around the house, guess the material, then check it yourself.'),
        figure: picture(cardPot),
        questions: [
          Object.assign(question('a-cup', 'connect', q('Em con hay làm rơi cốc. Nên chọn cốc bằng gì?', 'Your little brother often drops his cup. What should the cup be made of?'), [
            choice(q('Nhựa, vì nhẹ và không vỡ', 'Plastic, because it is light and does not break'), q('Nhựa rơi xuống nền chỉ nảy rồi đứng yên.', 'A plastic cup bounces on the floor and stays whole.'), true),
            choice(q('Thuỷ tinh, vì trong suốt đẹp', 'Glass, because it looks clear and nice'), q('Kính đẹp nhưng rơi là vỡ, mảnh kính cắt tay.', 'Glass is pretty but shatters, and the pieces cut hands.')),
            choice(q('Kim loại, vì dẫn nhiệt tốt', 'Metal, because it conducts heat'), q('Kim loại không vỡ, nhưng cốc kim loại dẫn nhiệt nên nước nóng làm tay con nóng theo.', 'Metal does not break, but it carries heat, so hot drinks burn your hand.'))
          ], q('Chọn vật liệu theo chuyện gì hay xảy ra trong nhà.', 'Choose the material that fits what happens at home.')), { figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"48\" font-size=\"22\">Hay làm rơi</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">Often dropped</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"163\" font-size=\"22\">Chọn tính chất</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Match property</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"278\" font-size=\"22\">Nhựa nhẹ bền</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">Light plastic</text></g></svg>", alt: { vi: 'Sơ đồ chọn vật liệu làm cốc phù hợp với tình huống sử dụng.', en: 'Diagram choosing a cup material to match daily use.' } } }),
          question('a-window', 'real-world', q('Vì sao cửa sổ làm bằng kính chứ không bằng gỗ?', 'Why are windows made of glass and not wood?'), [
            choice(q('Vì kính cho ánh sáng vào nhà', 'Because glass lets daylight into the room'), q('Kính trong suốt nên ban ngày không cần bật đèn.', 'Clear glass lets light through, so the room stays bright.'), true),
            choice(q('Vì kính chắc hơn gỗ, khó vỡ', 'Because glass is stronger than wood and hard to break'), q('Kính giòn, rơi hay va mạnh là vỡ. Người ta dùng kính vì nó trong.', 'Glass is brittle. It is used because it is clear, not because it is tough.')),
            choice(q('Vì kính nhẹ hơn gỗ nên dễ treo', 'Because glass is lighter than wood, so it hangs easily'), q('Kính thường nặng hơn gỗ cùng cỡ. Cái cần ở cửa sổ là nhìn ra ngoài.', 'Glass is usually heavier. A window is there so you can see out.'))
          ], q('Cửa sổ cần tính chất trong suốt của kính.', 'A window needs glass for its transparency.')),
          question('a-box', 'predict', q('Con đậy nắp một chai nhựa rỗng rồi thả vào xô nước. Chiếc chai sẽ thế nào?', 'You cap an empty plastic bottle and place it in a bucket of water. What happens?'), [
            choice(q('Chai chìm vì nhựa nặng hơn nước cùng kích thước', 'It sinks because plastic is heavier than the same bulk of water'), q('Vỏ chai mỏng, bên trong toàn không khí, nên cả chai nhẹ hơn nước cùng cỡ.', 'The bottle wall is thin and the inside is all air, so the whole bottle is lighter than the same bulk of water.')),
            choice(q('Chai nổi vì trong chai chứa đầy không khí', 'It floats because the bottle is full of air'), q('Chai rỗng nhẹ nên nổi; đổ đầy nước thì nó chìm dần.', 'An empty bottle floats; fill it with water and it sinks lower.'), true),
            choice(q('Chai lơ lửng giữa xô vì nhựa không dẫn nhiệt', 'It hangs in the middle because plastic conducts no heat'), q('Dẫn nhiệt không liên quan tới nổi hay chìm. Chai rỗng đậy kín đầy khí nên nổi.', 'Heat has nothing to do with floating. A sealed empty bottle full of air floats.'))
          ], q('Đổi lượng khí bên trong thì kết quả thả nước đổi theo.', 'Change the air inside and the float test changes.'))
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
