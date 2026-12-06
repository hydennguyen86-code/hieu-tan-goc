(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var RED = '#be123c', INK = '#1e293b', BLUE = '#0369a1';

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, color) { return S.t(x, y, vi, en, { size: 22, weight: 800, fill: color || INK }); }
  function heart(x, y, scale) {
    return '<path transform="translate(' + x + ',' + y + ') scale(' + scale + ')" d="M0 28 C-62 -14 -35 -43 0 -21 C35 -43 62 -14 0 28Z" fill="#e11d48"/>';
  }
  function lungs(x, y) {
    return '<g transform="translate(' + x + ',' + y + ')" fill="#bae6fd" stroke="#0369a1" stroke-width="3">' +
      '<path d="M-7 -23 C-25 -30 -40 -3 -41 14 C-40 27 -17 25 -7 17Z M7 -23 C25 -30 40 -3 41 14 C40 27 17 25 7 17Z"/>' +
      '<path d="M0 -35 V-13 L-17 3 M0 -13 L17 3" fill="none" stroke-linecap="round"/></g>';
  }
  function body(x, y, scale) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + scale + ')" fill="#e0f2fe" stroke="#0369a1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cy="-45" r="19"/><path d="M-19 -19 H19 L42 17 L31 23 L17 6 L16 59 H4 L0 31 L-4 59 H-16 L-17 6 L-31 23 L-42 17Z"/></g>';
  }
  function arrow(x1, y1, x2, y2) { return S.arrow(x1, y1, x2, y2, RED); }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function picture(card) { return { svg: card.svg, alt: card.alt }; }
  function cardText(card, text) { return art(card.svg, card.alt, text); }

  var pump = art(S.card(
    body(165, 103, 1.16) + heart(170, 90, .33) +
    '<path d="M194 88 H247" stroke="#be123c" stroke-width="3" stroke-dasharray="5 5"/>' +
    label(292, 92, 'Tim', 'Heart', RED) +
    label(200, 203, 'Tim co bóp', 'Heart pumps'), 238),
  q('Trên hình nhìn từ trước, tim nằm trong ngực, hơi lệch về bên trái cơ thể.', 'In the front view, the heart sits in the chest, slightly to the body’s left.'),
  q('Tim co bóp, đẩy máu đi.', 'The heart squeezes to push blood along.'));

  var vessels = art(S.card(
    heart(60, 99, .64) + body(338, 98, .67) +
    arrow(108, 76, 294, 76) + arrow(294, 123, 108, 123) +
    '<circle cx="181" cy="76" r="8" fill="#f43f5e"/><circle cx="229" cy="123" r="8" fill="#f43f5e"/>' +
    label(200, 36, 'Động mạch', 'Artery') +
    label(200, 176, 'Tĩnh mạch', 'Vein')),
  q('Mũi tên trên đi từ tim đến cơ thể. Mũi tên dưới đưa máu về tim.', 'The upper arrow goes from the heart to the body. The lower arrow goes back to the heart.'),
  q('Máu chạy trong mạch máu.', 'Blood flows through blood vessels.'));

  var network = art(S.card(
    '<path d="M27 102 H123 M123 102 C155 102 155 56 200 56 S245 102 276 102 H373 M123 102 C155 102 155 148 200 148 S245 102 276 102 M123 102 H276" fill="none" stroke="#be123c" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="155" cy="33" r="9" fill="#0ea5e9"/><circle cx="232" cy="130" r="9" fill="#0ea5e9"/><circle cx="205" cy="168" r="9" fill="#0ea5e9"/>' +
    label(200, 208, 'Mao mạch', 'Capillaries'), 242),
  q('Các mạch nhỏ nối đường máu đi với đường máu về. Chấm xanh là ô-xi đi từ mạch nhỏ vào cơ thể.', 'Tiny vessels join the outgoing and returning paths. Blue dots are oxygen moving into the nearby tissue.'),
  q('Tại mao mạch, máu đưa ô-xi và chất dinh dưỡng tới cơ thể.', 'At capillaries, blood delivers oxygen and nutrients to the body.'));

  var cycle = art(S.card(
    lungs(200, 48) + label(200, 106, 'Phổi', 'Lungs', BLUE) +
    heart(200, 186, .76) + label(200, 223, 'Tim', 'Heart', RED) +
    body(200, 297, .70) + label(200, 366, 'Cơ thể', 'Body', BLUE) +
    arrow(115, 174, 115, 55) + arrow(285, 55, 285, 174) +
    arrow(285, 223, 285, 324) + arrow(115, 324, 115, 223) +
    '<path d="M115 174 H154 M115 55 H148 M252 55 H285 M246 174 H285 M246 223 H285 M230 324 H285 M115 324 H170 M115 223 H154" stroke="#be123c" stroke-width="4" fill="none"/>', 404),
  q('Vòng trên đi từ tim tới phổi rồi về tim. Vòng dưới đi từ tim tới cơ thể rồi về tim.', 'Upper loop: heart, lungs, back to heart. Lower loop: heart, body, back to heart.'),
  q('Máu đi qua phổi lấy ô-xi, rồi về tim.', 'Blood gets oxygen in the lungs, then returns to the heart.'));

  function pulseDots(count, y) {
    return Array.from({ length: count }, function (_, i) {
      return '<circle class="pulse-dot" cx="' + (38 + 19 * i) + '" cy="' + y + '" r="6" fill="' + RED + '"/>';
    }).join('');
  }

  var compare = art(S.card(
    label(200, 31, 'Ngồi yên', 'Sitting still') + pulseDots(12, 77) +
    label(200, 127, 'Sau khi chạy', 'After running') + pulseDots(18, 174) +
    label(200, 216, 'Mỗi lần 10 giây', '10 seconds each'), 250),
  q('Số liệu minh hoạ. Trong cùng 10 giây, hàng ngồi yên có 12 dấu, hàng sau khi chạy có 18 dấu.', 'Sample data. In the same 10 seconds, the sitting row has 12 dots and the running row has 18.'),
  q('Cùng 10 giây, sau khi chạy con thường đếm được nhiều nhịp hơn.', 'In the same 10 seconds, you usually count more beats after running.'));

  var travel = art(S.card(
    lungs(72, 89) + arrow(123, 89, 163, 89) + heart(202, 89, .65) +
    arrow(247, 89, 287, 89) + body(336, 89, .65) +
    label(72, 176, 'Phổi', 'Lungs', BLUE) + label(202, 176, 'Tim', 'Heart', RED) + label(336, 176, 'Cơ thể', 'Body', BLUE)),
  q('Máu giàu ô-xi từ phổi về tim. Tim bơm máu đó tới cơ thể.', 'Blood with plenty of oxygen returns from the lungs. The heart pumps it to the body.'),
  q('Tim đưa máu giàu ô-xi đi khắp cơ thể.', 'The heart sends oxygen-rich blood around the body.'));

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
    id: 's3-circulation', version: 3, minutes: 20,
    summary: q('Con lần theo đường đi của máu, rồi so sánh mạch lúc ngồi yên và sau khi chạy.', 'Follow the path of blood, then compare the pulse when sitting and after running.'),
    terms: [
      q('tim', 'heart'), q('máu', 'blood'), q('mạch máu', 'blood vessel'), q('động mạch', 'artery'),
      q('tĩnh mạch', 'vein'), q('mao mạch', 'capillary'), q('nhịp mạch', 'pulse')
    ],
    videos: [
      search('vi', q('Cơ quan tuần hoàn lớp 3', 'Circulation in Vietnamese'), 'Kết nối tri thức TNXH 3 Bài 20 Cơ quan tuần hoàn'),
      search('en', q('Tim và đường đi của máu', 'The heart and blood flow'), 'circulatory system heart blood vessels for kids')
    ],
    steps: {
      hook: {
        scenario: q('Vừa chạy một vòng sân, con đặt tay lên ngực.', 'After running around the yard, you put a hand on your chest.'),
        figure: picture(pump),
        prompt: q('So với lúc ngồi yên, tim con thường đập thế nào?', 'How does your heart usually beat compared with when you sit still?'),
        options: [
          { text: q('Chậm hơn', 'Slower') }, { text: q('Nhanh hơn', 'Faster') }, { text: q('Vẫn như cũ', 'About the same') }
        ],
        answer: 1,
        reveal: q('Tim thường đập nhanh hơn. Cơ bắp đang làm việc cần nhiều ô-xi hơn.', 'The heart usually beats faster. Working muscles need more oxygen.')
      },
      explore: {
        widget: 's3-circulation/pulse-lab',
        intro: q('Con lần theo mũi tên, rồi đếm nhịp ở hai trạng thái.', 'Follow the arrows, then count the beats in two situations.'),
        tasks: [
          { id: 'loop', auto: true, text: q('Bấm “Theo dấu máu” bốn lần. Máu đi đâu rồi về tim?', 'Press “Follow the blood” four times. Where does blood go before returning to the heart?') },
          { id: 'rest', auto: true, text: q('Chọn “Ngồi yên”. Bấm “Đếm 10 giây”.', 'Choose “Sitting still” and press “Count 10 seconds”.') },
          { id: 'run', auto: true, text: q('Chọn “Sau khi chạy”. Bấm “Đếm 10 giây”.', 'Choose “After running” and press “Count 10 seconds”.') },
          { id: 'compare', auto: true, text: q('Xem hai kết quả. Lần nào có nhiều nhịp hơn?', 'Compare the results. Which count has more beats?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Bộ phận nào đẩy máu đi?', 'What moves blood?'), items: [pump, vessels, network] },
        { type: 'callout', kind: 'myth', text: q('“Máu chỉ ở trong tim.” Máu còn đi trong mạch khắp cơ thể, rồi trở về tim.', '“Blood stays in the heart.” Blood also flows through vessels around the body and returns to the heart.') },
        { type: 'check', question: question('c-pump', 'explain',
          q('Bộ phận nào co bóp để đẩy máu đi?', 'Which part squeezes to pump blood?'), [
            choice(q('Phổi', 'Lungs'), q('Máu qua phổi để lấy ô-xi. Tim bơm máu đi.', 'Blood gets oxygen at the lungs. The heart pumps it.')),
            choice(q('Tim', 'Heart'), q('Tim co bóp, đẩy máu vào mạch.', 'The heart squeezes blood into the vessels.'), true),
            choice(q('Mạch máu', 'Blood vessels'), q('Mạch là đường máu đi. Tim đẩy máu vào đường đó.', 'Vessels carry the blood. The heart pumps it into them.'))
          ], q('Tim bơm máu qua mạch máu.', 'The heart pumps blood through the blood vessels.')) },
        { type: 'chain', title: q('Máu đi đâu?', 'Where does blood go?'), items: [cycle, travel, compare] },
        { type: 'callout', kind: 'myth', text: q('“Ngồi yên thì tim ngừng đập.” Khi con nghỉ, máu vẫn đi khắp cơ thể.', '“Sitting still makes the heart stop.” Blood still flows all around the body when you rest.') },
        { type: 'callout', kind: 'model', text: q('Hình mũi tên lược bớt các buồng tim và mạch nhỏ. Số nhịp là ví dụ, mỗi người có thể khác.', 'The arrows leave out the heart chambers and tiny vessels. Pulse counts are examples and vary from person to person.') },
        { type: 'callout', kind: 'tip', text: q('Vận động vừa sức, ăn đa dạng và ngủ đủ giúp chăm sóc tim.', 'Active play, a variety of foods, and enough sleep help care for the heart.') }
      ] },
      summary: {
        links: [{ lesson: 's3-digestion', note: { vi: 'Xem cách máu mang chất dinh dưỡng từ cơ quan tiêu hoá.', en: 'See how blood carries nutrients from the digestive system.' } }],
        figure: picture(cycle),
        keyPoints: [
          cardText(pump, q('Tim bơm máu.', 'The heart pumps blood.')),
          cardText(vessels, q('Mạch máu dẫn máu.', 'Vessels carry blood.')),
          cardText(travel, q('Máu mang ô-xi.', 'Blood carries oxygen.')),
          cardText(compare, q('Chạy xong, mạch thường nhanh hơn.', 'The pulse is usually faster after running.'))
        ]
      },
      practice: { questions: [
        question('p-out', 'explain', q('Mạch đưa máu ra khỏi tim gọi là gì?', 'What is a vessel that takes blood away from the heart called?'), [
          choice(q('Tĩnh mạch', 'Vein'), q('Tĩnh mạch đưa máu về tim.', 'A vein carries blood toward the heart.')),
          choice(q('Mao mạch', 'Capillary'), q('Mao mạch là mạch rất nhỏ, nơi máu đưa ô-xi tới cơ thể.', 'A capillary is a tiny vessel where materials pass to and from the body.')),
          choice(q('Động mạch', 'Artery'), q('Động mạch dẫn máu ra khỏi tim.', 'An artery carries blood away from the heart.'), true)
        ], q('Dựa vào chiều máu đi để phân biệt động mạch với tĩnh mạch.', 'The direction of flow tells an artery from a vein.')),
        question('p-vein', 'find-error', q('Mai bảo tĩnh mạch đưa máu ra khỏi tim. Con sửa lại thế nào?', 'Mai says veins take blood away from the heart. What should she say?'), [
          choice(q('Tĩnh mạch đưa máu về tim', 'Veins bring blood back to the heart'), q('Mũi tên từ cơ thể về tim là đường tĩnh mạch.', 'The arrow from the body back to the heart shows a vein.'), true),
          choice(q('Tĩnh mạch tạo ra máu', 'Veins make new blood cells'), q('Tĩnh mạch là đường máu đi, không phải nơi tạo tế bào máu.', 'Veins carry blood. They do not make blood cells.')),
          choice(q('Tĩnh mạch chặn máu về tim', 'Veins stop blood returning to the heart'), q('Máu chảy qua tĩnh mạch để trở về tim.', 'Blood flows through veins back to the heart.'))
        ], q('Tĩnh mạch dẫn máu về tim.', 'Veins carry blood toward the heart.')),
        question('p-rest', 'what-if', q('Khi con ngồi đọc sách, máu đi thế nào?', 'What happens to blood flow when you sit down to read?'), [
          choice(q('Máu dồn hết vào tim', 'All the blood gathers in the heart'), q('Các bộ phận vẫn cần ô-xi khi con nghỉ.', 'All parts of the body still need oxygen at rest.')),
          choice(q('Máu vẫn đi khắp cơ thể', 'Blood still flows around the body'), q('Tim vẫn bơm máu lúc con ngồi yên.', 'The heart keeps pumping while you sit still.'), true),
          choice(q('Máu ngừng lại trong mạch', 'Blood stops inside the vessels'), q('Tim vẫn đập. Máu vẫn lưu thông.', 'The heart still beats. Blood keeps flowing.'))
        ], q('Cơ quan tuần hoàn làm việc cả lúc nghỉ.', 'The circulatory system keeps working at rest.')),
        question('p-lung', 'explain', q('Máu đi qua phổi để nhận khí gì?', 'Which gas does blood pick up in the lungs?'), [
          choice(q('Khí các-bô-níc', 'Carbon dioxide'), q('Máu đưa khí các-bô-níc đến phổi để con thở ra.', 'Blood brings carbon dioxide to the lungs for you to breathe out.')),
          choice(q('Khí ni-tơ', 'Nitrogen'), q('Khí cơ thể cần lấy từ phổi để hoạt động là ô-xi.', 'Oxygen is the gas your body needs from the lungs.')),
          choice(q('Khí ô-xi', 'Oxygen'), q('Ô-xi từ không khí trong phổi đi vào máu.', 'Oxygen in the air in your lungs enters the blood.'), true)
        ], q('Máu lấy ô-xi ở phổi, rồi qua tim đến các phần cơ thể.', 'Blood picks up oxygen at the lungs, then goes through the heart to the body.'))
      ] },
      apply: {
        intro: q('Con dùng nhịp mạch và thói quen hằng ngày để hiểu tim.', 'Use your pulse and daily habits to understand your heart.'),
        figure: picture(compare),
        questions: [
          Object.assign(question('a-compare', 'connect', q('Vì sao cần đếm mạch cùng số giây ở cả hai lần?', 'Why should you count for the same number of seconds each time?'), [
            choice(q('Để so sánh hai lần cho công bằng', 'To compare the counts fairly'), q('Cùng thời gian đếm, lần nào nhiều nhịp hơn thì mạch đập nhanh hơn.', 'Over equal times, the higher count means a faster pulse.'), true),
            choice(q('Để mạch đập đều hơn', 'To make the pulse beat more evenly'), q('Thời gian đếm không làm mạch đều hơn.', 'The counting time does not change the pulse.')),
            choice(q('Để hai kết quả bằng nhau', 'To make both counts the same'), q('Lúc nghỉ và sau vận động, nhịp mạch thường khác nhau.', 'The pulse usually differs at rest and after activity.'))
          ], q('Đếm trong hai khoảng thời gian bằng nhau để so sánh nhịp mạch.', 'Count for equal amounts of time to compare pulse rates.')), { figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"48\" font-size=\"22\">Nghỉ ngơi</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">At rest</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"163\" font-size=\"22\">Cùng số giây</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Same seconds</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"278\" font-size=\"22\">Sau vận động</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">After exercise</text></g></svg>", alt: { vi: 'Sơ đồ so sánh nhịp mạch lúc nghỉ và sau vận động trong cùng khoảng thời gian.', en: 'Diagram comparing pulse rate at rest and after activity over equal time.' } } }),
          question('a-habit', 'real-world', q('Thói quen nào giúp con chăm sóc tim mỗi ngày?', 'Which daily habit helps take care of your heart?'), [
            choice(q('Chạy đến khi kiệt sức', 'Run until you are worn out'), q('Con nên chọn trò vận động vừa sức.', 'Choose active games at a level that feels right.')),
            choice(q('Chơi vận động vừa sức', 'Play active games at your own pace'), q('Vận động đều đặn, vừa sức là thói quen tốt cho tim.', 'Regular activity at a comfortable pace is good for the heart.'), true),
            choice(q('Thức khuya để chơi thêm', 'Stay up late to play more'), q('Cơ thể cần ngủ đủ để nghỉ ngơi.', 'Your body needs enough sleep to rest.'))
          ], q('Vận động vừa sức và ngủ đủ đều giúp con chăm sóc tim.', 'Active play at your own pace and enough sleep help care for your heart.'))
        ],
        mission: q('Cùng người lớn đặt nhẹ ngón trỏ và ngón giữa lên cổ tay. Đếm mạch 10 giây lúc ngồi yên. Chạy nhẹ ở nơi an toàn, rồi đếm thêm 10 giây. So sánh hai lần.', 'With a grown-up, place two fingers lightly on your wrist. Count beats for 10 seconds at rest and again for 10 seconds after an easy run in a safe place. Compare your counts.')
      },
      review: { cards: [
        review('pump', q('Tim làm gì?', 'What does the heart do?'), q('Tim co bóp để bơm máu.', 'The heart squeezes to pump blood.')),
        review('artery', q('Động mạch đưa máu đi đâu?', 'Where do arteries take blood?'), q('Động mạch dẫn máu ra khỏi tim.', 'Arteries carry blood away from the heart.')),
        review('vein', q('Tĩnh mạch đưa máu đi đâu?', 'Where do veins take blood?'), q('Tĩnh mạch dẫn máu về tim.', 'Veins carry blood back to the heart.')),
        review('oxygen', q('Máu nhận ô-xi ở đâu?', 'Where does blood get oxygen?'), q('Máu lấy ô-xi khi đi qua phổi.', 'Blood picks up oxygen as it passes through the lungs.')),
        review('pulse', q('Sau khi chạy, nhịp mạch thường thay đổi thế nào?', 'How does the pulse usually change after running?'), q('Mạch thường nhanh hơn lúc ngồi yên.', 'The pulse is usually faster than at rest.')),
        review('rest', q('Khi ngồi yên, máu có lưu thông không?', 'Does blood flow when you sit still?'), q('Có. Tim vẫn bơm máu khi con nghỉ.', 'Yes. The heart keeps pumping at rest.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
