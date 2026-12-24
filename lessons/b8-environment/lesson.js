/* b8-environment - Natural balance and environmental protection (Science 8, Chapter VIII, Lessons 46-47, SGK KHTN 8 KNTT pp. 188-194).
 * Reuses drawing helpers from lessons/b8-environment/widgets.js so pictures and lab stay consistent.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-environment/balance-lab'].model, D = M.draw;
  var INK = '#0f172a', GREEN = '#15803d', RED = '#dc2626', BLUE = '#0369a1', AMBER = '#92400e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  var X = D.kit, K = '#334155', PURPLE = '#6d28d9';
  function pic(inner, h) { return KL.svg.card(inner, h); }
  /* labels: Vietnamese 23, English 18 (js/svg.js draws English at 0.8) */
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) { return X.rc(x, y, w, h, fill || '#fff', stroke, 12); }

  /* ---------------- figures ---------------- */
  var picHook = pic(D.hillsSvg(true), 254);
  var picHills = pic(D.hillsSvg(false), 254);
  var picBalanced = pic(D.controlSvg('balanced'), D.H.control);
  var picNoPred = pic(D.controlSvg('no_predator'), D.H.control);
  var picWater = pic(D.impactSvg('water'), D.H.impact.water);
  var picAir = pic(D.impactSvg('air'), D.H.impact.air);
  var picProtect = pic(D.protectSvg(), D.H.protect);
  var picBird = pic(D.situationSvg('wildlife'), D.H.situation.wildlife);

  /* orchard counts for four weeks (assumed numbers): a table, no curve, so the pupil reads the order */
  var ORCHARD = { worms: [200, 600, 300, 150], birds: [6, 8, 14, 9] };
  var picOrchard = pic(
    box(8, 8, 384, 190, K) + X.rc(9.5, 9.5, 381, 58, '#e2e8f0', null, 11) + X.ln(8, 68, 392, 68, K, 2) + X.ln(8, 133, 392, 133, '#cbd5e1', 2) + X.ln(156, 8, 156, 198, K, 2) +
    lab(82, 34, 'Tuần', 'Week', INK) + lab(82, 96, 'Sâu ăn lá', 'Caterpillars', GREEN) + lab(82, 161, 'Chim ăn sâu', 'Birds', '#c2410c') +
    [0, 1, 2, 3].map(function (i) {
      var x = 190 + i * 57;
      return lab(x, 46, String(i + 1), String(i + 1), INK) + lab(x, 109, String(ORCHARD.worms[i]), String(ORCHARD.worms[i]), GREEN) + lab(x, 174, String(ORCHARD.birds[i]), String(ORCHARD.birds[i]), '#c2410c');
    }).join(''), 206);

  /* mangroves on the shore, a fish between, a boat farther out: nothing says how they are linked */
  var picMangrove = pic(
    X.pa('M10,150H392V206H10Z', '#bae6fd', BLUE, 2) + X.pa('M10,150H112L150,206H10Z', '#d6a77a', '#92400e', 2) +
    [52, 112].map(function (x) {
      return X.pa('M' + x + ',118V96M' + x + ',116L' + (x - 22) + ',176M' + x + ',116L' + (x - 8) + ',178M' + x + ',116L' + (x + 8) + ',178M' + x + ',116L' + (x + 22) + ',176', 'none', '#92400e', 5) + X.el(x, 80, 34, 24, '#16a34a', '#14532d', 2);
    }).join('') +
    X.pa('M288,146H376L360,170H302Z', '#d97706', '#78350f', 2) + X.ln(330, 146, 330, 78, K, 3) + X.pa('M334,82L366,136H334Z', '#fff', K, 2) + X.at(232, 186, 0.9, X.fish('#0284c7')) +
    lab(96, 26, 'Rừng ngập mặn', 'Mangroves', GREEN) + lab(316, 26, 'Thuyền cá', 'Fishing boat', '#c2410c'), 216);

  /* summary map */
  function ripple(x0, mid, a, lag) { var p = []; for (var i = 0; i <= 40; i++) p.push([x0 + i * 3.7, mid - a * Math.sin(i / 40 * 4 * Math.PI - lag)]); return p; }
  var mapPic = pic(
    box(8, 8, 188, 150, BLUE, '#e0f2fe') + box(204, 8, 188, 150, '#b91c1c', '#fee2e2') + box(8, 168, 384, 124, GREEN, '#dcfce7') +
    lab(102, 40, 'Cân bằng', 'Balance', BLUE) + lab(298, 40, 'Mất cân bằng', 'Imbalance', '#b91c1c') +
    X.poly(ripple(28, 104, 18, 0), BLUE, 4) + X.poly(ripple(28, 134, 9, 1), '#b91c1c', 4, 'stroke-dasharray="7 6"') +
    X.at(240, 148, 0.9, X.stump()) + X.at(270, 148, 0.9, X.stump()) + X.at(340, 148, 0.75, X.plant()) +
    lab(200, 196, 'Bảo vệ môi trường', 'Protecting nature', GREEN) +
    X.at(66, 282, 1, X.bin('#38bdf8')) + X.at(152, 284, 0.85, X.turbine()) + X.at(214, 282, 1, X.panel()) + X.at(312, 284, 0.9, X.tree()) + X.at(350, 284, 0.9, X.tree()), 300);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, units 7.5 "Ecosystem Dynamics" and 7.6 "Earth's Resources and Human Impact", CC BY-NC 4.0; words and pictures our own) */
  function rice(x, y) {
    return '<g class="rice"><path d="M' + x + ',' + y + ' l-7,-30 M' + x + ',' + y + ' l0,-36 M' + x + ',' + y + ' l7,-30" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round"/></g>';
  }
  function snail(x, y) {
    return '<g class="snail"><path d="M' + (x - 13) + ',' + (y + 6) + ' Q' + x + ',' + (y + 11) + ' ' + (x + 14) + ',' + (y + 6) + '" stroke="#a16207" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<circle cx="' + x + '" cy="' + (y - 2) + '" r="9" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' +
      '<path d="M' + x + ',' + (y - 2) + ' m-4,0 a4,4 0 1 1 4,4" stroke="#92400e" stroke-width="1.6" fill="none"/></g>';
  }
  function duck(x, y) {
    return '<g class="duck"><ellipse cx="' + x + '" cy="' + y + '" rx="24" ry="14" fill="#fff" stroke="#475569" stroke-width="2"/>' +
      '<circle cx="' + (x + 20) + '" cy="' + (y - 16) + '" r="10" fill="#fff" stroke="#475569" stroke-width="2"/>' +
      '<path d="M' + (x + 29) + ',' + (y - 18) + ' l11,3 l-11,4 z" fill="#f97316"/><circle cx="' + (x + 23) + '" cy="' + (y - 18) + '" r="1.8" fill="' + INK + '"/></g>';
  }
  /* a field with many golden apple snails; ducks are added; snails and rice are only "?" */
  var picDuckSnails = pic(
    lab(200, 26, 'Thả thêm vịt (minh hoạ)', 'Ducks added (illustration)', BLUE) +
    box(14, 66, 168, 104, GREEN, '#ecfccb') + box(218, 66, 168, 104, GREEN, '#ecfccb') +
    rice(42, 150) + rice(98, 150) + rice(154, 150) + snail(54, 100) + snail(98, 92) + snail(142, 104) + snail(70, 136) + snail(126, 140) + snail(164, 124) +
    arrow(186, 118, 213, 118, BLUE, 4) +
    rice(242, 150) + rice(360, 150) + duck(276, 116) + lab(338, 118, '?', '?', PURPLE, 34) +
    lab(98, 194, 'Nhiều ốc', 'Many snails', AMBER) + lab(302, 194, 'Ốc? Lúa?', 'Snails? Rice?', PURPLE), 228);
  function tree(x, y, s, c) {
    return '<g class="tree" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-4" y="-6" width="8" height="26" fill="#92400e"/>' +
      '<circle cx="0" cy="-20" r="18" fill="' + (c || '#16a34a') + '" stroke="#14532d" stroke-width="2"/></g>';
  }
  function stump(x, y) { return '<rect class="stump" x="' + (x - 7) + '" y="' + (y - 10) + '" width="14" height="10" rx="2" fill="#a16207" stroke="#78350f" stroke-width="1.5"/>'; }
  function sprout(x, y) { return '<path class="sprout" d="M' + x + ',' + y + ' l0,-26 M' + x + ',' + (y - 16) + ' q-10,-8 -14,-2 M' + x + ',' + (y - 22) + ' q10,-8 14,-2" stroke="' + GREEN + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>'; }
  /* old forest -> cut down, saplings planted -> how long until balance returns? (the picture does not say) */
  var picRecovery = pic(
    lab(200, 26, 'Minh hoạ', 'Illustration', K) +
    box(10, 58, 110, 112, GREEN, '#f0fdf4') + box(145, 58, 110, 112, AMBER, '#fffbeb') + box(280, 58, 110, 112, PURPLE, '#faf5ff') +
    tree(40, 142, 1.3, '#15803d') + tree(88, 142, 1.4, '#166534') + tree(64, 150, 1, '#22c55e') +
    '<path d="M44,74 q5,-6 10,0 q5,-6 10,0 M78,68 q5,-6 10,0 q5,-6 10,0" stroke="' + INK + '" stroke-width="2" fill="none"/>' +
    arrow(122, 112, 143, 112, RED, 4) +
    stump(166, 152) + stump(234, 152) + sprout(184, 152) + sprout(200, 152) + sprout(216, 152) +
    arrow(257, 112, 278, 112, K, 4) +
    lab(335, 128, '?', '?', PURPLE, 44) +
    lab(65, 196, 'Rừng già', 'Old forest', GREEN) + lab(200, 196, 'Cây non', 'Saplings', AMBER) + lab(335, 196, 'Bao lâu?', 'How long?', PURPLE), 228);
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-environment',
    version: 5,
    minutes: 30,
    summary: q('Hiểu cân bằng tự nhiên và khống chế sinh học; dự đoán hậu quả khi một thành phần môi trường thay đổi và chọn biện pháp bảo vệ phù hợp.',
      'Understand natural balance and biological control; predict consequences when an environmental component changes and choose matching protection actions.'),

    terms: [
      { vi: 'cân bằng tự nhiên', en: 'natural balance', note: q('trạng thái ổn định tự nhiên của các cấp độ tổ chức sống thích nghi với môi trường', 'natural stable state of living systems adapted to their environment') },
      { vi: 'khống chế sinh học', en: 'biological control', note: q('số lượng cá thể của quần thể này bị khống chế ở mức nhất định bởi quần thể kia', 'one population keeping another population\'s numbers in check') },
      { vi: 'ô nhiễm môi trường', en: 'environmental pollution', note: q('sự biến đổi tính chất môi trường vượt mức chuẩn, gây hại cho sức khoẻ và sinh vật', 'harmful change in air, water or soil quality threatening health and wildlife') },
      { vi: 'biến đổi khí hậu', en: 'climate change', note: q('sự thay đổi lâu dài của nhiệt độ và thời tiết toàn cầu, chủ yếu do khí nhà kính tăng', 'long-term shift in global temperatures and weather, largely driven by greenhouse gases') },
      { vi: 'năng lượng tái tạo', en: 'renewable energy', note: q('nguồn năng lượng sạch ít gây ô nhiễm như năng lượng gió và năng lượng mặt trời', 'clean, replenishable energy sources such as wind and solar power') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Chuyện con vịt suýt chết rét giải thích giới hạn sinh thái', en: 'Cold duck story explaining ecological limits and factors' },
        url: 'https://www.youtube.com/watch?v=KU5SjSo_kmQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm và bốn loại môi trường sống của sinh vật', en: 'Definition and four main habitats of organisms' },
        url: 'https://www.youtube.com/watch?v=Di2dJClLRXc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhân tố sinh thái vô sinh, hữu sinh và giới hạn sinh thái', en: 'Abiotic, biotic factors and ecological tolerance' },
        url: 'https://www.youtube.com/watch?v=UIO0tnNc_Dc' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Con người tác động tới hệ sinh thái thế nào (tiếng Anh)', 'Human Impact on Ecosystems and Biodiversity'), url: search('human impact on ecosystems biodiversity conservation middle school') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Ở một vùng rừng núi, người ta chặt sạch rừng đầu nguồn để lấy gỗ. Mùa mưa năm sau, ngôi làng dưới chân núi bị lũ quét và đất sạt lở nặng hơn những năm trước.',
          'In a mountain valley, all upstream forest trees are logged. The next rainy season, the village below is hit by worse flash floods and landslides than in earlier years.'),
        figure: { svg: picHook, alt: q('Hai sườn đồi cùng gặp mưa: bên trái còn rừng, bên phải chỉ còn gốc cây. Dưới chân mỗi đồi có một ngôi nhà và dấu hỏi.', 'Two hillsides in the same rain: trees on the left, only stumps on the right. Each has a house at the foot and a question mark.') },
        prompt: q('Vì sao chặt rừng trên núi có thể làm lũ quét và sạt lở ở ngôi làng dưới chân núi nặng hơn?', 'Why can cutting the forest on a mountain make flash floods and landslides worse in the village below?'),
        options: [
          { text: q('Mất tán và rễ cây giữ đất, nước mưa dồn nhanh xuống', 'Without roots and canopy to hold soil, rain rushes down') },
          { text: q('Không có bóng cây nên nước mưa bốc hơi chậm, đọng mãi trên đỉnh', 'Without tree shade, rainwater evaporates slower and stays pooled on top') },
          { text: q('Chặt cây làm sườn núi dốc hơn hẳn nên nước chảy xuống nhanh hơn', 'Cutting trees makes the slope itself much steeper, so water runs faster') },
          { text: q('Rễ cây vốn làm đất tơi xốp nên chặt rừng giúp đất sườn dốc nén chặt hơn', 'Tree roots loosen mountain soil, so clearing forest packs the slope tighter') }
        ],
        answer: 0,
        reveal: q('Tán lá cản bớt sức mưa. Rễ cây giữ đất và giúp nước ngấm xuống. Mất rừng, nước dồn xuống nhanh và cuốn theo đất, nên lũ quét và sạt lở dễ nặng hơn.',
          'Leaves soften the rain. Roots hold the soil and help water soak in. Without the forest, water rushes down and carries soil with it, so flash floods and landslides can get worse.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Mô hình có ba phần. Phần nào con cũng **đoán trước** rồi mới xem kết quả. Đoán khác kết quả thì con thử câu khác hoặc làm lại từ đầu.',
          'The lab has three parts. In each one you **predict first**, then see the result. If it differs from your prediction, try another question or start again.'),
        widget: 'b8-environment/balance-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Cân bằng tự nhiên**, con dự đoán, xem hai đồ thị và thấy dự đoán của mình khớp với mô hình.', 'In **1. Natural balance**, predict, look at both graphs and find that your prediction fits the model.') },
          { id: 'control', auto: true, text: q('Vẫn ở phần 1, con xem cả hai đồ thị rồi chọn đúng câu đọc đồ thị ngay lần đầu.', 'Still in part 1, look at both graphs, then choose the sentence that reads them correctly at the first try.') },
          { id: 'impact', auto: true, text: q('Ở phần **2. Chuỗi hậu quả**, với mỗi tác động con đoán hậu quả trước rồi mới xem. Đoán đúng cả 3 trong một lượt.', 'In **2. Impact chains**, predict the consequence of each impact before you look. Get all 3 right in one round.') },
          { id: 'action', auto: true, text: q('Ở phần **3. Chọn cách bảo vệ**, con chọn đúng ngay lần đầu ở ít nhất 2/3 tình huống.', 'In **3. Pick the fix**, choose correctly at the first try in at least 2 of 3 situations.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('**Cân bằng tự nhiên** là trạng thái ổn định của các cấp tổ chức sống, duy trì nhờ **khống chế sinh học**.',
            '**Natural balance** is the stable state of living systems, maintained through **biological control**.') },
          { type: 'chain', title: q('Cân bằng tự nhiên và khống chế sinh học', 'Natural balance and biological control'), items: [
            { svg: picBalanced, alt: q('Đồ thị mô hình: số thỏ tuyết (đường liền) và số linh miêu (đường đứt) cùng lên xuống trong một khoảng.', 'Model graph: hares (solid line) and lynx (dashed line) both go up and down within a range.'),
              text: q('**Khống chế sinh học**: loài này kìm số lượng loài kia trong một khoảng nhất định, như linh miêu với thỏ tuyết.', '**Biological control**: one species holds the numbers of another within a range, like lynx and hares.') },
            { svg: picNoPred, alt: q('Đồ thị mô hình khi hết linh miêu: số thỏ tăng vọt rồi giảm mạnh.', 'Model graph without lynx: hares shoot up, then drop sharply.'),
              text: q('Hết **thiên địch**, số thỏ trong mô hình tăng vọt rồi tụt. Vì vậy nhà nông giữ thiên địch để bớt phun thuốc.', 'Without **natural enemies**, hares in the model shoot up, then crash. So farmers keep natural enemies and spray less.') }
          ] },
          { type: 'check', question: { id: 'b8-en-c1', type: 'mcq', kind: 'explain',
            figure: { svg: picOrchard, alt: q('Bảng đếm bốn tuần. Sâu ăn lá: 200, 600, 300, 150 con. Chim ăn sâu: 6, 8, 14, 9 con.', 'Counts over four weeks. Caterpillars: 200, 600, 300, 150. Birds: 6, 8, 14, 9.') },
            prompt: q('Bảng ghi số sâu ăn lá và số chim ăn sâu trong một vườn cây qua bốn tuần (giả sử). Lời giải thích nào hợp số liệu nhất?', 'The table shows leaf-eating caterpillars and the birds that eat them in an orchard over four weeks (assumed). Which explanation fits the data best?'),
            options: [
              { text: q('Nhiều sâu nên chim kéo tới đông, rồi chim ăn làm sâu bớt đi', 'Many caterpillars drew more birds, then the birds ate them down'), correct: true, feedback: q('Đúng rồi. Sâu tăng trước, chim đông lên sau, rồi sâu giảm và chim cũng bớt. Hai loài kìm nhau, không loài nào tăng mãi.', 'Right. Caterpillars rose first, birds followed, then caterpillars fell and birds eased too. Each keeps the other in check.') },
              { text: q('Chim đông lên trước nên sâu mới sinh sôi nhiều hơn hẳn', 'Birds increased first, and that made caterpillars multiply'), feedback: q('Xem lại thứ tự: tuần 2 sâu đã lên 600 mà chim mới có 8 con. Sâu tăng trước.', 'Check the order: in week 2 caterpillars were already at 600 with only 8 birds. Caterpillars rose first.') },
              { text: q('Chim và sâu tranh nhau ăn lá nên cả hai cùng giảm dần', 'Birds and caterpillars competed for leaves, so both fell'), feedback: q('Chim trong bảng ăn sâu, không ăn lá. Tuần 3 chim còn tăng lên 14 con.', 'These birds eat caterpillars, not leaves. In week 3 the birds even rose to 14.') }
            ],
            explain: q('Con mồi tăng thì loài ăn nó có thể tăng theo, rồi kéo số con mồi xuống. Nhờ vậy số sâu và số chim khó tăng mãi.', 'When prey rises, its predator may rise too and then bring the prey down. That way neither number can easily keep growing.') } },
          { type: 'chain', title: q('Nguyên nhân gây mất cân bằng và ô nhiễm môi trường', 'Causes of imbalance and environmental pollution'), items: [
            { svg: picWater, alt: q('Ống của nhà máy đổ nước thải màu nâu xuống sông có hai con cá.', 'A factory pipe pours brown wastewater into a river with two fish.'),
              text: q('Xả nước thải, rác thải chưa xử lí, thuốc bảo vệ thực vật và mầm bệnh làm **ô nhiễm** đất, nước.', 'Untreated wastewater, trash, pesticides and pathogens **pollute** soil and water.') },
            { svg: picAir, alt: q('Khói từ ống khói nhà máy và từ ô tô bay lên, bên cạnh là nhiệt kế có mũi tên đi lên.', 'Smoke rises from a factory chimney and a car, next to a thermometer with an arrow pointing up.'),
              text: q('Đốt nhiều than, xăng dầu thải ra bụi mịn gây **ô nhiễm không khí** và khí nhà kính gây **biến đổi khí hậu**.', 'Burning a lot of coal, petrol and oil releases fine dust that causes **air pollution** and greenhouse gases that drive **climate change**.') }
          ] },
          { type: 'check', question: { id: 'b8-en-c2', type: 'mcq', kind: 'predict',
            prompt: q('Một nhà máy xả nước thải độc chưa xử lí ở giữa dòng sông. Làng A ở phía thượng nguồn, làng B ở phía hạ nguồn. Nơi nào dễ bị hại hơn?', 'A factory releases untreated toxic wastewater midway along a river. Village A is upstream, village B is downstream. Which is more likely to be harmed?'),
            options: [
              { text: q('Làng B, vì nước cuốn chất độc xuôi xuống hạ nguồn', 'Village B, because water carries the toxins downstream'), correct: true, feedback: q('Đúng rồi. Chất độc theo dòng xuống làng B. Càng xa có thể càng loãng, nhưng chưa chắc đã an toàn.', 'Right. The flow carries toxins to village B. They may thin out with distance, but that does not make the water safe.') },
              { text: q('Làng A, vì chất độc ngấm ngược lên phía thượng nguồn', 'Village A, because toxins soak back towards the source'), feedback: q('Nước sông chảy từ thượng nguồn xuống hạ nguồn nên phần lớn chất độc đi xuôi dòng.', 'River water runs from upstream to downstream, so most toxins travel down with it.') },
              { text: q('Không nơi nào, vì sông đang chảy thì tự sạch được hết', 'Neither, because a flowing river cleans itself completely'), feedback: q('Sông chỉ tự làm sạch được có hạn. Nhiều chất độc quá thì sông không kịp làm sạch.', 'A river can clean itself only up to a point. Too much toxic waste overwhelms it.') }
            ],
            explain: q('Nước mang chất ô nhiễm đi theo dòng chảy. Vì vậy nước thải phải được xử lí trước khi xả ra sông.', 'Flowing water carries pollutants along. That is why wastewater must be treated before it reaches a river.') } },
          { type: 'chain', title: q('Biện pháp bảo vệ môi trường và động vật hoang dã', 'Protecting the environment and wildlife'), items: [
            { svg: picProtect, alt: q('Ba khung: thùng rác, tua-bin gió với tấm pin mặt trời, và rừng cây.', 'Three frames: waste bins, a wind turbine with a solar panel, and forest trees.'),
              text: q('Hạn chế ô nhiễm bằng cách **xử lí chất thải**, dùng **năng lượng tái tạo** (gió, mặt trời) và **trồng cây xanh**.', 'Curb pollution by **treating waste**, using **renewable energy** (wind, solar) and **planting trees**.') },
            { svg: picBird, alt: q('Một con chim quý màu cam bên hai cây xanh.', 'A rare orange bird beside two green trees.'),
              text: q('Bảo vệ **động vật hoang dã** có nguy cơ tuyệt chủng bằng cách ngăn săn bắt, giữ rừng và vận động mọi người.', 'Protect endangered **wildlife** by stopping poaching, keeping forests and involving people.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Mỗi ngày con có thể **phân loại rác**, bớt dùng điện nước. Ra suối hay vào rừng, luôn **có người lớn**. Mùa mưa lũ, tránh xa sườn dốc và nước chảy xiết.',
            'Every day you can **sort waste** and use less power and water. Near streams or forests, always **have an adult with you**. In flood season, keep away from steep slopes and fast water.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic, alt: q('Ba khung: cân bằng (hai đường lên xuống đều), mất cân bằng (gốc cây và nhà máy), bảo vệ môi trường (thùng rác, điện gió, pin mặt trời, cây xanh).', 'Three frames: balance (two regular waves), imbalance (tree stumps and a factory), protecting nature (a bin, wind power, a solar panel, trees).'), caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picBalanced, alt: q('Số thỏ tuyết và linh miêu cùng lên xuống trong một khoảng.', 'Hares and lynx go up and down within a range.'), text: q('Khống chế sinh học giúp các quần thể giữ mức cân bằng.', 'Biological control keeps populations in balance.') },
          { svg: picHills, alt: q('Hai sườn đồi trong mưa: bên trái còn rừng, bên phải chỉ còn gốc cây.', 'Two hillsides in the rain: trees on the left, only stumps on the right.'), text: q('Phá rừng, săn bắt quá mức có thể làm mất cân bằng tự nhiên.', 'Clearing forests and overhunting can upset natural balance.') },
          { svg: picWater, alt: q('Ống nhà máy đổ nước thải xuống sông.', 'A factory pipe pours wastewater into a river.'), text: q('Rác thải, hoá chất và khí thải gây ô nhiễm, biến đổi khí hậu.', 'Waste, chemicals and emissions pollute and warm the climate.') },
          { svg: picProtect, alt: q('Thùng rác, điện gió và pin mặt trời, rừng cây.', 'Waste bins, wind and solar power, forest trees.'), text: q('Xử lí chất thải, năng lượng sạch và bảo vệ rừng, động vật.', 'Treat waste, use clean energy and protect wildlife.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Khi một loài biến mất, nhiều loài khác trong lưới thức ăn có thể bị ảnh hưởng theo.', 'When one species disappears, many others in the food web can be affected.') },
          { lesson: 'b8-populations-communities', note: q('Giữ môi trường sống giúp các quần thể có đủ chỗ ở, thức ăn và quần xã giữ được nhiều loài.', 'Keeping habitats gives populations room and food, and helps communities keep many species.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'b8-en-p1', type: 'mcq', kind: 'explain',
            prompt: q('Ngọn rau trong vườn bị rệp bám. Cả ba cách dưới đây đều có thể làm bớt rệp. Cách nào là **khống chế sinh học**?', 'Aphids cover the young shoots in a vegetable bed. All three methods below can reduce them. Which one is **biological control**?'),
            options: [
              { text: q('Thả thêm bọ rùa, loài ăn rệp, vào luống rau', 'Release ladybirds, which feed on aphids, into the bed'), correct: true, feedback: q('Đúng rồi. Bọ rùa là sinh vật sống, nó ăn rệp và kìm số rệp lại.', 'Right. Ladybirds are living things that eat aphids and hold their numbers down.') },
              { text: q('Xịt nước sạch thật mạnh cho rệp rơi khỏi ngọn rau', 'Spray clean water hard so aphids fall off the shoots'), feedback: q('Cách này không dùng hoá chất, nhưng nước không phải là sinh vật kìm rệp.', 'This uses no chemicals, but water is not a living thing that checks aphids.') },
              { text: q('Ngắt bỏ những ngọn rau đang bị rệp bám dày nhất', 'Pick off and remove the shoots with the most aphids'), feedback: q('Đây là bắt bỏ bằng tay. Khống chế sinh học là dùng loài này để kìm loài khác.', 'This is removal by hand. Biological control uses one species to check another.') }
            ],
            explain: q('Không phun thuốc chưa chắc đã là khống chế sinh học. Phải có một loài sinh vật kìm số lượng của loài khác.', 'Avoiding sprays is not enough to be biological control. One living species must hold down the numbers of another.') },

          { id: 'b8-en-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Bèo tây là loài ngoại lai xâm hại. Trên một hồ (giả sử), bèo phủ 5 %, rồi 20 %, rồi 70 % mặt nước trong ba tháng. Loài nào dễ gặp khó trước?', 'Water hyacinth is an invasive plant. On one lake (assumed) it covers 5%, then 20%, then 70% of the surface in three months. Which species is likely to struggle first?'),
            options: [
              { text: q('Rong sống chìm, vì bèo che mất nhiều ánh sáng', 'Underwater plants, as the mat blocks much light'), correct: true, feedback: q('Đúng rồi. Rong cần ánh sáng để quang hợp. Mặt hồ bị phủ kín dần thì rong dễ yếu và chết bớt.', 'Right. Underwater plants need light for photosynthesis. As the mat spreads, they may weaken and die back.') },
              { text: q('Bèo tây, vì mọc quá nhanh thì sẽ tự chết hết', 'Water hyacinth, as growing fast makes it die out'), feedback: q('Bèo có thể chậm lại khi hết chỗ, nhưng số liệu cho thấy nó vẫn đang lan rất nhanh.', 'It may slow down when space runs out, but the data show it is still spreading fast.') },
              { text: q('Chim bay trên hồ, vì bèo làm hồ bị cạn nước', 'Birds over the lake, as the plants drain the water'), feedback: q('Số liệu chỉ nói bèo phủ mặt nước, không cho biết hồ cạn. Loài cần ánh sáng dưới nước bị ảnh hưởng trước.', 'The data only show cover on the surface, not a drying lake. Species that need light under water are affected first.') }
            ],
            explain: q('Loài ngoại lai xâm hại có thể lan nhanh, chiếm chỗ và ánh sáng, làm loài bản địa khó sống. Không thả cây, con lạ ra hồ, sông.', 'An invasive species can spread fast and take space and light, making life hard for native species. Never release foreign plants or animals into lakes or rivers.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-en-whatif-duck-snails', 'what-if', q('Ruộng lúa đã cứng cây có nhiều ốc bươu vàng (minh hoạ). Nông dân thả đàn vịt ăn ốc vào ruộng. Số ốc và cây lúa có thể đổi thế nào?', 'A rice field with sturdy plants has many golden apple snails (illustrative). The farmer lets in ducks that eat snails. How may the snails and the rice change?'),
            { svg: picDuckSnails, alt: q('Ruộng nhiều ốc bươu vàng bên trái, mũi tên thả vịt sang khung ruộng có chú vịt và dấu hỏi về ốc và lúa bên phải (minh hoạ).', 'Snail-filled rice field on the left, arrow adding ducks to a field with a duck and question marks for snails and rice (illustrative).') }, [
              [q('Ốc giảm nhưng thường vẫn còn, lúa có thể ít bị phá hơn', 'Snails drop but some usually stay; rice may suffer less'), q('Đúng. Vịt kìm số ốc xuống thấp. Chỉ thả khi lúa đã cứng cây, vì vịt có thể làm hỏng mạ non.', 'Right. Ducks hold snails at a low number. Release them only when plants are sturdy, as ducks can damage young seedlings.')],
              [q('Ốc hết sạch ngay, từ đó ruộng không bao giờ có ốc nữa', 'Snails vanish at once and never return to that field'), q('Vịt không tìm được hết ốc. Ốc còn sót hoặc theo nước vào có thể sinh sôi lại.', 'Ducks cannot find every snail. Survivors, or snails arriving with water, can multiply again.')],
              [q('Ốc giữ nguyên, vì vịt chỉ ăn thóc chứ không ăn con ốc', 'Snails stay the same, as ducks eat grain, never snails'), q('Đề cho biết đàn vịt này ăn ốc, nên số ốc sẽ bớt đi.', 'The question says these ducks eat snails, so snail numbers will fall.')]
            ], q('Vịt là thiên địch của ốc. Chúng giữ ốc ở mức thấp chứ không diệt sạch. Phải đợi lúa cứng cây mới thả.', 'Ducks are natural enemies of snails. They keep numbers low rather than wiping snails out. Wait until rice plants are sturdy.')),

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.6, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-en-err-instant-recovery', 'find-error', q('Bạn Tùng nói: “Cứ chặt hết một cánh rừng già rồi trồng ngay cây non thay thế thì chỉ một năm sau cân bằng tự nhiên sẽ hồi phục nguyên vẹn.” Tùng sai ở đâu?', 'Tung says: "Clear-cut an old forest and plant saplings right away, and natural balance will fully recover within one year." Where is Tung wrong?'),
            { svg: picRecovery, alt: q('Minh hoạ ba khung: rừng già, rừng bị chặt và trồng cây non, rồi dấu hỏi rừng phục hồi sau bao lâu.', 'Illustration in three boxes: an old forest, the cut forest with saplings planted, then a question mark asking how long recovery takes.') }, [
              [q('Sai ở thời gian: rừng và các loài cần rất nhiều năm để trở lại', 'The time: a forest and its species need very many years to return'), q('Đúng. Cây lớn, đất rừng và các loài vật không thể trở lại đủ sau một năm.', 'Right. Big trees, forest soil and animals cannot all return within one year.')],
              [q('Sai ở số cây: trồng gấp đôi số cây đã chặt thì một năm là đủ', 'The number: planting twice as many trees would do it in one year'), q('Nhiều cây non hơn vẫn là cây non. Rừng già không chỉ là số cây.', 'More saplings are still saplings. An old forest is more than a tree count.')],
              [q('Sai ở cách làm: cây con trồng lại sau khi chặt thì không lớn được', 'The method: saplings planted after cutting can never grow tall'), q('Cây non vẫn lớn được và trồng rừng rất có ích, chỉ là cần nhiều thời gian.', 'Saplings do grow and replanting helps a lot. It just takes a long time.')]
            ], q('Một nghiên cứu năm 2021 về rừng nhiệt đới mọc lại ước tính: số loài cây cần khoảng 25 đến 60 năm mới gần như cũ. Để có lại gần đúng những loài cũ thì cần hơn 120 năm.', 'A 2021 study of regrowing tropical forests estimates that the number of tree species takes about 25 to 60 years to come close to before. Getting nearly the same mix of species back takes more than 120 years.')),

          { id: 'b8-en-p3', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi hành động vào nhóm **Gây ô nhiễm / mất cân bằng** hoặc **Bảo vệ môi trường**.', 'Sort each action into **Causes pollution / imbalance** or **Protects the environment**.'),
            buckets: [
              { id: 'harm', label: q('Gây ô nhiễm / mất cân bằng', 'Causes pollution / imbalance') },
              { id: 'help', label: q('Bảo vệ môi trường', 'Protects the environment') }
            ],
            items: [
              { text: q('Ủ vỏ rau quả thừa thành phân hữu cơ bón cho vườn cây', 'Composting vegetable scraps into organic garden fertilizer'), bucket: 'help', feedback: q('Ủ phân hữu cơ giảm lượng rác chôn lấp và trả chất dinh dưỡng lại cho đất.', 'Composting cuts landfill waste and returns nutrients safely to soil.') },
              { text: q('Vứt pin cũ và vỏ chai thuốc trừ sâu xuống mương nước', 'Tossing used batteries and pesticide bottles into a ditch'), bucket: 'harm', feedback: q('Kim loại nặng và hoá chất có thể rò rỉ từ pin, vỏ chai, làm ô nhiễm đất và nước.', 'Heavy metals and chemicals can leak out and pollute soil and water.') },
              { text: q('Mang túi vải và bình nước cá nhân thay đồ nhựa dùng một lần', 'Carrying cloth bags and reusable bottles instead of single-use plastic'), bucket: 'help', feedback: q('Giảm rác nhựa ngay từ nguồn giúp hạn chế ô nhiễm đất và đại dương.', 'Cutting single-use plastic at the source reduces land and ocean waste.') },
              { text: q('Đốt rơm rạ và túi ni-lông ngoài trời sát khu dân cư', 'Burning straw and plastic bags outdoors beside homes'), bucket: 'harm', feedback: q('Đốt rơm rạ và nhựa thải bụi mịn, khí độc hại cho đường hô hấp và môi trường.', 'Burning straw and plastic emits fine dust and toxic fumes harmful to health and air.') }
            ],
            explain: q('Ủ phân hữu cơ và giảm nhựa dùng một lần giúp bảo vệ môi trường; vứt chất độc hại và đốt rác nhựa gây ô nhiễm.', 'Composting and cutting single-use plastic protect nature; dumping toxins and burning plastic pollute it.') },

          { id: 'b8-en-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Khang nói: "Rác thải y tế và phân động vật chỉ cần đổ ra bãi đất trống là tự sạch, không gây hại gì." Vì sao Khang nói sai?', 'Khang says: "Medical waste and animal manure dumped on an open lot clean themselves harmlessly." Why is Khang wrong?'),
            options: [
              { text: q('Mưa có thể cuốn mầm bệnh trong rác đi nơi khác', 'Rain can carry germs from the waste elsewhere'), correct: true, feedback: q('Đúng rồi. Mầm bệnh theo nước ngấm vào đất, chảy ra mương, giếng. Nếu thấy kim tiêm, bông băng, con không chạm vào mà báo người lớn.', 'Right. Germs travel with the water into soil, ditches and wells. If you see needles or bandages, do not touch them; tell an adult.') },
              { text: q('Rác chỉ có mùi hôi, còn đất và nước thì không sao', 'It only smells bad; soil and water stay unharmed'), feedback: q('Mùi chỉ là phần con ngửi thấy. Nước mưa vẫn đưa chất bẩn và mầm bệnh từ rác ngấm xuống đất.', 'The smell is only the part you notice. Rain still takes dirt and germs from the waste down into the soil.') },
              { text: q('Phơi nắng vài hôm là mọi mầm bệnh trong rác chết hết', 'A few sunny days kill every germ in the waste'), feedback: q('Nắng có thể diệt một phần, nhưng mầm bệnh ở bên trong vẫn còn và nước mưa cuốn chúng đi. Không tự chạm vào, báo người lớn.', 'Sun may kill some germs, but those inside survive and rain washes them away. Never touch it; tell an adult.') }
            ],
            explain: q('Rác y tế phải được gom và xử lí riêng, phân động vật phải được ủ đúng cách. Trẻ em không tự chạm vào kim tiêm, bông băng.', 'Medical waste must be collected and treated separately, and manure must be composted properly. Children must never touch needles or bandages.') },

          { id: 'b8-en-p5', type: 'mcq', kind: 'explain',
            prompt: q('Một nhà máy nhiệt điện than xây ống khói cao gấp đôi nhưng vẫn đốt lượng than như cũ. Vì sao cách này không giúp hạn chế biến đổi khí hậu?', 'A coal power plant doubles the height of its chimney but burns the same amount of coal. Why does this not help limit climate change?'),
            options: [
              { text: q('Vì lượng CO₂ thải ra vẫn như cũ, chỉ bay xa hơn', 'The CO₂ released is the same; it only drifts farther'), correct: true, feedback: q('Đúng rồi. Muốn bớt CO₂ thì phải đốt ít than, dầu đi, ví dụ dùng thêm điện gió, điện mặt trời.', 'Right. Cutting CO₂ means burning less coal and oil, for example by using more wind and solar power.') },
              { text: q('Vì khói lên cao sẽ làm thủng tầng ozone nhiều hơn', 'Higher smoke tears a bigger hole in the ozone layer'), feedback: q('Lỗ thủng tầng ozone chủ yếu do các chất CFC. Trái Đất nóng lên chủ yếu do CO₂ và các khí nhà kính khác giữ nhiệt. Đó là hai chuyện khác nhau.', 'The ozone hole comes mainly from CFCs. Warming comes mainly from CO₂ and other greenhouse gases trapping heat. They are two different problems.') },
              { text: q('Vì khói nóng ở trên cao trực tiếp đốt nóng bầu trời', 'Hot smoke high up directly heats the whole sky'), feedback: q('Khói nguội đi rất nhanh. CO₂ gây nóng lên vì nó giữ nhiệt toả ra từ mặt đất.', 'Smoke cools quickly. CO₂ causes warming because it traps heat given off by the ground.') }
            ],
            explain: q('Ống khói cao có thể bớt khói bụi ở gần nhà máy, nhưng tổng lượng CO₂ không đổi nên Trái Đất vẫn tiếp tục nóng lên.', 'A tall chimney may reduce smoke near the plant, but total CO₂ does not change, so the warming goes on.') },

          { id: 'b8-en-p6', type: 'mcq', kind: 'explain',
            prompt: q('Một loài khỉ chỉ còn 70 con trong rừng (giả sử). Có bạn nói: "Đưa hết vào vườn thú là đủ". Điều gì vườn thú khó thay được nhất?', 'Only 70 monkeys of one species remain in the wild (assumed). Someone says, "Moving them all to a zoo is enough." What can a zoo hardly replace?'),
            options: [
              { text: q('Việc loài khỉ làm trong rừng, như phát tán hạt cây', 'Their job in the forest, such as spreading seeds'), correct: true, feedback: q('Đúng rồi. Mất loài này, cây rừng thiếu một loài giúp gieo hạt và lưới thức ăn thiếu một mắt xích.', 'Right. Without them, forest trees lose a seed spreader and the food web loses a link.') },
              { text: q('Thức ăn hằng ngày để đàn khỉ không bị đói', 'Daily food so that the monkeys do not go hungry'), feedback: q('Vườn thú cho ăn được. Cái khó thay là vai trò của khỉ với những loài khác trong rừng.', 'Zoos can feed them. What is hard to replace is their role for other forest species.') },
              { text: q('Chuồng chắc chắn để người săn trộm không vào', 'A strong enclosure that keeps the poachers out'), feedback: q('Vườn thú có thể giữ khỉ an toàn. Nhưng khu rừng vẫn mất loài khỉ ấy.', 'A zoo can keep them safe. Yet the forest still loses that species.') }
            ],
            explain: q('Vườn thú có thể giúp giữ giống, nhưng loài vật chỉ làm đủ vai trò của mình khi sống trong rừng. Vì vậy phải giữ cả rừng.', 'Zoos can help save a species, but animals play their full part only in the wild. So the forest must be protected too.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con kết nối kiến thức toàn Chương VIII để xử lí các tình huống môi trường thực tế quanh mình.',
          'Connect all of Chapter VIII to solve real environmental problems around you.'),
        figure: { svg: picProtect, alt: q('Ba khung: thùng rác, tua-bin gió với tấm pin mặt trời, và rừng cây.', 'Three frames: waste bins, a wind turbine with a solar panel, and forest trees.') },
        questions: [
          { id: 'b8-en-a1', type: 'mcq', kind: 'connect',
            figure: { svg: picMangrove, alt: q('Rừng ngập mặn có rễ chống ở ven bờ, một con cá trong nước và một thuyền cá ở ngoài xa.', 'Mangroves with stilt roots on the shore, a fish in the water and a fishing boat farther out.') },
            prompt: q('Nhìn hình: rừng ngập mặn ở ven bờ, thuyền đánh cá ở ngoài xa. Vì sao chặt rừng ngập mặn có thể ảnh hưởng tới ngư dân?', 'Look at the picture: mangroves along the shore, a fishing boat farther out. Why can clearing the mangroves affect fishers?'),
            options: [
              { text: q('Cá tôm con mất chỗ trú, nên sau này có thể ít cá tôm hơn', 'Young fish and shrimp lose shelter, so later catches may shrink'), correct: true, feedback: q('Đúng rồi. Nhiều loài sống ở vùng rễ cây lúc nhỏ rồi mới ra xa bờ.', 'Right. Many species live among the roots when young and move offshore later.') },
              { text: q('Thuyền dễ vào bờ hơn, nên ngư dân đánh được nhiều cá hơn', 'Boats reach the shore more easily, so fishers catch more fish'), feedback: q('Đi lại có thể dễ hơn, nhưng cá tôm con mất chỗ lớn lên thì về sau dễ bị ít đi.', 'Access may be easier, but young fish lose the place where they grow, so stocks may fall.') },
              { text: q('Cá ngoài khơi không liên quan gì tới cây ở trong bờ cả', 'Fish offshore have nothing at all to do with trees on the shore'), feedback: q('Nhiều loài ra khơi khi lớn, nhưng lúc nhỏ sống trong vùng rễ cây ven bờ.', 'Many species go offshore as adults but spend their early life among shore roots.') }
            ],
            explain: q('Rừng ngập mặn là nơi cá tôm con trú và kiếm ăn, lại chắn bớt sóng gió. Mất rừng, vùng biển gần đó cũng chịu ảnh hưởng.', 'Mangroves shelter and feed young fish and shrimp and soften waves and wind. When they are lost, nearby waters are affected too.') },

          { id: 'b8-en-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Mỗi ngày sân trường có 120 cốc nhựa, 30 túi ni-lông và 10 hộp xốp (giả sử). Muốn **bớt nhiều món rác nhất ngay từ đầu**, trường nên làm gì trước?', 'Each day a school yard collects 120 plastic cups, 30 plastic bags and 10 foam boxes (assumed). To **create the fewest waste items from the start**, what should come first?'),
            options: [
              { text: q('Mỗi bạn mang bình nước riêng thay cho cốc nhựa', 'Everyone brings a bottle instead of plastic cups'), correct: true, feedback: q('Đúng rồi. Cốc chiếm 120 trong 160 món rác, và dùng bình thì cốc không thành rác nữa.', 'Right. Cups are 120 of the 160 items, and with bottles those cups never become waste.') },
              { text: q('Cả trường thôi dùng túi ni-lông và hộp xốp', 'The whole school gives up plastic bags and foam boxes'), feedback: q('Việc này tốt, nhưng chỉ bớt được nhiều nhất 30 + 10 = 40 món. Cốc nhựa nhiều hơn hẳn.', 'That is good, but it removes at most 30 + 10 = 40 items. Cups are far more.') },
              { text: q('Đặt thêm thùng gom cốc nhựa để đem tái chế', 'Add more bins to collect plastic cups for recycling'), feedback: q('Tái chế có ích, nhưng mỗi ngày vẫn có 120 cốc bị thải ra. Đề hỏi cách bớt rác từ đầu.', 'Recycling helps, but 120 cups are still thrown out daily. The question asks to avoid waste from the start.') }
            ],
            explain: q('Tìm món nhiều nhất trước, rồi chọn cách để nó không thành rác. Sau đó mới tới phân loại và tái chế.', 'Find the biggest item first, then choose a way to stop it becoming waste. Sorting and recycling come next.') },

          { id: 'b8-en-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Một tháng nhà Lan dùng điện (giả sử): máy lạnh 150 kWh, tủ lạnh 60 kWh, đèn 15 kWh. Cách nào có thể bớt nhiều điện nhất?', 'In one month Lan\'s home uses (assumed): air conditioner 150 kWh, fridge 60 kWh, lights 15 kWh. Which step may save the most electricity?'),
            options: [
              { text: q('Bật máy lạnh ít đi một phần ba số giờ', 'Run the air conditioner a third fewer hours'), correct: true, feedback: q('Đúng rồi. Một phần ba của 150 là khoảng 50 kWh, nhiều nhất trong ba cách.', 'Right. A third of 150 is about 50 kWh, the most of the three.') },
              { text: q('Tắt hết đèn trong nhà suốt cả tháng', 'Keep every light at home off all month'), feedback: q('Đèn chỉ dùng 15 kWh, nên tắt hết cũng chỉ bớt được 15 kWh.', 'Lights use only 15 kWh, so switching all of them off saves just 15 kWh.') },
              { text: q('Đổi tủ lạnh sang loại tốn nửa số điện', 'Get a fridge that uses half the electricity'), feedback: q('Nửa của 60 là 30 kWh. Có ích, nhưng ít hơn cách bớt giờ máy lạnh.', 'Half of 60 is 30 kWh. Useful, but less than cutting air-conditioner hours.') }
            ],
            explain: q('Coi điện của máy lạnh tỉ lệ với số giờ bật. Bớt dùng điện thì nhà máy điện đốt ít than, khí hơn, nên thải ít CO₂ hơn.', 'We assume air-conditioner use grows with its hours. Using less electricity lets power plants burn less coal and gas, so less CO₂ is released.') },

          { id: 'b8-en-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Khi cùng người lớn đi tham quan một vườn quốc gia có rừng và suối, việc làm nào vừa an toàn vừa giữ được cân bằng tự nhiên?', 'You visit a national park with forest and streams together with adults. Which choice is safe and also protects natural balance?'),
            options: [
              { text: q('Chỉ đi lối mòn có biển chỉ dẫn, mang hết rác về', 'Stay on the signed trail and carry all your litter home'), correct: true, feedback: q('Đúng rồi. Đi đúng lối vừa an toàn, vừa không giẫm lên cây và chỗ ở của các con vật.', 'Right. Keeping to the trail is safe and avoids trampling plants and animal homes.') },
              { text: q('Thả con cá cảnh nuôi ở nhà xuống suối cho tự do', 'Set your pet fish free in the stream so it can roam'), feedback: q('Cá lạ có thể mang bệnh hoặc tranh thức ăn với loài trong suối. Không thả vật nuôi ra tự nhiên.', 'A foreign fish may carry disease or compete with stream species. Never release pets into the wild.') },
              { text: q('Cho khỉ rừng ăn bánh để chúng đỡ đói và quen người', 'Feed bread to wild monkeys so they stay full and friendly'), feedback: q('Thức ăn của người có thể làm khỉ bệnh, quen xin ăn, rồi cào cắn người. Đứng xa mà ngắm.', 'Human food can make monkeys ill and teach them to beg, scratch or bite. Watch from a distance.') }
            ],
            explain: q('Ở vườn quốc gia: đi theo lối có chỉ dẫn, không để lại rác, không thả thêm con vật, không cho thú hoang ăn, không hái cây.', 'In a national park: follow the signed trail, leave no litter, release no animals, never feed wildlife and pick no plants.') }
        ],
        mission: q('Trong tuần này, con cùng gia đình lập 2 thùng phân loại rác (rác tái chế và rác còn lại) và tắt đèn, quạt khi ra khỏi phòng. Thiết bị khác thì hỏi người lớn.',
          'This week, set up 2 sorting bins at home (recyclables and other waste) and switch off lights and fans when leaving a room. Ask an adult about other appliances.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'nat-balance', front: q('Cân bằng tự nhiên là gì?', 'What is natural balance?'),
            back: q('Trạng thái ổn định tự nhiên của các cấp độ tổ chức sống (quần thể, quần xã, hệ sinh thái), hướng tới sự thích nghi cao nhất với môi trường.', 'The natural stable state of populations, communities and ecosystems adapted to their environment.'),
            figure: { svg: picBalanced, alt: q('Số thỏ tuyết và linh miêu cùng lên xuống trong một khoảng.', 'Hares and lynx go up and down within a range.') } },
          { id: 'bio-control', front: q('Khống chế sinh học là gì? Cho một ứng dụng trong nông nghiệp.', 'What is biological control? Give one farming example.'),
            back: q('Là hiện tượng số lượng quần thể này bị khống chế bởi quần thể kia (như thỏ tuyết – linh miêu). Ứng dụng: dùng thiên địch để kìm số sâu hại.', 'One population keeping another in check (hare–lynx). Application: using natural enemies against crop pests.') },
          { id: 'pollution-causes', front: q('Nêu 4 nguyên nhân phổ biến gây ô nhiễm môi trường.', 'Name 4 common causes of environmental pollution.'),
            back: q('Khí thải đốt nhiên liệu hoá thạch, hoá chất/thuốc bảo vệ thực vật, nước thải/rác thải chưa xử lí, và vi sinh vật gây bệnh.', 'Fossil fuel emissions, pesticides/chemicals, untreated wastewater/trash, and disease-causing microbes.'),
            figure: { svg: picWater, alt: q('Ống nhà máy đổ nước thải xuống sông.', 'A factory pipe pours wastewater into a river.') } },
          { id: 'protect-measures', front: q('Nêu các biện pháp chính để hạn chế ô nhiễm và bảo vệ môi trường.', 'Name key measures to curb pollution and protect the environment.'),
            back: q('Xử lí chất thải, dùng năng lượng tái tạo (gió, mặt trời), trồng rừng và cây xanh, phân loại rác, bảo vệ động vật hoang dã và vận động mọi người.', 'Treat waste, use wind/solar energy, plant trees, sort trash, protect wildlife and educate communities.'),
            figure: { svg: picProtect, alt: q('Thùng rác, điện gió và pin mặt trời, rừng cây.', 'Waste bins, wind and solar power, forest trees.') } },
          { id: 'wildlife-why', front: q('Vì sao phải bảo vệ động vật hoang dã có nguy cơ tuyệt chủng?', 'Why must we protect endangered wildlife?'),
            back: q('Để giữ nguồn gene quý, duy trì đa dạng sinh học và giữ vững các mắt xích của cân bằng tự nhiên.', 'To preserve unique genes, maintain biodiversity and keep food webs in balance.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-environment", [
 {
  "q": "b8-en-p4",
  "img": "dumped-waste-bags",
  "h": 225,
  "alt": {
   "vi": "Năm túi rác màu xanh buộc kín miệng nằm trên bãi đất trống, phía sau là cỏ.",
   "en": "Five tied green rubbish bags lying on bare ground, with grass behind them."
  }
 },
 {
  "q": "b8-en-a2",
  "img": "vietnam-school-courtyard",
  "h": 225,
  "alt": {
   "vi": "Một sân đất sạch có bốn cây xanh và các ghế đá xếp quanh sân.",
   "en": "A clean yard with four green trees and stone benches around it."
  }
 },
 {
  "q": "b8-en-a4",
  "img": "national-park-trail",
  "h": 225,
  "alt": {
   "vi": "Một khu rừng xanh có cây cao, bụi cây và dương xỉ, ở giữa là con đường đất nhỏ uốn lượn.",
   "en": "A green forest with tall trees, bushes and ferns, and a small dirt path winding through it."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
