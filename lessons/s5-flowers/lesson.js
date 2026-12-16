(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var D = KL.widgets['s5-flowers/pollen-lab'].model.draw;
  var GREEN = '#3f6212', GOLD = '#92400e', INK = '#1e293b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, color) { return S.t(x, y, vi, en, { size: 22, weight: 800, fill: color || INK }); }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function picture(card) { return { svg: card.svg, alt: card.alt }; }
  function cardText(card, text) { return art(card.svg, card.alt, text); }

  var flower = art(S.card(
    D.flower(197, 105, 1.35) +
    '<path d="M131 84 H152 M213 61 H266" stroke="#64748b" stroke-width="3" stroke-dasharray="5 5"/>' +
    label(78, 88, 'Nhị', 'Stamen', GOLD) + label(316, 66, 'Nhuỵ', 'Pistil', GREEN), 228),
  q('Mô hình một hoa có hai nhị vàng ở hai bên và một nhuỵ xanh ở giữa.', 'A model flower has two yellow stamens at the sides and one green pistil in the middle.'),
  q('Hoa là cơ quan sinh sản của cây có hoa.', 'Flowers are the parts that help flowering plants reproduce.'));

  var stamen = art(S.card(
    D.flower(154, 107, 1.22, { kind: 'male' }) +
    '<path d="M194 87 H247" stroke="#92400e" stroke-width="3" stroke-dasharray="5 5"/>' +
    label(310, 88, 'Bao phấn', 'Anther', GOLD)),
  q('Đường nối chỉ bao phấn màu vàng ở đầu nhị.', 'The dotted line points to a yellow anther at the tip of a stamen.'),
  q('Bao phấn ở đầu nhị chứa hạt phấn.', 'The anther at the top of a stamen holds pollen.'));

  var pistil = art(S.card(
    D.flower(146, 106, 1.25, { kind: 'female' }) +
    '<path d="M163 65 H246 M169 138 H246" stroke="#3f6212" stroke-width="3" stroke-dasharray="5 5"/>' +
    label(308, 71, 'Đầu nhuỵ', 'Stigma', GREEN) + label(307, 145, 'Bầu nhuỵ', 'Ovary', GREEN)),
  q('Đầu nhuỵ ở trên. Vòi nhuỵ nối xuống bầu nhuỵ. Ba chấm trong bầu là ba noãn.', 'The stigma sits on top. The style leads down to the ovary. The three dots in the ovary are three ovules.'),
  q('Đầu nhuỵ nhận phấn. Bầu nhuỵ chứa noãn.', 'The stigma receives pollen. The ovary holds ovules.'));

  var separate = art(S.card(
    D.flower(96, 90, 1, { kind: 'male' }) + D.flower(303, 90, 1, { kind: 'female' }) +
    label(96, 196, 'Hoa đực', 'Male flower', GOLD) + label(303, 196, 'Hoa cái', 'Female flower', GREEN), 232),
  q('Hai hoa đơn tính. Hoa đực chỉ có nhị. Hoa cái chỉ có nhuỵ.', 'Two flowers with separate roles. The male flower has stamens. The female flower has a pistil.'),
  q('Hoa đơn tính có nhị hoặc nhuỵ. Hoa lưỡng tính có cả hai.', 'A unisexual flower has either stamens or a pistil. A bisexual flower has both.'));

  var flight = art(S.card(
    D.flower(72, 113, .87) + D.bee(200, 62, .90, true) + D.flower(325, 113, .87, { stage: 'stigma' }) +
    S.arrow(230, 68, 288, 76, '#64748b', 4) + label(200, 190, 'Thụ phấn', 'Pollination', GOLD), 225),
  q('Một con ong mang hạt phấn từ nhị hoa thứ nhất đến đầu nhuỵ hoa cùng loài.', 'A bee carries pollen from the stamen of one flower to the stigma of another flower of the same species.'),
  q('Hạt phấn đến đầu nhuỵ. Đó là thụ phấn.', 'Pollen reaches the stigma. This is pollination.'));

  var fertilised = art(S.card(
    D.flower(154, 103, 1.28, { stage: 'fertilised' }) +
    '<path d="M156 97 H250 M176 136 H250" stroke="#64748b" stroke-width="3" stroke-dasharray="5 5"/>' +
    label(309, 91, 'Ống phấn', 'Pollen tube', GOLD) + label(309, 149, 'Noãn', 'Ovule', GREEN)),
  q('Từ hạt phấn trên đầu nhuỵ, ống phấn đi xuống bầu nhuỵ và đến một noãn.', 'A pollen tube grows from the pollen on the stigma down into the ovary to one ovule.'),
  q('Tế bào đực kết hợp với tế bào trứng. Đó là thụ tinh.', 'A male cell joins an egg cell. This is fertilisation.'));

  var ripe = art(S.card(
    D.fruit(200, 113, 1.4) +
    '<path d="M144 137 H113 M230 127 H277" stroke="#92400e" stroke-width="3" stroke-dasharray="5 5"/>' +
    label(68, 142, 'Quả', 'Fruit', GOLD) + label(324, 133, 'Hạt', 'Seed', GOLD)),
  q('Quả cắt ngang có ba hạt màu nâu bên trong.', 'A cut-open fruit has three brown seeds inside.'),
  q('Bầu nhuỵ lớn thành quả. Noãn đã thụ tinh phát triển thành hạt.', 'The ovary grows into fruit. Fertilised ovules develop into seeds.'));

  var map = S.card(
    D.flower(91, 62, .78) + D.bee(302, 62, .95, true) +
    S.arrow(149, 65, 250, 65, '#64748b', 4) +
    label(90, 152, 'Hoa', 'Flower', GREEN) + label(310, 152, 'Thụ phấn', 'Pollination', GOLD) +
    S.arrow(307, 187, 307, 225, '#64748b', 4) +
    D.flower(301, 273, .70, { stage: 'fertilised' }) + D.fruit(91, 281, .89) +
    S.arrow(251, 277, 145, 277, '#64748b', 4) +
    label(91, 359, 'Quả và hạt', 'Fruit and seeds', GOLD) + label(302, 359, 'Thụ tinh', 'Fertilisation', GREEN), 393);

  function choice(text, feedback, correct) { return { text: text, feedback: feedback, correct: !!correct }; }
  function question(id, kind, prompt, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
  }
  function review(id, front, back) { return { id: id, front: front, back: back }; }
  function search(lang, title, term) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term) };
  }

  KL.registerLesson({
    id: 's5-flowers', version: 5, minutes: 20,
    summary: q('Con theo dấu hạt phấn từ hoa này đến hoa khác, rồi xem hoa tạo quả và hạt thế nào.', 'Follow pollen from flower to flower, then find out how fruits and seeds grow.'),
    terms: [
      q('nhị hoa', 'stamen'), q('nhuỵ hoa', 'pistil'), q('bao phấn', 'anther'), q('đầu nhuỵ', 'stigma'),
      q('bầu nhuỵ', 'ovary'), q('noãn', 'ovule'), q('thụ phấn', 'pollination'), q('thụ tinh', 'fertilisation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hoạt Hình Khám Phá Khoa Học Cùng Dr.Binocs', verified: '2026-12-16',
        title: { vi: 'Hoạt hình theo dấu hạt phấn từ nhị sang đầu nhụy hoa', en: 'Animation tracing pollen from stamen to flower pistil' },
        url: 'https://www.youtube.com/watch?v=BCgt_jZ-vJw' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết nhị, nhụy và các bộ phận sinh sản của hoa', en: 'Identifying stamens, pistils, and flower parts' },
        url: 'https://www.youtube.com/watch?v=aizYjRsfYhQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quá trình thụ phấn, thụ tinh và tạo thành quả, hạt', en: 'Pollination, fertilization, and fruit-seed formation' },
        url: 'https://www.youtube.com/watch?v=xOjP-wefAew' },
      search('en', q('Ong, hạt phấn và hạt cây', 'Bees, pollen and seeds'), 'flowering plants reproduction pollination seeds children')
    ],
    steps: {
      hook: {
        scenario: q('Ong ghé hoa lấy mật rồi bay sang một hoa cùng loài.', 'A bee takes nectar from a flower and flies to another flower of the same kind.'),
        figure: picture(flower),
        prompt: q('Ong có thể vô tình mang gì sang hoa kia?', 'What might the bee carry to the next flower by accident?'),
        options: [{ text: q('Hạt phấn', 'Pollen') }, { text: q('Noãn', 'Ovules') }, { text: q('Mảnh vỏ quả', 'Pieces of fruit skin') }],
        answer: 0,
        reveal: q('Hạt phấn có thể bám vào ong. Khi ong ghé hoa khác, hạt phấn có thể rơi lên đầu nhuỵ.', 'Pollen can stick to the bee. When it visits another flower, some pollen may land on the stigma.')
      },
      explore: {
        widget: 's5-flowers/pollen-lab',
        intro: q('Con giúp ong mang hạt phấn. Sau đó xem điều gì xảy ra bên trong hoa.', 'Help the bee carry pollen. Then see what happens inside the flower.'),
        tasks: [
          { id: 'bee', auto: true, text: q('Chọn chỗ có hạt phấn để ong chạm vào.', 'Choose the part that has pollen for the bee to touch.') },
          { id: 'stigma', auto: true, text: q('Chọn nơi hạt phấn cần đến ở hoa kia.', 'Choose where the pollen needs to land on the next flower.') },
          { id: 'fertilised', auto: true, text: q('Xem thụ tinh. Ống phấn đi đến đâu?', 'See fertilisation. Where does the pollen tube go?') },
          { id: 'fruit', auto: true, text: q('Xem quả và hạt. Noãn lớn thành gì?', 'See the fruit and seeds. What do the ovules grow into?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Nhìn kỹ bông hoa', 'Look closely at a flower'), items: [flower, stamen, pistil, separate] },
        { type: 'callout', kind: 'myth', text: q('“Hoa nào cũng có cả nhị và nhuỵ.” Hoa đực của cây bí chỉ có nhị. Hoa cái chỉ có nhuỵ.', '“All flowers have both stamens and a pistil.” A male pumpkin flower has stamens. A female flower has a pistil.') },
        { type: 'check', question: question('c-pollen', 'explain', q('Trong hoa, bộ phận nào chứa hạt phấn?', 'Which part of a flower holds pollen?'), [
          choice(q('Cánh hoa', 'Petal'), q('Cánh hoa có thể thu hút ong. Hạt phấn nằm trong bao phấn.', 'Petals can attract bees. The anther holds pollen.')),
          choice(q('Bao phấn', 'Anther'), q('Bao phấn nằm ở đầu nhị.', 'The anther is at the top of a stamen.'), true),
          choice(q('Bầu nhuỵ', 'Ovary'), q('Bầu nhuỵ chứa noãn, ở gốc nhuỵ.', 'The ovary at the base of the pistil contains ovules.'))
        ], q('Tìm bao phấn ở đầu nhị hoa.', 'Look for the anther at the top of a stamen.')) },
        { type: 'chain', title: q('Từ hạt phấn đến quả', 'From pollen to fruit'), items: [flight, fertilised, ripe] },
        { type: 'callout', kind: 'myth', text: q('“Hạt phấn chạm đầu nhuỵ là thụ tinh.” Đó là thụ phấn. Thụ tinh xảy ra bên trong noãn.', '“When pollen lands on the stigma, fertilisation happens.” That landing is pollination. Fertilisation happens inside an ovule.') },
        { type: 'callout', kind: 'real', text: q('Ngoài ong, bướm hoặc gió cũng có thể chuyển hạt phấn. Hạt phấn có thể đến nhuỵ ngay trong cùng một hoa.', 'Butterflies and wind can also carry pollen. Pollen may reach the stigma of the same flower.') },
        { type: 'callout', kind: 'model', text: q('Hình phóng to hạt phấn và noãn. Hình chỉ vẽ một ống phấn. Ba hạt đến từ ba noãn đã thụ tinh.', 'The pictures enlarge pollen and ovules. The diagram shows one pollen tube. Three fertilised ovules produce the three seeds.') }
      ] },
      summary: {
        figure: { svg: map, alt: q('Từ hoa, ong mang hạt phấn đến đầu nhuỵ. Sau thụ tinh, quả và hạt phát triển.', 'A bee takes pollen from a flower to a stigma. After fertilisation, fruit and seeds develop.') },
        keyPoints: [
          cardText(stamen, q('Nhị tạo hạt phấn.', 'Stamens make pollen.')),
          cardText(flight, q('Đầu nhuỵ nhận hạt phấn.', 'The stigma receives pollen.')),
          cardText(fertilised, q('Thụ tinh xảy ra trong noãn.', 'Fertilisation happens inside the ovule.')),
          cardText(ripe, q('Bầu thành quả, noãn thành hạt.', 'The ovary becomes fruit. Ovules become seeds.'))
        ]
      ,
        links: [{"lesson":"s3-plant-parts","note":{"vi":"Ở lớp 3 con đã biết hoa là bộ phận tạo quả và hạt; bài này giải thích quá trình thụ phấn và thụ tinh.","en":"Grade 3 showed that flowers make fruit and seeds; here you see pollination and fertilisation."}},{"lesson":"b7-reproduction","note":{"vi":"Lên Sinh học 7 con sẽ so sánh sinh sản hữu tính ở thực vật có hoa với sinh sản vô tính.","en":"In Grade 7 biology you will compare sexual reproduction in flowering plants with asexual propagation."}}]
      },
      practice: { questions: [
        question('p-stage', 'find-error', q('Mai nói hạt phấn tới đầu nhuỵ là thụ tinh. Con sửa lại thế nào?', 'Mai calls pollen landing on the stigma fertilisation. What is the right word?'), [
          choice(q('Đó là lúc quả lớn', 'That is fruit starting to grow'), q('Quả chỉ lớn lên ở bước sau đó.', 'Fruit grows later in this life cycle.')),
          choice(q('Đó là lúc hạt nảy mầm', 'That is a seed starting to grow'), q('Lúc này chưa có hạt để nảy mầm.', 'There are no seeds yet.')),
          choice(q('Đó là thụ phấn', 'That is pollination'), q('Hạt phấn tới đầu nhuỵ là thụ phấn.', 'Pollination is pollen reaching the stigma.'), true)
        ], q('Thụ phấn xảy ra trước thụ tinh.', 'Pollination comes before fertilisation.')),
        question('p-petal', 'what-if', q('Ong làm rơi hạt phấn lên cánh hoa. Hạt phấn ấy còn cần tới đâu?', 'A bee leaves pollen on a petal. Where does it still need to go?'), [
          choice(q('Lá ở gần hoa', 'A leaf near the flower'), q('Lá không nhận phấn để sinh sản.', 'Leaves do not receive pollen for reproduction.')),
          choice(q('Đầu nhuỵ', 'The stigma'), q('Hoa được thụ phấn khi hạt phấn đến đầu nhuỵ.', 'A flower is pollinated when pollen reaches its stigma.'), true),
          choice(q('Gốc của cánh hoa', 'The base of the petal'), q('Cánh hoa không phải chỗ nhận hạt phấn.', 'Petals are not where pollen needs to land.'))
        ], q('Đầu nhuỵ là nơi nhận hạt phấn.', 'The stigma is the part that receives pollen.')),
        question('p-seed', 'explain', q('Sau thụ tinh, noãn phát triển thành gì?', 'After fertilisation, what does an ovule grow into?'), [
          choice(q('Hạt', 'A seed'), q('Noãn đã thụ tinh phát triển thành hạt.', 'A fertilised ovule develops into a seed.'), true),
          choice(q('Vỏ quả', 'The fruit skin'), q('Bầu nhuỵ phát triển thành quả. Noãn nằm bên trong.', 'The ovary becomes the fruit. The ovules are inside it.')),
          choice(q('Hạt phấn', 'A grain of pollen'), q('Hạt phấn do nhị tạo ra trước khi thụ phấn.', 'Stamens make pollen before pollination.'))
        ], q('Noãn thành hạt, còn bầu nhuỵ lớn thành quả.', 'The ovule becomes a seed. The ovary grows into the fruit.')),
        question('p-both', 'explain', q('Hoa có cả nhị và nhuỵ gọi là hoa gì?', 'What do we call a flower with both stamens and a pistil?'), [
          choice(q('Hoa đực của cây', 'A male flower'), q('Hoa đực chỉ có nhị hoạt động.', 'A male flower has working stamens only.')),
          choice(q('Hoa cái của cây', 'A female flower'), q('Hoa cái chỉ có nhuỵ hoạt động.', 'A female flower has a working pistil only.')),
          choice(q('Hoa lưỡng tính', 'A bisexual flower'), q('Hoa lưỡng tính có cả nhị và nhuỵ.', 'A bisexual flower has both stamens and a pistil.'), true)
        ], q('Con nhìn xem hoa có một hay cả hai bộ phận sinh sản.', 'Look for one or both kinds of reproductive parts.'))
      ] },
      apply: {
        intro: q('Con theo dấu hạt phấn và quả trong vườn.', 'Follow pollen and fruit in a garden.'),
        questions: [
          Object.assign(question('a-pumpkin', 'real-world', q('Ong ghé hoa bí đực rồi sang hoa bí cái. Ong có thể mang theo gì?', 'A bee visits a male pumpkin flower, then a female one. What can the bee carry between them?'), [
            choice(q('Noãn của hoa', 'The flower’s ovules'), q('Noãn ở trong bầu nhuỵ hoa cái.', 'Ovules are inside the ovary of the female flower.')),
            choice(q('Hạt phấn', 'Pollen'), q('Hạt phấn có thể bám vào ong rồi rơi lên đầu nhuỵ.', 'Pollen can stick to the bee and later land on the stigma.'), true),
            choice(q('Hạt đã nảy mầm', 'A seed that has sprouted'), q('Hạt phát triển sau thụ tinh, trong quả.', 'Seeds develop in the fruit after fertilisation.'))
          ], q('Ong có thể đưa phấn từ hoa đực tới hoa cái cùng loài.', 'A bee can transfer pollen from a male flower to a female flower of the same kind.')), { kind: 'connect', figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối các bộ phận hoa lớp 3 với sự thụ phấn nhờ côn trùng lớp 5\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Hoa bí đực (nhị)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Male pumpkin flower (stamen)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Hạt phấn bám vào thân ong</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Pollen sticks to the bee</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Ong tìm mật ghé qua hoa đực</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Bee picks up pollen grains</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Hoa bí cái (nhuỵ)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Female flower (pistil)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Thụ phấn → kết quả bí</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">Pollination → pumpkins form</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Hạt phấn chuyển sang đầu nhuỵ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Pollen lands on stigma → fruit</text></g></svg>", alt: {"vi":"Ong bay từ hoa bí đực sang hoa bí cái giúp chuyển hạt phấn từ nhị sang nhuỵ để thụ phấn tạo quả.","en":"A bee flying from a male to a female pumpkin flower carries pollen to the pistil for pollination."} } }),
          question('a-fruit', 'real-world', q('Quả bí non lớn lên từ bộ phận nào của hoa cái?', 'Which part of the female flower grows into a small pumpkin?'), [
            choice(q('Cánh hoa đã héo', 'The wilted petals'), q('Cánh hoa héo dần khi quả lớn.', 'Petals wilt as the fruit grows.')),
            choice(q('Đầu nhuỵ nhận phấn', 'The stigma that receives pollen'), q('Đầu nhuỵ nhận hạt phấn. Quả lớn lên ở gốc nhuỵ.', 'The stigma receives pollen. The fruit grows at the base of the pistil.')),
            choice(q('Bầu nhuỵ', 'The ovary'), q('Bầu nhuỵ ở gốc nhuỵ sẽ lớn thành quả.', 'The ovary at the base of the pistil grows into the fruit.'), true)
          ], q('Bầu nhuỵ phát triển thành quả.', 'The ovary develops into the fruit.'))
        ],
        mission: q('Con xem ảnh một bông hoa trên cây. Thử chỉ chỗ có nhị, nhuỵ mà con nhìn rõ.', 'Look at a photo of a flower on a plant. Point out any stamens and pistils you can see.')
      },
      review: { cards: [
        review('pollen', q('Nhị tạo gì?', 'What do stamens make?'), q('Bao phấn ở đầu nhị tạo hạt phấn.', 'The anther at the top of a stamen makes pollen.')),
        review('stigma', q('Đầu nhuỵ làm gì?', 'What does the stigma do?'), q('Đầu nhuỵ nhận hạt phấn.', 'The stigma receives pollen.')),
        review('pollination', q('Thụ phấn xảy ra lúc nào?', 'When does pollination happen?'), q('Khi hạt phấn đến đầu nhuỵ.', 'When pollen reaches the stigma.')),
        review('fertilised', q('Thụ tinh diễn ra ở đâu?', 'Where does fertilisation happen?'), q('Tế bào đực kết hợp với tế bào trứng trong noãn.', 'A male cell joins an egg cell inside the ovule.')),
        review('fruit', q('Bầu nhuỵ phát triển thành gì?', 'What does the ovary grow into?'), q('Bầu nhuỵ lớn lên thành quả.', 'The ovary grows into fruit.')),
        review('seed', q('Noãn đã thụ tinh phát triển thành gì?', 'What does a fertilised ovule grow into?'), q('Noãn đã thụ tinh phát triển thành hạt.', 'A fertilised ovule grows into a seed.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s5-flowers", [
 {
  "q": "c-pollen",
  "img": "hibiscus-stamens-and-pistil",
  "h": 225,
  "alt": {
   "vi": "Cận cảnh một bông hoa dâm bụt đỏ nở rộng trong vườn nắng, thấy rõ cánh hoa, các nhị mảnh và nhuỵ ở giữa.",
   "en": "A close view of a single blooming bright red hibiscus flower showing its open petals, stamens, and central pistil."
  }
 },
 {
  "q": "p-stage",
  "img": "honeybee-on-yellow-flower",
  "h": 225,
  "alt": {
   "vi": "Một con ong mật nhỏ đậu trên bông hoa màu vàng rực dưới nắng, thân ong dính các hạt phấn vàng nhỏ.",
   "en": "A small honeybee perched on a bright yellow garden flower with tiny golden pollen grains on its fuzzy body."
  }
 },
 {
  "q": "p-petal",
  "img": "pollen-specks-pink-petal",
  "h": 225,
  "alt": {
   "vi": "Cận cảnh một bông hoa màu hồng nở tươi, có vài chấm hạt phấn vàng nhỏ rơi trên một cánh hoa hồng.",
   "en": "A close view of a blooming pink garden flower with tiny yellow pollen specks resting on one pink petal."
  }
 },
 {
  "q": "p-seed",
  "img": "closed-green-bean-pod",
  "h": 225,
  "alt": {
   "vi": "Một quả đậu xanh tươi đóng kín treo trên dây lá xanh ngoài vườn nắng buổi sáng.",
   "en": "A single fresh closed green bean pod hanging on a leafy garden vine in morning sunlight."
  }
 },
 {
  "q": "p-both",
  "img": "blooming-white-lily-flower",
  "h": 225,
  "alt": {
   "vi": "Một bông hoa loa kèn trắng nở rộng ngoài vườn nắng, thấy rõ cả nhị đầu vàng và nhuỵ xanh ở giữa.",
   "en": "A single blooming white lily flower clearly displaying both its yellow-tipped stamens and green central pistil inside open petals."
  }
 },
 {
  "q": "a-fruit",
  "img": "baby-pumpkin-fading-blossom",
  "h": 225,
  "alt": {
   "vi": "Một quả bí ngô non tròn nhỏ màu xanh mọc trên dây bí, ở đầu quả vẫn còn bông hoa bí vàng hơi héo.",
   "en": "A tiny round green baby pumpkin growing on a leafy vine with a fading yellow blossom attached at its tip."
  }
 },
 {
  "at": "steps.why.blocks.3.items.0",
  "img": "bee-flying-between-flowers",
  "h": 225,
  "alt": {
   "vi": "Một con ong mật dính phấn vàng trên chân bay từ bông hoa vàng thứ nhất sang bông hoa vàng cùng loài thứ hai.",
   "en": "A honeybee with golden pollen on its legs flying from one blooming yellow flower toward a second identical yellow flower."
  }
 },
 {
  "at": "steps.why.blocks.3.items.2",
  "img": "sliced-fruit-three-seeds",
  "h": 400,
  "alt": {
   "vi": "Một nửa quả tươi cắt ngang đặt trên đĩa sứ trắng, lộ rõ ba hạt màu nâu mịn nằm bên trong ruột quả.",
   "en": "A fresh halved fruit lying cut-side up on a white plate clearly showing three smooth brown seeds inside."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
