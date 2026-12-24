/* b8-populations-communities - Populations and Communities (Science 8, Chapter VIII, Lessons 42-43, SGK KHTN 8 KNTT pp. 174-179).
 * Complements b8-ecosystem by teaching population traits (size, density, sex ratio, age pyramids),
 * community traits (diversity, dominant & endemic species) and scenario-based distinction.
 * Cat Ba langur, wild only on Cat Ba Island, about 80 left (12/2023): https://neprimateconservancy.org/cat-ba-langur/ (read 24/12/2026).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var M = KL.widgets['b8-populations-communities/ecology-lab'].model, D = M.draw;
  var INK = '#1e293b', GREEN = '#15803d', AMBER = '#b45309', BLUE = '#0369a1';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 244;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK, anchor: anchor }); }

  /* ---------------- figures ---------------- */
  var put = D.put, at = D.at, path = D.path, line = D.line, rect = D.rect, circle = D.circle, oval = D.oval;
  var BROWN = '#92400e', VIOLET = '#7c3aed';
  var ALT_LEVELS = q('Bên trái là năm con cá cùng một loài. Bên phải là hai loài cá, một con ốc và cỏ nước.', 'Left: five fish of one species. Right: two kinds of fish, a snail and water grass.');
  var ALT_DENSITY = q('Một ô đất rộng 1 mét vuông trồng 6 cây ngô nhỏ.', 'A 1 square metre plot with 6 young maize plants.');
  var ALT_THREE = q('Ba tháp tuổi: đáy rộng ghi tăng, hai thanh dưới gần bằng nhau ghi ổn định, đáy hẹp ghi giảm.', 'Three age pyramids: wide base marked growing, nearly equal lower bars marked stable, narrow base marked shrinking.');
  var ALT_DIVERSITY = q('Bốn quần xã: đồng cỏ, rừng nhiệt đới, sa mạc, rừng ôn đới.', 'Four communities: grassland, tropical forest, desert, temperate forest.');

  var picHook = pic(put('tree', 60, 104, 1.3) + put('tree', 336, 104, 1.3) + put('flying', 140, 52) + put('flying', 190, 38) + put('flying', 246, 56) +
    put('bee', 150, 92) + put('bee', 176, 100) + put('bee', 206, 90) + put('butterfly', 264, 98) + rect(8, 106, 384, 10, '#86efac', null, 4) +
    lab(200, 146, 'Tất cả là một quần thể?', 'Are they all one population?', VIOLET), 184);
  var picLevels = pic(D.levelsSvg(), D.LEVELS_H);
  var picDecline = pic(D.pyramidSvg('declining', D.PYRAMID_LINE.declining[0], D.PYRAMID_LINE.declining[1]), D.PYRAMID_H);
  var picDiversity = pic(D.diversitySvg(), D.DIVERSITY_H);

  /* the three age pyramids side by side, 0.7 px per individual, same numbers as in the lab */
  var picThree = pic(M.PYRAMIDS.map(function (p, i) {
    var cx = 70 + i * 130, words = [['tăng', 'growing'], ['ổn định', 'stable'], ['giảm', 'shrinking']][i];
    return [[p.post, '#1e3a8a'], [p.repro, '#a16207'], [p.pre, '#be185d']].map(function (r, k) {
      var w = r[0] * 0.7;
      return rect((cx - w / 2).toFixed(1), 20 + k * 34, w.toFixed(1), 30, r[1], null, 4);
    }).join('') + lab(cx, 156, words[0], words[1], INK);
  }).join(''), 194);

  /* 6 plants on a 1 m x 1 m plot */
  var picDensity = pic(rect(24, 26, 150, 150, '#d6b38a', BROWN, 6) +
    [0, 1, 2, 3, 4, 5].map(function (i) { return put('maize', 52 + (i % 3) * 47, 88 + Math.floor(i / 3) * 70, 0.8); }).join('') +
    lab(99, 206, '1 m', '1 m', INK) +
    lab(288, 66, '6 cây ngô nhỏ', '6 young maize', GREEN) + lab(288, 130, 'trên 1 m²', 'on 1 m²', BROWN) + lab(288, 200, '6 : 1 = 6', '6 : 1 = 6', INK, 26), 220);

  function langur() {
    return path('M12,8 Q34,26 24,50', null, '#1c1917', 5) + oval(0, 4, 17, 22, '#1c1917') + path('M-12,14 L-20,34 M10,14 L16,34', null, '#1c1917', 7) +
      oval(0, -22, 16, 17, '#eab308') + oval(0, -20, 9, 10, '#1c1917') + path('M-5,-38 L0,-50 L5,-38 Z', '#eab308') + circle(-3.5, -22, 1.8, '#fde68a') + circle(3.5, -22, 1.8, '#fde68a');
  }
  function rice() { return path('M0,0 Q-3,-24 -16,-40 M0,0 Q0,-28 2,-46 M0,0 Q4,-22 16,-34', null, GREEN, 4) + path('M2,-46 Q14,-54 20,-38', null, '#ca8a04', 6); }
  var picSpecial = pic(line(200, 16, 200, 190, '#cbd5e1', 2.5) +
    [30, 64, 98, 132, 166].map(function (x, i) { return at(x, i % 2 ? 128 : 104, 0.95, rice()); }).join('') +
    path('M210,146 L238,62 L262,96 L290,40 L318,100 L350,70 L388,146 Z', '#d6d3d1', '#78716c', 2) + at(300, 90, 0.9, langur()) +
    lab(100, 168, 'Loài ưu thế', 'Dominant', GREEN) + lab(299, 168, 'Loài đặc trưng', 'Characteristic', BROWN), 206);

  var mapPic = pic([[40, 48], [92, 38], [66, 78]].map(function (p) { return put('fish', p[0], p[1], 0.8); }).join('') + lab(68, 116, 'Quần thể', 'Population', BLUE) +
    KL.svg.arrow(124, 62, 156, 62, INK, 4) +
    put('fish', 186, 52, 0.8) + put('fish', 238, 46, 0.8, '#f97316') + put('snail', 190, 90, 0.8) + put('grass', 244, 98, 0.8) + lab(214, 134, 'Quần xã', 'Community', GREEN) +
    line(284, 20, 284, 104, '#cbd5e1', 2.5) + rect(328, 24, 28, 28, '#1e3a8a', null, 4) + rect(318, 58, 48, 28, '#a16207', null, 4) + rect(308, 92, 68, 28, '#be185d', null, 4) +
    lab(340, 146, 'Tháp tuổi', 'Age groups', VIOLET), 182);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5 "Ecosystem Dynamics", CC BY-NC 4.0; words and pictures our own) */
  /* rabbit counts (illustration): bar height = 0.6 px per rabbit, baseline y = 196 */
  var RABBITS = [120, 180, 240, 150];
  var picRabbits = pic(line(76, 196, 388, 196, '#334155', 3) + line(76, 196, 76, 58, '#334155', 3) +
    [0, 100, 200].map(function (v) { return line(70, 196 - v * 0.6, 76, 196 - v * 0.6, '#334155', 2) + lab(64, 203 - v * 0.6, String(v), String(v), '#334155', 21, 'end'); }).join('') +
    RABBITS.map(function (n, i) {
      var x = 94 + i * 74, h = n * 0.6;
      return '<rect class="bar" x="' + x + '" y="' + (196 - h) + '" width="48" height="' + h + '" rx="4" fill="#fbbf24" stroke="' + AMBER + '" stroke-width="2"/>' +
        lab(x + 24, 188 - h, String(n), String(n), INK, 22) + lab(x + 24, 222, String(i + 1), String(i + 1), '#334155', 22);
    }).join('') +
    lab(12, 22, 'Số thỏ (minh hoạ)', 'Rabbits (illustration)', AMBER, 23, 'start') + lab(230, 250, 'Năm khảo sát', 'Survey year', '#334155'), 284);

  /* the same 600 m² plot in two seasons: each dot stands for 200 plants (15 dots = 3 000, 6 dots = 1 200) */
  function plot(x, dots) {
    var out = '<rect class="field" x="' + x + '" y="18" width="150" height="104" rx="6" fill="#d6b38a" stroke="' + BROWN + '" stroke-width="2.5"/>';
    for (var i = 0; i < dots; i++) out += '<circle class="dot" cx="' + (x + 20 + (i % 5) * 27.5) + '" cy="' + (36 + Math.floor(i / 5) * 34) + '" r="9" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>';
    return out;
  }
  var picCabbage = pic(plot(16, 15) + plot(234, 6) + KL.svg.arrow(174, 70, 226, 70, INK, 5) +
    lab(91, 152, '3 000 cây', '3 000 plants', INK) + lab(309, 152, '1 200 cây', '1 200 plants', INK) +
    lab(91, 208, '600 m²', '600 m²', BROWN) + lab(309, 208, '600 m²', '600 m²', BROWN), 222);

  /* acacia only -> two more tree species and a bird */
  var picPlanting = pic(rect(10, 112, 176, 10, '#86efac', null, 3) + rect(214, 112, 176, 10, '#86efac', null, 3) +
    [34, 76, 118, 160].map(function (x) { return put('acacia', x, 114); }).join('') +
    put('acacia', 236, 114) + put('tree', 284, 114, 0.85) + put('pine', 332, 114, 0.95) + put('acacia', 372, 114) + put('bird', 306, 28, 0.8) +
    KL.svg.arrow(182, 72, 208, 72, INK, 4) + lab(98, 152, 'Lúc đầu', 'At first', INK) + lab(302, 152, 'Vài năm sau', 'Years later', INK), 190);

  /* a river where the fish come to lay eggs; only a question about pausing fishing */
  function fish(x, y, dir) {
    var t = dir < 0 ? ' transform="translate(' + (2 * x) + ' 0) scale(-1 1)"' : '';
    return '<g class="fish"' + t + '><ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="8" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>' +
      '<path d="M' + (x - 15) + ',' + y + ' L' + (x - 27) + ',' + (y - 8) + ' L' + (x - 27) + ',' + (y + 8) + ' Z" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>' +
      '<circle cx="' + (x + 9) + '" cy="' + (y - 2) + '" r="2" fill="#0f172a"/></g>';
  }
  var picFishSeason = pic(
    '<path d="M0,74 C100,44 220,114 400,74 L400,174 C240,204 110,134 0,174 Z" fill="#bfdbfe" stroke="#60a5fa" stroke-width="2.5"/>' +
    fish(70, 116, 1) + fish(120, 136, 1) + fish(150, 104, 1) + fish(200, 128, 1) +
    [0, 1, 2, 3, 4, 5].map(function (i) { return '<circle cx="' + (290 + (i % 3) * 11) + '" cy="' + (118 + Math.floor(i / 3) * 10) + '" r="5" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>'; }).join('') +
    lab(342, 138, '?', '?', '#7c3aed', 30) +
    lab(200, 34, 'Mùa cá đẻ trứng (minh hoạ)', 'Spawning season (demo)', BLUE, 23) +
    lab(200, 214, 'Tạm ngừng đánh bắt?', 'Pause fishing?', INK, 23), 256);

  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-populations-communities',
    version: 5,
    minutes: 30,
    summary: q('Phân biệt quần thể (một loài) với quần xã (nhiều loài) qua tình huống; đọc mật độ cá thể, tháp tuổi, độ đa dạng và loài ưu thế.',
      'Distinguish populations (one species) from communities (many species) in real scenarios; read density, age pyramids, diversity and dominant species.'),

    terms: [
      { vi: 'quần thể sinh vật', en: 'population', note: q('tập hợp các cá thể cùng loài, cùng không gian, thời điểm và có khả năng sinh sản', 'individuals of one species in the same place and time that can breed') },
      { vi: 'mật độ cá thể', en: 'population density', note: q('số lượng cá thể trên một đơn vị diện tích hay thể tích', 'number of individuals per unit of area or volume') },
      { vi: 'tháp tuổi', en: 'age pyramid', note: q('biểu đồ 3 nhóm tuổi (trước sinh sản, sinh sản, sau sinh sản) cho thấy xu hướng tăng giảm', 'diagram of 3 age groups showing whether a population grows, stays steady or shrinks') },
      { vi: 'quần xã sinh vật', en: 'community', note: q('tập hợp nhiều quần thể khác loài cùng sống, gắn bó với nhau trong một khu vực', 'assemblage of different species living and interacting in one area') },
      { vi: 'loài ưu thế', en: 'dominant species', note: q('loài có số lượng nhiều, hoạt động mạnh và đóng vai trò quan trọng trong quần xã', 'abundant, active species playing a major role in a community') },
      { vi: 'loài đặc trưng', en: 'characteristic species', note: q('loài chỉ có ở một quần xã nhất định (ví dụ voọc Cát Bà)', 'species unique to one specific community (such as Cat Ba langur)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Nhận biết và bảo vệ quần xã qua vườn thanh long', en: 'Exploring and protecting communities in a farm' },
        url: 'https://www.youtube.com/watch?v=69SdKzWVftE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm, kích thước và mật độ quần thể sinh vật', en: 'Population concept, size, and density basics' },
        url: 'https://www.youtube.com/watch?v=CN2f5WU0Fvc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Các đặc trưng và biện pháp bảo vệ quần thể', en: 'Population traits and conservation measures' },
        url: 'https://www.youtube.com/watch?v=MaxcWpx8g5c' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Quần thể và quần xã khác nhau ra sao (tiếng Anh)', 'Population vs Community in Ecology'), url: search('population vs community ecology middle school animation') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Trong một vườn nhãn, có đàn chim sáo, ong mật, bướm cải và hàng cây nhãn cùng sinh sống. Bạn An gọi tất cả chim và côn trùng bay trong vườn là "một quần thể".',
          'In a longan orchard live mynas, honeybees, butterflies and longan trees. An calls all the birds and insects flying there "one population".'),
        figure: { svg: picHook, alt: q('Trong vườn nhãn có chim, ong và bướm đang bay.', 'Birds, bees and a butterfly fly in a longan orchard.') },
        prompt: q('Bạn An gọi tất cả chim sáo, ong và bướm trong vườn là "một quần thể" có đúng không?', 'Is An right to call all the mynas, bees and butterflies in the orchard "one population"?'),
        options: [
          { text: q('Không đúng, vì chim sáo, ong và bướm thuộc nhiều loài khác nhau', 'No, because mynas, bees and butterflies are different species') },
          { text: q('Đúng, vì hễ sống chung trong một khu vườn đều là một quần thể', 'Yes, because anything sharing one orchard forms one population') },
          { text: q('Đúng, vì chim sáo, ong và bướm đều có cánh và biết bay giống nhau', 'Yes, because mynas, bees and butterflies all have wings to fly') },
          { text: q('Không đúng, vì động vật biết bay không bao giờ lập thành quần thể', 'No, because flying animals can never form a biological population') }
        ],
        answer: 0,
        reveal: q('Quần thể chỉ gồm các cá thể **cùng một loài**, sống cùng nơi và có thể sinh sản với nhau (như đàn ong mật). Nhiều loài khác nhau cùng sống trong vườn tạo thành **quần xã**.',
          'A population contains individuals of **one species** able to breed together (such as the honeybees alone). Multiple species sharing the orchard form a **community**.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con thử ba phần: quần thể hay quần xã, tháp tuổi và độ đa dạng. Ở phần nào con cũng đoán trước rồi mới xem kết quả.',
          'Try three parts: population or community, age pyramids and diversity. In each part, predict first, then see the result.'),
        widget: 'b8-populations-communities/ecology-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Quần thể hay quần xã?**, con trả lời đúng một câu trong khung dự đoán.', 'In **1. Population or community?**, get one prediction right in the prediction box.') },
          { id: 'classify', auto: true, text: q('Cũng ở phần 1, con phân loại đúng **ngay lần đầu** ít nhất 3/4 tình huống.', 'Still in part 1, sort at least 3 of the 4 scenarios correctly at the **first try**.') },
          { id: 'pyramids', auto: true, text: q('Ở phần **2. Tháp tuổi quần thể**, con đoán đúng cả ba tháp A, B, C trong một lượt.', 'In **2. Age pyramids**, predict pyramids A, B and C all correctly in one round.') },
          { id: 'diversity', auto: true, text: q('Ở phần **3. Độ đa dạng quần xã**, con đoán đúng 3 cặp quần xã khác nhau, sai không quá 1 cặp.', 'In **3. Community diversity**, guess 3 different pairs of communities correctly, with at most 1 wrong.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Bài này giúp con nắm rõ điều kiện gọi đúng **quần thể**, các đặc trưng quần thể và đặc trưng **quần xã**.',
            'This lesson covers the rules for a **population**, population traits and **community** traits.') },
          { type: 'chain', title: q('Phân biệt quần thể và quần xã qua đặc điểm', 'Distinguishing populations and communities'), items: [
            { svg: picLevels, alt: ALT_LEVELS,
              text: q('**Quần thể**: **cùng 1 loài**, cùng không gian, thời điểm và có khả năng **sinh sản** tạo thế hệ mới.', '**Population**: **one species**, same place and time, able to **breed** new generations.') },
            { svg: picSpecial, alt: q('Bên trái là nhiều khóm lúa, ví dụ loài ưu thế. Bên phải là một con voọc trên núi đá, ví dụ loài đặc trưng.', 'Left: many rice plants, an example of a dominant species. Right: a langur on limestone rocks, an example of a characteristic species.'),
              text: q('**Quần xã**: **nhiều loài** sống chung, gắn bó nhau; có **loài ưu thế** và đôi khi có **loài đặc trưng**.', '**Community**: **many species** living together, with **dominant** and sometimes **characteristic** species.') }
          ] },
          { type: 'check', question: { id: 'b8-pc-c1', type: 'mcq', kind: 'explain',
            prompt: q('Hai ao không thông nhau đều nuôi cùng một loài cá rô phi. Cá ở cả hai ao có phải là một quần thể không?', 'Two ponds with no link between them hold the same species of tilapia. Do the fish of both ponds form one population?'),
            options: [
                { text: q('Không, vì cá ở hai ao không gặp nhau để sinh sản', 'No, because fish of the two ponds never meet to breed'), correct: true, feedback: q('Đúng. Mỗi ao có một quần thể riêng.', 'Right. Each pond has its own population.') },
                { text: q('Có, vì cứ cùng loài thì luôn thuộc một quần thể', 'Yes, because one species always makes one population'), feedback: q('Cùng loài mới là một điều kiện. Các cá thể còn phải sống cùng nơi và sinh sản được với nhau.', 'Same species is only one condition. They must also share a place and be able to breed together.') },
                { text: q('Không, vì cá người nuôi thì không thành quần thể', 'No, because farmed fish cannot form a population'), feedback: q('Cá nuôi cùng loài, cùng ao, sinh sản được vẫn là một quần thể.', 'Farmed fish of one species that share a pond and can breed are still a population.') }
            ],
            explain: q('Một quần thể gồm các cá thể cùng loài, cùng nơi, cùng thời gian và sinh sản được với nhau. Hai ao tách rời là hai quần thể.', 'A population is one species in the same place at the same time, able to breed together. Two separate ponds hold two populations.') } },
          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5, CC BY-NC 4.0; words and pictures our own) */
          { type: 'check', question: mcFull('b8-pc-chk-rabbit-table', 'explain', q('Số thỏ rừng trong một khu rừng (minh hoạ): năm 1 là 120 con, năm 2 là 180, năm 3 là 240, năm 4 còn 150. Số liệu này cho thấy điều gì?', 'A forest wild rabbit count (illustrative) shows 120 in year 1, 180 in year 2, 240 in year 3, and 150 in year 4. What do these numbers show?'),
            { svg: picRabbits, alt: q('Biểu đồ cột số thỏ minh hoạ trong bốn năm khảo sát: 120, 180, 240 và 150 con.', 'Bar chart of illustrative rabbit counts in four survey years: 120, 180, 240 and 150.') }, [
              [q('Kích thước quần thể biến đổi lên xuống theo thời gian', 'Population size rises and falls over time'), q('Đúng. Bảng cho thấy số thỏ tăng từ 120 lên 240 rồi giảm còn 150; sự thay đổi này có thể do thức ăn, thời tiết hoặc các loài khác.', 'Right. The count rises from 120 to 240 then drops to 150; such changes may depend on food, weather, or other species.')],
              [q('Số cá thể quần thể chỉ tăng đều mãi, không bao giờ giảm', 'Population numbers can only increase steadily and never decrease'), q('Bảng số liệu cho thấy từ năm 3 sang năm 4 số lượng thỏ giảm từ 240 xuống 150 con, nên quần thể không chỉ tăng một chiều.', 'The data show rabbits falling from 240 in year 3 to 150 in year 4, so numbers do not only increase.')],
              [q('Số thỏ năm 4 nhiều hơn năm 3 vì năm 4 là năm sau cùng', 'Year 4 has more rabbits than year 3 because year 4 comes last'), q('Đọc lại cột năm 3 và năm 4: năm 3 có 240 con, còn năm 4 chỉ còn 150 con, tức là giảm đi 90 con.', 'Check years 3 and 4 again: year 3 has 240 rabbits while year 4 has only 150, a drop of 90.')]
            ], q('Số liệu qua 4 năm cho thấy kích thước quần thể luôn biến đổi lên xuống theo thời gian (có thể do thức ăn, thời tiết hay kẻ thù).', 'Counts over 4 years show that population size shifts up and down over time (possibly due to food, weather, or predators).')) },
          { type: 'chain', title: q('Mật độ cá thể và tháp tuổi của quần thể', 'Population density and age pyramids'), items: [
            { svg: picDensity, alt: ALT_DENSITY,
              text: q('**Kích thước quần thể** là số cá thể. **Mật độ** là số cá thể trên một đơn vị diện tích hoặc thể tích.', '**Population size** is the number of individuals. **Density** is the number per unit area or volume.') },
            { svg: picThree, alt: ALT_THREE,
              text: q('**Tháp phát triển** (đáy rộng → tăng), **tháp ổn định** (hai nhóm dưới gần bằng nhau), **tháp suy thoái** (đáy hẹp → giảm).', '**Growing** (wide base → rises), **stable** (lower two nearly equal), **declining** (narrow base → shrinks).') }
          ] },
          { type: 'check', question: { id: 'b8-pc-c2', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử thống kê một đàn hươu cho thấy: 45 con trước sinh sản, 110 con đang sinh sản và 70 con sau sinh sản. Xu hướng của đàn hươu là gì?', 'Suppose a deer survey counts 45 pre-reproductive, 110 reproductive, and 70 post-reproductive deer. What is the herd’s trend?'),
            options: [
                { text: q('Đang tăng, vì đàn có tới 110 con đang sinh sản', 'Growing, because as many as 110 deer are breeding'), feedback: q('Phải so với nhóm trước sinh sản. 45 con non không đủ thay cho 110 con đang sinh sản.', 'Compare with the pre-reproductive group. 45 young deer cannot replace 110 breeding deer.') },
                { text: q('Có thể giảm dần, vì nhóm trước sinh sản quá ít', 'It may shrink, because the young group is too small'), correct: true, feedback: q('Đúng. 45 ít hơn hẳn 110, giống tháp suy thoái.', 'Right. 45 is far less than 110, like a declining pyramid.') },
                { text: q('Đang ổn định, vì cả ba nhóm tuổi đều có hươu', 'Stable, because all three age groups contain deer'), feedback: q('Ổn định là khi nhóm trước sinh sản và nhóm sinh sản gần bằng nhau.', 'Stable means the pre-reproductive and reproductive groups are nearly equal.') }
            ],
            explain: q('Vì nhóm trước sinh sản (45 con) ít hơn hẳn nhóm sinh sản (110 con), quần thể có dạng tháp suy thoái và có nguy cơ giảm dần.', 'With 45 pre-reproductive deer versus 110 breeders, the population has a declining pyramid and tends to shrink.') } },
          { type: 'chain', title: q('Độ đa dạng và loài tiêu biểu của quần xã', 'Community diversity and notable species'), items: [
            { svg: picDiversity, alt: ALT_DIVERSITY,
              text: q('Quần xã có nhiều loài, mỗi loài có nhiều cá thể thì **độ đa dạng** cao.', 'A community with many species, each with many individuals, has high **diversity**.') },
            { svg: picDecline, alt: q('Tháp tuổi đáy hẹp: nhóm trước sinh sản ít hơn hẳn nhóm sinh sản.', 'Narrow-based age pyramid: far fewer pre-reproductive than reproductive individuals.'),
              text: q('Bảo vệ nơi ở, tránh khai thác quá mức giúp giữ vững quần thể và **đa dạng sinh học** quần xã.', 'Protecting habitats and avoiding overharvesting keeps populations and **biodiversity** healthy.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Cứ cùng loài là một quần thể."** Chưa đủ. Các cá thể còn phải sống cùng nơi, cùng thời gian và sinh sản được với nhau.',
            '**"One species always makes one population."** Not enough. They must also share a place and time and be able to breed.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic, alt: q('Ba con cá cùng loài là quần thể. Mũi tên chỉ sang quần xã có hai loài cá, ốc và cỏ nước. Bên phải là tháp tuổi ba thanh.', 'Three fish of one species form a population. An arrow leads to a community of two fish species, a snail and water grass. On the right is a three-bar age pyramid.'), caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picLevels, alt: ALT_LEVELS, text: q('Quần thể gồm 1 loài; quần xã gồm nhiều loài sống chung.', 'Populations have 1 species; communities have many.') },
          { svg: picDensity, alt: ALT_DENSITY, text: q('Mật độ = số cá thể chia diện tích hoặc thể tích.', 'Density = individuals divided by area or volume.') },
          { svg: picThree, alt: ALT_THREE, text: q('Tháp tuổi cho biết quần thể tăng, ổn định hay giảm.', 'Age pyramids show growing, stable or declining trends.') },
          { svg: picDiversity, alt: ALT_DIVERSITY, text: q('Nhiều loài, mỗi loài nhiều cá thể: độ đa dạng cao.', 'Many species, each with many individuals: high diversity.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Quần xã sinh vật kết hợp với sinh cảnh (nhân tố vô sinh) tạo thành hệ sinh thái hoàn chỉnh.', 'A community combined with its abiotic habitat forms a complete ecosystem.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'b8-pc-p1', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi ví dụ sau vào đúng nhóm **Quần thể** hoặc **Quần xã**.', 'Sort each example into **Population** or **Community**.'),
            buckets: [
              { id: 'pop', label: q('Quần thể', 'Population') },
              { id: 'comm', label: q('Quần xã', 'Community') }
            ],
            items: [
              { text: q('Đàn cò trắng làm tổ trong một vườn cò', 'White egrets nesting in one heronry'), bucket: 'pop', feedback: q('Cùng một loài cò trắng, sống chung và sinh sản tại vườn cò → quần thể.', 'One egret species living and breeding together → population.') },
              { text: q('Các loài cá, tôm, cua và rong trong một đầm phá', 'Fish, shrimp, crabs and seaweed in a lagoon'), bucket: 'comm', feedback: q('Nhiều loài khác nhau sống chung và gắn bó → quần xã.', 'Many different species living together → community.') },
              { text: q('Các cây lim xanh mọc trong một khu rừng', 'Green ironwood trees in one forest'), bucket: 'pop', feedback: q('Cùng một loài lim xanh trong một khu rừng → quần thể.', 'One tree species in the same forest → population.') },
              { text: q('Cây ngập mặn, còng gió, chim và cá thòi lòi ở bãi bồi', 'Mangroves, crabs, birds and mudskippers on a mudflat'), bucket: 'comm', feedback: q('Nhiều quần thể khác loài cùng tồn tại → quần xã.', 'Multiple species living together → community.') }
            ],
            explain: q('Cùng một loài, cùng nơi sống và sinh sản tạo thành quần thể; nhiều loài cùng sống gắn bó tạo thành quần xã.', 'One breeding species in one place is a population; multiple interacting species form a community.') },

          { id: 'b8-pc-p2', type: 'numeric', kind: 'compute',
            prompt: q('Một mảnh ruộng rộng 750 m² trồng 3 000 cây bắp cải. Tính mật độ cây bắp cải (cây/m²).', 'A 750 m² field holds 3 000 cabbage plants. Calculate the population density (plants/m²).'),
            answer: 4, tolerance: 0,
            commonErrors: [
              { value: 0.25, feedback: q('Con đang lấy diện tích chia cho số cây rồi. Mật độ = số cá thể chia cho diện tích.', 'You divided area by count. Density = individuals divided by area.') }
            ],
            wrongFeedback: q('Mật độ cho biết mỗi mét vuông có bao nhiêu cây. Con xem phải chia đại lượng nào cho đại lượng nào.', 'Density tells how many plants are on each square metre. Decide which quantity to divide by which.'),
            explain: q('Mật độ = 3 000 : 750 = 4 cây/m².', 'Density = 3 000 / 750 = 4 plants/m².') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-pc-whatif-cabbage-area', 'what-if', q('Giả sử một vườn rau cải rộng 600 m² vụ trước trồng 3 000 cây (5 cây/m²). Vụ này giữ nguyên 600 m² nhưng chỉ trồng 1 200 cây. Mật độ mới là bao nhiêu?', 'Suppose a 600 m² greens plot held 3 000 plants (5 plants/m²) last season. This season the same 600 m² holds 1 200 plants. What is the new density?'),
            { svg: picCabbage, alt: q('Cùng một thửa 600 mét vuông, mỗi chấm là 200 cây: vụ trước 15 chấm, vụ này 6 chấm.', 'The same 600 m² plot, each dot is 200 plants: 15 dots last season, 6 dots this season.') }, [
              [q('2 cây/m²', '2 plants/m²'), q('Đúng. Mật độ mới = 1 200 : 600 = 2 cây/m². Số cây giảm trên cùng diện tích nên mật độ giảm theo.', 'Right. New density = 1 200 / 600 = 2 plants/m². Fewer plants on the same area lowers density.')],
              [q('5 cây/m²', '5 plants/m²'), q('5 cây/m² là mật độ vụ trước khi trồng 3 000 cây. Nay chỉ còn 1 200 cây trên 600 m² nên mật độ là 2 cây/m².', '5 plants/m² was the old density with 3 000 plants. With 1 200 plants on 600 m², density drops to 2 plants/m².')],
              [q('0,5 cây/m²', '0.5 plants/m²'), q('Con đã lấy diện tích (600) chia cho số cây (1 200). Cần lấy số cây chia cho diện tích: 1 200 : 600 = 2 cây/m².', 'You divided area (600) by plant count (1 200). Divide count by area instead: 1 200 / 600 = 2 plants/m².')]
            ], q('Mật độ quần thể = số cá thể : diện tích = 1 200 : 600 = 2 cây/m².', 'Population density = individuals / area = 1 200 / 600 = 2 plants/m².')),

          { id: 'b8-pc-p3', type: 'order', kind: 'explain',
            prompt: q('Giả sử khảo sát bốn nơi rộng như nhau: đồng cỏ 65 loài, rừng nhiệt đới 320 loài, sa mạc 18 loài, rừng ôn đới 140 loài. Xếp theo số loài **giảm dần**.', 'Suppose four equal areas are surveyed: grassland 65 species, tropical forest 320, desert 18, temperate forest 140. Order them from **most to fewest species**.'),
            items: [
              { text: q('Rừng nhiệt đới', 'Tropical forest') },
              { text: q('Rừng ôn đới', 'Temperate forest') },
              { text: q('Đồng cỏ', 'Grassland') },
              { text: q('Sa mạc', 'Desert') }
            ],
            wrongFeedback: q('Con ghi số loài cạnh tên từng nơi rồi so các số với nhau.', 'Write the number of species next to each place, then compare the numbers.'),
            explain: q('320 > 140 > 65 > 18. Khi diện tích khảo sát như nhau, nơi có nhiều loài hơn thì đa dạng hơn.', '320 > 140 > 65 > 18. When the surveyed areas are equal, the place with more species is more diverse.') },

          { id: 'b8-pc-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Giả sử khu rừng có 40 con voi và 2 000 con chuột. Hà nói: "Đàn voi nặng hơn nhiều nên quần thể voi có kích thước lớn hơn." Hà nhầm ở đâu?', 'Suppose a forest has 40 elephants and 2 000 mice. Ha says: "The elephants weigh far more, so their population size is larger." Where is Ha wrong?'),
            options: [
                { text: q('Kích thước quần thể là số cá thể, không phải khối lượng', 'Population size is the number of individuals, not their mass'), correct: true, feedback: q('Đúng. 2 000 > 40 nên quần thể chuột có kích thước lớn hơn.', 'Right. 2 000 > 40, so the mouse population is larger.') },
                { text: q('Phải cộng voi với chuột, vì chúng ở chung một khu rừng', 'Elephants and mice must be added, as they share a forest'), feedback: q('Voi và chuột là hai loài, nên là hai quần thể riêng.', 'Elephants and mice are two species, so they are two populations.') },
                { text: q('Phải đo chiều cao từng con thì mới so được hai quần thể', 'Each animal must be measured before comparing the two'), feedback: q('Chỉ cần đếm số cá thể, không cần đo chiều cao.', 'It is enough to count individuals; height is not needed.') }
            ],
            explain: q('Kích thước quần thể là số cá thể. Ở đây voi có 40 con, chuột có 2 000 con.', 'Population size is the number of individuals. Here there are 40 elephants and 2 000 mice.') },

          { id: 'b8-pc-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu một đàn chim quý hiếm bị săn bắt quá mức làm số cá thể giảm xuống rất thấp, điều gì dễ xảy ra với quần thể này?', 'If overhunting pushes a rare bird population down to very few individuals, what is likely to happen?'),
            options: [
                { text: q('Khó gặp nhau để sinh sản nên đàn có thể tiếp tục giảm', 'Finding mates is hard, so the flock may keep shrinking'), correct: true, feedback: q('Đúng. Còn quá ít thì chim khó tìm bạn đời và khó cảnh báo cho nhau khi có kẻ thù.', 'Right. With too few birds, it is hard to find mates and to warn each other of enemies.') },
                { text: q('Đàn sẽ sớm đông lại vì mỗi con có nhiều thức ăn hơn', 'The flock soon recovers, as each bird has more food'), feedback: q('Đủ thức ăn chưa đủ. Chim còn phải gặp nhau thì mới sinh sản được.', 'Food alone is not enough. Birds must also meet in order to breed.') },
                { text: q('Đàn giữ nguyên vì số chim nở ra luôn bù số chim mất', 'The flock stays the same, as hatching always makes up losses'), feedback: q('Ít chim bố mẹ thì ít chim non, nên không chắc bù được.', 'Fewer parents means fewer chicks, so losses may not be made up.') }
            ],
            explain: q('Khi số cá thể quá ít, chim khó gặp nhau để sinh sản và giảm hỗ trợ nhau, nên quần thể dễ suy giảm tiếp.', 'When numbers are very low, birds struggle to find mates and support each other less, so the population can easily keep falling.') },

          { id: 'b8-pc-p6', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử trong một ruộng, lúa chiếm khoảng 90% số cây và là chỗ ở của nhiều sâu bọ. Cỏ lồng vực chỉ có vài khóm. Nhận xét nào đúng?', 'Suppose rice makes up about 90% of the plants in a field and shelters many insects. Barnyard grass has only a few clumps. Which statement is right?'),
            options: [
                { text: q('Lúa là loài ưu thế, vì lúa nhiều và ảnh hưởng tới nhiều loài', 'Rice is dominant: it is abundant and affects many species'), correct: true, feedback: q('Đúng. Vừa nhiều, vừa ảnh hưởng lớn tới quần xã.', 'Right. It is abundant and strongly affects the community.') },
                { text: q('Lúa là loài đặc trưng, vì cả ruộng này chỗ nào cũng có lúa', 'Rice is characteristic: it is found all over this one field'), feedback: q('Loài đặc trưng là loài chỉ có ở một quần xã. Lúa có ở rất nhiều nơi.', 'A characteristic species occurs in only one community. Rice grows in many places.') },
                { text: q('Cỏ lồng vực là loài ưu thế, vì cỏ sống được dù có ít khóm', 'Barnyard grass is dominant: it survives with few clumps'), feedback: q('Cỏ có quá ít nên ảnh hưởng nhỏ tới quần xã.', 'There is too little of this grass to affect the community much.') }
            ],
            explain: q('Loài ưu thế có nhiều cá thể và ảnh hưởng lớn tới quần xã. Ở ruộng này đó là lúa.', 'A dominant species is abundant and strongly affects its community. In this field that is rice.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con vận dụng kiến thức về mật độ, loài đặc trưng và quần xã vào thực tế sản xuất và bảo tồn.',
          'Apply population density, characteristic species and community ideas to farming and conservation.'),
        figure: { svg: picLevels, alt: ALT_LEVELS },
        questions: [
          { id: 'b8-pc-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Người nuôi cá chép trong ao luôn tính toán mật độ thả cá vừa phải thay vì thả thật dày vì lí do nào?', 'Why do fish farmers choose a moderate stocking density for carp instead of crowding the pond?'),
            options: [
                { text: q('Thả quá dày gây thiếu thức ăn, thiếu oxygen và dễ phát bệnh', 'Overcrowding causes hunger, low oxygen and disease'), correct: true, feedback: q('Đúng rồi. Mật độ quá cao vượt sức chứa môi trường khiến cá chậm lớn và dễ chết.', 'Right. Excessive density exceeds habitat capacity, slowing growth and spreading disease.') },
                { text: q('Thả thật dày giúp cá bơi sát giữ ấm nên đàn cá lớn nhanh hơn', 'Crowding helps fish stay warm together and grow faster'), feedback: q('Quá đông khiến cá tranh giành thức ăn và oxygen hoà tan, làm chậm lớn và dễ nhiễm bệnh.', 'Crowding drains food and dissolved oxygen, slowing growth and spreading disease.') },
                { text: q('Thả thật dày thì nước nhiều oxygen hơn vì cá bơi khuấy nước', 'Crowding adds oxygen, because the fish stir up the water'), feedback: q('Cá bơi có khuấy nước, nhưng nhiều cá thì cũng thở nhiều, nên oxygen dễ thiếu hơn.', 'Swimming does stir the water, but more fish also breathe more, so oxygen runs short more easily.') }
            ],
            explain: q('Giữ mật độ phù hợp giúp các cá thể đủ thức ăn, oxygen và không gian sống, đạt năng suất cao.', 'Keeping density suitable ensures enough food, oxygen and space for healthy growth.') },

          { id: 'b8-pc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Ngoài tự nhiên, voọc Cát Bà chỉ sống trên đảo Cát Bà và còn rất ít. Trong quần xã rừng trên đảo, voọc Cát Bà là loài gì?', 'In the wild, the Cat Ba langur lives only on Cat Ba Island, and very few are left. What is it in the island’s forest community?'),
            options: [
                { text: q('Loài đặc trưng, vì chỉ có ở quần xã rừng trên đảo này', 'Characteristic: it is found only in this island’s forest'), correct: true, feedback: q('Đúng. Vì không nơi nào khác có loài này nên rừng trên đảo rất cần được giữ gìn.', 'Right. No other place has this species, so the island’s forest really needs protecting.') },
                { text: q('Loài ưu thế, vì đây là loài nổi tiếng nhất trên đảo', 'Dominant: it is the most famous species on the island'), feedback: q('Nổi tiếng không làm một loài thành ưu thế. Voọc còn rất ít con.', 'Fame does not make a species dominant. Very few langurs are left.') },
                { text: q('Loài ưu thế, vì voọc to hơn phần lớn thú trên đảo', 'Dominant: it is larger than most mammals on the island'), feedback: q('Loài ưu thế phải có nhiều cá thể và ảnh hưởng lớn. To hơn thì chưa đủ.', 'A dominant species must be abundant and influential. Being larger is not enough.') }
            ],
            explain: q('Loài đặc trưng chỉ có ở một quần xã nhất định. Voọc Cát Bà trong tự nhiên chỉ có trên đảo Cát Bà.', 'A characteristic species occurs only in one community. Wild Cat Ba langurs live only on Cat Ba Island.') },

          { id: 'b8-pc-a3', type: 'mcq', kind: 'connect',
            figure: { svg: picPlanting, alt: q('Lúc đầu chỉ có keo. Vài năm sau có thêm hai loài cây khác và một con chim.', 'At first only acacias. Years later there are two more tree species and a bird.') },
            prompt: q('Một khu rừng chỉ trồng keo. Người ta trồng xen thêm vài loài cây khác, vài năm sau có thêm chim và côn trùng đến ở. Đặc trưng nào của quần xã đã tăng?', 'A forest was planted with acacia only. People add several other tree species, and after some years more birds and insects move in. Which community trait has increased?'),
            options: [
                { text: q('Độ đa dạng, vì quần xã có thêm nhiều loài', 'Diversity, because the community has more species'), correct: true, feedback: q('Đúng. Thêm loài cây kéo theo thêm loài vật, nên quần xã đa dạng hơn.', 'Right. More tree species bring more animal species, so the community is more diverse.') },
                { text: q('Mật độ cây keo, vì keo mọc dày hơn trước', 'Acacia density, because acacias grow more densely'), feedback: q('Đề không nói số cây keo tăng. Mật độ keo lại là đặc trưng của quần thể.', 'Nothing says there are more acacias. Acacia density is also a population trait.') },
                { text: q('Nhóm tuổi của rừng, vì các cây khác tuổi nhau', 'Age groups, because the trees differ in age'), feedback: q('Nhóm tuổi là đặc trưng của từng quần thể, không phải của quần xã nhiều loài.', 'Age groups are a trait of each population, not of a community of many species.') }
            ],
            explain: q('Mật độ và nhóm tuổi là đặc trưng của quần thể. Độ đa dạng nói về số loài và số cá thể mỗi loài trong quần xã.', 'Density and age groups are population traits. Diversity describes how many species a community has and how many individuals of each.') },

          { id: 'b8-pc-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử một khu rừng lim xanh có 12 cây non, 90 cây đang ra hoa kết quả và 40 cây già. Việc nào giúp quần thể khỏi giảm dần?', 'Suppose an ironwood forest has 12 young trees, 90 trees that flower and fruit, and 40 old trees. What helps keep the population from shrinking?'),
            options: [
                { text: q('Bảo vệ cây non mọc tự nhiên và trồng thêm cây lim con', 'Protect wild saplings and plant more young ironwoods'), correct: true, feedback: q('Đúng. Nhóm trước sinh sản đang quá ít nên cần được bổ sung.', 'Right. The pre-reproductive group is too small and needs more trees.') },
                { text: q('Chỉ cần giữ 40 cây già, vì cây già to và sống rất lâu', 'Keep only the 40 old trees, as they are big and live long'), feedback: q('Cây già rồi cũng chết. Không có cây non thay thế thì quần thể vẫn giảm.', 'Old trees die in the end. Without young ones to replace them, the population still shrinks.') },
                { text: q('Chặt bớt cây đang ra quả để ba nhóm tuổi bằng nhau', 'Cut some fruiting trees so the three groups are equal'), feedback: q('Chặt cây đang ra quả làm mất nguồn hạt, cây non càng ít.', 'Cutting fruiting trees removes the seed source, so there will be even fewer saplings.') }
            ],
            explain: q('12 cây non ít hơn hẳn 90 cây đang sinh sản, giống tháp suy thoái. Muốn rừng bền thì phải có thêm cây non lớn lên.', '12 young trees are far fewer than 90 reproducing trees, like a declining pyramid. For the forest to last, more young trees must grow up.') },
          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-pc-apply-fish-season', 'real-world', q('Ở một con sông (minh hoạ), đàn cá về đẻ trứng vào một mùa trong năm. Vì sao nên tạm ngừng đánh bắt cá đúng vào mùa sinh sản này?', 'In a river (illustrative), a fish population spawns during one season each year. Why should fishing pause specifically during this breeding season?'),
            { svg: picFishSeason, alt: q('Đoạn sông minh hoạ có đàn cá bơi về vùng đẻ trứng kèm câu hỏi về việc tạm ngừng đánh bắt.', 'Illustrative river section with spawning fish and a question about pausing fishing.') }, [
              [q('Giữ cá bố mẹ tạo thế hệ con, tránh quần thể suy giảm mạnh', 'Keeps adult fish to produce offspring and avoid sharp population decline'), q('Đúng. Nếu đánh bắt ráo riết đúng lúc cá đẻ trứng, quần thể mất cả cá trưởng thành lẫn thế hệ cá con nên kích thước quần thể sẽ tụt giảm nghiêm trọng.', 'Right. Heavy fishing during spawning removes both adults and the next generation, causing population size to drop sharply.')],
              [q('Cá đẻ rất nhiều trứng nên bắt bao nhiêu cũng không bị giảm', 'Fish lay so many eggs that catching any number causes no harm'), q('Tuy cá đẻ nhiều trứng nhưng tỉ lệ sống sót của cá con không cao; nếu bắt mất cá bố mẹ trước khi đẻ, quần thể vẫn suy giảm nhanh.', 'Although fish lay many eggs, few fry survive; catching adults before they spawn still shrinks the population quickly.')],
              [q('Chỉ cần thả cá giống, không cần ngừng bắt vào mùa đẻ trứng', 'Just release baby fish; there is no need to pause fishing while they spawn'), q('Thả cá giống chỉ bổ sung một phần, còn bảo vệ cá bố mẹ tự sinh sản mới giúp quần thể phục hồi bền vững và giữ cân bằng.', 'Releasing fry helps only partly; protecting breeding adults is essential for sustainable recovery of the population.')]
            ], q('Bảo vệ sinh vật vào mùa sinh sản giúp quần thể luôn có thế hệ mới bổ sung, không bị suy giảm.', 'Protecting species during breeding season ensures new offspring replenish the population so it does not decline.'))
        ],
        mission: q('Con thử quan sát một bồn hoa hoặc công viên gần nhà (cùng người lớn nếu gần ao hồ): chỉ ra 1 ví dụ về quần thể và 1 ví dụ về quần xã.',
          'Observe a nearby garden or park (with an adult near any water): name 1 example of a population and 1 example of a community.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'pop-def', front: q('Quần thể sinh vật là gì?', 'What is a biological population?'),
            back: q('Tập hợp các cá thể cùng loài, sống trong một không gian, thời điểm nhất định và có khả năng sinh sản tạo thế hệ mới.', 'Individuals of one species living in the same space and time that can reproduce to form new generations.'),
            figure: { svg: picLevels, alt: ALT_LEVELS } },
          { id: 'pop-density', front: q('Mật độ cá thể trong quần thể được tính như thế nào?', 'How is population density calculated?'),
            back: q('Mật độ = số cá thể chia cho diện tích hoặc thể tích (ví dụ: ô đất 1 m² có 6 cây ngô nhỏ thì mật độ là 6 cây/m²).', 'Density = number of individuals divided by area or volume (e.g. 6 young maize plants on 1 m² give 6 plants/m²).'),
            figure: { svg: picDensity, alt: ALT_DENSITY } },
          { id: 'age-pyramids', front: q('Ba kiểu tháp tuổi của quần thể là gì?', 'What are the three age pyramid types?'),
            back: q('Tháp phát triển (đáy rộng, tăng), tháp ổn định (nhóm trước sinh sản gần bằng nhóm sinh sản) và tháp suy thoái (đáy hẹp, giảm).', 'Growing (wide base, increasing), stable (pre-reproductive nearly equal to reproductive) and declining (narrow base, shrinking).'),
            figure: { svg: picThree, alt: ALT_THREE } },
          { id: 'comm-def', front: q('Quần xã sinh vật khác quần thể ở điểm nào?', 'How does a community differ from a population?'),
            back: q('Quần xã gồm nhiều quần thể thuộc nhiều loài khác nhau cùng sống và gắn bó trong một khu vực.', 'A community consists of multiple populations of different species living and interacting in one area.') },
          { id: 'dominant-endemic', front: q('Phân biệt loài ưu thế và loài đặc trưng trong quần xã.', 'Distinguish dominant species from characteristic species.'),
            back: q('Loài ưu thế đông và ảnh hưởng lớn (lúa ở ruộng lúa); loài đặc trưng chỉ có ở một quần xã nhất định (voọc trên đảo Cát Bà).', 'Dominant species are abundant and influential (rice); characteristic species exist only in one community (Cat Ba langur).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-populations-communities", [
 {
  "q": "b8-pc-p2",
  "img": "cabbage-farm-rows",
  "h": 225,
  "alt": {
   "vi": "Một mảnh ruộng rau ở Việt Nam trồng thẳng hàng những cây bắp cải xanh tròn tươi tốt trên nền đất tối màu dưới nắng.",
   "en": "A sunlit Vietnamese farm field planted with neat rows of fresh round green cabbages in dark soil."
  }
 },
 {
  "q": "b8-pc-p6",
  "img": "lush-rice-field",
  "h": 225,
  "alt": {
   "vi": "Một cánh đồng lúa xanh rộng mênh mông ở Việt Nam với dày đặc những khóm lúa cao trải dài tới chân trời.",
   "en": "A vast green Vietnamese rice paddy field filled densely with tall swaying rice stalks stretching to the horizon."
  }
 },
 {
  "q": "b8-pc-a1",
  "img": "carp-fish-pond",
  "h": 225,
  "alt": {
   "vi": "Một ao nuôi cá nước ngọt yên tĩnh ở Việt Nam có bốn con cá chép màu bạc bơi gần mặt nước gợn sóng.",
   "en": "A quiet freshwater farm pond in Vietnam with four silver carp swimming near the rippled water surface."
  }
 },
 {
  "q": "b8-pc-a2",
  "img": "cat-ba-langur",
  "h": 225,
  "alt": {
   "vi": "Một con voọc Cát Bà đầu lông vàng thân đen đang ngồi yên trên cành cây xanh bên vách núi đá vôi ở Việt Nam.",
   "en": "A single golden-headed Cat Ba langur with black fur perched on a leafy branch beside limestone cliffs in Vietnam."
  }
 },
 {
  "q": "b8-pc-a4",
  "img": "ironwood-forest-trees",
  "h": 225,
  "alt": {
   "vi": "Một khu rừng có nhiều thân cây gỗ thẳng, cao, to nhỏ khác nhau; sát mặt đất có vài cây con.",
   "en": "A forest with many tall, straight tree trunks of different widths and a few small saplings near the ground."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
