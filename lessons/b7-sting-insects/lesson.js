/* b7-sting-insects - A wasp nearby, a rove beetle on your arm: why not swat? (Science 7, Lessons 33-34).
 * Original Vietnamese & English text, scenarios, and SVG diagrams.
 * Grounded in National Hospital of Dermatology (27/07/2026), Vietnam MOH / CDC Hung Yen (09/09/2025),
 * American Red Cross Scientific Advisory Council (stinger removal), Wager & Breed (2000), and Decree 200/2025/ND-CP.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;
  var INK = '#1e293b', GREEN = '#15803d', RED = '#b91c1c', AMBER = '#b45309', BLUE = '#1d4ed8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner, h) {
    h = h || 210;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  function miniBeetle(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="-10" cy="0" rx="7" ry="4.5" fill="#1e293b"/>' +
      '<rect x="-3" y="-4.5" width="9" height="9" rx="2.5" fill="#ea580c"/>' +
      '<ellipse cx="12" cy="0" rx="8" ry="4.5" fill="#1e293b"/>' +
      '</g>';
  }

  function miniWasp(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="-2" cy="-9" rx="10" ry="4.5" fill="#e0f2fe" stroke="#64748b" stroke-width="1.2"/>' +
      '<ellipse cx="0" cy="0" rx="14" ry="7" fill="#facc15" stroke="#1e293b" stroke-width="1.8"/>' +
      '<line x1="-5" y1="-6.5" x2="-5" y2="6.5" stroke="#1e293b" stroke-width="2.5"/>' +
      '<line x1="3" y1="-6.5" x2="3" y2="6.5" stroke="#1e293b" stroke-width="2.5"/>' +
      '<circle cx="14" cy="0" r="4.2" fill="#1e293b"/>' +
      '</g>';
  }

  /* ---- Hook SVG: rove beetle on sleeve under study lamp ---- */
  var picHook = pic(
    '<rect x="12" y="12" width="376" height="48" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(200, 34, 'Kiến ba khoang dưới đèn bàn', 'Rove beetle by desk lamp', { size: 21, weight: 700, fill: AMBER }) +
    '<circle cx="332" cy="96" r="22" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' +
    '<rect x="46" y="122" width="210" height="36" rx="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    miniBeetle(150, 118, 1.35) +
    '<circle cx="328" cy="156" r="22" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>' +
    '<text x="328" y="164" text-anchor="middle" font-size="24" font-weight="800" fill="#ea580c">?</text>', 200);

  /* ---- Why Chain 1: Rove beetle ---- */
  var picBeetleLight = pic(
    '<rect x="12" y="12" width="376" height="48" rx="10" fill="#1e293b"/>' +
    T(200, 34, 'Bay về phía ánh đèn đêm', 'Flies toward night lamps', { size: 21, weight: 700, fill: '#fde047' }) +
    '<rect x="12" y="68" width="376" height="122" rx="12" fill="#0f172a"/>' +
    '<circle cx="316" cy="126" r="24" fill="#fde047"/>' +
    miniBeetle(88, 102, 1.1) + miniBeetle(132, 148, 1.1) + miniBeetle(194, 118, 1.1) +
    '<line x1="112" y1="106" x2="274" y2="122" stroke="#fde68a" stroke-width="3" stroke-dasharray="6 4"/>' +
    '<polygon points="282,123 272,117 272,129" fill="#fde68a"/>', 202);

  var picPederin = pic(
    '<rect x="12" y="14" width="182" height="180" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    T(103, 40, 'Đập, miết', 'Swat, crush', { size: 21, weight: 700, fill: RED }) +
    miniBeetle(103, 100, 1.2) +
    '<rect x="24" y="132" width="158" height="48" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>' +
    T(103, 154, 'Dính pederin', 'Pederin leaks', { size: 21, weight: 700, fill: RED }) +
    '<rect x="206" y="14" width="182" height="180" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(297, 40, 'Thổi, gạt nhẹ', 'Blow, brush', { size: 21, weight: 700, fill: GREEN }) +
    miniBeetle(297, 100, 1.2) +
    '<rect x="218" y="132" width="158" height="48" rx="8" fill="#ffffff" stroke="#15803d" stroke-width="1.5"/>' +
    T(297, 154, 'Giữ nguyên', 'Body intact', { size: 21, weight: 700, fill: GREEN }), 208);

  var picScreenPrevent = pic(
    '<rect x="12" y="14" width="376" height="48" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 36, 'Ngăn kiến ba khoang vào phòng', 'Keep rove beetles outside', { size: 21, weight: 700, fill: BLUE }) +
    '<rect x="12" y="76" width="180" height="106" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(102, 114, 'Đóng cửa lưới', 'Close screen', { size: 21, weight: 700, fill: GREEN }) +
    T(102, 154, 'Kéo rèm cửa', 'Pull curtain', { size: 21, weight: 700, fill: INK }) +
    '<rect x="208" y="76" width="180" height="106" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(298, 114, 'Giũ chăn gối', 'Shake bedding', { size: 21, weight: 700, fill: AMBER }) +
    T(298, 154, 'Rửa xà phòng', 'Wash with soap', { size: 21, weight: 700, fill: INK }), 196);

  /* ---- Why Chain 2: Wasps & bees (Rule 52 neutral emergency graphic) ---- */
  var picPheromone = pic(
    '<rect x="12" y="12" width="376" height="48" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    T(200, 34, 'Mùi báo động quanh tổ ong', 'Alarm scent near the nest', { size: 21, weight: 700, fill: RED }) +
    '<circle cx="132" cy="132" r="34" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    '<circle cx="132" cy="132" r="54" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 4"/>' +
    miniWasp(132, 132, 1.15) + miniWasp(268, 98, 1.0) + miniWasp(318, 132, 1.0) + miniWasp(276, 166, 1.0), 200);

  var picWaspCalm = pic(
    '<rect x="12" y="14" width="182" height="176" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(103, 42, 'Đứng yên', 'Stand still', { size: 21, weight: 700, fill: GREEN }) +
    '<circle cx="103" cy="96" r="14" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
    '<rect x="91" y="112" width="24" height="36" rx="8" fill="#2563eb"/>' +
    T(103, 168, 'Đi chậm ra xa', 'Walk slowly', { size: 21, weight: 700, fill: INK }) +
    '<rect x="206" y="14" width="182" height="176" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(297, 42, 'Thấy tổ ong', 'See a nest', { size: 21, weight: 700, fill: AMBER }) +
    '<ellipse cx="297" cy="108" rx="28" ry="20" fill="#d97706" stroke="#78350f" stroke-width="2"/>' +
    T(297, 168, 'Báo người lớn', 'Tell an adult', { size: 21, weight: 700, fill: INK }), 204);

  var picEmergency115 = pic(
    '<rect x="12" y="14" width="376" height="52" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>' +
    T(200, 38, 'Theo dõi sau khi bị ong đốt', 'Watch closely after a sting', { size: 21, weight: 700, fill: RED }) +
    '<rect x="12" y="80" width="180" height="96" rx="12" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>' +
    T(102, 114, 'Lấy ngòi sớm', 'Remove sting', { size: 21, weight: 700, fill: BLUE }) +
    T(102, 152, 'Rửa và chườm', 'Wash and cool', { size: 21, weight: 700, fill: INK }) +
    '<rect x="208" y="80" width="180" height="96" rx="12" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>' +
    T(298, 114, 'Dấu hiệu nặng', 'Severe signs', { size: 21, weight: 700, fill: RED }) +
    T(298, 152, 'Cấp cứu y tế', 'Urgent care', { size: 21, weight: 700, fill: INK }), 192);

  /* ---- Summary figure: 2-row horizontal split, Rule 91 clean (text box x=104..382, w=278) ---- */
  var picSummary = pic(
    '<rect x="12" y="14" width="376" height="96" rx="12" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5"/>' +
    miniWasp(54, 62, 1.05) +
    '<rect x="104" y="22" width="276" height="80" rx="8" fill="#fefce8"/>' +
    T(242, 48, 'Ong: giữ tổ, báo động', 'Wasps: guard nest', { size: 21, weight: 700, fill: AMBER }) +
    T(242, 84, 'Bình tĩnh, tránh xa', 'Stay calm, step back', { size: 21, weight: 700, fill: INK }) +
    '<rect x="12" y="122" width="376" height="96" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    miniBeetle(54, 170, 1.15) +
    '<rect x="104" y="130" width="276" height="80" rx="8" fill="#f0f9ff"/>' +
    T(242, 156, 'Kiến: hướng ánh đèn', 'Beetles: seek light', { size: 21, weight: 700, fill: BLUE }) +
    T(242, 192, 'Thổi nhẹ, không đập', 'Blow off, do not swat', { size: 21, weight: 700, fill: INK }), 232);

  /* ---- Connect figure for b7si-a1 (Rule 52 neutral, Rule 92 no raw lesson ID) ---- */
  var picConnect = pic(
    '<rect x="12" y="14" width="376" height="52" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>' +
    T(200, 38, 'Cùng tập tính hướng ánh đèn', 'Same light-seeking habit', { size: 21, weight: 700, fill: '#6d28d9' }) +
    '<rect x="12" y="84" width="180" height="104" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(102, 118, 'Ngoài đồng', 'In the field', { size: 21, weight: 700, fill: AMBER }) +
    T(102, 158, 'Đèn bẫy hút', 'Trap attracts', { size: 21, weight: 700, fill: INK }) +
    '<rect x="208" y="84" width="180" height="104" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(298, 118, 'Trong nhà', 'Indoors', { size: 21, weight: 700, fill: GREEN }) +
    T(298, 158, 'Làm ngược lại?', 'Do the opposite?', { size: 21, weight: 700, fill: INK }), 202);

  /* ---- Season bar for b7si-a2 (12 months proportional: each month 30px, peak 7-10 = 120px) ---- */
  var picSeason = (function () {
    var s = '<rect x="12" y="12" width="376" height="46" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>' +
      T(200, 33, 'Mùa rộ kiến ba khoang (7–10)', 'Peak rove beetle months', { size: 21, weight: 700, fill: INK }) +
      '<rect x="20" y="90" width="360" height="32" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<rect data-role="peak-bar" x="200" y="90" width="120" height="32" rx="4" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>' +
      '<circle data-role="month9-dot" cx="275" cy="106" r="8" fill="#b91c1c"/>' +
      '<rect x="12" y="138" width="376" height="44" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>' +
      T(200, 158, 'Giả sử: Tháng 9 (mùa mưa)', 'Suppose: September (rainy)', { size: 21, weight: 700, fill: '#9a3412' });
    return pic(s, 196);
  })();

  KL.registerLesson({
    id: 'b7-sting-insects',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao đập một con ong gần tổ có thể gọi cả đàn tới, còn đập kiến ba khoang trên tay lại dễ làm bỏng rát da?',
      'Why can swatting a wasp near its nest draw a swarm, and why does crushing a rove beetle burn your skin?'
    ),

    terms: [
      { vi: 'pheromone báo động', en: 'alarm pheromone', note: q('chất mùi ong mật, ong vò vẽ tiết ra khi bị đe doạ để gọi đàn bảo vệ tổ', 'chemical scent released by honeybees or wasps under threat to recruit defenders') },
      { vi: 'tập tính bảo vệ tổ', en: 'nest-defence behaviour', note: q('phản ứng tấn công kẻ xâm nhập quanh tổ ở các loài ong sống thành đàn', 'defensive response against intruders near the nest in social bees and wasps') },
      { vi: 'kiến ba khoang', en: 'rove beetle (Paederus)', note: q('côn trùng thân đen–cam bay về phía ánh đèn đêm, không cắn nhưng chứa pederin', 'black-and-orange beetle drawn to night lamps; does not bite but carries pederin') },
      { vi: 'pederin', en: 'pederin', note: q('độc tố trong dịch cơ thể kiến ba khoang gây viêm da khi thân bị dập nát', 'toxin inside rove beetle body fluid causing skin inflammation if crushed') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Đại học Y dược TP.HCM', verified: '2026-12-21',
        title: q('Mối nguy hiểm từ kiến ba khoang (BV ĐH Y Dược TP.HCM)', 'The danger of rove beetles (UMC Hospital HCMC, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=TYs5Ugss_CE' },
      { kind: 'video', lang: 'vi', source: 'VTV5', verified: '2026-12-21',
        title: q('Đừng tự đắp lá khi bị kiến ba khoang (VTV5)', 'Rove beetle burns: don\'t self-treat with folk remedies (VTV5, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=0p39dxQiLq0' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Pheromone báo động ở ong (tiếng Anh)', 'Bee and wasp alarm pheromone explained'), url: search('honeybee wasp alarm pheromone defense explained students') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Kiến ba khoang Paederus và pederin (tiếng Anh)', 'Paederus rove beetle dermatitis explained'), url: search('Paederus rove beetle pederin why not crush') }
    ],

    steps: {
      /* 1. HOOK ----------------------------------------------------------- */
      hook: {
        scenario: q(
          'Buổi tối mùa mưa, con đang học bài dưới đèn bàn cạnh cửa sổ mở. Một con kiến ba khoang thân đen–cam bất ngờ bò lên cánh tay con.',
          'On a rainy evening, you study under a desk lamp by an open window. A black-and-orange rove beetle crawls onto your forearm.'
        ),
        figure: {
          svg: picHook,
          alt: q('Con kiến ba khoang thân đen–cam bò trên tay áo dưới ánh đèn bàn, bên cạnh có dấu hỏi.', 'A black-and-orange rove beetle on a sleeve under a desk lamp with a question mark.')
        },
        prompt: q('Phản xạ nào giúp da con an toàn nhất lúc này?', 'Which reaction keeps your skin safest right now?'),
        options: [
          { text: q('Đập thật mạnh ngay tại chỗ để nó chết, khỏi kịp cắn con', 'Swat it hard on your arm so it cannot bite your skin') },
          { text: q('Giữ bình tĩnh, thổi nhẹ hoặc dùng tờ giấy gạt nó ra xa', 'Stay calm and blow it off or brush it off with paper') },
          { text: q('Miết chặt bằng ngón tay rồi lau khô lại bằng khăn giấy', 'Squash it firmly with a finger, then wipe with tissue') },
          { text: q('Bật thêm đèn phòng thật sáng để nó sợ ánh sáng bay đi', 'Turn on brighter room lights so it gets scared away') }
        ],
        answer: 1,
        reveal: q(
          'Theo Bệnh viện Da liễu Trung ương, kiến ba khoang không cắn và không đốt. Đập hoặc miết làm vỡ thân khiến độc tố pederin dính lên da; thổi hoặc dùng giấy gạt nhẹ giúp nó rời đi an toàn.',
          'According to the National Hospital of Dermatology, rove beetles do not bite or sting. Crushing releases pederin toxin onto skin; blowing or brushing with paper removes it safely.'
        )
      },

      /* 2. EXPLORE -------------------------------------------------------- */
      explore: {
        intro: q(
          'Trò có hai màn. Màn 1: đóng mở cửa lưới, rèm và đèn cửa sổ để xem số kiến ba khoang bay vào (số giả sử). Màn 2: chọn cách ứng xử khi ong bay gần tổ.',
          'There are two tabs. Tab 1: toggle the screen, curtain and window lamp to see how many rove beetles enter (model count). Tab 2: choose how to react when a wasp flies near its nest.'
        ),
        widget: 'b7-sting-insects/insect-guard',
        tasks: [
          {
            id: 'task-room-zero',
            auto: true,
            text: q('Ở màn **Phòng học ban đêm**, điều chỉnh cửa lưới, rèm hoặc đèn để số kiến ba khoang bay vào bằng 0.', 'In **Night study room**, adjust the screen, curtain or lamp until 0 rove beetles enter.')
          },
          {
            id: 'task-wasp-calm',
            auto: true,
            text: q('Chuyển sang màn **Ong gần tổ** và chọn cách không kích hoạt mùi báo động.', 'Switch to **Wasp near nest** and pick the action that avoids alarm scent.')
          }
        ]
      },

      /* 3. WHY ------------------------------------------------------------ */
      why: {
        blocks: [
          {
            type: 'text',
            text: q(
              'Kiến ba khoang và ong gây hại theo hai cơ chế sinh học khác hẳn nhau, nhưng cả hai đều an toàn hơn khi con không đập.',
              'Rove beetles and wasps harm us through two different biological mechanisms, yet both are safer when you do not swat.'
            )
          },
          {
            type: 'chain',
            title: q('Kiến ba khoang: hướng ánh đèn và độc tố pederin', 'Rove beetles: drawn to light and pederin toxin'),
            items: [
              {
                svg: picBeetleLight,
                alt: q('Ban đêm, các con kiến ba khoang bay theo mũi tên về phía bóng đèn sáng.', 'At night, rove beetles fly along an arrow toward a bright lamp.'),
                text: q('Kiến ba khoang có tập tính bay về phía ánh đèn ban đêm, nhất là vào mùa mưa ẩm và mùa thu hoạch lúa.', 'Rove beetles fly toward night lamps, especially during humid rainy months and rice harvest.')
              },
              {
                svg: picPederin,
                alt: q('Trái: đập miết làm dính pederin. Phải: thổi, gạt nhẹ giữ thân kiến nguyên vẹn.', 'Left: swatting leaks pederin. Right: blowing or brushing keeps the body intact.'),
                text: q('Theo Bệnh viện Da liễu Trung ương, kiến ba khoang không cắn; khi bị đập nát, dịch chứa pederin gây viêm rát da.', 'Per the National Hospital of Dermatology, rove beetles do not bite; crushing them releases pederin onto skin.')
              },
              {
                svg: picScreenPrevent,
                alt: q('Bốn biện pháp phòng tránh: đóng cửa lưới, kéo rèm cửa, giũ chăn gối và rửa bằng xà phòng.', 'Four prevention steps: close window screen, pull curtains, shake bedding and wash with soap.'),
                text: q('Phòng tránh: đóng cửa lưới, kéo rèm, giũ chăn gối; lỡ chạm thì rửa ngay bằng nước sạch và xà phòng.', 'Prevention: close screens, pull curtains, shake bedding; if touched, wash at once with soap and clean water.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b7si-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Vì sao vùng da đỏ rát do kiến ba khoang thường có dạng vệt dài sau khi ai đó lỡ tay miết nó?', 'Why does skin irritation from a rove beetle often appear as a long streak after someone swipes it?'),
              options: [
                {
                  text: q('Dịch chứa pederin trong thân bị quệt kéo dài dọc theo da', 'Crushing smears pederin fluid in a line along the skin'),
                  correct: true,
                  feedback: q('Đúng theo Bệnh viện Da liễu Trung ương: kiến ba khoang không cắn, vết vệt dài do chất độc pederin bị miết lan ra.', 'Right per the National Hospital of Dermatology: rove beetles do not bite; swiping spreads pederin in a streak.')
                },
                {
                  text: q('Kiến ba khoang vừa chạy vừa cắn liên tiếp dọc theo tay', 'The beetle runs along your arm biting in a line'),
                  feedback: q('Kiến ba khoang không có tập tính cắn hay đốt người; tổn thương xảy ra khi thân nó bị dập trên da.', 'Rove beetles do not bite or sting people; skin injury comes from crushing their body fluid onto skin.')
                },
                {
                  text: q('Ánh đèn bàn làm da bỏng nắng đúng chỗ kiến vừa bò qua', 'The desk lamp sunburns the exact path it walked'),
                  feedback: q('Ánh đèn chỉ thu hút kiến bay vào phòng, không gây bỏng da thành vệt.', 'The lamp only attracts the beetle indoors; it does not cause streak burns.')
                }
              ],
              explain: q('Vì độc tố nằm trong dịch cơ thể kiến ba khoang, không đập và không miết là cách tránh viêm da hiệu quả nhất.', 'Because the toxin sits inside the beetle\'s body fluid, never swatting or rubbing is the best protection.')
            }
          },
          {
            type: 'chain',
            title: q('Ong mật, ong vò vẽ: bảo vệ tổ và xử trí khi bị đốt', 'Honeybees and wasps: nest defence and sting care'),
            items: [
              {
                svg: picPheromone,
                alt: q('Một con ong gần tổ phát vòng sóng nét đứt mùi báo động khiến ba con ong khác bay tới.', 'One wasp near its nest emitting dashed alarm-scent rings that draw three nestmates.'),
                text: q('Khi bị đập hoặc đốt gần tổ, ong mật và ong vò vẽ tiết pheromone báo động gọi đàn từ tổ lao tới.', 'When swatted or stinging near a nest, honeybees and wasps release alarm pheromones recruiting nestmates.')
              },
              {
                svg: picWaspCalm,
                alt: q('Trái: đứng yên và đi chậm ra xa khi ong bay quanh. Phải: thấy tổ ong thì báo người lớn.', 'Left: stand still and walk away slowly when a wasp nears. Right: report nests to an adult.'),
                text: q('Khi ong bay quanh: giữ bình tĩnh, đứng yên rồi đi chậm ra xa; thấy tổ ong thì báo người lớn xử lí.', 'When a wasp flies nearby, stay calm, stand still then walk slowly away; report any nest to an adult.')
              },
              {
                svg: picEmergency115,
                alt: q('Hai khung: lấy ngòi sớm, rửa chườm mát và theo dõi dấu hiệu nặng để cấp cứu y tế.', 'Two panels: remove stinger quickly, wash and cool, and watch for severe signs needing urgent care.'),
                text: q('Còn ngòi ong: nhờ người lớn lấy ra càng nhanh càng tốt bằng cách thuận tiện; theo dõi dấu hiệu nặng.', 'If a honeybee stinger stays in the skin, ask an adult to remove it as fast as possible by any easy method; watch for systemic reactions needing emergency care.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b7si-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Vì sao đập chết một con ong mật hoặc ong vò vẽ gần tổ lại dễ làm nhiều con ong khác lao tới?', 'Why can swatting a honeybee or wasp near its nest quickly draw many more to attack?'),
              options: [
                {
                  text: q('Chất mùi hoá học phát ra huy động đàn tới', 'A chemical scent alerts nestmates nearby'),
                  correct: true,
                  feedback: q('Đúng. Các nghiên cứu về ong mật và ong vò vẽ cho thấy mùi báo động kích hoạt tập tính bảo vệ tổ của cả đàn.', 'Right. Studies on honeybees and wasps show alarm pheromones trigger colony-wide defence.')
                },
                {
                  text: q('Tiếng vỗ tay làm cả đàn ong tò mò bay tới xem', 'The clapping sound makes the swarm curious'),
                  feedback: q('Tín hiệu chính kích hoạt phản ứng bảo vệ tổ ở ong là chất hoá học bay hơi (pheromone báo động), không phải sự tò mò.', 'The key defensive trigger in social bees and wasps is volatile alarm pheromone, not curiosity.')
                },
                {
                  text: q('Mọi con ong tự động tấn công dù không ai đụng', 'All wasps attack automatically with no trigger'),
                  feedback: q('Ong thường không chủ động tấn công nếu không cảm thấy bị đe doạ hay bị chạm vào tổ.', 'Bees and wasps rarely attack unless they sense a threat or their nest is disturbed.')
                }
              ],
              explain: q('Không khua tay đập ong gần tổ giúp tránh kích hoạt mùi báo động và tránh làm con trở thành mục tiêu chuyển động.', 'Avoiding swatting near a nest prevents triggering alarm pheromone and keeps you from becoming a moving target.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              '**Ngộ nhận:** "Kiến ba khoang cắn rất đau nên phải đập chết ngay." Thực tế, Bệnh viện Da liễu Trung ương khẳng định kiến ba khoang không cắn và không đốt; chính việc đập nát làm pederin dính ra da.',
              '**Myth:** "Rove beetles bite hard so you must crush them." In fact, the National Hospital of Dermatology confirms they do not bite or sting; crushing releases pederin onto skin.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Bị ong đốt hay dính kiến: **báo người lớn ngay**, không gãi, bôi lá hay dụi mắt. Còn ngòi ong: **nhờ người lớn lấy nhanh nhất có thể**. Nặng hoặc nhiều vết đốt: gọi **115** hoặc **112**.',
              'If stung or exposed to a rove beetle, **tell an adult right away**; do not scratch, rub eyes or apply leaves. If a bee stinger remains, ask an **adult to remove it as quickly as possible** by any method. For severe signs (such as trouble breathing, facial swelling, faintness) or many stings, call **115** or **112**.'
            )
          }
        ]
      },

      /* 4. SUMMARY -------------------------------------------------------- */
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Hai hàng ngang: trên là ong giữ tổ và báo động nên bình tĩnh tránh xa; dưới là kiến ba khoang hướng ánh đèn nên thổi nhẹ, không đập.', 'Two horizontal rows: top row for wasps (guard nest, stay calm, step back); bottom row for rove beetles (seek light, blow off, do not swat).'),
          caption: q('Hai tập tính cần nhớ để tránh bị đốt và viêm da.', 'Two insect behaviours to remember for safety.')
        },
        keyPoints: [
          { svg: picBeetleLight, alt: q('Kiến ba khoang bay về phía đèn đêm.', 'Rove beetles flying toward a night lamp.'), text: q('Kiến ba khoang có tập tính bay về phía ánh đèn vào ban đêm.', 'Rove beetles tend to fly toward light sources at night.') },
          { svg: picPederin, alt: q('So sánh đập miết và thổi gạt nhẹ.', 'Comparing crushing against blowing off.'), text: q('Độc tố pederin nằm trong thân kiến ba khoang, không phải từ vết cắn.', 'Pederin sits inside the beetle\'s body rather than coming from a bite.') },
          { svg: picPheromone, alt: q('Ong gần tổ phát mùi báo động gọi đàn.', 'Wasp near nest emitting alarm pheromone.'), text: q('Đập ong gần tổ dễ phát mùi báo động gọi thêm ong tới.', 'Swatting near a nest can release alarm scent drawing nestmates.') },
          { svg: picWaspCalm, alt: q('Đứng yên đi chậm và báo người lớn khi thấy tổ.', 'Stand still, walk slowly and report nests.'), text: q('Ong bay quanh: đứng yên, đi chậm; thấy tổ báo người lớn.', 'Near a wasp: stay still, walk slowly; report nests to adults.') },
          { svg: picEmergency115, alt: q('Lấy ngòi sớm và theo dõi dấu hiệu nặng sau ong đốt.', 'Prompt stinger removal and watching for severe signs.'), text: q('Sau ong đốt, cần lấy ngòi sớm và theo dõi dấu hiệu bất thường.', 'After a sting, remove any stinger fast and watch for unusual signs.') }
        ],
        links: [
          {
            lesson: 'b7-responses',
            note: q('Bài trước dạy côn trùng bay về phía ánh đèn (đèn bẫy ngoài đồng); bài này dùng đúng tập tính đó ở trong nhà, cộng thêm tập tính bảo vệ tổ của ong.', 'The earlier lesson showed insects flying to field light traps; this lesson applies the same habit indoors alongside wasp nest defence.')
          },
          {
            lesson: 'b7-reproduction',
            note: q('Ong mật giúp cây trồng thụ phấn rất có ích, nên ta chỉ giữ khoảng cách chứ không tự ý phá tổ ong.', 'Honeybees play a vital role pollinating crops, so we keep our distance instead of destroying nests.')
          },
          {
            lesson: 'b6-animals',
            note: q('Ôn lại nhóm Chân khớp và vai trò đa dạng của côn trùng trong tự nhiên.', 'Review arthropods and the diverse roles of insects in nature.')
          }
        ]
      },

      /* 5. PRACTICE ------------------------------------------------------- */
      practice: {
        questions: [
          {
            id: 'b7si-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Minh nói: "Mình vừa bị ong mật đốt ở tay và còn ngòi ong cắm trên da, nên cứ để yên đó chờ tự rụng, đừng đụng vào." Minh sai ở đâu?', 'Minh says: "A honeybee just stung my hand and the stinger is still in my skin, so I should leave it alone to fall out." Where is Minh wrong?'),
            options: [
              {
                text: q('Cần nhờ người lớn lấy ngòi ra càng nhanh càng tốt', 'Ask an adult to remove the stinger as fast as possible'),
                correct: true,
                feedback: q('Đúng theo khuyến cáo sơ cứu hiện hành (Hội Chữ thập đỏ): ngòi ong mật tiếp tục bơm nọc nên cần lấy ra càng nhanh càng tốt bằng cách thuận tiện nhất.', 'Right per current first-aid guidance (Red Cross): a honeybee stinger keeps pumping venom, so remove it as fast as possible by any method.')
              },
              {
                text: q('Cần chờ ít nhất một tiếng cho ngòi khô rồi mới nhổ ra', 'Wait at least an hour for the stinger to dry before pulling'),
                feedback: q('Chờ lâu khiến nọc tiếp tục bơm thêm vào da; tốc độ lấy ngòi ra mới là yếu tố quan trọng nhất.', 'Waiting lets more venom enter the skin; removing the stinger rapidly is what matters most.')
              },
              {
                text: q('Ong mật không bao giờ để lại ngòi trên da sau khi đốt', 'Honeybees never leave a stinger behind in human skin'),
                feedback: q('Ngòi ong mật có ngạnh nên thường mắc lại trên da sau khi đốt và cần được lấy ra sớm.', 'A honeybee stinger is barbed, so it often stays embedded in the skin and should be removed promptly.')
              }
            ],
            explain: q('Theo hướng dẫn sơ cứu hiện nay, khi bị ong mật đốt còn ngòi, điều quan trọng nhất là nhờ người lớn lấy ngòi ra càng nhanh càng tốt bằng cách thuận tiện nhất (gạt hoặc rút).', 'Under current first-aid guidance, speed matters most: ask an adult to remove a stuck honeybee stinger as quickly as possible by any convenient method.')
          },
          {
            id: 'b7si-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu một bạn ném đá vào tổ ong vò vẽ treo trên cành cây ở sân trường, điều gì dễ xảy ra?', 'What is likely to happen if someone throws stones at a wasp nest hanging on a schoolyard tree?'),
            options: [
              {
                text: q('Đàn ong kích hoạt bảo vệ tổ và lao ra đốt mọi người quanh đó', 'Colony nest defence triggers; wasps swarm at people nearby'),
                correct: true,
                feedback: q('Đúng. Chọc phá tổ làm cả đàn ong vò vẽ phản ứng dữ dội, gây nguy hiểm cho chính bạn và mọi người ở sân trường.', 'Right. Disturbing the nest provokes a swarm defence, endangering everyone in the yard.')
              },
              {
                text: q('Tổ rơi xuống đất thì cả đàn ong lập tức bỏ đi không đốt ai', 'Once the nest drops, the whole swarm leaves peacefully'),
                feedback: q('Khi tổ bị rung hoặc rơi, đàn ong càng phản ứng mạnh hơn để bảo vệ tổ.', 'Shaking or knocking down a nest triggers an even stronger defensive attack.')
              },
              {
                text: q('Chỉ duy nhất một con ong gác bay ra, các con khác vẫn ngủ', 'Only one guard wasp exits while all others stay inside'),
                feedback: q('Mùi báo động và rung động tổ sẽ huy động nhiều con ong cùng lao ra bảo vệ.', 'Nest vibration and alarm scent recruit many wasps at once.')
              }
            ],
            explain: q('Khi thấy tổ ong gần nhà hay trường học, không ném, không chọc, không tự đốt mà báo người lớn để người có chuyên môn xử lí.', 'Never throw objects at or poke a nest; tell an adult so trained people can handle it safely.')
          },
          {
            id: 'b7si-p3',
            type: 'order',
            kind: 'real-world',
            prompt: q('Xếp đúng thứ tự 4 bước theo thời gian khi thấy kiến ba khoang đậu trên cổ tay con.', 'Put these 4 steps in chronological order when you spot a rove beetle on your wrist.'),
            items: [
              { text: q('Thổi nhẹ hoặc dùng tờ giấy gạt kiến ba khoang rơi khỏi cổ tay mà không đập', 'Gently blow or brush the rove beetle off your wrist with paper without crushing it') },
              { text: q('Rửa sạch ngay vùng da vừa tiếp xúc bằng nước sạch và xà phòng', 'Wash the contacted skin right away with clean water and soap') },
              { text: q('Theo dõi vùng da trong vài giờ xem có đỏ rát hay nổi mụn nước không', 'Watch the skin over the next few hours for redness, burning or blisters') },
              { text: q('Đi khám bác sĩ nếu da đỏ rát nhiều, lan rộng hoặc ở gần vùng mắt', 'See a doctor if the skin grows painful, spreads or is near the eyes') }
            ],
            wrongFeedback: q('Trước hết cần thổi hoặc gạt kiến rời khỏi da, tiếp theo rửa ngay bằng xà phòng và nước sạch, sau đó theo dõi da trong vài giờ rồi đi khám nếu tổn thương nặng hoặc gần mắt.', 'First blow or brush the beetle off, then wash right away with soap and water, monitor the skin over the next few hours, and see a doctor if symptoms worsen or are near the eyes.'),
            explain: q('Theo Bệnh viện Da liễu Trung ương, gạt kiến không làm dập thân rồi rửa sớm bằng xà phòng giúp loại bỏ pederin và hạn chế viêm da.', 'Per the National Hospital of Dermatology, removing the beetle intact and washing promptly with soap removes pederin and limits irritation.')
          },
          {
            id: 'b7si-p4',
            type: 'classify',
            kind: 'real-world',
            prompt: q('Xếp mỗi hành động sau vào nhóm Nên làm hay Tránh làm.', 'Sort each action into Do or Avoid.'),
            buckets: [
              { id: 'do', label: q('Nên làm', 'Do') },
              { id: 'avoid', label: q('Tránh làm', 'Avoid') }
            ],
            items: [
              { text: q('Giũ nhẹ chăn, gối, khăn mặt trước khi dùng vào mùa mưa', 'Shake bedding, pillows and towels before use in rainy season'), bucket: 'do', feedback: q('Bệnh viện Da liễu khuyên giũ quần áo, chăn gối để tránh kiến ba khoang ẩn bên trong.', 'Hospitals advise shaking clothes and bedding in case a rove beetle hides inside.') },
              { text: q('Khua tay mạnh đập con ong đang bay gần bàn ăn ngoài sân', 'Wave your arms and swat a wasp flying near an outdoor table'), bucket: 'avoid', feedback: q('Khua tay đập dễ kích thích ong đốt; nếu ở gần tổ, mùi báo động còn có thể gọi thêm ong tới (ong đơn lẻ xa tổ ít khi gọi cả đàn nhưng vẫn dễ đốt).', 'Swatting can provoke a sting; near a nest, alarm scent may also recruit nestmates (a lone wasp far from its nest rarely summons a swarm, yet still stings).') },
              { text: q('Báo người lớn ngay khi phát hiện tổ ong vò vẽ dưới mái hiên', 'Tell an adult right away on spotting a wasp nest under the eaves'), bucket: 'do', feedback: q('Người lớn sẽ liên hệ đơn vị chuyên môn xử lí an toàn.', 'Adults can arrange safe removal by trained responders.') },
              { text: q('Dùng tờ giấy gạt nhẹ kiến ba khoang ra khỏi tay áo', 'Use a sheet of paper to gently brush a rove beetle off your sleeve'), bucket: 'do', feedback: q('Gạt bằng giấy giúp con vật rơi đi mà không vỡ thân tiết pederin.', 'Brushing with paper removes it without crushing pederin onto skin.') },
              { text: q('Chọc gậy vào tổ ong trên cây cho tổ rơi xuống đất', 'Poke a tree wasp nest with a stick to knock it down'), bucket: 'avoid', feedback: q('Chọc phá tổ kích hoạt tập tính bảo vệ tổ cực kỳ nguy hiểm.', 'Poking a nest provokes a dangerous colony defence.') },
              { text: q('Đứng yên bình tĩnh rồi đi chậm ra xa khi có ong bay gần', 'Stay calm and still, then walk slowly away from a nearby wasp'), bucket: 'do', feedback: q('Không chuyển động đột ngột giúp ong nhanh chóng bay đi chỗ khác.', 'Calm slow movement lets the wasp move on peacefully.') }
            ],
            explain: q('Nguyên tắc chung với cả ong và kiến ba khoang là giữ bình tĩnh, không đập và báo người lớn khi có tổ hoặc vết đốt.', 'The shared rule for both wasps and rove beetles is staying calm, not swatting, and telling an adult about nests or stings.')
          },
          {
            id: 'b7si-p5',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Con thấy một bạn vừa bị ong đốt ở vùng cổ, bắt đầu than chóng mặt và môi hơi sưng, nhưng chưa ai kịp nhìn rõ đó là ong mật hay ong vò vẽ. Con nên làm gì ngay?', 'A friend is stung on the neck and starts feeling dizzy with slightly swollen lips, though nobody saw whether it was a honeybee or wasp. What should you do now?'),
            options: [
              {
                text: q('Báo người lớn và gọi cấp cứu 115 ngay lập tức', 'Tell an adult and call 115 emergency at once'),
                correct: true,
                feedback: q('Đúng. Dù chưa biết loài ong, các dấu hiệu sưng môi và chóng mặt cần cấp cứu 115 ngay lập tức.', 'Right. Even without knowing the species, lip swelling and dizziness require calling 115 immediately.')
              },
              {
                text: q('Chờ bạn đỡ chóng mặt sau một tiếng rồi mới báo', 'Wait an hour to see if the dizziness fades first'),
                feedback: q('Sưng môi và chóng mặt là dấu hiệu phản ứng nặng có thể diễn tiến rất nhanh, không được chờ.', 'Swollen lips and dizziness signal a serious reaction that can worsen rapidly; never wait.')
              },
              {
                text: q('Tìm bắt con ong trước để biết đúng loài rồi khám', 'Catch the insect first to check the species first'),
                feedback: q('Cấp cứu y tế dựa vào triệu chứng của người bị đốt là ưu tiên số một, không phí thời gian đuổi bắt ong.', 'Medical care based on symptoms comes first; never waste time or risk more stings chasing the insect.')
              }
            ],
            explain: q('Khi chưa đủ thông tin về loài ong nhưng đã có dấu hiệu nặng (khó thở, sưng môi mặt, chóng mặt), luôn chọn phía an toàn: gọi 115 hoặc 112 ngay.', 'Even when the insect species is unknown, severe signs (breathing trouble, facial swelling, dizziness) always mean calling 115 or 112 immediately.')
          }
        ]
      },

      /* 6. APPLY ---------------------------------------------------------- */
      apply: {
        intro: q('Vận dụng tập tính côn trùng vào phòng học ban đêm, mùa mưa và tình huống buổi sáng tại nhà.', 'Apply insect behaviour to night study rooms, rainy-season prep and morning home routines.'),
        questions: [
          {
            id: 'b7si-a1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Sơ đồ nối bài trước Cảm ứng ở sinh vật: cùng tập tính hướng ánh đèn, ngoài đồng dùng đèn bẫy hút, trong nhà làm ngược lại.', 'Bridge diagram to Earlier: Responses in living things: same light-seeking habit, field traps attract while indoors we do the opposite.')
            },
            prompt: q('Nối với bài trước (Cảm ứng ở sinh vật): ngoài đồng người ta dùng đèn bẫy để thu hút côn trùng, còn trong phòng học tối nay con vận dụng đúng tập tính đó theo chiều ngược lại thế nào?', 'Connecting to Responses in living things: field light traps attract insects; how do you use the exact same behaviour in reverse for your study room tonight?'),
            options: [
              {
                text: q('Đóng cửa lưới, kéo rèm và tắt bớt các đèn gần cửa', 'Close screens, pull curtains, dim lamps near windows'),
                correct: true,
                feedback: q('Đúng. Ngăn ánh đèn hắt ra ngoài làm giảm kích thích ánh sáng thu hút kiến ba khoang bay vào nhà.', 'Right. Blocking light from shining outside removes the light stimulus that draws rove beetles indoors.')
              },
              {
                text: q('Mở hết cửa sổ và đặt thêm đèn thật sáng ở bệ cửa', 'Open windows wide and put extra lamps on the sill'),
                feedback: q('Làm vậy giống hệt đèn bẫy, sẽ hút thêm nhiều kiến ba khoang vào phòng con.', 'That acts just like a light trap and pulls even more rove beetles into your room.')
              },
              {
                text: q('Chỉ tắt quạt trần, để nguyên đèn và cửa sổ mở rộng', 'Just turn off the fan, leaving lamps and windows open'),
                feedback: q('Kích thích thu hút kiến ba khoang là ánh sáng đèn, nên cần cửa lưới và chắn sáng.', 'The attracting stimulus is lamp light, so screens and curtains are what prevent entry.')
              }
            ],
            explain: q('Cùng một tập tính hướng ánh đèn: hiểu đúng giúp ta chủ động thu hút (đèn bẫy ngoài đồng) hoặc chủ động tránh thu hút (phòng học ban đêm).', 'The same light-seeking behaviour can be used to attract pests in fields or avoided by screening and shading home lights.')
          },
          {
            id: 'b7si-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: picSeason,
              alt: q('Thanh 12 tháng tỉ lệ đều: đoạn tháng 7 đến tháng 10 tô cam là mùa kiến ba khoang rộ, chấm đỏ ở tháng 9.', 'Proportional 12-month bar: months 7 to 10 highlighted in orange as peak rove beetle season, with a red dot at month 9.')
            },
            prompt: q('Giả sử bây giờ là tháng 9 mùa mưa, nằm trong giai đoạn kiến ba khoang thường rộ (tháng 7–10). Khi lấy quần áo phơi ngoài ban công vào nhà và chuẩn bị đi ngủ, con nên ưu tiên thói quen nào?', 'Suppose it is September during the rainy season, inside the July–October rove beetle peak. When bringing laundry in from the balcony and getting ready for bed, which habit should you prioritise?'),
            options: [
              {
                text: q('Giũ thật kỹ quần áo, chăn gối trước khi mặc hay nằm', 'Shake clothes and bedding out well before using them'),
                correct: true,
                feedback: q('Đúng. Trong mùa rộ tháng 7–10, kiến ba khoang dễ bám vào đồ phơi ngoài ban công nên giũ kỹ giúp tránh tiếp xúc bất ngờ.', 'Right. During the July–October peak, beetles can hide in balcony laundry, so shaking clothes and bedding prevents accidental contact.')
              },
              {
                text: q('Gấp thẳng quần áo vừa thu cất vào tủ sáng mặc ngay', 'Fold newly gathered clothes straight to wear'),
                feedback: q('Nếu có kiến ba khoang ẩn trong nếp vải, mặc trực tiếp rất dễ làm dập thân kiến dính pederin lên da.', 'If a rove beetle hides in a fold, putting the garment straight on can crush pederin onto your skin.')
              },
              {
                text: q('Xịt nhiều nước hoa lên gối, cổ áo để đuổi kiến đi', 'Spray perfume on pillows and shirts to repel it'),
                feedback: q('Nước hoa không đuổi được kiến ba khoang; biện pháp thực tế của Bệnh viện Da liễu là giũ kỹ quần áo, chăn gối.', 'Perfume does not repel rove beetles; hospitals recommend shaking clothes and bedding instead.')
              }
            ],
            explain: q('Theo dõi mùa mưa (tháng 7–10) giúp gia đình chủ động giũ quần áo, chăn gối và khăn mặt trước khi dùng để tránh bị pederin dính da.', 'Watching the rainy-season peak (July–October) helps families shake laundry, bedding and towels before use to avoid pederin contact.')
          },
          {
            id: 'b7si-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Sáng ngủ dậy, con thấy một con kiến ba khoang đang nằm trên vỏ gối ngay cạnh mặt mình. Quyết định nào an toàn nhất?', 'Waking up in the morning, you spot a rove beetle on your pillowcase right beside your face. What is the safest decision?'),
            options: [
              {
                text: q('Lùi ra, gạt bằng giấy rồi nhờ thay vỏ gối mới', 'Move back, brush with paper, change the cover'),
                correct: true,
                feedback: q('Đúng. Không đập trên gối giúp tránh pederin thấm vào vải rồi dính lên mặt hay mắt.', 'Right. Avoiding crushing keeps pederin off the fabric where it could touch your face or eyes.')
              },
              {
                text: q('Vỗ mạnh lên gối cho kiến chết bẹp rồi ngủ tiếp', 'Slap the pillow flat to squash it, then sleep on'),
                feedback: q('Đập bẹp trên vỏ gối làm dịch độc pederin thấm ra vải và dễ dính thẳng lên mặt, mắt.', 'Squashing it on the pillowcase leaves pederin on the cloth right next to your face and eyes.')
              },
              {
                text: q('Bóp tay trần vứt đi rồi dụi mắt cho tỉnh ngủ', 'Pinch it bare-handed, toss it, then rub eyes'),
                feedback: q('Cầm trực tiếp dễ làm vỡ thân kiến dính pederin vào ngón tay, dụi mắt sẽ rất nguy hiểm.', 'Pinching can crush pederin onto fingers, and rubbing your eyes afterwards is very risky.')
              }
            ],
            explain: q('Tuyệt đối không đập kiến ba khoang trên chăn gối và luôn rửa tay bằng xà phòng trước khi chạm lên mặt hay mắt.', 'Never crush a rove beetle on bedding, and always wash hands with soap before touching your face or eyes.')
          }
        ],
        mission: q(
          '**Cùng bố mẹ kiểm tra phòng tối nay:** kiểm tra cửa lưới cửa sổ phòng học, kéo rèm khi bật đèn bàn vào mùa mưa, tập thói quen giũ gối trước khi ngủ và ghi nhớ số cấp cứu **115** cùng số chung miễn phí **112**.',
          '**Evening home check with a parent:** inspect your study-room window screen, pull curtains when the desk lamp is on in rainy months, practise shaking pillows before bed, and review **115** and toll-free **112**.'
        )
      },

      /* 7. REVIEW --------------------------------------------------------- */
      review: {
        cards: [
          {
            id: 'r-pederin',
            front: q('Kiến ba khoang gây viêm rát da bằng cách cắn hay bằng cách nào?', 'Do rove beetles irritate skin by biting, or how?'),
            back: q('Chúng không cắn; khi bị đập hoặc miết nát, dịch chứa độc tố pederin trong thân dính lên da gây viêm.', 'They do not bite; when crushed or rubbed, body fluid containing pederin touches skin and causes inflammation.')
          },
          {
            id: 'r-brush',
            front: q('Thấy kiến ba khoang bò trên tay, con nên xử lí thế nào?', 'If a rove beetle crawls on your arm, what should you do?'),
            back: q('Giữ bình tĩnh, thổi nhẹ hoặc dùng tờ giấy gạt ra; nếu lỡ chạm thì rửa ngay bằng nước sạch và xà phòng, không dụi mắt.', 'Stay calm and blow or brush it off with paper; if touched, wash at once with soap and water and do not rub eyes.')
          },
          {
            id: 'r-pheromone',
            front: q('Vì sao không nên đập con ong mật hay ong vò vẽ gần tổ?', 'Why should you not swat a honeybee or wasp near its nest?'),
            back: q('Ong bị đập hoặc đốt gần tổ có thể tiết pheromone báo động gọi các con khác lao tới bảo vệ tổ.', 'A swatted or stinging bee or wasp near its nest can release alarm pheromone drawing nestmates to defend.')
          },
          {
            id: 'r-stinger',
            front: q('Nếu bị ong mật đốt và còn ngòi cắm trên da, cần xử trí thế nào?', 'If a honeybee stings you and leaves its stinger in the skin, what should be done?'),
            back: q('Báo người lớn lấy ngòi ra càng nhanh càng tốt bằng cách thuận tiện nhất, rồi rửa sạch và chườm mát.', 'Tell an adult to remove the stinger as quickly as possible by any convenient method, then wash and apply a cool compress.')
          },
          {
            id: 'r-115',
            front: q('Sau khi bị ong đốt, những dấu hiệu nào cần gọi cấp cứu 115 ngay?', 'After a bee or wasp sting, which warning signs require calling 115 right away?'),
            back: q('Khó thở, sưng môi hoặc sưng mặt, chóng mặt, nổi mề đay toàn thân, hoặc bị đốt nhiều vết.', 'Difficulty breathing, swollen lips or face, dizziness, widespread hives, or multiple stings.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
