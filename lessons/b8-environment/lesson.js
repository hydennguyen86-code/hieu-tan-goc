/* b8-environment - Natural balance and environmental protection (Science 8, Chapter VIII, Lessons 46-47, SGK KHTN 8 KNTT pp. 188-194).
 * Reuses drawing helpers from lessons/b8-environment/widgets.js so pictures and lab stay consistent.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-environment/balance-lab'].model, D = M.draw;
  var INK = '#1e293b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#0369a1', AMBER = '#b45309', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 230;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }

  /* ---------------- figures ---------------- */
  var picBalanced = pic(D.controlSvg('balanced'), 235);
  var picNoPred = pic(D.controlSvg('no_predator'), 235);
  var picForest = pic(D.impactSvg('forest'), 235);
  var picWater = pic(D.impactSvg('water'), 235);
  var picAir = pic(D.impactSvg('air'), 235);
  var picProtect = pic(D.protectSvg(true), 210);
  var picMangroveLink = pic(
    box(16, 40, 108, 114, GREEN, '#dcfce7') + lab(70, 84, 'Rừng ngập', 'Mangroves', GREEN, 18) + lab(70, 122, 'sinh cảnh', 'habitat', INK, 18) +
    arrow(126, 96, 152, 96, BLUE, 5) +
    box(154, 40, 96, 114, BLUE, '#e0f2fe') + lab(202, 84, 'Quần xã', 'Community', BLUE, 18) + lab(202, 122, 'cá, tôm', 'fish, shrimp', INK, 18) +
    arrow(252, 96, 278, 96, AMBER, 5) +
    box(280, 40, 104, 114, AMBER, '#fef3c7') + lab(332, 84, 'Ngư dân', 'Fishers', AMBER, 18) + lab(332, 122, 'thuỷ sản', 'catches', INK, 18) +
    lab(200, 198, 'Mất sinh cảnh làm giảm quần thể cá tôm', 'Lost habitat shrinks fish populations', INK, 18), 224);

  var mapPic = pic(
    box(16, 16, 368, 56, GREEN, '#dcfce7') + lab(200, 50, 'CÂN BẰNG TỰ NHIÊN & MÔI TRƯỜNG', 'NATURAL BALANCE & ENVIRONMENT', GREEN, 18) +
    box(16, 88, 176, 114, BLUE, '#e0f2fe') + lab(104, 126, 'Khống chế sinh học', 'Bio control', BLUE, 18) + lab(104, 166, 'Tự điều chỉnh', 'Self-regulating', INK, 18) +
    box(208, 88, 176, 114, RED, '#fee2e2') + lab(296, 126, 'Mất cân bằng', 'Imbalance', RED, 18) + lab(296, 166, 'Phá rừng, ô nhiễm', 'Logging, pollution', INK, 18) +
    box(16, 218, 368, 88, TEAL, '#ccfbf1') + lab(200, 254, 'Xử lí chất thải · Năng lượng sạch', 'Treat waste · Clean energy', TEAL, 18) + lab(200, 286, 'Trồng rừng · Bảo vệ động vật hoang dã', 'Reforest · Protect wildlife', INK, 18), 324);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, units 7.5 "Ecosystem Dynamics" and 7.6 "Earth's Resources and Human Impact", CC BY-NC 4.0; words and pictures our own) */
  var PURPLE = '#7c3aed', MUTED = '#64748b';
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
    lab(200, 30, '+ Thả vịt', '+ add ducks', BLUE, 18) +
    box(18, 66, 166, 104, GREEN, '#ecfccb') + box(216, 66, 166, 104, GREEN, '#ecfccb') +
    rice(44, 150) + rice(100, 150) + rice(156, 150) + snail(54, 100) + snail(98, 92) + snail(142, 104) + snail(70, 136) + snail(126, 140) + snail(164, 124) +
    arrow(188, 118, 212, 118, BLUE, 4) +
    rice(244, 150) + rice(352, 150) + duck(282, 116) + lab(342, 112, '?', '?', PURPLE, 30) +
    lab(101, 196, 'Nhiều ốc', 'Many snails', AMBER, 18) + lab(299, 196, 'Ốc? Lúa?', 'Snails? Rice?', PURPLE, 18) +
    lab(200, 238, 'minh hoạ', 'illustration', MUTED, 18), 262);
  function tree(x, y, s, c) {
    return '<g class="tree" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-4" y="-6" width="8" height="26" fill="#92400e"/>' +
      '<circle cx="0" cy="-20" r="18" fill="' + (c || '#16a34a') + '" stroke="#14532d" stroke-width="2"/></g>';
  }
  function stump(x, y) { return '<rect class="stump" x="' + (x - 7) + '" y="' + (y - 10) + '" width="14" height="10" rx="2" fill="#a16207" stroke="#78350f" stroke-width="1.5"/>'; }
  function sprout(x, y) { return '<path class="sprout" d="M' + x + ',' + y + ' l0,-26 M' + x + ',' + (y - 16) + ' q-10,-8 -14,-2 M' + x + ',' + (y - 22) + ' q10,-8 14,-2" stroke="' + GREEN + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>'; }
  /* old forest -> cut down, saplings planted -> how long until balance returns? (the picture does not say) */
  var picRecovery = pic(
    lab(200, 24, 'Minh hoạ', 'Illustration', MUTED, 18) +
    box(10, 54, 110, 116, GREEN, '#f0fdf4') + box(145, 54, 110, 116, AMBER, '#fffbeb') + box(280, 54, 110, 116, PURPLE, '#faf5ff') +
    tree(40, 140, 1.3, '#15803d') + tree(88, 140, 1.4, '#166534') + tree(64, 150, 1, '#22c55e') +
    '<path d="M44,74 q5,-6 10,0 q5,-6 10,0 M78,64 q5,-6 10,0 q5,-6 10,0" stroke="' + INK + '" stroke-width="2" fill="none"/>' +
    arrow(122, 110, 143, 110, RED, 4) +
    stump(170, 150) + stump(230, 150) + sprout(182, 152) + sprout(200, 152) + sprout(218, 152) +
    arrow(257, 110, 278, 110, MUTED, 4) +
    lab(335, 126, '?', '?', PURPLE, 44) +
    lab(65, 196, 'Rừng già', 'Old forest', GREEN, 18) + lab(200, 196, 'Trồng cây non', 'Saplings planted', AMBER, 18) + lab(335, 196, 'Bao lâu?', 'How long?', PURPLE, 18), 226);
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-environment',
    version: 4,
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
        scenario: q('Ở một vùng rừng núi, người ta chặt sạch rừng đầu nguồn để lấy gỗ. Mùa mưa năm sau, ngôi làng dưới chân núi bị lũ quét và đất sạt lở nặng.',
          'In a mountain valley, all upstream forest trees are logged. The next rainy season, the village below is hit by flash floods and landslides.'),
        figure: { svg: picForest, alt: q('Chuỗi hậu quả của chặt phá rừng đầu nguồn: mất tán cây, xói mòn đất, lũ quét và mất đa dạng loài.', 'Consequence chain of watershed deforestation: loss of canopy, soil erosion, flash floods and species loss.') },
        prompt: q('Tại sao chặt rừng trên núi cao lại gây lũ quét và sạt lở cho ngôi làng tận dưới chân núi?', 'Why does logging trees high on a mountain cause flash floods and landslides in a village below?'),
        options: [
          { text: q('Không còn rễ và tán cây giữ nước, giữ đất nên nước mưa đổ dồn xuống', 'Without tree roots and canopy holding soil and rain, water rushes down') },
          { text: q('Vì cây rừng hút hết mây trên trời nên trời không bao giờ mưa nữa', 'Because forest trees absorb clouds so rain stops completely') },
          { text: q('Vì chặt cây làm không khí mất hết khí oxygen chỉ sau một đêm', 'Because cutting trees removes all oxygen from air overnight') },
          { text: q('Vì rễ cây vốn làm đất tơi xốp hơn nên chặt cây giúp đất cứng lại', 'Because roots loosen soil, so logging makes slopes harder') }
        ],
        answer: 0,
        reveal: q('Trong tự nhiên, mọi thành phần gắn kết chặt chẽ. Rừng đầu nguồn giữ đất, thấm nước mưa và nuôi dưỡng quần xã; phá rừng làm đứt cân bằng tự nhiên và kéo theo hàng loạt hậu quả.',
          'In nature, every component is linked. Watershed forests anchor soil, absorb rain and shelter communities; clearing them breaks natural balance and triggers cascading harm.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con làm lần lượt ba phần của mô hình: dự đoán rồi thử khống chế sinh học giữa thỏ tuyết và linh miêu, xem 3 chuỗi hậu quả ô nhiễm – phá rừng và chọn cách bảo vệ môi trường phù hợp.',
          'Complete all three tabs: predict and test hare–lynx biological control, explore 3 human-impact chains, and choose sustainable protection actions.'),
        widget: 'b8-environment/balance-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Cân bằng tự nhiên**, con chọn dự đoán khi săn bắt hết linh miêu.', 'In **1. Natural balance**, predict what happens if all lynx are hunted.') },
          { id: 'control', auto: true, text: q('Bấm thử cả **Có thiên địch (cân bằng)** và **Săn hết linh miêu** để so sánh.', 'Test both **With predator** and **Remove all lynx** to compare.') },
          { id: 'impact', auto: true, text: q('Ở phần **2. Chuỗi hậu quả**, con bấm xem đủ cả 3 tác động của con người.', 'In **2. Impact chains**, inspect all 3 human-impact scenarios.') },
          { id: 'action', auto: true, text: q('Ở phần **3. Chọn cách bảo vệ**, con chọn đúng giải pháp cho ít nhất 2/3 tình huống.', 'In **3. Pick the fix**, choose the right measure for at least 2 of 3 cases.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('**Cân bằng tự nhiên** là trạng thái ổn định của các cấp tổ chức sống, duy trì nhờ **khống chế sinh học**.',
            '**Natural balance** is the stable state of living systems, maintained through **biological control**.') },
          { type: 'chain', title: q('Cân bằng tự nhiên và khống chế sinh học', 'Natural balance and biological control'), items: [
            { svg: picBalanced, alt: q('Đồ thị thỏ tuyết và linh miêu dao động nhịp nhàng quanh mức cân bằng.', 'Snowshoe hare and lynx numbers oscillating together around balance.'),
              text: q('**Khống chế sinh học**: số lượng loài này (thỏ tuyết) được giữ ổn định nhờ loài kia (linh miêu) và ngược lại.', '**Biological control**: one population (hares) is kept in check by another (lynx) and vice versa.') },
            { svg: picNoPred, alt: q('Khi mất linh miêu, số thỏ tăng vọt rồi sụt giảm mạnh vì cạn thức ăn.', 'Without lynx, hares spike then crash as plants run out.'),
              text: q('Trong nông nghiệp, dùng **thiên địch** trừ sâu thay nhiều thuốc hoá học là ứng dụng khống chế sinh học.', 'In farming, using **natural enemies** against pests instead of heavy chemicals applies biological control.') }
          ] },
          { type: 'check', question: { id: 'b8-en-c1', type: 'mcq', kind: 'explain',
            prompt: q('Hiện tượng số lượng thỏ tuyết và linh miêu tự điều chỉnh, kìm hãm lẫn nhau trong rừng là ví dụ của điều gì?', 'Snowshoe hare and lynx numbers keeping each other in check in a forest is an example of what?'),
            options: [
              { text: q('Khống chế sinh học giúp duy trì cân bằng tự nhiên', 'Biological control helping maintain natural balance'), correct: true, feedback: q('Đúng rồi. Khi thỏ tăng thì linh miêu tăng ăn bớt thỏ; thỏ giảm thì linh miêu giảm, giữ cân bằng.', 'Right. More hares feed more lynx, which brings hares back down to balance.') },
              { text: q('Ô nhiễm môi trường do vi sinh vật gây bệnh tạo ra', 'Environmental pollution caused by disease-causing microbes'), feedback: q('Đây là quan hệ tự nhiên giữa vật ăn thịt và con mồi, không phải ô nhiễm.', 'This is a natural predator–prey link, not pollution.') },
              { text: q('Biến đổi khí hậu làm băng tan ở hai cực Trái Đất', 'Climate change melting polar ice caps'), feedback: q('Biến đổi khí hậu liên quan khí nhà kính, không phải quan hệ thỏ tuyết – linh miêu.', 'Climate change stems from greenhouse gases, not the hare–lynx cycle.') }
            ],
            explain: q('Khống chế sinh học là hiện tượng số lượng cá thể của quần thể này được khống chế ở mức nhất định bởi quần thể kia.', 'Biological control occurs when one population keeps another\'s numbers within limits.') } },
          { type: 'chain', title: q('Nguyên nhân gây mất cân bằng và ô nhiễm môi trường', 'Causes of imbalance and environmental pollution'), items: [
            { svg: picWater, alt: q('Xả nước thải chưa xử lí gây ô nhiễm nước và làm cá tôm chết.', 'Untreated wastewater pollutes rivers and kills aquatic life.'),
              text: q('Xả nước thải, rác thải chưa xử lí, thuốc bảo vệ thực vật và vi sinh vật gây bệnh làm **ô nhiễm** đất, nước.', 'Untreated wastewater, trash, pesticides and pathogens **pollute** soil and water.') },
            { svg: picAir, alt: q('Đốt nhiều nhiên liệu hoá thạch tăng CO₂, gây ô nhiễm không khí và biến đổi khí hậu.', 'Burning fossil fuels raises CO₂, causing air pollution and climate change.'),
              text: q('Đốt nhiều than, xăng dầu làm tăng khí nhà kính, gây **ô nhiễm không khí** và **biến đổi khí hậu**.', 'Burning heavy coal and oil raises greenhouse gases, driving **air pollution** and **climate change**.') }
          ] },
          { type: 'check', question: { id: 'b8-en-c2', type: 'mcq', kind: 'predict',
            prompt: q('Nếu một nhà máy xả thẳng nước thải chứa hoá chất độc chưa qua xử lí xuống dòng sông, hậu quả trực tiếp nhất là gì?', 'If a factory dumps untreated chemical wastewater straight into a river, what is the most direct consequence?'),
            options: [
              { text: q('Nước ô nhiễm, cá tôm chết và hại sức khoẻ dân cư', 'Water pollutes, fish die and human health suffers'), correct: true, feedback: q('Đúng rồi. Hoá chất độc phá vỡ quần xã thuỷ sinh và làm bẩn nguồn nước sinh hoạt.', 'Right. Toxic chemicals harm aquatic communities and contaminate drinking water.') },
              { text: q('Độ đa dạng loài cá dưới sông tăng gấp đôi chỉ sau một tuần', 'Fish species diversity in the river doubles within one week'), feedback: q('Ô nhiễm hoá chất làm giảm mạnh độ đa dạng sinh học chứ không tăng.', 'Chemical pollution sharply reduces biodiversity rather than raising it.') },
              { text: q('Dòng sông tự lọc sạch hoàn toàn mọi hoá chất độc ngay lập tức', 'The river instantly purifies all toxic chemicals by itself'), feedback: q('Khả năng tự làm sạch của sông có giới hạn; nước thải độc vượt ngưỡng gây ô nhiễm nặng.', 'A river\'s self-cleaning capacity is limited; toxic dumping overwhelms it.') }
            ],
            explain: q('Nước thải công nghiệp chưa xử lí gây ô nhiễm nguồn nước, huỷ hoại sinh vật thuỷ sinh và đe doạ sức khoẻ con người.', 'Untreated industrial wastewater pollutes rivers, kills aquatic life and harms human health.') } },
          { type: 'chain', title: q('Biện pháp bảo vệ môi trường và động vật hoang dã', 'Protecting the environment and wildlife'), items: [
            { svg: picProtect, alt: q('Các biện pháp: xử lí rác và nước thải, năng lượng tái tạo, trồng rừng.', 'Actions: treat waste, use clean energy and plant forests.'),
              text: q('Hạn chế ô nhiễm bằng cách **xử lí chất thải**, dùng **năng lượng tái tạo** (gió, mặt trời) và **trồng cây xanh**.', 'Curb pollution by **treating waste**, using **renewable energy** (wind, solar) and **planting trees**.') },
            { svg: picForest, alt: q('Trồng và bảo vệ rừng giúp chống xói mòn, giữ đa dạng sinh học.', 'Planting and protecting forests stops erosion and preserves biodiversity.'),
              text: q('Bảo vệ **động vật hoang dã** có nguy cơ tuyệt chủng bằng cấm săn bắt, giữ rừng và tuyên truyền nâng cao ý thức.', 'Protect endangered **wildlife** by banning poaching, preserving forests and raising awareness.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Mỗi học sinh đều góp phần bảo vệ môi trường được ngay hôm nay: **phân loại rác tại nhà**, tiết kiệm điện nước, hạn chế đồ nhựa dùng một lần và chăm sóc cây xanh.',
            'Students can help every day: **sort waste at home**, save electricity and water, cut single-use plastics and care for plants.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic, alt: q('Bản đồ tóm tắt bài Cân bằng tự nhiên và bảo vệ môi trường.', 'Summary map of Natural Balance and Environmental Protection.'), caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picBalanced, alt: q('Khống chế sinh học giữ cân bằng.', 'Biological control keeps balance.'), text: q('Khống chế sinh học giúp các quần thể giữ mức cân bằng.', 'Biological control keeps populations in balance.') },
          { svg: picForest, alt: q('Phá rừng gây xói mòn và lũ lụt.', 'Deforestation causes erosion and floods.'), text: q('Phá rừng, săn bắt bừa bãi làm mất cân bằng tự nhiên.', 'Logging and poaching break natural balance.') },
          { svg: picWater, alt: q('Ô nhiễm nước từ nước thải.', 'Water pollution from wastewater.'), text: q('Rác thải, hoá chất và khí thải gây ô nhiễm, biến đổi khí hậu.', 'Waste, chemicals and emissions pollute and warm climate.') },
          { svg: picProtect, alt: q('Xử lí rác, năng lượng sạch, trồng cây.', 'Treat waste, clean energy, trees.'), text: q('Xử lí chất thải, năng lượng sạch và bảo vệ rừng, động vật.', 'Treat waste, use clean energy and protect wildlife.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Mọi tác động làm mất một loài trong lưới thức ăn đều lan rộng và phá vỡ cân bằng của cả hệ sinh thái.', 'Losing any species in a food web ripples outward and disrupts ecosystem balance.') },
          { lesson: 'b8-populations-communities', note: q('Bảo vệ môi trường sống giúp duy trì kích thước quần thể ổn định và giữ cao độ đa dạng của quần xã.', 'Protecting habitats keeps population sizes healthy and community diversity high.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'b8-en-p1', type: 'mcq', kind: 'explain',
            prompt: q('Biện pháp nào trong nông nghiệp ứng dụng trực tiếp hiện tượng **khống chế sinh học**?', 'Which farming practice directly applies **biological control**?'),
            options: [
              { text: q('Dùng thiên địch như ong mắt đỏ, bọ rùa để diệt sâu hại lúa, rau', 'Using natural enemies like ladybirds or parasitic wasps against pests'), correct: true, feedback: q('Đúng rồi. Dùng loài thiên địch khống chế loài gây hại giúp giảm thuốc hoá học và giữ cân bằng.', 'Right. Natural enemies control pests while reducing chemical sprays and keeping balance.') },
              { text: q('Phun thuốc trừ sâu hoá học liều gấp ba lần mức hướng dẫn mỗi tuần', 'Spraying triple-strength chemical pesticides every single week'), feedback: q('Phun quá nhiều thuốc hoá học giết cả sinh vật có ích và gây ô nhiễm đất, nước.', 'Heavy chemical spraying kills helpful species and pollutes soil and water.') },
              { text: q('Đốt toàn bộ rơm rạ và cỏ dại quanh ruộng sau mỗi vụ thu hoạch', 'Burning all straw and grass around fields after every harvest'), feedback: q('Đốt rơm rạ gây khói bụi ô nhiễm không khí và làm chết vi sinh vật đất.', 'Burning straw pollutes air and kills helpful soil microbes.') }
            ],
            explain: q('Sử dụng thiên địch phòng trừ sâu bệnh là ứng dụng khống chế sinh học an toàn cho môi trường.', 'Using natural enemies against pests applies biological control safely.') },

          { id: 'b8-en-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu một loài sinh vật ngoại lai ăn tạp (như ốc bươu vàng) xâm nhập mạnh vào đồng ruộng mà không có thiên địch, điều gì sẽ xảy ra?', 'If a voracious invasive species (like golden apple snails) enters rice fields with no natural enemies, what happens?'),
            options: [
              { text: q('Chúng bùng phát, phá mùa màng và lấn át loài bản địa', 'They explode, ruin crops and crowd out native species'), correct: true, feedback: q('Đúng rồi. Thiếu thiên địch kìm hãm khiến loài ngoại lai bùng phát, phá vỡ cân bằng quần xã.', 'Right. Without predators to check them, invasive species explode and upset community balance.') },
              { text: q('Chúng lập tức biến mất sau hai ngày vì không thích sống ở đồng ruộng', 'They vanish in two days because they dislike rice fields'), feedback: q('Loài ngoại lai thích nghi mạnh sẽ phát triển nhanh chứ không tự biến mất.', 'Adaptable invasive species spread fast rather than vanishing.') },
              { text: q('Các cây lúa tự mọc cao gấp đôi để tránh không bị ốc ăn lá', 'Rice plants instantly double in height to escape the snails'), feedback: q('Lúa non bị ốc bươu vàng cắn phá mạnh, không tự mọc cao né được.', 'Young rice is heavily eaten by golden apple snails.') }
            ],
            explain: q('Sinh vật ngoại lai thiếu thiên địch gây bùng phát số lượng, phá mùa màng và đe doạ đa dạng sinh học bản địa.', 'Invasive species without natural enemies multiply unchecked, harming crops and native biodiversity.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-en-whatif-duck-snails', 'what-if', q('Một thửa ruộng đang có nhiều ốc bươu vàng phá lúa (minh hoạ). Nếu nông dân thả đàn vịt ăn ốc vào ruộng, số lượng ốc và cây lúa sẽ đổi thế nào?', 'A rice field has many golden apple snails damaging the crop (illustrative). If farmers release ducks that eat snails into the field, how do snail numbers and rice change?'),
            { svg: picDuckSnails, alt: q('Ruộng nhiều ốc bươu vàng bên trái, mũi tên thả vịt sang khung ruộng có chú vịt và dấu hỏi về ốc và lúa bên phải (minh hoạ).', 'Snail-filled rice field on the left, arrow adding ducks to a field with a duck and question marks for snails and rice (illustrative).') }, [
              [q('Ốc bươu vàng giảm mạnh nhờ vịt ăn, lúa ít bị phá hơn', 'Snails drop sharply as ducks eat them, so rice suffers less damage'), q('Đúng. Vịt đóng vai trò thiên địch ăn ốc bươu vàng (ứng dụng khống chế sinh học), giúp giảm số lượng ốc và bảo vệ cây lúa mà ít phải dùng thuốc hoá học.', 'Right. Ducks act as natural predators of golden apple snails (biological control), cutting snail numbers and protecting rice with less chemical pesticide.')],
              [q('Ốc giảm nhưng lúa bị hại nặng hơn vì vịt ăn lúa', 'Snails drop, but rice suffers worse damage because ducks eat the rice'), q('Vịt thả vào ruộng chủ yếu ăn ốc bươu vàng và côn trùng hại lúa, nên giúp lúa đỡ bị phá hơn.', 'Ducks released into rice fields mainly eat golden apple snails and insect pests, helping protect the rice crop.')],
              [q('Số ốc giữ nguyên và lúa vẫn bị phá hại y như trước', 'Snail numbers stay unchanged and rice suffers the same damage as before'), q('Khi có thiên địch là vịt ăn ốc, số lượng ốc bươu vàng bị kìm hãm rõ rệt nên mức độ phá hại cây lúa giảm đi.', 'Introducing ducks as predators clearly suppresses snail numbers, reducing damage to the rice crop.')]
            ], q('Ở câu trước, ốc bươu vàng không có thiên địch nên bùng phát. Thả vịt ăn ốc là thêm thiên địch, nên ốc không bùng phát và lúa được bảo vệ.', 'In the earlier question, golden apple snails surged without predators. Releasing snail-eating ducks adds a predator, so snails do not surge and rice stays protected.')),

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.6, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-en-err-instant-recovery', 'find-error', q('Bạn Tùng nói: “Cứ chặt hết một cánh rừng già rồi trồng ngay cây non thay thế thì chỉ một năm sau cân bằng tự nhiên sẽ hồi phục nguyên vẹn.” Tùng sai ở đâu?', 'Tung says: "Clear-cut an old forest and plant saplings right away, and natural balance will fully recover within one year." Where is Tung wrong?'),
            { svg: picRecovery, alt: q('Minh hoạ ba khung: rừng già, rừng bị chặt và trồng cây non, rồi dấu hỏi rừng phục hồi sau bao lâu.', 'Illustration in three boxes: an old forest, the cut forest with saplings planted, then a question mark asking how long recovery takes.') }, [
              [q('Rừng và quần xã cần rất nhiều năm mới phục hồi cân bằng', 'Forests and their communities take many years to rebuild natural balance'), q('Đúng. Cây non cần hàng chục năm mới tạo tán rừng nhiều tầng, đất màu và kéo các loài động vật quay lại; mất cân bằng rất dễ nhưng phục hồi rất lâu.', 'Right. Saplings need decades to form layered canopies, rich soil, and habitats for returning animals; balance is easy to break but slow to rebuild.')],
              [q('Cây non trồng lại không bao giờ lớn lên thành cây gỗ được nữa', 'Newly planted saplings can never grow into adult trees again'), q('Trồng cây gây rừng là việc làm rất tốt và cây non vẫn lớn lên được, nhưng không thể phục hồi ngay cả hệ sinh thái rừng già chỉ trong một năm.', 'Reforestation is valuable and saplings do grow, yet they cannot restore a full old-growth forest ecosystem in just one year.')],
              [q('Tùng nói đúng, vì chỉ cần trồng lại đủ số cây là đủ', 'Tung is right, because planting the same number of trees is enough'), q('Cân bằng tự nhiên của rừng không chỉ là đếm số cây; cần rất nhiều năm để cây lớn thành tán rừng nhiều tầng và nhiều loài sinh vật quay về.', 'Forest balance is not just counting trees; it takes decades for trees to form layered canopies and for diverse species to return.')]
            ], q('Phá vỡ cân bằng tự nhiên diễn ra rất nhanh, còn phục hồi rừng và đa dạng sinh học cần rất nhiều năm nên phải ưu tiên bảo vệ rừng hiện có.', 'Breaking natural balance happens quickly, while restoring forests and biodiversity takes many years, so protecting existing forests is essential.')),

          { id: 'b8-en-p3', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi hành động vào nhóm **Gây ô nhiễm / mất cân bằng** hoặc **Bảo vệ môi trường**.', 'Sort each action into **Causes pollution / imbalance** or **Protects environment**.'),
            buckets: [
              { id: 'harm', label: q('Gây ô nhiễm / mất cân bằng', 'Harmful') },
              { id: 'help', label: q('Bảo vệ môi trường', 'Protective') }
            ],
            items: [
              { text: q('Phân loại rác tái chế và rác hữu cơ tại nhà', 'Sorting recyclable and organic waste at home'), bucket: 'help', feedback: q('Phân loại rác giúp tái chế, ủ phân và giảm lượng rác chôn lấp.', 'Sorting enables recycling and composting, cutting landfill waste.') },
              { text: q('Xả nước thải sinh hoạt chưa xử lí thẳng xuống ao hồ', 'Dumping untreated sewage straight into ponds'), bucket: 'harm', feedback: q('Nước thải chưa xử lí mang hoá chất và vi sinh vật gây bệnh làm ô nhiễm nước.', 'Untreated sewage introduces chemicals and pathogens that pollute water.') },
              { text: q('Lắp điện mặt trời và trồng thêm cây xanh quanh trường', 'Installing solar panels and planting trees at school'), bucket: 'help', feedback: q('Năng lượng tái tạo và cây xanh giảm khí nhà kính và làm sạch không khí.', 'Solar power and trees cut greenhouse gases and clean the air.') },
              { text: q('Săn bắt trái phép động vật hoang dã quý hiếm', 'Illegal poaching of rare wildlife'), bucket: 'harm', feedback: q('Săn bắt trái phép đẩy nhiều loài tới bờ tuyệt chủng và phá cân bằng tự nhiên.', 'Poaching pushes species toward extinction and breaks natural balance.') }
            ],
            explain: q('Phân loại rác, năng lượng sạch và trồng cây giúp bảo vệ môi trường; xả thải bừa bãi và săn bắt trái phép gây suy thoái.', 'Sorting waste, clean energy and planting trees protect nature; dumping and poaching degrade it.') },

          { id: 'b8-en-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Khang nói: "Rác thải y tế và phân động vật chỉ cần đổ ra bãi đất trống là tự sạch, không gây hại gì." Khang sai ở đâu?', 'Khang says: "Medical waste and animal manure dumped on an open lot clean themselves harmlessly." Where is Khang wrong?'),
            options: [
              { text: q('Vi sinh vật gây bệnh sinh sôi, làm ô nhiễm đất và nước', 'Disease microbes thrive and pollute soil and water'), correct: true, feedback: q('Đúng rồi. Đó là nguồn ô nhiễm do vi sinh vật gây bệnh rất nguy hiểm cho người và động vật.', 'Right. Untreated waste fuels dangerous biological pollution affecting people and animals.') },
              { text: q('Rác y tế chỉ gây hại cho không khí chứ không bao giờ ngấm xuống đất', 'Medical waste only harms air and never seeps into soil'), feedback: q('Nước mưa cuốn chất bẩn và mầm bệnh từ bãi rác ngấm sâu vào đất và nguồn nước ngầm.', 'Rain washes contaminants and pathogens straight into soil and groundwater.') },
              { text: q('Phân động vật là chất vô sinh nên không có vi sinh vật nào sống được', 'Animal manure is abiotic so no microbes can live in it'), feedback: q('Phân động vật chứa nhiều chất hữu cơ và vi sinh vật, cần thu gom và ủ xử lí đúng cách.', 'Manure is rich in organic matter and microbes and must be properly composted or treated.') }
            ],
            explain: q('Rác thải bệnh viện, nước thải sinh hoạt và phân động vật không xử lí đúng cách gây ô nhiễm sinh học nghiêm trọng.', 'Improperly handled medical, sewage and animal wastes cause severe microbial pollution.') },

          { id: 'b8-en-p5', type: 'mcq', kind: 'explain',
            prompt: q('Nguồn năng lượng nào dưới đây giúp giảm phát thải khí nhà kính và hạn chế biến đổi khí hậu tốt nhất?', 'Which energy source best reduces greenhouse gas emissions and limits climate change?'),
            options: [
              { text: q('Năng lượng gió và năng lượng mặt trời', 'Wind energy and solar energy'), correct: true, feedback: q('Đúng rồi. Đây là các nguồn năng lượng tái tạo sạch, hầu như không phát thải CO₂ khi vận hành.', 'Right. Wind and solar are clean renewables with minimal CO₂ emissions.') },
              { text: q('Đốt thêm nhiều than đá ở các nhà máy nhiệt điện cũ', 'Burning more coal in older thermal power plants'), feedback: q('Đốt than đá thải lượng lớn khí CO₂ và bụi mịn, làm tăng biến đổi khí hậu.', 'Burning coal emits heavy CO₂ and dust, worsening climate change.') },
              { text: q('Đốt rác thải nhựa để tạo nhiệt đun nước mỗi ngày', 'Burning plastic trash daily to heat water'), feedback: q('Đốt nhựa sinh ra nhiều khí độc hại cho sức khoẻ và môi trường.', 'Burning plastic releases toxic fumes harmful to health and air.') }
            ],
            explain: q('Sử dụng năng lượng tái tạo (gió, mặt trời) thay dần nhiên liệu hoá thạch giúp giảm ô nhiễm không khí và khí nhà kính.', 'Shifting from fossil fuels to wind and solar cuts air pollution and greenhouse gases.') },

          { id: 'b8-en-p6', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao cần bảo vệ các loài động vật hoang dã đang có nguy cơ tuyệt chủng?', 'Why is it essential to protect endangered wild animal species?'),
            options: [
              { text: q('Giữ đa dạng sinh học, nguồn gene và cân bằng tự nhiên', 'Preserves biodiversity, genes and natural balance'), correct: true, feedback: q('Đúng rồi. Khi một loài tuyệt chủng sẽ mất vĩnh viễn nguồn gene quý và làm xáo trộn lưới thức ăn.', 'Right. Extinction permanently erases unique genes and disturbs food webs.') },
              { text: q('Để bắt toàn bộ chúng về nhốt trong lồng sắt làm cảnh tại nhà', 'So everyone can keep them locked in cages at home'), feedback: q('Nuôi nhốt và buôn bán động vật hoang dã trái phép là nguyên nhân khiến chúng cạn kiệt.', 'Illegal pet trade and caging drive wildlife decline.') },
              { text: q('Vì động vật hoang dã là nguồn cung cấp khí oxygen chính cho Trái Đất', 'Because wild animals are Earth\'s main source of oxygen'), feedback: q('Cây xanh và tảo quang hợp mới là nguồn tạo oxygen chính.', 'Green plants and algae produce oxygen via photosynthesis.') }
            ],
            explain: q('Bảo vệ động vật hoang dã giữ gìn nguồn gene, đa dạng sinh học và sự ổn định lâu dài của hệ sinh thái.', 'Protecting wildlife preserves genetic diversity, biodiversity and long-term ecosystem stability.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con kết nối kiến thức toàn Chương VIII để xử lí các tình huống môi trường thực tế quanh mình.',
          'Connect all of Chapter VIII to solve real environmental problems around you.'),
        figure: { svg: picProtect, alt: q('Biện pháp bảo vệ môi trường.', 'Environmental protection measures.') },
        questions: [
          { id: 'b8-en-a1', type: 'mcq', kind: 'connect',
            figure: { svg: picMangroveLink, alt: q('Sơ đồ liên kết sinh cảnh rừng ngập mặn, quần xã cá tôm ven biển và nguồn thuỷ sản của ngư dân.', 'Diagram linking mangrove habitat, coastal fish-shrimp community and local fishers.') },
            prompt: q('Dựa vào sơ đồ trên (kết nối bài Quần thể – Quần xã và Hệ sinh thái), vì sao phá rừng ngập mặn ảnh hưởng tới cả ngư dân ven bờ?', 'From the diagram above (connecting Populations, Communities and Ecosystems), why does destroying mangroves hurt coastal fishers?'),
            options: [
              { text: q('Mất nơi sinh sản của cá tôm nên nguồn lợi thuỷ sản giảm', 'Fish and shrimp lose nurseries, shrinking catches'), correct: true, feedback: q('Đúng rồi. Mất sinh cảnh rừng ngập mặn phá vỡ quần xã ven biển, khiến quần thể cá tôm suy giảm.', 'Right. Losing mangrove habitat disrupts coastal communities and depletes fish populations.') },
              { text: q('Chặt rừng ngập mặn làm nước biển biến thành nước ngọt trong một ngày', 'Clearing mangroves turns ocean water into freshwater in one day'), feedback: q('Nước biển vẫn mặn; rừng ngập mặn đóng vai trò giữ đất bãi bồi và làm nơi trú ngụ cho thuỷ sản.', 'Seawater stays salty; mangroves anchor mudflats and shelter marine life.') },
              { text: q('Cây ngập mặn ăn hết cá con nên chặt rừng sẽ giúp cá nhiều gấp đôi', 'Mangroves eat baby fish so clearing them doubles fish stocks'), feedback: q('Cây ngập mặn là sinh vật sản xuất tạo nơi ẩn nấp và nguồn mùn hữu cơ nuôi cá tôm, không ăn cá.', 'Mangroves are producers providing shelter and organic detritus for fish, never eating them.') }
            ],
            explain: q('Rừng ngập mặn vừa là sinh cảnh sinh sản của nhiều loài cá tôm, vừa chắn sóng bảo vệ bờ biển.', 'Mangroves serve as nurseries for coastal fish and shrimp while protecting shorelines from storms.') },

          { id: 'b8-en-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Trường con muốn giảm rác thải nhựa và ô nhiễm quanh sân trường. Giải pháp nào thiết thực và hiệu quả nhất?', 'Your school wants to cut plastic waste and litter on campus. Which plan is most practical and effective?'),
            options: [
              { text: q('Phân loại rác, dùng bình nước cá nhân và tuyên truyền', 'Sort waste, use reusable bottles and educate students'), correct: true, feedback: q('Đúng rồi. Giảm đồ nhựa dùng một lần kết hợp phân loại rác và nâng cao ý thức mang lại hiệu quả bền vững.', 'Right. Cutting single-use plastic plus sorting and awareness creates lasting results.') },
              { text: q('Gom hết chai nhựa lại rồi đốt ngay góc sân trường vào cuối tuần', 'Pile up all plastic bottles and burn them in the schoolyard'), feedback: q('Đốt nhựa thải khí độc gây ô nhiễm không khí nặng và hại sức khoẻ.', 'Burning plastic emits toxic air pollutants harmful to health.') },
              { text: q('Đổ rác ra con mương phía sau trường để nước chảy cuốn đi hết', 'Dump trash into the ditch behind school so water carries it away'), feedback: q('Xả rác xuống mương gây tắc nghẽn dòng chảy và ô nhiễm nguồn nước.', 'Dumping in ditches clogs drains and pollutes waterways.') }
            ],
            explain: q('Giảm rác nhựa từ nguồn, phân loại rác đúng cách và tuyên truyền ý thức là giải pháp bền vững cho trường học.', 'Reducing plastic at the source, sorting waste and building awareness work sustainably.') },

          { id: 'b8-en-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Trước tình trạng biến đổi khí hậu gây nắng nóng và ngập lụt gia tăng, gia đình con có thể góp phần thích ứng và giảm nhẹ bằng việc nào?', 'With climate change bringing hotter heatwaves and heavier floods, how can your family help adapt and mitigate?'),
            options: [
              { text: q('Tiết kiệm điện nước, đi xe đạp và trồng thêm cây xanh', 'Save power and water, cycle and plant greenery'), correct: true, feedback: q('Đúng rồi. Tiết kiệm năng lượng, giảm khí thải giao thông và trồng cây giúp giảm khí nhà kính và làm mát.', 'Right. Saving energy, cutting transport emissions and planting trees reduce greenhouse gases.') },
              { text: q('Bật điều hoà 16 °C mở cửa sổ suốt ngày để làm mát không khí ngoài phố', 'Run air conditioning at 16 °C with windows open to cool the street'), feedback: q('Làm vậy tiêu tốn rất nhiều điện và thải thêm nhiệt, khí nhà kính ra môi trường.', 'That wastes huge electricity and adds heat and greenhouse emissions.') },
              { text: q('Chặt bỏ toàn bộ cây xanh quanh nhà để tránh phải quét lá rụng', 'Cut down all trees around the house to avoid sweeping leaves'), feedback: q('Cây xanh hấp thụ CO₂, tạo bóng mát và giữ nước mưa; chặt cây làm nắng nóng và ngập nặng hơn.', 'Trees absorb CO₂, shade homes and soak up rain; cutting them worsens heat and flooding.') }
            ],
            explain: q('Tiết kiệm năng lượng, chọn phương tiện ít phát thải và phủ xanh không gian sống giúp giảm nhẹ biến đổi khí hậu.', 'Saving energy, lower-emission travel and urban greenery help mitigate climate change.') },

          { id: 'b8-en-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Khi đi du lịch ở một vườn quốc gia, hành động nào thể hiện ý thức bảo vệ cân bằng tự nhiên đúng đắn?', 'When visiting a national park, which behaviour properly respects natural balance?'),
            options: [
              { text: q('Đi đúng lối mòn, mang rác về và không bẻ cành', 'Stay on trails, pack out trash and protect plants'), correct: true, feedback: q('Đúng rồi. Không để lại rác và không làm xáo trộn thức ăn, nơi ở giúp giữ nguyên vẹn quần xã rừng.', 'Right. Leaving no trace and not disturbing wildlife keeps the forest community intact.') },
              { text: q('Bắt vài con bướm lạ và nhổ lan rừng mang về trồng ở nhà làm kỉ niệm', 'Catch rare butterflies and dig up wild orchids as souvenirs'), feedback: q('Khai thác động thực vật trong vườn quốc gia là vi phạm và làm suy giảm đa dạng sinh học.', 'Taking wild plants or animals harms biodiversity and violates park rules.') },
              { text: q('Ném thức ăn thừa và vỏ bánh kẹo xuống suối cho cá rừng ăn', 'Toss leftover snacks and wrappers into the stream for fish'), feedback: q('Vỏ bánh kẹo gây ô nhiễm nước, còn thức ăn công nghiệp có hại cho động vật hoang dã.', 'Wrappers pollute streams and human junk food harms wild animals.') }
            ],
            explain: q('Du lịch có trách nhiệm (không xả rác, không săn bắt, không phá cây) góp phần bảo vệ rừng và động vật hoang dã.', 'Responsible visits (no littering, no taking plants or wildlife) protect national parks.') }
        ],
        mission: q('Trong tuần này, con cùng gia đình lập 2 thùng phân loại rác (rác tái chế và rác còn lại) và kiểm tra tắt các thiết bị điện khi ra khỏi phòng.',
          'This week, set up 2 sorting bins at home (recyclables and other waste) and check that lights and appliances are switched off when leaving a room.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'nat-balance', front: q('Cân bằng tự nhiên là gì?', 'What is natural balance?'),
            back: q('Trạng thái ổn định tự nhiên của các cấp độ tổ chức sống (quần thể, quần xã, hệ sinh thái), hướng tới sự thích nghi cao nhất với môi trường.', 'The natural stable state of populations, communities and ecosystems adapted to their environment.'),
            figure: { svg: picBalanced, alt: q('Cân bằng tự nhiên.', 'Natural balance.') } },
          { id: 'bio-control', front: q('Khống chế sinh học là gì? Cho một ứng dụng trong nông nghiệp.', 'What is biological control? Give one farming example.'),
            back: q('Là hiện tượng số lượng quần thể này bị khống chế bởi quần thể kia (như thỏ tuyết – linh miêu). Ứng dụng: dùng thiên địch diệt sâu hại.', 'One population keeping another in check (hare–lynx). Application: using natural enemies against crop pests.') },
          { id: 'pollution-causes', front: q('Nêu 4 nguyên nhân phổ biến gây ô nhiễm môi trường.', 'Name 4 common causes of environmental pollution.'),
            back: q('Khí thải đốt nhiên liệu hoá thạch, hoá chất/thuốc bảo vệ thực vật, nước thải/rác thải chưa xử lí, và vi sinh vật gây bệnh.', 'Fossil fuel emissions, pesticides/chemicals, untreated wastewater/trash, and disease-causing microbes.'),
            figure: { svg: picWater, alt: q('Ô nhiễm nước thải.', 'Wastewater pollution.') } },
          { id: 'protect-measures', front: q('Nêu các biện pháp chính để hạn chế ô nhiễm và bảo vệ môi trường.', 'Name key measures to curb pollution and protect the environment.'),
            back: q('Xử lí chất thải, dùng năng lượng tái tạo (gió, mặt trời), trồng rừng và cây xanh, phân loại rác, bảo vệ động vật hoang dã và tuyên truyền.', 'Treat waste, use wind/solar energy, plant trees, sort trash, protect wildlife and educate communities.'),
            figure: { svg: picProtect, alt: q('Biện pháp bảo vệ môi trường.', 'Protection measures.') } },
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
  "q": "b8-en-c1",
  "img": "hare-and-lynx-winter",
  "h": 225,
  "alt": {
   "vi": "Một con thỏ tuyết trắng ngồi trên nền tuyết trong rừng thông, phía xa giữa các gốc cây có một con linh miêu hoang dã đang đứng.",
   "en": "A white snowshoe hare sitting on snow in a pine forest with a wild spotted lynx standing further back among evergreen trees."
  }
 },
 {
  "q": "b8-en-p4",
  "img": "dumped-waste-bags",
  "h": 225,
  "alt": {
   "vi": "Vài túi rác nhựa buộc kín bị đổ bừa bãi trên một bãi đất trống gần con mương có cỏ mọc ở vùng quê.",
   "en": "Several tied plastic garbage bags dumped on an open patch of bare dirt ground near a grassy countryside ditch."
  }
 },
 {
  "q": "b8-en-a2",
  "img": "vietnam-school-courtyard",
  "h": 225,
  "alt": {
   "vi": "Một sân trường THCS Việt Nam rộng rãi đầy nắng, có bóng cây xanh mát và các hàng ghế đá quanh sân.",
   "en": "A sunny Vietnamese middle school courtyard shaded by large green trees with stone benches around the yard."
  }
 },
 {
  "q": "b8-en-a4",
  "img": "national-park-trail",
  "h": 225,
  "alt": {
   "vi": "Một lối mòn đi bộ yên bình uốn lượn qua khu rừng xanh mướt của vườn quốc gia Việt Nam với cây cao và dương xỉ.",
   "en": "A narrow walking trail winding through a lush green Vietnamese national park forest with tall trees and wild ferns."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
