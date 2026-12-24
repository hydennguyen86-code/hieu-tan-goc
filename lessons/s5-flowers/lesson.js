/* Nguồn tham khảo: Chương trình GDPT 2018 môn Khoa học lớp 5 (sự sinh sản của thực vật có hoa). */
/* Nguồn thêm: hoa bí có hoa đực, hoa cái riêng; phấn không bay theo gió mà thường nhờ ong mang: https://pubs.nmsu.edu/_h/H231/ (đọc 24/12/2026). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var D = KL.widgets['s5-flowers/pollen-lab'].model.draw;
  var GREEN = '#3f6212', GOLD = '#92400e', INK = '#1e293b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, color) { return S.t(x, y, vi, en, { size: 23, weight: 800, fill: color || INK }); }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function picture(card) { return { svg: card.svg, alt: card.alt }; }
  function cardText(card, text) { return art(card.svg, card.alt, text); }

  var flower = art(S.card(
    D.flower(197, 105, 1.35) +
    '<path d="M131 84 H152 M213 61 H266" stroke="#64748b" stroke-width="3" stroke-dasharray="5 5"/>' +
    label(78, 88, 'Nhị', 'Stamen', GOLD) + label(316, 66, 'Nhuỵ', 'Pistil', GREEN), 228),
  q('Mô hình một hoa có hai nhị vàng ở hai bên và một nhuỵ xanh ở giữa.', 'A model flower has two yellow stamens at the sides and one green pistil in the middle.'),
  q('Hoa là cơ quan sinh sản của cây có hoa.', 'Flowers are the parts that help flowering plants reproduce.'));

  function pointer(d, color) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="3" stroke-dasharray="5 5"/>'; }

  var stamen = art(S.card(
    D.flower(154, 107, 1.22, { kind: 'male' }) +
    pointer('M196 88 L250 80', '#92400e') + pointer('M178 114 L258 136', '#92400e') +
    label(310, 84, 'Bao phấn', 'Anther', GOLD) + label(310, 146, 'Chỉ nhị', 'Filament', GOLD)),
  q('Mỗi nhị có một chỉ nhị mảnh, trên đầu là bao phấn màu vàng.', 'Each stamen has a thin filament with a yellow anther on top.'),
  q('Nhị gồm chỉ nhị và bao phấn. Bao phấn chứa hạt phấn.', 'A stamen has a filament and an anther. The anther holds pollen.'));

  var pistil = art(S.card(
    D.flower(146, 106, 1.25, { kind: 'female' }) +
    pointer('M161 66 L250 42', '#3f6212') + pointer('M152 96 H248', '#3f6212') + pointer('M168 134 L248 146', '#3f6212') + pointer('M157 140 L272 198', '#3f6212') +
    label(308, 48, 'Đầu nhuỵ', 'Stigma', GREEN) + label(308, 100, 'Vòi nhuỵ', 'Style', GREEN) + label(308, 152, 'Bầu nhuỵ', 'Ovary', GREEN) + label(308, 204, 'Noãn', 'Ovule', GREEN), 240),
  q('Đầu nhuỵ ở trên. Vòi nhuỵ nối xuống bầu nhuỵ. Ba chấm trong bầu là ba noãn.', 'The stigma sits on top. The style leads down to the ovary. The three dots in the ovary are three ovules.'),
  q('Nhuỵ gồm đầu nhuỵ, vòi nhuỵ và bầu nhuỵ chứa noãn.', 'A pistil has a stigma, a style and an ovary with ovules.'));

  var separate = art(S.card(
    D.flower(96, 90, 1, { kind: 'male' }) + D.flower(303, 90, 1, { kind: 'female' }) +
    label(96, 196, 'Hoa đực', 'Male flower', GOLD) + label(303, 196, 'Hoa cái', 'Female flower', GREEN), 236),
  q('Hai hoa đơn tính. Hoa đực chỉ có nhị. Hoa cái chỉ có nhuỵ.', 'Two flowers with separate roles. The male flower has stamens. The female flower has a pistil.'),
  q('Hoa đơn tính có nhị hoặc nhuỵ. Hoa lưỡng tính có cả hai.', 'A unisexual flower has either stamens or a pistil. A bisexual flower has both.'));

  var flight = art(S.card(
    D.flower(72, 113, .87) + D.bee(200, 62, .90, true) + D.flower(325, 113, .87, { stage: 'stigma' }) +
    S.arrow(230, 68, 288, 76, '#64748b', 4) + label(200, 190, 'Thụ phấn', 'Pollination', GOLD), 228),
  q('Một con ong mang hạt phấn từ nhị hoa thứ nhất đến đầu nhuỵ hoa cùng loài.', 'A bee carries pollen from the stamen of one flower to the stigma of another flower of the same species.'),
  q('Hạt phấn bám lên đầu nhuỵ gọi là sự thụ phấn.', 'Pollen landing on the stigma is called pollination.'));

  var fertilised = art(S.card(
    D.flower(154, 103, 1.28, { stage: 'fertilised' }) +
    '<path d="M158 97 H248 M167 136 H270" stroke="#64748b" stroke-width="3" stroke-dasharray="5 5"/>' +
    label(309, 91, 'Ống phấn', 'Pollen tube', GOLD) + label(309, 149, 'Noãn', 'Ovule', GREEN)),
  q('Từ hạt phấn trên đầu nhuỵ, ống phấn đi xuống bầu nhuỵ và đến một noãn.', 'A pollen tube grows from the pollen on the stigma down into the ovary to one ovule.'),
  q('Tế bào đực gặp tế bào trứng trong noãn là thụ tinh.', 'A male cell joining an egg cell inside an ovule is fertilisation.'));

  var ripe = art(S.card(
    D.fruit(200, 113, 1.4) +
    '<path d="M144 137 H113 M230 127 H277" stroke="#92400e" stroke-width="3" stroke-dasharray="5 5"/>' +
    label(68, 142, 'Quả', 'Fruit', GOLD) + label(324, 133, 'Hạt', 'Seed', GOLD)),
  q('Quả cắt ngang có ba hạt màu nâu bên trong.', 'A cut-open fruit has three brown seeds inside.'),
  q('Bầu nhuỵ lớn thành quả. Noãn đã thụ tinh phát triển thành hạt.', 'The ovary grows into fruit. Fertilised ovules develop into seeds.'));

  var pumpkinBag = S.card(
    D.pumpkinFlower(94, 108, 1, { kind: 'male' }) + D.pumpkinFlower(300, 108, 1, { kind: 'female', whole: true }) +
    '<path d="M234 16 L242 8 L252 16 L262 8 L272 16 L282 8 L292 16 L302 8 L312 16 L322 8 L332 16 L342 8 L352 16 L366 16 V170 Q300 186 234 170Z" fill="#e7d3ad" fill-opacity="0.45" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M240 174 Q300 190 360 174" fill="none" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>' +
    label(94, 224, 'Hoa bí đực', 'Male flower', GOLD) + label(300, 224, 'Hoa cái bọc túi', 'Bagged female', GREEN), 264);

  /* The young pumpkin: its stalk is on the left, the wilted flower at the other end */
  var youngPumpkin = S.card(
    '<path d="M14 178 Q110 170 200 178 Q290 186 386 176" fill="none" stroke="#3f6212" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M176 176 C130 172 128 124 158 122 C166 104 194 108 196 124 C220 130 216 170 176 176Z" fill="#65a30d" stroke="#3f6212" stroke-width="2.5"/><path d="M176 176 L176 130" stroke="#3f6212" stroke-width="2.5"/>' +
    '<path d="M70 174 C72 120 62 84 84 66" fill="none" stroke="#3f6212" stroke-width="5" stroke-linecap="round"/>' +
    '<g data-part="wilted-male" fill="#d6a843" stroke="#854d0e" stroke-width="2.5" stroke-linejoin="round"><path d="M84 66 C104 62 124 84 116 108 C108 100 104 112 98 104 C94 114 88 100 82 104 C86 90 78 78 84 66Z"/><path d="M90 72 Q102 84 104 100" fill="none"/></g>' +
    '<path data-part="stalk" d="M232 176 C230 146 236 122 262 112" fill="none" stroke="#3f6212" stroke-width="8" stroke-linecap="round"/>' +
    '<ellipse data-part="young-fruit" cx="300" cy="104" rx="44" ry="38" fill="#84cc16" stroke="#3f6212" stroke-width="3"/>' +
    '<path d="M258 104 Q300 76 342 104 M258 104 Q300 132 342 104 M257 104 H343" fill="none" stroke="#4d7c0f" stroke-width="2.5"/>' +
    '<g data-part="wilted-female" fill="#d6a843" stroke="#854d0e" stroke-width="2.5" stroke-linejoin="round"><path d="M342 104 C352 84 370 84 380 90 C374 96 382 102 376 106 C382 114 372 118 374 124 C358 126 350 118 342 104Z"/><path d="M348 104 Q360 100 368 104" fill="none"/></g>' +
    label(92, 214, 'Hoa đực', 'Male flower', GOLD) + label(292, 214, 'Quả bí non', 'Baby pumpkin', GREEN), 254);

  var map = S.card(
    D.flower(91, 62, .78) + D.bee(302, 62, .95, true) +
    S.arrow(149, 65, 250, 65, '#64748b', 4) +
    label(90, 152, 'Hoa', 'Flower', GREEN) + label(310, 152, 'Thụ phấn', 'Pollination', GOLD) +
    S.arrow(307, 187, 307, 225, '#64748b', 4) +
    D.flower(301, 273, .70, { stage: 'fertilised' }) + D.fruit(91, 281, .89) +
    S.arrow(251, 277, 145, 277, '#64748b', 4) +
    label(91, 359, 'Quả và hạt', 'Fruit and seeds', GOLD) + label(302, 359, 'Thụ tinh', 'Fertilisation', GREEN), 398);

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
    id: 's5-flowers', version: 6, minutes: 20,
    summary: q('Con theo dấu hạt phấn từ hoa này đến hoa khác, rồi xem hoa tạo quả và hạt thế nào.', 'Follow pollen from flower to flower, then find out how fruits and seeds grow.'),
    terms: [
      q('nhị hoa', 'stamen'), q('nhuỵ hoa', 'pistil'), q('bao phấn', 'anther'), q('chỉ nhị', 'filament'), q('đầu nhuỵ', 'stigma'), q('vòi nhuỵ', 'style'),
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
        options: [{ text: q('Hạt phấn', 'Pollen') }, { text: q('Noãn hoa', 'Ovules') }, { text: q('Đài hoa', 'Sepals') }],
        answer: 0,
        reveal: q('Hạt phấn bám vào thân ong khi ong tìm mật và phấn. Sang hoa khác, một ít phấn có thể rơi lại ở đó.', 'Pollen sticks to the bee while it gathers nectar and pollen. On the next flower, some of it may drop off.')
      },
      explore: {
        widget: 's5-flowers/pollen-lab',
        intro: q('Hạt phấn đi hai chuyến, mỗi chuyến bốn chặng. Mỗi chặng chỉ tính lần đoán đầu.', 'Pollen makes two trips of four legs each. Only the first prediction of a leg counts.'),
        tasks: [
          { id: 'bee', auto: true, text: q('Chặng 1: đoán đúng ngay lần đầu nơi ong lấy được hạt phấn.', 'Leg 1: right at the first try, where the bee gets pollen.') },
          { id: 'stigma', auto: true, text: q('Chặng 2: đoán đúng ngay lần đầu nơi hạt phấn cần rơi lên.', 'Leg 2: right at the first try, where the pollen must land.') },
          { id: 'fertilised', auto: true, text: q('Chặng 3: đoán đúng ngay lần đầu nơi ống phấn cần tới.', 'Leg 3: right at the first try, where the pollen tube must go.') },
          { id: 'fruit', auto: true, text: q('Chặng 4: đoán đúng ngay lần đầu hoa lớn thành quả ra sao.', 'Leg 4: right at the first try, how the flower grows into a fruit.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Nhìn kỹ bông hoa', 'Look closely at a flower'), items: [flower, stamen, pistil, separate] },
        { type: 'callout', kind: 'myth', text: q('“Hoa nào cũng có cả nhị và nhuỵ.” Không phải: hoa đực của cây bí chỉ có nhị, còn hoa cái chỉ có nhuỵ.', '“All flowers have both stamens and a pistil.” Not always: a male pumpkin flower has only stamens, and a female flower has only a pistil.') },
        { type: 'check', question: question('c-pollen', 'explain', q('Bông hoa này vừa nở. Người ta ngắt hết các nhị vàng, chừa lại nhuỵ. Hoa mất khả năng nào?', 'This flower has just opened. All its yellow stamens are snipped off, but the pistil stays. What can it no longer do?'), [
          choice(q('Nhận phấn từ hoa khác', 'Take pollen from others'), q('Bộ phận nhận phấn nằm ở đỉnh nhuỵ, vẫn còn nguyên.', 'The part that takes in pollen is at the tip of the pistil, still there.')),
          choice(q('Tạo hạt phấn của mình', 'Make pollen of its own'), q('Đúng rồi. Hạt phấn nằm trong bao phấn, mà bao phấn đã bị ngắt theo nhị.', 'Yes. Pollen is held in the anthers, and they went with the stamens.'), true),
          choice(q('Lớn bầu nhuỵ thành quả', 'Grow a fruit from its ovary'), q('Bầu nhuỵ vẫn còn. Có phấn từ hoa khác đưa tới thì bầu vẫn có thể lớn.', 'The ovary is still there. With pollen from another flower it may still grow.'))
        ], q('Nhị tạo hạt phấn, nhuỵ nhận phấn và chứa noãn. Mất nhị, hoa chỉ còn việc của nhuỵ.', 'Stamens make pollen; the pistil takes it in and holds the ovules. Without stamens only the pistil’s job is left.')) },
        { type: 'chain', title: q('Từ hạt phấn đến quả', 'From pollen to fruit'), items: [flight, fertilised, ripe] },
        { type: 'callout', kind: 'myth', text: q('“Hạt phấn chạm đầu nhuỵ là thụ tinh.” Nhầm rồi: hai bước này khác nhau, thụ tinh chỉ xảy ra bên trong noãn.', '“Pollen landing on the stigma is fertilisation.” No: those are two steps, and fertilisation happens only inside an ovule.') },
        { type: 'callout', kind: 'real', text: q('Ong tìm mật và phấn nên vô tình chuyển phấn; bướm hay gió cũng thụ phấn cho nhiều hoa. Không chọc ong, người dị ứng tránh xa.', 'Bees seek nectar and pollen and move pollen by accident; butterflies or wind pollinate many flowers too. Never poke bees; allergic people stay away.') },
        { type: 'callout', kind: 'model', text: q('Hình phóng to hạt phấn và noãn, chỉ vẽ một ống phấn. Ba hạt trong quả đến từ ba noãn đã thụ tinh.', 'The pictures enlarge pollen and ovules and show one pollen tube. The three seeds come from three fertilised ovules.') }
      ] },
      summary: {
        figure: { svg: map, alt: q('Từ hoa, ong mang hạt phấn đến đầu nhuỵ. Sau thụ tinh, quả và hạt phát triển.', 'A bee takes pollen from a flower to a stigma. After fertilisation, fruit and seeds develop.') },
        keyPoints: [
          cardText(stamen, q('Nhị tạo hạt phấn.', 'Stamens make pollen.')),
          cardText(flight, q('Đầu nhuỵ nhận hạt phấn.', 'The stigma receives pollen.')),
          cardText(fertilised, q('Thụ tinh xảy ra trong noãn.', 'Fertilisation happens inside the ovule.')),
          cardText(ripe, q('Bầu thành quả, noãn thành hạt.', 'The ovary becomes fruit. Ovules become seeds.'))
        ],
        links: [
          { lesson: 's3-plant-parts', note: { vi: 'Ở lớp 3 con đã biết hoa là bộ phận tạo quả và hạt; bài này giải thích quá trình thụ phấn và thụ tinh.', en: 'Grade 3 showed that flowers make fruit and seeds; here you see pollination and fertilisation.' } },
          { lesson: 'b7-reproduction', note: { vi: 'Lên Sinh học 7 con sẽ so sánh sinh sản hữu tính ở thực vật có hoa với sinh sản vô tính.', en: 'In Grade 7 biology you will compare sexual reproduction in flowering plants with asexual propagation.' } }
        ]
      },
      practice: { questions: [
        question('p-stage', 'find-error', q('Ong vừa để phấn lên đầu nhuỵ thì vòi nhuỵ bị gãy rời. Mai bảo: “Thụ phấn rồi, chắc chắn có hạt.” Mai nhầm ở đâu?', 'A bee has just left pollen on the stigma when the style snaps off. Mai says, “It is pollinated, so seeds will form.” What is wrong?'), [
          choice(q('Phấn phải rơi vào cánh hoa thì mới thành hạt', 'Pollen has to land on a petal to make seeds'), q('Cánh hoa không dẫn phấn tới đâu cả. Con nhớ lại việc xảy ra sau khi phấn tới nhuỵ.', 'A petal leads pollen nowhere. Recall what happens after pollen reaches the pistil.')),
          choice(q('Hạt lớn lên từ hạt phấn, không cần tới noãn', 'Seeds grow from pollen and need no ovules'), q('Con xem lại hình quả bổ đôi ở bước trước: bộ phận nào lớn thành hạt?', 'Look again at the cut fruit in the step before: which part grows into a seed?')),
          choice(q('Ống phấn chưa kịp mọc tới noãn trong bầu', 'The pollen tube has not reached an ovule yet'), q('Đúng rồi. Phấn mới chỉ đậu trên đầu nhuỵ. Đường xuống noãn đã đứt nên chưa thụ tinh.', 'Yes. The pollen had only landed on the stigma. The way down is broken, so there is no fertilisation.'), true)
        ], q('Thụ phấn xong, ống phấn còn phải mọc qua vòi nhuỵ tới noãn thì mới thụ tinh và có hạt.', 'After pollination the tube still has to grow through the style to an ovule before fertilisation and seeds.')),
        question('p-petal', 'what-if', q('Nếu mọi hạt phấn chỉ rơi lên cánh bông hoa này rồi khô đi, chuyện gì xảy ra?', 'What if all the pollen lands only on the petals of this flower and dries up?'), [
          choice(q('Cánh hoa đưa phấn vào tới noãn', 'The petals pass the pollen to the ovules'), q('Cánh hoa thu hút côn trùng, không có đường dẫn phấn vào trong.', 'Petals attract insects; they have no path that leads pollen inside.')),
          choice(q('Hoa chưa thụ phấn nên không có hạt', 'The flower is not pollinated, so no seeds'), q('Đúng rồi. Phấn chưa tới đầu nhuỵ thì chưa có thụ phấn.', 'Yes. Until pollen reaches the stigma there is no pollination.'), true),
          choice(q('Hoa vẫn thụ phấn vì phấn đã chạm hoa', 'It is pollinated, as pollen touched the flower'), q('Chạm vào hoa chưa đủ. Con nhớ lại bộ phận nào nhận phấn.', 'Touching the flower is not enough. Recall which part takes in pollen.'))
        ], q('Phấn phải đậu lên đầu nhuỵ thì ống phấn mới mọc xuống noãn. Trên cánh hoa thì không.', 'Pollen must land on the stigma for a tube to grow down to an ovule. On a petal it cannot.')),
        question('p-seed', 'explain', q('Bóc một quả đậu, bé đếm được 6 hạt. Bé biết chắc điều gì về các noãn của hoa đậu ấy?', 'A child opens a bean pod and counts 6 seeds. What is certain about the ovules of that flower?'), [
          choice(q('Ít nhất 6 noãn đã được thụ tinh', 'At least 6 ovules were fertilised'), q('Đúng rồi. Mỗi hạt lớn lên từ một noãn đã thụ tinh.', 'Yes. Each seed grew from one fertilised ovule.'), true),
          choice(q('Chỉ 1 noãn thụ tinh, rồi tách ra 6 hạt', 'Only 1 was fertilised, then split into 6'), q('Một noãn không tách ra thành nhiều hạt như vậy.', 'One ovule does not split into many seeds like that.')),
          choice(q('Hoa chỉ có 6 noãn, không thể nhiều hơn', 'It had only 6 ovules and never more'), q('Có thể còn noãn không được thụ tinh nên không thành hạt.', 'There may have been ovules that were not fertilised and made no seed.'))
        ], q('Đếm hạt thì biết số noãn đã thụ tinh thành hạt, chưa biết hoa có tất cả bao nhiêu noãn.', 'Counting seeds shows how many ovules became seeds, not how many ovules the flower had in all.')),
        question('p-both', 'explain', q('An nhìn bông hoa trong ảnh rồi bảo: “Hoa có nhị nên là hoa đực.” Con sửa ý An thế nào?', 'An looks at the flower in the picture and says, “It has stamens, so it is a male flower.” How do you correct An?'), [
          choice(q('An nói đúng, hoa nào có nhị đều là hoa đực', 'An is right: any flower with stamens is male'), q('Có nhị chưa đủ. Con nhìn xem ở giữa hoa còn bộ phận nào nữa.', 'Stamens alone do not settle it. Look at what else is in the middle.')),
          choice(q('Đây là hoa cái, vì ở giữa hoa có nhuỵ xanh', 'It is female, as it has a green pistil inside'), q('Đúng là có nhuỵ, nhưng con đừng bỏ qua mấy bao phấn vàng.', 'It does have a pistil, but do not miss the yellow anthers.')),
          choice(q('Đây là hoa lưỡng tính, vì có cả nhị và nhuỵ', 'It is bisexual, with both stamens and pistil'), q('Đúng rồi. Hoa có đủ hai bộ phận sinh sản thì gọi là hoa lưỡng tính.', 'Yes. A flower with both reproductive parts is called bisexual.'), true)
        ], q('Hoa đực chỉ có nhị, hoa cái chỉ có nhuỵ. Bông hoa này có cả hai nên là hoa lưỡng tính.', 'A male flower has only stamens, a female one only a pistil. This flower has both, so it is bisexual.'))
      ] },
      apply: {
        intro: q('Con dùng hiểu biết về hoa để đoán chuyện xảy ra trong vườn bí.', 'Use what you know about flowers to predict what happens in a pumpkin garden.'),
        questions: [
          Object.assign(question('a-pumpkin', 'real-world', q('Bé bọc kín một nụ hoa bí cái bằng túi giấy, ong không vào được. Khi hoa nở trong túi, điều gì dễ xảy ra?', 'A child covers a female pumpkin bud with a paper bag so bees cannot get in. When it opens inside, what is likely?'), [
          choice(q('Hoa tự dùng hạt phấn của mình', 'It uses pollen of its own inside'), q('Con nhớ lại: hoa bí cái có nhị không?', 'Recall: does a female pumpkin flower have stamens?')),
          choice(q('Hoa không nhận phấn, khó ra quả', 'It gets no pollen and rarely fruits'), q('Đúng rồi. Phấn ở hoa đực không tới được, nên hoa cái khó thành quả.', 'Yes. Pollen from male flowers cannot reach it, so fruit is unlikely.'), true),
          choice(q('Hoa mọc thêm nhị để tự ra quả', 'It grows new stamens to make fruit'), q('Hoa nở ra có bộ phận nào thì chỉ có bộ phận ấy.', 'A flower only has the parts it opened with.'))
        ], q('Hoa bí cái cần phấn từ hoa bí đực. Ngoài vườn, ong thường mang phấn giữa hai loại hoa.', 'A female pumpkin flower needs pollen from a male one. In the garden bees usually carry it between them.')),
          { kind: 'connect', figure: { svg: pumpkinBag, alt: q('Bên trái là hoa bí đực có cuống mảnh, giữa hoa có nhị. Bên phải là hoa bí cái, phần dưới cánh phồng tròn, được bọc trong túi giấy.', 'On the left is a male pumpkin flower with a thin stalk and stamens in the middle. On the right is a female pumpkin flower, round and swollen below the petals, covered by a paper bag.') } }),
          Object.assign(question('a-fruit', 'real-world', q('Trên giàn, hoa bí đực héo dần còn hoa bí cái phồng lên thành quả non. Vì sao hoa đực không thành quả?', 'On the vine, a male pumpkin flower wilts while a female one swells into a baby pumpkin. Why can’t the male flower form fruit?'), [
            choice(q('Hoa đực có cánh quá mỏng', 'Male petals are too thin'), q('Độ dày cánh hoa không quyết định việc tạo quả; cánh hoa nào rồi cũng héo.', 'Petal thickness does not make fruit; petals on both flowers wilt.')),
            choice(q('Hoa đực không gọi được ong', 'Male flowers never draw bees'), q('Ong vẫn ghé hoa đực để lấy mật và phấn hoa.', 'Bees still visit male flowers for nectar and pollen.')),
            choice(q('Hoa đực không có bầu nhuỵ', 'Male flowers lack an ovary'), q('Chỉ hoa cái có bầu nhuỵ ở gốc hoa để lớn lên thành quả bí.', 'Only female flowers have an ovary at the base that grows into a pumpkin.'), true)
          ], q('Quả lớn lên từ bầu nhuỵ của hoa cái.', 'Fruit grows from the ovary of the female flower.')),
          { figure: { svg: youngPumpkin, alt: q('Trên một dây bí: bên trái là hoa đực đã héo trên cuống mảnh; bên phải là quả bí non nối với dây ở một đầu, đầu kia còn dính bông hoa héo.', 'On one pumpkin vine: on the left a wilted male flower on a thin stalk; on the right a baby pumpkin joined to the vine at one end, with a wilted flower still on the other end.') } })
        ],
        mission: q('Con quan sát ảnh một bông hoa và chỉ rõ nhị, nhuỵ. Nếu xem hoa ngoài vườn, không chọc ong; người dị ứng ong cần tránh xa.', 'Look at a photo of a flower and point out stamens and pistils. Outdoors, never poke bees; anyone allergic should stay away.')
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
   "vi": "Một con ong mật đậu trên bông hoa màu vàng, giữa hoa có nhiều hạt nhỏ màu vàng.",
   "en": "A honeybee on a yellow flower with many tiny yellow grains in the middle."
  }
 },
 {
  "q": "p-petal",
  "img": "pollen-specks-pink-petal",
  "h": 225,
  "alt": {
   "vi": "Một bông hoa màu hồng nhạt nhìn thẳng, giữa hoa có cụm nhị màu vàng.",
   "en": "A pale pink flower seen from the front, with yellow stamens in the middle."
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
  "at": "steps.why.blocks.3.items.0",
  "img": "bee-flying-between-flowers",
  "h": 225,
  "alt": {
   "vi": "Một con ong bay từ bông hoa vàng bên trái sang bông hoa vàng cùng loài bên phải.",
   "en": "A bee flying from the yellow flower on the left to another of the same kind on the right."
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
