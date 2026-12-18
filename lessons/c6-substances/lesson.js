/* c6-substances - Sự đa dạng của chất (KHTN 6 KNTT, Chương II, Bài 9).
 * Original text, problems and figures; textbook (SGK KHTN 6 KNTT, tr. 28-29) used only for scope, order and terminology.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: two jars of white crystals (salt vs sugar) */
  var figHook = card(
    '<rect x="24" y="18" width="164" height="196" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect x="66" y="42" width="80" height="84" rx="10" fill="#fff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="74" y="30" width="64" height="14" rx="4" fill="#94a3b8"/>' +
    '<path d="M72,118 Q106,86 140,118 Z" fill="#e2e8f0"/>' +
    F(106, 78, '?', BLUE, 28) +
    B(106, 154, 'Lọ A (hạt trắng)', 'Jar A (white grains)', 18, BLUE) +
    '<rect x="212" y="18" width="164" height="196" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    '<rect x="254" y="42" width="80" height="84" rx="10" fill="#fff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="262" y="30" width="64" height="14" rx="4" fill="#94a3b8"/>' +
    '<path d="M260,118 Q294,86 328,118 Z" fill="#fef3c7"/>' +
    F(294, 78, '?', ORANGE, 28) +
    B(294, 154, 'Lọ B (hạt trắng)', 'Jar B (white grains)', 18, ORANGE), 234);

  /* Why chain 1.1: Object classification diagram (natural/man-made & living/non-living) */
  var picObjTypes = card(
    '<rect x="14" y="14" width="180" height="96" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(104, 38, 'Vật thể tự nhiên', 'Natural objects', 18, GREEN) +
    B(104, 76, 'Cây tre · Hòn đá', 'Bamboo · Stone', 18, INK) +
    '<rect x="206" y="14" width="180" height="96" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(296, 38, 'Vật thể nhân tạo', 'Man-made objects', 18, BLUE) +
    B(296, 76, 'Cốc kính · Bát sứ', 'Glass cup · Bowl', 18, INK) +
    '<rect x="14" y="124" width="180" height="96" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(104, 148, 'Vật sống', 'Living things', 18, PURPLE) +
    B(104, 186, 'Cây tre · Con cá', 'Bamboo · Fish', 18, INK) +
    '<rect x="206" y="124" width="180" height="96" rx="12" fill="' + FILL.grey + '" stroke="#64748b" stroke-width="2.2"/>' +
    B(296, 148, 'Vật không sống', 'Non-living things', 18, INK) +
    B(296, 186, 'Hòn đá · Cốc kính', 'Stone · Glass cup', 18, MUTED), 236);

  /* Why chain 1.2: Objects are made of substances (1 object -> many substances; 1 substance -> many objects) */
  var picObjVsSub = card(
    '<rect x="12" y="12" width="376" height="116" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 40, '1 vật thể: Cốc nước chanh', '1 object: Lemonade cup', 18, ORANGE) +
    B(200, 90, '→ Nước · Đường · Citric acid', '→ Water · Sugar · Citric acid', 18, INK) +
    '<rect x="12" y="142" width="376" height="116" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 170, '1 chất: Nhôm (Al)', '1 substance: Aluminium (Al)', 18, BLUE) +
    B(200, 220, '→ Nồi · Thìa · Khung cửa', '→ Pot · Spoon · Frame', 18, INK), 270);

  /* Why chain 2.1: Sugar dissolving (physical) vs sugar charring into black char (chemical) */
  var picSugarCompare = card(
    '<rect x="14" y="14" width="180" height="212" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect x="64" y="30" width="80" height="62" rx="8" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="67" y="50" width="74" height="39" rx="4" fill="#93c5fd"/>' +
    '<circle cx="90" cy="72" r="3.5" fill="#fff"/><circle cx="112" cy="66" r="3.5" fill="#fff"/><circle cx="104" cy="80" r="3.5" fill="#fff"/>' +
    B(104, 124, 'Đường tan', 'Sugar dissolves', 18, BLUE) +
    B(104, 180, 'Vẫn là đường', 'Still sugar', 18, INK) +
    '<rect x="206" y="14" width="180" height="212" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    '<path d="M254,70 Q296,100 338,70 Z" fill="#fff" stroke="#475569" stroke-width="2.2"/>' +
    '<ellipse cx="296" cy="70" rx="34" ry="11" fill="#1e293b"/>' +
    '<path d="M284,54 Q288,42 284,32 M304,54 Q308,42 304,32" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>' +
    B(296, 124, 'Đường cháy', 'Sugar burns', 18, ORANGE) +
    B(296, 180, 'Ra than đen', 'Forms black char', 18, RED), 240);

  /* Why chain 2.2: Iron physical properties vs iron rusting (chemical) */
  var picIronRust = card(
    '<rect x="14" y="14" width="180" height="208" rx="14" fill="' + FILL.grey + '" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="60" y="52" width="88" height="12" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2"/>' +
    '<rect x="54" y="44" width="10" height="28" rx="3" fill="#64748b"/>' +
    B(104, 108, 'Đinh sắt xám', 'Grey iron nail', 18, INK) +
    B(104, 164, 'Tính chất vật lí', 'Physical property', 18, BLUE) +
    '<rect x="206" y="14" width="180" height="208" rx="14" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.5"/>' +
    '<rect x="252" y="52" width="88" height="12" rx="4" fill="#b45309" stroke="#7c2d12" stroke-width="2"/>' +
    '<rect x="246" y="44" width="10" height="28" rx="3" fill="#9a3412"/>' +
    B(296, 108, 'Gỉ nâu xốp', 'Brown rust', 18, RED) +
    B(296, 164, 'Tính chất hoá học', 'Chemical property', 18, RED), 236);

  /* Connect figure to c6-states: water boiling (still water -> physical) vs coal burning (CO2 -> chemical) */
  var picConnectStates = card(
    '<rect x="14" y="16" width="372" height="92" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(118, 44, 'Bài 10: Nước sôi', 'Lesson 10: Boiling', 18, BLUE) +
    B(118, 78, 'Lỏng → Hơi nước', 'Liquid → Vapour', 18, INK) +
    arrow(212, 62, 240, 62, BLUE, 3) +
    B(314, 44, 'Vẫn là nước', 'Still water', 18, GREEN) +
    B(314, 78, 'Tính chất vật lí', 'Physical property', 18, BLUE) +
    '<rect x="14" y="122" width="372" height="92" rx="12" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(118, 150, 'Đốt than đá', 'Burning coal', 18, ORANGE) +
    B(118, 184, 'Tạo khí mới CO₂', 'Forms new gas CO₂', 18, INK) +
    arrow(212, 168, 240, 168, ORANGE, 3) +
    B(314, 150, 'Có chất mới', 'New substance', 18, RED) +
    B(314, 184, 'Tính chất hoá học', 'Chemical property', 18, RED), 232);

  /* Apply figure: kitchen items (glass cup, aluminium spoon, salt, potted spring onion) */
  var figApply = card(
    '<rect x="14" y="12" width="180" height="114" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(104, 40, 'Cốc thuỷ tinh', 'Glass cup', 18, BLUE) +
    B(104, 90, 'Làm từ cát', 'Made from sand', 18, MUTED) +
    '<rect x="206" y="12" width="180" height="114" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(296, 40, 'Chậu hành lá', 'Spring onion', 18, GREEN) +
    B(296, 90, 'Đang mọc tốt', 'Growing plant', 18, MUTED) +
    '<rect x="14" y="138" width="180" height="114" rx="12" fill="' + FILL.grey + '" stroke="#475569" stroke-width="2.2"/>' +
    B(104, 166, 'Muỗng nhôm', 'Aluminium spoon', 18, INK) +
    B(104, 216, 'Dẫn nhiệt tốt', 'Conducts heat', 18, MUTED) +
    '<rect x="206" y="138" width="180" height="114" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(296, 166, 'Thắng đường', 'Caramelising', 18, ORANGE) +
    B(296, 216, 'Nâu, mùi thơm', 'Brown, new aroma', 18, MUTED), 266);

  /* Summary concept map (480 x 636) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 636" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="636" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="218" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="50" y="10" width="380" height="76" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 42, 'SỰ ĐA DẠNG CỦA CHẤT', 'VARIETY OF SUBSTANCES', { size: 21, weight: 800, fill: '#4c1d95' });
    s += cell(10, 100, GREEN) + B(122, 142, 'Phân loại vật thể', 'Classifying objects', 19, GREEN) +
      B(122, 198, 'Tự nhiên / Nhân tạo', 'Natural / Man-made', 18, INK) +
      B(122, 254, 'Vật sống / Không sống', 'Living / Non-living', 18, INK);
    s += cell(245, 100, BLUE) + B(357, 142, 'Vật thể và chất', 'Objects & substances', 19, BLUE) +
      B(357, 198, 'Vật thể tạo từ chất', 'Objects made of matter', 18, INK) +
      B(357, 254, '1 chất → nhiều vật', '1 substance → many', 18, MUTED);
    s += cell(10, 334, PURPLE) + B(122, 376, 'Tính chất vật lí', 'Physical properties', 19, PURPLE) +
      B(122, 432, 'Không tạo chất mới', 'No new substance', 18, INK) +
      B(122, 488, 'Thể, màu, tan, sôi…', 'State, colour, boil…', 18, MUTED);
    s += cell(245, 334, ORANGE) + B(357, 376, 'Tính chất hoá học', 'Chemical properties', 19, ORANGE) +
      B(357, 432, 'Tạo ra chất mới', 'Forms new substance', 18, RED) +
      B(357, 488, 'Cháy, phân huỷ, gỉ…', 'Burn, decay, rust…', 18, MUTED);
    s += '<rect x="34" y="568" width="412" height="54" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(52, 587) + B(258, 591, 'Nước sôi ≠ Tính chất hoá học', 'Boiling ≠ Chemical property', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (short captions <= 12 words) */
  var kpNatMan = card(B(200, 56, 'Tự nhiên vs Nhân tạo', 'Natural vs Man-made', 20, GREEN) +
    B(200, 118, 'Hòn đá, cây tre: tự nhiên', 'Stone, bamboo: natural', 18, INK) +
    B(200, 174, 'Cốc kính, bát sứ: nhân tạo', 'Glass cup, bowl: man-made', 18, BLUE), 226);
  var kpLiveNon = card(B(200, 56, 'Vật sống vs Không sống', 'Living vs Non-living', 20, PURPLE) +
    B(200, 118, 'Vật sống: lớn lên, sinh sản', 'Living: grow & reproduce', 18, INK) +
    B(200, 174, 'Cây xanh là vật sống!', 'Plants are living things!', 18, GREEN), 226);
  var kpObjSub = card(B(200, 56, 'Chất tạo nên vật thể', 'Substances make objects', 20, BLUE) +
    B(200, 118, '1 vật gồm một hay nhiều chất', '1 object: 1 or more substances', 18, INK) +
    B(200, 174, '1 chất có trong nhiều vật', '1 substance in many objects', 18, MUTED), 226);
  var kpPhysChem = card(B(200, 56, 'Vật lí vs Hoá học', 'Physical vs Chemical', 20, ORANGE) +
    B(200, 118, 'Vật lí: không tạo chất mới', 'Physical: no new substance', 18, BLUE) +
    B(200, 174, 'Hoá học: tạo ra chất mới', 'Chemical: forms new substance', 18, RED), 226);
  var kpTrap = card(B(166, 62, 'Nước sôi là hoá học', 'Boiling is chemical', 18, RED) + cross(322, 58) +
    B(166, 142, 'Cây là vật không sống', 'Trees are non-living', 18, RED) + cross(322, 138), 222);

  KL.registerLesson({
    id: 'c6-substances',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao cốc thuỷ tinh nhân tạo vẫn làm từ cát tự nhiên, và dựa vào đâu phân biệt tính chất vật lí với hoá học?',
      en: 'Why can a man-made glass cup come from natural sand, and how do physical and chemical properties differ?'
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
          vi: 'Trên kệ bếp có hai lọ thuỷ tinh không dán nhãn, đều chứa hạt trắng giống hệt nhau: một lọ là muối ăn, một lọ là đường trắng.',
          en: 'Two unlabelled kitchen jars both hold identical white grains: one is table salt and the other is white sugar.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Hai lọ thuỷ tinh Lọ A và Lọ B đều chứa chất hạt màu trắng có dấu hỏi.', en: 'Two glass jars, Jar A and Jar B, both holding white grains marked with question marks.' }
        },
        prompt: { vi: 'Vì sao hai chất nhìn bên ngoài giống hệt nhau nhưng vẫn là hai chất khác nhau?', en: 'Why are they two different substances even though they look identical?' },
        options: [
          { text: { vi: 'Mỗi chất có tính chất đặc trưng riêng', en: 'Each has its own characteristic properties' } },
          { text: { vi: 'Vì chúng đựng trong hai lọ khác nhau', en: 'Because they sit in two separate jars' } },
          { text: { vi: 'Vì màu sắc bên ngoài luôn đủ phân biệt', en: 'Because colour alone always tells them apart' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Mỗi chất có tập hợp **tính chất đặc trưng** riêng (như vị, hay biến đổi khi đun nóng: đường cháy thành than đen có mùi khét, còn muối ăn thì không)! Nhờ đó ta phân biệt được hàng chục triệu chất quanh ta.',
          en: 'Every substance has its own **characteristic properties** (such as flavour, or heating behaviour: sugar chars black, while salt does not)! That is how we tell millions of substances apart.'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm chọn nút nhóm bên cạnh từng thẻ để phân loại vật thể (Tự nhiên/Nhân tạo, Vật sống/Không sống) và tính chất (Vật lí/Hoá học).',
          en: 'Click the group button next to each card to sort objects (Natural/Man-made, Living/Non-living) and properties (Physical/Chemical).'
        },
        widget: 'c6-substances/sort-lab',
        tasks: [
          { id: 'sort-origin', auto: true, text: { vi: 'Ở tab Tự nhiên / Nhân tạo, xếp đúng ít nhất 2 vật thể.', en: 'In Natural / Man-made, classify at least 2 objects correctly.' } },
          { id: 'sort-living', auto: true, text: { vi: 'Chuyển sang tab Vật sống / Không sống và xếp đúng ít nhất 2 vật thể.', en: 'Switch to Living / Non-living and classify at least 2 objects.' } },
          { id: 'sort-props', auto: true, text: { vi: 'Chuyển sang tab Tính chất vật lí / Hoá học và xếp đúng ít nhất 2 hiện tượng.', en: 'Switch to Physical / Chemical and sort at least 2 phenomena.' } },
          { id: 'full-board', auto: true, text: { vi: 'Hoàn thành đúng toàn bộ 5 thẻ ở bất kì tab nào.', en: 'Get all 5 cards right on any tab.' } }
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
              { text: { vi: 'Con rô-bốt đồ chơi', en: 'Toy robot' }, feedback: { vi: 'Rô-bốt chuyển động được nhưng do con người lắp ráp và không sinh sản nên là vật không sống.', en: 'A robot moves, but it is man-made and cannot grow or reproduce.' } }
            ],
            explain: { vi: 'Cây xoài (thực vật) là vật thể tự nhiên và là vật sống vì có trao đổi chất, lớn lên, sinh sản.', en: 'A mango tree is both natural and living because plants grow and reproduce.' } } },
          { type: 'callout', kind: 'myth', text: {
            vi: '**Ngộ nhận:** "Cây cối đứng yên nên là vật không sống" và "Vật thể nhân tạo không chứa chất tự nhiên". Thực vật lớn lên, sinh sản nên là **vật sống**; còn cốc thuỷ tinh nhân tạo vẫn làm từ cát tự nhiên!',
            en: '**Myth:** "Trees stay still so they are non-living" and "Man-made objects have no natural substances". Plants grow and reproduce, so they are **living**; man-made glass cups are still made from natural sand!'
          } },
          { type: 'chain', title: { vi: 'Tính chất vật lí và tính chất hoá học', en: 'Physical and chemical properties' }, items: [
            { svg: picSugarCompare, alt: { vi: 'Đường tan trong nước không tạo chất mới (vật lí); đường cháy thành than đen tạo chất mới (hoá học).', en: 'Sugar dissolving forms no new substance (physical); sugar charring black forms a new substance (chemical).' },
              text: { vi: '**Tính chất vật lí** không tạo chất mới (thể, màu, tan, sôi); **hoá học** tạo ra **chất mới**.', en: '**Physical properties** form no new substance (state, colour, dissolving); **chemical** ones form a **new substance**.' } },
            { svg: picIronRust, alt: { vi: 'Đinh sắt cứng màu xám là tính chất vật lí; đinh sắt bị gỉ nâu xốp là tính chất hoá học.', en: 'A hard grey iron nail shows physical properties; rusting into brown flakes is a chemical property.' },
              text: { vi: 'Sắt cứng, màu xám là tính chất vật lí; sắt biến thành **gỉ sắt** là tính chất hoá học.', en: 'Iron being hard and grey is physical; iron turning into **rust** is a chemical property.' } }
          ] },
          { type: 'callout', kind: 'warning', text: {
            vi: '**An toàn thí nghiệm:** Tuyệt đối không nếm hay ghé sát mũi ngửi trực tiếp hoá chất lạ. Mọi thí nghiệm đun nóng (như đun đường) chỉ **làm cùng bố mẹ hoặc thầy cô**; không tự đốt lửa ở nhà.',
            en: '**Lab safety:** Never taste or directly sniff unknown chemicals. Any heating experiment (such as heating sugar) must only be done **with a parent or teacher**; never light flames yourself at home.'
          } },
          { type: 'check', question: { id: 'c6sb-c2', type: 'mcq',
            prompt: { vi: 'Dấu hiệu nào cho thấy một sự biến đổi thể hiện tính chất hoá học của chất?', en: 'Which sign shows that a change demonstrates a chemical property?' },
            options: [
              { text: { vi: 'Có chất mới tạo thành', en: 'A new substance is formed' }, correct: true, feedback: { vi: 'Chính xác! Cứ có chất mới sinh ra (như than đen, gỉ sắt, vôi sống) thì đó là tính chất hoá học.', en: 'Exact! Whenever a new substance forms (like char, rust, or quicklime), it is a chemical property.' } },
              { text: { vi: 'Chất chỉ đổi từ rắn sang lỏng', en: 'It only melts from solid to liquid' }, feedback: { vi: 'Nóng chảy chỉ đổi thể, không tạo chất mới nên là tính chất vật lí.', en: 'Melting only changes state without making a new substance, so it is physical.' } },
              { text: { vi: 'Chất tan đều trong nước lạnh', en: 'It dissolves in cold water' }, feedback: { vi: 'Hoà tan muối hay đường vào nước không tạo chất mới, đó là tính chất vật lí.', en: 'Dissolving salt or sugar forms no new substance, so it is physical.' } },
              { text: { vi: 'Vật bị cắt thành nhiều mảnh nhỏ', en: 'It is cut into smaller pieces' }, feedback: { vi: 'Cắt nhỏ chỉ đổi hình dạng, vẫn là chất ban đầu (tính chất vật lí).', en: 'Cutting only changes shape; the substance stays the same (physical).' } }
            ],
            explain: { vi: 'Tính chất hoá học thể hiện qua sự biến đổi của chất tạo ra chất mới.', en: 'A chemical property is shown when a substance changes into a new substance.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: phân loại vật thể, vật thể và chất, tính chất vật lí, tính chất hoá học và cảnh báo nước sôi không phải tính chất hoá học.', en: 'Four-box map: classifying objects, objects vs substances, physical properties, chemical properties, and warning that boiling is not chemical.' },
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
          { svg: kpTrap, alt: { vi: 'Tránh nhầm nước sôi là hoá học và cây là vật không sống.', en: 'Avoid calling boiling chemical or trees non-living.' },
            text: { vi: 'Nước sôi là vật lí; cây xanh luôn là vật sống.', en: 'Boiling water is physical; plants are always living.' } }
        ],
        links: [
          { lesson: 'c6-states', note: { vi: 'Các sự chuyển thể (nóng chảy, sôi, ngưng tụ…) ở Bài 10 đều không tạo chất mới nên thuộc về tính chất vật lí của chất.', en: 'Changes of state (melting, boiling, condensation) in Lesson 10 form no new substance, so they are physical properties.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'c6sb-p1', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hùng nói: "Cốc thuỷ tinh là vật thể nhân tạo nên chắc chắn không chứa chất nào có trong tự nhiên." Hùng sai ở đâu?', en: 'Hung says: "A glass cup is man-made, so it cannot contain any natural substance." What is wrong with this?' },
            options: [
              { text: { vi: 'Vật thể nhân tạo vẫn làm từ chất tự nhiên', en: 'Man-made objects can use natural substances' }, correct: true, feedback: { vi: 'Chuẩn! Cốc thuỷ tinh do con người tạo hình nhưng nguyên liệu chính là cát (silic đioxit) có sẵn trong tự nhiên.', en: 'Right! Humans shape glass cups, yet their main raw material is natural sand.' } },
              { text: { vi: 'Cốc thuỷ tinh là vật thể tự nhiên', en: 'A glass cup is a natural object' }, feedback: { vi: 'Cốc thuỷ tinh do con người sản xuất nên đúng là vật thể nhân tạo.', en: 'A glass cup is manufactured by people, so it is man-made.' } },
              { text: { vi: 'Cốc thuỷ tinh là một vật sống', en: 'A glass cup is a living thing' }, feedback: { vi: 'Cốc thuỷ tinh không lớn lên hay sinh sản nên là vật không sống.', en: 'A glass cup cannot grow or reproduce, so it is non-living.' } },
              { text: { vi: 'Cốc thuỷ tinh không chứa chất nào cả', en: 'A glass cup contains no substances' }, feedback: { vi: 'Ở đâu có vật thể là ở đó có chất; cốc thuỷ tinh được tạo nên từ thuỷ tinh.', en: 'Every object is made of matter; the cup is made of glass.' } }
            ],
            explain: { vi: 'Vật thể nhân tạo do con người tạo ra nhưng vẫn có thể được làm từ chất có sẵn trong tự nhiên (như cát, gỗ, sắt).', en: 'Man-made objects are crafted by people, often from natural substances like sand, wood, or iron.' } },

          { id: 'c6sb-p2', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi cụm từ sau vào đúng cột: Vật thể hay Chất.', en: 'Sort each item into the right column: Object or Substance.' },
            buckets: [
              { id: 'object', label: { vi: 'Vật thể', en: 'Object' } },
              { id: 'substance', label: { vi: 'Chất', en: 'Substance' } }
            ],
            items: [
              { text: { vi: 'Chiếc nồi nhôm', en: 'Aluminium pot' }, bucket: 'object', feedback: { vi: 'Chiếc nồi là một vật thể cụ thể (được làm từ chất nhôm).', en: 'A pot is a specific object (made of the substance aluminium).' } },
              { text: { vi: 'Nhôm', en: 'Aluminium' }, bucket: 'substance', feedback: { vi: 'Nhôm là chất dùng để làm nồi, thìa, khung cửa…', en: 'Aluminium is a substance used to make pots, spoons, and frames.' } },
              { text: { vi: 'Quyển vở học sinh', en: 'School notebook' }, bucket: 'object', feedback: { vi: 'Quyển vở là vật thể nhân tạo gồm giấy, mực, ghim sắt.', en: 'A notebook is a man-made object made of paper, ink, and staples.' } },
              { text: { vi: 'Đường trắng', en: 'White sugar' }, bucket: 'substance', feedback: { vi: 'Đường trắng là chất có trong mía, bánh kẹo, nước ngọt.', en: 'Sugar is a substance found in sugarcane, sweets, and drinks.' } },
              { text: { vi: 'Nước tinh khiết', en: 'Pure water' }, bucket: 'substance', feedback: { vi: 'Nước là chất có trong sông, hồ, nước chanh, cơ thể sống.', en: 'Water is a substance present in rivers, lemonade, and living bodies.' } },
              { text: { vi: 'Cây bút chì gỗ', en: 'Wooden pencil' }, bucket: 'object', feedback: { vi: 'Cây bút chì là vật thể được tạo nên từ gỗ và than chì.', en: 'A pencil is an object made from wood and graphite.' } }
            ],
            explain: { vi: 'Vật thể là đồ vật, sinh vật cụ thể; chất là thành phần tạo nên vật thể.', en: 'Objects are specific items or organisms; substances are the materials they are made of.' } },

          { id: 'c6sb-p3', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectStates,
              alt: { vi: 'Nước sôi từ lỏng sang hơi vẫn là nước (vật lí); đốt than đá tạo khí carbon dioxide mới (hoá học).', en: 'Boiling water changes liquid to vapour (still water, physical); burning coal forms new carbon dioxide gas (chemical).' }
            },
            prompt: { vi: 'Liên hệ với Bài 10 (Các thể của chất): khi đun nước sôi ở 100 °C, nước lỏng chuyển thành hơi nước. Đó là tính chất nào của nước?', en: 'Linking with Lesson 10 (States of matter): when water boils at 100 °C, liquid water becomes water vapour. Which property is this?' },
            options: [
              { text: { vi: 'Tính chất vật lí (vẫn là nước)', en: 'Physical property (still water)' }, correct: true, feedback: { vi: 'Chuẩn! Hơi nước vẫn là chất nước, chỉ thay đổi thể chứ không sinh ra chất mới.', en: 'Spot on! Water vapour is still water; only its state changed, with no new substance.' } },
              { text: { vi: 'Tính chất hoá học (có bọt khí)', en: 'Chemical property (has bubbles)' }, feedback: { vi: 'Bọt khí khi nước sôi chính là hơi nước, không phải chất mới.', en: 'The bubbles in boiling water are water vapour, not a new substance.' } },
              { text: { vi: 'Vừa vật lí vừa hoá học', en: 'Both physical and chemical' }, feedback: { vi: 'Vì không tạo ra chất mới nên sự sôi chỉ thuộc tính chất vật lí.', en: 'Since no new substance is formed, boiling is purely physical.' } },
              { text: { vi: 'Không phải tính chất của nước', en: 'Not a property of water' }, feedback: { vi: 'Nhiệt độ sôi 100 °C là tính chất vật lí đặc trưng quan trọng của nước.', en: 'Boiling at 100 °C is a key physical property of water.' } }
            ],
            explain: { vi: 'Nước sôi chuyển từ thể lỏng sang thể khí nhưng không tạo chất mới, nên là tính chất vật lí.', en: 'Boiling changes water from liquid to gas without creating a new substance, so it is physical.' } },

          { id: 'c6sb-p4', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi nhận xét sau vào đúng nhóm: Tính chất vật lí hay Tính chất hoá học.', en: 'Sort each statement into Physical property or Chemical property.' },
            buckets: [
              { id: 'physical', label: { vi: 'Tính chất vật lí', en: 'Physical property' } },
              { id: 'chemical', label: { vi: 'Tính chất hoá học', en: 'Chemical property' } }
            ],
            items: [
              { text: { vi: 'Muối ăn là chất rắn màu trắng, tan trong nước', en: 'Salt is a white solid that dissolves in water' }, bucket: 'physical', feedback: { vi: 'Thể, màu sắc và tính tan không tạo chất mới → vật lí.', en: 'State, colour, and solubility form no new substance → physical.' } },
              { text: { vi: 'Dây đồng dẫn điện và dẫn nhiệt tốt', en: 'Copper wire conducts electricity and heat well' }, bucket: 'physical', feedback: { vi: 'Tính dẫn điện, dẫn nhiệt là tính chất vật lí.', en: 'Electrical and thermal conductivity are physical properties.' } },
              { text: { vi: 'Nung đá vôi tạo ra vôi sống xốp và mềm hơn', en: 'Heating limestone produces crumbly quicklime' }, bucket: 'chemical', feedback: { vi: 'Tạo ra chất mới là vôi sống → tính chất hoá học.', en: 'Produces a new substance (quicklime) → chemical property.' } },
              { text: { vi: 'Đinh sắt để ngoài không khí bị biến thành gỉ nâu', en: 'An iron nail left in air turns into brown rust' }, bucket: 'chemical', feedback: { vi: 'Sắt biến đổi thành chất mới (gỉ sắt) → tính chất hoá học.', en: 'Iron turns into a new substance (rust) → chemical property.' } },
              { text: { vi: 'Than đá cháy tạo ra khí carbon dioxide', en: 'Coal burns to form carbon dioxide gas' }, bucket: 'chemical', feedback: { vi: 'Sự cháy tạo khí mới carbon dioxide → tính chất hoá học.', en: 'Burning creates new carbon dioxide gas → chemical property.' } },
              { text: { vi: 'Nước đá nóng chảy ở 0 °C', en: 'Ice melts at 0 °C' }, bucket: 'physical', feedback: { vi: 'Nhiệt độ nóng chảy là tính chất vật lí.', en: 'Melting point is a physical property.' } }
            ],
            explain: { vi: 'Không tạo chất mới → tính chất vật lí; tạo ra chất mới → tính chất hoá học.', en: 'No new substance → physical; new substance formed → chemical.' } },

          { id: 'c6sb-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu gặp một lọ chất bột màu trắng không có nhãn trong phòng thực hành, cách làm nào đúng nguyên tắc an toàn?', en: 'If you find an unlabelled jar of white powder in the school lab, what is the safe action?' },
            options: [
              { text: { vi: 'Không nếm, không ngửi trực tiếp, báo thầy cô', en: 'Do not taste or sniff it; tell the teacher' }, correct: true, feedback: { vi: 'Đúng nguyên tắc an toàn! Chất lạ có thể độc hại, không bao giờ tự nếm hay ngửi trực tiếp.', en: 'Safe and right! Unknown substances may be toxic, so never taste or sniff them directly.' } },
              { text: { vi: 'Nếm một hạt nhỏ xem mặn hay ngọt', en: 'Taste a tiny grain to check salt or sugar' }, feedback: { vi: 'Rất nguy hiểm! Nhiều chất bột trắng trong phòng thí nghiệm là hoá chất độc.', en: 'Dangerous! Many white lab powders are poisonous.' } },
              { text: { vi: 'Đưa sát mũi hít thật mạnh để đoán mùi', en: 'Hold it close and inhale deeply' }, feedback: { vi: 'Không bao giờ hít trực tiếp khí hay bột lạ vì có thể gây bỏng hoặc ngộ độc đường thở.', en: 'Never inhale directly from a jar; fumes or dust can harm your lungs.' } },
              { text: { vi: 'Tự lấy đèn cồn đốt thử xem có cháy không', en: 'Heat it with a burner yourself to test' }, feedback: { vi: 'Không tự ý đun đốt chất chưa rõ thành phần vì có thể sinh khí độc hoặc cháy nổ.', en: 'Never heat an unknown substance yourself; it could release toxic gas or ignite.' } }
            ],
            explain: { vi: 'Tuyệt đối không nếm, không ngửi trực tiếp hay tự đun đốt hoá chất lạ; luôn báo cho thầy cô.', en: 'Never taste, directly sniff, or heat unknown chemicals; always inform your teacher.' } },

          { id: 'c6sb-p6', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Vì sao nói "một chất có thể có trong nhiều vật thể khác nhau"? Ví dụ nào đúng nhất?', en: 'Which example best shows that one substance can be found in many different objects?' },
            options: [
              { text: { vi: 'Nhôm có trong cái nồi, cái thìa và khung cửa', en: 'Aluminium is in pots, spoons, and window frames' }, correct: true, feedback: { vi: 'Chuẩn! Cùng một chất nhôm nhưng tạo nên nhiều vật thể quen thuộc khác nhau.', en: 'Right! The same substance (aluminium) makes up many different everyday objects.' } },
              { text: { vi: 'Cốc nước chanh gồm nước, đường và nước cốt chanh', en: 'Lemonade contains water, sugar, and lemon juice' }, feedback: { vi: 'Ví dụ này minh hoạ điều ngược lại: một vật thể gồm nhiều chất.', en: 'That shows the reverse: one object made of several substances.' } },
              { text: { vi: 'Giọt nước cất chỉ gồm một chất là nước', en: 'A drop of distilled water is just water' }, feedback: { vi: 'Ví dụ này chỉ nói về một vật thể tạo bởi một chất.', en: 'That only shows one object made of a single substance.' } },
              { text: { vi: 'Đá vôi nung lên tạo thành vôi sống', en: 'Heating limestone forms quicklime' }, feedback: { vi: 'Đây là ví dụ về tính chất hoá học (biến đổi thành chất mới).', en: 'That illustrates a chemical property (forming a new substance).' } }
            ],
            explain: { vi: 'Một chất (như nhôm) có thể dùng để chế tạo nhiều vật thể khác nhau (nồi, thìa, khung cửa).', en: 'One substance (like aluminium) can be used in many different objects (pots, spoons, frames).' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát ngay góc bếp quen thuộc: những vật dụng và món ăn hằng ngày chứa đầy ví dụ về vật thể, chất và tính chất vật lí – hoá học.',
          en: 'Look around a family kitchen: everyday utensils and cooking steps are full of objects, substances, and physical or chemical properties.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bốn ô đồ vật trong bếp: cốc thuỷ tinh, chậu hành lá đang mọc, muỗng nhôm dẫn nhiệt, đường thắng màu nâu.', en: 'Four kitchen items: glass cup, growing potted spring onion, heat-conducting aluminium spoon, caramelising brown sugar.' }
        },
        questions: [
          { id: 'c6sb-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Nhìn 4 món trong hình góc bếp ở trên, món nào là vật sống?', en: 'Looking at the 4 kitchen items above, which one is a living thing?' },
            options: [
              { text: { vi: 'Chậu hành lá đang mọc', en: 'Growing potted spring onion' }, correct: true, feedback: { vi: 'Đúng rồi! Cây hành lá (thực vật) trao đổi chất và lớn lên mỗi ngày nên là vật sống.', en: 'Right! The spring onion plant exchanges matter and grows each day, so it is living.' } },
              { text: { vi: 'Cốc thuỷ tinh', en: 'Glass cup' }, feedback: { vi: 'Cốc thuỷ tinh là vật thể nhân tạo và là vật không sống.', en: 'A glass cup is man-made and non-living.' } },
              { text: { vi: 'Muỗng nhôm', en: 'Aluminium spoon' }, feedback: { vi: 'Muỗng nhôm là vật thể nhân tạo, vật không sống.', en: 'An aluminium spoon is man-made and non-living.' } },
              { text: { vi: 'Đường trắng', en: 'White sugar' }, feedback: { vi: 'Đường là chất, không có khả năng lớn lên hay sinh sản.', en: 'Sugar is a substance and cannot grow or reproduce.' } }
            ],
            explain: { vi: 'Cây hành lá là thực vật, có trao đổi chất và sinh trưởng nên là vật sống.', en: 'Spring onion is a living plant that grows and exchanges matter.' } },

          { id: 'c6sb-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi mẹ thắng đường làm "nước hàng" kho cá (đun đường trắng chuyển sang màu nâu sẫm, có mùi thơm và vị hơi đắng), đó là tính chất nào của đường?', en: 'When caramelising white sugar for braised fish (it turns dark brown with a new aroma and slightly bitter taste), which property of sugar is shown?' },
            options: [
              { text: { vi: 'Tính chất hoá học', en: 'Chemical property' }, correct: true, feedback: { vi: 'Chuẩn! Đường đã biến đổi thành chất mới có màu nâu, mùi và vị khác hẳn đường trắng.', en: 'Spot on! Sugar changed into new substances with a dark colour, new aroma, and bitter taste.' } },
              { text: { vi: 'Tính chất vật lí', en: 'Physical property' }, feedback: { vi: 'Nếu chỉ đổi thể hay hoà tan thì vẫn trắng và ngọt như cũ; ở đây đã sinh ra chất mới.', en: 'A physical change would keep it white and sweet; here new substances formed.' } },
              { text: { vi: 'Chỉ là sự bay hơi', en: 'Just evaporation' }, feedback: { vi: 'Bay hơi là chuyển thể lỏng sang hơi; đường thắng bị phân huỷ tạo chất mới.', en: 'Evaporation is liquid to vapour; caramelising decomposes sugar into new substances.' } },
              { text: { vi: 'Chỉ là sự hoà tan', en: 'Just dissolving' }, feedback: { vi: 'Hoà tan đường vào nước giữ nguyên chất đường, không chuyển màu nâu đắng.', en: 'Dissolving sugar in water leaves sugar unchanged and sweet.' } }
            ],
            explain: { vi: 'Thắng đường làm đường biến đổi thành chất mới màu nâu sẫm, thể hiện tính chất hoá học.', en: 'Caramelising turns sugar into new dark-brown substances, showing a chemical property.' } },

          { id: 'c6sb-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Múc canh nóng bằng muỗng nhôm thấy cán muỗng nóng lên rất nhanh. Hiện tượng dẫn nhiệt này thể hiện tính chất nào của nhôm?', en: 'Stirring hot soup with an aluminium spoon makes the handle warm up quickly. Which property of aluminium is this?' },
            options: [
              { text: { vi: 'Tính chất vật lí', en: 'Physical property' }, correct: true, feedback: { vi: 'Chính xác! Tính dẫn nhiệt không làm nhôm biến thành chất khác nên là tính chất vật lí.', en: 'Exact! Conducting heat does not turn aluminium into a new substance, so it is physical.' } },
              { text: { vi: 'Tính chất hoá học', en: 'Chemical property' }, feedback: { vi: 'Muỗng nhôm nóng lên nhưng vẫn là nhôm, không tạo chất mới.', en: 'The spoon gets hot, yet it is still aluminium with no new substance.' } },
              { text: { vi: 'Sự phân huỷ chất', en: 'Decomposition' }, feedback: { vi: 'Nhôm không bị phân huỷ thành chất khác khi tiếp xúc canh nóng.', en: 'Aluminium does not decompose in hot soup.' } },
              { text: { vi: 'Sự gỉ sét kim loại', en: 'Metal rusting' }, feedback: { vi: 'Gỉ sét tạo chất mới ở bề mặt sắt, còn dẫn nhiệt chỉ là truyền nhiệt qua kim loại.', en: 'Rusting forms a new substance; conduction simply transfers heat.' } }
            ],
            explain: { vi: 'Tính dẫn nhiệt không tạo chất mới nên là tính chất vật lí của nhôm.', en: 'Thermal conductivity forms no new substance, so it is a physical property of aluminium.' } }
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
