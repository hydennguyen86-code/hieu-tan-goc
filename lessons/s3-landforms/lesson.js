(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var D = KL.widgets['s3-landforms/surface-lab'].model.draw;
  var INK = '#1e293b', OCEAN = '#0369a1', LAND = '#3f6212';

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, color) { return S.t(x, y, vi, en, { size: 22, weight: 800, fill: color || INK }); }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function picture(card) { return { svg: card.svg, alt: card.alt }; }
  function cardText(card, text) { return art(card.svg, card.alt, text); }

  var earth = art(S.card(D.world() + D.shareBar(), 316),
    q('Lược đồ đất liền màu xanh lá, đại dương màu xanh biển. Thanh bên dưới cho thấy đại dương chiếm khoảng 71 phần trăm bề mặt.', 'A map shows land in green and ocean in blue. The bar below shows ocean covering about 71 percent of the surface.'),
    q('Đại dương chiếm phần lớn bề mặt Trái Đất.', 'The ocean covers most of Earth’s surface.'));

  var mountain = art(D.terrain('mountain'),
    q('Ngọn núi trong hình nhô cao, có sườn dốc và đỉnh nhọn.', 'The mountain in this picture rises high with steep slopes and a pointed peak.'),
    q('Núi nhô cao, sườn thường dốc.', 'Mountains rise high and often have steep slopes.'));

  var hill = art(D.terrain('hill'),
    q('Đồi thấp hơn ngọn núi trong hình trước. Đỉnh đồi tròn.', 'The hill is lower than the mountain in the previous picture. Its top is rounded.'),
    q('Đồi thường thấp hơn núi, đỉnh tròn hơn.', 'Hills are usually lower than mountains and have rounder tops.'));

  var flat = art(S.card(
    '<path d="M26 157 H168 M232 157 H374" stroke="#94a3b8" stroke-width="3"/>' +
    '<g transform="translate(14 84) scale(.42)">' + D.terrainShape('plain') + '</g>' +
    '<g transform="translate(218 84) scale(.42)">' + D.terrainShape('plateau') + '</g>' +
    label(102, 190, 'Đồng bằng', 'Plain', LAND) + label(306, 190, 'Cao nguyên', 'Plateau', LAND), 226),
    q('Đồng bằng và cao nguyên đều có mặt gần phẳng. Cao nguyên nhô cao hơn vùng đất cạnh nó.', 'A plain and a plateau both have mostly flat surfaces. The plateau rises above the ground next to it.'),
    q('Cao nguyên và đồng bằng khá phẳng. Cao nguyên nhô cao.', 'Plains and plateaus are fairly flat. A plateau rises above the land near it.'));

  var river = art(D.water('river'),
    q('Sông uốn qua đất liền. Mũi tên chỉ chiều nước chảy.', 'A river winds through the land. The arrow shows the direction of flow.'),
    q('Nước sông chảy theo dòng.', 'A river flows along a channel.'));

  var lake = art(D.water('lake'),
    q('Mặt hồ xanh, xung quanh là đất.', 'The blue lake has land around it.'),
    q('Quanh hồ là đất.', 'Land surrounds a lake.'));

  var sea = art(D.water('sea'),
    q('Biển ở bên phải, tiếp giáp với đất và mở ra vùng nước rộng.', 'The sea on the right meets the land and opens out into a wide area of water.'),
    q('Biển có nước mặn.', 'Sea water is salty.'));

  var summary = S.card(
    '<g transform="translate(40 0) scale(.80)">' + D.world() + '</g>' +
    '<path d="M200 173 V196 H103 V215 M200 196 H297 V215" fill="none" stroke="#64748b" stroke-width="3"/>' +
    '<g transform="translate(15 226) scale(.42)">' + D.terrainShape('mountain') + '</g>' +
    '<path d="M231 277 Q252 264 274 277 T318 277 T362 277 M231 291 Q252 278 274 291 T318 291 T362 291" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>' +
    label(100, 341, 'Đất liền', 'Land', LAND) + label(300, 341, 'Nước', 'Water', OCEAN), 378);

  function choice(text, feedback, correct) { return { text: text, feedback: feedback, correct: !!correct }; }
  function question(id, kind, prompt, options, explain, figure) {
    var result = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
    if (figure) result.figure = picture(figure);
    return result;
  }
  function review(id, front, back) { return { id: id, front: front, back: back }; }
  function search(lang, title, term) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term) };
  }

  KL.registerLesson({
    id: 's3-landforms', version: 5, minutes: 20,
    summary: q('Cùng nhìn Trái Đất từ xa, rồi tìm núi, đồi, đồng bằng, cao nguyên, sông, hồ và biển.', 'Look at Earth from far away, then find mountains, hills, plains, plateaus, rivers, lakes, and seas.'),
    terms: [
      q('châu lục', 'continent'), q('đại dương', 'ocean'), q('núi', 'mountain'), q('đồi', 'hill'),
      q('đồng bằng', 'plain'), q('cao nguyên', 'plateau'), q('sông', 'river'), q('hồ', 'lake'), q('biển', 'sea')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nguyễn Hồng Vân', verified: '2026-12-16',
        title: { vi: 'Đại dương rộng hơn đất liền; núi, đồng bằng, sông, hồ', en: 'Oceans are bigger than land; mountains, plains, rivers, lakes' },
        url: 'https://www.youtube.com/watch?v=zg0sUnfrU98' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Núi, đồi, đồng bằng, cao nguyên khác nhau thế nào', en: 'How mountains, hills, plains and plateaus differ' },
        url: 'https://www.youtube.com/watch?v=13oQWVEeOek' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-16',
        title: { vi: 'Tóm tắt các dạng đất và nước trên Trái Đất', en: 'A short summary of land and water on Earth' },
        url: 'https://www.youtube.com/watch?v=zGWRnlW4Qr8' },
      search('en', q('Các dạng địa hình', 'Landforms and water for kids'), 'mountain hill plain plateau river lake geography for kids')
    ],
    steps: {
      hook: {
        scenario: q('Đi học mỗi ngày, con thấy đất ở khắp nơi quanh mình.', 'On your way to school, you see land all around you.'),
        prompt: q('Nhìn cả Trái Đất, phần nào rộng hơn?', 'Looking at the whole Earth, which part covers more?'),
        options: [
          { text: q('Đất liền', 'Land') }, { text: q('Đại dương', 'Ocean') }, { text: q('Hai phần bằng nhau', 'Both cover the same amount') }
        ],
        answer: 1,
        reveal: q('Đại dương rộng hơn. Trên lược đồ, phần xanh nước biển chiếm phần lớn.', 'The ocean covers more. The blue part takes up most of the map.')
      },
      explore: {
        widget: 's3-landforms/surface-lab',
        intro: q('Con chọn từng hình. So sánh độ cao, mặt đất và đường nước.', 'Pick each picture. Compare the height, the shape of the land, and the way water sits or flows.'),
        tasks: [
          { id: 'world', auto: true, text: q('Chọn “Cả Trái Đất”. Phần nào rộng hơn?', 'Choose “Whole Earth”. Which part covers more?') },
          { id: 'slopes', auto: true, text: q('Xem núi và đồi. Hình nào có đỉnh tròn hơn?', 'Look at the mountain and hill. Which has a rounder top?') },
          { id: 'flat', auto: true, text: q('Xem đồng bằng và cao nguyên. Hình nào cao hơn?', 'Look at the plain and plateau. Which is higher?') },
          { id: 'water', auto: true, text: q('Xem sông, hồ và biển. Hình nào có dòng chảy?', 'Look at the river, lake, and sea. Which shows water flowing along a channel?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Nhìn đất liền từ xa rồi đến gần', 'Look at land from far away and up close'), items: [earth, mountain, hill, flat] },
        { type: 'callout', kind: 'myth', text: q('“Chỗ nào phẳng cũng là đồng bằng.” Cao nguyên khá phẳng, nhưng cao hơn vùng xung quanh.', '“All flat land is a plain.” A plateau is fairly flat and rises above nearby land.') },
        { type: 'check', question: question('c-flat', 'explain',
          q('Vùng đất cao, mặt khá phẳng gọi là gì?', 'What do we call a high area with a fairly flat top?'), [
            choice(q('Cao nguyên', 'Plateau'), q('Con nhìn mặt khá phẳng nằm trên cao.', 'Look at the fairly flat surface higher up.'), true),
            choice(q('Đồng bằng ven biển', 'Coastal plain'), q('Đồng bằng ven biển thường thấp và khá phẳng.', 'A coastal plain is usually low and fairly flat.')),
            choice(q('Đồi có đỉnh tròn', 'Round hill'), q('Đỉnh đồi thường tròn hơn.', 'The top of a hill is usually rounder.'))
          ], q('Nhìn cả độ cao và hình dạng mặt đất.', 'Look at the height as well as the shape of the ground.')) },
        { type: 'chain', title: q('Nước có ở đâu?', 'Where is the water?'), items: [river, lake, sea] },
        { type: 'callout', kind: 'myth', text: q('“Sông nào cũng chảy thẳng.” Sông có thể uốn quanh nhiều đoạn.', '“Every river flows straight.” A river can have many bends.') },
        { type: 'callout', kind: 'real', text: q('SGK chia thành sáu châu lục: Á, Âu, Phi, Mỹ, Đại Dương và Nam Cực. Việt Nam ở châu Á.', 'The Vietnamese textbook groups land into six continents: Asia, Europe, Africa, America, Oceania, and Antarctica. Viet Nam is in Asia.') },
        { type: 'callout', kind: 'real', text: q('SGK ghi bốn đại dương: Thái Bình Dương, Đại Tây Dương, Ấn Độ Dương và Bắc Băng Dương.', 'The Vietnamese textbook names four oceans: Pacific, Atlantic, Indian, and Arctic.') },
        { type: 'callout', kind: 'model', text: q('Hình vẽ lược bớt đường bờ. Một số bản đồ gọi vùng nước quanh Nam Cực là Nam Đại Dương.', 'The map simplifies the coastlines. Some maps also name the waters around Antarctica as the Southern Ocean.') }
      ] },
      summary: {
        links: [{ lesson: 's3-climate-zones', note: { vi: 'Liên hệ địa hình với các đới khí hậu trên Trái Đất.', en: 'Connect landforms with Earth climate zones.' } }],
        figure: { svg: summary, alt: q('Lược đồ Trái Đất chia thành hai nhánh, đất liền vẽ hình núi và nước vẽ hình sóng.', 'An Earth map branches into land shown with a mountain and water shown with waves.') },
        keyPoints: [
          cardText(earth, q('Đại dương rộng hơn đất liền.', 'The ocean covers more area than land.')),
          cardText(mountain, q('Núi cao, sườn thường dốc.', 'Mountains are high and often steep.')),
          cardText(flat, q('Cao nguyên có mặt khá phẳng.', 'A plateau has a fairly flat top.')),
          cardText(river, q('Nước sông chảy theo dòng.', 'A river flows along a channel.')),
          cardText(lake, q('Đất bao quanh hồ.', 'Land surrounds a lake.'))
        ]
      },
      practice: { questions: [
        question('p-area', 'find-error', q('Mai bảo đất liền chiếm hơn nửa Trái Đất. Con sửa lại thế nào?', 'Mai says land covers more than half of Earth. How would you correct her?'), [
          choice(q('Đất bằng đúng một nửa', 'Land covers exactly half'), q('Con nhìn thanh bên dưới, phần xanh biển dài hơn một nửa.', 'Look at the bar. The blue part is longer than half.')),
          choice(q('Đại dương rộng hơn', 'The ocean covers more'), q('Phần xanh biển chiếm hơn nửa thanh.', 'The ocean part takes up more than half of the bar.'), true),
          choice(q('Đất phủ kín bề mặt', 'Land covers the whole surface'), q('Trên lược đồ còn có vùng nước rộng.', 'The map shows wide areas of water too.'))
        ], q('Diện tích đại dương lớn hơn diện tích đất liền.', 'Ocean covers more area than land.'), earth),
        question('p-hill', 'explain', q('Hình này là núi, đồi hay đồng bằng?', 'Is this picture a mountain, hill, or plain?'), [
          choice(q('Đồi', 'Hill'), q('Vùng đất nhô lên, đỉnh tròn và sườn thoải.', 'It rises with a rounded top and gentle slopes.'), true),
          choice(q('Núi', 'Mountain'), q('Vùng đất này thấp, sườn thoải và đỉnh tròn.', 'This shape is low and has gentle slopes and a rounded top.')),
          choice(q('Đồng bằng', 'Plain'), q('Đồng bằng khá phẳng, không nhô tròn ở giữa như hình.', 'A plain is quite flat and does not have a rounded bump like this.'))
        ], q('Đồi thường có đỉnh tròn và sườn thoải.', 'A hill often has a rounded top and gentle slopes.'), {
          svg: D.terrain('hill', false), alt: q('Một vùng đất nhô lên với đỉnh tròn và sườn thoải.', 'Raised land with a rounded top and gentle slopes.')
        }),
        question('p-flat', 'what-if', q('Hai nơi đều phẳng. Con so sánh gì để phân biệt đồng bằng với cao nguyên?', 'Two places are flat. What should you compare to tell a plain from a plateau?'), [
          choice(q('Độ rộng của mặt đất', 'How wide the land is'), q('Cả hai dạng địa hình đều có thể rộng.', 'Both kinds of land can be broad.')),
          choice(q('Màu của đất đá', 'The colour of the soil'), q('Màu đất khác nhau ở nhiều nơi.', 'Soil colour varies from place to place.')),
          choice(q('Độ cao', 'Height'), q('Cao nguyên có mặt phẳng nằm cao hơn vùng xung quanh.', 'A plateau has a flat surface high above nearby land.'), true)
        ], q('Độ cao giúp phân biệt đồng bằng với cao nguyên.', 'Height helps tell a plain from a plateau.')),
        question('p-flow', 'explain', q('Vùng nước dài, uốn theo dòng trong hình gọi là gì?', 'What is the long, winding body of water in the picture?'), [
          choice(q('Biển', 'Sea'), q('Biển là một vùng nước mặn rộng.', 'A sea is a wide area of salt water.')),
          choice(q('Sông', 'River'), q('Nước sông chảy qua đất theo một dòng.', 'A river flows along a channel through the land.'), true),
          choice(q('Hồ', 'Lake'), q('Hồ là vùng nước có đất bao quanh.', 'A lake is a body of water with land around it.'))
        ], q('Mũi tên trong hình chỉ nước sông đang chảy.', 'The arrow in the picture shows river water flowing.'), {
          svg: river.svg, alt: q('Dải nước uốn qua mặt đất với một mũi tên chỉ hướng dòng chảy.', 'A winding strip of water has an arrow showing the direction of flow.')
        })
      ] },
      apply: {
        intro: q('Con nhìn hình như đang xem bản đồ trước chuyến đi.', 'Look at these pictures as if you are reading a map for a trip.'),
        questions: [
          question('a-lake', 'connect', q('Trên bản đồ công viên có một vùng nước được đất bao quanh. Đó là gì?', 'A park map shows water with land all around it. What is it?'), [
            choice(q('Biển', 'Sea'), q('Biển thường nối với đại dương dọc theo bờ biển.', 'A sea usually joins the ocean along a coast.')),
            choice(q('Đồi', 'Hill'), q('Đồi là đất nhô lên, không phải vùng nước.', 'A hill is raised land.')),
            choice(q('Hồ', 'Lake'), q('Trên hình, đất bao quanh mặt nước hồ.', 'In the picture, land surrounds the lake.'), true)
          ], q('Một vùng nước có đất bao quanh có thể là hồ.', 'A body of water surrounded by land can be a lake.'), {
            svg: lake.svg, alt: q('Một vùng nước xanh có đất bao quanh.', 'A blue area of water is surrounded by land.')
          }),
          question('a-asia', 'real-world', q('Muốn tìm Việt Nam trên bản đồ thế giới, con nhìn châu lục nào?', 'Which continent should you look at to find Viet Nam?'), [
            choice(q('Châu Âu', 'Europe'), q('Việt Nam ở Đông Nam Á.', 'Viet Nam is in Southeast Asia.')),
            choice(q('Châu Á', 'Asia'), q('Đông Nam Á là một phần của châu Á.', 'Southeast Asia is part of Asia.'), true),
            choice(q('Châu Phi', 'Africa'), q('Việt Nam nằm ở châu Á, phía đông châu Phi.', 'Viet Nam is in Asia, east of Africa.'))
          ], q('Việt Nam nằm ở châu Á.', 'Viet Nam is in Asia.'))
        ],
        mission: q('Cùng người lớn xem lược đồ Việt Nam. Tìm một con sông và một vùng biển. Lần theo mỗi vùng bằng ngón tay.', 'With a grown-up, look at a map of Viet Nam. Find a river and part of a sea. Trace each one with your finger.')
      },
      review: { cards: [
        review('area', q('Phần nào rộng hơn trên Trái Đất?', 'Which covers more of Earth?'), q('Đại dương rộng hơn đất liền.', 'Ocean covers more area than land.')),
        review('hill', q('Đỉnh đồi thường thế nào?', 'What is a hilltop often like?'), q('Đỉnh đồi thường tròn, sườn thoải.', 'A hill often has a round top and gentle slopes.')),
        review('plateau', q('Cao nguyên cao hay thấp?', 'Is a plateau high or low?'), q('Cao nguyên nhô cao và có mặt khá phẳng.', 'A plateau rises up and has a fairly flat top.')),
        review('river', q('Con nhận ra sông bằng dấu hiệu gì?', 'How can you recognise a river?'), q('Nước sông chảy theo dòng.', 'A river flows along a channel.')),
        review('lake', q('Quanh hồ thường có gì?', 'What usually surrounds a lake?'), q('Đất bao quanh mặt nước hồ.', 'Land surrounds a lake.')),
        review('sea', q('Nước biển có vị gì?', 'What does sea water taste like?'), q('Nước biển có vị mặn.', 'Sea water is salty.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-landforms", {
 "hook": {
  "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><polygon points=\"16,178 78,56 140,178\" fill=\"#64748b\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"62,88 78,56 94,88\" fill=\"#fff\"/><path d=\"M112,178 Q166,102 220,178 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2\"/><rect x=\"190\" y=\"156\" width=\"120\" height=\"44\" fill=\"#86efac\"/><path d=\"M196,158 Q236,176 286,166 L296,184 Q236,194 188,176 Z\" fill=\"#38bdf8\"/><rect x=\"294\" y=\"148\" width=\"90\" height=\"54\" rx=\"6\" fill=\"#0284c7\"/><circle cx=\"344\" cy=\"52\" r=\"24\" fill=\"#ea580c\"/><text x=\"344\" y=\"61\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
  "alt": {
   "vi": "Phong cảnh rộng gồm núi cao đỉnh nhọn, đồi tròn xanh.",
   "en": "Wide landscape showing tall sharp mountains, rounded green hills, a flat plain with a river to the sea, and a question mark."
  }
 },
 "figures": {
  "p-flat": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"18\" y=\"154\" width=\"144\" height=\"36\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2\"/><rect x=\"18\" y=\"176\" width=\"144\" height=\"16\" fill=\"#38bdf8\"/><polygon points=\"236,190 256,74 374,74 384,190\" fill=\"#d97706\" opacity=\"0.7\" stroke=\"#92400e\" stroke-width=\"2.5\"/><line x1=\"256\" y1=\"74\" x2=\"374\" y2=\"74\" stroke=\"#16a34a\" stroke-width=\"6\"/><line x1=\"200\" y1=\"85\" x2=\"200\" y2=\"145\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"200,78 196.9,85 203.2,85\" fill=\"#ea580c\"/><polygon points=\"200,152 196.9,145 203.2,145\" fill=\"#ea580c\"/><circle cx=\"200\" cy=\"44\" r=\"22\" fill=\"#ea580c\"/><text x=\"200\" y=\"52\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Trái là đồng bằng thấp ngang mực sông, phải là cao nguyên phẳng trên vách đá cao.",
    "en": "Left shows a low flat plain by river level; right shows a high flat plateau on a cliff, with a height arrow and question mark."
   }
  },
  "a-asia": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"24\" y=\"24\" width=\"352\" height=\"172\" rx=\"14\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M52,66 Q88,46 112,82 Q96,128 118,162 Q84,158 68,116 Z\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"1.5\"/><path d=\"M164,54 Q264,38 332,76 Q326,126 276,128 Q242,102 212,148 Q174,148 162,98 Z\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"1.5\"/><path d=\"M276,96 Q284,106 278,118\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"324\" cy=\"150\" r=\"24\" fill=\"#ea580c\"/><text x=\"324\" y=\"159\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bản đồ thế giới giản lược nổi bật vị trí dải đất Việt Nam hình chữ S.",
    "en": "Simplified world map highlighting S-shaped Vietnam with a question mark asking which continent."
   }
  }
 },
 "optionPics": {
  "a-asia": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"10\" width=\"164\" height=\"76\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#64748b\" stroke-width=\"1.8\"/><path d=\"M28,24 L52,20 L56,44 L46,52 L54,76 L40,80 L32,56 L36,42 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M80,18 L106,18 L108,38 L84,40 Z\" fill=\"#f59e0b\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M82,42 L108,42 L112,60 L98,80 L86,70 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M108,18 L168,22 L162,54 L138,58 L112,46 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M144,64 L166,64 L164,80 L146,78 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"112\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Châu Âu</text><text class=\"en\" x=\"100\" y=\"130\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Europe</text></g></svg>",
    "alt": {
     "vi": "Bản đồ thu nhỏ tô nổi vùng Châu Âu.",
     "en": "Mini map highlighting Europe."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"10\" width=\"164\" height=\"76\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#64748b\" stroke-width=\"1.8\"/><path d=\"M28,24 L52,20 L56,44 L46,52 L54,76 L40,80 L32,56 L36,42 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M80,18 L106,18 L108,38 L84,40 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M82,42 L108,42 L112,60 L98,80 L86,70 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M108,18 L168,22 L162,54 L138,58 L112,46 Z\" fill=\"#f59e0b\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M144,64 L166,64 L164,80 L146,78 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"112\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Châu Á</text><text class=\"en\" x=\"100\" y=\"130\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Asia</text></g></svg>",
    "alt": {
     "vi": "Bản đồ thu nhỏ tô nổi vùng Châu Á.",
     "en": "Mini map highlighting Asia."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"10\" width=\"164\" height=\"76\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#64748b\" stroke-width=\"1.8\"/><path d=\"M28,24 L52,20 L56,44 L46,52 L54,76 L40,80 L32,56 L36,42 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M80,18 L106,18 L108,38 L84,40 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M82,42 L108,42 L112,60 L98,80 L86,70 Z\" fill=\"#f59e0b\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M108,18 L168,22 L162,54 L138,58 L112,46 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><path d=\"M144,64 L166,64 L164,80 L146,78 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"112\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Châu Phi</text><text class=\"en\" x=\"100\" y=\"130\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Africa</text></g></svg>",
    "alt": {
     "vi": "Bản đồ thu nhỏ tô nổi vùng Châu Phi.",
     "en": "Mini map highlighting Africa."
    }
   }
  ]
 },
 "cards": {
  "area": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"68\" r=\"46\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M174.7,51.900000000000006 Q195.4,38.099999999999994 211.5,56.5 Q204.6,72.6 186.2,70.3 Z\" fill=\"#4ade80\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><path d=\"M206.9,74.9 Q225.3,70.3 220.7,91 Q204.6,97.9 202.3,84.1 Z\" fill=\"#4ade80\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><rect x=\"34\" y=\"130\" width=\"236\" height=\"28\" rx=\"6\" fill=\"#0284c7\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"270\" y=\"130\" width=\"96\" height=\"28\" rx=\"6\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"152\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đại dương (&gt; 2/3)</text><text class=\"en\" x=\"152\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Ocean (&gt; 2/3)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"318\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đất liền</text><text class=\"en\" x=\"318\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Land</text></g></svg>",
   "alt": {
    "vi": "Quả địa cầu và thanh tỉ lệ dưới đáy: Đại dương hơn hai phần ba, Đất liền phần còn lại.",
    "en": "Globe and proportion bar: Ocean over two-thirds in blue, Land in green."
   }
  },
  "hill": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"18\" width=\"174\" height=\"184\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><polygon points=\"36,136 103,40 170,136\" fill=\"#64748b\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Núi: cao, nhọn</text><text class=\"en\" x=\"103\" y=\"189\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Mountain: tall, sharp</text></g><rect x=\"210\" y=\"18\" width=\"174\" height=\"184\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M230,136 Q297,66 364,136 Z\" fill=\"#4ade80\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đồi: tròn, thoải</text><text class=\"en\" x=\"297\" y=\"189\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Hill: round, gentle</text></g></svg>",
   "alt": {
    "vi": "Chia đôi so sánh: trái Núi cao đỉnh nhọn sườn dốc, phải Đồi thấp hơn đỉnh tròn sườn thoải.",
    "en": "Split comparison: left Mountain tall sharp steep; right Hill lower rounded gentle."
   }
  },
  "plateau": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"44,154 92,56 308,56 356,154\" fill=\"#d97706\" opacity=\"0.7\" stroke=\"#92400e\" stroke-width=\"2.5\"/><line x1=\"92\" y1=\"56\" x2=\"308\" y2=\"56\" stroke=\"#94a3b8\" stroke-width=\"8\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cao nguyên: cao và khá phẳng</text><text class=\"en\" x=\"200\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Plateau: high &amp; fairly flat</text></g></svg>",
   "alt": {
    "vi": "Vùng đất cao có mặt đỉnh bằng phẳng rộng lớn ghi Cao nguyên cao và khá phẳng.",
    "en": "High land with a wide flat top labeled Plateau high and flat."
   }
  },
  "river": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"18\" width=\"174\" height=\"184\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><polygon points=\"36,72 60,34 84,72\" fill=\"#94a3b8\"/><polygon points=\"62,72 90,28 118,72\" fill=\"#64748b\"/><path d=\"M68,62 Q112,86 76,112 Q122,128 156,136\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"12\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Sông: chảy</text><text class=\"en\" x=\"103\" y=\"188\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">River: flows</text></g><rect x=\"210\" y=\"18\" width=\"174\" height=\"184\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"234\" y=\"38\" width=\"126\" height=\"96\" rx=\"14\" fill=\"#86efac\"/><ellipse cx=\"297\" cy=\"86\" rx=\"40\" ry=\"26\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Hồ: kín bờ</text><text class=\"en\" x=\"297\" y=\"188\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Lake: enclosed</text></g></svg>",
   "alt": {
    "vi": "Dòng sông chảy dài từ núi ra biển cạnh hồ tròn kín bờ có nhãn Sông nước chảy.",
    "en": "Flowing river from mountains to sea beside an enclosed round lake labeled River flows and Lake enclosed."
   }
  },
  "sea": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"42\" width=\"352\" height=\"104\" rx=\"14\" fill=\"#0284c7\"/><path d=\"M44,86 Q76,66 108,86 Q140,106 172,86 Q204,66 236,86 Q268,106 300,86 Q332,66 356,86\" fill=\"none\" stroke=\"#bae6fd\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"172\" y=\"110\" width=\"14\" height=\"14\" fill=\"#fff\"/><rect x=\"206\" y=\"114\" width=\"12\" height=\"12\" fill=\"#fff\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đại dương: mênh mông, mặn</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Ocean: vast &amp; salty</text></g></svg>",
   "alt": {
    "vi": "Sóng đại dương xanh rộng kèm hạt muối nhỏ ghi Đại dương mênh mông nước mặn.",
    "en": "Wide blue ocean waves with salt crystals labeled Ocean vast salty water."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-land-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp mỗi dạng bề mặt Trái Đất vào đúng nhóm: đất liền hay vùng nước.",
     "en": "Sort each Earth surface feature into land or water body."
    },
    "explain": {
     "vi": "Núi, đồi, cao nguyên, đồng bằng là đất liền; sông, hồ, biển và đại dương là vùng nước.",
     "en": "Mountains, hills, plateaus, and plains are land; rivers, lakes, seas, and oceans are water."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Đất liền",
       "en": "Land"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Vùng nước",
       "en": "Water"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Cao nguyên",
       "en": "Plateau"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"24,116 54,42 146,42 176,116\" fill=\"#d97706\" opacity=\"0.7\" stroke=\"#92400e\" stroke-width=\"2.5\"/><line x1=\"54\" y1=\"42\" x2=\"146\" y2=\"42\" stroke=\"#94a3b8\" stroke-width=\"7\"/></svg>",
      "alt": {
       "vi": "Vùng đất cao có mặt trên phẳng rộng.",
       "en": "High landmass with a wide flat top."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Cao nguyên là vùng đất cao, mặt khá phẳng thuộc phần đất liền.",
       "en": "A plateau is a high, fairly flat land area."
      }
     },
     {
      "text": {
       "vi": "Dòng sông",
       "en": "River"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M16,18 L184,18 L184,122 L16,122 Z\" fill=\"#dcfce7\"/><path d=\"M40,18 Q126,50 70,80 Q134,102 162,122\" fill=\"none\" stroke=\"#86efac\" stroke-width=\"34\" stroke-linecap=\"round\"/><path d=\"M40,18 Q126,50 70,80 Q134,102 162,122\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"20\" stroke-linecap=\"round\"/><path d=\"M40,18 Q126,50 70,80 Q134,102 162,122\" fill=\"none\" stroke=\"#bae6fd\" stroke-width=\"4\" stroke-dasharray=\"10 8\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Dòng nước xanh uốn lượn chảy về biển.",
       "en": "A winding blue river flowing toward the sea."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Sông là dòng nước chảy thường xuyên trên mặt đất.",
       "en": "A river is a flowing body of water on land."
      }
     },
     {
      "text": {
       "vi": "Đồng bằng",
       "en": "Plain"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"72\" width=\"168\" height=\"48\" rx=\"8\" fill=\"#4ade80\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"156\" cy=\"36\" r=\"14\" fill=\"#facc15\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"174.0\" y1=\"36.0\" x2=\"181.0\" y2=\"36.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"168.7\" y1=\"48.7\" x2=\"173.7\" y2=\"53.7\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"156.0\" y1=\"54.0\" x2=\"156.0\" y2=\"61.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"143.3\" y1=\"48.7\" x2=\"138.3\" y2=\"53.7\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"138.0\" y1=\"36.0\" x2=\"131.0\" y2=\"36.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"143.3\" y1=\"23.3\" x2=\"138.3\" y2=\"18.3\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"156.0\" y1=\"18.0\" x2=\"156.0\" y2=\"11.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"168.7\" y1=\"23.3\" x2=\"173.7\" y2=\"18.3\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Cánh đồng lúa xanh rộng bằng phẳng.",
       "en": "A wide flat green rice plain."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Đồng bằng là vùng đất thấp, rộng và khá bằng phẳng.",
       "en": "A plain is a low, wide, fairly flat land area."
      }
     },
     {
      "text": {
       "vi": "Đại dương",
       "en": "Ocean"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"48\" width=\"168\" height=\"74\" rx=\"10\" fill=\"#0284c7\"/><path d=\"M32,82 Q60,68 88,82 Q116,96 144,82 Q162,72 174,82\" fill=\"none\" stroke=\"#bae6fd\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Mặt biển xanh mênh mông có sóng nhẹ.",
       "en": "Vast blue sea with gentle waves."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Đại dương là vùng nước mặn khổng lồ bao phủ phần lớn Trái Đất.",
       "en": "An ocean is a huge saltwater body covering most of Earth."
      }
     }
    ]
   }
  },
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-height-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp bốn nơi theo độ cao từ thấp nhất đến cao nhất.",
     "en": "Order these four landforms from lowest to highest."
    },
    "explain": {
     "vi": "Từ thấp lên cao: đồng bằng thấp phẳng, đến đồi tròn thoải, đến cao nguyên cao phẳng, cao nhất là núi.",
     "en": "From low to high: flat plain, rounded hill, high flat plateau, and tall peaked mountain."
    },
    "items": [
     {
      "text": {
       "vi": "Đồng bằng ven biển",
       "en": "Coastal plain"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"92\" width=\"168\" height=\"32\" rx=\"6\" fill=\"#4ade80\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"16\" y1=\"120\" x2=\"184\" y2=\"120\" stroke=\"#94a3b8\" stroke-width=\"6\"/></svg>",
      "alt": {
       "vi": "Đồng bằng phẳng sát mực nước biển.",
       "en": "Flat low plain right near sea level."
      }
     },
     {
      "text": {
       "vi": "Đồi thấp đỉnh tròn",
       "en": "Low rounded hill"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M24,118 Q100,46 176,118 Z\" fill=\"#4ade80\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/></svg>",
      "alt": {
       "vi": "Ngọn đồi xanh có đỉnh tròn và sườn thoải.",
       "en": "Green hill with a rounded top and gentle slopes."
      }
     },
     {
      "text": {
       "vi": "Cao nguyên",
       "en": "High plateau"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"24,118 52,44 148,44 176,118\" fill=\"#d97706\" opacity=\"0.7\" stroke=\"#92400e\" stroke-width=\"2.5\"/><line x1=\"52\" y1=\"44\" x2=\"148\" y2=\"44\" stroke=\"#94a3b8\" stroke-width=\"6\"/></svg>",
      "alt": {
       "vi": "Cao nguyên cao có đỉnh phẳng rộng.",
       "en": "Tall plateau with a wide flat summit."
      }
     },
     {
      "text": {
       "vi": "Đỉnh núi cao",
       "en": "Tall mountain peak"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"24,122 100,22 176,122\" fill=\"#64748b\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"82,46 100,22 118,46\" fill=\"#fff\"/></svg>",
      "alt": {
       "vi": "Ngọn núi cao chót vót đỉnh nhọn có mây vờn.",
       "en": "Tall sharp-peaked mountain reaching the clouds."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Đồng bằng là vùng đất thấp và bằng phẳng nhất.",
     "en": "A coastal plain is the lowest and flattest landform."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "explain",
  "prompt": {
   "vi": "Đồng bằng và cao nguyên có điểm nào giống nhau và điểm nào khác nhau?",
   "en": "How are a plain and a plateau alike, and how are they different?"
  },
  "points": [
   {
    "vi": "Giống nhau: cả hai đều có bề mặt đất rộng và khá bằng phẳng.",
    "en": "Alike: both have wide, fairly flat land surfaces."
   },
   {
    "vi": "Khác nhau: đồng bằng nằm thấp, còn cao nguyên nằm trên cao.",
    "en": "Different: a plain is low, while a plateau sits high up."
   }
  ],
  "model": {
   "vi": "Đồng bằng và cao nguyên giống nhau ở chỗ mặt đất đều khá bằng phẳng. Khác nhau là đồng bằng nằm thấp, còn cao nguyên nằm trên cao.",
   "en": "Plains and plateaus are alike because both have fairly flat land. They differ in height: plains are low, while plateaus are high up."
  },
  "explain": {
   "vi": "Để phân biệt các dạng địa hình, con cần nhìn cả hình dáng mặt đất lẫn độ cao của nó.",
   "en": "Telling landforms apart takes checking both surface shape and elevation."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"18\" y=\"148\" width=\"144\" height=\"44\" rx=\"6\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2.5\"/><polygon points=\"236,192 260,68 372,68 386,192\" fill=\"#d97706\" opacity=\"0.7\" stroke=\"#92400e\" stroke-width=\"2.5\"/><line x1=\"260\" y1=\"68\" x2=\"372\" y2=\"68\" stroke=\"#16a34a\" stroke-width=\"7\"/><circle cx=\"200\" cy=\"110\" r=\"24\" fill=\"#ea580c\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Đồng bằng thấp xanh bên trái và cao nguyên cao phẳng bên phải.",
    "en": "Low green plain on the left and high flat plateau on the right with a question mark between."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-landforms", [
 {
  "q": "c-flat",
  "img": "high-flat-plateau",
  "h": 225,
  "alt": {
   "vi": "Một vùng đất rộng nhô cao với sườn dốc và bề mặt phía trên khá bằng phẳng.",
   "en": "A broad flat-topped highland plateau rising high with steep slopes above a lower green valley."
  }
 },
 {
  "at": "steps.why.blocks.0.items.1",
  "img": "tall-steep-mountain",
  "h": 225,
  "alt": {
   "vi": "Một ngọn núi cao sườn dốc và đỉnh nhọn vươn lên nền trời xanh có mây trắng.",
   "en": "A tall rocky green mountain with steep slopes and a sharp peak under a bright blue sky."
  }
 },
 {
  "at": "steps.why.blocks.0.items.2",
  "img": "rounded-green-hill",
  "h": 225,
  "alt": {
   "vi": "Một ngọn đồi xanh thấp có sườn thoải và đỉnh tròn mềm mại dưới trời nắng.",
   "en": "A gentle low green hill with smooth rounded slopes and a rounded top under a sunny sky."
  }
 },
 {
  "at": "steps.why.blocks.0.items.3",
  "img": "plain-and-plateau",
  "h": 225,
  "alt": {
   "vi": "Vùng đồng bằng xanh phẳng rộng ở phía trước, xa hơn là một cao nguyên mặt phẳng nhô cao.",
   "en": "A wide flat green lowland plain in front of a tall flat-topped plateau rising steeply behind it."
  }
 },
 {
  "at": "steps.why.blocks.3.items.1",
  "img": "calm-blue-lake",
  "h": 225,
  "alt": {
   "vi": "Một mặt hồ nước xanh phẳng lặng được bao quanh hoàn toàn bởi bờ đất cỏ xanh và hàng cây.",
   "en": "A calm blue lake completely surrounded by green grassy banks and leafy trees."
  }
 },
 {
  "at": "steps.why.blocks.3.items.2",
  "img": "coastline-wide-sea",
  "h": 225,
  "alt": {
   "vi": "Bờ cát tiếp giáp với vùng biển xanh rộng mở trải dài tới chân trời dưới nắng sáng.",
   "en": "A sandy coastline meeting a wide sparkling blue sea stretching out to the open horizon."
  }
 },
 {
  "at": "steps.practice.questions.p-hill.figure",
  "img": "hill-quiz-scene",
  "h": 225,
  "alt": {
   "vi": "Một ngọn đồi xanh thấp có sườn thoải và đỉnh tròn nằm giữa vùng quê nắng sáng.",
   "en": "A single low grassy hill with gentle slopes and a rounded top in a sunny rural landscape."
  }
 },
 {
  "at": "steps.apply.questions.a-lake.figure",
  "img": "park-lake-scene",
  "h": 225,
  "alt": {
   "vi": "Một hồ nước xanh yên ả nằm gọn trong công viên có thảm cỏ xanh và hàng cây bao quanh.",
   "en": "A calm blue lake completely surrounded by green grass, footpaths, and shady trees in a sunny park."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
