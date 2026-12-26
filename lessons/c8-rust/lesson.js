/* Lesson: c8-rust — Xe đạp bị gỉ: sắt, oxygen và nước tạo thành gỉ; muối làm nhanh hơn; chọn cách chống gỉ cho từng đồ vật (KHTN 8, Chương I, phần mở rộng). */
/* Sách học chỉ dùng để xem phạm vi và thuật ngữ; lời, hình và số là của app. Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang):
 * - Bốn ống nghiệm: nước và không khí thì gỉ, nước đun sôi có dầu phủ thì không, không khí khô thì không, nước muối gỉ nhiều nhất; để trên 3 ngày:
 *   RSC Education và Nuffield Foundation, What causes iron to rust?, https://edu.rsc.org/experiments/what-causes-iron-to-rust/434.article .
 * - Đinh đối chứng; sơn, dầu mỡ, kẽm, thép không gỉ; chỗ sơn tróc gỉ trước; gỉ là iron(III) oxide ngậm nước: RSC Education, Preventing rust, https://edu.rsc.org/experiments/preventing-rust/1763.article .
 * - Gỉ dùng hết oxygen trong ống úp rồi ngừng: RSC Education, How much oxygen is used when iron wool rusts?, https://edu.rsc.org/experiments/how-much-oxygen-is-used-when-iron-wool-rusts/453.article .
 * - Gỉ không che kín mà bong, lộ sắt mới; lớp oxide của nhôm chặn được; muối làm nhanh hơn; kẽm bị oxi hoá trước sắt và mòn dần; chromium trong thép không gỉ; gỉ dưới lớp sơn:
 *   Chemistry LibreTexts, 20.8 Corrosion, https://chem.libretexts.org/Bookshelves/General_Chemistry/Map%3A_Chemistry_-_The_Central_Science_(Brown_et_al.)/20%3A_Electrochemistry/20.08%3A_Corrosion .
 * - Trong nhà, độ ẩm trên khoảng 65% là sắt có thể gỉ; muối trên da làm sắt gỉ: Canadian Conservation Institute, Basic care – Iron objects,
 *   https://www.canada.ca/en/conservation-institute/services/care-objects/metals/basic-care-iron.html ; dầu, sơn làm chậm nước và oxygen, dầu hợp với lưỡi dụng cụ: CCI Notes 9/6,
 *   https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-iron.html .
 * - Kẽm bảo vệ chỗ xước hẹp (chừng vài mm), chỗ rộng hơn chỉ được bảo vệ một phần: American Galvanizers Association,
 *   https://galvanizeit.org/knowledgebase/article/cathodic-protection-on-bare-spots-of-galvanized-steel .
 * - Thép không gỉ có ít nhất 10,5% chromium, màng oxide tự lành khi có oxygen: Australian Stainless Steel Development Association, https://assda.asn.au/stainless-steel/what-is-stainless-steel ;
 *   vẫn có thể bị rỗ ở chỗ yếu trong môi trường khắc nghiệt có chloride: https://assda.asn.au/stainless-steel/properties-and-performance/corrosion .
 * - Cọc thép ở biển: vùng sóng tạt gỉ nhanh, vùng ngập hẳn gỉ chậm và đều: Pan, Vipulanandan, University of Houston (CIGMAT 2012), https://cigmat.cive.uh.edu/sites/cigmat/files/files/conference/poster/2012/13.pdf .
 * - Xích xe: rửa muối, lau khô, tra dầu rồi lau dầu thừa: Cycling Weekly, https://cyclingweekly.com/news/protect-bike-gritters-371244 .
 * - Chảo gang: đừng để đọng nước, lau khô, thoa lớp dầu mỏng: North Carolina State Extension (2023-02), https://polk.ces.ncsu.edu/2023/02/how-to-season-and-maintain-a-cast-iron-pan .
 * - Uốn ván do vi khuẩn có nha bào trong đất, bụi, phân: CDC (2026-09-10), https://www.cdc.gov/tetanus/causes/index.html ; làm sạch vết thương rồi tới cơ sở y tế: Bộ Y tế khuyến cáo,
 *   theo Báo Đại biểu Nhân dân (2025-10-11), https://daibieunhandan.vn/khuyen-cao-de-phong-uon-van-sau-lu-lut-10390008.html .
 * Giá tiền và các câu chuyện trong câu hỏi là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, arrow = S.arrow, D = KL.widgets['c8-rust/rust-lab'].model.draw;
  var path = D.path, shape = D.shape, dot = D.dot, box = D.box, put = D.put, nail = D.nail, glass = D.glass, bike = D.bike;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', STEEL = '#94a3b8', RUST = '#b45309', DEEP = '#7c2d12', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + NB).replace(/(\d) (năm|tháng|ngày|nghìn|years|months|days|thousand)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }

  /* ---------- what rust is ---------- */
  function chip(x, y, w, fill, stroke, vi, en) { return box(x, y, w, 60, fill, stroke, 12) + (vi === en ? same(x + w / 2, y + 38, vi) : lab(x + w / 2, y + 27, vi, en)); }
  function recipe(y) { return chip(12, y, 96, '#e2e8f0', '#64748b', 'Sắt', 'Iron') + same(128, y + 40, '+', INK, 30) + chip(148, y, 102, '#dbeafe', BLUE, 'O₂', 'O₂') + same(270, y + 40, '+', INK, 30) + chip(290, y, 98, '#cffafe', '#0e7490', 'Nước', 'Water'); }
  var recipePic = card(recipe(14) + arrow(200, 82, 200, 114, LINE) + chip(116, 122, 168, '#fed7aa', RUST, 'Gỉ sắt', 'Rust') + put(340, 156, 0.9, nail('much')) + put(60, 156, 0.9, nail('clean')), 210);
  var needPic = card(put(102, 76, 1.1, glass({ water: 74, oil: true, body: put(0, 8, 0.8, nail('clean')) })) + put(298, 82, 1.1, glass({ lid: true, body: put(-12, 4, 0.9, nail('clean')) + box(8, 22, 26, 26, '#fef3c7', '#a16207', 3) })) +
    lab(102, 162, 'Thiếu oxygen', 'No oxygen') + lab(298, 162, 'Thiếu nước', 'No water'), 198);
  var saltPic = card(put(102, 70, 1.1, glass({ water: 66, body: put(0, 6, 0.9, nail('some')) })) + put(298, 70, 1.1, glass({ water: 66, color: '#a5f3fc', body: put(0, 6, 0.9, nail('much')) })) +
    lab(102, 154, 'Nước máy', 'Tap water') + lab(298, 154, 'Nước muối', 'Salt water'), 190);
  /** Beam scales: the right pan is 24 lower than the left one. */
  var scalePic = card(path('M200,26 V136 M164,140 H236', LINE, 7) + path('M92,28 L308,52', LINE, 7) + [[92, 28], [308, 52]].map(function (p) { return path('M' + p[0] + ',' + p[1] + ' l-44,64 M' + p[0] + ',' + p[1] + ' l44,64', '#64748b', 3) + shape('M' + (p[0] - 54) + ',' + (p[1] + 64) + ' h108 q-10,20 -54,20 q-44,0 -54,-20 Z', '#e2e8f0', LINE, 2.5, 'pan'); }).join('') +
    put(92, 74, 1, '<g transform="rotate(-90)">' + put(0, 0, 0.7, nail('clean')) + '</g>') + put(308, 98, 1, '<g transform="rotate(-90)">' + put(0, 0, 0.7, nail('much')) + '</g>') + lab(92, 170, 'Đinh mới', 'New nail') + lab(308, 170, 'Đinh đã gỉ', 'Rusted nail'), 206);
  function drops(list) { return list.map(function (p) { return shape('M' + p[0] + ',' + (p[1] - 13) + ' q12,16 0,22 q-12,-6 0,-22 Z', '#7dd3fc', '#0369a1', 2); }).join(''); }
  var porousPic = card(box(12, 104, 376, 74, STEEL) + shape('M12,104 V84 Q40,64 74,78 Q106,58 142,76 Q180,58 214,78 Q250,60 288,76 Q330,60 388,82 V104 Z', '#d97706', DEEP) + [[44, 90], [98, 86], [122, 95], [170, 84], [236, 90], [268, 84], [322, 88], [360, 94]].map(function (p) { return dot(p[0], p[1], 6, '#fff7ed', DEEP, 'hole'); }).join('') +
    drops([[60, 26], [200, 22], [340, 26]]) + arrow(80, 40, 80, 118, BLUE) + arrow(200, 40, 200, 118, BLUE) + arrow(306, 40, 306, 118, BLUE) + lab(140, 138, 'Sắt', 'Iron') + lab(200, 206, 'Lớp gỉ xốp, đầy lỗ', 'Rust is full of tiny holes', RUST), 242);
  var alPic = card(box(12, 90, 376, 70, '#e2e8f0') + box(12, 78, 376, 12, '#38bdf8', '#0369a1', 0, 'film') + drops([[60, 26], [200, 22], [340, 26]]) + [70, 200, 330].map(function (x) { return path('M' + (x + 12) + ',44 L' + (x + 24) + ',70 L' + (x + 38) + ',44 m-11,5 l11,-5 l2,12', BLUE, 4); }).join('') +
    lab(200, 120, 'Nhôm', 'Aluminium') + lab(200, 188, 'Lớp oxide mỏng, bám chặt', 'Thin oxide layer, holds tight', '#075985'), 226);

  /* ---------- protection ---------- */
  var paintPic = card(put(142, 82, 1.05, bike({ color: '#16a34a' })) + put(332, 84, 1.15, D.brush()) + lab(200, 188, 'Sơn khung xe', 'Paint on the frame'), 222);
  var chainPic = card(put(138, 96, 1.05, D.links()) + put(318, 76, 1.1, D.oilCan()) + lab(200, 158, 'Dầu cho xích', 'Oil for the chain'), 194);
  var zincPic = card(put(0, 16, 1, box(12, 70, 376, 62, STEEL) + box(12, 50, 158, 20, '#bae6fd', '#0369a1', 0, 'zinc') + box(214, 50, 174, 20, '#bae6fd', '#0369a1', 0, 'zinc') + drops([[192, 34]])) + lab(90, 26, 'Kẽm', 'Zinc', '#075985') + lab(296, 26, 'Kẽm', 'Zinc', '#075985') + lab(200, 112, 'Thép', 'Steel') +
    lab(200, 176, 'Vệt xước nhỏ', 'A narrow scratch'), 212);
  var inoxPic = card(put(110, 62, 1.15, D.spoon()) + box(214, 28, 174, 66, '#e2e8f0', LINE, 10) + lab(301, 56, 'Sắt', 'Iron') + same(301, 28 + 100, '+', INK, 30) + box(214, 140, 174, 58, '#ddd6fe', '#6d28d9', 10) + lab(301, 166, 'Có chromium', 'With chromium') + lab(110, 122, 'Thép không gỉ', 'Stainless steel'), 212);
  var testPic = card(put(102, 70, 1.1, glass({ water: 66, body: put(0, 6, 0.9, nail('clean')) })) + put(298, 70, 1.1, glass({ water: 66, body: put(0, 6, 0.9, nail('paint')) })) + lab(102, 154, 'Đinh để trần', 'Bare nail') + lab(298, 154, 'Đinh sơn', 'Painted nail') +
    lab(200, 206, 'Cùng nước, cùng số ngày', 'Same water, same days', GREEN), 240);

  /* ---------- summary, hook, questions ---------- */
  function way(x, y, fill, stroke, vi, en) { return box(x, y, 182, 58, fill, stroke, 12) + lab(x + 91, y + 26, vi, en); }
  var summaryPic = card(recipe(12) + arrow(200, 80, 200, 108, LINE) + box(30, 116, 340, 60, '#fed7aa', RUST, 12) + lab(200, 143, 'Gỉ: chất mới, xốp', 'Rust: new and porous') + lab(200, 208, 'Chặn gỉ: tuỳ từng đồ vật', 'Stop rust: suit the object', GREEN) +
    way(12, 246, '#dcfce7', GREEN, 'Sơn: khung', 'Paint: frame') + way(206, 246, '#fef9c3', '#a16207', 'Dầu: xích', 'Oil: chain') + way(12, 316, '#e0f2fe', '#0369a1', 'Kẽm: mái tôn', 'Zinc: roof') + way(206, 316, '#ede9fe', '#6d28d9', 'Inox: thìa', 'Stainless spoon'), 388);
  var hookPic = card(put(200, 92, 1.35, bike({ patch: true })) + '<circle cx="232" cy="97" r="24" fill="none" stroke="' + RED + '" stroke-width="4"/>' + path('M250,80 L304,30', RED, 4) + same(324, 34, '?', RED, 34), 200);
  var pilePic = card(box(12, 132, 170, 116, '#93c5fd', '#93c5fd') + path('M12,132 q21,-14 42,0 q21,14 42,0 q21,-14 42,0 q22,14 44,0', BLUE, 5) + box(74, 14, 38, 234, STEEL) + [[128, 100], [142, 84], [52, 98], [40, 112]].map(function (p) { return dot(p[0], p[1], 5, '#bfdbfe', BLUE); }).join('') +
    path('M126,46 H194 M150,118 H194 M126,208 H194', LINE, 3) + lab(204, 42, 'Trên cao', 'High up', INK, 'start') + lab(204, 114, 'Sóng tạt', 'Wave splash', INK, 'start') + lab(204, 204, 'Luôn ngập sâu', 'Deep under', INK, 'start'), 260);
  function tube(x, y, name, state, salt) { return put(x + 46, y + 74, 1, glass({ water: 60, color: salt ? '#99f6e4' : '#bfdbfe', body: put(0, 6, 0.9, nail(state)) })) + same(x + 104, y + 26, name, BLUE, 26) + lab(x + 92, y + 60, state === 'clean' ? 'Để trần' : state === 'oil' ? 'Có dầu' : 'Có sơn', state === 'clean' ? 'Bare' : state === 'oil' ? 'Oiled' : 'Painted', INK, 'start') + lab(x + 92, y + 108, salt ? 'Mặn' : 'Nhạt', salt ? 'Salty' : 'Fresh', salt ? '#0f766e' : BLUE, 'start'); }
  var tubesPic = card(tube(12, 4, 'A', 'clean', false) + tube(208, 4, 'B', 'oil', true) + tube(12, 152, 'C', 'clean', true) + tube(208, 152, 'D', 'paint', false), 300);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }
  var recipeAlt = q('Sắt cộng oxygen cộng nước tạo thành gỉ sắt. Một đinh sáng và một đinh phủ nâu.', 'Iron plus oxygen plus water makes rust. One shiny nail and one brown nail.');
  var needAlt = q('Cốc nước đun sôi có dầu phủ thì thiếu oxygen. Lọ khô nút kín thì thiếu nước. Đinh trong cả hai còn sáng.', 'The cup of boiled water under oil has no oxygen. The dry closed jar has no water. Both nails are still shiny.');
  var porousAlt = q('Lớp gỉ nâu đầy lỗ nằm trên sắt. Ba mũi tên từ giọt nước đi xuyên qua lớp gỉ xuống sắt.', 'A brown layer of rust full of holes lies on iron. Three arrows go from water drops through the rust down to the iron.');
  var chainAlt = q('Một đoạn xích xe đạp và bình tra dầu đang nhỏ một giọt.', 'A piece of bicycle chain and an oil can letting one drop fall.');
  var zincAlt = q('Tấm thép phủ kẽm hai bên một vệt xước nhỏ, có giọt nước đọng ở vệt xước.', 'A steel sheet with zinc on both sides of a narrow scratch; a drop of water sits on the scratch.');
  var testAlt = q('Hai cốc nước như nhau: một đinh để trần, một đinh sơn.', 'Two cups with the same water: one bare nail and one painted nail.');

  KL.registerLesson({
    id: 'c8-rust', version: 1, minutes: 25,
    summary: q('Vết nâu trên xe đạp từ đâu ra? Con tìm xem sắt cần những gì thì mới gỉ, rồi chọn cách giữ cho từng đồ vật và thử xem cách ấy có hiệu quả không.',
      'Where do the brown spots on a bicycle come from? Find out what iron needs before it rusts, then choose how to protect each object and test whether it works.'),
    terms: [q('gỉ sắt', 'rust'), q('sự ăn mòn', 'corrosion'), q('lớp oxide', 'oxide layer'), q('mạ kẽm', 'zinc coating'), q('thép không gỉ (inox)', 'stainless steel'), q('mẫu đối chứng', 'control')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vũ Thị Lê', verified: '2026-12-26', title: q('Thí nghiệm về sự ăn mòn kim loại', 'Experiment on the corrosion of metals'), url: 'https://www.youtube.com/watch?v=wiXkRgVfiL8' },
      { kind: 'video', lang: 'vi', source: 'Xe đạp DaNa', verified: '2026-12-26', title: q('Vệ sinh và tra dầu xích xe đạp', 'Cleaning and oiling a bicycle chain'), url: 'https://www.youtube.com/watch?v=ObUYEsgDMJQ' },
      { kind: 'video', lang: 'en', source: 'Andy\'s Chemistry', verified: '2026-12-26', title: q('Thí nghiệm: điều gì làm sắt gỉ?', 'Experiment: factors causing rusting'), url: 'https://www.youtube.com/watch?v=xXVAMar7VKQ' }
    ],
    steps: {
      hook: {
        scenario: q('Khung xe đạp thép của Minh bị đá văng, tróc một mảnh sơn. Chỗ tróc có vết nâu bằng móng tay. Minh định cứ để vậy đi suốt mùa mưa.',
          'A stone chipped the paint on Minh’s steel bicycle frame. The bare spot now has a brown mark as big as a fingernail. Minh plans to leave it and ride all through the rainy season.'),
        figure: { svg: hookPic, alt: q('Xe đạp khung xanh có một vết nâu nhỏ trên khung và một dấu hỏi.', 'A blue bicycle with one small brown mark on the frame and a question mark.') },
        prompt: q('Con đoán xem, vết nâu ấy sẽ thế nào?', 'What do you think will happen to the brown mark?'),
        options: [{ text: q('Nó che kín chỗ tróc, rồi tự dừng lại', 'It seals the bare spot, then stops by itself') }, { text: q('Nó tan vào nước mưa, thép sáng trở lại', 'The rain dissolves it and the steel shines again') }, { text: q('Nó ăn sâu và rộng thêm', 'It gets deeper and wider') }],
        answer: 2,
        reveal: q('Vết nâu là gỉ sắt. Nhìn thì giống một lớp vảy che, nhưng gỉ **xốp** và dễ bong. Nước và khí vẫn lọt qua, nên thép ở dưới cứ gỉ tiếp. Vậy gỉ từ đâu ra, và chặn nó bằng cách nào?',
          'The brown mark is rust. It looks like a covering, but rust is **porous** and flakes off. Water and gas still get through, so the steel below keeps rusting. So where does rust come from, and how can we stop it?')
      },
      explore: {
        intro: q('Có hai trò. **Thiếu gì?**: con xem sắt ở mỗi chỗ có đủ oxygen và nước không. **Che bằng gì?**: con chọn cách giữ hợp với từng đồ vật. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **What is missing?**: see whether the iron in each place has both oxygen and water. **How to protect it?**: choose what suits each object. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c8-rust/rust-lab',
        tasks: [
          { id: 'c8ru-t1', auto: true, text: q('Trò **Thiếu gì?**: đoán đúng ngay lần đầu ở 4 câu.', 'Game **What is missing?**: guess 4 cases right the first time.') },
          { id: 'c8ru-t2', auto: true, text: q('Trò **Che bằng gì?**: đoán đúng ngay lần đầu ở 4 câu.', 'Game **How to protect it?**: guess 4 cases right the first time.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Gỉ từ đâu ra?', 'Where does rust come from?'), items: [
            { svg: recipePic, alt: recipeAlt, text: q('Sắt gặp oxygen và nước thì dần biến thành **gỉ sắt**. Đây là chất mới, màu nâu, không còn cứng và sáng như sắt.', 'Iron that meets oxygen and water slowly turns into **rust**. This is a new substance: brown, and no longer hard and shiny.') },
            { svg: needPic, alt: needAlt, text: q('Phải có cả hai. Bỏ đi một thứ, oxygen hoặc nước, thì sắt hầu như không gỉ.', 'It takes both. Remove one of them, oxygen or water, and iron hardly rusts.') },
            { svg: saltPic, alt: q('Hai cốc: đinh trong nước máy có vài đốm gỉ, đinh trong nước muối gỉ kín.', 'Two cups: the nail in tap water has some rust spots, the one in salt water is covered.'), text: q('Trong nước muối, sắt gỉ nhanh hơn. Đồ thép gần biển hay dính mồ hôi vì vậy mau hỏng.', 'Iron rusts faster in salt water. That is why steel near the sea, or steel with sweat on it, spoils sooner.') },
            { svg: scalePic, alt: q('Cân hai đĩa: đĩa có đinh đã gỉ nằm thấp hơn đĩa có đinh mới.', 'A balance: the pan with the rusted nail is lower than the pan with the new nail.'), text: q('Khi gỉ chưa bong, cái đinh nặng hơn lúc đầu, vì có thêm oxygen và nước gắn vào.', 'Before any rust falls off, the nail is heavier than at first, because oxygen and water have joined it.') }
          ] },
          { type: 'check', question: mc('c8ru-c1', 'explain', 2, q('Ngày nồm, nền nhà ướt rượt. Cái kìm của bố cất trong tủ, không ai làm đổ nước vào, vậy mà vẫn lấm tấm gỉ. Vì sao?', 'On a very humid spring day the floor is wet. Dad’s pliers were in a cupboard and nobody spilled water on them, yet they have rust specks. Why?'),
            q('Hơi nước trong không khí bám lên kìm', 'Water vapour from the air settled on them'), q('Nước không nhìn thấy vẫn là nước.', 'Water you cannot see is still water.'), [
              [q('Lần này kìm chỉ cần oxygen là đủ gỉ', 'This time oxygen alone was enough for rust'), q('Vậy kìm cất ở nơi thật khô thì sao? Ở đó cũng có oxygen.', 'What about pliers kept in a really dry place? There is oxygen there too.')],
              [q('Nước có sẵn trong thép rỉ dần ra ngoài', 'Water inside the steel slowly leaked out'), q('Kìm làm từ thép nung chảy, rất nóng. Trong đó còn giữ được nước không?', 'Pliers are made from very hot, melted steel. Could water stay inside?')]
            ], q('Khi không khí rất ẩm, một lớp nước mỏng bám lên mặt kim loại. Có thêm oxygen là đủ cho gỉ bắt đầu. Đồ sắt cất trong nhà vẫn cần chỗ khô.', 'When the air is very humid, a thin film of water settles on metal. With oxygen there too, rust can start. Iron things kept indoors still need a dry place.')) },
          { type: 'chain', title: q('Vì sao gỉ không tự dừng?', 'Why does rust not stop by itself?'), items: [
            { svg: porousPic, alt: porousAlt, text: q('Gỉ xốp và hay bong từng mảng. Oxygen và nước cứ lọt xuống gặp lớp sắt mới.', 'Rust is porous and comes off in flakes. Oxygen and water keep getting down to fresh iron.') },
            { svg: alPic, alt: q('Một lớp mỏng nằm kín trên nhôm. Mũi tên từ các giọt nước bật trở lại.', 'A thin layer covers the aluminium completely. Arrows from the water drops bounce back.'), text: q('Nhôm cũng phản ứng với oxygen. Nhưng lớp aluminium oxide mỏng, bám chặt, nên che được phần nhôm ở dưới.', 'Aluminium reacts with oxygen too. But its oxide layer is thin and holds tight, so it shields the metal below.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Gỉ gây uốn ván? Không, bệnh do vi khuẩn trong đất bẩn. Giẫm phải đinh thì rửa sạch, báo người lớn, hỏi nhân viên y tế về tiêm phòng.', 'Does rust cause tetanus? No, bacteria in dirt do. If you step on a nail, wash the wound, tell an adult and ask a health worker about vaccination.') },
          { type: 'chain', title: q('Mỗi đồ vật một cách giữ', 'Each object needs its own protection'), items: [
            { svg: paintPic, alt: q('Xe đạp khung xanh lá và một cây cọ sơn.', 'A bicycle with a green frame and a paint brush.'), text: q('Khung xe không gập nên hợp với sơn. Sơn ngăn cả nước lẫn oxygen. Chỗ nào tróc thì làm sạch rồi sơn lại.', 'The frame does not bend, so paint suits it. Paint keeps out water and oxygen. Where it chips, clean the spot and repaint.') },
            { svg: chainPic, alt: chainAlt, text: q('Xích gập liên tục nên sơn sẽ nứt. Một lớp dầu mỏng che thép mà xích vẫn chạy trơn.', 'A chain bends all the time, so paint would crack. A thin film of oil covers the steel and the chain still runs smoothly.') },
            { svg: zincPic, alt: zincAlt, text: q('Mái tôn là thép mạ kẽm. Bị xước nhẹ, thép vẫn được giữ, vì kẽm ở quanh đó mòn trước.', 'Metal roof sheets are steel with a zinc coating. With a narrow scratch the steel is still safe, because the zinc around it wears away first.') },
            { svg: inoxPic, alt: q('Cái thìa bằng thép không gỉ. Thép này có sắt pha thêm chromium.', 'A stainless steel spoon. This steel is iron with chromium mixed in.'), text: q('Thép không gỉ là sắt pha chromium. Chromium tạo một lớp oxide rất mỏng, xước thì tự lành.', 'Stainless steel is iron mixed with chromium. The chromium forms a very thin oxide layer that heals itself when scratched.') },
            { svg: testPic, alt: testAlt, text: q('Muốn biết sơn có ích không, con so với một đinh để trần. Mọi thứ khác phải giữ như nhau.', 'To see if paint helps, compare it with a bare nail. Everything else must stay the same.') }
          ] },
          { type: 'check', question: mc('c8ru-c2', 'explain', 1, q('Mái tôn mạ kẽm có một vệt xước nhỏ, mấy năm đầu không gỉ. Nhiều năm sau, kẽm quanh vệt xước đã mất hết. Lúc này thép ở đó thế nào?', 'A zinc-coated roof has a narrow scratch. It does not rust for the first years. Many years later the zinc around it is all gone. What about the steel there now?'),
            q('Thép ở vệt xước bắt đầu gỉ', 'The steel at the scratch starts to rust'), q('Không còn kẽm để mòn thay nữa.', 'There is no zinc left to wear away in its place.'), [
              [q('Thép vẫn an toàn vì kẽm đã ngấm vào trong', 'The steel is safe, as the zinc has soaked in'), q('Kẽm bảo vệ bằng cách tự mòn đi. Con nghĩ xem nó đã đi đâu.', 'Zinc protects by being used up. Where has it gone?')],
              [q('Thép vẫn an toàn vì chịu nắng mưa đã quen', 'The steel is safe, as it is used to the weather'), q('Thép có quen dần với oxygen và nước không? Con nhớ lại khung xe của Minh.', 'Does steel get used to oxygen and water? Think of Minh’s bicycle frame.')]
            ], q('Lớp kẽm chỉ có hạn. Ở gần biển nó có thể mòn nhanh hơn. Nhà mình nên kiểm tra mái và phủ lại trước khi kẽm hết.', 'There is only so much zinc, and near the sea it can wear away faster. The roof should be checked and coated again before the zinc runs out.')) },
          { type: 'callout', kind: 'myth', text: q('Inox không bao giờ hỏng? Không hẳn. Lớp che có chỗ yếu, nước mặn đọng lâu có thể làm nó rỗ. Nhớ rửa bằng nước ngọt rồi lau khô.', 'Is stainless steel always safe? Not quite. Its layer has weak spots, and salt water left on it can cause pits. Rinse it with fresh water and dry it.') },
          { type: 'callout', kind: 'warning', text: q('Nước tẩy gỉ thường có acid. Đó là việc của người lớn, đeo găng, làm nơi thoáng. Không bao giờ trộn hai loại chất tẩy với nhau.', 'Rust remover often contains acid. It is a job for adults, with gloves, in fresh air. Never mix two cleaning products.') }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Sắt cộng oxygen cộng nước tạo thành gỉ, một chất mới, xốp, dễ bong. Chặn gỉ: sơn cho khung, dầu cho xích, kẽm cho mái tôn, inox cho thìa.', 'Iron plus oxygen plus water makes rust, a new substance that is porous and flaky. To stop it: paint for a frame, oil for a chain, zinc for a roof sheet, stainless steel for a spoon.') },
        keyPoints: [
          { svg: needPic, alt: needAlt, text: q('Sắt gỉ khi có cả oxygen và nước.', 'Iron rusts when both oxygen and water are there.') },
          { svg: saltPic, alt: q('Đinh trong nước muối gỉ nhiều hơn đinh trong nước máy.', 'The nail in salt water has more rust than the one in tap water.'), text: q('Nước muối làm sắt gỉ nhanh hơn.', 'Salt water makes iron rust faster.') },
          { svg: porousPic, alt: porousAlt, text: q('Gỉ xốp, dễ bong nên cứ ăn sâu thêm.', 'Rust is porous and flaky, so it keeps going deeper.') },
          { svg: chainPic, alt: chainAlt, text: q('Chọn cách giữ hợp với việc của đồ vật.', 'Choose protection that suits the object’s job.') },
          { svg: zincPic, alt: zincAlt, text: q('Kẽm mòn trước nên giữ được thép.', 'Zinc wears away first and so protects the steel.') },
          { svg: testPic, alt: testAlt, text: q('Muốn thử, chỉ đổi một thứ mỗi lần.', 'To test, change only one thing at a time.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Ở đó con phân biệt chất cũ và chất mới. Gỉ là chất mới sinh ra từ sắt.', 'There you told old substances from new ones. Rust is a new substance made from iron.') },
          { lesson: 'c8-reaction-rate', note: q('Ở đó con học điều gì làm phản ứng nhanh hay chậm. Gỉ là một phản ứng chậm mà ta muốn nó chậm hơn nữa.', 'There you learned what makes reactions fast or slow. Rusting is a slow reaction that we want even slower.') },
          { lesson: 'c8-conservation', note: q('Đinh gỉ nặng hơn không trái với bảo toàn khối lượng. Phần thêm vào đến từ oxygen và nước.', 'A heavier rusted nail does not break conservation of mass. The extra comes from oxygen and water.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ru-p1', 'connect', 1, q('Nối với bài Tốc độ phản ứng, nồng độ chất phản ứng càng cao thì phản ứng càng nhanh. Nước biển sâu chứa ít oxygen hơn hẳn không khí. Hình là cọc thép ở bến cảng. Đoạn nào dễ gỉ nhanh nhất?', 'Linked to Reaction rate: the higher the concentration of a reactant, the faster the reaction. Deep sea water holds far less oxygen than air. The picture shows a steel post in a harbour. Which part is likely to rust fastest?'),
            q('Đoạn bị sóng tạt', 'The part splashed by waves'), q('Vừa luôn có nước mặn, vừa có nhiều oxygen của không khí.', 'It always has salt water, and plenty of oxygen from the air.'), [
              [q('Đoạn ở trên cao', 'The part high up'), q('Ở đó nhiều oxygen. Còn nước thì có thường xuyên không?', 'There is plenty of oxygen there. Is there water all the time?')],
              [q('Đoạn luôn ngập sâu dưới nước', 'The part always deep under water'), q('Nước thì thừa. Con xem lại đề nói gì về oxygen ở đó.', 'There is more than enough water. Read again what is said about oxygen there.')]
            ], q('Nhiều nước hơn chưa chắc gỉ nhanh hơn, mà phải nhiều cả hai. Vì vậy thợ ở cảng thường lo nhất cho đoạn quanh mặt nước.', 'More water does not always mean faster rust; it takes plenty of both. That is why harbour workers worry most about the part around the water line.'),
            { svg: pilePic, alt: q('Cọc thép đứng trong nước biển, chia ba đoạn: trên cao, chỗ sóng tạt, chỗ luôn ngập sâu.', 'A steel post standing in the sea, in three parts: high up, splashed by waves, always deep under water.') }),
          { id: 'c8ru-p2', type: 'order', kind: 'explain',
            prompt: q('Một vết tróc nhỏ trên khung xe, sau một năm thành mảng lớn. Con xếp các việc theo thứ tự.', 'A small chip in the paint of a frame becomes a large patch after a year. Put the events in order.'),
            items: [{ text: q('Đá văng làm tróc một mẩu sơn, thép lộ ra', 'A stone chips off some paint and the steel shows') }, { text: q('Nước mưa đọng ở đúng chỗ thép vừa lộ', 'Rain water sits on that bare steel') }, { text: q('Đốm gỉ đầu tiên hiện ra ở chỗ tróc', 'The first rust spot appears at the chip') }, { text: q('Gỉ lan sang bên, chui xuống dưới lớp sơn còn lành', 'Rust spreads sideways, under the sound paint') }, { text: q('Lớp sơn bên cạnh phồng lên rồi bong thêm', 'The paint beside it blisters and comes off too') }],
            wrongFeedback: q('Con hỏi ở mỗi bước: thép đã lộ chưa, nước đã tới chưa, gỉ đang nằm ở đâu?', 'At each step ask: is the steel bare yet, has water reached it, where is the rust?'),
            explain: q('Lớp sơn phồng cho biết bên dưới đã có gỉ từ trước. Muốn sơn lại cho bền thì phải cạo cả phần gỉ nằm dưới chỗ phồng.', 'Blistered paint tells you that rust was already there below. For new paint to last, the rust under the blisters has to come off as well.') },
          mc('c8ru-p3', 'what-if', 0, q('Cô rang muối hạt cho thật khô, đổ vào lọ khô, vùi một cái đinh sáng vào giữa rồi nút thật kín. Nếu để như vậy một tháng thì cái đinh ra sao?', 'A teacher heats salt until it is completely dry, pours it into a dry jar, buries a shiny nail in it and closes it tightly. What is the nail like after a month?'),
            q('Vẫn sáng gần như cũ', 'Still almost as shiny as before'), q('Trong lọ này thiếu hẳn một thứ mà gỉ cần.', 'One thing that rust needs is missing from this jar.'), [
              [q('Gỉ nhanh hơn đinh ngâm nước máy', 'More rusted than one in tap water'), q('Con kể tên từng thứ trong lọ. Có đủ những thứ tạo ra gỉ chưa?', 'Name everything in the jar. Is all that makes rust there?')],
              [q('Bị muối ăn mòn thành nhiều lỗ', 'Eaten into holes by the salt'), q('Gỉ là do sắt phản ứng với những chất nào? Muối có trong số đó không?', 'Which substances react with iron to make rust? Is salt one of them?')]
            ], q('Muối không thay được nước. Muối chỉ làm gỉ nhanh hơn khi đã có nước và oxygen. Ngoài đời muối hay hút ẩm, nên để hở là chuyện khác hẳn.', 'Salt cannot replace water. It only speeds rusting up when water and oxygen are there. In real life salt often takes in moisture from the air, so an open jar would be quite another story.')),
          mc('c8ru-p4', 'find-error', 2, q('Đi biển về, Lan xả nước ngọt cho xích xe hết muối, rồi tra dầu ngay khi xích còn ướt “để nước khỏi vào”. Tuần sau xích vẫn gỉ. Lan sai ở đâu?', 'Back from the beach, Lan rinses the salt off her bicycle chain with fresh water. She oils it at once, still wet, “to keep water out”. A week later it has rusted. What was her mistake?'),
            q('Dầu phủ lên khi nước còn đọng trên thép', 'The oil went on while water was still on the steel'), q('Phải lau khô trước, rồi mới tra dầu.', 'Dry the chain first, then oil it.'), [
              [q('Nước ngọt làm thép gỉ nhanh hơn nước biển', 'Fresh water rusts steel faster than sea water'), q('Con nhớ lại hai cốc: nước máy và nước muối.', 'Think back to the two cups, tap water and salt water.')],
              [q('Xích xe phải sơn chứ không được tra dầu', 'A bicycle chain needs paint and never oil'), q('Xích phải gập liên tục khi chạy. Lớp sơn sẽ thế nào?', 'The chain bends all the time as it runs. What would happen to paint?')]
            ], q('Lan rửa muối là đúng. Thiếu một bước: lau xích thật khô, rồi tra ít dầu và lau dầu thừa. Dầu thừa chỉ làm bụi bám thêm.', 'Rinsing off the salt was right. One step was missing: dry the chain well, then add a little oil and wipe off the extra. Extra oil only collects dust.')),
          mc('c8ru-p5', 'explain', 3, q('Bốn cốc trong hình để cùng một chỗ, cùng số ngày. “Mặn” là nước muối, “nhạt” là nước máy. Muốn biết dầu có chống gỉ không, con so hai cốc nào?', 'The four cups in the picture stand in the same place for the same number of days. “Salty” is salt water, “fresh” is tap water. To find out whether oil prevents rust, which two cups do you compare?'),
            q('Cốc B và cốc C', 'Cups B and C'), q('Hai cốc này chỉ khác nhau ở lớp dầu.', 'These two differ only in the oil.'), [
              [q('Cốc A và cốc B', 'Cups A and B'), q('Con xem nước trong hai cốc này có giống nhau không.', 'Check whether the water in these two is the same.')],
              [q('Cốc A và cốc C', 'Cups A and C'), q('Cặp này cho biết điều gì đó về nước. Có cốc nào trong hai cốc dùng dầu không?', 'This pair tells you something about the water. Does either cup use oil?')],
              [q('Cốc B và cốc D', 'Cups B and D'), q('Có hai thứ khác nhau cùng lúc. Nếu kết quả khác, con biết do đâu?', 'Two things differ at once. If the results differ, how will you know why?')]
            ], q('Một cặp công bằng chỉ khác đúng thứ con muốn thử. Muốn thử sơn thì cũng vậy, con cần một đinh để trần trong cùng loại nước.', 'A fair pair differs only in the thing you want to test. The same goes for paint: you need a bare nail in the same kind of water.'),
            { svg: tubesPic, alt: q('Cốc A: đinh để trần, nước nhạt. Cốc B: đinh có dầu, nước mặn. Cốc C: đinh để trần, nước mặn. Cốc D: đinh có sơn, nước nhạt.', 'Cup A: bare nail, fresh water. Cup B: oiled nail, salty water. Cup C: bare nail, salty water. Cup D: painted nail, fresh water.') }),
          { id: 'c8ru-p6', type: 'numeric', kind: 'compute',
            prompt: q('Giàn thép dùng đúng 12 năm rồi bỏ. Giá giả sử: sơn 400 nghìn đồng mỗi lần, ba năm một lần, tính từ lúc mới. Mạ kẽm một lần, 1 100 nghìn đồng, đủ dùng suốt. Mạ kẽm rẻ hơn bao nhiêu nghìn đồng?', 'A steel garden frame is used for exactly 12 years. Made-up prices: paint is 400 thousand dong a time, every three years from new. A zinc coating is 1,100 thousand dong once and lasts throughout. How many thousand dong cheaper is zinc?'),
            answer: 500, tolerance: 0, unit: q('nghìn đồng', 'thousand dong'),
            commonErrors: [
              { value: 900, feedback: q('Con đã sơn cả vào lúc bỏ giàn. Lần cuối ấy có cần không?', 'You also painted at the moment the frame is thrown away. Is that last coat needed?') },
              { value: 100, feedback: q('Con đếm thiếu một lần sơn. Lúc giàn mới làm có phải sơn không?', 'You missed one coat. Is the frame painted when it is new?') },
              { value: 700, feedback: q('Con mới tính một lần sơn. Sau ba năm thì sao?', 'You counted only one coat of paint. What happens after three years?') }
            ],
            wrongFeedback: q('Con vẽ một vạch thời gian, đánh dấu từng lần sơn, kể cả lần đầu. Sau đó mới tính tiền.', 'Draw a time line and mark each coat of paint, including the first. Then work out the cost.'),
            explain: q('Sơn vào đầu năm thứ 1, 4, 7 và 10, tức 4 lần: 4 · 400 = 1 600. Mạ kẽm rẻ hơn 1 600 − 1 100 = 500 nghìn đồng. Nếu chỉ cần dùng ba năm thì sơn lại rẻ hơn.', 'Paint at the start of years 1, 4, 7 and 10, so 4 times: 4 · 400 = 1,600. Zinc is cheaper by 1,600 − 1,100 = 500 thousand dong. If the frame were needed for only three years, paint would be cheaper.') }
        ]
      },
      apply: {
        intro: q('Giờ con dùng những gì vừa hiểu để xem đồ đạc trong nhà và góp ý cho mọi người.', 'Now use what you know to look at things around the house and give advice.'),
        questions: [
          mc('c8ru-a1', 'real-world', 0, q('Cái bu lông ở xích đu gỉ nặng. Bố cạo sạch gỉ, thép bên trong lại sáng, nhưng bu lông lọt thỏm trong lỗ cũ, vặn không chặt nữa. Vì sao?', 'A bolt on the garden swing was badly rusted. Dad scraped off all the rust and the steel inside shines again, but the bolt now sits loose in its old hole and will not tighten. Why?'),
            q('Một phần sắt của nó đã thành gỉ và rời đi', 'Part of its iron became rust and came off'), q('Cạo gỉ không trả lại phần sắt đã mất.', 'Scraping off rust does not bring the lost iron back.'), [
              [q('Lúc bị cạo, thép co lại nên bu lông nhỏ đi', 'Scraping made the steel shrink, so it got smaller'), q('Cạo một thanh thép không gỉ thì nó có co lại không?', 'Does a bar of stainless steel shrink when you scrape it?')],
              [q('Lớp gỉ dày đã ép cho bu lông nhỏ lại', 'The thick rust squeezed the bolt smaller'), q('Gỉ này từ chất nào mà ra? Con lần lại từ đầu.', 'What was this rust made from? Go back to the start.')]
            ], q('Gỉ là chất khác, không phải bụi bám. Bu lông đã nhỏ đi thì giữ không chắc. Bố nên thay cái mới, rồi mới lo chống gỉ.', 'Rust is a different substance, not dirt on top. A bolt that has become thinner does not hold well. Dad should put in a new one, then protect it.')),
          mc('c8ru-a2', 'real-world', 1, q('Mẹ mới mua chảo gang, chưa có lớp phủ. Rửa xong để ráo một đêm là chảo lấm tấm gỉ. Mẹ đã chà sạch. Từ nay nên giữ chảo thế nào?', 'Mum has a new cast iron pan with no coating. Left to drip dry overnight, it had rust specks. She has scrubbed them off. How should the pan be kept from now on?'),
            q('Rửa xong lau khô, thoa một lớp dầu ăn mỏng', 'Dry it after washing and rub on a little cooking oil'), q('Vừa bỏ nước đi, vừa che mặt gang, mà vẫn nấu ăn được.', 'It removes the water and covers the iron, and the pan can still be used for food.'), [
              [q('Ngâm chảo ngập trong nước để tránh không khí', 'Keep it under water, away from the air'), q('Nước máy có hoà tan oxygen. Con nhớ lại cái đinh trong lọ đầy nước, mấy hôm đầu.', 'Tap water has dissolved oxygen in it. Think of the nail in the full jar during the first days.')],
              [q('Sơn kín cả lòng chảo như sơn khung xe đạp', 'Paint the whole inside, like a bicycle frame'), q('Chảo sẽ lên bếp rất nóng, đựng thức ăn. Sơn chịu được không, và có ăn được không?', 'The pan gets very hot and holds food. Can paint stand that, and is it safe to eat?')]
            ], q('Cùng một mục đích là chặn nước và oxygen, nhưng cách làm phải hợp với việc nấu ăn. Lưỡi dao thép cũng vậy: lau khô ngay sau khi dùng.', 'The aim is the same, to keep out water and oxygen, but the method has to suit cooking. A steel knife blade is similar: dry it right after use.')),
          { id: 'c8ru-a3', type: 'open', kind: 'real-world',
            prompt: q('Tú ở gần biển, sắp đi vắng một tháng mùa mưa. Xe đạp thép dựng ngoài sân, xích dính cát mặn, khung tróc sơn một chỗ. Con lập kế hoạch: làm gì trước, làm gì sau, vì sao? Làm sao biết kế hoạch có ích?', 'Tu lives by the sea and will be away for a rainy month. Tu’s steel bicycle stands outside, with salty sand on the chain and chipped frame paint. Make a plan: what first, what next, and why? How could you tell it helped?'),
            points: [
              q('Rửa cát mặn, lau khô, cất chỗ khô, vì muối và nước làm gỉ nhanh.', 'Rinse off the sand, dry the bicycle and store it dry, as salt and water speed rusting up.'),
              q('Mỗi phần một cách: tra ít dầu vào xích, làm sạch rồi sơn lại chỗ tróc.', 'Suit each part: a little oil on the chain; clean and repaint the chip.'),
              q('Có cái để so: ảnh trước và sau, hoặc một đinh trần cạnh một đinh bôi dầu.', 'Have something to compare, such as photos before and after, or a bare nail and an oiled nail side by side.')
            ],
            model: q('Tú xả nước ngọt cho hết cát mặn rồi lau khô xe. Xích phải gập nên tra ít dầu, lau dầu thừa. Khung không gập nên nhờ người lớn chà sạch chỗ tróc, sơn lại. Rồi cất xe vào kho khô. Tú chụp ảnh từng chỗ và để trong kho hai đinh, một trần, một bôi dầu. Về nhà thì so ảnh, so hai đinh.',
              'Tu rinses off the salty sand with fresh water and dries the whole bicycle. The chain bends, so it gets a little oil, with the extra wiped off. The frame does not bend, so an adult helps clean and repaint the chip. Then the bicycle goes into a dry shed. Tu takes photos of each part and leaves two identical nails in the shed, one bare and one oiled. Back home, Tu compares the photos and the two nails.'),
            explain: q('Bài làm tốt bỏ được muối và nước trước, chọn cách hợp với từng phần, và có cái để so.', 'A good answer removes salt and water first, suits the method to each part, and has something to compare with.') }
        ],
        mission: q('Con đi quanh nhà tìm ba chỗ bị gỉ, chỉ nhìn chứ đừng sờ vào cạnh sắc hay đinh. Ở mỗi chỗ, con đoán xem nước từ đâu tới. Rồi bàn với bố mẹ cách giữ hợp nhất cho từng thứ. Con chụp ảnh lại, một tháng sau chụp lần nữa để so.',
          'Walk around your home and find three rusty places. Only look; do not touch sharp edges or nails. For each one, work out where the water comes from. Then talk with your parents about the best protection for each thing. Take photos now and again in a month, and compare them.')
      },
      review: {
        cards: [
          { id: 'c8ru-r1', front: q('Sắt cần những gì thì mới gỉ?', 'What does iron need before it can rust?'), back: q('Cả oxygen và nước. Thiếu một thứ thì hầu như không gỉ.', 'Both oxygen and water. Without one of them it hardly rusts.') },
          { id: 'c8ru-r2', front: q('Vì sao gỉ sắt không che được sắt, còn lớp oxide của nhôm thì che được nhôm?', 'Why does rust not protect iron, while the oxide layer protects aluminium?'), back: q('Gỉ xốp và bong ra. Lớp oxide của nhôm mỏng, kín và bám chặt.', 'Rust is porous and flakes off. The oxide on aluminium is thin, sealed and holds tight.') },
          { id: 'c8ru-r3', front: q('Đinh gỉ, chưa bong, nặng hơn hay nhẹ hơn lúc mới? Vì sao?', 'Is a rusted nail, with no flakes lost, heavier or lighter than when new? Why?'), back: q('Nặng hơn, vì có thêm oxygen và nước gắn vào.', 'Heavier, because oxygen and water have joined it.') },
          { id: 'c8ru-r4', front: q('Vì sao tấm tôn mạ kẽm bị xước nhẹ mà thép chưa gỉ?', 'Why does zinc-coated steel not rust at a narrow scratch?'), back: q('Kẽm ở quanh vệt xước mòn trước, thay cho thép.', 'The zinc around the scratch wears away first, instead of the steel.') },
          { id: 'c8ru-r5', front: q('Xích xe đạp nên chống gỉ bằng gì, theo thứ tự nào?', 'How do you protect a bicycle chain from rust, and in what order?'), back: q('Rửa sạch, lau khô, tra ít dầu, lau dầu thừa.', 'Rinse, dry, add a little oil, wipe off the extra.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
