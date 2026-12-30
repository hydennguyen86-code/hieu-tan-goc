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

  /* ---------- Added 11/12/2026 (Tự soạn theo SGK Tự nhiên và Xã hội 3 (Kết nối tri thức), Bài 20; words and picture our own) ---------- */
  /* practice, after p-lung: left, a child just after running (speed lines, hand-sized heart on the chest); right, the same child
   * sitting on a bench with a heart and an orange "?". No pulse dots or waves: the answer is not drawn. */
  var figAfterRest = S.card(
    '<path d="M28 78 H52 M22 98 H48 M28 118 H52" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
    '<g class="runner">' + body(100, 100, .9) + heart(100, 92, .22) + '</g>' +
    S.arrow(184, 108, 222, 108, '#64748b') +
    '<g class="bench"><rect x="262" y="126" width="96" height="9" rx="3" fill="#94a3b8"/><path d="M270 135 V160 M350 135 V160" stroke="#64748b" stroke-width="6" stroke-linecap="round"/></g>' +
    '<g class="sitter" fill="#e0f2fe" stroke="#0369a1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="296" cy="62" r="17"/><path d="M296 80 V124 H328 V158 M296 92 L318 112" fill="none"/></g>' +
    heart(296, 98, .22) +
    S.t(342, 86, '?', '?', { size: 34, weight: 800, fill: '#ea580c' }) +
    label(100, 200, 'Vừa chạy xong', 'After running') + label(306, 200, 'Ngồi nghỉ: ?', 'Resting: ?'), 240);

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
    id: 's3-circulation', version: 8, minutes: 20,
    summary: q('Con lần theo đường đi của máu, rồi so sánh mạch lúc ngồi yên và sau khi chạy.', 'Follow the path of blood, then compare the pulse when sitting and after running.'),
    terms: [
      q('tim', 'heart'), q('máu', 'blood'), q('mạch máu', 'blood vessel'), q('động mạch', 'artery'),
      q('tĩnh mạch', 'vein'), q('mao mạch', 'capillary'), q('nhịp mạch', 'pulse')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY KIỆT', verified: '2026-12-16',
        title: { vi: 'Đếm nhịp mạch lúc ngồi yên và sau khi chạy nhảy', en: 'Counting your pulse at rest and after running' },
        url: 'https://www.youtube.com/watch?v=I0WNqNcmNRs' },
      { kind: 'video', lang: 'vi', source: 'KẾT NỐI TRI THỨC VỚI CUỘC SỐNG 2018', verified: '2026-12-16',
        title: { vi: 'Tim bơm máu mang chất bổ đi khắp cơ thể', en: 'The heart pumps blood with food and air around the body' },
        url: 'https://www.youtube.com/watch?v=hk_1RZNHZi0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Tim, mạch máu và đường đi của máu', en: 'The heart, blood vessels and the path of blood' },
        url: 'https://www.youtube.com/watch?v=LBsINc2nRsU' },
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
            choice(q('Phổi', 'Lungs'), q('Phổi giúp máu lấy ô-xi, không bơm máu. Con chọn lại nhé.', 'The lungs help blood take in oxygen, not pump it. Try again.')),
            choice(q('Tim', 'Heart'), q('Tim co bóp, đẩy máu vào mạch.', 'The heart squeezes blood into the vessels.'), true),
            choice(q('Mạch máu', 'Blood vessels'), q('Mạch máu chỉ là đường dẫn máu. Con tìm bộ phận co bóp nhé.', 'Blood vessels are only paths for blood. Find the organ that pumps.'))
          ], q('Tim bơm máu qua mạch máu.', 'The heart pumps blood through the blood vessels.')) },
        { type: 'chain', title: q('Máu đi đâu?', 'Where does blood go?'), items: [cycle, travel, compare] },
        { type: 'callout', kind: 'myth', text: q('“Ngồi yên thì tim ngừng đập.” Không đúng! Lúc nghỉ, tim vẫn đều đặn bơm máu nuôi cơ thể.', '“Sitting still makes the heart stop.” Not true! While you rest, your heart keeps pumping blood to feed your body.') },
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
          choice(q('Tĩnh mạch', 'Vein'), q('Tĩnh mạch dẫn máu quay trở lại tim.', 'A vein carries blood toward the heart.')),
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
          choice(q('Khí ni-tơ', 'Nitrogen'), q('Cơ thể không lấy ni-tơ ở phổi. Con nhớ lại khí cần để thở nhé.', 'The body does not take nitrogen in the lungs. Recall which gas we need.')),
          choice(q('Khí ô-xi', 'Oxygen'), q('Ô-xi từ không khí trong phổi đi vào máu.', 'Oxygen in the air in your lungs enters the blood.'), true)
        ], q('Máu lấy ô-xi ở phổi, rồi qua tim đến các phần cơ thể.', 'Blood picks up oxygen at the lungs, then goes through the heart to the body.')),
        /* Added 11/12/2026 (Tự soạn theo SGK Tự nhiên và Xã hội 3 (Kết nối tri thức), Bài 20) */
        Object.assign(question('s3-cr-whatif-after-rest', 'what-if', q('Vừa chạy xong, tim con đang đập nhanh. Nếu con ngồi nghỉ yên một lúc, tim con sẽ đập thế nào?', 'Right after running, your heart beats fast. If you sit and rest quietly for a while, how will it beat?'), [
          choice(q('Chậm dần lại như lúc ngồi yên', 'Slow down to the sitting-still beat'), q('Đúng! Khi con nghỉ, cơ thể cần ít ô-xi hơn nên tim đập chậm dần lại.', 'Right! When you rest, your body needs less oxygen, so your heart slowly calms down.'), true),
          choice(q('Đập nhanh mãi không chậm lại nữa', 'Keep beating fast and never slow down'), q('Tim chỉ đập nhanh lúc con đang vận động mạnh; khi ngồi nghỉ yên, tim sẽ dịu lại từ từ.', 'Your heart beats fast during active play; once you sit and rest, it gradually slows down.')),
          choice(q('Chậm hơn cả lúc chưa chạy', 'Slower than before you ran'), q('Nghỉ thì tim chậm dần về như lúc ngồi yên trước khi chạy, không chậm hơn thế.', 'When you rest, your heart slows back to its sitting-still beat, not slower than that.'))
        ], q('Ngồi nghỉ một lúc, cơ thể cần ít ô-xi hơn nên tim đập chậm dần, về như lúc ngồi yên.', 'After resting a while, your body needs less oxygen, so your heart slows back to its sitting-still beat.')),
        { figure: { svg: figAfterRest, alt: q('Bé vừa chạy xong ở bên trái, mũi tên chỉ sang bé ngồi nghỉ trên ghế đá bên phải với dấu hỏi cạnh hình trái tim.', 'A child just finished running on the left, with an arrow to the child resting on a bench on the right beside a heart and question mark.') } })
      ] },
      apply: {
        intro: q('Con dùng nhịp mạch và thói quen hằng ngày để hiểu tim.', 'Use your pulse and daily habits to understand your heart.'),
        figure: picture(compare),
        questions: [
          Object.assign(question('a-compare', 'connect', q('Vì sao cần đếm mạch cùng số giây ở cả hai lần?', 'Why should you count for the same number of seconds each time?'), [
            choice(q('Để so sánh hai lần cho công bằng', 'To compare the counts fairly'), q('Cùng thời gian đếm, lần nào nhiều nhịp hơn thì mạch đập nhanh hơn.', 'Over equal times, the higher count means a faster pulse.'), true),
            choice(q('Để nhịp mạch đập đều đặn hơn', 'To make the pulse beat more evenly'), q('Thời gian đếm không làm mạch đều hơn.', 'The counting time does not change the pulse.')),
            choice(q('Để hai lần đếm ra cùng một số', 'To make both counts match exactly'), q('Lúc nghỉ và sau vận động, nhịp mạch thường khác nhau.', 'The pulse usually differs at rest and after activity.'))
          ], q('Đếm trong hai khoảng thời gian bằng nhau để so sánh nhịp mạch.', 'Count for equal amounts of time to compare pulse rates.')), { figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"48\" font-size=\"22\">Nghỉ ngơi</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">At rest</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"163\" font-size=\"22\">Cùng số giây</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Same seconds</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"278\" font-size=\"22\">Sau vận động</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">After exercise</text></g></svg>", alt: { vi: 'Sơ đồ so sánh nhịp mạch lúc nghỉ và sau vận động trong cùng khoảng thời gian.', en: 'Diagram comparing pulse rate at rest and after activity over equal time.' } } }),
          question('a-habit', 'real-world', q('Thói quen nào giúp con chăm sóc tim mỗi ngày?', 'Which daily habit helps take care of your heart?'), [
            choice(q('Chạy đến khi kiệt sức', 'Run hard until you feel worn out'), q('Con nên chọn trò vận động vừa sức.', 'Choose active games at a level that feels right.')),
            choice(q('Chơi vận động vừa sức', 'Play active games at your own pace'), q('Vận động đều đặn, vừa sức là thói quen tốt cho tim.', 'Regular activity at a comfortable pace is good for the heart.'), true),
            choice(q('Thức khuya để chơi thêm', 'Stay up late to play more games'), q('Cơ thể cần ngủ đủ để nghỉ ngơi.', 'Your body needs enough sleep to rest.'))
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
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-circulation", {
 "figures": {
  "p-out": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><g transform=\"translate(122,112) scale(1.35)\"><path d=\"M0,26 C-28,6 -36,-14 -20,-26 C-8,-34 0,-22 0,-14 C0,-22 8,-34 20,-26 C36,-14 28,6 0,26 Z\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"2.5\"/></g><path d=\"M168,112 L316,112\" stroke=\"#dc2626\" stroke-width=\"14\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"112\" x2=\"296\" y2=\"112\" stroke=\"#fff\" stroke-width=\"3.5\"/><polygon points=\"304,112 296,115.6 296,108.4\" fill=\"#fff\"/><circle cx=\"250\" cy=\"56\" r=\"24\" fill=\"#ea580c\"/><text x=\"250\" y=\"65\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Trái tim màu đỏ ở giữa với mạch máu lớn mũi tên đỏ đậm đi ra khỏi tim.",
    "en": "A red heart with a large red blood vessel arrow going out of the heart and a question mark."
   }
  },
  "p-vein": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><path d=\"M40,148 L156,148\" stroke=\"#2563eb\" stroke-width=\"14\" stroke-linecap=\"round\"/><line x1=\"56\" y1=\"148\" x2=\"136\" y2=\"148\" stroke=\"#fff\" stroke-width=\"3.5\"/><polygon points=\"144,148 136,151.6 136,144.4\" fill=\"#fff\"/><g transform=\"translate(204,142) scale(1.15)\"><path d=\"M0,26 C-28,6 -36,-14 -20,-26 C-8,-34 0,-22 0,-14 C0,-22 8,-34 20,-26 C36,-14 28,6 0,26 Z\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"2.5\"/></g><rect x=\"24\" y=\"16\" width=\"286\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"167\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tĩnh mạch đưa máu ra?</text><text class=\"en\" x=\"167\" y=\"63\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Veins carry blood out?</text></g><circle cx=\"352\" cy=\"50\" r=\"24\" fill=\"#ea580c\"/><text x=\"352\" y=\"59\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Trái tim có mạch máu xanh mũi tên đi vào tim.",
    "en": "A heart with a blue vessel arrow entering it, with Mai asking if veins carry blood out."
   }
  },
  "p-rest": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"92\" cy=\"92\" r=\"22\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"84.96\" cy=\"90\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"99.04\" cy=\"90\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M87,97 Q92,102 97,97\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M72.2,128 Q92,112 111.8,128 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"66\" y=\"138\" width=\"52\" height=\"36\" rx=\"6\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"92\" y1=\"138\" x2=\"92\" y2=\"174\" stroke=\"#2563eb\" stroke-width=\"2\"/><ellipse cx=\"268\" cy=\"116\" rx=\"72\" ry=\"56\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"6\" stroke-dasharray=\"10,6\"/><g transform=\"translate(268,116) scale(1)\"><path d=\"M0,26 C-28,6 -36,-14 -20,-26 C-8,-34 0,-22 0,-14 C0,-22 8,-34 20,-26 C36,-14 28,6 0,26 Z\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"2.5\"/></g><circle cx=\"344\" cy=\"52\" r=\"22\" fill=\"#ea580c\"/><text x=\"344\" y=\"60\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bạn nhỏ ngồi yên đọc sách cạnh hình trái tim và vòng mạch máu kèm dấu chấm hỏi.",
    "en": "A child sitting quietly reading a book next to a heart and blood loop with a question mark."
   }
  },
  "p-lung": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><g transform=\"translate(114,108) scale(1.25)\"><rect x=\"-5\" y=\"-38\" width=\"10\" height=\"24\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M-4,-16 C-26,-16 -36,8 -28,30 C-22,42 -4,36 -4,20 Z\" fill=\"#fda4af\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><path d=\"M4,-16 C26,-16 36,8 28,30 C22,42 4,36 4,20 Z\" fill=\"#fda4af\" stroke=\"#1e293b\" stroke-width=\"2.2\"/></g><path d=\"M162,124 Q240,124 334,124\" stroke=\"#dc2626\" stroke-width=\"12\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"86\" x2=\"216.9\" y2=\"112.2\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"224,116 215.2,115.4 218.6,109\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"278\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d4ed8\">Nhận khí ?</text><text class=\"en\" x=\"278\" y=\"75\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1d4ed8\">Takes in air?</text></g></svg>",
   "alt": {
    "vi": "Hai lá phổi hồng nối mạch máu đi qua.",
    "en": "Two pink lungs connected to a blood vessel with an arrow entering blood labelled Gets gas ?."
   }
  },
  "a-habit": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><g transform=\"translate(166,116) scale(1.6)\"><path d=\"M0,26 C-28,6 -36,-14 -20,-26 C-8,-34 0,-22 0,-14 C0,-22 8,-34 20,-26 C36,-14 28,6 0,26 Z\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"2.5\"/></g><circle cx=\"152\" cy=\"106\" r=\"4\" fill=\"#fff\"/><circle cx=\"180\" cy=\"106\" r=\"4\" fill=\"#fff\"/><path d=\"M154,122 Q166,134 178,122\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"288\" cy=\"110\" r=\"28\" fill=\"#ea580c\"/><text x=\"288\" y=\"121\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Trái tim tươi cười ở giữa và dấu chấm hỏi về thói quen tốt cho tim mỗi ngày.",
    "en": "A smiling heart in the centre with a question mark asking which daily habit is good for it."
   }
  }
 },
 "prompts": {
  "p-vein": "Mai nói tĩnh mạch đưa máu ra khỏi tim. Con sửa lại thế nào?"
 },
 "optionPics": {
  "a-habit": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"104\" cy=\"30\" r=\"13\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"97\" y1=\"27\" x2=\"101\" y2=\"29\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"111\" y1=\"27\" x2=\"107\" y2=\"29\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"104\" cy=\"37\" rx=\"4\" ry=\"3\" fill=\"#ef4444\"/><path d=\"M124,20 Q129,28 124,32 Q119,28 124,20 Z\" fill=\"#38bdf8\"/><path d=\"M84,20 Q79,28 84,32 Q89,28 84,20 Z\" fill=\"#38bdf8\"/><polygon points=\"82,46 110,46 102,74 74,74\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"80\" y1=\"74\" x2=\"64\" y2=\"90\" stroke=\"#475569\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"96\" y1=\"74\" x2=\"112\" y2=\"90\" stroke=\"#475569\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chạy quá mệt</text><text class=\"en\" x=\"100\" y=\"132\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Over-running</text></g></svg>",
    "alt": {
     "vi": "Bạn nhỏ chạy mệt lả thở dốc, trán đẫm mồ hôi.",
     "en": "A child panting and exhausted from over-running with sweat drops."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M56,58 C48,10 152,10 144,58\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"34\" r=\"12\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"95\" cy=\"32\" r=\"1.8\" fill=\"#1e293b\"/><circle cx=\"105\" cy=\"32\" r=\"1.8\" fill=\"#1e293b\"/><path d=\"M95,40 Q100,45 105,40\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"86\" y=\"48\" width=\"28\" height=\"26\" rx=\"7\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"86\" y1=\"56\" x2=\"58\" y2=\"60\" stroke=\"#475569\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"114\" y1=\"56\" x2=\"142\" y2=\"60\" stroke=\"#475569\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"93\" y1=\"74\" x2=\"84\" y2=\"90\" stroke=\"#475569\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"74\" x2=\"116\" y2=\"90\" stroke=\"#475569\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M56,60 Q100,104 144,60\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tập vừa sức</text><text class=\"en\" x=\"100\" y=\"132\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Steady play</text></g></svg>",
    "alt": {
     "vi": "Bạn nhỏ vui vẻ vận động nhảy dây vừa sức.",
     "en": "A happy child jumping rope at a healthy pace."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"116\" y=\"10\" width=\"68\" height=\"26\" rx=\"6\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"150\" y=\"29\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">23:00</text><circle cx=\"64\" cy=\"38\" r=\"14\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"58\" cy=\"40\" rx=\"3.8\" ry=\"2\" fill=\"#94a3b8\"/><ellipse cx=\"70\" cy=\"40\" rx=\"3.8\" ry=\"2\" fill=\"#94a3b8\"/><circle cx=\"58\" cy=\"37\" r=\"1.6\" fill=\"#1e293b\"/><circle cx=\"70\" cy=\"37\" r=\"1.6\" fill=\"#1e293b\"/><line x1=\"59\" y1=\"47\" x2=\"69\" y2=\"47\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"46\" y=\"54\" width=\"36\" height=\"32\" rx=\"7\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"106\" y=\"44\" width=\"66\" height=\"40\" rx=\"5\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"78\" y=\"68\" width=\"24\" height=\"12\" rx=\"4\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Thức khuya 23:00</text><text class=\"en\" x=\"100\" y=\"132\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Up late 23:00</text></g></svg>",
    "alt": {
     "vi": "Đồng hồ chỉ 23 giờ và bạn nhỏ mắt thâm đang thức khuya.",
     "en": "A clock showing 23:00 and a tired child staying up late."
    }
   }
  ]
 },
 "cards": {
  "pump": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(200,92) scale(1.3)\"><path d=\"M0,26 C-28,6 -36,-14 -20,-26 C-8,-34 0,-22 0,-14 C0,-22 8,-34 20,-26 C36,-14 28,6 0,26 Z\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"2.5\"/></g><line x1=\"156\" y1=\"86\" x2=\"93.6\" y2=\"64.6\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"86,62 94.7,61.2 92.4,68\" fill=\"#dc2626\"/><line x1=\"244\" y1=\"86\" x2=\"306.4\" y2=\"64.6\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"314,62 307.6,68 305.3,61.2\" fill=\"#dc2626\"/><line x1=\"156\" y1=\"108\" x2=\"99.4\" y2=\"131\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"92,134 98.1,127.7 100.8,134.3\" fill=\"#dc2626\"/><line x1=\"244\" y1=\"108\" x2=\"300.6\" y2=\"131\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"308,134 299.2,134.3 301.9,127.7\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tim co bóp bơm máu</text><text class=\"en\" x=\"200\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Heart pumps blood</text></g></svg>",
   "alt": {
    "vi": "Trái tim đỏ co bóp với các mũi tên đẩy máu đi khắp cơ thể.",
    "en": "A red heart pumping with arrows pushing blood out, labelled Heart pumps blood."
   }
  },
  "artery": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(104,92) scale(1.2)\"><path d=\"M0,26 C-28,6 -36,-14 -20,-26 C-8,-34 0,-22 0,-14 C0,-22 8,-34 20,-26 C36,-14 28,6 0,26 Z\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"2.5\"/></g><line x1=\"146\" y1=\"92\" x2=\"328\" y2=\"92\" stroke=\"#94a3b8\" stroke-width=\"14\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"92\" x2=\"308\" y2=\"92\" stroke=\"#fff\" stroke-width=\"3.5\"/><polygon points=\"316,92 308,95.6 308,88.4\" fill=\"#fff\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Động mạch: ra khỏi tim</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Artery: out of heart</text></g></svg>",
   "alt": {
    "vi": "Trái tim và mạch đỏ lớn mũi tên ra ngoài ghi Động mạch ra khỏi tim.",
    "en": "A heart and large red vessel with outward arrow labelled Artery out of heart."
   }
  },
  "vein": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"72\" y1=\"92\" x2=\"254\" y2=\"92\" stroke=\"#94a3b8\" stroke-width=\"14\" stroke-linecap=\"round\"/><line x1=\"86\" y1=\"92\" x2=\"234\" y2=\"92\" stroke=\"#fff\" stroke-width=\"3.5\"/><polygon points=\"242,92 234,95.6 234,88.4\" fill=\"#fff\"/><g transform=\"translate(296,92) scale(1.2)\"><path d=\"M0,26 C-28,6 -36,-14 -20,-26 C-8,-34 0,-22 0,-14 C0,-22 8,-34 20,-26 C36,-14 28,6 0,26 Z\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"2.5\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tĩnh mạch: về tim</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Vein: back to heart</text></g></svg>",
   "alt": {
    "vi": "Mạch xanh có mũi tên quay về trái tim ghi Tĩnh mạch về tim.",
    "en": "A blue vessel with an arrow returning to the heart labelled Vein back to heart."
   }
  },
  "oxygen": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(116,92) scale(1.2)\"><rect x=\"-5\" y=\"-38\" width=\"10\" height=\"24\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M-4,-16 C-26,-16 -36,8 -28,30 C-22,42 -4,36 -4,20 Z\" fill=\"#fda4af\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><path d=\"M4,-16 C26,-16 36,8 28,30 C22,42 4,36 4,20 Z\" fill=\"#fda4af\" stroke=\"#1e293b\" stroke-width=\"2.2\"/></g><line x1=\"164\" y1=\"108\" x2=\"352\" y2=\"108\" stroke=\"#94a3b8\" stroke-width=\"12\" stroke-linecap=\"round\"/><circle cx=\"212\" cy=\"78\" r=\"10\" fill=\"#38bdf8\"/><circle cx=\"246\" cy=\"88\" r=\"10\" fill=\"#38bdf8\"/><circle cx=\"282\" cy=\"76\" r=\"10\" fill=\"#38bdf8\"/><line x1=\"212\" y1=\"88\" x2=\"212\" y2=\"96\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><polygon points=\"212,104 208.4,96 215.6,96\" fill=\"#1d4ed8\"/><line x1=\"246\" y1=\"98\" x2=\"246\" y2=\"96\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><polygon points=\"246,104 242.4,96 249.6,96\" fill=\"#1d4ed8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nhận khí ô-xi ở phổi</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Gets oxygen in lungs</text></g></svg>",
   "alt": {
    "vi": "Dòng máu qua hai lá phổi nhận các bong bóng khí xanh dương ghi Ô-xi.",
    "en": "Blood passing through lungs receiving blue gas bubbles labelled Oxygen."
   }
  },
  "pulse": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"58\" y=\"128\" width=\"46\" height=\"8\" fill=\"#92400e\"/><line x1=\"62\" y1=\"136\" x2=\"62\" y2=\"164\" stroke=\"#78350f\" stroke-width=\"4\"/><line x1=\"100\" y1=\"136\" x2=\"100\" y2=\"164\" stroke=\"#78350f\" stroke-width=\"4\"/><circle cx=\"80\" cy=\"70\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"68\" y=\"88\" width=\"24\" height=\"40\" rx=\"6\" fill=\"#3b82f6\"/><rect x=\"104\" y=\"96\" width=\"26\" height=\"18\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ngồi đọc sách</text><text class=\"en\" x=\"100\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Sitting, reading</text></g><circle cx=\"300\" cy=\"64\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"300\" y1=\"80\" x2=\"290\" y2=\"124\" stroke=\"#ea580c\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"296\" y1=\"92\" x2=\"328\" y2=\"104\" stroke=\"#b45309\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"124\" x2=\"320\" y2=\"156\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"124\" x2=\"262\" y2=\"158\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"326\" cy=\"56\" r=\"4\" fill=\"#38bdf8\"/><circle cx=\"334\" cy=\"70\" r=\"3.5\" fill=\"#38bdf8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Đang chạy bộ</text><text class=\"en\" x=\"300\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Running fast</text></g></svg>",
   "alt": {
    "vi": "So sánh bạn ngồi đọc sách tim đập 80 lần mỗi phút.",
    "en": "Comparing sitting child at 80 beats per minute and running child at 110 beats per minute."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-heart-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp mỗi hoạt động vào đúng nhóm: tốt cho tim mạch hay chưa tốt cho tim mạch.",
     "en": "Sort each habit into good for your heart or not good for your heart."
    },
    "explain": {
     "vi": "Ăn rau, quả và ngủ đủ giấc giúp tim khoẻ. Đồ chiên, mặn và ngồi yên cả ngày thì chưa tốt cho tim.",
     "en": "Fruit, veg and enough sleep keep your heart healthy. Fried, salty food and sitting all day do not."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Tốt cho tim",
       "en": "Good for heart"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Chưa tốt cho tim",
       "en": "Not good for heart"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Ăn rau, quả mỗi ngày",
       "en": "Eat fruit and veg daily"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"100\" cy=\"86\" rx=\"76\" ry=\"14\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M36,78 Q56,64 76,78 Q100,66 124,78 Q146,64 166,78\" fill=\"none\" stroke=\"#22c55e\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"62\" r=\"15\" fill=\"#ef4444\" stroke=\"#475569\" stroke-width=\"1.8\"/><path d=\"M64,47 Q68,40 75,42\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"58\" r=\"16\" fill=\"#fb923c\" stroke=\"#475569\" stroke-width=\"1.8\"/><circle cx=\"100\" cy=\"45\" r=\"2.2\" fill=\"#15803d\"/><rect x=\"132\" y=\"58\" width=\"8\" height=\"18\" rx=\"3\" fill=\"#86efac\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"127\" cy=\"54\" r=\"9\" fill=\"#16a34a\"/><circle cx=\"145\" cy=\"54\" r=\"9\" fill=\"#16a34a\"/><circle cx=\"136\" cy=\"45\" r=\"10\" fill=\"#22c55e\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Ăn rau, quả</text><text class=\"en en-swap\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Fruit and veg</text></g></svg>",
      "alt": {
       "vi": "Đĩa rau xanh, táo, cam và súp lơ xanh.",
       "en": "A plate of green leaves, an apple, an orange and broccoli."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Rau, quả giúp cơ thể khoẻ mạnh, tim làm việc tốt.",
       "en": "Fruit and veg keep your body healthy and your heart working well."
      }
     },
     {
      "text": {
       "vi": "Ngủ đủ mỗi tối",
       "en": "Sleep well nightly"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"116\" y=\"14\" width=\"66\" height=\"28\" rx=\"6\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"149\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">21:00</text><path d=\"M30,22 A9,9 0 1,0 42,34 A7,7 0 1,1 30,22 Z\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.2\"/><rect x=\"20\" y=\"76\" width=\"160\" height=\"20\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"20\" y=\"60\" width=\"10\" height=\"36\" rx=\"3\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"32\" y=\"64\" width=\"28\" height=\"12\" rx=\"4\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.6\"/><circle cx=\"52\" cy=\"56\" r=\"11\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><path d=\"M47,55 Q50,58 53,55 M54,55 Q57,58 60,55\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><path d=\"M62,62 Q118,52 172,66 L172,76 L62,76 Z\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Ngủ lúc 9 giờ tối</text><text class=\"en en-swap\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Sleep at 9 p.m.</text></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ ngủ ngon trên giường lúc 9 giờ tối.",
       "en": "A child sleeping peacefully in bed at 9 PM."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Ngủ đủ giấc giúp tim đập chậm lại và nghỉ ngơi hợp lí.",
       "en": "Getting enough sleep lets your heart slow down and rest."
      }
     },
     {
      "text": {
       "vi": "Ăn nhiều đồ chiên, mặn",
       "en": "Lots of fried, salty food"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"100\" cy=\"86\" rx=\"76\" ry=\"14\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><g transform=\"rotate(-20 70 64)\"><ellipse cx=\"66\" cy=\"64\" rx=\"22\" ry=\"14\" fill=\"#b45309\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"86\" y=\"60\" width=\"18\" height=\"7\" rx=\"3.5\" fill=\"#fef3c7\" stroke=\"#475569\" stroke-width=\"1.5\"/></g><rect x=\"111\" y=\"36\" width=\"5\" height=\"28\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1\"/><rect x=\"118\" y=\"32\" width=\"5\" height=\"32\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1\"/><rect x=\"125\" y=\"36\" width=\"5\" height=\"28\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1\"/><path d=\"M106,52 L136,52 L132,80 L110,80 Z\" fill=\"#dc2626\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"150\" y=\"42\" width=\"22\" height=\"36\" rx=\"5\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"150\" y=\"36\" width=\"22\" height=\"9\" rx=\"3\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"157\" cy=\"56\" r=\"1.6\" fill=\"#94a3b8\"/><circle cx=\"165\" cy=\"60\" r=\"1.6\" fill=\"#94a3b8\"/><circle cx=\"158\" cy=\"66\" r=\"1.6\" fill=\"#94a3b8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Đồ chiên, mặn</text><text class=\"en en-swap\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Fried, salty food</text></g></svg>",
      "alt": {
       "vi": "Đĩa đùi gà rán, khoai chiên và lọ muối.",
       "en": "A plate of fried chicken, fries and a salt shaker."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Ăn nhiều đồ chiên, mặn không tốt cho tim và mạch máu.",
       "en": "Lots of fried, salty food is bad for the heart and blood vessels."
      }
     },
     {
      "text": {
       "vi": "Ngồi xem ti vi cả ngày",
       "en": "Watch TV all day"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"22\" cy=\"22\" r=\"8\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.5\"/><path d=\"M46,14 A8,8 0 1,0 54,28 A6,6 0 1,1 46,14 Z\" fill=\"#fde68a\" stroke=\"#ca8a04\" stroke-width=\"1.2\"/><rect x=\"112\" y=\"22\" width=\"72\" height=\"50\" rx=\"5\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"118\" y=\"28\" width=\"60\" height=\"38\" rx=\"3\" fill=\"#93c5fd\"/><line x1=\"140\" y1=\"72\" x2=\"134\" y2=\"84\" stroke=\"#475569\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"156\" y1=\"72\" x2=\"162\" y2=\"84\" stroke=\"#475569\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"54\" width=\"84\" height=\"20\" rx=\"8\" fill=\"#c4b5fd\" stroke=\"#475569\" stroke-width=\"1.8\"/><circle cx=\"58\" cy=\"44\" r=\"12\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><circle cx=\"54\" cy=\"43\" r=\"1.6\" fill=\"#1e293b\"/><circle cx=\"62\" cy=\"43\" r=\"1.6\" fill=\"#1e293b\"/><line x1=\"55\" y1=\"49\" x2=\"61\" y2=\"49\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><rect x=\"46\" y=\"56\" width=\"24\" height=\"18\" rx=\"6\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"12\" y=\"70\" width=\"92\" height=\"22\" rx=\"8\" fill=\"#a78bfa\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Xem ti vi cả ngày</text><text class=\"en en-swap\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">TV all day</text></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ ngồi trên ghế xem ti vi từ sáng tới tối.",
       "en": "A child sitting on a sofa watching TV from morning to night."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Ngồi yên cả ngày thì tim và cơ thể ít được hoạt động.",
       "en": "Sitting still all day gives your heart and body too little exercise."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-blood-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp bốn bước đường đi của dòng máu mang ô-xi theo đúng vòng tuần hoàn.",
     "en": "Order the four steps of blood carrying oxygen around the body."
    },
    "explain": {
     "vi": "Máu nhận ô-xi ở phổi, theo động mạch đi nuôi cơ thể rồi theo tĩnh mạch quay về tim.",
     "en": "Blood gets oxygen in the lungs, leaves via arteries to feed the body, and returns through veins."
    },
    "items": [
     {
      "text": {
       "vi": "Phổi nhận ô-xi",
       "en": "Lungs add oxygen"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"72\" y=\"14\" width=\"8\" height=\"22\" rx=\"3\" fill=\"#94a3b8\"/><ellipse cx=\"56\" cy=\"54\" rx=\"18\" ry=\"26\" fill=\"#fda4af\" stroke=\"#e11d48\" stroke-width=\"2\"/><ellipse cx=\"96\" cy=\"54\" rx=\"18\" ry=\"26\" fill=\"#fda4af\" stroke=\"#e11d48\" stroke-width=\"2\"/><circle cx=\"128\" cy=\"42\" r=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.6\"/><circle cx=\"142\" cy=\"54\" r=\"5\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.6\"/><line x1=\"116\" y1=\"68\" x2=\"162\" y2=\"68\" stroke=\"#dc2626\" stroke-width=\"8\" stroke-linecap=\"round\"/><polygon points=\"174,68 160,59 160,77\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Phổi nhận ô-xi</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Lungs add oxygen</text></g></svg>",
      "alt": {
       "vi": "Hai lá phổi truyền bong bóng ô-xi vào mạch máu.",
       "en": "Two lungs passing oxygen bubbles into a blood vessel."
      }
     },
     {
      "text": {
       "vi": "Tim bơm động mạch",
       "en": "Heart pumps out"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M56,84 C36,68 28,50 42,40 C50,34 56,42 56,48 C56,42 62,34 70,40 C84,50 76,68 56,84 Z\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><path d=\"M84,60 L156,60\" stroke=\"#dc2626\" stroke-width=\"10\" stroke-linecap=\"round\"/><polygon points=\"172,60 154,48 154,72\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tim bơm động mạch</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Heart pumps out</text></g></svg>",
      "alt": {
       "vi": "Trái tim đẩy máu đỏ theo động mạch đi ra.",
       "en": "A heart pushing red blood out through an artery."
      }
     },
     {
      "text": {
       "vi": "Nuôi khắp cơ thể",
       "en": "Feed the body"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"24\" r=\"10\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"88\" y=\"36\" width=\"24\" height=\"32\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"88\" y1=\"44\" x2=\"62\" y2=\"56\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"56,59 64,51 66,59\" fill=\"#dc2626\"/><line x1=\"112\" y1=\"44\" x2=\"138\" y2=\"56\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"144,59 134,59 136,51\" fill=\"#dc2626\"/><line x1=\"94\" y1=\"68\" x2=\"84\" y2=\"94\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"81,100 81,91 88,94\" fill=\"#dc2626\"/><line x1=\"106\" y1=\"68\" x2=\"116\" y2=\"94\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"119,100 112,94 119,91\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tới tay, chân</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">To arms and legs</text></g></svg>",
      "alt": {
       "vi": "Mạch máu nhỏ mang ô-xi tới tay và chân.",
       "en": "Small blood vessels carrying oxygen to arms and legs."
      }
     },
     {
      "text": {
       "vi": "Tĩnh mạch về tim",
       "en": "Veins return blood"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M56,84 C36,68 28,50 42,40 C50,34 56,42 56,48 C56,42 62,34 70,40 C84,50 76,68 56,84 Z\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><path d=\"M170,60 L98,60\" stroke=\"#2563eb\" stroke-width=\"10\" stroke-linecap=\"round\"/><polygon points=\"82,60 100,48 100,72\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tĩnh mạch về tim</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Veins go to heart</text></g></svg>",
      "alt": {
       "vi": "Tĩnh mạch xanh đưa máu quay trở về trái tim.",
       "en": "A blue vein bringing blood back to the heart."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Máu qua phổi lấy khí ô-xi trước khi trở về tim để bơm đi.",
     "en": "Blood picks up oxygen at the lungs first."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Sau khi chạy 1 vòng sân, nhịp mạch của An tăng từ 80 lên 108 lần mỗi phút. Vì sao tim đập nhanh hơn?",
   "en": "After running one lap, An's pulse rises from 80 to 108 beats per minute. Why does the heart beat faster?"
  },
  "points": [
   {
    "vi": "Khi chạy, cơ bắp cần nhiều ô-xi và chất dinh dưỡng hơn.",
    "en": "When running, muscles need more oxygen and nutrients."
   },
   {
    "vi": "Tim đập nhanh hơn để bơm máu mang ô-xi tới cơ bắp kịp thời.",
    "en": "The heart beats faster to pump oxygen-rich blood quickly."
   }
  ],
  "model": {
   "vi": "Khi chạy, cơ thể cần nhiều ô-xi hơn lúc nghỉ. Tim đập nhanh hơn để bơm máu mang đủ ô-xi tới tay chân.",
   "en": "When running, muscles need more oxygen than at rest. The heart beats faster to pump enough oxygen-rich blood to them."
  },
  "explain": {
   "vi": "Nhịp tim thay đổi theo nhu cầu vận động để luôn cung cấp đủ ô-xi cho toàn cơ thể.",
   "en": "Heart rate speeds up during exercise so blood delivers enough oxygen to active muscles."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"58\" y=\"128\" width=\"46\" height=\"8\" fill=\"#92400e\"/><line x1=\"62\" y1=\"136\" x2=\"62\" y2=\"164\" stroke=\"#78350f\" stroke-width=\"4\"/><line x1=\"100\" y1=\"136\" x2=\"100\" y2=\"164\" stroke=\"#78350f\" stroke-width=\"4\"/><circle cx=\"80\" cy=\"70\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"68\" y=\"88\" width=\"24\" height=\"40\" rx=\"6\" fill=\"#3b82f6\"/><rect x=\"104\" y=\"96\" width=\"26\" height=\"18\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ngồi đọc sách</text><text class=\"en\" x=\"100\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Sitting, reading</text></g><circle cx=\"300\" cy=\"64\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"300\" y1=\"80\" x2=\"290\" y2=\"124\" stroke=\"#ea580c\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"296\" y1=\"92\" x2=\"328\" y2=\"104\" stroke=\"#b45309\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"124\" x2=\"320\" y2=\"156\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"124\" x2=\"262\" y2=\"158\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"326\" cy=\"56\" r=\"4\" fill=\"#38bdf8\"/><circle cx=\"334\" cy=\"70\" r=\"3.5\" fill=\"#38bdf8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Đang chạy bộ</text><text class=\"en\" x=\"300\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Running fast</text></g></svg>",
   "alt": {
    "vi": "Chia đôi so sánh nhịp tim An ngồi nghỉ 80 lần mỗi phút và vừa chạy 108 lần mỗi phút.",
    "en": "Split panel comparing An resting at 80 beats per minute and after running at 108 beats per minute with a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-circulation", [
 {
  "q": "p-rest",
  "img": "child-reading-book",
  "h": 225,
  "alt": {
   "vi": "Một bé gái ngồi ngay ngắn bên bàn gỗ đọc sách trong căn phòng sáng.",
   "en": "A cheerful Vietnamese girl sitting calmly at a wooden desk reading a book in a bright room."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
