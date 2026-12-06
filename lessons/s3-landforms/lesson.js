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
    id: 's3-landforms', version: 3, minutes: 20,
    summary: q('Cùng nhìn Trái Đất từ xa, rồi tìm núi, đồi, đồng bằng, cao nguyên, sông, hồ và biển.', 'Look at Earth from far away, then find mountains, hills, plains, plateaus, rivers, lakes, and seas.'),
    terms: [
      q('châu lục', 'continent'), q('đại dương', 'ocean'), q('núi', 'mountain'), q('đồi', 'hill'),
      q('đồng bằng', 'plain'), q('cao nguyên', 'plateau'), q('sông', 'river'), q('hồ', 'lake'), q('biển', 'sea')
    ],
    videos: [
      search('vi', q('Bề mặt Trái Đất lớp 3', 'Earth’s surface in Vietnamese'), 'Kết nối tri thức TNXH 3 Bài 28 Bề mặt Trái Đất'),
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
