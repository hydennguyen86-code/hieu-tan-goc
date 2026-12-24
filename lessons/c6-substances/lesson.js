/* c6-substances - Sự đa dạng của chất (KHTN 6 KNTT, Chương II, Bài 9).
 * Original text, problems and figures; textbook (SGK KHTN 6 KNTT, tr. 28-29) used only for scope, order and terminology.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 23, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }
  function P(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function at(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>'; }

  /* Small drawings of real things, each about 56 wide and centred on (0, 0) */
  var IC = {
    bamboo: P('M-8,30 L-8,-30 M8,30 L8,-22', null, GREEN, 7) + P('M-12,10 L-4,10 M-12,-10 L-4,-10 M4,14 L12,14 M4,-6 L12,-6', null, '#bbf7d0', 2.5) +
      P('M-8,-18 Q-24,-28 -28,-14 Q-16,-10 -8,-18 Z M8,-12 Q22,-26 28,-12 Q18,-4 8,-12 Z M-8,-28 Q4,-40 12,-30 Q2,-22 -8,-28 Z', '#4ade80', GREEN, 2),
    stone: P('M-28,18 Q-32,-6 -12,-14 Q10,-24 24,-6 Q34,12 24,20 Z', '#a8a29e', '#57534e') + P('M-12,-2 Q-2,-8 8,-4', null, '#e7e5e4', 3),
    cup: P('M-20,-26 L20,-26 L14,26 L-14,26 Z', '#e0f2fe', BLUE) + P('M-11,-14 L-8,14', null, '#fff', 4),
    bowl: P('M-28,-10 L28,-10 Q24,20 8,22 L-8,22 Q-24,20 -28,-10 Z', '#fff', '#475569') + P('M-22,2 Q0,12 22,2', null, BLUE, 3),
    fish: P('M-26,0 Q-6,-22 16,0 Q-6,22 -26,0 Z', '#fdba74', ORANGE) + P('M14,0 L30,-14 L30,14 Z', '#fb923c', ORANGE) + '<circle cx="-14" cy="-3" r="3" fill="' + INK + '"/>',
    lemonade: P('M-20,-26 L20,-26 L14,28 L-14,28 Z', '#fff', '#475569') + P('M-18,-10 L18,-10 L14,26 L-14,26 Z', '#fef08a') + '<circle cx="14" cy="-26" r="11" fill="#fde047" stroke="#a16207" stroke-width="2"/>' + P('M14,-35 L14,-17 M5,-26 L23,-26', null, '#a16207', 1.5),
    pot: P('M-24,-10 L24,-10 L22,20 L-22,20 Z', '#cbd5e1', '#475569') + P('M-32,-2 L-24,-2 M24,-2 L32,-2', null, '#475569', 5) + P('M-26,-12 L26,-12 M0,-18 L0,-14', null, '#475569', 4),
    spoon: '<ellipse cx="-20" cy="0" rx="15" ry="10" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/><rect x="-6" y="-4" width="40" height="8" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>',
    onion: P('M-6,4 Q-14,-18 -8,-32 M0,4 Q0,-20 2,-34 M6,4 Q14,-14 12,-30', null, GREEN, 4) + P('M-20,4 L20,4 L14,28 L-14,28 Z', '#b45309', '#78350f'),
    jar: '<rect x="-22" y="-18" width="44" height="46" rx="7" fill="#fff" stroke="#475569" stroke-width="2.5"/><rect x="-16" y="-28" width="32" height="10" rx="3" fill="#94a3b8"/>' + P('M-17,24 Q0,-2 17,24 Z', '#e2e8f0', '#94a3b8', 1.5),
    dissolve: P('M-34,-28 L-34,28 L34,28 L34,-28', '#fff', BLUE) + '<rect x="-32" y="-12" width="64" height="38" fill="#93c5fd"/><circle cx="-16" cy="12" r="3.5" fill="#fff"/><circle cx="8" cy="4" r="3.5" fill="#fff"/><circle cx="18" cy="16" r="3.5" fill="#fff"/><circle cx="-6" cy="-2" r="2.5" fill="#fff"/>',
    char: P('M-42,2 Q0,42 42,2 Z', '#fff', '#475569') + '<ellipse cx="0" cy="2" rx="34" ry="11" fill="#1e293b"/>' + P('M-12,-14 Q-8,-24 -12,-32 M10,-14 Q14,-24 10,-32', null, '#64748b', 2.5),
    nail: '<rect x="-34" y="-6" width="62" height="12" fill="#94a3b8" stroke="#334155" stroke-width="2"/>' + P('M28,-6 L42,0 L28,6 Z', '#94a3b8', '#334155', 2) + '<rect x="-42" y="-14" width="9" height="28" rx="3" fill="#64748b"/>',
    rust: '<rect x="-34" y="-6" width="62" height="12" fill="#b45309" stroke="#7c2d12" stroke-width="2"/>' + P('M28,-6 L42,0 L28,6 Z', '#b45309', '#7c2d12', 2) + '<rect x="-42" y="-14" width="9" height="28" rx="3" fill="#9a3412"/>' + '<circle cx="-18" cy="-7" r="4" fill="#92400e"/><circle cx="2" cy="7" r="5" fill="#92400e"/><circle cx="18" cy="-6" r="4" fill="#92400e"/><circle cx="-8" cy="22" r="3" fill="#b45309"/><circle cx="8" cy="25" r="2.5" fill="#b45309"/>'
  };
  /* A panel with one or two drawings on top and a label below */
  function panel(x, y, h, fill, stroke, icons, vi, en, color) {
    var c = x + 93, n = icons.length;
    return box(x, y, 186, h, fill, stroke) + icons.map(function (k, i) { return at(n === 1 ? c : c - 42 + i * 84, y + 48, IC[k]); }).join('') + B(c, y + 112, vi, en, color);
  }

  /* Hook figure: two jars of white crystals (salt vs sugar) */
  function hookJar(x, fill, stroke, vi, en) {
    var c = x + 93;
    return box(x, 10, 186, 246, fill, stroke) + '<rect x="' + (c - 45) + '" y="38" width="90" height="92" rx="10" fill="#fff" stroke="#475569" stroke-width="2.5"/>' +
      '<rect x="' + (c - 36) + '" y="24" width="72" height="14" rx="4" fill="#94a3b8"/>' + P('M' + (c - 38) + ',124 Q' + c + ',84 ' + (c + 38) + ',124 Z', '#e2e8f0', '#94a3b8', 1.5) +
      F(c, 80, '?', stroke, 32) + B(c, 162, vi, en, stroke) + B(c, 216, 'hạt trắng', 'white grains', INK);
  }
  var figHook = card(hookJar(8, FILL.blue, BLUE, 'Lọ A', 'Jar A') + hookJar(206, FILL.orange, ORANGE, 'Lọ B', 'Jar B'), 266);

  /* Why chain 1.1: Object classification diagram (natural/man-made & living/non-living) */
  var picObjTypes = card(
    panel(8, 8, 148, FILL.green, GREEN, ['bamboo', 'stone'], 'Tự nhiên', 'Natural', GREEN) +
    panel(206, 8, 148, FILL.blue, BLUE, ['cup', 'bowl'], 'Nhân tạo', 'Man-made', BLUE) +
    panel(8, 166, 148, FILL.purple, PURPLE, ['bamboo', 'fish'], 'Vật sống', 'Living', PURPLE) +
    panel(206, 166, 148, FILL.grey, MUTED, ['stone', 'cup'], 'Không sống', 'Non-living', INK), 322);

  /* Why chain 1.2: Objects are made of substances (1 object -> many substances; 1 substance -> many objects) */
  var picObjVsSub = card(
    box(10, 8, 380, 172, FILL.yellow, ORANGE) + at(54, 62, IC.lemonade) +
    B(232, 38, '1 vật: nước chanh', '1 object: lemonade', ORANGE) +
    B(232, 96, 'Nước · Đường', 'Water · Sugar', INK) + B(232, 146, 'và citric acid', 'and citric acid', INK) +
    box(10, 190, 380, 122, FILL.blue, BLUE) + at(54, 222, IC.pot) +
    B(236, 220, '1 chất: Nhôm (Al)', '1 substance: aluminium', BLUE) +
    B(200, 274, 'Nồi · Thìa · Khung cửa', 'Pot · Spoon · Window frame', INK), 320);

  /* Why chain 2.1: Sugar dissolving (physical) vs sugar charring into black char (chemical) */
  function twoLines(x, fill, stroke, icon, a, b, bColor) {
    return panel(x, 8, 206, fill, stroke, [icon], a[0], a[1], stroke) + B(x + 93, 178, b[0], b[1], bColor);
  }
  var picSugarCompare = card(
    twoLines(8, FILL.blue, BLUE, 'dissolve', ['Đường tan', 'Sugar dissolves'], ['Vẫn là đường', 'Still sugar'], INK) +
    twoLines(206, FILL.orange, ORANGE, 'char', ['Đường cháy', 'Sugar burns'], ['Ra than đen', 'Black char'], RED), 222);

  /* Why chain 2.2: Iron physical properties vs iron rusting (chemical) */
  var picIronRust = card(
    twoLines(8, FILL.grey, '#475569', 'nail', ['Đinh sắt xám', 'Grey iron nail'], ['Vẫn là sắt', 'Still iron'], BLUE) +
    twoLines(206, FILL.red, RED, 'rust', ['Gỉ nâu xốp', 'Brown rust'], ['Có chất mới', 'New substance'], RED), 222);

  /* c6sb-p3: vapour from the bubbles of boiling water meets a cold glass plate (observation only, no conclusion) */
  function drop(x, y) { return P('M' + x + ',' + (y - 9) + ' C' + (x + 7) + ',' + (y + 1) + ' ' + (x + 6) + ',' + (y + 8) + ' ' + x + ',' + (y + 8) + ' C' + (x - 6) + ',' + (y + 8) + ' ' + (x - 7) + ',' + (y + 1) + ' ' + x + ',' + (y - 9) + ' Z', '#38bdf8', '#0369a1', 2); }
  var picBubbleTest = card(
    '<rect x="39" y="104" width="114" height="61" fill="#bae6fd"/>' + P('M36,88 L36,168 L156,168 L156,88', null, '#475569', 5) +
    [[62, 148, 8], [96, 130, 10], [128, 150, 7], [78, 118, 6], [122, 120, 8]].map(function (b) { return '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#f0f9ff" stroke="#0369a1" stroke-width="2"/>'; }).join('') +
    P('M34,26 L184,46 L182,56 L32,36 Z', '#e0f2fe', BLUE, 3) + drop(74, 56) + drop(110, 61) + drop(148, 66) +
    B(200, 48, 'tấm kính lạnh', 'cold glass', BLUE, 'start') + B(172, 128, 'nước đang sôi', 'boiling water', ORANGE, 'start') +
    B(200, 206, 'Giọt này thử ra là nước', 'These drops test as water', INK), 244);

  /* Apply figure: 4 kitchen objects drawn neutrally (no answer hints) */
  var figApply = card(
    panel(8, 8, 148, FILL.blue, BLUE, ['cup'], 'Cốc', 'Glass cup', BLUE) +
    panel(206, 8, 148, FILL.green, GREEN, ['onion'], 'Chậu hành lá', 'Potted onion', GREEN) +
    panel(8, 166, 148, FILL.grey, '#475569', ['spoon'], 'Muỗng nhôm', 'Aluminium spoon', INK) +
    panel(206, 166, 148, FILL.yellow, ORANGE, ['jar'], 'Lọ đường', 'Sugar jar', ORANGE), 322);

  /* Summary concept map, one column so that the letters stay large on a phone */
  var figMap = (function () {
    var s = box(10, 8, 380, 64, FILL.purple, PURPLE) + B(200, 36, 'SỰ ĐA DẠNG CỦA CHẤT', 'VARIETY OF SUBSTANCES', '#4c1d95');
    [[GREEN, ['Phân loại vật thể', 'Classifying objects'], ['Tự nhiên / Nhân tạo', 'Natural / Man-made'], ['Vật sống / Không sống', 'Living / Non-living']],
      [BLUE, ['Vật thể và chất', 'Objects and substances'], ['Vật thể tạo từ chất', 'Made of substances'], ['1 chất → nhiều vật', '1 substance → many objects']],
      [PURPLE, ['Tính chất vật lí', 'Physical properties'], ['Không tạo chất mới', 'No new substance'], ['Thể, màu, tan, sôi…', 'State, colour, boiling…']],
      [ORANGE, ['Tính chất hoá học', 'Chemical properties'], ['Tạo ra chất mới', 'Forms a new substance'], ['Cháy, phân huỷ, gỉ…', 'Burning, decomposing, rust…']]
    ].forEach(function (r, i) {
      var y = 82 + i * 180;
      s += box(10, y, 380, 170, '#fff', r[0]) + B(200, y + 32, r[1][0], r[1][1], r[0]) + B(200, y + 84, r[2][0], r[2][1], INK) + B(200, y + 134, r[3][0], r[3][1], MUTED);
    });
    s += box(10, 802, 380, 64, '#fef2f2', RED) + '<circle cx="36" cy="834" r="15" fill="' + RED + '"/>' + '<rect x="33.5" y="824" width="5" height="12" rx="2" fill="#fff"/><circle cx="36" cy="841" r="2.8" fill="#fff"/>' +
      B(222, 830, 'Đổi màu ≠ chất mới', 'New colour ≠ new substance', RED);
    return card(s, 874);
  })();

  /* Key point cards (short captions <= 12 words) */
  var kpNatMan = card(panel(8, 8, 148, FILL.green, GREEN, ['bamboo', 'stone'], 'Tự nhiên', 'Natural', GREEN) + panel(206, 8, 148, FILL.blue, BLUE, ['cup', 'bowl'], 'Nhân tạo', 'Man-made', BLUE), 164);
  var kpLiveNon = card(panel(8, 8, 148, FILL.purple, PURPLE, ['bamboo', 'fish'], 'Vật sống', 'Living', PURPLE) + panel(206, 8, 148, FILL.grey, MUTED, ['stone', 'cup'], 'Không sống', 'Non-living', INK), 164);
  var kpObjSub = card(box(10, 8, 380, 84, FILL.yellow, ORANGE) + at(48, 54, IC.lemonade) + B(230, 44, '1 vật: nhiều chất', '1 object: many substances', ORANGE) +
    box(10, 102, 380, 84, FILL.blue, BLUE) + at(52, 143, IC.pot) + B(232, 138, '1 chất: nhiều vật', '1 substance: many objects', BLUE), 194);
  var kpPhysChem = card(twoLines(8, FILL.blue, BLUE, 'dissolve', ['Vật lí', 'Physical'], ['vẫn chất cũ', 'same substance'], INK) +
    twoLines(206, FILL.orange, ORANGE, 'char', ['Hoá học', 'Chemical'], ['ra chất mới', 'new substance'], RED), 222);
  var kpTrap = card(B(174, 44, 'Sủi bọt là có chất mới', 'Bubbles = new substance', RED) + cross(354, 40) +
    B(174, 112, 'Cây là vật không sống', 'Trees are non-living', RED) + cross(354, 108), 156);

  KL.registerLesson({
    id: 'c6-substances',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Quanh ta có hàng triệu vật thể và chất khác nhau: làm sao phân biệt vật sống với vật không sống, và biết khi nào một chất đã biến thành chất mới?',
      en: 'Millions of objects and substances surround us: how do we tell living from non-living things, and know when a new substance has formed?'
    },

    terms: [
      { vi: 'vật thể tự nhiên', en: 'natural object', note: { vi: 'vật thể có sẵn trong tự nhiên như hòn đá, con sông, cây lúa', en: 'an object found in nature such as a stone, river, or rice plant' } },
      { vi: 'vật thể nhân tạo', en: 'man-made object', note: { vi: 'vật thể do con người tạo ra như cốc thuỷ tinh, cái bát, chiếc bút', en: 'an object made by humans such as a glass cup, bowl, or pen' } },
      { vi: 'vật sống', en: 'living thing', note: { vi: 'vật có khả năng trao đổi chất, lớn lên và sinh sản (thực vật, động vật…)', en: 'an organism that exchanges matter, grows, and reproduces' } },
      { vi: 'tính chất vật lí', en: 'physical property', note: { vi: 'tính chất nhận biết không tạo ra chất mới: thể, màu, mùi, vị, tính tan, nhiệt độ sôi…', en: 'a property observed without forming a new substance: state, colour, solubility, boiling point' } },
      { vi: 'tính chất hoá học', en: 'chemical property', note: { vi: 'khả năng biến đổi thành chất mới như bị cháy, bị phân huỷ, bị gỉ sét', en: 'the ability to change into a new substance, such as burning, decomposing, or rusting' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: "VietJack Tiểu học & THCS", verified: '2026-12-17',
        title: { vi: "Bài 9: Sự đa dạng của chất (VietJack)", en: "Lesson 9: Variety of substances (VietJack)" },
        url: 'https://www.youtube.com/watch?v=NL8sMdi9b44' },
      { kind: 'video', lang: 'vi', source: "Thầy Nguyễn Chí Sơn", verified: '2026-12-17',
        title: { vi: "Bài 9: Sự đa dạng của chất (Thầy Nguyễn Chí Sơn)", en: "Lesson 9: Variety of substances (Mr. Chi Son)" },
        url: 'https://www.youtube.com/watch?v=7AkZN7xzAsU' },
      { kind: 'video', lang: 'vi', source: "Học trực tuyến OLM", verified: '2026-12-17',
        title: { vi: "Bài 9: Sự đa dạng của chất - Phần 1 (OLM.VN)", en: "Lesson 9: Variety of substances - Part 1 (OLM.VN)" },
        url: 'https://www.youtube.com/watch?v=dTuZvBvjmrU' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tính chất vật lí và tính chất hoá học (tiếng Anh)', en: 'Physical vs chemical properties explained for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('physical and chemical properties middle school science') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Vật sống và vật không sống (tiếng Anh)', en: 'Living and non-living things characteristics' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('living and nonliving things science grade 6') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Trên kệ bếp có hai lọ thuỷ tinh bị bong nhãn, đều chứa hạt trắng giống nhau: người lớn cho biết một lọ là muối ăn, một lọ là đường trắng.',
          en: 'Two kitchen jars lost their labels and both hold white grains: an adult tells you one is table salt and the other is white sugar.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Hai lọ thuỷ tinh Lọ A và Lọ B đều chứa chất hạt màu trắng có dấu hỏi.', en: 'Two glass jars, Jar A and Jar B, both holding white grains marked with question marks.' }
        },
        prompt: { vi: 'Vì sao hai chất nhìn bên ngoài giống nhau nhưng vẫn là hai chất khác nhau?', en: 'Why are they two different substances even though they look alike?' },
        options: [
          { text: { vi: 'Mỗi chất có tính chất đặc trưng riêng', en: 'Each has its own characteristic properties' } },
          { text: { vi: 'Vì hạt trong lọ này to hơn hạt trong lọ kia', en: 'Because the grains in one jar are bigger' } },
          { text: { vi: 'Vì màu sắc bên ngoài luôn đủ phân biệt', en: 'Because colour alone always tells them apart' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Mỗi chất có tập hợp **tính chất đặc trưng** riêng! Với chất lạ chưa rõ nhãn, không tự nếm mà cần hỏi người lớn hoặc dán nhãn kỹ; trong thí nghiệm có thầy cô hướng dẫn, khi đun nóng đường phân huỷ thành than đen còn muối ăn thì không.',
          en: 'Every substance has its own **characteristic properties**! Never taste an unlabelled powder—ask an adult and label jars clearly; in a teacher-led heating demo, sugar decomposes and chars black while salt does not.'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm chọn nút nhóm bên cạnh từng thẻ để phân loại vật thể và tính chất. Chỉ lần bấm đầu của mỗi thẻ mới được tính đúng; nếu bấm nhầm, con đọc giải thích rồi làm tiếp ở thẻ khác hoặc chọn Bộ thẻ khác.',
          en: 'Click the group button next to each card to sort objects and properties. Only your first click on each card counts; if you miss one, read why, then go on with other cards or choose Another set.'
        },
        widget: 'c6-substances/sort-lab',
        tasks: [
          { id: 'sort-origin', auto: true, text: { vi: 'Ở tab Tự nhiên / Nhân tạo, xếp đúng ngay lần bấm đầu ít nhất 3 vật thể trong một bộ thẻ, có cả hai nhóm.', en: 'In Natural / Man-made, sort at least 3 objects of one set right on the first click, with some in both groups.' } },
          { id: 'sort-living', auto: true, text: { vi: 'Ở tab Vật sống / Không sống, xếp đúng ngay lần bấm đầu ít nhất 3 vật thể trong một bộ thẻ, có cả hai nhóm.', en: 'In Living / Non-living, sort at least 3 objects of one set right on the first click, with some in both groups.' } },
          { id: 'sort-props', auto: true, text: { vi: 'Ở tab Tính chất vật lí / Hoá học, xếp đúng ngay lần bấm đầu ít nhất 3 tính chất trong một bộ thẻ, có cả hai nhóm.', en: 'In Physical / Chemical, sort at least 3 properties of one set right on the first click, with some in both groups.' } },
          { id: 'full-board', auto: true, text: { vi: 'Xếp đúng ngay lần bấm đầu cả 5 thẻ của một bộ thẻ.', en: 'Get all 5 cards of one set right on the first click.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Mọi thứ quanh ta đều là vật thể, và ở đâu có vật thể thì ở đó có chất. Mỗi chất lại có tính chất vật lí và hoá học riêng.',
            en: 'Everything around us is an object made of substances, and each substance has its own physical and chemical properties.'
          } },
          { type: 'chain', title: { vi: 'Vật thể và chất quanh ta', en: 'Objects and substances around us' }, items: [
            { svg: picObjTypes, alt: { vi: 'Sơ đồ 4 nhóm vật thể: tự nhiên, nhân tạo, vật sống và vật không sống.', en: 'Diagram of 4 object groups: natural, man-made, living, and non-living.' },
              text: { vi: 'Vật thể chia theo **tự nhiên / nhân tạo** hoặc **vật sống** (lớn lên, sinh sản) / **không sống**.', en: 'Objects split into **natural / man-made** or **living** (grow, reproduce) / **non-living**.' } },
            { svg: picObjVsSub, alt: { vi: 'Cốc nước chanh gồm nhiều chất; một chất nhôm tạo ra nồi, thìa, khung cửa.', en: 'Lemonade contains several substances; aluminium makes pots, spoons, and frames.' },
              text: { vi: '**Chất tạo nên vật thể**: một vật có thể gồm nhiều chất, và một chất có trong nhiều vật.', en: '**Substances make objects**: one object can hold many substances, and one substance makes many objects.' } }
          ] },
          { type: 'check', question: { id: 'c6sb-c1', type: 'mcq',
            prompt: { vi: 'Trong các vật thể sau, vật thể nào vừa là vật thể tự nhiên vừa là vật sống?', en: 'Which of the following is both a natural object and a living thing?' },
            options: [
              { text: { vi: 'Cây xoài ngoài vườn', en: 'Mango tree in a garden' }, correct: true, feedback: { vi: 'Chuẩn! Cây xoài mọc trong tự nhiên, có trao đổi chất, lớn lên và sinh sản nên là vật sống.', en: 'Right! A mango tree is natural and grows, exchanges matter, and reproduces.' } },
              { text: { vi: 'Hòn đá vôi trên núi', en: 'Limestone rock on a hill' }, feedback: { vi: 'Đá vôi là vật thể tự nhiên nhưng không lớn lên hay sinh sản nên là vật không sống.', en: 'Limestone is natural, but it does not grow or reproduce, so it is non-living.' } },
              { text: { vi: 'Cốc thuỷ tinh trên bàn', en: 'Glass cup on a table' }, feedback: { vi: 'Cốc thuỷ tinh do con người chế tạo (nhân tạo) và là vật không sống.', en: 'A glass cup is man-made and non-living.' } },
              { text: { vi: 'Con rô-bốt đồ chơi', en: 'Toy robot on a shelf' }, feedback: { vi: 'Rô-bốt chuyển động được nhưng do con người lắp ráp và không sinh sản nên là vật không sống.', en: 'A robot moves, but it is man-made and cannot grow or reproduce.' } }
            ],
            explain: { vi: 'Cây xoài (thực vật) là vật thể tự nhiên và là vật sống vì có trao đổi chất, lớn lên, sinh sản.', en: 'A mango tree is both natural and living because plants grow and reproduce.' } } },
          { type: 'callout', kind: 'myth', text: {
            vi: '**Ngộ nhận:** "Cây cối đứng yên nên là vật không sống" và "Mỗi vật thể chỉ gồm một chất duy nhất". Thực vật lớn lên, sinh sản nên là **vật sống**; còn cây bút chì gồm gỗ, than chì, sơn và cả kim loại!',
            en: '**Myth:** "Trees stay still so they are non-living" and "Each object is made of just one substance". Plants grow and reproduce, so they are **living**; a wooden pencil contains wood, graphite, paint, and metal!'
          } },
          { type: 'chain', title: { vi: 'Tính chất vật lí và tính chất hoá học', en: 'Physical and chemical properties' }, items: [
            { svg: picSugarCompare, alt: { vi: 'Đường tan trong nước vẫn là đường (vật lí); đường cháy thành than đen tạo chất mới (hoá học).', en: 'Sugar dissolving stays sugar (physical); sugar charring black forms a new substance (chemical).' },
              text: { vi: '**Tính chất vật lí** không tạo chất mới (thể, màu, tan, sôi); **hoá học** tạo ra **chất mới**.', en: '**Physical properties** form no new substance (state, colour, dissolving); **chemical** ones form a **new substance**.' } },
            { svg: picIronRust, alt: { vi: 'Đinh sắt cứng màu xám không tạo chất mới; đinh sắt bị gỉ nâu xốp tạo ra chất mới.', en: 'A hard grey iron nail forms no new substance; rusting into brown flakes forms a new substance.' },
              text: { vi: 'Sắt cứng, màu xám là tính chất vật lí; sắt biến thành **gỉ sắt** là tính chất hoá học.', en: 'Iron being hard and grey is physical; iron turning into **rust** is a chemical property.' } }
          ] },
          { type: 'callout', kind: 'warning', text: {
            vi: '**An toàn thí nghiệm:** Tuyệt đối không nếm hay ghé sát mũi ngửi trực tiếp hoá chất lạ. Mọi thí nghiệm đun nóng (như thắng đường, rất dễ bỏng nặng) chỉ **làm cùng bố mẹ hoặc thầy cô**; không tự đốt lửa ở nhà.',
            en: '**Lab safety:** Never taste or directly sniff unknown chemicals. Any heating experiment (such as heating sugar, which can cause severe burns) must only be done **with a parent or teacher**; never light flames yourself.'
          } },
          { type: 'check', question: { id: 'c6sb-c2', type: 'mcq',
            prompt: { vi: 'Minh nhỏ vài giọt màu thực phẩm vào cốc nước lọc rồi khuấy đều thấy nước đổi sang màu đỏ. Riêng việc đổi màu này đã đủ kết luận có chất mới tạo thành chưa?', en: 'Minh adds a few drops of food colouring to water and stirs until it turns red. Does this colour change alone prove a new substance formed?' },
            options: [
              { text: { vi: 'Chưa đủ, vì chỉ trộn màu mà chưa tạo chất mới', en: 'Not enough, mixing colour forms no new substance' }, correct: true, feedback: { vi: 'Đúng. Nước và phẩm màu chỉ trộn đều với nhau, cả hai vẫn là chất cũ.', en: 'Right. The water and the dye only mix; both are still the same substances.' } },
              { text: { vi: 'Đủ rồi, cứ thấy đổi màu là chắc chắn có chất mới', en: 'Yes, any colour change always proves a new substance' }, feedback: { vi: 'Không phải mọi lần đổi màu đều tạo chất mới: pha màu vào nước chỉ là trộn lẫn, vẫn là các chất cũ.', en: 'Not every colour change makes a new substance: stirring dye into water keeps the original substances.' } },
              { text: { vi: 'Đủ rồi, vì nước lọc ban đầu vốn không có màu đỏ', en: 'Yes, because clear water had no red colour before' }, feedback: { vi: 'Màu đỏ đến từ chính phẩm màu vừa nhỏ vào chứ không phải chất mới sinh ra.', en: 'The red colour came from the dye you added, not from a newly formed substance.' } },
              { text: { vi: 'Chưa đủ, chỉ khi có mùi khét mới là biến đổi hoá học', en: 'Not enough, only a burnt smell counts as chemical' }, feedback: { vi: 'Mùi chỉ là một dấu hiệu như màu. Điều cần biết là có chất mới hay không.', en: 'A smell is only a clue, like a colour. What matters is whether a new substance formed.' } }
            ],
            explain: { vi: 'Đổi màu mới chỉ là dấu hiệu. Muốn kết luận, phải biết có chất mới tạo thành hay không.', en: 'A colour change is only a clue. To conclude, you must know whether a new substance formed.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: phân loại vật thể, vật thể và chất, tính chất vật lí, tính chất hoá học và cảnh báo đổi màu chưa chắc có chất mới.', en: 'Four-box map: classifying objects, objects vs substances, physical properties, chemical properties, and warning that colour change alone does not prove a new substance.' },
          caption: { vi: 'Tóm tắt toàn bài Sự đa dạng của chất trong một sơ đồ.', en: 'All of Variety of Substances in one map.' }
        },
        keyPoints: [
          { svg: kpNatMan, alt: { vi: 'Vật thể tự nhiên và vật thể nhân tạo.', en: 'Natural and man-made objects.' },
            text: { vi: 'Vật thể gồm vật thể tự nhiên và vật thể nhân tạo.', en: 'Objects are grouped into natural and man-made.' } },
          { svg: kpLiveNon, alt: { vi: 'Vật sống và vật không sống.', en: 'Living and non-living things.' },
            text: { vi: 'Vật sống trao đổi chất, lớn lên, sinh sản (gồm cả cây xanh).', en: 'Living things grow and reproduce (including plants).' } },
          { svg: kpObjSub, alt: { vi: 'Chất tạo nên vật thể.', en: 'Substances make up objects.' },
            text: { vi: 'Mọi vật thể đều được tạo nên từ một hay nhiều chất.', en: 'Every object is made of one or more substances.' } },
          { svg: kpPhysChem, alt: { vi: 'Tính chất vật lí không tạo chất mới, hoá học tạo chất mới.', en: 'Physical makes no new substance; chemical forms a new one.' },
            text: { vi: 'Vật lí không tạo chất mới; hoá học tạo ra chất mới.', en: 'Physical forms no new substance; chemical forms a new one.' } },
          { svg: kpTrap, alt: { vi: 'Tránh nhầm sủi bọt là có chất mới và cây là vật không sống.', en: 'Avoid assuming bubbles always mean a new substance or trees are non-living.' },
            text: { vi: 'Sủi bọt hay đổi màu chưa đủ kết luận có chất mới.', en: 'Bubbles or colour change alone do not prove a new substance.' } }
        ],
        links: [
          { lesson: 'c6-states', note: { vi: 'Bài 10 cho con xem các hạt của nước sắp xếp thế nào khi nước nóng chảy, sôi và ngưng tụ.', en: 'Lesson 10 shows how the particles of water are arranged when it melts, boils and condenses.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'c6sb-p1', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hùng nói: "Cái bàn này làm từ gỗ, mà gỗ lấy từ cây, nên cái bàn là vật thể tự nhiên." Hùng nhầm ở đâu?', en: 'Hung says: "This table is made of wood, and wood comes from trees, so the table is a natural object." Where is the mistake?' },
            options: [
              { text: { vi: 'Gỗ có sẵn trong tự nhiên, còn cái bàn do người làm', en: 'Wood occurs in nature, but people made the table' }, correct: true, feedback: { vi: 'Đúng. Hỏi về vật thể thì xem ai tạo ra cái bàn, không xem gỗ từ đâu tới.', en: 'Right. For the object, ask who made the table, not where the wood came from.' } },
              { text: { vi: 'Gỗ đã bị cưa và bào nên gỗ là chất nhân tạo', en: 'The wood was sawn, so it became a man-made substance' }, feedback: { vi: 'Cưa và bào chỉ đổi hình dạng. Trước khi cưa, gỗ đã có trong thân cây chưa?', en: 'Sawing only changes the shape. Was the wood already in the trunk before?' } },
              { text: { vi: 'Cái bàn là vật sống vì gỗ lấy từ một cây sống', en: 'The table is living, as its wood came from a tree' }, feedback: { vi: 'Cái bàn có lớn lên, có sinh sản không?', en: 'Does the table grow or reproduce?' } },
              { text: { vi: 'Cái bàn chỉ là vật thể, bên trong không có chất', en: 'The table is only an object and holds no substance' }, feedback: { vi: 'Bỏ hết gỗ đi thì cái bàn còn lại gì?', en: 'If you took away all the wood, what would be left of the table?' } }
            ],
            explain: { vi: 'Vật thể nhân tạo do con người làm ra, nhưng chất tạo nên nó có thể có sẵn trong tự nhiên.', en: 'A man-made object is made by people, yet the substance in it may occur in nature.' } },

          { id: 'c6sb-p2', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi cụm từ sau vào đúng cột: Vật thể hay Chất.', en: 'Sort each item into the right column: Object or Substance.' },
            buckets: [
              { id: 'object', label: { vi: 'Vật thể', en: 'Object' } },
              { id: 'substance', label: { vi: 'Chất', en: 'Substance' } }
            ],
            items: [
              { text: { vi: 'Chiếc lốp xe đạp', en: 'A bicycle tyre' }, bucket: 'object', feedback: { vi: 'Lốp xe là một vật cụ thể, làm từ cao su và vài chất khác.', en: 'A tyre is a specific thing, made of rubber and a few other substances.' } },
              { text: { vi: 'Cao su', en: 'Rubber' }, bucket: 'substance', feedback: { vi: 'Cao su là chất làm nên lốp xe, dép, quả bóng.', en: 'Rubber is a substance used in tyres, sandals and balls.' } },
              { text: { vi: 'Quyển vở học sinh', en: 'School notebook' }, bucket: 'object', feedback: { vi: 'Quyển vở là vật thể nhân tạo gồm giấy, mực, ghim sắt.', en: 'A notebook is a man-made object made of paper, ink, and staples.' } },
              { text: { vi: 'Đường trắng', en: 'White sugar' }, bucket: 'substance', feedback: { vi: 'Đường trắng là chất có trong mía, bánh kẹo, nước ngọt.', en: 'Sugar is a substance found in sugarcane, sweets, and drinks.' } },
              { text: { vi: 'Nước tinh khiết', en: 'Pure water' }, bucket: 'substance', feedback: { vi: 'Nước là chất có trong sông, hồ, nước chanh, cơ thể sống.', en: 'Water is a substance present in rivers, lemonade, and living bodies.' } },
              { text: { vi: 'Viên gạch xây nhà', en: 'A house brick' }, bucket: 'object', feedback: { vi: 'Viên gạch là một vật cụ thể, làm từ đất sét nung.', en: 'A brick is a specific thing, made of baked clay.' } }
            ],
            explain: { vi: 'Vật thể là đồ vật, sinh vật cụ thể; chất là thành phần tạo nên vật thể.', en: 'Objects are specific items or organisms; substances are the materials they are made of.' } },

          { id: 'c6sb-p3', type: 'mcq', kind: 'connect',
            figure: {
              svg: picBubbleTest,
              alt: { vi: 'Hơi từ nồi nước đang sôi gặp tấm kính lạnh, trên kính có giọt; giọt thử ra là nước.', en: 'Vapour from boiling water meets cold glass and drops form; the drops test as water.' }
            },
            prompt: { vi: 'Bình cho rằng nổi bọt là có chất mới. Thầy cho khí trong bọt của nước đang sôi gặp tấm kính lạnh; trên kính đọng những giọt, thử thì đúng là nước. Kết quả này nói gì?', en: 'Binh thinks bubbles mean a new substance. The teacher lets the gas from boiling water\'s bubbles meet cold glass; drops form, and tests show they are water. What does this tell us?' },
            options: [
              { text: { vi: 'Bình sai: trong bọt vẫn là nước, chỉ khác thể', en: 'Binh is wrong: the bubbles hold water in another state' }, correct: true, feedback: { vi: 'Đúng. Trước là nước, trong bọt là hơi nước, gặp lạnh lại là nước lỏng: không có chất mới.', en: 'Right. Water before, water vapour in the bubbles, liquid water again when cooled: no new substance.' } },
              { text: { vi: 'Bình đúng: khí đã biến thành một chất lỏng mới', en: 'Binh is right: the gas became a brand new liquid' }, feedback: { vi: 'Giọt lỏng ấy đã được thử. Nó là chất gì?', en: 'Those drops were tested. What substance are they?' } },
              { text: { vi: 'Bình đúng: nước sôi ra khí khác, khí ấy lại thành nước', en: 'Binh is right: another gas formed, then became water' }, feedback: { vi: 'Nếu là khí khác thì vì sao chỉ cần làm lạnh đã thành nước ngay?', en: 'If it were another gas, why would cooling alone turn it straight into water?' } },
              { text: { vi: 'Chưa kết luận được vì chưa đo nhiệt độ của bọt', en: 'Cannot tell, as nobody measured the bubbles\' heat' }, feedback: { vi: 'Muốn biết có chất mới hay không, cần biết nhiệt độ hay cần biết bọt là chất gì?', en: 'To tell whether there is a new substance, do you need its temperature, or what it is?' } }
            ],
            explain: { vi: 'Muốn biết có chất mới hay không, phải kiểm tra xem chất thu được là chất gì.', en: 'To know if a new substance formed, test what the substance you get is.' } },

          { id: 'c6sb-p4', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi nhận xét sau vào đúng nhóm: Tính chất vật lí hay Tính chất hoá học.', en: 'Sort each statement into Physical property or Chemical property.' },
            buckets: [
              { id: 'physical', label: { vi: 'Tính chất vật lí', en: 'Physical property' } },
              { id: 'chemical', label: { vi: 'Tính chất hoá học', en: 'Chemical property' } }
            ],
            items: [
              { text: { vi: 'Muối ăn là chất rắn màu trắng, tan trong nước', en: 'Salt is a white solid that dissolves in water' }, bucket: 'physical', feedback: { vi: 'Thể, màu sắc và tính tan không tạo chất mới → vật lí.', en: 'State, colour, and solubility form no new substance → physical.' } },
              { text: { vi: 'Dầu ăn nổi lên trên mặt nước', en: 'Cooking oil floats on water' }, bucket: 'physical', feedback: { vi: 'Dầu vẫn là dầu, nước vẫn là nước → vật lí.', en: 'The oil is still oil and the water is still water → physical.' } },
              { text: { vi: 'Gỗ khô cháy trong bếp tạo ra tro và khói', en: 'Dry wood burning in a stove forms ash and smoke' }, bucket: 'chemical', feedback: { vi: 'Gỗ biến đổi tạo ra chất mới (tro, khí) → tính chất hoá học.', en: 'Wood turns into new substances (ash, gases) → chemical property.' } },
              { text: { vi: 'Lát táo cắt ra để lâu bị thâm nâu', en: 'A cut slice of apple slowly turns brown' }, bucket: 'chemical', feedback: { vi: 'Ở mặt cắt sinh ra chất mới màu nâu → hoá học.', en: 'New brown substances form on the cut surface → chemical.' } },
              { text: { vi: 'Sữa tươi để ngoài tủ lạnh lâu bị chua', en: 'Fresh milk left out of the fridge turns sour' }, bucket: 'chemical', feedback: { vi: 'Trong sữa sinh ra chất mới có vị chua → hoá học.', en: 'New sour substances form in the milk → chemical.' } },
              { text: { vi: 'Nước đá nóng chảy ở 0 °C', en: 'Ice melts at 0 °C' }, bucket: 'physical', feedback: { vi: 'Nhiệt độ nóng chảy là tính chất vật lí.', en: 'Melting point is a physical property.' } }
            ],
            explain: { vi: 'Không tạo chất mới → tính chất vật lí; tạo ra chất mới → tính chất hoá học.', en: 'No new substance → physical; new substance formed → chemical.' } },

          { id: 'c6sb-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Trong giờ thực hành, một lọ chất lỏng không nhãn bị đổ ra mặt bàn và bạn bên cạnh định đưa tay quẹt thử xem có phải nước không. Việc đầu tiên con nên làm là gì?', en: 'In lab class, an unlabelled bottle of clear liquid spills on the desk and a classmate reaches to touch it. What should you do first?' },
            options: [
              { text: { vi: 'Ngăn bạn không chạm vào và báo ngay thầy cô', en: 'Stop your classmate from touching it and tell the teacher' }, correct: true, feedback: { vi: 'Đúng nguyên tắc an toàn! Chất lỏng không nhãn có thể ăn mòn hoặc gây hại da, phải tránh chạm và báo thầy cô xử lí.', en: 'Safe and right! An unlabelled liquid may irritate or burn skin; keep hands off and alert the teacher.' } },
              { text: { vi: 'Lấy khăn giấy của mình lau khô bàn thật nhanh', en: 'Wipe the spill quickly with your own tissue paper' }, feedback: { vi: 'Không tự lau hoá chất chưa rõ loại vì chất lỏng có thể thấm qua giấy gây bỏng tay.', en: 'Do not wipe an unknown spill yourself—it can soak through tissue and harm your skin.' } },
              { text: { vi: 'Đợi vài phút xem chất lỏng có tự bay hơi không', en: 'Wait a few minutes to see if it evaporates away' }, feedback: { vi: 'Chờ chất lỏng tự bay hơi có thể tạo hơi độc trong lớp học và khiến bạn khác vô tình chạm phải.', en: 'Letting it sit may release harmful fumes or let someone else touch it by accident.' } },
              { text: { vi: 'Đổ thêm nước sạch lên bàn cho loãng bớt rồi học tiếp', en: 'Pour clean water onto the desk to dilute it and continue' }, feedback: { vi: 'Một số hoá chất phản ứng mạnh với nước hoặc lan rộng hơn; luôn báo thầy cô xử lí đúng cách.', en: 'Some chemicals react with water or spread further; always let the teacher handle spills.' } }
            ],
            explain: { vi: 'Khi gặp chất lạ bị đổ, việc đầu tiên là không chạm vào, giữ khoảng cách và báo ngay cho thầy cô.', en: 'With an unknown spill, keep hands away and notify the teacher immediately.' } },

          { id: 'c6sb-p6', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Ví dụ nào cho thấy một chất có thể có trong nhiều vật thể khác nhau?', en: 'Which example shows that one substance can be in many different objects?' },
            options: [
              { text: { vi: 'Nước biển, nước mắm và mồ hôi đều có muối ăn', en: 'Sea water, fish sauce and sweat all contain salt' }, correct: true, feedback: { vi: 'Đúng. Một chất là muối ăn, có mặt ở ba nơi khác nhau.', en: 'Right. One substance, salt, is found in three different places.' } },
              { text: { vi: 'Bát canh rau có nước, muối, rau và chút dầu ăn', en: 'A bowl of soup has water, salt, greens and some oil' }, feedback: { vi: 'Ở đây có mấy vật thể, mấy chất? Đề hỏi một chất ở nhiều vật thể.', en: 'How many objects and how many substances are here? The question asks for one substance in many objects.' } },
              { text: { vi: 'Đôi đũa, cái bàn và cánh cửa đều ở trong nhà', en: 'Chopsticks, a table and a door are all in one house' }, feedback: { vi: 'Có nhiều vật thể thật, nhưng câu này đã nói tới chất nào chưa?', en: 'There are many objects, but does this name any substance?' } },
              { text: { vi: 'Giọt nước cất chỉ gồm một chất duy nhất là nước', en: 'A drop of distilled water holds only water' }, feedback: { vi: 'Đó là một vật thể gồm một chất. Còn các vật thể khác đâu?', en: 'That is one object with one substance. Where are the other objects?' } }
            ],
            explain: { vi: 'Muối ăn là một chất; nước biển, nước mắm, mồ hôi là những vật thể khác nhau cùng chứa nó.', en: 'Salt is one substance; sea water, fish sauce and sweat are different things that all contain it.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát 4 món đồ quen thuộc ở góc bếp dưới đây: cốc thuỷ tinh, chậu hành lá, muỗng nhôm và lọ đường trắng.',
          en: 'Look at 4 everyday items in the kitchen below: a glass cup, a potted spring onion, an aluminium spoon, and a jar of white sugar.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bốn đồ vật trong bếp: cốc thuỷ tinh, chậu hành lá, muỗng nhôm và lọ đường trắng.', en: 'Four kitchen items: a glass cup, a potted spring onion, an aluminium spoon, and a jar of white sugar.' }
        },
        questions: [
          { id: 'c6sb-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trong 4 món ở hình góc bếp trên, món nào có một phần là vật sống và một phần là vật thể nhân tạo?', en: 'Among the 4 kitchen items above, which one has a living part and a man-made part?' },
            options: [
              { text: { vi: 'Chậu hành lá, gồm cây hành và cái chậu', en: 'The potted onion: the plant and its pot' }, correct: true, feedback: { vi: 'Đúng. Cây hành lớn lên mỗi ngày; cái chậu do con người làm và không lớn lên.', en: 'Right. The onion plant grows every day; people made the pot, and it does not grow.' } },
              { text: { vi: 'Lọ đường trắng, gồm đường mía và cái lọ', en: 'The sugar jar: cane sugar and its jar' }, feedback: { vi: 'Cây mía là vật sống. Nhưng hạt đường có lớn lên hay sinh sản không?', en: 'Sugar cane is living. But do sugar grains grow or reproduce?' } },
              { text: { vi: 'Muỗng nhôm, gồm lòng muỗng và cái cán', en: 'The aluminium spoon: bowl and handle' }, feedback: { vi: 'Hai phần này đều do người làm. Phần nào lớn lên được?', en: 'People made both parts. Which one can grow?' } },
              { text: { vi: 'Cốc thuỷ tinh, gồm thành cốc và đáy cốc', en: 'The glass cup: its sides and its base' }, feedback: { vi: 'Thành cốc và đáy cốc có trao đổi chất hay sinh sản không?', en: 'Do the sides or the base exchange matter or reproduce?' } }
            ],
            explain: { vi: 'Cây hành lá là thực vật, có trao đổi chất và sinh trưởng nên là vật sống.', en: 'Spring onion is a living plant that grows and exchanges matter.' } },

          { id: 'c6sb-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi bố mẹ thắng đường làm "nước hàng" kho cá (chỉ người lớn làm vì đường nóng dễ bỏng nặng), đường trắng chuyển nâu sẫm, có mùi thơm và vị hơi đắng. Vì sao biết đây là biến đổi hoá học?', en: 'When an adult caramelises sugar for braised fish (adults only, as hot sugar causes severe burns), white sugar turns dark brown with a new aroma and bitter taste. Why is this chemical?' },
            options: [
              { text: { vi: 'Đường đã phân huỷ thành chất mới khác màu, mùi, vị', en: 'Sugar decomposed into new substances with new traits' }, correct: true, feedback: { vi: 'Chuẩn! Khi đun nóng, đường bị phân huỷ tạo ra các chất mới có màu nâu, mùi và vị khác hẳn đường trắng ban đầu.', en: 'Spot on! Heating decomposes sugar into new substances with a dark colour, new aroma, and bitter taste.' } },
              { text: { vi: 'Đường chỉ chảy lỏng ra rồi nguội lại như ban đầu', en: 'Sugar only melted and cools back to white sugar' }, feedback: { vi: 'Nếu chỉ nóng chảy thì nguội lại vẫn là đường trắng ngọt; nước hàng có màu, mùi, vị mới nên không phải chỉ chảy lỏng.', en: 'If it only melted, it would still be white and sweet; caramel has new colour, aroma, and taste.' } },
              { text: { vi: 'Mọi chất hễ đem đun nóng đều biến thành chất mới', en: 'Every heated substance always forms a new substance' }, feedback: { vi: 'Không đúng: đun nóng nước hay làm chảy bơ chỉ đổi thể chứ không tạo chất mới.', en: 'False: heating water or melting butter only changes state without making a new substance.' } },
              { text: { vi: 'Đường chỉ hoà tan vào hơi nước bay lên trong nồi nóng', en: 'Sugar simply dissolved into steam inside the hot skillet' }, feedback: { vi: 'Hoà tan đường vào nước vẫn giữ nguyên vị ngọt và màu trong suốt, không biến thành nâu đắng.', en: 'Dissolving sugar keeps it sweet and clear; it does not turn dark brown and bitter.' } }
            ],
            explain: { vi: 'Thắng đường làm đường phân huỷ tạo ra chất mới màu nâu sẫm, khác hẳn đường trắng nên là biến đổi hoá học (chỉ người lớn thực hiện vì đường nóng dễ gây bỏng nặng).', en: 'Caramelising decomposes sugar into new dark-brown substances, making it a chemical change (adults only, as hot sugar causes severe burns).' } },

          { id: 'c6sb-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Múc canh nóng bằng muỗng nhôm thấy cán muỗng nóng lên rất nhanh, nhưng khi để nguội muỗng vẫn sáng xám và cứng y như cũ. Điều này cho thấy gì về nhôm?', en: 'Stirring hot soup with an aluminium spoon warms the handle fast, yet once cool the spoon is still grey and hard as before. What does this show about aluminium?' },
            options: [
              { text: { vi: 'Nhôm dẫn nhiệt tốt và không biến thành chất mới', en: 'Aluminium conducts heat with no new substance formed' }, correct: true, feedback: { vi: 'Chính xác! Tính dẫn nhiệt không làm nhôm biến thành chất khác nên thuộc tính chất vật lí.', en: 'Exact! Conducting heat does not turn aluminium into another substance, so it is a physical property.' } },
              { text: { vi: 'Nhôm đã biến đổi hoá học rồi tự hồi lại khi nguội', en: 'Aluminium changed into a new substance and reverted cool' }, feedback: { vi: 'Nhôm không hề tạo chất mới trong canh nóng; nó chỉ truyền nhiệt từ đầu muỗng lên cán.', en: 'Aluminium never formed a new substance; it simply transferred heat along the handle.' } },
              { text: { vi: 'Cán muỗng nóng lên do nhôm bị gỉ sét trong canh', en: 'The handle heated up because aluminium rusted in soup' }, feedback: { vi: 'Nếu bị biến đổi thành chất mới như gỉ sét thì bề mặt đã đổi màu và xốp đi, không còn sáng cứng như cũ.', en: 'Rusting creates a flaky new substance; here the spoon stays unchanged.' } },
              { text: { vi: 'Nhôm bị phân huỷ một phần khi gặp nước canh nóng', en: 'Aluminium partly decomposed upon touching hot soup' }, feedback: { vi: 'Nhôm không bị phân huỷ trong nước canh nóng; nhiệt độ canh chỉ truyền qua kim loại.', en: 'Aluminium does not decompose in hot soup; heat merely conducts through the metal.' } }
            ],
            explain: { vi: 'Tính dẫn nhiệt không tạo ra chất mới nên là tính chất vật lí của nhôm.', en: 'Thermal conductivity forms no new substance, so it is a physical property of aluminium.' } }
        ],
        mission: {
          vi: 'Cùng bố mẹ chọn 5 đồ vật an toàn trong phòng bếp (ví dụ: cốc thuỷ tinh, muỗng inox, muối ăn, hạt gạo, chậu cây gia vị). Ghi nhanh mỗi món là vật thể tự nhiên hay nhân tạo, vật sống hay không sống, và kể tên 1–2 chất tạo nên nó.',
          en: 'With a parent, pick 5 safe items in your kitchen (e.g. a glass cup, steel spoon, table salt, rice grains, a potted herb). Note whether each is natural or man-made, living or non-living, and name 1–2 substances in it.'
        }
      },

      review: {
        cards: [
          { id: 'c6sb-r1', front: { vi: 'Phân biệt vật thể tự nhiên và vật thể nhân tạo.', en: 'Distinguish natural objects from man-made objects.' },
            back: { vi: 'Vật thể tự nhiên có sẵn trong tự nhiên (đá, cây); vật thể nhân tạo do con người làm ra (cốc, bút).', en: 'Natural objects occur in nature (stone, tree); man-made ones are crafted by humans (cup, pen).' } },
          { id: 'c6sb-r2', front: { vi: 'Dấu hiệu nhận biết vật sống là gì? Cây xanh có phải vật sống không?', en: 'What defines a living thing? Are plants living?' },
            back: { vi: 'Vật sống trao đổi chất, lớn lên và sinh sản. Cây xanh là vật sống.', en: 'Living things exchange matter, grow, and reproduce. Yes, plants are living.' } },
          { id: 'c6sb-r3', front: { vi: 'Vật thể và chất liên hệ với nhau thế nào?', en: 'How are objects and substances related?' },
            back: { vi: 'Mọi vật thể đều tạo nên từ một hay nhiều chất; một chất có thể có trong nhiều vật thể.', en: 'Objects are made of one or more substances; one substance can be in many objects.' } },
          { id: 'c6sb-r4', front: { vi: 'Tính chất vật lí là gì? Nêu 4 ví dụ.', en: 'What is a physical property? Give 4 examples.' },
            back: { vi: 'Tính chất không tạo chất mới: thể (rắn/lỏng/khí), màu sắc, tính tan, nhiệt độ sôi, dẫn điện/nhiệt.', en: 'A property with no new substance: state, colour, solubility, boiling point, conductivity.' } },
          { id: 'c6sb-r5', front: { vi: 'Tính chất hoá học là gì? Nêu 2 ví dụ.', en: 'What is a chemical property? Give 2 examples.' },
            back: { vi: 'Sự biến đổi tạo ra chất mới: đường cháy thành than đen, đinh sắt bị gỉ nâu xốp.', en: 'A change forming a new substance: sugar charring black, iron rusting.' } },
          { id: 'c6sb-r6', front: { vi: 'Nguyên tắc an toàn khi tìm hiểu chất lạ trong phòng thí nghiệm?', en: 'What is the safety rule for unknown substances in a lab?' },
            back: { vi: 'Không nếm, không ngửi trực tiếp, không tự đun đốt; chỉ làm thí nghiệm cùng thầy cô hoặc bố mẹ.', en: 'Never taste, directly sniff, or heat unknown chemicals; only do experiments with a teacher or parent.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
